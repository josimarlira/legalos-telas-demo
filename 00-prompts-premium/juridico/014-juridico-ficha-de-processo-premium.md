# 014 - Jurídico / Ficha de processo - Prompt Premium

Slug: `juridico-ficha-de-processo`
Modulo: `Jurídico`
Tipo: `detail`
Versao do prompt: `premium-manual-v01`

## Onde salvar a resposta depois

- Resposta bruta: `01-respostas-brutas-gpt55/juridico/juridico-ficha-de-processo_v01.md`
- HTML limpo gerado: `02-html-gerado/juridico/juridico-ficha-de-processo_v01.html`
- HTML revisado: `03-html-revisado/juridico/juridico-ficha-de-processo_v01.html`
- HTML aprovado: `04-telas-aprovadas/juridico/juridico-ficha-de-processo.html`

## Prompt para colar no GPT 5.5

## Identificacao para organizar o chat

Titulo desejado desta conversa no ChatGPT: "014 - juridico-ficha-de-processo - Ficha de processo"

Se a interface do ChatGPT criar ou sugerir nome automaticamente, priorize esse titulo. Nao inclua esse titulo na resposta final.

Voce e o GPT 5.5 atuando como designer senior de produto juridico, engenheiro frontend e arquiteto de sistemas para escritorio de advocacia empresarial. Gere UMA tela individual, completa e especifica do LegalOS.

Nao faca tela generica. Nao faca landing page. Nao use hero. Nao use cliches juridicos visuais. A tela deve parecer parte real de um sistema operacional juridico premium usado todos os dias.

## Formato obrigatorio da resposta

Gere a resposta como um arquivo Markdown bruto, para ser salvo exatamente em:
`01-respostas-brutas-gpt55/juridico/juridico-ficha-de-processo_v01.md`

Se a interface do ChatGPT permitir criar arquivo para download, crie um arquivo Markdown chamado:
`juridico-ficha-de-processo_v01.md`

Se nao permitir arquivo para download, responda no chat seguindo exatamente esta estrutura, sem explicacoes adicionais:

NOME_DO_ARQUIVO_BRUTO: juridico-ficha-de-processo_v01.md
NOME_DO_HTML_LIMPO: juridico-ficha-de-processo_v01.html

```html
<!doctype html>
...
</html>
```

Dentro do bloco ```html```, gere HTML completo, autonomo e pronto para salvar. A primeira linha dentro do bloco deve ser exatamente `<!doctype html>`. A ultima linha dentro do bloco deve ser exatamente `</html>`.

Inclua CSS e JavaScript embutidos no proprio HTML. Nao use backend real, banco real, chamadas externas reais, CDN obrigatoria, dados reais, OAB real, telefone real, e-mail real ou informacao sensivel verdadeira.

## Sistema

LegalOS e um sistema operacional juridico empresarial para escritorio de advocacia. Ele une gestao de processos, pessoas, documentos, contratos, CRM, financeiro, comunicacoes, automacoes, relatorios, administracao, portal do cliente e IA juridica assistiva.

## Tela solicitada

- Tela: "Ficha de processo"
- Slug: "juridico-ficha-de-processo"
- Modulo: "Jurídico"
- Tipo de tela: "detail"
- Usuarios principais: advogados, controladoria juridica, socios, secretaria de prazos e administradores
- Foco funcional: processos, casos/nucleos juridicos, partes, recursos, cumprimentos, publicacoes, prazos, audiencias e estrategia
- Objetos de negocio: CNJ, caso/nucleo, cliente, adverso, tribunal, vara, instancia, fase, recurso, cumprimento, prazo, publicacao e documento
- Acoes esperadas: novo processo, importar CNJ/OAB, abrir ficha, tratar publicacao, calcular prazo, criar recurso, atualizar tribunal, analisar com IA
- Dados esperados: CNJ ficticio, caso, cliente, posicao do cliente, adverso, fase, instancia, risco, responsavel, prazo, ultimo andamento e origem

