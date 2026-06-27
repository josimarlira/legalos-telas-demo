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

const outRoot = path.join(workspaceRoot, "00-prompts-premium");

const moduleSpecs = {
  central: {
    users: "socios, coordenadores, controladoria, secretaria e administradores",
    focus:
      "prioridades do dia, riscos, aprovacoes, producao, agenda, gargalos, integracoes e operacao do escritorio",
    objects:
      "prazos, tarefas, publicacoes, atendimentos, faturamento, propostas, documentos, alertas e aprovacoes",
    actions:
      "personalizar painel, filtrar periodo, atualizar, analisar com IA, abrir item critico, aprovar, delegar, iniciar timer",
    data:
      "indicadores do periodo, responsavel, prioridade, risco, origem do dado, ultima atualizacao e proxima acao",
  },
  pessoas: {
    users: "advogados, secretaria, CRM, financeiro e socios gestores",
    focus:
      "clientes, prospects, adversos, parceiros, contatos, grupos economicos, conflitos e historico relacional",
    objects:
      "pessoa fisica, pessoa juridica, documentos, contatos, vinculos, processos, contratos, consentimentos e auditoria",
    actions:
      "nova pessoa, importar/enriquecer CPF/CNPJ, checar conflito, abrir ficha, enviar mensagem, vincular processo, exportar dossie",
    data:
      "nome, tipo, documento mascarado, papel, responsavel, tags, ultimo contato, risco de conflito, origem e status",
  },
  juridico: {
    users: "advogados, controladoria juridica, socios, secretaria de prazos e administradores",
    focus:
      "processos, casos/nucleos juridicos, partes, recursos, cumprimentos, publicacoes, prazos, audiencias e estrategia",
    objects:
      "CNJ, caso/nucleo, cliente, adverso, tribunal, vara, instancia, fase, recurso, cumprimento, prazo, publicacao e documento",
    actions:
      "novo processo, importar CNJ/OAB, abrir ficha, tratar publicacao, calcular prazo, criar recurso, atualizar tribunal, analisar com IA",
    data:
      "CNJ ficticio, caso, cliente, posicao do cliente, adverso, fase, instancia, risco, responsavel, prazo, ultimo andamento e origem",
  },
  consultivo: {
    users: "advogados consultivos, socios, secretaria e clientes internos",
    focus:
      "atendimentos consultivos, demandas internas, pareceres, opinioes juridicas, tarefas e entregas sem processo judicial",
    objects:
      "demanda consultiva, cliente, area, assunto, prioridade, responsavel, documentos, prazo interno, parecer e historico",
    actions:
      "nova demanda, classificar, atribuir responsavel, solicitar documento, gerar parecer, enviar resposta, registrar decisao",
    data:
      "cliente, area juridica, assunto, origem, status, prazo, criticidade, entregavel, responsavel e auditoria",
  },
  calendario: {
    users: "controladoria, advogados, secretaria, socios e financeiro quando houver agenda de cobranca",
    focus:
      "prazos, audiencias, reunioes, tarefas, compromissos, publicacoes vinculadas e disponibilidade da equipe",
    objects:
      "evento, prazo, audiencia, tarefa, processo, cliente, responsavel, data, alerta, recorrencia e comparecimento",
    actions:
      "novo compromisso, calcular prazo, reagendar, atribuir, confirmar presenca, abrir processo, sincronizar agenda",
    data:
      "data, horario, tipo, vinculo, responsavel, prioridade, status, fonte, lembretes, permissao e auditoria",
  },
  documentos: {
    users: "advogados, secretaria, producao juridica, socios e administradores",
    focus:
      "exploracao, classificacao, versoes, assinaturas, OCR, vinculacao, sigilo, retencao e auditoria de documentos",
    objects:
      "pasta, documento, minuta, anexo, versao, modelo, metadados, vinculo, permissoes, assinatura e trilha de auditoria",
    actions:
      "upload, criar pasta, classificar, vincular, comparar versoes, assinar, exportar, revisar com IA, mover, auditar",
    data:
      "nome, tipo, vinculo, cliente, processo, autor, versao, status, sigilo, ultima alteracao, origem e permissao",
  },
  producao: {
    users: "advogados redatores, revisores, socios, controladoria e equipe de apoio juridico",
    focus:
      "producao de pecas, minutas, pareceres, modelos, bases de conhecimento, revisoes e fluxos com IA auditavel",
    objects:
      "peca, minuta, modelo, prompt aprovado, fonte, documento base, versao, revisor, checklist, comentario e entrega",
    actions:
      "nova minuta, gerar com IA, revisar, comparar, aprovar, enviar para cliente, registrar fonte, exportar, criar tarefa",
    data:
      "tipo de entrega, vinculo, fontes usadas, status, revisor, prazo, confianca, versao, lacunas e auditoria",
  },
  contratos: {
    users: "advogados contratuais, socios, financeiro, comercial e secretaria",
    focus:
      "ciclo de vida contratual, minutas, negociacao, clausulas, aprovacao, assinatura, vigencia, renovacao e riscos",
    objects:
      "contrato, parte, clausula, obrigacao, prazo, valor, assinatura, anexo, versao, aprovacao e alerta",
    actions:
      "novo contrato, gerar minuta, revisar clausulas, enviar negociacao, aprovar, assinar, renovar, rescindir, auditar",
    data:
      "tipo, partes, status, valor permitido, vigencia, responsavel, risco, proxima acao, versao e origem",
  },
  crm: {
    users: "socios, comercial, SDR, advogados responsaveis e administradores",
    focus:
      "leads, oportunidades, propostas, follow-up, origem, funil, conflitos, reunioes e conversao em cliente/caso",
    objects:
      "lead, oportunidade, empresa, contato, proposta, reuniao, etapa, origem, valor estimado, risco e proxima acao",
    actions:
      "novo lead, converter, criar proposta, agendar reuniao, checar conflito, enviar mensagem, mover etapa, registrar contato",
    data:
      "empresa, contato, etapa, probabilidade, servico, responsavel, origem, proxima acao, valor estimado e status",
  },
  comunicacoes: {
    users: "secretaria, advogados, socios, CRM e atendimento",
    focus:
      "caixa inteligente, e-mails, WhatsApp, tarefas derivadas, mensagens vinculadas e comunicacao segura com cliente",
    objects:
      "mensagem, canal, remetente, destinatario, pessoa, processo, proposta, contrato, tarefa, status e auditoria",
    actions:
      "responder, vincular, converter em tarefa, pedir aprovacao, enviar rascunho, aplicar modelo, classificar com IA",
    data:
      "canal, origem, remetente, vinculo, prioridade, responsavel, prazo, status de envio, permissao e historico",
  },
  financeiro: {
    users: "financeiro, socios, administradores e advogados com permissao",
    focus:
      "faturamento, honorarios, despesas, custas, repasses, recebiveis, inadimplencia, contratos e permissao de dados sensiveis",
    objects:
      "fatura, parcela, recibo, despesa, custa, honorario, centro de custo, contrato, cliente, nota e pagamento",
    actions:
      "nova fatura, aprovar cobranca, registrar pagamento, exportar, emitir relatorio, bloquear dado sensivel, conciliar",
    data:
      "cliente, competencia, valor mascarado quando necessario, status, vencimento, contrato, responsavel, permissao e auditoria",
  },
  "chat-ia": {
    users: "advogados, socios, controladoria, producao juridica e administradores",
    focus:
      "chat juridico assistivo, agentes, fontes autorizadas, memoria, permissoes, citacoes, auditoria e revisao humana",
    objects:
      "conversa, agente, fonte, documento, processo, pessoa, ferramenta, permissao, resposta, nota e log",
    actions:
      "nova conversa, anexar fonte, selecionar agente, gerar resposta, registrar nota, criar tarefa, abrir auditoria",
    data:
      "prompt, contexto, fontes, confianca, lacunas, permissao, data de indexacao, responsavel e log",
  },
  automacoes: {
    users: "administradores, socios, controladoria, secretaria e responsaveis tecnicos",
    focus:
      "rotinas automatizadas, filas, gatilhos, aprovacoes humanas, logs, dry-run, falhas recuperaveis e limites de integracao",
    objects:
      "automacao, gatilho, fila, execucao, regra, aprovacao, integracao, erro, log, custo e permissao",
    actions:
      "nova automacao, testar, simular dry-run, pausar, aprovar execucao, ver logs, reprocessar, ajustar regra",
    data:
      "nome, modulo, gatilho, status, ultima execucao, proxima execucao, erro, custo, permissao e auditoria",
  },
  relatorios: {
    users: "socios, gestao, financeiro, controladoria e administradores",
    focus:
      "BI juridico e operacional, indicadores, filtros, drill-down, exportacao, fontes e confiabilidade dos dados",
    objects:
      "relatorio, indicador, grafico, tabela, filtro, periodo, fonte, meta, responsavel e exportacao",
    actions:
      "filtrar, salvar visao, exportar, abrir drill-down, agendar envio, analisar com IA, validar fonte",
    data:
      "periodo, indicador, responsavel, modulo, origem, variacao, risco, permissao e ultima atualizacao",
  },
  administracao: {
    users: "administradores, socios gestores, responsaveis tecnicos e DPO/compliance quando aplicavel",
    focus:
      "usuarios, perfis, permissoes, integracoes, certificados, seguranca, auditoria, backup, retencao e configuracoes",
    objects:
      "usuario, perfil, permissao, integracao, certificado, regra, log, backup, politica, segredo e custo",
    actions:
      "adicionar, editar, testar, simular, revogar, salvar, ver logs, exportar auditoria, confirmar acao critica",
    data:
      "configuracao, responsavel, status, escopo, permissao, ultimo teste, risco, custo, limite e log",
  },
  portal: {
    users: "cliente externo por link seguro, signatarios e contatos autorizados",
    focus:
      "portal externo simples e seguro para proposta, status do servico, documentos, contratos, faturas e mensagens",
    objects:
      "proposta, servico, documento, contrato, fatura, mensagem, upload, assinatura, timeline e aviso de seguranca",
    actions:
      "continuar, enviar documento, baixar, agendar reuniao, enviar duvida, assinar, confirmar recebimento",
    data:
      "cliente, servico, status, responsavel, proxima etapa, documento, valor permitido, ultima atualizacao e seguranca",
  },
};

