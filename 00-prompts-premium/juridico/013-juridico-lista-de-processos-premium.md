# 013 - Juridico / Lista de Processos - Prompt Premium

Slug: `juridico-lista-de-processos`
Modulo: `Juridico`
Tela: `Lista de Processos`
Versao do prompt: `premium-v01`

## Onde salvar a resposta depois

- Resposta bruta: `01-respostas-brutas-gpt55/juridico/juridico-lista-de-processos_v01.md`
- HTML limpo gerado: `02-html-gerado/juridico/juridico-lista-de-processos_v01.html`
- HTML revisado: `03-html-revisado/juridico/juridico-lista-de-processos_v01.html`
- HTML aprovado: `04-telas-aprovadas/juridico/juridico-lista-de-processos.html`

## Prompt para colar no GPT 5.5

## Identificacao para organizar o chat

Titulo desejado desta conversa no ChatGPT: "013 - juridico-lista-de-processos - Lista de Processos"

Se a interface do ChatGPT criar ou sugerir nome automaticamente, priorize esse titulo. Nao inclua esse titulo na resposta final.

Voce e o GPT 5.5 atuando como designer senior de produto juridico, engenheiro frontend e arquiteto de sistemas para escritorios de advocacia empresarial. Sua tarefa e gerar UMA tela individual, completa e especifica do LegalOS.

Nao faca uma pagina generica. Nao faca uma landing page. Nao faca uma lista superficial. Esta tela precisa parecer parte real de um sistema juridico empresarial usado diariamente por socios, advogados, controladoria juridica, secretaria, financeiro e administradores.

## Formato obrigatorio da resposta

Gere a resposta como um arquivo Markdown bruto, para ser salvo exatamente em:
`01-respostas-brutas-gpt55/juridico/juridico-lista-de-processos_v01.md`

Se a interface do ChatGPT permitir criar arquivo para download, crie um arquivo Markdown chamado:
`juridico-lista-de-processos_v01.md`

Se nao permitir arquivo para download, responda no chat seguindo exatamente esta estrutura, sem explicacoes adicionais:

NOME_DO_ARQUIVO_BRUTO: juridico-lista-de-processos_v01.md
NOME_DO_HTML_LIMPO: juridico-lista-de-processos_v01.html

```html
<!doctype html>
...
</html>
```

Dentro do bloco ```html```, gere HTML completo, autonomo e pronto para salvar. A primeira linha dentro do bloco deve ser exatamente `<!doctype html>`. A ultima linha dentro do bloco deve ser exatamente `</html>`.

Inclua CSS e JavaScript embutidos no proprio HTML. Nao use backend real, banco real, CDN obrigatoria, chamadas externas reais, dados reais de clientes, processos reais, OAB real, telefone real, e-mail real ou dados pessoais verdadeiros.

## Sistema

LegalOS e um sistema operacional juridico empresarial para escritorio de advocacia. Ele une gestao de processos, casos juridicos, pessoas, documentos, contratos, publicacoes, prazos, tarefas, financeiro, CRM, comunicacoes, automacoes, portal do cliente, relatorios, administracao e IA juridica assistiva.

Esta tela pertence ao modulo Juridico e deve ser a tela operacional de "Lista de Processos".

Ela deve permitir que a equipe encontre, filtre, acompanhe e atue sobre processos judiciais e administrativos, sem perder o contexto do caso/nucleo, das partes, dos prazos, das publicacoes, dos recursos, dos cumprimentos, dos processos relacionados e da auditoria.

## Direcao visual obrigatoria

- Interface premium, escura, profissional e operacional.
- Fundo navy/grafite sofisticado.
- Acentos em dourado e azul, com uso moderado.
- Verde, amarelo, vermelho e roxo apenas para estados funcionais.
- Visual de sistema usado por escritorio juridico empresarial, nao SaaS generico.
- Densidade media/alta: muita informacao, mas organizada.
- Sidebar fixa ou recolhivel.
- Topbar fixa com busca global, botao global "Novo", timer, notificacoes, fila de automacoes, status de integracoes, usuario e acesso a IA contextual.
- Cards discretos, bordas finas, raio moderado, sombras sutis.
- Tabela densa, configuravel e paginada.
- Drawers laterais, bottom sheets no mobile, modais de confirmacao e wizards para fluxos com etapas.
- Mobile responsivo em 390x844, sem overflow horizontal.
- Nada de martelo, balanca, toga, colunas gregas ou cliches juridicos.
- Nada de hero, frase de marketing, ilustração decorativa ou pagina de apresentacao.

## Tela especifica a gerar

Titulo da tela: "Lista de Processos"
Subtitulo curto: "Processos, recursos, cumprimentos, conexos, publicacoes e prazos em operacao."

O conteudo deve abrir em estado de resultados, mas preservar a filosofia search-first: a busca e os filtros devem ser protagonistas e a lista deve parecer uma visualizacao operacional salva, nao um despejo de base.

