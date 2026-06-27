URL: https://chatgpt.com/c/6a397a02-d930-83e9-993c-31b97b833061
TITLE: Tela atividades predefinidas
NUMBER: 156
SLUG: administracao-atividades-predefinidas

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS - Administração / Atividades predefinidas</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1728;
      --panel:#101d30;
      --panel-2:#132238;
      --panel-3:#182a43;
      --line:rgba(255,255,255,.09);
      --line-2:rgba(255,255,255,.14);
      --text:#edf3fb;
      --muted:#94a3b8;
      --muted-2:#64748b;
      --gold:#c8a84e;
      --gold-2:#e2c86c;
      --blue:#3b82f6;
      --blue-2:#60a5fa;
      --green:#22c55e;
      --yellow:#facc15;
      --red:#ef4444;
      --purple:#a855f7;
      --shadow:0 18px 50px rgba(0,0,0,.28);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:282px;
      --topbar:72px;
      --font:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    *{box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{
      margin:0;
      min-height:100vh;
      font-family:var(--font);
      color:var(--text);
      background:
        radial-gradient(circle at 8% -10%, rgba(59,130,246,.18), transparent 34%),
        radial-gradient(circle at 92% 0%, rgba(200,168,78,.13), transparent 29%),
        linear-gradient(135deg,#06101e 0%,#0a1422 48%,#08111e 100%);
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
      grid-row:1 / 3;
      background:rgba(7,17,31,.92);
      border-right:1px solid var(--line);
      padding:18px 16px;
      position:sticky;
      top:0;
      height:100vh;
      overflow:auto;
      backdrop-filter:blur(18px);
      z-index:20;
    }

    .brand{
      display:flex;
      gap:12px;
      align-items:center;
      padding:10px 10px 18px;
      border-bottom:1px solid var(--line);
      margin-bottom:14px;
    }

    .brand-mark{
      width:38px;height:38px;border-radius:14px;
      display:grid;place-items:center;
      background:linear-gradient(145deg,rgba(200,168,78,.92),rgba(96,165,250,.68));
      color:#07111f;font-weight:900;
      box-shadow:0 12px 30px rgba(200,168,78,.12);
    }

    .brand strong{display:block;font-size:15px;letter-spacing:.02em}
    .brand span{display:block;color:var(--muted);font-size:12px;margin-top:2px}

    .nav-section{margin:18px 0}
    .nav-label{
      color:var(--muted-2);
      font-size:11px;
      letter-spacing:.12em;
      text-transform:uppercase;
      padding:0 10px 8px;
    }

    .nav-item{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      padding:10px 10px;
      border-radius:13px;
      color:#cbd5e1;
      font-size:13px;
      margin:3px 0;
      border:1px solid transparent;
    }

    .nav-item:hover{background:rgba(255,255,255,.045)}
    .nav-left{display:flex;align-items:center;gap:10px;min-width:0}
    .nav-icon{
      width:26px;height:26px;border-radius:10px;
      background:rgba(255,255,255,.055);
      border:1px solid rgba(255,255,255,.06);
      display:grid;place-items:center;
      color:var(--muted);
      flex:0 0 auto;
      font-size:13px;
    }
    .nav-item.active{
      background:linear-gradient(90deg,rgba(200,168,78,.16),rgba(59,130,246,.08));
      border-color:rgba(200,168,78,.32);
      color:#fff;
    }
    .nav-item.active .nav-icon{color:var(--gold-2);background:rgba(200,168,78,.13)}
    .nav-count{
      font-size:11px;
      color:var(--muted);
      padding:2px 7px;
      border-radius:999px;
      background:rgba(255,255,255,.055);
    }

    .topbar{
      grid-column:2;
      height:var(--topbar);
      position:sticky;
      top:0;
      z-index:15;
      display:flex;
      align-items:center;
      gap:14px;
      padding:12px 22px;
      border-bottom:1px solid var(--line);
      background:rgba(8,17,31,.82);
      backdrop-filter:blur(18px);
    }

    .mobile-menu{display:none}
    .search{
      flex:1;
      max-width:640px;
      position:relative;
    }
    .search input{
      width:100%;
      height:44px;
      border-radius:15px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.055);
      color:var(--text);
      padding:0 44px;
      outline:none;
    }
    .search input:focus{border-color:rgba(96,165,250,.5);box-shadow:0 0 0 4px rgba(59,130,246,.11)}
    .search:before{
      content:"⌕";
      position:absolute;left:16px;top:9px;
      color:var(--muted);
      font-size:20px;
    }

    .top-actions{
      display:flex;
      align-items:center;
      gap:8px;
      margin-left:auto;
    }

    .btn{
      border:1px solid var(--line);
      border-radius:13px;
      background:rgba(255,255,255,.06);
      color:var(--text);
      min-height:38px;
      padding:9px 12px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      font-size:13px;
      transition:.18s ease;
      white-space:nowrap;
    }
    .btn:hover{transform:translateY(-1px);border-color:var(--line-2);background:rgba(255,255,255,.085)}
    .btn.primary{
      background:linear-gradient(135deg,rgba(200,168,78,.95),rgba(226,200,108,.9));
      color:#101827;
      border-color:rgba(226,200,108,.8);
      font-weight:800;
    }
    .btn.blue{
      background:linear-gradient(135deg,rgba(59,130,246,.9),rgba(96,165,250,.78));
      border-color:rgba(96,165,250,.5);
      color:#06101e;
      font-weight:800;
    }
    .btn.danger{border-color:rgba(239,68,68,.32);color:#fecaca;background:rgba(239,68,68,.08)}
    .btn.ghost{background:transparent}
    .btn.small{min-height:32px;padding:7px 9px;font-size:12px;border-radius:11px}
    .btn.icon{width:38px;padding:0}

    .timer{
      color:#dbeafe;
      background:rgba(59,130,246,.11);
      border:1px solid rgba(96,165,250,.18);
      padding:8px 10px;
      border-radius:13px;
      font-size:12px;
      display:flex;gap:7px;align-items:center;
    }
    .avatar{
      width:38px;height:38px;border-radius:14px;
      background:linear-gradient(145deg,#1f3b5d,#c8a84e);
      display:grid;place-items:center;
      font-weight:900;
      color:#fff;
    }

    .main{
      grid-column:2;
      padding:22px;
      min-width:0;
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
      display:flex;
      justify-content:space-between;
      gap:18px;
      align-items:flex-start;
      margin-bottom:18px;
    }
    .title h1{
      margin:0;
      font-size:30px;
      letter-spacing:-.03em;
      line-height:1.1;
    }
    .title p{
      color:var(--muted);
      max-width:880px;
      margin:9px 0 0;
      line-height:1.55;
      font-size:14px;
    }
    .header-actions{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      justify-content:flex-end;
    }

    .badges{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      margin-top:12px;
    }

    .badge{
      display:inline-flex;
      align-items:center;
      gap:6px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.05);
      color:#dbeafe;
      border-radius:999px;
      padding:5px 9px;
      font-size:12px;
    }
    .dot{
      width:7px;height:7px;border-radius:999px;background:var(--muted);
      box-shadow:0 0 0 3px rgba(255,255,255,.04);
    }
    .dot.green{background:var(--green)}
    .dot.yellow{background:var(--yellow)}
    .dot.red{background:var(--red)}
    .dot.purple{background:var(--purple)}
    .dot.blue{background:var(--blue)}
    .badge.gold{border-color:rgba(200,168,78,.32);color:#f7e7aa;background:rgba(200,168,78,.08)}
    .badge.blue{border-color:rgba(96,165,250,.26);color:#bfdbfe;background:rgba(59,130,246,.09)}
    .badge.red{border-color:rgba(239,68,68,.28);color:#fecaca;background:rgba(239,68,68,.08)}
    .badge.yellow{border-color:rgba(250,204,21,.3);color:#fef3c7;background:rgba(250,204,21,.08)}
    .badge.green{border-color:rgba(34,197,94,.3);color:#bbf7d0;background:rgba(34,197,94,.08)}
    .badge.purple{border-color:rgba(168,85,247,.28);color:#ead7ff;background:rgba(168,85,247,.08)}

    .layout{
      display:grid;
      grid-template-columns:minmax(0,1fr) 368px;
      gap:18px;
      align-items:start;
    }

    .panel{
      background:linear-gradient(180deg,rgba(16,29,48,.96),rgba(11,23,40,.96));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }
    .panel.soft{box-shadow:none;background:rgba(16,29,48,.72)}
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
      line-height:1.45;
    }
    .panel-body{padding:16px}

    .admin-grid{
      display:grid;
      grid-template-columns:250px minmax(0,1fr);
      gap:18px;
      align-items:start;
    }

    .admin-nav{
      position:sticky;
      top:94px;
      background:rgba(16,29,48,.74);
      border:1px solid var(--line);
      border-radius:var(--radius);
      padding:10px;
    }

    .admin-tab{
      width:100%;
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:10px;
      border:1px solid transparent;
      background:transparent;
      color:#cbd5e1;
      border-radius:13px;
      padding:11px 10px;
      text-align:left;
      margin:2px 0;
      font-size:13px;
    }
    .admin-tab strong{font-weight:650}
    .admin-tab span{color:var(--muted);font-size:11px}
    .admin-tab.active{
      background:linear-gradient(90deg,rgba(200,168,78,.13),rgba(59,130,246,.07));
      border-color:rgba(200,168,78,.24);
      color:#fff;
    }

    .status-grid{
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin-bottom:18px;
    }
    .metric{
      padding:14px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      border-radius:var(--radius-sm);
      min-height:116px;
    }
    .metric label{display:block;color:var(--muted);font-size:12px;margin-bottom:10px}
    .metric strong{display:block;font-size:25px;letter-spacing:-.03em}
    .metric small{display:block;color:var(--muted);font-size:12px;margin-top:8px;line-height:1.4}
    .metric .bar{
      height:5px;border-radius:999px;background:rgba(255,255,255,.08);
      margin-top:12px;overflow:hidden;
    }
    .metric .bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--gold),var(--blue));width:68%}
    .metric:nth-child(2) .bar i{width:42%;background:var(--yellow)}
    .metric:nth-child(3) .bar i{width:86%;background:var(--green)}
    .metric:nth-child(4) .bar i{width:27%;background:var(--purple)}

    .tabs{
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      padding:6px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.035);
      border-radius:15px;
    }
    .tab{
      border:0;
      background:transparent;
      color:var(--muted);
      padding:8px 10px;
      border-radius:11px;
      font-size:13px;
    }
    .tab.active{
      background:rgba(200,168,78,.14);
      color:#f8e5a0;
    }

    .toolbar{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
      margin-bottom:12px;
      flex-wrap:wrap;
    }
    .filters{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    .filter-input,.select{
      height:38px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.055);
      color:var(--text);
      border-radius:12px;
      padding:0 11px;
      outline:none;
      min-width:150px;
    }
    .filter-input{min-width:230px}
    .select option{background:#0b1728;color:#fff}

    .table-wrap{
      overflow:auto;
      border:1px solid var(--line);
      border-radius:15px;
    }
    table{
      width:100%;
      min-width:920px;
      border-collapse:collapse;
      font-size:12.5px;
    }
    th,td{
      border-bottom:1px solid var(--line);
      padding:12px 11px;
      text-align:left;
      vertical-align:middle;
    }
    th{
      color:#aab7c9;
      background:rgba(255,255,255,.035);
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.06em;
      position:sticky;
      top:0;
      z-index:1;
    }
    tr:hover td{background:rgba(255,255,255,.025)}
    tr.selected td{background:rgba(59,130,246,.075)}
    td strong{display:block;color:#fff}
    td small{display:block;color:var(--muted);margin-top:3px}

    .pill{
      display:inline-flex;
      align-items:center;
      gap:6px;
      border-radius:999px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.045);
      color:#dbeafe;
      padding:4px 8px;
      font-size:11px;
      white-space:nowrap;
    }
    .pill.green{border-color:rgba(34,197,94,.28);color:#bbf7d0;background:rgba(34,197,94,.08)}
    .pill.yellow{border-color:rgba(250,204,21,.28);color:#fef3c7;background:rgba(250,204,21,.08)}
    .pill.red{border-color:rgba(239,68,68,.28);color:#fecaca;background:rgba(239,68,68,.08)}
    .pill.purple{border-color:rgba(168,85,247,.28);color:#ead7ff;background:rgba(168,85,247,.08)}
    .pill.blue{border-color:rgba(96,165,250,.28);color:#bfdbfe;background:rgba(59,130,246,.08)}
    .pill.gold{border-color:rgba(200,168,78,.32);color:#f8e5a0;background:rgba(200,168,78,.08)}

    .split{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
    }

    .form-grid{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }
    .field{display:flex;flex-direction:column;gap:7px}
    .field label{font-size:12px;color:#cbd5e1}
    .field input,.field select,.field textarea{
      border:1px solid var(--line);
      background:rgba(255,255,255,.055);
      color:var(--text);
      border-radius:12px;
      padding:10px 11px;
      outline:none;
      min-height:40px;
    }
    .field textarea{min-height:86px;resize:vertical}
    .field input:focus,.field select:focus,.field textarea:focus{border-color:rgba(96,165,250,.45);box-shadow:0 0 0 4px rgba(59,130,246,.09)}
    .field small{color:var(--muted);line-height:1.45}
    .full{grid-column:1 / -1}

    .switch-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:12px;
      border:1px solid var(--line);
      border-radius:14px;
      background:rgba(255,255,255,.035);
      margin-bottom:10px;
    }
    .switch-row strong{font-size:13px}
    .switch-row span{display:block;color:var(--muted);font-size:12px;margin-top:3px;line-height:1.4}
    .switch{
      width:46px;height:26px;
      border-radius:999px;
      border:1px solid rgba(255,255,255,.12);
      background:rgba(255,255,255,.09);
      padding:2px;
      flex:0 0 auto;
    }
    .switch i{
      display:block;
      width:20px;height:20px;border-radius:50%;
      background:#94a3b8;
      transition:.18s;
    }
    .switch.on{background:rgba(34,197,94,.18);border-color:rgba(34,197,94,.35)}
    .switch.on i{transform:translateX(20px);background:var(--green)}

    .detail-card{
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      border-radius:15px;
      padding:13px;
      margin-bottom:12px;
    }
    .detail-card h4{margin:0 0 8px;font-size:13px}
    .kv{
      display:grid;
      grid-template-columns:118px 1fr;
      gap:8px 10px;
      font-size:12px;
      padding:3px 0;
    }
    .kv span{color:var(--muted)}
    .kv strong{font-weight:600;color:#e2e8f0}

    .timeline{display:flex;flex-direction:column;gap:10px}
    .event{
      display:grid;
      grid-template-columns:22px 1fr;
      gap:10px;
      font-size:12px;
    }
    .event:before{
      content:"";
      width:10px;height:10px;
      border-radius:999px;
      background:var(--blue);
      margin:4px auto 0;
      box-shadow:0 0 0 4px rgba(59,130,246,.1);
    }
    .event.gold:before{background:var(--gold);box-shadow:0 0 0 4px rgba(200,168,78,.1)}
    .event.red:before{background:var(--red);box-shadow:0 0 0 4px rgba(239,68,68,.1)}
    .event.green:before{background:var(--green);box-shadow:0 0 0 4px rgba(34,197,94,.1)}
    .event strong{display:block;color:#fff}
    .event span{display:block;color:var(--muted);margin-top:3px;line-height:1.45}

    .ai-box{
      border:1px solid rgba(168,85,247,.25);
      background:linear-gradient(135deg,rgba(168,85,247,.11),rgba(59,130,246,.07));
      border-radius:15px;
      padding:13px;
    }
    .ai-box strong{display:flex;align-items:center;gap:8px;font-size:13px}
    .ai-box p{color:#d8b4fe;font-size:12px;line-height:1.5;margin:8px 0 0}

    .hidden{display:none!important}

    .state-box{
      border:1px dashed rgba(148,163,184,.32);
      background:rgba(255,255,255,.035);
      border-radius:16px;
      padding:18px;
      text-align:center;
      margin-top:12px;
    }
    .state-box h3{margin:0 0 7px;font-size:15px}
    .state-box p{margin:0 auto 13px;max-width:560px;color:var(--muted);font-size:13px;line-height:1.5}

    .skeleton-line{
      height:13px;border-radius:999px;
      background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,.14),rgba(255,255,255,.06));
      background-size:200% 100%;
      animation:shine 1.15s infinite linear;
      margin:10px 0;
    }
    @keyframes shine{to{background-position:-200% 0}}

    .drawer,.modal-backdrop{
      position:fixed;
      inset:0;
      display:none;
      z-index:60;
    }
    .drawer.open,.modal-backdrop.open{display:block}
    .drawer:before,.modal-backdrop:before{
      content:"";
      position:absolute;inset:0;
      background:rgba(0,0,0,.55);
      backdrop-filter:blur(4px);
    }
    .drawer-panel{
      position:absolute;
      top:0;right:0;
      height:100%;
      width:min(620px,100%);
      background:#0b1728;
      border-left:1px solid var(--line-2);
      box-shadow:-24px 0 80px rgba(0,0,0,.44);
      display:flex;
      flex-direction:column;
    }
    .drawer-head{
      padding:18px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:14px;
    }
    .drawer-head h2{margin:0;font-size:19px}
    .drawer-head p{margin:6px 0 0;color:var(--muted);font-size:13px;line-height:1.45}
    .drawer-body{padding:18px;overflow:auto}
    .drawer-foot{
      margin-top:auto;
      padding:14px 18px;
      border-top:1px solid var(--line);
      display:flex;
      justify-content:flex-end;
      gap:8px;
      background:rgba(255,255,255,.025);
    }

    .modal{
      position:absolute;
      width:min(520px,calc(100% - 32px));
      top:50%;
      left:50%;
      transform:translate(-50%,-50%);
      border:1px solid var(--line-2);
      background:#0b1728;
      border-radius:20px;
      box-shadow:var(--shadow);
      overflow:hidden;
    }
    .modal-head,.modal-body,.modal-foot{padding:18px}
    .modal-head{border-bottom:1px solid var(--line)}
    .modal-head h2{margin:0;font-size:18px}
    .modal-head p{color:var(--muted);font-size:13px;line-height:1.45;margin:7px 0 0}
    .modal-foot{border-top:1px solid var(--line);display:flex;gap:8px;justify-content:flex-end}

    .toast-region{
      position:fixed;
      right:18px;
      bottom:18px;
      display:flex;
      flex-direction:column;
      gap:8px;
      z-index:80;
      pointer-events:none;
    }
    .notice{
      width:min(390px,calc(100vw - 36px));
      border:1px solid var(--line-2);
      background:#101d30;
      border-radius:15px;
      box-shadow:var(--shadow);
      padding:12px;
      pointer-events:auto;
    }
    .notice strong{display:block;font-size:13px}
    .notice span{display:block;color:var(--muted);font-size:12px;line-height:1.45;margin-top:4px}

    .mobile-bottom{
      display:none;
      position:fixed;
      left:10px;right:10px;bottom:10px;
      height:58px;
      border:1px solid var(--line);
      background:rgba(9,18,32,.92);
      border-radius:20px;
      backdrop-filter:blur(16px);
      z-index:40;
      padding:7px;
      box-shadow:0 14px 40px rgba(0,0,0,.35);
    }
    .mobile-bottom button{
      flex:1;border:0;background:transparent;color:var(--muted);
      border-radius:15px;font-size:11px;display:flex;flex-direction:column;gap:3px;align-items:center;justify-content:center;
    }
    .mobile-bottom button.active{background:rgba(200,168,78,.12);color:#f8e5a0}

    @media(max-width:1220px){
      .layout{grid-template-columns:1fr}
      .aside{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
      .admin-grid{grid-template-columns:220px minmax(0,1fr)}
      .status-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    }

    @media(max-width:860px){
      :root{--topbar:64px}
      .app{display:block}
      .sidebar{
        position:fixed;
        left:0;top:0;bottom:0;
        width:292px;
        transform:translateX(-105%);
        transition:.22s ease;
        z-index:70;
      }
      body.sidebar-open .sidebar{transform:translateX(0)}
      .topbar{
        grid-column:auto;
        padding:10px;
      }
      .mobile-menu{display:inline-flex}
      .search{max-width:none}
      .search input{height:42px;padding-right:12px}
      .top-actions .timer,.top-actions .btn.icon:not(.keep),.top-actions .avatar,.top-actions .status-hide{display:none}
      .main{padding:16px 12px 84px}
      .header{flex-direction:column}
      .header-actions{justify-content:flex-start}
      .admin-grid{grid-template-columns:1fr}
      .admin-nav{
        position:relative;
        top:auto;
        display:flex;
        overflow:auto;
        padding:7px;
      }
      .admin-tab{
        min-width:160px;
        flex:0 0 auto;
      }
      .status-grid{grid-template-columns:1fr}
      .split,.form-grid,.aside{grid-template-columns:1fr}
      .table-wrap{border-radius:14px}
      table{min-width:780px}
      .mobile-bottom{display:flex}
      .drawer-panel{width:100%}
      .filter-input,.select{min-width:0;width:100%}
      .filters,.toolbar{width:100%}
      .filters > *{flex:1 1 100%}
      .title h1{font-size:24px}
    }

    @media(max-width:430px){
      .main{padding-left:10px;padding-right:10px}
      .panel-head,.panel-body{padding:13px}
      .header-actions .btn{flex:1 1 100%}
      .badge{font-size:11px}
      .kv{grid-template-columns:1fr}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" aria-label="Navegação principal">
      <div class="brand">
        <div class="brand-mark">L</div>
        <div>
          <strong>LegalOS</strong>
          <span>Central jurídica operacional</span>
        </div>
      </div>

      <nav>
        <div class="nav-section">
          <div class="nav-label">Operação</div>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">⌘</span>Central de comando</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">◷</span>Agenda do dia</span><span class="nav-count">12</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">□</span>Processos</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">◇</span>Documentos</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">⇄</span>Contratos</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">☏</span>CRM</span></a>
        </div>

        <div class="nav-section">
          <div class="nav-label">Gestão</div>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">R$</span>Financeiro</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">✉</span>Comunicações</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">⟳</span>Automações</span><span class="nav-count">7</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">▣</span>Relatórios</span></a>
        </div>

        <div class="nav-section">
          <div class="nav-label">Sistema</div>
          <a class="nav-item active" href="#"><span class="nav-left"><span class="nav-icon">⚙</span>Administração</span><span class="nav-count">156</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">◌</span>Portal do cliente</span></a>
          <a class="nav-item" href="#"><span class="nav-left"><span class="nav-icon">IA</span>IA jurídica assistiva</span></a>
        </div>
      </nav>
    </aside>

    <header class="topbar">
      <button class="btn icon mobile-menu keep" id="mobileMenuBtn" aria-label="Abrir menu">☰</button>
      <div class="search">
        <input id="globalSearch" type="search" placeholder="Buscar configuração, atividade, responsável, log ou permissão...">
      </div>
      <div class="top-actions">
        <button class="btn primary" id="topNewBtn">+ Novo</button>
        <div class="timer"><span>⏱</span><strong id="timer">00:42:18</strong></div>
        <button class="btn icon status-hide" id="notificationsBtn" title="Notificações">🔔</button>
        <button class="btn icon status-hide" id="automationQueueBtn" title="Fila de automações">⟳</button>
        <button class="btn icon status-hide" id="integrationStatusBtn" title="Integrações">●</button>
        <button class="btn blue" id="aiBtn">IA contextual</button>
        <div class="avatar" title="Maria Demo Oliveira">MD</div>
      </div>
    </header>

    <main class="main">
      <div class="breadcrumb">
        <span>LegalOS</span><span>›</span><span>Administração</span><span>›</span><strong>Atividades predefinidas</strong>
      </div>

      <section class="header">
        <div class="title">
          <h1>Atividades predefinidas</h1>
          <p>Governança das atividades padrão usadas em processos, contratos, CRM, financeiro e comunicações. Cada atividade carrega escopo, perfil autorizado, SLA, custo estimado, regra de aprovação e trilha de auditoria para evitar “tarefa zumbi” andando solta pelo escritório.</p>
          <div class="badges">
            <span class="badge green"><span class="dot green"></span>24 ativas</span>
            <span class="badge yellow"><span class="dot yellow"></span>3 aguardando aprovação</span>
            <span class="badge purple"><span class="dot purple"></span>Dry-run habilitado</span>
            <span class="badge blue"><span class="dot blue"></span>Vínculo com perfis e permissões</span>
            <span class="badge gold"><span class="dot"></span>Auditoria exportável</span>
          </div>
        </div>
        <div class="header-actions">
          <button class="btn ghost" id="showLoadingBtn">Ver carregamento</button>
          <button class="btn ghost" id="showEmptyBtn">Ver vazio</button>
          <button class="btn" id="exportAuditBtn">Exportar auditoria</button>
          <button class="btn primary" id="addActivityBtn">Adicionar atividade</button>
        </div>
      </section>

      <section class="layout">
        <div class="admin-grid">
          <aside class="admin-nav" aria-label="Navegação administrativa interna">
            <button class="admin-tab active" data-admin-section="matrix"><strong>Matriz de atividades</strong><span>24 regras</span></button>
            <button class="admin-tab" data-admin-section="form"><strong>Configuração</strong><span>modelo selecionado</span></button>
            <button class="admin-tab" data-admin-section="simulation"><strong>Teste e dry-run</strong><span>sem efeito real</span></button>
            <button class="admin-tab" data-admin-section="logs"><strong>Logs e auditoria</strong><span>rastreável</span></button>
            <button class="admin-tab" data-admin-section="permissions"><strong>Permissões</strong><span>perfis e bloqueios</span></button>
          </aside>

          <section>
            <div class="status-grid">
              <div class="metric">
                <label>Atividades em produção</label>
                <strong>24</strong>
                <small>Última revisão por Maria Demo Oliveira em 22/06/2026 às 14:30.</small>
                <div class="bar"><i></i></div>
              </div>
              <div class="metric">
                <label>Com aprovação obrigatória</label>
                <strong>10</strong>
                <small>Inclui atividades financeiras, externas e administrativas sensíveis.</small>
                <div class="bar"><i></i></div>
              </div>
              <div class="metric">
                <label>Testes bem-sucedidos</label>
                <strong>86%</strong>
                <small>Base dos últimos 30 testes simulados, sem execução em produção.</small>
                <div class="bar"><i></i></div>
              </div>
              <div class="metric">
                <label>Custo mensal estimado</label>
                <strong>R$ 842</strong>
                <small>Limite de automação configurado em R$ 1.200 por mês.</small>
                <div class="bar"><i></i></div>
              </div>
            </div>

            <section class="panel" id="matrixSection">
              <div class="panel-head">
                <div>
                  <h2>Matriz operacional de atividades predefinidas</h2>
                  <p>Selecione uma atividade para visualizar fonte, vínculo, status, permissões e trilha de auditoria no painel lateral.</p>
                </div>
                <div class="tabs" role="tablist">
                  <button class="tab active" data-table-state="data">Com dados</button>
                  <button class="tab" data-table-state="pending">Pendentes</button>
                  <button class="tab" data-table-state="noPermission">Sem permissão</button>
                </div>
              </div>
              <div class="panel-body">
                <div class="toolbar">
                  <div class="filters">
                    <input class="filter-input" id="tableSearch" type="search" placeholder="Filtrar por nome, escopo ou responsável">
                    <select class="select" id="riskFilter">
                      <option value="all">Todos os riscos</option>
                      <option value="baixo">Risco baixo</option>
                      <option value="médio">Risco médio</option>
                      <option value="alto">Risco alto</option>
                    </select>
                    <select class="select" id="scopeFilter">
                      <option value="all">Todos os escopos</option>
                      <option value="processos">Processos</option>
                      <option value="contratos">Contratos</option>
                      <option value="financeiro">Financeiro</option>
                      <option value="crm">CRM</option>
                    </select>
                  </div>
                  <div class="filters">
                    <button class="btn small" id="bulkSimulateBtn">Simular selecionadas</button>
                    <button class="btn small danger" id="bulkDisableBtn">Desativar lote</button>
                  </div>
                </div>

                <div id="tableDataState">
                  <div class="table-wrap">
                    <table aria-label="Tabela de atividades predefinidas">
                      <thead>
                        <tr>
                          <th><input type="checkbox" id="selectAll"></th>
                          <th>Atividade</th>
                          <th>Escopo</th>
                          <th>Responsável</th>
                          <th>Permissão</th>
                          <th>Status</th>
                          <th>Último teste</th>
                          <th>Custo / limite</th>
                          <th>Risco</th>
                          <th>Ações</th>
                        </tr>
                      </thead>
                      <tbody id="activityRows">
                        <tr class="selected" data-risk="alto" data-scope="processos" data-activity="Publicação capturada: analisar prazo" data-status="Ativa">
                          <td><input type="checkbox" checked></td>
                          <td><strong>Publicação capturada: analisar prazo</strong><small>Fonte: Diário fictício + triagem IA auditável</small></td>
                          <td><span class="pill blue">Processos</span></td>
                          <td>Maria Demo Oliveira<br><small>admin.operacional@test</small></td>
                          <td><span class="pill gold">Sócios + responsáveis</span></td>
                          <td><span class="pill green">Ativa</span></td>
                          <td>22/06/2026 13:11<br><small>OK, 182ms</small></td>
                          <td>R$ 0,18 / evento<br><small>limite 400/mês</small></td>
                          <td><span class="pill red">Alto</span></td>
                          <td><button class="btn small rowPreviewBtn">Detalhar</button></td>
                        </tr>
                        <tr data-risk="médio" data-scope="contratos" data-activity="Contrato revisado: solicitar aprovação" data-status="Aguardando aprovação">
                          <td><input type="checkbox"></td>
                          <td><strong>Contrato revisado: solicitar aprovação</strong><small>Vínculo: Contrato Demo + fluxo societário</small></td>
                          <td><span class="pill purple">Contratos</span></td>
                          <td>João Exemplo Santos<br><small>contratos@test</small></td>
                          <td><span class="pill gold">Contratos sênior</span></td>
                          <td><span class="pill yellow">Aguardando aprovação</span></td>
                          <td>21/06/2026 17:48<br><small>Dry-run aprovado</small></td>
                          <td>R$ 3,20 / execução<br><small>limite R$ 280/mês</small></td>
                          <td><span class="pill yellow">Médio</span></td>
                          <td><button class="btn small rowPreviewBtn">Detalhar</button></td>
                        </tr>
                        <tr data-risk="baixo" data-scope="crm" data-activity="Lead qualificado: criar retorno comercial" data-status="Ativa">
                          <td><input type="checkbox"></td>
                          <td><strong>Lead qualificado: criar retorno comercial</strong><small>Fonte: CRM + classificação manual</small></td>
                          <td><span class="pill blue">CRM</span></td>
                          <td>Maria Demo Oliveira<br><small>admin.operacional@test</small></td>
                          <td><span class="pill green">Comercial + sócios</span></td>
                          <td><span class="pill green">Ativa</span></td>
                          <td>20/06/2026 09:10<br><small>OK, 96ms</small></td>
                          <td>R$ 0,00<br><small>sem integração externa</small></td>
                          <td><span class="pill green">Baixo</span></td>
                          <td><button class="btn small rowPreviewBtn">Detalhar</button></td>
                        </tr>
                        <tr data-risk="alto" data-scope="financeiro" data-activity="Fatura vencida: bloquear novas entregas" data-status="Integração pendente">
                          <td><input type="checkbox"></td>
                          <td><strong>Fatura vencida: bloquear novas entregas</strong><small>Fonte: financeiro + regra de exceção</small></td>
                          <td><span class="pill gold">Financeiro</span></td>
                          <td>João Exemplo Santos<br><small>financeiro@test</small></td>
                          <td><span class="pill red">Sócio gestor</span></td>
                          <td><span class="pill purple">Integração pendente</span></td>
                          <td>19/06/2026 18:02<br><small>Falha recuperável</small></td>
                          <td>R$ 1,10 / consulta<br><small>limite R$ 180/mês</small></td>
                          <td><span class="pill red">Alto</span></td>
                          <td><button class="btn small rowPreviewBtn">Detalhar</button></td>
                        </tr>
                        <tr data-risk="médio" data-scope="processos" data-activity="Prazo crítico: criar dupla conferência" data-status="Ativa">
                          <td><input type="checkbox"></td>
                          <td><strong>Prazo crítico: criar dupla conferência</strong><small>Vínculo: agenda, processos e avisos</small></td>
                          <td><span class="pill blue">Processos</span></td>
                          <td>Maria Demo Oliveira<br><small>admin.operacional@test</small></td>
                          <td><span class="pill gold">Equipe técnica</span></td>
                          <td><span class="pill green">Ativa</span></td>
                          <td>22/06/2026 10:44<br><small>OK, 121ms</small></td>
                          <td>R$ 0,42 / prazo<br><small>limite 600/mês</small></td>
                          <td><span class="pill yellow">Médio</span></td>
                          <td><button class="btn small rowPreviewBtn">Detalhar</button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div class="state-box hidden" id="filterNoResult">
                    <h3>Nenhuma atividade encontrada com esse filtro</h3>
                    <p>O filtro está rigoroso demais. Dá para limpar os filtros ou criar uma atividade predefinida nova já com esse escopo.</p>
                    <button class="btn small" id="clearFiltersBtn">Limpar filtros</button>
                    <button class="btn small primary" id="createFromFilterBtn">Criar a partir do filtro</button>
                  </div>
                </div>

                <div id="tablePendingState" class="hidden">
                  <div class="state-box">
                    <span class="badge yellow"><span class="dot yellow"></span>Aguardando aprovação humana</span>
                    <h3>3 atividades precisam de validação antes da produção</h3>
                    <p>As regras abaixo alteram prazos, bloqueios financeiros ou comunicações externas. O LegalOS mantém tudo em quarentena até aprovação de perfil autorizado.</p>
                    <button class="btn primary" id="openApprovalBtn">Abrir fila de aprovação</button>
                    <button class="btn" id="openPendingLogsBtn">Ver logs pendentes</button>
                  </div>
                </div>

                <div id="tableNoPermissionState" class="hidden">
                  <div class="state-box">
                    <span class="badge red"><span class="dot red"></span>Sem permissão</span>
                    <h3>Ação bloqueada para este perfil demonstrativo</h3>
                    <p>Revogar, desativar lote e alterar segredo/certificado exigem perfil “Sócio gestor” ou aprovação dupla registrada na auditoria.</p>
                    <button class="btn" id="requestAccessBtn">Solicitar acesso temporário</button>
                    <button class="btn ghost" id="viewPermissionMatrixBtn">Ver matriz de permissões</button>
                  </div>
                </div>

                <div id="loadingState" class="hidden">
                  <div class="state-box">
                    <h3>Carregando matriz administrativa</h3>
                    <div class="skeleton-line" style="width:92%"></div>
                    <div class="skeleton-line" style="width:76%"></div>
                    <div class="skeleton-line" style="width:86%"></div>
                    <div class="skeleton-line" style="width:58%"></div>
                  </div>
                </div>

                <div id="emptyState" class="hidden">
                  <div class="state-box">
                    <span class="badge blue"><span class="dot blue"></span>Ambiente sem atividades</span>
                    <h3>Nenhuma atividade predefinida cadastrada</h3>
                    <p>Crie a primeira regra com escopo, responsável, perfil autorizado, custo máximo e teste dry-run antes de liberar para produção.</p>
                    <button class="btn primary" id="firstActivityBtn">Criar primeira atividade</button>
                    <button class="btn" id="importTemplateBtn">Importar biblioteca demonstrativa</button>
                  </div>
                </div>
              </div>
            </section>

            <section class="panel hidden" id="formSection">
              <div class="panel-head">
                <div>
                  <h2>Formulário de configuração</h2>
                  <p>Alterações nesta área exigem simulação ou aprovação humana quando houver risco administrativo, externo ou financeiro.</p>
                </div>
                <span class="badge yellow"><span class="dot yellow"></span>Rascunho não salvo</span>
              </div>
              <div class="panel-body">
                <div class="form-grid">
                  <div class="field">
                    <label>Nome da atividade</label>
                    <input id="activityName" value="Publicação capturada: analisar prazo">
                  </div>
                  <div class="field">
                    <label>Identificador técnico</label>
                    <input value="pub_capture_analisar_prazo_v03">
                  </div>
                  <div class="field">
                    <label>Escopo</label>
                    <select>
                      <option>Processos</option>
                      <option>Contratos</option>
                      <option>CRM</option>
                      <option>Financeiro</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Responsável técnico</label>
                    <select>
                      <option>Maria Demo Oliveira</option>
                      <option>João Exemplo Santos</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Perfil mínimo para editar</label>
                    <select>
                      <option>Sócios + responsáveis técnicos</option>
                      <option>Sócio gestor</option>
                      <option>Administração operacional</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Custo ou limite</label>
                    <input value="R$ 0,18 por evento / 400 eventos mês">
                  </div>
                  <div class="field">
                    <label>Segredo ou certificado vinculado</label>
                    <input value="sk-demo-pub-••••••-A92F / certificado demo ativo" readonly>
                    <small>Valor mascarado. Exibição integral bloqueada por política de segredo.</small>
                  </div>
                  <div class="field">
                    <label>Último teste</label>
                    <input value="22/06/2026 13:11 - OK, 182ms" readonly>
                  </div>
                  <div class="field full">
                    <label>Regra operacional</label>
                    <textarea>Quando uma publicação fictícia for capturada e associada a processo ativo, criar atividade de análise de prazo com prioridade alta, exigir dupla conferência se houver prazo inferior a 5 dias úteis e registrar fonte, vínculo, usuário e resultado da classificação.</textarea>
                  </div>
                </div>

                <div style="height:14px"></div>

                <div class="switch-row">
                  <div>
                    <strong>Exigir aprovação humana antes de comunicação externa</strong>
                    <span>Atividades que gerem e-mail, WhatsApp ou portal externo ficam bloqueadas até validação.</span>
                  </div>
                  <button class="switch on" data-switch><i></i></button>
                </div>
                <div class="switch-row">
                  <div>
                    <strong>Permitir execução automática após dry-run aprovado</strong>
                    <span>Libera a regra apenas se o último teste não tiver erro recuperável.</span>
                  </div>
                  <button class="switch" data-switch><i></i></button>
                </div>
                <div class="switch-row">
                  <div>
                    <strong>Registrar custo estimado no log da atividade</strong>
                    <span>Recomendado para governança de integrações, IA e rotinas de alto volume.</span>
                  </div>
                  <button class="switch on" data-switch><i></i></button>
                </div>

                <div class="toolbar" style="margin-top:14px;margin-bottom:0">
                  <button class="btn" id="testConfigBtn">Testar configuração</button>
                  <button class="btn blue" id="dryRunBtn">Executar dry-run</button>
                  <button class="btn primary" id="saveConfigBtn">Salvar configuração</button>
                </div>
              </div>
            </section>

            <section class="panel hidden" id="simulationSection">
              <div class="panel-head">
                <div>
                  <h2>Teste, simulação e dry-run</h2>
                  <p>Resultado visível com fonte, vínculo, status e auditoria. Nada executa em produção sem confirmação.</p>
                </div>
                <button class="btn small blue" id="runSimulationBtn">Rodar simulação</button>
              </div>
              <div class="panel-body">
                <div class="split">
                  <div class="detail-card">
                    <h4>Entrada simulada</h4>
                    <div class="kv"><span>Fonte</span><strong>Publicação fictícia de 19/06/2026</strong></div>
                    <div class="kv"><span>Cliente demo</span><strong>Atlas Equipamentos Ltda.</strong></div>
                    <div class="kv"><span>Processo demo</span><strong>0000001-00.2026.8.26.0000</strong></div>
                    <div class="kv"><span>Documento</span><strong>Documento Demo - intimação sem dados reais</strong></div>
                    <div class="kv"><span>Perfil executor</span><strong>Administração operacional</strong></div>
                  </div>
                  <div class="detail-card" id="simulationResult">
                    <h4>Resultado do dry-run</h4>
                    <div class="kv"><span>Status</span><strong><span class="pill purple">Aguardando execução</span></strong></div>
                    <div class="kv"><span>Atividade criada</span><strong>Não criada; simulação pendente</strong></div>
                    <div class="kv"><span>Aprovação</span><strong>Não avaliada</strong></div>
                    <div class="kv"><span>Custo estimado</span><strong>R$ 0,00</strong></div>
                    <div class="kv"><span>Auditoria</span><strong>Sem registro novo</strong></div>
                  </div>
                </div>

                <div class="state-box" id="dryRunPanel">
                  <span class="badge purple"><span class="dot purple"></span>Dry-run</span>
                  <h3>Simulação segura antes da produção</h3>
                  <p>O LegalOS vai calcular impacto, permissões, custo e logs sem criar atividade real, sem enviar aviso e sem alterar prazo. O cafezinho pode esfriar, mas o sistema não sai disparando coisa.</p>
                  <button class="btn blue" id="executeDryRunBtn">Executar dry-run agora</button>
                  <button class="btn" id="compareVersionBtn">Comparar com versão anterior</button>
                </div>
              </div>
            </section>

            <section class="panel hidden" id="logsSection">
              <div class="panel-head">
                <div>
                  <h2>Logs e auditoria</h2>
                  <p>Eventos sensíveis preservam fonte, vínculo, usuário, permissão, resultado e justificativa.</p>
                </div>
                <button class="btn small" id="refreshLogsBtn">Atualizar logs</button>
              </div>
              <div class="panel-body">
                <div class="timeline" id="logTimeline">
                  <div class="event green">
                    <div>
                      <strong>22/06/2026 13:11 — Teste de integração aprovado</strong>
                      <span>Fonte: Diário fictício. Usuário: Maria Demo Oliveira. Resultado: atividade seria criada com SLA de 1 dia útil. Hash de auditoria: DEMO-9A2F.</span>
                    </div>
                  </div>
                  <div class="event gold">
                    <div>
                      <strong>22/06/2026 12:52 — Regra editada em rascunho</strong>
                      <span>Campo alterado: perfil mínimo para editar. De “Administração operacional” para “Sócios + responsáveis técnicos”. Aprovação exigida.</span>
                    </div>
                  </div>
                  <div class="event red">
                    <div>
                      <strong>19/06/2026 18:02 — Erro recuperável em integração financeira</strong>
                      <span>Atividade correlata: Fatura vencida: bloquear novas entregas. Causa: segredo expirado. Ação recomendada: renovar certificado demo.</span>
                    </div>
                  </div>
                  <div class="event">
                    <div>
                      <strong>18/06/2026 09:40 — Exportação de auditoria solicitada</strong>
                      <span>Solicitante: João Exemplo Santos. Escopo: atividades predefinidas, período de 30 dias, formato CSV demonstrativo.</span>
                    </div>
                  </div>
                </div>

                <div class="toolbar" style="margin-top:16px;margin-bottom:0">
                  <button class="btn" id="copyAuditHashBtn">Copiar hash demonstrativo</button>
                  <button class="btn primary" id="exportFullAuditBtn">Exportar trilha completa</button>
                </div>
              </div>
            </section>

            <section class="panel hidden" id="permissionsSection">
              <div class="panel-head">
                <div>
                  <h2>Permissões, bloqueios e confirmação crítica</h2>
                  <p>Revogar, desativar e alterar segredos/certificados exigem confirmação humana e deixam log próprio.</p>
                </div>
                <span class="badge red"><span class="dot red"></span>Ações críticas protegidas</span>
              </div>
              <div class="panel-body">
                <div class="split">
                  <div class="detail-card">
                    <h4>Perfis com acesso</h4>
                    <div class="kv"><span>Sócio gestor</span><strong>Adicionar, editar, revogar, exportar auditoria</strong></div>
                    <div class="kv"><span>Responsável técnico</span><strong>Editar regra própria, testar, simular</strong></div>
                    <div class="kv"><span>DPO/compliance</span><strong>Ver logs, bloquear regra, exportar auditoria</strong></div>
                    <div class="kv"><span>Operacional</span><strong>Consultar, simular sem salvar</strong></div>
                  </div>
                  <div class="detail-card">
                    <h4>Bloqueios ativos</h4>
                    <div class="kv"><span>Segredo</span><strong>sk-demo-pub-••••••-A92F</strong></div>
                    <div class="kv"><span>Certificado</span><strong>cert-demo-atividades-••••-2026</strong></div>
                    <div class="kv"><span>Dupla aprovação</span><strong>Obrigatória para desativar lote</strong></div>
                    <div class="kv"><span>Retenção de log</span><strong>5 anos demonstrativos</strong></div>
                  </div>
                </div>

                <div class="state-box">
                  <span class="badge red"><span class="dot red"></span>Confirmação exigida</span>
                  <h3>Revogação de atividade predefinida</h3>
                  <p>Esta ação desativa novas execuções, preserva histórico e mantém atividades já criadas. Para concluir, informe justificativa e confirme ciência da auditoria.</p>
                  <button class="btn danger" id="revokeActivityBtn">Revogar ou desativar</button>
                  <button class="btn" id="openPermissionLogBtn">Ver log de permissões</button>
                </div>
              </div>
            </section>
          </section>
        </div>

        <aside class="aside">
          <section class="panel">
            <div class="panel-head">
              <div>
                <h3>Preview da atividade</h3>
                <p>Contexto preservado da linha selecionada.</p>
              </div>
              <span class="badge green"><span class="dot green"></span>Ativa</span>
            </div>
            <div class="panel-body" id="previewPanel">
              <div class="detail-card">
                <h4>Publicação capturada: analisar prazo</h4>
                <div class="kv"><span>Fonte</span><strong>Diário fictício + triagem IA auditável</strong></div>
                <div class="kv"><span>Vínculo</span><strong>Processos / Agenda / Avisos</strong></div>
                <div class="kv"><span>Status</span><strong><span class="pill green">Ativa em produção</span></strong></div>
                <div class="kv"><span>Permissão</span><strong>Sócios + responsáveis técnicos</strong></div>
                <div class="kv"><span>Risco</span><strong><span class="pill red">Alto</span></strong></div>
                <div class="kv"><span>Última auditoria</span><strong>DEMO-9A2F às 13:11</strong></div>
              </div>
              <div class="toolbar">
                <button class="btn small" id="editSelectedBtn">Editar</button>
                <button class="btn small blue" id="simulateSelectedBtn">Simular</button>
                <button class="btn small" id="viewLogsSelectedBtn">Ver logs</button>
              </div>
            </div>
          </section>

          <section class="panel soft">
            <div class="panel-head">
              <div>
                <h3>IA contextual auditável</h3>
                <p>Recomendação não executa ação sozinha.</p>
              </div>
              <span class="badge purple"><span class="dot purple"></span>IA</span>
            </div>
            <div class="panel-body">
              <div class="ai-box">
                <strong>✦ Leitura operacional</strong>
                <p>Há 2 atividades com risco alto usando integração pendente ou segredo próximo de rotação. Recomenda-se rodar dry-run em lote e exigir aprovação dupla antes de qualquer revogação.</p>
              </div>
              <div class="toolbar" style="margin-top:12px;margin-bottom:0">
                <button class="btn small" id="aiExplainBtn">Explicar recomendação</button>
                <button class="btn small blue" id="aiCreateChecklistBtn">Gerar checklist</button>
              </div>
            </div>
          </section>

          <section class="panel soft">
            <div class="panel-head">
              <div>
                <h3>Ajuda contextual</h3>
                <p>Boas práticas para esta configuração.</p>
              </div>
            </div>
            <div class="panel-body">
              <div class="timeline">
                <div class="event gold"><div><strong>Antes de salvar</strong><span>Rode dry-run com fonte fictícia, revise permissão mínima e confirme custo mensal.</span></div></div>
                <div class="event"><div><strong>Antes de desativar</strong><span>Exporte auditoria e valide impacto em automações já agendadas.</span></div></div>
                <div class="event green"><div><strong>Depois de aprovar</strong><span>Monitore logs por 7 dias úteis demonstrativos ou 50 execuções, o que vier primeiro.</span></div></div>
              </div>
            </div>
          </section>
        </aside>
      </section>
    </main>
  </div>

  <div class="mobile-bottom" aria-label="Navegação mobile">
    <button class="active" data-mobile-target="matrix">▦<span>Matriz</span></button>
    <button data-mobile-target="form">⚙<span>Config</span></button>
    <button data-mobile-target="simulation">◌<span>Dry-run</span></button>
    <button data-mobile-target="logs">≡<span>Logs</span></button>
  </div>

  <div class="drawer" id="activityDrawer" role="dialog" aria-modal="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2 id="drawerTitle">Nova atividade predefinida</h2>
          <p>Configure escopo, responsável, perfil autorizado, limite, fonte e regra de auditoria. Salvar exige confirmação quando houver ação sensível.</p>
        </div>
        <button class="btn icon" data-close-drawer>×</button>
      </div>
      <div class="drawer-body">
        <div class="form-grid">
          <div class="field full">
            <label>Nome da atividade</label>
            <input id="drawerActivityName" value="Análise societária: revisar alteração contratual">
          </div>
          <div class="field">
            <label>Escopo</label>
            <select>
              <option>Contratos</option>
              <option>Processos</option>
              <option>CRM</option>
              <option>Financeiro</option>
              <option>Comunicações</option>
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
            <label>Perfil autorizado</label>
            <select>
              <option>Sócios + responsáveis técnicos</option>
              <option>Sócio gestor</option>
              <option>DPO/compliance</option>
              <option>Operacional</option>
            </select>
          </div>
          <div class="field">
            <label>Limite de custo</label>
            <input value="R$ 120,00/mês">
          </div>
          <div class="field full">
            <label>Regra</label>
            <textarea>Ao vincular Documento Demo a Contrato Demo com status “revisão societária”, criar atividade para responsável técnico, exigir conferência de sócio e registrar fonte, escopo, permissão e justificativa.</textarea>
          </div>
        </div>

        <div class="detail-card">
          <h4>Integração e segredo mascarado</h4>
          <div class="kv"><span>Status</span><strong><span class="pill purple">Integração pendente</span></strong></div>
          <div class="kv"><span>Segredo</span><strong>sk-demo-contratos-••••••-77BC</strong></div>
          <div class="kv"><span>Certificado</span><strong>cert-demo-admin-••••-2026</strong></div>
          <div class="kv"><span>Último teste</span><strong>Nunca testado nesta versão</strong></div>
        </div>

        <div id="drawerDryRunResult" class="state-box hidden">
          <span class="badge green"><span class="dot green"></span>Dry-run concluído</span>
          <h3>Atividade seria criada sem executar em produção</h3>
          <p>Resultado: 1 atividade demonstrativa, aprovação obrigatória por sócio gestor, custo estimado R$ 0,36 e log DEMO-DRY-156.</p>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn" id="drawerTestBtn">Testar</button>
        <button class="btn blue" id="drawerDryRunBtn">Dry-run</button>
        <button class="btn primary" id="drawerSaveBtn">Salvar com auditoria</button>
      </div>
    </div>
  </div>

  <div class="drawer" id="logsDrawer" role="dialog" aria-modal="true">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <h2>Logs da atividade selecionada</h2>
          <p>Fonte, vínculo, status e auditoria da configuração administrativa.</p>
        </div>
        <button class="btn icon" data-close-logs>×</button>
      </div>
      <div class="drawer-body">
        <div class="timeline">
          <div class="event green"><div><strong>22/06/2026 13:11 — Teste aprovado</strong><span>Usuário: Maria Demo Oliveira. Permissão: responsável técnico. Fonte: publicação fictícia. Resultado: atividade simulada.</span></div></div>
          <div class="event gold"><div><strong>22/06/2026 12:52 — Permissão alterada</strong><span>Campo alterado: perfil mínimo. Justificativa: atividade de alto risco operacional.</span></div></div>
          <div class="event"><div><strong>20/06/2026 16:04 — Dry-run executado</strong><span>Sem criação real. Custo estimado: R$ 0,18. Hash demonstrativo: DEMO-DRY-8F1.</span></div></div>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn" id="logsExportBtn">Exportar estes logs</button>
        <button class="btn primary" data-close-logs>Concluir revisão</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="confirmModal" role="dialog" aria-modal="true">
    <div class="modal">
      <div class="modal-head">
        <h2 id="confirmTitle">Confirmar ação crítica</h2>
        <p id="confirmText">Esta ação altera uma configuração administrativa sensível e será registrada na auditoria.</p>
      </div>
      <div class="modal-body">
        <div class="field">
          <label>Justificativa obrigatória</label>
          <textarea id="confirmReason" placeholder="Ex.: revisão de governança, regra duplicada, segredo expirado..."></textarea>
        </div>
        <div class="detail-card" style="margin-top:12px;margin-bottom:0">
          <h4>Registro de auditoria previsto</h4>
          <div class="kv"><span>Usuário</span><strong>Maria Demo Oliveira</strong></div>
          <div class="kv"><span>Perfil</span><strong>Administração operacional demonstrativa</strong></div>
          <div class="kv"><span>Status</span><strong>Aguardando aprovação dupla se ação crítica</strong></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn" id="cancelConfirmBtn">Cancelar</button>
        <button class="btn danger" id="confirmCriticalBtn">Confirmar e registrar</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="infoModal" role="dialog" aria-modal="true">
    <div class="modal">
      <div class="modal-head">
        <h2 id="infoTitle">Painel</h2>
        <p id="infoText">Conteúdo demonstrativo.</p>
      </div>
      <div class="modal-body" id="infoBody"></div>
      <div class="modal-foot">
        <button class="btn primary" id="closeInfoBtn">Fechar</button>
      </div>
    </div>
  </div>

  <div class="toast-region" id="noticeRegion" aria-live="polite"></div>

  <script>
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    const sections = {
      matrix: $('#matrixSection'),
      form: $('#formSection'),
      simulation: $('#simulationSection'),
      logs: $('#logsSection'),
      permissions: $('#permissionsSection')
    };

    const tableStates = {
      data: $('#tableDataState'),
      pending: $('#tablePendingState'),
      noPermission: $('#tableNoPermissionState')
    };

    function notify(title, text){
      const region = $('#noticeRegion');
      const item = document.createElement('div');
      item.className = 'notice';
      item.innerHTML = '<strong>' + title + '</strong><span>' + text + '</span>';
      region.appendChild(item);
      setTimeout(() => item.remove(), 5200);
    }

    function showSection(name){
      Object.values(sections).forEach(section => section.classList.add('hidden'));
      sections[name]?.classList.remove('hidden');
      $$('.admin-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.adminSection === name));
      $$('.mobile-bottom button').forEach(btn => btn.classList.toggle('active', btn.dataset.mobileTarget === name));
      window.scrollTo({top:0, behavior:'smooth'});
    }

    $$('.admin-tab').forEach(btn => {
      btn.addEventListener('click', () => showSection(btn.dataset.adminSection));
    });

    $$('.mobile-bottom button').forEach(btn => {
      btn.addEventListener('click', () => showSection(btn.dataset.mobileTarget));
    });

    $('#mobileMenuBtn').addEventListener('click', () => document.body.classList.toggle('sidebar-open'));
    document.addEventListener('click', event => {
      if(document.body.classList.contains('sidebar-open') && !event.target.closest('.sidebar') && !event.target.closest('#mobileMenuBtn')){
        document.body.classList.remove('sidebar-open');
      }
    });

    function openDrawer(){
      $('#activityDrawer').classList.add('open');
    }
    function closeDrawer(){
      $('#activityDrawer').classList.remove('open');
      $('#drawerDryRunResult').classList.add('hidden');
    }
    function openLogsDrawer(){
      $('#logsDrawer').classList.add('open');
    }
    function closeLogsDrawer(){
      $('#logsDrawer').classList.remove('open');
    }

    $('#addActivityBtn').addEventListener('click', openDrawer);
    $('#topNewBtn').addEventListener('click', openDrawer);
    $('#firstActivityBtn').addEventListener('click', openDrawer);
    $('#createFromFilterBtn').addEventListener('click', openDrawer);
    $$('[data-close-drawer]').forEach(btn => btn.addEventListener('click', closeDrawer));
    $$('[data-close-logs]').forEach(btn => btn.addEventListener('click', closeLogsDrawer));

    $('#drawerTestBtn').addEventListener('click', () => {
      $('#drawerDryRunResult').classList.remove('hidden');
      $('#drawerDryRunResult h3').textContent = 'Teste técnico concluído com integração pendente';
      $('#drawerDryRunResult p').textContent = 'A regra está sintaticamente válida, mas a integração de contratos precisa confirmar o segredo mascarado antes da produção.';
    });

    $('#drawerDryRunBtn').addEventListener('click', () => {
      $('#drawerDryRunResult').classList.remove('hidden');
      $('#drawerDryRunResult h3').textContent = 'Atividade seria criada sem executar em produção';
      $('#drawerDryRunResult p').textContent = 'Resultado: 1 atividade demonstrativa, aprovação obrigatória por sócio gestor, custo estimado R$ 0,36 e log DEMO-DRY-156.';
    });

    $('#drawerSaveBtn').addEventListener('click', () => {
      openConfirm('Salvar configuração com auditoria', 'Salvar esta atividade vai criar versão nova, preservar versão anterior e registrar vínculo com segredo/certificado mascarado.');
    });

    function openConfirm(title, text){
      $('#confirmTitle').textContent = title;
      $('#confirmText').textContent = text;
      $('#confirmReason').value = '';
      $('#confirmModal').classList.add('open');
    }
    function closeConfirm(){
      $('#confirmModal').classList.remove('open');
    }
    $('#cancelConfirmBtn').addEventListener('click', closeConfirm);
    $('#confirmCriticalBtn').addEventListener('click', () => {
      const reason = $('#confirmReason').value.trim();
      if(reason.length < 8){
        notify('Justificativa insuficiente', 'Informe uma justificativa minimamente útil para a auditoria. “Porque sim” não passa nem no cafezinho.');
        return;
      }
      closeConfirm();
      closeDrawer();
      notify('Ação registrada', 'A configuração foi encaminhada para aprovação/auditoria com justificativa vinculada.');
      addLog('Agora — Ação crítica confirmada', 'Justificativa registrada: ' + reason + '. Status: aguardando aprovação dupla quando aplicável.', 'gold');
    });

    $('#saveConfigBtn').addEventListener('click', () => {
      openConfirm('Salvar configuração existente', 'A atividade selecionada terá nova versão. Produção só será atualizada após validação de permissão e auditoria.');
    });
    $('#revokeActivityBtn').addEventListener('click', () => {
      openConfirm('Revogar atividade predefinida', 'A revogação impedirá novas execuções e preservará histórico, logs e atividades já criadas.');
    });
    $('#bulkDisableBtn').addEventListener('click', () => {
      openConfirm('Desativar atividades selecionadas', 'Esta ação em lote exige aprovação dupla e será registrada com cada vínculo de atividade.');
    });

    $$('.tab[data-table-state]').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.tab[data-table-state]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        Object.values(tableStates).forEach(state => state.classList.add('hidden'));
        tableStates[tab.dataset.tableState].classList.remove('hidden');
        $('#loadingState').classList.add('hidden');
        $('#emptyState').classList.add('hidden');
      });
    });

    function hideMatrixAlternates(){
      $('#loadingState').classList.add('hidden');
      $('#emptyState').classList.add('hidden');
      Object.values(tableStates).forEach(state => state.classList.add('hidden'));
      $('#tableDataState').classList.remove('hidden');
      $$('.tab[data-table-state]').forEach(t => t.classList.toggle('active', t.dataset.tableState === 'data'));
    }

    $('#showLoadingBtn').addEventListener('click', () => {
      Object.values(tableStates).forEach(state => state.classList.add('hidden'));
      $('#emptyState').classList.add('hidden');
      $('#loadingState').classList.remove('hidden');
      showSection('matrix');
      setTimeout(hideMatrixAlternates, 1500);
    });

    $('#showEmptyBtn').addEventListener('click', () => {
      Object.values(tableStates).forEach(state => state.classList.add('hidden'));
      $('#loadingState').classList.add('hidden');
      $('#emptyState').classList.remove('hidden');
      showSection('matrix');
    });

    $('#importTemplateBtn').addEventListener('click', () => {
      hideMatrixAlternates();
      notify('Biblioteca demonstrativa carregada', 'Atividades modelo retornaram para a matriz, sem alterar dados reais.');
    });

    function applyFilters(){
      const search = $('#tableSearch').value.toLowerCase().trim();
      const risk = $('#riskFilter').value;
      const scope = $('#scopeFilter').value;
      let visible = 0;

      $$('#activityRows tr').forEach(row => {
        const text = row.textContent.toLowerCase();
        const matchSearch = !search || text.includes(search);
        const matchRisk = risk === 'all' || row.dataset.risk === risk;
        const matchScope = scope === 'all' || row.dataset.scope === scope;
        const show = matchSearch && matchRisk && matchScope;
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });

      $('#filterNoResult').classList.toggle('hidden', visible !== 0);
    }

    $('#tableSearch').addEventListener('input', applyFilters);
    $('#riskFilter').addEventListener('change', applyFilters);
    $('#scopeFilter').addEventListener('change', applyFilters);
    $('#clearFiltersBtn').addEventListener('click', () => {
      $('#tableSearch').value = '';
      $('#riskFilter').value = 'all';
      $('#scopeFilter').value = 'all';
      applyFilters();
    });

    $('#selectAll').addEventListener('change', event => {
      $$('#activityRows input[type="checkbox"]').forEach(cb => cb.checked = event.target.checked);
    });

    $$('.rowPreviewBtn').forEach(btn => {
      btn.addEventListener('click', event => {
        const row = event.target.closest('tr');
        $$('#activityRows tr').forEach(r => r.classList.remove('selected'));
        row.classList.add('selected');
        const name = row.dataset.activity;
        const status = row.dataset.status;
        const risk = row.dataset.risk;
        $('#previewPanel').innerHTML = `
          <div class="detail-card">
            <h4>${name}</h4>
            <div class="kv"><span>Fonte</span><strong>${row.children[1].querySelector('small').textContent}</strong></div>
            <div class="kv"><span>Vínculo</span><strong>${row.children[2].textContent.trim()} / Administração</strong></div>
            <div class="kv"><span>Status</span><strong><span class="pill ${status.includes('Ativa') ? 'green' : status.includes('pendente') ? 'purple' : 'yellow'}">${status}</span></strong></div>
            <div class="kv"><span>Permissão</span><strong>${row.children[4].textContent.trim()}</strong></div>
            <div class="kv"><span>Risco</span><strong><span class="pill ${risk === 'alto' ? 'red' : risk === 'médio' ? 'yellow' : 'green'}">${risk}</span></strong></div>
            <div class="kv"><span>Auditoria</span><strong>DEMO-${Math.random().toString(16).slice(2,6).toUpperCase()} às ${new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</strong></div>
          </div>
          <div class="toolbar">
            <button class="btn small" onclick="document.querySelector('[data-admin-section=form]').click()">Editar</button>
            <button class="btn small blue" onclick="document.querySelector('[data-admin-section=simulation]').click()">Simular</button>
            <button class="btn small" onclick="document.getElementById('logsDrawer').classList.add('open')">Ver logs</button>
          </div>
        `;
      });
    });

    $('#editSelectedBtn').addEventListener('click', () => showSection('form'));
    $('#simulateSelectedBtn').addEventListener('click', () => showSection('simulation'));
    $('#viewLogsSelectedBtn').addEventListener('click', openLogsDrawer);
    $('#openPendingLogsBtn').addEventListener('click', openLogsDrawer);
    $('#openPermissionLogBtn').addEventListener('click', openLogsDrawer);

    function runDryRun(){
      $('#simulationResult').innerHTML = `
        <h4>Resultado do dry-run</h4>
        <div class="kv"><span>Status</span><strong><span class="pill green">Aprovado para quarentena</span></strong></div>
        <div class="kv"><span>Atividade criada</span><strong>Não criada; apenas simulação segura</strong></div>
        <div class="kv"><span>Aprovação</span><strong>Exigida por risco alto</strong></div>
        <div class="kv"><span>Custo estimado</span><strong>R$ 0,18 por evento</strong></div>
        <div class="kv"><span>Auditoria</span><strong>DEMO-DRY-156 registrada</strong></div>
      `;
      $('#dryRunPanel h3').textContent = 'Dry-run concluído com rastreabilidade';
      $('#dryRunPanel p').textContent = 'A simulação indica que a regra cria atividade de análise de prazo, vincula fonte fictícia, exige dupla conferência e não envia comunicação externa.';
      addLog('Agora — Dry-run executado', 'Simulação concluída sem efeito em produção. Hash demonstrativo: DEMO-DRY-156.', 'green');
    }

    $('#executeDryRunBtn').addEventListener('click', runDryRun);
    $('#runSimulationBtn').addEventListener('click', runDryRun);
    $('#dryRunBtn').addEventListener('click', () => { showSection('simulation'); runDryRun(); });
    $('#testConfigBtn').addEventListener('click', () => {
      showSection('simulation');
      $('#simulationResult').innerHTML = `
        <h4>Resultado do teste técnico</h4>
        <div class="kv"><span>Status</span><strong><span class="pill yellow">Alerta de aprovação</span></strong></div>
        <div class="kv"><span>Validação</span><strong>Regra válida, mas exige confirmação humana</strong></div>
        <div class="kv"><span>Segredo</span><strong>Mascarado e válido</strong></div>
        <div class="kv"><span>Tempo</span><strong>144ms</strong></div>
        <div class="kv"><span>Auditoria</span><strong>DEMO-TEST-156</strong></div>
      `;
    });

    function addLog(title, text, type=''){
      const timeline = $('#logTimeline');
      if(!timeline) return;
      const event = document.createElement('div');
      event.className = 'event ' + type;
      event.innerHTML = '<div><strong>' + title + '</strong><span>' + text + '</span></div>';
      timeline.prepend(event);
    }

    $('#refreshLogsBtn').addEventListener('click', () => {
      addLog('Agora — Logs atualizados', 'Consulta demonstrativa realizada sem exportação. Nenhum dado real acessado.', '');
      notify('Logs atualizados', 'A trilha de auditoria demonstrativa recebeu um novo registro de consulta.');
    });

    $('#copyAuditHashBtn').addEventListener('click', () => notify('Hash copiado', 'Hash demonstrativo DEMO-9A2F disponível para conferência visual.'));
    $('#exportAuditBtn').addEventListener('click', () => openInfo('Exportação de auditoria', 'Arquivo demonstrativo preparado visualmente.', `
      <div class="detail-card">
        <h4>Pacote de exportação</h4>
        <div class="kv"><span>Período</span><strong>Últimos 30 dias</strong></div>
        <div class="kv"><span>Escopo</span><strong>Atividades predefinidas</strong></div>
        <div class="kv"><span>Campos</span><strong>Fonte, vínculo, status, permissão, custo, log</strong></div>
        <div class="kv"><span>Status</span><strong><span class="pill green">Pronto para revisão</span></strong></div>
      </div>
    `));
    $('#exportFullAuditBtn').addEventListener('click', () => $('#exportAuditBtn').click());
    $('#logsExportBtn').addEventListener('click', () => notify('Exportação preparada', 'Logs da atividade selecionada foram agrupados em pacote demonstrativo.'));

    function openInfo(title, text, bodyHtml){
      $('#infoTitle').textContent = title;
      $('#infoText').textContent = text;
      $('#infoBody').innerHTML = bodyHtml || '';
      $('#infoModal').classList.add('open');
    }
    $('#closeInfoBtn').addEventListener('click', () => $('#infoModal').classList.remove('open'));

    $('#notificationsBtn').addEventListener('click', () => openInfo('Notificações administrativas', 'Há 3 aprovações pendentes e 1 integração com erro recuperável.', `
      <div class="timeline">
        <div class="event gold"><div><strong>Contrato revisado: solicitar aprovação</strong><span>Aguardando sócio gestor desde 21/06/2026.</span></div></div>
        <div class="event red"><div><strong>Integração financeira pendente</strong><span>Segredo demonstrativo expirado para bloqueio de novas entregas.</span></div></div>
      </div>
    `));

    $('#automationQueueBtn').addEventListener('click', () => openInfo('Fila de automações', 'Fila demonstrativa com execuções seguras e itens em quarentena.', `
      <div class="detail-card">
        <div class="kv"><span>Em fila</span><strong>7</strong></div>
        <div class="kv"><span>Quarentena</span><strong>3</strong></div>
        <div class="kv"><span>Último dry-run</span><strong>22/06/2026 13:11</strong></div>
      </div>
    `));

    $('#integrationStatusBtn').addEventListener('click', () => openInfo('Status de integrações', 'Certificados, segredos e conectores demonstrativos vinculados às atividades.', `
      <div class="timeline">
        <div class="event green"><div><strong>Diário fictício</strong><span>Operacional, último teste aprovado.</span></div></div>
        <div class="event red"><div><strong>Financeiro demo</strong><span>Erro recuperável por segredo expirado.</span></div></div>
        <div class="event gold"><div><strong>Contratos demo</strong><span>Integração pendente de validação.</span></div></div>
      </div>
    `));

    $('#aiBtn').addEventListener('click', () => openInfo('IA contextual auditável', 'A recomendação abaixo não executa nenhuma ação sem confirmação humana.', `
      <div class="ai-box">
        <strong>✦ Recomendação</strong>
        <p>Priorize revisão das atividades de risco alto com custo por evento e dependência de segredo/certificado. Em seguida, rode dry-run em lote e exporte auditoria antes de desativar qualquer regra.</p>
      </div>
    `));

    $('#aiExplainBtn').addEventListener('click', () => openInfo('Explicação da recomendação da IA', 'Critérios considerados: risco, custo, status de integração, perfil exigido e logs recentes.', `
      <div class="detail-card">
        <h4>Fatores avaliados</h4>
        <div class="kv"><span>Risco alto</span><strong>2 atividades</strong></div>
        <div class="kv"><span>Integração pendente</span><strong>2 vínculos</strong></div>
        <div class="kv"><span>Custo mensal</span><strong>R$ 842 estimados</strong></div>
        <div class="kv"><span>Aprovação</span><strong>3 itens em quarentena</strong></div>
      </div>
    `));

    $('#aiCreateChecklistBtn').addEventListener('click', () => openInfo('Checklist gerado pela IA', 'Checklist demonstrativo para revisão humana.', `
      <div class="timeline">
        <div class="event"><div><strong>1. Confirmar escopo e perfil mínimo</strong><span>Validar se a atividade pertence a Processos, Contratos, Financeiro ou CRM.</span></div></div>
        <div class="event"><div><strong>2. Rodar dry-run</strong><span>Sem execução real e com fonte fictícia documentada.</span></div></div>
        <div class="event"><div><strong>3. Revisar custo e limite</strong><span>Conferir impacto mensal estimado antes de liberar produção.</span></div></div>
        <div class="event"><div><strong>4. Exportar auditoria</strong><span>Guardar trilha antes de revogar ou desativar regra sensível.</span></div></div>
      </div>
    `));

    $('#openApprovalBtn').addEventListener('click', () => openInfo('Fila de aprovação', 'Atividades em quarentena aguardando perfil autorizado.', `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Atividade</th><th>Risco</th><th>Solicitante</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Contrato revisado: solicitar aprovação</td><td><span class="pill yellow">Médio</span></td><td>João Exemplo</td><td><span class="pill yellow">Pendente</span></td></tr>
            <tr><td>Fatura vencida: bloquear entregas</td><td><span class="pill red">Alto</span></td><td>Financeiro demo</td><td><span class="pill purple">Integração pendente</span></td></tr>
            <tr><td>Comunicação externa: aviso ao cliente</td><td><span class="pill red">Alto</span></td><td>Maria Demo</td><td><span class="pill yellow">Pendente</span></td></tr>
          </tbody>
        </table>
      </div>
    `));

    $('#requestAccessBtn').addEventListener('click', () => openConfirm('Solicitar acesso temporário', 'A solicitação será enviada para aprovação demonstrativa com escopo, prazo e justificativa.'));
    $('#viewPermissionMatrixBtn').addEventListener('click', () => showSection('permissions'));
    $('#bulkSimulateBtn').addEventListener('click', () => { showSection('simulation'); runDryRun(); });
    $('#compareVersionBtn').addEventListener('click', () => openInfo('Comparação de versões', 'Diferenças demonstrativas entre v02 e v03.', `
      <div class="detail-card">
        <h4>Alterações detectadas</h4>
        <div class="kv"><span>v02</span><strong>Perfil mínimo: Administração operacional</strong></div>
        <div class="kv"><span>v03</span><strong>Perfil mínimo: Sócios + responsáveis técnicos</strong></div>
        <div class="kv"><span>Impacto</span><strong>Menor risco de execução indevida</strong></div>
      </div>
    `));

    $$('[data-switch]').forEach(sw => {
      sw.addEventListener('click', () => sw.classList.toggle('on'));
    });

    let seconds = 42 * 60 + 18;
    setInterval(() => {
      seconds++;
      const h = String(Math.floor(seconds / 3600)).padStart(2,'0');
      const m = String(Math.floor((seconds % 3600) / 60)).padStart(2,'0');
      const s = String(seconds % 60).padStart(2,'0');
      $('#timer').textContent = `${h}:${m}:${s}`;
    }, 1000);

    $('#globalSearch').addEventListener('keydown', event => {
      if(event.key === 'Enter'){
        $('#tableSearch').value = event.target.value;
        showSection('matrix');
        hideMatrixAlternates();
        applyFilters();
      }
    });
  </script>
</body>
</html>
```
