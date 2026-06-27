# Relatorio de auditoria visual e funcional - LegalOS GPT 5.5

Gerado em: 2026-06-22T22:33:43.531Z

## Resumo executivo

- Telas unicas auditadas: 171
- Media geral de aderencia: 84/100
- Media visual/dossie: 94/100
- Media funcional/interativa: 90/100
- Bom para revisao manual: 126
- Revisar fino: 45
- Revisar forte: 0
- Refazer: 0
- Telas com alerta P1: 18
- Arquivos ausentes/incompletos criticos: 0

## Leitura operacional

- O revisor navegavel esta apontando para 171 telas unicas e nenhum arquivo referenciado ficou ausente.
- O problema principal do lote nao e falta de tela, mas maturidade de mockup: alguns botoes nao provam acao, varios links usam `#`, e ha ajustes recorrentes de acessibilidade/foco/reduced-motion.
- A nota visual/dossie esta alta porque o conjunto preserva a direcao LegalOS; a nota funcional deve ser usada para decidir quais telas precisam de nova rodada no GPT 5.5 ou edicao manual.
- O relatorio automatico nao substitui sua revisao de produto, mas deve servir como mapa de prioridade para navegar e registrar seus apontamentos.

## Principais padroes de problema

- P2 design/paleta-fora-do-dossie: 91 telas - Paleta nao demonstra claramente navy/grafite com dourado e azul.
- P3 acessibilidade/sem-reduced-motion: 166 telas - Ha animacoes/transicoes sem prefers-reduced-motion.
- P3 acessibilidade/foco-fraco: 162 telas - Foco de teclado nao esta claramente protegido por :focus-visible.
- P3 design/raio-excessivo: 162 telas - Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado.
- P3 design/fonte-fora-do-padrao: 127 telas - Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica.
- P1 botoes/botoes-sem-acao-evidente: 18 telas - Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario.
- P3 botoes/links-mortos: 117 telas - Muitos links usam #, vazio ou javascript:.
- P2 acessibilidade/icone-sem-label: 17 telas - 3 botoes icon-only sem aria-label/title.
- P3 dados/dados-realistas: 55 telas - Possiveis dados realistas detectados: cnj realista.
- P2 acessibilidade/icone-sem-label: 15 telas - 2 botoes icon-only sem aria-label/title.
- P2 acessibilidade/icone-sem-label: 13 telas - 22 botoes icon-only sem aria-label/title.
- P2 acessibilidade/icone-sem-label: 13 telas - 1 botoes icon-only sem aria-label/title.

## Telas com alerta P1

| # | Tela | Modulo | Geral | Funcional | Alerta |
| ---: | --- | --- | ---: | ---: | --- |
| 001 | Dashboard principal | Central de Comando | 85.5 | 88.5 | botoes-sem-acao-evidente |
| 002 | Minha área de trabalho | Central de Comando | 87 | 90 | botoes-sem-acao-evidente |
| 007 | Lista de pessoas | Pessoas | 77 | 83.5 | botoes-sem-acao-evidente |
| 010 | Segmentos e tipos de pessoa | Pessoas | 88.5 | 90 | botoes-sem-acao-evidente |
| 013 | Lista de processos | Jurídico | 71 | 80.5 | botoes-sem-acao-evidente |
| 094 | E-mails | Comunicações | 79 | 82 | botoes-sem-acao-evidente |
| 099 | Regras de comunicação | Comunicações | 71 | 80.5 | botoes-sem-acao-evidente |
| 146 | Certificado digital | Administração | 77.5 | 80.5 | botoes-sem-acao-evidente |
| 151 | Escalonamento de alertas | Administração | 76 | 80.5 | botoes-sem-acao-evidente |
| 154 | Tribunais e consultas | Administração | 71 | 80.5 | botoes-sem-acao-evidente |
| 156 | Atividades predefinidas | Administração | 71 | 80.5 | botoes-sem-acao-evidente |
| 158 | Logs e auditoria | Administração | 72.5 | 80.5 | botoes-sem-acao-evidente |
| 159 | Dispositivos conectados | Administração | 72.5 | 80.5 | botoes-sem-acao-evidente |
| 162 | Custos e limites de integrações | Administração | 72.5 | 82 | botoes-sem-acao-evidente |
| 163 | Retenção e descarte | Administração | 74 | 82 | botoes-sem-acao-evidente |
| 165 | Backup e restauração | Administração | 79 | 82 | botoes-sem-acao-evidente |
| 168 | Upload de documentos | Portal do Cliente | 71 | 80.5 | botoes-sem-acao-evidente |
| 171 | Mensagens básicas | Portal do Cliente | 76 | 80.5 | botoes-sem-acao-evidente |

