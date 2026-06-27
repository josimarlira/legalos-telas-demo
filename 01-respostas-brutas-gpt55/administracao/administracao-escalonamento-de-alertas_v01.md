URL: https://chatgpt.com/c/6a3977a7-6b1c-83e9-a01f-efb9120f6958
TITLE: Escalonamento de alertas
NUMBER: 151
SLUG: administracao-escalonamento-de-alertas

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS · Administração · Escalonamento de alertas</title>
  <style>
    :root{
      --navy:#07111f;
      --navy-2:#0a1728;
      --graphite:#10151d;
      --panel:#111a27;
      --panel-2:#0d1522;
      --line:rgba(255,255,255,.095);
      --line-strong:rgba(255,255,255,.16);
      --text:#edf4ff;
      --muted:#92a2b7;
      --soft:#c8d2e0;
      --gold:#c5a021;
      --gold-2:#f0d36f;
      --blue:#3b82f6;
      --blue-2:#60a5fa;
      --green:#22c55e;
      --yellow:#eab308;
      --red:#ef4444;
      --purple:#a855f7;
      --shadow:0 22px 70px rgba(0,0,0,.38);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:282px;
      --topbar:74px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html{height:100%;scroll-behavior:smooth}
    body{
      margin:0;
      min-height:100%;
      background:
        radial-gradient(circle at top left, rgba(197,160,33,.12), transparent 30%),
        radial-gradient(circle at 76% 0%, rgba(59,130,246,.13), transparent 30%),
        linear-gradient(135deg, #050a12 0%, var(--navy) 44%, #0c1017 100%);
      color:var(--text);
      font-family:var(--font);
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    button:disabled{cursor:not-allowed;opacity:.5}
    a{color:inherit;text-decoration:none}

    .app{
      min-height:100vh;
      display:grid;
      grid-template-columns:var(--sidebar) minmax(0,1fr);
    }

    .sidebar{
      position:fixed;
      inset:0 auto 0 0;
      width:var(--sidebar);
      background:linear-gradient(180deg, rgba(9,18,32,.98), rgba(8,12,20,.98));
      border-right:1px solid var(--line);
      padding:20px 16px;
      z-index:30;
      display:flex;
      flex-direction:column;
      gap:18px;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:6px 8px 18px;
      border-bottom:1px solid var(--line);
    }

    .brand-mark{
      width:42px;
      height:42px;
      border-radius:14px;
      background:
        linear-gradient(135deg, rgba(197,160,33,.95), rgba(59,130,246,.7)),
        linear-gradient(180deg,#14213a,#0a1728);
      box-shadow:0 14px 34px rgba(197,160,33,.13);
      display:grid;
      place-items:center;
      color:#07111f;
      font-weight:900;
      letter-spacing:-.08em;
    }

    .brand h1{
      margin:0;
      font-size:16px;
      letter-spacing:.02em;
      line-height:1.05;
    }

    .brand span{
      display:block;
      margin-top:4px;
      color:var(--muted);
      font-size:11px;
      letter-spacing:.12em;
      text-transform:uppercase;
    }

    .nav-section{
      display:flex;
      flex-direction:column;
      gap:6px;
    }

    .nav-label{
      color:#718098;
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.16em;
      padding:0 10px 4px;
    }

    .nav-item{
      display:flex;
      align-items:center;
      gap:10px;
      min-height:38px;
      padding:9px 10px;
      border-radius:12px;
      color:#b8c4d6;
      border:1px solid transparent;
    }

    .nav-item:hover{
      background:rgba(255,255,255,.045);
      color:var(--text);
    }

    .nav-item.active{
      color:var(--text);
      background:linear-gradient(90deg, rgba(197,160,33,.16), rgba(59,130,246,.09));
      border-color:rgba(197,160,33,.25);
      box-shadow:inset 3px 0 0 var(--gold);
    }

    .nav-ico{
      width:22px;
      height:22px;
      border-radius:8px;
      display:grid;
      place-items:center;
      background:rgba(255,255,255,.055);
      color:var(--gold-2);
      font-size:13px;
      flex:0 0 auto;
    }

    .sidebar-foot{
      margin-top:auto;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:13px;
    }

    .sidebar-foot strong{
      display:block;
      font-size:13px;
      margin-bottom:6px;
    }

    .sidebar-foot p{
      margin:0;
      color:var(--muted);
      font-size:12px;
      line-height:1.45;
    }

    .main{
      grid-column:2;
      min-width:0;
    }

    .topbar{
      position:sticky;
      top:0;
      height:var(--topbar);
      z-index:25;
      background:rgba(7,17,31,.84);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      gap:14px;
      padding:12px 22px;
    }

    .mobile-menu{
      display:none;
      width:42px;
      height:42px;
      border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--text);
    }

    .search{
      flex:1;
      min-width:220px;
      position:relative;
    }

    .search input{
      width:100%;
      height:44px;
      border-radius:14px;
      border:1px solid var(--line);
      outline:none;
      background:rgba(255,255,255,.045);
      color:var(--text);
      padding:0 14px 0 42px;
    }

    .search:before{
      content:"⌕";
      position:absolute;
      left:15px;
      top:8px;
      color:var(--muted);
      font-size:22px;
    }

    .top-actions{
      display:flex;
      align-items:center;
      gap:10px;
      min-width:max-content;
    }

    .btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--text);
      min-height:40px;
      border-radius:13px;
      padding:9px 13px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      transition:.18s ease;
      white-space:nowrap;
    }

    .btn:hover{
      transform:translateY(-1px);
      border-color:rgba(197,160,33,.34);
      background:rgba(255,255,255,.075);
    }

    .btn.primary{
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(174,135,22,.92));
      color:#10151d;
      border-color:rgba(240,211,111,.7);
      font-weight:800;
    }

    .btn.blue{
      background:linear-gradient(135deg, rgba(59,130,246,.96), rgba(37,99,235,.84));
      border-color:rgba(96,165,250,.6);
      color:white;
      font-weight:700;
    }

    .btn.danger{
      border-color:rgba(239,68,68,.34);
      color:#fecaca;
      background:rgba(239,68,68,.08);
    }

    .btn.ghost{
      background:transparent;
    }

    .icon-btn{
      width:42px;
      height:42px;
      padding:0;
      position:relative;
    }

    .dot{
      width:8px;
      height:8px;
      border-radius:999px;
      background:var(--green);
      box-shadow:0 0 0 4px rgba(34,197,94,.13);
      display:inline-block;
    }

    .notify-dot{
      position:absolute;
      top:8px;
      right:8px;
      width:9px;
      height:9px;
      border-radius:999px;
      background:var(--red);
      border:2px solid var(--navy);
    }

    .timer{
      border:1px solid rgba(197,160,33,.26);
      color:#f7e6a6;
      background:rgba(197,160,33,.08);
      padding:10px 12px;
      border-radius:13px;
      font-size:13px;
    }

    .user-chip{
      display:flex;
      align-items:center;
      gap:10px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      padding:7px 10px 7px 7px;
      border-radius:999px;
    }

    .avatar{
      width:30px;
      height:30px;
      border-radius:999px;
      background:linear-gradient(135deg, var(--blue), var(--gold));
      display:grid;
      place-items:center;
      font-size:12px;
      font-weight:900;
      color:#07111f;
    }

    .content{
      padding:24px;
      max-width:1680px;
      margin:0 auto;
    }

    .breadcrumb{
      color:var(--muted);
      font-size:13px;
      display:flex;
      align-items:center;
      gap:8px;
      margin-bottom:16px;
    }

    .page-head{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }

    .page-title h2{
      margin:0;
      font-size:30px;
      letter-spacing:-.04em;
      line-height:1.08;
    }

    .page-title p{
      margin:10px 0 0;
      color:var(--muted);
      max-width:900px;
      line-height:1.5;
      font-size:14px;
    }

    .badges{
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin-top:14px;
    }

    .badge{
      display:inline-flex;
      align-items:center;
      gap:7px;
      padding:6px 9px;
      border-radius:999px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#c8d2e0;
      font-size:12px;
      white-space:nowrap;
    }

    .badge.green{border-color:rgba(34,197,94,.28);background:rgba(34,197,94,.09);color:#bbf7d0}
    .badge.yellow{border-color:rgba(234,179,8,.34);background:rgba(234,179,8,.09);color:#fef3c7}
    .badge.red{border-color:rgba(239,68,68,.34);background:rgba(239,68,68,.08);color:#fecaca}
    .badge.purple{border-color:rgba(168,85,247,.36);background:rgba(168,85,247,.09);color:#e9d5ff}
    .badge.blue{border-color:rgba(59,130,246,.34);background:rgba(59,130,246,.09);color:#bfdbfe}
    .badge.gold{border-color:rgba(197,160,33,.38);background:rgba(197,160,33,.09);color:#f7e6a6}

    .head-actions{
      display:flex;
      gap:10px;
      flex-wrap:wrap;
      justify-content:flex-end;
    }

    .admin-tabs{
      display:flex;
      gap:8px;
      padding:8px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:18px;
      overflow:auto;
      margin-bottom:18px;
    }

    .tab-btn{
      border:1px solid transparent;
      background:transparent;
      color:var(--muted);
      padding:9px 12px;
      border-radius:12px;
      white-space:nowrap;
      display:inline-flex;
      gap:8px;
      align-items:center;
    }

    .tab-btn.active{
      color:var(--text);
      background:rgba(197,160,33,.11);
      border-color:rgba(197,160,33,.28);
    }

    .grid{
      display:grid;
      grid-template-columns:minmax(0,1.58fr) minmax(360px,.82fr);
      gap:18px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg, rgba(17,26,39,.92), rgba(11,18,30,.92));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }

    .panel.flat{box-shadow:none}
    .panel-head{
      padding:16px 17px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
    }

    .panel-head h3{
      margin:0;
      font-size:15px;
      letter-spacing:-.01em;
    }

    .panel-head p{
      margin:5px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.4;
    }

    .panel-body{padding:16px 17px}
    .status-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:18px;
    }

    .metric{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:13px;
      min-height:104px;
    }

    .metric small{
      color:var(--muted);
      display:block;
      font-size:12px;
    }

    .metric strong{
      display:block;
      margin-top:9px;
      font-size:25px;
      letter-spacing:-.04em;
    }

    .metric span{
      display:block;
      margin-top:6px;
      color:#b9c5d8;
      font-size:12px;
      line-height:1.35;
    }

    .split{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
    }

    .form-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }

    .field{
      display:flex;
      flex-direction:column;
      gap:7px;
    }

    .field.full{grid-column:1/-1}

    label{
      color:#c8d2e0;
      font-size:12px;
      font-weight:650;
    }

    input,select,textarea{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--text);
      border-radius:12px;
      min-height:42px;
      padding:10px 11px;
      outline:none;
    }

    select option{background:#101827;color:var(--text)}
    textarea{resize:vertical;min-height:86px}
    input:focus,select:focus,textarea:focus{
      border-color:rgba(197,160,33,.48);
      box-shadow:0 0 0 4px rgba(197,160,33,.08);
    }

    .hint{
      font-size:11px;
      color:var(--muted);
      line-height:1.35;
    }

    .switch-row{
      display:flex;
      justify-content:space-between;
      gap:14px;
      align-items:center;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:14px;
      padding:12px;
    }

    .switch-row strong{font-size:13px;display:block}
    .switch-row span{font-size:12px;color:var(--muted);display:block;margin-top:3px;line-height:1.35}

    .switch{
      width:48px;
      height:28px;
      border-radius:999px;
      background:rgba(255,255,255,.12);
      border:1px solid var(--line);
      padding:3px;
      flex:0 0 auto;
      position:relative;
    }

    .switch:after{
      content:"";
      width:20px;
      height:20px;
      border-radius:999px;
      background:#cbd5e1;
      position:absolute;
      left:3px;
      top:3px;
      transition:.18s ease;
    }

    .switch.on{
      background:rgba(34,197,94,.24);
      border-color:rgba(34,197,94,.36);
    }

    .switch.on:after{
      left:23px;
      background:#dcfce7;
    }

    .table-tools{
      display:flex;
      gap:10px;
      align-items:center;
      justify-content:space-between;
      margin-bottom:12px;
      flex-wrap:wrap;
    }

    .filters{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
    }

    .mini-input{
      min-height:38px;
      width:210px;
      border-radius:11px;
      font-size:13px;
    }

    .table-wrap{
      overflow:auto;
      border:1px solid var(--line);
      border-radius:16px;
      background:rgba(255,255,255,.025);
    }

    table{
      border-collapse:collapse;
      width:100%;
      min-width:910px;
    }

    th,td{
      text-align:left;
      border-bottom:1px solid var(--line);
      padding:11px 12px;
      vertical-align:middle;
      font-size:13px;
    }

    th{
      color:#8f9db1;
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.11em;
      background:rgba(255,255,255,.035);
      position:sticky;
      top:0;
      z-index:1;
    }

    tr:last-child td{border-bottom:0}
    tr{
      transition:.15s ease;
    }

    tbody tr:hover{
      background:rgba(255,255,255,.035);
    }

    tbody tr.selected{
      background:rgba(197,160,33,.08);
      box-shadow:inset 3px 0 0 var(--gold);
    }

    .check{
      width:17px;
      height:17px;
      accent-color:#c5a021;
    }

    .rule-name{
      display:flex;
      flex-direction:column;
      gap:3px;
    }

    .rule-name strong{font-size:13px}
    .rule-name span{font-size:12px;color:var(--muted)}

    .row-actions{
      display:flex;
      gap:6px;
    }

    .tiny{
      min-height:30px;
      padding:6px 8px;
      border-radius:10px;
      font-size:12px;
    }

    .side-stack{
      display:flex;
      flex-direction:column;
      gap:18px;
      position:sticky;
      top:92px;
    }

    .preview-title{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
      margin-bottom:14px;
    }

    .preview-title h3{
      margin:0;
      font-size:16px;
      letter-spacing:-.02em;
    }

    .preview-title p{
      margin:6px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.45;
    }

    .kv{
      display:grid;
      grid-template-columns:120px minmax(0,1fr);
      gap:9px 12px;
      padding:12px 0;
      border-bottom:1px solid var(--line);
      font-size:13px;
    }

    .kv:last-child{border-bottom:0}
    .kv span{color:var(--muted)}
    .kv strong{color:#e7edf8;font-weight:650}

    .secret{
      display:inline-flex;
      align-items:center;
      gap:8px;
      padding:6px 8px;
      border-radius:999px;
      background:rgba(255,255,255,.045);
      border:1px solid var(--line);
      font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      color:#dbeafe;
      font-size:12px;
    }

    .timeline{
      display:flex;
      flex-direction:column;
      gap:10px;
    }

    .log{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:14px;
      padding:11px;
      position:relative;
    }

    .log:before{
      content:"";
      position:absolute;
      left:-1px;
      top:13px;
      bottom:13px;
      width:3px;
      border-radius:999px;
      background:var(--blue);
    }

    .log.warn:before{background:var(--yellow)}
    .log.danger:before{background:var(--red)}
    .log.ok:before{background:var(--green)}
    .log.purple:before{background:var(--purple)}

    .log strong{
      display:block;
      font-size:13px;
    }

    .log p{
      color:var(--muted);
      font-size:12px;
      margin:5px 0 0;
      line-height:1.45;
    }

    .simulation{
      border:1px solid rgba(168,85,247,.28);
      background:linear-gradient(180deg, rgba(168,85,247,.1), rgba(59,130,246,.055));
      border-radius:16px;
      padding:14px;
      display:none;
      margin-top:12px;
    }

    .simulation.show{display:block}

    .sim-flow{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:9px;
      margin-top:12px;
    }

    .sim-step{
      border:1px solid var(--line);
      background:rgba(7,17,31,.54);
      border-radius:14px;
      padding:10px;
      min-height:84px;
    }

    .sim-step small{color:var(--muted);font-size:11px}
    .sim-step strong{display:block;margin-top:6px;font-size:13px}
    .sim-step span{display:block;margin-top:4px;color:#b9c5d8;font-size:11px;line-height:1.35}

    .state-box{
      display:none;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:16px;
      margin-bottom:18px;
    }

    .state-box.show{display:block}
    .state-box h3{margin:0 0 8px;font-size:15px}
    .state-box p{margin:0;color:var(--muted);font-size:13px;line-height:1.45}

    .skeleton-lines{
      display:grid;
      gap:10px;
      margin-top:12px;
    }

    .sk{
      height:16px;
      border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.13), rgba(255,255,255,.06));
      background-size:220% 100%;
      animation:shimmer 1.2s infinite;
    }

    @keyframes shimmer{
      0%{background-position:100% 0}
      100%{background-position:-100% 0}
    }

    .empty-illustration{
      width:58px;
      height:58px;
      border-radius:18px;
      display:grid;
      place-items:center;
      background:rgba(197,160,33,.1);
      border:1px solid rgba(197,160,33,.22);
      color:#f7e6a6;
      font-size:26px;
      margin-bottom:10px;
    }

    .drawer-backdrop,.modal-backdrop{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.58);
      z-index:60;
      opacity:0;
      pointer-events:none;
      transition:.18s ease;
    }

    .drawer-backdrop.open,.modal-backdrop.open{
      opacity:1;
      pointer-events:auto;
    }

    .drawer{
      position:fixed;
      top:0;
      right:0;
      bottom:0;
      width:min(560px,100vw);
      background:linear-gradient(180deg,#101a2a,#090f19);
      border-left:1px solid var(--line-strong);
      z-index:70;
      transform:translateX(102%);
      transition:.22s ease;
      display:flex;
      flex-direction:column;
      box-shadow:-24px 0 80px rgba(0,0,0,.44);
    }

    .drawer.open{transform:translateX(0)}
    .drawer-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:12px;
      align-items:flex-start;
    }

    .drawer-head h3{margin:0;font-size:18px}
    .drawer-head p{margin:7px 0 0;color:var(--muted);font-size:13px;line-height:1.45}
    .drawer-body{padding:18px;overflow:auto;display:flex;flex-direction:column;gap:14px}
    .drawer-foot{
      margin-top:auto;
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:flex-end;
      gap:10px;
      background:rgba(7,17,31,.7);
    }

    .modal{
      position:fixed;
      left:50%;
      top:50%;
      width:min(560px,calc(100vw - 28px));
      transform:translate(-50%,-46%) scale(.98);
      opacity:0;
      pointer-events:none;
      z-index:80;
      background:linear-gradient(180deg,#121d2e,#0a101b);
      border:1px solid var(--line-strong);
      border-radius:22px;
      box-shadow:0 30px 100px rgba(0,0,0,.55);
      overflow:hidden;
      transition:.18s ease;
    }

    .modal.open{
      transform:translate(-50%,-50%) scale(1);
      opacity:1;
      pointer-events:auto;
    }

    .modal-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:12px;
    }

    .modal-head h3{margin:0;font-size:18px}
    .modal-head p{margin:7px 0 0;color:var(--muted);font-size:13px;line-height:1.45}
    .modal-body{padding:18px}
    .modal-foot{
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:flex-end;
      gap:10px;
    }

    .close{
      width:36px;
      height:36px;
      border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:var(--text);
      flex:0 0 auto;
    }

    .approval-card{
      border:1px solid rgba(234,179,8,.3);
      background:rgba(234,179,8,.08);
      border-radius:16px;
      padding:13px;
      display:flex;
      gap:12px;
      align-items:flex-start;
    }

    .approval-card strong{font-size:13px}
    .approval-card p{font-size:12px;color:#fef3c7;margin:5px 0 0;line-height:1.45}

    .ia-card{
      border:1px solid rgba(96,165,250,.24);
      background:linear-gradient(135deg, rgba(59,130,246,.09), rgba(197,160,33,.055));
      border-radius:16px;
      padding:14px;
    }

    .ia-card h4{
      margin:0 0 7px;
      font-size:14px;
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:10px;
    }

    .ia-card p{
      margin:0;
      color:#cbd5e1;
      font-size:12px;
      line-height:1.5;
    }

    .permission-wall{
      display:none;
      border:1px solid rgba(239,68,68,.32);
      background:rgba(239,68,68,.08);
      color:#fecaca;
      border-radius:16px;
      padding:14px;
      margin-top:12px;
    }

    .permission-wall.show{display:block}

    .footer-note{
      color:var(--muted);
      font-size:12px;
      line-height:1.45;
      margin-top:14px;
    }

    .bottom-sheet{
      display:none;
    }

    @media (max-width:1180px){
      :root{--sidebar:236px}
      .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .grid{grid-template-columns:1fr}
      .side-stack{position:static}
      .sim-flow{grid-template-columns:repeat(2,minmax(0,1fr))}
      .page-head{grid-template-columns:1fr}
      .head-actions{justify-content:flex-start}
    }

    @media (max-width:760px){
      .app{display:block}
      .sidebar{
        transform:translateX(-104%);
        transition:.2s ease;
        width:min(320px,88vw);
      }
      .sidebar.open{transform:translateX(0)}
      .main{grid-column:1}
      .topbar{
        height:auto;
        min-height:66px;
        padding:10px 12px;
        gap:8px;
      }
      .mobile-menu{display:grid;place-items:center}
      .search{min-width:0}
      .search input{height:40px}
      .top-actions .timer,
      .top-actions .user-chip,
      .top-actions .hide-mobile{
        display:none;
      }
      .content{padding:16px 12px 88px}
      .page-title h2{font-size:24px}
      .status-grid{grid-template-columns:1fr}
      .form-grid,.split{grid-template-columns:1fr}
      .field.full{grid-column:auto}
      .panel-head{align-items:flex-start;flex-direction:column}
      .admin-tabs{border-radius:14px}
      table{min-width:820px}
      .drawer{
        width:100vw;
        border-left:0;
      }
      .modal{
        width:calc(100vw - 22px);
      }
      .sim-flow{grid-template-columns:1fr}
      .kv{grid-template-columns:1fr;gap:4px}
      .bottom-sheet{
        position:fixed;
        left:10px;
        right:10px;
        bottom:10px;
        z-index:40;
        display:flex;
        gap:8px;
        padding:9px;
        background:rgba(7,17,31,.94);
        border:1px solid var(--line);
        border-radius:18px;
        backdrop-filter:blur(16px);
        box-shadow:0 14px 40px rgba(0,0,0,.35);
      }
      .bottom-sheet .btn{
        flex:1;
        padding:9px;
        font-size:12px;
      }
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-mark">LO</div>
        <div>
          <h1>LegalOS</h1>
          <span>Administração</span>
        </div>
      </div>

      <nav class="nav-section" aria-label="Navegação principal">
        <div class="nav-label">Central</div>
        <a class="nav-item" href="#"><span class="nav-ico">⌁</span>Minha área</a>
        <a class="nav-item" href="#"><span class="nav-ico">◷</span>Agenda do dia</a>
        <a class="nav-item" href="#"><span class="nav-ico">◇</span>Avisos</a>
        <a class="nav-item" href="#"><span class="nav-ico">⚙</span>Automações pendentes</a>
      </nav>

      <nav class="nav-section" aria-label="Módulos">
        <div class="nav-label">Módulos</div>
        <a class="nav-item" href="#"><span class="nav-ico">P</span>Pessoas</a>
        <a class="nav-item" href="#"><span class="nav-ico">Pr</span>Processos</a>
        <a class="nav-item" href="#"><span class="nav-ico">D</span>Documentos</a>
        <a class="nav-item" href="#"><span class="nav-ico">C</span>Contratos</a>
        <a class="nav-item" href="#"><span class="nav-ico">R$</span>Financeiro</a>
        <a class="nav-item active" href="#"><span class="nav-ico">A</span>Administração</a>
      </nav>

      <nav class="nav-section" aria-label="Administração interna">
        <div class="nav-label">Configurações</div>
        <a class="nav-item" href="#"><span class="nav-ico">U</span>Usuários e equipes</a>
        <a class="nav-item" href="#"><span class="nav-ico">2F</span>Segurança e 2FA</a>
        <a class="nav-item" href="#"><span class="nav-ico">IN</span>Integrações</a>
        <a class="nav-item active" href="#"><span class="nav-ico">AL</span>Escalonamento de alertas</a>
      </nav>

      <div class="sidebar-foot">
        <strong>Operação auditável</strong>
        <p>Alterações críticas exigem dry-run, responsável, fonte e trilha de aprovação. Nada de botão mágico fazendo sumir responsabilidade.</p>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="mobile-menu" id="mobileMenu" aria-label="Abrir menu">☰</button>

        <div class="search">
          <input id="globalSearch" type="search" placeholder="Buscar regra, responsável, integração, log ou permissão...">
        </div>

        <div class="top-actions">
          <button class="btn primary hide-mobile" id="topNewBtn">+ Novo</button>
          <div class="timer" id="timer">03:42:18</div>
          <button class="btn icon-btn hide-mobile" id="notificationBtn" aria-label="Notificações">🔔<span class="notify-dot"></span></button>
          <button class="btn icon-btn hide-mobile" id="queueBtn" aria-label="Fila de automações">⟲</button>
          <button class="btn hide-mobile" id="integrationStatusBtn"><span class="dot"></span> Integrações</button>
          <button class="btn blue" id="iaBtn">IA contextual</button>
          <div class="user-chip">
            <div class="avatar">MD</div>
            <span>Maria Demo</span>
          </div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Escalonamento de alertas</strong>
        </div>

        <div class="page-head">
          <div class="page-title">
            <h2>Escalonamento de alertas</h2>
            <p>Configure como prazos críticos, falhas de integração, riscos de segurança, custos excedidos e rotinas pendentes sobem de nível entre responsáveis, sócios gestores, compliance e DPO. Cada teste preserva fonte, vínculo, permissão e auditoria.</p>
            <div class="badges">
              <span class="badge green">● 12 regras ativas</span>
              <span class="badge yellow">● 2 aguardando aprovação</span>
              <span class="badge purple">● Dry-run habilitado</span>
              <span class="badge blue">● Webhook de alertas conectado</span>
              <span class="badge gold">Auditoria 180 dias</span>
            </div>
          </div>

          <div class="head-actions">
            <button class="btn" id="logsBtn">Ver logs</button>
            <button class="btn" id="exportBtn">Exportar auditoria</button>
            <button class="btn blue" id="simulateBtn">Simular</button>
            <button class="btn primary" id="addRuleBtn">Adicionar regra</button>
          </div>
        </div>

        <div class="admin-tabs" role="tablist" aria-label="Navegação administrativa">
          <button class="tab-btn active" data-tab="rules">Matriz de escalonamento</button>
          <button class="tab-btn" data-tab="config">Configuração geral</button>
          <button class="tab-btn" data-tab="dryrun">Teste dry-run</button>
          <button class="tab-btn" data-tab="logs">Logs e auditoria</button>
          <button class="tab-btn" data-tab="permissions">Permissões</button>
          <button class="tab-btn" data-tab="help">Ajuda contextual</button>
        </div>

        <div class="state-box" id="loadingState">
          <h3>Carregando política de escalonamento</h3>
          <p>Buscando regras, responsáveis, certificados mascarados e últimos testes. Esta prévia evita salvar configuração cega — porque “depois a gente vê” é o primo rico do incidente.</p>
          <div class="skeleton-lines">
            <div class="sk" style="width:92%"></div>
            <div class="sk" style="width:74%"></div>
            <div class="sk" style="width:84%"></div>
          </div>
        </div>

        <div class="state-box" id="emptyState">
          <div class="empty-illustration">＋</div>
          <h3>Nenhuma regra configurada neste escopo</h3>
          <p>Use “Adicionar regra” para criar um fluxo com gatilho, responsável inicial, níveis de escalonamento, limite de custo e confirmação humana para ações críticas.</p>
        </div>

        <div class="state-box" id="noResultState">
          <h3>Filtro sem resultado</h3>
          <p>Nenhuma regra encontrada para o termo informado. Experimente buscar por “prazo”, “integração”, “financeiro”, “DPO” ou limpar o filtro.</p>
        </div>

        <div class="state-box" id="errorState">
          <h3>Erro recuperável na integração de alertas</h3>
          <p>O canal “Webhook Operacional Demo” respondeu com atraso. A regra continua preservada, mas o envio externo ficará pendente até novo teste.</p>
          <button class="btn blue tiny" id="retryBtn">Reexecutar teste</button>
        </div>

        <div class="grid">
          <section>
            <div class="status-grid">
              <div class="metric">
                <small>Regras com aprovação humana</small>
                <strong>9/12</strong>
                <span>3 regras apenas notificam; nenhuma executa revogação automática.</span>
              </div>
              <div class="metric">
                <small>Tempo médio de escalonamento</small>
                <strong>18min</strong>
                <span>Meta interna: até 30min para alertas de risco alto.</span>
              </div>
              <div class="metric">
                <small>Falhas no último teste</small>
                <strong>1</strong>
                <span>Falha recuperável no webhook de comunicação externa.</span>
              </div>
              <div class="metric">
                <small>Custo mensal estimado</small>
                <strong>R$ 286</strong>
                <span>Limite administrativo configurado em R$ 450/mês.</span>
              </div>
            </div>

            <div class="panel" id="rulesPanel">
              <div class="panel-head">
                <div>
                  <h3>Matriz de regras de escalonamento</h3>
                  <p>Gatilhos, responsáveis, escopo, permissão mínima, custo/limite e último teste.</p>
                </div>
                <div class="filters">
                  <input class="mini-input" id="ruleSearch" type="search" placeholder="Filtrar regras...">
                  <select class="mini-input" id="riskFilter" aria-label="Filtrar por risco">
                    <option value="todos">Todos os riscos</option>
                    <option value="alto">Risco alto</option>
                    <option value="medio">Risco médio</option>
                    <option value="baixo">Risco baixo</option>
                  </select>
                </div>
              </div>

              <div class="panel-body">
                <div class="table-tools">
                  <div class="badges">
                    <span class="badge blue" id="selectedCount">1 selecionada</span>
                    <span class="badge gold">Fonte: Administração › Alertas</span>
                  </div>
                  <div class="head-actions">
                    <button class="btn tiny" id="bulkTestBtn">Testar lote</button>
                    <button class="btn tiny" id="bulkDisableBtn">Desativar lote</button>
                  </div>
                </div>

                <div class="table-wrap">
                  <table aria-label="Regras de escalonamento">
                    <thead>
                      <tr>
                        <th><input class="check" type="checkbox" id="selectAll"></th>
                        <th>Regra</th>
                        <th>Responsável inicial</th>
                        <th>Escopo</th>
                        <th>Permissão</th>
                        <th>Risco</th>
                        <th>Último teste</th>
                        <th>Custo/Limite</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody id="rulesBody">
                      <tr class="selected" data-risk="alto" data-name="Prazo fatal sem confirmação">
                        <td><input class="check row-check" type="checkbox" checked></td>
                        <td>
                          <div class="rule-name">
                            <strong>Prazo fatal sem confirmação</strong>
                            <span>Gatilho: 24h antes do vencimento · Fonte: agenda/processos</span>
                          </div>
                        </td>
                        <td>João Exemplo Santos</td>
                        <td>Processos estratégicos</td>
                        <td>Gestor jurídico</td>
                        <td><span class="badge red">Alto</span></td>
                        <td>22/06/2026 13:12</td>
                        <td>R$ 42/mês · limite 120 envios</td>
                        <td>
                          <div class="row-actions">
                            <button class="btn tiny previewBtn" data-rule="Prazo fatal sem confirmação">Ver</button>
                            <button class="btn tiny testBtn">Testar</button>
                            <button class="btn tiny">Editar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-risk="alto" data-name="Falha em certificado digital">
                        <td><input class="check row-check" type="checkbox"></td>
                        <td>
                          <div class="rule-name">
                            <strong>Falha em certificado digital</strong>
                            <span>Gatilho: erro de assinatura ou vencimento em 15 dias</span>
                          </div>
                        </td>
                        <td>Maria Demo Oliveira</td>
                        <td>Certificados e peticionamento</td>
                        <td>Administrador</td>
                        <td><span class="badge red">Alto</span></td>
                        <td>22/06/2026 11:40</td>
                        <td>R$ 18/mês · limite 40 envios</td>
                        <td>
                          <div class="row-actions">
                            <button class="btn tiny previewBtn" data-rule="Falha em certificado digital">Ver</button>
                            <button class="btn tiny testBtn">Testar</button>
                            <button class="btn tiny">Editar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-risk="medio" data-name="Webhook de WhatsApp pendente">
                        <td><input class="check row-check" type="checkbox"></td>
                        <td>
                          <div class="rule-name">
                            <strong>Webhook de WhatsApp pendente</strong>
                            <span>Gatilho: fila externa parada acima de 20 minutos</span>
                          </div>
                        </td>
                        <td>Equipe Operações Demo</td>
                        <td>Comunicações</td>
                        <td>Operador técnico</td>
                        <td><span class="badge yellow">Médio</span></td>
                        <td>22/06/2026 10:08</td>
                        <td>R$ 76/mês · limite 300 envios</td>
                        <td>
                          <div class="row-actions">
                            <button class="btn tiny previewBtn" data-rule="Webhook de WhatsApp pendente">Ver</button>
                            <button class="btn tiny testBtn">Testar</button>
                            <button class="btn tiny">Editar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-risk="medio" data-name="Orçamento de automação excedido">
                        <td><input class="check row-check" type="checkbox"></td>
                        <td>
                          <div class="rule-name">
                            <strong>Orçamento de automação excedido</strong>
                            <span>Gatilho: custo acima de 80% do limite mensal</span>
                          </div>
                        </td>
                        <td>Controladoria Demo</td>
                        <td>Custos e limites</td>
                        <td>Sócio gestor</td>
                        <td><span class="badge yellow">Médio</span></td>
                        <td>21/06/2026 17:25</td>
                        <td>R$ 95/mês · limite R$ 450</td>
                        <td>
                          <div class="row-actions">
                            <button class="btn tiny previewBtn" data-rule="Orçamento de automação excedido">Ver</button>
                            <button class="btn tiny testBtn">Testar</button>
                            <button class="btn tiny">Editar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-risk="baixo" data-name="Documento sem classificação">
                        <td><input class="check row-check" type="checkbox"></td>
                        <td>
                          <div class="rule-name">
                            <strong>Documento sem classificação</strong>
                            <span>Gatilho: documento crítico sem etiqueta por 48h</span>
                          </div>
                        </td>
                        <td>Núcleo Documental Demo</td>
                        <td>Documentos e contratos</td>
                        <td>Editor documental</td>
                        <td><span class="badge green">Baixo</span></td>
                        <td>20/06/2026 16:02</td>
                        <td>R$ 12/mês · limite 80 envios</td>
                        <td>
                          <div class="row-actions">
                            <button class="btn tiny previewBtn" data-rule="Documento sem classificação">Ver</button>
                            <button class="btn tiny testBtn">Testar</button>
                            <button class="btn tiny">Editar</button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div class="simulation" id="dryRunBox">
                  <div class="preview-title">
                    <div>
                      <h3>Resultado do dry-run</h3>
                      <p>Simulação baseada em “Publicação fictícia de 19/06/2026”, sem envio real para canais externos.</p>
                    </div>
                    <span class="badge purple">Dry-run</span>
                  </div>
                  <div class="sim-flow">
                    <div class="sim-step">
                      <small>Etapa 1</small>
                      <strong>Responsável inicial</strong>
                      <span>João Exemplo Santos receberia alerta interno em até 1 minuto.</span>
                    </div>
                    <div class="sim-step">
                      <small>Etapa 2 · 15min</small>
                      <strong>Gestor da área</strong>
                      <span>Sem confirmação, alerta subiria para Maria Demo Oliveira.</span>
                    </div>
                    <div class="sim-step">
                      <small>Etapa 3 · 30min</small>
                      <strong>Sócio gestor</strong>
                      <span>Ação crítica exigiria confirmação humana com justificativa.</span>
                    </div>
                    <div class="sim-step">
                      <small>Auditoria</small>
                      <strong>Log preservado</strong>
                      <span>Fonte, vínculo, regra, custo estimado e usuário ficam registrados.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="panel" id="configPanel" style="margin-top:18px">
              <div class="panel-head">
                <div>
                  <h3>Formulário de configuração geral</h3>
                  <p>Parâmetros aplicados às regras quando não houver exceção por escopo.</p>
                </div>
                <span class="badge yellow">Alterações exigem confirmação</span>
              </div>
              <div class="panel-body">
                <div class="form-grid">
                  <div class="field">
                    <label for="defaultOwner">Responsável padrão</label>
                    <select id="defaultOwner">
                      <option>Maria Demo Oliveira · Administração</option>
                      <option>João Exemplo Santos · Operações</option>
                      <option>Comitê Demo de Compliance</option>
                    </select>
                    <div class="hint">Usado quando a regra não encontrar responsável pelo vínculo.</div>
                  </div>

                  <div class="field">
                    <label for="approvalLevel">Nível mínimo para aprovar ação crítica</label>
                    <select id="approvalLevel">
                      <option>Sócio gestor</option>
                      <option>Administrador</option>
                      <option>DPO/Compliance</option>
                    </select>
                    <div class="hint">Ações críticas incluem revogar, desativar, expor segredo ou enviar alerta externo.</div>
                  </div>

                  <div class="field">
                    <label for="monthlyLimit">Limite mensal de custo</label>
                    <input id="monthlyLimit" value="R$ 450,00">
                    <div class="hint">Bloqueio suave em 80%; bloqueio duro em 100%.</div>
                  </div>

                  <div class="field">
                    <label for="retention">Retenção de logs</label>
                    <select id="retention">
                      <option>180 dias</option>
                      <option>365 dias</option>
                      <option>730 dias</option>
                    </select>
                    <div class="hint">Exportações incluem hash, usuário, origem e justificativa.</div>
                  </div>

                  <div class="field full">
                    <label for="maskedSecret">Segredo/certificado mascarado do canal externo</label>
                    <div class="secret" id="maskedSecret">sk_demo_alerts_••••••••••••_a92f</div>
                    <div class="hint">O valor integral nunca é exibido nesta tela. Rotacionar segredo exige aprovação dupla.</div>
                  </div>

                  <div class="field full">
                    <div class="split">
                      <div class="switch-row">
                        <div>
                          <strong>Exigir dry-run antes de salvar</strong>
                          <span>Impede alteração sem simular impacto em regras, custo e responsáveis.</span>
                        </div>
                        <button class="switch on" id="drySwitch" aria-label="Alternar dry-run"></button>
                      </div>
                      <div class="switch-row">
                        <div>
                          <strong>Enviar alertas externos</strong>
                          <span>Ativo apenas se integração estiver testada nos últimos 7 dias.</span>
                        </div>
                        <button class="switch on" id="externalSwitch" aria-label="Alternar envio externo"></button>
                      </div>
                    </div>
                  </div>

                  <div class="field full">
                    <label for="policyNote">Justificativa administrativa</label>
                    <textarea id="policyNote">Política demonstrativa para priorizar prazos fatais, falhas de certificado, custos excedidos e incidentes de integração em ambiente LegalOS.</textarea>
                  </div>
                </div>

                <div class="permission-wall" id="permissionWall">
                  <strong>Sem permissão para salvar esta alteração.</strong>
                  <p>Seu perfil atual permite simular e testar, mas não salvar política com envio externo ativo. Solicite aprovação de Sócio gestor ou Administrador.</p>
                </div>

                <div class="footer-note">
                  Fonte da configuração: Administração › Alertas › Política padrão. Última alteração fictícia: 21/06/2026 às 18:44 por Maria Demo Oliveira, com justificativa registrada.
                </div>

                <div class="head-actions" style="margin-top:14px">
                  <button class="btn" id="testIntegrationBtn">Testar integração</button>
                  <button class="btn blue" id="saveConfigBtn">Salvar configuração</button>
                  <button class="btn danger" id="revokeSecretBtn">Revogar segredo</button>
                </div>
              </div>
            </div>
          </section>

          <aside class="side-stack">
            <div class="panel flat">
              <div class="panel-body">
                <div class="preview-title">
                  <div>
                    <h3 id="previewName">Prazo fatal sem confirmação</h3>
                    <p id="previewDesc">Regra selecionada com escalonamento progressivo e confirmação humana antes de acionar canal externo.</p>
                  </div>
                  <span class="badge red" id="previewRisk">Alto</span>
                </div>

                <div class="kv">
                  <span>Fonte</span>
                  <strong>Agenda/processos · Publicação fictícia de 19/06/2026</strong>
                </div>
                <div class="kv">
                  <span>Vínculo</span>
                  <strong>Atlas Equipamentos Ltda. · Processo demo 0000000-00.2026.8.26.0000</strong>
                </div>
                <div class="kv">
                  <span>Responsáveis</span>
                  <strong>João Exemplo → Maria Demo → Sócio gestor</strong>
                </div>
                <div class="kv">
                  <span>Permissão</span>
                  <strong>Gestor jurídico ou superior</strong>
                </div>
                <div class="kv">
                  <span>Status</span>
                  <strong><span class="badge green">Ativa e testada</span></strong>
                </div>
                <div class="kv">
                  <span>Auditoria</span>
                  <strong>Hash demo: audit_151_9f2a · retenção 180 dias</strong>
                </div>

                <div class="head-actions" style="margin-top:14px;justify-content:flex-start">
                  <button class="btn tiny" id="openDetailBtn">Abrir detalhe</button>
                  <button class="btn tiny" id="previewSimBtn">Simular esta regra</button>
                  <button class="btn tiny danger" id="disableRuleBtn">Desativar</button>
                </div>
              </div>
            </div>

            <div class="panel flat">
              <div class="panel-head">
                <div>
                  <h3>Integração pendente</h3>
                  <p>Canal externo com teste parcial e pendência recuperável.</p>
                </div>
                <span class="badge yellow">Pendente</span>
              </div>
              <div class="panel-body">
                <div class="kv">
                  <span>Canal</span>
                  <strong>Webhook Operacional Demo</strong>
                </div>
                <div class="kv">
                  <span>Último retorno</span>
                  <strong>HTTP 202 com atraso acima de 12s</strong>
                </div>
                <div class="kv">
                  <span>Segredo</span>
                  <strong><span class="secret">wh_demo_••••••_77b</span></strong>
                </div>
                <button class="btn blue" id="resolvePendingBtn" style="width:100%;margin-top:12px">Resolver pendência</button>
              </div>
            </div>

            <div class="panel flat">
              <div class="panel-head">
                <div>
                  <h3>Logs recentes</h3>
                  <p>Trilha curta; exportação completa no botão de auditoria.</p>
                </div>
              </div>
              <div class="panel-body">
                <div class="timeline" id="sideLogs">
                  <div class="log ok">
                    <strong>Teste de regra concluído</strong>
                    <p>22/06/2026 13:12 · Prazo fatal sem confirmação · executado por Maria Demo Oliveira.</p>
                  </div>
                  <div class="log warn">
                    <strong>Webhook com latência</strong>
                    <p>22/06/2026 10:08 · Comunicação externa pendente de reteste.</p>
                  </div>
                  <div class="log purple">
                    <strong>Dry-run preservado</strong>
                    <p>21/06/2026 18:44 · Política validada antes de salvar.</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="ia-card">
              <h4>IA contextual <span class="badge blue">Auditável</span></h4>
              <p>A análise recomenda reduzir o primeiro escalonamento de prazos fatais de 24h para 18h quando houver publicação pendente de leitura e certificado próximo do vencimento. Recomendação não altera configuração sem confirmação humana.</p>
              <button class="btn tiny" id="iaExplainBtn" style="margin-top:12px">Ver fundamento da recomendação</button>
            </div>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <div class="bottom-sheet" aria-label="Ações rápidas mobile">
    <button class="btn" id="mobileLogsBtn">Logs</button>
    <button class="btn blue" id="mobileSimBtn">Simular</button>
    <button class="btn primary" id="mobileAddBtn">Adicionar</button>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer" aria-hidden="true">
    <div class="drawer-head">
      <div>
        <h3 id="drawerTitle">Adicionar regra de escalonamento</h3>
        <p id="drawerSubtitle">Defina gatilho, responsáveis, escopo, permissão, limite e comportamento em dry-run.</p>
      </div>
      <button class="close" id="closeDrawer">×</button>
    </div>
    <div class="drawer-body" id="drawerBody">
      <div class="form-grid">
        <div class="field full">
          <label>Nome da regra</label>
          <input value="Alerta de SLA societário sem responsável">
        </div>
        <div class="field">
          <label>Tipo de gatilho</label>
          <select>
            <option>Prazo sem confirmação</option>
            <option>Falha de integração</option>
            <option>Custo excedido</option>
            <option>Risco de segurança</option>
          </select>
        </div>
        <div class="field">
          <label>Risco</label>
          <select>
            <option>Alto</option>
            <option>Médio</option>
            <option>Baixo</option>
          </select>
        </div>
        <div class="field">
          <label>Responsável inicial</label>
          <select>
            <option>João Exemplo Santos</option>
            <option>Maria Demo Oliveira</option>
            <option>Equipe Operações Demo</option>
          </select>
        </div>
        <div class="field">
          <label>Escopo</label>
          <select>
            <option>Administração e segurança</option>
            <option>Processos estratégicos</option>
            <option>Comunicações</option>
            <option>Custos e limites</option>
          </select>
        </div>
        <div class="field">
          <label>Permissão mínima</label>
          <select>
            <option>Administrador</option>
            <option>Sócio gestor</option>
            <option>Gestor jurídico</option>
            <option>DPO/Compliance</option>
          </select>
        </div>
        <div class="field">
          <label>Limite de custo</label>
          <input value="R$ 80,00/mês">
        </div>
        <div class="field full">
          <label>Sequência de escalonamento</label>
          <textarea>0min: responsável inicial
15min: gestor da área
30min: sócio gestor
45min: compliance/DPO se houver dado sensível ou falha de segurança</textarea>
        </div>
      </div>

      <div class="approval-card">
        <span>⚠</span>
        <div>
          <strong>Confirmação necessária antes de ativar</strong>
          <p>Esta regra pode acionar alertas externos. O LegalOS exigirá dry-run, justificativa e aprovação humana antes do primeiro envio real.</p>
        </div>
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" id="drawerDryRun">Rodar dry-run</button>
      <button class="btn primary" id="drawerSave">Salvar regra</button>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop"></div>
  <section class="modal" id="modal" aria-hidden="true">
    <div class="modal-head">
      <div>
        <h3 id="modalTitle">Confirmar ação crítica</h3>
        <p id="modalSubtitle">A ação será registrada com usuário, horário, fonte, vínculo e justificativa.</p>
      </div>
      <button class="close" id="closeModal">×</button>
    </div>
    <div class="modal-body" id="modalBody">
      <div class="approval-card">
        <span>!</span>
        <div>
          <strong>Desativação de regra de risco alto</strong>
          <p>Regra: Prazo fatal sem confirmação. Vínculo: processos estratégicos. Sem esta regra, prazos fatais não escalam automaticamente para sócio gestor.</p>
        </div>
      </div>
      <div class="field" style="margin-top:14px">
        <label for="confirmText">Digite DESATIVAR para confirmar</label>
        <input id="confirmText" placeholder="DESATIVAR">
      </div>
      <div class="field" style="margin-top:12px">
        <label for="confirmReason">Justificativa</label>
        <textarea id="confirmReason" placeholder="Explique a razão administrativa da ação..."></textarea>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="cancelModal">Cancelar</button>
      <button class="btn danger" id="confirmCriticalBtn">Confirmar e auditar</button>
    </div>
  </section>

  <script>
    const $ = (q, root=document) => root.querySelector(q);
    const $$ = (q, root=document) => Array.from(root.querySelectorAll(q));

    const sidebar = $("#sidebar");
    const mobileMenu = $("#mobileMenu");
    const drawer = $("#drawer");
    const drawerBackdrop = $("#drawerBackdrop");
    const modal = $("#modal");
    const modalBackdrop = $("#modalBackdrop");
    const dryRunBox = $("#dryRunBox");
    const noResultState = $("#noResultState");
    const emptyState = $("#emptyState");
    const loadingState = $("#loadingState");
    const errorState = $("#errorState");
    const permissionWall = $("#permissionWall");

    function tickTimer(){
      const now = new Date();
      const h = String(now.getHours()).padStart(2,"0");
      const m = String(now.getMinutes()).padStart(2,"0");
      const s = String(now.getSeconds()).padStart(2,"0");
      $("#timer").textContent = `${h}:${m}:${s}`;
    }
    tickTimer();
    setInterval(tickTimer, 1000);

    function openDrawer(mode="add"){
      drawer.classList.add("open");
      drawerBackdrop.classList.add("open");
      drawer.setAttribute("aria-hidden","false");

      if(mode === "logs"){
        $("#drawerTitle").textContent = "Logs e auditoria";
        $("#drawerSubtitle").textContent = "Eventos rastreáveis com fonte, vínculo, status, usuário e hash demonstrativo.";
        $("#drawerBody").innerHTML = `
          <div class="timeline">
            <div class="log ok"><strong>Configuração salva em dry-run aprovado</strong><p>22/06/2026 14:02 · Usuário: Maria Demo Oliveira · Fonte: Administração › Escalonamento de alertas · Hash: audit_demo_151_a01.</p></div>
            <div class="log warn"><strong>Integração pendente detectada</strong><p>22/06/2026 10:08 · Webhook Operacional Demo · retorno HTTP 202 com latência superior ao limite.</p></div>
            <div class="log danger"><strong>Tentativa bloqueada por permissão</strong><p>21/06/2026 19:11 · Perfil Operador técnico tentou revogar segredo mascarado sem aprovação.</p></div>
            <div class="log purple"><strong>IA contextual gerou recomendação</strong><p>21/06/2026 18:44 · Recomendação auditável, sem alteração automática de regra.</p></div>
          </div>
        `;
        $(".drawer-foot").innerHTML = `<button class="btn" id="closeDrawer2">Fechar</button><button class="btn primary" id="exportFromDrawer">Exportar auditoria</button>`;
        $("#closeDrawer2").onclick = closeDrawer;
        $("#exportFromDrawer").onclick = () => openModal("export");
      } else if(mode === "detail"){
        $("#drawerTitle").textContent = "Detalhe da regra";
        $("#drawerSubtitle").textContent = "Abas operacionais com configuração, simulação, permissões e auditoria.";
        $("#drawerBody").innerHTML = `
          <div class="admin-tabs">
            <button class="tab-btn active" data-detail="cfg">Configuração</button>
            <button class="tab-btn" data-detail="sim">Simulação</button>
            <button class="tab-btn" data-detail="aud">Auditoria</button>
          </div>
          <div id="detailContent">
            <div class="kv"><span>Regra</span><strong>Prazo fatal sem confirmação</strong></div>
            <div class="kv"><span>Escopo</span><strong>Processos estratégicos · Atlas Equipamentos Ltda.</strong></div>
            <div class="kv"><span>Permissão</span><strong>Gestor jurídico ou superior</strong></div>
            <div class="kv"><span>Segredo</span><strong><span class="secret">alert_channel_••••••_9f2</span></strong></div>
            <div class="kv"><span>Último teste</span><strong>22/06/2026 13:12 · aprovado</strong></div>
          </div>
        `;
        $(".drawer-foot").innerHTML = `<button class="btn" id="detailTest">Testar regra</button><button class="btn danger" id="detailDisable">Desativar</button>`;
        $("#detailTest").onclick = runDry;
        $("#detailDisable").onclick = () => openModal("disable");
        $$(".tab-btn", drawer).forEach(btn=>{
          btn.onclick = () => {
            $$(".tab-btn", drawer).forEach(b=>b.classList.remove("active"));
            btn.classList.add("active");
            const kind = btn.dataset.detail;
            $("#detailContent").innerHTML = kind === "sim" ? `
              <div class="simulation show">
                <h3>Dry-run da regra selecionada</h3>
                <p>Sem envio real. O sistema testaria agenda, responsáveis e canal externo mascarado.</p>
                <div class="sim-flow">
                  <div class="sim-step"><small>0min</small><strong>João Exemplo</strong><span>Alerta interno.</span></div>
                  <div class="sim-step"><small>15min</small><strong>Maria Demo</strong><span>Escala se não houver confirmação.</span></div>
                  <div class="sim-step"><small>30min</small><strong>Sócio gestor</strong><span>Exige confirmação.</span></div>
                  <div class="sim-step"><small>Log</small><strong>audit_151</strong><span>Fonte e vínculo preservados.</span></div>
                </div>
              </div>
            ` : kind === "aud" ? `
              <div class="timeline">
                <div class="log ok"><strong>Teste aprovado</strong><p>22/06/2026 13:12 · Maria Demo Oliveira.</p></div>
                <div class="log purple"><strong>Dry-run executado</strong><p>21/06/2026 18:44 · sem envio externo.</p></div>
                <div class="log warn"><strong>Alteração pendente</strong><p>20/06/2026 09:02 · aguardou aprovação de sócio gestor.</p></div>
              </div>
            ` : `
              <div class="kv"><span>Regra</span><strong>Prazo fatal sem confirmação</strong></div>
              <div class="kv"><span>Escopo</span><strong>Processos estratégicos · Atlas Equipamentos Ltda.</strong></div>
              <div class="kv"><span>Permissão</span><strong>Gestor jurídico ou superior</strong></div>
              <div class="kv"><span>Segredo</span><strong><span class="secret">alert_channel_••••••_9f2</span></strong></div>
              <div class="kv"><span>Último teste</span><strong>22/06/2026 13:12 · aprovado</strong></div>
            `;
          };
        });
      } else if(mode === "ia"){
        $("#drawerTitle").textContent = "Fundamento da IA contextual";
        $("#drawerSubtitle").textContent = "Recomendação explicável, sem executar alteração automática.";
        $("#drawerBody").innerHTML = `
          <div class="ia-card">
            <h4>Recomendação</h4>
            <p>Reduzir o primeiro escalonamento de prazos fatais de 24h para 18h quando houver combinação de publicação pendente, responsável sem confirmação e certificado próximo do vencimento.</p>
          </div>
          <div class="kv"><span>Fonte analisada</span><strong>Logs de testes, agenda demo e regras ativas</strong></div>
          <div class="kv"><span>Impacto estimado</span><strong>+R$ 16/mês · +22 alertas internos</strong></div>
          <div class="kv"><span>Risco</span><strong><span class="badge yellow">Médio</span></strong></div>
          <div class="approval-card"><span>✓</span><div><strong>Controle humano preservado</strong><p>A IA apenas sugere. Para aplicar, é necessário dry-run, justificativa e aprovação.</p></div></div>
        `;
        $(".drawer-foot").innerHTML = `<button class="btn" id="iaDryRun">Simular recomendação</button><button class="btn primary" id="iaApply">Enviar para aprovação</button>`;
        $("#iaDryRun").onclick = runDry;
        $("#iaApply").onclick = () => openModal("approval");
      } else {
        $("#drawerTitle").textContent = "Adicionar regra de escalonamento";
        $("#drawerSubtitle").textContent = "Defina gatilho, responsáveis, escopo, permissão, limite e comportamento em dry-run.";
        $("#drawerBody").innerHTML = `
          <div class="form-grid">
            <div class="field full"><label>Nome da regra</label><input value="Alerta de SLA societário sem responsável"></div>
            <div class="field"><label>Tipo de gatilho</label><select><option>Prazo sem confirmação</option><option>Falha de integração</option><option>Custo excedido</option><option>Risco de segurança</option></select></div>
            <div class="field"><label>Risco</label><select><option>Alto</option><option>Médio</option><option>Baixo</option></select></div>
            <div class="field"><label>Responsável inicial</label><select><option>João Exemplo Santos</option><option>Maria Demo Oliveira</option><option>Equipe Operações Demo</option></select></div>
            <div class="field"><label>Escopo</label><select><option>Administração e segurança</option><option>Processos estratégicos</option><option>Comunicações</option><option>Custos e limites</option></select></div>
            <div class="field"><label>Permissão mínima</label><select><option>Administrador</option><option>Sócio gestor</option><option>Gestor jurídico</option><option>DPO/Compliance</option></select></div>
            <div class="field"><label>Limite de custo</label><input value="R$ 80,00/mês"></div>
            <div class="field full"><label>Sequência de escalonamento</label><textarea>0min: responsável inicial
15min: gestor da área
30min: sócio gestor
45min: compliance/DPO se houver dado sensível ou falha de segurança</textarea></div>
          </div>
          <div class="approval-card"><span>⚠</span><div><strong>Confirmação necessária antes de ativar</strong><p>Esta regra pode acionar alertas externos. O LegalOS exigirá dry-run, justificativa e aprovação humana antes do primeiro envio real.</p></div></div>
        `;
        $(".drawer-foot").innerHTML = `<button class="btn" id="drawerDryRun">Rodar dry-run</button><button class="btn primary" id="drawerSave">Salvar regra</button>`;
        $("#drawerDryRun").onclick = runDry;
        $("#drawerSave").onclick = () => openModal("saveRule");
      }
    }

    function closeDrawer(){
      drawer.classList.remove("open");
      drawerBackdrop.classList.remove("open");
      drawer.setAttribute("aria-hidden","true");
    }

    function openModal(mode="disable"){
      modal.classList.add("open");
      modalBackdrop.classList.add("open");
      modal.setAttribute("aria-hidden","false");

      if(mode === "export"){
        $("#modalTitle").textContent = "Exportar auditoria";
        $("#modalSubtitle").textContent = "O relatório demonstrativo inclui logs, usuários, hash, fonte, vínculo e status.";
        $("#modalBody").innerHTML = `
          <div class="kv"><span>Período</span><strong>Últimos 180 dias</strong></div>
          <div class="kv"><span>Formato</span><strong>CSV + resumo PDF demonstrativo</strong></div>
          <div class="kv"><span>Campos</span><strong>Regra, usuário, fonte, vínculo, status, permissão, custo, hash</strong></div>
          <div class="approval-card"><span>i</span><div><strong>Exportação auditada</strong><p>O ato de exportar também entra no log administrativo.</p></div></div>
        `;
        $("#confirmCriticalBtn").textContent = "Exportar e registrar";
        $("#confirmCriticalBtn").className = "btn primary";
      } else if(mode === "approval"){
        $("#modalTitle").textContent = "Enviar alteração para aprovação";
        $("#modalSubtitle").textContent = "A recomendação da IA ficará pendente até aprovação humana.";
        $("#modalBody").innerHTML = `
          <div class="approval-card"><span>⧗</span><div><strong>Aguardando aprovação</strong><p>Destino: Sócio gestor. Escopo: prazos fatais em processos estratégicos. Impacto: +R$ 16/mês estimados.</p></div></div>
          <div class="field" style="margin-top:14px"><label>Mensagem para aprovador</label><textarea>Solicito avaliar redução do primeiro escalonamento para 18h em hipóteses de publicação pendente e certificado próximo do vencimento.</textarea></div>
        `;
        $("#confirmCriticalBtn").textContent = "Enviar para aprovação";
        $("#confirmCriticalBtn").className = "btn primary";
      } else if(mode === "saveConfig" || mode === "saveRule"){
        $("#modalTitle").textContent = "Confirmar salvamento auditado";
        $("#modalSubtitle").textContent = "Antes de salvar, confirme que o dry-run foi revisado.";
        $("#modalBody").innerHTML = `
          <div class="approval-card"><span>✓</span><div><strong>Dry-run obrigatório</strong><p>Último dry-run: executado agora, sem envio externo. Fonte: Administração › Escalonamento de alertas.</p></div></div>
          <div class="field" style="margin-top:14px"><label>Justificativa</label><textarea>Configuração revisada em ambiente demonstrativo, com responsáveis e limites compatíveis com a política administrativa.</textarea></div>
        `;
        $("#confirmCriticalBtn").textContent = "Salvar e auditar";
        $("#confirmCriticalBtn").className = "btn primary";
      } else if(mode === "revoke"){
        $("#modalTitle").textContent = "Revogar segredo mascarado";
        $("#modalSubtitle").textContent = "A revogação quebra envios externos até novo segredo ser cadastrado e testado.";
        $("#modalBody").innerHTML = `
          <div class="approval-card"><span>!</span><div><strong>Ação sensível</strong><p>Segredo: sk_demo_alerts_••••••••••••_a92f. Exige aprovação de Administrador e justificativa.</p></div></div>
          <div class="field" style="margin-top:14px"><label>Digite REVOGAR para confirmar</label><input id="confirmText" placeholder="REVOGAR"></div>
          <div class="field" style="margin-top:12px"><label>Justificativa</label><textarea placeholder="Explique a razão administrativa da revogação..."></textarea></div>
        `;
        $("#confirmCriticalBtn").textContent = "Revogar e auditar";
        $("#confirmCriticalBtn").className = "btn danger";
      } else {
        $("#modalTitle").textContent = "Confirmar ação crítica";
        $("#modalSubtitle").textContent = "A ação será registrada com usuário, horário, fonte, vínculo e justificativa.";
        $("#modalBody").innerHTML = `
          <div class="approval-card"><span>!</span><div><strong>Desativação de regra de risco alto</strong><p>Regra: Prazo fatal sem confirmação. Vínculo: processos estratégicos. Sem esta regra, prazos fatais não escalam automaticamente para sócio gestor.</p></div></div>
          <div class="field" style="margin-top:14px"><label>Digite DESATIVAR para confirmar</label><input id="confirmText" placeholder="DESATIVAR"></div>
          <div class="field" style="margin-top:12px"><label>Justificativa</label><textarea placeholder="Explique a razão administrativa da ação..."></textarea></div>
        `;
        $("#confirmCriticalBtn").textContent = "Confirmar e auditar";
        $("#confirmCriticalBtn").className = "btn danger";
      }
    }

    function closeModal(){
      modal.classList.remove("open");
      modalBackdrop.classList.remove("open");
      modal.setAttribute("aria-hidden","true");
    }

    function hideStates(){
      [loadingState, emptyState, noResultState, errorState].forEach(el=>el.classList.remove("show"));
    }

    function runDry(){
      hideStates();
      dryRunBox.classList.add("show");
      closeDrawer();
      $("#rulesPanel").scrollIntoView({behavior:"smooth", block:"start"});
      addLog("Dry-run executado", "22/06/2026 agora · Simulação preservou fonte, vínculo, custo e responsáveis.", "purple");
    }

    function addLog(title, text, type="ok"){
      const log = document.createElement("div");
      log.className = `log ${type}`;
      log.innerHTML = `<strong>${title}</strong><p>${text}</p>`;
      $("#sideLogs").prepend(log);
    }

    function updateSelected(){
      const count = $$(".row-check").filter(c=>c.checked).length;
      $("#selectedCount").textContent = `${count} selecionada${count === 1 ? "" : "s"}`;
    }

    function applyFilters(){
      const term = $("#ruleSearch").value.toLowerCase().trim();
      const risk = $("#riskFilter").value;
      let visible = 0;
      $$("#rulesBody tr").forEach(row=>{
        const matchTerm = !term || row.dataset.name.toLowerCase().includes(term) || row.textContent.toLowerCase().includes(term);
        const matchRisk = risk === "todos" || row.dataset.risk === risk;
        const show = matchTerm && matchRisk;
        row.style.display = show ? "" : "none";
        if(show) visible++;
      });
      noResultState.classList.toggle("show", visible === 0);
      emptyState.classList.remove("show");
    }

    function selectRow(row){
      $$("#rulesBody tr").forEach(r=>r.classList.remove("selected"));
      row.classList.add("selected");
      const name = row.dataset.name;
      $("#previewName").textContent = name;
      $("#previewDesc").textContent = name.includes("Webhook") ? "Regra de integração pendente com reteste externo e latência registrada." :
        name.includes("certificado") ? "Regra sensível para falhas de assinatura, vencimento e segredo mascarado." :
        name.includes("Orçamento") ? "Regra de limite financeiro com bloqueio suave e aprovação de sócio gestor." :
        "Regra selecionada com escalonamento progressivo e confirmação humana antes de acionar canal externo.";
      const risk = row.dataset.risk;
      $("#previewRisk").textContent = risk === "alto" ? "Alto" : risk === "medio" ? "Médio" : "Baixo";
      $("#previewRisk").className = `badge ${risk === "alto" ? "red" : risk === "medio" ? "yellow" : "green"}`;
    }

    mobileMenu.onclick = () => sidebar.classList.toggle("open");
    drawerBackdrop.onclick = closeDrawer;
    $("#closeDrawer").onclick = closeDrawer;
    modalBackdrop.onclick = closeModal;
    $("#closeModal").onclick = closeModal;
    $("#cancelModal").onclick = closeModal;

    $("#addRuleBtn").onclick = () => openDrawer("add");
    $("#topNewBtn").onclick = () => openDrawer("add");
    $("#mobileAddBtn").onclick = () => openDrawer("add");
    $("#logsBtn").onclick = () => openDrawer("logs");
    $("#mobileLogsBtn").onclick = () => openDrawer("logs");
    $("#openDetailBtn").onclick = () => openDrawer("detail");
    $("#iaBtn").onclick = () => openDrawer("ia");
    $("#iaExplainBtn").onclick = () => openDrawer("ia");
    $("#exportBtn").onclick = () => openModal("export");
    $("#simulateBtn").onclick = runDry;
    $("#mobileSimBtn").onclick = runDry;
    $("#previewSimBtn").onclick = runDry;
    $("#bulkTestBtn").onclick = runDry;
    $("#testIntegrationBtn").onclick = () => {
      hideStates();
      errorState.classList.add("show");
      addLog("Teste de integração executado", "22/06/2026 agora · Webhook Operacional Demo retornou latência acima do limite.", "warn");
      errorState.scrollIntoView({behavior:"smooth", block:"center"});
    };
    $("#retryBtn").onclick = () => {
      hideStates();
      addLog("Reteste recuperado", "22/06/2026 agora · Integração respondeu dentro do limite no segundo teste.", "ok");
    };
    $("#saveConfigBtn").onclick = () => openModal("saveConfig");
    $("#revokeSecretBtn").onclick = () => openModal("revoke");
    $("#disableRuleBtn").onclick = () => openModal("disable");
    $("#bulkDisableBtn").onclick = () => openModal("disable");
    $("#resolvePendingBtn").onclick = () => {
      hideStates();
      loadingState.classList.add("show");
      setTimeout(()=>{
        loadingState.classList.remove("show");
        addLog("Pendência de integração encaminhada", "22/06/2026 agora · Reteste agendado e responsável técnico vinculado.", "ok");
      }, 900);
    };

    $("#notificationBtn").onclick = () => {
      openDrawer("logs");
      addLog("Notificações abertas", "Alertas administrativos recentes exibidos no painel lateral.", "ok");
    };

    $("#queueBtn").onclick = () => {
      openDrawer("logs");
      addLog("Fila de automações consultada", "3 alertas em fila, 1 pendente de integração externa.", "purple");
    };

    $("#integrationStatusBtn").onclick = () => {
      hideStates();
      errorState.classList.add("show");
      errorState.scrollIntoView({behavior:"smooth", block:"center"});
    };

    $("#confirmCriticalBtn").onclick = () => {
      addLog("Ação crítica registrada", "22/06/2026 agora · Confirmação humana, justificativa e hash demonstrativo adicionados.", "danger");
      closeModal();
      closeDrawer();
    };

    $("#drySwitch").onclick = e => e.currentTarget.classList.toggle("on");
    $("#externalSwitch").onclick = e => {
      e.currentTarget.classList.toggle("on");
      permissionWall.classList.toggle("show", e.currentTarget.classList.contains("on"));
    };

    $$(".row-check").forEach(check=>{
      check.onchange = updateSelected;
    });

    $("#selectAll").onchange = e => {
      $$(".row-check").forEach(c=>c.checked = e.target.checked);
      updateSelected();
    };

    $$("#rulesBody tr").forEach(row=>{
      row.addEventListener("click", ev=>{
        if(ev.target.closest("button") || ev.target.matches("input")) return;
        selectRow(row);
      });
    });

    $$(".previewBtn").forEach(btn=>{
      btn.onclick = ev => {
        const row = ev.target.closest("tr");
        selectRow(row);
        openDrawer("detail");
      };
    });

    $$(".testBtn").forEach(btn=>{
      btn.onclick = runDry;
    });

    $("#ruleSearch").oninput = applyFilters;
    $("#riskFilter").onchange = applyFilters;
    $("#globalSearch").oninput = e => {
      $("#ruleSearch").value = e.target.value;
      applyFilters();
    };

    $$(".tab-btn").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        if(!btn.dataset.tab) return;
        $$(".admin-tabs > .tab-btn").forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        hideStates();
        const tab = btn.dataset.tab;
        if(tab === "dryrun") runDry();
        if(tab === "logs") openDrawer("logs");
        if(tab === "config") $("#configPanel").scrollIntoView({behavior:"smooth", block:"start"});
        if(tab === "permissions"){
          permissionWall.classList.add("show");
          $("#configPanel").scrollIntoView({behavior:"smooth", block:"center"});
        }
        if(tab === "help") openDrawer("ia");
      });
    });

    document.addEventListener("keydown", ev=>{
      if(ev.key === "Escape"){
        closeDrawer();
        closeModal();
        sidebar.classList.remove("open");
      }
    });

    updateSelected();

    setTimeout(()=>{
      loadingState.classList.add("show");
      setTimeout(()=>loadingState.classList.remove("show"), 850);
    }, 250);
  </script>
</body>
</html>
```
