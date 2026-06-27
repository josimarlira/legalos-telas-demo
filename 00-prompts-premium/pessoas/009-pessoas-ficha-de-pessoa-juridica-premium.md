# 009 - Pessoas / Ficha de pessoa jurídica - Prompt Premium

Slug: `pessoas-ficha-de-pessoa-juridica`
Modulo: `Pessoas`
Tipo: `detail`
Versao do prompt: `premium-manual-v01`

## Onde salvar a resposta depois

- Resposta bruta: `01-respostas-brutas-gpt55/pessoas/pessoas-ficha-de-pessoa-juridica_v01.md`
- HTML limpo gerado: `02-html-gerado/pessoas/pessoas-ficha-de-pessoa-juridica_v01.html`
- HTML revisado: `03-html-revisado/pessoas/pessoas-ficha-de-pessoa-juridica_v01.html`
- HTML aprovado: `04-telas-aprovadas/pessoas/pessoas-ficha-de-pessoa-juridica.html`

## Prompt para colar no GPT 5.5

## Identificacao para organizar o chat

Titulo desejado desta conversa no ChatGPT: "009 - pessoas-ficha-de-pessoa-juridica - Ficha de pessoa jurídica"

Se a interface do ChatGPT criar ou sugerir nome automaticamente, priorize esse titulo. Nao inclua esse titulo na resposta final.

Voce e o GPT 5.5 atuando como designer senior de produto juridico, engenheiro frontend e arquiteto de sistemas para escritorio de advocacia empresarial. Gere UMA tela individual, completa e especifica do LegalOS.

Nao faca tela generica. Nao faca landing page. Nao use hero. Nao use cliches juridicos visuais. A tela deve parecer parte real de um sistema operacional juridico premium usado todos os dias.

## Formato obrigatorio da resposta

Gere a resposta como um arquivo Markdown bruto, para ser salvo exatamente em:
`01-respostas-brutas-gpt55/pessoas/pessoas-ficha-de-pessoa-juridica_v01.md`

Se a interface do ChatGPT permitir criar arquivo para download, crie um arquivo Markdown chamado:
`pessoas-ficha-de-pessoa-juridica_v01.md`

Se nao permitir arquivo para download, responda no chat seguindo exatamente esta estrutura, sem explicacoes adicionais:

NOME_DO_ARQUIVO_BRUTO: pessoas-ficha-de-pessoa-juridica_v01.md
NOME_DO_HTML_LIMPO: pessoas-ficha-de-pessoa-juridica_v01.html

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

- Tela: "Ficha de pessoa jurídica"
- Slug: "pessoas-ficha-de-pessoa-juridica"
- Modulo: "Pessoas"
- Tipo de tela: "detail"
- Usuarios principais: advogados, secretaria, CRM, financeiro e socios gestores
- Foco funcional: clientes, prospects, adversos, parceiros, contatos, grupos economicos, conflitos e historico relacional
- Objetos de negocio: pessoa fisica, pessoa juridica, documentos, contatos, vinculos, processos, contratos, consentimentos e auditoria
- Acoes esperadas: nova pessoa, importar/enriquecer CPF/CNPJ, checar conflito, abrir ficha, enviar mensagem, vincular processo, exportar dossie
- Dados esperados: nome, tipo, documento mascarado, papel, responsavel, tags, ultimo contato, risco de conflito, origem e status

Especificacao original desta tela:
Tela: Ficha de pessoa jurídica
Modulo: Pessoas
Estilo: LegalOS central de comando juridica premium, fundo navy/grafite, acentos dourado e azul, densidade operacional, sem landing page e sem cliches juridicos.
Shell: sidebar, topbar, busca global, botao Novo, timer, notificacoes, fila de automacoes, usuario e IA contextual.
Objetivo: Centralizar pessoas físicas e jurídicas, vínculos, consentimentos, conflitos, histórico e relacionamento transversal. Nesta tela, o foco é “Ficha de pessoa jurídica”, com operação rastreável e contexto preservado.
Blocos: Cabeçalho contextual; Badges de status, risco e prioridade; Ações rápidas; Abas de contexto; Widgets operacionais; Histórico; Auditoria; IA contextual
Dados: Dados cadastrais ou processuais; Vínculos; Responsáveis; Eventos recentes; Documentos; Comunicações; Horas; Auditoria
Botoes: Editar; Nova tarefa; Novo compromisso; Adicionar documento; Enviar mensagem; Analisar com IA; Iniciar timer; Mais ações
Estados: Carregando (skeleton); Vazio; Com dados; Filtro sem resultado; Erro recuperável; Integração pendente; Dry-run; Aguardando aprovação; Sem permissão
Obrigatorio: Abrir ficha profunda com abas, KPIs, historico, auditoria e acoes contextuais reais.
Criterio: botoes principais nao terminam em toast; devem abrir estado visual especifico com fonte, vinculo, status e auditoria.

