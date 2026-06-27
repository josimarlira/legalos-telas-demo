const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "../../..");
const workspaceRoot = path.resolve(__dirname, "..");
const downloadsDir = path.join(repoRoot, "work/arquivos md gerados pelo gpt mockup");
const catalogPath = path.join(
  repoRoot,
  "work/legalos-mockup-final-2026-06-19/prompts/catalogo-prompts-171.json"
);

const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const screens = catalog.screens || [];
const bySlug = new Map(screens.map((screen, index) => [screen.slug, { screen, index }]));

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function walk(dir, predicate, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, predicate, out);
    if (entry.isFile() && predicate(full)) out.push(full);
  }
  return out;
}

function escapeMd(text) {
  return String(text || "")
    .replaceAll("|", "\\|")
    .replace(/\r?\n/g, " ")
    .trim();
}

function rel(file) {
  return path.relative(workspaceRoot, file).replaceAll(path.sep, "/");
}

function link(label, target) {
  return `[${label}](${target.replaceAll(" ", "%20")})`;
}

function promptFileName(screen, index) {
  return `${String(index + 1).padStart(3, "0")}-${screen.slug}-premium.md`;
}

function versionNumber(version) {
  const match = String(version).match(/v(\d+)/i);
  return match ? Number(match[1]) : 0;
}

function formatVersion(num) {
  return `v${String(num).padStart(2, "0")}`;
}

function slugFromDownloadedFile(file) {
  let base = path.basename(file, ".md");
  base = base.replace(/\(\d+\)$/g, "");
  base = base.replace(/_v\d+$/i, "");
  base = base.replace(/v\d+$/i, "");
  return base;
}

function parseGeneratedFile(file, ext) {
  const base = path.basename(file, ext);
  const match = base.match(/^(.*)_v(\d+)$/i);
  if (!match) return null;
  return {
    slug: match[1],
    version: `v${match[2].padStart(2, "0")}`,
  };
}

function extractHtml(markdown) {
  const block = markdown.match(/```html\s*([\s\S]*?)```/i);
  const candidate = block ? block[1] : markdown;
  const start = candidate.search(/<!doctype html>/i);
  const endToken = "</html>";
  const end = candidate.toLowerCase().lastIndexOf(endToken);
  if (start < 0 || end < 0) {
    return { html: "", ok: false, reason: "sem <!doctype html> ou </html>" };
  }
  const html = candidate.slice(start, end + endToken.length).trim() + "\n";
  return { html, ok: /<!doctype html>/i.test(html) && /<\/html>\s*$/i.test(html), reason: "" };
}

function listGeneratedVersions(root, ext) {
  const result = new Map();
  for (const file of walk(root, (item) => item.endsWith(ext))) {
    const parsed = parseGeneratedFile(file, ext);
    if (!parsed) continue;
    if (!result.has(parsed.slug)) result.set(parsed.slug, []);
    result.get(parsed.slug).push({ version: parsed.version, file });
  }
  for (const list of result.values()) {
    list.sort((a, b) => versionNumber(a.version) - versionNumber(b.version));
  }
  return result;
}

function contentAlreadyImported(slug, content) {
  const module = bySlug.get(slug)?.screen.module;
  if (!module) return null;
  const rawDir = path.join(workspaceRoot, "01-respostas-brutas-gpt55", module);
  for (const file of walk(rawDir, (item) => item.endsWith(".md"))) {
    const parsed = parseGeneratedFile(file, ".md");
    if (!parsed || parsed.slug !== slug) continue;
    if (fs.readFileSync(file, "utf8") === content) return parsed.version;
  }
  return null;
}

function nextVersionForSlug(slug) {
  const module = bySlug.get(slug)?.screen.module;
  if (!module) return "v01";
  const files = [
    ...walk(path.join(workspaceRoot, "01-respostas-brutas-gpt55", module), (item) => item.endsWith(".md")),
    ...walk(path.join(workspaceRoot, "02-html-gerado", module), (item) => item.endsWith(".html")),
  ];
  const nums = files
    .map((file) => parseGeneratedFile(file, path.extname(file)))
    .filter((parsed) => parsed && parsed.slug === slug)
    .map((parsed) => versionNumber(parsed.version));
  const next = nums.length ? Math.max(...nums) + 1 : 1;
  return formatVersion(next);
}

