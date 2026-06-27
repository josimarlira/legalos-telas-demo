URL: https://chatgpt.com/c/6a397c6f-355c-83e9-acc5-36afa0bada90
TITLE: Fila de Reprocessamento
NUMBER: 161
SLUG: administracao-fila-de-reprocessamento

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>LegalOS - Fila de reprocessamento</title>
  <style>
    :root{
      --bg:#07111f;
      --bg2:#0b1628;
      --panel:#101c30;
      --panel2:#121f35;
      --panel3:#0d1829;
      --line:rgba(255,255,255,.09);
      --line2:rgba(197,160,33,.24);
      --text:#eef4ff;
      --muted:#95a3b8;
      --soft:#c8d2e3;
      --gold:#c5a021;
      --gold2:#f1d675;
      --blue:#4ea1ff;
      --blue2:#7fc0ff;
      --green:#35c77b;
      --yellow:#f2b84b;
      --red:#f06767;
      --purple:#9d7cff;
      --shadow: 0 18px 60px rgba(0,0,0,.28);
      --radius:18px;
      --radius2:12px;
      --sidebar:282px;
      --topbar:74px;
      --font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    body{
      margin:0;
      min-height:100vh;
      font-family:var(--font);
      background:
        radial-gradient(circle at 20% -10%, rgba(78,161,255,.18), transparent 30%),
        radial-gradient(circle at 85% 8%, rgba(197,160,33,.13), transparent 28%),
        linear-gradient(135deg, #050b14 0%, var(--bg) 46%, #090f19 100%);
      color:var(--text);
      overflow-x:hidden;
    }

    button, input, select, textarea{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}

    .app{
      min-height:100vh;
      display:grid;
      grid-template-columns:var(--sidebar) minmax(0,1fr);
      grid-template-rows:var(--topbar) minmax(0,1fr);
    }

    .sidebar{
      grid-row:1 / span 2;
      background:linear-gradient(180deg, rgba(11,22,40,.98), rgba(6,12,22,.98));
      border-right:1px solid var(--line);
      padding:22px 16px;
      position:sticky;
      top:0;
      height:100vh;
      overflow:auto;
      z-index:30;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:2px 8px 20px;
      border-bottom:1px solid var(--line);
      margin-bottom:16px;
    }

    .brand-mark{
      width:38px;height:38px;border-radius:12px;
      background:linear-gradient(135deg, var(--gold), #735e15 58%, #172842 60%);
      box-shadow:0 0 0 1px rgba(255,255,255,.08), 0 10px 30px rgba(197,160,33,.16);
      position:relative;
    }

    .brand-mark:after{
      content:"";
      position:absolute;
      inset:10px;
      border:1px solid rgba(255,255,255,.65);
      border-radius:8px;
    }

    .brand h1{
      font-size:17px;
      margin:0;
      letter-spacing:.3px;
      line-height:1.1;
    }

    .brand span{
      display:block;
      color:var(--muted);
      font-size:11px;
      margin-top:3px;
    }

    .nav-section{
      color:#718098;
      font-size:11px;
      letter-spacing:.12em;
      text-transform:uppercase;
      margin:18px 10px 8px;
    }

    .nav-item{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:10px 11px;
      margin:3px 0;
      color:#c2cce0;
      border:1px solid transparent;
      border-radius:13px;
      transition:.2s ease;
    }

    .nav-item:hover{
      background:rgba(255,255,255,.04);
      border-color:rgba(255,255,255,.06);
    }

    .nav-item.active{
      background:linear-gradient(135deg, rgba(197,160,33,.14), rgba(78,161,255,.08));
      border-color:var(--line2);
      color:#fff;
      box-shadow:inset 3px 0 0 var(--gold);
    }

    .nav-left{display:flex;align-items:center;gap:10px;min-width:0}
    .ico{
      width:22px;height:22px;border-radius:8px;
      display:inline-grid;place-items:center;
      background:rgba(255,255,255,.06);
      color:var(--gold2);
      font-size:12px;
      flex:0 0 auto;
    }

    .nav-text{
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
      font-size:13px;
    }

    .pill{
      display:inline-flex;
      align-items:center;
      gap:6px;
      border:1px solid var(--line);
      color:#cbd6e8;
      background:rgba(255,255,255,.04);
      border-radius:999px;
      padding:5px 9px;
      font-size:11px;
      white-space:nowrap;
    }

    .pill.gold{border-color:rgba(197,160,33,.32);color:#f6dc83;background:rgba(197,160,33,.09)}
    .pill.blue{border-color:rgba(78,161,255,.32);color:#9ed0ff;background:rgba(78,161,255,.09)}
    .pill.green{border-color:rgba(53,199,123,.32);color:#8bf0b8;background:rgba(53,199,123,.09)}
    .pill.yellow{border-color:rgba(242,184,75,.34);color:#ffd88b;background:rgba(242,184,75,.09)}
    .pill.red{border-color:rgba(240,103,103,.35);color:#ffabab;background:rgba(240,103,103,.1)}
    .pill.purple{border-color:rgba(157,124,255,.34);color:#c6b6ff;background:rgba(157,124,255,.1)}
    .pill.gray{color:#99a7bb;background:rgba(255,255,255,.035)}
    .dot{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 12px currentColor}

    .topbar{
      grid-column:2;
      height:var(--topbar);
      display:flex;
      align-items:center;
      gap:14px;
      padding:14px 22px;
      background:rgba(7,17,31,.74);
      backdrop-filter: blur(18px);
      border-bottom:1px solid var(--line);
      position:sticky;
      top:0;
      z-index:20;
    }

    .mobile-menu{display:none}

    .search{
      flex:1;
      min-width:170px;
      display:flex;
      align-items:center;
      gap:10px;
      padding:11px 13px;
      border:1px solid var(--line);
      border-radius:15px;
      background:rgba(255,255,255,.045);
      color:var(--muted);
    }

    .search input{
      width:100%;
      background:transparent;
      border:0;
      outline:0;
      color:var(--text);
      min-width:0;
    }

    .top-actions{
      display:flex;
      align-items:center;
      gap:9px;
    }

    .btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.055);
      color:var(--text);
      padding:10px 13px;
      border-radius:13px;
      display:inline-flex;
      align-items:center;
      gap:8px;
      transition:.18s ease;
      min-height:40px;
      white-space:nowrap;
    }

    .btn:hover{background:rgba(255,255,255,.085);transform:translateY(-1px)}
    .btn.primary{
      background:linear-gradient(135deg, rgba(197,160,33,.92), rgba(159,126,25,.96));
      color:#10151e;
      border-color:rgba(255,232,148,.38);
      font-weight:750;
    }
    .btn.blue{background:rgba(78,161,255,.12);border-color:rgba(78,161,255,.32);color:#b7dcff}
    .btn.danger{background:rgba(240,103,103,.1);border-color:rgba(240,103,103,.28);color:#ffb2b2}
    .btn.ghost{background:transparent}
    .btn.small{padding:7px 9px;min-height:32px;font-size:12px;border-radius:10px}
    .btn.icon{width:40px;padding:0;justify-content:center}

    .userchip{
      display:flex;
      align-items:center;
      gap:9px;
      padding:7px 10px 7px 7px;
      border:1px solid var(--line);
      border-radius:999px;
      background:rgba(255,255,255,.045);
    }
    .avatar{
      width:28px;height:28px;border-radius:50%;
      background:linear-gradient(135deg,#233e64,#c5a021);
      display:grid;place-items:center;
      font-size:12px;
      font-weight:800;
    }

    .main{
      grid-column:2;
      padding:22px;
      min-width:0;
    }

    .breadcrumb{
      display:flex;
      flex-wrap:wrap;
      align-items:center;
      gap:8px;
      color:var(--muted);
      font-size:12px;
      margin-bottom:15px;
    }

    .page-head{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:16px;
      align-items:end;
      margin-bottom:18px;
    }

    .title-wrap h2{
      margin:0;
      font-size:30px;
      line-height:1.1;
      letter-spacing:-.03em;
    }

    .title-wrap p{
      margin:8px 0 0;
      color:var(--muted);
      max-width:880px;
      font-size:14px;
      line-height:1.55;
    }

    .head-badges{
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin-top:12px;
    }

    .head-actions{
      display:flex;
      gap:9px;
      flex-wrap:wrap;
      justify-content:flex-end;
    }

    .layout{
      display:grid;
      grid-template-columns:250px minmax(0,1fr) 350px;
      gap:16px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg, rgba(18,31,53,.88), rgba(11,22,40,.88));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      min-width:0;
    }

    .panel.pad{padding:16px}
    .panel-title{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:15px 16px;
      border-bottom:1px solid var(--line);
    }
    .panel-title h3{
      font-size:14px;
      margin:0;
      letter-spacing:.01em;
    }
    .panel-title p{
      margin:4px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.35;
    }

    .admin-nav{
      padding:10px;
      position:sticky;
      top:92px;
    }

    .admin-tab{
      width:100%;
      text-align:left;
      border:1px solid transparent;
      background:transparent;
      color:#c8d2e3;
      padding:10px;
      border-radius:12px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      margin:2px 0;
    }
    .admin-tab:hover{background:rgba(255,255,255,.04)}
    .admin-tab.active{
      background:rgba(197,160,33,.1);
      border-color:rgba(197,160,33,.25);
      color:#fff;
    }

    .status-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:16px;
    }

    .metric{
      padding:14px;
      border:1px solid var(--line);
      border-radius:16px;
      background:rgba(255,255,255,.035);
      min-width:0;
    }
    .metric .label{
      color:var(--muted);
      font-size:12px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
    }
    .metric .value{
      font-size:25px;
      font-weight:800;
      margin-top:9px;
      letter-spacing:-.03em;
    }
    .metric .hint{
      margin-top:5px;
      color:#a9b5c8;
      font-size:11px;
      line-height:1.35;
    }

    .tabs{
      display:flex;
      gap:6px;
      padding:8px;
      border-bottom:1px solid var(--line);
      overflow:auto;
    }
    .tab-btn{
      border:1px solid transparent;
      color:#aebbd0;
      background:transparent;
      border-radius:999px;
      padding:8px 11px;
      font-size:12px;
      white-space:nowrap;
    }
    .tab-btn.active{
      background:rgba(78,161,255,.1);
      border-color:rgba(78,161,255,.26);
      color:#cbe8ff;
    }

    .toolbar{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:13px 14px;
      border-bottom:1px solid var(--line);
    }

    .filters{
      display:flex;
      align-items:center;
      flex-wrap:wrap;
      gap:8px;
      min-width:0;
    }

    .field{
      display:flex;
      flex-direction:column;
      gap:6px;
      min-width:0;
    }

    .field label{
      color:var(--muted);
      font-size:11px;
    }

    .input, .select, textarea{
      background:rgba(255,255,255,.045);
      border:1px solid var(--line);
      color:var(--text);
      border-radius:12px;
      padding:10px 11px;
      outline:0;
      min-width:0;
    }

    .select{appearance:none}
    textarea{resize:vertical;min-height:86px}

    .table-wrap{overflow:auto}
    table{
      width:100%;
      min-width:940px;
      border-collapse:collapse;
      font-size:12px;
    }
    th,td{
      text-align:left;
      padding:12px 12px;
      border-bottom:1px solid rgba(255,255,255,.07);
      vertical-align:middle;
    }
    th{
      color:#9aa8bc;
      font-weight:650;
      background:rgba(255,255,255,.025);
      position:sticky;
      top:0;
      z-index:1;
    }
    tr:hover td{background:rgba(255,255,255,.025)}
    tr.selected td{
      background:rgba(78,161,255,.08);
      box-shadow:inset 3px 0 0 var(--blue);
    }

    .item-main{
      display:flex;
      align-items:center;
      gap:10px;
      min-width:230px;
    }
    .item-icon{
      width:34px;height:34px;border-radius:12px;
      display:grid;place-items:center;
      background:rgba(197,160,33,.1);
      color:#f5da7d;
      border:1px solid rgba(197,160,33,.18);
      flex:0 0 auto;
    }
    .item-name{font-weight:750;color:#fff}
    .item-sub{color:var(--muted);font-size:11px;margin-top:2px}

    .progress{
      width:96px;
      height:8px;
      background:rgba(255,255,255,.08);
      border-radius:99px;
      overflow:hidden;
      border:1px solid rgba(255,255,255,.08);
    }
    .progress span{
      display:block;
      height:100%;
      width:var(--w);
      background:linear-gradient(90deg, var(--blue), var(--gold));
      border-radius:inherit;
    }

    .context{
      position:sticky;
      top:92px;
      overflow:hidden;
    }

    .preview-body{padding:15px}
    .preview-head{
      display:flex;
      gap:12px;
      align-items:flex-start;
      margin-bottom:14px;
    }
    .preview-icon{
      width:46px;height:46px;border-radius:16px;
      display:grid;place-items:center;
      background:linear-gradient(135deg,rgba(78,161,255,.16),rgba(197,160,33,.12));
      border:1px solid rgba(255,255,255,.09);
      font-size:18px;
      color:#f6d970;
    }
    .preview-head h3{
      margin:0;
      font-size:17px;
    }
    .preview-head p{
      margin:4px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.4;
    }

    .kv{
      display:grid;
      gap:8px;
      margin:14px 0;
    }
    .kv-row{
      display:grid;
      grid-template-columns:115px minmax(0,1fr);
      gap:10px;
      padding:9px 0;
      border-bottom:1px solid rgba(255,255,255,.06);
      font-size:12px;
    }
    .kv-row span:first-child{color:var(--muted)}
    .kv-row span:last-child{color:#e8eef8;min-width:0;overflow-wrap:anywhere}

    .mini-log{
      display:grid;
      gap:9px;
      margin-top:12px;
    }
    .log-line{
      display:grid;
      grid-template-columns:18px minmax(0,1fr);
      gap:8px;
      font-size:12px;
      color:#c4cede;
      line-height:1.35;
    }
    .log-line .bullet{
      width:9px;height:9px;border-radius:50%;
      margin-top:4px;
      background:var(--blue);
      box-shadow:0 0 12px rgba(78,161,255,.4);
    }
    .log-line small{
      display:block;
      color:var(--muted);
      margin-top:2px;
    }

    .config-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
      padding:15px;
    }

    .config-card{
      border:1px solid var(--line);
      border-radius:15px;
      background:rgba(255,255,255,.035);
      padding:13px;
    }

    .config-card h4{
      margin:0 0 9px;
      font-size:13px;
    }

    .switch-row{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
      padding:10px 0;
      border-top:1px solid rgba(255,255,255,.06);
    }
    .switch-row:first-of-type{border-top:0}
    .switch-row span{
      color:#cdd7e8;
      font-size:12px;
      line-height:1.35;
    }
    .switch{
      width:42px;height:24px;border-radius:999px;
      border:1px solid rgba(255,255,255,.14);
      background:rgba(255,255,255,.08);
      padding:2px;
      flex:0 0 auto;
    }
    .switch:before{
      content:"";
      display:block;
      width:18px;height:18px;border-radius:50%;
      background:#8c98aa;
      transition:.2s;
      margin-top:0;
    }
    .switch.on{
      background:rgba(53,199,123,.18);
      border-color:rgba(53,199,123,.34);
    }
    .switch.on:before{
      transform:translateX(17px);
      background:var(--green);
    }

    .state-box{
      display:none;
      margin:15px;
      padding:14px;
      border:1px dashed rgba(255,255,255,.17);
      border-radius:16px;
      background:rgba(255,255,255,.035);
    }
    .state-box.active{display:block}
    .state-box h4{margin:0 0 7px;font-size:14px}
    .state-box p{margin:0;color:var(--muted);font-size:12px;line-height:1.45}

    .skeleton{
      display:grid;
      gap:10px;
    }
    .sk{
      height:42px;
      border-radius:12px;
      background:linear-gradient(90deg, rgba(255,255,255,.05), rgba(255,255,255,.1), rgba(255,255,255,.05));
      background-size:200% 100%;
      animation:shine 1.35s linear infinite;
    }
    @keyframes shine{to{background-position:-200% 0}}

    .drawer, .modal-backdrop{
      position:fixed;
      inset:0;
      z-index:80;
      display:none;
    }
    .drawer.active, .modal-backdrop.active{display:block}

    .drawer:before, .modal-backdrop:before{
      content:"";
      position:absolute;
      inset:0;
      background:rgba(0,0,0,.52);
      backdrop-filter: blur(7px);
    }

    .drawer-panel{
      position:absolute;
      right:0;
      top:0;
      height:100%;
      width:min(560px, 100%);
      background:linear-gradient(180deg,#111f35,#081322);
      border-left:1px solid var(--line);
      box-shadow:-24px 0 80px rgba(0,0,0,.36);
      display:flex;
      flex-direction:column;
    }

    .drawer-head, .modal-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
    }
    .drawer-head h3, .modal-head h3{
      margin:0;
      font-size:18px;
    }
    .drawer-head p, .modal-head p{
      margin:5px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.45;
    }
    .drawer-body{
      padding:18px;
      overflow:auto;
      flex:1;
      display:grid;
      gap:14px;
    }
    .drawer-foot{
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:flex-end;
      gap:10px;
      flex-wrap:wrap;
    }

    .modal{
      position:absolute;
      left:50%;
      top:50%;
      transform:translate(-50%,-50%);
      width:min(560px, calc(100vw - 28px));
      max-height:calc(100vh - 28px);
      overflow:auto;
      background:linear-gradient(180deg,#111f35,#091524);
      border:1px solid var(--line);
      border-radius:22px;
      box-shadow:var(--shadow);
    }
    .modal-body{padding:18px;display:grid;gap:14px}
    .confirm-code{
      padding:11px 12px;
      border-radius:12px;
      background:rgba(240,103,103,.1);
      border:1px solid rgba(240,103,103,.28);
      color:#ffd0d0;
      font-size:12px;
      line-height:1.45;
    }

    .ia-box{
      margin-top:14px;
      border:1px solid rgba(157,124,255,.26);
      background:rgba(157,124,255,.08);
      border-radius:15px;
      padding:13px;
    }
    .ia-box h4{
      margin:0 0 7px;
      color:#d3c7ff;
      font-size:13px;
    }
    .ia-box p{
      margin:0;
      color:#c5b9ef;
      font-size:12px;
      line-height:1.45;
    }

    .hidden{display:none !important}

    @media (max-width:1220px){
      .layout{grid-template-columns:220px minmax(0,1fr)}
      .context{grid-column:1 / -1;position:relative;top:auto}
      .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    }

    @media (max-width:920px){
      .app{grid-template-columns:1fr;grid-template-rows:var(--topbar) 1fr}
      .sidebar{
        position:fixed;
        left:0;top:0;bottom:0;
        transform:translateX(-105%);
        transition:.2s ease;
        width:290px;
        z-index:90;
      }
      .sidebar.open{transform:translateX(0)}
      .topbar,.main{grid-column:1}
      .mobile-menu{display:inline-flex}
      .top-actions .optional{display:none}
      .page-head{grid-template-columns:1fr}
      .head-actions{justify-content:flex-start}
      .layout{grid-template-columns:1fr}
      .admin-nav{position:relative;top:auto}
      .config-grid{grid-template-columns:1fr}
    }

    @media (max-width:520px){
      :root{--topbar:66px}
      .topbar{padding:10px 12px;gap:8px}
      .search{padding:9px 10px}
      .main{padding:14px}
      .title-wrap h2{font-size:23px}
      .status-grid{grid-template-columns:1fr}
      .toolbar{align-items:stretch;flex-direction:column}
      .filters{display:grid;grid-template-columns:1fr;width:100%}
      .btn{justify-content:center}
      .head-actions{display:grid;grid-template-columns:1fr 1fr;width:100%}
      .drawer-panel{width:100%}
      .kv-row{grid-template-columns:1fr}
      .userchip span{display:none}
      .top-actions{gap:5px}
      .btn.icon{width:36px;height:36px;min-height:36px}
      .top-actions .btn.primary{padding:9px 10px}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true"></div>
        <div>
          <h1>LegalOS</h1>
          <span>Central operacional jurídica</span>
        </div>
      </div>

      <div class="nav-section">Operação</div>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">⌘</span><span class="nav-text">Central de Comando</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">◷</span><span class="nav-text">Agenda do dia</span></span><span class="pill blue">12</span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">◎</span><span class="nav-text">Pessoas</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">▣</span><span class="nav-text">Processos</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">≣</span><span class="nav-text">Documentos</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">◇</span><span class="nav-text">Contratos</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">↗</span><span class="nav-text">CRM</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">R$</span><span class="nav-text">Financeiro</span></span></a>

      <div class="nav-section">Sistema</div>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">✉</span><span class="nav-text">Comunicações</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">⚙</span><span class="nav-text">Automações</span></span><span class="pill yellow">6</span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">▤</span><span class="nav-text">Relatórios</span></span></a>
      <a class="nav-item active" href="#"><span class="nav-left"><span class="ico">●</span><span class="nav-text">Administração</span></span><span class="pill gold">ativo</span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">◌</span><span class="nav-text">Portal do Cliente</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">IA</span><span class="nav-text">IA Jurídica Assistiva</span></span></a>
    </aside>

    <header class="topbar">
      <button class="btn icon mobile-menu" onclick="toggleSidebar()" aria-label="Abrir menu">☰</button>
      <div class="search">
        <span>⌕</span>
        <input id="globalSearch" placeholder="Busca global: pessoas, processos, logs, integrações..." />
      </div>
      <div class="top-actions">
        <button class="btn primary" onclick="openDrawer('newJob')">+ Novo</button>
        <button class="btn icon optional" onclick="openDrawer('timer')" title="Timer">⏱</button>
        <button class="btn icon optional" onclick="openDrawer('notifications')" title="Notificações">🔔</button>
        <button class="btn icon optional" onclick="showState('dryrun')" title="Fila de automações">↻</button>
        <span class="pill green optional"><span class="dot"></span>Integrações</span>
        <button class="btn blue optional" onclick="openDrawer('ai')">IA</button>
        <div class="userchip">
          <div class="avatar">MD</div>
          <span>Maria Demo</span>
        </div>
      </div>
    </header>

    <main class="main">
      <div class="breadcrumb">
        <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Fila de reprocessamento</strong>
      </div>

      <section class="page-head">
        <div class="title-wrap">
          <h2>Fila de reprocessamento</h2>
          <p>Controle rastreável para reenviar eventos administrativos, integrações, automações, documentos e rotinas de IA que falharam ou aguardam validação humana, preservando fonte, vínculo, permissão, custo e trilha de auditoria.</p>
          <div class="head-badges">
            <span class="pill yellow"><span class="dot"></span>8 itens aguardando decisão</span>
            <span class="pill purple">Dry-run disponível</span>
            <span class="pill blue">Escopo: Administração</span>
            <span class="pill green">Auditoria ativa</span>
          </div>
        </div>
        <div class="head-actions">
          <button class="btn blue" onclick="openDrawer('simulation')">Simular lote</button>
          <button class="btn" onclick="openDrawer('logs')">Ver logs</button>
          <button class="btn primary" onclick="openDrawer('config')">Salvar configuração</button>
        </div>
      </section>

      <section class="layout">
        <aside class="panel admin-nav">
          <button class="admin-tab" onclick="setAdminTab(this)"><span>Usuários e perfis</span><span class="pill gray">12</span></button>
          <button class="admin-tab" onclick="setAdminTab(this)"><span>Segurança e 2FA</span><span class="pill green">ok</span></button>
          <button class="admin-tab" onclick="setAdminTab(this)"><span>Integrações</span><span class="pill yellow">2</span></button>
          <button class="admin-tab" onclick="setAdminTab(this)"><span>Certificados</span><span class="pill blue">4</span></button>
          <button class="admin-tab" onclick="setAdminTab(this)"><span>Logs e auditoria</span><span class="pill gray">98k</span></button>
          <button class="admin-tab active" onclick="setAdminTab(this)"><span>Fila de reprocessamento</span><span class="pill gold">161</span></button>
          <button class="admin-tab" onclick="setAdminTab(this)"><span>Backup e retenção</span><span class="pill green">on</span></button>
          <button class="admin-tab" onclick="setAdminTab(this)"><span>Custos e limites</span><span class="pill purple">IA</span></button>
        </aside>

        <section class="content">
          <div class="status-grid">
            <div class="metric">
              <div class="label">Itens na fila <span class="pill yellow">atenção</span></div>
              <div class="value">23</div>
              <div class="hint">8 exigem aprovação por risco, custo ou segredo.</div>
            </div>
            <div class="metric">
              <div class="label">Reprocessados hoje <span class="pill green">estável</span></div>
              <div class="value">147</div>
              <div class="hint">Taxa de sucesso demonstrativa: 94,2%.</div>
            </div>
            <div class="metric">
              <div class="label">Custo estimado <span class="pill blue">limite</span></div>
              <div class="value">R$ 38,40</div>
              <div class="hint">Limite diário fictício: R$ 120,00.</div>
            </div>
            <div class="metric">
              <div class="label">Último teste <span class="pill purple">dry-run</span></div>
              <div class="value">15:42</div>
              <div class="hint">Simulação com 11 itens, sem envio externo.</div>
            </div>
          </div>

          <div class="panel">
            <div class="tabs">
              <button class="tab-btn active" onclick="changeTab('queue', this)">Fila com dados</button>
              <button class="tab-btn" onclick="changeTab('settings', this)">Matriz/configuração</button>
              <button class="tab-btn" onclick="changeTab('states', this)">Estados da tela</button>
              <button class="tab-btn" onclick="changeTab('audit', this)">Auditoria</button>
            </div>

            <div id="tab-queue" class="tab-content">
              <div class="toolbar">
                <div class="filters">
                  <input class="input" id="queueFilter" oninput="filterTable()" placeholder="Filtrar por cliente, fonte, log..." />
                  <select class="select" id="statusFilter" onchange="filterTable()">
                    <option value="">Todos os status</option>
                    <option>Falha recuperável</option>
                    <option>Aguardando aprovação</option>
                    <option>Integração pendente</option>
                    <option>Sem permissão</option>
                    <option>Dry-run</option>
                  </select>
                  <select class="select" id="riskFilter" onchange="filterTable()">
                    <option value="">Todos os riscos</option>
                    <option>Baixo</option>
                    <option>Médio</option>
                    <option>Alto</option>
                  </select>
                </div>
                <div class="filters">
                  <button class="btn small" onclick="selectBatch()">Selecionar lote</button>
                  <button class="btn small blue" onclick="openDrawer('batch')">Ação em lote</button>
                </div>
              </div>

              <div class="table-wrap">
                <table id="queueTable">
                  <thead>
                    <tr>
                      <th><input type="checkbox" id="checkAll" onchange="toggleChecks(this)" /></th>
                      <th>Item</th>
                      <th>Fonte / vínculo</th>
                      <th>Status</th>
                      <th>Escopo e permissão</th>
                      <th>Custo/limite</th>
                      <th>Último teste</th>
                      <th>Progresso</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="selected" data-status="Falha recuperável" data-risk="Médio" data-search="atlas equipamentos ltda webhook publicacao ficticia falha recuperavel">
                      <td><input type="checkbox" checked /></td>
                      <td>
                        <div class="item-main">
                          <div class="item-icon">WH</div>
                          <div><div class="item-name">Webhook de publicação</div><div class="item-sub">Publicação fictícia de 19/06/2026</div></div>
                        </div>
                      </td>
                      <td>Atlas Equipamentos Ltda.<br><span class="item-sub">Integração: Diário Demo</span></td>
                      <td><span class="pill yellow">Falha recuperável</span></td>
                      <td>Administração · Integrador<br><span class="item-sub">Permissão: reprocessar_publicacao</span></td>
                      <td>R$ 2,80<br><span class="item-sub">limite restante R$ 81,60</span></td>
                      <td>22/06/2026 15:42</td>
                      <td><div class="progress" style="--w:62%"><span></span></div></td>
                      <td><button class="btn small blue" onclick="selectRow(this,'Webhook de publicação')">Abrir</button></td>
                    </tr>
                    <tr data-status="Aguardando aprovação" data-risk="Alto" data-search="grupo horizonte s.a. ia classificacao aguardando aprovacao">
                      <td><input type="checkbox" /></td>
                      <td>
                        <div class="item-main">
                          <div class="item-icon">IA</div>
                          <div><div class="item-name">Classificação por IA</div><div class="item-sub">Documento Demo · minuta societária</div></div>
                        </div>
                      </td>
                      <td>Grupo Horizonte S.A.<br><span class="item-sub">Vínculo: documento DEMO-024</span></td>
                      <td><span class="pill purple">Aguardando aprovação</span></td>
                      <td>IA Assistiva · Sócio gestor<br><span class="item-sub">Permissão: aprovar_custo_ia</span></td>
                      <td>R$ 14,20<br><span class="item-sub">alto consumo de tokens</span></td>
                      <td>22/06/2026 15:31</td>
                      <td><div class="progress" style="--w:45%"><span></span></div></td>
                      <td><button class="btn small blue" onclick="selectRow(this,'Classificação por IA')">Abrir</button></td>
                    </tr>
                    <tr data-status="Integração pendente" data-risk="Médio" data-search="maria demo oliveira certificado segredo mascarado integração pendente">
                      <td><input type="checkbox" /></td>
                      <td>
                        <div class="item-main">
                          <div class="item-icon">CF</div>
                          <div><div class="item-name">Assinatura com certificado</div><div class="item-sub">Segredo: cert_••••-8F2A</div></div>
                        </div>
                      </td>
                      <td>Maria Demo Oliveira<br><span class="item-sub">Vínculo: certificado A1 Demo</span></td>
                      <td><span class="pill yellow">Integração pendente</span></td>
                      <td>Certificados · Responsável técnico<br><span class="item-sub">Permissão: usar_certificado</span></td>
                      <td>R$ 0,00<br><span class="item-sub">sem cobrança externa</span></td>
                      <td>22/06/2026 14:58</td>
                      <td><div class="progress" style="--w:20%"><span></span></div></td>
                      <td><button class="btn small blue" onclick="selectRow(this,'Assinatura com certificado')">Abrir</button></td>
                    </tr>
                    <tr data-status="Sem permissão" data-risk="Alto" data-search="joao exemplo santos financeiro sem permissao cobrança">
                      <td><input type="checkbox" /></td>
                      <td>
                        <div class="item-main">
                          <div class="item-icon">R$</div>
                          <div><div class="item-name">Reenvio de cobrança</div><div class="item-sub">Fatura Demo FD-7781</div></div>
                        </div>
                      </td>
                      <td>João Exemplo Santos<br><span class="item-sub">Vínculo: Financeiro</span></td>
                      <td><span class="pill red">Sem permissão</span></td>
                      <td>Financeiro · Bloqueado<br><span class="item-sub">Permissão exigida: revogar_cobranca</span></td>
                      <td>R$ 0,90<br><span class="item-sub">ação sensível</span></td>
                      <td>22/06/2026 13:16</td>
                      <td><div class="progress" style="--w:0%"><span></span></div></td>
                      <td><button class="btn small blue" onclick="selectRow(this,'Reenvio de cobrança')">Abrir</button></td>
                    </tr>
                    <tr data-status="Dry-run" data-risk="Baixo" data-search="contrato demo crm automacao dry-run">
                      <td><input type="checkbox" /></td>
                      <td>
                        <div class="item-main">
                          <div class="item-icon">DR</div>
                          <div><div class="item-name">Rotina de CRM</div><div class="item-sub">Contrato Demo · follow-up</div></div>
                        </div>
                      </td>
                      <td>Atlas Equipamentos Ltda.<br><span class="item-sub">Vínculo: CRM pipeline</span></td>
                      <td><span class="pill blue">Dry-run</span></td>
                      <td>Automações · Operador<br><span class="item-sub">Permissão: simular_automacao</span></td>
                      <td>R$ 0,35<br><span class="item-sub">baixo impacto</span></td>
                      <td>22/06/2026 12:02</td>
                      <td><div class="progress" style="--w:100%"><span></span></div></td>
                      <td><button class="btn small blue" onclick="selectRow(this,'Rotina de CRM')">Abrir</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div id="noResults" class="state-box">
                <h4>Filtro sem resultado</h4>
                <p>Nenhum item da fila corresponde aos filtros atuais. A trilha de auditoria permanece disponível para consulta, mas nenhuma ação em lote será aplicada.</p>
              </div>
            </div>

            <div id="tab-settings" class="tab-content hidden">
              <div class="panel-title">
                <div>
                  <h3>Matriz de reprocessamento</h3>
                  <p>Defina quem pode reprocessar, quando exigir aprovação, quais segredos podem ser usados e como registrar logs.</p>
                </div>
                <button class="btn small primary" onclick="openDrawer('config')">Editar matriz</button>
              </div>
              <div class="config-grid">
                <div class="config-card">
                  <h4>Permissões e escopo</h4>
                  <div class="switch-row"><span>Exigir aprovação para custo acima de R$ 10,00</span><button class="switch on" onclick="toggleSwitch(this)"></button></div>
                  <div class="switch-row"><span>Bloquear ações fora do módulo de origem</span><button class="switch on" onclick="toggleSwitch(this)"></button></div>
                  <div class="switch-row"><span>Permitir dry-run para operador técnico</span><button class="switch on" onclick="toggleSwitch(this)"></button></div>
                </div>
                <div class="config-card">
                  <h4>Segredos e certificados</h4>
                  <div class="kv">
                    <div class="kv-row"><span>Certificado padrão</span><span>cert_••••-8F2A · válido até 30/09/2026</span></div>
                    <div class="kv-row"><span>Webhook segredo</span><span>whsec_••••••••_DEMO</span></div>
                    <div class="kv-row"><span>Rotação</span><span>Obrigatória a cada 90 dias</span></div>
                  </div>
                </div>
                <div class="config-card">
                  <h4>Limites operacionais</h4>
                  <div class="kv">
                    <div class="kv-row"><span>Lote máximo</span><span>25 itens por execução</span></div>
                    <div class="kv-row"><span>Retentativas</span><span>3 com intervalo progressivo</span></div>
                    <div class="kv-row"><span>Custo diário</span><span>R$ 120,00 demonstrativo</span></div>
                  </div>
                </div>
                <div class="config-card">
                  <h4>Auditoria</h4>
                  <div class="switch-row"><span>Registrar payload mascarado</span><button class="switch on" onclick="toggleSwitch(this)"></button></div>
                  <div class="switch-row"><span>Exigir justificativa em ação crítica</span><button class="switch on" onclick="toggleSwitch(this)"></button></div>
                  <div class="switch-row"><span>Exportação assinada do log</span><button class="switch" onclick="toggleSwitch(this)"></button></div>
                </div>
              </div>
            </div>

            <div id="tab-states" class="tab-content hidden">
              <div class="toolbar">
                <div class="filters">
                  <button class="btn small" onclick="showState('loading')">Carregando</button>
                  <button class="btn small" onclick="showState('empty')">Vazio</button>
                  <button class="btn small" onclick="showState('error')">Erro recuperável</button>
                  <button class="btn small" onclick="showState('pending')">Integração pendente</button>
                  <button class="btn small" onclick="showState('dryrun')">Dry-run</button>
                  <button class="btn small" onclick="showState('approval')">Aguardando aprovação</button>
                  <button class="btn small" onclick="showState('permission')">Sem permissão</button>
                </div>
              </div>

              <div id="state-loading" class="state-box active">
                <h4>Carregando fila</h4>
                <p>Skeleton operacional enquanto o LegalOS busca fonte, vínculo, permissão, status e auditoria.</p>
                <div class="skeleton" style="margin-top:12px">
                  <div class="sk"></div><div class="sk"></div><div class="sk"></div>
                </div>
              </div>
              <div id="state-empty" class="state-box">
                <h4>Fila vazia</h4>
                <p>Nenhum item pendente. A tela mantém atalhos para teste de integração, simulação e exportação da auditoria.</p>
              </div>
              <div id="state-error" class="state-box">
                <h4>Erro recuperável</h4>
                <p>O endpoint demonstrativo retornou instabilidade temporária. A ação disponível é retestar em dry-run antes de reenviar qualquer evento externo.</p>
              </div>
              <div id="state-pending" class="state-box">
                <h4>Integração pendente</h4>
                <p>O segredo está mascarado, o certificado foi localizado, mas a integração externa ainda não confirmou disponibilidade.</p>
              </div>
              <div id="state-dryrun" class="state-box">
                <h4>Dry-run executado</h4>
                <p>11 itens simulados sem disparo externo. Resultado: 9 liberados, 1 bloqueado por custo, 1 bloqueado por permissão.</p>
              </div>
              <div id="state-approval" class="state-box">
                <h4>Aguardando aprovação humana</h4>
                <p>Itens de alto risco ficam travados até confirmação de sócio gestor ou responsável técnico, com justificativa obrigatória.</p>
              </div>
              <div id="state-permission" class="state-box">
                <h4>Sem permissão</h4>
                <p>Usuário atual não pode revogar, reenviar cobrança ou usar certificado. A tentativa fica registrada como evento de segurança.</p>
              </div>
            </div>

            <div id="tab-audit" class="tab-content hidden">
              <div class="panel-title">
                <div>
                  <h3>Logs e auditoria</h3>
                  <p>Eventos demonstrativos com origem, responsável, hash de payload mascarado e resultado de cada tentativa.</p>
                </div>
                <button class="btn small blue" onclick="openDrawer('export')">Exportar auditoria</button>
              </div>
              <div class="preview-body">
                <div class="mini-log">
                  <div class="log-line"><span class="bullet"></span><div>Dry-run iniciado por Maria Demo Oliveira <small>22/06/2026 15:42 · IP fictício 192.0.2.14 · job DRY-161-884</small></div></div>
                  <div class="log-line"><span class="bullet" style="background:var(--yellow)"></span><div>Webhook de publicação marcado para retentativa segura <small>Fonte: Diário Demo · vínculo Atlas Equipamentos Ltda. · payload hash demo_9fd2</small></div></div>
                  <div class="log-line"><span class="bullet" style="background:var(--red)"></span><div>Reenvio de cobrança bloqueado por permissão insuficiente <small>Permissão exigida: revogar_cobranca · usuário: operador_demo@test</small></div></div>
                  <div class="log-line"><span class="bullet" style="background:var(--purple)"></span><div>Classificação por IA enviada para aprovação humana <small>Custo estimado R$ 14,20 · limite diário preservado</small></div></div>
                  <div class="log-line"><span class="bullet" style="background:var(--green)"></span><div>Exportação de auditoria preparada em modo demonstrativo <small>Sem dados reais · segredos mascarados · retenção 180 dias</small></div></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside class="panel context">
          <div class="panel-title">
            <div>
              <h3>Preview do item</h3>
              <p>Fonte, vínculo, permissão e auditoria antes de agir.</p>
            </div>
            <span class="pill yellow">selecionado</span>
          </div>
          <div class="preview-body">
            <div class="preview-head">
              <div class="preview-icon" id="previewIcon">WH</div>
              <div>
                <h3 id="previewTitle">Webhook de publicação</h3>
                <p id="previewSub">Publicação fictícia de 19/06/2026 · Atlas Equipamentos Ltda.</p>
              </div>
            </div>

            <div class="kv">
              <div class="kv-row"><span>Status</span><span id="previewStatus"><span class="pill yellow">Falha recuperável</span></span></div>
              <div class="kv-row"><span>Fonte</span><span>Diário Demo · endpoint webhook_demo</span></div>
              <div class="kv-row"><span>Vínculo</span><span>Processo fictício 0000000-00.2026.8.26.0000</span></div>
              <div class="kv-row"><span>Responsável</span><span>Maria Demo Oliveira · admin_demo@test</span></div>
              <div class="kv-row"><span>Permissão</span><span>reprocessar_publicacao · concedida por perfil Administrador</span></div>
              <div class="kv-row"><span>Segredo</span><span>whsec_••••••••_DEMO · rotação em 27 dias</span></div>
              <div class="kv-row"><span>Auditoria</span><span>job REP-161-019 · payload mascarado · retenção 180 dias</span></div>
            </div>

            <div class="head-actions" style="justify-content:flex-start;margin-top:14px">
              <button class="btn small blue" onclick="openDrawer('test')">Testar</button>
              <button class="btn small" onclick="openDrawer('simulation')">Simular</button>
              <button class="btn small danger" onclick="openModal('revoke')">Revogar</button>
            </div>

            <div class="ia-box">
              <h4>IA contextual auditável</h4>
              <p>Recomendação demonstrativa: executar dry-run antes de reenviar, pois houve falha 502 no provedor e o payload contém vínculo com publicação externa. Confiança: 82%. Fonte: logs REP-161-019 e DRY-161-884.</p>
            </div>

            <div class="mini-log">
              <div class="log-line"><span class="bullet"></span><div>Falha capturada no envio externo <small>22/06/2026 15:11</small></div></div>
              <div class="log-line"><span class="bullet" style="background:var(--purple)"></span><div>IA sugeriu retentativa segura <small>22/06/2026 15:13</small></div></div>
              <div class="log-line"><span class="bullet" style="background:var(--yellow)"></span><div>Aguardando confirmação humana para reenviar <small>22/06/2026 15:42</small></div></div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  </div>

  <div class="drawer" id="drawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h3 id="drawerTitle">Painel</h3>
          <p id="drawerDesc">Detalhes operacionais da ação selecionada.</p>
        </div>
        <button class="btn icon" onclick="closeDrawer()">×</button>
      </div>
      <div class="drawer-body" id="drawerBody"></div>
      <div class="drawer-foot" id="drawerFoot"></div>
    </div>
  </div>

  <div class="modal-backdrop" id="modal">
    <div class="modal">
      <div class="modal-head">
        <div>
          <h3>Confirmar ação crítica</h3>
          <p>Ação administrativa sensível com auditoria obrigatória.</p>
        </div>
        <button class="btn icon" onclick="closeModal()">×</button>
      </div>
      <div class="modal-body">
        <div class="confirm-code">
          Para revogar ou desativar este reprocessamento, confirme que revisou fonte, vínculo, permissão, custo e auditoria. Digite <strong>REVOGAR-DEMO</strong>.
        </div>
        <div class="field">
          <label>Justificativa obrigatória</label>
          <textarea id="modalReason" placeholder="Ex.: Bloqueio preventivo por permissão insuficiente e risco operacional."></textarea>
        </div>
        <div class="field">
          <label>Código de confirmação</label>
          <input class="input" id="modalCode" placeholder="REVOGAR-DEMO" />
        </div>
        <div class="head-actions">
          <button class="btn ghost" onclick="closeModal()">Cancelar</button>
          <button class="btn danger" onclick="confirmCritical()">Confirmar revogação</button>
        </div>
        <div id="modalResult" class="state-box">
          <h4>Ação registrada</h4>
          <p>Revogação demonstrativa registrada com vínculo ao job REP-161-019, responsável Maria Demo Oliveira e retenção de auditoria por 180 dias.</p>
        </div>
      </div>
    </div>
  </div>

  <script>
    const drawer = document.getElementById('drawer');
    const drawerTitle = document.getElementById('drawerTitle');
    const drawerDesc = document.getElementById('drawerDesc');
    const drawerBody = document.getElementById('drawerBody');
    const drawerFoot = document.getElementById('drawerFoot');

    const drawerTemplates = {
      newJob: {
        title: 'Adicionar item à fila',
        desc: 'Crie um reprocessamento manual com fonte, vínculo, permissão e limite de custo.',
        body: `
          <div class="field"><label>Tipo de item</label><select class="select"><option>Webhook externo</option><option>Rotina de IA</option><option>Assinatura com certificado</option><option>Cobrança financeira</option></select></div>
          <div class="field"><label>Fonte do dado</label><input class="input" value="Diário Demo / Integração fictícia" /></div>
          <div class="field"><label>Vínculo operacional</label><input class="input" value="Atlas Equipamentos Ltda. · publicação fictícia de 19/06/2026" /></div>
          <div class="field"><label>Permissão exigida</label><input class="input" value="reprocessar_publicacao" /></div>
          <div class="field"><label>Segredo ou certificado mascarado</label><input class="input" value="whsec_••••••••_DEMO" /></div>
          <div class="ia-box"><h4>Validação preventiva</h4><p>O item será criado como pendente de dry-run. Nenhum evento externo será enviado antes da confirmação humana.</p></div>
        `,
        foot: `<button class="btn ghost" onclick="closeDrawer()">Cancelar</button><button class="btn primary" onclick="drawerSuccess('Item adicionado à fila em modo pendente.')">Adicionar</button>`
      },
      config: {
        title: 'Salvar configuração da fila',
        desc: 'Alterações de matriz exigem teste, fonte e log de auditoria.',
        body: `
          <div class="field"><label>Responsável técnico</label><input class="input" value="Maria Demo Oliveira · admin_demo@test" /></div>
          <div class="field"><label>Escopo</label><select class="select"><option>Administração, integrações, certificados e IA</option><option>Somente Administração</option><option>Somente integrações externas</option></select></div>
          <div class="field"><label>Limite diário demonstrativo</label><input class="input" value="R$ 120,00" /></div>
          <div class="field"><label>Justificativa da mudança</label><textarea>Revisão de política para exigir aprovação humana em custo elevado e ações financeiras sensíveis.</textarea></div>
          <div class="state-box active"><h4>Teste obrigatório</h4><p>Antes de salvar, execute uma simulação. O LegalOS compara permissões, custo, segredo mascarado e trilha de auditoria.</p></div>
        `,
        foot: `<button class="btn blue" onclick="drawerSuccess('Simulação concluída: matriz apta para salvar.')">Testar matriz</button><button class="btn primary" onclick="drawerSuccess('Configuração salva com log CFG-161-DEMO.')">Salvar</button>`
      },
      simulation: {
        title: 'Simulação dry-run',
        desc: 'Executa validação sem chamada externa, sem envio financeiro e sem uso real de certificado.',
        body: `
          <div class="state-box active"><h4>Resultado da simulação</h4><p>11 itens avaliados. 9 liberados para reprocessamento, 1 exige aprovação por custo de IA e 1 foi bloqueado por permissão financeira.</p></div>
          <div class="kv">
            <div class="kv-row"><span>Job</span><span>DRY-161-884</span></div>
            <div class="kv-row"><span>Fonte</span><span>Fila atual filtrada por Administração</span></div>
            <div class="kv-row"><span>Segredos</span><span>Todos mascarados; nenhum segredo real exposto</span></div>
            <div class="kv-row"><span>Custo previsto</span><span>R$ 18,25 demonstrativo</span></div>
            <div class="kv-row"><span>Auditoria</span><span>payload hash demo_41ac · retenção 180 dias</span></div>
          </div>
        `,
        foot: `<button class="btn ghost" onclick="closeDrawer()">Fechar</button><button class="btn primary" onclick="openModal('approve')">Aprovar reprocessamento</button>`
      },
      logs: {
        title: 'Logs do item selecionado',
        desc: 'Histórico rastreável com origem, vínculo, responsável e resultado.',
        body: `
          <div class="mini-log">
            <div class="log-line"><span class="bullet"></span><div>Entrada na fila criada automaticamente <small>22/06/2026 15:11 · fonte Diário Demo</small></div></div>
            <div class="log-line"><span class="bullet" style="background:var(--yellow)"></span><div>Falha recuperável detectada <small>HTTP 502 demonstrativo · endpoint webhook_demo</small></div></div>
            <div class="log-line"><span class="bullet" style="background:var(--purple)"></span><div>IA contextual calculou risco médio <small>Critérios: chamada externa, payload vinculado, custo baixo</small></div></div>
            <div class="log-line"><span class="bullet" style="background:var(--green)"></span><div>Dry-run concluído <small>Sem disparo externo · hash demo_9fd2</small></div></div>
          </div>
        `,
        foot: `<button class="btn blue" onclick="openDrawer('export')">Exportar auditoria</button><button class="btn ghost" onclick="closeDrawer()">Fechar</button>`
      },
      export: {
        title: 'Exportar auditoria',
        desc: 'Gere pacote demonstrativo com logs, filtros aplicados e segredos mascarados.',
        body: `
          <div class="field"><label>Período</label><select class="select"><option>Hoje · 22/06/2026</option><option>Últimos 7 dias</option><option>Últimos 30 dias</option></select></div>
          <div class="field"><label>Conteúdo</label><select class="select"><option>Resumo + eventos detalhados</option><option>Apenas resumo executivo</option><option>Eventos completos com payload mascarado</option></select></div>
          <div class="field"><label>Destinatário interno</label><input class="input" value="compliance_demo@test" /></div>
          <div class="state-box active"><h4>Segurança</h4><p>Exportação fictícia sem dados reais. E-mails .test, hashes demonstrativos e segredos mascarados.</p></div>
        `,
        foot: `<button class="btn ghost" onclick="closeDrawer()">Cancelar</button><button class="btn primary" onclick="drawerSuccess('Auditoria preparada: AUD-161-EXPORT-DEMO.')">Exportar</button>`
      },
      test: {
        title: 'Teste de integração',
        desc: 'Valide endpoint, segredo, permissão e custo antes de reprocessar.',
        body: `
          <div class="kv">
            <div class="kv-row"><span>Endpoint</span><span>https://endpoint-demo.test/webhook/publicacao</span></div>
            <div class="kv-row"><span>Segredo</span><span>whsec_••••••••_DEMO</span></div>
            <div class="kv-row"><span>Permissão</span><span>reprocessar_publicacao · concedida</span></div>
            <div class="kv-row"><span>Último teste</span><span>22/06/2026 15:42 · resposta simulada 200</span></div>
          </div>
          <div class="state-box active"><h4>Teste pronto</h4><p>O teste usa payload fictício e não altera publicação, documento, cobrança ou certificado.</p></div>
        `,
        foot: `<button class="btn blue" onclick="drawerSuccess('Teste executado: integração respondeu em 184ms.')">Testar agora</button><button class="btn primary" onclick="openModal('approve')">Reprocessar com confirmação</button>`
      },
      batch: {
        title: 'Ação em lote',
        desc: 'Reprocessamento múltiplo com trava para custo, permissão e ação sensível.',
        body: `
          <div class="state-box active"><h4>Itens selecionados</h4><p>3 itens marcados. O lote será dividido: itens seguros, itens com aprovação e itens bloqueados.</p></div>
          <div class="kv">
            <div class="kv-row"><span>Liberados</span><span>2 itens · custo previsto R$ 3,15</span></div>
            <div class="kv-row"><span>Com aprovação</span><span>1 item · IA acima do limite</span></div>
            <div class="kv-row"><span>Bloqueados</span><span>1 item financeiro sem permissão</span></div>
            <div class="kv-row"><span>Auditoria</span><span>job BATCH-161-DEMO · responsável Maria Demo</span></div>
          </div>
        `,
        foot: `<button class="btn blue" onclick="drawerSuccess('Dry-run do lote concluído sem envio externo.')">Simular lote</button><button class="btn primary" onclick="openModal('approve')">Confirmar lote seguro</button>`
      },
      ai: {
        title: 'IA contextual da fila',
        desc: 'Análise assistiva com evidências auditáveis, sem decisão automática crítica.',
        body: `
          <div class="ia-box"><h4>Resumo operacional</h4><p>A fila tem concentração em integrações externas. O maior risco está nos itens que combinam custo de IA, certificado ou ação financeira. Sugestão: liberar dry-run amplo, exigir aprovação em IA acima de R$ 10,00 e bloquear reenvio financeiro sem perfil de sócio gestor.</p></div>
          <div class="kv">
            <div class="kv-row"><span>Confiança</span><span>84% · baseada em logs demonstrativos</span></div>
            <div class="kv-row"><span>Fonte</span><span>REP-161-019, DRY-161-884, AUD-161-DEMO</span></div>
            <div class="kv-row"><span>Limite</span><span>IA não revoga, não envia e não altera configuração sem humano</span></div>
          </div>
        `,
        foot: `<button class="btn ghost" onclick="closeDrawer()">Fechar</button><button class="btn blue" onclick="drawerSuccess('Recomendação anexada ao log IA-161-DEMO.')">Anexar ao log</button>`
      },
      timer: {
        title: 'Timer operacional',
        desc: 'Tempo demonstrativo da rotina administrativa em curso.',
        body: `<div class="metric"><div class="label">Sessão atual</div><div class="value" id="drawerTimer">00:28:14</div><div class="hint">Vinculado à revisão da fila de reprocessamento.</div></div>`,
        foot: `<button class="btn ghost" onclick="closeDrawer()">Fechar</button><button class="btn blue" onclick="drawerSuccess('Timer vinculado ao log administrativo.')">Vincular ao log</button>`
      },
      notifications: {
        title: 'Notificações administrativas',
        desc: 'Alertas relevantes para Administração.',
        body: `
          <div class="mini-log">
            <div class="log-line"><span class="bullet" style="background:var(--yellow)"></span><div>2 integrações pendentes de teste <small>Certificados e webhooks</small></div></div>
            <div class="log-line"><span class="bullet" style="background:var(--purple)"></span><div>1 custo de IA exige aprovação <small>Grupo Horizonte S.A. · Documento Demo</small></div></div>
            <div class="log-line"><span class="bullet" style="background:var(--red)"></span><div>1 ação financeira bloqueada <small>Permissão insuficiente</small></div></div>
          </div>
        `,
        foot: `<button class="btn ghost" onclick="closeDrawer()">Fechar</button><button class="btn blue" onclick="drawerSuccess('Notificações marcadas como revisadas.')">Marcar revisadas</button>`
      }
    };

    function toggleSidebar(){
      document.getElementById('sidebar').classList.toggle('open');
    }

    function setAdminTab(btn){
      document.querySelectorAll('.admin-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    function changeTab(name, btn){
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
      document.getElementById('tab-' + name).classList.remove('hidden');
    }

    function showState(name){
      document.querySelectorAll('#tab-states .state-box').forEach(s => s.classList.remove('active'));
      const state = document.getElementById('state-' + name);
      if(state){
        state.classList.add('active');
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
        document.getElementById('tab-states').classList.remove('hidden');
        document.querySelectorAll('.tab-btn')[2].classList.add('active');
      }
    }

    function filterTable(){
      const q = document.getElementById('queueFilter').value.toLowerCase().trim();
      const st = document.getElementById('statusFilter').value;
      const risk = document.getElementById('riskFilter').value;
      let visible = 0;
      document.querySelectorAll('#queueTable tbody tr').forEach(row => {
        const matchQ = !q || row.dataset.search.includes(q);
        const matchSt = !st || row.dataset.status === st;
        const matchRisk = !risk || row.dataset.risk === risk;
        const show = matchQ && matchSt && matchRisk;
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      document.getElementById('noResults').classList.toggle('active', visible === 0);
    }

    function toggleChecks(master){
      document.querySelectorAll('#queueTable tbody input[type="checkbox"]').forEach(c => c.checked = master.checked);
    }

    function selectBatch(){
      document.querySelectorAll('#queueTable tbody input[type="checkbox"]').forEach((c, i) => c.checked = i < 3);
      openDrawer('batch');
    }

    function selectRow(btn, title){
      document.querySelectorAll('#queueTable tbody tr').forEach(r => r.classList.remove('selected'));
      const row = btn.closest('tr');
      row.classList.add('selected');
      document.getElementById('previewTitle').textContent = title;
      document.getElementById('previewSub').textContent = row.children[2].innerText.replace(/\n/g,' · ');
      const icon = row.querySelector('.item-icon').textContent;
      document.getElementById('previewIcon').textContent = icon;
      const status = row.children[3].innerHTML;
      document.getElementById('previewStatus').innerHTML = status;
    }

    function toggleSwitch(btn){
      btn.classList.toggle('on');
    }

    function openDrawer(type){
      const t = drawerTemplates[type] || drawerTemplates.logs;
      drawerTitle.textContent = t.title;
      drawerDesc.textContent = t.desc;
      drawerBody.innerHTML = t.body;
      drawerFoot.innerHTML = t.foot;
      drawer.classList.add('active');
    }

    function closeDrawer(){
      drawer.classList.remove('active');
    }

    function drawerSuccess(message){
      const box = document.createElement('div');
      box.className = 'state-box active';
      box.innerHTML = `<h4>Estado atualizado</h4><p>${message} Fonte, vínculo, status, permissão e auditoria foram preservados no painel.</p>`;
      drawerBody.appendChild(box);
      box.scrollIntoView({behavior:'smooth', block:'nearest'});
    }

    function openModal(){
      document.getElementById('modal').classList.add('active');
      document.getElementById('modalResult').classList.remove('active');
      document.getElementById('modalCode').value = '';
      document.getElementById('modalReason').value = '';
    }

    function closeModal(){
      document.getElementById('modal').classList.remove('active');
    }

    function confirmCritical(){
      const code = document.getElementById('modalCode').value.trim();
      const reason = document.getElementById('modalReason').value.trim();
      const result = document.getElementById('modalResult');
      if(code !== 'REVOGAR-DEMO' || reason.length < 12){
        result.classList.add('active');
        result.innerHTML = '<h4>Confirmação incompleta</h4><p>Informe justificativa operacional e o código REVOGAR-DEMO. A ação crítica não foi executada.</p>';
        return;
      }
      result.classList.add('active');
      result.innerHTML = '<h4>Ação registrada</h4><p>Revogação demonstrativa registrada com responsável, justificativa, vínculo REP-161-019, segredo mascarado e retenção de auditoria por 180 dias.</p>';
    }

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        closeDrawer();
        closeModal();
        document.getElementById('sidebar').classList.remove('open');
      }
    });

    document.getElementById('globalSearch').addEventListener('keydown', function(e){
      if(e.key === 'Enter'){
        document.getElementById('queueFilter').value = this.value;
        filterTable();
      }
    });
  </script>
</body>
</html>
```