Visualizacao salva selecionada: "Contencioso ativo - prazos e publicacoes"

## Layout obrigatorio

1. Shell global
   - Sidebar com secoes: Central, Pessoas, Juridico, Documentos, Producao, Comunicacoes, CRM, Financeiro, Relatorios, Automacoes, Portal, Administracao.
   - Item Juridico ativo.
   - Topbar com busca global, botao Novo, timer ativo, notificacoes, fila de automacoes, status das integracoes e avatar do usuario ficticio.

2. Cabecalho contextual da tela
   - Breadcrumb: Juridico / Processos
   - H1: Lista de Processos
   - Badges: "Dados demonstrativos", "Monitoramento parcial", "IA assistiva"
   - Acoes no cabecalho:
     - Novo processo
     - Importar CNJ/OAB
     - Atualizar tribunais
     - Salvar visualizacao
     - Exportar
     - Mais acoes

3. Linha de indicadores compactos
   - Processos ativos
   - Prazos criticos
   - Publicacoes para tratar
   - Recursos pendentes
   - Processos sem responsavel
   - Integracoes com pendencia
   Cada indicador deve ter numero, variacao/contexto, cor funcional e clique simulando filtro.

4. Busca e filtros
   - Campo principal: "Buscar por CNJ, caso, parte, cliente, tribunal, vara, fase ou tag"
   - Chips/filtros visiveis:
     - Cliente
     - Caso/Nucleo
     - Tribunal
     - Area
     - Fase
     - Grau/instancia
     - Risco
     - Responsavel
     - Proximo prazo
     - Origem do dado
     - Status de integracao
     - Com publicacao pendente
     - Com recurso
     - Com cumprimento/execucao
     - Processo contrario/conexo
     - Sem monitoramento
   - Botoes:
     - Filtrar
     - Limpar
     - Colunas
     - Agrupar
     - Atualizar

5. Visualizacoes salvas
   Incluir uma barra de visualizacoes salvas:
   - Todos
   - Prazos criticos
   - Publicacoes para tratar
   - Recursos
   - Cumprimentos
   - Sem responsavel
   - Pre-contratacao
   - Monitoramento pendente

6. Tabela principal configuravel
   Criar tabela densa com, no minimo, as seguintes colunas:
   - checkbox de selecao
   - CNJ
   - Caso/Nucleo juridico
   - Cliente
   - Posicao do cliente
   - Parte adversa
   - Posicao adversa
   - Tipo/classe
   - Tribunal
   - Orgao/Vara
   - Comarca/UF
   - Grau/instancia
   - Fase atual
   - Recurso
   - Cumprimento/execucao
   - Processo relacionado
   - Status judicial
   - Status operacional
   - Responsavel
   - Proximo prazo
   - Ultima publicacao/andamento
   - Risco
   - Valor da causa
   - Origem do dado
   - Tags
   - Acoes

   A tabela deve ter:
   - linhas com badges compactos;
   - linha selecionada;
   - checkbox para acao em lote;
   - ordenacao visual por prazo/risco;
   - paginacao;
   - seletor 10/20/50/100;
   - texto "Mostrando 20 de 2.914 processos filtrados";
   - acoes rapidas por linha.

7. Dados ficticios obrigatorios
   Use somente dados ficticios e claramente demonstrativos, como:
   - Cliente: Atlas Equipamentos Ltda.
   - Cliente: Horizonte Energia Renovavel Ltda.
   - Cliente: Norte Sul Logistica Ltda.
   - Adverso: Delta Servicos Industriais S.A.
   - Adverso: Orion Componentes Ltda.
   - Adverso: Municipio Demo de Sao Paulo
   - Caso/Nucleo: Caso Atlas x Delta - fornecimento industrial
   - Caso/Nucleo: Horizonte - licenciamento e energia
   - Caso/Nucleo: Norte Sul - passivo trabalhista estrategico
   - CNJ ficticio: 0001234-56.2026.8.26.0100
   - CNJ ficticio: 0005678-90.2026.8.26.0000
   - CNJ ficticio: 0002468-10.2027.8.26.0100
   - CNJ ficticio: 0009753-21.2026.8.26.0100
   - Tribunais: TJSP, TRT2, TRF3, STJ
   - Vara/orgao: 3a Vara Empresarial da Capital, 12a Vara do Trabalho de Sao Paulo, 5a Vara Federal Civel, Camara Reservada de Direito Empresarial
   - Responsaveis ficticios: Ana Martins Demo, Rafael Nogueira Demo, Laura Prado Demo, Controladoria Juridica
   - E-mails, se aparecerem, devem usar dominio `.test`.
   - Telefones, se aparecerem, devem ser ficticios.

