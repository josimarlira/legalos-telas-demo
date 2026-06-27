const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "../../..");
const workspaceRoot = path.resolve(__dirname, "..");
const catalogPath = path.join(
  repoRoot,
  "work/legalos-mockup-final-2026-06-19/prompts/catalogo-prompts-171.json"
);

const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const screens = catalog.screens || [];

const stageDirs = [
  "00-prompts-individuais",
  "01-respostas-brutas-gpt55",
  "02-html-gerado",
  "03-html-revisado",
  "04-telas-aprovadas",
  "05-integracao-mockup-navegavel",
  "screenshots",
];

const moduleLabels = new Map();
for (const screen of screens) moduleLabels.set(screen.module, screen.moduleLabel || screen.module);

const moduleOrder = [...moduleLabels.keys()];

const ensureDir = (dir) => fs.mkdirSync(dir, { recursive: true });
const write = (file, body) => fs.writeFileSync(file, body, "utf8");

function mdLink(label, target) {
  return `[${label}](${target.replaceAll(" ", "%20")})`;
}

function promptBody(screen, index) {
  const moduleDir = screen.module;
  const rawPath = `01-respostas-brutas-gpt55/${moduleDir}/${screen.slug}_v01.md`;
  const htmlPath = `02-html-gerado/${moduleDir}/${screen.slug}_v01.html`;
  const reviewedPath = `03-html-revisado/${moduleDir}/${screen.slug}_v01.html`;
  const approvedPath = `04-telas-aprovadas/${moduleDir}/${screen.slug}.html`;

  return `# ${String(index + 1).padStart(3, "0")} - ${screen.title}

Slug: \`${screen.slug}\`  
Modulo: \`${screen.moduleLabel}\`  
Tipo: \`${screen.type}\`

## Onde salvar depois

- Resposta bruta: \`${rawPath}\`
- HTML limpo gerado: \`${htmlPath}\`
- HTML revisado: \`${reviewedPath}\`
- HTML aprovado: \`${approvedPath}\`

## Prompt para colar no GPT 5.5

Voce e o GPT 5.5 atuando como designer senior de produto juridico, engenheiro frontend e especialista em sistemas para escritorio de advocacia empresarial.

Gere UMA tela individual do LegalOS em HTML completo, autonomo, responsivo e visualmente premium.

## Regra de saida

Responda somente com um arquivo HTML completo, sem bloco Markdown, sem crases e sem explicacoes fora do codigo.

O resultado deve comecar exatamente com a linha \`<!doctype html>\` e terminar exatamente com \`</html>\`.

Inclua CSS e JavaScript embutidos no proprio HTML. Nao use backend real, banco real, chamadas externas reais, CDN obrigatoria ou dados reais.

## Contexto do sistema

LegalOS e um sistema juridico empresarial para escritorio de advocacia, com gestao de processos, pessoas, documentos, contratos, CRM, financeiro, comunicacoes, automacoes, relatorios, administracao, portal do cliente e IA juridica assistiva.

Esta tela deve parecer parte de um sistema real usado diariamente por socios, advogados, controladoria juridica, secretaria, financeiro, comercial e administradores.

## Design system obrigatorio

- Fundo base navy/grafite escuro, sofisticado e profissional.
- Acentos em dourado e azul.
- Estados funcionais em verde, vermelho, amarelo e roxo apenas quando fizer sentido.
- Tipografia limpa e moderna.
- Densidade media/alta, adequada a sistema operacional.
- Sidebar e topbar consistentes.
- Busca global.
- Botao global "Novo".
- Notificacoes.
- Estado das integracoes.
- Atalho para IA.
- Cards discretos com raio moderado.
- Tabelas compactas.
- Drawers, modais, wizards, tabs, filtros, badges e paineis de contexto quando aplicavel.
- Mobile responsivo, sem overflow horizontal.

## Proibicoes

- Nao criar landing page.
- Nao criar hero marketing.
- Nao usar martelo, balanca, toga, colunas gregas ou cliches juridicos.
- Nao usar dados reais.
- Nao deixar botao principal morto.
- Nao concluir acao juridica, financeira ou externa sem confirmacao humana simulada.
- Nao afirmar integracao real; se for simulacao, mostrar como dry-run, pendente ou mock.
- Nao criar interface infantil, generica ou colorida demais.

## Tela solicitada

${screen.prompt}

## Requisitos funcionais desta tela

1. Criar layout completo e especifico para esta tela, nao apenas card generico.
2. Incluir dados ficticios coerentes com advocacia empresarial.
3. Incluir pelo menos 2 estados intermediarios visiveis: carregando, vazio, erro recuperavel, sem permissao, dry-run, aguardando aprovacao ou integracao pendente.
4. Fazer os botoes principais abrirem drawers, modais, wizards ou paineis simulados.
5. Se houver IA, mostrar fontes, confianca, contexto usado, permissao, data de indexacao e auditoria.
6. Incluir estado mobile no CSS, com listas em cards e filtros/drawers adaptados.
7. Usar textos curtos, profissionais e com linguagem de escritorio juridico empresarial.
8. Adicionar comentarios minimos somente se ajudarem a entender blocos importantes.

## Dados ficticios sugeridos

Use nomes demonstrativos como Cliente Atlas Ltda., Grupo Horizonte S.A., Maria Demo Oliveira, Joao Exemplo Santos, Caso Societario Demo, Processo Trabalhista Exemplo, Contrato Demo, Fatura 2026-001, Publicacao ficticia de 19/06/2026 e CNJ ficticio 1000000-00.2026.8.26.0100.

## Criterios finais antes de responder

- A tela abre sozinha como HTML.
- A tela tem aparencia premium e operacional.
- O modulo e o objetivo da tela ficam claros.
- Os botoes principais fazem algo visivel.
- Existem estados intermediarios.
- Nao ha dados reais.
- Nao ha cliches juridicos.
- Nao ha overflow horizontal no mobile.
- O HTML esta completo e pronto para salvar em \`${htmlPath}\`.
`;
}