const typeSpecs = {
  dashboard:
    "Crie uma tela de comando com indicadores, filas de prioridade, agenda/timeline, alertas, drill-downs e painel de IA contextual. Cada card deve ter acao real em drawer/painel, nao apenas numero decorativo.",
  calendar:
    "Crie agenda/calendario operacional com visoes dia/semana/mes/lista, eventos vinculados, filtros, alertas, drawer de evento e fluxo de criacao/edicao com auditoria.",
  list:
    "Crie lista operacional densa com busca forte, filtros em chips, visualizacoes salvas, tabela configuravel, preview lateral, acoes em lote, paginacao e estados de loading/vazio/erro.",
  detail:
    "Crie ficha completa com cabecalho contextual, badges, acoes principais, abas reais, widgets de resumo, historico/auditoria, paineis laterais e relacoes vinculadas.",
  settings:
    "Crie tela administrativa/configuracao com navegacao interna, status geral, formularios, testes/simulacoes, logs, permissao, confirmacao para acao sensivel e estado de integracao.",
  kanban:
    "Crie quadro kanban com colunas operacionais, cards densos, filtros, drag visual simulado, detalhe lateral, acoes rapidas, limites e metricas por coluna.",
  report:
    "Crie relatorio/BI com filtros, periodo, graficos, tabelas, drill-down, fontes, confiabilidade, exportacao controlada e painel de interpretacao por IA.",
  explorer:
    "Crie explorador em duas ou tres colunas, arvore/lista, metadados, preview, filtros, acoes por item, upload/importacao e trilha de auditoria.",
  knowledge:
    "Crie base de conhecimento com busca, taxonomia, documentos/fontes, status de indexacao, confianca, lacunas, revisao, versoes e painel de IA auditavel.",
  inbox:
    "Crie caixa/inbox com lista de itens, leitura/tratamento, classificacao, vinculacao a pessoa/processo/tarefa, rascunhos, aprovacao e logs.",
  chat:
    "Crie chat de IA com lista de conversas/agentes, area de conversa, painel de fontes, permissoes, confianca, anexos, citacoes e auditoria.",
  portal:
    "Crie tela externa segura, simples, com marca institucional discreta, timeline, documentos/mensagens, aviso de seguranca e uma acao principal por etapa.",
};

