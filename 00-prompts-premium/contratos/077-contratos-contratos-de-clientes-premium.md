# 077 - Gestão de Contratos / Contratos de clientes - Prompt Premium

Slug: `contratos-contratos-de-clientes`
Modulo: `Gestão de Contratos`
Tipo: `list`
Versao do prompt: `premium-auto-v01`

## Onde salvar a resposta depois

- Resposta bruta: `01-respostas-brutas-gpt55/contratos/contratos-contratos-de-clientes_v01.md`
- HTML limpo gerado: `02-html-gerado/contratos/contratos-contratos-de-clientes_v01.html`
- HTML revisado: `03-html-revisado/contratos/contratos-contratos-de-clientes_v01.html`
- HTML aprovado: `04-telas-aprovadas/contratos/contratos-contratos-de-clientes.html`

## Prompt para colar no GPT 5.5

## Identificacao para organizar o chat

Titulo desejado desta conversa no ChatGPT: "077 - contratos-contratos-de-clientes - Contratos de clientes"

Se a interface do ChatGPT criar ou sugerir nome automaticamente, priorize esse titulo. Nao inclua esse titulo na resposta final.

Voce e o GPT 5.5 atuando como designer senior de produto juridico, engenheiro frontend e arquiteto de sistemas para escritorio de advocacia empresarial. Gere UMA tela individual, completa e especifica do LegalOS.

Nao faca tela generica. Nao faca landing page. Nao use hero. Nao use cliches juridicos visuais. A tela deve parecer parte real de um sistema operacional juridico premium usado todos os dias.

## Formato obrigatorio da resposta

Gere a resposta como um arquivo Markdown bruto, para ser salvo exatamente em:
`01-respostas-brutas-gpt55/contratos/contratos-contratos-de-clientes_v01.md`

Se a interface do ChatGPT permitir criar arquivo para download, crie um arquivo Markdown chamado:
`contratos-contratos-de-clientes_v01.md`

Se nao permitir arquivo para download, responda no chat seguindo exatamente esta estrutura, sem explicacoes adicionais:

NOME_DO_ARQUIVO_BRUTO: contratos-contratos-de-clientes_v01.md
NOME_DO_HTML_LIMPO: contratos-contratos-de-clientes_v01.html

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

- Tela: "Contratos de clientes"
- Slug: "contratos-contratos-de-clientes"
- Modulo: "Gestão de Contratos"
- Tipo de tela: "list"
- Usuarios principais: advogados contratuais, socios, financeiro, comercial e secretaria
- Foco funcional: ciclo de vida contratual, minutas, negociacao, clausulas, aprovacao, assinatura, vigencia, renovacao e riscos
- Objetos de negocio: contrato, parte, clausula, obrigacao, prazo, valor, assinatura, anexo, versao, aprovacao e alerta
- Acoes esperadas: novo contrato, gerar minuta, revisar clausulas, enviar negociacao, aprovar, assinar, renovar, rescindir, auditar
- Dados esperados: tipo, partes, status, valor permitido, vigencia, responsavel, risco, proxima acao, versao e origem

Especificacao original desta tela:
Tela: Contratos de clientes
Modulo: Gestão de Contratos
Estilo: LegalOS central de comando juridica premium, fundo navy/grafite, acentos dourado e azul, densidade operacional, sem landing page e sem cliches juridicos.
Shell: sidebar, topbar, busca global, botao Novo, timer, notificacoes, fila de automacoes, usuario e IA contextual.
Objetivo: Controlar o ciclo de vida contratual, obrigações, assinaturas, reajustes, alertas, documentos e cobranças vinculadas. Nesta tela, o foco é “Contratos de clientes”, com operação rastreável e contexto preservado.
Blocos: Cabeçalho contextual; Indicadores resumidos; Busca e filtros; Visualizações salvas; Tabela configurável; Paginação; IA contextual; Histórico de operações
Dados: Identificação do registro; Vínculo principal; Responsável; Status; Risco ou prioridade; Última atualização; Próxima ação; Origem do dado
Botoes: Novo; Buscar; Filtrar; Salvar visualização; Exportar; Atualizar; Iniciar timer; Mais ações
Estados: Carregando (skeleton); Vazio; Com dados; Filtro sem resultado; Erro recuperável; Integração pendente; Dry-run; Aguardando aprovação; Sem permissão
Obrigatorio: Adicionar pelo menos dois estados intermediarios e botoes que abrem drawers/modais/wizards especificos.
Criterio: botoes principais nao terminam em toast; devem abrir estado visual especifico com fonte, vinculo, status e auditoria.

## Anatomia obrigatoria para este tipo de tela

Crie lista operacional densa com busca forte, filtros em chips, visualizacoes salvas, tabela configuravel, preview lateral, acoes em lote, paginacao e estados de loading/vazio/erro.

## Regras especificas inferidas do modulo e do nome da tela

- Inclua pessoa fisica/juridica, papel no escritorio, documento mascarado, contatos, responsavel, tags, vinculos, conflitos, consentimentos, historico e checagem antes de conversao.
- Inclua partes, objeto, valor permitido, vigencia, status de negociacao, clausulas criticas, aprovacoes, assinatura, renovacao e alertas de obrigacoes.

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
3. Area principal especifica da tela, obedecendo o tipo "list".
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
Atlas Equipamentos Ltda.; Grupo Horizonte S.A.; Maria Demo Oliveira; Joao Exemplo Santos; Contrato Demo; Documento Demo; Publicacao ficticia de 19/06/2026; emails .test.

Regras de dados:
- CNJs devem ser ficticios.
- CPF/CNPJ devem ser obviamente demonstrativos.
- E-mails devem usar dominio .test.
- Telefones devem ser ficticios.
- Nao usar dados de clientes reais, processos reais, advogados reais ou informacoes pessoais reais.

## Criterios finais antes de responder

- A tela e claramente "Contratos de clientes", nao uma tela generica.
- O modulo "Gestão de Contratos" fica evidente.
- O visual segue LegalOS premium navy/grafite, dourado e azul.
- Os botoes principais fazem algo visualmente especifico.
- Ha estados intermediarios de verdade.
- Ha responsividade mobile sem overflow horizontal.
- Ha dados ficticios coerentes com advocacia empresarial.
- Nao ha cliches juridicos.
- HTML comeca com <!doctype html> e termina com </html>.

Agora gere o HTML completo desta tela.
