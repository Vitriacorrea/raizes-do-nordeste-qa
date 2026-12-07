# Raízes do Nordeste | Laboratório de Qualidade de Software

Projeto de QA aplicado a um estudo de caso acadêmico de uma rede fictícia de franquias alimentícias, proposto pela Uninter. O foco é a especificação e validação do checkout multicanal.

**[Acessar demonstração pública](https://vitriacorrea.github.io/raizes-do-nordeste-qa/)**

## Escopo demonstrado
- Cinco canais de atendimento e cardápio por unidade.
- Carrinho, fidelidade opcional e consentimento independente para campanhas.
- Pagamento simulado: aprovação, recusa, falha persistente e replay idempotente local.
- Conflito de estoque, mensagens de validação, logs JSON e verificação de responsividade.

## Tecnologias
HTML, CSS, JavaScript, Python, Playwright e Chromium. Publicação estática via GitHub Pages.

## Reproduzir as verificações
Clone o repositório, abra `index.html` no navegador e, para executar a suíte automatizada, use:

```sh
python -m pip install playwright
python -m playwright install chromium
python testar.py
```

O script gera o relatório JSON, logs e capturas na pasta `evidencias/`.

## Resultados
Em 07/12/2026, 13 de 13 verificações locais foram aprovadas em Chromium headless. Consulte [o relatório de execução](evidencias/resultado-testes.json).

## Limitações e próximos passos
O protótipo é estático, usa dados sintéticos e não processa pagamentos reais. CT-06 demonstra mensagem sazonal; CT-04 verifica replay de uma transação no mock local, sem gateway HTTP real; CT-10 verifica largura e visibilidade; CT-09 verifica três ações principais, não tempo de usuários. Testes de autenticação e autorização reais, concorrência distribuída, carga, disponibilidade mensal, cobertura de código e UAT dependem de uma implementação e ambiente apropriados. CT-07, CT-11 e CT-12 permanecem planejados. Não representa certificação de conformidade LGPD nem homologação de produção.
