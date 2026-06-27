URL: https://chatgpt.com/c/6a397de9-f9f8-83e9-9231-f6f69dac4b03
TITLE: Tela Backup e Restauração
NUMBER: 165
SLUG: administracao-backup-e-restauracao

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>LegalOS - Backup e restauração</title>
  <style>
    :root{
      --bg:#070b14;
      --bg2:#0b1220;
      --panel:#101827;
      --panel2:#121d2f;
      --panel3:#0d1524;
      --line:rgba(255,255,255,.09);
      --line2:rgba(197,160,33,.22);
      --text:#edf2ff;
      --muted:#9ba8bd;
      --soft:#c9d3e6;
      --gold:#c5a021;
      --gold2:#f1d36d;
      --blue:#2e8cff;
      --blue2:#61a7ff;
      --green:#2dd48f;
      --yellow:#f3c74f;
      --red:#ff5d6c;
      --purple:#a970ff;
      --shadow:0 18px 45px rgba(0,0,0,.34);
      --radius:16px;
      --radius2:12px;
      --sidebar:284px;
      --topbar:72px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      background:
        radial-gradient(circle at 20% -20%, rgba(46,140,255,.16), transparent 34%),
        radial-gradient(circle at 78% 0%, rgba(197,160,33,.12), transparent 31%),
        linear-gradient(135deg, #070b14 0%, #0b1220 48%, #080d18 100%);
      color:var(--text);
      font-family:var(--font);
      font-size:14px;
      overflow:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    .app{display:grid;grid-template-columns:var(--sidebar) 1fr;height:100vh;min-height:0}
    .sidebar{
      background:linear-gradient(180deg, rgba(13,21,36,.98), rgba(7,11,20,.97));
      border-right:1px solid var(--line);
      padding:18px 14px;
      display:flex;
      flex-direction:column;
      gap:16px;
      min-width:0;
    }
    .brand{
      display:flex;align-items:center;gap:12px;
      padding:10px 10px 14px;
      border-bottom:1px solid var(--line);
    }
    .mark{
      width:38px;height:38px;border-radius:12px;
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(46,140,255,.85));
      box-shadow:0 12px 30px rgba(46,140,255,.14);
      position:relative;
    }
    .mark:after{
      content:"";
      position:absolute;inset:9px 11px;
      border:1px solid rgba(255,255,255,.65);
      border-radius:7px;
    }
    .brand strong{display:block;font-size:15px;letter-spacing:.3px}
    .brand span{display:block;color:var(--muted);font-size:12px;margin-top:2px}
    .nav-title{
      color:#7f8ca3;
      text-transform:uppercase;
      font-size:11px;
      letter-spacing:.12em;
      padding:0 10px;
      margin-top:2px;
    }
    .nav{display:flex;flex-direction:column;gap:4px;overflow:auto;padding-right:2px}
    .nav button{
      border:0;
      background:transparent;
      color:#b9c4d7;
      border-radius:12px;
      padding:10px 11px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      text-align:left;
    }
    .nav button:hover{background:rgba(255,255,255,.05);color:#fff}
    .nav button.active{
      background:linear-gradient(90deg, rgba(197,160,33,.16), rgba(46,140,255,.10));
      color:#fff;
      box-shadow:inset 3px 0 0 var(--gold);
    }
    .nav .label{display:flex;align-items:center;gap:10px;min-width:0}
    .dot{
      width:8px;height:8px;border-radius:50%;
      background:#526077;
      flex:0 0 auto;
    }
    .active .dot{background:var(--gold);box-shadow:0 0 0 4px rgba(197,160,33,.11)}
    .pill{
      font-size:11px;
      border:1px solid var(--line);
      color:#9ca9bc;
      padding:2px 7px;
      border-radius:99px;
      white-space:nowrap;
    }
    .sidebar-footer{
      margin-top:auto;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:14px;
      padding:12px;
    }
    .sidebar-footer strong{font-size:13px}
    .sidebar-footer p{margin:6px 0 10px;color:var(--muted);font-size:12px;line-height:1.35}
    .mini-progress{height:6px;background:rgba(255,255,255,.08);border-radius:99px;overflow:hidden}
    .mini-progress i{display:block;height:100%;width:74%;background:linear-gradient(90deg,var(--gold),var(--blue));border-radius:99px}

    .main{min-width:0;display:grid;grid-template-rows:var(--topbar) 1fr;height:100vh}
    .topbar{
      border-bottom:1px solid var(--line);
      background:rgba(10,16,28,.82);
      backdrop-filter:blur(18px);
      display:flex;
      align-items:center;
      gap:12px;
      padding:0 20px;
      min-width:0;
    }
    .menu-mobile{display:none}
    .search{
      flex:1;
      max-width:570px;
      display:flex;
      align-items:center;
      gap:10px;
      background:rgba(255,255,255,.055);
      border:1px solid var(--line);
      border-radius:14px;
      padding:10px 13px;
      color:var(--muted);
      min-width:180px;
    }
    .search input{
      width:100%;
      background:transparent;
      border:0;
      outline:0;
      color:var(--text);
    }
    .top-actions{
      display:flex;align-items:center;gap:8px;margin-left:auto;
      min-width:0;
    }
    .btn{
      border:1px solid var(--line);
      color:var(--text);
      background:rgba(255,255,255,.05);
      border-radius:12px;
      padding:9px 12px;
      display:inline-flex;
      align-items:center;
      gap:8px;
      white-space:nowrap;
      transition:.18s ease;
    }
    .btn:hover{border-color:rgba(255,255,255,.2);background:rgba(255,255,255,.08);transform:translateY(-1px)}
    .btn.primary{
      border-color:rgba(197,160,33,.45);
      background:linear-gradient(135deg, rgba(197,160,33,.28), rgba(197,160,33,.12));
      color:#fff6d8;
    }
    .btn.blue{
      border-color:rgba(46,140,255,.42);
      background:linear-gradient(135deg, rgba(46,140,255,.25), rgba(46,140,255,.09));
      color:#dbeaff;
    }
    .btn.danger{
      border-color:rgba(255,93,108,.38);
      background:rgba(255,93,108,.09);
      color:#ffdce1;
    }
    .btn.ghost{background:transparent}
    .icon-btn{
      width:40px;height:40px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.05);
      border-radius:12px;
      color:var(--soft);
      display:grid;
      place-items:center;
      position:relative;
    }
    .status-dot{
      width:8px;height:8px;border-radius:50%;
      background:var(--green);
      box-shadow:0 0 0 4px rgba(45,212,143,.1);
      display:inline-block;
    }
    .badge-count{
      position:absolute;
      top:-5px;right:-5px;
      min-width:18px;height:18px;
      border-radius:99px;
      background:var(--gold);
      color:#111;
      font-size:11px;
      display:grid;
      place-items:center;
      font-weight:800;
    }
    .user{
      display:flex;align-items:center;gap:9px;
      padding:7px 8px;
      border:1px solid var(--line);
      border-radius:14px;
      background:rgba(255,255,255,.04);
      min-width:0;
    }
    .avatar{
      width:30px;height:30px;border-radius:10px;
      background:linear-gradient(135deg,#26364f,#826b1f);
      display:grid;place-items:center;
      font-weight:800;
      font-size:12px;
    }
    .user small{display:block;color:var(--muted);font-size:11px}
    .content{
      overflow:auto;
      padding:22px;
      min-width:0;
    }
    .breadcrumb{
      color:var(--muted);
      font-size:12px;
      display:flex;
      align-items:center;
      gap:8px;
      margin-bottom:13px;
    }
    .header{
      display:grid;
      grid-template-columns:1fr auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }
    h1{margin:0;font-size:28px;letter-spacing:-.03em}
    .subtitle{margin:8px 0 0;color:var(--muted);line-height:1.45;max-width:920px}
    .header-badges{display:flex;gap:8px;flex-wrap:wrap;margin-top:13px}
    .badge{
      display:inline-flex;align-items:center;gap:7px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--soft);
      border-radius:99px;
      padding:6px 10px;
      font-size:12px;
    }
    .badge.green{border-color:rgba(45,212,143,.28);color:#bdf8df;background:rgba(45,212,143,.08)}
    .badge.yellow{border-color:rgba(243,199,79,.3);color:#ffe9a3;background:rgba(243,199,79,.08)}
    .badge.red{border-color:rgba(255,93,108,.3);color:#ffd0d6;background:rgba(255,93,108,.08)}
    .badge.purple{border-color:rgba(169,112,255,.28);color:#e7d8ff;background:rgba(169,112,255,.08)}
    .header-actions{display:flex;gap:9px;align-items:center;flex-wrap:wrap;justify-content:flex-end}

    .admin-layout{
      display:grid;
      grid-template-columns:230px minmax(0,1fr) 350px;
      gap:16px;
      align-items:start;
    }
    .panel{
      background:linear-gradient(180deg, rgba(18,29,47,.94), rgba(12,19,32,.94));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      min-width:0;
    }
    .panel.flat{box-shadow:none;background:rgba(255,255,255,.035)}
    .panel-head{
      padding:14px 15px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
    }
    .panel-head h2,.panel-head h3{
      margin:0;
      font-size:14px;
      letter-spacing:-.01em;
    }
    .panel-head span{color:var(--muted);font-size:12px}
    .panel-body{padding:15px}
    .admin-nav{position:sticky;top:0}
    .admin-nav button{
      width:100%;
      border:0;
      background:transparent;
      color:#aebad0;
      display:flex;
      align-items:center;
      justify-content:space-between;
      padding:11px 12px;
      border-radius:12px;
      margin-bottom:4px;
      text-align:left;
    }
    .admin-nav button.active{
      background:rgba(197,160,33,.13);
      color:#fff;
      border:1px solid rgba(197,160,33,.22);
    }
    .admin-nav button:hover{background:rgba(255,255,255,.055);color:#fff}
    .small-label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.11em;margin:14px 0 8px}
    .risk-box{
      border:1px solid rgba(243,199,79,.22);
      background:rgba(243,199,79,.07);
      border-radius:14px;
      padding:12px;
      color:#ffebb0;
      font-size:12px;
      line-height:1.42;
    }

    .status-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:16px;
    }
    .metric{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:15px;
      padding:13px;
      min-height:95px;
      position:relative;
      overflow:hidden;
    }
    .metric:before{
      content:"";
      position:absolute;inset:auto 10px -34px auto;
      width:80px;height:80px;border-radius:50%;
      background:rgba(46,140,255,.08);
    }
    .metric strong{display:block;font-size:22px;margin-top:8px}
    .metric span{color:var(--muted);font-size:12px}
    .metric em{font-style:normal;color:var(--soft);font-size:12px;display:block;margin-top:6px}
    .metric.gold:before{background:rgba(197,160,33,.1)}
    .metric.green:before{background:rgba(45,212,143,.1)}
    .metric.red:before{background:rgba(255,93,108,.1)}

    .tabs{
      display:flex;
      gap:6px;
      border-bottom:1px solid var(--line);
      padding:0 14px;
      overflow:auto;
    }
    .tab{
      border:0;
      background:transparent;
      color:var(--muted);
      padding:13px 10px;
      border-bottom:2px solid transparent;
      white-space:nowrap;
    }
    .tab.active{
      color:#fff;
      border-bottom-color:var(--gold);
    }
    .tab-content{display:none;padding:15px}
    .tab-content.active{display:block}

    .toolbar{
      display:flex;
      gap:9px;
      align-items:center;
      justify-content:space-between;
      margin-bottom:12px;
      flex-wrap:wrap;
    }
    .filters{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    .field{
      display:flex;
      flex-direction:column;
      gap:6px;
      min-width:0;
    }
    .field label{font-size:12px;color:var(--muted)}
    .field input,.field select,.field textarea{
      background:rgba(255,255,255,.055);
      border:1px solid var(--line);
      color:var(--text);
      border-radius:12px;
      padding:10px 11px;
      outline:0;
      min-width:0;
    }
    .field textarea{resize:vertical;min-height:78px}
    .field input:focus,.field select:focus,.field textarea:focus{
      border-color:rgba(46,140,255,.45);
      box-shadow:0 0 0 3px rgba(46,140,255,.1);
    }
    select option{background:#101827;color:#fff}
    .inline-input{
      min-width:220px;
      background:rgba(255,255,255,.055);
      border:1px solid var(--line);
      color:var(--text);
      border-radius:12px;
      padding:10px 11px;
      outline:0;
    }

    table{width:100%;border-collapse:collapse}
    th,td{
      padding:11px 10px;
      border-bottom:1px solid rgba(255,255,255,.07);
      vertical-align:middle;
      text-align:left;
    }
    th{
      color:#7f8ca3;
      font-weight:600;
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
      white-space:nowrap;
    }
    td{color:#d9e1ef}
    tr{transition:.16s ease}
    tbody tr:hover{background:rgba(255,255,255,.035)}
    tbody tr.selected{background:rgba(46,140,255,.09)}
    .check{width:16px;height:16px;accent-color:var(--gold)}
    .item-title{display:flex;flex-direction:column;gap:4px}
    .item-title strong{font-size:13px;color:#fff}
    .item-title small{color:var(--muted);font-size:12px}
    .status{
      display:inline-flex;
      align-items:center;
      gap:6px;
      border-radius:99px;
      padding:5px 8px;
      font-size:12px;
      border:1px solid var(--line);
      white-space:nowrap;
    }
    .status.ok{border-color:rgba(45,212,143,.27);color:#bff9df;background:rgba(45,212,143,.08)}
    .status.warn{border-color:rgba(243,199,79,.27);color:#ffecab;background:rgba(243,199,79,.08)}
    .status.fail{border-color:rgba(255,93,108,.29);color:#ffd1d7;background:rgba(255,93,108,.08)}
    .status.wait{border-color:rgba(169,112,255,.27);color:#e9dcff;background:rgba(169,112,255,.08)}
    .status.pending{border-color:rgba(46,140,255,.27);color:#d8eaff;background:rgba(46,140,255,.08)}
    .row-actions{display:flex;gap:6px;justify-content:flex-end}
    .tiny{
      border:1px solid var(--line);
      background:rgba(255,255,255,.05);
      color:var(--soft);
      border-radius:9px;
      padding:6px 8px;
      font-size:12px;
    }
    .tiny:hover{background:rgba(255,255,255,.09)}
    .table-scroll{overflow:auto;border:1px solid var(--line);border-radius:14px}

    .form-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }
    .form-grid .span2{grid-column:1/-1}
    .config-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:15px;
      padding:13px;
      margin-bottom:12px;
    }
    .config-card h4{margin:0 0 10px;font-size:13px}
    .toggle-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:10px 0;
      border-bottom:1px solid rgba(255,255,255,.06);
    }
    .toggle-row:last-child{border-bottom:0}
    .toggle-row p{margin:3px 0 0;color:var(--muted);font-size:12px}
    .switch{
      width:44px;height:24px;border-radius:99px;
      border:1px solid rgba(255,255,255,.14);
      background:rgba(255,255,255,.08);
      position:relative;
      flex:0 0 auto;
    }
    .switch:before{
      content:"";
      position:absolute;top:3px;left:3px;
      width:16px;height:16px;border-radius:50%;
      background:#8c99ad;
      transition:.18s ease;
    }
    .switch.on{
      background:rgba(45,212,143,.18);
      border-color:rgba(45,212,143,.35);
    }
    .switch.on:before{left:23px;background:var(--green)}

    .timeline{display:flex;flex-direction:column;gap:10px}
    .log{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:13px;
      padding:11px;
      display:grid;
      grid-template-columns:auto 1fr;
      gap:10px;
    }
    .log i{
      width:9px;height:9px;border-radius:50%;
      background:var(--blue);
      margin-top:5px;
      box-shadow:0 0 0 4px rgba(46,140,255,.1);
    }
    .log strong{font-size:12px}
    .log p{margin:4px 0 0;color:var(--muted);font-size:12px;line-height:1.38}
    .log small{color:#748197;font-size:11px;display:block;margin-top:5px}
    .log.gold i{background:var(--gold);box-shadow:0 0 0 4px rgba(197,160,33,.1)}
    .log.red i{background:var(--red);box-shadow:0 0 0 4px rgba(255,93,108,.1)}
    .log.green i{background:var(--green);box-shadow:0 0 0 4px rgba(45,212,143,.1)}

    .context-panel{position:sticky;top:0}
    .preview-title{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
      margin-bottom:12px;
    }
    .preview-title h3{margin:0;font-size:16px}
    .preview-title p{margin:6px 0 0;color:var(--muted);font-size:12px;line-height:1.35}
    .kv{
      display:grid;
      grid-template-columns:120px 1fr;
      gap:8px 10px;
      padding:11px 0;
      border-bottom:1px solid rgba(255,255,255,.07);
      font-size:12px;
    }
    .kv span{color:var(--muted)}
    .kv strong{color:#fff;font-weight:600}
    .secret{
      font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      letter-spacing:.08em;
      color:#e9d58b;
      word-break:break-all;
    }
    .ai-box{
      border:1px solid rgba(46,140,255,.23);
      background:linear-gradient(135deg, rgba(46,140,255,.10), rgba(169,112,255,.07));
      border-radius:15px;
      padding:13px;
      margin-top:13px;
    }
    .ai-box strong{display:flex;align-items:center;gap:8px;font-size:13px}
    .ai-box p{color:#bfcae0;font-size:12px;line-height:1.45;margin:8px 0 0}
    .evidence{
      margin-top:10px;
      border-top:1px solid rgba(255,255,255,.08);
      padding-top:10px;
      font-size:11px;
      color:#8290a6;
    }
    .simulation{
      border:1px solid rgba(169,112,255,.25);
      background:rgba(169,112,255,.075);
      border-radius:15px;
      padding:14px;
      display:none;
      margin-top:12px;
    }
    .simulation.active{display:block}
    .steps{display:grid;gap:9px;margin-top:10px}
    .step{
      display:grid;
      grid-template-columns:auto 1fr auto;
      gap:10px;
      align-items:center;
      border:1px solid rgba(255,255,255,.08);
      border-radius:12px;
      padding:10px;
      background:rgba(0,0,0,.08);
    }
    .step-num{
      width:24px;height:24px;border-radius:8px;
      display:grid;place-items:center;
      background:rgba(255,255,255,.08);
      color:#fff;
      font-size:12px;
    }

    .state-panel{
      display:none;
      border:1px dashed rgba(255,255,255,.18);
      border-radius:15px;
      padding:18px;
      background:rgba(255,255,255,.025);
      margin-top:12px;
      text-align:center;
    }
    .state-panel.active{display:block}
    .state-panel h3{margin:0 0 8px}
    .state-panel p{margin:0;color:var(--muted)}
    .skeleton-wrap{display:grid;gap:10px}
    .sk{
      height:46px;
      border-radius:12px;
      background:linear-gradient(90deg, rgba(255,255,255,.05), rgba(255,255,255,.1), rgba(255,255,255,.05));
      background-size:200% 100%;
      animation:shimmer 1.2s linear infinite;
    }
    @keyframes shimmer{to{background-position:-200% 0}}

    .drawer-backdrop,.modal-backdrop{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.55);
      backdrop-filter:blur(5px);
      z-index:50;
      display:none;
    }
    .drawer-backdrop.active,.modal-backdrop.active{display:block}
    .drawer{
      position:fixed;
      top:0;
      right:0;
      height:100vh;
      width:520px;
      max-width:92vw;
      background:linear-gradient(180deg,#101827,#0b1220);
      border-left:1px solid var(--line);
      box-shadow:-20px 0 60px rgba(0,0,0,.42);
      z-index:60;
      transform:translateX(105%);
      transition:.22s ease;
      display:grid;
      grid-template-rows:auto 1fr auto;
    }
    .drawer.active{transform:translateX(0)}
    .drawer-head,.drawer-foot{
      padding:16px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
    }
    .drawer-foot{border-bottom:0;border-top:1px solid var(--line);justify-content:flex-end}
    .drawer-head h2{margin:0;font-size:18px}
    .drawer-body{padding:16px;overflow:auto}
    .modal{
      position:fixed;
      left:50%;
      top:50%;
      width:500px;
      max-width:92vw;
      transform:translate(-50%,-48%) scale(.96);
      opacity:0;
      pointer-events:none;
      z-index:70;
      background:linear-gradient(180deg,#121d2f,#0b1220);
      border:1px solid var(--line);
      border-radius:18px;
      box-shadow:0 30px 90px rgba(0,0,0,.52);
      transition:.18s ease;
    }
    .modal.active{
      transform:translate(-50%,-50%) scale(1);
      opacity:1;
      pointer-events:auto;
    }
    .modal-head,.modal-body,.modal-foot{padding:16px}
    .modal-head{border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;align-items:center}
    .modal-head h2{margin:0;font-size:17px}
    .modal-body p{color:var(--muted);line-height:1.45}
    .modal-foot{border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:9px}

    .toastless{
      display:none;
      border:1px solid rgba(45,212,143,.24);
      background:rgba(45,212,143,.08);
      border-radius:14px;
      padding:12px;
      margin-top:12px;
      color:#d6ffec;
      font-size:12px;
      line-height:1.4;
    }
    .toastless.active{display:block}

    .mobile-bottom{
      display:none;
      position:fixed;
      left:0;right:0;bottom:0;
      z-index:40;
      background:rgba(10,16,28,.95);
      border-top:1px solid var(--line);
      padding:8px 10px;
      grid-template-columns:repeat(5,1fr);
      gap:5px;
    }
    .mobile-bottom button{
      border:0;background:transparent;color:#9eabc0;
      display:flex;flex-direction:column;align-items:center;gap:3px;
      padding:6px 2px;border-radius:10px;font-size:10px;
    }
    .mobile-bottom button.active{color:#fff;background:rgba(197,160,33,.12)}

    .hide{display:none !important}

    @media(max-width:1280px){
      .admin-layout{grid-template-columns:210px minmax(0,1fr)}
      .context-panel{grid-column:1/-1;position:static}
      .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    }

    @media(max-width:940px){
      :root{--sidebar:0px;--topbar:64px}
      body{overflow:auto}
      .app{display:block;height:auto;min-height:100vh}
      .sidebar{display:none}
      .main{height:auto;min-height:100vh;display:block}
      .topbar{position:sticky;top:0;z-index:35;padding:0 12px;height:64px}
      .menu-mobile{display:grid}
      .top-actions .icon-btn:nth-of-type(n+3), .timer, .user small, .user div:not(.avatar){display:none}
      .content{padding:16px 12px 84px;overflow:visible}
      .header{grid-template-columns:1fr;gap:13px}
      .header-actions{justify-content:flex-start}
      .admin-layout{grid-template-columns:1fr}
      .admin-nav{position:static;display:flex;overflow:auto;gap:6px;padding:8px}
      .admin-nav button{white-space:nowrap;width:auto;flex:0 0 auto;margin-bottom:0}
      .status-grid{grid-template-columns:1fr 1fr}
      .form-grid{grid-template-columns:1fr}
      .form-grid .span2{grid-column:auto}
      .table-scroll{border-radius:14px}
      table{min-width:780px}
      .mobile-bottom{display:grid}
    }

    @media(max-width:520px){
      body{font-size:13px}
      .search{min-width:0;padding:9px}
      .search input{font-size:13px}
      .btn{padding:9px 10px}
      .header-actions .btn span.optional{display:none}
      h1{font-size:23px}
      .status-grid{grid-template-columns:1fr}
      .panel-head{align-items:flex-start;flex-direction:column}
      .toolbar{align-items:stretch}
      .filters{width:100%}
      .inline-input,.field input,.field select{width:100%;min-width:0}
      .kv{grid-template-columns:1fr}
      .drawer{width:100vw;max-width:100vw}
      .top-actions .btn.primary{display:none}
      .user{padding:6px}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar">
      <div class="brand">
        <div class="mark" aria-hidden="true"></div>
        <div>
          <strong>LegalOS</strong>
          <span>Central jurídica empresarial</span>
        </div>
      </div>

      <div class="nav-title">Operação</div>
      <nav class="nav" aria-label="Menu principal">
        <button><span class="label"><i class="dot"></i>Central de Comando</span></button>
        <button><span class="label"><i class="dot"></i>Pessoas</span></button>
        <button><span class="label"><i class="dot"></i>Processos</span></button>
        <button><span class="label"><i class="dot"></i>Documentos</span></button>
        <button><span class="label"><i class="dot"></i>Contratos</span></button>
        <button><span class="label"><i class="dot"></i>CRM</span></button>
        <button><span class="label"><i class="dot"></i>Financeiro</span></button>
        <button><span class="label"><i class="dot"></i>Comunicações</span></button>
        <button><span class="label"><i class="dot"></i>Automações</span><span class="pill">12</span></button>
        <button><span class="label"><i class="dot"></i>Relatórios</span></button>
        <button class="active"><span class="label"><i class="dot"></i>Administração</span><span class="pill">ativo</span></button>
        <button><span class="label"><i class="dot"></i>Portal do Cliente</span></button>
        <button><span class="label"><i class="dot"></i>IA Jurídica Assistiva</span></button>
      </nav>

      <div class="sidebar-footer">
        <strong>Saúde operacional</strong>
        <p>Backups verificados, logs íntegros e restauração com aprovação humana.</p>
        <div class="mini-progress"><i></i></div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="icon-btn menu-mobile" id="mobileMenuBtn" aria-label="Abrir menu">☰</button>
        <div class="search">
          <span>⌕</span>
          <input id="globalSearch" placeholder="Buscar processo, documento, pessoa, backup ou log..." />
        </div>
        <div class="top-actions">
          <button class="btn primary" id="newBackupTop"><span>＋</span><span>Novo</span></button>
          <button class="icon-btn timer" title="Timer global">00:42</button>
          <button class="icon-btn" title="Notificações">🔔<span class="badge-count">3</span></button>
          <button class="icon-btn" title="Fila de automações">⚙<span class="badge-count">7</span></button>
          <button class="btn ghost" id="integrationStatus"><span class="status-dot"></span><span>Integrações</span></button>
          <button class="btn blue" id="aiOpen">IA</button>
          <div class="user">
            <div class="avatar">MD</div>
            <div>
              <strong>Maria Demo</strong>
              <small>Administração</small>
            </div>
          </div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Backup e restauração</strong>
        </div>

        <div class="header">
          <div>
            <h1>Backup e restauração</h1>
            <p class="subtitle">
              Governança de rotinas de backup, retenção, restauração controlada, teste dry-run, permissões críticas e trilha de auditoria. Nenhuma restauração sensível é executada sem vínculo, fonte, status e aprovação humana.
            </p>
            <div class="header-badges">
              <span class="badge green"><span class="status-dot"></span>Backup diário íntegro</span>
              <span class="badge yellow">1 integração pendente</span>
              <span class="badge purple">Dry-run disponível</span>
              <span class="badge">RPO 4h · RTO 2h</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="btn primary" id="addPolicyBtn">Adicionar política</button>
            <button class="btn blue" id="simulateBtn">Simular restauração</button>
            <button class="btn" id="viewLogsBtn">Ver logs</button>
            <button class="btn" id="exportAuditBtn">Exportar auditoria</button>
          </div>
        </div>

        <div class="admin-layout">
          <aside class="panel admin-nav" aria-label="Navegação administrativa">
            <div class="panel-body">
              <button class="admin-tab active" data-section="backup">Backup e restauração <span>165</span></button>
              <button class="admin-tab" data-section="security">Segurança e 2FA <span>145</span></button>
              <button class="admin-tab" data-section="certificates">Certificado digital <span>146</span></button>
              <button class="admin-tab" data-section="integrations">Integrações <span>147</span></button>
              <button class="admin-tab" data-section="logs">Logs e auditoria <span>158</span></button>
              <button class="admin-tab" data-section="retention">Retenção e descarte <span>163</span></button>
              <div class="small-label">Controle crítico</div>
              <div class="risk-box">
                Restauração em ambiente produtivo exige dupla aprovação: Sócio gestor + Responsável técnico. Ação fica bloqueada para perfis sem permissão administrativa.
              </div>
            </div>
          </aside>

          <section class="panel">
            <div class="panel-head">
              <div>
                <h2>Status geral da continuidade</h2>
                <span>Última atualização demonstrativa: 22/06/2026 às 15:31</span>
              </div>
              <button class="btn" id="refreshStatusBtn">Atualizar status</button>
            </div>

            <div class="panel-body">
              <div class="status-grid">
                <div class="metric green">
                  <span>Último backup completo</span>
                  <strong>02:15</strong>
                  <em>Verificado por hash SHA-256</em>
                </div>
                <div class="metric gold">
                  <span>Janela de restauração</span>
                  <strong>2h</strong>
                  <em>RTO aprovado no plano ativo</em>
                </div>
                <div class="metric">
                  <span>Escopo protegido</span>
                  <strong>97%</strong>
                  <em>Processos, contratos e documentos</em>
                </div>
                <div class="metric red">
                  <span>Risco aberto</span>
                  <strong>1</strong>
                  <em>Conector S3 Demo pendente</em>
                </div>
              </div>

              <div class="tabs">
                <button class="tab active" data-tab="policies">Políticas e destinos</button>
                <button class="tab" data-tab="config">Configuração</button>
                <button class="tab" data-tab="test">Teste / dry-run</button>
                <button class="tab" data-tab="states">Estados</button>
              </div>

              <div class="tab-content active" id="tab-policies">
                <div class="toolbar">
                  <div class="filters">
                    <input class="inline-input" id="policyFilter" placeholder="Filtrar por escopo, responsável ou destino..." />
                    <select id="statusFilter" class="inline-input">
                      <option value="todos">Todos os status</option>
                      <option value="ok">Íntegro</option>
                      <option value="warn">Pendente</option>
                      <option value="wait">Aguardando aprovação</option>
                      <option value="fail">Falha recuperável</option>
                    </select>
                  </div>
                  <div class="filters">
                    <button class="btn" id="batchTestBtn">Testar selecionados</button>
                    <button class="btn danger" id="batchRevokeBtn">Revogar destino</button>
                  </div>
                </div>

                <div class="table-scroll">
                  <table aria-label="Tabela de políticas de backup">
                    <thead>
                      <tr>
                        <th><input class="check" id="selectAll" type="checkbox" /></th>
                        <th>Política</th>
                        <th>Escopo</th>
                        <th>Responsável</th>
                        <th>Status</th>
                        <th>Último teste</th>
                        <th>Custo / limite</th>
                        <th style="text-align:right">Ações</th>
                      </tr>
                    </thead>
                    <tbody id="policyRows">
                      <tr class="selected" data-status="ok" data-search="processos contratos maria demo nuvem jurídica demo">
                        <td><input class="check rowcheck" type="checkbox" checked /></td>
                        <td>
                          <div class="item-title">
                            <strong>Backup operacional diário</strong>
                            <small>Destino: Nuvem Jurídica Demo · segredo bk_live_••••91F</small>
                          </div>
                        </td>
                        <td>Processos, documentos e contratos</td>
                        <td>Maria Demo Oliveira</td>
                        <td><span class="status ok">● íntegro</span></td>
                        <td>22/06/2026 · 02:18</td>
                        <td>R$ 480/mês · 1,8 TB</td>
                        <td>
                          <div class="row-actions">
                            <button class="tiny previewBtn" data-name="Backup operacional diário">Preview</button>
                            <button class="tiny editBtn">Editar</button>
                            <button class="tiny testBtn">Testar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="warn" data-search="financeiro grupo horizonte joao s3 demo pendente integração">
                        <td><input class="check rowcheck" type="checkbox" /></td>
                        <td>
                          <div class="item-title">
                            <strong>Replica financeira semanal</strong>
                            <small>Destino: S3 Demo · chave akia_••••0D7 · integração pendente</small>
                          </div>
                        </td>
                        <td>Financeiro, notas e relatórios</td>
                        <td>João Exemplo Santos</td>
                        <td><span class="status warn">● integração pendente</span></td>
                        <td>20/06/2026 · 01:42</td>
                        <td>Limite 900 GB · 76% usado</td>
                        <td>
                          <div class="row-actions">
                            <button class="tiny previewBtn" data-name="Replica financeira semanal">Preview</button>
                            <button class="tiny editBtn">Editar</button>
                            <button class="tiny testBtn">Testar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="wait" data-search="portal cliente atlas equipamentos aguardando aprovação restauração">
                        <td><input class="check rowcheck" type="checkbox" /></td>
                        <td>
                          <div class="item-title">
                            <strong>Snapshot Portal do Cliente</strong>
                            <small>Destino: Cofre LegalOS · certificado crt_••••8A2</small>
                          </div>
                        </td>
                        <td>Portal, mensagens e anexos</td>
                        <td>Comitê de Administração</td>
                        <td><span class="status wait">● aguardando aprovação</span></td>
                        <td>21/06/2026 · 23:10</td>
                        <td>R$ 220/mês · 420 GB</td>
                        <td>
                          <div class="row-actions">
                            <button class="tiny previewBtn" data-name="Snapshot Portal do Cliente">Preview</button>
                            <button class="tiny editBtn">Editar</button>
                            <button class="tiny approveBtn">Aprovar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="fail" data-search="documentos demo erro recuperável contrato demo restauração">
                        <td><input class="check rowcheck" type="checkbox" /></td>
                        <td>
                          <div class="item-title">
                            <strong>Arquivo frio de documentos</strong>
                            <small>Destino: Glacier Demo · token gl_••••C11</small>
                          </div>
                        </td>
                        <td>Documentos inativos e provas digitais</td>
                        <td>Responsável técnico demo</td>
                        <td><span class="status fail">● erro recuperável</span></td>
                        <td>19/06/2026 · 04:04</td>
                        <td>R$ 95/mês · 2,4 TB</td>
                        <td>
                          <div class="row-actions">
                            <button class="tiny previewBtn" data-name="Arquivo frio de documentos">Preview</button>
                            <button class="tiny editBtn">Editar</button>
                            <button class="tiny testBtn">Retestar</button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div class="state-panel" id="noResultsState">
                  <h3>Nenhum resultado para o filtro aplicado</h3>
                  <p>Revise escopo, status ou responsável. A busca não altera políticas nem dispara rotina de backup.</p>
                </div>
              </div>

              <div class="tab-content" id="tab-config">
                <div class="config-card">
                  <h4>Formulário de configuração do plano ativo</h4>
                  <div class="form-grid">
                    <div class="field">
                      <label>Nome da configuração</label>
                      <input value="Plano de continuidade LegalOS - Administração" />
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
                      <label>Periodicidade</label>
                      <select>
                        <option>Incremental a cada 4 horas</option>
                        <option>Diário às 02:00</option>
                        <option>Semanal aos sábados</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Retenção mínima</label>
                      <select>
                        <option>180 dias + arquivo anual</option>
                        <option>90 dias</option>
                        <option>5 anos para documentos críticos</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Permissão para restaurar</label>
                      <select>
                        <option>Admin + Sócio gestor + Técnico</option>
                        <option>Somente Administração master</option>
                        <option>Bloqueado sem ticket interno</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Segredo/certificado mascarado</label>
                      <input value="vault://legalos/backup/prod/bk_••••91F" />
                    </div>
                    <div class="field span2">
                      <label>Justificativa operacional</label>
                      <textarea>Preservar histórico de processos, documentos, contratos, comunicações e evidências internas com trilha de auditoria e restauração validada por dry-run.</textarea>
                    </div>
                  </div>
                </div>

                <div class="config-card">
                  <h4>Opções de segurança</h4>
                  <div class="toggle-row">
                    <div>
                      <strong>Exigir dupla aprovação em restauração produtiva</strong>
                      <p>Obrigatório para escopos com documentos, financeiro, portal e integrações externas.</p>
                    </div>
                    <button class="switch on toggleSwitch" aria-label="Alternar dupla aprovação"></button>
                  </div>
                  <div class="toggle-row">
                    <div>
                      <strong>Executar dry-run antes de restaurar</strong>
                      <p>Simula impacto, permissões, vínculos e conflitos sem tocar nos dados produtivos.</p>
                    </div>
                    <button class="switch on toggleSwitch" aria-label="Alternar dry-run"></button>
                  </div>
                  <div class="toggle-row">
                    <div>
                      <strong>Bloquear exportação sem auditoria</strong>
                      <p>Exportações geram hash, fonte, responsável e evento de auditoria.</p>
                    </div>
                    <button class="switch on toggleSwitch" aria-label="Alternar bloqueio de exportação"></button>
                  </div>
                </div>

                <button class="btn primary" id="saveConfigBtn">Salvar configuração</button>
                <button class="btn" id="validateConfigBtn">Validar permissões</button>
                <div class="toastless" id="saveResult">
                  Configuração preparada para aprovação. Fonte: formulário local da tela 165. Vínculo: Administração / Backup e restauração. Status: aguardando confirmação humana. Auditoria: evento ADM-BKP-2026-0622-1531 registrado em modo demonstrativo.
                </div>
              </div>

              <div class="tab-content" id="tab-test">
                <div class="config-card">
                  <h4>Teste de restauração dry-run</h4>
                  <div class="form-grid">
                    <div class="field">
                      <label>Backup de origem</label>
                      <select id="dryRunOrigin">
                        <option>Backup operacional diário · 22/06/2026 02:15</option>
                        <option>Snapshot Portal do Cliente · 21/06/2026 23:10</option>
                        <option>Arquivo frio de documentos · 19/06/2026 04:04</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Ambiente de destino</label>
                      <select>
                        <option>Sandbox isolado</option>
                        <option>Ambiente de homologação</option>
                        <option>Produção bloqueada para aprovação</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Escopo do teste</label>
                      <select>
                        <option>Contrato Demo + anexos + logs</option>
                        <option>Publicação fictícia de 19/06/2026</option>
                        <option>Atlas Equipamentos Ltda. · pasta completa</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Nível de validação</label>
                      <select>
                        <option>Hash + permissões + vínculos</option>
                        <option>Somente integridade</option>
                        <option>Integridade + custo estimado</option>
                      </select>
                    </div>
                  </div>
                  <div style="display:flex;gap:9px;margin-top:13px;flex-wrap:wrap">
                    <button class="btn blue" id="runDryBtn">Executar dry-run</button>
                    <button class="btn danger" id="restoreProdBtn">Restaurar em produção</button>
                    <button class="btn" id="permissionBtn">Ver permissões</button>
                  </div>
                  <div class="simulation" id="dryRunPanel">
                    <span class="badge purple">Dry-run em sandbox</span>
                    <div class="steps">
                      <div class="step">
                        <span class="step-num">1</span>
                        <div>
                          <strong>Fonte validada</strong>
                          <small>Backup operacional diário · hash compatível · segredo bk_••••91F</small>
                        </div>
                        <span class="status ok">ok</span>
                      </div>
                      <div class="step">
                        <span class="step-num">2</span>
                        <div>
                          <strong>Vínculos preservados</strong>
                          <small>Contrato Demo, Documento Demo e logs administrativos mantêm trilha.</small>
                        </div>
                        <span class="status ok">ok</span>
                      </div>
                      <div class="step">
                        <span class="step-num">3</span>
                        <div>
                          <strong>Conflito detectado</strong>
                          <small>3 anexos têm versão mais recente no ambiente produtivo.</small>
                        </div>
                        <span class="status warn">revisar</span>
                      </div>
                      <div class="step">
                        <span class="step-num">4</span>
                        <div>
                          <strong>Aprovação necessária</strong>
                          <small>Produção bloqueada até confirmação de Sócio gestor e Responsável técnico.</small>
                        </div>
                        <span class="status wait">aguardando</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="tab-content" id="tab-states">
                <div class="toolbar">
                  <div class="filters">
                    <button class="btn" data-state="loadingState">Carregando</button>
                    <button class="btn" data-state="emptyState">Vazio</button>
                    <button class="btn" data-state="errorState">Erro recuperável</button>
                    <button class="btn" data-state="pendingState">Integração pendente</button>
                    <button class="btn" data-state="approvalState">Aguardando aprovação</button>
                    <button class="btn danger" data-state="blockedState">Sem permissão</button>
                  </div>
                </div>

                <div class="state-panel active" id="loadingState">
                  <h3>Estado carregando / skeleton</h3>
                  <div class="skeleton-wrap" style="margin-top:14px">
                    <div class="sk"></div>
                    <div class="sk"></div>
                    <div class="sk"></div>
                  </div>
                </div>

                <div class="state-panel" id="emptyState">
                  <h3>Nenhuma política criada</h3>
                  <p>Crie a primeira rotina de backup com destino, escopo, responsável, retenção e permissão.</p>
                </div>

                <div class="state-panel" id="errorState">
                  <h3>Erro recuperável no teste</h3>
                  <p>O destino respondeu com timeout demonstrativo. Retente o teste, altere credencial mascarada ou abra log técnico.</p>
                  <button class="btn blue" style="margin-top:12px" id="recoverBtn">Retentar teste</button>
                </div>

                <div class="state-panel" id="pendingState">
                  <h3>Integração pendente</h3>
                  <p>O conector S3 Demo precisa renovar permissão de escrita antes de aceitar novo snapshot.</p>
                  <button class="btn" style="margin-top:12px" id="openIntegrationBtn">Abrir integração</button>
                </div>

                <div class="state-panel" id="approvalState">
                  <h3>Aguardando aprovação</h3>
                  <p>Restauração produtiva criada por Maria Demo Oliveira e pendente de aprovação dupla.</p>
                  <button class="btn primary" style="margin-top:12px" id="approveRestoreBtn">Abrir aprovação</button>
                </div>

                <div class="state-panel" id="blockedState">
                  <h3>Sem permissão para ação crítica</h3>
                  <p>Seu perfil atual pode testar e simular, mas não pode restaurar em produção nem revogar destinos.</p>
                  <button class="btn" style="margin-top:12px" id="requestAccessBtn">Solicitar acesso</button>
                </div>
              </div>
            </div>
          </section>

          <aside class="panel context-panel">
            <div class="panel-head">
              <div>
                <h3>Preview e auditoria</h3>
                <span>Item selecionado</span>
              </div>
              <button class="tiny" id="pinPreviewBtn">Fixar</button>
            </div>
            <div class="panel-body">
              <div class="preview-title">
                <div>
                  <h3 id="previewName">Backup operacional diário</h3>
                  <p>Rotina principal para continuidade operacional de processos, documentos e contratos.</p>
                </div>
                <span class="status ok" id="previewStatus">íntegro</span>
              </div>

              <div class="kv"><span>Fonte</span><strong>Nuvem Jurídica Demo / cofre LegalOS</strong></div>
              <div class="kv"><span>Vínculo</span><strong>Administração › Backup e restauração</strong></div>
              <div class="kv"><span>Permissão</span><strong>Admin + Sócio gestor + Técnico</strong></div>
              <div class="kv"><span>Responsável</span><strong>Maria Demo Oliveira</strong></div>
              <div class="kv"><span>Último teste</span><strong>22/06/2026 · 02:18 · hash validado</strong></div>
              <div class="kv"><span>Segredo</span><strong class="secret">bk_live_••••••••91F</strong></div>
              <div class="kv"><span>Custo</span><strong>R$ 480/mês · limite 2 TB</strong></div>

              <div style="display:flex;gap:8px;margin-top:13px;flex-wrap:wrap">
                <button class="btn blue" id="contextTestBtn">Testar agora</button>
                <button class="btn" id="contextLogsBtn">Logs</button>
                <button class="btn danger" id="contextRevokeBtn">Revogar</button>
              </div>

              <div class="ai-box">
                <strong>✦ IA contextual auditável</strong>
                <p>
                  Recomendação: manter RPO de 4h, revisar conector pendente e não executar restauração produtiva enquanto houver conflito de anexos mais recentes.
                </p>
                <div class="evidence">
                  Fontes: logs ADM-BKP-2042, teste dry-run 22/06/2026, política de retenção ativa. Nenhuma decisão automática aplicada.
                </div>
              </div>

              <div class="small-label">Trilha recente</div>
              <div class="timeline" id="sideTimeline">
                <div class="log green">
                  <i></i>
                  <div>
                    <strong>Backup verificado</strong>
                    <p>Hash de integridade validado e índice de restauração atualizado.</p>
                    <small>22/06/2026 · 02:18 · sistema</small>
                  </div>
                </div>
                <div class="log gold">
                  <i></i>
                  <div>
                    <strong>Política editada</strong>
                    <p>Retenção mínima alterada para 180 dias com arquivo anual.</p>
                    <small>21/06/2026 · 18:44 · Maria Demo</small>
                  </div>
                </div>
                <div class="log">
                  <i></i>
                  <div>
                    <strong>Dry-run concluído</strong>
                    <p>Restauração simulada em sandbox para Contrato Demo.</p>
                    <small>20/06/2026 · 15:09 · João Exemplo</small>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <nav class="mobile-bottom" aria-label="Navegação móvel">
    <button><span>⌂</span>Central</button>
    <button><span>◫</span>Docs</button>
    <button class="active"><span>⚙</span>Admin</button>
    <button><span>◇</span>Logs</button>
    <button><span>✦</span>IA</button>
  </nav>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer">
    <div class="drawer-head">
      <div>
        <h2 id="drawerTitle">Adicionar política de backup</h2>
        <span style="color:var(--muted);font-size:12px">Ação administrativa com auditoria simulada</span>
      </div>
      <button class="icon-btn" id="closeDrawer">×</button>
    </div>
    <div class="drawer-body" id="drawerBody">
      <div class="form-grid">
        <div class="field span2">
          <label>Nome da política</label>
          <input value="Nova política demonstrativa" />
        </div>
        <div class="field">
          <label>Escopo</label>
          <select>
            <option>Processos e documentos</option>
            <option>Financeiro</option>
            <option>Portal do Cliente</option>
            <option>Comunicações</option>
          </select>
        </div>
        <div class="field">
          <label>Destino</label>
          <select>
            <option>Nuvem Jurídica Demo</option>
            <option>S3 Demo</option>
            <option>Cofre LegalOS</option>
          </select>
        </div>
        <div class="field">
          <label>Responsável</label>
          <select>
            <option>Maria Demo Oliveira</option>
            <option>João Exemplo Santos</option>
          </select>
        </div>
        <div class="field">
          <label>Permissão</label>
          <select>
            <option>Admin + Técnico</option>
            <option>Admin + Sócio gestor + Técnico</option>
          </select>
        </div>
        <div class="field span2">
          <label>Segredo/certificado</label>
          <input value="vault://legalos/demo/new-secret-••••" />
        </div>
      </div>
      <div class="ai-box">
        <strong>Validação antes de salvar</strong>
        <p>O destino será testado em modo leitura/escrita e a política entrará como “aguardando aprovação” se incluir escopo produtivo.</p>
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" id="cancelDrawer">Cancelar</button>
      <button class="btn blue" id="drawerTest">Testar destino</button>
      <button class="btn primary" id="drawerSave">Salvar política</button>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop"></div>
  <div class="modal" id="confirmModal" role="dialog" aria-modal="true">
    <div class="modal-head">
      <h2 id="modalTitle">Confirmar ação crítica</h2>
      <button class="icon-btn" id="closeModal">×</button>
    </div>
    <div class="modal-body">
      <p id="modalText">
        Esta ação altera configuração sensível de backup. Confirme que você revisou fonte, vínculo, status, permissão e auditoria.
      </p>
      <div class="config-card">
        <div class="kv"><span>Fonte</span><strong id="modalSource">Backup operacional diário</strong></div>
        <div class="kv"><span>Vínculo</span><strong>Administração / Backup e restauração</strong></div>
        <div class="kv"><span>Status</span><strong id="modalStatus">Aguardando confirmação humana</strong></div>
        <div class="kv"><span>Auditoria</span><strong>ADM-BKP-2026-0622-1531</strong></div>
      </div>
      <div class="field">
        <label>Digite CONFIRMAR para liberar a ação demonstrativa</label>
        <input id="confirmInput" placeholder="CONFIRMAR" />
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="modalCancel">Cancelar</button>
      <button class="btn danger" id="modalConfirm" disabled>Confirmar ação</button>
    </div>
  </div>

  <script>
    const $ = (sel, root=document) => root.querySelector(sel);
    const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

    const drawer = $('#drawer');
    const drawerBackdrop = $('#drawerBackdrop');
    const drawerTitle = $('#drawerTitle');
    const drawerBody = $('#drawerBody');
    const modal = $('#confirmModal');
    const modalBackdrop = $('#modalBackdrop');
    const modalTitle = $('#modalTitle');
    const modalText = $('#modalText');
    const modalSource = $('#modalSource');
    const modalStatus = $('#modalStatus');
    const confirmInput = $('#confirmInput');
    const modalConfirm = $('#modalConfirm');

    function openDrawer(title, mode){
      drawerTitle.textContent = title;
      if(mode === 'logs'){
        drawerBody.innerHTML = `
          <div class="timeline">
            <div class="log green"><i></i><div><strong>Backup completo validado</strong><p>Fonte: Nuvem Jurídica Demo. Hash SHA-256 compatível. Escopo: processos, contratos e documentos.</p><small>22/06/2026 · 02:18 · sistema</small></div></div>
            <div class="log gold"><i></i><div><strong>Dry-run executado</strong><p>Contrato Demo restaurado em sandbox com 3 conflitos de versão preservados para análise humana.</p><small>21/06/2026 · 16:37 · Maria Demo</small></div></div>
            <div class="log red"><i></i><div><strong>Falha recuperável em arquivo frio</strong><p>Timeout no destino Glacier Demo. Nenhum dado produtivo alterado. Reteste recomendado.</p><small>19/06/2026 · 04:04 · sistema</small></div></div>
            <div class="log"><i></i><div><strong>Exportação de auditoria preparada</strong><p>Arquivo demonstrativo com fonte, vínculo, responsável, status e trilha técnica.</p><small>18/06/2026 · 11:26 · João Exemplo</small></div></div>
          </div>
        `;
      } else if(mode === 'permissions'){
        drawerBody.innerHTML = `
          <div class="config-card">
            <h4>Matriz de permissões para restauração</h4>
            <div class="table-scroll">
              <table>
                <thead><tr><th>Perfil</th><th>Testar</th><th>Simular</th><th>Restaurar</th><th>Revogar</th></tr></thead>
                <tbody>
                  <tr><td>Administração master</td><td><span class="status ok">sim</span></td><td><span class="status ok">sim</span></td><td><span class="status wait">dupla aprovação</span></td><td><span class="status wait">dupla aprovação</span></td></tr>
                  <tr><td>Responsável técnico</td><td><span class="status ok">sim</span></td><td><span class="status ok">sim</span></td><td><span class="status warn">com sócio gestor</span></td><td><span class="status fail">não</span></td></tr>
                  <tr><td>DPO / Compliance</td><td><span class="status ok">sim</span></td><td><span class="status ok">sim</span></td><td><span class="status fail">não</span></td><td><span class="status fail">não</span></td></tr>
                  <tr><td>Usuário operacional</td><td><span class="status fail">não</span></td><td><span class="status fail">não</span></td><td><span class="status fail">não</span></td><td><span class="status fail">não</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="ai-box"><strong>Nota auditável</strong><p>Permissões são demonstrativas e não representam usuários reais. A alteração de matriz exige log administrativo e aprovação.</p></div>
        `;
      } else if(mode === 'integration'){
        drawerBody.innerHTML = `
          <div class="preview-title"><div><h3>S3 Demo</h3><p>Integração pendente para réplica financeira semanal.</p></div><span class="status warn">pendente</span></div>
          <div class="kv"><span>Fonte</span><strong>Conector externo demonstrativo</strong></div>
          <div class="kv"><span>Segredo</span><strong class="secret">akia_••••••••0D7</strong></div>
          <div class="kv"><span>Último erro</span><strong>Permissão de escrita expirada</strong></div>
          <div class="kv"><span>Risco</span><strong>Backup semanal financeiro pode atrasar</strong></div>
          <div class="simulation active"><span class="badge yellow">Ação sugerida</span><p style="color:var(--muted);line-height:1.45">Renovar credencial no cofre, executar teste de escrita e registrar evento na auditoria antes do próximo snapshot.</p></div>
        `;
      } else {
        drawerBody.innerHTML = `
          <div class="form-grid">
            <div class="field span2"><label>Nome da política</label><input value="${mode === 'edit' ? 'Backup operacional diário' : 'Nova política demonstrativa'}" /></div>
            <div class="field"><label>Escopo</label><select><option>Processos e documentos</option><option>Financeiro</option><option>Portal do Cliente</option><option>Comunicações</option></select></div>
            <div class="field"><label>Destino</label><select><option>Nuvem Jurídica Demo</option><option>S3 Demo</option><option>Cofre LegalOS</option></select></div>
            <div class="field"><label>Responsável</label><select><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option></select></div>
            <div class="field"><label>Permissão</label><select><option>Admin + Técnico</option><option>Admin + Sócio gestor + Técnico</option></select></div>
            <div class="field span2"><label>Segredo/certificado</label><input value="vault://legalos/demo/secret-••••91F" /></div>
          </div>
          <div class="ai-box"><strong>Validação antes de salvar</strong><p>O destino será testado em modo leitura/escrita e a política entrará como “aguardando aprovação” se incluir escopo produtivo.</p></div>
        `;
      }
      drawer.classList.add('active');
      drawerBackdrop.classList.add('active');
    }

    function closeDrawer(){
      drawer.classList.remove('active');
      drawerBackdrop.classList.remove('active');
    }

    function openModal(title, text, source, status){
      modalTitle.textContent = title;
      modalText.textContent = text;
      modalSource.textContent = source || 'Backup operacional diário';
      modalStatus.textContent = status || 'Aguardando confirmação humana';
      confirmInput.value = '';
      modalConfirm.disabled = true;
      modal.classList.add('active');
      modalBackdrop.classList.add('active');
    }

    function closeModal(){
      modal.classList.remove('active');
      modalBackdrop.classList.remove('active');
    }

    $('#addPolicyBtn').addEventListener('click', () => openDrawer('Adicionar política de backup', 'add'));
    $('#newBackupTop').addEventListener('click', () => openDrawer('Nova rotina administrativa', 'add'));
    $$('.editBtn').forEach(btn => btn.addEventListener('click', () => openDrawer('Editar política de backup', 'edit')));
    $('#closeDrawer').addEventListener('click', closeDrawer);
    $('#cancelDrawer').addEventListener('click', closeDrawer);
    drawerBackdrop.addEventListener('click', closeDrawer);

    $('#drawerTest').addEventListener('click', () => {
      const box = document.createElement('div');
      box.className = 'simulation active';
      box.innerHTML = '<span class="badge green">Teste concluído</span><p style="color:var(--muted);line-height:1.45">Destino respondeu em 312ms. Permissão de escrita validada. Nenhum dado produtivo foi alterado.</p>';
      drawerBody.appendChild(box);
    });

    $('#drawerSave').addEventListener('click', () => openModal(
      'Confirmar salvamento da política',
      'Salvar esta política cria configuração sensível e registra auditoria administrativa. Confirme somente após validar destino, segredo mascarado e permissão.',
      'Formulário de política de backup',
      'Aguardando aprovação'
    ));

    $$('.previewBtn').forEach(btn => {
      btn.addEventListener('click', e => {
        const name = e.currentTarget.dataset.name;
        $('#previewName').textContent = name;
        $$('#policyRows tr').forEach(tr => tr.classList.remove('selected'));
        e.currentTarget.closest('tr').classList.add('selected');
        const status = e.currentTarget.closest('tr').dataset.status;
        const previewStatus = $('#previewStatus');
        previewStatus.className = 'status ' + (status === 'ok' ? 'ok' : status === 'warn' ? 'warn' : status === 'wait' ? 'wait' : 'fail');
        previewStatus.textContent = status === 'ok' ? 'íntegro' : status === 'warn' ? 'pendente' : status === 'wait' ? 'aguardando' : 'erro';
      });
    });

    $$('.testBtn, #contextTestBtn, #batchTestBtn').forEach(btn => {
      btn.addEventListener('click', () => {
        activateTab('test');
        $('#dryRunPanel').classList.add('active');
        $('#dryRunPanel').scrollIntoView({behavior:'smooth', block:'center'});
      });
    });

    $$('.approveBtn, #approveRestoreBtn').forEach(btn => {
      btn.addEventListener('click', () => openModal(
        'Aprovar restauração controlada',
        'A aprovação libera a próxima etapa do fluxo, mas ainda não restaura dados produtivos. O evento ficará vinculado ao backup selecionado e ao perfil aprovador.',
        'Snapshot Portal do Cliente',
        'Aguardando aprovação dupla'
      ));
    });

    $('#batchRevokeBtn').addEventListener('click', () => openModal(
      'Revogar destino selecionado',
      'Revogar destino pode interromper rotinas de backup. A ação exige confirmação humana e registra auditoria com motivo, fonte e responsável.',
      'Políticas selecionadas',
      'Revogação bloqueada até confirmação'
    ));

    $('#contextRevokeBtn').addEventListener('click', () => openModal(
      'Revogar destino de backup',
      'Esta ação desativa o destino selecionado e bloqueia novos snapshots até nova configuração. Backups existentes permanecem preservados conforme retenção.',
      $('#previewName').textContent,
      'Ação crítica'
    ));

    $('#restoreProdBtn').addEventListener('click', () => openModal(
      'Restaurar em produção',
      'Restauração produtiva é ação crítica. Confirme apenas se o dry-run foi revisado, conflitos de versão foram aceitos e a dupla aprovação está documentada.',
      $('#dryRunOrigin').value,
      'Bloqueado até confirmação'
    ));

    $('#saveConfigBtn').addEventListener('click', () => {
      $('#saveResult').classList.add('active');
      $('#saveResult').scrollIntoView({behavior:'smooth', block:'center'});
    });

    $('#validateConfigBtn').addEventListener('click', () => openDrawer('Matriz de permissões', 'permissions'));
    $('#permissionBtn').addEventListener('click', () => openDrawer('Matriz de permissões', 'permissions'));
    $('#viewLogsBtn').addEventListener('click', () => openDrawer('Logs e auditoria de backup', 'logs'));
    $('#contextLogsBtn').addEventListener('click', () => openDrawer('Logs do item selecionado', 'logs'));
    $('#openIntegrationBtn').addEventListener('click', () => openDrawer('Integração pendente', 'integration'));
    $('#integrationStatus').addEventListener('click', () => openDrawer('Status das integrações de backup', 'integration'));

    $('#exportAuditBtn').addEventListener('click', () => openModal(
      'Exportar auditoria',
      'A exportação demonstrativa incluirá fonte, vínculo, status, usuário, data/hora, hash e eventos técnicos. Não contém dados reais.',
      'Logs ADM-BKP',
      'Pronto para exportação'
    ));

    $('#aiOpen').addEventListener('click', () => {
      $('.context-panel').scrollIntoView({behavior:'smooth', block:'start'});
      const ai = $('.ai-box');
      ai.style.borderColor = 'rgba(197,160,33,.45)';
      setTimeout(() => ai.style.borderColor = 'rgba(46,140,255,.23)', 900);
    });

    $('#refreshStatusBtn').addEventListener('click', () => {
      const btn = $('#refreshStatusBtn');
      btn.textContent = 'Atualizando...';
      setTimeout(() => {
        btn.textContent = 'Atualizar status';
        openDrawer('Status atualizado', 'logs');
      }, 550);
    });

    $('#runDryBtn').addEventListener('click', () => $('#dryRunPanel').classList.add('active'));

    $('#recoverBtn').addEventListener('click', () => openDrawer('Reteste de erro recuperável', 'logs'));
    $('#requestAccessBtn').addEventListener('click', () => openModal(
      'Solicitar acesso crítico',
      'A solicitação será enviada para aprovação administrativa simulada, com justificativa, escopo e prazo de validade.',
      'Perfil do usuário atual',
      'Solicitação pendente'
    ));

    $('#closeModal').addEventListener('click', closeModal);
    $('#modalCancel').addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    confirmInput.addEventListener('input', () => {
      modalConfirm.disabled = confirmInput.value.trim().toUpperCase() !== 'CONFIRMAR';
    });
    modalConfirm.addEventListener('click', () => {
      modalStatus.textContent = 'Confirmado e auditado';
      modalConfirm.textContent = 'Confirmado';
      setTimeout(() => {
        closeModal();
        modalConfirm.textContent = 'Confirmar ação';
      }, 650);
    });

    function activateTab(name){
      $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
      $$('.tab-content').forEach(c => c.classList.remove('active'));
      $('#tab-' + name).classList.add('active');
    }

    $$('.tab').forEach(tab => tab.addEventListener('click', () => activateTab(tab.dataset.tab)));

    $$('.admin-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.admin-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if(btn.dataset.section !== 'backup'){
          openDrawer('Prévia de configuração administrativa', 'permissions');
        }
      });
    });

    $$('.toggleSwitch').forEach(sw => sw.addEventListener('click', () => sw.classList.toggle('on')));

    $$('#tab-states .toolbar .btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('#tab-states .state-panel').forEach(s => s.classList.remove('active'));
        $('#' + btn.dataset.state).classList.add('active');
      });
    });

    $('#policyFilter').addEventListener('input', applyFilters);
    $('#statusFilter').addEventListener('change', applyFilters);
    $('#globalSearch').addEventListener('input', e => {
      $('#policyFilter').value = e.target.value;
      activateTab('policies');
      applyFilters();
    });

    function applyFilters(){
      const q = $('#policyFilter').value.trim().toLowerCase();
      const status = $('#statusFilter').value;
      let visible = 0;
      $$('#policyRows tr').forEach(tr => {
        const matchText = tr.dataset.search.includes(q) || tr.innerText.toLowerCase().includes(q);
        const matchStatus = status === 'todos' || tr.dataset.status === status;
        const show = matchText && matchStatus;
        tr.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      $('#noResultsState').classList.toggle('active', visible === 0);
    }

    $('#selectAll').addEventListener('change', e => {
      $$('.rowcheck').forEach(c => c.checked = e.target.checked);
    });

    $('#mobileMenuBtn').addEventListener('click', () => openDrawer('Menu administrativo compacto', 'permissions'));
    $('#pinPreviewBtn').addEventListener('click', e => {
      e.currentTarget.textContent = e.currentTarget.textContent === 'Fixar' ? 'Fixado' : 'Fixar';
    });
  </script>
</body>
</html>
```