Especificacao original desta tela:
Tela: Ficha de processo
Modulo: Jurídico
Estilo: LegalOS central de comando juridica premium, fundo navy/grafite, acentos dourado e azul, densidade operacional, sem landing page e sem cliches juridicos.
Shell: sidebar, topbar, busca global, botao Novo, timer, notificacoes, fila de automacoes, usuario e IA contextual.
Objetivo: Gerenciar casos, processos, tramitações, fases, recursos, relações processuais, publicações, prazos e estratégia jurídica. Nesta tela, o foco é “Ficha de processo”, com operação rastreável e contexto preservado.
Blocos: Cabeçalho contextual; Badges de status, risco e prioridade; Ações rápidas; Abas de contexto; Widgets operacionais; Histórico; Auditoria; IA contextual
Dados: Dados cadastrais ou processuais; Vínculos; Responsáveis; Eventos recentes; Documentos; Comunicações; Horas; Auditoria
Botoes: Editar; Nova tarefa; Novo compromisso; Adicionar documento; Enviar mensagem; Analisar com IA; Iniciar timer; Mais ações
Estados: Carregando (skeleton); Vazio; Com dados; Filtro sem resultado; Erro recuperável; Integração pendente; Dry-run; Aguardando aprovação; Sem permissão
Obrigatorio: Detalhar abas juridicas, wizards de recurso, cumprimento/execucao, processo contrario/conexo, baixar integra, publicacoes e prazos.
Criterio: botoes principais nao terminam em toast; devem abrir estado visual especifico com fonte, vinculo, status e auditoria.

## Anatomia obrigatoria para este tipo de tela

Crie ficha completa com cabecalho contextual, badges, acoes principais, abas reais, widgets de resumo, historico/auditoria, paineis laterais e relacoes vinculadas.

## Regras especificas inferidas do modulo e do nome da tela

- Inclua CNJ ficticio, tribunal, vara, instancia, fase, posicao do cliente, adverso, ultimo andamento, publicacao, prazo, responsavel, risco, monitoramento e auditoria. Acoes juridicas criticas devem exigir confirmacao humana.

## Especificacao detalhada obrigatoria da Ficha de Processo

Esta tela precisa ser uma ficha operacional completa de processo, nao um resumo bonito. Use como processo principal ficticio:

- Processo: 0001234-56.2026.8.26.0100
- Caso/Nucleo: Caso Atlas x Delta - fornecimento industrial
- Cliente: Atlas Equipamentos Ltda.
- Parte adversa: Delta Servicos Industriais S.A.
- Posicao do cliente: Requerente no processo principal
- Tipo/classe: Acao de obrigacao de fazer c/c perdas e danos
- Tribunal: TJSP
- Orgao/Vara: 3a Vara Empresarial da Capital
- Fase atual: Conhecimento - despacho de saneamento
- Status judicial: Em andamento
- Status operacional: Aguardando manifestacao sobre documentos
- Responsavel: Ana Martins Demo
- Risco: Alto
- Prioridade: Critica
- Monitoramento: Parcial, com integracao pendente

Cabecalho juridico denso:
- breadcrumb Juridico / Processos / Ficha de processo;
- H1 com CNJ e nome curto do caso;
- badges de tipo de registro, risco, prioridade, fase, monitoramento, integracao e dados demonstrativos;
- bloco compacto cliente x adverso, deixando claro que a posicao processual muda por processo;
- botao Abrir no tribunal com estado de integracao/dry-run, nunca como link real.

Acoes obrigatorias no cabecalho:
- Editar
- Vincular a caso/nucleo
- Adicionar tramitacao/instancia
- Adicionar fase
- Criar recurso
- Criar cumprimento/execucao
- Vincular processo existente
- Criar processo contrario/conexo
- Criar incidente/apenso
- Atualizar tribunal
- Baixar integra
- Gerar prazo
- Nova tarefa
- Nova audiencia
- Enviar mensagem ao cliente
- Analisar despacho com IA
- Gerar peca com IA
- Gerar guia/custas
- Iniciar timer
- Abrir pasta
- Encerrar processo
- Mais acoes

Abas obrigatorias:
- Resumo
- Partes e representacao
- Instancias e tramitacoes
- Fases
- Recursos
- Desdobramentos e processos relacionados
- Andamentos e publicacoes
- Prazos e tarefas
- Audiencias
- Documentos
- Comunicacoes
- Valores
- Pedidos/objetos
- Horas
- Comentarios
- Encerramento
- Auditoria

Aba Resumo:
- arvore processual mostrando processo principal, recurso ficticio, cumprimento/execucao, processo contrario/conexo e incidente/apenso;
- proximos prazos;
- ultimo andamento;
- publicacoes pendentes;
- documentos recentes;
- valores/custas/garantias;
- horas lancadas;
- tarefas abertas;
- recomendacoes de IA com fontes, confianca, lacunas e revisao humana obrigatoria;
- historico curto de auditoria.

