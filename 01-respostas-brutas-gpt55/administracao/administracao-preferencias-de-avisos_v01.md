URL: https://chatgpt.com/c/6a397780-7320-83e9-8e01-a40aced73b70
TITLE: Tela Preferências Avisos
NUMBER: 150
SLUG: administracao-preferencias-de-avisos

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS | Administração | Preferências de avisos</title>
  <style>
    :root{
      --bg:#070b12;
      --bg-2:#0b111c;
      --panel:#101725;
      --panel-2:#131c2c;
      --panel-3:#172235;
      --line:rgba(255,255,255,.09);
      --line-2:rgba(197,160,33,.24);
      --text:#eef3fb;
      --muted:#9aa8bc;
      --muted-2:#748399;
      --gold:#c5a021;
      --gold-2:#f0cf66;
      --blue:#3b82f6;
      --blue-2:#6aa7ff;
      --green:#2dd4bf;
      --yellow:#f59e0b;
      --red:#fb7185;
      --purple:#a78bfa;
      --shadow:0 24px 70px rgba(0,0,0,.35);
      --radius:18px;
      --radius-sm:12px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      --mono:"SFMono-Regular", Consolas, "Liberation Mono", monospace;
    }

    *{box-sizing:border-box}
    body{
      margin:0;
      min-height:100vh;
      background:
        radial-gradient(circle at top left, rgba(59,130,246,.18), transparent 34rem),
        radial-gradient(circle at 80% 4%, rgba(197,160,33,.12), transparent 28rem),
        linear-gradient(135deg, #060912 0%, #0b111c 44%, #080b11 100%);
      color:var(--text);
      font-family:var(--font);
      overflow-x:hidden;
    }

    button,input,select,textarea{font-family:inherit}
    button{cursor:pointer}
    .app{display:grid;grid-template-columns:280px 1fr;min-height:100vh}

    .sidebar{
      position:sticky;
      top:0;
      height:100vh;
      padding:18px 14px;
      background:linear-gradient(180deg, rgba(11,17,28,.98), rgba(7,11,18,.96));
      border-right:1px solid var(--line);
      overflow:auto;
      z-index:20;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:10px 10px 18px;
      border-bottom:1px solid var(--line);
      margin-bottom:14px;
    }

    .brand-mark{
      width:40px;
      height:40px;
      border-radius:13px;
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(59,130,246,.8));
      box-shadow:0 12px 32px rgba(197,160,33,.14);
      display:grid;
      place-items:center;
      color:#07101f;
      font-weight:900;
      letter-spacing:-.08em;
    }

    .brand-title{font-weight:780;letter-spacing:.02em}
    .brand-sub{font-size:12px;color:var(--muted);margin-top:2px}

    .nav-section{margin:16px 0}
    .nav-label{
      color:var(--muted-2);
      font-size:11px;
      font-weight:750;
      letter-spacing:.12em;
      text-transform:uppercase;
      padding:0 12px 8px;
    }

    .nav-item{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:10px 12px;
      margin:4px 0;
      border-radius:13px;
      color:#c8d3e4;
      text-decoration:none;
      border:1px solid transparent;
      font-size:14px;
    }
    .nav-item span:first-child{display:flex;align-items:center;gap:10px}
    .nav-dot{
      width:8px;
      height:8px;
      border-radius:99px;
      background:rgba(255,255,255,.22);
    }
    .nav-item.active{
      background:linear-gradient(135deg, rgba(197,160,33,.16), rgba(59,130,246,.10));
      border-color:var(--line-2);
      color:#fff;
    }
    .nav-item.active .nav-dot{background:var(--gold)}
    .nav-pill{
      font-size:11px;
      color:var(--gold-2);
      border:1px solid rgba(197,160,33,.28);
      padding:2px 7px;
      border-radius:999px;
    }

    .workspace{min-width:0;display:flex;flex-direction:column}
    .topbar{
      position:sticky;
      top:0;
      z-index:15;
      display:grid;
      grid-template-columns:1fr auto;
      align-items:center;
      gap:16px;
      padding:14px 22px;
      background:rgba(8,12,20,.78);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
    }

    .global-search{
      display:flex;
      align-items:center;
      gap:10px;
      min-width:0;
      background:rgba(255,255,255,.045);
      border:1px solid var(--line);
      border-radius:14px;
      padding:10px 12px;
    }
    .global-search input{
      width:100%;
      min-width:0;
      color:var(--text);
      background:transparent;
      border:0;
      outline:0;
      font-size:14px;
    }
    .top-actions{display:flex;align-items:center;gap:10px;white-space:nowrap}
    .icon-btn,.primary-btn,.ghost-btn,.danger-btn,.gold-btn{
      border:1px solid var(--line);
      color:var(--text);
      background:rgba(255,255,255,.045);
      border-radius:13px;
      min-height:38px;
      padding:9px 12px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      font-size:13px;
      font-weight:700;
    }
    .icon-btn{width:40px;padding:0;position:relative}
    .primary-btn{background:linear-gradient(135deg, rgba(59,130,246,.95), rgba(37,99,235,.75));border-color:rgba(106,167,255,.4)}
    .gold-btn{background:linear-gradient(135deg, rgba(197,160,33,.92), rgba(197,160,33,.52));border-color:rgba(240,207,102,.42);color:#07101f}
    .danger-btn{background:rgba(251,113,133,.09);border-color:rgba(251,113,133,.26);color:#fecdd3}
    .ghost-btn:hover,.icon-btn:hover,.primary-btn:hover,.gold-btn:hover,.danger-btn:hover{filter:brightness(1.08)}
    .timer{
      color:#dce7f7;
      font-variant-numeric:tabular-nums;
      font-size:13px;
      border:1px solid rgba(45,212,191,.22);
      background:rgba(45,212,191,.08);
      padding:9px 10px;
      border-radius:13px;
    }
    .pulse{
      position:absolute;
      top:7px;
      right:7px;
      width:8px;
      height:8px;
      border-radius:99px;
      background:var(--red);
      box-shadow:0 0 0 4px rgba(251,113,133,.13);
    }

    main{padding:22px;min-width:0}
    .breadcrumb{color:var(--muted);font-size:13px;margin-bottom:12px}
    .breadcrumb strong{color:#dbe6f6}
    .page-head{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:18px;
      margin-bottom:18px;
    }
    h1{margin:0;font-size:28px;letter-spacing:-.04em}
    .subtitle{margin:8px 0 0;color:var(--muted);line-height:1.45;max-width:850px}
    .badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:13px}
    .badge{
      display:inline-flex;
      align-items:center;
      gap:7px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#cbd6e8;
      border-radius:999px;
      padding:6px 9px;
      font-size:12px;
      font-weight:750;
    }
    .badge.green{color:#a7f3d0;border-color:rgba(45,212,191,.26);background:rgba(45,212,191,.08)}
    .badge.yellow{color:#fde68a;border-color:rgba(245,158,11,.28);background:rgba(245,158,11,.08)}
    .badge.red{color:#fecdd3;border-color:rgba(251,113,133,.28);background:rgba(251,113,133,.08)}
    .badge.purple{color:#ddd6fe;border-color:rgba(167,139,250,.28);background:rgba(167,139,250,.08)}
    .badge.blue{color:#bfdbfe;border-color:rgba(59,130,246,.28);background:rgba(59,130,246,.08)}

    .grid{
      display:grid;
      grid-template-columns:minmax(0,1.55fr) 380px;
      gap:18px;
      align-items:start;
    }
    .panel{
      background:linear-gradient(180deg, rgba(16,23,37,.92), rgba(12,18,30,.90));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }
    .panel.soft{box-shadow:none}
    .panel-head{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:15px 16px;
      border-bottom:1px solid var(--line);
      background:rgba(255,255,255,.025);
    }
    .panel-title{font-size:15px;font-weight:820}
    .panel-note{font-size:12px;color:var(--muted);margin-top:3px}
    .panel-body{padding:16px}
    .stat-row{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:18px;
    }
    .stat{
      padding:14px;
      border-radius:16px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      min-height:104px;
    }
    .stat-label{font-size:12px;color:var(--muted)}
    .stat-value{font-size:24px;font-weight:850;margin-top:8px;letter-spacing:-.04em}
    .stat-foot{font-size:12px;color:var(--muted);margin-top:8px;line-height:1.35}

    .admin-tabs{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      padding:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.025);
      border-radius:16px;
      margin-bottom:16px;
    }
    .tab-btn{
      border:1px solid transparent;
      background:transparent;
      color:var(--muted);
      padding:9px 12px;
      border-radius:12px;
      font-size:13px;
      font-weight:760;
    }
    .tab-btn.active{
      color:#fff;
      background:rgba(197,160,33,.11);
      border-color:rgba(197,160,33,.26);
    }

    .settings-layout{
      display:grid;
      grid-template-columns:280px 1fr;
      gap:14px;
    }
    .side-list{
      border:1px solid var(--line);
      border-radius:16px;
      overflow:hidden;
      background:rgba(255,255,255,.025);
    }
    .side-option{
      width:100%;
      display:flex;
      align-items:flex-start;
      gap:10px;
      text-align:left;
      background:transparent;
      color:var(--text);
      border:0;
      border-bottom:1px solid var(--line);
      padding:13px;
    }
    .side-option:last-child{border-bottom:0}
    .side-option.active{background:linear-gradient(135deg, rgba(59,130,246,.12), rgba(197,160,33,.07))}
    .side-icon{
      width:28px;
      height:28px;
      border-radius:10px;
      display:grid;
      place-items:center;
      background:rgba(59,130,246,.10);
      color:#bfdbfe;
      flex:0 0 auto;
    }
    .side-title{font-size:13px;font-weight:800}
    .side-desc{font-size:12px;color:var(--muted);margin-top:3px;line-height:1.35}

    .form-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }
    .field{display:flex;flex-direction:column;gap:7px}
    .field.full{grid-column:1/-1}
    label{font-size:12px;color:#c7d2e5;font-weight:760}
    input,select,textarea{
      width:100%;
      border:1px solid var(--line);
      background:rgba(4,8,15,.52);
      color:var(--text);
      border-radius:12px;
      padding:11px 12px;
      outline:0;
      font-size:13px;
    }
    textarea{min-height:88px;resize:vertical}
    .hint{font-size:11px;color:var(--muted)}
    .toggle-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:12px;
      border:1px solid var(--line);
      border-radius:14px;
      background:rgba(255,255,255,.025);
      margin-top:12px;
    }
    .toggle-title{font-size:13px;font-weight:800}
    .toggle-desc{font-size:12px;color:var(--muted);margin-top:3px}
    .switch{
      position:relative;
      width:44px;
      height:24px;
      flex:0 0 auto;
    }
    .switch input{display:none}
    .slider{
      position:absolute;
      inset:0;
      border-radius:999px;
      background:rgba(255,255,255,.13);
      border:1px solid var(--line);
      transition:.2s;
    }
    .slider:before{
      content:"";
      position:absolute;
      top:3px;
      left:3px;
      width:16px;
      height:16px;
      border-radius:99px;
      background:#dbe7f6;
      transition:.2s;
    }
    .switch input:checked + .slider{
      background:rgba(197,160,33,.36);
      border-color:rgba(197,160,33,.42);
    }
    .switch input:checked + .slider:before{transform:translateX(20px);background:var(--gold-2)}

    .toolbar{
      display:flex;
      justify-content:space-between;
      gap:12px;
      flex-wrap:wrap;
      margin:16px 0 12px;
    }
    .filters{display:flex;gap:8px;flex-wrap:wrap}
    .mini-input{max-width:220px;padding:9px 10px;min-height:38px}
    table{
      width:100%;
      border-collapse:separate;
      border-spacing:0;
      overflow:hidden;
      font-size:13px;
    }
    th,td{
      padding:12px 10px;
      border-bottom:1px solid var(--line);
      text-align:left;
      vertical-align:middle;
    }
    th{
      color:var(--muted);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
      background:rgba(255,255,255,.025);
      font-weight:850;
    }
    tr:hover td{background:rgba(255,255,255,.025)}
    .compact{font-size:12px;color:var(--muted)}
    .row-actions{display:flex;gap:6px;justify-content:flex-end}
    .tiny-btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#dbe7f6;
      border-radius:10px;
      padding:7px 9px;
      font-size:12px;
      font-weight:760;
    }

    .context-card{
      border:1px solid var(--line);
      border-radius:16px;
      background:rgba(255,255,255,.028);
      padding:14px;
      margin-bottom:12px;
    }
    .context-title{font-weight:840;font-size:14px;margin-bottom:8px}
    .kv{
      display:grid;
      grid-template-columns:112px 1fr;
      gap:8px;
      font-size:12px;
      padding:7px 0;
      border-bottom:1px dashed rgba(255,255,255,.08);
    }
    .kv:last-child{border-bottom:0}
    .kv span:first-child{color:var(--muted)}
    .mono{font-family:var(--mono);font-size:12px}
    .ai-box{
      border:1px solid rgba(167,139,250,.24);
      background:linear-gradient(135deg, rgba(167,139,250,.10), rgba(59,130,246,.06));
      border-radius:16px;
      padding:14px;
    }
    .ai-box p{margin:8px 0 0;color:#d6def0;font-size:13px;line-height:1.45}
    .log-list{display:flex;flex-direction:column;gap:10px}
    .log-item{
      display:grid;
      grid-template-columns:84px 1fr;
      gap:10px;
      padding:10px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.026);
      border-radius:14px;
    }
    .log-time{font-family:var(--mono);font-size:11px;color:var(--muted)}
    .log-text{font-size:12px;color:#d5dfed;line-height:1.35}
    .log-text strong{color:#fff}

    .state-board{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:10px;
      margin-top:14px;
    }
    .state-tile{
      border:1px solid var(--line);
      background:rgba(255,255,255,.025);
      border-radius:14px;
      padding:12px;
      min-height:86px;
    }
    .state-tile b{font-size:12px}
    .state-tile p{margin:6px 0 0;color:var(--muted);font-size:11px;line-height:1.35}

    .drawer,.modal-backdrop{
      position:fixed;
      inset:0;
      display:none;
      z-index:50;
    }
    .drawer.open,.modal-backdrop.open{display:block}
    .drawer:before,.modal-backdrop:before{
      content:"";
      position:absolute;
      inset:0;
      background:rgba(0,0,0,.55);
      backdrop-filter:blur(3px);
    }
    .drawer-panel{
      position:absolute;
      right:0;
      top:0;
      height:100%;
      width:min(560px,100%);
      background:linear-gradient(180deg,#101827,#0b111c);
      border-left:1px solid var(--line);
      box-shadow:var(--shadow);
      overflow:auto;
      padding:18px;
    }
    .drawer-head,.modal-head{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
      margin-bottom:16px;
    }
    .drawer-head h2,.modal-head h2{margin:0;font-size:20px;letter-spacing:-.03em}
    .modal-box{
      position:relative;
      width:min(620px,calc(100% - 28px));
      margin:8vh auto;
      background:linear-gradient(180deg,#111a2b,#0b111c);
      border:1px solid var(--line);
      border-radius:22px;
      box-shadow:var(--shadow);
      padding:18px;
    }
    .close-btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:#fff;
      width:36px;
      height:36px;
      border-radius:12px;
    }

    .result-box{
      display:none;
      border:1px solid rgba(45,212,191,.24);
      background:rgba(45,212,191,.06);
      border-radius:16px;
      padding:14px;
      margin-top:14px;
    }
    .result-box.show{display:block}
    .result-title{font-weight:850;font-size:14px;color:#ccfbf1}
    .result-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:10px;
      margin-top:10px;
    }
    .dry-run{
      display:none;
      border:1px solid rgba(167,139,250,.25);
      background:rgba(167,139,250,.07);
      border-radius:16px;
      padding:14px;
      margin-top:14px;
    }
    .dry-run.show{display:block}
    .skeleton{
      display:none;
      padding:16px;
      border:1px solid var(--line);
      border-radius:16px;
      margin-top:14px;
    }
    .skeleton.show{display:block}
    .sk-line{
      height:13px;
      border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.05), rgba(255,255,255,.13), rgba(255,255,255,.05));
      background-size:220% 100%;
      animation:shine 1.2s infinite;
      margin:10px 0;
    }
    @keyframes shine{to{background-position:-220% 0}}

    .empty-state,.no-results,.error-state,.pending-state,.no-permission{
      display:none;
      text-align:center;
      padding:26px;
      border:1px dashed rgba(255,255,255,.14);
      border-radius:18px;
      color:var(--muted);
      background:rgba(255,255,255,.025);
      margin-top:14px;
    }
    .empty-state.show,.no-results.show,.error-state.show,.pending-state.show,.no-permission.show{display:block}
    .error-state{border-color:rgba(251,113,133,.34);background:rgba(251,113,133,.06)}
    .pending-state{border-color:rgba(245,158,11,.34);background:rgba(245,158,11,.06)}
    .no-permission{border-color:rgba(167,139,250,.32);background:rgba(167,139,250,.06)}

    .approval-strip{
      display:none;
      margin-top:14px;
      padding:12px;
      border-radius:16px;
      border:1px solid rgba(245,158,11,.26);
      background:rgba(245,158,11,.07);
      color:#fde68a;
      font-size:13px;
      line-height:1.4;
    }
    .approval-strip.show{display:block}

    .mobile-bar{display:none}

    @media (max-width:1180px){
      .grid{grid-template-columns:1fr}
      .context-panel{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
      .context-panel .panel-head,.context-panel .panel-body{grid-column:1/-1}
    }
    @media (max-width:900px){
      .app{grid-template-columns:1fr}
      .sidebar{display:none}
      .topbar{grid-template-columns:1fr;gap:10px;padding:12px}
      .top-actions{overflow:auto;padding-bottom:2px}
      main{padding:14px 12px 82px}
      .page-head{flex-direction:column}
      .stat-row,.state-board{grid-template-columns:repeat(2,minmax(0,1fr))}
      .settings-layout{grid-template-columns:1fr}
      .form-grid{grid-template-columns:1fr}
      .context-panel{display:block}
      .table-wrap{overflow:auto}
      table{min-width:760px}
      .mobile-bar{
        display:flex;
        position:fixed;
        bottom:0;
        left:0;
        right:0;
        z-index:30;
        background:rgba(8,12,20,.9);
        backdrop-filter:blur(16px);
        border-top:1px solid var(--line);
        padding:9px;
        gap:8px;
      }
      .mobile-bar button{flex:1}
    }
    @media (max-width:520px){
      h1{font-size:23px}
      .stat-row,.state-board,.result-grid{grid-template-columns:1fr}
      .top-actions .timer,.top-actions .ghost-btn.hide-sm{display:none}
      .panel-body{padding:13px}
      .drawer-panel{padding:14px}
      .kv{grid-template-columns:1fr}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" aria-label="Navegação principal">
      <div class="brand">
        <div class="brand-mark">LO</div>
        <div>
          <div class="brand-title">LegalOS</div>
          <div class="brand-sub">Central jurídica operacional</div>
        </div>
      </div>

      <div class="nav-section">
        <div class="nav-label">Operação</div>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Central de Comando</span></a>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Pessoas</span></a>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Processos</span></a>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Documentos</span></a>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Contratos</span></a>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>CRM</span></a>
      </div>

      <div class="nav-section">
        <div class="nav-label">Gestão</div>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Financeiro</span></a>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Comunicações</span><b class="nav-pill">12</b></a>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Automações</span></a>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Relatórios</span></a>
        <a class="nav-item active" href="#"><span><i class="nav-dot"></i>Administração</span></a>
      </div>

      <div class="nav-section">
        <div class="nav-label">Canais</div>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>Portal do Cliente</span></a>
        <a class="nav-item" href="#"><span><i class="nav-dot"></i>IA Jurídica Assistiva</span><b class="nav-pill">auditável</b></a>
      </div>
    </aside>

    <div class="workspace">
      <header class="topbar">
        <div class="global-search">
          <span>⌕</span>
          <input id="globalSearch" type="search" placeholder="Buscar avisos, regra, perfil, integração, responsável ou log">
        </div>
        <div class="top-actions">
          <button class="primary-btn" onclick="openDrawer('newRuleDrawer')">+ Novo</button>
          <span class="timer" id="timer">00:00:00</span>
          <button class="icon-btn" onclick="openDrawer('notificationsDrawer')" aria-label="Notificações">🔔<i class="pulse"></i></button>
          <button class="ghost-btn hide-sm" onclick="showState('pending')">Fila: 7 automações</button>
          <button class="ghost-btn hide-sm" onclick="openDrawer('integrationDrawer')">Integrações: 2 pendentes</button>
          <button class="gold-btn" onclick="openDrawer('aiDrawer')">IA contextual</button>
          <button class="icon-btn" onclick="openDrawer('userDrawer')" aria-label="Usuário">JD</button>
        </div>
      </header>

      <main>
        <div class="breadcrumb">Administração / Configurações / <strong>Preferências de avisos</strong></div>

        <section class="page-head">
          <div>
            <h1>Preferências de avisos</h1>
            <p class="subtitle">
              Configure como o LegalOS prioriza, distribui, silencia, escala e registra avisos administrativos, jurídicos, financeiros, de segurança e de IA. Cada alteração mantém fonte, vínculo, permissão, responsável e trilha de auditoria.
            </p>
            <div class="badges">
              <span class="badge green">● Operação com dados</span>
              <span class="badge yellow">2 integrações pendentes</span>
              <span class="badge purple">Dry-run disponível</span>
              <span class="badge blue">Revisão humana obrigatória</span>
            </div>
          </div>
          <div class="top-actions">
            <button class="ghost-btn" onclick="openDrawer('logsDrawer')">Ver logs</button>
            <button class="ghost-btn" onclick="exportAudit()">Exportar auditoria</button>
            <button class="gold-btn" onclick="openModal('confirmSaveModal')">Salvar alterações</button>
          </div>
        </section>

        <section class="stat-row" aria-label="Status geral">
          <div class="stat">
            <div class="stat-label">Regras ativas</div>
            <div class="stat-value">18</div>
            <div class="stat-foot">4 críticas exigem dupla confirmação.</div>
          </div>
          <div class="stat">
            <div class="stat-label">Avisos nas últimas 24h</div>
            <div class="stat-value">142</div>
            <div class="stat-foot">89% entregues no canal preferencial.</div>
          </div>
          <div class="stat">
            <div class="stat-label">Último teste</div>
            <div class="stat-value">14:42</div>
            <div class="stat-foot">Simulação sem envio externo real.</div>
          </div>
          <div class="stat">
            <div class="stat-label">Risco operacional</div>
            <div class="stat-value">Médio</div>
            <div class="stat-foot">Lacuna: WhatsApp aguardando homologação.</div>
          </div>
        </section>

        <div class="grid">
          <section class="panel">
            <div class="panel-head">
              <div>
                <div class="panel-title">Matriz de configuração de avisos</div>
                <div class="panel-note">Preferências por escopo, perfil, canal, janela silenciosa, custo, limite e revisão.</div>
              </div>
              <div class="top-actions">
                <button class="ghost-btn" onclick="showState('loading')">Carregar estados</button>
                <button class="primary-btn" onclick="openDrawer('newRuleDrawer')">Adicionar regra</button>
              </div>
            </div>

            <div class="panel-body">
              <nav class="admin-tabs" aria-label="Navegação administrativa interna">
                <button class="tab-btn active" onclick="switchTab(this,'tab-config')">Configuração</button>
                <button class="tab-btn" onclick="switchTab(this,'tab-matrix')">Matriz por perfil</button>
                <button class="tab-btn" onclick="switchTab(this,'tab-dryrun')">Teste e dry-run</button>
                <button class="tab-btn" onclick="switchTab(this,'tab-states')">Estados operacionais</button>
              </nav>

              <div id="tab-config" class="tab-content">
                <div class="settings-layout">
                  <div class="side-list">
                    <button class="side-option active" onclick="selectSideOption(this,'Avisos críticos')">
                      <span class="side-icon">!</span>
                      <span>
                        <span class="side-title">Avisos críticos</span>
                        <span class="side-desc">Segurança, certificados, prazo fatal e falha externa.</span>
                      </span>
                    </button>
                    <button class="side-option" onclick="selectSideOption(this,'Avisos jurídicos')">
                      <span class="side-icon">§</span>
                      <span>
                        <span class="side-title">Avisos jurídicos</span>
                        <span class="side-desc">Publicações, intimações fictícias, contratos e documentos.</span>
                      </span>
                    </button>
                    <button class="side-option" onclick="selectSideOption(this,'Avisos financeiros')">
                      <span class="side-icon">R$</span>
                      <span>
                        <span class="side-title">Avisos financeiros</span>
                        <span class="side-desc">Cobranças, limites, custos e aprovações.</span>
                      </span>
                    </button>
                    <button class="side-option" onclick="selectSideOption(this,'Avisos de IA')">
                      <span class="side-icon">IA</span>
                      <span>
                        <span class="side-title">Avisos de IA</span>
                        <span class="side-desc">Resumo, classificação, recomendação e revisão humana.</span>
                      </span>
                    </button>
                  </div>

                  <div>
                    <div class="form-grid">
                      <div class="field">
                        <label for="configName">Configuração</label>
                        <input id="configName" value="Escalonamento de aviso crítico">
                        <span class="hint">Nome exibido nos logs e na auditoria.</span>
                      </div>
                      <div class="field">
                        <label for="owner">Responsável</label>
                        <select id="owner">
                          <option>Maria Demo Oliveira — Administração</option>
                          <option>João Exemplo Santos — Tecnologia</option>
                          <option>DPO Demo — Compliance</option>
                        </select>
                        <span class="hint">Responsável pela aprovação humana.</span>
                      </div>
                      <div class="field">
                        <label for="scope">Escopo</label>
                        <select id="scope">
                          <option>Todo o escritório</option>
                          <option>Somente sócios gestores</option>
                          <option>Equipe societária</option>
                          <option>Cliente: Atlas Equipamentos Ltda.</option>
                          <option>Cliente: Grupo Horizonte S.A.</option>
                        </select>
                      </div>
                      <div class="field">
                        <label for="permission">Permissão mínima</label>
                        <select id="permission">
                          <option>Administrador</option>
                          <option>Sócio gestor</option>
                          <option>Responsável técnico</option>
                          <option>DPO/Compliance</option>
                        </select>
                      </div>
                      <div class="field">
                        <label for="primaryChannel">Canal principal</label>
                        <select id="primaryChannel">
                          <option>Central LegalOS</option>
                          <option>E-mail institucional .test</option>
                          <option>WhatsApp corporativo pendente</option>
                          <option>Portal do Cliente</option>
                        </select>
                      </div>
                      <div class="field">
                        <label for="limit">Limite e custo</label>
                        <input id="limit" value="Até 300 avisos/dia · custo simulado R$ 0,18 por envio externo">
                      </div>
                      <div class="field full">
                        <label for="ruleText">Regra operacional</label>
                        <textarea id="ruleText">Quando houver prazo crítico, falha de certificado, integração pendente, recomendação de IA com confiança abaixo de 82% ou custo fora do limite, avisar o responsável e exigir revisão humana antes de registrar nota ou tarefa.</textarea>
                      </div>
                    </div>

                    <div class="toggle-row">
                      <div>
                        <div class="toggle-title">Revisão humana obrigatória</div>
                        <div class="toggle-desc">Bloqueia envio externo e registro automático quando houver impacto jurídico, financeiro, administrativo ou uso de IA.</div>
                      </div>
                      <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
                    </div>

                    <div class="toggle-row">
                      <div>
                        <div class="toggle-title">Mascarar segredo/certificado em logs</div>
                        <div class="toggle-desc">Exibe apenas final demonstrativo do segredo: <span class="mono">••••-DEMO-91F</span>.</div>
                      </div>
                      <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
                    </div>

                    <div class="toolbar">
                      <div class="filters">
                        <button class="ghost-btn" onclick="runTest()">Testar integração</button>
                        <button class="ghost-btn" onclick="runDryRun()">Simular dry-run</button>
                        <button class="ghost-btn" onclick="openDrawer('registerDrawer')">Registrar como nota/tarefa</button>
                      </div>
                      <button class="danger-btn" onclick="openModal('revokeModal')">Revogar/desativar</button>
                    </div>

                    <div id="testResult" class="result-box">
                      <div class="result-title">Teste concluído sem envio real</div>
                      <div class="result-grid">
                        <div class="kv"><span>Fonte</span><strong>Configuração local demonstrativa</strong></div>
                        <div class="kv"><span>Status</span><strong>Canal Central LegalOS operacional</strong></div>
                        <div class="kv"><span>Vínculo</span><strong>Administração / Preferências de avisos</strong></div>
                        <div class="kv"><span>Auditoria</span><strong class="mono">LOG-AVISO-150-TESTE</strong></div>
                      </div>
                    </div>

                    <div id="dryRunBox" class="dry-run">
                      <div class="result-title">Dry-run: 12 avisos seriam afetados</div>
                      <p class="compact">Nenhum aviso foi enviado. A simulação detectou 3 avisos críticos, 5 jurídicos, 2 financeiros e 2 de IA aguardando revisão humana.</p>
                      <div class="result-grid">
                        <div class="kv"><span>Confiança IA</span><strong>78% — abaixo do limite</strong></div>
                        <div class="kv"><span>Lacuna</span><strong>WhatsApp pendente</strong></div>
                        <div class="kv"><span>Ação sugerida</span><strong>Criar tarefa de revisão</strong></div>
                        <div class="kv"><span>Permissão</span><strong>Sócio gestor ou Admin</strong></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div id="tab-matrix" class="tab-content" hidden>
                <div class="toolbar">
                  <div class="filters">
                    <input class="mini-input" id="tableFilter" oninput="filterTable()" placeholder="Filtrar regra ou responsável">
                    <select class="mini-input" onchange="showState(this.value)">
                      <option value="data">Com dados</option>
                      <option value="empty">Vazio</option>
                      <option value="noresult">Filtro sem resultado</option>
                      <option value="error">Erro recuperável</option>
                      <option value="nopermission">Sem permissão</option>
                    </select>
                  </div>
                  <div class="filters">
                    <button class="ghost-btn" onclick="selectBatch()">Ação em lote</button>
                    <button class="ghost-btn" onclick="openDrawer('logsDrawer')">Ver logs</button>
                  </div>
                </div>

                <div class="table-wrap" id="tableWrap">
                  <table>
                    <thead>
                      <tr>
                        <th><input type="checkbox" aria-label="Selecionar todos"></th>
                        <th>Configuração</th>
                        <th>Responsável</th>
                        <th>Status</th>
                        <th>Escopo</th>
                        <th>Último teste</th>
                        <th>Custo/limite</th>
                        <th style="text-align:right">Ações</th>
                      </tr>
                    </thead>
                    <tbody id="rulesTable">
                      <tr onclick="previewRule('Prazos críticos', 'Maria Demo Oliveira', 'Ativa', 'Todo o escritório')">
                        <td><input type="checkbox"></td>
                        <td><strong>Prazos críticos</strong><div class="compact">Fonte: calendário interno e publicações fictícias</div></td>
                        <td>Maria Demo Oliveira</td>
                        <td><span class="badge green">Ativa</span></td>
                        <td>Todo o escritório</td>
                        <td>22/06/2026 14:42</td>
                        <td>300/dia</td>
                        <td class="row-actions"><button class="tiny-btn" onclick="event.stopPropagation();openDrawer('editDrawer')">Editar</button><button class="tiny-btn" onclick="event.stopPropagation();runDryRun()">Simular</button></td>
                      </tr>
                      <tr onclick="previewRule('Certificado próximo do vencimento', 'João Exemplo Santos', 'Aguardando aprovação', 'Administração')">
                        <td><input type="checkbox"></td>
                        <td><strong>Certificado próximo do vencimento</strong><div class="compact">Segredo: ••••-DEMO-91F</div></td>
                        <td>João Exemplo Santos</td>
                        <td><span class="badge yellow">Aguardando aprovação</span></td>
                        <td>Administração</td>
                        <td>22/06/2026 13:10</td>
                        <td>Sem custo externo</td>
                        <td class="row-actions"><button class="tiny-btn" onclick="event.stopPropagation();openModal('confirmSaveModal')">Aprovar</button><button class="tiny-btn" onclick="event.stopPropagation();openDrawer('logsDrawer')">Logs</button></td>
                      </tr>
                      <tr onclick="previewRule('IA com baixa confiança', 'DPO Demo', 'Revisão humana', 'DPO/Compliance')">
                        <td><input type="checkbox"></td>
                        <td><strong>IA com baixa confiança</strong><div class="compact">Confiança mínima: 82%</div></td>
                        <td>DPO Demo</td>
                        <td><span class="badge purple">Revisão humana</span></td>
                        <td>DPO/Compliance</td>
                        <td>22/06/2026 12:55</td>
                        <td>50 análises/dia</td>
                        <td class="row-actions"><button class="tiny-btn" onclick="event.stopPropagation();openDrawer('aiDrawer')">IA</button><button class="tiny-btn" onclick="event.stopPropagation();openDrawer('registerDrawer')">Tarefa</button></td>
                      </tr>
                      <tr onclick="previewRule('Canal externo indisponível', 'João Exemplo Santos', 'Integração pendente', 'Comunicações')">
                        <td><input type="checkbox"></td>
                        <td><strong>Canal externo indisponível</strong><div class="compact">WhatsApp corporativo em homologação</div></td>
                        <td>João Exemplo Santos</td>
                        <td><span class="badge red">Integração pendente</span></td>
                        <td>Comunicações</td>
                        <td>21/06/2026 18:22</td>
                        <td>Bloqueado</td>
                        <td class="row-actions"><button class="tiny-btn" onclick="event.stopPropagation();openDrawer('integrationDrawer')">Corrigir</button><button class="tiny-btn" onclick="event.stopPropagation();showState('pending')">Estado</button></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div id="skeleton" class="skeleton">
                  <div class="sk-line" style="width:72%"></div>
                  <div class="sk-line" style="width:94%"></div>
                  <div class="sk-line" style="width:81%"></div>
                  <div class="sk-line" style="width:56%"></div>
                </div>
                <div id="emptyState" class="empty-state"><strong>Nenhuma preferência cadastrada.</strong><br>Use “Adicionar regra” para criar a primeira preferência de avisos com fonte, escopo e aprovação.</div>
                <div id="noResults" class="no-results"><strong>Nenhum resultado encontrado.</strong><br>Revise filtros de perfil, status ou responsável.</div>
                <div id="errorState" class="error-state"><strong>Erro recuperável ao consultar integrações.</strong><br>Os dados locais continuam disponíveis. Refaça o teste ou consulte os logs.</div>
                <div id="pendingState" class="pending-state"><strong>Integração pendente.</strong><br>O envio externo foi bloqueado até revisão técnica. Central LegalOS permanece como canal seguro.</div>
                <div id="noPermission" class="no-permission"><strong>Sem permissão para alteração crítica.</strong><br>Solicite aprovação de administrador ou sócio gestor.</div>
                <div id="approvalStrip" class="approval-strip">Aguardando aprovação humana: a alteração foi preparada, mas ainda não foi aplicada. Fonte, vínculo e responsável foram anexados à trilha de auditoria.</div>
              </div>

              <div id="tab-dryrun" class="tab-content" hidden>
                <div class="context-card">
                  <div class="context-title">Simulador de impacto</div>
                  <div class="form-grid">
                    <div class="field">
                      <label>Cenário</label>
                      <select>
                        <option>Falha de certificado + prazo crítico</option>
                        <option>IA com baixa confiança</option>
                        <option>Custo externo acima do limite</option>
                        <option>Canal WhatsApp pendente</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Perfil testado</label>
                      <select>
                        <option>Sócio gestor</option>
                        <option>Administrador</option>
                        <option>Responsável técnico</option>
                        <option>Usuário sem permissão</option>
                      </select>
                    </div>
                  </div>
                  <div class="toolbar">
                    <button class="primary-btn" onclick="runDryRun()">Executar dry-run</button>
                    <button class="ghost-btn" onclick="showState('nopermission')">Simular sem permissão</button>
                    <button class="ghost-btn" onclick="showState('error')">Simular erro recuperável</button>
                  </div>
                </div>
                <div id="dryRunBox2" class="dry-run show">
                  <div class="result-title">Última simulação registrada</div>
                  <p class="compact">Fonte: ambiente demonstrativo. Resultado não enviado para clientes, canais externos ou integrações reais.</p>
                  <div class="result-grid">
                    <div class="kv"><span>Avisos bloqueados</span><strong>5</strong></div>
                    <div class="kv"><span>Revisão humana</span><strong>Obrigatória</strong></div>
                    <div class="kv"><span>Log</span><strong class="mono">LOG-DRY-150-220626</strong></div>
                    <div class="kv"><span>Próxima ação</span><strong>Registrar tarefa para responsável</strong></div>
                  </div>
                </div>
              </div>

              <div id="tab-states" class="tab-content" hidden>
                <div class="state-board">
                  <button class="state-tile" onclick="showState('loading')"><b>Carregando</b><p>Exibe skeleton operacional sem quebrar layout.</p></button>
                  <button class="state-tile" onclick="showState('empty')"><b>Vazio</b><p>Nenhuma preferência cadastrada no escopo.</p></button>
                  <button class="state-tile" onclick="showState('noresult')"><b>Filtro sem resultado</b><p>Busca não encontrou regra compatível.</p></button>
                  <button class="state-tile" onclick="showState('error')"><b>Erro recuperável</b><p>Integração falhou, dados locais preservados.</p></button>
                  <button class="state-tile" onclick="showState('pending')"><b>Integração pendente</b><p>Envio externo bloqueado para segurança.</p></button>
                  <button class="state-tile" onclick="runDryRun()"><b>Dry-run</b><p>Simula impacto sem executar envio.</p></button>
                  <button class="state-tile" onclick="showApproval()"><b>Aguardando aprovação</b><p>Trava alteração sensível até validação.</p></button>
                  <button class="state-tile" onclick="showState('nopermission')"><b>Sem permissão</b><p>Impede ação crítica por perfil insuficiente.</p></button>
                </div>
              </div>
            </div>
          </section>

          <aside class="panel context-panel">
            <div class="panel-head">
              <div>
                <div class="panel-title">Preview e contexto auditável</div>
                <div class="panel-note">Selecione uma regra para ver fonte, vínculo, status e logs.</div>
              </div>
            </div>
            <div class="panel-body">
              <div class="context-card">
                <div class="context-title" id="previewTitle">Prazos críticos</div>
                <div class="kv"><span>Responsável</span><strong id="previewOwner">Maria Demo Oliveira</strong></div>
                <div class="kv"><span>Status</span><strong id="previewStatus">Ativa</strong></div>
                <div class="kv"><span>Escopo</span><strong id="previewScope">Todo o escritório</strong></div>
                <div class="kv"><span>Fonte</span><strong>Publicação fictícia de 19/06/2026 + calendário interno</strong></div>
                <div class="kv"><span>Indexação</span><strong>22/06/2026 14:40</strong></div>
                <div class="kv"><span>Permissão</span><strong>Administrador ou sócio gestor</strong></div>
                <div class="kv"><span>Log</span><strong class="mono">AUD-150-0007</strong></div>
              </div>

              <div class="ai-box">
                <div class="context-title">IA contextual discreta</div>
                <span class="badge purple">Análise auditável</span>
                <p>A IA sugere manter revisão humana obrigatória para avisos de baixa confiança e criar tarefa quando a lacuna envolver integração pendente, segredo mascarado ou custo acima do limite.</p>
                <div class="toolbar">
                  <button class="ghost-btn" onclick="openDrawer('aiDrawer')">Ver análise</button>
                  <button class="ghost-btn" onclick="openDrawer('registerDrawer')">Registrar tarefa</button>
                </div>
              </div>

              <div class="context-card">
                <div class="context-title">Últimos logs</div>
                <div class="log-list">
                  <div class="log-item">
                    <div class="log-time">14:42</div>
                    <div class="log-text"><strong>Teste</strong> executado por Maria Demo Oliveira. Canal externo não acionado.</div>
                  </div>
                  <div class="log-item">
                    <div class="log-time">13:10</div>
                    <div class="log-text"><strong>Aprovação</strong> solicitada para certificado demonstrativo mascarado.</div>
                  </div>
                  <div class="log-item">
                    <div class="log-time">12:55</div>
                    <div class="log-text"><strong>IA</strong> apontou confiança de 78% e bloqueou registro automático.</div>
                  </div>
                </div>
              </div>

              <div class="context-card">
                <div class="context-title">Ajuda contextual</div>
                <p class="compact">Use dry-run antes de salvar alterações que afetem avisos críticos, integrações externas, custo, segredo/certificado ou recomendação de IA. Ação sensível sem revisão humana é como café frio em reunião longa: até funciona, mas ninguém sai feliz.</p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  </div>

  <div class="mobile-bar">
    <button class="ghost-btn" onclick="openDrawer('logsDrawer')">Logs</button>
    <button class="primary-btn" onclick="openDrawer('newRuleDrawer')">Adicionar</button>
    <button class="gold-btn" onclick="openModal('confirmSaveModal')">Salvar</button>
  </div>

  <section id="newRuleDrawer" class="drawer" aria-hidden="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Adicionar preferência de aviso</h2>
          <p class="panel-note">Crie uma regra com fonte, escopo, permissão, teste e revisão humana.</p>
        </div>
        <button class="close-btn" onclick="closeDrawer('newRuleDrawer')">×</button>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>Nome da regra</label>
          <input value="Aviso de publicação sensível">
        </div>
        <div class="field">
          <label>Status inicial</label>
          <select><option>Aguardando aprovação</option><option>Ativa após teste</option><option>Rascunho</option></select>
        </div>
        <div class="field">
          <label>Fonte</label>
          <select><option>Publicações fictícias</option><option>Calendário interno</option><option>Integração demonstrativa</option><option>IA assistiva</option></select>
        </div>
        <div class="field">
          <label>Perfil mínimo</label>
          <select><option>Administrador</option><option>Sócio gestor</option><option>DPO/Compliance</option></select>
        </div>
        <div class="field full">
          <label>Critério de disparo</label>
          <textarea>Disparar aviso quando houver publicação fictícia vinculada a cliente estratégico, contrato sensível ou tarefa com prazo inferior a 24 horas.</textarea>
        </div>
      </div>
      <div class="context-card">
        <div class="context-title">Segurança da ação</div>
        <div class="kv"><span>Envio externo</span><strong>Bloqueado até teste</strong></div>
        <div class="kv"><span>Auditoria</span><strong class="mono">Será criada após salvar</strong></div>
        <div class="kv"><span>Revisão</span><strong>Humana obrigatória</strong></div>
      </div>
      <div class="toolbar">
        <button class="ghost-btn" onclick="runTest()">Testar antes</button>
        <button class="gold-btn" onclick="openModal('confirmSaveModal')">Salvar regra</button>
      </div>
    </div>
  </section>

  <section id="editDrawer" class="drawer" aria-hidden="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Editar regra existente</h2>
          <p class="panel-note">Alteração sensível exige justificativa e aprovação.</p>
        </div>
        <button class="close-btn" onclick="closeDrawer('editDrawer')">×</button>
      </div>
      <div class="form-grid">
        <div class="field full">
          <label>Justificativa administrativa</label>
          <textarea>Atualizar janela silenciosa para evitar avisos não críticos entre 21h e 7h, preservando alertas de prazo fatal, segurança e certificado.</textarea>
        </div>
        <div class="field">
          <label>Janela silenciosa</label>
          <input value="21:00 às 07:00">
        </div>
        <div class="field">
          <label>Exceção</label>
          <select><option>Prazo crítico e segurança sempre passam</option><option>Bloquear tudo</option><option>Permitir somente sócios</option></select>
        </div>
      </div>
      <div class="approval-strip show">Alteração preparada. Antes de aplicar, execute dry-run ou confirme a aprovação humana.</div>
      <div class="toolbar">
        <button class="ghost-btn" onclick="runDryRun()">Simular impacto</button>
        <button class="gold-btn" onclick="openModal('confirmSaveModal')">Confirmar edição</button>
      </div>
    </div>
  </section>

  <section id="integrationDrawer" class="drawer" aria-hidden="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Estado de integração</h2>
          <p class="panel-note">Canais externos são simulados e permanecem bloqueados sem homologação.</p>
        </div>
        <button class="close-btn" onclick="closeDrawer('integrationDrawer')">×</button>
      </div>
      <div class="context-card">
        <div class="context-title">WhatsApp corporativo demonstrativo</div>
        <div class="kv"><span>Status</span><strong>Integração pendente</strong></div>
        <div class="kv"><span>Último teste</span><strong>21/06/2026 18:22</strong></div>
        <div class="kv"><span>Segredo</span><strong class="mono">••••-DEMO-91F</strong></div>
        <div class="kv"><span>Bloqueio</span><strong>Envio externo desativado</strong></div>
      </div>
      <div class="context-card">
        <div class="context-title">E-mail institucional demonstrativo</div>
        <div class="kv"><span>Status</span><strong>Operacional</strong></div>
        <div class="kv"><span>Conta</span><strong>avisos@legalos-demo.test</strong></div>
        <div class="kv"><span>Limite</span><strong>500 avisos/dia</strong></div>
        <div class="kv"><span>Custo</span><strong>R$ 0,00 interno</strong></div>
      </div>
      <div class="toolbar">
        <button class="ghost-btn" onclick="runTest()">Retestar integração</button>
        <button class="danger-btn" onclick="openModal('revokeModal')">Revogar canal</button>
      </div>
    </div>
  </section>

  <section id="logsDrawer" class="drawer" aria-hidden="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Logs e auditoria</h2>
          <p class="panel-note">Trilha demonstrativa com fonte, vínculo, status e usuário.</p>
        </div>
        <button class="close-btn" onclick="closeDrawer('logsDrawer')">×</button>
      </div>
      <div class="log-list">
        <div class="log-item"><div class="log-time">14:42</div><div class="log-text"><strong>Teste de integração</strong> executado por Maria Demo Oliveira. Fonte: configuração local. Vínculo: Administração / Preferências de avisos.</div></div>
        <div class="log-item"><div class="log-time">14:35</div><div class="log-text"><strong>Dry-run</strong> identificou 12 avisos afetados e recomendou revisão humana.</div></div>
        <div class="log-item"><div class="log-time">13:10</div><div class="log-text"><strong>Certificado demonstrativo</strong> marcado para aprovação. Segredo mascarado preservado.</div></div>
        <div class="log-item"><div class="log-time">12:55</div><div class="log-text"><strong>IA assistiva</strong> bloqueou registro automático por confiança abaixo de 82%.</div></div>
        <div class="log-item"><div class="log-time">11:20</div><div class="log-text"><strong>Exportação de auditoria</strong> solicitada por usuário administrador em ambiente demonstrativo.</div></div>
      </div>
      <div class="toolbar">
        <button class="ghost-btn" onclick="exportAudit()">Exportar auditoria</button>
        <button class="primary-btn" onclick="openDrawer('registerDrawer')">Registrar nota</button>
      </div>
    </div>
  </section>

  <section id="aiDrawer" class="drawer" aria-hidden="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>IA contextual auditável</h2>
          <p class="panel-note">Análise simulada, sem executar decisão automática.</p>
        </div>
        <button class="close-btn" onclick="closeDrawer('aiDrawer')">×</button>
      </div>
      <div class="ai-box">
        <div class="context-title">Recomendação operacional</div>
        <p>Manter aviso crítico sempre fora da janela silenciosa. Exigir aprovação humana para avisos de IA com confiança menor que 82%, custos externos acima do limite ou integração pendente.</p>
      </div>
      <div class="context-card">
        <div class="kv"><span>Confiança</span><strong>78%</strong></div>
        <div class="kv"><span>Lacunas</span><strong>WhatsApp pendente; custo externo não confirmado</strong></div>
        <div class="kv"><span>Fonte</span><strong>Preferências configuradas + logs demonstrativos</strong></div>
        <div class="kv"><span>Ação permitida</span><strong>Registrar nota ou tarefa após revisão</strong></div>
      </div>
      <div class="toolbar">
        <button class="ghost-btn" onclick="openDrawer('registerDrawer')">Registrar tarefa</button>
        <button class="gold-btn" onclick="showApproval()">Enviar para aprovação</button>
      </div>
    </div>
  </section>

  <section id="registerDrawer" class="drawer" aria-hidden="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Registrar resultado</h2>
          <p class="panel-note">Crie nota administrativa ou tarefa de revisão com vínculo preservado.</p>
        </div>
        <button class="close-btn" onclick="closeDrawer('registerDrawer')">×</button>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>Tipo</label>
          <select><option>Tarefa de revisão</option><option>Nota administrativa</option><option>Registro de auditoria</option></select>
        </div>
        <div class="field">
          <label>Responsável</label>
          <select><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option><option>DPO Demo</option></select>
        </div>
        <div class="field full">
          <label>Descrição</label>
          <textarea>Revisar regra de avisos críticos após dry-run. Validar integração pendente, limite de custo e necessidade de aprovação humana antes de ativação definitiva.</textarea>
        </div>
      </div>
      <div class="context-card">
        <div class="kv"><span>Fonte</span><strong>Dry-run Preferências de avisos</strong></div>
        <div class="kv"><span>Vínculo</span><strong>Administração / administracao-preferencias-de-avisos</strong></div>
        <div class="kv"><span>Auditoria</span><strong class="mono">NOTA-150-PENDENTE</strong></div>
      </div>
      <div class="toolbar">
        <button class="ghost-btn" onclick="closeDrawer('registerDrawer')">Cancelar</button>
        <button class="gold-btn" onclick="showApproval();closeDrawer('registerDrawer')">Registrar com aprovação</button>
      </div>
    </div>
  </section>

  <section id="notificationsDrawer" class="drawer" aria-hidden="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Notificações administrativas</h2>
          <p class="panel-note">Avisos internos vinculados à tela atual.</p>
        </div>
        <button class="close-btn" onclick="closeDrawer('notificationsDrawer')">×</button>
      </div>
      <div class="log-list">
        <div class="log-item"><div class="log-time">Agora</div><div class="log-text"><strong>Preferência aguardando aprovação</strong> para certificado demonstrativo.</div></div>
        <div class="log-item"><div class="log-time">14:22</div><div class="log-text"><strong>Canal externo pendente</strong> bloqueou envio de 3 avisos não críticos.</div></div>
        <div class="log-item"><div class="log-time">13:48</div><div class="log-text"><strong>Limite diário</strong> atingiu 47% do teto configurado.</div></div>
      </div>
    </div>
  </section>

  <section id="userDrawer" class="drawer" aria-hidden="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Perfil operacional</h2>
          <p class="panel-note">Usuário demonstrativo para administração.</p>
        </div>
        <button class="close-btn" onclick="closeDrawer('userDrawer')">×</button>
      </div>
      <div class="context-card">
        <div class="kv"><span>Usuário</span><strong>Josimar Demo</strong></div>
        <div class="kv"><span>Perfil</span><strong>Administrador</strong></div>
        <div class="kv"><span>Permissão</span><strong>Ações críticas com confirmação</strong></div>
        <div class="kv"><span>Sessão</span><strong>Ambiente demonstrativo</strong></div>
      </div>
    </div>
  </section>

  <section id="confirmSaveModal" class="modal-backdrop" aria-hidden="true">
    <div class="modal-box">
      <div class="modal-head">
        <div>
          <h2>Confirmar alteração sensível</h2>
          <p class="panel-note">Esta ação altera preferências de avisos e ficará registrada na auditoria.</p>
        </div>
        <button class="close-btn" onclick="closeModal('confirmSaveModal')">×</button>
      </div>
      <div class="context-card">
        <div class="kv"><span>Fonte</span><strong>Formulário de configuração</strong></div>
        <div class="kv"><span>Vínculo</span><strong>Administração / Preferências de avisos</strong></div>
        <div class="kv"><span>Status</span><strong>Aguardando aprovação humana</strong></div>
        <div class="kv"><span>Auditoria</span><strong class="mono">AUD-150-SAVE-PENDING</strong></div>
      </div>
      <label class="field full">
        <span>Digite CONFIRMAR para habilitar</span>
        <input id="confirmText" placeholder="CONFIRMAR" oninput="toggleConfirmButton()">
      </label>
      <div class="toolbar">
        <button class="ghost-btn" onclick="closeModal('confirmSaveModal')">Cancelar</button>
        <button id="confirmSaveButton" class="gold-btn" disabled onclick="confirmSave()">Confirmar e registrar</button>
      </div>
    </div>
  </section>

  <section id="revokeModal" class="modal-backdrop" aria-hidden="true">
    <div class="modal-box">
      <div class="modal-head">
        <div>
          <h2>Revogar ou desativar preferência</h2>
          <p class="panel-note">Ação crítica: bloqueia disparos e registra responsável.</p>
        </div>
        <button class="close-btn" onclick="closeModal('revokeModal')">×</button>
      </div>
      <div class="context-card">
        <div class="kv"><span>Impacto</span><strong>12 avisos podem deixar de ser escalados</strong></div>
        <div class="kv"><span>Alternativa segura</span><strong>Modo rascunho com dry-run ativo</strong></div>
        <div class="kv"><span>Permissão</span><strong>Administrador</strong></div>
      </div>
      <div class="toolbar">
        <button class="ghost-btn" onclick="closeModal('revokeModal')">Manter ativa</button>
        <button class="danger-btn" onclick="confirmRevoke()">Revogar com auditoria</button>
      </div>
    </div>
  </section>

  <script>
    const start = Date.now();
    const timerEl = document.getElementById('timer');
    setInterval(() => {
      const diff = Math.floor((Date.now() - start) / 1000);
      const h = String(Math.floor(diff / 3600)).padStart(2,'0');
      const m = String(Math.floor((diff % 3600) / 60)).padStart(2,'0');
      const s = String(diff % 60).padStart(2,'0');
      timerEl.textContent = `${h}:${m}:${s}`;
    }, 1000);

    function openDrawer(id){
      document.getElementById(id).classList.add('open');
      document.getElementById(id).setAttribute('aria-hidden','false');
    }

    function closeDrawer(id){
      document.getElementById(id).classList.remove('open');
      document.getElementById(id).setAttribute('aria-hidden','true');
    }

    function openModal(id){
      document.getElementById(id).classList.add('open');
      document.getElementById(id).setAttribute('aria-hidden','false');
    }

    function closeModal(id){
      document.getElementById(id).classList.remove('open');
      document.getElementById(id).setAttribute('aria-hidden','true');
    }

    function switchTab(btn, id){
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-content').forEach(tab => tab.hidden = true);
      document.getElementById(id).hidden = false;
    }

    function selectSideOption(btn, name){
      document.querySelectorAll('.side-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('configName').value = name === 'Avisos críticos' ? 'Escalonamento de aviso crítico' : name + ' — preferência padrão';
      document.getElementById('ruleText').value = `Preferência selecionada: ${name}. Exigir fonte identificada, responsável, status de integração, permissão mínima, logs e revisão humana quando houver risco jurídico, financeiro, administrativo ou análise de IA.`;
    }

    function runTest(){
      document.getElementById('testResult')?.classList.add('show');
      showApproval();
    }

    function runDryRun(){
      document.getElementById('dryRunBox')?.classList.add('show');
      document.getElementById('dryRunBox2')?.classList.add('show');
      showApproval();
    }

    function hideStates(){
      ['skeleton','emptyState','noResults','errorState','pendingState','noPermission'].forEach(id => {
        const el = document.getElementById(id);
        if(el) el.classList.remove('show');
      });
      const table = document.getElementById('tableWrap');
      if(table) table.style.display = 'block';
    }

    function showState(type){
      hideStates();
      const table = document.getElementById('tableWrap');
      if(type === 'data'){ if(table) table.style.display = 'block'; return; }
      if(table) table.style.display = 'none';
      const map = {
        loading:'skeleton',
        empty:'emptyState',
        noresult:'noResults',
        error:'errorState',
        pending:'pendingState',
        nopermission:'noPermission'
      };
      const el = document.getElementById(map[type]);
      if(el) el.classList.add('show');
    }

    function showApproval(){
      const el = document.getElementById('approvalStrip');
      if(el) el.classList.add('show');
    }

    function filterTable(){
      const value = document.getElementById('tableFilter').value.toLowerCase();
      let visible = 0;
      document.querySelectorAll('#rulesTable tr').forEach(row => {
        const match = row.innerText.toLowerCase().includes(value);
        row.style.display = match ? '' : 'none';
        if(match) visible++;
      });
      if(value && visible === 0){
        showState('noresult');
      } else {
        hideStates();
      }
    }

    function previewRule(title, owner, status, scope){
      document.getElementById('previewTitle').textContent = title;
      document.getElementById('previewOwner').textContent = owner;
      document.getElementById('previewStatus').textContent = status;
      document.getElementById('previewScope').textContent = scope;
    }

    function selectBatch(){
      document.querySelectorAll('#rulesTable input[type="checkbox"]').forEach(cb => cb.checked = true);
      showApproval();
      openDrawer('logsDrawer');
    }

    function exportAudit(){
      showApproval();
      openDrawer('logsDrawer');
    }

    function toggleConfirmButton(){
      const ok = document.getElementById('confirmText').value.trim().toUpperCase() === 'CONFIRMAR';
      document.getElementById('confirmSaveButton').disabled = !ok;
      document.getElementById('confirmSaveButton').style.opacity = ok ? '1' : '.45';
    }

    function confirmSave(){
      closeModal('confirmSaveModal');
      showApproval();
      document.getElementById('approvalStrip').textContent = 'Alteração confirmada e registrada em auditoria demonstrativa. Status: aguardando sincronização segura com integrações pendentes.';
      openDrawer('logsDrawer');
    }

    function confirmRevoke(){
      closeModal('revokeModal');
      showState('pending');
      document.getElementById('approvalStrip').classList.add('show');
      document.getElementById('approvalStrip').textContent = 'Preferência marcada para revogação controlada. Disparos externos seguem bloqueados até aprovação final.';
    }

    document.querySelectorAll('.drawer, .modal-backdrop').forEach(layer => {
      layer.addEventListener('click', event => {
        if(event.target === layer){
          layer.classList.remove('open');
          layer.setAttribute('aria-hidden','true');
        }
      });
    });

    document.getElementById('globalSearch').addEventListener('input', event => {
      const value = event.target.value.trim();
      if(value.length > 2){
        document.getElementById('previewTitle').textContent = 'Busca global: ' + value;
        document.getElementById('previewStatus').textContent = 'Resultado contextual';
        document.getElementById('previewScope').textContent = 'Administração';
      }
    });
  </script>
</body>
</html>
```
