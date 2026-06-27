URL: https://chatgpt.com/c/6a3978cc-dbe4-83e9-8959-3de893aa43b3
TITLE: Administracao Calendarios
NUMBER: 153
SLUG: administracao-calendarios

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS | Administração | Calendários</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1627;
      --panel:#101c2e;
      --panel-2:#132238;
      --panel-3:#172a45;
      --line:rgba(218,232,255,.12);
      --line-2:rgba(218,232,255,.2);
      --text:#edf4ff;
      --muted:#8fa3bd;
      --soft:#b9c7d8;
      --gold:#c7a85b;
      --gold-2:#f1d48a;
      --blue:#4c9dff;
      --blue-2:#81bdff;
      --green:#42d392;
      --yellow:#f4c84a;
      --red:#ff6b72;
      --purple:#a78bfa;
      --shadow:0 20px 60px rgba(0,0,0,.35);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:282px;
      --topbar:76px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html,body{margin:0;min-height:100%;background:var(--bg);color:var(--text);font-family:var(--font)}
    body{
      background:
        radial-gradient(circle at 18% -10%, rgba(76,157,255,.17), transparent 34%),
        radial-gradient(circle at 84% 8%, rgba(199,168,91,.12), transparent 28%),
        linear-gradient(135deg,#060d18 0%,#091626 44%,#08111f 100%);
      overflow-x:hidden;
    }

    button,input,select,textarea{font-family:inherit}
    button{cursor:pointer}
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
      background:linear-gradient(180deg,rgba(10,22,38,.98),rgba(6,13,23,.98));
      border-right:1px solid var(--line);
      padding:18px 14px;
      z-index:20;
      overflow-y:auto;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:8px 10px 18px;
      border-bottom:1px solid var(--line);
      margin-bottom:16px;
    }

    .brand-mark{
      width:38px;height:38px;border-radius:14px;
      background:linear-gradient(135deg,var(--gold),#6f5a24 52%,#153a63);
      box-shadow:0 0 0 1px rgba(255,255,255,.08),0 12px 28px rgba(0,0,0,.32);
      display:grid;place-items:center;
      font-weight:900;color:#07111f;
    }

    .brand strong{display:block;font-size:15px;letter-spacing:.3px}
    .brand span{display:block;color:var(--muted);font-size:12px;margin-top:2px}

    .nav-section{margin:15px 0 8px;color:#6f8299;font-size:11px;text-transform:uppercase;letter-spacing:.12em;padding:0 10px}
    .nav-item{
      display:flex;align-items:center;gap:11px;
      padding:10px 11px;
      border-radius:13px;
      color:#b5c5d8;
      font-size:13px;
      margin:2px 0;
      border:1px solid transparent;
    }
    .nav-item:hover{background:rgba(255,255,255,.04);border-color:var(--line)}
    .nav-item.active{
      background:linear-gradient(135deg,rgba(199,168,91,.18),rgba(76,157,255,.09));
      color:#fff;
      border-color:rgba(199,168,91,.34);
      box-shadow:inset 3px 0 0 var(--gold);
    }
    .nav-ico{
      width:22px;height:22px;border-radius:8px;
      display:grid;place-items:center;
      background:rgba(255,255,255,.05);
      color:var(--blue-2);
      font-size:12px;
      flex:0 0 auto;
    }
    .nav-item.active .nav-ico{color:var(--gold-2);background:rgba(199,168,91,.14)}

    .main{
      grid-column:2;
      min-width:0;
      padding-top:var(--topbar);
    }

    .topbar{
      position:fixed;
      top:0;right:0;left:var(--sidebar);
      height:var(--topbar);
      z-index:18;
      background:rgba(7,17,31,.82);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      gap:12px;
      padding:14px 22px;
    }

    .mobile-menu{display:none}
    .global-search{
      flex:1;
      min-width:180px;
      height:44px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      border-radius:14px;
      display:flex;
      align-items:center;
      gap:10px;
      padding:0 14px;
      color:var(--muted);
    }
    .global-search input{
      background:transparent;border:0;outline:0;color:var(--text);
      width:100%;font-size:13px;
    }
    .top-actions{display:flex;align-items:center;gap:8px}
    .chip,.icon-btn,.primary-btn,.secondary-btn,.danger-btn{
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
      font-size:12px;
      white-space:nowrap;
    }
    .icon-btn{width:40px;padding:0}
    .primary-btn{
      background:linear-gradient(135deg,rgba(199,168,91,.96),rgba(145,113,41,.96));
      color:#08111f;
      border-color:rgba(241,212,138,.5);
      font-weight:800;
    }
    .secondary-btn:hover,.icon-btn:hover,.chip:hover{border-color:rgba(76,157,255,.45);background:rgba(76,157,255,.08)}
    .danger-btn{border-color:rgba(255,107,114,.34);color:#ffd2d5;background:rgba(255,107,114,.08)}
    .user-pill{
      display:flex;align-items:center;gap:9px;
      padding:6px 9px 6px 6px;
      border:1px solid var(--line);
      border-radius:999px;
      background:rgba(255,255,255,.045);
    }
    .avatar{
      width:30px;height:30px;border-radius:50%;
      background:linear-gradient(135deg,#253c5c,#c7a85b);
      display:grid;place-items:center;
      color:#fff;font-weight:800;font-size:12px;
    }
    .user-pill span{font-size:12px;color:#dbe7f8}

    .content{
      padding:24px;
      max-width:1720px;
      margin:0 auto;
    }

    .breadcrumb{
      color:var(--muted);
      font-size:12px;
      display:flex;
      gap:8px;
      align-items:center;
      margin-bottom:16px;
      flex-wrap:wrap;
    }
    .breadcrumb b{color:var(--soft);font-weight:600}

    .page-head{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }

    .title-wrap h1{
      margin:0;
      font-size:30px;
      letter-spacing:-.03em;
      line-height:1.08;
    }
    .title-wrap p{
      margin:8px 0 0;
      color:var(--muted);
      font-size:14px;
      line-height:1.5;
      max-width:900px;
    }
    .badge-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
    .badge{
      display:inline-flex;align-items:center;gap:7px;
      padding:6px 9px;
      border-radius:999px;
      font-size:11px;
      color:#dceaff;
      background:rgba(255,255,255,.045);
      border:1px solid var(--line);
    }
    .dot{width:7px;height:7px;border-radius:50%;background:var(--muted)}
    .dot.green{background:var(--green)}
    .dot.yellow{background:var(--yellow)}
    .dot.red{background:var(--red)}
    .dot.purple{background:var(--purple)}
    .dot.blue{background:var(--blue)}
    .head-actions{display:flex;gap:9px;flex-wrap:wrap;justify-content:flex-end}

    .admin-layout{
      display:grid;
      grid-template-columns:254px minmax(0,1fr) 360px;
      gap:18px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg,rgba(19,34,56,.92),rgba(12,23,39,.92));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:0 12px 42px rgba(0,0,0,.2);
      overflow:hidden;
    }
    .panel.pad{padding:16px}
    .panel-head{
      padding:15px 16px;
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
    .panel-head small{color:var(--muted);font-size:11px}
    .panel-body{padding:16px}

    .admin-nav{
      position:sticky;
      top:calc(var(--topbar) + 18px);
    }
    .admin-nav button{
      width:100%;
      border:1px solid transparent;
      background:transparent;
      color:var(--soft);
      border-radius:12px;
      padding:10px 10px;
      text-align:left;
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:8px;
      margin-bottom:5px;
      font-size:12px;
    }
    .admin-nav button.active{
      background:rgba(76,157,255,.09);
      border-color:rgba(76,157,255,.26);
      color:#fff;
    }
    .admin-nav button strong{font-weight:650}
    .count{
      color:var(--muted);
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:999px;
      padding:2px 7px;
      font-size:10px;
    }

    .status-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:18px;
    }
    .status-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:14px;
      min-height:104px;
    }
    .status-card .label{font-size:11px;color:var(--muted);display:flex;justify-content:space-between;gap:8px}
    .status-card .value{font-size:24px;font-weight:800;margin-top:10px;letter-spacing:-.03em}
    .status-card .note{font-size:11px;color:var(--soft);margin-top:8px;line-height:1.35}
    .status-card.warn{border-color:rgba(244,200,74,.25);background:rgba(244,200,74,.055)}
    .status-card.ok{border-color:rgba(66,211,146,.22);background:rgba(66,211,146,.045)}
    .status-card.risk{border-color:rgba(255,107,114,.22);background:rgba(255,107,114,.045)}

    .tabs{
      display:flex;
      gap:6px;
      flex-wrap:wrap;
      margin-bottom:14px;
    }
    .tab{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:var(--soft);
      padding:8px 10px;
      border-radius:999px;
      font-size:12px;
    }
    .tab.active{
      background:rgba(199,168,91,.14);
      border-color:rgba(199,168,91,.36);
      color:#fff;
    }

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
    .field{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:var(--text);
      border-radius:12px;
      min-height:38px;
      padding:0 11px;
      outline:0;
      font-size:12px;
    }
    select.field option{background:#0b1627;color:#fff}
    .mini-search{
      min-width:250px;
    }

    .table-wrap{
      border:1px solid var(--line);
      border-radius:16px;
      overflow:auto;
      background:rgba(0,0,0,.1);
    }
    table{
      width:100%;
      border-collapse:collapse;
      min-width:980px;
    }
    th,td{
      padding:12px 12px;
      text-align:left;
      border-bottom:1px solid var(--line);
      font-size:12px;
      vertical-align:top;
    }
    th{
      color:#8fa3bd;
      font-weight:650;
      background:rgba(255,255,255,.035);
      position:sticky;
      top:0;
      z-index:2;
    }
    td{color:#dce8f8}
    tr:hover td{background:rgba(76,157,255,.045)}
    tr.selected td{background:rgba(199,168,91,.08)}
    .row-title{font-weight:750;color:#fff}
    .row-sub{color:var(--muted);font-size:11px;margin-top:3px}
    .status-badge{
      display:inline-flex;align-items:center;gap:6px;
      border:1px solid var(--line);
      border-radius:999px;
      padding:5px 8px;
      font-size:11px;
      white-space:nowrap;
    }
    .status-badge.ok{border-color:rgba(66,211,146,.32);background:rgba(66,211,146,.08);color:#bdf7dc}
    .status-badge.warn{border-color:rgba(244,200,74,.32);background:rgba(244,200,74,.08);color:#ffe9a3}
    .status-badge.risk{border-color:rgba(255,107,114,.32);background:rgba(255,107,114,.08);color:#ffd0d3}
    .status-badge.pending{border-color:rgba(167,139,250,.34);background:rgba(167,139,250,.08);color:#ded4ff}
    .status-badge.blue{border-color:rgba(76,157,255,.35);background:rgba(76,157,255,.08);color:#cde6ff}

    .inline-actions{display:flex;gap:6px;flex-wrap:wrap}
    .small-btn{
      min-height:30px;
      padding:0 8px;
      border-radius:10px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#dfeafa;
      font-size:11px;
    }
    .small-btn:hover{border-color:rgba(199,168,91,.42)}
    .small-btn.danger{color:#ffd0d3;border-color:rgba(255,107,114,.28);background:rgba(255,107,114,.055)}

    .preview{
      position:sticky;
      top:calc(var(--topbar) + 18px);
    }
    .preview-hero{
      padding:16px;
      border-bottom:1px solid var(--line);
      background:
        radial-gradient(circle at 90% 0%,rgba(199,168,91,.16),transparent 34%),
        rgba(255,255,255,.02);
    }
    .preview-hero .eyebrow{font-size:11px;color:var(--gold-2);letter-spacing:.08em;text-transform:uppercase}
    .preview-hero h3{margin:8px 0 5px;font-size:18px;letter-spacing:-.02em}
    .preview-hero p{margin:0;color:var(--muted);font-size:12px;line-height:1.45}
    .kv{
      display:grid;
      grid-template-columns:1fr;
      gap:9px;
      padding:14px 16px;
      border-bottom:1px solid var(--line);
    }
    .kv-row{
      display:flex;
      justify-content:space-between;
      gap:12px;
      font-size:12px;
    }
    .kv-row span:first-child{color:var(--muted)}
    .kv-row span:last-child{text-align:right;color:#e8f2ff}
    .secret{
      font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;
      letter-spacing:.04em;
      color:#dce8f8;
    }

    .timeline{
      padding:14px 16px;
      display:grid;
      gap:10px;
    }
    .log-item{
      display:grid;
      grid-template-columns:10px 1fr;
      gap:10px;
    }
    .log-pin{
      width:8px;height:8px;border-radius:50%;
      background:var(--blue);
      margin-top:5px;
      box-shadow:0 0 0 4px rgba(76,157,255,.11);
    }
    .log-copy{font-size:12px;line-height:1.35;color:#d8e5f5}
    .log-copy small{display:block;color:var(--muted);margin-top:2px}

    .config-grid{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
    }
    label.form-label{
      display:grid;
      gap:7px;
      color:var(--muted);
      font-size:11px;
    }
    .input,.textarea,.select{
      width:100%;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:var(--text);
      border-radius:12px;
      min-height:40px;
      padding:10px 11px;
      outline:0;
      font-size:12px;
    }
    .textarea{min-height:84px;resize:vertical}
    .select option{background:#0b1627;color:#fff}
    .form-actions{
      display:flex;
      justify-content:flex-end;
      gap:8px;
      margin-top:14px;
      flex-wrap:wrap;
    }

    .simulation-box{
      border:1px dashed rgba(76,157,255,.34);
      background:rgba(76,157,255,.055);
      border-radius:16px;
      padding:14px;
      display:none;
      margin-top:14px;
    }
    .simulation-box.active{display:block}
    .simulation-box h4{margin:0 0 9px;font-size:13px}
    .check-line{
      display:flex;
      align-items:flex-start;
      gap:9px;
      padding:8px 0;
      border-top:1px solid rgba(255,255,255,.08);
      font-size:12px;
      color:#dce8f8;
    }
    .check-line:first-of-type{border-top:0}
    .check-icon{
      width:19px;height:19px;border-radius:50%;
      display:grid;place-items:center;
      flex:0 0 auto;
      font-size:11px;
      background:rgba(66,211,146,.12);
      color:var(--green);
      border:1px solid rgba(66,211,146,.25);
    }
    .check-icon.warn{background:rgba(244,200,74,.12);color:var(--yellow);border-color:rgba(244,200,74,.25)}
    .check-icon.risk{background:rgba(255,107,114,.12);color:var(--red);border-color:rgba(255,107,114,.25)}

    .state-strip{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:10px;
      margin-top:14px;
    }
    .state-card{
      border:1px solid var(--line);
      border-radius:14px;
      padding:11px;
      background:rgba(255,255,255,.03);
      min-height:86px;
    }
    .state-card strong{display:block;font-size:12px}
    .state-card span{display:block;color:var(--muted);font-size:11px;margin-top:6px;line-height:1.35}

    .empty-state,.error-state,.permission-state,.no-result-state,.pending-state{
      display:none;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:22px;
      text-align:center;
      margin-top:12px;
    }
    .empty-state.active,.error-state.active,.permission-state.active,.no-result-state.active,.pending-state.active{display:block}
    .state-title{font-weight:800;margin-bottom:6px}
    .state-text{color:var(--muted);font-size:12px;line-height:1.45;max-width:560px;margin:0 auto 14px}

    .skeleton-area{
      display:none;
      border:1px solid var(--line);
      border-radius:16px;
      overflow:hidden;
      margin-top:12px;
      padding:12px;
    }
    .skeleton-area.active{display:block}
    .sk{
      height:14px;
      border-radius:999px;
      background:linear-gradient(90deg,rgba(255,255,255,.05),rgba(255,255,255,.13),rgba(255,255,255,.05));
      background-size:220% 100%;
      animation:loading 1.1s infinite linear;
      margin:12px;
    }
    .sk.w70{width:70%}.sk.w40{width:40%}.sk.w90{width:90%}.sk.w55{width:55%}
    @keyframes loading{0%{background-position:100% 0}100%{background-position:-100% 0}}

    .drawer,.modal-backdrop{
      position:fixed;
      inset:0;
      z-index:50;
      display:none;
    }
    .drawer.active,.modal-backdrop.active{display:block}
    .drawer{background:rgba(0,0,0,.38)}
    .drawer-panel{
      position:absolute;
      right:0;top:0;bottom:0;
      width:min(560px,100%);
      background:linear-gradient(180deg,#0d1a2d,#091321);
      border-left:1px solid var(--line-2);
      box-shadow:var(--shadow);
      padding:18px;
      overflow:auto;
    }
    .drawer-head,.modal-head{
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:12px;
      margin-bottom:16px;
    }
    .drawer-head h3,.modal-head h3{margin:0;font-size:18px}
    .drawer-head p,.modal-head p{margin:6px 0 0;color:var(--muted);font-size:12px;line-height:1.45}
    .close-btn{
      width:36px;height:36px;border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:#fff;
    }
    .wizard-steps{
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:8px;
      margin-bottom:14px;
    }
    .wizard-step{
      border:1px solid var(--line);
      border-radius:12px;
      padding:10px;
      color:var(--muted);
      font-size:11px;
      background:rgba(255,255,255,.03);
    }
    .wizard-step.active{
      color:#fff;
      border-color:rgba(199,168,91,.35);
      background:rgba(199,168,91,.08);
    }

    .modal-backdrop{
      background:rgba(0,0,0,.5);
      backdrop-filter:blur(6px);
      place-items:center;
      padding:18px;
    }
    .modal-backdrop.active{display:grid}
    .modal{
      width:min(560px,100%);
      background:linear-gradient(180deg,#111f34,#0b1626);
      border:1px solid var(--line-2);
      border-radius:22px;
      box-shadow:var(--shadow);
      padding:18px;
    }
    .critical-box{
      border:1px solid rgba(255,107,114,.28);
      background:rgba(255,107,114,.07);
      border-radius:16px;
      padding:13px;
      color:#ffd7da;
      font-size:12px;
      line-height:1.45;
      margin:12px 0;
    }

    .ia-box{
      border:1px solid rgba(167,139,250,.26);
      background:linear-gradient(135deg,rgba(167,139,250,.08),rgba(76,157,255,.05));
      border-radius:16px;
      padding:14px;
      margin-top:14px;
    }
    .ia-box strong{font-size:13px}
    .ia-box p{margin:7px 0 0;color:#d8e5f5;font-size:12px;line-height:1.45}
    .ia-box small{display:block;color:var(--muted);margin-top:8px;font-size:11px}

    .bottom-sheet{
      display:none;
      position:fixed;
      left:0;right:0;bottom:0;
      z-index:60;
      background:#0b1627;
      border-top:1px solid var(--line-2);
      border-radius:22px 22px 0 0;
      box-shadow:var(--shadow);
      padding:16px;
    }

    .hidden{display:none!important}

    @media (max-width:1280px){
      .admin-layout{grid-template-columns:220px minmax(0,1fr)}
      .preview{grid-column:1 / -1;position:relative;top:auto}
      .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    }

    @media (max-width:920px){
      :root{--sidebar:0px;--topbar:68px}
      .app{display:block}
      .sidebar{
        transform:translateX(-105%);
        transition:.22s ease;
        width:286px;
      }
      .sidebar.active{transform:translateX(0)}
      .mobile-menu{display:inline-flex}
      .topbar{left:0;padding:12px}
      .chip.hide-sm,.icon-btn.hide-sm,.user-pill span{display:none}
      .global-search{min-width:0;height:42px}
      .content{padding:18px 12px 92px}
      .page-head{grid-template-columns:1fr}
      .head-actions{justify-content:flex-start}
      .admin-layout{grid-template-columns:1fr}
      .admin-nav{position:relative;top:auto}
      .admin-nav .panel-body{
        display:flex;
        overflow:auto;
        gap:8px;
        padding-bottom:12px;
      }
      .admin-nav button{
        min-width:max-content;
        width:auto;
        margin:0;
      }
      .status-grid,.config-grid,.state-strip{grid-template-columns:1fr}
      .toolbar{align-items:stretch}
      .filters,.toolbar-actions{width:100%}
      .mini-search{min-width:0;width:100%}
      .field{width:100%}
      .table-wrap{border-radius:14px}
      table{min-width:830px}
      .preview{display:none}
      .bottom-sheet.active{display:block}
      .top-actions{gap:6px}
      .title-wrap h1{font-size:26px}
    }

    @media (max-width:480px){
      .head-actions .secondary-btn,.head-actions .danger-btn{width:100%}
      .primary-btn{width:100%}
      .panel-head{align-items:flex-start;flex-direction:column}
      .wizard-steps{grid-template-columns:1fr}
      .drawer-panel{padding:16px}
      .top-actions .chip:not(.timer-chip){display:none}
      .global-search input::placeholder{color:transparent}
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
          <span>Central jurídica operacional</span>
        </div>
      </div>

      <div class="nav-section">Comando</div>
      <a class="nav-item" href="#"><span class="nav-ico">⌁</span>Central de Comando</a>
      <a class="nav-item" href="#"><span class="nav-ico">◷</span>Agenda do dia</a>
      <a class="nav-item" href="#"><span class="nav-ico">●</span>Avisos</a>

      <div class="nav-section">Operação</div>
      <a class="nav-item" href="#"><span class="nav-ico">P</span>Pessoas</a>
      <a class="nav-item" href="#"><span class="nav-ico">PR</span>Processos</a>
      <a class="nav-item" href="#"><span class="nav-ico">D</span>Documentos</a>
      <a class="nav-item" href="#"><span class="nav-ico">C</span>Contratos</a>
      <a class="nav-item" href="#"><span class="nav-ico">CRM</span>CRM</a>
      <a class="nav-item" href="#"><span class="nav-ico">R$</span>Financeiro</a>
      <a class="nav-item" href="#"><span class="nav-ico">@</span>Comunicações</a>

      <div class="nav-section">Controle</div>
      <a class="nav-item" href="#"><span class="nav-ico">A</span>Automações</a>
      <a class="nav-item" href="#"><span class="nav-ico">BI</span>Relatórios</a>
      <a class="nav-item active" href="#"><span class="nav-ico">⚙</span>Administração</a>
      <a class="nav-item" href="#"><span class="nav-ico">PC</span>Portal do Cliente</a>
      <a class="nav-item" href="#"><span class="nav-ico">IA</span>IA Jurídica Assistiva</a>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="icon-btn mobile-menu" onclick="toggleSidebar()" aria-label="Abrir menu">☰</button>
        <div class="global-search">
          <span>⌕</span>
          <input id="globalSearch" placeholder="Buscar pessoa, processo, contrato, configuração ou log">
        </div>
        <div class="top-actions">
          <button class="primary-btn" onclick="openDrawer('newCalendar')">+ Novo</button>
          <span class="chip timer-chip">⏱ 01:42:16</span>
          <button class="icon-btn hide-sm" onclick="openDrawer('notifications')" aria-label="Notificações">🔔</button>
          <button class="chip hide-sm" onclick="showState('pending')"><span class="dot yellow"></span> 7 automações</button>
          <button class="chip hide-sm" onclick="openDrawer('integrationStatus')"><span class="dot green"></span> Integrações</button>
          <button class="chip hide-sm" onclick="openDrawer('ai')">IA contextual</button>
          <div class="user-pill">
            <div class="avatar">MD</div>
            <span>Maria Demo</span>
          </div>
        </div>
      </header>

      <section class="content">
        <nav class="breadcrumb">
          <span>LegalOS</span><span>/</span><span>Administração</span><span>/</span><b>Calendários</b>
        </nav>

        <div class="page-head">
          <div class="title-wrap">
            <h1>Calendários</h1>
            <p>Governança de agendas internas, calendários externos, permissões de leitura/escrita, janelas de sincronização, auditoria de alterações e testes dry-run antes de qualquer ativação sensível.</p>
            <div class="badge-row">
              <span class="badge"><span class="dot green"></span> 9 calendários ativos</span>
              <span class="badge"><span class="dot yellow"></span> 2 pendentes de aprovação</span>
              <span class="badge"><span class="dot purple"></span> Dry-run disponível</span>
              <span class="badge"><span class="dot blue"></span> Auditoria ligada</span>
            </div>
          </div>
          <div class="head-actions">
            <button class="secondary-btn" onclick="openDrawer('logs')">Ver logs</button>
            <button class="secondary-btn" onclick="openDrawer('exportAudit')">Exportar auditoria</button>
            <button class="primary-btn" onclick="openDrawer('newCalendar')">Adicionar calendário</button>
          </div>
        </div>

        <div class="admin-layout">
          <aside class="panel admin-nav">
            <div class="panel-head">
              <h3>Navegação administrativa</h3>
              <small>Administração</small>
            </div>
            <div class="panel-body">
              <button onclick="selectAdminNav(this)"><strong>Escritório</strong><span class="count">1</span></button>
              <button onclick="selectAdminNav(this)"><strong>Usuários</strong><span class="count">18</span></button>
              <button onclick="selectAdminNav(this)"><strong>Perfis e permissões</strong><span class="count">7</span></button>
              <button onclick="selectAdminNav(this)" class="active"><strong>Calendários</strong><span class="count">11</span></button>
              <button onclick="selectAdminNav(this)"><strong>Integrações</strong><span class="count">6</span></button>
              <button onclick="selectAdminNav(this)"><strong>Segurança e 2FA</strong><span class="count">4</span></button>
              <button onclick="selectAdminNav(this)"><strong>Certificados</strong><span class="count">3</span></button>
              <button onclick="selectAdminNav(this)"><strong>Retenção e backup</strong><span class="count">9</span></button>
              <button onclick="selectAdminNav(this)"><strong>Custos e limites</strong><span class="count">5</span></button>
            </div>
          </aside>

          <section class="workspace">
            <div class="status-grid">
              <div class="status-card ok">
                <div class="label"><span>Sincronização</span><span class="dot green"></span></div>
                <div class="value">98,7%</div>
                <div class="note">Último teste completo às 14:22, sem perda de vínculo com processos.</div>
              </div>
              <div class="status-card warn">
                <div class="label"><span>Aprovações pendentes</span><span class="dot yellow"></span></div>
                <div class="value">2</div>
                <div class="note">Agenda de sócios e calendário de audiências externas aguardam validação humana.</div>
              </div>
              <div class="status-card">
                <div class="label"><span>Custo mensal estimado</span><span class="dot blue"></span></div>
                <div class="value">R$ 384</div>
                <div class="note">Limite operacional: 25.000 eventos/mês, com alerta em 80%.</div>
              </div>
              <div class="status-card risk">
                <div class="label"><span>Risco de permissão</span><span class="dot red"></span></div>
                <div class="value">1</div>
                <div class="note">Um calendário externo permite escrita ampla. Revisão recomendada.</div>
              </div>
            </div>

            <div class="panel">
              <div class="panel-head">
                <div>
                  <h2>Matriz de calendários e permissões</h2>
                  <small>Fonte, vínculo, escopo, segredo mascarado, último teste e auditoria por item</small>
                </div>
                <button class="secondary-btn" onclick="toggleBulkBar()">Ação em lote</button>
              </div>
              <div class="panel-body">
                <div class="tabs">
                  <button class="tab active" onclick="changeTab(this,'all')">Todos</button>
                  <button class="tab" onclick="changeTab(this,'active')">Ativos</button>
                  <button class="tab" onclick="changeTab(this,'pending')">Aguardando aprovação</button>
                  <button class="tab" onclick="changeTab(this,'risk')">Risco</button>
                  <button class="tab" onclick="changeTab(this,'logs')">Logs e auditoria</button>
                </div>

                <div class="toolbar">
                  <div class="filters">
                    <input class="field mini-search" id="tableFilter" placeholder="Filtrar por calendário, responsável ou escopo" oninput="filterTable()">
                    <select class="field" id="scopeFilter" onchange="filterTable()">
                      <option value="">Todos os escopos</option>
                      <option value="Processos">Processos</option>
                      <option value="Comercial">Comercial</option>
                      <option value="Administrativo">Administrativo</option>
                      <option value="Audiências">Audiências</option>
                    </select>
                    <select class="field" id="permissionFilter" onchange="filterTable()">
                      <option value="">Todas as permissões</option>
                      <option value="Leitura">Leitura</option>
                      <option value="Leitura e escrita">Leitura e escrita</option>
                      <option value="Restrita">Restrita</option>
                    </select>
                  </div>
                  <div class="toolbar-actions" id="bulkBar">
                    <button class="secondary-btn" onclick="openDrawer('dryRun')">Simular impacto</button>
                    <button class="danger-btn" onclick="openConfirm('revogar em lote os calendários selecionados')">Revogar selecionados</button>
                  </div>
                </div>

                <div class="table-wrap" id="tableWrap">
                  <table>
                    <thead>
                      <tr>
                        <th><input type="checkbox" aria-label="Selecionar todos" onclick="selectAllRows(this)"></th>
                        <th>Configuração</th>
                        <th>Responsável</th>
                        <th>Status</th>
                        <th>Escopo</th>
                        <th>Permissão</th>
                        <th>Último teste</th>
                        <th>Custo / limite</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody id="calendarRows">
                      <tr class="selected" data-name="Agenda Societário" data-scope="Processos" data-permission="Leitura e escrita" data-status="active" onclick="selectPreview('Agenda Societário', 'Google Workspace Demo', 'Maria Demo Oliveira', 'Leitura e escrita', 'Processos societários, reuniões de conselho e prazos estratégicos', 'Ativo', '22/06/2026 14:22', 'client_••••9F2A', 'R$ 48/mês', this)">
                        <td><input type="checkbox" checked onclick="event.stopPropagation()"></td>
                        <td><div class="row-title">Agenda Societário</div><div class="row-sub">Fonte: Google Workspace Demo · vínculo com processos e CRM</div></td>
                        <td>Maria Demo Oliveira<br><span class="row-sub">Sócia gestora</span></td>
                        <td><span class="status-badge ok"><span class="dot green"></span> Ativo</span></td>
                        <td>Processos</td>
                        <td>Leitura e escrita</td>
                        <td>22/06/2026 14:22<br><span class="row-sub">128 eventos validados</span></td>
                        <td>R$ 48/mês<br><span class="row-sub">3.200 eventos</span></td>
                        <td><div class="inline-actions"><button class="small-btn" onclick="event.stopPropagation();openDrawer('editCalendar')">Editar</button><button class="small-btn" onclick="event.stopPropagation();openDrawer('testIntegration')">Testar</button><button class="small-btn danger" onclick="event.stopPropagation();openConfirm('revogar Agenda Societário')">Revogar</button></div></td>
                      </tr>
                      <tr data-name="Audiências externas" data-scope="Audiências" data-permission="Leitura" data-status="pending" onclick="selectPreview('Audiências externas', 'ICS monitorado Demo', 'João Exemplo Santos', 'Leitura', 'Audiências, sustentações e reuniões com cliente', 'Aguardando aprovação', 'Pendente', 'ics_••••11B7', 'R$ 19/mês', this)">
                        <td><input type="checkbox" onclick="event.stopPropagation()"></td>
                        <td><div class="row-title">Audiências externas</div><div class="row-sub">Fonte: ICS monitorado Demo · integração pendente</div></td>
                        <td>João Exemplo Santos<br><span class="row-sub">Responsável técnico</span></td>
                        <td><span class="status-badge pending"><span class="dot purple"></span> Aguardando aprovação</span></td>
                        <td>Audiências</td>
                        <td>Leitura</td>
                        <td>Pendente<br><span class="row-sub">dry-run solicitado</span></td>
                        <td>R$ 19/mês<br><span class="row-sub">1.000 eventos</span></td>
                        <td><div class="inline-actions"><button class="small-btn" onclick="event.stopPropagation();openDrawer('approval')">Aprovar</button><button class="small-btn" onclick="event.stopPropagation();openDrawer('dryRun')">Simular</button><button class="small-btn danger" onclick="event.stopPropagation();openConfirm('desativar Audiências externas')">Desativar</button></div></td>
                      </tr>
                      <tr data-name="Comercial e propostas" data-scope="Comercial" data-permission="Leitura e escrita" data-status="risk" onclick="selectPreview('Comercial e propostas', 'Microsoft 365 Demo', 'Equipe Comercial Demo', 'Leitura e escrita ampla', 'Reuniões comerciais, follow-ups e propostas', 'Atenção', '21/06/2026 18:04', 'app_••••C892', 'R$ 76/mês', this)">
                        <td><input type="checkbox" onclick="event.stopPropagation()"></td>
                        <td><div class="row-title">Comercial e propostas</div><div class="row-sub">Fonte: Microsoft 365 Demo · escrita ampla detectada</div></td>
                        <td>Equipe Comercial Demo<br><span class="row-sub">Grupo operacional</span></td>
                        <td><span class="status-badge risk"><span class="dot red"></span> Revisar permissão</span></td>
                        <td>Comercial</td>
                        <td>Leitura e escrita</td>
                        <td>21/06/2026 18:04<br><span class="row-sub">2 alertas de escopo</span></td>
                        <td>R$ 76/mês<br><span class="row-sub">5.800 eventos</span></td>
                        <td><div class="inline-actions"><button class="small-btn" onclick="event.stopPropagation();openDrawer('editCalendar')">Editar</button><button class="small-btn" onclick="event.stopPropagation();openDrawer('dryRun')">Simular</button><button class="small-btn danger" onclick="event.stopPropagation();openConfirm('restringir escrita ampla')">Restringir</button></div></td>
                      </tr>
                      <tr data-name="Administrativo interno" data-scope="Administrativo" data-permission="Restrita" data-status="active" onclick="selectPreview('Administrativo interno', 'CalDAV Demo', 'Maria Demo Oliveira', 'Restrita', 'Férias, reuniões internas e rotinas administrativas', 'Ativo', '22/06/2026 09:18', 'caldav_••••778A', 'R$ 22/mês', this)">
                        <td><input type="checkbox" onclick="event.stopPropagation()"></td>
                        <td><div class="row-title">Administrativo interno</div><div class="row-sub">Fonte: CalDAV Demo · segredo rotacionado</div></td>
                        <td>Maria Demo Oliveira<br><span class="row-sub">Administração</span></td>
                        <td><span class="status-badge ok"><span class="dot green"></span> Ativo</span></td>
                        <td>Administrativo</td>
                        <td>Restrita</td>
                        <td>22/06/2026 09:18<br><span class="row-sub">sem divergência</span></td>
                        <td>R$ 22/mês<br><span class="row-sub">900 eventos</span></td>
                        <td><div class="inline-actions"><button class="small-btn" onclick="event.stopPropagation();openDrawer('editCalendar')">Editar</button><button class="small-btn" onclick="event.stopPropagation();openDrawer('testIntegration')">Testar</button><button class="small-btn danger" onclick="event.stopPropagation();openConfirm('desativar Administrativo interno')">Desativar</button></div></td>
                      </tr>
                      <tr data-name="Prazos estratégicos" data-scope="Processos" data-permission="Leitura" data-status="active" onclick="selectPreview('Prazos estratégicos', 'LegalOS interno', 'Núcleo Empresarial Demo', 'Leitura', 'Prazos manuais, publicações fictícias e compromissos estratégicos', 'Ativo', '22/06/2026 13:01', 'internal_••••0001', 'Sem custo externo', this)">
                        <td><input type="checkbox" onclick="event.stopPropagation()"></td>
                        <td><div class="row-title">Prazos estratégicos</div><div class="row-sub">Fonte: LegalOS interno · sem integração externa</div></td>
                        <td>Núcleo Empresarial Demo<br><span class="row-sub">Perfil compartilhado</span></td>
                        <td><span class="status-badge blue"><span class="dot blue"></span> Interno</span></td>
                        <td>Processos</td>
                        <td>Leitura</td>
                        <td>22/06/2026 13:01<br><span class="row-sub">Publicação fictícia de 19/06/2026</span></td>
                        <td>Sem custo<br><span class="row-sub">limite local</span></td>
                        <td><div class="inline-actions"><button class="small-btn" onclick="event.stopPropagation();openDrawer('editCalendar')">Editar</button><button class="small-btn" onclick="event.stopPropagation();openDrawer('logs')">Logs</button><button class="small-btn danger" onclick="event.stopPropagation();openConfirm('bloquear edição manual')">Bloquear</button></div></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div class="skeleton-area" id="loadingState">
                  <div class="sk w70"></div><div class="sk w90"></div><div class="sk w55"></div><div class="sk w90"></div><div class="sk w40"></div>
                </div>

                <div class="empty-state" id="emptyState">
                  <div class="state-title">Nenhum calendário configurado</div>
                  <p class="state-text">O módulo de Administração ainda não possui calendários vinculados. Adicione uma fonte, defina responsável, escopo, segredo e rode um dry-run antes de ativar.</p>
                  <button class="primary-btn" onclick="openDrawer('newCalendar')">Adicionar primeiro calendário</button>
                </div>

                <div class="no-result-state" id="noResultState">
                  <div class="state-title">Filtro sem resultado</div>
                  <p class="state-text">Nenhuma configuração bate com os filtros atuais. Ajuste o escopo ou limpe a busca para voltar à matriz completa.</p>
                  <button class="secondary-btn" onclick="clearFilters()">Limpar filtros</button>
                </div>

                <div class="error-state" id="errorState">
                  <div class="state-title">Erro recuperável na consulta</div>
                  <p class="state-text">A fonte externa respondeu com atraso no teste de leitura. Os dados locais seguem preservados e a auditoria registrou a tentativa.</p>
                  <button class="secondary-btn" onclick="recoverTable()">Tentar novamente</button>
                </div>

                <div class="pending-state" id="pendingState">
                  <div class="state-title">Integração pendente de aprovação</div>
                  <p class="state-text">A ativação exige validação humana porque cria vínculo externo, consome limite mensal e pode gravar eventos em agendas de terceiros.</p>
                  <button class="primary-btn" onclick="openDrawer('approval')">Abrir aprovação</button>
                </div>

                <div class="permission-state" id="permissionState">
                  <div class="state-title">Sem permissão para alterar calendários</div>
                  <p class="state-text">Seu perfil atual permite leitura e auditoria, mas não autoriza revogação, escrita externa ou rotação de segredo.</p>
                  <button class="secondary-btn" onclick="openDrawer('permissionRequest')">Solicitar permissão</button>
                </div>

                <div class="state-strip">
                  <div class="state-card"><strong>Carregando</strong><span>Skeleton operacional preserva densidade sem travar o fluxo.</span></div>
                  <div class="state-card"><strong>Dry-run</strong><span>Simula criação, atualização e conflito antes da ativação real.</span></div>
                  <div class="state-card"><strong>Aguardando aprovação</strong><span>Ações externas sensíveis exigem validação humana rastreada.</span></div>
                  <div class="state-card"><strong>Sem permissão</strong><span>Bloqueio por perfil, com pedido formal e trilha de auditoria.</span></div>
                </div>
              </div>
            </div>

            <div class="panel" style="margin-top:18px">
              <div class="panel-head">
                <div>
                  <h2>Formulário de configuração</h2>
                  <small>Salvar não aplica direto: primeiro abre revisão com fonte, vínculo, status e auditoria</small>
                </div>
                <button class="secondary-btn" onclick="openDrawer('dryRun')">Rodar dry-run</button>
              </div>
              <div class="panel-body">
                <div class="config-grid">
                  <label class="form-label">Nome da configuração
                    <input class="input" value="Agenda Societário">
                  </label>
                  <label class="form-label">Fonte
                    <select class="select">
                      <option>Google Workspace Demo</option>
                      <option>Microsoft 365 Demo</option>
                      <option>ICS monitorado Demo</option>
                      <option>CalDAV Demo</option>
                      <option>LegalOS interno</option>
                    </select>
                  </label>
                  <label class="form-label">Responsável
                    <input class="input" value="Maria Demo Oliveira">
                  </label>
                  <label class="form-label">E-mail técnico
                    <input class="input" value="maria.oliveira@demo.test">
                  </label>
                  <label class="form-label">Escopo
                    <select class="select">
                      <option>Processos societários e reuniões estratégicas</option>
                      <option>Audiências e compromissos externos</option>
                      <option>Comercial e propostas</option>
                      <option>Administrativo interno</option>
                    </select>
                  </label>
                  <label class="form-label">Permissão
                    <select class="select">
                      <option>Leitura e escrita</option>
                      <option>Somente leitura</option>
                      <option>Restrita por perfil</option>
                    </select>
                  </label>
                  <label class="form-label">Segredo / certificado mascarado
                    <input class="input secret" value="client_••••••••9F2A">
                  </label>
                  <label class="form-label">Limite mensal
                    <input class="input" value="3.200 eventos">
                  </label>
                  <label class="form-label" style="grid-column:1/-1">Política de conflito
                    <textarea class="textarea">Não sobrescrever evento criado por usuário. Criar proposta de alteração pendente quando houver conflito de horário, origem externa ou vínculo com processo marcado como sensível.</textarea>
                  </label>
                </div>
                <div class="form-actions">
                  <button class="secondary-btn" onclick="openDrawer('testIntegration')">Testar conexão</button>
                  <button class="secondary-btn" onclick="openDrawer('dryRun')">Simular alteração</button>
                  <button class="primary-btn" onclick="openDrawer('saveReview')">Salvar com revisão</button>
                </div>

                <div class="simulation-box active" id="inlineSimulation">
                  <h4>Último dry-run disponível</h4>
                  <div class="check-line"><span class="check-icon">✓</span><span>Fonte validada: Google Workspace Demo respondeu com leitura de 128 eventos fictícios.</span></div>
                  <div class="check-line"><span class="check-icon warn">!</span><span>3 eventos criariam conflito com reuniões internas de Grupo Horizonte S.A.</span></div>
                  <div class="check-line"><span class="check-icon">✓</span><span>Auditoria preservada: responsável, IP demonstrativo, perfil e motivo da alteração.</span></div>
                  <div class="check-line"><span class="check-icon risk">!</span><span>Escrita externa requer confirmação de sócio gestor antes da ativação.</span></div>
                </div>

                <div class="ia-box">
                  <strong>IA contextual auditável</strong>
                  <p>Recomendação: reduzir o calendário “Comercial e propostas” para escrita condicionada por perfil, pois o escopo atual permite alteração ampla em reuniões com Atlas Equipamentos Ltda. e Grupo Horizonte S.A.</p>
                  <small>Fonte da análise: logs de permissão, matriz de escopo e testes de 21/06/2026. Nenhuma ação será aplicada sem confirmação humana.</small>
                </div>
              </div>
            </div>
          </section>

          <aside class="panel preview" id="previewPanel">
            <div class="preview-hero">
              <div class="eyebrow">Preview lateral</div>
              <h3 id="previewTitle">Agenda Societário</h3>
              <p id="previewDesc">Google Workspace Demo · vínculo com processos e CRM</p>
            </div>
            <div class="kv">
              <div class="kv-row"><span>Responsável</span><span id="previewOwner">Maria Demo Oliveira</span></div>
              <div class="kv-row"><span>Status</span><span id="previewStatus">Ativo</span></div>
              <div class="kv-row"><span>Escopo</span><span id="previewScope">Processos societários, reuniões de conselho e prazos estratégicos</span></div>
              <div class="kv-row"><span>Permissão</span><span id="previewPermission">Leitura e escrita</span></div>
              <div class="kv-row"><span>Último teste</span><span id="previewTest">22/06/2026 14:22</span></div>
              <div class="kv-row"><span>Segredo</span><span class="secret" id="previewSecret">client_••••9F2A</span></div>
              <div class="kv-row"><span>Custo</span><span id="previewCost">R$ 48/mês</span></div>
            </div>
            <div class="panel-head">
              <h3>Abas do detalhe</h3>
              <small>Item selecionado</small>
            </div>
            <div class="panel-body">
              <div class="tabs">
                <button class="tab active" onclick="previewTab(this,'Permissões por perfil: Sócios podem escrever; associados apenas leitura; financeiro sem acesso.')">Permissões</button>
                <button class="tab" onclick="previewTab(this,'Vínculos: 14 processos societários, 3 contratos demo e 2 oportunidades comerciais conectadas.')">Vínculos</button>
                <button class="tab" onclick="previewTab(this,'Auditoria: último teste por Maria Demo Oliveira, IP 000.000.000.000, motivo: revisão mensal.')">Auditoria</button>
              </div>
              <p id="previewTabText" style="color:var(--soft);font-size:12px;line-height:1.45;margin:0">Permissões por perfil: Sócios podem escrever; associados apenas leitura; financeiro sem acesso.</p>
              <div class="form-actions" style="justify-content:flex-start">
                <button class="secondary-btn" onclick="openDrawer('editCalendar')">Editar</button>
                <button class="secondary-btn" onclick="openDrawer('testIntegration')">Testar</button>
                <button class="danger-btn" onclick="openConfirm('revogar o calendário selecionado')">Revogar</button>
              </div>
            </div>
            <div class="panel-head">
              <h3>Trilha recente</h3>
              <small>Auditável</small>
            </div>
            <div class="timeline">
              <div class="log-item"><span class="log-pin"></span><div class="log-copy">Teste de leitura concluído com 128 eventos.<small>22/06/2026 14:22 · Maria Demo Oliveira</small></div></div>
              <div class="log-item"><span class="log-pin"></span><div class="log-copy">Segredo mascarado validado sem exposição em tela.<small>21/06/2026 18:04 · Sistema</small></div></div>
              <div class="log-item"><span class="log-pin"></span><div class="log-copy">Política de conflito revisada para preservar vínculo processual.<small>19/06/2026 10:11 · João Exemplo Santos</small></div></div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <div class="drawer" id="drawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h3 id="drawerTitle">Painel</h3>
          <p id="drawerSubtitle">Detalhes operacionais da ação selecionada.</p>
        </div>
        <button class="close-btn" onclick="closeDrawer()">×</button>
      </div>
      <div id="drawerContent"></div>
    </div>
  </div>

  <div class="modal-backdrop" id="confirmModal">
    <div class="modal">
      <div class="modal-head">
        <div>
          <h3>Confirmar ação crítica</h3>
          <p>Esta alteração cria registro de auditoria e exige validação humana simulada.</p>
        </div>
        <button class="close-btn" onclick="closeConfirm()">×</button>
      </div>
      <div class="critical-box" id="confirmText">Você está prestes a executar uma ação sensível.</div>
      <label class="form-label">Justificativa administrativa
        <textarea class="textarea" id="confirmReason">Revisão periódica de permissões e redução de risco operacional.</textarea>
      </label>
      <label class="form-label" style="margin-top:12px">Digite CONFIRMAR para liberar
        <input class="input" id="confirmInput" placeholder="CONFIRMAR" oninput="validateConfirm()">
      </label>
      <div class="form-actions">
        <button class="secondary-btn" onclick="closeConfirm()">Cancelar</button>
        <button class="danger-btn" id="confirmButton" disabled onclick="completeCriticalAction()">Confirmar e registrar auditoria</button>
      </div>
      <div class="simulation-box" id="confirmResult">
        <h4>Ação registrada</h4>
        <div class="check-line"><span class="check-icon">✓</span><span>Auditoria criada com responsável, motivo, status anterior, status novo e vínculo da configuração.</span></div>
      </div>
    </div>
  </div>

  <div class="bottom-sheet" id="mobileSheet">
    <div class="drawer-head">
      <div>
        <h3 id="mobileTitle">Agenda Societário</h3>
        <p id="mobileDesc">Resumo do calendário selecionado.</p>
      </div>
      <button class="close-btn" onclick="closeMobileSheet()">×</button>
    </div>
    <div class="kv">
      <div class="kv-row"><span>Status</span><span id="mobileStatus">Ativo</span></div>
      <div class="kv-row"><span>Permissão</span><span id="mobilePermission">Leitura e escrita</span></div>
      <div class="kv-row"><span>Último teste</span><span id="mobileTest">22/06/2026 14:22</span></div>
    </div>
  </div>

  <script>
    const drawerData = {
      newCalendar: {
        title: 'Adicionar calendário',
        subtitle: 'Wizard com fonte, escopo, segredo mascarado, teste e aprovação antes da ativação.',
        html: `
          <div class="wizard-steps">
            <div class="wizard-step active">1. Fonte</div>
            <div class="wizard-step">2. Permissões</div>
            <div class="wizard-step">3. Dry-run</div>
          </div>
          <div class="config-grid">
            <label class="form-label">Nome do calendário <input class="input" value="Calendário de prazos estratégicos"></label>
            <label class="form-label">Tipo de fonte <select class="select"><option>Google Workspace Demo</option><option>Microsoft 365 Demo</option><option>ICS monitorado Demo</option><option>LegalOS interno</option></select></label>
            <label class="form-label">Responsável <input class="input" value="João Exemplo Santos"></label>
            <label class="form-label">E-mail demonstrativo <input class="input" value="joao.santos@demo.test"></label>
            <label class="form-label">Segredo mascarado <input class="input secret" value="novo_••••••••A91C"></label>
            <label class="form-label">Limite mensal <input class="input" value="1.500 eventos"></label>
            <label class="form-label" style="grid-column:1/-1">Escopo autorizado <textarea class="textarea">Eventos vinculados a processos, contratos demo e reuniões administrativas. Escrita externa bloqueada até aprovação.</textarea></label>
          </div>
          <div class="simulation-box active">
            <h4>Checklist antes de avançar</h4>
            <div class="check-line"><span class="check-icon">✓</span><span>Domínio .test reconhecido como demonstrativo.</span></div>
            <div class="check-line"><span class="check-icon warn">!</span><span>Ativação externa exigirá aprovação de sócio gestor.</span></div>
          </div>
          <div class="form-actions"><button class="secondary-btn" onclick="openDrawer('dryRun')">Simular antes</button><button class="primary-btn" onclick="openDrawer('saveReview')">Enviar para revisão</button></div>
        `
      },
      editCalendar: {
        title: 'Editar configuração',
        subtitle: 'Alterações em fonte, escopo ou permissão exigem revisão visual antes de salvar.',
        html: `
          <div class="config-grid">
            <label class="form-label">Configuração <input class="input" value="Agenda Societário"></label>
            <label class="form-label">Status <select class="select"><option>Ativo</option><option>Aguardando aprovação</option><option>Desativado</option></select></label>
            <label class="form-label">Permissão <select class="select"><option>Leitura e escrita</option><option>Somente leitura</option><option>Restrita por perfil</option></select></label>
            <label class="form-label">Perfil autorizado <select class="select"><option>Sócios gestores</option><option>Administradores</option><option>Responsáveis técnicos</option></select></label>
            <label class="form-label" style="grid-column:1/-1">Motivo da alteração <textarea class="textarea">Ajuste de governança mensal para reduzir conflito entre eventos externos e compromissos vinculados a processos.</textarea></label>
          </div>
          <div class="ia-box"><strong>Análise de impacto</strong><p>Alterar permissão para somente leitura reduz risco, mas impede criação automática de reuniões de conselho. Recomendado testar conflito antes de salvar.</p><small>Fonte: matriz de permissões e logs dos últimos 7 dias.</small></div>
          <div class="form-actions"><button class="secondary-btn" onclick="openDrawer('testIntegration')">Testar</button><button class="primary-btn" onclick="openDrawer('saveReview')">Salvar com revisão</button></div>
        `
      },
      testIntegration: {
        title: 'Teste de integração',
        subtitle: 'Teste real simulado com fonte, vínculo, status, limite e auditoria.',
        html: `
          <div class="simulation-box active">
            <h4>Resultado do teste</h4>
            <div class="check-line"><span class="check-icon">✓</span><span>Autenticação aceita com segredo mascarado client_••••9F2A.</span></div>
            <div class="check-line"><span class="check-icon">✓</span><span>Leitura de 128 eventos fictícios concluída em 840ms.</span></div>
            <div class="check-line"><span class="check-icon warn">!</span><span>3 conflitos detectados com reuniões internas de Atlas Equipamentos Ltda.</span></div>
            <div class="check-line"><span class="check-icon">✓</span><span>Log criado: teste, responsável, horário, fonte e escopo.</span></div>
          </div>
          <div class="form-actions"><button class="secondary-btn" onclick="openDrawer('logs')">Ver logs do teste</button><button class="primary-btn" onclick="openDrawer('dryRun')">Simular correção</button></div>
        `
      },
      dryRun: {
        title: 'Simulação dry-run',
        subtitle: 'Nenhum evento será gravado. O LegalOS só calcula impacto, risco e auditoria prevista.',
        html: `
          <div class="simulation-box active">
            <h4>Prévia de impacto</h4>
            <div class="check-line"><span class="check-icon">✓</span><span>34 eventos seriam vinculados a processos internos demonstrativos.</span></div>
            <div class="check-line"><span class="check-icon warn">!</span><span>5 eventos ficariam pendentes por falta de identificador de cliente.</span></div>
            <div class="check-line"><span class="check-icon risk">!</span><span>1 evento tentaria escrita fora do escopo Comercial autorizado.</span></div>
            <div class="check-line"><span class="check-icon">✓</span><span>Custo estimado do mês permaneceria abaixo de 80% do limite.</span></div>
          </div>
          <div class="config-grid">
            <label class="form-label">Política sugerida <select class="select"><option>Bloquear escrita fora do escopo</option><option>Criar aprovação pendente</option><option>Apenas registrar log</option></select></label>
            <label class="form-label">Aprovador <input class="input" value="Maria Demo Oliveira"></label>
          </div>
          <div class="form-actions"><button class="secondary-btn" onclick="openDrawer('exportAudit')">Exportar simulação</button><button class="primary-btn" onclick="openDrawer('approval')">Enviar para aprovação</button></div>
        `
      },
      saveReview: {
        title: 'Revisão antes de salvar',
        subtitle: 'Ação administrativa sensível com comparação de versão e registro de auditoria.',
        html: `
          <div class="simulation-box active">
            <h4>Comparativo de alteração</h4>
            <div class="check-line"><span class="check-icon warn">!</span><span>Permissão anterior: Leitura e escrita. Nova permissão: Restrita por perfil.</span></div>
            <div class="check-line"><span class="check-icon">✓</span><span>Fonte preservada: Google Workspace Demo.</span></div>
            <div class="check-line"><span class="check-icon">✓</span><span>Vínculos com processos e contratos demo serão mantidos.</span></div>
            <div class="check-line"><span class="check-icon">✓</span><span>Auditoria registrará responsável, motivo, IP demonstrativo e hash da configuração.</span></div>
          </div>
          <label class="form-label">Motivo para auditoria <textarea class="textarea">Ajuste de permissão após revisão mensal da matriz de calendários.</textarea></label>
          <div class="form-actions"><button class="secondary-btn" onclick="closeDrawer()">Voltar</button><button class="primary-btn" onclick="openConfirm('salvar a nova configuração de calendário')">Confirmar salvamento</button></div>
        `
      },
      logs: {
        title: 'Logs e auditoria',
        subtitle: 'Trilha operacional com fonte, vínculo, status anterior, status novo e responsável.',
        html: `
          <div class="timeline">
            <div class="log-item"><span class="log-pin"></span><div class="log-copy">Maria Demo Oliveira testou Agenda Societário. Resultado: aprovado com 3 conflitos leves.<small>22/06/2026 14:22 · Fonte Google Workspace Demo</small></div></div>
            <div class="log-item"><span class="log-pin"></span><div class="log-copy">Sistema bloqueou escrita fora do escopo em Comercial e propostas.<small>21/06/2026 18:04 · Política de conflito</small></div></div>
            <div class="log-item"><span class="log-pin"></span><div class="log-copy">João Exemplo Santos solicitou aprovação para Audiências externas.<small>20/06/2026 11:36 · ICS monitorado Demo</small></div></div>
            <div class="log-item"><span class="log-pin"></span><div class="log-copy">Publicação fictícia de 19/06/2026 gerou evento interno sem integração externa.<small>19/06/2026 09:41 · LegalOS interno</small></div></div>
          </div>
          <div class="form-actions"><button class="secondary-btn" onclick="openDrawer('exportAudit')">Exportar auditoria</button></div>
        `
      },
      exportAudit: {
        title: 'Exportar auditoria',
        subtitle: 'Relatório demonstrativo com período, fonte, responsável e eventos administrativos.',
        html: `
          <div class="config-grid">
            <label class="form-label">Período inicial <input class="input" value="01/06/2026"></label>
            <label class="form-label">Período final <input class="input" value="22/06/2026"></label>
            <label class="form-label">Formato <select class="select"><option>PDF demonstrativo</option><option>CSV demonstrativo</option><option>JSON técnico demonstrativo</option></select></label>
            <label class="form-label">Escopo <select class="select"><option>Calendários e permissões</option><option>Apenas ações críticas</option><option>Apenas testes de integração</option></select></label>
          </div>
          <div class="simulation-box active">
            <h4>Prévia do pacote</h4>
            <div class="check-line"><span class="check-icon">✓</span><span>42 registros de auditoria incluídos.</span></div>
            <div class="check-line"><span class="check-icon">✓</span><span>Segredos e tokens permanecerão mascarados.</span></div>
            <div class="check-line"><span class="check-icon warn">!</span><span>Exportação será registrada como acesso administrativo.</span></div>
          </div>
          <div class="form-actions"><button class="primary-btn" onclick="openConfirm('exportar auditoria de calendários')">Gerar exportação auditada</button></div>
        `
      },
      approval: {
        title: 'Aprovação pendente',
        subtitle: 'Validação humana para integração externa com impacto de permissão e custo.',
        html: `
          <div class="critical-box">A aprovação permitirá leitura de calendário externo e criação de vínculos com compromissos internos. Escrita externa continuará bloqueada até novo dry-run.</div>
          <div class="kv">
            <div class="kv-row"><span>Solicitante</span><span>João Exemplo Santos</span></div>
            <div class="kv-row"><span>Fonte</span><span>ICS monitorado Demo</span></div>
            <div class="kv-row"><span>Escopo</span><span>Audiências</span></div>
            <div class="kv-row"><span>Limite</span><span>1.000 eventos/mês</span></div>
          </div>
          <label class="form-label">Parecer do aprovador <textarea class="textarea">Aprovar somente leitura, mantendo bloqueio de escrita e revisão em 7 dias.</textarea></label>
          <div class="form-actions"><button class="danger-btn" onclick="openConfirm('rejeitar a integração pendente')">Rejeitar</button><button class="primary-btn" onclick="openConfirm('aprovar integração de calendário externo')">Aprovar</button></div>
        `
      },
      permissionRequest: {
        title: 'Solicitar permissão',
        subtitle: 'Pedido formal para alterar configurações sensíveis.',
        html: `
          <div class="config-grid">
            <label class="form-label">Perfil atual <input class="input" value="Leitor administrativo" disabled></label>
            <label class="form-label">Permissão solicitada <select class="select"><option>Editar calendários</option><option>Revogar integrações</option><option>Rotacionar segredo</option></select></label>
            <label class="form-label" style="grid-column:1/-1">Justificativa <textarea class="textarea">Necessidade de ajustar escopo de calendário para rotina de administração e auditoria.</textarea></label>
          </div>
          <div class="form-actions"><button class="primary-btn" onclick="openConfirm('enviar solicitação de permissão')">Enviar solicitação</button></div>
        `
      },
      integrationStatus: {
        title: 'Status das integrações',
        subtitle: 'Resumo de conectores de calendário e dependências externas demonstrativas.',
        html: `
          <div class="simulation-box active">
            <h4>Conectores</h4>
            <div class="check-line"><span class="check-icon">✓</span><span>Google Workspace Demo operacional.</span></div>
            <div class="check-line"><span class="check-icon warn">!</span><span>ICS monitorado Demo aguardando aprovação.</span></div>
            <div class="check-line"><span class="check-icon">✓</span><span>CalDAV Demo com segredo rotacionado há 12 dias.</span></div>
            <div class="check-line"><span class="check-icon risk">!</span><span>Microsoft 365 Demo com escrita ampla em revisão.</span></div>
          </div>
        `
      },
      notifications: {
        title: 'Notificações administrativas',
        subtitle: 'Avisos ligados a calendários, permissões, custo e integração.',
        html: `
          <div class="timeline">
            <div class="log-item"><span class="log-pin"></span><div class="log-copy">Aprovação pendente para Audiências externas.<small>Hoje · 13:50</small></div></div>
            <div class="log-item"><span class="log-pin"></span><div class="log-copy">Calendário Comercial ultrapassou 70% do limite mensal.<small>Ontem · 18:04</small></div></div>
            <div class="log-item"><span class="log-pin"></span><div class="log-copy">Dry-run recomendado para nova política de conflito.<small>Ontem · 10:22</small></div></div>
          </div>
        `
      },
      ai: {
        title: 'IA contextual',
        subtitle: 'Análise discreta, sem executar ação administrativa sozinha.',
        html: `
          <div class="ia-box">
            <strong>Leitura operacional</strong>
            <p>Há um único risco relevante: escrita ampla no calendário Comercial e propostas. A ação mais segura é restringir escrita por perfil e rodar dry-run em 14 dias de eventos.</p>
            <small>Base: matriz atual, logs de teste, eventos fictícios e limites mensais. Não substitui aprovação humana.</small>
          </div>
          <div class="form-actions"><button class="secondary-btn" onclick="openDrawer('dryRun')">Simular recomendação</button><button class="primary-btn" onclick="openDrawer('saveReview')">Preparar revisão</button></div>
        `
      }
    };

    function toggleSidebar(){
      document.getElementById('sidebar').classList.toggle('active');
    }

    function selectAdminNav(btn){
      document.querySelectorAll('.admin-nav button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
    }

    function openDrawer(type){
      const data = drawerData[type] || drawerData.logs;
      document.getElementById('drawerTitle').textContent = data.title;
      document.getElementById('drawerSubtitle').textContent = data.subtitle;
      document.getElementById('drawerContent').innerHTML = data.html;
      document.getElementById('drawer').classList.add('active');
    }

    function closeDrawer(){
      document.getElementById('drawer').classList.remove('active');
    }

    function openConfirm(action){
      document.getElementById('confirmText').textContent = 'Você está prestes a ' + action + '. A ação ficará vinculada ao responsável, fonte, status anterior, status novo, motivo e horário.';
      document.getElementById('confirmInput').value = '';
      document.getElementById('confirmButton').disabled = true;
      document.getElementById('confirmResult').classList.remove('active');
      document.getElementById('confirmModal').classList.add('active');
    }

    function closeConfirm(){
      document.getElementById('confirmModal').classList.remove('active');
    }

    function validateConfirm(){
      const ok = document.getElementById('confirmInput').value.trim().toUpperCase() === 'CONFIRMAR';
      document.getElementById('confirmButton').disabled = !ok;
    }

    function completeCriticalAction(){
      document.getElementById('confirmResult').classList.add('active');
    }

    function selectPreview(title, source, owner, permission, scope, status, test, secret, cost, row){
      document.querySelectorAll('#calendarRows tr').forEach(r=>r.classList.remove('selected'));
      row.classList.add('selected');
      document.getElementById('previewTitle').textContent = title;
      document.getElementById('previewDesc').textContent = source + ' · vínculo preservado';
      document.getElementById('previewOwner').textContent = owner;
      document.getElementById('previewPermission').textContent = permission;
      document.getElementById('previewScope').textContent = scope;
      document.getElementById('previewStatus').textContent = status;
      document.getElementById('previewTest').textContent = test;
      document.getElementById('previewSecret').textContent = secret;
      document.getElementById('previewCost').textContent = cost;

      document.getElementById('mobileTitle').textContent = title;
      document.getElementById('mobileDesc').textContent = source;
      document.getElementById('mobileStatus').textContent = status;
      document.getElementById('mobilePermission').textContent = permission;
      document.getElementById('mobileTest').textContent = test;
      if(window.innerWidth <= 920){
        document.getElementById('mobileSheet').classList.add('active');
      }
    }

    function closeMobileSheet(){
      document.getElementById('mobileSheet').classList.remove('active');
    }

    function previewTab(btn,text){
      btn.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('previewTabText').textContent = text;
    }

    function changeTab(btn,type){
      document.querySelectorAll('.tabs .tab').forEach(t=>{
        if(t.parentElement === btn.parentElement) t.classList.remove('active');
      });
      btn.classList.add('active');

      if(type === 'logs'){
        openDrawer('logs');
        return;
      }
      document.getElementById('tableFilter').value = '';
      document.getElementById('scopeFilter').value = '';
      document.getElementById('permissionFilter').value = '';
      const rows = document.querySelectorAll('#calendarRows tr');
      rows.forEach(row=>{
        if(type === 'all') row.style.display = '';
        else row.style.display = row.dataset.status === type ? '' : 'none';
      });
      toggleNoResult();
    }

    function filterTable(){
      hideSpecialStates();
      const text = document.getElementById('tableFilter').value.toLowerCase();
      const scope = document.getElementById('scopeFilter').value;
      const permission = document.getElementById('permissionFilter').value;
      let visible = 0;
      document.querySelectorAll('#calendarRows tr').forEach(row=>{
        const matchText = row.innerText.toLowerCase().includes(text);
        const matchScope = !scope || row.dataset.scope === scope;
        const matchPermission = !permission || row.dataset.permission === permission;
        const show = matchText && matchScope && matchPermission;
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      document.getElementById('noResultState').classList.toggle('active', visible === 0);
      document.getElementById('tableWrap').style.display = visible === 0 ? 'none' : 'block';
    }

    function clearFilters(){
      document.getElementById('tableFilter').value = '';
      document.getElementById('scopeFilter').value = '';
      document.getElementById('permissionFilter').value = '';
      document.querySelectorAll('#calendarRows tr').forEach(row=>row.style.display = '');
      hideSpecialStates();
      document.getElementById('tableWrap').style.display = 'block';
    }

    function toggleNoResult(){
      const visible = Array.from(document.querySelectorAll('#calendarRows tr')).some(row=>row.style.display !== 'none');
      document.getElementById('noResultState').classList.toggle('active', !visible);
      document.getElementById('tableWrap').style.display = visible ? 'block' : 'none';
    }

    function hideSpecialStates(){
      ['loadingState','emptyState','noResultState','errorState','pendingState','permissionState'].forEach(id=>document.getElementById(id).classList.remove('active'));
    }

    function showState(type){
      hideSpecialStates();
      document.getElementById('tableWrap').style.display = 'none';
      if(type === 'loading') document.getElementById('loadingState').classList.add('active');
      if(type === 'empty') document.getElementById('emptyState').classList.add('active');
      if(type === 'error') document.getElementById('errorState').classList.add('active');
      if(type === 'pending') document.getElementById('pendingState').classList.add('active');
      if(type === 'permission') document.getElementById('permissionState').classList.add('active');
    }

    function recoverTable(){
      hideSpecialStates();
      document.getElementById('loadingState').classList.add('active');
      setTimeout(()=>{
        hideSpecialStates();
        document.getElementById('tableWrap').style.display = 'block';
      }, 700);
    }

    function selectAllRows(box){
      document.querySelectorAll('#calendarRows input[type="checkbox"]').forEach(cb=>cb.checked = box.checked);
    }

    function toggleBulkBar(){
      openDrawer('dryRun');
    }

    document.getElementById('globalSearch').addEventListener('keydown', function(e){
      if(e.key === 'Enter'){
        document.getElementById('tableFilter').value = this.value;
        filterTable();
      }
    });

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        closeDrawer();
        closeConfirm();
        closeMobileSheet();
        document.getElementById('sidebar').classList.remove('active');
      }
    });

    setTimeout(()=> {
      const demoButtons = document.createElement('div');
      demoButtons.style.cssText = 'position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:30;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;pointer-events:auto;';
      demoButtons.innerHTML = `
        <button class="small-btn" onclick="showState('loading')">Estado: carregando</button>
        <button class="small-btn" onclick="showState('empty')">Vazio</button>
        <button class="small-btn" onclick="showState('error')">Erro</button>
        <button class="small-btn" onclick="showState('permission')">Sem permissão</button>
      `;
      document.body.appendChild(demoButtons);
    }, 300);
  </script>
</body>
</html>
```
