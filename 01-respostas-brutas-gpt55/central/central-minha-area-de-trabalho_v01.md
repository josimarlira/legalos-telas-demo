NOMEDOARQUIVOBRUTO: central-minha-area-de-trabalhov01.md NOMEDOHTMLLIMPO: central-minha-area-de-trabalhov01.html

<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#09111d">
<title>Minha área de trabalho · LegalOS</title>
<style>
:root{--bg:#080d16;--side:#090f19;--card:#111a29;--card2:#151f31;--line:#28364b;--soft:rgba(151,171,198,.16);--text:#edf3fb;--muted:#93a4ba;--muted2:#6f8198;--blue:#63a9ff;--gold:#d7b56d;--green:#48c78e;--yellow:#f0bd59;--red:#f06b75;--purple:#a58cf4;--shadow:0 22px 60px rgba(0,0,0,.38);--r:14px;--sw:250px;--th:68px}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;min-width:320px;min-height:100vh;overflow-x:hidden;background:radial-gradient(circle at 84% -10%,rgba(68,124,205,.13),transparent 32%),linear-gradient(180deg,#080d16,#0b121d);color:var(--text);font:14px/1.45 Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}button,input,select,textarea{font:inherit}button{color:inherit}svg{display:block}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--blue);outline-offset:2px}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
.app{display:grid;grid-template-columns:var(--sw) minmax(0,1fr);min-height:100vh}.sidebar{position:sticky;top:0;height:100vh;z-index:50;display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(10,16,27,.99),rgba(8,13,22,.99));border-right:1px solid var(--soft)}.brand{height:var(--th);display:flex;align-items:center;gap:11px;padding:0 18px;border-bottom:1px solid var(--soft)}.mark{width:34px;height:34px;display:grid;place-items:center;border:1px solid rgba(215,181,109,.45);border-radius:10px;background:linear-gradient(145deg,rgba(215,181,109,.13),rgba(99,169,255,.08));color:var(--gold);font-weight:900}.brand b{display:block;font-size:15px}.brand small{color:var(--muted2)}.navscroll{flex:1;overflow:auto;padding:13px 11px}.navlabel{margin:16px 10px 7px;color:var(--muted2);font-size:10px;font-weight:900;letter-spacing:.12em;text-transform:uppercase}.navlabel:first-child{margin-top:2px}.nav{width:100%;min-height:40px;display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid transparent;border-radius:9px;background:transparent;color:#aab8ca;text-align:left;cursor:pointer}.nav:hover{background:rgba(255,255,255,.035);color:#fff}.nav.active{border-color:rgba(99,169,255,.25);background:linear-gradient(90deg,rgba(47,126,230,.19),rgba(47,126,230,.05));box-shadow:inset 3px 0 0 var(--blue);color:#edf5ff}.nav svg{width:18px;height:18px;flex:none}.nav span:nth-child(2){flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.count{min-width:20px;height:20px;display:grid;place-items:center;padding:0 5px;border-radius:999px;background:rgba(240,107,117,.13);color:#ff929b;font-size:10px;font-weight:900}.sidefoot{padding:11px;border-top:1px solid var(--soft)}.env{padding:10px;border:1px solid var(--soft);border-radius:10px;background:rgba(255,255,255,.025);font-size:11px;color:var(--muted2)}.env b{display:flex;align-items:center;gap:7px;color:#c5d0dd;font-size:11px}.dot{width:8px;height:8px;border-radius:50%;background:var(--green);box-shadow:0 0 0 4px rgba(72,199,142,.09)}
.shell{min-width:0}.topbar{position:sticky;top:0;z-index:45;height:var(--th);display:flex;align-items:center;gap:8px;padding:10px 18px;border-bottom:1px solid var(--soft);background:rgba(9,15,25,.87);backdrop-filter:blur(18px)}.mobileMenu{display:none}.searchbtn{height:42px;min-width:220px;max-width:520px;flex:1;display:flex;align-items:center;gap:9px;padding:0 12px;border:1px solid var(--soft);border-radius:11px;background:rgba(255,255,255,.035);color:var(--muted);cursor:pointer;text-align:left}.searchbtn:hover{border-color:rgba(99,169,255,.34)}.searchbtn span:first-of-type{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.key{padding:2px 6px;border:1px solid var(--line);border-radius:5px;background:#0a111c;font-size:10px}.topactions{display:flex;align-items:center;gap:6px;margin-left:auto}.btn,.iconbtn,.chip,.seg{border:1px solid var(--soft);background:rgba(255,255,255,.035);cursor:pointer;transition:.16s ease}.btn:hover,.iconbtn:hover,.chip:hover,.seg:hover{border-color:rgba(99,169,255,.35);background:rgba(255,255,255,.06)}.btn{min-height:38px;display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:8px 12px;border-radius:9px;font-weight:750;white-space:nowrap}.btn svg{width:16px;height:16px}.btn.sm{min-height:31px;padding:5px 9px;font-size:11px}.btn.primary{border-color:rgba(99,169,255,.4);background:linear-gradient(180deg,#3989ed,#2f75d0);box-shadow:0 8px 24px rgba(47,126,230,.18)}.btn.gold{border-color:rgba(215,181,109,.35);background:rgba(215,181,109,.1);color:#ead096}.btn.danger{border-color:rgba(240,107,117,.3);background:rgba(240,107,117,.09);color:#ff9ba3}.btn.ghost{background:transparent}.btn:disabled{opacity:.42;cursor:not-allowed}.iconbtn{position:relative;width:40px;height:40px;display:grid;place-items:center;border-radius:10px;color:#b5c2d3}.iconbtn svg{width:17px;height:17px}.ibadge{position:absolute;right:-3px;top:-4px;min-width:17px;height:17px;display:grid;place-items:center;padding:0 4px;border:2px solid #0b1220;border-radius:999px;background:var(--red);font-size:9px;font-weight:900;color:#fff}.timerpill{height:40px;display:flex;align-items:center;gap:8px;padding:0 10px;border:1px solid var(--soft);border-radius:10px;background:rgba(255,255,255,.035);cursor:pointer}.timerpill .dot{background:var(--muted2);box-shadow:none}.timerpill.running .dot{background:var(--green);box-shadow:0 0 0 4px rgba(72,199,142,.09)}.timerpill b{font-size:12px;font-variant-numeric:tabular-nums}.avatar{width:40px;height:40px;display:grid;place-items:center;border:1px solid rgba(215,181,109,.28);border-radius:11px;background:linear-gradient(145deg,rgba(215,181,109,.16),rgba(99,169,255,.1));color:#efd9a6;font-weight:900;cursor:pointer}
.workspace{width:min(1680px,100%);margin:auto;padding:20px 22px 42px}.breadcrumb{display:flex;align-items:center;gap:7px;margin-bottom:12px;color:var(--muted2);font-size:12px}.breadcrumb b{color:#bcc8d7}.pagehead{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:15px}.kicker{color:var(--gold);font-size:10px;font-weight:900;letter-spacing:.12em;text-transform:uppercase}h1{margin:4px 0 5px;font-size:clamp(25px,3vw,34px);line-height:1.15;letter-spacing:-.035em}.subtitle{max-width:790px;margin:0;color:var(--muted)}.meta,.actions{display:flex;align-items:center;flex-wrap:wrap;gap:7px}.meta{margin-top:11px}.actions{justify-content:flex-end}.badge{display:inline-flex;align-items:center;gap:6px;min-height:23px;padding:3px 8px;border:1px solid var(--soft);border-radius:999px;background:rgba(255,255,255,.03);color:#b8c5d5;font-size:10px;font-weight:850;white-space:nowrap}.badge:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}.badge.blue{border-color:rgba(99,169,255,.25);background:rgba(99,169,255,.08);color:#8bc0ff}.badge.green{border-color:rgba(72,199,142,.25);background:rgba(72,199,142,.08);color:#71daa9}.badge.yellow{border-color:rgba(240,189,89,.25);background:rgba(240,189,89,.08);color:#f4ca76}.badge.red{border-color:rgba(240,107,117,.25);background:rgba(240,107,117,.08);color:#ff8f98}.badge.purple{border-color:rgba(165,140,244,.25);background:rgba(165,140,244,.08);color:#b8a7fa}.badge.gold{border-color:rgba(215,181,109,.25);background:rgba(215,181,109,.08);color:#e6ca89}.badge.neutral:before{display:none}
.command{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:13px;padding:10px 12px;border:1px solid var(--soft);border-radius:12px;background:linear-gradient(90deg,rgba(99,169,255,.045),rgba(215,181,109,.025))}.commandmain{display:flex;align-items:center;gap:10px;min-width:0}.commandicon{width:30px;height:30px;display:grid;place-items:center;flex:none;border-radius:8px;background:rgba(99,169,255,.09);color:var(--blue)}.commandmain b{display:block;font-size:12px}.commandmain small{display:block;color:var(--muted2)}.metrics{display:grid;grid-template-columns:repeat(6,minmax(150px,1fr));gap:10px;margin-bottom:12px}.metric{position:relative;min-height:130px;display:flex;flex-direction:column;padding:13px;border:1px solid var(--soft);border-radius:var(--r);background:linear-gradient(155deg,rgba(20,30,47,.96),rgba(14,22,35,.96));cursor:pointer;text-align:left;overflow:hidden}.metric:before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:var(--accent,var(--blue))}.metric:hover{border-color:rgba(99,169,255,.3);transform:translateY(-1px)}.metricTop{display:flex;justify-content:space-between;gap:8px;color:var(--muted);font-size:11px}.metricTop svg{width:16px;height:16px;color:var(--accent,var(--blue))}.metric strong{margin-top:10px;font-size:25px;line-height:1;letter-spacing:-.04em}.metric small{margin-top:7px;color:var(--muted)}.metric em{margin-top:auto;padding-top:10px;color:var(--accent,var(--blue));font-style:normal;font-size:10px;font-weight:850}.metric.red{--accent:var(--red)}.metric.yellow{--accent:var(--yellow)}.metric.green{--accent:var(--green)}.metric.purple{--accent:var(--purple)}.metric.gold{--accent:var(--gold)}
.grid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:12px;align-items:start}.stack{display:grid;gap:12px;min-width:0}.panel{min-width:0;border:1px solid var(--soft);border-radius:var(--r);background:linear-gradient(155deg,rgba(17,25,40,.98),rgba(13,20,32,.98));box-shadow:0 12px 36px rgba(0,0,0,.12);overflow:hidden}.phead{min-height:58px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-bottom:1px solid var(--soft)}.ptitle{display:flex;align-items:center;gap:8px;margin:0;font-size:14px}.ptitle svg{width:17px;height:17px;color:var(--gold)}.psub{margin-top:3px;color:var(--muted2);font-size:11px}.pactions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap}.pbody{padding:14px}.toolbar{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--soft);background:rgba(255,255,255,.012)}.chips{display:flex;gap:6px;flex:1;min-width:0;overflow:auto;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}.chip{min-height:30px;padding:5px 9px;border-radius:999px;color:var(--muted);font-size:11px;font-weight:750;white-space:nowrap}.chip.active{border-color:rgba(99,169,255,.3);background:rgba(99,169,255,.1);color:#a9d0ff}.bulk{display:none;align-items:center;gap:6px}.bulk.show{display:flex}.bulk small{color:var(--muted);white-space:nowrap}.tablewrap{width:100%;overflow:auto}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{padding:10px 8px;border-bottom:1px solid var(--soft);vertical-align:middle}th{color:var(--muted2);font-size:9px;font-weight:900;letter-spacing:.08em;text-align:left;text-transform:uppercase}td{color:#cbd6e4;font-size:11px}tbody tr:hover{background:rgba(255,255,255,.025)}tbody tr.selected{background:rgba(99,169,255,.055)}tbody tr:last-child td{border-bottom:0}.c0{width:38px;text-align:center}.c1{width:29%}.c2{width:18%}.c3{width:14%}.c4{width:14%}.c5{width:13%}.c6{width:10%}.c7{width:42px}input[type=checkbox]{width:15px;height:15px;accent-color:#2f7ee6;cursor:pointer}.prio{display:flex;align-items:flex-start;gap:8px;min-width:0}.pmark{width:3px;min-height:34px;flex:none;border-radius:99px;background:var(--pc,var(--blue))}.pname,.plink{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.pname{color:#edf3fa;font-weight:780}.pmeta,.psmall{display:block;margin-top:3px;color:var(--muted2);font-size:9px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.owner{display:flex;align-items:center;gap:7px;min-width:0}.mini{width:24px;height:24px;display:grid;place-items:center;flex:none;border-radius:8px;background:rgba(99,169,255,.1);color:#a9d0ff;font-size:9px;font-weight:900}.deadline{font-variant-numeric:tabular-nums}.deadline b{display:block}.deadline small{color:var(--muted2);font-size:9px}.urgent b{color:#ff949d}.source{display:inline-flex;align-items:center;gap:5px;color:var(--muted);font-size:9px}.source:before{content:"";width:5px;height:5px;border-radius:50%;background:var(--blue)}.rowbtn{width:30px;height:30px;display:grid;place-items:center;border:0;border-radius:7px;background:transparent;color:var(--muted);cursor:pointer}.rowbtn:hover{background:rgba(255,255,255,.06);color:#fff}.tfoot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-top:1px solid var(--soft);color:var(--muted2);font-size:10px}.tabs{display:inline-flex;padding:3px;border:1px solid var(--soft);border-radius:9px;background:rgba(0,0,0,.12)}.seg{min-height:27px;padding:4px 9px;border:0;border-radius:6px;background:transparent;color:var(--muted);font-size:10px;font-weight:850}.seg.active{background:#19253a;color:#edf4fc}.timeline{display:grid}.event{width:100%;display:grid;grid-template-columns:56px 17px minmax(0,1fr) auto;gap:10px;align-items:start;padding:12px 14px;border:0;border-bottom:1px solid var(--soft);background:transparent;text-align:left;cursor:pointer}.event:last-child{border-bottom:0}.event:hover{background:rgba(255,255,255,.022)}.etime{font-weight:850;font-variant-numeric:tabular-nums}.etrack{position:relative;min-height:42px}.etrack:after{content:"";position:absolute;left:8px;top:11px;bottom:-24px;width:1px;background:var(--line)}.event:last-child .etrack:after{display:none}.edot{position:relative;z-index:1;width:17px;height:17px;border:4px solid var(--card);border-radius:50%;background:var(--ec,var(--blue));box-shadow:0 0 0 1px var(--ec,var(--blue))}.etitle{display:block;font-weight:780}.emeta{display:block;margin-top:3px;color:var(--muted2);font-size:10px}.elink{display:inline-flex;margin-top:5px;color:#95c5ff;font-size:10px;font-weight:750}.ai{border-color:rgba(165,140,244,.2);background:radial-gradient(circle at 100% 0%,rgba(165,140,244,.12),transparent 40%),linear-gradient(155deg,rgba(20,28,45,.98),rgba(13,20,32,.98))}.insights{display:grid;gap:8px}.insight{display:grid;grid-template-columns:26px minmax(0,1fr);gap:8px;padding:9px;border:1px solid var(--soft);border-radius:9px;background:rgba(255,255,255,.025)}.rank{width:26px;height:26px;display:grid;place-items:center;border-radius:8px;background:rgba(165,140,244,.1);color:#c1b2ff;font-size:10px;font-weight:900}.insight b{display:block;font-size:11px}.insight small{display:block;margin-top:2px;color:var(--muted2);font-size:9px}.approval{padding:11px 13px;border-bottom:1px solid var(--soft)}.approval:last-child{border-bottom:0}.approvalTop{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.approvalTop b{font-size:11px}.approvalTop small{display:block;margin-top:3px;color:var(--muted2);font-size:9px}.approvalBtns{display:flex;gap:6px;margin-top:8px}.ilist{display:grid;gap:8px}.integration{width:100%;display:grid;grid-template-columns:31px minmax(0,1fr) auto;align-items:center;gap:9px;padding:9px;border:1px solid var(--soft);border-radius:9px;background:rgba(255,255,255,.02);text-align:left;cursor:pointer}.integration:hover{border-color:rgba(99,169,255,.27)}.iicon{width:31px;height:31px;display:grid;place-items:center;border-radius:8px;background:rgba(99,169,255,.08);color:var(--blue)}.iicon svg{width:15px;height:15px}.integration b{display:block;font-size:11px}.integration small{display:block;margin-top:2px;color:var(--muted2);font-size:9px}.statusdot{width:8px;height:8px;border-radius:50%;background:var(--sc,var(--green));box-shadow:0 0 0 4px rgba(255,255,255,.04)}.bars{height:110px;display:grid;grid-template-columns:repeat(7,1fr);gap:7px;align-items:end}.barwrap{height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px}.bar{width:100%;max-width:24px;height:var(--h);min-height:7px;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,rgba(99,169,255,.82),rgba(47,126,230,.22))}.barwrap small{color:var(--muted2);font-size:8px}.prod{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:10px}.prod div{padding:8px;border:1px solid var(--soft);border-radius:8px;background:rgba(255,255,255,.02)}.prod b{display:block;font-size:12px}.prod small{color:var(--muted2);font-size:8px}.auditfoot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:13px;padding:10px 12px;border:1px solid var(--soft);border-radius:11px;background:rgba(255,255,255,.015);color:var(--muted2);font-size:10px}
.alt{min-height:410px;display:none;align-items:center;justify-content:center;padding:28px;text-align:center}.alt.show{display:flex}.state{max-width:440px}.stateicon{width:52px;height:52px;display:grid;place-items:center;margin:0 auto 13px;border:1px solid var(--line);border-radius:15px;background:rgba(255,255,255,.035);color:var(--blue)}.stateicon svg{width:23px;height:23px}.state h3{margin:0 0 6px}.state p{margin:0 auto 14px;color:var(--muted);font-size:12px}.stateBtns{display:flex;justify-content:center;gap:7px;flex-wrap:wrap}.skeletons{width:min(640px,100%);display:grid;gap:12px}.skrow{display:grid;grid-template-columns:35px 1.5fr 1fr .8fr;gap:10px}.sk{height:14px;border-radius:7px;background:linear-gradient(90deg,rgba(255,255,255,.035),rgba(255,255,255,.09),rgba(255,255,255,.035));background-size:220% 100%;animation:sh 1.2s linear infinite}.sk.square{height:28px}@keyframes sh{to{background-position:-220% 0}}
.backdrop{position:fixed;inset:0;z-index:800;display:none;background:rgba(2,6,12,.7);backdrop-filter:blur(4px)}.backdrop.show{display:block}.drawer{position:fixed;z-index:900;right:0;top:0;width:min(520px,94vw);height:100vh;display:flex;flex-direction:column;border-left:1px solid var(--line);background:#0c1421;box-shadow:var(--shadow);transform:translateX(104%);transition:.24s ease}.drawer.open{transform:translateX(0)}.dhead,.mhead{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:14px 15px;border-bottom:1px solid var(--soft)}.deye{color:var(--gold);font-size:9px;font-weight:900;letter-spacing:.1em;text-transform:uppercase}.dhead h2,.mhead h2{margin:3px 0 0;font-size:16px}.close{width:34px;height:34px;display:grid;place-items:center;flex:none;border:1px solid var(--soft);border-radius:9px;background:transparent;color:var(--muted);cursor:pointer}.dtabs{display:flex;gap:4px;padding:8px 12px;border-bottom:1px solid var(--soft)}.dtab{min-height:31px;padding:6px 10px;border:0;border-radius:7px;background:transparent;color:var(--muted);font-size:10px;font-weight:850;cursor:pointer}.dtab.active{background:rgba(99,169,255,.1);color:#a8d0ff}.dbody{flex:1;min-height:0;overflow:auto;padding:15px}.dfoot,.mfoot{display:flex;justify-content:flex-end;gap:8px;padding:12px 15px calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--soft);background:rgba(9,15,25,.92)}.hero{padding:13px;border:1px solid var(--soft);border-radius:11px;background:linear-gradient(145deg,rgba(99,169,255,.065),rgba(255,255,255,.02))}.heroTop{display:flex;align-items:flex-start;justify-content:space-between;gap:9px}.hero h3{margin:0;font-size:14px}.hero p{margin:6px 0 0;color:var(--muted);font-size:11px}.details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}.fieldbox{padding:9px;border:1px solid var(--soft);border-radius:9px;background:rgba(255,255,255,.018)}.fieldbox label{display:block;color:var(--muted2);font-size:8px;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.fieldbox b{display:block;margin-top:4px;font-size:10px;word-break:break-word}.sect{margin:16px 0 8px;color:#cbd6e4;font-size:10px;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.rows{display:grid}.crow{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--soft)}.crow:last-child{border-bottom:0}.crow span{color:var(--muted);font-size:10px}.crow b{font-size:10px;text-align:right}.confirm,.permission{padding:12px;border:1px solid rgba(240,189,89,.23);border-radius:10px;background:rgba(240,189,89,.055)}.confirm b{color:#f0d08b;font-size:11px}.confirm p,.permission p{margin:5px 0 0;color:var(--muted);font-size:10px}.checkline{display:flex;align-items:flex-start;gap:8px;margin-top:8px;color:#c6d1df;font-size:10px}.permission{border-color:rgba(240,107,117,.23);background:rgba(240,107,117,.055)}.permission b{color:#ff9ba4}.auditlist{display:grid}.auditevent{position:relative;display:grid;grid-template-columns:18px minmax(0,1fr);gap:9px;padding:8px 0}.auditevent:after{content:"";position:absolute;left:8px;top:22px;bottom:-8px;width:1px;background:var(--line)}.auditevent:last-child:after{display:none}.auditdot{position:relative;z-index:1;width:17px;height:17px;border:4px solid #0c1421;border-radius:50%;background:var(--blue);box-shadow:0 0 0 1px var(--blue)}.auditevent b{display:block;font-size:10px}.auditevent small{color:var(--muted2);font-size:9px}
.modal{position:fixed;z-index:920;left:50%;top:50%;width:min(620px,calc(100vw - 28px));max-height:min(820px,calc(100vh - 28px));display:none;flex-direction:column;border:1px solid var(--line);border-radius:16px;background:#0e1725;box-shadow:var(--shadow);transform:translate(-50%,-48%) scale(.985);opacity:0;overflow:hidden}.modal.open{display:flex;opacity:1;transform:translate(-50%,-50%) scale(1)}.modal.wide{width:min(820px,calc(100vw - 28px))}.mhead p{margin:4px 0 0;color:var(--muted);font-size:11px}.mbody{min-height:0;overflow:auto;padding:16px}.form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.field{display:grid;gap:6px}.field.full{grid-column:1/-1}.field label{color:#b7c3d2;font-size:10px;font-weight:800}.input,.select,.textarea{width:100%;border:1px solid var(--line);border-radius:9px;background:#0a121e;color:var(--text)}.input,.select{height:40px;padding:0 10px}.textarea{min-height:86px;padding:10px;resize:vertical}.options,.scenarios{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.option,.scenario{min-height:86px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:5px;padding:10px;border:1px solid var(--soft);border-radius:10px;background:rgba(255,255,255,.022);text-align:left;cursor:pointer}.option:hover,.scenario:hover{border-color:rgba(99,169,255,.3)}.option.selected{border-color:var(--blue);background:rgba(99,169,255,.08)}.option b,.scenario b{font-size:11px}.option small,.scenario small{color:var(--muted2);font-size:9px}.wizardsteps{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px}.wstep{display:flex;align-items:center;gap:7px;color:var(--muted2);font-size:9px;font-weight:850}.wstep i{width:21px;height:21px;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;font-style:normal}.wstep.active{color:#acd1ff}.wstep.active i{border-color:var(--blue);background:rgba(99,169,255,.1)}.wstep.done{color:#75d8ad}.wpane{display:none}.wpane.active{display:block}.result{display:none;margin-top:12px;padding:12px;border:1px solid rgba(72,199,142,.25);border-radius:10px;background:rgba(72,199,142,.055)}.result.show{display:block}.result h4{margin:0 0 5px;color:#8de2bd}.result p{margin:0;color:var(--muted);font-size:10px}.timerclock{text-align:center;padding:13px;font-size:44px;font-weight:850;letter-spacing:-.05em;font-variant-numeric:tabular-nums}.timerstate{text-align:center;color:var(--muted);font-size:10px}.timercontrols{display:flex;justify-content:center;gap:8px;margin:12px 0 18px}.searchbox{position:relative}.searchbox svg{position:absolute;left:12px;top:12px;width:17px;height:17px;color:var(--muted)}.searchbox input{padding-left:38px}.searchresults{display:grid;gap:7px;margin-top:11px}.searchresult{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:9px;padding:9px;border:1px solid var(--soft);border-radius:9px;background:rgba(255,255,255,.018);text-align:left;cursor:pointer}.searchresult:hover{border-color:rgba(99,169,255,.28)}.searchresult .iicon{width:34px;height:34px}.searchresult b{display:block;font-size:11px}.searchresult small{color:var(--muted2);font-size:9px}.bottomnav{display:none}
@media(max-width:1380px){.metrics{grid-template-columns:repeat(3,minmax(170px,1fr))}.grid{grid-template-columns:minmax(0,1fr) 330px}.hide1380{display:none}}
@media(max-width:1100px){:root{--sw:78px}.brand{justify-content:center;padding:0}.brand div:last-child,.navlabel,.nav span:nth-child(2),.count,.env span{display:none}.nav{justify-content:center}.sidefoot{padding:9px}.env{display:grid;place-items:center}.grid{grid-template-columns:minmax(0,1fr) 310px}.newlabel{display:none}}
@media(max-width:930px){.grid{grid-template-columns:1fr}.rail{grid-template-columns:repeat(2,minmax(0,1fr))}.rail .ai{grid-column:1/-1}.pagehead{flex-direction:column}.actions{justify-content:flex-start}.timerpill{width:40px;justify-content:center;padding:0}.timerpill b{display:none}}
@media(max-width:760px){body{padding-bottom:calc(68px + env(safe-area-inset-bottom))}.app{display:block}.sidebar{position:fixed;left:0;width:min(292px,84vw);transform:translateX(-105%);transition:.22s ease;box-shadow:var(--shadow);z-index:1000}.sidebar.open{transform:translateX(0)}.brand{justify-content:flex-start;padding:0 18px}.brand div:last-child,.navlabel,.nav span:nth-child(2),.count,.env span{display:initial}.nav{justify-content:flex-start}.env{display:block}.mobileMenu{display:grid}.topbar{height:62px;padding:9px 10px}.searchbtn{min-width:40px;max-width:40px;justify-content:center;padding:0}.searchbtn span,.searchbtn .key{display:none}.topHide,.timerpill,.avatar{display:none}.workspace{padding:15px 11px 28px}.pagehead{gap:12px}.actions{width:100%;flex-wrap:nowrap;overflow:auto;scrollbar-width:none}.actions .btn{flex:none}.commandmain small{display:none}.command .btn span{display:none}.metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.metric{min-height:122px;padding:11px}.metric strong{font-size:22px}.rail{grid-template-columns:1fr}.rail .ai{grid-column:auto}.phead{align-items:flex-start}.pactions .tabs{display:none}.toolbar{flex-direction:column;align-items:flex-start}.chips{width:100%}.bulk.show{width:100%;justify-content:space-between}.tablewrap{overflow:visible}table,thead,tbody,tr,th,td{display:block;width:100%}thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}tbody{padding:8px}tbody tr{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:8px;padding:10px;margin-bottom:8px;border:1px solid var(--soft);border-radius:11px;background:rgba(255,255,255,.018)}td{padding:0;border:0}.c0{grid-column:1;grid-row:1;width:auto}.c1{grid-column:2;grid-row:1;width:auto}.c7{grid-column:3;grid-row:1;width:auto}.c2,.c3,.c4,.c5,.c6{grid-column:2/4;width:auto;display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:7px;border-top:1px solid var(--soft)}.c2:before,.c3:before,.c4:before,.c5:before,.c6:before{content:attr(data-label);color:var(--muted2);font-size:8px;font-weight:900;text-transform:uppercase}.c2>span,.c3>div,.c4>div{text-align:right}.owner{justify-content:flex-end}.pname,.pmeta{white-space:normal}.event{grid-template-columns:48px 16px minmax(0,1fr)}.event>.badge{grid-column:3;justify-self:start}.auditfoot{align-items:flex-start;flex-direction:column}.drawer{top:auto;bottom:0;width:100%;height:min(88vh,760px);border-left:0;border-top:1px solid var(--line);border-radius:18px 18px 0 0;transform:translateY(104%)}.drawer.open{transform:translateY(0)}.modal{left:0;top:auto;bottom:0;width:100%;max-height:90vh;border-radius:18px 18px 0 0;transform:translateY(20px)}.modal.open{transform:translateY(0)}.form,.details,.options,.scenarios{grid-template-columns:1fr}.mfoot{flex-wrap:wrap}.mfoot .btn{flex:1}.bottomnav{position:fixed;z-index:500;left:0;right:0;bottom:0;height:calc(62px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(5,1fr);padding:5px 6px env(safe-area-inset-bottom);border-top:1px solid var(--soft);background:rgba(8,13,22,.96);backdrop-filter:blur(15px)}.bottomnav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border:0;border-radius:8px;background:transparent;color:var(--muted2);font-size:8px}.bottomnav button.active{background:rgba(99,169,255,.07);color:var(--blue)}.bottomnav svg{width:18px;height:18px}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;animation-duration:.001ms!important;transition-duration:.001ms!important}}
/* Complementos específicos da tela Minha área de trabalho */
button.badge{font-family:inherit;cursor:pointer}.badgeButton{background:rgba(99,169,255,.055);border-color:rgba(99,169,255,.2);color:#a9ceff}.badgeButton:before{background:var(--blue)}.badge.live{border-color:rgba(72,199,142,.24);background:rgba(72,199,142,.06);color:#80ddb4}.badge.danger{border-color:rgba(240,107,117,.26);background:rgba(240,107,117,.08);color:#ff969f}.badge.warn{border-color:rgba(240,189,89,.26);background:rgba(240,189,89,.08);color:#f5ca74}.badge.info{border-color:rgba(99,169,255,.25);background:rgba(99,169,255,.08);color:#9ac7ff}.badge.good{border-color:rgba(72,199,142,.25);background:rgba(72,199,142,.08);color:#7bddb2}.badge.muted{color:#a7b4c4}.badge.muted:before{background:var(--muted2)}
.commandmain>div:last-child{display:grid;min-width:0}.commandmain strong{font-size:12px}.commandmain span{overflow:hidden;color:var(--muted);font-size:10px;white-space:nowrap;text-overflow:ellipsis}.commandmain small{color:var(--blue);font-size:8px;font-weight:900;letter-spacing:.1em}.commandicon svg{width:17px;height:17px}
.btn.slim{min-height:31px;padding:5px 9px;font-size:10px}.btn.accent{border-color:rgba(165,140,244,.35);background:linear-gradient(180deg,rgba(113,82,210,.9),rgba(91,65,178,.9));box-shadow:0 8px 24px rgba(94,65,180,.16)}.btn.approve{border-color:rgba(72,199,142,.34);background:rgba(72,199,142,.1);color:#8ce2ba}.btn.dangerBtn{border-color:rgba(240,107,117,.3);background:rgba(240,107,117,.08);color:#ff9ba3}.btn.full{width:100%}.linkbtn{padding:0;border:0;background:transparent;color:var(--blue);font:inherit;font-size:10px;font-weight:850;cursor:pointer}.linkbtn:hover{text-decoration:underline}.filterCount{min-width:18px;height:18px;display:grid;place-items:center;border-radius:999px;background:rgba(99,169,255,.12);color:#a9ceff;font-size:9px}.noPad{padding:0!important}.pbody.compact{padding:9px 12px}.subline{display:block;margin-top:3px;color:var(--muted2);font-size:9px}.psmall{font-size:10px}
.metric{--accent:var(--blue)}.metric.danger{--accent:var(--red)}.metric.warn{--accent:var(--yellow)}.metric.good{--accent:var(--green)}.metric.info{--accent:var(--blue)}.metric.integration{--accent:var(--gold)}.metricTop i{color:var(--accent);font-size:9px;font-style:normal;font-weight:850}.metricFoot{display:flex;align-items:center;justify-content:space-between;gap:7px;margin-top:auto;padding-top:9px;color:var(--muted);font-size:9px}.metricFoot b{max-width:70%;overflow:hidden;color:#c6d2df;font-size:9px;white-space:nowrap;text-overflow:ellipsis}.metricFoot span{color:var(--accent);font-weight:850}.metric:focus-visible{outline-color:var(--accent)}
.toolbar{min-height:49px}.chips{overflow:auto;scrollbar-width:none}.chip b{margin-left:4px;color:inherit}.bulk{display:none}.bulk.show{display:flex}.bulk span{font-size:10px}.bulk .rowbtn{width:25px;height:25px}.tablewrap{max-width:100%;overflow:auto}.tablewrap table{min-width:900px}.prio{align-items:flex-start}.pmark.red{background:var(--red);box-shadow:0 0 0 4px rgba(240,107,117,.08)}.pmark.yellow{background:var(--yellow);box-shadow:0 0 0 4px rgba(240,189,89,.08)}.pmark.purple{background:var(--purple);box-shadow:0 0 0 4px rgba(165,140,244,.08)}.pmark.blue{background:var(--blue);box-shadow:0 0 0 4px rgba(99,169,255,.08)}.pmark.green{background:var(--green);box-shadow:0 0 0 4px rgba(72,199,142,.08)}.pname{padding:0;border:0;background:none;color:#e7eef7;text-align:left;cursor:pointer}.pname:hover{color:#a9ceff}.pmeta{display:flex;gap:5px;flex-wrap:wrap}.pmeta span:not(:last-child):after{content:"·";margin-left:5px;color:var(--muted2)}.plink{color:var(--blue)!important;font-weight:850}.owner .mini.blue,.mini.blue{background:rgba(99,169,255,.1);color:#9ac8ff}.owner .mini.gold,.mini.gold{background:rgba(215,181,109,.1);color:#e9ce8f}.source{display:inline-flex;align-items:center;gap:5px;padding:4px 7px;border:1px solid var(--soft);border-radius:7px;background:rgba(255,255,255,.02);color:#b8c5d5;font-size:9px;cursor:pointer}.statusdot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--muted2)}.statusdot.ok{background:var(--green)}.statusdot.pending{background:var(--yellow)}.statusdot.error{background:var(--red)}.deadline.urgent b{color:#ff949d}.tfoot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 13px;border-top:1px solid var(--soft);color:var(--muted2);font-size:9px}
.aiSpark{color:var(--purple)}.aiSummary{padding:12px;border:1px solid rgba(165,140,244,.18);border-radius:11px;background:linear-gradient(145deg,rgba(165,140,244,.07),rgba(99,169,255,.025))}.aiSummary small{color:#b4a4f7;font-size:8px;font-weight:900;letter-spacing:.1em}.aiSummary strong{display:block;margin:5px 0;font-size:12px;line-height:1.35}.aiSummary p{margin:0;color:var(--muted);font-size:10px}.insight{grid-template-columns:25px minmax(0,1fr) auto}.rank{width:23px;height:23px;display:grid;place-items:center;border-radius:7px;font-size:9px;font-weight:900}.rank.danger{background:rgba(240,107,117,.1);color:#ff979f}.rank.warn{background:rgba(240,189,89,.1);color:#f5ca75}.rank.info{background:rgba(99,169,255,.1);color:#9bc8ff}.auditfoot button{font-size:9px}
.approval{padding:11px 0;border-bottom:1px solid var(--soft)}.approval:first-child{padding-top:2px}.approval:last-child{border-bottom:0}.approvalTop{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}.approvalTop>div{min-width:0}.approvalTop b,.miniApproval b{display:block;margin:6px 0 2px;font-size:10px}.approvalTop small,.miniApproval small{display:block;color:var(--muted2);font-size:9px}.approvalTop>strong{flex:none;color:#e8d199;font-size:12px;text-align:right}.approvalTop>strong small{font-size:8px}.approvalMeta{display:flex;justify-content:space-between;gap:8px;margin:8px 0;color:var(--muted2);font-size:8px}.approvalBtns{display:flex;justify-content:flex-end;gap:6px}.miniApproval{display:flex;align-items:center;justify-content:space-between;gap:8px}
.iicon.blue{background:rgba(99,169,255,.09);color:#9dcaff}.iicon.purple{background:rgba(165,140,244,.09);color:#bcaefa}.iicon.green{background:rgba(72,199,142,.09);color:#82dfb6}.integration .badge{margin-left:auto}.prod{grid-template-columns:repeat(3,1fr)}.barwrap span{display:flex;justify-content:space-between}.barwrap i{font-style:normal}.pageAudit{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:13px;padding:10px 12px;border:1px solid var(--soft);border-radius:10px;background:rgba(255,255,255,.018);color:var(--muted2);font-size:9px}.pageAudit>div{display:flex;align-items:center;gap:8px}.pageAudit .linkbtn{margin-left:7px}
.mhead small{color:var(--gold);font-size:8px;font-weight:900;letter-spacing:.1em}.mhead h2{margin:2px 0 0}.mfoot{align-items:center;justify-content:space-between}.mfoot>div{display:flex;align-items:center;gap:7px}.permission{padding:0;border:0;background:none;color:var(--muted2);font-size:9px}.searchbox{display:block}.searchbox input{width:100%;height:42px;border:1px solid var(--line);border-radius:10px;background:#0a121e;color:var(--text)}.searchbox kbd{position:absolute;right:10px;top:11px;padding:2px 6px;border:1px solid var(--line);border-radius:5px;background:#0c1421;color:var(--muted2);font-size:9px}.searchHint,.sectionTitle{margin:14px 0 7px;color:var(--muted2);font-size:9px;font-weight:900;letter-spacing:.09em;text-transform:uppercase}.wizardsteps{margin:0;padding:12px 16px;border-bottom:1px solid var(--soft)}.wpane{display:none}.wpane.active{display:block}.options{grid-template-columns:repeat(2,minmax(0,1fr))}.option{position:relative;display:grid;grid-template-columns:36px minmax(0,1fr) 18px;align-items:center;min-height:76px}.option>i,.scenario>i{display:none;margin-left:auto;color:var(--green);font-style:normal}.option.selected>i,.scenario.selected>i{display:block}.optionIcon{width:34px;height:34px;display:grid;place-items:center;border-radius:9px;background:rgba(99,169,255,.09);color:#a5cdff;font-size:9px;font-weight:900}.optionIcon.red{background:rgba(240,107,117,.09);color:#ff9ba3}.optionIcon.blue{background:rgba(99,169,255,.09);color:#9dcbff}.optionIcon.gold{background:rgba(215,181,109,.09);color:#e9cc88}.form.twoCol{grid-template-columns:repeat(2,minmax(0,1fr))}.span2{grid-column:1/-1}.field>span{color:#b8c4d2;font-size:9px;font-weight:800}.confirmCard,.selectionSummary{padding:12px;border:1px solid var(--soft);border-radius:11px;background:rgba(255,255,255,.02)}.confirmCard h3,.selectionSummary h3{margin:0 0 7px;font-size:13px}.confirmCard .details{margin-top:8px}.contextNote,.permissionBox{margin-top:12px;padding:11px;border:1px solid var(--soft);border-radius:10px;background:rgba(255,255,255,.018)}.contextNote b,.permissionBox b{display:block;font-size:10px}.contextNote p{margin:4px 0 0;color:var(--muted);font-size:9px}.permissionBox{border-color:rgba(240,189,89,.22);background:rgba(240,189,89,.045)}.permissionBox span,.permissionBox small{display:block;margin-top:4px;color:var(--muted);font-size:9px}.scenario{position:relative}.scenario.selected{border-color:var(--blue);background:rgba(99,169,255,.08)}.customPeriod{margin-top:10px}.timerstate{display:flex;align-items:center;justify-content:center;gap:7px}.compactAudit{margin-top:12px}.approvalActionGroup{display:flex;gap:7px}.fourCols{grid-template-columns:repeat(4,minmax(0,1fr))}.selectionSummary{margin-bottom:12px}.modalIntro{margin:0 0 12px;color:var(--muted);font-size:10px}.stateGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.stateChoice{display:flex;align-items:center;gap:9px;min-height:72px;padding:9px;border:1px solid var(--soft);border-radius:10px;background:rgba(255,255,255,.02);text-align:left;cursor:pointer}.stateChoice:hover,.stateChoice.selected{border-color:rgba(99,169,255,.45);background:rgba(99,169,255,.07)}.stateChoice b{display:block;font-size:10px}.stateChoice small{display:block;color:var(--muted2);font-size:8px}.stateGlyph{width:29px;height:29px;display:grid;place-items:center;flex:none;border-radius:8px;background:rgba(255,255,255,.04);color:var(--muted);font-weight:900}.stateGlyph.green{background:rgba(72,199,142,.09);color:#7eddb3}.stateGlyph.blue{background:rgba(99,169,255,.09);color:#9bc8ff}.stateGlyph.yellow{background:rgba(240,189,89,.09);color:#f3c974}.stateGlyph.red{background:rgba(240,107,117,.09);color:#ff969e}.stateGlyph.purple{background:rgba(165,140,244,.09);color:#b9a9f9}.mobileActionGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.mobileActionGrid button{min-height:78px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border:1px solid var(--soft);border-radius:11px;background:rgba(255,255,255,.02);color:#bfd0e4;font-size:18px}.mobileActionGrid span{font-size:9px}.mobilePlus{width:32px;height:32px;display:grid;place-items:center;border-radius:10px;background:linear-gradient(180deg,#3989ed,#2f75d0);color:#fff;font-size:22px}.bottomnav button{position:relative}.bottomnav button>i{position:absolute;top:4px;right:20%;min-width:15px;height:15px;display:grid;place-items:center;border-radius:999px;background:var(--red);color:#fff;font-style:normal;font-size:8px}
.alt{padding:12px}.state{min-height:260px;display:grid;place-items:center;padding:24px;text-align:center}.state>div{max-width:420px}.stateicon{width:48px;height:48px;display:grid;place-items:center;margin:0 auto 11px;border:1px solid var(--soft);border-radius:14px;background:rgba(255,255,255,.025);color:var(--blue);font-size:20px}.state h3{margin:0 0 5px;font-size:14px}.state p{margin:0;color:var(--muted);font-size:10px}.stateBtns{display:flex;justify-content:center;flex-wrap:wrap;gap:7px;margin-top:13px}.skeletons{display:grid;gap:8px;padding:5px}.skrow{display:grid;grid-template-columns:26px minmax(170px,2fr) minmax(100px,1fr) minmax(100px,1fr) 90px;gap:10px;padding:11px;border:1px solid var(--soft);border-radius:9px}.sk{height:12px;border-radius:5px;background:linear-gradient(90deg,rgba(255,255,255,.04),rgba(255,255,255,.09),rgba(255,255,255,.04));background-size:220% 100%;animation:shine 1.3s linear infinite}.sk.circle{width:14px;height:14px;border-radius:50%}@keyframes shine{to{background-position:-220% 0}}.stateBanner{display:flex;align-items:flex-start;gap:10px;padding:11px;border:1px solid var(--soft);border-radius:10px;background:rgba(255,255,255,.02)}.stateBanner b{display:block;font-size:10px}.stateBanner small{color:var(--muted);font-size:9px}
.drawer .result{display:block}.drawerActionBar{display:flex;gap:7px;flex-wrap:wrap}.sourceCard{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px;border:1px solid var(--soft);border-radius:9px;background:rgba(255,255,255,.018)}.sourceCard b{display:block;font-size:10px}.sourceCard small{color:var(--muted2);font-size:9px}.ruleList{display:grid;gap:7px}.ruleItem{display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:8px;padding:9px;border:1px solid var(--soft);border-radius:9px;background:rgba(255,255,255,.018)}.ruleItem>i{width:26px;height:26px;display:grid;place-items:center;border-radius:8px;background:rgba(99,169,255,.08);color:#9ac8ff;font-style:normal;font-size:9px;font-weight:900}.ruleItem b{display:block;font-size:10px}.ruleItem small{color:var(--muted2);font-size:8px}.toggleRow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--soft)}.toggleRow b{display:block;font-size:10px}.toggleRow small{color:var(--muted2);font-size:8px}.switch{position:relative;width:37px;height:21px;flex:none}.switch input{position:absolute;opacity:0}.switch i{position:absolute;inset:0;border-radius:999px;background:#27364b;cursor:pointer}.switch i:after{content:"";position:absolute;left:3px;top:3px;width:15px;height:15px;border-radius:50%;background:#d4dce7;transition:.16s}.switch input:checked+i{background:#317bd8}.switch input:checked+i:after{transform:translateX(16px)}
@media(max-width:1100px){.pageAudit{align-items:flex-start;flex-direction:column}.fourCols{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.commandmain span{display:none}.metricTop{display:block}.metricTop i{display:block;margin-top:3px}.metricFoot{display:block}.metricFoot span{display:block;margin-top:4px}.tablewrap table{min-width:0}.tablewrap colgroup{display:none}.tablewrap tbody tr{display:grid}.tablewrap tbody td{display:block;width:auto}.tablewrap tbody td:nth-child(1){grid-column:1;grid-row:1}.tablewrap tbody td:nth-child(2){grid-column:2;grid-row:1}.tablewrap tbody td:nth-child(8){grid-column:3;grid-row:1}.tablewrap tbody td:nth-child(n+3):nth-child(-n+7){grid-column:2/4;display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:7px;border-top:1px solid var(--soft)}.tablewrap tbody td:nth-child(3):before{content:"Responsável"}.tablewrap tbody td:nth-child(4):before{content:"Próxima ação"}.tablewrap tbody td:nth-child(5):before{content:"Prazo"}.tablewrap tbody td:nth-child(6):before{content:"Origem"}.tablewrap tbody td:nth-child(7):before{content:"Status"}.tablewrap tbody td:nth-child(n+3):nth-child(-n+7):before{color:var(--muted2);font-size:8px;font-weight:900;text-transform:uppercase}.tablewrap tbody td:nth-child(n+3):nth-child(-n+7)>*{margin-left:auto;text-align:right}.tablewrap .pmeta{display:none}.tablewrap .owner{justify-content:flex-end}.pageAudit{display:none}.mfoot{align-items:stretch}.mfoot>div,.approvalActionGroup{width:100%;display:grid;grid-template-columns:1fr}.fourCols,.stateGrid,.form.twoCol,.options{grid-template-columns:1fr}.span2{grid-column:auto}.stateGrid{max-height:54vh;overflow:auto}.approvalActionGroup .btn{width:100%}.searchbox kbd{display:none}.skrow{grid-template-columns:22px 1fr 80px}.skrow .sk:nth-child(n+4){display:none}.pactions{flex-wrap:wrap}.command{align-items:flex-start}.command>.btn{padding:8px}.pagehead .actions{padding-bottom:2px}.mobileActionGrid{grid-template-columns:repeat(3,1fr)}}


/* Ajustes finais de legibilidade operacional */
.owner>div{min-width:0}.owner b{display:block;font-size:10px;line-height:1.2}.owner small{display:block;margin-top:2px;color:var(--muted2);font-size:8px;line-height:1.2}.bars{height:auto;display:grid;grid-template-columns:1fr;gap:9px;align-items:stretch;margin-top:13px}.barwrap{height:auto;display:grid;gap:5px;align-items:stretch}.barwrap span{display:flex;align-items:center;justify-content:space-between;gap:8px}.barwrap span b{font-size:9px}.barwrap span i{color:var(--muted2);font-size:8px}.bar{width:100%;max-width:none;height:6px;min-height:6px;border-radius:999px;background:rgba(99,169,255,.09);overflow:hidden}.bar>i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,rgba(99,169,255,.78),rgba(99,169,255,.38))}.prod strong{display:block;font-size:13px}.prod small{display:block;margin-top:2px}.metric>small{display:block}.metric strong{word-break:normal}.integration small{line-height:1.35}
.alt:not([hidden]){display:block}
</style>
</head>
<body>
<div class="app">
<aside class="sidebar" id="sidebar" aria-label="Navegação principal">
  <div class="brand"><div class="mark">L·</div><div><b>LegalOS</b><small>Operação jurídica · Demo</small></div></div>
  <div class="navscroll">
    <div class="navlabel">Central de Comando</div>
    <button class="nav active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="4" rx="2"/><rect x="14" y="11" width="7" height="10" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/></svg><span>Minha área de trabalho</span></button>
    <button class="nav" data-generic="Visão executiva"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V9M10 19V5M16 19v-7M22 19V3"/></svg><span>Visão executiva</span></button>
    <button class="nav" data-generic="Fila unificada"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span>Fila unificada</span><i class="count">18</i></button>
    <div class="navlabel">Operação</div>
    <button class="nav" data-generic="Processos e prazos"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16v13H4zM8 7V4h8v3M8 12h8M8 16h5"/></svg><span>Processos e prazos</span><i class="count">7</i></button>
    <button class="nav" data-generic="Pessoas e clientes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 2.7-7 6-7s6 3 6 7M17 11c2.3.5 4 2.8 4 5.5"/></svg><span>Pessoas e clientes</span></button>
    <button class="nav" data-generic="Documentos"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/></svg><span>Documentos</span><i class="count">3</i></button>
    <button class="nav" data-generic="Contratos"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3h14v18H5zM9 7h6M9 11h6M9 15h4"/></svg><span>Contratos</span></button>
    <button class="nav" data-generic="CRM e propostas"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V5h16v14zM4 8l8 5 8-5"/></svg><span>CRM e propostas</span><i class="count">5</i></button>
    <button class="nav" data-generic="Financeiro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/></svg><span>Financeiro</span></button>
    <div class="navlabel">Gestão</div>
    <button class="nav" data-generic="Relatórios"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 20V10h4v10zM10 20V4h4v16zM15 20v-7h4v7z"/></svg><span>Relatórios</span></button>
    <button class="nav" id="autoNav"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg><span>Automações</span><i class="count">4</i></button>
    <button class="nav" data-generic="Administração"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></svg><span>Administração</span></button>
  </div>
  <div class="sidefoot"><div class="env"><b><i class="dot"></i><span>Ambiente demonstrativo</span></b><span>Dados fictícios · auditoria local</span></div></div>
</aside>
<div class="shell">
<header class="topbar">
  <button class="iconbtn mobileMenu" id="menuBtn" aria-label="Abrir menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <button class="searchbtn" id="searchBtn"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><span>Buscar processos, clientes, documentos, contratos ou comandos...</span><i class="key">⌘ K</i></button>
  <div class="topactions">
    <button class="btn primary" id="newBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg><span class="newlabel">Novo</span></button>
    <button class="timerpill" id="timerTop"><i class="dot"></i><b id="topClock">00:00:00</b></button>
    <button class="iconbtn topHide" id="notifBtn" aria-label="Notificações"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg><i class="ibadge">6</i></button>
    <button class="iconbtn topHide" id="autoBtn" aria-label="Fila de automações"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 7h14M5 12h14M5 17h8"/><circle cx="18" cy="17" r="3"/></svg><i class="ibadge" style="background:var(--purple)">4</i></button>
    <button class="iconbtn topHide hide1380" id="integrationBtn" aria-label="Integrações"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 12h8M12 8v8M6 4h12l2 4v8l-2 4H6l-2-4V8z"/></svg><i class="ibadge" style="background:var(--yellow);color:#2b2108">3</i></button>
    <button class="iconbtn" id="aiTop" aria-label="IA contextual" style="color:#c4b6ff"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5zM18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z"/></svg></button>
    <button class="avatar" id="userBtn">MA</button>
  </div>
</header>
<main class="workspace" id="mainContent">
  <nav class="breadcrumb" aria-label="Caminho da página"><span>Central de Comando</span><b>/</b><strong>Minha área de trabalho</strong></nav>

  <section class="pagehead" aria-labelledby="pageTitle">
    <div>
      <div class="kicker">Operação de hoje · sexta-feira, 19 de junho de 2026</div>
      <h1 id="pageTitle">Minha área de trabalho</h1>
      <p class="subtitle">Prioridades, riscos, agenda e decisões do escritório em uma visão rastreável — sem perder o vínculo com cada caso.</p>
      <div class="meta">
        <span class="badge live"><i></i>Dados consolidados</span>
        <span class="badge">Escopo: escritório</span>
        <span class="badge">Atualizado às <b id="lastUpdate">14:32</b></span>
        <button class="badge badgeButton" id="stateBtn" type="button">Visualizar estados da tela</button>
      </div>
    </div>
    <div class="actions" aria-label="Ações da página">
      <button class="btn" id="personalizeBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6"/></svg>Personalizar</button>
      <button class="btn" id="periodBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg><span id="periodLabel">Hoje</span></button>
      <button class="btn" id="refreshBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>Atualizar</button>
      <button class="btn" id="exportBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>Exportar</button>
      <button class="btn accent" id="analyzeBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6zM18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>Analisar com IA</button>
    </div>
  </section>

  <section class="command" aria-label="Pulso operacional">
    <div class="commandmain">
      <div class="commandicon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg></div>
      <div><small>LEITURA OPERACIONAL</small><strong>3 decisões exigem atenção antes das 16h</strong><span>Um prazo crítico, uma publicação ainda não classificada e uma aprovação financeira com impacto no faturamento.</span></div>
    </div>
    <button class="btn gold" id="criticalBtn">Abrir roteiro crítico <span aria-hidden="true">→</span></button>
  </section>

  <section class="metrics" id="metrics" aria-label="Indicadores críticos">
    <button class="metric danger" data-item="P-1048">
      <div class="metricTop"><span>Prazo crítico</span><i>↑ 1 desde 11h</i></div>
      <strong>1</strong><small>vence em 2h 28min</small>
      <div class="metricFoot"><b>Manifestação · Atlas Equipamentos</b><span>Abrir item →</span></div>
    </button>
    <button class="metric warn" data-item="PUB-223">
      <div class="metricTop"><span>Publicações a tratar</span><i>2 novas</i></div>
      <strong>4</strong><small>1 com confiança baixa</small>
      <div class="metricFoot"><b>Triagem e validação humana</b><span>Revisar fila →</span></div>
    </button>
    <button class="metric purple" data-drawer="approvals">
      <div class="metricTop"><span>Aprovações pendentes</span><i>R$ 38,4 mil</i></div>
      <strong>3</strong><small>2 financeiras · 1 documento</small>
      <div class="metricFoot"><b>Mais antiga há 6h</b><span>Decidir →</span></div>
    </button>
    <button class="metric good" data-drawer="production">
      <div class="metricTop"><span>Produção registrada</span><i>+12% vs. média</i></div>
      <strong>31h42</strong><small>74% faturável</small>
      <div class="metricFoot"><b>Meta diária: 42h</b><span>Ver composição →</span></div>
    </button>
    <button class="metric info" data-item="FIN-490">
      <div class="metricTop"><span>Faturamento em risco</span><i>1 divergência</i></div>
      <strong>R$ 18,7 mil</strong><small>apontamentos sem vínculo</small>
      <div class="metricFoot"><b>Grupo Horizonte S.A.</b><span>Conciliar →</span></div>
    </button>
    <button class="metric integration" data-integration="diario">
      <div class="metricTop"><span>Integrações</span><i>3 requerem ação</i></div>
      <strong>9/12</strong><small>fontes atualizadas</small>
      <div class="metricFoot"><b>Diário oficial atrasado</b><span>Diagnosticar →</span></div>
    </button>
  </section>

  <div class="grid">
    <div class="stack">
      <section class="panel" aria-labelledby="priorityTitle">
        <div class="phead">
          <div><div class="ptitle" id="priorityTitle">Fila de prioridades</div><div class="psub">Ordenada por risco, prazo e dependências · regras explicáveis</div></div>
          <div class="pactions"><button class="btn slim" id="queueFilterBtn">Filtros <span class="filterCount">3</span></button><button class="btn slim" id="queueRulesBtn">Como foi priorizado?</button></div>
        </div>
        <div class="pbody noPad">
          <div class="toolbar">
            <div class="chips" role="tablist" aria-label="Filtro da fila">
              <button class="chip active" data-queue="all">Todos <b>18</b></button>
              <button class="chip" data-queue="critical">Críticos <b>3</b></button>
              <button class="chip" data-queue="mine">Comigo <b>7</b></button>
              <button class="chip" data-queue="approval">Aprovação <b>3</b></button>
              <button class="chip" data-queue="blocked">Bloqueados <b>2</b></button>
            </div>
            <div class="bulk" id="bulkBar" aria-live="polite"><span><b id="selectedCount">0</b> selecionados</span><button class="btn slim" id="bulkDelegateBtn">Delegar</button><button class="btn slim" id="bulkStatusBtn">Alterar status</button><button class="rowbtn" id="clearSelection" aria-label="Limpar seleção">×</button></div>
          </div>
          <div id="queueData">
            <div class="tablewrap">
              <table aria-label="Itens prioritários">
                <colgroup><col class="c0"><col class="c1"><col class="c2"><col class="c3"><col class="c4"><col class="c5"><col class="c6"><col class="c7"></colgroup>
                <thead><tr><th><input type="checkbox" id="selectAll" aria-label="Selecionar todos"></th><th>Prioridade / item</th><th>Responsável</th><th>Próxima ação</th><th>Prazo</th><th>Origem</th><th>Status</th><th aria-label="Ações"></th></tr></thead>
                <tbody id="priorityRows">
                  <tr data-row="P-1048" data-filter="critical mine">
                    <td><input class="rowcheck" type="checkbox" value="P-1048" aria-label="Selecionar P-1048"></td>
                    <td><div class="prio"><span class="pmark red"></span><div><button class="pname" data-item="P-1048">Manifestação sobre tutela provisória</button><div class="pmeta"><span class="plink">P-1048</span><span>Atlas Equipamentos Ltda.</span><span>Contencioso empresarial</span></div></div></div></td>
                    <td><div class="owner"><span class="mini">MO</span><div><b>Maria Demo</b><small>Coordenação</small></div></div></td>
                    <td><b class="psmall">Revisar minuta e protocolar</b><small class="subline">Depende da validação do anexo 04</small></td>
                    <td><div class="deadline urgent"><b>Hoje · 17:00</b><small>em 2h 28min</small></div></td>
                    <td><button class="source" data-item="P-1048"><i class="statusdot ok"></i>Processos</button></td>
                    <td><span class="badge danger">Risco alto</span></td>
                    <td><button class="rowbtn" data-item="P-1048" aria-label="Abrir P-1048">→</button></td>
                  </tr>
                  <tr data-row="PUB-223" data-filter="critical mine">
                    <td><input class="rowcheck" type="checkbox" value="PUB-223" aria-label="Selecionar PUB-223"></td>
                    <td><div class="prio"><span class="pmark yellow"></span><div><button class="pname" data-item="PUB-223">Classificar publicação fictícia de 19/06/2026</button><div class="pmeta"><span class="plink">PUB-223</span><span>Grupo Horizonte S.A.</span><span>Diário demonstrativo</span></div></div></div></td>
                    <td><div class="owner"><span class="mini blue">JS</span><div><b>João Exemplo</b><small>Controladoria</small></div></div></td>
                    <td><b class="psmall">Confirmar tipo e gerar prazo</b><small class="subline">IA: 68% de confiança · requer humano</small></td>
                    <td><div class="deadline"><b>Hoje · 16:00</b><small>em 1h 28min</small></div></td>
                    <td><button class="source" data-integration="diario"><i class="statusdot pending"></i>Diário</button></td>
                    <td><span class="badge warn">Aguardando revisão</span></td>
                    <td><button class="rowbtn" data-item="PUB-223" aria-label="Abrir PUB-223">→</button></td>
                  </tr>
                  <tr data-row="APR-081" data-filter="approval">
                    <td><input class="rowcheck" type="checkbox" value="APR-081" aria-label="Selecionar APR-081"></td>
                    <td><div class="prio"><span class="pmark purple"></span><div><button class="pname" data-item="APR-081">Aprovar proposta comercial v3</button><div class="pmeta"><span class="plink">APR-081</span><span>Atlas Equipamentos Ltda.</span><span>Proposta Demo 026</span></div></div></div></td>
                    <td><div class="owner"><span class="mini gold">LA</span><div><b>Luciana Amostra</b><small>Sócia responsável</small></div></div></td>
                    <td><b class="psmall">Validar desconto de 8%</b><small class="subline">Alçada: sócio · impacto anual estimado</small></td>
                    <td><div class="deadline"><b>Hoje · 17:30</b><small>solicitado há 6h</small></div></td>
                    <td><button class="source" data-item="APR-081"><i class="statusdot ok"></i>CRM</button></td>
                    <td><span class="badge purple">Aguardando aprovação</span></td>
                    <td><button class="rowbtn" data-item="APR-081" aria-label="Abrir APR-081">→</button></td>
                  </tr>
                  <tr data-row="FIN-490" data-filter="critical blocked">
                    <td><input class="rowcheck" type="checkbox" value="FIN-490" aria-label="Selecionar FIN-490"></td>
                    <td><div class="prio"><span class="pmark blue"></span><div><button class="pname" data-item="FIN-490">Conciliar apontamentos sem vínculo</button><div class="pmeta"><span class="plink">FIN-490</span><span>Grupo Horizonte S.A.</span><span>Pré-faturamento jun/2026</span></div></div></div></td>
                    <td><div class="owner"><span class="mini">RC</span><div><b>Rafael Cenário</b><small>Administrativo</small></div></div></td>
                    <td><b class="psmall">Associar 12 lançamentos</b><small class="subline">R$ 18.700 aguardam centro de custo</small></td>
                    <td><div class="deadline"><b>Hoje · 18:00</b><small>fechamento do lote</small></div></td>
                    <td><button class="source" data-item="FIN-490"><i class="statusdot error"></i>Financeiro</button></td>
                    <td><span class="badge info">Divergência</span></td>
                    <td><button class="rowbtn" data-item="FIN-490" aria-label="Abrir FIN-490">→</button></td>
                  </tr>
                  <tr data-row="DOC-315" data-filter="mine blocked">
                    <td><input class="rowcheck" type="checkbox" value="DOC-315" aria-label="Selecionar DOC-315"></td>
                    <td><div class="prio"><span class="pmark green"></span><div><button class="pname" data-item="DOC-315">Revisar Contrato Demo — versão 7</button><div class="pmeta"><span class="plink">DOC-315</span><span>Atlas Equipamentos Ltda.</span><span>Documento Demo</span></div></div></div></td>
                    <td><div class="owner"><span class="mini blue">JS</span><div><b>João Exemplo</b><small>Empresarial</small></div></div></td>
                    <td><b class="psmall">Resolver comentário da cláusula 12</b><small class="subline">Aguardando retorno do cliente</small></td>
                    <td><div class="deadline"><b>Seg · 10:00</b><small>bloqueado há 1 dia</small></div></td>
                    <td><button class="source" data-item="DOC-315"><i class="statusdot ok"></i>Documentos</button></td>
                    <td><span class="badge muted">Bloqueado</span></td>
                    <td><button class="rowbtn" data-item="DOC-315" aria-label="Abrir DOC-315">→</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="tfoot"><span>Mostrando 5 de 18 itens priorizados</span><button class="linkbtn" id="viewAllBtn">Abrir fila completa →</button></div>
          </div>
          <div class="alt" id="queueAlt" hidden></div>
        </div>
      </section>

      <section class="panel" aria-labelledby="agendaTitle">
        <div class="phead">
          <div><div class="ptitle" id="agendaTitle">Agenda e linha do tempo</div><div class="psub">Compromissos, marcos e dependências do período selecionado</div></div>
          <div class="pactions"><button class="btn slim" id="agendaNewBtn">Novo compromisso</button><button class="rowbtn" id="calendarIntegrationBtn" aria-label="Abrir integração de calendário">↗</button></div>
        </div>
        <div class="pbody">
          <div class="tabs" role="tablist" aria-label="Período da agenda"><button class="seg active" data-agenda="today">Hoje</button><button class="seg" data-agenda="week">Esta semana</button><button class="seg" data-agenda="deadlines">Só prazos</button></div>
          <div class="timeline" id="agendaTimeline" aria-live="polite"></div>
        </div>
      </section>
    </div>
    <aside class="stack rail" aria-label="Contexto operacional">
      <section class="panel ai" aria-labelledby="aiTitle">
        <div class="phead">
          <div><div class="ptitle" id="aiTitle"><span class="aiSpark">✦</span> IA contextual</div><div class="psub">Leitura assistiva · não executa ações</div></div>
          <span class="badge purple">Auditável</span>
        </div>
        <div class="pbody">
          <div class="aiSummary"><small>SÍNTESE DO MOMENTO</small><strong>O gargalo principal está entre publicação, validação e protocolo.</strong><p>Há risco de retrabalho porque o anexo 04 do item P-1048 ainda não foi validado e a publicação PUB-223 pode gerar prazo correlato.</p></div>
          <div class="insights">
            <button class="insight" data-ai="dependency"><span class="rank danger">1</span><div><b>Resolver dependência do P-1048</b><small>Reduz risco crítico antes das 15h</small></div><span>→</span></button>
            <button class="insight" data-ai="publication"><span class="rank warn">2</span><div><b>Validar a classificação da PUB-223</b><small>Confiança do modelo abaixo do limiar</small></div><span>→</span></button>
            <button class="insight" data-ai="billing"><span class="rank info">3</span><div><b>Conciliar FIN-490 em lote</b><small>12 registros compartilham a mesma causa</small></div><span>→</span></button>
          </div>
          <button class="btn accent full" id="aiPanelBtn">Abrir análise explicável</button>
          <div class="auditfoot"><span>Base: 18 itens, agenda e integrações</span><span>Gerada às 14:31 · IA-LOG-882</span></div>
        </div>
      </section>

      <section class="panel" aria-labelledby="approvalTitle">
        <div class="phead"><div><div class="ptitle" id="approvalTitle">Aprovações pendentes</div><div class="psub">Sua alçada · 3 decisões</div></div><button class="linkbtn" data-drawer="approvals">Ver todas</button></div>
        <div class="pbody compact">
          <article class="approval">
            <div class="approvalTop"><div><span class="badge purple">Comercial</span><b>Proposta Demo 026 · versão 3</b><small>Atlas Equipamentos Ltda. · desconto de 8%</small></div><strong>R$ 240 mil<small>/ano</small></strong></div>
            <div class="approvalMeta"><span>Solicitada por Maria Demo Oliveira</span><span>há 6h</span></div>
            <div class="approvalBtns"><button class="btn slim" data-item="APR-081">Analisar</button><button class="btn slim approve" data-approval="APR-081">Aprovar</button></div>
          </article>
          <article class="approval">
            <div class="approvalTop"><div><span class="badge warn">Financeiro</span><b>Pré-fatura PF-0626-018</b><small>Grupo Horizonte S.A. · ajuste de R$ 1.840</small></div><strong>R$ 18,7 mil</strong></div>
            <div class="approvalMeta"><span>Solicitada por Rafael Cenário</span><span>há 3h</span></div>
            <div class="approvalBtns"><button class="btn slim" data-item="FIN-490">Analisar</button><button class="btn slim approve" data-approval="FIN-490">Aprovar</button></div>
          </article>
          <article class="approval miniApproval">
            <div><span class="badge info">Documento</span><b>Política interna Demo v2</b><small>Publicação interna · controle de versão</small></div>
            <button class="rowbtn" data-approval="DOC-901" aria-label="Analisar aprovação do documento">→</button>
          </article>
        </div>
      </section>

      <section class="panel" aria-labelledby="integrationTitle">
        <div class="phead"><div><div class="ptitle" id="integrationTitle">Estados de integração</div><div class="psub">12 conectores · última verificação 14:30</div></div><button class="rowbtn" id="integrationRefreshBtn" aria-label="Verificar integrações">↻</button></div>
        <div class="pbody compact">
          <div class="ilist">
            <button class="integration" data-integration="diario"><span class="iicon">DO</span><div><b>Diário oficial demonstrativo</b><small><i class="statusdot error"></i>Erro recuperável · atraso de 47min</small></div><span class="badge danger">Diagnosticar</span></button>
            <button class="integration" data-integration="calendar"><span class="iicon blue">CA</span><div><b>Calendário corporativo</b><small><i class="statusdot pending"></i>Integração pendente · credencial</small></div><span class="badge warn">Concluir</span></button>
            <button class="integration" data-integration="billing"><span class="iicon purple">FI</span><div><b>Financeiro demonstrativo</b><small><i class="statusdot pending"></i>Dry-run pronto para revisão</small></div><span class="badge purple">Simular</span></button>
            <button class="integration" data-integration="documents"><span class="iicon green">DO</span><div><b>Documentos</b><small><i class="statusdot ok"></i>Sincronizado às 14:29</small></div><span class="badge good">Operante</span></button>
          </div>
          <button class="btn full slim" id="allIntegrationsBtn">Abrir central de integrações</button>
        </div>
      </section>

      <section class="panel" aria-labelledby="productionTitle">
        <div class="phead"><div><div class="ptitle" id="productionTitle">Produção do dia</div><div class="psub">31h42 registradas · equipe ativa</div></div><button class="btn slim" id="startTimerBtn">▶ Iniciar timer</button></div>
        <div class="pbody">
          <div class="prod"><div><strong>74%</strong><small>faturável</small></div><div><strong>23h27</strong><small>horas faturáveis</small></div><div><strong>8h15</strong><small>horas internas</small></div></div>
          <div class="bars" aria-label="Produção por área">
            <div class="barwrap"><span><b>Empresarial</b><i>11h24</i></span><div class="bar"><i style="width:86%"></i></div></div>
            <div class="barwrap"><span><b>Contencioso</b><i>9h18</i></span><div class="bar"><i style="width:70%"></i></div></div>
            <div class="barwrap"><span><b>Societário</b><i>6h10</i></span><div class="bar"><i style="width:47%"></i></div></div>
            <div class="barwrap"><span><b>Administrativo</b><i>4h50</i></span><div class="bar"><i style="width:37%"></i></div></div>
          </div>
          <div class="auditfoot"><span>Fonte: timers e lançamentos manuais</span><button class="linkbtn" data-drawer="production">Auditar apontamentos</button></div>
        </div>
      </section>
    </aside>
  </div>

  <footer class="pageAudit">
    <div><i class="statusdot ok"></i><span>Visão consolidada a partir de 8 módulos e 12 integrações. Dados fictícios para demonstração.</span></div>
    <div><span>Última consolidação: 19/06/2026 14:32 BRT</span><button class="linkbtn" id="sourceMapBtn">Ver mapa de fontes e auditoria</button></div>
  </footer>
</main>
</div>
</div>

<nav class="bottomnav" aria-label="Navegação móvel">
  <button class="active" data-mobile="home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="4" rx="2"/><rect x="14" y="11" width="7" height="10" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/></svg><span>Central</span></button>
  <button data-mobile="queue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span>Fila</span><i>18</i></button>
  <button id="mobileNew"><span class="mobilePlus">+</span><span>Novo</span></button>
  <button data-mobile="agenda"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg><span>Agenda</span></button>
  <button id="mobileMore"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg><span>Mais</span></button>
</nav>

<div class="backdrop" id="backdrop" aria-hidden="true"></div>

<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" aria-hidden="true">
  <div class="dhead"><div><div class="deye" id="drawerEye">CONTEXTO</div><h2 id="drawerTitle">Detalhes</h2></div><button class="close" data-close aria-label="Fechar painel">×</button></div>
  <div class="dtabs" id="drawerTabs" role="tablist"></div>
  <div class="dbody" id="drawerBody"></div>
  <div class="dfoot" id="drawerFoot"></div>
</aside>

<div class="modal" id="searchModal" role="dialog" aria-modal="true" aria-labelledby="searchTitle" aria-hidden="true">
  <div class="mhead"><div><small>BUSCA GLOBAL</small><h2 id="searchTitle">Encontrar no LegalOS</h2></div><button class="close" data-close aria-label="Fechar busca">×</button></div>
  <div class="mbody">
    <label class="searchbox"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="globalSearch" autocomplete="off" placeholder="Busque por cliente, processo, documento ou comando..."><kbd>ESC</kbd></label>
    <div class="searchHint">Sugestões operacionais</div>
    <div class="searchresults" id="searchResults"></div>
  </div>
  <div class="mfoot"><span>Resultados demonstrativos · nenhuma consulta externa</span><span>↑↓ navegar · Enter abrir</span></div>
</div>

<div class="modal wide" id="newModal" role="dialog" aria-modal="true" aria-labelledby="newTitle" aria-hidden="true">
  <div class="mhead"><div><small>NOVO REGISTRO</small><h2 id="newTitle">Criar com contexto preservado</h2></div><button class="close" data-close aria-label="Fechar assistente">×</button></div>
  <div class="wizardsteps" aria-label="Etapas"><div class="wstep active" data-step-indicator="1"><i>1</i><span>Tipo</span></div><div class="wstep" data-step-indicator="2"><i>2</i><span>Contexto</span></div><div class="wstep" data-step-indicator="3"><i>3</i><span>Confirmar</span></div></div>
  <div class="mbody">
    <section class="wpane" data-step="1">
      <div class="sectionTitle">O que você precisa criar?</div>
      <div class="options" id="newTypeOptions">
        <button class="option selected" data-newtype="Tarefa"><span class="optionIcon">TA</span><div><b>Tarefa</b><small>Atividade vinculada a cliente, caso ou documento</small></div><i>✓</i></button>
        <button class="option" data-newtype="Prazo"><span class="optionIcon red">PR</span><div><b>Prazo</b><small>Marco jurídico com responsável e regras de contagem</small></div><i>✓</i></button>
        <button class="option" data-newtype="Atendimento"><span class="optionIcon blue">AT</span><div><b>Atendimento</b><small>Registro de contato, orientação ou reunião</small></div><i>✓</i></button>
        <button class="option" data-newtype="Documento"><span class="optionIcon gold">DO</span><div><b>Documento</b><small>Peça, contrato, parecer ou arquivo controlado</small></div><i>✓</i></button>
      </div>
    </section>
    <section class="wpane" data-step="2" hidden>
      <div class="form twoCol">
        <label class="field span2"><span>Título</span><input class="input" id="newRecordTitle" value="Revisar pendência operacional" maxlength="120"></label>
        <label class="field"><span>Vincular a</span><select class="select" id="newLink"><option>Atlas Equipamentos Ltda. · P-1048</option><option>Grupo Horizonte S.A. · FIN-490</option><option>Contrato Demo · DOC-315</option><option>Sem vínculo — justificar</option></select></label>
        <label class="field"><span>Responsável</span><select class="select" id="newOwner"><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option><option>Luciana Amostra</option><option>Rafael Cenário</option></select></label>
        <label class="field"><span>Prioridade</span><select class="select" id="newPriority"><option>Normal</option><option>Alta</option><option>Crítica</option><option>Baixa</option></select></label>
        <label class="field"><span>Data e hora</span><input class="input" id="newDue" type="datetime-local" value="2026-06-19T17:30"></label>
        <label class="field span2"><span>Orientação</span><textarea class="textarea" id="newNotes">Validar fonte, vínculo e próxima ação antes de concluir.</textarea></label>
      </div>
    </section>
    <section class="wpane" data-step="3" hidden>
      <div class="confirmCard" id="newSummary"></div>
      <label class="checkline"><input type="checkbox" id="newConfirm"><span>Confirmo que revisei o vínculo, o responsável e o prazo. Esta ação será registrada na trilha de auditoria.</span></label>
      <div class="result" id="newResult" hidden></div>
    </section>
  </div>
  <div class="mfoot"><button class="btn" id="newBack" disabled>Voltar</button><div><span class="permission">Permissão: criação operacional</span><button class="btn primary" id="newNext">Continuar</button></div></div>
</div>
<div class="modal" id="periodModal" role="dialog" aria-modal="true" aria-labelledby="periodTitle" aria-hidden="true">
  <div class="mhead"><div><small>RECORTE TEMPORAL</small><h2 id="periodTitle">Filtrar período da operação</h2></div><button class="close" data-close aria-label="Fechar filtro">×</button></div>
  <div class="mbody">
    <div class="scenarios" id="periodOptions">
      <button class="scenario selected" data-period="Hoje" data-start="2026-06-19" data-end="2026-06-19"><b>Hoje</b><small>19/06/2026 · tempo real</small><i>✓</i></button>
      <button class="scenario" data-period="Esta semana" data-start="2026-06-15" data-end="2026-06-21"><b>Esta semana</b><small>15 a 21/06/2026</small><i>✓</i></button>
      <button class="scenario" data-period="Este mês" data-start="2026-06-01" data-end="2026-06-30"><b>Este mês</b><small>01 a 30/06/2026</small><i>✓</i></button>
      <button class="scenario" data-period="Personalizado"><b>Personalizado</b><small>Defina início e fim</small><i>✓</i></button>
    </div>
    <div class="form twoCol customPeriod" id="customPeriod" hidden>
      <label class="field"><span>Data inicial</span><input class="input" type="date" id="periodStart" value="2026-06-01"></label>
      <label class="field"><span>Data final</span><input class="input" type="date" id="periodEnd" value="2026-06-19"></label>
    </div>
    <div class="contextNote"><b>O que será recalculado</b><p>Indicadores, fila, agenda, produção e análise contextual. O filtro não altera registros nem dispara automações.</p></div>
  </div>
  <div class="mfoot"><span class="permission">Fonte: filtros locais do painel</span><button class="btn primary" id="applyPeriod">Aplicar e recalcular</button></div>
</div>

<div class="modal" id="filterModal" role="dialog" aria-modal="true" aria-labelledby="filterTitle" aria-hidden="true">
  <div class="mhead"><div><small>FILA DE PRIORIDADES</small><h2 id="filterTitle">Refinar itens operacionais</h2></div><button class="close" data-close aria-label="Fechar filtros">×</button></div>
  <div class="mbody">
    <div class="form twoCol">
      <label class="field"><span>Responsável</span><select class="select" id="filterOwner"><option value="all">Todos</option><option value="mine">Comigo</option><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option><option>Rafael Cenário</option></select></label>
      <label class="field"><span>Risco</span><select class="select" id="filterRisk"><option value="all">Todos</option><option value="critical">Crítico</option><option value="high">Alto</option><option value="normal">Normal</option></select></label>
      <label class="field"><span>Origem</span><select class="select" id="filterSource"><option>Todas as fontes</option><option>Processos</option><option>Diário</option><option>CRM</option><option>Financeiro</option><option>Documentos</option></select></label>
      <label class="field"><span>Status</span><select class="select" id="filterStatus"><option value="all">Todos</option><option value="approval">Aguardando aprovação</option><option value="blocked">Bloqueado</option><option>Em andamento</option></select></label>
    </div>
    <label class="checkline"><input type="checkbox" id="filterOnlyAction" checked><span>Mostrar somente itens com próxima ação definida</span></label>
    <div class="contextNote"><b>Filtros ativos no painel</b><p>Período: Hoje · Escopo: escritório · Itens concluídos: ocultos.</p></div>
  </div>
  <div class="mfoot"><button class="btn" id="clearFiltersBtn">Limpar filtros</button><button class="btn primary" id="applyQueueFilters">Aplicar filtros</button></div>
</div>

<div class="modal" id="exportModal" role="dialog" aria-modal="true" aria-labelledby="exportTitle" aria-hidden="true">
  <div class="mhead"><div><small>EXPORTAÇÃO CONTROLADA</small><h2 id="exportTitle">Preparar extrato da área de trabalho</h2></div><button class="close" data-close aria-label="Fechar exportação">×</button></div>
  <div class="mbody">
    <div class="form">
      <label class="field"><span>Formato</span><select class="select" id="exportFormat"><option value="csv">CSV — dados tabulares</option><option value="json">JSON — estrutura auditável</option><option value="html">HTML — relatório visual</option></select></label>
      <label class="field"><span>Escopo</span><select class="select" id="exportScope"><option value="visible">Itens visíveis e indicadores</option><option value="critical">Somente itens críticos</option><option value="all">Toda a fila do período</option></select></label>
      <label class="checkline"><input type="checkbox" id="exportSources" checked><span>Incluir fonte, vínculo, status e identificador de auditoria</span></label>
      <label class="checkline"><input type="checkbox" id="exportSensitive"><span>Reconheço que o arquivo deve permanecer em ambiente autorizado e será marcado como demonstrativo.</span></label>
    </div>
    <div class="permissionBox"><b>Permissão verificada</b><span>Perfil Administrador · exportação operacional permitida</span><small>Log previsto: EXP-DEMO-20260619-1432</small></div>
    <div class="result" id="exportResult" hidden></div>
  </div>
  <div class="mfoot"><span class="permission">Nenhum dado real será exportado</span><button class="btn primary" id="prepareExportBtn">Revisar e gerar arquivo</button></div>
</div>

<div class="modal" id="timerModal" role="dialog" aria-modal="true" aria-labelledby="timerTitle" aria-hidden="true">
  <div class="mhead"><div><small>REGISTRO DE PRODUÇÃO</small><h2 id="timerTitle">Timer de atividade</h2></div><button class="close" data-close aria-label="Fechar timer">×</button></div>
  <div class="mbody">
    <div class="timerstate"><i class="statusdot" id="timerStatusDot"></i><span id="timerStatusText">Pronto para iniciar</span></div>
    <div class="timerclock" id="timerClock">00:00:00</div>
    <div class="form">
      <label class="field"><span>Vínculo obrigatório</span><select class="select" id="timerLink"><option>P-1048 · Atlas Equipamentos Ltda.</option><option>DOC-315 · Contrato Demo</option><option>FIN-490 · Grupo Horizonte S.A.</option><option>Atividade interna · Administração</option></select></label>
      <label class="field"><span>Descrição</span><input class="input" id="timerDescription" value="Revisão e encaminhamento operacional"></label>
      <label class="checkline"><input type="checkbox" id="timerBillable" checked><span>Tempo faturável conforme política do cliente</span></label>
    </div>
    <div class="timercontrols"><button class="btn primary" id="timerToggle">▶ Iniciar</button><button class="btn" id="timerLap" disabled>Marcar etapa</button><button class="btn dangerBtn" id="timerFinish" disabled>Finalizar e revisar</button></div>
    <div class="auditlist compactAudit" id="timerAudit"><div class="auditevent"><i class="auditdot"></i><div><b>Timer preparado</b><small>19/06/2026 14:32 · origem: Minha área de trabalho</small></div></div></div>
    <div class="result" id="timerResult" hidden></div>
  </div>
  <div class="mfoot"><span class="permission">O lançamento só será gravado após revisão final</span><button class="btn" data-close>Manter em segundo plano</button></div>
</div>
<div class="modal wide" id="approvalModal" role="dialog" aria-modal="true" aria-labelledby="approvalModalTitle" aria-hidden="true">
  <div class="mhead"><div><small>DECISÃO COM ALÇADA</small><h2 id="approvalModalTitle">Revisar aprovação</h2></div><button class="close" data-close aria-label="Fechar aprovação">×</button></div>
  <div class="mbody">
    <div class="hero" id="approvalHero"></div>
    <div class="details fourCols" id="approvalDetails"></div>
    <div class="sect"><div class="sectionTitle">Evidências e verificações</div><div class="rows" id="approvalEvidence"></div></div>
    <label class="field"><span>Observação da decisão</span><textarea class="textarea" id="approvalNote" placeholder="Registre o fundamento da aprovação, devolução ou recusa."></textarea></label>
    <label class="checkline"><input type="checkbox" id="approvalConfirm"><span>Confirmo que revisei o conteúdo, a fonte, o vínculo, a alçada e os impactos indicados. A decisão será registrada em auditoria.</span></label>
    <div class="result" id="approvalResult" hidden></div>
  </div>
  <div class="mfoot"><div><span class="permission" id="approvalPermission">Permissão: validação pendente</span></div><div class="approvalActionGroup"><button class="btn" id="requestAdjustmentBtn">Solicitar ajuste</button><button class="btn dangerBtn" id="rejectApprovalBtn">Recusar</button><button class="btn primary" id="confirmApprovalBtn">Aprovar com registro</button></div></div>
</div>

<div class="modal" id="delegateModal" role="dialog" aria-modal="true" aria-labelledby="delegateTitle" aria-hidden="true">
  <div class="mhead"><div><small>AÇÃO EM LOTE</small><h2 id="delegateTitle">Delegar itens selecionados</h2></div><button class="close" data-close aria-label="Fechar delegação">×</button></div>
  <div class="mbody">
    <div class="selectionSummary" id="delegateSelection"></div>
    <div class="form">
      <label class="field"><span>Novo responsável</span><select class="select" id="delegateOwner"><option>Maria Demo Oliveira · Coordenação</option><option>João Exemplo Santos · Controladoria</option><option>Luciana Amostra · Sócia</option><option>Rafael Cenário · Administrativo</option></select></label>
      <label class="field"><span>Orientação obrigatória</span><textarea class="textarea" id="delegateReason">Assumir a próxima ação, revisar dependências e registrar avanço até o prazo indicado.</textarea></label>
      <label class="checkline"><input type="checkbox" id="delegateNotify" checked><span>Notificar a pessoa responsável no LegalOS</span></label>
      <label class="checkline"><input type="checkbox" id="delegateConfirm"><span>Confirmo a alteração de responsabilidade e entendo que o histórico anterior será preservado.</span></label>
    </div>
    <div class="result" id="delegateResult" hidden></div>
  </div>
  <div class="mfoot"><span class="permission">Permissão: coordenador · delegação em lote</span><button class="btn primary" id="confirmDelegateBtn">Delegar com auditoria</button></div>
</div>

<div class="modal" id="statusModal" role="dialog" aria-modal="true" aria-labelledby="statusTitle" aria-hidden="true">
  <div class="mhead"><div><small>AÇÃO EM LOTE</small><h2 id="statusTitle">Alterar status dos itens</h2></div><button class="close" data-close aria-label="Fechar alteração de status">×</button></div>
  <div class="mbody">
    <div class="selectionSummary" id="statusSelection"></div>
    <div class="scenarios" id="statusOptions">
      <button class="scenario selected" data-bulkstatus="Em andamento"><b>Em andamento</b><small>Responsável atuando na próxima ação</small><i>✓</i></button>
      <button class="scenario" data-bulkstatus="Aguardando terceiro"><b>Aguardando terceiro</b><small>Dependência externa identificada</small><i>✓</i></button>
      <button class="scenario" data-bulkstatus="Bloqueado"><b>Bloqueado</b><small>Impedimento exige tratamento</small><i>✓</i></button>
      <button class="scenario" data-bulkstatus="Concluído"><b>Concluído</b><small>Exige evidência e fechamento</small><i>✓</i></button>
    </div>
    <label class="field"><span>Justificativa</span><textarea class="textarea" id="statusReason">Atualização operacional após revisão da fila.</textarea></label>
    <label class="checkline"><input type="checkbox" id="statusConfirm"><span>Confirmo a alteração nos itens selecionados e o registro individual da ação na trilha de auditoria.</span></label>
    <div class="result" id="statusResult" hidden></div>
  </div>
  <div class="mfoot"><span class="permission">Itens sensíveis poderão manter aprovação pendente</span><button class="btn primary" id="confirmStatusBtn">Aplicar alteração</button></div>
</div>

<div class="modal wide" id="stateModal" role="dialog" aria-modal="true" aria-labelledby="stateTitle" aria-hidden="true">
  <div class="mhead"><div><small>ESTADOS DA EXPERIÊNCIA</small><h2 id="stateTitle">Simular condições da área de trabalho</h2></div><button class="close" data-close aria-label="Fechar simulador de estados">×</button></div>
  <div class="mbody">
    <p class="modalIntro">Escolha um estado para visualizar a resposta operacional dentro da fila. A simulação é local e não altera dados.</p>
    <div class="stateGrid" id="stateOptions">
      <button class="stateChoice selected" data-state="data"><span class="stateGlyph green">✓</span><div><b>Com dados</b><small>Operação normal consolidada</small></div></button>
      <button class="stateChoice" data-state="loading"><span class="stateGlyph blue">↻</span><div><b>Carregando</b><small>Skeleton e fontes em consulta</small></div></button>
      <button class="stateChoice" data-state="empty"><span class="stateGlyph">○</span><div><b>Vazio</b><small>Nenhuma prioridade no período</small></div></button>
      <button class="stateChoice" data-state="noresult"><span class="stateGlyph yellow">⌕</span><div><b>Filtro sem resultado</b><small>Preserva filtros e permite limpar</small></div></button>
      <button class="stateChoice" data-state="error"><span class="stateGlyph red">!</span><div><b>Erro recuperável</b><small>Fonte falhou; dados locais preservados</small></div></button>
      <button class="stateChoice" data-state="pending"><span class="stateGlyph yellow">…</span><div><b>Integração pendente</b><small>Credencial ou sincronização incompleta</small></div></button>
      <button class="stateChoice" data-state="dryrun"><span class="stateGlyph purple">◇</span><div><b>Dry-run</b><small>Simulação pronta para validação</small></div></button>
      <button class="stateChoice" data-state="approval"><span class="stateGlyph purple">⌛</span><div><b>Aguardando aprovação</b><small>Ação preparada, sem execução</small></div></button>
      <button class="stateChoice" data-state="permission"><span class="stateGlyph red">⊘</span><div><b>Sem permissão</b><small>Conteúdo restrito por perfil</small></div></button>
    </div>
  </div>
  <div class="mfoot"><span class="permission">Modo demonstração · estado temporário</span><button class="btn primary" id="applyStateBtn">Aplicar na fila</button></div>
</div>

<div class="modal" id="agendaModal" role="dialog" aria-modal="true" aria-labelledby="agendaModalTitle" aria-hidden="true">
  <div class="mhead"><div><small>AGENDA OPERACIONAL</small><h2 id="agendaModalTitle">Novo compromisso</h2></div><button class="close" data-close aria-label="Fechar compromisso">×</button></div>
  <div class="mbody">
    <div class="form twoCol">
      <label class="field span2"><span>Título</span><input class="input" id="agendaTitleInput" value="Alinhamento sobre item crítico"></label>
      <label class="field"><span>Início</span><input class="input" id="agendaStart" type="datetime-local" value="2026-06-19T16:15"></label>
      <label class="field"><span>Duração</span><select class="select" id="agendaDuration"><option>15 minutos</option><option selected>30 minutos</option><option>45 minutos</option><option>1 hora</option></select></label>
      <label class="field span2"><span>Vínculo</span><select class="select" id="agendaLink"><option>P-1048 · Atlas Equipamentos Ltda.</option><option>PUB-223 · Grupo Horizonte S.A.</option><option>DOC-315 · Contrato Demo</option></select></label>
      <label class="field span2"><span>Participantes</span><input class="input" id="agendaPeople" value="Maria Demo Oliveira; joao.exemplo@legalos.test"></label>
    </div>
    <div class="permissionBox"><b>Integração do calendário pendente</b><span>O compromisso será preparado no LegalOS. O envio externo ficará aguardando autorização.</span><small>Status esperado: aguardando aprovação</small></div>
    <label class="checkline"><input type="checkbox" id="agendaConfirm"><span>Confirmo os participantes, o vínculo e o horário. Nenhum convite externo será enviado nesta demonstração.</span></label>
    <div class="result" id="agendaResult" hidden></div>
  </div>
  <div class="mfoot"><span class="permission">Ação externa bloqueada no ambiente demo</span><button class="btn primary" id="createAgendaBtn">Preparar compromisso</button></div>
</div>

<div class="modal" id="mobileMoreModal" role="dialog" aria-modal="true" aria-labelledby="mobileMoreTitle" aria-hidden="true">
  <div class="mhead"><div><small>ACESSOS RÁPIDOS</small><h2 id="mobileMoreTitle">Mais ações</h2></div><button class="close" data-close aria-label="Fechar menu">×</button></div>
  <div class="mbody"><div class="mobileActionGrid"><button id="mobileAI">✦<span>Analisar com IA</span></button><button id="mobileTimer">▶<span>Timer</span></button><button id="mobileAlerts">6<span>Alertas</span></button><button id="mobileIntegrations">3<span>Integrações</span></button><button id="mobilePersonalize">⚙<span>Personalizar</span></button><button id="mobileExport">⇩<span>Exportar</span></button></div></div>
</div>

<script>
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value = '') => String(value).replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  const nowStamp = () => '19/06/2026 ' + new Date().toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit', second:'2-digit'});

  const backdrop = $('#backdrop');
  const drawer = $('#drawer');
  const drawerEye = $('#drawerEye');
  const drawerTitle = $('#drawerTitle');
  const drawerTabs = $('#drawerTabs');
  const drawerBody = $('#drawerBody');
  const drawerFoot = $('#drawerFoot');
  let activeLayer = null;
  let lastFocus = null;
  let currentDrawer = null;
  let currentDrawerTab = 'summary';
  let selectedState = 'data';
  let currentApprovalId = null;
  let currentNewStep = 1;
  let selectedNewType = 'Tarefa';
  let selectedBulkStatus = 'Em andamento';
  let selectedPeriod = 'Hoje';

  const items = {
    'P-1048': {
      id:'P-1048', type:'Prazo processual', title:'Manifestação sobre tutela provisória', client:'Atlas Equipamentos Ltda.',
      link:'Processo fictício 0001234-56.2026.8.26.0000', area:'Contencioso empresarial', source:'Módulo Processos',
      status:'Em elaboração', statusClass:'info', risk:'Risco alto', riskClass:'danger', owner:'Maria Demo Oliveira',
      due:'19/06/2026 · 17:00', updated:'19/06/2026 · 14:29', next:'Revisar a minuta, validar o anexo 04 e confirmar o protocolo demonstrativo.',
      permission:'Coordenação · editar, delegar e preparar protocolo', origin:'Cadastro manual + agenda processual', auditId:'AUD-P1048-8831',
      description:'Prazo fictício priorizado por vencimento próximo, impacto alto e dependência documental ainda aberta.',
      dependencies:['Anexo 04 · validação pendente','Minuta v6 · revisada às 14:12','Protocolo externo · bloqueado no ambiente demo'],
      audit:[['Prioridade recalculada','Sistema de regras · 14:29'],['Minuta v6 anexada','João Exemplo Santos · 14:12'],['Anexo 04 marcado para validação','Maria Demo Oliveira · 13:48'],['Prazo criado','Controladoria · 18/06/2026 09:06']]
    },
    'PUB-223': {
      id:'PUB-223', type:'Publicação', title:'Classificar publicação fictícia de 19/06/2026', client:'Grupo Horizonte S.A.',
      link:'Processo fictício 0009876-54.2026.8.26.0000', area:'Controladoria', source:'Diário oficial demonstrativo',
      status:'Aguardando revisão humana', statusClass:'warn', risk:'Risco médio', riskClass:'warn', owner:'João Exemplo Santos',
      due:'19/06/2026 · 16:00', updated:'19/06/2026 · 14:21', next:'Confirmar a natureza da publicação e decidir se um novo prazo deve ser criado.',
      permission:'Controladoria · classificar e preparar prazo', origin:'Conector Diário Demo · lote DO-1906-14', auditId:'AUD-PUB223-5402',
      description:'A IA sugeriu “intimação para manifestação” com 68% de confiança. O limiar interno é 85%, portanto a decisão permanece humana.',
      dependencies:['Texto capturado · íntegro','Classificação assistida · 68%','Geração de prazo · não executada'],
      audit:[['Classificação assistida preparada','IA contextual · 14:21'],['Publicação importada','Conector Diário Demo · 14:20'],['Lote recebido com atraso','Monitor de integrações · 14:19']]
    },
    'APR-081': {
      id:'APR-081', type:'Aprovação comercial', title:'Aprovar proposta comercial v3', client:'Atlas Equipamentos Ltda.',
      link:'Proposta Demo 026 · CRM', area:'Comercial', source:'Módulo CRM e Propostas',
      status:'Aguardando aprovação', statusClass:'purple', risk:'Alçada de sócio', riskClass:'purple', owner:'Luciana Amostra',
      due:'19/06/2026 · 17:30', updated:'19/06/2026 · 08:31', next:'Validar desconto de 8%, escopo anual e condições de reajuste.',
      permission:'Sócia responsável · aprovar, recusar ou solicitar ajuste', origin:'Workflow comercial WF-COM-04', auditId:'AUD-APR081-2190',
      description:'Proposta fictícia de assessoria empresarial anual no valor de R$ 240.000, com desconto acima da alçada da coordenação.',
      dependencies:['Escopo jurídico · validado','Margem estimada · 39%','Desconto de 8% · aprovação pendente'],
      audit:[['Aprovação solicitada','Maria Demo Oliveira · 08:31'],['Versão 3 consolidada','Luciana Amostra · 08:12'],['Cálculo de margem atualizado','CRM Demo · 08:10']]
    },
    'FIN-490': {
      id:'FIN-490', type:'Conciliação financeira', title:'Conciliar apontamentos sem vínculo', client:'Grupo Horizonte S.A.',
      link:'Pré-fatura PF-0626-018', area:'Financeiro', source:'Módulo Financeiro',
      status:'Divergência aberta', statusClass:'info', risk:'Faturamento em risco', riskClass:'danger', owner:'Rafael Cenário',
      due:'19/06/2026 · 18:00', updated:'19/06/2026 · 14:18', next:'Associar 12 lançamentos ao centro de custo e revisar impacto de R$ 18.700.',
      permission:'Administrativo · conciliar; aprovação final por sócio', origin:'Importação de timers + lançamentos manuais', auditId:'AUD-FIN490-7731',
      description:'Doze registros compartilham descrição e cliente, mas chegaram sem o vínculo obrigatório ao contrato de honorários.',
      dependencies:['12 lançamentos · sem vínculo','Contrato Demo · candidato sugerido','Aprovação da pré-fatura · bloqueada'],
      audit:[['Divergência agrupada','Regra financeira RF-12 · 14:18'],['Lote de timers importado','Financeiro Demo · 14:06'],['Pré-fatura criada','Rafael Cenário · 13:55']]
    },
    'DOC-315': {
      id:'DOC-315', type:'Documento controlado', title:'Revisar Contrato Demo — versão 7', client:'Atlas Equipamentos Ltda.',
      link:'Documento Demo · DOC-315', area:'Empresarial', source:'Módulo Documentos',
      status:'Bloqueado por retorno externo', statusClass:'muted', risk:'Risco baixo', riskClass:'good', owner:'João Exemplo Santos',
      due:'22/06/2026 · 10:00', updated:'19/06/2026 · 11:02', next:'Aguardar posicionamento fictício do cliente sobre a cláusula 12 e retomar revisão.',
      permission:'Equipe empresarial · editar e solicitar revisão', origin:'Editor de documentos LegalOS', auditId:'AUD-DOC315-4482',
      description:'Versão demonstrativa de contrato empresarial com controle de alterações, comentários e aprovação por etapas.',
      dependencies:['Cláusula 12 · comentário aberto','Versão 7 · bloqueada para edição','Retorno externo · aguardando'],
      audit:[['Retorno solicitado','João Exemplo Santos · 11:02'],['Versão 7 consolidada','Maria Demo Oliveira · 10:44'],['Comentário na cláusula 12','Cliente Demo · 10:18']]
    },
    'DOC-901': {
      id:'DOC-901', type:'Aprovação documental', title:'Publicar Política interna Demo v2', client:'Operação interna',
      link:'Documento Demo · POL-002', area:'Administração', source:'Módulo Documentos',
      status:'Aguardando aprovação', statusClass:'purple', risk:'Controle interno', riskClass:'info', owner:'Maria Demo Oliveira',
      due:'20/06/2026 · 12:00', updated:'19/06/2026 · 12:20', next:'Confirmar versão, público interno e data de vigência.',
      permission:'Administrador · aprovar publicação interna', origin:'Workflow documental WF-DOC-02', auditId:'AUD-DOC901-1007',
      description:'Política interna fictícia pronta para publicação no ambiente demonstrativo.',
      dependencies:['Revisão jurídica · concluída','Controle de versão · íntegro','Publicação · não executada'],
      audit:[['Aprovação solicitada','Administração Demo · 12:20'],['Revisão concluída','Maria Demo Oliveira · 11:45']]
    }
  };

  const approvals = {
    'APR-081': {title:'Proposta Demo 026 · versão 3', type:'Comercial', amount:'R$ 240.000/ano', client:'Atlas Equipamentos Ltda.', requester:'Maria Demo Oliveira', source:'CRM e Propostas', link:'APR-081 · Proposta Demo 026', status:'Aguardando aprovação há 6h', permission:'Sócia responsável · alçada confirmada', impact:'Desconto de 8% · margem estimada de 39%', evidence:['Escopo anual validado pela coordenação','Condições de reajuste revisadas','Desconto excede alçada da coordenação em 3 p.p.']},
    'FIN-490': {title:'Pré-fatura PF-0626-018', type:'Financeiro', amount:'R$ 18.700', client:'Grupo Horizonte S.A.', requester:'Rafael Cenário', source:'Financeiro', link:'FIN-490 · PF-0626-018', status:'Aguardando aprovação há 3h', permission:'Sócio/Administrador · alçada confirmada', impact:'Ajuste líquido de R$ 1.840', evidence:['12 apontamentos aguardam vínculo','Contrato Demo sugerido com 91% de aderência','Nenhuma cobrança externa foi emitida']},
    'DOC-901': {title:'Política interna Demo v2', type:'Documento', amount:'Sem impacto financeiro', client:'Operação interna', requester:'Administração Demo', source:'Documentos', link:'DOC-901 · POL-002', status:'Aguardando aprovação há 2h', permission:'Administrador · publicação interna', impact:'Vigência proposta em 22/06/2026', evidence:['Revisão jurídica concluída','Versão 2 íntegra e bloqueada','Publicação externa desabilitada']}
  };

  const integrations = {
    diario:{title:'Diário oficial demonstrativo', status:'Erro recuperável', statusClass:'danger', source:'Conector DO-Demo v2', updated:'19/06/2026 · 13:43', owner:'Controladoria', permission:'Administrador de integrações', auditId:'INT-DO-4401', description:'O lote das 14h não concluiu a paginação. Os dados importados até 13:43 permanecem disponíveis.', action:'retry', actionLabel:'Executar diagnóstico seguro', checks:['Credencial válida','Endpoint demonstrativo acessível','Paginação interrompida no lote 14'], audit:[['Falha identificada','Monitor de integrações · 14:30'],['Nova tentativa automática','Fila de automações · 14:15'],['Última sincronização íntegra','Conector Diário Demo · 13:43']]},
    calendar:{title:'Calendário corporativo', status:'Integração pendente', statusClass:'warn', source:'Conector Calendário Demo', updated:'19/06/2026 · 12:08', owner:'Administração', permission:'Administrador · consentimento necessário', auditId:'INT-CAL-2208', description:'A configuração local está pronta, mas a credencial demonstrativa ainda aguarda consentimento humano.', action:'connect', actionLabel:'Revisar etapas de conexão', checks:['Mapeamento de agendas concluído','Escopo de leitura definido','Consentimento pendente'], audit:[['Escopo revisado','Administração Demo · 12:08'],['Dry-run de agenda concluído','Sistema · 12:05'],['Integração criada','Administrador Demo · 11:58']]},
    billing:{title:'Financeiro demonstrativo', status:'Dry-run pronto', statusClass:'purple', source:'Conector Financeiro Demo', updated:'19/06/2026 · 14:26', owner:'Financeiro', permission:'Sócio/Administrador · aprovação exigida', auditId:'INT-FIN-9934', description:'A simulação encontrou 12 associações propostas e nenhuma emissão externa. A aplicação permanece bloqueada.', action:'dryrun', actionLabel:'Revisar simulação', checks:['12 vínculos sugeridos','Impacto estimado: R$ 18.700','Execução externa desabilitada'], audit:[['Dry-run concluído','Conector Financeiro Demo · 14:26'],['Regras de conciliação aplicadas','RF-12 · 14:25'],['Lote preparado','Rafael Cenário · 14:23']]},
    documents:{title:'Documentos', status:'Operante', statusClass:'good', source:'Armazenamento LegalOS Demo', updated:'19/06/2026 · 14:29', owner:'Administração', permission:'Administrador · leitura de diagnóstico', auditId:'INT-DOC-5510', description:'Sincronização íntegra, sem pendências ou conflitos de versão no período.', action:'logs', actionLabel:'Ver logs recentes', checks:['52 documentos sincronizados','0 conflitos','Assinaturas externas desabilitadas'], audit:[['Sincronização concluída','Documentos · 14:29'],['Integridade verificada','Sistema · 14:29'],['Versão anterior preservada','Documentos · 14:16']]}
  };

  const agendas = {
    today:[
      {time:'15:00',title:'Revisão da manifestação · P-1048',meta:'Maria Demo + João Exemplo · sala virtual interna',tag:'Crítico',class:'danger',link:'P-1048'},
      {time:'16:00',title:'Marco: classificar publicação PUB-223',meta:'Controladoria · depende do Diário Demo',tag:'Prazo',class:'warn',link:'PUB-223'},
      {time:'16:30',title:'Reunião de pipeline comercial',meta:'Sócios e coordenação · CRM',tag:'Reunião',class:'info',link:'APR-081'},
      {time:'17:30',title:'Decisão: proposta comercial v3',meta:'Luciana Amostra · alçada de sócio',tag:'Aprovação',class:'purple',link:'APR-081'},
      {time:'18:00',title:'Fechamento do lote de pré-faturamento',meta:'Rafael Cenário · Financeiro',tag:'Financeiro',class:'info',link:'FIN-490'}
    ],
    week:[
      {time:'SEG 10:00',title:'Retomar revisão do Contrato Demo',meta:'Documento DOC-315 · retorno externo',tag:'Documento',class:'good',link:'DOC-315'},
      {time:'TER 14:00',title:'Comitê semanal de riscos',meta:'Sócios e coordenadores · Central de Comando',tag:'Gestão',class:'purple',link:'P-1048'},
      {time:'QUA 09:30',title:'Revisão do faturamento mensal',meta:'Financeiro + coordenação',tag:'Financeiro',class:'info',link:'FIN-490'},
      {time:'QUI 16:00',title:'Atualização do cliente Demo',meta:'Atlas Equipamentos Ltda. · atendimento',tag:'Cliente',class:'warn',link:'DOC-315'}
    ],
    deadlines:[
      {time:'HOJE 16:00',title:'Validar publicação PUB-223',meta:'Grupo Horizonte S.A. · Controladoria',tag:'Prazo',class:'warn',link:'PUB-223'},
      {time:'HOJE 17:00',title:'Concluir manifestação P-1048',meta:'Atlas Equipamentos Ltda. · Contencioso',tag:'Crítico',class:'danger',link:'P-1048'},
      {time:'SEG 10:00',title:'Revisar Contrato Demo v7',meta:'Atlas Equipamentos Ltda. · Empresarial',tag:'Documento',class:'good',link:'DOC-315'}
    ]
  };

  function activateBackdrop() {
    backdrop.classList.add('show');
    backdrop.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function deactivateBackdrop() {
    backdrop.classList.remove('show');
    backdrop.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  function closeLayers({restoreFocus = true} = {}) {
    $$('.modal.open').forEach(el => { el.classList.remove('open'); el.setAttribute('aria-hidden','true'); });
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden','true');
    $('#sidebar').classList.remove('open');
    deactivateBackdrop();
    activeLayer = null;
    if (restoreFocus && lastFocus && document.contains(lastFocus)) lastFocus.focus({preventScroll:true});
  }

  function openModal(id, focusSelector) {
    const modal = typeof id === 'string' ? document.getElementById(id) : id;
    if (!modal) return;
    lastFocus = document.activeElement;
    $$('.modal.open').forEach(el => { el.classList.remove('open'); el.setAttribute('aria-hidden','true'); });
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden','true');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    activeLayer = modal;
    activateBackdrop();
    requestAnimationFrame(() => {
      const target = focusSelector ? $(focusSelector, modal) : $('input:not([type="checkbox"]),select,textarea,button:not([data-close])', modal);
      if (target) target.focus({preventScroll:true});
    });
  }

  function openDrawer(config, initialTab = 'summary') {
    lastFocus = document.activeElement;
    $$('.modal.open').forEach(el => { el.classList.remove('open'); el.setAttribute('aria-hidden','true'); });
    currentDrawer = config;
    currentDrawerTab = config.tabs[initialTab] ? initialTab : Object.keys(config.tabs)[0];
    drawerEye.textContent = config.eye || 'CONTEXTO OPERACIONAL';
    drawerTitle.textContent = config.title || 'Detalhes';
    renderDrawerTabs();
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden','false');
    activeLayer = drawer;
    activateBackdrop();
    requestAnimationFrame(() => $('.dtab.active', drawer)?.focus({preventScroll:true}));
  }

  function renderDrawerTabs() {
    if (!currentDrawer) return;
    drawerTabs.innerHTML = Object.entries(currentDrawer.tabs).map(([key, tab]) => `<button class="dtab ${key === currentDrawerTab ? 'active' : ''}" data-dtab="${esc(key)}">${esc(tab.label)}</button>`).join('');
    const tab = currentDrawer.tabs[currentDrawerTab];
    drawerBody.innerHTML = typeof tab.content === 'function' ? tab.content() : tab.content;
    drawerFoot.innerHTML = typeof currentDrawer.foot === 'function' ? currentDrawer.foot(currentDrawerTab) : (currentDrawer.foot || '<button class="btn" data-close>Fechar</button>');
  }

  function badge(text, cls = 'muted') {
    return `<span class="badge ${esc(cls)}">${esc(text)}</span>`;
  }

  function auditHtml(events, auditId) {
    return `<div class="auditlist">${events.map((event, index) => `<div class="auditevent"><i class="auditdot" style="${index ? 'background:var(--muted2);box-shadow:0 0 0 1px var(--muted2)' : ''}"></i><div><b>${esc(event[0])}</b><small>${esc(event[1])}</small></div></div>`).join('')}</div><div class="contextNote"><b>Identificador de auditoria</b><p>${esc(auditId)} · trilha demonstrativa, preservada localmente.</p></div>`;
  }

  function fieldBoxes(entries) {
    return `<div class="details">${entries.map(([label, value]) => `<div class="fieldbox"><label>${esc(label)}</label><b>${esc(value)}</b></div>`).join('')}</div>`;
  }

  function itemSummary(item) {
    return `<div class="hero"><div class="heroTop"><div><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></div>${badge(item.risk,item.riskClass)}</div>${fieldBoxes([['ID',item.id],['Cliente / contexto',item.client],['Responsável',item.owner],['Prazo',item.due]])}</div>
      <div class="sect">Próxima ação</div><div class="confirm"><b>${esc(item.next)}</b><p>Uma ação sensível só será executada após confirmação humana e verificação da permissão.</p></div>
      <div class="sect">Estado e proveniência</div><div class="rows"><div class="crow"><span>Status</span><b>${esc(item.status)}</b></div><div class="crow"><span>Fonte</span><b>${esc(item.source)}</b></div><div class="crow"><span>Origem do dado</span><b>${esc(item.origin)}</b></div><div class="crow"><span>Última atualização</span><b>${esc(item.updated)}</b></div><div class="crow"><span>Permissão</span><b>${esc(item.permission)}</b></div></div>`;
  }

  function itemLinks(item) {
    return `<div class="sect">Vínculos preservados</div><div class="ruleList">
      <div class="sourceCard"><div><b>${esc(item.link)}</b><small>Vínculo principal · ${esc(item.area)}</small></div>${badge('Ativo','good')}</div>
      <div class="sourceCard"><div><b>${esc(item.source)}</b><small>${esc(item.origin)}</small></div>${badge('Fonte','info')}</div>
      ${item.dependencies.map((dependency,index) => `<div class="sourceCard"><div><b>${esc(dependency)}</b><small>Dependência ${index + 1} · verificada em 19/06/2026</small></div>${badge(index === item.dependencies.length - 1 && /pendente|bloquead|não executada|aguardando/.test(dependency.toLowerCase()) ? 'Requer ação' : 'Verificado', index === item.dependencies.length - 1 && /pendente|bloquead|não executada|aguardando/.test(dependency.toLowerCase()) ? 'warn' : 'good')}</div>`).join('')}
      </div><div class="contextNote"><b>Segurança do ambiente</b><p>Links externos, protocolos e comunicações permanecem desabilitados nesta demonstração.</p></div>`;
  }

  function itemDrawer(id, tab = 'summary') {
    const item = items[id];
    if (!item) return;
    const actionById = {
      'P-1048':'<button class="btn" data-action="delegateOne" data-id="P-1048">Delegar</button><button class="btn primary" data-action="timerItem" data-id="P-1048">Iniciar timer</button>',
      'PUB-223':'<button class="btn" data-action="createDeadline" data-id="PUB-223">Preparar prazo</button><button class="btn primary" data-action="reviewPublication" data-id="PUB-223">Revisar classificação</button>',
      'APR-081':'<button class="btn" data-action="requestAdjustment" data-id="APR-081">Solicitar ajuste</button><button class="btn primary" data-approval="APR-081">Revisar aprovação</button>',
      'FIN-490':'<button class="btn" data-action="delegateOne" data-id="FIN-490">Delegar</button><button class="btn primary" data-action="reconcile" data-id="FIN-490">Abrir dry-run</button>',
      'DOC-315':'<button class="btn" data-action="delegateOne" data-id="DOC-315">Delegar</button><button class="btn primary" data-action="requestClientReturn" data-id="DOC-315">Preparar cobrança de retorno</button>',
      'DOC-901':'<button class="btn primary" data-approval="DOC-901">Revisar aprovação</button>'
    };
    openDrawer({
      eye:`${item.type.toUpperCase()} · ${item.id}`,
      title:item.title,
      tabs:{
        summary:{label:'Resumo',content:() => itemSummary(item)},
        links:{label:'Vínculos e fonte',content:() => itemLinks(item)},
        audit:{label:'Auditoria',content:() => auditHtml(item.audit,item.auditId)}
      },
      foot:`<button class="btn" data-close>Fechar</button>${actionById[id] || ''}`
    }, tab);
  }

  function integrationSummary(integration) {
    return `<div class="hero"><div class="heroTop"><div><h3>${esc(integration.title)}</h3><p>${esc(integration.description)}</p></div>${badge(integration.status,integration.statusClass)}</div>${fieldBoxes([['Responsável',integration.owner],['Última atualização',integration.updated],['Fonte',integration.source],['Permissão',integration.permission]])}</div>
      <div class="sect">Verificações</div><div class="ruleList">${integration.checks.map((check,index) => `<div class="ruleItem"><i>${index + 1}</i><div><b>${esc(check)}</b><small>${index === integration.checks.length - 1 && integration.statusClass !== 'good' ? 'Requer revisão humana' : 'Verificação concluída'}</small></div>${badge(index === integration.checks.length - 1 && integration.statusClass !== 'good' ? 'Atenção' : 'OK',index === integration.checks.length - 1 && integration.statusClass !== 'good' ? integration.statusClass : 'good')}</div>`).join('')}</div>`;
  }

  function integrationDrawer(key) {
    const integration = integrations[key];
    if (!integration) return;
    openDrawer({
      eye:`INTEGRAÇÃO · ${integration.auditId}`,
      title:integration.title,
      tabs:{
        summary:{label:'Diagnóstico',content:() => integrationSummary(integration)},
        logs:{label:'Logs e auditoria',content:() => auditHtml(integration.audit,integration.auditId)},
        security:{label:'Permissões',content:() => `<div class="permissionBox"><b>${esc(integration.permission)}</b><span>O LegalOS não envia credenciais, dados ou comandos externos nesta demonstração.</span><small>Escopo atual: leitura de estado e simulação local.</small></div><div class="sect">Controles</div><div class="rows"><div class="crow"><span>Segredo armazenado</span><b>Não · dado demonstrativo</b></div><div class="crow"><span>Execução externa</span><b>Bloqueada</b></div><div class="crow"><span>Aprovação humana</span><b>Obrigatória</b></div></div>`}
      },
      foot:`<button class="btn" data-close>Fechar</button><button class="btn primary" data-action="integrationAction" data-integration="${esc(key)}">${esc(integration.actionLabel)}</button>`
    });
  }

  function notificationsDrawer() {
    openDrawer({
      eye:'CENTRAL DE ALERTAS · 6 NÃO LIDOS',
      title:'Notificações operacionais',
      tabs:{
        summary:{label:'Prioritárias',content:() => `<div class="ruleList">
          <button class="insight" data-item="P-1048"><span class="rank danger">!</span><div><b>P-1048 vence hoje às 17:00</b><small>Dependência documental ainda aberta · há 3min</small></div><span>→</span></button>
          <button class="insight" data-item="PUB-223"><span class="rank warn">DO</span><div><b>Publicação exige revisão humana</b><small>Confiança de classificação: 68% · há 11min</small></div><span>→</span></button>
          <button class="insight" data-approval="APR-081"><span class="rank info">AP</span><div><b>Proposta acima da alçada da coordenação</b><small>Aguardando decisão há 6h</small></div><span>→</span></button>
          <button class="insight" data-integration="diario"><span class="rank danger">IN</span><div><b>Diário Demo com erro recuperável</b><small>Última sincronização íntegra às 13:43</small></div><span>→</span></button>
        </div>`},
        all:{label:'Todas',content:() => `<div class="ruleList">${['P-1048 vence às 17:00','PUB-223 requer revisão','APR-081 aguarda aprovação','Diário Demo com atraso','FIN-490 contém divergências','Contrato Demo aguarda retorno'].map((text,index) => `<div class="sourceCard"><div><b>${esc(text)}</b><small>${index < 3 ? 'Ação recomendada hoje' : 'Monitoramento operacional'}</small></div>${badge(index < 2 ? 'Alta' : 'Nova',index < 2 ? 'danger':'info')}</div>`).join('')}</div>`},
        audit:{label:'Preferências',content:() => `<div class="toggleRow"><div><b>Prazos críticos</b><small>Notificar no sistema imediatamente</small></div><label class="switch"><input type="checkbox" checked><i></i></label></div><div class="toggleRow"><div><b>Aprovações da minha alçada</b><small>Notificar no sistema e no resumo diário</small></div><label class="switch"><input type="checkbox" checked><i></i></label></div><div class="toggleRow"><div><b>Alertas de integração</b><small>Somente falhas que impactem a operação</small></div><label class="switch"><input type="checkbox" checked><i></i></label></div><div class="contextNote"><b>Canal externo</b><p>Desabilitado no ambiente demonstrativo. Nenhum e-mail ou mensagem será enviado.</p></div>`}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn primary" data-action="markNotifications">Marcar como revisadas</button>'
    });
  }

  function automationsDrawer() {
    openDrawer({
      eye:'FILA DE AUTOMAÇÕES · 4 ITENS',
      title:'Automações sob supervisão',
      tabs:{
        summary:{label:'Fila',content:() => `<div class="ruleList">
          <div class="sourceCard"><div><b>Classificar lote de publicações</b><small>Aguardando aprovação · 1 de 4 itens com confiança baixa</small></div>${badge('Aguardando aprovação','purple')}</div>
          <div class="sourceCard"><div><b>Associar apontamentos de FIN-490</b><small>Dry-run concluído · 12 sugestões</small></div>${badge('Dry-run','purple')}</div>
          <div class="sourceCard"><div><b>Atualizar agenda do P-1048</b><small>Integração de calendário pendente</small></div>${badge('Pendente','warn')}</div>
          <div class="sourceCard"><div><b>Consolidar indicadores do dia</b><small>Executando localmente · 82%</small></div>${badge('Em execução','info')}</div>
        </div>`},
        rules:{label:'Regras',content:() => `<div class="ruleList"><div class="ruleItem"><i>R1</i><div><b>Não criar prazo abaixo de 85% de confiança</b><small>Exige classificação humana</small></div>${badge('Ativa','good')}</div><div class="ruleItem"><i>R2</i><div><b>Não aplicar conciliação financeira sem aprovação</b><small>Dry-run obrigatório</small></div>${badge('Ativa','good')}</div><div class="ruleItem"><i>R3</i><div><b>Preservar origem e vínculo em toda ação</b><small>Regra sistêmica</small></div>${badge('Obrigatória','gold')}</div></div>`},
        audit:{label:'Logs',content:() => auditHtml([['Consolidação iniciada','Automação AUTO-101 · 14:31'],['Dry-run financeiro concluído','Automação AUTO-088 · 14:26'],['Publicação enviada para revisão','Automação AUTO-072 · 14:21']], 'AUTO-QUEUE-1906')}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn primary" data-action="reviewAutomation">Revisar item pendente</button>'
    });
  }

  function approvalsDrawer() {
    openDrawer({
      eye:'ALÇADA DO USUÁRIO · 3 PENDÊNCIAS',
      title:'Aprovações pendentes',
      tabs:{
        summary:{label:'Fila',content:() => `<div class="ruleList">${Object.entries(approvals).map(([id,ap]) => `<button class="insight" data-approval="${esc(id)}"><span class="rank ${id === 'APR-081' ? 'info' : id === 'FIN-490' ? 'warn' : 'purple'}">${esc(ap.type.slice(0,2).toUpperCase())}</span><div><b>${esc(ap.title)}</b><small>${esc(ap.client)} · ${esc(ap.status)}</small></div><span>→</span></button>`).join('')}</div>`},
        policy:{label:'Alçadas',content:() => `<div class="rows"><div class="crow"><span>Propostas com desconto até 5%</span><b>Coordenação</b></div><div class="crow"><span>Desconto acima de 5%</span><b>Sócio responsável</b></div><div class="crow"><span>Ajuste de pré-fatura acima de R$ 1.000</span><b>Sócio ou administrador</b></div><div class="crow"><span>Publicação de política interna</span><b>Administrador</b></div></div><div class="contextNote"><b>Política demonstrativa</b><p>Regras fictícias para ilustrar controle de permissão e segregação de funções.</p></div>`},
        audit:{label:'Histórico',content:() => auditHtml([['APR-081 enviada para aprovação','Maria Demo Oliveira · 08:31'],['FIN-490 enviada para aprovação','Rafael Cenário · 11:22'],['DOC-901 enviada para aprovação','Administração Demo · 12:20']], 'APPROVAL-QUEUE-1906')}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn primary" data-approval="APR-081">Abrir mais antiga</button>'
    });
  }

  function productionDrawer() {
    openDrawer({
      eye:'PRODUÇÃO · PERÍODO HOJE',
      title:'Composição das horas registradas',
      tabs:{
        summary:{label:'Resumo',content:() => `<div class="hero"><div class="heroTop"><div><h3>31h42 registradas pela equipe</h3><p>74% faturáveis e 26% internas. Meta diária consolidada: 42h.</p></div>${badge('Atualizado 14:30','good')}</div>${fieldBoxes([['Faturáveis','23h27'],['Internas','8h15'],['Em timer agora','2h18'],['Sem vínculo','1h42']])}</div><div class="sect">Por área</div><div class="bars"><div class="barwrap"><span><b>Empresarial</b><i>11h24</i></span><div class="bar"><i style="width:86%"></i></div></div><div class="barwrap"><span><b>Contencioso</b><i>9h18</i></span><div class="bar"><i style="width:70%"></i></div></div><div class="barwrap"><span><b>Societário</b><i>6h10</i></span><div class="bar"><i style="width:47%"></i></div></div></div>`},
        records:{label:'Apontamentos',content:() => `<div class="ruleList"><div class="sourceCard"><div><b>Maria Demo Oliveira · P-1048</b><small>2h16 · revisão processual · faturável</small></div>${badge('Vinculado','good')}</div><div class="sourceCard"><div><b>João Exemplo Santos · DOC-315</b><small>1h34 · revisão contratual · faturável</small></div>${badge('Vinculado','good')}</div><div class="sourceCard"><div><b>Rafael Cenário · atividade administrativa</b><small>1h42 · 12 registros sem centro de custo</small></div>${badge('Revisar','warn')}</div></div>`},
        audit:{label:'Auditoria',content:() => auditHtml([['Indicadores consolidados','Produção Demo · 14:30'],['Timers importados','Financeiro Demo · 14:06'],['Lançamentos manuais validados','Coordenação · 13:50']], 'PROD-DAY-1906')}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn" data-item="FIN-490">Revisar sem vínculo</button><button class="btn primary" data-action="openTimer">Iniciar timer</button>'
    });
  }

  function sourceMapDrawer() {
    openDrawer({
      eye:'PROVENIÊNCIA · CONSOLIDAÇÃO 14:32',
      title:'Mapa de fontes e auditoria',
      tabs:{
        summary:{label:'Fontes',content:() => `<div class="ruleList"><div class="sourceCard"><div><b>Processos e prazos</b><small>27 registros · última leitura 14:29</small></div>${badge('Íntegra','good')}</div><div class="sourceCard"><div><b>Diário oficial demonstrativo</b><small>4 publicações · última leitura íntegra 13:43</small></div>${badge('Atraso','danger')}</div><div class="sourceCard"><div><b>CRM e propostas</b><small>5 registros · última leitura 14:27</small></div>${badge('Íntegra','good')}</div><div class="sourceCard"><div><b>Financeiro</b><small>19 lançamentos · última leitura 14:26</small></div>${badge('Dry-run','purple')}</div><div class="sourceCard"><div><b>Documentos</b><small>52 arquivos · última leitura 14:29</small></div>${badge('Íntegra','good')}</div><div class="sourceCard"><div><b>Agenda corporativa</b><small>Leitura local · credencial externa pendente</small></div>${badge('Pendente','warn')}</div></div>`},
        lineage:{label:'Linhagem',content:() => `<div class="ruleList"><div class="ruleItem"><i>1</i><div><b>Coleta local</b><small>Registros demonstrativos recebidos por módulo</small></div>${badge('Concluída','good')}</div><div class="ruleItem"><i>2</i><div><b>Normalização</b><small>Responsável, prazo, risco e vínculo padronizados</small></div>${badge('Concluída','good')}</div><div class="ruleItem"><i>3</i><div><b>Priorização</b><small>Regras RP-01 a RP-07 aplicadas</small></div>${badge('Explicável','info')}</div><div class="ruleItem"><i>4</i><div><b>Leitura de IA</b><small>Sugestões sem execução autônoma</small></div>${badge('Auditável','purple')}</div></div>`},
        audit:{label:'Auditoria',content:() => auditHtml([['Visão consolidada','Central de Comando · 14:32'],['Regras de prioridade aplicadas','Motor de regras · 14:31'],['Análise contextual gerada','IA-LOG-882 · 14:31'],['Fontes verificadas','Monitor de integrações · 14:30']], 'CENTRAL-SNAPSHOT-20260619-1432')}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn primary" data-action="exportAudit">Exportar trilha</button>'
    });
  }

  function queueRulesDrawer() {
    openDrawer({
      eye:'MODELO DE PRIORIZAÇÃO · RP-07',
      title:'Como a fila foi priorizada',
      tabs:{
        summary:{label:'Critérios',content:() => `<div class="ruleList"><div class="ruleItem"><i>35</i><div><b>Urgência temporal</b><small>Horas restantes, marcos e janela operacional</small></div><b>35%</b></div><div class="ruleItem"><i>25</i><div><b>Impacto e risco</b><small>Jurídico, financeiro, reputacional e cliente</small></div><b>25%</b></div><div class="ruleItem"><i>20</i><div><b>Dependências</b><small>Bloqueios, aprovações e integrações</small></div><b>20%</b></div><div class="ruleItem"><i>12</i><div><b>Alçada e responsabilidade</b><small>Itens que dependem do usuário atual</small></div><b>12%</b></div><div class="ruleItem"><i>08</i><div><b>Tempo em espera</b><small>Antiguidade e SLA interno</small></div><b>8%</b></div></div>`},
        examples:{label:'Explicação dos itens',content:() => `<div class="sourceCard"><div><b>P-1048 · escore 94/100</b><small>Vence em menos de 3h, impacto alto e uma dependência aberta.</small></div>${badge('1º','danger')}</div><div class="sourceCard"><div><b>PUB-223 · escore 86/100</b><small>Pode gerar prazo e exige revisão humana por baixa confiança.</small></div>${badge('2º','warn')}</div><div class="sourceCard"><div><b>APR-081 · escore 73/100</b><small>Decisão na alçada do usuário e espera superior a 6h.</small></div>${badge('3º','purple')}</div>`},
        governance:{label:'Governança',content:() => `<div class="permissionBox"><b>IA não determina a ordem final</b><span>A fila usa regras configuráveis e sinais explicáveis. Usuários autorizados podem reordenar com justificativa.</span><small>Última revisão da regra: 15/06/2026 · Administrador Demo</small></div><div class="rows"><div class="crow"><span>Modelo</span><b>Regras RP-07</b></div><div class="crow"><span>IA generativa</span><b>Somente síntese e recomendação</b></div><div class="crow"><span>Execução autônoma</span><b>Não permitida</b></div></div>`}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn primary" data-action="personalizeRules">Personalizar pesos</button>'
    });
  }

  function aiDrawer(focus = 'summary') {
    openDrawer({
      eye:'IA CONTEXTUAL · IA-LOG-882',
      title:'Análise explicável da operação',
      tabs:{
        summary:{label:'Síntese',content:() => `<div class="hero"><div class="heroTop"><div><h3>Três decisões concentram o risco operacional</h3><p>A análise cruzou fila, agenda, responsáveis e estado das integrações. Nenhuma ação foi executada.</p></div>${badge('Gerada 14:31','purple')}</div>${fieldBoxes([['Itens analisados','18'],['Fontes','8 módulos'],['Integrações','12'],['Confiança geral','82%']])}</div><div class="sect">Recomendações priorizadas</div><div class="ruleList"><button class="insight" data-item="P-1048"><span class="rank danger">1</span><div><b>Validar o anexo 04 antes das 15h</b><small>Motivo: prazo em 2h28 e protocolo dependente</small></div><span>→</span></button><button class="insight" data-item="PUB-223"><span class="rank warn">2</span><div><b>Revisar a classificação da publicação</b><small>Motivo: 68% de confiança, abaixo do limiar de 85%</small></div><span>→</span></button><button class="insight" data-item="FIN-490"><span class="rank info">3</span><div><b>Agrupar a conciliação em um dry-run</b><small>Motivo: 12 registros compartilham a mesma provável causa</small></div><span>→</span></button></div>`},
        evidence:{label:'Evidências',content:() => `<div class="ruleList"><div class="sourceCard"><div><b>P-1048 · prazo às 17:00</b><small>Fonte: Processos · atualizado às 14:29</small></div>${badge('Evidência direta','good')}</div><div class="sourceCard"><div><b>Anexo 04 · validação pendente</b><small>Fonte: Documentos · atualizado às 13:48</small></div>${badge('Dependência','warn')}</div><div class="sourceCard"><div><b>PUB-223 · classificação 68%</b><small>Fonte: Diário Demo + classificador assistivo</small></div>${badge('Baixa confiança','warn')}</div><div class="sourceCard"><div><b>FIN-490 · 12 lançamentos sem vínculo</b><small>Fonte: Financeiro · atualizado às 14:18</small></div>${badge('Agrupável','info')}</div></div>`},
        limits:{label:'Limites e auditoria',content:() => `<div class="permissionBox"><b>Recomendação assistiva</b><span>A IA não aprova, protocola, comunica, fatura, delega ou altera registros. Toda ação precisa de comando e confirmação humana.</span><small>Modelo demonstrativo · sem consulta externa · IA-LOG-882</small></div><div class="rows"><div class="crow"><span>Dados usados</span><b>Somente registros fictícios da tela</b></div><div class="crow"><span>Dados omitidos</span><b>Conteúdo protegido sem permissão</b></div><div class="crow"><span>Assunção principal</span><b>Priorizar risco e prazo do dia</b></div><div class="crow"><span>Revisão humana</span><b>Obrigatória</b></div></div>${auditHtml([['Análise solicitada','Usuário Demo · 14:31'],['Contexto montado','Central de Comando · 14:31'],['Recomendações geradas','IA contextual · 14:31']], 'IA-LOG-882')}`}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn" data-action="exportAI">Exportar memória da análise</button><button class="btn primary" data-action="prepareAIPlan">Preparar roteiro de ação</button>'
    }, focus);
  }

  function personalizeDrawer() {
    openDrawer({
      eye:'CONFIGURAÇÃO DO PAINEL · PERFIL ADMINISTRADOR',
      title:'Personalizar minha área de trabalho',
      tabs:{
        summary:{label:'Blocos',content:() => `<div class="toggleRow"><div><b>Linha crítica de indicadores</b><small>Prazo, publicações, aprovações, produção e integrações</small></div><label class="switch"><input class="personalToggle" type="checkbox" data-target="metrics" checked><i></i></label></div><div class="toggleRow"><div><b>Fila de prioridades</b><small>Itens ordenados por risco e próxima ação</small></div><label class="switch"><input class="personalToggle" type="checkbox" data-target="queue" checked><i></i></label></div><div class="toggleRow"><div><b>Agenda e linha do tempo</b><small>Compromissos e marcos vinculados</small></div><label class="switch"><input class="personalToggle" type="checkbox" data-target="agenda" checked><i></i></label></div><div class="toggleRow"><div><b>IA contextual</b><small>Síntese assistiva com evidências</small></div><label class="switch"><input class="personalToggle" type="checkbox" data-target="ai" checked><i></i></label></div><div class="toggleRow"><div><b>Aprovações e integrações</b><small>Decisões e saúde das fontes</small></div><label class="switch"><input class="personalToggle" type="checkbox" data-target="right" checked><i></i></label></div><div class="contextNote"><b>Pré-visualização segura</b><p>Use o dry-run para conferir a composição antes de salvar. Nenhuma configuração é aplicada automaticamente.</p></div>`},
        density:{label:'Densidade e foco',content:() => `<div class="scenarios"><button class="scenario" data-density="comfortable"><b>Confortável</b><small>Mais espaço e contexto visual</small><i>✓</i></button><button class="scenario selected" data-density="operational"><b>Operacional</b><small>Densidade média/alta recomendada</small><i>✓</i></button><button class="scenario" data-density="compact"><b>Compacta</b><small>Mais itens por tela</small><i>✓</i></button></div><div class="sect">Preferências</div><div class="toggleRow"><div><b>Fixar itens críticos no topo</b><small>Ignora ordenação manual em risco máximo</small></div><label class="switch"><input type="checkbox" checked><i></i></label></div><div class="toggleRow"><div><b>Exibir origem do dado na fila</b><small>Recomendado para rastreabilidade</small></div><label class="switch"><input type="checkbox" checked><i></i></label></div><div class="toggleRow"><div><b>Ocultar concluídos</b><small>Concluídos permanecem pesquisáveis</small></div><label class="switch"><input type="checkbox" checked><i></i></label></div>`},
        preview:{label:'Dry-run e logs',content:() => `<div id="personalPreview"><div class="state"><div><div class="stateicon">◇</div><h3>Dry-run ainda não executado</h3><p>Simule a nova composição para verificar blocos, densidade e impacto antes de salvar.</p><div class="stateBtns"><button class="btn primary" data-action="runPersonalDryRun">Executar dry-run</button></div></div></div></div><div class="sect">Alterações recentes</div>${auditHtml([['Densidade operacional definida','Administrador Demo · 15/06/2026'],['Origem do dado ativada','Maria Demo Oliveira · 12/06/2026']], 'PREF-MA-002')}`}
      },
      foot:() => '<button class="btn" data-close>Cancelar</button><button class="btn" data-action="runPersonalDryRun">Testar configuração</button><button class="btn primary" data-action="requestSavePersonalization">Revisar e salvar</button>'
    });
  }

  function criticalDrawer() {
    openDrawer({
      eye:'ROTEIRO CRÍTICO · ATÉ 16H',
      title:'Sequência recomendada de decisões',
      tabs:{
        summary:{label:'Roteiro',content:() => `<div class="ruleList"><div class="ruleItem"><i>1</i><div><b>14:35–15:00 · Validar anexo 04</b><small>P-1048 · Maria Demo Oliveira · libera revisão final</small></div>${badge('Agora','danger')}</div><div class="ruleItem"><i>2</i><div><b>15:00–15:25 · Revisar manifestação</b><small>P-1048 · João Exemplo Santos · agenda já reservada</small></div>${badge('Dependente','warn')}</div><div class="ruleItem"><i>3</i><div><b>15:25–15:40 · Classificar PUB-223</b><small>Controladoria · pode gerar prazo correlato</small></div>${badge('Humano','purple')}</div><div class="ruleItem"><i>4</i><div><b>15:40–16:00 · Decidir proposta APR-081</b><small>Alçada da sócia · impacto comercial anual</small></div>${badge('Aprovação','info')}</div></div><div class="contextNote"><b>Roteiro sugerido, não executado</b><p>Horários são estimativas e podem ser reordenados com justificativa. Cada item conserva vínculo e histórico.</p></div>`},
        blockers:{label:'Gargalos',content:() => `<div class="sourceCard"><div><b>Anexo 04 sem validação</b><small>Bloqueia o fechamento de P-1048</small></div>${badge('Crítico','danger')}</div><div class="sourceCard"><div><b>Diário Demo com atraso de 47min</b><small>Pode atrasar novas publicações</small></div>${badge('Recuperável','warn')}</div><div class="sourceCard"><div><b>Calendário externo pendente</b><small>Compromissos permanecem apenas no LegalOS</small></div>${badge('Integração','warn')}</div>`},
        audit:{label:'Base da recomendação',content:() => `<div class="rows"><div class="crow"><span>Critério dominante</span><b>Risco + vencimento</b></div><div class="crow"><span>Horizonte</span><b>Hoje até 18:00</b></div><div class="crow"><span>Itens considerados</span><b>18</b></div><div class="crow"><span>Execução automática</span><b>Não</b></div></div>${auditHtml([['Roteiro calculado','Motor de regras + IA contextual · 14:31'],['Agenda cruzada','Central de Comando · 14:31'],['Integrações verificadas','Monitor · 14:30']], 'ROUTE-CRIT-1906')}`}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn" data-item="PUB-223">Abrir publicação</button><button class="btn primary" data-item="P-1048">Começar pelo crítico</button>'
    });
  }

  function userDrawer() {
    openDrawer({
      eye:'SESSÃO DEMONSTRATIVA',
      title:'Maria Administradora',
      tabs:{
        summary:{label:'Perfil',content:() => `<div class="hero"><div class="heroTop"><div><h3>Maria Administradora</h3><p>Perfil fictício usado para demonstrar alçadas, auditoria e personalização.</p></div><span class="mini gold" style="width:40px;height:40px">MA</span></div>${fieldBoxes([['E-mail','maria.admin@legalos.test'],['Perfil','Administrador'],['Unidade','São Paulo Demo'],['Sessão','Ativa desde 13:54']])}</div><div class="sect">Permissões principais</div><div class="rows"><div class="crow"><span>Central de Comando</span><b>Leitura e configuração</b></div><div class="crow"><span>Aprovações</span><b>Conforme alçada</b></div><div class="crow"><span>Exportação</span><b>Permitida com auditoria</b></div><div class="crow"><span>Integrações</span><b>Diagnóstico e dry-run</b></div></div>`},
        security:{label:'Segurança',content:() => `<div class="permissionBox"><b>Sessão protegida — demonstração</b><span>Autenticação simulada, sem credenciais reais. Ações externas estão desabilitadas.</span><small>Última verificação: 19/06/2026 14:30</small></div><div class="rows"><div class="crow"><span>Autenticação multifator</span><b>Simulada como ativa</b></div><div class="crow"><span>Dispositivo</span><b>Navegador demonstrativo</b></div><div class="crow"><span>Localidade</span><b>São Paulo · BR</b></div></div>`},
        audit:{label:'Sessão',content:() => auditHtml([['Área de trabalho acessada','Maria Administradora · 13:54'],['Filtro “Hoje” aplicado','Maria Administradora · 13:55'],['Análise contextual gerada','IA-LOG-882 · 14:31']], 'SESSION-DEMO-MA-1906')}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn" data-action="sessionSettings">Configurações da sessão</button>'
    });
  }

  function genericModuleDrawer(name) {
    openDrawer({
      eye:'NAVEGAÇÃO DO LEGALOS',
      title:name,
      tabs:{
        summary:{label:'Contexto',content:() => `<div class="state"><div><div class="stateicon">↗</div><h3>${esc(name)}</h3><p>Este atalho preserva o contexto da Central de Comando. Na aplicação completa, o módulo abriria com os filtros e vínculos atuais.</p><div class="stateBtns"><button class="btn primary" data-action="returnWorkspace">Manter nesta área de trabalho</button></div></div></div>`},
        audit:{label:'Navegação',content:() => `<div class="rows"><div class="crow"><span>Origem</span><b>Minha área de trabalho</b></div><div class="crow"><span>Período preservado</span><b>${esc($('#periodLabel').textContent)}</b></div><div class="crow"><span>Escopo</span><b>Escritório</b></div><div class="crow"><span>Destino</span><b>${esc(name)}</b></div></div>`}
      },
      foot:'<button class="btn primary" data-close>Voltar à área de trabalho</button>'
    });
  }

  function openApproval(id) {
    const ap = approvals[id];
    if (!ap) return;
    currentApprovalId = id;
    $('#approvalModalTitle').textContent = `Revisar ${ap.type.toLowerCase()}`;
    $('#approvalHero').innerHTML = `<div class="heroTop"><div><h3>${esc(ap.title)}</h3><p>${esc(ap.client)} · ${esc(ap.link)}</p></div>${badge(ap.status,'purple')}</div>${fieldBoxes([['Valor / impacto',ap.amount],['Solicitante',ap.requester],['Fonte',ap.source],['Vínculo',ap.link]])}`;
    $('#approvalDetails').innerHTML = [['Status',ap.status],['Permissão',ap.permission],['Impacto',ap.impact],['Auditoria',`APP-${id}-1906`]].map(([label,value]) => `<div class="fieldbox"><label>${esc(label)}</label><b>${esc(value)}</b></div>`).join('');
    $('#approvalEvidence').innerHTML = ap.evidence.map((text,index) => `<div class="crow"><span>Verificação ${index + 1}</span><b>${esc(text)}</b></div>`).join('');
    $('#approvalPermission').textContent = `Permissão: ${ap.permission}`;
    $('#approvalNote').value = '';
    $('#approvalConfirm').checked = false;
    $('#approvalResult').hidden = true;
    $('#approvalResult').classList.remove('show');
    ['requestAdjustmentBtn','rejectApprovalBtn','confirmApprovalBtn'].forEach(buttonId => { const button = document.getElementById(buttonId); button.disabled = false; });
    openModal('approvalModal');
  }

  function approvalDecision(action) {
    const ap = approvals[currentApprovalId];
    const confirmed = $('#approvalConfirm').checked;
    const note = $('#approvalNote').value.trim();
    const result = $('#approvalResult');
    if (!confirmed) {
      result.hidden = false;
      result.classList.add('show');
      result.innerHTML = '<h4 style="color:#f5ca75">Confirmação humana necessária</h4><p>Revise fonte, vínculo, alçada e impactos; depois marque a confirmação.</p>';
      $('#approvalConfirm').focus();
      return;
    }
    if ((action === 'Recusada' || action === 'Ajuste solicitado') && note.length < 8) {
      result.hidden = false;
      result.classList.add('show');
      result.innerHTML = '<h4 style="color:#f5ca75">Fundamento necessário</h4><p>Registre uma observação com pelo menos 8 caracteres para preservar a decisão na auditoria.</p>';
      $('#approvalNote').focus();
      return;
    }
    const className = action === 'Aprovada' ? 'good' : action === 'Recusada' ? 'danger' : 'warn';
    result.hidden = false;
    result.classList.add('show');
    result.innerHTML = `<h4>${esc(action)} com registro de auditoria</h4><p>${esc(ap.title)} · ${esc(ap.link)}. Decisão simulada em ${esc(nowStamp())}. Nenhuma ação externa foi executada.</p><div class="stateBanner" style="margin-top:10px"><span class="stateGlyph ${className === 'good' ? 'green' : className === 'danger' ? 'red' : 'yellow'}">${className === 'good' ? '✓' : '!'}</span><div><b>Status: ${esc(action)}</b><small>Auditoria APP-${esc(currentApprovalId)}-${Date.now().toString().slice(-5)} · observação: ${esc(note || 'Sem ressalvas')}</small></div></div>`;
    ['requestAdjustmentBtn','rejectApprovalBtn','confirmApprovalBtn'].forEach(buttonId => { document.getElementById(buttonId).disabled = true; });
  }

  function selectedIds() {
    return $$('.rowcheck:checked').map(check => check.value);
  }

  function updateBulkBar() {
    const count = selectedIds().length;
    $('#selectedCount').textContent = count;
    $('#bulkBar').classList.toggle('show', count > 0);
    $('#selectAll').checked = count > 0 && count === $$('.rowcheck:not([disabled])').length;
    $('#selectAll').indeterminate = count > 0 && count < $$('.rowcheck:not([disabled])').length;
  }

  function clearSelection() {
    $$('.rowcheck,#selectAll').forEach(check => { check.checked = false; check.indeterminate = false; });
    updateBulkBar();
  }

  function openDelegate(ids = selectedIds()) {
    if (!ids.length) ids = ['P-1048'];
    $('#delegateSelection').innerHTML = `<h3>${ids.length} ${ids.length === 1 ? 'item selecionado' : 'itens selecionados'}</h3><div class="pmeta">${ids.map(id => `<span class="plink">${esc(id)}</span>`).join('')}<span>Responsabilidade atual preservada no histórico</span></div>`;
    $('#delegateConfirm').checked = false;
    $('#delegateNotify').checked = true;
    $('#delegateResult').hidden = true;
    $('#delegateResult').classList.remove('show');
    $('#confirmDelegateBtn').disabled = false;
    $('#confirmDelegateBtn').dataset.ids = ids.join(',');
    openModal('delegateModal');
  }

  function confirmDelegate() {
    const result = $('#delegateResult');
    if (!$('#delegateConfirm').checked) {
      result.hidden = false; result.classList.add('show');
      result.innerHTML = '<h4 style="color:#f5ca75">Confirmação pendente</h4><p>Confirme a alteração de responsabilidade para prosseguir.</p>';
      return;
    }
    const ids = $('#confirmDelegateBtn').dataset.ids.split(',').filter(Boolean);
    const owner = $('#delegateOwner').value;
    const reason = $('#delegateReason').value.trim();
    if (reason.length < 10) {
      result.hidden = false; result.classList.add('show');
      result.innerHTML = '<h4 style="color:#f5ca75">Orientação insuficiente</h4><p>Inclua uma orientação clara para a pessoa que receberá os itens.</p>';
      return;
    }
    result.hidden = false; result.classList.add('show');
    result.innerHTML = `<h4>Delegação preparada com sucesso</h4><p>${ids.map(esc).join(', ')} → ${esc(owner)}. Notificação ${$('#delegateNotify').checked ? 'preparada no LegalOS' : 'não solicitada'}. Auditoria DEL-${Date.now().toString().slice(-6)}.</p>`;
    $('#confirmDelegateBtn').disabled = true;
    ids.forEach(id => {
      const row = document.querySelector(`[data-row="${CSS.escape(id)}"]`);
      if (row) {
        const ownerName = owner.split(' · ')[0];
        const ownerBlock = $('.owner b', row);
        if (ownerBlock) ownerBlock.textContent = ownerName.replace(' Oliveira','').replace(' Santos','');
      }
    });
    clearSelection();
  }

  function openBulkStatus(ids = selectedIds()) {
    if (!ids.length) ids = ['P-1048'];
    $('#statusSelection').innerHTML = `<h3>${ids.length} ${ids.length === 1 ? 'item será atualizado' : 'itens serão atualizados'}</h3><div class="pmeta">${ids.map(id => `<span class="plink">${esc(id)}</span>`).join('')}</div>`;
    $('#statusConfirm').checked = false;
    $('#statusResult').hidden = true;
    $('#statusResult').classList.remove('show');
    $('#confirmStatusBtn').disabled = false;
    $('#confirmStatusBtn').dataset.ids = ids.join(',');
    selectedBulkStatus = 'Em andamento';
    $$('#statusOptions .scenario').forEach((button,index) => button.classList.toggle('selected', index === 0));
    openModal('statusModal');
  }

  function confirmBulkStatus() {
    const result = $('#statusResult');
    if (!$('#statusConfirm').checked) {
      result.hidden = false; result.classList.add('show');
      result.innerHTML = '<h4 style="color:#f5ca75">Confirmação pendente</h4><p>Confirme a alteração e o registro individual na auditoria.</p>';
      return;
    }
    const reason = $('#statusReason').value.trim();
    if (reason.length < 8) {
      result.hidden = false; result.classList.add('show');
      result.innerHTML = '<h4 style="color:#f5ca75">Justificativa necessária</h4><p>Informe o motivo operacional da alteração.</p>';
      return;
    }
    const ids = $('#confirmStatusBtn').dataset.ids.split(',').filter(Boolean);
    result.hidden = false; result.classList.add('show');
    result.innerHTML = `<h4>Status preparado: ${esc(selectedBulkStatus)}</h4><p>${ids.map(esc).join(', ')} · auditoria individual registrada em ${esc(nowStamp())}. Itens sujeitos a alçada mantêm aprovação pendente.</p>`;
    $('#confirmStatusBtn').disabled = true;
    clearSelection();
  }

  function renderAgenda(type = 'today') {
    const timeline = $('#agendaTimeline');
    const list = agendas[type] || agendas.today;
    timeline.innerHTML = list.map((event,index) => `<button class="event" data-item="${esc(event.link)}"><time class="etime">${esc(event.time)}</time><span class="etrack"><i class="edot ${esc(event.class)}"></i></span><span><b class="etitle">${esc(event.title)}</b><small class="emeta">${esc(event.meta)}</small></span><span class="badge ${esc(event.class)}">${esc(event.tag)}</span></button>`).join('');
  }

  function queueStateMarkup(state) {
    const states = {
      loading:`<div class="skeletons" aria-label="Carregando prioridades"><div class="stateBanner"><span class="stateGlyph blue">↻</span><div><b>Consolidando prioridades</b><small>Consultando fontes, recalculando risco e preservando a última visão válida.</small></div></div>${Array.from({length:5},() => '<div class="skrow"><i class="sk circle"></i><i class="sk"></i><i class="sk"></i><i class="sk"></i><i class="sk"></i></div>').join('')}</div>`,
      empty:`<div class="state"><div><div class="stateicon">✓</div><h3>Nenhuma prioridade aberta neste período</h3><p>A fila está vazia para o recorte atual. Itens concluídos continuam disponíveis na auditoria.</p><div class="stateBtns"><button class="btn" data-action="changePeriod">Alterar período</button><button class="btn primary" data-action="newRecord">Criar atividade</button></div></div></div>`,
      noresult:`<div class="state"><div><div class="stateicon">⌕</div><h3>Nenhum item corresponde aos filtros</h3><p>Os dados permanecem intactos. Remova filtros ou amplie o período para recuperar resultados.</p><div class="stateBtns"><button class="btn" data-action="editFilters">Editar filtros</button><button class="btn primary" data-action="clearQueueState">Limpar filtros</button></div></div></div>`,
      error:`<div class="state"><div><div class="stateicon" style="color:var(--red)">!</div><h3>Não foi possível atualizar uma das fontes</h3><p>A última consolidação válida de 14:29 foi preservada. O Diário Demo apresenta erro recuperável.</p><div class="stateBtns"><button class="btn" data-integration="diario">Ver diagnóstico</button><button class="btn primary" data-action="retryQueue">Tentar novamente</button></div></div></div>`,
      pending:`<div class="state"><div><div class="stateicon" style="color:var(--yellow)">…</div><h3>Integração pendente</h3><p>A agenda externa ainda aguarda credencial. Os compromissos locais continuam disponíveis e nenhum convite será enviado.</p><div class="stateBtns"><button class="btn" data-integration="calendar">Revisar integração</button><button class="btn primary" data-action="useLocalData">Usar dados locais</button></div></div></div>`,
      dryrun:`<div class="state"><div><div class="stateicon" style="color:var(--purple)">◇</div><h3>Dry-run concluído</h3><p>Doze vínculos financeiros foram sugeridos, sem alteração real. A simulação está pronta para revisão humana.</p><div class="stateBtns"><button class="btn" data-action="discardDryRun">Descartar simulação</button><button class="btn primary" data-integration="billing">Revisar dry-run</button></div></div></div>`,
      approval:`<div class="state"><div><div class="stateicon" style="color:var(--purple)">⌛</div><h3>Ação preparada e aguardando aprovação</h3><p>A operação não será aplicada até que uma pessoa com alçada valide fonte, vínculo e impacto.</p><div class="stateBtns"><button class="btn" data-action="viewAudit">Ver auditoria</button><button class="btn primary" data-drawer="approvals">Abrir aprovações</button></div></div></div>`,
      permission:`<div class="state"><div><div class="stateicon" style="color:var(--red)">⊘</div><h3>Você não tem permissão para este recorte</h3><p>Os detalhes protegidos foram ocultados. O evento de acesso foi registrado sem expor o conteúdo.</p><div class="stateBtns"><button class="btn" data-action="viewPermissionPolicy">Ver política</button><button class="btn primary" data-action="requestAccess">Solicitar acesso</button></div></div></div>`
    };
    return states[state] || '';
  }

  function setQueueState(state, {autoReturn = false} = {}) {
    selectedState = state;
    const data = $('#queueData');
    const alt = $('#queueAlt');
    if (state === 'data') {
      data.hidden = false;
      alt.hidden = true;
      alt.innerHTML = '';
    } else {
      data.hidden = true;
      alt.hidden = false;
      alt.innerHTML = queueStateMarkup(state);
    }
    if (autoReturn && state === 'loading') setTimeout(() => setQueueState('data'), 850);
  }

  function resetNewWizard() {
    currentNewStep = 1;
    selectedNewType = 'Tarefa';
    $$('#newTypeOptions .option').forEach(button => button.classList.toggle('selected', button.dataset.newtype === selectedNewType));
    $('#newConfirm').checked = false;
    $('#newResult').hidden = true;
    $('#newResult').classList.remove('show');
    $('#newNext').disabled = false;
    renderNewStep();
  }

  function renderNewStep() {
    $$('.wpane', $('#newModal')).forEach(pane => {
      const active = Number(pane.dataset.step) === currentNewStep;
      pane.hidden = !active;
      pane.classList.toggle('active', active);
    });
    $$('.wstep', $('#newModal')).forEach(step => {
      const number = Number(step.dataset.stepIndicator);
      step.classList.toggle('active', number === currentNewStep);
      step.classList.toggle('done', number < currentNewStep);
    });
    $('#newBack').disabled = currentNewStep === 1;
    $('#newNext').textContent = currentNewStep < 3 ? 'Continuar' : 'Criar com auditoria';
    if (currentNewStep === 3) {
      const noLink = $('#newLink').value.startsWith('Sem vínculo');
      $('#newSummary').innerHTML = `<h3>${esc(selectedNewType)} · ${esc($('#newRecordTitle').value || 'Sem título')}</h3>${fieldBoxes([['Vínculo',$('#newLink').value],['Responsável',$('#newOwner').value],['Prioridade',$('#newPriority').value],['Prazo',$('#newDue').value.replace('T',' ')]])}<div class="contextNote"><b>${noLink ? 'Vínculo exige justificativa' : 'Vínculo verificado'}</b><p>${esc($('#newNotes').value || 'Sem orientação adicional.')}</p></div>`;
    }
  }

  function advanceNewWizard() {
    if (currentNewStep === 1) {
      currentNewStep = 2;
      renderNewStep();
      return;
    }
    if (currentNewStep === 2) {
      if (!$('#newRecordTitle').value.trim()) {
        $('#newRecordTitle').focus();
        return;
      }
      if ($('#newLink').value.startsWith('Sem vínculo') && $('#newNotes').value.trim().length < 12) {
        $('#newNotes').focus();
        return;
      }
      currentNewStep = 3;
      renderNewStep();
      return;
    }
    if (!$('#newConfirm').checked) {
      const result = $('#newResult');
      result.hidden = false; result.classList.add('show');
      result.innerHTML = '<h4 style="color:#f5ca75">Confirmação necessária</h4><p>Revise vínculo, responsável e prazo antes de criar o registro.</p>';
      $('#newConfirm').focus();
      return;
    }
    const id = `${selectedNewType.slice(0,3).toUpperCase()}-${Math.floor(300 + Math.random() * 600)}`;
    const result = $('#newResult');
    result.hidden = false; result.classList.add('show');
    result.innerHTML = `<h4>Registro demonstrativo criado</h4><p>${esc(id)} · ${esc($('#newRecordTitle').value)}. Vínculo e contexto foram preservados. Auditoria NEW-${Date.now().toString().slice(-6)}.</p><div class="stateBanner" style="margin-top:10px"><span class="stateGlyph green">✓</span><div><b>Status: criado no LegalOS</b><small>Nenhuma comunicação ou integração externa foi acionada.</small></div></div>`;
    $('#newNext').disabled = true;
  }

  function applyPeriodFilter() {
    if (selectedPeriod === 'Personalizado') {
      const start = $('#periodStart').value;
      const end = $('#periodEnd').value;
      if (!start || !end || start > end) {
        $('#customPeriod').hidden = false;
        $('#periodStart').focus();
        return;
      }
      const fmt = value => value.split('-').reverse().join('/');
      selectedPeriod = `${fmt(start)}–${fmt(end)}`;
    }
    $('#periodLabel').textContent = selectedPeriod;
    closeLayers({restoreFocus:false});
    setQueueState('loading');
    $$('.metric').forEach(metric => metric.setAttribute('aria-busy','true'));
    setTimeout(() => {
      setQueueState('data');
      $$('.metric').forEach(metric => metric.removeAttribute('aria-busy'));
      $('#lastUpdate').textContent = new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
    }, 900);
  }

  function filterRows(filter) {
    let visible = 0;
    $$('#priorityRows tr').forEach(row => {
      const show = filter === 'all' || row.dataset.filter.split(' ').includes(filter);
      row.hidden = !show;
      if (show) visible += 1;
    });
    if (visible === 0) setQueueState('noresult'); else setQueueState('data');
    clearSelection();
  }

  function applyQueueFilters() {
    const owner = $('#filterOwner').value;
    const risk = $('#filterRisk').value;
    const status = $('#filterStatus').value;
    let visible = 0;
    $$('#priorityRows tr').forEach(row => {
      const tags = row.dataset.filter.split(' ');
      const ownerMatch = owner === 'all' || (owner === 'mine' && tags.includes('mine')) || row.textContent.includes(owner.replace(' Oliveira','').replace(' Santos',''));
      const riskMatch = risk === 'all' || (risk === 'critical' && tags.includes('critical')) || (risk === 'high' && row.textContent.includes('Risco alto')) || (risk === 'normal' && !tags.includes('critical'));
      const statusMatch = status === 'all' || tags.includes(status) || row.textContent.includes(status);
      const show = ownerMatch && riskMatch && statusMatch;
      row.hidden = !show;
      if (show) visible += 1;
    });
    closeLayers({restoreFocus:false});
    if (!visible) setQueueState('noresult'); else setQueueState('data');
    $('.filterCount').textContent = [owner,risk,status].filter(value => value !== 'all').length || 1;
    clearSelection();
  }

  const searchIndex = [
    {icon:'PR',title:'P-1048 · Manifestação sobre tutela provisória',meta:'Atlas Equipamentos Ltda. · prazo hoje às 17:00',item:'P-1048'},
    {icon:'PU',title:'PUB-223 · Publicação fictícia de 19/06/2026',meta:'Grupo Horizonte S.A. · revisão humana',item:'PUB-223'},
    {icon:'AP',title:'APR-081 · Proposta Demo 026',meta:'Aprovação comercial · R$ 240 mil/ano',item:'APR-081'},
    {icon:'DO',title:'DOC-315 · Contrato Demo versão 7',meta:'Atlas Equipamentos Ltda. · documento bloqueado',item:'DOC-315'},
    {icon:'FI',title:'FIN-490 · Pré-fatura PF-0626-018',meta:'Grupo Horizonte S.A. · conciliação',item:'FIN-490'},
    {icon:'CO',title:'Comando: analisar a operação com IA',meta:'Abre análise explicável e auditável',command:'ai'},
    {icon:'CO',title:'Comando: iniciar timer',meta:'Registra produção com vínculo obrigatório',command:'timer'},
    {icon:'IN',title:'Integração: Diário oficial demonstrativo',meta:'Erro recuperável · atraso de 47min',integration:'diario'}
  ];

  function renderSearch(query = '') {
    const normalized = query.trim().toLowerCase();
    const results = searchIndex.filter(entry => !normalized || `${entry.title} ${entry.meta}`.toLowerCase().includes(normalized)).slice(0,7);
    $('#searchResults').innerHTML = results.length ? results.map(entry => `<button class="searchresult" ${entry.item ? `data-item="${esc(entry.item)}"` : entry.integration ? `data-integration="${esc(entry.integration)}"` : `data-command="${esc(entry.command)}"`}><span class="iicon">${esc(entry.icon)}</span><span><b>${esc(entry.title)}</b><small>${esc(entry.meta)}</small></span><span>↵</span></button>`).join('') : `<div class="state"><div><div class="stateicon">⌕</div><h3>Nenhum resultado</h3><p>Tente um identificador, cliente ou comando diferente.</p></div></div>`;
  }

  function exportPayload(format, scope) {
    const records = Object.values(items).filter(item => scope !== 'critical' || item.riskClass === 'danger');
    if (format === 'json') {
      return {mime:'application/json',extension:'json',content:JSON.stringify({generatedAt:'2026-06-19T14:32:00-03:00',scope,period:$('#periodLabel').textContent,audit:'EXP-DEMO-20260619-1432',records},null,2)};
    }
    if (format === 'html') {
      const rows = records.map(item => `<tr><td>${esc(item.id)}</td><td>${esc(item.title)}</td><td>${esc(item.client)}</td><td>${esc(item.status)}</td><td>${esc(item.due)}</td><td>${esc(item.source)}</td></tr>`).join('');
      return {mime:'text/html',extension:'html',content:`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Extrato LegalOS Demo</title><style>body{font:14px system-ui;padding:30px;color:#182230}table{border-collapse:collapse;width:100%}th,td{padding:8px;border:1px solid #ccd3dc;text-align:left}small{color:#667085}</style><h1>Minha área de trabalho · extrato demonstrativo</h1><small>Gerado em 19/06/2026 14:32 · ${esc(scope)} · EXP-DEMO-20260619-1432</small><table><thead><tr><th>ID</th><th>Item</th><th>Contexto</th><th>Status</th><th>Prazo</th><th>Fonte</th></tr></thead><tbody>${rows}</tbody></table></html>`};
    }
    const header = ['ID','Item','Contexto','Responsável','Status','Prazo','Fonte','Auditoria'];
    const lines = records.map(item => [item.id,item.title,item.client,item.owner,item.status,item.due,item.source,item.auditId].map(value => `"${String(value).replace(/"/g,'""')}"`).join(';'));
    return {mime:'text/csv;charset=utf-8',extension:'csv',content:'\ufeff' + [header.join(';'),...lines].join('\n')};
  }

  function prepareExport() {
    const result = $('#exportResult');
    if (!$('#exportSensitive').checked) {
      result.hidden = false; result.classList.add('show');
      result.innerHTML = '<h4 style="color:#f5ca75">Confirmação de segurança necessária</h4><p>Reconheça a política de ambiente autorizado antes de gerar o arquivo.</p>';
      return;
    }
    const format = $('#exportFormat').value;
    const scope = $('#exportScope').value;
    const payload = exportPayload(format, scope);
    const blob = new Blob([payload.content], {type:payload.mime});
    const url = URL.createObjectURL(blob);
    result.hidden = false; result.classList.add('show');
    result.innerHTML = `<h4>Arquivo preparado para revisão</h4><p>Formato ${esc(payload.extension.toUpperCase())} · escopo ${esc(scope)} · trilha EXP-DEMO-20260619-1432. O download contém somente dados fictícios.</p><a class="btn primary" id="downloadExport" href="${url}" download="legalos-minha-area-de-trabalho-demo.${esc(payload.extension)}" style="margin-top:10px;text-decoration:none">Baixar arquivo demonstrativo</a>`;
    $('#prepareExportBtn').disabled = true;
    setTimeout(() => URL.revokeObjectURL(url), 120000);
  }

  let timerSeconds = 0;
  let timerInterval = null;
  let timerRunning = false;

  function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600).toString().padStart(2,'0');
    const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2,'0');
    const seconds = (totalSeconds % 60).toString().padStart(2,'0');
    return `${hours}:${minutes}:${seconds}`;
  }

  function updateTimerUI() {
    const formatted = formatTime(timerSeconds);
    $('#timerClock').textContent = formatted;
    $('#topClock').textContent = formatted;
    $('#timerToggle').textContent = timerRunning ? 'Ⅱ Pausar' : timerSeconds ? '▶ Retomar' : '▶ Iniciar';
    $('#timerLap').disabled = !timerRunning;
    $('#timerFinish').disabled = timerSeconds === 0;
    $('#timerTop').classList.toggle('running', timerRunning);
    $('#timerStatusDot').className = `statusdot ${timerRunning ? 'ok' : timerSeconds ? 'pending' : ''}`;
    $('#timerStatusText').textContent = timerRunning ? 'Em andamento · registro local' : timerSeconds ? 'Pausado · aguardando retomada ou revisão' : 'Pronto para iniciar';
  }

  function toggleTimer() {
    timerRunning = !timerRunning;
    if (timerRunning) {
      timerInterval = setInterval(() => { timerSeconds += 1; updateTimerUI(); }, 1000);
      $('#timerAudit').insertAdjacentHTML('afterbegin', `<div class="auditevent"><i class="auditdot"></i><div><b>Timer ${timerSeconds ? 'retomado' : 'iniciado'}</b><small>${esc(nowStamp())} · ${esc($('#timerLink').value)}</small></div></div>`);
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      $('#timerAudit').insertAdjacentHTML('afterbegin', `<div class="auditevent"><i class="auditdot"></i><div><b>Timer pausado</b><small>${esc(nowStamp())} · total ${esc(formatTime(timerSeconds))}</small></div></div>`);
    }
    updateTimerUI();
  }

  function markTimerLap() {
    $('#timerAudit').insertAdjacentHTML('afterbegin', `<div class="auditevent"><i class="auditdot"></i><div><b>Etapa marcada · ${esc(formatTime(timerSeconds))}</b><small>${esc($('#timerDescription').value)} · ${esc(nowStamp())}</small></div></div>`);
  }

  function finishTimer() {
    if (timerRunning) toggleTimer();
    const result = $('#timerResult');
    result.hidden = false; result.classList.add('show');
    result.innerHTML = `<h4>Revisão final do apontamento</h4><p>${esc(formatTime(timerSeconds))} · ${esc($('#timerLink').value)} · ${$('#timerBillable').checked ? 'faturável' : 'não faturável'}.</p><label class="checkline"><input type="checkbox" id="timerFinalConfirm"><span>Confirmo vínculo, descrição e classificação do tempo.</span></label><button class="btn primary" data-action="confirmTimerEntry" style="margin-top:10px">Confirmar lançamento</button>`;
  }

  function confirmTimerEntry() {
    const check = $('#timerFinalConfirm');
    if (!check || !check.checked) { check?.focus(); return; }
    const result = $('#timerResult');
    result.innerHTML = `<h4>Apontamento registrado localmente</h4><p>${esc(formatTime(timerSeconds))} · auditoria TIME-${Date.now().toString().slice(-6)}. Nenhuma pré-fatura foi emitida.</p>`;
    timerSeconds = 0;
    timerRunning = false;
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimerUI();
  }

  function integrationAction(key) {
    const integration = integrations[key];
    if (!integration) return;
    if (integration.action === 'logs') {
      currentDrawerTab = 'logs';
      renderDrawerTabs();
      return;
    }
    const modeContent = {
      retry:`<div class="stateBanner"><span class="stateGlyph red">!</span><div><b>Diagnóstico seguro preparado</b><small>A tentativa consultará apenas o endpoint demonstrativo e preservará a última sincronização íntegra.</small></div></div><div class="sect">Etapas previstas</div><div class="ruleList"><div class="ruleItem"><i>1</i><div><b>Validar credencial local</b><small>Sem exibir ou transmitir segredo real</small></div>${badge('Pronto','good')}</div><div class="ruleItem"><i>2</i><div><b>Repetir paginação do lote 14</b><small>Dry-run, sem gravar publicações</small></div>${badge('Simulação','purple')}</div><div class="ruleItem"><i>3</i><div><b>Comparar integridade</b><small>Aplicação exigirá nova aprovação</small></div>${badge('Humano','warn')}</div></div>`,
      connect:`<div class="stateBanner"><span class="stateGlyph yellow">…</span><div><b>Conexão aguardando consentimento</b><small>Escopo: leitura de disponibilidade e criação de compromisso somente após aprovação.</small></div></div><div class="sect">Permissões solicitadas</div><div class="rows"><div class="crow"><span>Ler disponibilidade</span><b>Solicitada</b></div><div class="crow"><span>Criar compromisso</span><b>Somente após confirmação</b></div><div class="crow"><span>Ler conteúdo de reunião</span><b>Não solicitada</b></div><div class="crow"><span>Enviar convite externo</span><b>Bloqueada no demo</b></div></div>`,
      dryrun:`<div class="stateBanner"><span class="stateGlyph purple">◇</span><div><b>Dry-run financeiro concluído</b><small>12 sugestões, impacto de R$ 18.700 e nenhuma emissão ou alteração externa.</small></div></div><div class="sect">Amostra das sugestões</div><div class="ruleList"><div class="sourceCard"><div><b>TIME-8821 → Contrato Demo</b><small>2h16 · aderência 94% · Atlas Equipamentos Ltda.</small></div>${badge('Sugerido','purple')}</div><div class="sourceCard"><div><b>TIME-8817 → Centro de custo Empresarial</b><small>1h34 · aderência 91% · Grupo Horizonte S.A.</small></div>${badge('Sugerido','purple')}</div><div class="sourceCard"><div><b>+ 10 associações propostas</b><small>Disponíveis no relatório completo da simulação</small></div>${badge('Revisar','warn')}</div></div>`
    };
    drawerBody.innerHTML = `<div class="hero"><div class="heroTop"><div><h3>${esc(integration.actionLabel)}</h3><p>${esc(integration.description)}</p></div>${badge(integration.status,integration.statusClass)}</div></div>${modeContent[integration.action]}<label class="checkline"><input type="checkbox" id="integrationHumanConfirm"><span>Confirmo que revisei fonte, escopo, permissão e efeitos previstos. Esta etapa continuará apenas como simulação local.</span></label><div class="result" id="integrationActionResult" style="display:none"></div>`;
    drawerFoot.innerHTML = `<button class="btn" data-integration="${esc(key)}">Voltar ao diagnóstico</button><button class="btn primary" data-action="confirmIntegrationAction" data-integration="${esc(key)}">${integration.action === 'retry' ? 'Executar dry-run do diagnóstico' : integration.action === 'connect' ? 'Registrar consentimento simulado' : 'Aprovar proposta do dry-run'}</button>`;
  }

  function confirmIntegrationAction(key) {
    const check = $('#integrationHumanConfirm');
    const result = $('#integrationActionResult');
    if (!check?.checked) {
      if (result) { result.style.display = 'block'; result.innerHTML = '<h4 style="color:#f5ca75">Confirmação humana necessária</h4><p>Revise as etapas e marque a confirmação antes de prosseguir.</p>'; }
      check?.focus();
      return;
    }
    const integration = integrations[key];
    if (!result || !integration) return;
    result.style.display = 'block';
    result.innerHTML = `<h4>Etapa concluída em modo demonstrativo</h4><p>${esc(integration.title)} · ${integration.action === 'retry' ? 'diagnóstico executado sem gravação' : integration.action === 'connect' ? 'consentimento local registrado; conexão externa não realizada' : 'proposta aprovada localmente; aplicação real permanece bloqueada'}. Auditoria ${esc(integration.auditId)}-${Date.now().toString().slice(-4)}.</p>`;
    const actionButton = $('[data-action="confirmIntegrationAction"]', drawerFoot);
    if (actionButton) actionButton.disabled = true;
  }

  function prepareAIPlan() {
    drawerEye.textContent = 'IA CONTEXTUAL · PLANO SOB REVISÃO';
    drawerTitle.textContent = 'Preparar roteiro de ação';
    drawerTabs.innerHTML = '';
    drawerBody.innerHTML = `<div class="permissionBox"><b>A IA propõe; a equipe decide</b><span>O roteiro apenas cria uma sequência revisável. Nenhum item será delegado, alterado ou executado automaticamente.</span><small>Base: IA-LOG-882 · 19/06/2026 14:31</small></div><div class="sect">Etapas sugeridas</div><div class="ruleList"><label class="sourceCard"><div><b>1. Validar anexo 04 do P-1048</b><small>Responsável sugerida: Maria Demo · até 15:00</small></div><input type="checkbox" class="aiPlanCheck" checked></label><label class="sourceCard"><div><b>2. Revisar classificação da PUB-223</b><small>Responsável sugerido: João Exemplo · até 15:40</small></div><input type="checkbox" class="aiPlanCheck" checked></label><label class="sourceCard"><div><b>3. Revisar aprovação APR-081</b><small>Responsável sugerida: Luciana Amostra · até 16:00</small></div><input type="checkbox" class="aiPlanCheck" checked></label></div><label class="checkline"><input type="checkbox" id="aiPlanConfirm"><span>Confirmo que revisei as recomendações e desejo apenas preparar o roteiro na Central de Comando.</span></label><div class="result" id="aiPlanResult" style="display:none"></div>`;
    drawerFoot.innerHTML = '<button class="btn" data-action="returnAI">Voltar à análise</button><button class="btn primary" data-action="confirmAIPlan">Preparar roteiro</button>';
  }

  function confirmAIPlan() {
    const result = $('#aiPlanResult');
    if (!$('#aiPlanConfirm')?.checked) {
      result.style.display = 'block';
      result.innerHTML = '<h4 style="color:#f5ca75">Revisão humana pendente</h4><p>Confirme que você revisou as recomendações.</p>';
      return;
    }
    const count = $$('.aiPlanCheck:checked').length;
    result.style.display = 'block';
    result.innerHTML = `<h4>Roteiro preparado, sem execução</h4><p>${count} etapas foram adicionadas à visão local. Cada ação continua dependente de abertura, vínculo e confirmação individual. Auditoria PLAN-IA-${Date.now().toString().slice(-5)}.</p>`;
    $('[data-action="confirmAIPlan"]', drawerFoot).disabled = true;
  }

  function runPersonalDryRun() {
    if (!currentDrawer || !currentDrawer.tabs.preview) return;
    currentDrawerTab = 'preview';
    renderDrawerTabs();
    const preview = $('#personalPreview');
    if (!preview) return;
    preview.innerHTML = queueStateMarkup('loading');
    setTimeout(() => {
      if (!$('#personalPreview')) return;
      $('#personalPreview').innerHTML = `<div class="stateBanner"><span class="stateGlyph green">✓</span><div><b>Dry-run concluído sem conflitos</b><small>5 blocos ativos · densidade operacional · 6 indicadores · responsividade preservada.</small></div></div><div class="sect">Resultado da simulação</div><div class="rows"><div class="crow"><span>Blocos visíveis</span><b>5 de 5</b></div><div class="crow"><span>Itens acima da dobra</span><b>13 em desktop · 5 em mobile</b></div><div class="crow"><span>Overflow horizontal em 390px</span><b>Não detectado</b></div><div class="crow"><span>Permissões afetadas</span><b>Nenhuma</b></div></div>`;
    }, 800);
  }

  function requestSavePersonalization() {
    const enabled = $$('.personalToggle:checked').map(input => input.closest('.toggleRow')?.querySelector('b')?.textContent).filter(Boolean);
    drawerEye.textContent = 'CONFIGURAÇÃO · CONFIRMAÇÃO HUMANA';
    drawerTitle.textContent = 'Revisar personalização';
    drawerTabs.innerHTML = '';
    drawerBody.innerHTML = `<div class="confirmCard"><h3>Nova composição da área de trabalho</h3><div class="ruleList">${enabled.map(name => `<div class="sourceCard"><div><b>${esc(name)}</b><small>Visível no painel</small></div>${badge('Ativo','good')}</div>`).join('') || `<div class="sourceCard"><div><b>Nenhum bloco selecionado</b><small>A configuração vazia não é permitida.</small></div>${badge('Inválido','danger')}</div>`}</div></div><div class="permissionBox"><b>Escopo da alteração</b><span>A preferência será aplicada somente ao perfil demonstrativo Maria Administradora.</span><small>Não altera permissões, dados ou painéis de outros usuários.</small></div><label class="checkline"><input type="checkbox" id="personalSaveConfirm" ${enabled.length ? '' : 'disabled'}><span>Confirmo a composição e desejo registrar a preferência com auditoria.</span></label><div class="result" id="personalSaveResult" style="display:none"></div>`;
    drawerFoot.innerHTML = '<button class="btn" data-action="returnPersonalize">Voltar</button><button class="btn primary" data-action="confirmSavePersonalization">Salvar configuração</button>';
  }

  function confirmSavePersonalization() {
    const result = $('#personalSaveResult');
    if (!$('#personalSaveConfirm')?.checked) {
      result.style.display = 'block';
      result.innerHTML = '<h4 style="color:#f5ca75">Confirmação pendente</h4><p>Revise e confirme a composição antes de salvar.</p>';
      return;
    }
    result.style.display = 'block';
    result.innerHTML = `<h4>Preferência salva para este perfil</h4><p>Configuração registrada localmente em ${esc(nowStamp())}. Auditoria PREF-MA-${Date.now().toString().slice(-5)}.</p>`;
    $('[data-action="confirmSavePersonalization"]', drawerFoot).disabled = true;
  }

  function fullQueueDrawer() {
    const extra = [
      ['TAR-402','Preparar ata societária Demo','Grupo Horizonte S.A.','Seg · 11:00','Normal'],
      ['CRM-771','Retornar proposta de diagnóstico','Cliente Prospect Demo','Seg · 14:00','Comercial'],
      ['ATD-120','Registrar orientação por atendimento','Atlas Equipamentos Ltda.','Hoje · 18:30','Atendimento'],
      ['TRI-088','Revisar pendência tributária fictícia','Grupo Horizonte S.A.','Ter · 10:00','Tributário'],
      ['SOC-330','Conferir quadro societário Demo','Atlas Equipamentos Ltda.','Ter · 15:00','Societário']
    ];
    openDrawer({
      eye:'FILA UNIFICADA · 18 ITENS',
      title:'Prioridades do período',
      tabs:{
        summary:{label:'Lista',content:() => `<div class="ruleList">${Object.values(items).slice(0,5).map(item => `<button class="insight" data-item="${esc(item.id)}"><span class="rank ${esc(item.riskClass)}">${esc(item.id.split('-')[0].slice(0,2))}</span><div><b>${esc(item.title)}</b><small>${esc(item.client)} · ${esc(item.due)}</small></div><span>→</span></button>`).join('')}${extra.map(([id,title,client,due,status]) => `<div class="sourceCard"><div><b>${esc(id)} · ${esc(title)}</b><small>${esc(client)} · ${esc(due)}</small></div>${badge(status,'muted')}</div>`).join('')}</div><div class="contextNote"><b>Visualização resumida</b><p>Mostrando 10 de 18 itens. O protótipo preserva a densidade sem carregar dados externos.</p></div>`},
        filters:{label:'Filtros ativos',content:() => `<div class="rows"><div class="crow"><span>Período</span><b>${esc($('#periodLabel').textContent)}</b></div><div class="crow"><span>Escopo</span><b>Escritório</b></div><div class="crow"><span>Concluídos</span><b>Ocultos</b></div><div class="crow"><span>Ordenação</span><b>Risco + prazo + dependências</b></div></div>`},
        audit:{label:'Auditoria',content:() => auditHtml([['Fila consolidada','Central de Comando · 14:32'],['18 itens normalizados','Motor de regras · 14:31'],['Filtros aplicados','Maria Administradora · 13:55']], 'QUEUE-ALL-1906')}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn primary" data-action="editFilters">Refinar fila</button>'
    });
  }

  function integrationOverviewDrawer() {
    openDrawer({
      eye:'CENTRAL DE INTEGRAÇÕES · 9/12 OPERANTES',
      title:'Saúde das fontes operacionais',
      tabs:{
        summary:{label:'Estado',content:() => `<div class="ruleList">${Object.entries(integrations).map(([key,integration]) => `<button class="insight" data-integration="${esc(key)}"><span class="rank ${esc(integration.statusClass)}">${esc(integration.title.slice(0,2).toUpperCase())}</span><div><b>${esc(integration.title)}</b><small>${esc(integration.status)} · ${esc(integration.updated)}</small></div><span>→</span></button>`).join('')}<div class="sourceCard"><div><b>+ 8 conectores demonstrativos</b><small>7 operantes · 1 em manutenção planejada</small></div>${badge('Estáveis','good')}</div></div>`},
        policy:{label:'Política',content:() => `<div class="permissionBox"><b>Integrações sob supervisão</b><span>Falhas não apagam a última visão íntegra. Escritas externas exigem dry-run e aprovação humana.</span><small>Política INT-GOV-04 · versão demonstrativa</small></div><div class="rows"><div class="crow"><span>Leitura automática</span><b>Permitida por escopo</b></div><div class="crow"><span>Escrita externa</span><b>Confirmação obrigatória</b></div><div class="crow"><span>Credenciais</span><b>Nunca exibidas na Central</b></div></div>`},
        audit:{label:'Verificações',content:() => auditHtml([['12 conectores verificados','Monitor · 14:30'],['Erro do Diário Demo classificado','Monitor · 14:30'],['Dry-run financeiro concluído','Financeiro Demo · 14:26']], 'INT-OVERVIEW-1430')}
      },
      foot:'<button class="btn" data-close>Fechar</button><button class="btn primary" data-integration="diario">Tratar item crítico</button>'
    });
  }

  function publicationReviewDrawer() {
    const item = items['PUB-223'];
    openDrawer({
      eye:'REVISÃO ASSISTIDA · PUB-223',
      title:'Classificar publicação',
      tabs:{
        summary:{label:'Texto e sugestão',content:() => `<div class="permissionBox"><b>Conteúdo fictício demonstrativo</b><span>“Fica a parte intimada para manifestação no prazo legal aplicável, conforme decisão disponibilizada neste ambiente de demonstração.”</span><small>Fonte: Diário oficial demonstrativo · lote DO-1906-14</small></div><div class="sect">Sugestão assistiva</div><div class="hero"><div class="heroTop"><div><h3>Intimação para manifestação</h3><p>Confiança de 68% · abaixo do limiar interno de 85%.</p></div>${badge('Revisão humana','warn')}</div></div><div class="sect">Classificação humana</div><div class="scenarios" id="publicationClassOptions"><button class="scenario selected" data-pubclass="Intimação para manifestação"><b>Intimação para manifestação</b><small>Pode exigir criação de prazo</small><i>✓</i></button><button class="scenario" data-pubclass="Mero expediente"><b>Mero expediente</b><small>Sem prazo associado</small><i>✓</i></button><button class="scenario" data-pubclass="Outro"><b>Outro</b><small>Exige justificativa manual</small><i>✓</i></button></div><label class="checkline"><input type="checkbox" id="publicationConfirm"><span>Confirmo que li o conteúdo e assumo a classificação como decisão humana.</span></label><div class="result" id="publicationResult" style="display:none"></div>`},
        source:{label:'Fonte e vínculo',content:() => itemLinks(item)},
        audit:{label:'Auditoria da IA',content:() => `<div class="permissionBox"><b>Limites da classificação</b><span>O modelo não acessou fontes externas e não criou prazo. A sugestão usou somente o texto fictício capturado.</span><small>IA-PUB-223 · limiar 85% · confiança 68%</small></div>${auditHtml(item.audit,item.auditId)}`}
      },
      foot:'<button class="btn" data-close>Cancelar</button><button class="btn primary" data-action="confirmPublication">Confirmar classificação</button>'
    });
  }

  function confirmPublication() {
    const result = $('#publicationResult');
    if (!$('#publicationConfirm')?.checked) {
      if (result) { result.style.display='block'; result.innerHTML='<h4 style="color:#f5ca75">Confirmação humana pendente</h4><p>Leia o conteúdo e confirme sua decisão antes de registrar.</p>'; }
      return;
    }
    const selection = $('#publicationClassOptions .scenario.selected')?.dataset.pubclass || 'Não informada';
    result.style.display = 'block';
    result.innerHTML = `<h4>Classificação registrada por pessoa</h4><p>${esc(selection)} · PUB-223 · auditoria CLASS-PUB223-${Date.now().toString().slice(-5)}. A criação de prazo permanece separada e não foi executada.</p>`;
    $('[data-action="confirmPublication"]', drawerFoot).disabled = true;
  }

  function clientReturnDrawer() {
    openDrawer({
      eye:'COMUNICAÇÃO EXTERNA · PREPARAÇÃO',
      title:'Solicitar retorno sobre o Contrato Demo',
      tabs:{
        summary:{label:'Mensagem',content:() => `<div class="permissionBox"><b>Aviso de segurança</b><span>Nenhuma mensagem externa será enviada neste ambiente. O fluxo abaixo prepara uma minuta para revisão humana.</span><small>Destinatário fictício: contato@atlas-demo.test</small></div><div class="form" style="margin-top:12px"><label class="field full"><span>Assunto</span><input class="input" id="returnSubject" value="Contrato Demo — retorno sobre cláusula 12"></label><label class="field full"><span>Mensagem</span><textarea class="textarea" id="returnMessage">Olá, equipe Demo. Para avançarmos na revisão do Contrato Demo, precisamos do posicionamento sobre o comentário da cláusula 12. Este é um conteúdo exclusivamente demonstrativo.</textarea></label></div><label class="checkline"><input type="checkbox" id="returnConfirm"><span>Confirmo o destinatário fictício, o vínculo DOC-315 e o conteúdo da minuta.</span></label><div class="result" id="returnResult" style="display:none"></div>`},
        context:{label:'Vínculo',content:() => itemLinks(items['DOC-315'])},
        audit:{label:'Auditoria',content:() => auditHtml(items['DOC-315'].audit,items['DOC-315'].auditId)}
      },
      foot:'<button class="btn" data-close>Cancelar</button><button class="btn primary" data-action="prepareClientReturn">Preparar minuta</button>'
    });
  }

  function prepareClientReturn() {
    const result = $('#returnResult');
    if (!$('#returnConfirm')?.checked) {
      result.style.display='block';
      result.innerHTML='<h4 style="color:#f5ca75">Revisão necessária</h4><p>Confirme destinatário, vínculo e conteúdo antes de preparar a minuta.</p>';
      return;
    }
    result.style.display='block';
    result.innerHTML=`<h4>Minuta preparada, sem envio</h4><p>Vinculada a DOC-315 e salva no histórico demonstrativo. Status: aguardando aprovação para comunicação externa. Auditoria COM-DOC315-${Date.now().toString().slice(-5)}.</p>`;
    $('[data-action="prepareClientReturn"]', drawerFoot).disabled = true;
  }

  function accessRequestDrawer() {
    openDrawer({
      eye:'CONTROLE DE ACESSO · SOLICITAÇÃO',
      title:'Solicitar acesso ao recorte protegido',
      tabs:{
        summary:{label:'Solicitação',content:() => `<div class="permissionBox"><b>Conteúdo permanece oculto</b><span>A solicitação informa apenas o módulo e o motivo; nenhum dado protegido é revelado.</span><small>Perfil atual: Administrador Demo · restrição simulada</small></div><label class="field" style="margin-top:12px"><span>Motivo da solicitação</span><textarea class="textarea" id="accessReason">Necessidade operacional para tratar prioridade vinculada à Central de Comando.</textarea></label><label class="checkline"><input type="checkbox" id="accessConfirm"><span>Confirmo a finalidade informada e o registro desta solicitação na auditoria.</span></label><div class="result" id="accessResult" style="display:none"></div>`},
        policy:{label:'Política',content:() => `<div class="rows"><div class="crow"><span>Princípio</span><b>Menor privilégio</b></div><div class="crow"><span>Aprovador</span><b>Administrador de segurança</b></div><div class="crow"><span>Prazo da análise</span><b>SLA demonstrativo de 4h</b></div><div class="crow"><span>Acesso temporário</span><b>Preferencial</b></div></div>`},
        audit:{label:'Auditoria',content:() => auditHtml([['Visualização bloqueada','Controle de acesso · 14:32'],['Perfil verificado','IAM Demo · 14:32']], 'ACCESS-DENY-1906')}
      },
      foot:'<button class="btn" data-close>Cancelar</button><button class="btn primary" data-action="confirmAccessRequest">Enviar solicitação local</button>'
    });
  }

  function confirmAccessRequest() {
    const result = $('#accessResult');
    if (!$('#accessConfirm')?.checked || $('#accessReason')?.value.trim().length < 12) {
      result.style.display='block';
      result.innerHTML='<h4 style="color:#f5ca75">Motivo e confirmação necessários</h4><p>Informe uma finalidade clara e confirme o registro em auditoria.</p>';
      return;
    }
    result.style.display='block';
    result.innerHTML=`<h4>Solicitação registrada</h4><p>Status: aguardando aprovação. Nenhum acesso foi concedido. Auditoria ACCESS-REQ-${Date.now().toString().slice(-5)}.</p>`;
    $('[data-action="confirmAccessRequest"]', drawerFoot).disabled = true;
  }

  function simpleAuditDrawer(title, message, auditId) {
    openDrawer({
      eye:'TRILHA DE AUDITORIA', title,
      tabs:{summary:{label:'Registro',content:() => `<div class="state"><div><div class="stateicon">✓</div><h3>${esc(title)}</h3><p>${esc(message)}</p></div></div>`},audit:{label:'Auditoria',content:() => auditHtml([['Ação registrada','Maria Administradora · '+nowStamp()],['Contexto preservado','Central de Comando · Minha área de trabalho']],auditId)}},
      foot:'<button class="btn primary" data-close>Concluir</button>'
    });
  }

  function openTimerForItem(id) {
    const item = items[id];
    if (item) {
      const option = [...$('#timerLink').options].find(opt => opt.textContent.startsWith(id));
      if (option) $('#timerLink').value = option.value;
      $('#timerDescription').value = `Atuação em ${id} · ${item.title}`;
    }
    updateTimerUI();
    $('#timerResult').hidden = true;
    $('#timerResult').classList.remove('show');
    openModal('timerModal');
  }

  function createAgendaEntry() {
    const result = $('#agendaResult');
    if (!$('#agendaConfirm').checked) {
      result.hidden = false; result.classList.add('show');
      result.innerHTML = '<h4 style="color:#f5ca75">Confirmação necessária</h4><p>Revise participantes, vínculo e horário antes de preparar o compromisso.</p>';
      return;
    }
    const title = $('#agendaTitleInput').value.trim();
    if (!title) { $('#agendaTitleInput').focus(); return; }
    result.hidden = false; result.classList.add('show');
    result.innerHTML = `<h4>Compromisso preparado no LegalOS</h4><p>${esc(title)} · ${esc($('#agendaStart').value.replace('T',' '))} · status: aguardando aprovação da integração. Nenhum convite foi enviado.</p>`;
    $('#createAgendaBtn').disabled = true;
    agendas.today.push({time:$('#agendaStart').value.slice(11,16),title,meta:`${$('#agendaPeople').value} · registro local`,tag:'Pendente',class:'warn',link:$('#agendaLink').value.split(' · ')[0]});
    renderAgenda('today');
  }

  function openNewRecord(type = 'Tarefa', title = 'Revisar pendência operacional', linkText = null) {
    resetNewWizard();
    selectedNewType = type;
    $$('#newTypeOptions .option').forEach(button => button.classList.toggle('selected', button.dataset.newtype === type));
    $('#newRecordTitle').value = title;
    if (linkText) {
      const option = [...$('#newLink').options].find(opt => opt.textContent.startsWith(linkText));
      if (option) $('#newLink').value = option.value;
    }
    openModal('newModal');
  }

  function markNotificationsReviewed() {
    const badgeEl = $('#notifBtn .ibadge');
    if (badgeEl) badgeEl.textContent = '0';
    drawerBody.innerHTML = `<div class="state"><div><div class="stateicon">✓</div><h3>Notificações revisadas</h3><p>O status foi alterado apenas nesta sessão demonstrativa. Prazos e itens permanecem na fila.</p></div></div>`;
    drawerFoot.innerHTML = '<button class="btn primary" data-close>Concluir</button>';
  }

  function handleAction(action, button) {
    const id = button.dataset.id;
    const integration = button.dataset.integration;
    switch (action) {
      case 'delegateOne': openDelegate([id]); break;
      case 'timerItem': case 'openTimer': openTimerForItem(id || 'P-1048'); break;
      case 'createDeadline': openNewRecord('Prazo','Prazo decorrente da publicação PUB-223','Grupo Horizonte'); break;
      case 'reviewPublication': publicationReviewDrawer(); break;
      case 'confirmPublication': confirmPublication(); break;
      case 'reconcile': integrationDrawer('billing'); integrationAction('billing'); break;
      case 'requestClientReturn': clientReturnDrawer(); break;
      case 'prepareClientReturn': prepareClientReturn(); break;
      case 'requestAdjustment': openApproval(id || 'APR-081'); setTimeout(() => $('#approvalNote').focus(),80); break;
      case 'integrationAction': integrationAction(integration); break;
      case 'confirmIntegrationAction': confirmIntegrationAction(integration); break;
      case 'prepareAIPlan': prepareAIPlan(); break;
      case 'returnAI': aiDrawer(); break;
      case 'confirmAIPlan': confirmAIPlan(); break;
      case 'runPersonalDryRun': runPersonalDryRun(); break;
      case 'requestSavePersonalization': requestSavePersonalization(); break;
      case 'returnPersonalize': personalizeDrawer(); break;
      case 'confirmSavePersonalization': confirmSavePersonalization(); break;
      case 'markNotifications': markNotificationsReviewed(); break;
      case 'reviewAutomation': integrationDrawer('billing'); break;
      case 'exportAudit':
        closeLayers({restoreFocus:false});
        $('#exportFormat').value = 'json'; $('#exportScope').value = 'all'; $('#exportSensitive').checked = false; $('#prepareExportBtn').disabled = false; $('#exportResult').hidden = true; $('#exportResult').classList.remove('show'); openModal('exportModal');
        break;
      case 'personalizeRules': personalizeDrawer(); currentDrawerTab = 'density'; renderDrawerTabs(); break;
      case 'exportAI':
        closeLayers({restoreFocus:false});
        $('#exportFormat').value = 'json'; $('#exportScope').value = 'visible'; $('#exportSensitive').checked = false; $('#prepareExportBtn').disabled = false; $('#exportResult').hidden = true; $('#exportResult').classList.remove('show'); openModal('exportModal');
        break;
      case 'returnWorkspace': closeLayers(); break;
      case 'sessionSettings': userDrawer(); currentDrawerTab = 'security'; renderDrawerTabs(); break;
      case 'changePeriod': closeLayers({restoreFocus:false}); openModal('periodModal'); break;
      case 'newRecord': closeLayers({restoreFocus:false}); openNewRecord(); break;
      case 'editFilters': closeLayers({restoreFocus:false}); openModal('filterModal'); break;
      case 'clearQueueState':
        $$('#priorityRows tr').forEach(row => row.hidden = false);
        $$('.chip[data-queue]').forEach(chip => chip.classList.toggle('active', chip.dataset.queue === 'all'));
        setQueueState('data');
        break;
      case 'retryQueue': setQueueState('loading'); setTimeout(() => setQueueState('data'),900); break;
      case 'useLocalData': setQueueState('data'); break;
      case 'discardDryRun': setQueueState('data'); break;
      case 'viewAudit': sourceMapDrawer(); break;
      case 'viewPermissionPolicy': accessRequestDrawer(); currentDrawerTab = 'policy'; renderDrawerTabs(); break;
      case 'requestAccess': accessRequestDrawer(); break;
      case 'confirmAccessRequest': confirmAccessRequest(); break;
      case 'confirmTimerEntry': confirmTimerEntry(); break;
      default: break;
    }
  }

  document.addEventListener('click', event => {
    const close = event.target.closest('[data-close]');
    if (close) { event.preventDefault(); closeLayers(); return; }

    const drawerTab = event.target.closest('[data-dtab]');
    if (drawerTab) {
      currentDrawerTab = drawerTab.dataset.dtab;
      renderDrawerTabs();
      return;
    }

    const newType = event.target.closest('[data-newtype]');
    if (newType) {
      selectedNewType = newType.dataset.newtype;
      $$('#newTypeOptions .option').forEach(button => button.classList.toggle('selected', button === newType));
      return;
    }

    const periodChoice = event.target.closest('[data-period]');
    if (periodChoice) {
      selectedPeriod = periodChoice.dataset.period;
      $$('#periodOptions .scenario').forEach(button => button.classList.toggle('selected', button === periodChoice));
      $('#customPeriod').hidden = selectedPeriod !== 'Personalizado';
      return;
    }

    const bulkStatus = event.target.closest('[data-bulkstatus]');
    if (bulkStatus) {
      selectedBulkStatus = bulkStatus.dataset.bulkstatus;
      $$('#statusOptions .scenario').forEach(button => button.classList.toggle('selected', button === bulkStatus));
      return;
    }

    const stateChoice = event.target.closest('[data-state]');
    if (stateChoice && stateChoice.classList.contains('stateChoice')) {
      selectedState = stateChoice.dataset.state;
      $$('#stateOptions .stateChoice').forEach(button => button.classList.toggle('selected', button === stateChoice));
      return;
    }

    const density = event.target.closest('[data-density]');
    if (density) {
      density.parentElement.querySelectorAll('[data-density]').forEach(button => button.classList.toggle('selected', button === density));
      return;
    }

    const publicationClass = event.target.closest('[data-pubclass]');
    if (publicationClass) {
      publicationClass.parentElement.querySelectorAll('[data-pubclass]').forEach(button => button.classList.toggle('selected', button === publicationClass));
      return;
    }

    const action = event.target.closest('[data-action]');
    if (action) { event.preventDefault(); handleAction(action.dataset.action, action); return; }

    const approval = event.target.closest('[data-approval]');
    if (approval) { event.preventDefault(); openApproval(approval.dataset.approval); return; }

    const item = event.target.closest('[data-item]');
    if (item) { event.preventDefault(); itemDrawer(item.dataset.item); return; }

    const integration = event.target.closest('[data-integration]');
    if (integration) { event.preventDefault(); integrationDrawer(integration.dataset.integration); return; }

    const drawerTrigger = event.target.closest('[data-drawer]');
    if (drawerTrigger) {
      event.preventDefault();
      if (drawerTrigger.dataset.drawer === 'approvals') approvalsDrawer();
      if (drawerTrigger.dataset.drawer === 'production') productionDrawer();
      return;
    }

    const ai = event.target.closest('[data-ai]');
    if (ai) {
      const map = {dependency:'P-1048',publication:'PUB-223',billing:'FIN-490'};
      itemDrawer(map[ai.dataset.ai] || 'P-1048');
      return;
    }

    const command = event.target.closest('[data-command]');
    if (command) {
      if (command.dataset.command === 'ai') aiDrawer();
      if (command.dataset.command === 'timer') openTimerForItem('P-1048');
      return;
    }

    const generic = event.target.closest('[data-generic]');
    if (generic) { genericModuleDrawer(generic.dataset.generic); }
  });

  backdrop.addEventListener('click', () => closeLayers());

  $('#menuBtn').addEventListener('click', () => {
    lastFocus = document.activeElement;
    $('#sidebar').classList.add('open');
    activeLayer = $('#sidebar');
    activateBackdrop();
  });

  $('#searchBtn').addEventListener('click', () => { renderSearch(); openModal('searchModal','#globalSearch'); });
  $('#newBtn').addEventListener('click', () => openNewRecord());
  $('#mobileNew').addEventListener('click', () => openNewRecord());
  $('#timerTop').addEventListener('click', () => openTimerForItem('P-1048'));
  $('#startTimerBtn').addEventListener('click', () => openTimerForItem('P-1048'));
  $('#notifBtn').addEventListener('click', notificationsDrawer);
  $('#autoBtn').addEventListener('click', automationsDrawer);
  $('#autoNav').addEventListener('click', automationsDrawer);
  $('#integrationBtn').addEventListener('click', integrationOverviewDrawer);
  $('#aiTop').addEventListener('click', () => aiDrawer());
  $('#userBtn').addEventListener('click', userDrawer);
  $('#personalizeBtn').addEventListener('click', personalizeDrawer);
  $('#periodBtn').addEventListener('click', () => openModal('periodModal'));
  $('#exportBtn').addEventListener('click', () => {
    $('#exportSensitive').checked = false;
    $('#prepareExportBtn').disabled = false;
    $('#exportResult').hidden = true;
    $('#exportResult').classList.remove('show');
    openModal('exportModal');
  });
  $('#analyzeBtn').addEventListener('click', () => aiDrawer());
  $('#criticalBtn').addEventListener('click', criticalDrawer);
  $('#stateBtn').addEventListener('click', () => openModal('stateModal'));
  $('#queueFilterBtn').addEventListener('click', () => openModal('filterModal'));
  $('#queueRulesBtn').addEventListener('click', queueRulesDrawer);
  $('#viewAllBtn').addEventListener('click', fullQueueDrawer);
  $('#agendaNewBtn').addEventListener('click', () => {
    $('#agendaConfirm').checked = false;
    $('#agendaResult').hidden = true;
    $('#agendaResult').classList.remove('show');
    $('#createAgendaBtn').disabled = false;
    openModal('agendaModal');
  });
  $('#calendarIntegrationBtn').addEventListener('click', () => integrationDrawer('calendar'));
  $('#integrationRefreshBtn').addEventListener('click', event => {
    const button = event.currentTarget;
    button.disabled = true;
    button.textContent = '…';
    setTimeout(() => { button.disabled = false; button.textContent = '↻'; integrationOverviewDrawer(); }, 650);
  });
  $('#allIntegrationsBtn').addEventListener('click', integrationOverviewDrawer);
  $('#sourceMapBtn').addEventListener('click', sourceMapDrawer);
  $('#aiPanelBtn').addEventListener('click', () => aiDrawer());

  $('#refreshBtn').addEventListener('click', event => {
    const button = event.currentTarget;
    button.disabled = true;
    button.setAttribute('aria-busy','true');
    setQueueState('loading');
    setTimeout(() => {
      setQueueState('data');
      $('#lastUpdate').textContent = new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
      button.disabled = false;
      button.removeAttribute('aria-busy');
      sourceMapDrawer();
      drawerEye.textContent = 'ATUALIZAÇÃO CONCLUÍDA · '+nowStamp();
    }, 900);
  });

  $('#selectAll').addEventListener('change', event => {
    $$('.rowcheck').forEach(check => { if (!check.closest('tr').hidden) check.checked = event.target.checked; });
    updateBulkBar();
  });
  $$('.rowcheck').forEach(check => check.addEventListener('change', updateBulkBar));
  $('#clearSelection').addEventListener('click', clearSelection);
  $('#bulkDelegateBtn').addEventListener('click', () => openDelegate());
  $('#bulkStatusBtn').addEventListener('click', () => openBulkStatus());

  $$('.chip[data-queue]').forEach(chip => chip.addEventListener('click', () => {
    $$('.chip[data-queue]').forEach(button => button.classList.toggle('active', button === chip));
    filterRows(chip.dataset.queue);
  }));

  $$('.seg[data-agenda]').forEach(tab => tab.addEventListener('click', () => {
    $$('.seg[data-agenda]').forEach(button => button.classList.toggle('active', button === tab));
    renderAgenda(tab.dataset.agenda);
  }));

  $('#newBack').addEventListener('click', () => { if (currentNewStep > 1) { currentNewStep -= 1; renderNewStep(); } });
  $('#newNext').addEventListener('click', advanceNewWizard);
  $('#applyPeriod').addEventListener('click', applyPeriodFilter);
  $('#clearFiltersBtn').addEventListener('click', () => {
    $('#filterOwner').value = 'all'; $('#filterRisk').value = 'all'; $('#filterStatus').value = 'all'; $('#filterSource').selectedIndex = 0; $('#filterOnlyAction').checked = true;
    $$('#priorityRows tr').forEach(row => row.hidden = false);
    $('.filterCount').textContent = '1';
    closeLayers({restoreFocus:false});
    setQueueState('data');
  });
  $('#applyQueueFilters').addEventListener('click', applyQueueFilters);
  $('#prepareExportBtn').addEventListener('click', prepareExport);
  $('#timerToggle').addEventListener('click', toggleTimer);
  $('#timerLap').addEventListener('click', markTimerLap);
  $('#timerFinish').addEventListener('click', finishTimer);
  $('#requestAdjustmentBtn').addEventListener('click', () => approvalDecision('Ajuste solicitado'));
  $('#rejectApprovalBtn').addEventListener('click', () => approvalDecision('Recusada'));
  $('#confirmApprovalBtn').addEventListener('click', () => approvalDecision('Aprovada'));
  $('#confirmDelegateBtn').addEventListener('click', confirmDelegate);
  $('#confirmStatusBtn').addEventListener('click', confirmBulkStatus);
  $('#applyStateBtn').addEventListener('click', () => { closeLayers({restoreFocus:false}); setQueueState(selectedState); });
  $('#createAgendaBtn').addEventListener('click', createAgendaEntry);

  $('#globalSearch').addEventListener('input', event => renderSearch(event.target.value));

  $('#mobileMore').addEventListener('click', () => openModal('mobileMoreModal'));
  $('#mobileAI').addEventListener('click', () => aiDrawer());
  $('#mobileTimer').addEventListener('click', () => openTimerForItem('P-1048'));
  $('#mobileAlerts').addEventListener('click', notificationsDrawer);
  $('#mobileIntegrations').addEventListener('click', integrationOverviewDrawer);
  $('#mobilePersonalize').addEventListener('click', personalizeDrawer);
  $('#mobileExport').addEventListener('click', () => {
    $('#exportSensitive').checked = false; $('#prepareExportBtn').disabled = false; $('#exportResult').hidden = true; $('#exportResult').classList.remove('show'); openModal('exportModal');
  });
  $('[data-mobile="home"]').addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  $('[data-mobile="queue"]').addEventListener('click', () => $('#priorityTitle').scrollIntoView({behavior:'smooth',block:'start'}));
  $('[data-mobile="agenda"]').addEventListener('click', () => $('#agendaTitle').scrollIntoView({behavior:'smooth',block:'start'}));

  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault(); renderSearch(); openModal('searchModal','#globalSearch'); return;
    }
    if (event.key === 'Escape' && activeLayer) { event.preventDefault(); closeLayers(); return; }
    if (event.key === 'Tab' && activeLayer && activeLayer !== $('#sidebar')) {
      const focusable = $$('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', activeLayer).filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('resize', () => { if (window.innerWidth > 760 && $('#sidebar').classList.contains('open')) closeLayers({restoreFocus:false}); });

  renderAgenda('today');
  renderSearch();
  resetNewWizard();
  updateBulkBar();
  updateTimerUI();
})();
</script>
</body>
</html>
