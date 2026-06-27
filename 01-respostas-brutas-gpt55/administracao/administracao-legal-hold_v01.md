URL: https://chatgpt.com/c/6a397dc4-15b4-83e9-a9a6-b34185df9ed9
TITLE: Tela Legal Hold
NUMBER: 164
SLUG: administracao-legal-hold

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS | Administração | Legal hold</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0a1628;
      --panel:#0d1b2f;
      --panel-2:#101f35;
      --panel-3:#132740;
      --line:rgba(255,255,255,.095);
      --line-2:rgba(197,160,33,.28);
      --text:#eef4ff;
      --muted:#9fb0c8;
      --muted-2:#6f819c;
      --gold:#c5a021;
      --gold-2:#f0d56d;
      --blue:#3c82f6;
      --blue-2:#65a5ff;
      --green:#3ddc97;
      --yellow:#f4c84f;
      --red:#ff6b6b;
      --purple:#b887ff;
      --shadow:0 24px 70px rgba(0,0,0,.34);
      --radius:16px;
      --radius-sm:11px;
      --sidebar:282px;
      --topbar:74px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }

    *{box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{
      margin:0;
      font-family:var(--font);
      color:var(--text);
      background:
        radial-gradient(circle at top left, rgba(60,130,246,.16), transparent 34rem),
        radial-gradient(circle at 80% 12%, rgba(197,160,33,.12), transparent 30rem),
        linear-gradient(135deg, #050b14 0%, #07111f 42%, #09182a 100%);
      min-height:100vh;
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}

    .app{
      display:grid;
      grid-template-columns:var(--sidebar) 1fr;
      min-height:100vh;
    }

    .sidebar{
      position:fixed;
      inset:0 auto 0 0;
      width:var(--sidebar);
      background:linear-gradient(180deg, rgba(8,18,32,.98), rgba(7,15,27,.96));
      border-right:1px solid var(--line);
      padding:18px 14px;
      z-index:40;
      display:flex;
      flex-direction:column;
      gap:14px;
    }

    .brand{
      height:54px;
      display:flex;
      align-items:center;
      gap:12px;
      padding:0 10px 12px;
      border-bottom:1px solid var(--line);
    }

    .brand-mark{
      width:36px;height:36px;border-radius:12px;
      background:linear-gradient(135deg, var(--gold), #876812 52%, #1c365e 53%, var(--blue));
      box-shadow:0 12px 32px rgba(197,160,33,.15);
    }

    .brand strong{display:block;font-size:15px;letter-spacing:.08em;text-transform:uppercase}
    .brand span{display:block;color:var(--muted);font-size:12px;margin-top:2px}

    .nav-section{
      color:var(--muted-2);
      font-size:11px;
      letter-spacing:.12em;
      text-transform:uppercase;
      margin:12px 10px 6px;
    }

    .nav{
      display:flex;
      flex-direction:column;
      gap:4px;
      overflow:auto;
      padding-right:4px;
    }

    .nav a{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:10px 11px;
      border-radius:12px;
      color:#c8d4e8;
      font-size:13px;
      border:1px solid transparent;
    }

    .nav a:hover{background:rgba(255,255,255,.045);border-color:var(--line)}
    .nav a.active{
      background:linear-gradient(135deg, rgba(197,160,33,.16), rgba(60,130,246,.11));
      border-color:rgba(197,160,33,.28);
      color:#fff;
    }

    .nav .dot{
      width:8px;height:8px;border-radius:999px;background:var(--gold);
      box-shadow:0 0 0 4px rgba(197,160,33,.12);
    }

    .sidebar-footer{
      margin-top:auto;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:12px;
    }

    .sidebar-footer b{font-size:13px}
    .sidebar-footer p{margin:6px 0 10px;color:var(--muted);font-size:12px;line-height:1.35}
    .mini-meter{height:7px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden}
    .mini-meter span{display:block;height:100%;width:72%;background:linear-gradient(90deg,var(--gold),var(--blue))}

    .main{
      grid-column:2;
      min-width:0;
      padding-top:var(--topbar);
    }

    .topbar{
      position:fixed;
      top:0;right:0;left:var(--sidebar);
      height:var(--topbar);
      z-index:35;
      background:rgba(7,17,31,.82);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      gap:12px;
      padding:12px 22px;
    }

    .mobile-menu{display:none}

    .search{
      flex:1;
      min-width:170px;
      height:44px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:14px;
      display:flex;
      align-items:center;
      gap:10px;
      padding:0 13px;
      color:var(--muted);
    }

    .search input{
      width:100%;
      border:0;
      outline:0;
      color:var(--text);
      background:transparent;
      font-size:13px;
    }

    .top-actions{display:flex;align-items:center;gap:9px}
    .icon-btn,.btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--text);
      min-height:38px;
      border-radius:12px;
      padding:9px 12px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      font-size:13px;
      transition:.18s ease;
    }

    .icon-btn{width:40px;padding:0;position:relative}
    .icon-btn:hover,.btn:hover{transform:translateY(-1px);border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.07)}
    .btn.primary{
      background:linear-gradient(135deg, rgba(197,160,33,.98), rgba(151,114,19,.95));
      color:#09111d;
      border-color:rgba(240,213,109,.48);
      font-weight:800;
    }
    .btn.blue{background:rgba(60,130,246,.16);border-color:rgba(60,130,246,.28);color:#dceaff}
    .btn.danger{background:rgba(255,107,107,.11);border-color:rgba(255,107,107,.24);color:#ffdede}
    .btn.ghost{background:transparent}
    .btn.small{min-height:32px;padding:7px 9px;font-size:12px;border-radius:10px}
    .badge{
      display:inline-flex;
      align-items:center;
      gap:6px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#d8e4f5;
      border-radius:999px;
      padding:5px 8px;
      font-size:11px;
      white-space:nowrap;
    }

    .badge.green{background:rgba(61,220,151,.12);border-color:rgba(61,220,151,.25);color:#bdf7df}
    .badge.yellow{background:rgba(244,200,79,.13);border-color:rgba(244,200,79,.27);color:#ffe7a1}
    .badge.red{background:rgba(255,107,107,.12);border-color:rgba(255,107,107,.27);color:#ffd0d0}
    .badge.blue{background:rgba(60,130,246,.14);border-color:rgba(60,130,246,.27);color:#cfe3ff}
    .badge.purple{background:rgba(184,135,255,.13);border-color:rgba(184,135,255,.27);color:#eadcff}
    .badge.gold{background:rgba(197,160,33,.14);border-color:rgba(197,160,33,.33);color:#ffe99a}

    .pulse{
      width:8px;height:8px;border-radius:999px;background:var(--green);
      box-shadow:0 0 0 4px rgba(61,220,151,.12);
    }

    .notif-dot{
      position:absolute;
      top:8px;right:8px;
      width:8px;height:8px;border-radius:999px;background:var(--red);
      border:2px solid #08111f;
    }

    .user-chip{
      display:flex;align-items:center;gap:10px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:14px;
      padding:6px 9px 6px 6px;
      min-width:158px;
    }

    .avatar{
      width:32px;height:32px;border-radius:11px;
      background:linear-gradient(135deg,#223a61,#c5a021);
      display:grid;place-items:center;
      color:#fff;font-weight:800;font-size:12px;
    }

    .user-chip strong{display:block;font-size:12px}
    .user-chip span{display:block;font-size:11px;color:var(--muted)}

    .content{
      padding:22px;
      max-width:1780px;
      margin:0 auto;
    }

    .breadcrumb{
      display:flex;
      gap:8px;
      align-items:center;
      color:var(--muted);
      font-size:12px;
      margin:4px 0 14px;
      flex-wrap:wrap;
    }

    .header{
      display:grid;
      grid-template-columns:1fr auto;
      align-items:start;
      gap:18px;
      margin-bottom:18px;
    }

    .header h1{
      margin:0;
      font-size:28px;
      line-height:1.12;
      letter-spacing:-.03em;
    }

    .header p{
      margin:9px 0 0;
      color:var(--muted);
      max-width:890px;
      line-height:1.55;
      font-size:14px;
    }

    .header-actions{
      display:flex;
      gap:9px;
      align-items:center;
      justify-content:flex-end;
      flex-wrap:wrap;
    }

    .status-strip{
      display:grid;
      grid-template-columns:repeat(5, minmax(150px, 1fr));
      gap:12px;
      margin-bottom:18px;
    }

    .metric{
      border:1px solid var(--line);
      background:linear-gradient(180deg, rgba(255,255,255,.055), rgba(255,255,255,.028));
      border-radius:var(--radius);
      padding:14px;
      min-height:104px;
      box-shadow:0 14px 42px rgba(0,0,0,.12);
    }

    .metric .label{font-size:12px;color:var(--muted);display:flex;justify-content:space-between;gap:8px}
    .metric .value{font-size:25px;font-weight:850;margin:10px 0 7px;letter-spacing:-.03em}
    .metric .sub{font-size:12px;color:var(--muted)}
    .metric.warning{border-color:rgba(244,200,79,.24)}
    .metric.danger{border-color:rgba(255,107,107,.22)}
    .metric.good{border-color:rgba(61,220,151,.22)}

    .workspace{
      display:grid;
      grid-template-columns:230px minmax(0,1fr) 390px;
      gap:14px;
      align-items:start;
    }

    .admin-nav,.panel,.context-panel{
      border:1px solid var(--line);
      background:rgba(13,27,47,.78);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      min-width:0;
    }

    .admin-nav{
      position:sticky;
      top:calc(var(--topbar) + 18px);
      padding:12px;
    }

    .admin-nav h2{
      margin:4px 8px 10px;
      font-size:12px;
      color:var(--muted);
      text-transform:uppercase;
      letter-spacing:.12em;
    }

    .admin-nav button{
      width:100%;
      border:1px solid transparent;
      background:transparent;
      color:#cdd9ec;
      border-radius:12px;
      padding:10px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      margin-bottom:4px;
      text-align:left;
      font-size:13px;
    }

    .admin-nav button:hover{background:rgba(255,255,255,.05);border-color:var(--line)}
    .admin-nav button.active{background:rgba(197,160,33,.13);border-color:rgba(197,160,33,.28);color:#fff}
    .admin-nav small{color:var(--muted-2)}

    .panel{overflow:hidden}
    .panel-head{
      padding:15px 16px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:12px;
    }

    .panel-head h2,.context-head h2{
      margin:0;
      font-size:15px;
      letter-spacing:-.01em;
    }

    .panel-head p,.context-head p{
      margin:5px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.45;
    }

    .tabs{
      display:flex;
      gap:7px;
      padding:12px 14px 0;
      overflow:auto;
    }

    .tab{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:#cfdcf0;
      border-radius:999px;
      padding:8px 12px;
      font-size:12px;
      white-space:nowrap;
    }

    .tab.active{background:rgba(60,130,246,.15);border-color:rgba(60,130,246,.34);color:#fff}

    .toolbar{
      padding:14px;
      display:flex;
      gap:9px;
      align-items:center;
      justify-content:space-between;
      flex-wrap:wrap;
      border-bottom:1px solid var(--line);
    }

    .filters{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    .field{
      display:flex;
      flex-direction:column;
      gap:6px;
      min-width:0;
    }

    .field label{
      color:var(--muted);
      font-size:11px;
      letter-spacing:.02em;
    }

    input,select,textarea{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--text);
      border-radius:12px;
      outline:0;
    }

    input,select{height:38px;padding:0 11px;font-size:13px}
    textarea{padding:11px;font-size:13px;resize:vertical;min-height:78px}
    select option{background:#111f34;color:#fff}

    .table-wrap{overflow:auto}
    table{
      width:100%;
      min-width:920px;
      border-collapse:collapse;
    }

    th,td{
      padding:12px 14px;
      text-align:left;
      border-bottom:1px solid rgba(255,255,255,.075);
      vertical-align:middle;
      font-size:12.5px;
    }

    th{
      color:var(--muted);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
      background:rgba(255,255,255,.025);
      position:sticky;
      top:0;
    }

    tr{transition:.15s ease}
    tbody tr:hover{background:rgba(255,255,255,.035)}
    tbody tr.selected{
      background:linear-gradient(90deg, rgba(197,160,33,.12), rgba(60,130,246,.07));
      box-shadow:inset 3px 0 0 var(--gold);
    }

    .case-title{display:flex;flex-direction:column;gap:4px}
    .case-title strong{font-size:13px;color:#fff}
    .case-title span{color:var(--muted);font-size:11.5px}

    .row-actions{display:flex;gap:6px;align-items:center;justify-content:flex-end}

    .context-panel{
      position:sticky;
      top:calc(var(--topbar) + 18px);
      overflow:hidden;
    }

    .context-head{
      padding:15px 16px;
      border-bottom:1px solid var(--line);
      background:linear-gradient(180deg, rgba(255,255,255,.045), transparent);
    }

    .context-body{padding:14px 16px;display:flex;flex-direction:column;gap:13px}

    .kv{
      display:grid;
      grid-template-columns:110px 1fr;
      gap:8px;
      font-size:12.5px;
      align-items:start;
    }

    .kv span:first-child{color:var(--muted)}
    .kv span:last-child{color:#f4f8ff}

    .divider{height:1px;background:var(--line);margin:2px 0}

    .mini-list{
      display:flex;
      flex-direction:column;
      gap:8px;
    }

    .mini-item{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:13px;
      padding:10px;
    }

    .mini-item strong{
      display:flex;
      justify-content:space-between;
      gap:10px;
      font-size:12.5px;
      margin-bottom:6px;
    }

    .mini-item p{
      margin:0;
      color:var(--muted);
      font-size:12px;
      line-height:1.4;
    }

    .config-grid{
      display:grid;
      grid-template-columns:1.15fr .85fr;
      gap:14px;
      padding:14px;
    }

    .form-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.03);
      border-radius:15px;
      padding:14px;
    }

    .form-card h3{
      margin:0 0 12px;
      font-size:14px;
    }

    .fields-2{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
    }

    .check-grid{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:8px;
      margin-top:10px;
    }

    .check{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:12px;
      padding:10px;
      display:flex;
      align-items:flex-start;
      gap:9px;
      font-size:12px;
      color:#d8e4f4;
    }

    .check input{width:15px;height:15px;margin-top:1px;accent-color:var(--gold)}
    .secret-box{
      border:1px solid rgba(197,160,33,.25);
      background:linear-gradient(135deg, rgba(197,160,33,.09), rgba(60,130,246,.055));
      border-radius:14px;
      padding:12px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      margin-top:12px;
    }

    .secret-box code{
      color:#ffe9a6;
      font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size:12px;
    }

    .state-box{
      display:none;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:15px;
      padding:14px;
      margin:14px;
    }

    .state-box.active{display:block}
    .state-box h3{margin:0 0 8px;font-size:14px}
    .state-box p{margin:0;color:var(--muted);font-size:13px;line-height:1.5}

    .skeleton-row{
      height:56px;
      border-radius:12px;
      background:linear-gradient(90deg, rgba(255,255,255,.045), rgba(255,255,255,.095), rgba(255,255,255,.045));
      background-size:220% 100%;
      animation:shimmer 1.25s infinite linear;
      margin:8px 0;
    }

    @keyframes shimmer{
      to{background-position:-220% 0}
    }

    .log-list{
      padding:14px;
      display:flex;
      flex-direction:column;
      gap:10px;
    }

    .log{
      display:grid;
      grid-template-columns:130px 1fr auto;
      gap:12px;
      align-items:start;
      border:1px solid var(--line);
      background:rgba(255,255,255,.03);
      border-radius:14px;
      padding:11px;
      font-size:12px;
    }

    .log time{color:var(--muted)}
    .log strong{display:block;margin-bottom:4px}
    .log p{margin:0;color:var(--muted);line-height:1.4}
    .source-tag{
      font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      color:#b9cdf0;
      font-size:11px;
      border:1px solid var(--line);
      border-radius:999px;
      padding:5px 7px;
      background:rgba(255,255,255,.035);
      white-space:nowrap;
    }

    .drawer,.modal-backdrop,.bottom-sheet{
      position:fixed;
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
      z-index:80;
    }

    .drawer{
      top:0;right:0;bottom:0;
      width:520px;
      max-width:calc(100vw - 18px);
      background:#0b1728;
      border-left:1px solid var(--line);
      box-shadow:-28px 0 80px rgba(0,0,0,.42);
      transform:translateX(105%);
      display:flex;
      flex-direction:column;
    }

    .drawer.open{
      transform:translateX(0);
      opacity:1;
      pointer-events:auto;
    }

    .drawer-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:14px;
      align-items:flex-start;
    }

    .drawer-head h2{margin:0;font-size:17px}
    .drawer-head p{margin:6px 0 0;color:var(--muted);font-size:12.5px;line-height:1.45}
    .drawer-body{padding:16px 18px;overflow:auto;display:flex;flex-direction:column;gap:14px}
    .drawer-foot{margin-top:auto;padding:14px 18px;border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap}

    .modal-backdrop{
      inset:0;
      background:rgba(0,0,0,.58);
      backdrop-filter:blur(8px);
      display:grid;
      place-items:center;
      padding:18px;
    }

    .modal-backdrop.open{
      opacity:1;
      pointer-events:auto;
    }

    .modal{
      width:560px;
      max-width:100%;
      border:1px solid var(--line);
      background:linear-gradient(180deg, #111f34, #0a1628);
      border-radius:20px;
      box-shadow:var(--shadow);
      overflow:hidden;
    }

    .modal-head,.modal-body,.modal-foot{padding:17px}
    .modal-head{border-bottom:1px solid var(--line)}
    .modal-head h2{margin:0;font-size:17px}
    .modal-head p{margin:7px 0 0;color:var(--muted);font-size:13px;line-height:1.45}
    .modal-body{display:flex;flex-direction:column;gap:12px}
    .modal-foot{border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap}

    .approval-card{
      border:1px solid rgba(244,200,79,.25);
      background:rgba(244,200,79,.08);
      border-radius:14px;
      padding:12px;
    }

    .approval-card strong{display:block;font-size:13px;margin-bottom:6px}
    .approval-card p{margin:0;color:#f5deb0;font-size:12.5px;line-height:1.45}

    .ai-box{
      border:1px solid rgba(184,135,255,.25);
      background:linear-gradient(135deg, rgba(184,135,255,.105), rgba(60,130,246,.055));
      border-radius:15px;
      padding:12px;
    }

    .ai-box strong{display:flex;align-items:center;gap:7px;font-size:13px}
    .ai-box p{margin:8px 0 0;color:#d9d0ec;font-size:12.5px;line-height:1.45}

    .dry-run-result{
      border:1px solid rgba(60,130,246,.28);
      background:rgba(60,130,246,.09);
      border-radius:15px;
      padding:13px;
      display:none;
    }

    .dry-run-result.active{display:block}
    .dry-run-grid{
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:9px;
      margin-top:11px;
    }

    .dry-run-grid div{
      border:1px solid var(--line);
      background:rgba(0,0,0,.13);
      border-radius:12px;
      padding:10px;
    }

    .dry-run-grid b{display:block;font-size:18px;margin-bottom:4px}
    .dry-run-grid span{font-size:11px;color:var(--muted)}

    .no-permission{
      border:1px solid rgba(255,107,107,.25);
      background:rgba(255,107,107,.08);
      border-radius:15px;
      padding:13px;
    }

    .bottom-sheet{
      display:none;
    }

    .overlay{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.35);
      z-index:70;
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
    }
    .overlay.open{opacity:1;pointer-events:auto}

    .hidden{display:none!important}

    @media (max-width:1320px){
      .workspace{grid-template-columns:210px minmax(0,1fr)}
      .context-panel{grid-column:1 / -1;position:static}
      .status-strip{grid-template-columns:repeat(3,1fr)}
    }

    @media (max-width:980px){
      :root{--sidebar:0px}
      .app{display:block}
      .sidebar{
        transform:translateX(-102%);
        transition:.22s ease;
        width:286px;
      }
      .sidebar.open{transform:translateX(0)}
      .topbar{left:0;padding:10px 12px}
      .mobile-menu{display:inline-flex}
      .timer-chip,.queue-chip,.integration-chip,.user-chip .user-meta{display:none}
      .top-actions{gap:6px}
      .content{padding:16px 12px 88px}
      .header{grid-template-columns:1fr}
      .header-actions{justify-content:flex-start}
      .status-strip{grid-template-columns:1fr 1fr}
      .workspace{grid-template-columns:1fr}
      .admin-nav{position:static;display:flex;overflow:auto;gap:6px;padding:10px}
      .admin-nav h2{display:none}
      .admin-nav button{min-width:160px;margin:0}
      .config-grid{grid-template-columns:1fr}
      .fields-2{grid-template-columns:1fr}
      .drawer{width:100%;max-width:100%;border-left:0}
    }

    @media (max-width:560px){
      .topbar{height:66px}
      .main{padding-top:66px}
      .search{height:40px}
      .top-actions .icon-btn:nth-child(n+3), .btn-new-text{display:none}
      .content{padding:13px 10px 88px}
      .header h1{font-size:23px}
      .status-strip{grid-template-columns:1fr}
      .metric{min-height:86px}
      .toolbar{align-items:stretch}
      .filters,.toolbar-actions{width:100%}
      .filters .field,.filters input,.filters select{width:100%}
      .tabs{padding-inline:10px}
      .panel-head{flex-direction:column}
      .log{grid-template-columns:1fr}
      .dry-run-grid{grid-template-columns:1fr}
      .check-grid{grid-template-columns:1fr}
      .context-body{padding:12px}
      .kv{grid-template-columns:1fr;gap:2px}
      .drawer{
        top:auto;
        height:88vh;
        border-radius:22px 22px 0 0;
        transform:translateY(105%);
      }
      .drawer.open{transform:translateY(0)}
      .bottom-sheet{
        display:flex;
        left:0;right:0;bottom:0;
        background:rgba(7,17,31,.96);
        border-top:1px solid var(--line);
        padding:8px;
        gap:8px;
        justify-content:space-around;
        z-index:34;
        opacity:1;
        pointer-events:auto;
      }
      .bottom-sheet button{
        flex:1;
        min-height:44px;
        border:1px solid var(--line);
        background:rgba(255,255,255,.045);
        color:#d7e3f5;
        border-radius:14px;
        font-size:11px;
      }
    }
  </style>
</head>
<body>
  <div class="overlay" id="overlay" onclick="closeAll()"></div>

  <div class="app">
    <aside class="sidebar" id="sidebar" aria-label="Navegação principal">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true"></div>
        <div>
          <strong>LegalOS</strong>
          <span>Central jurídica operacional</span>
        </div>
      </div>

      <nav class="nav" aria-label="Módulos do sistema">
        <div class="nav-section">Operação</div>
        <a href="#"><span>Central de Comando</span></a>
        <a href="#"><span>Pessoas</span></a>
        <a href="#"><span>Processos</span></a>
        <a href="#"><span>Documentos</span></a>
        <a href="#"><span>Contratos</span></a>
        <a href="#"><span>CRM</span></a>
        <a href="#"><span>Financeiro</span></a>
        <a href="#"><span>Comunicações</span></a>
        <a href="#"><span>Automações</span></a>
        <a href="#"><span>Relatórios</span></a>
        <div class="nav-section">Controle</div>
        <a class="active" href="#"><span>Administração</span><span class="dot"></span></a>
        <a href="#"><span>Portal do Cliente</span></a>
        <a href="#"><span>IA Jurídica Assistiva</span></a>
      </nav>

      <div class="sidebar-footer">
        <b>Saúde administrativa</b>
        <p>8 rotinas críticas monitoradas. Uma aprovação pendente em Legal hold.</p>
        <div class="mini-meter"><span></span></div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="icon-btn mobile-menu" onclick="toggleSidebar()" aria-label="Abrir menu">☰</button>

        <div class="search" role="search">
          <span aria-hidden="true">⌕</span>
          <input id="globalSearch" type="search" placeholder="Buscar por cliente, processo, hold, documento ou log">
        </div>

        <div class="top-actions">
          <button class="btn primary" onclick="openDrawer('newHold')">＋ <span class="btn-new-text">Novo</span></button>
          <span class="badge blue timer-chip">⏱ 01:42:18</span>
          <button class="icon-btn" onclick="openDrawer('notifications')" aria-label="Notificações">●<span class="notif-dot"></span></button>
          <button class="icon-btn queue-chip" onclick="openDrawer('queue')" aria-label="Fila de automações">⇄</button>
          <span class="badge green integration-chip"><span class="pulse"></span> Integrações OK</span>
          <button class="icon-btn" onclick="openDrawer('ai')" aria-label="IA contextual">IA</button>
          <div class="user-chip">
            <div class="avatar">JD</div>
            <div class="user-meta">
              <strong>Josimar Demo</strong>
              <span>Sócio administrador</span>
            </div>
          </div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Legal hold</strong>
        </div>

        <div class="header">
          <div>
            <h1>Legal hold</h1>
            <p>Governança de preservação obrigatória de documentos, e-mails, anexos, conversas e evidências quando há litígio, investigação, auditoria ou risco regulatório. Cada hold tem escopo, responsável, fonte, permissão, trilha de auditoria e simulação antes de produzir efeito real.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
              <span class="badge gold">Administração</span>
              <span class="badge yellow">1 aguardando aprovação</span>
              <span class="badge purple">IA auditável ativa</span>
              <span class="badge blue">Dry-run obrigatório</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="btn ghost" onclick="showState('logsState')">Ver logs</button>
            <button class="btn blue" onclick="runDryRun()">Simular escopo</button>
            <button class="btn" onclick="openDrawer('exportAudit')">Exportar auditoria</button>
            <button class="btn primary" onclick="openDrawer('saveConfig')">Salvar configuração</button>
          </div>
        </div>

        <section class="status-strip" aria-label="Status geral">
          <article class="metric good">
            <div class="label"><span>Holds ativos</span><span class="badge green">Operacional</span></div>
            <div class="value">12</div>
            <div class="sub">3 com revisão programada nesta semana</div>
          </article>
          <article class="metric warning">
            <div class="label"><span>Aguardando aprovação</span><span class="badge yellow">Humana</span></div>
            <div class="value">1</div>
            <div class="sub">Escopo ampliado para e-mails externos</div>
          </article>
          <article class="metric">
            <div class="label"><span>Documentos preservados</span><span class="badge blue">Fontes</span></div>
            <div class="value">18.426</div>
            <div class="sub">Drive interno, e-mail, DMS e anexos</div>
          </article>
          <article class="metric danger">
            <div class="label"><span>Risco de expiração</span><span class="badge red">Atenção</span></div>
            <div class="value">2</div>
            <div class="sub">Políticas conflitantes com retenção padrão</div>
          </article>
          <article class="metric">
            <div class="label"><span>Custo estimado</span><span class="badge gold">Limite</span></div>
            <div class="value">R$ 842</div>
            <div class="sub">Mês corrente, teto configurado R$ 1.500</div>
          </article>
        </section>

        <section class="workspace">
          <aside class="admin-nav" aria-label="Navegação administrativa">
            <h2>Administração</h2>
            <button onclick="switchAdmin(this,'holdList')" class="active">Legal hold <small>12</small></button>
            <button onclick="switchAdmin(this,'configState')">Configuração <small>policy</small></button>
            <button onclick="switchAdmin(this,'simulationState')">Dry-run <small>simular</small></button>
            <button onclick="switchAdmin(this,'logsState')">Logs e auditoria <small>284</small></button>
            <button onclick="switchAdmin(this,'permissionState')">Permissões <small>RBAC</small></button>
            <button onclick="switchAdmin(this,'integrationState')">Integrações <small>pendente</small></button>
            <button onclick="switchAdmin(this,'statesState')">Estados da tela <small>QA</small></button>
          </aside>

          <section class="panel" id="mainPanel">
            <div class="panel-head">
              <div>
                <h2>Matriz de legal holds</h2>
                <p>Lista operacional com escopo preservado, vínculo de negócio, fonte de dados, responsável, status, último teste e risco.</p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn small" onclick="toggleBulkBar()">Ação em lote</button>
                <button class="btn small blue" onclick="openDrawer('newHold')">Adicionar</button>
              </div>
            </div>

            <div class="tabs">
              <button class="tab active" onclick="filterTab(this,'all')">Todos</button>
              <button class="tab" onclick="filterTab(this,'Ativo')">Ativos</button>
              <button class="tab" onclick="filterTab(this,'Aguardando aprovação')">Aguardando aprovação</button>
              <button class="tab" onclick="filterTab(this,'Dry-run')">Dry-run</button>
              <button class="tab" onclick="filterTab(this,'Integração pendente')">Integração pendente</button>
              <button class="tab" onclick="filterTab(this,'Sem permissão')">Sem permissão</button>
            </div>

            <div class="toolbar">
              <div class="filters">
                <div class="field">
                  <label for="filterText">Filtro textual</label>
                  <input id="filterText" type="search" placeholder="Cliente, fonte ou responsável" oninput="applyTextFilter()">
                </div>
                <div class="field">
                  <label for="riskFilter">Risco</label>
                  <select id="riskFilter" onchange="applyTextFilter()">
                    <option value="">Todos os riscos</option>
                    <option>Alto</option>
                    <option>Médio</option>
                    <option>Baixo</option>
                  </select>
                </div>
                <div class="field">
                  <label for="sourceFilter">Fonte</label>
                  <select id="sourceFilter" onchange="applyTextFilter()">
                    <option value="">Todas as fontes</option>
                    <option>E-mail</option>
                    <option>DMS</option>
                    <option>Drive</option>
                    <option>WhatsApp corporativo</option>
                  </select>
                </div>
              </div>
              <div class="toolbar-actions" id="bulkBar" style="display:none">
                <button class="btn small blue" onclick="openDrawer('bulkAction')">Aplicar retenção em lote</button>
                <button class="btn small danger" onclick="openModal('revokeModal')">Revogar selecionados</button>
              </div>
            </div>

            <div id="holdList" class="panel-state">
              <div class="table-wrap">
                <table aria-label="Tabela de legal holds">
                  <thead>
                    <tr>
                      <th><input type="checkbox" aria-label="Selecionar todos"></th>
                      <th>Hold / vínculo</th>
                      <th>Status</th>
                      <th>Escopo</th>
                      <th>Fonte</th>
                      <th>Responsável</th>
                      <th>Último teste</th>
                      <th>Risco</th>
                      <th style="text-align:right">Ações</th>
                    </tr>
                  </thead>
                  <tbody id="holdRows">
                    <tr class="selected" data-status="Ativo" data-risk="Alto" data-source="E-mail DMS" onclick="selectHold(0)">
                      <td><input type="checkbox" checked onclick="event.stopPropagation()"></td>
                      <td>
                        <div class="case-title">
                          <strong>Hold LH-2026-014 · Atlas Equipamentos Ltda.</strong>
                          <span>Contencioso estratégico · Contrato Demo de fornecimento</span>
                        </div>
                      </td>
                      <td><span class="badge green">Ativo</span></td>
                      <td>E-mails, anexos, DMS e pastas do caso</td>
                      <td>E-mail + DMS</td>
                      <td>Maria Demo Oliveira</td>
                      <td>22/06/2026 14:32</td>
                      <td><span class="badge red">Alto</span></td>
                      <td>
                        <div class="row-actions">
                          <button class="btn small" onclick="event.stopPropagation();openDrawer('editHold')">Editar</button>
                          <button class="btn small blue" onclick="event.stopPropagation();runDryRun()">Testar</button>
                        </div>
                      </td>
                    </tr>
                    <tr data-status="Aguardando aprovação" data-risk="Médio" data-source="Drive" onclick="selectHold(1)">
                      <td><input type="checkbox" onclick="event.stopPropagation()"></td>
                      <td>
                        <div class="case-title">
                          <strong>Hold LH-2026-015 · Grupo Horizonte S.A.</strong>
                          <span>Investigação interna · Documentos societários demonstrativos</span>
                        </div>
                      </td>
                      <td><span class="badge yellow">Aguardando aprovação</span></td>
                      <td>Drive societário, atas e versões assinadas</td>
                      <td>Drive</td>
                      <td>João Exemplo Santos</td>
                      <td>22/06/2026 12:18</td>
                      <td><span class="badge yellow">Médio</span></td>
                      <td>
                        <div class="row-actions">
                          <button class="btn small" onclick="event.stopPropagation();openDrawer('approval')">Aprovar</button>
                          <button class="btn small danger" onclick="event.stopPropagation();openModal('revokeModal')">Revogar</button>
                        </div>
                      </td>
                    </tr>
                    <tr data-status="Dry-run" data-risk="Baixo" data-source="WhatsApp corporativo" onclick="selectHold(2)">
                      <td><input type="checkbox" onclick="event.stopPropagation()"></td>
                      <td>
                        <div class="case-title">
                          <strong>Hold LH-2026-016 · Contrato Demo</strong>
                          <span>Pré-litígio · Conversas corporativas e anexos</span>
                        </div>
                      </td>
                      <td><span class="badge blue">Dry-run</span></td>
                      <td>Mensagens, anexos e exportações controladas</td>
                      <td>WhatsApp corporativo</td>
                      <td>Maria Demo Oliveira</td>
                      <td>21/06/2026 18:09</td>
                      <td><span class="badge green">Baixo</span></td>
                      <td>
                        <div class="row-actions">
                          <button class="btn small blue" onclick="event.stopPropagation();runDryRun()">Simular</button>
                          <button class="btn small" onclick="event.stopPropagation();openDrawer('editHold')">Editar</button>
                        </div>
                      </td>
                    </tr>
                    <tr data-status="Integração pendente" data-risk="Alto" data-source="E-mail" onclick="selectHold(3)">
                      <td><input type="checkbox" onclick="event.stopPropagation()"></td>
                      <td>
                        <div class="case-title">
                          <strong>Hold LH-2026-017 · Documento Demo</strong>
                          <span>Auditoria externa · Caixa compartilhada compliance.test</span>
                        </div>
                      </td>
                      <td><span class="badge purple">Integração pendente</span></td>
                      <td>Mailbox, metadados e anexos de 01/05 a 21/06</td>
                      <td>E-mail</td>
                      <td>Roberta Exemplo Lima</td>
                      <td>Falhou em 22/06/2026 09:44</td>
                      <td><span class="badge red">Alto</span></td>
                      <td>
                        <div class="row-actions">
                          <button class="btn small blue" onclick="event.stopPropagation();openDrawer('integrationTest')">Testar</button>
                          <button class="btn small" onclick="event.stopPropagation();showState('integrationState')">Ver pendência</button>
                        </div>
                      </td>
                    </tr>
                    <tr data-status="Sem permissão" data-risk="Médio" data-source="DMS" onclick="selectHold(4)">
                      <td><input type="checkbox" onclick="event.stopPropagation()"></td>
                      <td>
                        <div class="case-title">
                          <strong>Hold LH-2026-018 · Publicação fictícia de 19/06/2026</strong>
                          <span>Monitoramento regulatório · Preservação condicionada</span>
                        </div>
                      </td>
                      <td><span class="badge red">Sem permissão</span></td>
                      <td>Pastas restritas, notas técnicas e versões internas</td>
                      <td>DMS</td>
                      <td>João Exemplo Santos</td>
                      <td>Não executado</td>
                      <td><span class="badge yellow">Médio</span></td>
                      <td>
                        <div class="row-actions">
                          <button class="btn small" onclick="event.stopPropagation();showState('permissionState')">Permissões</button>
                          <button class="btn small danger" onclick="event.stopPropagation();openModal('accessModal')">Solicitar</button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div id="noResults" class="state-box">
                <h3>Filtro sem resultado</h3>
                <p>Nenhum legal hold corresponde aos filtros atuais. Revise o termo de busca, o risco ou a fonte selecionada. A matriz não foi alterada.</p>
              </div>
            </div>

            <div id="configState" class="panel-state hidden">
              <div class="config-grid">
                <div class="form-card">
                  <h3>Formulário de configuração do hold</h3>
                  <div class="fields-2">
                    <div class="field">
                      <label>Nome da configuração</label>
                      <input value="Hold padrão para pré-litígio empresarial">
                    </div>
                    <div class="field">
                      <label>Responsável técnico</label>
                      <select>
                        <option>Maria Demo Oliveira</option>
                        <option>João Exemplo Santos</option>
                        <option>Roberta Exemplo Lima</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Perfil mínimo para ativação</label>
                      <select>
                        <option>Sócio administrador</option>
                        <option>DPO / Compliance</option>
                        <option>Responsável técnico</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Prazo de revisão</label>
                      <select>
                        <option>A cada 30 dias</option>
                        <option>A cada 60 dias</option>
                        <option>A cada 90 dias</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Limite mensal estimado</label>
                      <input value="R$ 1.500,00">
                    </div>
                    <div class="field">
                      <label>Status padrão</label>
                      <select>
                        <option>Dry-run antes da ativação</option>
                        <option>Aguardando aprovação</option>
                        <option>Ativo após confirmação humana</option>
                      </select>
                    </div>
                  </div>
                  <div class="field" style="margin-top:12px">
                    <label>Justificativa obrigatória</label>
                    <textarea>Preservar evidências digitais e documentos vinculados a risco de litígio, investigação interna ou auditoria, sem alterar cadeia de custódia demonstrativa.</textarea>
                  </div>
                  <div class="check-grid">
                    <label class="check"><input type="checkbox" checked> Bloquear descarte automático enquanto o hold estiver ativo</label>
                    <label class="check"><input type="checkbox" checked> Exigir dry-run antes de ampliar escopo</label>
                    <label class="check"><input type="checkbox" checked> Registrar hash e origem de cada fonte preservada</label>
                    <label class="check"><input type="checkbox"> Notificar cliente externo via portal demonstrativo</label>
                  </div>
                  <div class="secret-box">
                    <div>
                      <span class="badge gold">Segredo mascarado</span><br>
                      <code>lh_sec_••••••••••••_8F2A</code>
                    </div>
                    <button class="btn small" onclick="openDrawer('secret')">Revelar sob aprovação</button>
                  </div>
                </div>

                <div class="form-card">
                  <h3>Teste de integração e política</h3>
                  <div class="mini-list">
                    <div class="mini-item">
                      <strong>Conector DMS <span class="badge green">OK</span></strong>
                      <p>Último teste: 22/06/2026 14:32. Permissão: leitura, bloqueio lógico e trilha de auditoria.</p>
                    </div>
                    <div class="mini-item">
                      <strong>Mailbox compliance.test <span class="badge purple">Pendente</span></strong>
                      <p>OAuth demonstrativo expirado. Ativação real bloqueada até reconexão e aprovação humana.</p>
                    </div>
                    <div class="mini-item">
                      <strong>Retenção padrão <span class="badge yellow">Conflito</span></strong>
                      <p>2 políticas de descarte em 90 dias serão suspensas durante o hold.</p>
                    </div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
                    <button class="btn blue" onclick="openDrawer('integrationTest')">Testar integração</button>
                    <button class="btn" onclick="runDryRun()">Simular impacto</button>
                    <button class="btn primary" onclick="openDrawer('saveConfig')">Salvar</button>
                  </div>
                </div>
              </div>
            </div>

            <div id="simulationState" class="panel-state hidden">
              <div class="state-box active">
                <h3>Dry-run de preservação</h3>
                <p>A simulação calcula fontes afetadas, permissões insuficientes, custo estimado e políticas que seriam suspensas. Nada é aplicado sem confirmação humana.</p>
              </div>
              <div class="config-grid">
                <div class="form-card">
                  <h3>Parâmetros do dry-run</h3>
                  <div class="fields-2">
                    <div class="field">
                      <label>Cliente demonstrativo</label>
                      <select><option>Atlas Equipamentos Ltda.</option><option>Grupo Horizonte S.A.</option></select>
                    </div>
                    <div class="field">
                      <label>Janela de preservação</label>
                      <select><option>Últimos 180 dias</option><option>Últimos 90 dias</option><option>Período customizado</option></select>
                    </div>
                    <div class="field">
                      <label>Fonte principal</label>
                      <select><option>E-mail + DMS</option><option>Drive</option><option>WhatsApp corporativo</option></select>
                    </div>
                    <div class="field">
                      <label>Permissão operacional</label>
                      <select><option>Leitura e bloqueio lógico</option><option>Somente leitura</option><option>Auditoria apenas</option></select>
                    </div>
                  </div>
                  <button class="btn blue" style="margin-top:13px" onclick="runDryRun()">Executar dry-run</button>
                </div>
                <div class="dry-run-result active" id="dryRunResult">
                  <span class="badge blue">Resultado da simulação</span>
                  <h3 style="margin:10px 0 6px">Escopo preservável sem efeito real</h3>
                  <p style="margin:0;color:var(--muted);font-size:13px;line-height:1.45">Fonte: DMS demo + mailbox juridico.test. Vínculo: LH-2026-014. Status: pronto para aprovação. Auditoria: simulação registrada sem alteração de documentos.</p>
                  <div class="dry-run-grid">
                    <div><b>4.812</b><span>itens localizados</span></div>
                    <div><b>37</b><span>permissões ajustáveis</span></div>
                    <div><b>R$ 214</b><span>custo estimado/mês</span></div>
                  </div>
                  <button class="btn primary" style="margin-top:12px" onclick="openDrawer('approval')">Enviar para aprovação</button>
                </div>
              </div>
            </div>

            <div id="logsState" class="panel-state hidden">
              <div class="log-list">
                <div class="log">
                  <time>22/06/2026 14:32</time>
                  <div>
                    <strong>Dry-run executado em LH-2026-014</strong>
                    <p>4.812 itens identificados; 0 bloqueios aplicados; hash de simulação registrado.</p>
                  </div>
                  <span class="source-tag">audit://hold/014/dryrun</span>
                </div>
                <div class="log">
                  <time>22/06/2026 13:57</time>
                  <div>
                    <strong>Escopo ampliado aguardando aprovação</strong>
                    <p>Solicitação feita por Maria Demo Oliveira para incluir anexos de e-mail externo.</p>
                  </div>
                  <span class="source-tag">approval://pending/77</span>
                </div>
                <div class="log">
                  <time>22/06/2026 09:44</time>
                  <div>
                    <strong>Falha recuperável em integração</strong>
                    <p>Token demonstrativo de mailbox expirado. A rotina foi pausada sem perda de trilha.</p>
                  </div>
                  <span class="source-tag">mailbox://oauth/demo</span>
                </div>
                <div class="log">
                  <time>21/06/2026 18:09</time>
                  <div>
                    <strong>Permissão negada para pasta restrita</strong>
                    <p>Usuário sem perfil de DPO/Compliance tentou ativar hold em repositório sensível.</p>
                  </div>
                  <span class="source-tag">rbac://deny/hold</span>
                </div>
              </div>
            </div>

            <div id="permissionState" class="panel-state hidden">
              <div class="config-grid">
                <div class="form-card">
                  <h3>Matriz de permissões</h3>
                  <div class="mini-list">
                    <div class="mini-item">
                      <strong>Sócio administrador <span class="badge green">Total</span></strong>
                      <p>Pode criar, simular, aprovar, revogar, exportar auditoria e revelar segredo com dupla confirmação.</p>
                    </div>
                    <div class="mini-item">
                      <strong>Responsável técnico <span class="badge blue">Operacional</span></strong>
                      <p>Pode criar rascunhos, executar dry-run, anexar justificativa e solicitar aprovação.</p>
                    </div>
                    <div class="mini-item">
                      <strong>DPO / Compliance <span class="badge gold">Sensível</span></strong>
                      <p>Pode aprovar escopo com dados pessoais, revisar conflito de retenção e assinar relatório de auditoria.</p>
                    </div>
                    <div class="mini-item">
                      <strong>Colaborador padrão <span class="badge red">Bloqueado</span></strong>
                      <p>Sem permissão para ativar, revogar ou exportar holds. Pode apenas visualizar quando vinculado ao caso.</p>
                    </div>
                  </div>
                </div>
                <div class="no-permission">
                  <span class="badge red">Estado sem permissão</span>
                  <h3 style="margin:10px 0 7px">Ação crítica bloqueada</h3>
                  <p style="margin:0;color:#ffd6d6;font-size:13px;line-height:1.5">O usuário demonstrativo atual não possui autorização isolada para revogar hold com fonte externa. É necessária aprovação de sócio administrador e registro de motivo.</p>
                  <button class="btn danger" style="margin-top:12px" onclick="openModal('accessModal')">Solicitar elevação temporária</button>
                </div>
              </div>
            </div>

            <div id="integrationState" class="panel-state hidden">
              <div class="state-box active">
                <h3>Integração pendente</h3>
                <p>O conector de e-mail está aguardando renovação de credencial demonstrativa. Holds existentes continuam preservados; novos bloqueios nessa fonte ficam em fila segura até reconexão.</p>
              </div>
              <div class="config-grid">
                <div class="form-card">
                  <h3>Conectores afetados</h3>
                  <div class="mini-list">
                    <div class="mini-item">
                      <strong>Mailbox jurídico <span class="badge purple">OAuth expirado</span></strong>
                      <p>Conta: juridico.demo@test. Último sucesso: 21/06/2026 20:10. Última falha: 22/06/2026 09:44.</p>
                    </div>
                    <div class="mini-item">
                      <strong>DMS interno <span class="badge green">Operacional</span></strong>
                      <p>Bloqueio lógico e trilha de auditoria funcionando normalmente.</p>
                    </div>
                  </div>
                </div>
                <div class="form-card">
                  <h3>Teste recuperável</h3>
                  <p style="color:var(--muted);font-size:13px;line-height:1.5;margin-top:0">Executar teste não altera o escopo preservado. A ação registra fonte, status, usuário e horário.</p>
                  <button class="btn blue" onclick="openDrawer('integrationTest')">Testar novamente</button>
                  <button class="btn" onclick="showState('logsState')">Ver falhas no log</button>
                </div>
              </div>
            </div>

            <div id="statesState" class="panel-state hidden">
              <div class="state-box active">
                <h3>Estados intermediários acessíveis</h3>
                <p>Use os botões abaixo para visualizar carregando, vazio, filtro sem resultado, erro recuperável, dry-run, aguardando aprovação e sem permissão.</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
                  <button class="btn small" onclick="demoLoading()">Carregando</button>
                  <button class="btn small" onclick="demoEmpty()">Vazio</button>
                  <button class="btn small" onclick="demoNoResult()">Filtro sem resultado</button>
                  <button class="btn small danger" onclick="demoError()">Erro recuperável</button>
                  <button class="btn small blue" onclick="showState('simulationState')">Dry-run</button>
                  <button class="btn small" onclick="openDrawer('approval')">Aguardando aprovação</button>
                  <button class="btn small danger" onclick="showState('permissionState')">Sem permissão</button>
                </div>
              </div>
              <div id="stateDemoArea" class="state-box active">
                <h3>Prévia de estado</h3>
                <p>Selecione um estado acima para renderizar a condição operacional correspondente.</p>
              </div>
            </div>
          </section>

          <aside class="context-panel" aria-label="Preview lateral do legal hold">
            <div class="context-head">
              <h2 id="previewTitle">LH-2026-014 · Atlas Equipamentos Ltda.</h2>
              <p>Preview lateral com fonte, vínculo, status, permissão e auditoria antes de qualquer ação crítica.</p>
            </div>
            <div class="context-body">
              <div style="display:flex;gap:7px;flex-wrap:wrap">
                <span class="badge green" id="previewStatus">Ativo</span>
                <span class="badge red" id="previewRisk">Risco alto</span>
                <span class="badge gold">Preservação obrigatória</span>
              </div>

              <div class="divider"></div>

              <div class="kv"><span>Vínculo</span><span id="previewLink">Contencioso estratégico · Contrato Demo de fornecimento</span></div>
              <div class="kv"><span>Fonte</span><span id="previewSource">E-mail + DMS</span></div>
              <div class="kv"><span>Escopo</span><span id="previewScope">E-mails, anexos, DMS e pastas do caso</span></div>
              <div class="kv"><span>Responsável</span><span id="previewOwner">Maria Demo Oliveira</span></div>
              <div class="kv"><span>Permissão</span><span>Leitura, bloqueio lógico, auditoria e exportação controlada</span></div>
              <div class="kv"><span>Último teste</span><span id="previewTest">22/06/2026 14:32</span></div>
              <div class="kv"><span>Custo</span><span>R$ 214/mês estimado dentro do limite</span></div>

              <div class="divider"></div>

              <div class="ai-box">
                <strong>✦ IA contextual auditável</strong>
                <p>Recomendação: manter hold ativo. Há conflito com política de descarte em 90 dias para anexos de e-mail. A IA não executa bloqueio, apenas sugere revisão e registra a análise.</p>
              </div>

              <div class="mini-list">
                <div class="mini-item">
                  <strong>Última auditoria <span class="source-tag">audit://hold/014</span></strong>
                  <p>Dry-run confirmado, hash de simulação gerado e sem alteração real fora do fluxo aprovado.</p>
                </div>
                <div class="mini-item">
                  <strong>Próxima revisão <span class="badge yellow">26/06/2026</span></strong>
                  <p>Revisão de escopo e confirmação de permanência por responsável técnico.</p>
                </div>
              </div>

              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn blue" onclick="runDryRun()">Simular</button>
                <button class="btn" onclick="openDrawer('editHold')">Editar</button>
                <button class="btn danger" onclick="openModal('revokeModal')">Revogar</button>
              </div>
            </div>
          </aside>
        </section>
      </section>
    </main>
  </div>

  <aside class="drawer" id="drawer" aria-modal="true" role="dialog">
    <div class="drawer-head">
      <div>
        <h2 id="drawerTitle">Drawer</h2>
        <p id="drawerSubtitle">Detalhes operacionais</p>
      </div>
      <button class="icon-btn" onclick="closeAll()" aria-label="Fechar">×</button>
    </div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-foot" id="drawerFoot"></div>
  </aside>

  <div class="modal-backdrop" id="revokeModal">
    <div class="modal">
      <div class="modal-head">
        <h2>Confirmar revogação de legal hold</h2>
        <p>Esta é uma ação sensível. A revogação remove o bloqueio lógico para novas políticas de descarte, mas preserva a trilha de auditoria.</p>
      </div>
      <div class="modal-body">
        <div class="approval-card">
          <strong>Fonte e vínculo afetados</strong>
          <p>Hold LH-2026-014 · Atlas Equipamentos Ltda. · Fonte: E-mail + DMS · Permissão exigida: Sócio administrador + justificativa.</p>
        </div>
        <div class="field">
          <label>Digite REVOGAR para confirmar</label>
          <input id="revokeConfirm" placeholder="REVOGAR">
        </div>
        <div class="field">
          <label>Motivo obrigatório</label>
          <textarea placeholder="Descreva o fundamento administrativo da revogação"></textarea>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn" onclick="closeAll()">Cancelar</button>
        <button class="btn danger" onclick="confirmCritical('revokeConfirm','Revogação registrada como pendente de segunda aprovação.')">Confirmar revogação</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="accessModal">
    <div class="modal">
      <div class="modal-head">
        <h2>Solicitar elevação temporária</h2>
        <p>O pedido cria um evento auditável e não libera a ação automaticamente. Um aprovador autorizado precisa confirmar.</p>
      </div>
      <div class="modal-body">
        <div class="field">
          <label>Perfil solicitado</label>
          <select>
            <option>DPO / Compliance por 2 horas</option>
            <option>Sócio administrador por 1 hora</option>
            <option>Responsável técnico por 4 horas</option>
          </select>
        </div>
        <div class="field">
          <label>Justificativa</label>
          <textarea>Necessidade de revisar escopo restrito de legal hold demonstrativo antes da reunião interna.</textarea>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn" onclick="closeAll()">Cancelar</button>
        <button class="btn primary" onclick="closeAll();openDrawer('approval')">Enviar solicitação</button>
      </div>
    </div>
  </div>

  <nav class="bottom-sheet" aria-label="Atalhos mobile">
    <button onclick="openDrawer('newHold')">Novo</button>
    <button onclick="runDryRun()">Dry-run</button>
    <button onclick="showState('logsState')">Logs</button>
    <button onclick="openDrawer('ai')">IA</button>
  </nav>

  <script>
    const holds = [
      {
        title:'LH-2026-014 · Atlas Equipamentos Ltda.',
        status:'Ativo',
        risk:'Risco alto',
        riskClass:'red',
        link:'Contencioso estratégico · Contrato Demo de fornecimento',
        source:'E-mail + DMS',
        scope:'E-mails, anexos, DMS e pastas do caso',
        owner:'Maria Demo Oliveira',
        test:'22/06/2026 14:32'
      },
      {
        title:'LH-2026-015 · Grupo Horizonte S.A.',
        status:'Aguardando aprovação',
        risk:'Risco médio',
        riskClass:'yellow',
        link:'Investigação interna · Documentos societários demonstrativos',
        source:'Drive',
        scope:'Drive societário, atas e versões assinadas',
        owner:'João Exemplo Santos',
        test:'22/06/2026 12:18'
      },
      {
        title:'LH-2026-016 · Contrato Demo',
        status:'Dry-run',
        risk:'Risco baixo',
        riskClass:'green',
        link:'Pré-litígio · Conversas corporativas e anexos',
        source:'WhatsApp corporativo',
        scope:'Mensagens, anexos e exportações controladas',
        owner:'Maria Demo Oliveira',
        test:'21/06/2026 18:09'
      },
      {
        title:'LH-2026-017 · Documento Demo',
        status:'Integração pendente',
        risk:'Risco alto',
        riskClass:'red',
        link:'Auditoria externa · Caixa compartilhada compliance.test',
        source:'E-mail',
        scope:'Mailbox, metadados e anexos de 01/05 a 21/06',
        owner:'Roberta Exemplo Lima',
        test:'Falhou em 22/06/2026 09:44'
      },
      {
        title:'LH-2026-018 · Publicação fictícia de 19/06/2026',
        status:'Sem permissão',
        risk:'Risco médio',
        riskClass:'yellow',
        link:'Monitoramento regulatório · Preservação condicionada',
        source:'DMS',
        scope:'Pastas restritas, notas técnicas e versões internas',
        owner:'João Exemplo Santos',
        test:'Não executado'
      }
    ];

    const drawerContent = {
      newHold:{
        title:'Adicionar legal hold',
        subtitle:'Wizard administrativo com fonte, vínculo, escopo, permissões e dry-run obrigatório.',
        body:`
          <div class="form-card">
            <h3>1. Identificação</h3>
            <div class="fields-2">
              <div class="field"><label>Cliente demonstrativo</label><select><option>Atlas Equipamentos Ltda.</option><option>Grupo Horizonte S.A.</option></select></div>
              <div class="field"><label>Tipo de evento</label><select><option>Pré-litígio</option><option>Investigação interna</option><option>Auditoria externa</option><option>Risco regulatório</option></select></div>
              <div class="field"><label>Responsável</label><select><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option></select></div>
              <div class="field"><label>Status inicial</label><select><option>Dry-run</option><option>Aguardando aprovação</option></select></div>
            </div>
          </div>
          <div class="form-card">
            <h3>2. Escopo e fontes</h3>
            <div class="check-grid">
              <label class="check"><input type="checkbox" checked> E-mails e anexos</label>
              <label class="check"><input type="checkbox" checked> DMS / documentos internos</label>
              <label class="check"><input type="checkbox"> Drive societário</label>
              <label class="check"><input type="checkbox"> WhatsApp corporativo</label>
            </div>
          </div>
          <div class="approval-card">
            <strong>Próxima etapa obrigatória</strong>
            <p>Antes de ativar, execute dry-run para calcular impacto, permissões e custo. A ativação real exige confirmação humana.</p>
          </div>
        `,
        foot:`<button class="btn" onclick="closeAll()">Cancelar</button><button class="btn blue" onclick="closeAll();runDryRun()">Executar dry-run</button><button class="btn primary" onclick="openDrawer('approval')">Enviar para aprovação</button>`
      },
      editHold:{
        title:'Editar legal hold selecionado',
        subtitle:'Alterações de escopo ficam em aprovação quando afetam fonte externa, custo ou retenção.',
        body:`
          <div class="form-card">
            <h3>Escopo atual</h3>
            <div class="fields-2">
              <div class="field"><label>Hold</label><input value="LH-2026-014 · Atlas Equipamentos Ltda."></div>
              <div class="field"><label>Responsável</label><select><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option></select></div>
              <div class="field"><label>Fonte</label><select><option>E-mail + DMS</option><option>DMS apenas</option><option>Drive + DMS</option></select></div>
              <div class="field"><label>Revisão</label><select><option>26/06/2026</option><option>30/06/2026</option></select></div>
            </div>
            <div class="field" style="margin-top:12px"><label>Motivo da alteração</label><textarea>Atualizar escopo para incluir anexos vinculados ao Contrato Demo.</textarea></div>
          </div>
          <div class="ai-box"><strong>✦ Análise auditável</strong><p>A ampliação de fonte externa pode aumentar custo em R$ 78/mês e exige aprovação por sócio administrador.</p></div>
        `,
        foot:`<button class="btn" onclick="closeAll()">Descartar</button><button class="btn blue" onclick="runDryRun()">Simular alteração</button><button class="btn primary" onclick="openDrawer('saveConfig')">Salvar alteração</button>`
      },
      approval:{
        title:'Aguardando aprovação humana',
        subtitle:'Ação crítica pendente de revisão com fonte, vínculo, status, permissão e auditoria.',
        body:`
          <div class="approval-card">
            <strong>Solicitação pendente #APR-2026-077</strong>
            <p>Ampliar LH-2026-015 para incluir e-mails externos e anexos. Solicitante: Maria Demo Oliveira. Fonte: Drive + mailbox juridico.demo@test.</p>
          </div>
          <div class="kv"><span>Permissão exigida</span><span>Sócio administrador ou DPO/Compliance</span></div>
          <div class="kv"><span>Status</span><span>Aguardando aprovação desde 22/06/2026 13:57</span></div>
          <div class="kv"><span>Auditoria</span><span>approval://pending/77</span></div>
          <div class="field"><label>Comentário do aprovador</label><textarea>Escopo aprovado para preservação demonstrativa, condicionado à revisão em 30 dias.</textarea></div>
        `,
        foot:`<button class="btn" onclick="closeAll()">Voltar</button><button class="btn danger" onclick="openModal('revokeModal')">Rejeitar</button><button class="btn primary" onclick="closeAll();demoApproved()">Aprovar e registrar</button>`
      },
      integrationTest:{
        title:'Teste de integração',
        subtitle:'Teste recuperável com registro de fonte, permissão, vínculo e resultado.',
        body:`
          <div class="form-card">
            <h3>Conector testado</h3>
            <div class="kv"><span>Fonte</span><span>Mailbox juridico.demo@test</span></div>
            <div class="kv"><span>Permissão</span><span>Leitura de metadados, anexos e bloqueio lógico</span></div>
            <div class="kv"><span>Último erro</span><span>OAuth demonstrativo expirado</span></div>
          </div>
          <div class="state-box active">
            <h3>Resultado do teste</h3>
            <p>Falha recuperável: credencial expirada. Nenhum hold foi removido. A fila permanece pausada para esta fonte e o evento foi registrado em log.</p>
          </div>
        `,
        foot:`<button class="btn" onclick="closeAll()">Fechar</button><button class="btn blue" onclick="demoReconnect()">Simular reconexão</button><button class="btn primary" onclick="showState('logsState');closeAll()">Ver log</button>`
      },
      saveConfig:{
        title:'Confirmar salvamento da configuração',
        subtitle:'Salvar configuração administrativa cria evento auditável e pode exigir aprovação quando houver conflito.',
        body:`
          <div class="approval-card">
            <strong>Resumo do impacto</strong>
            <p>2 políticas de descarte serão suspensas para holds ativos. 1 conector está pendente. Alterações sensíveis ficarão como aguardando aprovação.</p>
          </div>
          <div class="field"><label>Versão da política</label><input value="legal-hold-policy-v03-demo"></div>
          <div class="field"><label>Comentário de auditoria</label><textarea>Atualização demonstrativa da política padrão de legal hold com dry-run obrigatório.</textarea></div>
        `,
        foot:`<button class="btn" onclick="closeAll()">Cancelar</button><button class="btn blue" onclick="runDryRun()">Simular antes</button><button class="btn primary" onclick="closeAll();demoSaved()">Salvar e registrar</button>`
      },
      exportAudit:{
        title:'Exportar auditoria',
        subtitle:'Exportação controlada com escopo, período, fonte e justificativa.',
        body:`
          <div class="fields-2">
            <div class="field"><label>Período</label><select><option>Últimos 30 dias</option><option>Últimos 90 dias</option><option>Todo o histórico</option></select></div>
            <div class="field"><label>Formato</label><select><option>PDF demonstrativo</option><option>CSV demonstrativo</option><option>JSON auditável</option></select></div>
            <div class="field"><label>Escopo</label><select><option>Hold selecionado</option><option>Todos os holds ativos</option><option>Somente falhas e aprovações</option></select></div>
            <div class="field"><label>Nível de detalhe</label><select><option>Fonte + usuário + hash</option><option>Resumo executivo</option></select></div>
          </div>
          <div class="approval-card"><strong>Aviso de segurança</strong><p>A exportação não contém dados reais. Em produção, exigiria permissão de auditoria e registro de finalidade.</p></div>
        `,
        foot:`<button class="btn" onclick="closeAll()">Cancelar</button><button class="btn primary" onclick="closeAll();demoExport()">Gerar exportação</button>`
      },
      bulkAction:{
        title:'Ação em lote',
        subtitle:'Aplicar preservação a múltiplos holds sem perder vínculo individual e trilha de auditoria.',
        body:`
          <div class="approval-card"><strong>3 itens selecionados</strong><p>A ação em lote ficará em dry-run até aprovação. Cada hold mantém fonte, vínculo e log próprio.</p></div>
          <div class="field"><label>Ação</label><select><option>Aplicar bloqueio lógico</option><option>Agendar revisão</option><option>Exportar auditoria selecionada</option></select></div>
          <div class="field"><label>Justificativa</label><textarea>Padronizar preservação demonstrativa para grupo de eventos relacionados.</textarea></div>
        `,
        foot:`<button class="btn" onclick="closeAll()">Cancelar</button><button class="btn blue" onclick="runDryRun()">Simular lote</button><button class="btn primary" onclick="openDrawer('approval')">Enviar lote para aprovação</button>`
      },
      secret:{
        title:'Segredo / certificado mascarado',
        subtitle:'Revelação protegida por dupla confirmação e finalidade registrada.',
        body:`
          <div class="no-permission">
            <span class="badge red">Acesso restrito</span>
            <h3 style="margin:10px 0 6px">Segredo não revelado</h3>
            <p style="margin:0;color:#ffd6d6;font-size:13px;line-height:1.5">O segredo lh_sec_••••••••••••_8F2A só pode ser revelado com aprovação temporária e justificativa. A tela mostra apenas versão mascarada.</p>
          </div>
          <div class="field"><label>Finalidade</label><textarea>Teste de conector demonstrativo em ambiente controlado.</textarea></div>
        `,
        foot:`<button class="btn" onclick="closeAll()">Fechar</button><button class="btn danger" onclick="openModal('accessModal')">Solicitar revelação</button>`
      },
      notifications:{
        title:'Notificações administrativas',
        subtitle:'Eventos críticos recentes da área de Administração.',
        body:`
          <div class="mini-list">
            <div class="mini-item"><strong>Legal hold aguardando aprovação <span class="badge yellow">13:57</span></strong><p>Escopo ampliado em LH-2026-015.</p></div>
            <div class="mini-item"><strong>Integração pendente <span class="badge purple">09:44</span></strong><p>Mailbox jurídico com credencial demonstrativa expirada.</p></div>
            <div class="mini-item"><strong>Política em conflito <span class="badge red">Ontem</span></strong><p>Retenção padrão de 90 dias bloqueada por hold ativo.</p></div>
          </div>
        `,
        foot:`<button class="btn primary" onclick="closeAll()">Marcar como revisado</button>`
      },
      queue:{
        title:'Fila de automações',
        subtitle:'Rotinas pausadas, pendentes e concluídas para legal hold.',
        body:`
          <div class="mini-list">
            <div class="mini-item"><strong>Preservar anexos DMS <span class="badge green">Concluído</span></strong><p>LH-2026-014 · 22/06/2026 14:32.</p></div>
            <div class="mini-item"><strong>Capturar mailbox externo <span class="badge purple">Pausado</span></strong><p>Aguardando reconexão do OAuth demonstrativo.</p></div>
            <div class="mini-item"><strong>Revisão de escopo <span class="badge yellow">Agendado</span></strong><p>26/06/2026 · responsável Maria Demo Oliveira.</p></div>
          </div>
        `,
        foot:`<button class="btn" onclick="showState('logsState');closeAll()">Ver logs</button><button class="btn primary" onclick="closeAll()">Fechar</button>`
      },
      ai:{
        title:'IA contextual auditável',
        subtitle:'A IA sugere, resume e classifica. Não ativa, revoga ou altera hold sem pessoa responsável.',
        body:`
          <div class="ai-box">
            <strong>✦ Recomendações do contexto</strong>
            <p>1. Revisar conflito entre descarte automático e LH-2026-014. 2. Reautenticar mailbox antes de aprovar LH-2026-017. 3. Exigir justificativa mais específica para revogação em lote.</p>
          </div>
          <div class="mini-item">
            <strong>Fonte da análise <span class="source-tag">ai://analysis/hold/context</span></strong>
            <p>Dados considerados: matriz de holds, logs, permissões e simulação mais recente. Nenhum dado externo real foi consultado.</p>
          </div>
          <div class="field"><label>Pergunta para IA</label><textarea>Quais holds têm risco de conflito com retenção e descarte?</textarea></div>
        `,
        foot:`<button class="btn" onclick="closeAll()">Fechar</button><button class="btn blue" onclick="demoAI()">Gerar análise auditável</button>`
      }
    };

    function toggleSidebar(){
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('overlay').classList.toggle('open');
    }

    function closeAll(){
      document.getElementById('drawer').classList.remove('open');
      document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
      document.getElementById('overlay').classList.remove('open');
      document.getElementById('sidebar').classList.remove('open');
    }

    function openDrawer(type){
      const data = drawerContent[type] || drawerContent.newHold;
      document.getElementById('drawerTitle').textContent = data.title;
      document.getElementById('drawerSubtitle').textContent = data.subtitle;
      document.getElementById('drawerBody').innerHTML = data.body;
      document.getElementById('drawerFoot').innerHTML = data.foot;
      document.getElementById('drawer').classList.add('open');
      document.getElementById('overlay').classList.add('open');
    }

    function openModal(id){
      document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
      const modal = document.getElementById(id);
      if(modal){
        modal.classList.add('open');
        document.getElementById('overlay').classList.add('open');
      }
    }

    function showState(id){
      document.querySelectorAll('.panel-state').forEach(s => s.classList.add('hidden'));
      document.getElementById(id).classList.remove('hidden');
      document.querySelectorAll('.admin-nav button').forEach(b => b.classList.remove('active'));
      const map = {
        holdList:0,
        configState:1,
        simulationState:2,
        logsState:3,
        permissionState:4,
        integrationState:5,
        statesState:6
      };
      const btn = document.querySelectorAll('.admin-nav button')[map[id]];
      if(btn) btn.classList.add('active');
    }

    function switchAdmin(btn,id){
      document.querySelectorAll('.admin-nav button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showState(id);
      btn.classList.add('active');
    }

    function selectHold(index){
      document.querySelectorAll('#holdRows tr').forEach(r => r.classList.remove('selected'));
      document.querySelectorAll('#holdRows tr')[index].classList.add('selected');
      const h = holds[index];
      document.getElementById('previewTitle').textContent = h.title;
      document.getElementById('previewStatus').textContent = h.status;
      document.getElementById('previewStatus').className = 'badge ' + (h.status === 'Ativo' ? 'green' : h.status === 'Aguardando aprovação' ? 'yellow' : h.status === 'Sem permissão' ? 'red' : h.status === 'Integração pendente' ? 'purple' : 'blue');
      document.getElementById('previewRisk').textContent = h.risk;
      document.getElementById('previewRisk').className = 'badge ' + h.riskClass;
      document.getElementById('previewLink').textContent = h.link;
      document.getElementById('previewSource').textContent = h.source;
      document.getElementById('previewScope').textContent = h.scope;
      document.getElementById('previewOwner').textContent = h.owner;
      document.getElementById('previewTest').textContent = h.test;
    }

    function filterTab(btn,status){
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      const rows = document.querySelectorAll('#holdRows tr');
      let count = 0;
      rows.forEach(row => {
        const match = status === 'all' || row.dataset.status === status;
        row.style.display = match ? '' : 'none';
        if(match) count++;
      });
      document.getElementById('noResults').classList.toggle('active', count === 0);
      showState('holdList');
    }

    function applyTextFilter(){
      const text = document.getElementById('filterText').value.toLowerCase();
      const risk = document.getElementById('riskFilter').value;
      const source = document.getElementById('sourceFilter').value;
      let count = 0;
      document.querySelectorAll('#holdRows tr').forEach(row => {
        const rowText = row.textContent.toLowerCase();
        const okText = !text || rowText.includes(text);
        const okRisk = !risk || row.dataset.risk === risk;
        const okSource = !source || row.dataset.source.includes(source);
        const visible = okText && okRisk && okSource;
        row.style.display = visible ? '' : 'none';
        if(visible) count++;
      });
      document.getElementById('noResults').classList.toggle('active', count === 0);
    }

    function toggleBulkBar(){
      const bar = document.getElementById('bulkBar');
      bar.style.display = bar.style.display === 'none' ? 'flex' : 'none';
    }

    function runDryRun(){
      showState('simulationState');
      const result = document.getElementById('dryRunResult');
      result.classList.remove('active');
      setTimeout(() => result.classList.add('active'), 250);
    }

    function demoLoading(){
      const area = document.getElementById('stateDemoArea');
      area.innerHTML = '<h3>Carregando</h3><p>Buscando matriz, permissões e últimas auditorias.</p><div class="skeleton-row"></div><div class="skeleton-row"></div><div class="skeleton-row"></div>';
    }

    function demoEmpty(){
      const area = document.getElementById('stateDemoArea');
      area.innerHTML = '<h3>Estado vazio</h3><p>Nenhum legal hold criado para este filtro administrativo. A ação principal é adicionar um novo hold com dry-run obrigatório antes de ativar.</p><button class="btn primary" style="margin-top:12px" onclick="openDrawer(\\'newHold\\')">Adicionar legal hold</button>';
    }

    function demoNoResult(){
      const area = document.getElementById('stateDemoArea');
      area.innerHTML = '<h3>Filtro sem resultado</h3><p>Não há holds com os critérios selecionados. A matriz original permanece preservada e nenhum filtro altera a trilha de auditoria.</p>';
    }

    function demoError(){
      const area = document.getElementById('stateDemoArea');
      area.innerHTML = '<h3>Erro recuperável</h3><p>Não foi possível consultar o conector de e-mail demonstrativo. A rotina foi pausada, o DMS permanece ativo e o evento foi registrado no log.</p><button class="btn blue" style="margin-top:12px" onclick="openDrawer(\\'integrationTest\\')">Testar novamente</button>';
    }

    function confirmCritical(inputId,message){
      const input = document.getElementById(inputId);
      if(input && input.value.trim().toUpperCase() !== 'REVOGAR'){
        input.style.borderColor = 'rgba(255,107,107,.8)';
        input.value = '';
        input.placeholder = 'Digite REVOGAR exatamente';
        return;
      }
      closeAll();
      const area = document.getElementById('stateDemoArea');
      showState('statesState');
      area.innerHTML = '<h3>Ação crítica registrada</h3><p>' + message + ' Fonte, vínculo, responsável, horário e justificativa foram adicionados à auditoria demonstrativa.</p>';
    }

    function demoApproved(){
      showState('logsState');
      const firstLog = document.querySelector('.log-list');
      firstLog.insertAdjacentHTML('afterbegin', '<div class="log"><time>22/06/2026 agora</time><div><strong>Aprovação humana registrada</strong><p>Escopo aprovado com fonte, vínculo, permissão e justificativa demonstrativa.</p></div><span class="source-tag">approval://done/demo</span></div>');
    }

    function demoSaved(){
      showState('logsState');
      const firstLog = document.querySelector('.log-list');
      firstLog.insertAdjacentHTML('afterbegin', '<div class="log"><time>22/06/2026 agora</time><div><strong>Configuração salva</strong><p>Política legal-hold-policy-v03-demo salva com dry-run obrigatório e auditoria ativa.</p></div><span class="source-tag">config://legalhold/v03</span></div>');
    }

    function demoExport(){
      showState('logsState');
      const firstLog = document.querySelector('.log-list');
      firstLog.insertAdjacentHTML('afterbegin', '<div class="log"><time>22/06/2026 agora</time><div><strong>Exportação de auditoria preparada</strong><p>Arquivo demonstrativo gerado em área segura, sem dados reais, com escopo e finalidade registrados.</p></div><span class="source-tag">export://audit/demo</span></div>');
    }

    function demoReconnect(){
      document.getElementById('drawerBody').innerHTML = '<div class="state-box active"><h3>Reconexão simulada</h3><p>Conector validado em modo demonstrativo. O sistema liberou novo dry-run, mas a ativação real continua dependente de aprovação humana.</p></div><div class="mini-item"><strong>Fonte <span class="badge green">Operacional</span></strong><p>mailbox://juridico.demo.test conectado às 22/06/2026 agora.</p></div>';
      document.getElementById('drawerFoot').innerHTML = '<button class="btn primary" onclick="closeAll();runDryRun()">Executar dry-run</button>';
    }

    function demoAI(){
      document.getElementById('drawerBody').insertAdjacentHTML('beforeend', '<div class="ai-box"><strong>✦ Nova análise registrada</strong><p>Foram identificados 2 holds com conflito de retenção e 1 conector pendente. Recomendação: priorizar reconexão antes da aprovação APR-2026-077.</p></div>');
    }

    document.getElementById('globalSearch').addEventListener('input', function(){
      document.getElementById('filterText').value = this.value;
      showState('holdList');
      applyTextFilter();
    });

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape') closeAll();
    });
  </script>
</body>
</html>
```
