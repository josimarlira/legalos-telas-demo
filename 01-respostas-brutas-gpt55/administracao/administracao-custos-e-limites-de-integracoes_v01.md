URL: https://chatgpt.com/c/6a397c94-0bd8-83e9-8b77-b3d3d608c8e4
TITLE: Tela custos integrações
NUMBER: 162
SLUG: administracao-custos-e-limites-de-integracoes

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>LegalOS - Custos e limites de integrações</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0a1628;
      --panel:#0d1b2e;
      --panel-2:#101f35;
      --panel-3:#14253d;
      --line:rgba(255,255,255,.095);
      --line-2:rgba(197,160,33,.28);
      --text:#eef4ff;
      --muted:#8fa1bb;
      --muted-2:#667892;
      --gold:#c5a021;
      --gold-2:#efd27a;
      --blue:#48a3ff;
      --blue-2:#2f6fed;
      --green:#39c98a;
      --yellow:#f1b84b;
      --red:#ff6675;
      --purple:#a78bfa;
      --shadow:0 18px 55px rgba(0,0,0,.32);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:280px;
      --topbar:76px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      font-family:var(--font);
      color:var(--text);
      background:
        radial-gradient(circle at 15% 0%, rgba(72,163,255,.13), transparent 34%),
        radial-gradient(circle at 78% 8%, rgba(197,160,33,.12), transparent 32%),
        linear-gradient(135deg, #050b14 0%, var(--bg) 48%, #08101d 100%);
      overflow-x:hidden;
    }

    button,input,select,textarea{
      font:inherit;
    }

    button{
      color:inherit;
      border:0;
      cursor:pointer;
    }

    .app{
      min-height:100vh;
      display:grid;
      grid-template-columns:var(--sidebar) 1fr;
    }

    .sidebar{
      position:fixed;
      inset:0 auto 0 0;
      width:var(--sidebar);
      background:linear-gradient(180deg, rgba(7,17,31,.96), rgba(8,16,29,.98));
      border-right:1px solid var(--line);
      padding:22px 16px;
      z-index:50;
      display:flex;
      flex-direction:column;
      gap:18px;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:8px 10px 18px;
      border-bottom:1px solid var(--line);
    }

    .brand-mark{
      width:38px;
      height:38px;
      border-radius:12px;
      background:linear-gradient(135deg, var(--gold), #7d6413);
      box-shadow:0 0 0 4px rgba(197,160,33,.08), 0 12px 24px rgba(197,160,33,.17);
      display:grid;
      place-items:center;
      color:#07111f;
      font-weight:900;
      letter-spacing:-.04em;
    }

    .brand strong{
      display:block;
      font-size:15px;
      letter-spacing:.02em;
    }

    .brand span{
      display:block;
      color:var(--muted);
      font-size:12px;
      margin-top:2px;
    }

    .nav-section{
      color:var(--muted-2);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.16em;
      margin:8px 10px 2px;
    }

    .nav{
      display:flex;
      flex-direction:column;
      gap:4px;
    }

    .nav button{
      width:100%;
      background:transparent;
      border-radius:13px;
      padding:11px 12px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      color:#b8c5d9;
      transition:.18s ease;
    }

    .nav button:hover{
      background:rgba(255,255,255,.055);
      color:#fff;
    }

    .nav button.active{
      background:linear-gradient(90deg, rgba(197,160,33,.18), rgba(72,163,255,.08));
      color:#fff;
      border:1px solid rgba(197,160,33,.22);
      box-shadow:inset 3px 0 0 var(--gold);
    }

    .nav .left{
      display:flex;
      align-items:center;
      gap:10px;
      min-width:0;
    }

    .dot{
      width:8px;
      height:8px;
      border-radius:50%;
      background:var(--muted-2);
      flex:0 0 auto;
    }

    .active .dot{background:var(--gold)}
    .nav small{
      color:var(--muted-2);
      font-size:11px;
    }

    .sidebar-footer{
      margin-top:auto;
      padding:14px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
    }

    .sidebar-footer .mini{
      font-size:12px;
      color:var(--muted);
      line-height:1.45;
    }

    .sidebar-footer strong{
      color:#fff;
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
      z-index:40;
      display:flex;
      align-items:center;
      gap:14px;
      padding:14px 24px;
      background:rgba(7,17,31,.8);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
    }

    .mobile-menu{
      display:none;
      width:40px;
      height:40px;
      border-radius:12px;
      background:rgba(255,255,255,.06);
      border:1px solid var(--line);
    }

    .search{
      flex:1;
      min-width:160px;
      position:relative;
    }

    .search input{
      width:100%;
      height:46px;
      border-radius:15px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#fff;
      padding:0 44px 0 42px;
      outline:none;
    }

    .search input:focus{
      border-color:rgba(72,163,255,.5);
      box-shadow:0 0 0 4px rgba(72,163,255,.09);
    }

    .search:before{
      content:"⌕";
      position:absolute;
      left:16px;
      top:10px;
      color:var(--muted);
      font-size:20px;
    }

    .top-actions{
      display:flex;
      align-items:center;
      gap:10px;
    }

    .pill-btn,.primary-btn,.ghost-btn,.danger-btn,.gold-btn{
      height:40px;
      border-radius:13px;
      padding:0 14px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.055);
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      white-space:nowrap;
      transition:.18s ease;
    }

    .pill-btn:hover,.ghost-btn:hover{
      background:rgba(255,255,255,.09);
      transform:translateY(-1px);
    }

    .primary-btn{
      background:linear-gradient(135deg, var(--blue-2), #1d4ed8);
      border-color:rgba(72,163,255,.45);
      color:#fff;
      box-shadow:0 10px 24px rgba(47,111,237,.23);
    }

    .gold-btn{
      background:linear-gradient(135deg, var(--gold), #90711a);
      color:#07111f;
      border-color:rgba(239,210,122,.35);
      font-weight:800;
    }

    .danger-btn{
      background:rgba(255,102,117,.12);
      border-color:rgba(255,102,117,.35);
      color:#ffd9dd;
    }

    .timer{
      color:#d7e4f6;
      font-variant-numeric:tabular-nums;
    }

    .avatar{
      width:40px;
      height:40px;
      border-radius:50%;
      background:linear-gradient(135deg, #1f3b5f, #0f2138);
      border:1px solid rgba(255,255,255,.16);
      display:grid;
      place-items:center;
      font-weight:800;
      color:var(--gold-2);
    }

    .content{
      padding:26px 28px 42px;
      max-width:1720px;
      margin:0 auto;
    }

    .breadcrumb{
      display:flex;
      align-items:center;
      gap:8px;
      color:var(--muted);
      font-size:13px;
      margin-bottom:16px;
      flex-wrap:wrap;
    }

    .breadcrumb strong{
      color:#fff;
      font-weight:600;
    }

    .header{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:18px;
      align-items:end;
      margin-bottom:20px;
    }

    h1{
      margin:0;
      font-size:30px;
      line-height:1.1;
      letter-spacing:-.035em;
    }

    .subtitle{
      margin:9px 0 0;
      color:var(--muted);
      line-height:1.45;
      max-width:900px;
    }

    .badges{
      display:flex;
      align-items:center;
      gap:8px;
      flex-wrap:wrap;
      margin-top:14px;
    }

    .badge{
      display:inline-flex;
      align-items:center;
      gap:7px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:999px;
      padding:6px 10px;
      color:#dce8f8;
      font-size:12px;
      white-space:nowrap;
    }

    .badge.green{border-color:rgba(57,201,138,.35); background:rgba(57,201,138,.09); color:#b9f7dc}
    .badge.yellow{border-color:rgba(241,184,75,.36); background:rgba(241,184,75,.1); color:#ffe2a8}
    .badge.red{border-color:rgba(255,102,117,.35); background:rgba(255,102,117,.1); color:#ffd1d7}
    .badge.blue{border-color:rgba(72,163,255,.35); background:rgba(72,163,255,.1); color:#c9e7ff}
    .badge.purple{border-color:rgba(167,139,250,.35); background:rgba(167,139,250,.1); color:#e0d6ff}
    .badge.gold{border-color:rgba(197,160,33,.38); background:rgba(197,160,33,.1); color:#f8e49a}

    .header-actions{
      display:flex;
      gap:10px;
      flex-wrap:wrap;
      justify-content:flex-end;
    }

    .layout{
      display:grid;
      grid-template-columns:250px minmax(0,1fr) 380px;
      gap:18px;
      align-items:start;
    }

    .panel{
      border:1px solid var(--line);
      background:linear-gradient(180deg, rgba(16,31,53,.88), rgba(11,22,38,.88));
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }

    .panel.flat{
      box-shadow:none;
      background:rgba(255,255,255,.035);
    }

    .panel-head{
      padding:16px 16px 13px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
    }

    .panel-head h2,.panel-head h3{
      margin:0;
      font-size:15px;
      letter-spacing:-.01em;
    }

    .panel-head p{
      margin:4px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.35;
    }

    .admin-nav{
      padding:10px;
    }

    .admin-nav button{
      width:100%;
      border-radius:13px;
      padding:11px 10px;
      background:transparent;
      color:#bdc9db;
      display:flex;
      justify-content:space-between;
      align-items:center;
      text-align:left;
      gap:10px;
    }

    .admin-nav button:hover{
      background:rgba(255,255,255,.055);
      color:#fff;
    }

    .admin-nav button.selected{
      background:rgba(197,160,33,.12);
      color:#fff;
      border:1px solid rgba(197,160,33,.22);
    }

    .admin-nav span{
      display:block;
      font-size:13px;
    }

    .admin-nav small{
      color:var(--muted-2);
      font-size:11px;
    }

    .status-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:18px;
    }

    .metric{
      padding:16px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      border-radius:17px;
      min-height:118px;
    }

    .metric .label{
      color:var(--muted);
      font-size:12px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
    }

    .metric .value{
      font-size:26px;
      font-weight:850;
      letter-spacing:-.04em;
      margin:10px 0 6px;
    }

    .metric .hint{
      color:var(--muted);
      font-size:12px;
      line-height:1.35;
    }

    .bar{
      height:8px;
      background:rgba(255,255,255,.07);
      border-radius:999px;
      overflow:hidden;
      margin-top:10px;
    }

    .bar > span{
      display:block;
      height:100%;
      background:linear-gradient(90deg, var(--blue), var(--gold));
      border-radius:inherit;
      width:64%;
    }

    .workspace{
      display:grid;
      gap:18px;
    }

    .tabs{
      display:flex;
      gap:8px;
      padding:8px;
      border-bottom:1px solid var(--line);
      overflow:auto;
      scrollbar-width:none;
    }

    .tabs::-webkit-scrollbar{display:none}
    .tab{
      height:38px;
      border-radius:12px;
      padding:0 13px;
      background:transparent;
      border:1px solid transparent;
      color:var(--muted);
      white-space:nowrap;
    }

    .tab.active{
      background:rgba(72,163,255,.1);
      border-color:rgba(72,163,255,.28);
      color:#d7ecff;
    }

    .toolbar{
      padding:14px 16px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      border-bottom:1px solid var(--line);
      flex-wrap:wrap;
    }

    .filters{
      display:flex;
      gap:8px;
      align-items:center;
      flex-wrap:wrap;
    }

    .field,.select{
      height:38px;
      border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#eaf2ff;
      padding:0 11px;
      outline:none;
      min-width:150px;
    }

    select option{
      background:#0d1b2e;
      color:#fff;
    }

    .table-wrap{
      overflow:auto;
      max-width:100%;
    }

    table{
      width:100%;
      border-collapse:collapse;
      min-width:920px;
      font-size:13px;
    }

    th,td{
      padding:13px 14px;
      border-bottom:1px solid var(--line);
      text-align:left;
      vertical-align:middle;
    }

    th{
      color:var(--muted);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.11em;
      background:rgba(255,255,255,.025);
      position:sticky;
      top:0;
      z-index:1;
    }

    tbody tr{
      transition:.16s ease;
    }

    tbody tr:hover{
      background:rgba(255,255,255,.035);
    }

    tbody tr.selected-row{
      background:rgba(197,160,33,.09);
      box-shadow:inset 3px 0 0 var(--gold);
    }

    .check{
      width:18px;
      height:18px;
      accent-color:var(--gold);
    }

    .integration{
      display:flex;
      align-items:center;
      gap:10px;
      min-width:210px;
    }

    .logo-mini{
      width:34px;
      height:34px;
      border-radius:11px;
      display:grid;
      place-items:center;
      font-weight:850;
      color:#07111f;
      background:linear-gradient(135deg, var(--gold-2), var(--gold));
      flex:0 0 auto;
    }

    .integration strong{
      display:block;
      font-size:13px;
      color:#fff;
    }

    .integration span{
      display:block;
      color:var(--muted);
      font-size:12px;
      margin-top:2px;
    }

    .cost{
      font-variant-numeric:tabular-nums;
      font-weight:800;
    }

    .muted{
      color:var(--muted);
    }

    .row-actions{
      display:flex;
      gap:7px;
      justify-content:flex-end;
    }

    .icon-btn{
      width:34px;
      height:34px;
      border-radius:10px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      display:grid;
      place-items:center;
    }

    .icon-btn:hover{
      background:rgba(255,255,255,.09);
    }

    .context{
      position:sticky;
      top:calc(var(--topbar) + 18px);
      display:grid;
      gap:18px;
    }

    .preview-body{
      padding:16px;
      display:grid;
      gap:14px;
    }

    .preview-title{
      display:flex;
      align-items:center;
      gap:12px;
    }

    .preview-title h3{
      margin:0;
      font-size:17px;
    }

    .preview-title p{
      margin:3px 0 0;
      color:var(--muted);
      font-size:12px;
    }

    .kv{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:10px;
    }

    .kv div{
      padding:11px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:13px;
      min-width:0;
    }

    .kv span{
      display:block;
      color:var(--muted);
      font-size:11px;
      margin-bottom:5px;
    }

    .kv strong{
      display:block;
      font-size:13px;
      overflow:hidden;
      text-overflow:ellipsis;
      white-space:nowrap;
    }

    .secret{
      font-family:"SFMono-Regular", Consolas, monospace;
      letter-spacing:.04em;
      color:#e7d995;
    }

    .audit-list{
      display:grid;
      gap:9px;
      padding:0;
      margin:0;
      list-style:none;
    }

    .audit-list li{
      display:grid;
      grid-template-columns:9px 1fr;
      gap:10px;
      color:var(--muted);
      font-size:12px;
      line-height:1.38;
    }

    .audit-list li:before{
      content:"";
      width:9px;
      height:9px;
      border-radius:50%;
      background:var(--blue);
      margin-top:4px;
    }

    .audit-list li.gold:before{background:var(--gold)}
    .audit-list li.red:before{background:var(--red)}
    .audit-list li.purple:before{background:var(--purple)}

    .ai-box{
      padding:16px;
      border-top:1px solid var(--line);
      background:linear-gradient(135deg, rgba(72,163,255,.08), rgba(167,139,250,.06));
    }

    .ai-box strong{
      display:flex;
      align-items:center;
      gap:8px;
      font-size:13px;
    }

    .ai-box p{
      margin:8px 0 12px;
      color:var(--muted);
      font-size:12px;
      line-height:1.45;
    }

    .form-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
      padding:16px;
    }

    .form-field{
      display:grid;
      gap:6px;
    }

    .form-field.full{
      grid-column:1/-1;
    }

    label{
      color:#cbd8ea;
      font-size:12px;
      font-weight:650;
    }

    .form-field input,.form-field select,.form-field textarea{
      width:100%;
      border-radius:13px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#fff;
      padding:11px 12px;
      outline:none;
    }

    .form-field textarea{
      min-height:88px;
      resize:vertical;
    }

    .form-foot{
      padding:14px 16px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:10px;
      flex-wrap:wrap;
    }

    .simulation{
      padding:16px;
      display:grid;
      gap:14px;
    }

    .sim-grid{
      display:grid;
      grid-template-columns:repeat(3,minmax(0,1fr));
      gap:10px;
    }

    .sim-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:14px;
      padding:12px;
    }

    .sim-card span{
      color:var(--muted);
      font-size:11px;
      display:block;
      margin-bottom:8px;
    }

    .sim-card strong{
      font-size:18px;
      letter-spacing:-.02em;
    }

    .state-box{
      display:none;
      padding:16px;
      border-top:1px solid var(--line);
      background:rgba(255,255,255,.03);
    }

    .state-box.show{
      display:block;
    }

    .state-box h3{
      margin:0 0 8px;
      font-size:15px;
    }

    .state-box p{
      margin:0;
      color:var(--muted);
      font-size:13px;
      line-height:1.5;
    }

    .skeleton-lines{
      display:grid;
      gap:10px;
    }

    .sk{
      height:14px;
      border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.05), rgba(255,255,255,.12), rgba(255,255,255,.05));
      background-size:220% 100%;
      animation:shine 1.4s infinite linear;
    }

    .sk.w70{width:70%}
    .sk.w45{width:45%}
    .sk.w88{width:88%}

    @keyframes shine{
      0%{background-position:220% 0}
      100%{background-position:-220% 0}
    }

    .empty-illustration{
      min-height:150px;
      border:1px dashed rgba(197,160,33,.34);
      border-radius:16px;
      display:grid;
      place-items:center;
      text-align:center;
      padding:18px;
      background:rgba(197,160,33,.04);
    }

    .empty-illustration strong{
      display:block;
      margin-bottom:6px;
    }

    .empty-illustration span{
      color:var(--muted);
      font-size:13px;
      line-height:1.45;
    }

    .drawer-backdrop,.modal-backdrop{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.55);
      z-index:100;
      display:none;
    }

    .drawer-backdrop.open,.modal-backdrop.open{
      display:block;
    }

    .drawer{
      position:fixed;
      top:0;
      right:0;
      height:100vh;
      width:min(620px,100vw);
      background:linear-gradient(180deg, #0e1d31, #07111f);
      border-left:1px solid var(--line);
      box-shadow:-24px 0 70px rgba(0,0,0,.42);
      z-index:110;
      transform:translateX(105%);
      transition:.22s ease;
      display:flex;
      flex-direction:column;
    }

    .drawer.open{
      transform:translateX(0);
    }

    .drawer-head{
      padding:20px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:14px;
    }

    .drawer-head h2{
      margin:0;
      font-size:20px;
      letter-spacing:-.025em;
    }

    .drawer-head p{
      margin:6px 0 0;
      color:var(--muted);
      font-size:13px;
      line-height:1.45;
    }

    .drawer-body{
      padding:18px 20px;
      overflow:auto;
      display:grid;
      gap:16px;
    }

    .drawer-foot{
      padding:16px 20px;
      border-top:1px solid var(--line);
      margin-top:auto;
      display:flex;
      gap:10px;
      justify-content:flex-end;
      flex-wrap:wrap;
    }

    .close-btn{
      width:38px;
      height:38px;
      border-radius:12px;
      background:rgba(255,255,255,.06);
      border:1px solid var(--line);
      flex:0 0 auto;
    }

    .modal{
      position:fixed;
      top:50%;
      left:50%;
      width:min(520px,calc(100vw - 28px));
      max-height:calc(100vh - 40px);
      overflow:auto;
      transform:translate(-50%,-48%) scale(.96);
      opacity:0;
      pointer-events:none;
      z-index:120;
      background:linear-gradient(180deg, #112139, #0a1424);
      border:1px solid var(--line);
      border-radius:22px;
      box-shadow:0 28px 90px rgba(0,0,0,.5);
      transition:.18s ease;
    }

    .modal.open{
      opacity:1;
      transform:translate(-50%,-50%) scale(1);
      pointer-events:auto;
    }

    .modal-head,.modal-body,.modal-foot{
      padding:18px;
    }

    .modal-head{
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:12px;
    }

    .modal-head h2{
      margin:0;
      font-size:19px;
    }

    .modal-head p{
      margin:6px 0 0;
      color:var(--muted);
      font-size:13px;
      line-height:1.45;
    }

    .modal-body{
      display:grid;
      gap:12px;
    }

    .modal-foot{
      border-top:1px solid var(--line);
      display:flex;
      justify-content:flex-end;
      gap:10px;
      flex-wrap:wrap;
    }

    .approval-card{
      padding:13px;
      border:1px solid rgba(241,184,75,.28);
      background:rgba(241,184,75,.08);
      border-radius:14px;
      color:#ffecbf;
      font-size:13px;
      line-height:1.45;
    }

    .permission-wall{
      border:1px solid rgba(255,102,117,.28);
      background:rgba(255,102,117,.08);
      color:#ffd6da;
      border-radius:14px;
      padding:13px;
      font-size:13px;
      line-height:1.45;
    }

    .batch-bar{
      position:fixed;
      left:calc(var(--sidebar) + 28px);
      right:28px;
      bottom:22px;
      z-index:70;
      background:linear-gradient(135deg, rgba(16,31,53,.97), rgba(9,18,31,.97));
      border:1px solid rgba(197,160,33,.28);
      border-radius:18px;
      box-shadow:0 20px 70px rgba(0,0,0,.42);
      padding:12px;
      display:none;
      align-items:center;
      justify-content:space-between;
      gap:12px;
    }

    .batch-bar.show{
      display:flex;
    }

    .batch-bar strong{
      font-size:13px;
    }

    .batch-actions{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      justify-content:flex-end;
    }

    .mobile-bottom{
      display:none;
    }

    .toast-area{
      position:fixed;
      right:20px;
      bottom:20px;
      z-index:200;
      display:grid;
      gap:10px;
      width:min(360px, calc(100vw - 40px));
      pointer-events:none;
    }

    .toast{
      border:1px solid var(--line);
      background:#10213a;
      border-radius:14px;
      box-shadow:0 18px 45px rgba(0,0,0,.32);
      padding:12px;
      color:#eaf2ff;
      font-size:13px;
      line-height:1.35;
      opacity:0;
      transform:translateY(10px);
      animation:toastIn .25s forwards;
    }

    @keyframes toastIn{
      to{opacity:1; transform:translateY(0)}
    }

    .hidden{
      display:none !important;
    }

    @media(max-width:1320px){
      .layout{
        grid-template-columns:220px minmax(0,1fr);
      }
      .context{
        grid-column:1/-1;
        position:static;
        grid-template-columns:1fr 1fr;
      }
      .status-grid{
        grid-template-columns:repeat(2,minmax(0,1fr));
      }
    }

    @media(max-width:980px){
      :root{
        --sidebar:0px;
        --topbar:70px;
      }
      .app{
        display:block;
      }
      .sidebar{
        transform:translateX(-105%);
        transition:.22s ease;
        width:286px;
      }
      .sidebar.open{
        transform:translateX(0);
      }
      .topbar{
        left:0;
        padding:12px 14px;
      }
      .mobile-menu{
        display:grid;
        place-items:center;
      }
      .top-actions .hide-sm{
        display:none;
      }
      .content{
        padding:20px 14px 96px;
      }
      .header{
        grid-template-columns:1fr;
        align-items:start;
      }
      .header-actions{
        justify-content:flex-start;
      }
      .layout{
        grid-template-columns:1fr;
      }
      .context{
        grid-template-columns:1fr;
      }
      .admin-nav{
        display:flex;
        overflow:auto;
        gap:8px;
      }
      .admin-nav button{
        min-width:190px;
      }
      .form-grid{
        grid-template-columns:1fr;
      }
      .sim-grid{
        grid-template-columns:1fr;
      }
      .batch-bar{
        left:14px;
        right:14px;
        bottom:78px;
        flex-direction:column;
        align-items:stretch;
      }
      .mobile-bottom{
        position:fixed;
        left:0;
        right:0;
        bottom:0;
        height:64px;
        background:rgba(7,17,31,.92);
        backdrop-filter:blur(18px);
        border-top:1px solid var(--line);
        display:grid;
        grid-template-columns:repeat(4,1fr);
        z-index:65;
      }
      .mobile-bottom button{
        background:transparent;
        color:var(--muted);
        display:grid;
        place-items:center;
        font-size:11px;
        gap:2px;
      }
      .mobile-bottom button strong{
        color:#fff;
        font-size:16px;
      }
      table{
        min-width:860px;
      }
    }

    @media(max-width:560px){
      .search input{
        height:42px;
        padding-right:12px;
      }
      .top-actions .primary-btn,.top-actions .pill-btn:not(.keep-mobile),.avatar{
        display:none;
      }
      h1{
        font-size:25px;
      }
      .status-grid{
        grid-template-columns:1fr;
      }
      .metric{
        min-height:auto;
      }
      .toolbar{
        align-items:stretch;
      }
      .filters,.toolbar > div{
        width:100%;
      }
      .field,.select,.filters button{
        width:100%;
      }
      .tabs{
        padding-bottom:10px;
      }
      .drawer{
        width:100vw;
      }
      .kv{
        grid-template-columns:1fr;
      }
      .header-actions > button{
        flex:1 1 140px;
      }
      .panel-head{
        align-items:flex-start;
        flex-direction:column;
      }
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

      <div class="nav-section">Operação</div>
      <nav class="nav" aria-label="Menu principal">
        <button><span class="left"><span class="dot"></span>Central de Comando</span><small>12</small></button>
        <button><span class="left"><span class="dot"></span>Pessoas</span><small></small></button>
        <button><span class="left"><span class="dot"></span>Processos</span><small>84</small></button>
        <button><span class="left"><span class="dot"></span>Documentos</span><small></small></button>
        <button><span class="left"><span class="dot"></span>Contratos</span><small></small></button>
        <button><span class="left"><span class="dot"></span>CRM</span><small></small></button>
        <button><span class="left"><span class="dot"></span>Financeiro</span><small>7</small></button>
        <button><span class="left"><span class="dot"></span>Comunicações</span><small></small></button>
        <button><span class="left"><span class="dot"></span>Automações</span><small>3</small></button>
        <button><span class="left"><span class="dot"></span>Relatórios</span><small></small></button>
        <button class="active"><span class="left"><span class="dot"></span>Administração</span><small>162</small></button>
        <button><span class="left"><span class="dot"></span>Portal do Cliente</span><small></small></button>
        <button><span class="left"><span class="dot"></span>IA Jurídica Assistiva</span><small>beta</small></button>
      </nav>

      <div class="sidebar-footer">
        <div class="mini"><strong>Ambiente demo</strong><br />Dados fictícios, logs simulados e integrações sem chamadas externas. Tudo rastreável, nada “mágico”. Como deve ser.</div>
      </div>
    </aside>

    <header class="topbar">
      <button class="mobile-menu" id="menuBtn" aria-label="Abrir menu">☰</button>
      <div class="search">
        <input id="globalSearch" placeholder="Buscar integração, segredo, responsável, custo ou log..." />
      </div>
      <div class="top-actions">
        <button class="primary-btn" id="newBtn">+ Novo</button>
        <button class="pill-btn hide-sm timer" id="timer">01:25:42</button>
        <button class="pill-btn hide-sm" id="notifyBtn">Notificações <span class="badge red">4</span></button>
        <button class="pill-btn hide-sm" id="queueBtn">Fila <span class="badge yellow">9</span></button>
        <button class="pill-btn keep-mobile" id="healthBtn">Integrações <span class="badge green">OK</span></button>
        <button class="pill-btn hide-sm" id="aiBtn">IA contextual</button>
        <div class="avatar" title="Maria Demo Oliveira">MD</div>
      </div>
    </header>

    <main class="main">
      <div class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Custos e limites de integrações</strong>
        </div>

        <section class="header">
          <div>
            <h1>Custos e limites de integrações</h1>
            <p class="subtitle">
              Governança diária de consumo, teto financeiro, permissões, escopo, segredos mascarados e trilha de auditoria das integrações críticas do escritório. Aqui o custo não vira susto no boleto, que já basta a vida real.
            </p>
            <div class="badges">
              <span class="badge green">7 integrações ativas</span>
              <span class="badge yellow">2 aguardando aprovação</span>
              <span class="badge purple">Dry-run disponível</span>
              <span class="badge gold">Última auditoria: 22/06/2026 15:04</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="gold-btn" id="simulateBtn">Simular limites</button>
            <button class="primary-btn" id="addIntegrationBtn">Adicionar integração</button>
            <button class="ghost-btn" id="exportAuditBtn">Exportar auditoria</button>
          </div>
        </section>

        <section class="layout">
          <aside class="panel flat">
            <div class="panel-head">
              <div>
                <h2>Navegação administrativa</h2>
                <p>Configurações sensíveis</p>
              </div>
            </div>
            <div class="admin-nav">
              <button><span>Usuários</span><small>perfis e acessos</small></button>
              <button><span>Perfis e permissões</span><small>matriz RBAC</small></button>
              <button><span>Integrações</span><small>conectores externos</small></button>
              <button><span>Certificados</span><small>A1, A3 e validade</small></button>
              <button><span>Segurança e 2FA</span><small>políticas críticas</small></button>
              <button><span>Logs e auditoria</span><small>eventos rastreados</small></button>
              <button class="selected"><span>Custos e limites</span><small>uso, teto e bloqueio</small></button>
              <button><span>Backup e retenção</span><small>prazo e guarda</small></button>
            </div>
          </aside>

          <section class="workspace">
            <div class="status-grid">
              <article class="metric">
                <div class="label">Custo mensal projetado <span class="badge blue">D+8</span></div>
                <div class="value">R$ 4.820</div>
                <div class="hint">64% do teto consolidado aprovado para junho/2026.</div>
                <div class="bar"><span style="width:64%"></span></div>
              </article>
              <article class="metric">
                <div class="label">Chamadas API usadas <span class="badge gold">184k</span></div>
                <div class="value">72%</div>
                <div class="hint">Maior consumo: IA de documentos e consulta de publicações.</div>
                <div class="bar"><span style="width:72%"></span></div>
              </article>
              <article class="metric">
                <div class="label">Riscos de estouro <span class="badge yellow">atenção</span></div>
                <div class="value">3</div>
                <div class="hint">Dois limites por cliente e um por perfil técnico.</div>
                <div class="bar"><span style="width:38%"></span></div>
              </article>
              <article class="metric">
                <div class="label">Bloqueios preventivos <span class="badge green">ativos</span></div>
                <div class="value">11</div>
                <div class="hint">Ações externas exigem confirmação humana e motivo.</div>
                <div class="bar"><span style="width:88%"></span></div>
              </article>
            </div>

            <section class="panel" id="tablePanel">
              <div class="tabs" role="tablist">
                <button class="tab active" data-tab="matriz">Matriz de custos</button>
                <button class="tab" data-tab="config">Configuração</button>
                <button class="tab" data-tab="simulacao">Teste e dry-run</button>
                <button class="tab" data-tab="logs">Logs e auditoria</button>
                <button class="tab" data-tab="estados">Estados operacionais</button>
              </div>

              <div id="tab-matriz" class="tab-content">
                <div class="toolbar">
                  <div class="filters">
                    <input class="field" id="tableFilter" placeholder="Filtrar por integração..." />
                    <select class="select" id="statusFilter">
                      <option value="todos">Todos os status</option>
                      <option value="Ativa">Ativa</option>
                      <option value="Pendente">Pendente</option>
                      <option value="Atenção">Atenção</option>
                      <option value="Bloqueada">Bloqueada</option>
                    </select>
                    <select class="select" id="scopeFilter">
                      <option value="todos">Todos os escopos</option>
                      <option value="financeiro">Financeiro</option>
                      <option value="processos">Processos</option>
                      <option value="documentos">Documentos</option>
                      <option value="comunicacoes">Comunicações</option>
                    </select>
                  </div>
                  <div class="filters">
                    <button class="ghost-btn" id="clearFilterBtn">Limpar filtros</button>
                    <button class="ghost-btn" id="batchBtn">Ação em lote</button>
                  </div>
                </div>

                <div class="table-wrap">
                  <table aria-label="Matriz de custos e limites de integrações">
                    <thead>
                      <tr>
                        <th><input class="check" id="selectAll" type="checkbox" aria-label="Selecionar todos" /></th>
                        <th>Integração</th>
                        <th>Status</th>
                        <th>Responsável</th>
                        <th>Escopo</th>
                        <th>Permissão</th>
                        <th>Custo / limite</th>
                        <th>Último teste</th>
                        <th style="text-align:right">Ações</th>
                      </tr>
                    </thead>
                    <tbody id="integrationRows">
                      <tr data-name="Publicações judiciais" data-status="Ativa" data-scope="processos">
                        <td><input class="check row-check" type="checkbox" /></td>
                        <td>
                          <div class="integration">
                            <span class="logo-mini">PJ</span>
                            <div><strong>Publicações judiciais</strong><span>Fonte demo: diário e clipping</span></div>
                          </div>
                        </td>
                        <td><span class="badge green">Ativa</span></td>
                        <td>Maria Demo Oliveira</td>
                        <td>processos</td>
                        <td>Consulta + importação</td>
                        <td><span class="cost">R$ 1.240/mês</span><br><span class="muted">limite 80.000 eventos</span></td>
                        <td>22/06/2026 14:52</td>
                        <td>
                          <div class="row-actions">
                            <button class="icon-btn row-preview" title="Preview">↗</button>
                            <button class="icon-btn row-test" title="Testar">✓</button>
                            <button class="icon-btn row-edit" title="Editar">✎</button>
                          </div>
                        </td>
                      </tr>

                      <tr data-name="IA de documentos" data-status="Atenção" data-scope="documentos">
                        <td><input class="check row-check" type="checkbox" /></td>
                        <td>
                          <div class="integration">
                            <span class="logo-mini">IA</span>
                            <div><strong>IA de documentos</strong><span>Classificação, resumo e extração</span></div>
                          </div>
                        </td>
                        <td><span class="badge yellow">Atenção</span></td>
                        <td>João Exemplo Santos</td>
                        <td>documentos</td>
                        <td>Análise assistida</td>
                        <td><span class="cost">R$ 2.080/mês</span><br><span class="muted">limite 1.200.000 tokens</span></td>
                        <td>22/06/2026 13:11</td>
                        <td>
                          <div class="row-actions">
                            <button class="icon-btn row-preview" title="Preview">↗</button>
                            <button class="icon-btn row-test" title="Testar">✓</button>
                            <button class="icon-btn row-edit" title="Editar">✎</button>
                          </div>
                        </td>
                      </tr>

                      <tr data-name="E-mail transacional" data-status="Ativa" data-scope="comunicacoes">
                        <td><input class="check row-check" type="checkbox" /></td>
                        <td>
                          <div class="integration">
                            <span class="logo-mini">EM</span>
                            <div><strong>E-mail transacional</strong><span>Notificações e protocolos</span></div>
                          </div>
                        </td>
                        <td><span class="badge green">Ativa</span></td>
                        <td>Maria Demo Oliveira</td>
                        <td>comunicacoes</td>
                        <td>Envio restrito</td>
                        <td><span class="cost">R$ 390/mês</span><br><span class="muted">limite 25.000 envios</span></td>
                        <td>22/06/2026 12:43</td>
                        <td>
                          <div class="row-actions">
                            <button class="icon-btn row-preview" title="Preview">↗</button>
                            <button class="icon-btn row-test" title="Testar">✓</button>
                            <button class="icon-btn row-edit" title="Editar">✎</button>
                          </div>
                        </td>
                      </tr>

                      <tr data-name="ERP financeiro demo" data-status="Pendente" data-scope="financeiro">
                        <td><input class="check row-check" type="checkbox" /></td>
                        <td>
                          <div class="integration">
                            <span class="logo-mini">EF</span>
                            <div><strong>ERP financeiro demo</strong><span>Custas, boletos e conciliação</span></div>
                          </div>
                        </td>
                        <td><span class="badge purple">Pendente</span></td>
                        <td>João Exemplo Santos</td>
                        <td>financeiro</td>
                        <td>Leitura financeira</td>
                        <td><span class="cost">R$ 760/mês</span><br><span class="muted">aprovação exigida</span></td>
                        <td>pendente de teste</td>
                        <td>
                          <div class="row-actions">
                            <button class="icon-btn row-preview" title="Preview">↗</button>
                            <button class="icon-btn row-test" title="Testar">✓</button>
                            <button class="icon-btn row-edit" title="Editar">✎</button>
                          </div>
                        </td>
                      </tr>

                      <tr data-name="Cloud documents" data-status="Ativa" data-scope="documentos">
                        <td><input class="check row-check" type="checkbox" /></td>
                        <td>
                          <div class="integration">
                            <span class="logo-mini">CD</span>
                            <div><strong>Cloud documents</strong><span>Pastas, versões e anexos</span></div>
                          </div>
                        </td>
                        <td><span class="badge green">Ativa</span></td>
                        <td>Maria Demo Oliveira</td>
                        <td>documentos</td>
                        <td>Sincronização parcial</td>
                        <td><span class="cost">R$ 350/mês</span><br><span class="muted">limite 420 GB</span></td>
                        <td>22/06/2026 11:06</td>
                        <td>
                          <div class="row-actions">
                            <button class="icon-btn row-preview" title="Preview">↗</button>
                            <button class="icon-btn row-test" title="Testar">✓</button>
                            <button class="icon-btn row-edit" title="Editar">✎</button>
                          </div>
                        </td>
                      </tr>

                      <tr data-name="Consulta cadastral demo" data-status="Bloqueada" data-scope="processos">
                        <td><input class="check row-check" type="checkbox" /></td>
                        <td>
                          <div class="integration">
                            <span class="logo-mini">CC</span>
                            <div><strong>Consulta cadastral demo</strong><span>Validação de partes fictícias</span></div>
                          </div>
                        </td>
                        <td><span class="badge red">Bloqueada</span></td>
                        <td>João Exemplo Santos</td>
                        <td>processos</td>
                        <td>Consulta sensível</td>
                        <td><span class="cost">R$ 0/mês</span><br><span class="muted">segredo expirado</span></td>
                        <td>erro recuperável</td>
                        <td>
                          <div class="row-actions">
                            <button class="icon-btn row-preview" title="Preview">↗</button>
                            <button class="icon-btn row-test" title="Testar">✓</button>
                            <button class="icon-btn row-edit" title="Editar">✎</button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div class="state-box" id="noResultsState">
                  <h3>Filtro sem resultado</h3>
                  <p>Nenhuma integração combina com o filtro aplicado. A matriz permanece intacta; limpe os filtros para restaurar a visão operacional.</p>
                </div>
              </div>

              <div id="tab-config" class="tab-content hidden">
                <div class="panel-head">
                  <div>
                    <h2>Formulário de configuração de teto e bloqueio</h2>
                    <p>Alterações críticas exigem motivo, confirmação humana e registro no log.</p>
                  </div>
                  <span class="badge yellow">Aguardando aprovação ao salvar</span>
                </div>

                <div class="form-grid">
                  <div class="form-field">
                    <label>Integração</label>
                    <select id="configIntegration">
                      <option>IA de documentos</option>
                      <option>Publicações judiciais</option>
                      <option>ERP financeiro demo</option>
                      <option>Cloud documents</option>
                    </select>
                  </div>
                  <div class="form-field">
                    <label>Responsável técnico</label>
                    <select>
                      <option>João Exemplo Santos</option>
                      <option>Maria Demo Oliveira</option>
                    </select>
                  </div>
                  <div class="form-field">
                    <label>Teto financeiro mensal</label>
                    <input id="monthlyLimit" value="R$ 2.600,00" />
                  </div>
                  <div class="form-field">
                    <label>Limite operacional</label>
                    <input id="operationalLimit" value="1.200.000 tokens/mês" />
                  </div>
                  <div class="form-field">
                    <label>Escopo</label>
                    <select>
                      <option>Documentos: classificação, extração e resumo</option>
                      <option>Processos: consulta e captura</option>
                      <option>Financeiro: leitura e conciliação</option>
                    </select>
                  </div>
                  <div class="form-field">
                    <label>Permissão máxima</label>
                    <select>
                      <option>Análise assistida sem envio externo automático</option>
                      <option>Consulta + importação supervisionada</option>
                      <option>Leitura financeira sem alteração</option>
                    </select>
                  </div>
                  <div class="form-field">
                    <label>Segredo / certificado</label>
                    <input class="secret" value="sk-demo-••••-71F9 / cert-demo-••••-A1" />
                  </div>
                  <div class="form-field">
                    <label>Regra de bloqueio</label>
                    <select>
                      <option>Bloquear ao atingir 90% e pedir aprovação</option>
                      <option>Apenas alertar ao atingir 80%</option>
                      <option>Bloquear imediatamente em falha de segredo</option>
                    </select>
                  </div>
                  <div class="form-field full">
                    <label>Motivo da alteração</label>
                    <textarea id="changeReason">Ajuste preventivo para evitar estouro de custo em lote de documentos de Atlas Equipamentos Ltda. e Grupo Horizonte S.A.</textarea>
                  </div>
                </div>

                <div class="form-foot">
                  <div class="badges">
                    <span class="badge blue">Fonte: matriz de consumo LegalOS</span>
                    <span class="badge gold">Vínculo: Administração / Integrações</span>
                    <span class="badge purple">Auditoria obrigatória</span>
                  </div>
                  <div class="filters">
                    <button class="ghost-btn" id="testConfigBtn">Testar configuração</button>
                    <button class="gold-btn" id="saveConfigBtn">Salvar com aprovação</button>
                  </div>
                </div>

                <div class="state-box" id="savePendingState">
                  <h3>Alteração aguardando aprovação</h3>
                  <p>O novo teto foi registrado em modo pendente. Um sócio gestor precisa aprovar antes que a regra passe a bloquear consumo real. Auditoria simulada: LOG-ADM-162-20260622-1509.</p>
                </div>
              </div>

              <div id="tab-simulacao" class="tab-content hidden">
                <div class="panel-head">
                  <div>
                    <h2>Teste de integração e dry-run financeiro</h2>
                    <p>Simule impacto antes de gravar. Dry-run não consome API externa real.</p>
                  </div>
                  <button class="gold-btn" id="runDryBtn">Executar dry-run</button>
                </div>

                <div class="simulation">
                  <div class="sim-grid">
                    <div class="sim-card">
                      <span>Cenário</span>
                      <strong>Lote de 480 documentos</strong>
                    </div>
                    <div class="sim-card">
                      <span>Cliente demonstrativo</span>
                      <strong>Atlas Equipamentos Ltda.</strong>
                    </div>
                    <div class="sim-card">
                      <span>Estimativa incremental</span>
                      <strong>R$ 418,00</strong>
                    </div>
                  </div>

                  <div class="form-grid" style="padding:0">
                    <div class="form-field">
                      <label>Integração testada</label>
                      <select id="dryIntegration">
                        <option>IA de documentos</option>
                        <option>Publicações judiciais</option>
                        <option>E-mail transacional</option>
                      </select>
                    </div>
                    <div class="form-field">
                      <label>Volume simulado</label>
                      <input id="dryVolume" value="480 documentos / 320.000 tokens" />
                    </div>
                    <div class="form-field full">
                      <label>Parâmetros de segurança</label>
                      <textarea>Sem envio externo automático; sem anexos sensíveis; amostragem de Documento Demo; CPF/CNPJ demonstrativos; registro de fonte e versão do prompt interno.</textarea>
                    </div>
                  </div>

                  <div class="permission-wall">
                    A simulação pode estimar custo e limite, mas não autoriza uso real. Para ativar cobrança, é exigida confirmação humana, perfil Administrador ou Sócio gestor e log de aprovação.
                  </div>
                </div>

                <div class="state-box" id="dryRunState">
                  <h3>Dry-run concluído</h3>
                  <p>Resultado: custo estimado R$ 418,00; consumo projetado 86% do limite mensal; risco amarelo. Recomendação auditável: elevar teto temporário para R$ 2.900,00 ou dividir o lote em duas janelas.</p>
                </div>
              </div>

              <div id="tab-logs" class="tab-content hidden">
                <div class="toolbar">
                  <div>
                    <strong>Logs e auditoria</strong>
                    <p class="muted" style="margin:4px 0 0;font-size:12px">Eventos sensíveis com fonte, vínculo, status e responsável.</p>
                  </div>
                  <div class="filters">
                    <button class="ghost-btn" id="showErrorBtn">Ver erro recuperável</button>
                    <button class="ghost-btn" id="exportLogsBtn">Exportar logs</button>
                  </div>
                </div>

                <div class="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Data</th>
                        <th>Evento</th>
                        <th>Integração</th>
                        <th>Usuário</th>
                        <th>Status</th>
                        <th>Fonte / vínculo</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>22/06/2026 15:04</td>
                        <td>Simulação de limite executada</td>
                        <td>IA de documentos</td>
                        <td>Maria Demo Oliveira</td>
                        <td><span class="badge purple">Dry-run</span></td>
                        <td>ADM-162 / Documento Demo</td>
                      </tr>
                      <tr>
                        <td>22/06/2026 14:52</td>
                        <td>Teste de conexão concluído</td>
                        <td>Publicações judiciais</td>
                        <td>João Exemplo Santos</td>
                        <td><span class="badge green">OK</span></td>
                        <td>Conector demo / Publicação fictícia de 19/06/2026</td>
                      </tr>
                      <tr>
                        <td>22/06/2026 13:18</td>
                        <td>Bloqueio preventivo aplicado</td>
                        <td>Consulta cadastral demo</td>
                        <td>Sistema</td>
                        <td><span class="badge red">Segredo expirado</span></td>
                        <td>Secret vault demo / sk-demo-••••-22QZ</td>
                      </tr>
                      <tr>
                        <td>21/06/2026 18:06</td>
                        <td>Alteração de teto enviada para aprovação</td>
                        <td>ERP financeiro demo</td>
                        <td>Maria Demo Oliveira</td>
                        <td><span class="badge yellow">Aguardando aprovação</span></td>
                        <td>Financeiro / Grupo Horizonte S.A.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div class="state-box" id="errorState">
                  <h3>Erro recuperável identificado</h3>
                  <p>Consulta cadastral demo está bloqueada por segredo expirado. Ação sugerida: revogar segredo antigo, cadastrar novo segredo mascarado e executar teste supervisionado. Nenhuma chamada externa foi feita após o bloqueio.</p>
                </div>
              </div>

              <div id="tab-estados" class="tab-content hidden">
                <div class="panel-head">
                  <div>
                    <h2>Estados intermediários da tela</h2>
                    <p>Estados visuais acessíveis para inspeção funcional e QA.</p>
                  </div>
                  <div class="filters">
                    <button class="ghost-btn stateBtn" data-state="loadingDemo">Carregando</button>
                    <button class="ghost-btn stateBtn" data-state="emptyDemo">Vazio</button>
                    <button class="ghost-btn stateBtn" data-state="pendingDemo">Integração pendente</button>
                    <button class="ghost-btn stateBtn" data-state="noPermDemo">Sem permissão</button>
                  </div>
                </div>

                <div class="state-box show" id="loadingDemo">
                  <h3>Carregando / skeleton</h3>
                  <div class="skeleton-lines">
                    <div class="sk w88"></div>
                    <div class="sk w70"></div>
                    <div class="sk w45"></div>
                  </div>
                </div>

                <div class="state-box" id="emptyDemo">
                  <div class="empty-illustration">
                    <div>
                      <strong>Nenhum limite configurado</strong>
                      <span>Use “Adicionar integração” para criar a primeira regra de custo, escopo e bloqueio.</span>
                    </div>
                  </div>
                </div>

                <div class="state-box" id="pendingDemo">
                  <h3>Integração pendente</h3>
                  <p>ERP financeiro demo já possui segredo mascarado e escopo financeiro, mas ainda depende de aprovação de sócio gestor antes de consumir dados de cobrança.</p>
                </div>

                <div class="state-box" id="noPermDemo">
                  <div class="permission-wall">
                    Sem permissão para revogar integração financeira. Perfil atual: Responsável técnico. Permissão necessária: Administrador ou Sócio gestor com 2FA validado.
                  </div>
                </div>
              </div>
            </section>
          </section>

          <aside class="context">
            <section class="panel">
              <div class="panel-head">
                <div>
                  <h2>Preview lateral</h2>
                  <p id="previewSubtitle">Integração selecionada</p>
                </div>
                <span class="badge green" id="previewStatus">Ativa</span>
              </div>
              <div class="preview-body">
                <div class="preview-title">
                  <span class="logo-mini" id="previewLogo">IA</span>
                  <div>
                    <h3 id="previewName">IA de documentos</h3>
                    <p id="previewDesc">Classificação, resumo e extração</p>
                  </div>
                </div>

                <div class="kv">
                  <div><span>Responsável</span><strong id="previewOwner">João Exemplo Santos</strong></div>
                  <div><span>Escopo</span><strong id="previewScope">documentos</strong></div>
                  <div><span>Permissão</span><strong id="previewPerm">Análise assistida</strong></div>
                  <div><span>Custo atual</span><strong id="previewCost">R$ 2.080/mês</strong></div>
                  <div><span>Segredo</span><strong class="secret">sk-demo-••••-71F9</strong></div>
                  <div><span>Último teste</span><strong>22/06/2026 13:11</strong></div>
                </div>

                <div class="approval-card">
                  Risco operacional: consumo acima de 80% no mês. Fonte: matriz de consumo demonstrativa. Vínculo: Administração › Custos e limites.
                </div>

                <div class="filters">
                  <button class="ghost-btn" id="contextLogsBtn">Ver logs</button>
                  <button class="primary-btn" id="contextTestBtn">Testar</button>
                  <button class="danger-btn" id="revokeBtn">Revogar</button>
                </div>
              </div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <div>
                  <h2>Auditoria recente</h2>
                  <p>Últimos eventos sensíveis</p>
                </div>
              </div>
              <div class="preview-body">
                <ul class="audit-list">
                  <li class="purple">Dry-run executado por Maria Demo Oliveira às 15:04 com custo estimado e sem chamada externa real.</li>
                  <li class="gold">Limite de IA de documentos revisado em modo pendente, aguardando aprovação humana.</li>
                  <li class="red">Segredo expirado bloqueou Consulta cadastral demo antes de qualquer consumo externo.</li>
                  <li>Teste de publicações judiciais validou fonte fictícia de 19/06/2026.</li>
                </ul>
              </div>
              <div class="ai-box">
                <strong>IA contextual auditável</strong>
                <p>Recomendação: separar limites por cliente demonstrativo e por tipo de tarefa. O maior risco de custo está em lotes de documentos com reprocessamento automático.</p>
                <button class="ghost-btn" id="aiExplainBtn">Abrir explicação da IA</button>
              </div>
            </section>
          </aside>
        </section>
      </div>
    </main>
  </div>

  <div class="batch-bar" id="batchBar">
    <div>
      <strong id="batchCount">0 integrações selecionadas</strong>
      <div class="muted" style="font-size:12px;margin-top:3px">Ação em lote exige confirmação e gera log de auditoria.</div>
    </div>
    <div class="batch-actions">
      <button class="ghost-btn" id="batchTest">Testar selecionadas</button>
      <button class="gold-btn" id="batchSimulate">Simular custo</button>
      <button class="danger-btn" id="batchRevoke">Revogar selecionadas</button>
    </div>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer" aria-hidden="true">
    <div class="drawer-head">
      <div>
        <h2 id="drawerTitle">Adicionar integração</h2>
        <p id="drawerSubtitle">Configure escopo, responsável, segredo mascarado, limite financeiro e aprovação.</p>
      </div>
      <button class="close-btn" id="closeDrawer">×</button>
    </div>
    <div class="drawer-body" id="drawerBody">
      <div class="form-grid" style="padding:0">
        <div class="form-field">
          <label>Nome da integração</label>
          <input value="Conector de custas demo" />
        </div>
        <div class="form-field">
          <label>Status inicial</label>
          <select>
            <option>Integração pendente</option>
            <option>Ativa após aprovação</option>
            <option>Bloqueada até teste</option>
          </select>
        </div>
        <div class="form-field">
          <label>Responsável</label>
          <select>
            <option>Maria Demo Oliveira</option>
            <option>João Exemplo Santos</option>
          </select>
        </div>
        <div class="form-field">
          <label>Escopo</label>
          <select>
            <option>Financeiro: custas e boletos</option>
            <option>Processos: consulta e captura</option>
            <option>Documentos: leitura e versão</option>
          </select>
        </div>
        <div class="form-field">
          <label>Permissão</label>
          <select>
            <option>Leitura sem alteração</option>
            <option>Consulta + importação</option>
            <option>Envio supervisionado</option>
          </select>
        </div>
        <div class="form-field">
          <label>Teto mensal</label>
          <input value="R$ 900,00" />
        </div>
        <div class="form-field full">
          <label>Segredo ou certificado mascarado</label>
          <input class="secret" value="secret-demo-••••-K92P / certificado-demo-••••-A1" />
        </div>
        <div class="form-field full">
          <label>Justificativa administrativa</label>
          <textarea>Integração demonstrativa para testar custos, limites e logs vinculados a Contrato Demo e Documento Demo.</textarea>
        </div>
      </div>

      <div class="approval-card">
        Ao salvar, a integração ficará em “Aguardando aprovação”. Nenhum consumo real será iniciado sem confirmação humana e 2FA simulado.
      </div>
    </div>
    <div class="drawer-foot">
      <button class="ghost-btn" id="drawerDryRun">Executar dry-run</button>
      <button class="gold-btn" id="drawerSave">Salvar pendente</button>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop"></div>
  <section class="modal" id="confirmModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-head">
      <div>
        <h2 id="modalTitle">Confirmar ação crítica</h2>
        <p id="modalSubtitle">Revogar ou alterar limites pode afetar rotinas financeiras, documentos e automações.</p>
      </div>
      <button class="close-btn" id="closeModal">×</button>
    </div>
    <div class="modal-body">
      <div class="permission-wall" id="modalRisk">
        Ação sensível: exige perfil Administrador ou Sócio gestor, 2FA validado e motivo registrado.
      </div>
      <div class="form-field">
        <label>Digite CONFIRMAR para prosseguir</label>
        <input id="confirmInput" placeholder="CONFIRMAR" />
      </div>
      <div class="form-field">
        <label>Motivo auditável</label>
        <textarea id="criticalReason">Revogação preventiva de integração demonstrativa por limite, custo ou segredo expirado.</textarea>
      </div>
    </div>
    <div class="modal-foot">
      <button class="ghost-btn" id="cancelModal">Cancelar</button>
      <button class="danger-btn" id="confirmCritical">Confirmar e registrar log</button>
    </div>
  </section>

  <nav class="mobile-bottom" aria-label="Navegação compacta">
    <button><strong>⌂</strong>Início</button>
    <button><strong>⌕</strong>Busca</button>
    <button><strong>⚙</strong>Admin</button>
    <button><strong>IA</strong>Assistente</button>
  </nav>

  <div class="toast-area" id="toastArea"></div>

  <script>
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    const drawer = $("#drawer");
    const drawerBackdrop = $("#drawerBackdrop");
    const modal = $("#confirmModal");
    const modalBackdrop = $("#modalBackdrop");
    const toastArea = $("#toastArea");
    const sidebar = $("#sidebar");

    const integrationData = {
      "Publicações judiciais": {
        logo:"PJ",
        desc:"Fonte demo: diário e clipping",
        status:"Ativa",
        statusClass:"green",
        owner:"Maria Demo Oliveira",
        scope:"processos",
        perm:"Consulta + importação",
        cost:"R$ 1.240/mês",
        test:"22/06/2026 14:52"
      },
      "IA de documentos": {
        logo:"IA",
        desc:"Classificação, resumo e extração",
        status:"Atenção",
        statusClass:"yellow",
        owner:"João Exemplo Santos",
        scope:"documentos",
        perm:"Análise assistida",
        cost:"R$ 2.080/mês",
        test:"22/06/2026 13:11"
      },
      "E-mail transacional": {
        logo:"EM",
        desc:"Notificações e protocolos",
        status:"Ativa",
        statusClass:"green",
        owner:"Maria Demo Oliveira",
        scope:"comunicacoes",
        perm:"Envio restrito",
        cost:"R$ 390/mês",
        test:"22/06/2026 12:43"
      },
      "ERP financeiro demo": {
        logo:"EF",
        desc:"Custas, boletos e conciliação",
        status:"Pendente",
        statusClass:"purple",
        owner:"João Exemplo Santos",
        scope:"financeiro",
        perm:"Leitura financeira",
        cost:"R$ 760/mês",
        test:"pendente de teste"
      },
      "Cloud documents": {
        logo:"CD",
        desc:"Pastas, versões e anexos",
        status:"Ativa",
        statusClass:"green",
        owner:"Maria Demo Oliveira",
        scope:"documentos",
        perm:"Sincronização parcial",
        cost:"R$ 350/mês",
        test:"22/06/2026 11:06"
      },
      "Consulta cadastral demo": {
        logo:"CC",
        desc:"Validação de partes fictícias",
        status:"Bloqueada",
        statusClass:"red",
        owner:"João Exemplo Santos",
        scope:"processos",
        perm:"Consulta sensível",
        cost:"R$ 0/mês",
        test:"erro recuperável"
      }
    };

    function toast(message){
      const el = document.createElement("div");
      el.className = "toast";
      el.textContent = message;
      toastArea.appendChild(el);
      setTimeout(() => {
        el.style.opacity = "0";
        el.style.transform = "translateY(10px)";
        setTimeout(() => el.remove(), 260);
      }, 3200);
    }

    function openDrawer(title, subtitle, mode){
      $("#drawerTitle").textContent = title;
      $("#drawerSubtitle").textContent = subtitle;
      drawer.classList.add("open");
      drawerBackdrop.classList.add("open");
      drawer.setAttribute("aria-hidden","false");

      if(mode === "logs"){
        $("#drawerBody").innerHTML = `
          <div class="approval-card">Fonte: Administração › Custos e limites de integrações. Vínculo: integração selecionada. Status: leitura auditável.</div>
          <ul class="audit-list">
            <li class="purple">22/06/2026 15:04 — Dry-run de custo executado por Maria Demo Oliveira.</li>
            <li class="gold">22/06/2026 14:58 — Teto financeiro revisado e enviado para aprovação.</li>
            <li>22/06/2026 13:11 — Teste de conexão sem chamada externa real.</li>
            <li class="red">21/06/2026 20:37 — Tentativa bloqueada por regra de permissão.</li>
          </ul>
        `;
      }

      if(mode === "ai"){
        $("#drawerBody").innerHTML = `
          <div class="approval-card">Explicação auditável da IA contextual. Esta análise é assistiva, não executa alteração e não substitui aprovação humana.</div>
          <div class="sim-grid">
            <div class="sim-card"><span>Risco principal</span><strong>Reprocessamento</strong></div>
            <div class="sim-card"><span>Causa provável</span><strong>Lotes grandes</strong></div>
            <div class="sim-card"><span>Ação segura</span><strong>Dry-run prévio</strong></div>
          </div>
          <p class="muted" style="line-height:1.55">A recomendação deriva dos logs demonstrativos de uso de IA de documentos, publicações e cloud documents. O sistema sugere separar limites por cliente, tipo de tarefa e janela operacional para impedir consumo silencioso.</p>
        `;
      }

      if(mode === "test"){
        $("#drawerBody").innerHTML = `
          <div class="approval-card">Teste supervisionado iniciado em ambiente demonstrativo. Nenhuma API externa real será chamada.</div>
          <div class="skeleton-lines">
            <div class="sk w88"></div>
            <div class="sk w70"></div>
            <div class="sk w45"></div>
          </div>
          <div class="state-box show">
            <h3>Resultado preliminar</h3>
            <p>Credencial mascarada reconhecida; permissão compatível; limite financeiro aplicável; auditoria LOG-TEST-ADM-162 preparada.</p>
          </div>
        `;
      }
    }

    function closeDrawer(){
      drawer.classList.remove("open");
      drawerBackdrop.classList.remove("open");
      drawer.setAttribute("aria-hidden","true");
      resetDrawerBody();
    }

    function resetDrawerBody(){
      $("#drawerBody").innerHTML = `
        <div class="form-grid" style="padding:0">
          <div class="form-field">
            <label>Nome da integração</label>
            <input value="Conector de custas demo" />
          </div>
          <div class="form-field">
            <label>Status inicial</label>
            <select>
              <option>Integração pendente</option>
              <option>Ativa após aprovação</option>
              <option>Bloqueada até teste</option>
            </select>
          </div>
          <div class="form-field">
            <label>Responsável</label>
            <select>
              <option>Maria Demo Oliveira</option>
              <option>João Exemplo Santos</option>
            </select>
          </div>
          <div class="form-field">
            <label>Escopo</label>
            <select>
              <option>Financeiro: custas e boletos</option>
              <option>Processos: consulta e captura</option>
              <option>Documentos: leitura e versão</option>
            </select>
          </div>
          <div class="form-field">
            <label>Permissão</label>
            <select>
              <option>Leitura sem alteração</option>
              <option>Consulta + importação</option>
              <option>Envio supervisionado</option>
            </select>
          </div>
          <div class="form-field">
            <label>Teto mensal</label>
            <input value="R$ 900,00" />
          </div>
          <div class="form-field full">
            <label>Segredo ou certificado mascarado</label>
            <input class="secret" value="secret-demo-••••-K92P / certificado-demo-••••-A1" />
          </div>
          <div class="form-field full">
            <label>Justificativa administrativa</label>
            <textarea>Integração demonstrativa para testar custos, limites e logs vinculados a Contrato Demo e Documento Demo.</textarea>
          </div>
        </div>
        <div class="approval-card">
          Ao salvar, a integração ficará em “Aguardando aprovação”. Nenhum consumo real será iniciado sem confirmação humana e 2FA simulado.
        </div>
      `;
    }

    function openModal(title, subtitle){
      $("#modalTitle").textContent = title;
      $("#modalSubtitle").textContent = subtitle;
      $("#confirmInput").value = "";
      modal.classList.add("open");
      modalBackdrop.classList.add("open");
    }

    function closeModal(){
      modal.classList.remove("open");
      modalBackdrop.classList.remove("open");
    }

    function selectPreview(row){
      $$("tbody tr").forEach(r => r.classList.remove("selected-row"));
      row.classList.add("selected-row");
      const name = row.dataset.name;
      const data = integrationData[name];
      if(!data) return;
      $("#previewLogo").textContent = data.logo;
      $("#previewName").textContent = name;
      $("#previewDesc").textContent = data.desc;
      $("#previewOwner").textContent = data.owner;
      $("#previewScope").textContent = data.scope;
      $("#previewPerm").textContent = data.perm;
      $("#previewCost").textContent = data.cost;
      $("#previewStatus").className = "badge " + data.statusClass;
      $("#previewStatus").textContent = data.status;
      $("#previewSubtitle").textContent = "Último teste: " + data.test;
    }

    function updateBatch(){
      const count = $$(".row-check:checked").length;
      $("#batchCount").textContent = count + (count === 1 ? " integração selecionada" : " integrações selecionadas");
      $("#batchBar").classList.toggle("show", count > 0);
    }

    function filterTable(){
      const text = $("#tableFilter").value.toLowerCase().trim();
      const status = $("#statusFilter").value;
      const scope = $("#scopeFilter").value;
      let visible = 0;

      $$("#integrationRows tr").forEach(row => {
        const matchText = row.dataset.name.toLowerCase().includes(text);
        const matchStatus = status === "todos" || row.dataset.status === status;
        const matchScope = scope === "todos" || row.dataset.scope === scope;
        const show = matchText && matchStatus && matchScope;
        row.classList.toggle("hidden", !show);
        if(show) visible++;
      });

      $("#noResultsState").classList.toggle("show", visible === 0);
    }

    $$(".tab").forEach(tab => {
      tab.addEventListener("click", () => {
        $$(".tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        $$(".tab-content").forEach(content => content.classList.add("hidden"));
        $("#tab-" + tab.dataset.tab).classList.remove("hidden");
      });
    });

    $$("#integrationRows tr").forEach(row => {
      row.addEventListener("click", e => {
        if(e.target.closest("button") || e.target.closest("input")) return;
        selectPreview(row);
      });
    });

    $$(".row-preview").forEach(btn => {
      btn.addEventListener("click", e => {
        const row = e.target.closest("tr");
        selectPreview(row);
        openDrawer("Detalhe da integração", "Fonte, vínculo, status, custo, permissão e auditoria da integração selecionada.", "logs");
      });
    });

    $$(".row-test").forEach(btn => {
      btn.addEventListener("click", e => {
        const row = e.target.closest("tr");
        selectPreview(row);
        openDrawer("Teste supervisionado", "Validação de segredo, escopo, permissão e limite sem chamada externa real.", "test");
      });
    });

    $$(".row-edit").forEach(btn => {
      btn.addEventListener("click", e => {
        const row = e.target.closest("tr");
        selectPreview(row);
        openDrawer("Editar integração", "Alterações críticas entram em aprovação e ficam registradas na auditoria.", "add");
      });
    });

    $$(".row-check").forEach(chk => chk.addEventListener("change", updateBatch));

    $("#selectAll").addEventListener("change", e => {
      $$(".row-check").forEach(chk => {
        if(!chk.closest("tr").classList.contains("hidden")){
          chk.checked = e.target.checked;
        }
      });
      updateBatch();
    });

    $("#tableFilter").addEventListener("input", filterTable);
    $("#statusFilter").addEventListener("change", filterTable);
    $("#scopeFilter").addEventListener("change", filterTable);

    $("#clearFilterBtn").addEventListener("click", () => {
      $("#tableFilter").value = "";
      $("#statusFilter").value = "todos";
      $("#scopeFilter").value = "todos";
      filterTable();
    });

    $("#addIntegrationBtn").addEventListener("click", () => openDrawer("Adicionar integração", "Configure escopo, responsável, segredo mascarado, custo e aprovação.", "add"));
    $("#newBtn").addEventListener("click", () => openDrawer("Novo item administrativo", "Crie uma integração, política de custo ou regra de bloqueio.", "add"));
    $("#simulateBtn").addEventListener("click", () => {
      $$(".tab").find(t => t.dataset.tab === "simulacao").click();
      $("#dryRunState").classList.add("show");
    });

    $("#exportAuditBtn").addEventListener("click", () => openDrawer("Exportação de auditoria", "Pacote demonstrativo com logs, fontes e vínculos da tela ADM-162.", "logs"));
    $("#exportLogsBtn").addEventListener("click", () => openDrawer("Logs exportáveis", "Auditoria pronta para revisão interna, sem download real nesta tela demo.", "logs"));
    $("#contextLogsBtn").addEventListener("click", () => openDrawer("Logs da integração selecionada", "Eventos recentes com fonte, vínculo, status e responsável.", "logs"));
    $("#contextTestBtn").addEventListener("click", () => openDrawer("Teste da integração selecionada", "Validação supervisionada de segredo, limite e permissão.", "test"));
    $("#aiExplainBtn").addEventListener("click", () => openDrawer("Explicação da IA contextual", "Raciocínio assistivo registrado e auditável.", "ai"));
    $("#aiBtn").addEventListener("click", () => openDrawer("IA contextual", "Análise de custo, risco e reprocessamento com trilha de auditoria.", "ai"));

    $("#revokeBtn").addEventListener("click", () => openModal("Revogar integração", "A revogação bloqueia uso, automações e consumo financeiro desta integração."));
    $("#batchRevoke").addEventListener("click", () => openModal("Revogar integrações selecionadas", "Ação em lote exige confirmação humana e motivo auditável."));
    $("#batchBtn").addEventListener("click", () => {
      $$(".row-check").forEach((chk, index) => {
        if(index < 2) chk.checked = true;
      });
      updateBatch();
    });
    $("#batchTest").addEventListener("click", () => openDrawer("Teste em lote", "Validação coletiva das integrações selecionadas, sem chamadas externas reais.", "test"));
    $("#batchSimulate").addEventListener("click", () => {
      $$(".tab").find(t => t.dataset.tab === "simulacao").click();
      $("#dryRunState").classList.add("show");
      toast("Simulação em lote aberta na aba de dry-run.");
    });

    $("#testConfigBtn").addEventListener("click", () => openDrawer("Teste da configuração", "Conferência de limite, segredo, escopo e permissão antes de salvar.", "test"));
    $("#saveConfigBtn").addEventListener("click", () => {
      $("#savePendingState").classList.add("show");
      openModal("Confirmar envio para aprovação", "Salvar limite financeiro cria pendência auditável para sócio gestor.");
    });

    $("#runDryBtn").addEventListener("click", () => $("#dryRunState").classList.add("show"));
    $("#showErrorBtn").addEventListener("click", () => $("#errorState").classList.add("show"));
    $("#drawerDryRun").addEventListener("click", () => {
      closeDrawer();
      $$(".tab").find(t => t.dataset.tab === "simulacao").click();
      $("#dryRunState").classList.add("show");
    });
    $("#drawerSave").addEventListener("click", () => {
      closeDrawer();
      openModal("Salvar integração pendente", "A nova integração ficará pendente até aprovação humana e 2FA simulado.");
    });

    $$(".stateBtn").forEach(btn => {
      btn.addEventListener("click", () => {
        ["loadingDemo","emptyDemo","pendingDemo","noPermDemo"].forEach(id => $("#" + id).classList.remove("show"));
        $("#" + btn.dataset.state).classList.add("show");
      });
    });

    $("#confirmCritical").addEventListener("click", () => {
      const ok = $("#confirmInput").value.trim().toUpperCase() === "CONFIRMAR";
      if(!ok){
        $("#modalRisk").textContent = "Confirmação inválida. Digite CONFIRMAR para registrar a ação crítica.";
        return;
      }
      closeModal();
      toast("Ação crítica registrada em auditoria simulada: LOG-ADM-162-20260622-1512.");
    });

    $("#closeDrawer").addEventListener("click", closeDrawer);
    drawerBackdrop.addEventListener("click", closeDrawer);
    $("#closeModal").addEventListener("click", closeModal);
    $("#cancelModal").addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", closeModal);

    $("#menuBtn").addEventListener("click", () => sidebar.classList.toggle("open"));

    $("#notifyBtn").addEventListener("click", () => openDrawer("Notificações administrativas", "Alertas de limite, segredo expirado, aprovação pendente e teste falho.", "logs"));
    $("#queueBtn").addEventListener("click", () => openDrawer("Fila de automações", "Rotinas aguardando permissão por custo, limite ou integração pendente.", "logs"));
    $("#healthBtn").addEventListener("click", () => openDrawer("Status das integrações", "Resumo de saúde operacional com custos, limites e bloqueios.", "logs"));

    let seconds = 5142;
    setInterval(() => {
      seconds++;
      const h = String(Math.floor(seconds / 3600)).padStart(2,"0");
      const m = String(Math.floor((seconds % 3600) / 60)).padStart(2,"0");
      const s = String(seconds % 60).padStart(2,"0");
      $("#timer").textContent = `${h}:${m}:${s}`;
    }, 1000);

    selectPreview($$("#integrationRows tr")[1]);
  </script>
</body>
</html>
```
