const screens = window.LEGALOS_SCREENS || [];
const auditResults = window.LEGALOS_AUDIT_RESULTS || null;
const antigravityUx = window.LEGALOS_ANTIGRAVITY_UX || { findings: [], summary: [], documents: [] };
const auditBySlug = new Map((auditResults?.results || []).map((item) => [item.slug, item]));
const FRAME_TARGET_SELECTOR = [
  'button',
  'a',
  'input',
  'select',
  'textarea',
  '[role="button"]',
  '[role="tab"]',
  '[role="menuitem"]',
  '[onclick]',
  '[data-action]',
  '[data-target]',
  '[tabindex]:not([tabindex="-1"])',
].join(',');
const state = {
  selectedSlug: new URLSearchParams(location.search).get('screen') || screens[0]?.slug,
  collapsedModules: JSON.parse(localStorage.getItem('legalosMockupCollapsedModules') || '[]'),
  query: '',
  filter: 'all',
  reviews: JSON.parse(localStorage.getItem('legalosMockupReviews') || '{}'),
  auditDecisions: JSON.parse(localStorage.getItem('legalosMockupAuditDecisions') || '{}'),
  drafts: {},
  targetDrafts: {},
  actionMaps: {},
  pickMode: false,
  quickFeedbackTarget: null,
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
  auditScreenLink: document.getElementById('auditScreenLink'),
  total: document.getElementById('totalScreens'),
  reviewed: document.getElementById('reviewedCount'),
  issues: document.getElementById('issueCount'),
  status: document.getElementById('reviewStatus'),
  issueType: document.getElementById('issueType'),
  issuePriority: document.getElementById('issuePriority'),
  selectedTarget: document.getElementById('selectedTarget'),
  targetStatus: document.getElementById('targetStatus'),
  pickTarget: document.getElementById('pickTarget'),
  clearTarget: document.getElementById('clearTarget'),
  quickFeedbackLayer: document.getElementById('quickFeedbackLayer'),
  quickFeedbackTarget: document.getElementById('quickFeedbackTarget'),
  quickFeedbackNote: document.getElementById('quickFeedbackNote'),
  quickFeedbackContext: document.getElementById('quickFeedbackContext'),
  quickFeedbackClose: document.getElementById('quickFeedbackClose'),
  quickFeedbackCancel: document.getElementById('quickFeedbackCancel'),
  quickFeedbackSave: document.getElementById('quickFeedbackSave'),
  note: document.getElementById('reviewNote'),
  noteCounter: document.getElementById('noteCounter'),
  save: document.getElementById('saveReview'),
  exportReport: document.getElementById('exportReport'),
  issueList: document.getElementById('issueList'),
  issueEmpty: document.getElementById('issueEmpty'),
  auditSummary: document.getElementById('auditSummary'),
  auditList: document.getElementById('auditList'),
  auditEmpty: document.getElementById('auditEmpty'),
  antigravitySummary: document.getElementById('antigravitySummary'),
  antigravityList: document.getElementById('antigravityList'),
  antigravityEmpty: document.getElementById('antigravityEmpty'),
  elementMapSummary: document.getElementById('elementMapSummary'),
  elementMapList: document.getElementById('elementMapList'),
  sidebarToggle: document.getElementById('sidebarToggle'),
  interactionNotice: document.getElementById('interactionNotice'),
  prev: document.getElementById('prevScreen'),
  next: document.getElementById('nextScreen'),
  fullscreen: document.getElementById('fullscreenViewer'),
  fullscreenExit: document.getElementById('fullscreenExit'),
};

function currentScreen() {
  return screens.find((screen) => screen.slug === state.selectedSlug) || screens[0];
}

function auditVerdictClass(verdict) {
  return normalizeText(verdict).replace(/\s+/g, '-');
}

function reviewFor(slug) {
  return state.reviews[slug] || { status: 'sem-revisao', notes: [] };
}

function saveReviews() {
  localStorage.setItem('legalosMockupReviews', JSON.stringify(state.reviews));
}

function saveAuditDecisions() {
  localStorage.setItem('legalosMockupAuditDecisions', JSON.stringify(state.auditDecisions));
}

function targetFor(slug) {
  return state.targetDrafts[slug] || null;
}

function setTargetFor(slug, target, options = {}) {
  if (target) {
    state.targetDrafts[slug] = target;
  } else {
    delete state.targetDrafts[slug];
  }
  renderSelectedTarget();
  renderActionMap(slug);
  markSelectedFrameTarget(slug);
  if (target && options.focusNote) {
    els.note.focus();
  }
}

function truncateText(value, max = 160) {
  const text = String(value || '').replace(/\s+/g, ' ').trim();
  return text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text;
}

function elementKind(element) {
  const tag = element.tagName.toLowerCase();
  const role = element.getAttribute('role');
  if (tag === 'button' || role === 'button') return 'Botão';
  if (tag === 'a') return 'Link';
  if (tag === 'input') return element.type === 'search' ? 'Busca' : 'Campo';
  if (tag === 'select') return 'Seleção';
  if (tag === 'textarea') return 'Texto';
  if (role === 'tab') return 'Aba';
  if (role === 'menuitem') return 'Menu';
  return 'Ação';
}

