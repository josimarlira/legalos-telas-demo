URL: https://chatgpt.com/c/6a397e0f-e7b0-83e9-bb89-802397147f67
TITLE: Página pública proposta
NUMBER: 166
SLUG: portal-pagina-publica-de-proposta

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS - Página pública de proposta</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1626;
      --panel:#101b2d;
      --panel-2:#121f34;
      --panel-3:#16243b;
      --line:rgba(255,255,255,.10);
      --line-2:rgba(197,160,33,.25);
      --text:#edf3fb;
      --muted:#9fb0c5;
      --muted-2:#6f8198;
      --gold:#c5a021;
      --gold-2:#ecd27a;
      --blue:#4da3ff;
      --blue-2:#7ec0ff;
      --green:#35c486;
      --yellow:#e3b341;
      --red:#ef6b73;
      --purple:#a982ff;
      --shadow:0 18px 55px rgba(0,0,0,.32);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:276px;
      --topbar:72px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html,body{margin:0;min-height:100%;background:var(--bg);color:var(--text);font-family:var(--font)}
    body{
      background:
        radial-gradient(circle at top left, rgba(77,163,255,.13), transparent 34rem),
        radial-gradient(circle at 80% 10%, rgba(197,160,33,.10), transparent 26rem),
        linear-gradient(135deg, #06101e 0%, #0a1321 42%, #060b14 100%);
      overflow-x:hidden;
    }
    button,input,textarea,select{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}

    .app{min-height:100vh;display:grid;grid-template-columns:var(--sidebar) 1fr}
    .sidebar{
      position:fixed;inset:0 auto 0 0;width:var(--sidebar);
      background:linear-gradient(180deg, rgba(9,18,32,.97), rgba(7,12,22,.98));
      border-right:1px solid var(--line);padding:20px 16px;z-index:20;
    }
    .brand{display:flex;align-items:center;gap:12px;padding:8px 8px 20px;border-bottom:1px solid var(--line)}
    .brand-mark{
      width:40px;height:40px;border-radius:14px;
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(77,163,255,.72));
      display:grid;place-items:center;color:#07111f;font-weight:900;letter-spacing:-.08em;
      box-shadow:0 10px 28px rgba(197,160,33,.17);
    }
    .brand strong{display:block;font-size:16px;letter-spacing:.01em}
    .brand small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
    .nav{padding:18px 0 10px;display:flex;flex-direction:column;gap:4px}
    .nav button{
      width:100%;border:0;background:transparent;color:var(--muted);border-radius:12px;
      padding:11px 12px;display:flex;gap:10px;align-items:center;text-align:left;
    }
    .nav button:hover{background:rgba(255,255,255,.05);color:var(--text)}
    .nav button.active{
      color:var(--text);background:linear-gradient(90deg, rgba(197,160,33,.18), rgba(77,163,255,.08));
      border:1px solid rgba(197,160,33,.18);
    }
    .nav .dot{width:8px;height:8px;border-radius:99px;background:var(--muted-2)}
    .nav .active .dot{background:var(--gold);box-shadow:0 0 0 4px rgba(197,160,33,.12)}
    .sidebar-card{
      margin-top:16px;padding:14px;border:1px solid var(--line);border-radius:16px;
      background:rgba(255,255,255,.035);
    }
    .sidebar-card span{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted-2)}
    .sidebar-card p{margin:8px 0 12px;color:var(--muted);font-size:13px;line-height:1.45}
    .mini-progress{height:8px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}
    .mini-progress i{display:block;width:62%;height:100%;background:linear-gradient(90deg,var(--gold),var(--blue))}

    .main{grid-column:2;min-width:0}
    .topbar{
      position:sticky;top:0;height:var(--topbar);z-index:15;
      display:flex;align-items:center;gap:14px;padding:14px 24px;
      background:rgba(7,17,31,.82);backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
    }
    .mobile-menu{display:none}
    .search{
      flex:1;min-width:160px;height:42px;border:1px solid var(--line);background:rgba(255,255,255,.045);
      border-radius:14px;display:flex;align-items:center;gap:10px;padding:0 13px;color:var(--muted);
    }
    .search input{width:100%;background:transparent;border:0;outline:0;color:var(--text)}
    .top-actions{display:flex;align-items:center;gap:9px}
    .icon-btn,.primary-btn,.ghost-btn,.danger-btn{
      border-radius:13px;border:1px solid var(--line);height:40px;padding:0 13px;color:var(--text);
      background:rgba(255,255,255,.045);display:inline-flex;align-items:center;gap:8px;
    }
    .icon-btn{width:40px;justify-content:center;padding:0}
    .primary-btn{
      border-color:rgba(197,160,33,.45);
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(166,126,19,.92));
      color:#07111f;font-weight:800;
    }
    .ghost-btn:hover,.icon-btn:hover{background:rgba(255,255,255,.08)}
    .danger-btn{border-color:rgba(239,107,115,.35);color:#ffd6d9;background:rgba(239,107,115,.10)}
    .timer{font-variant-numeric:tabular-nums;color:var(--gold-2);font-weight:750}
    .avatar{
      width:38px;height:38px;border-radius:13px;background:linear-gradient(135deg,#20314e,#122036);
      border:1px solid var(--line);display:grid;place-items:center;font-weight:800;color:var(--blue-2);
    }

    .content{padding:24px;max-width:1540px;margin:0 auto}
    .breadcrumb{display:flex;gap:8px;align-items:center;color:var(--muted-2);font-size:13px;margin-bottom:14px}
    .breadcrumb b{color:var(--muted)}
    .page-head{
      display:grid;grid-template-columns:1fr auto;gap:18px;align-items:start;margin-bottom:18px;
    }
    h1{font-size:28px;margin:0 0 8px;letter-spacing:-.04em}
    .subtitle{margin:0;color:var(--muted);line-height:1.45;max-width:900px}
    .head-actions{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}
    .badges{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
    .badge{
      display:inline-flex;align-items:center;gap:7px;border:1px solid var(--line);border-radius:999px;
      padding:6px 10px;color:var(--muted);font-size:12px;background:rgba(255,255,255,.035);
    }
    .badge.gold{border-color:rgba(197,160,33,.35);color:var(--gold-2);background:rgba(197,160,33,.08)}
    .badge.blue{border-color:rgba(77,163,255,.32);color:var(--blue-2);background:rgba(77,163,255,.08)}
    .badge.green{border-color:rgba(53,196,134,.32);color:#b7f6d8;background:rgba(53,196,134,.08)}
    .badge.yellow{border-color:rgba(227,179,65,.32);color:#ffe4a6;background:rgba(227,179,65,.08)}
    .badge.red{border-color:rgba(239,107,115,.32);color:#ffc9cd;background:rgba(239,107,115,.08)}
    .badge.purple{border-color:rgba(169,130,255,.32);color:#dccdff;background:rgba(169,130,255,.08)}

    .secure-banner{
      border:1px solid rgba(197,160,33,.22);
      background:linear-gradient(135deg, rgba(197,160,33,.10), rgba(77,163,255,.055));
      border-radius:var(--radius);padding:14px 16px;display:grid;grid-template-columns:auto 1fr auto;gap:13px;
      align-items:center;margin-bottom:18px;
    }
    .secure-banner .lock{
      width:38px;height:38px;border-radius:14px;background:rgba(197,160,33,.13);display:grid;place-items:center;color:var(--gold-2);
      border:1px solid rgba(197,160,33,.22);
    }
    .secure-banner strong{display:block;margin-bottom:3px}
    .secure-banner small{color:var(--muted);line-height:1.4}
    .secure-banner .link-meta{text-align:right;color:var(--muted);font-size:12px}

    .grid{
      display:grid;grid-template-columns:minmax(0,1.45fr) 390px;gap:18px;align-items:start;
    }
    .panel{
      background:linear-gradient(180deg, rgba(18,31,52,.88), rgba(12,23,39,.92));
      border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);
      overflow:hidden;
    }
    .panel.pad{padding:18px}
    .panel-head{
      padding:16px 18px;border-bottom:1px solid var(--line);
      display:flex;align-items:center;justify-content:space-between;gap:12px;
    }
    .panel-head h2{font-size:16px;margin:0;letter-spacing:-.02em}
    .panel-head p{margin:4px 0 0;color:var(--muted);font-size:13px}
    .panel-body{padding:18px}
    .summary-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
    .metric{
      border:1px solid var(--line);background:rgba(255,255,255,.035);border-radius:15px;padding:14px;min-width:0;
    }
    .metric span{display:block;color:var(--muted-2);font-size:11px;text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px}
    .metric strong{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .metric small{display:block;color:var(--muted);margin-top:7px;line-height:1.35}

    .client-strip{
      margin-top:14px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.03);padding:14px;
      display:grid;grid-template-columns:1fr auto;gap:14px;
    }
    .client-strip h3{margin:0 0 8px;font-size:15px}
    .client-strip p{margin:0;color:var(--muted);line-height:1.45;font-size:13px}
    .tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}

    .tabs{display:flex;gap:8px;flex-wrap:wrap;padding:12px 18px 0}
    .tab{
      border:1px solid var(--line);background:rgba(255,255,255,.035);color:var(--muted);
      border-radius:999px;padding:8px 12px;
    }
    .tab.active{background:rgba(197,160,33,.11);border-color:rgba(197,160,33,.32);color:var(--gold-2)}
    .tab-content{display:none}
    .tab-content.active{display:block}

    .timeline{display:flex;flex-direction:column;gap:12px}
    .step{
      display:grid;grid-template-columns:34px 1fr auto;gap:12px;padding:13px;border:1px solid var(--line);
      background:rgba(255,255,255,.032);border-radius:16px;align-items:start;
    }
    .step .num{
      width:34px;height:34px;border-radius:13px;background:rgba(255,255,255,.06);display:grid;place-items:center;color:var(--muted);
      border:1px solid var(--line);font-weight:800;
    }
    .step.done .num{background:rgba(53,196,134,.12);border-color:rgba(53,196,134,.3);color:#b7f6d8}
    .step.current .num{background:rgba(197,160,33,.15);border-color:rgba(197,160,33,.38);color:var(--gold-2)}
    .step.wait .num{background:rgba(227,179,65,.11);border-color:rgba(227,179,65,.26);color:#ffe4a6}
    .step strong{display:block;margin-bottom:5px}
    .step p{margin:0;color:var(--muted);font-size:13px;line-height:1.4}
    .step small{display:block;color:var(--muted-2);margin-top:8px}
    .step-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}

    .doc-toolbar{
      display:flex;gap:10px;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;
    }
    .filter-input{
      height:40px;min-width:240px;border:1px solid var(--line);background:rgba(255,255,255,.04);
      color:var(--text);border-radius:13px;padding:0 12px;outline:0;
    }
    .table-wrap{overflow:auto;border:1px solid var(--line);border-radius:16px}
    table{width:100%;border-collapse:collapse;min-width:760px}
    th,td{padding:12px 13px;border-bottom:1px solid var(--line);text-align:left;font-size:13px;vertical-align:middle}
    th{color:var(--muted-2);font-size:11px;text-transform:uppercase;letter-spacing:.08em;background:rgba(255,255,255,.035)}
    tr:last-child td{border-bottom:0}
    td{color:var(--muted)}
    td strong{color:var(--text)}
    .row-actions{display:flex;gap:7px}
    .tiny-btn{
      border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--text);
      border-radius:10px;height:32px;padding:0 9px;font-size:12px;
    }
    .tiny-btn:hover{background:rgba(255,255,255,.08)}

    .context-card{position:sticky;top:92px}
    .proposal-card{
      background:
        linear-gradient(135deg, rgba(197,160,33,.12), rgba(77,163,255,.07)),
        linear-gradient(180deg, rgba(18,31,52,.96), rgba(12,23,39,.96));
    }
    .big-status{
      display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:14px;
      border:1px solid rgba(197,160,33,.22);background:rgba(197,160,33,.07);border-radius:16px;padding:14px;
    }
    .big-status strong{display:block;font-size:18px}
    .big-status span{display:block;color:var(--muted);font-size:13px;margin-top:3px}
    .action-stack{display:grid;gap:10px}
    .action-stack button{width:100%;justify-content:center}
    .side-list{display:grid;gap:10px;margin-top:16px}
    .side-item{border:1px solid var(--line);border-radius:14px;padding:12px;background:rgba(255,255,255,.03)}
    .side-item span{display:block;color:var(--muted-2);font-size:11px;text-transform:uppercase;letter-spacing:.08em;margin-bottom:5px}
    .side-item strong{font-size:14px}
    .side-item p{margin:7px 0 0;color:var(--muted);font-size:12px;line-height:1.38}

    .message-list{display:grid;gap:12px}
    .message{
      border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.032);padding:13px;
    }
    .message-top{display:flex;justify-content:space-between;gap:12px;margin-bottom:8px}
    .message strong{font-size:14px}
    .message small{color:var(--muted-2)}
    .message p{margin:0;color:var(--muted);font-size:13px;line-height:1.45}

    .ai-box{
      border:1px solid rgba(169,130,255,.22);background:rgba(169,130,255,.075);border-radius:16px;padding:14px;margin-top:14px;
    }
    .ai-box strong{display:flex;align-items:center;gap:8px}
    .ai-box p{margin:8px 0 0;color:var(--muted);font-size:13px;line-height:1.45}

    .state-box{
      display:none;border:1px dashed rgba(255,255,255,.18);border-radius:18px;padding:20px;text-align:center;background:rgba(255,255,255,.025);
    }
    .state-box.active{display:block}
    .state-box h3{margin:10px 0 6px}
    .state-box p{margin:0 auto 14px;max-width:560px;color:var(--muted);line-height:1.45}
    .skeleton-lines{display:grid;gap:11px;margin-top:14px}
    .sk{
      height:14px;border-radius:999px;background:linear-gradient(90deg, rgba(255,255,255,.07), rgba(255,255,255,.15), rgba(255,255,255,.07));
      background-size:220% 100%;animation:shimmer 1.4s infinite;
    }
    .sk.w60{width:60%}.sk.w80{width:80%}.sk.w40{width:40%}
    @keyframes shimmer{0%{background-position:100% 0}100%{background-position:-100% 0}}

    .drawer{
      position:fixed;inset:0 0 0 auto;width:480px;max-width:100%;
      background:linear-gradient(180deg,#101b2d,#08111f);border-left:1px solid var(--line);
      box-shadow:-22px 0 70px rgba(0,0,0,.45);z-index:50;transform:translateX(104%);
      transition:.24s ease;display:flex;flex-direction:column;
    }
    .drawer.open{transform:translateX(0)}
    .drawer-head{padding:18px;border-bottom:1px solid var(--line);display:flex;align-items:start;justify-content:space-between;gap:12px}
    .drawer-head h2{margin:0;font-size:18px}
    .drawer-head p{margin:5px 0 0;color:var(--muted);font-size:13px;line-height:1.4}
    .drawer-body{padding:18px;overflow:auto;display:grid;gap:14px}
    .drawer-foot{padding:14px 18px;border-top:1px solid var(--line);display:flex;gap:10px;justify-content:flex-end}
    .close{border:0;background:rgba(255,255,255,.06);color:var(--text);width:36px;height:36px;border-radius:12px}
    .field{display:grid;gap:7px}
    .field label{color:var(--muted);font-size:12px}
    .field input,.field textarea,.field select{
      border:1px solid var(--line);background:rgba(255,255,255,.045);color:var(--text);
      border-radius:13px;padding:11px 12px;outline:0;resize:vertical;
    }
    .audit-card{
      border:1px solid rgba(77,163,255,.22);background:rgba(77,163,255,.07);border-radius:15px;padding:12px;color:var(--muted);
      font-size:12px;line-height:1.45;
    }
    .audit-card b{color:var(--blue-2)}
    .confirm-line{
      display:flex;gap:9px;align-items:flex-start;border:1px solid var(--line);border-radius:14px;padding:12px;background:rgba(255,255,255,.03);
      color:var(--muted);font-size:13px;line-height:1.4;
    }

    .modal-backdrop{
      position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:45;display:none;align-items:center;justify-content:center;padding:18px;
    }
    .modal-backdrop.open{display:flex}
    .modal{
      width:620px;max-width:100%;border:1px solid var(--line);border-radius:22px;background:linear-gradient(180deg,#121f34,#08111f);
      box-shadow:var(--shadow);overflow:hidden;
    }
    .modal .drawer-body{max-height:70vh}

    .mobile-bottom{
      display:none;position:fixed;left:10px;right:10px;bottom:10px;z-index:40;
      border:1px solid var(--line);background:rgba(9,18,32,.9);backdrop-filter:blur(16px);
      border-radius:18px;padding:9px;gap:7px;box-shadow:var(--shadow);
    }
    .mobile-bottom button{flex:1;border:0;background:transparent;color:var(--muted);font-size:11px;padding:8px;border-radius:12px}
    .mobile-bottom button.active{background:rgba(197,160,33,.12);color:var(--gold-2)}

    @media (max-width:1180px){
      .summary-grid{grid-template-columns:repeat(2,1fr)}
      .grid{grid-template-columns:1fr}
      .context-card{position:relative;top:auto}
    }
    @media (max-width:860px){
      :root{--sidebar:0px;--topbar:64px}
      .app{display:block}
      .sidebar{transform:translateX(-105%);transition:.24s ease;width:280px}
      .sidebar.open{transform:translateX(0)}
      .main{grid-column:auto}
      .topbar{padding:12px}
      .mobile-menu{display:inline-flex}
      .top-actions .hide-sm,.timer,.avatar{display:none}
      .content{padding:16px 12px 86px}
      .page-head{grid-template-columns:1fr}
      .head-actions{justify-content:flex-start}
      .secure-banner{grid-template-columns:1fr}
      .secure-banner .link-meta{text-align:left}
      .summary-grid{grid-template-columns:1fr}
      .client-strip{grid-template-columns:1fr}
      .step{grid-template-columns:34px 1fr}
      .step-actions{grid-column:2;justify-content:flex-start}
      .filter-input{min-width:100%;width:100%}
      .doc-toolbar{align-items:stretch}
      .doc-toolbar > div{width:100%;display:flex;gap:8px;flex-wrap:wrap}
      .mobile-bottom{display:flex}
      h1{font-size:23px}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-mark">LO</div>
        <div>
          <strong>LegalOS</strong>
          <small>Portal jurídico operacional</small>
        </div>
      </div>
      <nav class="nav" aria-label="Menu principal">
        <button><span class="dot"></span>Central de Comando</button>
        <button><span class="dot"></span>Pessoas</button>
        <button><span class="dot"></span>Processos</button>
        <button><span class="dot"></span>Documentos</button>
        <button><span class="dot"></span>Contratos</button>
        <button><span class="dot"></span>CRM</button>
        <button><span class="dot"></span>Financeiro</button>
        <button><span class="dot"></span>Comunicações</button>
        <button><span class="dot"></span>Automações</button>
        <button><span class="dot"></span>Relatórios</button>
        <button><span class="dot"></span>Administração</button>
        <button class="active"><span class="dot"></span>Portal do Cliente</button>
        <button><span class="dot"></span>IA Jurídica Assistiva</button>
      </nav>
      <div class="sidebar-card">
        <span>Link público seguro</span>
        <p>Acesso externo com dados mínimos, permissões por etapa e trilha de auditoria visível ao cliente.</p>
        <div class="mini-progress"><i></i></div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="icon-btn mobile-menu" onclick="toggleSidebar()" aria-label="Abrir menu">☰</button>
        <div class="search">
          <span>⌕</span>
          <input id="globalSearch" placeholder="Buscar proposta, documento, fatura ou mensagem autorizada...">
        </div>
        <div class="top-actions">
          <button class="primary-btn hide-sm" onclick="openDrawer('novo')">Novo</button>
          <button class="icon-btn hide-sm" onclick="openModal('timerModal')" title="Timer"><span class="timer" id="timer">00:42</span></button>
          <button class="icon-btn" onclick="openDrawer('notificacoes')" title="Notificações">◌</button>
          <button class="icon-btn hide-sm" onclick="openDrawer('automacoes')" title="Fila de automações">≋</button>
          <button class="icon-btn hide-sm" onclick="openDrawer('integracoes')" title="Integrações">●</button>
          <button class="icon-btn" onclick="openDrawer('ia')" title="IA contextual">IA</button>
          <div class="avatar">CD</div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>/</span><b>Portal do Cliente</b><span>/</span><b>Página pública de proposta</b>
        </div>

        <div class="page-head">
          <div>
            <h1>Página pública de proposta</h1>
            <p class="subtitle">Acompanhamento externo seguro para proposta jurídica demonstrativa, com status do serviço, documentos liberados, contrato, fatura, mensagens e ações autorizadas por etapa.</p>
            <div class="badges">
              <span class="badge gold">Link controlado</span>
              <span class="badge blue">Portal externo</span>
              <span class="badge green">Dados internos ocultos</span>
              <span class="badge yellow">Aguardando documento</span>
              <span class="badge purple">IA auditável</span>
            </div>
          </div>
          <div class="head-actions">
            <button class="ghost-btn" onclick="showState('dryrun')">Simular acesso</button>
            <button class="ghost-btn" onclick="openDrawer('agendar')">Agendar reunião</button>
            <button class="primary-btn" onclick="openDrawer('continuar')">Continuar</button>
          </div>
        </div>

        <div class="secure-banner">
          <div class="lock">🔒</div>
          <div>
            <strong>Aviso de segurança e confidencialidade</strong>
            <small>Esta página mostra somente informações autorizadas para o cliente externo. Dados internos, estratégia, margem, conflitos não liberados, notas da equipe e histórico administrativo permanecem ocultos.</small>
          </div>
          <div class="link-meta">
            <div>Token: PUB-DEMO-4F92</div>
            <div>Última validação: 22/06/2026 15:31</div>
          </div>
        </div>

        <div id="stateHost">
          <div class="state-box" id="state-loading">
            <h3>Carregando portal seguro</h3>
            <p>Validando token, permissões, documentos liberados e status público da proposta.</p>
            <div class="skeleton-lines">
              <div class="sk w80"></div>
              <div class="sk w60"></div>
              <div class="sk w40"></div>
            </div>
          </div>
          <div class="state-box" id="state-empty">
            <h3>Nenhum item liberado ainda</h3>
            <p>O link existe, mas documentos, faturas e mensagens ainda não foram disponibilizados ao cliente.</p>
            <button class="ghost-btn" onclick="showState('dados')">Voltar aos dados</button>
          </div>
          <div class="state-box" id="state-noresult">
            <h3>Filtro sem resultado</h3>
            <p>Nenhum documento autorizado corresponde ao termo pesquisado. A busca não acessa arquivos internos ou rascunhos do escritório.</p>
            <button class="ghost-btn" onclick="clearFilter()">Limpar filtro</button>
          </div>
          <div class="state-box" id="state-error">
            <h3>Erro recuperável na validação do link</h3>
            <p>Não foi possível confirmar a última política de permissão. Você pode tentar novamente sem perder o contexto da proposta.</p>
            <button class="primary-btn" onclick="showState('dados')">Tentar novamente</button>
          </div>
          <div class="state-box" id="state-pending">
            <h3>Integração pendente</h3>
            <p>A sincronização com assinatura eletrônica demonstrativa está em fila. O contrato aparece como preparado, mas ainda não liberado para assinatura.</p>
            <button class="ghost-btn" onclick="openDrawer('integracoes')">Ver status da integração</button>
          </div>
          <div class="state-box" id="state-dryrun">
            <h3>Dry-run do acesso externo</h3>
            <p>Pré-visualização do que o cliente verá: proposta, etapa atual, documentos permitidos, fatura demonstrativa e mensagens autorizadas. Nada foi enviado.</p>
            <button class="primary-btn" onclick="showState('dados')">Encerrar simulação</button>
          </div>
          <div class="state-box" id="state-approval">
            <h3>Aguardando aprovação humana</h3>
            <p>A liberação do contrato e da fatura exige confirmação de um responsável do escritório antes de aparecer no portal externo.</p>
            <button class="ghost-btn" onclick="openDrawer('aprovacao')">Abrir aprovação</button>
          </div>
          <div class="state-box" id="state-denied">
            <h3>Sem permissão para esta ação</h3>
            <p>O perfil atual pode acompanhar a proposta e baixar documentos liberados, mas não pode assinar nem alterar contatos autorizados.</p>
            <button class="ghost-btn" onclick="showState('dados')">Voltar</button>
          </div>
        </div>

        <div class="grid" id="dataGrid">
          <section class="panel">
            <div class="panel-head">
              <div>
                <h2>Resumo do serviço</h2>
                <p>Visão externa consolidada, sem exposição de dados internos do escritório.</p>
              </div>
              <button class="tiny-btn" onclick="openDrawer('auditoria')">Trilha pública</button>
            </div>
            <div class="panel-body">
              <div class="summary-grid">
                <div class="metric">
                  <span>Cliente</span>
                  <strong>Cliente Demo Ltda.</strong>
                  <small>CNPJ demo: 00.000.000/0000-00</small>
                </div>
                <div class="metric">
                  <span>Serviço</span>
                  <strong>Proposta societária</strong>
                  <small>Reorganização contratual demonstrativa</small>
                </div>
                <div class="metric">
                  <span>Status</span>
                  <strong>Em análise do cliente</strong>
                  <small>Próxima etapa: envio de contrato social</small>
                </div>
                <div class="metric">
                  <span>Responsável</span>
                  <strong>Equipe Empresarial</strong>
                  <small>Contato autorizado: atendimento@demo.test</small>
                </div>
              </div>

              <div class="client-strip">
                <div>
                  <h3>Identificação externa autorizada</h3>
                  <p>Pessoa jurídica com contato signatário mascarado: Maria Demo, CPF demo ***.000.000-**. Papel: representante autorizada para receber proposta, enviar documentos e confirmar recebimento. Conflitos e consentimentos exibidos apenas como status público.</p>
                  <div class="tags">
                    <span class="badge blue">PJ</span>
                    <span class="badge gold">Signatário autorizado</span>
                    <span class="badge green">Consentimento registrado</span>
                    <span class="badge yellow">Checagem pré-conversão pendente</span>
                  </div>
                </div>
                <div class="head-actions">
                  <button class="ghost-btn" onclick="openDrawer('contatos')">Ver contatos</button>
                  <button class="ghost-btn" onclick="openDrawer('conflitos')">Status de checagem</button>
                </div>
              </div>
            </div>
          </section>

          <aside class="panel proposal-card context-card">
            <div class="panel-head">
              <div>
                <h2>Ação principal da etapa</h2>
                <p>Uma ação por etapa, com confirmação e auditoria.</p>
              </div>
            </div>
            <div class="panel-body">
              <div class="big-status">
                <div>
                  <strong>Enviar contrato social</strong>
                  <span>Necessário para finalizar proposta e liberar minuta contratual.</span>
                </div>
                <span class="badge yellow">Pendente</span>
              </div>
              <div class="action-stack">
                <button class="primary-btn" onclick="openDrawer('upload')">Enviar documento</button>
                <button class="ghost-btn" onclick="openDrawer('duvida')">Enviar dúvida</button>
                <button class="ghost-btn" onclick="openDrawer('recebimento')">Confirmar recebimento</button>
                <button class="ghost-btn" onclick="openDrawer('assinar')">Assinar contrato</button>
              </div>
              <div class="side-list">
                <div class="side-item">
                  <span>Valor permitido</span>
                  <strong>R$ 8.400,00 demonstrativo</strong>
                  <p>Exibe apenas o valor aprovado para visão externa. Detalhes internos de composição estão ocultos.</p>
                </div>
                <div class="side-item">
                  <span>Última atualização</span>
                  <strong>22/06/2026 15:31</strong>
                  <p>Fonte: publicação manual por responsável autorizado no módulo Portal do Cliente.</p>
                </div>
                <div class="side-item">
                  <span>Permissão do link</span>
                  <strong>Baixar, enviar, perguntar</strong>
                  <p>Assinatura depende de aprovação humana e sincronização da integração demonstrativa.</p>
                </div>
              </div>
              <div class="ai-box">
                <strong>✦ IA contextual auditável</strong>
                <p>Resumo sugerido: cliente já visualizou a proposta, ainda não enviou o contrato social e abriu uma dúvida sobre prazo de assinatura. Fonte: eventos públicos do portal.</p>
              </div>
            </div>
          </aside>

          <section class="panel">
            <div class="tabs">
              <button class="tab active" onclick="switchTab('timeline')">Timeline</button>
              <button class="tab" onclick="switchTab('documentos')">Documentos</button>
              <button class="tab" onclick="switchTab('contratos')">Contratos e faturas</button>
              <button class="tab" onclick="switchTab('mensagens')">Mensagens</button>
              <button class="tab" onclick="switchTab('seguranca')">Segurança</button>
            </div>

            <div class="panel-body tab-content active" id="tab-timeline">
              <div class="timeline">
                <div class="step done">
                  <div class="num">1</div>
                  <div>
                    <strong>Proposta publicada</strong>
                    <p>Resumo do serviço, valor permitido e documentos liberados foram disponibilizados no link público seguro.</p>
                    <small>Fonte: Portal do Cliente · Evento público #PUB-1042</small>
                  </div>
                  <div class="step-actions"><span class="badge green">Concluído</span><button class="tiny-btn" onclick="openDrawer('evento1')">Detalhes</button></div>
                </div>
                <div class="step done">
                  <div class="num">2</div>
                  <div>
                    <strong>Cliente visualizou</strong>
                    <p>Acesso feito por contato autorizado com documento mascarado e domínio de e-mail demonstrativo.</p>
                    <small>Vínculo: Cliente Demo Ltda. · IP mascarado · Auditoria externa</small>
                  </div>
                  <div class="step-actions"><span class="badge green">Confirmado</span><button class="tiny-btn" onclick="openDrawer('recebimento')">Confirmar</button></div>
                </div>
                <div class="step current">
                  <div class="num">3</div>
                  <div>
                    <strong>Enviar documento pendente</strong>
                    <p>Contrato social demonstrativo é necessário para checagem pré-conversão e liberação da minuta final.</p>
                    <small>Permissão: upload PDF/DOCX até 20 MB · Auditoria obrigatória</small>
                  </div>
                  <div class="step-actions"><span class="badge yellow">Atual</span><button class="tiny-btn" onclick="openDrawer('upload')">Enviar</button></div>
                </div>
                <div class="step wait">
                  <div class="num">4</div>
                  <div>
                    <strong>Assinatura e fatura</strong>
                    <p>Contrato fictício e fatura demonstrativa serão liberados após aprovação humana e integração concluída.</p>
                    <small>Status: aguardando aprovação · Integração pendente</small>
                  </div>
                  <div class="step-actions"><span class="badge purple">Próxima</span><button class="tiny-btn" onclick="showState('approval')">Ver estado</button></div>
                </div>
              </div>
            </div>

            <div class="panel-body tab-content" id="tab-documentos">
              <div class="doc-toolbar">
                <input class="filter-input" id="docFilter" placeholder="Filtrar documentos liberados..." oninput="filterDocs()">
                <div>
                  <button class="ghost-btn" onclick="openDrawer('lote')">Ação em lote</button>
                  <button class="ghost-btn" onclick="showState('empty')">Estado vazio</button>
                  <button class="ghost-btn" onclick="showState('error')">Erro recuperável</button>
                </div>
              </div>
              <div class="table-wrap">
                <table id="docTable">
                  <thead>
                    <tr>
                      <th><input type="checkbox" aria-label="Selecionar todos"></th>
                      <th>Documento</th>
                      <th>Tipo</th>
                      <th>Status público</th>
                      <th>Fonte</th>
                      <th>Última atualização</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr data-doc="proposta honorarios societario">
                      <td><input type="checkbox"></td>
                      <td><strong>Proposta de honorários societários</strong><br><span>PDF demonstrativo liberado</span></td>
                      <td>Proposta</td>
                      <td><span class="badge green">Disponível</span></td>
                      <td>Publicação manual</td>
                      <td>22/06/2026 15:31</td>
                      <td><div class="row-actions"><button class="tiny-btn" onclick="openDrawer('previewProposta')">Preview</button><button class="tiny-btn" onclick="openDrawer('baixar')">Baixar</button></div></td>
                    </tr>
                    <tr data-doc="contrato social upload pendente">
                      <td><input type="checkbox"></td>
                      <td><strong>Contrato social atualizado</strong><br><span>Solicitado ao cliente</span></td>
                      <td>Upload</td>
                      <td><span class="badge yellow">Pendente</span></td>
                      <td>Checklist público</td>
                      <td>22/06/2026 15:12</td>
                      <td><div class="row-actions"><button class="tiny-btn" onclick="openDrawer('upload')">Enviar</button><button class="tiny-btn" onclick="openDrawer('permissaoDoc')">Permissão</button></div></td>
                    </tr>
                    <tr data-doc="minuta contrato assinatura pendente">
                      <td><input type="checkbox"></td>
                      <td><strong>Minuta contratual fictícia</strong><br><span>Preparada, não liberada</span></td>
                      <td>Contrato</td>
                      <td><span class="badge purple">Aguardando aprovação</span></td>
                      <td>Integração assinatura</td>
                      <td>22/06/2026 14:55</td>
                      <td><div class="row-actions"><button class="tiny-btn" onclick="showState('pending')">Status</button><button class="tiny-btn" onclick="openDrawer('assinar')">Assinar</button></div></td>
                    </tr>
                    <tr data-doc="fatura demonstrativa financeiro">
                      <td><input type="checkbox"></td>
                      <td><strong>Fatura demonstrativa 001</strong><br><span>Valor externo permitido</span></td>
                      <td>Fatura</td>
                      <td><span class="badge blue">Prévia</span></td>
                      <td>Financeiro público</td>
                      <td>22/06/2026 14:40</td>
                      <td><div class="row-actions"><button class="tiny-btn" onclick="openDrawer('fatura')">Preview</button><button class="tiny-btn" onclick="openDrawer('baixar')">Baixar</button></div></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="panel-body tab-content" id="tab-contratos">
              <div class="summary-grid">
                <div class="metric">
                  <span>Contrato</span>
                  <strong>Minuta fictícia</strong>
                  <small>Status: aguardando aprovação humana</small>
                </div>
                <div class="metric">
                  <span>Assinatura</span>
                  <strong>Não liberada</strong>
                  <small>Integração demonstrativa pendente</small>
                </div>
                <div class="metric">
                  <span>Fatura</span>
                  <strong>Prévia externa</strong>
                  <small>R$ 8.400,00 demonstrativo</small>
                </div>
                <div class="metric">
                  <span>Auditoria</span>
                  <strong>Obrigatória</strong>
                  <small>Confirmação humana antes de publicar</small>
                </div>
              </div>
              <div class="client-strip">
                <div>
                  <h3>Liberação controlada</h3>
                  <p>O cliente vê apenas o status da minuta e da fatura. Condições internas, revisões da equipe, margem, pareceres e observações estratégicas não são exibidos no link público.</p>
                </div>
                <div class="head-actions">
                  <button class="ghost-btn" onclick="showState('approval')">Aguardando aprovação</button>
                  <button class="primary-btn" onclick="openDrawer('assinar')">Abrir assinatura</button>
                </div>
              </div>
            </div>

            <div class="panel-body tab-content" id="tab-mensagens">
              <div class="message-list">
                <div class="message">
                  <div class="message-top">
                    <strong>Cliente Demo</strong>
                    <small>22/06/2026 15:18</small>
                  </div>
                  <p>Podemos enviar o contrato social consolidado em PDF ou precisa ser em DOCX?</p>
                </div>
                <div class="message">
                  <div class="message-top">
                    <strong>Equipe Empresarial</strong>
                    <small>22/06/2026 15:23</small>
                  </div>
                  <p>PDF é suficiente para esta etapa demonstrativa. O arquivo ficará vinculado à proposta e passará por conferência antes da próxima liberação.</p>
                </div>
                <div class="message">
                  <div class="message-top">
                    <strong>Sistema LegalOS</strong>
                    <small>22/06/2026 15:31</small>
                  </div>
                  <p>Confirmação de recebimento pendente. O botão de assinatura permanece bloqueado até aprovação humana.</p>
                </div>
              </div>
              <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
                <button class="primary-btn" onclick="openDrawer('duvida')">Enviar dúvida</button>
                <button class="ghost-btn" onclick="openDrawer('mensagemPreview')">Preview da conversa</button>
              </div>
            </div>

            <div class="panel-body tab-content" id="tab-seguranca">
              <div class="timeline">
                <div class="step done">
                  <div class="num">✓</div>
                  <div>
                    <strong>Token validado</strong>
                    <p>Link demonstrativo com expiração, sem acesso ao shell interno completo e sem dados sensíveis reais.</p>
                    <small>Fonte: camada de portal público · Auditoria #SEC-2206</small>
                  </div>
                  <div class="step-actions"><span class="badge green">Seguro</span></div>
                </div>
                <div class="step done">
                  <div class="num">✓</div>
                  <div>
                    <strong>Dados internos ocultos</strong>
                    <p>Notas internas, conflitos detalhados, custos, estratégia jurídica, automações privadas e documentos não publicados não aparecem.</p>
                    <small>Permissão: visão externa restrita</small>
                  </div>
                  <div class="step-actions"><span class="badge blue">Restrito</span></div>
                </div>
                <div class="step wait">
                  <div class="num">!</div>
                  <div>
                    <strong>Consentimento e checagem</strong>
                    <p>Antes da conversão da proposta em serviço ativo, o sistema exige checagem de conflitos e consentimento demonstrativo.</p>
                    <small>Status: pendente para conversão</small>
                  </div>
                  <div class="step-actions"><button class="tiny-btn" onclick="openDrawer('conflitos')">Ver status</button></div>
                </div>
                <div class="step current">
                  <div class="num">i</div>
                  <div>
                    <strong>Sem permissão simulada</strong>
                    <p>Teste o bloqueio de ação para signatário sem autorização de assinatura.</p>
                    <small>Resultado esperado: painel visual de bloqueio, sem toast genérico.</small>
                  </div>
                  <div class="step-actions"><button class="tiny-btn" onclick="showState('denied')">Testar bloqueio</button></div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  </div>

  <div class="drawer" id="drawer">
    <div class="drawer-head">
      <div>
        <h2 id="drawerTitle">Detalhe</h2>
        <p id="drawerSubtitle">Contexto, vínculo, status, permissão e auditoria da ação.</p>
      </div>
      <button class="close" onclick="closeDrawer()">×</button>
    </div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeDrawer()">Cancelar</button>
      <button class="primary-btn" onclick="confirmDrawerAction()">Confirmar ação</button>
    </div>
  </div>

  <div class="modal-backdrop" id="timerModal">
    <div class="modal">
      <div class="drawer-head">
        <div>
          <h2>Timer global do atendimento</h2>
          <p>Registro demonstrativo para acompanhamento operacional, não exibido ao cliente externo.</p>
        </div>
        <button class="close" onclick="closeModal('timerModal')">×</button>
      </div>
      <div class="drawer-body">
        <div class="big-status">
          <div>
            <strong id="timerBig">00:42</strong>
            <span>Tempo de revisão da página pública de proposta</span>
          </div>
          <span class="badge blue">Interno</span>
        </div>
        <div class="audit-card"><b>Auditoria:</b> o timer não é publicado no portal externo. Fonte: sessão interna do operador LegalOS.</div>
      </div>
      <div class="drawer-foot">
        <button class="ghost-btn" onclick="closeModal('timerModal')">Fechar</button>
      </div>
    </div>
  </div>

  <nav class="mobile-bottom" aria-label="Navegação compacta">
    <button class="active" onclick="switchTab('timeline')">Timeline</button>
    <button onclick="switchTab('documentos')">Docs</button>
    <button onclick="openDrawer('upload')">Upload</button>
    <button onclick="openDrawer('ia')">IA</button>
  </nav>

  <script>
    const drawerData = {
      continuar: {
        title: "Continuar proposta",
        subtitle: "Próxima etapa visível ao cliente, com confirmação humana simulada.",
        body: `
          <div class="big-status"><div><strong>Etapa atual: envio de documento</strong><span>O portal direcionará o cliente para upload do contrato social demonstrativo.</span></div><span class="badge yellow">Pendente</span></div>
          <div class="audit-card"><b>Fonte:</b> checklist público da proposta PROP-DEMO-166. <b>Vínculo:</b> Cliente Demo Ltda. <b>Permissão:</b> continuar e enviar documento.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo que desejo continuar para a etapa pública autorizada, mantendo ocultos dados internos e observações do escritório.</label>
        `
      },
      upload: {
        title: "Enviar documento",
        subtitle: "Upload seguro com vínculo, status e auditoria da proposta.",
        body: `
          <div class="field"><label>Documento solicitado</label><input value="Contrato social atualizado - demonstrativo" readonly></div>
          <div class="field"><label>Arquivo</label><input type="file" aria-label="Selecionar arquivo"></div>
          <div class="field"><label>Observação do cliente</label><textarea rows="4" placeholder="Ex.: segue contrato social consolidado em PDF."></textarea></div>
          <div class="audit-card"><b>Permissão:</b> PDF/DOCX até 20 MB. <b>Vínculo:</b> Proposta PROP-DEMO-166. <b>Auditoria:</b> evento público UP-CLIENTE-DEMO será registrado após confirmação.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo que o arquivo é demonstrativo e pode ser vinculado à proposta pública.</label>
        `
      },
      baixar: {
        title: "Baixar documento",
        subtitle: "Baixa autorizada de documento público liberado.",
        body: `
          <div class="side-item"><span>Documento</span><strong>Proposta de honorários societários</strong><p>PDF demonstrativo liberado para cliente externo.</p></div>
          <div class="audit-card"><b>Fonte:</b> publicação manual. <b>Status:</b> disponível. <b>Auditoria:</b> download será registrado com data, contato autorizado e documento mascarado.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo ciência de que o documento é confidencial e destinado apenas aos contatos autorizados.</label>
        `
      },
      agendar: {
        title: "Agendar reunião",
        subtitle: "Solicitação de agenda sem expor calendário interno completo.",
        body: `
          <div class="field"><label>Preferência de data</label><input type="date" value="2026-06-25"></div>
          <div class="field"><label>Janela de horário</label><select><option>Manhã</option><option>Tarde</option><option>Fim do dia</option></select></div>
          <div class="field"><label>Assunto</label><textarea rows="4">Alinhamento sobre documentos pendentes e assinatura da proposta.</textarea></div>
          <div class="audit-card"><b>Permissão:</b> solicitar reunião. <b>Fonte:</b> portal externo. O cliente não visualiza disponibilidade interna, compromissos privados ou participantes não autorizados.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo que desejo enviar esta solicitação para a equipe responsável.</label>
        `
      },
      duvida: {
        title: "Enviar dúvida",
        subtitle: "Mensagem vinculada à proposta pública, com histórico preservado.",
        body: `
          <div class="field"><label>Categoria</label><select><option>Documento pendente</option><option>Valor da proposta</option><option>Contrato</option><option>Fatura</option><option>Outro</option></select></div>
          <div class="field"><label>Mensagem</label><textarea rows="6" placeholder="Digite a dúvida do cliente...">Gostaria de confirmar se o contrato social em PDF atende para esta etapa.</textarea></div>
          <div class="audit-card"><b>Vínculo:</b> Mensagem pública em PROP-DEMO-166. <b>Status:</b> será exibida na conversa autorizada. <b>Auditoria:</b> data, remetente e permissão serão registrados.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo o envio desta dúvida no portal público.</label>
        `
      },
      recebimento: {
        title: "Confirmar recebimento",
        subtitle: "Confirmação explícita de ciência pelo contato autorizado.",
        body: `
          <div class="big-status"><div><strong>Proposta recebida</strong><span>Confirmação será registrada na timeline pública.</span></div><span class="badge blue">Ação sensível</span></div>
          <div class="field"><label>Contato autorizado</label><input value="maria.demo@cliente.test" readonly></div>
          <div class="audit-card"><b>Fonte:</b> link público seguro. <b>Vínculo:</b> Cliente Demo Ltda. <b>Status após confirmação:</b> recebido pelo cliente.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo que recebi e li a proposta jurídica demonstrativa.</label>
        `
      },
      assinar: {
        title: "Assinar contrato",
        subtitle: "Assinatura condicionada à aprovação humana e integração demonstrativa.",
        body: `
          <div class="big-status"><div><strong>Assinatura ainda bloqueada</strong><span>A minuta contratual fictícia aguarda aprovação do responsável e sincronização de assinatura.</span></div><span class="badge purple">Bloqueado</span></div>
          <div class="audit-card"><b>Permissão atual:</b> acompanhar status. <b>Sem permissão:</b> assinar neste momento. <b>Motivo:</b> aprovação humana pendente.</div>
          <button class="ghost-btn" onclick="showState('approval'); closeDrawer();">Ver estado aguardando aprovação</button>
        `
      },
      auditoria: {
        title: "Trilha pública de auditoria",
        subtitle: "Eventos que podem ser exibidos ao cliente externo.",
        body: `
          <div class="timeline">
            <div class="step done"><div class="num">1</div><div><strong>Proposta publicada</strong><p>22/06/2026 15:10 · Fonte: Portal do Cliente.</p><small>Evento #PUB-1042</small></div></div>
            <div class="step done"><div class="num">2</div><div><strong>Acesso validado</strong><p>22/06/2026 15:18 · Contato autorizado com e-mail .test.</p><small>Evento #ACC-8821</small></div></div>
            <div class="step current"><div class="num">3</div><div><strong>Documento pendente</strong><p>Checklist público aguarda upload do contrato social.</p><small>Evento #CHK-166</small></div></div>
          </div>
        `
      },
      contatos: {
        title: "Contatos autorizados",
        subtitle: "Dados mascarados e papéis públicos do cliente.",
        body: `
          <div class="side-item"><span>Signatária</span><strong>Maria Demo</strong><p>CPF demo ***.000.000-** · maria.demo@cliente.test · Pode receber proposta e enviar documentos.</p></div>
          <div class="side-item"><span>Contato financeiro</span><strong>Financeiro Demo</strong><p>financeiro@cliente.test · Pode visualizar fatura demonstrativa e enviar dúvidas.</p></div>
          <div class="audit-card"><b>Oculto:</b> documentos completos, notas internas, conflito detalhado e dados administrativos não publicados.</div>
        `
      },
      conflitos: {
        title: "Checagem antes de conversão",
        subtitle: "Status público de conflitos, consentimentos e vínculo.",
        body: `
          <div class="big-status"><div><strong>Checagem pré-conversão pendente</strong><span>Status simplificado para visão externa, sem revelar análise interna.</span></div><span class="badge yellow">Pendente</span></div>
          <div class="side-item"><span>Consentimento</span><strong>Registrado para proposta</strong><p>Consentimento demonstrativo para tratamento de dados no contexto do portal.</p></div>
          <div class="side-item"><span>Conflitos</span><strong>Em validação</strong><p>O cliente vê apenas o status. Partes internas, alertas e matriz de risco ficam ocultos.</p></div>
        `
      },
      lote: {
        title: "Ação em lote",
        subtitle: "Operação sobre documentos selecionados com confirmação.",
        body: `
          <div class="field"><label>Ação</label><select><option>Baixar documentos selecionados</option><option>Confirmar recebimento dos selecionados</option><option>Solicitar revisão dos pendentes</option></select></div>
          <div class="audit-card"><b>Permissão:</b> limitada a documentos publicados no portal externo. Arquivos internos e rascunhos não entram no lote.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo a ação em lote apenas sobre itens visíveis e autorizados.</label>
        `
      },
      previewProposta: {
        title: "Preview da proposta",
        subtitle: "Visualização lateral do documento liberado.",
        body: `
          <div class="side-item"><span>Arquivo</span><strong>proposta-honorarios-demo.pdf</strong><p>Proposta fictícia de serviço societário, com valor permitido e escopo resumido.</p></div>
          <div class="side-item"><span>Conteúdo público</span><strong>Escopo, etapas e valor</strong><p>Não inclui estratégia interna, precificação analítica ou anotações da equipe.</p></div>
          <button class="primary-btn" onclick="openDrawer('baixar')">Baixar documento</button>
        `
      },
      permissaoDoc: {
        title: "Permissão do documento",
        subtitle: "Quem pode ver, enviar ou baixar.",
        body: `
          <div class="side-item"><span>Documento</span><strong>Contrato social atualizado</strong><p>Solicitado ao cliente. O escritório ainda não possui o arquivo nesta proposta.</p></div>
          <div class="audit-card"><b>Pode enviar:</b> signatário autorizado. <b>Pode baixar:</b> após upload e liberação. <b>Auditoria:</b> obrigatória.</div>
        `
      },
      fatura: {
        title: "Preview da fatura demonstrativa",
        subtitle: "Dados financeiros autorizados para visão externa.",
        body: `
          <div class="summary-grid">
            <div class="metric"><span>Valor</span><strong>R$ 8.400,00</strong><small>Demonstrativo</small></div>
            <div class="metric"><span>Status</span><strong>Prévia</strong><small>Não emitida</small></div>
          </div>
          <div class="audit-card"><b>Oculto:</b> centro de custo interno, margem, regras de cobrança privadas e aprovações administrativas.</div>
        `
      },
      mensagemPreview: {
        title: "Preview da conversa",
        subtitle: "Mensagens públicas vinculadas à proposta.",
        body: `
          <div class="message-list">
            <div class="message"><div class="message-top"><strong>Cliente Demo</strong><small>15:18</small></div><p>Podemos enviar o contrato social consolidado em PDF?</p></div>
            <div class="message"><div class="message-top"><strong>Equipe Empresarial</strong><small>15:23</small></div><p>PDF é suficiente para esta etapa demonstrativa.</p></div>
          </div>
        `
      },
      aprovacao: {
        title: "Aprovação humana",
        subtitle: "Liberação de contrato e fatura para o portal externo.",
        body: `
          <div class="field"><label>Responsável pela aprovação</label><input value="Equipe Empresarial - papel demonstrativo" readonly></div>
          <div class="field"><label>Itens a liberar</label><select><option>Minuta contratual + fatura demonstrativa</option><option>Apenas minuta contratual</option><option>Apenas fatura demonstrativa</option></select></div>
          <div class="audit-card"><b>Ação sensível:</b> publicação externa de contrato/fatura. Exige confirmação humana e registro de fonte.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo a liberação simulada dos itens selecionados ao cliente externo.</label>
        `
      },
      novo: {
        title: "Novo item no portal",
        subtitle: "Criação interna simulada para proposta pública.",
        body: `
          <div class="field"><label>Tipo</label><select><option>Mensagem pública</option><option>Documento liberado</option><option>Solicitação de upload</option><option>Etapa da timeline</option></select></div>
          <div class="field"><label>Descrição</label><textarea rows="4" placeholder="Descreva o item que será preparado para o portal..."></textarea></div>
          <div class="audit-card"><b>Observação:</b> nada é publicado sem aprovação humana simulada.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo que este item pode ser preparado para revisão.</label>
        `
      },
      notificacoes: {
        title: "Notificações do portal",
        subtitle: "Alertas operacionais da proposta pública.",
        body: `
          <div class="side-item"><span>Agora</span><strong>Cliente visualizou proposta</strong><p>Evento público registrado às 15:18.</p></div>
          <div class="side-item"><span>Pendente</span><strong>Contrato social não enviado</strong><p>Próxima etapa depende de upload do cliente.</p></div>
        `
      },
      automacoes: {
        title: "Fila de automações",
        subtitle: "Rotinas internas sem execução automática externa.",
        body: `
          <div class="side-item"><span>Dry-run</span><strong>Lembrete de documento pendente</strong><p>Preparado, mas aguardando confirmação humana para envio.</p></div>
          <div class="side-item"><span>Bloqueado</span><strong>Liberação de assinatura</strong><p>Depende de aprovação da minuta e integração.</p></div>
        `
      },
      integracoes: {
        title: "Status de integrações",
        subtitle: "Conectores demonstrativos usados pela página pública.",
        body: `
          <div class="side-item"><span>Assinatura eletrônica</span><strong>Pendente</strong><p>Fila aguardando aprovação da minuta fictícia.</p></div>
          <div class="side-item"><span>Financeiro</span><strong>Sincronizado parcialmente</strong><p>Apenas prévia externa da fatura foi publicada.</p></div>
          <button class="ghost-btn" onclick="showState('pending'); closeDrawer();">Mostrar estado de integração pendente</button>
        `
      },
      ia: {
        title: "IA contextual auditável",
        subtitle: "Análise limitada a eventos públicos e dados autorizados.",
        body: `
          <div class="ai-box"><strong>✦ Recomendação</strong><p>Enviar lembrete educado sobre o contrato social pendente e oferecer reunião curta para tirar dúvida sobre formato do arquivo.</p></div>
          <div class="audit-card"><b>Fonte:</b> timeline pública, documentos liberados e mensagens autorizadas. <b>Não usado:</b> notas internas, estratégia jurídica, margem ou dados sigilosos não publicados.</div>
          <label class="confirm-line"><input type="checkbox" id="humanConfirm"> Confirmo que a sugestão da IA será revisada por humano antes de qualquer envio.</label>
        `
      },
      evento1: {
        title: "Detalhe do evento",
        subtitle: "Registro público da publicação da proposta.",
        body: `
          <div class="side-item"><span>Evento</span><strong>#PUB-1042</strong><p>Proposta publicada no portal externo em 22/06/2026 às 15:10.</p></div>
          <div class="audit-card"><b>Fonte:</b> usuário interno com papel de responsável. <b>Dados exibidos:</b> escopo, valor permitido, documentos liberados e próxima etapa.</div>
        `
      }
    };

    let seconds = 42;
    setInterval(() => {
      seconds++;
      const m = String(Math.floor(seconds / 60)).padStart(2, "0");
      const s = String(seconds % 60).padStart(2, "0");
      document.getElementById("timer").textContent = `${m}:${s}`;
      const big = document.getElementById("timerBig");
      if(big) big.textContent = `${m}:${s}`;
    }, 1000);

    function toggleSidebar(){
      document.getElementById("sidebar").classList.toggle("open");
    }

    function openDrawer(type){
      const data = drawerData[type] || drawerData.continuar;
      document.getElementById("drawerTitle").textContent = data.title;
      document.getElementById("drawerSubtitle").textContent = data.subtitle;
      document.getElementById("drawerBody").innerHTML = data.body;
      document.getElementById("drawer").classList.add("open");
    }

    function closeDrawer(){
      document.getElementById("drawer").classList.remove("open");
    }

    function confirmDrawerAction(){
      const check = document.getElementById("humanConfirm");
      const body = document.getElementById("drawerBody");
      if(check && !check.checked){
        body.insertAdjacentHTML("afterbegin", `<div class="audit-card" style="border-color:rgba(239,107,115,.35);background:rgba(239,107,115,.08);margin-bottom:12px"><b>Confirmação necessária:</b> marque a confirmação humana antes de prosseguir.</div>`);
        return;
      }
      body.insertAdjacentHTML("afterbegin", `<div class="audit-card" style="border-color:rgba(53,196,134,.35);background:rgba(53,196,134,.08);margin-bottom:12px"><b>Ação registrada:</b> evento demonstrativo vinculado à proposta PROP-DEMO-166, com fonte, permissão e auditoria preservadas.</div>`);
    }

    function openModal(id){
      document.getElementById(id).classList.add("open");
    }

    function closeModal(id){
      document.getElementById(id).classList.remove("open");
    }

    function switchTab(name){
      document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
      const tabButtons = Array.from(document.querySelectorAll(".tab"));
      const match = tabButtons.find(btn => btn.textContent.toLowerCase().includes(name === "documentos" ? "documentos" : name));
      if(match) match.classList.add("active");
      document.getElementById(`tab-${name}`).classList.add("active");
      showState("dados");
    }

    function showState(state){
      document.querySelectorAll(".state-box").forEach(box => box.classList.remove("active"));
      const grid = document.getElementById("dataGrid");
      if(state === "dados"){
        grid.style.display = "grid";
        return;
      }
      grid.style.display = "none";
      const target = document.getElementById(`state-${state}`);
      if(target) target.classList.add("active");
      window.scrollTo({top:0, behavior:"smooth"});
    }

    function filterDocs(){
      const term = document.getElementById("docFilter").value.toLowerCase().trim();
      const rows = Array.from(document.querySelectorAll("#docTable tbody tr"));
      let visible = 0;
      rows.forEach(row => {
        const ok = row.dataset.doc.includes(term);
        row.style.display = ok ? "" : "none";
        if(ok) visible++;
      });
      if(term && visible === 0){
        showState("noresult");
      }
    }

    function clearFilter(){
      document.getElementById("docFilter").value = "";
      document.querySelectorAll("#docTable tbody tr").forEach(row => row.style.display = "");
      showState("dados");
      switchTab("documentos");
    }

    document.getElementById("globalSearch").addEventListener("keydown", function(e){
      if(e.key === "Enter"){
        switchTab("documentos");
        document.getElementById("docFilter").value = this.value;
        filterDocs();
      }
    });

    setTimeout(() => {
      showState("loading");
      setTimeout(() => showState("dados"), 650);
    }, 300);
  </script>
</body>
</html>
```
