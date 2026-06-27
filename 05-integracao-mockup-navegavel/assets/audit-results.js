window.LEGALOS_AUDIT_RESULTS = {
  "generatedAt": "2026-06-22T22:33:43.531Z",
  "criteria": {
    "requiredButtons": 6,
    "requiredStateGroups": 2,
    "scope": "171 telas unicas do manifesto navegavel"
  },
  "summary": {
    "totals": {
      "screens": 171,
      "missing": 0,
      "refazer": 0,
      "revisarForte": 0,
      "revisarFino": 45,
      "bom": 126,
      "avgScore": 84,
      "avgVisualScore": 94,
      "avgFunctionalScore": 90,
      "p1Screens": 18
    },
    "byModule": {
      "Central de Comando": {
        "screens": 6,
        "avgScore": 89,
        "avgVisualScore": 96,
        "avgFunctionalScore": 93,
        "issues": 24,
        "refazer": 0,
        "revisarForte": 0
      },
      "Pessoas": {
        "screens": 6,
        "avgScore": 86,
        "avgVisualScore": 95,
        "avgFunctionalScore": 91,
        "issues": 32,
        "refazer": 0,
        "revisarForte": 0
      },
      "Jurídico": {
        "screens": 17,
        "avgScore": 84,
        "avgVisualScore": 93,
        "avgFunctionalScore": 90,
        "issues": 120,
        "refazer": 0,
        "revisarForte": 0
      },
      "Consultivo": {
        "screens": 7,
        "avgScore": 86,
        "avgVisualScore": 95,
        "avgFunctionalScore": 91,
        "issues": 44,
        "refazer": 0,
        "revisarForte": 0
      },
      "Calendário": {
        "screens": 10,
        "avgScore": 85,
        "avgVisualScore": 94,
        "avgFunctionalScore": 91,
        "issues": 66,
        "refazer": 0,
        "revisarForte": 0
      },
      "Documentos": {
        "screens": 9,
        "avgScore": 84,
        "avgVisualScore": 93,
        "avgFunctionalScore": 91,
        "issues": 62,
        "refazer": 0,
        "revisarForte": 0
      },
      "Produção Jurídica": {
        "screens": 18,
        "avgScore": 85,
        "avgVisualScore": 94,
        "avgFunctionalScore": 91,
        "issues": 116,
        "refazer": 0,
        "revisarForte": 0
      },
      "Gestão de Contratos": {
        "screens": 10,
        "avgScore": 84,
        "avgVisualScore": 93,
        "avgFunctionalScore": 91,
        "issues": 64,
        "refazer": 0,
        "revisarForte": 0
      },
      "CRM": {
        "screens": 9,
        "avgScore": 84,
        "avgVisualScore": 92,
        "avgFunctionalScore": 91,
        "issues": 68,
        "refazer": 0,
        "revisarForte": 0
      },
      "Comunicações": {
        "screens": 9,
        "avgScore": 85,
        "avgVisualScore": 95,
        "avgFunctionalScore": 90,
        "issues": 55,
        "refazer": 0,
        "revisarForte": 0
      },
      "Financeiro": {
        "screens": 15,
        "avgScore": 84,
        "avgVisualScore": 93,
        "avgFunctionalScore": 91,
        "issues": 107,
        "refazer": 0,
        "revisarForte": 0
      },
      "Chat com I.A.": {
        "screens": 8,
        "avgScore": 84,
        "avgVisualScore": 93,
        "avgFunctionalScore": 91,
        "issues": 57,
        "refazer": 0,
        "revisarForte": 0
      },
      "Automações": {
        "screens": 8,
        "avgScore": 85,
        "avgVisualScore": 93,
        "avgFunctionalScore": 92,
        "issues": 50,
        "refazer": 0,
        "revisarForte": 0
      },
      "Relatórios": {
        "screens": 7,
        "avgScore": 87,
        "avgVisualScore": 96,
        "avgFunctionalScore": 91,
        "issues": 39,
        "refazer": 0,
        "revisarForte": 0
      },
      "Administração": {
        "screens": 26,
        "avgScore": 81,
        "avgVisualScore": 93,
        "avgFunctionalScore": 88,
        "issues": 178,
        "refazer": 0,
        "revisarForte": 0
      },
      "Portal do Cliente": {
        "screens": 6,
        "avgScore": 82,
        "avgVisualScore": 94,
        "avgFunctionalScore": 87,
        "issues": 44,
        "refazer": 0,
        "revisarForte": 0
      }
    },
    "topIssues": [
      {
        "severity": "P2",
        "category": "design",
        "code": "paleta-fora-do-dossie",
        "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul.",
        "count": 91
      },
      {
        "severity": "P3",
        "category": "acessibilidade",
        "code": "sem-reduced-motion",
        "message": "Ha animacoes/transicoes sem prefers-reduced-motion.",
        "count": 166
      },
      {
        "severity": "P3",
        "category": "acessibilidade",
        "code": "foco-fraco",
        "message": "Foco de teclado nao esta claramente protegido por :focus-visible.",
        "count": 162
      },
      {
        "severity": "P3",
        "category": "design",
        "code": "raio-excessivo",
        "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado.",
        "count": 162
      },
      {
        "severity": "P3",
        "category": "design",
        "code": "fonte-fora-do-padrao",
        "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica.",
        "count": 127
      },
      {
        "severity": "P1",
        "category": "botoes",
        "code": "botoes-sem-acao-evidente",
        "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario.",
        "count": 18
      },
      {
        "severity": "P3",
        "category": "botoes",
        "code": "links-mortos",
        "message": "Muitos links usam #, vazio ou javascript:.",
        "count": 117
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "3 botoes icon-only sem aria-label/title.",
        "count": 17
      },
      {
        "severity": "P3",
        "category": "dados",
        "code": "dados-realistas",
        "message": "Possiveis dados realistas detectados: cnj realista.",
        "count": 55
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "2 botoes icon-only sem aria-label/title.",
        "count": 15
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "22 botoes icon-only sem aria-label/title.",
        "count": 13
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "1 botoes icon-only sem aria-label/title.",
        "count": 13
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "24 botoes icon-only sem aria-label/title.",
        "count": 9
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "23 botoes icon-only sem aria-label/title.",
        "count": 8
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "25 botoes icon-only sem aria-label/title.",
        "count": 6
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "5 botoes icon-only sem aria-label/title.",
        "count": 6
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "26 botoes icon-only sem aria-label/title.",
        "count": 6
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "20 botoes icon-only sem aria-label/title.",
        "count": 5
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "17 botoes icon-only sem aria-label/title.",
        "count": 5
      },
      {
        "severity": "P2",
        "category": "acessibilidade",
        "code": "icone-sem-label",
        "message": "13 botoes icon-only sem aria-label/title.",
        "count": 5
      }
    ]
  },
  "results": [
    {
      "number": 1,
      "slug": "central-dashboard-principal",
      "title": "Dashboard principal",
      "module": "Central de Comando",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/central/central-dashboard-principal_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/central/central-dashboard-principal_v01.html",
      "score": 85.5,
      "visualScore": 97,
      "functionalScore": 88.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 0,
      "p3Count": 3,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "letter-spacing-negativo",
          "message": "Letter spacing negativo contraria a regra do dossie."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 224070,
        "buttons": 153,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 71,
        "clickSignals": 26,
        "inputs": 58,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 5,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 2,
      "slug": "central-minha-area-de-trabalho",
      "title": "Minha área de trabalho",
      "module": "Central de Comando",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/central/central-minha-area-de-trabalho_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/central/central-minha-area-de-trabalho_v01.html",
      "score": 87,
      "visualScore": 97,
      "functionalScore": 90,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 0,
      "p3Count": 2,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        }
      ],
      "metrics": {
        "bytes": 210209,
        "buttons": 240,
        "anchors": 1,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 141,
        "clickSignals": 115,
        "inputs": 66,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 7,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 3,
      "slug": "central-agenda-do-dia",
      "title": "Agenda do dia",
      "module": "Central de Comando",
      "type": "calendar",
      "version": "v01",
      "path": "02-html-gerado/central/central-agenda-do-dia_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/central/central-agenda-do-dia_v01.html",
      "score": 84,
      "visualScore": 92,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 117449,
        "buttons": 129,
        "anchors": 11,
        "deadAnchors": 10,
        "buttonsWithoutSignals": 55,
        "clickSignals": 42,
        "inputs": 59,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 4,
      "slug": "central-painel-de-avisos",
      "title": "Painel de avisos",
      "module": "Central de Comando",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/central/central-painel-de-avisos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/central/central-painel-de-avisos_v01.html",
      "score": 92,
      "visualScore": 97,
      "functionalScore": 95,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 2,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 160653,
        "buttons": 205,
        "anchors": 2,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 60,
        "clickSignals": 139,
        "inputs": 78,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 6,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 5,
      "slug": "central-painel-de-produtividade",
      "title": "Painel de produtividade",
      "module": "Central de Comando",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/central/central-painel-de-produtividade_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/central/central-painel-de-produtividade_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 68210,
        "buttons": 98,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 0,
        "clickSignals": 106,
        "inputs": 31,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 6,
      "slug": "central-painel-de-automacoes-pendentes",
      "title": "Painel de automações pendentes",
      "module": "Central de Comando",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/central/central-painel-de-automacoes-pendentes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/central/central-painel-de-automacoes-pendentes_v01.html",
      "score": 97,
      "visualScore": 98.5,
      "functionalScore": 98.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 0,
      "p3Count": 2,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        }
      ],
      "metrics": {
        "bytes": 104649,
        "buttons": 110,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 38,
        "clickSignals": 8,
        "inputs": 43,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 5,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 7,
      "slug": "pessoas-lista-de-pessoas",
      "title": "Lista de pessoas",
      "module": "Pessoas",
      "type": "list",
      "version": "v02",
      "path": "02-html-gerado/pessoas/pessoas-lista-de-pessoas_v02.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/pessoas/pessoas-lista-de-pessoas_v02.html",
      "score": 77,
      "visualScore": 93.5,
      "functionalScore": 83.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 2,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "20 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        }
      ],
      "metrics": {
        "bytes": 115284,
        "buttons": 186,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 98,
        "clickSignals": 86,
        "inputs": 56,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 4,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 8,
      "slug": "pessoas-ficha-de-pessoa-fisica",
      "title": "Ficha de pessoa física",
      "module": "Pessoas",
      "type": "detail",
      "version": "v01",
      "path": "02-html-gerado/pessoas/pessoas-ficha-de-pessoa-fisica_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/pessoas/pessoas-ficha-de-pessoa-fisica_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "17 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 59344,
        "buttons": 94,
        "anchors": 19,
        "deadAnchors": 19,
        "buttonsWithoutSignals": 0,
        "clickSignals": 109,
        "inputs": 32,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 9,
      "slug": "pessoas-ficha-de-pessoa-juridica",
      "title": "Ficha de pessoa jurídica",
      "module": "Pessoas",
      "type": "detail",
      "version": "v01",
      "path": "02-html-gerado/pessoas/pessoas-ficha-de-pessoa-juridica_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/pessoas/pessoas-ficha-de-pessoa-juridica_v01.html",
      "score": 95.5,
      "visualScore": 97,
      "functionalScore": 98.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 0,
      "p3Count": 3,
      "issues": [
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 307445,
        "buttons": 274,
        "anchors": 3,
        "deadAnchors": 2,
        "buttonsWithoutSignals": 49,
        "clickSignals": 178,
        "inputs": 187,
        "tables": 9,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 5,
        "fixedWide": 3,
        "dataRisks": [
          "telefone realista",
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 10,
      "slug": "pessoas-segmentos-e-tipos-de-pessoa",
      "title": "Segmentos e tipos de pessoa",
      "module": "Pessoas",
      "type": "list",
      "version": "v02",
      "path": "02-html-gerado/pessoas/pessoas-segmentos-e-tipos-de-pessoa_v02.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/pessoas/pessoas-segmentos-e-tipos-de-pessoa_v02.html",
      "score": 88.5,
      "visualScore": 98.5,
      "functionalScore": 90,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 0,
      "p3Count": 1,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        }
      ],
      "metrics": {
        "bytes": 117374,
        "buttons": 128,
        "anchors": 1,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 66,
        "clickSignals": 13,
        "inputs": 59,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 5,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 11,
      "slug": "pessoas-relacionamentos-e-vinculos",
      "title": "Relacionamentos e vínculos",
      "module": "Pessoas",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/pessoas/pessoas-relacionamentos-e-vinculos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/pessoas/pessoas-relacionamentos-e-vinculos_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "23 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 79168,
        "buttons": 138,
        "anchors": 17,
        "deadAnchors": 17,
        "buttonsWithoutSignals": 14,
        "clickSignals": 131,
        "inputs": 51,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "telefone realista",
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 12,
      "slug": "pessoas-importacao-enriquecimento-por-cpf-cnpj",
      "title": "Importação/enriquecimento por CPF/CNPJ",
      "module": "Pessoas",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/pessoas/pessoas-importacao-enriquecimento-por-cpf-cnpj_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/pessoas/pessoas-importacao-enriquecimento-por-cpf-cnpj_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "25 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 80151,
        "buttons": 113,
        "anchors": 16,
        "deadAnchors": 16,
        "buttonsWithoutSignals": 13,
        "clickSignals": 126,
        "inputs": 53,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 13,
      "slug": "juridico-lista-de-processos",
      "title": "Lista de processos",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-lista-de-processos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-lista-de-processos_v01.html",
      "score": 71,
      "visualScore": 90.5,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "13 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 91396,
        "buttons": 133,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 90,
        "clickSignals": 39,
        "inputs": 73,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 3,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 14,
      "slug": "juridico-ficha-de-processo",
      "title": "Ficha de processo",
      "module": "Jurídico",
      "type": "detail",
      "version": "v02",
      "path": "02-html-gerado/juridico/juridico-ficha-de-processo_v02.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-ficha-de-processo_v02.html",
      "score": 89,
      "visualScore": 98.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 272112,
        "buttons": 190,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 35,
        "clickSignals": 118,
        "inputs": 219,
        "tables": 8,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 4,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 15,
      "slug": "juridico-lista-de-casos-nucleos-juridicos",
      "title": "Lista de casos/núcleos jurídicos",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-lista-de-casos-nucleos-juridicos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-lista-de-casos-nucleos-juridicos_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "28 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 98592,
        "buttons": 133,
        "anchors": 17,
        "deadAnchors": 17,
        "buttonsWithoutSignals": 2,
        "clickSignals": 137,
        "inputs": 55,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista",
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 16,
      "slug": "juridico-ficha-de-caso-nucleo-juridico",
      "title": "Ficha de caso/núcleo jurídico",
      "module": "Jurídico",
      "type": "detail",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-ficha-de-caso-nucleo-juridico_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-ficha-de-caso-nucleo-juridico_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 84177,
        "buttons": 100,
        "anchors": 17,
        "deadAnchors": 17,
        "buttonsWithoutSignals": 11,
        "clickSignals": 51,
        "inputs": 54,
        "tables": 8,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 17,
      "slug": "juridico-instancias-e-tramitacoes",
      "title": "Instâncias e tramitações",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-instancias-e-tramitacoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-instancias-e-tramitacoes_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "24 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 90336,
        "buttons": 149,
        "anchors": 11,
        "deadAnchors": 11,
        "buttonsWithoutSignals": 5,
        "clickSignals": 146,
        "inputs": 60,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 18,
      "slug": "juridico-fases-processuais",
      "title": "Fases processuais",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-fases-processuais_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-fases-processuais_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "5 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 75407,
        "buttons": 85,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 29,
        "clickSignals": 19,
        "inputs": 52,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 19,
      "slug": "juridico-recursos",
      "title": "Recursos",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-recursos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-recursos_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "24 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 92862,
        "buttons": 141,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 14,
        "clickSignals": 133,
        "inputs": 47,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 20,
      "slug": "juridico-desdobramentos-e-processos-relacionados",
      "title": "Desdobramentos e processos relacionados",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-desdobramentos-e-processos-relacionados_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-desdobramentos-e-processos-relacionados_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 99254,
        "buttons": 123,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 7,
        "clickSignals": 146,
        "inputs": 67,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 21,
      "slug": "juridico-publicacoes",
      "title": "Publicações",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-publicacoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-publicacoes_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "27 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 89342,
        "buttons": 153,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 27,
        "clickSignals": 143,
        "inputs": 63,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 22,
      "slug": "juridico-andamentos",
      "title": "Andamentos",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-andamentos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-andamentos_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "24 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 68474,
        "buttons": 89,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 4,
        "clickSignals": 89,
        "inputs": 43,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 23,
      "slug": "juridico-audiencias",
      "title": "Audiências",
      "module": "Jurídico",
      "type": "calendar",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-audiencias_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-audiencias_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "12 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 71665,
        "buttons": 77,
        "anchors": 17,
        "deadAnchors": 17,
        "buttonsWithoutSignals": 3,
        "clickSignals": 87,
        "inputs": 34,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 24,
      "slug": "juridico-prazos-processuais",
      "title": "Prazos processuais",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-prazos-processuais_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-prazos-processuais_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "13 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 73761,
        "buttons": 80,
        "anchors": 16,
        "deadAnchors": 16,
        "buttonsWithoutSignals": 7,
        "clickSignals": 77,
        "inputs": 55,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 25,
      "slug": "juridico-consulta-e-monitoramento",
      "title": "Consulta e monitoramento",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-consulta-e-monitoramento_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-consulta-e-monitoramento_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "31 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 83780,
        "buttons": 126,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 10,
        "clickSignals": 127,
        "inputs": 48,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 26,
      "slug": "juridico-importacao-por-cnj-oab",
      "title": "Importação por CNJ/OAB",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-importacao-por-cnj-oab_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-importacao-por-cnj-oab_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "7 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 72789,
        "buttons": 86,
        "anchors": 17,
        "deadAnchors": 17,
        "buttonsWithoutSignals": 10,
        "clickSignals": 81,
        "inputs": 46,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 27,
      "slug": "juridico-processos-para-analise-pre-contratacao",
      "title": "Processos para análise pré-contratação",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-processos-para-analise-pre-contratacao_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-processos-para-analise-pre-contratacao_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 95743,
        "buttons": 132,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 2,
        "clickSignals": 132,
        "inputs": 52,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 28,
      "slug": "juridico-configuracao-tecnica-de-consulta-processual",
      "title": "Configuração técnica de consulta processual",
      "module": "Jurídico",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-configuracao-tecnica-de-consulta-processual_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-configuracao-tecnica-de-consulta-processual_v01.html",
      "score": 87.5,
      "visualScore": 92,
      "functionalScore": 95.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 45733,
        "buttons": 66,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 72,
        "inputs": 28,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 29,
      "slug": "juridico-publicacoes-e-intimacoes-para-tratamento",
      "title": "Publicações e intimações para tratamento",
      "module": "Jurídico",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/juridico/juridico-publicacoes-e-intimacoes-para-tratamento_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/juridico/juridico-publicacoes-e-intimacoes-para-tratamento_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "51 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 115773,
        "buttons": 226,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 7,
        "clickSignals": 226,
        "inputs": 99,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 30,
      "slug": "consultivo-lista-de-atendimentos-consultivos",
      "title": "Lista de atendimentos consultivos",
      "module": "Consultivo",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/consultivo/consultivo-lista-de-atendimentos-consultivos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/consultivo/consultivo-lista-de-atendimentos-consultivos_v01.html",
      "score": 84,
      "visualScore": 92,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "26 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 81098,
        "buttons": 129,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 5,
        "clickSignals": 132,
        "inputs": 57,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 31,
      "slug": "consultivo-ficha-de-atendimento",
      "title": "Ficha de atendimento",
      "module": "Consultivo",
      "type": "detail",
      "version": "v01",
      "path": "02-html-gerado/consultivo/consultivo-ficha-de-atendimento_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/consultivo/consultivo-ficha-de-atendimento_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "26 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 94483,
        "buttons": 117,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 0,
        "clickSignals": 119,
        "inputs": 54,
        "tables": 3,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 32,
      "slug": "consultivo-kanban-consultivo",
      "title": "Kanban consultivo",
      "module": "Consultivo",
      "type": "kanban",
      "version": "v01",
      "path": "02-html-gerado/consultivo/consultivo-kanban-consultivo_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/consultivo/consultivo-kanban-consultivo_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 74111,
        "buttons": 112,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 0,
        "clickSignals": 121,
        "inputs": 36,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 33,
      "slug": "consultivo-escopo-e-proposta",
      "title": "Escopo e proposta",
      "module": "Consultivo",
      "type": "detail",
      "version": "v01",
      "path": "02-html-gerado/consultivo/consultivo-escopo-e-proposta_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/consultivo/consultivo-escopo-e-proposta_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 79476,
        "buttons": 121,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 0,
        "clickSignals": 126,
        "inputs": 39,
        "tables": 5,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 34,
      "slug": "consultivo-documentos-do-atendimento",
      "title": "Documentos do atendimento",
      "module": "Consultivo",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/consultivo/consultivo-documentos-do-atendimento_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/consultivo/consultivo-documentos-do-atendimento_v01.html",
      "score": 84,
      "visualScore": 92,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "38 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 94522,
        "buttons": 177,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 19,
        "clickSignals": 170,
        "inputs": 58,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 35,
      "slug": "consultivo-tarefas-e-compromissos",
      "title": "Tarefas e compromissos",
      "module": "Consultivo",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/consultivo/consultivo-tarefas-e-compromissos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/consultivo/consultivo-tarefas-e-compromissos_v01.html",
      "score": 89,
      "visualScore": 98.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "32 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 78428,
        "buttons": 164,
        "anchors": 18,
        "deadAnchors": 18,
        "buttonsWithoutSignals": 5,
        "clickSignals": 161,
        "inputs": 50,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 36,
      "slug": "consultivo-relatorios",
      "title": "Relatórios",
      "module": "Consultivo",
      "type": "report",
      "version": "v01",
      "path": "02-html-gerado/consultivo/consultivo-relatorios_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/consultivo/consultivo-relatorios_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "15 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 62556,
        "buttons": 79,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 6,
        "clickSignals": 75,
        "inputs": 20,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 37,
      "slug": "calendario-lista-de-prazos",
      "title": "Lista de prazos",
      "module": "Calendário",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-lista-de-prazos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-lista-de-prazos_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "5 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 61834,
        "buttons": 70,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 6,
        "clickSignals": 65,
        "inputs": 49,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista",
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 38,
      "slug": "calendario-lista-de-tarefas",
      "title": "Lista de tarefas",
      "module": "Calendário",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-lista-de-tarefas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-lista-de-tarefas_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "24 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 83950,
        "buttons": 147,
        "anchors": 19,
        "deadAnchors": 19,
        "buttonsWithoutSignals": 5,
        "clickSignals": 148,
        "inputs": 55,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 39,
      "slug": "calendario-agenda",
      "title": "Agenda",
      "module": "Calendário",
      "type": "calendar",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-agenda_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-agenda_v01.html",
      "score": 82.5,
      "visualScore": 90.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "5 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 73995,
        "buttons": 83,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 13,
        "clickSignals": 77,
        "inputs": 39,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 40,
      "slug": "calendario-calendario",
      "title": "Calendário",
      "module": "Calendário",
      "type": "calendar",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-calendario_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-calendario_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "16 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 67501,
        "buttons": 84,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 2,
        "clickSignals": 96,
        "inputs": 34,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 41,
      "slug": "calendario-audiencias",
      "title": "Audiências",
      "module": "Calendário",
      "type": "calendar",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-audiencias_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-audiencias_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 90357,
        "buttons": 74,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 0,
        "clickSignals": 93,
        "inputs": 53,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 42,
      "slug": "calendario-minhas-atividades",
      "title": "Minhas atividades",
      "module": "Calendário",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-minhas-atividades_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-minhas-atividades_v01.html",
      "score": 82.5,
      "visualScore": 90.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "33 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 108147,
        "buttons": 170,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 20,
        "clickSignals": 192,
        "inputs": 54,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 43,
      "slug": "calendario-timesheet",
      "title": "Timesheet",
      "module": "Calendário",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-timesheet_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-timesheet_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "26 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 72543,
        "buttons": 139,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 8,
        "clickSignals": 135,
        "inputs": 29,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 44,
      "slug": "calendario-calculo-de-prazos",
      "title": "Cálculo de prazos",
      "module": "Calendário",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-calculo-de-prazos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-calculo-de-prazos_v01.html",
      "score": 89,
      "visualScore": 97,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "30 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 80903,
        "buttons": 165,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 18,
        "clickSignals": 150,
        "inputs": 47,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 45,
      "slug": "calendario-modelos-de-tarefas",
      "title": "Modelos de tarefas",
      "module": "Calendário",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-modelos-de-tarefas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-modelos-de-tarefas_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "18 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 80436,
        "buttons": 123,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 20,
        "clickSignals": 111,
        "inputs": 42,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 46,
      "slug": "calendario-mesa-de-controladoria-juridica",
      "title": "Mesa de controladoria jurídica",
      "module": "Calendário",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/calendario/calendario-mesa-de-controladoria-juridica_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/calendario/calendario-mesa-de-controladoria-juridica_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "26 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 78036,
        "buttons": 122,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 7,
        "clickSignals": 117,
        "inputs": 36,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 47,
      "slug": "documentos-explorador-de-documentos",
      "title": "Explorador de documentos",
      "module": "Documentos",
      "type": "explorer",
      "version": "v01",
      "path": "02-html-gerado/documentos/documentos-explorador-de-documentos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/documentos/documentos-explorador-de-documentos_v01.html",
      "score": 82.5,
      "visualScore": 90.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "37 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 77431,
        "buttons": 150,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 0,
        "clickSignals": 168,
        "inputs": 54,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 48,
      "slug": "documentos-pastas-por-pessoa",
      "title": "Pastas por pessoa",
      "module": "Documentos",
      "type": "explorer",
      "version": "v01",
      "path": "02-html-gerado/documentos/documentos-pastas-por-pessoa_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/documentos/documentos-pastas-por-pessoa_v01.html",
      "score": 82.5,
      "visualScore": 90.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "30 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 87620,
        "buttons": 110,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 0,
        "clickSignals": 128,
        "inputs": 48,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 49,
      "slug": "documentos-pastas-por-processo",
      "title": "Pastas por processo",
      "module": "Documentos",
      "type": "explorer",
      "version": "v01",
      "path": "02-html-gerado/documentos/documentos-pastas-por-processo_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/documentos/documentos-pastas-por-processo_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "23 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 93483,
        "buttons": 108,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 119,
        "inputs": 58,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 50,
      "slug": "documentos-pastas-por-atendimento",
      "title": "Pastas por atendimento",
      "module": "Documentos",
      "type": "explorer",
      "version": "v01",
      "path": "02-html-gerado/documentos/documentos-pastas-por-atendimento_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/documentos/documentos-pastas-por-atendimento_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 66445,
        "buttons": 75,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 0,
        "clickSignals": 81,
        "inputs": 46,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 51,
      "slug": "documentos-pastas-por-contrato",
      "title": "Pastas por contrato",
      "module": "Documentos",
      "type": "explorer",
      "version": "v01",
      "path": "02-html-gerado/documentos/documentos-pastas-por-contrato_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/documentos/documentos-pastas-por-contrato_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "28 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 79051,
        "buttons": 150,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 169,
        "inputs": 46,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 52,
      "slug": "documentos-modelos",
      "title": "Modelos",
      "module": "Documentos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/documentos/documentos-modelos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/documentos/documentos-modelos_v01.html",
      "score": 82.5,
      "visualScore": 90.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "33 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 95196,
        "buttons": 182,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 24,
        "clickSignals": 159,
        "inputs": 56,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 53,
      "slug": "documentos-upload-do-cliente",
      "title": "Upload do cliente",
      "module": "Documentos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/documentos/documentos-upload-do-cliente_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/documentos/documentos-upload-do-cliente_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "20 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 86107,
        "buttons": 114,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 4,
        "clickSignals": 111,
        "inputs": 54,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 54,
      "slug": "documentos-auditoria-documental",
      "title": "Auditoria documental",
      "module": "Documentos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/documentos/documentos-auditoria-documental_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/documentos/documentos-auditoria-documental_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "25 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 85209,
        "buttons": 140,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 6,
        "clickSignals": 145,
        "inputs": 62,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 55,
      "slug": "documentos-integracoes-cloud",
      "title": "Integrações cloud",
      "module": "Documentos",
      "type": "explorer",
      "version": "v01",
      "path": "02-html-gerado/documentos/documentos-integracoes-cloud_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/documentos/documentos-integracoes-cloud_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 81616,
        "buttons": 119,
        "anchors": 16,
        "deadAnchors": 16,
        "buttonsWithoutSignals": 0,
        "clickSignals": 134,
        "inputs": 51,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 56,
      "slug": "producao-mesa-de-producao",
      "title": "Mesa de produção",
      "module": "Produção Jurídica",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-mesa-de-producao_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-mesa-de-producao_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 96205,
        "buttons": 119,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 15,
        "clickSignals": 111,
        "inputs": 30,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 57,
      "slug": "producao-nova-peca-minuta",
      "title": "Nova peça/minuta",
      "module": "Produção Jurídica",
      "type": "detail",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-nova-peca-minuta_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-nova-peca-minuta_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "24 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 62055,
        "buttons": 108,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 0,
        "clickSignals": 108,
        "inputs": 45,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 58,
      "slug": "producao-pareceres",
      "title": "Pareceres",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-pareceres_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-pareceres_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "12 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 83356,
        "buttons": 87,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 5,
        "clickSignals": 98,
        "inputs": 60,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 59,
      "slug": "producao-notificacoes-e-comunicacoes-formais",
      "title": "Notificações e comunicações formais",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-notificacoes-e-comunicacoes-formais_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-notificacoes-e-comunicacoes-formais_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "29 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 85830,
        "buttons": 135,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 11,
        "clickSignals": 127,
        "inputs": 56,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 60,
      "slug": "producao-modelos-de-documentos",
      "title": "Modelos de documentos",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-modelos-de-documentos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-modelos-de-documentos_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "24 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 76397,
        "buttons": 104,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 7,
        "clickSignals": 122,
        "inputs": 49,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 61,
      "slug": "producao-biblioteca-de-clausulas",
      "title": "Biblioteca de cláusulas",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-biblioteca-de-clausulas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-biblioteca-de-clausulas_v01.html",
      "score": 89,
      "visualScore": 97,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "25 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 83151,
        "buttons": 107,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 0,
        "clickSignals": 109,
        "inputs": 35,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 62,
      "slug": "producao-biblioteca-de-teses",
      "title": "Biblioteca de teses",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-biblioteca-de-teses_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-biblioteca-de-teses_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 75172,
        "buttons": 119,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 5,
        "clickSignals": 117,
        "inputs": 43,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 63,
      "slug": "producao-base-de-conhecimento-juridica",
      "title": "Base de Conhecimento Jurídica",
      "module": "Produção Jurídica",
      "type": "knowledge",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-base-de-conhecimento-juridica_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-base-de-conhecimento-juridica_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 64508,
        "buttons": 82,
        "anchors": 18,
        "deadAnchors": 18,
        "buttonsWithoutSignals": 1,
        "clickSignals": 86,
        "inputs": 35,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 64,
      "slug": "producao-pesquisa-inteligente-no-acervo",
      "title": "Pesquisa inteligente no acervo",
      "module": "Produção Jurídica",
      "type": "knowledge",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-pesquisa-inteligente-no-acervo_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-pesquisa-inteligente-no-acervo_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 74543,
        "buttons": 82,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 9,
        "clickSignals": 80,
        "inputs": 49,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 65,
      "slug": "producao-perguntar-aos-documentos",
      "title": "Perguntar aos documentos",
      "module": "Produção Jurídica",
      "type": "knowledge",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-perguntar-aos-documentos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-perguntar-aos-documentos_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "15 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 56889,
        "buttons": 81,
        "anchors": 16,
        "deadAnchors": 16,
        "buttonsWithoutSignals": 0,
        "clickSignals": 86,
        "inputs": 24,
        "tables": 7,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 66,
      "slug": "producao-cadernos-de-pesquisa-notebooklm",
      "title": "Cadernos de pesquisa / NotebookLM",
      "module": "Produção Jurídica",
      "type": "knowledge",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-cadernos-de-pesquisa-notebooklm_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-cadernos-de-pesquisa-notebooklm_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "17 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 76885,
        "buttons": 101,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 0,
        "clickSignals": 107,
        "inputs": 36,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 67,
      "slug": "producao-indice-rag-e-fontes-indexadas",
      "title": "Índice RAG e fontes indexadas",
      "module": "Produção Jurídica",
      "type": "knowledge",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-indice-rag-e-fontes-indexadas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-indice-rag-e-fontes-indexadas_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "21 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 67420,
        "buttons": 86,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 4,
        "clickSignals": 88,
        "inputs": 33,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 68,
      "slug": "producao-jurisprudencia-e-precedentes-internos",
      "title": "Jurisprudência e precedentes internos",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-jurisprudencia-e-precedentes-internos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-jurisprudencia-e-precedentes-internos_v01.html",
      "score": 89,
      "visualScore": 97,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "10 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 85539,
        "buttons": 101,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 43,
        "clickSignals": 69,
        "inputs": 40,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 69,
      "slug": "producao-prompts-juridicos",
      "title": "Prompts jurídicos",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-prompts-juridicos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-prompts-juridicos_v01.html",
      "score": 90.5,
      "visualScore": 98.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 3,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "25 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 73821,
        "buttons": 126,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 4,
        "clickSignals": 145,
        "inputs": 41,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 70,
      "slug": "producao-checklists-e-playbooks",
      "title": "Checklists e playbooks",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-checklists-e-playbooks_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-checklists-e-playbooks_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "24 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 92034,
        "buttons": 135,
        "anchors": 19,
        "deadAnchors": 19,
        "buttonsWithoutSignals": 2,
        "clickSignals": 142,
        "inputs": 46,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 71,
      "slug": "producao-revisoes-pendentes",
      "title": "Revisões pendentes",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-revisoes-pendentes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-revisoes-pendentes_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "18 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 74386,
        "buttons": 107,
        "anchors": 16,
        "deadAnchors": 16,
        "buttonsWithoutSignals": 3,
        "clickSignals": 106,
        "inputs": 37,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 72,
      "slug": "producao-documentos-enviados-para-aprovacao",
      "title": "Documentos enviados para aprovação",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-documentos-enviados-para-aprovacao_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-documentos-enviados-para-aprovacao_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "39 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 97725,
        "buttons": 188,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 18,
        "clickSignals": 177,
        "inputs": 55,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 73,
      "slug": "producao-historico-de-versoes",
      "title": "Histórico de versões",
      "module": "Produção Jurídica",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/producao/producao-historico-de-versoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/producao/producao-historico-de-versoes_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "26 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 81004,
        "buttons": 130,
        "anchors": 19,
        "deadAnchors": 19,
        "buttonsWithoutSignals": 5,
        "clickSignals": 132,
        "inputs": 41,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 74,
      "slug": "contratos-lista-de-contratos",
      "title": "Lista de contratos",
      "module": "Gestão de Contratos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-lista-de-contratos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-lista-de-contratos_v01.html",
      "score": 84,
      "visualScore": 92,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 94182,
        "buttons": 120,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 18,
        "clickSignals": 105,
        "inputs": 40,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 75,
      "slug": "contratos-ficha-de-contrato",
      "title": "Ficha de contrato",
      "module": "Gestão de Contratos",
      "type": "detail",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-ficha-de-contrato_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-ficha-de-contrato_v01.html",
      "score": 86,
      "visualScore": 90.5,
      "functionalScore": 95.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 87894,
        "buttons": 61,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 1,
        "clickSignals": 56,
        "inputs": 49,
        "tables": 4,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 76,
      "slug": "contratos-contratos-do-escritorio",
      "title": "Contratos do escritório",
      "module": "Gestão de Contratos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-contratos-do-escritorio_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-contratos-do-escritorio_v01.html",
      "score": 89,
      "visualScore": 97,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "6 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 80643,
        "buttons": 101,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 5,
        "clickSignals": 102,
        "inputs": 37,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 77,
      "slug": "contratos-contratos-de-clientes",
      "title": "Contratos de clientes",
      "module": "Gestão de Contratos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-contratos-de-clientes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-contratos-de-clientes_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "4 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 84934,
        "buttons": 88,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 8,
        "clickSignals": 83,
        "inputs": 51,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 78,
      "slug": "contratos-gestao-contratual",
      "title": "Gestão contratual",
      "module": "Gestão de Contratos",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-gestao-contratual_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-gestao-contratual_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 76640,
        "buttons": 72,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 0,
        "clickSignals": 75,
        "inputs": 39,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 79,
      "slug": "contratos-modelos-de-contrato",
      "title": "Modelos de contrato",
      "module": "Gestão de Contratos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-modelos-de-contrato_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-modelos-de-contrato_v01.html",
      "score": 84,
      "visualScore": 93.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 77065,
        "buttons": 130,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 14,
        "clickSignals": 117,
        "inputs": 51,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 80,
      "slug": "contratos-propostas-convertidas",
      "title": "Propostas convertidas",
      "module": "Gestão de Contratos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-propostas-convertidas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-propostas-convertidas_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "23 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 78436,
        "buttons": 114,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 5,
        "clickSignals": 116,
        "inputs": 39,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 81,
      "slug": "contratos-assinaturas",
      "title": "Assinaturas",
      "module": "Gestão de Contratos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-assinaturas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-assinaturas_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "6 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 66491,
        "buttons": 72,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 5,
        "clickSignals": 68,
        "inputs": 56,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 82,
      "slug": "contratos-reajustes",
      "title": "Reajustes",
      "module": "Gestão de Contratos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-reajustes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-reajustes_v01.html",
      "score": 90.5,
      "visualScore": 98.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 3,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 73619,
        "buttons": 75,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 17,
        "clickSignals": 60,
        "inputs": 47,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 83,
      "slug": "contratos-alertas-contratuais",
      "title": "Alertas contratuais",
      "module": "Gestão de Contratos",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/contratos/contratos-alertas-contratuais_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/contratos/contratos-alertas-contratuais_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "23 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 83270,
        "buttons": 112,
        "anchors": 17,
        "deadAnchors": 17,
        "buttonsWithoutSignals": 1,
        "clickSignals": 139,
        "inputs": 34,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 84,
      "slug": "crm-kanban-de-prospects",
      "title": "Kanban de prospects",
      "module": "CRM",
      "type": "kanban",
      "version": "v01",
      "path": "02-html-gerado/crm/crm-kanban-de-prospects_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/crm/crm-kanban-de-prospects_v01.html",
      "score": 86,
      "visualScore": 94,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        },
        {
          "severity": "P3",
          "category": "fidelidade",
          "code": "modulo-pouco-presente",
          "message": "Modulo da tela nao aparece de forma clara no conteudo visivel."
        }
      ],
      "metrics": {
        "bytes": 83529,
        "buttons": 111,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 12,
        "clickSignals": 109,
        "inputs": 36,
        "tables": 9,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 85,
      "slug": "crm-lista-de-prospects",
      "title": "Lista de prospects",
      "module": "CRM",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/crm/crm-lista-de-prospects_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/crm/crm-lista-de-prospects_v01.html",
      "score": 86,
      "visualScore": 94,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "31 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        },
        {
          "severity": "P3",
          "category": "fidelidade",
          "code": "modulo-pouco-presente",
          "message": "Modulo da tela nao aparece de forma clara no conteudo visivel."
        }
      ],
      "metrics": {
        "bytes": 102627,
        "buttons": 178,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 19,
        "clickSignals": 160,
        "inputs": 63,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 86,
      "slug": "crm-campanhas",
      "title": "Campanhas",
      "module": "CRM",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/crm/crm-campanhas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/crm/crm-campanhas_v01.html",
      "score": 79.5,
      "visualScore": 89,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 7,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "24 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        },
        {
          "severity": "P3",
          "category": "fidelidade",
          "code": "modulo-pouco-presente",
          "message": "Modulo da tela nao aparece de forma clara no conteudo visivel."
        }
      ],
      "metrics": {
        "bytes": 78617,
        "buttons": 128,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 4,
        "clickSignals": 126,
        "inputs": 48,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 87,
      "slug": "crm-conversas",
      "title": "Conversas",
      "module": "CRM",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/crm/crm-conversas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/crm/crm-conversas_v01.html",
      "score": 81,
      "visualScore": 89,
      "functionalScore": 92,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        },
        {
          "severity": "P3",
          "category": "fidelidade",
          "code": "modulo-pouco-presente",
          "message": "Modulo da tela nao aparece de forma clara no conteudo visivel."
        }
      ],
      "metrics": {
        "bytes": 90743,
        "buttons": 177,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 26,
        "clickSignals": 153,
        "inputs": 43,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 88,
      "slug": "crm-propostas",
      "title": "Propostas",
      "module": "CRM",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/crm/crm-propostas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/crm/crm-propostas_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "27 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        },
        {
          "severity": "P3",
          "category": "fidelidade",
          "code": "modulo-pouco-presente",
          "message": "Modulo da tela nao aparece de forma clara no conteudo visivel."
        }
      ],
      "metrics": {
        "bytes": 91867,
        "buttons": 145,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 5,
        "clickSignals": 153,
        "inputs": 48,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 89,
      "slug": "crm-parcerias",
      "title": "Parcerias",
      "module": "CRM",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/crm/crm-parcerias_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/crm/crm-parcerias_v01.html",
      "score": 81,
      "visualScore": 89,
      "functionalScore": 92,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "29 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        },
        {
          "severity": "P3",
          "category": "fidelidade",
          "code": "modulo-pouco-presente",
          "message": "Modulo da tela nao aparece de forma clara no conteudo visivel."
        }
      ],
      "metrics": {
        "bytes": 80831,
        "buttons": 142,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 17,
        "clickSignals": 131,
        "inputs": 59,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 90,
      "slug": "crm-portal-de-proposta",
      "title": "Portal de proposta",
      "module": "CRM",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/crm/crm-portal-de-proposta_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/crm/crm-portal-de-proposta_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "29 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "fidelidade",
          "code": "modulo-pouco-presente",
          "message": "Modulo da tela nao aparece de forma clara no conteudo visivel."
        }
      ],
      "metrics": {
        "bytes": 79641,
        "buttons": 143,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 8,
        "clickSignals": 143,
        "inputs": 45,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 4,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 91,
      "slug": "crm-automacoes-comerciais",
      "title": "Automações comerciais",
      "module": "CRM",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/crm/crm-automacoes-comerciais_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/crm/crm-automacoes-comerciais_v01.html",
      "score": 84.5,
      "visualScore": 94,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 7,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "20 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        },
        {
          "severity": "P3",
          "category": "fidelidade",
          "code": "modulo-pouco-presente",
          "message": "Modulo da tela nao aparece de forma clara no conteudo visivel."
        }
      ],
      "metrics": {
        "bytes": 83455,
        "buttons": 118,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 2,
        "clickSignals": 124,
        "inputs": 57,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 92,
      "slug": "crm-relatorios-comerciais",
      "title": "Relatórios comerciais",
      "module": "CRM",
      "type": "report",
      "version": "v01",
      "path": "02-html-gerado/crm/crm-relatorios-comerciais_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/crm/crm-relatorios-comerciais_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "4 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "fidelidade",
          "code": "modulo-pouco-presente",
          "message": "Modulo da tela nao aparece de forma clara no conteudo visivel."
        }
      ],
      "metrics": {
        "bytes": 80963,
        "buttons": 105,
        "anchors": 19,
        "deadAnchors": 19,
        "buttonsWithoutSignals": 0,
        "clickSignals": 107,
        "inputs": 59,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 93,
      "slug": "comunicacoes-caixa-inteligente",
      "title": "Caixa Inteligente",
      "module": "Comunicações",
      "type": "inbox",
      "version": "v01",
      "path": "02-html-gerado/comunicacoes/comunicacoes-caixa-inteligente_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/comunicacoes/comunicacoes-caixa-inteligente_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 75028,
        "buttons": 58,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 0,
        "clickSignals": 69,
        "inputs": 29,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 94,
      "slug": "comunicacoes-e-mails",
      "title": "E-mails",
      "module": "Comunicações",
      "type": "inbox",
      "version": "v01",
      "path": "02-html-gerado/comunicacoes/comunicacoes-e-mails_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/comunicacoes/comunicacoes-e-mails_v01.html",
      "score": 79,
      "visualScore": 97,
      "functionalScore": 82,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 69505,
        "buttons": 79,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 49,
        "clickSignals": 48,
        "inputs": 22,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 95,
      "slug": "comunicacoes-whatsapp",
      "title": "WhatsApp",
      "module": "Comunicações",
      "type": "inbox",
      "version": "v01",
      "path": "02-html-gerado/comunicacoes/comunicacoes-whatsapp_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/comunicacoes/comunicacoes-whatsapp_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        }
      ],
      "metrics": {
        "bytes": 88367,
        "buttons": 108,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 18,
        "clickSignals": 92,
        "inputs": 41,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 96,
      "slug": "comunicacoes-conversas-por-pessoa-processo",
      "title": "Conversas por pessoa/processo",
      "module": "Comunicações",
      "type": "inbox",
      "version": "v01",
      "path": "02-html-gerado/comunicacoes/comunicacoes-conversas-por-pessoa-processo_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/comunicacoes/comunicacoes-conversas-por-pessoa-processo_v01.html",
      "score": 87.5,
      "visualScore": 92,
      "functionalScore": 95.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 62730,
        "buttons": 67,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 0,
        "clickSignals": 78,
        "inputs": 51,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista",
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 97,
      "slug": "comunicacoes-fila-de-envios",
      "title": "Fila de envios",
      "module": "Comunicações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/comunicacoes/comunicacoes-fila-de-envios_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/comunicacoes/comunicacoes-fila-de-envios_v01.html",
      "score": 89,
      "visualScore": 97,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 54725,
        "buttons": 81,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 18,
        "clickSignals": 75,
        "inputs": 32,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 98,
      "slug": "comunicacoes-modelos-de-mensagens",
      "title": "Modelos de mensagens",
      "module": "Comunicações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/comunicacoes/comunicacoes-modelos-de-mensagens_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/comunicacoes/comunicacoes-modelos-de-mensagens_v01.html",
      "score": 90.5,
      "visualScore": 97,
      "functionalScore": 93.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 3,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 81648,
        "buttons": 139,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 15,
        "clickSignals": 135,
        "inputs": 47,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 99,
      "slug": "comunicacoes-regras-de-comunicacao",
      "title": "Regras de comunicação",
      "module": "Comunicações",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/comunicacoes/comunicacoes-regras-de-comunicacao_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/comunicacoes/comunicacoes-regras-de-comunicacao_v01.html",
      "score": 71,
      "visualScore": 90.5,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 66787,
        "buttons": 71,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 33,
        "clickSignals": 46,
        "inputs": 18,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 100,
      "slug": "comunicacoes-webhooks-recebidos",
      "title": "Webhooks recebidos",
      "module": "Comunicações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/comunicacoes/comunicacoes-webhooks-recebidos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/comunicacoes/comunicacoes-webhooks-recebidos_v01.html",
      "score": 82.5,
      "visualScore": 90.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 76318,
        "buttons": 99,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 17,
        "clickSignals": 93,
        "inputs": 54,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 101,
      "slug": "comunicacoes-auditoria-de-comunicacoes",
      "title": "Auditoria de comunicações",
      "module": "Comunicações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/comunicacoes/comunicacoes-auditoria-de-comunicacoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/comunicacoes/comunicacoes-auditoria-de-comunicacoes_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "33 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 101624,
        "buttons": 171,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 20,
        "clickSignals": 152,
        "inputs": 48,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 102,
      "slug": "financeiro-dashboard-financeiro",
      "title": "Dashboard financeiro",
      "module": "Financeiro",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-dashboard-financeiro_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-dashboard-financeiro_v01.html",
      "score": 92.5,
      "visualScore": 95.5,
      "functionalScore": 97,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 0,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 75239,
        "buttons": 118,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 18,
        "clickSignals": 100,
        "inputs": 33,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 103,
      "slug": "financeiro-faturas",
      "title": "Faturas",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-faturas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-faturas_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "13 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 88169,
        "buttons": 101,
        "anchors": 18,
        "deadAnchors": 18,
        "buttonsWithoutSignals": 5,
        "clickSignals": 111,
        "inputs": 46,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 104,
      "slug": "financeiro-receitas",
      "title": "Receitas",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-receitas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-receitas_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "23 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 90310,
        "buttons": 121,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 2,
        "clickSignals": 119,
        "inputs": 41,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 105,
      "slug": "financeiro-despesas",
      "title": "Despesas",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-despesas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-despesas_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "20 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 78715,
        "buttons": 133,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 16,
        "clickSignals": 119,
        "inputs": 35,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 106,
      "slug": "financeiro-custas-despesas-processuais",
      "title": "Custas/despesas processuais",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-custas-despesas-processuais_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-custas-despesas-processuais_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "17 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 69162,
        "buttons": 89,
        "anchors": 10,
        "deadAnchors": 10,
        "buttonsWithoutSignals": 6,
        "clickSignals": 84,
        "inputs": 47,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 107,
      "slug": "financeiro-honorarios-por-processo-cliente",
      "title": "Honorários por processo/cliente",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-honorarios-por-processo-cliente_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-honorarios-por-processo-cliente_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 74190,
        "buttons": 114,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 4,
        "clickSignals": 116,
        "inputs": 41,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 108,
      "slug": "financeiro-honorarios-recorrentes",
      "title": "Honorários recorrentes",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-honorarios-recorrentes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-honorarios-recorrentes_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "23 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 58085,
        "buttons": 107,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 4,
        "clickSignals": 104,
        "inputs": 26,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 109,
      "slug": "financeiro-honorarios-de-exito",
      "title": "Honorários de êxito",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-honorarios-de-exito_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-honorarios-de-exito_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 79435,
        "buttons": 111,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 7,
        "clickSignals": 110,
        "inputs": 59,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 110,
      "slug": "financeiro-retainers",
      "title": "Retainers",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-retainers_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-retainers_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "32 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 84831,
        "buttons": 145,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 4,
        "clickSignals": 142,
        "inputs": 41,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 111,
      "slug": "financeiro-reembolsos",
      "title": "Reembolsos",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-reembolsos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-reembolsos_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "31 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 93169,
        "buttons": 164,
        "anchors": 18,
        "deadAnchors": 18,
        "buttonsWithoutSignals": 5,
        "clickSignals": 161,
        "inputs": 55,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 112,
      "slug": "financeiro-recibos-e-notas-fiscais-quando-integrado",
      "title": "Recibos e notas fiscais, quando integrado",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-recibos-e-notas-fiscais-quando-integrado_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-recibos-e-notas-fiscais-quando-integrado_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "17 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 72983,
        "buttons": 104,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 2,
        "clickSignals": 104,
        "inputs": 37,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 4,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 113,
      "slug": "financeiro-conciliacao-de-cobrancas",
      "title": "Conciliação de cobranças",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-conciliacao-de-cobrancas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-conciliacao-de-cobrancas_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 84911,
        "buttons": 134,
        "anchors": 17,
        "deadAnchors": 17,
        "buttonsWithoutSignals": 2,
        "clickSignals": 134,
        "inputs": 52,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 114,
      "slug": "financeiro-timesheet-faturavel",
      "title": "Timesheet faturável",
      "module": "Financeiro",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-timesheet-faturavel_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-timesheet-faturavel_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "21 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 83211,
        "buttons": 128,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 3,
        "clickSignals": 127,
        "inputs": 42,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 115,
      "slug": "financeiro-integracao-asaas",
      "title": "Integração Asaas",
      "module": "Financeiro",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-integracao-asaas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-integracao-asaas_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "16 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 78509,
        "buttons": 93,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 1,
        "clickSignals": 95,
        "inputs": 42,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 116,
      "slug": "financeiro-relatorios-financeiros",
      "title": "Relatórios financeiros",
      "module": "Financeiro",
      "type": "report",
      "version": "v01",
      "path": "02-html-gerado/financeiro/financeiro-relatorios-financeiros_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/financeiro/financeiro-relatorios-financeiros_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "21 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 97047,
        "buttons": 130,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 1,
        "clickSignals": 131,
        "inputs": 25,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 117,
      "slug": "chat-ia-chat-principal",
      "title": "Chat principal",
      "module": "Chat com I.A.",
      "type": "chat",
      "version": "v01",
      "path": "02-html-gerado/chat-ia/chat-ia-chat-principal_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/chat-ia/chat-ia-chat-principal_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 69807,
        "buttons": 69,
        "anchors": 16,
        "deadAnchors": 16,
        "buttonsWithoutSignals": 0,
        "clickSignals": 75,
        "inputs": 13,
        "tables": 7,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 118,
      "slug": "chat-ia-agentes",
      "title": "Agentes",
      "module": "Chat com I.A.",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/chat-ia/chat-ia-agentes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/chat-ia/chat-ia-agentes_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 79130,
        "buttons": 119,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 5,
        "clickSignals": 116,
        "inputs": 48,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 119,
      "slug": "chat-ia-biblioteca-de-prompts",
      "title": "Biblioteca de prompts",
      "module": "Chat com I.A.",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/chat-ia/chat-ia-biblioteca-de-prompts_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/chat-ia/chat-ia-biblioteca-de-prompts_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "32 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 85408,
        "buttons": 156,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 19,
        "clickSignals": 149,
        "inputs": 41,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 120,
      "slug": "chat-ia-geradores-de-prompts",
      "title": "Geradores de prompts",
      "module": "Chat com I.A.",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/chat-ia/chat-ia-geradores-de-prompts_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/chat-ia/chat-ia-geradores-de-prompts_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "5 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 87681,
        "buttons": 116,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 6,
        "clickSignals": 122,
        "inputs": 45,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 121,
      "slug": "chat-ia-arquivos-de-trabalho",
      "title": "Arquivos de trabalho",
      "module": "Chat com I.A.",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/chat-ia/chat-ia-arquivos-de-trabalho_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/chat-ia/chat-ia-arquivos-de-trabalho_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "17 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 73608,
        "buttons": 122,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 5,
        "clickSignals": 122,
        "inputs": 32,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 122,
      "slug": "chat-ia-contextos-salvos",
      "title": "Contextos salvos",
      "module": "Chat com I.A.",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/chat-ia/chat-ia-contextos-salvos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/chat-ia/chat-ia-contextos-salvos_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 72727,
        "buttons": 118,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 2,
        "clickSignals": 120,
        "inputs": 53,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 123,
      "slug": "chat-ia-historico",
      "title": "Histórico",
      "module": "Chat com I.A.",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/chat-ia/chat-ia-historico_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/chat-ia/chat-ia-historico_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "6 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 68260,
        "buttons": 113,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 5,
        "clickSignals": 113,
        "inputs": 39,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 124,
      "slug": "chat-ia-acoes-rapidas",
      "title": "Ações rápidas",
      "module": "Chat com I.A.",
      "type": "chat",
      "version": "v01",
      "path": "02-html-gerado/chat-ia/chat-ia-acoes-rapidas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/chat-ia/chat-ia-acoes-rapidas_v01.html",
      "score": 84,
      "visualScore": 92,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "18 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 94731,
        "buttons": 141,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 24,
        "clickSignals": 119,
        "inputs": 26,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 125,
      "slug": "automacoes-painel-de-automacoes",
      "title": "Painel de automações",
      "module": "Automações",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/automacoes/automacoes-painel-de-automacoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/automacoes/automacoes-painel-de-automacoes_v01.html",
      "score": 89,
      "visualScore": 92,
      "functionalScore": 97,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 80541,
        "buttons": 129,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 13,
        "clickSignals": 118,
        "inputs": 22,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 126,
      "slug": "automacoes-receitas-de-automacao",
      "title": "Receitas de automação",
      "module": "Automações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/automacoes/automacoes-receitas-de-automacao_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/automacoes/automacoes-receitas-de-automacao_v01.html",
      "score": 84,
      "visualScore": 92,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "23 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 83259,
        "buttons": 113,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 4,
        "clickSignals": 129,
        "inputs": 43,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 127,
      "slug": "automacoes-jobs-em-execucao",
      "title": "Jobs em execução",
      "module": "Automações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/automacoes/automacoes-jobs-em-execucao_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/automacoes/automacoes-jobs-em-execucao_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "6 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 82697,
        "buttons": 96,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 6,
        "clickSignals": 92,
        "inputs": 42,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 128,
      "slug": "automacoes-aprovacoes-pendentes",
      "title": "Aprovações pendentes",
      "module": "Automações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/automacoes/automacoes-aprovacoes-pendentes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/automacoes/automacoes-aprovacoes-pendentes_v01.html",
      "score": 87,
      "visualScore": 95,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 2,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "22 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        }
      ],
      "metrics": {
        "bytes": 57756,
        "buttons": 102,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 2,
        "clickSignals": 100,
        "inputs": 36,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 129,
      "slug": "automacoes-logs",
      "title": "Logs",
      "module": "Automações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/automacoes/automacoes-logs_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/automacoes/automacoes-logs_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "5 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 95058,
        "buttons": 133,
        "anchors": 19,
        "deadAnchors": 19,
        "buttonsWithoutSignals": 5,
        "clickSignals": 143,
        "inputs": 41,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 130,
      "slug": "automacoes-webhooks",
      "title": "Webhooks",
      "module": "Automações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/automacoes/automacoes-webhooks_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/automacoes/automacoes-webhooks_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "25 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 81855,
        "buttons": 119,
        "anchors": 12,
        "deadAnchors": 12,
        "buttonsWithoutSignals": 5,
        "clickSignals": 116,
        "inputs": 38,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 131,
      "slug": "automacoes-robos-assistidos",
      "title": "Robôs assistidos",
      "module": "Automações",
      "type": "list",
      "version": "v01",
      "path": "02-html-gerado/automacoes/automacoes-robos-assistidos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/automacoes/automacoes-robos-assistidos_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "26 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 72499,
        "buttons": 126,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 4,
        "clickSignals": 123,
        "inputs": 29,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 132,
      "slug": "automacoes-regras",
      "title": "Regras",
      "module": "Automações",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/automacoes/automacoes-regras_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/automacoes/automacoes-regras_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "19 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 71836,
        "buttons": 99,
        "anchors": 21,
        "deadAnchors": 21,
        "buttonsWithoutSignals": 2,
        "clickSignals": 117,
        "inputs": 25,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 133,
      "slug": "relatorios-dashboard-executivo",
      "title": "Dashboard executivo",
      "module": "Relatórios",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/relatorios/relatorios-dashboard-executivo_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/relatorios/relatorios-dashboard-executivo_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "15 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 74801,
        "buttons": 83,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 85,
        "inputs": 24,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 134,
      "slug": "relatorios-bi-juridico",
      "title": "BI jurídico",
      "module": "Relatórios",
      "type": "report",
      "version": "v01",
      "path": "02-html-gerado/relatorios/relatorios-bi-juridico_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/relatorios/relatorios-bi-juridico_v01.html",
      "score": 89,
      "visualScore": 95.5,
      "functionalScore": 93.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "21 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 92381,
        "buttons": 139,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 16,
        "clickSignals": 140,
        "inputs": 21,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 135,
      "slug": "relatorios-bi-financeiro",
      "title": "BI financeiro",
      "module": "Relatórios",
      "type": "report",
      "version": "v01",
      "path": "02-html-gerado/relatorios/relatorios-bi-financeiro_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/relatorios/relatorios-bi-financeiro_v01.html",
      "score": 84,
      "visualScore": 93.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "23 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 64366,
        "buttons": 84,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 4,
        "clickSignals": 82,
        "inputs": 25,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 136,
      "slug": "relatorios-bi-comercial",
      "title": "BI comercial",
      "module": "Relatórios",
      "type": "report",
      "version": "v01",
      "path": "02-html-gerado/relatorios/relatorios-bi-comercial_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/relatorios/relatorios-bi-comercial_v01.html",
      "score": 89,
      "visualScore": 97,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "25 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 80624,
        "buttons": 119,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 1,
        "clickSignals": 119,
        "inputs": 39,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 137,
      "slug": "relatorios-produtividade",
      "title": "Produtividade",
      "module": "Relatórios",
      "type": "report",
      "version": "v01",
      "path": "02-html-gerado/relatorios/relatorios-produtividade_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/relatorios/relatorios-produtividade_v01.html",
      "score": 85.5,
      "visualScore": 93.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 3,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "24 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 61469,
        "buttons": 78,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 0,
        "clickSignals": 78,
        "inputs": 31,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 138,
      "slug": "relatorios-relatorios-customizados",
      "title": "Relatórios customizados",
      "module": "Relatórios",
      "type": "report",
      "version": "v01",
      "path": "02-html-gerado/relatorios/relatorios-relatorios-customizados_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/relatorios/relatorios-relatorios-customizados_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 60230,
        "buttons": 62,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 64,
        "inputs": 15,
        "tables": 3,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 139,
      "slug": "relatorios-exportacoes",
      "title": "Exportações",
      "module": "Relatórios",
      "type": "report",
      "version": "v01",
      "path": "02-html-gerado/relatorios/relatorios-exportacoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/relatorios/relatorios-exportacoes_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 68055,
        "buttons": 67,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 2,
        "clickSignals": 75,
        "inputs": 30,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 140,
      "slug": "administracao-visao-administrativa",
      "title": "Visão administrativa",
      "module": "Administração",
      "type": "dashboard",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-visao-administrativa_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-visao-administrativa_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "16 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 76536,
        "buttons": 91,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 6,
        "clickSignals": 89,
        "inputs": 37,
        "tables": 3,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 141,
      "slug": "administracao-escritorio",
      "title": "Escritório",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-escritorio_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-escritorio_v01.html",
      "score": 85.5,
      "visualScore": 93.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 3,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 74775,
        "buttons": 101,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 18,
        "clickSignals": 94,
        "inputs": 42,
        "tables": 3,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 2,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 142,
      "slug": "administracao-usuarios",
      "title": "Usuários",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-usuarios_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-usuarios_v01.html",
      "score": 84,
      "visualScore": 93.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "13 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 64916,
        "buttons": 78,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 92,
        "inputs": 39,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 143,
      "slug": "administracao-equipes",
      "title": "Equipes",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-equipes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-equipes_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 78835,
        "buttons": 97,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 9,
        "clickSignals": 118,
        "inputs": 32,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 144,
      "slug": "administracao-perfis-e-permissoes",
      "title": "Perfis e permissões",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-perfis-e-permissoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-perfis-e-permissoes_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "9 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        }
      ],
      "metrics": {
        "bytes": 76898,
        "buttons": 95,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 0,
        "clickSignals": 100,
        "inputs": 47,
        "tables": 3,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 145,
      "slug": "administracao-seguranca-e-2fa",
      "title": "Segurança e 2FA",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-seguranca-e-2fa_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-seguranca-e-2fa_v01.html",
      "score": 84,
      "visualScore": 93.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 74666,
        "buttons": 54,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 63,
        "inputs": 36,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 146,
      "slug": "administracao-certificado-digital",
      "title": "Certificado digital",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-certificado-digital_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-certificado-digital_v01.html",
      "score": 77.5,
      "visualScore": 97,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 72869,
        "buttons": 67,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 52,
        "clickSignals": 48,
        "inputs": 37,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 147,
      "slug": "administracao-integracoes",
      "title": "Integrações",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-integracoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-integracoes_v01.html",
      "score": 84,
      "visualScore": 92,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "20 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 76854,
        "buttons": 105,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 28,
        "clickSignals": 82,
        "inputs": 33,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 148,
      "slug": "administracao-e-mails-e-notificacoes",
      "title": "E-mails e notificações",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-e-mails-e-notificacoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-e-mails-e-notificacoes_v01.html",
      "score": 84,
      "visualScore": 92,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 56343,
        "buttons": 94,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 27,
        "clickSignals": 67,
        "inputs": 30,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 149,
      "slug": "administracao-whatsapp",
      "title": "WhatsApp",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-whatsapp_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-whatsapp_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        }
      ],
      "metrics": {
        "bytes": 90899,
        "buttons": 129,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 0,
        "clickSignals": 137,
        "inputs": 49,
        "tables": 3,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 150,
      "slug": "administracao-preferencias-de-avisos",
      "title": "Preferências de avisos",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-preferencias-de-avisos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-preferencias-de-avisos_v01.html",
      "score": 84,
      "visualScore": 93.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "10 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 68750,
        "buttons": 75,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 80,
        "inputs": 31,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": []
      }
    },
    {
      "number": 151,
      "slug": "administracao-escalonamento-de-alertas",
      "title": "Escalonamento de alertas",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-escalonamento-de-alertas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-escalonamento-de-alertas_v01.html",
      "score": 76,
      "visualScore": 95.5,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 80187,
        "buttons": 64,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 42,
        "clickSignals": 45,
        "inputs": 38,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 152,
      "slug": "administracao-cloud-documents",
      "title": "Cloud documents",
      "module": "Administração",
      "type": "explorer",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-cloud-documents_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-cloud-documents_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "11 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 74470,
        "buttons": 69,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 0,
        "clickSignals": 81,
        "inputs": 33,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 153,
      "slug": "administracao-calendarios",
      "title": "Calendários",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-calendarios_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-calendarios_v01.html",
      "score": 89,
      "visualScore": 98.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 78012,
        "buttons": 82,
        "anchors": 15,
        "deadAnchors": 15,
        "buttonsWithoutSignals": 0,
        "clickSignals": 93,
        "inputs": 44,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 154,
      "slug": "administracao-tribunais-e-consultas",
      "title": "Tribunais e consultas",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-tribunais-e-consultas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-tribunais-e-consultas_v01.html",
      "score": 71,
      "visualScore": 90.5,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cnj realista."
        }
      ],
      "metrics": {
        "bytes": 77781,
        "buttons": 45,
        "anchors": 16,
        "deadAnchors": 16,
        "buttonsWithoutSignals": 29,
        "clickSignals": 37,
        "inputs": 37,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista",
          "cnj realista"
        ]
      }
    },
    {
      "number": 155,
      "slug": "administracao-modelos-de-documentos",
      "title": "Modelos de documentos",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-modelos-de-documentos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-modelos-de-documentos_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 75911,
        "buttons": 60,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 26,
        "clickSignals": 48,
        "inputs": 33,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 156,
      "slug": "administracao-atividades-predefinidas",
      "title": "Atividades predefinidas",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-atividades-predefinidas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-atividades-predefinidas_v01.html",
      "score": 71,
      "visualScore": 90.5,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "5 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 85111,
        "buttons": 69,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 41,
        "clickSignals": 54,
        "inputs": 26,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 157,
      "slug": "administracao-regras-de-automacao",
      "title": "Regras de automação",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-regras-de-automacao_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-regras-de-automacao_v01.html",
      "score": 87.5,
      "visualScore": 97,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "4 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 81768,
        "buttons": 80,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 1,
        "clickSignals": 93,
        "inputs": 31,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 158,
      "slug": "administracao-logs-e-auditoria",
      "title": "Logs e auditoria",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-logs-e-auditoria_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-logs-e-auditoria_v01.html",
      "score": 72.5,
      "visualScore": 92,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 68518,
        "buttons": 45,
        "anchors": 21,
        "deadAnchors": 21,
        "buttonsWithoutSignals": 25,
        "clickSignals": 33,
        "inputs": 18,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 159,
      "slug": "administracao-dispositivos-conectados",
      "title": "Dispositivos conectados",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-dispositivos-conectados_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-dispositivos-conectados_v01.html",
      "score": 72.5,
      "visualScore": 92,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 89051,
        "buttons": 76,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 36,
        "clickSignals": 72,
        "inputs": 25,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 160,
      "slug": "administracao-webhooks-recebidos",
      "title": "Webhooks recebidos",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-webhooks-recebidos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-webhooks-recebidos_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        }
      ],
      "metrics": {
        "bytes": 80946,
        "buttons": 61,
        "anchors": 18,
        "deadAnchors": 18,
        "buttonsWithoutSignals": 11,
        "clickSignals": 47,
        "inputs": 31,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 161,
      "slug": "administracao-fila-de-reprocessamento",
      "title": "Fila de reprocessamento",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-fila-de-reprocessamento_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-fila-de-reprocessamento_v01.html",
      "score": 81,
      "visualScore": 90.5,
      "functionalScore": 90.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "8 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cnj realista."
        }
      ],
      "metrics": {
        "bytes": 65920,
        "buttons": 70,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 0,
        "clickSignals": 70,
        "inputs": 24,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cnj realista"
        ]
      }
    },
    {
      "number": 162,
      "slug": "administracao-custos-e-limites-de-integracoes",
      "title": "Custos e limites de integrações",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-custos-e-limites-de-integracoes_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-custos-e-limites-de-integracoes_v01.html",
      "score": 72.5,
      "visualScore": 90.5,
      "functionalScore": 82,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista."
        }
      ],
      "metrics": {
        "bytes": 83644,
        "buttons": 82,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 68,
        "clickSignals": 37,
        "inputs": 41,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": [
          "telefone realista"
        ]
      }
    },
    {
      "number": 163,
      "slug": "administracao-retencao-e-descarte",
      "title": "Retenção e descarte",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-retencao-e-descarte_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-retencao-e-descarte_v01.html",
      "score": 74,
      "visualScore": 92,
      "functionalScore": 82,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 77916,
        "buttons": 76,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 47,
        "clickSignals": 45,
        "inputs": 29,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 164,
      "slug": "administracao-legal-hold",
      "title": "Legal hold",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-legal-hold_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-legal-hold_v01.html",
      "score": 92.5,
      "visualScore": 97,
      "functionalScore": 95.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 0,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 86519,
        "buttons": 94,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 105,
        "inputs": 53,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 2,
        "dataRisks": []
      }
    },
    {
      "number": 165,
      "slug": "administracao-backup-e-restauracao",
      "title": "Backup e restauração",
      "module": "Administração",
      "type": "settings",
      "version": "v01",
      "path": "02-html-gerado/administracao/administracao-backup-e-restauracao_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/administracao/administracao-backup-e-restauracao_v01.html",
      "score": 79,
      "visualScore": 97,
      "functionalScore": 82,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 1,
      "p3Count": 4,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        }
      ],
      "metrics": {
        "bytes": 73320,
        "buttons": 83,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 57,
        "clickSignals": 37,
        "inputs": 32,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": []
      }
    },
    {
      "number": 166,
      "slug": "portal-pagina-publica-de-proposta",
      "title": "Página pública de proposta",
      "module": "Portal do Cliente",
      "type": "portal",
      "version": "v01",
      "path": "02-html-gerado/portal/portal-pagina-publica-de-proposta_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/portal/portal-pagina-publica-de-proposta_v01.html",
      "score": 87.5,
      "visualScore": 95.5,
      "functionalScore": 92,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 64769,
        "buttons": 75,
        "anchors": 0,
        "deadAnchors": 0,
        "buttonsWithoutSignals": 13,
        "clickSignals": 62,
        "inputs": 31,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 167,
      "slug": "portal-pagina-de-status-do-servico",
      "title": "Página de status do serviço",
      "module": "Portal do Cliente",
      "type": "portal",
      "version": "v01",
      "path": "02-html-gerado/portal/portal-pagina-de-status-do-servico_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/portal/portal-pagina-de-status-do-servico_v01.html",
      "score": 82.5,
      "visualScore": 92,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 2,
      "p3Count": 5,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "13 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 80441,
        "buttons": 96,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 1,
        "clickSignals": 97,
        "inputs": 15,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": true,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 168,
      "slug": "portal-upload-de-documentos",
      "title": "Upload de documentos",
      "module": "Portal do Cliente",
      "type": "portal",
      "version": "v01",
      "path": "02-html-gerado/portal/portal-upload-de-documentos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/portal/portal-upload-de-documentos_v01.html",
      "score": 71,
      "visualScore": 90.5,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 2,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "2 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P2",
          "category": "design",
          "code": "paleta-fora-do-dossie",
          "message": "Paleta nao demonstra claramente navy/grafite com dourado e azul."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: telefone realista, cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 82195,
        "buttons": 47,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 31,
        "clickSignals": 34,
        "inputs": 27,
        "tables": 1,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": false,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 2,
        "fixedWide": 1,
        "dataRisks": [
          "telefone realista",
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 169,
      "slug": "portal-visualizacao-de-contratos",
      "title": "Visualização de contratos",
      "module": "Portal do Cliente",
      "type": "portal",
      "version": "v01",
      "path": "02-html-gerado/portal/portal-visualizacao-de-contratos_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/portal/portal-visualizacao-de-contratos_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "15 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 73849,
        "buttons": 74,
        "anchors": 13,
        "deadAnchors": 13,
        "buttonsWithoutSignals": 0,
        "clickSignals": 81,
        "inputs": 17,
        "tables": 2,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "confianca",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 170,
      "slug": "portal-visualizacao-de-faturas",
      "title": "Visualização de faturas",
      "module": "Portal do Cliente",
      "type": "portal",
      "version": "v01",
      "path": "02-html-gerado/portal/portal-visualizacao-de-faturas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/portal/portal-visualizacao-de-faturas_v01.html",
      "score": 86,
      "visualScore": 95.5,
      "functionalScore": 90.5,
      "verdict": "Bom para revisao manual",
      "p0Count": 0,
      "p1Count": 0,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "1 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 87053,
        "buttons": 66,
        "anchors": 11,
        "deadAnchors": 11,
        "buttonsWithoutSignals": 1,
        "clickSignals": 76,
        "inputs": 22,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 0,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    },
    {
      "number": 171,
      "slug": "portal-mensagens-basicas",
      "title": "Mensagens básicas",
      "module": "Portal do Cliente",
      "type": "portal",
      "version": "v01",
      "path": "02-html-gerado/portal/portal-mensagens-basicas_v01.html",
      "absPath": "<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19/02-html-gerado/portal/portal-mensagens-basicas_v01.html",
      "score": 76,
      "visualScore": 95.5,
      "functionalScore": 80.5,
      "verdict": "Revisar fino",
      "p0Count": 0,
      "p1Count": 1,
      "p2Count": 1,
      "p3Count": 6,
      "issues": [
        {
          "severity": "P1",
          "category": "botoes",
          "code": "botoes-sem-acao-evidente",
          "message": "Muitos botoes nao exibem sinal estatico de acao, handler, alvo, drawer ou formulario."
        },
        {
          "severity": "P3",
          "category": "botoes",
          "code": "links-mortos",
          "message": "Muitos links usam #, vazio ou javascript:."
        },
        {
          "severity": "P2",
          "category": "acessibilidade",
          "code": "icone-sem-label",
          "message": "3 botoes icon-only sem aria-label/title."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "foco-fraco",
          "message": "Foco de teclado nao esta claramente protegido por :focus-visible."
        },
        {
          "severity": "P3",
          "category": "acessibilidade",
          "code": "sem-reduced-motion",
          "message": "Ha animacoes/transicoes sem prefers-reduced-motion."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "fonte-fora-do-padrao",
          "message": "Nao foi detectada Inter/SF/Segoe/system-ui como base tipografica."
        },
        {
          "severity": "P3",
          "category": "design",
          "code": "raio-excessivo",
          "message": "Muitos border-radius acima de 8px; conferir se virou SaaS generico arredondado."
        },
        {
          "severity": "P3",
          "category": "dados",
          "code": "dados-realistas",
          "message": "Possiveis dados realistas detectados: cpf/cnpj realista."
        }
      ],
      "metrics": {
        "bytes": 67681,
        "buttons": 60,
        "anchors": 14,
        "deadAnchors": 14,
        "buttonsWithoutSignals": 34,
        "clickSignals": 46,
        "inputs": 8,
        "tables": 0,
        "forms": 0,
        "images": 0,
        "externalResources": 0,
        "externalCalls": 0,
        "stateGroups": [
          "loading/skeleton",
          "empty/no-result",
          "error/failure",
          "pending/approval",
          "permission/security",
          "dry-run/simulation"
        ],
        "interactionGroups": [
          "drawer/sheet",
          "modal/dialog",
          "wizard/steps",
          "tabs/accordions",
          "toast/notice"
        ],
        "auditGroups": [
          "fontes/citacoes",
          "vinculos",
          "permissoes",
          "auditoria",
          "aprovacao humana"
        ],
        "hasDarkPalette": true,
        "hasGold": true,
        "hasBlue": true,
        "hasPremiumFont": false,
        "mediaQueries": 3,
        "fixedWide": 1,
        "dataRisks": [
          "cpf/cnpj realista"
        ]
      }
    }
  ]
};
