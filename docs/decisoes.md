# Registro de decisões anteriores — conferir antes de utilizar

## Escopo
- Feature: autoatendimento multicanal; prioridade: segurança.
- Canais: APP, TOTEM, BALCÃO, PICKUP e WEB.

## Regras recuperadas
- Totem: restringir saída da aplicação e acesso indevido; limpar ou proteger dados após o pedido.
- Sessão: aviso aos 60 s de inatividade; mais 15 s de prazo.
- Permissões: RBAC; configurações restritas à gerência e supervisão; 2FA (abrangência a confirmar).
- Comunicação: rede privada e criptografia; informar indisponibilidade sem internet.
- Pagamento externo simulado: não armazenar dados bancários completos; verificar pagamento antes de estornar; situação indefinida encaminhada ao atendimento humano.
- Estoque: o primeiro a finalizar recebe o último item disponível.
- Auditoria: centralizada, restrita e protegida; registrar alterações; bloquear, registrar e alertar gerência em caso de acesso indevido.
- Falhas: notificar gerência ou supervisão; corrigir atualização ou realizar rollback.
- Arquitetura híbrida (local e nuvem); backups incrementais frequentes e completos diários; homologação, piloto, sandbox e mocks.

## Metas preliminares
- Cardápio ≤ 1 s; pagamento simulado ≤ 5 s; disponibilidade 99,99%; cobertura automatizada 100%; zero defeitos críticos; CSAT 90%; MTTR crítico 1 h.

## Situação
Registro organizado a partir do documento consolidado de 07/12/2026. As decisões precisam ser confirmadas pela estudante. Os identificadores e a classificação RF/RNF da tabela de requisitos são uma organização preliminar, não uma implementação. Confirmar escopo dos perfis e canais, critérios de aceitação, denominadores das métricas, condições de rollback e frequência dos backups incrementais. Nenhuma meta é resultado medido.
