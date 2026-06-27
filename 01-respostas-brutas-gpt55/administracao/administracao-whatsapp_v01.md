URL: https://chatgpt.com/c/6a39775b-07f4-83e9-9083-8aea1421d001
TITLE: Administracao WhatsApp Design
NUMBER: 149
SLUG: administracao-whatsapp

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS | Administração | WhatsApp</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1627;
      --panel:#101c2f;
      --panel-2:#132238;
      --panel-3:#0d1829;
      --stroke:rgba(255,255,255,.10);
      --stroke-2:rgba(197,160,33,.28);
      --text:#f5f7fb;
      --muted:#9aa8bd;
      --muted-2:#718098;
      --gold:#c5a021;
      --gold-2:#e1c86a;
      --blue:#3b82f6;
      --blue-2:#60a5fa;
      --green:#22c55e;
      --yellow:#facc15;
      --red:#ef4444;
      --purple:#a855f7;
      --shadow:0 24px 70px rgba(0,0,0,.34);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:276px;
      --topbar:72px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      font-family:var(--font);
      background:
        radial-gradient(circle at 12% 0%, rgba(59,130,246,.18), transparent 34%),
        radial-gradient(circle at 88% 8%, rgba(197,160,33,.14), transparent 31%),
        linear-gradient(135deg, #07111f 0%, #091523 46%, #060b13 100%);
      color:var(--text);
      overflow:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{
      border:0;
      cursor:pointer;
      color:inherit;
    }

    .app{
      display:grid;
      grid-template-columns:var(--sidebar) 1fr;
      grid-template-rows:var(--topbar) 1fr;
      min-height:100vh;
    }

    .sidebar{
      grid-row:1 / span 2;
      background:linear-gradient(180deg, rgba(13,24,41,.98), rgba(7,17,31,.98));
      border-right:1px solid var(--stroke);
      padding:22px 18px;
      overflow:auto;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:0 8px 22px;
      border-bottom:1px solid var(--stroke);
      margin-bottom:16px;
    }

    .brand-mark{
      width:38px;
      height:38px;
      border-radius:13px;
      display:grid;
      place-items:center;
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(59,130,246,.82));
      box-shadow:0 12px 35px rgba(197,160,33,.18);
      font-weight:900;
      color:#08111f;
      letter-spacing:-.04em;
    }

    .brand strong{display:block;font-size:15px;letter-spacing:.02em}
    .brand span{display:block;color:var(--muted);font-size:12px;margin-top:2px}

    .nav-section{
      color:var(--muted-2);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.12em;
      margin:20px 10px 8px;
    }

    .nav-item{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:10px 10px;
      margin:3px 0;
      border-radius:12px;
      color:#cbd5e1;
      font-size:13px;
      border:1px solid transparent;
    }

    .nav-item .left{
      display:flex;
      align-items:center;
      gap:10px;
      min-width:0;
    }

    .nav-icon{
      width:24px;
      height:24px;
      border-radius:8px;
      display:grid;
      place-items:center;
      background:rgba(255,255,255,.04);
      color:var(--muted);
      font-size:12px;
      flex:0 0 auto;
    }

    .nav-item.active{
      background:linear-gradient(135deg, rgba(197,160,33,.13), rgba(59,130,246,.10));
      border-color:rgba(197,160,33,.25);
      color:#fff;
    }

    .nav-item.active .nav-icon{
      background:rgba(197,160,33,.18);
      color:var(--gold-2);
    }

    .nav-pill{
      color:var(--muted);
      font-size:10px;
      padding:2px 7px;
      border:1px solid var(--stroke);
      border-radius:999px;
      background:rgba(255,255,255,.03);
    }

    .topbar{
      grid-column:2;
      display:flex;
      align-items:center;
      gap:14px;
      padding:14px 22px;
      background:rgba(9,21,35,.78);
      backdrop-filter:blur(16px);
      border-bottom:1px solid var(--stroke);
      min-width:0;
      z-index:10;
    }

    .mobile-menu{display:none}

    .search{
      flex:1;
      min-width:200px;
      display:flex;
      align-items:center;
      gap:10px;
      background:rgba(255,255,255,.045);
      border:1px solid var(--stroke);
      border-radius:14px;
      padding:10px 12px;
      color:var(--muted);
    }

    .search input{
      flex:1;
      min-width:80px;
      background:transparent;
      border:0;
      outline:0;
      color:var(--text);
    }

    .top-action{
      display:flex;
      align-items:center;
      gap:8px;
      padding:10px 12px;
      background:rgba(255,255,255,.045);
      border:1px solid var(--stroke);
      border-radius:14px;
      color:#dbe4f0;
      font-size:13px;
      white-space:nowrap;
    }

    .top-action.primary{
      background:linear-gradient(135deg, rgba(197,160,33,.22), rgba(197,160,33,.10));
      border-color:rgba(197,160,33,.32);
      color:#fff;
    }

    .status-dot{
      width:8px;
      height:8px;
      border-radius:999px;
      background:var(--green);
      box-shadow:0 0 0 4px rgba(34,197,94,.12);
      flex:0 0 auto;
    }

    .user{
      display:flex;
      align-items:center;
      gap:10px;
      padding-left:4px;
    }

    .avatar{
      width:36px;
      height:36px;
      border-radius:50%;
      display:grid;
      place-items:center;
      background:linear-gradient(135deg, rgba(59,130,246,.9), rgba(168,85,247,.75));
      font-size:12px;
      font-weight:800;
    }

    .user small{display:block;color:var(--muted);font-size:11px}
    .user strong{font-size:13px}

    main{
      grid-column:2;
      overflow:auto;
      padding:24px;
    }

    .breadcrumb{
      color:var(--muted);
      font-size:12px;
      margin-bottom:14px;
    }

    .breadcrumb span{color:#dbe4f0}

    .page-header{
      display:grid;
      grid-template-columns:1fr auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }

    .page-title h1{
      margin:0;
      font-size:30px;
      letter-spacing:-.04em;
      line-height:1.05;
    }

    .page-title p{
      margin:8px 0 0;
      color:var(--muted);
      max-width:820px;
      line-height:1.45;
      font-size:14px;
    }

    .badges{
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin-top:13px;
    }

    .badge{
      display:inline-flex;
      align-items:center;
      gap:6px;
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.045);
      color:#d9e2ef;
      border-radius:999px;
      padding:6px 9px;
      font-size:12px;
      white-space:nowrap;
    }

    .badge.green{border-color:rgba(34,197,94,.26);background:rgba(34,197,94,.09)}
    .badge.yellow{border-color:rgba(250,204,21,.30);background:rgba(250,204,21,.09)}
    .badge.red{border-color:rgba(239,68,68,.30);background:rgba(239,68,68,.09)}
    .badge.purple{border-color:rgba(168,85,247,.30);background:rgba(168,85,247,.10)}
    .badge.blue{border-color:rgba(59,130,246,.30);background:rgba(59,130,246,.10)}
    .badge.gold{border-color:rgba(197,160,33,.34);background:rgba(197,160,33,.10)}

    .header-actions{
      display:flex;
      flex-wrap:wrap;
      justify-content:flex-end;
      gap:10px;
    }

    .btn{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      min-height:38px;
      padding:10px 13px;
      border-radius:12px;
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.045);
      color:#e5edf7;
      font-size:13px;
      transition:.18s ease;
      white-space:nowrap;
    }

    .btn:hover{transform:translateY(-1px);border-color:rgba(255,255,255,.18)}
    .btn.primary{
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(197,160,33,.62));
      color:#08111f;
      border-color:rgba(197,160,33,.88);
      font-weight:800;
    }
    .btn.blue{background:rgba(59,130,246,.15);border-color:rgba(59,130,246,.30)}
    .btn.red{background:rgba(239,68,68,.12);border-color:rgba(239,68,68,.30)}
    .btn.ghost{background:transparent}
    .btn.small{min-height:30px;padding:7px 9px;font-size:12px;border-radius:10px}
    .btn:disabled{
      opacity:.48;
      cursor:not-allowed;
      transform:none;
    }

    .layout{
      display:grid;
      grid-template-columns:248px minmax(0,1fr) 340px;
      gap:18px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg, rgba(16,28,47,.92), rgba(12,23,38,.92));
      border:1px solid var(--stroke);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }

    .panel.pad{padding:16px}
    .panel-title{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:15px 16px;
      border-bottom:1px solid var(--stroke);
      background:rgba(255,255,255,.025);
    }

    .panel-title h2,.panel-title h3{
      margin:0;
      font-size:14px;
      letter-spacing:-.01em;
    }

    .panel-title small{
      display:block;
      color:var(--muted);
      margin-top:3px;
      font-size:12px;
      font-weight:400;
    }

    .admin-nav{padding:10px}
    .admin-link{
      width:100%;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:11px 10px;
      border-radius:12px;
      background:transparent;
      color:#cdd7e6;
      text-align:left;
      margin-bottom:4px;
      border:1px solid transparent;
      font-size:13px;
    }

    .admin-link.active{
      background:linear-gradient(135deg, rgba(197,160,33,.14), rgba(59,130,246,.10));
      border-color:rgba(197,160,33,.24);
      color:#fff;
    }

    .main-stack{
      display:grid;
      gap:18px;
      min-width:0;
    }

    .stats{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
    }

    .stat{
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:14px;
      min-width:0;
    }

    .stat label{
      display:block;
      color:var(--muted);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.09em;
      margin-bottom:9px;
    }

    .stat strong{
      display:block;
      font-size:21px;
      letter-spacing:-.04em;
    }

    .stat span{
      display:block;
      color:var(--muted);
      font-size:12px;
      margin-top:4px;
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }

    .tabs{
      display:flex;
      gap:6px;
      padding:10px;
      border-bottom:1px solid var(--stroke);
      overflow:auto;
    }

    .tab{
      flex:0 0 auto;
      padding:9px 11px;
      border-radius:11px;
      background:transparent;
      border:1px solid transparent;
      color:var(--muted);
      font-size:13px;
    }

    .tab.active{
      background:rgba(59,130,246,.12);
      border-color:rgba(59,130,246,.26);
      color:#fff;
    }

    .tab-content{display:none;padding:16px}
    .tab-content.active{display:block}

    .form-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:13px;
    }

    .field{
      display:grid;
      gap:7px;
      min-width:0;
    }

    .field.full{grid-column:1/-1}
    .field label{
      color:#dce6f3;
      font-size:12px;
      font-weight:700;
    }

    .hint{
      color:var(--muted);
      font-size:11px;
      line-height:1.35;
    }

    input,select,textarea{
      width:100%;
      background:rgba(255,255,255,.045);
      color:var(--text);
      border:1px solid var(--stroke);
      border-radius:12px;
      padding:10px 11px;
      outline:0;
    }

    textarea{min-height:78px;resize:vertical}
    select option{background:#101c2f;color:#fff}

    .secret-row{
      display:flex;
      gap:8px;
    }

    .secret-row input{font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;font-size:12px}

    .divider{
      height:1px;
      background:var(--stroke);
      margin:15px 0;
    }

    .subhead{
      display:flex;
      justify-content:space-between;
      gap:12px;
      align-items:center;
      margin-bottom:10px;
    }

    .subhead h3{
      margin:0;
      font-size:14px;
    }

    .filterbar{
      display:flex;
      gap:9px;
      align-items:center;
      margin-bottom:12px;
      flex-wrap:wrap;
    }

    .filterbar input{max-width:260px}

    .table-wrap{
      overflow:auto;
      border:1px solid var(--stroke);
      border-radius:14px;
    }

    table{
      width:100%;
      border-collapse:collapse;
      min-width:780px;
      font-size:12px;
    }

    th,td{
      padding:11px 10px;
      text-align:left;
      border-bottom:1px solid var(--stroke);
      vertical-align:middle;
    }

    th{
      color:var(--muted);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
      background:rgba(255,255,255,.025);
    }

    td{color:#e6edf7}
    tr:hover td{background:rgba(255,255,255,.025)}
    tr.selected td{
      background:rgba(59,130,246,.10);
      box-shadow:inset 3px 0 0 var(--blue);
    }

    .mono{font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace}
    .muted{color:var(--muted)}
    .actions-cell{display:flex;gap:6px;flex-wrap:wrap}

    .switch{
      display:inline-flex;
      align-items:center;
      gap:8px;
    }

    .toggle{
      width:42px;
      height:23px;
      border-radius:999px;
      background:rgba(255,255,255,.10);
      position:relative;
      border:1px solid var(--stroke);
      flex:0 0 auto;
    }

    .toggle::after{
      content:"";
      width:17px;
      height:17px;
      border-radius:50%;
      position:absolute;
      top:2px;
      left:3px;
      background:#dbe4ef;
      transition:.18s ease;
    }

    .toggle.on{
      background:rgba(34,197,94,.22);
      border-color:rgba(34,197,94,.36);
    }

    .toggle.on::after{
      transform:translateX(18px);
      background:var(--green);
    }

    .right-stack{
      display:grid;
      gap:18px;
      position:sticky;
      top:0;
    }

    .preview{
      padding:16px;
    }

    .preview-title{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
      margin-bottom:12px;
    }

    .preview-title h3{
      margin:0;
      font-size:16px;
      letter-spacing:-.02em;
    }

    .kv{
      display:grid;
      grid-template-columns:120px 1fr;
      gap:8px;
      padding:9px 0;
      border-bottom:1px solid var(--stroke);
      font-size:12px;
    }

    .kv span:first-child{color:var(--muted)}
    .kv span:last-child{color:#eaf0f8}

    .audit-list{
      display:grid;
      gap:10px;
      padding:16px;
    }

    .audit-item{
      border:1px solid var(--stroke);
      border-radius:14px;
      padding:11px;
      background:rgba(255,255,255,.03);
    }

    .audit-item strong{
      display:block;
      font-size:12px;
      margin-bottom:4px;
    }

    .audit-item span{
      display:block;
      color:var(--muted);
      font-size:11px;
      line-height:1.35;
    }

    .ai-box{
      border:1px solid rgba(168,85,247,.28);
      background:linear-gradient(135deg, rgba(168,85,247,.12), rgba(59,130,246,.07));
      border-radius:16px;
      padding:14px;
    }

    .ai-box h3{
      margin:0 0 8px;
      font-size:14px;
    }

    .ai-box p{
      margin:0;
      color:#cdd8e7;
      font-size:12px;
      line-height:1.45;
    }

    .callout{
      border-radius:14px;
      border:1px solid var(--stroke);
      padding:12px;
      background:rgba(255,255,255,.035);
      font-size:12px;
      line-height:1.45;
      color:#dce6f3;
    }

    .callout.warn{border-color:rgba(250,204,21,.30);background:rgba(250,204,21,.08)}
    .callout.error{border-color:rgba(239,68,68,.30);background:rgba(239,68,68,.08)}
    .callout.pending{border-color:rgba(168,85,247,.30);background:rgba(168,85,247,.08)}

    .state-grid{
      display:grid;
      gap:12px;
    }

    .state-card{
      border:1px solid var(--stroke);
      border-radius:15px;
      padding:14px;
      background:rgba(255,255,255,.035);
    }

    .state-card h4{
      margin:0 0 6px;
      font-size:13px;
    }

    .state-card p{
      margin:0;
      color:var(--muted);
      font-size:12px;
      line-height:1.45;
    }

    .skeleton{
      display:grid;
      gap:10px;
      padding:16px;
    }

    .sk{
      height:14px;
      border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.14), rgba(255,255,255,.06));
      background-size:220% 100%;
      animation:shine 1.1s infinite linear;
    }

    .sk.w40{width:40%}
    .sk.w70{width:70%}
    .sk.big{height:56px;border-radius:14px;width:100%}

    @keyframes shine{
      from{background-position:220% 0}
      to{background-position:-220% 0}
    }

    .drawer,.modal-backdrop{
      position:fixed;
      inset:0;
      z-index:50;
      display:none;
    }

    .drawer.show,.modal-backdrop.show{display:block}

    .drawer::before,.modal-backdrop::before{
      content:"";
      position:absolute;
      inset:0;
      background:rgba(0,0,0,.48);
      backdrop-filter:blur(6px);
    }

    .drawer-panel{
      position:absolute;
      right:0;
      top:0;
      bottom:0;
      width:min(560px,100%);
      background:linear-gradient(180deg, #101c2f, #091523);
      border-left:1px solid var(--stroke);
      box-shadow:var(--shadow);
      display:flex;
      flex-direction:column;
    }

    .drawer-head,.modal-head{
      padding:18px;
      border-bottom:1px solid var(--stroke);
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
    }

    .drawer-head h2,.modal-head h2{
      margin:0;
      font-size:18px;
      letter-spacing:-.03em;
    }

    .drawer-head p,.modal-head p{
      margin:5px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.4;
    }

    .drawer-body{
      padding:18px;
      overflow:auto;
      display:grid;
      gap:14px;
    }

    .drawer-foot,.modal-foot{
      margin-top:auto;
      padding:15px 18px;
      border-top:1px solid var(--stroke);
      display:flex;
      justify-content:flex-end;
      gap:10px;
      background:rgba(255,255,255,.025);
    }

    .modal-card{
      position:absolute;
      left:50%;
      top:50%;
      transform:translate(-50%,-50%);
      width:min(560px,calc(100% - 28px));
      max-height:calc(100vh - 42px);
      overflow:auto;
      background:linear-gradient(180deg, #101c2f, #091523);
      border:1px solid var(--stroke);
      border-radius:20px;
      box-shadow:var(--shadow);
    }

    .modal-body{
      padding:18px;
      display:grid;
      gap:14px;
    }

    .dryrun-box{
      border:1px solid rgba(59,130,246,.30);
      background:rgba(59,130,246,.08);
      border-radius:16px;
      padding:14px;
    }

    .dryrun-box h3{
      margin:0 0 10px;
      font-size:14px;
    }

    .timeline{
      display:grid;
      gap:9px;
    }

    .timeline-item{
      display:grid;
      grid-template-columns:22px 1fr;
      gap:9px;
      align-items:start;
    }

    .timeline-dot{
      width:11px;
      height:11px;
      margin-top:3px;
      border-radius:50%;
      background:var(--blue);
      box-shadow:0 0 0 5px rgba(59,130,246,.10);
    }

    .timeline-item strong{display:block;font-size:12px}
    .timeline-item span{display:block;color:var(--muted);font-size:11px;margin-top:2px;line-height:1.35}

    .mobile-bottom{
      display:none;
      position:fixed;
      left:12px;
      right:12px;
      bottom:12px;
      z-index:20;
      background:rgba(13,24,41,.96);
      border:1px solid var(--stroke);
      border-radius:18px;
      box-shadow:var(--shadow);
      padding:8px;
      grid-template-columns:repeat(4,1fr);
      gap:6px;
    }

    .mobile-bottom button{
      background:transparent;
      color:var(--muted);
      border-radius:12px;
      padding:8px 4px;
      font-size:11px;
    }

    .mobile-bottom button.active{
      background:rgba(197,160,33,.13);
      color:#fff;
    }

    .hidden{display:none !important}

    @media (max-width:1280px){
      .layout{grid-template-columns:220px minmax(0,1fr)}
      .right-stack{grid-column:1/-1;position:static;grid-template-columns:1fr 1fr}
    }

    @media (max-width:980px){
      body{overflow:auto}
      .app{display:block;min-height:100vh}
      .sidebar{
        position:fixed;
        inset:0 auto 0 0;
        width:286px;
        z-index:60;
        transform:translateX(-105%);
        transition:.22s ease;
      }
      .sidebar.show{transform:translateX(0)}
      .topbar{
        position:sticky;
        top:0;
        grid-column:auto;
        padding:12px;
      }
      .mobile-menu{display:inline-flex}
      .top-action.hide-mobile,.user{display:none}
      main{padding:16px 14px 90px}
      .page-header{grid-template-columns:1fr}
      .header-actions{justify-content:flex-start}
      .layout{grid-template-columns:1fr}
      .right-stack{grid-template-columns:1fr}
      .stats{grid-template-columns:repeat(2,minmax(0,1fr))}
      .form-grid{grid-template-columns:1fr}
      .mobile-bottom{display:grid}
    }

    @media (max-width:520px){
      :root{--topbar:64px}
      .search{min-width:0;padding:9px}
      .search input{width:100%}
      .top-action.primary span,.top-action.hide-label span{display:none}
      .page-title h1{font-size:25px}
      .stats{grid-template-columns:1fr}
      .badges{gap:6px}
      .badge{font-size:11px;padding:5px 8px}
      .header-actions .btn{flex:1 1 auto}
      .panel-title{align-items:flex-start}
      .kv{grid-template-columns:1fr}
      .drawer-panel{width:100%}
      .drawer-foot,.modal-foot{flex-wrap:wrap}
      .drawer-foot .btn,.modal-foot .btn{flex:1}
      .tab-content{padding:12px}
      .table-wrap{border-radius:12px}
      table{min-width:680px}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-mark">L</div>
        <div>
          <strong>LegalOS</strong>
          <span>Central jurídica operacional</span>
        </div>
      </div>

      <div class="nav-section">Operação</div>
      <div class="nav-item"><div class="left"><span class="nav-icon">CC</span><span>Central de Comando</span></div></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">PE</span><span>Pessoas</span></div></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">PR</span><span>Processos</span></div></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">DC</span><span>Documentos</span></div><span class="nav-pill">28</span></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">CT</span><span>Contratos</span></div></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">CR</span><span>CRM</span></div></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">FI</span><span>Financeiro</span></div></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">CO</span><span>Comunicações</span></div><span class="nav-pill">12</span></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">AU</span><span>Automações</span></div></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">RE</span><span>Relatórios</span></div></div>

      <div class="nav-section">Configuração</div>
      <div class="nav-item active"><div class="left"><span class="nav-icon">AD</span><span>Administração</span></div><span class="nav-pill">ativo</span></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">PC</span><span>Portal do Cliente</span></div></div>
      <div class="nav-item"><div class="left"><span class="nav-icon">IA</span><span>IA Jurídica Assistiva</span></div></div>
    </aside>

    <header class="topbar">
      <button class="top-action mobile-menu" onclick="toggleSidebar()">☰</button>
      <div class="search">
        <span>⌕</span>
        <input id="globalSearch" placeholder="Buscar configurações, logs, responsáveis, escopos..." oninput="globalFilter(this.value)">
      </div>
      <button class="top-action primary" onclick="openDrawer('newChannelDrawer')">＋ <span>Novo</span></button>
      <button class="top-action hide-mobile" onclick="openDrawer('timerDrawer')">⏱ 01:24:08</button>
      <button class="top-action hide-mobile" onclick="openDrawer('notificationDrawer')">🔔 7</button>
      <button class="top-action hide-mobile" onclick="openDrawer('automationDrawer')">⚙ Fila 4</button>
      <button class="top-action hide-mobile" onclick="showIntegrationPanel()"><span class="status-dot"></span> Integrações</button>
      <button class="top-action hide-label" onclick="openDrawer('aiDrawer')">IA <span>contextual</span></button>
      <div class="user">
        <div class="avatar">JD</div>
        <div>
          <strong>João Demo</strong>
          <small>Administrador master</small>
        </div>
      </div>
    </header>

    <main>
      <div class="breadcrumb">LegalOS / Administração / Integrações e canais / <span>WhatsApp</span></div>

      <section class="page-header">
        <div class="page-title">
          <h1>WhatsApp</h1>
          <p>Governança da integração de WhatsApp do escritório: números autorizados, provedores, escopos, retenção, custos, logs, dry-run e aprovação humana para ações sensíveis. Nada sai para cliente sem rastro; o caos do grupo de WhatsApp fica do lado de fora, onde pertence.</p>
          <div class="badges">
            <span class="badge green"><span class="status-dot"></span> Gateway operacional</span>
            <span class="badge yellow">2 aprovações pendentes</span>
            <span class="badge blue">Retenção: 180 dias</span>
            <span class="badge purple">IA com revisão humana</span>
            <span class="badge gold">Custo mensal estimado: R$ 428 demo</span>
          </div>
        </div>
        <div class="header-actions">
          <button class="btn blue" onclick="openDrawer('testDrawer')">Testar integração</button>
          <button class="btn" onclick="openDrawer('dryRunDrawer')">Simular dry-run</button>
          <button class="btn" onclick="openDrawer('logsDrawer')">Ver logs</button>
          <button class="btn primary" onclick="openModal('saveModal')">Salvar alterações</button>
        </div>
      </section>

      <section class="layout">
        <aside class="panel">
          <div class="panel-title">
            <div>
              <h2>Navegação administrativa</h2>
              <small>Configurações por domínio</small>
            </div>
          </div>
          <nav class="admin-nav">
            <button class="admin-link" onclick="adminSection('usuarios')">Usuários <span class="nav-pill">24</span></button>
            <button class="admin-link" onclick="adminSection('perfis')">Perfis e permissões <span class="nav-pill">8</span></button>
            <button class="admin-link" onclick="adminSection('integracoes')">Integrações <span class="nav-pill">12</span></button>
            <button class="admin-link active" onclick="adminSection('whatsapp')">WhatsApp <span class="nav-pill">4</span></button>
            <button class="admin-link" onclick="adminSection('certificados')">Certificados e segredos <span class="nav-pill">5</span></button>
            <button class="admin-link" onclick="adminSection('seguranca')">Segurança e 2FA <span class="nav-pill">ok</span></button>
            <button class="admin-link" onclick="adminSection('retencao')">Retenção e backup <span class="nav-pill">180d</span></button>
            <button class="admin-link" onclick="adminSection('auditoria')">Auditoria <span class="nav-pill">1.284</span></button>
            <button class="admin-link" onclick="adminSection('custos')">Custos e limites <span class="nav-pill">R$</span></button>
          </nav>
        </aside>

        <section class="main-stack">
          <div class="stats">
            <article class="stat">
              <label>Números conectados</label>
              <strong>4</strong>
              <span>2 produção, 1 sandbox, 1 pendente</span>
            </article>
            <article class="stat">
              <label>Último teste</label>
              <strong>14:36</strong>
              <span>Webhook recebido em 842ms</span>
            </article>
            <article class="stat">
              <label>Risco atual</label>
              <strong>Moderado</strong>
              <span>1 segredo vence em 11 dias</span>
            </article>
            <article class="stat">
              <label>Mensagens no mês</label>
              <strong>8.412</strong>
              <span>73% dentro do limite contratado</span>
            </article>
          </div>

          <section class="panel">
            <div class="tabs">
              <button class="tab active" onclick="setTab('config')">Configuração</button>
              <button class="tab" onclick="setTab('canais')">Canais e escopos</button>
              <button class="tab" onclick="setTab('permissoes')">Permissões</button>
              <button class="tab" onclick="setTab('retencao')">Retenção e custos</button>
              <button class="tab" onclick="setTab('estados')">Estados da integração</button>
            </div>

            <div class="tab-content active" id="tab-config">
              <div class="subhead">
                <div>
                  <h3>Formulário de configuração do provedor</h3>
                  <div class="hint">Dados demonstrativos. Segredos ficam mascarados e qualquer troca exige aprovação humana.</div>
                </div>
                <button class="btn small" onclick="openDrawer('configAuditDrawer')">Fonte e auditoria</button>
              </div>

              <div class="form-grid">
                <div class="field">
                  <label>Provedor</label>
                  <select id="provider">
                    <option>Meta Business Cloud API - ambiente demo</option>
                    <option>Gateway homologado interno - sandbox</option>
                    <option>Conector terceiro - pendente de aprovação</option>
                  </select>
                  <span class="hint">O provedor define webhook, limites e forma de cobrança.</span>
                </div>
                <div class="field">
                  <label>Responsável técnico</label>
                  <select>
                    <option>Maria Demo Oliveira · tecnologia@demo.test</option>
                    <option>João Exemplo Santos · admin@demo.test</option>
                    <option>DPO Demo · privacidade@demo.test</option>
                  </select>
                </div>
                <div class="field">
                  <label>Status da integração</label>
                  <select id="integrationStatus" onchange="syncStatusBadge()">
                    <option>Operacional com monitoramento</option>
                    <option>Integração pendente</option>
                    <option>Aguardando aprovação</option>
                    <option>Erro recuperável</option>
                    <option>Sem permissão para alterar</option>
                  </select>
                </div>
                <div class="field">
                  <label>Escopo padrão</label>
                  <select>
                    <option>Comunicações, CRM e Portal do Cliente</option>
                    <option>Apenas CRM e triagem comercial</option>
                    <option>Apenas comunicações processuais internas</option>
                    <option>Sandbox sem envio externo</option>
                  </select>
                </div>
                <div class="field full">
                  <label>Webhook de recebimento</label>
                  <input value="https://legalos-demo.test/webhooks/whatsapp/inbound" readonly>
                  <span class="hint">Endpoint fictício para inspeção. Alterações exigem dry-run e revisão de logs.</span>
                </div>
                <div class="field">
                  <label>Token de acesso mascarado</label>
                  <div class="secret-row">
                    <input id="secretToken" value="••••••••••••••••••••••••••••demo" readonly>
                    <button class="btn small" onclick="revealSecret()">Revelar</button>
                    <button class="btn small red" onclick="openModal('rotateSecretModal')">Rotacionar</button>
                  </div>
                  <span class="hint">Última rotação: 12/06/2026 às 18:22 por Maria Demo.</span>
                </div>
                <div class="field">
                  <label>Certificado/segredo vinculado</label>
                  <select>
                    <option>SEG-WPP-PROD-2026-06 · vence em 11 dias</option>
                    <option>SEG-WPP-SBX-2026-08 · sandbox</option>
                  </select>
                  <span class="hint">Vencimento próximo gera alerta e bloqueio preventivo.</span>
                </div>
                <div class="field full">
                  <label>Política operacional</label>
                  <textarea>Não enviar mensagens externas sem vínculo com pessoa, processo, contrato ou oportunidade. Mensagens sugeridas por IA exigem revisão humana e ficam registradas em auditoria. Arquivos recebidos são classificados como Documento Demo até validação.</textarea>
                </div>
              </div>

              <div class="divider"></div>

              <div class="filterbar">
                <button class="btn blue" onclick="openDrawer('testDrawer')">Testar agora</button>
                <button class="btn" onclick="openDrawer('dryRunDrawer')">Simular alteração</button>
                <button class="btn" onclick="showState('pending')">Ver pendências</button>
                <button class="btn red" onclick="openModal('disableModal')">Revogar/desativar</button>
              </div>

              <div class="callout warn" id="statusCallout">
                Atenção: o segredo principal vence em 11 dias. A rotação deve ser testada em sandbox antes de publicar em produção.
              </div>
            </div>

            <div class="tab-content" id="tab-canais">
              <div class="subhead">
                <div>
                  <h3>Tabela de canais WhatsApp</h3>
                  <div class="hint">Selecione um canal para abrir o preview lateral com fonte, vínculo, status e auditoria.</div>
                </div>
                <div class="actions-cell">
                  <button class="btn small" onclick="selectAllRows()">Ação em lote</button>
                  <button class="btn small primary" onclick="openDrawer('newChannelDrawer')">Adicionar canal</button>
                </div>
              </div>

              <div class="filterbar">
                <input id="channelFilter" placeholder="Filtrar por número, responsável, escopo..." oninput="filterChannels(this.value)">
                <select onchange="filterChannels(document.getElementById('channelFilter').value)">
                  <option>Todos os status</option>
                  <option>Operacional</option>
                  <option>Pendente</option>
                  <option>Bloqueado</option>
                </select>
                <button class="btn small" onclick="showEmptyState()">Estado vazio</button>
                <button class="btn small" onclick="showNoResults()">Filtro sem resultado</button>
              </div>

              <div class="table-wrap" id="channelTableWrap">
                <table>
                  <thead>
                    <tr>
                      <th><input type="checkbox" aria-label="Selecionar todos"></th>
                      <th>Canal</th>
                      <th>Responsável</th>
                      <th>Status</th>
                      <th>Escopo</th>
                      <th>Último teste</th>
                      <th>Custo/limite</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody id="channelRows">
                    <tr class="selected" onclick="selectChannel('Atendimento empresarial', 'Maria Demo Oliveira', 'Operacional', 'CRM, clientes e contratos', 'Webhook 842ms · log WPP-8842')">
                      <td><input type="checkbox"></td>
                      <td><strong>Atendimento empresarial</strong><br><span class="muted mono">+55 11 90000-0101 demo</span></td>
                      <td>Maria Demo Oliveira</td>
                      <td><span class="badge green">Operacional</span></td>
                      <td>CRM, clientes e contratos</td>
                      <td>22/06/2026 14:36</td>
                      <td>6.100 / 8.000 msg</td>
                      <td class="actions-cell"><button class="btn small" onclick="event.stopPropagation();openDrawer('editChannelDrawer')">Editar</button><button class="btn small" onclick="event.stopPropagation();openDrawer('testDrawer')">Testar</button></td>
                    </tr>
                    <tr onclick="selectChannel('Sandbox jurídico', 'João Exemplo Santos', 'Sandbox', 'Dry-run e homologação', 'Sem envio externo · log WPP-8817')">
                      <td><input type="checkbox"></td>
                      <td><strong>Sandbox jurídico</strong><br><span class="muted mono">+55 11 90000-0202 demo</span></td>
                      <td>João Exemplo Santos</td>
                      <td><span class="badge blue">Sandbox</span></td>
                      <td>Dry-run e homologação</td>
                      <td>22/06/2026 11:08</td>
                      <td>212 / 1.000 msg</td>
                      <td class="actions-cell"><button class="btn small" onclick="event.stopPropagation();openDrawer('editChannelDrawer')">Editar</button><button class="btn small" onclick="event.stopPropagation();openDrawer('dryRunDrawer')">Simular</button></td>
                    </tr>
                    <tr onclick="selectChannel('Portal do Cliente', 'DPO Demo', 'Aguardando aprovação', 'Portal externo', 'Aprovação LGPD pendente · log WPP-8788')">
                      <td><input type="checkbox"></td>
                      <td><strong>Portal do Cliente</strong><br><span class="muted mono">+55 11 90000-0303 demo</span></td>
                      <td>DPO Demo</td>
                      <td><span class="badge purple">Aguardando aprovação</span></td>
                      <td>Portal externo</td>
                      <td>21/06/2026 17:45</td>
                      <td>0 / 2.000 msg</td>
                      <td class="actions-cell"><button class="btn small" onclick="event.stopPropagation();openModal('approvalModal')">Aprovar</button><button class="btn small red" onclick="event.stopPropagation();openModal('disableModal')">Revogar</button></td>
                    </tr>
                    <tr onclick="selectChannel('Alertas internos', 'Maria Demo Oliveira', 'Erro recuperável', 'Automação e notificações', 'Falha 429 limite temporário · log WPP-8761')">
                      <td><input type="checkbox"></td>
                      <td><strong>Alertas internos</strong><br><span class="muted mono">+55 11 90000-0404 demo</span></td>
                      <td>Maria Demo Oliveira</td>
                      <td><span class="badge red">Erro recuperável</span></td>
                      <td>Automação e notificações</td>
                      <td>21/06/2026 09:12</td>
                      <td>2.100 / 2.000 msg</td>
                      <td class="actions-cell"><button class="btn small" onclick="event.stopPropagation();openDrawer('logsDrawer')">Logs</button><button class="btn small" onclick="event.stopPropagation();openDrawer('testDrawer')">Retestar</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="state-card hidden" id="emptyState">
                <h4>Nenhum canal configurado</h4>
                <p>Crie um canal de WhatsApp, vincule responsável, segredo mascarado, escopo e política de retenção antes de permitir envio externo.</p>
                <div style="margin-top:12px"><button class="btn primary" onclick="openDrawer('newChannelDrawer')">Adicionar primeiro canal</button></div>
              </div>

              <div class="state-card hidden" id="noResultsState">
                <h4>Filtro sem resultado</h4>
                <p>Não há canal com os critérios informados. Ajuste o filtro ou exporte a auditoria para investigar canais arquivados.</p>
                <div style="margin-top:12px"><button class="btn" onclick="resetChannelStates()">Limpar filtro</button></div>
              </div>
            </div>

            <div class="tab-content" id="tab-permissoes">
              <div class="subhead">
                <div>
                  <h3>Matriz de permissões por perfil</h3>
                  <div class="hint">Envio externo, leitura de mensagens, rotação de segredo e uso de IA são governados separadamente.</div>
                </div>
                <button class="btn small" onclick="openDrawer('permissionDrawer')">Editar matriz</button>
              </div>

              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Perfil</th>
                      <th>Ler conversas</th>
                      <th>Enviar externo</th>
                      <th>Usar IA</th>
                      <th>Rotacionar segredo</th>
                      <th>Exportar auditoria</th>
                      <th>Controle</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Administrador master</strong><br><span class="muted">Escopo global</span></td>
                      <td><span class="badge green">Permitido</span></td>
                      <td><span class="badge yellow">Com confirmação</span></td>
                      <td><span class="badge purple">Com revisão</span></td>
                      <td><span class="badge yellow">Dupla aprovação</span></td>
                      <td><span class="badge green">Permitido</span></td>
                      <td><button class="btn small" onclick="openDrawer('permissionDrawer')">Editar</button></td>
                    </tr>
                    <tr>
                      <td><strong>Sócio gestor</strong><br><span class="muted">Clientes vinculados</span></td>
                      <td><span class="badge green">Permitido</span></td>
                      <td><span class="badge yellow">Com vínculo</span></td>
                      <td><span class="badge purple">Com revisão</span></td>
                      <td><span class="badge red">Bloqueado</span></td>
                      <td><span class="badge green">Permitido</span></td>
                      <td><button class="btn small" onclick="openDrawer('permissionDrawer')">Editar</button></td>
                    </tr>
                    <tr>
                      <td><strong>Operação jurídica</strong><br><span class="muted">Processos atribuídos</span></td>
                      <td><span class="badge green">Permitido</span></td>
                      <td><span class="badge yellow">Com aprovação</span></td>
                      <td><span class="badge purple">Rascunho apenas</span></td>
                      <td><span class="badge red">Bloqueado</span></td>
                      <td><span class="badge red">Bloqueado</span></td>
                      <td><button class="btn small" onclick="openDrawer('noPermissionDrawer')">Solicitar</button></td>
                    </tr>
                    <tr>
                      <td><strong>DPO/Compliance</strong><br><span class="muted">Auditoria e privacidade</span></td>
                      <td><span class="badge yellow">Amostragem</span></td>
                      <td><span class="badge red">Bloqueado</span></td>
                      <td><span class="badge red">Bloqueado</span></td>
                      <td><span class="badge red">Bloqueado</span></td>
                      <td><span class="badge green">Permitido</span></td>
                      <td><button class="btn small" onclick="openDrawer('permissionDrawer')">Editar</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="divider"></div>
              <div class="callout error">
                Sem permissão simulada: usuários sem perfil administrativo não podem visualizar token, alterar webhook, revogar canal ou exportar auditoria integral. Essas ações abrem justificativa e aprovação.
              </div>
            </div>

            <div class="tab-content" id="tab-retencao">
              <div class="form-grid">
                <div class="field">
                  <label>Retenção de mensagens</label>
                  <select>
                    <option>180 dias com auditoria resumida permanente</option>
                    <option>90 dias com auditoria resumida permanente</option>
                    <option>365 dias mediante política interna</option>
                  </select>
                </div>
                <div class="field">
                  <label>Backup de anexos recebidos</label>
                  <select>
                    <option>Classificar e guardar em Documentos Demo</option>
                    <option>Guardar apenas quando houver vínculo</option>
                    <option>Não guardar anexos automaticamente</option>
                  </select>
                </div>
                <div class="field">
                  <label>Limite mensal de mensagens</label>
                  <input value="12.000">
                </div>
                <div class="field">
                  <label>Alerta de custo</label>
                  <input value="R$ 650,00 demo">
                </div>
                <div class="field full">
                  <label>Regra de descarte</label>
                  <textarea>Mensagens sem vínculo com pessoa, processo, contrato ou oportunidade são descartadas após 30 dias, preservando log técnico, hash demonstrativo e responsável pela configuração.</textarea>
                </div>
              </div>

              <div class="divider"></div>

              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Centro de custo</th>
                      <th>Uso</th>
                      <th>Limite</th>
                      <th>Projeção</th>
                      <th>Status</th>
                      <th>Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>CRM empresarial</td>
                      <td>4.180 mensagens</td>
                      <td>5.000</td>
                      <td>R$ 210 demo</td>
                      <td><span class="badge green">Dentro</span></td>
                      <td><button class="btn small" onclick="openDrawer('costDrawer')">Detalhar</button></td>
                    </tr>
                    <tr>
                      <td>Portal do Cliente</td>
                      <td>0 mensagens</td>
                      <td>2.000</td>
                      <td>R$ 0 demo</td>
                      <td><span class="badge purple">Pendente</span></td>
                      <td><button class="btn small" onclick="openModal('approvalModal')">Aprovar</button></td>
                    </tr>
                    <tr>
                      <td>Alertas internos</td>
                      <td>2.100 mensagens</td>
                      <td>2.000</td>
                      <td>R$ 118 demo</td>
                      <td><span class="badge red">Excedido</span></td>
                      <td><button class="btn small" onclick="openDrawer('costDrawer')">Revisar</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="tab-content" id="tab-estados">
              <div class="state-grid">
                <div class="state-card">
                  <h4>Carregando / skeleton</h4>
                  <p>Usado ao consultar status do provedor, limites e logs recentes.</p>
                  <button class="btn small" style="margin-top:10px" onclick="showLoadingState()">Visualizar skeleton</button>
                </div>
                <div class="state-card">
                  <h4>Integração pendente</h4>
                  <p>Webhook salvo, mas número ainda não foi verificado no provedor.</p>
                  <button class="btn small" style="margin-top:10px" onclick="showState('integrationPending')">Abrir estado</button>
                </div>
                <div class="state-card">
                  <h4>Dry-run</h4>
                  <p>Simula envio, classificação, vínculo e custo sem disparar mensagem real.</p>
                  <button class="btn small" style="margin-top:10px" onclick="openDrawer('dryRunDrawer')">Simular</button>
                </div>
                <div class="state-card">
                  <h4>Aguardando aprovação</h4>
                  <p>Bloqueia ações sensíveis até dupla aprovação administrativa.</p>
                  <button class="btn small" style="margin-top:10px" onclick="openModal('approvalModal')">Ver aprovação</button>
                </div>
                <div class="state-card">
                  <h4>Erro recuperável</h4>
                  <p>Mostra causa provável, última tentativa, retry seguro e trilha técnica.</p>
                  <button class="btn small" style="margin-top:10px" onclick="showState('error')">Abrir erro</button>
                </div>
                <div class="state-card">
                  <h4>Sem permissão</h4>
                  <p>Explica a política, perfil exigido e permite solicitar acesso com justificativa.</p>
                  <button class="btn small" style="margin-top:10px" onclick="openDrawer('noPermissionDrawer')">Ver bloqueio</button>
                </div>
              </div>
            </div>
          </section>

          <section class="panel" id="dynamicStatePanel">
            <div class="panel-title">
              <div>
                <h3>Teste, simulação e auditoria rápida</h3>
                <small>As ações principais abrem estados visuais, não apenas avisos soltos.</small>
              </div>
              <button class="btn small" onclick="openDrawer('logsDrawer')">Logs</button>
            </div>
            <div class="tab-content active" style="display:block">
              <div class="dryrun-box">
                <h3>Último dry-run executado</h3>
                <div class="timeline">
                  <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Entrada simulada</strong><span>Mensagem fictícia recebida de Atlas Equipamentos Ltda. pelo canal Atendimento empresarial.</span></div></div>
                  <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Vínculo localizado</strong><span>Pessoa jurídica demo vinculada ao CRM e ao Contrato Demo de prestação continuada.</span></div></div>
                  <div class="timeline-item"><span class="timeline-dot"></span><div><strong>IA gerou rascunho bloqueado</strong><span>Classificação: solicitação comercial. Envio externo depende de revisão humana.</span></div></div>
                  <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Auditoria preservada</strong><span>Log WPP-DRY-20260622-1436 · fonte: sandbox · custo estimado: R$ 0,00 demo.</span></div></div>
                </div>
              </div>
            </div>
          </section>
        </section>

        <aside class="right-stack">
          <section class="panel">
            <div class="panel-title">
              <div>
                <h3>Preview do canal</h3>
                <small>Fonte, vínculo, status e auditoria</small>
              </div>
              <button class="btn small" onclick="openDrawer('editChannelDrawer')">Editar</button>
            </div>
            <div class="preview">
              <div class="preview-title">
                <div>
                  <h3 id="previewName">Atendimento empresarial</h3>
                  <span class="badge green" id="previewStatus">Operacional</span>
                </div>
              </div>
              <div class="kv"><span>Número</span><span class="mono">+55 11 90000-0101 demo</span></div>
              <div class="kv"><span>Responsável</span><span id="previewOwner">Maria Demo Oliveira</span></div>
              <div class="kv"><span>Escopo</span><span id="previewScope">CRM, clientes e contratos</span></div>
              <div class="kv"><span>Fonte</span><span>Meta Business Cloud API · ambiente demo</span></div>
              <div class="kv"><span>Permissão</span><span>Envio externo com vínculo e confirmação</span></div>
              <div class="kv"><span>Última auditoria</span><span id="previewAudit">Webhook 842ms · log WPP-8842</span></div>
              <div class="kv"><span>Retenção</span><span>180 dias + hash demonstrativo</span></div>
              <div class="divider"></div>
              <div class="actions-cell">
                <button class="btn small blue" onclick="openDrawer('testDrawer')">Testar</button>
                <button class="btn small" onclick="openDrawer('logsDrawer')">Ver logs</button>
                <button class="btn small red" onclick="openModal('disableModal')">Revogar</button>
              </div>
            </div>
          </section>

          <section class="panel">
            <div class="panel-title">
              <div>
                <h3>Logs e auditoria</h3>
                <small>Últimos eventos relevantes</small>
              </div>
              <button class="btn small" onclick="openDrawer('exportDrawer')">Exportar</button>
            </div>
            <div class="audit-list">
              <div class="audit-item">
                <strong>22/06/2026 14:36 · Teste de webhook</strong>
                <span>Usuário: Maria Demo · fonte: provedor demo · resultado: HTTP 200 · log WPP-8842.</span>
              </div>
              <div class="audit-item">
                <strong>22/06/2026 13:18 · Tentativa de envio externo</strong>
                <span>Bloqueado por ausência de vínculo com pessoa ou contrato. Revisão humana exigida.</span>
              </div>
              <div class="audit-item">
                <strong>21/06/2026 17:45 · Canal criado</strong>
                <span>Portal do Cliente criado em modo pendente. Aprovação DPO/compliance aguardando aceite.</span>
              </div>
            </div>
          </section>

          <section class="panel pad">
            <div class="ai-box">
              <h3>IA contextual auditável</h3>
              <p>A IA detectou risco moderado: segredo próximo do vencimento, canal interno acima do limite e um envio externo sem vínculo. Recomendação: rotacionar segredo em sandbox, revisar custo de alertas e manter bloqueio de envio sem cadastro.</p>
              <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn small" onclick="openDrawer('aiDrawer')">Abrir análise</button>
                <button class="btn small" onclick="openDrawer('dryRunDrawer')">Simular correção</button>
              </div>
            </div>
          </section>
        </aside>
      </section>
    </main>
  </div>

  <div class="mobile-bottom">
    <button class="active" onclick="setTab('config')">Config</button>
    <button onclick="setTab('canais')">Canais</button>
    <button onclick="openDrawer('testDrawer')">Teste</button>
    <button onclick="openDrawer('logsDrawer')">Logs</button>
  </div>

  <div class="drawer" id="testDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Teste de integração WhatsApp</h2>
          <p>Valida webhook, segredo, escopo, vínculo e auditoria sem enviar mensagem real.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="form-grid">
          <div class="field">
            <label>Canal</label>
            <select><option>Atendimento empresarial</option><option>Sandbox jurídico</option><option>Alertas internos</option></select>
          </div>
          <div class="field">
            <label>Tipo de teste</label>
            <select><option>Recebimento de webhook</option><option>Validação de token</option><option>Envio simulado bloqueado</option></select>
          </div>
          <div class="field full">
            <label>Payload fictício</label>
            <textarea>Mensagem demo de Atlas Equipamentos Ltda. solicitando retorno sobre Contrato Demo. Sem envio externo.</textarea>
          </div>
        </div>
        <button class="btn primary" onclick="runTest()">Executar teste</button>
        <div id="testResult" class="callout hidden">
          Teste executado. Fonte: sandbox WhatsApp demo. Vínculo: Atlas Equipamentos Ltda. Status: aprovado. Auditoria: WPP-TEST-20260622-1441. Latência: 836ms.
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="openDrawer('logsDrawer')">Ver logs técnicos</button>
        <button class="btn primary" onclick="openModal('saveModal')">Salvar teste aprovado</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="dryRunDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Simulação dry-run</h2>
          <p>Mostra o que aconteceria antes de publicar configuração ou enviar mensagem.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="dryrun-box">
          <h3>Cenário simulado</h3>
          <div class="field">
            <label>Alteração proposta</label>
            <select><option>Rotacionar segredo principal</option><option>Aumentar limite de alertas internos</option><option>Ativar Portal do Cliente</option></select>
          </div>
          <div class="field" style="margin-top:10px">
            <label>Mensagem de teste</label>
            <textarea>Olá, mensagem demonstrativa para validação de vínculo e regra de aprovação. Nenhum cliente real será acionado.</textarea>
          </div>
        </div>
        <button class="btn primary" onclick="runDryRun()">Executar dry-run</button>
        <div id="dryRunResult" class="state-card hidden">
          <h4>Dry-run concluído</h4>
          <p>Resultado: alteração segura em sandbox. Impacto: 4 canais dependentes, 2 automações pausadas por 3 minutos, custo adicional estimado R$ 0,00 demo. Aprovação exigida: Administrador master + DPO/compliance.</p>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="openDrawer('exportDrawer')">Exportar evidência</button>
        <button class="btn primary" onclick="openModal('approvalModal')">Enviar para aprovação</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="logsDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Logs e trilha de auditoria</h2>
          <p>Eventos técnicos e administrativos da integração WhatsApp.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="filterbar">
          <input placeholder="Filtrar log, usuário, canal...">
          <select><option>Últimas 24h</option><option>7 dias</option><option>30 dias</option></select>
        </div>
        <div class="audit-item"><strong>WPP-8842 · Webhook validado</strong><span>22/06/2026 14:36 · Maria Demo Oliveira · HTTP 200 · IP demonstrativo 192.0.2.10.</span></div>
        <div class="audit-item"><strong>WPP-8817 · Dry-run sandbox</strong><span>22/06/2026 11:08 · João Exemplo Santos · sem envio externo · vínculo Contrato Demo.</span></div>
        <div class="audit-item"><strong>WPP-8788 · Aprovação pendente</strong><span>21/06/2026 17:45 · Portal do Cliente · DPO/compliance precisa confirmar política de retenção.</span></div>
        <div class="audit-item"><strong>WPP-8761 · Erro recuperável</strong><span>21/06/2026 09:12 · limite mensal excedido · retry automático bloqueado para evitar custo.</span></div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="openDrawer('exportDrawer')">Exportar auditoria</button>
        <button class="btn primary" onclick="closeAll()">Concluir revisão</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="newChannelDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Adicionar canal WhatsApp</h2>
          <p>Crie um canal com responsável, escopo, segredo, limite e política de retenção.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="form-grid">
          <div class="field">
            <label>Nome do canal</label>
            <input value="Triagem societária demo">
          </div>
          <div class="field">
            <label>Número fictício</label>
            <input value="+55 11 90000-0505 demo">
          </div>
          <div class="field">
            <label>Responsável</label>
            <select><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option><option>DPO Demo</option></select>
          </div>
          <div class="field">
            <label>Escopo</label>
            <select><option>CRM e contratos</option><option>Portal do Cliente</option><option>Somente sandbox</option></select>
          </div>
          <div class="field full">
            <label>Justificativa administrativa</label>
            <textarea>Canal demonstrativo para separar atendimentos empresariais e societários, com envio externo bloqueado até homologação.</textarea>
          </div>
        </div>
        <div class="callout pending">Integração pendente: após adicionar, o canal nasce em sandbox e precisa de teste + aprovação humana antes de uso externo.</div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="openDrawer('dryRunDrawer')">Simular antes</button>
        <button class="btn primary" onclick="openModal('approvalModal')">Adicionar com aprovação</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="editChannelDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Editar canal selecionado</h2>
          <p>Alterações de escopo, responsável e limites ficam registradas e podem exigir aprovação.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="form-grid">
          <div class="field">
            <label>Canal</label>
            <input id="editChannelName" value="Atendimento empresarial">
          </div>
          <div class="field">
            <label>Status</label>
            <select><option>Operacional</option><option>Sandbox</option><option>Aguardando aprovação</option><option>Bloqueado</option></select>
          </div>
          <div class="field">
            <label>Responsável</label>
            <select><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option><option>DPO Demo</option></select>
          </div>
          <div class="field">
            <label>Limite mensal</label>
            <input value="8.000 mensagens">
          </div>
          <div class="field full">
            <label>Nota de auditoria</label>
            <textarea>Ajuste demonstrativo com motivo obrigatório. Alteração sensível exige confirmação humana.</textarea>
          </div>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="openDrawer('logsDrawer')">Ver histórico</button>
        <button class="btn primary" onclick="openModal('saveModal')">Salvar edição</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="permissionDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Editar matriz de permissões</h2>
          <p>Configure acesso por perfil, escopo e ação sensível.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="callout warn">Alterar permissão de envio externo pode liberar contato com clientes. Exige justificativa e auditoria.</div>
        <label class="switch"><span class="toggle on" onclick="this.classList.toggle('on')"></span> Administrador pode enviar externo com confirmação</label>
        <label class="switch"><span class="toggle on" onclick="this.classList.toggle('on')"></span> Sócio gestor pode usar IA em rascunho revisável</label>
        <label class="switch"><span class="toggle" onclick="this.classList.toggle('on')"></span> Operação jurídica pode exportar auditoria</label>
        <label class="switch"><span class="toggle" onclick="this.classList.toggle('on')"></span> DPO pode visualizar conteúdo integral de conversas</label>
        <div class="field">
          <label>Justificativa</label>
          <textarea>Revisão demonstrativa de permissões após implantação do canal Portal do Cliente.</textarea>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="openDrawer('dryRunDrawer')">Simular impacto</button>
        <button class="btn primary" onclick="openModal('approvalModal')">Enviar para aprovação</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="noPermissionDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Sem permissão para esta ação</h2>
          <p>O perfil atual não pode executar alteração sensível sem aprovação.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="callout error">Ação bloqueada: exportar auditoria integral, revelar segredo ou revogar canal exige perfil Administrador master e dupla aprovação.</div>
        <div class="kv"><span>Perfil atual</span><span>Operação jurídica demo</span></div>
        <div class="kv"><span>Perfil exigido</span><span>Administrador master ou DPO/compliance para auditoria</span></div>
        <div class="field">
          <label>Solicitação de acesso temporário</label>
          <textarea>Preciso acessar logs demonstrativos para revisar falha de integração no canal Alertas internos.</textarea>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="closeAll()">Cancelar</button>
        <button class="btn primary" onclick="openModal('approvalModal')">Solicitar aprovação</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="aiDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>IA contextual auditável</h2>
          <p>Análise operacional da configuração de WhatsApp, com fonte e limites de uso.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="ai-box">
          <h3>Resumo da IA</h3>
          <p>Há três pontos de atenção: token próximo ao vencimento, custo de alertas internos acima do limite e canal Portal do Cliente aguardando aprovação de retenção. A IA não altera configuração; apenas recomenda e gera evidência revisável.</p>
        </div>
        <div class="audit-item"><strong>Fonte analisada</strong><span>Configurações locais, logs WPP-8842/WPP-8761 e matriz de permissões demonstrativa.</span></div>
        <div class="audit-item"><strong>Recomendação</strong><span>Executar dry-run de rotação, aumentar limite somente após validação de custo e manter envio externo bloqueado sem vínculo.</span></div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="openDrawer('dryRunDrawer')">Simular recomendação</button>
        <button class="btn primary" onclick="openModal('saveModal')">Registrar análise</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="exportDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Exportar auditoria</h2>
          <p>Gere evidência demonstrativa com filtros, fonte e hash interno.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="form-grid">
          <div class="field">
            <label>Período</label>
            <select><option>Últimos 7 dias</option><option>Últimos 30 dias</option><option>Período personalizado</option></select>
          </div>
          <div class="field">
            <label>Escopo</label>
            <select><option>Todos os canais</option><option>Apenas canal selecionado</option><option>Apenas ações sensíveis</option></select>
          </div>
          <div class="field full">
            <label>Finalidade</label>
            <textarea>Auditoria interna demonstrativa de configurações do WhatsApp LegalOS.</textarea>
          </div>
        </div>
        <div class="callout warn">Exportação integral exige confirmação humana e fica registrada em log administrativo.</div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="closeAll()">Cancelar</button>
        <button class="btn primary" onclick="openModal('exportConfirmModal')">Confirmar exportação</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="costDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Detalhe de custo e limite</h2>
          <p>Uso mensal demonstrativo por canal, centro de custo e automação.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="stat"><label>Projeção mensal</label><strong>R$ 428 demo</strong><span>73% do limite contratado</span></div>
        <div class="audit-item"><strong>Alertas internos excedidos</strong><span>2.100 mensagens para limite de 2.000. Retry automático suspenso para evitar custo não aprovado.</span></div>
        <div class="audit-item"><strong>CRM empresarial</strong><span>Uso estável. Recomenda-se manter limite atual e revisar templates inativos.</span></div>
      </div>
      <div class="drawer-foot">
        <button class="btn" onclick="openDrawer('dryRunDrawer')">Simular novo limite</button>
        <button class="btn primary" onclick="openModal('approvalModal')">Solicitar ajuste</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="configAuditDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Fonte da configuração</h2>
          <p>Origem, vínculo e última alteração dos campos principais.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="kv"><span>Fonte</span><span>Administração LegalOS · integração WhatsApp demo</span></div>
        <div class="kv"><span>Última edição</span><span>12/06/2026 18:22 · Maria Demo Oliveira</span></div>
        <div class="kv"><span>Vínculo</span><span>Comunicações, CRM, Portal do Cliente e Documentos Demo</span></div>
        <div class="kv"><span>Status</span><span>Operacional com monitoramento</span></div>
        <div class="kv"><span>Auditoria</span><span>CFG-WPP-20260612-1822</span></div>
      </div>
      <div class="drawer-foot">
        <button class="btn primary" onclick="closeAll()">Entendi</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="timerDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Timer global</h2>
          <p>Registro operacional demonstrativo do tempo em administração.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="stat"><label>Tempo ativo</label><strong>01:24:08</strong><span>Administração · WhatsApp</span></div>
        <button class="btn primary" onclick="closeAll()">Registrar no histórico</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="notificationDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Notificações administrativas</h2>
          <p>Alertas do módulo Administração.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="audit-item"><strong>Segredo vence em 11 dias</strong><span>Rotação recomendada antes de ativar novos canais.</span></div>
        <div class="audit-item"><strong>Canal Portal do Cliente pendente</strong><span>Aguardando aprovação DPO/compliance.</span></div>
        <div class="audit-item"><strong>Limite de alertas excedido</strong><span>Retry automático pausado.</span></div>
      </div>
    </div>
  </div>

  <div class="drawer" id="automationDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Fila de automações</h2>
          <p>Automações relacionadas ao WhatsApp.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="drawer-body">
        <div class="audit-item"><strong>Classificação de anexos</strong><span>4 itens aguardando vínculo em Documentos Demo.</span></div>
        <div class="audit-item"><strong>Retentativa de alerta interno</strong><span>Pausada por limite de custo.</span></div>
        <div class="audit-item"><strong>Resumo de conversas para CRM</strong><span>Em revisão humana antes de gravação.</span></div>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="saveModal">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h2>Confirmar salvamento</h2>
          <p>Salvar configurações de WhatsApp altera integração externa e será auditado.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="modal-body">
        <div class="callout warn">Confirmação humana exigida: fonte Administração LegalOS, vínculo Integrações/WhatsApp, status aguardando registro de auditoria.</div>
        <div class="field">
          <label>Digite SALVAR para confirmar</label>
          <input id="saveConfirmText" placeholder="SALVAR" oninput="toggleConfirmButton('saveConfirmText','saveFinalBtn','SALVAR')">
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn" onclick="closeAll()">Cancelar</button>
        <button class="btn primary" id="saveFinalBtn" disabled onclick="confirmAction('Alterações salvas com auditoria CFG-WPP-20260622-1445.')">Salvar com auditoria</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="disableModal">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h2>Revogar ou desativar canal</h2>
          <p>Ação crítica. Pode interromper comunicações, automações e portal externo.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="modal-body">
        <div class="callout error">Impacto previsto: 3 automações pausadas, 1 canal externo bloqueado e webhook invalidado. Ação reversível apenas com novo teste.</div>
        <div class="field">
          <label>Motivo da revogação</label>
          <textarea>Revogação demonstrativa para rotação de segredo e revisão de escopo.</textarea>
        </div>
        <div class="field">
          <label>Digite REVOGAR para confirmar</label>
          <input id="disableConfirmText" placeholder="REVOGAR" oninput="toggleConfirmButton('disableConfirmText','disableFinalBtn','REVOGAR')">
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn" onclick="closeAll()">Cancelar</button>
        <button class="btn red" id="disableFinalBtn" disabled onclick="confirmAction('Canal revogado em modo demonstrativo. Log WPP-REVOKE-20260622-1448 criado.')">Revogar canal</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="rotateSecretModal">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h2>Rotacionar segredo</h2>
          <p>Rotação de token exige dry-run e dupla aprovação.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="modal-body">
        <div class="callout warn">O token atual vence em 11 dias. A rotação será aplicada primeiro no sandbox, com auditoria do resultado.</div>
        <div class="field">
          <label>Novo segredo mascarado</label>
          <input value="••••••••••••••••novo-demo-2026" readonly>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn" onclick="openDrawer('dryRunDrawer')">Executar dry-run</button>
        <button class="btn primary" onclick="openModal('approvalModal')">Enviar para aprovação</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="approvalModal">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h2>Aguardando aprovação humana</h2>
          <p>Ação sensível bloqueada até validação administrativa.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="modal-body">
        <div class="timeline">
          <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Solicitado</strong><span>22/06/2026 14:44 · João Exemplo Santos · origem Administração/WhatsApp.</span></div></div>
          <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Primeira aprovação</strong><span>Pendente · Administrador master.</span></div></div>
          <div class="timeline-item"><span class="timeline-dot"></span><div><strong>Segunda aprovação</strong><span>Pendente · DPO/compliance para retenção e envio externo.</span></div></div>
        </div>
        <div class="field">
          <label>Comentário obrigatório</label>
          <textarea>Aprovação demonstrativa para ativar canal ou alterar segredo, preservando logs e limites.</textarea>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn" onclick="closeAll()">Manter pendente</button>
        <button class="btn primary" onclick="confirmAction('Aprovação registrada. Status atualizado para aguardando segunda validação.')">Aprovar etapa</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="exportConfirmModal">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h2>Confirmar exportação de auditoria</h2>
          <p>Exportação demonstrativa com rastreabilidade de quem solicitou e finalidade.</p>
        </div>
        <button class="btn small" onclick="closeAll()">Fechar</button>
      </div>
      <div class="modal-body">
        <div class="callout warn">Arquivo demonstrativo será marcado como AUD-WPP-20260622 e vinculado ao usuário solicitante. Conteúdo real não será gerado nesta tela.</div>
        <div class="field">
          <label>Digite EXPORTAR para confirmar</label>
          <input id="exportConfirmText" placeholder="EXPORTAR" oninput="toggleConfirmButton('exportConfirmText','exportFinalBtn','EXPORTAR')">
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn" onclick="closeAll()">Cancelar</button>
        <button class="btn primary" id="exportFinalBtn" disabled onclick="confirmAction('Exportação demonstrativa registrada. Log AUD-WPP-20260622 criado.')">Exportar auditoria</button>
      </div>
    </div>
  </div>

  <script>
    const drawers = document.querySelectorAll('.drawer');
    const modals = document.querySelectorAll('.modal-backdrop');

    function closeAll(){
      drawers.forEach(d => d.classList.remove('show'));
      modals.forEach(m => m.classList.remove('show'));
      document.getElementById('sidebar').classList.remove('show');
    }

    function openDrawer(id){
      closeAll();
      const el = document.getElementById(id);
      if(el) el.classList.add('show');
    }

    function openModal(id){
      drawers.forEach(d => d.classList.remove('show'));
      modals.forEach(m => m.classList.remove('show'));
      const el = document.getElementById(id);
      if(el) el.classList.add('show');
    }

    function toggleSidebar(){
      document.getElementById('sidebar').classList.toggle('show');
    }

    function setTab(name){
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      const map = {config:0,canais:1,permissoes:2,retencao:3,estados:4};
      document.querySelectorAll('.tab')[map[name]].classList.add('active');
      document.getElementById('tab-' + name).classList.add('active');
      document.querySelectorAll('.mobile-bottom button').forEach(b => b.classList.remove('active'));
    }

    function adminSection(name){
      document.querySelectorAll('.admin-link').forEach(b => b.classList.remove('active'));
      event.currentTarget.classList.add('active');
      const panel = document.getElementById('dynamicStatePanel');
      if(name !== 'whatsapp'){
        panel.innerHTML = '<div class="panel-title"><div><h3>Área administrativa relacionada</h3><small>Pré-visualização de navegação interna</small></div></div><div class="tab-content active" style="display:block"><div class="callout">Você está na tela WhatsApp. A navegação lateral mostra outros domínios administrativos sem sair desta entrega individual.</div></div>';
      }
    }

    function selectChannel(name, owner, status, scope, audit){
      document.querySelectorAll('#channelRows tr').forEach(r => r.classList.remove('selected'));
      event.currentTarget.classList.add('selected');
      document.getElementById('previewName').textContent = name;
      document.getElementById('previewOwner').textContent = owner;
      document.getElementById('previewScope').textContent = scope;
      document.getElementById('previewAudit').textContent = audit;
      const statusEl = document.getElementById('previewStatus');
      statusEl.textContent = status;
      statusEl.className = 'badge';
      if(status.includes('Operacional')) statusEl.classList.add('green');
      else if(status.includes('Sandbox')) statusEl.classList.add('blue');
      else if(status.includes('Aguardando')) statusEl.classList.add('purple');
      else statusEl.classList.add('red');
    }

    function filterChannels(value){
      resetChannelStates(false);
      const q = value.toLowerCase();
      let visible = 0;
      document.querySelectorAll('#channelRows tr').forEach(row => {
        const ok = row.innerText.toLowerCase().includes(q);
        row.style.display = ok ? '' : 'none';
        if(ok) visible++;
      });
      if(visible === 0) showNoResults();
    }

    function globalFilter(value){
      const q = value.toLowerCase();
      if(q.includes('log')) openDrawer('logsDrawer');
      if(q.includes('ia')) openDrawer('aiDrawer');
    }

    function showEmptyState(){
      document.getElementById('channelTableWrap').classList.add('hidden');
      document.getElementById('emptyState').classList.remove('hidden');
      document.getElementById('noResultsState').classList.add('hidden');
    }

    function showNoResults(){
      document.getElementById('channelTableWrap').classList.add('hidden');
      document.getElementById('emptyState').classList.add('hidden');
      document.getElementById('noResultsState').classList.remove('hidden');
    }

    function resetChannelStates(clearInput = true){
      document.getElementById('channelTableWrap').classList.remove('hidden');
      document.getElementById('emptyState').classList.add('hidden');
      document.getElementById('noResultsState').classList.add('hidden');
      document.querySelectorAll('#channelRows tr').forEach(row => row.style.display = '');
      if(clearInput && document.getElementById('channelFilter')) document.getElementById('channelFilter').value = '';
    }

    function selectAllRows(){
      setTab('canais');
      document.querySelectorAll('#channelRows input[type="checkbox"]').forEach(c => c.checked = true);
      const panel = document.getElementById('dynamicStatePanel');
      panel.innerHTML = '<div class="panel-title"><div><h3>Ação em lote selecionada</h3><small>4 canais marcados</small></div><button class="btn small" onclick="openDrawer(\\'exportDrawer\\')">Exportar</button></div><div class="tab-content active" style="display:block"><div class="callout warn">Ação em lote preparada: exportar auditoria, simular limites ou solicitar revisão de permissões. Alterações sensíveis continuam exigindo aprovação humana.</div></div>';
    }

    function revealSecret(){
      openDrawer('noPermissionDrawer');
    }

    function runTest(){
      document.getElementById('testResult').classList.remove('hidden');
    }

    function runDryRun(){
      document.getElementById('dryRunResult').classList.remove('hidden');
    }

    function toggleConfirmButton(inputId, buttonId, expected){
      const input = document.getElementById(inputId);
      const btn = document.getElementById(buttonId);
      btn.disabled = input.value.trim().toUpperCase() !== expected;
    }

    function confirmAction(message){
      closeAll();
      const panel = document.getElementById('dynamicStatePanel');
      panel.innerHTML = '<div class="panel-title"><div><h3>Ação confirmada com auditoria</h3><small>Estado visual pós-confirmação</small></div><button class="btn small" onclick="openDrawer(\\'logsDrawer\\')">Ver logs</button></div><div class="tab-content active" style="display:block"><div class="callout">' + message + ' Fonte: Administração/WhatsApp. Responsável: usuário demo. Vínculo: integração WhatsApp.</div></div>';
    }

    function showState(type){
      const panel = document.getElementById('dynamicStatePanel');
      let html = '';
      if(type === 'pending'){
        html = '<div class="callout pending">Há 2 aprovações pendentes: ativação do canal Portal do Cliente e rotação de segredo principal. Ambas exigem justificativa e log.</div>';
      } else if(type === 'integrationPending'){
        html = '<div class="callout pending">Integração pendente: webhook cadastrado, mas o provedor demo ainda não confirmou o número. Ações externas permanecem bloqueadas.</div>';
      } else if(type === 'error'){
        html = '<div class="callout error">Erro recuperável: limite de mensagens excedido no canal Alertas internos. Retry automático pausado. Ação sugerida: revisar custo e simular novo limite.</div>';
      }
      panel.innerHTML = '<div class="panel-title"><div><h3>Estado da integração</h3><small>Visualização operacional</small></div><button class="btn small" onclick="openDrawer(\\'logsDrawer\\')">Auditoria</button></div><div class="tab-content active" style="display:block">' + html + '</div>';
    }

    function showLoadingState(){
      const panel = document.getElementById('dynamicStatePanel');
      panel.innerHTML = '<div class="panel-title"><div><h3>Carregando status do provedor</h3><small>Skeleton de consulta</small></div></div><div class="skeleton"><div class="sk w40"></div><div class="sk big"></div><div class="sk w70"></div><div class="sk big"></div></div>';
      setTimeout(() => showState('integrationPending'), 1200);
    }

    function showIntegrationPanel(){
      const panel = document.getElementById('dynamicStatePanel');
      panel.innerHTML = '<div class="panel-title"><div><h3>Status de integrações</h3><small>Conectores administrativos</small></div><button class="btn small" onclick="openDrawer(\\'testDrawer\\')">Testar WhatsApp</button></div><div class="tab-content active" style="display:block"><div class="state-grid"><div class="state-card"><h4>WhatsApp</h4><p>Operacional com segredo próximo ao vencimento.</p></div><div class="state-card"><h4>E-mail</h4><p>Operacional. Última sincronização demonstrativa às 14:22.</p></div><div class="state-card"><h4>Portal do Cliente</h4><p>Aguardando aprovação para envio externo via WhatsApp.</p></div></div></div>';
    }

    function syncStatusBadge(){
      const value = document.getElementById('integrationStatus').value;
      const callout = document.getElementById('statusCallout');
      if(value === 'Erro recuperável'){
        callout.className = 'callout error';
        callout.textContent = 'Erro recuperável: a última tentativa encontrou limite de mensagens. Revise custo, execute dry-run e reteste antes de salvar.';
      } else if(value === 'Integração pendente'){
        callout.className = 'callout pending';
        callout.textContent = 'Integração pendente: webhook configurado, mas validação do número ainda não foi concluída.';
      } else if(value === 'Sem permissão para alterar'){
        callout.className = 'callout error';
        callout.textContent = 'Sem permissão: seu perfil simulado não pode alterar provedor, segredo ou webhook. Solicite aprovação.';
      } else {
        callout.className = 'callout warn';
        callout.textContent = 'Atenção: o segredo principal vence em 11 dias. A rotação deve ser testada em sandbox antes de publicar em produção.';
      }
    }

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape') closeAll();
    });
  </script>
</body>
</html>
```