function moduleIndexBody(moduleSlug, moduleScreens) {
  const label = moduleLabels.get(moduleSlug);
  const rows = moduleScreens
    .map((screen, i) => {
      const file = `${String(screens.indexOf(screen) + 1).padStart(3, "0")}-${screen.slug}.md`;
      return `| ${String(i + 1).padStart(2, "0")} | \`${screen.slug}\` | ${screen.title} | ${mdLink("prompt", file)} |`;
    })
    .join("\n");

  return `# ${label} - prompts individuais

Modulo: \`${moduleSlug}\`  
Total de telas: ${moduleScreens.length}

| # | Slug | Tela | Arquivo |
|---|---|---|---|
${rows}
`;
}

function statusBody() {
  const rows = screens
    .map((screen) => {
      const prompt = `00-prompts-individuais/${screen.module}/${String(screens.indexOf(screen) + 1).padStart(3, "0")}-${screen.slug}.md`;
      const raw = `01-respostas-brutas-gpt55/${screen.module}/${screen.slug}_v01.md`;
      const html = `02-html-gerado/${screen.module}/${screen.slug}_v01.html`;
      const approved = `04-telas-aprovadas/${screen.module}/${screen.slug}.html`;
      return `| \`${screen.slug}\` | ${screen.moduleLabel} | Pendente | v01 | ${mdLink("prompt", prompt)} | ${raw} | ${html} | ${approved} |  |`;
    })
    .join("\n");

  return `# Status das telas individuais GPT 5.5

Data de criacao: 19/06/2026  
Total de telas: ${screens.length}

Status permitidos: \`Pendente\`, \`Gerada\`, \`Revisar\`, \`Revisada\`, \`Aprovada\`, \`Integrada\`, \`Refazer\`.

| Slug | Modulo | Status | Versao | Prompt | Resposta bruta | HTML gerado | HTML aprovado | Observacoes |
|---|---|---|---|---|---|---|---|---|
${rows}
`;
}

