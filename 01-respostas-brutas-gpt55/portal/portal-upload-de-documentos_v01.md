URL: https://chatgpt.com/c/6a397f0d-90ac-83e9-bca8-f57c78f40244
TITLE: Upload de documentos
NUMBER: 168
SLUG: portal-upload-de-documentos

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>LegalOS - Upload de documentos</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0a1628;
      --panel:#101c2d;
      --panel-2:#132238;
      --panel-3:#0d192a;
      --line:rgba(255,255,255,.10);
      --line-2:rgba(255,255,255,.16);
      --text:#edf4ff;
      --muted:#93a4ba;
      --muted-2:#687a92;
      --gold:#c7a34b;
      --gold-2:#e0c372;
      --blue:#4f9cff;
      --blue-2:#77b8ff;
      --green:#48d597;
      --yellow:#f5c451;
      --red:#ff6b6b;
      --purple:#ad7cff;
      --shadow:0 18px 50px rgba(0,0,0,.35);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:278px;
      --topbar:72px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      font-family:var(--font);
      background:
        radial-gradient(circle at 18% 8%, rgba(79,156,255,.11), transparent 32%),
        radial-gradient(circle at 78% 4%, rgba(199,163,75,.10), transparent 34%),
        linear-gradient(135deg, #060d18 0%, #091426 48%, #060b13 100%);
      color:var(--text);
      overflow-x:hidden;
    }

    button,input,textarea,select{font:inherit}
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
      background:linear-gradient(180deg, rgba(12,24,40,.98), rgba(6,13,24,.98));
      border-right:1px solid var(--line);
      padding:18px 16px;
      z-index:30;
      display:flex;
      flex-direction:column;
      gap:16px;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:8px 8px 14px;
      border-bottom:1px solid var(--line);
    }

    .brand-mark{
      width:38px;height:38px;border-radius:13px;
      background:linear-gradient(135deg, rgba(199,163,75,.95), rgba(79,156,255,.70));
      box-shadow:0 10px 28px rgba(199,163,75,.18);
      display:grid;place-items:center;
      color:#091426;font-weight:900;letter-spacing:-.05em;
    }

    .brand strong{display:block;font-size:15px;letter-spacing:.02em}
    .brand span{display:block;font-size:12px;color:var(--muted);margin-top:2px}

    .portal-chip{
      margin:0 6px;
      border:1px solid rgba(199,163,75,.22);
      background:rgba(199,163,75,.07);
      color:#f2dfaa;
      border-radius:14px;
      padding:10px 12px;
      font-size:12px;
      line-height:1.35;
    }

    .nav{
      display:flex;
      flex-direction:column;
      gap:4px;
      overflow:auto;
      padding-right:4px;
    }

    .nav-section{
      color:var(--muted-2);
      text-transform:uppercase;
      font-size:10px;
      letter-spacing:.12em;
      margin:14px 10px 6px;
    }

    .nav-item{
      min-height:38px;
      display:flex;align-items:center;gap:10px;
      padding:9px 10px;
      border-radius:12px;
      color:#b9c6d8;
      font-size:13px;
      border:1px solid transparent;
    }

    .nav-item:hover{background:rgba(255,255,255,.04);color:#fff}
    .nav-item.active{
      background:linear-gradient(90deg, rgba(199,163,75,.18), rgba(79,156,255,.08));
      border-color:rgba(199,163,75,.22);
      color:#fff;
    }

    .nav-ico{
      width:22px;height:22px;border-radius:8px;
      display:grid;place-items:center;
      background:rgba(255,255,255,.06);
      color:var(--gold-2);
      font-size:12px;
      flex:0 0 auto;
    }

    .sidebar-footer{
      margin-top:auto;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:12px;
    }

    .sidebar-footer .mini-title{font-size:12px;color:#dce8f8;font-weight:700}
    .sidebar-footer .mini-text{font-size:11px;color:var(--muted);line-height:1.45;margin-top:5px}

    .main{
      grid-column:2;
      min-width:0;
      padding-top:var(--topbar);
    }

    .topbar{
      position:fixed;
      left:var(--sidebar);
      right:0;
      top:0;
      height:var(--topbar);
      background:rgba(7,17,31,.86);
      border-bottom:1px solid var(--line);
      backdrop-filter:blur(18px);
      z-index:25;
      display:flex;
      align-items:center;
      gap:14px;
      padding:14px 22px;
    }

    .mobile-menu{
      display:none;
      width:40px;height:40px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.05);
      color:#fff;border-radius:12px;
    }

    .search{
      flex:1;
      min-width:140px;
      display:flex;align-items:center;gap:10px;
      height:42px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:14px;
      padding:0 13px;
    }

    .search input{
      width:100%;
      border:0;outline:0;background:transparent;color:var(--text);
      font-size:13px;
    }

    .search input::placeholder{color:#75869c}

    .top-actions{display:flex;align-items:center;gap:10px;white-space:nowrap}

    .pill-btn,.primary-btn,.ghost-btn,.danger-btn{
      border:1px solid var(--line);
      border-radius:13px;
      height:40px;
      padding:0 13px;
      color:#e8f1ff;
      background:rgba(255,255,255,.05);
      display:inline-flex;align-items:center;justify-content:center;gap:8px;
      font-size:12px;
      transition:.18s ease;
    }

    .pill-btn:hover,.ghost-btn:hover{border-color:rgba(255,255,255,.22);background:rgba(255,255,255,.075)}
    .primary-btn{
      background:linear-gradient(135deg, rgba(199,163,75,.98), rgba(166,126,38,.98));
      color:#091426;
      border-color:rgba(255,232,156,.3);
      font-weight:800;
      box-shadow:0 12px 30px rgba(199,163,75,.18);
    }
    .primary-btn:hover{filter:brightness(1.05)}
    .danger-btn{background:rgba(255,107,107,.11);border-color:rgba(255,107,107,.22);color:#ffd7d7}

    .timer{
      color:#d9e7f8;
      border-color:rgba(79,156,255,.25);
      background:rgba(79,156,255,.08);
    }

    .avatar{
      width:38px;height:38px;border-radius:50%;
      background:linear-gradient(135deg, #203656, #0e1b2f);
      border:1px solid rgba(255,255,255,.12);
      display:grid;place-items:center;
      font-weight:800;color:#f3dd9b;font-size:12px;
    }

    .content{
      padding:22px;
      max-width:1680px;
      margin:0 auto;
    }

    .breadcrumb{
      color:var(--muted);
      font-size:12px;
      display:flex;gap:8px;align-items:center;
      margin-bottom:14px;
      flex-wrap:wrap;
    }

    .page-header{
      display:grid;
      grid-template-columns:1fr auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }

    .title-wrap h1{
      margin:0;
      font-size:28px;
      letter-spacing:-.035em;
      line-height:1.1;
    }

    .title-wrap p{
      margin:8px 0 0;
      color:var(--muted);
      font-size:13px;
      max-width:900px;
      line-height:1.55;
    }

    .badges{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      margin-top:13px;
    }

    .badge{
      display:inline-flex;align-items:center;gap:7px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:#dbe7f7;
      border-radius:999px;
      padding:7px 10px;
      font-size:11px;
      font-weight:650;
    }

    .badge.gold{border-color:rgba(199,163,75,.26);background:rgba(199,163,75,.09);color:#f5df9d}
    .badge.blue{border-color:rgba(79,156,255,.28);background:rgba(79,156,255,.09);color:#cbe4ff}
    .badge.green{border-color:rgba(72,213,151,.26);background:rgba(72,213,151,.09);color:#c8ffe6}
    .badge.yellow{border-color:rgba(245,196,81,.28);background:rgba(245,196,81,.10);color:#ffe6a6}
    .badge.red{border-color:rgba(255,107,107,.28);background:rgba(255,107,107,.10);color:#ffd0d0}
    .badge.purple{border-color:rgba(173,124,255,.28);background:rgba(173,124,255,.10);color:#e4d5ff}

    .header-actions{
      display:flex;
      gap:10px;
      align-items:center;
      justify-content:flex-end;
      flex-wrap:wrap;
    }

    .portal-layout{
      display:grid;
      grid-template-columns:minmax(0,1.45fr) 400px;
      gap:18px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg, rgba(19,34,56,.92), rgba(13,25,42,.92));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
    }

    .panel.flat{box-shadow:none;background:rgba(255,255,255,.035)}
    .panel-head{
      padding:16px 16px 12px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px;
    }

    .panel-title{
      margin:0;
      font-size:14px;
      letter-spacing:-.01em;
      display:flex;align-items:center;gap:9px;
    }

    .panel-sub{
      margin:5px 0 0;
      color:var(--muted);
      font-size:12px;
      line-height:1.45;
    }

    .panel-body{padding:16px}

    .grid-cards{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:18px;
    }

    .summary-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:16px;
      padding:14px;
      min-height:112px;
    }

    .summary-card .label{
      color:var(--muted);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
    }

    .summary-card .value{
      margin-top:8px;
      font-size:15px;
      font-weight:800;
      letter-spacing:-.02em;
      line-height:1.25;
    }

    .summary-card .meta{
      margin-top:8px;
      color:var(--muted);
      font-size:12px;
      line-height:1.35;
    }

    .security-banner{
      border:1px solid rgba(72,213,151,.22);
      background:linear-gradient(135deg, rgba(72,213,151,.10), rgba(79,156,255,.06));
      border-radius:18px;
      padding:14px;
      display:grid;
      grid-template-columns:34px 1fr auto;
      gap:12px;
      align-items:center;
      margin-bottom:18px;
    }

    .security-icon{
      width:34px;height:34px;border-radius:12px;
      background:rgba(72,213,151,.14);
      display:grid;place-items:center;
      color:#c8ffe6;
      border:1px solid rgba(72,213,151,.24);
    }

    .security-banner strong{font-size:13px;display:block}
    .security-banner span{font-size:12px;color:var(--muted);line-height:1.45;display:block;margin-top:3px}

    .tabs{
      display:flex;
      gap:6px;
      flex-wrap:wrap;
      border-bottom:1px solid var(--line);
      padding:0 16px;
    }

    .tab{
      border:0;
      background:transparent;
      color:var(--muted);
      padding:13px 10px;
      font-size:12px;
      border-bottom:2px solid transparent;
    }

    .tab.active{
      color:#fff;
      border-bottom-color:var(--gold);
    }

    .tab-content{display:none}
    .tab-content.active{display:block}

    .upload-zone{
      border:1px dashed rgba(199,163,75,.45);
      background:linear-gradient(135deg, rgba(199,163,75,.08), rgba(79,156,255,.055));
      border-radius:20px;
      padding:20px;
      display:grid;
      grid-template-columns:1fr auto;
      gap:18px;
      align-items:center;
      margin-bottom:16px;
    }

    .upload-zone.drag{
      background:linear-gradient(135deg, rgba(199,163,75,.16), rgba(79,156,255,.12));
      border-color:rgba(224,195,114,.78);
    }

    .upload-copy h2{
      margin:0;
      font-size:18px;
      letter-spacing:-.025em;
    }

    .upload-copy p{
      margin:7px 0 0;
      color:var(--muted);
      font-size:13px;
      line-height:1.55;
    }

    .allowed{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      margin-top:12px;
    }

    .allowed span{
      font-size:11px;
      color:#cfdbed;
      border:1px solid var(--line);
      border-radius:999px;
      padding:6px 8px;
      background:rgba(255,255,255,.04);
    }

    .upload-big{
      width:118px;height:118px;
      border-radius:22px;
      border:1px solid rgba(255,255,255,.14);
      display:grid;place-items:center;
      background:rgba(255,255,255,.055);
      color:#f1d887;
      font-size:36px;
      box-shadow:inset 0 1px 0 rgba(255,255,255,.05);
    }

    .toolbar{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      flex-wrap:wrap;
      margin-bottom:12px;
    }

    .filters{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      align-items:center;
    }

    .filter-input,.filter-select{
      height:38px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#dce8f8;
      border-radius:12px;
      padding:0 11px;
      outline:0;
      font-size:12px;
    }

    .filter-input{min-width:240px}
    .filter-select option{background:#0d192a;color:#fff}

    .table-wrap{
      overflow:auto;
      border:1px solid var(--line);
      border-radius:16px;
    }

    table{
      width:100%;
      min-width:840px;
      border-collapse:collapse;
    }

    th,td{
      padding:12px 12px;
      border-bottom:1px solid var(--line);
      text-align:left;
      font-size:12px;
      vertical-align:middle;
    }

    th{
      color:#9cafc6;
      font-weight:700;
      background:rgba(255,255,255,.035);
      position:sticky;
      top:0;
      z-index:2;
    }

    tr:hover td{background:rgba(255,255,255,.025)}
    tr.selected td{background:rgba(79,156,255,.075)}
    tr:last-child td{border-bottom:0}

    .doc-cell{
      display:flex;align-items:center;gap:10px;
      min-width:220px;
    }

    .doc-icon{
      width:34px;height:34px;border-radius:11px;
      display:grid;place-items:center;
      background:rgba(79,156,255,.10);
      color:#bdddff;
      border:1px solid rgba(79,156,255,.18);
      flex:0 0 auto;
    }

    .doc-name{font-weight:750;color:#edf4ff}
    .doc-meta{font-size:11px;color:var(--muted);margin-top:2px}

    .action-inline{
      display:flex;gap:7px;align-items:center;flex-wrap:wrap;
    }

    .mini-btn{
      height:30px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#dce8f8;
      border-radius:10px;
      padding:0 9px;
      font-size:11px;
      display:inline-flex;align-items:center;gap:6px;
    }

    .mini-btn:hover{background:rgba(255,255,255,.075)}
    .mini-btn.gold{border-color:rgba(199,163,75,.25);color:#f0d98c;background:rgba(199,163,75,.08)}

    .right-stack{
      display:flex;
      flex-direction:column;
      gap:18px;
      position:sticky;
      top:calc(var(--topbar) + 18px);
    }

    .person-card{
      display:flex;
      gap:12px;
      align-items:flex-start;
    }

    .person-logo{
      width:48px;height:48px;border-radius:16px;
      background:linear-gradient(135deg, rgba(79,156,255,.22), rgba(199,163,75,.18));
      border:1px solid rgba(255,255,255,.12);
      display:grid;place-items:center;
      font-weight:900;
      color:#fff;
    }

    .kv{
      display:grid;
      gap:9px;
      margin-top:14px;
    }

    .kv-row{
      display:grid;
      grid-template-columns:118px 1fr;
      gap:12px;
      font-size:12px;
      padding-top:9px;
      border-top:1px solid rgba(255,255,255,.075);
    }

    .kv-row:first-child{border-top:0;padding-top:0}
    .kv-key{color:var(--muted)}
    .kv-value{color:#e9f3ff;line-height:1.4}

    .timeline{
      display:flex;
      flex-direction:column;
      gap:0;
    }

    .tl-item{
      display:grid;
      grid-template-columns:28px 1fr;
      gap:10px;
      padding:0 0 16px;
      position:relative;
    }

    .tl-item:before{
      content:"";
      position:absolute;
      left:13px;top:28px;bottom:0;
      width:1px;background:var(--line);
    }

    .tl-item:last-child:before{display:none}
    .tl-dot{
      width:28px;height:28px;border-radius:11px;
      display:grid;place-items:center;
      border:1px solid var(--line);
      background:#0f1b2d;
      font-size:11px;
    }

    .tl-dot.done{background:rgba(72,213,151,.10);border-color:rgba(72,213,151,.24);color:#bfffe3}
    .tl-dot.now{background:rgba(199,163,75,.12);border-color:rgba(199,163,75,.32);color:#f2df9d}
    .tl-dot.wait{background:rgba(245,196,81,.09);border-color:rgba(245,196,81,.22);color:#ffe0a1}

    .tl-title{font-size:12px;font-weight:800;color:#edf4ff}
    .tl-text{font-size:11px;color:var(--muted);line-height:1.45;margin-top:3px}
    .tl-meta{font-size:10px;color:#75869c;margin-top:6px}

    .message-list{
      display:flex;flex-direction:column;gap:10px;
    }

    .message{
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      border-radius:15px;
      padding:12px;
    }

    .message-top{
      display:flex;align-items:center;justify-content:space-between;gap:8px;
      margin-bottom:6px;
    }

    .message strong{font-size:12px}
    .message time{font-size:10px;color:var(--muted)}
    .message p{margin:0;color:#c3d1e3;font-size:12px;line-height:1.45}

    .preview-card{
      border:1px solid var(--line);
      border-radius:16px;
      background:rgba(255,255,255,.035);
      overflow:hidden;
    }

    .preview-top{
      padding:13px;
      border-bottom:1px solid var(--line);
      display:flex;justify-content:space-between;gap:10px;
      align-items:center;
    }

    .preview-body{
      padding:14px;
      min-height:210px;
      background:
        linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px),
        linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px);
      background-size:18px 18px;
    }

    .fake-page{
      height:185px;
      border:1px solid rgba(255,255,255,.13);
      border-radius:14px;
      background:linear-gradient(180deg, rgba(236,244,255,.94), rgba(215,225,239,.92));
      color:#1a2a3d;
      padding:16px;
      box-shadow:0 14px 26px rgba(0,0,0,.22);
    }

    .fake-line{height:7px;background:rgba(26,42,61,.25);border-radius:99px;margin:9px 0}
    .fake-line.big{height:10px;width:62%;background:rgba(26,42,61,.40)}
    .fake-line.short{width:38%}
    .fake-line.mid{width:74%}

    .ai-box{
      border:1px solid rgba(173,124,255,.25);
      background:linear-gradient(135deg, rgba(173,124,255,.11), rgba(79,156,255,.06));
      border-radius:16px;
      padding:13px;
    }

    .ai-box strong{font-size:12px;display:flex;gap:8px;align-items:center}
    .ai-box p{margin:7px 0 0;color:#cdd9ea;font-size:12px;line-height:1.45}
    .ai-box small{display:block;color:#8fa0b6;margin-top:8px;font-size:10px}

    .state-area{
      margin-top:14px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:14px;
      display:none;
    }

    .state-area.active{display:block}

    .skeleton{
      display:grid;
      gap:10px;
    }

    .sk-line{
      height:14px;
      border-radius:99px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.14), rgba(255,255,255,.06));
      background-size:220% 100%;
      animation:shine 1.2s infinite linear;
    }

    .sk-line:nth-child(2){width:76%}
    .sk-line:nth-child(3){width:54%}
    .sk-card{height:84px;border-radius:15px;background:rgba(255,255,255,.055);animation:pulse 1.2s infinite ease-in-out}

    @keyframes shine{0%{background-position:100% 0}100%{background-position:-100% 0}}
    @keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}}

    .empty-state,.error-state,.permission-state{
      text-align:center;
      padding:22px 16px;
    }

    .state-icon{
      width:54px;height:54px;border-radius:19px;
      display:grid;place-items:center;
      margin:0 auto 12px;
      background:rgba(255,255,255,.055);
      border:1px solid var(--line);
      font-size:22px;
    }

    .empty-state h3,.error-state h3,.permission-state h3{margin:0;font-size:15px}
    .empty-state p,.error-state p,.permission-state p{margin:8px auto 0;color:var(--muted);font-size:12px;line-height:1.55;max-width:440px}

    .drawer-backdrop,.modal-backdrop{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.55);
      backdrop-filter:blur(6px);
      z-index:80;
      display:none;
    }

    .drawer-backdrop.active,.modal-backdrop.active{display:block}

    .drawer{
      position:fixed;
      top:0;right:-560px;
      width:540px;
      max-width:calc(100vw - 18px);
      height:100vh;
      z-index:90;
      background:linear-gradient(180deg, #111f34, #081323);
      border-left:1px solid var(--line-2);
      box-shadow:-22px 0 60px rgba(0,0,0,.40);
      transition:.22s ease;
      display:flex;
      flex-direction:column;
    }

    .drawer.active{right:0}

    .drawer-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;align-items:flex-start;justify-content:space-between;gap:14px;
    }

    .drawer-head h2{margin:0;font-size:18px;letter-spacing:-.02em}
    .drawer-head p{margin:6px 0 0;color:var(--muted);font-size:12px;line-height:1.45}
    .close-btn{
      width:36px;height:36px;border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.05);
      color:#fff;
    }

    .drawer-body{
      padding:18px;
      overflow:auto;
      display:flex;
      flex-direction:column;
      gap:14px;
    }

    .drawer-foot{
      margin-top:auto;
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      gap:10px;
      justify-content:flex-end;
      background:rgba(7,17,31,.7);
    }

    .form-grid{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
    }

    .field{
      display:flex;
      flex-direction:column;
      gap:6px;
    }

    .field.full{grid-column:1/-1}
    .field label{font-size:11px;color:var(--muted);font-weight:700}
    .field input,.field textarea,.field select{
      width:100%;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#e9f3ff;
      border-radius:12px;
      padding:11px 12px;
      outline:0;
      font-size:12px;
    }

    .field textarea{min-height:96px;resize:vertical}
    .field select option{background:#0d192a;color:#fff}

    .audit-box{
      border:1px solid rgba(79,156,255,.22);
      background:rgba(79,156,255,.07);
      border-radius:14px;
      padding:12px;
    }

    .audit-box h4{margin:0 0 8px;font-size:12px}
    .audit-box ul{margin:0;padding-left:18px;color:#bdd0e7;font-size:11px;line-height:1.7}

    .wizard-steps{
      display:grid;
      grid-template-columns:repeat(4,1fr);
      gap:8px;
    }

    .step{
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:14px;
      padding:10px;
      font-size:11px;
      color:var(--muted);
    }

    .step.active{border-color:rgba(199,163,75,.32);background:rgba(199,163,75,.09);color:#f4dd98}
    .step.done{border-color:rgba(72,213,151,.24);background:rgba(72,213,151,.08);color:#c6ffe5}

    .confirm-line{
      display:flex;align-items:flex-start;gap:9px;
      border:1px solid rgba(245,196,81,.24);
      background:rgba(245,196,81,.08);
      padding:12px;
      border-radius:14px;
      font-size:12px;
      line-height:1.45;
      color:#ffe7aa;
    }

    .modal{
      position:fixed;
      left:50%;top:50%;
      transform:translate(-50%,-50%) scale(.96);
      width:560px;
      max-width:calc(100vw - 28px);
      max-height:86vh;
      overflow:auto;
      z-index:91;
      background:linear-gradient(180deg,#112039,#091526);
      border:1px solid var(--line-2);
      border-radius:22px;
      box-shadow:0 28px 80px rgba(0,0,0,.45);
      display:none;
    }

    .modal.active{
      display:block;
      transform:translate(-50%,-50%) scale(1);
    }

    .modal-head,.modal-body,.modal-foot{padding:18px}
    .modal-head{border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:12px}
    .modal-head h2{margin:0;font-size:17px}
    .modal-head p{margin:6px 0 0;color:var(--muted);font-size:12px;line-height:1.45}
    .modal-foot{border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:10px}

    .receipt{
      border:1px solid rgba(72,213,151,.23);
      background:rgba(72,213,151,.075);
      border-radius:16px;
      padding:13px;
      display:grid;
      gap:8px;
      font-size:12px;
      color:#dfffee;
    }

    .receipt-row{
      display:flex;justify-content:space-between;gap:16px;
      border-top:1px solid rgba(255,255,255,.08);
      padding-top:8px;
    }

    .receipt-row:first-child{border-top:0;padding-top:0}
    .receipt-row span:first-child{color:#9fb0c7}

    .bottom-sheet{
      display:none;
    }

    .hidden{display:none!important}

    @media (max-width:1180px){
      :root{--sidebar:84px}
      .brand div:not(.brand-mark),.portal-chip,.nav-item span:not(.nav-ico),.nav-section,.sidebar-footer{display:none}
      .sidebar{width:var(--sidebar);padding:16px 12px}
      .brand{justify-content:center;padding:7px 0 14px}
      .nav-item{justify-content:center;padding:9px}
      .nav-ico{width:30px;height:30px}
      .grid-cards{grid-template-columns:repeat(2,minmax(0,1fr))}
      .portal-layout{grid-template-columns:1fr}
      .right-stack{position:static}
    }

    @media (max-width:760px){
      :root{--sidebar:0px;--topbar:64px}
      .app{display:block}
      .sidebar{
        transform:translateX(-105%);
        transition:.22s ease;
        width:280px;
      }
      .sidebar.active{transform:translateX(0)}
      .brand div:not(.brand-mark),.portal-chip,.nav-item span:not(.nav-ico),.nav-section,.sidebar-footer{display:block}
      .nav-item{justify-content:flex-start}
      .nav-ico{width:22px;height:22px}
      .topbar{left:0;padding:10px 12px}
      .mobile-menu{display:inline-grid;place-items:center}
      .search{height:40px}
      .top-actions .pill-btn:not(.timer),.top-actions .primary-btn{display:none}
      .content{padding:16px 12px 92px}
      .page-header{grid-template-columns:1fr}
      .header-actions{justify-content:flex-start}
      .title-wrap h1{font-size:24px}
      .grid-cards{grid-template-columns:1fr}
      .security-banner{grid-template-columns:34px 1fr}
      .security-banner .mini-btn{grid-column:1/-1;justify-content:center}
      .upload-zone{grid-template-columns:1fr}
      .upload-big{display:none}
      .filter-input{min-width:100%;width:100%}
      .filters{width:100%}
      .filter-select{flex:1;min-width:130px}
      .toolbar{align-items:stretch}
      .toolbar>div{width:100%}
      .drawer{width:100%;max-width:100%;right:-100%}
      .form-grid{grid-template-columns:1fr}
      .wizard-steps{grid-template-columns:1fr 1fr}
      .kv-row{grid-template-columns:1fr}
      .bottom-sheet{
        position:fixed;
        left:0;right:0;bottom:0;
        display:flex;
        gap:8px;
        padding:10px 12px calc(10px + env(safe-area-inset-bottom));
        background:rgba(7,17,31,.94);
        border-top:1px solid var(--line);
        z-index:50;
        backdrop-filter:blur(16px);
      }
      .bottom-sheet button{flex:1}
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
          <span>Portal seguro do cliente</span>
        </div>
      </div>

      <div class="portal-chip">
        Acesso externo controlado. Dados internos do escritório permanecem ocultos por padrão.
      </div>

      <nav class="nav" aria-label="Navegação principal">
        <div class="nav-section">Operação</div>
        <a class="nav-item" href="#"><span class="nav-ico">⌁</span><span>Central de Comando</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">◌</span><span>Pessoas</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">▦</span><span>Processos</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">▤</span><span>Documentos</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">◇</span><span>Contratos</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">↗</span><span>CRM</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">R$</span><span>Financeiro</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">✉</span><span>Comunicações</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">⚙</span><span>Automações</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">◫</span><span>Relatórios</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">§</span><span>Administração</span></a>
        <div class="nav-section">Externo</div>
        <a class="nav-item active" href="#"><span class="nav-ico">↳</span><span>Portal do Cliente</span></a>
        <a class="nav-item" href="#"><span class="nav-ico">IA</span><span>IA Jurídica Assistiva</span></a>
      </nav>

      <div class="sidebar-footer">
        <div class="mini-title">Sessão segura</div>
        <div class="mini-text">Link demonstrativo com validade, auditoria e permissões por etapa. Nada de bastidor vazando pela fresta.</div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="mobile-menu" id="mobileMenu" aria-label="Abrir menu">☰</button>

        <div class="search" role="search">
          <span style="color:#7f91a8">⌕</span>
          <input id="globalSearch" type="search" placeholder="Buscar no portal: documento, fatura, mensagem, etapa..." />
        </div>

        <div class="top-actions">
          <button class="primary-btn" id="newAction">+ Novo</button>
          <button class="pill-btn timer" id="timerBtn">00:18:42</button>
          <button class="pill-btn" id="notifBtn">Notificações <span class="badge yellow">3</span></button>
          <button class="pill-btn" id="queueBtn">Fila <span class="badge blue">2</span></button>
          <button class="pill-btn" id="integrationBtn">Integrações <span class="badge green">OK</span></button>
          <button class="pill-btn" id="aiBtn">IA contextual</button>
          <div class="avatar" title="Cliente Demo">CD</div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>Portal do Cliente</span><span>›</span><span>Serviço empresarial</span><span>›</span><strong>Upload de documentos</strong>
        </div>

        <div class="page-header">
          <div class="title-wrap">
            <h1>Upload de documentos</h1>
            <p>Envio externo seguro de documentos vinculados ao serviço “Reorganização societária demonstrativa”, com classificação, permissão, OCR/indexação e trilha de auditoria visíveis ao cliente apenas no nível autorizado.</p>
            <div class="badges">
              <span class="badge gold">Etapa atual: documentos pendentes</span>
              <span class="badge blue">Link seguro: ativo até 30/06/2026</span>
              <span class="badge green">Permissão: upload e leitura autorizados</span>
              <span class="badge purple">IA: classificação assistida auditável</span>
            </div>
          </div>

          <div class="header-actions">
            <button class="ghost-btn" id="scheduleBtn">Agendar reunião</button>
            <button class="ghost-btn" id="questionBtn">Enviar dúvida</button>
            <button class="primary-btn" id="continueBtn">Continuar etapa</button>
          </div>
        </div>

        <div class="security-banner">
          <div class="security-icon">●</div>
          <div>
            <strong>Aviso de segurança e confidencialidade</strong>
            <span>Este portal mostra somente status, documentos, mensagens, faturas e ações liberadas para Cliente Demo. Informações internas, anotações estratégicas e conflitos internos não são exibidos.</span>
          </div>
          <button class="mini-btn gold" id="securityBtn">Ver detalhes</button>
        </div>

        <div class="grid-cards">
          <div class="summary-card">
            <div class="label">Cliente</div>
            <div class="value">Cliente Demo Participações Ltda.</div>
            <div class="meta">CNPJ demo: 00.000.000/0001-00 · contato autorizado</div>
          </div>
          <div class="summary-card">
            <div class="label">Serviço</div>
            <div class="value">Reorganização societária demonstrativa</div>
            <div class="meta">Status: aguardando documentos para triagem</div>
          </div>
          <div class="summary-card">
            <div class="label">Responsável externo</div>
            <div class="value">Contato Financeiro Demo</div>
            <div class="meta">financeiro@cliente-demo.test · tel. (11) 90000-0000</div>
          </div>
          <div class="summary-card">
            <div class="label">Próxima etapa</div>
            <div class="value">Enviar documentos societários</div>
            <div class="meta">Última atualização: 22/06/2026 às 15:32</div>
          </div>
        </div>

        <div class="portal-layout">
          <section class="panel">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">Central de envio seguro</h2>
                <p class="panel-sub">Documentos enviados entram em quarentena técnica, passam por OCR/indexação e só avançam após validação humana simulada.</p>
              </div>
              <span class="badge yellow">Aguardando aprovação</span>
            </div>

            <div class="tabs" role="tablist">
              <button class="tab active" data-tab="upload">Upload</button>
              <button class="tab" data-tab="docs">Documentos</button>
              <button class="tab" data-tab="messages">Mensagens</button>
              <button class="tab" data-tab="states">Estados</button>
            </div>

            <div class="panel-body">
              <div class="tab-content active" id="tab-upload">
                <div class="upload-zone" id="uploadZone">
                  <div class="upload-copy">
                    <h2>Enviar documento para análise</h2>
                    <p>Arraste arquivos aqui ou selecione documentos. Tamanho permitido: até 25 MB por arquivo. Tipos permitidos: PDF, DOCX, XLSX, PNG e JPG. Cada envio recebe vínculo, status, hash demonstrativo e registro de auditoria.</p>
                    <div class="allowed">
                      <span>Sigilo: Cliente + equipe autorizada</span>
                      <span>OCR: pendente</span>
                      <span>Classificação: assistida</span>
                      <span>Vínculo: Serviço DEMO-2026-042</span>
                    </div>
                  </div>
                  <div class="upload-big">⇧</div>
                </div>

                <div class="toolbar">
                  <div class="filters">
                    <input class="filter-input" id="docSearch" placeholder="Filtrar por nome, tipo, status ou vínculo..." />
                    <select class="filter-select" id="statusFilter">
                      <option value="todos">Todos os status</option>
                      <option value="pendente">Pendente</option>
                      <option value="aprovado">Aprovado</option>
                      <option value="revisao">Em revisão</option>
                      <option value="bloqueado">Bloqueado</option>
                    </select>
                    <select class="filter-select" id="typeFilter">
                      <option value="todos">Todos os tipos</option>
                      <option value="societario">Societário</option>
                      <option value="financeiro">Financeiro</option>
                      <option value="contrato">Contrato</option>
                    </select>
                  </div>
                  <div class="action-inline">
                    <button class="ghost-btn" id="dryRunBtn">Simular envio</button>
                    <button class="primary-btn" id="uploadBtn">Enviar documento</button>
                  </div>
                </div>

                <div class="state-area active" id="uploadState">
                  <div class="receipt">
                    <div class="receipt-row"><span>Estado da etapa</span><strong>Aguardando upload do cliente</strong></div>
                    <div class="receipt-row"><span>Fonte</span><strong>Portal externo por link seguro</strong></div>
                    <div class="receipt-row"><span>Permissão aplicada</span><strong>Upload, download autorizado e mensagens</strong></div>
                    <div class="receipt-row"><span>Auditoria</span><strong>Evento será registrado com IP mascarado e hash demonstrativo</strong></div>
                  </div>
                </div>
              </div>

              <div class="tab-content" id="tab-docs">
                <div class="toolbar">
                  <div class="filters">
                    <input class="filter-input" id="tableSearch" placeholder="Buscar na lista de documentos..." />
                    <select class="filter-select" id="batchSelect">
                      <option>Ação em lote</option>
                      <option>Confirmar recebimento</option>
                      <option>Solicitar reenvio</option>
                      <option>Baixar selecionados</option>
                    </select>
                  </div>
                  <button class="ghost-btn" id="batchBtn">Aplicar ação em lote</button>
                </div>

                <div class="table-wrap">
                  <table aria-label="Documentos do portal">
                    <thead>
                      <tr>
                        <th><input type="checkbox" id="selectAll" /></th>
                        <th>Documento</th>
                        <th>Classificação</th>
                        <th>Status</th>
                        <th>Vínculo</th>
                        <th>Sigilo</th>
                        <th>Última atualização</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody id="docRows">
                      <tr data-status="pendente" data-type="societario" class="selected">
                        <td><input type="checkbox" checked /></td>
                        <td>
                          <div class="doc-cell">
                            <div class="doc-icon">PDF</div>
                            <div>
                              <div class="doc-name">Contrato social consolidado demo.pdf</div>
                              <div class="doc-meta">2,4 MB · versão 1 · hash demo: A9F-204</div>
                            </div>
                          </div>
                        </td>
                        <td><span class="badge blue">Societário</span></td>
                        <td><span class="badge yellow">OCR pendente</span></td>
                        <td>Serviço DEMO-2026-042</td>
                        <td><span class="badge gold">Restrito</span></td>
                        <td>22/06/2026 15:28</td>
                        <td>
                          <div class="action-inline">
                            <button class="mini-btn previewDoc" data-doc="Contrato social consolidado demo.pdf">Preview</button>
                            <button class="mini-btn downloadDoc" data-doc="Contrato social consolidado demo.pdf">Baixar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="aprovado" data-type="financeiro">
                        <td><input type="checkbox" /></td>
                        <td>
                          <div class="doc-cell">
                            <div class="doc-icon">XLS</div>
                            <div>
                              <div class="doc-name">Balancete demonstrativo 2025.xlsx</div>
                              <div class="doc-meta">780 KB · versão 2 · hash demo: B2C-918</div>
                            </div>
                          </div>
                        </td>
                        <td><span class="badge green">Financeiro</span></td>
                        <td><span class="badge green">Aprovado</span></td>
                        <td>Fatura demonstrativa FAT-044</td>
                        <td><span class="badge gold">Restrito</span></td>
                        <td>21/06/2026 10:14</td>
                        <td>
                          <div class="action-inline">
                            <button class="mini-btn previewDoc" data-doc="Balancete demonstrativo 2025.xlsx">Preview</button>
                            <button class="mini-btn downloadDoc" data-doc="Balancete demonstrativo 2025.xlsx">Baixar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="revisao" data-type="contrato">
                        <td><input type="checkbox" /></td>
                        <td>
                          <div class="doc-cell">
                            <div class="doc-icon">DOC</div>
                            <div>
                              <div class="doc-name">Minuta de acordo de quotistas demo.docx</div>
                              <div class="doc-meta">410 KB · versão 3 · hash demo: C7D-551</div>
                            </div>
                          </div>
                        </td>
                        <td><span class="badge purple">Contrato</span></td>
                        <td><span class="badge blue">Em revisão</span></td>
                        <td>Contrato fictício CTR-2026-018</td>
                        <td><span class="badge gold">Confidencial</span></td>
                        <td>20/06/2026 17:42</td>
                        <td>
                          <div class="action-inline">
                            <button class="mini-btn previewDoc" data-doc="Minuta de acordo de quotistas demo.docx">Preview</button>
                            <button class="mini-btn downloadDoc" data-doc="Minuta de acordo de quotistas demo.docx">Baixar</button>
                          </div>
                        </td>
                      </tr>
                      <tr data-status="bloqueado" data-type="societario">
                        <td><input type="checkbox" /></td>
                        <td>
                          <div class="doc-cell">
                            <div class="doc-icon">PNG</div>
                            <div>
                              <div class="doc-name">Documento ilegível demo.png</div>
                              <div class="doc-meta">6,1 MB · versão 1 · hash demo: D8K-002</div>
                            </div>
                          </div>
                        </td>
                        <td><span class="badge blue">Societário</span></td>
                        <td><span class="badge red">Reenvio necessário</span></td>
                        <td>Pessoa jurídica demo</td>
                        <td><span class="badge gold">Restrito</span></td>
                        <td>19/06/2026 09:06</td>
                        <td>
                          <div class="action-inline">
                            <button class="mini-btn previewDoc" data-doc="Documento ilegível demo.png">Preview</button>
                            <button class="mini-btn downloadDoc" data-doc="Documento ilegível demo.png">Baixar</button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div class="state-area" id="noResultState">
                  <div class="empty-state">
                    <div class="state-icon">⌕</div>
                    <h3>Nenhum documento encontrado para o filtro aplicado</h3>
                    <p>A busca preserva somente os documentos autorizados neste portal. Se o arquivo existir internamente, ele não aparece aqui sem liberação expressa.</p>
                  </div>
                </div>
              </div>

              <div class="tab-content" id="tab-messages">
                <div class="toolbar">
                  <div>
                    <h3 style="margin:0;font-size:14px">Mensagens do serviço</h3>
                    <p style="margin:5px 0 0;color:var(--muted);font-size:12px">Canal externo auditado, sem exposição de notas internas.</p>
                  </div>
                  <button class="primary-btn" id="sendMessageBtn">Enviar dúvida</button>
                </div>

                <div class="message-list">
                  <article class="message">
                    <div class="message-top">
                      <strong>LegalOS Atendimento Demo</strong>
                      <time>22/06/2026 14:58</time>
                    </div>
                    <p>Para avançarmos, envie o contrato social consolidado e o balancete demonstrativo atualizado. Após o upload, a equipe fará validação manual.</p>
                  </article>
                  <article class="message">
                    <div class="message-top">
                      <strong>Cliente Demo</strong>
                      <time>22/06/2026 15:04</time>
                    </div>
                    <p>Podemos enviar a minuta em DOCX ou vocês preferem PDF assinado?</p>
                  </article>
                  <article class="message">
                    <div class="message-top">
                      <strong>LegalOS Atendimento Demo</strong>
                      <time>22/06/2026 15:12</time>
                    </div>
                    <p>DOCX é suficiente para revisão inicial. Para assinatura, o portal exibirá uma etapa própria com confirmação humana.</p>
                  </article>
                </div>
              </div>

              <div class="tab-content" id="tab-states">
                <div class="toolbar">
                  <div>
                    <h3 style="margin:0;font-size:14px">Estados operacionais da tela</h3>
                    <p style="margin:5px 0 0;color:var(--muted);font-size:12px">Use os botões abaixo para inspecionar estados intermediários reais do portal.</p>
                  </div>
                </div>

                <div class="action-inline" style="margin-bottom:12px">
                  <button class="mini-btn" data-state="loading">Carregando</button>
                  <button class="mini-btn" data-state="empty">Vazio</button>
                  <button class="mini-btn" data-state="error">Erro recuperável</button>
                  <button class="mini-btn" data-state="integration">Integração pendente</button>
                  <button class="mini-btn" data-state="dry">Dry-run</button>
                  <button class="mini-btn" data-state="approval">Aguardando aprovação</button>
                  <button class="mini-btn" data-state="permission">Sem permissão</button>
                </div>

                <div class="state-area active" id="stateDisplay">
                  <div class="skeleton">
                    <div class="sk-card"></div>
                    <div class="sk-line"></div>
                    <div class="sk-line"></div>
                    <div class="sk-line"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside class="right-stack">
            <section class="panel">
              <div class="panel-head">
                <div>
                  <h2 class="panel-title">Contexto autorizado</h2>
                  <p class="panel-sub">Dados externos exibidos com máscara, papel e consentimentos.</p>
                </div>
              </div>
              <div class="panel-body">
                <div class="person-card">
                  <div class="person-logo">CD</div>
                  <div>
                    <strong>Cliente Demo Participações Ltda.</strong>
                    <p style="margin:5px 0 0;color:var(--muted);font-size:12px;line-height:1.45">Pessoa jurídica · papel: cliente externo autorizado · documento mascarado.</p>
                    <div class="badges" style="margin-top:10px">
                      <span class="badge green">Consentimento ativo</span>
                      <span class="badge blue">Sem conflito aparente</span>
                    </div>
                  </div>
                </div>

                <div class="kv">
                  <div class="kv-row"><div class="kv-key">Documento</div><div class="kv-value">CNPJ demonstrativo 00.000.000/0001-00</div></div>
                  <div class="kv-row"><div class="kv-key">Contato</div><div class="kv-value">contato.autorizado@cliente-demo.test</div></div>
                  <div class="kv-row"><div class="kv-key">Responsável</div><div class="kv-value">Equipe Societária Demo · visualização externa limitada</div></div>
                  <div class="kv-row"><div class="kv-key">Tags</div><div class="kv-value">Societário · Contratos · Portal externo · Upload seguro</div></div>
                  <div class="kv-row"><div class="kv-key">Histórico</div><div class="kv-value">3 uploads, 2 mensagens, 1 confirmação de recebimento</div></div>
                </div>
              </div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <div>
                  <h2 class="panel-title">Timeline do serviço</h2>
                  <p class="panel-sub">Uma ação principal por etapa, com próxima pendência clara.</p>
                </div>
              </div>
              <div class="panel-body">
                <div class="timeline">
                  <div class="tl-item">
                    <div class="tl-dot done">✓</div>
                    <div>
                      <div class="tl-title">Proposta aceita</div>
                      <div class="tl-text">Cliente confirmou escopo demonstrativo e liberou o início do serviço.</div>
                      <div class="tl-meta">Fonte: portal · 18/06/2026</div>
                    </div>
                  </div>
                  <div class="tl-item">
                    <div class="tl-dot now">⇧</div>
                    <div>
                      <div class="tl-title">Upload de documentos</div>
                      <div class="tl-text">Aguardando contrato social, balancete e minuta societária.</div>
                      <div class="tl-meta">Status: ação do cliente · agora</div>
                    </div>
                  </div>
                  <div class="tl-item">
                    <div class="tl-dot wait">…</div>
                    <div>
                      <div class="tl-title">Validação da equipe</div>
                      <div class="tl-text">Triagem, OCR, classificação e aprovação humana simulada.</div>
                      <div class="tl-meta">Próxima etapa</div>
                    </div>
                  </div>
                  <div class="tl-item">
                    <div class="tl-dot">□</div>
                    <div>
                      <div class="tl-title">Assinatura e confirmação</div>
                      <div class="tl-text">Contrato fictício será assinado após revisão e conferência.</div>
                      <div class="tl-meta">Pendente</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <div>
                  <h2 class="panel-title">Preview e auditoria</h2>
                  <p class="panel-sub">Documento selecionado, fonte, vínculo e ações permitidas.</p>
                </div>
              </div>
              <div class="panel-body">
                <div class="preview-card">
                  <div class="preview-top">
                    <div>
                      <strong id="previewName" style="font-size:12px">Contrato social consolidado demo.pdf</strong>
                      <div style="font-size:10px;color:var(--muted);margin-top:3px">Preview seguro · sem download automático</div>
                    </div>
                    <span class="badge yellow">OCR pendente</span>
                  </div>
                  <div class="preview-body">
                    <div class="fake-page">
                      <div class="fake-line big"></div>
                      <div class="fake-line mid"></div>
                      <div class="fake-line"></div>
                      <div class="fake-line short"></div>
                      <div class="fake-line mid" style="margin-top:18px"></div>
                      <div class="fake-line"></div>
                      <div class="fake-line short"></div>
                    </div>
                  </div>
                </div>

                <div class="ai-box" style="margin-top:12px">
                  <strong>IA contextual auditável</strong>
                  <p>Classificação sugerida: “Documento societário”. Confiança demonstrativa: 86%. A sugestão não altera status sem aprovação humana.</p>
                  <small>Fonte: metadados do arquivo + nome do documento · registro IA-DEM-168.</small>
                </div>

                <div class="kv">
                  <div class="kv-row"><div class="kv-key">Permissão</div><div class="kv-value">Cliente pode visualizar, baixar e substituir versão.</div></div>
                  <div class="kv-row"><div class="kv-key">Auditoria</div><div class="kv-value">Selecionado às 15:33 por Cliente Demo · IP mascarado 200.000.xxx.xxx</div></div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <div class="bottom-sheet">
    <button class="ghost-btn" id="mobileQuestion">Dúvida</button>
    <button class="primary-btn" id="mobileUpload">Enviar</button>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer" aria-hidden="true">
    <div class="drawer-head">
      <div>
        <h2 id="drawerTitle">Ação</h2>
        <p id="drawerSubtitle">Detalhes da ação selecionada.</p>
      </div>
      <button class="close-btn" id="closeDrawer">×</button>
    </div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-foot" id="drawerFoot">
      <button class="ghost-btn" id="drawerCancel">Cancelar</button>
      <button class="primary-btn" id="drawerConfirm">Confirmar</button>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop"></div>
  <section class="modal" id="modal" aria-hidden="true">
    <div class="modal-head">
      <div>
        <h2 id="modalTitle">Confirmação</h2>
        <p id="modalSubtitle">Revise os dados antes de prosseguir.</p>
      </div>
      <button class="close-btn" id="closeModal">×</button>
    </div>
    <div class="modal-body" id="modalBody"></div>
    <div class="modal-foot">
      <button class="ghost-btn" id="modalCancel">Voltar</button>
      <button class="primary-btn" id="modalConfirm">Confirmar ciência</button>
    </div>
  </section>

  <script>
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

    const sidebar = $('#sidebar');
    const drawer = $('#drawer');
    const drawerBackdrop = $('#drawerBackdrop');
    const drawerTitle = $('#drawerTitle');
    const drawerSubtitle = $('#drawerSubtitle');
    const drawerBody = $('#drawerBody');
    const drawerConfirm = $('#drawerConfirm');

    const modal = $('#modal');
    const modalBackdrop = $('#modalBackdrop');
    const modalTitle = $('#modalTitle');
    const modalSubtitle = $('#modalSubtitle');
    const modalBody = $('#modalBody');

    let seconds = 1122;
    setInterval(() => {
      seconds++;
      const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
      const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
      const s = String(seconds % 60).padStart(2, '0');
      $('#timerBtn').textContent = `${h}:${m}:${s}`;
    }, 1000);

    $('#mobileMenu').addEventListener('click', () => sidebar.classList.toggle('active'));
    document.addEventListener('click', (event) => {
      if (window.innerWidth <= 760 && sidebar.classList.contains('active')) {
        const inside = sidebar.contains(event.target) || $('#mobileMenu').contains(event.target);
        if (!inside) sidebar.classList.remove('active');
      }
    });

    function openDrawer(title, subtitle, html, confirmText = 'Confirmar') {
      drawerTitle.textContent = title;
      drawerSubtitle.textContent = subtitle;
      drawerBody.innerHTML = html;
      drawerConfirm.textContent = confirmText;
      drawer.classList.add('active');
      drawerBackdrop.classList.add('active');
      drawer.setAttribute('aria-hidden', 'false');
    }

    function closeDrawer() {
      drawer.classList.remove('active');
      drawerBackdrop.classList.remove('active');
      drawer.setAttribute('aria-hidden', 'true');
    }

    function openModal(title, subtitle, html, confirmText = 'Confirmar ciência') {
      modalTitle.textContent = title;
      modalSubtitle.textContent = subtitle;
      modalBody.innerHTML = html;
      $('#modalConfirm').textContent = confirmText;
      modal.classList.add('active');
      modalBackdrop.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
      modal.classList.remove('active');
      modalBackdrop.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }

    $('#closeDrawer').addEventListener('click', closeDrawer);
    $('#drawerCancel').addEventListener('click', closeDrawer);
    drawerBackdrop.addEventListener('click', closeDrawer);
    $('#closeModal').addEventListener('click', closeModal);
    $('#modalCancel').addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    $$('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.tab').forEach(t => t.classList.remove('active'));
        $$('.tab-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        $(`#tab-${tab.dataset.tab}`).classList.add('active');
      });
    });

    function uploadDrawer() {
      openDrawer(
        'Enviar documento',
        'Wizard de upload com vínculo, classificação e confirmação humana simulada.',
        `
          <div class="wizard-steps">
            <div class="step done">1. Seleção</div>
            <div class="step active">2. Classificação</div>
            <div class="step">3. Permissões</div>
            <div class="step">4. Auditoria</div>
          </div>

          <div class="form-grid">
            <div class="field full">
              <label>Arquivo demonstrativo</label>
              <input value="contrato-social-consolidado-demo.pdf" />
            </div>
            <div class="field">
              <label>Classificação sugerida</label>
              <select>
                <option>Documento societário</option>
                <option>Documento financeiro</option>
                <option>Contrato</option>
                <option>Documento pessoal</option>
              </select>
            </div>
            <div class="field">
              <label>Vincular a</label>
              <select>
                <option>Serviço DEMO-2026-042</option>
                <option>Contrato fictício CTR-2026-018</option>
                <option>Fatura demonstrativa FAT-044</option>
              </select>
            </div>
            <div class="field">
              <label>Sigilo</label>
              <select>
                <option>Restrito: cliente + equipe autorizada</option>
                <option>Confidencial: revisão manual obrigatória</option>
                <option>Público no portal: somente metadados</option>
              </select>
            </div>
            <div class="field">
              <label>OCR/indexação</label>
              <select>
                <option>Executar após quarentena técnica</option>
                <option>Não indexar</option>
                <option>Indexar somente metadados</option>
              </select>
            </div>
            <div class="field full">
              <label>Observação para a equipe</label>
              <textarea>Documento enviado para análise da reorganização societária demonstrativa.</textarea>
            </div>
          </div>

          <div class="confirm-line">
            <input type="checkbox" checked />
            <span>Confirmo que tenho autorização para enviar este arquivo e compreendo que o documento será analisado pela equipe antes de qualquer uso jurídico.</span>
          </div>

          <div class="audit-box">
            <h4>Registro que será criado</h4>
            <ul>
              <li>Fonte: portal externo seguro.</li>
              <li>Status inicial: integração pendente e OCR em fila.</li>
              <li>Permissão: leitura e download conforme vínculo do serviço.</li>
              <li>Auditoria: hash demonstrativo, data, usuário e IP mascarado.</li>
            </ul>
          </div>
        `,
        'Enviar para validação'
      );
    }

    $('#uploadBtn').addEventListener('click', uploadDrawer);
    $('#mobileUpload').addEventListener('click', uploadDrawer);

    $('#dryRunBtn').addEventListener('click', () => {
      openDrawer(
        'Simulação de envio',
        'Dry-run sem gravar documento, ideal para testar classificação, vínculo e permissões.',
        `
          <div class="audit-box">
            <h4>Resultado da simulação</h4>
            <ul>
              <li>Arquivo seria aceito: PDF, 2,4 MB, abaixo do limite de 25 MB.</li>
              <li>Classificação provável: Documento societário.</li>
              <li>Vínculo sugerido: Serviço DEMO-2026-042.</li>
              <li>Status gerado: aguardando aprovação humana.</li>
              <li>OCR/indexação: pendente em fila técnica.</li>
            </ul>
          </div>
          <div class="receipt">
            <div class="receipt-row"><span>Modo</span><strong>Dry-run</strong></div>
            <div class="receipt-row"><span>Gravação</span><strong>Nenhum dado persistido</strong></div>
            <div class="receipt-row"><span>Auditoria</span><strong>Evento de teste visível no log externo</strong></div>
          </div>
        `,
        'Registrar simulação'
      );
    });

    $('#continueBtn').addEventListener('click', () => {
      openModal(
        'Continuar etapa',
        'A etapa só avança quando os documentos obrigatórios forem recebidos ou quando o cliente confirmar que não possui o item.',
        `
          <div class="receipt">
            <div class="receipt-row"><span>Etapa atual</span><strong>Upload de documentos</strong></div>
            <div class="receipt-row"><span>Obrigatórios pendentes</span><strong>Contrato social consolidado e comprovante societário</strong></div>
            <div class="receipt-row"><span>Próximo status</span><strong>Aguardando validação da equipe</strong></div>
            <div class="receipt-row"><span>Fonte</span><strong>Portal externo seguro</strong></div>
          </div>
          <div class="confirm-line" style="margin-top:12px">
            <input type="checkbox" />
            <span>Confirmo que os documentos disponíveis foram enviados e autorizo a equipe a iniciar a triagem demonstrativa.</span>
          </div>
        `,
        'Continuar com registro'
      );
    });

    function questionDrawer() {
      openDrawer(
        'Enviar dúvida',
        'Mensagem externa auditada e vinculada ao serviço, sem acesso a notas internas.',
        `
          <div class="form-grid">
            <div class="field">
              <label>Assunto</label>
              <select>
                <option>Dúvida sobre documento obrigatório</option>
                <option>Dúvida sobre assinatura</option>
                <option>Dúvida sobre fatura demonstrativa</option>
                <option>Solicitar reunião</option>
              </select>
            </div>
            <div class="field">
              <label>Vínculo</label>
              <select>
                <option>Serviço DEMO-2026-042</option>
                <option>Documento selecionado</option>
                <option>Contrato fictício CTR-2026-018</option>
              </select>
            </div>
            <div class="field full">
              <label>Mensagem</label>
              <textarea>Gostaria de confirmar se a minuta pode ser enviada em DOCX para revisão inicial.</textarea>
            </div>
          </div>
          <div class="audit-box">
            <h4>Auditoria da mensagem</h4>
            <ul>
              <li>Fonte: portal externo.</li>
              <li>Visibilidade: cliente e equipe autorizada.</li>
              <li>Status: mensagem aguardando resposta.</li>
              <li>Notificação: responsável externo e fila de comunicações.</li>
            </ul>
          </div>
        `,
        'Enviar mensagem'
      );
    }

    $('#questionBtn').addEventListener('click', questionDrawer);
    $('#sendMessageBtn').addEventListener('click', questionDrawer);
    $('#mobileQuestion').addEventListener('click', questionDrawer);

    $('#scheduleBtn').addEventListener('click', () => {
      openDrawer(
        'Agendar reunião',
        'Solicitação de agenda com contexto preservado e confirmação manual.',
        `
          <div class="form-grid">
            <div class="field">
              <label>Tipo de reunião</label>
              <select>
                <option>Revisão de documentos enviados</option>
                <option>Alinhamento de próxima etapa</option>
                <option>Assinatura e confirmação</option>
              </select>
            </div>
            <div class="field">
              <label>Janela preferencial</label>
              <select>
                <option>Manhã - próximos 3 dias úteis</option>
                <option>Tarde - próximos 3 dias úteis</option>
                <option>Enviar opções por mensagem</option>
              </select>
            </div>
            <div class="field full">
              <label>Participantes externos</label>
              <input value="contato.autorizado@cliente-demo.test; financeiro@cliente-demo.test" />
            </div>
            <div class="field full">
              <label>Observação</label>
              <textarea>Reunião para confirmar documentos pendentes e próximos passos da reorganização societária demonstrativa.</textarea>
            </div>
          </div>
          <div class="audit-box">
            <h4>Registro da solicitação</h4>
            <ul>
              <li>Não cria agenda real; gera solicitação pendente.</li>
              <li>Vínculo: Serviço DEMO-2026-042.</li>
              <li>Status: aguardando confirmação da equipe.</li>
            </ul>
          </div>
        `,
        'Solicitar agendamento'
      );
    });

    $('#securityBtn').addEventListener('click', () => {
      openModal(
        'Detalhes de segurança',
        'Resumo do link controlado e das permissões visíveis ao cliente.',
        `
          <div class="receipt">
            <div class="receipt-row"><span>Link</span><strong>Seguro, demonstrativo e temporário</strong></div>
            <div class="receipt-row"><span>Validade</span><strong>Até 30/06/2026 às 18:00</strong></div>
            <div class="receipt-row"><span>Dados ocultos</span><strong>Notas internas, estratégia, conflitos internos e documentos não liberados</strong></div>
            <div class="receipt-row"><span>Dados visíveis</span><strong>Status, documentos autorizados, mensagens, faturas demonstrativas e ações da etapa</strong></div>
            <div class="receipt-row"><span>Auditoria</span><strong>Eventos com usuário, horário, vínculo e IP mascarado</strong></div>
          </div>
        `,
        'Entendi'
      );
    });

    $('#aiBtn').addEventListener('click', () => {
      openDrawer(
        'IA contextual auditável',
        'A IA sugere classificação e resumo, mas não altera status sem validação humana.',
        `
          <div class="ai-box">
            <strong>Análise assistida</strong>
            <p>O documento selecionado parece ser um contrato social consolidado. Sugestão: classificar como “Documento societário”, vincular ao Serviço DEMO-2026-042 e manter sigilo restrito.</p>
            <small>Fonte: nome do arquivo, metadados e contexto da etapa. Sem leitura de conteúdo sensível real.</small>
          </div>
          <div class="audit-box">
            <h4>Limites da IA</h4>
            <ul>
              <li>Não substitui revisão jurídica.</li>
              <li>Não envia, assina ou aprova documentos sozinha.</li>
              <li>Toda sugestão fica registrada em trilha auditável.</li>
            </ul>
          </div>
        `,
        'Registrar recomendação'
      );
    });

    $('#newAction').addEventListener('click', () => {
      openDrawer(
        'Nova ação no portal',
        'Selecione uma ação externa autorizada para esta etapa.',
        `
          <div class="message-list">
            <button class="ghost-btn" onclick="document.getElementById('uploadBtn').click()">Enviar novo documento</button>
            <button class="ghost-btn" onclick="document.getElementById('questionBtn').click()">Enviar dúvida vinculada</button>
            <button class="ghost-btn" onclick="document.getElementById('scheduleBtn').click()">Solicitar reunião</button>
            <button class="ghost-btn" onclick="window.__openReceipt()">Confirmar recebimento</button>
          </div>
        `,
        'Manter ação'
      );
    });

    window.__openReceipt = function() {
      openModal(
        'Confirmar recebimento',
        'Confirmação externa com registro de fonte, vínculo e auditoria.',
        `
          <div class="receipt">
            <div class="receipt-row"><span>Item</span><strong>Solicitação de documentos societários</strong></div>
            <div class="receipt-row"><span>Vínculo</span><strong>Serviço DEMO-2026-042</strong></div>
            <div class="receipt-row"><span>Status após confirmação</span><strong>Recebimento confirmado pelo cliente</strong></div>
            <div class="receipt-row"><span>Auditoria</span><strong>Registro externo com IP mascarado</strong></div>
          </div>
        `,
        'Confirmar recebimento'
      );
    };

    $('#notifBtn').addEventListener('click', () => {
      openDrawer(
        'Notificações do portal',
        'Alertas externos liberados para este cliente.',
        `
          <div class="message-list">
            <article class="message"><div class="message-top"><strong>Documento pendente</strong><time>Hoje 15:12</time></div><p>Contrato social consolidado ainda não foi aprovado pela triagem.</p></article>
            <article class="message"><div class="message-top"><strong>Mensagem respondida</strong><time>Hoje 15:04</time></div><p>A equipe confirmou que DOCX pode ser enviado para revisão inicial.</p></article>
            <article class="message"><div class="message-top"><strong>Fatura demonstrativa</strong><time>Ontem 17:18</time></div><p>FAT-044 disponível para visualização autorizada.</p></article>
          </div>
        `,
        'Marcar como lidas'
      );
    });

    $('#queueBtn').addEventListener('click', () => {
      openDrawer(
        'Fila de automações',
        'Automações visíveis ao cliente, sem revelar rotinas internas.',
        `
          <div class="receipt">
            <div class="receipt-row"><span>OCR/indexação</span><strong>Pendente · aguardando aprovação técnica</strong></div>
            <div class="receipt-row"><span>Classificação IA</span><strong>Executada em modo sugestão</strong></div>
            <div class="receipt-row"><span>Notificação equipe</span><strong>Em fila · prioridade normal</strong></div>
          </div>
        `,
        'Atualizar fila'
      );
    });

    $('#integrationBtn').addEventListener('click', () => {
      openModal(
        'Status de integrações',
        'O portal indica apenas a saúde externa das integrações autorizadas.',
        `
          <div class="receipt">
            <div class="receipt-row"><span>Armazenamento seguro</span><strong>Operacional</strong></div>
            <div class="receipt-row"><span>OCR demonstrativo</span><strong>Integração pendente para novo arquivo</strong></div>
            <div class="receipt-row"><span>Assinatura</span><strong>Aguardando etapa futura</strong></div>
            <div class="receipt-row"><span>Mensagens</span><strong>Operacional</strong></div>
          </div>
        `,
        'Fechar'
      );
    });

    $('#batchBtn').addEventListener('click', () => {
      openModal(
        'Aplicar ação em lote',
        'Ação exige confirmação humana e gera trilha de auditoria.',
        `
          <div class="receipt">
            <div class="receipt-row"><span>Itens selecionados</span><strong>1 documento</strong></div>
            <div class="receipt-row"><span>Ação</span><strong>${$('#batchSelect').value}</strong></div>
            <div class="receipt-row"><span>Permissão</span><strong>Permitida para usuário externo autorizado</strong></div>
            <div class="receipt-row"><span>Auditoria</span><strong>Será registrada por documento selecionado</strong></div>
          </div>
          <div class="confirm-line" style="margin-top:12px">
            <input type="checkbox" />
            <span>Confirmo que desejo aplicar esta ação apenas aos documentos visíveis e autorizados neste portal.</span>
          </div>
        `,
        'Aplicar ação'
      );
    });

    $$('.previewDoc').forEach(btn => {
      btn.addEventListener('click', () => {
        $('#previewName').textContent = btn.dataset.doc;
        $$('#docRows tr').forEach(row => row.classList.remove('selected'));
        btn.closest('tr').classList.add('selected');
        openDrawer(
          'Preview do documento',
          'Visualização segura com metadados, vínculo, permissão e auditoria.',
          `
            <div class="preview-card">
              <div class="preview-top">
                <strong>${btn.dataset.doc}</strong>
                <span class="badge blue">Preview</span>
              </div>
              <div class="preview-body">
                <div class="fake-page">
                  <div class="fake-line big"></div>
                  <div class="fake-line mid"></div>
                  <div class="fake-line"></div>
                  <div class="fake-line short"></div>
                  <div class="fake-line mid" style="margin-top:18px"></div>
                  <div class="fake-line"></div>
                </div>
              </div>
            </div>
            <div class="audit-box">
              <h4>Dados de controle</h4>
              <ul>
                <li>Fonte: portal externo.</li>
                <li>Vínculo: Serviço DEMO-2026-042.</li>
                <li>Permissão: preview e download autorizado.</li>
                <li>Auditoria: abertura registrada às 15:33.</li>
              </ul>
            </div>
          `,
          'Confirmar visualização'
        );
      });
    });

    $$('.downloadDoc').forEach(btn => {
      btn.addEventListener('click', () => {
        openModal(
          'Baixar documento',
          'Download simulado com confirmação e registro de auditoria.',
          `
            <div class="receipt">
              <div class="receipt-row"><span>Documento</span><strong>${btn.dataset.doc}</strong></div>
              <div class="receipt-row"><span>Fonte</span><strong>Repositório seguro demonstrativo</strong></div>
              <div class="receipt-row"><span>Vínculo</span><strong>Serviço DEMO-2026-042</strong></div>
              <div class="receipt-row"><span>Status</span><strong>Download autorizado para usuário externo</strong></div>
              <div class="receipt-row"><span>Auditoria</span><strong>Registro com horário e IP mascarado</strong></div>
            </div>
          `,
          'Registrar download'
        );
      });
    });

    function filterRows() {
      const q = ($('#docSearch').value || $('#tableSearch')?.value || '').toLowerCase();
      const status = $('#statusFilter')?.value || 'todos';
      const type = $('#typeFilter')?.value || 'todos';
      let visible = 0;

      $$('#docRows tr').forEach(row => {
        const text = row.innerText.toLowerCase();
        const matchQ = !q || text.includes(q);
        const matchStatus = status === 'todos' || row.dataset.status === status;
        const matchType = type === 'todos' || row.dataset.type === type;
        const show = matchQ && matchStatus && matchType;
        row.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      const state = $('#noResultState');
      if (state) state.classList.toggle('active', visible === 0);
    }

    ['docSearch','tableSearch','statusFilter','typeFilter','globalSearch'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', filterRows);
      if (el) el.addEventListener('change', filterRows);
    });

    $('#selectAll').addEventListener('change', (event) => {
      $$('#docRows input[type="checkbox"]').forEach(ch => ch.checked = event.target.checked);
    });

    const stateTemplates = {
      loading: `
        <div class="skeleton">
          <div class="sk-card"></div>
          <div class="sk-line"></div>
          <div class="sk-line"></div>
          <div class="sk-line"></div>
        </div>
      `,
      empty: `
        <div class="empty-state">
          <div class="state-icon">□</div>
          <h3>Nenhum documento solicitado nesta etapa</h3>
          <p>O portal exibirá somente pendências autorizadas. Quando houver nova solicitação, ela aparecerá com vínculo, status e prazo.</p>
        </div>
      `,
      error: `
        <div class="error-state">
          <div class="state-icon" style="color:#ffb7b7">!</div>
          <h3>Erro recuperável ao preparar upload</h3>
          <p>Não foi possível concluir a quarentena técnica demonstrativa. Tente novamente ou envie uma dúvida vinculada ao serviço.</p>
          <button class="ghost-btn" style="margin-top:12px" onclick="document.getElementById('dryRunBtn').click()">Rodar diagnóstico</button>
        </div>
      `,
      integration: `
        <div class="error-state">
          <div class="state-icon" style="color:#ffe0a1">↻</div>
          <h3>Integração pendente</h3>
          <p>O arquivo foi recebido, mas OCR/indexação ainda aguardam fila técnica. A equipe visualiza o documento, porém a busca textual ainda não está liberada.</p>
        </div>
      `,
      dry: `
        <div class="receipt">
          <div class="receipt-row"><span>Modo</span><strong>Dry-run</strong></div>
          <div class="receipt-row"><span>Gravação</span><strong>Nenhum documento salvo</strong></div>
          <div class="receipt-row"><span>Resultado</span><strong>Arquivo aceito, classificação sugerida e vínculo validado</strong></div>
          <div class="receipt-row"><span>Auditoria</span><strong>Simulação registrada para inspeção</strong></div>
        </div>
      `,
      approval: `
        <div class="empty-state">
          <div class="state-icon" style="color:#f2df9d">◷</div>
          <h3>Aguardando aprovação humana</h3>
          <p>O documento passou pela entrada técnica, mas ainda depende de validação da equipe autorizada antes de ser usado em qualquer ato jurídico.</p>
        </div>
      `,
      permission: `
        <div class="permission-state">
          <div class="state-icon" style="color:#ffb7b7">⊘</div>
          <h3>Sem permissão para esta ação</h3>
          <p>O link atual permite upload, mensagens e download de documentos liberados. Notas internas, estratégias e arquivos não autorizados permanecem ocultos.</p>
        </div>
      `
    };

    $$('[data-state]').forEach(btn => {
      btn.addEventListener('click', () => {
        $('#stateDisplay').innerHTML = stateTemplates[btn.dataset.state];
      });
    });

    const uploadZone = $('#uploadZone');
    ['dragenter','dragover'].forEach(evt => {
      uploadZone.addEventListener(evt, e => {
        e.preventDefault();
        uploadZone.classList.add('drag');
      });
    });

    ['dragleave','drop'].forEach(evt => {
      uploadZone.addEventListener(evt, e => {
        e.preventDefault();
        uploadZone.classList.remove('drag');
        if (evt === 'drop') uploadDrawer();
      });
    });

    drawerConfirm.addEventListener('click', () => {
      openModal(
        'Registro da ação',
        'Ação simulada concluída com estado visual e auditoria.',
        `
          <div class="receipt">
            <div class="receipt-row"><span>Status</span><strong>Registrado em modo demonstrativo</strong></div>
            <div class="receipt-row"><span>Fonte</span><strong>Portal externo seguro</strong></div>
            <div class="receipt-row"><span>Vínculo</span><strong>Serviço DEMO-2026-042</strong></div>
            <div class="receipt-row"><span>Auditoria</span><strong>Evento AUD-168-${Math.floor(Math.random()*900+100)}</strong></div>
          </div>
        `,
        'Fechar'
      );
      closeDrawer();
    });

    $('#modalConfirm').addEventListener('click', closeModal);
  </script>
</body>
</html>
```