## Anatomia obrigatoria para este tipo de tela

Crie ficha completa com cabecalho contextual, badges, acoes principais, abas reais, widgets de resumo, historico/auditoria, paineis laterais e relacoes vinculadas.

## Regras especificas inferidas do modulo e do nome da tela

- Inclua pessoa fisica/juridica, papel no escritorio, documento mascarado, contatos, responsavel, tags, vinculos, conflitos, consentimentos, historico e checagem antes de conversao.

## Especificacao detalhada obrigatoria da Ficha de Pessoa Juridica

Esta tela precisa ser uma ficha profunda de cliente/empresa no LegalOS, funcionando como CRM juridico + cadastro juridico + base de relacionamento + auditoria. Nao pode parecer agenda de contatos simples.

Pessoa juridica ficticia principal:

- Nome: Atlas Equipamentos Ltda.
- Tipo: Cliente PJ
- Documento: 00.000.000/0001-00, demonstrativo
- Status: Ativo
- Responsavel interno: Ana Martins Demo
- Cidade/UF: Sao Paulo/SP
- Segmento: Industria e fornecimento tecnico
- Tags: cliente, mensalista, industria, contencioso, consultivo
- Badges: "mensalista", "sem conflito ativo", "LGPD ok", "documentos pendentes"
- Contato principal: Marina Costa Exemplo, diretora administrativa
- E-mail demonstrativo: juridico@atlas-demo.test
- Telefone ficticio: (11) 90000-0000

Cabecalho contextual:
- breadcrumb Pessoas / Pessoa juridica / Atlas Equipamentos Ltda.;
- H1 com nome da empresa;
- identificacao compacta com tipo, documento mascarado, status, responsavel, cidade/UF, segmento e tags;
- badges de relacionamento, risco, LGPD, conflito e dados demonstrativos;
- indicador de ultima atualizacao e origem do dado.

Acoes obrigatorias no cabecalho:
- Editar
- Novo processo
- Novo atendimento consultivo
- Nova tarefa
- Novo compromisso
- Novo documento
- Enviar e-mail
- Enviar WhatsApp
- Criar proposta
- Criar contrato
- Abrir pasta
- Checar conflito
- Analisar com IA
- Iniciar timer
- Exportar dossie
- Mais acoes

Abas obrigatorias:
- Resumo
- Dados cadastrais
- Contatos
- Relacionamentos e vinculos
- Processos
- Consultivo
- Contratos
- Documentos
- Comunicacoes
- Financeiro
- Propostas
- Atividades
- Horas
- Procuracoes
- LGPD e consentimentos
- Conflitos e impedimentos
- Auditoria

Aba Resumo:
- widgets compactos de relacionamento, processos ativos, demandas consultivas, pendencias, ultimas comunicacoes, documentos recentes, contratos, horas do mes, propostas abertas, financeiro permitido, proxima acao e risco de conflito;
- painel "Linha do tempo recente" com eventos de cadastro, e-mail, processo, documento, contrato e tarefa;
- painel de IA contextual com fontes, confianca, lacunas, data de indexacao, permissao e aviso de revisao humana obrigatoria.

Aba Dados cadastrais:
- blocos Identificacao, Documentos, Endereco, Contatos institucionais, Responsavel interno, Classificacao, LGPD e Observacoes;
- formulario em estado de visualizacao e drawer "Editar dados";
- alteracao de documento ou status exige motivo e registra auditoria;
- mostrar estado de duplicidade possivel se CNPJ/dados coincidirem.

Aba Contatos:
- lista de pessoas fisicas vinculadas com nome, papel, e-mail .test, telefone ficticio, WhatsApp, status de consentimento, ultimo contato e responsavel;
- destaque para Marina Costa Exemplo como contato principal;
- acoes: Novo contato, Editar papel, Registrar consentimento, Enviar mensagem, Nova tarefa.

Aba Relacionamentos e vinculos:
- grafo/lista hibrida, profissional e legivel, sem visual infantil;
- pessoa central Atlas Equipamentos Ltda.;
- ligacoes para representantes, empresas do grupo, adversos conhecidos, parceiros, advogados externos, processos e contratos;
- badges de tipo de vinculo: representante, controlador, coligada, adverso, parceiro, procurador, contato financeiro;
- painel lateral de detalhe do vinculo com origem, fonte, data, responsavel, confianca, observacoes e auditoria.

