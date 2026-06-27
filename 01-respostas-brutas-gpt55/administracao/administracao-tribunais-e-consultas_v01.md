URL: https://chatgpt.com/c/6a3978f2-a9b0-83e9-bd89-2f2250e3bc8b
TITLE: Tela tribunais e consultas
NUMBER: 154
SLUG: administracao-tribunais-e-consultas

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS - Tribunais e consultas</title>
  <style>
    :root{
      --bg:#070b12;
      --bg-2:#0b111c;
      --panel:#0f1724;
      --panel-2:#121d2e;
      --panel-3:#162235;
      --line:rgba(255,255,255,.09);
      --line-2:rgba(255,255,255,.14);
      --text:#edf4ff;
      --muted:#92a0b4;
      --soft:#cbd6e4;
      --gold:#c7a44a;
      --gold-2:#f2d37a;
      --blue:#4ca3ff;
      --blue-2:#69c3ff;
      --green:#3ddc97;
      --yellow:#f4c542;
      --red:#ff6b6b;
      --purple:#a78bfa;
      --shadow:0 24px 80px rgba(0,0,0,.36);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:280px;
      --topbar:74px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
    }

    *{box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{
      margin:0;
      min-height:100vh;
      background:
        radial-gradient(circle at 18% -10%, rgba(76,163,255,.14), transparent 30%),
        radial-gradient(circle at 80% 0%, rgba(199,164,74,.12), transparent 28%),
        linear-gradient(145deg, #060910 0%, #0b111c 45%, #090d15 100%);
      color:var(--text);
      font-family:var(--font);
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    .app{display:flex;min-height:100vh;width:100%}

    .sidebar{
      width:var(--sidebar);
      background:linear-gradient(180deg, rgba(10,17,29,.96), rgba(7,11,18,.98));
      border-right:1px solid var(--line);
      padding:18px 14px;
      position:fixed;
      inset:0 auto 0 0;
      z-index:30;
      overflow-y:auto;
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
      width:38px;height:38px;border-radius:14px;
      background:linear-gradient(135deg, var(--gold), #7c6222 55%, #233653);
      box-shadow:0 12px 34px rgba(199,164,74,.18);
      display:grid;place-items:center;
      color:#08101b;font-weight:900;letter-spacing:-.04em;
    }
    .brand-text strong{display:block;font-size:15px;letter-spacing:.02em}
    .brand-text span{display:block;color:var(--muted);font-size:12px;margin-top:2px}

    .nav-group{margin:16px 0}
    .nav-label{
      color:#74839a;
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.12em;
      padding:0 11px 7px;
    }
    .nav-item{
      display:flex;
      align-items:center;
      gap:10px;
      min-height:38px;
      padding:9px 11px;
      margin:3px 0;
      border-radius:12px;
      color:#bdc9da;
      text-decoration:none;
      border:1px solid transparent;
      font-size:13px;
    }
    .nav-item:hover{background:rgba(255,255,255,.045);border-color:var(--line)}
    .nav-item.active{
      background:linear-gradient(90deg, rgba(199,164,74,.17), rgba(76,163,255,.08));
      color:#fff;
      border-color:rgba(199,164,74,.28);
      box-shadow:inset 3px 0 0 var(--gold);
    }
    .nav-ico{
      width:22px;height:22px;border-radius:8px;
      display:grid;place-items:center;
      background:rgba(255,255,255,.06);
      color:var(--gold-2);
      font-size:12px;
      flex:0 0 auto;
    }
    .nav-item.active .nav-ico{background:rgba(199,164,74,.18)}

    .main{
      margin-left:var(--sidebar);
      width:calc(100% - var(--sidebar));
      min-height:100vh;
    }

    .topbar{
      height:var(--topbar);
      position:sticky;
      top:0;
      z-index:20;
      display:flex;
      align-items:center;
      gap:14px;
      padding:13px 22px;
      background:rgba(7,11,18,.78);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
    }

    .mobile-menu{display:none}
    .search{
      flex:1;
      display:flex;
      align-items:center;
      gap:10px;
      min-width:180px;
      background:rgba(255,255,255,.055);
      border:1px solid var(--line);
      border-radius:14px;
      padding:10px 12px;
      color:var(--muted);
    }
    .search input{
      width:100%;
      color:var(--text);
      background:transparent;
      border:0;
      outline:0;
      min-width:60px;
    }
    .search input::placeholder{color:#78869a}

    .top-actions{display:flex;align-items:center;gap:9px}
    .btn{
      border:1px solid var(--line-2);
      background:rgba(255,255,255,.06);
      color:var(--text);
      border-radius:12px;
      padding:10px 13px;
      display:inline-flex;
      align-items:center;
      gap:8px;
      min-height:38px;
      transition:.18s ease;
      white-space:nowrap;
    }
    .btn:hover{transform:translateY(-1px);background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.22)}
    .btn.primary{
      background:linear-gradient(135deg, rgba(199,164,74,.95), rgba(242,211,122,.82));
      color:#0b111c;
      border-color:rgba(242,211,122,.6);
      font-weight:800;
      box-shadow:0 14px 34px rgba(199,164,74,.18);
    }
    .btn.blue{
      background:linear-gradient(135deg, rgba(76,163,255,.95), rgba(105,195,255,.72));
      color:#07111d;
      border-color:rgba(105,195,255,.5);
      font-weight:800;
    }
    .btn.danger{border-color:rgba(255,107,107,.35);color:#ffd6d6;background:rgba(255,107,107,.08)}
    .btn.ghost{background:transparent}
    .btn.small{padding:7px 9px;min-height:32px;border-radius:10px;font-size:12px}
    .btn:disabled{opacity:.5;cursor:not-allowed;transform:none}

    .pill{
      display:inline-flex;
      align-items:center;
      gap:6px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.055);
      color:var(--soft);
      border-radius:999px;
      padding:6px 9px;
      font-size:12px;
      white-space:nowrap;
    }
    .dot{width:8px;height:8px;border-radius:999px;background:var(--muted);box-shadow:0 0 18px currentColor}
    .dot.green{background:var(--green);color:var(--green)}
    .dot.yellow{background:var(--yellow);color:var(--yellow)}
    .dot.red{background:var(--red);color:var(--red)}
    .dot.purple{background:var(--purple);color:var(--purple)}
    .dot.blue{background:var(--blue);color:var(--blue)}

    .avatar{
      width:38px;height:38px;border-radius:14px;
      background:linear-gradient(135deg,#20324e,#0f1724);
      border:1px solid var(--line-2);
      display:grid;place-items:center;
      color:var(--gold-2);
      font-weight:800;
    }

    .content{padding:24px;max-width:1680px;margin:0 auto}

    .header{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }
    .breadcrumb{
      display:flex;
      align-items:center;
      gap:8px;
      color:var(--muted);
      font-size:12px;
      margin-bottom:10px;
      flex-wrap:wrap;
    }
    .breadcrumb b{color:#d7e1ee;font-weight:600}
    h1{
      margin:0;
      font-size:29px;
      line-height:1.1;
      letter-spacing:-.035em;
    }
    .subtitle{
      max-width:980px;
      margin:9px 0 0;
      color:var(--muted);
      line-height:1.5;
      font-size:14px;
    }
    .header-badges{display:flex;gap:8px;flex-wrap:wrap;margin-top:13px}
    .header-actions{display:flex;gap:9px;align-items:center;justify-content:flex-end;flex-wrap:wrap}

    .layout{
      display:grid;
      grid-template-columns:280px minmax(0,1fr) 360px;
      gap:18px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg, rgba(18,29,46,.92), rgba(13,20,32,.92));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }
    .panel.flat{box-shadow:none;background:rgba(15,23,36,.72)}
    .panel-head{
      padding:15px 16px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
    }
    .panel-title{font-weight:800;font-size:14px;letter-spacing:-.01em}
    .panel-sub{color:var(--muted);font-size:12px;margin-top:3px}
    .panel-body{padding:16px}
    .admin-nav{position:sticky;top:calc(var(--topbar) + 18px)}
    .admin-section{
      display:flex;
      align-items:flex-start;
      gap:10px;
      padding:11px;
      border-radius:13px;
      border:1px solid transparent;
      color:var(--soft);
      margin-bottom:6px;
      cursor:pointer;
    }
    .admin-section:hover{background:rgba(255,255,255,.045);border-color:var(--line)}
    .admin-section.active{
      background:linear-gradient(90deg, rgba(76,163,255,.13), rgba(199,164,74,.08));
      border-color:rgba(76,163,255,.25);
      color:#fff;
    }
    .admin-section strong{display:block;font-size:13px}
    .admin-section span{display:block;font-size:11px;color:var(--muted);margin-top:3px;line-height:1.35}
    .admin-mini{
      width:24px;height:24px;border-radius:9px;
      background:rgba(255,255,255,.06);
      display:grid;place-items:center;
      color:var(--blue-2);
      flex:0 0 auto;
      font-size:12px;
    }

    .status-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:18px;
    }
    .metric{
      padding:15px;
      border:1px solid var(--line);
      border-radius:16px;
      background:rgba(255,255,255,.045);
      min-height:112px;
      position:relative;
      overflow:hidden;
    }
    .metric:after{
      content:"";
      position:absolute;
      right:-28px;top:-28px;
      width:80px;height:80px;border-radius:50%;
      background:rgba(76,163,255,.08);
    }
    .metric.gold:after{background:rgba(199,164,74,.12)}
    .metric.red:after{background:rgba(255,107,107,.1)}
    .metric.purple:after{background:rgba(167,139,250,.1)}
    .metric-label{color:var(--muted);font-size:12px}
    .metric-value{font-size:25px;font-weight:900;margin-top:8px;letter-spacing:-.04em}
    .metric-note{color:var(--soft);font-size:12px;margin-top:8px;line-height:1.35}

    .tabs{
      display:flex;
      gap:8px;
      border-bottom:1px solid var(--line);
      padding:0 12px;
      overflow:auto;
    }
    .tab{
      border:0;
      background:transparent;
      color:var(--muted);
      padding:14px 10px 12px;
      border-bottom:2px solid transparent;
      white-space:nowrap;
    }
    .tab.active{color:#fff;border-bottom-color:var(--gold)}
    .tab-content{display:none;padding:16px}
    .tab-content.active{display:block}

    .config-grid{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
    }
    .field{display:flex;flex-direction:column;gap:7px}
    label{font-size:12px;color:#b8c5d6;font-weight:700}
    .field input,.field select,.field textarea{
      width:100%;
      border:1px solid var(--line);
      background:rgba(4,8,14,.55);
      color:var(--text);
      border-radius:12px;
      padding:10px 11px;
      outline:0;
    }
    .field textarea{min-height:86px;resize:vertical}
    .field input:focus,.field select:focus,.field textarea:focus{border-color:rgba(76,163,255,.55);box-shadow:0 0 0 3px rgba(76,163,255,.09)}
    .hint{font-size:11px;color:var(--muted);line-height:1.35}
    .span-2{grid-column:1 / -1}

    .check-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}
    .check{
      display:flex;
      align-items:flex-start;
      gap:9px;
      padding:10px;
      border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:var(--soft);
      font-size:12px;
      line-height:1.35;
    }
    .check input{accent-color:var(--gold);margin-top:2px}

    .toolbar{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
      margin-bottom:12px;
      flex-wrap:wrap;
    }
    .filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
    .mini-input,.mini-select{
      border:1px solid var(--line);
      background:rgba(4,8,14,.55);
      color:var(--text);
      border-radius:11px;
      padding:9px 10px;
      outline:0;
      min-height:36px;
      font-size:12px;
    }

    .table-wrap{overflow:auto;border:1px solid var(--line);border-radius:16px}
    table{width:100%;border-collapse:collapse;min-width:980px}
    th,td{
      padding:12px 11px;
      border-bottom:1px solid rgba(255,255,255,.07);
      text-align:left;
      vertical-align:top;
      font-size:12px;
    }
    th{
      background:rgba(255,255,255,.045);
      color:#b9c6d8;
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
      position:sticky;
      top:0;
      z-index:1;
    }
    tbody tr{transition:.15s ease}
    tbody tr:hover{background:rgba(255,255,255,.035)}
    tbody tr.selected{background:rgba(76,163,255,.08)}
    .main-cell strong{display:block;color:#fff;font-size:13px;margin-bottom:3px}
    .main-cell span{display:block;color:var(--muted);line-height:1.35}
    .badge{
      display:inline-flex;
      align-items:center;
      gap:6px;
      border-radius:999px;
      border:1px solid var(--line);
      padding:5px 8px;
      font-size:11px;
      color:var(--soft);
      background:rgba(255,255,255,.045);
      white-space:nowrap;
    }
    .badge.green{color:#bcffdf;border-color:rgba(61,220,151,.26);background:rgba(61,220,151,.09)}
    .badge.yellow{color:#ffe7a3;border-color:rgba(244,197,66,.28);background:rgba(244,197,66,.09)}
    .badge.red{color:#ffd1d1;border-color:rgba(255,107,107,.28);background:rgba(255,107,107,.09)}
    .badge.purple{color:#e3d8ff;border-color:rgba(167,139,250,.28);background:rgba(167,139,250,.09)}
    .badge.blue{color:#cae7ff;border-color:rgba(76,163,255,.28);background:rgba(76,163,255,.09)}

    .batch-bar{
      display:none;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:12px;
      border:1px solid rgba(199,164,74,.25);
      background:rgba(199,164,74,.08);
      border-radius:14px;
      margin-bottom:12px;
    }
    .batch-bar.show{display:flex}

    .preview{position:sticky;top:calc(var(--topbar) + 18px)}
    .preview-title{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .case-card{
      border:1px solid var(--line);
      border-radius:16px;
      padding:13px;
      background:rgba(255,255,255,.035);
      margin-bottom:12px;
    }
    .case-card h3{margin:0;font-size:15px;letter-spacing:-.02em}
    .kv{display:grid;grid-template-columns:116px 1fr;gap:7px 10px;margin-top:12px;font-size:12px}
    .kv span:nth-child(odd){color:var(--muted)}
    .kv span:nth-child(even){color:var(--soft)}
    .timeline{display:flex;flex-direction:column;gap:10px;margin-top:12px}
    .event{
      border-left:2px solid rgba(76,163,255,.35);
      padding-left:10px;
      color:var(--soft);
      font-size:12px;
      line-height:1.4;
    }
    .event b{display:block;color:#fff;margin-bottom:2px}
    .event small{color:var(--muted)}

    .ai-box{
      background:linear-gradient(135deg, rgba(76,163,255,.10), rgba(167,139,250,.08));
      border:1px solid rgba(76,163,255,.22);
      border-radius:16px;
      padding:13px;
      color:#dfeeff;
      font-size:12px;
      line-height:1.45;
    }
    .ai-box strong{display:block;color:#fff;margin-bottom:5px}
    .ai-box code{
      color:var(--gold-2);
      background:rgba(0,0,0,.22);
      border-radius:7px;
      padding:2px 5px;
    }

    .state-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }
    .state-card{
      border:1px solid var(--line);
      border-radius:16px;
      padding:14px;
      background:rgba(255,255,255,.035);
      min-height:120px;
    }
    .state-card h4{margin:0 0 8px;font-size:13px}
    .state-card p{margin:0;color:var(--muted);font-size:12px;line-height:1.45}
    .skeleton-line{
      height:10px;border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.14), rgba(255,255,255,.06));
      background-size:220% 100%;
      animation:shine 1.5s infinite;
      margin:9px 0;
    }
    @keyframes shine{to{background-position:-220% 0}}
    .empty-illustration{
      height:44px;
      border-radius:14px;
      border:1px dashed rgba(255,255,255,.2);
      display:grid;place-items:center;
      color:var(--muted);
      margin-bottom:10px;
      background:rgba(255,255,255,.025);
    }

    .log-list{display:flex;flex-direction:column;gap:9px}
    .log{
      border:1px solid var(--line);
      border-radius:14px;
      padding:11px;
      background:rgba(255,255,255,.035);
      font-size:12px;
      line-height:1.4;
    }
    .log strong{display:block;color:#fff;margin-bottom:3px}
    .log span{color:var(--muted)}
    .log code{color:var(--gold-2);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}

    .drawer,.modal-backdrop{
      position:fixed;
      inset:0;
      z-index:60;
      display:none;
    }
    .drawer.show,.modal-backdrop.show{display:block}
    .drawer:before,.modal-backdrop:before{
      content:"";
      position:absolute;
      inset:0;
      background:rgba(0,0,0,.56);
      backdrop-filter:blur(6px);
    }
    .drawer-panel{
      position:absolute;
      top:0;
      right:0;
      width:min(620px,100%);
      height:100%;
      background:linear-gradient(180deg,#111b2c,#0b111c);
      border-left:1px solid var(--line-2);
      box-shadow:var(--shadow);
      display:flex;
      flex-direction:column;
    }
    .drawer-head,.modal-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:12px;
    }
    .drawer-head h2,.modal-head h2{margin:0;font-size:19px;letter-spacing:-.03em}
    .drawer-head p,.modal-head p{margin:5px 0 0;color:var(--muted);font-size:13px;line-height:1.4}
    .drawer-body{padding:18px;overflow:auto;flex:1}
    .drawer-foot,.modal-foot{
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:flex-end;
      gap:9px;
      flex-wrap:wrap;
    }

    .modal{
      position:absolute;
      left:50%;
      top:50%;
      transform:translate(-50%,-50%);
      width:min(560px,calc(100% - 28px));
      max-height:calc(100vh - 40px);
      overflow:auto;
      background:linear-gradient(180deg,#121d2e,#0b111c);
      border:1px solid var(--line-2);
      border-radius:20px;
      box-shadow:var(--shadow);
    }
    .modal-body{padding:18px}
    .confirm-box{
      border:1px solid rgba(255,107,107,.26);
      background:rgba(255,107,107,.08);
      border-radius:16px;
      padding:13px;
      color:#ffdede;
      font-size:13px;
      line-height:1.45;
      margin-bottom:12px;
    }

    .dry-run{
      border:1px solid rgba(167,139,250,.28);
      background:rgba(167,139,250,.08);
      border-radius:16px;
      padding:14px;
      margin-top:12px;
      display:none;
    }
    .dry-run.show{display:block}
    .dry-run h4{margin:0 0 8px}
    .progress{
      height:9px;
      border-radius:999px;
      background:rgba(255,255,255,.08);
      overflow:hidden;
      margin:10px 0;
    }
    .progress span{
      display:block;
      height:100%;
      width:72%;
      border-radius:999px;
      background:linear-gradient(90deg,var(--purple),var(--blue));
    }

    .permission-lock{
      border:1px solid rgba(244,197,66,.28);
      background:rgba(244,197,66,.08);
      color:#ffecc0;
      border-radius:14px;
      padding:12px;
      font-size:12px;
      line-height:1.45;
      margin-top:12px;
    }

    .hidden{display:none!important}

    @media (max-width:1280px){
      .layout{grid-template-columns:240px minmax(0,1fr)}
      .preview{grid-column:1 / -1;position:static}
      .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    }

    @media (max-width:920px){
      .sidebar{
        transform:translateX(-100%);
        transition:.22s ease;
        width:292px;
      }
      .sidebar.show{transform:translateX(0)}
      .main{margin-left:0;width:100%}
      .mobile-menu{display:inline-flex}
      .topbar{padding:11px 14px}
      .top-actions .pill.timer,.top-actions .pill.queue,.top-actions .pill.integration{display:none}
      .content{padding:16px}
      .header{grid-template-columns:1fr}
      .header-actions{justify-content:flex-start}
      .layout{grid-template-columns:1fr}
      .admin-nav{position:static}
      .config-grid,.state-grid{grid-template-columns:1fr}
      .span-2{grid-column:auto}
    }

    @media (max-width:560px){
      .top-actions .btn.primary{padding:9px 10px;font-size:0}
      .top-actions .btn.primary span{font-size:14px}
      .top-actions .avatar{display:none}
      h1{font-size:23px}
      .status-grid{grid-template-columns:1fr}
      .panel-head{align-items:flex-start;flex-direction:column}
      .tabs{padding:0 8px}
      .tab{padding:13px 8px;font-size:12px}
      .check-grid{grid-template-columns:1fr}
      .kv{grid-template-columns:1fr}
      .drawer-panel{width:100%}
      .batch-bar{align-items:flex-start;flex-direction:column}
      .filters{width:100%}
      .mini-input,.mini-select{width:100%}
      .header-actions .btn{width:100%;justify-content:center}
      .panel-body,.tab-content{padding:13px}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-mark">L</div>
        <div class="brand-text">
          <strong>LegalOS</strong>
          <span>Central operacional jurídica</span>
        </div>
      </div>

      <nav>
        <div class="nav-group">
          <div class="nav-label">Operação</div>
          <a class="nav-item" href="#"><span class="nav-ico">⌁</span>Central de Comando</a>
          <a class="nav-item" href="#"><span class="nav-ico">◷</span>Agenda do dia</a>
          <a class="nav-item" href="#"><span class="nav-ico">●</span>Avisos</a>
          <a class="nav-item" href="#"><span class="nav-ico">▣</span>Produtividade</a>
        </div>
        <div class="nav-group">
          <div class="nav-label">Jurídico</div>
          <a class="nav-item" href="#"><span class="nav-ico">P</span>Pessoas</a>
          <a class="nav-item" href="#"><span class="nav-ico">PR</span>Processos</a>
          <a class="nav-item" href="#"><span class="nav-ico">D</span>Documentos</a>
          <a class="nav-item" href="#"><span class="nav-ico">C</span>Contratos</a>
          <a class="nav-item" href="#"><span class="nav-ico">CRM</span>CRM</a>
        </div>
        <div class="nav-group">
          <div class="nav-label">Gestão</div>
          <a class="nav-item" href="#"><span class="nav-ico">R$</span>Financeiro</a>
          <a class="nav-item" href="#"><span class="nav-ico">↗</span>Comunicações</a>
          <a class="nav-item" href="#"><span class="nav-ico">⚙</span>Automações</a>
          <a class="nav-item" href="#"><span class="nav-ico">BI</span>Relatórios</a>
          <a class="nav-item active" href="#"><span class="nav-ico">AD</span>Administração</a>
        </div>
        <div class="nav-group">
          <div class="nav-label">Experiência</div>
          <a class="nav-item" href="#"><span class="nav-ico">CL</span>Portal do Cliente</a>
          <a class="nav-item" href="#"><span class="nav-ico">IA</span>IA Jurídica Assistiva</a>
        </div>
      </nav>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="btn ghost mobile-menu" id="btnMenu">☰</button>
        <div class="search">
          <span>⌕</span>
          <input id="globalSearch" type="search" placeholder="Buscar CNJ, tribunal, cliente, adverso, publicação ou log...">
        </div>
        <div class="top-actions">
          <button class="btn primary" id="btnNovo"><span>＋</span>Novo</button>
          <span class="pill timer"><span class="dot blue"></span><span id="timer">01:12:44</span></span>
          <button class="pill queue" id="btnFila"><span class="dot purple"></span>7 automações</button>
          <button class="pill integration" id="btnStatusIntegracoes"><span class="dot green"></span>Integrações estáveis</button>
          <button class="btn small" id="btnNotificacoes">🔔 12</button>
          <button class="btn small" id="btnIA">IA</button>
          <div class="avatar">JL</div>
        </div>
      </header>

      <section class="content">
        <div class="header">
          <div>
            <div class="breadcrumb">
              <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><b>Tribunais e consultas</b>
            </div>
            <h1>Tribunais e consultas</h1>
            <p class="subtitle">
              Governança das consultas processuais, publicações, limites de robôs, certificados, permissões e trilha de auditoria por tribunal. Cada teste preserva fonte, vínculo, status, responsável e evidência de aprovação humana.
            </p>
            <div class="header-badges">
              <span class="badge green"><span class="dot green"></span>19 tribunais ativos</span>
              <span class="badge yellow"><span class="dot yellow"></span>2 integrações pendentes</span>
              <span class="badge purple"><span class="dot purple"></span>Dry-run disponível</span>
              <span class="badge blue"><span class="dot blue"></span>Auditoria imutável 180 dias</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="btn blue" id="btnSimular">Simular consulta</button>
            <button class="btn" id="btnExportar">Exportar auditoria</button>
            <button class="btn primary" id="btnSalvarTopo">Salvar configuração</button>
          </div>
        </div>

        <div class="layout">
          <aside class="panel admin-nav">
            <div class="panel-head">
              <div>
                <div class="panel-title">Administração</div>
                <div class="panel-sub">Navegação interna</div>
              </div>
            </div>
            <div class="panel-body">
              <div class="admin-section">
                <span class="admin-mini">US</span>
                <div><strong>Usuários</strong><span>acessos, convites e bloqueios</span></div>
              </div>
              <div class="admin-section">
                <span class="admin-mini">PF</span>
                <div><strong>Perfis e permissões</strong><span>matriz por módulo e escopo</span></div>
              </div>
              <div class="admin-section">
                <span class="admin-mini">IN</span>
                <div><strong>Integrações</strong><span>conectores, webhooks e custos</span></div>
              </div>
              <div class="admin-section">
                <span class="admin-mini">CD</span>
                <div><strong>Certificado digital</strong><span>segredos, validade e custódia</span></div>
              </div>
              <div class="admin-section active">
                <span class="admin-mini">TJ</span>
                <div><strong>Tribunais e consultas</strong><span>monitoramento, publicações e robôs</span></div>
              </div>
              <div class="admin-section">
                <span class="admin-mini">LG</span>
                <div><strong>Logs e auditoria</strong><span>eventos críticos e exportação</span></div>
              </div>
              <div class="admin-section">
                <span class="admin-mini">BK</span>
                <div><strong>Backup e retenção</strong><span>políticas, restauração e descarte</span></div>
              </div>

              <div class="permission-lock">
                <strong>Escopo atual:</strong> administrador técnico. Revogação de consulta externa, alteração de certificado e envio a tribunal exigem dupla confirmação.
              </div>
            </div>
          </aside>

          <section>
            <div class="status-grid">
              <div class="metric gold">
                <div class="metric-label">Consultas monitoradas</div>
                <div class="metric-value">842</div>
                <div class="metric-note">CNJs fictícios em 9 tribunais, com 93% dentro do limite diário.</div>
              </div>
              <div class="metric">
                <div class="metric-label">Último teste geral</div>
                <div class="metric-value">08:41</div>
                <div class="metric-note">TJSP, PJe e e-SAJ simulados com trilha de evidência preservada.</div>
              </div>
              <div class="metric red">
                <div class="metric-label">Riscos pendentes</div>
                <div class="metric-value">3</div>
                <div class="metric-note">1 certificado a vencer, 2 limites próximos do teto contratado.</div>
              </div>
              <div class="metric purple">
                <div class="metric-label">Custo estimado mês</div>
                <div class="metric-value">R$ 482</div>
                <div class="metric-note">Consultas, captcha assistido e fila de publicações demonstrativas.</div>
              </div>
            </div>

            <div class="panel">
              <div class="tabs">
                <button class="tab active" data-tab="configuracao">Configuração</button>
                <button class="tab" data-tab="monitoramento">Monitoramento</button>
                <button class="tab" data-tab="estados">Estados</button>
                <button class="tab" data-tab="logs">Logs e auditoria</button>
              </div>

              <div class="tab-content active" id="tab-configuracao">
                <div class="panel flat">
                  <div class="panel-head">
                    <div>
                      <div class="panel-title">Formulário de configuração de consulta</div>
                      <div class="panel-sub">Parâmetros por tribunal, segredo mascarado, escopo e aprovação</div>
                    </div>
                    <span class="badge yellow"><span class="dot yellow"></span>Integração pendente: TRF3</span>
                  </div>
                  <div class="panel-body">
                    <div class="config-grid">
                      <div class="field">
                        <label for="tribunal">Tribunal</label>
                        <select id="tribunal">
                          <option>TJSP - e-SAJ 1º grau</option>
                          <option>TRF3 - PJe</option>
                          <option>TST - Consulta pública</option>
                          <option>STJ - Integração demonstrativa</option>
                        </select>
                      </div>
                      <div class="field">
                        <label for="responsavel">Responsável técnico</label>
                        <select id="responsavel">
                          <option>Maria Demo Oliveira</option>
                          <option>João Exemplo Santos</option>
                          <option>Equipe Administração</option>
                        </select>
                      </div>
                      <div class="field">
                        <label for="escopo">Escopo de consulta</label>
                        <select id="escopo">
                          <option>Processos ativos do escritório</option>
                          <option>Carteira empresarial estratégica</option>
                          <option>Somente processos com prazo aberto</option>
                          <option>Publicações vinculadas a responsáveis</option>
                        </select>
                      </div>
                      <div class="field">
                        <label for="limite">Limite diário</label>
                        <input id="limite" value="350 consultas/dia">
                        <div class="hint">Ao ultrapassar 85%, o sistema exige revisão manual antes de continuar.</div>
                      </div>
                      <div class="field">
                        <label for="segredo">Segredo / certificado mascarado</label>
                        <input id="segredo" value="CERT-DEMO-****-7F2A · vence em 29/07/2026">
                        <div class="hint">Segredos não são exibidos integralmente e qualquer rotação gera log crítico.</div>
                      </div>
                      <div class="field">
                        <label for="permissao">Permissão mínima</label>
                        <select id="permissao">
                          <option>Administração técnica + sócio gestor</option>
                          <option>Responsável técnico</option>
                          <option>Somente leitura auditável</option>
                        </select>
                      </div>
                      <div class="field span-2">
                        <label>Regras operacionais</label>
                        <div class="check-grid">
                          <label class="check"><input type="checkbox" checked>Monitorar último andamento, publicações e prazo vinculado.</label>
                          <label class="check"><input type="checkbox" checked>Exigir aprovação humana para ação externa em tribunal.</label>
                          <label class="check"><input type="checkbox" checked>Registrar fonte, IP, usuário, vínculo do processo e hash do evento.</label>
                          <label class="check"><input type="checkbox">Pausar consulta se houver erro recuperável por mais de 3 tentativas.</label>
                        </div>
                      </div>
                      <div class="field span-2">
                        <label for="observacoes">Observações de compliance</label>
                        <textarea id="observacoes">Configuração demonstrativa para consultas de processos empresariais. Não executar peticionamento, protocolo ou acesso autenticado sem confirmação humana registrada.</textarea>
                      </div>
                    </div>

                    <div class="dry-run" id="dryRunBox">
                      <h4>Dry-run da configuração</h4>
                      <p>Simulação local sem chamada externa real. O LegalOS validou escopo, limite, permissão, segredo mascarado e vínculo dos processos selecionados.</p>
                      <div class="progress"><span></span></div>
                      <div class="kv">
                        <span>Fonte</span><span>Ambiente demonstrativo LegalOS</span>
                        <span>Status</span><span><span class="badge purple">Dry-run concluído</span></span>
                        <span>Auditoria</span><span>LOG-DEMO-20260622-0841</span>
                        <span>Risco</span><span>Baixo, com ressalva para certificado próximo de renovação</span>
                      </div>
                    </div>

                    <div style="display:flex;gap:9px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px">
                      <button class="btn" id="btnTestar">Testar integração</button>
                      <button class="btn blue" id="btnDryRun">Executar dry-run</button>
                      <button class="btn primary" id="btnSalvarConfig">Salvar com aprovação</button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="tab-content" id="tab-monitoramento">
                <div class="toolbar">
                  <div class="filters">
                    <input class="mini-input" id="tableSearch" placeholder="Filtrar por CNJ, cliente ou tribunal">
                    <select class="mini-select" id="statusFilter">
                      <option value="todos">Todos os status</option>
                      <option value="ativo">Ativo</option>
                      <option value="pendente">Pendente</option>
                      <option value="risco">Risco</option>
                    </select>
                    <button class="btn small" id="btnFiltroSemResultado">Simular filtro sem resultado</button>
                  </div>
                  <div class="filters">
                    <button class="btn small" id="btnSelecionarLote">Selecionar lote</button>
                    <button class="btn small" id="btnVerLogs">Ver logs</button>
                  </div>
                </div>

                <div class="batch-bar" id="batchBar">
                  <div><strong>3 itens selecionados</strong><br><span class="panel-sub">Ações em lote exigem aprovação humana e registro de escopo.</span></div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button class="btn small" id="btnSimularLote">Simular lote</button>
                    <button class="btn small danger" id="btnRevogarLote">Revogar monitoramento</button>
                  </div>
                </div>

                <div class="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Processo / vínculo</th>
                        <th>Tribunal</th>
                        <th>Cliente e posição</th>
                        <th>Último andamento</th>
                        <th>Publicação / prazo</th>
                        <th>Status</th>
                        <th>Responsável</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody id="processTable">
                      <tr data-status="ativo" class="selected" data-case="0">
                        <td class="main-cell">
                          <strong>0001234-56.2026.8.26.0100</strong>
                          <span>Vara Empresarial Demonstrativa · 1ª instância · fase instrutória</span>
                        </td>
                        <td>TJSP · e-SAJ</td>
                        <td>Atlas Equipamentos Ltda.<br><span class="badge blue">Autora</span></td>
                        <td>Despacho fictício de saneamento em 19/06/2026</td>
                        <td>Publicação fictícia de 19/06/2026<br><span class="badge yellow">prazo em revisão</span></td>
                        <td><span class="badge green">Monitorando</span></td>
                        <td>Maria Demo Oliveira</td>
                        <td>
                          <button class="btn small btn-preview" data-case="0">Preview</button>
                          <button class="btn small btn-editar">Editar</button>
                        </td>
                      </tr>
                      <tr data-status="pendente" data-case="1">
                        <td class="main-cell">
                          <strong>1002345-67.2026.4.03.6100</strong>
                          <span>3ª Vara Federal Demo · 1ª instância · fase recursal interna</span>
                        </td>
                        <td>TRF3 · PJe</td>
                        <td>Grupo Horizonte S.A.<br><span class="badge purple">Ré</span></td>
                        <td>Falha recuperável no login demonstrativo</td>
                        <td>Sem publicação nova<br><span class="badge yellow">integração pendente</span></td>
                        <td><span class="badge yellow">Pendente</span></td>
                        <td>João Exemplo Santos</td>
                        <td>
                          <button class="btn small btn-preview" data-case="1">Preview</button>
                          <button class="btn small btn-editar">Editar</button>
                        </td>
                      </tr>
                      <tr data-status="risco" data-case="2">
                        <td class="main-cell">
                          <strong>5003456-78.2026.5.02.0001</strong>
                          <span>1ª Vara do Trabalho Demo · 1ª instância · execução</span>
                        </td>
                        <td>TRT2 · PJe</td>
                        <td>Atlas Equipamentos Ltda.<br><span class="badge purple">Executada</span></td>
                        <td>Atualização de conta homologada demonstrativa</td>
                        <td>Prazo fictício sensível<br><span class="badge red">risco alto</span></td>
                        <td><span class="badge red">Ação crítica</span></td>
                        <td>Equipe Administração</td>
                        <td>
                          <button class="btn small btn-preview" data-case="2">Preview</button>
                          <button class="btn small btn-editar">Editar</button>
                        </td>
                      </tr>
                      <tr data-status="ativo" data-case="3">
                        <td class="main-cell">
                          <strong>7004567-89.2026.8.26.0002</strong>
                          <span>2ª Vara Cível Demo · 2ª instância · agravo interno</span>
                        </td>
                        <td>TJSP · 2º grau</td>
                        <td>Contrato Demo Comercial<br><span class="badge blue">Interessado</span></td>
                        <td>Remessa fictícia ao gabinete em 18/06/2026</td>
                        <td>Sem prazo aberto<br><span class="badge green">sem pendência</span></td>
                        <td><span class="badge green">Monitorando</span></td>
                        <td>Maria Demo Oliveira</td>
                        <td>
                          <button class="btn small btn-preview" data-case="3">Preview</button>
                          <button class="btn small btn-editar">Editar</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div id="semResultado" class="state-card hidden" style="margin-top:12px">
                  <div class="empty-illustration">sem correspondência</div>
                  <h4>Filtro sem resultado</h4>
                  <p>Nenhum CNJ, tribunal, cliente ou adverso corresponde ao filtro aplicado. Ajuste os filtros ou restaure a visão completa.</p>
                  <button class="btn small" id="btnRestaurarFiltro" style="margin-top:10px">Restaurar filtros</button>
                </div>
              </div>

              <div class="tab-content" id="tab-estados">
                <div class="state-grid">
                  <div class="state-card">
                    <h4>Carregando / skeleton</h4>
                    <div class="skeleton-line" style="width:80%"></div>
                    <div class="skeleton-line" style="width:65%"></div>
                    <div class="skeleton-line" style="width:92%"></div>
                    <p>Usado enquanto o LegalOS reconcilia fontes de tribunal, publicação e auditoria.</p>
                  </div>
                  <div class="state-card">
                    <div class="empty-illustration">fila vazia</div>
                    <h4>Vazio</h4>
                    <p>Nenhuma consulta configurada para o escopo selecionado. O botão Adicionar abre wizard com tribunal, CNJ, responsável e limite.</p>
                  </div>
                  <div class="state-card">
                    <h4>Erro recuperável</h4>
                    <p><span class="badge red">Falha temporária</span></p>
                    <p style="margin-top:8px">O robô demonstrativo recebeu bloqueio de sessão. A retomada exige teste e registro do responsável.</p>
                    <button class="btn small" id="btnErroRecuperavel" style="margin-top:10px">Abrir plano de recuperação</button>
                  </div>
                  <div class="state-card">
                    <h4>Aguardando aprovação</h4>
                    <p><span class="badge yellow">Dupla confirmação</span></p>
                    <p style="margin-top:8px">Alteração de certificado e revogação de monitoramento externo ficam retidas até aprovação humana.</p>
                    <button class="btn small" id="btnAprovacao">Ver pendência</button>
                  </div>
                  <div class="state-card">
                    <h4>Sem permissão</h4>
                    <p><span class="badge purple">Leitura auditável</span></p>
                    <p style="margin-top:8px">Usuários sem perfil técnico podem visualizar logs, mas não testar, revogar ou salvar integrações.</p>
                    <button class="btn small" id="btnSemPermissao">Simular bloqueio</button>
                  </div>
                  <div class="state-card">
                    <h4>Integração pendente</h4>
                    <p><span class="badge yellow">TRF3 aguardando validação</span></p>
                    <p style="margin-top:8px">A credencial está cadastrada, mas o último teste não concluiu fonte, vínculo e hash de auditoria.</p>
                    <button class="btn small" id="btnIntegracaoPendente">Resolver pendência</button>
                  </div>
                </div>
              </div>

              <div class="tab-content" id="tab-logs">
                <div class="toolbar">
                  <div class="filters">
                    <select class="mini-select">
                      <option>Últimos 7 dias</option>
                      <option>Últimos 30 dias</option>
                      <option>Retenção completa</option>
                    </select>
                    <select class="mini-select">
                      <option>Todos os eventos</option>
                      <option>Ações críticas</option>
                      <option>Dry-run</option>
                      <option>Falhas recuperáveis</option>
                    </select>
                  </div>
                  <button class="btn small" id="btnExportarLogs">Exportar logs filtrados</button>
                </div>
                <div class="log-list" id="logList">
                  <div class="log">
                    <strong>Dry-run executado · TJSP e-SAJ</strong>
                    <span>22/06/2026 08:41 · usuário admin.demo.test · fonte: ambiente demonstrativo · hash <code>0xA91F-DEMO</code></span>
                  </div>
                  <div class="log">
                    <strong>Alteração de limite diário solicitada</strong>
                    <span>21/06/2026 17:22 · limite 280 → 350 · aguardando aprovação de sócio gestor · vínculo: Administração/Tribunais</span>
                  </div>
                  <div class="log">
                    <strong>Falha recuperável no TRF3</strong>
                    <span>21/06/2026 10:08 · sessão expirada · sem acesso externo real · tentativa 2/3 · responsável João Exemplo Santos</span>
                  </div>
                  <div class="log">
                    <strong>Revogação simulada bloqueada</strong>
                    <span>20/06/2026 15:11 · perfil sem permissão de ação crítica · evento preservado para auditoria</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside class="panel preview" id="previewPanel">
            <div class="panel-head">
              <div>
                <div class="panel-title">Preview operacional</div>
                <div class="panel-sub">Fonte, vínculo, status e auditoria</div>
              </div>
              <span class="badge green" id="previewStatus">ativo</span>
            </div>
            <div class="panel-body">
              <div class="case-card">
                <div class="preview-title">
                  <h3 id="previewTitle">0001234-56.2026.8.26.0100</h3>
                  <button class="btn small" id="btnAtualizarPreview">Atualizar</button>
                </div>
                <div class="kv">
                  <span>Tribunal</span><span id="previewTribunal">TJSP · e-SAJ</span>
                  <span>Vara</span><span id="previewVara">Vara Empresarial Demonstrativa</span>
                  <span>Instância</span><span id="previewInstancia">1ª instância</span>
                  <span>Cliente</span><span id="previewCliente">Atlas Equipamentos Ltda. · Autora</span>
                  <span>Adverso</span><span id="previewAdverso">João Exemplo Santos</span>
                  <span>Último teste</span><span id="previewTeste">22/06/2026 08:41</span>
                  <span>Custo</span><span id="previewCusto">R$ 0,42 por consulta demonstrativa</span>
                  <span>Permissão</span><span id="previewPermissao">Administração técnica</span>
                </div>
              </div>

              <div class="case-card">
                <h3>Últimos eventos</h3>
                <div class="timeline" id="previewTimeline">
                  <div class="event"><b>Publicação fictícia localizada</b><small>19/06/2026 · fonte demonstrativa · prazo em revisão</small></div>
                  <div class="event"><b>Andamento reconciliado</b><small>18/06/2026 · vínculo preservado com processo interno PR-DEMO-411</small></div>
                  <div class="event"><b>Auditoria registrada</b><small>LOG-DEMO-20260622-0841 · hash 0xA91F-DEMO</small></div>
                </div>
              </div>

              <div class="ai-box">
                <strong>IA contextual auditável</strong>
                Sugestão: revisar a regra de limite para o TJSP antes de ativar consultas em lote. A recomendação foi gerada sem acessar fontes externas reais e ficará vinculada ao log <code>IA-DEMO-8821</code> se aplicada.
              </div>

              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
                <button class="btn small" id="btnAbrirHistorico">Histórico</button>
                <button class="btn small" id="btnAplicarSugestao">Aplicar sugestão</button>
                <button class="btn small danger" id="btnRevogarPreview">Revogar</button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <div class="drawer" id="drawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2 id="drawerTitle">Adicionar tribunal ou consulta</h2>
          <p id="drawerSub">Wizard administrativo com fonte, escopo, permissão e auditoria obrigatória.</p>
        </div>
        <button class="btn small" id="closeDrawer">Fechar</button>
      </div>
      <div class="drawer-body" id="drawerBody"></div>
      <div class="drawer-foot">
        <button class="btn" id="drawerSecondary">Testar antes</button>
        <button class="btn primary" id="drawerPrimary">Enviar para aprovação</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="modalBackdrop">
    <div class="modal">
      <div class="modal-head">
        <div>
          <h2 id="modalTitle">Confirmação humana</h2>
          <p id="modalSub">Ação crítica exige motivo, ciência e registro de auditoria.</p>
        </div>
        <button class="btn small" id="closeModal">Fechar</button>
      </div>
      <div class="modal-body" id="modalBody"></div>
      <div class="modal-foot">
        <button class="btn" id="modalCancel">Cancelar</button>
        <button class="btn danger" id="modalConfirm">Confirmar ação crítica</button>
      </div>
    </div>
  </div>

  <script>
    const $ = (sel, root=document) => root.querySelector(sel);
    const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

    const cases = [
      {
        cnj:"0001234-56.2026.8.26.0100",
        tribunal:"TJSP · e-SAJ",
        vara:"Vara Empresarial Demonstrativa",
        instancia:"1ª instância",
        cliente:"Atlas Equipamentos Ltda. · Autora",
        adverso:"João Exemplo Santos",
        teste:"22/06/2026 08:41",
        custo:"R$ 0,42 por consulta demonstrativa",
        permissao:"Administração técnica",
        status:"ativo",
        statusClass:"green",
        timeline:[
          ["Publicação fictícia localizada","19/06/2026 · fonte demonstrativa · prazo em revisão"],
          ["Andamento reconciliado","18/06/2026 · vínculo preservado com processo interno PR-DEMO-411"],
          ["Auditoria registrada","LOG-DEMO-20260622-0841 · hash 0xA91F-DEMO"]
        ]
      },
      {
        cnj:"1002345-67.2026.4.03.6100",
        tribunal:"TRF3 · PJe",
        vara:"3ª Vara Federal Demo",
        instancia:"1ª instância",
        cliente:"Grupo Horizonte S.A. · Ré",
        adverso:"Maria Demo Oliveira",
        teste:"21/06/2026 10:08",
        custo:"R$ 0,77 por tentativa demonstrativa",
        permissao:"Responsável técnico + aprovação",
        status:"pendente",
        statusClass:"yellow",
        timeline:[
          ["Integração pendente","Sessão expirada durante teste demonstrativo"],
          ["Limite preservado","Nenhuma chamada externa real executada"],
          ["Auditoria registrada","LOG-DEMO-20260621-1008 · tentativa 2/3"]
        ]
      },
      {
        cnj:"5003456-78.2026.5.02.0001",
        tribunal:"TRT2 · PJe",
        vara:"1ª Vara do Trabalho Demo",
        instancia:"1ª instância",
        cliente:"Atlas Equipamentos Ltda. · Executada",
        adverso:"Documento Demo Trabalhista",
        teste:"22/06/2026 07:52",
        custo:"R$ 1,08 por consulta com alerta",
        permissao:"Sócio gestor obrigatório",
        status:"ação crítica",
        statusClass:"red",
        timeline:[
          ["Prazo sensível detectado","Prazo fictício exige validação humana"],
          ["Ação externa bloqueada","Nenhum protocolo ou envio automático permitido"],
          ["Auditoria reforçada","LOG-DEMO-20260622-0752 · risco alto"]
        ]
      },
      {
        cnj:"7004567-89.2026.8.26.0002",
        tribunal:"TJSP · 2º grau",
        vara:"2ª Vara Cível Demo",
        instancia:"2ª instância",
        cliente:"Contrato Demo Comercial · Interessado",
        adverso:"Grupo Horizonte S.A.",
        teste:"22/06/2026 06:12",
        custo:"R$ 0,36 por consulta demonstrativa",
        permissao:"Administração técnica",
        status:"ativo",
        statusClass:"green",
        timeline:[
          ["Remessa fictícia ao gabinete","18/06/2026 · sem prazo aberto"],
          ["Monitoramento estável","Publicações reconciliadas sem divergência"],
          ["Auditoria registrada","LOG-DEMO-20260622-0612"]
        ]
      }
    ];

    function openDrawer(title, sub, body, primary="Enviar para aprovação", secondary="Testar antes"){
      $("#drawerTitle").textContent = title;
      $("#drawerSub").textContent = sub;
      $("#drawerBody").innerHTML = body;
      $("#drawerPrimary").textContent = primary;
      $("#drawerSecondary").textContent = secondary;
      $("#drawer").classList.add("show");
    }

    function openModal(title, sub, body, confirmText="Confirmar ação crítica"){
      $("#modalTitle").textContent = title;
      $("#modalSub").textContent = sub;
      $("#modalBody").innerHTML = body;
      $("#modalConfirm").textContent = confirmText;
      $("#modalBackdrop").classList.add("show");
    }

    function closeAll(){
      $("#drawer").classList.remove("show");
      $("#modalBackdrop").classList.remove("show");
    }

    function updatePreview(index){
      const c = cases[index];
      $("#previewTitle").textContent = c.cnj;
      $("#previewTribunal").textContent = c.tribunal;
      $("#previewVara").textContent = c.vara;
      $("#previewInstancia").textContent = c.instancia;
      $("#previewCliente").textContent = c.cliente;
      $("#previewAdverso").textContent = c.adverso;
      $("#previewTeste").textContent = c.teste;
      $("#previewCusto").textContent = c.custo;
      $("#previewPermissao").textContent = c.permissao;
      $("#previewStatus").className = "badge " + c.statusClass;
      $("#previewStatus").textContent = c.status;
      $("#previewTimeline").innerHTML = c.timeline.map(e => `<div class="event"><b>${e[0]}</b><small>${e[1]}</small></div>`).join("");
      $$("#processTable tr").forEach(tr => tr.classList.remove("selected"));
      const row = $(`#processTable tr[data-case="${index}"]`);
      if(row) row.classList.add("selected");
    }

    function wizardBody(){
      return `
        <div class="config-grid">
          <div class="field">
            <label>CNJ fictício</label>
            <input value="9001234-12.2026.8.26.0000">
            <div class="hint">Use apenas processos demonstrativos nesta tela.</div>
          </div>
          <div class="field">
            <label>Tribunal e sistema</label>
            <select><option>TJSP · e-SAJ</option><option>TRF3 · PJe</option><option>TRT2 · PJe</option></select>
          </div>
          <div class="field">
            <label>Cliente / posição</label>
            <input value="Atlas Equipamentos Ltda. · Autora">
          </div>
          <div class="field">
            <label>Adverso</label>
            <input value="Grupo Horizonte S.A.">
          </div>
          <div class="field">
            <label>Responsável</label>
            <select><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option></select>
          </div>
          <div class="field">
            <label>Monitoramento</label>
            <select><option>Andamentos + publicações + prazos</option><option>Somente publicações</option><option>Somente andamentos</option></select>
          </div>
          <div class="field span-2">
            <label>Justificativa administrativa</label>
            <textarea>Inclusão demonstrativa para carteira empresarial, com rastreabilidade de fonte, vínculo, status e auditoria.</textarea>
          </div>
        </div>
        <div class="permission-lock">
          Antes de ativar, o LegalOS executará dry-run, validará permissão e registrará LOG-DEMO com hash local. A ação não realiza consulta externa real.
        </div>
      `;
    }

    function logsBody(){
      return `
        <div class="log-list">
          <div class="log"><strong>Fonte do dado</strong><span>Ambiente demonstrativo LegalOS · sem chamada externa real · vínculo PR-DEMO-411</span></div>
          <div class="log"><strong>Status de permissão</strong><span>Perfil Administração técnica autorizado para teste; revogação exige sócio gestor.</span></div>
          <div class="log"><strong>Auditoria vinculada</strong><span>LOG-DEMO-20260622-0841 · hash <code>0xA91F-DEMO</code> · retenção 180 dias</span></div>
          <div class="log"><strong>Última alteração</strong><span>Limite diário alterado de 280 para 350 consultas/dia, aguardando aprovação.</span></div>
        </div>
      `;
    }

    function confirmBody(kind){
      return `
        <div class="confirm-box">
          <strong>${kind}</strong><br>
          Esta ação altera monitoramento, custo, fonte ou disponibilidade de consulta. Confirme que revisou escopo, permissão, vínculo processual e log de auditoria.
        </div>
        <div class="field">
          <label>Motivo obrigatório</label>
          <textarea>Revisão administrativa demonstrativa, sem execução externa real.</textarea>
        </div>
        <div class="field" style="margin-top:12px">
          <label>Digite CONFIRMAR para prosseguir</label>
          <input id="confirmText" placeholder="CONFIRMAR">
        </div>
        <div class="kv">
          <span>Fonte</span><span>LegalOS ambiente demonstrativo</span>
          <span>Permissão</span><span>Dupla aprovação exigida</span>
          <span>Auditoria</span><span>LOG-DEMO será anexado ao evento</span>
        </div>
      `;
    }

    $$(".tab").forEach(btn=>{
      btn.addEventListener("click",()=>{
        $$(".tab").forEach(b=>b.classList.remove("active"));
        $$(".tab-content").forEach(c=>c.classList.remove("active"));
        btn.classList.add("active");
        $("#tab-"+btn.dataset.tab).classList.add("active");
      });
    });

    $("#btnMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("show"));
    $("#closeDrawer").addEventListener("click",closeAll);
    $("#closeModal").addEventListener("click",closeAll);
    $("#modalCancel").addEventListener("click",closeAll);

    $("#btnNovo").addEventListener("click",()=>openDrawer(
      "Adicionar tribunal ou consulta",
      "Wizard com CNJ fictício, tribunal, escopo, responsável, limite e auditoria.",
      wizardBody(),
      "Enviar para aprovação",
      "Executar dry-run"
    ));

    $("#btnSalvarTopo").addEventListener("click",()=>openModal(
      "Salvar configuração administrativa",
      "Alterações de tribunal e consulta exigem confirmação humana.",
      confirmBody("Salvar configuração de Tribunais e consultas"),
      "Salvar e registrar auditoria"
    ));

    $("#btnSalvarConfig").addEventListener("click",()=>openModal(
      "Salvar com aprovação",
      "O LegalOS registrará a alteração com fonte, vínculo, status e hash.",
      confirmBody("Salvar configuração com impacto em monitoramento"),
      "Salvar com aprovação"
    ));

    $("#btnSimular").addEventListener("click",()=>{
      $$(".tab").forEach(b=>b.classList.remove("active"));
      $$(".tab-content").forEach(c=>c.classList.remove("active"));
      $('[data-tab="configuracao"]').classList.add("active");
      $("#tab-configuracao").classList.add("active");
      $("#dryRunBox").classList.add("show");
      openDrawer(
        "Simulação de consulta processual",
        "Dry-run sem chamada externa real, com CNJ fictício e preservação de auditoria.",
        `
        <div class="ai-box"><strong>Resultado do dry-run</strong> Consulta simulada para <code>0001234-56.2026.8.26.0100</code>. Fonte, escopo e segredo mascarado validados. Nenhum acesso externo foi realizado.</div>
        <div class="kv">
          <span>Tribunal</span><span>TJSP · e-SAJ</span>
          <span>Cliente</span><span>Atlas Equipamentos Ltda.</span>
          <span>Último andamento</span><span>Despacho fictício de saneamento</span>
          <span>Publicação</span><span>Publicação fictícia de 19/06/2026</span>
          <span>Status</span><span><span class="badge purple">Dry-run aprovado</span></span>
        </div>
        `,
        "Gerar solicitação de aprovação",
        "Reexecutar teste"
      );
    });

    $("#btnTestar").addEventListener("click",()=>openDrawer(
      "Teste de integração",
      "Validação visual com fonte, vínculo, segredo mascarado e auditoria.",
      `
      <div class="state-card">
        <h4>Teste concluído com ressalva</h4>
        <p><span class="badge yellow">TRF3 pendente</span></p>
        <p style="margin-top:8px">TJSP e TRT2 responderam no ambiente demonstrativo. TRF3 exige renovação de sessão antes de ativar monitoramento.</p>
      </div>
      <div class="log-list" style="margin-top:12px">
        <div class="log"><strong>Certificado</strong><span>CERT-DEMO-****-7F2A · válido até 29/07/2026</span></div>
        <div class="log"><strong>Permissão</strong><span>Administração técnica autorizada para teste; revogação bloqueada.</span></div>
        <div class="log"><strong>Auditoria</strong><span>LOG-DEMO-TESTE-20260622-0902</span></div>
      </div>
      `,
      "Abrir pendência",
      "Repetir teste"
    ));

    $("#btnDryRun").addEventListener("click",()=>$("#dryRunBox").classList.toggle("show"));

    $("#btnExportar, #btnExportarLogs").forEach?.call ? null : null;
    $("#btnExportar").addEventListener("click",()=>openDrawer(
      "Exportar auditoria",
      "Pacote demonstrativo com logs, filtros, fonte do dado e justificativa.",
      `
      <div class="config-grid">
        <div class="field"><label>Período</label><select><option>Últimos 30 dias</option><option>Últimos 7 dias</option><option>Retenção completa</option></select></div>
        <div class="field"><label>Formato</label><select><option>CSV + relatório HTML</option><option>JSON auditável</option><option>PDF interno</option></select></div>
        <div class="field span-2"><label>Eventos</label><div class="check-grid"><label class="check"><input type="checkbox" checked>Ações críticas</label><label class="check"><input type="checkbox" checked>Dry-run</label><label class="check"><input type="checkbox" checked>Falhas recuperáveis</label><label class="check"><input type="checkbox">Consultas sem alteração</label></div></div>
      </div>
      <div class="permission-lock">A exportação será registrada como LOG-DEMO-EXPORT e vinculada ao usuário atual.</div>
      `,
      "Exportar pacote",
      "Pré-visualizar"
    ));
    $("#btnExportarLogs").addEventListener("click",()=>$("#btnExportar").click());

    $("#btnFila").addEventListener("click",()=>openDrawer(
      "Fila de automações",
      "Consultas, publicações e reconciliações pendentes.",
      `
      <div class="log-list">
        <div class="log"><strong>Consulta TJSP em lote</strong><span>241 processos · janela 09:00-10:30 · custo estimado R$ 101,22</span></div>
        <div class="log"><strong>Publicações empresariais</strong><span>47 publicações em classificação · IA auditável ligada</span></div>
        <div class="log"><strong>TRF3 pendente</strong><span>Aguardando renovação de sessão e aprovação humana</span></div>
      </div>
      `,
      "Abrir automações",
      "Pausar fila"
    ));

    $("#btnStatusIntegracoes").addEventListener("click",()=>openDrawer(
      "Status das integrações",
      "Visão técnica por conector, certificado, limite e último teste.",
      `
      <div class="state-grid">
        <div class="state-card"><h4>TJSP · e-SAJ</h4><p><span class="badge green">Estável</span></p><p style="margin-top:8px">Último teste 08:41 · 61% do limite diário.</p></div>
        <div class="state-card"><h4>TRF3 · PJe</h4><p><span class="badge yellow">Pendente</span></p><p style="margin-top:8px">Sessão expirada · exige ação humana.</p></div>
        <div class="state-card"><h4>TRT2 · PJe</h4><p><span class="badge red">Risco</span></p><p style="margin-top:8px">Prazo sensível em carteira demonstrativa.</p></div>
        <div class="state-card"><h4>Publicações</h4><p><span class="badge green">Ativo</span></p><p style="margin-top:8px">Classificação por área e responsável.</p></div>
      </div>
      `,
      "Ver logs técnicos",
      "Testar todos"
    ));

    $("#btnNotificacoes").addEventListener("click",()=>openDrawer(
      "Notificações administrativas",
      "Alertas de custo, risco, certificado e permissão.",
      `
      <div class="log-list">
        <div class="log"><strong>Certificado a vencer</strong><span>CERT-DEMO-****-7F2A · 37 dias restantes.</span></div>
        <div class="log"><strong>Limite próximo do teto</strong><span>TJSP atingiu 61%; alerta será crítico a partir de 85%.</span></div>
        <div class="log"><strong>Ação aguardando aprovação</strong><span>Revogação em lote solicitada, ainda não executada.</span></div>
      </div>
      `,
      "Marcar como revisado",
      "Abrir alertas"
    ));

    $("#btnIA").addEventListener("click",()=>openDrawer(
      "IA contextual auditável",
      "Análise administrativa sem execução externa e com log de recomendação.",
      `
      <div class="ai-box">
        <strong>Leitura operacional</strong>
        Há concentração de consultas TJSP no período da manhã e risco de custo por repetição. Recomenda-se limitar reconsulta sem alteração de andamento por 6 horas e exigir aprovação para ações em processos com prazo sensível.
      </div>
      <div class="kv">
        <span>Fonte</span><span>Logs demonstrativos e configuração local</span>
        <span>Vínculo</span><span>Administração / Tribunais e consultas</span>
        <span>Status</span><span><span class="badge blue">Sugestão não aplicada</span></span>
        <span>Auditoria</span><span>IA-DEMO-8821</span>
      </div>
      `,
      "Aplicar com confirmação",
      "Gerar resumo"
    ));

    $$(".btn-preview").forEach(btn=>btn.addEventListener("click",()=>updatePreview(btn.dataset.case)));
    $$(".btn-editar").forEach(btn=>btn.addEventListener("click",()=>openDrawer(
      "Editar monitoramento",
      "Alteração de processo monitorado com validação de escopo e permissão.",
      wizardBody(),
      "Salvar edição",
      "Testar edição"
    )));

    $("#btnSelecionarLote").addEventListener("click",()=>$("#batchBar").classList.toggle("show"));
    $("#btnSimularLote").addEventListener("click",()=>openDrawer(
      "Simulação em lote",
      "Dry-run para 3 consultas selecionadas, sem execução externa real.",
      `
      <div class="dry-run show">
        <h4>Lote validado parcialmente</h4>
        <p>2 consultas aprovadas e 1 consulta bloqueada por risco alto. Ação crítica permanecerá aguardando aprovação.</p>
        <div class="progress"><span style="width:66%"></span></div>
      </div>
      <div class="log-list" style="margin-top:12px">
        <div class="log"><strong>Aprovadas</strong><span>TJSP 1º grau · TJSP 2º grau</span></div>
        <div class="log"><strong>Bloqueada</strong><span>TRT2 execução · prazo sensível · exige sócio gestor</span></div>
      </div>
      `,
      "Enviar lote para aprovação",
      "Reexecutar dry-run"
    ));
    $("#btnRevogarLote").addEventListener("click",()=>openModal(
      "Revogar monitoramento em lote",
      "Ação sensível com impacto em tribunal, custo e prazos.",
      confirmBody("Revogação em lote de 3 monitoramentos"),
      "Revogar após aprovação"
    ));

    $("#btnFiltroSemResultado").addEventListener("click",()=>{
      $("#processTable").classList.add("hidden");
      $("#semResultado").classList.remove("hidden");
    });
    $("#btnRestaurarFiltro").addEventListener("click",()=>{
      $("#processTable").classList.remove("hidden");
      $("#semResultado").classList.add("hidden");
      $("#tableSearch").value = "";
      $("#statusFilter").value = "todos";
    });

    $("#tableSearch").addEventListener("input", e=>{
      const q = e.target.value.toLowerCase();
      let visible = 0;
      $$("#processTable tr").forEach(tr=>{
        const show = tr.textContent.toLowerCase().includes(q);
        tr.style.display = show ? "" : "none";
        if(show) visible++;
      });
      $("#semResultado").classList.toggle("hidden", visible !== 0);
    });

    $("#statusFilter").addEventListener("change", e=>{
      const val = e.target.value;
      let visible = 0;
      $$("#processTable tr").forEach(tr=>{
        const show = val === "todos" || tr.dataset.status === val;
        tr.style.display = show ? "" : "none";
        if(show) visible++;
      });
      $("#semResultado").classList.toggle("hidden", visible !== 0);
    });

    $("#btnVerLogs, #btnAbrirHistorico").forEach?.call ? null : null;
    $("#btnVerLogs").addEventListener("click",()=>openDrawer(
      "Logs do item selecionado",
      "Histórico técnico, permissões e evidências vinculadas.",
      logsBody(),
      "Exportar este histórico",
      "Copiar referência"
    ));
    $("#btnAbrirHistorico").addEventListener("click",()=>openDrawer(
      "Histórico do processo monitorado",
      "Eventos recentes do preview com fonte demonstrativa e auditoria.",
      logsBody(),
      "Exportar histórico",
      "Ver cadeia completa"
    ));

    $("#btnAtualizarPreview").addEventListener("click",()=>openDrawer(
      "Atualização do preview",
      "Reconciliação visual sem chamada externa real.",
      `
      <div class="state-card">
        <h4>Preview atualizado</h4>
        <p><span class="badge green">Sem divergência</span></p>
        <p style="margin-top:8px">A última publicação fictícia, o prazo e o vínculo interno permanecem consistentes.</p>
      </div>
      <div class="log" style="margin-top:12px"><strong>Auditoria</strong><span>LOG-DEMO-PREVIEW-20260622-0915</span></div>
      `,
      "Registrar atualização",
      "Reexecutar"
    ));

    $("#btnAplicarSugestao").addEventListener("click",()=>openModal(
      "Aplicar sugestão da IA",
      "Recomendação administrativa exige validação humana.",
      confirmBody("Aplicar limite de reconsulta sugerido pela IA"),
      "Aplicar sugestão"
    ));

    $("#btnRevogarPreview").addEventListener("click",()=>openModal(
      "Revogar monitoramento",
      "Esta ação remove o processo do monitoramento automatizado.",
      confirmBody("Revogar monitoramento do processo selecionado"),
      "Revogar monitoramento"
    ));

    $("#btnErroRecuperavel").addEventListener("click",()=>openDrawer(
      "Plano de recuperação",
      "Roteiro visual para falha temporária de integração.",
      `
      <div class="state-grid">
        <div class="state-card"><h4>1. Validar sessão</h4><p>Confirmar se o segredo mascarado permanece válido.</p></div>
        <div class="state-card"><h4>2. Reexecutar teste</h4><p>Executar dry-run antes de liberar fila automática.</p></div>
        <div class="state-card"><h4>3. Registrar decisão</h4><p>Gravar motivo e responsável técnico em log.</p></div>
        <div class="state-card"><h4>4. Retomar limite</h4><p>Voltar com janela reduzida até estabilizar.</p></div>
      </div>
      `,
      "Iniciar recuperação",
      "Apenas registrar"
    ));

    $("#btnAprovacao").addEventListener("click",()=>openDrawer(
      "Pendência de aprovação",
      "Fila de ações sensíveis aguardando decisão humana.",
      `
      <div class="log-list">
        <div class="log"><strong>Alterar limite TJSP</strong><span>350 consultas/dia · solicitante admin.demo.test · impacto de custo baixo.</span></div>
        <div class="log"><strong>Revogar lote TRT2</strong><span>3 monitoramentos · impacto em prazo sensível · exige sócio gestor.</span></div>
      </div>
      `,
      "Aprovar selecionada",
      "Solicitar ajuste"
    ));

    $("#btnSemPermissao").addEventListener("click",()=>openModal(
      "Ação bloqueada por permissão",
      "Usuário em leitura auditável não pode alterar integração.",
      `
      <div class="confirm-box" style="border-color:rgba(167,139,250,.28);background:rgba(167,139,250,.08);color:#efe8ff">
        O perfil atual visualiza fonte, vínculo e log, mas não executa teste, revogação ou salvamento.
      </div>
      <div class="kv">
        <span>Perfil</span><span>Leitura auditável</span>
        <span>Ação tentada</span><span>Revogar monitoramento</span>
        <span>Resultado</span><span><span class="badge purple">Bloqueado</span></span>
        <span>Log</span><span>LOG-DEMO-BLOCK-20260622</span>
      </div>
      `,
      "Solicitar acesso"
    ));

    $("#btnIntegracaoPendente").addEventListener("click",()=>openDrawer(
      "Resolver integração pendente",
      "Validação guiada para TRF3 demonstrativo.",
      `
      <div class="config-grid">
        <div class="field"><label>Sistema</label><input value="TRF3 · PJe demonstrativo"></div>
        <div class="field"><label>Status</label><input value="Sessão expirada · pendente"></div>
        <div class="field span-2"><label>Etapas</label><div class="check-grid"><label class="check"><input type="checkbox" checked>Confirmar certificado mascarado</label><label class="check"><input type="checkbox">Reexecutar dry-run</label><label class="check"><input type="checkbox">Registrar responsável</label><label class="check"><input type="checkbox">Retomar fila limitada</label></div></div>
      </div>
      `,
      "Resolver com log",
      "Executar dry-run"
    ));

    $("#drawerSecondary").addEventListener("click",()=>{
      const box = $("#drawerBody");
      box.insertAdjacentHTML("beforeend", `<div class="dry-run show"><h4>Teste visual anexado</h4><p>Dry-run registrado no drawer atual, com fonte demonstrativa e sem chamada externa real.</p><div class="progress"><span style="width:84%"></span></div></div>`);
    });

    $("#drawerPrimary").addEventListener("click",()=>openModal(
      "Enviar para aprovação",
      "Ação do painel atual será registrada e encaminhada para validação humana.",
      confirmBody("Encaminhamento para aprovação"),
      "Enviar para aprovação"
    ));

    $("#modalConfirm").addEventListener("click",()=>{
      const body = $("#modalBody");
      const val = $("#confirmText") ? $("#confirmText").value.trim().toUpperCase() : "";
      if($("#confirmText") && val !== "CONFIRMAR"){
        $("#confirmText").style.borderColor = "rgba(255,107,107,.75)";
        $("#confirmText").value = "";
        $("#confirmText").placeholder = "Digite CONFIRMAR para liberar";
        return;
      }
      body.innerHTML = `
        <div class="state-card">
          <h4>Ação registrada para auditoria</h4>
          <p><span class="badge green">Confirmação recebida</span></p>
          <p style="margin-top:8px">O evento foi simulado e vinculado ao log <strong>LOG-DEMO-CONFIRM-20260622</strong>. Nenhuma chamada externa real foi realizada.</p>
        </div>
      `;
      $("#modalConfirm").textContent = "Concluído";
      setTimeout(closeAll, 1200);
    });

    let seconds = 4364;
    setInterval(()=>{
      seconds++;
      const h = String(Math.floor(seconds/3600)).padStart(2,"0");
      const m = String(Math.floor((seconds%3600)/60)).padStart(2,"0");
      const s = String(seconds%60).padStart(2,"0");
      $("#timer").textContent = `${h}:${m}:${s}`;
    },1000);

    document.addEventListener("click", e=>{
      if(e.target === $("#drawer")) closeAll();
      if(e.target === $("#modalBackdrop")) closeAll();
    });
  </script>
</body>
</html>
```
