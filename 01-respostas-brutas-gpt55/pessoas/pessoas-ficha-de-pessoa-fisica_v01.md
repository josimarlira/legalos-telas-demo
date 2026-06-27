NOME_DO_ARQUIVO_BRUTO: pessoas-ficha-de-pessoa-fisica_v01.md
NOME_DO_HTML_LIMPO: pessoas-ficha-de-pessoa-fisica_v01.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>LegalOS · Ficha de pessoa física</title>
  <style>
    :root{
      --bg:#07111f;
      --bg-2:#0b1728;
      --panel:#0f1d31;
      --panel-2:#12243b;
      --panel-3:#172b45;
      --line:rgba(255,255,255,.105);
      --line-2:rgba(255,255,255,.16);
      --text:#f4f7fb;
      --muted:#9aa9bc;
      --muted-2:#718198;
      --gold:#c7a24a;
      --gold-2:#f0d487;
      --blue:#4ea1ff;
      --blue-2:#82c4ff;
      --green:#39d98a;
      --amber:#f7bf4f;
      --red:#ff6b75;
      --purple:#a989ff;
      --shadow:0 24px 80px rgba(0,0,0,.34);
      --radius:18px;
      --radius-sm:12px;
      --sidebar:284px;
      --topbar:74px;
      --font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }
    *{box-sizing:border-box}
    html{height:100%; background:var(--bg); color:var(--text); font-family:var(--font);}
    body{margin:0; min-height:100%; background:
      radial-gradient(circle at 20% -10%, rgba(78,161,255,.17), transparent 32%),
      radial-gradient(circle at 86% 4%, rgba(199,162,74,.13), transparent 30%),
      linear-gradient(135deg, #06101d 0%, #0a1424 50%, #07111f 100%);}
    button,input,select,textarea{font:inherit}
    button{cursor:pointer}
    .app{display:grid; grid-template-columns:var(--sidebar) 1fr; min-height:100vh;}
    .sidebar{position:sticky; top:0; height:100vh; padding:20px 16px; background:linear-gradient(180deg, rgba(11,23,40,.96), rgba(7,17,31,.94)); border-right:1px solid var(--line); overflow:auto;}
    .brand{display:flex; align-items:center; gap:12px; padding:9px 10px 18px; border-bottom:1px solid var(--line); margin-bottom:14px;}
    .brand-mark{width:38px;height:38px;border-radius:13px;background:linear-gradient(135deg,var(--gold),#8b6a22); display:grid; place-items:center; color:#08111f; font-weight:900; letter-spacing:-.04em; box-shadow:0 12px 32px rgba(199,162,74,.22)}
    .brand h1{font-size:17px;margin:0;letter-spacing:.01em}.brand p{margin:2px 0 0;color:var(--muted);font-size:12px}
    .nav-title{font-size:11px;color:var(--muted-2);text-transform:uppercase;letter-spacing:.12em;margin:18px 12px 8px}.nav a{display:flex;align-items:center;gap:10px;color:#d8e2ef;text-decoration:none;padding:10px 12px;border-radius:13px;margin:2px 0;border:1px solid transparent;font-size:13px}.nav a:hover{background:rgba(255,255,255,.055)}.nav a.active{background:linear-gradient(90deg, rgba(199,162,74,.18), rgba(78,161,255,.09));border-color:rgba(199,162,74,.28);color:#fff}.dot{width:8px;height:8px;border-radius:99px;background:var(--muted-2)}.nav a.active .dot{background:var(--gold)}
    .side-card{margin-top:18px;padding:14px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.04)}.side-card strong{font-size:13px}.side-card p{font-size:12px;color:var(--muted);line-height:1.45;margin:7px 0 12px}
    .main{min-width:0}.topbar{position:sticky;top:0;z-index:40;height:var(--topbar);display:flex;align-items:center;gap:12px;padding:14px 22px;background:rgba(7,17,31,.78);backdrop-filter:blur(18px);border-bottom:1px solid var(--line)}
    .mobile-menu{display:none}.search{height:44px;display:flex;align-items:center;gap:10px;flex:1;min-width:160px;background:rgba(255,255,255,.055);border:1px solid var(--line);border-radius:14px;padding:0 14px;color:var(--muted)}.search input{width:100%;background:transparent;border:0;outline:0;color:var(--text)}
    .top-actions{display:flex;align-items:center;gap:9px}.btn{border:1px solid var(--line);background:rgba(255,255,255,.055);color:var(--text);border-radius:13px;padding:10px 13px;font-size:13px;display:inline-flex;align-items:center;gap:8px;transition:.18s ease;white-space:nowrap}.btn:hover{transform:translateY(-1px);border-color:var(--line-2);background:rgba(255,255,255,.08)}.btn.primary{background:linear-gradient(135deg, rgba(199,162,74,.95), rgba(155,116,35,.95));color:#08111f;border-color:rgba(240,212,135,.4);font-weight:800}.btn.blue{background:linear-gradient(135deg, rgba(78,161,255,.22), rgba(78,161,255,.08));border-color:rgba(78,161,255,.34)}.btn.ghost{background:transparent}.btn.danger{border-color:rgba(255,107,117,.35);color:#ffd4d7;background:rgba(255,107,117,.08)}.icon-btn{width:42px;height:42px;border-radius:14px;border:1px solid var(--line);background:rgba(255,255,255,.055);color:var(--text);display:grid;place-items:center}.avatar{width:38px;height:38px;border-radius:14px;background:linear-gradient(135deg,#203a5b,#0f1d31);border:1px solid var(--line);display:grid;place-items:center;font-weight:800;color:var(--gold-2)}
    .content{padding:22px;max-width:1580px;margin:0 auto}.breadcrumb{display:flex;gap:8px;align-items:center;color:var(--muted);font-size:12px;margin-bottom:14px}.breadcrumb span:last-child{color:#dfe8f5}
    .header{border:1px solid var(--line);background:linear-gradient(135deg, rgba(18,36,59,.86), rgba(8,18,33,.86));border-radius:var(--radius);box-shadow:var(--shadow);padding:18px;display:grid;grid-template-columns:1fr auto;gap:18px;position:relative;overflow:hidden}.header:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 85% 0%, rgba(199,162,74,.13), transparent 32%);pointer-events:none}.person-line{display:flex;align-items:flex-start;gap:16px;position:relative}.person-photo{width:78px;height:78px;border-radius:23px;background:linear-gradient(135deg,#24425f,#15263d);border:1px solid rgba(255,255,255,.14);display:grid;place-items:center;font-size:25px;color:#fff;font-weight:900;box-shadow:0 18px 50px rgba(0,0,0,.25)}.title h2{font-size:25px;margin:0 0 5px;letter-spacing:-.03em}.title p{margin:0;color:var(--muted);font-size:13px;line-height:1.5}.badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.badge{font-size:11px;border:1px solid var(--line);background:rgba(255,255,255,.055);border-radius:999px;padding:6px 9px;color:#dce6f4;display:inline-flex;gap:6px;align-items:center}.badge.green{border-color:rgba(57,217,138,.38);background:rgba(57,217,138,.1);color:#b8ffd9}.badge.amber{border-color:rgba(247,191,79,.38);background:rgba(247,191,79,.1);color:#ffe2a7}.badge.red{border-color:rgba(255,107,117,.42);background:rgba(255,107,117,.1);color:#ffc8cd}.badge.blue{border-color:rgba(78,161,255,.38);background:rgba(78,161,255,.1);color:#cce7ff}.badge.purple{border-color:rgba(169,137,255,.38);background:rgba(169,137,255,.1);color:#e0d6ff}.header-actions{display:flex;align-items:flex-start;justify-content:flex-end;gap:9px;flex-wrap:wrap;position:relative;max-width:520px}
    .layout{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:18px;margin-top:18px}.panel{border:1px solid var(--line);background:rgba(15,29,49,.78);border-radius:var(--radius);box-shadow:0 18px 48px rgba(0,0,0,.16);min-width:0}.panel-head{padding:15px 16px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:10px}.panel-head h3{font-size:14px;margin:0}.panel-head p{margin:3px 0 0;color:var(--muted);font-size:12px}.panel-body{padding:16px}.tabs{display:flex;gap:6px;overflow:auto;padding:8px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.025)}.tab{border:1px solid transparent;background:transparent;color:var(--muted);padding:10px 12px;border-radius:12px;font-size:13px;white-space:nowrap}.tab.active{background:rgba(78,161,255,.12);border-color:rgba(78,161,255,.28);color:#fff}.tab-content{display:none}.tab-content.active{display:block}.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px}.kpi{border:1px solid var(--line);border-radius:15px;background:rgba(255,255,255,.04);padding:13px}.kpi span{display:block;color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.08em}.kpi strong{display:block;margin-top:7px;font-size:22px;letter-spacing:-.04em}.kpi small{display:block;margin-top:5px;color:var(--muted);font-size:12px}
    .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.field-card{border:1px solid var(--line);border-radius:15px;background:rgba(255,255,255,.035);padding:13px}.field-card label{display:block;color:var(--muted-2);font-size:11px;text-transform:uppercase;letter-spacing:.08em;margin-bottom:7px}.field-card strong{font-size:14px}.field-card p{font-size:13px;color:var(--muted);line-height:1.45;margin:6px 0 0}.section-title{display:flex;align-items:center;justify-content:space-between;margin:18px 0 10px}.section-title h4{margin:0;font-size:13px}.table-wrap{overflow:auto;border:1px solid var(--line);border-radius:15px}.table{width:100%;border-collapse:collapse;min-width:720px}.table th,.table td{padding:11px 12px;border-bottom:1px solid var(--line);font-size:12px;text-align:left}.table th{color:var(--muted);font-weight:700;background:rgba(255,255,255,.035)}.table tr:last-child td{border-bottom:0}.row-actions{display:flex;gap:6px}.mini{padding:7px 9px;border-radius:10px;font-size:12px}.timeline{display:grid;gap:10px}.event{display:grid;grid-template-columns:28px 1fr;gap:10px;border:1px solid var(--line);border-radius:15px;padding:12px;background:rgba(255,255,255,.035)}.event-dot{width:28px;height:28px;border-radius:11px;background:rgba(78,161,255,.13);border:1px solid rgba(78,161,255,.25);display:grid;place-items:center;color:var(--blue-2);font-size:12px}.event strong{font-size:13px}.event p{margin:4px 0 0;color:var(--muted);font-size:12px;line-height:1.45}.event small{display:block;margin-top:6px;color:var(--muted-2);font-size:11px}
    .context{display:grid;gap:14px;align-self:start;position:sticky;top:92px}.risk-meter{height:9px;background:rgba(255,255,255,.08);border-radius:999px;overflow:hidden}.risk-meter span{display:block;height:100%;width:42%;background:linear-gradient(90deg,var(--green),var(--amber));border-radius:999px}.ai-card{border:1px solid rgba(169,137,255,.28);background:linear-gradient(135deg, rgba(169,137,255,.12), rgba(78,161,255,.06));border-radius:16px;padding:14px}.ai-card h4{margin:0 0 8px;font-size:13px}.ai-card p{margin:0;color:#d8d2ff;font-size:12px;line-height:1.5}.list{display:grid;gap:9px}.list-item{border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.035);padding:11px}.list-item strong{display:block;font-size:13px}.list-item span{display:block;color:var(--muted);font-size:12px;margin-top:4px;line-height:1.4}.audit-line{font-size:12px;color:var(--muted);display:flex;gap:8px;align-items:flex-start;border-top:1px solid var(--line);padding-top:10px;margin-top:10px}.audit-line b{color:#fff}.state-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.state-card{border:1px solid var(--line);border-radius:14px;padding:12px;background:rgba(255,255,255,.035);min-height:82px}.state-card strong{display:block;font-size:12px}.state-card p{margin:6px 0 0;color:var(--muted);font-size:11px;line-height:1.4}.skeleton{position:relative;overflow:hidden;background:rgba(255,255,255,.055)}.skeleton:after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.12),transparent);animation:shimmer 1.7s infinite}@keyframes shimmer{100%{transform:translateX(100%)}}
    .drawer,.modal-backdrop{position:fixed;inset:0;z-index:80;display:none}.drawer.show,.modal-backdrop.show{display:block}.drawer .scrim,.modal-backdrop{background:rgba(0,0,0,.54);backdrop-filter:blur(4px)}.drawer-panel{position:absolute;right:0;top:0;height:100%;width:min(560px,100%);background:linear-gradient(180deg,#0d1a2d,#081222);border-left:1px solid var(--line-2);box-shadow:var(--shadow);display:flex;flex-direction:column}.drawer-head{padding:18px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.drawer-head h3{margin:0;font-size:18px}.drawer-head p{margin:4px 0 0;color:var(--muted);font-size:12px;line-height:1.4}.drawer-body{padding:18px;overflow:auto;display:grid;gap:12px}.drawer-foot{padding:14px 18px;border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:10px}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.input{display:grid;gap:6px}.input label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}.input input,.input select,.input textarea{background:rgba(255,255,255,.055);border:1px solid var(--line);color:var(--text);border-radius:12px;padding:11px;outline:0}.input textarea{min-height:92px;resize:vertical}.modal{width:min(560px,calc(100% - 28px));margin:7vh auto;background:linear-gradient(180deg,#102039,#081222);border:1px solid var(--line-2);border-radius:20px;box-shadow:var(--shadow);overflow:hidden}.modal-body{padding:18px}.modal h3{margin:0 0 8px}.confirm-box{border:1px solid rgba(247,191,79,.32);background:rgba(247,191,79,.08);border-radius:15px;padding:12px;color:#ffe5ae;font-size:13px;line-height:1.45}.hidden{display:none!important}.toast-area{position:fixed;right:18px;bottom:18px;z-index:120;display:grid;gap:10px}.notice{border:1px solid var(--line-2);background:#10203a;color:#fff;border-radius:14px;padding:12px 14px;box-shadow:var(--shadow);font-size:13px;max-width:360px}.preview{position:fixed;right:18px;bottom:18px;width:min(390px,calc(100vw - 36px));z-index:70;border:1px solid var(--line-2);border-radius:18px;background:#0c182a;box-shadow:var(--shadow);display:none}.preview.show{display:block}.preview-head{padding:13px 14px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between}.preview-body{padding:14px}.chips{display:flex;gap:7px;flex-wrap:wrap}.chip{border:1px solid var(--line);border-radius:999px;padding:6px 8px;font-size:11px;color:var(--muted);background:rgba(255,255,255,.035)}
    @media (max-width:1180px){.app{grid-template-columns:82px 1fr}.sidebar{padding:16px 10px}.brand{justify-content:center;padding:6px 0 16px}.brand div:not(.brand-mark),.nav-title,.nav a span,.side-card{display:none}.nav a{justify-content:center}.layout{grid-template-columns:1fr}.context{position:static;grid-template-columns:repeat(2,1fr)}}
    @media (max-width:760px){:root{--topbar:64px}.app{display:block}.sidebar{position:fixed;left:-310px;width:284px;z-index:100;transition:.2s}.sidebar.open{left:0}.mobile-menu{display:grid}.topbar{padding:10px 12px}.top-actions .hide-mobile,.avatar{display:none}.content{padding:14px}.header{grid-template-columns:1fr}.person-line{align-items:center}.person-photo{width:58px;height:58px;border-radius:18px;font-size:20px}.title h2{font-size:20px}.header-actions{justify-content:flex-start}.layout{gap:14px}.context{grid-template-columns:1fr}.kpis,.grid-2,.form-grid,.state-grid{grid-template-columns:1fr}.tabs{padding:6px}.btn{padding:9px 10px}.search{min-width:0}.search input::placeholder{color:transparent}.panel-body{padding:13px}.drawer-panel{width:100%}.modal{margin:4vh auto}.table{min-width:640px}}
  </style>
</head>
<body>
  <div class="app">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-mark">L</div>
        <div><h1>LegalOS</h1><p>Central jurídica empresarial</p></div>
      </div>
      <nav class="nav" aria-label="Menu principal">
        <div class="nav-title">Central de Comando</div>
        <a href="#"><i class="dot"></i><span>Minha área</span></a>
        <a href="#"><i class="dot"></i><span>Agenda do dia</span></a>
        <a href="#"><i class="dot"></i><span>Painel de avisos</span></a>
        <a href="#"><i class="dot"></i><span>Produtividade</span></a>
        <a href="#"><i class="dot"></i><span>Automações pendentes</span></a>
        <div class="nav-title">Pessoas</div>
        <a class="active" href="#"><i class="dot"></i><span>Lista de pessoas</span></a>
        <a class="active" href="#"><i class="dot"></i><span>Ficha de pessoa física</span></a>
        <a href="#"><i class="dot"></i><span>Segmentos e tipos</span></a>
        <div class="nav-title">Operação</div>
        <a href="#"><i class="dot"></i><span>Processos</span></a>
        <a href="#"><i class="dot"></i><span>Documentos</span></a>
        <a href="#"><i class="dot"></i><span>Contratos</span></a>
        <a href="#"><i class="dot"></i><span>CRM</span></a>
        <a href="#"><i class="dot"></i><span>Financeiro</span></a>
        <a href="#"><i class="dot"></i><span>Comunicações</span></a>
        <a href="#"><i class="dot"></i><span>Automações</span></a>
        <a href="#"><i class="dot"></i><span>Relatórios</span></a>
        <a href="#"><i class="dot"></i><span>Administração</span></a>
        <a href="#"><i class="dot"></i><span>Portal do Cliente</span></a>
        <a href="#"><i class="dot"></i><span>IA Jurídica Assistiva</span></a>
      </nav>
      <div class="side-card">
        <strong>Fila sensível</strong>
        <p>2 checagens de conflito aguardam revisão humana antes de conversão em cliente ativo.</p>
        <button class="btn blue mini" onclick="openDrawer('automationDrawer')">Abrir fila</button>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="icon-btn mobile-menu" onclick="toggleSidebar()" aria-label="Abrir menu">☰</button>
        <div class="search"><span>⌕</span><input id="globalSearch" placeholder="Buscar pessoa, CPF, processo, contrato ou comunicação" oninput="runGlobalSearch(this.value)"></div>
        <div class="top-actions">
          <button class="btn primary" onclick="openDrawer('newPersonDrawer')">+ Novo</button>
          <button class="btn hide-mobile" onclick="toggleTimer()" id="timerBtn">▶ 00:00</button>
          <button class="icon-btn hide-mobile" onclick="openDrawer('notificationDrawer')" title="Notificações">●</button>
          <button class="icon-btn hide-mobile" onclick="openDrawer('automationDrawer')" title="Automações">↻</button>
          <button class="icon-btn hide-mobile" onclick="openDrawer('integrationDrawer')" title="Integrações">◌</button>
          <button class="btn blue" onclick="openDrawer('aiDrawer')">IA</button>
          <div class="avatar">JD</div>
        </div>
      </header>

      <section class="content">
        <div class="breadcrumb"><span>LegalOS</span><span>/</span><span>Pessoas</span><span>/</span><span>Ficha de pessoa física</span></div>

        <section class="header">
          <div class="person-line">
            <div class="person-photo">MC</div>
            <div class="title">
              <h2>Marina Costa Exemplo</h2>
              <p>Pessoa física · Prospect estratégico · Relacionada a Atlas Equipamentos Ltda. · CPF demonstrativo 000.000.000-00</p>
              <div class="badges">
                <span class="badge green">● cadastro validado</span>
                <span class="badge amber">● conflito em revisão</span>
                <span class="badge blue">● origem: indicação</span>
                <span class="badge purple">● LGPD: consentimento parcial</span>
                <span class="badge">responsável: equipe societária demo</span>
              </div>
            </div>
          </div>
          <div class="header-actions">
            <button class="btn primary" onclick="openDrawer('editDrawer')">Editar ficha</button>
            <button class="btn blue" onclick="openConflictWizard()">Checar conflito</button>
            <button class="btn" onclick="openDrawer('taskDrawer')">Nova tarefa</button>
            <button class="btn" onclick="openDrawer('messageDrawer')">Enviar mensagem</button>
            <button class="btn" onclick="openDrawer('documentDrawer')">Adicionar documento</button>
            <button class="btn ghost" onclick="openDrawer('exportDrawer')">Exportar dossiê</button>
          </div>
        </section>

        <section class="layout">
          <div class="panel">
            <div class="tabs" role="tablist">
              <button class="tab active" onclick="setTab('visao', this)">Visão geral</button>
              <button class="tab" onclick="setTab('vinculos', this)">Vínculos</button>
              <button class="tab" onclick="setTab('processos', this)">Processos e contratos</button>
              <button class="tab" onclick="setTab('comunicacoes', this)">Comunicações</button>
              <button class="tab" onclick="setTab('consentimentos', this)">Consentimentos</button>
              <button class="tab" onclick="setTab('auditoria', this)">Auditoria</button>
              <button class="tab" onclick="setTab('estados', this)">Estados da ficha</button>
            </div>

            <div class="panel-body">
              <div id="tab-visao" class="tab-content active">
                <div class="kpis">
                  <div class="kpi"><span>Relacionamentos</span><strong>7</strong><small>3 pessoas jurídicas e 4 contatos</small></div>
                  <div class="kpi"><span>Risco de conflito</span><strong>42%</strong><small>revisão humana pendente</small></div>
                  <div class="kpi"><span>Último contato</span><strong>2d</strong><small>e-mail comercial registrado</small></div>
                  <div class="kpi"><span>Horas vinculadas</span><strong>4,6h</strong><small>pré-atendimento e análise</small></div>
                </div>
                <div class="grid-2">
                  <div class="field-card"><label>Dados cadastrais</label><strong>Marina Costa Exemplo</strong><p>CPF demonstrativo 000.000.000-00 · nascimento não informado · nacionalidade não preenchida · status: prospect qualificado.</p></div>
                  <div class="field-card"><label>Contatos</label><strong>marina.costa@example.test</strong><p>Telefone fictício +55 11 90000-0000 · preferência: e-mail · horário comercial · canal com consentimento parcial.</p></div>
                  <div class="field-card"><label>Papel no escritório</label><strong>Prospect / administradora relacionada</strong><p>Possível decisora em demanda societária e contratual envolvendo grupo econômico demonstrativo.</p></div>
                  <div class="field-card"><label>Tags operacionais</label><div class="chips"><span class="chip">societário</span><span class="chip">contratos</span><span class="chip">alto potencial</span><span class="chip">conflito pendente</span></div></div>
                </div>
                <div class="section-title"><h4>Próximas ações contextuais</h4><button class="btn mini" onclick="openDrawer('taskDrawer')">Criar ação</button></div>
                <div class="timeline">
                  <div class="event"><div class="event-dot">1</div><div><strong>Revisar vínculo com Horizonte Energia Renovável Ltda.</strong><p>IA identificou possível intersecção com parte adversa em consulta anterior. Exige validação humana antes de conversão.</p><small>Fonte: importação CRM demo · auditoria #AUD-2048</small></div></div>
                  <div class="event"><div class="event-dot">2</div><div><strong>Completar consentimento de comunicação</strong><p>Consentimento de e-mail registrado; WhatsApp e portal externo ainda sem autorização expressa.</p><small>Fonte: formulário fictício de pré-atendimento · 20/06/2026 15:42</small></div></div>
                  <div class="event"><div class="event-dot">3</div><div><strong>Preparar ficha para reunião de qualificação</strong><p>Checklist de conflitos, documentos societários e histórico de contatos deve ser consolidado em dossiê.</p><small>Responsável: secretaria demo · vencimento: hoje 17:30</small></div></div>
                </div>
              </div>

              <div id="tab-vinculos" class="tab-content">
                <div class="section-title"><h4>Vínculos relacionais e grupo econômico</h4><button class="btn mini" onclick="openDrawer('linkDrawer')">Adicionar vínculo</button></div>
                <div class="table-wrap"><table class="table"><thead><tr><th>Vínculo</th><th>Tipo</th><th>Papel</th><th>Status</th><th>Fonte</th><th>Ações</th></tr></thead><tbody>
                  <tr><td>Atlas Equipamentos Ltda.</td><td>Pessoa jurídica</td><td>Administradora informada</td><td><span class="badge green">validado</span></td><td>Cadastro manual demo</td><td class="row-actions"><button class="btn mini" onclick="showPreview('Atlas Equipamentos Ltda.', 'Pessoa jurídica demonstrativa com CNPJ 00.000.000/0001-00. Vínculo societário informado em atendimento.')">Preview</button><button class="btn mini" onclick="openDrawer('linkDrawer')">Editar</button></td></tr>
                  <tr><td>Horizonte Energia Renovável Ltda.</td><td>Pessoa jurídica</td><td>Relacionamento comercial</td><td><span class="badge amber">em revisão</span></td><td>Importação CRM</td><td class="row-actions"><button class="btn mini" onclick="showPreview('Horizonte Energia Renovável Ltda.', 'Vínculo com alerta de conflito por proximidade comercial em demanda anterior demonstrativa.')">Preview</button><button class="btn mini" onclick="openConflictWizard()">Conflito</button></td></tr>
                  <tr><td>Rafael Nogueira Demo</td><td>Pessoa física</td><td>Contato operacional</td><td><span class="badge blue">ativo</span></td><td>E-mail recebido</td><td class="row-actions"><button class="btn mini" onclick="showPreview('Rafael Nogueira Demo', 'Contato operacional com e-mail rafael.nogueira@example.test e telefone fictício.')">Preview</button><button class="btn mini" onclick="openDrawer('messageDrawer')">Mensagem</button></td></tr>
                </tbody></table></div>
                <div class="audit-line">▣ <span><b>Ação em lote disponível:</b> selecione vínculos para reclassificar papel, registrar fonte ou submeter à revisão de conflito.</span></div>
              </div>

              <div id="tab-processos" class="tab-content">
                <div class="section-title"><h4>Processos, contratos e oportunidades vinculadas</h4><button class="btn mini" onclick="openDrawer('processDrawer')">Vincular processo</button></div>
                <div class="table-wrap"><table class="table"><thead><tr><th>Objeto</th><th>Área</th><th>Status</th><th>Permissão</th><th>Próximo passo</th><th>Ações</th></tr></thead><tbody>
                  <tr><td>Contrato de fornecimento demo</td><td>Contratos</td><td><span class="badge blue">em análise</span></td><td>Equipe contratos</td><td>Revisar minuta</td><td><button class="btn mini" onclick="showPreview('Contrato de fornecimento demo','Minuta fictícia vinculada à pessoa e ao prospect Atlas Equipamentos Ltda. Sem dados reais.')">Preview</button></td></tr>
                  <tr><td>Consulta societária #PF-2026-018</td><td>Societário</td><td><span class="badge amber">aguardando conflito</span></td><td>Sócios gestores</td><td>Checagem antes de proposta</td><td><button class="btn mini" onclick="openConflictWizard()">Checar</button></td></tr>
                  <tr><td>Oportunidade CRM #OP-044</td><td>CRM</td><td><span class="badge green">qualificada</span></td><td>Comercial</td><td>Agendar reunião</td><td><button class="btn mini" onclick="openDrawer('calendarDrawer')">Agenda</button></td></tr>
                </tbody></table></div>
              </div>

              <div id="tab-comunicacoes" class="tab-content">
                <div class="section-title"><h4>Histórico de comunicações</h4><button class="btn mini" onclick="openDrawer('messageDrawer')">Nova mensagem</button></div>
                <div class="timeline">
                  <div class="event"><div class="event-dot">@</div><div><strong>E-mail recebido: documentos preliminares</strong><p>Mensagem de marina.costa@example.test com anexos demonstrativos. Classificação automática: pré-atendimento societário.</p><small>Fonte: caixa compartilhada demo · status: lido · auditoria #AUD-2053</small></div></div>
                  <div class="event"><div class="event-dot">☎</div><div><strong>Ligação registrada pela secretaria</strong><p>Resumo operacional: solicitou reunião para avaliar reorganização de vínculos contratuais. Sem envio de informação sensível.</p><small>Registro manual · duração: 08min · 19/06/2026 11:20</small></div></div>
                  <div class="event"><div class="event-dot">✉</div><div><strong>Mensagem externa bloqueada</strong><p>Canal WhatsApp não autorizado no consentimento atual. Sistema exige aprovação antes de envio.</p><small>Permissão: pendente · LGPD demo</small></div></div>
                </div>
              </div>

              <div id="tab-consentimentos" class="tab-content">
                <div class="section-title"><h4>Consentimentos e base legal</h4><button class="btn mini" onclick="openDrawer('consentDrawer')">Atualizar consentimento</button></div>
                <div class="grid-2">
                  <div class="field-card"><label>E-mail</label><strong>Autorizado para contato operacional</strong><p>Base: solicitação pré-contratual demonstrativa. Fonte: formulário de entrada.</p></div>
                  <div class="field-card"><label>WhatsApp</label><strong>Pendente</strong><p>Envio externo bloqueado até confirmação humana e registro de autorização.</p></div>
                  <div class="field-card"><label>Portal do cliente</label><strong>Aguardando convite</strong><p>Ativação depende de checagem de conflito e assinatura de termo de uso fictício.</p></div>
                  <div class="field-card"><label>Retenção</label><strong>Pré-atendimento: 180 dias</strong><p>Política interna demonstrativa. Exclusão exige revisão se houver processo vinculado.</p></div>
                </div>
              </div>

              <div id="tab-auditoria" class="tab-content">
                <div class="section-title"><h4>Trilha de auditoria e fontes</h4><button class="btn mini" onclick="openDrawer('auditDrawer')">Ver log completo</button></div>
                <div class="timeline">
                  <div class="event"><div class="event-dot">A</div><div><strong>Ficha criada</strong><p>Origem: importação CRM demonstrativa. Campos sensíveis mascarados automaticamente.</p><small>Usuário: secretaria.demo@test · 18/06/2026 09:14 · IP interno fictício</small></div></div>
                  <div class="event"><div class="event-dot">B</div><div><strong>IA sugeriu alerta de conflito</strong><p>Motivo: correspondência semântica entre vínculo empresarial e parte adversa em consulta demonstrativa.</p><small>Modelo: IA contextual LegalOS demo · confiança 0,72 · revisão humana exigida</small></div></div>
                  <div class="event"><div class="event-dot">C</div><div><strong>Consentimento parcial registrado</strong><p>Autorização para e-mail operacional; canais externos não autorizados.</p><small>Fonte: formulário fictício · hash demonstrativo LGPD-00A1</small></div></div>
                </div>
              </div>

              <div id="tab-estados" class="tab-content">
                <div class="section-title"><h4>Estados intermediários acessíveis</h4><button class="btn mini" onclick="setOperationalState('normal')">Voltar aos dados</button></div>
                <div class="state-grid">
                  <button class="state-card" onclick="setOperationalState('loading')"><strong>Carregando / skeleton</strong><p>Simula consulta à base de pessoas e vínculos.</p></button>
                  <button class="state-card" onclick="setOperationalState('empty')"><strong>Vazio</strong><p>Ficha sem vínculos após criação manual.</p></button>
                  <button class="state-card" onclick="setOperationalState('noResults')"><strong>Filtro sem resultado</strong><p>Nenhum vínculo encontrado para o filtro aplicado.</p></button>
                  <button class="state-card" onclick="setOperationalState('error')"><strong>Erro recuperável</strong><p>Falha de integração com enriquecimento cadastral.</p></button>
                  <button class="state-card" onclick="setOperationalState('pending')"><strong>Integração pendente</strong><p>CPF/CNPJ em fila de enriquecimento.</p></button>
                  <button class="state-card" onclick="setOperationalState('dryrun')"><strong>Dry-run</strong><p>Simula conversão sem alterar cadastro oficial.</p></button>
                  <button class="state-card" onclick="setOperationalState('approval')"><strong>Aguardando aprovação</strong><p>Ação sensível parada para revisão humana.</p></button>
                  <button class="state-card" onclick="setOperationalState('denied')"><strong>Sem permissão</strong><p>Dados financeiros ocultos para perfil atual.</p></button>
                </div>
                <div id="stateOutput" class="field-card" style="margin-top:14px"><label>Estado atual</label><strong>Com dados</strong><p>Ficha operacional carregada com vínculos, histórico, auditoria e ações contextuais.</p></div>
              </div>
            </div>
          </div>

          <aside class="context">
            <div class="panel">
              <div class="panel-head"><div><h3>Resumo de risco</h3><p>Conflitos, prioridade e status de conversão</p></div><span class="badge amber">médio</span></div>
              <div class="panel-body">
                <div class="risk-meter"><span></span></div>
                <div class="list" style="margin-top:12px">
                  <div class="list-item"><strong>Conflito potencial</strong><span>Horizonte Energia Renovável Ltda. aparece em consulta anterior fictícia. Necessária validação por sócio gestor.</span></div>
                  <div class="list-item"><strong>Conversão bloqueada</strong><span>Prospect não pode virar cliente ativo antes do parecer de conflito.</span></div>
                  <div class="list-item"><strong>Prioridade comercial</strong><span>Potencial de contratos recorrentes e reorganização societária demonstrativa.</span></div>
                </div>
              </div>
            </div>

            <div class="ai-card">
              <h4>IA contextual auditável</h4>
              <p>Resumo sugere completar consentimento, revisar vínculo com pessoa jurídica relacionada e checar conflito antes de proposta. Nenhuma alteração será salva sem aprovação humana.</p>
              <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn mini blue" onclick="openDrawer('aiDrawer')">Analisar com IA</button><button class="btn mini" onclick="openModal('humanApprovalModal')">Aprovar recomendação</button></div>
            </div>

            <div class="panel">
              <div class="panel-head"><div><h3>Documentos recentes</h3><p>Fonte e vínculo preservados</p></div><button class="btn mini" onclick="openDrawer('documentDrawer')">+</button></div>
              <div class="panel-body list">
                <div class="list-item"><strong>questionario-pre-atendimento-demo.pdf</strong><span>Fonte: upload manual · vinculado à oportunidade #OP-044</span></div>
                <div class="list-item"><strong>documentos-societarios-demo.zip</strong><span>Status: aguardando classificação · sem dados reais</span></div>
                <div class="list-item"><strong>consentimento-email-demo.html</strong><span>Base: solicitação pré-contratual · retenção 180 dias</span></div>
              </div>
            </div>
          </aside>
        </section>
      </section>
    </main>
  </div>

  <div class="preview" id="previewPanel">
    <div class="preview-head"><strong id="previewTitle">Preview</strong><button class="icon-btn" onclick="closePreview()">×</button></div>
    <div class="preview-body"><p id="previewText" style="color:var(--muted);font-size:13px;line-height:1.5;margin-top:0"></p><div class="audit-line">▣ <span><b>Auditoria:</b> visualização registrada apenas como evento local demonstrativo.</span></div></div>
  </div>

  <div class="drawer" id="editDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Editar ficha da pessoa física</h3><p>Alterações em CPF, papel, risco ou consentimento exigem fonte e motivo.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="form-grid"><div class="input"><label>Nome</label><input value="Marina Costa Exemplo"></div><div class="input"><label>CPF demonstrativo</label><input value="000.000.000-00"></div><div class="input"><label>Papel</label><select><option>Prospect estratégico</option><option>Cliente</option><option>Adverso</option><option>Parceiro</option><option>Contato</option></select></div><div class="input"><label>Responsável</label><select><option>Equipe societária demo</option><option>CRM demo</option><option>Financeiro demo</option></select></div></div><div class="input"><label>Motivo da alteração</label><textarea placeholder="Descreva a fonte e a justificativa da alteração"></textarea></div><div class="confirm-box">Salvar esta edição criará evento de auditoria com usuário, data, campos alterados e fonte informada.</div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Cancelar</button><button class="btn primary" onclick="openModal('humanApprovalModal')">Salvar com auditoria</button></div></section></div>

  <div class="drawer" id="newPersonDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Nova pessoa</h3><p>Crie cadastro manual ou faça enriquecimento demonstrativo antes da conversão.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="form-grid"><div class="input"><label>Tipo</label><select><option>Pessoa física</option><option>Pessoa jurídica</option></select></div><div class="input"><label>Documento</label><input placeholder="000.000.000-00"></div><div class="input"><label>Nome</label><input placeholder="Nome demonstrativo"></div><div class="input"><label>Origem</label><select><option>Indicação</option><option>Site</option><option>Evento</option><option>CRM</option></select></div></div><button class="btn blue" onclick="setDrawerStatus(this,'Pré-checagem concluída: nenhum dado real consultado; CPF/CNPJ permanece demonstrativo.')">Importar/enriquecer CPF/CNPJ</button><div class="audit-line">▣ <span><b>Dry-run:</b> esta ação simula consulta externa e não altera base oficial sem aprovação.</span></div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Fechar</button><button class="btn primary" onclick="openModal('humanApprovalModal')">Criar ficha</button></div></section></div>

  <div class="drawer" id="taskDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Nova tarefa vinculada</h3><p>Tarefa será gravada na ficha, no CRM e na trilha de auditoria.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="input"><label>Título</label><input value="Revisar conflito antes de proposta"></div><div class="form-grid"><div class="input"><label>Responsável</label><select><option>Sócio gestor demo</option><option>Secretaria demo</option></select></div><div class="input"><label>Prazo</label><input type="datetime-local" value="2026-06-22T17:30"></div></div><div class="input"><label>Vínculo</label><select><option>Ficha Marina Costa Exemplo</option><option>Oportunidade CRM #OP-044</option></select></div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Cancelar</button><button class="btn primary" onclick="setDrawerStatus(this,'Tarefa criada em modo demonstrativo e vinculada à ficha com auditoria #AUD-2060.')">Criar tarefa</button></div></section></div>

  <div class="drawer" id="messageDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Enviar mensagem</h3><p>Canal externo exige consentimento válido e revisão de conflito quando aplicável.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="form-grid"><div class="input"><label>Canal</label><select id="channelSelect" onchange="channelCheck()"><option>E-mail autorizado</option><option>WhatsApp pendente</option><option>Portal do cliente pendente</option></select></div><div class="input"><label>Destinatário</label><input value="marina.costa@example.test"></div></div><div id="channelWarning" class="confirm-box hidden">Canal sem consentimento ativo. O envio fica bloqueado até aprovação humana e registro da base legal.</div><div class="input"><label>Mensagem</label><textarea>Olá, Marina. Segue confirmação da reunião demonstrativa e a lista de documentos preliminares fictícios para análise.</textarea></div><div class="audit-line">▣ <span><b>Fonte:</b> comunicação vinculada à ficha e à oportunidade CRM #OP-044.</span></div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Cancelar</button><button class="btn primary" onclick="openModal('humanApprovalModal')">Revisar e enviar</button></div></section></div>

  <div class="drawer" id="documentDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Adicionar documento</h3><p>Classificação, fonte e vínculo são obrigatórios para preservar contexto.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="input"><label>Nome do arquivo</label><input value="documento-demonstrativo.pdf"></div><div class="form-grid"><div class="input"><label>Classificação</label><select><option>Pré-atendimento</option><option>Documento pessoal</option><option>Contrato</option><option>Prova</option></select></div><div class="input"><label>Vínculo</label><select><option>Ficha da pessoa</option><option>Oportunidade CRM #OP-044</option><option>Consulta societária #PF-2026-018</option></select></div></div><button class="btn blue" onclick="setDrawerStatus(this,'Documento analisado em dry-run: classificação sugerida como pré-atendimento, confiança 0,81.')">Classificar com IA</button></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Cancelar</button><button class="btn primary" onclick="openModal('humanApprovalModal')">Salvar documento</button></div></section></div>

  <div class="drawer" id="exportDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Exportar dossiê da pessoa</h3><p>Exportação contém dados pessoais demonstrativos e exige finalidade registrada.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="input"><label>Finalidade</label><select><option>Reunião interna de qualificação</option><option>Conflito de interesses</option><option>Proposta comercial</option></select></div><div class="list-item"><strong>Inclui</strong><span>Dados cadastrais mascarados, vínculos, histórico, documentos, comunicações, consentimentos e auditoria.</span></div><div class="confirm-box">A exportação gera registro de auditoria e marcação de finalidade. Dados financeiros ficam ocultos se o usuário não tiver permissão.</div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Cancelar</button><button class="btn primary" onclick="openModal('humanApprovalModal')">Gerar dossiê</button></div></section></div>

  <div class="drawer" id="aiDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>IA contextual da ficha</h3><p>Análise assistiva, auditável e sem execução automática de atos sensíveis.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="ai-card"><h4>Resumo operacional</h4><p>Prospect qualificado, com vínculo societário informado e alerta médio de conflito. Próximo passo recomendado: revisar relação com Horizonte Energia Renovável Ltda. antes de proposta.</p></div><div class="list"><div class="list-item"><strong>Recomendação 1</strong><span>Solicitar confirmação de papéis e documentos societários demonstrativos.</span></div><div class="list-item"><strong>Recomendação 2</strong><span>Submeter conflito para sócio gestor com fonte da importação CRM.</span></div><div class="list-item"><strong>Recomendação 3</strong><span>Completar consentimento de WhatsApp antes de qualquer comunicação externa.</span></div></div><div class="audit-line">▣ <span><b>Auditável:</b> sugestão gerada por IA contextual demo, confiança 0,74, sem alteração automática.</span></div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Fechar</button><button class="btn primary" onclick="openModal('humanApprovalModal')">Aprovar plano sugerido</button></div></section></div>

  <div class="drawer" id="linkDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Adicionar ou editar vínculo</h3><p>Todo vínculo exige tipo, papel, fonte e status de validação.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="form-grid"><div class="input"><label>Pessoa vinculada</label><input value="Atlas Equipamentos Ltda."></div><div class="input"><label>Tipo</label><select><option>Pessoa jurídica</option><option>Pessoa física</option><option>Grupo econômico</option></select></div><div class="input"><label>Papel</label><select><option>Administradora informada</option><option>Sócia</option><option>Contato</option><option>Adversa</option></select></div><div class="input"><label>Fonte</label><input value="Cadastro manual demo"></div></div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Cancelar</button><button class="btn primary" onclick="setDrawerStatus(this,'Vínculo salvo em modo demonstrativo com revisão de conflito marcada.')">Salvar vínculo</button></div></section></div>

  <div class="drawer" id="processDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Vincular processo ou contrato</h3><p>Vínculo operacional cria permissão, fonte e trilha de auditoria.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="input"><label>Buscar objeto</label><input placeholder="Processo fictício, contrato ou oportunidade"></div><div class="list-item"><strong>Consulta societária #PF-2026-018</strong><span>Status: aguardando conflito · permissão: sócios gestores.</span></div><div class="list-item"><strong>Contrato de fornecimento demo</strong><span>Status: em análise · permissão: equipe contratos.</span></div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Cancelar</button><button class="btn primary" onclick="openModal('humanApprovalModal')">Vincular selecionado</button></div></section></div>

  <div class="drawer" id="calendarDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Novo compromisso</h3><p>Agenda vinculada à pessoa, oportunidade e responsável.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="input"><label>Título</label><input value="Reunião de qualificação com Marina Costa Exemplo"></div><div class="form-grid"><div class="input"><label>Data</label><input type="datetime-local" value="2026-06-23T10:30"></div><div class="input"><label>Participantes</label><input value="marina.costa@example.test; equipe.societaria@test"></div></div><div class="confirm-box">Convite externo só será enviado se consentimento e conflito permitirem.</div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Cancelar</button><button class="btn primary" onclick="setDrawerStatus(this,'Compromisso criado como rascunho; envio externo aguardando aprovação.')">Criar rascunho</button></div></section></div>

  <div class="drawer" id="consentDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Atualizar consentimento</h3><p>Alteração sensível com base legal, canal, fonte e retenção.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="form-grid"><div class="input"><label>E-mail</label><select><option>Autorizado</option><option>Bloqueado</option></select></div><div class="input"><label>WhatsApp</label><select><option>Pendente</option><option>Autorizado</option><option>Bloqueado</option></select></div></div><div class="input"><label>Fonte do consentimento</label><textarea placeholder="Descreva a origem do consentimento"></textarea></div><div class="confirm-box">Sem fonte, o sistema salva apenas como rascunho aguardando aprovação.</div></div><div class="drawer-foot"><button class="btn ghost" onclick="closeDrawers()">Cancelar</button><button class="btn primary" onclick="openModal('humanApprovalModal')">Salvar consentimento</button></div></section></div>

  <div class="drawer" id="auditDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Log completo da ficha</h3><p>Eventos demonstrativos de acesso, alteração, IA e integrações.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="timeline"><div class="event"><div class="event-dot">1</div><div><strong>Acesso à ficha</strong><p>Perfil: advogado demo · permissão: leitura geral.</p><small>22/06/2026 09:05 · AUD-2061</small></div></div><div class="event"><div class="event-dot">2</div><div><strong>Preview de vínculo aberto</strong><p>Objeto: Horizonte Energia Renovável Ltda. · motivo: revisão de conflito.</p><small>22/06/2026 09:06 · AUD-2062</small></div></div><div class="event"><div class="event-dot">3</div><div><strong>Dry-run de exportação iniciado</strong><p>Nenhum arquivo real gerado. Finalidade: reunião interna.</p><small>22/06/2026 09:08 · AUD-2063</small></div></div></div></div><div class="drawer-foot"><button class="btn primary" onclick="closeDrawers()">Concluir</button></div></section></div>

  <div class="drawer" id="notificationDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Notificações da ficha</h3><p>Alertas operacionais com fonte e prioridade.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body list"><div class="list-item"><strong>Conflito pendente</strong><span>Revisão necessária antes de proposta.</span></div><div class="list-item"><strong>Consentimento incompleto</strong><span>WhatsApp bloqueado para comunicação externa.</span></div><div class="list-item"><strong>Documento sem classificação</strong><span>Arquivo demonstrativo aguardando análise.</span></div></div></section></div>

  <div class="drawer" id="automationDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Fila de automações</h3><p>Automações param em pontos sensíveis para confirmação humana.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body list"><div class="list-item"><strong>Checagem de conflito</strong><span>Status: aguardando aprovação · vínculo: Horizonte Energia Renovável Ltda.</span></div><div class="list-item"><strong>Classificação documental</strong><span>Status: dry-run concluído · confiança 0,81.</span></div><div class="list-item"><strong>Convite de portal</strong><span>Status: bloqueado por consentimento pendente.</span></div></div></section></div>

  <div class="drawer" id="integrationDrawer"><div class="scrim" onclick="closeDrawers()"></div><section class="drawer-panel"><div class="drawer-head"><div><h3>Status de integrações</h3><p>Simulação de fontes externas sem consultas reais.</p></div><button class="icon-btn" onclick="closeDrawers()">×</button></div><div class="drawer-body"><div class="list-item"><strong>CRM interno</strong><span>Status: conectado · última sincronização demonstrativa há 12min.</span></div><div class="list-item"><strong>Enriquecimento CPF/CNPJ</strong><span>Status: pendente · consulta real desabilitada neste mockup.</span></div><div class="list-item"><strong>E-mail compartilhado</strong><span>Status: conectado · mensagens classificadas por vínculo.</span></div><button class="btn blue" onclick="setDrawerStatus(this,'Teste de integração executado em modo simulado. Nenhum dado externo foi consultado.')">Testar integração</button></div></section></div>

  <div class="modal-backdrop" id="humanApprovalModal"><div class="modal"><div class="modal-body"><h3>Confirmação humana necessária</h3><p style="color:var(--muted);font-size:13px;line-height:1.5">Esta ação pode alterar cadastro, gerar comunicação externa, registrar consentimento, exportar dossiê ou afetar análise de conflito. Revise fonte, vínculo, permissão e finalidade antes de confirmar.</p><div class="confirm-box">Fonte: ficha Marina Costa Exemplo · Vínculo: oportunidade CRM #OP-044 · Status: aguardando aprovação · Auditoria futura: AUD-20XX.</div><div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px"><button class="btn ghost" onclick="closeModal('humanApprovalModal')">Voltar</button><button class="btn primary" onclick="approveAction()">Confirmar ação</button></div></div></div></div>

  <div class="modal-backdrop" id="conflictModal"><div class="modal"><div class="modal-body"><h3>Wizard de checagem de conflito</h3><p style="color:var(--muted);font-size:13px;line-height:1.5">Resultado preliminar em dry-run. A ficha não será convertida até aprovação de sócio gestor.</p><div class="list"><div class="list-item"><strong>1. Pessoa analisada</strong><span>Marina Costa Exemplo · CPF demonstrativo 000.000.000-00.</span></div><div class="list-item"><strong>2. Vínculos verificados</strong><span>Atlas Equipamentos Ltda.; Horizonte Energia Renovável Ltda.; Rafael Nogueira Demo.</span></div><div class="list-item"><strong>3. Alerta encontrado</strong><span>Horizonte Energia Renovável Ltda. aparece como relacionamento em consulta anterior fictícia.</span></div></div><div class="confirm-box" style="margin-top:12px">Recomendação: manter status “conflito em revisão” e bloquear proposta até parecer interno.</div><div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px"><button class="btn ghost" onclick="closeModal('conflictModal')">Cancelar</button><button class="btn primary" onclick="openModal('humanApprovalModal')">Submeter para aprovação</button></div></div></div></div>

  <div class="toast-area" id="toastArea"></div>

  <script>
    let timerRunning=false, seconds=0, timerInterval=null;
    function toggleSidebar(){document.getElementById('sidebar').classList.toggle('open')}
    function setTab(name, el){document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));el.classList.add('active');document.querySelectorAll('.tab-content').forEach(c=>c.classList.remove('active'));document.getElementById('tab-'+name).classList.add('active')}
    function openDrawer(id){closeDrawers();document.getElementById(id).classList.add('show')}
    function closeDrawers(){document.querySelectorAll('.drawer').forEach(d=>d.classList.remove('show'))}
    function openModal(id){document.querySelectorAll('.modal-backdrop').forEach(m=>m.classList.remove('show'));document.getElementById(id).classList.add('show')}
    function closeModal(id){document.getElementById(id).classList.remove('show')}
    function approveAction(){document.querySelectorAll('.modal-backdrop').forEach(m=>m.classList.remove('show'));notify('Ação confirmada em modo demonstrativo. Auditoria criada com fonte, vínculo e finalidade.')}
    function openConflictWizard(){openModal('conflictModal')}
    function notify(text){const area=document.getElementById('toastArea');const n=document.createElement('div');n.className='notice';n.textContent=text;area.appendChild(n);setTimeout(()=>n.remove(),4200)}
    function setDrawerStatus(btn,text){let box=document.createElement('div');box.className='confirm-box';box.textContent=text;btn.closest('.drawer-body,.drawer-foot').appendChild(box);notify('Estado visual atualizado na ficha demonstrativa.')}
    function channelCheck(){const val=document.getElementById('channelSelect').value;document.getElementById('channelWarning').classList.toggle('hidden', val==='E-mail autorizado')}
    function showPreview(title,text){document.getElementById('previewTitle').textContent=title;document.getElementById('previewText').textContent=text;document.getElementById('previewPanel').classList.add('show')}
    function closePreview(){document.getElementById('previewPanel').classList.remove('show')}
    function runGlobalSearch(value){if(value.length>2){showPreview('Busca global', 'Resultado demonstrativo para “'+value+'”: pessoa física, vínculo empresarial, comunicação e oportunidade CRM localizados.')}}
    function toggleTimer(){timerRunning=!timerRunning;const btn=document.getElementById('timerBtn');if(timerRunning){timerInterval=setInterval(()=>{seconds++;const m=String(Math.floor(seconds/60)).padStart(2,'0');const s=String(seconds%60).padStart(2,'0');btn.textContent='■ '+m+':'+s},1000);notify('Timer iniciado e vinculado à ficha Marina Costa Exemplo.')}else{clearInterval(timerInterval);btn.textContent='▶ '+String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');notify('Timer pausado. Horas permanecem como rascunho até classificação.')}}
    function setOperationalState(state){const out=document.getElementById('stateOutput');const data={normal:['Com dados','Ficha operacional carregada com vínculos, histórico, auditoria e ações contextuais.'],loading:['Carregando / skeleton','Consultando vínculos, comunicações e permissões.'],empty:['Vazio','Ficha recém-criada sem vínculos, documentos ou comunicações.'],noResults:['Filtro sem resultado','Nenhum vínculo encontrado para os filtros aplicados.'],error:['Erro recuperável','Falha simulada no enriquecimento cadastral. Tente novamente ou prossiga com cadastro manual.'],pending:['Integração pendente','Consulta demonstrativa em fila. Nenhum dado externo real foi acessado.'],dryrun:['Dry-run','A simulação mostra impacto em conversão, conflito e consentimento sem salvar alterações.'],approval:['Aguardando aprovação','Ação sensível parada para revisão humana de sócio gestor.'],denied:['Sem permissão','Perfil atual não possui acesso a dados financeiros e anexos restritos.']};out.innerHTML='<label>Estado atual</label><strong>'+data[state][0]+'</strong><p>'+data[state][1]+'</p>';out.classList.toggle('skeleton', state==='loading')}
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawers();document.querySelectorAll('.modal-backdrop').forEach(m=>m.classList.remove('show'));closePreview()}})
  </script>
</body>
</html>
```
