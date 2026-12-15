const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const url = pathToFileURL(path.join(root, 'index.html')).href;
const out = path.join(root, 'resultados-locais', new Date().toISOString().replace(/:/g, '-'));
fs.mkdirSync(out, { recursive: true });

function save(name, data) {
  fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify(data, null, 2));
}

async function run() {
  const browser = await chromium.launch(
    process.env.QA_BROWSER === 'msedge' ? { channel: 'msedge' } : {}
  );
  const results = [];
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(5000);
    const element = id => page.locator('#' + id);
    const click = id => element(id).click();
    const text = id => element(id).innerText();
    const choose = (id, value) => element(id).selectOption(value);
    const add = () => click('add-cuscuz');
    const events = async () => JSON.parse(await text('logs'));
    const shot = name => page.screenshot({ path: path.join(out, name + '.png'), fullPage: true });
    const stock = async n => assert.match(
      await element('add-cuscuz').locator('..').innerText(), new RegExp('Estoque: ' + n + '\\b')
    );

    async function pay(scenario = 'approved') {
      await click('checkout');
      await choose('payment', scenario);
      await click('confirm');
    }

    async function test(id, cenario, execute) {
      try {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(url);
        await execute();
        results.push({ id, cenario, resultado: 'APROVADO' });
      } catch (error) {
        results.push({ id, cenario, resultado: 'FALHOU', detalhe: error.message });
        console.error(id, error.message);
        process.exitCode = 1;
      }
    }

    await test('CT-01', 'Aprovação e baixa de estoque', async () => {
      await stock(5);
      await add();
      await pay();
      assert.match(await text('result'), /CONFIRMADO · Retirada .+/);
      await stock(4);
      save('CT-01', await events());
    });

    await test('CT-02', 'Resgate de pontos no totem', async () => {
      await choose('channel', 'TOTEM');
      await add();
      await click('loyalty');
      await click('redeem');
      assert.match(await text('total'), /8,00/);
      await pay();
      assert.equal(await text('points'), '400');
    });

    await test('CT-03', 'Recusa na web sem baixa', async () => {
      await choose('channel', 'WEB');
      await add();
      await pay('declined');
      assert.match(await text('result'), /PAGAMENTO_RECUSADO/);
      await stock(5);
    });

    await test('CT-04', 'Repetição com a mesma chave', async () => {
      await add();
      await pay('retry');
      await click('duplicate');
      const data = await events();
      assert.deepEqual(data.map(e => e.event), [
        'CHECKOUT_PREPARED', 'PAYMENT_MOCK_HTTP_504', 'PAYMENT_MOCK_HTTP_504',
        'PAYMENT_RESULT', 'IDEMPOTENT_REPLAY'
      ]);
      assert.ok(data[0].idempotency_key);
      assert.equal(new Set(data.map(e => e.idempotency_key)).size, 1);
      assert.equal(data.at(-1).status, 'CONFIRMADO');
      await stock(4);
      save('CT-04', data);
    });

    await test('CT-05', 'Último bolo esgotado em Fortaleza', async () => {
      await choose('channel', 'TOTEM');
      await choose('unit', 'FOR-02');
      await click('add-bolo');
      await click('stock');
      await click('checkout');
      assert.match(await text('result'), /409/);
      assert.equal((await events()).at(-1).event, 'STOCK_CONFLICT');
    });

    await test('CT-06', 'Mensagem de sazonalidade', async () => {
      await click('season');
      assert.match(await text('result'), /período junino/);
    });

    await test('CT-08', 'Consentimento de marketing independente', async () => {
      assert.ok(!await element('marketing').isChecked());
      for (const [i, expected] of ['bloqueada', 'permitida', 'bloqueada'].entries()) {
        if (i > 0) await click('marketing');
        await click('campaign');
        assert.ok((await text('campaignResult')).includes(expected));
        assert.ok(!await element('loyalty').isChecked());
      }
      save('CT-08', await events());
      await shot('CT-08-lgpd');
    });

    await test('CT-09', 'Três ações após o carrinho', async () => {
      await add();
      await pay();
      assert.match(await text('result'), /CONFIRMADO/);
    });

    await test('CT-10', 'Quatro larguras e acesso ao pagamento', async () => {
      for (const [width, height] of [[360, 800], [390, 844], [412, 915], [430, 932]]) {
        await page.setViewportSize({ width, height });
        await page.goto(url);
        await add();
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        const button = element('checkout');
        await button.scrollIntoViewIfNeeded();
        await button.click({ trial: true });
        await shot('CT-10-' + width);
      }
    });

    await test('LAB-01', 'Pendência sem novo resultado', async () => {
      await add();
      await pay('pending');
      assert.match(await text('result'), /PENDENTE_CONFIRMACAO/);
      await click('duplicate');
      await stock(5);
      assert.equal((await events()).filter(e => e.event === 'PAYMENT_RESULT').length, 1);
    });

    await test('LAB-02', 'Registro dos cinco canais', async () => {
      for (const channel of ['APP', 'TOTEM', 'BALCÃO', 'PICKUP', 'WEB']) {
        await page.goto(url);
        await choose('channel', channel);
        await add();
        await pay();
        assert.match(await text('result'), /CONFIRMADO/);
        assert.equal((await events()).at(-1).channel, channel);
      }
    });

    await test('LAB-03', 'Compra sem fidelidade', async () => {
      await add();
      assert.ok(await element('redeem').isDisabled());
      assert.match(await text('total'), /18,00/);
      await pay();
      assert.match(await text('result'), /CONFIRMADO/);
      assert.equal(await text('points'), '500');
    });

    await test('LAB-04', 'Isolamento entre lojas', async () => {
      await add();
      await pay();
      await stock(4);
      await choose('unit', 'FOR-02');
      assert.match(await text('menu'), /Bolo de macaxeira/);
      assert.doesNotMatch(await text('menu'), /Cuscuz/);
      await choose('unit', 'REC-01');
      await stock(4);
    });

    const passed = results.filter(r => r.resultado === 'APROVADO').length;
    save('resultado-testes', {
      executado_em_utc: new Date().toISOString(),
      ambiente: (process.env.QA_BROWSER === 'msedge' ? 'Edge ' : 'Chromium ') + browser.version(),
      escopo: 'Interface local com pagamento simulado',
      resultados: results, total: results.length, aprovados: passed
    });
    console.log(passed + '/' + results.length + ' aprovados. Arquivos em ' + out);
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
