NOMEDOARQUIVOBRUTO: central-painel-de-automacoes-pendentesv01.md NOMEDOHTMLLIMPO: central-painel-de-automacoes-pendentesv01.html

<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="dark">
<title>LegalOS — Painel de automações pendentes</title>
<style>
:root{
  --bg:#090d14;--side:#0b111a;--panel:#111925;--panel2:#151f2d;--panel3:#1a2637;
  --line:#263449;--soft:rgba(143,161,187,.16);--text:#edf2f8;--muted:#94a3b8;--muted2:#6f8199;
  --gold:#d2ad63;--goldSoft:rgba(210,173,99,.14);--blue:#61a9ff;--blue2:#2e83e6;--blueSoft:rgba(97,169,255,.13);
  --green:#55c896;--greenSoft:rgba(85,200,150,.13);--yellow:#eab85f;--yellowSoft:rgba(234,184,95,.14);
  --red:#f07178;--redSoft:rgba(240,113,120,.13);--purple:#ad8cff;--purpleSoft:rgba(173,140,255,.13);
  --radius:12px;--shadow:0 18px 46px rgba(0,0,0,.34);--sidebar:244px;--top:64px
}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;min-height:100vh;background:
radial-gradient(circle at 84% -8%,rgba(58,116,178,.13),transparent 27%),
radial-gradient(circle at 20% -5%,rgba(210,173,99,.06),transparent 22%),var(--bg);
color:var(--text);font:14px/1.45 Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;overflow-x:hidden}
button,input,select,textarea{font:inherit}button{color:inherit}a{color:inherit;text-decoration:none}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
svg{display:block}.app{min-height:100vh}.sidebar{position:fixed;inset:0 auto 0 0;z-index:50;width:var(--sidebar);padding:15px 12px 18px;
background:rgba(10,15,23,.97);border-right:1px solid var(--soft);display:flex;flex-direction:column;backdrop-filter:blur(18px)}
.brand{height:44px;display:flex;align-items:center;gap:10px;padding:0 9px 13px;border-bottom:1px solid var(--soft)}
.brandMark{width:31px;height:31px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(145deg,rgba(210,173,99,.25),rgba(97,169,255,.12));
border:1px solid rgba(210,173,99,.4);color:var(--gold);font-weight:850}.brandName{font-size:16px;font-weight:800;letter-spacing:-.03em}.brandName span{color:var(--gold)}
.env{margin-left:auto;font-size:9px;color:var(--muted2);border:1px solid var(--line);border-radius:999px;padding:2px 6px;text-transform:uppercase;letter-spacing:.08em}
.nav{padding:13px 0;overflow:auto}.navLabel{padding:10px 10px 6px;color:var(--muted2);font-size:9px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.navItem{min-height:38px;margin:2px 0;padding:8px 10px;border:1px solid transparent;border-radius:9px;display:flex;align-items:center;gap:10px;color:#a8b5c7;cursor:pointer}
.navItem:hover{background:rgba(255,255,255,.035);color:var(--text)}.navItem.active{color:#f5f8fc;background:linear-gradient(90deg,rgba(97,169,255,.13),rgba(210,173,99,.07));
border-color:rgba(97,169,255,.18);box-shadow:inset 3px 0 0 var(--gold)}.navItem svg{width:17px;height:17px}.navItem .count{margin-left:auto;min-width:21px;height:19px;
padding:0 6px;border-radius:999px;display:grid;place-items:center;background:var(--redSoft);color:#ff9ba1;font-size:10px;font-weight:800}
.sideFoot{margin-top:auto;border-top:1px solid var(--soft);padding:12px 7px 0;color:var(--muted);font-size:11px;display:flex;align-items:center;gap:9px}
.pulse{width:8px;height:8px;border-radius:50%;background:var(--green);box-shadow:0 0 0 4px var(--greenSoft)}
.topbar{position:fixed;left:var(--sidebar);right:0;top:0;z-index:40;height:var(--top);padding:0 21px;display:flex;align-items:center;gap:9px;
background:rgba(9,13,20,.88);border-bottom:1px solid var(--soft);backdrop-filter:blur(18px)}
.mobileMenu{display:none}.search{position:relative;flex:1;max-width:600px}.search input{width:100%;height:38px;border:1px solid var(--line);border-radius:10px;
background:rgba(21,31,45,.88);color:var(--text);padding:0 68px 0 38px}.search input::placeholder{color:#7d8ca1}.search>svg{position:absolute;left:12px;top:11px;width:16px;height:16px;color:var(--muted)}
.shortcut{position:absolute;right:9px;top:8px;border:1px solid var(--line);border-radius:6px;padding:2px 6px;background:#0b111a;color:var(--muted2);font-size:10px}
.searchPop{display:none;position:absolute;left:0;top:45px;width:min(600px,calc(100vw - 25px));padding:7px;border:1px solid var(--line);border-radius:12px;background:#111925;box-shadow:var(--shadow)}
.searchPop.open{display:block}.searchResult{width:100%;padding:10px;border:0;border-radius:8px;background:transparent;text-align:left;display:flex;gap:10px;cursor:pointer}
.searchResult:hover{background:var(--panel3)}.searchType{min-width:66px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.searchResult strong{display:block;font-size:12px}.searchResult small{display:block;color:var(--muted);font-size:10px}
.topActions{margin-left:auto;display:flex;align-items:center;gap:6px}.btn{min-height:36px;padding:7px 12px;border:1px solid var(--line);border-radius:9px;background:var(--panel2);
display:inline-flex;align-items:center;justify-content:center;gap:7px;color:#dce5f0;font-size:12px;font-weight:700;white-space:nowrap;cursor:pointer;transition:.16s ease}
.btn:hover{transform:translateY(-1px);background:var(--panel3);border-color:#3b526f}.btn:active{transform:none}.btn svg{width:15px;height:15px}
.btn.primary{background:var(--blue2);border-color:#418fe7;color:#fff;box-shadow:0 7px 20px rgba(46,131,230,.2)}.btn.gold{background:var(--goldSoft);border-color:rgba(210,173,99,.38);color:#f2d28d}
.btn.success{background:var(--greenSoft);border-color:rgba(85,200,150,.3);color:#8de4ba}.btn.danger{background:var(--redSoft);border-color:rgba(240,113,120,.3);color:#ff9ea4}
.btn.ghost{background:transparent}.btn.sm{min-height:29px;padding:5px 9px;font-size:11px}.btn.icon{width:36px;padding:0;position:relative}.counter{position:absolute;top:-5px;right:-5px;
min-width:17px;height:17px;padding:0 4px;display:grid;place-items:center;border-radius:999px;border:2px solid var(--bg);background:var(--red);color:#fff;font-size:8px;font-weight:900}
.userBtn{height:36px;padding:3px 5px 3px 7px;border:1px solid var(--line);border-radius:10px;background:var(--panel2);display:flex;align-items:center;gap:8px;cursor:pointer}
.avatar{width:27px;height:27px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(145deg,#2c527c,#6f5530);font-size:10px;font-weight:850}
.userMeta{line-height:1.15;text-align:left}.userMeta strong{display:block;font-size:10px}.userMeta span{color:var(--muted);font-size:9px}
.main{margin-left:var(--sidebar);padding:calc(var(--top) + 23px) 24px 44px}.content{max-width:1620px;margin:auto}.breadcrumb{display:flex;gap:7px;align-items:center;margin-bottom:10px;color:var(--muted2);font-size:11px}
.breadcrumb svg{width:11px;height:11px}.breadcrumb strong{color:#b7c4d4}.pageHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;margin-bottom:16px}
.titleLine{display:flex;align-items:center;gap:9px;flex-wrap:wrap}h1{margin:0;font-size:clamp(24px,2.1vw,31px);line-height:1.16;letter-spacing:-.035em}
.subtitle{margin:6px 0 0;color:var(--muted);max-width:800px}.statusLine{display:flex;gap:6px;flex-wrap:wrap;margin-top:11px}.pageActions{max-width:650px;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.badge{display:inline-flex;align-items:center;gap:6px;min-height:22px;padding:3px 8px;border:1px solid rgba(148,163,184,.15);border-radius:999px;background:rgba(148,163,184,.08);
color:#bdc8d6;font-size:10px;font-weight:750;white-space:nowrap}.badge:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.85}
.badge.blue{color:#8dc4ff;background:var(--blueSoft);border-color:rgba(97,169,255,.22)}.badge.gold{color:#e4c47f;background:var(--goldSoft);border-color:rgba(210,173,99,.22)}
.badge.green{color:#7cddae;background:var(--greenSoft);border-color:rgba(85,200,150,.22)}.badge.yellow{color:#f1c970;background:var(--yellowSoft);border-color:rgba(234,184,95,.22)}
.badge.red{color:#f58d93;background:var(--redSoft);border-color:rgba(240,113,120,.22)}.badge.purple{color:#c2aaff;background:var(--purpleSoft);border-color:rgba(173,140,255,.22)}
.badge.neutral:before{display:none}.filterStrip{display:flex;align-items:center;gap:7px;padding:9px;border:1px solid var(--soft);border-radius:var(--radius);background:rgba(17,25,37,.72);margin-bottom:13px}
.chip{height:30px;padding:0 10px;border:1px solid var(--line);border-radius:999px;background:rgba(21,31,45,.72);color:#b8c4d3;font-size:11px;white-space:nowrap;cursor:pointer}
.chip.active{color:#9dccff;background:var(--blueSoft);border-color:rgba(97,169,255,.38)}.filterSpacer{flex:1}.updated{color:var(--muted2);font-size:10px;white-space:nowrap}
.metrics{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;margin-bottom:13px}.metric{position:relative;min-height:106px;padding:13px;border:1px solid var(--soft);border-radius:var(--radius);
background:linear-gradient(155deg,rgba(21,31,45,.94),rgba(14,21,31,.94));text-align:left;overflow:hidden;cursor:pointer}.metric:hover{transform:translateY(-2px);border-color:#3a506d}
.metric:after{content:"";position:absolute;width:70px;height:70px;right:-18px;top:-22px;border-radius:50%;background:radial-gradient(circle,rgba(97,169,255,.14),transparent 68%)}
.metric.redGlow:after{background:radial-gradient(circle,rgba(240,113,120,.16),transparent 68%)}.metric.yellowGlow:after{background:radial-gradient(circle,rgba(234,184,95,.15),transparent 68%)}
.metric.purpleGlow:after{background:radial-gradient(circle,rgba(173,140,255,.15),transparent 68%)}.metricTop{display:flex;align-items:center;justify-content:space-between;color:var(--muted);font-size:11px}
.metricIcon{width:27px;height:27px;border-radius:8px;display:grid;place-items:center;background:var(--blueSoft);color:var(--blue)}.metricIcon svg{width:14px;height:14px}
.metricValue{display:flex;align-items:baseline;gap:7px;margin-top:9px}.metricValue strong{font-size:26px;line-height:1;letter-spacing:-.04em}.metricValue span{color:var(--muted);font-size:10px}
.metricFoot{display:flex;align-items:center;justify-content:space-between;gap:7px;margin-top:9px;color:#a6b3c4;font-size:10px}.trendBad{color:var(--red)}.trendGood{color:var(--green)}
.grid{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(300px,.72fr);gap:13px;align-items:start}.left,.right{display:grid;gap:13px;min-width:0}
.panel{min-width:0;border:1px solid var(--soft);border-radius:var(--radius);background:rgba(17,25,37,.87);overflow:hidden;box-shadow:0 8px 26px rgba(0,0,0,.08)}
.panelHead{min-height:57px;padding:11px 13px;border-bottom:1px solid var(--soft);display:flex;align-items:center;justify-content:space-between;gap:10px}.panelTitle h2{margin:0;font-size:14px;letter-spacing:-.01em}
.panelTitle p{margin:3px 0 0;color:var(--muted);font-size:10px}.panelActions{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.relative{position:relative}
.stateMenu{display:none;position:absolute;right:0;top:36px;z-index:20;width:218px;padding:6px;border:1px solid var(--line);border-radius:10px;background:#121b27;box-shadow:var(--shadow)}
.stateMenu.open{display:block}.stateMenu button{width:100%;padding:8px 9px;border:0;border-radius:7px;background:transparent;text-align:left;color:#c7d1de;font-size:10px;cursor:pointer}
.stateMenu button:hover{background:var(--panel3)}.tabs{display:flex;gap:2px;padding:6px 9px 0;border-bottom:1px solid var(--soft);overflow:auto;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}
.tab{min-height:34px;padding:7px 9px 8px;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--muted);font-size:11px;white-space:nowrap;cursor:pointer}
.tab.active{color:#e7eef7;border-bottom-color:var(--gold)}.tab small{margin-left:4px;color:var(--muted2)}.queueToolbar{min-height:44px;padding:7px 9px;display:flex;align-items:center;gap:7px;border-bottom:1px solid var(--soft)}
.queueSearch{position:relative;flex:1;max-width:340px}.queueSearch input{width:100%;height:31px;padding:0 9px 0 29px;border:1px solid var(--line);border-radius:8px;background:#0d131d;color:var(--text);font-size:11px}
.queueSearch svg{position:absolute;left:9px;top:8px;width:14px;height:14px;color:var(--muted)}.queueCount{margin-left:auto;color:var(--muted);font-size:10px}.bulkBar{display:none;align-items:center;gap:7px;padding:7px 9px;
border-bottom:1px solid rgba(97,169,255,.22);background:var(--blueSoft)}.bulkBar.visible{display:flex}.bulkBar strong{font-size:11px;color:#acd3ff}.bulkActions{margin-left:auto;display:flex;gap:5px}
.tableWrap{overflow-x:auto}table{width:100%;border-collapse:collapse;min-width:930px}th{height:36px;padding:7px 8px;border-bottom:1px solid var(--soft);background:rgba(8,13,20,.22);
color:var(--muted2);font-size:9px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;text-align:left;white-space:nowrap}td{padding:9px 8px;border-bottom:1px solid rgba(143,161,187,.11);font-size:11px;color:#cbd5e2;vertical-align:middle}
tbody tr:hover{background:rgba(97,169,255,.035)}tbody tr:last-child td{border-bottom:0}.checkCell{width:32px;text-align:center}input[type=checkbox]{accent-color:var(--blue2)}.itemMain{min-width:240px;max-width:345px}
.itemTitle{display:flex;align-items:center;gap:7px}.priority{width:3px;height:30px;border-radius:99px;background:var(--blue);flex:0 0 auto}.priority.critical{background:var(--red);box-shadow:0 0 10px rgba(240,113,120,.25)}
.priority.high{background:var(--yellow)}.itemCopy{min-width:0}.itemCopy strong{display:block;color:#edf2f8;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.itemCopy span{display:block;margin-top:2px;color:var(--muted);font-size:9px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.source span{display:block;color:var(--muted2);font-size:9px}
.person{display:flex;align-items:center;gap:6px;white-space:nowrap}.miniAvatar{width:23px;height:23px;border:1px solid #304762;border-radius:7px;background:#22334a;display:grid;place-items:center;color:#b8d7fa;font-size:8px;font-weight:850}
.due strong{display:block;font-size:10px}.due span{display:block;color:var(--muted);font-size:9px}.due.urgent strong{color:#ff969c}.next{min-width:160px;color:#bac5d3}.rowActions{display:flex;justify-content:flex-end;gap:4px}
.rowBtn{min-height:27px;padding:4px 7px;border:1px solid var(--line);border-radius:7px;background:rgba(21,31,45,.8);color:#c6d1de;font-size:10px;white-space:nowrap;cursor:pointer}
.rowBtn:hover{background:var(--panel3);border-color:#3a5574}.rowBtn.approve{color:#8ee4bb;border-color:rgba(85,200,150,.25);background:var(--greenSoft)}
.queueState{display:none;min-height:352px;padding:27px 17px;align-items:center;justify-content:center;text-align:center}.queueState.active{display:flex}.stateCard{width:min(430px,100%)}.stateIcon{width:48px;height:48px;
margin:0 auto 12px;border:1px solid rgba(97,169,255,.2);border-radius:13px;background:var(--blueSoft);color:var(--blue);display:grid;place-items:center}.stateIcon svg{width:23px;height:23px}.stateCard h3{margin:0;font-size:15px}
.stateCard p{max-width:390px;margin:7px auto 13px;color:var(--muted);font-size:11px}.stateActions{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}.skeletonList{width:min(690px,100%);display:grid;gap:10px}
.skeleton{height:57px;border-radius:9px;background:linear-gradient(90deg,rgba(255,255,255,.035),rgba(255,255,255,.075),rgba(255,255,255,.035));background-size:220% 100%;animation:shimmer 1.25s infinite linear}
@keyframes shimmer{to{background-position:-220% 0}}.panelFoot{min-height:43px;padding:8px 11px;border-top:1px solid var(--soft);display:flex;align-items:center;justify-content:space-between;gap:7px;color:var(--muted);font-size:9px}
.risk{padding:14px}.riskHead{display:flex;align-items:center;gap:13px}.riskRing{width:88px;height:88px;border-radius:50%;display:grid;place-items:center;position:relative;flex:0 0 auto;
background:conic-gradient(var(--red) 0 19%,var(--yellow) 19% 46%,var(--blue) 46% 72%,#263449 72%)}.riskRing:after{content:"";position:absolute;inset:10px;border-radius:50%;background:var(--panel);border:1px solid var(--soft)}
.riskRing strong{position:relative;z-index:1;font-size:20px}.riskCopy h3{margin:0 0 4px;font-size:13px}.riskCopy p{margin:0;color:var(--muted);font-size:10px}.riskList{display:grid;gap:7px;margin-top:13px}
.riskItem{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;padding:8px;border:1px solid var(--soft);border-radius:8px;background:rgba(8,13,20,.17);text-align:left;cursor:pointer}
.riskItem:hover{border-color:#39516e}.riskDot{width:8px;height:8px;border-radius:50%;background:var(--yellow)}.riskDot.red{background:var(--red)}.riskDot.purple{background:var(--purple)}.riskItem strong{display:block;font-size:10px}
.riskItem span span{display:block;color:var(--muted);font-size:9px}.riskCount{font-weight:850}.aiCard{padding:14px;background:linear-gradient(155deg,rgba(173,140,255,.06),transparent 48%),rgba(17,25,37,.87)}
.aiHead{display:flex;align-items:center;gap:8px;margin-bottom:11px}.aiOrb{width:33px;height:33px;border:1px solid rgba(173,140,255,.23);border-radius:10px;background:linear-gradient(145deg,rgba(173,140,255,.2),rgba(97,169,255,.14));color:#c9b6ff;display:grid;place-items:center}
.aiOrb svg{width:17px;height:17px}.aiHead h3{margin:0;font-size:13px}.aiHead p{margin:2px 0 0;color:var(--muted);font-size:9px}.finding{padding:9px;margin-bottom:8px;border:1px solid rgba(173,140,255,.18);border-radius:8px;background:rgba(173,140,255,.055);font-size:10px;color:#cfd8e5}
.finding strong{color:#dfd4ff}.evidence{margin:8px 0 11px;color:var(--muted);font-size:9px}.aiActions{display:flex;gap:6px;flex-wrap:wrap}.integrations{display:grid;gap:7px;padding:11px}.integration{display:grid;grid-template-columns:29px 1fr auto;gap:8px;align-items:center;
padding:9px;border:1px solid var(--soft);border-radius:8px;background:rgba(8,13,20,.16);text-align:left;cursor:pointer}.integration:hover{border-color:#39516e}.integrationLogo{width:29px;height:29px;border:1px solid var(--line);border-radius:8px;background:var(--panel3);display:grid;place-items:center;font-size:9px;font-weight:850}
.integration strong{display:block;font-size:10px}.integration small{display:block;color:var(--muted);font-size:9px}.sync{text-align:right;color:var(--muted2);font-size:8px}.sync b{display:block;font-size:9px}.timeline{padding:3px 13px 13px}.timeItem{display:grid;grid-template-columns:58px 15px 1fr auto;gap:8px;align-items:start;padding:11px 0;border-bottom:1px solid var(--soft)}
.timeItem:last-child{border-bottom:0}.time{padding-top:2px;font-size:10px;font-weight:800}.track{position:relative;display:flex;justify-content:center;min-height:36px}.track:after{content:"";position:absolute;top:13px;bottom:-20px;width:1px;background:var(--line)}
.timeItem:last-child .track:after{display:none}.node{position:relative;z-index:1;width:9px;height:9px;margin-top:4px;border-radius:50%;background:var(--blue);box-shadow:0 0 0 4px var(--blueSoft)}.node.red{background:var(--red);box-shadow:0 0 0 4px var(--redSoft)}
.node.yellow{background:var(--yellow);box-shadow:0 0 0 4px var(--yellowSoft)}.timeCopy strong{display:block;font-size:11px}.timeCopy span{display:block;color:var(--muted);font-size:9px}
.capacity{padding:11px 13px 13px}.capacityRow{display:grid;grid-template-columns:128px 1fr 45px;gap:9px;align-items:center;margin:10px 0}.capacityLabel strong{display:block;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.capacityLabel span{display:block;color:var(--muted);font-size:9px}.progress{height:7px;border-radius:99px;background:#1f2b3b;overflow:hidden}.progress span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--blue2),var(--blue))}
.progress.warn span{background:linear-gradient(90deg,#bb7e2f,var(--yellow))}.progress.danger span{background:linear-gradient(90deg,#c84f58,var(--red))}.capacityValue{text-align:right;font-size:10px}
.backdrop{position:fixed;inset:0;z-index:100;background:rgba(2,5,9,.68);backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:.18s ease}.backdrop.open{opacity:1;pointer-events:auto}
.drawer{position:fixed;inset:0 0 0 auto;z-index:110;width:min(620px,100vw);background:#0e151f;border-left:1px solid var(--line);box-shadow:-18px 0 48px rgba(0,0,0,.35);transform:translateX(102%);transition:.22s ease;display:flex;flex-direction:column}
.drawer.open{transform:none}.drawerHead{min-height:65px;padding:13px 15px;border-bottom:1px solid var(--soft);display:flex;align-items:center;gap:10px}.drawerTitle{min-width:0;flex:1}.drawerTitle h2{margin:0;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.drawerTitle p{margin:3px 0 0;color:var(--muted);font-size:9px}.close{width:32px;height:32px;border:1px solid var(--line);border-radius:8px;background:var(--panel2);color:var(--muted);display:grid;place-items:center;cursor:pointer}
.drawerBody{flex:1;overflow:auto;padding:15px}.drawerFoot{min-height:63px;padding:11px 15px;border-top:1px solid var(--soft);display:flex;justify-content:flex-end;align-items:center;gap:7px;background:rgba(9,13,20,.5)}
.modal{position:fixed;z-index:120;left:50%;top:50%;width:min(690px,calc(100vw - 26px));max-height:min(780px,calc(100vh - 26px));border:1px solid var(--line);border-radius:14px;background:#101822;box-shadow:var(--shadow);
transform:translate(-50%,-46%) scale(.98);opacity:0;pointer-events:none;transition:.18s ease;display:flex;flex-direction:column;overflow:hidden}.modal.open{opacity:1;pointer-events:auto;transform:translate(-50%,-50%) scale(1)}
.modalHead{padding:13px 15px;border-bottom:1px solid var(--soft);display:flex;align-items:center;gap:10px}.modalTitle{flex:1}.modalTitle h2{margin:0;font-size:15px}.modalTitle p{margin:3px 0 0;color:var(--muted);font-size:9px}
.modalBody{padding:15px;overflow:auto}.modalFoot{padding:11px 15px;border-top:1px solid var(--soft);display:flex;justify-content:flex-end;gap:7px}
.sectionLabel{margin:15px 0 7px;color:var(--muted2);font-size:9px;font-weight:850;letter-spacing:.09em;text-transform:uppercase}.sectionLabel:first-child{margin-top:0}.infoGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.info{min-width:0;padding:9px;border:1px solid var(--soft);border-radius:8px;background:rgba(8,13,20,.2)}.info label{display:block;margin-bottom:4px;color:var(--muted2);font-size:8px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
.info strong{display:block;color:#dfe7f1;font-size:10px;overflow-wrap:anywhere}.info span{display:block;color:var(--muted);font-size:9px;overflow-wrap:anywhere}.sourceLink{color:#9dccff!important;text-decoration:underline;text-decoration-color:rgba(157,204,255,.3);text-underline-offset:3px;cursor:pointer}
.notice{padding:9px 10px;border:1px solid rgba(234,184,95,.23);border-radius:8px;background:var(--yellowSoft);color:#e8d2a1;display:flex;gap:8px;align-items:flex-start;font-size:10px}.notice svg{width:15px;height:15px;flex:0 0 auto}
.notice.blue{border-color:rgba(97,169,255,.23);background:var(--blueSoft);color:#bad9fb}.notice.red{border-color:rgba(240,113,120,.23);background:var(--redSoft);color:#efb2b5}.notice.purple{border-color:rgba(173,140,255,.23);background:var(--purpleSoft);color:#d4c7f8}
.audit{border:1px solid var(--soft);border-radius:8px;overflow:hidden}.auditRow{display:grid;grid-template-columns:78px 1fr;gap:8px;padding:8px 9px;border-bottom:1px solid var(--soft)}.auditRow:last-child{border-bottom:0}.auditRow time{color:var(--muted2);font-size:9px}
.auditRow strong{display:block;font-size:10px}.auditRow span{display:block;color:var(--muted);font-size:9px}.formGroup{margin-bottom:12px}.formGroup label{display:block;margin-bottom:5px;color:#b9c6d5;font-size:10px;font-weight:700}.control{width:100%;min-height:37px;padding:8px 9px;border:1px solid var(--line);border-radius:8px;background:#0c121b;color:var(--text)}
textarea.control{min-height:82px;resize:vertical}.help{margin-top:4px;color:var(--muted2);font-size:9px}.options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.option{position:relative}.option input{position:absolute;opacity:0;pointer-events:none}
.option label{height:100%;padding:9px;border:1px solid var(--line);border-radius:8px;background:rgba(8,13,20,.2);display:block;cursor:pointer}.option input:checked+label{border-color:rgba(97,169,255,.65);background:var(--blueSoft)}
.option strong{display:block;font-size:10px}.option span{display:block;color:var(--muted);font-size:9px}.checks{display:grid;gap:6px}.checkRow{padding:8px;border:1px solid var(--soft);border-radius:8px;background:rgba(8,13,20,.16);display:flex;align-items:flex-start;gap:7px}
.checkRow label{flex:1;cursor:pointer}.checkRow strong{display:block;font-size:10px}.checkRow span{display:block;color:var(--muted);font-size:9px}.switchRow{padding:9px 0;border-bottom:1px solid var(--soft);display:flex;justify-content:space-between;align-items:center;gap:10px}.switchRow:last-child{border-bottom:0}
.switchCopy strong{display:block;font-size:10px}.switchCopy span{display:block;color:var(--muted);font-size:9px}.switch{position:relative;width:38px;height:22px;flex:0 0 auto}.switch input{opacity:0}.slider{position:absolute;inset:0;border-radius:99px;background:#263449;cursor:pointer}
.slider:before{content:"";position:absolute;width:16px;height:16px;left:3px;top:3px;border-radius:50%;background:#a7b3c2;transition:.16s ease}.switch input:checked+.slider{background:var(--blue2)}.switch input:checked+.slider:before{transform:translateX(16px);background:white}
.steps{display:flex;gap:5px;margin-bottom:15px}.step{flex:1;height:4px;border-radius:99px;background:#243244}.step.active{background:var(--blue)}.step.done{background:var(--green)}.wizardPage{display:none}.wizardPage.active{display:block}.result{display:none}.result.visible{display:block}
.timerDisplay{text-align:center;margin:7px 0 13px;font-size:41px;font-weight:750;letter-spacing:-.04em;font-variant-numeric:tabular-nums}.timerContext{padding:10px;border:1px solid var(--soft);border-radius:9px;background:rgba(8,13,20,.18)}.timerContext strong{display:block}.timerContext span{color:var(--muted);font-size:10px}
.aiItem{padding:10px;margin-bottom:8px;border:1px solid var(--soft);border-radius:8px;background:rgba(8,13,20,.15)}.aiItem .rank{color:var(--purple);font-size:9px;font-weight:850;letter-spacing:.06em;text-transform:uppercase}.aiItem h4{margin:4px 0;font-size:11px}.aiItem p{margin:0;color:var(--muted);font-size:10px}
.tags{display:flex;gap:4px;flex-wrap:wrap;margin-top:7px}.tag{padding:3px 6px;border:1px solid var(--line);border-radius:999px;color:#9eafc3;font-size:8px}.syncProgress{height:8px;margin:12px 0;border-radius:99px;background:#202d3d;overflow:hidden}.syncProgress span{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--blue2),var(--blue));transition:width .65s ease}
.dense .metric{min-height:94px;padding:10px}.dense td{padding-top:7px;padding-bottom:7px}.dense .timeItem{padding:8px 0}.bottomNav{display:none}
@media(max-width:1280px){.topLabel{display:none}.metrics{grid-template-columns:repeat(3,minmax(0,1fr))}.grid{grid-template-columns:minmax(0,1.45fr) minmax(280px,.65fr)}.pageActions{max-width:540px}}
@media(max-width:1040px){:root{--sidebar:76px}.brandName,.env,.navLabel,.navItem span:not(.count),.sideFoot span:last-child{display:none}.brand,.navItem{justify-content:center}.navItem .count{position:absolute;transform:translate(12px,-11px);min-width:16px;height:16px;padding:0 3px;border:2px solid var(--bg);font-size:8px}
.sideFoot{justify-content:center}.userMeta{display:none}.grid{grid-template-columns:1fr}.right{grid-template-columns:repeat(2,minmax(0,1fr))}.right .panel:last-child{grid-column:1/-1}.pageHead{flex-direction:column}.pageActions{max-width:none;justify-content:flex-start}}
@media(max-width:720px){:root{--sidebar:0px;--top:58px}body{padding-bottom:72px}.sidebar{width:min(286px,86vw);transform:translateX(-102%);transition:.22s ease;box-shadow:18px 0 44px rgba(0,0,0,.35)}
.sidebar.mobileOpen{transform:none}.brandName,.env,.navLabel,.navItem span:not(.count),.sideFoot span:last-child{display:initial}.brand,.navItem{justify-content:flex-start}.navItem .count{position:static;transform:none;min-width:21px;height:19px;border:0;font-size:10px}.sideFoot{justify-content:flex-start}
.topbar{left:0;padding:0 9px;gap:6px}.mobileMenu{display:inline-flex}.search{min-width:0}.search input{height:36px;padding-right:10px}.shortcut{display:none}.topActions>.btn:not(.mobileKeep),.userBtn{display:none}.topActions{margin-left:0}
.main{margin-left:0;padding:calc(var(--top) + 16px) 11px 25px}.pageHead{gap:13px}.subtitle{font-size:11px}.pageActions{width:100%;overflow:auto;flex-wrap:nowrap;scrollbar-width:none}.pageActions::-webkit-scrollbar{display:none}.filterStrip{overflow:auto;scrollbar-width:none}.filterSpacer,.updated{display:none}
.metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.metric{min-height:99px;padding:10px}.metric:last-child{grid-column:1/-1;min-height:88px}.right{grid-template-columns:1fr}.right .panel:last-child{grid-column:auto}
.queueToolbar{flex-wrap:wrap}.queueSearch{max-width:none;flex-basis:100%}.queueCount{margin-left:0}.tableWrap{overflow:visible}table,thead,tbody,tr,th,td{display:block;min-width:0}thead{display:none}tbody{padding:7px}tbody tr{display:grid;grid-template-columns:27px minmax(0,1fr) auto;gap:5px 7px;padding:8px;margin-bottom:7px;border:1px solid var(--soft);border-radius:9px;background:rgba(8,13,20,.16)}
td{padding:3px 0;border:0}.checkCell{grid-row:1/3;width:auto;text-align:left}.itemMain{grid-column:2/4;min-width:0;max-width:none}.itemCopy strong{white-space:normal}td[data-label]:before{content:attr(data-label);display:block;margin-bottom:2px;color:var(--muted2);font-size:7px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
.sourceCell{grid-column:2}.personCell{grid-column:3}.statusCell{grid-column:2}.dueCell{grid-column:3}.nextCell,.actionsCell{grid-column:2/4}.person span:last-child{display:none}.rowActions{justify-content:flex-start}.timeItem{grid-template-columns:47px 13px 1fr}.timeAction{grid-column:3}
.capacityRow{grid-template-columns:96px 1fr 36px}.infoGrid,.options{grid-template-columns:1fr}.drawer{width:100vw;top:8vh;border-radius:16px 16px 0 0}.drawerHead{position:relative;padding-top:19px}.drawerHead:before{content:"";position:absolute;top:7px;left:50%;width:42px;height:4px;transform:translateX(-50%);border-radius:99px;background:#38475a}
.bottomNav{position:fixed;z-index:45;left:8px;right:8px;bottom:max(8px,env(safe-area-inset-bottom));height:58px;padding:4px;border:1px solid var(--line);border-radius:14px;background:rgba(14,21,31,.94);backdrop-filter:blur(16px);box-shadow:0 12px 36px rgba(0,0,0,.36);display:grid;grid-template-columns:repeat(5,1fr)}
.bottomItem{border:0;border-radius:10px;background:transparent;color:var(--muted);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:8px;cursor:pointer}.bottomItem svg{width:17px;height:17px}.bottomItem.active{color:#f0d08a;background:var(--goldSoft)}}
@media(max-width:410px){.metricValue strong{font-size:22px}.metricTop{font-size:9px}.metricFoot{font-size:8px}.panelHead{padding:10px}.risk,.aiCard{padding:11px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
</style>
</head>
<body>
<div class="app" id="app">
<aside class="sidebar" id="sidebar" aria-label="Navegação principal">
  <div class="brand"><div class="brandMark">L</div><div class="brandName">Legal<span>OS</span></div><div class="env">Demo</div></div>
  <nav class="nav">
    <div class="navLabel">Operação</div>
    <a class="navItem active" href="#" aria-current="page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 13h6V4H4v9Zm0 7h6v-4H4v4Zm10 0h6v-9h-6v9Zm0-16v4h6V4h-6Z"/></svg><span>Central de Comando</span><span class="count">12</span></a>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/></svg><span>Processos</span></a>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 3h8v4H8zM5 7h14v14H5zM8 11h8M8 15h6"/></svg><span>Tarefas e prazos</span><span class="count" style="background:var(--yellowSoft);color:var(--yellow)">7</span></a>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18v12H3zm0 1 9 6 9-6"/></svg><span>Comunicações</span></a>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 5h16v15H4zM8 3v4M16 3v4M4 9h16"/></svg><span>Agenda</span></a>
    <div class="navLabel">Negócio</div>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 19V9l8-5 8 5v10M8 19v-6h8v6"/></svg><span>Clientes e CRM</span></a>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 3h11l3 3v15H5zM16 3v4h4M8 11h8M8 15h8"/></svg><span>Contratos</span></a>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg><span>Financeiro</span></a>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20h16M6 17V9M12 17V4M18 17v-6"/></svg><span>Relatórios</span></a>
    <div class="navLabel">Plataforma</div>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 4h8l1 3 3 1v8l-3 1-1 3H8l-1-3-3-1V8l3-1 1-3Z"/><circle cx="12" cy="12" r="3"/></svg><span>Automações</span><span class="count">12</span></a>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 12h8M6 8l-3 4 3 4M18 8l3 4-3 4"/></svg><span>Integrações</span></a>
    <a class="navItem" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg><span>Administração</span></a>
  </nav>
  <div class="sideFoot"><span class="pulse"></span><span>Ambiente demonstrativo operacional</span></div>
</aside>

<header class="topbar">
  <button class="btn icon mobileMenu" id="mobileMenu" aria-label="Abrir menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <div class="search">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
    <input id="globalSearch" type="search" placeholder="Buscar processos, clientes, tarefas ou automações" aria-label="Busca global" autocomplete="off">
    <span class="shortcut">/</span>
    <div class="searchPop" id="searchPop">
      <button class="searchResult" data-item="pub"><span class="searchType">Automação</span><span><strong>Classificar publicação de 19/06/2026</strong><small>Atlas Equipamentos Ltda. · prioridade crítica</small></span></button>
      <button class="searchResult" data-item="contract"><span class="searchType">Contrato</span><span><strong>Contrato Demo — assinatura pendente</strong><small>Grupo Horizonte S.A. · dry-run pronto</small></span></button>
      <button class="searchResult" data-item="billing"><span class="searchType">Financeiro</span><span><strong>Consolidar timesheets da pré-fatura</strong><small>Aguardando aprovação humana</small></span></button>
    </div>
  </div>
  <div class="topActions">
    <button class="btn primary mobileKeep" data-modal="new"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 5v14M5 12h14"/></svg><span class="topLabel">Novo</span></button>
    <button class="btn mobileKeep" id="topTimer" data-drawer="timer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="13" r="8"/><path d="M9 2h6M12 9v5l3 2"/></svg><span class="topLabel" id="topTimerText">00:00</span></button>
    <button class="btn icon" data-drawer="notifications" aria-label="Notificações"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg><span class="counter" id="notificationCounter">3</span></button>
    <button class="btn icon" data-drawer="integrations" aria-label="Integrações"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 12h8M6 8l-3 4 3 4M18 8l3 4-3 4"/></svg><span class="counter" style="background:var(--yellow);color:#231804">2</span></button>
    <button class="btn icon gold" data-drawer="ai" aria-label="IA contextual"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 9.8 8.8 4 11l5.8 2.2L12 19l2.2-5.8L20 11l-5.8-2.2L12 3Z"/></svg></button>
    <button class="userBtn" data-drawer="profile"><span class="avatar">JD</span><span class="userMeta"><strong>Josimar Demo</strong><span>Sócio administrador</span></span></button>
  </div>
</header>

<main class="main">
<div class="content">
  <nav class="breadcrumb"><span>LegalOS</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg><strong>Central de Comando</strong><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg><span>Automações pendentes</span></nav>

  <section class="pageHead">
    <div>
      <div class="titleLine"><h1>Painel de automações pendentes</h1><span class="badge blue">Operação ao vivo</span></div>
      <p class="subtitle">Priorize, valide e libere automações jurídicas com contexto, vínculo, permissão e trilha de auditoria preservados.</p>
      <div class="statusLine"><span class="badge red">3 críticas</span><span class="badge yellow">4 aguardando aprovação</span><span class="badge purple">2 integrações com atenção</span><span class="badge neutral">Hoje, 19/06/2026</span></div>
    </div>
    <div class="pageActions">
      <button class="btn" data-drawer="customize"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6"/></svg>Personalizar</button>
      <button class="btn" data-drawer="filter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16l-6 7v5l-4 2v-7L4 5Z"/></svg>Filtrar período</button>
      <button class="btn" data-modal="sync"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 7v5h-5M4 17v-5h5M18 12a6 6 0 0 0-10-4L4 12M6 12a6 6 0 0 0 10 4l4-4"/></svg>Atualizar</button>
      <button class="btn" data-modal="export"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>Exportar</button>
      <button class="btn gold" data-drawer="ai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 9.8 8.8 4 11l5.8 2.2L12 19l2.2-5.8L20 11l-5.8-2.2L12 3Z"/></svg>Analisar com IA</button>
    </div>
  </section>

  <section class="filterStrip"><button class="chip active">Hoje ×</button><button class="chip active">Todas as áreas ×</button><button class="chip active">Risco médio ou alto ×</button><button class="chip" data-drawer="filter">+ Adicionar filtro</button><span class="filterSpacer"></span><span class="updated" id="updatedAt">Dados consolidados às 10:42 · 7 fontes</span></section>

  <section class="metrics">
    <button class="metric" data-metric="pending"><div class="metricTop"><span>Automações pendentes</span><span class="metricIcon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 12h8M6 8l-3 4 3 4M18 8l3 4-3 4"/></svg></span></div><div class="metricValue"><strong>12</strong><span>na fila</span></div><div class="metricFoot"><span>5 exigem ação humana</span><span class="trendBad">+2 desde 09:00</span></div></button>
    <button class="metric redGlow" data-metric="critical"><div class="metricTop"><span>Risco crítico</span><span class="metricIcon" style="background:var(--redSoft);color:var(--red)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 10 18H2L12 3ZM12 9v5M12 17h.01"/></svg></span></div><div class="metricValue"><strong>3</strong><span>itens</span></div><div class="metricFoot"><span>1 prazo em 48 min</span><span class="trendBad">Atenção imediata</span></div></button>
    <button class="metric yellowGlow" data-metric="approval"><div class="metricTop"><span>Aguardando aprovação</span><span class="metricIcon" style="background:var(--yellowSoft);color:var(--yellow)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg></span></div><div class="metricValue"><strong>4</strong><span>decisões</span></div><div class="metricFoot"><span>2 financeiras</span><span class="trendGood">SLA médio 31 min</span></div></button>
    <button class="metric purpleGlow" data-metric="integration"><div class="metricTop"><span>Integrações com atenção</span><span class="metricIcon" style="background:var(--purpleSoft);color:var(--purple)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 7h10v10H7zM3 12h4M17 12h4M12 3v4M12 17v4"/></svg></span></div><div class="metricValue"><strong>2</strong><span>conectores</span></div><div class="metricFoot"><span>1 reautenticação</span><span class="trendBad">1 fila represada</span></div></button>
    <button class="metric" data-metric="performance"><div class="metricTop"><span>Concluídas no período</span><span class="metricIcon" style="background:var(--greenSoft);color:var(--green)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12l5 5L20 6"/></svg></span></div><div class="metricValue"><strong>92%</strong><span>taxa</span></div><div class="metricFoot"><span>46 de 50 execuções</span><span class="trendGood">+6 p.p. vs. ontem</span></div></button>
  </section>

  <section class="grid">
    <div class="left">
      <article class="panel" id="queuePanel">
        <header class="panelHead"><div class="panelTitle"><h2>Fila de automações pendentes</h2><p>Ordenada por risco, prazo, dependência e impacto operacional</p></div>
          <div class="panelActions"><button class="btn sm" data-modal="bulk">Ação em lote</button><div class="relative"><button class="btn sm icon" id="stateMenuBtn" aria-label="Simular estados"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></button>
            <div class="stateMenu" id="stateMenu"><button data-state="data">Com dados</button><button data-state="loading">Carregando / skeleton</button><button data-state="empty">Filtro sem resultado</button><button data-state="error">Erro recuperável</button><button data-state="permission">Sem permissão</button></div></div></div>
        </header>
        <div class="tabs" role="tablist"><button class="tab active" data-tab="all">Todas <small>12</small></button><button class="tab" data-tab="critical">Críticas <small>3</small></button><button class="tab" data-tab="approval">Aprovação <small>4</small></button><button class="tab" data-tab="integration">Integração <small>2</small></button><button class="tab" data-tab="dryrun">Dry-run <small>2</small></button></div>
        <div id="queueData">
          <div class="queueToolbar"><div class="queueSearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="queueSearch" type="search" placeholder="Buscar na fila" aria-label="Buscar na fila"></div><button class="btn sm" data-drawer="filter">Prioridade: todas</button><span class="queueCount" id="queueCount">6 itens exibidos de 12</span></div>
          <div class="bulkBar" id="bulkBar"><strong id="bulkCount">0 itens selecionados</strong><div class="bulkActions"><button class="btn sm" data-modal="delegate">Delegar</button><button class="btn sm" data-modal="bulk">Reprocessar</button></div></div>
          <div class="tableWrap"><table aria-label="Automações pendentes"><thead><tr><th class="checkCell"><input type="checkbox" id="selectAll" aria-label="Selecionar todos"></th><th>Automação / vínculo</th><th>Origem</th><th>Responsável</th><th>Status</th><th>Prazo</th><th>Próxima ação</th><th></th></tr></thead><tbody id="queueRows"></tbody></table></div>
        </div>
        <div class="queueState" id="loadingState"><div class="skeletonList"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div></div>
        <div class="queueState" id="emptyState"><div class="stateCard"><div class="stateIcon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6"/></svg></div><h3>Nenhuma automação neste recorte</h3><p>O filtro atual não encontrou itens. O histórico permanece íntegro e nenhum dado foi alterado.</p><div class="stateActions"><button class="btn" data-state="data">Limpar filtros</button><button class="btn" data-drawer="filter">Editar filtros</button></div></div></div>
        <div class="queueState" id="errorState"><div class="stateCard"><div class="stateIcon" style="background:var(--redSoft);color:var(--red);border-color:rgba(240,113,120,.2)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 10 18H2L12 3ZM12 9v5M12 17h.01"/></svg></div><h3>Consolidação parcial da fila</h3><p>As fontes internas responderam, mas Tribunal Demo não concluiu a sincronização. Os demais itens continuam operáveis.</p><div class="stateActions"><button class="btn primary" id="retryQueue">Tentar novamente</button><button class="btn" data-drawer="integrations">Ver diagnóstico</button></div></div></div>
        <div class="queueState" id="permissionState"><div class="stateCard"><div class="stateIcon" style="background:var(--yellowSoft);color:var(--yellow);border-color:rgba(234,184,95,.2)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div><h3>Visualização restrita para este filtro</h3><p>Itens financeiros sensíveis exigem perfil de Sócio ou Controladoria. A solicitação ficará registrada.</p><div class="stateActions"><button class="btn primary" data-modal="access">Solicitar acesso</button><button class="btn" data-state="data">Voltar à fila permitida</button></div></div></div>
        <footer class="panelFoot"><span>Última atualização: 19/06/2026 às 10:42 · 7 fontes · latência média 18s</span><button class="btn sm ghost" data-modal="sync">Ver fontes</button></footer>
      </article>

      <article class="panel"><header class="panelHead"><div class="panelTitle"><h2>Linha do tempo operacional</h2><p>Próximas decisões, execuções e dependências do dia</p></div><button class="btn sm" data-drawer="agenda">Abrir agenda</button></header>
        <div class="timeline">
          <div class="timeItem"><div class="time">11:30</div><div class="track"><span class="node red"></span></div><div class="timeCopy"><strong>Validação da publicação crítica</strong><span>Atlas Equipamentos Ltda. · Maria Demo · SLA em 48 min</span></div><div class="timeAction"><button class="rowBtn" data-item="pub">Abrir</button></div></div>
          <div class="timeItem"><div class="time">12:00</div><div class="track"><span class="node red"></span></div><div class="timeCopy"><strong>Limite para sincronização do prazo</strong><span>Processo demonstrativo · integração Tribunal Demo pendente</span></div><div class="timeAction"><button class="rowBtn" data-drawer="integrations">Diagnóstico</button></div></div>
          <div class="timeItem"><div class="time">14:00</div><div class="track"><span class="node yellow"></span></div><div class="timeCopy"><strong>Aprovação da pré-fatura</strong><span>Dois ajustes de horas aguardam a controladoria</span></div><div class="timeAction"><button class="rowBtn" data-item="billing">Revisar</button></div></div>
          <div class="timeItem"><div class="time">15:30</div><div class="track"><span class="node"></span></div><div class="timeCopy"><strong>Janela de lembrete contratual</strong><span>Dry-run concluído · confirmação humana antes do envio externo</span></div><div class="timeAction"><button class="rowBtn" data-item="contract">Validar</button></div></div>
        </div>
      </article>

      <article class="panel"><header class="panelHead"><div class="panelTitle"><h2>Gargalos e capacidade</h2><p>Carga estimada por responsável nas próximas 4 horas</p></div><button class="btn sm" data-modal="delegate">Rebalancear</button></header>
        <div class="capacity">
          <div class="capacityRow"><div class="capacityLabel"><strong>Maria Demo Oliveira</strong><span>4 automações · 1 crítica</span></div><div class="progress danger"><span style="width:92%"></span></div><div class="capacityValue">92%</div></div>
          <div class="capacityRow"><div class="capacityLabel"><strong>João Exemplo Santos</strong><span>3 automações · 1 integração</span></div><div class="progress warn"><span style="width:78%"></span></div><div class="capacityValue">78%</div></div>
          <div class="capacityRow"><div class="capacityLabel"><strong>Controladoria</strong><span>2 aprovações financeiras</span></div><div class="progress"><span style="width:64%"></span></div><div class="capacityValue">64%</div></div>
          <div class="capacityRow"><div class="capacityLabel"><strong>Secretaria</strong><span>2 envios externos</span></div><div class="progress"><span style="width:41%"></span></div><div class="capacityValue">41%</div></div>
        </div>
      </article>
    </div>

    <aside class="right">
      <article class="panel"><header class="panelHead"><div class="panelTitle"><h2>Risco operacional</h2><p>Composição da fila ativa</p></div><button class="btn sm ghost" data-drawer="risk">Drill-down</button></header>
        <div class="risk"><div class="riskHead"><div class="riskRing"><strong>72</strong></div><div class="riskCopy"><h3>Índice elevado</h3><p>Prazo, integração e aprovação concentram o risco desta janela.</p></div></div>
          <div class="riskList"><button class="riskItem" data-item="pub"><span class="riskDot red"></span><span><strong>Prazo e publicação</strong><span>Vencimento próximo</span></span><span class="riskCount">3</span></button>
          <button class="riskItem" data-drawer="integrations"><span class="riskDot purple"></span><span><strong>Integração</strong><span>Conector ou fila externa</span></span><span class="riskCount">2</span></button>
          <button class="riskItem" data-tab="approval"><span class="riskDot"></span><span><strong>Aprovação humana</strong><span>Decisão aguardada</span></span><span class="riskCount">4</span></button></div>
        </div>
      </article>

      <article class="panel aiCard"><div class="aiHead"><span class="aiOrb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 9.8 8.8 4 11l5.8 2.2L12 19l2.2-5.8L20 11l-5.8-2.2L12 3Z"/></svg></span><span><h3>IA contextual</h3><p>Assistiva · nunca executa sem confirmação</p></span></div>
        <div class="finding"><strong>Prioridade sugerida:</strong> validar primeiro a publicação crítica. Ela combina prazo próximo, confiança de 81% e aprovação obrigatória.</div>
        <div class="finding"><strong>Gargalo previsto:</strong> Maria Demo pode ultrapassar 100% de capacidade às 12:15.</div>
        <div class="evidence">Fontes: fila, agenda, matriz de SLA e permissões. Análise registrada às 10:42.</div>
        <div class="aiActions"><button class="btn sm gold" data-drawer="ai">Ver análise completa</button><button class="btn sm" data-modal="delegate">Simular delegação</button></div>
      </article>

      <article class="panel"><header class="panelHead"><div class="panelTitle"><h2>Estados de integração</h2><p>Conectores que alimentam este painel</p></div><button class="btn sm ghost" data-drawer="integrations">Todos</button></header>
        <div class="integrations">
          <button class="integration" data-drawer="integrations"><span class="integrationLogo">TD</span><span><strong>Tribunal Demo</strong><small>Reautenticação necessária · 1 item represado</small></span><span class="sync"><b style="color:var(--red)">Atenção</b>10:31</span></button>
          <button class="integration" data-drawer="integrations"><span class="integrationLogo">DD</span><span><strong>Diário Demo</strong><small>Coleta concluída · 4 publicações</small></span><span class="sync"><b style="color:var(--green)">Operacional</b>10:39</span></button>
          <button class="integration" data-drawer="integrations"><span class="integrationLogo">AD</span><span><strong>Assinatura Demo</strong><small>Latência acima do padrão · sem perda</small></span><span class="sync"><b style="color:var(--yellow)">Lento</b>10:37</span></button>
          <button class="integration" data-drawer="integrations"><span class="integrationLogo">ID</span><span><strong>Identidade Demo</strong><small>Permissões sincronizadas</small></span><span class="sync"><b style="color:var(--green)">Operacional</b>10:40</span></button>
        </div>
      </article>
    </aside>
  </section>
</div>
</main>

<nav class="bottomNav" aria-label="Navegação móvel">
  <button class="bottomItem active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 13h6V4H4v9Zm0 7h6v-4H4v4Zm10 0h6v-9h-6v9Zm0-16v4h6V4h-6Z"/></svg><span>Central</span></button>
  <button class="bottomItem" data-drawer="agenda"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v15H4zM8 3v4M16 3v4M4 9h16"/></svg><span>Agenda</span></button>
  <button class="bottomItem" data-modal="new"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg><span>Novo</span></button>
  <button class="bottomItem" data-drawer="timer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="13" r="8"/><path d="M9 2h6M12 9v5"/></svg><span>Timer</span></button>
  <button class="bottomItem" data-drawer="ai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 9.8 8.8 4 11l5.8 2.2L12 19l2.2-5.8L20 11l-5.8-2.2L12 3Z"/></svg><span>IA</span></button>
</nav>
</div>

<div class="backdrop" id="drawerBackdrop"></div>
<aside class="drawer" id="drawer" aria-hidden="true">
  <header class="drawerHead"><div class="drawerTitle"><h2 id="drawerTitle">Painel contextual</h2><p id="drawerSubtitle">Fonte, vínculo, status e auditoria</p></div><button class="close" data-close aria-label="Fechar">×</button></header>
  <div class="drawerBody" id="drawerBody"></div>
  <footer class="drawerFoot" id="drawerFoot"></footer>
</aside>

<div class="backdrop" id="modalBackdrop"></div>
<section class="modal" id="modal" role="dialog" aria-modal="true" aria-hidden="true">
  <header class="modalHead"><div class="modalTitle"><h2 id="modalTitle">Confirmação</h2><p id="modalSubtitle">Operação demonstrativa e auditável</p></div><button class="close" data-close aria-label="Fechar">×</button></header>
  <div class="modalBody" id="modalBody"></div>
  <footer class="modalFoot" id="modalFoot"></footer>
</section>

<script>
(()=>{
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const iconInfo='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>';
const iconWarn='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 10 18H2L12 3ZM12 9v5M12 17h.01"/></svg>';
const iconOk='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12l5 5L20 6"/></svg>';
const rows=[
{id:'pub',cat:'critical approval',prio:'critical',title:'Classificar publicação e sugerir responsável',link:'Publicação fictícia de 19/06/2026 · Atlas Equipamentos Ltda.',origin:'Publicações',connector:'Conector Diário Demo',owner:'Maria Demo',initials:'MO',status:'Aguardando aprovação',statusClass:'red',due:'11:30',dueText:'em 48 min',urgent:true,next:'Validar prazo sugerido e área',action:'approve'},
{id:'deadline',cat:'critical integration',prio:'critical',title:'Sincronizar prazo do processo demonstrativo',link:'0001234-56.2026.8.99.0001 (DEMO) · Grupo Horizonte S.A.',origin:'Processos',connector:'Integração Tribunal Demo',owner:'João Exemplo',initials:'JS',status:'Integração pendente',statusClass:'purple',due:'12:00',dueText:'em 1h18',urgent:true,next:'Reautenticar conector e revisar conflito',action:'integration'},
{id:'billing',cat:'approval',prio:'high',title:'Consolidar timesheets para pré-fatura',link:'Competência junho/2026 · Atlas Equipamentos Ltda.',origin:'Financeiro',connector:'Timesheets + contratos',owner:'Controladoria',initials:'CT',status:'Aguardando aprovação',statusClass:'yellow',due:'14:00',dueText:'hoje',urgent:false,next:'Aprovar 2 ajustes de horas',action:'approve'},
{id:'contract',cat:'dryrun',prio:'high',title:'Enviar lembrete de assinatura do Contrato Demo',link:'Grupo Horizonte S.A. · contato.assinatura@horizonte.test',origin:'Contratos',connector:'Assinatura Demo',owner:'Secretaria',initials:'SC',status:'Dry-run pronto',statusClass:'blue',due:'15:30',dueText:'hoje',urgent:false,next:'Revisar destinatário e liberar envio',action:'review'},
{id:'proposal',cat:'approval',prio:'normal',title:'Atualizar etapa da proposta comercial',link:'Proposta Demo 2026-041 · Grupo Horizonte S.A.',origin:'CRM',connector:'Pipeline empresarial',owner:'Coordenação',initials:'CO',status:'Aguardando aprovação',statusClass:'yellow',due:'17:00',dueText:'hoje',urgent:false,next:'Confirmar mudança para “Negociação”',action:'approve'},
{id:'document',cat:'dryrun integration',prio:'normal',title:'Indexar Documento Demo no dossiê societário',link:'Atlas Equipamentos Ltda. · alteração contratual demonstrativa',origin:'Documentos',connector:'Armazenamento Demo',owner:'Maria Demo',initials:'MA',status:'Dry-run',statusClass:'blue',due:'Amanhã',dueText:'09:00',urgent:false,next:'Validar classificação documental',action:'access'}
];
const details={
pub:{title:'Classificar publicação e sugerir responsável',sub:'AUTO-2026-0619-017 · prioridade crítica',status:'Aguardando aprovação',statusClass:'red',risk:'Crítico · prazo em 48 min',source:'Publicação fictícia de 19/06/2026 · Conector Diário Demo',link:'Atlas Equipamentos Ltda. · PUB-DEMO-1906-04',owner:'Maria Demo Oliveira',permission:'Pode revisar e aprovar',next:'Validar prazo sugerido, área e responsável antes de criar a tarefa.',notice:'A automação sugere prazo e classificação, mas exige confirmação humana antes de criar qualquer obrigação.',ai:'Classificação sugerida: Contencioso Empresarial (81%). Há divergência com dois eventos históricos.',audit:[['10:40:12','Aprovação solicitada','Sistema · aguardando Maria Demo'],['10:40:10','Dry-run concluído','Prazo sugerido para 19/06/2026 às 17:00'],['10:39:44','Publicação coletada','Diário Demo · hash DEMO-94FA']],action:'approve'},
deadline:{title:'Sincronizar prazo do processo demonstrativo',sub:'AUTO-2026-0619-018 · dependência externa',status:'Integração pendente',statusClass:'purple',risk:'Crítico · conflito de fonte',source:'Tribunal Demo · último sucesso às 09:56',link:'0001234-56.2026.8.99.0001 (DEMO) · Grupo Horizonte S.A.',owner:'João Exemplo Santos',permission:'Revisão permitida; reautenticação restrita ao administrador',next:'Reautenticar o conector e comparar o prazo externo com o prazo interno.',notice:'O item foi preservado em fila segura. Nenhuma data interna foi substituída durante a falha.',ai:'A falha é compatível com token expirado. Reprocessar antes de reautenticar tende a repetir o erro.',audit:[['10:31:18','Falha recuperável','AUTH_TOKEN_EXPIRED'],['10:31:17','Item preservado','Movido para fila segura'],['09:56:04','Última sincronização válida','2 movimentos processados']],action:'integration'},
billing:{title:'Consolidar timesheets para pré-fatura',sub:'AUTO-2026-0619-021 · aprovação financeira',status:'Aguardando aprovação',statusClass:'yellow',risk:'Médio · impacto financeiro',source:'Timesheets, Contrato Demo e tabela interna',link:'Atlas Equipamentos Ltda. · DEMO-PF-0626-08',owner:'Controladoria',permission:'Pode revisar e aprovar na alçada demonstrativa',next:'Confirmar 1,2h reclassificada e 0,5h marcada como não faturável.',notice:'A aprovação altera a composição da pré-fatura demonstrativa. Nenhum documento fiscal será emitido.',ai:'Os ajustes estão dentro do padrão do Contrato Demo, mas a natureza faturável exige decisão humana.',audit:[['10:41:03','Aprovação solicitada','Controladoria Demo'],['10:40:58','Consolidação concluída','28 lançamentos processados'],['10:38:10','Contrato conferido','Regra DEMO-HON-06']],action:'approve'},
contract:{title:'Enviar lembrete de assinatura do Contrato Demo',sub:'AUTO-2026-0619-024 · comunicação externa em dry-run',status:'Dry-run pronto',statusClass:'blue',risk:'Médio · efeito externo',source:'Contrato Demo + Assinatura Demo',link:'Grupo Horizonte S.A. · CTR-DEMO-2026-14',owner:'Secretaria',permission:'Pode revisar; envio exige confirmação humana',next:'Revisar destinatário, texto e janela de envio.',notice:'Nenhuma mensagem foi enviada. O conteúdo é somente uma prévia demonstrativa.',ai:'O destinatário .test coincide com o contato do Contrato Demo. Recomenda-se assunto neutro e registro do envio.',audit:[['10:12:44','Dry-run concluído','Prévia gerada sem envio'],['10:12:41','Destinatário validado','Domínio .test demonstrativo'],['10:12:38','Contrato consultado','CTR-DEMO-2026-14']],action:'review'},
proposal:{title:'Atualizar etapa da proposta comercial',sub:'AUTO-2026-0619-026 · CRM',status:'Aguardando aprovação',statusClass:'yellow',risk:'Baixo · mudança administrativa',source:'CRM empresarial · atividade registrada',link:'Grupo Horizonte S.A. · Proposta Demo 2026-041',owner:'Coordenação',permission:'Pode aprovar mudança de etapa',next:'Confirmar passagem de “Proposta enviada” para “Negociação”.',notice:'A alteração não envia mensagem, mas muda indicadores comerciais e previsão de receita.',ai:'A nota da reunião de 18/06 sugere negociação, porém a etapa depende de confirmação do responsável.',audit:[['10:22:18','Mudança sugerida','Regra CRM-DEMO-09'],['10:21:55','Atividade analisada','Reunião de 18/06'],['10:21:52','Proposta consultada','PROP-DEMO-2026-041']],action:'approve'},
document:{title:'Indexar Documento Demo no dossiê societário',sub:'AUTO-2026-0619-029 · acesso restrito',status:'Dry-run',statusClass:'blue',risk:'Baixo · classificação documental',source:'Armazenamento Demo · Documento Demo.pdf',link:'Atlas Equipamentos Ltda. · Dossiê societário Demo',owner:'Maria Demo Oliveira',permission:'Sem permissão para confirmar indexação societária',next:'Solicitar acesso ou delegar a usuário com permissão societária.',notice:'Seu perfil pode visualizar a prévia, mas não confirmar a inclusão no dossiê societário.',ai:'Classificação sugerida: alteração contratual (87%). A extração demonstrativa exige revisão humana.',audit:[['10:34:02','Permissão verificada','Bloqueio RBAC-DEMO-12'],['10:33:59','Dry-run concluído','Categoria sugerida com 87%'],['10:33:41','Documento lido','Documento Demo.pdf']],action:'access'}
};
let activeTab='all', selected=new Set(), timer=0, timerHandle=null, timerRunning=false, activeApproval=null;
function renderRows(){
 const q=$('#queueSearch').value.toLowerCase().trim();let visible=0;
 $('#queueRows').innerHTML=rows.map(r=>{
   const show=(activeTab==='all'||r.cat.split(' ').includes(activeTab))&&(`${r.title} ${r.link} ${r.origin} ${r.owner} ${r.status}`).toLowerCase().includes(q);
   if(show)visible++;
   return `<tr data-id="${r.id}" data-cat="${r.cat}" style="${show?'':'display:none'}">
   <td class="checkCell"><input class="rowCheck" type="checkbox" data-check="${r.id}" ${selected.has(r.id)?'checked':''} aria-label="Selecionar ${r.title}"></td>
   <td class="itemMain"><div class="itemTitle"><span class="priority ${r.prio}"></span><span class="itemCopy"><strong>${r.title}</strong><span>${r.link}</span></span></div></td>
   <td class="source sourceCell" data-label="Origem">${r.origin}<span>${r.connector}</span></td>
   <td class="personCell" data-label="Responsável"><div class="person"><span class="miniAvatar">${r.initials}</span><span>${r.owner}</span></div></td>
   <td class="statusCell" data-label="Status"><span class="badge ${r.statusClass}">${r.status}</span></td>
   <td class="dueCell" data-label="Prazo"><div class="due ${r.urgent?'urgent':''}"><strong>${r.due}</strong><span>${r.dueText}</span></div></td>
   <td class="next nextCell" data-label="Próxima ação">${r.next}</td>
   <td class="actionsCell"><div class="rowActions">${r.action==='approve'?`<button class="rowBtn approve" data-approve="${r.id}">Aprovar</button>`:''}${r.action==='integration'?`<button class="rowBtn" data-drawer="integrations">Integração</button>`:''}<button class="rowBtn" data-item="${r.id}">${r.action==='access'?'Sem permissão':r.action==='review'?'Revisar':'Abrir'}</button></div></td></tr>`;
 }).join('');
 $('#queueCount').textContent=`${visible} ${visible===1?'item exibido':'itens exibidos'} de 12`;
 updateBulk();
}
function updateBulk(){
 $('#bulkBar').classList.toggle('visible',selected.size>0);$('#bulkCount').textContent=`${selected.size} ${selected.size===1?'item selecionado':'itens selecionados'}`;
 $('#selectAll').checked=selected.size===rows.length;$('#selectAll').indeterminate=selected.size>0&&selected.size<rows.length;
}
function setState(state){
 $('#queueData').style.display='none';$$('.queueState').forEach(x=>x.classList.remove('active'));
 if(state==='data')$('#queueData').style.display='block';else $(`#${state}State`).classList.add('active');
 $('#stateMenu').classList.remove('open');
}
function closeAll(){
 $('#drawer').classList.remove('open');$('#drawer').setAttribute('aria-hidden','true');$('#drawerBackdrop').classList.remove('open');
 $('#modal').classList.remove('open');$('#modal').setAttribute('aria-hidden','true');$('#modalBackdrop').classList.remove('open');
 $('#sidebar').classList.remove('mobileOpen');$('#searchPop').classList.remove('open');$('#stateMenu').classList.remove('open');
}
function openDrawer(title,subtitle,body,foot=''){
 $('#drawerTitle').textContent=title;$('#drawerSubtitle').textContent=subtitle;$('#drawerBody').innerHTML=body;$('#drawerFoot').innerHTML=foot;
 $('#drawer').classList.add('open');$('#drawer').setAttribute('aria-hidden','false');$('#drawerBackdrop').classList.add('open');
 setTimeout(()=>$('#drawer').querySelector('button,input,select,textarea')?.focus(),60);
}
function openModal(title,subtitle,body,foot=''){
 $('#modalTitle').textContent=title;$('#modalSubtitle').textContent=subtitle;$('#modalBody').innerHTML=body;$('#modalFoot').innerHTML=foot;
 $('#modal').classList.add('open');$('#modal').setAttribute('aria-hidden','false');$('#modalBackdrop').classList.add('open');
 setTimeout(()=>$('#modal').querySelector('button,input,select,textarea')?.focus(),60);
}
function auditHTML(list){return `<div class="audit">${list.map(x=>`<div class="auditRow"><time>${x[0]}</time><div><strong>${x[1]}</strong><span>${x[2]}</span></div></div>`).join('')}</div>`}
function itemDrawer(id){
 const d=details[id];if(!d)return;
 const body=`<div class="notice ${d.action==='integration'?'red':'blue'}">${d.action==='integration'?iconWarn:iconInfo}<span>${d.notice}</span></div>
 <div class="sectionLabel">Situação</div><div class="infoGrid">
 <div class="info"><label>Status</label><strong><span class="badge ${d.statusClass}">${d.status}</span></strong><span>${d.risk}</span></div>
 <div class="info"><label>Responsável</label><strong>${d.owner}</strong><span>${d.permission}</span></div>
 <div class="info"><label>Fonte do dado</label><strong>${d.source}</strong><span class="sourceLink">Ver registro de origem</span></div>
 <div class="info"><label>Vínculo</label><strong>${d.link}</strong><span class="sourceLink">Abrir objeto vinculado</span></div></div>
 <div class="sectionLabel">Próxima ação</div><div class="info"><strong>${d.next}</strong><span>Nenhuma execução ocorrerá sem a ação indicada abaixo.</span></div>
 <div class="sectionLabel">IA assistiva</div><div class="aiItem"><span class="rank">Recomendação auditável</span><h4>${d.ai}</h4><p>Limitada aos dados demonstrativos permitidos ao usuário.</p></div>
 <div class="sectionLabel">Trilha de auditoria</div>${auditHTML(d.audit)}`;
 let foot=`<button class="btn" data-modal="delegate">Delegar</button><button class="btn" data-drawer="timer">Iniciar timer</button>`;
 if(d.action==='approve'||d.action==='review')foot+=`<button class="btn success" data-approve="${id}">${d.action==='review'?'Revisar dry-run':'Revisar e aprovar'}</button>`;
 if(d.action==='integration')foot+=`<button class="btn primary" data-drawer="integrations">Abrir diagnóstico</button>`;
 if(d.action==='access')foot+=`<button class="btn primary" data-modal="access">Solicitar acesso</button>`;
 openDrawer(d.title,d.sub,body,foot);
}
function drawerTemplate(kind){
 if(kind==='customize')return openDrawer('Personalizar painel','Preferências por usuário e dispositivo',`
 <div class="sectionLabel">Densidade</div><div class="options"><div class="option"><input type="radio" name="density" id="comfort"><label for="comfort"><strong>Confortável</strong><span>Mais respiro visual</span></label></div><div class="option"><input type="radio" name="density" id="dense" checked><label for="dense"><strong>Operacional</strong><span>Maior densidade</span></label></div></div>
 <div class="sectionLabel">Blocos visíveis</div>${['Indicadores críticos','Linha do tempo','IA contextual','Estados de integração'].map((x,i)=>`<div class="switchRow"><div class="switchCopy"><strong>${x}</strong><span>${i===2?'Sugestões auditáveis e não executivas':'Visível neste dispositivo'}</span></div><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>`).join('')}
 <div class="sectionLabel">Ordenação padrão</div><select class="control"><option>Risco, prazo e impacto</option><option>Prazo mais próximo</option><option>Responsável</option></select>
 <div class="sectionLabel">Auditoria</div><div class="notice blue">${iconInfo}<span>A preferência não altera regras de automação ou permissões.</span></div>`,
 `<button class="btn" data-close>Cancelar</button><button class="btn primary" id="saveCustomize">Salvar preferências</button>`);
 if(kind==='filter')return openDrawer('Filtros do painel','Período, risco, status, origem e responsável',`
 <div class="sectionLabel">Período</div><div class="options"><div class="option"><input type="radio" name="period" id="today" checked><label for="today"><strong>Hoje</strong><span>19/06/2026</span></label></div><div class="option"><input type="radio" name="period" id="next48"><label for="next48"><strong>Próximas 48 horas</strong><span>Inclui fim de semana</span></label></div></div>
 <div class="sectionLabel">Status</div><div class="checks">${[['f1','Crítico','Prazo, risco ou impacto alto'],['f2','Aguardando aprovação','Decisão humana obrigatória'],['f3','Integração pendente','Dependência externa'],['f4','Dry-run','Simulação pronta para revisão']].map(x=>`<div class="checkRow"><input id="${x[0]}" type="checkbox" checked><label for="${x[0]}"><strong>${x[1]}</strong><span>${x[2]}</span></label></div>`).join('')}</div>
 <div class="sectionLabel">Responsável</div><select class="control" id="ownerFilter"><option>Todos</option><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option><option>Controladoria</option><option>Secretaria</option></select>
 <div class="sectionLabel">Transparência</div><div class="notice blue">${iconInfo}<span>Filtros alteram somente a visualização; a fila original permanece íntegra.</span></div>`,
 `<button class="btn" id="clearFilter">Limpar</button><button class="btn primary" id="applyFilter">Aplicar filtros</button>`);
 if(kind==='ai')return openDrawer('IA contextual da Central','Análise assistiva baseada em fontes permitidas',`
 <div class="notice purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 9.8 8.8 4 11l5.8 2.2L12 19l2.2-5.8L20 11l-5.8-2.2L12 3Z"/></svg><span>A IA não aprova, envia, protocola ou altera dados. Toda recomendação exige validação humana.</span></div>
 <div class="sectionLabel">Resumo executivo</div><div id="aiContent">
 <div class="aiItem"><span class="rank">Prioridade 1 · confiança 81%</span><h4>Revisar a publicação fictícia antes das demais aprovações</h4><p>Prazo próximo, divergência de área e confirmação de responsável.</p><div class="tags"><span class="tag">Publicação 19/06/2026</span><span class="tag">Matriz de SLA</span><span class="tag">Histórico Atlas</span></div></div>
 <div class="aiItem"><span class="rank">Prioridade 2 · confiança 76%</span><h4>Reautenticar Tribunal Demo antes de reprocessar</h4><p>O último token válido expirou às 10:29; repetir agora tende a falhar.</p></div>
 <div class="aiItem"><span class="rank">Capacidade · confiança 73%</span><h4>Delegar a revisão documental após 13:00</h4><p>Reduz a ocupação projetada de Maria Demo sem mover itens críticos.</p></div></div>
 <div class="sectionLabel">Escopo consultado</div><div class="infoGrid"><div class="info"><label>Fontes</label><strong>7 fontes</strong><span>Fila, agenda, SLA e permissões</span></div><div class="info"><label>Auditoria</label><strong>AI-2026-0619-1042</strong><span>Registro demonstrativo</span></div></div>`,
 `<button class="btn" data-modal="delegate">Simular delegação</button><button class="btn gold" id="refreshAI">Gerar nova análise</button>`);
 if(kind==='integrations')return openDrawer('Saúde das integrações','Conectores, filas e últimas sincronizações',`
 <div class="notice red">${iconWarn}<span>Tribunal Demo exige reautenticação. Uma automação está preservada em fila segura.</span></div>
 <div class="sectionLabel">Conectores</div><div class="integrations" style="padding:0">
 <div class="integration"><span class="integrationLogo">TD</span><span><strong>Tribunal Demo</strong><small>Token expirado · 1 item em espera</small></span><span class="badge red">Pendente</span></div>
 <div class="integration"><span class="integrationLogo">AD</span><span><strong>Assinatura Demo</strong><small>Latência 46s · sem perda</small></span><span class="badge yellow">Lento</span></div>
 <div class="integration"><span class="integrationLogo">DD</span><span><strong>Diário Demo</strong><small>Sincronizado às 10:39</small></span><span class="badge green">Operacional</span></div></div>
 <div class="sectionLabel">Diagnóstico</div><div class="infoGrid"><div class="info"><label>Falha</label><strong>AUTH_TOKEN_EXPIRED</strong><span>Erro recuperável</span></div><div class="info"><label>Fila preservada</label><strong>1 automação</strong><span>Sem perda de contexto</span></div><div class="info"><label>Último sucesso</label><strong>19/06/2026 · 09:56</strong><span>Hash validado</span></div><div class="info"><label>Responsável</label><strong>Administração Demo</strong><span>admin.integracoes@legalos.test</span></div></div>
 <div class="sectionLabel">Logs</div>${auditHTML([['10:31:18','Sincronização interrompida','Token expirado'],['10:31:17','Item movido para fila segura','AUTO-2026-0619-018'],['09:56:04','Sincronização concluída','2 movimentos processados']])}`,
 `<button class="btn" id="testIntegration">Testar conexão</button><button class="btn primary" id="reauth">Iniciar reautenticação</button>`);
 if(kind==='notifications')return openDrawer('Notificações operacionais','3 não lidas · eventos demonstrativos',`${auditHTML([['10:41','Nova aprovação financeira','Pré-fatura Atlas requer validação'],['10:31','Integração pendente','Item preservado em fila segura'],['10:12','Dry-run concluído','Lembrete contratual pronto para revisão']])}
 <div class="sectionLabel">Preferências</div><div class="switchRow"><div class="switchCopy"><strong>Críticas e prazos</strong><span>Topo e e-mail .test</span></div><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div>`,
 `<button class="btn" data-close>Fechar</button><button class="btn primary" id="markRead">Marcar como lidas</button>`);
 if(kind==='timer')return openDrawer('Timer operacional','Apontamento demonstrativo com vínculo obrigatório',`
 <div class="timerDisplay" id="timerDisplay">${formatTime(timer)}</div><div class="timerContext"><strong>Revisão da fila de automações</strong><span>Central de Comando · atividade interna demonstrativa</span></div>
 <div class="sectionLabel">Vincular a</div><select class="control"><option>Central de Comando — revisão operacional</option><option>Atlas Equipamentos Ltda. — publicação fictícia</option><option>Grupo Horizonte S.A. — Contrato Demo</option></select>
 <div class="sectionLabel">Classificação</div><div class="options"><div class="option"><input type="radio" name="bill" id="nb" checked><label for="nb"><strong>Não faturável</strong><span>Gestão interna</span></label></div><div class="option"><input type="radio" name="bill" id="bill"><label for="bill"><strong>Faturável</strong><span>Exige cliente e contrato</span></label></div></div>
 <div class="sectionLabel">Auditoria</div><div class="notice blue">${iconInfo}<span>Início, pausa, vínculo e encerramento serão registrados.</span></div>`,
 `<button class="btn" id="resetTimer">Zerar</button><button class="btn primary" id="toggleTimer">${timerRunning?'Pausar timer':timer?'Retomar timer':'Iniciar timer'}</button>`);
 if(kind==='agenda')return openDrawer('Agenda e dependências','19 de junho de 2026 · visão operacional',`
 <div class="timeline" style="padding:0"><div class="timeItem"><div class="time">11:30</div><div class="track"><span class="node red"></span></div><div class="timeCopy"><strong>Validação da publicação</strong><span>Maria Demo · Atlas Equipamentos Ltda.</span></div></div><div class="timeItem"><div class="time">12:00</div><div class="track"><span class="node red"></span></div><div class="timeCopy"><strong>Sincronização de prazo</strong><span>João Exemplo · depende da integração</span></div></div><div class="timeItem"><div class="time">14:00</div><div class="track"><span class="node yellow"></span></div><div class="timeCopy"><strong>Pré-fatura</strong><span>Controladoria · 2 ajustes</span></div></div></div>
 <div class="sectionLabel">Conflito detectado</div><div class="notice">${iconWarn}<span>Maria Demo possui reunião às 11:20 e aprovação crítica às 11:30. Preserve margem operacional.</span></div>`,
 `<button class="btn" data-modal="delegate">Simular redistribuição</button><button class="btn primary" data-close>Concluir revisão</button>`);
 if(kind==='risk')return openDrawer('Drill-down de risco','Critérios, peso e itens vinculados',`
 <div class="infoGrid"><div class="info"><label>Índice atual</label><strong>72 / 100 — elevado</strong><span>Atualizado às 10:42</span></div><div class="info"><label>Variação</label><strong>+8 pontos</strong><span>Desde 09:00</span></div></div>
 <div class="sectionLabel">Composição</div>${[['Proximidade de prazo','35%','88%','31','danger'],['Dependência externa','25%','76%','19','warn'],['Aprovação humana','25%','60%','15','warn'],['Capacidade','15%','46%','7','']].map(x=>`<div class="capacityRow"><div class="capacityLabel"><strong>${x[0]}</strong><span>Peso ${x[1]}</span></div><div class="progress ${x[4]}"><span style="width:${x[2]}"></span></div><div class="capacityValue">${x[3]}</div></div>`).join('')}
 <div class="sectionLabel">Governança</div><div class="notice blue">${iconInfo}<span>O índice prioriza a operação, mas não substitui análise jurídica. Política RSK-DEM-04.</span></div>`,
 `<button class="btn" data-close>Fechar</button><button class="btn primary" data-tab="critical">Ver itens críticos</button>`);
 if(kind==='profile')return openDrawer('Perfil demonstrativo','Sessão e permissões atuais',`<div class="infoGrid"><div class="info"><label>Usuário</label><strong>Josimar Demo</strong><span>josimar.demo@legalos.test</span></div><div class="info"><label>Perfil</label><strong>Sócio administrador</strong><span>Acesso demonstrativo ampliado</span></div><div class="info"><label>Sessão</label><strong>São Paulo · navegador atual</strong><span>Iniciada às 08:02</span></div><div class="info"><label>Auditoria</label><strong>USR-DEMO-001</strong><span>Validada às 10:40</span></div></div>`,`<button class="btn" data-close>Fechar</button>`);
}
function metric(kind){
 if(kind==='integration')return drawerTemplate('integrations');
 if(kind==='performance')return openDrawer('Desempenho das automações','Indicadores, fontes e auditoria do período',`<div class="infoGrid"><div class="info"><label>Taxa concluída</label><strong>92%</strong><span>46 de 50 execuções</span></div><div class="info"><label>Tempo médio</label><strong>2 min 18 s</strong><span>-14% vs. ontem</span></div><div class="info"><label>Intervenção humana</label><strong>10%</strong><span>5 de 50 execuções</span></div><div class="info"><label>Falhas recuperáveis</label><strong>2</strong><span>Preservadas em fila</span></div></div><div class="sectionLabel">Fonte</div><div class="notice blue">${iconInfo}<span>Log demonstrativo de 19/06/2026, 00:00–10:42. Cancelamentos humanos não contam como falha.</span></div><div class="sectionLabel">Auditoria</div>${auditHTML([['10:42','Indicadores recalculados','JOB-METRICS-DEMO-1042'],['09:00','Janela comparativa fixada','Comparação com 18/06/2026']])}`,`<button class="btn" data-modal="export">Exportar indicador</button><button class="btn primary" data-drawer="ai">Analisar variação</button>`);
 itemDrawer(kind==='critical'?'deadline':kind==='approval'?'billing':'pub');
}
function modalTemplate(kind){
 if(kind==='sync')return openModal('Atualizar dados do painel','Sincronização controlada por fonte',`
 <div id="syncSetup"><div class="notice blue">${iconInfo}<span>A atualização relê fontes e recalcula indicadores; não executa automações.</span></div><div class="sectionLabel">Fontes incluídas</div><div class="checks">
 ${[['s1','Fontes internas','Tarefas, contratos, CRM, financeiro e documentos'],['s2','Conectores externos','Diário Demo, Tribunal Demo e Assinatura Demo'],['s3','Permissões e responsáveis','Identidade Demo e matriz de alçadas']].map(x=>`<div class="checkRow"><input type="checkbox" checked id="${x[0]}"><label for="${x[0]}"><strong>${x[1]}</strong><span>${x[2]}</span></label></div>`).join('')}</div></div>
 <div id="syncRun" style="display:none"><strong id="syncMessage">Consultando fontes internas…</strong><div class="syncProgress"><span id="syncBar"></span></div><span style="color:var(--muted);font-size:10px">A fila permanece em modo leitura.</span></div>
 <div class="result" id="syncResult"><div class="notice">${iconWarn}<span>Concluída com ressalva: Tribunal Demo ainda aguarda reautenticação.</span></div><div class="sectionLabel">Resultado</div><div class="infoGrid"><div class="info"><label>Fontes</label><strong>6 de 7</strong><span>Atualizadas às 10:43</span></div><div class="info"><label>Novos itens</label><strong>0</strong><span>Sem alteração na fila</span></div><div class="info"><label>Indicadores</label><strong>Recalculados</strong><span>Taxa permanece 92%</span></div><div class="info"><label>Auditoria</label><strong>SYNC-2026-0619-1043</strong><span>Josimar Demo</span></div></div></div>`,
 `<button class="btn" data-close>Fechar</button><button class="btn primary" id="runSync">Iniciar atualização</button>`);
 if(kind==='new')return wizardModal('new');
 if(kind==='export')return wizardModal('export');
 if(kind==='delegate')return openModal('Delegar automação','Simule impacto antes de aplicar',`
 <div id="delegateForm"><div class="formGroup"><label>Itens</label><select class="control"><option>Publicação fictícia — Atlas Equipamentos Ltda.</option><option>Itens selecionados na fila</option><option>Documento Demo</option></select></div>
 <div class="formGroup"><label>Novo responsável</label><select class="control"><option>João Exemplo Santos</option><option>Maria Demo Oliveira</option><option>Controladoria</option><option>Secretaria</option></select></div>
 <div class="sectionLabel">Simulação de capacidade</div><div class="infoGrid"><div class="info"><label>Atual</label><strong>Maria Demo · 92%</strong><span>Ficaria em 74%</span></div><div class="info"><label>Novo</label><strong>João Exemplo · 78%</strong><span>Ficaria em 86%</span></div><div class="info"><label>SLA</label><strong>Sem impacto</strong><span>Margem 42 min</span></div><div class="info"><label>Permissão</label><strong>Compatível</strong><span>Área e objeto permitidos</span></div></div>
 <div class="sectionLabel">Motivo</div><textarea class="control">Redistribuição operacional após análise de capacidade.</textarea><div class="sectionLabel">Auditoria</div><div class="notice blue">${iconInfo}<span>Autor, motivo e antes/depois serão registrados.</span></div></div>
 <div class="result" id="delegateResult"><div class="stateCard"><div class="stateIcon" style="background:var(--greenSoft);color:var(--green);border-color:rgba(85,200,150,.2)">${iconOk}</div><h3>Delegação aplicada</h3><p>Responsável alterado e evento AUD-DEMO-8831 registrado.</p></div></div>`,
 `<button class="btn" data-close>Cancelar</button><button class="btn primary" id="confirmDelegate">Confirmar delegação</button>`);
 if(kind==='bulk')return openModal('Ação em lote','Operação segura sobre itens compatíveis',`<div class="notice">${iconWarn}<span>Efeitos externos, financeiros ou jurídicos não serão aprovados em lote.</span></div><div class="sectionLabel">Ação permitida</div><div class="options"><div class="option"><input type="radio" name="bulkAction" id="reprocess" checked><label for="reprocess"><strong>Reprocessar elegíveis</strong><span>Falhas recuperáveis</span></label></div><div class="option"><input type="radio" name="bulkAction" id="bulkDelegate"><label for="bulkDelegate"><strong>Preparar delegação</strong><span>Revisão de compatibilidade</span></label></div></div><div class="sectionLabel">Pré-validação</div><div class="infoGrid"><div class="info"><label>Selecionados</label><strong>${selected.size} itens</strong><span>Marcados na fila</span></div><div class="info"><label>Elegíveis</label><strong>${Math.max(0,selected.size-1)}</strong><span>Estimativa inicial</span></div><div class="info"><label>Bloqueados</label><strong>${selected.size?1:0}</strong><span>Confirmação individual</span></div><div class="info"><label>Auditoria</label><strong>Uma entrada por item</strong><span>Mesmo em lote</span></div></div>`,`<button class="btn" data-close>Cancelar</button><button class="btn primary" id="reviewBulk">Revisar compatibilidade</button>`);
 if(kind==='access')return openModal('Solicitar acesso','Pedido sujeito à alçada administrativa',`<div id="accessForm"><div class="formGroup"><label>Escopo solicitado</label><select class="control"><option>Itens financeiros da Central de Comando</option><option>Histórico detalhado de integrações</option><option>Indexação societária</option></select></div><div class="formGroup"><label>Justificativa</label><textarea class="control">Necessidade operacional demonstrativa para revisão do painel.</textarea></div><div class="notice blue">${iconInfo}<span>O pedido será encaminhado à Administração Demo e auditado.</span></div></div><div class="result" id="accessResult"><div class="stateCard"><div class="stateIcon" style="background:var(--yellowSoft);color:var(--yellow);border-color:rgba(234,184,95,.2)">${iconInfo}</div><h3>Solicitação registrada</h3><p>ACC-DEMO-0619-09 · status: aguardando aprovação.</p></div></div>`,`<button class="btn" data-close>Cancelar</button><button class="btn primary" id="sendAccess">Enviar solicitação</button>`);
}
function wizardModal(kind){
 const isExport=kind==='export';
 const pages=isExport?[
 `<div class="sectionLabel">Escopo</div><div class="options"><div class="option"><input type="radio" name="scope" id="visible" checked><label for="visible"><strong>Visão atual</strong><span>Filtros aplicados</span></label></div><div class="option"><input type="radio" name="scope" id="all"><label for="all"><strong>Fila completa</strong><span>Itens permitidos</span></label></div></div><div class="sectionLabel">Formato</div><div class="options"><div class="option"><input type="radio" name="fmt" id="pdf" checked><label for="pdf"><strong>PDF executivo</strong><span>Indicadores e auditoria</span></label></div><div class="option"><input type="radio" name="fmt" id="csv"><label for="csv"><strong>CSV operacional</strong><span>Dados estruturados</span></label></div></div>`,
 `<div class="sectionLabel">Campos</div><div class="checks"><div class="checkRow"><input type="checkbox" checked id="ec"><label for="ec"><strong>Contexto e vínculo</strong><span>Objeto, cliente e origem</span></label></div><div class="checkRow"><input type="checkbox" checked id="es"><label for="es"><strong>Status e próxima ação</strong><span>Responsável e prazo</span></label></div><div class="checkRow"><input type="checkbox" checked id="ea"><label for="ea"><strong>Auditoria resumida</strong><span>Autor, data e evento</span></label></div></div><div class="sectionLabel">Proteção</div><select class="control"><option>Uso interno — confidencial</option><option>Compartilhamento controlado</option></select>`,
 `<div class="notice">${iconWarn}<span>O arquivo será marcado “Uso interno — confidencial” e a exportação será auditada.</span></div><div class="sectionLabel">Resumo</div><div class="infoGrid"><div class="info"><label>Escopo</label><strong>Visão atual</strong><span>Hoje · risco médio ou alto</span></div><div class="info"><label>Formato</label><strong>PDF executivo</strong><span>6 itens visíveis</span></div><div class="info"><label>Proteção</label><strong>Uso interno</strong><span>Sem envio automático</span></div><div class="info"><label>Permissão</label><strong>Autorizado</strong><span>Sócio administrador</span></div></div>`
 ]:[
 `<div class="sectionLabel">O que deseja criar?</div><div class="options"><div class="option"><input type="radio" name="newType" id="task" checked><label for="task"><strong>Tarefa vinculada</strong><span>Prazo e responsável</span></label></div><div class="option"><input type="radio" name="newType" id="automation"><label for="automation"><strong>Solicitação de automação</strong><span>Análise e dry-run</span></label></div><div class="option"><input type="radio" name="newType" id="approval"><label for="approval"><strong>Pedido de aprovação</strong><span>Decisão rastreável</span></label></div><div class="option"><input type="radio" name="newType" id="note"><label for="note"><strong>Registro operacional</strong><span>Nota auditável</span></label></div></div>`,
 `<div class="formGroup"><label>Título</label><input class="control" value="Revisar automação demonstrativa"></div><div class="formGroup"><label>Vínculo</label><select class="control"><option>Atlas Equipamentos Ltda. — publicação de 19/06/2026</option><option>Grupo Horizonte S.A. — Contrato Demo</option><option>Central de Comando — atividade interna</option></select></div><div class="infoGrid"><div class="formGroup"><label>Responsável</label><select class="control"><option>Maria Demo Oliveira</option><option>João Exemplo Santos</option><option>Controladoria</option></select></div><div class="formGroup"><label>Prazo</label><input class="control" type="datetime-local" value="2026-06-19T15:00"></div></div><div class="formGroup"><label>Contexto</label><textarea class="control">Validar fonte, vínculo, permissão e próxima ação antes da execução.</textarea></div>`,
 `<div class="notice">${iconWarn}<span>Esta ação criará um registro demonstrativo e uma entrada de auditoria. Nenhuma comunicação externa será enviada.</span></div><div class="sectionLabel">Resumo</div><div class="infoGrid"><div class="info"><label>Tipo</label><strong>Tarefa vinculada</strong><span>Central de Comando</span></div><div class="info"><label>Responsável</label><strong>Maria Demo Oliveira</strong><span>19/06/2026 às 15:00</span></div><div class="info"><label>Permissão</label><strong>Permitido</strong><span>Sócio administrador</span></div><div class="info"><label>Auditoria</label><strong>Obrigatória</strong><span>Autor, data e vínculo</span></div></div>`
 ];
 const result=isExport?'Exportação preparada|painel-automacoes-2026-06-19.pdf · EXP-DEMO-1044':'Registro criado|TSK-DEMO-0619-31 vinculado à Central de Comando';
 openModal(isExport?'Exportar painel':'Nova ação no LegalOS',isExport?'Escopo, campos e proteção':'Criação guiada com vínculo e auditoria',`<div class="steps"><span class="step active"></span><span class="step"></span><span class="step"></span></div>${pages.map((p,i)=>`<div class="wizardPage ${i===0?'active':''}" data-wstep="${i+1}">${p}</div>`).join('')}<div class="result" id="wizardResult"><div class="stateCard"><div class="stateIcon" style="background:var(--greenSoft);color:var(--green);border-color:rgba(85,200,150,.2)">${iconOk}</div><h3>${result.split('|')[0]}</h3><p>${result.split('|')[1]}</p></div></div>`,`<button class="btn" data-close>Cancelar</button><button class="btn" id="wizardPrev" style="display:none">Voltar</button><button class="btn primary" id="wizardNext">Continuar</button>`);
 let step=1;const show=()=>{$$('.wizardPage').forEach(x=>x.classList.toggle('active',Number(x.dataset.wstep)===step));$$('.step').forEach((x,i)=>{x.classList.toggle('active',i+1===step);x.classList.toggle('done',i+1<step)});$('#wizardPrev').style.display=step>1?'inline-flex':'none';$('#wizardNext').textContent=step===3?(isExport?'Gerar exportação':'Criar registro'):'Continuar'};
 $('#wizardPrev').onclick=()=>{if(step>1){step--;show()}};$('#wizardNext').onclick=()=>{if(step<3){step++;show();return}$$('.wizardPage').forEach(x=>x.style.display='none');$('.steps').style.display='none';$('#wizardResult').classList.add('visible');$('#wizardPrev').style.display='none';$('#wizardNext').style.display='none';$('#modalFoot [data-close]').textContent='Concluir'};
}
function approval(id){
 const d=details[id];activeApproval=id;
 openModal(d.action==='review'?'Revisar e liberar dry-run':'Confirmar aprovação','Decisão humana obrigatória e auditável',`
 <div id="approvalForm"><div class="notice">${iconWarn}<span>${d.notice}</span></div><div class="sectionLabel">Contexto</div><div class="infoGrid"><div class="info"><label>Automação</label><strong>${d.title}</strong><span>${d.sub}</span></div><div class="info"><label>Status</label><strong><span class="badge ${d.statusClass}">${d.status}</span></strong><span>${d.risk}</span></div><div class="info"><label>Fonte</label><strong>${d.source}</strong><span>Origem preservada</span></div><div class="info"><label>Vínculo</label><strong>${d.link}</strong><span>${d.permission}</span></div></div>
 <div class="formGroup" style="margin-top:12px"><label>Justificativa / observação</label><textarea class="control">Revisado conforme fontes e vínculo demonstrativos disponíveis.</textarea><div class="help">A observação fará parte da auditoria.</div></div>
 <div class="checkRow"><input type="checkbox" id="humanConfirm"><label for="humanConfirm"><strong>Confirmo que revisei a fonte e o efeito</strong><span>A decisão não pode ser atribuída à IA.</span></label></div></div>
 <div class="result" id="approvalResult"><div class="stateCard"><div class="stateIcon" style="background:var(--greenSoft);color:var(--green);border-color:rgba(85,200,150,.2)">${iconOk}</div><h3>Aprovação registrada</h3><p>A automação foi liberada e o evento ficou associado ao item.</p></div></div>`,
 `<button class="btn" data-close>Cancelar</button><button class="btn success" id="confirmApproval">Confirmar aprovação</button>`);
}
function formatTime(sec){const h=String(Math.floor(sec/3600)).padStart(2,'0'),m=String(Math.floor((sec%3600)/60)).padStart(2,'0'),s=String(sec%60).padStart(2,'0');return `${h}:${m}:${s}`}
function tick(){timer++;const d=$('#timerDisplay');if(d)d.textContent=formatTime(timer);$('#topTimerText').textContent=formatTime(timer).slice(0,5)}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,[data-item],[data-drawer],[data-modal],[data-tab],[data-state],[data-metric],[data-approve]');
 if(!el)return;
 if(el.matches('[data-close]'))return closeAll();
 if(el.dataset.item)return itemDrawer(el.dataset.item);
 if(el.dataset.drawer)return drawerTemplate(el.dataset.drawer);
 if(el.dataset.modal)return modalTemplate(el.dataset.modal);
 if(el.dataset.metric)return metric(el.dataset.metric);
 if(el.dataset.approve)return approval(el.dataset.approve);
 if(el.dataset.tab){setState('data');activeTab=el.dataset.tab;$$('.tab').forEach(x=>x.classList.toggle('active',x.dataset.tab===activeTab));renderRows();closeAll();return}
 if(el.dataset.state)return setState(el.dataset.state);
 if(el.id==='stateMenuBtn'){e.stopPropagation();$('#stateMenu').classList.toggle('open');return}
 if(el.id==='saveCustomize'){$('#app').classList.toggle('dense',$('#dense').checked);$('#drawerFoot').innerHTML=`<div class="notice blue" style="width:100%"><span>Preferências salvas · AUD-PREF-1045</span></div>`}
 if(el.id==='applyFilter'){closeAll();setState(['#f1','#f2','#f3','#f4'].some(s=>$(s)?.checked)?'data':'empty');renderRows()}
 if(el.id==='clearFilter')$$('#drawerBody input[type=checkbox]').forEach(x=>x.checked=true);
 if(el.id==='retryQueue'){setState('loading');setTimeout(()=>setState('data'),850)}
 if(el.id==='runSync'){const btn=el;if(btn.dataset.done)return closeAll();$('#syncSetup').style.display='none';$('#syncRun').style.display='block';btn.disabled=true;requestAnimationFrame(()=>$('#syncBar').style.width='38%');setTimeout(()=>{$('#syncMessage').textContent='Conferindo conectores externos…';$('#syncBar').style.width='72%'},500);setTimeout(()=>{$('#syncMessage').textContent='Recalculando indicadores…';$('#syncBar').style.width='100%'},950);setTimeout(()=>{$('#syncRun').style.display='none';$('#syncResult').classList.add('visible');btn.disabled=false;btn.textContent='Concluir';btn.dataset.done='1';$('#updatedAt').textContent='Dados consolidados às 10:43 · 6 de 7 fontes'},1450)}
 if(el.id==='confirmDelegate'){$('#delegateForm').style.display='none';$('#delegateResult').classList.add('visible');el.style.display='none'}
 if(el.id==='reviewBulk'){$('#modalBody').innerHTML=selected.size?`<div class="stateCard"><div class="stateIcon">${iconOk}</div><h3>Compatibilidade revisada</h3><p>${selected.size} item(ns) analisado(s). Efeitos sensíveis permanecem separados.</p></div>`:`<div class="stateCard"><div class="stateIcon">${iconInfo}</div><h3>Nenhum item selecionado</h3><p>Marque itens na fila antes de preparar a ação.</p></div>`;el.textContent='Concluir';el.onclick=closeAll}
 if(el.id==='sendAccess'){$('#accessForm').style.display='none';$('#accessResult').classList.add('visible');el.style.display='none'}
 if(el.id==='confirmApproval'){if(!$('#humanConfirm').checked){$('#humanConfirm').parentElement.style.borderColor='rgba(240,113,120,.7)';$('#humanConfirm').focus();return}$('#approvalForm').style.display='none';$('#approvalResult').classList.add('visible');el.style.display='none';const r=rows.find(x=>x.id===activeApproval);if(r){r.status='Liberada para execução';r.statusClass='green';r.action='open';renderRows()}}
 if(el.id==='refreshAI'){const c=$('#aiContent');el.disabled=true;el.textContent='Analisando fontes…';c.innerHTML='<div class="skeletonList"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>';setTimeout(()=>{c.innerHTML=`<div class="aiItem"><span class="rank">Atualizada às 10:46 · confiança 84%</span><h4>Manter a publicação crítica como primeira decisão</h4><p>A atualização não trouxe novos itens e o prazo continua sendo o maior risco.</p></div><div class="aiItem"><span class="rank">Integração · confiança 79%</span><h4>Não reprocessar Tribunal Demo antes de reautenticar</h4><p>A fila segura preserva o contexto.</p></div>`;el.disabled=false;el.textContent='Gerar nova análise'},1000)}
 if(el.id==='testIntegration'){el.disabled=true;el.textContent='Testando…';setTimeout(()=>{el.disabled=false;el.textContent='Falha confirmada · ver log';$('#drawerBody .notice.red span').textContent='Endpoint acessível; autenticação expirada. Nenhum item foi reprocessado.'},750)}
 if(el.id==='reauth')$('#drawerFoot').innerHTML=`<div class="notice blue" style="width:100%"><span>Reautenticação iniciada · aguardando administrador · AUTH-DEMO-1047.</span></div>`;
 if(el.id==='markRead'){$('#notificationCounter').style.display='none';$('#drawerSubtitle').textContent='0 não lidas · atualizado agora';$('#drawerFoot').innerHTML=`<div class="notice blue" style="width:100%"><span>Leitura registrada às 10:48.</span></div>`}
 if(el.id==='toggleTimer'){timerRunning=!timerRunning;if(timerRunning){timerHandle=setInterval(tick,1000);el.textContent='Pausar timer';el.className='btn danger';$('#topTimer').style.background='var(--greenSoft)'}else{clearInterval(timerHandle);el.textContent='Retomar timer';el.className='btn primary';$('#topTimer').style.background=''}}
 if(el.id==='resetTimer'){clearInterval(timerHandle);timerRunning=false;timer=0;$('#timerDisplay').textContent=formatTime(timer);$('#topTimerText').textContent='00:00';$('#toggleTimer').textContent='Iniciar timer';$('#toggleTimer').className='btn primary';$('#topTimer').style.background=''}
});
document.addEventListener('change',e=>{
 if(e.target.matches('.rowCheck')){e.target.checked?selected.add(e.target.dataset.check):selected.delete(e.target.dataset.check);updateBulk()}
 if(e.target.id==='selectAll'){selected=e.target.checked?new Set(rows.map(x=>x.id)):new Set();renderRows()}
});
$('#queueSearch').addEventListener('input',()=>{setState('data');renderRows()});
document.addEventListener('click',e=>{if(!e.target.closest('.relative'))$('#stateMenu').classList.remove('open');if(!e.target.closest('.search'))$('#searchPop').classList.remove('open')});
$('#globalSearch').addEventListener('focus',()=>$('#searchPop').classList.add('open'));
$('#globalSearch').addEventListener('input',e=>{$('#searchPop').classList.add('open');const q=e.target.value.toLowerCase();$$('.searchResult').forEach(x=>x.style.display=x.innerText.toLowerCase().includes(q)?'flex':'none')});
$('#mobileMenu').addEventListener('click',()=>{$('#sidebar').classList.toggle('mobileOpen');$('#drawerBackdrop').classList.toggle('open',$('#sidebar').classList.contains('mobileOpen'))});
$('#drawerBackdrop').addEventListener('click',closeAll);$('#modalBackdrop').addEventListener('click',closeAll);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll();if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();$('#globalSearch').focus()}});
renderRows();setState('data');
})();
</script>
</body>
</html>