## Resultado por modulo

| Modulo | Telas | Geral | Visual | Funcional | Issues | Refazer | Revisar forte |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Administração | 26 | 81 | 93 | 88 | 178 | 0 | 0 |
| Automações | 8 | 85 | 93 | 92 | 50 | 0 | 0 |
| Calendário | 10 | 85 | 94 | 91 | 66 | 0 | 0 |
| Central de Comando | 6 | 89 | 96 | 93 | 24 | 0 | 0 |
| Chat com I.A. | 8 | 84 | 93 | 91 | 57 | 0 | 0 |
| Comunicações | 9 | 85 | 95 | 90 | 55 | 0 | 0 |
| Consultivo | 7 | 86 | 95 | 91 | 44 | 0 | 0 |
| CRM | 9 | 84 | 92 | 91 | 68 | 0 | 0 |
| Documentos | 9 | 84 | 93 | 91 | 62 | 0 | 0 |
| Financeiro | 15 | 84 | 93 | 91 | 107 | 0 | 0 |
| Gestão de Contratos | 10 | 84 | 93 | 91 | 64 | 0 | 0 |
| Jurídico | 17 | 84 | 93 | 90 | 120 | 0 | 0 |
| Pessoas | 6 | 86 | 95 | 91 | 32 | 0 | 0 |
| Portal do Cliente | 6 | 82 | 94 | 87 | 44 | 0 | 0 |
| Produção Jurídica | 18 | 85 | 94 | 91 | 116 | 0 | 0 |
| Relatórios | 7 | 87 | 96 | 91 | 39 | 0 | 0 |

## Tabela geral das telas

