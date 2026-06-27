const fs = require('fs');
const path = require('path');

const base = path.resolve(__dirname, '..');
const statusPath = path.join(base, 'STATUS_TELAS.md');
const premiumIndexPath = path.join(base, '00-prompts-premium', 'INDICE_GERAL_PREMIUM.md');
const htmlRoot = path.join(base, '02-html-gerado');
const outDir = path.join(base, '05-integracao-mockup-navegavel');
const assetsDir = path.join(outDir, 'assets');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function parseStatusRows() {
  const source = fs.readFileSync(statusPath, 'utf8');
  const indexRows = parsePremiumIndex();
  return source
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith('| `'))
    .map((line) => {
      const cells = line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim());
      const [slugCell, moduleName, status, version, promptCell, rawCell, htmlCell, approvedCell, notes] = cells;
      const slug = (slugCell.match(/`([^`]+)`/) || [])[1];
      const promptPath = (promptCell.match(/\(([^)]+)\)/) || [])[1] || '';
      const htmlPath = htmlCell.replace(/`/g, '').trim();
      const rawPath = rawCell.replace(/`/g, '').trim();
      const approvedPath = approvedCell.replace(/`/g, '').trim();
      if (!slug || !htmlPath) return null;
      const numberMatch = promptPath.match(/\/(\d{3})-/);
      const indexed = indexRows.get(slug);
      const moduleDir = htmlPath.split('/')[1] || promptPath.split('/')[1] || '';
      const type = indexed?.type || inferType(slug, promptPath);
      const title = indexed?.title || humanizeTitle(slug, moduleName);
      const versions = listVersions(moduleDir, slug);
      const selectedVersion = version || highestVersion(versions) || 'v01';
      const selectedHtml = versions.find((item) => item.version === selectedVersion) || versions[versions.length - 1];
      return {
        number: indexed?.number || (numberMatch ? Number(numberMatch[1]) : 0),
        slug,
        title,
        module: indexed?.module || moduleName,
        moduleDir,
        type,
        status,
        version: selectedHtml ? selectedHtml.version : selectedVersion,
        path: selectedHtml ? selectedHtml.path : htmlPath,
        rawPath,
        approvedPath,
        promptPath,
        notes: notes || '',
        versions,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.number - b.number);
}

