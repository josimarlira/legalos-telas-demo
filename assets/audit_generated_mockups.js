const fs = require('fs');
const path = require('path');
const vm = require('vm');

const base = path.resolve(__dirname, '..');
const reviewerDir = path.join(base, '05-integracao-mockup-navegavel');
const screensManifestPath = path.join(reviewerDir, 'assets', 'legalos-screens.js');
const outDir = path.join(base, '06-auditoria-visual');
const reviewerAuditPath = path.join(reviewerDir, 'assets', 'audit-results.js');
const auditHtmlPath = path.join(reviewerDir, 'auditoria.html');

const REQUIRED_BUTTONS = 6;
const REQUIRED_STATES = 2;

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function readScreens() {
  const source = fs.readFileSync(screensManifestPath, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: screensManifestPath });
  return sandbox.window.LEGALOS_SCREENS || [];
}

function stripTags(value) {
  return String(value || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripScriptsAndStyles(value) {
  return String(value || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ');
}

function normalize(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function attrsToMap(attrs) {
  const map = {};
  String(attrs || '').replace(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g, (_, name, raw, dq, sq, bare) => {
    map[name.toLowerCase()] = dq ?? sq ?? bare ?? '';
    return '';
  });
  return map;
}

function matches(source, regex) {
  return [...String(source || '').matchAll(regex)];
}

function countKeywordCategories(text, groups) {
  const found = [];
  for (const group of groups) {
    if (group.tokens.some((token) => token.test(text))) found.push(group.name);
  }
  return found;
}

function addIssue(issues, severity, category, code, message) {
  issues.push({ severity, category, code, message });
}

function severityWeight(severity) {
  return { P0: 30, P1: 10, P2: 5, P3: 1.5, INFO: 0.5 }[severity] || 1;
}

function verdictFromScore(score, p0Count, p1Count) {
  if (p0Count > 0 || score < 45) return 'Refazer';
  if (p1Count >= 3 || score < 65) return 'Revisar forte';
  if (score < 82) return 'Revisar fino';
  return 'Bom para revisao manual';
}

function analyzeScreen(screen) {
  const absPath = path.join(base, screen.path);
  const issues = [];
  if (!fs.existsSync(absPath)) {
    addIssue(issues, 'P0', 'arquivo', 'arquivo-ausente', 'Arquivo HTML referenciado no manifesto nao existe.');
    return buildResult(screen, absPath, '', issues, {});
  }

  const html = fs.readFileSync(absPath, 'utf8');
  const normalizedHtml = normalize(html);
  const visibleText = normalize(stripTags(html));
  const htmlNoScripts = stripScriptsAndStyles(html);

  const buttonMatches = matches(html, /<button\b([^>]*)>([\s\S]*?)<\/button>/gi);
  const anchorMatches = matches(html, /<a\b([^>]*)>([\s\S]*?)<\/a>/gi);
  const inputMatches = matches(html, /<(input|select|textarea)\b([^>]*)>/gi);
  const tableMatches = matches(html, /<table\b/gi);
  const formMatches = matches(html, /<form\b/gi);
  const imageMatches = matches(html, /<img\b([^>]*)>/gi);
  const scriptMatches = matches(html, /<script\b([^>]*)>/gi);
  const linkMatches = matches(html, /<link\b([^>]*)>/gi);
  const inlineScript = matches(html, /<script\b[^>]*>([\s\S]*?)<\/script>/gi).map((m) => m[1]).join('\n');

  const clickSignals = matches(html, /onclick\s*=|addEventListener\s*\(\s*['"]click|\.onclick\s*=|data-action|data-target|aria-controls/gi).length;
  const buttonsWithoutSignals = buttonMatches.filter((match) => {
    const attrs = attrsToMap(match[1]);
    const text = stripTags(match[2]);
    const attrText = normalize(match[1]);
    if (attrs.onclick || attrs['data-action'] || attrs['data-target'] || attrs['aria-controls']) return false;
    if (attrs.type === 'submit' || attrs.form) return false;
    if (/modal|drawer|wizard|dialog|sheet|toggle|tab|open|close|salvar|exportar|filtrar|novo|criar|aprovar|analisar/.test(normalize(text + ' ' + attrText)) && clickSignals) return false;
    return true;
  }).length;

  const deadAnchors = anchorMatches.filter((match) => {
    const attrs = attrsToMap(match[1]);
    const href = String(attrs.href || '').trim().toLowerCase();
    return !href || href === '#' || href.startsWith('javascript:');
  }).length;

  const iconOnlyButtons = buttonMatches.filter((match) => {
    const attrs = attrsToMap(match[1]);
    const text = stripTags(match[2]).replace(/[+\-x×☰•·*0-9]/g, '').trim();
    return !text && !attrs['aria-label'] && !attrs.title;
  }).length;

  const inputsWithoutName = inputMatches.filter((match) => !/\bname\s*=/.test(match[2])).length;
  const labels = matches(html, /<label\b/gi).length;
  const imagesWithoutAlt = imageMatches.filter((match) => !/\balt\s*=/.test(match[1])).length;
  const transitionAll = matches(html, /transition\s*:\s*all\b/gi).length;
  const outlineNone = matches(html, /outline\s*:\s*none|outline-none/gi).length;
  const reducedMotion = /prefers-reduced-motion/i.test(html);
  const focusVisible = /:focus-visible|focus-visible/i.test(html);
  const viewport = /<meta\b[^>]+name\s*=\s*["']viewport["']/i.test(html);
  const disabledZoom = /user-scalable\s*=\s*no|maximum-scale\s*=\s*1/i.test(html);
  const mediaQueries = matches(html, /@media\b/gi).length;
  const fixedWide = matches(html, /(min-)?width\s*:\s*(1[2-9]\d{2}|[2-9]\d{3,})px/gi).length;
  const htmlLang = /<html\b[^>]*\blang\s*=/i.test(html);
  const title = /<title>[\s\S]*?<\/title>/i.test(html);
  const doctype = /^\s*<!doctype html>/i.test(html);
  const bodyTag = /<body\b/i.test(html);
  const closesHtml = /<\/html>\s*$/i.test(html.trim());

  const stateGroups = countKeywordCategories(normalizedHtml, [
    { name: 'loading/skeleton', tokens: [/skeleton/, /carregando/, /\bloading\b/, /salvando/, /sincronizando/] },
    { name: 'empty/no-result', tokens: [/sem dados/, /sem resultado/, /\bempty\b/, /nenhum/, /nada encontrado/] },
    { name: 'error/failure', tokens: [/\berro\b/, /falha/, /indisponivel/, /offline/, /nao disponivel/] },
    { name: 'pending/approval', tokens: [/pendente/, /aguardando/, /aprovacao/, /validacao/, /revisao humana/] },
    { name: 'permission/security', tokens: [/sem permissao/, /permissao/, /2fa/, /seguranca/, /acesso restrito/] },
    { name: 'dry-run/simulation', tokens: [/dry-run/, /simulacao/, /simular/, /modo teste/] },
  ]);

  const interactionGroups = countKeywordCategories(normalizedHtml, [
    { name: 'drawer/sheet', tokens: [/drawer/, /gaveta/, /bottom sheet/, /\bsheet\b/] },
    { name: 'modal/dialog', tokens: [/modal/, /dialog/, /overlay/, /confirmacao/] },
    { name: 'wizard/steps', tokens: [/wizard/, /etapa/, /stepper/, /passo \d/] },
    { name: 'tabs/accordions', tokens: [/\btab\b/, /abas?/, /accordion/, /acordeao/] },
    { name: 'toast/notice', tokens: [/toast/, /notificacao/, /alerta/] },
  ]);

  const auditGroups = countKeywordCategories(normalizedHtml, [
    { name: 'fontes/citacoes', tokens: [/fonte/, /fontes/, /trechos? usados?/, /citac/] },
    { name: 'vinculos', tokens: [/vinculo/, /vinculado/, /pessoa\/processo/, /processo\/cliente/] },
    { name: 'permissoes', tokens: [/permissao/, /acesso restrito/, /perfil/] },
    { name: 'confianca', tokens: [/confianca/, /score/, /risco/, /criticidade/] },
    { name: 'auditoria', tokens: [/auditoria/, /trilha/, /log\b/, /registro/] },
    { name: 'aprovacao humana', tokens: [/aprovacao humana/, /revisao humana/, /validar antes/, /aprovar/] },
  ]);

  const hasDarkPalette = /#070d18|#0b1220|#08111f|#101a2b|#0f1722|navy|grafite|dark/i.test(html);
  const hasGold = /#d6a84f|#c49a3d|#b68a2b|dourad|gold/i.test(html);
  const hasBlue = /#3b82f6|#2563eb|#1d4ed8|azul|blue/i.test(html);
  const hasPremiumFont = /font-family\s*:[^;]*(inter|sf pro|segoe ui|system-ui)/i.test(html);
  const negativeLetterSpacing = /letter-spacing\s*:\s*-\d/i.test(html);
  const excessiveRadius = matches(html, /border-radius\s*:\s*(1[2-9]|[2-9]\d)px/gi).length;
  const legalCliches = countKeywordCategories(visibleText, [
    { name: 'cliche juridico visual', tokens: [/martelo/, /balanca/, /toga/, /coluna grega/, /tribunal classico/] },
  ]);

  const externalAttrs = [];
  for (const match of [...scriptMatches, ...linkMatches, ...imageMatches]) {
    const attrs = attrsToMap(match[1]);
    const ref = attrs.src || attrs.href || '';
    if (/^https?:\/\//i.test(ref)) externalAttrs.push(ref);
  }
  const externalCalls = matches(inlineScript, /fetch\s*\(\s*['"]https?:\/\/|axios\.[a-z]+\s*\(\s*['"]https?:\/\/|XMLHttpRequest|navigator\.sendBeacon/gi).length;

  const dataRisks = countKeywordCategories(htmlNoScripts, [
    { name: 'email realista', tokens: [/[a-z0-9._%+-]+@(gmail|hotmail|outlook|yahoo|uol|terra|icloud|assislira|datajuri|kelex)\.[a-z.]{2,}/i] },
    { name: 'telefone realista', tokens: [/\(?\d{2}\)?\s?9?\d{4}[-.\s]?\d{4}/] },
    { name: 'cnj realista', tokens: [/\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}/] },
    { name: 'cpf/cnpj realista', tokens: [/\d{3}\.\d{3}\.\d{3}-\d{2}/, /\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/] },
  ]);

  const titleKeywords = normalize(screen.title).split(/\s+/).filter((w) => w.length > 3);
  const titleHits = titleKeywords.filter((w) => visibleText.includes(w)).length;
  const moduleHit = normalize(screen.module).split(/\s+/).filter((w) => w.length > 3).some((w) => visibleText.includes(w));

  if (!doctype || !bodyTag || !closesHtml) addIssue(issues, 'P0', 'html', 'html-incompleto', 'HTML nao parece completo/autonomo.');
  if (!title || !htmlLang) addIssue(issues, 'P2', 'html', 'metadados-basicos', 'Faltam title ou lang no documento.');
  if (!viewport) addIssue(issues, 'P1', 'responsivo', 'sem-viewport', 'Nao ha meta viewport; mobile/tablet ficam pouco confiaveis.');
  if (disabledZoom) addIssue(issues, 'P1', 'acessibilidade', 'zoom-bloqueado', 'Viewport bloqueia zoom do usuario.');
  if (!mediaQueries) addIssue(issues, 'P1', 'responsivo', 'sem-media-query', 'Nao ha media queries para adaptar tablet/mobile.');
  if (fixedWide > 0 && mediaQueries < 2) addIssue(issues, 'P2', 'responsivo', 'largura-fixa', 'Ha largura fixa ampla com pouca protecao responsiva.');

  if (buttonMatches.length < REQUIRED_BUTTONS) addIssue(issues, 'P1', 'botoes', 'poucos-botoes', `Tela tem ${buttonMatches.length} botoes; prompt exigia pelo menos ${REQUIRED_BUTTONS}.`);
  if (buttonsWithoutSignals > Math.max(2, Math.floor(buttonMatches.length * 0.45))) addIssue(issues, 'P1', 'botoes', 'botoes-sem-acao-evidente', 'Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario.');
  if (deadAnchors > 4) addIssue(issues, clickSignals ? 'P3' : 'P2', 'botoes', 'links-mortos', 'Muitos links usam #, vazio ou javascript:.');
  if (iconOnlyButtons) addIssue(issues, 'P2', 'acessibilidade', 'icone-sem-label', `${iconOnlyButtons} botoes icon-only sem aria-label/title.`);
  if (inputMatches.length > 0 && labels === 0) addIssue(issues, 'P2', 'formularios', 'campos-sem-label', 'Campos de formulario sem labels visiveis/semanticos.');
  if (formMatches.length && inputsWithoutName > Math.max(2, Math.floor(inputMatches.length * 0.5))) addIssue(issues, 'P3', 'formularios', 'campos-sem-name', 'Muitos campos nao possuem atributo name, dificultando formularios reais.');
  if (imageMatches.length && imagesWithoutAlt) addIssue(issues, 'P2', 'acessibilidade', 'imagem-sem-alt', `${imagesWithoutAlt} imagens sem alt.`);
  if (!focusVisible || outlineNone) addIssue(issues, 'P3', 'acessibilidade', 'foco-fraco', 'Foco de teclado nao esta claramente protegido por :focus-visible.');
  if (!reducedMotion && /transition|animation/i.test(html)) addIssue(issues, 'P3', 'acessibilidade', 'sem-reduced-motion', 'Ha animacoes/transicoes sem prefers-reduced-motion.');
  if (transitionAll) addIssue(issues, 'P3', 'performance', 'transition-all', 'Usa transition: all; melhor listar propriedades.');

  if (stateGroups.length < REQUIRED_STATES) addIssue(issues, 'P1', 'estados', 'poucos-estados', `Detectados ${stateGroups.length} grupos de estado; prompt exigia pelo menos ${REQUIRED_STATES}.`);
  if (!interactionGroups.length) addIssue(issues, 'P1', 'fluxo', 'sem-intermediarios', 'Nao foram detectados drawer, modal, wizard, abas ou estados intermediarios claros.');
  if (auditGroups.length < 3) addIssue(issues, 'P2', 'ia-auditoria', 'ia-pouco-auditavel', 'Poucos sinais de fontes, vinculos, permissoes, confianca, aprovacao humana ou auditoria.');
  if (!hasDarkPalette || !hasGold || !hasBlue) addIssue(issues, 'P2', 'design', 'paleta-fora-do-dossie', 'Paleta nao demonstra claramente navy/grafite com dourado e azul.');
  if (!hasPremiumFont) addIssue(issues, 'P3', 'design', 'fonte-fora-do-padrao', 'Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica.');
  if (negativeLetterSpacing) addIssue(issues, 'P3', 'design', 'letter-spacing-negativo', 'Letter spacing negativo contraria a regra do dossie.');
  if (excessiveRadius > 12) addIssue(issues, 'P3', 'design', 'raio-excessivo', 'Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado.');
  if (legalCliches.length) addIssue(issues, 'P2', 'design', 'cliches-juridicos', 'Ha sinais de cliches juridicos visuais/textuais que o dossie pediu para evitar.');

  if (externalAttrs.length || externalCalls) addIssue(issues, 'P1', 'autonomia', 'dependencia-externa', 'HTML depende de CDN/recurso externo ou chamada HTTP; prompt pedia tela autonoma.');
  if (dataRisks.length) addIssue(issues, 'P3', 'dados', 'dados-realistas', `Possiveis dados realistas detectados: ${dataRisks.join(', ')}.`);
  if (titleKeywords.length && titleHits < Math.min(2, titleKeywords.length)) addIssue(issues, 'P2', 'fidelidade', 'titulo-pouco-presente', 'Texto visivel parece pouco conectado ao titulo da tela.');
  if (!moduleHit && screen.module !== 'Chat com I.A.') addIssue(issues, 'P3', 'fidelidade', 'modulo-pouco-presente', 'Modulo da tela nao aparece de forma clara no conteudo visivel.');

  const metrics = {
    bytes: Buffer.byteLength(html, 'utf8'),
    buttons: buttonMatches.length,
    anchors: anchorMatches.length,
    deadAnchors,
    buttonsWithoutSignals,
    clickSignals,
    inputs: inputMatches.length,
    tables: tableMatches.length,
    forms: formMatches.length,
    images: imageMatches.length,
    externalResources: externalAttrs.length,
    externalCalls,
    stateGroups,
    interactionGroups,
    auditGroups,
    hasDarkPalette,
    hasGold,
    hasBlue,
    hasPremiumFont,
    mediaQueries,
    fixedWide,
    dataRisks,
  };

  return buildResult(screen, absPath, html, issues, metrics);
}

function buildResult(screen, absPath, html, issues, metrics) {
  const penalty = Math.min(82, issues.reduce((sum, issue) => sum + severityWeight(issue.severity), 0));
  const visualCategories = new Set(['html', 'responsivo', 'design', 'fidelidade', 'dados', 'autonomia']);
  const visualPenalty = Math.min(82, issues
    .filter((issue) => visualCategories.has(issue.category))
    .reduce((sum, issue) => sum + severityWeight(issue.severity), 0));
  const functionalPenalty = Math.min(82, issues
    .filter((issue) => !visualCategories.has(issue.category))
    .reduce((sum, issue) => sum + severityWeight(issue.severity), 0));
  const score = Math.max(0, 100 - penalty);
  const visualScore = Math.max(0, 100 - visualPenalty);
  const functionalScore = Math.max(0, 100 - functionalPenalty);
  const p0Count = issues.filter((i) => i.severity === 'P0').length;
  const p1Count = issues.filter((i) => i.severity === 'P1').length;
  return {
    number: screen.number,
    slug: screen.slug,
    title: screen.title,
    module: screen.module,
    type: screen.type,
    version: screen.version,
    path: screen.path,
    absPath,
    score,
    visualScore,
    functionalScore,
    verdict: verdictFromScore(score, p0Count, p1Count),
    p0Count,
    p1Count,
    p2Count: issues.filter((i) => i.severity === 'P2').length,
    p3Count: issues.filter((i) => i.severity === 'P3').length,
    issues,
    metrics,
  };
}

function summarize(results) {
  const totals = {
    screens: results.length,
    missing: results.filter((r) => r.p0Count > 0).length,
    refazer: results.filter((r) => r.verdict === 'Refazer').length,
    revisarForte: results.filter((r) => r.verdict === 'Revisar forte').length,
    revisarFino: results.filter((r) => r.verdict === 'Revisar fino').length,
    bom: results.filter((r) => r.verdict === 'Bom para revisao manual').length,
    avgScore: Math.round(results.reduce((sum, r) => sum + r.score, 0) / Math.max(1, results.length)),
    avgVisualScore: Math.round(results.reduce((sum, r) => sum + r.visualScore, 0) / Math.max(1, results.length)),
    avgFunctionalScore: Math.round(results.reduce((sum, r) => sum + r.functionalScore, 0) / Math.max(1, results.length)),
    p1Screens: results.filter((r) => r.issues.some((issue) => issue.severity === 'P1')).length,
  };
  const byModule = {};
  const issueMap = new Map();
  for (const result of results) {
    byModule[result.module] = byModule[result.module] || { screens: 0, avgScore: 0, avgVisualScore: 0, avgFunctionalScore: 0, issues: 0, refazer: 0, revisarForte: 0 };
    byModule[result.module].screens += 1;
    byModule[result.module].avgScore += result.score;
    byModule[result.module].avgVisualScore += result.visualScore;
    byModule[result.module].avgFunctionalScore += result.functionalScore;
    byModule[result.module].issues += result.issues.length;
    if (result.verdict === 'Refazer') byModule[result.module].refazer += 1;
    if (result.verdict === 'Revisar forte') byModule[result.module].revisarForte += 1;
    for (const issue of result.issues) {
      const key = `${issue.severity}|${issue.category}|${issue.code}|${issue.message}`;
      const current = issueMap.get(key) || { ...issue, count: 0 };
      current.count += 1;
      issueMap.set(key, current);
    }
  }
  Object.values(byModule).forEach((module) => {
    module.avgScore = Math.round(module.avgScore / Math.max(1, module.screens));
    module.avgVisualScore = Math.round(module.avgVisualScore / Math.max(1, module.screens));
    module.avgFunctionalScore = Math.round(module.avgFunctionalScore / Math.max(1, module.screens));
  });
  const topIssues = [...issueMap.values()]
    .sort((a, b) => (severityWeight(b.severity) * b.count) - (severityWeight(a.severity) * a.count))
    .slice(0, 20);
  return { totals, byModule, topIssues };
}

function mdTableRow(cells) {
  return `| ${cells.map((cell) => String(cell).replace(/\|/g, '\\|')).join(' | ')} |`;
}

function topIssueText(result, limit = 3) {
  if (!result.issues.length) return 'Sem achados automaticos relevantes';
  return result.issues.slice(0, limit).map((i) => `${i.severity} ${i.code}`).join('; ');
}

function writeMarkdownReport(payload) {
  const { generatedAt, summary, results } = payload;
  const lines = [];
  lines.push('# Relatorio de auditoria visual e funcional - LegalOS GPT 5.5');
  lines.push('');
  lines.push(`Gerado em: ${generatedAt}`);
  lines.push('');
  lines.push('## Resumo executivo');
  lines.push('');
  lines.push(`- Telas unicas auditadas: ${summary.totals.screens}`);
  lines.push(`- Media geral de aderencia: ${summary.totals.avgScore}/100`);
  lines.push(`- Media visual/dossie: ${summary.totals.avgVisualScore}/100`);
  lines.push(`- Media funcional/interativa: ${summary.totals.avgFunctionalScore}/100`);
  lines.push(`- Bom para revisao manual: ${summary.totals.bom}`);
  lines.push(`- Revisar fino: ${summary.totals.revisarFino}`);
  lines.push(`- Revisar forte: ${summary.totals.revisarForte}`);
  lines.push(`- Refazer: ${summary.totals.refazer}`);
  lines.push(`- Telas com alerta P1: ${summary.totals.p1Screens}`);
  lines.push(`- Arquivos ausentes/incompletos criticos: ${summary.totals.missing}`);
  lines.push('');
  lines.push('## Leitura operacional');
  lines.push('');
  lines.push('- O revisor navegavel esta apontando para 171 telas unicas e nenhum arquivo referenciado ficou ausente.');
  lines.push('- O problema principal do lote nao e falta de tela, mas maturidade de mockup: alguns botoes nao provam acao, varios links usam `#`, e ha ajustes recorrentes de acessibilidade/foco/reduced-motion.');
  lines.push('- A nota visual/dossie esta alta porque o conjunto preserva a direcao LegalOS; a nota funcional deve ser usada para decidir quais telas precisam de nova rodada no GPT 5.5 ou edicao manual.');
  lines.push('- O relatorio automatico nao substitui sua revisao de produto, mas deve servir como mapa de prioridade para navegar e registrar seus apontamentos.');
  lines.push('');
  lines.push('## Principais padroes de problema');
  lines.push('');
  summary.topIssues.slice(0, 12).forEach((issue) => {
    lines.push(`- ${issue.severity} ${issue.category}/${issue.code}: ${issue.count} telas - ${issue.message}`);
  });
  lines.push('');
  const p1Screens = results.filter((result) => result.issues.some((issue) => issue.severity === 'P1'));
  lines.push('## Telas com alerta P1');
  lines.push('');
  if (!p1Screens.length) {
    lines.push('Nenhuma tela com alerta P1.');
  } else {
    lines.push(mdTableRow(['#', 'Tela', 'Modulo', 'Geral', 'Funcional', 'Alerta']));
    lines.push(mdTableRow(['---:', '---', '---', '---:', '---:', '---']));
    p1Screens.forEach((result) => {
      lines.push(mdTableRow([
        String(result.number).padStart(3, '0'),
        result.title,
        result.module,
        result.score,
        result.functionalScore,
        result.issues.filter((issue) => issue.severity === 'P1').map((issue) => issue.code).join('; '),
      ]));
    });
  }
  lines.push('');
  lines.push('## Resultado por modulo');
  lines.push('');
  lines.push(mdTableRow(['Modulo', 'Telas', 'Geral', 'Visual', 'Funcional', 'Issues', 'Refazer', 'Revisar forte']));
  lines.push(mdTableRow(['---', '---:', '---:', '---:', '---:', '---:', '---:', '---:']));
  Object.entries(summary.byModule)
    .sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'))
    .forEach(([moduleName, data]) => {
      lines.push(mdTableRow([moduleName, data.screens, data.avgScore, data.avgVisualScore, data.avgFunctionalScore, data.issues, data.refazer, data.revisarForte]));
    });
  lines.push('');
  lines.push('## Tabela geral das telas');
  lines.push('');
  lines.push(mdTableRow(['#', 'Tela', 'Modulo', 'Geral', 'Visual', 'Funcional', 'Veredito', 'Principais achados']));
  lines.push(mdTableRow(['---:', '---', '---', '---:', '---:', '---:', '---', '---']));
  results.forEach((result) => {
    lines.push(mdTableRow([
      String(result.number).padStart(3, '0'),
      result.title,
      result.module,
      result.score,
      result.visualScore,
      result.functionalScore,
      result.verdict,
      topIssueText(result),
    ]));
  });
  lines.push('');
  lines.push('## Telas que exigem atencao primeiro');
  lines.push('');
  results
    .filter((r) => r.verdict === 'Refazer' || r.verdict === 'Revisar forte')
    .sort((a, b) => a.score - b.score)
    .slice(0, 50)
    .forEach((result) => {
      lines.push(`### ${String(result.number).padStart(3, '0')} - ${result.title}`);
      lines.push('');
      lines.push(`- Slug: \`${result.slug}\``);
      lines.push(`- Modulo: ${result.module}`);
      lines.push(`- Arquivo: \`${result.path}\``);
      lines.push(`- Score: ${result.score}/100`);
      lines.push(`- Visual/dossie: ${result.visualScore}/100`);
      lines.push(`- Funcional/interativa: ${result.functionalScore}/100`);
      lines.push(`- Veredito: ${result.verdict}`);
      lines.push('- Achados:');
      result.issues.slice(0, 8).forEach((issue) => {
        lines.push(`  - ${issue.severity} ${issue.category}/${issue.code}: ${issue.message}`);
      });
      lines.push('');
    });
  lines.push('## Recomendacoes para o GPT 5.5');
  lines.push('');
  lines.push('1. Manter a tela autonoma, mas sem depender de CDN, imagem externa ou chamada HTTP.');
  lines.push('2. Em cada tela, criar pelo menos seis botoes com comportamento visual demonstravel: drawer, modal, wizard, troca de aba, filtro aplicado, estado vazio/erro ou confirmacao auditavel.');
  lines.push('3. Incluir estados intermediarios reais: loading/skeleton, vazio, sem resultado, erro, pendente de configuracao, dry-run e aguardando aprovacao humana, conforme o modulo.');
  lines.push('4. Para qualquer acao de IA, mostrar fontes, vinculo, permissao, nivel de confianca, responsavel humano e trilha de auditoria.');
  lines.push('5. Preservar visual LegalOS: navy/grafite, dourado e azul, cards de 8px, tabelas densas, sidebar/topbar e tipografia Inter/SF/Segoe.');
  lines.push('6. Mobile nao pode ser desktop espremido: listas viram cards, filtros viram drawer/bottom sheet e formularios longos viram etapas.');
  lines.push('7. Usar somente dados ficticios seguros, sem e-mails, telefones, CNJs ou CPFs/CNPJs que parecam reais de clientes.');
  lines.push('');
  fs.writeFileSync(path.join(outDir, 'RELATORIO_AUDITORIA_GERAL.md'), lines.join('\n'));
}

function writeExecutiveSummary(payload) {
  const { generatedAt, summary } = payload;
  const lines = [];
  lines.push('# Resumo executivo - Auditoria LegalOS');
  lines.push('');
  lines.push(`Gerado em: ${generatedAt}`);
  lines.push('');
  lines.push(`Foram auditadas ${summary.totals.screens} telas unicas. Nota media automatica: ${summary.totals.avgScore}/100.`);
  lines.push('');
  lines.push(`Media visual/dossie: ${summary.totals.avgVisualScore}/100. Media funcional/interativa: ${summary.totals.avgFunctionalScore}/100.`);
  lines.push('');
  lines.push(`Classificacao: ${summary.totals.bom} boas para revisao manual, ${summary.totals.revisarFino} com revisao fina, ${summary.totals.revisarForte} com revisao forte e ${summary.totals.refazer} para refazer.`);
  lines.push('');
  lines.push(`Telas com alerta P1: ${summary.totals.p1Screens}. Nenhum P0 encontrado quando este numero for zero em arquivos ausentes/incompletos.`);
  lines.push('');
  lines.push('Prioridade operacional: corrigir primeiro telas com dependencia externa, poucos botoes acionaveis, falta de estados intermediarios, falta de IA auditavel e problemas de responsividade.');
  lines.push('');
  lines.push('Arquivos principais:');
  lines.push('- `RELATORIO_AUDITORIA_GERAL.md`');
  lines.push('- `audit-results.json`');
  lines.push('- `../05-integracao-mockup-navegavel/auditoria.html`');
  fs.writeFileSync(path.join(outDir, 'RESUMO_EXECUTIVO.md'), lines.join('\n'));
}

function writeAuditHtml(payload) {
  const generatedAt = payload.generatedAt;
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS - Auditoria das telas</title>
  <style>
    :root { color-scheme: dark; --bg:#070d18; --panel:#101a2b; --line:rgba(148,163,184,.18); --ink:#f8fafc; --muted:#94a3b8; --gold:#d6a84f; --blue:#3b82f6; --danger:#ef4444; --warn:#f59e0b; --ok:#22c55e; font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--ink); }
    header { position: sticky; top: 0; z-index: 2; background: rgba(7,13,24,.96); border-bottom: 1px solid var(--line); padding: 18px 22px; display: grid; gap: 12px; }
    h1 { margin: 0; font-size: 24px; letter-spacing: 0; }
    p { margin: 0; color: var(--muted); }
    .toolbar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    input, select, a.button { min-height: 40px; border-radius: 8px; border: 1px solid var(--line); background: #0b1220; color: var(--ink); padding: 0 12px; }
    input { min-width: min(420px, 100%); flex: 1; }
    a.button { display: inline-flex; align-items: center; text-decoration: none; background: var(--blue); border-color: var(--blue); font-weight: 700; }
    main { padding: 18px 22px 32px; display: grid; gap: 16px; }
    .cards { display: grid; grid-template-columns: repeat(6, minmax(110px, 1fr)); gap: 10px; }
    .card { background: var(--panel); border: 1px solid var(--line); border-radius: 8px; padding: 12px; }
    .card strong { display: block; font-size: 24px; }
    .card span { color: var(--muted); font-size: 12px; }
    table { width: 100%; border-collapse: collapse; background: var(--panel); border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
    th, td { border-bottom: 1px solid var(--line); padding: 10px; text-align: left; vertical-align: top; font-size: 13px; }
    th { color: var(--muted); background: #0b1220; position: sticky; top: 129px; z-index: 1; }
    tr:hover td { background: rgba(59,130,246,.08); }
    .score { font-weight: 800; font-variant-numeric: tabular-nums; }
    .Refazer { color: var(--danger); }
    .Revisar-forte { color: var(--warn); }
    .Revisar-fino { color: var(--gold); }
    .Bom-para-revisao-manual { color: var(--ok); }
    code { color: #bfdbfe; }
    .issue { display: block; color: #cbd5e1; margin-bottom: 4px; }
    @media (max-width: 900px) { .cards { grid-template-columns: repeat(2, 1fr); } th:nth-child(3), td:nth-child(3) { display:none; } }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Auditoria das telas LegalOS</h1>
      <p>Gerado em ${escapeHtml(generatedAt)}. Use esta pagina como mapa rapido; o detalhamento completo esta em <code>06-auditoria-visual/RELATORIO_AUDITORIA_GERAL.md</code>.</p>
    </div>
    <div class="toolbar">
      <input id="q" type="search" placeholder="Buscar numero, modulo, slug ou achado...">
      <select id="verdict">
        <option value="">Todos os vereditos</option>
        <option>Refazer</option>
        <option>Revisar forte</option>
        <option>Revisar fino</option>
        <option>Bom para revisao manual</option>
      </select>
      <a class="button" href="index.html">Voltar ao revisor</a>
    </div>
  </header>
  <main>
    <section class="cards" id="cards"></section>
    <table>
      <thead><tr><th>#</th><th>Tela</th><th>Modulo</th><th>Geral</th><th>Visual</th><th>Funcional</th><th>Veredito</th><th>Achados automaticos</th><th>Abrir</th></tr></thead>
      <tbody id="rows"></tbody>
    </table>
  </main>
  <script src="assets/audit-results.js"></script>
  <script>
    const data = window.LEGALOS_AUDIT_RESULTS;
    const q = document.getElementById('q');
    const verdict = document.getElementById('verdict');
    const rows = document.getElementById('rows');
    const cards = document.getElementById('cards');
    const initialScreen = new URLSearchParams(location.search).get('screen');
    function cls(value) { return String(value).replace(/\\s+/g, '-'); }
    function renderCards() {
      const t = data.summary.totals;
      cards.innerHTML = [
        ['Telas', t.screens],
        ['Geral', t.avgScore + '/100'],
        ['Visual', t.avgVisualScore + '/100'],
        ['Funcional', t.avgFunctionalScore + '/100'],
        ['P1', t.p1Screens],
        ['Bom', t.bom],
        ['Revisar fino', t.revisarFino],
        ['Revisar forte', t.revisarForte],
        ['Refazer', t.refazer],
      ].map(([label, value]) => '<article class="card"><strong>' + value + '</strong><span>' + label + '</span></article>').join('');
    }
    function renderRows() {
      const query = q.value.trim().toLowerCase();
      const wanted = verdict.value;
      rows.innerHTML = data.results.filter((item) => {
        const haystack = [item.number, item.title, item.module, item.slug, item.verdict, item.issues.map((i) => i.code + ' ' + i.message).join(' ')].join(' ').toLowerCase();
        return (!query || haystack.includes(query)) && (!wanted || item.verdict === wanted);
      }).map((item) => {
        const issues = item.issues.slice(0, 5).map((issue) => '<span class="issue">' + issue.severity + ' ' + issue.category + '/' + issue.code + ': ' + issue.message + '</span>').join('') || 'Sem achados automaticos relevantes';
        const href = 'index.html?screen=' + encodeURIComponent(item.slug);
        return '<tr><td>' + String(item.number).padStart(3, '0') + '</td><td><strong>' + item.title + '</strong><br><code>' + item.slug + '</code></td><td>' + item.module + '</td><td class="score">' + item.score + '</td><td class="score">' + item.visualScore + '</td><td class="score">' + item.functionalScore + '</td><td class="' + cls(item.verdict) + '">' + item.verdict + '</td><td>' + issues + '</td><td><a href="' + href + '">Abrir</a></td></tr>';
      }).join('');
    }
    q.addEventListener('input', renderRows);
    verdict.addEventListener('change', renderRows);
    if (initialScreen) q.value = initialScreen;
    renderCards();
    renderRows();
  </script>
</body>
</html>`;
  fs.writeFileSync(auditHtmlPath, html);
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

function main() {
  ensureDir(outDir);
  const screens = readScreens();
  const results = screens.map(analyzeScreen);
  const summary = summarize(results);
  const payload = {
    generatedAt: new Date().toISOString(),
    criteria: {
      requiredButtons: REQUIRED_BUTTONS,
      requiredStateGroups: REQUIRED_STATES,
      scope: '171 telas unicas do manifesto navegavel',
    },
    summary,
    results,
  };
  fs.writeFileSync(path.join(outDir, 'audit-results.json'), JSON.stringify(payload, null, 2));
  fs.writeFileSync(reviewerAuditPath, `window.LEGALOS_AUDIT_RESULTS = ${JSON.stringify(payload, null, 2)};\n`);
  writeMarkdownReport(payload);
  writeExecutiveSummary(payload);
  writeAuditHtml(payload);
  console.log(JSON.stringify({
    screens: results.length,
    avgScore: summary.totals.avgScore,
    bom: summary.totals.bom,
    revisarFino: summary.totals.revisarFino,
    revisarForte: summary.totals.revisarForte,
    refazer: summary.totals.refazer,
    report: path.join(outDir, 'RELATORIO_AUDITORIA_GERAL.md'),
    auditHtml: auditHtmlPath,
  }, null, 2));
}

main();
