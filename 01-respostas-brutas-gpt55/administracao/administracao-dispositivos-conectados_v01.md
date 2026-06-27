URL: https://chatgpt.com/c/6a397b52-c3fc-83e9-919f-adca4fd5d9d2
TITLE: Tela Dispositivos Conectados
NUMBER: 159
SLUG: administracao-dispositivos-conectados

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>LegalOS | Administração | Dispositivos conectados</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1628;
      --panel:#101d31;
      --panel-2:#12223a;
      --panel-3:#0d1a2d;
      --line:rgba(255,255,255,.105);
      --line-2:rgba(197,160,33,.22);
      --text:#edf4ff;
      --muted:#8ea0bb;
      --soft:#c7d3e6;
      --gold:#c5a021;
      --gold-2:#f1d77b;
      --blue:#3b82f6;
      --blue-2:#67b7ff;
      --green:#22c55e;
      --yellow:#f59e0b;
      --red:#ef4444;
      --purple:#a855f7;
      --shadow: 0 22px 80px rgba(0,0,0,.38);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:284px;
      --topbar:74px;
      --font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      font-family:var(--font);
      color:var(--text);
      background:
        radial-gradient(circle at 18% -10%, rgba(59,130,246,.22), transparent 34%),
        radial-gradient(circle at 88% 0%, rgba(197,160,33,.16), transparent 26%),
        linear-gradient(135deg,#050b15 0%,#091526 46%,#07111f 100%);
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    .app{min-height:100%;display:grid;grid-template-columns:var(--sidebar) 1fr}
    .sidebar{
      position:fixed;
      inset:0 auto 0 0;
      width:var(--sidebar);
      background:rgba(5,12,23,.84);
      border-right:1px solid var(--line);
      backdrop-filter:blur(18px);
      padding:18px 14px;
      z-index:50;
      display:flex;
      flex-direction:column;
      gap:16px;
    }
    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:12px 12px 18px;
      border-bottom:1px solid var(--line);
    }
    .brand-mark{
      width:38px;height:38px;border-radius:13px;
      background:linear-gradient(145deg,rgba(197,160,33,.95),rgba(59,130,246,.65));
      box-shadow:0 0 32px rgba(197,160,33,.22);
      display:grid;place-items:center;
      color:#06111f;
      font-weight:900;
      letter-spacing:-.06em;
    }
    .brand strong{display:block;font-size:15px;letter-spacing:.02em}
    .brand span{display:block;font-size:11px;color:var(--muted);margin-top:2px}
    .nav-section-title{
      padding:0 12px;
      color:#6f819b;
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.13em;
      margin:6px 0 2px;
    }
    .nav{display:flex;flex-direction:column;gap:4px;overflow:auto;padding-right:3px}
    .nav a{
      text-decoration:none;
      color:#b8c5d8;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:10px 12px;
      border-radius:13px;
      font-size:13px;
      border:1px solid transparent;
    }
    .nav a:hover{background:rgba(255,255,255,.045);color:white}
    .nav a.active{
      background:linear-gradient(90deg,rgba(197,160,33,.18),rgba(59,130,246,.08));
      color:white;
      border-color:rgba(197,160,33,.28);
    }
    .nav .dot{
      width:8px;height:8px;border-radius:99px;background:rgba(255,255,255,.18);
      flex:0 0 auto;
    }
    .nav a.active .dot{background:var(--gold);box-shadow:0 0 16px rgba(197,160,33,.5)}
    .sidebar-footer{
      margin-top:auto;
      background:rgba(18,34,58,.65);
      border:1px solid var(--line);
      border-radius:18px;
      padding:13px;
    }
    .sidebar-footer .mini-title{font-size:12px;color:#fff;font-weight:800}
    .sidebar-footer p{margin:6px 0 10px;font-size:11px;color:var(--muted);line-height:1.35}
    .ai-chip{
      display:flex;align-items:center;justify-content:space-between;gap:8px;
      background:rgba(168,85,247,.10);
      border:1px solid rgba(168,85,247,.22);
      color:#e7d5ff;
      border-radius:13px;
      padding:9px 10px;
      font-size:12px;
    }

    .main{grid-column:2;min-width:0}
    .topbar{
      position:sticky;top:0;z-index:30;
      height:var(--topbar);
      background:rgba(7,17,31,.78);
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
      min-width:180px;
      display:flex;
      align-items:center;
      gap:9px;
      height:44px;
      padding:0 13px;
      border-radius:15px;
      background:rgba(255,255,255,.055);
      border:1px solid var(--line);
      color:var(--muted);
    }
    .search input{
      width:100%;
      background:transparent;
      color:var(--text);
      outline:none;
      border:0;
      font-size:13px;
    }
    .search input::placeholder{color:#72839b}
    .top-actions{display:flex;align-items:center;gap:9px}
    .icon-btn,.pill-btn,.primary-btn,.ghost-btn,.danger-btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.055);
      color:var(--text);
      border-radius:14px;
      min-height:38px;
      padding:0 12px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      font-size:12px;
      white-space:nowrap;
    }
    .icon-btn{width:40px;padding:0;position:relative}
    .primary-btn{
      background:linear-gradient(135deg,rgba(197,160,33,.95),rgba(156,120,12,.95));
      color:#08111d;
      border-color:rgba(241,215,123,.32);
      font-weight:900;
      box-shadow:0 12px 34px rgba(197,160,33,.16);
    }
    .ghost-btn:hover,.icon-btn:hover,.pill-btn:hover{background:rgba(255,255,255,.09)}
    .danger-btn{
      color:#ffd7d7;
      background:rgba(239,68,68,.12);
      border-color:rgba(239,68,68,.28);
    }
    .notif-dot{
      position:absolute;top:8px;right:9px;
      width:7px;height:7px;border-radius:99px;background:var(--yellow);
      box-shadow:0 0 12px rgba(245,158,11,.65);
    }
    .timer{
      color:#d9e7ff;
      background:rgba(59,130,246,.12);
      border-color:rgba(59,130,246,.23);
    }
    .user{
      display:flex;align-items:center;gap:10px;
      padding-left:6px;
    }
    .avatar{
      width:38px;height:38px;border-radius:14px;
      background:linear-gradient(135deg,#203b62,#111e34);
      border:1px solid rgba(255,255,255,.14);
      display:grid;place-items:center;
      font-weight:900;color:#fff;
    }
    .user-meta{line-height:1.05}
    .user-meta strong{font-size:12px;display:block}
    .user-meta span{font-size:10px;color:var(--muted)}

    .content{padding:24px 24px 34px;max-width:1720px;margin:0 auto}
    .breadcrumb{
      color:#8da0bb;
      font-size:12px;
      display:flex;align-items:center;gap:8px;
      margin-bottom:14px;
    }
    .header{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }
    h1{margin:0;font-size:28px;letter-spacing:-.03em}
    .subtitle{margin:7px 0 0;color:var(--muted);font-size:13px;line-height:1.5;max-width:950px}
    .badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:13px}
    .badge{
      display:inline-flex;align-items:center;gap:7px;
      height:28px;
      padding:0 10px;
      border-radius:999px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#cbd8ea;
      font-size:11px;
      white-space:nowrap;
    }
    .badge.green{border-color:rgba(34,197,94,.25);background:rgba(34,197,94,.10);color:#b9f7cd}
    .badge.yellow{border-color:rgba(245,158,11,.28);background:rgba(245,158,11,.11);color:#ffe4ad}
    .badge.red{border-color:rgba(239,68,68,.28);background:rgba(239,68,68,.11);color:#ffc7c7}
    .badge.purple{border-color:rgba(168,85,247,.28);background:rgba(168,85,247,.11);color:#ead5ff}
    .badge.blue{border-color:rgba(59,130,246,.28);background:rgba(59,130,246,.11);color:#cde2ff}
    .header-actions{display:flex;gap:9px;flex-wrap:wrap;justify-content:flex-end}

    .admin-tabs{
      display:flex;
      gap:8px;
      overflow:auto;
      padding:10px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:18px;
      margin-bottom:18px;
    }
    .admin-tabs button{
      flex:0 0 auto;
      border:1px solid transparent;
      border-radius:13px;
      padding:10px 12px;
      color:#aebdd2;
      background:transparent;
      font-size:12px;
    }
    .admin-tabs button.active{
      color:#fff;
      background:rgba(197,160,33,.13);
      border-color:rgba(197,160,33,.28);
    }

    .workspace{
      display:grid;
      grid-template-columns:minmax(0,1.5fr) 430px;
      gap:18px;
      align-items:start;
    }
    .left-stack,.right-stack{display:flex;flex-direction:column;gap:18px;min-width:0}
    .panel{
      background:linear-gradient(180deg,rgba(18,34,58,.92),rgba(13,26,45,.92));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }
    .panel.soft-shadow{box-shadow:0 12px 42px rgba(0,0,0,.22)}
    .panel-head{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:14px;
      padding:16px 17px;
      border-bottom:1px solid var(--line);
    }
    .panel-title{min-width:0}
    .panel-title strong{display:block;font-size:14px}
    .panel-title span{display:block;color:var(--muted);font-size:12px;margin-top:4px;line-height:1.35}
    .panel-body{padding:17px}

    .status-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
    }
    .metric{
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      border-radius:16px;
      padding:13px;
      min-width:0;
    }
    .metric .label{
      color:var(--muted);
      font-size:11px;
      display:flex;
      justify-content:space-between;
      gap:8px;
      align-items:center;
    }
    .metric .value{
      font-size:24px;
      font-weight:900;
      margin-top:8px;
      letter-spacing:-.04em;
    }
    .metric .hint{font-size:11px;color:#94a5bd;margin-top:5px;line-height:1.35}
    .spark{
      height:5px;
      border-radius:99px;
      background:rgba(255,255,255,.09);
      overflow:hidden;
      margin-top:11px;
    }
    .spark i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--blue),var(--gold))}
    .spark.green i{background:linear-gradient(90deg,var(--green),#80ffb0)}
    .spark.yellow i{background:linear-gradient(90deg,var(--yellow),var(--gold-2))}
    .spark.red i{background:linear-gradient(90deg,var(--red),#ff8a8a)}

    .filter-row{
      display:grid;
      grid-template-columns:1.1fr 150px 150px 160px auto;
      gap:10px;
      margin-bottom:12px;
    }
    .field{
      display:flex;
      flex-direction:column;
      gap:7px;
      min-width:0;
    }
    .field label{
      font-size:11px;
      color:#9fb0c8;
    }
    .field input,.field select,.field textarea{
      width:100%;
      border:1px solid var(--line);
      border-radius:13px;
      background:rgba(255,255,255,.055);
      color:var(--text);
      outline:none;
      min-height:40px;
      padding:0 11px;
      font-size:12px;
    }
    .field textarea{padding:11px;min-height:84px;resize:vertical}
    .field select option{background:#0d1a2d;color:#fff}
    .table-wrap{
      overflow:auto;
      border:1px solid var(--line);
      border-radius:16px;
    }
    table{
      width:100%;
      border-collapse:separate;
      border-spacing:0;
      min-width:980px;
    }
    th,td{
      padding:12px 11px;
      border-bottom:1px solid rgba(255,255,255,.07);
      text-align:left;
      vertical-align:middle;
      font-size:12px;
    }
    th{
      color:#9fb0c8;
      font-size:10px;
      text-transform:uppercase;
      letter-spacing:.11em;
      background:rgba(255,255,255,.035);
      position:sticky;
      top:0;
      z-index:1;
    }
    tr:last-child td{border-bottom:0}
    tbody tr{transition:.16s ease}
    tbody tr:hover{background:rgba(255,255,255,.035)}
    tbody tr.selected{background:rgba(59,130,246,.105)}
    .device-cell{display:flex;align-items:center;gap:10px;min-width:230px}
    .device-icon{
      width:36px;height:36px;border-radius:13px;
      display:grid;place-items:center;
      border:1px solid var(--line);
      background:rgba(255,255,255,.055);
      flex:0 0 auto;
    }
    .device-name strong{display:block;color:#fff;font-size:12px}
    .device-name span{display:block;color:#7f91aa;font-size:11px;margin-top:2px}
    .status-pill{
      display:inline-flex;align-items:center;gap:6px;
      border-radius:999px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      padding:5px 8px;
      white-space:nowrap;
      font-size:11px;
    }
    .status-pill::before{
      content:"";
      width:7px;height:7px;border-radius:99px;background:#8ea0bb;
    }
    .status-pill.ok{color:#bdf6d0;border-color:rgba(34,197,94,.24);background:rgba(34,197,94,.09)}
    .status-pill.ok::before{background:var(--green)}
    .status-pill.warn{color:#ffe3ac;border-color:rgba(245,158,11,.25);background:rgba(245,158,11,.10)}
    .status-pill.warn::before{background:var(--yellow)}
    .status-pill.danger{color:#ffc2c2;border-color:rgba(239,68,68,.27);background:rgba(239,68,68,.10)}
    .status-pill.danger::before{background:var(--red)}
    .status-pill.pending{color:#ead6ff;border-color:rgba(168,85,247,.25);background:rgba(168,85,247,.10)}
    .status-pill.pending::before{background:var(--purple)}
    .row-actions{display:flex;gap:7px;justify-content:flex-end}
    .mini-btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#dce8f8;
      min-height:30px;
      border-radius:10px;
      padding:0 9px;
      font-size:11px;
    }
    .mini-btn:hover{background:rgba(255,255,255,.085)}
    .mini-btn.danger{color:#ffd0d0;border-color:rgba(239,68,68,.25);background:rgba(239,68,68,.10)}

    .preview-card{
      display:flex;
      flex-direction:column;
      gap:14px;
    }
    .device-preview-top{
      display:flex;
      gap:12px;
      align-items:flex-start;
    }
    .big-device-icon{
      width:52px;height:52px;border-radius:18px;
      display:grid;place-items:center;
      background:linear-gradient(145deg,rgba(59,130,246,.19),rgba(197,160,33,.14));
      border:1px solid rgba(255,255,255,.12);
      font-size:22px;
      flex:0 0 auto;
    }
    .preview-title strong{font-size:15px;display:block}
    .preview-title span{font-size:12px;color:var(--muted);display:block;margin-top:4px;line-height:1.4}
    .kv{
      display:grid;
      grid-template-columns:126px minmax(0,1fr);
      gap:8px 10px;
      font-size:12px;
      padding:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:14px;
    }
    .kv span:nth-child(odd){color:#8ea0bb}
    .kv span:nth-child(even){color:#eaf2ff;min-width:0;overflow:hidden;text-overflow:ellipsis}
    .secret{
      font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;
      color:#f2dd8b!important;
    }
    .scope-list{
      display:flex;flex-wrap:wrap;gap:7px;
    }
    .scope-tag{
      border:1px solid rgba(59,130,246,.22);
      background:rgba(59,130,246,.10);
      color:#cfe3ff;
      border-radius:999px;
      padding:6px 8px;
      font-size:11px;
    }
    .risk-box{
      border:1px solid rgba(245,158,11,.25);
      background:rgba(245,158,11,.08);
      border-radius:15px;
      padding:12px;
      color:#ffe5b5;
      font-size:12px;
      line-height:1.45;
    }
    .approval-box{
      border:1px solid rgba(168,85,247,.25);
      background:rgba(168,85,247,.08);
      border-radius:15px;
      padding:12px;
      color:#ead8ff;
      font-size:12px;
      line-height:1.45;
    }

    .config-grid{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
    }
    .form-actions{
      display:flex;
      justify-content:space-between;
      gap:10px;
      flex-wrap:wrap;
      margin-top:14px;
      padding-top:14px;
      border-top:1px solid var(--line);
    }

    .simulation{
      border:1px solid var(--line);
      border-radius:16px;
      overflow:hidden;
      background:rgba(255,255,255,.035);
    }
    .sim-head{
      display:flex;
      justify-content:space-between;
      gap:10px;
      padding:12px;
      border-bottom:1px solid var(--line);
    }
    .sim-body{padding:12px;display:flex;flex-direction:column;gap:10px}
    .sim-step{
      display:grid;
      grid-template-columns:26px 1fr auto;
      gap:9px;
      align-items:start;
      font-size:12px;
      color:#cdd9eb;
    }
    .sim-step .n{
      width:24px;height:24px;border-radius:9px;
      display:grid;place-items:center;
      background:rgba(59,130,246,.13);
      border:1px solid rgba(59,130,246,.25);
      color:#cfe3ff;
      font-size:11px;
    }
    .sim-step p{margin:0;color:#8799b1;font-size:11px;line-height:1.35}
    .codebox{
      font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;
      border:1px solid var(--line);
      background:#07111f;
      border-radius:14px;
      padding:11px;
      color:#b5c7e1;
      font-size:11px;
      line-height:1.55;
      overflow:auto;
      white-space:pre-wrap;
    }

    .logs{
      display:flex;
      flex-direction:column;
      gap:10px;
    }
    .log-item{
      display:grid;
      grid-template-columns:88px 1fr auto;
      gap:10px;
      align-items:start;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:14px;
      padding:11px;
      font-size:12px;
    }
    .log-time{color:#8ea0bb;font-size:11px}
    .log-msg strong{display:block;color:#f4f8ff;font-size:12px}
    .log-msg span{display:block;color:#8799b1;font-size:11px;margin-top:3px;line-height:1.35}

    .state-panel{display:none}
    .state-panel.active{display:block}
    .empty-state,.error-state,.permission-state,.pending-state{
      border:1px dashed rgba(255,255,255,.16);
      border-radius:17px;
      padding:22px;
      text-align:center;
      background:rgba(255,255,255,.025);
    }
    .empty-state h3,.error-state h3,.permission-state h3,.pending-state h3{margin:8px 0 6px;font-size:15px}
    .empty-state p,.error-state p,.permission-state p,.pending-state p{margin:0 auto 14px;color:var(--muted);font-size:12px;line-height:1.45;max-width:520px}
    .state-icon{font-size:24px}

    .skeleton-wrap{display:none;gap:12px;flex-direction:column}
    .skeleton-wrap.active{display:flex}
    .skeleton-line,.skeleton-card{
      position:relative;
      overflow:hidden;
      background:rgba(255,255,255,.055);
      border-radius:14px;
    }
    .skeleton-line{height:44px}
    .skeleton-card{height:138px}
    .skeleton-line::after,.skeleton-card::after{
      content:"";
      position:absolute;
      inset:0;
      transform:translateX(-100%);
      background:linear-gradient(90deg,transparent,rgba(255,255,255,.11),transparent);
      animation:shimmer 1.3s infinite;
    }
    @keyframes shimmer{to{transform:translateX(100%)}}

    .drawer-backdrop,.modal-backdrop{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.55);
      backdrop-filter:blur(5px);
      z-index:80;
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
    }
    .drawer-backdrop.open,.modal-backdrop.open{opacity:1;pointer-events:auto}
    .drawer{
      position:fixed;
      top:0;right:0;bottom:0;
      width:560px;
      max-width:96vw;
      background:linear-gradient(180deg,#101d31,#081322);
      border-left:1px solid var(--line);
      box-shadow:-30px 0 90px rgba(0,0,0,.4);
      z-index:90;
      transform:translateX(105%);
      transition:.25s ease;
      display:flex;
      flex-direction:column;
    }
    .drawer.open{transform:translateX(0)}
    .drawer-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:14px;
    }
    .drawer-head strong{display:block;font-size:16px}
    .drawer-head span{display:block;margin-top:5px;color:var(--muted);font-size:12px;line-height:1.4}
    .drawer-body{padding:18px;overflow:auto;display:flex;flex-direction:column;gap:16px}
    .drawer-foot{
      margin-top:auto;
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:10px;
      background:rgba(7,17,31,.78);
    }

    .modal{
      position:fixed;
      left:50%;top:50%;
      transform:translate(-50%,-46%) scale(.98);
      width:520px;
      max-width:94vw;
      background:linear-gradient(180deg,#12223a,#091526);
      border:1px solid var(--line);
      border-radius:22px;
      box-shadow:0 30px 110px rgba(0,0,0,.55);
      z-index:95;
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
      overflow:hidden;
    }
    .modal.open{
      opacity:1;
      pointer-events:auto;
      transform:translate(-50%,-50%) scale(1);
    }
    .modal-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:10px;
    }
    .modal-head strong{display:block;font-size:16px}
    .modal-head span{display:block;margin-top:5px;color:var(--muted);font-size:12px;line-height:1.4}
    .modal-body{padding:18px}
    .modal-foot{
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:flex-end;
      gap:10px;
    }
    .confirm-input{
      margin-top:12px;
      border:1px solid rgba(239,68,68,.28);
      background:rgba(239,68,68,.08);
      border-radius:14px;
      padding:12px;
    }

    .ia-panel{
      border:1px solid rgba(168,85,247,.25);
      background:
        radial-gradient(circle at 10% 0%,rgba(168,85,247,.16),transparent 36%),
        rgba(168,85,247,.06);
      border-radius:18px;
      padding:14px;
    }
    .ia-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}
    .ia-head strong{font-size:13px}
    .ia-panel p{margin:0;color:#ccb8e8;font-size:12px;line-height:1.45}
    .ia-actions{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}

    .toast-area{
      position:fixed;
      right:18px;
      bottom:18px;
      z-index:120;
      display:flex;
      flex-direction:column;
      gap:10px;
    }
    .toast{
      min-width:280px;
      max-width:360px;
      border:1px solid var(--line);
      background:rgba(14,27,46,.94);
      backdrop-filter:blur(14px);
      border-radius:15px;
      padding:12px;
      box-shadow:0 16px 50px rgba(0,0,0,.36);
      animation:pop .2s ease;
    }
    .toast strong{display:block;font-size:12px}
    .toast span{display:block;margin-top:4px;color:var(--muted);font-size:11px;line-height:1.35}
    @keyframes pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

    .bottom-sheet{
      display:none;
      position:fixed;
      left:0;right:0;bottom:0;
      background:#101d31;
      border-top:1px solid var(--line);
      border-radius:22px 22px 0 0;
      z-index:110;
      box-shadow:0 -24px 70px rgba(0,0,0,.45);
      padding:14px;
      transform:translateY(105%);
      transition:.24s ease;
    }
    .bottom-sheet.open{transform:translateY(0)}
    .sheet-handle{
      width:44px;height:4px;border-radius:99px;background:rgba(255,255,255,.18);
      margin:0 auto 12px;
    }

    .hidden{display:none!important}
    .only-mobile{display:none}
    .muted{color:var(--muted)}
    .nowrap{white-space:nowrap}
    .mt10{margin-top:10px}
    .mt14{margin-top:14px}

    @media (max-width:1180px){
      .workspace{grid-template-columns:1fr}
      .right-stack{display:grid;grid-template-columns:1fr 1fr}
      .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .filter-row{grid-template-columns:1fr 1fr}
      .filter-row .ghost-btn{min-height:40px}
    }

    @media (max-width:860px){
      :root{--topbar:66px}
      .app{display:block}
      .sidebar{
        transform:translateX(-105%);
        transition:.25s ease;
        box-shadow:30px 0 90px rgba(0,0,0,.45);
      }
      .sidebar.open{transform:translateX(0)}
      .main{grid-column:auto}
      .mobile-menu{display:inline-flex}
      .topbar{padding:10px 12px}
      .top-actions .pill-btn,.top-actions .timer,.user-meta{display:none}
      .content{padding:18px 12px 94px}
      .header{grid-template-columns:1fr}
      .header-actions{justify-content:flex-start}
      .status-grid{grid-template-columns:1fr 1fr}
      .right-stack{display:flex}
      .config-grid{grid-template-columns:1fr}
      .filter-row{grid-template-columns:1fr}
      .drawer{width:100vw}
      .log-item{grid-template-columns:1fr}
      .bottom-sheet{display:block}
      .only-mobile{display:initial}
      .admin-tabs{border-radius:15px}
      h1{font-size:23px}
    }

    @media (max-width:520px){
      .status-grid{grid-template-columns:1fr}
      .badges{gap:6px}
      .badge{font-size:10px}
      .header-actions .ghost-btn,.header-actions .primary-btn,.header-actions .danger-btn{width:100%;justify-content:center}
      .kv{grid-template-columns:1fr}
      .modal-foot,.drawer-foot{flex-direction:column}
      .modal-foot button,.drawer-foot button{width:100%}
      .toast-area{left:12px;right:12px}
      .toast{min-width:0;max-width:none}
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

      <div class="nav">
        <div class="nav-section-title">Operação</div>
        <a href="#"><span>Central de Comando</span><span class="dot"></span></a>
        <a href="#"><span>Pessoas</span><span class="dot"></span></a>
        <a href="#"><span>Processos</span><span class="dot"></span></a>
        <a href="#"><span>Documentos</span><span class="dot"></span></a>
        <a href="#"><span>Contratos</span><span class="dot"></span></a>
        <a href="#"><span>CRM</span><span class="dot"></span></a>
        <a href="#"><span>Financeiro</span><span class="dot"></span></a>
        <a href="#"><span>Comunicações</span><span class="dot"></span></a>
        <a href="#"><span>Automações</span><span class="dot"></span></a>
        <a href="#"><span>Relatórios</span><span class="dot"></span></a>

        <div class="nav-section-title">Governança</div>
        <a class="active" href="#"><span>Administração</span><span class="dot"></span></a>
        <a href="#"><span>Portal do Cliente</span><span class="dot"></span></a>
        <a href="#"><span>IA Jurídica Assistiva</span><span class="dot"></span></a>
      </div>

      <div class="sidebar-footer">
        <div class="mini-title">Modo administrador</div>
        <p>Ações críticas exigem confirmação humana, vínculo com responsável e trilha de auditoria.</p>
        <div class="ai-chip">
          <span>IA contextual auditável</span>
          <strong>ativa</strong>
        </div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="icon-btn mobile-menu" id="menuBtn" aria-label="Abrir menu">☰</button>
        <div class="search">
          <span>⌕</span>
          <input id="globalSearch" placeholder="Buscar dispositivo, usuário, perfil, IP, certificado ou log..." />
        </div>
        <div class="top-actions">
          <button class="primary-btn" id="newTopBtn">+ Novo</button>
          <button class="pill-btn timer" id="timerBtn">⏱ 00:42:18</button>
          <button class="icon-btn" id="notifBtn" title="Notificações">🔔<i class="notif-dot"></i></button>
          <button class="pill-btn" id="automationBtn">Fila: 7</button>
          <button class="pill-btn" id="integrationBtn">Integrações OK</button>
          <button class="icon-btn" id="aiTopBtn" title="IA contextual">✦</button>
          <div class="user">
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
          <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Dispositivos conectados</strong>
        </div>

        <div class="header">
          <div>
            <h1>Dispositivos conectados</h1>
            <p class="subtitle">
              Governança dos aparelhos, sessões, certificados locais e acessos técnicos vinculados ao escritório, com revogação controlada, teste de confiança, dry-run de impacto e auditoria preservada.
            </p>
            <div class="badges">
              <span class="badge green">● 14 dispositivos ativos</span>
              <span class="badge yellow">● 3 exigem revisão</span>
              <span class="badge purple">● 2 aguardando aprovação</span>
              <span class="badge blue">● Política: confiança adaptativa</span>
              <span class="badge">Retenção de logs: 540 dias</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="ghost-btn" id="exportAuditBtn">Exportar auditoria</button>
            <button class="ghost-btn" id="viewLogsBtn">Ver logs</button>
            <button class="ghost-btn" id="dryRunBtn">Simular impacto</button>
            <button class="primary-btn" id="addDeviceBtn">Adicionar dispositivo</button>
          </div>
        </div>

        <nav class="admin-tabs" aria-label="Navegação administrativa">
          <button data-admin-tab="devices" class="active">Dispositivos</button>
          <button data-admin-tab="policies">Políticas de confiança</button>
          <button data-admin-tab="certificates">Certificados e segredos</button>
          <button data-admin-tab="audit">Logs e auditoria</button>
          <button data-admin-tab="approvals">Aprovações pendentes</button>
          <button data-admin-tab="permission">Permissões</button>
        </nav>

        <div class="workspace">
          <div class="left-stack">
            <section class="panel soft-shadow">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Status geral</strong>
                  <span>Resumo operacional dos dispositivos autorizados, riscos e testes recentes.</span>
                </div>
                <button class="ghost-btn" id="refreshStatusBtn">Atualizar status</button>
              </div>
              <div class="panel-body">
                <div class="status-grid">
                  <div class="metric">
                    <div class="label"><span>Ativos confiáveis</span><span>+2 hoje</span></div>
                    <div class="value">14</div>
                    <div class="hint">Aparelhos com sessão válida, MFA recente e escopo coerente.</div>
                    <div class="spark green"><i style="width:82%"></i></div>
                  </div>
                  <div class="metric">
                    <div class="label"><span>Risco médio/alto</span><span>revisar</span></div>
                    <div class="value">3</div>
                    <div class="hint">Inclui IP incomum, certificado expirando ou privilégio elevado.</div>
                    <div class="spark yellow"><i style="width:38%"></i></div>
                  </div>
                  <div class="metric">
                    <div class="label"><span>Sessões bloqueadas</span><span>24h</span></div>
                    <div class="value">2</div>
                    <div class="hint">Bloqueio preventivo por tentativa de acesso fora da política.</div>
                    <div class="spark red"><i style="width:24%"></i></div>
                  </div>
                  <div class="metric">
                    <div class="label"><span>Custo estimado</span><span>mensal</span></div>
                    <div class="value">R$ 418</div>
                    <div class="hint">Limite demonstrativo para MDM, logs e retenção estendida.</div>
                    <div class="spark"><i style="width:62%"></i></div>
                  </div>
                </div>
              </div>
            </section>

            <section class="panel state-panel active" id="devicesPanel">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Matriz de dispositivos conectados</strong>
                  <span>Selecione um item para ver fonte, vínculo, permissões, segredo mascarado e trilha de auditoria.</span>
                </div>
                <div class="row-actions">
                  <button class="ghost-btn" id="batchBtn">Ação em lote</button>
                  <button class="ghost-btn" id="emptyBtn">Estado vazio</button>
                  <button class="ghost-btn" id="loadingBtn">Carregando</button>
                </div>
              </div>
              <div class="panel-body">
                <div class="filter-row">
                  <div class="field">
                    <label>Filtro rápido</label>
                    <input id="deviceSearch" placeholder="Digite notebook, celular, usuário, escopo, IP..." />
                  </div>
                  <div class="field">
                    <label>Status</label>
                    <select id="statusFilter">
                      <option value="todos">Todos</option>
                      <option value="ok">Confiável</option>
                      <option value="warn">Revisar</option>
                      <option value="pending">Pendente</option>
                      <option value="danger">Bloqueado</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Perfil</label>
                    <select id="profileFilter">
                      <option value="todos">Todos</option>
                      <option value="admin">Administrador</option>
                      <option value="socio">Sócio</option>
                      <option value="operacao">Operação</option>
                      <option value="externo">Externo</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Escopo</label>
                    <select id="scopeFilter">
                      <option value="todos">Todos</option>
                      <option value="processos">Processos</option>
                      <option value="documentos">Documentos</option>
                      <option value="financeiro">Financeiro</option>
                      <option value="administração">Administração</option>
                    </select>
                  </div>
                  <button class="ghost-btn" id="clearFilterBtn" style="align-self:end">Limpar</button>
                </div>

                <div class="skeleton-wrap" id="skeletonState">
                  <div class="skeleton-line"></div>
                  <div class="skeleton-line"></div>
                  <div class="skeleton-line"></div>
                  <div class="skeleton-card"></div>
                </div>

                <div class="table-wrap" id="tableState">
                  <table>
                    <thead>
                      <tr>
                        <th><input type="checkbox" id="selectAll" /></th>
                        <th>Dispositivo</th>
                        <th>Usuário / vínculo</th>
                        <th>Status</th>
                        <th>Permissão</th>
                        <th>Último teste</th>
                        <th>Risco</th>
                        <th>Custo / limite</th>
                        <th style="text-align:right">Ações</th>
                      </tr>
                    </thead>
                    <tbody id="deviceTable">
                      <tr class="selected" data-status="ok" data-profile="admin" data-scope="administração documentos" data-name="macbook pro administração maria demo oliveira">
                        <td><input type="checkbox" class="row-check" /></td>
                        <td>
                          <div class="device-cell">
                            <div class="device-icon">💻</div>
                            <div class="device-name">
                              <strong>MacBook Pro 14 — Administração</strong>
                              <span>MDM: LEG-ADM-042 · IP 203.0.113.42</span>
                            </div>
                          </div>
                        </td>
                        <td>Maria Demo Oliveira<br><span class="muted">Sócia gestora · MFA forte</span></td>
                        <td><span class="status-pill ok">Confiável</span></td>
                        <td>Administrador restrito</td>
                        <td>22/06/2026 14:38</td>
                        <td>Baixo</td>
                        <td>R$ 32/mês · 5GB logs</td>
                        <td>
                          <div class="row-actions">
                            <button class="mini-btn" data-action="preview">Detalhar</button>
                            <button class="mini-btn" data-action="test">Testar</button>
                            <button class="mini-btn danger" data-action="revoke">Revogar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="warn" data-profile="socio" data-scope="documentos processos" data-name="iphone joao exemplo santos revisão certificado expirando">
                        <td><input type="checkbox" class="row-check" /></td>
                        <td>
                          <div class="device-cell">
                            <div class="device-icon">📱</div>
                            <div class="device-name">
                              <strong>iPhone 15 — Sessão mobile</strong>
                              <span>Push legalos-app · IP 198.51.100.19</span>
                            </div>
                          </div>
                        </td>
                        <td>João Exemplo Santos<br><span class="muted">Sócio · acesso externo</span></td>
                        <td><span class="status-pill warn">Revisar</span></td>
                        <td>Documentos + Processos</td>
                        <td>21/06/2026 18:12</td>
                        <td>Médio</td>
                        <td>R$ 18/mês · 2GB logs</td>
                        <td>
                          <div class="row-actions">
                            <button class="mini-btn" data-action="preview">Detalhar</button>
                            <button class="mini-btn" data-action="test">Testar</button>
                            <button class="mini-btn danger" data-action="revoke">Revogar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="pending" data-profile="externo" data-scope="documentos" data-name="notebook auditor externo grupo horizonte pendente aprovação">
                        <td><input type="checkbox" class="row-check" /></td>
                        <td>
                          <div class="device-cell">
                            <div class="device-icon">🖥️</div>
                            <div class="device-name">
                              <strong>Notebook Auditor — Grupo Horizonte</strong>
                              <span>Convite externo · IP pendente</span>
                            </div>
                          </div>
                        </td>
                        <td>auditoria.horizonte@test<br><span class="muted">Convidado externo · prazo 7 dias</span></td>
                        <td><span class="status-pill pending">Aguardando aprovação</span></td>
                        <td>Somente leitura</td>
                        <td>Ainda não testado</td>
                        <td>Controlado</td>
                        <td>Limite 500MB</td>
                        <td>
                          <div class="row-actions">
                            <button class="mini-btn" data-action="preview">Detalhar</button>
                            <button class="mini-btn" data-action="approve">Aprovar</button>
                            <button class="mini-btn danger" data-action="revoke">Negar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="danger" data-profile="operacao" data-scope="financeiro documentos" data-name="windows cobrança atlas bloqueado ip incomum">
                        <td><input type="checkbox" class="row-check" /></td>
                        <td>
                          <div class="device-cell">
                            <div class="device-icon">💼</div>
                            <div class="device-name">
                              <strong>Windows Cobrança — Mesa 03</strong>
                              <span>Agente desktop · IP 192.0.2.88</span>
                            </div>
                          </div>
                        </td>
                        <td>operacao.cobranca@test<br><span class="muted">Equipe financeira</span></td>
                        <td><span class="status-pill danger">Bloqueado</span></td>
                        <td>Financeiro limitado</td>
                        <td>20/06/2026 09:03</td>
                        <td>Alto</td>
                        <td>R$ 24/mês · 3GB logs</td>
                        <td>
                          <div class="row-actions">
                            <button class="mini-btn" data-action="preview">Detalhar</button>
                            <button class="mini-btn" data-action="test">Testar</button>
                            <button class="mini-btn danger" data-action="revoke">Revogar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="ok" data-profile="operacao" data-scope="processos documentos" data-name="tablet diligencias publicacao ficticia">
                        <td><input type="checkbox" class="row-check" /></td>
                        <td>
                          <div class="device-cell">
                            <div class="device-icon">📟</div>
                            <div class="device-name">
                              <strong>Tablet Diligências — Publicações</strong>
                              <span>Kiosk mode · IP 203.0.113.77</span>
                            </div>
                          </div>
                        </td>
                        <td>publicacoes.demo@test<br><span class="muted">Operação processual</span></td>
                        <td><span class="status-pill ok">Confiável</span></td>
                        <td>Processos + agenda</td>
                        <td>22/06/2026 11:54</td>
                        <td>Baixo</td>
                        <td>R$ 12/mês · 1GB logs</td>
                        <td>
                          <div class="row-actions">
                            <button class="mini-btn" data-action="preview">Detalhar</button>
                            <button class="mini-btn" data-action="test">Testar</button>
                            <button class="mini-btn danger" data-action="revoke">Revogar</button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div class="empty-state hidden" id="emptyState">
                  <div class="state-icon">◌</div>
                  <h3>Nenhum dispositivo conectado</h3>
                  <p>Este estado aparece quando a política está pronta, mas nenhum aparelho foi autorizado para o escritório ou unidade selecionada.</p>
                  <button class="primary-btn" id="emptyAddBtn">Adicionar primeiro dispositivo</button>
                </div>

                <div class="empty-state hidden" id="noResultState">
                  <div class="state-icon">⌕</div>
                  <h3>Filtro sem resultado</h3>
                  <p>Nenhum dispositivo corresponde aos filtros aplicados. Ajuste status, escopo ou termo de busca para voltar à matriz.</p>
                  <button class="ghost-btn" id="noResultClearBtn">Limpar filtros</button>
                </div>
              </div>
            </section>

            <section class="panel state-panel" id="policiesPanel">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Política de confiança e retenção</strong>
                  <span>Configuração administrativa com teste, simulação e confirmação antes de salvar.</span>
                </div>
                <span class="badge yellow">Alterações exigem aprovação</span>
              </div>
              <div class="panel-body">
                <div class="config-grid">
                  <div class="field">
                    <label>Política base</label>
                    <select id="policyMode">
                      <option>Confiança adaptativa por risco</option>
                      <option>Bloqueio estrito por IP e país</option>
                      <option>Somente MFA + aparelho gerenciado</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Responsável técnico</label>
                    <select>
                      <option>Maria Demo Oliveira</option>
                      <option>João Exemplo Santos</option>
                      <option>DPO Demo Compliance</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Retenção de logs</label>
                    <select>
                      <option>540 dias</option>
                      <option>365 dias</option>
                      <option>730 dias</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Limite por dispositivo</label>
                    <select>
                      <option>5GB de logs/mês</option>
                      <option>2GB de logs/mês</option>
                      <option>10GB de logs/mês</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Escopos sensíveis</label>
                    <input value="Administração, Financeiro, Certificados, Auditoria" />
                  </div>
                  <div class="field">
                    <label>Segredo/certificado local</label>
                    <input class="secret" value="legos_sec_••••••••_K9X2 · vence em 12 dias" />
                  </div>
                </div>

                <div class="simulation mt14">
                  <div class="sim-head">
                    <div>
                      <strong>Dry-run de alteração</strong><br>
                      <span class="muted" style="font-size:11px">A simulação não altera permissões reais.</span>
                    </div>
                    <span class="status-pill pending" id="dryRunStatus">Não executado</span>
                  </div>
                  <div class="sim-body" id="dryRunOutput">
                    <div class="sim-step">
                      <div class="n">1</div>
                      <div><strong>Impacto previsto</strong><p>Clique em “Testar política” para validar sessões, certificados e usuários afetados.</p></div>
                      <span class="badge">pendente</span>
                    </div>
                  </div>
                </div>

                <div class="form-actions">
                  <button class="ghost-btn" id="testPolicyBtn">Testar política</button>
                  <div style="display:flex;gap:10px;flex-wrap:wrap">
                    <button class="ghost-btn" id="policyLogsBtn">Ver logs da política</button>
                    <button class="primary-btn" id="savePolicyBtn">Salvar configuração</button>
                  </div>
                </div>
              </div>
            </section>

            <section class="panel state-panel" id="certificatesPanel">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Certificados, segredos e chaves locais</strong>
                  <span>Itens mascarados com validade, escopo, responsável e bloqueio para ação crítica.</span>
                </div>
                <button class="primary-btn" id="addSecretBtn">Adicionar segredo</button>
              </div>
              <div class="panel-body">
                <div class="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Segredo</th>
                        <th>Escopo</th>
                        <th>Responsável</th>
                        <th>Status</th>
                        <th>Validade</th>
                        <th>Último uso</th>
                        <th style="text-align:right">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td class="secret">mdm_cert_••••••••_ADM42</td>
                        <td>Administração + logs</td>
                        <td>Maria Demo Oliveira</td>
                        <td><span class="status-pill ok">Válido</span></td>
                        <td>12/07/2026</td>
                        <td>22/06/2026 14:41</td>
                        <td><div class="row-actions"><button class="mini-btn" data-open-drawer="Certificado MDM">Detalhar</button><button class="mini-btn danger" data-action="revoke">Revogar</button></div></td>
                      </tr>
                      <tr>
                        <td class="secret">push_key_••••••••_MOB19</td>
                        <td>Mobile + notificações</td>
                        <td>João Exemplo Santos</td>
                        <td><span class="status-pill warn">Expira em 12 dias</span></td>
                        <td>04/07/2026</td>
                        <td>21/06/2026 18:12</td>
                        <td><div class="row-actions"><button class="mini-btn" data-open-drawer="Chave Push Mobile">Detalhar</button><button class="mini-btn danger" data-action="revoke">Revogar</button></div></td>
                      </tr>
                      <tr>
                        <td class="secret">audit_token_••••••••_EXT07</td>
                        <td>Auditoria externa</td>
                        <td>DPO Demo Compliance</td>
                        <td><span class="status-pill pending">Pendente</span></td>
                        <td>29/06/2026</td>
                        <td>Nunca usado</td>
                        <td><div class="row-actions"><button class="mini-btn" data-open-drawer="Token Auditoria Externa">Detalhar</button><button class="mini-btn danger" data-action="revoke">Revogar</button></div></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section class="panel state-panel" id="auditPanel">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Logs e auditoria</strong>
                  <span>Trilha demonstrativa de ações administrativas, testes, bloqueios e aprovações.</span>
                </div>
                <button class="ghost-btn" id="exportLogsBtn">Exportar CSV auditável</button>
              </div>
              <div class="panel-body">
                <div class="logs" id="mainLogs">
                  <div class="log-item">
                    <div class="log-time">22/06 14:41</div>
                    <div class="log-msg"><strong>Teste de confiança executado</strong><span>Fonte: dispositivo LEG-ADM-042 · Resultado: aprovado · Hash demo 8f3a.</span></div>
                    <span class="badge green">ok</span>
                  </div>
                  <div class="log-item">
                    <div class="log-time">22/06 13:18</div>
                    <div class="log-msg"><strong>Aprovação externa solicitada</strong><span>Notebook Auditor — Grupo Horizonte S.A. · Escopo: documentos somente leitura.</span></div>
                    <span class="badge purple">aprovação</span>
                  </div>
                  <div class="log-item">
                    <div class="log-time">21/06 18:12</div>
                    <div class="log-msg"><strong>Certificado mobile próximo do vencimento</strong><span>push_key_••••••••_MOB19 · responsável: João Exemplo Santos.</span></div>
                    <span class="badge yellow">atenção</span>
                  </div>
                  <div class="log-item">
                    <div class="log-time">20/06 09:03</div>
                    <div class="log-msg"><strong>Bloqueio preventivo aplicado</strong><span>Windows Cobrança — Mesa 03 · Motivo: IP incomum e tentativa fora da janela permitida.</span></div>
                    <span class="badge red">bloqueio</span>
                  </div>
                </div>
              </div>
            </section>

            <section class="panel state-panel" id="approvalsPanel">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Aguardando aprovação</strong>
                  <span>Acessos que ainda não entraram em produção e dependem de validação humana.</span>
                </div>
                <span class="badge purple">2 pendentes</span>
              </div>
              <div class="panel-body">
                <div class="pending-state">
                  <div class="state-icon">⧖</div>
                  <h3>Integração pendente de validação</h3>
                  <p>O notebook externo vinculado ao Grupo Horizonte S.A. precisa de aprovação do responsável técnico antes de acessar documentos demonstrativos.</p>
                  <button class="primary-btn" id="approvePendingBtn">Abrir aprovação</button>
                </div>
                <div class="approval-box mt14">
                  <strong>Checklist antes de aprovar</strong><br>
                  Escopo somente leitura, expiração automática em 7 dias, sem exportação em lote e log completo por sessão.
                </div>
              </div>
            </section>

            <section class="panel state-panel" id="permissionPanel">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Estado sem permissão</strong>
                  <span>Exemplo visual para usuários sem autorização administrativa.</span>
                </div>
              </div>
              <div class="panel-body">
                <div class="permission-state">
                  <div class="state-icon">⛔</div>
                  <h3>Acesso administrativo bloqueado</h3>
                  <p>Este usuário pode visualizar o resumo, mas não pode revogar dispositivos, revelar metadados de segredo ou alterar política de confiança.</p>
                  <button class="ghost-btn" id="requestAccessBtn">Solicitar permissão ao administrador</button>
                </div>
              </div>
            </section>
          </div>

          <aside class="right-stack">
            <section class="panel">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Preview operacional</strong>
                  <span>Detalhe do dispositivo selecionado.</span>
                </div>
                <button class="icon-btn" id="openPreviewDrawerBtn" title="Abrir detalhe">↗</button>
              </div>
              <div class="panel-body preview-card" id="preview">
                <div class="device-preview-top">
                  <div class="big-device-icon">💻</div>
                  <div class="preview-title">
                    <strong>MacBook Pro 14 — Administração</strong>
                    <span>Vinculado a Maria Demo Oliveira, com perfil de administrador restrito e MDM ativo.</span>
                  </div>
                </div>

                <div class="kv">
                  <span>Fonte</span><span>Agente MDM LegalOS Demo</span>
                  <span>Vínculo</span><span>Usuário interno · Sócia gestora</span>
                  <span>Status</span><span><span class="status-pill ok">Confiável</span></span>
                  <span>Permissão</span><span>Administrador restrito</span>
                  <span>Certificado</span><span class="secret">mdm_cert_••••••••_ADM42</span>
                  <span>Última auditoria</span><span>22/06/2026 14:41 · hash 8f3a-demo</span>
                </div>

                <div>
                  <div class="muted" style="font-size:11px;margin-bottom:8px">Escopos autorizados</div>
                  <div class="scope-list">
                    <span class="scope-tag">Administração</span>
                    <span class="scope-tag">Documentos</span>
                    <span class="scope-tag">Auditoria</span>
                    <span class="scope-tag">IA assistiva</span>
                  </div>
                </div>

                <div class="risk-box">
                  <strong>Leitura de risco:</strong> MFA recente, IP recorrente e certificado válido. Recomendação: manter monitoramento padrão e renovar certificado antes de 12/07/2026.
                </div>

                <div class="row-actions">
                  <button class="ghost-btn" id="previewTestBtn">Testar agora</button>
                  <button class="danger-btn" id="previewRevokeBtn">Revogar</button>
                </div>
              </div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Teste e simulação</strong>
                  <span>Validação visual sem depender de backend real.</span>
                </div>
              </div>
              <div class="panel-body">
                <div class="simulation">
                  <div class="sim-head">
                    <div>
                      <strong>Teste de confiança</strong><br>
                      <span class="muted" style="font-size:11px">MFA, IP, certificado, escopo e retenção.</span>
                    </div>
                    <span class="status-pill warn" id="testStatus">Pronto</span>
                  </div>
                  <div class="sim-body" id="testOutput">
                    <div class="sim-step">
                      <div class="n">1</div>
                      <div><strong>Aguardando execução</strong><p>O teste exibirá fonte, status, vínculo e auditoria do dispositivo selecionado.</p></div>
                      <span class="badge">idle</span>
                    </div>
                  </div>
                </div>
                <div class="row-actions mt14">
                  <button class="ghost-btn" id="runTestBtn">Executar teste</button>
                  <button class="ghost-btn" id="simulateFailureBtn">Simular erro recuperável</button>
                </div>
              </div>
            </section>

            <section class="ia-panel">
              <div class="ia-head">
                <strong>IA contextual auditável</strong>
                <span class="badge purple">rascunho</span>
              </div>
              <p id="iaText">
                A IA sugere revisar o iPhone 15 antes do vencimento da chave push e manter o bloqueio do Windows Cobrança até validação do responsável financeiro.
              </p>
              <div class="ia-actions">
                <button class="ghost-btn" id="iaExplainBtn">Ver fundamento</button>
                <button class="ghost-btn" id="iaCreateRuleBtn">Criar regra sugerida</button>
              </div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <div class="panel-title">
                  <strong>Trilha recente</strong>
                  <span>Eventos sensíveis do contexto selecionado.</span>
                </div>
              </div>
              <div class="panel-body">
                <div class="logs" id="sideLogs">
                  <div class="log-item">
                    <div class="log-time">14:41</div>
                    <div class="log-msg"><strong>MDM validado</strong><span>Fonte preservada no log de auditoria.</span></div>
                    <span class="badge green">ok</span>
                  </div>
                  <div class="log-item">
                    <div class="log-time">14:38</div>
                    <div class="log-msg"><strong>MFA confirmado</strong><span>Usuário: Maria Demo Oliveira · método: app autenticador.</span></div>
                    <span class="badge blue">mfa</span>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer">
    <div class="drawer-head">
      <div>
        <strong id="drawerTitle">Adicionar dispositivo conectado</strong>
        <span id="drawerSubtitle">Wizard administrativo com responsável, escopo, permissões e auditoria.</span>
      </div>
      <button class="icon-btn" id="closeDrawerBtn">×</button>
    </div>
    <div class="drawer-body" id="drawerBody">
      <div class="config-grid">
        <div class="field">
          <label>Nome do dispositivo</label>
          <input value="Notebook Due Diligence — Atlas" />
        </div>
        <div class="field">
          <label>Tipo</label>
          <select>
            <option>Notebook gerenciado</option>
            <option>Celular</option>
            <option>Tablet</option>
            <option>Convidado externo</option>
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
          <label>Perfil</label>
          <select>
            <option>Operação com documentos</option>
            <option>Administrador restrito</option>
            <option>Somente leitura externo</option>
          </select>
        </div>
        <div class="field">
          <label>Escopo</label>
          <input value="Documentos, Contratos, Auditoria" />
        </div>
        <div class="field">
          <label>Limite</label>
          <input value="2GB logs/mês · expiração em 30 dias" />
        </div>
      </div>
      <div class="field">
        <label>Justificativa administrativa</label>
        <textarea>Dispositivo demonstrativo para análise de documentos da Atlas Equipamentos Ltda., com acesso temporário e trilha integral de auditoria.</textarea>
      </div>
      <div class="simulation">
        <div class="sim-head">
          <div>
            <strong>Pré-checagem do vínculo</strong><br>
            <span class="muted" style="font-size:11px">Nada será ativado antes da confirmação.</span>
          </div>
          <span class="status-pill pending">dry-run</span>
        </div>
        <div class="sim-body">
          <div class="sim-step">
            <div class="n">1</div>
            <div><strong>Fonte do dado</strong><p>Cadastro manual por administrador autenticado.</p></div>
            <span class="badge blue">fonte</span>
          </div>
          <div class="sim-step">
            <div class="n">2</div>
            <div><strong>Permissão</strong><p>Escopo não inclui Financeiro, Certificados ou revogação de usuários.</p></div>
            <span class="badge green">baixo risco</span>
          </div>
          <div class="sim-step">
            <div class="n">3</div>
            <div><strong>Auditoria</strong><p>Log será retido por 540 dias com hash demonstrativo.</p></div>
            <span class="badge">retido</span>
          </div>
        </div>
      </div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" id="drawerDryRunBtn">Executar dry-run</button>
      <button class="primary-btn" id="drawerSaveBtn">Solicitar aprovação</button>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop"></div>
  <section class="modal" id="confirmModal" role="dialog" aria-modal="true">
    <div class="modal-head">
      <div>
        <strong id="modalTitle">Confirmar ação crítica</strong>
        <span id="modalSubtitle">Esta ação será registrada na auditoria administrativa.</span>
      </div>
      <button class="icon-btn" id="closeModalBtn">×</button>
    </div>
    <div class="modal-body">
      <div class="risk-box" id="modalRisk">
        Revogar um dispositivo encerra sessões, bloqueia certificados locais e preserva logs para auditoria.
      </div>
      <div class="confirm-input">
        <div class="field">
          <label>Digite REVOGAR para confirmar</label>
          <input id="confirmText" placeholder="REVOGAR" />
        </div>
      </div>
      <div class="kv mt14">
        <span>Fonte</span><span id="modalSource">Tabela de dispositivos</span>
        <span>Responsável</span><span>Josimar Demo · Sócio administrador</span>
        <span>Status após ação</span><span>Revogação pendente de aprovação</span>
        <span>Auditoria</span><span>Registro demonstrativo com data, IP e hash</span>
      </div>
    </div>
    <div class="modal-foot">
      <button class="ghost-btn" id="cancelCriticalBtn">Cancelar</button>
      <button class="danger-btn" id="confirmCriticalBtn">Confirmar ação crítica</button>
    </div>
  </section>

  <section class="modal" id="infoModal" role="dialog" aria-modal="true">
    <div class="modal-head">
      <div>
        <strong id="infoTitle">Logs exportados</strong>
        <span id="infoSubtitle">Resultado visual da ação solicitada.</span>
      </div>
      <button class="icon-btn" id="closeInfoModalBtn">×</button>
    </div>
    <div class="modal-body" id="infoBody">
      <div class="codebox">audit_export_demo_2026-06-22.csv
fonte=LegalOS Administração
escopo=dispositivos conectados
linhas=184
hash=demo-92fa-7c10</div>
    </div>
    <div class="modal-foot">
      <button class="primary-btn" id="okInfoBtn">Entendi</button>
    </div>
  </section>

  <div class="bottom-sheet" id="mobileSheet">
    <div class="sheet-handle"></div>
    <div class="row-actions" style="justify-content:space-between">
      <button class="ghost-btn" id="mobileAddBtn">Adicionar</button>
      <button class="ghost-btn" id="mobileTestBtn">Testar</button>
      <button class="ghost-btn" id="mobileLogsBtn">Logs</button>
      <button class="danger-btn" id="mobileRevokeBtn">Revogar</button>
    </div>
  </div>

  <div class="toast-area" id="toastArea"></div>

  <script>
    const $ = (selector, root=document) => root.querySelector(selector);
    const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));

    const sidebar = $("#sidebar");
    const drawer = $("#drawer");
    const drawerBackdrop = $("#drawerBackdrop");
    const modalBackdrop = $("#modalBackdrop");
    const confirmModal = $("#confirmModal");
    const infoModal = $("#infoModal");
    const mobileSheet = $("#mobileSheet");

    function toast(title, text){
      const area = $("#toastArea");
      const el = document.createElement("div");
      el.className = "toast";
      el.innerHTML = `<strong>${title}</strong><span>${text}</span>`;
      area.appendChild(el);
      setTimeout(()=> el.remove(), 3900);
    }

    function openDrawer(title="Adicionar dispositivo conectado", subtitle="Wizard administrativo com responsável, escopo, permissões e auditoria."){
      $("#drawerTitle").textContent = title;
      $("#drawerSubtitle").textContent = subtitle;
      drawer.classList.add("open");
      drawerBackdrop.classList.add("open");
    }
    function closeDrawer(){
      drawer.classList.remove("open");
      drawerBackdrop.classList.remove("open");
    }
    function openConfirm(title, source, confirmWord="REVOGAR"){
      $("#modalTitle").textContent = title;
      $("#modalSource").textContent = source;
      $("#confirmText").value = "";
      $("#confirmText").placeholder = confirmWord;
      $("#confirmText").dataset.word = confirmWord;
      confirmModal.classList.add("open");
      modalBackdrop.classList.add("open");
      setTimeout(()=>$("#confirmText").focus(), 80);
    }
    function closeConfirm(){
      confirmModal.classList.remove("open");
      modalBackdrop.classList.remove("open");
    }
    function openInfo(title, subtitle, bodyHtml){
      $("#infoTitle").textContent = title;
      $("#infoSubtitle").textContent = subtitle;
      $("#infoBody").innerHTML = bodyHtml;
      infoModal.classList.add("open");
      modalBackdrop.classList.add("open");
    }
    function closeInfo(){
      infoModal.classList.remove("open");
      modalBackdrop.classList.remove("open");
    }

    $("#menuBtn").addEventListener("click", ()=> sidebar.classList.toggle("open"));
    drawerBackdrop.addEventListener("click", ()=>{ closeDrawer(); sidebar.classList.remove("open"); });
    modalBackdrop.addEventListener("click", ()=>{ closeConfirm(); closeInfo(); });
    $("#closeDrawerBtn").addEventListener("click", closeDrawer);
    $("#closeModalBtn").addEventListener("click", closeConfirm);
    $("#cancelCriticalBtn").addEventListener("click", closeConfirm);
    $("#closeInfoModalBtn").addEventListener("click", closeInfo);
    $("#okInfoBtn").addEventListener("click", closeInfo);

    $("#addDeviceBtn").addEventListener("click", ()=> openDrawer());
    $("#newTopBtn").addEventListener("click", ()=> openDrawer("Novo item administrativo", "Escolha adicionar dispositivo, segredo, política ou aprovação com trilha de auditoria."));
    $("#emptyAddBtn").addEventListener("click", ()=> openDrawer());
    $("#mobileAddBtn").addEventListener("click", ()=> openDrawer());

    $("#drawerDryRunBtn").addEventListener("click", ()=>{
      toast("Dry-run concluído", "O painel do wizard foi validado sem alterar dispositivos reais.");
      $("#drawerSubtitle").textContent = "Dry-run concluído: sem conflito de escopo, custo estimado R$ 21/mês, aprovação necessária.";
    });
    $("#drawerSaveBtn").addEventListener("click", ()=>{
      openConfirm("Confirmar solicitação de aprovação", "Wizard de novo dispositivo", "APROVAR");
    });

    $("#confirmCriticalBtn").addEventListener("click", ()=>{
      const word = $("#confirmText").dataset.word || "REVOGAR";
      if($("#confirmText").value.trim().toUpperCase() !== word){
        toast("Confirmação incompleta", `Digite ${word} para liberar a ação crítica.`);
        return;
      }
      closeConfirm();
      closeDrawer();
      toast("Ação registrada", "A alteração entrou como pendente de aprovação e foi registrada na auditoria.");
      addLog("agora", "Ação crítica confirmada", "Fonte: modal de confirmação · Status: pendente de aprovação.", "purple", "pendente");
    });

    function addLog(time, title, desc, color, label){
      const log = document.createElement("div");
      log.className = "log-item";
      log.innerHTML = `<div class="log-time">${time}</div><div class="log-msg"><strong>${title}</strong><span>${desc}</span></div><span class="badge ${color}">${label}</span>`;
      $("#mainLogs")?.prepend(log.cloneNode(true));
      $("#sideLogs")?.prepend(log);
    }

    function showPanel(name){
      $$(".state-panel").forEach(p=>p.classList.remove("active"));
      $(`#${name}Panel`).classList.add("active");
      $$(".admin-tabs button").forEach(b=>b.classList.toggle("active", b.dataset.adminTab === name));
    }

    $$(".admin-tabs button").forEach(btn=>{
      btn.addEventListener("click", ()=> showPanel(btn.dataset.adminTab));
    });

    function setPreviewFromRow(row){
      $$("#deviceTable tr").forEach(r=>r.classList.remove("selected"));
      row.classList.add("selected");
      const cells = row.querySelectorAll("td");
      const deviceName = row.querySelector(".device-name strong").textContent;
      const deviceMeta = row.querySelector(".device-name span").textContent;
      const user = cells[2].innerText.replace(/\n/g," · ");
      const status = cells[3].innerHTML;
      const permission = cells[4].textContent;
      const last = cells[5].textContent;
      const risk = cells[6].textContent;
      const icon = row.querySelector(".device-icon").textContent;
      $("#preview").innerHTML = `
        <div class="device-preview-top">
          <div class="big-device-icon">${icon}</div>
          <div class="preview-title">
            <strong>${deviceName}</strong>
            <span>${deviceMeta}. Vinculado a ${user}.</span>
          </div>
        </div>
        <div class="kv">
          <span>Fonte</span><span>Agente LegalOS Demo</span>
          <span>Vínculo</span><span>${user}</span>
          <span>Status</span><span>${status}</span>
          <span>Permissão</span><span>${permission}</span>
          <span>Certificado</span><span class="secret">legos_sec_••••••••_${risk.toUpperCase().slice(0,3)}</span>
          <span>Última auditoria</span><span>${last} · hash demo-${Math.floor(Math.random()*900+100)}</span>
        </div>
        <div>
          <div class="muted" style="font-size:11px;margin-bottom:8px">Escopos autorizados</div>
          <div class="scope-list">
            <span class="scope-tag">Documentos</span>
            <span class="scope-tag">Processos</span>
            <span class="scope-tag">Auditoria</span>
          </div>
        </div>
        <div class="risk-box">
          <strong>Leitura de risco:</strong> risco ${risk.toLowerCase()} conforme status, origem da sessão, validade do certificado e escopo concedido.
        </div>
        <div class="row-actions">
          <button class="ghost-btn" id="previewTestBtn">Testar agora</button>
          <button class="danger-btn" id="previewRevokeBtn">Revogar</button>
        </div>
      `;
      $("#previewTestBtn").addEventListener("click", runTest);
      $("#previewRevokeBtn").addEventListener("click", ()=> openConfirm("Revogar dispositivo selecionado", deviceName));
      mobileSheet.classList.add("open");
    }

    $("#deviceTable").addEventListener("click", (e)=>{
      const btn = e.target.closest("button");
      const row = e.target.closest("tr");
      if(row) setPreviewFromRow(row);
      if(!btn) return;
      const action = btn.dataset.action;
      const name = row.querySelector(".device-name strong").textContent;
      if(action === "preview") openDrawer(`Detalhe — ${name}`, "Abas de auditoria, escopo, segredo mascarado e histórico do dispositivo.");
      if(action === "test") runTest();
      if(action === "revoke") openConfirm("Revogar dispositivo conectado", name);
      if(action === "approve") openConfirm("Aprovar dispositivo externo", name, "APROVAR");
    });

    $$("[data-open-drawer]").forEach(btn=>{
      btn.addEventListener("click", ()=> openDrawer(btn.dataset.openDrawer, "Detalhe do segredo mascarado, validade, escopo e logs de uso."));
    });

    function runTest(){
      $("#testStatus").className = "status-pill pending";
      $("#testStatus").textContent = "Executando";
      $("#testOutput").innerHTML = `
        <div class="sim-step"><div class="n">1</div><div><strong>Validando MFA</strong><p>Conferindo última autenticação forte do usuário vinculado.</p></div><span class="badge blue">fonte</span></div>
        <div class="sim-step"><div class="n">2</div><div><strong>Checando certificado</strong><p>Segredo local permanece mascarado; apenas validade e escopo são exibidos.</p></div><span class="badge">seguro</span></div>
      `;
      setTimeout(()=>{
        $("#testStatus").className = "status-pill ok";
        $("#testStatus").textContent = "Aprovado";
        $("#testOutput").innerHTML = `
          <div class="sim-step"><div class="n">1</div><div><strong>MFA e sessão válidos</strong><p>Fonte: app autenticador · vínculo preservado.</p></div><span class="badge green">ok</span></div>
          <div class="sim-step"><div class="n">2</div><div><strong>Certificado íntegro</strong><p>mdm_cert_••••••••_ADM42 · escopo Administração + Auditoria.</p></div><span class="badge green">ok</span></div>
          <div class="sim-step"><div class="n">3</div><div><strong>Auditoria criada</strong><p>Hash demonstrativo test-${Date.now().toString().slice(-5)} · retenção 540 dias.</p></div><span class="badge blue">log</span></div>
        `;
        addLog("agora", "Teste manual executado", "Fonte: painel lateral · Resultado: aprovado · vínculo e auditoria preservados.", "green", "ok");
      }, 650);
    }

    $("#runTestBtn").addEventListener("click", runTest);
    $("#previewTestBtn").addEventListener("click", runTest);
    $("#mobileTestBtn").addEventListener("click", runTest);

    $("#simulateFailureBtn").addEventListener("click", ()=>{
      $("#testStatus").className = "status-pill danger";
      $("#testStatus").textContent = "Erro recuperável";
      $("#testOutput").innerHTML = `
        <div class="error-state">
          <div class="state-icon">⚠</div>
          <h3>Erro recuperável no teste</h3>
          <p>O agente MDM demonstrativo não respondeu dentro da janela. A sessão não foi alterada. Tente novamente ou abra logs técnicos.</p>
          <button class="ghost-btn" id="retryTestBtn">Tentar novamente</button>
        </div>
      `;
      $("#retryTestBtn").addEventListener("click", runTest);
      addLog("agora", "Erro recuperável simulado", "Fonte: teste lateral · Nenhuma permissão foi alterada.", "red", "erro");
    });

    $("#dryRunBtn").addEventListener("click", ()=>{
      showPanel("policies");
      $("#testPolicyBtn").click();
    });

    $("#testPolicyBtn").addEventListener("click", ()=>{
      $("#dryRunStatus").className = "status-pill pending";
      $("#dryRunStatus").textContent = "Executando";
      $("#dryRunOutput").innerHTML = `
        <div class="sim-step"><div class="n">1</div><div><strong>Mapeando impacto</strong><p>Verificando dispositivos ativos, bloqueados e externos.</p></div><span class="badge blue">dry-run</span></div>
        <div class="sim-step"><div class="n">2</div><div><strong>Calculando custo</strong><p>Estimativa de retenção e logs sem gravar configuração.</p></div><span class="badge">simulação</span></div>
      `;
      setTimeout(()=>{
        $("#dryRunStatus").className = "status-pill warn";
        $("#dryRunStatus").textContent = "3 afetados";
        $("#dryRunOutput").innerHTML = `
          <div class="sim-step"><div class="n">1</div><div><strong>3 dispositivos exigiriam revalidação</strong><p>iPhone 15, Windows Cobrança e Notebook Auditor externo.</p></div><span class="badge yellow">atenção</span></div>
          <div class="sim-step"><div class="n">2</div><div><strong>Custo mensal estimado</strong><p>R$ 418 → R$ 462 por retenção reforçada em auditoria.</p></div><span class="badge blue">custo</span></div>
          <div class="sim-step"><div class="n">3</div><div><strong>Aprovação necessária</strong><p>Alteração envolve Administração e Certificados.</p></div><span class="badge purple">aprovar</span></div>
        `;
        addLog("agora", "Dry-run de política executado", "Fonte: formulário de configuração · 3 dispositivos afetados · sem alteração real.", "purple", "dry-run");
      }, 700);
    });

    $("#savePolicyBtn").addEventListener("click", ()=> openConfirm("Salvar política de confiança", "Formulário de política administrativa", "SALVAR"));
    $("#policyLogsBtn").addEventListener("click", ()=> showPanel("audit"));

    $("#viewLogsBtn").addEventListener("click", ()=> showPanel("audit"));
    $("#mobileLogsBtn").addEventListener("click", ()=> showPanel("audit"));
    $("#exportAuditBtn").addEventListener("click", ()=> {
      openInfo("Exportação de auditoria pronta", "Arquivo demonstrativo gerado para inspeção local.", `<div class="codebox">arquivo=administracao-dispositivos-conectados_auditoria_demo.csv
periodo=01/06/2026 a 22/06/2026
itens=184 eventos
campos=data;usuario;fonte;vinculo;status;permissao;hash
hash=demo-audit-7c10-f92a</div>`);
    });
    $("#exportLogsBtn").addEventListener("click", ()=> $("#exportAuditBtn").click());

    $("#batchBtn").addEventListener("click", ()=>{
      const selected = $$(".row-check:checked").length;
      openInfo("Ação em lote", "Prévia antes de aplicar qualquer alteração.", `<div class="approval-box"><strong>${selected || 0} dispositivo(s) selecionado(s).</strong><br>Escolha revogar, exigir MFA novamente ou exportar logs. A execução real exigiria confirmação humana e registro de auditoria.</div><div class="row-actions mt14"><button class="danger-btn" onclick="document.querySelector('#infoModal').classList.remove('open'); document.querySelector('#confirmModal').classList.add('open');">Revogar selecionados</button><button class="ghost-btn" onclick="document.querySelector('#infoModal').classList.remove('open')">Cancelar</button></div>`);
    });

    $("#selectAll").addEventListener("change", e=>{
      $$(".row-check").forEach(c=>c.checked = e.target.checked);
    });

    $("#loadingBtn").addEventListener("click", ()=>{
      $("#tableState").classList.add("hidden");
      $("#emptyState").classList.add("hidden");
      $("#noResultState").classList.add("hidden");
      $("#skeletonState").classList.add("active");
      setTimeout(()=>{
        $("#skeletonState").classList.remove("active");
        $("#tableState").classList.remove("hidden");
        toast("Lista atualizada", "Skeleton encerrado e dados demonstrativos recarregados.");
      }, 900);
    });

    $("#emptyBtn").addEventListener("click", ()=>{
      $("#tableState").classList.add("hidden");
      $("#skeletonState").classList.remove("active");
      $("#noResultState").classList.add("hidden");
      $("#emptyState").classList.remove("hidden");
    });

    function filterDevices(){
      const text = $("#deviceSearch").value.toLowerCase().trim();
      const status = $("#statusFilter").value;
      const profile = $("#profileFilter").value;
      const scope = $("#scopeFilter").value;
      let visible = 0;
      $("#emptyState").classList.add("hidden");
      $("#skeletonState").classList.remove("active");
      $("#tableState").classList.remove("hidden");
      $$("#deviceTable tr").forEach(row=>{
        const matchesText = !text || row.dataset.name.includes(text);
        const matchesStatus = status === "todos" || row.dataset.status === status;
        const matchesProfile = profile === "todos" || row.dataset.profile === profile;
        const matchesScope = scope === "todos" || row.dataset.scope.includes(scope);
        const show = matchesText && matchesStatus && matchesProfile && matchesScope;
        row.style.display = show ? "" : "none";
        if(show) visible++;
      });
      $("#noResultState").classList.toggle("hidden", visible !== 0);
      $("#tableState").classList.toggle("hidden", visible === 0);
    }
    ["deviceSearch","statusFilter","profileFilter","scopeFilter"].forEach(id=>$("#"+id).addEventListener("input", filterDevices));
    function clearFilters(){
      $("#deviceSearch").value = "";
      $("#statusFilter").value = "todos";
      $("#profileFilter").value = "todos";
      $("#scopeFilter").value = "todos";
      filterDevices();
    }
    $("#clearFilterBtn").addEventListener("click", clearFilters);
    $("#noResultClearBtn").addEventListener("click", clearFilters);

    $("#refreshStatusBtn").addEventListener("click", ()=>{
      toast("Status reprocessado", "Matriz recalculada com base em sessão, MFA, certificado e IP demonstrativos.");
      addLog("agora", "Status geral atualizado", "Fonte: botão Atualizar status · sem alteração de política.", "blue", "status");
    });

    $("#approvePendingBtn").addEventListener("click", ()=> openConfirm("Aprovar dispositivo externo", "Aprovações pendentes · Grupo Horizonte S.A.", "APROVAR"));
    $("#requestAccessBtn").addEventListener("click", ()=>{
      openInfo("Solicitação enviada ao administrador", "Estado demonstrativo de sem permissão.", `<div class="approval-box">Pedido registrado para ampliar permissão administrativa. Até aprovação, ações críticas seguem bloqueadas.</div>`);
    });

    $("#addSecretBtn").addEventListener("click", ()=> openDrawer("Adicionar segredo ou certificado", "Cadastre chave mascarada com escopo, validade, responsável e logs de uso."));
    $("#openPreviewDrawerBtn").addEventListener("click", ()=> openDrawer("Preview completo do dispositivo", "Detalhe expandido com abas de permissões, logs, certificado e histórico."));
    $("#previewRevokeBtn").addEventListener("click", ()=> openConfirm("Revogar dispositivo selecionado", "Preview operacional"));
    $("#mobileRevokeBtn").addEventListener("click", ()=> openConfirm("Revogar dispositivo selecionado", "Barra móvel de ações"));

    $("#iaExplainBtn").addEventListener("click", ()=>{
      openInfo("Fundamento da recomendação da IA", "Análise auditável, sem executar ação automática.", `<div class="codebox">sinais avaliados:
- certificado push expira em 12 dias
- dispositivo Windows bloqueado por IP incomum
- convidado externo ainda sem aprovação
recomendação:
- renovar chave mobile
- manter bloqueio financeiro
- aprovar convidado apenas com escopo somente leitura</div>`);
    });
    $("#iaCreateRuleBtn").addEventListener("click", ()=> openConfirm("Criar regra sugerida pela IA", "IA contextual auditável", "CRIAR"));
    $("#aiTopBtn").addEventListener("click", ()=> $("#iaExplainBtn").click());

    $("#notifBtn").addEventListener("click", ()=>{
      openInfo("Notificações administrativas", "Alertas recentes de dispositivos conectados.", `<div class="logs">
        <div class="log-item"><div class="log-time">hoje</div><div class="log-msg"><strong>Certificado próximo do vencimento</strong><span>push_key_••••••••_MOB19 exige renovação.</span></div><span class="badge yellow">atenção</span></div>
        <div class="log-item"><div class="log-time">hoje</div><div class="log-msg"><strong>Aprovação pendente</strong><span>Notebook Auditor — Grupo Horizonte S.A.</span></div><span class="badge purple">aprovação</span></div>
      </div>`);
    });
    $("#automationBtn").addEventListener("click", ()=>{
      openInfo("Fila de automações", "Rotinas demonstrativas vinculadas à administração.", `<div class="codebox">7 itens na fila:
1. renovar certificados móveis
2. verificar sessões bloqueadas
3. exportar logs semanais
4. revisar dispositivos externos
5. validar custo de retenção
6. checar MFA vencido
7. consolidar relatório DPO</div>`);
    });
    $("#integrationBtn").addEventListener("click", ()=>{
      openInfo("Status de integrações", "Estado operacional demonstrativo.", `<div class="approval-box"><strong>Integrações OK.</strong><br>MDM demo, notificações push, auditoria e retenção respondendo. Um token externo permanece pendente de aprovação.</div>`);
    });
    $("#timerBtn").addEventListener("click", ()=>{
      toast("Timer global", "Tempo registrado no contexto Administração · Dispositivos conectados.");
    });
    $("#globalSearch").addEventListener("keydown", e=>{
      if(e.key === "Enter"){
        $("#deviceSearch").value = e.target.value;
        showPanel("devices");
        filterDevices();
      }
    });

    $("#mobileSheet").classList.add("open");

    let seconds = 2538;
    setInterval(()=>{
      seconds++;
      const h = String(Math.floor(seconds/3600)).padStart(2,"0");
      const m = String(Math.floor((seconds%3600)/60)).padStart(2,"0");
      const s = String(seconds%60).padStart(2,"0");
      $("#timerBtn").textContent = `⏱ ${h}:${m}:${s}`;
    },1000);
  </script>
</body>
</html>
```