8. Preview lateral da linha selecionada
   Ao clicar ou selecionar uma linha, mostrar drawer/painel lateral direito aberto com:
   - titulo do processo selecionado;
   - CNJ;
   - caso/nucleo;
   - cliente x adverso;
   - posicao do cliente;
   - arvore resumida do caso: processo principal, recurso, cumprimento/execucao, processo contrario/conexo;
   - ultimo andamento;
   - publicacao pendente;
   - proximos prazos;
   - documentos recentes;
   - responsavel;
   - status de monitoramento;
   - trilha de auditoria curta.

   Botoes obrigatorios no preview:
   - Abrir ficha
   - Tratar publicacao
   - Criar recurso
   - Criar cumprimento/execucao
   - Vincular processo
   - Calcular prazo
   - Analisar com IA
   - Iniciar timer

9. Interacoes obrigatorias em JavaScript
   Os botoes principais nao podem terminar apenas em toast. Eles devem abrir estados visuais especificos:

   - "Novo processo" abre drawer/wizard "Novo processo" com etapas:
     1. Identificacao
     2. Partes
     3. Tribunal
     4. Vinculos
     5. Revisao
     Campos: CNJ, tipo/classe, caso/nucleo, cliente, posicao do cliente, parte adversa, tribunal, vara, comarca, grau, fase inicial, valor da causa, responsavel, tags.

   - "Importar CNJ/OAB" abre wizard "Importacao por CNJ/OAB" com etapas:
     1. Origem
     2. Consulta
     3. Previa
     4. Duplicidade
     5. Confirmacao
     Deve mostrar estado "dry-run ativo", "fonte TJSP configurada", "fonte TRT2 pendente", "sem importacao live sem confirmacao humana".

   - "Filtrar" abre drawer de filtros avancados com todos os filtros juridicos citados acima.

   - "Colunas" abre popover/drawer com checkboxes de colunas juridicas.

   - "Atualizar tribunais" abre modal/drawer de simulacao de atualizacao com fontes, limites, data, permissao, modo dry-run e botao "Executar simulacao".

   - "Tratar publicacao" abre drawer "Tratamento de publicacao/intimacao" com teor ficticio, origem, datas, prazo sugerido, responsavel e checklist de providencias.

   - "Calcular prazo" abre modal/drawer com campos data da publicacao, tipo de prazo, dias, suspensoes, feriados e resultado como rascunho.

   - "Analisar com IA" abre painel lateral de IA com:
     - resumo juridico do processo;
     - fontes usadas;
     - confianca;
     - data de indexacao;
     - permissao;
     - aviso de revisao humana obrigatoria;
     - proximas acoes sugeridas;
     - botao "Registrar analise como nota" que pede confirmacao.

   - "Exportar" abre confirmacao de dados sensiveis e permissao.

   - "Mais acoes" abre menu com: atribuir responsavel em lote, marcar monitoramento, abrir auditoria, arquivar visualizacao, gerar relatorio.

10. Estados intermediarios obrigatorios visiveis
   Incluir, na propria tela ou acessiveis por botoes/abas:
   - carregando com skeleton de tabela;
   - filtro sem resultado;
   - erro recuperavel de integracao;
   - integracao pendente;
   - dry-run;
   - aguardando aprovacao;
   - sem permissao para dado sensivel financeiro ou exportacao;
   - vazio com acao para novo processo/importar CNJ.

   Esses estados devem ser desenhados de verdade, nao apenas texto solto.

11. Acoes em lote
   Quando houver dois ou mais checkboxes selecionados, exibir barra de acao em lote com:
   - Atribuir responsavel
   - Marcar monitoramento
   - Atualizar tribunal
   - Exportar selecionados
   - Gerar relatorio
   - Limpar selecao

12. IA contextual
   A IA deve ser assistiva, discreta e auditavel. Nao pode parecer que decide o caso sozinha.
   O painel de IA deve mostrar:
   - fontes: andamento, publicacao, documento, cadastro do processo;
   - confianca em percentual;
   - lacunas de informacao;
   - data de indexacao;
   - permissao;
   - log/auditoria;
   - aviso: "IA assistiva. Revisao humana obrigatoria para atos juridicos."

13. Mobile obrigatorio
   Em telas ate 390px:
   - Sidebar vira bottom navigation ou menu compacto.
   - Tabela vira cards de processo.
   - Filtros viram bottom sheet.
   - Preview vira painel em tela cheia ou bottom sheet alto.
   - Acoes principais ficam em barra inferior.
   - Campos e botoes com alvo minimo de toque.
   - Sem overflow horizontal.

14. Criterios de qualidade
   Antes de responder, confira mentalmente:
   - a tela e especifica de Lista de Processos;
   - a tabela tem colunas juridicas reais;
   - os botoes principais abrem drawers, modais, wizards ou paineis;
   - existem estados intermediarios visiveis;
   - o visual segue navy/grafite com dourado e azul;
   - a tela nao usa dados reais;
   - nao ha cliches juridicos;
   - mobile nao quebra;
   - HTML comeca com `<!doctype html>` e termina com `</html>`.

Agora gere o HTML completo desta tela.
