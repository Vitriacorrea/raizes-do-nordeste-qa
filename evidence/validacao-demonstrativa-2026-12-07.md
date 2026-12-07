# Validação complementar — 07/12/2026

Exercício de estudo gerado e executado com ChatGPT; entradas sintéticas e pagamento mock. Não constitui entrega autoral ou homologação do produto.

| Grupo | Resultado |
| --- | --- |
| Regras, canais e pagamentos no modelo | 11/11 |
| HTTP local via cliente Python | 2/2 |
| Responsividade em Chromium (320, 390, 768 e 1280 px) | 4/4 |
| Fluxos de interface com adaptador e teclado | 5/5 |
| Baseline do modelo antigo | 1 lacuna confirmada, fora da taxa de aprovação |

Total: 22/22 verificações selecionadas aprovadas. Python 3.13.5; Chromium 144.0.7559.96. Foram verificadas três mudanças didáticas: rejeição de canal inválido, conflito em identificadores repetidos com dados divergentes e compensação mock quando não há estoque.

A navegação HTTP do Chromium foi bloqueada pelo ambiente; testes de interface usaram um adaptador em memória, e HTTP foi verificado separadamente via Python. Não houve teste ponta a ponta HTTP no navegador. Não houve regressão integral do projeto, UAT com pessoas, teste de segurança real, autenticação ou medição de CSAT, disponibilidade mensal, cobertura integral ou MTTR. O resultado não comprova qualidade de produção. Os scripts, CSV, JSON, logs e capturas originais estão no pacote local QA_demo_validacao.zip; este arquivo publica apenas o resumo, não os anexos.