function parsePremiumIndex() {
  const map = new Map();
  const source = fs.readFileSync(premiumIndexPath, 'utf8');
  source.split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\|\s*(\d+)\s*\|\s*(?:GERAR|PULAR)\s*\|\s*`([^`]+)`\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/);
    if (!m) return;
    map.set(m[2].trim(), {
      number: Number(m[1]),
      slug: m[2].trim(),
      module: m[3].trim(),
      title: m[4].trim(),
      type: m[5].trim(),
    });
  });
  return map;
}

function listVersions(moduleDir, slug) {
  const dir = path.join(htmlRoot, moduleDir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.startsWith(`${slug}_v`) && name.endsWith('.html'))
    .map((name) => {
      const version = (name.match(/_(v\d+)\.html$/) || [])[1] || 'v01';
      return {
        version,
        path: `02-html-gerado/${moduleDir}/${name}`,
      };
    })
    .sort((a, b) => Number(a.version.slice(1)) - Number(b.version.slice(1)));
}

function highestVersion(versions) {
  return versions.length ? versions[versions.length - 1].version : '';
}

function inferType(slug, promptPath) {
  const file = path.basename(promptPath || '');
  const m = file.match(/premium\.md$/) ? null : null;
  const haystack = `${slug} ${promptPath}`.toLowerCase();
  const rules = [
    ['dashboard', ['dashboard', 'painel', 'visao', 'mesa']],
    ['detail', ['ficha', 'nova-peca', 'escopo']],
    ['calendar', ['agenda', 'calendario', 'audiencias', 'prazos']],
    ['kanban', ['kanban']],
    ['inbox', ['caixa', 'conversas', 'whatsapp', 'e-mails']],
    ['report', ['relatorio', 'bi-', 'exportacoes', 'produtividade']],
    ['settings', ['configuracao', 'administracao', 'permissoes', 'integracao', 'regras']],
    ['portal', ['portal', 'pagina-publica', 'upload']],
    ['knowledge', ['conhecimento', 'rag', 'pesquisa', 'teses', 'prompts']],
    ['explorer', ['explorador', 'pastas', 'cloud']],
  ];
  for (const [type, tokens] of rules) {
    if (tokens.some((token) => haystack.includes(token))) return type;
  }
  return m || 'list';
}

function humanizeTitle(slug, moduleName) {
  const clean = slug
    .replace(/^(central|pessoas|juridico|consultivo|calendario|documentos|producao|contratos|crm|comunicacoes|financeiro|chat-ia|automacoes|relatorios|administracao|portal)-/, '')
    .replace(/-/g, ' ');
  return clean.replace(/\b\w/g, (char) => char.toUpperCase()).replace(/\bDe\b/g, 'de').replace(/\bE\b/g, 'e');
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  })[char]);
}

function buildIndexHtml() {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS - Mockup navegavel</title>
  <link rel="stylesheet" href="assets/styles.css?v=20260622-4">
</head>
<body>
  <div class="app-shell">
    <aside class="sidebar" aria-label="Navegacao de telas">
      <div class="brand">
        <span class="brand-mark">L</span>
        <div>
          <strong>LegalOS</strong>
          <small>Mockup navegavel</small>
        </div>
      </div>

      <label class="search-box">
        <span>Buscar tela</span>
        <input id="screenSearch" type="search" placeholder="Digite modulo, numero ou slug">
      </label>

      <div class="filters">
        <button class="filter is-active" type="button" data-filter="all">Todas</button>
        <button class="filter" type="button" data-filter="issues">Com apontamentos</button>
        <button class="filter" type="button" data-filter="pending">Sem revisar</button>
      </div>

      <nav id="moduleNav" class="module-nav"></nav>
    </aside>

    <main class="workspace">
      <header class="topbar">
        <button id="sidebarToggle" class="icon-button mobile-only" type="button" aria-label="Alternar menu">☰</button>
        <div class="screen-heading">
          <span id="screenKicker">Tela 001</span>
          <h1 id="screenTitle">Dashboard principal</h1>
          <p id="screenMeta">Central de Comando</p>
        </div>
        <div class="topbar-actions">
          <button id="prevScreen" class="nav-button" type="button">Anterior</button>
          <button id="nextScreen" class="nav-button" type="button">Próxima</button>
          <button class="view-button is-active" type="button" data-width="100%">Desktop</button>
          <button class="view-button" type="button" data-width="1024px">Tablet</button>
          <button class="view-button" type="button" data-width="390px">Mobile</button>
          <a id="openIsolated" class="action-button" href="#" target="_blank" rel="noreferrer">Abrir tela</a>
        </div>
      </header>

      <section class="review-strip" aria-label="Painel de revisao">
        <div class="metric"><strong id="totalScreens">171</strong><span>telas</span></div>
        <div class="metric"><strong id="reviewedCount">0</strong><span>revisadas</span></div>
        <div class="metric"><strong id="issueCount">0</strong><span>apontamentos</span></div>
        <div class="status-control">
          <label for="reviewStatus">Status desta tela</label>
          <select id="reviewStatus">
            <option value="sem-revisao">Sem revisão</option>
            <option value="ok">OK visual</option>
            <option value="ajustar">Ajustar</option>
            <option value="refazer">Refazer</option>
          </select>
        </div>
        <div class="status-control">
          <label for="issueType">Tipo do apontamento</label>
          <select id="issueType">
            <option value="bug-visual">Bug visual</option>
            <option value="fluxo">Fluxo/navegação</option>
            <option value="botao">Botão/ação</option>
            <option value="conteudo">Conteúdo/dossiê</option>
            <option value="responsivo">Responsivo/mobile</option>
            <option value="sugestao">Sugestão</option>
          </select>
        </div>
        <div class="status-control">
          <label for="issuePriority">Prioridade</label>
          <select id="issuePriority">
            <option value="media">Média</option>
            <option value="alta">Alta</option>
            <option value="critica">Crítica</option>
            <option value="baixa">Baixa</option>
          </select>
        </div>
        <div class="status-control wide">
          <div class="label-row">
            <label for="reviewNote">Relato, bug ou pedido de ajuste</label>
            <span id="noteCounter">0/20000</span>
          </div>
          <textarea id="reviewNote" rows="4" maxlength="20000" placeholder="Use ditado aqui. Ex.: nesta tela o botão Exportar não deveria aparecer antes da seleção; falta tela intermediária; no mobile a coluna de prazos estoura; o fluxo correto seria abrir um drawer de aprovação..."></textarea>
          <small class="review-help">Salve um apontamento por problema. Você pode registrar vários apontamentos na mesma tela.</small>
        </div>
        <button id="saveReview" class="primary-button" type="button">Salvar apontamento</button>
        <button id="exportReport" class="secondary-button" type="button">Exportar relatório</button>
      </section>

      <div id="interactionNotice" class="interaction-notice" hidden></div>

      <section class="viewer-area">
        <div id="frameShell" class="frame-shell">
          <iframe id="screenFrame" title="Tela LegalOS em revisao" src=""></iframe>
        </div>
      </section>

      <section class="issue-panel">
        <div>
          <h2>Apontamentos da tela</h2>
          <p id="issueEmpty">Nenhuma inconsistência registrada para esta tela.</p>
        </div>
        <div id="issueList" class="issue-list"></div>
      </section>
    </main>
  </div>

  <template id="moduleTemplate">
    <section class="module-group">
      <button class="module-button" type="button"></button>
      <div class="screen-list"></div>
    </section>
  </template>

  <script src="assets/legalos-screens.js?v=20260622-4"></script>
  <script src="assets/app.js?v=20260622-4"></script>
</body>
</html>
`;
}

