URL: https://chatgpt.com/c/6a398037-63a0-83e9-a8f3-6c85cf59f260
TITLE: Portal Mensagens Básicas
NUMBER: 171
SLUG: portal-mensagens-basicas

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS | Portal do Cliente | Mensagens básicas</title>
  <style>
    :root{
      --bg:#07111f;
      --bg2:#0b1628;
      --panel:#101c30;
      --panel2:#132139;
      --panel3:#172744;
      --line:rgba(255,255,255,.09);
      --line2:rgba(197,160,33,.32);
      --text:#edf3ff;
      --muted:#9fb0c9;
      --soft:#6f819e;
      --gold:#c5a021;
      --gold2:#e5c65c;
      --blue:#4ca3ff;
      --green:#38c172;
      --yellow:#f2c94c;
      --red:#ef5b5b;
      --purple:#a78bfa;
      --shadow:0 18px 45px rgba(0,0,0,.28);
      --radius:18px;
      --radius2:12px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      font-family:var(--font);
      background:
        radial-gradient(circle at 20% 10%, rgba(76,163,255,.13), transparent 34%),
        radial-gradient(circle at 80% 0%, rgba(197,160,33,.10), transparent 28%),
        linear-gradient(135deg, #050b14 0%, var(--bg) 48%, #0a101b 100%);
      color:var(--text);
      overflow-x:hidden;
    }

    button,input,textarea,select{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}

    .app{
      min-height:100vh;
      display:grid;
      grid-template-columns:280px minmax(0,1fr);
    }

    .sidebar{
      border-right:1px solid var(--line);
      background:linear-gradient(180deg, rgba(12,24,42,.96), rgba(7,14,25,.96));
      padding:22px 16px;
      position:sticky;
      top:0;
      height:100vh;
      overflow:auto;
    }

    .brand{
      display:flex;
      gap:12px;
      align-items:center;
      padding:0 8px 20px;
      border-bottom:1px solid var(--line);
      margin-bottom:16px;
    }

    .brand-mark{
      width:38px;
      height:38px;
      border-radius:13px;
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(76,163,255,.76));
      display:grid;
      place-items:center;
      color:#07111f;
      font-weight:900;
      letter-spacing:-.04em;
      box-shadow:0 10px 24px rgba(197,160,33,.18);
    }

    .brand small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
    .brand strong{font-size:15px;letter-spacing:.02em}

    .nav-section{
      color:var(--soft);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.12em;
      padding:14px 10px 8px;
    }

    .nav-item{
      display:flex;
      align-items:center;
      gap:10px;
      padding:10px 11px;
      border-radius:12px;
      color:#c8d6ee;
      font-size:13px;
      margin:2px 0;
      border:1px solid transparent;
    }

    .nav-item span:first-child{
      width:22px;
      height:22px;
      display:grid;
      place-items:center;
      border-radius:8px;
      background:rgba(255,255,255,.045);
      color:var(--blue);
      font-size:12px;
    }

    .nav-item.active{
      background:linear-gradient(135deg, rgba(197,160,33,.14), rgba(76,163,255,.11));
      border-color:rgba(197,160,33,.26);
      color:#fff;
    }

    .nav-item.active span:first-child{background:rgba(197,160,33,.18);color:var(--gold2)}

    .main{
      min-width:0;
      display:flex;
      flex-direction:column;
    }

    .topbar{
      height:72px;
      display:flex;
      align-items:center;
      gap:14px;
      padding:0 22px;
      border-bottom:1px solid var(--line);
      background:rgba(7,17,31,.82);
      backdrop-filter:blur(18px);
      position:sticky;
      top:0;
      z-index:30;
    }

    .mobile-menu{
      display:none;
      width:40px;
      height:40px;
      border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:var(--text);
    }

    .search{
      min-width:220px;
      flex:1;
      display:flex;
      align-items:center;
      gap:10px;
      background:rgba(255,255,255,.045);
      border:1px solid var(--line);
      border-radius:14px;
      padding:10px 12px;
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

    .top-actions{display:flex;align-items:center;gap:9px}

    .pill-btn,.icon-btn,.primary-btn,.ghost-btn,.danger-btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--text);
      border-radius:13px;
      min-height:38px;
      padding:0 12px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      font-size:13px;
      transition:.18s ease;
    }

    .pill-btn:hover,.icon-btn:hover,.ghost-btn:hover{border-color:rgba(76,163,255,.42);background:rgba(76,163,255,.08)}
    .primary-btn{
      background:linear-gradient(135deg, rgba(197,160,33,.96), rgba(229,198,92,.88));
      border-color:rgba(229,198,92,.55);
      color:#07111f;
      font-weight:800;
    }
    .danger-btn{background:rgba(239,91,91,.12);border-color:rgba(239,91,91,.35);color:#ffdada}
    .ghost-btn.gold{border-color:rgba(197,160,33,.26);color:#f6dd8b}
    .icon-btn{width:38px;padding:0}
    .timer{font-variant-numeric:tabular-nums;color:#d8e6ff}
    .user-chip{
      display:flex;
      align-items:center;
      gap:10px;
      padding:6px 9px 6px 6px;
      border:1px solid var(--line);
      border-radius:999px;
      background:rgba(255,255,255,.04);
      min-width:max-content;
    }
    .avatar{
      width:28px;
      height:28px;
      border-radius:50%;
      background:linear-gradient(135deg, var(--blue), var(--gold));
      color:#07111f;
      display:grid;
      place-items:center;
      font-size:12px;
      font-weight:900;
    }

    .content{
      padding:24px;
      max-width:1560px;
      width:100%;
      margin:0 auto;
    }

    .breadcrumb{
      color:var(--muted);
      font-size:12px;
      display:flex;
      gap:8px;
      align-items:center;
      margin-bottom:14px;
    }

    .header{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }

    .title h1{
      margin:0;
      font-size:26px;
      letter-spacing:-.03em;
    }

    .title p{
      margin:8px 0 0;
      color:var(--muted);
      line-height:1.45;
      font-size:14px;
      max-width:850px;
    }

    .badges{
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin-top:12px;
    }

    .badge{
      display:inline-flex;
      align-items:center;
      gap:7px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#d6e3f8;
      border-radius:999px;
      padding:6px 9px;
      font-size:12px;
      white-space:nowrap;
    }

    .badge.gold{border-color:rgba(197,160,33,.34);background:rgba(197,160,33,.10);color:#f5db79}
    .badge.green{border-color:rgba(56,193,114,.32);background:rgba(56,193,114,.10);color:#a6efc0}
    .badge.yellow{border-color:rgba(242,201,76,.32);background:rgba(242,201,76,.10);color:#ffe38c}
    .badge.red{border-color:rgba(239,91,91,.36);background:rgba(239,91,91,.10);color:#ffc1c1}
    .badge.purple{border-color:rgba(167,139,250,.34);background:rgba(167,139,250,.10);color:#d8ccff}
    .badge.blue{border-color:rgba(76,163,255,.34);background:rgba(76,163,255,.10);color:#b9ddff}

    .header-actions{
      display:flex;
      gap:9px;
      flex-wrap:wrap;
      justify-content:flex-end;
    }

    .grid{
      display:grid;
      grid-template-columns:minmax(0,1.35fr) 410px;
      gap:18px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg, rgba(16,28,48,.95), rgba(10,19,34,.95));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }

    .panel-head{
      padding:16px 16px 13px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:12px;
      align-items:center;
    }

    .panel-head h2{
      margin:0;
      font-size:15px;
      letter-spacing:-.01em;
    }

    .panel-head p{
      margin:4px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.4;
    }

    .panel-body{padding:16px}
    .stack{display:grid;gap:18px}
    .split{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
    }

    .metric{
      background:rgba(255,255,255,.04);
      border:1px solid var(--line);
      border-radius:16px;
      padding:13px;
      min-height:96px;
    }

    .metric label{
      display:block;
      color:var(--soft);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.09em;
      margin-bottom:8px;
    }

    .metric strong{
      display:block;
      font-size:17px;
      line-height:1.2;
      margin-bottom:5px;
    }

    .metric span{
      display:block;
      color:var(--muted);
      font-size:12px;
      line-height:1.35;
    }

    .service-card{
      display:grid;
      grid-template-columns:minmax(0,1fr) 260px;
      gap:14px;
      padding:16px;
      border-radius:18px;
      border:1px solid rgba(197,160,33,.22);
      background:
        linear-gradient(135deg, rgba(197,160,33,.10), transparent 34%),
        rgba(255,255,255,.035);
    }

    .service-card h3{
      margin:0 0 8px;
      font-size:18px;
      letter-spacing:-.02em;
    }

    .info-row{
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin-top:12px;
    }

    .mini{
      padding:8px 10px;
      border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:#cddaf1;
      font-size:12px;
    }

    .step-box{
      border:1px solid rgba(76,163,255,.28);
      background:rgba(76,163,255,.08);
      border-radius:16px;
      padding:13px;
    }

    .step-box small{color:#a9cfff;text-transform:uppercase;letter-spacing:.08em;font-size:10px}
    .step-box strong{display:block;margin:7px 0;font-size:14px}
    .step-box p{margin:0;color:#b7c7df;font-size:12px;line-height:1.4}

    .tabs{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      padding:0 0 12px;
    }

    .tab{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:#c6d4eb;
      border-radius:999px;
      padding:8px 11px;
      font-size:12px;
    }

    .tab.active{
      background:rgba(197,160,33,.13);
      border-color:rgba(197,160,33,.36);
      color:#ffe38c;
    }

    .portal-layout{
      display:grid;
      grid-template-columns:290px minmax(0,1fr);
      gap:14px;
    }

    .thread-list{
      display:grid;
      gap:9px;
    }

    .thread{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:12px;
      text-align:left;
      color:var(--text);
      width:100%;
    }

    .thread.active{
      border-color:rgba(197,160,33,.38);
      background:linear-gradient(135deg, rgba(197,160,33,.12), rgba(76,163,255,.06));
    }

    .thread-top{
      display:flex;
      justify-content:space-between;
      gap:8px;
      align-items:center;
      margin-bottom:6px;
    }

    .thread strong{font-size:13px}
    .thread p{margin:5px 0 0;color:var(--muted);font-size:12px;line-height:1.35}
    .thread time{font-size:11px;color:var(--soft)}

    .conversation{
      border:1px solid var(--line);
      border-radius:18px;
      background:rgba(255,255,255,.03);
      overflow:hidden;
      min-height:520px;
      display:flex;
      flex-direction:column;
    }

    .conversation-head{
      padding:14px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:12px;
      align-items:center;
    }

    .conversation-head h3{margin:0;font-size:15px}
    .conversation-head p{margin:4px 0 0;color:var(--muted);font-size:12px}

    .messages{
      padding:16px;
      display:grid;
      gap:12px;
      align-content:start;
      flex:1;
    }

    .msg{
      max-width:82%;
      padding:12px 13px;
      border-radius:16px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      position:relative;
    }

    .msg.client{
      justify-self:end;
      background:rgba(76,163,255,.10);
      border-color:rgba(76,163,255,.24);
    }

    .msg.office{
      justify-self:start;
      background:rgba(197,160,33,.08);
      border-color:rgba(197,160,33,.22);
    }

    .msg.system{
      justify-self:center;
      max-width:94%;
      background:rgba(167,139,250,.09);
      border-color:rgba(167,139,250,.26);
    }

    .msg p{margin:0;color:#e8f1ff;font-size:13px;line-height:1.48}
    .msg footer{
      margin-top:8px;
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      color:var(--soft);
      font-size:11px;
    }

    .composer{
      border-top:1px solid var(--line);
      padding:13px;
      display:grid;
      gap:10px;
      background:rgba(5,10,18,.34);
    }

    .composer textarea{
      width:100%;
      min-height:76px;
      resize:vertical;
      background:rgba(255,255,255,.04);
      border:1px solid var(--line);
      color:var(--text);
      border-radius:14px;
      padding:11px;
      outline:none;
    }

    .composer-actions{
      display:flex;
      justify-content:space-between;
      gap:10px;
      flex-wrap:wrap;
      align-items:center;
    }

    .hint{color:var(--muted);font-size:12px;line-height:1.4}

    .timeline{
      position:relative;
      display:grid;
      gap:12px;
    }

    .time-item{
      display:grid;
      grid-template-columns:28px minmax(0,1fr);
      gap:10px;
      position:relative;
    }

    .time-item:not(:last-child):before{
      content:"";
      position:absolute;
      left:13px;
      top:30px;
      bottom:-13px;
      width:1px;
      background:var(--line);
    }

    .dot{
      width:28px;
      height:28px;
      border-radius:50%;
      display:grid;
      place-items:center;
      border:1px solid var(--line);
      background:var(--panel2);
      color:var(--blue);
      font-size:11px;
      z-index:1;
    }

    .dot.done{color:var(--green);border-color:rgba(56,193,114,.35);background:rgba(56,193,114,.10)}
    .dot.wait{color:var(--yellow);border-color:rgba(242,201,76,.35);background:rgba(242,201,76,.10)}
    .dot.lock{color:var(--soft);background:rgba(255,255,255,.035)}

    .time-card{
      border:1px solid var(--line);
      border-radius:14px;
      padding:11px;
      background:rgba(255,255,255,.035);
    }

    .time-card strong{font-size:13px}
    .time-card p{margin:5px 0 0;color:var(--muted);font-size:12px;line-height:1.35}
    .time-card footer{margin-top:8px;color:var(--soft);font-size:11px}

    .doc-list{display:grid;gap:10px}
    .doc{
      display:grid;
      grid-template-columns:36px minmax(0,1fr) auto;
      gap:10px;
      align-items:center;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:14px;
      padding:10px;
    }

    .doc-icon{
      width:36px;
      height:36px;
      border-radius:12px;
      background:rgba(76,163,255,.10);
      color:#b9ddff;
      display:grid;
      place-items:center;
      border:1px solid rgba(76,163,255,.18);
    }

    .doc strong{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .doc span{display:block;color:var(--muted);font-size:11px;margin-top:3px}

    .context-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:13px;
      margin-bottom:12px;
    }

    .context-card h3{
      margin:0 0 10px;
      font-size:14px;
    }

    .kv{
      display:grid;
      grid-template-columns:122px minmax(0,1fr);
      gap:8px;
      font-size:12px;
      padding:7px 0;
      border-bottom:1px solid rgba(255,255,255,.055);
    }

    .kv:last-child{border-bottom:0}
    .kv span:first-child{color:var(--soft)}
    .kv span:last-child{color:#dbe8fb;min-width:0;overflow:hidden;text-overflow:ellipsis}

    .security{
      border-color:rgba(242,201,76,.26);
      background:linear-gradient(135deg, rgba(242,201,76,.10), rgba(76,163,255,.045));
    }

    .security p{margin:0;color:#d6cfae;font-size:12px;line-height:1.5}

    .ai-card{
      border-color:rgba(167,139,250,.28);
      background:linear-gradient(135deg, rgba(167,139,250,.10), rgba(255,255,255,.03));
    }

    .action-main{
      display:grid;
      gap:10px;
      border:1px solid rgba(197,160,33,.26);
      background:linear-gradient(135deg, rgba(197,160,33,.12), rgba(255,255,255,.03));
      border-radius:16px;
      padding:14px;
    }

    .action-main strong{font-size:14px}
    .action-main p{margin:0;color:var(--muted);font-size:12px;line-height:1.45}

    .state-lab{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:10px;
    }

    .state-btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:#d9e5f6;
      border-radius:12px;
      padding:10px;
      text-align:left;
      font-size:12px;
      min-height:58px;
    }

    .state-btn.active{
      border-color:rgba(76,163,255,.38);
      background:rgba(76,163,255,.09);
    }

    .state-view{
      display:none;
      border:1px solid var(--line);
      border-radius:16px;
      padding:14px;
      background:rgba(255,255,255,.035);
      min-height:130px;
    }

    .state-view.active{display:block}
    .state-view h3{margin:0 0 8px;font-size:14px}
    .state-view p{margin:0;color:var(--muted);font-size:12px;line-height:1.5}

    .skeleton-line{
      height:13px;
      border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.05), rgba(255,255,255,.13), rgba(255,255,255,.05));
      background-size:200% 100%;
      animation:shimmer 1.5s infinite;
      margin:10px 0;
    }

    .skeleton-line.w70{width:70%}
    .skeleton-line.w45{width:45%}
    .skeleton-line.w90{width:90%}

    @keyframes shimmer{
      0%{background-position:200% 0}
      100%{background-position:-200% 0}
    }

    .drawer-backdrop,.modal-backdrop{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.52);
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
      z-index:80;
    }

    .drawer-backdrop.open,.modal-backdrop.open{
      opacity:1;
      pointer-events:auto;
    }

    .drawer{
      position:fixed;
      right:0;
      top:0;
      bottom:0;
      width:min(520px, 100vw);
      background:linear-gradient(180deg, #101c30, #08111f);
      border-left:1px solid var(--line);
      box-shadow:-22px 0 60px rgba(0,0,0,.45);
      transform:translateX(104%);
      transition:.24s ease;
      z-index:90;
      display:flex;
      flex-direction:column;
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

    .drawer-head h2{margin:0;font-size:18px}
    .drawer-head p{margin:6px 0 0;color:var(--muted);font-size:12px;line-height:1.4}
    .drawer-body{padding:18px;overflow:auto;display:grid;gap:14px}

    .modal{
      position:fixed;
      left:50%;
      top:50%;
      width:min(620px, calc(100vw - 28px));
      max-height:calc(100vh - 40px);
      overflow:auto;
      transform:translate(-50%,-48%) scale(.96);
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
      z-index:100;
      background:linear-gradient(180deg, #101c30, #091321);
      border:1px solid var(--line);
      border-radius:22px;
      box-shadow:var(--shadow);
    }

    .modal.open{
      opacity:1;
      pointer-events:auto;
      transform:translate(-50%,-50%) scale(1);
    }

    .modal-head,.modal-body,.modal-foot{padding:18px}
    .modal-head{border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:12px}
    .modal-head h2{margin:0;font-size:18px}
    .modal-head p{margin:6px 0 0;color:var(--muted);font-size:12px}
    .modal-foot{border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap}

    .form-grid{display:grid;gap:12px}
    .field label{display:block;color:var(--soft);font-size:11px;text-transform:uppercase;letter-spacing:.08em;margin-bottom:7px}
    .field input,.field textarea,.field select{
      width:100%;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--text);
      border-radius:13px;
      padding:10px 11px;
      outline:none;
    }

    .audit{
      border:1px dashed rgba(197,160,33,.35);
      background:rgba(197,160,33,.06);
      border-radius:14px;
      padding:12px;
      color:#e5d9a5;
      font-size:12px;
      line-height:1.45;
    }

    .toast-area{
      position:fixed;
      left:50%;
      bottom:20px;
      transform:translateX(-50%);
      z-index:150;
      display:grid;
      gap:8px;
      width:min(520px, calc(100vw - 28px));
      pointer-events:none;
    }

    .toast{
      border:1px solid rgba(76,163,255,.28);
      background:#101c30;
      color:#eaf2ff;
      border-radius:14px;
      padding:12px 14px;
      box-shadow:var(--shadow);
      font-size:13px;
    }

    .mobile-bottom{
      display:none;
      position:fixed;
      left:0;
      right:0;
      bottom:0;
      height:66px;
      background:rgba(7,17,31,.94);
      border-top:1px solid var(--line);
      z-index:60;
      padding:8px;
      grid-template-columns:repeat(4,1fr);
      gap:8px;
      backdrop-filter:blur(16px);
    }

    .mobile-bottom button{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:#cbd9ef;
      border-radius:14px;
      font-size:11px;
    }

    @media (max-width:1180px){
      .grid{grid-template-columns:1fr}
      .split{grid-template-columns:repeat(2,minmax(0,1fr))}
      .portal-layout{grid-template-columns:1fr}
      .thread-list{grid-template-columns:repeat(3,minmax(0,1fr))}
    }

    @media (max-width:880px){
      .app{grid-template-columns:1fr}
      .sidebar{
        position:fixed;
        inset:0 auto 0 0;
        width:290px;
        z-index:70;
        transform:translateX(-104%);
        transition:.22s ease;
      }
      .sidebar.open{transform:translateX(0)}
      .mobile-menu{display:inline-grid}
      .topbar{padding:0 12px;height:66px}
      .top-actions .pill-btn:not(.keep), .top-actions .icon-btn.hide-mobile, .user-chip span{display:none}
      .content{padding:18px 12px 84px}
      .header{grid-template-columns:1fr}
      .header-actions{justify-content:flex-start}
      .service-card{grid-template-columns:1fr}
      .state-lab{grid-template-columns:repeat(2,minmax(0,1fr))}
      .thread-list{grid-template-columns:1fr}
      .mobile-bottom{display:grid}
      .msg{max-width:94%}
    }

    @media (max-width:520px){
      .split{grid-template-columns:1fr}
      .doc{grid-template-columns:34px minmax(0,1fr)}
      .doc .ghost-btn{grid-column:1 / -1;width:100%}
      .kv{grid-template-columns:1fr}
      .search{min-width:0}
      .title h1{font-size:23px}
      .panel-body,.panel-head{padding:14px}
      .conversation{min-height:560px}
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
          <small>Portal seguro externo</small>
        </div>
      </div>

      <div class="nav-section">Central</div>
      <a class="nav-item" href="#"><span>⌁</span><span>Minha área</span></a>
      <a class="nav-item" href="#"><span>◷</span><span>Agenda do dia</span></a>
      <a class="nav-item" href="#"><span>•</span><span>Avisos</span></a>

      <div class="nav-section">Operação jurídica</div>
      <a class="nav-item" href="#"><span>P</span><span>Pessoas</span></a>
      <a class="nav-item" href="#"><span>§</span><span>Processos</span></a>
      <a class="nav-item" href="#"><span>D</span><span>Documentos</span></a>
      <a class="nav-item" href="#"><span>C</span><span>Contratos</span></a>
      <a class="nav-item" href="#"><span>R</span><span>CRM</span></a>
      <a class="nav-item" href="#"><span>F</span><span>Financeiro</span></a>
      <a class="nav-item" href="#"><span>M</span><span>Comunicações</span></a>

      <div class="nav-section">Cliente</div>
      <a class="nav-item active" href="#"><span>↗</span><span>Portal do Cliente</span></a>
      <a class="nav-item" href="#"><span>IA</span><span>IA jurídica assistiva</span></a>

      <div class="nav-section">Sistema</div>
      <a class="nav-item" href="#"><span>A</span><span>Automações</span></a>
      <a class="nav-item" href="#"><span>⚙</span><span>Administração</span></a>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="mobile-menu" id="openSidebar">☰</button>
        <div class="search">
          <span>⌕</span>
          <input id="globalSearch" type="search" placeholder="Buscar no portal, documentos, mensagens e faturas autorizadas">
        </div>
        <div class="top-actions">
          <button class="pill-btn keep" id="newAction">+ Novo</button>
          <button class="pill-btn hide-mobile timer" id="timer">00:00:00</button>
          <button class="icon-btn hide-mobile" id="notifications">●</button>
          <button class="pill-btn hide-mobile" id="automationQueue">Fila 3</button>
          <button class="pill-btn hide-mobile" id="integrationStatus">Integrações OK</button>
          <button class="pill-btn keep" id="aiButton">IA</button>
          <div class="user-chip">
            <div class="avatar">CD</div>
            <span>Cliente Demo</span>
          </div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>Portal do Cliente</span>
          <span>›</span>
          <span>Mensagens básicas</span>
          <span>›</span>
          <span>Link seguro #PTL-171-DEMO</span>
        </div>

        <div class="header">
          <div class="title">
            <h1>Mensagens básicas</h1>
            <p>Ambiente externo controlado para troca de dúvidas, confirmações e documentos permitidos, mantendo contexto, vínculo, status e auditoria sem expor dados internos do escritório.</p>
            <div class="badges">
              <span class="badge green">● Link seguro ativo</span>
              <span class="badge gold">Acesso externo limitado</span>
              <span class="badge blue">Serviço: Consultoria empresarial demonstrativa</span>
              <span class="badge yellow">Próxima etapa: confirmar recebimento</span>
              <span class="badge purple">IA auditável disponível</span>
            </div>
          </div>

          <div class="header-actions">
            <button class="primary-btn" id="continueFlow">Continuar etapa</button>
            <button class="ghost-btn gold" id="uploadDoc">Enviar documento</button>
            <button class="ghost-btn" id="scheduleMeeting">Agendar reunião</button>
          </div>
        </div>

        <div class="grid">
          <div class="stack">
            <section class="panel">
              <div class="panel-head">
                <div>
                  <h2>Cabeçalho institucional e resumo do serviço</h2>
                  <p>Somente informações externas autorizadas aparecem neste portal.</p>
                </div>
                <span class="badge green">Com dados</span>
              </div>
              <div class="panel-body">
                <div class="service-card">
                  <div>
                    <h3>Cliente Demo Participações Ltda.</h3>
                    <div class="badges">
                      <span class="badge blue">Pessoa jurídica</span>
                      <span class="badge">CNPJ demonstrativo: 00.000.000/0001-00</span>
                      <span class="badge">Contato autorizado: contato@cliente-demo.test</span>
                      <span class="badge yellow">Consentimento LGPD pendente de renovação</span>
                    </div>
                    <div class="info-row">
                      <span class="mini">Papel no escritório: cliente externo</span>
                      <span class="mini">Responsável: Equipe Empresarial Demo</span>
                      <span class="mini">Conflitos: checagem concluída em ambiente demonstrativo</span>
                      <span class="mini">Última atualização: 22/06/2026 15:42</span>
                    </div>
                  </div>
                  <div class="step-box">
                    <small>Ação principal da etapa</small>
                    <strong>Confirmar recebimento da orientação inicial</strong>
                    <p>Ao confirmar, o portal registra fonte, vínculo do serviço, permissão aplicada e trilha de auditoria visível.</p>
                  </div>
                </div>

                <div class="split" style="margin-top:14px">
                  <div class="metric">
                    <label>Status</label>
                    <strong>Em acompanhamento</strong>
                    <span>Sem exposição de tarefas internas.</span>
                  </div>
                  <div class="metric">
                    <label>Documentos</label>
                    <strong>4 liberados</strong>
                    <span>2 para baixar, 1 para enviar, 1 aguardando validação.</span>
                  </div>
                  <div class="metric">
                    <label>Fatura</label>
                    <strong>R$ 0,00 demo</strong>
                    <span>Valor permitido para visualização externa.</span>
                  </div>
                  <div class="metric">
                    <label>Segurança</label>
                    <strong>2FA exigido</strong>
                    <span>Sessão expira em 18 minutos.</span>
                  </div>
                </div>
              </div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <div>
                  <h2>Central de mensagens</h2>
                  <p>Conversas básicas com vínculo a proposta, serviço, documento, contrato ou fatura.</p>
                </div>
                <div class="badges">
                  <span class="badge blue">3 conversas</span>
                  <span class="badge yellow">1 aguardando resposta</span>
                </div>
              </div>

              <div class="panel-body">
                <div class="tabs">
                  <button class="tab active" data-filter="all">Todas</button>
                  <button class="tab" data-filter="service">Serviço</button>
                  <button class="tab" data-filter="document">Documentos</button>
                  <button class="tab" data-filter="invoice">Faturas</button>
                  <button class="tab" data-filter="noresult">Filtro sem resultado</button>
                </div>

                <div class="portal-layout">
                  <div class="thread-list" id="threadList">
                    <button class="thread active" data-kind="service" data-thread="Orientação inicial">
                      <div class="thread-top">
                        <strong>Orientação inicial</strong>
                        <time>15:42</time>
                      </div>
                      <span class="badge yellow">Aguardando confirmação</span>
                      <p>Mensagem vinculada ao serviço demonstrativo.</p>
                    </button>

                    <button class="thread" data-kind="document" data-thread="Envio de documentos">
                      <div class="thread-top">
                        <strong>Envio de documentos</strong>
                        <time>14:18</time>
                      </div>
                      <span class="badge blue">Upload permitido</span>
                      <p>Solicitação de contrato social fictício e procuração demo.</p>
                    </button>

                    <button class="thread" data-kind="invoice" data-thread="Fatura demonstrativa">
                      <div class="thread-top">
                        <strong>Fatura demonstrativa</strong>
                        <time>Ontem</time>
                      </div>
                      <span class="badge green">Visualização liberada</span>
                      <p>Fatura sem cobrança real e sem dados sensíveis.</p>
                    </button>

                    <button class="thread" data-kind="empty" data-thread="Sem resultados" hidden>
                      <div class="thread-top">
                        <strong>Nenhuma conversa encontrada</strong>
                        <time>Agora</time>
                      </div>
                      <span class="badge red">Filtro sem resultado</span>
                      <p>Ajuste os filtros ou retorne para “Todas”.</p>
                    </button>
                  </div>

                  <div class="conversation">
                    <div class="conversation-head">
                      <div>
                        <h3 id="conversationTitle">Orientação inicial</h3>
                        <p id="conversationMeta">Fonte: Portal externo · Vínculo: Serviço DEMO-SRV-171 · Permissão: cliente autorizado</p>
                      </div>
                      <button class="ghost-btn" id="openPreview">Preview</button>
                    </div>

                    <div class="messages" id="messages">
                      <article class="msg system">
                        <p>Esta conversa mostra apenas dados liberados para o portal. Comentários internos, estratégia jurídica e tarefas do escritório ficam ocultos.</p>
                        <footer>
                          <span>Auditoria: SYS-171-001</span>
                          <span>Status: visível ao cliente</span>
                        </footer>
                      </article>

                      <article class="msg office">
                        <p>Olá, Cliente Demo. A orientação inicial demonstrativa já está disponível. Antes da próxima etapa, confirme o recebimento para mantermos a trilha formal do portal.</p>
                        <footer>
                          <span>Equipe Empresarial Demo</span>
                          <span>Fonte: mensagem liberada</span>
                          <span>22/06/2026 15:40</span>
                        </footer>
                      </article>

                      <article class="msg client">
                        <p>Recebido. Tenho uma dúvida sobre quais documentos preciso enviar para continuidade.</p>
                        <footer>
                          <span>Cliente Demo</span>
                          <span>Contato: contato@cliente-demo.test</span>
                          <span>22/06/2026 15:41</span>
                        </footer>
                      </article>
                    </div>

                    <div class="composer">
                      <textarea id="messageText" placeholder="Escreva uma dúvida básica. Não envie dados sensíveis fora dos campos indicados."></textarea>
                      <div class="composer-actions">
                        <span class="hint">Envio com registro de IP fictício, vínculo do serviço e confirmação humana.</span>
                        <div style="display:flex;gap:8px;flex-wrap:wrap">
                          <button class="ghost-btn" id="attachMessageDoc">Anexar</button>
                          <button class="primary-btn" id="sendQuestion">Enviar dúvida</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <div>
                  <h2>Estados funcionais da tela</h2>
                  <p>Alternâncias reais para validação de carregamento, vazio, erro, integração, dry-run, aprovação e permissão.</p>
                </div>
                <span class="badge purple">Laboratório de estados</span>
              </div>
              <div class="panel-body">
                <div class="state-lab">
                  <button class="state-btn active" data-state="loading">Carregando</button>
                  <button class="state-btn" data-state="empty">Vazio</button>
                  <button class="state-btn" data-state="error">Erro recuperável</button>
                  <button class="state-btn" data-state="pending">Integração pendente</button>
                  <button class="state-btn" data-state="dryrun">Dry-run</button>
                  <button class="state-btn" data-state="approval">Aguardando aprovação</button>
                  <button class="state-btn" data-state="denied">Sem permissão</button>
                  <button class="state-btn" data-state="data">Com dados</button>
                </div>

                <div style="margin-top:12px">
                  <div class="state-view active" id="state-loading">
                    <h3>Carregando dados autorizados</h3>
                    <div class="skeleton-line w90"></div>
                    <div class="skeleton-line w70"></div>
                    <div class="skeleton-line w45"></div>
                    <p>O portal consulta apenas objetos liberados para o link externo.</p>
                  </div>

                  <div class="state-view" id="state-empty">
                    <h3>Nenhuma mensagem liberada</h3>
                    <p>Este serviço ainda não possui mensagens externas. Tarefas internas permanecem ocultas e não entram neste estado.</p>
                  </div>

                  <div class="state-view" id="state-error">
                    <h3>Erro recuperável</h3>
                    <p>Não foi possível carregar a lista de documentos liberados. A ação “Tentar novamente” preserva o vínculo do serviço e registra nova auditoria.</p>
                    <button class="ghost-btn" style="margin-top:10px" id="retryLoad">Tentar novamente</button>
                  </div>

                  <div class="state-view" id="state-pending">
                    <h3>Integração pendente</h3>
                    <p>A integração de assinatura demo está aguardando sincronização. O cliente pode visualizar o status, mas não consegue assinar até liberação.</p>
                  </div>

                  <div class="state-view" id="state-dryrun">
                    <h3>Dry-run de mensagem</h3>
                    <p>Prévia de envio sem disparo real: valida destinatário, vínculo, permissão, conteúdo e auditoria antes da confirmação humana.</p>
                  </div>

                  <div class="state-view" id="state-approval">
                    <h3>Aguardando aprovação</h3>
                    <p>A minuta de resposta foi preparada, mas depende de aprovação do responsável interno antes de aparecer no portal externo.</p>
                  </div>

                  <div class="state-view" id="state-denied">
                    <h3>Sem permissão</h3>
                    <p>O usuário atual pode ver mensagens básicas, mas não tem permissão para baixar contratos restritos ou visualizar comentários estratégicos.</p>
                  </div>

                  <div class="state-view" id="state-data">
                    <h3>Com dados</h3>
                    <p>Serviço, timeline, documentos, faturas permitidas e mensagens autorizadas foram carregados com sucesso neste link seguro demonstrativo.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside class="stack">
            <section class="panel">
              <div class="panel-head">
                <div>
                  <h2>Contexto do portal</h2>
                  <p>Prévia lateral com dados mascarados e vínculos visíveis.</p>
                </div>
                <button class="ghost-btn" id="refreshContext">Atualizar</button>
              </div>
              <div class="panel-body">
                <div class="context-card">
                  <h3>Cliente e permissões</h3>
                  <div class="kv"><span>Cliente</span><span>Cliente Demo Participações Ltda.</span></div>
                  <div class="kv"><span>Documento</span><span>CNPJ 00.000.000/0001-00</span></div>
                  <div class="kv"><span>Contato</span><span>contato@cliente-demo.test</span></div>
                  <div class="kv"><span>Papel</span><span>Signatário e contato autorizado</span></div>
                  <div class="kv"><span>Consentimento</span><span>Uso restrito ao serviço DEMO-SRV-171</span></div>
                  <div class="kv"><span>Conflitos</span><span>Checagem demonstrativa concluída</span></div>
                </div>

                <div class="context-card">
                  <h3>Timeline</h3>
                  <div class="timeline">
                    <div class="time-item">
                      <div class="dot done">✓</div>
                      <div class="time-card">
                        <strong>Proposta liberada</strong>
                        <p>Proposta jurídica demonstrativa disponível para leitura externa.</p>
                        <footer>Fonte: PROP-DEMO-171 · 20/06/2026</footer>
                      </div>
                    </div>
                    <div class="time-item">
                      <div class="dot done">✓</div>
                      <div class="time-card">
                        <strong>Serviço iniciado</strong>
                        <p>Responsável atribuído e canal básico de mensagens aberto.</p>
                        <footer>Fonte: SRV-DEMO-171 · 21/06/2026</footer>
                      </div>
                    </div>
                    <div class="time-item">
                      <div class="dot wait">!</div>
                      <div class="time-card">
                        <strong>Confirmação pendente</strong>
                        <p>Cliente deve confirmar recebimento da orientação inicial.</p>
                        <footer>Prazo demo: 24/06/2026</footer>
                      </div>
                    </div>
                    <div class="time-item">
                      <div class="dot lock">⌁</div>
                      <div class="time-card">
                        <strong>Assinatura posterior</strong>
                        <p>A assinatura só será liberada após validação documental.</p>
                        <footer>Status: bloqueada por etapa</footer>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="context-card">
                  <h3>Documentos permitidos</h3>
                  <div class="doc-list">
                    <div class="doc">
                      <div class="doc-icon">PDF</div>
                      <div>
                        <strong>Proposta jurídica demonstrativa.pdf</strong>
                        <span>Baixar permitido · Fonte PROP-DEMO-171</span>
                      </div>
                      <button class="ghost-btn" data-download="Proposta jurídica demonstrativa.pdf">Baixar</button>
                    </div>
                    <div class="doc">
                      <div class="doc-icon">DOC</div>
                      <div>
                        <strong>Contrato fictício para revisão.docx</strong>
                        <span>Aguardando upload do cliente</span>
                      </div>
                      <button class="ghost-btn" id="sendSpecificDoc">Enviar</button>
                    </div>
                    <div class="doc">
                      <div class="doc-icon">INV</div>
                      <div>
                        <strong>Fatura demonstrativa 000171.pdf</strong>
                        <span>Valor permitido: R$ 0,00 demo</span>
                      </div>
                      <button class="ghost-btn" data-download="Fatura demonstrativa 000171.pdf">Baixar</button>
                    </div>
                  </div>
                  <button class="ghost-btn gold" id="batchConfirm" style="width:100%;margin-top:10px">Confirmar recebimento em lote</button>
                </div>

                <div class="context-card security">
                  <h3>Aviso de segurança</h3>
                  <p>Este portal usa link controlado, sessão temporária e visibilidade limitada. Não compartilhe o acesso. Informações internas do escritório, pareceres estratégicos, tarefas e anotações privadas não são exibidos aqui.</p>
                </div>

                <div class="context-card ai-card">
                  <h3>IA contextual auditável</h3>
                  <p class="hint">Resumo disponível apenas para mensagens liberadas. A IA não envia resposta ao cliente sem confirmação humana.</p>
                  <div class="audit" style="margin-top:10px">
                    Última análise: 3 mensagens classificadas como “dúvida básica”. Nenhum dado sensível detectado no texto visível.
                  </div>
                  <button class="ghost-btn" id="aiSummary" style="width:100%;margin-top:10px">Ver resumo da IA</button>
                </div>

                <div class="action-main">
                  <strong>Próxima ação recomendada</strong>
                  <p>Confirmar recebimento da orientação inicial para liberar a etapa de envio documental.</p>
                  <button class="primary-btn" id="confirmReceipt">Confirmar recebimento</button>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <div class="mobile-bottom">
    <button id="mobContinue">Continuar</button>
    <button id="mobMessage">Mensagem</button>
    <button id="mobDocs">Docs</button>
    <button id="mobSecurity">Segurança</button>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer">
    <div class="drawer-head">
      <div>
        <h2 id="drawerTitle">Painel</h2>
        <p id="drawerSubtitle">Detalhe operacional com fonte, vínculo, status e auditoria.</p>
      </div>
      <button class="icon-btn" id="closeDrawer">×</button>
    </div>
    <div class="drawer-body" id="drawerBody"></div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop"></div>
  <section class="modal" id="modal">
    <div class="modal-head">
      <div>
        <h2 id="modalTitle">Confirmação humana</h2>
        <p id="modalSubtitle">Ação sensível exige validação antes de registrar no portal.</p>
      </div>
      <button class="icon-btn" id="closeModal">×</button>
    </div>
    <div class="modal-body" id="modalBody"></div>
    <div class="modal-foot" id="modalFoot"></div>
  </section>

  <div class="toast-area" id="toastArea"></div>

  <script>
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    const sidebar = $("#sidebar");
    const drawer = $("#drawer");
    const drawerBackdrop = $("#drawerBackdrop");
    const modal = $("#modal");
    const modalBackdrop = $("#modalBackdrop");
    const toastArea = $("#toastArea");

    let seconds = 0;
    setInterval(() => {
      seconds++;
      const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
      const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
      const s = String(seconds % 60).padStart(2, "0");
      $("#timer").textContent = `${h}:${m}:${s}`;
    }, 1000);

    function toast(text){
      const el = document.createElement("div");
      el.className = "toast";
      el.textContent = text;
      toastArea.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }

    function openDrawer(title, subtitle, html){
      $("#drawerTitle").textContent = title;
      $("#drawerSubtitle").textContent = subtitle;
      $("#drawerBody").innerHTML = html;
      drawer.classList.add("open");
      drawerBackdrop.classList.add("open");
    }

    function closeDrawer(){
      drawer.classList.remove("open");
      drawerBackdrop.classList.remove("open");
    }

    function openModal(title, subtitle, body, foot){
      $("#modalTitle").textContent = title;
      $("#modalSubtitle").textContent = subtitle;
      $("#modalBody").innerHTML = body;
      $("#modalFoot").innerHTML = foot;
      modal.classList.add("open");
      modalBackdrop.classList.add("open");
    }

    function closeModal(){
      modal.classList.remove("open");
      modalBackdrop.classList.remove("open");
    }

    function auditBlock(action, status = "Aguardando confirmação"){
      return `
        <div class="audit">
          <strong>Trilha de auditoria simulada</strong><br>
          Ação: ${action}<br>
          Vínculo: Serviço DEMO-SRV-171 · Portal PTL-171-DEMO<br>
          Permissão: cliente externo autorizado · Fonte: objeto liberado<br>
          Status: ${status}<br>
          Registro: AUD-171-${Math.floor(100 + Math.random()*899)}
        </div>
      `;
    }

    $("#openSidebar").addEventListener("click", () => sidebar.classList.toggle("open"));
    $("#closeDrawer").addEventListener("click", closeDrawer);
    drawerBackdrop.addEventListener("click", closeDrawer);
    $("#closeModal").addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", closeModal);

    $("#continueFlow").addEventListener("click", () => {
      openDrawer(
        "Continuar etapa",
        "Confirmação de recebimento antes da liberação documental.",
        `
          <div class="context-card">
            <h3>Etapa atual</h3>
            <div class="kv"><span>Cliente</span><span>Cliente Demo Participações Ltda.</span></div>
            <div class="kv"><span>Serviço</span><span>Consultoria empresarial demonstrativa</span></div>
            <div class="kv"><span>Status</span><span>Aguardando confirmação de recebimento</span></div>
            <div class="kv"><span>Próxima etapa</span><span>Enviar contrato fictício para revisão</span></div>
          </div>
          ${auditBlock("Continuar etapa do portal")}
          <button class="primary-btn" style="width:100%" onclick="confirmDrawerAction('Etapa confirmada. O envio documental foi liberado visualmente neste protótipo.')">Confirmar e liberar próxima etapa</button>
        `
      );
    });

    $("#uploadDoc").addEventListener("click", () => {
      openDrawer(
        "Enviar documento",
        "Upload seguro com classificação e vínculo obrigatório.",
        `
          <div class="form-grid">
            <div class="field">
              <label>Tipo de documento</label>
              <select>
                <option>Contrato fictício para revisão</option>
                <option>Procuração demonstrativa</option>
                <option>Comprovante societário demo</option>
              </select>
            </div>
            <div class="field">
              <label>Arquivo</label>
              <input type="file">
            </div>
            <div class="field">
              <label>Observação para o escritório</label>
              <textarea placeholder="Descreva o contexto do documento, sem inserir dados sensíveis desnecessários."></textarea>
            </div>
          </div>
          ${auditBlock("Upload seguro de documento", "Em validação")}
          <button class="primary-btn" style="width:100%" onclick="confirmDrawerAction('Documento enviado para validação visual. Nenhum arquivo real foi transmitido.')">Enviar para validação</button>
        `
      );
    });

    $("#scheduleMeeting").addEventListener("click", () => {
      openModal(
        "Agendar reunião",
        "Escolha uma janela demonstrativa. O agendamento exige confirmação humana.",
        `
          <div class="form-grid">
            <div class="field">
              <label>Assunto</label>
              <input value="Dúvidas sobre documentos do serviço DEMO-SRV-171">
            </div>
            <div class="field">
              <label>Janela preferencial</label>
              <select>
                <option>24/06/2026 · 10:00 às 10:30</option>
                <option>24/06/2026 · 16:00 às 16:30</option>
                <option>25/06/2026 · 11:00 às 11:30</option>
              </select>
            </div>
            <div class="field">
              <label>Participantes</label>
              <input value="contato@cliente-demo.test; responsavel@legalos-demo.test">
            </div>
          </div>
          ${auditBlock("Solicitação de reunião")}
        `,
        `
          <button class="ghost-btn" onclick="closeModal()">Cancelar</button>
          <button class="primary-btn" onclick="modalDone('Solicitação de reunião registrada com status aguardando aprovação.')">Solicitar horário</button>
        `
      );
    });

    $("#sendQuestion").addEventListener("click", () => {
      const text = $("#messageText").value.trim();
      openModal(
        "Enviar dúvida",
        "Prévia de envio com validação de vínculo, permissão e auditoria.",
        `
          <div class="context-card">
            <h3>Mensagem</h3>
            <p class="hint">${text ? text.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c])) : "Mensagem vazia. Escreva uma dúvida antes de confirmar."}</p>
          </div>
          ${auditBlock("Enviar dúvida básica", "Dry-run concluído")}
        `,
        `
          <button class="ghost-btn" onclick="closeModal()">Revisar</button>
          <button class="primary-btn" ${text ? "" : "disabled"} onclick="appendMessage()">Confirmar envio</button>
        `
      );
    });

    window.appendMessage = function(){
      const text = $("#messageText").value.trim();
      if(!text) return;
      const article = document.createElement("article");
      article.className = "msg client";
      article.innerHTML = `
        <p>${text.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]))}</p>
        <footer>
          <span>Cliente Demo</span>
          <span>Fonte: portal externo</span>
          <span>Agora · auditoria AUD-171-MSG</span>
        </footer>
      `;
      $("#messages").appendChild(article);
      $("#messageText").value = "";
      closeModal();
      toast("Mensagem registrada no painel com auditoria visível.");
    };

    $("#attachMessageDoc").addEventListener("click", () => $("#uploadDoc").click());

    $("#confirmReceipt").addEventListener("click", () => {
      openModal(
        "Confirmar recebimento",
        "Esta ação registra ciência do cliente e libera a próxima etapa permitida.",
        `
          <div class="context-card">
            <h3>Confirmação</h3>
            <div class="kv"><span>Objeto</span><span>Orientação inicial demonstrativa</span></div>
            <div class="kv"><span>Vínculo</span><span>Serviço DEMO-SRV-171</span></div>
            <div class="kv"><span>Usuário</span><span>Cliente Demo · contato@cliente-demo.test</span></div>
            <div class="kv"><span>Efeito</span><span>Libera upload documental autorizado</span></div>
          </div>
          ${auditBlock("Confirmar recebimento", "Pendente de clique final")}
        `,
        `
          <button class="ghost-btn" onclick="closeModal()">Cancelar</button>
          <button class="primary-btn" onclick="modalDone('Recebimento confirmado. A próxima etapa foi atualizada no portal.')">Confirmar recebimento</button>
        `
      );
    });

    $("#batchConfirm").addEventListener("click", () => {
      openModal(
        "Confirmar recebimento em lote",
        "Confirma apenas itens visíveis e autorizados neste portal.",
        `
          <div class="doc-list">
            <div class="doc"><div class="doc-icon">PDF</div><div><strong>Proposta jurídica demonstrativa.pdf</strong><span>Status: visível · permitido</span></div></div>
            <div class="doc"><div class="doc-icon">INV</div><div><strong>Fatura demonstrativa 000171.pdf</strong><span>Status: visível · permitido</span></div></div>
          </div>
          ${auditBlock("Confirmação em lote de documentos")}
        `,
        `
          <button class="ghost-btn" onclick="closeModal()">Cancelar</button>
          <button class="primary-btn" onclick="modalDone('Recebimento em lote confirmado para documentos permitidos.')">Confirmar lote</button>
        `
      );
    });

    $$(".doc [data-download]").forEach(btn => {
      btn.addEventListener("click", () => {
        const name = btn.getAttribute("data-download");
        openDrawer(
          "Baixar documento",
          "Download simulado com controle de permissão e registro.",
          `
            <div class="context-card">
              <h3>${name}</h3>
              <div class="kv"><span>Permissão</span><span>Download liberado para cliente externo</span></div>
              <div class="kv"><span>Fonte</span><span>Objeto documental autorizado no portal</span></div>
              <div class="kv"><span>Restrição</span><span>Sem comentários internos ou metadados estratégicos</span></div>
            </div>
            ${auditBlock("Baixar documento: " + name, "Pronto para download simulado")}
            <button class="primary-btn" style="width:100%" onclick="confirmDrawerAction('Download simulado registrado. Nenhum arquivo real foi baixado.')">Registrar download</button>
          `
        );
      });
    });

    $("#sendSpecificDoc").addEventListener("click", () => $("#uploadDoc").click());

    $("#openPreview").addEventListener("click", () => {
      openDrawer(
        "Preview da conversa",
        "Leitura externa do tópico selecionado, com dados internos ocultos.",
        `
          <div class="context-card">
            <h3>Orientação inicial</h3>
            <div class="kv"><span>Tipo</span><span>Mensagem básica</span></div>
            <div class="kv"><span>Objeto vinculado</span><span>Serviço DEMO-SRV-171</span></div>
            <div class="kv"><span>Status</span><span>Aguardando confirmação</span></div>
            <div class="kv"><span>Visibilidade</span><span>Cliente externo, signatário e contato autorizado</span></div>
          </div>
          <div class="context-card security">
            <h3>Ocultações aplicadas</h3>
            <p>Estratégia, anotações internas, pauta de equipe, checklist jurídico e comentários privados não aparecem no portal.</p>
          </div>
          ${auditBlock("Abrir preview lateral")}
        `
      );
    });

    $("#aiSummary").addEventListener("click", () => {
      openDrawer(
        "Resumo da IA contextual",
        "Análise restrita a mensagens liberadas, sem envio automático.",
        `
          <div class="context-card ai-card">
            <h3>Resumo auditável</h3>
            <p class="hint">A conversa contém uma dúvida básica sobre documentos necessários. Não há pedido financeiro, estratégia processual ou dado sensível aparente no trecho visível.</p>
          </div>
          <div class="context-card">
            <h3>Recomendação</h3>
            <p class="hint">Responder com lista objetiva de documentos permitidos e reforçar que documentos confidenciais devem ser enviados pelo botão “Enviar documento”.</p>
          </div>
          ${auditBlock("Análise de IA contextual", "Gerada; exige aprovação humana")}
          <button class="primary-btn" style="width:100%" onclick="confirmDrawerAction('Resumo da IA marcado como revisado. Nenhuma mensagem foi enviada automaticamente.')">Marcar como revisado</button>
        `
      );
    });

    $("#newAction").addEventListener("click", () => {
      openDrawer(
        "Nova ação autorizada",
        "Atalhos permitidos para o portal externo.",
        `
          <button class="ghost-btn" style="width:100%" onclick="document.getElementById('uploadDoc').click()">Enviar documento</button>
          <button class="ghost-btn" style="width:100%" onclick="document.getElementById('scheduleMeeting').click()">Agendar reunião</button>
          <button class="ghost-btn" style="width:100%" onclick="document.getElementById('confirmReceipt').click()">Confirmar recebimento</button>
          <button class="ghost-btn" style="width:100%" onclick="document.getElementById('sendQuestion').click()">Enviar dúvida</button>
          ${auditBlock("Abrir menu Novo")}
        `
      );
    });

    $("#notifications").addEventListener("click", () => {
      openDrawer(
        "Notificações",
        "Avisos externos permitidos para o usuário atual.",
        `
          <div class="context-card"><h3>Confirmação pendente</h3><p class="hint">Orientação inicial aguarda ciência do cliente.</p></div>
          <div class="context-card"><h3>Documento aguardado</h3><p class="hint">Contrato fictício para revisão ainda não foi enviado.</p></div>
          <div class="context-card"><h3>Segurança</h3><p class="hint">Sessão temporária com 2FA ativo.</p></div>
        `
      );
    });

    $("#automationQueue").addEventListener("click", () => {
      openDrawer(
        "Fila de automações",
        "Automações simuladas que não executam sem confirmação.",
        `
          <div class="context-card"><h3>Lembrete de recebimento</h3><p class="hint">Status: aguardando aprovação humana.</p></div>
          <div class="context-card"><h3>Classificação de mensagem</h3><p class="hint">Status: dry-run concluído.</p></div>
          <div class="context-card"><h3>Sincronização de assinatura</h3><p class="hint">Status: integração pendente.</p></div>
          ${auditBlock("Consultar fila de automações", "Somente leitura")}
        `
      );
    });

    $("#integrationStatus").addEventListener("click", () => {
      openDrawer(
        "Status de integrações",
        "Situação demonstrativa das integrações externas.",
        `
          <div class="context-card"><h3>Portal seguro</h3><span class="badge green">Operacional</span><p class="hint" style="margin-top:8px">Links e sessões temporárias ativos.</p></div>
          <div class="context-card"><h3>Assinatura eletrônica demo</h3><span class="badge yellow">Pendente</span><p class="hint" style="margin-top:8px">Aguardando sincronização para liberar assinatura.</p></div>
          <div class="context-card"><h3>Faturas demo</h3><span class="badge green">Operacional</span><p class="hint" style="margin-top:8px">Somente valores permitidos são exibidos.</p></div>
        `
      );
    });

    $("#aiButton").addEventListener("click", () => $("#aiSummary").click());
    $("#refreshContext").addEventListener("click", () => toast("Contexto atualizado visualmente com a última trilha de auditoria."));
    $("#retryLoad").addEventListener("click", () => toast("Nova tentativa registrada. Estado recuperado para 'Com dados'."));

    window.confirmDrawerAction = function(message){
      closeDrawer();
      toast(message);
    };

    window.modalDone = function(message){
      closeModal();
      toast(message);
    };

    $$(".tab").forEach(tab => {
      tab.addEventListener("click", () => {
        $$(".tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const filter = tab.dataset.filter;
        const threads = $$(".thread", $("#threadList"));
        threads.forEach(t => {
          if(filter === "all") t.hidden = t.dataset.kind === "empty";
          else if(filter === "noresult") t.hidden = t.dataset.kind !== "empty";
          else t.hidden = t.dataset.kind !== filter;
        });
      });
    });

    $$(".thread").forEach(thread => {
      thread.addEventListener("click", () => {
        if(thread.dataset.kind === "empty") return;
        $$(".thread").forEach(t => t.classList.remove("active"));
        thread.classList.add("active");
        const title = thread.dataset.thread;
        $("#conversationTitle").textContent = title;
        const kind = thread.dataset.kind;
        const link = kind === "document" ? "Documento DOC-DEMO-171" : kind === "invoice" ? "Fatura FAT-DEMO-171" : "Serviço DEMO-SRV-171";
        $("#conversationMeta").textContent = `Fonte: Portal externo · Vínculo: ${link} · Permissão: cliente autorizado`;

        const officeText = kind === "document"
          ? "Para continuar, envie o contrato fictício para revisão pelo botão seguro. O arquivo será classificado antes de aparecer para a equipe."
          : kind === "invoice"
          ? "A fatura demonstrativa está disponível somente para visualização externa. Não há cobrança real neste protótipo."
          : "A orientação inicial demonstrativa já está disponível. Confirme o recebimento para liberar a próxima etapa.";

        $("#messages").innerHTML = `
          <article class="msg system">
            <p>Esta conversa mostra apenas dados liberados para o portal. Comentários internos, estratégia jurídica e tarefas do escritório ficam ocultos.</p>
            <footer><span>Auditoria: SYS-171-${kind}</span><span>Status: visível ao cliente</span></footer>
          </article>
          <article class="msg office">
            <p>${officeText}</p>
            <footer><span>Equipe Empresarial Demo</span><span>Fonte: mensagem liberada</span><span>22/06/2026</span></footer>
          </article>
        `;
      });
    });

    $$(".state-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        $$(".state-btn").forEach(b => b.classList.remove("active"));
        $$(".state-view").forEach(v => v.classList.remove("active"));
        btn.classList.add("active");
        $("#state-" + btn.dataset.state).classList.add("active");
      });
    });

    $("#globalSearch").addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      $$(".thread").forEach(t => {
        if(t.dataset.kind === "empty") return;
        t.hidden = q && !t.textContent.toLowerCase().includes(q);
      });
    });

    $("#mobContinue").addEventListener("click", () => $("#continueFlow").click());
    $("#mobMessage").addEventListener("click", () => $("#messageText").focus());
    $("#mobDocs").addEventListener("click", () => $("#uploadDoc").click());
    $("#mobSecurity").addEventListener("click", () => {
      openDrawer(
        "Segurança do portal",
        "Aviso de confidencialidade e controle do link externo.",
        `
          <div class="context-card security">
            <h3>Link controlado</h3>
            <p>Este link é temporário, individual e registra ações relevantes. Não encaminhe para terceiros.</p>
          </div>
          <div class="context-card">
            <h3>Dados ocultos</h3>
            <p class="hint">Estratégia jurídica, comentários internos, tarefas, conflitos detalhados e documentos restritos não são exibidos.</p>
          </div>
          ${auditBlock("Abrir aviso de segurança", "Somente leitura")}
        `
      );
    });

    document.addEventListener("keydown", (e) => {
      if(e.key === "Escape"){
        closeDrawer();
        closeModal();
        sidebar.classList.remove("open");
      }
    });
  </script>
</body>
</html>
```
