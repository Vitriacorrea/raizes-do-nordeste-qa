# Matriz de testes do checkout

[Voltar ao projeto](../README.md) · [Suíte de regressão](../tests/checkout.cjs) · [Resultado por cenário](../evidencias/2026-12-15/regressao.json)

A execução de regressão de 15/12/2026 usou Edge 158 e Playwright. Cada cenário começa com o estado local reiniciado. A coluna de verificação descreve o que a suíte confere. Os logs e as capturas da primeira rodada do dia complementam o relatório de regressão.

| Caso | Entrada ou ação | Verificação |
| --- | --- | --- |
| CT-01 | Comprar um cuscuz em Recife | Confirmação, código de retirada e estoque de 5 para 4. [Log](../evidencias/2026-12-15/CT-01.json) |
| CT-02 | Aderir à fidelidade no totem e resgatar 100 pontos | Total de R$ 8,00 e saldo final de 400 pontos. |
| CT-03 | Recusar o pagamento na web | Mensagem de recusa e estoque em 5. [Tela](imagens/recusa.png) |
| CT-04 | Simular duas falhas 504 e repetir o pedido | Uma chave, um resultado, uma repetição e estoque em 4. [Log](../evidencias/2026-12-15/CT-04.json) |
| CT-05 | Esgotar o último bolo em Fortaleza antes do pagamento | Mensagem 409 e evento de conflito de estoque. |
| CT-06 | Acionar o bloqueio sazonal | Mensagem sobre o período junino. O calendário real fica fora deste teste. |
| CT-08 | Simular campanha antes da autorização, após o aceite e após a revogação | Bloqueio, permissão e novo bloqueio, com fidelidade desmarcada. [Log](../evidencias/2026-12-15/CT-08.json) · [Tela](../evidencias/2026-12-15/CT-08-lgpd.png) |
| CT-09 | Avançar, selecionar a resposta e confirmar | Pedido confirmado após as três ações programadas. O tempo de usuários não foi medido. |
| CT-10 | Adicionar um item em quatro tamanhos de janela | Largura do documento dentro da janela e botão acessível após rolagem vertical. |
| LAB-01 | Repetir o pedido com falha persistente | Estado pendente, estoque preservado e apenas um resultado. |
| LAB-02 | Fazer uma compra em cada um dos cinco canais | Confirmação e canal correto registrado no log. |
| LAB-03 | Comprar sem aderir à fidelidade | Resgate indisponível, preço integral de R$ 18,00 e saldo de 500 pontos. |
| LAB-04 | Comprar em Recife, trocar para Fortaleza e voltar | Cardápios distintos e estoque de Recife preservado em 4. |

## Responsividade

| Janela em pixels CSS | Documento | Captura integral |
| --- | --- | --- |
| 360 × 800 | 360 px | [Abrir](../evidencias/2026-12-15/CT-10-360.png) |
| 390 × 844 | 390 px | [Abrir](../evidencias/2026-12-15/CT-10-390.png) |
| 412 × 915 | 412 px | [Abrir](../evidencias/2026-12-15/CT-10-412.png) |
| 430 × 932 | 430 px | [Abrir](../evidencias/2026-12-15/CT-10-430.png) |

As [medições de largura](../evidencias/2026-12-15/larguras.json) registram a dimensão do documento e a visibilidade do botão. O botão fica abaixo da área inicial. A suíte atual rola a página e verifica se o botão pode receber um clique. Essas janelas simuladas não cobrem todos os aparelhos ou teclados virtuais.

## Escopo futuro

CT-07 (perfis e permissões), CT-11 (carga), CT-12 (cancelamento e estorno), CT-13 (disponibilidade) e CT-14 (observabilidade e cobertura) continuam planejados. Eles não entram no cálculo de 13/13.

## Reprodução da rodada de 07/12

A primeira suíte usa Python e Chromium. Em uma cópia separada do projeto, execute:

```sh
python -m pip install playwright
python -m playwright install chromium
python testar.py
```

A versão atual do executor Python grava cada nova execução em `resultados-locais/python-<identificador UTC>/`, sem sobrescrever os relatórios históricos, e retorna código de saída 1 se houver falhas. Para reproduzir exatamente a versão registrada antes dessa alteração, consulte o [script no commit de 15/12](https://github.com/Vitriacorrea/raizes-do-nordeste-qa/blob/db7a6aa1a93d03dc51dfbbe8ed4082532faf95ca/testar.py) e execute-o somente em uma cópia isolada. A execução recomendada para o protótipo atual continua sendo a [suíte JavaScript](../README.md#executar-localmente). A alteração do executor não constitui uma nova execução da suíte.