function buildStylesCss() {
  return `:root {
  color-scheme: light;
  --bg: #f4f6f8;
  --panel: #ffffff;
  --panel-strong: #101923;
  --ink: #14202b;
  --muted: #657386;
  --line: #d9e0e8;
  --line-strong: #b7c1cf;
  --gold: #b68a2b;
  --blue: #2563eb;
  --success: #0f7a55;
  --danger: #b42318;
  --radius: 8px;
  --shadow: 0 18px 44px rgba(15, 23, 42, .14);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
}

button, input, select, textarea {
  font: inherit;
}

.app-shell {
  display: grid;
  grid-template-columns: 340px minmax(0, 1fr);
  min-height: 100vh;
}

.sidebar {
  background: #0f1722;
  color: #f8fafc;
  min-height: 100vh;
  padding: 18px 14px;
  border-right: 1px solid rgba(255,255,255,.08);
  overflow: auto;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 8px 18px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #c49a3d;
  color: #111827;
  font-weight: 900;
}

.brand strong { display: block; font-size: 18px; }
.brand small { color: #a8b3c2; }

.search-box {
  display: grid;
  gap: 6px;
  padding: 0 8px 12px;
  color: #a8b3c2;
  font-size: 12px;
}

.search-box input,
.status-control input,
.status-control textarea,
.status-control select {
  width: 100%;
  min-height: 40px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 0 12px;
  background: #fff;
  color: var(--ink);
}

.status-control textarea {
  min-height: 96px;
  padding: 10px 12px;
  resize: vertical;
  line-height: 1.45;
}

.search-box input {
  background: #162233;
  border-color: #2a3a50;
  color: #fff;
}

.filters {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  padding: 0 8px 14px;
}

.filter {
  min-height: 34px;
  border: 1px solid #2a3a50;
  border-radius: var(--radius);
  background: #162233;
  color: #cbd5e1;
  cursor: pointer;
}

.filter.is-active {
  background: #c49a3d;
  color: #111827;
  border-color: #c49a3d;
  font-weight: 700;
}

.module-nav {
  display: grid;
  gap: 8px;
}

.module-group {
  border: 1px solid #243449;
  border-radius: var(--radius);
  overflow: hidden;
  background: #111c2a;
}

.module-button {
  width: 100%;
  border: 0;
  min-height: 42px;
  padding: 0 12px;
  background: transparent;
  color: #e5edf7;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  text-align: left;
}

.module-button small {
  color: #8fa0b5;
  font-size: 12px;
}

.module-button small::before {
  content: "▾ ";
  color: #c49a3d;
}

.module-group.is-collapsed .module-button small::before {
  content: "▸ ";
}

.screen-list {
  display: grid;
  max-height: 320px;
  overflow: auto;
  border-top: 1px solid #243449;
}

.module-group.is-collapsed .screen-list {
  display: none;
}

.screen-item {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) 10px;
  gap: 8px;
  align-items: center;
  width: 100%;
  border: 0;
  border-bottom: 1px solid rgba(255,255,255,.06);
  background: transparent;
  color: #dbe5f0;
  padding: 9px 10px;
  cursor: pointer;
  text-align: left;
}

.screen-item:hover,
.screen-item.is-active {
  background: #20324a;
}

.screen-number {
  color: #c49a3d;
  font-variant-numeric: tabular-nums;
}

.screen-item strong {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
}

.screen-item span:last-child {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #64748b;
}

.screen-item[data-review-status="ok"] span:last-child { background: var(--success); }
.screen-item[data-review-status="ajustar"] span:last-child { background: var(--gold); }
.screen-item[data-review-status="refazer"] span:last-child { background: var(--danger); }

.workspace {
  min-width: 0;
  display: grid;
  grid-template-rows: auto auto minmax(0, 1fr) auto;
  min-height: 100vh;
}

.topbar,
.review-strip,
.issue-panel {
  background: rgba(255,255,255,.94);
  border-bottom: 1px solid var(--line);
}

.topbar {
  min-height: 82px;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  justify-content: space-between;
}

.screen-heading {
  min-width: 0;
}

.screen-heading span {
  color: var(--gold);
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
}

.screen-heading h1 {
  margin: 2px 0 0;
  font-size: 22px;
  line-height: 1.2;
  letter-spacing: 0;
}

.screen-heading p {
  margin: 2px 0 0;
  color: var(--muted);
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.view-button,
.nav-button,
.action-button,
.primary-button,
.secondary-button,
.icon-button {
  min-height: 40px;
  border-radius: var(--radius);
  border: 1px solid var(--line-strong);
  padding: 0 14px;
  background: #fff;
  color: var(--ink);
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.view-button.is-active,
.primary-button {
  background: var(--panel-strong);
  color: #fff;
  border-color: var(--panel-strong);
}

.action-button {
  background: var(--blue);
  border-color: var(--blue);
  color: #fff;
  font-weight: 700;
}

.review-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(80px, 112px)) repeat(3, minmax(130px, 160px)) minmax(320px, 1fr) auto auto;
  gap: 10px;
  align-items: end;
  padding: 12px 20px;
}

.interaction-notice {
  margin: 10px 20px 0;
  border: 1px solid #bfdbfe;
  border-left: 4px solid var(--blue);
  border-radius: var(--radius);
  background: #eff6ff;
  color: #17365d;
  padding: 10px 12px;
  font-size: 13px;
}

.metric {
  min-height: 52px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 8px 10px;
  background: #fbfcfd;
}

.metric strong {
  display: block;
  font-size: 20px;
  line-height: 1;
}

.metric span {
  color: var(--muted);
  font-size: 12px;
}

.status-control {
  display: grid;
  gap: 5px;
}

.status-control label {
  font-size: 12px;
  color: var(--muted);
}

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.label-row span,
.review-help {
  color: var(--muted);
  font-size: 12px;
}

.review-help {
  display: block;
}

.viewer-area {
  min-height: 0;
  padding: 16px 20px;
  overflow: auto;
}

.frame-shell {
  margin: 0 auto;
  width: 100%;
  height: calc(100vh - 246px);
  min-height: 520px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: #fff;
  box-shadow: var(--shadow);
  overflow: hidden;
  transition: width .18s ease;
}

.frame-shell iframe {
  width: 100%;
  height: 100%;
  border: 0;
  background: #fff;
}

.issue-panel {
  padding: 12px 20px 18px;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 16px;
}

.issue-panel h2 {
  margin: 0;
  font-size: 15px;
}

.issue-panel p {
  margin: 5px 0 0;
  color: var(--muted);
  font-size: 13px;
}

.issue-list {
  display: grid;
  gap: 8px;
}

.issue-card {
  border: 1px solid var(--line);
  border-left: 4px solid var(--gold);
  border-radius: var(--radius);
  padding: 10px 12px;
  background: #fff;
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 10px;
}

.issue-card strong {
  display: block;
  font-size: 13px;
  white-space: pre-wrap;
}

.issue-card small {
  color: var(--muted);
}

.issue-card button {
  border: 0;
  background: transparent;
  color: var(--danger);
  cursor: pointer;
  min-width: 36px;
  min-height: 36px;
}

.mobile-only { display: none; }

@media (max-width: 1100px) {
  .app-shell { grid-template-columns: 1fr; }
  .sidebar {
    position: fixed;
    z-index: 40;
    inset: 0 auto 0 0;
    width: min(88vw, 340px);
    transform: translateX(-102%);
    transition: transform .2s ease;
  }
  body.sidebar-open .sidebar { transform: translateX(0); }
  .mobile-only { display: inline-flex; }
  .review-strip {
    grid-template-columns: repeat(3, 1fr);
  }
  .status-control,
  .status-control.wide,
  .primary-button,
  .secondary-button {
    grid-column: span 3;
  }
  .topbar {
    align-items: flex-start;
  }
}

@media (max-width: 760px) {
  .topbar {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
  }
  .topbar-actions {
    grid-column: 1 / -1;
    justify-content: stretch;
  }
  .topbar-actions > * {
    flex: 1;
  }
  .review-strip {
    grid-template-columns: 1fr;
  }
  .status-control,
  .status-control.wide,
  .primary-button,
  .secondary-button {
    grid-column: auto;
  }
  .viewer-area { padding: 10px; }
  .frame-shell {
    min-height: 560px;
    height: calc(100vh - 300px);
  }
  .issue-panel {
    grid-template-columns: 1fr;
  }
}
`;
}

