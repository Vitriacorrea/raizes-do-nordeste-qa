# Raízes do Nordeste — Laboratório de QA

Protótipo acadêmico de checkout multicanal, com dados fictícios e pagamento simulado no navegador. Não representa sistema produtivo nem certificação LGPD.

## Experimentar
Abra `index.html` no navegador. Escolha canal e unidade, adicione itens, escolha fidelidade e marketing opcionalmente e confirme um cenário de pagamento. Use os controles para simular conflito de estoque e exportar logs. Nenhum dado pessoal real é solicitado.

## Reproduzir testes
Instale Python e execute `python -m pip install playwright`, `python -m playwright install chromium` e `python testar.py`. O script gera o relatório JSON e capturas na pasta `evidencias/`.

## Resultados
Em 07/12/2026, 13 de 13 verificações locais foram aprovadas em Chromium headless. Consulte `evidencias/resultado-testes.json`. O CT-06 simula mensagem sazonal, CT-04 verifica replay de uma mesma transação sem gateway HTTP real, CT-10 verifica largura e visibilidade, e CT-09 verifica três ações principais (não tempo de usuários). O laboratório não comprova autenticação, concorrência distribuída, desempenho de API, disponibilidade mensal, cobertura de código ou UAT. Os CT-07, CT-11 e CT-12 do plano permanecem planejados.

## Publicação
Para GitHub Pages, habilite o repositório para publicação pública, configure Settings > Pages > Deploy from a branch > main > / (root) e confira o endereço em janela anônima. Inclua o URL validado no PDF do projeto. A publicação ainda não foi verificada.
