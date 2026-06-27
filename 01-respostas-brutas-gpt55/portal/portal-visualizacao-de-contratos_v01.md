URL: https://chatgpt.com/c/6a397f32-e5e8-83e9-a0de-75949284547d
TITLE: Visualização de Contratos
NUMBER: 169
SLUG: portal-visualizacao-de-contratos

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS • Portal do Cliente • Visualização de contratos</title>
  <style>
    :root{
      --bg:#07111f;
      --bg2:#0b1627;
      --panel:#101c2d;
      --panel2:#121f33;
      --panel3:#0d1828;
      --stroke:rgba(255,255,255,.09);
      --stroke2:rgba(197,160,33,.28);
      --text:#f4f7fb;
      --muted:#9aa8bd;
      --muted2:#738197;
      --gold:#c5a021;
      --gold2:#f0d77a;
      --blue:#4ea5ff;
      --blue2:#1d6fd6;
      --green:#39c981;
      --yellow:#f4bd50;
      --red:#f36c6c;
      --purple:#a78bfa;
      --shadow:0 22px 70px rgba(0,0,0,.33);
      --radius:18px;
      --radius2:12px;
      --sidebar:272px;
      --topbar:72px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%;margin:0;font-family:var(--font);background:radial-gradient(circle at 18% -8%, rgba(78,165,255,.18), transparent 32%), radial-gradient(circle at 82% 2%, rgba(197,160,33,.13), transparent 30%), linear-gradient(135deg,#06101d 0%,#0b1422 48%,#08111f 100%);color:var(--text)}
    body{overflow-x:hidden}
    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}

    .app{min-height:100vh;display:grid;grid-template-columns:var(--sidebar) 1fr}
    .sidebar{position:sticky;top:0;height:100vh;padding:18px 14px;border-right:1px solid var(--stroke);background:linear-gradient(180deg,rgba(9,18,31,.96),rgba(7,14,25,.92));backdrop-filter:blur(18px);z-index:10}
    .brand{display:flex;align-items:center;gap:12px;padding:12px 12px 18px}
    .brand-mark{width:38px;height:38px;border-radius:13px;background:linear-gradient(135deg,rgba(197,160,33,.95),rgba(78,165,255,.7));display:grid;place-items:center;box-shadow:0 12px 30px rgba(197,160,33,.15)}
    .brand-mark span{width:18px;height:18px;border:2px solid rgba(8,17,31,.92);border-radius:6px;display:block;transform:rotate(45deg)}
    .brand-title{line-height:1.05}
    .brand-title strong{display:block;font-size:15px;letter-spacing:.08em;text-transform:uppercase}
    .brand-title small{color:var(--muted);font-size:12px}
    .nav-section{margin:14px 0 8px;padding:0 12px;color:var(--muted2);font-size:11px;text-transform:uppercase;letter-spacing:.12em}
    .nav{display:flex;flex-direction:column;gap:4px}
    .nav-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:13px;color:#c3ccda;border:1px solid transparent}
    .nav-item .dot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.22)}
    .nav-item:hover{background:rgba(255,255,255,.045)}
    .nav-item.active{background:linear-gradient(90deg,rgba(197,160,33,.16),rgba(78,165,255,.09));border-color:rgba(197,160,33,.24);color:var(--text)}
    .nav-item.active .dot{background:var(--gold);box-shadow:0 0 0 4px rgba(197,160,33,.12)}
    .sidebar-card{margin:18px 8px 0;padding:14px;border:1px solid rgba(78,165,255,.14);border-radius:16px;background:rgba(78,165,255,.055)}
    .sidebar-card strong{display:block;font-size:13px}
    .sidebar-card p{margin:7px 0 12px;color:var(--muted);font-size:12px;line-height:1.45}
    .mini-progress{height:7px;background:rgba(255,255,255,.08);border-radius:999px;overflow:hidden}
    .mini-progress span{display:block;height:100%;width:64%;background:linear-gradient(90deg,var(--gold),var(--blue));border-radius:999px}

    .main{min-width:0}
    .topbar{height:var(--topbar);position:sticky;top:0;z-index:9;display:flex;align-items:center;gap:14px;padding:0 22px;border-bottom:1px solid var(--stroke);background:rgba(8,16,29,.82);backdrop-filter:blur(18px)}
    .mobile-menu{display:none}
    .search{flex:1;display:flex;align-items:center;gap:10px;min-width:180px;height:42px;padding:0 14px;border:1px solid var(--stroke);border-radius:14px;background:rgba(255,255,255,.045);color:var(--muted)}
    .search input{width:100%;background:transparent;border:0;outline:0;color:var(--text)}
    .search input::placeholder{color:var(--muted2)}
    .top-actions{display:flex;align-items:center;gap:9px}
    .pill-btn,.icon-btn{border:1px solid var(--stroke);background:rgba(255,255,255,.045);color:var(--text);border-radius:13px;height:40px;padding:0 12px;display:inline-flex;align-items:center;gap:8px}
    .pill-btn.primary{background:linear-gradient(135deg,rgba(197,160,33,.24),rgba(197,160,33,.12));border-color:rgba(197,160,33,.35)}
    .icon-btn{width:40px;justify-content:center;padding:0}
    .timer{font-variant-numeric:tabular-nums;color:#d8dfeb}
    .integration{display:flex;align-items:center;gap:7px;color:var(--muted);font-size:12px}
    .integration i{width:9px;height:9px;border-radius:50%;background:var(--green);box-shadow:0 0 0 4px rgba(57,201,129,.12)}
    .user-chip{display:flex;align-items:center;gap:9px;padding:5px 10px 5px 5px;border:1px solid var(--stroke);border-radius:999px;background:rgba(255,255,255,.045)}
    .avatar{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--blue2),var(--gold));display:grid;place-items:center;font-size:12px;font-weight:800}
    .user-chip span{font-size:13px;color:#dce4f0}

    .content{padding:22px;max-width:1560px;margin:0 auto}
    .breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:8px;color:var(--muted2);font-size:13px;margin:4px 0 14px}
    .breadcrumb b{color:var(--muted)}
    .page-head{display:grid;grid-template-columns:1fr auto;gap:18px;align-items:start;margin-bottom:18px}
    .title-block h1{margin:0 0 8px;font-size:30px;letter-spacing:-.035em}
    .title-block p{margin:0;color:var(--muted);line-height:1.55;max-width:900px}
    .badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
    .badge{display:inline-flex;align-items:center;gap:7px;padding:7px 10px;border-radius:999px;border:1px solid var(--stroke);background:rgba(255,255,255,.045);font-size:12px;color:#d9e2ef}
    .badge.gold{border-color:rgba(197,160,33,.3);background:rgba(197,160,33,.1);color:#f5df8b}
    .badge.blue{border-color:rgba(78,165,255,.28);background:rgba(78,165,255,.1);color:#b9ddff}
    .badge.green{border-color:rgba(57,201,129,.25);background:rgba(57,201,129,.09);color:#a5f2c8}
    .badge.yellow{border-color:rgba(244,189,80,.27);background:rgba(244,189,80,.09);color:#ffe0a3}
    .badge.red{border-color:rgba(243,108,108,.28);background:rgba(243,108,108,.09);color:#ffc2c2}
    .badge.purple{border-color:rgba(167,139,250,.28);background:rgba(167,139,250,.09);color:#d7ccff}
    .head-actions{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}
    .btn{border:1px solid var(--stroke);background:rgba(255,255,255,.055);color:var(--text);border-radius:13px;padding:10px 13px;display:inline-flex;align-items:center;gap:8px;min-height:42px}
    .btn:hover{background:rgba(255,255,255,.08)}
    .btn.main{background:linear-gradient(135deg,rgba(197,160,33,.28),rgba(197,160,33,.14));border-color:rgba(197,160,33,.36)}
    .btn.blue{background:linear-gradient(135deg,rgba(78,165,255,.22),rgba(78,165,255,.09));border-color:rgba(78,165,255,.32)}
    .btn.danger{border-color:rgba(243,108,108,.26);background:rgba(243,108,108,.08)}
    .btn:disabled{opacity:.45;cursor:not-allowed}

    .portal-banner{display:grid;grid-template-columns:1.1fr .9fr;gap:14px;margin-bottom:16px}
    .institutional,.security{border:1px solid var(--stroke);border-radius:var(--radius);background:linear-gradient(180deg,rgba(17,31,51,.9),rgba(12,23,39,.82));box-shadow:var(--shadow);padding:18px}
    .institutional{display:flex;justify-content:space-between;gap:16px;align-items:center}
    .client-id{display:flex;align-items:center;gap:14px}
    .client-logo{width:54px;height:54px;border-radius:18px;background:linear-gradient(135deg,rgba(197,160,33,.28),rgba(78,165,255,.16));border:1px solid rgba(197,160,33,.25);display:grid;place-items:center;font-weight:900;color:#f7e392}
    .client-id h2{font-size:17px;margin:0 0 5px}
    .client-id p{margin:0;color:var(--muted);font-size:13px;line-height:1.45}
    .masked-data{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
    .security{display:grid;gap:10px}
    .security-top{display:flex;justify-content:space-between;gap:10px}
    .security h3{font-size:14px;margin:0}
    .security p{margin:0;color:var(--muted);font-size:13px;line-height:1.45}
    .security-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
    .security-cell{padding:10px;border:1px solid var(--stroke);border-radius:13px;background:rgba(255,255,255,.035)}
    .security-cell small{display:block;color:var(--muted2);font-size:11px}
    .security-cell strong{font-size:12px}

    .layout{display:grid;grid-template-columns:minmax(0,1fr) 390px;gap:16px;align-items:start}
    .left-stack{display:grid;gap:16px;min-width:0}
    .right-stack{display:grid;gap:16px;position:sticky;top:calc(var(--topbar) + 18px)}

    .card{border:1px solid var(--stroke);border-radius:var(--radius);background:linear-gradient(180deg,rgba(16,29,48,.92),rgba(12,23,39,.86));box-shadow:var(--shadow);min-width:0}
    .card-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 16px 12px;border-bottom:1px solid rgba(255,255,255,.06)}
    .card-head h3{margin:0;font-size:15px;letter-spacing:-.01em}
    .card-head p{margin:4px 0 0;color:var(--muted);font-size:12px}
    .card-body{padding:16px}
    .summary-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
    .metric{padding:14px;border:1px solid var(--stroke);border-radius:15px;background:rgba(255,255,255,.035)}
    .metric small{display:block;color:var(--muted2);font-size:11px;text-transform:uppercase;letter-spacing:.08em}
    .metric strong{display:block;font-size:18px;margin-top:7px}
    .metric span{display:block;color:var(--muted);font-size:12px;margin-top:4px}
    .tabs{display:flex;gap:6px;flex-wrap:wrap}
    .tab{border:1px solid var(--stroke);background:rgba(255,255,255,.04);color:var(--muted);border-radius:999px;padding:8px 11px;font-size:12px}
    .tab.active{color:#fff;border-color:rgba(197,160,33,.34);background:rgba(197,160,33,.12)}
    .tab-panel{display:none}
    .tab-panel.active{display:block}

    .contract-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
    .filters{display:flex;gap:8px;flex-wrap:wrap}
    .field{height:39px;border:1px solid var(--stroke);border-radius:12px;background:rgba(255,255,255,.045);color:var(--text);padding:0 11px;outline:0;min-width:150px}
    select.field option{background:#101c2d}
    .table-wrap{overflow:auto;border:1px solid var(--stroke);border-radius:15px}
    table{width:100%;border-collapse:collapse;min-width:860px}
    th,td{padding:12px 13px;text-align:left;border-bottom:1px solid rgba(255,255,255,.06);font-size:13px;vertical-align:middle}
    th{color:var(--muted2);font-size:11px;text-transform:uppercase;letter-spacing:.08em;background:rgba(255,255,255,.025)}
    tr:hover td{background:rgba(255,255,255,.025)}
    tr.selected td{background:rgba(78,165,255,.055)}
    .contract-name{display:flex;flex-direction:column;gap:4px}
    .contract-name strong{font-size:13px}
    .contract-name small{color:var(--muted2)}
    .row-actions{display:flex;gap:7px;justify-content:flex-end}
    .tiny-btn{border:1px solid var(--stroke);border-radius:10px;background:rgba(255,255,255,.045);color:var(--text);height:32px;padding:0 9px;font-size:12px}
    .checkbox{width:16px;height:16px;accent-color:#c5a021}

    .timeline{display:grid;gap:12px}
    .timeline-item{display:grid;grid-template-columns:28px 1fr;gap:10px}
    .timeline-dot{width:28px;height:28px;border-radius:50%;border:1px solid rgba(197,160,33,.3);background:rgba(197,160,33,.12);display:grid;place-items:center;color:var(--gold);font-size:12px}
    .timeline-content{padding:12px;border:1px solid var(--stroke);border-radius:14px;background:rgba(255,255,255,.035)}
    .timeline-content strong{display:block;font-size:13px}
    .timeline-content span{display:block;color:var(--muted);font-size:12px;line-height:1.45;margin-top:4px}
    .timeline-content small{display:block;color:var(--muted2);font-size:11px;margin-top:8px}

    .preview-title{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
    .preview-title h3{margin:0;font-size:16px}
    .preview-title p{margin:5px 0 0;color:var(--muted);font-size:12px;line-height:1.45}
    .doc-preview{height:256px;margin:14px 0;border:1px solid rgba(197,160,33,.18);border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.025));position:relative;overflow:hidden;padding:18px}
    .doc-preview:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,transparent 0,transparent 23px,rgba(255,255,255,.045) 24px);opacity:.8}
    .doc-paper{position:relative;height:100%;border-radius:12px;background:rgba(7,17,31,.78);border:1px solid rgba(255,255,255,.09);padding:16px}
    .doc-paper h4{margin:0 0 12px;font-size:13px;color:#fff}
    .line{height:7px;border-radius:999px;background:rgba(255,255,255,.12);margin:10px 0}
    .line.w80{width:80%}.line.w60{width:60%}.line.w45{width:45%}.line.gold{background:rgba(197,160,33,.34)}
    .meta-list{display:grid;gap:8px}
    .meta-row{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.055);font-size:13px}
    .meta-row span{color:var(--muted)}
    .meta-row strong{text-align:right;font-weight:650}
    .action-panel{display:grid;gap:10px;margin-top:14px}
    .action-panel .btn{justify-content:center;width:100%}

    .messages{display:grid;gap:10px}
    .message{padding:12px;border:1px solid var(--stroke);border-radius:14px;background:rgba(255,255,255,.035)}
    .message-top{display:flex;justify-content:space-between;gap:8px;margin-bottom:6px}
    .message strong{font-size:13px}
    .message small{font-size:11px;color:var(--muted2)}
    .message p{margin:0;color:var(--muted);font-size:12px;line-height:1.45}

    .ai-box{border:1px solid rgba(167,139,250,.22);background:linear-gradient(180deg,rgba(167,139,250,.11),rgba(78,165,255,.045));border-radius:var(--radius);padding:15px}
    .ai-box h3{margin:0 0 8px;font-size:14px}
    .ai-box p{margin:0;color:var(--muted);font-size:12px;line-height:1.5}
    .ai-audit{margin-top:12px;display:grid;gap:7px}
    .audit-line{font-size:11px;color:var(--muted2);display:flex;justify-content:space-between;gap:8px}

    .state-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
    .state-card{border:1px solid var(--stroke);border-radius:14px;background:rgba(255,255,255,.035);padding:12px;min-height:96px}
    .state-card strong{font-size:13px}
    .state-card p{margin:7px 0 0;color:var(--muted);font-size:12px;line-height:1.4}
    .skeleton{position:relative;overflow:hidden}
    .skeleton:after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent);animation:shine 1.35s infinite}
    @keyframes shine{to{transform:translateX(100%)}}
    .empty-illustration{height:56px;border-radius:13px;border:1px dashed rgba(255,255,255,.14);display:grid;place-items:center;color:var(--muted2);margin-top:8px}

    .drawer,.modal-backdrop{position:fixed;inset:0;display:none;z-index:50}
    .drawer.open,.modal-backdrop.open{display:block}
    .drawer:before,.modal-backdrop:before{content:"";position:absolute;inset:0;background:rgba(2,8,15,.68);backdrop-filter:blur(8px)}
    .drawer-panel{position:absolute;right:0;top:0;height:100%;width:min(520px,94vw);background:linear-gradient(180deg,#111f33,#0b1627);border-left:1px solid var(--stroke);box-shadow:var(--shadow);display:flex;flex-direction:column}
    .drawer-head,.modal-head{padding:18px;border-bottom:1px solid var(--stroke);display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
    .drawer-head h2,.modal-head h2{margin:0;font-size:18px}
    .drawer-head p,.modal-head p{margin:6px 0 0;color:var(--muted);font-size:13px;line-height:1.45}
    .drawer-body{padding:18px;overflow:auto;display:grid;gap:14px}
    .close{border:1px solid var(--stroke);background:rgba(255,255,255,.045);color:var(--text);border-radius:12px;width:36px;height:36px}
    .form-grid{display:grid;gap:11px}
    .form-grid label{display:grid;gap:7px;color:var(--muted);font-size:12px}
    .form-grid input,.form-grid textarea,.form-grid select{border:1px solid var(--stroke);background:rgba(255,255,255,.045);color:var(--text);border-radius:12px;padding:11px;outline:0}
    .form-grid textarea{min-height:104px;resize:vertical}
    .confirm-box{padding:13px;border:1px solid rgba(244,189,80,.24);border-radius:14px;background:rgba(244,189,80,.08);color:#ffe0a3;font-size:12px;line-height:1.45}
    .drawer-foot{padding:16px 18px;border-top:1px solid var(--stroke);display:flex;gap:10px;justify-content:flex-end}

    .modal-card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,94vw);border:1px solid var(--stroke);border-radius:20px;background:linear-gradient(180deg,#111f33,#0b1627);box-shadow:var(--shadow);overflow:hidden}
    .modal-body{padding:18px;display:grid;gap:14px}
    .stepper{display:grid;gap:10px}
    .step{display:flex;gap:10px;padding:12px;border:1px solid var(--stroke);border-radius:14px;background:rgba(255,255,255,.035)}
    .step-num{width:24px;height:24px;border-radius:50%;background:rgba(197,160,33,.13);border:1px solid rgba(197,160,33,.27);display:grid;place-items:center;color:#f3dc83;font-size:12px;flex:0 0 auto}
    .step strong{display:block;font-size:13px}
    .step span{display:block;margin-top:4px;color:var(--muted);font-size:12px;line-height:1.4}
    .result-panel{display:none;padding:13px;border:1px solid rgba(57,201,129,.24);border-radius:14px;background:rgba(57,201,129,.08);color:#bbf8d5;font-size:12px;line-height:1.45}
    .result-panel.open{display:block}

    .bottom-nav{display:none}
    .mobile-only{display:none}

    @media (max-width:1180px){
      :root{--sidebar:84px}
      .brand-title,.nav-item span,.nav-section,.sidebar-card{display:none}
      .brand{justify-content:center;padding-left:0;padding-right:0}
      .nav-item{justify-content:center}
      .portal-banner,.layout{grid-template-columns:1fr}
      .right-stack{position:static}
      .summary-grid,.state-grid{grid-template-columns:repeat(2,1fr)}
    }

    @media (max-width:760px){
      .app{display:block}
      .sidebar{display:none}
      .topbar{height:auto;min-height:66px;padding:10px 12px;gap:8px;flex-wrap:wrap}
      .mobile-menu{display:inline-flex}
      .search{order:3;flex-basis:100%;height:40px}
      .top-actions .hide-sm,.integration,.user-chip span{display:none}
      .content{padding:14px 12px 78px}
      .page-head{grid-template-columns:1fr}
      .head-actions{justify-content:stretch}
      .head-actions .btn{flex:1;justify-content:center}
      .title-block h1{font-size:24px}
      .institutional{display:grid}
      .masked-data{justify-content:flex-start}
      .security-grid,.summary-grid,.state-grid{grid-template-columns:1fr}
      .contract-toolbar{align-items:stretch;flex-direction:column}
      .filters{display:grid;grid-template-columns:1fr 1fr}
      .field{min-width:0;width:100%}
      .card-head{align-items:flex-start;flex-direction:column}
      .doc-preview{height:220px}
      .bottom-nav{position:fixed;left:10px;right:10px;bottom:10px;z-index:20;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px;border:1px solid var(--stroke);border-radius:20px;background:rgba(9,18,31,.9);backdrop-filter:blur(18px);box-shadow:var(--shadow)}
      .bottom-nav button{border:0;background:transparent;color:var(--muted);font-size:11px;display:grid;gap:4px;place-items:center;padding:6px 2px}
      .bottom-nav button.active{color:#f4dc86}
      .mobile-only{display:inline-flex}
      table{min-width:720px}
    }

    @media (max-width:430px){
      .filters{grid-template-columns:1fr}
      .top-actions{gap:6px}
      .pill-btn{padding:0 10px}
      .icon-btn{width:38px}
      .badge{font-size:11px}
      .drawer-panel{width:100vw}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" aria-label="Menu principal">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true"><span></span></div>
        <div class="brand-title">
          <strong>LegalOS</strong>
          <small>Central jurídica premium</small>
        </div>
      </div>

      <div class="nav-section">Operação</div>
      <nav class="nav">
        <a class="nav-item" href="#"><i class="dot"></i><span>Central de Comando</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>Pessoas</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>Processos</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>Documentos</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>Contratos</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>CRM</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>Financeiro</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>Comunicações</span></a>
      </nav>

      <div class="nav-section">Controle</div>
      <nav class="nav">
        <a class="nav-item" href="#"><i class="dot"></i><span>Automações</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>Relatórios</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>Administração</span></a>
        <a class="nav-item active" href="#"><i class="dot"></i><span>Portal do Cliente</span></a>
        <a class="nav-item" href="#"><i class="dot"></i><span>IA Jurídica Assistiva</span></a>
      </nav>

      <div class="sidebar-card">
        <strong>Link externo monitorado</strong>
        <p>Permissões aplicadas: contratos, mensagens e faturas autorizadas. Dados internos ocultos.</p>
        <div class="mini-progress"><span></span></div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="icon-btn mobile-menu" type="button" onclick="openDrawer('drawerSecurity')">☰</button>
        <label class="search" aria-label="Busca global">
          <span>⌕</span>
          <input id="globalSearch" type="search" placeholder="Buscar no portal: contrato, fatura, mensagem, status">
        </label>

        <div class="top-actions">
          <button class="pill-btn primary hide-sm" type="button" onclick="openDrawer('drawerNew')">+ Novo</button>
          <button class="pill-btn hide-sm timer" type="button" id="timerBtn" onclick="toggleTimer()">00:42:18</button>
          <button class="icon-btn" type="button" onclick="openDrawer('drawerNotifications')" aria-label="Notificações">●</button>
          <button class="icon-btn" type="button" onclick="openDrawer('drawerQueue')" aria-label="Fila de automações">↻</button>
          <div class="integration"><i></i><span>Integrações ok</span></div>
          <button class="pill-btn hide-sm" type="button" onclick="openDrawer('drawerAI')">IA contextual</button>
          <div class="user-chip">
            <div class="avatar">CD</div>
            <span>Cliente Demo</span>
          </div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>/</span><b>Portal do Cliente</b><span>/</span><b>Visualização de contratos</b>
        </div>

        <div class="page-head">
          <div class="title-block">
            <h1>Visualização de contratos</h1>
            <p>Portal externo seguro para acompanhar contratos autorizados, status de negociação, cláusulas críticas, aprovações, assinatura, vigência, renovação, faturas vinculadas e mensagens sem expor dados internos do escritório.</p>
            <div class="badges">
              <span class="badge gold">Etapa principal: assinatura pendente</span>
              <span class="badge blue">Link controlado • expira em 48h</span>
              <span class="badge green">Acesso verificado</span>
              <span class="badge purple">IA auditável habilitada</span>
            </div>
          </div>
          <div class="head-actions">
            <button class="btn main" type="button" onclick="openModal('modalContinue')">Continuar etapa</button>
            <button class="btn blue" type="button" onclick="openDrawer('drawerMessage')">Enviar dúvida</button>
            <button class="btn" type="button" onclick="openDrawer('drawerSchedule')">Agendar reunião</button>
          </div>
        </div>

        <div class="portal-banner">
          <section class="institutional">
            <div class="client-id">
              <div class="client-logo">CD</div>
              <div>
                <h2>Cliente Demo Participações Ltda.</h2>
                <p>Pessoa jurídica • CNPJ demo 00.000.000/0001-00 • contato autorizado: marina.silva@cliente-demo.test</p>
              </div>
            </div>
            <div class="masked-data">
              <span class="badge">Papel: signatária</span>
              <span class="badge">Serviço: Contratos empresariais</span>
              <span class="badge">Responsável: Equipe Contratual Demo</span>
            </div>
          </section>

          <section class="security">
            <div class="security-top">
              <div>
                <h3>Aviso de segurança e confidencialidade</h3>
                <p>Este link mostra somente documentos, faturas, mensagens e ações autorizadas para o seu perfil. Comentários internos, estratégia jurídica, conflitos e notas de equipe permanecem ocultos.</p>
              </div>
              <button class="tiny-btn" type="button" onclick="openDrawer('drawerSecurity')">Ver auditoria</button>
            </div>
            <div class="security-grid">
              <div class="security-cell"><small>Autenticação</small><strong>Token + e-mail</strong></div>
              <div class="security-cell"><small>Última atualização</small><strong>22/06/2026 15:41</strong></div>
              <div class="security-cell"><small>Permissão</small><strong>Leitura + assinatura</strong></div>
            </div>
          </section>
        </div>

        <div class="layout">
          <div class="left-stack">
            <section class="card">
              <div class="card-head">
                <div>
                  <h3>Resumo do serviço</h3>
                  <p>Contexto operacional visível para cliente externo, com dados demonstrativos e vínculo auditável.</p>
                </div>
                <div class="tabs" role="tablist">
                  <button class="tab active" type="button" onclick="switchTab('service','overview',this)">Resumo</button>
                  <button class="tab" type="button" onclick="switchTab('service','parties',this)">Partes</button>
                  <button class="tab" type="button" onclick="switchTab('service','checks',this)">Checagens</button>
                </div>
              </div>
              <div class="card-body">
                <div id="service-overview" class="tab-panel active">
                  <div class="summary-grid">
                    <div class="metric">
                      <small>Status</small>
                      <strong>Em assinatura</strong>
                      <span>2 de 3 aprovações concluídas</span>
                    </div>
                    <div class="metric">
                      <small>Próxima etapa</small>
                      <strong>Assinar versão 04</strong>
                      <span>Prazo sugerido: 24/06/2026</span>
                    </div>
                    <div class="metric">
                      <small>Valor permitido</small>
                      <strong>R$ 180.000,00</strong>
                      <span>Limite comercial aprovado</span>
                    </div>
                    <div class="metric">
                      <small>Vigência</small>
                      <strong>24 meses</strong>
                      <span>Renovação automática com alerta</span>
                    </div>
                  </div>
                </div>

                <div id="service-parties" class="tab-panel">
                  <div class="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Parte</th>
                          <th>Tipo</th>
                          <th>Documento mascarado</th>
                          <th>Papel</th>
                          <th>Consentimento</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Cliente Demo Participações Ltda.</td>
                          <td>Pessoa jurídica</td>
                          <td>00.000.000/0001-00</td>
                          <td>Contratante</td>
                          <td><span class="badge green">Registrado</span></td>
                        </tr>
                        <tr>
                          <td>Fornecedor Alfa Demo S.A.</td>
                          <td>Pessoa jurídica</td>
                          <td>11.111.111/0001-11</td>
                          <td>Contratada</td>
                          <td><span class="badge yellow">Aguardando confirmação</span></td>
                        </tr>
                        <tr>
                          <td>Marina S. Demo</td>
                          <td>Pessoa física</td>
                          <td>000.000.000-00</td>
                          <td>Signatária autorizada</td>
                          <td><span class="badge green">Aceite LGPD demo</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div id="service-checks" class="tab-panel">
                  <div class="state-grid">
                    <div class="state-card">
                      <span class="badge green">Conflitos</span>
                      <p>Nenhum conflito externo exibível identificado para as partes autorizadas.</p>
                    </div>
                    <div class="state-card">
                      <span class="badge blue">Vínculos</span>
                      <p>Contrato ligado ao serviço CT-DEMO-2026-014 e à proposta PR-DEMO-2026-008.</p>
                    </div>
                    <div class="state-card">
                      <span class="badge yellow">Aprovação</span>
                      <p>Financeiro aprovou limite. Jurídico aguarda assinatura final.</p>
                    </div>
                    <div class="state-card">
                      <span class="badge purple">IA</span>
                      <p>Resumo gerado a partir da versão 04, com revisão humana registrada.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="card">
              <div class="card-head">
                <div>
                  <h3>Contratos autorizados</h3>
                  <p>Lista compacta com preview lateral, filtros, ação em lote e auditoria por documento.</p>
                </div>
                <button class="btn" type="button" onclick="bulkAction()">Ação em lote</button>
              </div>
              <div class="card-body">
                <div class="contract-toolbar">
                  <div class="filters">
                    <input id="contractFilter" class="field" type="search" placeholder="Filtrar por contrato" oninput="filterContracts()">
                    <select id="statusFilter" class="field" onchange="filterContracts()">
                      <option value="todos">Todos os status</option>
                      <option value="assinatura">Assinatura</option>
                      <option value="negociacao">Negociação</option>
                      <option value="renovacao">Renovação</option>
                    </select>
                    <select class="field" onchange="openDrawer('drawerAudit')">
                      <option>Fonte: portal seguro</option>
                      <option>Fonte: documento revisado</option>
                      <option>Fonte: assinatura</option>
                    </select>
                  </div>
                  <button class="btn blue" type="button" onclick="openDrawer('drawerUpload')">Enviar documento</button>
                </div>

                <div id="noResults" class="state-card" style="display:none;margin-bottom:12px">
                  <strong>Filtro sem resultado</strong>
                  <p>Nenhum contrato autorizado corresponde aos filtros atuais. Ajuste a busca ou solicite liberação de acesso.</p>
                </div>

                <div class="table-wrap">
                  <table aria-label="Contratos autorizados">
                    <thead>
                      <tr>
                        <th><input class="checkbox" type="checkbox" aria-label="Selecionar todos"></th>
                        <th>Contrato</th>
                        <th>Status</th>
                        <th>Objeto</th>
                        <th>Cláusulas críticas</th>
                        <th>Assinatura</th>
                        <th>Atualização</th>
                        <th style="text-align:right">Ações</th>
                      </tr>
                    </thead>
                    <tbody id="contractsBody">
                      <tr class="contract-row selected" data-name="prestacao servicos tecnologia" data-status="assinatura" onclick="selectContract(this,'Contrato de prestação de serviços de tecnologia','Versão 04 • assinatura pendente','R$ 180.000,00','24 meses','Multa, confidencialidade, SLA e rescisão')">
                        <td><input class="checkbox" type="checkbox" checked onclick="event.stopPropagation()"></td>
                        <td><div class="contract-name"><strong>Contrato de prestação de serviços de tecnologia</strong><small>CT-DEMO-2026-014 • versão 04</small></div></td>
                        <td><span class="badge gold">Em assinatura</span></td>
                        <td>Implantação e suporte de plataforma</td>
                        <td>4 alertas</td>
                        <td>2/3 concluídas</td>
                        <td>22/06/2026 15:41</td>
                        <td>
                          <div class="row-actions">
                            <button class="tiny-btn" type="button" onclick="event.stopPropagation();openModal('modalSign')">Assinar</button>
                            <button class="tiny-btn" type="button" onclick="event.stopPropagation();openDrawer('drawerDownload')">Baixar</button>
                          </div>
                        </td>
                      </tr>
                      <tr class="contract-row" data-name="nda confidencialidade" data-status="negociacao" onclick="selectContract(this,'NDA empresarial recíproco','Versão 02 • em negociação','Sem valor financeiro','36 meses','Penalidade, não aliciamento e foro')">
                        <td><input class="checkbox" type="checkbox" onclick="event.stopPropagation()"></td>
                        <td><div class="contract-name"><strong>NDA empresarial recíproco</strong><small>CT-DEMO-2026-011 • versão 02</small></div></td>
                        <td><span class="badge blue">Em negociação</span></td>
                        <td>Confidencialidade pré-projeto</td>
                        <td>3 alertas</td>
                        <td>Não iniciado</td>
                        <td>21/06/2026 18:02</td>
                        <td>
                          <div class="row-actions">
                            <button class="tiny-btn" type="button" onclick="event.stopPropagation();openDrawer('drawerMessage')">Dúvida</button>
                            <button class="tiny-btn" type="button" onclick="event.stopPropagation();openDrawer('drawerDownload')">Baixar</button>
                          </div>
                        </td>
                      </tr>
                      <tr class="contract-row" data-name="renovacao comercial" data-status="renovacao" onclick="selectContract(this,'Aditivo de renovação comercial','Minuta • aguardando aprovação','R$ 72.000,00','12 meses','Reajuste, renovação e obrigação de aviso')">
                        <td><input class="checkbox" type="checkbox" onclick="event.stopPropagation()"></td>
                        <td><div class="contract-name"><strong>Aditivo de renovação comercial</strong><small>CT-DEMO-2026-009 • minuta</small></div></td>
                        <td><span class="badge yellow">Aguardando aprovação</span></td>
                        <td>Renovação de pacote consultivo</td>
                        <td>2 alertas</td>
                        <td>Pendente</td>
                        <td>20/06/2026 11:27</td>
                        <td>
                          <div class="row-actions">
                            <button class="tiny-btn" type="button" onclick="event.stopPropagation();openModal('modalReceipt')">Confirmar</button>
                            <button class="tiny-btn" type="button" onclick="event.stopPropagation();openDrawer('drawerDownload')">Baixar</button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section class="card">
              <div class="card-head">
                <div>
                  <h3>Timeline do contrato</h3>
                  <p>Eventos externos rastreáveis, sem exposição de notas internas ou estratégia jurídica.</p>
                </div>
                <button class="btn" type="button" onclick="openDrawer('drawerAudit')">Ver trilha completa</button>
              </div>
              <div class="card-body">
                <div class="timeline">
                  <div class="timeline-item">
                    <div class="timeline-dot">1</div>
                    <div class="timeline-content">
                      <strong>Versão 04 liberada no portal</strong>
                      <span>Documento revisado e marcado como visível para signatários autorizados.</span>
                      <small>Fonte: LegalOS Documentos • 22/06/2026 15:41 • usuário interno oculto</small>
                    </div>
                  </div>
                  <div class="timeline-item">
                    <div class="timeline-dot">2</div>
                    <div class="timeline-content">
                      <strong>Aprovação comercial registrada</strong>
                      <span>Valor permitido de R$ 180.000,00 confirmado para assinatura.</span>
                      <small>Fonte: aprovação financeira demonstrativa • 22/06/2026 14:10</small>
                    </div>
                  </div>
                  <div class="timeline-item">
                    <div class="timeline-dot">3</div>
                    <div class="timeline-content">
                      <strong>Cláusulas críticas revisadas</strong>
                      <span>Multa, confidencialidade, SLA, rescisão e renovação receberam classificação de risco externa.</span>
                      <small>Fonte: revisão humana + IA auditável • 21/06/2026 17:35</small>
                    </div>
                  </div>
                  <div class="timeline-item">
                    <div class="timeline-dot">4</div>
                    <div class="timeline-content">
                      <strong>Solicitação de documento complementar</strong>
                      <span>Comprovante de representação societária solicitado à signatária autorizada.</span>
                      <small>Fonte: portal-upload-de-documentos • 20/06/2026 09:22</small>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="card">
              <div class="card-head">
                <div>
                  <h3>Estados operacionais da tela</h3>
                  <p>Simulações acessíveis para inspeção visual, validação e QA do portal externo.</p>
                </div>
                <div class="tabs">
                  <button class="tab active" type="button" onclick="showState('stateData',this)">Com dados</button>
                  <button class="tab" type="button" onclick="showState('stateLoading',this)">Carregando</button>
                  <button class="tab" type="button" onclick="showState('stateEmpty',this)">Vazio</button>
                  <button class="tab" type="button" onclick="showState('stateBlocked',this)">Sem permissão</button>
                </div>
              </div>
              <div class="card-body">
                <div id="stateData" class="state-panel">
                  <div class="state-grid">
                    <div class="state-card"><span class="badge green">Com dados</span><p>Contratos autorizados carregados com vínculo, status, fonte e ações por etapa.</p></div>
                    <div class="state-card"><span class="badge yellow">Integração pendente</span><p>Assinatura externa aguardando sincronização. Ação bloqueada até confirmação humana.</p></div>
                    <div class="state-card"><span class="badge purple">Dry-run</span><p>Simulação de assinatura exibe impactos e auditoria antes de confirmar.</p></div>
                    <div class="state-card"><span class="badge red">Erro recuperável</span><p>Falha de download pode ser retentada, com protocolo de suporte visível.</p></div>
                  </div>
                </div>
                <div id="stateLoading" class="state-panel" style="display:none">
                  <div class="state-grid">
                    <div class="state-card skeleton"><strong>Carregando contratos</strong><div class="empty-illustration">skeleton</div></div>
                    <div class="state-card skeleton"><strong>Carregando timeline</strong><div class="empty-illustration">skeleton</div></div>
                    <div class="state-card skeleton"><strong>Carregando permissões</strong><div class="empty-illustration">skeleton</div></div>
                    <div class="state-card skeleton"><strong>Carregando auditoria</strong><div class="empty-illustration">skeleton</div></div>
                  </div>
                </div>
                <div id="stateEmpty" class="state-panel" style="display:none">
                  <div class="state-card">
                    <strong>Nenhum contrato liberado para este link</strong>
                    <p>Quando houver contrato autorizado, ele aparecerá com status, vínculo ao serviço, documento mascarado, responsável e ações permitidas.</p>
                    <div class="empty-illustration">ambiente externo vazio</div>
                  </div>
                </div>
                <div id="stateBlocked" class="state-panel" style="display:none">
                  <div class="state-grid">
                    <div class="state-card"><span class="badge red">Sem permissão</span><p>Seu perfil atual não permite visualizar anexos internos ou pareceres estratégicos.</p></div>
                    <div class="state-card"><span class="badge yellow">Aguardando aprovação</span><p>Liberação de assinatura depende de validação de representação societária.</p></div>
                    <div class="state-card"><span class="badge red">Erro recuperável</span><p>Token expirado. Solicite novo link seguro sem perder a trilha de auditoria.</p></div>
                    <div class="state-card"><span class="badge blue">Integração pendente</span><p>Provedor de assinatura ainda não confirmou o envelope demonstrativo.</p></div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside class="right-stack">
            <section class="card">
              <div class="card-body">
                <div class="preview-title">
                  <div>
                    <h3 id="previewName">Contrato de prestação de serviços de tecnologia</h3>
                    <p id="previewSub">Versão 04 • assinatura pendente</p>
                  </div>
                  <span class="badge gold">Preview</span>
                </div>
                <div class="doc-preview" aria-label="Prévia visual do contrato">
                  <div class="doc-paper">
                    <h4 id="paperTitle">CT-DEMO-2026-014</h4>
                    <div class="line gold w80"></div>
                    <div class="line w80"></div>
                    <div class="line w60"></div>
                    <div class="line w80"></div>
                    <div class="line w45"></div>
                    <div class="line gold w60"></div>
                    <div class="line w80"></div>
                    <div class="line w60"></div>
                  </div>
                </div>
                <div class="meta-list">
                  <div class="meta-row"><span>Valor permitido</span><strong id="previewValue">R$ 180.000,00</strong></div>
                  <div class="meta-row"><span>Vigência</span><strong id="previewTerm">24 meses</strong></div>
                  <div class="meta-row"><span>Cláusulas críticas</span><strong id="previewClauses">Multa, confidencialidade, SLA e rescisão</strong></div>
                  <div class="meta-row"><span>Permissão</span><strong>visualizar, baixar e assinar</strong></div>
                  <div class="meta-row"><span>Fonte</span><strong>Documento revisado v04</strong></div>
                  <div class="meta-row"><span>Auditoria</span><strong>LOG-PORTAL-169-004</strong></div>
                </div>
                <div class="action-panel">
                  <button class="btn main" type="button" onclick="openModal('modalSign')">Assinar contrato</button>
                  <button class="btn" type="button" onclick="openDrawer('drawerDownload')">Baixar versão autorizada</button>
                  <button class="btn blue" type="button" onclick="openModal('modalReceipt')">Confirmar recebimento</button>
                </div>
              </div>
            </section>

            <section class="ai-box">
              <h3>IA contextual auditável</h3>
              <p>Resumo externo: contrato em fase de assinatura, com valor permitido já aprovado. Pendência principal: confirmação do último signatário e comprovante de representação. A IA não assina, não aprova e não libera documento sem confirmação humana.</p>
              <div class="ai-audit">
                <div class="audit-line"><span>Fonte</span><strong>Contrato v04 + timeline</strong></div>
                <div class="audit-line"><span>Vínculo</span><strong>CT-DEMO-2026-014</strong></div>
                <div class="audit-line"><span>Status</span><strong>Revisado por humano</strong></div>
              </div>
              <div class="action-panel">
                <button class="btn" type="button" onclick="openDrawer('drawerAI')">Ver análise externa</button>
              </div>
            </section>

            <section class="card">
              <div class="card-head">
                <div>
                  <h3>Mensagens e faturas</h3>
                  <p>Comunicação autorizada do portal.</p>
                </div>
                <button class="tiny-btn" type="button" onclick="openDrawer('drawerMessage')">Nova</button>
              </div>
              <div class="card-body">
                <div class="messages">
                  <div class="message">
                    <div class="message-top"><strong>Equipe Contratual Demo</strong><small>22/06 15:44</small></div>
                    <p>Versão 04 liberada para assinatura. Antes de assinar, confirme se os dados de representação estão corretos.</p>
                  </div>
                  <div class="message">
                    <div class="message-top"><strong>Portal Financeiro</strong><small>21/06 10:12</small></div>
                    <p>Fatura demonstrativa FAT-DEMO-2026-021 vinculada ao serviço, com acesso somente para contatos financeiros autorizados.</p>
                  </div>
                  <div class="message">
                    <div class="message-top"><strong>Cliente Demo</strong><small>20/06 09:38</small></div>
                    <p>Documento societário complementar enviado para conferência.</p>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <nav class="bottom-nav" aria-label="Navegação mobile">
    <button class="active" type="button" onclick="scrollToTop()">Contratos</button>
    <button type="button" onclick="openDrawer('drawerUpload')">Enviar</button>
    <button type="button" onclick="openDrawer('drawerMessage')">Dúvida</button>
    <button type="button" onclick="openDrawer('drawerAI')">IA</button>
  </nav>

  <div id="drawerUpload" class="drawer" role="dialog" aria-modal="true" aria-label="Enviar documento">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Enviar documento complementar</h2>
          <p>Upload seguro vinculado ao contrato selecionado, com trilha de auditoria e validação humana.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <div class="confirm-box">Documentos enviados serão visíveis apenas para a equipe autorizada. Não envie dados sensíveis fora do escopo solicitado.</div>
        <div class="form-grid">
          <label>Tipo de documento
            <select>
              <option>Comprovante de representação societária</option>
              <option>Procuração demonstrativa</option>
              <option>Documento de aprovação interna</option>
            </select>
          </label>
          <label>Arquivo demonstrativo
            <input type="file">
          </label>
          <label>Comentário para o escritório
            <textarea placeholder="Ex.: segue documento para conferência da assinatura."></textarea>
          </label>
        </div>
        <div class="meta-list">
          <div class="meta-row"><span>Vínculo</span><strong>CT-DEMO-2026-014</strong></div>
          <div class="meta-row"><span>Status inicial</span><strong>Aguardando conferência</strong></div>
          <div class="meta-row"><span>Auditoria</span><strong>Será gerada ao enviar</strong></div>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn" type="button" onclick="closeDrawers()">Cancelar</button>
        <button class="btn main" type="button" onclick="drawerResult(this,'Documento recebido para conferência humana. Protocolo: UP-DEMO-169-778.')">Enviar com auditoria</button>
      </div>
    </div>
  </div>

  <div id="drawerMessage" class="drawer" role="dialog" aria-modal="true" aria-label="Enviar dúvida">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Enviar dúvida sobre o contrato</h2>
          <p>A mensagem ficará vinculada ao contrato e aparecerá na timeline externa após registro.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <div class="form-grid">
          <label>Assunto
            <select>
              <option>Cláusula crítica</option>
              <option>Valor permitido</option>
              <option>Vigência e renovação</option>
              <option>Assinatura</option>
            </select>
          </label>
          <label>Mensagem
            <textarea placeholder="Descreva sua dúvida de forma objetiva."></textarea>
          </label>
          <label>Contato para retorno
            <input type="email" value="marina.silva@cliente-demo.test">
          </label>
        </div>
        <div class="confirm-box">A resposta pode conter orientação operacional sobre o contrato. Estratégia jurídica interna não é exibida no portal.</div>
      </div>
      <div class="drawer-foot">
        <button class="btn" type="button" onclick="closeDrawers()">Cancelar</button>
        <button class="btn main" type="button" onclick="drawerResult(this,'Dúvida enviada e vinculada ao contrato. SLA demonstrativo: 1 dia útil.')">Enviar dúvida</button>
      </div>
    </div>
  </div>

  <div id="drawerSchedule" class="drawer" role="dialog" aria-modal="true" aria-label="Agendar reunião">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Agendar reunião</h2>
          <p>Escolha um horário demonstrativo para tratar da assinatura ou das cláusulas críticas.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <div class="form-grid">
          <label>Motivo
            <select>
              <option>Revisar cláusulas críticas</option>
              <option>Alinhar assinatura</option>
              <option>Discutir renovação</option>
            </select>
          </label>
          <label>Data sugerida
            <input type="date" value="2026-06-24">
          </label>
          <label>Horário
            <select>
              <option>10:00</option>
              <option>14:30</option>
              <option>16:00</option>
            </select>
          </label>
        </div>
        <div class="meta-list">
          <div class="meta-row"><span>Participantes</span><strong>Cliente + responsável contratual</strong></div>
          <div class="meta-row"><span>Local</span><strong>Videoconferência segura</strong></div>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn" type="button" onclick="closeDrawers()">Cancelar</button>
        <button class="btn main" type="button" onclick="drawerResult(this,'Solicitação de reunião registrada. Status: aguardando confirmação humana.')">Solicitar agenda</button>
      </div>
    </div>
  </div>

  <div id="drawerDownload" class="drawer" role="dialog" aria-modal="true" aria-label="Baixar contrato">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Baixar versão autorizada</h2>
          <p>Download simulado com confirmação de versão, fonte e permissão antes da liberação.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <div class="meta-list">
          <div class="meta-row"><span>Documento</span><strong id="downloadDoc">Contrato de prestação de serviços de tecnologia</strong></div>
          <div class="meta-row"><span>Versão</span><strong>v04 autorizada</strong></div>
          <div class="meta-row"><span>Fonte</span><strong>LegalOS Documentos</strong></div>
          <div class="meta-row"><span>Permissão</span><strong>Download permitido</strong></div>
          <div class="meta-row"><span>Auditoria</span><strong>LOG-DOWN-169-221</strong></div>
        </div>
        <div class="confirm-box">Este botão não baixa arquivo real nesta demonstração. Ele registra o estado visual de liberação e auditoria.</div>
      </div>
      <div class="drawer-foot">
        <button class="btn" type="button" onclick="closeDrawers()">Cancelar</button>
        <button class="btn main" type="button" onclick="drawerResult(this,'Download simulado liberado. Registro de auditoria criado: LOG-DOWN-169-222.')">Confirmar download</button>
      </div>
    </div>
  </div>

  <div id="drawerSecurity" class="drawer" role="dialog" aria-modal="true" aria-label="Auditoria de segurança">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Segurança do link</h2>
          <p>Controle de acesso externo, expiração, permissões e eventos registrados.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <div class="state-grid" style="grid-template-columns:1fr 1fr">
          <div class="state-card"><span class="badge green">Token válido</span><p>Expira em 48h. IP e sessão demonstrativos monitorados.</p></div>
          <div class="state-card"><span class="badge blue">Escopo mínimo</span><p>Sem acesso a notas internas, pareceres ou estratégia.</p></div>
        </div>
        <div class="meta-list">
          <div class="meta-row"><span>Usuário externo</span><strong>marina.silva@cliente-demo.test</strong></div>
          <div class="meta-row"><span>Permissão</span><strong>Leitura, download, mensagem, assinatura</strong></div>
          <div class="meta-row"><span>Último acesso</span><strong>22/06/2026 15:48</strong></div>
          <div class="meta-row"><span>Documento mascarado</span><strong>000.000.000-00</strong></div>
          <div class="meta-row"><span>Consentimento</span><strong>LGPD demo aceito</strong></div>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn main" type="button" onclick="closeDrawers()">Entendi</button>
      </div>
    </div>
  </div>

  <div id="drawerAudit" class="drawer" role="dialog" aria-modal="true" aria-label="Trilha de auditoria">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Trilha de auditoria</h2>
          <p>Eventos visíveis ao cliente com fonte, vínculo e status. Identidades internas permanecem protegidas.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <div class="timeline">
          <div class="timeline-item"><div class="timeline-dot">✓</div><div class="timeline-content"><strong>Visualização registrada</strong><span>Contrato CT-DEMO-2026-014 aberto no portal.</span><small>22/06/2026 15:48 • LOG-VIEW-169-331</small></div></div>
          <div class="timeline-item"><div class="timeline-dot">✓</div><div class="timeline-content"><strong>Permissão validada</strong><span>Perfil externo possui acesso ao contrato e ações de assinatura.</span><small>22/06/2026 15:48 • LOG-PERM-169-332</small></div></div>
          <div class="timeline-item"><div class="timeline-dot">!</div><div class="timeline-content"><strong>Integração pendente</strong><span>Envelope de assinatura aguardando sincronização do provedor demonstrativo.</span><small>22/06/2026 15:49 • LOG-SIGN-169-333</small></div></div>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn main" type="button" onclick="closeDrawers()">Fechar auditoria</button>
      </div>
    </div>
  </div>

  <div id="drawerAI" class="drawer" role="dialog" aria-modal="true" aria-label="IA contextual">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>IA contextual do contrato</h2>
          <p>Análise externa, limitada e auditável. Sem substituição de revisão humana.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <div class="ai-box">
          <h3>Resumo para cliente</h3>
          <p>O contrato está pronto para assinatura, mas a etapa depende da confirmação final do signatário autorizado. As cláusulas críticas foram destacadas para transparência: multa, confidencialidade, SLA, rescisão e renovação.</p>
        </div>
        <div class="meta-list">
          <div class="meta-row"><span>Fonte usada</span><strong>Contrato v04 + timeline</strong></div>
          <div class="meta-row"><span>Vínculo</span><strong>CT-DEMO-2026-014</strong></div>
          <div class="meta-row"><span>Status</span><strong>Revisão humana registrada</strong></div>
          <div class="meta-row"><span>Permissão</span><strong>Resumo externo</strong></div>
          <div class="meta-row"><span>Limitação</span><strong>Não aprova nem assina</strong></div>
        </div>
        <div class="confirm-box">Qualquer recomendação da IA exige confirmação humana simulada antes de virar ação no portal.</div>
      </div>
      <div class="drawer-foot">
        <button class="btn" type="button" onclick="openModal('modalDryRun')">Simular próxima ação</button>
        <button class="btn main" type="button" onclick="closeDrawers()">Fechar</button>
      </div>
    </div>
  </div>

  <div id="drawerNotifications" class="drawer" role="dialog" aria-modal="true" aria-label="Notificações">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Notificações do portal</h2>
          <p>Alertas externos autorizados.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <div class="messages">
          <div class="message"><div class="message-top"><strong>Assinatura pendente</strong><small>agora</small></div><p>Contrato v04 aguarda confirmação do signatário autorizado.</p></div>
          <div class="message"><div class="message-top"><strong>Documento solicitado</strong><small>1h</small></div><p>Comprovante de representação societária ainda não foi conferido.</p></div>
          <div class="message"><div class="message-top"><strong>Fatura vinculada</strong><small>ontem</small></div><p>Fatura demonstrativa disponível para perfil financeiro autorizado.</p></div>
        </div>
      </div>
      <div class="drawer-foot"><button class="btn main" type="button" onclick="closeDrawers()">Marcar como vistas</button></div>
    </div>
  </div>

  <div id="drawerQueue" class="drawer" role="dialog" aria-modal="true" aria-label="Fila de automações">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Fila de automações</h2>
          <p>Automações visíveis no contexto externo, todas dependentes de confirmação humana.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <div class="state-grid" style="grid-template-columns:1fr">
          <div class="state-card"><span class="badge yellow">Pendente</span><p>Sincronizar envelope de assinatura com provedor demonstrativo.</p></div>
          <div class="state-card"><span class="badge purple">Dry-run</span><p>Gerar lembrete de assinatura para 24/06/2026 sem envio real.</p></div>
          <div class="state-card"><span class="badge blue">Integração</span><p>Atualizar status da fatura vinculada FAT-DEMO-2026-021.</p></div>
        </div>
      </div>
      <div class="drawer-foot"><button class="btn main" type="button" onclick="openModal('modalDryRun')">Abrir dry-run</button></div>
    </div>
  </div>

  <div id="drawerNew" class="drawer" role="dialog" aria-modal="true" aria-label="Novo item">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Novo item do portal</h2>
          <p>Atalhos externos permitidos para este perfil.</p>
        </div>
        <button class="close" type="button" onclick="closeDrawers()">×</button>
      </div>
      <div class="drawer-body">
        <button class="btn blue" type="button" onclick="openDrawer('drawerUpload')">Enviar documento</button>
        <button class="btn" type="button" onclick="openDrawer('drawerMessage')">Enviar dúvida</button>
        <button class="btn" type="button" onclick="openDrawer('drawerSchedule')">Agendar reunião</button>
      </div>
    </div>
  </div>

  <div id="modalSign" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Assinar contrato">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h2>Confirmar assinatura</h2>
          <p>Assinatura simulada com conferência de fonte, vínculo, permissão e auditoria.</p>
        </div>
        <button class="close" type="button" onclick="closeModals()">×</button>
      </div>
      <div class="modal-body">
        <div class="stepper">
          <div class="step"><div class="step-num">1</div><div><strong>Conferir documento</strong><span>Contrato v04 autorizado, vinculado ao serviço CT-DEMO-2026-014.</span></div></div>
          <div class="step"><div class="step-num">2</div><div><strong>Validar signatário</strong><span>Marina S. Demo • CPF mascarado 000.000.000-00 • papel: signatária.</span></div></div>
          <div class="step"><div class="step-num">3</div><div><strong>Registrar auditoria</strong><span>A assinatura exige confirmação humana e gera protocolo demonstrativo.</span></div></div>
        </div>
        <div id="signResult" class="result-panel">Assinatura simulada enviada para provedor externo. Status: integração pendente. Protocolo SIGN-DEMO-169-901.</div>
        <div class="drawer-foot" style="padding:0;border:0">
          <button class="btn" type="button" onclick="closeModals()">Cancelar</button>
          <button class="btn main" type="button" onclick="showResult('signResult')">Confirmar assinatura simulada</button>
        </div>
      </div>
    </div>
  </div>

  <div id="modalReceipt" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Confirmar recebimento">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h2>Confirmar recebimento</h2>
          <p>Confirme que recebeu e visualizou a versão autorizada do contrato.</p>
        </div>
        <button class="close" type="button" onclick="closeModals()">×</button>
      </div>
      <div class="modal-body">
        <div class="meta-list">
          <div class="meta-row"><span>Documento</span><strong>CT-DEMO-2026-014 v04</strong></div>
          <div class="meta-row"><span>Responsável externo</span><strong>marina.silva@cliente-demo.test</strong></div>
          <div class="meta-row"><span>Registro</span><strong>REC-DEMO-169-102</strong></div>
        </div>
        <div id="receiptResult" class="result-panel">Recebimento confirmado. A timeline foi atualizada com fonte, vínculo e status.</div>
        <div class="drawer-foot" style="padding:0;border:0">
          <button class="btn" type="button" onclick="closeModals()">Cancelar</button>
          <button class="btn main" type="button" onclick="showResult('receiptResult')">Confirmar recebimento</button>
        </div>
      </div>
    </div>
  </div>

  <div id="modalContinue" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Continuar etapa">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h2>Continuar etapa principal</h2>
          <p>Uma única ação principal por etapa: avançar para assinatura da versão autorizada.</p>
        </div>
        <button class="close" type="button" onclick="closeModals()">×</button>
      </div>
      <div class="modal-body">
        <div class="stepper">
          <div class="step"><div class="step-num">1</div><div><strong>Revisar preview</strong><span>Confira objeto, valor permitido, vigência e cláusulas críticas.</span></div></div>
          <div class="step"><div class="step-num">2</div><div><strong>Confirmar recebimento</strong><span>Registre ciência da versão autorizada antes de assinar.</span></div></div>
          <div class="step"><div class="step-num">3</div><div><strong>Assinar</strong><span>Abra o fluxo simulado de assinatura com auditoria.</span></div></div>
        </div>
        <div class="drawer-foot" style="padding:0;border:0">
          <button class="btn" type="button" onclick="openModal('modalReceipt')">Confirmar recebimento</button>
          <button class="btn main" type="button" onclick="openModal('modalSign')">Ir para assinatura</button>
        </div>
      </div>
    </div>
  </div>

  <div id="modalDryRun" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Dry-run">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h2>Dry-run de ação sensível</h2>
          <p>Simulação sem envio real, exibindo impacto, fonte, vínculo e auditoria.</p>
        </div>
        <button class="close" type="button" onclick="closeModals()">×</button>
      </div>
      <div class="modal-body">
        <div class="state-grid" style="grid-template-columns:1fr 1fr">
          <div class="state-card"><span class="badge purple">Simulação</span><p>Enviar lembrete de assinatura para marina.silva@cliente-demo.test.</p></div>
          <div class="state-card"><span class="badge yellow">Impacto</span><p>Cria evento na timeline e notificação externa, sem alterar contrato.</p></div>
        </div>
        <div id="dryRunResult" class="result-panel">Dry-run concluído. Nenhuma mensagem real enviada. Log: DRY-PORTAL-169-044.</div>
        <div class="drawer-foot" style="padding:0;border:0">
          <button class="btn" type="button" onclick="closeModals()">Cancelar</button>
          <button class="btn main" type="button" onclick="showResult('dryRunResult')">Executar simulação</button>
        </div>
      </div>
    </div>
  </div>

  <script>
    const drawers = document.querySelectorAll('.drawer');
    const modals = document.querySelectorAll('.modal-backdrop');

    function openDrawer(id){
      closeDrawers();
      closeModals();
      const el = document.getElementById(id);
      if(el) el.classList.add('open');
    }

    function closeDrawers(){
      drawers.forEach(d => d.classList.remove('open'));
    }

    function openModal(id){
      closeDrawers();
      closeModals();
      const el = document.getElementById(id);
      if(el) el.classList.add('open');
    }

    function closeModals(){
      modals.forEach(m => m.classList.remove('open'));
    }

    function switchTab(group, tab, btn){
      const card = btn.closest('.card');
      card.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      card.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      document.getElementById(group + '-' + tab).classList.add('active');
    }

    function showState(id, btn){
      const card = btn.closest('.card');
      card.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      card.querySelectorAll('.state-panel').forEach(p => p.style.display = 'none');
      document.getElementById(id).style.display = 'block';
    }

    function selectContract(row, name, sub, value, term, clauses){
      document.querySelectorAll('.contract-row').forEach(r => r.classList.remove('selected'));
      row.classList.add('selected');
      document.getElementById('previewName').textContent = name;
      document.getElementById('previewSub').textContent = sub;
      document.getElementById('previewValue').textContent = value;
      document.getElementById('previewTerm').textContent = term;
      document.getElementById('previewClauses').textContent = clauses;
      document.getElementById('paperTitle').textContent = row.querySelector('small').textContent.split('•')[0].trim();
      document.getElementById('downloadDoc').textContent = name;
    }

    function filterContracts(){
      const text = document.getElementById('contractFilter').value.toLowerCase().trim();
      const status = document.getElementById('statusFilter').value;
      let visible = 0;
      document.querySelectorAll('.contract-row').forEach(row => {
        const matchText = row.dataset.name.includes(text);
        const matchStatus = status === 'todos' || row.dataset.status === status;
        const show = matchText && matchStatus;
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      document.getElementById('noResults').style.display = visible ? 'none' : 'block';
    }

    function bulkAction(){
      openModal('modalDryRun');
    }

    function showResult(id){
      document.getElementById(id).classList.add('open');
    }

    function drawerResult(btn, message){
      let box = btn.closest('.drawer-panel').querySelector('.drawer-result');
      if(!box){
        box = document.createElement('div');
        box.className = 'result-panel drawer-result open';
        btn.closest('.drawer-panel').querySelector('.drawer-body').appendChild(box);
      }
      box.textContent = message;
      box.classList.add('open');
    }

    function toggleTimer(){
      const btn = document.getElementById('timerBtn');
      btn.textContent = btn.textContent.includes('pausado') ? '00:42:18' : 'pausado';
    }

    function scrollToTop(){
      window.scrollTo({top:0,behavior:'smooth'});
    }

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        closeDrawers();
        closeModals();
      }
    });

    document.querySelectorAll('.drawer,.modal-backdrop').forEach(layer => {
      layer.addEventListener('click', function(e){
        if(e.target === layer){
          closeDrawers();
          closeModals();
        }
      });
    });

    document.getElementById('globalSearch').addEventListener('keydown', function(e){
      if(e.key === 'Enter'){
        document.getElementById('contractFilter').value = this.value;
        filterContracts();
      }
    });
  </script>
</body>
</html>
```