function buildAppJs() {
  return `const screens = window.LEGALOS_SCREENS || [];
const state = {
  selectedSlug: new URLSearchParams(location.search).get('screen') || screens[0]?.slug,
  collapsedModules: JSON.parse(localStorage.getItem('legalosMockupCollapsedModules') || '[]'),
  query: '',
  filter: 'all',
  reviews: JSON.parse(localStorage.getItem('legalosMockupReviews') || '{}'),
};

const els = {
  moduleNav: document.getElementById('moduleNav'),
  search: document.getElementById('screenSearch'),
  frame: document.getElementById('screenFrame'),
  frameShell: document.getElementById('frameShell'),
  title: document.getElementById('screenTitle'),
  kicker: document.getElementById('screenKicker'),
  meta: document.getElementById('screenMeta'),
  open: document.getElementById('openIsolated'),
  total: document.getElementById('totalScreens'),
  reviewed: document.getElementById('reviewedCount'),
  issues: document.getElementById('issueCount'),
  status: document.getElementById('reviewStatus'),
  issueType: document.getElementById('issueType'),
  issuePriority: document.getElementById('issuePriority'),
  note: document.getElementById('reviewNote'),
  noteCounter: document.getElementById('noteCounter'),
  save: document.getElementById('saveReview'),
  exportReport: document.getElementById('exportReport'),
  issueList: document.getElementById('issueList'),
  issueEmpty: document.getElementById('issueEmpty'),
  sidebarToggle: document.getElementById('sidebarToggle'),
  interactionNotice: document.getElementById('interactionNotice'),
  prev: document.getElementById('prevScreen'),
  next: document.getElementById('nextScreen'),
};

function currentScreen() {
  return screens.find((screen) => screen.slug === state.selectedSlug) || screens[0];
}

function reviewFor(slug) {
  return state.reviews[slug] || { status: 'sem-revisao', notes: [] };
}

function saveReviews() {
  localStorage.setItem('legalosMockupReviews', JSON.stringify(state.reviews));
}

function groupedScreens() {
  return screens.reduce((acc, screen) => {
    acc[screen.module] = acc[screen.module] || [];
    acc[screen.module].push(screen);
    return acc;
  }, {});
}

function matchesFilters(screen) {
  const review = reviewFor(screen.slug);
  const query = state.query.trim().toLowerCase();
  const text = [screen.number, screen.slug, screen.title, screen.module, screen.type].join(' ').toLowerCase();
  if (query && !text.includes(query)) return false;
  if (state.filter === 'issues' && !review.notes.length) return false;
  if (state.filter === 'pending' && review.status !== 'sem-revisao') return false;
  return true;
}

function renderNav() {
  const groups = groupedScreens();
  els.moduleNav.innerHTML = '';
  const current = currentScreen();
  Object.entries(groups).forEach(([moduleName, moduleScreens]) => {
    const visible = moduleScreens.filter(matchesFilters);
    if (!visible.length) return;
    const group = document.createElement('section');
    group.className = 'module-group';
    const collapsed = state.collapsedModules.includes(moduleName) && current?.module !== moduleName;
    if (collapsed) group.classList.add('is-collapsed');
    const button = document.createElement('button');
    button.className = 'module-button';
    button.type = 'button';
    button.innerHTML = '<span>' + escapeHtml(moduleName) + '</span><small>' + visible.length + '/' + moduleScreens.length + '</small>';
    button.addEventListener('click', () => {
      if (state.collapsedModules.includes(moduleName)) {
        state.collapsedModules = state.collapsedModules.filter((item) => item !== moduleName);
      } else {
        state.collapsedModules = [...state.collapsedModules, moduleName];
      }
      localStorage.setItem('legalosMockupCollapsedModules', JSON.stringify(state.collapsedModules));
      render();
    });
    const list = document.createElement('div');
    list.className = 'screen-list';
    visible.forEach((screen) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'screen-item' + (screen.slug === state.selectedSlug ? ' is-active' : '');
      item.dataset.reviewStatus = reviewFor(screen.slug).status;
      item.innerHTML = '<span class="screen-number">' + String(screen.number).padStart(3, '0') + '</span><strong>' + escapeHtml(screen.title) + '</strong><span></span>';
      item.title = String(screen.number).padStart(3, '0') + ' - ' + screen.slug;
      item.addEventListener('click', () => {
        selectScreen(screen.slug);
        document.body.classList.remove('sidebar-open');
      });
      list.appendChild(item);
    });
    group.append(button, list);
    els.moduleNav.appendChild(group);
  });
  const active = els.moduleNav.querySelector('.screen-item.is-active');
  if (active) active.scrollIntoView({ block: 'nearest' });
}

function selectScreen(slug) {
  state.selectedSlug = slug;
  const url = new URL(location.href);
  url.searchParams.set('screen', slug);
  history.replaceState(null, '', url);
  render();
}

function selectRelativeScreen(delta) {
  const index = screens.findIndex((screen) => screen.slug === state.selectedSlug);
  const next = screens[index + delta];
  if (next) selectScreen(next.slug);
}

function renderScreen() {
  const screen = currentScreen();
  if (!screen) return;
  const rel = '../' + screen.path;
  els.kicker.textContent = 'Tela ' + String(screen.number).padStart(3, '0') + ' · ' + screen.version;
  els.title.textContent = screen.title;
  els.meta.textContent = screen.module + ' · ' + screen.type + ' · ' + screen.slug;
  els.frame.src = rel;
  els.open.href = rel;
  els.prev.disabled = screen.number <= 1;
  els.next.disabled = screen.number >= screens.length;
  const review = reviewFor(screen.slug);
  els.status.value = review.status;
  els.note.value = '';
  els.issueType.value = 'bug-visual';
  els.issuePriority.value = 'media';
  updateNoteCounter();
  renderIssues(screen.slug);
}

function renderIssues(slug) {
  const review = reviewFor(slug);
  els.issueList.innerHTML = '';
  els.issueEmpty.style.display = review.notes.length ? 'none' : 'block';
  review.notes.forEach((note, index) => {
    const card = document.createElement('article');
    card.className = 'issue-card';
    card.innerHTML = '<div><strong>' + escapeHtml(note.text) + '</strong><small>' + escapeHtml(note.statusLabel) + ' · ' + escapeHtml(note.typeLabel || 'Apontamento') + ' · ' + escapeHtml(note.priorityLabel || 'Média') + ' · ' + escapeHtml(note.viewport || 'Desktop') + ' · ' + escapeHtml(note.createdAt) + '</small></div>';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '×';
    remove.title = 'Remover apontamento';
    remove.addEventListener('click', () => {
      state.reviews[slug].notes.splice(index, 1);
      if (!state.reviews[slug].notes.length && state.reviews[slug].status === 'sem-revisao') delete state.reviews[slug];
      saveReviews();
      render();
    });
    card.appendChild(remove);
    els.issueList.appendChild(card);
  });
}

function renderMetrics() {
  const values = Object.values(state.reviews);
  els.total.textContent = screens.length;
  els.reviewed.textContent = values.filter((item) => item.status && item.status !== 'sem-revisao').length;
  els.issues.textContent = values.reduce((sum, item) => sum + (item.notes?.length || 0), 0);
}

function render() {
  renderMetrics();
  renderNav();
  renderScreen();
  updateNavButtons();
}

function updateNavButtons() {
  const index = screens.findIndex((screen) => screen.slug === state.selectedSlug);
  els.prev.disabled = index <= 0;
  els.next.disabled = index < 0 || index >= screens.length - 1;
}

function saveCurrentReview() {
  const screen = currentScreen();
  const noteText = els.note.value.trim();
  const status = els.status.value;
  const statusLabel = els.status.options[els.status.selectedIndex].text;
  const type = els.issueType.value;
  const typeLabel = els.issueType.options[els.issueType.selectedIndex].text;
  const priority = els.issuePriority.value;
  const priorityLabel = els.issuePriority.options[els.issuePriority.selectedIndex].text;
  const viewport = document.querySelector('.view-button[data-width].is-active')?.textContent || 'Desktop';
  const existing = reviewFor(screen.slug);
  const next = {
    status,
    notes: existing.notes || [],
  };
  if (noteText) {
    next.notes.unshift({
      text: noteText,
      status,
      statusLabel,
      type,
      typeLabel,
      priority,
      priorityLabel,
      viewport,
      createdAt: new Date().toLocaleString('pt-BR'),
    });
  }
  state.reviews[screen.slug] = next;
  saveReviews();
  render();
}

function updateNoteCounter() {
  const max = Number(els.note.getAttribute('maxlength') || 20000);
  const size = els.note.value.length;
  els.noteCounter.textContent = size + '/' + max;
}

function exportReport() {
  const lines = [];
  lines.push('# Relatorio de revisao visual LegalOS');
  lines.push('');
  lines.push('Gerado em: ' + new Date().toLocaleString('pt-BR'));
  lines.push('');
  screens.forEach((screen) => {
    const review = reviewFor(screen.slug);
    if (review.status === 'sem-revisao' && !review.notes.length) return;
    lines.push('## ' + String(screen.number).padStart(3, '0') + ' - ' + screen.title);
    lines.push('');
    lines.push('- Slug: \`' + screen.slug + '\`');
    lines.push('- Modulo: ' + screen.module);
    lines.push('- Status: ' + review.status);
    lines.push('- Arquivo: \`' + screen.path + '\`');
    if (review.notes.length) {
      lines.push('- Apontamentos:');
      review.notes.forEach((note) => {
        lines.push('  - Tipo: ' + (note.typeLabel || 'Apontamento'));
        lines.push('    Prioridade: ' + (note.priorityLabel || 'Média'));
        lines.push('    Viewport: ' + (note.viewport || 'Desktop'));
        lines.push('    Data: ' + note.createdAt);
        lines.push('    Relato: ' + note.text);
      });
    }
    lines.push('');
  });
  const blob = new Blob([lines.join('\\n')], { type: 'text/markdown;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'relatorio-revisao-visual-legalos.md';
  link.click();
  URL.revokeObjectURL(link.href);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  })[char]);
}

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function findScreenFromInteraction(text) {
  const normalized = normalizeText(text);
  if (!normalized || normalized.length < 3) return null;
  const aliases = [
    ['processos', 'juridico-lista-de-processos'],
    ['juridico', 'juridico-lista-de-processos'],
    ['clientes', 'pessoas-lista-de-pessoas'],
    ['cliente', 'pessoas-lista-de-pessoas'],
    ['pessoas', 'pessoas-lista-de-pessoas'],
    ['tarefas', 'calendario-lista-de-tarefas'],
    ['prazos', 'calendario-lista-de-prazos'],
    ['agenda', 'central-agenda-do-dia'],
    ['comunicacoes', 'comunicacoes-caixa-inteligente'],
    ['comunicacao', 'comunicacoes-caixa-inteligente'],
    ['e mails', 'comunicacoes-e-mails'],
    ['email', 'comunicacoes-e-mails'],
    ['whatsapp', 'comunicacoes-whatsapp'],
    ['contratos', 'contratos-lista-de-contratos'],
    ['financeiro', 'financeiro-dashboard-financeiro'],
    ['crm', 'crm-kanban-de-prospects'],
    ['documentos', 'documentos-explorador-de-documentos'],
    ['documento', 'documentos-explorador-de-documentos'],
    ['producao', 'producao-mesa-de-producao'],
    ['relatorios', 'relatorios-dashboard-executivo'],
    ['relatorio', 'relatorios-dashboard-executivo'],
    ['automacoes', 'automacoes-painel-de-automacoes'],
    ['automacao', 'automacoes-painel-de-automacoes'],
    ['administracao', 'administracao-visao-administrativa'],
    ['portal', 'portal-pagina-publica-de-proposta'],
    ['chat ia', 'chat-ia-chat-principal'],
    ['ia', 'chat-ia-chat-principal'],
    ['consultivo', 'consultivo-lista-de-atendimentos-consultivos'],
    ['central', 'central-dashboard-principal'],
  ];
  for (const [needle, slug] of aliases) {
    const matchedAlias = needle.length <= 3 ? normalized === needle : (normalized === needle || normalized.includes(needle));
    if (matchedAlias) {
      const found = screens.find((screen) => screen.slug === slug);
      if (found) return found;
    }
  }
  const direct = screens.find((screen) => {
    return normalized.includes(normalizeText(screen.title)) || normalized.includes(normalizeText(screen.slug));
  });
  if (direct) return direct;
  const words = normalized.split(' ').filter((word) => word.length > 3);
  if (!words.length) return null;
  return screens.find((screen) => {
    const haystack = normalizeText(screen.title + ' ' + screen.slug + ' ' + screen.module);
    return words.length >= 2 && words.every((word) => haystack.includes(word));
  }) || null;
}

function showInteractionNotice(message) {
  els.interactionNotice.hidden = false;
  els.interactionNotice.textContent = message;
  window.clearTimeout(showInteractionNotice.timer);
  showInteractionNotice.timer = window.setTimeout(() => {
    els.interactionNotice.hidden = true;
  }, 5200);
}

function wireFrameInteractions() {
  let doc;
  try {
    doc = els.frame.contentDocument;
  } catch (error) {
    return;
  }
  if (!doc || doc.__legalosMockupWired) return;
  doc.__legalosMockupWired = true;
  doc.addEventListener('click', (event) => {
    const target = event.target.closest('a, button, [role="button"], [onclick]');
    if (!target) return;
    const href = target.getAttribute('href') || '';
    const label = [
      target.innerText,
      target.getAttribute('aria-label'),
      target.getAttribute('title'),
      target.dataset?.target,
      href,
    ].filter(Boolean).join(' ');
    const matched = findScreenFromInteraction(label);
    if (matched && matched.slug !== state.selectedSlug) {
      event.preventDefault();
      event.stopPropagation();
      selectScreen(matched.slug);
      showInteractionNotice('Navegação simulada: abri "' + matched.title + '" a partir do botão/menu clicado.');
      return;
    }
    if (target.tagName === 'A' && href && href !== '#' && !href.startsWith('#') && !href.startsWith('javascript:')) {
      const fileName = href.split('/').pop().replace(/\\.html(#.*)?$/, '');
      const byFile = screens.find((screen) => screen.slug === fileName || screen.path.includes('/' + fileName + '_'));
      if (byFile) {
        event.preventDefault();
        event.stopPropagation();
        selectScreen(byFile.slug);
        showInteractionNotice('Navegação simulada: abri "' + byFile.title + '".');
      }
    }
  }, true);
}

els.search.addEventListener('input', (event) => {
  state.query = event.target.value;
  renderNav();
});

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    state.filter = button.dataset.filter;
    renderNav();
  });
});

document.querySelectorAll('.view-button[data-width]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.view-button[data-width]').forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    els.frameShell.style.width = button.dataset.width;
  });
});

els.status.addEventListener('change', saveCurrentReview);
els.note.addEventListener('input', updateNoteCounter);
els.save.addEventListener('click', saveCurrentReview);
els.exportReport.addEventListener('click', exportReport);
els.sidebarToggle.addEventListener('click', () => document.body.classList.toggle('sidebar-open'));
els.prev.addEventListener('click', () => selectRelativeScreen(-1));
els.next.addEventListener('click', () => selectRelativeScreen(1));
els.frame.addEventListener('load', wireFrameInteractions);

window.addEventListener('keydown', (event) => {
  const currentIndex = screens.findIndex((screen) => screen.slug === state.selectedSlug);
  if (event.target.matches('input, select, textarea')) return;
  if (event.key === 'ArrowRight' && currentIndex < screens.length - 1) selectScreen(screens[currentIndex + 1].slug);
  if (event.key === 'ArrowLeft' && currentIndex > 0) selectScreen(screens[currentIndex - 1].slug);
});

render();
`;
}

