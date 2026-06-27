NOMEDOARQUIVOBRUTO: pessoas-lista-de-pessoasv01.md NOMEDOHTMLLIMPO: pessoas-lista-de-pessoasv01.html

<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark">
<title>LegalOS — Lista de pessoas</title>
<style>
:root{
  --bg:#090f18;--side:#0b131f;--surface:#101a29;--surface-2:#142134;--surface-3:#18273b;
  --line:#26364b;--line-2:#344a65;--text:#edf3fb;--muted:#94a5bb;--dim:#66788f;
  --gold:#d5ad62;--gold-2:#f0cf88;--blue:#4a96ff;--blue-2:#8bc3ff;
  --green:#45c98f;--yellow:#e8b64c;--red:#f1717b;--purple:#a78bfa;
  --shadow:0 22px 64px rgba(0,0,0,.34);--radius:14px;--sidebar:238px;--top:64px;--preview:356px
}
*{box-sizing:border-box}html,body{margin:0;min-height:100%;background:var(--bg);color:var(--text);font:14px/1.4 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
body{overflow-x:hidden}button,input,select,textarea{font:inherit}button{color:inherit}a{color:inherit;text-decoration:none}::selection{background:#347fda66}
.ico{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block;flex:0 0 auto}.ico.sm{width:15px;height:15px}.ico.lg{width:22px;height:22px}
.app{min-height:100vh;display:grid;grid-template-columns:var(--sidebar) minmax(0,1fr)}
.sidebar{position:fixed;inset:0 auto 0 0;width:var(--sidebar);z-index:50;background:linear-gradient(180deg,#0d1623,#09111c);border-right:1px solid var(--line);display:flex;flex-direction:column}
.brand{height:var(--top);border-bottom:1px solid var(--line);display:flex;align-items:center;gap:11px;padding:0 17px}
.brand-mark{width:32px;height:32px;border:1px solid #d5ad628c;border-radius:9px;display:grid;place-items:center;background:linear-gradient(145deg,#d5ad621f,#4a96ff10);color:var(--gold-2);font-weight:850;letter-spacing:-.06em}
.brand-name{font-size:16px;font-weight:780;letter-spacing:.01em}.brand-name span{color:var(--gold)}
.workspace{margin:13px 11px 7px;padding:9px;border:1px solid var(--line);border-radius:11px;background:#ffffff05;display:flex;align-items:center;gap:8px}
.workspace-logo{width:29px;height:29px;border-radius:8px;display:grid;place-items:center;background:#1d3049;color:var(--blue-2);font-size:10px;font-weight:800}
.workspace-copy{min-width:0;line-height:1.15}.workspace-copy strong,.workspace-copy small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.workspace-copy strong{font-size:11px}.workspace-copy small{font-size:9px;color:var(--muted);margin-top:4px}
.nav{padding:8px;overflow:auto}.nav-label{padding:10px 10px 5px;color:var(--dim);font-size:9px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.nav-item{width:100%;height:39px;border:0;border-radius:9px;background:transparent;color:#adbbce;display:flex;align-items:center;gap:10px;padding:0 10px;cursor:pointer;text-align:left;margin:2px 0;position:relative}
.nav-item:hover{background:#ffffff09;color:var(--text)}.nav-item.active{background:linear-gradient(90deg,#4a96ff24,#4a96ff09);color:var(--text)}
.nav-item.active:before{content:"";position:absolute;left:0;width:2px;height:22px;border-radius:2px;background:var(--gold)}.nav-item .count{margin-left:auto;border:1px solid var(--line);border-radius:999px;padding:1px 6px;color:var(--muted);font-size:9px}
.sidebar-foot{margin-top:auto;border-top:1px solid var(--line);padding:10px}.storage{padding:8px 9px;color:var(--muted);font-size:9px}.storage-bar{height:4px;border-radius:99px;background:#19283b;margin:7px 0;overflow:hidden}.storage-bar i{display:block;width:68%;height:100%;background:linear-gradient(90deg,var(--blue),var(--gold))}
.main{grid-column:2;min-width:0}.topbar{position:sticky;top:0;z-index:40;height:var(--top);background:#090f18e8;backdrop-filter:blur(18px);border-bottom:1px solid var(--line);display:flex;align-items:center;gap:9px;padding:0 17px}
.icon-btn.mobile-menu{display:none}.global-search{height:38px;max-width:460px;flex:1;border:1px solid var(--line);border-radius:10px;background:#0d1724;display:flex;align-items:center;gap:8px;padding:0 10px;color:var(--muted)}
.global-search input{min-width:0;flex:1;border:0;outline:0;background:transparent;color:var(--text)}kbd{font:9px ui-monospace,monospace;border:1px solid var(--line-2);border-bottom-width:2px;border-radius:5px;padding:2px 5px;color:var(--dim)}
.top-actions{margin-left:auto;display:flex;align-items:center;gap:7px}
.btn,.icon-btn{height:36px;border:1px solid var(--line);border-radius:9px;background:#142033;display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:0 11px;cursor:pointer;white-space:nowrap;transition:.16s}
.btn:hover,.icon-btn:hover{background:#19283c;border-color:var(--line-2);transform:translateY(-1px)}.btn.primary{background:linear-gradient(180deg,#4498ff,#2878de);border-color:#62a9ff;color:#fff;box-shadow:0 7px 20px #2878de29}
.btn.gold{background:linear-gradient(180deg,#d9b46d,#b88a3c);border-color:#e7c882;color:#161109;font-weight:760}.btn.ghost{background:transparent}.btn.danger{background:#f1717b14;border-color:#f1717b59;color:#ffabb2}.btn.sm{height:30px;padding:0 8px;font-size:11px}.btn:disabled{opacity:.42;cursor:not-allowed;transform:none}
.icon-btn{width:36px;padding:0;position:relative}.icon-btn .pulse{position:absolute;right:6px;top:6px;width:6px;height:6px;border-radius:50%;background:var(--red);box-shadow:0 0 0 2px #0b1420}
.timer{font-variant-numeric:tabular-nums;color:#7ee0b5}.integration{height:36px;border:1px solid var(--line);border-radius:9px;background:#101a29;display:flex;align-items:center;gap:7px;padding:0 9px;color:var(--muted);font-size:10px}.live-dot{width:7px;height:7px;border-radius:50%;background:var(--green);box-shadow:0 0 0 3px #45c98f1c}
.user{height:38px;border:1px solid var(--line);border-radius:10px;background:#121e2e;padding:0 8px;display:flex;align-items:center;gap:7px;cursor:pointer}.avatar{width:25px;height:25px;border-radius:7px;background:linear-gradient(145deg,#345376,#1c2d44);display:grid;place-items:center;font-size:9px;font-weight:800}
.user-copy{line-height:1.05}.user-copy strong,.user-copy small{display:block}.user-copy strong{font-size:9px}.user-copy small{font-size:8px;color:var(--muted);margin-top:3px}
.content{max-width:1780px;margin:0 auto;padding:18px}.breadcrumb{display:flex;align-items:center;gap:7px;color:var(--muted);font-size:10px;margin:1px 0 13px}.breadcrumb b{color:var(--text)}
.page-head{display:flex;align-items:flex-start;gap:16px;margin-bottom:14px}.page-title{min-width:0}.page-title h1{font-size:24px;letter-spacing:-.025em;margin:0}.page-title p{max-width:780px;margin:6px 0 0;color:var(--muted);font-size:11px}
.head-badges{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}.badge,.chip,.tag{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line);border-radius:999px;white-space:nowrap}.badge{height:23px;padding:0 8px;background:#ffffff05;color:var(--muted);font-size:9px}
.badge.green{color:#89e7bc;border-color:#45c98f47;background:#45c98f12}.badge.yellow{color:#f3ce7c;border-color:#e8b64c48;background:#e8b64c12}.badge.red{color:#ff9da5;border-color:#f1717b49;background:#f1717b12}.badge.blue{color:#90c4ff;border-color:#4a96ff49;background:#4a96ff12}.badge.purple{color:#c9bafd;border-color:#a78bfa49;background:#a78bfa12}
.page-actions{margin-left:auto;display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end}
.metrics{display:grid;grid-template-columns:repeat(5,minmax(145px,1fr));gap:9px;margin-bottom:11px}.metric{border:1px solid var(--line);border-radius:12px;background:linear-gradient(145deg,#152132db,#0f1826ed);padding:11px;min-width:0}
.metric-top{display:flex;align-items:center;justify-content:space-between;color:var(--muted);font-size:9px}.metric-icon{width:27px;height:27px;border:1px solid var(--line);border-radius:8px;display:grid;place-items:center;background:#4a96ff0e;color:var(--blue-2)}.metric-value{font-size:20px;font-weight:780;letter-spacing:-.03em;margin:7px 0 3px}.metric-foot{color:var(--muted);font-size:9px}.metric-foot b{color:var(--green)}
.workspace-grid{display:grid;grid-template-columns:minmax(0,1fr) var(--preview);gap:11px;align-items:start}.panel{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);box-shadow:0 10px 34px #0000001c;min-width:0}.list-panel{overflow:hidden}
.list-toolbar{padding:10px 11px;border-bottom:1px solid var(--line);display:flex;gap:7px;align-items:center;flex-wrap:wrap}.list-search{height:36px;min-width:260px;flex:1;border:1px solid var(--line);border-radius:9px;background:#0d1724;display:flex;align-items:center;gap:8px;padding:0 9px}.list-search input{width:100%;border:0;outline:0;background:transparent;color:var(--text);font-size:11px}
.filter-count{min-width:18px;height:18px;padding:0 5px;border-radius:99px;background:#4a96ff24;color:var(--blue-2);display:grid;place-items:center;font-size:8px}.viewbar{height:42px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:4px;padding:0 11px;overflow:auto}
.view-tab{height:28px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--muted);font-size:10px;padding:0 8px;cursor:pointer;white-space:nowrap}.view-tab.active{border-color:var(--line-2);background:#18273a;color:var(--text)}.view-tab .n{color:var(--dim);margin-left:3px}.view-spacer{margin-left:auto}
.active-filters{padding:7px 11px;border-bottom:1px solid var(--line);background:#ffffff02;display:flex;gap:5px;align-items:center;flex-wrap:wrap}.filter-label{color:var(--dim);font-size:9px}.chip{height:25px;padding:0 7px;background:#142033;color:#bdcada;font-size:9px}.chip button{border:0;background:transparent;color:var(--muted);padding:0;cursor:pointer}.chip.add{border-style:dashed;background:transparent;color:var(--blue-2);cursor:pointer}
.batchbar{display:none;min-height:44px;padding:7px 11px;border-bottom:1px solid #4a96ff44;background:#4a96ff10;align-items:center;gap:6px}.batchbar.visible{display:flex}.batchbar strong{font-size:10px;margin-right:5px}.batchbar .push{margin-left:auto}
.table-wrap{min-height:468px;position:relative;overflow:auto}.people-table{width:100%;min-width:1010px;border-collapse:collapse;table-layout:fixed}.people-table th{height:38px;position:sticky;top:0;z-index:2;background:#121d2c;border-bottom:1px solid var(--line);padding:0 8px;text-align:left;color:var(--muted);font-size:8px;text-transform:uppercase;letter-spacing:.06em}.people-table td{height:62px;border-bottom:1px solid #26364bb5;padding:7px 8px;vertical-align:middle;font-size:10px}
.people-table tbody tr{cursor:pointer;transition:.13s}.people-table tbody tr:hover{background:#ffffff05}.people-table tbody tr.selected{background:#4a96ff12;box-shadow:inset 2px 0 var(--blue)}
.people-table th:nth-child(1),.people-table td:nth-child(1){width:37px}.people-table th:nth-child(2),.people-table td:nth-child(2){width:226px}.people-table th:nth-child(3),.people-table td:nth-child(3){width:91px}.people-table th:nth-child(4),.people-table td:nth-child(4){width:121px}.people-table th:nth-child(5),.people-table td:nth-child(5){width:108px}.people-table th:nth-child(6),.people-table td:nth-child(6){width:112px}.people-table th:nth-child(7),.people-table td:nth-child(7){width:112px}.people-table th:nth-child(8),.people-table td:nth-child(8){width:116px}.people-table th:nth-child(9),.people-table td:nth-child(9){width:75px}.people-table th:nth-child(10),.people-table td:nth-child(10){width:52px}
.check{width:15px;height:15px;accent-color:var(--blue);cursor:pointer}.person-cell{display:flex;align-items:center;gap:8px;min-width:0}.person-avatar{width:34px;height:34px;border:1px solid var(--line-2);border-radius:10px;background:linear-gradient(145deg,#263e5b,#17263a);color:#d4e8ff;display:grid;place-items:center;flex:0 0 auto;font-size:9px;font-weight:800}.person-avatar.pf{border-radius:50%;background:linear-gradient(145deg,#453b61,#252a43);color:#e0d5ff}
.person-main{min-width:0}.person-name{font-size:10px;font-weight:720;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.person-sub{margin-top:4px;color:var(--muted);font-size:8px;display:flex;gap:4px;align-items:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.type{border:1px solid var(--line-2);border-radius:4px;padding:1px 4px}.role{font-weight:650}.contact{color:var(--muted);line-height:1.55}.owner{display:flex;align-items:center;gap:5px}.mini-avatar{width:20px;height:20px;border-radius:6px;background:#233650;color:#cae2ff;display:grid;place-items:center;font-size:7px;font-weight:800}
.tagset{display:flex;gap:3px;flex-wrap:wrap}.tag{height:18px;padding:0 5px;background:#17253a;color:#b9c8da;font-size:7px}.risk{display:inline-flex;align-items:center;gap:5px}.risk i{width:6px;height:6px;border-radius:50%;background:var(--green)}.risk.medium i{background:var(--yellow)}.risk.high i{background:var(--red)}.risk.pending i{background:var(--purple)}
.date-cell{color:var(--muted);line-height:1.35}.date-cell b{display:block;color:#cbd6e3;font-size:9px}.row-actions{display:flex;justify-content:flex-end}.kebab{width:28px;height:28px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--muted);cursor:pointer}.kebab:hover{border-color:var(--line);background:#172438;color:var(--text)}
.table-state{display:none;position:absolute;inset:39px 0 0;z-index:5;background:var(--surface);align-items:center;justify-content:center;padding:32px;text-align:center}.table-state.visible{display:flex}.state-card{max-width:440px;width:100%}.state-icon{width:48px;height:48px;border:1px solid var(--line);border-radius:14px;background:#162337;color:var(--blue-2);display:grid;place-items:center;margin:0 auto 12px}.state-card h3{font-size:14px;margin:0 0 6px}.state-card p{font-size:10px;color:var(--muted);line-height:1.55;margin:0 auto 14px}.state-actions{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}
.skeleton-list{width:min(700px,100%);margin:auto}.sk-row{height:54px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:10px}.sk{height:10px;border-radius:99px;background:linear-gradient(90deg,#172438,#22334b,#172438);background-size:200% 100%;animation:shine 1.35s linear infinite}.sk.a{width:34px;height:34px;border-radius:10px}.sk.b{width:28%}.sk.c{width:15%;margin-left:auto}.sk.d{width:12%}@keyframes shine{to{background-position:-200% 0}}
.pagination{min-height:48px;border-top:1px solid var(--line);display:flex;align-items:center;gap:7px;padding:8px 11px;color:var(--muted);font-size:9px}.pagination .push{margin-left:auto}.page-num{width:28px;height:28px;border:1px solid var(--line);border-radius:7px;background:transparent;color:var(--muted);cursor:pointer}.page-num.active{background:#1d3049;color:var(--text);border-color:#3c5e86}.page-size{height:28px;border:1px solid var(--line);border-radius:7px;background:#111d2c;color:var(--muted);padding:0 6px}
.preview{position:sticky;top:calc(var(--top) + 18px);overflow:hidden}.preview-head{padding:12px;border-bottom:1px solid var(--line);display:flex;align-items:flex-start;gap:9px}.preview-id{min-width:0}.preview-id h2{font-size:12px;margin:1px 0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.preview-id p{font-size:8px;color:var(--muted);margin:0}.preview-head .push{margin-left:auto}.preview-close-mobile{display:none}
.preview-tabs{display:flex;gap:3px;padding:7px;border-bottom:1px solid var(--line);overflow:auto}.preview-tab{height:28px;border:0;border-radius:7px;background:transparent;color:var(--muted);font-size:9px;padding:0 8px;cursor:pointer;white-space:nowrap}.preview-tab.active{background:#1a2a40;color:var(--text)}
.preview-body{padding:11px;max-height:calc(100vh - 232px);overflow:auto}.preview-pane{display:none}.preview-pane.active{display:block}.context-callout{border:1px solid #e8b64c44;border-radius:10px;background:#e8b64c0d;padding:9px;margin-bottom:9px}.context-callout .label{color:var(--gold-2);font-size:8px;text-transform:uppercase;letter-spacing:.07em;font-weight:800}.context-callout p{font-size:9px;color:#c4cfdd;line-height:1.5;margin:5px 0 0}
.kv{display:grid;grid-template-columns:98px minmax(0,1fr);gap:7px;padding:7px 0;border-bottom:1px solid #26364bab;font-size:9px}.kv span{color:var(--muted)}.kv strong{text-align:right;font-weight:630;overflow-wrap:anywhere}.section-title{margin:13px 0 6px;color:var(--dim);font-size:8px;text-transform:uppercase;letter-spacing:.08em;font-weight:800}.preview-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.timeline{position:relative;padding-left:17px}.timeline:before{content:"";position:absolute;left:5px;top:5px;bottom:7px;width:1px;background:var(--line-2)}.event{position:relative;margin-bottom:12px}.event:before{content:"";position:absolute;left:-15px;top:3px;width:7px;height:7px;border-radius:50%;background:var(--blue);box-shadow:0 0 0 3px var(--surface)}.event b{display:block;font-size:9px}.event p{margin:3px 0;color:var(--muted);font-size:8px;line-height:1.45}.event time{font-size:7px;color:var(--dim)}
.link-card{border:1px solid var(--line);border-radius:9px;background:#131f30;padding:8px;margin-bottom:6px}.link-card header{display:flex;align-items:center;gap:6px}.link-card header b{font-size:9px}.link-card p{font-size:8px;color:var(--muted);line-height:1.45;margin:5px 0 0}.consent-row{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}.consent-copy b{display:block;font-size:9px}.consent-copy span{font-size:8px;color:var(--muted)}
.switch{margin-left:auto;width:30px;height:17px;border-radius:99px;background:#23324a;position:relative}.switch:after{content:"";position:absolute;left:2px;top:2px;width:13px;height:13px;border-radius:50%;background:#72839a}.switch.on{background:#45c98f40}.switch.on:after{left:15px;background:var(--green)}

/* Overlays and operational states */
.overlay{position:fixed;inset:0;z-index:100;display:none}.overlay.open{display:block}.scrim{position:absolute;inset:0;background:#03070db5;backdrop-filter:blur(4px)}
.modal,.drawer{position:absolute;background:#101a28;border:1px solid var(--line-2);box-shadow:var(--shadow);overflow:hidden}.modal{width:min(640px,calc(100vw - 28px));max-height:calc(100vh - 32px);left:50%;top:50%;transform:translate(-50%,-50%);border-radius:16px}.modal.wide{width:min(820px,calc(100vw - 28px))}
.drawer{right:0;top:0;bottom:0;width:min(560px,100vw);border-radius:16px 0 0 16px;animation:slide .2s ease}.drawer.narrow{width:min(440px,100vw)}@keyframes slide{from{transform:translateX(28px);opacity:.25}}
.overlay-head{height:59px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:9px;padding:0 14px}.overlay-title{min-width:0}.overlay-title h3{font-size:12px;margin:0}.overlay-title p{font-size:8px;color:var(--muted);margin:3px 0 0}.overlay-head .push{margin-left:auto}
.close{width:31px;height:31px;border:1px solid var(--line);border-radius:8px;background:transparent;color:var(--muted);cursor:pointer}.overlay-body{padding:14px;max-height:calc(100vh - 124px);overflow:auto}.drawer .overlay-body{height:calc(100vh - 124px);max-height:none}
.overlay-foot{min-height:64px;border-top:1px solid var(--line);background:#0e1724;display:flex;align-items:center;justify-content:flex-end;gap:7px;padding:10px 14px}.foot-note{margin-right:auto;color:var(--muted);font-size:8px;display:flex;align-items:center;gap:5px}
.field-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.field{min-width:0}.field.full{grid-column:1/-1}.field label{display:block;color:#becada;font-size:8px;font-weight:730;margin:0 0 5px}.field input,.field select,.field textarea{width:100%;border:1px solid var(--line);border-radius:9px;background:#0d1724;color:var(--text);outline:0;padding:8px 9px;font-size:10px}.field input,.field select{height:37px}.field textarea{min-height:76px;resize:vertical}
.field input:focus,.field select:focus,.field textarea:focus{border-color:#477db8;box-shadow:0 0 0 3px #4a96ff16}.field small{display:block;color:var(--dim);font-size:7px;line-height:1.4;margin-top:4px}
.radio-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}.choice{border:1px solid var(--line);border-radius:10px;padding:9px;background:#111d2c;cursor:pointer}.choice.active{border-color:var(--blue);background:#4a96ff10}.choice b{font-size:9px}.choice p{font-size:8px;color:var(--muted);line-height:1.4;margin:4px 0 0}
.steps{display:flex;align-items:center;gap:6px;padding:9px 14px;border-bottom:1px solid var(--line);overflow:auto}.step{display:flex;align-items:center;gap:5px;color:var(--dim);font-size:8px;white-space:nowrap}.step i{width:20px;height:20px;border:1px solid var(--line-2);border-radius:50%;display:grid;place-items:center;font-style:normal}.step.active{color:var(--text)}.step.active i{background:var(--blue);border-color:var(--blue);color:#fff}.step.done i{background:#45c98f22;border-color:#45c98f58;color:var(--green)}.step-line{height:1px;flex:1;min-width:20px;background:var(--line)}.wizard-page{display:none}.wizard-page.active{display:block}
.info-box{border:1px solid var(--line);border-radius:10px;background:#121f30;padding:9px;margin:9px 0}.info-box.blue{border-color:#4a96ff47;background:#4a96ff0e}.info-box.yellow{border-color:#e8b64c47;background:#e8b64c0e}.info-box.red{border-color:#f1717b47;background:#f1717b0e}.info-box.purple{border-color:#a78bfa47;background:#a78bfa0e}.info-box.green{border-color:#45c98f47;background:#45c98f0e}
.info-box header{display:flex;align-items:center;gap:6px}.info-box header b{font-size:9px}.info-box p{font-size:8px;color:var(--muted);line-height:1.5;margin:5px 0 0}
.audit-box{border:1px dashed var(--line-2);border-radius:10px;padding:8px;margin-top:10px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.audit-item span,.audit-item strong{display:block}.audit-item span{font-size:7px;color:var(--dim);text-transform:uppercase;letter-spacing:.05em}.audit-item strong{font-size:8px;margin-top:3px;overflow-wrap:anywhere}
.confirm-row{display:flex;align-items:flex-start;gap:7px;border:1px solid var(--line);border-radius:10px;padding:9px;margin-top:11px;background:#0e1826}.confirm-row input{margin-top:2px;accent-color:var(--blue)}.confirm-row label{font-size:8px;color:#c8d3e0;line-height:1.5}
.progress-track{height:6px;border-radius:99px;background:#1a293e;overflow:hidden;margin:11px 0}.progress-track i{display:block;width:0;height:100%;background:linear-gradient(90deg,var(--blue),var(--gold));transition:width .4s}
.scan-log{min-height:93px;border:1px solid var(--line);border-radius:10px;background:#0b1420;padding:8px;font:7px/1.8 ui-monospace,SFMono-Regular,Menlo,monospace;color:#8da2bb}
.result-score{display:flex;align-items:center;gap:13px;border:1px solid var(--line);border-radius:12px;padding:11px}.score-ring{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--yellow) 0 36%,#223147 36%);position:relative}.score-ring:before{content:"";position:absolute;inset:5px;border-radius:50%;background:#111c2a}.score-ring b{position:relative;font-size:12px}.result-copy h4{font-size:10px;margin:0 0 4px}.result-copy p{font-size:8px;color:var(--muted);line-height:1.5;margin:0}
.diff-table{width:100%;border-collapse:collapse;margin-top:9px}.diff-table th,.diff-table td{border-bottom:1px solid var(--line);padding:7px;text-align:left;font-size:8px}.diff-table th{color:var(--dim);text-transform:uppercase;font-size:7px}.old{color:var(--muted);text-decoration:line-through}.new{color:var(--green)}
.toggle-list{border:1px solid var(--line);border-radius:11px;overflow:hidden}.toggle-row{min-height:47px;display:flex;align-items:center;gap:8px;padding:7px 9px;border-bottom:1px solid var(--line)}.toggle-row:last-child{border-bottom:0}.toggle-row b{display:block;font-size:9px}.toggle-row small{display:block;color:var(--muted);font-size:7px;margin-top:3px}.toggle-row input{margin-left:auto;accent-color:var(--blue)}
.permission-box{display:flex;align-items:center;gap:9px;border:1px solid #a78bfa47;background:#a78bfa0e;border-radius:10px;padding:9px}.permission-box b{font-size:9px}.permission-box p{font-size:8px;color:var(--muted);margin:3px 0 0}
.ai-fab{position:fixed;z-index:46;right:19px;bottom:19px;height:43px;border:1px solid #a78bfa70;border-radius:13px;background:linear-gradient(145deg,#392f58,#1c2940);box-shadow:0 14px 40px #00000059;display:flex;align-items:center;gap:8px;padding:0 12px;cursor:pointer}.ai-orb{width:25px;height:25px;border-radius:9px;background:radial-gradient(circle at 35% 30%,#e3dbff,#9b7bea 48%,#5c3eae);box-shadow:0 0 20px #a78bfa5a}.ai-fab b{font-size:10px}.ai-fab span{display:block;color:#c9bafd;font-size:7px;margin-top:2px}
.ai-suggestion{border:1px solid var(--line);border-radius:11px;background:#121e2e;padding:9px;margin-bottom:7px}.ai-suggestion header{display:flex;align-items:center;gap:6px}.ai-suggestion h4{font-size:9px;margin:0}.ai-suggestion p{font-size:8px;color:var(--muted);line-height:1.5}.ai-meta{display:flex;gap:5px;flex-wrap:wrap}.ai-meta span{font-size:7px;border:1px solid var(--line);border-radius:6px;padding:3px 5px;color:var(--dim)}
.popover{position:fixed;z-index:130;width:214px;border:1px solid var(--line-2);border-radius:11px;background:#121d2c;box-shadow:var(--shadow);padding:5px;display:none}.popover.open{display:block}.pop-item{width:100%;height:34px;border:0;border-radius:7px;background:transparent;color:#c0cddd;display:flex;align-items:center;gap:7px;padding:0 8px;cursor:pointer;text-align:left;font-size:9px}.pop-item:hover{background:#1a2a40;color:var(--text)}.pop-item.danger{color:#ff9fa6}
.mobile-bottom{display:none}
@media(max-width:1320px){:root{--sidebar:214px;--preview:328px}.metrics{grid-template-columns:repeat(3,1fr)}.metric:nth-child(4),.metric:nth-child(5){display:none}.integration{display:none}.user-copy{display:none}}
@media(max-width:1050px){.workspace-grid{grid-template-columns:1fr}.preview{position:fixed;z-index:75;right:0;top:0;bottom:0;width:min(420px,100vw);border-radius:16px 0 0 16px;transform:translateX(105%);transition:.22s;box-shadow:var(--shadow)}.preview.mobile-open{transform:translateX(0)}.preview-body{max-height:calc(100vh - 110px)}.preview-close-mobile{display:grid}.ai-fab{bottom:72px}}
@media(max-width:850px){:root{--sidebar:0px}.app{display:block}.sidebar{width:246px;transform:translateX(-101%);transition:.2s}.sidebar.open{transform:translateX(0);box-shadow:var(--shadow)}.main{grid-column:auto}.icon-btn.mobile-menu{display:grid}.topbar{padding:0 10px}.global-search{max-width:none}.top-actions .btn span,.top-actions .hide-tablet,.top-actions .timer{display:none}.content{padding:13px}.page-head{display:block}.page-actions{margin:11px 0 0;justify-content:flex-start}.metrics{display:flex;overflow:auto;scroll-snap-type:x mandatory}.metric{min-width:170px;scroll-snap-align:start}.metric:nth-child(4),.metric:nth-child(5){display:block}.mobile-bottom{position:fixed;z-index:55;left:0;right:0;bottom:0;height:59px;border-top:1px solid var(--line);background:#0b121df5;backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:space-around;padding-bottom:env(safe-area-inset-bottom)}.mobile-nav{border:0;background:transparent;color:var(--muted);display:flex;flex-direction:column;align-items:center;gap:3px;font-size:7px}.mobile-nav.active{color:var(--blue-2)}.content{padding-bottom:78px}.ai-fab{right:12px;width:44px;padding:0;justify-content:center;border-radius:50%}.ai-copy{display:none}}
@media(max-width:620px){.global-search kbd,.hide-mobile,.user{display:none}.page-title h1{font-size:21px}.page-actions .btn{flex:1}.metrics{margin-right:-13px}.list-toolbar{display:grid;grid-template-columns:1fr auto auto}.list-search{grid-column:1/-1;min-width:0}.export-top{display:none}.active-filters{overflow:auto;flex-wrap:nowrap}.filter-label,.view-spacer{display:none}.table-wrap{min-height:478px;overflow:visible}.people-table{display:block;min-width:0}.people-table thead{display:none}.people-table tbody{display:block;padding:7px}.people-table tr{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:2px 6px;border:1px solid var(--line);border-radius:11px;background:#121e2f;margin-bottom:7px;padding:8px}.people-table td{display:block!important;width:auto!important;height:auto!important;border:0!important;padding:3px!important}.people-table td:nth-child(1){grid-column:1;grid-row:1/3}.people-table td:nth-child(2){grid-column:2;grid-row:1}.people-table td:nth-child(10){grid-column:3;grid-row:1}.people-table td:nth-child(3){grid-column:2;grid-row:2}.people-table td:nth-child(4),.people-table td:nth-child(6),.people-table td:nth-child(8){grid-column:2/4}.people-table td:nth-child(5),.people-table td:nth-child(7),.people-table td:nth-child(9){display:none!important}.person-avatar{width:30px;height:30px}.person-sub{white-space:normal}.contact:before{content:"Contato: ";color:var(--dim)}.owner:before{content:"Responsável: ";color:var(--dim);font-size:8px}.risk:before{content:"Conflito: ";color:var(--dim)}.pagination{flex-wrap:wrap}.pagination .push{margin-left:0;width:100%}.batchbar{position:sticky;bottom:58px;z-index:8;flex-wrap:wrap}.batchbar .push{margin-left:0}.preview{top:8%;width:100%;border-radius:16px 16px 0 0;transform:translateY(105%)}.preview.mobile-open{transform:translateY(0)}.drawer,.drawer.narrow{top:7%;width:100%;border-radius:16px 16px 0 0}.modal{width:calc(100vw - 16px);max-height:calc(100vh - 16px)}.field-grid,.radio-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.overlay-body{padding:11px}.audit-box{grid-template-columns:1fr 1fr}.overlay-foot{position:sticky;bottom:0;flex-wrap:wrap}.foot-note{width:100%;margin:0}.page-actions .btn:nth-child(2){display:none}}
@media(max-width:390px){.metrics{margin-right:-11px}.top-actions{gap:5px}.top-actions .btn.primary{width:36px;padding:0}.content{padding:11px}.metric{min-width:155px}.list-toolbar{padding:9px}.preview-actions{grid-template-columns:1fr}.audit-box{grid-template-columns:1fr}.modal,.drawer,.drawer.narrow{font-size:13px}}
</style>
</head>
<body>
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
<defs>
<symbol id="search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></symbol>
<symbol id="plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
<symbol id="people" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></symbol>
<symbol id="grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></symbol>
<symbol id="file" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16h16V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></symbol>
<symbol id="folder" viewBox="0 0 24 24"><path d="M3 6h7l2 2h9v11H3z"/></symbol>
<symbol id="clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
<symbol id="bell" viewBox="0 0 24 24"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></symbol>
<symbol id="zap" viewBox="0 0 24 24"><path d="m13 2-9 12h8l-1 8 9-12h-8z"/></symbol>
<symbol id="filter" viewBox="0 0 24 24"><path d="M4 5h16l-6 7v6l-4 2v-8z"/></symbol>
<symbol id="download" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></symbol>
<symbol id="refresh" viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M18 12a6 6 0 0 0-10-4L5 11M6 12a6 6 0 0 0 10 4l3-3"/></symbol>
<symbol id="sliders" viewBox="0 0 24 24"><path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></symbol>
<symbol id="more" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></symbol>
<symbol id="x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></symbol>
<symbol id="alert" viewBox="0 0 24 24"><path d="M10.3 3.6 2.5 18a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3L13.7 3.6a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></symbol>
<symbol id="link" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/></symbol>
<symbol id="shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></symbol>
<symbol id="send" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/></symbol>
<symbol id="lock" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></symbol>
<symbol id="spark" viewBox="0 0 24 24"><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5zM19 17l.7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7z"/></symbol>
<symbol id="history" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></symbol>
<symbol id="mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></symbol>
<symbol id="building" viewBox="0 0 24 24"><path d="M4 21V3h11v18M15 9h5v12M8 7h3M8 11h3M8 15h3M8 19h3"/></symbol>
<symbol id="userico" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol>
</defs>
</svg>
<div class="app">
<aside class="sidebar" id="sidebar">
  <div class="brand"><div class="brand-mark">L</div><div class="brand-name">Legal<span>OS</span></div></div>
  <div class="workspace"><div class="workspace-logo">AE</div><div class="workspace-copy"><strong>Aurora Legal Empresarial</strong><small>Ambiente demonstrativo</small></div></div>
  <nav class="nav" aria-label="Navegação principal">
    <div class="nav-label">Operação</div>
    <button class="nav-item"><svg class="ico"><use href="#grid"/></svg>Visão geral</button>
    <button class="nav-item"><svg class="ico"><use href="#folder"/></svg>Processos<span class="count">128</span></button>
    <button class="nav-item active"><svg class="ico"><use href="#people"/></svg>Pessoas<span class="count">842</span></button>
    <button class="nav-item"><svg class="ico"><use href="#file"/></svg>Documentos</button>
    <button class="nav-item"><svg class="ico"><use href="#link"/></svg>Contratos<span class="count">36</span></button>
    <div class="nav-label">Relacionamento</div>
    <button class="nav-item"><svg class="ico"><use href="#send"/></svg>CRM</button>
    <button class="nav-item"><svg class="ico"><use href="#mail"/></svg>Comunicações<span class="count">14</span></button>
    <div class="nav-label">Gestão</div>
    <button class="nav-item"><svg class="ico"><use href="#grid"/></svg>Financeiro</button>
    <button class="nav-item"><svg class="ico"><use href="#history"/></svg>Relatórios</button>
    <button class="nav-item"><svg class="ico"><use href="#zap"/></svg>Automações<span class="count">3</span></button>
  </nav>
  <div class="sidebar-foot">
    <button class="nav-item" data-panel="settings"><svg class="ico"><use href="#sliders"/></svg>Administração</button>
    <div class="storage">Armazenamento seguro<div class="storage-bar"><i></i></div>68% de 2 TB · criptografado</div>
  </div>
</aside>
<main class="main">
<header class="topbar">
  <button class="icon-btn mobile-menu" id="menuBtn" aria-label="Abrir menu"><svg class="ico"><use href="#menu"/></svg></button>
  <label class="global-search"><svg class="ico sm"><use href="#search"/></svg><input id="globalSearch" placeholder="Buscar pessoa, processo, documento ou contrato"><kbd>⌘ K</kbd></label>
  <div class="top-actions">
    <button class="btn primary" data-panel="new"><svg class="ico sm"><use href="#plus"/></svg><span>Novo</span></button>
    <button class="btn hide-mobile" id="timerBtn"><svg class="ico sm"><use href="#clock"/></svg><span class="timer" id="timer">00:00:00</span></button>
    <button class="icon-btn hide-mobile" data-panel="notifications" aria-label="Notificações"><svg class="ico"><use href="#bell"/></svg><i class="pulse"></i></button>
    <button class="icon-btn hide-mobile" data-panel="automations" aria-label="Fila de automações"><svg class="ico"><use href="#zap"/></svg></button>
    <div class="integration hide-tablet"><i class="live-dot"></i>Integrações 7/8</div>
    <button class="user" data-panel="profile"><div class="avatar">HD</div><div class="user-copy"><strong>Helena Duarte Demo</strong><small>Sócio gestor</small></div></button>
  </div>
</header>
<section class="content">
  <div class="breadcrumb"><span>LegalOS</span><span>›</span><span>Pessoas</span><span>›</span><b>Lista de pessoas</b></div>
  <div class="page-head">
    <div class="page-title">
      <h1>Lista de pessoas</h1>
      <p>Base relacional única de clientes, prospects, adversos, parceiros e grupos econômicos, com conflitos, consentimentos e vínculos preservados.</p>
      <div class="head-badges"><span class="badge green"><i class="live-dot"></i>Base sincronizada</span><span class="badge blue">842 registros ativos</span><span class="badge yellow">12 revisões pendentes</span><span class="badge">Atualizada às 14:32</span></div>
    </div>
    <div class="page-actions">
      <button class="btn" data-panel="import"><svg class="ico sm"><use href="#refresh"/></svg>Importar / enriquecer</button>
      <button class="btn" data-panel="conflict"><svg class="ico sm"><use href="#shield"/></svg>Checar conflito</button>
      <button class="btn gold" data-panel="new"><svg class="ico sm"><use href="#plus"/></svg>Nova pessoa</button>
    </div>
  </div>
  <div class="metrics">
    <article class="metric"><div class="metric-top"><span>Base ativa</span><span class="metric-icon"><svg class="ico sm"><use href="#people"/></svg></span></div><div class="metric-value">842</div><div class="metric-foot"><b>+18</b> nos últimos 30 dias</div></article>
    <article class="metric"><div class="metric-top"><span>Clientes e prospects</span><span class="metric-icon"><svg class="ico sm"><use href="#building"/></svg></span></div><div class="metric-value">611</div><div class="metric-foot">72,6% da base relacional</div></article>
    <article class="metric"><div class="metric-top"><span>Risco de conflito</span><span class="metric-icon"><svg class="ico sm"><use href="#alert"/></svg></span></div><div class="metric-value">9</div><div class="metric-foot">3 altos · 6 médios</div></article>
    <article class="metric"><div class="metric-top"><span>Consentimentos</span><span class="metric-icon"><svg class="ico sm"><use href="#check"/></svg></span></div><div class="metric-value">94%</div><div class="metric-foot">27 exigem renovação</div></article>
    <article class="metric"><div class="metric-top"><span>Qualidade cadastral</span><span class="metric-icon"><svg class="ico sm"><use href="#spark"/></svg></span></div><div class="metric-value">87%</div><div class="metric-foot"><b>+4,2 p.p.</b> no trimestre</div></article>
  </div>

  <div class="workspace-grid">
    <section class="panel list-panel" aria-label="Base de pessoas">
      <div class="list-toolbar">
        <label class="list-search"><svg class="ico sm"><use href="#search"/></svg><input id="peopleSearch" placeholder="Buscar por nome, documento, contato, tag ou vínculo"></label>
        <button class="btn" data-panel="filters"><svg class="ico sm"><use href="#filter"/></svg>Filtrar <span class="filter-count">3</span></button>
        <button class="icon-btn" data-panel="columns" aria-label="Configurar colunas"><svg class="ico"><use href="#sliders"/></svg></button>
        <button class="btn export-top" data-panel="export"><svg class="ico sm"><use href="#download"/></svg>Exportar</button>
        <button class="icon-btn" id="refreshBtn" aria-label="Atualizar lista"><svg class="ico"><use href="#refresh"/></svg></button>
      </div>
      <div class="viewbar" role="tablist" aria-label="Visualizações salvas">
        <button class="view-tab active" data-view="all">Todos <span class="n">842</span></button>
        <button class="view-tab" data-view="cliente">Clientes <span class="n">486</span></button>
        <button class="view-tab" data-view="prospect">Prospects <span class="n">125</span></button>
        <button class="view-tab" data-view="conflict">Conflito em análise <span class="n">9</span></button>
        <button class="view-tab" data-view="consent">Consentimento pendente <span class="n">27</span></button>
        <span class="view-spacer"></span>
        <button class="btn sm ghost" data-panel="saveview"><svg class="ico sm"><use href="#plus"/></svg>Salvar visualização</button>
        <button class="btn sm ghost" data-panel="states">Estados</button>
      </div>
      <div class="active-filters">
        <span class="filter-label">Filtros ativos</span>
        <span class="chip">Status: Ativo <button aria-label="Remover filtro">×</button></span>
        <span class="chip">Tipo: PF ou PJ <button aria-label="Remover filtro">×</button></span>
        <span class="chip">Atualizado: 90 dias <button aria-label="Remover filtro">×</button></span>
        <button class="chip add" data-panel="filters">+ Adicionar filtro</button>
      </div>
      <div class="batchbar" id="batchbar">
        <strong><span id="selectedCount">0</span> selecionados</strong>
        <button class="btn sm" data-panel="bulktag">Aplicar tag</button>
        <button class="btn sm" data-panel="message">Enviar mensagem</button>
        <button class="btn sm" data-panel="linkprocess">Vincular processo</button>
        <span class="push"></span>
        <button class="btn sm ghost" id="clearSelection">Limpar seleção</button>
      </div>
      <div class="table-wrap">
        <table class="people-table" aria-label="Lista operacional de pessoas">
          <thead><tr>
            <th><input class="check" id="checkAll" type="checkbox" aria-label="Selecionar todos"></th>
            <th>Pessoa</th><th>Papel</th><th>Contato principal</th><th>Responsável</th><th>Tags</th><th>Último contato</th><th>Risco / próxima ação</th><th>Origem</th><th></th>
          </tr></thead>
          <tbody id="peopleRows"></tbody>
        </table>
        <div class="table-state" id="tableState" aria-live="polite"></div>
      </div>
      <footer class="pagination">
        <span id="resultText">1–8 de 842 registros</span>
        <span class="push">Itens por página</span>
        <select class="page-size" aria-label="Itens por página"><option>25</option><option>50</option><option>100</option></select>
        <button class="page-num" aria-label="Página anterior">‹</button><button class="page-num active">1</button><button class="page-num">2</button><button class="page-num">3</button><button class="page-num">…</button><button class="page-num">34</button><button class="page-num" aria-label="Próxima página">›</button>
      </footer>
    </section>

    <aside class="panel preview" id="preview" aria-label="Prévia da pessoa selecionada">
      <div class="preview-head">
        <div class="person-avatar" id="previewAvatar">AE</div>
        <div class="preview-id"><h2 id="previewName">Atlas Equipamentos Ltda.</h2><p id="previewDoc">PJ · 00.000.000/0001-00</p></div>
        <span class="push"></span>
        <button class="icon-btn preview-close-mobile" id="previewClose" aria-label="Fechar prévia"><svg class="ico"><use href="#x"/></svg></button>
        <button class="kebab" id="previewMore" aria-label="Mais ações"><svg class="ico"><use href="#more"/></svg></button>
      </div>
      <div class="preview-tabs" role="tablist">
        <button class="preview-tab active" data-preview-tab="summary">Resumo</button>
        <button class="preview-tab" data-preview-tab="links">Vínculos</button>
        <button class="preview-tab" data-preview-tab="consents">Consentimentos</button>
        <button class="preview-tab" data-preview-tab="history">Histórico</button>
      </div>
      <div class="preview-body" id="previewBody"></div>
    </aside>
  </div>
</section>
</main>
</div>

<button class="ai-fab" data-panel="ai" aria-label="Abrir IA contextual"><span class="ai-orb"></span><span class="ai-copy"><b>IA contextual</b><span>3 sinais auditáveis</span></span></button>

<div class="popover" id="rowPopover" role="menu">
  <button class="pop-item" data-row-action="detail"><svg class="ico sm"><use href="#userico"/></svg>Abrir ficha completa</button>
  <button class="pop-item" data-row-action="conflict"><svg class="ico sm"><use href="#shield"/></svg>Checar conflito</button>
  <button class="pop-item" data-row-action="message"><svg class="ico sm"><use href="#mail"/></svg>Enviar mensagem</button>
  <button class="pop-item" data-row-action="linkprocess"><svg class="ico sm"><use href="#link"/></svg>Vincular processo</button>
  <button class="pop-item" data-row-action="export"><svg class="ico sm"><use href="#download"/></svg>Exportar dossiê</button>
  <button class="pop-item danger" data-row-action="permission"><svg class="ico sm"><use href="#lock"/></svg>Gerenciar acesso</button>
</div>

<div class="overlay" id="operationOverlay" aria-hidden="true">
  <div class="scrim" data-close-overlay></div>
  <section id="operationSurface" class="drawer" role="dialog" aria-modal="true" aria-labelledby="operationTitle">
    <header class="overlay-head">
      <div class="overlay-title"><h3 id="operationTitle">Operação</h3><p id="operationSubtitle">Contexto e auditoria preservados</p></div>
      <span class="push"></span>
      <button class="close" data-close-overlay aria-label="Fechar"><svg class="ico"><use href="#x"/></svg></button>
    </header>
    <div id="operationSteps"></div>
    <div class="overlay-body" id="operationBody"></div>
    <footer class="overlay-foot" id="operationFoot"></footer>
  </section>
</div>

<nav class="mobile-bottom" aria-label="Navegação móvel">
  <button class="mobile-nav"><svg class="ico"><use href="#grid"/></svg>Início</button>
  <button class="mobile-nav active"><svg class="ico"><use href="#people"/></svg>Pessoas</button>
  <button class="mobile-nav" data-panel="new"><svg class="ico"><use href="#plus"/></svg>Novo</button>
  <button class="mobile-nav" data-panel="automations"><svg class="ico"><use href="#zap"/></svg>Fila</button>
  <button class="mobile-nav" data-panel="ai"><svg class="ico"><use href="#spark"/></svg>IA</button>
</nav>

<script>
const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => [...root.querySelectorAll(q)];
const icon = (name, cls='sm') => `<svg class="ico ${cls}"><use href="#${name}"/></svg>`;
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));

const people = [
 {id:1,name:'Atlas Equipamentos Ltda.',initials:'AE',kind:'PJ',doc:'00.000.000/0001-00',role:'Cliente',roleKey:'cliente',email:'juridico@atlas-equipamentos.test',phone:'(11) 0000-0101',owner:'Lívia Martins',ownerI:'LM',tags:['Societário','M&A'],last:'Hoje, 11:18',lastSub:'Reunião registrada',risk:'Baixo',riskKey:'low',next:'Revisar QSA em 22 jun',source:'CRM',status:'Ativo',origin:'Indicação',consent:true,quality:94,linkCount:8,groups:'Grupo Atlas Demo',summary:'Cliente empresarial com operação societária recorrente e relacionamento consolidado.',process:'0000000-00.2026.8.00.0000',contract:'Contrato de assessoria empresarial · DEMO-014',created:'12 mar 2024 · 09:44',updated:'19 jun 2026 · 14:32'},
 {id:2,name:'Horizonte Energia Renovável Ltda.',initials:'HE',kind:'PJ',doc:'00.000.000/0001-00',role:'Prospect',roleKey:'prospect',email:'contato@horizonte-energia.test',phone:'(11) 0000-0202',owner:'Caio Freitas',ownerI:'CF',tags:['Ambiental','CRM'],last:'Ontem, 16:42',lastSub:'E-mail recebido',risk:'Médio',riskKey:'medium',next:'Validar grupo econômico',source:'Importação',status:'Em qualificação',origin:'Evento',consent:false,quality:71,linkCount:3,groups:'Horizonte Participações Demo',summary:'Prospect em qualificação; há homônimo no cadastro de parte adversa e vínculo societário a validar.',process:'Nenhum processo vinculado',contract:'Proposta comercial · PRO-028',created:'11 jun 2026 · 15:07',updated:'18 jun 2026 · 16:42'},
 {id:3,name:'Marina Costa Exemplo',initials:'MC',kind:'PF',doc:'000.000.000-00',role:'Contato-chave',roleKey:'contato',email:'marina.costa@exemplo.test',phone:'(11) 00000-0303',owner:'Lívia Martins',ownerI:'LM',tags:['Diretoria','LGPD'],last:'17 jun, 09:10',lastSub:'Consentimento revisto',risk:'Baixo',riskKey:'low',next:'Renovar opt-in em 30 dias',source:'Portal',status:'Ativo',origin:'Portal do cliente',consent:true,quality:91,linkCount:5,groups:'Atlas Equipamentos Ltda.',summary:'Diretora e contato-chave da Atlas Equipamentos, com consentimentos de comunicação registrados.',process:'0000000-00.2026.8.00.0000',contract:'Vínculo por representação',created:'03 abr 2025 · 10:13',updated:'17 jun 2026 · 09:10'},
 {id:4,name:'Rafael Nogueira Demo',initials:'RN',kind:'PF',doc:'000.000.000-00',role:'Parte adversa',roleKey:'adverso',email:'rafael.nogueira@demo.test',phone:'(11) 00000-0404',owner:'Núcleo Contencioso',ownerI:'NC',tags:['Adverso','Restrito'],last:'14 jun, 13:05',lastSub:'Movimentação vinculada',risk:'Alto',riskKey:'high',next:'Aprovação do sócio',source:'Processos',status:'Restrito',origin:'Cadastro processual',consent:false,quality:83,linkCount:4,groups:'Sem grupo identificado',summary:'Parte adversa vinculada a contencioso empresarial. Acesso e comunicação externa são restritos.',process:'0000000-00.2026.8.00.0001',contract:'Nenhum contrato',created:'02 fev 2026 · 13:20',updated:'14 jun 2026 · 13:05'},
 {id:5,name:'Vértice Tecnologia Demo S.A.',initials:'VT',kind:'PJ',doc:'00.000.000/0001-00',role:'Parceiro',roleKey:'parceiro',email:'parcerias@vertice-tecnologia.test',phone:'(11) 0000-0505',owner:'Caio Freitas',ownerI:'CF',tags:['Digital','Parceiro'],last:'12 jun, 17:28',lastSub:'Nota interna',risk:'Baixo',riskKey:'low',next:'Atualizar NDA em julho',source:'CRM',status:'Ativo',origin:'Parceria',consent:true,quality:88,linkCount:6,groups:'Grupo Vértice Demo',summary:'Parceiro de tecnologia e fornecedor homologado para projetos digitais demonstrativos.',process:'Nenhum processo vinculado',contract:'NDA bilateral · NDA-009',created:'22 ago 2024 · 11:31',updated:'12 jun 2026 · 17:28'},
 {id:6,name:'Grupo Aurora Participações Exemplo Ltda.',initials:'GA',kind:'PJ',doc:'00.000.000/0001-00',role:'Grupo econômico',roleKey:'grupo',email:'societario@grupo-aurora.test',phone:'(11) 0000-0606',owner:'Lívia Martins',ownerI:'LM',tags:['Holding','Sucessões'],last:'09 jun, 10:54',lastSub:'Estrutura atualizada',risk:'Pendente',riskKey:'pending',next:'Aguardar enriquecimento',source:'Planilha',status:'Revisão pendente',origin:'Migração assistida',consent:true,quality:62,linkCount:12,groups:'4 empresas · 7 pessoas',summary:'Holding demonstrativa em saneamento cadastral; estrutura societária aguarda validação humana.',process:'Nenhum processo vinculado',contract:'Planejamento sucessório · DEMO-021',created:'29 mai 2026 · 08:17',updated:'09 jun 2026 · 10:54'},
 {id:7,name:'Bianca Lopes Teste',initials:'BL',kind:'PF',doc:'000.000.000-00',role:'Prospect',roleKey:'prospect',email:'bianca.lopes@teste.test',phone:'(11) 00000-0707',owner:'Marina Rocha',ownerI:'MR',tags:['Trabalhista','Lead'],last:'06 jun, 15:33',lastSub:'Ligação não atendida',risk:'Baixo',riskKey:'low',next:'Novo contato em 20 jun',source:'Formulário',status:'Em contato',origin:'Site institucional',consent:true,quality:79,linkCount:1,groups:'Sem vínculo societário',summary:'Prospect de empresa familiar em triagem trabalhista e empresarial.',process:'Nenhum processo vinculado',contract:'Nenhum contrato',created:'05 jun 2026 · 12:06',updated:'06 jun 2026 · 15:33'},
 {id:8,name:'Nexo Logística Fictícia Ltda.',initials:'NL',kind:'PJ',doc:'00.000.000/0001-00',role:'Cliente',roleKey:'cliente',email:'legal@nexo-logistica.test',phone:'(11) 0000-0808',owner:'Marina Rocha',ownerI:'MR',tags:['Contratos','Tributário'],last:'02 jun, 18:04',lastSub:'Documento enviado',risk:'Médio',riskKey:'medium',next:'Checar coligada em 21 jun',source:'Integração',status:'Ativo',origin:'ERP demonstrativo',consent:true,quality:86,linkCount:9,groups:'Nexo Serviços Demo Ltda.',summary:'Cliente de contratos e tributário; coligada recém-identificada requer nova checagem de conflito.',process:'0000000-00.2026.8.00.0002',contract:'Assessoria recorrente · DEMO-031',created:'08 set 2025 · 17:44',updated:'02 jun 2026 · 18:04'}
];

let selectedPerson = people[0], selectedIds = new Set(), currentView = 'all', currentState = 'data', timerSeconds = 0, timerRunning = false, timerInterval, wizardStep = 1;

function riskClass(p){ return p.riskKey==='medium'?'medium':p.riskKey==='high'?'high':p.riskKey==='pending'?'pending':''; }
function filteredPeople(){
  const q = ($('#peopleSearch')?.value || '').trim().toLowerCase();
  return people.filter(p=>{
    const viewOK = currentView==='all' ||
      (currentView==='cliente' && p.roleKey==='cliente') ||
      (currentView==='prospect' && p.roleKey==='prospect') ||
      (currentView==='adverso' && p.roleKey==='adverso') ||
      (currentView==='conflict' && ['medium','high','pending'].includes(p.riskKey)) ||
      (currentView==='consent' && !p.consent);
    const hay = [p.name,p.doc,p.role,p.email,p.phone,p.owner,p.tags.join(' '),p.groups,p.source,p.status].join(' ').toLowerCase();
    return viewOK && (!q || hay.includes(q));
  });
}

function renderRows(){
  const tbody = $('#peopleRows');
  const list = filteredPeople();
  tbody.innerHTML = list.map(p=>`
    <tr data-id="${p.id}" class="${p.id===selectedPerson.id?'selected':''}" tabindex="0">
      <td><input class="check row-check" type="checkbox" data-id="${p.id}" ${selectedIds.has(p.id)?'checked':''} aria-label="Selecionar ${escapeHTML(p.name)}"></td>
      <td><div class="person-cell"><div class="person-avatar ${p.kind==='PF'?'pf':''}">${p.initials}</div><div class="person-main"><div class="person-name">${escapeHTML(p.name)}</div><div class="person-sub"><span class="type">${p.kind}</span><span>${escapeHTML(p.doc)}</span><span>· ${escapeHTML(p.status)}</span></div></div></div></td>
      <td><span class="role">${escapeHTML(p.role)}</span></td>
      <td><div class="contact">${escapeHTML(p.email)}<br>${escapeHTML(p.phone)}</div></td>
      <td><div class="owner"><span class="mini-avatar">${p.ownerI}</span><span>${escapeHTML(p.owner)}</span></div></td>
      <td><div class="tagset">${p.tags.map(t=>`<span class="tag">${escapeHTML(t)}</span>`).join('')}</div></td>
      <td><div class="date-cell"><b>${escapeHTML(p.last)}</b>${escapeHTML(p.lastSub)}</div></td>
      <td><span class="risk ${riskClass(p)}"><i></i>${escapeHTML(p.risk)}</span><div class="person-sub">${escapeHTML(p.next)}</div></td>
      <td><div class="date-cell"><b>${escapeHTML(p.source)}</b>${escapeHTML(p.origin)}</div></td>
      <td><div class="row-actions"><button class="kebab row-more" data-id="${p.id}" aria-label="Mais ações para ${escapeHTML(p.name)}">${icon('more')}</button></div></td>
    </tr>`).join('');
  $('#resultText').textContent = list.length ? `1–${list.length} de ${currentView==='all'?'842':list.length} registros` : 'Nenhum registro nesta visualização';
  updateBatch();
  if(!list.length && currentState==='data') showTableState('noresults');
}

function summaryPane(p){
 return `<div class="context-callout"><div class="label">Próxima ação recomendada</div><p>${escapeHTML(p.next)}. Recomendação baseada em vínculos e atualização cadastral; nenhuma ação será executada sem confirmação.</p></div>
 <div class="kv"><span>Status</span><strong><span class="badge ${p.status==='Restrito'?'red':'green'}">${escapeHTML(p.status)}</span></strong></div>
 <div class="kv"><span>Papel principal</span><strong>${escapeHTML(p.role)}</strong></div>
 <div class="kv"><span>Responsável</span><strong>${escapeHTML(p.owner)}</strong></div>
 <div class="kv"><span>Grupo / vínculo</span><strong>${escapeHTML(p.groups)}</strong></div>
 <div class="kv"><span>Qualidade cadastral</span><strong>${p.quality}%</strong></div>
 <div class="kv"><span>Origem do dado</span><strong>${escapeHTML(p.source)} · ${escapeHTML(p.origin)}</strong></div>
 <div class="section-title">Operação rápida</div>
 <div class="preview-actions">
   <button class="btn sm" data-panel="detail">${icon('userico')}Abrir ficha</button>
   <button class="btn sm" data-panel="message">${icon('mail')}Mensagem</button>
   <button class="btn sm" data-panel="conflict">${icon('shield')}Conflito</button>
   <button class="btn sm" data-panel="linkprocess">${icon('link')}Vincular</button>
 </div>
 <div class="section-title">Contexto relacional</div>
 <div class="info-box"><header>${icon('spark')}<b>Síntese assistiva</b><span class="badge purple">IA</span></header><p>${escapeHTML(p.summary)}</p></div>`;
}
function linksPane(p){
 return `<div class="link-card"><header>${icon('building')}<b>Vínculo principal</b><span class="badge blue">${p.linkCount} vínculos</span></header><p>${escapeHTML(p.groups)} · relação validada por ${escapeHTML(p.owner)}.</p></div>
 <div class="link-card"><header>${icon('folder')}<b>Processo</b></header><p>${escapeHTML(p.process)}</p></div>
 <div class="link-card"><header>${icon('file')}<b>Contrato / instrumento</b></header><p>${escapeHTML(p.contract)}</p></div>
 <div class="link-card"><header>${icon('people')}<b>Partes relacionadas</b></header><p>${p.kind==='PJ'?'2 administradores, 1 controladora e 3 contatos demonstrativos':'1 empresa representada e 2 contatos relacionados'}.</p></div>
 <button class="btn sm" data-panel="linkprocess">${icon('plus')}Novo vínculo rastreado</button>`;
}
function consentsPane(p){
 return `<div class="info-box blue"><header>${icon('shield')}<b>Base legal e preferências</b></header><p>Alterações de consentimento exigem justificativa, permissão adequada e registro de auditoria.</p></div>
 <div class="consent-row"><div class="consent-copy"><b>Comunicação operacional</b><span>${p.consent?'Consentimento válido até 30 jun 2027':'Pendente de validação'}</span></div><span class="switch ${p.consent?'on':''}"></span></div>
 <div class="consent-row"><div class="consent-copy"><b>Comunicados institucionais</b><span>Origem: portal demonstrativo</span></div><span class="switch ${p.consent?'on':''}"></span></div>
 <div class="consent-row"><div class="consent-copy"><b>Compartilhamento com parceiros</b><span>Não autorizado</span></div><span class="switch"></span></div>
 <div class="section-title">Auditoria do consentimento</div>
 <div class="audit-box"><div class="audit-item"><span>Fonte</span><strong>Portal / CRM</strong></div><div class="audit-item"><span>Última revisão</span><strong>${escapeHTML(p.updated)}</strong></div><div class="audit-item"><span>Permissão</span><strong>Gestor de relacionamento</strong></div><div class="audit-item"><span>Registro</span><strong>AUD-CNS-${String(p.id).padStart(4,'0')}</strong></div></div>`;
}
function historyPane(p){
 return `<div class="timeline">
 <div class="event"><b>Cadastro atualizado</b><p>Campos de relacionamento e origem revisados por ${escapeHTML(p.owner)}.</p><time>${escapeHTML(p.updated)}</time></div>
 <div class="event"><b>${escapeHTML(p.lastSub)}</b><p>Interação vinculada à pessoa e preservada na linha do tempo.</p><time>${escapeHTML(p.last)}</time></div>
 <div class="event"><b>Checagem de conflito registrada</b><p>Escopo: nomes, documentos, grupos e partes relacionadas.</p><time>28 mai 2026 · 10:12</time></div>
 <div class="event"><b>Registro criado</b><p>Origem: ${escapeHTML(p.source)} · ${escapeHTML(p.origin)}.</p><time>${escapeHTML(p.created)}</time></div>
 </div>`;
}
function renderPreview(tab='summary'){
  const p = selectedPerson;
  $('#previewName').textContent=p.name; $('#previewDoc').textContent=`${p.kind} · ${p.doc}`; $('#previewAvatar').textContent=p.initials; $('#previewAvatar').className=`person-avatar ${p.kind==='PF'?'pf':''}`;
  $$('.preview-tab').forEach(b=>b.classList.toggle('active',b.dataset.previewTab===tab));
  $('#previewBody').innerHTML = tab==='links'?linksPane(p):tab==='consents'?consentsPane(p):tab==='history'?historyPane(p):summaryPane(p);
}

const stateMap = {
 loading:{icon:'refresh',title:'Atualizando a base relacional',text:'Conferindo cadastros, vínculos, permissões e índices de conflito.',html:`<div class="skeleton-list">${[1,2,3,4,5].map(()=>`<div class="sk-row"><i class="sk a"></i><i class="sk b"></i><i class="sk c"></i><i class="sk d"></i></div>`).join('')}</div>`},
 empty:{icon:'people',title:'A base ainda está vazia',text:'Comece criando uma pessoa ou importe uma fonte demonstrativa com validação antes de gravar.',actions:[['new','Nova pessoa'],['import','Importar com dry-run']]},
 noresults:{icon:'search',title:'Nenhum resultado para estes critérios',text:'A busca e os filtros não retornaram registros. Limpe a consulta ou ajuste a visualização salva.',actions:[['clear-search','Limpar busca'],['filters','Rever filtros']]},
 error:{icon:'alert',title:'Não foi possível atualizar a lista',text:'A última versão íntegra foi preservada. Tente novamente ou consulte o histórico técnico.',actions:[['retry','Tentar novamente'],['automations','Abrir diagnóstico']]},
 pending:{icon:'refresh',title:'Integração pendente',text:'O conector demonstrativo de enriquecimento aguarda nova autenticação. Nenhum dado foi alterado.',actions:[['import','Revisar integração'],['permission','Ver permissões']]},
 dryrun:{icon:'sliders',title:'Simulação pronta para revisão',text:'12 inclusões, 3 atualizações e 2 possíveis duplicidades. A aplicação depende de aprovação humana.',actions:[['import','Abrir dry-run'],['data','Voltar à lista']]},
 approval:{icon:'clock',title:'Aguardando aprovação do sócio',text:'A conversão de 3 prospects está suspensa por sinais de conflito e vínculo econômico.',actions:[['conflict','Revisar conflitos'],['data','Voltar à lista']]},
 permission:{icon:'lock',title:'Você não tem permissão para esta visualização',text:'Dados restritos de partes adversas exigem perfil Contencioso Sênior ou aprovação temporária.',actions:[['permission','Solicitar acesso'],['data','Voltar à lista']]}
};
function showTableState(key){
 currentState=key;
 const box=$('#tableState');
 if(key==='data'){box.classList.remove('visible');renderRows();return}
 const s=stateMap[key]||stateMap.error;
 if(s.html){box.innerHTML=s.html}
 else box.innerHTML=`<div class="state-card"><div class="state-icon">${icon(s.icon,'lg')}</div><h3>${s.title}</h3><p>${s.text}</p><div class="state-actions">${(s.actions||[]).map(([a,l],i)=>`<button class="btn sm ${i===0?'primary':''}" data-state-action="${a}">${l}</button>`).join('')}</div></div>`;
 box.classList.add('visible');
}
function updateBatch(){
 const n=selectedIds.size; $('#selectedCount').textContent=n; $('#batchbar').classList.toggle('visible',n>0); $('#checkAll').checked=n>0&&n===filteredPeople().length;
}
function selectPerson(id,openMobile=true){
 selectedPerson=people.find(p=>p.id===Number(id))||selectedPerson; renderRows(); renderPreview('summary');
 if(openMobile && matchMedia('(max-width:1050px)').matches) $('#preview').classList.add('mobile-open');
}
function auditBlock(code='AUD-OP-2026-0001'){
 return `<div class="audit-box"><div class="audit-item"><span>Fonte</span><strong>LegalOS · base demonstrativa</strong></div><div class="audit-item"><span>Vínculo</span><strong>${escapeHTML(selectedPerson.name)}</strong></div><div class="audit-item"><span>Permissão</span><strong>Sócio gestor · concedida</strong></div><div class="audit-item"><span>Auditoria</span><strong>${code}</strong></div></div>`;
}
function confirmRow(id,text){
 return `<div class="confirm-row"><input id="${id}" type="checkbox"><label for="${id}">${text}</label></div>`;
}
function personField(){
 return `<div class="field full"><label>Pessoa no contexto</label><select id="contextPerson">${people.map(p=>`<option value="${p.id}" ${p.id===selectedPerson.id?'selected':''}>${escapeHTML(p.name)} · ${p.kind}</option>`).join('')}</select><small>O vínculo selecionado acompanha a operação e a trilha de auditoria.</small></div>`;
}
function setSurface(mode='drawer'){
 const s=$('#operationSurface'); s.className=mode==='modal'?'modal':mode==='wide'?'modal wide':mode==='narrow'?'drawer narrow':'drawer';
}
function openOperation({title,subtitle='Contexto, permissão e auditoria preservados',mode='drawer',steps='',body='',foot=''}){
 setSurface(mode); $('#operationTitle').textContent=title; $('#operationSubtitle').textContent=subtitle; $('#operationSteps').innerHTML=steps; $('#operationBody').innerHTML=body; $('#operationFoot').innerHTML=foot;
 $('#operationOverlay').classList.add('open'); $('#operationOverlay').setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
 setTimeout(()=>$('#operationSurface button, #operationSurface input, #operationSurface select')?.focus(),30);
}
function closeOperation(){
 $('#operationOverlay').classList.remove('open'); $('#operationOverlay').setAttribute('aria-hidden','true'); document.body.style.overflow=''; wizardStep=1;
}
function baseFoot(primaryLabel,primaryOp,{danger=false,note='A ação será registrada na trilha de auditoria.'}={}){
 return `<span class="foot-note">${icon('shield')} ${note}</span><button class="btn" data-close-overlay>Cancelar</button><button class="btn ${danger?'danger':'primary'}" data-op="${primaryOp}">${primaryLabel}</button>`;
}

let newDraft={kind:'PJ',name:'',doc:'00.000.000/0001-00',role:'Cliente',email:'',phone:'',owner:'Lívia Martins',origin:'Cadastro manual',consent:true};

function wizardSteps(){
 return `<div class="steps">
   <span class="step ${wizardStep===1?'active':wizardStep>1?'done':''}"><i>${wizardStep>1?'✓':'1'}</i>Identificação</span><i class="step-line"></i>
   <span class="step ${wizardStep===2?'active':wizardStep>2?'done':''}"><i>${wizardStep>2?'✓':'2'}</i>Relacionamento</span><i class="step-line"></i>
   <span class="step ${wizardStep===3?'active':''}"><i>3</i>Revisão e conflito</span>
 </div>`;
}
function showNewWizard(){
 let body='',foot='';
 if(wizardStep===1){
   body=`<div class="radio-grid">
     <div class="choice ${newDraft.kind==='PF'?'active':''}" data-kind="PF">${icon('userico')}<b>Pessoa física</b><p>Contato, administrador, sócio, prospect ou parte relacionada.</p></div>
     <div class="choice ${newDraft.kind==='PJ'?'active':''}" data-kind="PJ">${icon('building')}<b>Pessoa jurídica</b><p>Cliente, prospect, parceiro, adverso ou entidade de grupo econômico.</p></div>
   </div>
   <div class="field-grid" style="margin-top:11px">
     <div class="field full"><label>Nome / razão social</label><input id="newName" value="${escapeHTML(newDraft.name)}" placeholder="${newDraft.kind==='PJ'?'Nova Empresa Demonstrativa Ltda.':'Nome Exemplo'}"></div>
     <div class="field"><label>${newDraft.kind==='PJ'?'CNPJ demonstrativo':'CPF demonstrativo'}</label><input id="newDoc" value="${escapeHTML(newDraft.doc)}"></div>
     <div class="field"><label>Papel inicial</label><select id="newRole"><option>Cliente</option><option>Prospect</option><option>Contato-chave</option><option>Parceiro</option><option>Parte adversa</option></select></div>
   </div>
   <div class="info-box blue"><header>${icon('shield')}<b>Checagem antes da conversão</b></header><p>Nome, documento e vínculos serão submetidos à checagem demonstrativa de conflitos antes de a pessoa ser convertida em cliente.</p></div>`;
   foot=baseFoot('Continuar','wizard-next');
 }else if(wizardStep===2){
   body=`<div class="field-grid">
     <div class="field"><label>E-mail demonstrativo</label><input id="newEmail" value="${escapeHTML(newDraft.email)}" placeholder="contato@nova-pessoa.test"></div>
     <div class="field"><label>Telefone fictício</label><input id="newPhone" value="${escapeHTML(newDraft.phone)}" placeholder="(11) 00000-0000"></div>
     <div class="field"><label>Responsável</label><select id="newOwner"><option>Lívia Martins</option><option>Caio Freitas</option><option>Marina Rocha</option><option>Núcleo Contencioso</option></select></div>
     <div class="field"><label>Origem</label><select id="newOrigin"><option>Cadastro manual</option><option>Indicação</option><option>Portal do cliente</option><option>Evento</option><option>Importação assistida</option></select></div>
     <div class="field full"><label>Tags iniciais</label><input id="newTags" value="Empresarial, Triagem" placeholder="Ex.: Societário, Cliente estratégico"></div>
   </div>
   <div class="toggle-list" style="margin-top:11px">
     <label class="toggle-row"><div><b>Consentimento de comunicação operacional</b><small>Registra a base, a finalidade e a origem do aceite.</small></div><input id="newConsent" type="checkbox" ${newDraft.consent?'checked':''}></label>
     <label class="toggle-row"><div><b>Criar tarefa de saneamento cadastral</b><small>Responsável revisa documentos e vínculos após o cadastro.</small></div><input id="newTask" type="checkbox" checked></label>
   </div>`;
   foot=`<span class="foot-note">${icon('shield')} Dados demonstrativos e trilha rastreável.</span><button class="btn" data-op="wizard-prev">Voltar</button><button class="btn primary" data-op="wizard-next">Revisar</button>`;
 }else{
   body=`<div class="result-score"><div class="score-ring" style="background:conic-gradient(var(--green) 0 84%,#223147 84%)"><b>84</b></div><div class="result-copy"><h4>Pré-checagem concluída</h4><p>Nenhuma coincidência exata. Uma similaridade nominal baixa exige ciência humana, sem bloqueio automático.</p></div></div>
   <div class="info-box yellow"><header>${icon('alert')}<b>Similaridade nominal de baixa confiança</b><span class="badge yellow">Revisar</span></header><p>“Nova Empresa Demo” aparece em uma nota histórica sem documento vinculado. Fonte: índice interno demonstrativo, confiança 28%.</p></div>
   <div class="kv"><span>Identificação</span><strong>${escapeHTML(newDraft.name||'Nova Pessoa Demonstrativa')}</strong></div>
   <div class="kv"><span>Documento</span><strong>${escapeHTML(newDraft.doc)}</strong></div>
   <div class="kv"><span>Papel / responsável</span><strong>${escapeHTML(newDraft.role)} · ${escapeHTML(newDraft.owner)}</strong></div>
   <div class="kv"><span>Contato</span><strong>${escapeHTML(newDraft.email||'contato@nova-pessoa.test')}</strong></div>
   ${auditBlock('AUD-NOV-2026-0042')}
   ${confirmRow('confirmNew','Revisei a identificação, a similaridade encontrada e confirmo a criação deste registro demonstrativo.')}
   `;
   foot=`<span class="foot-note">${icon('shield')} A decisão humana ficará vinculada ao registro.</span><button class="btn" data-op="wizard-prev">Voltar</button><button class="btn gold" data-op="create-person" disabled id="createPersonBtn">Criar pessoa</button>`;
 }
 openOperation({title:'Nova pessoa',subtitle:'Cadastro guiado com checagem de conflito antes da conversão',mode:'drawer',steps:wizardSteps(),body,foot});
}
function showImport(){
 openOperation({
  title:'Importar e enriquecer CPF/CNPJ',subtitle:'Simulação obrigatória antes de qualquer alteração',mode:'drawer',
  body:`<div class="field-grid">${personField()}
   <div class="field"><label>Fonte demonstrativa</label><select id="importSource"><option>Conector cadastral sandbox</option><option>Planilha de migração</option><option>CRM demonstrativo</option></select></div>
   <div class="field"><label>Escopo</label><select><option>Identificação + QSA</option><option>Somente contatos</option><option>Grupo econômico completo</option></select></div>
   <div class="field full"><label>Documento para consulta</label><input value="${escapeHTML(selectedPerson.doc)}"><small>Nenhuma chamada externa real será realizada.</small></div>
  </div>
  <div class="info-box blue"><header>${icon('sliders')}<b>Política de dry-run</b><span class="badge blue">Obrigatório</span></header><p>O LegalOS compara fonte, valor atual, valor proposto, confiança e impacto. Só grava após aprovação explícita.</p></div>
  <div id="enrichStatus"></div>${auditBlock('AUD-ENR-2026-0118')}`,
  foot:baseFoot('Executar dry-run','run-enrich',{note:'Nenhum dado será gravado nesta etapa.'})
 });
}
function showConflict(){
 openOperation({
  title:'Checagem de conflito',subtitle:'Busca por pessoa, documentos, grupos e vínculos indiretos',mode:'drawer',
  body:`<div class="field-grid">${personField()}
   <div class="field"><label>Profundidade</label><select id="conflictDepth"><option>Completa — 3 níveis de vínculo</option><option>Padrão — 2 níveis</option><option>Rápida — nomes e documentos</option></select></div>
   <div class="field"><label>Finalidade</label><select><option>Conversão de prospect</option><option>Novo processo</option><option>Novo contrato</option><option>Revisão periódica</option></select></div>
  </div>
  <div class="toggle-list" style="margin-top:10px">
   <label class="toggle-row"><div><b>Processos e partes relacionadas</b><small>Inclui polos, representantes e partes históricas.</small></div><input type="checkbox" checked></label>
   <label class="toggle-row"><div><b>Contratos e grupos econômicos</b><small>Inclui controladoras, coligadas e administradores.</small></div><input type="checkbox" checked></label>
   <label class="toggle-row"><div><b>Notas restritas autorizadas</b><small>Leitura condicionada ao perfil Sócio gestor.</small></div><input type="checkbox" checked></label>
  </div>
  <div id="conflictStatus"></div>${auditBlock('AUD-CFL-2026-0207')}`,
  foot:baseFoot('Iniciar checagem','run-conflict',{note:'Resultado assistivo; decisão final sempre humana.'})
 });
}
function showMessage(){
 openOperation({
  title:'Enviar mensagem',subtitle:'Comunicação externa com revisão obrigatória',mode:'modal',
  body:`<div class="field-grid">${personField()}
   <div class="field"><label>Canal</label><select id="messageChannel"><option>E-mail</option><option>Portal do cliente</option><option>WhatsApp sandbox</option></select></div>
   <div class="field"><label>Modelo</label><select><option>Solicitação de documentos</option><option>Atualização cadastral</option><option>Agendamento de reunião</option></select></div>
   <div class="field full"><label>Assunto</label><input id="messageSubject" value="Atualização cadastral — ambiente demonstrativo"></div>
   <div class="field full"><label>Mensagem</label><textarea id="messageText">Olá, esta é uma mensagem demonstrativa do LegalOS para validação de dados cadastrais. Nenhuma informação real está sendo utilizada.</textarea></div>
  </div>
  <div class="info-box yellow"><header>${icon('send')}<b>Ação externa</b><span class="badge yellow">Revisão humana</span></header><p>O conteúdo, destinatário, canal, consentimento e vínculo serão exibidos novamente antes do envio simulado.</p></div>
  ${auditBlock('AUD-MSG-2026-0314')}`,
  foot:baseFoot('Revisar envio','review-message',{note:'O envio não acontece nesta primeira etapa.'})
 });
}

function showLinkProcess(){
 openOperation({
  title:'Vincular processo',subtitle:'Relação processual com papel, fonte e vigência',mode:'modal',
  body:`<div class="field-grid">${personField()}
   <div class="field full"><label>Processo demonstrativo</label><select id="linkCase"><option>0000000-00.2026.8.00.0000 · Operação Atlas Demo</option><option>0000000-00.2026.8.00.0001 · Contencioso empresarial</option><option>0000000-00.2026.8.00.0002 · Revisão contratual Nexo</option></select></div>
   <div class="field"><label>Papel no processo</label><select id="linkRole"><option>Cliente</option><option>Representante</option><option>Parte adversa</option><option>Contato-chave</option><option>Terceiro relacionado</option></select></div>
   <div class="field"><label>Status do vínculo</label><select><option>Ativo</option><option>Em validação</option><option>Histórico</option></select></div>
   <div class="field full"><label>Justificativa</label><textarea id="linkReason">Vínculo demonstrativo criado após revisão do cadastro e do contexto processual.</textarea></div>
  </div>
  <div class="info-box blue"><header>${icon('link')}<b>Integridade relacional</b></header><p>A checagem de conflito será reavaliada com o novo papel antes da gravação.</p></div>
  ${auditBlock('AUD-VNC-2026-0412')}`,
  foot:baseFoot('Revisar vínculo','review-link',{note:'O vínculo ainda não será criado.'})
 });
}
function showExport(){
 const count=selectedIds.size || filteredPeople().length;
 openOperation({
  title:'Exportar dossiê de pessoas',subtitle:'Escopo, proteção e rastreabilidade antes da geração',mode:'drawer',
  body:`<div class="field-grid">
   <div class="field"><label>Escopo</label><select id="exportScope"><option>${selectedIds.size?`${selectedIds.size} pessoas selecionadas`:'Visualização atual'}</option><option>Somente ${escapeHTML(selectedPerson.name)}</option><option>Todos os 842 registros — restrito</option></select></div>
   <div class="field"><label>Formato</label><select><option>PDF + índice JSON</option><option>Planilha CSV</option><option>Pacote ZIP auditável</option></select></div>
  </div>
  <div class="section-title">Conteúdo do dossiê</div>
  <div class="toggle-list">
   <label class="toggle-row"><div><b>Identificação e contatos</b><small>Dados mascarados e origem de cada campo.</small></div><input type="checkbox" checked></label>
   <label class="toggle-row"><div><b>Vínculos, processos e contratos</b><small>Inclui papéis e status relacionais.</small></div><input type="checkbox" checked></label>
   <label class="toggle-row"><div><b>Conflitos e decisões humanas</b><small>Inclui somente o nível permitido.</small></div><input type="checkbox" checked></label>
   <label class="toggle-row"><div><b>Consentimentos e auditoria</b><small>Base legal, origem, vigência e alterações.</small></div><input type="checkbox" checked></label>
  </div>
  <div class="info-box red"><header>${icon('lock')}<b>Exportação sensível</b><span class="badge red">Confirmação exigida</span></header><p>${count} registro(s) entrarão no dry-run. Dados restritos serão omitidos conforme a permissão ativa.</p></div>
  <div id="exportStatus"></div>${auditBlock('AUD-EXP-2026-0526')}`,
  foot:baseFoot('Simular exportação','run-export',{note:'O arquivo ainda não será gerado.'})
 });
}
function showFilters(){
 openOperation({
  title:'Filtros avançados',subtitle:'Refine pessoas por relação, risco e qualidade cadastral',mode:'narrow',
  body:`<div class="field-grid">
   <div class="field"><label>Tipo de pessoa</label><select><option>PF ou PJ</option><option>Pessoa física</option><option>Pessoa jurídica</option></select></div>
   <div class="field"><label>Papel</label><select id="filterRole"><option value="all">Todos</option><option value="cliente">Cliente</option><option value="prospect">Prospect</option><option value="adverso">Parte adversa</option></select></div>
   <div class="field"><label>Risco de conflito</label><select><option>Todos</option><option>Alto ou médio</option><option>Pendente</option><option>Baixo</option></select></div>
   <div class="field"><label>Responsável</label><select><option>Todos</option><option>Lívia Martins</option><option>Caio Freitas</option><option>Marina Rocha</option></select></div>
   <div class="field"><label>Consentimento</label><select><option>Qualquer status</option><option>Válido</option><option>Pendente</option><option>Expirando</option></select></div>
   <div class="field"><label>Atualização</label><select><option>Últimos 90 dias</option><option>Últimos 30 dias</option><option>Há mais de 180 dias</option></select></div>
   <div class="field full"><label>Tags ou vínculo</label><input value="Empresarial" placeholder="Digite uma tag, empresa ou grupo"></div>
  </div>
  <div class="info-box blue"><header>${icon('filter')}<b>Prévia do filtro</b></header><p>Estimativa demonstrativa: 126 registros. A lista só será atualizada ao aplicar.</p></div>`,
  foot:`<span class="foot-note">${icon('filter')} Visualização atual preservada.</span><button class="btn" data-op="clear-filters">Limpar</button><button class="btn primary" data-op="apply-filters">Aplicar filtros</button>`
 });
}
function showColumns(){
 openOperation({
  title:'Configurar tabela',subtitle:'Colunas, densidade e ordem da visualização',mode:'modal',
  body:`<div class="toggle-list">
   ${['Pessoa e documento','Papel no escritório','Contato principal','Responsável','Tags','Último contato','Risco e próxima ação','Origem do dado'].map((x,i)=>`<label class="toggle-row"><div><b>${x}</b><small>${i<2?'Coluna fixa da operação':'Visível nesta visualização salva'}</small></div><input type="checkbox" ${i<8?'checked':''} ${i<2?'disabled':''}></label>`).join('')}
  </div>
  <div class="field-grid" style="margin-top:10px"><div class="field"><label>Densidade</label><select><option>Compacta operacional</option><option>Confortável</option></select></div><div class="field"><label>Ordenação</label><select><option>Atualização mais recente</option><option>Nome A–Z</option><option>Risco de conflito</option></select></div></div>
  <div class="scan-log">[simulação] 8 colunas visíveis\n[layout] largura estimada: 1.010 px\n[mobile] conversão automática para cards\n[permissão] sem campos restritos adicionais\n[resultado] configuração válida para salvar</div>
  ${confirmRow('confirmColumns','Revisei a prévia, a adaptação mobile e confirmo esta configuração para minha visualização.')}`,
  foot:`<span class="foot-note">${icon('sliders')} Preferência pessoal · registro CFG-TBL-008.</span><button class="btn" data-close-overlay>Cancelar</button><button class="btn primary" id="saveColumnsBtn" data-op="save-columns" disabled>Salvar configuração</button>`
 });
}
function showSaveView(){
 openOperation({
  title:'Salvar visualização',subtitle:'Filtros, colunas e acesso compartilhado',mode:'modal',
  body:`<div class="field-grid">
   <div class="field full"><label>Nome da visualização</label><input id="viewName" value="Pessoas — revisão de relacionamento"></div>
   <div class="field"><label>Visibilidade</label><select><option>Somente eu</option><option>Equipe Pessoas e CRM</option><option>Todo o escritório</option></select></div>
   <div class="field"><label>Atualização padrão</label><select><option>Mais recente primeiro</option><option>Risco primeiro</option></select></div>
  </div>
  <div class="info-box"><header>${icon('filter')}<b>Conteúdo salvo</b></header><p>3 filtros ativos, 8 colunas, densidade compacta e ordenação por última atualização.</p></div>
  ${auditBlock('AUD-VIS-2026-0610')}
  ${confirmRow('confirmView','Confirmo que esta visualização não expõe informações além das permissões de seus destinatários.')}`,
  foot:`<span class="foot-note">${icon('lock')} Acesso recalculado por usuário.</span><button class="btn" data-close-overlay>Cancelar</button><button class="btn primary" id="saveViewBtn" data-op="save-view" disabled>Salvar visualização</button>`
 });
}
function showStates(){
 openOperation({
  title:'Estados operacionais',subtitle:'Simule respostas reais da lista sem alterar dados',mode:'modal',
  body:`<div class="info-box blue"><header>${icon('sliders')}<b>Simulador de estados</b></header><p>Use os cenários para validar carregamento, contingência, aprovação, integração e permissão.</p></div>
  <div class="radio-grid">
   ${[
    ['loading','Carregando','Skeleton com atualização em curso'],
    ['empty','Base vazia','Primeiro uso do módulo'],
    ['noresults','Filtro sem resultado','Consulta sem correspondência'],
    ['error','Erro recuperável','Última versão preservada'],
    ['pending','Integração pendente','Conector exige atenção'],
    ['dryrun','Dry-run','Mudanças aguardam revisão'],
    ['approval','Aguardando aprovação','Decisão do sócio pendente'],
    ['permission','Sem permissão','Dados restritos protegidos']
   ].map(([k,t,d])=>`<button class="choice" data-preview-state="${k}"><b>${t}</b><p>${d}</p></button>`).join('')}
  </div>`,
  foot:`<span class="foot-note">${icon('shield')} Apenas apresentação; nenhuma gravação.</span><button class="btn" data-preview-state="data">Restaurar lista</button>`
 });
}
function showBulkTag(){
 const names=[...selectedIds].map(id=>people.find(p=>p.id===id)?.name).filter(Boolean);
 openOperation({
  title:'Aplicar tag em lote',subtitle:`${selectedIds.size} pessoas selecionadas`,mode:'modal',
  body:`<div class="field-grid"><div class="field full"><label>Nova tag</label><input id="bulkTagName" value="Revisão 2026"></div><div class="field full"><label>Justificativa</label><textarea>Classificação demonstrativa para revisão periódica de relacionamento.</textarea></div></div>
  <div class="info-box blue"><header>${icon('people')}<b>Escopo</b></header><p>${escapeHTML(names.slice(0,3).join(', '))}${names.length>3?` e mais ${names.length-3}`:''}.</p></div>
  ${auditBlock('AUD-LOT-2026-0719')}
  ${confirmRow('confirmBulk','Revisei o escopo e confirmo a aplicação da tag aos registros selecionados.')}`,
  foot:`<span class="foot-note">${icon('history')} Operação reversível e auditada.</span><button class="btn" data-close-overlay>Cancelar</button><button class="btn primary" id="applyBulkBtn" data-op="apply-bulk-tag" disabled>Aplicar tag</button>`
 });
}
function detailPane(tab){
 const p=selectedPerson;
 const tabs=`<div class="viewbar" style="margin:-14px -14px 12px"><button class="view-tab ${tab==='identity'?'active':''}" data-detail-tab="identity">Identificação</button><button class="view-tab ${tab==='links'?'active':''}" data-detail-tab="links">Vínculos</button><button class="view-tab ${tab==='docs'?'active':''}" data-detail-tab="docs">Documentos</button><button class="view-tab ${tab==='audit'?'active':''}" data-detail-tab="audit">Auditoria</button></div>`;
 if(tab==='links') return tabs+linksPane(p)+`<div class="section-title">Mapa de relacionamento</div><div class="info-box purple"><header>${icon('spark')}<b>Leitura assistiva</b></header><p>${escapeHTML(p.name)} conecta-se a ${p.linkCount} objetos. A visualização não substitui a revisão dos documentos-fonte.</p></div>`;
 if(tab==='docs') return tabs+`<div class="link-card"><header>${icon('file')}<b>Cartão cadastral demonstrativo.pdf</b><span class="badge green">Validado</span></header><p>Fonte: portal · hash DEMO-4F82 · acesso interno.</p></div><div class="link-card"><header>${icon('file')}<b>Instrumento de representação.pdf</b><span class="badge yellow">Revisar em 30 dias</span></header><p>Vinculado a ${escapeHTML(p.contract)}.</p></div><div class="link-card"><header>${icon('file')}<b>Comprovante de consentimento.json</b><span class="badge blue">Auditável</span></header><p>Registro técnico sem dados reais.</p></div>`;
 if(tab==='audit') return tabs+historyPane(p)+auditBlock(`AUD-FCH-2026-${String(p.id).padStart(4,'0')}`);
 return tabs+`<div class="field-grid"><div class="field"><label>Nome / razão social</label><input value="${escapeHTML(p.name)}" readonly></div><div class="field"><label>Documento mascarado</label><input value="${escapeHTML(p.doc)}" readonly></div><div class="field"><label>E-mail</label><input value="${escapeHTML(p.email)}" readonly></div><div class="field"><label>Telefone</label><input value="${escapeHTML(p.phone)}" readonly></div><div class="field"><label>Papel</label><input value="${escapeHTML(p.role)}" readonly></div><div class="field"><label>Status</label><input value="${escapeHTML(p.status)}" readonly></div></div><div class="info-box"><header>${icon('shield')}<b>Origem e integridade</b></header><p>${escapeHTML(p.source)} · ${escapeHTML(p.origin)} · qualidade cadastral ${p.quality}%.</p></div>`;
}
function showDetail(tab='identity'){
 openOperation({
  title:selectedPerson.name,subtitle:`${selectedPerson.kind} · ${selectedPerson.doc} · ficha relacional`,mode:'drawer',
  body:detailPane(tab),
  foot:`<span class="foot-note">${icon('history')} Atualizado em ${escapeHTML(selectedPerson.updated)}.</span><button class="btn" data-panel="message">${icon('mail')}Mensagem</button><button class="btn primary" data-panel="conflict">${icon('shield')}Checar conflito</button>`
 });
}

function showAI(){
 const p=selectedPerson;
 openOperation({
  title:'IA contextual · Pessoas',subtitle:'Sugestões assistivas, explicáveis e sem execução autônoma',mode:'narrow',
  body:`<div class="permission-box">${icon('spark','lg')}<div><b>Contexto permitido</b><p>Lista de pessoas, vínculos visíveis e metadados. Notas restritas não foram incluídas.</p></div></div>
  <div class="section-title">Sinais para ${escapeHTML(p.name)}</div>
  <article class="ai-suggestion"><header>${icon('shield')}<h4>Revisar conflito por novo vínculo</h4><span class="badge yellow">Média prioridade</span></header><p>${p.riskKey==='low'?'Uma atualização de grupo econômico pode alterar o escopo da última checagem.':'Há risco '+escapeHTML(p.risk).toLowerCase()+' ou pendência já registrada.'}</p><div class="ai-meta"><span>Fonte: vínculos + auditoria</span><span>Confiança: 82%</span><span>Sem ação automática</span></div><button class="btn sm" data-panel="conflict" style="margin-top:8px">Abrir checagem</button></article>
  <article class="ai-suggestion"><header>${icon('refresh')}<h4>Saneamento cadastral sugerido</h4><span class="badge blue">${p.quality}% completo</span></header><p>Comparar contatos, grupo econômico e documentos demonstrativos em dry-run.</p><div class="ai-meta"><span>Fonte: qualidade cadastral</span><span>Permissão: concedida</span></div><button class="btn sm" data-panel="import" style="margin-top:8px">Preparar dry-run</button></article>
  <article class="ai-suggestion"><header>${icon('file')}<h4>Rascunhar nota de relacionamento</h4><span class="badge purple">Rascunho</span></header><p>Cria uma nota privada a partir do histórico visível; o texto precisa de revisão humana antes de salvar.</p><div class="ai-meta"><span>Fonte: 4 eventos</span><span>Modelo: assistivo</span></div><button class="btn sm" data-op="ai-draft" style="margin-top:8px">Gerar rascunho</button></article>
  ${auditBlock('AUD-IA-2026-0806')}`,
  foot:`<span class="foot-note">${icon('lock')} Nenhuma sugestão é executada automaticamente.</span><button class="btn" data-close-overlay>Fechar</button>`
 });
}
function showNotifications(){
 openOperation({
  title:'Notificações',subtitle:'Eventos operacionais que exigem contexto ou decisão',mode:'narrow',
  body:`<div class="link-card"><header>${icon('alert')}<b>3 conversões aguardam aprovação</b><span class="badge yellow">Hoje</span></header><p>Sinais de conflito ou vínculo indireto impedem a conversão automática.</p><button class="btn sm" data-op="open-approval-state" style="margin-top:7px">Revisar estado</button></div>
  <div class="link-card"><header>${icon('refresh')}<b>Integração de enriquecimento pendente</b><span class="badge purple">14:21</span></header><p>Autenticação sandbox expirada; nenhuma atualização aplicada.</p><button class="btn sm" data-panel="import" style="margin-top:7px">Abrir integração</button></div>
  <div class="link-card"><header>${icon('shield')}<b>Consentimento expira em 30 dias</b><span class="badge blue">Marina Costa Exemplo</span></header><p>A próxima ação foi criada para a responsável pelo relacionamento.</p><button class="btn sm" data-op="select-marina" style="margin-top:7px">Abrir pessoa</button></div>
  ${auditBlock('AUD-NTF-2026-0820')}`,
  foot:`<span class="foot-note">${icon('history')} Última leitura: 19 jun 2026 · 14:35.</span><button class="btn" data-close-overlay>Fechar</button>`
 });
}
function showAutomations(){
 openOperation({
  title:'Fila de automações',subtitle:'Execuções simuladas, aprovações e falhas recuperáveis',mode:'drawer',
  body:`<div class="link-card"><header>${icon('refresh')}<b>Enriquecimento de grupos econômicos</b><span class="badge purple">Integração pendente</span></header><p>12 registros na fila · conector sandbox exige autenticação.</p><button class="btn sm" data-op="open-pending-state" style="margin-top:7px">Ver estado na lista</button></div>
  <div class="link-card"><header>${icon('sliders')}<b>Importação CRM — lote DEMO-18</b><span class="badge blue">Dry-run pronto</span></header><p>12 inclusões · 3 alterações · 2 duplicidades possíveis.</p><button class="btn sm" data-panel="import" style="margin-top:7px">Revisar simulação</button></div>
  <div class="link-card"><header>${icon('clock')}<b>Conversão de prospects</b><span class="badge yellow">Aguardando aprovação</span></header><p>Responsável: sócio gestor · prazo interno 20 jun.</p><button class="btn sm" data-panel="conflict" style="margin-top:7px">Revisar checagem</button></div>
  <div class="link-card"><header>${icon('alert')}<b>Sincronização de contatos</b><span class="badge red">Erro recuperável</span></header><p>Última versão íntegra preservada; nova tentativa disponível.</p><button class="btn sm" data-op="open-error-state" style="margin-top:7px">Abrir diagnóstico</button></div>
  <div class="scan-log">14:31:04 queue.people.enrich paused: auth_required
14:31:07 crm.import.demo18 dry_run_completed
14:31:11 prospect.convert waiting_human_approval
14:31:18 contacts.sync failed_safe: snapshot_preserved</div>`,
  foot:`<span class="foot-note">${icon('shield')} Execução externa exige confirmação.</span><button class="btn" data-close-overlay>Fechar</button>`
 });
}
function showPermission(){
 openOperation({
  title:'Solicitar acesso temporário',subtitle:'Dados restritos e decisão do responsável',mode:'modal',
  body:`<div class="permission-box">${icon('lock','lg')}<div><b>Escopo restrito</b><p>${escapeHTML(selectedPerson.name)} · histórico de parte adversa e notas de conflito.</p></div></div>
  <div class="field-grid" style="margin-top:11px">
   <div class="field"><label>Perfil requerido</label><select><option>Contencioso Sênior</option><option>Sócio gestor</option><option>Encarregado de dados</option></select></div>
   <div class="field"><label>Vigência</label><select><option>2 horas</option><option>1 dia útil</option><option>7 dias</option></select></div>
   <div class="field full"><label>Justificativa obrigatória</label><textarea id="permissionReason">Revisão demonstrativa de possível conflito para decisão de aceite do caso.</textarea></div>
  </div>
  ${auditBlock('AUD-ACC-2026-0903')}
  ${confirmRow('confirmPermission','Confirmo que o acesso será usado somente para a finalidade informada e ficará sujeito à revisão do responsável.')}`,
  foot:`<span class="foot-note">${icon('lock')} Solicitante e aprovador não podem ser a mesma pessoa.</span><button class="btn" data-close-overlay>Cancelar</button><button class="btn primary" id="requestPermissionBtn" data-op="request-permission" disabled>Enviar para aprovação</button>`
 });
}
function showSettings(){
 openOperation({
  title:'Configuração do módulo Pessoas',subtitle:'Integração, validação e logs antes de salvar',mode:'drawer',
  body:`<div class="field-grid"><div class="field"><label>Regra padrão de duplicidade</label><select><option>Documento + similaridade nominal</option><option>Somente documento</option></select></div><div class="field"><label>Profundidade de conflito</label><select><option>3 níveis de vínculo</option><option>2 níveis de vínculo</option></select></div></div>
  <div class="section-title">Integrações</div>
  <div class="toggle-list">
   <label class="toggle-row"><div><b>CRM demonstrativo</b><small>Sincronização bidirecional · saudável</small></div><input type="checkbox" checked></label>
   <label class="toggle-row"><div><b>Conector cadastral sandbox</b><small>Autenticação pendente</small></div><input type="checkbox" checked></label>
   <label class="toggle-row"><div><b>Portal do cliente</b><small>Consentimentos e contatos · saudável</small></div><input type="checkbox" checked></label>
  </div>
  <div class="scan-log" id="settingsLog">[teste] esquema de pessoas: válido
[teste] política de conflito: 3 níveis
[teste] acesso restrito: aplicado
[aviso] conector sandbox: autenticação pendente
[resultado] configuração salvável com ressalva</div>
  ${confirmRow('confirmSettings','Revisei o teste, os logs e a integração pendente; confirmo o salvamento desta configuração demonstrativa.')}`,
  foot:`<span class="foot-note">${icon('sliders')} Versão atual CFG-PES-17.</span><button class="btn" data-op="test-settings">Testar novamente</button><button class="btn primary" id="saveSettingsBtn" data-op="save-settings" disabled>Salvar configuração</button>`
 });
}
function showProfile(){
 openOperation({
  title:'Sessão e permissões',subtitle:'Contexto do usuário demonstrativo',mode:'modal',
  body:`<div class="person-cell"><div class="person-avatar pf">HD</div><div class="person-main"><div class="person-name">Helena Duarte Demo</div><div class="person-sub">Sócio gestor · ambiente demonstrativo</div></div></div>
  <div class="kv"><span>Perfil ativo</span><strong>Sócio gestor</strong></div>
  <div class="kv"><span>Permissões</span><strong>Pessoas, conflitos, exportação e auditoria</strong></div>
  <div class="kv"><span>Sessão</span><strong>Protegida · autenticação reforçada</strong></div>
  <div class="kv"><span>Último acesso</span><strong>19 jun 2026 · 14:08</strong></div>
  <div class="info-box green"><header>${icon('shield')}<b>Sessão íntegra</b></header><p>As operações sensíveis continuarão exigindo confirmação humana, mesmo com perfil elevado.</p></div>`,
  foot:`<span class="foot-note">${icon('lock')} Ambiente de demonstração.</span><button class="btn" data-close-overlay>Fechar</button>`
 });
}
function showPanel(name){
 const map={
  new:showNewWizard,import:showImport,conflict:showConflict,message:showMessage,linkprocess:showLinkProcess,
  export:showExport,filters:showFilters,columns:showColumns,saveview:showSaveView,states:showStates,
  bulktag:showBulkTag,detail:()=>showDetail('identity'),ai:showAI,notifications:showNotifications,
  automations:showAutomations,permission:showPermission,settings:showSettings,profile:showProfile
 };
 (map[name]||showDetail)();
}

function captureDraft(){
 if(wizardStep===1){
  newDraft.name=$('#newName')?.value.trim()||'Nova Pessoa Demonstrativa Ltda.';
  newDraft.doc=$('#newDoc')?.value.trim()||(newDraft.kind==='PJ'?'00.000.000/0001-00':'000.000.000-00');
  newDraft.role=$('#newRole')?.value||'Cliente';
 }else if(wizardStep===2){
  newDraft.email=$('#newEmail')?.value.trim()||'contato@nova-pessoa.test';
  newDraft.phone=$('#newPhone')?.value.trim()||'(11) 00000-0000';
  newDraft.owner=$('#newOwner')?.value||'Lívia Martins';
  newDraft.origin=$('#newOrigin')?.value||'Cadastro manual';
  newDraft.consent=!!$('#newConsent')?.checked;
 }
}
function successView(title,text,code,extra=''){
 return `<div class="state-card" style="margin:32px auto;text-align:center"><div class="state-icon" style="color:var(--green)">${icon('check','lg')}</div><h3>${title}</h3><p>${text}</p>${extra}${auditBlock(code)}</div>`;
}
function setOperationResult({title,text,code,extra='',buttons=''}) {
 $('#operationSteps').innerHTML='';
 $('#operationBody').innerHTML=successView(title,text,code,extra);
 $('#operationFoot').innerHTML=`<span class="foot-note">${icon('history')} Resultado preservado no histórico.</span>${buttons}<button class="btn primary" data-close-overlay>Concluir</button>`;
}
function runEnrichment(){
 const personId=Number($('#contextPerson')?.value||selectedPerson.id); selectPerson(personId,false);
 $('#enrichStatus').innerHTML=`<div class="info-box purple"><header>${icon('refresh')}<b>Consultando fonte sandbox</b><span class="badge purple">Em execução</span></header><div class="progress-track"><i id="enrichProgress"></i></div><div class="scan-log" id="enrichLog">[00:00] validando documento demonstrativo\n[00:01] carregando snapshot atual...</div></div>`;
 $('#operationFoot').innerHTML=`<span class="foot-note">${icon('shield')} Dry-run em curso; gravação bloqueada.</span><button class="btn" disabled>Processando…</button>`;
 setTimeout(()=>{const bar=$('#enrichProgress');if(bar)bar.style.width='62%';const log=$('#enrichLog');if(log)log.textContent+='\\n[00:02] comparando QSA e contatos\\n[00:03] calculando confiança...'},180);
 setTimeout(()=>{
  const status=$('#enrichStatus'); if(!status)return;
  status.innerHTML=`<div class="info-box green"><header>${icon('check')}<b>Dry-run concluído</b><span class="badge green">3 propostas</span></header><p>Nenhuma alteração foi gravada. Revise campo a campo antes de aplicar.</p></div>
  <table class="diff-table"><thead><tr><th>Campo / fonte</th><th>Atual</th><th>Proposto</th><th>Conf.</th></tr></thead><tbody>
   <tr><td>Nome fantasia<br><span class="badge">Sandbox</span></td><td class="old">Não informado</td><td class="new">Atlas Demo</td><td>96%</td></tr>
   <tr><td>Grupo econômico<br><span class="badge">QSA demo</span></td><td>${escapeHTML(selectedPerson.groups)}</td><td class="new">Grupo Atlas Demo · validável</td><td>88%</td></tr>
   <tr><td>Contato administrativo<br><span class="badge">CRM</span></td><td class="old">desatualizado</td><td class="new">cadastro@atlas.test</td><td>81%</td></tr>
  </tbody></table>
  ${confirmRow('confirmEnrich','Revisei as três diferenças, suas fontes e níveis de confiança; autorizo a aplicação demonstrativa.')}`;
  $('#operationFoot').innerHTML=`<span class="foot-note">${icon('shield')} Status: dry-run aprovado apenas após sua confirmação.</span><button class="btn" data-close-overlay>Cancelar</button><button class="btn gold" id="applyEnrichBtn" data-op="apply-enrich" disabled>Aplicar 3 alterações</button>`;
 },720);
}
function runConflict(){
 const personId=Number($('#contextPerson')?.value||selectedPerson.id); selectPerson(personId,false);
 $('#conflictStatus').innerHTML=`<div class="info-box purple"><header>${icon('shield')}<b>Varredura relacional em curso</b><span class="badge purple">3 níveis</span></header><div class="progress-track"><i id="conflictProgress"></i></div><div class="scan-log" id="conflictLog">[1/5] normalizando nomes e documentos\n[2/5] consultando partes e representantes...</div></div>`;
 $('#operationFoot').innerHTML=`<span class="foot-note">${icon('lock')} Fontes restritas respeitam a permissão ativa.</span><button class="btn" disabled>Analisando vínculos…</button>`;
 setTimeout(()=>{const b=$('#conflictProgress');if(b)b.style.width='70%';const l=$('#conflictLog');if(l)l.textContent+='\\n[3/5] expandindo grupo econômico\\n[4/5] verificando contratos e notas autorizadas';},180);
 setTimeout(()=>{
  const high=selectedPerson.riskKey==='high', pending=selectedPerson.riskKey==='pending';
  const score=high?78:pending?54:selectedPerson.riskKey==='medium'?46:18;
  const tone=high?'red':score>35?'yellow':'green';
  $('#conflictStatus').innerHTML=`<div class="result-score"><div class="score-ring" style="background:conic-gradient(var(--${tone}) 0 ${score}%,#223147 ${score}%)"><b>${score}</b></div><div class="result-copy"><h4>${score>60?'Sinal relevante — decisão do sócio':score>30?'Similaridade requer revisão':'Sem impedimento aparente'}</h4><p>Índice assistivo composto por nomes, documentos, vínculos e papéis. Não é decisão jurídica automática.</p></div></div>
  <div class="info-box ${tone}"><header>${icon('alert')}<b>${score>30?'Possível relação indireta encontrada':'Coincidência de baixa materialidade'}</b><span class="badge ${tone}">Confiança ${score>60?'alta':score>30?'média':'baixa'}</span></header><p>${score>30?'Uma empresa relacionada consta em histórico contratual de parte adversa. Documento não coincide; vínculo societário precisa de revisão.':'Homônimo sem documento, processo ou grupo econômico coincidente.'}</p></div>
  <div class="radio-grid">
   <label class="choice"><input type="radio" name="conflictDecision" value="approve"> <b>Aprovar relacionamento</b><p>Registra justificativa e próxima revisão.</p></label>
   <label class="choice"><input type="radio" name="conflictDecision" value="escalate"> <b>Encaminhar ao sócio</b><p>Suspende conversão até decisão.</p></label>
   <label class="choice"><input type="radio" name="conflictDecision" value="block"> <b>Bloquear conversão</b><p>Restringe ações comerciais externas.</p></label>
  </div>
  <div class="field" style="margin-top:10px"><label>Fundamento da decisão humana</label><textarea id="conflictReason">Revisão demonstrativa dos vínculos e fontes exibidos acima.</textarea></div>
  ${auditBlock('AUD-CFL-2026-0208')}
  ${confirmRow('confirmConflict','Revisei as fontes, o escopo, as limitações do índice assistivo e assumo a decisão humana registrada.')}`;
  $('#operationFoot').innerHTML=`<span class="foot-note">${icon('shield')} A decisão ficará vinculada à checagem.</span><button class="btn" data-close-overlay>Cancelar</button><button class="btn gold" id="registerConflictBtn" data-op="register-conflict" disabled>Registrar decisão</button>`;
 },820);
}
function reviewMessage(){
 const personId=Number($('#contextPerson')?.value||selectedPerson.id); selectPerson(personId,false);
 const subject=$('#messageSubject')?.value||'Atualização cadastral — ambiente demonstrativo';
 const text=$('#messageText')?.value||'Mensagem demonstrativa.';
 const channel=$('#messageChannel')?.value||'E-mail';
 $('#operationBody').innerHTML=`<div class="info-box yellow"><header>${icon('send')}<b>Revisão final do envio externo</b><span class="badge yellow">Não enviado</span></header><p>Confira destinatário, consentimento, canal e conteúdo. O botão final simula o envio e grava o evento.</p></div>
 <div class="kv"><span>Destinatário</span><strong>${escapeHTML(selectedPerson.name)} · ${escapeHTML(selectedPerson.email)}</strong></div>
 <div class="kv"><span>Canal</span><strong>${escapeHTML(channel)}</strong></div>
 <div class="kv"><span>Consentimento</span><strong>${selectedPerson.consent?'Válido para comunicação operacional':'Pendente — envio deve ser justificado'}</strong></div>
 <div class="link-card"><header>${icon('mail')}<b>${escapeHTML(subject)}</b></header><p>${escapeHTML(text).replace(/\n/g,'<br>')}</p></div>
 ${auditBlock('AUD-MSG-2026-0315')}
 ${confirmRow('confirmMessage','Confirmei o destinatário, o conteúdo, a finalidade e o consentimento aplicável; autorizo o envio simulado.')}`;
 $('#operationFoot').innerHTML=`<span class="foot-note">${icon('send')} Status atual: aguardando confirmação.</span><button class="btn" data-panel="message">Editar</button><button class="btn gold" id="sendMessageBtn" data-op="send-message" disabled>Enviar mensagem</button>`;
}
function reviewLink(){
 const personId=Number($('#contextPerson')?.value||selectedPerson.id); selectPerson(personId,false);
 const caseText=$('#linkCase')?.selectedOptions[0]?.textContent||'0000000-00.2026.8.00.0000';
 const role=$('#linkRole')?.value||'Cliente';
 $('#operationBody').innerHTML=`<div class="info-box blue"><header>${icon('link')}<b>Prévia do vínculo</b><span class="badge blue">Não gravado</span></header><p>O novo papel será incluído no grafo relacional e reavaliado pelas regras de conflito.</p></div>
 <div class="kv"><span>Pessoa</span><strong>${escapeHTML(selectedPerson.name)}</strong></div>
 <div class="kv"><span>Processo</span><strong>${escapeHTML(caseText)}</strong></div>
 <div class="kv"><span>Papel</span><strong>${escapeHTML(role)}</strong></div>
 <div class="kv"><span>Checagem incremental</span><strong><span class="badge green">Sem novo risco alto</span></strong></div>
 ${auditBlock('AUD-VNC-2026-0413')}
 ${confirmRow('confirmLink','Revisei o processo, o papel e a checagem incremental; confirmo a criação deste vínculo demonstrativo.')}`;
 $('#operationFoot').innerHTML=`<span class="foot-note">${icon('shield')} Vínculo sujeito à auditoria e reversão.</span><button class="btn" data-panel="linkprocess">Editar</button><button class="btn gold" id="applyLinkBtn" data-op="apply-link" disabled>Criar vínculo</button>`;
}
function runExport(){
 $('#exportStatus').innerHTML=`<div class="info-box purple"><header>${icon('download')}<b>Montando manifesto do dossiê</b><span class="badge purple">Dry-run</span></header><div class="progress-track"><i id="exportProgress"></i></div><div class="scan-log">[1/4] calculando escopo permitido\n[2/4] mascarando documentos e contatos...</div></div>`;
 $('#operationFoot').innerHTML=`<span class="foot-note">${icon('lock')} Geração de arquivo bloqueada durante o dry-run.</span><button class="btn" disabled>Simulando…</button>`;
 setTimeout(()=>{const b=$('#exportProgress');if(b)b.style.width='74%'},160);
 setTimeout(()=>{
  const n=selectedIds.size||filteredPeople().length;
  $('#exportStatus').innerHTML=`<div class="info-box green"><header>${icon('check')}<b>Manifesto pronto para aprovação</b><span class="badge green">Dry-run concluído</span></header><p>${n} registro(s), 4 seções, 2 campos restritos omitidos e documentos mascarados.</p></div>
  <div class="kv"><span>Registros</span><strong>${n}</strong></div><div class="kv"><span>Arquivos estimados</span><strong>${n+1}</strong></div><div class="kv"><span>Tamanho estimado</span><strong>2,8 MB</strong></div><div class="kv"><span>Proteção</span><strong>Marca d’água + manifesto de acesso</strong></div>
  ${confirmRow('confirmExport','Revisei o manifesto, as omissões por permissão e confirmo a geração deste dossiê demonstrativo.')}`;
  $('#operationFoot').innerHTML=`<span class="foot-note">${icon('lock')} Download associado ao usuário e à finalidade.</span><button class="btn" data-close-overlay>Cancelar</button><button class="btn gold" id="generateExportBtn" data-op="generate-export" disabled>Gerar dossiê</button>`;
 },720);
}

function handleOperation(op){
 switch(op){
  case 'wizard-next':
   captureDraft();
   if(wizardStep<3){wizardStep++;showNewWizard()} break;
  case 'wizard-prev':
   captureDraft(); if(wizardStep>1){wizardStep--;showNewWizard()} break;
  case 'create-person':{
   const id=Math.max(...people.map(x=>x.id))+1;
   const record={id,name:newDraft.name||'Nova Pessoa Demonstrativa Ltda.',initials:(newDraft.name||'NP').split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase(),kind:newDraft.kind,doc:newDraft.doc,role:newDraft.role,roleKey:newDraft.role.toLowerCase().includes('prospect')?'prospect':'cliente',email:newDraft.email||'contato@nova-pessoa.test',phone:newDraft.phone||'(11) 00000-0000',owner:newDraft.owner,ownerI:newDraft.owner.split(' ').map(x=>x[0]).slice(0,2).join(''),tags:['Empresarial','Triagem'],last:'Agora',lastSub:'Cadastro criado',risk:'Baixo',riskKey:'low',next:'Concluir saneamento cadastral',source:'Manual',status:'Ativo',origin:newDraft.origin,consent:newDraft.consent,quality:68,linkCount:0,groups:'Sem grupo validado',summary:'Novo registro demonstrativo criado por fluxo guiado e checagem prévia.',process:'Nenhum processo vinculado',contract:'Nenhum contrato',created:'19 jun 2026 · agora',updated:'19 jun 2026 · agora'};
   people.unshift(record);selectedPerson=record;currentView='all';showTableState('data');renderPreview();
   setOperationResult({title:'Pessoa criada com contexto preservado',text:'O registro demonstrativo foi incluído, a pré-checagem ficou vinculada e uma tarefa de saneamento foi aberta.',code:'AUD-NOV-2026-0043',buttons:`<button class="btn" data-panel="detail">Abrir ficha</button>`});
   break;
  }
  case 'run-enrich':runEnrichment();break;
  case 'apply-enrich':
   selectedPerson.quality=Math.min(99,selectedPerson.quality+5);selectedPerson.source='Enriquecimento';selectedPerson.updated='19 jun 2026 · agora';renderRows();renderPreview();
   setOperationResult({title:'Alterações aplicadas após aprovação',text:'Três campos demonstrativos foram atualizados com fonte, valor anterior, confiança e responsável registrados.',code:'AUD-ENR-2026-0119',buttons:`<button class="btn" data-panel="detail">Abrir ficha</button>`});break;
  case 'run-conflict':runConflict();break;
  case 'register-conflict':{
   const decision=$('input[name="conflictDecision"]:checked')?.value;
   if(decision==='approve'){selectedPerson.risk='Baixo';selectedPerson.riskKey='low';selectedPerson.next='Nova revisão em 90 dias'}
   if(decision==='escalate'){selectedPerson.risk='Pendente';selectedPerson.riskKey='pending';selectedPerson.next='Aguardando aprovação do sócio'}
   if(decision==='block'){selectedPerson.risk='Alto';selectedPerson.riskKey='high';selectedPerson.status='Restrito';selectedPerson.next='Conversão bloqueada'}
   selectedPerson.updated='19 jun 2026 · agora';renderRows();renderPreview();
   setOperationResult({title:'Decisão humana registrada',text:`Resultado: ${decision==='approve'?'relacionamento aprovado':decision==='block'?'conversão bloqueada':'encaminhado para aprovação do sócio'}. Fontes, justificativa e escopo foram preservados.`,code:'AUD-CFL-2026-0209',buttons:`<button class="btn" data-panel="detail">Ver histórico</button>`});break;
  }
  case 'review-message':reviewMessage();break;
  case 'send-message':
   selectedPerson.last='Agora';selectedPerson.lastSub='Mensagem simulada enviada';renderRows();renderPreview();
   setOperationResult({title:'Mensagem enviada no ambiente demonstrativo',text:`O evento foi vinculado a ${selectedPerson.name}, com destinatário, canal, conteúdo, consentimento e usuário registrados.`,code:'AUD-MSG-2026-0316',buttons:`<button class="btn" data-panel="detail">Ver na ficha</button>`});break;
  case 'review-link':reviewLink();break;
  case 'apply-link':
   selectedPerson.linkCount+=1;selectedPerson.last='Agora';selectedPerson.lastSub='Vínculo processual criado';renderRows();renderPreview('links');
   setOperationResult({title:'Vínculo processual criado',text:'O papel, a fonte, a checagem incremental e a decisão humana foram adicionados ao grafo relacional.',code:'AUD-VNC-2026-0414',buttons:`<button class="btn" data-panel="detail">Abrir vínculos</button>`});break;
  case 'run-export':runExport();break;
  case 'generate-export':
   setOperationResult({title:'Dossiê demonstrativo gerado',text:'O pacote foi montado com documentos mascarados, manifesto de acesso e trilha de auditoria.',code:'AUD-EXP-2026-0527',extra:`<div class="info-box green" style="text-align:left"><header>${icon('file')}<b>dossie-pessoas-demo.json</b><span class="badge green">Pronto</span></header><p>Conteúdo exclusivamente fictício · 18 KB · expira ao encerrar esta sessão.</p></div>`,buttons:`<button class="btn gold" data-op="download-demo">${icon('download')}Baixar dossiê</button>`});break;
  case 'download-demo':{
   const ids=selectedIds.size?[...selectedIds]:filteredPeople().map(x=>x.id);
   const payload={aviso:'Dados exclusivamente demonstrativos',geradoEm:'2026-06-19T14:40:00-03:00',auditoria:'AUD-EXP-2026-0527',pessoas:ids.map(id=>{const x=people.find(p=>p.id===id);return x&&{nome:x.name,tipo:x.kind,documento:x.doc,papel:x.role,status:x.status,origem:x.source}}).filter(Boolean)};
   const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='dossie-pessoas-demo.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),500);break;
  }
  case 'apply-filters':{
   const role=$('#filterRole')?.value||'all';currentView=role;currentState='data';$('#tableState').classList.remove('visible');$$('.view-tab[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===currentView));renderRows();
   const n=filteredPeople().length;setOperationResult({title:'Filtros aplicados à lista',text:`A visualização operacional foi atualizada e exibe ${n} registro(s) demonstrativo(s).`,code:'AUD-FLT-2026-0018'});break;
  }
  case 'clear-filters':
   currentView='all';$('#peopleSearch').value='';$$('.view-tab[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view==='all'));showTableState('data');
   setOperationResult({title:'Filtros removidos',text:'A lista voltou à visualização geral, preservando colunas e ordenação.',code:'AUD-FLT-2026-0019'});break;
  case 'save-columns':
   setOperationResult({title:'Configuração da tabela salva',text:'A prévia, a adaptação mobile e o log de validação foram associados à preferência do usuário.',code:'CFG-TBL-009'});break;
  case 'save-view':{
   const name=$('#viewName')?.value.trim()||'Nova visualização';
   const tab=document.createElement('button');tab.className='view-tab';tab.dataset.view='custom';tab.innerHTML=`${escapeHTML(name)} <span class="n">${filteredPeople().length}</span>`;$('.view-spacer').before(tab);
   setOperationResult({title:'Visualização salva',text:`“${name}” foi criada com filtros, colunas e regras de permissão recalculadas por usuário.`,code:'AUD-VIS-2026-0611'});break;
  }
  case 'apply-bulk-tag':{
   const tag=$('#bulkTagName')?.value.trim()||'Revisão 2026';selectedIds.forEach(id=>{const p=people.find(x=>x.id===id);if(p&&!p.tags.includes(tag))p.tags.push(tag)});renderRows();
   setOperationResult({title:'Tag aplicada em lote',text:`A tag “${tag}” foi aplicada a ${selectedIds.size} registro(s), com escopo e justificativa preservados.`,code:'AUD-LOT-2026-0720'});break;
  }
  case 'ai-draft':
   $('#operationBody').innerHTML=`<div class="info-box purple"><header>${icon('spark')}<b>Rascunho gerado — revisão obrigatória</b><span class="badge purple">IA</span></header><p>Fonte: quatro eventos visíveis, vínculos e próxima ação. Nenhuma nota restrita foi usada.</p></div>
   <div class="field"><label>Nota privada</label><textarea id="aiNote">${escapeHTML(selectedPerson.name)} mantém relacionamento ${selectedPerson.status.toLowerCase()} com o escritório. Recomenda-se ${selectedPerson.next.toLowerCase()}, preservando a checagem de conflito e a origem dos dados.</textarea></div>
   ${auditBlock('AUD-IA-2026-0807')}${confirmRow('confirmAINote','Revisei o rascunho, suas fontes e limitações; assumo o conteúdo final antes de salvar a nota.')}`;
   $('#operationFoot').innerHTML=`<span class="foot-note">${icon('spark')} Autoria final atribuída ao revisor humano.</span><button class="btn" data-panel="ai">Descartar</button><button class="btn gold" id="saveAINoteBtn" data-op="save-ai-note" disabled>Salvar nota revisada</button>`;break;
  case 'save-ai-note':
   selectedPerson.last='Agora';selectedPerson.lastSub='Nota assistida revisada';renderRows();renderPreview('history');
   setOperationResult({title:'Nota revisada e salva',text:'O texto final, as fontes da sugestão e a confirmação humana foram vinculados ao histórico da pessoa.',code:'AUD-IA-2026-0808'});break;
  case 'open-approval-state':closeOperation();showTableState('approval');break;
  case 'open-pending-state':closeOperation();showTableState('pending');break;
  case 'open-error-state':closeOperation();showTableState('error');break;
  case 'select-marina':closeOperation();selectPerson(3);break;
  case 'request-permission':
   setOperationResult({title:'Solicitação enviada para aprovação',text:'O acesso ainda não foi concedido. O responsável receberá escopo, finalidade, vigência e justificativa.',code:'AUD-ACC-2026-0904',extra:`<div class="info-box yellow"><header>${icon('clock')}<b>Aguardando aprovação</b><span class="badge yellow">Pendente</span></header><p>Dados restritos permanecem ocultos até a decisão.</p></div>`});break;
  case 'test-settings':{
   const log=$('#settingsLog');if(log)log.textContent='[novo teste] esquema: válido\\n[novo teste] regras de conflito: válidas\\n[novo teste] responsividade: válida\\n[aviso] sandbox: autenticação pendente\\n[resultado] pronto para confirmação';break;
  }
  case 'save-settings':
   setOperationResult({title:'Configuração salva com ressalva',text:'As regras foram versionadas; a integração sandbox continua pendente e não executará automações até nova autenticação.',code:'CFG-PES-18'});break;
 }
}

const confirmButtons={
 confirmNew:'createPersonBtn',confirmEnrich:'applyEnrichBtn',confirmMessage:'sendMessageBtn',
 confirmLink:'applyLinkBtn',confirmExport:'generateExportBtn',confirmColumns:'saveColumnsBtn',
 confirmView:'saveViewBtn',confirmBulk:'applyBulkBtn',confirmAINote:'saveAINoteBtn',
 confirmPermission:'requestPermissionBtn',confirmSettings:'saveSettingsBtn'
};
function syncDecisionButtons(){
 Object.entries(confirmButtons).forEach(([check,button])=>{
  const c=$('#'+check),b=$('#'+button);if(c&&b)b.disabled=!c.checked;
 });
 const cc=$('#confirmConflict'),rb=$('#registerConflictBtn'),decision=$('input[name="conflictDecision"]:checked');
 if(cc&&rb)rb.disabled=!(cc.checked&&decision);
}
function openRowPopover(anchor,id){
 selectPerson(id,false);
 const pop=$('#rowPopover'),r=anchor.getBoundingClientRect();
 pop.style.left=Math.max(8,Math.min(innerWidth-222,r.right-214))+'px';
 pop.style.top=Math.max(8,Math.min(innerHeight-246,r.bottom+5))+'px';
 pop.classList.add('open');
}
function closePopover(){ $('#rowPopover').classList.remove('open'); }

document.addEventListener('click',e=>{
 const close=e.target.closest('[data-close-overlay]');
 if(close){closeOperation();return}

 const kind=e.target.closest('[data-kind]');
 if(kind){newDraft.kind=kind.dataset.kind;newDraft.doc=newDraft.kind==='PJ'?'00.000.000/0001-00':'000.000.000-00';showNewWizard();return}

 const panel=e.target.closest('[data-panel]');
 if(panel){e.preventDefault();closePopover();$('#sidebar').classList.remove('open');showPanel(panel.dataset.panel);return}

 const op=e.target.closest('[data-op]');
 if(op){e.preventDefault();handleOperation(op.dataset.op);return}

 const ptab=e.target.closest('[data-preview-tab]');
 if(ptab){renderPreview(ptab.dataset.previewTab);return}

 const dtab=e.target.closest('[data-detail-tab]');
 if(dtab){showDetail(dtab.dataset.detailTab);return}

 const stateChoice=e.target.closest('[data-preview-state]');
 if(stateChoice){closeOperation();showTableState(stateChoice.dataset.previewState);return}

 const stateAction=e.target.closest('[data-state-action]');
 if(stateAction){
  const action=stateAction.dataset.stateAction;
  if(action==='data'){showTableState('data');return}
  if(action==='clear-search'){$('#peopleSearch').value='';$('#globalSearch').value='';currentView='all';showTableState('data');return}
  if(action==='retry'){showTableState('loading');setTimeout(()=>showTableState('data'),800);return}
  showPanel(action);return;
 }

 const more=e.target.closest('.row-more');
 if(more){e.stopPropagation();openRowPopover(more,more.dataset.id);return}

 if(e.target.closest('#previewMore')){openRowPopover($('#previewMore'),selectedPerson.id);return}

 const row=e.target.closest('#peopleRows tr[data-id]');
 if(row&&!e.target.closest('input,button')){selectPerson(row.dataset.id);return}

 const view=e.target.closest('.view-tab[data-view]');
 if(view){
  $$('.view-tab[data-view]').forEach(b=>b.classList.remove('active'));view.classList.add('active');
  currentView=view.dataset.view==='custom'?'all':view.dataset.view;currentState='data';$('#tableState').classList.remove('visible');renderRows();return;
 }

 const chipClose=e.target.closest('.chip button');
 if(chipClose){chipClose.closest('.chip').remove();const c=$('.filter-count');c.textContent=Math.max(0,Number(c.textContent)-1);return}

 const page=e.target.closest('.page-num');
 if(page&&/^\d+$/.test(page.textContent.trim())){
  $$('.page-num').forEach(b=>b.classList.remove('active'));page.classList.add('active');
  const n=Number(page.textContent),size=Number($('.page-size').value);$('#resultText').textContent=`${(n-1)*size+1}–${n*size} de 842 registros`;return;
 }

 if(!e.target.closest('#rowPopover'))closePopover();
});

document.addEventListener('change',e=>{
 if(e.target.id==='checkAll'){
  if(e.target.checked)filteredPeople().forEach(p=>selectedIds.add(p.id));else selectedIds.clear();renderRows();return;
 }
 if(e.target.classList.contains('row-check')){
  const id=Number(e.target.dataset.id);e.target.checked?selectedIds.add(id):selectedIds.delete(id);updateBatch();return;
 }
 if(e.target.name==='conflictDecision'){
  $$('input[name="conflictDecision"]').forEach(i=>i.closest('.choice')?.classList.toggle('active',i.checked));
 }
 syncDecisionButtons();
});

$('#peopleRows').addEventListener('keydown',e=>{
 const row=e.target.closest('tr[data-id]');if(row&&(e.key==='Enter'||e.key===' ')){e.preventDefault();selectPerson(row.dataset.id)}
});
$('#peopleSearch').addEventListener('input',()=>{
 currentState='data';$('#tableState').classList.remove('visible');renderRows();
});
$('#globalSearch').addEventListener('input',e=>{
 $('#peopleSearch').value=e.target.value;currentState='data';$('#tableState').classList.remove('visible');renderRows();
});
$('#checkAll').addEventListener('click',e=>e.stopPropagation());
$('#clearSelection').addEventListener('click',()=>{selectedIds.clear();renderRows()});
$('#refreshBtn').addEventListener('click',()=>{
 showTableState('loading');setTimeout(()=>{showTableState('data');$('.head-badges .badge:last-child').textContent='Atualizada agora'},850);
});
$('#timerBtn').addEventListener('click',()=>{
 timerRunning=!timerRunning;
 if(timerRunning){
  $('#timerBtn').style.borderColor='#45c98f66';
  timerInterval=setInterval(()=>{timerSeconds++;const h=String(Math.floor(timerSeconds/3600)).padStart(2,'0'),m=String(Math.floor(timerSeconds%3600/60)).padStart(2,'0'),s=String(timerSeconds%60).padStart(2,'0');$('#timer').textContent=`${h}:${m}:${s}`},1000);
 }else{clearInterval(timerInterval);$('#timerBtn').style.borderColor=''}
});
$('#menuBtn').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
$('#previewClose').addEventListener('click',()=>$('#preview').classList.remove('mobile-open'));
$('.page-size').addEventListener('change',()=>{$('.page-num.active')?.classList.remove('active');$$('.page-num').find(b=>b.textContent==='1')?.classList.add('active');$('#resultText').textContent=`1–${$('.page-size').value} de 842 registros`});

document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if($('#operationOverlay').classList.contains('open'))closeOperation();else if($('#rowPopover').classList.contains('open'))closePopover();else{$('#sidebar').classList.remove('open');$('#preview').classList.remove('mobile-open')}}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch').focus()}
});
window.addEventListener('resize',()=>{closePopover();if(innerWidth>1050)$('#preview').classList.remove('mobile-open')});

renderRows();
renderPreview('summary');
</script>
</body>
</html>