function scanDownloadedMarkdown() {
  return walk(downloadsDir, (item) => item.toLowerCase().endsWith(".md"))
    .sort((a, b) => a.localeCompare(b, "pt-BR"))
    .map((file) => {
      const content = fs.readFileSync(file, "utf8");
      const slug = slugFromDownloadedFile(file);
      const stat = fs.statSync(file);
      const html = extractHtml(content);
      const title = (html.html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]
        ?.replace(/\s+/g, " ")
        .trim();
      return {
        file,
        sourceName: path.basename(file),
        slug,
        known: bySlug.has(slug),
        bytes: stat.size,
        mtime: stat.mtime,
        html,
        title: title || "",
        content,
      };
    });
}

function importDownloads(downloads) {
  const imports = [];
  for (const item of downloads) {
    if (!item.known) {
      imports.push({ ...item, imported: false, reason: "slug nao encontrado no catalogo" });
      continue;
    }
    const { screen } = bySlug.get(item.slug);
    const existingVersion = contentAlreadyImported(item.slug, item.content);
    const version = existingVersion || nextVersionForSlug(item.slug);
    const rawDir = path.join(workspaceRoot, "01-respostas-brutas-gpt55", screen.module);
    const htmlDir = path.join(workspaceRoot, "02-html-gerado", screen.module);
    ensureDir(rawDir);
    ensureDir(htmlDir);

    const rawTarget = path.join(rawDir, `${item.slug}_${version}.md`);
    const htmlTarget = path.join(htmlDir, `${item.slug}_${version}.html`);

    if (!existingVersion && !fs.existsSync(rawTarget)) {
      fs.writeFileSync(rawTarget, item.content, "utf8");
    }

    let htmlWritten = false;
    if (item.html.ok && !fs.existsSync(htmlTarget)) {
      fs.writeFileSync(htmlTarget, item.html.html, "utf8");
      htmlWritten = true;
    }

    imports.push({
      ...item,
      imported: !existingVersion,
      version,
      rawTarget,
      htmlTarget: item.html.ok ? htmlTarget : "",
      htmlWritten,
      reason: existingVersion ? "conteudo ja importado" : item.html.ok ? "importado e HTML extraido" : item.html.reason,
    });
  }
  return imports;
}

function versionSummary(map, slug) {
  return (map.get(slug) || []).map((item) => item.version).join(", ");
}

function downloadedSummary(downloads, slug) {
  const items = downloads.filter((item) => item.slug === slug);
  if (!items.length) return "";
  return items.map((item) => item.sourceName).join("; ");
}

function statusFor(screen, rawVersions, htmlVersions, approvedExists, downloads) {
  const slug = screen.slug;
  const raw = rawVersions.get(slug) || [];
  const html = htmlVersions.get(slug) || [];
  const downloaded = downloads.filter((item) => item.slug === slug);
  if (approvedExists) return { action: "PULAR", status: "Aprovada", note: "HTML aprovado existente." };
  if (html.length && downloaded.length) {
    const duplicate = downloaded.length > 1 ? ` Downloads duplicados: ${downloaded.length}.` : "";
    return { action: "PULAR", status: "Gerada", note: `MD baixado e HTML extraido.${duplicate}` };
  }
  if (html.length) return { action: "PULAR", status: "Gerada", note: raw.length ? "HTML gerado anteriormente." : "HTML anterior sem resposta bruta localizada." };
  if (raw.length) return { action: "PULAR", status: "Gerada", note: "Resposta bruta existente; HTML ainda precisa ser extraido/revisado." };
  return { action: "GERAR", status: "Pendente", note: "" };
}

