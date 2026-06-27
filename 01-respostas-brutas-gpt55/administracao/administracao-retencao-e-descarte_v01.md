URL: https://chatgpt.com/c/6a397cbb-dd50-83e9-a391-ebf2fb3e2c2c
TITLE: Tela Retenção e Descarte
NUMBER: 163
SLUG: administracao-retencao-e-descarte

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>LegalOS - Retenção e descarte</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0a1628;
      --panel:#0e1b2f;
      --panel-2:#101f36;
      --panel-3:#132640;
      --line:rgba(255,255,255,.105);
      --line-2:rgba(197,160,33,.26);
      --text:#edf3fb;
      --muted:#94a3b8;
      --soft:#c8d3e1;
      --gold:#c5a021;
      --gold-2:#e2c765;
      --blue:#4aa3ff;
      --blue-2:#7cc4ff;
      --green:#38d996;
      --yellow:#f6c85f;
      --red:#ff6b6b;
      --purple:#a78bfa;
      --shadow:0 22px 70px rgba(0,0,0,.35);
      --radius:16px;
      --radius-sm:11px;
      --sidebar:292px;
      --topbar:72px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      --mono:"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
    }

    *{box-sizing:border-box}
    html{height:100%}
    body{
      min-height:100%;
      margin:0;
      font-family:var(--font);
      color:var(--text);
      background:
        radial-gradient(circle at 20% -10%, rgba(74,163,255,.16), transparent 31rem),
        radial-gradient(circle at 88% 8%, rgba(197,160,33,.13), transparent 28rem),
        linear-gradient(135deg, #050b15 0%, #081322 45%, #0b1019 100%);
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}
    .app{display:grid;grid-template-columns:var(--sidebar) 1fr;min-height:100vh}
    .sidebar{
      position:fixed;
      inset:0 auto 0 0;
      width:var(--sidebar);
      background:linear-gradient(180deg, rgba(9,18,32,.98), rgba(7,14,25,.96));
      border-right:1px solid var(--line);
      padding:18px 16px;
      z-index:30;
      overflow:auto;
    }
    .brand{
      display:flex;align-items:center;gap:12px;
      padding:10px 10px 18px;
      border-bottom:1px solid var(--line);
      margin-bottom:14px;
    }
    .brand-mark{
      width:40px;height:40px;border-radius:12px;
      background:linear-gradient(145deg, rgba(197,160,33,.95), rgba(74,163,255,.55));
      box-shadow:0 12px 35px rgba(197,160,33,.14);
      display:grid;place-items:center;
      color:#06111f;font-weight:900;letter-spacing:-.08em;
    }
    .brand-title{font-size:16px;font-weight:800;letter-spacing:.02em}
    .brand-sub{font-size:11px;color:var(--muted);margin-top:2px}

    .side-section{margin:15px 0}
    .side-label{
      font-size:10px;
      text-transform:uppercase;
      letter-spacing:.15em;
      color:#6f819a;
      padding:0 10px 8px;
    }
    .side-item{
      width:100%;
      display:flex;align-items:center;gap:11px;
      padding:10px 10px;
      border:1px solid transparent;
      border-radius:12px;
      color:#bdc8d8;
      margin:2px 0;
      background:transparent;
      text-align:left;
    }
    .side-item:hover{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.06)}
    .side-item.active{
      background:linear-gradient(90deg, rgba(197,160,33,.18), rgba(74,163,255,.08));
      color:#fff;
      border-color:rgba(197,160,33,.35);
    }
    .side-icon{
      width:26px;height:26px;border-radius:9px;
      background:rgba(255,255,255,.06);
      display:grid;place-items:center;
      color:var(--gold-2);
      font-size:12px;
      flex:0 0 auto;
    }
    .side-item.active .side-icon{background:rgba(197,160,33,.20)}
    .side-meta{margin-left:auto;font-size:10px;color:#7f8ba0}
    .side-subnav{
      margin:5px 0 5px 38px;
      padding-left:12px;
      border-left:1px solid rgba(255,255,255,.09);
    }
    .side-subnav button{
      display:block;width:100%;
      color:#93a3b7;
      background:transparent;border:0;
      padding:7px 8px;
      text-align:left;border-radius:9px;
      font-size:12px;
    }
    .side-subnav button.current{
      color:#fff;background:rgba(197,160,33,.13);
    }

    .topbar{
      position:fixed;
      left:var(--sidebar);right:0;top:0;height:var(--topbar);
      z-index:25;
      background:rgba(7,15,27,.82);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
      display:flex;align-items:center;gap:12px;
      padding:12px 20px;
    }
    .mobile-menu{display:none}
    .search{
      flex:1;
      min-width:180px;
      height:44px;
      display:flex;align-items:center;gap:10px;
      padding:0 14px;
      border-radius:13px;
      border:1px solid rgba(255,255,255,.1);
      background:rgba(255,255,255,.045);
      color:var(--muted);
    }
    .search input{
      width:100%;
      border:0;outline:0;background:transparent;color:var(--text);
    }
    .top-actions{display:flex;align-items:center;gap:9px}
    .btn{
      border:1px solid rgba(255,255,255,.12);
      background:rgba(255,255,255,.055);
      color:var(--text);
      border-radius:12px;
      padding:10px 13px;
      display:inline-flex;align-items:center;justify-content:center;gap:8px;
      min-height:40px;
      transition:.18s ease;
      white-space:nowrap;
    }
    .btn:hover{transform:translateY(-1px);border-color:rgba(197,160,33,.36);background:rgba(255,255,255,.08)}
    .btn.primary{
      background:linear-gradient(135deg, var(--gold), #947617);
      color:#07111f;
      border-color:rgba(255,218,105,.5);
      font-weight:800;
    }
    .btn.blue{
      background:linear-gradient(135deg, rgba(74,163,255,.26), rgba(74,163,255,.10));
      border-color:rgba(74,163,255,.38);
      color:#dff1ff;
    }
    .btn.danger{
      background:rgba(255,107,107,.10);
      border-color:rgba(255,107,107,.35);
      color:#ffd5d5;
    }
    .btn.ghost{background:transparent}
    .btn.small{padding:7px 10px;min-height:32px;font-size:12px;border-radius:10px}
    .btn.icon{width:40px;padding:0}
    .chip{
      display:inline-flex;align-items:center;gap:7px;
      border:1px solid rgba(255,255,255,.11);
      background:rgba(255,255,255,.055);
      border-radius:999px;
      padding:7px 10px;
      color:#c7d4e5;
      font-size:12px;
      white-space:nowrap;
    }
    .dot{width:8px;height:8px;border-radius:50%;background:var(--muted);box-shadow:0 0 0 3px rgba(255,255,255,.04)}
    .dot.green{background:var(--green);box-shadow:0 0 0 3px rgba(56,217,150,.11)}
    .dot.yellow{background:var(--yellow);box-shadow:0 0 0 3px rgba(246,200,95,.11)}
    .dot.red{background:var(--red);box-shadow:0 0 0 3px rgba(255,107,107,.11)}
    .dot.purple{background:var(--purple);box-shadow:0 0 0 3px rgba(167,139,250,.11)}
    .user-pill{
      display:flex;align-items:center;gap:10px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:14px;
      padding:7px 10px;
      min-width:148px;
    }
    .avatar{
      width:30px;height:30px;border-radius:10px;
      background:linear-gradient(135deg, rgba(74,163,255,.95), rgba(197,160,33,.85));
      display:grid;place-items:center;color:#07111f;font-weight:900;font-size:12px;
    }
    .user-name{font-size:12px;font-weight:700}
    .user-role{font-size:10px;color:var(--muted)}

    main{
      grid-column:2;
      padding:calc(var(--topbar) + 24px) 24px 34px;
      min-width:0;
    }

    .breadcrumb{
      display:flex;gap:8px;align-items:center;
      color:#8fa1b8;font-size:12px;margin-bottom:14px;
    }
    .page-head{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:20px;
      align-items:start;
      margin-bottom:18px;
    }
    h1{margin:0;font-size:30px;letter-spacing:-.035em;line-height:1.08}
    .subtitle{
      max-width:940px;
      color:#aab7c8;
      margin-top:8px;
      line-height:1.55;
      font-size:14px;
    }
    .head-badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:13px}
    .head-actions{display:flex;gap:9px;align-items:center;flex-wrap:wrap;justify-content:flex-end}

    .layout{
      display:grid;
      grid-template-columns:minmax(0,1fr) 360px;
      gap:18px;
      align-items:start;
    }
    .panel{
      border:1px solid var(--line);
      background:linear-gradient(180deg, rgba(15,29,50,.92), rgba(11,22,38,.88));
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }
    .panel-pad{padding:16px}
    .panel-head{
      display:flex;align-items:center;justify-content:space-between;gap:12px;
      padding:15px 16px;
      border-bottom:1px solid var(--line);
      background:rgba(255,255,255,.025);
    }
    .panel-title{font-size:14px;font-weight:800;letter-spacing:.01em}
    .panel-sub{font-size:12px;color:var(--muted);margin-top:3px;line-height:1.35}
    .grid-status{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:16px;
    }
    .metric{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:var(--radius);
      padding:14px;
      min-height:118px;
      position:relative;
      overflow:hidden;
    }
    .metric:after{
      content:"";
      position:absolute;inset:auto -20px -40px auto;
      width:120px;height:120px;border-radius:50%;
      background:rgba(197,160,33,.07);
    }
    .metric-label{font-size:11px;color:#91a0b4;text-transform:uppercase;letter-spacing:.08em}
    .metric-value{font-size:25px;font-weight:900;margin-top:9px;letter-spacing:-.04em}
    .metric-note{font-size:12px;color:#aebbd0;margin-top:8px;line-height:1.35}
    .metric-risk{display:flex;gap:7px;align-items:center;margin-top:10px;font-size:12px;color:#d7e2f2}

    .tabs{
      display:flex;gap:8px;overflow:auto;padding:0 16px 13px;
      border-bottom:1px solid var(--line);
    }
    .tab{
      flex:0 0 auto;
      border:1px solid rgba(255,255,255,.11);
      background:rgba(255,255,255,.04);
      color:#b8c5d7;
      border-radius:999px;
      padding:9px 12px;
      font-size:12px;
    }
    .tab.active{
      color:#07111f;
      background:linear-gradient(135deg,var(--gold),var(--gold-2));
      border-color:rgba(255,223,113,.4);
      font-weight:800;
    }
    .admin-nav{
      display:grid;
      grid-template-columns:repeat(5,minmax(0,1fr));
      gap:10px;
      margin-bottom:16px;
    }
    .nav-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:14px;
      padding:12px;
      min-height:82px;
    }
    .nav-card.active{border-color:rgba(197,160,33,.38);background:rgba(197,160,33,.09)}
    .nav-k{font-size:11px;color:#93a3b6}
    .nav-v{font-weight:800;margin-top:7px;font-size:13px}
    .nav-s{font-size:11px;color:#8998ad;margin-top:5px}

    .workspace{
      display:grid;
      grid-template-columns:1fr 310px;
      gap:14px;
    }
    .config-form{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }
    .field{
      display:flex;flex-direction:column;gap:7px;
      min-width:0;
    }
    .field.full{grid-column:1/-1}
    label{font-size:11px;color:#9caac0;text-transform:uppercase;letter-spacing:.08em}
    input,select,textarea{
      border:1px solid rgba(255,255,255,.11);
      background:rgba(4,10,19,.42);
      color:var(--text);
      border-radius:12px;
      padding:10px 11px;
      outline:none;
      min-width:0;
    }
    textarea{resize:vertical;min-height:76px}
    input:focus,select:focus,textarea:focus{border-color:rgba(74,163,255,.55);box-shadow:0 0 0 3px rgba(74,163,255,.12)}
    .inline{
      display:flex;align-items:center;gap:9px;flex-wrap:wrap;
    }
    .toggle{
      width:45px;height:25px;border-radius:999px;
      border:1px solid rgba(255,255,255,.15);
      background:rgba(255,255,255,.08);
      position:relative;
      flex:0 0 auto;
    }
    .toggle:before{
      content:"";position:absolute;width:19px;height:19px;left:3px;top:2px;
      border-radius:50%;background:#8fa1b8;transition:.2s;
    }
    .toggle.on{background:rgba(56,217,150,.16);border-color:rgba(56,217,150,.35)}
    .toggle.on:before{left:21px;background:var(--green)}
    .help{
      color:#8595aa;font-size:11px;line-height:1.35;
    }
    .separator{height:1px;background:var(--line);margin:14px 0}
    .mini-panel{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:14px;
      padding:13px;
    }
    .secret{
      font-family:var(--mono);
      font-size:12px;
      background:rgba(0,0,0,.25);
      border:1px dashed rgba(197,160,33,.28);
      color:#e8d48a;
      padding:9px;
      border-radius:10px;
      word-break:break-all;
    }
    .badge{
      display:inline-flex;align-items:center;gap:6px;
      padding:5px 8px;
      border-radius:999px;
      font-size:11px;
      border:1px solid rgba(255,255,255,.12);
      background:rgba(255,255,255,.05);
      color:#c9d6e7;
      white-space:nowrap;
    }
    .badge.green{border-color:rgba(56,217,150,.28);background:rgba(56,217,150,.10);color:#bff6df}
    .badge.yellow{border-color:rgba(246,200,95,.32);background:rgba(246,200,95,.10);color:#ffe7ad}
    .badge.red{border-color:rgba(255,107,107,.32);background:rgba(255,107,107,.10);color:#ffd0d0}
    .badge.blue{border-color:rgba(74,163,255,.32);background:rgba(74,163,255,.10);color:#d8efff}
    .badge.purple{border-color:rgba(167,139,250,.32);background:rgba(167,139,250,.10);color:#e4dcff}
    .badge.gold{border-color:rgba(197,160,33,.36);background:rgba(197,160,33,.12);color:#f3dc8b}

    .filters{
      display:flex;align-items:center;justify-content:space-between;gap:10px;
      flex-wrap:wrap;
      margin-bottom:10px;
    }
    .filter-left,.filter-right{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    .compact-input{height:36px;padding:8px 10px;border-radius:10px;font-size:12px}
    .table-wrap{
      border:1px solid var(--line);
      border-radius:14px;
      overflow:auto;
      background:rgba(0,0,0,.14);
    }
    table{width:100%;border-collapse:collapse;min-width:880px}
    th,td{
      padding:11px 10px;
      border-bottom:1px solid rgba(255,255,255,.075);
      text-align:left;
      vertical-align:middle;
      font-size:12px;
    }
    th{
      color:#8495ab;
      text-transform:uppercase;
      letter-spacing:.08em;
      font-size:10px;
      background:rgba(255,255,255,.035);
      position:sticky;top:0;z-index:2;
    }
    tr:hover td{background:rgba(74,163,255,.035)}
    tr.selected td{background:rgba(197,160,33,.08)}
    .item-title{font-weight:800;color:#eef5ff;font-size:13px}
    .item-sub{color:#8f9fb6;font-size:11px;margin-top:3px}
    .row-actions{display:flex;gap:7px;white-space:nowrap}
    .checkbox{
      width:16px;height:16px;accent-color:var(--gold);
    }

    .preview{
      position:sticky;
      top:calc(var(--topbar) + 24px);
    }
    .preview-section{padding:14px 16px;border-bottom:1px solid var(--line)}
    .preview-section:last-child{border-bottom:0}
    .kv{
      display:grid;
      grid-template-columns:110px 1fr;
      gap:8px;
      font-size:12px;
      margin:9px 0;
    }
    .kv span:first-child{color:#8898ad}
    .timeline{display:grid;gap:10px}
    .event{
      display:grid;grid-template-columns:18px 1fr;gap:10px;
      font-size:12px;
    }
    .event-line{
      width:8px;height:8px;border-radius:50%;background:var(--gold);
      margin-top:5px;
      box-shadow:0 0 0 4px rgba(197,160,33,.12);
    }
    .event-title{font-weight:700}
    .event-meta{color:#8797ad;margin-top:3px;line-height:1.35}

    .log-list{display:grid;gap:8px;max-height:300px;overflow:auto}
    .log{
      border:1px solid rgba(255,255,255,.09);
      background:rgba(255,255,255,.035);
      border-radius:12px;
      padding:10px;
      font-size:12px;
      display:grid;
      grid-template-columns:1fr auto;
      gap:10px;
    }
    .log strong{display:block;font-size:12px}
    .log small{color:#8d9cb0;line-height:1.35}

    .context-ai{
      background:
        linear-gradient(135deg, rgba(167,139,250,.12), transparent 48%),
        rgba(255,255,255,.035);
      border:1px solid rgba(167,139,250,.24);
      border-radius:14px;
      padding:13px;
    }
    .ai-title{font-weight:900;font-size:13px;display:flex;align-items:center;gap:8px}
    .ai-copy{font-size:12px;color:#c5d0e0;line-height:1.45;margin-top:8px}
    .ai-foot{font-size:11px;color:#8fa0b7;margin-top:10px;font-family:var(--mono)}

    .state-box{
      display:none;
      border:1px solid var(--line);
      border-radius:14px;
      padding:14px;
      background:rgba(255,255,255,.035);
      margin-top:12px;
    }
    .state-box.active{display:block}
    .state-title{font-weight:900;margin-bottom:7px}
    .state-copy{color:#aab8ca;font-size:13px;line-height:1.45}
    .skeleton{
      display:grid;gap:10px;
    }
    .sk{
      height:13px;border-radius:99px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.13), rgba(255,255,255,.06));
      background-size:200% 100%;
      animation:shine 1.1s infinite linear;
    }
    @keyframes shine{to{background-position:-200% 0}}
    .empty-illustration{
      width:54px;height:54px;border-radius:16px;
      background:linear-gradient(145deg, rgba(197,160,33,.16), rgba(74,163,255,.12));
      display:grid;place-items:center;
      border:1px solid rgba(255,255,255,.1);
      color:var(--gold-2);
      font-size:24px;
      margin-bottom:10px;
    }

    .drawer-backdrop,.modal-backdrop{
      position:fixed;inset:0;
      background:rgba(0,0,0,.55);
      backdrop-filter:blur(6px);
      z-index:60;
      display:none;
    }
    .drawer-backdrop.open,.modal-backdrop.open{display:block}
    .drawer{
      position:fixed;
      right:0;top:0;bottom:0;
      width:min(560px,100vw);
      background:linear-gradient(180deg, #0d1a2e, #081321);
      border-left:1px solid var(--line);
      z-index:70;
      transform:translateX(102%);
      transition:.22s ease;
      box-shadow:-25px 0 80px rgba(0,0,0,.45);
      display:flex;flex-direction:column;
    }
    .drawer.open{transform:translateX(0)}
    .drawer-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;align-items:flex-start;justify-content:space-between;gap:12px;
    }
    .drawer-body{padding:16px 18px;overflow:auto;flex:1}
    .drawer-foot{
      border-top:1px solid var(--line);
      padding:14px 18px;
      display:flex;gap:9px;justify-content:flex-end;flex-wrap:wrap;
      background:rgba(255,255,255,.025);
    }
    .modal{
      position:fixed;
      left:50%;top:50%;
      width:min(560px,calc(100vw - 28px));
      max-height:calc(100vh - 40px);
      overflow:auto;
      transform:translate(-50%,-48%) scale(.98);
      opacity:0;
      pointer-events:none;
      z-index:80;
      background:linear-gradient(180deg, #101f36, #091525);
      border:1px solid var(--line);
      border-radius:18px;
      box-shadow:var(--shadow);
      transition:.2s ease;
    }
    .modal.open{opacity:1;pointer-events:auto;transform:translate(-50%,-50%) scale(1)}
    .modal-head,.modal-body,.modal-foot{padding:16px 18px}
    .modal-head{border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
    .modal-foot{border-top:1px solid var(--line);display:flex;gap:9px;justify-content:flex-end;flex-wrap:wrap}

    .wizard-steps{display:grid;gap:10px;margin:12px 0}
    .wizard-step{
      display:grid;grid-template-columns:30px 1fr auto;gap:11px;align-items:center;
      border:1px solid var(--line);
      border-radius:13px;
      padding:10px;
      background:rgba(255,255,255,.035);
    }
    .step-num{
      width:30px;height:30px;border-radius:10px;
      display:grid;place-items:center;
      background:rgba(74,163,255,.14);
      color:#dff1ff;
      font-weight:900;
    }
    .step-title{font-weight:800;font-size:13px}
    .step-sub{font-size:11px;color:#8fa0b8;margin-top:2px}

    .bottom-sheet{
      display:none;
      position:fixed;
      left:0;right:0;bottom:0;
      background:linear-gradient(180deg,#101f36,#081321);
      border-top:1px solid var(--line);
      border-radius:18px 18px 0 0;
      z-index:90;
      padding:14px;
      box-shadow:0 -20px 70px rgba(0,0,0,.45);
    }

    .mobile-tabs{display:none}

    @media (max-width:1200px){
      :root{--sidebar:250px}
      .layout{grid-template-columns:1fr}
      .preview{position:static}
      .workspace{grid-template-columns:1fr}
      .grid-status{grid-template-columns:repeat(2,minmax(0,1fr))}
      .admin-nav{grid-template-columns:repeat(3,minmax(0,1fr))}
    }

    @media (max-width:860px){
      .app{grid-template-columns:1fr}
      .sidebar{
        transform:translateX(-102%);
        transition:.22s ease;
        width:min(320px,88vw);
      }
      .sidebar.open{transform:translateX(0)}
      .topbar{left:0;padding:10px 12px}
      .mobile-menu{display:inline-flex}
      main{grid-column:1;padding:calc(var(--topbar) + 16px) 12px 86px}
      .top-actions .chip,.user-pill,.top-actions .hide-mobile{display:none}
      .search{min-width:0;height:40px}
      .page-head{grid-template-columns:1fr}
      .head-actions{justify-content:flex-start}
      h1{font-size:25px}
      .grid-status{grid-template-columns:1fr}
      .admin-nav{grid-template-columns:1fr 1fr}
      .config-form{grid-template-columns:1fr}
      .workspace{grid-template-columns:1fr}
      .layout{gap:12px}
      .panel-head{align-items:flex-start}
      .tabs{padding:0 12px 12px}
      .desktop-only{display:none!important}
      .mobile-tabs{
        display:flex;
        position:fixed;
        left:10px;right:10px;bottom:10px;
        z-index:45;
        background:rgba(8,17,31,.92);
        backdrop-filter:blur(15px);
        border:1px solid var(--line);
        border-radius:18px;
        padding:8px;
        gap:7px;
      }
      .mobile-tabs button{
        flex:1;
        border:0;
        background:transparent;
        color:#98a8bd;
        border-radius:13px;
        padding:9px 6px;
        font-size:11px;
      }
      .mobile-tabs button.active{background:rgba(197,160,33,.14);color:#fff}
      table{min-width:760px}
      .bottom-sheet.open{display:block}
    }

    @media (max-width:430px){
      .admin-nav{grid-template-columns:1fr}
      .btn{width:100%}
      .head-actions .btn{width:auto}
      .filters{align-items:stretch}
      .filter-left,.filter-right{width:100%}
      .filter-left input,.filter-left select{flex:1;min-width:140px}
      .metric{min-height:auto}
      .kv{grid-template-columns:1fr}
      .drawer{width:100vw}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" id="sidebar" aria-label="Navegação principal">
      <div class="brand">
        <div class="brand-mark">LO</div>
        <div>
          <div class="brand-title">LegalOS</div>
          <div class="brand-sub">Central jurídica empresarial</div>
        </div>
      </div>

      <div class="side-section">
        <div class="side-label">Operação</div>
        <button class="side-item"><span class="side-icon">●</span><span>Central de Comando</span></button>
        <button class="side-item"><span class="side-icon">P</span><span>Pessoas</span></button>
        <button class="side-item"><span class="side-icon">PR</span><span>Processos</span></button>
        <button class="side-item"><span class="side-icon">D</span><span>Documentos</span></button>
        <button class="side-item"><span class="side-icon">C</span><span>Contratos</span></button>
        <button class="side-item"><span class="side-icon">F</span><span>Financeiro</span></button>
      </div>

      <div class="side-section">
        <div class="side-label">Sistema</div>
        <button class="side-item active"><span class="side-icon">A</span><span>Administração</span><span class="side-meta">12</span></button>
        <div class="side-subnav">
          <button>Equipes</button>
          <button>Perfis e permissões</button>
          <button>Segurança e 2FA</button>
          <button>Integrações</button>
          <button>Logs e auditoria</button>
          <button class="current">Retenção e descarte</button>
          <button>Custos e limites</button>
        </div>
        <button class="side-item"><span class="side-icon">IA</span><span>IA Jurídica Assistiva</span></button>
        <button class="side-item"><span class="side-icon">PC</span><span>Portal do Cliente</span></button>
      </div>
    </aside>

    <header class="topbar">
      <button class="btn icon mobile-menu" id="openSidebar" aria-label="Abrir menu">☰</button>
      <div class="search" role="search">
        <span>⌕</span>
        <input id="globalSearch" placeholder="Busca global: política, descarte, cliente, documento, log..." />
      </div>
      <div class="top-actions">
        <button class="btn primary" id="newPolicyTop">+ Novo</button>
        <span class="chip hide-mobile"><span class="dot green"></span>Timer 01:26:18</span>
        <button class="btn icon hide-mobile" id="openNotifications" title="Notificações">◇</button>
        <button class="btn blue hide-mobile" id="openQueue">Fila 8</button>
        <span class="chip hide-mobile"><span class="dot yellow"></span>Integrações 2 pend.</span>
        <button class="btn icon hide-mobile" id="openAI">IA</button>
        <div class="user-pill">
          <div class="avatar">MD</div>
          <div>
            <div class="user-name">Maria Demo</div>
            <div class="user-role">Administração</div>
          </div>
        </div>
      </div>
    </header>

    <main>
      <nav class="breadcrumb">
        <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Retenção e descarte</strong>
      </nav>

      <section class="page-head">
        <div>
          <h1>Retenção e descarte</h1>
          <div class="subtitle">
            Governança rastreável de prazos de retenção, bloqueios legais, descarte seguro, aprovações humanas e simulações dry-run antes de qualquer ação crítica em documentos, logs, comunicações e backups.
          </div>
          <div class="head-badges">
            <span class="badge green"><span class="dot green"></span>Política ativa</span>
            <span class="badge yellow"><span class="dot yellow"></span>2 integrações pendentes</span>
            <span class="badge purple"><span class="dot purple"></span>Dry-run disponível</span>
            <span class="badge gold">Última auditoria: 22/06/2026 14:42</span>
          </div>
        </div>
        <div class="head-actions">
          <button class="btn blue" id="btnSimulate">Simular descarte</button>
          <button class="btn" id="btnLogs">Ver logs</button>
          <button class="btn primary" id="btnSavePolicy">Salvar política</button>
        </div>
      </section>

      <section class="grid-status">
        <article class="metric">
          <div class="metric-label">Itens sob política</div>
          <div class="metric-value">48.921</div>
          <div class="metric-note">Documentos, comunicações, logs e cópias de backup classificados por escopo.</div>
          <div class="metric-risk"><span class="dot green"></span>99,2% com regra vinculada</div>
        </article>
        <article class="metric">
          <div class="metric-label">Próximo descarte</div>
          <div class="metric-value">1.384</div>
          <div class="metric-note">Candidatos a descarte em 30 dias. Nenhum será apagado sem aprovação.</div>
          <div class="metric-risk"><span class="dot yellow"></span>212 exigem revisão DPO</div>
        </article>
        <article class="metric">
          <div class="metric-label">Bloqueios legais</div>
          <div class="metric-value">317</div>
          <div class="metric-note">Itens preservados por litígio, auditoria fiscal, investigação ou ordem interna.</div>
          <div class="metric-risk"><span class="dot purple"></span>12 vencem esta semana</div>
        </article>
        <article class="metric">
          <div class="metric-label">Risco operacional</div>
          <div class="metric-value">Médio</div>
          <div class="metric-note">Há pendência de validação no repositório de backups e no conector de e-mails.</div>
          <div class="metric-risk"><span class="dot red"></span>1 erro recuperável</div>
        </article>
      </section>

      <section class="admin-nav">
        <article class="nav-card">
          <div class="nav-k">Administração</div>
          <div class="nav-v">Segurança e 2FA</div>
          <div class="nav-s">Sessões, MFA e dispositivos</div>
        </article>
        <article class="nav-card">
          <div class="nav-k">Administração</div>
          <div class="nav-v">Logs e auditoria</div>
          <div class="nav-s">Trilha completa do sistema</div>
        </article>
        <article class="nav-card active">
          <div class="nav-k">Administração</div>
          <div class="nav-v">Retenção e descarte</div>
          <div class="nav-s">Políticas, dry-run e aprovação</div>
        </article>
        <article class="nav-card">
          <div class="nav-k">Administração</div>
          <div class="nav-v">Backups</div>
          <div class="nav-s">Snapshots e restauração</div>
        </article>
        <article class="nav-card">
          <div class="nav-k">Administração</div>
          <div class="nav-v">Custos e limites</div>
          <div class="nav-s">Consumo por integração</div>
        </article>
      </section>

      <section class="layout">
        <div class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-title">Matriz de retenção, descarte e preservação</div>
              <div class="panel-sub">Configure regras por escopo, responsável, permissão, fonte e trilha de auditoria. Ação crítica sempre exige confirmação humana simulada.</div>
            </div>
            <button class="btn small blue" id="btnAddRule">Adicionar regra</button>
          </div>

          <div class="tabs" aria-label="Abas de configuração">
            <button class="tab active" data-tab="config">Configuração</button>
            <button class="tab" data-tab="matrix">Matriz de itens</button>
            <button class="tab" data-tab="dryrun">Dry-run</button>
            <button class="tab" data-tab="states">Estados</button>
            <button class="tab" data-tab="audit">Auditoria</button>
          </div>

          <div class="panel-pad tab-panel" id="tab-config">
            <div class="workspace">
              <div>
                <div class="config-form">
                  <div class="field">
                    <label>Nome da configuração</label>
                    <input value="Política Geral de Retenção LegalOS Demo" />
                  </div>
                  <div class="field">
                    <label>Responsável técnico</label>
                    <select>
                      <option>Maria Demo Oliveira — DPO/Compliance</option>
                      <option>João Exemplo Santos — Sócio gestor</option>
                      <option>Equipe Administração — Operação</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Status</label>
                    <select id="statusPolicy">
                      <option>Ativa com aprovação prévia</option>
                      <option>Aguardando aprovação</option>
                      <option>Modo observação</option>
                      <option>Suspensa por auditoria</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Escopo principal</label>
                    <select>
                      <option>Documentos, e-mails, logs e backups</option>
                      <option>Apenas documentos e contratos</option>
                      <option>Apenas logs administrativos</option>
                      <option>Apenas comunicações externas</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Permissão mínima para descarte</label>
                    <select>
                      <option>Administrador + DPO/Compliance</option>
                      <option>Sócio gestor + responsável técnico</option>
                      <option>Comitê interno de aprovação</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Último teste</label>
                    <input value="22/06/2026 14:42 — dry-run sem exclusão real" />
                  </div>
                  <div class="field">
                    <label>Limite por lote</label>
                    <input value="500 itens por execução aprovada" />
                  </div>
                  <div class="field">
                    <label>Custo estimado mensal</label>
                    <input value="R$ 184,70 em armazenamento e auditoria" />
                  </div>
                  <div class="field full">
                    <label>Justificativa operacional</label>
                    <textarea>Preservar documentos sensíveis pelo prazo aplicável, bloquear itens vinculados a litígios e permitir descarte seguro apenas após simulação, aprovação humana e registro de auditoria.</textarea>
                  </div>
                </div>

                <div class="separator"></div>

                <div class="inline">
                  <button class="toggle on" id="toggleApproval" aria-label="Aprovação obrigatória"></button>
                  <div>
                    <strong style="font-size:13px">Exigir aprovação dupla para descarte definitivo</strong>
                    <div class="help">Quando ativo, nenhum descarte definitivo é executado sem responsável técnico e sócio gestor aprovando o mesmo lote.</div>
                  </div>
                </div>

                <div class="separator"></div>

                <div class="filters">
                  <div class="filter-left">
                    <button class="btn small blue" id="btnTestIntegration">Testar integrações</button>
                    <button class="btn small" id="btnExportAudit">Exportar auditoria</button>
                    <button class="btn small danger" id="btnDeactivate">Revogar política</button>
                  </div>
                  <div class="filter-right">
                    <span class="badge blue">Fonte: repositório demo</span>
                    <span class="badge gold">Versão v03</span>
                  </div>
                </div>

                <div class="state-box active" id="saveState">
                  <div class="state-title">Estado visual da configuração</div>
                  <div class="state-copy">
                    Alterações ainda não salvas. Ao clicar em “Salvar política”, o sistema abre confirmação com fonte, vínculo, status, permissão e auditoria. Nada termina em brinde invisível de toast; aqui a coisa aparece na mesa.
                  </div>
                </div>
              </div>

              <aside class="mini-panel">
                <div class="panel-title">Segredo/certificado mascarado</div>
                <div class="help" style="margin-top:6px">Usado para assinar manifesto de descarte e exportação de auditoria.</div>
                <div class="secret" style="margin-top:10px">cert_demo_retencao_••••_A9F2_2026</div>
                <div class="separator"></div>
                <div class="kv"><span>Status</span><strong><span class="badge yellow">Integração pendente</span></strong></div>
                <div class="kv"><span>Último teste</span><strong>Falhou em backup demo</strong></div>
                <div class="kv"><span>Permissão</span><strong>Administração.DPO</strong></div>
                <div class="kv"><span>Auditoria</span><strong>LOG-RET-8842</strong></div>
                <button class="btn small blue" style="width:100%;margin-top:10px" id="btnOpenCertificate">Ver certificado</button>
              </aside>
            </div>
          </div>

          <div class="panel-pad tab-panel" id="tab-matrix" hidden>
            <div class="filters">
              <div class="filter-left">
                <input class="compact-input" id="tableSearch" placeholder="Filtrar por escopo, cliente, regra..." />
                <select class="compact-input" id="statusFilter">
                  <option value="all">Todos os status</option>
                  <option value="active">Ativos</option>
                  <option value="approval">Aguardando aprovação</option>
                  <option value="blocked">Bloqueados</option>
                  <option value="pending">Integração pendente</option>
                </select>
                <button class="btn small" id="btnNoResult">Filtro sem resultado</button>
              </div>
              <div class="filter-right">
                <button class="btn small blue" id="btnBatch">Ação em lote</button>
                <button class="btn small" id="btnEmpty">Estado vazio</button>
              </div>
            </div>

            <div class="table-wrap" id="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th><input type="checkbox" class="checkbox" id="checkAll" /></th>
                    <th>Regra / configuração</th>
                    <th>Escopo</th>
                    <th>Responsável</th>
                    <th>Status</th>
                    <th>Retenção</th>
                    <th>Último teste</th>
                    <th>Risco</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody id="rulesBody">
                  <tr class="selected" data-status="active" data-title="Contratos societários">
                    <td><input type="checkbox" class="checkbox row-check" checked /></td>
                    <td><div class="item-title">Contratos societários e alterações</div><div class="item-sub">Vínculo: Grupo Horizonte S.A. · Fonte: Documentos</div></td>
                    <td>Contratos, anexos e versões assinadas</td>
                    <td>Maria Demo Oliveira</td>
                    <td><span class="badge green">Ativa</span></td>
                    <td>10 anos + bloqueio por litígio</td>
                    <td>22/06/2026 14:42</td>
                    <td><span class="badge yellow">Médio</span></td>
                    <td><div class="row-actions"><button class="btn small view-row">Preview</button><button class="btn small blue edit-row">Editar</button></div></td>
                  </tr>
                  <tr data-status="approval" data-title="E-mails comerciais">
                    <td><input type="checkbox" class="checkbox row-check" /></td>
                    <td><div class="item-title">E-mails comerciais com clientes</div><div class="item-sub">Vínculo: Atlas Equipamentos Ltda. · Fonte: Comunicações</div></td>
                    <td>Threads, anexos e metadados</td>
                    <td>João Exemplo Santos</td>
                    <td><span class="badge purple">Aguardando aprovação</span></td>
                    <td>5 anos, exceto hold legal</td>
                    <td>21/06/2026 18:10</td>
                    <td><span class="badge purple">Revisão</span></td>
                    <td><div class="row-actions"><button class="btn small view-row">Preview</button><button class="btn small blue edit-row">Editar</button></div></td>
                  </tr>
                  <tr data-status="blocked" data-title="Logs administrativos">
                    <td><input type="checkbox" class="checkbox row-check" /></td>
                    <td><div class="item-title">Logs administrativos críticos</div><div class="item-sub">Vínculo: Administração · Fonte: Auditoria</div></td>
                    <td>Login, permissões, certificados e revogações</td>
                    <td>Equipe Administração</td>
                    <td><span class="badge red">Bloqueio legal</span></td>
                    <td>Indeterminado enquanto houver hold</td>
                    <td>20/06/2026 09:35</td>
                    <td><span class="badge red">Alto</span></td>
                    <td><div class="row-actions"><button class="btn small view-row">Preview</button><button class="btn small blue edit-row">Editar</button></div></td>
                  </tr>
                  <tr data-status="pending" data-title="Backups de documentos">
                    <td><input type="checkbox" class="checkbox row-check" /></td>
                    <td><div class="item-title">Backups de documentos encerrados</div><div class="item-sub">Vínculo: Repositório Cloud Demo · Fonte: Backup</div></td>
                    <td>Snapshots, cópias frias e manifesto</td>
                    <td>Maria Demo Oliveira</td>
                    <td><span class="badge yellow">Integração pendente</span></td>
                    <td>180 dias após encerramento validado</td>
                    <td>Falha recuperável</td>
                    <td><span class="badge yellow">Médio</span></td>
                    <td><div class="row-actions"><button class="btn small view-row">Preview</button><button class="btn small blue edit-row">Editar</button></div></td>
                  </tr>
                  <tr data-status="active" data-title="Publicações fictícias">
                    <td><input type="checkbox" class="checkbox row-check" /></td>
                    <td><div class="item-title">Publicações fictícias de 19/06/2026</div><div class="item-sub">Vínculo: Processo demo · Fonte: Monitoramento</div></td>
                    <td>Publicações, recibos e leitura de equipe</td>
                    <td>João Exemplo Santos</td>
                    <td><span class="badge green">Ativa</span></td>
                    <td>6 anos após baixa operacional</td>
                    <td>19/06/2026 16:20</td>
                    <td><span class="badge green">Baixo</span></td>
                    <td><div class="row-actions"><button class="btn small view-row">Preview</button><button class="btn small blue edit-row">Editar</button></div></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="state-box" id="matrixState">
              <div class="empty-illustration">∅</div>
              <div class="state-title">Nenhum item encontrado</div>
              <div class="state-copy">O filtro atual não encontrou regras de retenção. Ajuste status, escopo ou termo de busca para recuperar a matriz.</div>
            </div>
          </div>

          <div class="panel-pad tab-panel" id="tab-dryrun" hidden>
            <div class="workspace">
              <div>
                <div class="mini-panel">
                  <div class="panel-title">Simulação dry-run de descarte</div>
                  <div class="help" style="margin-top:6px">A simulação calcula impactos sem apagar arquivos, sem revogar logs e sem acionar integrações externas reais.</div>
                  <div class="config-form" style="margin-top:13px">
                    <div class="field">
                      <label>Escopo da simulação</label>
                      <select id="dryScope">
                        <option>Itens elegíveis nos próximos 30 dias</option>
                        <option>Apenas documentos encerrados</option>
                        <option>Apenas backups e cópias frias</option>
                        <option>Apenas e-mails comerciais</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Cliente/vínculo</label>
                      <select>
                        <option>Todos os vínculos demonstrativos</option>
                        <option>Atlas Equipamentos Ltda.</option>
                        <option>Grupo Horizonte S.A.</option>
                        <option>Contrato Demo</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Modo de aprovação</label>
                      <select>
                        <option>Aguardar aprovação humana</option>
                        <option>Gerar pacote para comitê</option>
                        <option>Somente relatório técnico</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Manifesto de auditoria</label>
                      <input value="MAN-RET-2026-0622-DEMO" />
                    </div>
                  </div>
                  <div class="separator"></div>
                  <div class="inline">
                    <button class="btn blue" id="btnRunDry">Executar dry-run</button>
                    <button class="btn" id="btnPendingApproval">Enviar para aprovação</button>
                    <button class="btn danger" id="btnCriticalDiscard">Descarte definitivo</button>
                  </div>
                </div>

                <div class="state-box active" id="dryResult">
                  <div class="state-title">Dry-run aguardando execução</div>
                  <div class="state-copy">Escolha o escopo e execute a simulação para visualizar itens elegíveis, bloqueios, custo estimado, impacto em backup e necessidade de aprovação.</div>
                </div>
              </div>

              <aside class="mini-panel">
                <div class="panel-title">Resumo de impacto previsto</div>
                <div class="kv"><span>Elegíveis</span><strong id="impactEligible">—</strong></div>
                <div class="kv"><span>Bloqueados</span><strong id="impactBlocked">—</strong></div>
                <div class="kv"><span>Custo evitado</span><strong id="impactCost">—</strong></div>
                <div class="kv"><span>Risco</span><strong id="impactRisk"><span class="badge blue">Não calculado</span></strong></div>
                <div class="separator"></div>
                <div class="context-ai">
                  <div class="ai-title"><span class="badge purple">IA contextual</span></div>
                  <div class="ai-copy" id="aiDryCopy">A IA só recomenda classificação e inconsistências. Não aprova, não descarta e não substitui validação humana.</div>
                  <div class="ai-foot">Fonte: matriz local demo · LOG-IA-RET-2219</div>
                </div>
              </aside>
            </div>
          </div>

          <div class="panel-pad tab-panel" id="tab-states" hidden>
            <div class="grid-status">
              <button class="metric" id="showLoading" style="text-align:left">
                <div class="metric-label">Estado</div>
                <div class="metric-value">Carregando</div>
                <div class="metric-note">Skeleton operacional para consultas ou matriz pesada.</div>
              </button>
              <button class="metric" id="showError" style="text-align:left">
                <div class="metric-label">Estado</div>
                <div class="metric-value">Erro</div>
                <div class="metric-note">Erro recuperável com reprocessamento e fonte.</div>
              </button>
              <button class="metric" id="showNoPermission" style="text-align:left">
                <div class="metric-label">Estado</div>
                <div class="metric-value">Sem permissão</div>
                <div class="metric-note">Bloqueio por perfil, permissão e auditoria.</div>
              </button>
              <button class="metric" id="showPending" style="text-align:left">
                <div class="metric-label">Estado</div>
                <div class="metric-value">Pendente</div>
                <div class="metric-note">Integração/certificado aguardando validação.</div>
              </button>
            </div>

            <div class="state-box active" id="stateShowcase">
              <div class="state-title">Escolha um estado acima</div>
              <div class="state-copy">Cada botão altera visualmente o estado da tela, com fonte, vínculo, status e auditoria.</div>
            </div>
          </div>

          <div class="panel-pad tab-panel" id="tab-audit" hidden>
            <div class="filters">
              <div class="filter-left">
                <button class="btn small blue" id="btnRefreshLogs">Atualizar logs</button>
                <button class="btn small" id="btnExportAudit2">Exportar auditoria</button>
              </div>
              <span class="badge gold">Manifesto MAN-RET-2026-0622-DEMO</span>
            </div>
            <div class="log-list" id="logList">
              <div class="log">
                <div><strong>Dry-run executado</strong><small>Maria Demo Oliveira simulou 1.384 candidatos. Nenhum item excluído. Fonte: matriz local demo.</small></div>
                <span class="badge blue">22/06/2026 14:42</span>
              </div>
              <div class="log">
                <div><strong>Bloqueio legal preservado</strong><small>317 itens mantidos por vínculo com litígio, auditoria ou investigação interna.</small></div>
                <span class="badge purple">22/06/2026 14:39</span>
              </div>
              <div class="log">
                <div><strong>Falha recuperável em backup</strong><small>Conector de backup demo não confirmou manifesto. Reprocessamento disponível.</small></div>
                <span class="badge yellow">22/06/2026 14:31</span>
              </div>
              <div class="log">
                <div><strong>Configuração editada</strong><small>Permissão mínima alterada para Administrador + DPO/Compliance. Auditoria LOG-RET-8842.</small></div>
                <span class="badge green">21/06/2026 18:10</span>
              </div>
            </div>
          </div>
        </div>

        <aside class="panel preview" aria-label="Preview lateral">
          <div class="panel-head">
            <div>
              <div class="panel-title">Preview da regra selecionada</div>
              <div class="panel-sub" id="previewSubtitle">Contratos societários e alterações</div>
            </div>
            <span class="badge green" id="previewBadge">Ativa</span>
          </div>
          <div class="preview-section">
            <div class="kv"><span>Configuração</span><strong id="pConfig">Contratos societários</strong></div>
            <div class="kv"><span>Vínculo</span><strong id="pLink">Grupo Horizonte S.A.</strong></div>
            <div class="kv"><span>Fonte</span><strong id="pSource">Documentos</strong></div>
            <div class="kv"><span>Permissão</span><strong id="pPermission">Administração.DPO</strong></div>
            <div class="kv"><span>Status</span><strong id="pStatus">Ativa com aprovação dupla</strong></div>
            <div class="kv"><span>Risco</span><strong id="pRisk">Médio</strong></div>
          </div>
          <div class="preview-section">
            <div class="panel-title">Ações específicas</div>
            <div class="inline" style="margin-top:10px">
              <button class="btn small blue" id="previewEdit">Editar</button>
              <button class="btn small" id="previewTest">Testar</button>
              <button class="btn small danger" id="previewRevoke">Revogar</button>
            </div>
          </div>
          <div class="preview-section">
            <div class="panel-title">Trilha recente</div>
            <div class="timeline" style="margin-top:12px">
              <div class="event">
                <div class="event-line"></div>
                <div><div class="event-title">Último dry-run validado</div><div class="event-meta">22/06/2026 14:42 · 0 exclusões reais · LOG-RET-8842</div></div>
              </div>
              <div class="event">
                <div class="event-line" style="background:var(--purple)"></div>
                <div><div class="event-title">IA classificou inconsistência</div><div class="event-meta">12 itens sem vínculo documental completo · revisão humana pendente</div></div>
              </div>
              <div class="event">
                <div class="event-line" style="background:var(--yellow)"></div>
                <div><div class="event-title">Backup pendente</div><div class="event-meta">Manifesto aguardando confirmação do repositório demo</div></div>
              </div>
            </div>
          </div>
          <div class="preview-section">
            <div class="context-ai">
              <div class="ai-title">IA contextual auditável</div>
              <div class="ai-copy">Recomendação: manter aprovação dupla ativa enquanto houver pendência no conector de backup. O descarte definitivo deve ficar bloqueado até novo teste bem-sucedido.</div>
              <div class="ai-foot">Fonte: LOG-IA-RET-2220 · Política v03</div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  </div>

  <div class="mobile-tabs" aria-label="Navegação mobile">
    <button class="active" data-mobile-tab="config">Config</button>
    <button data-mobile-tab="matrix">Matriz</button>
    <button data-mobile-tab="dryrun">Dry-run</button>
    <button data-mobile-tab="audit">Logs</button>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer" aria-modal="true" role="dialog">
    <div class="drawer-head">
      <div>
        <div class="panel-title" id="drawerTitle">Adicionar regra de retenção</div>
        <div class="panel-sub" id="drawerSub">Defina escopo, fonte, responsável, prazo e permissões.</div>
      </div>
      <button class="btn icon" id="closeDrawer">×</button>
    </div>
    <div class="drawer-body" id="drawerBody">
      <div class="config-form">
        <div class="field full">
          <label>Nome da regra</label>
          <input value="Nova regra demonstrativa" />
        </div>
        <div class="field">
          <label>Escopo</label>
          <select>
            <option>Documentos encerrados</option>
            <option>E-mails comerciais</option>
            <option>Logs administrativos</option>
            <option>Backups</option>
          </select>
        </div>
        <div class="field">
          <label>Fonte</label>
          <select>
            <option>Documentos</option>
            <option>Comunicações</option>
            <option>Auditoria</option>
            <option>Backup</option>
          </select>
        </div>
        <div class="field">
          <label>Prazo de retenção</label>
          <input value="5 anos após encerramento" />
        </div>
        <div class="field">
          <label>Responsável</label>
          <select>
            <option>Maria Demo Oliveira</option>
            <option>João Exemplo Santos</option>
          </select>
        </div>
        <div class="field full">
          <label>Observação de auditoria</label>
          <textarea>Regra criada para demonstração de governança, sem dados reais e sem execução externa.</textarea>
        </div>
      </div>
      <div class="separator"></div>
      <div class="wizard-steps">
        <div class="wizard-step">
          <div class="step-num">1</div>
          <div><div class="step-title">Fonte validada</div><div class="step-sub">Documentos demo disponíveis para classificação.</div></div>
          <span class="badge green">OK</span>
        </div>
        <div class="wizard-step">
          <div class="step-num">2</div>
          <div><div class="step-title">Permissão exigida</div><div class="step-sub">Administrador + DPO/Compliance para salvar.</div></div>
          <span class="badge blue">Obrigatório</span>
        </div>
        <div class="wizard-step">
          <div class="step-num">3</div>
          <div><div class="step-title">Auditoria preparada</div><div class="step-sub">Registro LOG-RET-DRAFT será gerado.</div></div>
          <span class="badge gold">Rastreável</span>
        </div>
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" id="drawerTest">Testar regra</button>
      <button class="btn primary" id="drawerSave">Salvar rascunho</button>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop"></div>
  <section class="modal" id="modal" aria-modal="true" role="dialog">
    <div class="modal-head">
      <div>
        <div class="panel-title" id="modalTitle">Confirmação necessária</div>
        <div class="panel-sub" id="modalSub">Ação administrativa sensível exige validação humana simulada.</div>
      </div>
      <button class="btn icon" id="closeModal">×</button>
    </div>
    <div class="modal-body" id="modalBody">
      <div class="mini-panel">
        <div class="kv"><span>Fonte</span><strong id="mSource">Matriz de retenção demo</strong></div>
        <div class="kv"><span>Vínculo</span><strong id="mLink">Política Geral v03</strong></div>
        <div class="kv"><span>Status</span><strong id="mStatus">Aguardando confirmação</strong></div>
        <div class="kv"><span>Permissão</span><strong id="mPermission">Administrador + DPO/Compliance</strong></div>
        <div class="kv"><span>Auditoria</span><strong id="mAudit">LOG-RET-CONFIRM-2026</strong></div>
      </div>
      <div class="separator"></div>
      <label>Digite CONFIRMAR para liberar a ação simulada</label>
      <input id="confirmInput" placeholder="CONFIRMAR" style="width:100%;margin-top:8px" />
      <div class="help" style="margin-top:8px">Esta interface é demonstrativa. Nenhum dado real será apagado, exportado, transmitido ou revogado.</div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="cancelModal">Cancelar</button>
      <button class="btn primary" id="confirmModal">Confirmar ação</button>
    </div>
  </section>

  <section class="bottom-sheet" id="bottomSheet">
    <div class="inline" style="justify-content:space-between">
      <strong id="sheetTitle">Ação mobile</strong>
      <button class="btn small icon" id="closeSheet">×</button>
    </div>
    <div class="state-copy" id="sheetCopy" style="margin-top:8px">Painel compacto de ação administrativa.</div>
    <div class="inline" style="margin-top:12px">
      <button class="btn small blue">Ver detalhes</button>
      <button class="btn small">Auditoria</button>
    </div>
  </section>

  <script>
    const $ = (sel, root=document) => root.querySelector(sel);
    const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

    const sidebar = $('#sidebar');
    const drawer = $('#drawer');
    const drawerBackdrop = $('#drawerBackdrop');
    const modal = $('#modal');
    const modalBackdrop = $('#modalBackdrop');
    const bottomSheet = $('#bottomSheet');

    function openDrawer(title, sub, bodyMode){
      $('#drawerTitle').textContent = title || 'Adicionar regra de retenção';
      $('#drawerSub').textContent = sub || 'Defina escopo, fonte, responsável, prazo e permissões.';
      drawer.classList.add('open');
      drawerBackdrop.classList.add('open');
      if(bodyMode === 'certificate'){
        $('#drawerBody').innerHTML = `
          <div class="mini-panel">
            <div class="panel-title">Certificado demonstrativo de assinatura</div>
            <div class="help" style="margin-top:6px">Credencial mascarada usada para assinar manifestos de descarte e relatórios de auditoria.</div>
            <div class="secret" style="margin-top:10px">cert_demo_retencao_••••_A9F2_2026</div>
            <div class="separator"></div>
            <div class="kv"><span>Status</span><strong><span class="badge yellow">Integração pendente</span></strong></div>
            <div class="kv"><span>Último teste</span><strong>22/06/2026 14:31 — falha recuperável</strong></div>
            <div class="kv"><span>Fonte</span><strong>Repositório Cloud Demo</strong></div>
            <div class="kv"><span>Auditoria</span><strong>LOG-CERT-RET-221</strong></div>
          </div>
          <div class="separator"></div>
          <button class="btn blue" onclick="showModal('Testar certificado', 'O teste valida apenas conexão demonstrativa e gera trilha de auditoria.', 'Certificado mascarado', 'Repositório Cloud Demo', 'Teste pendente', 'Administração.Integrações', 'LOG-CERT-TEST-2026')">Testar certificado</button>
        `;
      }
      if(window.innerWidth <= 860) sidebar.classList.remove('open');
    }

    function closeDrawer(){
      drawer.classList.remove('open');
      drawerBackdrop.classList.remove('open');
    }

    function showModal(title, sub, source, link, status, permission, audit){
      $('#modalTitle').textContent = title;
      $('#modalSub').textContent = sub;
      $('#mSource').textContent = source;
      $('#mLink').textContent = link;
      $('#mStatus').textContent = status;
      $('#mPermission').textContent = permission;
      $('#mAudit').textContent = audit;
      $('#confirmInput').value = '';
      modal.classList.add('open');
      modalBackdrop.classList.add('open');
    }

    function closeModal(){
      modal.classList.remove('open');
      modalBackdrop.classList.remove('open');
    }

    function setTab(name){
      $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
      $$('.tab-panel').forEach(p => p.hidden = p.id !== 'tab-' + name);
      $$('.mobile-tabs button').forEach(b => b.classList.toggle('active', b.dataset.mobileTab === name));
    }

    $$('.tab').forEach(btn => btn.addEventListener('click', () => setTab(btn.dataset.tab)));
    $$('.mobile-tabs button').forEach(btn => btn.addEventListener('click', () => setTab(btn.dataset.mobileTab)));

    $('#openSidebar').addEventListener('click', () => sidebar.classList.toggle('open'));
    $('#closeDrawer').addEventListener('click', closeDrawer);
    drawerBackdrop.addEventListener('click', closeDrawer);
    $('#closeModal').addEventListener('click', closeModal);
    $('#cancelModal').addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    $('#btnAddRule').addEventListener('click', () => openDrawer('Adicionar regra de retenção', 'Crie regra com escopo, prazo, permissão e auditoria.'));
    $('#newPolicyTop').addEventListener('click', () => openDrawer('Nova política administrativa', 'Wizard para política de retenção, descarte e preservação.'));
    $('#previewEdit').addEventListener('click', () => openDrawer('Editar regra selecionada', 'Altere retenção, escopo, responsável e justificativa.'));
    $('#btnOpenCertificate').addEventListener('click', () => openDrawer('Certificado mascarado', 'Detalhe técnico com status, fonte e auditoria.', 'certificate'));

    $('#btnSavePolicy').addEventListener('click', () => showModal(
      'Salvar política de retenção',
      'Confirme a alteração da política ativa. A mudança será registrada em auditoria.',
      'Formulário de configuração',
      'Política Geral de Retenção LegalOS Demo',
      'Aguardando confirmação humana',
      'Administrador + DPO/Compliance',
      'LOG-RET-SAVE-2026-0622'
    ));

    $('#btnDeactivate').addEventListener('click', () => showModal(
      'Revogar política ativa',
      'Revogação é ação sensível e bloqueia novas execuções até nova aprovação.',
      'Política Geral v03',
      'Retenção e descarte',
      'Revogação pendente',
      'Sócio gestor + DPO/Compliance',
      'LOG-RET-REVOKE-2026'
    ));

    $('#previewRevoke').addEventListener('click', () => showModal(
      'Revogar regra selecionada',
      'Esta ação suspende a regra e preserva histórico, manifesto e vínculo.',
      'Matriz de retenção demo',
      $('#pConfig').textContent,
      'Revogação pendente',
      'Administrador + DPO/Compliance',
      'LOG-RET-RULE-REVOKE'
    ));

    $('#btnCriticalDiscard').addEventListener('click', () => showModal(
      'Descarte definitivo bloqueado',
      'A execução definitiva só é liberada após dry-run, teste de integração e aprovação dupla.',
      'Dry-run de descarte',
      '1.384 candidatos demonstrativos',
      'Bloqueado por integração pendente',
      'Administrador + DPO/Compliance + Sócio gestor',
      'LOG-RET-CRITICAL-BLOCK'
    ));

    $('#btnExportAudit').addEventListener('click', () => showModal(
      'Exportar auditoria',
      'O pacote inclui manifesto, trilha de ações, fonte, vínculo, status e permissões.',
      'Logs e auditoria',
      'MAN-RET-2026-0622-DEMO',
      'Exportação pendente',
      'Administração.Auditoria',
      'LOG-RET-EXPORT-2026'
    ));
    $('#btnExportAudit2').addEventListener('click', () => $('#btnExportAudit').click());

    $('#btnLogs').addEventListener('click', () => setTab('audit'));
    $('#btnSimulate').addEventListener('click', () => setTab('dryrun'));

    $('#btnTestIntegration').addEventListener('click', () => {
      const box = $('#saveState');
      box.classList.add('active');
      box.innerHTML = `
        <div class="state-title">Teste de integração executado</div>
        <div class="state-copy">Resultado: e-mail demo OK, documentos OK, auditoria OK, backup com erro recuperável. Fonte: conectores demonstrativos. Auditoria LOG-INT-RET-552.</div>
      `;
    });

    $('#drawerTest').addEventListener('click', () => {
      $('#drawerBody').insertAdjacentHTML('beforeend', `
        <div class="state-box active">
          <div class="state-title">Teste da regra concluído</div>
          <div class="state-copy">12 itens seriam classificados, 3 ficariam bloqueados por hold legal e 0 seriam descartados nesta etapa.</div>
        </div>
      `);
    });

    $('#drawerSave').addEventListener('click', () => showModal(
      'Salvar rascunho de regra',
      'O rascunho fica inativo até aprovação humana e teste dry-run.',
      'Drawer de configuração',
      'Nova regra demonstrativa',
      'Rascunho pendente',
      'Administrador + DPO/Compliance',
      'LOG-RET-DRAFT'
    ));

    $('#confirmModal').addEventListener('click', () => {
      const ok = $('#confirmInput').value.trim().toUpperCase() === 'CONFIRMAR';
      if(!ok){
        $('#modalSub').textContent = 'Digite CONFIRMAR para registrar a validação humana simulada.';
        $('#confirmInput').focus();
        return;
      }
      $('#modalBody').innerHTML = `
        <div class="state-box active">
          <div class="state-title">Ação confirmada e auditada</div>
          <div class="state-copy">Registro criado com fonte, vínculo, status, permissão e auditoria. Nenhuma chamada externa real foi realizada.</div>
        </div>
        <div class="mini-panel" style="margin-top:12px">
          <div class="kv"><span>Auditoria</span><strong>${$('#mAudit').textContent}</strong></div>
          <div class="kv"><span>Confirmado por</span><strong>Maria Demo Oliveira</strong></div>
          <div class="kv"><span>Data</span><strong>22/06/2026 15:00</strong></div>
        </div>
      `;
      $('#modalTitle').textContent = 'Confirmação registrada';
      $('#modalSub').textContent = 'A operação foi concluída no ambiente demonstrativo.';
    });

    $('#btnRunDry').addEventListener('click', () => {
      $('#dryResult').classList.add('active');
      $('#dryResult').innerHTML = `
        <div class="state-title">Dry-run concluído sem exclusão real</div>
        <div class="state-copy">
          Resultado: 1.384 itens elegíveis, 317 bloqueados por hold legal, 212 aguardando aprovação DPO e 1 integração de backup pendente. Manifesto MAN-RET-2026-0622-DEMO atualizado.
        </div>
        <div class="separator"></div>
        <div class="inline">
          <span class="badge green">Documentos OK</span>
          <span class="badge green">Logs OK</span>
          <span class="badge yellow">Backup pendente</span>
          <span class="badge purple">Aprovação necessária</span>
        </div>
      `;
      $('#impactEligible').textContent = '1.384';
      $('#impactBlocked').textContent = '317';
      $('#impactCost').textContent = 'R$ 74,20/mês';
      $('#impactRisk').innerHTML = '<span class="badge yellow">Médio</span>';
      $('#aiDryCopy').textContent = 'A IA encontrou 12 itens sem vínculo completo e recomenda bloqueio temporário até revisão humana. Aprovação dupla continua recomendada.';
    });

    $('#btnPendingApproval').addEventListener('click', () => {
      $('#dryResult').classList.add('active');
      $('#dryResult').innerHTML = `
        <div class="state-title">Lote enviado para aprovação</div>
        <div class="state-copy">Status: aguardando aprovação de Maria Demo Oliveira e João Exemplo Santos. Prazo interno: 2 dias úteis. Auditoria LOG-RET-APPROVAL-882.</div>
      `;
    });

    $('#btnBatch').addEventListener('click', () => showModal(
      'Ação em lote na matriz',
      'A aplicação em lote afeta apenas regras selecionadas e exige auditoria.',
      'Matriz de retenção',
      '3 regras selecionadas',
      'Aguardando aprovação',
      'Administração.Configurações',
      'LOG-RET-BATCH-2026'
    ));

    $('#btnNoResult').addEventListener('click', () => {
      $('#tableWrap').style.display = 'none';
      $('#matrixState').classList.add('active');
      $('#matrixState').innerHTML = `
        <div class="empty-illustration">⌕</div>
        <div class="state-title">Filtro sem resultado</div>
        <div class="state-copy">Nenhuma regra combina com o filtro aplicado. Fonte: matriz de retenção demo. Auditoria de consulta LOG-RET-FILTER.</div>
      `;
    });

    $('#btnEmpty').addEventListener('click', () => {
      $('#tableWrap').style.display = 'none';
      $('#matrixState').classList.add('active');
      $('#matrixState').innerHTML = `
        <div class="empty-illustration">+</div>
        <div class="state-title">Nenhuma regra cadastrada neste escopo</div>
        <div class="state-copy">Use “Adicionar regra” para criar a primeira política de retenção para o escopo selecionado.</div>
        <button class="btn small blue" style="margin-top:10px" onclick="openDrawer('Adicionar primeira regra', 'Crie a política inicial para este escopo.')">Adicionar regra</button>
      `;
    });

    $('#tableSearch').addEventListener('input', filterRows);
    $('#statusFilter').addEventListener('change', filterRows);

    function filterRows(){
      $('#tableWrap').style.display = 'block';
      $('#matrixState').classList.remove('active');
      const text = $('#tableSearch').value.toLowerCase();
      const status = $('#statusFilter').value;
      let visible = 0;
      $$('#rulesBody tr').forEach(row => {
        const matchText = row.textContent.toLowerCase().includes(text);
        const matchStatus = status === 'all' || row.dataset.status === status;
        const show = matchText && matchStatus;
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      if(visible === 0){
        $('#tableWrap').style.display = 'none';
        $('#matrixState').classList.add('active');
        $('#matrixState').innerHTML = `
          <div class="empty-illustration">⌕</div>
          <div class="state-title">Filtro sem resultado</div>
          <div class="state-copy">Nenhuma regra encontrada para o termo informado. Ajuste a busca ou limpe os filtros.</div>
        `;
      }
    }

    $$('.view-row').forEach(btn => btn.addEventListener('click', e => {
      const row = e.target.closest('tr');
      const title = row.querySelector('.item-title').textContent;
      const sub = row.querySelector('.item-sub').textContent;
      $$('#rulesBody tr').forEach(r => r.classList.remove('selected'));
      row.classList.add('selected');
      $('#previewSubtitle').textContent = title;
      $('#pConfig').textContent = title.replace(' e alterações','');
      $('#pLink').textContent = sub.split('·')[0].replace('Vínculo:','').trim();
      $('#pSource').textContent = sub.split('Fonte:')[1]?.trim() || 'Matriz demo';
      const badge = row.querySelector('.badge').cloneNode(true);
      $('#previewBadge').replaceWith(badge);
      badge.id = 'previewBadge';
      $('#pStatus').textContent = row.children[4].innerText;
      $('#pRisk').textContent = row.children[7].innerText;
      if(window.innerWidth <= 860){
        $('#sheetTitle').textContent = title;
        $('#sheetCopy').textContent = 'Preview compacto aberto com vínculo, fonte, status e auditoria da regra selecionada.';
        bottomSheet.classList.add('open');
      }
    }));

    $$('.edit-row').forEach(btn => btn.addEventListener('click', e => {
      const title = e.target.closest('tr').querySelector('.item-title').textContent;
      openDrawer('Editar: ' + title, 'Altere escopo, prazo, permissão e justificativa da regra selecionada.');
    }));

    $('#previewTest').addEventListener('click', () => {
      setTab('dryrun');
      $('#dryResult').classList.add('active');
      $('#dryResult').innerHTML = `
        <div class="state-title">Teste da regra selecionada</div>
        <div class="state-copy">A regra “${$('#pConfig').textContent}” encontrou 241 itens, 19 bloqueios legais e 0 descarte definitivo. Fonte: preview lateral. Auditoria LOG-RET-PREVIEW-TEST.</div>
      `;
    });

    $('#showLoading').addEventListener('click', () => {
      $('#stateShowcase').classList.add('active');
      $('#stateShowcase').innerHTML = `
        <div class="state-title">Carregando matriz de retenção</div>
        <div class="skeleton">
          <div class="sk" style="width:95%"></div>
          <div class="sk" style="width:78%"></div>
          <div class="sk" style="width:88%"></div>
          <div class="sk" style="width:62%"></div>
        </div>
      `;
    });

    $('#showError').addEventListener('click', () => {
      $('#stateShowcase').classList.add('active');
      $('#stateShowcase').innerHTML = `
        <div class="state-title">Erro recuperável no conector de backup</div>
        <div class="state-copy">O manifesto não foi confirmado pelo repositório demo. Fonte: Backup Demo. Vínculo: MAN-RET-2026-0622. Status: reprocessamento disponível. Auditoria LOG-RET-ERR-551.</div>
        <button class="btn small blue" style="margin-top:10px" onclick="document.getElementById('stateShowcase').innerHTML='<div class=&quot;state-title&quot;>Reprocessamento solicitado</div><div class=&quot;state-copy&quot;>Nova tentativa registrada em LOG-RET-RETRY-552. Aguardando retorno da integração demonstrativa.</div>'">Reprocessar</button>
      `;
    });

    $('#showNoPermission').addEventListener('click', () => {
      $('#stateShowcase').classList.add('active');
      $('#stateShowcase').innerHTML = `
        <div class="state-title">Sem permissão para descarte definitivo</div>
        <div class="state-copy">Usuário atual possui Administração.Configurações, mas a ação exige Administração.DPO + Sócio gestor. Fonte: controle de perfis. Auditoria LOG-PERM-RET-120.</div>
      `;
    });

    $('#showPending').addEventListener('click', () => {
      $('#stateShowcase').classList.add('active');
      $('#stateShowcase').innerHTML = `
        <div class="state-title">Integração pendente</div>
        <div class="state-copy">Certificado mascarado ainda não validou assinatura de manifesto. Descarte definitivo permanece bloqueado até teste bem-sucedido.</div>
        <span class="badge yellow" style="margin-top:10px">cert_demo_retencao_••••_A9F2_2026</span>
      `;
    });

    $('#btnRefreshLogs').addEventListener('click', () => {
      $('#logList').insertAdjacentHTML('afterbegin', `
        <div class="log">
          <div><strong>Logs atualizados</strong><small>Consulta manual executada por Maria Demo Oliveira. Fonte: auditoria local demo.</small></div>
          <span class="badge blue">Agora</span>
        </div>
      `);
    });

    $('#openNotifications').addEventListener('click', () => {
      $('#sheetTitle').textContent = 'Notificações administrativas';
      $('#sheetCopy').textContent = '2 aprovações de descarte aguardando revisão e 1 conector de backup com erro recuperável.';
      bottomSheet.classList.add('open');
    });
    $('#openQueue').addEventListener('click', () => {
      $('#sheetTitle').textContent = 'Fila de automações';
      $('#sheetCopy').textContent = '8 rotinas aguardam janela segura: 3 classificações, 2 exportações, 2 testes e 1 reprocessamento.';
      bottomSheet.classList.add('open');
    });
    $('#openAI').addEventListener('click', () => {
      $('#sheetTitle').textContent = 'IA contextual auditável';
      $('#sheetCopy').textContent = 'A IA recomenda revisar 12 itens sem vínculo completo antes da aprovação do lote. Fonte: LOG-IA-RET-2220.';
      bottomSheet.classList.add('open');
    });
    $('#closeSheet').addEventListener('click', () => bottomSheet.classList.remove('open'));

    $('#toggleApproval').addEventListener('click', e => e.currentTarget.classList.toggle('on'));

    $('#checkAll').addEventListener('change', e => {
      $$('.row-check').forEach(c => c.checked = e.target.checked);
    });

    $('#globalSearch').addEventListener('input', e => {
      if(e.target.value.length > 2){
        $('#saveState').classList.add('active');
        $('#saveState').innerHTML = `
          <div class="state-title">Busca global aplicada</div>
          <div class="state-copy">Termo: “${e.target.value.replace(/[<>]/g,'')}”. Resultado demonstrativo: matriz, logs e política atualizados visualmente sem consulta externa real.</div>
        `;
      }
    });
  </script>
</body>
</html>
```
