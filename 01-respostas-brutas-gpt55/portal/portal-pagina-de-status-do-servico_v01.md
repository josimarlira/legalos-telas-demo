URL: https://chatgpt.com/c/6a397ee8-d94c-83e9-90f2-c968b717e045
TITLE: Página de status serviço
NUMBER: 167
SLUG: portal-pagina-de-status-do-servico

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS | Página de status do serviço</title>
  <style>
    :root{
      --bg:#07111f;
      --bg2:#0b1627;
      --panel:#0e1a2d;
      --panel2:#111f35;
      --panel3:#13243d;
      --line:rgba(255,255,255,.095);
      --line2:rgba(197,160,33,.28);
      --text:#eef4ff;
      --muted:#97a6bc;
      --soft:#c5cedb;
      --gold:#c5a021;
      --gold2:#f0d982;
      --blue:#4fa3ff;
      --blue2:#8bc4ff;
      --green:#39c77f;
      --yellow:#f4bf45;
      --red:#ef6b73;
      --purple:#a779ff;
      --shadow:0 24px 70px rgba(0,0,0,.38);
      --radius:18px;
      --radius2:12px;
      --sidebar:278px;
      --topbar:72px;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%; min-height:100%; margin:0; background:var(--bg); color:var(--text)}
    body{
      overflow-x:hidden;
      background:
        radial-gradient(circle at top left, rgba(79,163,255,.16), transparent 30%),
        radial-gradient(circle at 80% 12%, rgba(197,160,33,.12), transparent 28%),
        linear-gradient(135deg, #06101e 0%, #081321 45%, #060b14 100%);
    }

    button,input,textarea,select{font:inherit}
    button{cursor:pointer}
    a{color:inherit; text-decoration:none}

    .app{
      min-height:100vh;
      display:grid;
      grid-template-columns:var(--sidebar) 1fr;
      grid-template-rows:var(--topbar) 1fr;
    }

    .sidebar{
      grid-row:1 / 3;
      background:rgba(6,13,24,.86);
      border-right:1px solid var(--line);
      padding:18px 14px;
      position:sticky;
      top:0;
      height:100vh;
      display:flex;
      flex-direction:column;
      gap:16px;
      backdrop-filter:blur(18px);
      z-index:20;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:10px 10px 16px;
      border-bottom:1px solid var(--line);
    }

    .brand-mark{
      width:38px;
      height:38px;
      border-radius:14px;
      background:linear-gradient(145deg, rgba(197,160,33,.95), rgba(79,163,255,.52));
      box-shadow:0 0 0 1px rgba(255,255,255,.16), 0 18px 45px rgba(79,163,255,.16);
      display:grid;
      place-items:center;
      color:#06101e;
      font-weight:900;
      letter-spacing:-.04em;
    }

    .brand h1{margin:0; font-size:16px; letter-spacing:.02em}
    .brand p{margin:2px 0 0; font-size:12px; color:var(--muted)}

    .nav-section{display:flex; flex-direction:column; gap:4px}
    .nav-title{
      color:#75849b;
      font-size:11px;
      letter-spacing:.12em;
      text-transform:uppercase;
      padding:8px 12px;
    }

    .nav-item{
      display:flex;
      align-items:center;
      gap:10px;
      padding:10px 11px;
      border-radius:12px;
      color:#bac7d8;
      font-size:13px;
      border:1px solid transparent;
    }

    .nav-item .dot{
      width:8px;
      height:8px;
      border-radius:999px;
      background:#40516a;
      box-shadow:0 0 0 4px rgba(64,81,106,.12);
    }

    .nav-item.active{
      background:linear-gradient(135deg, rgba(197,160,33,.16), rgba(79,163,255,.09));
      border-color:rgba(197,160,33,.24);
      color:#fff;
    }

    .nav-item.active .dot{background:var(--gold)}
    .sidebar-footer{
      margin-top:auto;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:12px;
    }

    .sidebar-footer strong{display:block; font-size:12px}
    .sidebar-footer span{display:block; margin-top:4px; color:var(--muted); font-size:11px; line-height:1.4}

    .topbar{
      grid-column:2;
      height:var(--topbar);
      position:sticky;
      top:0;
      z-index:18;
      background:rgba(7,17,31,.78);
      border-bottom:1px solid var(--line);
      backdrop-filter:blur(18px);
      display:flex;
      align-items:center;
      gap:14px;
      padding:0 22px;
    }

    .mobile-menu{display:none}
    .search{
      min-width:260px;
      flex:1;
      display:flex;
      align-items:center;
      gap:10px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:999px;
      padding:10px 14px;
      color:var(--muted);
    }

    .search input{
      width:100%;
      border:0;
      outline:0;
      background:transparent;
      color:var(--text);
      font-size:13px;
    }

    .top-actions{display:flex; align-items:center; gap:8px}
    .pill-btn,.icon-btn,.primary-btn,.ghost-btn,.danger-btn,.gold-btn{
      border:1px solid var(--line);
      color:var(--text);
      background:rgba(255,255,255,.045);
      border-radius:12px;
      min-height:38px;
      padding:9px 12px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      transition:.18s ease;
      white-space:nowrap;
    }

    .pill-btn:hover,.icon-btn:hover,.ghost-btn:hover{border-color:rgba(79,163,255,.38); background:rgba(79,163,255,.09)}
    .icon-btn{width:40px; padding:0}
    .primary-btn{
      border-color:rgba(79,163,255,.45);
      background:linear-gradient(135deg, rgba(79,163,255,.27), rgba(79,163,255,.12));
    }
    .gold-btn{
      border-color:rgba(197,160,33,.48);
      background:linear-gradient(135deg, rgba(197,160,33,.30), rgba(197,160,33,.12));
      color:#fff7db;
    }
    .danger-btn{
      border-color:rgba(239,107,115,.45);
      background:rgba(239,107,115,.11);
      color:#ffd2d5;
    }

    .timer{
      font-variant-numeric:tabular-nums;
      color:#dbe7f6;
      background:rgba(197,160,33,.08);
      border-color:rgba(197,160,33,.22);
    }

    .integration-status{
      display:flex;
      align-items:center;
      gap:8px;
      color:#b7c4d7;
      font-size:12px;
      border:1px solid var(--line);
      border-radius:999px;
      padding:8px 11px;
      background:rgba(255,255,255,.035);
    }

    .pulse{
      width:8px;
      height:8px;
      border-radius:50%;
      background:var(--green);
      box-shadow:0 0 0 5px rgba(57,199,127,.10);
    }

    .user-chip{
      display:flex;
      align-items:center;
      gap:9px;
      padding:6px 8px 6px 6px;
      border:1px solid var(--line);
      border-radius:999px;
      background:rgba(255,255,255,.04);
      font-size:12px;
      color:#d7e2ef;
    }

    .avatar{
      width:28px;
      height:28px;
      border-radius:999px;
      background:linear-gradient(135deg, rgba(79,163,255,.7), rgba(197,160,33,.8));
      display:grid;
      place-items:center;
      color:#07111f;
      font-weight:900;
    }

    main{
      grid-column:2;
      padding:22px;
      min-width:0;
    }

    .breadcrumb{
      display:flex;
      align-items:center;
      gap:8px;
      color:#8392a8;
      font-size:12px;
      margin-bottom:14px;
    }

    .breadcrumb span:last-child{color:#d8e4f3}

    .page-header{
      border:1px solid var(--line);
      background:linear-gradient(135deg, rgba(17,31,53,.94), rgba(8,19,34,.92));
      border-radius:var(--radius);
      padding:18px;
      box-shadow:var(--shadow);
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:16px;
      margin-bottom:16px;
      position:relative;
      overflow:hidden;
    }

    .page-header:before{
      content:"";
      position:absolute;
      inset:0;
      background:linear-gradient(90deg, rgba(197,160,33,.12), transparent 26%, rgba(79,163,255,.08));
      pointer-events:none;
    }

    .header-main,.header-actions{position:relative; z-index:1}
    .kicker{
      color:var(--gold2);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.14em;
      margin-bottom:8px;
    }

    h2{margin:0; font-size:25px; letter-spacing:-.03em}
    .subtitle{
      margin:7px 0 0;
      color:#aebbd0;
      font-size:13px;
      max-width:780px;
      line-height:1.48;
    }

    .badge-row{
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin-top:13px;
    }

    .badge{
      display:inline-flex;
      align-items:center;
      gap:7px;
      padding:6px 9px;
      border-radius:999px;
      font-size:11px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:#d8e4f3;
      white-space:nowrap;
    }

    .badge.green{border-color:rgba(57,199,127,.28); color:#c8f6df; background:rgba(57,199,127,.08)}
    .badge.yellow{border-color:rgba(244,191,69,.3); color:#ffe6a8; background:rgba(244,191,69,.09)}
    .badge.blue{border-color:rgba(79,163,255,.32); color:#cfe8ff; background:rgba(79,163,255,.09)}
    .badge.gold{border-color:rgba(197,160,33,.35); color:#fff0ba; background:rgba(197,160,33,.09)}
    .badge.red{border-color:rgba(239,107,115,.32); color:#ffd1d5; background:rgba(239,107,115,.08)}
    .badge.purple{border-color:rgba(167,121,255,.32); color:#e4d6ff; background:rgba(167,121,255,.09)}

    .header-actions{
      display:flex;
      align-items:flex-start;
      gap:9px;
      flex-wrap:wrap;
      justify-content:flex-end;
    }

    .layout{
      display:grid;
      grid-template-columns:minmax(0,1.55fr) 390px;
      gap:16px;
      align-items:start;
    }

    .portal-preview{
      border:1px solid var(--line);
      background:linear-gradient(180deg, rgba(14,26,45,.96), rgba(9,18,32,.96));
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }

    .external-frame{
      margin:14px;
      border:1px solid rgba(197,160,33,.20);
      border-radius:18px;
      background:linear-gradient(180deg, rgba(255,255,255,.045), rgba(255,255,255,.022));
      overflow:hidden;
    }

    .external-top{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:14px;
      border-bottom:1px solid var(--line);
      background:rgba(2,8,15,.28);
    }

    .client-brand{
      display:flex;
      align-items:center;
      gap:10px;
    }

    .client-logo{
      width:36px;
      height:36px;
      border-radius:13px;
      background:rgba(197,160,33,.15);
      border:1px solid rgba(197,160,33,.25);
      display:grid;
      place-items:center;
      font-weight:900;
      color:var(--gold2);
    }

    .client-brand strong{display:block; font-size:14px}
    .client-brand span{display:block; color:var(--muted); font-size:11px; margin-top:2px}

    .secure-link{
      color:#c8f6df;
      font-size:11px;
      display:flex;
      align-items:center;
      gap:7px;
    }

    .content-grid{
      display:grid;
      grid-template-columns:minmax(0,1fr) 310px;
      gap:14px;
      padding:14px;
    }

    .card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:14px;
      min-width:0;
    }

    .card-head{
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:12px;
      margin-bottom:12px;
    }

    .card h3{
      margin:0;
      font-size:14px;
      letter-spacing:-.01em;
    }

    .card small{
      display:block;
      color:var(--muted);
      font-size:11px;
      margin-top:3px;
    }

    .service-summary{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:10px;
      margin-bottom:14px;
    }

    .metric{
      border:1px solid var(--line);
      background:rgba(255,255,255,.028);
      border-radius:14px;
      padding:11px;
      min-height:82px;
    }

    .metric span{
      display:block;
      color:var(--muted);
      font-size:11px;
      margin-bottom:7px;
    }

    .metric strong{
      display:block;
      font-size:14px;
      line-height:1.25;
    }

    .metric em{
      display:block;
      font-style:normal;
      color:#b9c8db;
      font-size:11px;
      margin-top:6px;
    }

    .step-action{
      border:1px solid rgba(197,160,33,.28);
      background:linear-gradient(135deg, rgba(197,160,33,.12), rgba(79,163,255,.07));
      border-radius:16px;
      padding:14px;
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:14px;
      align-items:center;
      margin-bottom:14px;
    }

    .step-action h3{font-size:15px; margin:0 0 5px}
    .step-action p{margin:0; color:#b7c5d8; font-size:12px; line-height:1.45}

    .tabs{
      display:flex;
      gap:6px;
      padding:6px;
      border:1px solid var(--line);
      border-radius:14px;
      background:rgba(255,255,255,.03);
      margin-bottom:14px;
      overflow:auto;
      scrollbar-width:none;
    }

    .tab{
      border:0;
      border-radius:10px;
      color:#adbbcf;
      background:transparent;
      padding:9px 11px;
      font-size:12px;
      white-space:nowrap;
    }

    .tab.active{
      color:#fff;
      background:rgba(79,163,255,.15);
      box-shadow:inset 0 0 0 1px rgba(79,163,255,.22);
    }

    .tab-panel{display:none}
    .tab-panel.active{display:block}

    .timeline{
      display:flex;
      flex-direction:column;
      gap:10px;
    }

    .timeline-item{
      display:grid;
      grid-template-columns:30px minmax(0,1fr) auto;
      gap:10px;
      padding:12px;
      border:1px solid var(--line);
      border-radius:14px;
      background:rgba(255,255,255,.026);
      align-items:start;
    }

    .timeline-dot{
      width:28px;
      height:28px;
      border-radius:999px;
      display:grid;
      place-items:center;
      border:1px solid rgba(255,255,255,.12);
      background:rgba(255,255,255,.04);
      color:#dce8f7;
      font-size:12px;
      font-weight:800;
    }

    .timeline-dot.done{background:rgba(57,199,127,.12); color:#bff5da; border-color:rgba(57,199,127,.30)}
    .timeline-dot.now{background:rgba(197,160,33,.13); color:#fff0ba; border-color:rgba(197,160,33,.35)}
    .timeline-dot.wait{background:rgba(244,191,69,.10); color:#ffe2a2; border-color:rgba(244,191,69,.24)}

    .timeline-title{font-size:13px; font-weight:750}
    .timeline-meta{margin-top:4px; color:var(--muted); font-size:11px; line-height:1.45}
    .timeline-actions{display:flex; gap:7px; flex-wrap:wrap; justify-content:flex-end}

    .mini-btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:#dce8f7;
      border-radius:10px;
      padding:7px 9px;
      font-size:11px;
      display:inline-flex;
      gap:6px;
      align-items:center;
      justify-content:center;
    }

    .mini-btn:hover{border-color:rgba(79,163,255,.35); background:rgba(79,163,255,.08)}

    .table-tools{
      display:flex;
      gap:8px;
      align-items:center;
      justify-content:space-between;
      margin-bottom:10px;
      flex-wrap:wrap;
    }

    .filter-input{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:var(--text);
      border-radius:12px;
      padding:9px 11px;
      outline:none;
      min-width:220px;
      font-size:12px;
    }

    .doc-table{
      width:100%;
      border-collapse:separate;
      border-spacing:0 8px;
    }

    .doc-table th{
      color:#7f8fa8;
      text-align:left;
      font-weight:650;
      font-size:10px;
      text-transform:uppercase;
      letter-spacing:.08em;
      padding:0 10px 3px;
    }

    .doc-table td{
      background:rgba(255,255,255,.032);
      border-top:1px solid var(--line);
      border-bottom:1px solid var(--line);
      padding:10px;
      font-size:12px;
      vertical-align:middle;
    }

    .doc-table td:first-child{
      border-left:1px solid var(--line);
      border-radius:12px 0 0 12px;
    }

    .doc-table td:last-child{
      border-right:1px solid var(--line);
      border-radius:0 12px 12px 0;
      text-align:right;
    }

    .doc-title{
      display:flex;
      flex-direction:column;
      gap:3px;
    }

    .doc-title strong{font-size:12px}
    .doc-title span{color:var(--muted); font-size:11px}

    .side-panel{
      position:sticky;
      top:calc(var(--topbar) + 22px);
      border:1px solid var(--line);
      background:linear-gradient(180deg, rgba(14,26,45,.96), rgba(8,17,30,.96));
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }

    .side-head{
      padding:14px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
    }

    .side-head h3{margin:0; font-size:14px}
    .side-head p{margin:4px 0 0; font-size:11px; color:var(--muted); line-height:1.4}

    .side-body{padding:14px; display:flex; flex-direction:column; gap:12px}

    .context-row{
      display:grid;
      grid-template-columns:115px minmax(0,1fr);
      gap:10px;
      padding-bottom:10px;
      border-bottom:1px solid rgba(255,255,255,.07);
      font-size:12px;
    }

    .context-row span{color:#8090a8}
    .context-row strong{color:#edf5ff; font-weight:650; overflow-wrap:anywhere}

    .security-box{
      border:1px solid rgba(57,199,127,.24);
      background:rgba(57,199,127,.07);
      border-radius:14px;
      padding:12px;
      color:#dffbea;
      font-size:12px;
      line-height:1.46;
    }

    .warning-box{
      border:1px solid rgba(244,191,69,.24);
      background:rgba(244,191,69,.08);
      border-radius:14px;
      padding:12px;
      color:#ffe8aa;
      font-size:12px;
      line-height:1.46;
    }

    .ai-box{
      border:1px solid rgba(167,121,255,.24);
      background:rgba(167,121,255,.075);
      border-radius:14px;
      padding:12px;
      color:#e4d7ff;
      font-size:12px;
      line-height:1.46;
    }

    .message-list{display:flex; flex-direction:column; gap:10px}
    .message{
      border:1px solid var(--line);
      background:rgba(255,255,255,.03);
      border-radius:14px;
      padding:12px;
    }

    .message-head{
      display:flex;
      justify-content:space-between;
      gap:8px;
      margin-bottom:7px;
      color:#dce7f6;
      font-size:12px;
    }

    .message p{
      margin:0;
      color:#aebbd0;
      font-size:12px;
      line-height:1.5;
    }

    .invoice-grid{
      display:grid;
      grid-template-columns:repeat(3,minmax(0,1fr));
      gap:10px;
    }

    .invoice-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.03);
      border-radius:14px;
      padding:12px;
    }

    .invoice-card strong{display:block; font-size:14px}
    .invoice-card span{display:block; color:var(--muted); font-size:11px; margin-top:5px}
    .invoice-card .invoice-actions{margin-top:11px; display:flex; gap:7px; flex-wrap:wrap}

    .state-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:10px;
    }

    .state-card{
      border:1px solid var(--line);
      border-radius:14px;
      padding:12px;
      background:rgba(255,255,255,.028);
      min-height:100px;
    }

    .state-card h4{margin:0 0 6px; font-size:12px}
    .state-card p{margin:0; color:var(--muted); font-size:11px; line-height:1.45}
    .skeleton-line{
      height:10px;
      border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.14), rgba(255,255,255,.06));
      background-size:180% 100%;
      animation:shine 1.4s infinite;
      margin:8px 0;
    }

    @keyframes shine{to{background-position:-180% 0}}

    .empty-illustration{
      width:44px;
      height:44px;
      border-radius:16px;
      border:1px dashed rgba(255,255,255,.18);
      display:grid;
      place-items:center;
      color:var(--muted);
      margin-bottom:9px;
    }

    .modal-backdrop,.drawer-backdrop{
      position:fixed;
      inset:0;
      background:rgba(2,6,12,.68);
      backdrop-filter:blur(10px);
      z-index:80;
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
    }

    .modal-backdrop.open,.drawer-backdrop.open{opacity:1; pointer-events:auto}

    .modal{
      position:fixed;
      top:50%;
      left:50%;
      transform:translate(-50%,-46%) scale(.98);
      width:min(680px, calc(100vw - 28px));
      max-height:calc(100vh - 40px);
      overflow:auto;
      border:1px solid var(--line);
      background:linear-gradient(180deg, #111f35, #091524);
      border-radius:22px;
      box-shadow:0 40px 120px rgba(0,0,0,.60);
      z-index:90;
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
    }

    .modal.open{opacity:1; pointer-events:auto; transform:translate(-50%,-50%) scale(1)}
    .modal-head,.drawer-head{
      padding:16px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:14px;
      align-items:flex-start;
    }

    .modal-head h3,.drawer-head h3{margin:0; font-size:16px}
    .modal-head p,.drawer-head p{margin:4px 0 0; color:var(--muted); font-size:12px; line-height:1.45}
    .modal-body,.drawer-body{padding:16px}
    .modal-foot,.drawer-foot{
      padding:14px 16px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:10px;
      flex-wrap:wrap;
    }

    .drawer{
      position:fixed;
      top:0;
      right:0;
      height:100vh;
      width:min(520px, 100vw);
      background:linear-gradient(180deg, #111f35, #081422);
      border-left:1px solid var(--line);
      box-shadow:-30px 0 90px rgba(0,0,0,.45);
      z-index:90;
      transform:translateX(104%);
      transition:.22s ease;
      display:flex;
      flex-direction:column;
    }

    .drawer.open{transform:translateX(0)}
    .drawer-body{overflow:auto; flex:1}

    .form-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }

    .field{display:flex; flex-direction:column; gap:6px; margin-bottom:12px}
    .field label{font-size:11px; color:#8fa0b8}
    .field input,.field textarea,.field select{
      width:100%;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:var(--text);
      border-radius:12px;
      padding:10px 11px;
      outline:none;
    }
    .field textarea{min-height:96px; resize:vertical}
    .field input[type="file"]{padding:9px; color:#b6c4d8}
    select option{background:#111f35; color:#fff}

    .audit-card{
      border:1px solid rgba(79,163,255,.22);
      background:rgba(79,163,255,.07);
      border-radius:14px;
      padding:12px;
      font-size:12px;
      line-height:1.48;
      color:#dcefff;
      margin-top:12px;
    }

    .confirm-strip{
      display:flex;
      align-items:flex-start;
      gap:9px;
      border:1px solid rgba(197,160,33,.24);
      background:rgba(197,160,33,.075);
      border-radius:14px;
      padding:11px;
      font-size:12px;
      color:#ffecc0;
      line-height:1.42;
      margin-top:10px;
    }

    .toast-area{
      position:fixed;
      right:18px;
      bottom:18px;
      z-index:120;
      display:flex;
      flex-direction:column;
      gap:10px;
      width:min(360px, calc(100vw - 36px));
    }

    .notice{
      border:1px solid rgba(79,163,255,.25);
      background:linear-gradient(135deg, rgba(14,26,45,.98), rgba(9,19,32,.98));
      border-radius:16px;
      padding:12px;
      box-shadow:0 18px 55px rgba(0,0,0,.45);
      display:grid;
      grid-template-columns:10px 1fr;
      gap:10px;
      animation:slideIn .18s ease;
    }

    .notice:before{
      content:"";
      width:10px;
      border-radius:999px;
      background:var(--blue);
    }

    .notice.gold:before{background:var(--gold)}
    .notice.green:before{background:var(--green)}
    .notice.red:before{background:var(--red)}
    .notice strong{font-size:12px; display:block; margin-bottom:2px}
    .notice span{font-size:11px; color:var(--muted); line-height:1.38}

    @keyframes slideIn{from{opacity:0; transform:translateY(8px)}}

    .permission-screen{
      display:none;
      border:1px solid rgba(239,107,115,.24);
      background:rgba(239,107,115,.07);
      border-radius:16px;
      padding:16px;
      margin-top:14px;
    }

    .permission-screen.active{display:block}

    .filter-empty{
      display:none;
      border:1px dashed rgba(255,255,255,.18);
      border-radius:16px;
      padding:18px;
      color:#aebbd0;
      text-align:center;
      font-size:12px;
      margin-top:10px;
    }

    .filter-empty.active{display:block}

    .mobile-bottom{
      display:none;
      position:fixed;
      left:10px;
      right:10px;
      bottom:10px;
      z-index:40;
      border:1px solid var(--line);
      background:rgba(7,17,31,.92);
      backdrop-filter:blur(16px);
      border-radius:18px;
      padding:8px;
      box-shadow:0 20px 60px rgba(0,0,0,.45);
      grid-template-columns:repeat(4,1fr);
      gap:6px;
    }

    .mobile-bottom button{
      border:0;
      background:transparent;
      color:#aebbd0;
      font-size:10px;
      padding:7px 4px;
      border-radius:12px;
    }

    .mobile-bottom button.active{
      color:#fff;
      background:rgba(79,163,255,.14);
    }

    .hidden{display:none !important}

    @media (max-width:1180px){
      .layout{grid-template-columns:1fr}
      .side-panel{position:relative; top:auto}
      .content-grid{grid-template-columns:1fr}
    }

    @media (max-width:930px){
      :root{--sidebar:0px; --topbar:64px}
      .app{grid-template-columns:1fr}
      .sidebar{
        transform:translateX(-105%);
        position:fixed;
        width:280px;
        transition:.22s ease;
      }
      .sidebar.open{transform:translateX(0)}
      .topbar{grid-column:1; padding:0 12px}
      main{grid-column:1; padding:14px 12px 84px}
      .mobile-menu{display:inline-flex}
      .top-actions .pill-btn:not(.timer), .integration-status, .user-chip{display:none}
      .search{min-width:0}
      .page-header{grid-template-columns:1fr}
      .header-actions{justify-content:flex-start}
      .service-summary{grid-template-columns:repeat(2,minmax(0,1fr))}
      .invoice-grid{grid-template-columns:1fr}
      .state-grid{grid-template-columns:1fr}
      .mobile-bottom{display:grid}
    }

    @media (max-width:560px){
      h2{font-size:21px}
      .external-top{align-items:flex-start; flex-direction:column}
      .service-summary{grid-template-columns:1fr}
      .step-action{grid-template-columns:1fr}
      .timeline-item{grid-template-columns:30px minmax(0,1fr)}
      .timeline-actions{grid-column:2; justify-content:flex-start}
      .doc-table, .doc-table thead, .doc-table tbody, .doc-table tr, .doc-table th, .doc-table td{display:block}
      .doc-table thead{display:none}
      .doc-table tr{
        border:1px solid var(--line);
        border-radius:14px;
        background:rgba(255,255,255,.03);
        padding:10px;
        margin-bottom:10px;
      }
      .doc-table td{
        border:0 !important;
        background:transparent;
        padding:6px 0;
        text-align:left !important;
      }
      .doc-table td:last-child{display:flex; gap:7px; flex-wrap:wrap}
      .form-grid{grid-template-columns:1fr}
      .modal-foot,.drawer-foot{flex-direction:column}
      .modal-foot button,.drawer-foot button{width:100%}
      .filter-input{min-width:100%; width:100%}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-mark">L</div>
        <div>
          <h1>LegalOS</h1>
          <p>Central operacional jurídica</p>
        </div>
      </div>

      <nav class="nav-section">
        <div class="nav-title">Operação</div>
        <a class="nav-item" href="#"><span class="dot"></span>Central de Comando</a>
        <a class="nav-item" href="#"><span class="dot"></span>Pessoas</a>
        <a class="nav-item" href="#"><span class="dot"></span>Processos</a>
        <a class="nav-item" href="#"><span class="dot"></span>Documentos</a>
        <a class="nav-item" href="#"><span class="dot"></span>Contratos</a>
        <a class="nav-item" href="#"><span class="dot"></span>CRM</a>
        <a class="nav-item" href="#"><span class="dot"></span>Financeiro</a>
        <a class="nav-item" href="#"><span class="dot"></span>Comunicações</a>
      </nav>

      <nav class="nav-section">
        <div class="nav-title">Sistema</div>
        <a class="nav-item" href="#"><span class="dot"></span>Automações</a>
        <a class="nav-item" href="#"><span class="dot"></span>Relatórios</a>
        <a class="nav-item" href="#"><span class="dot"></span>Administração</a>
        <a class="nav-item active" href="#"><span class="dot"></span>Portal do Cliente</a>
        <a class="nav-item" href="#"><span class="dot"></span>IA Jurídica Assistiva</a>
      </nav>

      <div class="sidebar-footer">
        <strong>Ambiente externo controlado</strong>
        <span>Links de portal exibem somente dados autorizados, com trilha de auditoria por contato, etapa e documento.</span>
      </div>
    </aside>

    <header class="topbar">
      <button class="icon-btn mobile-menu" onclick="toggleSidebar()" aria-label="Abrir menu">☰</button>
      <div class="search">
        <span>⌕</span>
        <input id="globalSearch" placeholder="Buscar serviço, documento, fatura ou contato autorizado..." oninput="globalSearchHint()">
      </div>
      <div class="top-actions">
        <button class="pill-btn" onclick="openModal('newModal')">+ Novo</button>
        <button class="pill-btn timer" id="timer">00:24:18</button>
        <button class="icon-btn" onclick="openModal('notificationsModal')" title="Notificações">●</button>
        <button class="icon-btn" onclick="openDrawer('automationDrawer')" title="Fila de automações">≋</button>
        <div class="integration-status"><span class="pulse"></span>Integrações estáveis</div>
        <button class="pill-btn" onclick="openDrawer('aiDrawer')">IA contextual</button>
        <div class="user-chip"><span class="avatar">JL</span><span>Operador demo</span></div>
      </div>
    </header>

    <main>
      <div class="breadcrumb">
        <span>LegalOS</span>
        <span>›</span>
        <span>Portal do Cliente</span>
        <span>›</span>
        <span>Página de status do serviço</span>
      </div>

      <section class="page-header">
        <div class="header-main">
          <div class="kicker">Portal externo seguro · link controlado</div>
          <h2>Página de status do serviço</h2>
          <p class="subtitle">
            Acompanhamento externo de uma contratação jurídica demonstrativa, com status do serviço, próxima etapa, documentos autorizados, mensagens e faturas permitidas. Dados internos, margem, notas estratégicas e conflitos sensíveis permanecem ocultos.
          </p>
          <div class="badge-row">
            <span class="badge green">● Link válido até 30/06/2026</span>
            <span class="badge gold">Aguardando documento do cliente</span>
            <span class="badge blue">Responsável: Equipe Empresarial Demo</span>
            <span class="badge purple">IA: resumo auditável disponível</span>
            <span class="badge yellow">Confirmação humana exigida</span>
          </div>
        </div>
        <div class="header-actions">
          <button class="gold-btn" onclick="openDrawer('continueDrawer')">Continuar etapa</button>
          <button class="primary-btn" onclick="openDrawer('uploadDrawer')">Enviar documento</button>
          <button class="ghost-btn" onclick="openModal('meetingModal')">Agendar reunião</button>
          <button class="ghost-btn" onclick="togglePermission()">Simular sem permissão</button>
        </div>
      </section>

      <section class="layout">
        <div class="portal-preview">
          <div class="external-frame">
            <div class="external-top">
              <div class="client-brand">
                <div class="client-logo">AD</div>
                <div>
                  <strong>Portal seguro · Cliente Demo Ltda.</strong>
                  <span>Contato autorizado: Marina Demo · marina@cliente-demo.test · CPF demo ***.000.000-**</span>
                </div>
              </div>
              <div class="secure-link"><span class="pulse"></span> Sessão com expiração e auditoria</div>
            </div>

            <div class="content-grid">
              <section>
                <div class="service-summary">
                  <div class="metric">
                    <span>Serviço</span>
                    <strong>Revisão contratual empresarial</strong>
                    <em>Proposta vinculada: PRP-DEM-2026-017</em>
                  </div>
                  <div class="metric">
                    <span>Status</span>
                    <strong>Em coleta documental</strong>
                    <em>Atualizado há 18 min</em>
                  </div>
                  <div class="metric">
                    <span>Próxima etapa</span>
                    <strong>Enviar minuta assinada</strong>
                    <em>Prazo demonstrativo: 24/06/2026</em>
                  </div>
                  <div class="metric">
                    <span>Valor permitido</span>
                    <strong>R$ 8.400,00</strong>
                    <em>2 parcelas demonstrativas</em>
                  </div>
                </div>

                <div class="step-action">
                  <div>
                    <h3>Ação principal da etapa: confirmar e enviar documento pendente</h3>
                    <p>O portal mostrará somente o arquivo solicitado, a origem do pedido, o vínculo com o serviço e a auditoria de envio. Nada de “sumiu no limbo digital”, que é o purgatório dos escritórios.</p>
                  </div>
                  <button class="gold-btn" onclick="openDrawer('uploadDrawer')">Enviar agora</button>
                </div>

                <div class="tabs" role="tablist">
                  <button class="tab active" onclick="switchTab('timeline', this)">Timeline</button>
                  <button class="tab" onclick="switchTab('documents', this)">Documentos</button>
                  <button class="tab" onclick="switchTab('contracts', this)">Contratos</button>
                  <button class="tab" onclick="switchTab('invoices', this)">Faturas</button>
                  <button class="tab" onclick="switchTab('messages', this)">Mensagens</button>
                  <button class="tab" onclick="switchTab('states', this)">Estados</button>
                </div>

                <div class="permission-screen" id="permissionScreen">
                  <strong>Acesso restrito para este contato.</strong>
                  <p style="margin:6px 0 0;color:#ffd1d5;font-size:12px;line-height:1.45">
                    Simulação: este usuário externo não possui permissão para visualizar documentos financeiros. O portal mantém o status geral, mas oculta faturas, valores detalhados e anexos restritos.
                  </p>
                  <button class="mini-btn" style="margin-top:10px" onclick="togglePermission()">Restaurar permissão demonstrativa</button>
                </div>

                <div class="tab-panel active" id="tab-timeline">
                  <div class="card">
                    <div class="card-head">
                      <div>
                        <h3>Timeline rastreável do serviço</h3>
                        <small>Eventos externos autorizados, sem notas internas do escritório.</small>
                      </div>
                      <span class="badge gold">Etapa 3 de 6</span>
                    </div>

                    <div class="timeline">
                      <div class="timeline-item">
                        <div class="timeline-dot done">1</div>
                        <div>
                          <div class="timeline-title">Proposta visualizada e recebimento confirmado</div>
                          <div class="timeline-meta">Fonte: link seguro PRP-DEM-2026-017 · Contato: marina@cliente-demo.test · Auditoria: 22/06/2026 09:41</div>
                        </div>
                        <div class="timeline-actions">
                          <button class="mini-btn" onclick="openDrawer('receiptDrawer')">Ver recibo</button>
                        </div>
                      </div>

                      <div class="timeline-item">
                        <div class="timeline-dot done">2</div>
                        <div>
                          <div class="timeline-title">Contrato fictício liberado para assinatura</div>
                          <div class="timeline-meta">Documento: Contrato_Demo_Prestacao_Servicos.pdf · Permissão: signatários e contatos autorizados</div>
                        </div>
                        <div class="timeline-actions">
                          <button class="mini-btn" onclick="openDrawer('signatureDrawer')">Assinar</button>
                          <button class="mini-btn" onclick="openPreview('Contrato_Demo_Prestacao_Servicos.pdf','PDF demonstrativo · visível para signatários','Fonte: biblioteca do portal · Hash demo 9F7A-2026')">Prévia</button>
                        </div>
                      </div>

                      <div class="timeline-item">
                        <div class="timeline-dot now">3</div>
                        <div>
                          <div class="timeline-title">Aguardando envio de documento societário</div>
                          <div class="timeline-meta">Pendente: Cartão CNPJ demonstrativo e última alteração contratual fictícia · Solicitado por Equipe Empresarial Demo</div>
                        </div>
                        <div class="timeline-actions">
                          <button class="mini-btn" onclick="openDrawer('uploadDrawer')">Enviar</button>
                          <button class="mini-btn" onclick="openDrawer('questionDrawer')">Dúvida</button>
                        </div>
                      </div>

                      <div class="timeline-item">
                        <div class="timeline-dot wait">4</div>
                        <div>
                          <div class="timeline-title">Análise jurídica externa resumida</div>
                          <div class="timeline-meta">Estado: integração pendente com assinatura · Ação futura depende de validação humana do escritório</div>
                        </div>
                        <div class="timeline-actions">
                          <button class="mini-btn" onclick="openDrawer('aiDrawer')">Ver IA</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tab-panel" id="tab-documents">
                  <div class="card">
                    <div class="card-head">
                      <div>
                        <h3>Documentos autorizados</h3>
                        <small>Filtro, preview lateral e ação em lote para confirmar recebimento.</small>
                      </div>
                      <button class="mini-btn" onclick="batchConfirm()">Confirmar selecionados</button>
                    </div>

                    <div class="table-tools">
                      <input class="filter-input" id="docFilter" placeholder="Filtrar por nome, status ou vínculo..." oninput="filterDocs()">
                      <button class="mini-btn" onclick="resetFilter()">Limpar filtro</button>
                    </div>

                    <table class="doc-table" id="docTable">
                      <thead>
                        <tr>
                          <th>Documento</th>
                          <th>Status</th>
                          <th>Vínculo</th>
                          <th>Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr data-search="cartao cnpj pendente servico">
                          <td>
                            <div class="doc-title">
                              <strong>Cartao_CNPJ_Demo.pdf</strong>
                              <span>Obrigatório · dados demonstrativos mascarados</span>
                            </div>
                          </td>
                          <td><span class="badge yellow">Pendente</span></td>
                          <td>Serviço SER-DEM-044</td>
                          <td>
                            <button class="mini-btn" onclick="openDrawer('uploadDrawer')">Enviar</button>
                            <button class="mini-btn" onclick="openPreview('Cartao_CNPJ_Demo.pdf','Pendente de envio pelo cliente','Solicitação: etapa 3 · Auditoria aguardando upload')">Preview</button>
                          </td>
                        </tr>
                        <tr data-search="proposta juridica recebida proposta">
                          <td>
                            <div class="doc-title">
                              <strong>Proposta_Juridica_Demonstrativa.pdf</strong>
                              <span>Versão aceita · sem minuta interna</span>
                            </div>
                          </td>
                          <td><span class="badge green">Recebido</span></td>
                          <td>Proposta PRP-DEM-2026-017</td>
                          <td>
                            <button class="mini-btn" onclick="openDrawer('downloadDrawer')">Baixar</button>
                            <button class="mini-btn" onclick="openPreview('Proposta_Juridica_Demonstrativa.pdf','PDF autorizado para cliente externo','Fonte: proposta enviada · Confirmado em 22/06/2026')">Preview</button>
                          </td>
                        </tr>
                        <tr data-search="contrato assinatura contrato">
                          <td>
                            <div class="doc-title">
                              <strong>Contrato_Demo_Prestacao_Servicos.pdf</strong>
                              <span>Assinatura pendente · signatário autorizado</span>
                            </div>
                          </td>
                          <td><span class="badge gold">Aguardando assinatura</span></td>
                          <td>Contrato CTR-DEM-009</td>
                          <td>
                            <button class="mini-btn" onclick="openDrawer('signatureDrawer')">Assinar</button>
                            <button class="mini-btn" onclick="openPreview('Contrato_Demo_Prestacao_Servicos.pdf','Minuta externa liberada para assinatura','Permissão: signatário · Auditoria ativa')">Preview</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <div class="filter-empty" id="filterEmpty">
                      Nenhum documento corresponde ao filtro aplicado. O estado “filtro sem resultado” mantém a ação de limpar filtro visível.
                    </div>
                  </div>
                </div>

                <div class="tab-panel" id="tab-contracts">
                  <div class="card">
                    <div class="card-head">
                      <div>
                        <h3>Contratos e assinaturas</h3>
                        <small>Somente contratos liberados para o contato externo.</small>
                      </div>
                      <span class="badge gold">1 assinatura pendente</span>
                    </div>
                    <div class="timeline">
                      <div class="timeline-item">
                        <div class="timeline-dot now">A</div>
                        <div>
                          <div class="timeline-title">Contrato de prestação de serviços jurídicos demonstrativo</div>
                          <div class="timeline-meta">Signatário: Marina Demo · Documento mascarado: ***.000.000-** · Consentimento LGPD demonstrativo registrado</div>
                        </div>
                        <div class="timeline-actions">
                          <button class="mini-btn" onclick="openDrawer('signatureDrawer')">Assinar</button>
                          <button class="mini-btn" onclick="openDrawer('downloadDrawer')">Baixar</button>
                        </div>
                      </div>
                      <div class="timeline-item">
                        <div class="timeline-dot done">C</div>
                        <div>
                          <div class="timeline-title">Checagem antes de conversão concluída</div>
                          <div class="timeline-meta">Conflitos: sem bloqueio demonstrativo · Papel no escritório: contato financeiro autorizado · Histórico preservado</div>
                        </div>
                        <div class="timeline-actions">
                          <button class="mini-btn" onclick="openDrawer('auditDrawer')">Auditoria</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tab-panel" id="tab-invoices">
                  <div class="card">
                    <div class="card-head">
                      <div>
                        <h3>Faturas permitidas</h3>
                        <small>Valores demonstrativos visíveis apenas ao contato financeiro autorizado.</small>
                      </div>
                      <span class="badge blue">Financeiro externo</span>
                    </div>

                    <div class="invoice-grid">
                      <div class="invoice-card">
                        <span>FAT-DEM-001</span>
                        <strong>R$ 4.200,00</strong>
                        <span>Vencimento demo: 28/06/2026 · status: aberta</span>
                        <div class="invoice-actions">
                          <button class="mini-btn" onclick="openDrawer('downloadDrawer')">Baixar</button>
                          <button class="mini-btn" onclick="openDrawer('receiptDrawer')">Confirmar</button>
                        </div>
                      </div>
                      <div class="invoice-card">
                        <span>FAT-DEM-002</span>
                        <strong>R$ 4.200,00</strong>
                        <span>Vencimento demo: 28/07/2026 · status: programada</span>
                        <div class="invoice-actions">
                          <button class="mini-btn" onclick="openDrawer('downloadDrawer')">Baixar</button>
                        </div>
                      </div>
                      <div class="invoice-card">
                        <span>Limite autorizado</span>
                        <strong>R$ 8.400,00</strong>
                        <span>Conforme proposta demonstrativa aceita</span>
                        <div class="invoice-actions">
                          <button class="mini-btn" onclick="openDrawer('auditDrawer')">Fonte</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tab-panel" id="tab-messages">
                  <div class="card">
                    <div class="card-head">
                      <div>
                        <h3>Mensagens do serviço</h3>
                        <small>Canal externo controlado, sem exposição de debates internos.</small>
                      </div>
                      <button class="mini-btn" onclick="openDrawer('questionDrawer')">Enviar dúvida</button>
                    </div>

                    <div class="message-list">
                      <div class="message">
                        <div class="message-head"><strong>Equipe Empresarial Demo</strong><span>Hoje, 10:08</span></div>
                        <p>Solicitamos o envio do cartão CNPJ demonstrativo e da última alteração contratual fictícia para avançar para a análise externa resumida.</p>
                      </div>
                      <div class="message">
                        <div class="message-head"><strong>Marina Demo</strong><span>Hoje, 10:23</span></div>
                        <p>Recebido. Vamos encaminhar os arquivos pelo portal ainda hoje. Há algum formato obrigatório?</p>
                      </div>
                      <div class="message">
                        <div class="message-head"><strong>LegalOS Assistivo</strong><span>Hoje, 10:25</span></div>
                        <p>Resposta sugerida aguardando aprovação humana: PDF pesquisável, até 25 MB, sem senha, com dados sensíveis mascarados quando possível.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tab-panel" id="tab-states">
                  <div class="card">
                    <div class="card-head">
                      <div>
                        <h3>Estados intermediários desenhados</h3>
                        <small>Simulações acessíveis para inspeção da tela e validação de UX.</small>
                      </div>
                      <button class="mini-btn" onclick="simulateRecoverableError()">Erro recuperável</button>
                    </div>

                    <div class="state-grid">
                      <div class="state-card">
                        <h4>Carregando / skeleton</h4>
                        <div class="skeleton-line" style="width:90%"></div>
                        <div class="skeleton-line" style="width:70%"></div>
                        <div class="skeleton-line" style="width:82%"></div>
                      </div>
                      <div class="state-card">
                        <div class="empty-illustration">∅</div>
                        <h4>Vazio</h4>
                        <p>Quando não há mensagens externas liberadas, o portal explica o motivo e oferece enviar dúvida.</p>
                      </div>
                      <div class="state-card">
                        <h4>Integração pendente</h4>
                        <p>Assinatura digital demonstrativa aguardando confirmação do provedor. Ação manual permanece disponível.</p>
                        <button class="mini-btn" style="margin-top:10px" onclick="openDrawer('signatureDrawer')">Resolver</button>
                      </div>
                      <div class="state-card">
                        <h4>Dry-run</h4>
                        <p>Prévia de publicação do portal antes de enviar ao cliente. Exibe permissões e dados ocultos.</p>
                        <button class="mini-btn" style="margin-top:10px" onclick="openModal('dryRunModal')">Abrir dry-run</button>
                      </div>
                      <div class="state-card">
                        <h4>Aguardando aprovação</h4>
                        <p>Resposta da IA e envio de cobrança exigem confirmação humana do responsável.</p>
                        <button class="mini-btn" style="margin-top:10px" onclick="openDrawer('aiDrawer')">Aprovar</button>
                      </div>
                      <div class="state-card">
                        <h4>Sem permissão</h4>
                        <p>Faturas e documentos restritos são ocultados por papel do contato e vínculo com o serviço.</p>
                        <button class="mini-btn" style="margin-top:10px" onclick="togglePermission()">Simular</button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <aside>
                <div class="card">
                  <div class="card-head">
                    <div>
                      <h3>Aviso de segurança</h3>
                      <small>Exibido no portal externo.</small>
                    </div>
                    <span class="badge green">Ativo</span>
                  </div>
                  <div class="security-box">
                    Este link é pessoal, temporário e auditado. Não compartilhe com terceiros. O portal não mostra pareceres internos, estratégia jurídica, notas de precificação, riscos internos ou documentos sem autorização.
                  </div>
                </div>

                <div class="card" style="margin-top:12px">
                  <div class="card-head">
                    <div>
                      <h3>Dados do contato</h3>
                      <small>Pessoa jurídica, papel e consentimentos.</small>
                    </div>
                  </div>
                  <div class="context-row"><span>Cliente</span><strong>Cliente Demo Ltda.</strong></div>
                  <div class="context-row"><span>CNPJ demo</span><strong>00.000.000/0001-00</strong></div>
                  <div class="context-row"><span>Contato</span><strong>Marina Demo</strong></div>
                  <div class="context-row"><span>Papel</span><strong>Signatária e contato financeiro autorizado</strong></div>
                  <div class="context-row"><span>Consentimentos</span><strong>Portal, mensagens e upload seguro aceitos em 22/06/2026</strong></div>
                  <div class="context-row"><span>Conflitos</span><strong>Checagem demonstrativa sem bloqueio</strong></div>
                </div>

                <div class="card" style="margin-top:12px">
                  <div class="card-head">
                    <div>
                      <h3>Ações rápidas</h3>
                      <small>Uma ação principal por etapa.</small>
                    </div>
                  </div>
                  <div style="display:flex;flex-direction:column;gap:8px">
                    <button class="gold-btn" onclick="openDrawer('continueDrawer')">Continuar</button>
                    <button class="primary-btn" onclick="openDrawer('uploadDrawer')">Enviar documento</button>
                    <button class="ghost-btn" onclick="openDrawer('downloadDrawer')">Baixar autorizado</button>
                    <button class="ghost-btn" onclick="openModal('meetingModal')">Agendar reunião</button>
                    <button class="ghost-btn" onclick="openDrawer('questionDrawer')">Enviar dúvida</button>
                    <button class="ghost-btn" onclick="openDrawer('receiptDrawer')">Confirmar recebimento</button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>

        <aside class="side-panel">
          <div class="side-head">
            <div>
              <h3 id="previewTitle">Preview operacional</h3>
              <p id="previewSubtitle">Selecione documento, evento ou ação para ver fonte, vínculo, status, permissão e auditoria.</p>
            </div>
            <span class="badge blue">Contexto</span>
          </div>
          <div class="side-body">
            <div class="context-row"><span>Serviço</span><strong>SER-DEM-044 · revisão contratual empresarial</strong></div>
            <div class="context-row"><span>Responsável</span><strong>Equipe Empresarial Demo</strong></div>
            <div class="context-row"><span>Última atualização</span><strong>22/06/2026 10:31 · evento externo</strong></div>
            <div class="context-row"><span>Permissão</span><strong>Contato autorizado por link seguro</strong></div>
            <div class="context-row"><span>Dados ocultos</span><strong>Notas internas, margem, estratégia, conflitos sensíveis e tarefas internas</strong></div>
            <div class="warning-box">
              Toda ação sensível nesta tela abre confirmação visual com origem do dado e auditoria. Nada termina em toast solitário fingindo que resolveu a vida.
            </div>
            <div class="ai-box">
              IA contextual: resumo externo sugerido com base na timeline autorizada. A publicação exige aprovação humana e registra prompt, fonte e versão.
            </div>
          </div>
        </aside>
      </section>
    </main>
  </div>

  <div class="mobile-bottom">
    <button class="active" onclick="switchTab('timeline', document.querySelector('.tab'))">Status</button>
    <button onclick="switchTab('documents', document.querySelectorAll('.tab')[1])">Docs</button>
    <button onclick="openDrawer('uploadDrawer')">Enviar</button>
    <button onclick="openDrawer('questionDrawer')">Dúvida</button>
  </div>

  <div class="modal-backdrop" id="modalBackdrop" onclick="closeAll()"></div>
  <div class="drawer-backdrop" id="drawerBackdrop" onclick="closeAll()"></div>

  <section class="modal" id="newModal" aria-modal="true">
    <div class="modal-head">
      <div>
        <h3>Novo item do portal</h3>
        <p>Crie uma ação externa autorizada vinculada ao serviço demonstrativo.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="field">
          <label>Tipo</label>
          <select><option>Solicitação de documento</option><option>Mensagem externa</option><option>Fatura demonstrativa</option><option>Assinatura</option></select>
        </div>
        <div class="field">
          <label>Vínculo</label>
          <input value="SER-DEM-044 · Revisão contratual empresarial">
        </div>
      </div>
      <div class="field">
        <label>Descrição visível ao cliente</label>
        <textarea>Solicitamos o envio do documento societário demonstrativo para continuidade da análise externa.</textarea>
      </div>
      <div class="audit-card">Fonte: criação manual por operador demo · Permissão: responsável interno · Auditoria será registrada após confirmação.</div>
    </div>
    <div class="modal-foot">
      <button class="ghost-btn" onclick="closeAll()">Cancelar</button>
      <button class="gold-btn" onclick="confirmAction('Novo item publicado no dry-run','A ação externa foi criada em modo simulação e aguarda aprovação humana.', 'gold')">Criar em dry-run</button>
    </div>
  </section>

  <section class="modal" id="notificationsModal" aria-modal="true">
    <div class="modal-head">
      <div>
        <h3>Notificações do portal</h3>
        <p>Eventos recentes do link seguro e da fila de permissões.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="modal-body">
      <div class="message-list">
        <div class="message"><div class="message-head"><strong>Documento pendente</strong><span>18 min</span></div><p>Contato externo visualizou a solicitação, mas ainda não enviou o arquivo.</p></div>
        <div class="message"><div class="message-head"><strong>Assinatura</strong><span>42 min</span></div><p>Provedor demonstrativo aguardando confirmação manual antes de disparo.</p></div>
        <div class="message"><div class="message-head"><strong>Segurança</strong><span>Hoje</span></div><p>Nenhuma tentativa de acesso fora da lista de contatos autorizados.</p></div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="ghost-btn" onclick="closeAll()">Fechar</button>
      <button class="primary-btn" onclick="openDrawer('auditDrawer')">Ver auditoria</button>
    </div>
  </section>

  <section class="modal" id="meetingModal" aria-modal="true">
    <div class="modal-head">
      <div>
        <h3>Agendar reunião</h3>
        <p>Abre estado específico com horário, vínculo, fonte e confirmação humana.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="field">
          <label>Data demonstrativa</label>
          <input type="date" value="2026-06-24">
        </div>
        <div class="field">
          <label>Janela</label>
          <select><option>10:00 às 10:30</option><option>14:30 às 15:00</option><option>16:00 às 16:30</option></select>
        </div>
      </div>
      <div class="field">
        <label>Pauta visível</label>
        <textarea>Alinhar documentos pendentes, assinatura e próximos passos da revisão contratual empresarial.</textarea>
      </div>
      <div class="confirm-strip">Confirmação humana exigida: o convite só será enviado após validação do responsável interno. Fonte: calendário demonstrativo, sem integração real.</div>
    </div>
    <div class="modal-foot">
      <button class="ghost-btn" onclick="closeAll()">Cancelar</button>
      <button class="gold-btn" onclick="confirmAction('Reunião pré-agendada','Convite demonstrativo ficou aguardando aprovação humana do responsável.', 'gold')">Confirmar pré-agendamento</button>
    </div>
  </section>

  <section class="modal" id="dryRunModal" aria-modal="true">
    <div class="modal-head">
      <div>
        <h3>Dry-run de publicação do portal</h3>
        <p>Simulação do que o cliente externo verá antes da liberação do link.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="modal-body">
      <div class="state-grid">
        <div class="state-card"><h4>Visível</h4><p>Status do serviço, próxima etapa, documentos autorizados, faturas permitidas e mensagens externas.</p></div>
        <div class="state-card"><h4>Oculto</h4><p>Comentários internos, conflitos sensíveis, custos, tarefas internas, estratégia e versões não aprovadas.</p></div>
        <div class="state-card"><h4>Permissão</h4><p>Contato autorizado: Marina Demo · papel: signatária e financeiro externo.</p></div>
        <div class="state-card"><h4>Auditoria</h4><p>Publicação registrará operador, data, hash demonstrativo e versão do portal.</p></div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="ghost-btn" onclick="closeAll()">Fechar</button>
      <button class="gold-btn" onclick="confirmAction('Dry-run aprovado','A prévia foi marcada como aprovada para publicação manual.', 'green')">Aprovar prévia</button>
    </div>
  </section>

  <aside class="drawer" id="continueDrawer">
    <div class="drawer-head">
      <div>
        <h3>Continuar etapa</h3>
        <p>Próxima etapa do serviço com fonte, vínculo e confirmação humana.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="drawer-body">
      <div class="context-row"><span>Etapa atual</span><strong>Coleta documental externa</strong></div>
      <div class="context-row"><span>Próxima ação</span><strong>Validar documento enviado e liberar análise resumida</strong></div>
      <div class="context-row"><span>Fonte</span><strong>Timeline SER-DEM-044 · evento 3</strong></div>
      <div class="context-row"><span>Status</span><strong>Aguardando documento do cliente</strong></div>
      <div class="audit-card">Ao continuar, o sistema criará uma pendência interna de conferência. O cliente verá apenas “documento em validação”.</div>
      <div class="confirm-strip">Confirmação humana: esta ação altera o status externo do serviço.</div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeAll()">Cancelar</button>
      <button class="gold-btn" onclick="confirmAction('Etapa marcada para continuidade','Status externo ficará em validação documental após confirmação do responsável.', 'gold')">Confirmar continuidade</button>
    </div>
  </aside>

  <aside class="drawer" id="uploadDrawer">
    <div class="drawer-head">
      <div>
        <h3>Enviar documento seguro</h3>
        <p>Upload simulado com vínculo ao serviço, limite, permissão e auditoria.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="drawer-body">
      <div class="field">
        <label>Documento solicitado</label>
        <select><option>Cartão CNPJ demonstrativo</option><option>Última alteração contratual fictícia</option><option>Documento complementar autorizado</option></select>
      </div>
      <div class="field">
        <label>Arquivo</label>
        <input type="file">
      </div>
      <div class="field">
        <label>Observação para o escritório</label>
        <textarea>Encaminho o documento solicitado para continuidade da análise.</textarea>
      </div>
      <div class="context-row"><span>Valor máximo</span><strong>25 MB por arquivo · PDF, DOCX ou imagem</strong></div>
      <div class="context-row"><span>Vínculo</span><strong>SER-DEM-044 · etapa 3</strong></div>
      <div class="context-row"><span>Auditoria</span><strong>Contato, IP demonstrativo mascarado e hash do arquivo</strong></div>
      <div class="security-box">Arquivos enviados ficam visíveis apenas ao time autorizado e ao contato que enviou. O portal nunca expõe pasta interna.</div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeAll()">Cancelar</button>
      <button class="primary-btn" onclick="confirmAction('Documento recebido em validação','Upload demonstrativo vinculado ao serviço SER-DEM-044 com auditoria registrada.', 'green')">Enviar para validação</button>
    </div>
  </aside>

  <aside class="drawer" id="downloadDrawer">
    <div class="drawer-head">
      <div>
        <h3>Baixar arquivo autorizado</h3>
        <p>Download simulado com registro de fonte, permissão e confirmação de recebimento.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="drawer-body">
      <div class="context-row"><span>Arquivo</span><strong>Proposta_Juridica_Demonstrativa.pdf</strong></div>
      <div class="context-row"><span>Fonte</span><strong>Biblioteca externa do portal · versão aprovada</strong></div>
      <div class="context-row"><span>Permissão</span><strong>Contato autorizado por proposta PRP-DEM-2026-017</strong></div>
      <div class="context-row"><span>Status</span><strong>Disponível para baixa até expiração do link</strong></div>
      <div class="audit-card">O clique em baixar registrará evento demonstrativo, mas não faz chamada externa real.</div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeAll()">Cancelar</button>
      <button class="primary-btn" onclick="confirmAction('Download autorizado registrado','Arquivo demonstrativo marcado como baixado pelo contato externo.', 'blue')">Registrar baixa</button>
    </div>
  </aside>

  <aside class="drawer" id="questionDrawer">
    <div class="drawer-head">
      <div>
        <h3>Enviar dúvida</h3>
        <p>Mensagem externa vinculada ao serviço, com resposta auditável.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="drawer-body">
      <div class="field">
        <label>Assunto</label>
        <input value="Dúvida sobre formato do documento pendente">
      </div>
      <div class="field">
        <label>Mensagem</label>
        <textarea>Gostaria de confirmar se o documento pode ser enviado em PDF simples ou se precisa estar assinado digitalmente.</textarea>
      </div>
      <div class="context-row"><span>Vínculo</span><strong>SER-DEM-044 · etapa 3 · documentos</strong></div>
      <div class="context-row"><span>Visibilidade</span><strong>Contato externo e equipe responsável</strong></div>
      <div class="confirm-strip">A mensagem será registrada como comunicação externa e poderá ser respondida com apoio da IA somente após aprovação humana.</div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeAll()">Cancelar</button>
      <button class="gold-btn" onclick="confirmAction('Dúvida enviada','Mensagem demonstrativa registrada no canal externo do serviço.', 'gold')">Enviar dúvida</button>
    </div>
  </aside>

  <aside class="drawer" id="signatureDrawer">
    <div class="drawer-head">
      <div>
        <h3>Assinatura pendente</h3>
        <p>Fluxo simulado de assinatura com integração pendente e fallback manual.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="drawer-body">
      <div class="context-row"><span>Contrato</span><strong>Contrato_Demo_Prestacao_Servicos.pdf</strong></div>
      <div class="context-row"><span>Signatário</span><strong>Marina Demo · CPF demo ***.000.000-**</strong></div>
      <div class="context-row"><span>Status</span><strong>Integração pendente com provedor demonstrativo</strong></div>
      <div class="context-row"><span>Permissão</span><strong>Assinar e baixar versão externa</strong></div>
      <div class="warning-box">Integração pendente: o botão abaixo registra uma intenção de assinatura e cria tarefa interna para conferência. Não há assinatura real.</div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeAll()">Cancelar</button>
      <button class="gold-btn" onclick="confirmAction('Intenção de assinatura registrada','Tarefa interna criada para validar assinatura demonstrativa.', 'gold')">Registrar intenção</button>
    </div>
  </aside>

  <aside class="drawer" id="receiptDrawer">
    <div class="drawer-head">
      <div>
        <h3>Confirmar recebimento</h3>
        <p>Confirmação externa vinculada a proposta, fatura ou documento.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="drawer-body">
      <div class="field">
        <label>Item recebido</label>
        <select><option>Proposta Jurídica Demonstrativa</option><option>Fatura FAT-DEM-001</option><option>Solicitação de documento</option></select>
      </div>
      <div class="field">
        <label>Observação</label>
        <textarea>Confirmo o recebimento e ciência do item demonstrativo.</textarea>
      </div>
      <div class="context-row"><span>Fonte</span><strong>Portal externo · link seguro</strong></div>
      <div class="context-row"><span>Auditoria</span><strong>Data, contato, item, versão e vínculo</strong></div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeAll()">Cancelar</button>
      <button class="primary-btn" onclick="confirmAction('Recebimento confirmado','Recibo demonstrativo registrado e vinculado ao histórico do serviço.', 'green')">Confirmar recebimento</button>
    </div>
  </aside>

  <aside class="drawer" id="automationDrawer">
    <div class="drawer-head">
      <div>
        <h3>Fila de automações</h3>
        <p>Automações relacionadas ao portal, sempre com revisão humana quando sensíveis.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="drawer-body">
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-dot wait">1</div>
          <div>
            <div class="timeline-title">Lembrar cliente sobre documento pendente</div>
            <div class="timeline-meta">Agendado em dry-run · depende de aprovação humana</div>
          </div>
          <div class="timeline-actions"><button class="mini-btn" onclick="confirmAction('Lembrete aprovado','Mensagem demonstrativa ficou pronta para envio manual.', 'gold')">Aprovar</button></div>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot now">2</div>
          <div>
            <div class="timeline-title">Classificar upload recebido</div>
            <div class="timeline-meta">IA sugere tipo documental, mas não publica sem revisão</div>
          </div>
          <div class="timeline-actions"><button class="mini-btn" onclick="openDrawer('aiDrawer')">Revisar</button></div>
        </div>
      </div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeAll()">Fechar</button>
      <button class="primary-btn" onclick="confirmAction('Fila revisada','Auditoria da fila de automações atualizada.', 'blue')">Marcar revisada</button>
    </div>
  </aside>

  <aside class="drawer" id="aiDrawer">
    <div class="drawer-head">
      <div>
        <h3>IA contextual auditável</h3>
        <p>Resumo externo baseado apenas nos dados autorizados do portal.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="drawer-body">
      <div class="ai-box">
        Sugestão de resumo para o cliente: “Seu serviço está em coleta documental. A proposta foi recebida, o contrato demonstrativo está liberado para assinatura e falta o envio do cartão CNPJ demonstrativo para continuidade da análise.”
      </div>
      <div class="context-row"><span>Fontes</span><strong>Timeline externa, documentos autorizados e mensagens do portal</strong></div>
      <div class="context-row"><span>Excluído</span><strong>Notas internas, estratégia, risco, conflitos sensíveis e custos internos</strong></div>
      <div class="context-row"><span>Status</span><strong>Aguardando aprovação humana</strong></div>
      <div class="confirm-strip">A IA não envia mensagem, não altera status e não libera documento sem confirmação do responsável.</div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeAll()">Cancelar</button>
      <button class="gold-btn" onclick="confirmAction('Resumo da IA aprovado','Resumo demonstrativo liberado para uso externo com trilha de auditoria.', 'gold')">Aprovar resumo</button>
    </div>
  </aside>

  <aside class="drawer" id="auditDrawer">
    <div class="drawer-head">
      <div>
        <h3>Trilha de auditoria</h3>
        <p>Histórico de ações externas e administrativas relacionadas ao serviço.</p>
      </div>
      <button class="icon-btn" onclick="closeAll()">×</button>
    </div>
    <div class="drawer-body">
      <div class="timeline">
        <div class="timeline-item"><div class="timeline-dot done">✓</div><div><div class="timeline-title">Link seguro gerado</div><div class="timeline-meta">22/06/2026 09:12 · Operador demo · validade: 8 dias</div></div></div>
        <div class="timeline-item"><div class="timeline-dot done">✓</div><div><div class="timeline-title">Contato confirmou recebimento</div><div class="timeline-meta">22/06/2026 09:41 · marina@cliente-demo.test · IP mascarado 000.000.*.*</div></div></div>
        <div class="timeline-item"><div class="timeline-dot now">!</div><div><div class="timeline-title">Documento pendente visualizado</div><div class="timeline-meta">22/06/2026 10:13 · aguardando upload externo</div></div></div>
      </div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" onclick="closeAll()">Fechar</button>
      <button class="primary-btn" onclick="confirmAction('Auditoria exportada em dry-run','Relatório demonstrativo preparado sem download real.', 'blue')">Preparar relatório</button>
    </div>
  </aside>

  <div class="toast-area" id="toastArea"></div>

  <script>
    const drawers = document.querySelectorAll('.drawer');
    const modals = document.querySelectorAll('.modal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const drawerBackdrop = document.getElementById('drawerBackdrop');

    function toggleSidebar(){
      document.getElementById('sidebar').classList.toggle('open');
    }

    function openModal(id){
      closeAll();
      modalBackdrop.classList.add('open');
      document.getElementById(id).classList.add('open');
    }

    function openDrawer(id){
      closeAll();
      drawerBackdrop.classList.add('open');
      document.getElementById(id).classList.add('open');
    }

    function closeAll(){
      modals.forEach(m => m.classList.remove('open'));
      drawers.forEach(d => d.classList.remove('open'));
      modalBackdrop.classList.remove('open');
      drawerBackdrop.classList.remove('open');
      document.getElementById('sidebar').classList.remove('open');
    }

    function switchTab(name, button){
      document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
      document.getElementById('tab-' + name).classList.add('active');
      document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
      if(button && button.classList.contains('tab')){
        button.classList.add('active');
      } else {
        const indexMap = {timeline:0, documents:1, contracts:2, invoices:3, messages:4, states:5};
        const tabs = document.querySelectorAll('.tab');
        if(tabs[indexMap[name]]) tabs[indexMap[name]].classList.add('active');
      }
      document.querySelectorAll('.mobile-bottom button').forEach(b => b.classList.remove('active'));
    }

    function openPreview(title, subtitle, audit){
      document.getElementById('previewTitle').textContent = title;
      document.getElementById('previewSubtitle').textContent = subtitle;
      const side = document.querySelector('.side-body');
      const previewAudit = document.createElement('div');
      previewAudit.className = 'notice';
      previewAudit.innerHTML = '<div></div><div><strong>Preview atualizado</strong><span>' + audit + '</span></div>';
      const area = document.getElementById('toastArea');
      area.appendChild(previewAudit);
      setTimeout(() => previewAudit.remove(), 4200);
    }

    function filterDocs(){
      const value = document.getElementById('docFilter').value.toLowerCase().trim();
      const rows = document.querySelectorAll('#docTable tbody tr');
      let visible = 0;
      rows.forEach(row => {
        const match = row.dataset.search.includes(value) || row.textContent.toLowerCase().includes(value);
        row.style.display = match ? '' : 'none';
        if(match) visible++;
      });
      document.getElementById('filterEmpty').classList.toggle('active', visible === 0);
    }

    function resetFilter(){
      document.getElementById('docFilter').value = '';
      filterDocs();
    }

    function togglePermission(){
      const screen = document.getElementById('permissionScreen');
      screen.classList.toggle('active');
      switchTab('timeline', document.querySelectorAll('.tab')[0]);
      confirmAction(
        screen.classList.contains('active') ? 'Modo sem permissão ativado' : 'Permissão demonstrativa restaurada',
        screen.classList.contains('active') ? 'Faturas e anexos restritos ficam ocultos para o contato externo.' : 'Contato voltou ao papel de signatário e financeiro autorizado.',
        screen.classList.contains('active') ? 'red' : 'green'
      );
    }

    function batchConfirm(){
      confirmAction('Confirmação em lote preparada','Documentos visíveis foram marcados para confirmação humana antes de alterar o portal externo.', 'gold');
      openDrawer('receiptDrawer');
    }

    function simulateRecoverableError(){
      confirmAction('Erro recuperável simulado','A integração demonstrativa falhou, mas a tela preserva tentativa manual, logs e reprocessamento.', 'red');
      openDrawer('automationDrawer');
    }

    function globalSearchHint(){
      const input = document.getElementById('globalSearch').value.trim();
      if(input.length > 2){
        document.getElementById('previewTitle').textContent = 'Busca global: ' + input;
        document.getElementById('previewSubtitle').textContent = 'Resultado simulado limitado a itens autorizados do Portal do Cliente.';
      }
    }

    function confirmAction(title, message, type){
      closeAll();
      const notice = document.createElement('div');
      notice.className = 'notice ' + (type || '');
      notice.innerHTML = '<div></div><div><strong>' + title + '</strong><span>' + message + '</span></div>';
      document.getElementById('toastArea').appendChild(notice);
      setTimeout(() => notice.remove(), 5200);
      document.getElementById('previewTitle').textContent = title;
      document.getElementById('previewSubtitle').textContent = message + ' Fonte: ação demonstrativa · vínculo SER-DEM-044 · auditoria atualizada.';
    }

    let seconds = 1458;
    setInterval(() => {
      seconds++;
      const h = String(Math.floor(seconds/3600)).padStart(2,'0');
      const m = String(Math.floor((seconds%3600)/60)).padStart(2,'0');
      const s = String(seconds%60).padStart(2,'0');
      document.getElementById('timer').textContent = h + ':' + m + ':' + s;
    }, 1000);

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape') closeAll();
    });
  </script>
</body>
</html>
```
