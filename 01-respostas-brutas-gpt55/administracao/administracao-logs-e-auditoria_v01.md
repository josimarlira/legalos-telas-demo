URL: https://chatgpt.com/c/6a397b2c-c724-83e9-ac68-861df2f46f63
TITLE: Logs e Auditoria
NUMBER: 158
SLUG: administracao-logs-e-auditoria

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS - Logs e auditoria</title>
  <style>
    :root{
      --bg:#07111f;
      --bg2:#0b1526;
      --panel:#101b2d;
      --panel2:#142238;
      --panel3:#0d1829;
      --line:rgba(255,255,255,.095);
      --line2:rgba(197,160,33,.26);
      --text:#eef4ff;
      --muted:#9aa9bd;
      --soft:#c8d2df;
      --gold:#c5a021;
      --gold2:#f3d36b;
      --blue:#3b82f6;
      --blue2:#67a4ff;
      --green:#27c084;
      --yellow:#f3b336;
      --red:#ef5f68;
      --purple:#9b7cff;
      --shadow:0 24px 70px rgba(0,0,0,.32);
      --radius:16px;
      --radius2:12px;
      --sidebar:282px;
      --topbar:72px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      background:
        radial-gradient(circle at 12% 8%, rgba(59,130,246,.15), transparent 30%),
        radial-gradient(circle at 80% 0%, rgba(197,160,33,.12), transparent 28%),
        linear-gradient(135deg, #050b15 0%, var(--bg) 42%, #0a101b 100%);
      color:var(--text);
      font-family:var(--font);
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}

    .app{
      min-height:100vh;
      display:grid;
      grid-template-columns:var(--sidebar) minmax(0,1fr);
    }

    .sidebar{
      position:sticky;
      top:0;
      height:100vh;
      background:linear-gradient(180deg, rgba(10,25,49,.98), rgba(6,14,25,.98));
      border-right:1px solid var(--line);
      padding:20px 16px;
      overflow:auto;
      z-index:20;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:6px 8px 18px;
      border-bottom:1px solid var(--line);
      margin-bottom:14px;
    }

    .brand-mark{
      width:38px;
      height:38px;
      border-radius:12px;
      background:linear-gradient(135deg, rgba(197,160,33,.98), rgba(59,130,246,.88));
      box-shadow:0 14px 32px rgba(197,160,33,.18);
      display:grid;
      place-items:center;
      color:#07111f;
      font-weight:900;
      letter-spacing:-.08em;
    }

    .brand strong{display:block;font-size:15px;letter-spacing:.02em}
    .brand span{display:block;font-size:11px;color:var(--muted);margin-top:2px}

    .nav-section{margin:18px 0 8px;color:#6f829b;font-size:10px;text-transform:uppercase;letter-spacing:.13em;padding:0 10px}
    .nav-item{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:10px 10px;
      border-radius:12px;
      color:#bac7d8;
      margin:3px 0;
      border:1px solid transparent;
    }
    .nav-item:hover{background:rgba(255,255,255,.04)}
    .nav-item.active{
      background:linear-gradient(135deg, rgba(197,160,33,.15), rgba(59,130,246,.10));
      border-color:rgba(197,160,33,.24);
      color:#fff;
      box-shadow:inset 3px 0 0 var(--gold);
    }
    .nav-left{display:flex;align-items:center;gap:10px;min-width:0}
    .ico{
      width:28px;
      height:28px;
      display:grid;
      place-items:center;
      border-radius:10px;
      background:rgba(255,255,255,.055);
      color:#d8e4f5;
      flex:0 0 auto;
      font-size:13px;
    }
    .nav-item.active .ico{background:rgba(197,160,33,.18);color:var(--gold2)}
    .nav-title{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .nav-count{font-size:10px;color:#07111f;background:var(--gold);padding:2px 7px;border-radius:999px;font-weight:800}

    .main{
      min-width:0;
      display:flex;
      flex-direction:column;
    }

    .topbar{
      height:var(--topbar);
      position:sticky;
      top:0;
      z-index:15;
      display:flex;
      align-items:center;
      gap:14px;
      padding:14px 22px;
      background:rgba(7,17,31,.78);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
    }

    .mobile-menu{display:none}

    .search{
      flex:1;
      min-width:180px;
      display:flex;
      align-items:center;
      gap:10px;
      background:rgba(255,255,255,.055);
      border:1px solid var(--line);
      border-radius:14px;
      height:44px;
      padding:0 14px;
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
    .search input::placeholder{color:#718299}

    .top-actions{
      display:flex;
      align-items:center;
      gap:8px;
      flex:0 0 auto;
    }

    .btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.055);
      color:var(--text);
      border-radius:12px;
      height:38px;
      padding:0 12px;
      display:inline-flex;
      align-items:center;
      gap:8px;
      font-weight:700;
      font-size:12px;
      transition:.18s ease;
      white-space:nowrap;
    }
    .btn:hover{transform:translateY(-1px);border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.08)}
    .btn.primary{
      background:linear-gradient(135deg, var(--gold), #d8b84c);
      color:#07111f;
      border-color:rgba(243,211,107,.4);
      box-shadow:0 14px 34px rgba(197,160,33,.18);
    }
    .btn.blue{background:rgba(59,130,246,.15);border-color:rgba(59,130,246,.34);color:#dbeafe}
    .btn.danger{background:rgba(239,95,104,.12);border-color:rgba(239,95,104,.34);color:#ffd7da}
    .btn.ghost{background:transparent}
    .btn.small{height:30px;padding:0 9px;font-size:11px;border-radius:10px}
    .btn:disabled{opacity:.45;cursor:not-allowed;transform:none}

    .timer{
      height:38px;
      border:1px solid rgba(39,192,132,.24);
      color:#c8f7e4;
      background:rgba(39,192,132,.08);
      border-radius:12px;
      padding:0 10px;
      display:flex;
      align-items:center;
      gap:8px;
      font-size:12px;
      font-weight:800;
      white-space:nowrap;
    }

    .icon-btn{
      width:38px;height:38px;border-radius:12px;border:1px solid var(--line);
      background:rgba(255,255,255,.055);color:#d6e2f1;display:grid;place-items:center;
      position:relative;
    }
    .dot{
      position:absolute;right:8px;top:7px;width:7px;height:7px;border-radius:999px;background:var(--red);
      box-shadow:0 0 0 4px rgba(239,95,104,.12);
    }

    .user-chip{
      display:flex;align-items:center;gap:10px;padding:6px 8px 6px 6px;border:1px solid var(--line);
      border-radius:14px;background:rgba(255,255,255,.045);min-width:168px;
    }
    .avatar{
      width:30px;height:30px;border-radius:11px;background:linear-gradient(135deg,#213956,#0c1524);
      display:grid;place-items:center;color:var(--gold2);font-weight:900;font-size:12px;border:1px solid rgba(197,160,33,.22)
    }
    .user-chip strong{font-size:12px;display:block}
    .user-chip span{font-size:10px;color:var(--muted);display:block}

    .content{
      padding:22px;
      display:flex;
      flex-direction:column;
      gap:18px;
      max-width:1780px;
      width:100%;
      margin:0 auto;
    }

    .breadcrumb{
      color:var(--muted);
      font-size:12px;
      display:flex;
      align-items:center;
      gap:8px;
      flex-wrap:wrap;
    }
    .breadcrumb b{color:#dbe7f8;font-weight:700}

    .page-head{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:16px;
      align-items:start;
      padding:18px;
      border:1px solid var(--line);
      border-radius:var(--radius);
      background:linear-gradient(135deg, rgba(16,27,45,.86), rgba(9,18,32,.86));
      box-shadow:var(--shadow);
    }

    .title-row{
      display:flex;
      align-items:center;
      gap:12px;
      flex-wrap:wrap;
      margin-bottom:8px;
    }
    h1{margin:0;font-size:28px;letter-spacing:-.04em;line-height:1.05}
    .subtitle{margin:0;color:var(--soft);line-height:1.45;max-width:980px;font-size:13px}

    .head-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}

    .badge{
      display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:5px 9px;font-size:11px;font-weight:800;
      border:1px solid var(--line);background:rgba(255,255,255,.055);color:#dbe7f8;white-space:nowrap;
    }
    .badge.green{background:rgba(39,192,132,.1);border-color:rgba(39,192,132,.26);color:#bff5de}
    .badge.yellow{background:rgba(243,179,54,.11);border-color:rgba(243,179,54,.28);color:#ffe2a4}
    .badge.red{background:rgba(239,95,104,.11);border-color:rgba(239,95,104,.28);color:#ffc9ce}
    .badge.blue{background:rgba(59,130,246,.12);border-color:rgba(59,130,246,.30);color:#cfe3ff}
    .badge.purple{background:rgba(155,124,255,.12);border-color:rgba(155,124,255,.30);color:#dfd6ff}
    .pulse{
      width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px rgba(255,255,255,.08)
    }

    .layout{
      display:grid;
      grid-template-columns:250px minmax(0,1fr) 360px;
      gap:18px;
      align-items:start;
    }

    .panel{
      border:1px solid var(--line);
      border-radius:var(--radius);
      background:rgba(16,27,45,.82);
      box-shadow:0 16px 46px rgba(0,0,0,.18);
      overflow:hidden;
    }

    .panel-head{
      padding:14px 15px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:10px;
      background:rgba(255,255,255,.025);
    }
    .panel-head h2,.panel-head h3{margin:0;font-size:14px;letter-spacing:-.02em}
    .panel-head p{margin:3px 0 0;color:var(--muted);font-size:11px}
    .panel-body{padding:15px}

    .admin-nav .navline{
      display:flex;
      gap:10px;
      align-items:center;
      padding:10px;
      border-radius:12px;
      border:1px solid transparent;
      color:#bac7d8;
      margin-bottom:6px;
      font-size:12px;
    }
    .admin-nav .navline:hover,.admin-nav .navline.active{
      background:rgba(255,255,255,.055);
      border-color:rgba(197,160,33,.22);
      color:#fff;
    }
    .admin-nav .navline.active{box-shadow:inset 3px 0 0 var(--gold)}
    .navline small{display:block;color:#7e8fa5;font-size:10px;margin-top:1px}
    .navline .mini-status{margin-left:auto;width:8px;height:8px;border-radius:50%;background:var(--green)}
    .navline .mini-status.warn{background:var(--yellow)}
    .navline .mini-status.off{background:#5f7085}

    .status-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:18px;
    }
    .metric{
      padding:14px;
      border:1px solid var(--line);
      border-radius:14px;
      background:linear-gradient(135deg, rgba(255,255,255,.055), rgba(255,255,255,.025));
      min-width:0;
      position:relative;
      overflow:hidden;
    }
    .metric:after{
      content:"";
      position:absolute;right:-20px;top:-20px;width:70px;height:70px;border-radius:50%;
      background:rgba(197,160,33,.08);
    }
    .metric label{color:var(--muted);font-size:11px;display:block;margin-bottom:8px}
    .metric strong{font-size:23px;letter-spacing:-.04em}
    .metric span{display:block;margin-top:6px;color:#b8c6d8;font-size:11px}
    .metric .trend{color:#bff5de}

    .tabs{
      display:flex;
      gap:6px;
      padding:6px;
      border:1px solid var(--line);
      border-radius:14px;
      background:rgba(255,255,255,.035);
      overflow:auto;
      margin-bottom:14px;
    }
    .tab{
      border:0;
      border-radius:10px;
      background:transparent;
      color:var(--muted);
      padding:9px 11px;
      font-weight:800;
      font-size:12px;
      white-space:nowrap;
    }
    .tab.active{background:rgba(197,160,33,.16);color:#fff}

    .toolbar{
      display:flex;
      gap:9px;
      justify-content:space-between;
      align-items:center;
      flex-wrap:wrap;
      margin-bottom:12px;
    }
    .filters{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    .field{
      display:flex;
      flex-direction:column;
      gap:6px;
      margin-bottom:12px;
    }
    .field label{font-size:11px;color:var(--muted);font-weight:800}
    .field input,.field select,.field textarea{
      width:100%;
      border:1px solid var(--line);
      border-radius:12px;
      background:rgba(255,255,255,.055);
      color:var(--text);
      outline:0;
      padding:10px 11px;
      min-height:38px;
    }
    .field textarea{min-height:88px;resize:vertical}
    .field input:focus,.field select:focus,.field textarea:focus{border-color:rgba(197,160,33,.45);box-shadow:0 0 0 3px rgba(197,160,33,.10)}
    select option{background:#101b2d;color:#fff}

    .inline-form{
      display:grid;
      grid-template-columns:1.1fr .75fr .75fr .75fr;
      gap:10px;
    }

    .table-wrap{
      overflow:auto;
      border:1px solid var(--line);
      border-radius:14px;
    }
    table{
      width:100%;
      border-collapse:collapse;
      min-width:920px;
      background:rgba(7,17,31,.32);
    }
    th,td{
      padding:11px 12px;
      border-bottom:1px solid rgba(255,255,255,.07);
      text-align:left;
      vertical-align:middle;
      font-size:12px;
    }
    th{
      color:#91a1b6;
      font-size:10px;
      text-transform:uppercase;
      letter-spacing:.09em;
      background:rgba(255,255,255,.035);
      position:sticky;
      top:0;
      z-index:2;
    }
    tr:hover td{background:rgba(255,255,255,.025)}
    tr.selected td{background:rgba(59,130,246,.09)}
    .check{width:16px;height:16px;accent-color:var(--gold)}
    .item-title{font-weight:850;color:#f3f7ff}
    .item-sub{font-size:11px;color:var(--muted);margin-top:3px}
    .mono{font-family:"SFMono-Regular",Consolas,monospace;font-size:11px;color:#d5dfed}
    .risk-dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px;background:var(--green)}
    .risk-dot.warn{background:var(--yellow)}
    .risk-dot.danger{background:var(--red)}
    .risk-dot.purple{background:var(--purple)}

    .split{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
    }

    .config-card{
      border:1px solid var(--line);
      border-radius:14px;
      background:rgba(255,255,255,.035);
      padding:13px;
    }
    .config-card h4{margin:0 0 10px;font-size:13px}
    .kv{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
      border-top:1px solid rgba(255,255,255,.07);
      padding:9px 0;
      font-size:12px;
    }
    .kv:first-of-type{border-top:0}
    .kv span:first-child{color:var(--muted)}
    .kv span:last-child{text-align:right;color:#edf5ff;font-weight:700}
    .masked{
      font-family:"SFMono-Regular",Consolas,monospace;
      letter-spacing:.08em;
      color:#e8d78f;
    }

    .preview{
      position:sticky;
      top:calc(var(--topbar) + 18px);
    }

    .detail-title{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
      margin-bottom:12px;
    }
    .detail-title h3{margin:0;font-size:16px}
    .detail-title p{margin:4px 0 0;color:var(--muted);font-size:12px;line-height:1.4}

    .mini-tabs{display:flex;gap:6px;margin-bottom:12px;overflow:auto}
    .mini-tab{
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:var(--muted);
      border-radius:10px;
      padding:7px 9px;
      font-size:11px;
      font-weight:800;
      white-space:nowrap;
    }
    .mini-tab.active{color:#fff;border-color:rgba(197,160,33,.30);background:rgba(197,160,33,.12)}

    .timeline{
      display:flex;
      flex-direction:column;
      gap:10px;
      max-height:360px;
      overflow:auto;
      padding-right:4px;
    }
    .event{
      position:relative;
      border:1px solid var(--line);
      border-radius:13px;
      padding:11px 11px 11px 34px;
      background:rgba(255,255,255,.035);
    }
    .event:before{
      content:"";
      position:absolute;
      left:12px;
      top:15px;
      width:9px;
      height:9px;
      border-radius:50%;
      background:var(--blue);
      box-shadow:0 0 0 4px rgba(59,130,246,.12);
    }
    .event.warn:before{background:var(--yellow);box-shadow:0 0 0 4px rgba(243,179,54,.12)}
    .event.danger:before{background:var(--red);box-shadow:0 0 0 4px rgba(239,95,104,.12)}
    .event.green:before{background:var(--green);box-shadow:0 0 0 4px rgba(39,192,132,.12)}
    .event strong{display:block;font-size:12px}
    .event p{margin:5px 0;color:var(--muted);font-size:11px;line-height:1.4}
    .event code{font-size:10px;color:#d6e2f1;background:rgba(255,255,255,.055);padding:2px 5px;border-radius:7px}

    .ai-box{
      border:1px solid rgba(155,124,255,.28);
      background:linear-gradient(135deg, rgba(155,124,255,.12), rgba(59,130,246,.06));
      border-radius:14px;
      padding:12px;
      margin-top:12px;
    }
    .ai-box h4{margin:0 0 7px;font-size:13px}
    .ai-box p{margin:0;color:#d8d2ff;font-size:12px;line-height:1.45}
    .ai-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}

    .state-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:10px;
    }
    .state-card{
      min-height:92px;
      border:1px dashed rgba(255,255,255,.16);
      border-radius:14px;
      background:rgba(255,255,255,.025);
      padding:12px;
    }
    .state-card h4{margin:0 0 8px;font-size:12px}
    .state-card p{margin:0;color:var(--muted);font-size:11px;line-height:1.4}
    .skeleton-line{
      height:10px;
      border-radius:99px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.16), rgba(255,255,255,.06));
      background-size:200% 100%;
      animation:shine 1.4s infinite linear;
      margin:8px 0;
    }
    @keyframes shine{from{background-position:200% 0}to{background-position:-200% 0}}

    .hidden{display:none!important}

    .drawer-backdrop,.modal-backdrop{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.55);
      z-index:50;
      opacity:0;
      pointer-events:none;
      transition:.18s ease;
    }
    .drawer-backdrop.open,.modal-backdrop.open{opacity:1;pointer-events:auto}

    .drawer{
      position:fixed;
      right:0;
      top:0;
      height:100vh;
      width:min(560px, 94vw);
      background:linear-gradient(180deg,#101b2d,#081321);
      border-left:1px solid var(--line);
      box-shadow:-24px 0 70px rgba(0,0,0,.42);
      z-index:60;
      transform:translateX(104%);
      transition:.22s ease;
      display:flex;
      flex-direction:column;
    }
    .drawer.open{transform:translateX(0)}
    .drawer-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
    }
    .drawer-head h3{margin:0;font-size:18px}
    .drawer-head p{margin:6px 0 0;color:var(--muted);font-size:12px;line-height:1.45}
    .drawer-body{padding:18px;overflow:auto;flex:1}
    .drawer-foot{
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:8px;
      flex-wrap:wrap;
      background:rgba(0,0,0,.14);
    }

    .modal{
      position:fixed;
      left:50%;
      top:50%;
      transform:translate(-50%,-46%) scale(.98);
      width:min(520px, 92vw);
      background:linear-gradient(180deg,#121f34,#0b1423);
      border:1px solid var(--line);
      border-radius:18px;
      box-shadow:var(--shadow);
      z-index:70;
      opacity:0;
      pointer-events:none;
      transition:.18s ease;
      overflow:hidden;
    }
    .modal.open{
      opacity:1;
      pointer-events:auto;
      transform:translate(-50%,-50%) scale(1);
    }
    .modal-head{padding:16px 18px;border-bottom:1px solid var(--line)}
    .modal-head h3{margin:0;font-size:17px}
    .modal-head p{margin:6px 0 0;color:var(--muted);font-size:12px;line-height:1.45}
    .modal-body{padding:18px}
    .modal-foot{padding:14px 18px;border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}

    .dryrun{
      border:1px solid rgba(59,130,246,.30);
      background:rgba(59,130,246,.08);
      border-radius:14px;
      padding:12px;
    }
    .dryrun h4{margin:0 0 8px;font-size:13px}
    .dryrun-row{
      display:flex;
      justify-content:space-between;
      gap:10px;
      border-top:1px solid rgba(255,255,255,.08);
      padding:8px 0;
      font-size:12px;
    }
    .dryrun-row:first-of-type{border-top:0}
    .dryrun-row span:first-child{color:var(--muted)}
    .dryrun-row span:last-child{text-align:right;font-weight:800}

    .toast-area{
      position:fixed;
      right:18px;
      bottom:18px;
      z-index:80;
      display:flex;
      flex-direction:column;
      gap:10px;
      width:min(380px, calc(100vw - 36px));
      pointer-events:none;
    }
    .toast{
      border:1px solid var(--line);
      background:#101b2d;
      border-radius:14px;
      box-shadow:var(--shadow);
      padding:12px;
      pointer-events:auto;
      animation:pop .22s ease both;
    }
    .toast strong{display:block;font-size:12px;margin-bottom:4px}
    .toast p{margin:0;color:var(--muted);font-size:11px;line-height:1.35}
    @keyframes pop{from{transform:translateY(8px);opacity:0}to{transform:translateY(0);opacity:1}}

    .mobile-bottom{
      display:none;
      position:fixed;
      left:0;right:0;bottom:0;
      z-index:30;
      padding:8px 10px env(safe-area-inset-bottom);
      background:rgba(7,17,31,.88);
      backdrop-filter:blur(18px);
      border-top:1px solid var(--line);
    }
    .mobile-bottom nav{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
    .mobile-bottom button{
      border:0;
      background:transparent;
      color:var(--muted);
      display:flex;
      flex-direction:column;
      align-items:center;
      gap:3px;
      font-size:10px;
      padding:6px 2px;
      border-radius:12px;
    }
    .mobile-bottom button.active{background:rgba(197,160,33,.12);color:#fff}

    @media (max-width:1380px){
      .layout{grid-template-columns:220px minmax(0,1fr)}
      .preview{grid-column:2;position:relative;top:auto}
    }

    @media (max-width:980px){
      .app{grid-template-columns:1fr}
      .sidebar{
        position:fixed;
        left:0;
        top:0;
        transform:translateX(-105%);
        transition:.22s ease;
        width:286px;
        box-shadow:var(--shadow);
      }
      .sidebar.open{transform:translateX(0)}
      .mobile-menu{display:grid}
      .topbar{padding:12px 14px}
      .timer,.user-chip,.top-actions .hide-sm{display:none}
      .page-head{grid-template-columns:1fr}
      .head-actions{justify-content:flex-start}
      .layout{grid-template-columns:1fr}
      .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .inline-form{grid-template-columns:1fr 1fr}
      .preview{grid-column:auto}
      .content{padding:16px 14px 86px}
      h1{font-size:24px}
      .mobile-bottom{display:block}
    }

    @media (max-width:520px){
      .top-actions .btn.primary{padding:0 10px}
      .search{height:40px}
      .status-grid,.split,.state-grid,.inline-form{grid-template-columns:1fr}
      .panel-head{align-items:flex-start;flex-direction:column}
      .toolbar{align-items:stretch}
      .filters,.head-actions{width:100%}
      .filters .btn,.head-actions .btn{flex:1;justify-content:center}
      .metric strong{font-size:21px}
      .drawer{width:100vw}
      .toast-area{right:10px;bottom:76px;width:calc(100vw - 20px)}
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
          <span>Central operacional jurídica</span>
        </div>
      </div>

      <div class="nav-section">Operação</div>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">⌂</span><span class="nav-title">Central de Comando</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">◧</span><span class="nav-title">Pessoas</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">▦</span><span class="nav-title">Processos</span></span><span class="nav-count">24</span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">▤</span><span class="nav-title">Documentos</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">◈</span><span class="nav-title">Contratos</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">◌</span><span class="nav-title">CRM</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">R$</span><span class="nav-title">Financeiro</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">✉</span><span class="nav-title">Comunicações</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">⚙</span><span class="nav-title">Automações</span></span><span class="nav-count">7</span></a>

      <div class="nav-section">Gestão</div>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">◫</span><span class="nav-title">Relatórios</span></span></a>
      <a class="nav-item active" href="#"><span class="nav-left"><span class="ico">◆</span><span class="nav-title">Administração</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">◍</span><span class="nav-title">Portal do Cliente</span></span></a>
      <a class="nav-item" href="#"><span class="nav-left"><span class="ico">IA</span><span class="nav-title">IA Jurídica Assistiva</span></span></a>

      <div class="nav-section">Ambiente</div>
      <div class="config-card">
        <h4>Saúde administrativa</h4>
        <div class="kv"><span>Retenção</span><span>84 meses</span></div>
        <div class="kv"><span>Backup</span><span class="badge green">OK</span></div>
        <div class="kv"><span>Auditoria</span><span class="badge blue">Ativa</span></div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="icon-btn mobile-menu" id="openSidebar" aria-label="Abrir menu">☰</button>
        <div class="search">
          <span>⌕</span>
          <input id="globalSearch" placeholder="Busca global: usuário, log, IP, integração, certificado, processo..." autocomplete="off">
        </div>
        <div class="top-actions">
          <button class="btn primary" id="btnNovo">+ Novo</button>
          <div class="timer">● 01:24:38</div>
          <button class="icon-btn hide-sm" id="btnNotifications" aria-label="Notificações">◔<span class="dot"></span></button>
          <button class="icon-btn hide-sm" id="btnQueue" aria-label="Fila de automações">↻<span class="dot" style="background:var(--yellow)"></span></button>
          <button class="btn blue hide-sm" id="btnIaTop">IA contextual</button>
          <div class="user-chip">
            <div class="avatar">MD</div>
            <div><strong>Maria Demo</strong><span>Administração master</span></div>
          </div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><b>Logs e auditoria</b>
        </div>

        <section class="page-head">
          <div>
            <div class="title-row">
              <h1>Logs e auditoria</h1>
              <span class="badge green"><span class="pulse"></span>Coleta ativa</span>
              <span class="badge yellow">2 lacunas de indexação</span>
              <span class="badge purple">Revisão humana exigida</span>
            </div>
            <p class="subtitle">
              Matriz administrativa para rastrear ações sensíveis, permissões, integrações, certificados, custos, retenção e evidências de auditoria. Cada teste, dry-run, exportação ou revogação preserva fonte, vínculo, escopo, status, responsável e trilha verificável.
            </p>
          </div>
          <div class="head-actions">
            <button class="btn blue" id="btnExportar">Exportar auditoria</button>
            <button class="btn" id="btnSimular">Simular dry-run</button>
            <button class="btn primary" id="btnSalvar">Salvar política</button>
          </div>
        </section>

        <section class="layout">
          <aside class="panel admin-nav">
            <div class="panel-head">
              <div>
                <h2>Navegação administrativa</h2>
                <p>Configurações críticas</p>
              </div>
            </div>
            <div class="panel-body">
              <a class="navline" href="#"><span class="ico">U</span><span>Usuários<small>Perfis e acesso</small></span><span class="mini-status"></span></a>
              <a class="navline" href="#"><span class="ico">P</span><span>Perfis e permissões<small>Escopo granular</small></span><span class="mini-status"></span></a>
              <a class="navline" href="#"><span class="ico">2F</span><span>Segurança e 2FA<small>Políticas de risco</small></span><span class="mini-status warn"></span></a>
              <a class="navline" href="#"><span class="ico">CD</span><span>Certificado digital<small>Segredos e validade</small></span><span class="mini-status"></span></a>
              <a class="navline" href="#"><span class="ico">IN</span><span>Integrações<small>APIs, tribunais e e-mail</small></span><span class="mini-status warn"></span></a>
              <a class="navline active" href="#"><span class="ico">LA</span><span>Logs e auditoria<small>Trilha e retenção</small></span><span class="mini-status"></span></a>
              <a class="navline" href="#"><span class="ico">BK</span><span>Backup e retenção<small>Políticas e custos</small></span><span class="mini-status"></span></a>
              <a class="navline" href="#"><span class="ico">AI</span><span>IA e revisão humana<small>Fontes e confiança</small></span><span class="mini-status warn"></span></a>

              <div class="ai-box">
                <h4>IA auditável</h4>
                <p>Última análise classificou 3 eventos como atenção moderada. Nenhuma recomendação será aplicada sem aprovação humana.</p>
                <div class="ai-actions">
                  <button class="btn small blue" id="btnIaReview">Ver análise</button>
                  <button class="btn small" id="btnNota">Registrar nota</button>
                </div>
              </div>
            </div>
          </aside>

          <section class="workarea">
            <div class="status-grid">
              <article class="metric">
                <label>Eventos indexados hoje</label>
                <strong>1.482</strong>
                <span class="trend">+18% vs. média útil</span>
              </article>
              <article class="metric">
                <label>Ações sensíveis</label>
                <strong>37</strong>
                <span>12 aguardam revisão humana</span>
              </article>
              <article class="metric">
                <label>Confiança média da trilha</label>
                <strong>96,4%</strong>
                <span>2 fontes com lacuna parcial</span>
              </article>
              <article class="metric">
                <label>Custo de retenção estimado</label>
                <strong>R$ 842</strong>
                <span>Limite mensal: R$ 1.200</span>
              </article>
            </div>

            <div class="panel">
              <div class="panel-head">
                <div>
                  <h2>Configuração de auditoria</h2>
                  <p>Política, retenção, fontes e revisão obrigatória</p>
                </div>
                <span class="badge blue">Versão demo v3.8</span>
              </div>
              <div class="panel-body">
                <div class="tabs" role="tablist">
                  <button class="tab active" data-tab="eventos">Eventos auditáveis</button>
                  <button class="tab" data-tab="politica">Política e retenção</button>
                  <button class="tab" data-tab="estados">Estados da tela</button>
                </div>

                <div class="tab-panel" id="tab-eventos">
                  <div class="toolbar">
                    <div class="filters">
                      <button class="btn small" id="btnSelecionarTodos">Selecionar críticos</button>
                      <button class="btn small" id="btnAprovarLote">Ação em lote</button>
                      <button class="btn small" id="btnFiltroErro">Filtro sem resultado</button>
                      <button class="btn small danger" id="btnErro">Simular erro</button>
                    </div>
                    <div class="filters">
                      <select id="filterRisk" class="btn small" aria-label="Filtrar risco">
                        <option value="todos">Todos os riscos</option>
                        <option value="alto">Risco alto</option>
                        <option value="medio">Risco médio</option>
                        <option value="baixo">Risco baixo</option>
                      </select>
                      <button class="btn small blue" id="btnTeste">Testar integração</button>
                    </div>
                  </div>

                  <div class="table-wrap" id="tableWrap">
                    <table>
                      <thead>
                        <tr>
                          <th><input class="check" type="checkbox" id="masterCheck"></th>
                          <th>Evento</th>
                          <th>Fonte e vínculo</th>
                          <th>Responsável</th>
                          <th>Escopo / permissão</th>
                          <th>Status</th>
                          <th>Último teste</th>
                          <th>Risco</th>
                          <th>Ações</th>
                        </tr>
                      </thead>
                      <tbody id="auditRows">
                        <tr class="selected" data-id="evt-1029" data-risk="alto">
                          <td><input class="check row-check" type="checkbox" checked></td>
                          <td><div class="item-title">Revogação de segredo API</div><div class="item-sub mono">LOG-2026-06-22-1029</div></td>
                          <td><div>Integração: E-mail jurídico</div><div class="item-sub">Vínculo: Grupo Horizonte S.A. • segredo ****-A91F</div></td>
                          <td>João Exemplo Santos<br><span class="item-sub">admin.ops@test</span></td>
                          <td>Administração › Integrações<br><span class="item-sub">Permissão: revogar_segredo</span></td>
                          <td><span class="badge yellow">Aguardando aprovação</span></td>
                          <td>22/06/2026 14:51<br><span class="item-sub">dry-run aprovado</span></td>
                          <td><span class="risk-dot danger"></span>Alto</td>
                          <td><button class="btn small blue view-event" data-id="evt-1029">Ver logs</button></td>
                        </tr>
                        <tr data-id="evt-1018" data-risk="medio">
                          <td><input class="check row-check" type="checkbox"></td>
                          <td><div class="item-title">Exportação de auditoria</div><div class="item-sub mono">LOG-2026-06-22-1018</div></td>
                          <td><div>Fonte: Administração</div><div class="item-sub">Vínculo: Atlas Equipamentos Ltda.</div></td>
                          <td>Maria Demo Oliveira<br><span class="item-sub">maria.demo@test</span></td>
                          <td>Relatórios › Auditoria<br><span class="item-sub">Permissão: exportar_auditoria</span></td>
                          <td><span class="badge green">Concluído</span></td>
                          <td>22/06/2026 13:17<br><span class="item-sub">hash validado</span></td>
                          <td><span class="risk-dot warn"></span>Médio</td>
                          <td><button class="btn small blue view-event" data-id="evt-1018">Ver logs</button></td>
                        </tr>
                        <tr data-id="evt-1004" data-risk="baixo">
                          <td><input class="check row-check" type="checkbox"></td>
                          <td><div class="item-title">Alteração de retenção</div><div class="item-sub mono">LOG-2026-06-22-1004</div></td>
                          <td><div>Fonte: Política interna</div><div class="item-sub">Vínculo: configuração global</div></td>
                          <td>Sistema LegalOS<br><span class="item-sub">automacao@test</span></td>
                          <td>Administração › Backup<br><span class="item-sub">Permissão: editar_retencao</span></td>
                          <td><span class="badge purple">Revisão humana</span></td>
                          <td>22/06/2026 12:42<br><span class="item-sub">confiança 91%</span></td>
                          <td><span class="risk-dot"></span>Baixo</td>
                          <td><button class="btn small blue view-event" data-id="evt-1004">Ver logs</button></td>
                        </tr>
                        <tr data-id="evt-998" data-risk="alto">
                          <td><input class="check row-check" type="checkbox"></td>
                          <td><div class="item-title">Login sem 2FA por perfil técnico</div><div class="item-sub mono">LOG-2026-06-22-0998</div></td>
                          <td><div>Fonte: Segurança</div><div class="item-sub">IP demo: 192.0.2.44 • sessão 7m</div></td>
                          <td>Carlos Demo Técnica<br><span class="item-sub">tecnico@test</span></td>
                          <td>Administração › Segurança<br><span class="item-sub">Permissão: suporte_leitura</span></td>
                          <td><span class="badge red">Bloqueado</span></td>
                          <td>22/06/2026 11:05<br><span class="item-sub">política violada</span></td>
                          <td><span class="risk-dot danger"></span>Alto</td>
                          <td><button class="btn small blue view-event" data-id="evt-998">Ver logs</button></td>
                        </tr>
                        <tr data-id="evt-972" data-risk="medio">
                          <td><input class="check row-check" type="checkbox"></td>
                          <td><div class="item-title">Consulta externa pendente</div><div class="item-sub mono">LOG-2026-06-22-0972</div></td>
                          <td><div>Integração: Tribunal Demo</div><div class="item-sub">Publicação fictícia de 19/06/2026</div></td>
                          <td>Robô de captura<br><span class="item-sub">captura@test</span></td>
                          <td>Processos › Monitoramento<br><span class="item-sub">Permissão: consultar_fonte</span></td>
                          <td><span class="badge yellow">Integração pendente</span></td>
                          <td>22/06/2026 09:38<br><span class="item-sub">timeout recuperável</span></td>
                          <td><span class="risk-dot warn"></span>Médio</td>
                          <td><button class="btn small blue view-event" data-id="evt-972">Ver logs</button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div class="panel hidden" id="emptyState" style="margin-top:12px">
                    <div class="panel-body">
                      <span class="badge yellow">Filtro sem resultado</span>
                      <h3 style="margin:10px 0 6px">Nenhum log encontrado para o recorte aplicado</h3>
                      <p style="margin:0;color:var(--muted);font-size:13px">A consulta não retornou eventos. Ajuste período, risco, responsável ou fonte. O estado preserva a política atual e permite registrar uma nota de auditoria sobre a busca sem resultado.</p>
                      <div class="ai-actions">
                        <button class="btn small" id="btnLimparFiltro">Limpar filtro</button>
                        <button class="btn small blue">Registrar busca como nota</button>
                      </div>
                    </div>
                  </div>

                  <div class="panel hidden" id="errorState" style="margin-top:12px">
                    <div class="panel-body">
                      <span class="badge red">Erro recuperável</span>
                      <h3 style="margin:10px 0 6px">Indexador de logs respondeu parcialmente</h3>
                      <p style="margin:0;color:var(--muted);font-size:13px">Foram carregados eventos locais, mas a fonte externa “Tribunal Demo” não confirmou hash de retorno. Nenhuma exportação final será liberada até novo teste ou aprovação humana.</p>
                      <div class="ai-actions">
                        <button class="btn small blue" id="btnRetentar">Retentar teste</button>
                        <button class="btn small">Abrir diagnóstico</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tab-panel hidden" id="tab-politica">
                  <div class="inline-form">
                    <div class="field">
                      <label>Política de retenção</label>
                      <select id="retencao">
                        <option>84 meses para logs administrativos</option>
                        <option>60 meses para logs operacionais</option>
                        <option>120 meses para ações sensíveis</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Responsável</label>
                      <select>
                        <option>Maria Demo Oliveira</option>
                        <option>João Exemplo Santos</option>
                        <option>DPO Demo Compliance</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Revisão humana</label>
                      <select>
                        <option>Obrigatória em risco alto</option>
                        <option>Obrigatória em risco médio e alto</option>
                        <option>Obrigatória em qualquer exportação</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Limite mensal</label>
                      <input value="R$ 1.200,00">
                    </div>
                  </div>

                  <div class="split">
                    <div class="config-card">
                      <h4>Fontes monitoradas</h4>
                      <div class="kv"><span>Administração</span><span class="badge green">Indexada</span></div>
                      <div class="kv"><span>Integrações externas</span><span class="badge yellow">Parcial</span></div>
                      <div class="kv"><span>Certificados</span><span class="badge green">Hash OK</span></div>
                      <div class="kv"><span>IA assistiva</span><span class="badge purple">Auditável</span></div>
                    </div>
                    <div class="config-card">
                      <h4>Segredos e certificados</h4>
                      <div class="kv"><span>Chave e-mail jurídico</span><span class="masked">•••• •••• A91F</span></div>
                      <div class="kv"><span>Certificado demo</span><span class="masked">•••• •••• 47C2</span></div>
                      <div class="kv"><span>Próxima rotação</span><span>28/06/2026</span></div>
                      <div class="kv"><span>Revogação crítica</span><span class="badge red">Confirmação</span></div>
                    </div>
                  </div>

                  <div class="dryrun" style="margin-top:12px">
                    <h4>Prévia de impacto antes de salvar</h4>
                    <div class="dryrun-row"><span>Eventos afetados</span><span>18.420 logs históricos</span></div>
                    <div class="dryrun-row"><span>Custo incremental</span><span>+ R$ 118/mês</span></div>
                    <div class="dryrun-row"><span>Permissões alteradas</span><span>2 perfis administrativos</span></div>
                    <div class="dryrun-row"><span>Exige aprovação</span><span>Sim, risco alto</span></div>
                  </div>
                </div>

                <div class="tab-panel hidden" id="tab-estados">
                  <div class="state-grid">
                    <div class="state-card">
                      <span class="badge blue">Carregando</span>
                      <div class="skeleton-line" style="width:82%"></div>
                      <div class="skeleton-line" style="width:64%"></div>
                      <div class="skeleton-line" style="width:91%"></div>
                    </div>
                    <div class="state-card">
                      <span class="badge yellow">Vazio</span>
                      <h4>Sem logs no período</h4>
                      <p>Indica fonte, período consultado e opção para ampliar o recorte sem perder trilha.</p>
                    </div>
                    <div class="state-card">
                      <span class="badge yellow">Integração pendente</span>
                      <h4>Fonte externa não validada</h4>
                      <p>Bloqueia exportação definitiva até novo teste, confirmação humana ou registro de exceção.</p>
                    </div>
                    <div class="state-card">
                      <span class="badge purple">Dry-run</span>
                      <h4>Simulação sem gravação</h4>
                      <p>Mostra impacto, custo, escopo, permissões e logs que seriam afetados pela mudança.</p>
                    </div>
                    <div class="state-card">
                      <span class="badge red">Sem permissão</span>
                      <h4>Ação crítica bloqueada</h4>
                      <p>Exibe perfil exigido, vínculo administrativo e caminho de solicitação de aprovação.</p>
                    </div>
                    <div class="state-card">
                      <span class="badge red">Erro recuperável</span>
                      <h4>Falha parcial de indexação</h4>
                      <p>Permite retentar, abrir diagnóstico e registrar nota explicativa na auditoria.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside class="panel preview">
            <div class="panel-head">
              <div>
                <h2>Preview do evento</h2>
                <p>Fonte, vínculo, status e auditoria</p>
              </div>
              <span class="badge yellow" id="previewStatus">Aguardando</span>
            </div>
            <div class="panel-body">
              <div class="detail-title">
                <div>
                  <h3 id="previewTitle">Revogação de segredo API</h3>
                  <p id="previewSub">LOG-2026-06-22-1029 • Integração E-mail jurídico</p>
                </div>
              </div>

              <div class="mini-tabs">
                <button class="mini-tab active" data-mini="resumo">Resumo</button>
                <button class="mini-tab" data-mini="trilha">Trilha</button>
                <button class="mini-tab" data-mini="permissao">Permissão</button>
              </div>

              <div class="mini-panel" id="mini-resumo">
                <div class="config-card">
                  <div class="kv"><span>Responsável</span><span>João Exemplo Santos</span></div>
                  <div class="kv"><span>Fonte</span><span>E-mail jurídico</span></div>
                  <div class="kv"><span>Segredo</span><span class="masked">•••• •••• A91F</span></div>
                  <div class="kv"><span>Confiança</span><span>98,7%</span></div>
                  <div class="kv"><span>Lacunas</span><span class="badge yellow">1 parcial</span></div>
                </div>
                <div class="ai-actions">
                  <button class="btn small blue" id="btnAbrirDrawer">Abrir detalhe</button>
                  <button class="btn small danger" id="btnRevogar">Revogar/desativar</button>
                </div>
              </div>

              <div class="mini-panel hidden" id="mini-trilha">
                <div class="timeline">
                  <div class="event warn">
                    <strong>Dry-run executado</strong>
                    <p>Simulação indicou que 4 automações seriam afetadas e 1 certificado exigiria rotação.</p>
                    <code>22/06/2026 14:51</code>
                  </div>
                  <div class="event green">
                    <strong>Hash de auditoria validado</strong>
                    <p>Pacote interno preservado com fonte, vínculo e assinatura técnica demonstrativa.</p>
                    <code>SHA-DEMO-9F2A</code>
                  </div>
                  <div class="event danger">
                    <strong>Aguardando aprovação humana</strong>
                    <p>Perfil atual pode revisar, mas não pode concluir revogação sem confirmação reforçada.</p>
                    <code>POLICY-HUMAN-REVIEW</code>
                  </div>
                </div>
              </div>

              <div class="mini-panel hidden" id="mini-permissao">
                <div class="config-card">
                  <h4>Matriz de permissão</h4>
                  <div class="kv"><span>Perfil atual</span><span>Admin master</span></div>
                  <div class="kv"><span>Permissão exigida</span><span>revogar_segredo</span></div>
                  <div class="kv"><span>Segundo aprovador</span><span>Obrigatório</span></div>
                  <div class="kv"><span>Escopo</span><span>Administração › Integrações</span></div>
                  <div class="kv"><span>Registro final</span><span>Nota ou tarefa</span></div>
                </div>
              </div>

              <div class="ai-box">
                <h4>Análise contextual</h4>
                <p>Recomendação: registrar tarefa de rotação do segredo e anexar justificativa. Confiança 86%. Fonte: logs internos, política de retenção e dry-run local.</p>
                <div class="ai-actions">
                  <button class="btn small blue" id="btnCriarTarefa">Registrar tarefa</button>
                  <button class="btn small" id="btnCriarNota">Registrar nota</button>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </section>
    </main>
  </div>

  <div class="mobile-bottom">
    <nav>
      <button><span>⌂</span>Comando</button>
      <button><span>▦</span>Processos</button>
      <button><span>⚙</span>Automações</button>
      <button class="active"><span>◆</span>Admin</button>
      <button><span>IA</span>IA</button>
    </nav>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer">
    <div class="drawer-head">
      <div>
        <h3 id="drawerTitle">Detalhe do log auditável</h3>
        <p id="drawerDesc">Evento crítico com fonte, vínculo, permissões, lacunas e cadeia de auditoria preservada.</p>
      </div>
      <button class="icon-btn" id="closeDrawer">×</button>
    </div>
    <div class="drawer-body" id="drawerBody">
      <div class="dryrun">
        <h4>Dry-run de revogação</h4>
        <div class="dryrun-row"><span>Ação simulada</span><span>Revogar segredo API</span></div>
        <div class="dryrun-row"><span>Serviços afetados</span><span>4 automações</span></div>
        <div class="dryrun-row"><span>Clientes vinculados</span><span>2 demonstrativos</span></div>
        <div class="dryrun-row"><span>Risco operacional</span><span>Alto</span></div>
        <div class="dryrun-row"><span>Gravação real</span><span>Não executada</span></div>
      </div>

      <div class="split" style="margin-top:12px">
        <div class="config-card">
          <h4>Fonte e vínculo</h4>
          <div class="kv"><span>Fonte</span><span>E-mail jurídico</span></div>
          <div class="kv"><span>Vínculo</span><span>Grupo Horizonte S.A.</span></div>
          <div class="kv"><span>Conta</span><span>juridico@test</span></div>
          <div class="kv"><span>Indexado em</span><span>22/06/2026</span></div>
        </div>
        <div class="config-card">
          <h4>Permissão</h4>
          <div class="kv"><span>Perfil</span><span>Admin master</span></div>
          <div class="kv"><span>Escopo</span><span>Integrações</span></div>
          <div class="kv"><span>Permissão</span><span>revogar_segredo</span></div>
          <div class="kv"><span>2º aprovador</span><span class="badge red">Exigido</span></div>
        </div>
      </div>

      <div class="config-card" style="margin-top:12px">
        <h4>Cadeia de auditoria</h4>
        <div class="timeline">
          <div class="event green">
            <strong>Evento capturado</strong>
            <p>Fonte interna confirmou evento e gravou identificador demonstrativo.</p>
            <code>LOG-2026-06-22-1029</code>
          </div>
          <div class="event warn">
            <strong>Lacuna parcial</strong>
            <p>Integração externa retornou atraso na validação de estado do segredo.</p>
            <code>GAP-EXT-014</code>
          </div>
          <div class="event danger">
            <strong>Bloqueio preventivo</strong>
            <p>Revogação real impedida até confirmação humana e segundo aprovador.</p>
            <code>HOLD-APPROVAL</code>
          </div>
        </div>
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" id="drawerNota">Registrar resultado como nota</button>
      <div>
        <button class="btn blue" id="drawerTarefa">Criar tarefa de revisão</button>
        <button class="btn danger" id="drawerConfirm">Solicitar revogação</button>
      </div>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop"></div>
  <section class="modal" id="modal">
    <div class="modal-head">
      <h3 id="modalTitle">Confirmação humana obrigatória</h3>
      <p id="modalDesc">Esta ação é sensível e não será executada como toast. Confirme escopo, fonte, vínculo, permissão e registro de auditoria.</p>
    </div>
    <div class="modal-body" id="modalBody">
      <div class="config-card">
        <div class="kv"><span>Ação</span><span id="modalAction">Salvar política de auditoria</span></div>
        <div class="kv"><span>Fonte</span><span>Administração LegalOS</span></div>
        <div class="kv"><span>Vínculo</span><span>Configuração global demonstrativa</span></div>
        <div class="kv"><span>Status</span><span class="badge yellow">Aguardando aprovação</span></div>
        <div class="kv"><span>Auditoria</span><span>LOG-PENDING-DEMO</span></div>
      </div>
      <div class="field" style="margin-top:12px">
        <label>Justificativa obrigatória</label>
        <textarea id="justificativa" placeholder="Descreva o motivo da alteração, exportação ou revogação..."></textarea>
      </div>
      <label style="display:flex;gap:9px;align-items:flex-start;color:var(--soft);font-size:12px;line-height:1.4">
        <input type="checkbox" id="confirmHuman" class="check">
        Confirmo que revisei fonte, vínculo, permissão, impacto e trilha de auditoria antes de prosseguir.
      </label>
    </div>
    <div class="modal-foot">
      <button class="btn" id="closeModal">Cancelar</button>
      <button class="btn primary" id="confirmModal">Confirmar e registrar</button>
    </div>
  </section>

  <div class="toast-area" id="toastArea"></div>

  <script>
    const $ = (q, root=document) => root.querySelector(q);
    const $$ = (q, root=document) => Array.from(root.querySelectorAll(q));

    const sidebar = $('#sidebar');
    const drawer = $('#drawer');
    const drawerBackdrop = $('#drawerBackdrop');
    const modal = $('#modal');
    const modalBackdrop = $('#modalBackdrop');
    const toastArea = $('#toastArea');

    const eventData = {
      'evt-1029': {
        title:'Revogação de segredo API',
        sub:'LOG-2026-06-22-1029 • Integração E-mail jurídico',
        status:'Aguardando',
        badge:'badge yellow'
      },
      'evt-1018': {
        title:'Exportação de auditoria',
        sub:'LOG-2026-06-22-1018 • Atlas Equipamentos Ltda.',
        status:'Concluído',
        badge:'badge green'
      },
      'evt-1004': {
        title:'Alteração de retenção',
        sub:'LOG-2026-06-22-1004 • Política interna global',
        status:'Revisão',
        badge:'badge purple'
      },
      'evt-998': {
        title:'Login sem 2FA por perfil técnico',
        sub:'LOG-2026-06-22-0998 • Segurança e sessão',
        status:'Bloqueado',
        badge:'badge red'
      },
      'evt-972': {
        title:'Consulta externa pendente',
        sub:'LOG-2026-06-22-0972 • Tribunal Demo',
        status:'Pendente',
        badge:'badge yellow'
      }
    };

    function toast(title, text){
      const el = document.createElement('div');
      el.className = 'toast';
      el.innerHTML = '<strong>'+title+'</strong><p>'+text+'</p>';
      toastArea.appendChild(el);
      setTimeout(()=>el.remove(), 5200);
    }

    function openDrawer(mode='detail'){
      if(mode === 'novo'){
        $('#drawerTitle').textContent = 'Adicionar fonte auditável';
        $('#drawerDesc').textContent = 'Cadastro demonstrativo de uma nova fonte de logs, com escopo, responsável, retenção, segredo mascarado e teste obrigatório.';
        $('#drawerBody').innerHTML = `
          <div class="field"><label>Nome da configuração</label><input value="Nova fonte de auditoria demo"></div>
          <div class="field"><label>Tipo de fonte</label><select><option>Integração externa</option><option>Usuários e permissões</option><option>Certificado digital</option><option>IA assistiva</option></select></div>
          <div class="field"><label>Responsável</label><select><option>Maria Demo Oliveira</option><option>DPO Demo Compliance</option><option>João Exemplo Santos</option></select></div>
          <div class="field"><label>Segredo/certificado mascarado</label><input value="•••• •••• 0000"></div>
          <div class="dryrun"><h4>Teste exigido antes de salvar</h4><div class="dryrun-row"><span>Coleta</span><span>Não testada</span></div><div class="dryrun-row"><span>Permissão</span><span>aguardando_teste</span></div><div class="dryrun-row"><span>Auditoria</span><span>será criada após dry-run</span></div></div>
        `;
      } else if(mode === 'ia'){
        $('#drawerTitle').textContent = 'Análise IA contextual auditável';
        $('#drawerDesc').textContent = 'A IA não decide. Ela aponta lacunas, confiança, fontes e recomenda uma próxima ação sujeita à revisão humana.';
        $('#drawerBody').innerHTML = `
          <div class="ai-box"><h4>Resumo da análise</h4><p>Foram localizados 3 eventos com risco moderado: exportação fora do horário padrão, fonte externa pendente e alteração de retenção sugerida por automação.</p></div>
          <div class="config-card" style="margin-top:12px"><h4>Fontes usadas</h4><div class="kv"><span>Logs administrativos</span><span>98,7%</span></div><div class="kv"><span>Política de retenção</span><span>94,1%</span></div><div class="kv"><span>Integração Tribunal Demo</span><span class="badge yellow">Parcial</span></div><div class="kv"><span>Data de indexação</span><span>22/06/2026 14:58</span></div></div>
          <div class="dryrun" style="margin-top:12px"><h4>Ação recomendada</h4><div class="dryrun-row"><span>Registrar nota</span><span>Sim</span></div><div class="dryrun-row"><span>Criar tarefa</span><span>Opcional</span></div><div class="dryrun-row"><span>Aplicar mudança automática</span><span>Não permitido</span></div></div>
        `;
      } else {
        $('#drawerTitle').textContent = 'Detalhe do log auditável';
        $('#drawerDesc').textContent = 'Evento crítico com fonte, vínculo, permissões, lacunas e cadeia de auditoria preservada.';
      }
      drawer.classList.add('open');
      drawerBackdrop.classList.add('open');
    }

    function closeDrawer(){
      drawer.classList.remove('open');
      drawerBackdrop.classList.remove('open');
    }

    function openModal(action){
      $('#modalAction').textContent = action;
      $('#justificativa').value = '';
      $('#confirmHuman').checked = false;
      modal.classList.add('open');
      modalBackdrop.classList.add('open');
    }

    function closeModal(){
      modal.classList.remove('open');
      modalBackdrop.classList.remove('open');
    }

    function selectEvent(id){
      const data = eventData[id] || eventData['evt-1029'];
      $('#previewTitle').textContent = data.title;
      $('#previewSub').textContent = data.sub;
      $('#previewStatus').textContent = data.status;
      $('#previewStatus').className = data.badge;
      $$('tbody tr').forEach(tr => tr.classList.toggle('selected', tr.dataset.id === id));
    }

    $('#openSidebar').addEventListener('click', () => sidebar.classList.toggle('open'));
    document.addEventListener('click', e => {
      if(window.innerWidth <= 980 && sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target.id !== 'openSidebar'){
        sidebar.classList.remove('open');
      }
    });

    $$('.tab').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        $$('.tab-panel').forEach(p => p.classList.add('hidden'));
        $('#tab-' + btn.dataset.tab).classList.remove('hidden');
      });
    });

    $$('.mini-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.mini-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        $$('.mini-panel').forEach(p => p.classList.add('hidden'));
        $('#mini-' + btn.dataset.mini).classList.remove('hidden');
      });
    });

    $$('.view-event').forEach(btn => {
      btn.addEventListener('click', () => {
        selectEvent(btn.dataset.id);
        openDrawer('detail');
      });
    });

    $('#btnAbrirDrawer').addEventListener('click', () => openDrawer('detail'));
    $('#btnNovo').addEventListener('click', () => openDrawer('novo'));
    $('#btnIaTop').addEventListener('click', () => openDrawer('ia'));
    $('#btnIaReview').addEventListener('click', () => openDrawer('ia'));
    $('#closeDrawer').addEventListener('click', closeDrawer);
    drawerBackdrop.addEventListener('click', closeDrawer);

    $('#btnSalvar').addEventListener('click', () => openModal('Salvar política de auditoria'));
    $('#btnExportar').addEventListener('click', () => openModal('Exportar auditoria com hash demonstrativo'));
    $('#btnRevogar').addEventListener('click', () => openModal('Revogar/desativar segredo API'));
    $('#drawerConfirm').addEventListener('click', () => openModal('Solicitar revogação com segundo aprovador'));
    $('#btnAprovarLote').addEventListener('click', () => openModal('Executar ação em lote nos eventos selecionados'));
    $('#closeModal').addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    $('#confirmModal').addEventListener('click', () => {
      const ok = $('#confirmHuman').checked;
      const text = $('#justificativa').value.trim();
      if(!ok || text.length < 12){
        toast('Confirmação incompleta', 'Inclua uma justificativa com pelo menos 12 caracteres e marque a revisão humana.');
        return;
      }
      closeModal();
      toast('Ação registrada na auditoria', 'Status visual atualizado: fonte, vínculo, permissão e justificativa foram anexados ao log demonstrativo.');
      $('#previewStatus').textContent = 'Registrado';
      $('#previewStatus').className = 'badge green';
    });

    $('#btnSimular').addEventListener('click', () => {
      openDrawer('detail');
      toast('Dry-run iniciado', 'Simulação exibida no painel: nenhum dado real foi alterado.');
    });

    $('#btnTeste').addEventListener('click', () => {
      $('#errorState').classList.add('hidden');
      $('#emptyState').classList.add('hidden');
      toast('Teste de integração concluído', 'Fonte Tribunal Demo respondeu parcialmente; exportação definitiva segue condicionada à revisão humana.');
      $('#previewStatus').textContent = 'Pendente';
      $('#previewStatus').className = 'badge yellow';
    });

    $('#btnFiltroErro').addEventListener('click', () => {
      $('#tableWrap').classList.add('hidden');
      $('#emptyState').classList.remove('hidden');
      $('#errorState').classList.add('hidden');
    });

    $('#btnLimparFiltro').addEventListener('click', () => {
      $('#tableWrap').classList.remove('hidden');
      $('#emptyState').classList.add('hidden');
    });

    $('#btnErro').addEventListener('click', () => {
      $('#errorState').classList.remove('hidden');
      $('#emptyState').classList.add('hidden');
      $('#tableWrap').classList.remove('hidden');
    });

    $('#btnRetentar').addEventListener('click', () => {
      $('#errorState').classList.add('hidden');
      toast('Retentativa registrada', 'O diagnóstico foi anexado ao log e a fonte externa voltou para estado de integração pendente.');
    });

    $('#btnSelecionarTodos').addEventListener('click', () => {
      $$('.row-check').forEach((c, i) => c.checked = i === 0 || i === 3);
      toast('Eventos críticos selecionados', '2 eventos de risco alto foram marcados para revisão em lote.');
    });

    $('#masterCheck').addEventListener('change', e => {
      $$('.row-check').forEach(c => c.checked = e.target.checked);
    });

    $('#filterRisk').addEventListener('change', e => {
      const value = e.target.value;
      let visible = 0;
      $$('tbody tr').forEach(tr => {
        const show = value === 'todos' || (value === 'alto' && tr.dataset.risk === 'alto') || (value === 'medio' && tr.dataset.risk === 'medio') || (value === 'baixo' && tr.dataset.risk === 'baixo');
        tr.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      $('#tableWrap').classList.toggle('hidden', visible === 0);
      $('#emptyState').classList.toggle('hidden', visible !== 0);
    });

    $('#globalSearch').addEventListener('input', e => {
      const q = e.target.value.toLowerCase().trim();
      let visible = 0;
      $$('tbody tr').forEach(tr => {
        const show = tr.textContent.toLowerCase().includes(q);
        tr.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      $('#tableWrap').classList.toggle('hidden', visible === 0);
      $('#emptyState').classList.toggle('hidden', visible !== 0);
    });

    $('#btnCriarTarefa').addEventListener('click', () => openModal('Registrar resultado como tarefa de revisão'));
    $('#btnCriarNota').addEventListener('click', () => openModal('Registrar resultado como nota de auditoria'));
    $('#btnNota').addEventListener('click', () => openModal('Registrar nota contextual'));
    $('#drawerNota').addEventListener('click', () => openModal('Registrar resultado como nota'));
    $('#drawerTarefa').addEventListener('click', () => openModal('Criar tarefa de revisão humana'));
    $('#btnNotifications').addEventListener('click', () => toast('Notificações administrativas', '3 alertas: integração pendente, exportação concluída e revisão humana aberta.'));
    $('#btnQueue').addEventListener('click', () => toast('Fila de automações', '7 rotinas aguardam janela segura. Nenhuma executará ação crítica sem aprovação.'));
  </script>
</body>
</html>
```