function elementLabel(element) {
  const tag = element.tagName.toLowerCase();
  const parts = [
    element.getAttribute('aria-label'),
    element.getAttribute('title'),
    element.innerText,
    tag === 'input' ? element.value : '',
    element.getAttribute('placeholder'),
    element.getAttribute('name'),
    element.getAttribute('data-action'),
    element.getAttribute('data-target'),
    element.getAttribute('href'),
  ];
  return truncateText(parts.filter(Boolean).join(' '), 180);
}

function classSummary(element) {
  return [...element.classList]
    .filter((className) => !className.startsWith('legalos-review-'))
    .slice(0, 4)
    .join('.');
}

function cssIdent(value) {
  if (window.CSS?.escape) return window.CSS.escape(value);
  return String(value).replace(/[^a-zA-Z0-9_-]/g, '\\$&');
}

function elementSelector(element) {
  const tag = element.tagName.toLowerCase();
  const id = element.id ? '#' + cssIdent(element.id) : '';
  if (id) return tag + id;
  const action = element.getAttribute('data-action');
  if (action) return tag + '[data-action="' + action.replace(/"/g, '\\"') + '"]';
  const target = element.getAttribute('data-target');
  if (target) return tag + '[data-target="' + target.replace(/"/g, '\\"') + '"]';
  const classes = classSummary(element);
  const classPart = classes ? '.' + classes.split('.').map(cssIdent).join('.') : '';
  const siblings = element.parentElement ? [...element.parentElement.children].filter((item) => item.tagName === element.tagName) : [];
  const index = siblings.length > 1 ? ':nth-of-type(' + (siblings.indexOf(element) + 1) + ')' : '';
  return tag + classPart + index;
}

function elementMetaText(target) {
  const details = [
    target.selector,
    target.href ? 'href=' + target.href : '',
    target.role ? 'role=' + target.role : '',
    target.type ? 'type=' + target.type : '',
    target.position ? 'pos=' + target.position : '',
  ].filter(Boolean);
  return details.join(' · ');
}

function targetSummary(target) {
  if (!target) return 'Nenhum alvo selecionado';
  const label = target.label || 'sem label visível';
  return target.kind + ' · "' + label + '"';
}

function humanizeReviewText(value) {
  return String(value || '')
    .replace(/\bdrawer\/sheet\b/gi, 'janela lateral ou painel')
    .replace(/\bdrawer(s)?\b/gi, 'janela lateral ou painel')
    .replace(/\bsheet(s)?\b/gi, 'painel')
    .replace(/\bwizard(s)?\b/gi, 'assistente passo a passo')
    .replace(/\bhandler(s)?\b/gi, 'ação programada');
}

function feedbackContextLines(screen, noteOrTarget) {
  const target = noteOrTarget?.target || noteOrTarget;
  const viewport = noteOrTarget?.viewport || document.querySelector('.view-button[data-width].is-active')?.textContent || 'Desktop';
  const lines = [
    'Tela: ' + String(screen.number).padStart(3, '0') + ' - ' + screen.title,
    'Módulo: ' + screen.module,
    'Arquivo: ' + screen.path,
    'Viewport: ' + viewport,
  ];
  if (target) {
    lines.push('Alvo clicado: ' + targetSummary(target));
    if (target.selector) lines.push('Seletor técnico: ' + target.selector);
    if (target.position) lines.push('Posição aproximada: ' + target.position);
    if (target.href) lines.push('Link/destino: ' + target.href);
  }
  return lines;
}

function feedbackContextText(screen, noteOrTarget) {
  return feedbackContextLines(screen, noteOrTarget).join('\n');
}

function defaultTypeForTarget(target) {
  return target && (target.kind === 'Botão' || target.kind === 'Link' || target.kind === 'Ação') ? 'botao' : els.issueType.value;
}

function saveReviewNote({ screen, text, target, status, type, priority, viewport }) {
  const noteText = String(text || '').trim();
  if (!screen || !noteText) return false;
  const finalStatus = status || (els.status.value === 'sem-revisao' ? 'ajustar' : els.status.value);
  const finalType = type || defaultTypeForTarget(target);
  const finalPriority = priority || els.issuePriority.value;
  const statusLabel = [...els.status.options].find((option) => option.value === finalStatus)?.text || 'Ajustar';
  const typeLabel = [...els.issueType.options].find((option) => option.value === finalType)?.text || 'Apontamento';
  const priorityLabel = [...els.issuePriority.options].find((option) => option.value === finalPriority)?.text || 'Média';
  const existing = reviewFor(screen.slug);
  state.reviews[screen.slug] = {
    status: finalStatus,
    notes: [
      {
        text: noteText,
        status: finalStatus,
        statusLabel,
        type: finalType,
        typeLabel,
        priority: finalPriority,
        priorityLabel,
        viewport: viewport || document.querySelector('.view-button[data-width].is-active')?.textContent || 'Desktop',
        target: target || null,
        createdAt: new Date().toLocaleString('pt-BR'),
      },
      ...(existing.notes || []),
    ],
  };
  saveReviews();
  return true;
}

function openQuickFeedback(target) {
  const screen = currentScreen();
  if (!screen || !target) return;
  state.quickFeedbackTarget = target;
  setTargetFor(screen.slug, target);
  els.quickFeedbackTarget.textContent = targetSummary(target);
  els.quickFeedbackContext.textContent = feedbackContextText(screen, target);
  els.quickFeedbackNote.value = '';
  els.quickFeedbackLayer.hidden = false;
  window.setTimeout(() => els.quickFeedbackNote.focus(), 20);
}

function closeQuickFeedback({ clearTarget = false } = {}) {
  const screen = currentScreen();
  els.quickFeedbackLayer.hidden = true;
  els.quickFeedbackNote.value = '';
  state.quickFeedbackTarget = null;
  if (clearTarget && screen) setTargetFor(screen.slug, null);
}

function saveQuickFeedback() {
  const screen = currentScreen();
  const target = state.quickFeedbackTarget || targetFor(screen?.slug);
  const saved = saveReviewNote({
    screen,
    text: els.quickFeedbackNote.value,
    target,
    status: els.status.value === 'sem-revisao' ? 'ajustar' : els.status.value,
    type: defaultTypeForTarget(target),
    priority: els.issuePriority.value,
  });
  if (!saved) {
    showInteractionNotice('Escreva uma observação antes de salvar o feedback.');
    els.quickFeedbackNote.focus();
    return;
  }
  if (screen) {
    state.drafts[screen.slug] = '';
    delete state.targetDrafts[screen.slug];
  }
  closeQuickFeedback();
  render();
  showInteractionNotice('Feedback salvo com tela, alvo clicado e dados técnicos para conferência.');
}

function describeElement(element, index) {
  const rect = element.getBoundingClientRect();
  const doc = element.ownerDocument;
  const win = doc.defaultView || window;
  const label = elementLabel(element);
  const href = element.getAttribute('href') || '';
  const position = [
    'x' + Math.round(rect.left + win.scrollX),
    'y' + Math.round(rect.top + win.scrollY),
    Math.round(rect.width) + 'x' + Math.round(rect.height),
  ].join(' ');
  return {
    mapIndex: index,
    kind: elementKind(element),
    tag: element.tagName.toLowerCase(),
    label,
    unlabeled: !label,
    selector: elementSelector(element),
    role: element.getAttribute('role') || '',
    type: element.getAttribute('type') || '',
    href: href ? truncateText(href, 120) : '',
    className: classSummary(element),
    position,
  };
}

function isVisibleElement(element) {
  const rect = element.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return false;
  const style = element.ownerDocument.defaultView.getComputedStyle(element);
  return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity || 1) !== 0;
}

function findActionTarget(node) {
  return node?.closest?.(FRAME_TARGET_SELECTOR) || null;
}

function frameDocument() {
  try {
    return els.frame.contentDocument;
  } catch (error) {
    return null;
  }
}

function ensureFramePickerStyles(doc) {
  if (!doc || doc.getElementById('legalosReviewPickerStyles')) return;
  const style = doc.createElement('style');
  style.id = 'legalosReviewPickerStyles';
  style.textContent = `
    .legalos-review-candidate {
      outline: 2px dashed rgba(91, 156, 255, .72) !important;
      outline-offset: 2px !important;
      cursor: crosshair !important;
    }
    .legalos-review-candidate:hover,
    .legalos-review-selected {
      outline: 3px solid rgba(216, 181, 111, .95) !important;
      box-shadow: 0 0 0 4px rgba(216, 181, 111, .18) !important;
    }
  `;
  doc.head.appendChild(style);
}

function scanFrameActionMap() {
  const screen = currentScreen();
  const doc = frameDocument();
  if (!screen || !doc) return [];
  ensureFramePickerStyles(doc);
  const candidates = [...doc.querySelectorAll(FRAME_TARGET_SELECTOR)]
    .filter(isVisibleElement)
    .filter((element) => !element.closest('script, style'));
  candidates.forEach((element, index) => {
    element.dataset.legalosReviewIndex = String(index);
  });
  const mapped = candidates.map((element, index) => describeElement(element, index));
  state.actionMaps[screen.slug] = mapped;
  syncFramePickMode();
  markSelectedFrameTarget(screen.slug);
  renderActionMap(screen.slug);
  return mapped;
}

function syncFramePickMode() {
  const doc = frameDocument();
  if (!doc) return;
  ensureFramePickerStyles(doc);
  const candidates = [...doc.querySelectorAll(FRAME_TARGET_SELECTOR)].filter(isVisibleElement);
  candidates.forEach((element) => {
    element.classList.toggle('legalos-review-candidate', state.pickMode);
  });
  els.pickTarget.classList.toggle('is-active', state.pickMode);
  els.pickTarget.textContent = state.pickMode ? 'Clique no alvo' : 'Selecionar na tela';
  els.targetStatus.textContent = state.pickMode ? 'Aguardando clique' : (targetFor(state.selectedSlug) ? 'Selecionado' : 'Opcional');
}

function setPickMode(enabled) {
  state.pickMode = Boolean(enabled);
  syncFramePickMode();
  if (state.pickMode) {
    showInteractionNotice('Modo de seleção ativo: clique no botão, link, campo ou função dentro da tela.');
  }
}

function markSelectedFrameTarget(slug) {
  const doc = frameDocument();
  if (!doc) return;
  doc.querySelectorAll('.legalos-review-selected').forEach((element) => element.classList.remove('legalos-review-selected'));
  const target = targetFor(slug);
  if (!target) return;
  const selected = doc.querySelector('[data-legalos-review-index="' + String(target.mapIndex) + '"]');
  selected?.classList.add('legalos-review-selected');
}

function renderSelectedTarget() {
  const target = targetFor(state.selectedSlug);
  els.selectedTarget.classList.toggle('is-empty', !target);
  els.selectedTarget.textContent = target ? targetSummary(target) : 'Nenhum botão ou função selecionado.';
  els.selectedTarget.title = target ? elementMetaText(target) : '';
  els.clearTarget.disabled = !target;
  els.targetStatus.textContent = state.pickMode ? 'Aguardando clique' : (target ? 'Selecionado' : 'Opcional');
}

function renderActionMap(slug) {
  const actions = state.actionMaps[slug] || [];
  const currentTarget = targetFor(slug);
  els.elementMapList.innerHTML = '';
  if (!actions.length) {
    els.elementMapSummary.textContent = 'Nenhum botão, link ou campo clicável mapeado ainda nesta tela.';
    els.elementMapList.innerHTML = '<div class="element-map-empty">Aguarde o carregamento da tela ou use "Abrir tela" se o navegador bloquear o iframe local.</div>';
    return;
  }
  const unlabeled = actions.filter((item) => item.unlabeled).length;
  els.elementMapSummary.textContent = actions.length + ' elemento(s) mapeado(s)' + (unlabeled ? ' · ' + unlabeled + ' sem label claro' : '') + '.';
  const fragment = document.createDocumentFragment();
  actions.forEach((item) => {
    const row = document.createElement('article');
    const selected = currentTarget?.mapIndex === item.mapIndex;
    row.className = 'element-map-item' + (selected ? ' is-selected' : '');
    const body = document.createElement('div');
    body.innerHTML =
      '<div class="element-map-title">' +
        '<span class="element-map-kind">' + escapeHtml(item.kind) + '</span>' +
        '<strong class="element-map-label' + (item.unlabeled ? ' is-unlabeled' : '') + '">' + escapeHtml(item.label || 'sem label visível') + '</strong>' +
      '</div>' +
      '<small class="element-map-meta">' + escapeHtml(elementMetaText(item)) + '</small>';
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'element-map-action' + (selected ? ' is-active' : '');
    action.textContent = selected ? 'Selecionado' : 'Usar';
    action.addEventListener('click', () => {
      setTargetFor(slug, item);
      if (item.kind === 'Botão' || item.kind === 'Link' || item.kind === 'Ação') {
        els.issueType.value = 'botao';
      }
      openQuickFeedback(item);
    });
    row.append(body, action);
    fragment.appendChild(row);
  });
  els.elementMapList.appendChild(fragment);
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
  const auditDecisionCount = Object.keys(state.auditDecisions[screen.slug] || {}).length;
  const antigravityCount = antigravityFindingsFor(screen).length;
  const query = state.query.trim().toLowerCase();
  const text = [screen.number, screen.slug, screen.title, screen.module, screen.type].join(' ').toLowerCase();
  if (query && !text.includes(query)) return false;
  if (state.filter === 'issues' && !review.notes.length && !auditDecisionCount && !antigravityCount) return false;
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
      const audit = auditBySlug.get(screen.slug);
      const antigravityFindings = antigravityFindingsFor(screen);
      item.type = 'button';
      item.className = 'screen-item' + (screen.slug === state.selectedSlug ? ' is-active' : '');
      item.dataset.reviewStatus = reviewFor(screen.slug).status;
      if (audit) item.dataset.auditVerdict = auditVerdictClass(audit.verdict);
      if (antigravityFindings.length) item.dataset.antigravitySeverity = highestSeverity(antigravityFindings).toLowerCase();
      item.innerHTML = '<span class="screen-number">' + String(screen.number).padStart(3, '0') + '</span><strong>' + escapeHtml(screen.title) + '</strong><span></span>';
      item.title = String(screen.number).padStart(3, '0') + ' - ' + screen.slug + (audit ? ' | Auditoria: ' + audit.score + '/100 - ' + audit.verdict : '') + (antigravityFindings.length ? ' | Antigravity UX: ' + antigravityFindings.map((finding) => finding.severity).join(', ') : '');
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
  if (state.pickMode) setPickMode(false);
  const rel = '../' + screen.path;
  els.kicker.textContent = 'Tela ' + String(screen.number).padStart(3, '0') + ' · ' + screen.version;
  els.title.textContent = screen.title;
  const audit = auditBySlug.get(screen.slug);
  els.meta.textContent = screen.module + ' · ' + screen.type + ' · ' + screen.slug + (audit ? ' · auditoria ' + audit.score + '/100 · visual ' + audit.visualScore + '/100 · funcional ' + audit.functionalScore + '/100 · ' + audit.verdict : '');
  els.frame.src = rel;
  els.open.href = rel;
  els.auditScreenLink.href = 'auditoria.html?screen=' + encodeURIComponent(screen.slug);
  els.auditScreenLink.textContent = audit?.issues?.length ? 'Comentários Codex (' + audit.issues.length + ')' : 'Comentários Codex';
  els.prev.disabled = screen.number <= 1;
  els.next.disabled = screen.number >= screens.length;
  const review = reviewFor(screen.slug);
  els.status.value = review.status;
  els.note.value = state.drafts[screen.slug] || '';
  els.issueType.value = 'bug-visual';
  els.issuePriority.value = 'media';
  state.actionMaps[screen.slug] = [];
  updateNoteCounter();
  renderSelectedTarget();
  renderActionMap(screen.slug);
  renderAuditIssues(screen.slug);
  renderAntigravityFindings(screen);
  renderIssues(screen.slug);
}

function auditIssueKey(issue, index) {
  return [issue.severity, issue.category, issue.code, index].join('|');
}

function auditDecisionFor(slug, key) {
  return state.auditDecisions[slug]?.[key] || null;
}

function auditDecisionLabel(decision) {
  return {
    agree: 'Concordei',
    disagree: 'Discordei',
    ignore: 'Ignorado',
    adopted: 'Virou apontamento',
  }[decision] || 'Sem decisão';
}

function priorityFromSeverity(severity) {
  return {
    P0: ['critica', 'Crítica'],
    P1: ['alta', 'Alta'],
    P2: ['media', 'Média'],
    P3: ['baixa', 'Baixa'],
  }[severity] || ['media', 'Média'];
}

function typeFromAuditCategory(category) {
  if (category === 'botoes') return ['botao', 'Botão/ação'];
  if (category === 'responsivo') return ['responsivo', 'Responsivo/mobile'];
  if (category === 'fluxo') return ['fluxo', 'Fluxo/navegação'];
  if (category === 'design' || category === 'acessibilidade') return ['bug-visual', 'Bug visual'];
  if (category === 'fidelidade' || category === 'ia-auditoria' || category === 'dados') return ['conteudo', 'Conteúdo/dossiê'];
  return ['sugestao', 'Sugestão'];
}

function typeFromAntigravityCategory(category) {
  if (category === 'botao' || category === 'automacao') return ['botao', 'Botão/ação'];
  if (category === 'responsivo') return ['responsivo', 'Responsivo/mobile'];
  if (category === 'fluxo' || category === 'arquitetura-informacao') return ['fluxo', 'Fluxo/navegação'];
  if (category === 'conteudo' || category === 'dados' || category === 'ia' || category === 'ferramenta-operacional') return ['conteudo', 'Conteúdo/dossiê'];
  return ['sugestao', 'Sugestão'];
}

function setAuditDecision(slug, key, decision) {
  state.auditDecisions[slug] = state.auditDecisions[slug] || {};
  state.auditDecisions[slug][key] = {
    decision,
    createdAt: new Date().toLocaleString('pt-BR'),
  };
  saveAuditDecisions();
  renderMetrics();
  renderNav();
  renderAuditIssues(slug);
  renderAntigravityFindings(currentScreen());
}

function adoptAuditIssue(slug, issue, key) {
  const screen = currentScreen();
  const [type, typeLabel] = typeFromAuditCategory(issue.category);
  const [priority, priorityLabel] = priorityFromSeverity(issue.severity);
  const status = els.status.value;
  const statusLabel = els.status.options[els.status.selectedIndex].text;
  const review = reviewFor(slug);
  const text = [
    '[Auditoria automática]',
    issue.severity + ' · ' + issue.category + '/' + issue.code,
    humanizeReviewText(issue.message),
    '',
    'Minha revisão: avaliar e corrigir se confirmado na inspeção manual.',
  ].join('\n');
  state.reviews[slug] = {
    status,
    notes: [
      {
        text,
        status,
        statusLabel,
        type,
        typeLabel,
        priority,
        priorityLabel,
        viewport: document.querySelector('.view-button[data-width].is-active')?.textContent || 'Desktop',
        source: 'auditoria-automatica',
        auditCode: issue.code,
        createdAt: new Date().toLocaleString('pt-BR'),
      },
      ...(review.notes || []),
    ],
  };
  state.auditDecisions[screen.slug] = state.auditDecisions[screen.slug] || {};
  state.auditDecisions[screen.slug][key] = {
    decision: 'adopted',
    createdAt: new Date().toLocaleString('pt-BR'),
  };
  saveReviews();
  saveAuditDecisions();
  render();
}

function findingAppliesToScreen(finding, screen) {
  const appliesTo = finding.appliesTo || {};
  if ((appliesTo.slugs || []).includes(screen.slug)) return true;
  if ((appliesTo.numbers || []).includes(screen.number)) return true;
  if ((appliesTo.modules || []).includes(screen.module)) return true;
  return (appliesTo.ranges || []).some(([from, to]) => screen.number >= from && screen.number <= to);
}

function antigravityFindingsFor(screen) {
  if (!screen) return [];
  return (antigravityUx.findings || []).filter((finding) => findingAppliesToScreen(finding, screen));
}

function highestSeverity(findings) {
  const order = ['P0', 'P1', 'P2', 'P3'];
  return findings
    .map((finding) => finding.severity)
    .sort((a, b) => order.indexOf(a) - order.indexOf(b))[0] || 'P3';
}

function antigravityIssueKey(finding) {
  return 'antigravity|' + finding.id;
}

function adoptAntigravityFinding(slug, finding, key) {
  const [type, typeLabel] = typeFromAntigravityCategory(finding.category);
  const [priority, priorityLabel] = priorityFromSeverity(finding.severity);
  const status = els.status.value === 'sem-revisao' ? 'ajustar' : els.status.value;
  const statusLabel = status === 'ajustar' ? 'Ajustar' : els.status.options[els.status.selectedIndex].text;
  const review = reviewFor(slug);
  const text = [
    '[Antigravity UX]',
    finding.severity + ' · ' + finding.title,
    finding.message,
    '',
    'Recomendação: ' + finding.recommendation,
    'Validação humana: confirmar na tela e ajustar escopo se necessário.',
  ].join('\n');
  state.reviews[slug] = {
    status,
    notes: [
      {
        text,
        status,
        statusLabel,
        type,
        typeLabel,
        priority,
        priorityLabel,
        viewport: document.querySelector('.view-button[data-width].is-active')?.textContent || 'Desktop',
        source: 'antigravity-ux',
        auditCode: finding.id,
        createdAt: new Date().toLocaleString('pt-BR'),
      },
      ...(review.notes || []),
    ],
  };
  state.auditDecisions[slug] = state.auditDecisions[slug] || {};
  state.auditDecisions[slug][key] = {
    decision: 'adopted',
    createdAt: new Date().toLocaleString('pt-BR'),
  };
  saveReviews();
  saveAuditDecisions();
  render();
}

function renderAntigravityFindings(screen) {
  const findings = antigravityFindingsFor(screen);
  els.antigravityList.innerHTML = '';
  if (!findings.length) {
    els.antigravitySummary.textContent = 'Sem achados Antigravity para esta tela.';
    els.antigravityEmpty.style.display = 'block';
    return;
  }
  const severities = [...new Set(findings.map((finding) => finding.severity))].join(', ');
  els.antigravitySummary.textContent = findings.length + ' achado(s) de UX/produto nesta tela · prioridade ' + severities + '.';
  els.antigravityEmpty.style.display = 'none';
  findings.forEach((finding) => {
    const key = antigravityIssueKey(finding);
    const decision = auditDecisionFor(screen.slug, key);
    const card = document.createElement('article');
    card.className = 'audit-card antigravity-card severity-' + finding.severity.toLowerCase();
    if (decision) card.dataset.auditDecision = decision.decision;
    const body = document.createElement('div');
    body.className = 'audit-card-body';
    body.innerHTML =
      '<div class="audit-card-head">' +
      '<span class="severity-badge">' + escapeHtml(finding.severity) + '</span>' +
      '<strong>' + escapeHtml(finding.title) + '</strong>' +
      '<small>' + escapeHtml(finding.category) + ' · ' + escapeHtml(auditDecisionLabel(decision?.decision)) + '</small>' +
      '</div>' +
      '<p>' + escapeHtml(finding.message) + '</p>' +
      '<p><strong>Recomendação:</strong> ' + escapeHtml(finding.recommendation) + '</p>';
    const actions = document.createElement('div');
    actions.className = 'audit-actions';
    [
      ['agree', 'Confirmar'],
      ['ignore', 'Ignorar'],
    ].forEach(([value, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.className = decision?.decision === value ? 'is-active' : '';
      button.addEventListener('click', () => setAuditDecision(screen.slug, key, value));
      actions.appendChild(button);
    });
    const adopt = document.createElement('button');
    adopt.type = 'button';
    adopt.textContent = 'Virar apontamento';
    adopt.className = 'audit-adopt' + (decision?.decision === 'adopted' ? ' is-active' : '');
    adopt.addEventListener('click', () => adoptAntigravityFinding(screen.slug, finding, key));
    actions.appendChild(adopt);
    card.append(body, actions);
    els.antigravityList.appendChild(card);
  });
}

function renderAuditIssues(slug) {
  const audit = auditBySlug.get(slug);
  els.auditList.innerHTML = '';
  if (!audit || !audit.issues?.length) {
    els.auditSummary.textContent = audit ? 'Auditoria ' + audit.score + '/100 · ' + audit.verdict : 'Sem auditoria para esta tela.';
    els.auditEmpty.style.display = 'block';
    return;
  }
  els.auditEmpty.style.display = 'none';
  els.auditSummary.textContent = 'Geral ' + audit.score + '/100 · visual ' + audit.visualScore + '/100 · funcional ' + audit.functionalScore + '/100 · ' + audit.verdict;
  audit.issues.forEach((issue, index) => {
    const key = auditIssueKey(issue, index);
    const decision = auditDecisionFor(slug, key);
    const card = document.createElement('article');
    card.className = 'audit-card severity-' + issue.severity.toLowerCase();
    if (decision) card.dataset.auditDecision = decision.decision;
    const body = document.createElement('div');
    body.className = 'audit-card-body';
    body.innerHTML =
      '<div class="audit-card-head">' +
      '<span class="severity-badge">' + escapeHtml(issue.severity) + '</span>' +
      '<strong>' + escapeHtml(issue.category + ' / ' + issue.code) + '</strong>' +
      '<small>' + escapeHtml(auditDecisionLabel(decision?.decision)) + '</small>' +
      '</div>' +
      '<p>' + escapeHtml(humanizeReviewText(issue.message)) + '</p>';
    const actions = document.createElement('div');
    actions.className = 'audit-actions';
    [
      ['agree', 'Concordo'],
      ['disagree', 'Discordo'],
      ['ignore', 'Ignorar'],
    ].forEach(([value, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.className = decision?.decision === value ? 'is-active' : '';
      button.addEventListener('click', () => setAuditDecision(slug, key, value));
      actions.appendChild(button);
    });
    const adopt = document.createElement('button');
    adopt.type = 'button';
    adopt.textContent = 'Virar apontamento';
    adopt.className = 'audit-adopt' + (decision?.decision === 'adopted' ? ' is-active' : '');
    adopt.addEventListener('click', () => adoptAuditIssue(slug, issue, key));
    actions.appendChild(adopt);
    card.append(body, actions);
    els.auditList.appendChild(card);
  });
}

function renderIssues(slug) {
  const review = reviewFor(slug);
  const screen = screens.find((item) => item.slug === slug) || currentScreen();
  els.issueList.innerHTML = '';
  els.issueEmpty.style.display = review.notes.length ? 'none' : 'block';
  review.notes.forEach((note, index) => {
    const card = document.createElement('article');
    card.className = 'issue-card';
    const targetHtml = note.target ? '<span class="issue-target">' + escapeHtml(targetSummary(note.target)) + '</span>' : '';
    const contextHtml = note.target ? '<details class="issue-context"><summary>Contexto para conferência</summary><pre>' + escapeHtml(feedbackContextText(screen, note)) + '</pre></details>' : '';
    card.innerHTML = '<div>' + targetHtml + '<strong>' + escapeHtml(note.text) + '</strong><small>' + escapeHtml(note.statusLabel) + ' · ' + escapeHtml(note.typeLabel || 'Apontamento') + ' · ' + escapeHtml(note.priorityLabel || 'Média') + ' · ' + escapeHtml(note.viewport || 'Desktop') + ' · ' + escapeHtml(note.createdAt) + '</small>' + contextHtml + '</div>';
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
  const auditDecisionTotal = Object.values(state.auditDecisions).reduce((sum, item) => sum + Object.keys(item || {}).length, 0);
  els.total.textContent = screens.length;
  els.reviewed.textContent = screens.filter((screen) => {
    const review = reviewFor(screen.slug);
    const auditDecisionCount = Object.keys(state.auditDecisions[screen.slug] || {}).length;
    return (review.status && review.status !== 'sem-revisao') || auditDecisionCount;
  }).length;
  els.issues.textContent = values.reduce((sum, item) => sum + (item.notes?.length || 0), 0) + auditDecisionTotal;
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
  const type = els.issueType.value;
  const priority = els.issuePriority.value;
  const viewport = document.querySelector('.view-button[data-width].is-active')?.textContent || 'Desktop';
  const target = targetFor(screen.slug);
  if (noteText) {
    saveReviewNote({ screen, text: noteText, target, status, type, priority, viewport });
  } else {
    const existing = reviewFor(screen.slug);
    state.reviews[screen.slug] = {
      status,
      notes: existing.notes || [],
    };
    saveReviews();
  }
  state.drafts[screen.slug] = '';
  if (noteText) delete state.targetDrafts[screen.slug];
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
    const audit = auditBySlug.get(screen.slug);
    const decisions = state.auditDecisions[screen.slug] || {};
    if (review.status === 'sem-revisao' && !review.notes.length && !Object.keys(decisions).length) return;
    lines.push('## ' + String(screen.number).padStart(3, '0') + ' - ' + screen.title);
    lines.push('');
    lines.push('- Slug: `' + screen.slug + '`');
    lines.push('- Modulo: ' + screen.module);
    lines.push('- Status: ' + review.status);
    lines.push('- Arquivo: `' + screen.path + '`');
    if (audit) {
      lines.push('- Auditoria automática: ' + audit.score + '/100 geral; ' + audit.visualScore + '/100 visual; ' + audit.functionalScore + '/100 funcional; ' + audit.verdict);
    }
    const antigravityFindings = antigravityFindingsFor(screen);
    if (antigravityFindings.length) {
      lines.push('- Achados Antigravity UX:');
      antigravityFindings.forEach((finding) => {
        const decision = decisions[antigravityIssueKey(finding)];
        lines.push('  - ' + finding.severity + ' ' + finding.id + ': ' + finding.title + (decision ? ' (' + auditDecisionLabel(decision.decision) + ')' : ''));
        lines.push('    Achado: ' + finding.message);
        lines.push('    Recomendacao: ' + finding.recommendation);
      });
    }
    if (Object.keys(decisions).length && audit?.issues?.length) {
      lines.push('- Revisão dos achados automáticos:');
      audit.issues.forEach((issue, index) => {
        const key = auditIssueKey(issue, index);
        const decision = decisions[key];
        if (!decision) return;
        lines.push('  - ' + issue.severity + ' ' + issue.category + '/' + issue.code + ': ' + auditDecisionLabel(decision.decision));
        lines.push('    Achado: ' + humanizeReviewText(issue.message));
        lines.push('    Data: ' + decision.createdAt);
      });
    }
    if (review.notes.length) {
      lines.push('- Apontamentos:');
      review.notes.forEach((note) => {
        lines.push('  - Tipo: ' + (note.typeLabel || 'Apontamento'));
        lines.push('    Prioridade: ' + (note.priorityLabel || 'Média'));
        lines.push('    Viewport: ' + (note.viewport || 'Desktop'));
        lines.push('    Data: ' + note.createdAt);
        if (note.target) {
          lines.push('    Contexto para conferência:');
          feedbackContextLines(screen, note).forEach((line) => {
            lines.push('      - ' + line);
          });
          lines.push('    Alvo: ' + targetSummary(note.target));
          lines.push('    Seletor: `' + (note.target.selector || '') + '`');
          if (note.target.position) lines.push('    Posição: ' + note.target.position);
          if (note.target.href) lines.push('    Link/destino: `' + note.target.href + '`');
        }
        lines.push('    Relato: ' + note.text);
      });
    }
    lines.push('');
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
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
    .replace(/[\u0300-\u036f]/g, '')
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

function syncFullscreenButton(enabled) {
  document.body.classList.toggle('viewer-fullscreen', enabled);
  els.fullscreen.textContent = enabled ? 'Sair da tela cheia' : 'Tela cheia';
  els.fullscreen.setAttribute('aria-pressed', String(enabled));
  els.fullscreenExit.hidden = !enabled;
}

function toggleViewerFullscreen() {
  const entering = !document.body.classList.contains('viewer-fullscreen');
  syncFullscreenButton(entering);
  if (entering && document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {});
    return;
  }
  if (!entering && document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

function wireFrameInteractions() {
  let doc;
  try {
    doc = els.frame.contentDocument;
  } catch (error) {
    return;
  }
  if (!doc) return;
  scanFrameActionMap();
  if (doc.__legalosMockupWired) return;
  doc.__legalosMockupWired = true;
  doc.addEventListener('click', (event) => {
    const pickedTarget = findActionTarget(event.target);
    if (state.pickMode) {
      event.preventDefault();
      event.stopPropagation();
      if (!pickedTarget) {
        showInteractionNotice('Clique em um botão, link, campo ou função mapeável dentro da tela.');
        return;
      }
      const mapIndex = Number(pickedTarget.dataset.legalosReviewIndex || 0);
      const mapped = (state.actionMaps[state.selectedSlug] || []).find((item) => item.mapIndex === mapIndex) || describeElement(pickedTarget, mapIndex);
      setTargetFor(state.selectedSlug, mapped);
      if (mapped.kind === 'Botão' || mapped.kind === 'Link' || mapped.kind === 'Ação') {
        els.issueType.value = 'botao';
      }
      setPickMode(false);
      openQuickFeedback(mapped);
      showInteractionNotice('Alvo selecionado: ' + targetSummary(mapped) + '. A janela pequena de feedback foi aberta.');
      return;
    }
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
      const fileName = href.split('/').pop().replace(/\.html(#.*)?$/, '');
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
    window.setTimeout(scanFrameActionMap, 220);
  });
});

els.status.addEventListener('change', saveCurrentReview);
els.note.addEventListener('input', (event) => {
  updateNoteCounter();
  state.drafts[state.selectedSlug] = event.target.value;
});
els.pickTarget.addEventListener('click', () => setPickMode(!state.pickMode));
els.clearTarget.addEventListener('click', () => {
  setTargetFor(state.selectedSlug, null);
  setPickMode(false);
  closeQuickFeedback();
});
els.quickFeedbackClose.addEventListener('click', () => closeQuickFeedback({ clearTarget: true }));
els.quickFeedbackCancel.addEventListener('click', () => closeQuickFeedback({ clearTarget: true }));
els.quickFeedbackSave.addEventListener('click', saveQuickFeedback);
els.save.addEventListener('click', saveCurrentReview);
els.exportReport.addEventListener('click', exportReport);
els.sidebarToggle.addEventListener('click', () => document.body.classList.toggle('sidebar-open'));
els.prev.addEventListener('click', () => selectRelativeScreen(-1));
els.next.addEventListener('click', () => selectRelativeScreen(1));
els.fullscreen.addEventListener('click', toggleViewerFullscreen);
els.fullscreenExit.addEventListener('click', toggleViewerFullscreen);
els.frame.addEventListener('load', wireFrameInteractions);

window.addEventListener('keydown', (event) => {
  const currentIndex = screens.findIndex((screen) => screen.slug === state.selectedSlug);
  if (event.target.matches('input, select, textarea')) return;
  if (event.key === 'Escape' && !els.quickFeedbackLayer.hidden) closeQuickFeedback({ clearTarget: true });
  if (event.key === 'Escape' && state.pickMode) setPickMode(false);
  if (event.key === 'Escape' && document.body.classList.contains('viewer-fullscreen')) syncFullscreenButton(false);
  if (event.key === 'ArrowRight' && currentIndex < screens.length - 1) selectScreen(screens[currentIndex + 1].slug);
  if (event.key === 'ArrowLeft' && currentIndex > 0) selectScreen(screens[currentIndex - 1].slug);
});

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && document.body.classList.contains('viewer-fullscreen')) {
    syncFullscreenButton(false);
  }
});

render();
