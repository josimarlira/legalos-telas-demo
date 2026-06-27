window.LEGALOS_ANTIGRAVITY_UX = {
  generatedAt: '2026-06-24',
  source: 'Antigravity Visual QA supervisionado pelo Codex',
  summary: [
    'A primeira versao da auditoria foi rejeitada por ser rasa e baseada em amostragem.',
    'Os lotes 4, 5 e 6 tiveram maior rigor tela a tela e revelaram os bloqueadores de produto.',
    'Use estes achados como guia de validacao humana; a Eduarda pode confirmar, ajustar ou transformar cada item em apontamento.'
  ],
  documents: [
    {
      label: 'Top UX fixes',
      href: '../../../feedback/ANTIGRAVITY_VISUAL_QA_TOP_UX_FIXES_2026-06-24.md'
    },
    {
      label: 'Status consolidado',
      href: '../../../feedback/ANTIGRAVITY_VISUAL_QA_CONSOLIDATED_STATUS_2026-06-24.md'
    }
  ],
  findings: [
    {
      id: 'AGV-P1-PROMPT-LEAK',
      severity: 'P1',
      category: 'conteudo',
      title: 'Vazamento de prompt no subtitulo',
      message: 'Quase todas as telas ate a camada de Administracao exibem um H2 instrucional, como se o prompt de geracao tivesse sido publicado na interface final.',
      recommendation: 'Remover o texto instrucional e trocar por uma descricao curta e real da funcao da tela.',
      appliesTo: { ranges: [[1, 165]] }
    },
    {
      id: 'AGV-P0-ADMIN-CLONE',
      severity: 'P0',
      category: 'arquitetura-informacao',
      title: 'Administracao clonada de Integracoes',
      message: 'As telas de Administracao mostram cards de integracoes/OAuth onde deveriam existir usuarios, permissoes, logs, certificados, tribunais, retencao, legal hold, backup e filas operacionais.',
      recommendation: 'Bloquear handoff destas telas e redesenhar cada uma com componentes especificos: tabelas, vault de certificado, matriz de permissoes, logs e controles de seguranca.',
      appliesTo: { ranges: [[141, 165]] }
    },
    {
      id: 'AGV-P0-PORTAL-CLONE',
      severity: 'P0',
      category: 'fluxo',
      title: 'Portal do cliente clonado da proposta',
      message: 'As telas do portal reutilizam a mesma tela de proposta para upload, contratos, faturas e mensagens, embora cada fluxo exija uma interacao propria.',
      recommendation: 'Criar dropzone de documentos, visualizador de contrato, card financeiro de fatura/Pix/boleto e mensageria dedicada.',
      appliesTo: { ranges: [[166, 171]] }
    },
    {
      id: 'AGV-P0-WYSIWYG',
      severity: 'P0',
      category: 'ferramenta-operacional',
      title: 'Falta editor rico para documentos juridicos',
      message: 'A producao juridica e os modelos documentais aparecem como listas/cards, mas nao ha interface real para redigir, revisar, versionar ou trabalhar com variaveis de documentos.',
      recommendation: 'Exigir editor rico WYSIWYG com variaveis, fontes, historico, revisao humana e auditoria antes de desenvolver estas telas.',
      appliesTo: {
        ranges: [[56, 60]],
        numbers: [52, 71, 72, 73, 79, 155],
        slugs: ['contratos-modelos-de-contrato', 'administracao-modelos-de-documentos']
      }
    },
    {
      id: 'AGV-P0-WORKFLOW-BUILDER',
      severity: 'P0',
      category: 'automacao',
      title: 'Falta construtor real de automacoes',
      message: 'As telas de automacao e regras foram tratadas como grids estaticos, mas o produto precisa de fluxo condicional do tipo gatilho, condicao e acao.',
      recommendation: 'Redesenhar como workflow builder, com simulacao, logs, aprovacao humana e estados de erro.',
      appliesTo: { ranges: [[125, 132]], numbers: [156, 157] }
    },
    {
      id: 'AGV-P0-REPORTS-COPYPASTE',
      severity: 'P0',
      category: 'dados',
      title: 'Relatorios e BI com indicadores copiados',
      message: 'BI juridico, financeiro, comercial e produtividade repetem estrutura e metricas, sem responder perguntas distintas de gestao.',
      recommendation: 'Separar KPIs, graficos e tabelas por area: juridico, comercial, financeiro, produtividade e exportacoes.',
      appliesTo: { ranges: [[133, 139]] }
    },
    {
      id: 'AGV-P1-DATA-DENSITY',
      severity: 'P1',
      category: 'usabilidade',
      title: 'Cards gigantes onde deveriam existir tabelas densas',
      message: 'Fluxos juridicos de volume alto precisam de tabelas compactas com filtros, ordenacao e colunas uteis; cards grandes reduzem a capacidade operacional.',
      recommendation: 'Validar com a Eduarda quais telas devem virar data tables compactas, especialmente prazos, CRM, financeiro, logs e auditoria.',
      appliesTo: {
        modules: ['Jurídico', 'Calendário', 'CRM', 'Financeiro', 'Administração'],
        numbers: [94, 97, 111, 112, 158, 160, 161]
      }
    },
    {
      id: 'AGV-P1-CHAT-IA',
      severity: 'P1',
      category: 'ia',
      title: 'Chat IA sem experiencia real de conversa',
      message: 'As telas de Chat IA enfatizam comandos e atalhos, mas nao consolidam uma area clara de prompt livre, contexto, arquivos e historico.',
      recommendation: 'Revisar o chat como experiencia conversacional primaria, com input central, contexto visivel e acoes secundarias colapsaveis.',
      appliesTo: { ranges: [[121, 124]] }
    },
    {
      id: 'AGV-P1-QUICK-ACTIONS',
      severity: 'P1',
      category: 'botao',
      title: 'Acoes importantes escondidas no menu de tres pontos',
      message: 'Em telas financeiras e de comunicacao, a acao principal fica escondida, reduzindo velocidade e aumentando risco de erro operacional.',
      recommendation: 'Trazer acoes frequentes para botoes de linha: aprovar, reprovar, baixar NF, pausar fila, retomar e reenviar.',
      appliesTo: { numbers: [97, 111, 112] }
    },
    {
      id: 'AGV-P2-CTA-DUPLICADO',
      severity: 'P2',
      category: 'botao',
      title: 'Concorrencia de call-to-action',
      message: 'Algumas telas exibem dois botoes principais iguais ou genericos, como dois "Enviar documentos" na proposta.',
      recommendation: 'Manter um unico CTA dominante por view e tornar o texto do botao especifico ao fluxo.',
      appliesTo: { numbers: [105, 111, 112, 120, 166] }
    },
    {
      id: 'AGV-P2-RESPONSIVE-TABLES',
      severity: 'P2',
      category: 'responsivo',
      title: 'Responsividade de tabelas precisa ser prevista',
      message: 'Tabelas financeiras, logs e listas densas podem estourar em tablet/mobile se nao houver rolagem horizontal interna ou colunas responsivas.',
      recommendation: 'Testar em 1024px e 390px, usando overflow-x interno e priorizacao de colunas.',
      appliesTo: { modules: ['Financeiro', 'Administração', 'CRM', 'Jurídico'] }
    }
  ]
};
