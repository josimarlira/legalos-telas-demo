URL: https://chatgpt.com/c/6a397a27-8300-83e9-81e3-36ffd18b9d41
TITLE: Regras de automação
NUMBER: 157
SLUG: administracao-regras-de-automacao

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>LegalOS - Administração / Regras de automação</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1626;
      --panel:#101d30;
      --panel-2:#132238;
      --panel-3:#17283f;
      --stroke:rgba(255,255,255,.10);
      --stroke-2:rgba(255,255,255,.16);
      --text:#ecf3ff;
      --muted:#91a2bc;
      --soft:#c8d3e4;
      --gold:#c5a021;
      --gold-2:#e0c25a;
      --blue:#4ca3ff;
      --blue-2:#74c0ff;
      --green:#35d07f;
      --yellow:#ffcc55;
      --red:#ff6b6b;
      --purple:#a78bfa;
      --shadow:0 24px 60px rgba(0,0,0,.34);
      --radius:16px;
      --radius-sm:11px;
      --sidebar:280px;
      --topbar:72px;
      --font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      background:
        radial-gradient(circle at 20% 0%, rgba(76,163,255,.12), transparent 34%),
        radial-gradient(circle at 90% 10%, rgba(197,160,33,.10), transparent 30%),
        linear-gradient(135deg, #060d18 0%, #07111f 46%, #101522 100%);
      color:var(--text);
      font-family:var(--font);
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    .app{min-height:100%;display:grid;grid-template-columns:var(--sidebar) 1fr}
    .sidebar{
      position:fixed;
      inset:0 auto 0 0;
      width:var(--sidebar);
      background:linear-gradient(180deg, rgba(11,22,38,.96), rgba(7,17,31,.98));
      border-right:1px solid var(--stroke);
      padding:20px 16px;
      z-index:30;
      overflow:auto;
    }
    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:4px 8px 20px;
      border-bottom:1px solid var(--stroke);
      margin-bottom:16px;
    }
    .brand-mark{
      width:38px;height:38px;border-radius:12px;
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(76,163,255,.72));
      box-shadow:0 10px 30px rgba(197,160,33,.18);
      display:grid;place-items:center;
      font-weight:900;color:#081120;
      letter-spacing:-.06em;
    }
    .brand h1{font-size:15px;margin:0;letter-spacing:.02em}
    .brand span{font-size:12px;color:var(--muted)}
    .nav-section{margin:18px 0 8px;color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.12em;padding:0 10px}
    .nav-item{
      display:flex;align-items:center;gap:10px;
      padding:10px 11px;
      color:#c4d0e2;
      border:1px solid transparent;
      border-radius:12px;
      margin:3px 0;
      font-size:13px;
      text-decoration:none;
    }
    .nav-item:hover{background:rgba(255,255,255,.04);border-color:var(--stroke)}
    .nav-item.active{
      background:linear-gradient(90deg, rgba(197,160,33,.18), rgba(76,163,255,.08));
      border-color:rgba(197,160,33,.32);
      color:#fff;
      box-shadow:inset 3px 0 0 var(--gold);
    }
    .nav-ico{
      width:22px;height:22px;border-radius:8px;
      background:rgba(255,255,255,.06);
      display:grid;place-items:center;
      color:var(--blue-2);
      font-size:12px;
      flex:0 0 auto;
    }
    .nav-item.active .nav-ico{color:var(--gold-2);background:rgba(197,160,33,.14)}
    .sidebar-footer{
      margin-top:20px;
      padding:14px;
      border:1px solid var(--stroke);
      border-radius:16px;
      background:rgba(255,255,255,.035);
    }
    .sidebar-footer strong{font-size:12px}
    .sidebar-footer p{font-size:12px;line-height:1.4;color:var(--muted);margin:7px 0 0}

    .main-shell{grid-column:2;min-width:0}
    .topbar{
      position:sticky;top:0;z-index:25;
      height:var(--topbar);
      display:flex;align-items:center;gap:14px;
      padding:14px 22px;
      border-bottom:1px solid var(--stroke);
      background:rgba(7,17,31,.84);
      backdrop-filter:blur(18px);
    }
    .mobile-menu{display:none}
    .search{
      flex:1;
      min-width:210px;
      height:42px;
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.045);
      border-radius:14px;
      display:flex;align-items:center;
      padding:0 12px;
      gap:10px;
      color:var(--muted);
    }
    .search input{
      width:100%;
      border:0;outline:0;background:transparent;color:var(--text);
      font-size:13px;
    }
    .top-action{
      height:42px;border:1px solid var(--stroke);
      background:rgba(255,255,255,.045);
      color:var(--soft);
      border-radius:13px;
      padding:0 12px;
      display:flex;align-items:center;gap:8px;
      white-space:nowrap;
    }
    .top-action.primary{
      color:#09111d;
      background:linear-gradient(135deg, var(--gold-2), var(--gold));
      border-color:rgba(197,160,33,.5);
      font-weight:800;
    }
    .pill-status{
      display:flex;align-items:center;gap:7px;
      color:#d8e3f2;
      font-size:12px;
      border:1px solid rgba(53,208,127,.24);
      background:rgba(53,208,127,.09);
      padding:9px 10px;
      border-radius:999px;
      white-space:nowrap;
    }
    .dot{width:8px;height:8px;border-radius:50%;background:var(--green);box-shadow:0 0 0 4px rgba(53,208,127,.13)}
    .user-chip{
      display:flex;align-items:center;gap:9px;
      padding:6px 9px 6px 6px;
      border-radius:999px;
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.045);
      white-space:nowrap;
    }
    .avatar{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#243855,#4ca3ff);display:grid;place-items:center;font-size:12px;font-weight:800}
    .user-chip span{font-size:12px;color:var(--soft)}
    .content{
      padding:24px;
      max-width:1680px;
      margin:0 auto;
    }

    .breadcrumb{
      display:flex;gap:8px;align-items:center;
      color:var(--muted);
      font-size:12px;
      margin-bottom:14px;
    }
    .header{
      display:grid;
      grid-template-columns:minmax(0, 1fr) auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }
    .title-wrap h2{
      font-size:28px;
      line-height:1.12;
      letter-spacing:-.04em;
      margin:0;
    }
    .title-wrap p{
      color:var(--muted);
      margin:9px 0 0;
      max-width:920px;
      line-height:1.5;
      font-size:14px;
    }
    .badges{display:flex;gap:8px;flex-wrap:wrap;margin-top:13px}
    .badge{
      display:inline-flex;align-items:center;gap:6px;
      padding:7px 9px;
      border-radius:999px;
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.04);
      font-size:12px;
      color:#d5e1f0;
    }
    .badge.gold{border-color:rgba(197,160,33,.28);background:rgba(197,160,33,.10);color:#f6df8c}
    .badge.blue{border-color:rgba(76,163,255,.27);background:rgba(76,163,255,.10);color:#bfe0ff}
    .badge.red{border-color:rgba(255,107,107,.28);background:rgba(255,107,107,.10);color:#ffc4c4}
    .badge.purple{border-color:rgba(167,139,250,.28);background:rgba(167,139,250,.10);color:#dccfff}
    .header-actions{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}

    .btn{
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.055);
      color:var(--text);
      border-radius:12px;
      padding:10px 12px;
      min-height:39px;
      display:inline-flex;align-items:center;justify-content:center;gap:8px;
      font-size:13px;
      transition:.16s ease;
    }
    .btn:hover{transform:translateY(-1px);background:rgba(255,255,255,.08);border-color:var(--stroke-2)}
    .btn.primary{background:linear-gradient(135deg,var(--gold-2),var(--gold));color:#08111f;border-color:rgba(197,160,33,.55);font-weight:900}
    .btn.blue{background:linear-gradient(135deg,#76c5ff,#4ca3ff);color:#07111f;border-color:rgba(76,163,255,.5);font-weight:800}
    .btn.danger{border-color:rgba(255,107,107,.35);background:rgba(255,107,107,.12);color:#ffd1d1}
    .btn.ghost{background:transparent}
    .btn:disabled{opacity:.45;cursor:not-allowed;transform:none}

    .grid{
      display:grid;
      grid-template-columns:260px minmax(0,1fr) 370px;
      gap:16px;
      align-items:start;
    }
    .panel{
      border:1px solid var(--stroke);
      background:linear-gradient(180deg, rgba(16,29,48,.92), rgba(11,22,38,.92));
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      min-width:0;
    }
    .panel-head{
      padding:15px 16px;
      border-bottom:1px solid var(--stroke);
      display:flex;align-items:center;justify-content:space-between;gap:12px;
    }
    .panel-title{margin:0;font-size:14px;letter-spacing:-.01em}
    .panel-sub{margin:4px 0 0;color:var(--muted);font-size:12px;line-height:1.35}
    .panel-body{padding:16px}
    .admin-nav{position:sticky;top:90px}
    .admin-link{
      width:100%;
      border:1px solid transparent;
      background:transparent;
      color:#c7d4e6;
      text-align:left;
      border-radius:12px;
      padding:11px 10px;
      margin-bottom:5px;
      display:flex;align-items:center;justify-content:space-between;gap:10px;
      font-size:13px;
    }
    .admin-link small{color:var(--muted)}
    .admin-link.active{
      background:rgba(76,163,255,.11);
      border-color:rgba(76,163,255,.23);
      color:#fff;
    }
    .admin-link.warning{border-color:rgba(255,204,85,.22);background:rgba(255,204,85,.06)}
    .status-cards{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:16px;
    }
    .metric{
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.035);
      border-radius:15px;
      padding:14px;
      min-width:0;
    }
    .metric .label{font-size:12px;color:var(--muted)}
    .metric .value{font-size:23px;font-weight:900;letter-spacing:-.05em;margin-top:7px}
    .metric .hint{font-size:12px;color:var(--soft);margin-top:8px;display:flex;align-items:center;gap:6px}
    .hint.good{color:#aef0ce}.hint.warn{color:#ffe09a}.hint.bad{color:#ffb6b6}.hint.info{color:#bfe0ff}

    .tabs{
      display:flex;gap:6px;
      padding:6px;
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.035);
      border-radius:14px;
      overflow:auto;
      margin-bottom:14px;
    }
    .tab{
      border:0;background:transparent;color:var(--muted);
      padding:9px 11px;border-radius:10px;
      font-size:13px;
      white-space:nowrap;
    }
    .tab.active{background:rgba(197,160,33,.14);color:#f8e7a2}
    .toolbar{
      display:grid;
      grid-template-columns:1fr 150px 150px auto;
      gap:9px;
      margin-bottom:12px;
    }
    .field,.select{
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.045);
      color:var(--text);
      border-radius:12px;
      min-height:39px;
      padding:0 11px;
      outline:none;
      width:100%;
    }
    .select option{background:#0b1626;color:#fff}
    .table-wrap{
      border:1px solid var(--stroke);
      border-radius:15px;
      overflow:hidden;
      background:rgba(255,255,255,.025);
    }
    table{width:100%;border-collapse:collapse;font-size:13px}
    th,td{padding:12px 10px;border-bottom:1px solid var(--stroke);vertical-align:middle;text-align:left}
    th{
      color:var(--muted);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
      background:rgba(255,255,255,.035);
      white-space:nowrap;
    }
    tr{transition:.14s ease}
    tbody tr:hover{background:rgba(76,163,255,.045)}
    tbody tr.selected{background:rgba(197,160,33,.085)}
    td strong{display:block;font-size:13px;margin-bottom:3px}
    td small{color:var(--muted);font-size:12px}
    .check{width:16px;height:16px;accent-color:var(--gold)}
    .status{
      display:inline-flex;align-items:center;gap:6px;
      padding:6px 8px;border-radius:999px;
      border:1px solid var(--stroke);
      font-size:11px;
      white-space:nowrap;
    }
    .status.active{color:#aef0ce;background:rgba(53,208,127,.10);border-color:rgba(53,208,127,.25)}
    .status.pending{color:#ffe09a;background:rgba(255,204,85,.10);border-color:rgba(255,204,85,.25)}
    .status.dry{color:#dccfff;background:rgba(167,139,250,.10);border-color:rgba(167,139,250,.25)}
    .status.disabled{color:#ffb8b8;background:rgba(255,107,107,.10);border-color:rgba(255,107,107,.25)}
    .risk{
      display:inline-flex;align-items:center;
      border-radius:999px;
      padding:5px 7px;
      font-size:11px;
      border:1px solid var(--stroke);
      white-space:nowrap;
    }
    .risk.low{color:#aef0ce;background:rgba(53,208,127,.08)}
    .risk.mid{color:#ffe09a;background:rgba(255,204,85,.08)}
    .risk.high{color:#ffb8b8;background:rgba(255,107,107,.08)}
    .row-actions{display:flex;gap:6px;justify-content:flex-end}
    .icon-btn{
      width:32px;height:32px;border-radius:10px;
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.045);
      color:var(--soft);
      display:grid;place-items:center;
    }

    .preview{position:sticky;top:90px}
    .preview-card{
      border:1px solid var(--stroke);
      background:rgba(255,255,255,.035);
      border-radius:15px;
      padding:14px;
      margin-bottom:12px;
    }
    .preview-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
    .preview h3{font-size:15px;margin:0 0 5px}
    .preview p{font-size:12px;color:var(--muted);line-height:1.45;margin:0}
    .kv{
      display:grid;
      grid-template-columns:105px 1fr;
      gap:9px 12px;
      margin-top:13px;
      font-size:12px;
    }
    .kv span:nth-child(odd){color:var(--muted)}
    .kv span:nth-child(even){color:#dfebfb}
    .masked{
      font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
      letter-spacing:.04em;
      color:#f1d982;
      background:rgba(197,160,33,.08);
      border:1px solid rgba(197,160,33,.20);
      border-radius:9px;
      padding:6px 8px;
      display:inline-block;
      max-width:100%;
      overflow:hidden;
      text-overflow:ellipsis;
    }
    .mini-timeline{margin-top:12px;border-top:1px solid var(--stroke);padding-top:10px}
    .log-line{
      display:grid;
      grid-template-columns:16px 1fr;
      gap:9px;
      margin:10px 0;
      font-size:12px;
      color:var(--soft);
    }
    .log-bullet{width:9px;height:9px;border-radius:50%;background:var(--blue);margin-top:4px}
    .log-line small{display:block;color:var(--muted);margin-top:3px}

    .form-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }
    label{display:block;font-size:12px;color:var(--muted);margin-bottom:6px}
    textarea.field{min-height:84px;padding-top:10px;resize:vertical}
    .switch-line{
      display:flex;align-items:center;justify-content:space-between;gap:12px;
      padding:12px;border:1px solid var(--stroke);background:rgba(255,255,255,.035);
      border-radius:13px;
      margin-top:10px;
    }
    .switch-line strong{font-size:13px}.switch-line small{display:block;color:var(--muted);font-size:12px;margin-top:3px}
    .toggle{
      position:relative;width:44px;height:24px;border-radius:999px;
      background:rgba(255,255,255,.14);
      border:1px solid var(--stroke);
      flex:0 0 auto;
    }
    .toggle::after{
      content:"";position:absolute;width:18px;height:18px;top:2px;left:3px;border-radius:50%;
      background:#cbd7e8;transition:.16s ease;
    }
    .toggle.on{background:rgba(53,208,127,.22);border-color:rgba(53,208,127,.35)}
    .toggle.on::after{left:21px;background:var(--green)}
    .simulation-box{
      border:1px solid rgba(167,139,250,.28);
      background:rgba(167,139,250,.08);
      border-radius:15px;
      padding:14px;
      margin-top:12px;
      display:none;
    }
    .simulation-box.show{display:block}
    .sim-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}
    .sim-item{border:1px solid var(--stroke);background:rgba(0,0,0,.13);border-radius:12px;padding:10px}
    .sim-item span{font-size:11px;color:var(--muted)}
    .sim-item strong{font-size:15px;display:block;margin-top:6px}

    .state-panel{
      display:none;
      border:1px dashed var(--stroke-2);
      background:rgba(255,255,255,.032);
      border-radius:15px;
      padding:18px;
      min-height:190px;
      margin-top:12px;
    }
    .state-panel.show{display:block}
    .skeleton{
      height:14px;border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.14), rgba(255,255,255,.06));
      background-size:260% 100%;
      animation:shimmer 1.2s infinite;
      margin:10px 0;
    }
    @keyframes shimmer{0%{background-position:100% 0}100%{background-position:-100% 0}}
    .empty-illustration{
      width:56px;height:56px;border-radius:18px;
      background:linear-gradient(135deg,rgba(76,163,255,.22),rgba(197,160,33,.12));
      border:1px solid var(--stroke);
      display:grid;place-items:center;
      margin-bottom:12px;
      color:var(--blue-2);
      font-weight:900;
    }
    .notice{
      border:1px solid rgba(255,204,85,.28);
      background:rgba(255,204,85,.09);
      color:#ffecb3;
      border-radius:14px;
      padding:12px;
      font-size:12px;
      line-height:1.45;
      margin-top:12px;
    }
    .notice.red{border-color:rgba(255,107,107,.30);background:rgba(255,107,107,.10);color:#ffd0d0}
    .notice.blue{border-color:rgba(76,163,255,.28);background:rgba(76,163,255,.09);color:#cde9ff}

    .drawer-backdrop,.modal-backdrop{
      position:fixed;inset:0;background:rgba(0,0,0,.54);
      z-index:70;display:none;
    }
    .drawer-backdrop.show,.modal-backdrop.show{display:block}
    .drawer{
      position:fixed;top:0;right:0;height:100vh;width:min(620px,100%);
      background:linear-gradient(180deg,#111f33,#0b1626);
      border-left:1px solid var(--stroke-2);
      box-shadow:-30px 0 80px rgba(0,0,0,.48);
      z-index:75;
      transform:translateX(104%);
      transition:.22s ease;
      display:flex;flex-direction:column;
    }
    .drawer.show{transform:translateX(0)}
    .drawer-head{
      padding:18px;
      border-bottom:1px solid var(--stroke);
      display:flex;justify-content:space-between;align-items:flex-start;gap:12px;
    }
    .drawer-head h3{margin:0;font-size:18px}
    .drawer-head p{margin:6px 0 0;color:var(--muted);font-size:13px;line-height:1.4}
    .drawer-body{padding:18px;overflow:auto;flex:1}
    .drawer-foot{border-top:1px solid var(--stroke);padding:14px 18px;display:flex;justify-content:space-between;gap:10px;align-items:center}
    .modal{
      position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(.96);
      width:min(540px,calc(100vw - 28px));
      border:1px solid var(--stroke-2);
      background:linear-gradient(180deg,#132238,#0b1626);
      border-radius:20px;
      box-shadow:var(--shadow);
      z-index:80;
      display:none;
      overflow:hidden;
    }
    .modal.show{display:block;animation:pop .14s ease forwards}
    @keyframes pop{to{transform:translate(-50%,-50%) scale(1)}}
    .modal-head,.modal-body,.modal-foot{padding:18px}
    .modal-head{border-bottom:1px solid var(--stroke)}
    .modal-head h3{margin:0;font-size:18px}
    .modal-head p{margin:7px 0 0;color:var(--muted);font-size:13px;line-height:1.4}
    .modal-foot{border-top:1px solid var(--stroke);display:flex;justify-content:flex-end;gap:10px}
    .confirm-code{
      font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
      color:#fff;
      background:rgba(255,255,255,.05);
      border:1px solid var(--stroke);
      border-radius:12px;
      padding:10px;
      margin:12px 0;
      font-size:13px;
    }

    .toast-log{
      position:fixed;left:calc(var(--sidebar) + 22px);bottom:18px;
      width:min(520px,calc(100vw - var(--sidebar) - 44px));
      border:1px solid rgba(76,163,255,.24);
      background:rgba(12,28,48,.94);
      color:#dcecff;
      border-radius:15px;
      padding:13px 14px;
      box-shadow:var(--shadow);
      z-index:90;
      display:none;
      font-size:13px;
    }
    .toast-log.show{display:block}
    .toast-log strong{display:block;margin-bottom:4px}
    .toast-log small{color:var(--muted)}

    .mobile-bottom{display:none}
    .hide{display:none !important}

    @media (max-width:1280px){
      .grid{grid-template-columns:230px minmax(0,1fr)}
      .preview{grid-column:1 / -1;position:static}
      .preview .panel-body{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .status-cards{grid-template-columns:repeat(2,1fr)}
    }
    @media (max-width:980px){
      .app{display:block}
      .sidebar{transform:translateX(-105%);transition:.22s ease}
      .sidebar.open{transform:translateX(0)}
      .main-shell{grid-column:auto}
      .mobile-menu{display:flex}
      .topbar{padding:12px;gap:8px}
      .top-action span,.pill-status,.user-chip span{display:none}
      .search{min-width:0}
      .content{padding:16px 12px 86px}
      .header{grid-template-columns:1fr}
      .header-actions{justify-content:flex-start}
      .grid{grid-template-columns:1fr}
      .admin-nav{position:static}
      .toolbar{grid-template-columns:1fr 1fr}
      .toolbar .btn{grid-column:1 / -1}
      .preview .panel-body{display:block}
      .toast-log{left:12px;width:calc(100vw - 24px)}
      .mobile-bottom{
        display:flex;position:fixed;bottom:0;left:0;right:0;z-index:50;
        background:rgba(7,17,31,.92);backdrop-filter:blur(18px);
        border-top:1px solid var(--stroke);
        padding:9px 10px;
        justify-content:space-around;
      }
      .mobile-bottom button{
        border:0;background:transparent;color:var(--muted);
        font-size:11px;display:grid;gap:3px;place-items:center;
      }
      .mobile-bottom button.active{color:var(--gold-2)}
    }
    @media (max-width:640px){
      .title-wrap h2{font-size:23px}
      .status-cards{grid-template-columns:1fr}
      .form-grid{grid-template-columns:1fr}
      .sim-grid{grid-template-columns:1fr}
      .table-wrap{overflow:auto}
      table{min-width:860px}
      .header-actions .btn{flex:1}
      .drawer{width:100%}
      .drawer-foot{flex-direction:column;align-items:stretch}
      .drawer-foot .btn{width:100%}
      .top-action.primary{padding:0 10px}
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
          <span>Central de comando jurídica</span>
        </div>
      </div>

      <div class="nav-section">Operação</div>
      <a class="nav-item" href="#"><span class="nav-ico">⌁</span>Central de Comando</a>
      <a class="nav-item" href="#"><span class="nav-ico">◷</span>Agenda do dia</a>
      <a class="nav-item" href="#"><span class="nav-ico">◇</span>Pessoas</a>
      <a class="nav-item" href="#"><span class="nav-ico">▦</span>Processos</a>
      <a class="nav-item" href="#"><span class="nav-ico">≡</span>Documentos</a>
      <a class="nav-item" href="#"><span class="nav-ico">□</span>Contratos</a>
      <a class="nav-item" href="#"><span class="nav-ico">↗</span>CRM</a>
      <a class="nav-item" href="#"><span class="nav-ico">R$</span>Financeiro</a>
      <a class="nav-item" href="#"><span class="nav-ico">✉</span>Comunicações</a>
      <a class="nav-item" href="#"><span class="nav-ico">⚙</span>Automações</a>

      <div class="nav-section">Gestão</div>
      <a class="nav-item" href="#"><span class="nav-ico">▣</span>Relatórios</a>
      <a class="nav-item active" href="#"><span class="nav-ico">◆</span>Administração</a>
      <a class="nav-item" href="#"><span class="nav-ico">◌</span>Portal do Cliente</a>
      <a class="nav-item" href="#"><span class="nav-ico">IA</span>IA Jurídica Assistiva</a>

      <div class="sidebar-footer">
        <strong>Administração protegida</strong>
        <p>Alterações em regras, integrações, certificados e permissões ficam vinculadas a fonte, responsável e trilha de auditoria.</p>
      </div>
    </aside>

    <main class="main-shell">
      <header class="topbar">
        <button class="top-action mobile-menu" onclick="toggleSidebar()">☰</button>
        <div class="search">
          <span>⌕</span>
          <input id="globalSearch" placeholder="Busca global: regras, logs, responsáveis, integrações..." oninput="globalSearch()" />
        </div>
        <button class="top-action primary" onclick="openDrawer('new')">＋ <span>Novo</span></button>
        <button class="top-action" onclick="openTimerPanel()">◷ <span id="timerText">00:42</span></button>
        <button class="top-action" onclick="showAuditMessage('Notificações abertas', '3 alertas administrativos: 1 aprovação pendente, 1 integração instável e 1 limite de custo atingindo 80%.')">🔔 <span>3</span></button>
        <button class="top-action" onclick="setAltState('dryrun')">↻ <span>Fila 12</span></button>
        <div class="pill-status"><span class="dot"></span>Integrações: 8/9 ok</div>
        <button class="top-action" onclick="openAiPanel()">IA <span>Contexto</span></button>
        <div class="user-chip">
          <div class="avatar">MD</div>
          <span>Maria Demo</span>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Regras de automação</strong>
        </div>

        <div class="header">
          <div class="title-wrap">
            <h2>Regras de automação</h2>
            <p>Governança das rotinas automáticas do escritório: criação de tarefas, envio de alertas, atualização de status, retenção de documentos, integração externa, uso de IA e limites de custo por escopo.</p>
            <div class="badges">
              <span class="badge gold">Ambiente: produção controlada</span>
              <span class="badge blue">Auditoria ativa desde 19/06/2026</span>
              <span class="badge purple">Dry-run disponível</span>
              <span class="badge red">2 ações exigem dupla aprovação</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="btn" onclick="setAltState('loading')">Ver carregamento</button>
            <button class="btn" onclick="openLogsPanel()">Ver logs</button>
            <button class="btn blue" onclick="simulateSelected()">Simular</button>
            <button class="btn primary" onclick="openDrawer('new')">Adicionar regra</button>
          </div>
        </div>

        <div class="grid">
          <aside class="panel admin-nav">
            <div class="panel-head">
              <div>
                <h3 class="panel-title">Navegação administrativa</h3>
                <p class="panel-sub">Configurações críticas</p>
              </div>
            </div>
            <div class="panel-body">
              <button class="admin-link" onclick="showAuditMessage('Seção aberta', 'Usuários e equipes preservados no contexto administrativo.')">Usuários e equipes <small>142</small></button>
              <button class="admin-link" onclick="showAuditMessage('Seção aberta', 'Perfis, papéis e permissões consultados sem alteração.')">Perfis e permissões <small>144</small></button>
              <button class="admin-link" onclick="showAuditMessage('Seção aberta', 'Segurança e 2FA consultados em modo leitura.')">Segurança e 2FA <small>145</small></button>
              <button class="admin-link" onclick="showAuditMessage('Seção aberta', 'Certificados mascarados. Acesso a segredo exige confirmação.')">Certificado digital <small>146</small></button>
              <button class="admin-link" onclick="showAuditMessage('Seção aberta', 'Integrações avaliadas com status operacional.')">Integrações <small>147</small></button>
              <button class="admin-link active">Regras de automação <small>157</small></button>
              <button class="admin-link warning" onclick="openConfirm('revogar')">Revogações pendentes <small>2</small></button>
              <button class="admin-link" onclick="exportAudit()">Exportar auditoria <small>CSV</small></button>
              <div class="notice blue">
                Ações sensíveis nesta tela não terminam em aviso genérico: cada alteração abre confirmação, vínculo de origem e registro auditável.
              </div>
            </div>
          </aside>

          <section>
            <div class="status-cards">
              <div class="metric">
                <div class="label">Regras ativas</div>
                <div class="value">34</div>
                <div class="hint good">● 31 com último teste válido</div>
              </div>
              <div class="metric">
                <div class="label">Pendentes de aprovação</div>
                <div class="value">05</div>
                <div class="hint warn">● 2 exigem sócio gestor</div>
              </div>
              <div class="metric">
                <div class="label">Custo mensal simulado</div>
                <div class="value">R$ 842</div>
                <div class="hint info">● limite global R$ 1.200</div>
              </div>
              <div class="metric">
                <div class="label">Riscos altos</div>
                <div class="value">02</div>
                <div class="hint bad">● integração externa + IA</div>
              </div>
            </div>

            <div class="panel">
              <div class="panel-head">
                <div>
                  <h3 class="panel-title">Matriz de regras configuradas</h3>
                  <p class="panel-sub">Escopo, permissão, segredo vinculado, teste, custo, risco e auditoria por regra.</p>
                </div>
                <button class="btn" onclick="openBulkPanel()">Ação em lote</button>
              </div>
              <div class="panel-body">
                <div class="tabs">
                  <button class="tab active" data-tab="all" onclick="filterTab('all', this)">Todas</button>
                  <button class="tab" data-tab="approval" onclick="filterTab('approval', this)">Aguardando aprovação</button>
                  <button class="tab" data-tab="dry" onclick="filterTab('dry', this)">Dry-run</button>
                  <button class="tab" data-tab="external" onclick="filterTab('external', this)">Integração externa</button>
                  <button class="tab" data-tab="risk" onclick="filterTab('risk', this)">Risco alto</button>
                  <button class="tab" data-tab="no-permission" onclick="setAltState('permission')">Sem permissão</button>
                </div>

                <div class="toolbar">
                  <input class="field" id="tableSearch" placeholder="Filtrar por nome, escopo, responsável..." oninput="applyTableFilter()" />
                  <select class="select" id="statusFilter" onchange="applyTableFilter()">
                    <option value="">Status</option>
                    <option value="Ativa">Ativa</option>
                    <option value="Aprovação">Aprovação</option>
                    <option value="Dry-run">Dry-run</option>
                    <option value="Desativada">Desativada</option>
                  </select>
                  <select class="select" id="scopeFilter" onchange="applyTableFilter()">
                    <option value="">Escopo</option>
                    <option value="Processos">Processos</option>
                    <option value="Contratos">Contratos</option>
                    <option value="Financeiro">Financeiro</option>
                    <option value="Documentos">Documentos</option>
                    <option value="CRM">CRM</option>
                  </select>
                  <button class="btn" onclick="clearFilters()">Limpar filtros</button>
                </div>

                <div class="table-wrap" id="tableWrap">
                  <table aria-label="Tabela de regras de automação">
                    <thead>
                      <tr>
                        <th><input class="check" type="checkbox" onclick="toggleAllRows(this)" /></th>
                        <th>Regra</th>
                        <th>Escopo</th>
                        <th>Permissão</th>
                        <th>Status</th>
                        <th>Último teste</th>
                        <th>Risco</th>
                        <th>Custo / limite</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody id="rulesBody">
                      <tr class="selected" data-name="Alertar prazo crítico com IA" data-status="Ativa" data-scope="Processos" data-tab="risk external" onclick="selectRule(0)">
                        <td><input class="check row-check" type="checkbox" onclick="event.stopPropagation()" /></td>
                        <td><strong>Alertar prazo crítico com IA</strong><small>Fonte: publicações fictícias + agenda interna</small></td>
                        <td>Processos</td>
                        <td>Admin + Sócio</td>
                        <td><span class="status active">● Ativa</span></td>
                        <td>22/06/2026 14:08</td>
                        <td><span class="risk high">Alto</span></td>
                        <td>R$ 210 / mês</td>
                        <td><div class="row-actions"><button class="icon-btn" onclick="event.stopPropagation();openDrawer('edit')">✎</button><button class="icon-btn" onclick="event.stopPropagation();simulateSelected()">▶</button></div></td>
                      </tr>
                      <tr data-name="Criar tarefa após assinatura de contrato" data-status="Aprovação" data-scope="Contratos" data-tab="approval" onclick="selectRule(1)">
                        <td><input class="check row-check" type="checkbox" onclick="event.stopPropagation()" /></td>
                        <td><strong>Criar tarefa após assinatura de contrato</strong><small>Fonte: Documento Demo + webhook interno</small></td>
                        <td>Contratos</td>
                        <td>Gestor Contratos</td>
                        <td><span class="status pending">● Aprovação</span></td>
                        <td>22/06/2026 09:35</td>
                        <td><span class="risk mid">Médio</span></td>
                        <td>250 execuções</td>
                        <td><div class="row-actions"><button class="icon-btn" onclick="event.stopPropagation();openApprovalPanel()">✓</button><button class="icon-btn" onclick="event.stopPropagation();openLogsPanel()">≡</button></div></td>
                      </tr>
                      <tr data-name="Reter documentos societários por política" data-status="Ativa" data-scope="Documentos" data-tab="" onclick="selectRule(2)">
                        <td><input class="check row-check" type="checkbox" onclick="event.stopPropagation()" /></td>
                        <td><strong>Reter documentos societários por política</strong><small>Fonte: política ADM-RET-07</small></td>
                        <td>Documentos</td>
                        <td>DPO + Admin</td>
                        <td><span class="status active">● Ativa</span></td>
                        <td>21/06/2026 18:20</td>
                        <td><span class="risk low">Baixo</span></td>
                        <td>Sem custo variável</td>
                        <td><div class="row-actions"><button class="icon-btn" onclick="event.stopPropagation();openDrawer('edit')">✎</button><button class="icon-btn" onclick="event.stopPropagation();openConfirm('revogar')">⛔</button></div></td>
                      </tr>
                      <tr data-name="Bloquear cobrança sem centro de custo" data-status="Dry-run" data-scope="Financeiro" data-tab="dry" onclick="selectRule(3)">
                        <td><input class="check row-check" type="checkbox" onclick="event.stopPropagation()" /></td>
                        <td><strong>Bloquear cobrança sem centro de custo</strong><small>Fonte: financeiro + aprovação de sócio</small></td>
                        <td>Financeiro</td>
                        <td>Financeiro Admin</td>
                        <td><span class="status dry">● Dry-run</span></td>
                        <td>22/06/2026 13:42</td>
                        <td><span class="risk mid">Médio</span></td>
                        <td>R$ 0,14 / evento</td>
                        <td><div class="row-actions"><button class="icon-btn" onclick="event.stopPropagation();simulateSelected()">▶</button><button class="icon-btn" onclick="event.stopPropagation();openConfirm('ativar')">↑</button></div></td>
                      </tr>
                      <tr data-name="Enviar alerta para cliente no portal" data-status="Ativa" data-scope="CRM" data-tab="external" onclick="selectRule(4)">
                        <td><input class="check row-check" type="checkbox" onclick="event.stopPropagation()" /></td>
                        <td><strong>Enviar alerta para cliente no portal</strong><small>Fonte: Portal Cliente Demo + fila de comunicações</small></td>
                        <td>CRM</td>
                        <td>Relacionamento</td>
                        <td><span class="status active">● Ativa</span></td>
                        <td>20/06/2026 16:11</td>
                        <td><span class="risk high">Alto</span></td>
                        <td>1.000 envios</td>
                        <td><div class="row-actions"><button class="icon-btn" onclick="event.stopPropagation();openDrawer('edit')">✎</button><button class="icon-btn" onclick="event.stopPropagation();openLogsPanel()">≡</button></div></td>
                      </tr>
                      <tr data-name="Sincronizar certificado com consulta externa" data-status="Desativada" data-scope="Processos" data-tab="external" onclick="selectRule(5)">
                        <td><input class="check row-check" type="checkbox" onclick="event.stopPropagation()" /></td>
                        <td><strong>Sincronizar certificado com consulta externa</strong><small>Fonte: segredo mascarado CERT-DEMO-442</small></td>
                        <td>Processos</td>
                        <td>Admin técnico</td>
                        <td><span class="status disabled">● Desativada</span></td>
                        <td>Falha em 19/06/2026</td>
                        <td><span class="risk mid">Médio</span></td>
                        <td>R$ 87 / mês</td>
                        <td><div class="row-actions"><button class="icon-btn" onclick="event.stopPropagation();setAltState('integration')">!</button><button class="icon-btn" onclick="event.stopPropagation();openConfirm('ativar')">↑</button></div></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div class="state-panel" id="stateLoading">
                  <div class="empty-illustration">↻</div>
                  <strong>Carregando regras e dependências</strong>
                  <p class="panel-sub">Skeleton operacional para consultas de permissões, segredos, logs e integrações sem travar a tela.</p>
                  <div class="skeleton" style="width:92%"></div>
                  <div class="skeleton" style="width:72%"></div>
                  <div class="skeleton" style="width:84%"></div>
                  <div class="skeleton" style="width:58%"></div>
                </div>

                <div class="state-panel" id="stateEmpty">
                  <div class="empty-illustration">＋</div>
                  <strong>Nenhuma regra criada neste escopo</strong>
                  <p class="panel-sub">Comece por um gatilho, uma condição de segurança e uma ação auditável. A regra pode nascer em dry-run antes de afetar a operação.</p>
                  <button class="btn primary" style="margin-top:14px" onclick="openDrawer('new')">Adicionar primeira regra</button>
                </div>

                <div class="state-panel" id="stateNoResult">
                  <div class="empty-illustration">⌕</div>
                  <strong>Filtro sem resultado</strong>
                  <p class="panel-sub">Nenhuma regra combina com os filtros atuais. A matriz permanece íntegra; limpe os filtros para recuperar a visão completa.</p>
                  <button class="btn" style="margin-top:14px" onclick="clearFilters()">Limpar filtros</button>
                </div>

                <div class="state-panel" id="stateError">
                  <div class="empty-illustration">!</div>
                  <strong>Erro recuperável ao consultar logs</strong>
                  <p class="panel-sub">A API de auditoria fictícia demorou mais do que o limite definido. A última fotografia local permanece disponível.</p>
                  <div class="notice red">Falha: ADM-AUDIT-TIMEOUT. Última sincronização segura: 22/06/2026 14:01.</div>
                  <button class="btn blue" style="margin-top:14px" onclick="recoverError()">Tentar novamente</button>
                </div>

                <div class="state-panel" id="stateIntegration">
                  <div class="empty-illustration">⛓</div>
                  <strong>Integração pendente</strong>
                  <p class="panel-sub">A regra depende de certificado e conector externo. O segredo está mascarado e o teste exige confirmação humana.</p>
                  <div class="notice">Certificado: <span class="masked">CERT-DEMO-••••-442</span>. Último teste externo falhou por credencial expirada.</div>
                  <button class="btn primary" style="margin-top:14px" onclick="openConfirm('testar-integracao')">Testar integração</button>
                </div>

                <div class="state-panel" id="stateDryrun">
                  <div class="empty-illustration">▶</div>
                  <strong>Dry-run ativo</strong>
                  <p class="panel-sub">A simulação executa gatilhos e condições, mas não altera processos, documentos, comunicações ou cobranças reais.</p>
                  <div class="simulation-box show">
                    <strong>Resultado do dry-run</strong>
                    <div class="sim-grid">
                      <div class="sim-item"><span>Eventos avaliados</span><strong>128</strong></div>
                      <div class="sim-item"><span>Ações bloqueadas</span><strong>17</strong></div>
                      <div class="sim-item"><span>Custo projetado</span><strong>R$ 18,42</strong></div>
                    </div>
                  </div>
                </div>

                <div class="state-panel" id="stateApproval">
                  <div class="empty-illustration">✓</div>
                  <strong>Aguardando aprovação</strong>
                  <p class="panel-sub">Esta alteração só entra em produção após aprovação de sócio gestor e confirmação do responsável técnico.</p>
                  <div class="notice">Pendência: Maria Demo Oliveira precisa aprovar alteração de escopo para Contratos.</div>
                  <button class="btn primary" style="margin-top:14px" onclick="openApprovalPanel()">Abrir aprovação</button>
                </div>

                <div class="state-panel" id="statePermission">
                  <div class="empty-illustration">∅</div>
                  <strong>Sem permissão para editar regra crítica</strong>
                  <p class="panel-sub">Seu perfil atual permite visualizar fonte, vínculo e auditoria, mas não permite revelar segredo, revogar certificado ou ativar regra externa.</p>
                  <div class="notice red">Permissão exigida: Administração total + aprovação de sócio gestor.</div>
                  <button class="btn" style="margin-top:14px" onclick="requestAccess()">Solicitar acesso temporário</button>
                </div>
              </div>
            </div>

            <div class="panel" style="margin-top:16px">
              <div class="panel-head">
                <div>
                  <h3 class="panel-title">Formulário de configuração rápida</h3>
                  <p class="panel-sub">Ajuste controlado da regra selecionada, com teste, simulação e confirmação de salvamento.</p>
                </div>
                <span class="status dry">modo revisão</span>
              </div>
              <div class="panel-body">
                <div class="form-grid">
                  <div>
                    <label>Nome da configuração</label>
                    <input class="field" id="configName" value="Alertar prazo crítico com IA" />
                  </div>
                  <div>
                    <label>Responsável</label>
                    <select class="select" id="configOwner">
                      <option>Maria Demo Oliveira</option>
                      <option>João Exemplo Santos</option>
                      <option>Comitê Administrativo Demo</option>
                    </select>
                  </div>
                  <div>
                    <label>Escopo</label>
                    <select class="select">
                      <option>Processos</option>
                      <option>Contratos</option>
                      <option>Documentos</option>
                      <option>Financeiro</option>
                      <option>CRM</option>
                    </select>
                  </div>
                  <div>
                    <label>Permissão mínima</label>
                    <select class="select">
                      <option>Admin + Sócio</option>
                      <option>Gestor Contratos</option>
                      <option>DPO + Admin</option>
                      <option>Financeiro Admin</option>
                    </select>
                  </div>
                  <div>
                    <label>Limite de custo</label>
                    <input class="field" value="R$ 250,00/mês" />
                  </div>
                  <div>
                    <label>Segredo ou certificado</label>
                    <input class="field" value="CERT-DEMO-••••-442" readonly />
                  </div>
                  <div style="grid-column:1/-1">
                    <label>Condição da regra</label>
                    <textarea class="field">Quando uma publicação fictícia indicar prazo com vencimento em até 48 horas, cruzar agenda interna, responsável técnico e política de aviso antes de criar alerta.</textarea>
                  </div>
                </div>

                <div class="switch-line">
                  <div>
                    <strong>Executar primeiro em dry-run</strong>
                    <small>Registra simulação e impacto sem alterar dados operacionais.</small>
                  </div>
                  <button class="toggle on" id="dryToggle" onclick="toggleDryRun()"></button>
                </div>

                <div class="simulation-box" id="inlineSimulation">
                  <strong>Simulação preparada</strong>
                  <p class="panel-sub">Fonte: Publicação fictícia de 19/06/2026, vínculo: Atlas Equipamentos Ltda., responsável: Maria Demo Oliveira.</p>
                  <div class="sim-grid">
                    <div class="sim-item"><span>Condições aprovadas</span><strong>4/5</strong></div>
                    <div class="sim-item"><span>Ação proposta</span><strong>Criar alerta</strong></div>
                    <div class="sim-item"><span>Risco residual</span><strong>Médio</strong></div>
                  </div>
                </div>

                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
                  <button class="btn blue" onclick="simulateSelected()">Testar regra</button>
                  <button class="btn" onclick="setAltState('dryrun')">Abrir dry-run</button>
                  <button class="btn primary" onclick="openConfirm('salvar')">Salvar configuração</button>
                  <button class="btn danger" onclick="openConfirm('revogar')">Revogar/desativar</button>
                </div>
              </div>
            </div>
          </section>

          <aside class="panel preview">
            <div class="panel-head">
              <div>
                <h3 class="panel-title">Preview lateral</h3>
                <p class="panel-sub">Contexto preservado da regra selecionada</p>
              </div>
              <button class="icon-btn" onclick="openAiPanel()">IA</button>
            </div>
            <div class="panel-body">
              <div class="preview-card">
                <div class="preview-top">
                  <div>
                    <h3 id="previewTitle">Alertar prazo crítico com IA</h3>
                    <p id="previewDesc">Cria alerta administrativo quando prazo sensível é detectado em fonte fictícia e validado contra agenda interna.</p>
                  </div>
                  <span class="status active" id="previewStatus">● Ativa</span>
                </div>
                <div class="kv">
                  <span>Fonte</span><span id="previewSource">Publicação fictícia de 19/06/2026</span>
                  <span>Vínculo</span><span id="previewLink">Atlas Equipamentos Ltda.</span>
                  <span>Responsável</span><span id="previewOwner">Maria Demo Oliveira</span>
                  <span>Permissão</span><span id="previewPerm">Admin + Sócio</span>
                  <span>Segredo</span><span><span class="masked">IA-DEMO-••••-91X</span></span>
                  <span>Último teste</span><span id="previewTest">22/06/2026 14:08</span>
                  <span>Log</span><span id="previewLog">ADM-AUTO-2026-157-0081</span>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
                  <button class="btn" onclick="openDrawer('edit')">Editar</button>
                  <button class="btn blue" onclick="simulateSelected()">Simular</button>
                  <button class="btn" onclick="openLogsPanel()">Logs</button>
                </div>
              </div>

              <div class="preview-card">
                <strong style="font-size:13px">IA contextual auditável</strong>
                <p style="margin-top:7px">Recomendação: manter regra em produção, mas reduzir limite de custo por evento e exigir revisão humana quando houver comunicação externa.</p>
                <div class="notice blue">A IA não executa ação crítica sozinha. Fonte da análise: logs demonstrativos, política ADM-AUTO-03 e simulação local.</div>
              </div>

              <div class="preview-card">
                <strong style="font-size:13px">Trilha recente</strong>
                <div class="mini-timeline" id="timeline">
                  <div class="log-line"><span class="log-bullet"></span><span>Teste concluído com 5 condições avaliadas.<small>22/06/2026 14:08 · Maria Demo Oliveira</small></span></div>
                  <div class="log-line"><span class="log-bullet" style="background:var(--gold)"></span><span>Limite mensal revisado para R$ 250,00.<small>21/06/2026 17:42 · João Exemplo Santos</small></span></div>
                  <div class="log-line"><span class="log-bullet" style="background:var(--purple)"></span><span>Dry-run aprovado sem alteração real.<small>20/06/2026 11:03 · sistema</small></span></div>
                </div>
              </div>

              <div class="preview-card">
                <strong style="font-size:13px">Ajuda contextual</strong>
                <p style="margin-top:7px">Para regra com IA, integração externa, custo variável ou comunicação com cliente, use dry-run, registre fonte e mantenha aprovação humana antes da ativação.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <div class="mobile-bottom">
    <button class="active" onclick="window.scrollTo({top:0,behavior:'smooth'})">⌂<span>Início</span></button>
    <button onclick="openDrawer('new')">＋<span>Nova</span></button>
    <button onclick="simulateSelected()">▶<span>Simular</span></button>
    <button onclick="openLogsPanel()">≡<span>Logs</span></button>
    <button onclick="openAiPanel()">IA<span>IA</span></button>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop" onclick="closeDrawer()"></div>
  <aside class="drawer" id="drawer">
    <div class="drawer-head">
      <div>
        <h3 id="drawerTitle">Nova regra de automação</h3>
        <p id="drawerSubtitle">Wizard administrativo com fonte, escopo, permissão, teste e aprovação.</p>
      </div>
      <button class="icon-btn" onclick="closeDrawer()">×</button>
    </div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-foot">
      <small style="color:var(--muted)">Toda alteração será registrada em ADM-AUTO-2026-157.</small>
      <div style="display:flex;gap:8px">
        <button class="btn" onclick="closeDrawer()">Cancelar</button>
        <button class="btn primary" onclick="openConfirm('salvar')">Salvar com auditoria</button>
      </div>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop" onclick="closeModal()"></div>
  <section class="modal" id="modal">
    <div class="modal-head">
      <h3 id="modalTitle">Confirmar ação crítica</h3>
      <p id="modalSubtitle">Esta ação exige confirmação humana simulada e será registrada na trilha de auditoria.</p>
    </div>
    <div class="modal-body" id="modalBody"></div>
    <div class="modal-foot" id="modalFoot"></div>
  </section>

  <div class="toast-log" id="auditToast">
    <strong id="toastTitle">Registro auditável</strong>
    <small id="toastText">Ação registrada.</small>
  </div>

  <script>
    const rules = [
      {
        title:'Alertar prazo crítico com IA',
        desc:'Cria alerta administrativo quando prazo sensível é detectado em fonte fictícia e validado contra agenda interna.',
        source:'Publicação fictícia de 19/06/2026',
        link:'Atlas Equipamentos Ltda.',
        owner:'Maria Demo Oliveira',
        perm:'Admin + Sócio',
        status:'● Ativa',
        statusClass:'status active',
        test:'22/06/2026 14:08',
        log:'ADM-AUTO-2026-157-0081'
      },
      {
        title:'Criar tarefa após assinatura de contrato',
        desc:'Gera tarefa operacional após assinatura do Contrato Demo, respeitando perfil responsável e janela de revisão.',
        source:'Documento Demo + webhook interno',
        link:'Contrato Demo - Grupo Horizonte S.A.',
        owner:'João Exemplo Santos',
        perm:'Gestor Contratos',
        status:'● Aprovação',
        statusClass:'status pending',
        test:'22/06/2026 09:35',
        log:'ADM-AUTO-2026-157-0074'
      },
      {
        title:'Reter documentos societários por política',
        desc:'Aplica política de retenção e bloqueia exclusão indevida de documentos societários relevantes.',
        source:'Política ADM-RET-07',
        link:'Grupo Horizonte S.A.',
        owner:'Comitê Administrativo Demo',
        perm:'DPO + Admin',
        status:'● Ativa',
        statusClass:'status active',
        test:'21/06/2026 18:20',
        log:'ADM-AUTO-2026-157-0069'
      },
      {
        title:'Bloquear cobrança sem centro de custo',
        desc:'Impede lançamento financeiro sem centro de custo durante simulação, antes de eventual ativação em produção.',
        source:'Financeiro + aprovação de sócio',
        link:'Atlas Equipamentos Ltda.',
        owner:'Maria Demo Oliveira',
        perm:'Financeiro Admin',
        status:'● Dry-run',
        statusClass:'status dry',
        test:'22/06/2026 13:42',
        log:'ADM-AUTO-2026-157-0080'
      },
      {
        title:'Enviar alerta para cliente no portal',
        desc:'Envia aviso no Portal Cliente Demo, com revisão humana quando envolver conteúdo sensível ou externo.',
        source:'Portal Cliente Demo + fila de comunicações',
        link:'Cliente Demo - CRM',
        owner:'João Exemplo Santos',
        perm:'Relacionamento',
        status:'● Ativa',
        statusClass:'status active',
        test:'20/06/2026 16:11',
        log:'ADM-AUTO-2026-157-0058'
      },
      {
        title:'Sincronizar certificado com consulta externa',
        desc:'Integra certificado demonstrativo com consulta externa fictícia. Desativada até renovação do segredo.',
        source:'Segredo mascarado CERT-DEMO-442',
        link:'Consulta externa fictícia',
        owner:'Admin técnico Demo',
        perm:'Admin técnico',
        status:'● Desativada',
        statusClass:'status disabled',
        test:'Falha em 19/06/2026',
        log:'ADM-AUTO-2026-157-0044'
      }
    ];

    let selectedRule = 0;
    let timerSeconds = 42;

    function toggleSidebar(){
      document.getElementById('sidebar').classList.toggle('open');
    }

    function tickTimer(){
      timerSeconds++;
      const m = String(Math.floor(timerSeconds / 60)).padStart(2,'0');
      const s = String(timerSeconds % 60).padStart(2,'0');
      document.getElementById('timerText').textContent = `${m}:${s}`;
    }
    setInterval(tickTimer,1000);

    function selectRule(index){
      selectedRule = index;
      document.querySelectorAll('#rulesBody tr').forEach((tr,i)=>tr.classList.toggle('selected',i===index));
      const r = rules[index];
      document.getElementById('previewTitle').textContent = r.title;
      document.getElementById('previewDesc').textContent = r.desc;
      document.getElementById('previewSource').textContent = r.source;
      document.getElementById('previewLink').textContent = r.link;
      document.getElementById('previewOwner').textContent = r.owner;
      document.getElementById('previewPerm').textContent = r.perm;
      document.getElementById('previewTest').textContent = r.test;
      document.getElementById('previewLog').textContent = r.log;
      const st = document.getElementById('previewStatus');
      st.textContent = r.status;
      st.className = r.statusClass;
      document.getElementById('configName').value = r.title;
      hideAltStates();
    }

    function filterTab(tab, btn){
      document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      btn.classList.add('active');
      hideAltStates();
      const rows = document.querySelectorAll('#rulesBody tr');
      let visible = 0;
      rows.forEach(row=>{
        const tags = row.dataset.tab || '';
        const show = tab === 'all' || tags.includes(tab);
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      document.getElementById('tableWrap').style.display = visible ? 'block' : 'none';
      if(!visible) setAltState('empty');
    }

    function applyTableFilter(){
      hideAltStates();
      const q = document.getElementById('tableSearch').value.toLowerCase();
      const status = document.getElementById('statusFilter').value;
      const scope = document.getElementById('scopeFilter').value;
      let visible = 0;
      document.querySelectorAll('#rulesBody tr').forEach(row=>{
        const text = row.innerText.toLowerCase();
        const okQ = !q || text.includes(q);
        const okStatus = !status || row.dataset.status === status;
        const okScope = !scope || row.dataset.scope === scope;
        const show = okQ && okStatus && okScope;
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      document.getElementById('tableWrap').style.display = visible ? 'block' : 'none';
      if(!visible) setAltState('noResult');
    }

    function clearFilters(){
      document.getElementById('tableSearch').value = '';
      document.getElementById('statusFilter').value = '';
      document.getElementById('scopeFilter').value = '';
      document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      document.querySelector('.tab[data-tab="all"]').classList.add('active');
      document.querySelectorAll('#rulesBody tr').forEach(row=>row.style.display='');
      document.getElementById('tableWrap').style.display = 'block';
      hideAltStates();
      showAuditMessage('Filtros limpos', 'A matriz completa de regras foi restaurada sem alterar configurações.');
    }

    function hideAltStates(){
      document.querySelectorAll('.state-panel').forEach(p=>p.classList.remove('show'));
      document.getElementById('tableWrap').style.display = 'block';
    }

    function setAltState(type){
      hideAltStates();
      document.getElementById('tableWrap').style.display = type === 'loading' || type === 'empty' || type === 'noResult' || type === 'error' || type === 'integration' || type === 'dryrun' || type === 'approval' || type === 'permission' ? 'none' : 'block';
      const map = {
        loading:'stateLoading',
        empty:'stateEmpty',
        noResult:'stateNoResult',
        error:'stateError',
        integration:'stateIntegration',
        dryrun:'stateDryrun',
        approval:'stateApproval',
        permission:'statePermission'
      };
      if(map[type]) document.getElementById(map[type]).classList.add('show');
      showAuditMessage('Estado visual aberto', `Estado "${type}" exibido com contexto operacional preservado.`);
    }

    function recoverError(){
      hideAltStates();
      showAuditMessage('Consulta recuperada', 'Logs administrativos carregados a partir da última fotografia segura e nova tentativa simulada.');
    }

    function toggleAllRows(cb){
      document.querySelectorAll('.row-check').forEach(check=>check.checked = cb.checked);
      showAuditMessage('Seleção em lote', cb.checked ? 'Todas as regras visíveis foram selecionadas para ação em lote.' : 'Seleção em lote removida.');
    }

    function toggleDryRun(){
      const toggle = document.getElementById('dryToggle');
      toggle.classList.toggle('on');
      const active = toggle.classList.contains('on');
      showAuditMessage('Preferência alterada', active ? 'Dry-run obrigatório antes de produção.' : 'Dry-run desmarcado. Ativação direta exigirá confirmação crítica.');
    }

    function simulateSelected(){
      document.getElementById('inlineSimulation').classList.add('show');
      setAltState('dryrun');
      addTimeline('Simulação dry-run executada para "' + rules[selectedRule].title + '".', 'agora · sistema de simulação');
      showAuditMessage('Dry-run executado', 'A simulação avaliou fonte, vínculo, permissão, custo e impacto sem alterar dados reais.');
    }

    function globalSearch(){
      const q = document.getElementById('globalSearch').value.trim();
      if(q.length > 2){
        document.getElementById('tableSearch').value = q;
        applyTableFilter();
      }
    }

    function openDrawer(mode){
      const drawer = document.getElementById('drawer');
      const backdrop = document.getElementById('drawerBackdrop');
      const body = document.getElementById('drawerBody');
      const isNew = mode === 'new';
      document.getElementById('drawerTitle').textContent = isNew ? 'Nova regra de automação' : 'Editar regra selecionada';
      document.getElementById('drawerSubtitle').textContent = isNew
        ? 'Defina gatilho, condição, escopo, permissão, segredo, custo e teste antes de ativar.'
        : 'Edição com vínculo, fonte e trilha de auditoria preservados.';
      body.innerHTML = `
        <div class="tabs">
          <button class="tab active" onclick="drawerStep(1,this)">1. Gatilho</button>
          <button class="tab" onclick="drawerStep(2,this)">2. Segurança</button>
          <button class="tab" onclick="drawerStep(3,this)">3. Teste</button>
          <button class="tab" onclick="drawerStep(4,this)">4. Aprovação</button>
        </div>
        <div id="drawerStepContent"></div>
      `;
      drawer.classList.add('show');
      backdrop.classList.add('show');
      drawerStep(1, body.querySelector('.tab'));
    }

    function drawerStep(step, btn){
      if(btn){
        btn.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
        btn.classList.add('active');
      }
      const content = document.getElementById('drawerStepContent');
      const current = rules[selectedRule];
      const templates = {
        1: `
          <div class="form-grid">
            <div>
              <label>Nome da regra</label>
              <input class="field" value="${current.title}">
            </div>
            <div>
              <label>Status inicial</label>
              <select class="select"><option>Dry-run</option><option>Aguardando aprovação</option><option>Ativa</option></select>
            </div>
            <div style="grid-column:1/-1">
              <label>Gatilho</label>
              <textarea class="field">Quando houver evento operacional fictício vinculado a cliente, processo, contrato, documento ou financeiro.</textarea>
            </div>
            <div>
              <label>Fonte do dado</label>
              <input class="field" value="${current.source}">
            </div>
            <div>
              <label>Vínculo</label>
              <input class="field" value="${current.link}">
            </div>
          </div>
          <div class="notice blue">O gatilho precisa apontar fonte e vínculo. Sem isso, a regra não sai do modo dry-run.</div>
        `,
        2: `
          <div class="form-grid">
            <div>
              <label>Escopo operacional</label>
              <select class="select"><option>Processos</option><option>Contratos</option><option>Documentos</option><option>Financeiro</option><option>CRM</option></select>
            </div>
            <div>
              <label>Permissão mínima</label>
              <select class="select"><option>${current.perm}</option><option>Admin técnico</option><option>DPO + Admin</option><option>Financeiro Admin</option></select>
            </div>
            <div>
              <label>Segredo/certificado</label>
              <input class="field" value="CERT-DEMO-••••-442" readonly>
            </div>
            <div>
              <label>Limite por execução</label>
              <input class="field" value="R$ 0,45">
            </div>
          </div>
          <div class="switch-line">
            <div><strong>Exigir dupla aprovação</strong><small>Obrigatório para integração externa, custo variável e comunicação com cliente.</small></div>
            <button class="toggle on"></button>
          </div>
          <div class="notice red">Revelar segredo, revogar certificado ou ativar regra externa exige confirmação humana e perfil elevado.</div>
        `,
        3: `
          <div class="notice blue">Teste simulado com dados demonstrativos: nenhum cliente real, processo real ou chamada externa será usado.</div>
          <div class="sim-grid">
            <div class="sim-item"><span>Eventos de teste</span><strong>25</strong></div>
            <div class="sim-item"><span>Condições válidas</span><strong>22</strong></div>
            <div class="sim-item"><span>Falhas esperadas</span><strong>3</strong></div>
          </div>
          <button class="btn blue" style="margin-top:14px" onclick="simulateSelected()">Executar teste dry-run</button>
          <button class="btn" style="margin-top:14px" onclick="setAltState('error')">Simular erro recuperável</button>
        `,
        4: `
          <div class="kv" style="grid-template-columns:150px 1fr">
            <span>Aprovador técnico</span><span>João Exemplo Santos</span>
            <span>Aprovador gestor</span><span>Maria Demo Oliveira</span>
            <span>Base de aprovação</span><span>Política ADM-AUTO-03</span>
            <span>Registro previsto</span><span>ADM-AUTO-2026-157-0092</span>
          </div>
          <div class="notice">A regra será ativada somente após confirmação expressa. O histórico completo ficará disponível em Logs e auditoria.</div>
          <button class="btn primary" style="margin-top:14px" onclick="openApprovalPanel()">Abrir fluxo de aprovação</button>
        `
      };
      content.innerHTML = templates[step];
    }

    function closeDrawer(){
      document.getElementById('drawer').classList.remove('show');
      document.getElementById('drawerBackdrop').classList.remove('show');
    }

    function openConfirm(action){
      const modal = document.getElementById('modal');
      const backdrop = document.getElementById('modalBackdrop');
      const title = document.getElementById('modalTitle');
      const subtitle = document.getElementById('modalSubtitle');
      const body = document.getElementById('modalBody');
      const foot = document.getElementById('modalFoot');
      const rule = rules[selectedRule];

      const map = {
        salvar:{
          title:'Confirmar salvamento da configuração',
          subtitle:'Salvar alteração administrativa com fonte, vínculo, status, permissão e auditoria.',
          detail:'A regra será salva em modo revisão e exigirá teste válido para ativação em produção.',
          code:'SALVAR-157'
        },
        revogar:{
          title:'Confirmar revogação ou desativação',
          subtitle:'Ação sensível: pode interromper automações vinculadas a prazos, contratos, financeiro ou comunicações.',
          detail:'A regra será desativada e o motivo ficará associado ao log de auditoria.',
          code:'REVOGAR-157'
        },
        ativar:{
          title:'Confirmar ativação controlada',
          subtitle:'Ativação exige último teste válido, escopo autorizado e aprovação humana.',
          detail:'A regra sairá do dry-run e passará a executar ações operacionais dentro do limite configurado.',
          code:'ATIVAR-157'
        },
        'testar-integracao':{
          title:'Confirmar teste de integração',
          subtitle:'Teste usará segredo mascarado e conector fictício, sem chamada externa real.',
          detail:'A execução validará certificado, permissões e retorno esperado da integração.',
          code:'TESTAR-157'
        }
      };
      const cfg = map[action] || map.salvar;
      title.textContent = cfg.title;
      subtitle.textContent = cfg.subtitle;
      body.innerHTML = `
        <div class="kv" style="grid-template-columns:125px 1fr">
          <span>Regra</span><span>${rule.title}</span>
          <span>Fonte</span><span>${rule.source}</span>
          <span>Vínculo</span><span>${rule.link}</span>
          <span>Responsável</span><span>${rule.owner}</span>
          <span>Permissão</span><span>${rule.perm}</span>
          <span>Log previsto</span><span>ADM-AUTO-2026-157-${Math.floor(Math.random()*9000+1000)}</span>
        </div>
        <div class="notice ${action === 'revogar' ? 'red' : 'blue'}">${cfg.detail}</div>
        <div class="confirm-code">Digite mentalmente o código de confirmação: <strong>${cfg.code}</strong></div>
        <label>Motivo administrativo</label>
        <textarea class="field" id="confirmReason">Ajuste demonstrativo validado em ambiente LegalOS, sem dados reais e com auditoria ativa.</textarea>
      `;
      foot.innerHTML = `
        <button class="btn" onclick="closeModal()">Cancelar</button>
        <button class="btn ${action === 'revogar' ? 'danger' : 'primary'}" onclick="confirmCritical('${action}')">Confirmar</button>
      `;
      modal.classList.add('show');
      backdrop.classList.add('show');
    }

    function closeModal(){
      document.getElementById('modal').classList.remove('show');
      document.getElementById('modalBackdrop').classList.remove('show');
    }

    function confirmCritical(action){
      closeModal();
      closeDrawer();
      const verb = {
        salvar:'Configuração salva',
        revogar:'Regra desativada',
        ativar:'Regra ativada',
        'testar-integracao':'Teste de integração executado'
      }[action] || 'Ação confirmada';
      addTimeline(`${verb} com confirmação humana simulada.`, 'agora · Maria Demo Oliveira');
      showAuditMessage(verb, 'Registro criado com fonte, vínculo, status, permissão e trilha de auditoria.');
      if(action === 'testar-integracao') setAltState('dryrun');
    }

    function openLogsPanel(){
      document.getElementById('modalTitle').textContent = 'Logs e auditoria';
      document.getElementById('modalSubtitle').textContent = 'Eventos demonstrativos vinculados à regra selecionada, com responsável, fonte e status.';
      const r = rules[selectedRule];
      document.getElementById('modalBody').innerHTML = `
        <div class="kv" style="grid-template-columns:115px 1fr">
          <span>Regra</span><span>${r.title}</span>
          <span>Log atual</span><span>${r.log}</span>
          <span>Fonte</span><span>${r.source}</span>
          <span>Status</span><span>${r.status.replace('● ','')}</span>
        </div>
        <div class="mini-timeline">
          <div class="log-line"><span class="log-bullet"></span><span>Consulta de permissões concluída.<small>22/06/2026 14:13 · sistema</small></span></div>
          <div class="log-line"><span class="log-bullet" style="background:var(--gold)"></span><span>Preview lateral aberto por Maria Demo Oliveira.<small>22/06/2026 14:12 · usuário</small></span></div>
          <div class="log-line"><span class="log-bullet" style="background:var(--purple)"></span><span>Dry-run comparou eventos sem gravar alterações.<small>22/06/2026 14:08 · motor de automação</small></span></div>
          <div class="log-line"><span class="log-bullet" style="background:var(--red)"></span><span>Tentativa de revelar segredo bloqueada por política.<small>21/06/2026 19:02 · segurança</small></span></div>
        </div>
      `;
      document.getElementById('modalFoot').innerHTML = `
        <button class="btn" onclick="setAltState('error');closeModal()">Simular falha recuperável</button>
        <button class="btn primary" onclick="exportAudit()">Exportar auditoria</button>
      `;
      document.getElementById('modal').classList.add('show');
      document.getElementById('modalBackdrop').classList.add('show');
    }

    function openApprovalPanel(){
      setAltState('approval');
      document.getElementById('modalTitle').textContent = 'Fluxo de aprovação';
      document.getElementById('modalSubtitle').textContent = 'Aprovação humana para promover regra ao ambiente controlado.';
      document.getElementById('modalBody').innerHTML = `
        <div class="kv" style="grid-template-columns:145px 1fr">
          <span>Regra</span><span>${rules[selectedRule].title}</span>
          <span>Aprovador 1</span><span>Maria Demo Oliveira · pendente</span>
          <span>Aprovador 2</span><span>João Exemplo Santos · aprovado</span>
          <span>Prazo interno</span><span>23/06/2026 18:00</span>
          <span>Política</span><span>ADM-AUTO-03 · ações críticas</span>
        </div>
        <div class="notice">A ativação fica bloqueada até a confirmação do segundo aprovador. O histórico será preservado mesmo se a regra for recusada.</div>
      `;
      document.getElementById('modalFoot').innerHTML = `
        <button class="btn" onclick="closeModal()">Fechar</button>
        <button class="btn primary" onclick="confirmCritical('ativar')">Aprovar e ativar</button>
      `;
      document.getElementById('modal').classList.add('show');
      document.getElementById('modalBackdrop').classList.add('show');
    }

    function openBulkPanel(){
      const selected = [...document.querySelectorAll('.row-check')].filter(c=>c.checked).length;
      document.getElementById('modalTitle').textContent = 'Ação em lote';
      document.getElementById('modalSubtitle').textContent = 'Operação coletiva com escopo explícito e trilha de auditoria.';
      document.getElementById('modalBody').innerHTML = `
        <div class="notice blue">${selected || 0} regra(s) selecionada(s). Se nenhuma estiver marcada, a ação será aplicada somente à regra em preview.</div>
        <div class="form-grid">
          <div>
            <label>Ação</label>
            <select class="select"><option>Enviar para dry-run</option><option>Exportar logs</option><option>Solicitar aprovação</option><option>Desativar selecionadas</option></select>
          </div>
          <div>
            <label>Responsável pela ação</label>
            <select class="select"><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option></select>
          </div>
          <div style="grid-column:1/-1">
            <label>Justificativa</label>
            <textarea class="field">Ação em lote demonstrativa para revisão administrativa das regras de automação.</textarea>
          </div>
        </div>
      `;
      document.getElementById('modalFoot').innerHTML = `
        <button class="btn" onclick="closeModal()">Cancelar</button>
        <button class="btn primary" onclick="confirmCritical('salvar')">Aplicar com auditoria</button>
      `;
      document.getElementById('modal').classList.add('show');
      document.getElementById('modalBackdrop').classList.add('show');
    }

    function openAiPanel(){
      document.getElementById('modalTitle').textContent = 'IA contextual auditável';
      document.getElementById('modalSubtitle').textContent = 'Análise discreta, sem execução automática de ação crítica.';
      document.getElementById('modalBody').innerHTML = `
        <div class="notice blue">A IA está em modo consultivo. Ela sugere controles, mas não salva, revoga, ativa, revela segredo ou envia comunicação externa.</div>
        <div class="kv" style="grid-template-columns:135px 1fr">
          <span>Regra analisada</span><span>${rules[selectedRule].title}</span>
          <span>Risco percebido</span><span>Alto quando envolver IA + comunicação externa</span>
          <span>Recomendação</span><span>Exigir dry-run, limite de custo e dupla aprovação.</span>
          <span>Fonte</span><span>Logs demonstrativos + política ADM-AUTO-03</span>
        </div>
        <div class="mini-timeline">
          <div class="log-line"><span class="log-bullet" style="background:var(--purple)"></span><span>Resumo gerado em modo leitura.<small>22/06/2026 14:15 · IA contextual</small></span></div>
          <div class="log-line"><span class="log-bullet"></span><span>Sem alteração operacional executada.<small>garantia de governança</small></span></div>
        </div>
      `;
      document.getElementById('modalFoot').innerHTML = `
        <button class="btn" onclick="closeModal()">Fechar</button>
        <button class="btn blue" onclick="simulateSelected();closeModal()">Simular recomendação</button>
      `;
      document.getElementById('modal').classList.add('show');
      document.getElementById('modalBackdrop').classList.add('show');
    }

    function openTimerPanel(){
      document.getElementById('modalTitle').textContent = 'Timer administrativo';
      document.getElementById('modalSubtitle').textContent = 'Tempo dedicado à revisão desta configuração, útil para controle interno e auditoria de alteração.';
      document.getElementById('modalBody').innerHTML = `
        <div class="sim-grid">
          <div class="sim-item"><span>Sessão atual</span><strong>${document.getElementById('timerText').textContent}</strong></div>
          <div class="sim-item"><span>Tela</span><strong>157</strong></div>
          <div class="sim-item"><span>Modo</span><strong>Revisão</strong></div>
        </div>
        <div class="notice blue">Este timer é demonstrativo e não grava apontamento real.</div>
      `;
      document.getElementById('modalFoot').innerHTML = `<button class="btn primary" onclick="closeModal()">Entendi</button>`;
      document.getElementById('modal').classList.add('show');
      document.getElementById('modalBackdrop').classList.add('show');
    }

    function requestAccess(){
      addTimeline('Solicitação de acesso temporário criada para regra crítica.', 'agora · perfil limitado');
      showAuditMessage('Acesso solicitado', 'Pedido enviado ao administrador demonstrativo com escopo e motivo auditáveis.');
    }

    function exportAudit(){
      closeModal();
      showAuditMessage('Auditoria exportada', 'Arquivo demonstrativo preparado: administracao-regras-de-automacao_auditoria_2026-06-22.csv');
      addTimeline('Exportação de auditoria solicitada.', 'agora · Maria Demo Oliveira');
    }

    function addTimeline(text, meta){
      const timeline = document.getElementById('timeline');
      const item = document.createElement('div');
      item.className = 'log-line';
      item.innerHTML = `<span class="log-bullet" style="background:var(--green)"></span><span>${text}<small>${meta}</small></span>`;
      timeline.prepend(item);
    }

    function showAuditMessage(title, text){
      const toast = document.getElementById('auditToast');
      document.getElementById('toastTitle').textContent = title;
      document.getElementById('toastText').textContent = text;
      toast.classList.add('show');
      clearTimeout(window.auditToastTimer);
      window.auditToastTimer = setTimeout(()=>toast.classList.remove('show'), 4200);
    }

    document.addEventListener('keydown', e=>{
      if(e.key === 'Escape'){
        closeModal();
        closeDrawer();
        document.getElementById('sidebar').classList.remove('open');
      }
    });
  </script>
</body>
</html>
```
