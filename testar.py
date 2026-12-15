from pathlib import Path
import json, datetime
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent
RUN_ID=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
OUT=ROOT/'resultados-locais'/('python-'+RUN_ID)
OUT.mkdir(parents=True,exist_ok=False)
results=[]
def check(id,desc,fn):
    try: fn(); results.append({'id':id,'cenario':desc,'resultado':'APROVADO'})
    except Exception as e: results.append({'id':id,'cenario':desc,'resultado':'FALHOU','detalhe':str(e)})
with sync_playwright() as p:
    import shutil
    exe=shutil.which('chromium') or shutil.which('google-chrome')
    browser=p.chromium.launch(executable_path=exe,headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':390,'height':844})
    page.set_default_timeout(3500)
    def reset(): page.goto('about:blank'); page.set_content((ROOT/'index.html').read_text(encoding='utf-8'),wait_until='load')
    def click(id): page.locator('#'+id).click()
    def value(id): return page.locator('#'+id).inner_text()
    def add(id='cuscuz'): click('add-'+id)
    def checkout(scenario='approved'):
        click('checkout'); page.select_option('#payment',scenario); click('confirm')
    def logs(): return json.loads(value('logs'))
    def save(name): (OUT/name).write_text(json.dumps(logs(),ensure_ascii=False,indent=2),encoding='utf-8')
    def approved():
        reset(); add(); checkout(); assert 'CONFIRMADO' in value('result'); assert 'Estoque: 4' in value('menu'); save('CT-01.json')
    def loyalty():
        reset(); page.select_option('#channel','TOTEM'); add(); page.check('#loyalty'); page.check('#redeem'); assert '8,00' in value('total'); checkout(); assert value('points')=='400'
    def declined():
        reset(); add(); checkout('declined'); assert 'PAGAMENTO_RECUSADO' in value('result'); assert 'Estoque: 5' in value('menu')
    def retry():
        reset(); add(); checkout('retry'); click('duplicate'); data=logs(); k=[x for x in data if 'idempotency_key' in x]; assert len({x['idempotency_key'] for x in k})==1; assert len([x for x in data if x['event']=='PAYMENT_RESULT'])==1; assert 'Estoque: 4' in value('menu'); save('CT-04.json')
    def stock():
        reset(); page.select_option('#unit','FOR-02'); add('bolo'); click('stock'); click('checkout'); assert '409' in value('result')
    def season():
        reset(); click('season'); assert 'período junino' in value('result')
    def privacy():
        reset(); assert not page.is_checked('#marketing'); assert not page.is_checked('#loyalty'); click('campaign'); assert 'bloqueada' in value('campaignResult'); page.check('#marketing'); click('campaign'); assert 'permitida' in value('campaignResult'); page.uncheck('#marketing'); click('campaign'); assert 'bloqueada' in value('campaignResult'); save('CT-08.json'); page.screenshot(path=str(OUT/'CT-08-lgpd.png'),full_page=True)
    def mobile():
        for w,h in [(360,800),(390,844),(412,915)]:
            page.set_viewport_size({'width':w,'height':h}); reset(); add(); assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'); assert page.locator('#checkout').is_visible(); page.screenshot(path=str(OUT/f'CT-10-{w}.png'),full_page=True)
    def pending():
        reset(); add(); checkout('pending'); assert 'PENDENTE_CONFIRMACAO' in value('result'); assert 'Estoque: 5' in value('menu'); click('duplicate'); assert len([x for x in logs() if x['event']=='PAYMENT_RESULT'])==1
    def channels():
        for c in ['APP','TOTEM','BALCÃO','PICKUP','WEB']:
            reset(); page.select_option('#channel',c); add(); checkout(); assert 'CONFIRMADO' in value('result'); assert logs()[-1]['channel']==c
    def checkout_steps():
        reset(); add(); click('checkout'); page.select_option('#payment','approved'); click('confirm'); assert 'CONFIRMADO' in value('result')
    def no_consent():
        reset(); add(); assert page.locator('#redeem').is_disabled(); assert '18,00' in value('total'); checkout(); assert value('points')=='500'; assert 'CONFIRMADO' in value('result')
    def unit_isolation():
        reset(); add(); checkout(); assert 'Estoque: 4' in value('menu'); page.select_option('#unit','FOR-02'); assert 'Bolo de macaxeira' in value('menu'); assert 'Cuscuz' not in value('menu'); page.select_option('#unit','REC-01'); assert 'Estoque: 4' in value('menu')
    for i,d,f in [('CT-01','Checkout aprovado e estoque',approved),('CT-02','Resgate de pontos',loyalty),('CT-03','Recusa sem baixa de estoque',declined),('CT-04','Retry simulado e replay idempotente',retry),('CT-05','Conflito de estoque',stock),('CT-06','Mensagem de bloqueio sazonal simulada',season),('CT-08','Opt-in independente e revogação',privacy),('CT-10','Três viewports sem scroll horizontal',mobile),('LAB-01','Falha persistente sem nova cobrança',pending),('LAB-02','Cinco canais no mesmo fluxo',channels),('CT-09','Checkout em três ações principais',checkout_steps),('LAB-03','Compra sem adesão à fidelidade',no_consent),('LAB-04','Separação de cardápio e estoque por unidade',unit_isolation)]: check(i,d,f)
    version=browser.version; browser.close()
report={'executado_em_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'ambiente':'Chromium headless, protótipo HTML local, Playwright','chromium':version,'escopo':'Verificações funcionais de interface e mock local; não equivalem a integração real, carga, segurança, UAT ou cobertura de código.','resultados':results,'total':len(results),'aprovados':sum(x['resultado']=='APROVADO' for x in results)}
(OUT/'resultado-testes.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8');print(json.dumps(report,ensure_ascii=False,indent=2))
raise SystemExit(0 if report['aprovados'] == report['total'] else 1)
