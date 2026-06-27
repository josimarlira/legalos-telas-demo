URL: https://chatgpt.com/c/6a3978a7-3c68-83e9-92ec-cf22913ea627
TITLE: Tela administração-cloud-documents
NUMBER: 152
SLUG: administracao-cloud-documents

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>LegalOS | Administração / Cloud documents</title>
  <style>
    :root{
      --bg:#07111f;
      --bg2:#0b1627;
      --panel:#101d31;
      --panel2:#132238;
      --panel3:#172942;
      --line:rgba(255,255,255,.09);
      --line2:rgba(197,160,33,.24);
      --text:#edf3fb;
      --muted:#9fb0c6;
      --soft:#c7d3e3;
      --gold:#c5a021;
      --gold2:#f1d26a;
      --blue:#3c8df6;
      --blue2:#6db6ff;
      --green:#45d483;
      --red:#ff6577;
      --yellow:#f5bd4f;
      --purple:#a78bfa;
      --radius:18px;
      --radius2:12px;
      --shadow:0 20px 60px rgba(0,0,0,.28);
      --font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      font-family:var(--font);
      color:var(--text);
      background:
        radial-gradient(circle at top left, rgba(60,141,246,.16), transparent 34rem),
        radial-gradient(circle at 72% 12%, rgba(197,160,33,.13), transparent 34rem),
        linear-gradient(135deg, #050b14 0%, var(--bg) 44%, #090d14 100%);
      overflow:hidden;
    }

    button,input,select{font:inherit}
    button{cursor:pointer}
    .app{
      height:100vh;
      display:grid;
      grid-template-columns:272px minmax(0,1fr);
      overflow:hidden;
    }

    .sidebar{
      border-right:1px solid var(--line);
      background:linear-gradient(180deg, rgba(10,25,49,.96), rgba(6,12,22,.98));
      padding:18px 14px;
      overflow:auto;
    }

    .brand{
      display:flex;
      gap:12px;
      align-items:center;
      padding:10px 10px 18px;
      border-bottom:1px solid var(--line);
      margin-bottom:14px;
    }
    .mark{
      width:38px;height:38px;border-radius:14px;
      background:linear-gradient(135deg, var(--gold), #755f16 48%, #1d3557);
      display:grid;place-items:center;
      font-weight:900;color:#fff;
      box-shadow:0 10px 28px rgba(197,160,33,.18);
    }
    .brand strong{display:block;font-size:15px;letter-spacing:.2px}
    .brand span{display:block;color:var(--muted);font-size:12px;margin-top:2px}

    .nav-section{margin:16px 0 8px;color:#6f829c;font-size:11px;text-transform:uppercase;letter-spacing:.12em;padding:0 10px}
    .nav-item{
      display:flex;align-items:center;gap:10px;
      color:#b9c7d9;
      padding:10px;
      border-radius:12px;
      margin:2px 0;
      border:1px solid transparent;
    }
    .nav-item .ico{
      width:22px;height:22px;border-radius:8px;
      background:rgba(255,255,255,.05);
      display:grid;place-items:center;
      font-size:12px;
      color:#8ea2bb;
    }
    .nav-item.active{
      color:#fff;
      background:linear-gradient(90deg, rgba(197,160,33,.18), rgba(60,141,246,.08));
      border-color:rgba(197,160,33,.26);
    }
    .nav-item.active .ico{background:rgba(197,160,33,.22);color:var(--gold2)}
    .nav-item small{margin-left:auto;color:#6e7d90;font-size:11px}

    .main{
      min-width:0;
      display:grid;
      grid-template-rows:72px minmax(0,1fr);
      overflow:hidden;
    }

    .topbar{
      border-bottom:1px solid var(--line);
      background:rgba(8,17,30,.78);
      backdrop-filter:blur(18px);
      display:flex;
      align-items:center;
      gap:12px;
      padding:12px 18px;
      min-width:0;
    }

    .mobile-menu{display:none}
    .global-search{
      flex:1;min-width:180px;
      height:44px;border:1px solid var(--line);
      border-radius:14px;
      background:rgba(255,255,255,.04);
      display:flex;align-items:center;gap:10px;
      padding:0 12px;
      color:var(--muted);
    }
    .global-search input{
      flex:1;background:transparent;border:none;outline:none;color:#fff;min-width:0;
    }
    .top-actions{display:flex;gap:8px;align-items:center}
    .pill{
      height:38px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:var(--soft);
      border-radius:12px;
      display:inline-flex;
      align-items:center;
      gap:8px;
      padding:0 11px;
      white-space:nowrap;
      font-size:13px;
    }
    .pill strong{color:#fff}
    .btn{
      border:none;
      min-height:38px;
      border-radius:12px;
      padding:0 13px;
      color:#fff;
      background:rgba(255,255,255,.06);
      border:1px solid var(--line);
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      transition:.18s ease;
    }
    .btn:hover{transform:translateY(-1px);border-color:rgba(255,255,255,.18)}
    .btn.primary{
      background:linear-gradient(135deg, rgba(197,160,33,.95), rgba(128,101,21,.96));
      border-color:rgba(241,210,106,.45);
      color:#111827;
      font-weight:800;
    }
    .btn.blue{
      background:linear-gradient(135deg, rgba(60,141,246,.95), rgba(30,84,160,.95));
      border-color:rgba(109,182,255,.5);
      font-weight:750;
    }
    .btn.danger{background:rgba(255,101,119,.13);border-color:rgba(255,101,119,.36);color:#ffd7dd}
    .btn.ghost{background:transparent}
    .avatar{
      width:38px;height:38px;border-radius:50%;
      background:linear-gradient(135deg, #223a5c, #111827);
      border:1px solid rgba(255,255,255,.16);
      display:grid;place-items:center;
      color:#fff;font-weight:800;
      flex:0 0 auto;
    }

    .content{
      overflow:auto;
      padding:18px;
    }

    .header{
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:18px;
      margin-bottom:14px;
    }
    .breadcrumb{
      color:#8191a7;
      font-size:12px;
      margin-bottom:8px;
    }
    h1{margin:0;font-size:24px;letter-spacing:-.03em}
    .subtitle{color:var(--muted);margin-top:6px;font-size:13px;max-width:860px;line-height:1.45}
    .badges{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
    .badge{
      display:inline-flex;align-items:center;gap:6px;
      border:1px solid var(--line);
      border-radius:999px;
      color:var(--soft);
      background:rgba(255,255,255,.04);
      font-size:12px;
      padding:5px 9px;
      white-space:nowrap;
    }
    .dot{width:7px;height:7px;border-radius:50%;background:var(--muted)}
    .dot.green{background:var(--green)}
    .dot.yellow{background:var(--yellow)}
    .dot.red{background:var(--red)}
    .dot.purple{background:var(--purple)}
    .dot.blue{background:var(--blue)}

    .header-actions{
      display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;
    }

    .workspace{
      display:grid;
      grid-template-columns:280px minmax(420px,1fr) 390px;
      gap:14px;
      min-height:calc(100vh - 184px);
    }

    .panel{
      background:linear-gradient(180deg, rgba(16,29,49,.92), rgba(10,19,32,.92));
      border:1px solid var(--line);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      min-width:0;
      overflow:hidden;
    }
    .panel-head{
      padding:13px 14px;
      border-bottom:1px solid var(--line);
      display:flex;align-items:center;justify-content:space-between;gap:10px;
    }
    .panel-head h2{font-size:13px;margin:0;letter-spacing:.02em}
    .panel-head small{color:var(--muted)}
    .panel-body{padding:14px}

    .tree-tools{display:flex;gap:8px;margin-bottom:12px}
    .mini-input{
      width:100%;
      height:36px;
      border-radius:11px;
      background:rgba(255,255,255,.04);
      border:1px solid var(--line);
      color:#fff;
      outline:none;
      padding:0 10px;
    }
    .tree-node{
      display:flex;align-items:center;gap:9px;
      padding:9px 8px;
      border-radius:12px;
      color:#bfccdc;
      border:1px solid transparent;
      margin:2px 0;
      font-size:13px;
    }
    .tree-node:hover,.tree-node.selected{
      background:rgba(255,255,255,.05);
      border-color:rgba(197,160,33,.16);
      color:#fff;
    }
    .tree-node .folder{
      width:24px;height:24px;border-radius:9px;
      display:grid;place-items:center;
      background:rgba(197,160,33,.12);
      color:var(--gold2);
      font-size:12px;
    }
    .tree-node span:nth-child(2){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .tree-node em{
      font-style:normal;
      color:#798aa2;
      font-size:11px;
    }

    .integration-card{
      margin-top:12px;
      border:1px solid rgba(245,189,79,.24);
      background:rgba(245,189,79,.08);
      border-radius:16px;
      padding:12px;
    }
    .integration-card strong{font-size:13px}
    .integration-card p{font-size:12px;color:#d8c28d;line-height:1.45;margin:8px 0 10px}

    .filterbar{
      display:flex;
      align-items:center;
      gap:8px;
      flex-wrap:wrap;
      padding:12px 14px;
      border-bottom:1px solid var(--line);
      background:rgba(255,255,255,.025);
    }
    .filterbar .mini-input{max-width:260px}
    .select{
      height:36px;
      border-radius:11px;
      background:#0c1728;
      border:1px solid var(--line);
      color:#dce7f6;
      outline:none;
      padding:0 10px;
    }

    .state-strip{
      display:none;
      margin:0 14px 12px;
      border-radius:14px;
      border:1px solid var(--line);
      padding:10px 12px;
      color:#d9e5f5;
      font-size:13px;
      background:rgba(255,255,255,.04);
    }
    .state-strip.show{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .state-strip.warning{border-color:rgba(245,189,79,.36);background:rgba(245,189,79,.08)}
    .state-strip.error{border-color:rgba(255,101,119,.32);background:rgba(255,101,119,.08)}
    .state-strip.info{border-color:rgba(60,141,246,.34);background:rgba(60,141,246,.08)}
    .state-strip.purple{border-color:rgba(167,139,250,.34);background:rgba(167,139,250,.08)}

    .files-wrap{padding:14px;overflow:auto}
    table{
      width:100%;
      border-collapse:separate;
      border-spacing:0 8px;
      min-width:760px;
    }
    th{
      text-align:left;
      color:#7d8fa8;
      font-size:11px;
      text-transform:uppercase;
      letter-spacing:.08em;
      padding:0 10px 2px;
      font-weight:700;
    }
    td{
      background:rgba(255,255,255,.035);
      border-top:1px solid var(--line);
      border-bottom:1px solid var(--line);
      color:#dce6f5;
      padding:10px;
      font-size:13px;
      vertical-align:middle;
    }
    td:first-child{border-left:1px solid var(--line);border-radius:13px 0 0 13px}
    td:last-child{border-right:1px solid var(--line);border-radius:0 13px 13px 0}
    tr.active-row td{
      background:linear-gradient(90deg, rgba(197,160,33,.14), rgba(60,141,246,.08));
      border-color:rgba(197,160,33,.25);
    }
    .file-name{
      display:flex;align-items:center;gap:10px;
      min-width:220px;
    }
    .file-ico{
      width:34px;height:34px;border-radius:12px;
      background:rgba(60,141,246,.14);
      display:grid;place-items:center;
      color:#bcdcff;
      flex:0 0 auto;
    }
    .file-name strong{display:block;color:#fff;font-size:13px}
    .file-name span{display:block;color:#8596ad;font-size:11px;margin-top:2px}
    .status{
      display:inline-flex;align-items:center;gap:6px;
      border-radius:999px;
      padding:4px 8px;
      font-size:11px;
      border:1px solid var(--line);
      white-space:nowrap;
    }
    .status.ok{color:#bdf8d4;background:rgba(69,212,131,.1);border-color:rgba(69,212,131,.24)}
    .status.warn{color:#ffe1a5;background:rgba(245,189,79,.1);border-color:rgba(245,189,79,.24)}
    .status.err{color:#ffd0d7;background:rgba(255,101,119,.1);border-color:rgba(255,101,119,.24)}
    .status.purp{color:#dfd6ff;background:rgba(167,139,250,.1);border-color:rgba(167,139,250,.24)}
    .status.blue{color:#c9e3ff;background:rgba(60,141,246,.1);border-color:rgba(60,141,246,.24)}
    .row-actions{display:flex;gap:6px;justify-content:flex-end}
    .icon-btn{
      width:32px;height:32px;border-radius:11px;border:1px solid var(--line);
      color:#d9e5f5;background:rgba(255,255,255,.04);
      display:grid;place-items:center;
    }

    .empty-state,.no-result-state,.loading-state,.no-permission-state{
      display:none;
      padding:42px 20px;
      text-align:center;
      color:var(--muted);
    }
    .empty-state.show,.no-result-state.show,.loading-state.show,.no-permission-state.show{display:block}
    .empty-state h3,.no-result-state h3,.loading-state h3,.no-permission-state h3{color:#fff;margin:12px 0 6px}
    .state-illustration{
      width:74px;height:74px;margin:0 auto;border-radius:24px;
      background:linear-gradient(135deg, rgba(60,141,246,.14), rgba(197,160,33,.12));
      border:1px solid var(--line2);
      display:grid;place-items:center;
      font-size:28px;
    }
    .skeleton-line{
      height:14px;border-radius:999px;
      background:linear-gradient(90deg, rgba(255,255,255,.06), rgba(255,255,255,.14), rgba(255,255,255,.06));
      background-size:220% 100%;
      animation:shimmer 1.4s infinite;
      margin:12px auto;
      max-width:680px;
    }
    @keyframes shimmer{to{background-position:-220% 0}}

    .preview{
      display:grid;
      grid-template-rows:auto auto minmax(0,1fr);
      min-height:0;
    }
    .preview-title{
      display:flex;align-items:flex-start;gap:10px;
    }
    .doc-tile{
      width:44px;height:44px;border-radius:15px;
      background:linear-gradient(135deg, rgba(60,141,246,.2), rgba(197,160,33,.14));
      display:grid;place-items:center;
      border:1px solid var(--line);
      flex:0 0 auto;
    }
    .preview-title strong{display:block;font-size:14px}
    .preview-title span{display:block;color:var(--muted);font-size:12px;margin-top:3px}
    .tabs{
      padding:0 14px;
      display:flex;
      gap:6px;
      border-bottom:1px solid var(--line);
      overflow:auto;
    }
    .tab{
      border:none;
      background:transparent;
      color:#8495ad;
      padding:12px 9px;
      border-bottom:2px solid transparent;
      white-space:nowrap;
      font-size:12px;
    }
    .tab.active{color:#fff;border-color:var(--gold)}
    .tab-content{display:none;padding:14px;overflow:auto}
    .tab-content.active{display:block}
    .preview-box{
      border:1px solid var(--line);
      border-radius:16px;
      background:
        linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.02));
      min-height:210px;
      padding:14px;
      position:relative;
      overflow:hidden;
    }
    .preview-page{
      height:178px;
      border-radius:12px;
      background:#edf3fb;
      color:#182338;
      padding:16px;
      box-shadow:0 18px 40px rgba(0,0,0,.22);
    }
    .preview-page .line{
      height:8px;border-radius:999px;background:#c5cfdb;margin:9px 0;
    }
    .preview-page .line.short{width:56%}
    .preview-page .line.mid{width:76%}
    .meta-grid{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:8px;
      margin-top:12px;
    }
    .meta{
      border:1px solid var(--line);
      border-radius:13px;
      padding:9px;
      background:rgba(255,255,255,.035);
    }
    .meta span{display:block;color:#7f90a7;font-size:11px}
    .meta strong{display:block;font-size:12px;margin-top:4px;color:#fff;word-break:break-word}
    .audit-list{display:grid;gap:9px}
    .audit-item{
      border:1px solid var(--line);
      border-radius:13px;
      padding:10px;
      background:rgba(255,255,255,.035);
      font-size:12px;
      color:#cbd7e8;
    }
    .audit-item strong{display:block;color:#fff;margin-bottom:3px}
    .version-item,.perm-item{
      display:flex;justify-content:space-between;gap:10px;align-items:center;
      border:1px solid var(--line);
      border-radius:13px;
      padding:10px;
      margin-bottom:8px;
      background:rgba(255,255,255,.035);
    }
    .version-item small,.perm-item small{color:var(--muted)}

    .ai-box{
      border:1px solid rgba(167,139,250,.3);
      background:rgba(167,139,250,.08);
      border-radius:16px;
      padding:12px;
      color:#ded8ff;
      font-size:13px;
      line-height:1.45;
    }
    .ai-box strong{display:block;color:#fff;margin-bottom:6px}
    .ai-actions{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}

    .drawer-backdrop,.modal-backdrop{
      position:fixed;inset:0;
      background:rgba(0,0,0,.45);
      backdrop-filter:blur(4px);
      display:none;
      z-index:40;
    }
    .drawer-backdrop.show,.modal-backdrop.show{display:block}
    .drawer{
      position:fixed;top:0;right:0;height:100vh;width:520px;max-width:100%;
      background:linear-gradient(180deg, #101d31, #07111f);
      border-left:1px solid var(--line);
      box-shadow:-20px 0 60px rgba(0,0,0,.35);
      transform:translateX(102%);
      transition:.24s ease;
      z-index:50;
      display:grid;
      grid-template-rows:auto minmax(0,1fr) auto;
    }
    .drawer.show{transform:translateX(0)}
    .drawer-head,.drawer-foot{
      padding:16px;
      border-bottom:1px solid var(--line);
      display:flex;align-items:flex-start;justify-content:space-between;gap:12px;
    }
    .drawer-foot{border-bottom:none;border-top:1px solid var(--line);align-items:center}
    .drawer-head h3{margin:0;font-size:18px}
    .drawer-head p{margin:4px 0 0;color:var(--muted);font-size:13px}
    .drawer-body{padding:16px;overflow:auto}
    .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    label{display:block;color:#8ea0b8;font-size:12px;margin-bottom:6px}
    .field{
      width:100%;
      height:40px;
      border-radius:12px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.04);
      color:#fff;
      outline:none;
      padding:0 11px;
    }
    textarea.field{height:88px;padding:10px;resize:vertical}
    .full{grid-column:1/-1}
    .critical-box{
      border:1px solid rgba(255,101,119,.32);
      background:rgba(255,101,119,.08);
      border-radius:16px;
      padding:12px;
      margin-top:12px;
      color:#ffd5dc;
      font-size:13px;
      line-height:1.45;
    }
    .dryrun-box{
      display:none;
      border:1px solid rgba(60,141,246,.32);
      background:rgba(60,141,246,.08);
      border-radius:16px;
      padding:12px;
      margin-top:12px;
      color:#d6eaff;
      font-size:13px;
      line-height:1.45;
    }
    .dryrun-box.show{display:block}
    .log-console{
      background:#050913;
      border:1px solid rgba(255,255,255,.1);
      border-radius:14px;
      padding:12px;
      font-family:var(--mono);
      color:#a9f5c8;
      font-size:11px;
      line-height:1.6;
      overflow:auto;
      max-height:190px;
      margin-top:12px;
    }

    .modal{
      width:520px;
      max-width:calc(100vw - 28px);
      background:linear-gradient(180deg, #101d31, #08111f);
      border:1px solid var(--line);
      border-radius:22px;
      box-shadow:var(--shadow);
      position:fixed;
      top:50%;left:50%;
      transform:translate(-50%,-50%) scale(.96);
      opacity:0;
      pointer-events:none;
      transition:.2s ease;
      z-index:60;
      overflow:hidden;
    }
    .modal.show{
      opacity:1;
      pointer-events:auto;
      transform:translate(-50%,-50%) scale(1);
    }
    .modal-head,.modal-body,.modal-foot{padding:16px}
    .modal-head{border-bottom:1px solid var(--line)}
    .modal-head h3{margin:0;font-size:17px}
    .modal-head p{margin:5px 0 0;color:var(--muted);font-size:13px}
    .modal-foot{border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:8px}
    .confirm-input{
      width:100%;
      height:42px;border-radius:13px;border:1px solid rgba(255,101,119,.32);
      background:rgba(255,255,255,.04);color:#fff;padding:0 12px;outline:none;
      margin-top:10px;
    }

    .bottom-sheet{
      display:none;
      position:fixed;left:0;right:0;bottom:0;
      background:linear-gradient(180deg, #101d31, #07111f);
      border-top:1px solid var(--line);
      border-radius:22px 22px 0 0;
      z-index:70;
      padding:14px;
      box-shadow:0 -20px 60px rgba(0,0,0,.35);
    }

    .hidden{display:none!important}

    @media (max-width:1220px){
      .workspace{grid-template-columns:240px minmax(380px,1fr)}
      .preview{grid-column:1/-1;min-height:520px}
    }
    @media (max-width:880px){
      body{overflow:auto}
      .app{height:auto;min-height:100vh;grid-template-columns:1fr}
      .sidebar{display:none}
      .main{height:auto;min-height:100vh;grid-template-rows:auto 1fr}
      .topbar{position:sticky;top:0;z-index:30;padding:10px;gap:8px}
      .mobile-menu{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:#fff}
      .top-actions .pill:not(.timer-pill),.top-actions .btn:not(.primary),.avatar{display:none}
      .global-search{height:40px;min-width:0}
      .content{padding:12px;overflow:visible}
      .header{display:block}
      .header-actions{justify-content:flex-start;margin-top:12px}
      .workspace{display:block;min-height:0}
      .panel{margin-bottom:12px}
      .tree-panel{display:none}
      .files-wrap{overflow:auto}
      table{min-width:700px}
      .preview{min-height:0}
      .meta-grid,.form-grid{grid-template-columns:1fr}
      .drawer{width:100%}
      .bottom-sheet.show{display:block}
    }
    @media (max-width:430px){
      h1{font-size:21px}
      .header-actions .btn{flex:1}
      .filterbar{display:grid;grid-template-columns:1fr 1fr}
      .filterbar .mini-input,.filterbar .select{max-width:none;width:100%}
      .filterbar .mini-input{grid-column:1/-1}
      .panel-head{align-items:flex-start}
      .badges{gap:6px}
      .badge{font-size:11px}
      .preview-page{height:148px}
    }
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" aria-label="Navegação principal">
      <div class="brand">
        <div class="mark">L</div>
        <div>
          <strong>LegalOS</strong>
          <span>Central operacional jurídica</span>
        </div>
      </div>

      <div class="nav-section">Central</div>
      <div class="nav-item"><span class="ico">◎</span><span>Minha área</span></div>
      <div class="nav-item"><span class="ico">◷</span><span>Agenda do dia</span><small>8</small></div>
      <div class="nav-item"><span class="ico">!</span><span>Avisos</span><small>3</small></div>
      <div class="nav-item"><span class="ico">↯</span><span>Automações pendentes</span><small>12</small></div>

      <div class="nav-section">Operação</div>
      <div class="nav-item"><span class="ico">P</span><span>Pessoas</span></div>
      <div class="nav-item"><span class="ico">J</span><span>Processos</span></div>
      <div class="nav-item"><span class="ico">D</span><span>Documentos</span></div>
      <div class="nav-item"><span class="ico">C</span><span>Contratos</span></div>
      <div class="nav-item"><span class="ico">$</span><span>Financeiro</span></div>
      <div class="nav-item"><span class="ico">R</span><span>Relatórios</span></div>

      <div class="nav-section">Administração</div>
      <div class="nav-item"><span class="ico">U</span><span>Usuários</span></div>
      <div class="nav-item"><span class="ico">2F</span><span>Segurança e 2FA</span></div>
      <div class="nav-item"><span class="ico">I</span><span>Integrações</span></div>
      <div class="nav-item active"><span class="ico">☁</span><span>Cloud documents</span><small>152</small></div>
      <div class="nav-item"><span class="ico">A</span><span>Auditoria</span></div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="mobile-menu" type="button" onclick="openSheet()">☰</button>
        <div class="global-search">
          <span>⌕</span>
          <input id="globalSearch" type="search" placeholder="Buscar pessoas, documentos, contratos, logs ou configurações..." onkeydown="if(event.key==='Enter') applySearch()" />
          <span style="font-size:11px;color:#6d7d93">⌘K</span>
        </div>
        <div class="top-actions">
          <button class="btn primary" type="button" onclick="openUploadDrawer()">+ Novo</button>
          <button class="pill timer-pill" type="button" onclick="toggleTimer()"><span class="dot blue"></span><strong id="timerText">00:00</strong></button>
          <button class="pill" type="button" onclick="showState('info','Fila de automações: OCR de 14 documentos e retenção de 2 pastas aguardam janela segura.')">⚙ 14</button>
          <button class="pill" type="button" onclick="showState('warning','Integrações: Drive corporativo conectado; SharePoint pendente de consentimento administrativo.')"><span class="dot yellow"></span>Integrações</button>
          <button class="pill" type="button" onclick="openAIDrawer()">IA contextual</button>
          <div class="avatar">JL</div>
        </div>
      </header>

      <section class="content">
        <div class="header">
          <div>
            <div class="breadcrumb">LegalOS / Administração / Cloud documents</div>
            <h1>Cloud documents</h1>
            <div class="subtitle">
              Governança administrativa de documentos em nuvem: origem, hash, vínculo jurídico, versões, permissões, sincronização, OCR, retenção, custos, logs e ações críticas com aprovação rastreável.
            </div>
            <div class="badges">
              <span class="badge"><span class="dot green"></span>Drive corporativo sincronizado</span>
              <span class="badge"><span class="dot yellow"></span>SharePoint pendente</span>
              <span class="badge"><span class="dot purple"></span>IA documental auditável</span>
              <span class="badge"><span class="dot blue"></span>Retenção: política v3</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="btn blue" type="button" onclick="openUploadDrawer()">Upload/importação</button>
            <button class="btn" type="button" onclick="openDryRunDrawer()">Teste dry-run</button>
            <button class="btn" type="button" onclick="exportAudit()">Exportar auditoria</button>
            <button class="btn ghost" type="button" onclick="refreshData()">Atualizar</button>
          </div>
        </div>

        <div class="workspace">
          <section class="panel tree-panel">
            <div class="panel-head">
              <div>
                <h2>Árvore de navegação</h2>
                <small>Escopo, vínculo e retenção</small>
              </div>
              <button class="icon-btn" type="button" onclick="openConfigDrawer()">⚙</button>
            </div>
            <div class="panel-body">
              <div class="tree-tools">
                <input class="mini-input" type="search" placeholder="Filtrar pastas..." oninput="filterTree(this.value)" />
                <button class="icon-btn" type="button" onclick="showEmpty()">∅</button>
              </div>

              <div id="treeList">
                <div class="tree-node selected" onclick="selectFolder(this,'Governança societária')"><span class="folder">▣</span><span>Governança societária</span><em>42</em></div>
                <div class="tree-node" onclick="selectFolder(this,'Contratos empresariais')"><span class="folder">▣</span><span>Contratos empresariais</span><em>31</em></div>
                <div class="tree-node" onclick="selectFolder(this,'Contencioso estratégico')"><span class="folder">▣</span><span>Contencioso estratégico</span><em>18</em></div>
                <div class="tree-node" onclick="selectFolder(this,'Diligência M&A')"><span class="folder">▣</span><span>Diligência M&A</span><em>27</em></div>
                <div class="tree-node" onclick="selectFolder(this,'LGPD e segurança')"><span class="folder">▣</span><span>LGPD e segurança</span><em>16</em></div>
                <div class="tree-node" onclick="selectFolder(this,'Arquivos sob retenção')"><span class="folder">▣</span><span>Arquivos sob retenção</span><em>9</em></div>
              </div>

              <div class="integration-card">
                <strong><span class="dot yellow"></span> Integração pendente</strong>
                <p>SharePoint Demo precisa de consentimento admin. O segredo está mascarado e nenhum documento será indexado antes do teste de conexão.</p>
                <button class="btn" type="button" onclick="openIntegrationDrawer()">Resolver integração</button>
              </div>

              <div class="integration-card" style="border-color:rgba(60,141,246,.24);background:rgba(60,141,246,.08)">
                <strong><span class="dot blue"></span> Custo e limite</strong>
                <p>Uso atual: 72% de 2 TB. Projeção: +118 GB/mês com OCR completo e histórico de versões por 180 dias.</p>
                <button class="btn ghost" type="button" onclick="showState('info','Simulação de custo: OCR total adiciona R$ 284,00/mês no ambiente demonstrativo.')">Simular custo</button>
              </div>
            </div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <div>
                <h2 id="folderTitle">Governança societária</h2>
                <small id="folderSub">42 itens · 7 com restrição · 3 aguardando OCR</small>
              </div>
              <button class="btn" type="button" onclick="saveView()">Salvar visualização</button>
            </div>

            <div class="filterbar">
              <input id="fileSearch" class="mini-input" type="search" placeholder="Buscar por nome, hash, origem ou vínculo..." oninput="filterFiles()" />
              <select id="typeFilter" class="select" onchange="filterFiles()">
                <option value="todos">Todos os tipos</option>
                <option value="PDF">PDF</option>
                <option value="DOCX">DOCX</option>
                <option value="XLSX">XLSX</option>
              </select>
              <select id="permissionFilter" class="select" onchange="filterFiles()">
                <option value="todos">Todas permissões</option>
                <option value="Restrito">Restrito</option>
                <option value="Sócios">Sócios</option>
                <option value="Equipe">Equipe</option>
              </select>
              <button class="btn" type="button" onclick="openFilterDrawer()">Filtrar</button>
              <button class="btn" type="button" onclick="bulkAction()">Ação em lote</button>
            </div>

            <div id="stateStrip" class="state-strip">
              <span id="stateMessage">Estado operacional</span>
              <button class="icon-btn" type="button" onclick="hideState()">×</button>
            </div>

            <div id="loadingState" class="loading-state">
              <div class="state-illustration">☁</div>
              <h3>Carregando índice documental</h3>
              <p>Sincronizando metadados, hash, origem e permissões antes de exibir a lista.</p>
              <div class="skeleton-line" style="width:86%"></div>
              <div class="skeleton-line" style="width:74%"></div>
              <div class="skeleton-line" style="width:64%"></div>
            </div>

            <div id="emptyState" class="empty-state">
              <div class="state-illustration">＋</div>
              <h3>Nenhum documento nesta pasta</h3>
              <p>Crie uma pasta, importe arquivos ou conecte um repositório com escopo autorizado.</p>
              <button class="btn blue" type="button" onclick="openUploadDrawer()">Importar documentos</button>
            </div>

            <div id="noResultState" class="no-result-state">
              <div class="state-illustration">⌕</div>
              <h3>Filtro sem resultado</h3>
              <p>Nenhum item combina com os critérios atuais. Ajuste tipo, permissão ou termo de busca.</p>
              <button class="btn" type="button" onclick="clearFilters()">Limpar filtros</button>
            </div>

            <div id="noPermissionState" class="no-permission-state">
              <div class="state-illustration">⛔</div>
              <h3>Sem permissão para visualizar o conteúdo</h3>
              <p>Os metadados aparecem por auditoria, mas o preview exige perfil de Sócio gestor ou DPO.</p>
              <button class="btn" type="button" onclick="requestAccess()">Solicitar aprovação</button>
            </div>

            <div id="filesWrap" class="files-wrap">
              <table aria-label="Lista de documentos em nuvem">
                <thead>
                  <tr>
                    <th><input type="checkbox" onchange="toggleAll(this)" /></th>
                    <th>Documento</th>
                    <th>Tipo</th>
                    <th>Vínculo</th>
                    <th>Versão</th>
                    <th>Permissão</th>
                    <th>Sincronização</th>
                    <th>Hash / origem</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody id="fileRows">
                  <tr class="active-row" data-type="PDF" data-permission="Restrito" onclick="selectFile(event,this,'Ata de deliberação societária - Demo.pdf','PDF','Atlas Equipamentos Ltda.','v4','Restrito','Sincronizado','sha256: 9f3a...c21b','Drive corporativo / origem validada')">
                    <td><input type="checkbox" class="row-check" /></td>
                    <td><div class="file-name"><span class="file-ico">PDF</span><div><strong>Ata de deliberação societária - Demo.pdf</strong><span>Autor: Maria Demo Oliveira · OCR concluído</span></div></div></td>
                    <td>PDF</td>
                    <td>Atlas Equipamentos Ltda.</td>
                    <td>v4</td>
                    <td><span class="status warn"><span class="dot yellow"></span>Restrito</span></td>
                    <td><span class="status ok">Sincronizado</span></td>
                    <td><span style="font-family:var(--mono);font-size:11px">9f3a...c21b</span></td>
                    <td><div class="row-actions"><button class="icon-btn" type="button" onclick="event.stopPropagation();openPermissionModal()">🔐</button><button class="icon-btn" type="button" onclick="event.stopPropagation();openVersionDrawer()">↺</button></div></td>
                  </tr>

                  <tr data-type="DOCX" data-permission="Sócios" onclick="selectFile(event,this,'Contrato Demo - Prestação estratégica.docx','DOCX','Contrato Demo','v7','Sócios','Aguardando aprovação','sha256: a18d...79be','SharePoint Demo / integração pendente')">
                    <td><input type="checkbox" class="row-check" /></td>
                    <td><div class="file-name"><span class="file-ico">DOC</span><div><strong>Contrato Demo - Prestação estratégica.docx</strong><span>Autor: João Exemplo Santos · classificação pendente</span></div></div></td>
                    <td>DOCX</td>
                    <td>Contrato Demo</td>
                    <td>v7</td>
                    <td><span class="status blue">Sócios</span></td>
                    <td><span class="status purp">Aguardando aprovação</span></td>
                    <td><span style="font-family:var(--mono);font-size:11px">a18d...79be</span></td>
                    <td><div class="row-actions"><button class="icon-btn" type="button" onclick="event.stopPropagation();openPermissionModal()">🔐</button><button class="icon-btn" type="button" onclick="event.stopPropagation();openVersionDrawer()">↺</button></div></td>
                  </tr>

                  <tr data-type="XLSX" data-permission="Equipe" onclick="selectFile(event,this,'Matriz de custos cloud - Junho 2026.xlsx','XLSX','Administração interna','v2','Equipe','Erro recuperável','sha256: cc91...0a52','Drive corporativo / retry disponível')">
                    <td><input type="checkbox" class="row-check" /></td>
                    <td><div class="file-name"><span class="file-ico">XLS</span><div><strong>Matriz de custos cloud - Junho 2026.xlsx</strong><span>Autor: Sistema Demo · indexação parcial</span></div></div></td>
                    <td>XLSX</td>
                    <td>Administração interna</td>
                    <td>v2</td>
                    <td><span class="status ok">Equipe</span></td>
                    <td><span class="status err">Erro recuperável</span></td>
                    <td><span style="font-family:var(--mono);font-size:11px">cc91...0a52</span></td>
                    <td><div class="row-actions"><button class="icon-btn" type="button" onclick="event.stopPropagation();retrySync()">⟳</button><button class="icon-btn" type="button" onclick="event.stopPropagation();openLogDrawer()">≡</button></div></td>
                  </tr>

                  <tr data-type="PDF" data-permission="Restrito" onclick="selectFile(event,this,'Publicacao ficticia de 19-06-2026.pdf','PDF','Processo Demo 0000000-00.2026.8.26.0000','v1','Restrito','Pendente OCR','sha256: 44da...1ee7','Upload manual / validação pendente')">
                    <td><input type="checkbox" class="row-check" /></td>
                    <td><div class="file-name"><span class="file-ico">PDF</span><div><strong>Publicacao ficticia de 19-06-2026.pdf</strong><span>Autor: robô de publicações · OCR pendente</span></div></div></td>
                    <td>PDF</td>
                    <td>Processo Demo</td>
                    <td>v1</td>
                    <td><span class="status warn">Restrito</span></td>
                    <td><span class="status warn">Pendente OCR</span></td>
                    <td><span style="font-family:var(--mono);font-size:11px">44da...1ee7</span></td>
                    <td><div class="row-actions"><button class="icon-btn" type="button" onclick="event.stopPropagation();runOCR()">OCR</button><button class="icon-btn" type="button" onclick="event.stopPropagation();openLogDrawer()">≡</button></div></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <aside class="panel preview">
            <div class="panel-head">
              <div class="preview-title">
                <div class="doc-tile" id="previewIcon">PDF</div>
                <div>
                  <strong id="previewName">Ata de deliberação societária - Demo.pdf</strong>
                  <span id="previewOrigin">Drive corporativo / origem validada</span>
                </div>
              </div>
              <button class="icon-btn" type="button" onclick="openAIDrawer()">✦</button>
            </div>

            <div class="tabs" role="tablist">
              <button class="tab active" type="button" onclick="switchTab('previewTab',this)">Preview</button>
              <button class="tab" type="button" onclick="switchTab('metaTab',this)">Metadados</button>
              <button class="tab" type="button" onclick="switchTab('versionsTab',this)">Versões</button>
              <button class="tab" type="button" onclick="switchTab('permissionsTab',this)">Permissões</button>
              <button class="tab" type="button" onclick="switchTab('auditTab',this)">Auditoria</button>
            </div>

            <div id="previewTab" class="tab-content active">
              <div class="preview-box">
                <div class="preview-page">
                  <strong>Documento demonstrativo</strong>
                  <div class="line mid"></div>
                  <div class="line"></div>
                  <div class="line short"></div>
                  <div class="line"></div>
                  <div class="line mid"></div>
                  <div style="margin-top:18px;font-size:12px;color:#5a6778">Preview protegido por permissão e hash de origem.</div>
                </div>
              </div>
              <div class="ai-box" style="margin-top:12px">
                <strong>IA documental auditável</strong>
                Resumo sugerido: documento societário vinculado a Atlas Equipamentos Ltda., com retenção administrativa ativa e acesso restrito. A sugestão não altera classificação sem confirmação humana.
                <div class="ai-actions">
                  <button class="btn" type="button" onclick="openAIDrawer()">Ver análise</button>
                  <button class="btn danger" type="button" onclick="openConfirmModal('Aplicar classificação sugerida','Digite CLASSIFICAR para confirmar a alteração auditável de classificação documental.')">Aplicar classificação</button>
                </div>
              </div>
            </div>

            <div id="metaTab" class="tab-content">
              <div class="meta-grid">
                <div class="meta"><span>Nome</span><strong id="mName">Ata de deliberação societária - Demo.pdf</strong></div>
                <div class="meta"><span>Tipo</span><strong id="mType">PDF</strong></div>
                <div class="meta"><span>Vínculo</span><strong id="mLink">Atlas Equipamentos Ltda.</strong></div>
                <div class="meta"><span>Versão</span><strong id="mVersion">v4</strong></div>
                <div class="meta"><span>Permissão</span><strong id="mPermission">Restrito</strong></div>
                <div class="meta"><span>Sincronização</span><strong id="mSync">Sincronizado</strong></div>
                <div class="meta full"><span>Hash</span><strong id="mHash">sha256: 9f3a...c21b</strong></div>
                <div class="meta full"><span>Origem</span><strong id="mOrigin">Drive corporativo / origem validada</strong></div>
                <div class="meta"><span>Segredo/certificado</span><strong>gdoc_sec_••••_93AF</strong></div>
                <div class="meta"><span>Retenção</span><strong>7 anos · política v3</strong></div>
              </div>
            </div>

            <div id="versionsTab" class="tab-content">
              <div class="version-item"><div><strong>v4 atual</strong><small>Maria Demo Oliveira · 22/06/2026 14:18</small></div><span class="status ok">Ativa</span></div>
              <div class="version-item"><div><strong>v3</strong><small>Importação cloud · 21/06/2026 18:04</small></div><button class="btn ghost" type="button" onclick="openConfirmModal('Restaurar versão','Digite RESTAURAR para confirmar restauração da versão selecionada.')">Restaurar</button></div>
              <div class="version-item"><div><strong>v2</strong><small>OCR reprocessado · 20/06/2026 09:41</small></div><span class="status blue">Arquivada</span></div>
              <div class="version-item"><div><strong>v1</strong><small>Upload manual · 19/06/2026 17:30</small></div><span class="status warn">Retida</span></div>
            </div>

            <div id="permissionsTab" class="tab-content">
              <div class="perm-item"><div><strong>Sócio gestor</strong><small>Ler, baixar, classificar, restaurar</small></div><span class="status ok">Permitido</span></div>
              <div class="perm-item"><div><strong>DPO/compliance</strong><small>Ler metadados, auditar, exportar logs</small></div><span class="status blue">Limitado</span></div>
              <div class="perm-item"><div><strong>Equipe operacional</strong><small>Sem preview; metadados mínimos</small></div><span class="status err">Bloqueado</span></div>
              <button class="btn blue" type="button" onclick="openPermissionModal()">Editar matriz de permissão</button>
            </div>

            <div id="auditTab" class="tab-content">
              <div class="audit-list">
                <div class="audit-item"><strong>22/06/2026 14:18 · Maria Demo Oliveira</strong>Atualizou versão v4. Fonte: Drive corporativo. Hash validado.</div>
                <div class="audit-item"><strong>22/06/2026 13:51 · IA documental</strong>Sugeriu classificação “Societário / deliberação”. Aguardando confirmação humana.</div>
                <div class="audit-item"><strong>21/06/2026 18:04 · Sistema Demo</strong>Sincronização concluída com segredo gdoc_sec_••••_93AF.</div>
                <div class="audit-item"><strong>20/06/2026 09:41 · DPO Demo</strong>Alterou escopo de retenção para política v3.</div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  </div>

  <div id="drawerBackdrop" class="drawer-backdrop" onclick="closeDrawers()"></div>

  <aside id="uploadDrawer" class="drawer" aria-label="Upload e importação">
    <div class="drawer-head">
      <div>
        <h3>Upload/importação cloud</h3>
        <p>Importe arquivos, preserve origem, classifique vínculo e rode dry-run antes de indexar.</p>
      </div>
      <button class="icon-btn" type="button" onclick="closeDrawers()">×</button>
    </div>
    <div class="drawer-body">
      <div class="form-grid">
        <div class="full">
          <label>Fonte</label>
          <select class="field">
            <option>Drive corporativo Demo</option>
            <option>SharePoint Demo pendente</option>
            <option>Upload manual controlado</option>
          </select>
        </div>
        <div>
          <label>Vínculo jurídico</label>
          <select class="field">
            <option>Atlas Equipamentos Ltda.</option>
            <option>Grupo Horizonte S.A.</option>
            <option>Contrato Demo</option>
            <option>Processo Demo 0000000-00.2026.8.26.0000</option>
          </select>
        </div>
        <div>
          <label>Classificação</label>
          <select class="field">
            <option>Societário / Governança</option>
            <option>Contratos / Empresarial</option>
            <option>LGPD / Segurança</option>
            <option>Financeiro / Custo cloud</option>
          </select>
        </div>
        <div>
          <label>Permissão inicial</label>
          <select class="field">
            <option>Restrito</option>
            <option>Sócios</option>
            <option>Equipe</option>
            <option>DPO/compliance</option>
          </select>
        </div>
        <div>
          <label>Retenção</label>
          <select class="field">
            <option>Política v3 · 7 anos</option>
            <option>180 dias</option>
            <option>Indeterminado com revisão semestral</option>
          </select>
        </div>
        <div class="full">
          <label>Observação de auditoria</label>
          <textarea class="field" placeholder="Ex.: importação autorizada para diligência societária demonstrativa."></textarea>
        </div>
      </div>
      <div class="dryrun-box show">
        <strong>Pré-checagem de importação</strong><br>
        12 arquivos detectados · 2 duplicados por hash · 1 arquivo sem permissão de leitura · custo estimado de OCR: R$ 18,40 no ambiente demonstrativo.
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" type="button" onclick="runImportDryRun()">Rodar dry-run</button>
      <button class="btn blue" type="button" onclick="openConfirmModal('Confirmar importação','Digite IMPORTAR para confirmar indexação, OCR e trilha de auditoria dos documentos selecionados.')">Importar com auditoria</button>
    </div>
  </aside>

  <aside id="configDrawer" class="drawer" aria-label="Configurações">
    <div class="drawer-head">
      <div>
        <h3>Matriz/configuração cloud</h3>
        <p>Regras de escopo, OCR, retenção, segredo mascarado, limite de custo e logs.</p>
      </div>
      <button class="icon-btn" type="button" onclick="closeDrawers()">×</button>
    </div>
    <div class="drawer-body">
      <div class="form-grid">
        <div>
          <label>Responsável técnico</label>
          <input class="field" value="Responsável Demo" />
        </div>
        <div>
          <label>DPO/compliance</label>
          <input class="field" value="dpo.demo@legalos.test" />
        </div>
        <div>
          <label>Limite mensal OCR</label>
          <input class="field" value="R$ 1.200,00" />
        </div>
        <div>
          <label>Janela de sincronização</label>
          <input class="field" value="22:00 - 05:00" />
        </div>
        <div class="full">
          <label>Segredo de integração</label>
          <input class="field" value="gdoc_sec_••••••••_93AF" readonly />
        </div>
      </div>
      <div class="critical-box">
        Alterações em segredo, retenção e permissão administrativa exigem confirmação humana e ficam registradas na auditoria. Nada de “salvar e fingir que ninguém viu”; o log tem memória de elefante.
      </div>
      <div class="log-console">
        [14:02:11] config.read scope=cloud_documents user=admin.demo@legalos.test<br>
        [14:03:22] retention.policy=v3 status=active<br>
        [14:04:10] secret.masked=true certificate=valid_until_2026-12-31<br>
        [14:05:37] cost.guardrail=enabled limit=1200.00
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" type="button" onclick="testConfig()">Testar configuração</button>
      <button class="btn danger" type="button" onclick="openConfirmModal('Salvar configuração sensível','Digite SALVAR para confirmar alteração de configuração administrativa.')">Salvar configuração</button>
    </div>
  </aside>

  <aside id="integrationDrawer" class="drawer" aria-label="Integração pendente">
    <div class="drawer-head">
      <div>
        <h3>Resolver integração pendente</h3>
        <p>SharePoint Demo precisa de consentimento, teste e aprovação antes de indexar documentos.</p>
      </div>
      <button class="icon-btn" type="button" onclick="closeDrawers()">×</button>
    </div>
    <div class="drawer-body">
      <div class="meta-grid">
        <div class="meta"><span>Status</span><strong>Aguardando consentimento</strong></div>
        <div class="meta"><span>Escopo</span><strong>Leitura, metadados, versão</strong></div>
        <div class="meta"><span>Risco</span><strong>Médio · acesso externo</strong></div>
        <div class="meta"><span>Último teste</span><strong>22/06/2026 13:08 · falhou</strong></div>
        <div class="meta full"><span>Certificado/segredo</span><strong>sp_sec_••••••••_42DA · certificado demonstrativo válido</strong></div>
      </div>
      <div class="critical-box">
        Aviso de segurança: conectar portal externo permite varredura de metadados autorizados. A etapa final exige aprovação de Sócio gestor.
      </div>
      <div id="integrationResult" class="dryrun-box">
        Teste simulado: autenticação OK, permissão de leitura parcial, 8 pastas fora do escopo, 3 conflitos de nomenclatura, nenhum arquivo importado.
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" type="button" onclick="testIntegration()">Testar integração</button>
      <button class="btn blue" type="button" onclick="openConfirmModal('Aprovar integração externa','Digite APROVAR para liberar a integração demonstrativa com escopo limitado.')">Aprovar etapa</button>
    </div>
  </aside>

  <aside id="dryRunDrawer" class="drawer" aria-label="Dry-run">
    <div class="drawer-head">
      <div>
        <h3>Teste dry-run</h3>
        <p>Simule OCR, classificação, retenção, custo e impacto de permissão sem alterar documentos.</p>
      </div>
      <button class="icon-btn" type="button" onclick="closeDrawers()">×</button>
    </div>
    <div class="drawer-body">
      <div class="form-grid">
        <div>
          <label>Escopo</label>
          <select class="field"><option>Pasta atual</option><option>Selecionados</option><option>Integração pendente</option></select>
        </div>
        <div>
          <label>Modo</label>
          <select class="field"><option>OCR + classificação + custo</option><option>Apenas permissões</option><option>Apenas retenção</option></select>
        </div>
      </div>
      <div id="dryRunResult" class="dryrun-box show">
        Resultado inicial: 42 documentos avaliados, 3 OCR pendentes, 7 restritos, 2 duplicados por hash. Nenhuma alteração foi aplicada.
      </div>
      <div class="log-console">
        [dry-run] source=Governança societária<br>
        [dry-run] hash.compare=enabled<br>
        [dry-run] permission.diff=7 restricted<br>
        [dry-run] estimated.cost=R$ 42,70
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" type="button" onclick="runFullDryRun()">Simular novamente</button>
      <button class="btn blue" type="button" onclick="showState('purple','Dry-run aprovado para revisão humana. Status: aguardando aprovação; fonte: pasta Governança societária; auditoria: registrada.')">Enviar para aprovação</button>
    </div>
  </aside>

  <aside id="aiDrawer" class="drawer" aria-label="IA documental">
    <div class="drawer-head">
      <div>
        <h3>IA documental auditável</h3>
        <p>Análise contextual sem alteração automática: resumo, risco, vínculo, lacunas e sugestão de classificação.</p>
      </div>
      <button class="icon-btn" type="button" onclick="closeDrawers()">×</button>
    </div>
    <div class="drawer-body">
      <div class="ai-box">
        <strong>Análise do documento selecionado</strong>
        O arquivo parece vinculado a governança societária demonstrativa. A IA identificou menção a deliberação, versão assinável e necessidade de retenção por política v3. Confiança: 86%.
      </div>
      <div class="meta-grid" style="margin-top:12px">
        <div class="meta"><span>Fonte analisada</span><strong id="aiSource">Drive corporativo / origem validada</strong></div>
        <div class="meta"><span>Status</span><strong>Aguardando confirmação</strong></div>
        <div class="meta"><span>Risco</span><strong>Médio: permissão restrita</strong></div>
        <div class="meta"><span>Auditoria</span><strong>ia_doc_20260622_1418</strong></div>
      </div>
      <div class="log-console">
        [ia] extraction=metadata_only<br>
        [ia] prompt_policy=auditável<br>
        [ia] action=classification_suggestion<br>
        [ia] human_confirmation=required
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" type="button" onclick="showState('info','Relatório de IA anexado ao painel de auditoria sem alterar o documento.')">Anexar relatório</button>
      <button class="btn danger" type="button" onclick="openConfirmModal('Aplicar recomendação da IA','Digite IA para confirmar aplicação da recomendação com trilha auditável.')">Aplicar recomendação</button>
    </div>
  </aside>

  <aside id="logDrawer" class="drawer" aria-label="Logs">
    <div class="drawer-head">
      <div>
        <h3>Logs técnicos e auditoria</h3>
        <p>Eventos de sincronização, OCR, permissão, hash e integração.</p>
      </div>
      <button class="icon-btn" type="button" onclick="closeDrawers()">×</button>
    </div>
    <div class="drawer-body">
      <div class="log-console" style="max-height:none">
        [22/06/2026 14:18:09] doc.version.update file=ata_demo.pdf version=v4 actor=maria.demo@legalos.test<br>
        [22/06/2026 14:18:10] hash.validate sha256=9f3a...c21b status=ok source=drive_demo<br>
        [22/06/2026 14:18:12] permission.check profile=socio_gestor result=allowed<br>
        [22/06/2026 14:18:19] ocr.index status=completed pages=8 confidence=0.94<br>
        [22/06/2026 14:18:25] ai.suggestion classification=societario/governanca human_required=true<br>
        [22/06/2026 14:19:02] export.audit requested actor=admin.demo@legalos.test status=queued
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" type="button" onclick="exportAudit()">Exportar logs</button>
      <button class="btn ghost" type="button" onclick="closeDrawers()">Fechar</button>
    </div>
  </aside>

  <aside id="versionDrawer" class="drawer" aria-label="Versões">
    <div class="drawer-head">
      <div>
        <h3>Histórico de versões</h3>
        <p>Compare, restaure ou retenha versões com confirmação humana.</p>
      </div>
      <button class="icon-btn" type="button" onclick="closeDrawers()">×</button>
    </div>
    <div class="drawer-body">
      <div class="version-item"><div><strong>v4 atual</strong><small>Hash 9f3a...c21b · OCR concluído</small></div><span class="status ok">Ativa</span></div>
      <div class="version-item"><div><strong>v3</strong><small>Hash 7a30...41de · importação cloud</small></div><button class="btn" type="button" onclick="openConfirmModal('Restaurar v3','Digite RESTAURAR para substituir a versão atual pela v3.')">Restaurar</button></div>
      <div class="version-item"><div><strong>v2</strong><small>Hash 60bb...9aa1 · OCR parcial</small></div><button class="btn ghost" type="button" onclick="showState('info','Comparação visual aberta: v2 possui 3 trechos divergentes e 1 metadado ausente.')">Comparar</button></div>
    </div>
    <div class="drawer-foot">
      <button class="btn blue" type="button" onclick="showState('info','Pacote de versões preparado para auditoria com origem, hash e permissões.')">Preparar pacote</button>
    </div>
  </aside>

  <aside id="filterDrawer" class="drawer" aria-label="Filtros avançados">
    <div class="drawer-head">
      <div>
        <h3>Filtros avançados</h3>
        <p>Refine por origem, risco, OCR, custo, sigilo e data de sincronização.</p>
      </div>
      <button class="icon-btn" type="button" onclick="closeDrawers()">×</button>
    </div>
    <div class="drawer-body">
      <div class="form-grid">
        <div><label>Origem</label><select class="field"><option>Qualquer origem</option><option>Drive corporativo</option><option>SharePoint Demo</option><option>Upload manual</option></select></div>
        <div><label>Risco</label><select class="field"><option>Todos</option><option>Baixo</option><option>Médio</option><option>Alto</option></select></div>
        <div><label>OCR</label><select class="field"><option>Todos</option><option>Concluído</option><option>Pendente</option><option>Erro</option></select></div>
        <div><label>Sigilo</label><select class="field"><option>Todos</option><option>Restrito</option><option>Confidencial</option><option>Interno</option></select></div>
        <div class="full"><label>Contém no hash/origem</label><input class="field" placeholder="Ex.: sha256, Drive corporativo, upload manual" /></div>
      </div>
    </div>
    <div class="drawer-foot">
      <button class="btn" type="button" onclick="clearFilters()">Limpar</button>
      <button class="btn blue" type="button" onclick="applyAdvancedFilters()">Aplicar filtros</button>
    </div>
  </aside>

  <div id="modalBackdrop" class="modal-backdrop" onclick="closeModal()"></div>
  <div id="confirmModal" class="modal" role="dialog" aria-modal="true">
    <div class="modal-head">
      <h3 id="confirmTitle">Confirmar ação</h3>
      <p id="confirmText">Digite CONFIRMAR para prosseguir.</p>
    </div>
    <div class="modal-body">
      <div class="critical-box" style="margin-top:0">
        Ação sensível administrativa. Serão registrados usuário, fonte, vínculo, status, permissão, hash e horário em trilha de auditoria.
      </div>
      <input id="confirmInput" class="confirm-input" placeholder="Digite a palavra de confirmação..." />
    </div>
    <div class="modal-foot">
      <button class="btn ghost" type="button" onclick="closeModal()">Cancelar</button>
      <button class="btn danger" type="button" onclick="confirmCriticalAction()">Confirmar e auditar</button>
    </div>
  </div>

  <div id="permissionModal" class="modal" role="dialog" aria-modal="true">
    <div class="modal-head">
      <h3>Matriz de permissão</h3>
      <p>Edite acesso por perfil, escopo e justificativa auditável.</p>
    </div>
    <div class="modal-body">
      <div class="perm-item"><div><strong>Sócio gestor</strong><small>Controle completo</small></div><input type="checkbox" checked /></div>
      <div class="perm-item"><div><strong>DPO/compliance</strong><small>Auditoria e metadados</small></div><input type="checkbox" checked /></div>
      <div class="perm-item"><div><strong>Equipe operacional</strong><small>Preview bloqueado</small></div><input type="checkbox" /></div>
      <label>Justificativa</label>
      <textarea class="field" placeholder="Ex.: liberação temporária para revisão de contrato demonstrativo."></textarea>
    </div>
    <div class="modal-foot">
      <button class="btn ghost" type="button" onclick="closePermissionModal()">Cancelar</button>
      <button class="btn danger" type="button" onclick="openConfirmModal('Salvar permissão','Digite PERMISSAO para confirmar alteração da matriz de acesso.')">Salvar permissão</button>
    </div>
  </div>

  <div id="bottomSheet" class="bottom-sheet">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <strong>Menu LegalOS</strong>
      <button class="icon-btn" type="button" onclick="closeSheet()">×</button>
    </div>
    <div class="nav-item active"><span class="ico">☁</span><span>Cloud documents</span></div>
    <div class="nav-item"><span class="ico">U</span><span>Usuários</span></div>
    <div class="nav-item"><span class="ico">I</span><span>Integrações</span></div>
    <div class="nav-item"><span class="ico">A</span><span>Auditoria</span></div>
  </div>

  <script>
    const drawers = ['uploadDrawer','configDrawer','integrationDrawer','dryRunDrawer','aiDrawer','logDrawer','versionDrawer','filterDrawer'];
    let timerSeconds = 0;
    let timerInterval = null;
    let confirmExpected = 'CONFIRMAR';

    function $(id){ return document.getElementById(id); }

    function openDrawer(id){
      $('drawerBackdrop').classList.add('show');
      drawers.forEach(d => $(d).classList.remove('show'));
      $(id).classList.add('show');
    }
    function closeDrawers(){
      $('drawerBackdrop').classList.remove('show');
      drawers.forEach(d => $(d).classList.remove('show'));
    }
    function openUploadDrawer(){ openDrawer('uploadDrawer'); }
    function openConfigDrawer(){ openDrawer('configDrawer'); }
    function openIntegrationDrawer(){ openDrawer('integrationDrawer'); }
    function openDryRunDrawer(){ openDrawer('dryRunDrawer'); }
    function openAIDrawer(){ openDrawer('aiDrawer'); }
    function openLogDrawer(){ openDrawer('logDrawer'); }
    function openVersionDrawer(){ openDrawer('versionDrawer'); }
    function openFilterDrawer(){ openDrawer('filterDrawer'); }

    function showState(type,message){
      const strip = $('stateStrip');
      strip.className = 'state-strip show ' + (type || '');
      $('stateMessage').textContent = message;
      $('loadingState').classList.remove('show');
      $('emptyState').classList.remove('show');
      $('noResultState').classList.remove('show');
      $('noPermissionState').classList.remove('show');
      $('filesWrap').classList.remove('hidden');
    }
    function hideState(){ $('stateStrip').classList.remove('show','warning','error','info','purple'); }

    function switchTab(id,btn){
      document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      $(id).classList.add('active');
      btn.classList.add('active');
    }

    function selectFile(event,row,name,type,link,version,permission,sync,hash,origin){
      if(event.target && event.target.tagName === 'INPUT') return;
      document.querySelectorAll('#fileRows tr').forEach(r => r.classList.remove('active-row'));
      row.classList.add('active-row');

      $('previewName').textContent = name;
      $('previewIcon').textContent = type === 'DOCX' ? 'DOC' : type === 'XLSX' ? 'XLS' : 'PDF';
      $('previewOrigin').textContent = origin;
      $('mName').textContent = name;
      $('mType').textContent = type;
      $('mLink').textContent = link;
      $('mVersion').textContent = version;
      $('mPermission').textContent = permission;
      $('mSync').textContent = sync;
      $('mHash').textContent = hash;
      $('mOrigin').textContent = origin;
      $('aiSource').textContent = origin;

      if(permission === 'Restrito' && name.includes('Publicacao')){
        showNoPermission();
      } else if(sync === 'Erro recuperável'){
        showState('error','Erro recuperável: a origem respondeu parcialmente. Use Atualizar ou abra os logs para retry com auditoria.');
      } else if(sync === 'Aguardando aprovação'){
        showState('purple','Documento aguardando aprovação: fonte SharePoint Demo, vínculo Contrato Demo, alteração bloqueada até consentimento administrativo.');
      } else {
        hideState();
        $('filesWrap').classList.remove('hidden');
        $('noPermissionState').classList.remove('show');
      }
    }

    function filterFiles(){
      const q = $('fileSearch').value.toLowerCase().trim();
      const type = $('typeFilter').value;
      const perm = $('permissionFilter').value;
      let visible = 0;

      document.querySelectorAll('#fileRows tr').forEach(row => {
        const text = row.innerText.toLowerCase();
        const okQ = !q || text.includes(q);
        const okType = type === 'todos' || row.dataset.type === type;
        const okPerm = perm === 'todos' || row.dataset.permission === perm;
        const show = okQ && okType && okPerm;
        row.style.display = show ? '' : 'none';
        if(show) visible++;
      });

      $('emptyState').classList.remove('show');
      $('loadingState').classList.remove('show');
      $('noPermissionState').classList.remove('show');
      $('filesWrap').classList.toggle('hidden', visible === 0);
      $('noResultState').classList.toggle('show', visible === 0);
      if(visible === 0) showState('info','Filtro sem resultado: nenhum documento combina com o recorte atual.');
    }

    function clearFilters(){
      $('fileSearch').value = '';
      $('typeFilter').value = 'todos';
      $('permissionFilter').value = 'todos';
      document.querySelectorAll('#fileRows tr').forEach(row => row.style.display = '');
      $('filesWrap').classList.remove('hidden');
      $('noResultState').classList.remove('show');
      showState('info','Filtros limpos. Visualização restaurada com fonte, vínculo, status e auditoria.');
      closeDrawers();
    }

    function selectFolder(el,name){
      document.querySelectorAll('.tree-node').forEach(n => n.classList.remove('selected'));
      el.classList.add('selected');
      $('folderTitle').textContent = name;
      $('folderSub').textContent = name === 'Arquivos sob retenção' ? '9 itens · 9 protegidos · revisão trimestral' : '42 itens · 7 com restrição · 3 aguardando OCR';
      $('filesWrap').classList.remove('hidden');
      $('emptyState').classList.remove('show');
      $('noResultState').classList.remove('show');
      showState('info','Pasta selecionada: ' + name + '. Metadados carregados com escopo administrativo e trilha de auditoria.');
    }

    function filterTree(value){
      const q = value.toLowerCase().trim();
      document.querySelectorAll('.tree-node').forEach(node => {
        node.style.display = node.innerText.toLowerCase().includes(q) ? '' : 'none';
      });
    }

    function refreshData(){
      hideState();
      $('filesWrap').classList.add('hidden');
      $('emptyState').classList.remove('show');
      $('noResultState').classList.remove('show');
      $('noPermissionState').classList.remove('show');
      $('loadingState').classList.add('show');
      setTimeout(() => {
        $('loadingState').classList.remove('show');
        $('filesWrap').classList.remove('hidden');
        showState('info','Atualização concluída: 4 documentos exibidos, 1 erro recuperável, 1 integração pendente e hash revalidado.');
      }, 850);
    }

    function showEmpty(){
      hideState();
      $('filesWrap').classList.add('hidden');
      $('loadingState').classList.remove('show');
      $('noResultState').classList.remove('show');
      $('noPermissionState').classList.remove('show');
      $('emptyState').classList.add('show');
    }

    function showNoPermission(){
      $('filesWrap').classList.add('hidden');
      $('loadingState').classList.remove('show');
      $('emptyState').classList.remove('show');
      $('noResultState').classList.remove('show');
      $('noPermissionState').classList.add('show');
      showState('warning','Sem permissão para preview: metadados preservados para auditoria; conteúdo depende de aprovação humana.');
    }

    function saveView(){
      showState('info','Visualização salva: filtros, colunas, pasta Governança societária e escopo administrativo registrados para este perfil.');
    }

    function exportAudit(){
      showState('purple','Exportação de auditoria preparada: documentos, origem, hash, permissões, ações e logs técnicos em pacote demonstrativo.');
      openLogDrawer();
    }

    function bulkAction(){
      const count = document.querySelectorAll('.row-check:checked').length;
      if(!count){
        showState('warning','Ação em lote bloqueada: selecione pelo menos um documento para classificar, exportar logs ou simular retenção.');
        return;
      }
      openConfirmModal('Ação em lote', 'Digite LOTE para confirmar ação auditável em ' + count + ' documento(s) selecionado(s).');
    }

    function toggleAll(master){
      document.querySelectorAll('.row-check').forEach(ch => ch.checked = master.checked);
      showState('info', master.checked ? 'Todos os itens visíveis foram selecionados para ação em lote auditável.' : 'Seleção em lote removida.');
    }

    function retrySync(){
      showState('info','Retry iniciado em modo seguro: fonte Drive corporativo, vínculo Administração interna, status em processamento e log aberto.');
      openLogDrawer();
    }

    function runOCR(){
      showState('purple','OCR enviado para aprovação: documento Publicação fictícia, origem upload manual, custo estimado R$ 4,20 e auditoria registrada.');
    }

    function requestAccess(){
      openConfirmModal('Solicitar acesso restrito','Digite ACESSO para registrar solicitação ao Sócio gestor com justificativa e trilha de auditoria.');
    }

    function runImportDryRun(){
      showState('info','Dry-run de importação executado: 12 arquivos, 2 duplicados, 1 bloqueado, custo estimado e nenhuma alteração aplicada.');
    }

    function testConfig(){
      showState('info','Teste de configuração concluído: segredo mascarado válido, janela segura ativa, limite de custo preservado e logs gerados.');
    }

    function testIntegration(){
      $('integrationResult').classList.add('show');
      showState('warning','Teste de integração concluído: autenticação OK, leitura parcial e 8 pastas fora do escopo. Aprovação ainda pendente.');
    }

    function runFullDryRun(){
      $('dryRunResult').innerHTML = '<strong>Novo dry-run executado</strong><br>42 documentos avaliados · 4 sugestões de classificação · 3 OCR pendentes · impacto de custo R$ 39,80 · 0 alterações aplicadas.';
      showState('purple','Dry-run reprocessado sem alteração real. Resultado disponível no drawer com fonte, vínculo, custo e auditoria.');
    }

    function applyAdvancedFilters(){
      closeDrawers();
      showState('info','Filtros avançados aplicados: origem, risco, OCR, sigilo e custo combinados na visualização atual.');
    }

    function applySearch(){
      const term = $('globalSearch').value.trim();
      if(term){
        $('fileSearch').value = term;
        filterFiles();
        showState('info','Busca global aplicada à lista de cloud documents: "' + term + '".');
      }
    }

    function openConfirmModal(title,text){
      closePermissionModal(false);
      $('confirmTitle').textContent = title;
      $('confirmText').textContent = text;
      const match = text.match(/Digite\s+([A-ZÇÃÕÉÍÓÚ_]+)/);
      confirmExpected = match ? match[1] : 'CONFIRMAR';
      $('confirmInput').value = '';
      $('modalBackdrop').classList.add('show');
      $('confirmModal').classList.add('show');
    }

    function closeModal(){
      $('modalBackdrop').classList.remove('show');
      $('confirmModal').classList.remove('show');
      $('permissionModal').classList.remove('show');
    }

    function confirmCriticalAction(){
      const typed = $('confirmInput').value.trim().toUpperCase();
      if(typed !== confirmExpected){
        $('confirmInput').style.borderColor = 'rgba(255,101,119,.8)';
        showState('error','Confirmação recusada: palavra esperada "' + confirmExpected + '". Nenhuma ação sensível foi executada.');
        return;
      }
      closeModal();
      closeDrawers();
      showState('purple','Ação crítica confirmada e auditada: fonte, vínculo, status, permissão, hash e usuário demonstrativo registrados.');
    }

    function openPermissionModal(){
      $('modalBackdrop').classList.add('show');
      $('permissionModal').classList.add('show');
    }
    function closePermissionModal(closeBackdrop = true){
      $('permissionModal').classList.remove('show');
      if(closeBackdrop) $('modalBackdrop').classList.remove('show');
    }

    function toggleTimer(){
      if(timerInterval){
        clearInterval(timerInterval);
        timerInterval = null;
        showState('info','Timer pausado. O apontamento ficou vinculado à administração de cloud documents.');
        return;
      }
      timerInterval = setInterval(() => {
        timerSeconds++;
        const m = String(Math.floor(timerSeconds / 60)).padStart(2,'0');
        const s = String(timerSeconds % 60).padStart(2,'0');
        $('timerText').textContent = m + ':' + s;
      }, 1000);
      showState('info','Timer iniciado para atividade administrativa: Cloud documents / auditoria e configuração.');
    }

    function openSheet(){ $('bottomSheet').classList.add('show'); }
    function closeSheet(){ $('bottomSheet').classList.remove('show'); }

    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape'){
        closeModal();
        closeDrawers();
        closeSheet();
      }
    });
  </script>
</body>
</html>
```