const keywordSpecs = [
  {
    pattern:
      /\b(processo|processos|processual|processuais|cnj|publicacao|publicacoes|intimacao|intimacoes|prazo|prazos|audiencia|audiencias|recurso|recursos|tribunal|tribunais|juridico|juridica)\b/i,
    text:
      "Inclua CNJ ficticio, tribunal, vara, instancia, fase, posicao do cliente, adverso, ultimo andamento, publicacao, prazo, responsavel, risco, monitoramento e auditoria. Acoes juridicas criticas devem exigir confirmacao humana.",
  },
  {
    pattern: /pessoa|cliente|contato|conflito|prospect/i,
    text:
      "Inclua pessoa fisica/juridica, papel no escritorio, documento mascarado, contatos, responsavel, tags, vinculos, conflitos, consentimentos, historico e checagem antes de conversao.",
  },
  {
    pattern: /document|pasta|modelo|ocr|assin|arquivo/i,
    text:
      "Inclua metadados, versoes, sigilo, vinculo com pessoa/processo/contrato, upload, preview, classificacao, permissao, OCR/indexacao e trilha de auditoria.",
  },
  {
    pattern: /contrat|clausula|vigencia|renovac|assinatura/i,
    text:
      "Inclua partes, objeto, valor permitido, vigencia, status de negociacao, clausulas criticas, aprovacoes, assinatura, renovacao e alertas de obrigacoes.",
  },
  {
    pattern: /finance|fatura|honorario|pagamento|custa|despesa|receb/i,
    text:
      "Inclua permissao para valores sensiveis, mascaramento quando sem acesso, vencimentos, status, conciliacao, contrato vinculado, aprovacao e exportacao controlada.",
  },
  {
    pattern: /ia|chat|agente|prompt|conhecimento/i,
    text:
      "Inclua fontes, confianca, lacunas, data de indexacao, permissao, logs, revisao humana obrigatoria e acao de registrar resultado como nota ou tarefa.",
  },
  {
    pattern: /portal|publica|upload|status do servico/i,
    text:
      "Inclua experiencia externa segura, link controlado, aviso de confidencialidade, upload/baixar, mensagens, timeline e confirmacao de recebimento.",
  },
  {
    pattern: /admin|permiss|integrac|certificado|backup|auditoria|seguranca/i,
    text:
      "Inclua perfis, permissoes, escopo, logs, teste de integracao, dry-run, segredo/certificado mascarado, confirmacao e bloqueio para acao critica.",
  },
];