Aba Processos:
- tabela compacta de processos vinculados, com CNJ ficticio apenas como dado vinculado, caso/nucleo, posicao da pessoa, adverso, tribunal, fase, proximo prazo, risco e responsavel;
- acoes por linha: Abrir processo, Novo prazo, Nova tarefa, Enviar mensagem, Iniciar timer;
- botoes: Novo processo vinculado, Vincular processo existente, Ver arvore de relacionamentos.

Aba Consultivo:
- demandas consultivas, pareceres, documentos e tarefas internas sem processo judicial;
- campos: assunto, area, responsavel, prazo interno, status, documentos e proxima acao;
- acoes: Novo atendimento, Gerar parecer, Criar tarefa, Solicitar documento.

Aba Documentos / Comunicacoes / Propostas / Contratos:
- usar subabas ou secoes separadas, nunca misturar tudo em lista unica;
- documentos com pasta, tipo, versao, permissao, origem e status de sincronizacao;
- comunicacoes por e-mail/WhatsApp com canal, assunto, responsavel, vinculo e status;
- propostas com etapa comercial, valor permitido/mascarado, responsavel e proxima acao;
- contratos com tipo, vigencia, assinatura, status, responsavel e alerta.

Aba Financeiro:
- mostrar dados financeiros somente quando permitido;
- incluir estado "sem permissao" para valores sensiveis;
- exibir faturas demonstrativas, honorarios recorrentes, pendencias, reembolsos e vinculo com contratos, sempre com dados ficticios.

Aba LGPD e consentimentos:
- bases legais, consentimentos, preferencias de canal, historico de aceite, retencao e responsavel;
- acao Registrar consentimento abre drawer com canal, escopo, validade e auditoria.

Aba Conflitos e impedimentos:
- fluxo juridico serio de checagem de conflito;
- mostrar parametros: pessoa, grupo economico, partes relacionadas, area juridica, origem do contato e responsavel;
- resultados: clientes existentes relacionados, adversos encontrados, processos com partes semelhantes, contratos ativos, CRM/propostas e comunicacoes relevantes;
- decisao humana: liberado, potencial, bloqueado ou aguardando aprovacao, com justificativa e auditoria.

Aba Auditoria:
- timeline com data, usuario ficticio, acao, modulo, origem e detalhes;
- eventos: criacao, edicao de documento, alteracao de status, conflito checado, consentimento registrado, exportacao de dossie e envio de mensagem;
- filtros por periodo, usuario, tipo de evento e sensibilidade.

Drawers/modais/wizards obrigatorios acionados por botoes:
- "Editar": drawer com dados cadastrais e painel antes/depois;
- "Checar conflito": drawer ou tela lateral com progresso de fontes, resultados e decisao humana;
- "Novo processo": drawer com dados da pessoa pre-preenchidos;
- "Enviar WhatsApp": composer assistido com canal pendente/configurado e aprovacao antes de envio;
- "Criar proposta": wizard curto com servico, escopo, responsavel, valor demonstrativo e checagem de conflito;
- "Criar contrato": wizard a partir de modelo/proposta;
- "Solicitar documento": drawer com checklist e canal de envio;
- "Exportar dossie": modal de confirmacao com escopo e dados sensiveis;
- "Analisar com IA": painel com resumo, fontes, confianca, lacunas e acao de registrar nota.

Estados intermediarios visiveis:
- skeleton da ficha;
- cadastro incompleto;
- conflito potencial aguardando aprovacao;
- integracao de enriquecimento CPF/CNPJ pendente;
- dry-run de enriquecimento/importacao;
- tentativa sem permissao para financeiro/exportacao;
- filtro sem resultado em processos/documentos/comunicacoes;
- erro recuperavel de sincronizacao de documentos ou canal de comunicacao.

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
Atlas Equipamentos Ltda.; Horizonte Energia Renovavel Ltda.; Marina Costa Exemplo; Rafael Nogueira Demo; documentos demonstrativos 00.000.000/0001-00 e 000.000.000-00; e-mails .test.

Regras de dados:
- CNJs devem ser ficticios.
- CPF/CNPJ devem ser obviamente demonstrativos.
- E-mails devem usar dominio .test.
- Telefones devem ser ficticios.
- Nao usar dados de clientes reais, processos reais, advogados reais ou informacoes pessoais reais.

## Criterios finais antes de responder

- A tela e claramente "Ficha de pessoa jurídica", nao uma tela generica.
- O modulo "Pessoas" fica evidente.
- O visual segue LegalOS premium navy/grafite, dourado e azul.
- Os botoes principais fazem algo visualmente especifico.
- Ha estados intermediarios de verdade.
- Ha responsividade mobile sem overflow horizontal.
- Ha dados ficticios coerentes com advocacia empresarial.
- Nao ha cliches juridicos.
- HTML comeca com <!doctype html> e termina com </html>.

Agora gere o HTML completo desta tela.