Aba Partes e representacao:
- tabela/lista com pessoa, papel processual, lado operacional, cliente principal, representantes, advogados, documento mascarado, contato e observacoes;
- demonstrar que cliente nao e sempre autor: incluir exemplos como autor/reu/exequente/executado/agravante/agravado;
- painel "Consistencia de partes" com alertas de cadastro incompleto, papel divergente, possivel duplicidade e adverso ja existente em outro caso.

Aba Instancias e tramitacoes:
- separar grau de jurisdicao de fase processual;
- blocos 1o grau, 2o grau e Tribunais Superiores;
- cada bloco com tribunal, orgao, vara/camara, classe, datas, status e fonte;
- aviso discreto no UI: "Recurso nao e fase; cumprimento com novo CNJ deve ser processo relacionado."

Aba Recursos:
- lista de recursos vinculados a decisoes de origem;
- exemplos: embargos de declaracao, agravo de instrumento, apelacao, recurso especial ou agravo interno;
- cada recurso com decisao recorrida, tipo, tribunal destino, prazo, responsavel, status, documentos, risco e tarefas associadas;
- lateral com checklist de decisao de origem, prazo, preparo/custas, documentos, minuta, protocolo, comunicacao ao cliente e auditoria.

Aba Desdobramentos:
- arvore/lista de relacoes processuais: cumprimento de sentenca, execucao, incidente, apenso, dependente, conexo, contrario, reconvencao, carta precatoria, embargos e outro;
- cada item com CNJ ficticio, tipo de relacao, direcao, cliente/adverso naquele processo, tribunal, fase, status, confianca da relacao, confirmado por e data;
- deixar claro que processo contrario/conexo e autonomo, nao subprocesso.

Aba Andamentos e publicacoes:
- duas colunas: timeline de andamentos processuais e fila de publicacoes/intimacoes vinculadas;
- cada andamento com data, origem, tipo, resumo, documento, fonte e status de saneamento;
- publicacoes com status nova/tratada/descartada/sem vinculo/com prazo sugerido, teor resumido, risco, responsavel e prazo sugerido.

Aba Prazos e tarefas:
- separar prazo processual de tarefa interna;
- cards compactos: prazos fatais, tarefas abertas, audiencias, atrasados e aguardando cliente;
- lista unificada com tipo, origem, responsavel, data limite, status, prioridade, fonte e vinculo com publicacao/andamento/documento.

Aba Documentos / Valores / Custas / Horas:
- documentos com pasta/GED, versoes, origem, permissao e status de sincronizacao;
- valores com valor da causa, provisionado, risco, pedidos/objetos e sucumbencia;
- custas/garantias com guias, depositos, garantias, vencimentos e status;
- horas com timer, lancamentos, responsavel, atividade e faturavel/nao faturavel.

Drawers/wizards obrigatorios acionados por botoes:
- "Criar recurso": wizard com etapas Decisao de origem, Tipo de recurso, Prazo e tribunal, Documentos, Tarefas, Revisao.
- "Criar cumprimento/execucao": wizard perguntando se tramita no mesmo CNJ ou em novo CNJ; se novo CNJ, criar processo autonomo relacionado.
- "Criar processo contrario/conexo": wizard com tipo de relacao, identificacao, partes, vinculo com caso e revisao.
- "Vincular processo existente": drawer com busca por CNJ/parte/cliente/caso, previa lado a lado e justificativa se confianca baixa.
- "Baixar integra": drawer com fonte, permissao, status do tribunal, dry-run, custo/limite e auditoria.
- "Gerar prazo": modal/drawer com data da publicacao, regra de contagem, calendario/tribunal, suspensoes, feriados e resultado como rascunho.
- "Atualizar tribunal": drawer com status das fontes, integracao pendente, dry-run, log planejado e confirmacao.
- "Encerrar processo": wizard com pendencias, motivo, data, resultado, documentos, financeiro/horas e aprovacao humana.

Estados intermediarios visiveis:
- carregando com skeleton da ficha;
- integracao pendente para consulta tribunal;
- dry-run de atualizacao/baixar integra;
- aguardando aprovacao para IA/automacao sensivel;
- sem permissao para valores financeiros ou exportacao completa;
- erro recuperavel de fonte externa;
- aba sem dados com acao clara;
- confirmacao de acao critica com trilha de auditoria.