function generateIndex(downloads, rawVersions, htmlVersions, approvedSet) {
  const rows = screens.map((screen, index) => {
    const promptTarget = `${screen.module}/${promptFileName(screen, index)}`;
    const approvedExists = approvedSet.has(screen.slug);
    const status = statusFor(screen, rawVersions, htmlVersions, approvedExists, downloads);
    const raw = versionSummary(rawVersions, screen.slug) || "-";
    const html = versionSummary(htmlVersions, screen.slug) || "-";
    const downloaded = downloadedSummary(downloads, screen.slug);
    const note = [status.note, downloaded ? `Baixados: ${downloaded}` : ""].filter(Boolean).join(" ");
    return `| ${String(index + 1).padStart(3, "0")} | ${status.action} | \`${screen.slug}\` | ${screen.moduleLabel} | ${screen.title} | ${screen.type} | ${link("prompt premium", promptTarget)} | ${status.status} | ${raw} | ${html} | ${escapeMd(note)} |`;
  });

  const htmlCount = screens.filter((screen) => (htmlVersions.get(screen.slug) || []).length > 0).length;
  const rawCount = screens.filter((screen) => (rawVersions.get(screen.slug) || []).length > 0).length;
  const downloadedUnique = new Set(downloads.filter((item) => item.known).map((item) => item.slug)).size;
  const pendingCount = screens.length - htmlCount;

  return `# Indice geral - prompts premium GPT 5.5

Atualizado em: ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}

Total de telas no catalogo: ${screens.length}
Telas com HTML gerado: ${htmlCount}
Telas com resposta bruta MD: ${rawCount}
Telas detectadas na pasta de downloads: ${downloadedUnique}
Telas ainda pendentes de geracao HTML: ${pendingCount}

Use a coluna **Acao** para nao se perder no lote:

- **GERAR**: ainda precisa colar o prompt no GPT 5.5.
- **PULAR**: ja existe MD baixado, HTML gerado, ou tela anterior salva.

Pasta monitorada para downloads: \`<LOCAL_SOURCE_REPO>/work/arquivos md gerados pelo gpt mockup\`

| # | Acao | Slug | Modulo | Tela | Tipo | Arquivo | Status | MD | HTML | Observacoes |
|---|---|---|---|---|---|---|---|---|---|---|
${rows.join("\n")}
`;
}

