URL: https://chatgpt.com/c/6a398013-1108-83e9-aa4e-93f18a054d73
TITLE: Portal Visualização Faturas
NUMBER: 170
SLUG: portal-visualizacao-de-faturas

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS — Portal do Cliente / Visualização de faturas</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1627;
      --panel:#101c2f;
      --panel-2:#13223a;
      --panel-3:#0d1829;
      --line:rgba(255,255,255,.10);
      --line-2:rgba(197,160,33,.32);
      --text:#eef4ff;
      --muted:#9fb0c8;
      --muted-2:#71839c;
      --gold:#c5a021;
      --gold-2:#e0c15e;
      --blue:#3a8cff;
      --blue-2:#7cb3ff;
      --green:#38d48a;
      --yellow:#ffc857;
      --red:#ff6b6b;
      --purple:#a78bfa;
      --shadow:0 24px 70px rgba(0,0,0,.34);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:286px;
      --topbar:76px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{
      margin:0;
      min-height:100vh;
      font-family:var(--font);
      background:
        radial-gradient(circle at 14% 0%, rgba(58,140,255,.16), transparent 34%),
        radial-gradient(circle at 86% 10%, rgba(197,160,33,.14), transparent 30%),
        linear-gradient(135deg, #06101d 0%, #081323 46%, #040b14 100%);
      color:var(--text);
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}

    .app{
      min-height:100vh;
      display:grid;
      grid-template-columns:var(--sidebar) minmax(0,1fr);
      grid-template-rows:var(--topbar) minmax(0,1fr);
    }

    .sidebar{
      grid-row:1 / span 2;
      background:linear-gradient(180deg, rgba(8,17,31,.98), rgba(7,14,25,.96));
      border-right:1px solid var(--line);
      padding:22px 16px;
      position:sticky;
      top:0;
      height:100vh;
      overflow:auto;
      z-index:20;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:8px 10px 22px;
      border-bottom:1px solid var(--line);
      margin-bottom:18px;
    }

    .brand-mark{
      width:42px;
      height:42px;
      border-radius:14px;
      background:
        linear-gradient(135deg, rgba(197,160,33,.95), rgba(58,140,255,.65)),
        linear-gradient(135deg,#1a2b46,#0b1627);
      box-shadow:0 10px 24px rgba(197,160,33,.14);
      position:relative;
      flex:0 0 auto;
    }

    .brand-mark:after{
      content:"";
      position:absolute;
      inset:10px;
      border:1px solid rgba(255,255,255,.78);
      border-radius:9px;
    }

    .brand-title{
      display:flex;
      flex-direction:column;
      line-height:1.05;
    }

    .brand-title strong{
      letter-spacing:.08em;
      font-size:15px;
    }

    .brand-title span{
      color:var(--muted);
      font-size:12px;
      margin-top:4px;
    }

    .side-section{
      margin:18px 0 10px;
      color:var(--muted-2);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.14em;
      padding:0 10px;
    }

    .nav{
      display:flex;
      flex-direction:column;
      gap:4px;
    }

    .nav-item{
      border:1px solid transparent;
      border-radius:13px;
      padding:10px 11px;
      color:#b8c5d8;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      transition:.18s ease;
    }

    .nav-item:hover{
      background:rgba(255,255,255,.04);
      color:var(--text);
    }

    .nav-left{
      display:flex;
      align-items:center;
      gap:10px;
      min-width:0;
    }

    .nav-dot{
      width:8px;
      height:8px;
      border-radius:50%;
      background:rgba(255,255,255,.24);
      box-shadow:0 0 0 4px rgba(255,255,255,.03);
      flex:0 0 auto;
    }

    .nav-item.active{
      background:linear-gradient(135deg, rgba(197,160,33,.16), rgba(58,140,255,.10));
      border-color:rgba(197,160,33,.30);
      color:#fff;
    }

    .nav-item.active .nav-dot{
      background:var(--gold);
      box-shadow:0 0 0 4px rgba(197,160,33,.12);
    }

    .nav-badge{
      color:var(--muted);
      font-size:11px;
      border:1px solid var(--line);
      padding:2px 6px;
      border-radius:999px;
      flex:0 0 auto;
    }

    .secure-card{
      margin-top:18px;
      border:1px solid rgba(56,212,138,.18);
      background:linear-gradient(135deg, rgba(56,212,138,.07), rgba(255,255,255,.03));
      border-radius:16px;
      padding:14px;
    }

    .secure-card strong{
      display:block;
      font-size:13px;
      margin-bottom:5px;
    }

    .secure-card p{
      margin:0;
      color:var(--muted);
      font-size:12px;
      line-height:1.5;
    }

    .topbar{
      grid-column:2;
      position:sticky;
      top:0;
      z-index:15;
      height:var(--topbar);
      border-bottom:1px solid var(--line);
      background:rgba(7,17,31,.82);
      backdrop-filter:blur(18px);
      display:flex;
      align-items:center;
      gap:14px;
      padding:14px 22px;
    }

    .mobile-menu{
      display:none;
      width:42px;
      height:42px;
      border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:var(--text);
    }

    .search{
      flex:1;
      display:flex;
      align-items:center;
      gap:10px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      height:46px;
      border-radius:14px;
      padding:0 14px;
      min-width:160px;
    }

    .search span{color:var(--muted)}
    .search input{
      width:100%;
      border:0;
      outline:0;
      background:transparent;
      color:var(--text);
    }

    .search input::placeholder{color:#6f819a}

    .top-actions{
      display:flex;
      align-items:center;
      gap:9px;
      flex:0 0 auto;
    }

    .icon-btn,.primary-btn,.secondary-btn,.danger-btn,.ghost-btn{
      border:1px solid var(--line);
      color:var(--text);
      border-radius:13px;
      min-height:40px;
      padding:0 13px;
      background:rgba(255,255,255,.045);
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      transition:.18s ease;
      white-space:nowrap;
    }

    .icon-btn{
      width:42px;
      padding:0;
      position:relative;
    }

    .icon-btn:hover,.secondary-btn:hover,.ghost-btn:hover{
      background:rgba(255,255,255,.08);
      border-color:rgba(255,255,255,.18);
    }

    .primary-btn{
      border-color:rgba(197,160,33,.48);
      background:linear-gradient(135deg, rgba(197,160,33,.94), rgba(161,122,16,.92));
      color:#10151f;
      font-weight:800;
      box-shadow:0 12px 24px rgba(197,160,33,.18);
    }

    .primary-btn:hover{
      transform:translateY(-1px);
      box-shadow:0 18px 34px rgba(197,160,33,.22);
    }

    .secondary-btn.blue{
      border-color:rgba(58,140,255,.36);
      background:rgba(58,140,255,.12);
      color:#d9eaff;
    }

    .danger-btn{
      border-color:rgba(255,107,107,.34);
      background:rgba(255,107,107,.10);
      color:#ffd7d7;
    }

    .ghost-btn{
      color:var(--muted);
      background:transparent;
    }

    .timer-pill{
      height:40px;
      border:1px solid rgba(58,140,255,.28);
      background:rgba(58,140,255,.08);
      border-radius:999px;
      display:flex;
      align-items:center;
      gap:8px;
      padding:0 13px;
      color:#cfe2ff;
      font-size:13px;
    }

    .dot-live{
      width:8px;
      height:8px;
      border-radius:50%;
      background:var(--green);
      box-shadow:0 0 0 5px rgba(56,212,138,.12);
    }

    .notice-dot{
      position:absolute;
      top:8px;
      right:8px;
      width:8px;
      height:8px;
      border-radius:50%;
      background:var(--gold);
    }

    .user-chip{
      display:flex;
      align-items:center;
      gap:9px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:14px;
      padding:6px 10px 6px 6px;
      min-height:42px;
    }

    .avatar{
      width:30px;
      height:30px;
      border-radius:10px;
      background:linear-gradient(135deg, #223a61, #c5a021);
      display:grid;
      place-items:center;
      color:#fff;
      font-size:12px;
      font-weight:800;
    }

    .user-chip div{
      display:flex;
      flex-direction:column;
      line-height:1.1;
    }

    .user-chip strong{font-size:12px}
    .user-chip span{font-size:11px;color:var(--muted)}

    main{
      grid-column:2;
      padding:24px;
      min-width:0;
    }

    .breadcrumb{
      display:flex;
      gap:8px;
      align-items:center;
      color:var(--muted);
      font-size:13px;
      margin-bottom:16px;
      flex-wrap:wrap;
    }

    .breadcrumb strong{color:var(--text);font-weight:650}

    .page-header{
      border:1px solid var(--line);
      background:
        linear-gradient(135deg, rgba(255,255,255,.055), rgba(255,255,255,.025)),
        radial-gradient(circle at 100% 0%, rgba(197,160,33,.14), transparent 28%);
      box-shadow:var(--shadow);
      border-radius:24px;
      padding:20px;
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:18px;
      margin-bottom:18px;
    }

    .title-block h1{
      margin:0;
      font-size:28px;
      line-height:1.15;
      letter-spacing:-.03em;
    }

    .title-block p{
      margin:8px 0 0;
      color:var(--muted);
      max-width:870px;
      line-height:1.5;
    }

    .badges{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      margin-top:14px;
    }

    .badge{
      display:inline-flex;
      align-items:center;
      gap:7px;
      border-radius:999px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#d9e4f5;
      font-size:12px;
      padding:7px 10px;
      white-space:nowrap;
    }

    .badge.gold{border-color:rgba(197,160,33,.34);background:rgba(197,160,33,.10);color:#ffe69c}
    .badge.green{border-color:rgba(56,212,138,.26);background:rgba(56,212,138,.08);color:#b8ffd8}
    .badge.blue{border-color:rgba(58,140,255,.30);background:rgba(58,140,255,.10);color:#d9eaff}
    .badge.yellow{border-color:rgba(255,200,87,.30);background:rgba(255,200,87,.10);color:#ffe2a1}
    .badge.red{border-color:rgba(255,107,107,.30);background:rgba(255,107,107,.10);color:#ffd4d4}
    .badge.purple{border-color:rgba(167,139,250,.30);background:rgba(167,139,250,.10);color:#eadfff}
    .badge.masked{filter:saturate(.85);opacity:.92}

    .header-actions{
      display:flex;
      align-items:flex-start;
      justify-content:flex-end;
      gap:10px;
      flex-wrap:wrap;
    }

    .grid{
      display:grid;
      grid-template-columns:minmax(0,1.45fr) 400px;
      gap:18px;
      align-items:start;
    }

    .panel{
      border:1px solid var(--line);
      background:linear-gradient(180deg, rgba(16,28,47,.92), rgba(10,18,31,.92));
      border-radius:var(--radius);
      box-shadow:0 18px 55px rgba(0,0,0,.20);
      min-width:0;
    }

    .panel-header{
      padding:16px 16px 12px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:14px;
      align-items:flex-start;
    }

    .panel-title{
      min-width:0;
    }

    .panel-title h2{
      margin:0;
      font-size:16px;
      letter-spacing:-.01em;
    }

    .panel-title p{
      margin:5px 0 0;
      color:var(--muted);
      font-size:13px;
      line-height:1.45;
    }

    .panel-body{
      padding:16px;
    }

    .summary-grid{
      display:grid;
      grid-template-columns:repeat(4, minmax(0,1fr));
      gap:12px;
    }

    .summary-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:14px;
      min-width:0;
    }

    .summary-card label{
      display:block;
      color:var(--muted-2);
      font-size:11px;
      letter-spacing:.08em;
      text-transform:uppercase;
      margin-bottom:9px;
    }

    .summary-card strong{
      display:block;
      font-size:18px;
      letter-spacing:-.02em;
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }

    .summary-card span{
      display:block;
      margin-top:6px;
      color:var(--muted);
      font-size:12px;
      line-height:1.35;
    }

    .tabs{
      display:flex;
      gap:7px;
      flex-wrap:wrap;
      border-bottom:1px solid var(--line);
      padding:0 16px;
    }

    .tab{
      border:0;
      color:var(--muted);
      background:transparent;
      padding:13px 10px;
      border-bottom:2px solid transparent;
      font-weight:700;
      font-size:13px;
    }

    .tab.active{
      color:#fff;
      border-bottom-color:var(--gold);
    }

    .tab-content{display:none}
    .tab-content.active{display:block}

    .toolbar{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      margin-bottom:12px;
      flex-wrap:wrap;
    }

    .filters{
      display:flex;
      gap:8px;
      align-items:center;
      flex-wrap:wrap;
    }

    .filter{
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:var(--text);
      border-radius:12px;
      height:38px;
      padding:0 10px;
      outline:0;
    }

    select.filter option{background:#101c2f;color:#fff}

    .mini-input{
      width:220px;
      max-width:100%;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:var(--text);
      border-radius:12px;
      height:38px;
      padding:0 12px;
      outline:0;
    }

    .invoice-list{
      display:flex;
      flex-direction:column;
      gap:10px;
    }

    .invoice-row{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:13px;
      display:grid;
      grid-template-columns:auto minmax(0,1fr) auto;
      gap:12px;
      align-items:center;
      transition:.18s ease;
    }

    .invoice-row:hover{
      border-color:rgba(58,140,255,.32);
      background:rgba(58,140,255,.055);
    }

    .invoice-row.selected{
      border-color:rgba(197,160,33,.46);
      background:linear-gradient(135deg, rgba(197,160,33,.11), rgba(58,140,255,.05));
    }

    .check{
      width:18px;
      height:18px;
      accent-color:var(--gold);
    }

    .invoice-main{
      min-width:0;
    }

    .invoice-main strong{
      display:flex;
      align-items:center;
      gap:8px;
      flex-wrap:wrap;
      font-size:14px;
    }

    .invoice-main p{
      margin:5px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.4;
    }

    .invoice-meta{
      text-align:right;
      display:flex;
      flex-direction:column;
      gap:6px;
      align-items:flex-end;
    }

    .invoice-meta strong{
      font-size:15px;
    }

    .row-actions{
      display:flex;
      gap:7px;
      align-items:center;
      justify-content:flex-end;
    }

    .tiny-btn{
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:#dce8fa;
      border-radius:10px;
      height:32px;
      padding:0 9px;
      font-size:12px;
      display:inline-flex;
      align-items:center;
      gap:6px;
    }

    .tiny-btn:hover{background:rgba(255,255,255,.08)}
    .tiny-btn.gold{border-color:rgba(197,160,33,.34);background:rgba(197,160,33,.10);color:#ffe7a7}
    .tiny-btn.blue{border-color:rgba(58,140,255,.34);background:rgba(58,140,255,.10);color:#dbeaff}

    .status-dot{
      width:8px;
      height:8px;
      border-radius:50%;
      display:inline-block;
    }
    .s-paid{background:var(--green)}
    .s-open{background:var(--yellow)}
    .s-review{background:var(--purple)}
    .s-error{background:var(--red)}
    .s-info{background:var(--blue)}

    .timeline{
      display:flex;
      flex-direction:column;
      gap:0;
    }

    .timeline-item{
      display:grid;
      grid-template-columns:24px minmax(0,1fr);
      gap:10px;
      padding:0 0 16px;
      position:relative;
    }

    .timeline-item:not(:last-child):before{
      content:"";
      position:absolute;
      left:11px;
      top:26px;
      bottom:0;
      width:1px;
      background:rgba(255,255,255,.12);
    }

    .timeline-pin{
      width:22px;
      height:22px;
      border-radius:50%;
      border:1px solid rgba(255,255,255,.16);
      background:#13223a;
      display:grid;
      place-items:center;
      z-index:1;
    }

    .timeline-pin:after{
      content:"";
      width:7px;
      height:7px;
      border-radius:50%;
      background:var(--gold);
    }

    .timeline-content{
      border:1px solid var(--line);
      background:rgba(255,255,255,.032);
      border-radius:14px;
      padding:12px;
    }

    .timeline-content strong{
      display:block;
      font-size:13px;
    }

    .timeline-content p{
      margin:5px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.45;
    }

    .timeline-content small{
      color:var(--muted-2);
      display:block;
      margin-top:8px;
    }

    .context{
      position:sticky;
      top:calc(var(--topbar) + 18px);
      display:flex;
      flex-direction:column;
      gap:18px;
    }

    .client-card{
      display:grid;
      grid-template-columns:auto minmax(0,1fr);
      gap:12px;
      align-items:center;
      margin-bottom:14px;
    }

    .client-logo{
      width:48px;
      height:48px;
      border-radius:16px;
      background:linear-gradient(135deg, rgba(58,140,255,.85), rgba(197,160,33,.85));
      display:grid;
      place-items:center;
      font-weight:900;
      color:#08111f;
    }

    .client-card h3{
      margin:0;
      font-size:16px;
    }

    .client-card p{
      margin:4px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.4;
    }

    .detail-list{
      display:flex;
      flex-direction:column;
      gap:10px;
    }

    .detail{
      border:1px solid var(--line);
      background:rgba(255,255,255,.03);
      border-radius:13px;
      padding:10px;
      display:flex;
      justify-content:space-between;
      gap:10px;
      align-items:flex-start;
    }

    .detail span{
      color:var(--muted);
      font-size:12px;
    }

    .detail strong{
      text-align:right;
      font-size:12px;
      color:#f5f8ff;
      max-width:210px;
    }

    .action-stage{
      border:1px solid rgba(197,160,33,.27);
      background:linear-gradient(135deg, rgba(197,160,33,.11), rgba(255,255,255,.03));
      border-radius:16px;
      padding:14px;
    }

    .action-stage h3{
      margin:0;
      font-size:15px;
    }

    .action-stage p{
      color:var(--muted);
      font-size:13px;
      line-height:1.45;
      margin:7px 0 12px;
    }

    .security-alert{
      border:1px solid rgba(56,212,138,.22);
      background:rgba(56,212,138,.07);
      border-radius:16px;
      padding:14px;
    }

    .security-alert h3{
      margin:0 0 7px;
      font-size:14px;
      color:#c9ffe1;
    }

    .security-alert p{
      margin:0;
      color:#afc9bd;
      font-size:12px;
      line-height:1.5;
    }

    .documents{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:10px;
    }

    .doc-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.032);
      border-radius:15px;
      padding:12px;
      min-width:0;
    }

    .doc-card strong{
      display:block;
      font-size:13px;
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }

    .doc-card p{
      margin:6px 0 10px;
      color:var(--muted);
      font-size:12px;
      line-height:1.35;
    }

    .messages{
      display:flex;
      flex-direction:column;
      gap:10px;
    }

    .message{
      border:1px solid var(--line);
      background:rgba(255,255,255,.032);
      border-radius:15px;
      padding:12px;
    }

    .message-head{
      display:flex;
      justify-content:space-between;
      gap:8px;
      margin-bottom:7px;
      color:var(--muted);
      font-size:12px;
    }

    .message p{
      margin:0;
      color:#dbe6f8;
      font-size:13px;
      line-height:1.45;
    }

    .ai-box{
      border:1px solid rgba(167,139,250,.28);
      background:linear-gradient(135deg, rgba(167,139,250,.10), rgba(58,140,255,.05));
      border-radius:16px;
      padding:14px;
    }

    .ai-box h3{
      margin:0 0 8px;
      font-size:14px;
      color:#eadfff;
    }

    .ai-box p{
      margin:0;
      color:#c8bfdc;
      font-size:12px;
      line-height:1.5;
    }

    .state-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:10px;
    }

    .state-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.032);
      border-radius:15px;
      padding:12px;
      min-height:96px;
    }

    .state-card strong{
      display:block;
      font-size:13px;
      margin-bottom:6px;
    }

    .state-card p{
      margin:0;
      color:var(--muted);
      font-size:12px;
      line-height:1.4;
    }

    .skeleton-lines{
      display:flex;
      flex-direction:column;
      gap:8px;
      margin-top:9px;
    }

    .sk{
      height:9px;
      border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.14), rgba(255,255,255,.06));
      background-size:220% 100%;
      animation:shimmer 1.4s infinite;
    }

    .sk.short{width:58%}
    .sk.mid{width:78%}

    @keyframes shimmer{
      0%{background-position:180% 0}
      100%{background-position:-180% 0}
    }

    .empty-state,.no-result-state,.error-state,.permission-state,.pending-state,.dry-state,.approval-state{
      display:none;
      border:1px dashed rgba(255,255,255,.18);
      background:rgba(255,255,255,.03);
      border-radius:16px;
      padding:18px;
      margin-top:12px;
    }

    .state-visible{display:block}

    .empty-state h3,.no-result-state h3,.error-state h3,.permission-state h3,.pending-state h3,.dry-state h3,.approval-state h3{
      margin:0 0 7px;
      font-size:15px;
    }

    .empty-state p,.no-result-state p,.error-state p,.permission-state p,.pending-state p,.dry-state p,.approval-state p{
      margin:0 0 12px;
      color:var(--muted);
      font-size:13px;
      line-height:1.5;
    }

    .bottom-bar{
      position:fixed;
      left:calc(var(--sidebar) + 24px);
      right:24px;
      bottom:18px;
      z-index:14;
      border:1px solid rgba(197,160,33,.28);
      background:rgba(9,17,30,.90);
      backdrop-filter:blur(18px);
      border-radius:18px;
      box-shadow:0 20px 70px rgba(0,0,0,.36);
      padding:12px;
      display:none;
      align-items:center;
      justify-content:space-between;
      gap:12px;
    }

    .bottom-bar.show{display:flex}

    .bottom-bar p{
      margin:0;
      color:var(--muted);
      font-size:13px;
    }

    .bottom-bar strong{color:#fff}

    .drawer-backdrop,.modal-backdrop{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.50);
      backdrop-filter:blur(4px);
      z-index:50;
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
      right:0;
      top:0;
      height:100vh;
      width:520px;
      max-width:100%;
      background:linear-gradient(180deg, #101c2f, #08111e);
      border-left:1px solid var(--line);
      box-shadow:-30px 0 90px rgba(0,0,0,.40);
      z-index:60;
      transform:translateX(105%);
      transition:.22s ease;
      display:flex;
      flex-direction:column;
    }

    .drawer.open{transform:translateX(0)}

    .drawer-header{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
    }

    .drawer-header h2{
      margin:0;
      font-size:18px;
    }

    .drawer-header p{
      margin:6px 0 0;
      color:var(--muted);
      font-size:13px;
      line-height:1.4;
    }

    .drawer-body{
      padding:18px;
      overflow:auto;
      flex:1;
    }

    .drawer-footer{
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      gap:10px;
      justify-content:flex-end;
      flex-wrap:wrap;
    }

    .close-btn{
      width:38px;
      height:38px;
      border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:#fff;
    }

    .audit-box{
      border:1px solid rgba(58,140,255,.24);
      background:rgba(58,140,255,.07);
      border-radius:14px;
      padding:12px;
      margin-top:12px;
    }

    .audit-box strong{
      display:block;
      font-size:13px;
      margin-bottom:8px;
      color:#d7e9ff;
    }

    .audit-box ul{
      margin:0;
      padding-left:17px;
      color:#adc5df;
      font-size:12px;
      line-height:1.65;
    }

    .form-grid{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:10px;
    }

    .field{
      display:flex;
      flex-direction:column;
      gap:6px;
      margin-bottom:10px;
    }

    .field label{
      color:var(--muted);
      font-size:12px;
    }

    .field input,.field textarea,.field select{
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:#fff;
      border-radius:12px;
      padding:10px 11px;
      outline:0;
      min-height:40px;
    }

    .field textarea{
      min-height:92px;
      resize:vertical;
    }

    .field select option{background:#101c2f;color:#fff}

    .modal{
      position:fixed;
      left:50%;
      top:50%;
      width:560px;
      max-width:calc(100% - 28px);
      transform:translate(-50%,-46%) scale(.96);
      opacity:0;
      pointer-events:none;
      background:linear-gradient(180deg, #101c2f, #08111e);
      border:1px solid var(--line);
      border-radius:20px;
      box-shadow:0 30px 100px rgba(0,0,0,.50);
      z-index:70;
      transition:.2s ease;
    }

    .modal.open{
      transform:translate(-50%,-50%) scale(1);
      opacity:1;
      pointer-events:auto;
    }

    .modal-header{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:14px;
    }

    .modal-header h2{margin:0;font-size:18px}
    .modal-header p{margin:6px 0 0;color:var(--muted);font-size:13px;line-height:1.4}
    .modal-body{padding:18px}
    .modal-footer{
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      gap:10px;
      justify-content:flex-end;
      flex-wrap:wrap;
    }

    .receipt{
      border:1px solid rgba(197,160,33,.28);
      background:rgba(197,160,33,.08);
      border-radius:16px;
      padding:14px;
    }

    .receipt h3{margin:0 0 10px;font-size:15px}
    .receipt-row{
      display:flex;
      justify-content:space-between;
      gap:10px;
      padding:8px 0;
      border-bottom:1px solid rgba(255,255,255,.08);
      font-size:13px;
    }
    .receipt-row:last-child{border-bottom:0}
    .receipt-row span{color:var(--muted)}
    .receipt-row strong{text-align:right}

    .toast-log{
      position:fixed;
      right:20px;
      bottom:20px;
      z-index:90;
      display:flex;
      flex-direction:column;
      gap:10px;
      pointer-events:none;
    }

    .toast{
      width:330px;
      max-width:calc(100vw - 40px);
      border:1px solid rgba(58,140,255,.28);
      background:rgba(12,23,39,.94);
      backdrop-filter:blur(14px);
      border-radius:15px;
      padding:12px;
      box-shadow:0 18px 50px rgba(0,0,0,.34);
      opacity:0;
      transform:translateY(10px);
      animation:toastIn .25s ease forwards, toastOut .25s ease 4.2s forwards;
    }

    .toast strong{display:block;font-size:13px;margin-bottom:4px}
    .toast p{margin:0;color:var(--muted);font-size:12px;line-height:1.4}

    @keyframes toastIn{to{opacity:1;transform:translateY(0)}}
    @keyframes toastOut{to{opacity:0;transform:translateY(8px)}}

    .mobile-portal-nav{
      display:none;
      position:fixed;
      left:12px;
      right:12px;
      bottom:12px;
      z-index:40;
      border:1px solid var(--line);
      background:rgba(8,17,31,.92);
      backdrop-filter:blur(16px);
      border-radius:20px;
      padding:8px;
      box-shadow:0 18px 60px rgba(0,0,0,.35);
    }

    .mobile-portal-nav button{
      flex:1;
      border:0;
      background:transparent;
      color:var(--muted);
      padding:8px 4px;
      border-radius:14px;
      font-size:11px;
      display:flex;
      flex-direction:column;
      align-items:center;
      gap:3px;
    }

    .mobile-portal-nav button.active{
      color:#fff;
      background:rgba(197,160,33,.12);
    }

    .hidden{display:none !important}

    @media (max-width:1180px){
      .app{
        grid-template-columns:88px minmax(0,1fr);
      }
      :root{--sidebar:88px}
      .sidebar{padding:18px 10px}
      .brand-title,.nav-item span.label,.nav-badge,.side-section,.secure-card{display:none}
      .brand{justify-content:center;padding:8px 0 18px}
      .nav-item{justify-content:center;padding:12px}
      .nav-left{gap:0}
      .grid{grid-template-columns:minmax(0,1fr)}
      .context{position:static}
      .summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .state-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    }

    @media (max-width:820px){
      .app{
        display:block;
      }
      :root{--sidebar:0px;--topbar:68px}
      .sidebar{
        position:fixed;
        inset:0 auto 0 0;
        width:286px;
        transform:translateX(-102%);
        transition:.2s ease;
        z-index:80;
      }
      body.sidebar-open .sidebar{transform:translateX(0)}
      .brand-title,.nav-item span.label,.nav-badge,.side-section,.secure-card{display:block}
      .nav-item{justify-content:space-between}
      .nav-left{gap:10px}
      .topbar{
        grid-column:auto;
        padding:12px;
        height:var(--topbar);
      }
      .mobile-menu{display:inline-flex;align-items:center;justify-content:center}
      .top-actions .secondary-btn:not(.blue),
      .timer-pill,
      .user-chip,
      .top-actions .icon-btn:nth-child(4),
      .top-actions .icon-btn:nth-child(5){
        display:none;
      }
      main{
        padding:16px 12px 96px;
      }
      .page-header{
        grid-template-columns:1fr;
        padding:16px;
        border-radius:20px;
      }
      .header-actions{justify-content:flex-start}
      .title-block h1{font-size:24px}
      .summary-grid,.state-grid,.documents,.form-grid{
        grid-template-columns:1fr;
      }
      .invoice-row{
        grid-template-columns:auto minmax(0,1fr);
      }
      .invoice-meta{
        grid-column:1 / -1;
        text-align:left;
        align-items:flex-start;
        padding-left:30px;
      }
      .panel-header{
        flex-direction:column;
      }
      .bottom-bar{
        left:12px;
        right:12px;
        bottom:82px;
        align-items:flex-start;
        flex-direction:column;
      }
      .drawer{
        width:100%;
        border-left:0;
      }
      .mobile-portal-nav{display:flex}
      .toast-log{right:12px;bottom:88px}
    }

    @media (max-width:430px){
      .search{min-width:0}
      .search input{font-size:13px}
      .top-actions .primary-btn{padding:0 10px}
      .badge{font-size:11px}
      .header-actions .secondary-btn,
      .header-actions .primary-btn{
        width:100%;
      }
      .tabs{
        overflow:auto;
        flex-wrap:nowrap;
        padding-bottom:0;
      }
      .tab{white-space:nowrap}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" aria-label="Navegação principal">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true"></div>
        <div class="brand-title">
          <strong>LEGALOS</strong>
          <span>Portal seguro do cliente</span>
        </div>
      </div>

      <div class="side-section">Operação</div>
      <nav class="nav">
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Central de Comando</span></span>
        </a>
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Pessoas</span></span>
        </a>
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Processos</span></span>
        </a>
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Documentos</span></span>
        </a>
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Contratos</span></span>
        </a>
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Financeiro</span></span>
          <span class="nav-badge">3</span>
        </a>
      </nav>

      <div class="side-section">Externo</div>
      <nav class="nav">
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Status do serviço</span></span>
        </a>
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Documentos enviados</span></span>
        </a>
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Contratos</span></span>
        </a>
        <a class="nav-item active" href="#" aria-current="page">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Visualização de faturas</span></span>
          <span class="nav-badge">Portal</span>
        </a>
        <a class="nav-item" href="#">
          <span class="nav-left"><span class="nav-dot"></span><span class="label">Mensagens</span></span>
        </a>
      </nav>

      <div class="secure-card">
        <strong>Link externo controlado</strong>
        <p>Acesso demonstrativo com expiração, máscara de dados sensíveis e auditoria por ação. Dados internos do escritório ficam ocultos.</p>
      </div>
    </aside>

    <header class="topbar">
      <button class="mobile-menu" id="mobileMenu" aria-label="Abrir menu">☰</button>
      <div class="search" role="search">
        <span>⌕</span>
        <input id="globalSearch" type="search" placeholder="Buscar fatura, contrato, documento ou mensagem autorizada">
      </div>

      <div class="top-actions">
        <button class="primary-btn" onclick="openDrawer('newAction')">+ Novo</button>
        <div class="timer-pill"><span class="dot-live"></span><span id="timer">Sessão segura 14:59</span></div>
        <button class="icon-btn" onclick="openDrawer('notifications')" aria-label="Notificações">🔔<span class="notice-dot"></span></button>
        <button class="icon-btn" onclick="openDrawer('automation')" aria-label="Fila de automações">⟲</button>
        <button class="secondary-btn blue" onclick="openDrawer('integrations')">Integrações</button>
        <button class="icon-btn" onclick="openDrawer('ai')">IA</button>
        <div class="user-chip">
          <div class="avatar">CD</div>
          <div>
            <strong>Cliente Demo</strong>
            <span>Contato autorizado</span>
          </div>
        </div>
      </div>
    </header>

    <main>
      <div class="breadcrumb">
        <span>LegalOS</span><span>›</span><span>Portal do Cliente</span><span>›</span><strong>Visualização de faturas</strong>
      </div>

      <section class="page-header">
        <div class="title-block">
          <h1>Visualização de faturas</h1>
          <p>Área externa segura para acompanhar faturas demonstrativas, valores autorizados, vencimentos, contrato vinculado, conciliação, mensagens e confirmação de recebimento sem expor dados internos do escritório.</p>
          <div class="badges">
            <span class="badge green"><span class="status-dot s-paid"></span> Link válido até 22/06/2026 18:30</span>
            <span class="badge gold">Permissão: valores parcialmente visíveis</span>
            <span class="badge blue">Serviço: Assessoria societária demonstrativa</span>
            <span class="badge purple">Auditoria externa ativa</span>
          </div>
        </div>

        <div class="header-actions">
          <button class="secondary-btn" onclick="openDrawer('schedule')">Agendar reunião</button>
          <button class="secondary-btn blue" onclick="openDrawer('question')">Enviar dúvida</button>
          <button class="primary-btn" onclick="openModal('confirmReceipt')">Confirmar recebimento</button>
        </div>
      </section>

      <section class="panel" style="margin-bottom:18px">
        <div class="panel-header">
          <div class="panel-title">
            <h2>Resumo do serviço e acesso financeiro</h2>
            <p>Somente informações liberadas para o contato externo. Campos internos, margens, centro de custo e observações administrativas permanecem ocultos.</p>
          </div>
          <button class="tiny-btn blue" onclick="openDrawer('permission')">Ver permissões</button>
        </div>
        <div class="panel-body">
          <div class="summary-grid">
            <div class="summary-card">
              <label>Cliente</label>
              <strong>Cliente Demo Ltda.</strong>
              <span>CNPJ 00.000.000/0001-00 · contato financeiro autorizado</span>
            </div>
            <div class="summary-card">
              <label>Status do serviço</label>
              <strong>Em acompanhamento</strong>
              <span>Próxima etapa: validação de comprovante e baixa</span>
            </div>
            <div class="summary-card">
              <label>Responsável visível</label>
              <strong>Equipe Empresarial</strong>
              <span>Canal externo: portal.financeiro@legalos.test</span>
            </div>
            <div class="summary-card">
              <label>Valor permitido</label>
              <strong>R$ 18.400,00</strong>
              <span>Exibição autorizada para faturas vinculadas ao contrato CT-DEMO-024</span>
            </div>
          </div>
        </div>
      </section>

      <div class="grid">
        <section class="panel">
          <div class="tabs" aria-label="Abas de conteúdo">
            <button class="tab active" onclick="switchTab(event,'faturas')">Faturas</button>
            <button class="tab" onclick="switchTab(event,'timeline')">Timeline</button>
            <button class="tab" onclick="switchTab(event,'documentos')">Documentos</button>
            <button class="tab" onclick="switchTab(event,'mensagens')">Mensagens</button>
            <button class="tab" onclick="switchTab(event,'estados')">Estados</button>
          </div>

          <div id="tab-faturas" class="tab-content active">
            <div class="panel-body">
              <div class="toolbar">
                <div class="filters">
                  <input class="mini-input" id="invoiceSearch" placeholder="Filtrar por número, contrato ou status">
                  <select class="filter" id="statusFilter" onchange="filterInvoices()">
                    <option value="todos">Todos os status</option>
                    <option value="aberta">Aberta</option>
                    <option value="paga">Paga</option>
                    <option value="aprovacao">Aguardando aprovação</option>
                    <option value="pendente">Integração pendente</option>
                  </select>
                  <button class="tiny-btn" onclick="simulateNoResult()">Filtro sem resultado</button>
                  <button class="tiny-btn" onclick="restoreInvoices()">Restaurar</button>
                </div>
                <div class="filters">
                  <button class="tiny-btn gold" onclick="bulkAction()">Ação em lote</button>
                  <button class="tiny-btn blue" onclick="openDrawer('export')">Exportação controlada</button>
                </div>
              </div>

              <div class="invoice-list" id="invoiceList">
                <article class="invoice-row selected" data-status="aberta" onclick="selectInvoice(this,'FAT-DEMO-170-001','R$ 8.400,00','Aberta para pagamento','CT-DEMO-024')">
                  <input class="check" type="checkbox" onclick="event.stopPropagation();updateBulkBar()">
                  <div class="invoice-main">
                    <strong>FAT-DEMO-170-001 <span class="badge yellow"><span class="status-dot s-open"></span>Aberta</span></strong>
                    <p>Contrato CT-DEMO-024 · Assessoria societária demonstrativa · vencimento em 28/06/2026 · conciliação aguardando comprovante.</p>
                  </div>
                  <div class="invoice-meta">
                    <strong>R$ 8.400,00</strong>
                    <div class="row-actions">
                      <button class="tiny-btn blue" onclick="event.stopPropagation();openDrawer('invoiceDetail')">Detalhar</button>
                      <button class="tiny-btn gold" onclick="event.stopPropagation();openDrawer('download')">Baixar</button>
                    </div>
                  </div>
                </article>

                <article class="invoice-row" data-status="aprovacao" onclick="selectInvoice(this,'FAT-DEMO-170-002','R$ 6.000,00','Aguardando aprovação','CT-DEMO-024')">
                  <input class="check" type="checkbox" onclick="event.stopPropagation();updateBulkBar()">
                  <div class="invoice-main">
                    <strong>FAT-DEMO-170-002 <span class="badge purple"><span class="status-dot s-review"></span>Aguardando aprovação</span></strong>
                    <p>Contrato CT-DEMO-024 · parecer societário demonstrativo · valor visível, boleto oculto até aprovação do contato principal.</p>
                  </div>
                  <div class="invoice-meta">
                    <strong>R$ 6.000,00</strong>
                    <div class="row-actions">
                      <button class="tiny-btn blue" onclick="event.stopPropagation();openDrawer('approval')">Ver aprovação</button>
                      <button class="tiny-btn" onclick="event.stopPropagation();openDrawer('question')">Dúvida</button>
                    </div>
                  </div>
                </article>

                <article class="invoice-row" data-status="paga" onclick="selectInvoice(this,'FAT-DEMO-170-003','R$ 4.000,00','Paga e conciliada','CT-DEMO-021')">
                  <input class="check" type="checkbox" onclick="event.stopPropagation();updateBulkBar()">
                  <div class="invoice-main">
                    <strong>FAT-DEMO-170-003 <span class="badge green"><span class="status-dot s-paid"></span>Paga</span></strong>
                    <p>Contrato CT-DEMO-021 · mensalidade demonstrativa · baixa conciliada em 14/06/2026 por comprovante enviado no portal.</p>
                  </div>
                  <div class="invoice-meta">
                    <strong>R$ 4.000,00</strong>
                    <div class="row-actions">
                      <button class="tiny-btn blue" onclick="event.stopPropagation();openDrawer('receipt')">Comprovante</button>
                      <button class="tiny-btn gold" onclick="event.stopPropagation();openDrawer('download')">Baixar</button>
                    </div>
                  </div>
                </article>

                <article class="invoice-row" data-status="pendente" onclick="selectInvoice(this,'FAT-DEMO-170-004','••••••','Integração pendente','CT-DEMO-025')">
                  <input class="check" type="checkbox" onclick="event.stopPropagation();updateBulkBar()">
                  <div class="invoice-main">
                    <strong>FAT-DEMO-170-004 <span class="badge red"><span class="status-dot s-error"></span>Integração pendente</span></strong>
                    <p>Contrato CT-DEMO-025 · valor mascarado por falta de liberação · sincronização financeira aguardando revisão humana.</p>
                  </div>
                  <div class="invoice-meta">
                    <strong>••••••</strong>
                    <div class="row-actions">
                      <button class="tiny-btn blue" onclick="event.stopPropagation();openDrawer('integrationPending')">Resolver</button>
                      <button class="tiny-btn" onclick="event.stopPropagation();openDrawer('permission')">Permissão</button>
                    </div>
                  </div>
                </article>
              </div>

              <div id="noResult" class="no-result-state">
                <h3>Nenhuma fatura encontrada com esse filtro</h3>
                <p>O portal não amplia permissões automaticamente. Ajuste os filtros ou solicite liberação ao responsável pelo serviço.</p>
                <button class="secondary-btn blue" onclick="restoreInvoices()">Limpar filtro e voltar aos dados autorizados</button>
              </div>
            </div>
          </div>

          <div id="tab-timeline" class="tab-content">
            <div class="panel-body">
              <div class="timeline">
                <div class="timeline-item">
                  <div class="timeline-pin"></div>
                  <div class="timeline-content">
                    <strong>Fatura FAT-DEMO-170-001 disponibilizada</strong>
                    <p>Documento financeiro liberado para o contato externo com visualização de valor, vencimento e vínculo contratual.</p>
                    <small>Fonte: módulo Financeiro · 22/06/2026 15:42 · auditoria PORTAL-170-A01</small>
                  </div>
                </div>
                <div class="timeline-item">
                  <div class="timeline-pin"></div>
                  <div class="timeline-content">
                    <strong>Mensagem enviada ao cliente</strong>
                    <p>Orientação de pagamento e prazo de envio do comprovante. Sem exposição de notas internas.</p>
                    <small>Fonte: Comunicações · 22/06/2026 15:45 · auditoria MSG-EXT-391</small>
                  </div>
                </div>
                <div class="timeline-item">
                  <div class="timeline-pin"></div>
                  <div class="timeline-content">
                    <strong>Contrato CT-DEMO-024 vinculado</strong>
                    <p>Vínculo visível apenas por código, escopo e status. Minuta integral exige permissão separada.</p>
                    <small>Fonte: Contratos · 21/06/2026 18:12 · auditoria CTR-LINK-887</small>
                  </div>
                </div>
                <div class="timeline-item">
                  <div class="timeline-pin"></div>
                  <div class="timeline-content">
                    <strong>Checagem de acesso externo</strong>
                    <p>Documento mascarado: CNPJ 00.000.000/0001-00, contato financeiro autorizado e consentimento ativo.</p>
                    <small>Fonte: Portal do Cliente · 21/06/2026 17:01 · auditoria ACL-PORTAL-221</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="tab-documentos" class="tab-content">
            <div class="panel-body">
              <div class="toolbar">
                <div class="filters">
                  <button class="primary-btn" onclick="openDrawer('upload')">Enviar documento</button>
                  <button class="secondary-btn" onclick="openDrawer('download')">Baixar selecionados</button>
                </div>
                <button class="tiny-btn blue" onclick="openDrawer('dryRun')">Simular conferência</button>
              </div>
              <div class="documents">
                <div class="doc-card">
                  <strong>FAT-DEMO-170-001.pdf</strong>
                  <p>Fatura demonstrativa · liberada · hash externo 7f2-demo</p>
                  <button class="tiny-btn gold" onclick="openDrawer('download')">Baixar com auditoria</button>
                </div>
                <div class="doc-card">
                  <strong>Boleto-DEMO-001.pdf</strong>
                  <p>Boleto demonstrativo · visível para contato financeiro · venc. 28/06/2026</p>
                  <button class="tiny-btn gold" onclick="openDrawer('download')">Baixar</button>
                </div>
                <div class="doc-card">
                  <strong>Comprovante-DEMO-003.pdf</strong>
                  <p>Comprovante enviado · conciliado · origem upload seguro</p>
                  <button class="tiny-btn blue" onclick="openDrawer('receipt')">Ver trilha</button>
                </div>
                <div class="doc-card">
                  <strong>Contrato-CT-DEMO-024</strong>
                  <p>Resumo contratual visível · minuta integral bloqueada por permissão</p>
                  <button class="tiny-btn" onclick="openDrawer('permission')">Solicitar acesso</button>
                </div>
              </div>
            </div>
          </div>

          <div id="tab-mensagens" class="tab-content">
            <div class="panel-body">
              <div class="toolbar">
                <button class="primary-btn" onclick="openDrawer('question')">Enviar dúvida</button>
                <button class="secondary-btn" onclick="openDrawer('schedule')">Agendar reunião</button>
              </div>
              <div class="messages">
                <div class="message">
                  <div class="message-head"><strong>Equipe Empresarial</strong><span>22/06/2026 15:45</span></div>
                  <p>Fatura demonstrativa liberada no portal. O comprovante pode ser enviado diretamente pelo botão “Enviar documento”.</p>
                </div>
                <div class="message">
                  <div class="message-head"><strong>contato.financeiro@cliente-demo.test</strong><span>22/06/2026 15:53</span></div>
                  <p>Solicitamos a confirmação do contrato vinculado e a liberação do boleto referente à fatura FAT-DEMO-170-002.</p>
                </div>
                <div class="message">
                  <div class="message-head"><strong>LegalOS IA contextual</strong><span>22/06/2026 15:55</span></div>
                  <p>Resumo auditável: há uma fatura aberta, uma aguardando aprovação, uma paga e uma com integração pendente. Nenhuma ação automática foi executada.</p>
                </div>
              </div>
            </div>
          </div>

          <div id="tab-estados" class="tab-content">
            <div class="panel-body">
              <div class="state-grid">
                <div class="state-card">
                  <strong>Carregando</strong>
                  <p>Skeleton de faturas e permissões.</p>
                  <div class="skeleton-lines"><span class="sk"></span><span class="sk mid"></span><span class="sk short"></span></div>
                </div>
                <div class="state-card">
                  <strong>Vazio</strong>
                  <p>Sem faturas liberadas para este contato.</p>
                  <button class="tiny-btn" onclick="showState('empty')">Abrir</button>
                </div>
                <div class="state-card">
                  <strong>Erro recuperável</strong>
                  <p>Falha de consulta financeira com opção de nova tentativa.</p>
                  <button class="tiny-btn" onclick="showState('error')">Abrir</button>
                </div>
                <div class="state-card">
                  <strong>Sem permissão</strong>
                  <p>Valor sensível mascarado e solicitação controlada.</p>
                  <button class="tiny-btn" onclick="showState('permission')">Abrir</button>
                </div>
                <div class="state-card">
                  <strong>Integração pendente</strong>
                  <p>Sincronização financeira aguardando validação.</p>
                  <button class="tiny-btn" onclick="showState('pending')">Abrir</button>
                </div>
                <div class="state-card">
                  <strong>Dry-run</strong>
                  <p>Simulação de baixa sem alterar registros.</p>
                  <button class="tiny-btn" onclick="showState('dry')">Abrir</button>
                </div>
                <div class="state-card">
                  <strong>Aguardando aprovação</strong>
                  <p>Liberação depende de contato principal.</p>
                  <button class="tiny-btn" onclick="showState('approval')">Abrir</button>
                </div>
                <div class="state-card">
                  <strong>Filtro sem resultado</strong>
                  <p>Filtro preserva limites do portal.</p>
                  <button class="tiny-btn" onclick="simulateNoResult()">Aplicar</button>
                </div>
              </div>

              <div id="state-empty" class="empty-state">
                <h3>Nenhuma fatura liberada</h3>
                <p>O serviço existe, mas ainda não há faturas autorizadas para este contato externo.</p>
                <button class="secondary-btn blue" onclick="openDrawer('question')">Enviar dúvida ao responsável</button>
              </div>

              <div id="state-error" class="error-state">
                <h3>Não foi possível atualizar as faturas agora</h3>
                <p>A consulta retornou erro recuperável. A última versão autorizada continua visível, sem executar baixa ou exportação.</p>
                <button class="secondary-btn blue" onclick="restoreInvoices()">Tentar novamente</button>
              </div>

              <div id="state-permission" class="permission-state">
                <h3>Sem permissão para ver valor integral</h3>
                <p>O valor está mascarado porque o contato não possui autorização financeira completa para este contrato.</p>
                <button class="secondary-btn" onclick="openDrawer('permission')">Solicitar permissão</button>
              </div>

              <div id="state-pending" class="pending-state">
                <h3>Integração financeira pendente</h3>
                <p>O dado depende de validação humana antes de ser disponibilizado no portal externo.</p>
                <button class="secondary-btn blue" onclick="openDrawer('integrationPending')">Ver pendência</button>
              </div>

              <div id="state-dry" class="dry-state">
                <h3>Dry-run de conciliação concluído</h3>
                <p>Simulação apontou correspondência provável entre comprovante e fatura, mas nada foi baixado automaticamente.</p>
                <button class="secondary-btn" onclick="openDrawer('dryRun')">Ver simulação</button>
              </div>

              <div id="state-approval" class="approval-state">
                <h3>Aguardando aprovação do contato principal</h3>
                <p>A fatura está preparada, mas boleto e exportação estão bloqueados até aprovação.</p>
                <button class="secondary-btn blue" onclick="openDrawer('approval')">Ver fluxo de aprovação</button>
              </div>
            </div>
          </div>
        </section>

        <aside class="context">
          <section class="panel">
            <div class="panel-header">
              <div class="panel-title">
                <h2>Preview da fatura</h2>
                <p>Detalhe externo autorizado com fonte, vínculo, status e auditoria.</p>
              </div>
              <button class="tiny-btn" onclick="openDrawer('invoiceDetail')">Abrir</button>
            </div>
            <div class="panel-body">
              <div class="client-card">
                <div class="client-logo">CD</div>
                <div>
                  <h3 id="previewInvoice">FAT-DEMO-170-001</h3>
                  <p id="previewStatus">Aberta para pagamento · contrato CT-DEMO-024</p>
                </div>
              </div>

              <div class="detail-list">
                <div class="detail"><span>Valor exibido</span><strong id="previewValue">R$ 8.400,00</strong></div>
                <div class="detail"><span>Vencimento</span><strong>28/06/2026</strong></div>
                <div class="detail"><span>Conciliação</span><strong>Aguardando comprovante</strong></div>
                <div class="detail"><span>Fonte</span><strong>Financeiro · registro FIN-DEMO-901</strong></div>
                <div class="detail"><span>Permissão</span><strong>Valores do contrato CT-DEMO-024</strong></div>
                <div class="detail"><span>Última atualização</span><strong>22/06/2026 15:42</strong></div>
              </div>

              <div class="audit-box">
                <strong>Auditoria desta visualização</strong>
                <ul>
                  <li>Usuário externo: contato.financeiro@cliente-demo.test</li>
                  <li>Documento mascarado: CNPJ 00.000.000/0001-00</li>
                  <li>IP demonstrativo: 192.0.2.44</li>
                  <li>Hash de sessão: PORTAL-170-DEMO</li>
                </ul>
              </div>
            </div>
          </section>

          <section class="action-stage">
            <h3>Ação principal desta etapa</h3>
            <p>Confirme o recebimento da fatura aberta ou envie o comprovante para iniciar a conferência. Cada ação abre painel com vínculo, fonte e auditoria.</p>
            <div class="filters">
              <button class="primary-btn" onclick="openModal('confirmReceipt')">Confirmar recebimento</button>
              <button class="secondary-btn" onclick="openDrawer('upload')">Enviar documento</button>
            </div>
          </section>

          <section class="security-alert">
            <h3>Aviso de segurança</h3>
            <p>Este portal não solicita senha bancária, token financeiro ou dados completos de cartão. Em caso de dúvida, use “Enviar dúvida” antes de pagar qualquer fatura. Golpe corre solto; aqui ele tropeça na auditoria.</p>
          </section>

          <section class="ai-box">
            <h3>IA contextual auditável</h3>
            <p>A IA pode resumir faturas, apontar pendências e sugerir próxima ação, mas não aprova, baixa, exporta ou altera cobrança sem confirmação humana.</p>
            <button class="tiny-btn" style="margin-top:10px" onclick="openDrawer('ai')">Abrir análise</button>
          </section>
        </aside>
      </div>
    </main>
  </div>

  <div class="bottom-bar" id="bulkBar">
    <p><strong id="bulkCount">0</strong> fatura(s) selecionada(s). Ação em lote exige confirmação e exportação controlada.</p>
    <div class="filters">
      <button class="secondary-btn" onclick="openDrawer('bulk')">Revisar seleção</button>
      <button class="primary-btn" onclick="openDrawer('export')">Preparar exportação</button>
    </div>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop" onclick="closeDrawer()"></div>
  <aside class="drawer" id="drawer" aria-hidden="true">
    <div class="drawer-header">
      <div>
        <h2 id="drawerTitle">Detalhe</h2>
        <p id="drawerSubtitle">Painel contextual com vínculo, status e auditoria.</p>
      </div>
      <button class="close-btn" onclick="closeDrawer()" aria-label="Fechar">×</button>
    </div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-footer" id="drawerFooter">
      <button class="secondary-btn" onclick="closeDrawer()">Fechar</button>
      <button class="primary-btn" onclick="confirmDrawerAction()">Confirmar ação humana</button>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop" onclick="closeModal()"></div>
  <section class="modal" id="modal" aria-hidden="true">
    <div class="modal-header">
      <div>
        <h2 id="modalTitle">Confirmação</h2>
        <p id="modalSubtitle">Ação sensível com registro de auditoria.</p>
      </div>
      <button class="close-btn" onclick="closeModal()">×</button>
    </div>
    <div class="modal-body" id="modalBody"></div>
    <div class="modal-footer">
      <button class="secondary-btn" onclick="closeModal()">Cancelar</button>
      <button class="primary-btn" onclick="confirmModalAction()">Confirmar recebimento</button>
    </div>
  </section>

  <div class="toast-log" id="toastLog" aria-live="polite"></div>

  <nav class="mobile-portal-nav" aria-label="Navegação compacta do portal">
    <button class="active" onclick="switchMobile('faturas')"><span>◼</span>Faturas</button>
    <button onclick="switchMobile('timeline')"><span>◎</span>Timeline</button>
    <button onclick="switchMobile('documentos')"><span>⇧</span>Docs</button>
    <button onclick="switchMobile('mensagens')"><span>✉</span>Msgs</button>
  </nav>

  <script>
    const drawerTemplates = {
      invoiceDetail: {
        title:'Detalhe da fatura autorizada',
        subtitle:'Visualização externa da fatura selecionada, com contrato vinculado, fonte do dado e trilha de auditoria.',
        body: `
          <div class="receipt">
            <h3>FAT-DEMO-170-001</h3>
            <div class="receipt-row"><span>Status</span><strong>Aberta para pagamento</strong></div>
            <div class="receipt-row"><span>Valor permitido</span><strong>R$ 8.400,00</strong></div>
            <div class="receipt-row"><span>Vencimento</span><strong>28/06/2026</strong></div>
            <div class="receipt-row"><span>Contrato vinculado</span><strong>CT-DEMO-024</strong></div>
            <div class="receipt-row"><span>Serviço</span><strong>Assessoria societária demonstrativa</strong></div>
            <div class="receipt-row"><span>Conciliação</span><strong>Aguardando comprovante</strong></div>
          </div>
          <div class="audit-box">
            <strong>Fonte e auditoria</strong>
            <ul>
              <li>Fonte: Financeiro · FIN-DEMO-901</li>
              <li>Permissão: valores liberados para contato financeiro</li>
              <li>Vínculo: contrato CT-DEMO-024 e proposta PROP-DEMO-170</li>
              <li>Última atualização: 22/06/2026 15:42</li>
            </ul>
          </div>`
      },
      upload: {
        title:'Enviar documento',
        subtitle:'Upload seguro de comprovante, nota de referência ou documento financeiro complementar.',
        body: `
          <div class="form-grid">
            <div class="field"><label>Tipo de documento</label><select><option>Comprovante de pagamento</option><option>Solicitação de correção</option><option>Documento complementar</option></select></div>
            <div class="field"><label>Fatura vinculada</label><select><option>FAT-DEMO-170-001</option><option>FAT-DEMO-170-002</option><option>FAT-DEMO-170-004</option></select></div>
          </div>
          <div class="field"><label>Arquivo demonstrativo</label><input type="file"></div>
          <div class="field"><label>Observação para conferência</label><textarea placeholder="Descreva, por exemplo, data de pagamento, banco demonstrativo ou divergência observada."></textarea></div>
          <div class="audit-box">
            <strong>Antes de enviar</strong>
            <ul>
              <li>O arquivo será vinculado à fatura e ao contrato selecionados.</li>
              <li>A baixa não é automática; a equipe precisa validar o comprovante.</li>
              <li>Dados internos do escritório não serão expostos no retorno.</li>
            </ul>
          </div>`
      },
      download: {
        title:'Baixar documento com auditoria',
        subtitle:'Download controlado de fatura, boleto ou comprovante autorizado para este link.',
        body: `
          <div class="receipt">
            <h3>Pacote autorizado</h3>
            <div class="receipt-row"><span>Documento</span><strong>FAT-DEMO-170-001.pdf</strong></div>
            <div class="receipt-row"><span>Permissão</span><strong>Download externo liberado</strong></div>
            <div class="receipt-row"><span>Marca d’água</span><strong>Cliente Demo · sessão PORTAL-170</strong></div>
            <div class="receipt-row"><span>Expiração</span><strong>22/06/2026 18:30</strong></div>
          </div>
          <div class="audit-box">
            <strong>Registro do download</strong>
            <ul>
              <li>Evento será gravado em auditoria externa.</li>
              <li>O arquivo não contém observações internas ou centro de custo.</li>
              <li>Hash demonstrativo: DWN-DEMO-170-7F2</li>
            </ul>
          </div>`
      },
      schedule: {
        title:'Agendar reunião',
        subtitle:'Solicitação de reunião vinculada à fatura e ao serviço, sem expor agenda interna completa.',
        body: `
          <div class="form-grid">
            <div class="field"><label>Motivo</label><select><option>Dúvida sobre fatura</option><option>Correção de dados</option><option>Alinhamento de contrato</option></select></div>
            <div class="field"><label>Preferência</label><select><option>Próxima janela disponível</option><option>Manhã</option><option>Tarde</option></select></div>
          </div>
          <div class="field"><label>Mensagem</label><textarea placeholder="Informe o ponto que deseja tratar na reunião."></textarea></div>
          <div class="audit-box">
            <strong>Como funciona</strong>
            <ul>
              <li>O pedido será enviado para triagem do responsável visível.</li>
              <li>A agenda interna real não aparece no portal externo.</li>
              <li>Confirmação será registrada na timeline do serviço.</li>
            </ul>
          </div>`
      },
      question: {
        title:'Enviar dúvida',
        subtitle:'Mensagem segura vinculada à fatura, com classificação e histórico no portal.',
        body: `
          <div class="form-grid">
            <div class="field"><label>Assunto</label><select><option>Dúvida sobre valor</option><option>Dúvida sobre vencimento</option><option>Solicitação de segunda via</option><option>Aprovação pendente</option></select></div>
            <div class="field"><label>Fatura</label><select><option>FAT-DEMO-170-001</option><option>FAT-DEMO-170-002</option><option>FAT-DEMO-170-004</option></select></div>
          </div>
          <div class="field"><label>Mensagem</label><textarea placeholder="Escreva sua dúvida. Ex.: confirmar se a fatura está vinculada ao contrato CT-DEMO-024."></textarea></div>
          <div class="audit-box">
            <strong>Rastreabilidade</strong>
            <ul>
              <li>Canal: Portal do Cliente</li>
              <li>Classificação sugerida: financeiro externo</li>
              <li>Resposta será exibida apenas para contatos autorizados.</li>
            </ul>
          </div>`
      },
      permission: {
        title:'Permissões e dados mascarados',
        subtitle:'Controle do que o contato externo pode visualizar, baixar, aprovar ou solicitar.',
        body: `
          <div class="detail-list">
            <div class="detail"><span>Valores de CT-DEMO-024</span><strong>Permitido</strong></div>
            <div class="detail"><span>Boleto FAT-DEMO-170-002</span><strong>Aguardando aprovação</strong></div>
            <div class="detail"><span>Valor CT-DEMO-025</span><strong>Mascarado</strong></div>
            <div class="detail"><span>Minuta integral de contrato</span><strong>Sem permissão</strong></div>
            <div class="detail"><span>Notas internas</span><strong>Ocultas sempre</strong></div>
          </div>
          <div class="audit-box">
            <strong>Motivo do mascaramento</strong>
            <ul>
              <li>O link é externo e limitado por papel do contato.</li>
              <li>Solicitação de ampliação precisa de aprovação humana.</li>
              <li>Consentimento demonstrativo ativo para documentos financeiros autorizados.</li>
            </ul>
          </div>`
      },
      integrationPending: {
        title:'Integração pendente',
        subtitle:'A fatura existe, mas a sincronização financeira exige validação antes da exposição no portal.',
        body: `
          <div class="receipt">
            <h3>FAT-DEMO-170-004</h3>
            <div class="receipt-row"><span>Status</span><strong>Integração pendente</strong></div>
            <div class="receipt-row"><span>Valor</span><strong>Mascarado</strong></div>
            <div class="receipt-row"><span>Origem</span><strong>Conector financeiro demonstrativo</strong></div>
            <div class="receipt-row"><span>Ação necessária</span><strong>Revisão humana</strong></div>
          </div>
          <div class="audit-box">
            <strong>Proteção aplicada</strong>
            <ul>
              <li>Nenhum valor novo foi exibido ao cliente.</li>
              <li>Download e exportação bloqueados.</li>
              <li>Evento registrado como INT-PEND-170.</li>
            </ul>
          </div>`
      },
      dryRun: {
        title:'Dry-run de conferência',
        subtitle:'Simulação segura para conferir vínculo de comprovante sem alterar baixa, saldo ou conciliação.',
        body: `
          <div class="receipt">
            <h3>Resultado da simulação</h3>
            <div class="receipt-row"><span>Fatura analisada</span><strong>FAT-DEMO-170-001</strong></div>
            <div class="receipt-row"><span>Correspondência provável</span><strong>92%</strong></div>
            <div class="receipt-row"><span>Valor do comprovante</span><strong>R$ 8.400,00</strong></div>
            <div class="receipt-row"><span>Baixa automática</span><strong>Não executada</strong></div>
          </div>
          <div class="audit-box">
            <strong>Limites do dry-run</strong>
            <ul>
              <li>Não altera fatura, vencimento, saldo ou status.</li>
              <li>Resultado serve apenas para triagem do responsável.</li>
              <li>Confirmação humana obrigatória para conciliação.</li>
            </ul>
          </div>`
      },
      approval: {
        title:'Fluxo de aprovação',
        subtitle:'Fatura preparada, mas aguardando autorização do contato principal para liberar boleto e exportação.',
        body: `
          <div class="timeline">
            <div class="timeline-item"><div class="timeline-pin"></div><div class="timeline-content"><strong>Fatura preparada</strong><p>Valor e vínculo já conferidos internamente.</p><small>22/06/2026 14:10</small></div></div>
            <div class="timeline-item"><div class="timeline-pin"></div><div class="timeline-content"><strong>Aprovação solicitada</strong><p>Contato principal: diretor.financeiro@cliente-demo.test</p><small>22/06/2026 14:22</small></div></div>
            <div class="timeline-item"><div class="timeline-pin"></div><div class="timeline-content"><strong>Boleto bloqueado</strong><p>Download será liberado após aprovação.</p><small>Status atual</small></div></div>
          </div>`
      },
      receipt: {
        title:'Comprovante e conciliação',
        subtitle:'Trilha externa do comprovante enviado e baixa conciliada.',
        body: `
          <div class="receipt">
            <h3>Comprovante-DEMO-003.pdf</h3>
            <div class="receipt-row"><span>Fatura</span><strong>FAT-DEMO-170-003</strong></div>
            <div class="receipt-row"><span>Valor conciliado</span><strong>R$ 4.000,00</strong></div>
            <div class="receipt-row"><span>Data de envio</span><strong>14/06/2026 10:20</strong></div>
            <div class="receipt-row"><span>Status</span><strong>Baixa conciliada</strong></div>
          </div>
          <div class="audit-box">
            <strong>Auditoria</strong>
            <ul>
              <li>Origem: upload seguro do portal.</li>
              <li>Validação humana: concluída.</li>
              <li>Registro: REC-DEMO-170-003.</li>
            </ul>
          </div>`
      },
      export: {
        title:'Exportação controlada',
        subtitle:'Preparação de relatório externo com máscara, marca d’água e trilha de auditoria.',
        body: `
          <div class="form-grid">
            <div class="field"><label>Formato</label><select><option>PDF com marca d’água</option><option>CSV limitado</option><option>ZIP de documentos autorizados</option></select></div>
            <div class="field"><label>Escopo</label><select><option>Faturas selecionadas</option><option>Faturas abertas</option><option>Histórico autorizado</option></select></div>
          </div>
          <div class="audit-box">
            <strong>Controles aplicados</strong>
            <ul>
              <li>Não exporta notas internas, centro de custo ou observações administrativas.</li>
              <li>Valores mascarados permanecem mascarados.</li>
              <li>Arquivo expira junto com o link externo.</li>
            </ul>
          </div>`
      },
      bulk: {
        title:'Ação em lote',
        subtitle:'Revisão de faturas selecionadas antes de qualquer download, exportação ou confirmação.',
        body: `
          <div class="receipt">
            <h3>Seleção atual</h3>
            <div class="receipt-row"><span>Itens selecionados</span><strong id="drawerBulkCount">0</strong></div>
            <div class="receipt-row"><span>Ação permitida</span><strong>Exportar relatório externo</strong></div>
            <div class="receipt-row"><span>Ação bloqueada</span><strong>Baixa automática</strong></div>
          </div>
          <div class="audit-box">
            <strong>Validação necessária</strong>
            <ul>
              <li>Confirmação humana obrigatória.</li>
              <li>Download individual será registrado por fatura.</li>
              <li>Permissões serão rechecadas antes de gerar o pacote.</li>
            </ul>
          </div>`
      },
      ai: {
        title:'IA contextual auditável',
        subtitle:'Análise assistiva das faturas, sem execução automática de atos financeiros.',
        body: `
          <div class="ai-box">
            <h3>Resumo operacional</h3>
            <p>Há uma fatura aberta com vencimento próximo, uma fatura aguardando aprovação, uma fatura paga e uma pendência de integração com valor mascarado. Próxima melhor ação: confirmar recebimento da FAT-DEMO-170-001 ou enviar comprovante.</p>
          </div>
          <div class="audit-box">
            <strong>Limites da IA</strong>
            <ul>
              <li>Não cria fatura.</li>
              <li>Não altera vencimento.</li>
              <li>Não concilia pagamento.</li>
              <li>Não envia mensagem sem confirmação humana.</li>
            </ul>
          </div>`
      },
      notifications: {
        title:'Notificações do portal',
        subtitle:'Eventos externos autorizados para o contato atual.',
        body: `
          <div class="messages">
            <div class="message"><div class="message-head"><strong>Fatura aberta</strong><span>Agora</span></div><p>FAT-DEMO-170-001 disponível para confirmação de recebimento.</p></div>
            <div class="message"><div class="message-head"><strong>Aprovação pendente</strong><span>14:22</span></div><p>FAT-DEMO-170-002 aguarda contato principal.</p></div>
            <div class="message"><div class="message-head"><strong>Segurança</strong><span>Hoje</span></div><p>Link externo expira em 22/06/2026 18:30.</p></div>
          </div>`
      },
      automation: {
        title:'Fila de automações',
        subtitle:'Automações assistivas preparadas, pendentes de autorização humana.',
        body: `
          <div class="detail-list">
            <div class="detail"><span>Lembrete de vencimento</span><strong>Aguardando confirmação</strong></div>
            <div class="detail"><span>Triagem de comprovante</span><strong>Dry-run disponível</strong></div>
            <div class="detail"><span>Resumo para responsável</span><strong>Preparado</strong></div>
          </div>
          <div class="audit-box">
            <strong>Regra de segurança</strong>
            <ul><li>Nenhuma automação financeira executa baixa ou cobrança sem aprovação humana.</li></ul>
          </div>`
      },
      integrations: {
        title:'Status de integrações',
        subtitle:'Visão externa limitada dos conectores que afetam disponibilidade de faturas.',
        body: `
          <div class="detail-list">
            <div class="detail"><span>Financeiro demonstrativo</span><strong>Parcialmente sincronizado</strong></div>
            <div class="detail"><span>Documentos</span><strong>Operacional</strong></div>
            <div class="detail"><span>Mensagens</span><strong>Operacional</strong></div>
            <div class="detail"><span>Conciliação</span><strong>Validação humana exigida</strong></div>
          </div>`
      },
      newAction: {
        title:'Novo pedido no portal',
        subtitle:'Abertura controlada de solicitação externa relacionada a faturas.',
        body: `
          <div class="form-grid">
            <div class="field"><label>Tipo</label><select><option>Solicitar segunda via</option><option>Enviar comprovante</option><option>Agendar reunião</option><option>Informar divergência</option></select></div>
            <div class="field"><label>Vínculo</label><select><option>FAT-DEMO-170-001</option><option>Contrato CT-DEMO-024</option><option>Serviço atual</option></select></div>
          </div>
          <div class="field"><label>Descrição</label><textarea placeholder="Descreva o pedido."></textarea></div>
          <div class="audit-box"><strong>Registro</strong><ul><li>Pedido será incluído na timeline externa e enviado para triagem humana.</li></ul></div>`
      }
    };

    const modalTemplates = {
      confirmReceipt: {
        title:'Confirmar recebimento da fatura',
        subtitle:'Esta confirmação não equivale a pagamento nem baixa financeira.',
        body: `
          <div class="receipt">
            <h3>Confirmação de recebimento</h3>
            <div class="receipt-row"><span>Fatura</span><strong>FAT-DEMO-170-001</strong></div>
            <div class="receipt-row"><span>Valor permitido</span><strong>R$ 8.400,00</strong></div>
            <div class="receipt-row"><span>Contato</span><strong>contato.financeiro@cliente-demo.test</strong></div>
            <div class="receipt-row"><span>Efeito</span><strong>Registra ciência no portal</strong></div>
          </div>
          <div class="audit-box">
            <strong>Auditoria da confirmação</strong>
            <ul>
              <li>Fonte: Portal do Cliente</li>
              <li>Vínculo: FAT-DEMO-170-001 · CT-DEMO-024</li>
              <li>Status posterior: recebimento confirmado, pagamento ainda pendente</li>
            </ul>
          </div>`
      }
    };

    const drawer = document.getElementById('drawer');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const drawerTitle = document.getElementById('drawerTitle');
    const drawerSubtitle = document.getElementById('drawerSubtitle');
    const drawerBody = document.getElementById('drawerBody');

    function openDrawer(type){
      const template = drawerTemplates[type] || drawerTemplates.invoiceDetail;
      drawerTitle.textContent = template.title;
      drawerSubtitle.textContent = template.subtitle;
      drawerBody.innerHTML = template.body;
      drawer.classList.add('open');
      drawerBackdrop.classList.add('open');
      drawer.setAttribute('aria-hidden','false');
      if(type === 'bulk'){
        const checked = document.querySelectorAll('.invoice-row .check:checked').length;
        const el = document.getElementById('drawerBulkCount');
        if(el) el.textContent = checked;
      }
    }

    function closeDrawer(){
      drawer.classList.remove('open');
      drawerBackdrop.classList.remove('open');
      drawer.setAttribute('aria-hidden','true');
    }

    function confirmDrawerAction(){
      const title = drawerTitle.textContent;
      closeDrawer();
      pushToast('Ação registrada para revisão humana', title + ' foi vinculada à auditoria PORTAL-170-DEMO.');
    }

    const modal = document.getElementById('modal');
    const modalBackdrop = document.getElementById('modalBackdrop');

    function openModal(type){
      const template = modalTemplates[type] || modalTemplates.confirmReceipt;
      document.getElementById('modalTitle').textContent = template.title;
      document.getElementById('modalSubtitle').textContent = template.subtitle;
      document.getElementById('modalBody').innerHTML = template.body;
      modal.classList.add('open');
      modalBackdrop.classList.add('open');
      modal.setAttribute('aria-hidden','false');
    }

    function closeModal(){
      modal.classList.remove('open');
      modalBackdrop.classList.remove('open');
      modal.setAttribute('aria-hidden','true');
    }

    function confirmModalAction(){
      closeModal();
      pushToast('Recebimento confirmado', 'A fatura FAT-DEMO-170-001 agora consta como recebida, sem baixa financeira automática.');
      const previewStatus = document.getElementById('previewStatus');
      previewStatus.textContent = 'Recebimento confirmado · pagamento ainda pendente · CT-DEMO-024';
    }

    function switchTab(event, tab){
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      event.currentTarget.classList.add('active');
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      document.getElementById('tab-' + tab).classList.add('active');
    }

    function switchMobile(tab){
      const tabButtons = Array.from(document.querySelectorAll('.tabs .tab'));
      const match = tabButtons.find(btn => btn.textContent.toLowerCase().includes(tab));
      if(match) match.click();
      document.querySelectorAll('.mobile-portal-nav button').forEach(b => b.classList.remove('active'));
      event.currentTarget.classList.add('active');
    }

    function selectInvoice(row, number, value, status, contract){
      document.querySelectorAll('.invoice-row').forEach(r => r.classList.remove('selected'));
      row.classList.add('selected');
      document.getElementById('previewInvoice').textContent = number;
      document.getElementById('previewValue').textContent = value;
      document.getElementById('previewStatus').textContent = status + ' · contrato ' + contract;
    }

    function filterInvoices(){
      const status = document.getElementById('statusFilter').value;
      const rows = document.querySelectorAll('.invoice-row');
      let visible = 0;
      rows.forEach(row => {
        const show = status === 'todos' || row.dataset.status === status;
        row.style.display = show ? 'grid' : 'none';
        if(show) visible++;
      });
      document.getElementById('noResult').classList.toggle('state-visible', visible === 0);
    }

    document.getElementById('invoiceSearch').addEventListener('input', function(){
      const query = this.value.toLowerCase().trim();
      const rows = document.querySelectorAll('.invoice-row');
      let visible = 0;
      rows.forEach(row => {
        const show = row.textContent.toLowerCase().includes(query);
        row.style.display = show ? 'grid' : 'none';
        if(show) visible++;
      });
      document.getElementById('noResult').classList.toggle('state-visible', visible === 0);
    });

    document.getElementById('globalSearch').addEventListener('input', function(){
      if(this.value.trim().length > 2){
        pushToast('Busca segura aplicada', 'Resultados limitados a faturas, documentos e mensagens autorizadas.');
      }
    }, {once:true});

    function simulateNoResult(){
      document.querySelectorAll('.invoice-row').forEach(row => row.style.display = 'none');
      document.getElementById('noResult').classList.add('state-visible');
    }

    function restoreInvoices(){
      document.getElementById('statusFilter').value = 'todos';
      document.getElementById('invoiceSearch').value = '';
      document.querySelectorAll('.invoice-row').forEach(row => row.style.display = 'grid');
      document.getElementById('noResult').classList.remove('state-visible');
      document.querySelectorAll('.empty-state,.error-state,.permission-state,.pending-state,.dry-state,.approval-state').forEach(s => s.classList.remove('state-visible'));
      pushToast('Dados autorizados restaurados', 'A visualização voltou ao conjunto de faturas permitido para este link.');
    }

    function showState(name){
      document.querySelectorAll('.empty-state,.error-state,.permission-state,.pending-state,.dry-state,.approval-state').forEach(s => s.classList.remove('state-visible'));
      const el = document.getElementById('state-' + name);
      if(el) el.classList.add('state-visible');
    }

    function updateBulkBar(){
      const checked = document.querySelectorAll('.invoice-row .check:checked').length;
      const bar = document.getElementById('bulkBar');
      document.getElementById('bulkCount').textContent = checked;
      bar.classList.toggle('show', checked > 0);
    }

    function bulkAction(){
      const checks = document.querySelectorAll('.invoice-row .check');
      checks.forEach((check, index) => {
        if(index < 2) check.checked = true;
      });
      updateBulkBar();
      openDrawer('bulk');
    }

    function pushToast(title, text){
      const wrap = document.getElementById('toastLog');
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = '<strong>' + title + '</strong><p>' + text + '</p>';
      wrap.appendChild(toast);
      setTimeout(() => toast.remove(), 4600);
    }

    let seconds = 14 * 60 + 59;
    setInterval(() => {
      seconds = Math.max(0, seconds - 1);
      const min = String(Math.floor(seconds / 60)).padStart(2,'0');
      const sec = String(seconds % 60).padStart(2,'0');
      document.getElementById('timer').textContent = 'Sessão segura ' + min + ':' + sec;
      if(seconds === 0) pushToast('Sessão expirada', 'O portal exigirá novo link seguro para continuar.');
    }, 1000);

    document.getElementById('mobileMenu').addEventListener('click', () => {
      document.body.classList.toggle('sidebar-open');
    });

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        closeDrawer();
        closeModal();
        document.body.classList.remove('sidebar-open');
      }
    });

    setTimeout(() => {
      pushToast('Portal financeiro carregado', 'Faturas exibidas com máscara, vínculo contratual e auditoria externa.');
    }, 600);
  </script>
</body>
</html>
```
