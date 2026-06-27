URL: https://chatgpt.com/c/6a397b79-eac0-83e9-900e-055be4becaa3
TITLE: Webhooks recebidos
NUMBER: 160
SLUG: administracao-webhooks-recebidos

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS | Webhooks recebidos</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1626;
      --panel:#101d2e;
      --panel-2:#0d1a2a;
      --panel-3:#142338;
      --line:rgba(255,255,255,.09);
      --line-2:rgba(255,255,255,.14);
      --text:#edf4ff;
      --muted:#8fa2bd;
      --soft:#b9c7d9;
      --gold:#c8a24a;
      --gold-2:#f1d17b;
      --blue:#4aa3ff;
      --blue-2:#77c7ff;
      --green:#4fd18b;
      --yellow:#ffd166;
      --red:#ff6b6b;
      --purple:#b78cff;
      --shadow:0 18px 50px rgba(0,0,0,.35);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:280px;
      --topbar:74px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      background:
        radial-gradient(circle at 22% 0%, rgba(74,163,255,.14), transparent 32%),
        radial-gradient(circle at 78% 12%, rgba(200,162,74,.13), transparent 30%),
        linear-gradient(135deg, #060b14 0%, var(--bg) 46%, #09131f 100%);
      color:var(--text);
      font-family:var(--font);
      overflow-x:hidden;
    }

    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    a{color:inherit;text-decoration:none}

    .app{min-height:100vh;display:grid;grid-template-columns:var(--sidebar) 1fr}
    .sidebar{
      position:fixed;
      inset:0 auto 0 0;
      width:var(--sidebar);
      background:linear-gradient(180deg, rgba(11,22,38,.98), rgba(8,15,26,.98));
      border-right:1px solid var(--line);
      padding:18px 14px;
      z-index:20;
      overflow:auto;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:12px;
      padding:10px 10px 18px;
      border-bottom:1px solid var(--line);
      margin-bottom:14px;
    }
    .brand-mark{
      width:38px;height:38px;border-radius:14px;
      background:linear-gradient(135deg, var(--gold), #7d6429 52%, #203a60);
      box-shadow:0 10px 26px rgba(200,162,74,.18);
      display:grid;place-items:center;
      font-weight:900;color:#08111d;
      letter-spacing:-.04em;
    }
    .brand strong{display:block;font-size:15px;letter-spacing:.02em}
    .brand span{display:block;color:var(--muted);font-size:12px;margin-top:2px}

    .nav-section{margin:16px 0 8px;color:#6f819a;font-size:11px;text-transform:uppercase;letter-spacing:.12em;padding:0 10px}
    .nav-item{
      display:flex;align-items:center;gap:10px;
      padding:10px 11px;
      border-radius:12px;
      color:#c8d5e7;
      margin:2px 0;
      border:1px solid transparent;
      font-size:14px;
    }
    .nav-item .dot{
      width:8px;height:8px;border-radius:999px;background:#30445e;
      box-shadow:0 0 0 3px rgba(255,255,255,.02);
    }
    .nav-item:hover{background:rgba(255,255,255,.04);border-color:var(--line)}
    .nav-item.active{
      background:linear-gradient(135deg, rgba(200,162,74,.16), rgba(74,163,255,.08));
      border-color:rgba(200,162,74,.35);
      color:#fff;
    }
    .nav-item.active .dot{background:var(--gold)}

    .sidebar-footer{
      margin-top:18px;
      padding:12px;
      background:rgba(255,255,255,.035);
      border:1px solid var(--line);
      border-radius:16px;
    }
    .sidebar-footer b{display:block;font-size:13px}
    .sidebar-footer p{margin:6px 0 10px;color:var(--muted);font-size:12px;line-height:1.45}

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
      z-index:19;
      background:rgba(7,17,31,.86);
      backdrop-filter:blur(18px);
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      gap:14px;
      padding:13px 22px;
    }

    .mobile-menu{display:none}
    .search{
      flex:1;
      min-width:180px;
      height:44px;
      display:flex;
      align-items:center;
      gap:10px;
      background:rgba(255,255,255,.045);
      border:1px solid var(--line);
      border-radius:14px;
      padding:0 14px;
      color:var(--muted);
    }
    .search input{
      width:100%;
      border:0;
      outline:0;
      background:transparent;
      color:var(--text);
      font-size:14px;
    }
    .top-pill{
      display:flex;align-items:center;gap:8px;
      height:40px;
      padding:0 12px;
      border-radius:14px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      color:#d9e5f6;
      font-size:13px;
      white-space:nowrap;
    }
    .top-pill.warn{border-color:rgba(255,209,102,.32);color:#ffe1a0}
    .top-pill.ok{border-color:rgba(79,209,139,.28);color:#b7f3d1}
    .btn{
      border:1px solid var(--line-2);
      background:rgba(255,255,255,.055);
      color:var(--text);
      border-radius:13px;
      min-height:38px;
      padding:9px 12px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      transition:.18s ease;
      white-space:nowrap;
    }
    .btn:hover{transform:translateY(-1px);border-color:rgba(255,255,255,.25);background:rgba(255,255,255,.08)}
    .btn.primary{
      background:linear-gradient(135deg, rgba(200,162,74,.95), rgba(151,118,42,.95));
      color:#08111d;
      border-color:rgba(241,209,123,.42);
      font-weight:800;
    }
    .btn.blue{
      background:linear-gradient(135deg, rgba(74,163,255,.22), rgba(74,163,255,.08));
      border-color:rgba(74,163,255,.36);
      color:#dff1ff;
    }
    .btn.danger{
      background:rgba(255,107,107,.09);
      border-color:rgba(255,107,107,.38);
      color:#ffd0d0;
    }
    .btn.ghost{background:transparent}
    .btn.small{min-height:31px;padding:6px 9px;border-radius:10px;font-size:12px}
    .btn:disabled{opacity:.48;cursor:not-allowed;transform:none}

    .user-chip{
      display:flex;align-items:center;gap:10px;
      padding:5px 8px 5px 5px;
      border-radius:16px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
    }
    .avatar{
      width:34px;height:34px;border-radius:13px;
      display:grid;place-items:center;
      background:linear-gradient(135deg, #203a60, #0c1c31);
      color:var(--gold-2);
      font-weight:800;
      border:1px solid rgba(255,255,255,.12);
    }
    .user-chip div{line-height:1.15}
    .user-chip b{display:block;font-size:13px}
    .user-chip span{font-size:11px;color:var(--muted)}

    .content{padding:24px;max-width:1720px;margin:0 auto}
    .breadcrumb{
      color:var(--muted);
      font-size:13px;
      display:flex;
      gap:8px;
      align-items:center;
      margin-bottom:12px;
    }
    .header{
      display:grid;
      grid-template-columns:minmax(0,1fr) auto;
      gap:18px;
      align-items:start;
      margin-bottom:18px;
    }
    .title-wrap h1{
      margin:0;
      font-size:30px;
      letter-spacing:-.035em;
    }
    .title-wrap p{
      margin:8px 0 0;
      color:var(--soft);
      max-width:880px;
      line-height:1.5;
      font-size:14px;
    }
    .badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:13px}
    .badge{
      display:inline-flex;align-items:center;gap:7px;
      padding:6px 9px;
      border-radius:999px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:#dce8f8;
      font-size:12px;
    }
    .badge:before{content:"";width:7px;height:7px;border-radius:999px;background:var(--muted)}
    .badge.ok:before{background:var(--green)}
    .badge.warn:before{background:var(--yellow)}
    .badge.danger:before{background:var(--red)}
    .badge.blue:before{background:var(--blue)}
    .badge.purple:before{background:var(--purple)}
    .header-actions{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}

    .admin-tabs{
      display:flex;
      gap:8px;
      padding:8px;
      background:rgba(255,255,255,.032);
      border:1px solid var(--line);
      border-radius:18px;
      overflow:auto;
      margin-bottom:18px;
    }
    .admin-tabs button{
      border:1px solid transparent;
      background:transparent;
      color:var(--muted);
      padding:9px 12px;
      border-radius:12px;
      white-space:nowrap;
    }
    .admin-tabs button.active{
      color:#fff;
      background:rgba(200,162,74,.12);
      border-color:rgba(200,162,74,.28);
    }

    .status-grid{
      display:grid;
      grid-template-columns:repeat(5,minmax(0,1fr));
      gap:12px;
      margin-bottom:18px;
    }
    .metric{
      border:1px solid var(--line);
      background:linear-gradient(180deg, rgba(255,255,255,.055), rgba(255,255,255,.028));
      border-radius:var(--radius);
      padding:14px;
      min-height:106px;
      box-shadow:0 10px 30px rgba(0,0,0,.16);
    }
    .metric .label{font-size:12px;color:var(--muted);display:flex;justify-content:space-between;gap:8px}
    .metric .value{font-size:25px;font-weight:850;margin-top:10px;letter-spacing:-.04em}
    .metric .hint{font-size:12px;color:var(--soft);margin-top:7px;line-height:1.35}
    .metric.ok{border-color:rgba(79,209,139,.22)}
    .metric.warn{border-color:rgba(255,209,102,.26)}
    .metric.danger{border-color:rgba(255,107,107,.26)}
    .metric.blue{border-color:rgba(74,163,255,.24)}
    .metric.purple{border-color:rgba(183,140,255,.24)}

    .layout{
      display:grid;
      grid-template-columns:360px minmax(0,1fr) 380px;
      gap:16px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg, rgba(16,29,46,.92), rgba(11,22,38,.92));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }
    .panel-head{
      padding:15px 16px;
      border-bottom:1px solid var(--line);
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
    }
    .panel-head h2,.panel-head h3{
      margin:0;
      font-size:15px;
      letter-spacing:-.015em;
    }
    .panel-head span{color:var(--muted);font-size:12px}
    .panel-body{padding:16px}
    .subtle{color:var(--muted);font-size:12px;line-height:1.45}
    .divider{height:1px;background:var(--line);margin:14px 0}

    .form-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .field{margin-bottom:12px}
    .field label{display:block;color:var(--soft);font-size:12px;margin-bottom:7px}
    .input,.select,.textarea{
      width:100%;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:var(--text);
      border-radius:12px;
      outline:none;
      padding:10px 11px;
      min-height:40px;
    }
    .textarea{min-height:90px;resize:vertical;line-height:1.45}
    .input:focus,.select:focus,.textarea:focus{border-color:rgba(74,163,255,.55);box-shadow:0 0 0 3px rgba(74,163,255,.08)}
    .select option{background:#101d2e;color:#fff}
    .masked{
      display:flex;gap:8px;align-items:center;
      border:1px dashed rgba(255,255,255,.18);
      background:rgba(255,255,255,.032);
      border-radius:12px;
      padding:9px;
      color:#c5d3e5;
      font-size:13px;
      word-break:break-all;
    }

    .permission-box{
      border:1px solid rgba(255,209,102,.24);
      background:rgba(255,209,102,.055);
      border-radius:14px;
      padding:12px;
      color:#ffe6aa;
      font-size:12px;
      line-height:1.45;
    }

    .workspace{
      display:grid;
      gap:16px;
    }

    .toolbar{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      flex-wrap:wrap;
      padding:14px 16px;
      border-bottom:1px solid var(--line);
    }
    .filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
    .filters .input{width:230px}
    .segmented{
      display:flex;
      padding:4px;
      border:1px solid var(--line);
      border-radius:13px;
      background:rgba(255,255,255,.035);
    }
    .segmented button{
      border:0;
      background:transparent;
      color:var(--muted);
      padding:7px 10px;
      border-radius:10px;
      font-size:12px;
    }
    .segmented button.active{background:rgba(74,163,255,.14);color:#e8f6ff}

    .table-wrap{overflow:auto}
    table{width:100%;border-collapse:collapse;min-width:920px}
    th,td{
      text-align:left;
      padding:12px 12px;
      border-bottom:1px solid var(--line);
      vertical-align:middle;
      font-size:13px;
    }
    th{
      color:#91a4bd;
      font-weight:650;
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
      background:rgba(255,255,255,.018);
    }
    tbody tr{transition:.16s ease}
    tbody tr:hover{background:rgba(255,255,255,.035)}
    tbody tr.selected{
      background:linear-gradient(90deg, rgba(200,162,74,.13), rgba(74,163,255,.06));
      box-shadow:inset 3px 0 0 var(--gold);
    }
    .endpoint{
      display:flex;flex-direction:column;gap:4px;
      min-width:220px;
    }
    .endpoint b{font-size:13px}
    .endpoint code{color:#9fc8ff;font-size:12px;white-space:nowrap}
    .mini{color:var(--muted);font-size:12px}
    .tag-list{display:flex;gap:5px;flex-wrap:wrap}
    .tag{
      display:inline-flex;align-items:center;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      border-radius:999px;
      padding:4px 7px;
      font-size:11px;
      color:#c9d7e9;
      white-space:nowrap;
    }
    .status{
      display:inline-flex;align-items:center;gap:6px;
      padding:5px 8px;border-radius:999px;
      font-size:12px;border:1px solid var(--line);
      white-space:nowrap;
    }
    .status:before{content:"";width:7px;height:7px;border-radius:999px;background:var(--muted)}
    .status.ok{color:#b8f4d2;border-color:rgba(79,209,139,.28);background:rgba(79,209,139,.07)}
    .status.ok:before{background:var(--green)}
    .status.warn{color:#ffe3a0;border-color:rgba(255,209,102,.3);background:rgba(255,209,102,.07)}
    .status.warn:before{background:var(--yellow)}
    .status.danger{color:#ffc4c4;border-color:rgba(255,107,107,.32);background:rgba(255,107,107,.07)}
    .status.danger:before{background:var(--red)}
    .status.purple{color:#e2d1ff;border-color:rgba(183,140,255,.32);background:rgba(183,140,255,.07)}
    .status.purple:before{background:var(--purple)}
    .status.blue{color:#cbeaff;border-color:rgba(74,163,255,.32);background:rgba(74,163,255,.07)}
    .status.blue:before{background:var(--blue)}

    .bulk-bar{
      display:none;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:12px 16px;
      background:rgba(200,162,74,.08);
      border-bottom:1px solid rgba(200,162,74,.22);
    }
    .bulk-bar.show{display:flex}

    .detail-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.032);
      border-radius:16px;
      padding:13px;
      margin-bottom:12px;
    }
    .detail-card h4{margin:0 0 8px;font-size:13px}
    .kv{
      display:grid;
      grid-template-columns:120px 1fr;
      gap:7px 10px;
      font-size:12px;
      margin-top:8px;
    }
    .kv span:nth-child(odd){color:var(--muted)}
    .kv span:nth-child(even){color:#dce7f7;min-width:0;word-break:break-word}

    .preview-tabs{
      display:flex;gap:6px;
      padding:6px;
      background:rgba(255,255,255,.035);
      border:1px solid var(--line);
      border-radius:14px;
      margin-bottom:12px;
      overflow:auto;
    }
    .preview-tabs button{
      border:0;background:transparent;color:var(--muted);
      padding:7px 9px;border-radius:10px;font-size:12px;white-space:nowrap;
    }
    .preview-tabs button.active{background:rgba(200,162,74,.13);color:#fff}

    .log-list{display:grid;gap:9px}
    .log-item{
      border:1px solid var(--line);
      background:rgba(255,255,255,.028);
      border-radius:14px;
      padding:10px;
      display:grid;
      gap:4px;
    }
    .log-item b{font-size:12px}
    .log-item p{margin:0;color:var(--muted);font-size:12px;line-height:1.4}
    .log-item code{color:#9fc8ff;font-size:11px}

    .dry-run{
      border:1px solid rgba(183,140,255,.26);
      background:linear-gradient(135deg, rgba(183,140,255,.095), rgba(74,163,255,.055));
      border-radius:16px;
      padding:13px;
      display:none;
      margin-top:12px;
    }
    .dry-run.show{display:block}
    .dry-run h4{margin:0 0 7px;color:#eadfff}
    .dry-run p{margin:0;color:#cfc2e8;font-size:12px;line-height:1.45}
    .json-box{
      background:#06101d;
      border:1px solid rgba(255,255,255,.1);
      border-radius:12px;
      padding:11px;
      color:#bfe2ff;
      font-family:"SFMono-Regular", Consolas, monospace;
      font-size:12px;
      line-height:1.45;
      overflow:auto;
      max-height:230px;
      white-space:pre;
    }

    .state-panel{display:none}
    .state-panel.active{display:block}
    .state-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }
    .state-card{
      border:1px solid var(--line);
      border-radius:16px;
      background:rgba(255,255,255,.03);
      padding:14px;
      min-height:124px;
    }
    .state-card h4{margin:0 0 8px}
    .state-card p{margin:0;color:var(--muted);font-size:12px;line-height:1.5}
    .skeleton{
      height:12px;border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.14), rgba(255,255,255,.06));
      background-size:220% 100%;
      animation:shimmer 1.4s infinite;
      margin:9px 0;
    }
    @keyframes shimmer{to{background-position:-220% 0}}

    .empty-illustration{
      border:1px dashed rgba(255,255,255,.18);
      border-radius:16px;
      padding:18px;
      text-align:center;
      color:var(--muted);
      background:rgba(255,255,255,.025);
    }
    .empty-illustration b{display:block;color:#fff;margin-bottom:6px}

    .ia-card{
      border:1px solid rgba(74,163,255,.26);
      background:linear-gradient(135deg, rgba(74,163,255,.08), rgba(200,162,74,.045));
      border-radius:16px;
      padding:12px;
    }
    .ia-card h4{margin:0 0 7px;display:flex;justify-content:space-between;gap:8px;font-size:13px}
    .ia-card p{margin:0;color:#c7d5e8;font-size:12px;line-height:1.5}

    .drawer-backdrop,.modal-backdrop{
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.48);
      z-index:49;
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
    }
    .drawer-backdrop.show,.modal-backdrop.show{opacity:1;pointer-events:auto}
    .drawer{
      position:fixed;
      top:0;
      right:0;
      width:560px;
      max-width:100%;
      height:100vh;
      background:linear-gradient(180deg, #101d2e, #081525);
      border-left:1px solid var(--line-2);
      box-shadow:-24px 0 70px rgba(0,0,0,.42);
      z-index:50;
      transform:translateX(104%);
      transition:.24s ease;
      display:flex;
      flex-direction:column;
    }
    .drawer.show{transform:translateX(0)}
    .drawer-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:14px;
    }
    .drawer-head h2{margin:0;font-size:19px;letter-spacing:-.025em}
    .drawer-head p{margin:6px 0 0;color:var(--muted);font-size:13px;line-height:1.45}
    .drawer-body{padding:18px;overflow:auto;flex:1}
    .drawer-foot{
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      gap:10px;
      background:rgba(0,0,0,.12);
    }

    .modal{
      position:fixed;
      left:50%;
      top:50%;
      width:540px;
      max-width:calc(100vw - 28px);
      background:linear-gradient(180deg, #121f31, #091525);
      border:1px solid var(--line-2);
      box-shadow:var(--shadow);
      border-radius:22px;
      z-index:60;
      transform:translate(-50%,-45%) scale(.96);
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
      overflow:hidden;
    }
    .modal.show{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto}
    .modal-head{padding:17px 18px;border-bottom:1px solid var(--line)}
    .modal-head h3{margin:0}
    .modal-head p{margin:7px 0 0;color:var(--muted);font-size:13px;line-height:1.45}
    .modal-body{padding:18px}
    .modal-foot{padding:14px 18px;border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:10px}

    .toast-log{
      position:fixed;
      right:18px;
      bottom:18px;
      z-index:70;
      display:grid;
      gap:8px;
      max-width:390px;
    }
    .notice{
      border:1px solid rgba(74,163,255,.28);
      background:rgba(12,28,48,.96);
      border-radius:14px;
      padding:11px 12px;
      box-shadow:0 16px 40px rgba(0,0,0,.35);
      color:#dceaff;
      font-size:12px;
      line-height:1.4;
    }
    .notice b{display:block;margin-bottom:3px;color:#fff}

    .bottom-sheet{
      display:none;
      position:fixed;
      inset:auto 0 0 0;
      z-index:58;
      background:linear-gradient(180deg, #121f31, #07111f);
      border-top:1px solid var(--line-2);
      border-radius:22px 22px 0 0;
      box-shadow:0 -22px 60px rgba(0,0,0,.42);
      transform:translateY(105%);
      transition:.22s ease;
      max-height:86vh;
      overflow:auto;
    }
    .bottom-sheet.show{transform:translateY(0)}

    .hidden{display:none !important}

    @media (max-width:1380px){
      .layout{grid-template-columns:330px minmax(0,1fr)}
      .right-col{grid-column:1 / -1}
      .status-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
    }

    @media (max-width:1020px){
      :root{--sidebar:0px}
      .app{display:block}
      .sidebar{
        transform:translateX(-104%);
        transition:.22s ease;
        width:282px;
      }
      .sidebar.show{transform:translateX(0)}
      .main{grid-column:1}
      .topbar{left:0;padding:12px}
      .mobile-menu{display:inline-flex}
      .top-pill.hide-sm,.user-chip .user-text,.top-pill.ok{display:none}
      .content{padding:18px 14px}
      .header{grid-template-columns:1fr}
      .header-actions{justify-content:flex-start}
      .layout{grid-template-columns:1fr}
      .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .filters .input{width:100%}
      .toolbar{align-items:stretch}
    }

    @media (max-width:560px){
      :root{--topbar:68px}
      body{background:#07111f}
      .topbar{gap:8px}
      .search{min-width:0;height:40px;padding:0 10px}
      .top-pill.warn,.top-pill.hide-xs,.btn.top-new{display:none}
      .content{padding:14px 10px 92px}
      .title-wrap h1{font-size:24px}
      .badges{gap:6px}
      .badge{font-size:11px}
      .status-grid{grid-template-columns:1fr}
      .metric{min-height:auto}
      .form-row{grid-template-columns:1fr}
      .panel{border-radius:16px}
      .panel-body,.panel-head{padding:13px}
      .table-wrap table{min-width:780px}
      .right-col{display:none}
      .drawer{display:none}
      .bottom-sheet{display:block}
      .state-grid{grid-template-columns:1fr}
      .kv{grid-template-columns:100px 1fr}
      .toast-log{right:10px;left:10px;bottom:10px;max-width:none}
      .modal-foot,.drawer-foot{flex-direction:column}
      .modal-foot .btn,.drawer-foot .btn{width:100%}
      .admin-tabs{border-radius:14px}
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
      <a class="nav-item" href="#"><span class="dot"></span>Central de Comando</a>
      <a class="nav-item" href="#"><span class="dot"></span>Pessoas</a>
      <a class="nav-item" href="#"><span class="dot"></span>Processos</a>
      <a class="nav-item" href="#"><span class="dot"></span>Documentos</a>
      <a class="nav-item" href="#"><span class="dot"></span>Contratos</a>
      <a class="nav-item" href="#"><span class="dot"></span>CRM</a>
      <a class="nav-item" href="#"><span class="dot"></span>Financeiro</a>
      <a class="nav-item" href="#"><span class="dot"></span>Comunicações</a>
      <a class="nav-item" href="#"><span class="dot"></span>Automações</a>
      <a class="nav-item" href="#"><span class="dot"></span>Relatórios</a>

      <div class="nav-section">Administração</div>
      <a class="nav-item" href="#"><span class="dot"></span>Visão administrativa</a>
      <a class="nav-item" href="#"><span class="dot"></span>Usuários</a>
      <a class="nav-item" href="#"><span class="dot"></span>Perfis e permissões</a>
      <a class="nav-item" href="#"><span class="dot"></span>Integrações</a>
      <a class="nav-item active" href="#"><span class="dot"></span>Webhooks recebidos</a>
      <a class="nav-item" href="#"><span class="dot"></span>Logs e auditoria</a>
      <a class="nav-item" href="#"><span class="dot"></span>Segurança e 2FA</a>
      <a class="nav-item" href="#"><span class="dot"></span>Backup e retenção</a>

      <div class="sidebar-footer">
        <b>Governança ativa</b>
        <p>2 endpoints aguardam aprovação humana antes de aceitar payloads externos.</p>
        <button class="btn small blue" data-action="openApproval">Revisar fila</button>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="btn ghost mobile-menu" id="mobileMenu">☰</button>
        <div class="search">
          <span>⌕</span>
          <input id="globalSearch" type="search" placeholder="Buscar endpoint, origem, contrato, log ou responsável">
        </div>
        <button class="btn primary top-new" data-action="openDrawer">Novo webhook</button>
        <div class="top-pill hide-xs">⏱ <span id="timer">00:42:17</span></div>
        <div class="top-pill warn">⚙ 7 automações</div>
        <div class="top-pill ok">Integrações estáveis</div>
        <button class="btn blue hide-sm" data-action="openAI">IA contextual</button>
        <div class="user-chip">
          <div class="avatar">MD</div>
          <div class="user-text">
            <b>Maria Demo</b>
            <span>Admin técnica</span>
          </div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb">
          <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Webhooks recebidos</strong>
        </div>

        <div class="header">
          <div class="title-wrap">
            <h1>Webhooks recebidos</h1>
            <p>Controle técnico e auditável dos eventos externos que entram no LegalOS, com escopo, segredo mascarado, contrato vinculado, teste dry-run, aprovação humana e trilha de auditoria preservada.</p>
            <div class="badges">
              <span class="badge ok">12 endpoints monitorados</span>
              <span class="badge warn">2 aguardando aprovação</span>
              <span class="badge danger">1 falha recuperável</span>
              <span class="badge blue">LGPD: retenção 180 dias</span>
              <span class="badge purple">IA em modo recomendação</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="btn blue" data-action="openSimulation">Simular payload</button>
            <button class="btn" data-action="exportAudit">Exportar auditoria</button>
            <button class="btn primary" data-action="openDrawer">Adicionar webhook</button>
          </div>
        </div>

        <nav class="admin-tabs">
          <button class="active" data-view="dados">Com dados</button>
          <button data-view="loading">Carregando</button>
          <button data-view="empty">Vazio</button>
          <button data-view="noresult">Filtro sem resultado</button>
          <button data-view="error">Erro recuperável</button>
          <button data-view="pending">Integração pendente</button>
          <button data-view="permission">Sem permissão</button>
        </nav>

        <section class="state-panel active" id="view-dados">
          <div class="status-grid">
            <article class="metric ok">
              <div class="label">Saúde geral <span>24h</span></div>
              <div class="value">98,7%</div>
              <div class="hint">1.284 eventos aceitos, 17 rejeitados por assinatura inválida.</div>
            </article>
            <article class="metric warn">
              <div class="label">Aguardando aprovação <span>humana</span></div>
              <div class="value">2</div>
              <div class="hint">Endpoints novos sem aceite de risco por sócio gestor.</div>
            </article>
            <article class="metric blue">
              <div class="label">Limite mensal <span>jun/2026</span></div>
              <div class="value">43%</div>
              <div class="hint">21.640 de 50.000 eventos contratados consumidos.</div>
            </article>
            <article class="metric danger">
              <div class="label">Falhas recuperáveis <span>última hora</span></div>
              <div class="value">6</div>
              <div class="hint">Retry automático ativo para publicações de prazos.</div>
            </article>
            <article class="metric purple">
              <div class="label">Dry-runs salvos <span>auditoria</span></div>
              <div class="value">18</div>
              <div class="hint">Simulações preservadas com hash e responsável técnico.</div>
            </article>
          </div>

          <div class="layout">
            <aside class="panel">
              <div class="panel-head">
                <div>
                  <h2>Navegação administrativa</h2>
                  <span>Configuração, permissões e teste</span>
                </div>
              </div>
              <div class="panel-body">
                <div class="field">
                  <label>Ambiente operacional</label>
                  <select class="select" id="environmentSelect">
                    <option>Produção controlada</option>
                    <option>Homologação</option>
                    <option>Sandbox interno</option>
                  </select>
                </div>
                <div class="field">
                  <label>Responsável técnico padrão</label>
                  <select class="select">
                    <option>João Exemplo Santos · integrações</option>
                    <option>Maria Demo Oliveira · compliance</option>
                    <option>Equipe Administração · restrito</option>
                  </select>
                </div>
                <div class="field">
                  <label>Webhook base</label>
                  <div class="masked">
                    <span id="secretValue">https://legalos.test/hooks/••••••••••••</span>
                    <button class="btn small" data-action="requestSecret">Ver</button>
                  </div>
                </div>
                <div class="permission-box">
                  Valores sensíveis ficam mascarados. Exibição exige permissão “admin.webhook.secret.read”, justificativa e registro em auditoria.
                </div>
                <div class="divider"></div>
                <div class="field">
                  <label>Política de retenção dos payloads</label>
                  <select class="select">
                    <option>180 dias · metadados + payload mascarado</option>
                    <option>90 dias · somente metadados</option>
                    <option>365 dias · compliance avançado</option>
                  </select>
                </div>
                <div class="field">
                  <label>Contrato vinculado</label>
                  <select class="select">
                    <option>Contrato Demo · Integrações externas</option>
                    <option>Contrato Demo · Automação de publicações</option>
                    <option>Sem contrato vinculado</option>
                  </select>
                </div>
                <div class="field">
                  <label>Aprovação para alteração crítica</label>
                  <select class="select">
                    <option>Sócio gestor + responsável técnico</option>
                    <option>DPO/Compliance + responsável técnico</option>
                    <option>Somente admin técnico</option>
                  </select>
                </div>
                <button class="btn primary" style="width:100%" data-action="confirmSave">Salvar configuração</button>
              </div>
            </aside>

            <section class="workspace">
              <div class="panel">
                <div class="toolbar">
                  <div class="filters">
                    <input class="input" id="tableFilter" placeholder="Filtrar por origem, escopo ou status">
                    <select class="select" style="width:170px" id="statusFilter">
                      <option value="todos">Todos os status</option>
                      <option value="Ativo">Ativo</option>
                      <option value="Pendente">Pendente</option>
                      <option value="Falha">Falha</option>
                      <option value="Revogado">Revogado</option>
                    </select>
                    <div class="segmented">
                      <button class="active" data-seg="todos">Todos</button>
                      <button data-seg="externos">Externos</button>
                      <button data-seg="criticos">Críticos</button>
                    </div>
                  </div>
                  <div class="filters">
                    <button class="btn small" data-action="openLogs">Ver logs</button>
                    <button class="btn small blue" data-action="openSimulation">Teste dry-run</button>
                  </div>
                </div>

                <div class="bulk-bar" id="bulkBar">
                  <span><b id="bulkCount">0</b> endpoints selecionados para ação em lote.</span>
                  <div>
                    <button class="btn small" data-action="bulkApprove">Aprovar selecionados</button>
                    <button class="btn small danger" data-action="bulkRevoke">Revogar selecionados</button>
                  </div>
                </div>

                <div class="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th><input type="checkbox" id="selectAll"></th>
                        <th>Endpoint</th>
                        <th>Origem / vínculo</th>
                        <th>Status</th>
                        <th>Escopo e permissão</th>
                        <th>Último teste</th>
                        <th>Risco</th>
                        <th>Custo / limite</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody id="webhookRows">
                      <tr class="selected" data-status="Ativo" data-seg="externos criticos" data-id="atlas">
                        <td><input type="checkbox" class="row-check"></td>
                        <td>
                          <div class="endpoint">
                            <b>Entrada CRM · Atlas Equipamentos</b>
                            <code>/hooks/inbound/crm-atlas</code>
                          </div>
                        </td>
                        <td>
                          <b>Atlas Equipamentos Ltda.</b>
                          <div class="mini">Contrato Demo · CRM empresarial</div>
                        </td>
                        <td><span class="status ok">Ativo</span></td>
                        <td>
                          <div class="tag-list">
                            <span class="tag">crm.lead.create</span>
                            <span class="tag">pessoa.read</span>
                            <span class="tag">sem financeiro</span>
                          </div>
                        </td>
                        <td>
                          <b>22/06/2026 14:18</b>
                          <div class="mini">HTTP 202 · 184ms</div>
                        </td>
                        <td><span class="status warn">Médio</span></td>
                        <td>
                          <b>8.240/mês</b>
                          <div class="mini">limite 15.000</div>
                        </td>
                        <td>
                          <button class="btn small blue" data-action="selectAtlas">Abrir</button>
                        </td>
                      </tr>
                      <tr data-status="Pendente" data-seg="externos" data-id="horizonte">
                        <td><input type="checkbox" class="row-check"></td>
                        <td>
                          <div class="endpoint">
                            <b>Publicações · Grupo Horizonte</b>
                            <code>/hooks/inbound/publicacoes-horizonte</code>
                          </div>
                        </td>
                        <td>
                          <b>Grupo Horizonte S.A.</b>
                          <div class="mini">Publicação fictícia de 19/06/2026</div>
                        </td>
                        <td><span class="status purple">Aguardando aprovação</span></td>
                        <td>
                          <div class="tag-list">
                            <span class="tag">processo.event.create</span>
                            <span class="tag">prazo.suggest</span>
                          </div>
                        </td>
                        <td>
                          <b>21/06/2026 18:03</b>
                          <div class="mini">Dry-run · não gravou dados</div>
                        </td>
                        <td><span class="status warn">Médio</span></td>
                        <td>
                          <b>1.120/mês</b>
                          <div class="mini">limite 5.000</div>
                        </td>
                        <td>
                          <button class="btn small blue" data-action="selectHorizonte">Abrir</button>
                        </td>
                      </tr>
                      <tr data-status="Falha" data-seg="criticos" data-id="financeiro">
                        <td><input type="checkbox" class="row-check"></td>
                        <td>
                          <div class="endpoint">
                            <b>Financeiro · Baixas externas</b>
                            <code>/hooks/inbound/financeiro-baixas</code>
                          </div>
                        </td>
                        <td>
                          <b>Documento Demo</b>
                          <div class="mini">Conciliação com recebíveis fictícios</div>
                        </td>
                        <td><span class="status danger">Falha recuperável</span></td>
                        <td>
                          <div class="tag-list">
                            <span class="tag">financeiro.baixa.create</span>
                            <span class="tag">auditoria.required</span>
                          </div>
                        </td>
                        <td>
                          <b>22/06/2026 15:04</b>
                          <div class="mini">HTTP 409 · duplicidade</div>
                        </td>
                        <td><span class="status danger">Alto</span></td>
                        <td>
                          <b>3.910/mês</b>
                          <div class="mini">limite 8.000</div>
                        </td>
                        <td>
                          <button class="btn small blue" data-action="selectFinanceiro">Abrir</button>
                        </td>
                      </tr>
                      <tr data-status="Ativo" data-seg="externos" data-id="documentos">
                        <td><input type="checkbox" class="row-check"></td>
                        <td>
                          <div class="endpoint">
                            <b>Documentos · Assinatura concluída</b>
                            <code>/hooks/inbound/doc-sign</code>
                          </div>
                        </td>
                        <td>
                          <b>Contrato Demo</b>
                          <div class="mini">Assinaturas eletrônicas demonstrativas</div>
                        </td>
                        <td><span class="status ok">Ativo</span></td>
                        <td>
                          <div class="tag-list">
                            <span class="tag">documento.status.update</span>
                            <span class="tag">contrato.read</span>
                          </div>
                        </td>
                        <td>
                          <b>22/06/2026 13:42</b>
                          <div class="mini">HTTP 200 · 96ms</div>
                        </td>
                        <td><span class="status blue">Baixo</span></td>
                        <td>
                          <b>5.330/mês</b>
                          <div class="mini">limite 12.000</div>
                        </td>
                        <td>
                          <button class="btn small blue" data-action="selectDocumentos">Abrir</button>
                        </td>
                      </tr>
                      <tr data-status="Revogado" data-seg="criticos" data-id="legado">
                        <td><input type="checkbox" class="row-check"></td>
                        <td>
                          <div class="endpoint">
                            <b>Legado · Protocolo antigo</b>
                            <code>/hooks/inbound/legacy-2025</code>
                          </div>
                        </td>
                        <td>
                          <b>Integração encerrada</b>
                          <div class="mini">Revogado por João Exemplo Santos</div>
                        </td>
                        <td><span class="status danger">Revogado</span></td>
                        <td>
                          <div class="tag-list">
                            <span class="tag">bloqueado</span>
                            <span class="tag">somente auditoria</span>
                          </div>
                        </td>
                        <td>
                          <b>18/06/2026 09:10</b>
                          <div class="mini">HTTP 410 · endpoint desativado</div>
                        </td>
                        <td><span class="status danger">Crítico</span></td>
                        <td>
                          <b>0/mês</b>
                          <div class="mini">sem consumo</div>
                        </td>
                        <td>
                          <button class="btn small blue" data-action="selectLegado">Abrir</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="panel">
                <div class="panel-head">
                  <div>
                    <h2>Teste, simulação e estados operacionais</h2>
                    <span>Dry-run com fonte, vínculo, status e auditoria</span>
                  </div>
                  <button class="btn small blue" data-action="runDry">Executar dry-run</button>
                </div>
                <div class="panel-body">
                  <div class="form-row">
                    <div class="field">
                      <label>Endpoint para teste</label>
                      <select class="select" id="dryEndpoint">
                        <option>Entrada CRM · Atlas Equipamentos</option>
                        <option>Publicações · Grupo Horizonte</option>
                        <option>Financeiro · Baixas externas</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Modo de execução</label>
                      <select class="select">
                        <option>Dry-run · validar sem gravar</option>
                        <option>Teste controlado · gravar em sandbox</option>
                        <option>Produção · exige aprovação</option>
                      </select>
                    </div>
                  </div>
                  <div class="field">
                    <label>Payload demonstrativo</label>
                    <textarea class="textarea" id="payloadBox">{
  "evento": "lead.criado",
  "origem": "Atlas Equipamentos Ltda.",
  "email": "contato@atlas-demo.test",
  "contrato_vinculado": "Contrato Demo",
  "hash_fonte": "demo_7f1c9a"
}</textarea>
                  </div>
                  <div class="dry-run show" id="dryResult">
                    <h4>Dry-run pronto para revisão humana</h4>
                    <p>O payload foi validado contra assinatura HMAC mascarada, escopo permitido e limite mensal. Nenhum dado foi gravado em produção.</p>
                    <div class="divider"></div>
                    <div class="json-box" id="dryJson">{
  "status": "validado",
  "http_previsto": 202,
  "vinculo": "Contrato Demo · CRM empresarial",
  "permissao": "crm.lead.create",
  "auditoria": "DRY-20260622-1418-DEMO",
  "risco": "medio",
  "acao_humana": "revisar antes de ativar mapeamento automático"
}</div>
                  </div>
                </div>
              </div>
            </section>

            <aside class="right-col panel" id="previewPanel">
              <div class="panel-head">
                <div>
                  <h2>Preview do endpoint</h2>
                  <span id="previewSubtitle">Entrada CRM · Atlas Equipamentos</span>
                </div>
                <button class="btn small" data-action="openDetail">Expandir</button>
              </div>
              <div class="panel-body">
                <div class="preview-tabs">
                  <button class="active" data-preview-tab="resumo">Resumo</button>
                  <button data-preview-tab="permissoes">Permissões</button>
                  <button data-preview-tab="logs">Logs</button>
                  <button data-preview-tab="ia">IA</button>
                </div>

                <div class="preview-content" id="preview-resumo">
                  <div class="detail-card">
                    <h4>Configuração selecionada</h4>
                    <div class="kv">
                      <span>Status</span><span><span class="status ok">Ativo</span></span>
                      <span>Fonte</span><span>Sistema externo demonstrativo</span>
                      <span>Endpoint</span><span>/hooks/inbound/crm-atlas</span>
                      <span>Segredo</span><span>whsec_••••••••••••_demo</span>
                      <span>Certificado</span><span>TLS demo válido até 30/09/2026</span>
                      <span>Responsável</span><span>João Exemplo Santos</span>
                      <span>Contrato</span><span>Contrato Demo · CRM empresarial</span>
                    </div>
                  </div>
                  <div class="detail-card">
                    <h4>Último evento aceito</h4>
                    <div class="kv">
                      <span>Data</span><span>22/06/2026 14:18:02</span>
                      <span>HTTP</span><span>202 · enfileirado</span>
                      <span>Hash</span><span>evt_demo_7f1c9a</span>
                      <span>Retenção</span><span>180 dias com payload mascarado</span>
                    </div>
                  </div>
                  <button class="btn blue" style="width:100%" data-action="openSimulation">Simular novo evento</button>
                </div>

                <div class="preview-content hidden" id="preview-permissoes">
                  <div class="detail-card">
                    <h4>Matriz de permissões</h4>
                    <div class="tag-list">
                      <span class="tag">crm.lead.create</span>
                      <span class="tag">pessoa.read</span>
                      <span class="tag">auditoria.write</span>
                      <span class="tag">financeiro.blocked</span>
                      <span class="tag">documento.blocked</span>
                    </div>
                  </div>
                  <div class="permission-box">
                    Escopo financeiro bloqueado. Qualquer ampliação exige aprovação de sócio gestor e justificativa vinculada ao contrato.
                  </div>
                  <div class="divider"></div>
                  <button class="btn danger" style="width:100%" data-action="confirmRevoke">Revogar ou desativar</button>
                </div>

                <div class="preview-content hidden" id="preview-logs">
                  <div class="log-list">
                    <div class="log-item">
                      <b>22/06/2026 14:18 · Evento aceito</b>
                      <p>Payload validado, escopo permitido e lead enfileirado para revisão de CRM.</p>
                      <code>AUD-WHK-20260622-141802</code>
                    </div>
                    <div class="log-item">
                      <b>22/06/2026 13:55 · Segredo mascarado consultado</b>
                      <p>Maria Demo Oliveira solicitou exibição parcial com justificativa técnica.</p>
                      <code>AUD-SEC-20260622-135512</code>
                    </div>
                    <div class="log-item">
                      <b>21/06/2026 18:42 · Dry-run executado</b>
                      <p>Nenhuma gravação em produção. Resultado preservado para auditoria.</p>
                      <code>DRY-20260621-184233</code>
                    </div>
                  </div>
                </div>

                <div class="preview-content hidden" id="preview-ia">
                  <div class="ia-card">
                    <h4>IA contextual <span class="status blue">Auditável</span></h4>
                    <p>Recomendação: manter endpoint ativo, mas reduzir retenção de campos livres para 90 dias e exigir revisão humana quando o payload mencionar urgência processual.</p>
                  </div>
                  <div class="divider"></div>
                  <div class="detail-card">
                    <h4>Base da análise</h4>
                    <div class="kv">
                      <span>Fontes</span><span>18 dry-runs, 126 logs, matriz de permissão</span>
                      <span>Limite</span><span>IA não altera configuração sem confirmação humana</span>
                      <span>Registro</span><span>IA-AUD-20260622-1510</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section class="state-panel" id="view-loading">
          <div class="panel">
            <div class="panel-head">
              <h2>Carregando webhooks recebidos</h2>
              <span>Buscando configurações, permissões e logs</span>
            </div>
            <div class="panel-body">
              <div class="state-grid">
                <div class="state-card">
                  <div class="skeleton" style="width:60%"></div>
                  <div class="skeleton" style="width:92%"></div>
                  <div class="skeleton" style="width:74%"></div>
                  <div class="skeleton" style="width:86%"></div>
                </div>
                <div class="state-card">
                  <div class="skeleton" style="width:45%"></div>
                  <div class="skeleton" style="width:88%"></div>
                  <div class="skeleton" style="width:70%"></div>
                  <div class="skeleton" style="width:56%"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="state-panel" id="view-empty">
          <div class="panel">
            <div class="panel-body">
              <div class="empty-illustration">
                <b>Nenhum webhook recebido configurado</b>
                <p>Crie o primeiro endpoint, defina escopo mínimo, segredo de assinatura, contrato vinculado e aprovação humana antes de aceitar eventos externos.</p>
                <button class="btn primary" data-action="openDrawer">Adicionar primeiro webhook</button>
              </div>
            </div>
          </div>
        </section>

        <section class="state-panel" id="view-noresult">
          <div class="panel">
            <div class="panel-body">
              <div class="empty-illustration">
                <b>Nenhum resultado para o filtro aplicado</b>
                <p>Não encontramos endpoints com “financeiro + ativo + baixa rejeitada”. Ajuste o filtro ou exporte logs para auditoria técnica.</p>
                <button class="btn blue" data-action="clearFilters">Limpar filtros</button>
              </div>
            </div>
          </div>
        </section>

        <section class="state-panel" id="view-error">
          <div class="panel">
            <div class="panel-head">
              <h2>Erro recuperável na integração</h2>
              <span>Última tentativa: 22/06/2026 15:04</span>
            </div>
            <div class="panel-body">
              <div class="state-card">
                <h4>HTTP 409 · duplicidade de evento financeiro</h4>
                <p>O webhook de baixas externas recebeu o mesmo identificador duas vezes. A gravação foi bloqueada, mas o evento foi preservado para conciliação manual.</p>
                <div class="divider"></div>
                <div class="tag-list">
                  <span class="tag">fonte: financeiro-baixas</span>
                  <span class="tag">vínculo: Documento Demo</span>
                  <span class="tag">auditoria: AUD-ERR-20260622-1504</span>
                </div>
                <div class="divider"></div>
                <button class="btn blue" data-action="retryError">Reprocessar com dry-run</button>
                <button class="btn" data-action="openLogs">Ver logs técnicos</button>
              </div>
            </div>
          </div>
        </section>

        <section class="state-panel" id="view-pending">
          <div class="panel">
            <div class="panel-head">
              <h2>Integrações pendentes de aprovação</h2>
              <span>2 endpoints aguardam aceite de risco</span>
            </div>
            <div class="panel-body">
              <div class="state-grid">
                <div class="state-card">
                  <h4>Publicações · Grupo Horizonte</h4>
                  <p>Escopo solicitado: criar eventos processuais e sugerir prazos. Exige aprovação por potencial impacto operacional.</p>
                  <div class="divider"></div>
                  <button class="btn primary" data-action="openApproval">Aprovar com registro</button>
                </div>
                <div class="state-card">
                  <h4>Triagem IA · Documentos externos</h4>
                  <p>Endpoint em homologação. IA poderá classificar documentos, mas não deve mover arquivos sem confirmação humana.</p>
                  <div class="divider"></div>
                  <button class="btn primary" data-action="openApproval">Revisar aprovação</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="state-panel" id="view-permission">
          <div class="panel">
            <div class="panel-body">
              <div class="empty-illustration">
                <b>Sem permissão para visualizar segredo e payload bruto</b>
                <p>Seu perfil atual permite ver metadados, status, custo, limites e logs mascarados. Para abrir segredos ou payloads completos, solicite permissão temporária com justificativa.</p>
                <button class="btn blue" data-action="requestSecret">Solicitar acesso temporário</button>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="drawer" id="drawer">
    <div class="drawer-head">
      <div>
        <h2 id="drawerTitle">Adicionar webhook recebido</h2>
        <p id="drawerSubtitle">Configure fonte externa, assinatura, escopo mínimo, contrato vinculado e teste dry-run antes da ativação.</p>
      </div>
      <button class="btn small ghost" data-action="closeDrawer">✕</button>
    </div>
    <div class="drawer-body">
      <div class="preview-tabs">
        <button class="active" data-drawer-step="1">1. Fonte</button>
        <button data-drawer-step="2">2. Segurança</button>
        <button data-drawer-step="3">3. Permissões</button>
        <button data-drawer-step="4">4. Auditoria</button>
      </div>

      <section class="drawer-step" id="drawer-step-1">
        <div class="field">
          <label>Nome operacional do endpoint</label>
          <input class="input" value="Publicações · Grupo Horizonte">
        </div>
        <div class="form-row">
          <div class="field">
            <label>Fonte externa</label>
            <input class="input" value="sistema-publicacoes-demo.test">
          </div>
          <div class="field">
            <label>Responsável</label>
            <select class="select">
              <option>João Exemplo Santos</option>
              <option>Maria Demo Oliveira</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label>Contrato ou política vinculada</label>
          <select class="select">
            <option>Contrato Demo · Automação de publicações</option>
            <option>Política Demo · Retenção e auditoria</option>
          </select>
        </div>
        <div class="field">
          <label>URL de entrada gerada</label>
          <div class="masked">https://legalos.test/hooks/inbound/••••••••••••</div>
        </div>
      </section>

      <section class="drawer-step hidden" id="drawer-step-2">
        <div class="field">
          <label>Método de assinatura</label>
          <select class="select">
            <option>HMAC SHA-256 com segredo rotativo</option>
            <option>mTLS com certificado demonstrativo</option>
            <option>IP allowlist + HMAC</option>
          </select>
        </div>
        <div class="field">
          <label>Segredo mascarado</label>
          <div class="masked">whsec_••••••••••••••••••••_demo <button class="btn small" data-action="rotateSecret">Rotacionar</button></div>
        </div>
        <div class="form-row">
          <div class="field">
            <label>Vencimento do segredo</label>
            <input class="input" type="date" value="2026-09-30">
          </div>
          <div class="field">
            <label>Tolerância de timestamp</label>
            <select class="select">
              <option>5 minutos</option>
              <option>10 minutos</option>
              <option>30 minutos</option>
            </select>
          </div>
        </div>
        <div class="permission-box">Rotacionar segredo desativa assinaturas antigas após janela de 24 horas e exige registro em auditoria.</div>
      </section>

      <section class="drawer-step hidden" id="drawer-step-3">
        <div class="field">
          <label>Escopos permitidos</label>
          <div class="tag-list">
            <span class="tag">processo.event.create</span>
            <span class="tag">prazo.suggest</span>
            <span class="tag">auditoria.write</span>
            <span class="tag">financeiro.blocked</span>
            <span class="tag">segredo.read.blocked</span>
          </div>
        </div>
        <div class="field">
          <label>Regras de bloqueio</label>
          <textarea class="textarea">Bloquear payload sem assinatura válida.
Bloquear eventos financeiros.
Exigir aprovação humana para sugestão de prazo crítico.
Mascarar partes livres que contenham dados pessoais.</textarea>
        </div>
        <div class="field">
          <label>Perfil mínimo para editar</label>
          <select class="select">
            <option>Administrador técnico + sócio gestor</option>
            <option>DPO/Compliance + administrador técnico</option>
          </select>
        </div>
      </section>

      <section class="drawer-step hidden" id="drawer-step-4">
        <div class="field">
          <label>Retenção de payload</label>
          <select class="select">
            <option>180 dias · payload mascarado</option>
            <option>90 dias · metadados somente</option>
          </select>
        </div>
        <div class="field">
          <label>Justificativa administrativa</label>
          <textarea class="textarea">Endpoint necessário para registrar publicações fictícias e sugerir triagem operacional, sem criação automática de prazo definitivo.</textarea>
        </div>
        <div class="dry-run show">
          <h4>Checklist antes de salvar</h4>
          <p>Fonte definida, segredo mascarado, escopo mínimo, contrato vinculado, aprovação exigida e teste dry-run pendente.</p>
        </div>
      </section>
    </div>
    <div class="drawer-foot">
      <button class="btn" data-action="closeDrawer">Cancelar</button>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn blue" data-action="runDrawerDry">Testar antes de salvar</button>
        <button class="btn primary" data-action="confirmSave">Salvar e enviar para aprovação</button>
      </div>
    </div>
  </aside>

  <div class="modal-backdrop" id="modalBackdrop"></div>
  <section class="modal" id="confirmModal">
    <div class="modal-head">
      <h3 id="modalTitle">Confirmar ação crítica</h3>
      <p id="modalText">Esta ação altera configuração administrativa sensível e será registrada com fonte, vínculo, responsável, status e auditoria.</p>
    </div>
    <div class="modal-body">
      <div class="field">
        <label>Justificativa obrigatória</label>
        <textarea class="textarea" id="confirmReason">Ajuste técnico demonstrativo validado em dry-run e vinculado ao Contrato Demo.</textarea>
      </div>
      <div class="detail-card">
        <h4>Registro que será gravado</h4>
        <div class="kv">
          <span>Responsável</span><span>Maria Demo Oliveira</span>
          <span>Permissão</span><span>admin.webhook.write</span>
          <span>Fonte</span><span>Administração · Webhooks recebidos</span>
          <span>Status</span><span>Aguardando aprovação</span>
          <span>Auditoria</span><span>AUD-CONF-20260622-DEMO</span>
        </div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-action="closeModal">Cancelar</button>
      <button class="btn primary" data-action="approveModal">Confirmar com auditoria</button>
    </div>
  </section>

  <section class="modal" id="secretModal">
    <div class="modal-head">
      <h3>Solicitação para visualizar valor sensível</h3>
      <p>O segredo completo não é exibido por padrão. A solicitação cria um evento de auditoria e pode exigir aprovação temporária.</p>
    </div>
    <div class="modal-body">
      <div class="permission-box">
        Permissão necessária: admin.webhook.secret.read. Escopo atual: metadados, status, custo e logs mascarados.
      </div>
      <div class="divider"></div>
      <div class="field">
        <label>Motivo técnico</label>
        <select class="select">
          <option>Validar assinatura de integração</option>
          <option>Rotacionar segredo comprometido</option>
          <option>Auditoria de incidente</option>
        </select>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-action="closeModal">Cancelar</button>
      <button class="btn blue" data-action="requestAccess">Solicitar acesso temporário</button>
    </div>
  </section>

  <section class="modal" id="simulationModal">
    <div class="modal-head">
      <h3>Simular payload recebido</h3>
      <p>O teste abaixo valida assinatura, escopo, contrato vinculado, custo estimado e impacto sem gravar dados reais.</p>
    </div>
    <div class="modal-body">
      <div class="field">
        <label>Payload de simulação</label>
        <textarea class="textarea">{
  "evento": "publicacao.recebida",
  "cliente": "Grupo Horizonte S.A.",
  "email_responsavel": "operacoes@horizonte-demo.test",
  "data_publicacao": "2026-06-19",
  "origem": "Publicação fictícia de 19/06/2026"
}</textarea>
      </div>
      <div class="json-box">Resultado previsto:
- Assinatura: válida
- Escopo: processo.event.create permitido
- Gravação: bloqueada em dry-run
- Aprovação: necessária antes de produção
- Auditoria: DRY-SIM-20260622-DEMO</div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-action="closeModal">Fechar</button>
      <button class="btn primary" data-action="runSimulation">Executar simulação</button>
    </div>
  </section>

  <section class="bottom-sheet" id="bottomSheet">
    <div class="drawer-head">
      <div>
        <h2>Preview do endpoint</h2>
        <p>Entrada CRM · Atlas Equipamentos</p>
      </div>
      <button class="btn small ghost" data-action="closeBottom">✕</button>
    </div>
    <div class="drawer-body">
      <div class="detail-card">
        <h4>Resumo mobile</h4>
        <div class="kv">
          <span>Status</span><span><span class="status ok">Ativo</span></span>
          <span>Endpoint</span><span>/hooks/inbound/crm-atlas</span>
          <span>Segredo</span><span>whsec_••••••••</span>
          <span>Auditoria</span><span>AUD-WHK-20260622</span>
        </div>
      </div>
      <button class="btn blue" style="width:100%" data-action="openSimulation">Simular payload</button>
    </div>
  </section>

  <div class="toast-log" id="noticeArea"></div>

  <script>
    const $ = (sel, root=document) => root.querySelector(sel);
    const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

    const sidebar = $('#sidebar');
    const drawer = $('#drawer');
    const drawerBackdrop = $('#drawerBackdrop');
    const modalBackdrop = $('#modalBackdrop');
    const confirmModal = $('#confirmModal');
    const secretModal = $('#secretModal');
    const simulationModal = $('#simulationModal');
    const bottomSheet = $('#bottomSheet');
    const noticeArea = $('#noticeArea');

    const previewData = {
      atlas: {
        title:'Entrada CRM · Atlas Equipamentos',
        subtitle:'Entrada CRM · Atlas Equipamentos',
        status:'<span class="status ok">Ativo</span>',
        endpoint:'/hooks/inbound/crm-atlas',
        source:'Sistema externo demonstrativo',
        secret:'whsec_••••••••••••_demo',
        cert:'TLS demo válido até 30/09/2026',
        owner:'João Exemplo Santos',
        contract:'Contrato Demo · CRM empresarial',
        last:'22/06/2026 14:18:02',
        http:'202 · enfileirado',
        hash:'evt_demo_7f1c9a',
        retention:'180 dias com payload mascarado'
      },
      horizonte: {
        title:'Publicações · Grupo Horizonte',
        subtitle:'Publicações · Grupo Horizonte',
        status:'<span class="status purple">Aguardando aprovação</span>',
        endpoint:'/hooks/inbound/publicacoes-horizonte',
        source:'Publicação fictícia de 19/06/2026',
        secret:'whsec_••••••••••••_pending',
        cert:'TLS demo pendente até aprovação',
        owner:'Maria Demo Oliveira',
        contract:'Contrato Demo · Automação de publicações',
        last:'21/06/2026 18:03:41',
        http:'Dry-run · sem gravação',
        hash:'dry_demo_19jun',
        retention:'90 dias em homologação'
      },
      financeiro: {
        title:'Financeiro · Baixas externas',
        subtitle:'Financeiro · Baixas externas',
        status:'<span class="status danger">Falha recuperável</span>',
        endpoint:'/hooks/inbound/financeiro-baixas',
        source:'Conciliação demonstrativa',
        secret:'whsec_••••••••••••_fin',
        cert:'mTLS demo válido até 15/08/2026',
        owner:'João Exemplo Santos',
        contract:'Documento Demo · Conciliação',
        last:'22/06/2026 15:04:09',
        http:'409 · duplicidade',
        hash:'err_demo_409',
        retention:'365 dias para incidente'
      },
      documentos: {
        title:'Documentos · Assinatura concluída',
        subtitle:'Documentos · Assinatura concluída',
        status:'<span class="status ok">Ativo</span>',
        endpoint:'/hooks/inbound/doc-sign',
        source:'Assinador demonstrativo',
        secret:'whsec_••••••••••••_docs',
        cert:'TLS demo válido até 20/11/2026',
        owner:'Maria Demo Oliveira',
        contract:'Contrato Demo · Assinatura eletrônica',
        last:'22/06/2026 13:42:30',
        http:'200 · atualizado',
        hash:'evt_doc_demo',
        retention:'180 dias com anexos bloqueados'
      },
      legado: {
        title:'Legado · Protocolo antigo',
        subtitle:'Legado · Protocolo antigo',
        status:'<span class="status danger">Revogado</span>',
        endpoint:'/hooks/inbound/legacy-2025',
        source:'Integração encerrada',
        secret:'revogado · não disponível',
        cert:'Certificado expirado em 31/12/2025',
        owner:'João Exemplo Santos',
        contract:'Sem contrato ativo',
        last:'18/06/2026 09:10:00',
        http:'410 · endpoint desativado',
        hash:'revoked_demo',
        retention:'Somente auditoria'
      }
    };

    function notice(title, text){
      const el = document.createElement('div');
      el.className = 'notice';
      el.innerHTML = '<b>'+title+'</b><span>'+text+'</span>';
      noticeArea.appendChild(el);
      setTimeout(()=>{ el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; }, 3800);
      setTimeout(()=> el.remove(), 4300);
    }

    function openDrawer(){
      drawer.classList.add('show');
      drawerBackdrop.classList.add('show');
    }
    function closeDrawer(){
      drawer.classList.remove('show');
      drawerBackdrop.classList.remove('show');
    }
    function openModal(modal){
      modalBackdrop.classList.add('show');
      modal.classList.add('show');
    }
    function closeModal(){
      modalBackdrop.classList.remove('show');
      $$('.modal').forEach(m=>m.classList.remove('show'));
    }
    function updatePreview(key){
      const d = previewData[key] || previewData.atlas;
      $('#previewSubtitle').textContent = d.subtitle;
      $('#preview-resumo').innerHTML = `
        <div class="detail-card">
          <h4>Configuração selecionada</h4>
          <div class="kv">
            <span>Status</span><span>${d.status}</span>
            <span>Fonte</span><span>${d.source}</span>
            <span>Endpoint</span><span>${d.endpoint}</span>
            <span>Segredo</span><span>${d.secret}</span>
            <span>Certificado</span><span>${d.cert}</span>
            <span>Responsável</span><span>${d.owner}</span>
            <span>Contrato</span><span>${d.contract}</span>
          </div>
        </div>
        <div class="detail-card">
          <h4>Último evento aceito</h4>
          <div class="kv">
            <span>Data</span><span>${d.last}</span>
            <span>HTTP</span><span>${d.http}</span>
            <span>Hash</span><span>${d.hash}</span>
            <span>Retenção</span><span>${d.retention}</span>
          </div>
        </div>
        <button class="btn blue" style="width:100%" data-action="openSimulation">Simular novo evento</button>
      `;
      $$('tbody tr').forEach(tr=>tr.classList.toggle('selected', tr.dataset.id === key));
      if (window.innerWidth <= 560) bottomSheet.classList.add('show');
    }

    function switchMainView(view){
      $$('.state-panel').forEach(p=>p.classList.remove('active'));
      const target = $('#view-' + view);
      if(target) target.classList.add('active');
      $$('.admin-tabs button').forEach(b=>b.classList.toggle('active', b.dataset.view === view));
    }

    function filterTable(){
      const text = ($('#tableFilter')?.value || '').toLowerCase();
      const status = $('#statusFilter')?.value || 'todos';
      let visible = 0;
      $$('#webhookRows tr').forEach(row=>{
        const matchText = row.innerText.toLowerCase().includes(text);
        const matchStatus = status === 'todos' || row.dataset.status === status;
        const show = matchText && matchStatus;
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      if(visible === 0 && $('#view-dados').classList.contains('active')){
        notice('Filtro sem resultado', 'Nenhum endpoint corresponde aos critérios aplicados na tabela.');
      }
    }

    function updateBulk(){
      const checked = $$('.row-check').filter(c=>c.checked);
      $('#bulkCount').textContent = checked.length;
      $('#bulkBar').classList.toggle('show', checked.length > 0);
    }

    function runDry(){
      const endpoint = $('#dryEndpoint').value;
      $('#dryResult').classList.add('show');
      $('#dryJson').textContent = JSON.stringify({
        status:'validado',
        endpoint:endpoint,
        http_previsto:202,
        gravacao:'bloqueada_em_dry_run',
        vinculo:'Contrato Demo',
        auditoria:'DRY-20260622-' + Math.floor(Math.random()*9000+1000),
        risco:'medio',
        aprovacao_humana:'necessaria_para_producao'
      }, null, 2);
      notice('Dry-run executado', 'Simulação concluída sem gravação em produção e com trilha de auditoria demonstrativa.');
    }

    function exportAudit(){
      openModal(confirmModal);
      $('#modalTitle').textContent = 'Exportar auditoria controlada';
      $('#modalText').textContent = 'A exportação inclui logs mascarados, responsáveis, fontes, vínculos e hashes. Payload bruto e segredos não serão exportados sem permissão adicional.';
    }

    function confirmSave(){
      openModal(confirmModal);
      $('#modalTitle').textContent = 'Salvar configuração administrativa';
      $('#modalText').textContent = 'Salvar esta configuração cria nova versão, preserva a versão anterior e envia para aprovação quando houver alteração de escopo ou segredo.';
    }

    function confirmRevoke(){
      openModal(confirmModal);
      $('#modalTitle').textContent = 'Revogar ou desativar webhook';
      $('#modalText').textContent = 'Revogar um endpoint bloqueia novos eventos externos imediatamente e mantém os logs para auditoria e rastreabilidade.';
    }

    document.addEventListener('click', (e)=>{
      const actionEl = e.target.closest('[data-action]');
      if(actionEl){
        const action = actionEl.dataset.action;
        if(action === 'openDrawer') openDrawer();
        if(action === 'closeDrawer') closeDrawer();
        if(action === 'openSimulation') openModal(simulationModal);
        if(action === 'openAI') { $$('.preview-tabs [data-preview-tab]').find(b=>b.dataset.previewTab==='ia')?.click(); notice('IA contextual aberta', 'Análise auditável exibida no painel de contexto.'); }
        if(action === 'exportAudit') exportAudit();
        if(action === 'confirmSave') confirmSave();
        if(action === 'confirmRevoke') confirmRevoke();
        if(action === 'requestSecret') openModal(secretModal);
        if(action === 'closeModal') closeModal();
        if(action === 'approveModal') { closeModal(); notice('Ação registrada', 'Confirmação humana gravada com auditoria AUD-CONF-20260622-DEMO.'); }
        if(action === 'requestAccess') { closeModal(); notice('Acesso solicitado', 'Pedido temporário criado para admin.webhook.secret.read com justificativa obrigatória.'); }
        if(action === 'runSimulation') { closeModal(); runDry(); }
        if(action === 'runDry' || action === 'runDrawerDry') runDry();
        if(action === 'rotateSecret') { confirmSave(); $('#modalTitle').textContent = 'Rotacionar segredo do webhook'; }
        if(action === 'openApproval') { openModal(confirmModal); $('#modalTitle').textContent = 'Aprovar integração pendente'; $('#modalText').textContent = 'A aprovação libera o endpoint para produção controlada, respeitando escopo mínimo, retenção e logs mascarados.'; }
        if(action === 'openLogs') { switchMainView('dados'); $$('.preview-tabs [data-preview-tab]').find(b=>b.dataset.previewTab==='logs')?.click(); notice('Logs abertos', 'Painel lateral mostra os últimos eventos com fonte, vínculo e hash de auditoria.'); }
        if(action === 'retryError') { runDry(); switchMainView('dados'); }
        if(action === 'clearFilters') { switchMainView('dados'); $('#tableFilter').value=''; $('#statusFilter').value='todos'; filterTable(); }
        if(action === 'bulkApprove') { openModal(confirmModal); $('#modalTitle').textContent='Aprovar endpoints selecionados'; }
        if(action === 'bulkRevoke') { confirmRevoke(); }
        if(action === 'openDetail') { if(window.innerWidth <= 560){ bottomSheet.classList.add('show'); } else { openDrawer(); $('#drawerTitle').textContent='Detalhe técnico do endpoint'; $('#drawerSubtitle').textContent='Versões, permissões, segredo mascarado, contrato vinculado e logs de auditoria.'; } }
        if(action === 'closeBottom') bottomSheet.classList.remove('show');
        if(action === 'selectAtlas') updatePreview('atlas');
        if(action === 'selectHorizonte') updatePreview('horizonte');
        if(action === 'selectFinanceiro') updatePreview('financeiro');
        if(action === 'selectDocumentos') updatePreview('documentos');
        if(action === 'selectLegado') updatePreview('legado');
      }

      const tab = e.target.closest('.admin-tabs button');
      if(tab && tab.dataset.view) switchMainView(tab.dataset.view);

      const previewTab = e.target.closest('[data-preview-tab]');
      if(previewTab){
        $$('.preview-tabs [data-preview-tab]').forEach(b=>b.classList.remove('active'));
        previewTab.classList.add('active');
        $$('.preview-content').forEach(c=>c.classList.add('hidden'));
        $('#preview-' + previewTab.dataset.previewTab)?.classList.remove('hidden');
      }

      const drawerStep = e.target.closest('[data-drawer-step]');
      if(drawerStep){
        $$('[data-drawer-step]').forEach(b=>b.classList.remove('active'));
        drawerStep.classList.add('active');
        $$('.drawer-step').forEach(s=>s.classList.add('hidden'));
        $('#drawer-step-' + drawerStep.dataset.drawerStep)?.classList.remove('hidden');
      }

      const seg = e.target.closest('[data-seg]');
      if(seg){
        $$('.segmented button').forEach(b=>b.classList.remove('active'));
        seg.classList.add('active');
        const val = seg.dataset.seg;
        $$('#webhookRows tr').forEach(row=>{
          row.style.display = val === 'todos' || row.dataset.seg.includes(val) ? '' : 'none';
        });
      }
    });

    $('#mobileMenu').addEventListener('click', ()=> sidebar.classList.toggle('show'));
    drawerBackdrop.addEventListener('click', closeDrawer);
    modalBackdrop.addEventListener('click', closeModal);
    $('#tableFilter')?.addEventListener('input', filterTable);
    $('#statusFilter')?.addEventListener('change', filterTable);

    $('#selectAll')?.addEventListener('change', (e)=>{
      $$('.row-check').forEach(c=>c.checked = e.target.checked);
      updateBulk();
    });
    $$('.row-check').forEach(c=>c.addEventListener('change', updateBulk));

    $('#globalSearch').addEventListener('keydown', (e)=>{
      if(e.key === 'Enter'){
        $('#tableFilter').value = e.target.value;
        switchMainView('dados');
        filterTable();
        notice('Busca aplicada', 'A busca global filtrou endpoints, logs e vínculos visíveis nesta tela.');
      }
    });

    let seconds = 42 * 60 + 17;
    setInterval(()=>{
      seconds++;
      const h = String(Math.floor(seconds/3600)).padStart(2,'0');
      const m = String(Math.floor((seconds%3600)/60)).padStart(2,'0');
      const s = String(seconds%60).padStart(2,'0');
      $('#timer').textContent = `${h}:${m}:${s}`;
    },1000);

    updatePreview('atlas');
  </script>
</body>
</html>
```
