# Raízes do Nordeste · QA de checkout multicanal

[**Abrir demonstração**](https://vitriacorrea.github.io/raizes-do-nordeste-qa/) · [Matriz de testes](docs/cenarios.md) · [Relatório da suíte](evidencias/2026-12-15/regressao.json) · [Código dos testes](tests/checkout.cjs)

**O que acontece com o estoque quando o cliente tenta pagar de novo?** Este laboratório testa o checkout de uma rede fictícia de franquias. O fluxo permite simular uma falha, repetir a transação e conferir se houve apenas uma baixa de estoque.

Este laboratório integra meu portfólio acadêmico e tem como base o estudo de caso de Qualidade de Software do curso de Análise e Desenvolvimento de Sistemas da UNINTER.

| Última execução local · 15/12/2026 | Canais | Larguras de tela |
| --- | --- | --- |
| **13 de 13 verificações aprovadas** | APP, TOTEM, BALCÃO, PICKUP e WEB | 360, 390, 412 e 430 px |

## Um pedido, três respostas possíveis

| Aprovação | Recusa | Repetição após falha |
| :---: | :---: | :---: |
| ![Pagamento aprovado com código de retirada](docs/imagens/aprovacao.png) | ![Recusa sem débito de estoque](docs/imagens/recusa.png) | ![Confirmação anterior reapresentada](docs/imagens/repeticao.png) |
| Estoque de 5 para 4 | Estoque mantido em 5 | Estoque mantido em 4 |

Capturas de sessões independentes com um cuscuz em Recife. Os identificadores mudam a cada pedido.

### Reproduza o caso CT-04

1. Abra a [demonstração](https://vitriacorrea.github.io/raizes-do-nordeste-qa/), selecione **Recife** e adicione um cuscuz recheado.
2. Clique em **Ir para pagamento**, escolha **Falha 504 e recuperação** e confirme.
3. Clique em **Repetir mesma transação** e consulte os logs da sessão.

O [registro do CT-04](evidencias/2026-12-15/CT-04.json) mostra duas falhas simuladas, um único `PAYMENT_RESULT` e um `IDEMPOTENT_REPLAY` com a mesma chave. A repetição devolve a confirmação anterior e preserva o estoque em quatro unidades.

## O que a suíte verifica

- **Pedido e estoque** · aprovação, recusa, conflito no último item e isolamento entre unidades.
- **Pagamento** · recuperação de falha, repetição da transação e resultado pendente.
- **Fidelidade e privacidade** · resgate de pontos, compra sem adesão, consentimento e revogação de campanhas.
- **Interface** · cinco canais, acesso ao pagamento e ausência de rolagem horizontal nas quatro larguras testadas.

Consulte os [13 cenários e seus critérios](docs/cenarios.md) e as [capturas em telas pequenas](docs/cenarios.md#responsividade).

## Executar localmente

O protótipo usa HTML, CSS e JavaScript. Abra `index.html` para explorar a interface sem instalar dependências. Para a automação, use Node.js 22 ou superior e Playwright.

```sh
git clone https://github.com/Vitriacorrea/raizes-do-nordeste-qa.git
cd raizes-do-nordeste-qa
npm install
npx playwright install chromium
npm test
```

Para usar o Microsoft Edge já instalado no Windows, execute `$env:QA_BROWSER = "msedge"` no PowerShell antes de `npm test`. A suíte gera um diretório com data e hora em `resultados-locais/` e retorna código de saída diferente de zero em caso de falha.

## Execuções documentadas

| Data e ambiente | Resultado | Evidência |
| --- | --- | --- |
| 15/12 · Edge e Node.js · regressão | 13/13 | [Relatório](evidencias/2026-12-15/regressao.json) · [Suíte atual](tests/checkout.cjs) |
| 15/12 · Edge e Node.js · rodada inicial | 13/13 | [Relatório](evidencias/2026-12-15/resultado-testes.json) · [Logs e imagens](evidencias/2026-12-15/) |
| 07/12 · Chromium e Python | 13/13 | [Relatório original](evidencias/resultado-testes.json) · [Suíte original](testar.py) |

## Histórico e escopo das evidências

O histórico preserva etapas preliminares de documentação e experimentação. O commit [`602112c`](https://github.com/Vitriacorrea/raizes-do-nordeste-qa/commit/602112cd1239e0e64342accd44fd1c353747ff3c) registrou duas rodadas de dez casos executados em um modelo de estudo com ChatGPT. Esses resultados não equivalem aos testes automatizados do protótipo atual. O commit [`6aa60b6`](https://github.com/Vitriacorrea/raizes-do-nordeste-qa/commit/6aa60b65a30ea39cd475c0d2d56142e48ea29072) retirou os materiais preliminares da versão publicada, preservando seu registro no histórico.

Os resultados de 13/13 apresentados neste README correspondem exclusivamente às execuções documentadas das suítes locais de Python/Playwright e Node.js/Playwright, vinculadas na tabela acima. A distinção entre essas evidências descreve o escopo dos testes, não constitui uma declaração de autoria integral ou de ausência de assistência de IA.

## Limites da validação

Os testes usam dados sintéticos e um simulador em memória. As respostas 409 e 504 são eventos locais. A taxa de aprovação se refere aos cenários executados. Cobertura de código, concorrência entre servidores, autenticação, desempenho sob carga e disponibilidade mensal exigem outras medições. Nenhum pagamento real é processado.
