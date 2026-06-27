URL: https://chatgpt.com/c/6a3979de-18dc-83e9-b1c1-85bced4882b3
TITLE: Administração Modelos Documentos
NUMBER: 155
SLUG: administracao-modelos-de-documentos

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>LegalOS - Administração / Modelos de documentos</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1628;
      --panel:#101b2d;
      --panel-2:#132237;
      --panel-3:#182941;
      --line:rgba(255,255,255,.09);
      --line-2:rgba(255,255,255,.14);
      --text:#eef4ff;
      --muted:#91a0b9;
      --soft:#c4cedf;
      --gold:#c9a64b;
      --gold-2:#f0d78a;
      --blue:#4ea5ff;
      --blue-2:#81c4ff;
      --green:#4fd18b;
      --yellow:#f2c94c;
      --red:#ff6b6b;
      --purple:#a78bfa;
      --shadow:0 24px 70px rgba(0,0,0,.38);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:278px;
      --topbar:74px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      font-family:var(--font);
      color:var(--text);
      background:
        radial-gradient(circle at 20% 0%, rgba(78,165,255,.18), transparent 30%),
        radial-gradient(circle at 82% 18%, rgba(201,166,75,.12), transparent 26%),
        linear-gradient(135deg, #06101d 0%, #0a1322 48%, #07111f 100%);
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}

    .app{
      min-height:100vh;
      display:grid;
      grid-template-columns:var(--sidebar) 1fr;
    }

    .sidebar{
      position:fixed;
      inset:0 auto 0 0;
      width:var(--sidebar);
      background:linear-gradient(180deg, rgba(10,25,49,.96), rgba(7,17,31,.98));
      border-right:1px solid var(--line);
      padding:20px 14px;
      z-index:40;
      overflow:auto;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:8px 10px 20px;
      border-bottom:1px solid var(--line);
      margin-bottom:14px;
    }

    .brand-mark{
      width:42px;
      height:42px;
      border-radius:14px;
      background:linear-gradient(135deg, rgba(201,166,75,.95), rgba(78,165,255,.62));
      box-shadow:0 10px 28px rgba(201,166,75,.17);
      display:grid;
      place-items:center;
      color:#06101d;
      font-weight:900;
      letter-spacing:-.08em;
    }

    .brand h1{font-size:17px;margin:0;letter-spacing:.02em}
    .brand p{font-size:11px;color:var(--muted);margin:3px 0 0}

    .nav-section{margin:18px 0}
    .nav-label{
      color:#667792;
      text-transform:uppercase;
      letter-spacing:.13em;
      font-size:10px;
      padding:0 10px 8px;
    }

    .nav-item{
      display:flex;
      align-items:center;
      gap:10px;
      min-height:39px;
      padding:9px 10px;
      border-radius:12px;
      color:#b9c5d8;
      font-size:13px;
      margin:2px 0;
      border:1px solid transparent;
    }

    .nav-item:hover{background:rgba(255,255,255,.045);color:#fff}
    .nav-item.active{
      background:linear-gradient(90deg, rgba(201,166,75,.16), rgba(78,165,255,.08));
      border-color:rgba(201,166,75,.28);
      color:#fff;
      box-shadow:inset 3px 0 0 var(--gold);
    }

    .nav-ico{
      width:21px;
      height:21px;
      display:grid;
      place-items:center;
      color:var(--gold-2);
      opacity:.95;
    }

    .main{
      grid-column:2;
      min-width:0;
      padding-top:var(--topbar);
    }

    .topbar{
      position:fixed;
      top:0;
      right:0;
      left:var(--sidebar);
      height:var(--topbar);
      background:rgba(7,17,31,.82);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
      z-index:30;
      display:flex;
      align-items:center;
      gap:14px;
      padding:14px 22px;
    }

    .mobile-menu{display:none}
    .global-search{
      flex:1;
      min-width:180px;
      height:44px;
      border-radius:14px;
      background:rgba(255,255,255,.055);
      border:1px solid var(--line);
      display:flex;
      align-items:center;
      gap:10px;
      padding:0 13px;
      color:var(--muted);
    }

    .global-search input{
      width:100%;
      border:0;
      outline:0;
      background:transparent;
      color:var(--text);
      min-width:0;
    }

    .top-actions{display:flex;align-items:center;gap:9px}
    .icon-btn,.primary-btn,.ghost-btn,.danger-btn,.soft-btn{
      border:1px solid var(--line);
      border-radius:13px;
      min-height:40px;
      color:var(--text);
      background:rgba(255,255,255,.055);
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      padding:0 13px;
      transition:.18s ease;
      white-space:nowrap;
    }

    .icon-btn{width:42px;padding:0}
    .primary-btn{
      background:linear-gradient(135deg, rgba(201,166,75,.94), rgba(177,136,38,.92));
      color:#07111f;
      border-color:rgba(255,232,166,.34);
      font-weight:800;
    }

    .ghost-btn:hover,.icon-btn:hover,.soft-btn:hover{background:rgba(255,255,255,.09);border-color:var(--line-2)}
    .primary-btn:hover{filter:brightness(1.06);transform:translateY(-1px)}
    .danger-btn{
      background:rgba(255,107,107,.12);
      border-color:rgba(255,107,107,.28);
      color:#ffd2d2;
    }
    .soft-btn{
      background:rgba(78,165,255,.09);
      border-color:rgba(78,165,255,.23);
      color:#d7ecff;
    }

    .timer-pill,.integration-pill,.user-pill{
      height:40px;
      border-radius:999px;
      display:flex;
      align-items:center;
      gap:8px;
      padding:0 12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#dce6f6;
      font-size:12px;
    }

    .status-dot{
      width:8px;
      height:8px;
      border-radius:50%;
      background:var(--green);
      box-shadow:0 0 0 4px rgba(79,209,139,.12);
      flex:0 0 auto;
    }

    .status-dot.pending{background:var(--yellow);box-shadow:0 0 0 4px rgba(242,201,76,.13)}
    .status-dot.risk{background:var(--red);box-shadow:0 0 0 4px rgba(255,107,107,.13)}
    .avatar{
      width:28px;height:28px;border-radius:50%;
      background:linear-gradient(135deg, var(--blue), var(--gold));
      display:grid;place-items:center;
      color:#07111f;font-weight:900;font-size:12px;
    }

    .content{
      padding:24px;
      max-width:1740px;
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

    .page-head{
      display:grid;
      grid-template-columns:1fr auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }

    .title-wrap h2{
      margin:0;
      font-size:30px;
      letter-spacing:-.04em;
      line-height:1.08;
    }

    .title-wrap p{
      margin:8px 0 0;
      color:var(--muted);
      max-width:900px;
      line-height:1.45;
      font-size:14px;
    }

    .badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:13px}
    .badge{
      display:inline-flex;
      align-items:center;
      gap:7px;
      padding:6px 9px;
      border-radius:999px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.05);
      color:#cad6e8;
      font-size:12px;
    }
    .badge.gold{border-color:rgba(201,166,75,.35);color:#ffe5a6;background:rgba(201,166,75,.10)}
    .badge.blue{border-color:rgba(78,165,255,.35);color:#cfeaff;background:rgba(78,165,255,.10)}
    .badge.green{border-color:rgba(79,209,139,.35);color:#c9f7dc;background:rgba(79,209,139,.10)}
    .badge.yellow{border-color:rgba(242,201,76,.35);color:#fff0b5;background:rgba(242,201,76,.10)}
    .badge.red{border-color:rgba(255,107,107,.36);color:#ffd0d0;background:rgba(255,107,107,.10)}
    .badge.purple{border-color:rgba(167,139,250,.36);color:#e2d9ff;background:rgba(167,139,250,.10)}

    .head-actions{
      display:flex;
      flex-wrap:wrap;
      justify-content:flex-end;
      gap:9px;
    }

    .admin-grid{
      display:grid;
      grid-template-columns:250px minmax(0,1fr) 360px;
      gap:16px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg, rgba(16,27,45,.93), rgba(11,22,40,.91));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:0 18px 50px rgba(0,0,0,.18);
      overflow:hidden;
      min-width:0;
    }

    .panel.pad{padding:16px}
    .panel-head{
      padding:15px 16px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      min-height:62px;
    }
    .panel-head h3,.panel-title{
      margin:0;
      font-size:14px;
      letter-spacing:-.01em;
    }
    .panel-head small{
      color:var(--muted);
      display:block;
      margin-top:3px;
      font-size:11px;
    }

    .admin-nav{
      padding:12px;
      position:sticky;
      top:calc(var(--topbar) + 18px);
    }
    .admin-nav button{
      width:100%;
      min-height:42px;
      border:1px solid transparent;
      background:transparent;
      color:#b8c6da;
      border-radius:12px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:10px 11px;
      text-align:left;
      margin-bottom:5px;
    }
    .admin-nav button span:first-child{display:flex;gap:10px;align-items:center}
    .admin-nav button.active{
      color:#fff;
      background:rgba(201,166,75,.10);
      border-color:rgba(201,166,75,.25);
    }
    .count{
      min-width:22px;height:22px;border-radius:999px;
      display:grid;place-items:center;
      font-size:11px;
      background:rgba(255,255,255,.07);
      color:#d7e2f3;
    }

    .status-strip{
      display:grid;
      grid-template-columns:repeat(4,1fr);
      gap:12px;
      margin-bottom:16px;
    }
    .metric{
      padding:14px;
      background:rgba(255,255,255,.045);
      border:1px solid var(--line);
      border-radius:16px;
      min-width:0;
    }
    .metric label{
      color:var(--muted);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
    }
    .metric strong{
      display:block;
      font-size:23px;
      margin-top:8px;
      letter-spacing:-.04em;
    }
    .metric small{color:var(--muted);font-size:11px}

    .workbench{
      display:grid;
      grid-template-columns:minmax(0,1fr);
      gap:16px;
    }

    .tabs{
      display:flex;
      gap:8px;
      padding:12px 12px 0;
      overflow:auto;
    }
    .tab{
      border:1px solid var(--line);
      color:#b9c7dc;
      background:rgba(255,255,255,.045);
      border-radius:999px;
      padding:9px 12px;
      font-size:12px;
      white-space:nowrap;
    }
    .tab.active{
      color:#07111f;
      background:linear-gradient(135deg, var(--gold), #e6cb7f);
      border-color:transparent;
      font-weight:800;
    }

    .toolbar{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:14px 16px;
      border-bottom:1px solid var(--line);
    }
    .filters{display:flex;gap:8px;flex-wrap:wrap;min-width:0}
    .filter-input,.filter-select{
      height:38px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.05);
      color:var(--text);
      border-radius:12px;
      padding:0 11px;
      outline:0;
      min-width:145px;
    }
    .filter-input{min-width:240px}
    option{background:#101b2d;color:#fff}

    .table-wrap{overflow:auto}
    table{
      width:100%;
      border-collapse:collapse;
      min-width:980px;
    }
    th,td{
      text-align:left;
      padding:13px 14px;
      border-bottom:1px solid var(--line);
      vertical-align:middle;
      font-size:12px;
    }
    th{
      color:#8798b4;
      text-transform:uppercase;
      letter-spacing:.08em;
      font-size:10px;
      background:rgba(255,255,255,.025);
      position:sticky;
      top:0;
      z-index:2;
    }
    td{color:#dbe5f5}
    tr:hover td{background:rgba(78,165,255,.035)}
    tr.selected td{
      background:rgba(201,166,75,.075);
      box-shadow:inset 3px 0 0 var(--gold);
    }

    .doc-name{display:flex;align-items:center;gap:10px;min-width:260px}
    .doc-icon{
      width:34px;height:38px;border-radius:10px;
      background:linear-gradient(180deg, rgba(78,165,255,.19), rgba(201,166,75,.12));
      border:1px solid rgba(255,255,255,.12);
      display:grid;place-items:center;
      color:#d9ebff;
      flex:0 0 auto;
    }
    .doc-name strong{display:block;font-size:13px;color:#fff;margin-bottom:2px}
    .doc-name small{display:block;color:var(--muted)}
    .row-actions{display:flex;gap:7px}

    .mini-btn{
      height:31px;
      padding:0 9px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#dce7f8;
      border-radius:10px;
      font-size:12px;
    }
    .mini-btn:hover{background:rgba(255,255,255,.09)}

    .right-context{
      position:sticky;
      top:calc(var(--topbar) + 18px);
      max-height:calc(100vh - var(--topbar) - 36px);
      overflow:auto;
    }

    .preview-top{
      padding:16px;
      border-bottom:1px solid var(--line);
      background:
        radial-gradient(circle at 85% 5%, rgba(201,166,75,.12), transparent 34%),
        rgba(255,255,255,.025);
    }
    .preview-doc{
      height:180px;
      border:1px solid rgba(255,255,255,.12);
      background:linear-gradient(180deg, rgba(255,255,255,.09), rgba(255,255,255,.035));
      border-radius:15px;
      padding:16px;
      position:relative;
      overflow:hidden;
      box-shadow:inset 0 0 0 1px rgba(255,255,255,.04);
    }
    .preview-doc:before{
      content:"";
      position:absolute;
      inset:0;
      background:
        linear-gradient(90deg, transparent 0 20%, rgba(201,166,75,.18) 20% 21%, transparent 21%),
        repeating-linear-gradient(180deg, rgba(255,255,255,.16) 0 2px, transparent 2px 17px);
      opacity:.24;
    }
    .preview-doc h4{
      position:relative;
      margin:0;
      font-size:16px;
      color:#fff;
    }
    .preview-doc p{
      position:relative;
      color:#cdd8e8;
      max-width:230px;
      font-size:11px;
      line-height:1.45;
      margin-top:14px;
    }
    .preview-doc .watermark{
      position:absolute;
      right:13px;
      bottom:12px;
      color:rgba(255,255,255,.22);
      font-size:10px;
      letter-spacing:.15em;
    }

    .detail-section{padding:15px 16px;border-bottom:1px solid var(--line)}
    .detail-section h4{
      margin:0 0 10px;
      font-size:12px;
      color:#fff;
      text-transform:uppercase;
      letter-spacing:.08em;
    }
    .kv{
      display:grid;
      grid-template-columns:118px 1fr;
      gap:9px;
      font-size:12px;
      margin:8px 0;
    }
    .kv span:first-child{color:var(--muted)}
    .kv span:last-child{color:#e7eefb}
    .audit-line{
      display:flex;
      gap:10px;
      padding:10px 0;
      border-bottom:1px dashed rgba(255,255,255,.10);
      font-size:12px;
    }
    .audit-line:last-child{border-bottom:0}
    .audit-time{
      color:var(--muted);
      width:72px;
      flex:0 0 auto;
    }
    .audit-text strong{color:#fff}
    .audit-text{color:#bfcbe0;line-height:1.35}

    .form-grid{
      padding:16px;
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:13px;
    }
    .field{min-width:0}
    .field.full{grid-column:1/-1}
    .field label{
      display:flex;
      justify-content:space-between;
      gap:8px;
      color:#aebbd0;
      font-size:12px;
      margin-bottom:7px;
    }
    .field input,.field select,.field textarea{
      width:100%;
      min-height:40px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--text);
      border-radius:12px;
      padding:10px 11px;
      outline:0;
    }
    .field textarea{min-height:76px;resize:vertical}
    .masked{
      font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      letter-spacing:.06em;
      color:#d7e8ff;
    }

    .sim-box{
      margin:0 16px 16px;
      border:1px dashed rgba(78,165,255,.35);
      border-radius:16px;
      background:rgba(78,165,255,.06);
      padding:14px;
      display:grid;
      grid-template-columns:1.1fr .9fr;
      gap:14px;
    }
    .sim-box h4{margin:0 0 8px;font-size:13px}
    .sim-box p{margin:0;color:var(--muted);font-size:12px;line-height:1.45}
    .sim-result{
      border:1px solid var(--line);
      background:rgba(0,0,0,.16);
      border-radius:13px;
      padding:12px;
      font-size:12px;
    }
    .result-row{display:flex;justify-content:space-between;gap:10px;padding:5px 0}
    .result-row span:first-child{color:var(--muted)}

    .state-panel{
      display:none;
      margin:16px;
      border-radius:16px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      padding:16px;
    }
    .state-panel.active{display:block}
    .state-title{
      display:flex;align-items:center;gap:10px;
      margin:0 0 8px;
      font-weight:800;
    }
    .state-panel p{margin:0;color:var(--muted);line-height:1.45;font-size:13px}

    .skeleton-lines{display:grid;gap:10px;margin-top:12px}
    .skeleton{
      height:14px;
      border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.13), rgba(255,255,255,.06));
      background-size:220% 100%;
      animation:shine 1.25s infinite linear;
    }
    .skeleton.w70{width:70%}.skeleton.w44{width:44%}.skeleton.w90{width:90%}
    @keyframes shine{to{background-position:-220% 0}}

    .logs-list{padding:0 16px 16px}
    .log-row{
      display:grid;
      grid-template-columns:92px 1fr auto;
      gap:12px;
      align-items:center;
      padding:11px 0;
      border-bottom:1px solid var(--line);
      font-size:12px;
    }
    .log-row:last-child{border-bottom:0}
    .log-date{color:var(--muted)}
    .log-action{color:#dfe9f8}
    .log-action small{display:block;color:var(--muted);margin-top:2px}

    .drawer,.modal-backdrop{
      position:fixed;
      inset:0;
      z-index:90;
      display:none;
    }
    .drawer.active,.modal-backdrop.active{display:block}
    .drawer:before,.modal-backdrop:before{
      content:"";
      position:absolute;
      inset:0;
      background:rgba(0,0,0,.58);
      backdrop-filter:blur(4px);
    }
    .drawer-panel{
      position:absolute;
      right:0;
      top:0;
      bottom:0;
      width:min(620px, 100vw);
      background:linear-gradient(180deg, #101b2d, #0a1526);
      border-left:1px solid var(--line-2);
      box-shadow:var(--shadow);
      display:flex;
      flex-direction:column;
    }
    .drawer-head,.modal-head{
      padding:17px 18px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
    }
    .drawer-head h3,.modal-head h3{margin:0;font-size:17px}
    .drawer-head p,.modal-head p{margin:5px 0 0;color:var(--muted);font-size:12px;line-height:1.4}
    .drawer-body{padding:18px;overflow:auto;flex:1}
    .drawer-foot,.modal-foot{
      padding:15px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:flex-end;
      gap:9px;
      background:rgba(0,0,0,.14);
    }

    .modal-card{
      position:absolute;
      left:50%;
      top:50%;
      transform:translate(-50%,-50%);
      width:min(540px, calc(100vw - 28px));
      max-height:calc(100vh - 40px);
      overflow:auto;
      background:linear-gradient(180deg, #101b2d, #0b1728);
      border:1px solid var(--line-2);
      border-radius:22px;
      box-shadow:var(--shadow);
    }
    .modal-body{padding:18px}
    .confirm-box{
      border:1px solid rgba(255,107,107,.24);
      background:rgba(255,107,107,.08);
      border-radius:16px;
      padding:14px;
      color:#ffdada;
      font-size:13px;
      line-height:1.45;
      margin-bottom:14px;
    }

    .wizard-steps{
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:8px;
      margin-bottom:16px;
    }
    .step{
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      border-radius:14px;
      padding:10px;
      font-size:12px;
      color:var(--muted);
    }
    .step.active{
      background:rgba(201,166,75,.10);
      border-color:rgba(201,166,75,.34);
      color:#ffe5a6;
    }
    .step strong{display:block;color:#fff;margin-bottom:3px}

    .upload-zone{
      border:1px dashed rgba(201,166,75,.42);
      background:rgba(201,166,75,.06);
      border-radius:16px;
      min-height:118px;
      display:grid;
      place-items:center;
      text-align:center;
      padding:18px;
      color:#f4dfac;
      margin-bottom:14px;
    }
    .upload-zone small{display:block;color:var(--muted);margin-top:5px}

    .ai-panel{
      border:1px solid rgba(167,139,250,.25);
      background:linear-gradient(180deg, rgba(167,139,250,.10), rgba(78,165,255,.045));
      border-radius:16px;
      padding:14px;
      margin-top:13px;
    }
    .ai-panel h4{margin:0 0 8px;font-size:13px;color:#eee8ff}
    .ai-panel p{margin:0;color:#cfc8ef;font-size:12px;line-height:1.45}
    .ai-panel ul{margin:10px 0 0;padding-left:18px;color:#d9d3f7;font-size:12px;line-height:1.6}

    .hidden{display:none!important}

    .mobile-bottom{
      display:none;
      position:fixed;
      left:0;right:0;bottom:0;
      z-index:50;
      background:rgba(7,17,31,.92);
      backdrop-filter:blur(18px);
      border-top:1px solid var(--line);
      padding:8px 8px calc(8px + env(safe-area-inset-bottom));
      grid-template-columns:repeat(5,1fr);
      gap:4px;
    }
    .mobile-bottom button{
      border:0;
      background:transparent;
      color:#9fafc8;
      display:grid;
      gap:3px;
      place-items:center;
      font-size:10px;
      padding:7px 2px;
      border-radius:12px;
    }
    .mobile-bottom button.active{
      background:rgba(201,166,75,.12);
      color:#fff0be;
    }

    @media (max-width:1320px){
      .admin-grid{grid-template-columns:220px minmax(0,1fr)}
      .right-context{
        grid-column:1/-1;
        position:relative;
        top:auto;
        max-height:none;
      }
      .status-strip{grid-template-columns:repeat(2,1fr)}
    }

    @media (max-width:980px){
      :root{--sidebar:0px}
      .app{display:block}
      .sidebar{
        transform:translateX(-104%);
        transition:.22s ease;
        width:286px;
      }
      .sidebar.open{transform:translateX(0)}
      .topbar{left:0;padding:12px}
      .mobile-menu{display:inline-flex}
      .timer-pill,.integration-pill,.user-pill{display:none}
      .content{padding:18px 14px 86px}
      .page-head{grid-template-columns:1fr}
      .head-actions{justify-content:flex-start}
      .admin-grid{grid-template-columns:1fr}
      .admin-nav{
        position:relative;
        top:auto;
        display:flex;
        overflow:auto;
        padding:10px;
        gap:8px;
      }
      .admin-nav button{
        width:auto;
        min-width:max-content;
        margin:0;
      }
      .admin-nav .count{display:none}
      .form-grid{grid-template-columns:1fr}
      .sim-box{grid-template-columns:1fr}
      .mobile-bottom{display:grid}
    }

    @media (max-width:620px){
      .top-actions .icon-btn:nth-child(n+2), .top-actions .soft-btn{display:none}
      .global-search{height:40px}
      .title-wrap h2{font-size:24px}
      .status-strip{grid-template-columns:1fr}
      .toolbar{align-items:stretch;flex-direction:column}
      .filters{display:grid;grid-template-columns:1fr}
      .filter-input,.filter-select{width:100%;min-width:0}
      .head-actions{display:grid;grid-template-columns:1fr 1fr}
      .head-actions button{width:100%}
      .tabs{padding-left:10px}
      .panel-head{align-items:flex-start;flex-direction:column}
      .kv{grid-template-columns:1fr}
      .log-row{grid-template-columns:1fr}
      .drawer-panel{width:100%}
      .wizard-steps{grid-template-columns:1fr}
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
          <p>central operacional jurídica</p>
        </div>
      </div>

      <div class="nav-section">
        <div class="nav-label">Operação</div>
        <a class="nav-item" href="#"><span class="nav-ico">⌁</span>Central de Comando</a>
        <a class="nav-item" href="#"><span class="nav-ico">◌</span>Pessoas</a>
        <a class="nav-item" href="#"><span class="nav-ico">▦</span>Processos</a>
        <a class="nav-item" href="#"><span class="nav-ico">▤</span>Documentos</a>
        <a class="nav-item" href="#"><span class="nav-ico">◇</span>Contratos</a>
        <a class="nav-item" href="#"><span class="nav-ico">◎</span>CRM</a>
      </div>

      <div class="nav-section">
        <div class="nav-label">Gestão</div>
        <a class="nav-item" href="#"><span class="nav-ico">◍</span>Financeiro</a>
        <a class="nav-item" href="#"><span class="nav-ico">✦</span>Comunicações</a>
        <a class="nav-item" href="#"><span class="nav-ico">⚙</span>Automações</a>
        <a class="nav-item" href="#"><span class="nav-ico">◫</span>Relatórios</a>
        <a class="nav-item active" href="#"><span class="nav-ico">●</span>Administração</a>
        <a class="nav-item" href="#"><span class="nav-ico">◐</span>Portal do Cliente</a>
        <a class="nav-item" href="#"><span class="nav-ico">✧</span>IA Jurídica Assistiva</a>
      </div>
    </aside>

    <header class="topbar">
      <button class="icon-btn mobile-menu" id="btnMenu" aria-label="Abrir menu">☰</button>
      <div class="global-search">
        <span>⌕</span>
        <input id="globalSearch" placeholder="Buscar por modelo, cláusula, pasta, pessoa, processo ou contrato..." />
      </div>
      <div class="top-actions">
        <button class="primary-btn" id="btnNovoTop">+ Novo</button>
        <button class="icon-btn" id="btnTimer" title="Timer global">⏱</button>
        <button class="icon-btn" id="btnNotify" title="Notificações">◔</button>
        <button class="soft-btn" id="btnFila">Fila 7</button>
        <div class="timer-pill"><span class="status-dot"></span><span>02:18:44</span></div>
        <div class="integration-pill"><span class="status-dot pending"></span><span>Indexador pendente</span></div>
        <div class="user-pill"><span class="avatar">AD</span><span>Admin Demo</span></div>
      </div>
    </header>

    <main class="main">
      <div class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>/</span><span>Administração</span><span>/</span><strong>Modelos de documentos</strong>
        </div>

        <section class="page-head">
          <div class="title-wrap">
            <h2>Modelos de documentos</h2>
            <p>Governança de minutas, versões, variáveis, permissões, sigilo, OCR/indexação e trilha de auditoria para documentos usados pelo escritório. Nada aqui “some no limbo”: cada alteração deixa fonte, vínculo, status e responsável.</p>
            <div class="badges">
              <span class="badge gold"><span class="status-dot pending"></span> 3 modelos aguardando aprovação</span>
              <span class="badge blue">OCR/indexação ativo</span>
              <span class="badge green">Política de versão v2.6</span>
              <span class="badge yellow">Dry-run obrigatório para publicação</span>
            </div>
          </div>
          <div class="head-actions">
            <button class="ghost-btn" id="btnImportar">Importar modelo</button>
            <button class="ghost-btn" id="btnSimular">Simular geração</button>
            <button class="ghost-btn" id="btnExportar">Exportar auditoria</button>
            <button class="primary-btn" id="btnAdicionar">Adicionar modelo</button>
          </div>
        </section>

        <section class="admin-grid">
          <nav class="panel admin-nav" aria-label="Navegação administrativa">
            <button data-section="geral"><span><span>▣</span>Visão administrativa</span><span class="count">12</span></button>
            <button data-section="usuarios"><span><span>◌</span>Usuários e perfis</span><span class="count">46</span></button>
            <button data-section="permissoes"><span><span>◈</span>Permissões</span><span class="count">18</span></button>
            <button data-section="integracoes"><span><span>⇄</span>Integrações</span><span class="count">9</span></button>
            <button data-section="certificados"><span><span>◉</span>Certificados</span><span class="count">4</span></button>
            <button class="active" data-section="modelos"><span><span>▤</span>Modelos de documentos</span><span class="count">28</span></button>
            <button data-section="retencao"><span><span>⌁</span>Retenção e backup</span><span class="count">7</span></button>
            <button data-section="auditoria"><span><span>✧</span>Logs e auditoria</span><span class="count">91</span></button>
            <button data-section="custos"><span><span>◍</span>Custos e limites</span><span class="count">5</span></button>
          </nav>

          <div class="workbench">
            <section class="status-strip">
              <div class="metric">
                <label>Modelos ativos</label>
                <strong>28</strong>
                <small>21 publicados · 7 rascunhos</small>
              </div>
              <div class="metric">
                <label>Último teste</label>
                <strong>14:22</strong>
                <small>Dry-run com 2 alertas</small>
              </div>
              <div class="metric">
                <label>Risco atual</label>
                <strong>médio</strong>
                <small>variáveis sem fallback</small>
              </div>
              <div class="metric">
                <label>Custo de indexação</label>
                <strong>R$ 184</strong>
                <small>limite mensal demo R$ 600</small>
              </div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <div>
                  <h3>Biblioteca governada</h3>
                  <small>Modelos com metadados, versionamento, sigilo, OCR, permissões e vínculo operacional.</small>
                </div>
                <div class="badges">
                  <span class="badge blue">Escopo: escritório</span>
                  <span class="badge purple">IA auditável</span>
                </div>
              </div>

              <div class="tabs">
                <button class="tab active" data-tab="todos">Todos</button>
                <button class="tab" data-tab="aprovacao">Aguardando aprovação</button>
                <button class="tab" data-tab="pendente">Integração pendente</button>
                <button class="tab" data-tab="sempermissao">Sem permissão</button>
                <button class="tab" data-tab="estados">Estados da tela</button>
              </div>

              <div class="toolbar">
                <div class="filters">
                  <input class="filter-input" id="tableSearch" placeholder="Filtrar por nome, escopo, responsável..." />
                  <select class="filter-select" id="filterStatus">
                    <option value="todos">Status: todos</option>
                    <option value="publicado">Publicado</option>
                    <option value="aprovacao">Aguardando aprovação</option>
                    <option value="pendente">Integração pendente</option>
                    <option value="bloqueado">Sem permissão</option>
                  </select>
                  <select class="filter-select" id="filterSigilo">
                    <option value="todos">Sigilo: todos</option>
                    <option value="restrito">Restrito</option>
                    <option value="interno">Interno</option>
                    <option value="publicavel">Publicável</option>
                  </select>
                </div>
                <button class="ghost-btn" id="btnAcaoLote">Ação em lote</button>
              </div>

              <div id="tableState" class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th><input type="checkbox" id="checkAll" /></th>
                      <th>Modelo</th>
                      <th>Classificação</th>
                      <th>Responsável</th>
                      <th>Status</th>
                      <th>Escopo / permissão</th>
                      <th>Último teste</th>
                      <th>Custo / limite</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody id="modelsBody">
                    <tr class="selected" data-status="publicado" data-sigilo="restrito" data-name="contrato de prestacao de servicos atlas equipamentos">
                      <td><input type="checkbox" checked /></td>
                      <td>
                        <div class="doc-name">
                          <div class="doc-icon">DOC</div>
                          <div>
                            <strong>Contrato de prestação de serviços</strong>
                            <small>v4.2 · fonte: upload interno · OCR ok</small>
                          </div>
                        </div>
                      </td>
                      <td><span class="badge gold">Contratos · restrito</span></td>
                      <td>Maria Demo Oliveira</td>
                      <td><span class="badge green">Publicado</span></td>
                      <td>Contratos · sócios e coordenação</td>
                      <td>19/06/2026 14:22</td>
                      <td>R$ 18 / 220 gerações</td>
                      <td>
                        <div class="row-actions">
                          <button class="mini-btn" data-action="preview">Preview</button>
                          <button class="mini-btn" data-action="editar">Editar</button>
                          <button class="mini-btn" data-action="logs">Logs</button>
                        </div>
                      </td>
                    </tr>
                    <tr data-status="aprovacao" data-sigilo="interno" data-name="notificacao extrajudicial grupo horizonte">
                      <td><input type="checkbox" /></td>
                      <td>
                        <div class="doc-name">
                          <div class="doc-icon">NTF</div>
                          <div>
                            <strong>Notificação extrajudicial empresarial</strong>
                            <small>v2.0 · fonte: editor LegalOS · 3 variáveis novas</small>
                          </div>
                        </div>
                      </td>
                      <td><span class="badge blue">Contencioso · interno</span></td>
                      <td>João Exemplo Santos</td>
                      <td><span class="badge yellow">Aguardando aprovação</span></td>
                      <td>Processos · revisão técnica</td>
                      <td>19/06/2026 11:18</td>
                      <td>R$ 9 / 70 gerações</td>
                      <td>
                        <div class="row-actions">
                          <button class="mini-btn" data-action="preview">Preview</button>
                          <button class="mini-btn" data-action="aprovar">Aprovar</button>
                          <button class="mini-btn" data-action="logs">Logs</button>
                        </div>
                      </td>
                    </tr>
                    <tr data-status="pendente" data-sigilo="restrito" data-name="peticao inicial civel documento demo">
                      <td><input type="checkbox" /></td>
                      <td>
                        <div class="doc-name">
                          <div class="doc-icon">PET</div>
                          <div>
                            <strong>Petição inicial cível empresarial</strong>
                            <small>v1.8 · índice semântico pendente · segredo mascarado</small>
                          </div>
                        </div>
                      </td>
                      <td><span class="badge red">Processual · restrito</span></td>
                      <td>Maria Demo Oliveira</td>
                      <td><span class="badge yellow">Integração pendente</span></td>
                      <td>Processos · perfil sênior</td>
                      <td>18/06/2026 18:40</td>
                      <td>R$ 41 / 38 gerações</td>
                      <td>
                        <div class="row-actions">
                          <button class="mini-btn" data-action="testar">Testar</button>
                          <button class="mini-btn" data-action="editar">Editar</button>
                          <button class="mini-btn" data-action="logs">Logs</button>
                        </div>
                      </td>
                    </tr>
                    <tr data-status="bloqueado" data-sigilo="restrito" data-name="acordo de confidencialidade nda atlas">
                      <td><input type="checkbox" /></td>
                      <td>
                        <div class="doc-name">
                          <div class="doc-icon">NDA</div>
                          <div>
                            <strong>Acordo de confidencialidade - NDA</strong>
                            <small>v3.1 · fonte: biblioteca corporativa · preview bloqueado</small>
                          </div>
                        </div>
                      </td>
                      <td><span class="badge purple">Societário · restrito</span></td>
                      <td>Coordenação Demo</td>
                      <td><span class="badge red">Sem permissão</span></td>
                      <td>Societário · sócios apenas</td>
                      <td>17/06/2026 09:12</td>
                      <td>R$ 12 / 91 gerações</td>
                      <td>
                        <div class="row-actions">
                          <button class="mini-btn" data-action="permissao">Solicitar</button>
                          <button class="mini-btn" data-action="logs">Logs</button>
                        </div>
                      </td>
                    </tr>
                    <tr data-status="publicado" data-sigilo="publicavel" data-name="proposta honorarios contrato demo">
                      <td><input type="checkbox" /></td>
                      <td>
                        <div class="doc-name">
                          <div class="doc-icon">PDF</div>
                          <div>
                            <strong>Proposta de honorários empresarial</strong>
                            <small>v5.0 · vinculado ao CRM · indexado</small>
                          </div>
                        </div>
                      </td>
                      <td><span class="badge green">Comercial · publicável</span></td>
                      <td>João Exemplo Santos</td>
                      <td><span class="badge green">Publicado</span></td>
                      <td>CRM · equipe comercial</td>
                      <td>20/06/2026 10:02</td>
                      <td>R$ 27 / 160 gerações</td>
                      <td>
                        <div class="row-actions">
                          <button class="mini-btn" data-action="preview">Preview</button>
                          <button class="mini-btn" data-action="simular">Simular</button>
                          <button class="mini-btn" data-action="logs">Logs</button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div id="loadingState" class="state-panel">
                <div class="state-title"><span class="status-dot pending"></span>Carregando biblioteca governada</div>
                <p>Buscando modelos, permissões, metadados, índice OCR e última trilha de auditoria.</p>
                <div class="skeleton-lines">
                  <div class="skeleton w90"></div>
                  <div class="skeleton w70"></div>
                  <div class="skeleton w44"></div>
                </div>
              </div>

              <div id="emptyState" class="state-panel">
                <div class="state-title"><span class="status-dot"></span>Nenhum modelo cadastrado</div>
                <p>Crie o primeiro modelo com classificação, sigilo, variáveis obrigatórias e regra de aprovação. O sistema exigirá dry-run antes da publicação.</p>
              </div>

              <div id="noResultState" class="state-panel">
                <div class="state-title"><span class="status-dot pending"></span>Filtro sem resultado</div>
                <p>Nenhum modelo combina com os filtros atuais. Revise status, sigilo ou termo pesquisado para retornar à biblioteca.</p>
              </div>

              <div id="errorState" class="state-panel">
                <div class="state-title"><span class="status-dot risk"></span>Erro recuperável na indexação</div>
                <p>O conector de OCR respondeu parcialmente. Os modelos continuam acessíveis, mas a busca por conteúdo interno ficará limitada até novo teste.</p>
                <div style="margin-top:12px">
                  <button class="soft-btn" id="btnRetryIndex">Reexecutar teste</button>
                </div>
              </div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <div>
                  <h3>Configuração de publicação e simulação</h3>
                  <small>Alterações críticas exigem confirmação humana e geram log de auditoria.</small>
                </div>
                <span class="badge yellow" id="saveStatus">Alterações não salvas</span>
              </div>

              <div class="form-grid">
                <div class="field">
                  <label>Responsável técnico <span>obrigatório</span></label>
                  <select id="responsavel">
                    <option>Maria Demo Oliveira</option>
                    <option>João Exemplo Santos</option>
                    <option>Coordenação Demo</option>
                  </select>
                </div>
                <div class="field">
                  <label>Política de aprovação <span>status</span></label>
                  <select id="politica">
                    <option>Dry-run + aprovação de sócio</option>
                    <option>Dry-run + aprovação técnica</option>
                    <option>Aprovação administrativa</option>
                  </select>
                </div>
                <div class="field">
                  <label>Segredo/certificado de assinatura <span>mascarado</span></label>
                  <input class="masked" value="CERT-DEMO-••••-••••-92F0" />
                </div>
                <div class="field">
                  <label>Limite mensal de geração <span>custo</span></label>
                  <input value="600 gerações ou R$ 600,00" />
                </div>
                <div class="field full">
                  <label>Regra de vínculo obrigatório <span>pessoa / processo / contrato</span></label>
                  <textarea>Todo documento gerado a partir de modelo restrito deve estar vinculado a pessoa, processo ou contrato demonstrativo, com responsável e justificativa de uso.</textarea>
                </div>
              </div>

              <div class="sim-box" id="simBox">
                <div>
                  <h4>Dry-run de geração</h4>
                  <p>Simula variáveis, permissões, OCR/indexação, custo e risco antes de publicar ou alterar um modelo. Resultado fica auditável no log.</p>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
                    <button class="soft-btn" id="btnRunDry">Rodar dry-run</button>
                    <button class="ghost-btn" id="btnVerLogs">Ver logs</button>
                  </div>
                </div>
                <div class="sim-result" id="dryResult">
                  <div class="result-row"><span>Status</span><strong>não executado</strong></div>
                  <div class="result-row"><span>Variáveis</span><strong>--</strong></div>
                  <div class="result-row"><span>Permissão</span><strong>--</strong></div>
                  <div class="result-row"><span>Custo previsto</span><strong>--</strong></div>
                </div>
              </div>

              <div class="logs-list" id="logsInline">
                <div class="log-row">
                  <div class="log-date">20/06 10:02</div>
                  <div class="log-action">Publicação do modelo de proposta <small>Fonte: editor LegalOS · vínculo: CRM / Contrato Demo · por João Exemplo Santos</small></div>
                  <span class="badge green">ok</span>
                </div>
                <div class="log-row">
                  <div class="log-date">19/06 14:22</div>
                  <div class="log-action">Dry-run com alerta em variável de foro <small>Fonte: upload interno · vínculo: Atlas Equipamentos Ltda. · por Maria Demo Oliveira</small></div>
                  <span class="badge yellow">alerta</span>
                </div>
                <div class="log-row">
                  <div class="log-date">18/06 18:40</div>
                  <div class="log-action">Indexação pendente do modelo processual <small>Fonte: OCR demo · conector: LEGAL-OCR-••••-71A</small></div>
                  <span class="badge yellow">pendente</span>
                </div>
              </div>

              <div style="display:flex;justify-content:flex-end;gap:9px;padding:0 16px 16px;flex-wrap:wrap">
                <button class="danger-btn" id="btnRevogar">Revogar publicação</button>
                <button class="ghost-btn" id="btnTestarIntegracao">Testar integração</button>
                <button class="primary-btn" id="btnSalvar">Salvar configuração</button>
              </div>
            </section>
          </div>

          <aside class="panel right-context" id="contextPanel">
            <div class="preview-top">
              <div class="preview-doc">
                <h4>Contrato de prestação de serviços</h4>
                <p>Preview demonstrativo com variáveis: {{cliente}}, {{escopo}}, {{valor}}, {{foro}} e {{responsavel_tecnico}}.</p>
                <div class="watermark">PREVIEW AUDITÁVEL</div>
              </div>
            </div>

            <div class="detail-section">
              <h4>Metadados do modelo selecionado</h4>
              <div class="kv"><span>Versão</span><span>v4.2 · publicada</span></div>
              <div class="kv"><span>Fonte</span><span>Upload interno revisado</span></div>
              <div class="kv"><span>Vínculo</span><span>Contrato Demo · Atlas Equipamentos Ltda.</span></div>
              <div class="kv"><span>Sigilo</span><span>Restrito · sócios e coordenação</span></div>
              <div class="kv"><span>OCR/indexação</span><span>Concluído em 19/06/2026 14:22</span></div>
              <div class="kv"><span>Permissão</span><span>editar: coordenação · publicar: sócio</span></div>
            </div>

            <div class="detail-section">
              <h4>Abas do detalhe</h4>
              <div class="tabs" style="padding:0">
                <button class="tab active detail-tab" data-detail="resumo">Resumo</button>
                <button class="tab detail-tab" data-detail="variaveis">Variáveis</button>
                <button class="tab detail-tab" data-detail="auditoria">Auditoria</button>
              </div>
              <div id="detailResumo" style="margin-top:12px;color:#c7d2e5;font-size:12px;line-height:1.5">
                Modelo usado para contratos empresariais de prestação de serviços, com cláusulas condicionais por escopo, reajuste, confidencialidade, LGPD e encerramento.
              </div>
              <div id="detailVariaveis" class="hidden" style="margin-top:12px">
                <div class="kv"><span>{{cliente}}</span><span>obrigatória · pessoa/empresa</span></div>
                <div class="kv"><span>{{escopo}}</span><span>obrigatória · texto validado</span></div>
                <div class="kv"><span>{{foro}}</span><span>alerta se vazio</span></div>
                <div class="kv"><span>{{valor}}</span><span>moeda · exige aprovação</span></div>
              </div>
              <div id="detailAuditoria" class="hidden" style="margin-top:12px">
                <div class="audit-line">
                  <div class="audit-time">14:22</div>
                  <div class="audit-text"><strong>Dry-run</strong><br>2 alertas revisados antes da publicação.</div>
                </div>
                <div class="audit-line">
                  <div class="audit-time">13:58</div>
                  <div class="audit-text"><strong>Upload</strong><br>Fonte vinculada ao Contrato Demo.</div>
                </div>
              </div>
            </div>

            <div class="detail-section">
              <h4>IA contextual auditável</h4>
              <div class="ai-panel">
                <h4>Análise discreta</h4>
                <p>A IA encontrou dois pontos que merecem revisão humana antes de replicar este modelo em novos contratos.</p>
                <ul>
                  <li>Variável {{foro}} sem fallback em 1 cenário.</li>
                  <li>Cláusula de reajuste depende do escopo selecionado.</li>
                  <li>Recomendação registrada como sugestão, não como alteração automática.</li>
                </ul>
              </div>
            </div>

            <div class="detail-section">
              <h4>Trilha recente</h4>
              <div class="audit-line">
                <div class="audit-time">20/06</div>
                <div class="audit-text"><strong>Preview aberto</strong><br>Admin Demo consultou metadados e permissões.</div>
              </div>
              <div class="audit-line">
                <div class="audit-time">19/06</div>
                <div class="audit-text"><strong>Publicação</strong><br>Aprovada por responsável técnico demonstrativo.</div>
              </div>
              <div class="audit-line">
                <div class="audit-time">19/06</div>
                <div class="audit-text"><strong>OCR concluído</strong><br>Índice semântico atualizado com custo R$ 18.</div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  </div>

  <div class="mobile-bottom">
    <button class="active"><span>▤</span><span>Modelos</span></button>
    <button id="mobileSim"><span>◎</span><span>Dry-run</span></button>
    <button id="mobileNew"><span>＋</span><span>Novo</span></button>
    <button id="mobileLogs"><span>◫</span><span>Logs</span></button>
    <button id="mobileAI"><span>✧</span><span>IA</span></button>
  </div>

  <div class="drawer" id="drawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h3 id="drawerTitle">Adicionar modelo</h3>
          <p id="drawerSubtitle">Cadastro com upload, metadados, sigilo, vínculo, variáveis, OCR e regra de aprovação.</p>
        </div>
        <button class="icon-btn" id="closeDrawer">×</button>
      </div>
      <div class="drawer-body" id="drawerBody"></div>
      <div class="drawer-foot" id="drawerFoot">
        <button class="ghost-btn" id="drawerCancel">Cancelar</button>
        <button class="primary-btn" id="drawerConfirm">Continuar</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="modal">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <h3 id="modalTitle">Confirmar ação crítica</h3>
          <p id="modalSubtitle">Esta ação altera configuração administrativa e ficará registrada na auditoria.</p>
        </div>
        <button class="icon-btn" id="closeModal">×</button>
      </div>
      <div class="modal-body" id="modalBody"></div>
      <div class="modal-foot">
        <button class="ghost-btn" id="modalCancel">Cancelar</button>
        <button class="danger-btn" id="modalConfirm">Confirmar com auditoria</button>
      </div>
    </div>
  </div>

  <script>
    const $ = (sel, root=document) => root.querySelector(sel);
    const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

    const sidebar = $('#sidebar');
    const drawer = $('#drawer');
    const modal = $('#modal');
    const drawerBody = $('#drawerBody');
    const drawerTitle = $('#drawerTitle');
    const drawerSubtitle = $('#drawerSubtitle');
    const modalTitle = $('#modalTitle');
    const modalSubtitle = $('#modalSubtitle');
    const modalBody = $('#modalBody');
    const saveStatus = $('#saveStatus');

    function openDrawer(type){
      drawer.classList.add('active');

      const commonFoot = `
        <button class="ghost-btn" id="drawerCancelInner">Cancelar</button>
        <button class="primary-btn" id="drawerConfirmInner">Registrar e avançar</button>
      `;

      if(type === 'novo'){
        drawerTitle.textContent = 'Adicionar modelo de documento';
        drawerSubtitle.textContent = 'Wizard de criação com fonte, vínculo, sigilo, OCR, variáveis e aprovação humana.';
        drawerBody.innerHTML = `
          <div class="wizard-steps">
            <div class="step active"><strong>1. Fonte</strong>Upload ou editor</div>
            <div class="step"><strong>2. Governança</strong>Sigilo e vínculo</div>
            <div class="step"><strong>3. Dry-run</strong>Teste antes de publicar</div>
          </div>
          <div class="upload-zone">
            <div>
              <strong>Solte um DOCX/PDF demonstrativo ou selecione do repositório</strong>
              <small>OCR e extração de variáveis serão simulados. Nenhum arquivo real será enviado.</small>
            </div>
          </div>
          <div class="form-grid" style="padding:0">
            <div class="field">
              <label>Nome do modelo</label>
              <input value="Acordo comercial demonstrativo" />
            </div>
            <div class="field">
              <label>Classificação</label>
              <select><option>Contratos</option><option>Contencioso</option><option>Societário</option><option>Comercial</option></select>
            </div>
            <div class="field">
              <label>Sigilo</label>
              <select><option>Restrito</option><option>Interno</option><option>Publicável</option></select>
            </div>
            <div class="field">
              <label>Vínculo obrigatório</label>
              <select><option>Contrato Demo</option><option>Processo fictício</option><option>Pessoa demonstrativa</option></select>
            </div>
            <div class="field full">
              <label>Observação de auditoria</label>
              <textarea>Modelo criado para padronizar documentos empresariais demonstrativos, com revisão técnica antes de publicação.</textarea>
            </div>
          </div>
          <div class="ai-panel">
            <h4>IA contextual</h4>
            <p>Ao continuar, a IA apenas sugere variáveis e riscos. A publicação depende de confirmação humana.</p>
          </div>
        `;
      }

      if(type === 'importar'){
        drawerTitle.textContent = 'Importar modelo existente';
        drawerSubtitle.textContent = 'Importação controlada com segredo mascarado, OCR simulado e validação de permissões.';
        drawerBody.innerHTML = `
          <div class="upload-zone">
            <div>
              <strong>Importação segura</strong>
              <small>Fonte demonstrativa: repositório interno /legalos/modelos-demo</small>
            </div>
          </div>
          <div class="form-grid" style="padding:0">
            <div class="field">
              <label>Fonte do modelo</label>
              <select><option>Repositório interno</option><option>Upload local demonstrativo</option><option>Template legado</option></select>
            </div>
            <div class="field">
              <label>Segredo/certificado</label>
              <input class="masked" value="IMPORT-DEMO-••••-A71C" />
            </div>
            <div class="field">
              <label>OCR/indexação</label>
              <select><option>Executar ao importar</option><option>Executar depois</option><option>Não indexar conteúdo</option></select>
            </div>
            <div class="field">
              <label>Escopo inicial</label>
              <select><option>Administração e Contratos</option><option>Societário restrito</option><option>Todos os módulos</option></select>
            </div>
          </div>
          <div class="state-panel active">
            <div class="state-title"><span class="status-dot pending"></span>Integração pendente</div>
            <p>O conector de documentos retornou “aguardando autorização”. A importação pode ser preparada, mas só será publicada depois do teste.</p>
          </div>
        `;
      }

      if(type === 'logs'){
        drawerTitle.textContent = 'Logs e auditoria do modelo';
        drawerSubtitle.textContent = 'Eventos com fonte, vínculo, responsável, IP demonstrativo e resultado da ação.';
        drawerBody.innerHTML = `
          <div class="logs-list" style="padding:0">
            <div class="log-row">
              <div class="log-date">20/06 10:02</div>
              <div class="log-action">Publicação confirmada <small>Fonte: editor LegalOS · vínculo: CRM / Contrato Demo · usuário: joao.exemplo@test</small></div>
              <span class="badge green">ok</span>
            </div>
            <div class="log-row">
              <div class="log-date">19/06 14:22</div>
              <div class="log-action">Dry-run executado <small>2 alertas · custo estimado R$ 18 · variáveis: 14/16 aprovadas</small></div>
              <span class="badge yellow">alerta</span>
            </div>
            <div class="log-row">
              <div class="log-date">19/06 13:58</div>
              <div class="log-action">Upload de nova versão <small>Fonte: Documento Demo · hash DEMO-9842-XX · por maria.demo@test</small></div>
              <span class="badge blue">fonte</span>
            </div>
            <div class="log-row">
              <div class="log-date">18/06 18:40</div>
              <div class="log-action">Falha recuperável de OCR <small>Conector LEGAL-OCR-••••-71A respondeu parcialmente.</small></div>
              <span class="badge red">erro</span>
            </div>
          </div>
        `;
      }

      if(type === 'lote'){
        drawerTitle.textContent = 'Ação em lote';
        drawerSubtitle.textContent = 'Aplique regra de escopo, indexação ou retenção nos modelos selecionados.';
        drawerBody.innerHTML = `
          <div class="form-grid" style="padding:0">
            <div class="field">
              <label>Ação</label>
              <select><option>Reexecutar OCR/indexação</option><option>Alterar escopo de permissão</option><option>Exportar auditoria</option><option>Enviar para aprovação</option></select>
            </div>
            <div class="field">
              <label>Modelos afetados</label>
              <input value="2 selecionados" />
            </div>
            <div class="field full">
              <label>Justificativa obrigatória</label>
              <textarea>Revisão administrativa demonstrativa para normalizar indexação e trilha de auditoria.</textarea>
            </div>
          </div>
          <div class="confirm-box">
            Ação administrativa em lote exige confirmação humana. Será criado log por modelo, com responsável, data, escopo e resultado.
          </div>
        `;
      }

      if(type === 'simular'){
        drawerTitle.textContent = 'Simular geração de documento';
        drawerSubtitle.textContent = 'Dry-run com pessoa, processo ou contrato fictício antes da publicação.';
        drawerBody.innerHTML = `
          <div class="form-grid" style="padding:0">
            <div class="field">
              <label>Modelo</label>
              <select><option>Contrato de prestação de serviços</option><option>Notificação extrajudicial empresarial</option><option>Proposta de honorários empresarial</option></select>
            </div>
            <div class="field">
              <label>Vínculo</label>
              <select><option>Atlas Equipamentos Ltda.</option><option>Grupo Horizonte S.A.</option><option>Contrato Demo</option></select>
            </div>
            <div class="field">
              <label>Permissão simulada</label>
              <select><option>Coordenação</option><option>Sócio gestor</option><option>Usuário sem permissão</option></select>
            </div>
            <div class="field">
              <label>Destino</label>
              <select><option>Documentos internos</option><option>Portal do cliente</option><option>Repositório restrito</option></select>
            </div>
          </div>
          <div class="state-panel active">
            <div class="state-title"><span class="status-dot pending"></span>Dry-run preparado</div>
            <p>Resultado previsto: geração permitida, custo R$ 18, 2 variáveis exigem revisão. Nenhum documento real será criado.</p>
          </div>
        `;
      }

      $('#drawerFoot').innerHTML = commonFoot;
      $('#drawerCancelInner').onclick = closeDrawer;
      $('#drawerConfirmInner').onclick = () => {
        saveStatus.textContent = 'Aguardando aprovação';
        saveStatus.className = 'badge yellow';
        closeDrawer();
        openModal('aprovacao');
      };
    }

    function closeDrawer(){
      drawer.classList.remove('active');
    }

    function openModal(type){
      modal.classList.add('active');

      if(type === 'salvar'){
        modalTitle.textContent = 'Confirmar salvamento de configuração';
        modalSubtitle.textContent = 'A política de modelos será alterada e o evento ficará auditável.';
        modalBody.innerHTML = `
          <div class="confirm-box">
            Você está prestes a salvar regra administrativa que afeta geração, permissões e custos dos modelos de documentos.
          </div>
          <div class="kv"><span>Fonte</span><span>Formulário de configuração administrativa</span></div>
          <div class="kv"><span>Escopo</span><span>Modelos de documentos · escritório</span></div>
          <div class="kv"><span>Responsável</span><span>${$('#responsavel').value}</span></div>
          <div class="kv"><span>Status após ação</span><span>Aguardando aprovação de sócio</span></div>
        `;
      }

      if(type === 'revogar'){
        modalTitle.textContent = 'Revogar publicação do modelo';
        modalSubtitle.textContent = 'Ação sensível: usuários deixarão de usar a versão publicada.';
        modalBody.innerHTML = `
          <div class="confirm-box">
            Revogar publicação exige justificativa e mantém a versão anterior apenas para consulta auditável. Documentos já gerados não serão alterados.
          </div>
          <div class="field">
            <label>Justificativa de revogação</label>
            <textarea>Revogação demonstrativa para revisão de cláusulas e variáveis obrigatórias.</textarea>
          </div>
          <div class="kv"><span>Modelo</span><span>Contrato de prestação de serviços · v4.2</span></div>
          <div class="kv"><span>Permissão exigida</span><span>Sócio gestor ou administrador</span></div>
        `;
      }

      if(type === 'aprovar'){
        modalTitle.textContent = 'Aprovar publicação do modelo';
        modalSubtitle.textContent = 'Publicação depende de dry-run válido e registro de fonte.';
        modalBody.innerHTML = `
          <div class="confirm-box" style="border-color:rgba(242,201,76,.32);background:rgba(242,201,76,.09);color:#fff0bd">
            A aprovação publicará a versão v2.0 para o escopo “Processos · revisão técnica”. O log indicará que a decisão foi humana.
          </div>
          <div class="kv"><span>Modelo</span><span>Notificação extrajudicial empresarial</span></div>
          <div class="kv"><span>Último dry-run</span><span>19/06/2026 11:18 · sem bloqueios</span></div>
          <div class="kv"><span>Fonte</span><span>Editor LegalOS · Documento Demo</span></div>
        `;
      }

      if(type === 'aprovacao'){
        modalTitle.textContent = 'Registro enviado para aprovação';
        modalSubtitle.textContent = 'A ação foi preparada, mas ainda não publicada.';
        modalBody.innerHTML = `
          <div class="state-panel active" style="margin:0">
            <div class="state-title"><span class="status-dot pending"></span>Aguardando aprovação</div>
            <p>O pedido foi registrado com fonte, vínculo, status e responsável. A publicação ficará bloqueada até validação humana.</p>
          </div>
        `;
      }

      if(type === 'permissao'){
        modalTitle.textContent = 'Solicitar permissão de acesso';
        modalSubtitle.textContent = 'O modelo é restrito e exige aprovação do responsável.';
        modalBody.innerHTML = `
          <div class="confirm-box" style="border-color:rgba(78,165,255,.32);background:rgba(78,165,255,.09);color:#d8ecff">
            A solicitação será enviada ao responsável técnico demonstrativo, com justificativa e vínculo operacional.
          </div>
          <div class="field">
            <label>Justificativa</label>
            <textarea>Necessidade de consulta para elaboração de documento societário demonstrativo vinculado ao Contrato Demo.</textarea>
          </div>
          <div class="kv"><span>Modelo</span><span>Acordo de confidencialidade - NDA</span></div>
          <div class="kv"><span>Sigilo</span><span>Restrito · sócios apenas</span></div>
        `;
      }
    }

    function closeModal(){
      modal.classList.remove('active');
    }

    function setState(state){
      ['loadingState','emptyState','noResultState','errorState'].forEach(id => $('#' + id).classList.remove('active'));
      $('#tableState').classList.remove('hidden');

      if(state === 'loading'){
        $('#tableState').classList.add('hidden');
        $('#loadingState').classList.add('active');
      }
      if(state === 'empty'){
        $('#tableState').classList.add('hidden');
        $('#emptyState').classList.add('active');
      }
      if(state === 'noresult'){
        $('#tableState').classList.add('hidden');
        $('#noResultState').classList.add('active');
      }
      if(state === 'error'){
        $('#errorState').classList.add('active');
      }
    }

    function filterTable(){
      const text = $('#tableSearch').value.toLowerCase().trim();
      const status = $('#filterStatus').value;
      const sigilo = $('#filterSigilo').value;
      let visible = 0;

      $$('#modelsBody tr').forEach(row => {
        const matchText = !text || row.dataset.name.includes(text) || row.innerText.toLowerCase().includes(text);
        const matchStatus = status === 'todos' || row.dataset.status === status;
        const matchSigilo = sigilo === 'todos' || row.dataset.sigilo === sigilo;
        const show = matchText && matchStatus && matchSigilo;
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });

      if(visible === 0){
        $('#tableState').classList.add('hidden');
        $('#noResultState').classList.add('active');
      } else {
        $('#noResultState').classList.remove('active');
        $('#tableState').classList.remove('hidden');
      }
    }

    $('#btnMenu').addEventListener('click', () => sidebar.classList.toggle('open'));
    $('#btnAdicionar').addEventListener('click', () => openDrawer('novo'));
    $('#btnNovoTop').addEventListener('click', () => openDrawer('novo'));
    $('#btnImportar').addEventListener('click', () => openDrawer('importar'));
    $('#btnExportar').addEventListener('click', () => openDrawer('logs'));
    $('#btnSimular').addEventListener('click', () => openDrawer('simular'));
    $('#btnAcaoLote').addEventListener('click', () => openDrawer('lote'));
    $('#btnVerLogs').addEventListener('click', () => openDrawer('logs'));
    $('#btnSalvar').addEventListener('click', () => openModal('salvar'));
    $('#btnRevogar').addEventListener('click', () => openModal('revogar'));
    $('#btnTestarIntegracao').addEventListener('click', () => setState('error'));
    $('#btnRetryIndex').addEventListener('click', () => {
      setState('loading');
      setTimeout(() => {
        $('#loadingState').classList.remove('active');
        $('#tableState').classList.remove('hidden');
        $('#errorState').classList.remove('active');
        $('#dryResult').innerHTML = `
          <div class="result-row"><span>Status</span><strong style="color:var(--green)">integração ok</strong></div>
          <div class="result-row"><span>OCR</span><strong>5 modelos reindexados</strong></div>
          <div class="result-row"><span>Permissão</span><strong>sem bloqueios</strong></div>
          <div class="result-row"><span>Custo previsto</span><strong>R$ 32</strong></div>
        `;
      }, 900);
    });

    $('#btnRunDry').addEventListener('click', () => {
      $('#dryResult').innerHTML = `
        <div class="result-row"><span>Status</span><strong style="color:var(--yellow)">dry-run com alertas</strong></div>
        <div class="result-row"><span>Variáveis</span><strong>14/16 válidas</strong></div>
        <div class="result-row"><span>Permissão</span><strong>permitida para coordenação</strong></div>
        <div class="result-row"><span>Custo previsto</span><strong>R$ 18</strong></div>
      `;
      saveStatus.textContent = 'Dry-run executado';
      saveStatus.className = 'badge blue';
    });

    $('#closeDrawer').addEventListener('click', closeDrawer);
    $('#drawerCancel').addEventListener('click', closeDrawer);
    $('#closeModal').addEventListener('click', closeModal);
    $('#modalCancel').addEventListener('click', closeModal);
    $('#modalConfirm').addEventListener('click', () => {
      saveStatus.textContent = 'Aguardando aprovação';
      saveStatus.className = 'badge yellow';
      closeModal();
    });

    $('#tableSearch').addEventListener('input', filterTable);
    $('#filterStatus').addEventListener('change', filterTable);
    $('#filterSigilo').addEventListener('change', filterTable);

    $$('.tab[data-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.tab[data-tab]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const value = tab.dataset.tab;
        $('#filterStatus').value = 'todos';
        $('#filterSigilo').value = 'todos';
        $('#tableSearch').value = '';

        if(value === 'todos'){
          setState('table');
          filterTable();
        }
        if(value === 'aprovacao'){
          $('#filterStatus').value = 'aprovacao';
          filterTable();
        }
        if(value === 'pendente'){
          $('#filterStatus').value = 'pendente';
          filterTable();
        }
        if(value === 'sempermissao'){
          $('#filterStatus').value = 'bloqueado';
          filterTable();
        }
        if(value === 'estados'){
          setState('loading');
          setTimeout(() => setState('empty'), 850);
        }
      });
    });

    $$('.detail-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.detail-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        $('#detailResumo').classList.add('hidden');
        $('#detailVariaveis').classList.add('hidden');
        $('#detailAuditoria').classList.add('hidden');
        if(tab.dataset.detail === 'resumo') $('#detailResumo').classList.remove('hidden');
        if(tab.dataset.detail === 'variaveis') $('#detailVariaveis').classList.remove('hidden');
        if(tab.dataset.detail === 'auditoria') $('#detailAuditoria').classList.remove('hidden');
      });
    });

    $$('#modelsBody tr').forEach(row => {
      row.addEventListener('click', (e) => {
        if(e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') return;
        $$('#modelsBody tr').forEach(r => r.classList.remove('selected'));
        row.classList.add('selected');
      });
    });

    $$('#modelsBody button[data-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = e.currentTarget.dataset.action;
        if(action === 'preview' || action === 'editar') openDrawer('novo');
        if(action === 'logs') openDrawer('logs');
        if(action === 'testar' || action === 'simular') openDrawer('simular');
        if(action === 'aprovar') openModal('aprovar');
        if(action === 'permissao') openModal('permissao');
      });
    });

    $('#checkAll').addEventListener('change', (e) => {
      $$('#modelsBody input[type="checkbox"]').forEach(ch => ch.checked = e.target.checked);
    });

    $('#btnTimer').addEventListener('click', () => {
      openDrawer('logs');
      drawerTitle.textContent = 'Timer global e vínculo operacional';
      drawerSubtitle.textContent = 'Registro demonstrativo de tempo vinculado à administração de modelos.';
    });
    $('#btnNotify').addEventListener('click', () => openModal('aprovacao'));
    $('#btnFila').addEventListener('click', () => openDrawer('lote'));

    $('#mobileSim').addEventListener('click', () => openDrawer('simular'));
    $('#mobileNew').addEventListener('click', () => openDrawer('novo'));
    $('#mobileLogs').addEventListener('click', () => openDrawer('logs'));
    $('#mobileAI').addEventListener('click', () => {
      openDrawer('logs');
      drawerTitle.textContent = 'IA contextual auditável';
      drawerSubtitle.textContent = 'Sugestões e classificações geradas sem alteração automática.';
      drawerBody.innerHTML = `
        <div class="ai-panel">
          <h4>Recomendações da IA</h4>
          <p>A IA encontrou padrões de risco em modelos com variáveis críticas e escopo amplo.</p>
          <ul>
            <li>Exigir fallback para foro, valor e prazo.</li>
            <li>Bloquear publicação se OCR estiver pendente.</li>
            <li>Registrar justificativa quando modelo restrito for usado no portal externo.</li>
          </ul>
        </div>
        <div class="detail-section" style="padding:15px 0;border-bottom:0">
          <h4>Auditoria da IA</h4>
          <div class="kv"><span>Fonte</span><span>Metadados dos modelos demonstrativos</span></div>
          <div class="kv"><span>Status</span><span>Sugestão pendente de revisão humana</span></div>
          <div class="kv"><span>Permissão</span><span>Não altera documento automaticamente</span></div>
        </div>
      `;
    });

    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape'){
        closeDrawer();
        closeModal();
        sidebar.classList.remove('open');
      }
    });

    drawer.addEventListener('click', (e) => {
      if(e.target === drawer) closeDrawer();
    });

    modal.addEventListener('click', (e) => {
      if(e.target === modal) closeModal();
    });
  </script>
</body>
</html>
```