| # | Tela | Modulo | Geral | Visual | Funcional | Veredito | Principais achados |
| ---: | --- | --- | ---: | ---: | ---: | --- | --- |
| 001 | Dashboard principal | Central de Comando | 85.5 | 97 | 88.5 | Bom para revisao manual | P1 botoes-sem-acao-evidente; P3 foco-fraco; P3 letter-spacing-negativo |
| 002 | Minha área de trabalho | Central de Comando | 87 | 97 | 90 | Bom para revisao manual | P1 botoes-sem-acao-evidente; P3 fonte-fora-do-padrao; P3 dados-realistas |
| 003 | Agenda do dia | Central de Comando | 84 | 92 | 92 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 sem-reduced-motion |
| 004 | Painel de avisos | Central de Comando | 92 | 97 | 95 | Bom para revisao manual | P2 icone-sem-label; P3 fonte-fora-do-padrao; P3 dados-realistas |
| 005 | Painel de produtividade | Central de Comando | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 006 | Painel de automações pendentes | Central de Comando | 97 | 98.5 | 98.5 | Bom para revisao manual | P3 links-mortos; P3 fonte-fora-do-padrao |
| 007 | Lista de pessoas | Pessoas | 77 | 93.5 | 83.5 | Revisar fino | P1 botoes-sem-acao-evidente; P2 icone-sem-label; P3 sem-reduced-motion |
| 008 | Ficha de pessoa física | Pessoas | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 009 | Ficha de pessoa jurídica | Pessoas | 95.5 | 97 | 98.5 | Bom para revisao manual | P3 sem-reduced-motion; P3 raio-excessivo; P3 dados-realistas |
| 010 | Segmentos e tipos de pessoa | Pessoas | 88.5 | 98.5 | 90 | Bom para revisao manual | P1 botoes-sem-acao-evidente; P3 fonte-fora-do-padrao |
| 011 | Relacionamentos e vínculos | Pessoas | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 012 | Importação/enriquecimento por CPF/CNPJ | Pessoas | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 013 | Lista de processos | Jurídico | 71 | 90.5 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |
| 014 | Ficha de processo | Jurídico | 89 | 98.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 015 | Lista de casos/núcleos jurídicos | Jurídico | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 016 | Ficha de caso/núcleo jurídico | Jurídico | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 017 | Instâncias e tramitações | Jurídico | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 018 | Fases processuais | Jurídico | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 019 | Recursos | Jurídico | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 020 | Desdobramentos e processos relacionados | Jurídico | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 021 | Publicações | Jurídico | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 022 | Andamentos | Jurídico | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 023 | Audiências | Jurídico | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 024 | Prazos processuais | Jurídico | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 025 | Consulta e monitoramento | Jurídico | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 026 | Importação por CNJ/OAB | Jurídico | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 027 | Processos para análise pré-contratação | Jurídico | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 028 | Configuração técnica de consulta processual | Jurídico | 87.5 | 92 | 95.5 | Bom para revisao manual | P3 links-mortos; P3 foco-fraco; P3 sem-reduced-motion |
| 029 | Publicações e intimações para tratamento | Jurídico | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 030 | Lista de atendimentos consultivos | Consultivo | 84 | 92 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 031 | Ficha de atendimento | Consultivo | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 032 | Kanban consultivo | Consultivo | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 033 | Escopo e proposta | Consultivo | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 034 | Documentos do atendimento | Consultivo | 84 | 92 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 035 | Tarefas e compromissos | Consultivo | 89 | 98.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 036 | Relatórios | Consultivo | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 037 | Lista de prazos | Calendário | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 038 | Lista de tarefas | Calendário | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 039 | Agenda | Calendário | 82.5 | 90.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 040 | Calendário | Calendário | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 041 | Audiências | Calendário | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 042 | Minhas atividades | Calendário | 82.5 | 90.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 043 | Timesheet | Calendário | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 044 | Cálculo de prazos | Calendário | 89 | 97 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 045 | Modelos de tarefas | Calendário | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 046 | Mesa de controladoria jurídica | Calendário | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 047 | Explorador de documentos | Documentos | 82.5 | 90.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 048 | Pastas por pessoa | Documentos | 82.5 | 90.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 049 | Pastas por processo | Documentos | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 050 | Pastas por atendimento | Documentos | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 051 | Pastas por contrato | Documentos | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 052 | Modelos | Documentos | 82.5 | 90.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 053 | Upload do cliente | Documentos | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 054 | Auditoria documental | Documentos | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 055 | Integrações cloud | Documentos | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 056 | Mesa de produção | Produção Jurídica | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 057 | Nova peça/minuta | Produção Jurídica | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 058 | Pareceres | Produção Jurídica | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 059 | Notificações e comunicações formais | Produção Jurídica | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 060 | Modelos de documentos | Produção Jurídica | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 061 | Biblioteca de cláusulas | Produção Jurídica | 89 | 97 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 062 | Biblioteca de teses | Produção Jurídica | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 063 | Base de Conhecimento Jurídica | Produção Jurídica | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 064 | Pesquisa inteligente no acervo | Produção Jurídica | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 065 | Perguntar aos documentos | Produção Jurídica | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 066 | Cadernos de pesquisa / NotebookLM | Produção Jurídica | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 067 | Índice RAG e fontes indexadas | Produção Jurídica | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 068 | Jurisprudência e precedentes internos | Produção Jurídica | 89 | 97 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 069 | Prompts jurídicos | Produção Jurídica | 90.5 | 98.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 070 | Checklists e playbooks | Produção Jurídica | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 071 | Revisões pendentes | Produção Jurídica | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 072 | Documentos enviados para aprovação | Produção Jurídica | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 073 | Histórico de versões | Produção Jurídica | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 074 | Lista de contratos | Gestão de Contratos | 84 | 92 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 075 | Ficha de contrato | Gestão de Contratos | 86 | 90.5 | 95.5 | Bom para revisao manual | P3 links-mortos; P3 foco-fraco; P3 sem-reduced-motion |
| 076 | Contratos do escritório | Gestão de Contratos | 89 | 97 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 077 | Contratos de clientes | Gestão de Contratos | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 078 | Gestão contratual | Gestão de Contratos | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 079 | Modelos de contrato | Gestão de Contratos | 84 | 93.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 080 | Propostas convertidas | Gestão de Contratos | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 081 | Assinaturas | Gestão de Contratos | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 082 | Reajustes | Gestão de Contratos | 90.5 | 98.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 083 | Alertas contratuais | Gestão de Contratos | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 084 | Kanban de prospects | CRM | 86 | 94 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 085 | Lista de prospects | CRM | 86 | 94 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 086 | Campanhas | CRM | 79.5 | 89 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 087 | Conversas | CRM | 81 | 89 | 92 | Revisar fino | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 088 | Propostas | CRM | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 089 | Parcerias | CRM | 81 | 89 | 92 | Revisar fino | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 090 | Portal de proposta | CRM | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 091 | Automações comerciais | CRM | 84.5 | 94 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 092 | Relatórios comerciais | CRM | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 093 | Caixa Inteligente | Comunicações | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 094 | E-mails | Comunicações | 79 | 97 | 82 | Revisar fino | P1 botoes-sem-acao-evidente; P2 icone-sem-label; P3 foco-fraco |
| 095 | WhatsApp | Comunicações | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 096 | Conversas por pessoa/processo | Comunicações | 87.5 | 92 | 95.5 | Bom para revisao manual | P3 links-mortos; P3 foco-fraco; P3 sem-reduced-motion |
| 097 | Fila de envios | Comunicações | 89 | 97 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 098 | Modelos de mensagens | Comunicações | 90.5 | 97 | 93.5 | Bom para revisao manual | P2 icone-sem-label; P3 sem-reduced-motion; P3 raio-excessivo |
| 099 | Regras de comunicação | Comunicações | 71 | 90.5 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |
| 100 | Webhooks recebidos | Comunicações | 82.5 | 90.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 101 | Auditoria de comunicações | Comunicações | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 102 | Dashboard financeiro | Financeiro | 92.5 | 95.5 | 97 | Bom para revisao manual | P3 foco-fraco; P3 sem-reduced-motion; P3 fonte-fora-do-padrao |
| 103 | Faturas | Financeiro | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 104 | Receitas | Financeiro | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 105 | Despesas | Financeiro | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 106 | Custas/despesas processuais | Financeiro | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 107 | Honorários por processo/cliente | Financeiro | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 108 | Honorários recorrentes | Financeiro | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 109 | Honorários de êxito | Financeiro | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 110 | Retainers | Financeiro | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 111 | Reembolsos | Financeiro | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 112 | Recibos e notas fiscais, quando integrado | Financeiro | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 113 | Conciliação de cobranças | Financeiro | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 114 | Timesheet faturável | Financeiro | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 115 | Integração Asaas | Financeiro | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 116 | Relatórios financeiros | Financeiro | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 117 | Chat principal | Chat com I.A. | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 118 | Agentes | Chat com I.A. | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 119 | Biblioteca de prompts | Chat com I.A. | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 120 | Geradores de prompts | Chat com I.A. | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 121 | Arquivos de trabalho | Chat com I.A. | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 122 | Contextos salvos | Chat com I.A. | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 123 | Histórico | Chat com I.A. | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 124 | Ações rápidas | Chat com I.A. | 84 | 92 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 125 | Painel de automações | Automações | 89 | 92 | 97 | Bom para revisao manual | P3 foco-fraco; P3 sem-reduced-motion; P2 paleta-fora-do-dossie |
| 126 | Receitas de automação | Automações | 84 | 92 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 127 | Jobs em execução | Automações | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 128 | Aprovações pendentes | Automações | 87 | 95 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 129 | Logs | Automações | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 130 | Webhooks | Automações | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 131 | Robôs assistidos | Automações | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 132 | Regras | Automações | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 133 | Dashboard executivo | Relatórios | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 134 | BI jurídico | Relatórios | 89 | 95.5 | 93.5 | Bom para revisao manual | P2 icone-sem-label; P3 sem-reduced-motion; P3 fonte-fora-do-padrao |
| 135 | BI financeiro | Relatórios | 84 | 93.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 136 | BI comercial | Relatórios | 89 | 97 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 137 | Produtividade | Relatórios | 85.5 | 93.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 138 | Relatórios customizados | Relatórios | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 139 | Exportações | Relatórios | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 140 | Visão administrativa | Administração | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 141 | Escritório | Administração | 85.5 | 93.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 142 | Usuários | Administração | 84 | 93.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 143 | Equipes | Administração | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 144 | Perfis e permissões | Administração | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 145 | Segurança e 2FA | Administração | 84 | 93.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 146 | Certificado digital | Administração | 77.5 | 97 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |
| 147 | Integrações | Administração | 84 | 92 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 148 | E-mails e notificações | Administração | 84 | 92 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 149 | WhatsApp | Administração | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 150 | Preferências de avisos | Administração | 84 | 93.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 151 | Escalonamento de alertas | Administração | 76 | 95.5 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |
| 152 | Cloud documents | Administração | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 153 | Calendários | Administração | 89 | 98.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 154 | Tribunais e consultas | Administração | 71 | 90.5 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |
| 155 | Modelos de documentos | Administração | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 156 | Atividades predefinidas | Administração | 71 | 90.5 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |
| 157 | Regras de automação | Administração | 87.5 | 97 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 158 | Logs e auditoria | Administração | 72.5 | 92 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |
| 159 | Dispositivos conectados | Administração | 72.5 | 92 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |
| 160 | Webhooks recebidos | Administração | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 161 | Fila de reprocessamento | Administração | 81 | 90.5 | 90.5 | Revisar fino | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 162 | Custos e limites de integrações | Administração | 72.5 | 90.5 | 82 | Revisar fino | P1 botoes-sem-acao-evidente; P2 icone-sem-label; P3 foco-fraco |
| 163 | Retenção e descarte | Administração | 74 | 92 | 82 | Revisar fino | P1 botoes-sem-acao-evidente; P2 icone-sem-label; P3 foco-fraco |
| 164 | Legal hold | Administração | 92.5 | 97 | 95.5 | Bom para revisao manual | P3 links-mortos; P3 foco-fraco; P3 sem-reduced-motion |
| 165 | Backup e restauração | Administração | 79 | 97 | 82 | Revisar fino | P1 botoes-sem-acao-evidente; P2 icone-sem-label; P3 foco-fraco |
| 166 | Página pública de proposta | Portal do Cliente | 87.5 | 95.5 | 92 | Bom para revisao manual | P2 icone-sem-label; P3 foco-fraco; P3 sem-reduced-motion |
| 167 | Página de status do serviço | Portal do Cliente | 82.5 | 92 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 168 | Upload de documentos | Portal do Cliente | 71 | 90.5 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |
| 169 | Visualização de contratos | Portal do Cliente | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 170 | Visualização de faturas | Portal do Cliente | 86 | 95.5 | 90.5 | Bom para revisao manual | P3 links-mortos; P2 icone-sem-label; P3 foco-fraco |
| 171 | Mensagens básicas | Portal do Cliente | 76 | 95.5 | 80.5 | Revisar fino | P1 botoes-sem-acao-evidente; P3 links-mortos; P2 icone-sem-label |

## Telas que exigem atencao primeiro

## Recomendacoes para o GPT 5.5

1. Manter a tela autonoma, mas sem depender de CDN, imagem externa ou chamada HTTP.
2. Em cada tela, criar pelo menos seis botoes com comportamento visual demonstravel: drawer, modal, wizard, troca de aba, filtro aplicado, estado vazio/erro ou confirmacao auditavel.
3. Incluir estados intermediarios reais: loading/skeleton, vazio, sem resultado, erro, pendente de configuracao, dry-run e aguardando aprovacao humana, conforme o modulo.
4. Para qualquer acao de IA, mostrar fontes, vinculo, permissao, nivel de confianca, responsavel humano e trilha de auditoria.
5. Preservar visual LegalOS: navy/grafite, dourado e azul, cards de 8px, tabelas densas, sidebar/topbar e tipografia Inter/SF/Segoe.
6. Mobile nao pode ser desktop espremido: listas viram cards, filtros viram drawer/bottom sheet e formularios longos viram etapas.
7. Usar somente dados ficticios seguros, sem e-mails, telefones, CNJs ou CPFs/CNPJs que parecam reais de clientes.