IA contextual:
- painel lateral fixo ou drawer com resumo juridico, fontes usadas, confianca, lacunas, data de indexacao, permissao, auditoria e revisao humana obrigatoria;
- nao permitir que IA conclua ato juridico sozinha;
- botoes da IA: registrar analise como nota, criar tarefa sugerida, abrir fontes, pedir revisao do socio.

## Design system obrigatorio

- Fundo navy/grafite escuro, sofisticado e profissional.
- Acentos em dourado e azul, sem dominar a tela.
- Estados funcionais em verde, amarelo, vermelho e roxo apenas quando fizer sentido.
- Tipografia limpa, moderna e legivel.
- Densidade media/alta, com informacao operacional bem organizada.
- Sidebar e topbar consistentes.
- Topbar com busca global, botao Novo, timer, notificacoes, fila de automacoes, status de integracoes, usuario e acesso a IA contextual.
- Cards discretos, bordas finas, raio moderado e sombras sutis.
- Tabelas compactas, filtros, badges, tabs, drawers, wizards, modais e paineis de contexto quando aplicavel.
- Nada de martelo, balanca, toga, colunas gregas, imagens decorativas ou estetica infantil.
- Mobile 390x844 com navegacao compacta, cards, bottom sheets e sem overflow horizontal.

## Estrutura minima da tela

1. Shell global com sidebar/topbar e item do modulo ativo.
2. Breadcrumb e cabecalho contextual com titulo da tela, subtitulo operacional, badges de status e acoes principais.
3. Area principal especifica da tela, obedecendo o tipo "detail".
4. Pelo menos um painel de contexto, preview lateral, drawer, wizard ou modal funcional.
5. Estados intermediarios desenhados: carregando/skeleton, vazio, filtro sem resultado, erro recuperavel, integracao pendente, dry-run, aguardando aprovacao e sem permissao quando fizer sentido.
6. IA contextual discreta e auditavel se houver analise, automacao, classificacao, resumo ou recomendacao.
7. Historico, fonte do dado ou trilha de auditoria sempre que houver acao sensivel.

## Interacoes obrigatorias

- Botoes principais devem abrir drawers, modais, wizards, popovers ou paineis visiveis. Nao termine a acao em toast generico.
- Acoes juridicas, financeiras, administrativas, externas ou de IA devem exigir confirmacao humana simulada.
- Mostrar fonte, vinculo, status, permissao e auditoria nas acoes relevantes.
- Incluir pelo menos 6 botoes funcionais com JavaScript simples.
- Incluir pelo menos 2 estados alternativos acessiveis por botoes ou abas.
- Se houver tabela/lista, incluir preview lateral e acao em lote.
- Se houver ficha/detalhe, incluir abas reais com conteudo especifico.
- Se houver configuracao, incluir teste/simulacao, logs e confirmacao para salvar.
- Se houver portal externo, incluir aviso de seguranca e uma acao principal por etapa.

## Dados ficticios

Use apenas dados demonstrativos. Sugestoes para esta tela:
Atlas Equipamentos Ltda.; Delta Servicos Industriais S.A.; Caso Atlas x Delta - fornecimento industrial; CNJ ficticio 0001234-56.2026.8.26.0100; TJSP; TRT2; TRF3; STJ; Ana Martins Demo; Rafael Nogueira Demo.

Regras de dados:
- CNJs devem ser ficticios.
- CPF/CNPJ devem ser obviamente demonstrativos.
- E-mails devem usar dominio .test.
- Telefones devem ser ficticios.
- Nao usar dados de clientes reais, processos reais, advogados reais ou informacoes pessoais reais.

## Criterios finais antes de responder

- A tela e claramente "Ficha de processo", nao uma tela generica.
- O modulo "Jurídico" fica evidente.
- O visual segue LegalOS premium navy/grafite, dourado e azul.
- Os botoes principais fazem algo visualmente especifico.
- Ha estados intermediarios de verdade.
- Ha responsividade mobile sem overflow horizontal.
- Ha dados ficticios coerentes com advocacia empresarial.
- Nao ha cliches juridicos.
- HTML comeca com <!doctype html> e termina com </html>.

Agora gere o HTML completo desta tela.