function generateStatus(downloads, rawVersions, htmlVersions, approvedSet) {
  const rows = screens.map((screen, index) => {
    const promptTarget = `00-prompts-premium/${screen.module}/${promptFileName(screen, index)}`;
    const raw = (rawVersions.get(screen.slug) || []).at(-1);
    const html = (htmlVersions.get(screen.slug) || []).at(-1);
    const approvedTarget = `04-telas-aprovadas/${screen.module}/${screen.slug}.html`;
    const status = statusFor(screen, rawVersions, htmlVersions, approvedSet.has(screen.slug), downloads);
    const version = html?.version || raw?.version || "v01";
    const note = [
      status.note,
      downloadedSummary(downloads, screen.slug) ? `Downloads detectados: ${downloadedSummary(downloads, screen.slug)}` : "",
      (htmlVersions.get(screen.slug) || []).length > 1 ? `Versoes HTML: ${versionSummary(htmlVersions, screen.slug)}.` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return `| \`${screen.slug}\` | ${screen.moduleLabel} | ${status.status} | ${version} | [prompt premium](${promptTarget.replaceAll(" ", "%20")}) | ${raw ? rel(raw.file) : `01-respostas-brutas-gpt55/${screen.module}/${screen.slug}_${version}.md`} | ${html ? rel(html.file) : `02-html-gerado/${screen.module}/${screen.slug}_${version}.html`} | ${approvedTarget} | ${escapeMd(note)} |`;
  });

  return `# Status das telas individuais GPT 5.5

Atualizado em: ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}  
Total de telas: ${screens.length}

Status permitidos: \`Pendente\`, \`Gerada\`, \`Revisar\`, \`Revisada\`, \`Aprovada\`, \`Integrada\`, \`Refazer\`.

| Slug | Modulo | Status | Versao | Prompt | Resposta bruta | HTML gerado | HTML aprovado | Observacoes |
|---|---|---|---|---|---|---|---|---|
${rows.join("\n")}
`;
}

function generateDownloadReport(downloads, imports) {
  const grouped = new Map();
  for (const item of downloads) {
    if (!grouped.has(item.slug)) grouped.set(item.slug, []);
    grouped.get(item.slug).push(item);
  }

  const rows = imports.map((item) => {
    const catalog = bySlug.get(item.slug);
    const number = catalog ? String(catalog.index + 1).padStart(3, "0") : "-";
    const title = catalog ? catalog.screen.title : "-";
    const module = catalog ? catalog.screen.moduleLabel : "-";
    return `| ${number} | \`${item.slug}\` | ${module} | ${escapeMd(title)} | ${escapeMd(item.sourceName)} | ${item.bytes} | ${item.html.ok ? "sim" : "nao"} | ${item.version || "-"} | ${item.rawTarget ? rel(item.rawTarget) : "-"} | ${item.htmlTarget ? rel(item.htmlTarget) : "-"} | ${escapeMd(item.reason)} |`;
  });

  const duplicateRows = [...grouped.entries()]
    .filter(([, items]) => items.length > 1)
    .map(([slug, items]) => `| \`${slug}\` | ${items.length} | ${items.map((item) => escapeMd(item.sourceName)).join("; ")} |`);

  return `# Relatorio de arquivos MD baixados do GPT 5.5

Atualizado em: ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}

Pasta analisada: \`<LOCAL_SOURCE_REPO>/work/arquivos md gerados pelo gpt mockup\`

Arquivos MD encontrados: ${downloads.length}
Slugs reconhecidos: ${new Set(downloads.filter((item) => item.known).map((item) => item.slug)).size}
Slugs com download duplicado: ${duplicateRows.length}

| # | Slug | Modulo | Tela | Arquivo baixado | Bytes | HTML completo | Versao importada | Resposta bruta oficial | HTML oficial | Observacao |
|---|---|---|---|---|---:|---|---|---|---|---|
${rows.join("\n")}

## Duplicados detectados

${duplicateRows.length ? `| Slug | Quantidade | Arquivos |\n|---|---:|---|\n${duplicateRows.join("\n")}` : "Nenhum duplicado detectado."}
`;
}

function approvedSlugs() {
  const files = walk(path.join(workspaceRoot, "04-telas-aprovadas"), (item) => item.endsWith(".html"));
  return new Set(
    files.map((file) => {
      const base = path.basename(file, ".html");
      return base;
    })
  );
}

function run() {
  const downloads = scanDownloadedMarkdown();
  const imports = importDownloads(downloads);
  const rawVersions = listGeneratedVersions(path.join(workspaceRoot, "01-respostas-brutas-gpt55"), ".md");
  const htmlVersions = listGeneratedVersions(path.join(workspaceRoot, "02-html-gerado"), ".html");
  const approvedSet = approvedSlugs();

  fs.writeFileSync(
    path.join(workspaceRoot, "00-prompts-premium/INDICE_GERAL_PREMIUM.md"),
    generateIndex(downloads, rawVersions, htmlVersions, approvedSet),
    "utf8"
  );
  fs.writeFileSync(path.join(workspaceRoot, "STATUS_TELAS.md"), generateStatus(downloads, rawVersions, htmlVersions, approvedSet), "utf8");
  fs.writeFileSync(
    path.join(workspaceRoot, "RELATORIO_ARQUIVOS_MD_BAIXADOS.md"),
    generateDownloadReport(downloads, imports),
    "utf8"
  );

  const uniqueHtml = screens.filter((screen) => (htmlVersions.get(screen.slug) || []).length > 0).length;
  console.log(`downloads=${downloads.length}`);
  console.log(`imports=${imports.filter((item) => item.imported).length}`);
  console.log(`unique_html=${uniqueHtml}`);
  console.log(`pending=${screens.length - uniqueHtml}`);
}

run();