const sampleData = {
  juridico:
    "Atlas Equipamentos Ltda.; Delta Servicos Industriais S.A.; Caso Atlas x Delta - fornecimento industrial; CNJ ficticio 0001234-56.2026.8.26.0100; TJSP; TRT2; TRF3; STJ; Ana Martins Demo; Rafael Nogueira Demo.",
  pessoas:
    "Atlas Equipamentos Ltda.; Horizonte Energia Renovavel Ltda.; Marina Costa Exemplo; Rafael Nogueira Demo; documentos demonstrativos 00.000.000/0001-00 e 000.000.000-00; e-mails .test.",
  financeiro:
    "Fatura DEMO-2026-001; Honorarios consultivos; Custas processuais demonstrativas; valores mascarados por permissao; vencimento ficticio; Centro de custo Juridico.",
  portal:
    "Cliente Demo; proposta juridica demonstrativa; upload seguro; contrato ficticio; fatura demonstrativa; mensagens com dominio .test.",
  default:
    "Atlas Equipamentos Ltda.; Grupo Horizonte S.A.; Maria Demo Oliveira; Joao Exemplo Santos; Contrato Demo; Documento Demo; Publicacao ficticia de 19/06/2026; emails .test.",
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function mdLink(label, target) {
  return `[${label}](${target.replaceAll(" ", "%20")})`;
}

function fileName(screen, index) {
  return `${String(index + 1).padStart(3, "0")}-${screen.slug}-premium.md`;
}

function keywordText(screen) {
  const haystack = `${screen.slug} ${screen.title} ${screen.module} ${screen.moduleLabel || ""}`;
  return keywordSpecs
    .filter((item) => item.pattern.test(haystack))
    .map((item) => `- ${item.text}`)
    .join("\n");
}

function promptBody(screen, index) {
  const spec = moduleSpecs[screen.module] || moduleSpecs.central;
  const typeSpec = typeSpecs[screen.type] || typeSpecs.list;
  const keyword = keywordText(screen) || "- Ajuste os dados, acoes e estados exatamente ao nome da tela solicitada.";
  const sample = sampleData[screen.module] || sampleData.default;
  const rawPath = `01-respostas-brutas-gpt55/${screen.module}/${screen.slug}_v01.md`;
  const htmlPath = `02-html-gerado/${screen.module}/${screen.slug}_v01.html`;
  const reviewedPath = `03-html-revisado/${screen.module}/${screen.slug}_v01.html`;
  const approvedPath = `04-telas-aprovadas/${screen.module}/${screen.slug}.html`;

  return `# ${String(index + 1).padStart(3, "0")} - ${screen.moduleLabel} / ${screen.title} - Prompt Premium

Slug: \`${screen.slug}\`
Modulo: \`${screen.moduleLabel}\`
Tipo: \`${screen.type}\`
Versao do prompt: \`premium-auto-v01\`

## Onde salvar a resposta depois

- Resposta bruta: \`${rawPath}\`
- HTML limpo gerado: \`${htmlPath}\`
- HTML revisado: \`${reviewedPath}\`
- HTML aprovado: \`${approvedPath}\`

## Prompt para colar no GPT 5.5

## Identificacao para organizar o chat

Titulo desejado desta conversa no ChatGPT: "${String(index + 1).padStart(3, "0")} - ${screen.slug} - ${screen.title}"

Se a interface do ChatGPT criar ou sugerir nome automaticamente, priorize esse titulo. Nao inclua esse titulo na resposta final.

Voce e o GPT 5.5 atuando como designer senior de produto juridico, engenheiro frontend e arquiteto de sistemas para escritorio de advocacia empresarial. Gere UMA tela individual, completa e especifica do LegalOS.

Nao faca tela generica. Nao faca landing page. Nao use hero. Nao use cliches juridicos visuais. A tela deve parecer parte real de um sistema operacional juridico premium usado todos os dias.

## Formato obrigatorio da resposta

Gere a resposta como um arquivo Markdown bruto, para ser salvo exatamente em:
\`${rawPath}\`

Se a interface do ChatGPT permitir criar arquivo para download, crie um arquivo Markdown chamado:
\`${screen.slug}_v01.md\`

Se nao permitir arquivo para download, responda no chat seguindo exatamente esta estrutura, sem explicacoes adicionais:

NOME_DO_ARQUIVO_BRUTO: ${screen.slug}_v01.md
NOME_DO_HTML_LIMPO: ${screen.slug}_v01.html

\`\`\`html
<!doctype html>
...
</html>
\`\`\`

Dentro do bloco \`\`\`html\`\`\`, gere HTML completo, autonomo e pronto para salvar. A primeira linha dentro do bloco deve ser exatamente \`<!doctype html>\`. A ultima linha dentro do bloco deve ser exatamente \`</html>\`.

Inclua CSS e JavaScript embutidos no proprio HTML. Nao use backend real, banco real, chamadas externas reais, CDN obrigatoria, dados reais, OAB real, telefone real, e-mail real ou informacao sensivel verdadeira.

## Sistema

LegalOS e um sistema operacional juridico empresarial para escritorio de advocacia. Ele une gestao de processos, pessoas, documentos, contratos, CRM, financeiro, comunicacoes, automacoes, relatorios, administracao, portal do cliente e IA juridica assistiva.

## Tela solicitada

- Tela: "${screen.title}"
- Slug: "${screen.slug}"
- Modulo: "${screen.moduleLabel}"
- Tipo de tela: "${screen.type}"
- Usuarios principais: ${spec.users}
- Foco funcional: ${spec.focus}
- Objetos de negocio: ${spec.objects}
- Acoes esperadas: ${spec.actions}
- Dados esperados: ${spec.data}

Especificacao original desta tela:
${screen.prompt}

## Anatomia obrigatoria para este tipo de tela

${typeSpec}

## Regras especificas inferidas do modulo e do nome da tela

${keyword}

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
3. Area principal especifica da tela, obedecendo o tipo "${screen.type}".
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
${sample}

Regras de dados:
- CNJs devem ser ficticios.
- CPF/CNPJ devem ser obviamente demonstrativos.
- E-mails devem usar dominio .test.
- Telefones devem ser ficticios.
- Nao usar dados de clientes reais, processos reais, advogados reais ou informacoes pessoais reais.

## Criterios finais antes de responder

- A tela e claramente "${screen.title}", nao uma tela generica.
- O modulo "${screen.moduleLabel}" fica evidente.
- O visual segue LegalOS premium navy/grafite, dourado e azul.
- Os botoes principais fazem algo visualmente especifico.
- Ha estados intermediarios de verdade.
- Ha responsividade mobile sem overflow horizontal.
- Ha dados ficticios coerentes com advocacia empresarial.
- Nao ha cliches juridicos.
- HTML comeca com <!doctype html> e termina com </html>.

Agora gere o HTML completo desta tela.
`;
}

function generalIndexBody(written, skipped) {
  const rows = screens
    .map((screen, index) => {
      const target = `${screen.module}/${fileName(screen, index)}`;
      return `| ${String(index + 1).padStart(3, "0")} | \`${screen.slug}\` | ${screen.moduleLabel} | ${screen.title} | ${screen.type} | ${mdLink("prompt premium", target)} |`;
    })
    .join("\n");

  return `# Indice geral - prompts premium GPT 5.5

Total de telas no catalogo: ${screens.length}
Arquivos criados nesta execucao: ${written}
Arquivos preservados por ja existirem: ${skipped}

Use estes prompts no lugar de \`00-prompts-individuais\` quando quiser uma tela mais fiel ao dossie, com mais contexto funcional, estados intermediarios e botoes com comportamento visual.

| # | Slug | Modulo | Tela | Tipo | Arquivo |
|---|---|---|---|---|---|
${rows}
`;
}

function run() {
  ensureDir(outRoot);
  let written = 0;
  let skipped = 0;

  for (const [index, screen] of screens.entries()) {
    const moduleDir = path.join(outRoot, screen.module);
    ensureDir(moduleDir);
    const target = path.join(moduleDir, fileName(screen, index));
    if (fs.existsSync(target)) {
      const existing = fs.readFileSync(target, "utf8");
      if (!existing.includes("premium-auto-v01")) {
        skipped += 1;
        continue;
      }
    }
    fs.writeFileSync(target, promptBody(screen, index), "utf8");
    written += 1;
  }

  fs.writeFileSync(path.join(outRoot, "INDICE_GERAL_PREMIUM.md"), generalIndexBody(written, skipped), "utf8");
  console.log(`premium prompts written=${written} skipped=${skipped} total=${screens.length}`);
}

run();
