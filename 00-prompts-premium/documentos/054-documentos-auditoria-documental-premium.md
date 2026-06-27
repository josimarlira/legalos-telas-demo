# 054 - Documentos / Auditoria documental - Prompt Premium

Slug: `documentos-auditoria-documental`
Modulo: `Documentos`
Tipo: `list`
Versao do prompt: `premium-auto-v01`

## Onde salvar a resposta depois

- Resposta bruta: `01-respostas-brutas-gpt55/documentos/documentos-auditoria-documental_v01.md`
- HTML limpo gerado: `02-html-gerado/documentos/documentos-auditoria-documental_v01.html`
- HTML revisado: `03-html-revisado/documentos/documentos-auditoria-documental_v01.html`
- HTML aprovado: `04-telas-aprovadas/documentos/documentos-auditoria-documental.html`

## Prompt para colar no GPT 5.5

## Identificacao para organizar o chat

Titulo desejado desta conversa no ChatGPT: "054 - documentos-auditoria-documental - Auditoria documental"

Se a interface do ChatGPT criar ou sugerir nome automaticamente, priorize esse titulo. Nao inclua esse titulo na resposta final.

Voce e o GPT 5.5 atuando como designer senior de produto juridico, engenheiro frontend e arquiteto de sistemas para escritorio de advocacia empresarial. Gere UMA tela individual, completa e especifica do LegalOS.

Nao faca tela generica. Nao faca landing page. Nao use hero. Nao use cliches juridicos visuais. A tela deve parecer parte real de um sistema operacional juridico premium usado todos os dias.

## Formato obrigatorio da resposta

Gere a resposta como um arquivo Markdown bruto, para ser salvo exatamente em:
`01-respostas-brutas-gpt55/documentos/documentos-auditoria-documental_v01.md`

Se a interface do ChatGPT permitir criar arquivo para download, crie um arquivo Markdown chamado:
`documentos-auditoria-documental_v01.md`

Se nao permitir arquivo para download, responda no chat seguindo exatamente esta estrutura, sem explicacoes adicionais:

NOME_DO_ARQUIVO_BRUTO: documentos-auditoria-documental_v01.md
NOME_DO_HTML_LIMPO: documentos-auditoria-documental_v01.html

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

- Tela: "Auditoria documental"
- Slug: "documentos-auditoria-documental"
- Modulo: "Documentos"
- Tipo de tela: "list"
- Usuarios principais: advogados, secretaria, producao juridica, socios e administradores
- Foco funcional: exploracao, classificacao, versoes, assinaturas, OCR, vinculacao, sigilo, retencao e auditoria de documentos
- Objetos de negocio: pasta, documento, minuta, anexo, versao, modelo, metadados, vinculo, permissoes, assinatura e trilha de auditoria
- Acoes esperadas: upload, criar pasta, classificar, vincular, comparar versoes, assinar, exportar, revisar com IA, mover, auditar
- Dados esperados: nome, tipo, vinculo, cliente, processo, autor, versao, status, sigilo, ultima alteracao, origem e permissao

Especificacao original desta tela:
Tela: Auditoria documental
Modulo: Documentos
Estilo: LegalOS central de comando juridica premium, fundo navy/grafite, acentos dourado e azul, densidade operacional, sem landing page e sem cliches juridicos.
Shell: sidebar, topbar, busca global, botao Novo, timer, notificacoes, fila de automacoes, usuario e IA contextual.
Objetivo: Organizar documentos e pastas com vínculos, versões, permissões, nuvem, auditoria e análise contextual. Nesta tela, o foco é “Auditoria documental”, com operação rastreável e contexto preservado.
Blocos: Cabeçalho contextual; Indicadores resumidos; Busca e filtros; Visualizações salvas; Tabela configurável; Paginação; IA contextual; Histórico de operações
Dados: Identificação do registro; Vínculo principal; Responsável; Status; Risco ou prioridade; Última atualização; Próxima ação; Origem do dado
Botoes: Novo; Buscar; Filtrar; Salvar visualização; Exportar; Atualizar; Iniciar timer; Mais ações
Estados: Carregando (skeleton); Vazio; Com dados; Filtro sem resultado; Erro recuperável; Integração pendente; Dry-run; Aguardando aprovação; Sem permissão
Obrigatorio: Adicionar pelo menos dois estados intermediarios e botoes que abrem drawers/modais/wizards especificos.
Criterio: botoes principais nao terminam em toast; devem abrir estado visual especifico com fonte, vinculo, status e auditoria.

## Anatomia obrigatoria para este tipo de tela

Crie lista operacional densa com busca forte, filtros em chips, visualizacoes salvas, tabela configuravel, preview lateral, acoes em lote, paginacao e estados de loading/vazio/erro.

## Regras especificas inferidas do modulo e do nome da tela

- Inclua metadados, versoes, sigilo, vinculo com pessoa/processo/contrato, upload, preview, classificacao, permissao, OCR/indexacao e trilha de auditoria.
- Inclua fontes, confianca, lacunas, data de indexacao, permissao, logs, revisao humana obrigatoria e acao de registrar resultado como nota ou tarefa.
- Inclua perfis, permissoes, escopo, logs, teste de integracao, dry-run, segredo/certificado mascarado, confirmacao e bloqueio para acao critica.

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

- A tela e claramente "Auditoria documental", nao uma tela generica.
- O modulo "Documentos" fica evidente.
- O visual segue LegalOS premium navy/grafite, dourado e azul.
- Os botoes principais fazem algo visualmente especifico.
- Ha estados intermediarios de verdade.
- Ha responsividade mobile sem overflow horizontal.
- Ha dados ficticios coerentes com advocacia empresarial.
- Nao ha cliches juridicos.
- HTML comeca com <!doctype html> e termina com </html>.

Agora gere o HTML completo desta tela.