function manualBody() {
  return `# Manual de execucao - telas individuais no GPT 5.5

## Objetivo

Esta pasta organiza a geracao individual de ${screens.length} telas HTML do LegalOS no GPT 5.5. Cada tela tem um prompt proprio e deve ser salva em arquivos separados para revisao visual e posterior consolidacao.

## Pasta raiz

\`\`\`text
${workspaceRoot}
\`\`\`

## Fluxo recomendado

1. Abra \`00-prompts-individuais/INDICE_GERAL.md\`.
2. Escolha uma tela, preferencialmente seguindo a ordem do indice.
3. Abra o arquivo \`.md\` do prompt individual.
4. Copie o trecho a partir de "Prompt para colar no GPT 5.5".
5. Cole no GPT 5.5.
6. Salve a resposta completa em \`01-respostas-brutas-gpt55/<modulo>/<slug>_v01.md\`.
7. Extraia somente o HTML completo e salve em \`02-html-gerado/<modulo>/<slug>_v01.html\`.
8. Abra o HTML no navegador e revise visualmente.
9. Se precisar ajustes, gere \`_v02\`, \`_v03\`; nao sobrescreva versoes aprovadas.
10. Quando a tela estiver boa, copie para \`04-telas-aprovadas/<modulo>/<slug>.html\`.
11. Atualize \`STATUS_TELAS.md\`.

## Ordem sugerida

Priorize primeiro:

1. \`juridico-ficha-de-processo\`
2. \`juridico-lista-de-processos\`
3. \`pessoas-ficha-de-pessoa-juridica\`
4. \`comunicacoes-caixa-inteligente\`
5. \`documentos-explorador-de-documentos\`
6. \`producao-base-de-conhecimento-juridica\`
7. \`chat-ia-chat-principal\`
8. \`administracao-perfis-e-permissoes\`
9. \`administracao-certificado-digital\`
10. \`portal-upload-de-documentos\`

Depois siga os demais modulos pelo indice geral.

## Regras de seguranca

- Nao salve nada na raiz do sistema real.
- Nao altere \`index.html\`, \`style.css\` ou \`app.js\` do LegalOS real.
- Use somente dados ficticios.
- Nao misture resposta bruta com HTML aprovado.
- Nao sobrescreva tela aprovada; gere nova versao.

## Como eu posso consolidar depois

Quando houver um lote de telas aprovadas em \`04-telas-aprovadas/\`, posso transformar essas telas em um mockup navegavel unico dentro de \`05-integracao-mockup-navegavel/\`.
`;
}

function generalIndexBody() {
  const sections = moduleOrder
    .map((moduleSlug) => {
      const label = moduleLabels.get(moduleSlug);
      const moduleScreens = screens.filter((screen) => screen.module === moduleSlug);
      const rows = moduleScreens
        .map((screen) => {
          const file = `${moduleSlug}/${String(screens.indexOf(screen) + 1).padStart(3, "0")}-${screen.slug}.md`;
          return `| \`${screen.slug}\` | ${screen.title} | ${screen.type} | ${mdLink("abrir prompt", file)} |`;
        })
        .join("\n");
      return `## ${label}

| Slug | Tela | Tipo | Prompt |
|---|---|---|---|
${rows}
`;
    })
    .join("\n");

  return `# Indice geral - prompts individuais GPT 5.5

Total de telas: ${screens.length}

Cada arquivo desta pasta deve ser colado no GPT 5.5 para gerar um HTML autonomo da tela correspondente.

${sections}
`;
}

for (const dir of stageDirs) ensureDir(path.join(workspaceRoot, dir));
for (const moduleSlug of moduleOrder) {
  for (const dir of stageDirs) ensureDir(path.join(workspaceRoot, dir, moduleSlug));
}

for (let index = 0; index < screens.length; index++) {
  const screen = screens[index];
  const file = path.join(
    workspaceRoot,
    "00-prompts-individuais",
    screen.module,
    `${String(index + 1).padStart(3, "0")}-${screen.slug}.md`
  );
  write(file, promptBody(screen, index));
}

for (const moduleSlug of moduleOrder) {
  const moduleScreens = screens.filter((screen) => screen.module === moduleSlug);
  write(
    path.join(workspaceRoot, "00-prompts-individuais", moduleSlug, "INDEX.md"),
    moduleIndexBody(moduleSlug, moduleScreens)
  );
}

write(path.join(workspaceRoot, "00-prompts-individuais", "INDICE_GERAL.md"), generalIndexBody());
write(path.join(workspaceRoot, "STATUS_TELAS.md"), statusBody());
write(path.join(workspaceRoot, "MANUAL_DE_EXECUCAO_GPT55.md"), manualBody());
write(
  path.join(workspaceRoot, "README.md"),
  `# LegalOS - telas individuais GPT 5.5

Workspace para gerar e organizar 171 telas HTML individuais do LegalOS.

Comece por:

- \`MANUAL_DE_EXECUCAO_GPT55.md\`
- \`00-prompts-individuais/INDICE_GERAL.md\`
- \`STATUS_TELAS.md\`

Nada aqui deve ser misturado com o frontend real antes de revisao e aprovacao.
`
);

console.log(`Workspace gerado em ${workspaceRoot}`);
console.log(`Prompts individuais: ${screens.length}`);
console.log(`Modulos: ${moduleOrder.length}`);