function buildReadme(screens) {
  return `# LegalOS - Mockup navegavel

Este diretorio contem uma camada estatica de revisao visual para as ${screens.length} telas HTML geradas no lote GPT 5.5.

## Arquivos principais

- \`index.html\`: entrada do mockup navegavel.
- \`assets/legalos-screens.js\`: manifesto das telas e caminhos.
- \`assets/app.js\`: navegacao, filtros, iframe e registro de apontamentos.
- \`assets/styles.css\`: interface do revisor.

## Como usar

Abra pelo servidor local a partir da pasta raiz do lote:

\`\`\`bash
python3 -m http.server 8071
\`\`\`

Depois acesse:

\`\`\`text
http://127.0.0.1:8071/05-integracao-mockup-navegavel/
\`\`\`

Os apontamentos ficam no \`localStorage\` do navegador e podem ser exportados em Markdown pelo botao \`Exportar relatorio\`.
`;
}

ensureDir(assetsDir);
const screens = parseStatusRows();
if (screens.length !== 171) {
  throw new Error(`Esperava 171 telas, encontrei ${screens.length}`);
}

fs.writeFileSync(path.join(outDir, 'index.html'), buildIndexHtml(), 'utf8');
fs.writeFileSync(path.join(assetsDir, 'styles.css'), buildStylesCss(), 'utf8');
fs.writeFileSync(path.join(assetsDir, 'app.js'), buildAppJs(), 'utf8');
fs.writeFileSync(
  path.join(assetsDir, 'legalos-screens.js'),
  `window.LEGALOS_SCREENS = ${JSON.stringify(screens, null, 2)};\n`,
  'utf8'
);
fs.writeFileSync(path.join(outDir, 'README.md'), buildReadme(screens), 'utf8');

console.log(JSON.stringify({
  outDir,
  screens: screens.length,
  modules: [...new Set(screens.map((screen) => screen.module))].length,
}, null, 2));
