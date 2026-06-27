<!doctype html>
<html lang="pt-BR"> <head> <meta charset="utf-8"> <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"> <meta name="theme-color" content="#09111f"> <title>Atlas Equipamentos Ltda. · Pessoas · LegalOS</title> <style> :root { --bg: #080e18; --bg-2: #0b1321; --surface: #101a2b; --surface-2: #142033; --surface-3: #18263b; --surface-4: #1c2c44; --border: #263750; --border-soft: #1d2b41; --text: #edf3fb; --muted: #91a2b9; --muted-2: #6f829b; --gold: #d2ad62; --gold-soft: rgba(210, 173, 98, .13); --blue: #58a6ff; --blue-soft: rgba(88, 166, 255, .12); --green: #55d39c; --green-soft: rgba(85, 211, 156, .12); --yellow: #f0c566; --yellow-soft: rgba(240, 197, 102, .12); --red: #ff7b87; --red-soft: rgba(255, 123, 135, .12); --purple: #bd9cff; --purple-soft: rgba(189, 156, 255, .12); --shadow: 0 16px 44px rgba(0, 0, 0, .24); --sidebar: 238px; --topbar: 66px; --radius: 13px; --radius-sm: 9px; --transition: 160ms ease; }
* {
  box-sizing: border-box;
}

html {
  color-scheme: dark;
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  overflow-x: hidden;
  background:
    radial-gradient(circle at 82% -10%, rgba(88, 166, 255, .09), transparent 34%),
    radial-gradient(circle at 15% 115%, rgba(210, 173, 98, .05), transparent 36%),
    var(--bg);
  color: var(--text);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 14px;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
}

button,
input,
select,
textarea {
  font: inherit;
}

button {
  color: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
[role="button"] {
  -webkit-tap-highlight-color: transparent;
}

:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}

::selection {
  background: rgba(88, 166, 255, .3);
}

::-webkit-scrollbar {
  width: 9px;
  height: 9px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  border: 2px solid transparent;
  border-radius: 99px;
  background: #32435a;
  background-clip: padding-box;
}

.app-shell {
  min-height: 100vh;
}

.sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 40;
  display: flex;
  width: var(--sidebar);
  flex-direction: column;
  border-right: 1px solid var(--border-soft);
  background: rgba(8, 15, 26, .97);
  backdrop-filter: blur(18px);
}

.brand {
  display: flex;
  height: var(--topbar);
  align-items: center;
  gap: 11px;
  padding: 0 18px;
  border-bottom: 1px solid var(--border-soft);
}

.brand-mark {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border: 1px solid rgba(210, 173, 98, .55);
  border-radius: 10px;
  background: linear-gradient(145deg, rgba(210, 173, 98, .18), rgba(88, 166, 255, .08));
  color: var(--gold);
  font-weight: 800;
  letter-spacing: -.04em;
}

.brand-copy strong {
  display: block;
  font-size: 15px;
  letter-spacing: .01em;
}

.brand-copy span {
  color: var(--muted-2);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: 13px 10px 18px;
}

.nav-label {
  padding: 15px 10px 7px;
  color: #64758c;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .13em;
  text-transform: uppercase;
}

.nav-item {
  position: relative;
  display: flex;
  min-height: 39px;
  align-items: center;
  gap: 11px;
  margin: 2px 0;
  padding: 8px 10px;
  border: 1px solid transparent;
  border-radius: 9px;
  color: #a8b6c9;
  cursor: pointer;
  transition: background var(--transition), color var(--transition), border-color var(--transition);
}

.nav-item:hover {
  border-color: var(--border-soft);
  background: rgba(255, 255, 255, .025);
  color: var(--text);
}

.nav-item.active {
  border-color: rgba(88, 166, 255, .22);
  background: linear-gradient(90deg, rgba(88, 166, 255, .13), rgba(88, 166, 255, .045));
  color: #f4f8fd;
}

.nav-item.active::before {
  position: absolute;
  inset: 8px auto 8px -2px;
  width: 3px;
  border-radius: 99px;
  background: var(--blue);
  content: "";
}

.nav-icon {
  display: grid;
  width: 21px;
  height: 21px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid #31425a;
  border-radius: 6px;
  color: #91a7c2;
  font-size: 10px;
  font-weight: 800;
}

.nav-item.active .nav-icon {
  border-color: rgba(88, 166, 255, .48);
  background: var(--blue-soft);
  color: #9eceff;
}

.nav-text {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  font-size: 13px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav-counter {
  min-width: 20px;
  padding: 2px 6px;
  border-radius: 99px;
  background: #1b2940;
  color: #8fa2ba;
  font-size: 10px;
  font-weight: 800;
  text-align: center;
}

.sidebar-foot {
  padding: 12px;
  border-top: 1px solid var(--border-soft);
}

.capacity {
  padding: 11px;
  border: 1px solid var(--border-soft);
  border-radius: 10px;
  background: rgba(255, 255, 255, .018);
}

.capacity-head {
  display: flex;
  justify-content: space-between;
  color: var(--muted);
  font-size: 11px;
}

.capacity-track {
  height: 5px;
  margin: 8px 0 6px;
  overflow: hidden;
  border-radius: 99px;
  background: #1e2b3f;
}

.capacity-track span {
  display: block;
  width: 72%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--blue), var(--gold));
}

.capacity small {
  color: var(--muted-2);
  font-size: 10px;
}

.workspace {
  min-height: 100vh;
  margin-left: var(--sidebar);
}

.topbar {
  position: fixed;
  inset: 0 0 auto var(--sidebar);
  z-index: 35;
  display: flex;
  height: var(--topbar);
  align-items: center;
  gap: 10px;
  padding: 0 18px;
  border-bottom: 1px solid var(--border-soft);
  background: rgba(9, 16, 27, .92);
  backdrop-filter: blur(18px);
}

.mobile-menu {
  display: none;
}

.top-icon,
.mobile-menu {
  display: grid;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: var(--surface);
  color: #a8b6c8;
  cursor: pointer;
  transition: border-color var(--transition), background var(--transition), color var(--transition);
}

.top-icon:hover,
.mobile-menu:hover {
  border-color: #3a5270;
  background: var(--surface-2);
  color: var(--text);
}

.global-search {
  position: relative;
  min-width: 220px;
  max-width: 560px;
  flex: 1;
}

.global-search input {
  width: 100%;
  height: 38px;
  padding: 0 84px 0 37px;
  border: 1px solid var(--border);
  border-radius: 10px;
  outline: 0;
  background: #0d1726;
  color: var(--text);
  transition: border-color var(--transition), box-shadow var(--transition);
}

.global-search input:focus {
  border-color: rgba(88, 166, 255, .64);
  box-shadow: 0 0 0 3px rgba(88, 166, 255, .1);
}

.search-symbol {
  position: absolute;
  top: 50%;
  left: 13px;
  color: #72849b;
  transform: translateY(-50%);
}

.search-shortcut {
  position: absolute;
  top: 50%;
  right: 9px;
  padding: 3px 7px;
  border: 1px solid #2c3c52;
  border-radius: 6px;
  color: #788ba3;
  font-size: 10px;
  transform: translateY(-50%);
}

.search-results,
.top-menu {
  position: absolute;
  z-index: 70;
  display: none;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: #101a2a;
  box-shadow: var(--shadow);
}

.search-results {
  top: 46px;
  right: 0;
  left: 0;
  max-height: 420px;
}

.search-results.open,
.top-menu.open {
  display: block;
  animation: pop .14s ease-out;
}

@keyframes pop {
  from {
    opacity: 0;
    transform: translateY(-5px) scale(.99);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.search-group-title {
  padding: 10px 12px 6px;
  color: var(--muted-2);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .1em;
  text-transform: uppercase;
}

.search-result {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: 0;
  border-top: 1px solid rgba(38, 55, 80, .55);
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.search-result:hover {
  background: rgba(88, 166, 255, .07);
}

.search-result strong {
  display: block;
  font-size: 12px;
}

.search-result span {
  color: var(--muted);
  font-size: 10px;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 7px;
}

.button {
  display: inline-flex;
  min-height: 36px;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 7px 11px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: var(--surface);
  color: #c4cfdd;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color var(--transition), background var(--transition), color var(--transition), transform var(--transition);
}

.button:hover {
  border-color: #405572;
  background: var(--surface-2);
  color: #fff;
}

.button:active {
  transform: translateY(1px);
}

.button:disabled {
  opacity: .45;
  cursor: not-allowed;
  transform: none;
}

.button.primary {
  border-color: #398dde;
  background: linear-gradient(180deg, #2c88df, #2073c2);
  color: #fff;
  box-shadow: 0 8px 20px rgba(37, 128, 212, .2);
}

.button.primary:hover {
  background: linear-gradient(180deg, #3994e5, #267cca);
}

.button.gold {
  border-color: rgba(210, 173, 98, .45);
  background: var(--gold-soft);
  color: #efd393;
}

.button.danger {
  border-color: rgba(255, 123, 135, .34);
  background: var(--red-soft);
  color: #ff9aa4;
}

.button.ghost {
  border-color: transparent;
  background: transparent;
}

.button.compact {
  min-height: 30px;
  padding: 5px 8px;
  font-size: 11px;
}

.button .button-icon {
  font-size: 14px;
  line-height: 1;
}

.new-wrap,
.menu-wrap {
  position: relative;
}

.top-menu {
  top: calc(100% + 8px);
  right: 0;
  width: 260px;
  padding: 6px;
}

.menu-option {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #c2cedd;
  text-align: left;
  cursor: pointer;
}

.menu-option:hover {
  background: rgba(88, 166, 255, .08);
  color: #fff;
}

.menu-option span:first-child {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border: 1px solid #2d4059;
  border-radius: 6px;
  color: #8fa9c8;
  font-size: 10px;
  font-weight: 900;
}

.menu-option strong {
  display: block;
  font-size: 12px;
}

.menu-option small {
  display: block;
  color: var(--muted-2);
  font-size: 10px;
}

.top-status {
  display: flex;
  min-height: 36px;
  align-items: center;
  gap: 7px;
  padding: 0 10px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: var(--surface);
  color: var(--muted);
  font-size: 11px;
  cursor: pointer;
}

.top-status strong {
  color: #d5dfeb;
  font-variant-numeric: tabular-nums;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  background: var(--green);
  box-shadow: 0 0 0 4px rgba(85, 211, 156, .08);
}

.status-dot.warning {
  background: var(--yellow);
  box-shadow: 0 0 0 4px rgba(240, 197, 102, .08);
}

.notification {
  position: relative;
}

.notification::after {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 6px;
  height: 6px;
  border: 2px solid var(--surface);
  border-radius: 50%;
  background: var(--red);
  content: "";
}

.user-chip {
  display: flex;
  height: 38px;
  align-items: center;
  gap: 8px;
  padding: 3px 9px 3px 4px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  cursor: pointer;
}

.avatar {
  display: grid;
  width: 29px;
  height: 29px;
  place-items: center;
  border-radius: 8px;
  background: linear-gradient(145deg, #294a6f, #24354e);
  color: #dceafb;
  font-size: 10px;
  font-weight: 800;
}

.user-chip strong {
  display: block;
  max-width: 105px;
  overflow: hidden;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-chip small {
  display: block;
  color: var(--muted-2);
  font-size: 9px;
}

.main {
  max-width: 1800px;
  margin: 0 auto;
  padding: calc(var(--topbar) + 18px) 22px 60px;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: var(--muted-2);
  font-size: 11px;
}

.breadcrumb a:hover {
  color: var(--blue);
}

.breadcrumb .current {
  color: #afbdce;
}

.entity-header {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 16px;
  background:
    linear-gradient(135deg, rgba(88, 166, 255, .055), transparent 38%),
    linear-gradient(330deg, rgba(210, 173, 98, .04), transparent 40%),
    var(--surface);
  box-shadow: 0 14px 36px rgba(0, 0, 0, .18);
}

.entity-header::before {
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: linear-gradient(180deg, var(--gold), var(--blue));
  content: "";
}

.entity-main {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 18px 19px 14px;
}

.entity-avatar {
  display: grid;
  width: 53px;
  height: 53px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(210, 173, 98, .36);
  border-radius: 14px;
  background: linear-gradient(145deg, rgba(210, 173, 98, .14), rgba(88, 166, 255, .09));
  color: #ead197;
  font-size: 17px;
  font-weight: 850;
  letter-spacing: -.04em;
}

.entity-copy {
  min-width: 0;
  flex: 1;
}

.entity-title-row {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
}

.entity-title-row h1 {
  margin: 0;
  color: #f5f8fc;
  font-size: clamp(22px, 2.1vw, 30px);
  font-weight: 760;
  letter-spacing: -.035em;
  line-height: 1.15;
}

.demo-label {
  padding: 3px 6px;
  border: 1px solid rgba(189, 156, 255, .32);
  border-radius: 6px;
  background: var(--purple-soft);
  color: #cbb6ff;
  font-size: 9px;
  font-weight: 850;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.entity-subtitle {
  margin: 5px 0 10px;
  color: var(--muted);
  font-size: 12px;
}

.metadata,
.badge-row {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #a7b5c7;
  font-size: 11px;
}

.meta-item::after {
  width: 3px;
  height: 3px;
  margin-left: 3px;
  border-radius: 50%;
  background: #43536a;
  content: "";
}

.meta-item:last-child::after {
  display: none;
}

.meta-item strong {
  color: #d5deea;
  font-weight: 700;
}

.badge-row {
  margin-top: 10px;
}

.badge {
  display: inline-flex;
  min-height: 23px;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border: 1px solid #30415a;
  border-radius: 99px;
  background: rgba(255, 255, 255, .025);
  color: #aebdd0;
  font-size: 10px;
  font-weight: 750;
  white-space: nowrap;
}

.badge.blue {
  border-color: rgba(88, 166, 255, .28);
  background: var(--blue-soft);
  color: #9dceff;
}

.badge.gold {
  border-color: rgba(210, 173, 98, .32);
  background: var(--gold-soft);
  color: #ecd08f;
}

.badge.green {
  border-color: rgba(85, 211, 156, .28);
  background: var(--green-soft);
  color: #82e4b8;
}

.badge.yellow {
  border-color: rgba(240, 197, 102, .32);
  background: var(--yellow-soft);
  color: #f5d583;
}

.badge.red {
  border-color: rgba(255, 123, 135, .32);
  background: var(--red-soft);
  color: #ff9da6;
}

.badge.purple {
  border-color: rgba(189, 156, 255, .32);
  background: var(--purple-soft);
  color: #d1bdff;
}

.entity-origin {
  width: 244px;
  flex: 0 0 auto;
  padding: 11px 12px;
  border: 1px solid var(--border-soft);
  border-radius: 10px;
  background: rgba(4, 9, 16, .24);
}

.origin-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 0;
  color: var(--muted);
  font-size: 10px;
}

.origin-line strong {
  color: #c3cfdd;
  font-weight: 700;
  text-align: right;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 11px 17px 12px;
  border-top: 1px solid var(--border-soft);
  background: rgba(3, 8, 15, .16);
  flex-wrap: wrap;
}

.header-actions .button {
  min-height: 32px;
  padding: 5px 9px;
  font-size: 11px;
}

.action-divider {
  width: 1px;
  height: 23px;
  margin: 0 2px;
  background: var(--border);
}

.operational-ribbon {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 9px;
  margin: 12px 0;
}

.ribbon-item {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 10px;
  padding: 10px 11px;
  border: 1px solid var(--border-soft);
  border-radius: 10px;
  background: rgba(16, 26, 43, .75);
  cursor: pointer;
  transition: border-color var(--transition), background var(--transition);
}

.ribbon-item:hover {
  border-color: #3a4e69;
  background: var(--surface-2);
}

.ribbon-mark {
  display: grid;
  width: 29px;
  height: 29px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 8px;
  background: var(--yellow-soft);
  color: var(--yellow);
  font-size: 11px;
  font-weight: 900;
}

.ribbon-item.blue .ribbon-mark {
  background: var(--blue-soft);
  color: var(--blue);
}

.ribbon-item.red .ribbon-mark {
  background: var(--red-soft);
  color: var(--red);
}

.ribbon-item.purple .ribbon-mark {
  background: var(--purple-soft);
  color: var(--purple);
}

.ribbon-copy {
  min-width: 0;
  flex: 1;
}

.ribbon-copy strong {
  display: block;
  overflow: hidden;
  color: #d9e2ed;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ribbon-copy span {
  display: block;
  overflow: hidden;
  color: var(--muted-2);
  font-size: 9px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tabs-wrap {
  position: sticky;
  top: var(--topbar);
  z-index: 25;
  margin: 0 -2px 12px;
  padding: 0 2px;
  background: linear-gradient(var(--bg) 82%, transparent);
}

.tabs {
  display: flex;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 11px;
  background: rgba(13, 22, 36, .96);
  scrollbar-width: thin;
}

.tab {
  position: relative;
  min-height: 43px;
  flex: 0 0 auto;
  padding: 0 13px;
  border: 0;
  border-right: 1px solid rgba(38, 55, 80, .65);
  background: transparent;
  color: #8fa0b5;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

.tab:hover {
  background: rgba(255, 255, 255, .02);
  color: #d7e0eb;
}

.tab.active {
  background: rgba(88, 166, 255, .08);
  color: #eaf4ff;
}

.tab.active::after {
  position: absolute;
  right: 11px;
  bottom: 0;
  left: 11px;
  height: 2px;
  border-radius: 99px 99px 0 0;
  background: var(--blue);
  content: "";
}

.tab-count {
  margin-left: 5px;
  padding: 1px 5px;
  border-radius: 99px;
  background: #223249;
  color: #91a5bd;
  font-size: 9px;
}

.tab-panel {
  display: none;
  animation: fade .16s ease-out;
}

.tab-panel.active {
  display: block;
}

@keyframes fade {
  from {
    opacity: .5;
    transform: translateY(3px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.section-grid {
  display: grid;
  gap: 11px;
}

.grid-2 {
  grid-template-columns: minmax(0, 1.55fr) minmax(300px, .8fr);
}

.grid-equal {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.grid-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.card {
  min-width: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: rgba(16, 26, 43, .9);
  box-shadow: 0 10px 25px rgba(0, 0, 0, .09);
}

.card-header {
  display: flex;
  min-height: 48px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 13px;
  border-bottom: 1px solid var(--border-soft);
}

.card-title {
  min-width: 0;
}

.card-title h2,
.card-title h3 {
  margin: 0;
  color: #e5ecf5;
  font-size: 13px;
  font-weight: 750;
}

.card-title p {
  margin: 2px 0 0;
  color: var(--muted-2);
  font-size: 9px;
}

.card-body {
  padding: 13px;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 13px;
  border-top: 1px solid var(--border-soft);
  color: var(--muted-2);
  font-size: 9px;
}

.section-toolbar {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.section-toolbar .search-field {
  min-width: 220px;
  flex: 1;
}

.search-field,
.field {
  position: relative;
}

.search-field input,
.field input,
.field select,
.field textarea {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 8px;
  outline: 0;
  background: #0b1523;
  color: #dbe5f1;
  transition: border-color var(--transition), box-shadow var(--transition);
}

.search-field input {
  height: 34px;
  padding: 0 10px 0 30px;
  font-size: 11px;
}

.search-field span {
  position: absolute;
  top: 50%;
  left: 10px;
  color: #6f8299;
  transform: translateY(-50%);
}

.field input,
.field select {
  height: 38px;
  padding: 0 10px;
  font-size: 12px;
}

.field textarea {
  min-height: 92px;
  padding: 9px 10px;
  resize: vertical;
  font-size: 12px;
}

.field input:focus,
.field select:focus,
.field textarea:focus,
.search-field input:focus {
  border-color: rgba(88, 166, 255, .6);
  box-shadow: 0 0 0 3px rgba(88, 166, 255, .08);
}

.field label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
  margin-bottom: 5px;
  color: #9aacbf;
  font-size: 10px;
  font-weight: 700;
}

.field label small {
  color: var(--muted-2);
  font-size: 9px;
  font-weight: 500;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 11px;
}

.field.full {
  grid-column: 1 / -1;
}

.select-compact {
  height: 32px;
  padding: 0 27px 0 9px;
  border: 1px solid var(--border);
  border-radius: 8px;
  outline: 0;
  background: #0d1726;
  color: #aebed0;
  font-size: 10px;
  cursor: pointer;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 9px;
  margin-bottom: 11px;
}

.kpi {
  position: relative;
  min-width: 0;
  min-height: 103px;
  overflow: hidden;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 11px;
  background: linear-gradient(145deg, rgba(19, 31, 50, .96), rgba(13, 23, 38, .96));
  cursor: pointer;
  transition: border-color var(--transition), transform var(--transition);
}

.kpi:hover {
  border-color: #3a506d;
  transform: translateY(-1px);
}

.kpi::after {
  position: absolute;
  right: -18px;
  bottom: -18px;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  background: rgba(88, 166, 255, .045);
  content: "";
}

.kpi-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  color: #899bb1;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .045em;
  text-transform: uppercase;
}

.kpi-mark {
  width: 7px;
  height: 7px;
  border-radius: 99px;
  background: var(--blue);
}

.kpi-mark.green {
  background: var(--green);
}

.kpi-mark.yellow {
  background: var(--yellow);
}

.kpi-mark.red {
  background: var(--red);
}

.kpi-mark.gold {
  background: var(--gold);
}

.kpi-value {
  margin-top: 9px;
  color: #f0f5fb;
  font-size: 23px;
  font-weight: 780;
  letter-spacing: -.04em;
  line-height: 1;
}

.kpi-value.text {
  overflow: hidden;
  font-size: 14px;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.kpi-foot {
  margin-top: 8px;
  overflow: hidden;
  color: #73869e;
  font-size: 9px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.positive {
  color: var(--green);
}

.warning-text {
  color: var(--yellow);
}

.danger-text {
  color: var(--red);
}

.timeline {
  position: relative;
}

.timeline::before {
  position: absolute;
  top: 11px;
  bottom: 12px;
  left: 17px;
  width: 1px;
  background: #2b3b52;
  content: "";
}

.timeline-event {
  position: relative;
  display: grid;
  grid-template-columns: 35px minmax(0, 1fr) auto;
  gap: 10px;
  padding: 8px 0;
}

.event-dot {
  position: relative;
  z-index: 1;
  display: grid;
  width: 27px;
  height: 27px;
  margin-left: 4px;
  place-items: center;
  border: 1px solid #35506f;
  border-radius: 8px;
  background: #142239;
  color: #83baf1;
  font-size: 9px;
  font-weight: 850;
}

.event-dot.gold {
  border-color: rgba(210, 173, 98, .38);
  background: #29251f;
  color: var(--gold);
}

.event-dot.green {
  border-color: rgba(85, 211, 156, .35);
  background: #142a27;
  color: var(--green);
}

.event-dot.purple {
  border-color: rgba(189, 156, 255, .35);
  background: #241f37;
  color: var(--purple);
}

.event-copy {
  min-width: 0;
}

.event-copy strong {
  display: block;
  color: #d7e0eb;
  font-size: 11px;
  font-weight: 700;
}

.event-copy p {
  margin: 2px 0 0;
  color: var(--muted);
  font-size: 10px;
}

.event-copy small {
  display: block;
  margin-top: 3px;
  color: #657991;
  font-size: 9px;
}

.event-time {
  color: #72849a;
  font-size: 9px;
  white-space: nowrap;
}

.ai-panel {
  background:
    linear-gradient(140deg, rgba(189, 156, 255, .065), transparent 48%),
    rgba(16, 26, 43, .92);
}

.ai-header-mark {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #cfbdff;
  font-size: 10px;
  font-weight: 800;
}

.confidence {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 11px;
  padding: 9px 10px;
  border: 1px solid rgba(189, 156, 255, .2);
  border-radius: 9px;
  background: rgba(189, 156, 255, .06);
}

.confidence strong {
  color: #d9cbff;
  font-size: 11px;
}

.confidence-meter {
  display: flex;
  align-items: center;
  gap: 7px;
}

.confidence-track {
  width: 75px;
  height: 5px;
  overflow: hidden;
  border-radius: 99px;
  background: #2b2741;
}

.confidence-track span {
  display: block;
  width: 82%;
  height: 100%;
  border-radius: inherit;
  background: var(--purple);
}

.confidence-meter b {
  color: #d7c8ff;
  font-size: 10px;
}

.ai-summary {
  margin: 0 0 11px;
  color: #b9c5d5;
  font-size: 11px;
  line-height: 1.6;
}

.source-list {
  display: grid;
  gap: 6px;
}

.source-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 9px;
  padding: 7px 8px;
  border: 1px solid var(--border-soft);
  border-radius: 7px;
  background: rgba(4, 9, 16, .17);
  color: #9cadc1;
  font-size: 9px;
}

.source-line strong {
  color: #c9d4e2;
  font-size: 9px;
}

.human-review {
  display: flex;
  gap: 8px;
  margin-top: 10px;
  padding: 9px;
  border: 1px solid rgba(240, 197, 102, .25);
  border-radius: 8px;
  background: var(--yellow-soft);
  color: #dbc58f;
  font-size: 9px;
  line-height: 1.45;
}

.compact-list {
  display: grid;
  gap: 1px;
}

.list-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  min-height: 49px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-soft);
}

.list-row:last-child {
  border-bottom: 0;
}

.list-main {
  min-width: 0;
}

.list-main strong {
  display: block;
  overflow: hidden;
  color: #d5dfeb;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.list-main span {
  display: block;
  margin-top: 2px;
  overflow: hidden;
  color: var(--muted-2);
  font-size: 9px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.list-side {
  color: #9aacbf;
  font-size: 9px;
  text-align: right;
}

.status-center {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.state-tile {
  min-height: 86px;
  padding: 10px;
  border: 1px solid var(--border-soft);
  border-radius: 9px;
  background: rgba(5, 10, 18, .18);
  cursor: pointer;
  transition: border-color var(--transition), background var(--transition);
}

.state-tile:hover {
  border-color: #3c516c;
  background: rgba(255, 255, 255, .02);
}

.state-tile-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
  color: #c7d2e0;
  font-size: 10px;
  font-weight: 700;
}

.state-tile p {
  margin: 6px 0 0;
  color: var(--muted-2);
  font-size: 9px;
  line-height: 1.4;
}

.mini-dot {
  width: 6px;
  height: 6px;
  border-radius: 99px;
  background: var(--green);
}

.mini-dot.warning {
  background: var(--yellow);
}

.mini-dot.red {
  background: var(--red);
}

.mini-dot.purple {
  background: var(--purple);
}

.detail-section {
  margin-bottom: 11px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.detail-section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 9px;
  color: #dce5ef;
  font-size: 11px;
  font-weight: 750;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px 18px;
}

.detail-line {
  display: grid;
  grid-template-columns: minmax(100px, .7fr) minmax(0, 1.3fr);
  gap: 10px;
  min-height: 38px;
  align-items: center;
  border-bottom: 1px solid rgba(38, 55, 80, .58);
}

.detail-line span {
  color: var(--muted-2);
  font-size: 9px;
}

.detail-line strong {
  overflow-wrap: anywhere;
  color: #cbd6e3;
  font-size: 10px;
  font-weight: 650;
  text-align: right;
}

.alert {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 10px;
  padding: 10px 11px;
  border: 1px solid rgba(240, 197, 102, .26);
  border-radius: 9px;
  background: var(--yellow-soft);
  color: #dbc996;
  font-size: 10px;
}

.alert.red {
  border-color: rgba(255, 123, 135, .27);
  background: var(--red-soft);
  color: #efb1b6;
}

.alert.blue {
  border-color: rgba(88, 166, 255, .26);
  background: var(--blue-soft);
  color: #a9ccef;
}

.alert.green {
  border-color: rgba(85, 211, 156, .26);
  background: var(--green-soft);
  color: #a0d9c2;
}

.alert strong {
  display: block;
  margin-bottom: 2px;
  color: inherit;
}

.alert p {
  margin: 0;
  color: inherit;
  opacity: .85;
  font-size: 9px;
}

.table-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px;
  gap: 10px;
}

.table-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 11px;
  background: rgba(16, 26, 43, .9);
}

.table-scroll {
  max-width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  table-layout: auto;
}

th {
  height: 36px;
  padding: 7px 9px;
  border-bottom: 1px solid var(--border);
  background: rgba(5, 10, 18, .25);
  color: #788ba3;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .05em;
  text-align: left;
  text-transform: uppercase;
  white-space: nowrap;
}

td {
  min-height: 45px;
  padding: 8px 9px;
  border-bottom: 1px solid var(--border-soft);
  color: #aebdd0;
  font-size: 10px;
  vertical-align: middle;
}

tbody tr:last-child td {
  border-bottom: 0;
}

tbody tr {
  transition: background var(--transition);
}

tbody tr:hover,
tbody tr.selected {
  background: rgba(88, 166, 255, .045);
}

tbody tr.clickable {
  cursor: pointer;
}

.cell-main {
  display: block;
  color: #d7e0eb;
  font-size: 10px;
  font-weight: 700;
}

.cell-sub {
  display: block;
  margin-top: 2px;
  color: var(--muted-2);
  font-size: 9px;
}

.row-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.row-action {
  display: grid;
  width: 25px;
  height: 25px;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: #111d2e;
  color: #879bb3;
  cursor: pointer;
}

.row-action:hover {
  border-color: #42607f;
  color: #dce9f7;
}

input[type="checkbox"],
input[type="radio"] {
  accent-color: #4599e8;
}

.preview-panel {
  min-width: 0;
  border: 1px solid var(--border);
  border-radius: 11px;
  background: rgba(16, 26, 43, .92);
}

.preview-head {
  padding: 12px;
  border-bottom: 1px solid var(--border-soft);
}

.preview-head small {
  display: block;
  color: var(--muted-2);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .07em;
  text-transform: uppercase;
}

.preview-head h3 {
  margin: 4px 0 0;
  color: #e1e8f1;
  font-size: 13px;
}

.preview-body {
  padding: 12px;
}

.preview-stat {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 0;
  border-bottom: 1px solid var(--border-soft);
}

.preview-stat:last-child {
  border-bottom: 0;
}

.preview-stat span {
  color: var(--muted-2);
  font-size: 9px;
}

.preview-stat strong {
  max-width: 62%;
  overflow-wrap: anywhere;
  color: #c6d2e1;
  font-size: 9px;
  font-weight: 700;
  text-align: right;
}

.preview-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  margin-top: 11px;
}

.batch-bar {
  display: none;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
  padding: 8px 10px;
  border: 1px solid rgba(88, 166, 255, .27);
  border-radius: 9px;
  background: var(--blue-soft);
}

.batch-bar.visible {
  display: flex;
}

.batch-bar strong {
  color: #bcdcff;
  font-size: 10px;
}

.relationship-layout {
  display: grid;
  grid-template-columns: minmax(520px, 1fr) 320px;
  gap: 10px;
}

.relationship-map {
  position: relative;
  min-height: 470px;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 12px;
  background:
    linear-gradient(rgba(38, 55, 80, .13) 1px, transparent 1px),
    linear-gradient(90deg, rgba(38, 55, 80, .13) 1px, transparent 1px),
    radial-gradient(circle at 50% 50%, rgba(88, 166, 255, .06), transparent 42%),
    #0e1828;
  background-size: 25px 25px, 25px 25px, auto, auto;
}

.relationship-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.relationship-lines line {
  stroke: #405472;
  stroke-width: 1.25;
  stroke-dasharray: 4 4;
}

.relationship-node {
  position: absolute;
  z-index: 2;
  width: 142px;
  padding: 9px;
  border: 1px solid #385271;
  border-radius: 10px;
  background: rgba(18, 31, 50, .97);
  box-shadow: 0 8px 22px rgba(0, 0, 0, .18);
  cursor: pointer;
  transform: translate(-50%, -50%);
  transition: border-color var(--transition), transform var(--transition);
}

.relationship-node:hover,
.relationship-node.active {
  border-color: var(--blue);
  transform: translate(-50%, -50%) scale(1.025);
}

.relationship-node.central {
  width: 176px;
  border-color: rgba(210, 173, 98, .55);
  background: linear-gradient(145deg, #1c2738, #172338);
}

.relationship-node strong {
  display: block;
  overflow: hidden;
  color: #dbe4ef;
  font-size: 10px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.relationship-node span {
  display: block;
  margin-top: 3px;
  color: var(--muted-2);
  font-size: 8px;
}

.node-atlas {
  top: 50%;
  left: 50%;
}

.node-marina {
  top: 17%;
  left: 27%;
}

.node-horizonte {
  top: 17%;
  left: 72%;
}

.node-adverso {
  top: 52%;
  left: 83%;
}

.node-parceiro {
  top: 84%;
  left: 73%;
}

.node-processo {
  top: 84%;
  left: 28%;
}

.node-contrato {
  top: 52%;
  left: 15%;
}

.relationship-mobile-list {
  display: none;
}

.demand-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  padding: 11px;
  border: 1px solid var(--border-soft);
  border-radius: 9px;
  background: rgba(5, 10, 18, .15);
}

.demand-card + .demand-card {
  margin-top: 8px;
}

.demand-card h3 {
  margin: 0;
  color: #d7e1ec;
  font-size: 11px;
}

.demand-card p {
  margin: 4px 0 7px;
  color: var(--muted);
  font-size: 9px;
}

.demand-meta {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
}

.demand-side {
  min-width: 110px;
  color: var(--muted-2);
  font-size: 9px;
  text-align: right;
}

.demand-side strong {
  display: block;
  margin-bottom: 4px;
  color: #d0dbe7;
  font-size: 10px;
}

.subtabs {
  display: flex;
  gap: 4px;
  margin-bottom: 10px;
  padding: 3px;
  overflow-x: auto;
  border: 1px solid var(--border-soft);
  border-radius: 9px;
  background: #0d1726;
}

.subtab {
  min-height: 29px;
  padding: 4px 9px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #8093ab;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

.subtab.active {
  background: #1c2b41;
  color: #dce8f5;
}

.subpanel {
  display: none;
}

.subpanel.active {
  display: block;
}

.permission-lock {
  display: grid;
  min-height: 320px;
  place-items: center;
  padding: 28px;
  text-align: center;
}

.lock-symbol {
  display: grid;
  width: 48px;
  height: 48px;
  margin: 0 auto 12px;
  place-items: center;
  border: 1px solid rgba(255, 123, 135, .28);
  border-radius: 13px;
  background: var(--red-soft);
  color: var(--red);
  font-size: 17px;
  font-weight: 900;
}

.permission-lock h2 {
  margin: 0 0 6px;
  font-size: 15px;
}

.permission-lock p {
  max-width: 480px;
  margin: 0 auto 14px;
  color: var(--muted);
  font-size: 10px;
  line-height: 1.55;
}

.finance-content {
  display: none;
}

.finance-content.visible {
  display: block;
}

.permission-lock.hidden {
  display: none;
}

.finance-kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 9px;
  margin-bottom: 10px;
}

.finance-kpi {
  padding: 11px;
  border: 1px solid var(--border-soft);
  border-radius: 9px;
  background: rgba(5, 10, 18, .17);
}

.finance-kpi span {
  color: var(--muted-2);
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
}

.finance-kpi strong {
  display: block;
  margin-top: 6px;
  color: #e4ebf4;
  font-size: 17px;
}

.activity-board {
  display: grid;
  grid-template-columns: repeat(3, minmax(240px, 1fr));
  gap: 9px;
  overflow-x: auto;
}

.activity-column {
  min-width: 240px;
  padding: 9px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: rgba(12, 21, 35, .75);
}

.activity-column-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  color: #bcc9d8;
  font-size: 10px;
  font-weight: 750;
}

.activity-item {
  margin-bottom: 7px;
  padding: 9px;
  border: 1px solid var(--border-soft);
  border-radius: 8px;
  background: var(--surface);
}

.activity-item:last-child {
  margin-bottom: 0;
}

.activity-item strong {
  display: block;
  color: #d2dce8;
  font-size: 10px;
}

.activity-item p {
  margin: 4px 0 7px;
  color: var(--muted);
  font-size: 9px;
}

.audit-timeline {
  position: relative;
}

.audit-entry {
  display: grid;
  grid-template-columns: 145px 34px minmax(0, 1fr) 120px;
  gap: 10px;
  padding: 11px 0;
  border-bottom: 1px solid var(--border-soft);
}

.audit-entry:last-child {
  border-bottom: 0;
}

.audit-time {
  color: #7e91a9;
  font-size: 9px;
}

.audit-icon {
  display: grid;
  width: 27px;
  height: 27px;
  place-items: center;
  border: 1px solid #344a67;
  border-radius: 8px;
  background: #142237;
  color: #8ebdea;
  font-size: 8px;
  font-weight: 900;
}

.audit-copy strong {
  display: block;
  color: #d2dce8;
  font-size: 10px;
}

.audit-copy p {
  margin: 3px 0 0;
  color: var(--muted);
  font-size: 9px;
}

.audit-origin {
  color: #72859d;
  font-size: 9px;
  text-align: right;
}

.empty-state,
.error-state {
  display: none;
  min-height: 230px;
  place-items: center;
  padding: 25px;
  text-align: center;
}

.empty-state.visible,
.error-state.visible {
  display: grid;
}

.empty-state-symbol,
.error-state-symbol {
  display: grid;
  width: 42px;
  height: 42px;
  margin: 0 auto 10px;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: #111d2e;
  color: #8295ad;
  font-size: 15px;
  font-weight: 800;
}

.error-state-symbol {
  border-color: rgba(255, 123, 135, .3);
  background: var(--red-soft);
  color: var(--red);
}

.empty-state h3,
.error-state h3 {
  margin: 0 0 5px;
  font-size: 13px;
}

.empty-state p,
.error-state p {
  max-width: 420px;
  margin: 0 auto 11px;
  color: var(--muted);
  font-size: 10px;
}

.skeleton-overlay {
  position: fixed;
  inset: var(--topbar) 0 0 var(--sidebar);
  z-index: 80;
  display: none;
  overflow: hidden;
  padding: 22px;
  background: var(--bg);
}

.skeleton-overlay.visible {
  display: block;
}

.skeleton-container {
  max-width: 1560px;
  margin: auto;
}

.skeleton-line,
.skeleton-card {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  background: #152238;
}

.skeleton-line::after,
.skeleton-card::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .045), transparent);
  content: "";
  animation: shimmer 1.15s infinite;
  transform: translateX(-100%);
}

@keyframes shimmer {
  to {
    transform: translateX(100%);
  }
}

.skeleton-line {
  height: 12px;
  margin-bottom: 10px;
}

.skeleton-line.sm {
  width: 25%;
}

.skeleton-line.md {
  width: 52%;
}

.skeleton-line.lg {
  width: 78%;
}

.skeleton-hero {
  height: 178px;
  margin: 12px 0;
}

.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 9px;
  margin: 12px 0;
}

.skeleton-card {
  height: 102px;
}

.skeleton-panels {
  display: grid;
  grid-template-columns: 1.6fr .8fr;
  gap: 10px;
}

.skeleton-panels .skeleton-card {
  height: 390px;
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: none;
  background: rgba(2, 6, 12, .7);
  backdrop-filter: blur(3px);
}

.overlay.visible {
  display: block;
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 95;
  display: flex;
  width: min(620px, 94vw);
  height: 100dvh;
  flex-direction: column;
  border-left: 1px solid var(--border);
  background: #0e1828;
  box-shadow: -22px 0 60px rgba(0, 0, 0, .36);
  transform: translateX(102%);
  transition: transform 220ms ease;
}

.drawer.open {
  transform: translateX(0);
}

.drawer-head {
  display: flex;
  min-height: 68px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border-bottom: 1px solid var(--border);
  background: rgba(13, 22, 36, .98);
}

.drawer-title {
  min-width: 0;
}

.drawer-title small {
  display: block;
  color: var(--blue);
  font-size: 9px;
  font-weight: 850;
  letter-spacing: .1em;
  text-transform: uppercase;
}

.drawer-title h2 {
  margin: 3px 0 0;
  overflow: hidden;
  color: #eff4fa;
  font-size: 16px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.drawer-close,
.modal-close {
  display: grid;
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  color: #9dafc3;
  cursor: pointer;
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.drawer-footer {
  display: flex;
  min-height: 65px;
  align-items: center;
  justify-content: space-between;
  gap: 9px;
  padding: 11px 16px;
  border-top: 1px solid var(--border);
  background: #0c1624;
}

.drawer-footer-left,
.drawer-footer-right {
  display: flex;
  align-items: center;
  gap: 7px;
}

.drawer-intro {
  margin-bottom: 13px;
  padding: 11px;
  border: 1px solid var(--border-soft);
  border-radius: 9px;
  background: rgba(88, 166, 255, .045);
  color: #aebed1;
  font-size: 10px;
  line-height: 1.55;
}

.drawer-section {
  margin-bottom: 16px;
}

.drawer-section:last-child {
  margin-bottom: 0;
}

.drawer-section h3 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 9px;
  margin: 0 0 9px;
  color: #dbe4ef;
  font-size: 11px;
}

.trace-card {
  margin-top: 14px;
  padding: 10px;
  border: 1px solid var(--border-soft);
  border-radius: 9px;
  background: rgba(4, 9, 16, .22);
}

.trace-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.trace-item {
  padding: 7px;
  border: 1px solid rgba(38, 55, 80, .68);
  border-radius: 7px;
}

.trace-item span {
  display: block;
  color: var(--muted-2);
  font-size: 8px;
  font-weight: 750;
  letter-spacing: .06em;
  text-transform: uppercase;
}

.trace-item strong {
  display: block;
  margin-top: 3px;
  overflow-wrap: anywhere;
  color: #bac8d8;
  font-size: 9px;
}

.confirmation {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 13px;
  padding: 10px;
  border: 1px solid rgba(240, 197, 102, .23);
  border-radius: 9px;
  background: var(--yellow-soft);
  color: #d8c48f;
  font-size: 9px;
  cursor: pointer;
}

.confirmation input {
  margin: 2px 0 0;
  flex: 0 0 auto;
}

.before-after {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-top: 11px;
}

.change-column {
  padding: 9px;
  border: 1px solid var(--border-soft);
  border-radius: 8px;
  background: rgba(5, 10, 18, .18);
}

.change-column h4 {
  margin: 0 0 8px;
  color: var(--muted);
  font-size: 9px;
  text-transform: uppercase;
}

.change-row {
  margin-bottom: 7px;
}

.change-row:last-child {
  margin-bottom: 0;
}

.change-row span {
  display: block;
  color: var(--muted-2);
  font-size: 8px;
}

.change-row strong {
  display: block;
  margin-top: 2px;
  color: #cbd6e3;
  font-size: 9px;
}

.wizard-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
  margin-bottom: 14px;
}

.wizard-step {
  padding: 7px 5px;
  border: 1px solid var(--border-soft);
  border-radius: 7px;
  color: var(--muted-2);
  font-size: 8px;
  font-weight: 750;
  text-align: center;
}

.wizard-step.active {
  border-color: rgba(88, 166, 255, .45);
  background: var(--blue-soft);
  color: #a8d4ff;
}

.wizard-step.done {
  border-color: rgba(85, 211, 156, .3);
  background: var(--green-soft);
  color: #8ce3ba;
}

.choice-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.choice-card {
  position: relative;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: #111d2e;
  cursor: pointer;
}

.choice-card:hover,
.choice-card.selected {
  border-color: var(--blue);
  background: var(--blue-soft);
}

.choice-card input {
  position: absolute;
  top: 9px;
  right: 9px;
}

.choice-card strong {
  display: block;
  padding-right: 22px;
  color: #d4dfeb;
  font-size: 10px;
}

.choice-card span {
  display: block;
  margin-top: 4px;
  color: var(--muted-2);
  font-size: 9px;
}

.workflow-result {
  display: grid;
  min-height: 470px;
  place-items: center;
  text-align: center;
}

.result-symbol {
  display: grid;
  width: 54px;
  height: 54px;
  margin: 0 auto 13px;
  place-items: center;
  border: 1px solid rgba(85, 211, 156, .35);
  border-radius: 15px;
  background: var(--green-soft);
  color: var(--green);
  font-size: 20px;
  font-weight: 900;
}

.workflow-result h3 {
  margin: 0 0 6px;
  color: #e5edf6;
  font-size: 16px;
}

.workflow-result p {
  max-width: 430px;
  margin: 0 auto 14px;
  color: var(--muted);
  font-size: 10px;
  line-height: 1.55;
}

.result-meta {
  display: grid;
  width: min(100%, 440px);
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
  margin: 0 auto;
  text-align: left;
}

.scan-source {
  display: grid;
  grid-template-columns: 29px minmax(0, 1fr) auto;
  align-items: center;
  gap: 9px;
  padding: 9px;
  border-bottom: 1px solid var(--border-soft);
}

.scan-source:last-child {
  border-bottom: 0;
}

.scan-icon {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border: 1px solid #344966;
  border-radius: 7px;
  background: #142137;
  color: #8eb8e4;
  font-size: 8px;
  font-weight: 850;
}

.scan-copy strong {
  display: block;
  color: #cfd9e5;
  font-size: 10px;
}

.scan-copy span {
  display: block;
  color: var(--muted-2);
  font-size: 8px;
}

.scan-status {
  color: var(--green);
  font-size: 9px;
  font-weight: 750;
}

.conflict-result {
  margin-bottom: 8px;
  padding: 10px;
  border: 1px solid var(--border-soft);
  border-radius: 9px;
  background: rgba(5, 10, 18, .17);
}

.conflict-result.potential {
  border-color: rgba(240, 197, 102, .3);
  background: var(--yellow-soft);
}

.conflict-result-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 9px;
}

.conflict-result-head strong {
  color: #d9e2ec;
  font-size: 10px;
}

.conflict-result p {
  margin: 5px 0 0;
  color: var(--muted);
  font-size: 9px;
}

.decision-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  margin-top: 11px;
}

.decision {
  min-height: 54px;
  padding: 6px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #111d2e;
  color: #9eafc3;
  font-size: 9px;
  font-weight: 750;
  cursor: pointer;
}

.decision:hover,
.decision.selected {
  border-color: var(--blue);
  background: var(--blue-soft);
  color: #c5e2ff;
}

.modal-wrap {
  position: fixed;
  inset: 0;
  z-index: 110;
  display: none;
  place-items: center;
  padding: 16px;
  background: rgba(2, 6, 12, .76);
  backdrop-filter: blur(4px);
}

.modal-wrap.visible {
  display: grid;
}

.modal {
  width: min(620px, 100%);
  max-height: 92dvh;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 15px;
  background: #0f1929;
  box-shadow: var(--shadow);
  animation: modal-in .16s ease-out;
}

@keyframes modal-in {
  from {
    opacity: 0;
    transform: scale(.98) translateY(5px);
  }

  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
}

.modal-head h2 {
  margin: 0;
  font-size: 15px;
}

.modal-head p {
  margin: 3px 0 0;
  color: var(--muted-2);
  font-size: 9px;
}

.modal-body {
  max-height: calc(92dvh - 135px);
  overflow-y: auto;
  padding: 16px;
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 11px 16px;
  border-top: 1px solid var(--border);
}

.scope-list {
  display: grid;
  gap: 7px;
}

.scope-option {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 9px;
  border: 1px solid var(--border-soft);
  border-radius: 8px;
  background: rgba(5, 10, 18, .16);
  cursor: pointer;
}

.scope-option strong {
  display: block;
  color: #ced9e5;
  font-size: 10px;
}

.scope-option span {
  display: block;
  margin-top: 2px;
  color: var(--muted-2);
  font-size: 9px;
}

.mobile-bottom-nav {
  display: none;
}

.sidebar-backdrop {
  position: fixed;
  inset: 0;
  z-index: 39;
  display: none;
  background: rgba(2, 6, 12, .65);
}

.mobile-only {
  display: none;
}

.load-hidden {
  display: none !important;
}

@media (max-width: 1380px) {
  .kpi-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .operational-ribbon {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .top-status.integration-label span,
  .user-chip .user-copy {
    display: none;
  }

  .user-chip {
    padding-right: 4px;
  }
}

@media (max-width: 1120px) {
  :root {
    --sidebar: 74px;
  }

  .brand-copy,
  .nav-text,
  .nav-counter,
  .capacity-head span:first-child,
  .capacity small {
    display: none;
  }

  .brand {
    justify-content: center;
    padding: 0;
  }

  .sidebar-nav {
    padding-right: 9px;
    padding-left: 9px;
  }

  .nav-label {
    height: 22px;
    overflow: hidden;
    padding: 12px 0 0;
    color: transparent;
    text-align: center;
  }

  .nav-label::after {
    color: #56677d;
    content: "•••";
    font-size: 9px;
  }

  .nav-item {
    justify-content: center;
    padding: 8px;
  }

  .nav-icon {
    width: 27px;
    height: 27px;
  }

  .capacity {
    padding: 8px;
  }

  .capacity-head {
    justify-content: center;
  }

  .capacity-track {
    margin-bottom: 0;
  }

  .entity-origin {
    width: 215px;
  }

  .grid-2 {
    grid-template-columns: minmax(0, 1.35fr) minmax(290px, .85fr);
  }

  .relationship-layout {
    grid-template-columns: minmax(480px, 1fr) 290px;
  }

  .table-layout {
    grid-template-columns: minmax(0, 1fr) 280px;
  }
}

@media (max-width: 900px) {
  :root {
    --sidebar: 0px;
    --topbar: 60px;
  }

  body {
    padding-bottom: 64px;
  }

  .sidebar {
    width: 254px;
    transform: translateX(-102%);
    transition: transform 210ms ease;
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .sidebar .brand-copy,
  .sidebar .nav-text,
  .sidebar .nav-counter,
  .sidebar .capacity-head span:first-child,
  .sidebar .capacity small {
    display: block;
  }

  .sidebar .brand {
    justify-content: flex-start;
    padding: 0 18px;
  }

  .sidebar .nav-label {
    height: auto;
    padding: 15px 10px 7px;
    color: #64758c;
    text-align: left;
  }

  .sidebar .nav-label::after {
    display: none;
  }

  .sidebar .nav-item {
    justify-content: flex-start;
    padding: 8px 10px;
  }

  .sidebar .nav-icon {
    width: 21px;
    height: 21px;
  }

  .sidebar-backdrop.visible {
    display: block;
  }

  .workspace {
    margin-left: 0;
  }

  .topbar {
    left: 0;
    padding: 0 12px;
  }

  .mobile-menu {
    display: grid;
  }

  .topbar-actions .integration-label,
  .topbar-actions .automation-status,
  .topbar-actions .notification {
    display: none;
  }

  .entity-main {
    flex-wrap: wrap;
  }

  .entity-origin {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 14px;
  }

  .grid-2,
  .grid-equal,
  .relationship-layout,
  .table-layout {
    grid-template-columns: 1fr;
  }

  .relationship-map {
    display: none;
  }

  .relationship-mobile-list {
    display: grid;
    gap: 7px;
  }

  .preview-panel {
    position: static;
  }

  .kpi-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .grid-3 {
    grid-template-columns: 1fr;
  }

  .status-center {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .mobile-bottom-nav {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 34;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    min-height: 59px;
    padding: 5px 6px max(5px, env(safe-area-inset-bottom));
    border-top: 1px solid var(--border);
    background: rgba(9, 16, 27, .97);
    backdrop-filter: blur(18px);
  }

  .bottom-item {
    display: grid;
    place-items: center;
    gap: 1px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: #788ba3;
    font-size: 8px;
    cursor: pointer;
  }

  .bottom-item span:first-child {
    font-size: 13px;
    font-weight: 800;
  }

  .bottom-item.active {
    background: var(--blue-soft);
    color: #acd5ff;
  }

  .skeleton-overlay {
    left: 0;
  }
}

@media (max-width: 680px) {
  .main {
    padding-right: 11px;
    padding-left: 11px;
  }

  .global-search {
    min-width: 0;
  }

  .global-search input {
    padding-right: 34px;
  }

  .search-shortcut {
    display: none;
  }

  .topbar-actions .new-wrap,
  .topbar-actions .top-ai,
  .topbar-actions .user-chip {
    display: none;
  }

  .entity-main {
    padding: 14px 14px 11px;
  }

  .entity-avatar {
    width: 45px;
    height: 45px;
  }

  .entity-copy {
    min-width: calc(100% - 60px);
  }

  .entity-title-row h1 {
    font-size: 21px;
  }

  .metadata {
    gap: 5px;
  }

  .meta-item {
    font-size: 10px;
  }

  .entity-origin {
    grid-template-columns: 1fr;
  }

  .header-actions {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding: 9px 12px;
  }

  .header-actions .button {
    flex: 0 0 auto;
  }

  .action-divider {
    flex: 0 0 auto;
  }

  .operational-ribbon {
    grid-template-columns: 1fr;
  }

  .tabs-wrap {
    margin-right: -11px;
    margin-left: -11px;
    padding-right: 11px;
    padding-left: 11px;
  }

  .tabs {
    border-radius: 9px;
  }

  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .kpi {
    min-height: 94px;
  }

  .kpi-value {
    font-size: 20px;
  }

  .section-grid,
  .grid-equal {
    grid-template-columns: 1fr;
  }

  .status-center {
    grid-template-columns: 1fr;
  }

  .card-header {
    align-items: flex-start;
  }

  .card-header > .section-toolbar {
    width: 100%;
  }

  .form-grid,
  .detail-grid,
  .trace-grid,
  .before-after,
  .choice-grid,
  .result-meta,
  .finance-kpis {
    grid-template-columns: 1fr;
  }

  .field.full {
    grid-column: auto;
  }

  .section-toolbar {
    align-items: stretch;
  }

  .section-toolbar .search-field {
    min-width: 100%;
  }

  .select-compact,
  .section-toolbar .button {
    flex: 1;
  }

  .table-scroll {
    overflow: visible;
  }

  table.responsive-table,
  table.responsive-table tbody,
  table.responsive-table tr,
  table.responsive-table td {
    display: block;
    width: 100%;
  }

  table.responsive-table thead {
    display: none;
  }

  table.responsive-table tr {
    padding: 8px 10px;
    border-bottom: 1px solid var(--border);
  }

  table.responsive-table tr:last-child {
    border-bottom: 0;
  }

  table.responsive-table td {
    display: flex;
    min-height: 29px;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 5px 0;
    border: 0;
    text-align: right;
  }

  table.responsive-table td::before {
    flex: 0 0 39%;
    color: var(--muted-2);
    content: attr(data-label);
    font-size: 8px;
    font-weight: 800;
    letter-spacing: .04em;
    text-align: left;
    text-transform: uppercase;
  }

  table.responsive-table td[data-label="Selecionar"] {
    display: none;
  }

  table.responsive-table .cell-main,
  table.responsive-table .cell-sub {
    white-space: normal;
  }

  .row-actions {
    justify-content: flex-end;
  }

  .demand-card {
    grid-template-columns: 1fr;
  }

  .demand-side {
    text-align: left;
  }

  .audit-entry {
    grid-template-columns: 27px minmax(0, 1fr);
  }

  .audit-time {
    grid-column: 2;
    grid-row: 1;
  }

  .audit-icon {
    grid-column: 1;
    grid-row: 1 / span 2;
  }

  .audit-copy {
    grid-column: 2;
  }

  .audit-origin {
    display: none;
  }

  .drawer {
    top: auto;
    bottom: 0;
    width: 100%;
    height: min(92dvh, 780px);
    border-top: 1px solid var(--border);
    border-left: 0;
    border-radius: 17px 17px 0 0;
    transform: translateY(102%);
  }

  .drawer.open {
    transform: translateY(0);
  }

  .drawer::before {
    position: absolute;
    top: 6px;
    left: 50%;
    width: 40px;
    height: 4px;
    border-radius: 99px;
    background: #40516a;
    content: "";
    transform: translateX(-50%);
  }

  .drawer-head {
    padding-top: 18px;
  }

  .drawer-footer {
    padding-bottom: max(11px, env(safe-area-inset-bottom));
  }

  .drawer-footer-left {
    display: none;
  }

  .drawer-footer-right {
    width: 100%;
  }

  .drawer-footer-right .button {
    flex: 1;
  }

  .wizard-steps {
    grid-template-columns: repeat(2, 1fr);
  }

  .decision-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .skeleton-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .skeleton-panels {
    grid-template-columns: 1fr;
  }

  .skeleton-panels .skeleton-card:last-child {
    display: none;
  }

  .mobile-only {
    display: inline-flex;
  }
}

@media (max-width: 390px) {
  .main {
    padding-right: 9px;
    padding-left: 9px;
  }

  .entity-title-row h1 {
    font-size: 19px;
  }

  .entity-subtitle {
    font-size: 10px;
  }

  .badge {
    font-size: 9px;
  }

  .kpi-grid {
    gap: 7px;
  }

  .kpi {
    padding: 10px;
  }

  .card-body {
    padding: 11px;
  }

  .topbar {
    gap: 7px;
    padding: 0 9px;
  }

  .top-status {
    padding: 0 8px;
  }
}
</style> </head> <body> <div class="app-shell"> <div class="sidebar-backdrop" id="sidebarBackdrop"></div>
<aside class="sidebar" id="sidebar" aria-label="Navegação principal">
  <div class="brand">
    <div class="brand-mark">L</div>
    <div class="brand-copy">
      <strong>LegalOS</strong>
      <span>Operação jurídica</span>
    </div>
  </div>

  <nav class="sidebar-nav">
    <div class="nav-label">Operação</div>
    <div class="nav-item">
      <span class="nav-icon">IN</span>
      <span class="nav-text">Início</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">PR</span>
      <span class="nav-text">Processos</span>
      <span class="nav-counter">14</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">CO</span>
      <span class="nav-text">Consultivo</span>
      <span class="nav-counter">8</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">AT</span>
      <span class="nav-text">Atividades</span>
      <span class="nav-counter">21</span>
    </div>
    <div class="nav-item active">
      <span class="nav-icon">PE</span>
      <span class="nav-text">Pessoas</span>
      <span class="nav-counter">3</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">DO</span>
      <span class="nav-text">Documentos</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">CT</span>
      <span class="nav-text">Contratos</span>
    </div>

    <div class="nav-label">Relacionamento</div>
    <div class="nav-item">
      <span class="nav-icon">CR</span>
      <span class="nav-text">CRM e propostas</span>
      <span class="nav-counter">6</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">CM</span>
      <span class="nav-text">Comunicações</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">PC</span>
      <span class="nav-text">Portal do cliente</span>
    </div>

    <div class="nav-label">Gestão</div>
    <div class="nav-item">
      <span class="nav-icon">FI</span>
      <span class="nav-text">Financeiro</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">HR</span>
      <span class="nav-text">Horas</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">RL</span>
      <span class="nav-text">Relatórios</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">AU</span>
      <span class="nav-text">Automações</span>
      <span class="nav-counter">2</span>
    </div>
    <div class="nav-item">
      <span class="nav-icon">AD</span>
      <span class="nav-text">Administração</span>
    </div>
  </nav>

  <div class="sidebar-foot">
    <div class="capacity">
      <div class="capacity-head">
        <span>Armazenamento</span>
        <strong>72%</strong>
      </div>
      <div class="capacity-track"><span></span></div>
      <small>Ambiente demonstrativo · dados fictícios</small>
    </div>
  </div>
</aside>

<div class="workspace">
  <header class="topbar">
    <button class="mobile-menu" id="mobileMenu" aria-label="Abrir navegação">☰</button>

    <div class="global-search">
      <span class="search-symbol">⌕</span>
      <input id="globalSearch" type="search" placeholder="Buscar pessoas, processos, contratos ou comandos" autocomplete="off" aria-label="Busca global">
      <span class="search-shortcut">Ctrl K</span>
      <div class="search-results" id="searchResults">
        <div class="search-group-title">Na ficha de Atlas Equipamentos Ltda.</div>
        <button class="search-result" data-switch-tab="processos">
          <span class="nav-icon">PR</span>
          <span><strong>Processos vinculados</strong><span>3 ativos · 1 prazo próximo</span></span>
        </button>
        <button class="search-result" data-switch-tab="contatos">
          <span class="nav-icon">CO</span>
          <span><strong>Marina Costa Exemplo</strong><span>Contato principal · diretora administrativa</span></span>
        </button>
        <button class="search-result" data-switch-tab="contratos">
          <span class="nav-icon">CT</span>
          <span><strong>Contrato mensalista empresarial</strong><span>Vigente · assinatura concluída</span></span>
        </button>
        <button class="search-result" data-action="check-conflict">
          <span class="nav-icon">CF</span>
          <span><strong>Executar checagem de conflito</strong><span>Comando sensível · exige decisão humana</span></span>
        </button>
      </div>
    </div>

    <div class="topbar-actions">
      <div class="new-wrap">
        <button class="button primary" id="newButton"><span class="button-icon">＋</span>Novo</button>
        <div class="top-menu" id="newMenu">
          <button class="menu-option" data-action="new-person">
            <span>PJ</span>
            <span><strong>Nova pessoa</strong><small>Pessoa física ou jurídica</small></span>
          </button>
          <button class="menu-option" data-action="new-process">
            <span>PR</span>
            <span><strong>Novo processo</strong><small>Atlas já preenchida como parte</small></span>
          </button>
          <button class="menu-option" data-action="new-consult">
            <span>CO</span>
            <span><strong>Atendimento consultivo</strong><small>Demanda sem processo judicial</small></span>
          </button>
          <button class="menu-option" data-action="new-task">
            <span>AT</span>
            <span><strong>Nova tarefa</strong><small>Com vínculo e responsável</small></span>
          </button>
          <button class="menu-option" data-action="new-document">
            <span>DO</span>
            <span><strong>Novo documento</strong><small>Adicionar à pasta da pessoa</small></span>
          </button>
        </div>
      </div>

      <button class="top-status automation-status" data-action="automation-queue" aria-label="Fila de automações">
        <span class="status-dot warning"></span>
        <span>Fila</span>
        <strong>2</strong>
      </button>

      <button class="top-status integration-label" data-action="integration-status" aria-label="Status das integrações">
        <span class="status-dot"></span>
        <span>Integrações</span>
        <strong>7/8</strong>
      </button>

      <button class="top-status" id="topTimer" data-action="start-timer">
        <span class="status-dot" id="timerDot"></span>
        <strong id="timerText">00:00:00</strong>
      </button>

      <button class="top-icon notification" data-action="notifications" aria-label="Notificações">○</button>
      <button class="top-icon top-ai" data-action="analyze-ai" aria-label="IA contextual">IA</button>

      <button class="user-chip" data-action="user-menu">
        <span class="avatar">AM</span>
        <span class="user-copy">
          <strong>Ana Martins Demo</strong>
          <small>Advogada responsável</small>
        </span>
      </button>
    </div>
  </header>

  <main class="main" id="mainContent">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="#">Pessoas</a>
      <span>›</span>
      <a href="#">Pessoa jurídica</a>
      <span>›</span>
      <span class="current">Atlas Equipamentos Ltda.</span>
    </nav>

    <section class="entity-header" aria-labelledby="entityTitle">
      <div class="entity-main">
        <div class="entity-avatar">AE</div>

        <div class="entity-copy">
          <div class="entity-title-row">
            <h1 id="entityTitle">Atlas Equipamentos Ltda.</h1>
            <span class="demo-label">Dado demonstrativo</span>
          </div>

          <p class="entity-subtitle">Ficha jurídica empresarial · CRM, relacionamento, conflitos, documentos e operação transversal</p>

          <div class="metadata">
            <span class="meta-item"><strong>Cliente PJ</strong></span>
            <span class="meta-item">CNPJ <strong>00.***.***/0001-00</strong></span>
            <span class="meta-item"><strong>Ativo</strong></span>
            <span class="meta-item">Responsável <strong>Ana Martins Demo</strong></span>
            <span class="meta-item"><strong>São Paulo/SP</strong></span>
            <span class="meta-item">Indústria e fornecimento técnico</span>
          </div>

          <div class="badge-row">
            <span class="badge gold">mensalista</span>
            <span class="badge green">sem conflito ativo</span>
            <span class="badge green">LGPD ok</span>
            <span class="badge yellow">documentos pendentes</span>
            <span class="badge blue">cliente</span>
            <span class="badge">indústria</span>
            <span class="badge">contencioso</span>
            <span class="badge">consultivo</span>
          </div>
        </div>

        <aside class="entity-origin">
          <div class="origin-line"><span>Última atualização</span><strong>19 jun. 2026 · 10:42</strong></div>
          <div class="origin-line"><span>Origem principal</span><strong>Cadastro interno</strong></div>
          <div class="origin-line"><span>Qualidade cadastral</span><strong class="positive">87%</strong></div>
          <div class="origin-line"><span>Registro mestre</span><strong>PES-PJ-00418</strong></div>
          <div class="origin-line"><span>Permissão</span><strong>Operacional ampliada</strong></div>
        </aside>
      </div>

      <div class="header-actions" aria-label="Ações da pessoa jurídica">
        <button class="button primary" data-action="edit"><span class="button-icon">✎</span>Editar</button>
        <button class="button" data-action="new-process"><span class="button-icon">＋</span>Novo processo</button>
        <button class="button" data-action="new-consult">Novo atendimento consultivo</button>
        <button class="button" data-action="new-task">Nova tarefa</button>
        <button class="button" data-action="new-appointment">Novo compromisso</button>
        <button class="button" data-action="new-document">Novo documento</button>

        <span class="action-divider"></span>

        <button class="button" data-action="send-email">Enviar e-mail</button>
        <button class="button" data-action="send-whatsapp">Enviar WhatsApp</button>
        <button class="button gold" data-action="create-proposal">Criar proposta</button>
        <button class="button" data-action="create-contract">Criar contrato</button>
        <button class="button" data-action="open-folder">Abrir pasta</button>

        <span class="action-divider"></span>

        <button class="button danger" data-action="check-conflict">Checar conflito</button>
        <button class="button" data-action="analyze-ai">Analisar com IA</button>
        <button class="button" data-action="start-timer">Iniciar timer</button>
        <button class="button" data-action="export-dossier">Exportar dossiê</button>

        <div class="menu-wrap">
          <button class="button" id="moreButton">Mais ações ···</button>
          <div class="top-menu" id="moreMenu">
            <button class="menu-option" data-action="enrich">
              <span>EN</span>
              <span><strong>Importar ou enriquecer CNPJ</strong><small>Executar dry-run antes da aprovação</small></span>
            </button>
            <button class="menu-option" data-action="request-document">
              <span>SD</span>
              <span><strong>Solicitar documento</strong><small>Checklist e canal auditável</small></span>
            </button>
            <button class="menu-option" data-action="register-consent">
              <span>LG</span>
              <span><strong>Registrar consentimento</strong><small>Canal, escopo e validade</small></span>
            </button>
            <button class="menu-option" data-action="link-process">
              <span>VP</span>
              <span><strong>Vincular processo existente</strong><small>Pesquisa e validação de parte</small></span>
            </button>
            <button class="menu-option" data-action="states-lab">
              <span>ES</span>
              <span><strong>Estados operacionais</strong><small>Carregamento, erro, vazio e permissão</small></span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="operational-ribbon" aria-label="Alertas operacionais">
      <button class="ribbon-item red" data-action="check-conflict">
        <span class="ribbon-mark">CF</span>
        <span class="ribbon-copy">
          <strong>Rechecagem com correspondência potencial</strong>
          <span>Horizonte Energia Renovável Ltda. · aguardando aprovação humana</span>
        </span>
        <span>›</span>
      </button>

      <button class="ribbon-item" data-action="request-document">
        <span class="ribbon-mark">DO</span>
        <span class="ribbon-copy">
          <strong>3 documentos cadastrais pendentes</strong>
          <span>Contrato social atualizado, procuração e comprovante</span>
        </span>
        <span>›</span>
      </button>

      <button class="ribbon-item blue" data-action="enrich">
        <span class="ribbon-mark">EN</span>
        <span class="ribbon-copy">
          <strong>Enriquecimento de CNPJ pendente</strong>
          <span>Integração em modo dry-run · nenhuma alteração aplicada</span>
        </span>
        <span>›</span>
      </button>

      <button class="ribbon-item purple" data-action="analyze-ai">
        <span class="ribbon-mark">IA</span>
        <span class="ribbon-copy">
          <strong>Resumo contextual indexado</strong>
          <span>82% de confiança · 2 lacunas exigem revisão humana</span>
        </span>
        <span>›</span>
      </button>
    </section>

    <div class="tabs-wrap">
      <nav class="tabs" aria-label="Contextos da ficha">
        <button class="tab active" data-tab="resumo">Resumo</button>
        <button class="tab" data-tab="cadastro">Dados cadastrais</button>
        <button class="tab" data-tab="contatos">Contatos <span class="tab-count">4</span></button>
        <button class="tab" data-tab="relacionamentos">Relacionamentos e vínculos <span class="tab-count">7</span></button>
        <button class="tab" data-tab="processos">Processos <span class="tab-count">3</span></button>
        <button class="tab" data-tab="consultivo">Consultivo <span class="tab-count">4</span></button>
        <button class="tab" data-tab="contratos">Contratos <span class="tab-count">2</span></button>
        <button class="tab" data-tab="documentos">Documentos <span class="tab-count">18</span></button>
        <button class="tab" data-tab="comunicacoes">Comunicações <span class="tab-count">26</span></button>
        <button class="tab" data-tab="financeiro">Financeiro</button>
        <button class="tab" data-tab="propostas">Propostas <span class="tab-count">2</span></button>
        <button class="tab" data-tab="atividades">Atividades <span class="tab-count">9</span></button>
        <button class="tab" data-tab="horas">Horas</button>
        <button class="tab" data-tab="procuracoes">Procurações <span class="tab-count">2</span></button>
        <button class="tab" data-tab="lgpd">LGPD e consentimentos</button>
        <button class="tab" data-tab="conflitos">Conflitos e impedimentos</button>
        <button class="tab" data-tab="auditoria">Auditoria</button>
      </nav>
    </div>

    <section class="tab-panel active" id="panel-resumo">
      <div class="kpi-grid">
        <article class="kpi" data-switch-tab="contatos">
          <div class="kpi-label">Relacionamento <span class="kpi-mark green"></span></div>
          <div class="kpi-value text">Saudável</div>
          <div class="kpi-foot">Último contato há 2 dias</div>
        </article>

        <article class="kpi" data-switch-tab="processos">
          <div class="kpi-label">Processos ativos <span class="kpi-mark"></span></div>
          <div class="kpi-value">3</div>
          <div class="kpi-foot">1 prazo nos próximos 7 dias</div>
        </article>

        <article class="kpi" data-switch-tab="consultivo">
          <div class="kpi-label">Demandas consultivas <span class="kpi-mark gold"></span></div>
          <div class="kpi-value">4</div>
          <div class="kpi-foot">2 em revisão interna</div>
        </article>

        <article class="kpi" data-action="request-document">
          <div class="kpi-label">Pendências <span class="kpi-mark yellow"></span></div>
          <div class="kpi-value warning-text">5</div>
          <div class="kpi-foot">3 documentos · 2 aprovações</div>
        </article>

        <article class="kpi" data-switch-tab="contratos">
          <div class="kpi-label">Contratos vigentes <span class="kpi-mark green"></span></div>
          <div class="kpi-value">2</div>
          <div class="kpi-foot">1 revisão em 43 dias</div>
        </article>

        <article class="kpi" data-switch-tab="horas">
          <div class="kpi-label">Horas no mês <span class="kpi-mark"></span></div>
          <div class="kpi-value">18h42</div>
          <div class="kpi-foot">72% em atividades faturáveis</div>
        </article>

        <article class="kpi" data-switch-tab="propostas">
          <div class="kpi-label">Propostas abertas <span class="kpi-mark gold"></span></div>
          <div class="kpi-value">2</div>
          <div class="kpi-foot">1 aguardando retorno do cliente</div>
        </article>

        <article class="kpi" data-switch-tab="financeiro">
          <div class="kpi-label">Financeiro <span class="kpi-mark red"></span></div>
          <div class="kpi-value text">Restrito</div>
          <div class="kpi-foot">Valores dependem de permissão</div>
        </article>

        <article class="kpi" data-action="new-task">
          <div class="kpi-label">Próxima ação <span class="kpi-mark yellow"></span></div>
          <div class="kpi-value text">Revisar minuta</div>
          <div class="kpi-foot">Hoje · 16:00 · Ana Martins Demo</div>
        </article>

        <article class="kpi" data-action="check-conflict">
          <div class="kpi-label">Risco de conflito <span class="kpi-mark yellow"></span></div>
          <div class="kpi-value text warning-text">Potencial</div>
          <div class="kpi-foot">Rechecagem aguardando aprovação</div>
        </article>

        <article class="kpi" data-switch-tab="documentos">
          <div class="kpi-label">Documentos recentes <span class="kpi-mark"></span></div>
          <div class="kpi-value">6</div>
          <div class="kpi-foot">1 sincronização com erro recuperável</div>
        </article>

        <article class="kpi" data-switch-tab="comunicacoes">
          <div class="kpi-label">Comunicações <span class="kpi-mark green"></span></div>
          <div class="kpi-value">26</div>
          <div class="kpi-foot">E-mail, WhatsApp e registros internos</div>
        </article>
      </div>

      <div class="section-grid grid-2">
        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>Linha do tempo recente</h2>
              <p>Eventos transversais preservando fonte, vínculo e responsável</p>
            </div>
            <button class="button compact" data-switch-tab="auditoria">Ver auditoria completa</button>
          </header>

          <div class="card-body">
            <div class="timeline" id="summaryTimeline">
              <div class="timeline-event">
                <span class="event-dot green">EM</span>
                <div class="event-copy">
                  <strong>E-mail recebido e vinculado ao atendimento consultivo</strong>
                  <p>Marina Costa Exemplo enviou comentários sobre a minuta de fornecimento.</p>
                  <small>Fonte: caixa jurídica demonstrativa · vínculo CON-0028 · responsável Ana Martins Demo</small>
                </div>
                <span class="event-time">Hoje · 10:18</span>
              </div>

              <div class="timeline-event">
                <span class="event-dot gold">CF</span>
                <div class="event-copy">
                  <strong>Checagem automática encontrou correspondência potencial</strong>
                  <p>Sem bloqueio vigente. Resultado pendente de decisão humana e justificativa.</p>
                  <small>Fonte: Pessoas, Processos, CRM e Contratos · execução CF-2026-0619-04</small>
                </div>
                <span class="event-time">Hoje · 09:56</span>
              </div>

              <div class="timeline-event">
                <span class="event-dot">DO</span>
                <div class="event-copy">
                  <strong>Documento atualizado para a versão 3</strong>
                  <p>Minuta de contrato de fornecimento técnico · sincronização parcial.</p>
                  <small>Fonte: pasta Atlas / Contratos · responsável Rafael Nogueira Demo</small>
                </div>
                <span class="event-time">Ontem · 17:41</span>
              </div>

              <div class="timeline-event">
                <span class="event-dot purple">IA</span>
                <div class="event-copy">
                  <strong>Resumo contextual reindexado</strong>
                  <p>Foram consideradas 18 fontes permitidas e identificadas 2 lacunas cadastrais.</p>
                  <small>Fonte: índice assistivo LegalOS · revisão humana obrigatória</small>
                </div>
                <span class="event-time">Ontem · 16:23</span>
              </div>

              <div class="timeline-event">
                <span class="event-dot">PR</span>
                <div class="event-copy">
                  <strong>Próximo prazo processual recalculado</strong>
                  <p>Manifestação interna prevista para 25 jun. 2026, com antecedência operacional.</p>
                  <small>Vínculo: processo demonstrativo 0000000-00.2026.0.00.0000</small>
                </div>
                <span class="event-time">17 jun. · 14:08</span>
              </div>

              <div class="timeline-event">
                <span class="event-dot green">LG</span>
                <div class="event-copy">
                  <strong>Preferência de comunicação confirmada</strong>
                  <p>E-mail institucional mantido como canal principal; WhatsApp apenas operacional.</p>
                  <small>Consentimento LGPD-CNS-00144 · validade revisável</small>
                </div>
                <span class="event-time">16 jun. · 11:35</span>
              </div>
            </div>
          </div>
        </article>

        <aside class="card ai-panel">
          <header class="card-header">
            <div class="card-title">
              <h2 class="ai-header-mark">IA contextual auditável</h2>
              <p>Assistência baseada apenas nas fontes permitidas nesta ficha</p>
            </div>
            <button class="button compact" data-action="analyze-ai">Abrir análise</button>
          </header>

          <div class="card-body">
            <div class="confidence">
              <strong>Confiança do resumo</strong>
              <span class="confidence-meter">
                <span class="confidence-track"><span></span></span>
                <b>82%</b>
              </span>
            </div>

            <p class="ai-summary">
              Atlas Equipamentos Ltda. mantém relacionamento mensalista ativo, com operação concentrada em consultivo contratual e três processos vinculados. Há uma correspondência potencial de conflito ainda não decidida, além de três documentos cadastrais pendentes.
            </p>

            <div class="source-list">
              <div class="source-line"><span>Cadastro e vínculos</span><strong>7 registros</strong></div>
              <div class="source-line"><span>Processos permitidos</span><strong>3 registros</strong></div>
              <div class="source-line"><span>Contratos e propostas</span><strong>4 registros</strong></div>
              <div class="source-line"><span>Comunicações indexadas</span><strong>18 registros</strong></div>
              <div class="source-line"><span>Última indexação</span><strong>18 jun. 2026 · 16:23</strong></div>
            </div>

            <div class="human-review">
              <strong>!</strong>
              <span>Esta análise não decide conflito, não altera cadastro e não substitui revisão jurídica. Toda conclusão deve ser validada por pessoa autorizada.</span>
            </div>
          </div>

          <footer class="card-footer">
            <span>Permissão: contexto operacional ampliado</span>
            <span>Modelo assistivo · saída auditável</span>
          </footer>
        </aside>
      </div>

      <div class="section-grid grid-3" style="margin-top:11px">
        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h3>Próximas ações</h3>
              <p>Agenda operacional ligada à pessoa</p>
            </div>
            <button class="button compact" data-action="new-task">Adicionar</button>
          </header>
          <div class="card-body compact-list">
            <div class="list-row">
              <div class="list-main">
                <strong>Revisar minuta de fornecimento</strong>
                <span>Consultivo · Ana Martins Demo</span>
              </div>
              <div class="list-side"><span class="badge yellow">Hoje 16:00</span></div>
            </div>
            <div class="list-row">
              <div class="list-main">
                <strong>Validar documento societário</strong>
                <span>Cadastro · Secretaria</span>
              </div>
              <div class="list-side">20 jun.</div>
            </div>
            <div class="list-row">
              <div class="list-main">
                <strong>Decidir conflito potencial</strong>
                <span>Compliance · sócio aprovador</span>
              </div>
              <div class="list-side"><span class="badge red">Pendente</span></div>
            </div>
          </div>
        </article>

        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h3>Últimas comunicações</h3>
              <p>Canais e vínculos preservados</p>
            </div>
            <button class="button compact" data-switch-tab="comunicacoes">Ver todas</button>
          </header>
          <div class="card-body compact-list">
            <div class="list-row">
              <div class="list-main">
                <strong>Comentários na minuta</strong>
                <span>E-mail · Marina Costa Exemplo</span>
              </div>
              <div class="list-side">Hoje 10:18</div>
            </div>
            <div class="list-row">
              <div class="list-main">
                <strong>Confirmação de reunião</strong>
                <span>WhatsApp demonstrativo · aprovado</span>
              </div>
              <div class="list-side">18 jun.</div>
            </div>
            <div class="list-row">
              <div class="list-main">
                <strong>Solicitação de documentos</strong>
                <span>E-mail · checklist com 3 itens</span>
              </div>
              <div class="list-side">16 jun.</div>
            </div>
          </div>
        </article>

        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h3>Documentos recentes</h3>
              <p>Versão, permissão e sincronização</p>
            </div>
            <button class="button compact" data-action="new-document">Adicionar</button>
          </header>
          <div class="card-body compact-list">
            <div class="list-row">
              <div class="list-main">
                <strong>Minuta de fornecimento técnico</strong>
                <span>v3 · pasta Contratos</span>
              </div>
              <div class="list-side"><span class="badge yellow">sync parcial</span></div>
            </div>
            <div class="list-row">
              <div class="list-main">
                <strong>Contrato social demonstrativo</strong>
                <span>v1 · pasta Cadastro</span>
              </div>
              <div class="list-side"><span class="badge green">íntegro</span></div>
            </div>
            <div class="list-row">
              <div class="list-main">
                <strong>Procuração ad judicia</strong>
                <span>v2 · acesso restrito</span>
              </div>
              <div class="list-side">14 jun.</div>
            </div>
          </div>
        </article>
      </div>

      <article class="card" style="margin-top:11px">
        <header class="card-header">
          <div class="card-title">
            <h3>Central de estados operacionais</h3>
            <p>Cenários intermediários reais desta ficha e seus próximos passos</p>
          </div>
          <button class="button compact" data-action="states-lab">Abrir controles</button>
        </header>
        <div class="card-body status-center">
          <div class="state-tile" data-state-preview="loading">
            <div class="state-tile-head">Carregando ficha <span class="mini-dot"></span></div>
            <p>Skeleton preserva a estrutura antes da resposta do repositório local.</p>
          </div>
          <div class="state-tile" data-action="enrich">
            <div class="state-tile-head">Integração pendente <span class="mini-dot warning"></span></div>
            <p>Enriquecimento de CNPJ em dry-run, sem aplicação automática.</p>
          </div>
          <div class="state-tile" data-action="check-conflict">
            <div class="state-tile-head">Aguardando aprovação <span class="mini-dot warning"></span></div>
            <p>Correspondência potencial depende de decisão e justificativa humana.</p>
          </div>
          <div class="state-tile" data-switch-tab="financeiro">
            <div class="state-tile-head">Sem permissão <span class="mini-dot red"></span></div>
            <p>Valores financeiros ficam mascarados até validação de perfil.</p>
          </div>
          <div class="state-tile" data-action="request-document">
            <div class="state-tile-head">Cadastro incompleto <span class="mini-dot warning"></span></div>
            <p>Três documentos necessários para elevar a qualidade cadastral.</p>
          </div>
          <div class="state-tile" data-switch-tab="documentos">
            <div class="state-tile-head">Erro recuperável <span class="mini-dot red"></span></div>
            <p>Uma sincronização falhou; o arquivo local permanece preservado.</p>
          </div>
          <div class="state-tile" data-state-preview="empty">
            <div class="state-tile-head">Filtro sem resultado <span class="mini-dot"></span></div>
            <p>Exibe critérios usados e permite limpar o filtro sem perder contexto.</p>
          </div>
          <div class="state-tile" data-action="enrich">
            <div class="state-tile-head">Dry-run disponível <span class="mini-dot purple"></span></div>
            <p>Compara antes e depois, fontes e divergências antes da aprovação.</p>
          </div>
        </div>
      </article>
    </section>

    <section class="tab-panel" id="panel-cadastro">
      <div class="alert">
        <strong>!</strong>
        <div>
          <strong>Possível duplicidade cadastral controlada</strong>
          <p>Um registro arquivado compartilha parte do nome empresarial e telefone. O CNPJ demonstrativo não coincide integralmente. Mesclagem exige revisão e auditoria.</p>
        </div>
        <button class="button compact" data-action="duplicate-review">Revisar</button>
      </div>

      <div class="section-grid grid-equal">
        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>Identificação</h2>
              <p>Dados mestres da pessoa jurídica</p>
            </div>
            <button class="button compact" data-action="edit">Editar dados</button>
          </header>
          <div class="card-body">
            <div class="detail-grid">
              <div class="detail-line"><span>Razão social</span><strong>Atlas Equipamentos Ltda.</strong></div>
              <div class="detail-line"><span>Nome de relacionamento</span><strong>Atlas Equipamentos</strong></div>
              <div class="detail-line"><span>Tipo de pessoa</span><strong>Pessoa jurídica</strong></div>
              <div class="detail-line"><span>Papel no escritório</span><strong>Cliente PJ</strong></div>
              <div class="detail-line"><span>Status</span><strong><span class="badge green">Ativo</span></strong></div>
              <div class="detail-line"><span>Segmento</span><strong>Indústria e fornecimento técnico</strong></div>
              <div class="detail-line"><span>Origem comercial</span><strong>Indicação de parceiro</strong></div>
              <div class="detail-line"><span>Data de entrada</span><strong>12 fev. 2025</strong></div>
            </div>
          </div>
        </article>

        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>Documentos cadastrais</h2>
              <p>Alterações exigem motivo e registro de auditoria</p>
            </div>
            <button class="button compact" data-action="enrich">Enriquecer CNPJ</button>
          </header>
          <div class="card-body">
            <div class="detail-grid">
              <div class="detail-line"><span>CNPJ demonstrativo</span><strong>00.000.000/0001-00</strong></div>
              <div class="detail-line"><span>Inscrição estadual</span><strong>000.000.000.000</strong></div>
              <div class="detail-line"><span>Registro mestre</span><strong>PES-PJ-00418</strong></div>
              <div class="detail-line"><span>Validação formal</span><strong><span class="badge yellow">Parcial</span></strong></div>
              <div class="detail-line"><span>Última conferência</span><strong>14 jun. 2026</strong></div>
              <div class="detail-line"><span>Responsável</span><strong>Secretaria demonstrativa</strong></div>
            </div>
          </div>
        </article>

        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>Endereço</h2>
              <p>Endereço demonstrativo, sem dado real</p>
            </div>
          </header>
          <div class="card-body">
            <div class="detail-grid">
              <div class="detail-line"><span>Logradouro</span><strong>Avenida Exemplo, 1000</strong></div>
              <div class="detail-line"><span>Complemento</span><strong>Conjunto Demonstrativo</strong></div>
              <div class="detail-line"><span>Bairro</span><strong>Distrito Industrial Demo</strong></div>
              <div class="detail-line"><span>Cidade/UF</span><strong>São Paulo/SP</strong></div>
              <div class="detail-line"><span>CEP fictício</span><strong>00000-000</strong></div>
              <div class="detail-line"><span>País</span><strong>Brasil</strong></div>
            </div>
          </div>
        </article>

        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>Contatos institucionais</h2>
              <p>Canais autorizados para relacionamento</p>
            </div>
            <button class="button compact" data-action="send-email">Enviar mensagem</button>
          </header>
          <div class="card-body">
            <div class="detail-grid">
              <div class="detail-line"><span>E-mail jurídico</span><strong>juridico@atlas-demo.test</strong></div>
              <div class="detail-line"><span>Telefone fictício</span><strong>(11) 90000-0000</strong></div>
              <div class="detail-line"><span>Canal preferencial</span><strong>E-mail institucional</strong></div>
              <div class="detail-line"><span>WhatsApp</span><strong>Somente operacional</strong></div>
              <div class="detail-line"><span>Contato principal</span><strong>Marina Costa Exemplo</strong></div>
              <div class="detail-line"><span>Último contato</span><strong>19 jun. 2026 · 10:18</strong></div>
            </div>
          </div>
        </article>

        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>Responsabilidade e classificação</h2>
              <p>Gestão interna e segmentação</p>
            </div>
          </header>
          <div class="card-body">
            <div class="detail-grid">
              <div class="detail-line"><span>Responsável interno</span><strong>Ana Martins Demo</strong></div>
              <div class="detail-line"><span>Equipe de apoio</span><strong>Empresarial · Contratos</strong></div>
              <div class="detail-line"><span>Prioridade</span><strong><span class="badge blue">Estratégica</span></strong></div>
              <div class="detail-line"><span>Modelo comercial</span><strong>Mensalista</strong></div>
              <div class="detail-line"><span>Tags</span><strong>cliente, indústria, consultivo</strong></div>
              <div class="detail-line"><span>Grupo econômico</span><strong>Grupo Atlas Demo</strong></div>
            </div>
          </div>
        </article>

        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>LGPD e observações</h2>
              <p>Base legal, retenção e notas internas</p>
            </div>
            <button class="button compact" data-action="register-consent">Registrar consentimento</button>
          </header>
          <div class="card-body">
            <div class="detail-grid">
              <div class="detail-line"><span>Base legal predominante</span><strong>Execução contratual</strong></div>
              <div class="detail-line"><span>Consentimentos</span><strong><span class="badge green">Regulares</span></strong></div>
              <div class="detail-line"><span>Retenção</span><strong>Política PJ-07</strong></div>
              <div class="detail-line"><span>Responsável LGPD</span><strong>Governança demonstrativa</strong></div>
            </div>
            <div class="alert blue" style="margin:11px 0 0">
              <strong>i</strong>
              <div>
                <strong>Observação interna</strong>
                <p>Contato principal centraliza aprovações administrativas. Não encaminhar valores financeiros sem validar permissão e destinatário.</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="tab-panel" id="panel-contatos">
      <div class="table-layout">
        <div>
          <div class="section-toolbar">
            <div class="search-field">
              <span>⌕</span>
              <input id="contactFilter" type="search" placeholder="Filtrar por nome, papel, e-mail ou consentimento">
            </div>
            <select class="select-compact">
              <option>Todos os papéis</option>
              <option>Representante</option>
              <option>Financeiro</option>
              <option>Técnico</option>
            </select>
            <button class="button primary compact" data-action="new-contact">Novo contato</button>
          </div>

          <div class="batch-bar" id="contactBatch">
            <strong><span id="contactSelectedCount">0</span> contatos selecionados</strong>
            <div>
              <button class="button compact" data-action="batch-task">Criar tarefa</button>
              <button class="button compact" data-action="batch-message">Enviar mensagem</button>
            </div>
          </div>

          <div class="table-card">
            <div class="table-scroll" id="contactTableWrap">
              <table class="responsive-table" id="contactTable">
                <thead>
                  <tr>
                    <th><input type="checkbox" id="selectAllContacts" aria-label="Selecionar todos"></th>
                    <th>Contato</th>
                    <th>Papel</th>
                    <th>Canais</th>
                    <th>Consentimento</th>
                    <th>Último contato</th>
                    <th>Responsável</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="clickable selected contact-row" data-contact="marina" data-search="marina costa exemplo diretora administrativa juridico atlas consentimento válido">
                    <td data-label="Selecionar"><input class="contact-check" type="checkbox" aria-label="Selecionar Marina"></td>
                    <td data-label="Contato">
                      <span class="cell-main">Marina Costa Exemplo</span>
                      <span class="cell-sub">Contato principal · PF vinculada</span>
                    </td>
                    <td data-label="Papel"><span class="badge gold">Diretora administrativa</span></td>
                    <td data-label="Canais">
                      <span class="cell-main">marina@atlas-demo.test</span>
                      <span class="cell-sub">(11) 90000-0001 · WhatsApp</span>
                    </td>
                    <td data-label="Consentimento"><span class="badge green">Válido</span></td>
                    <td data-label="Último contato">Hoje · 10:18</td>
                    <td data-label="Responsável">Ana Martins Demo</td>
                    <td data-label="Ações">
                      <span class="row-actions">
                        <button class="row-action" data-action="edit-contact" title="Editar papel">✎</button>
                        <button class="row-action" data-action="send-whatsapp" title="Enviar mensagem">↗</button>
                        <button class="row-action" data-action="new-task" title="Criar tarefa">＋</button>
                      </span>
                    </td>
                  </tr>

                  <tr class="clickable contact-row" data-contact="rafael" data-search="rafael nogueira demo gerente jurídico e-mail consentimento válido">
                    <td data-label="Selecionar"><input class="contact-check" type="checkbox" aria-label="Selecionar Rafael"></td>
                    <td data-label="Contato">
                      <span class="cell-main">Rafael Nogueira Demo</span>
                      <span class="cell-sub">Contato jurídico secundário</span>
                    </td>
                    <td data-label="Papel"><span class="badge blue">Gerente jurídico</span></td>
                    <td data-label="Canais">
                      <span class="cell-main">rafael@atlas-demo.test</span>
                      <span class="cell-sub">(11) 90000-0002</span>
                    </td>
                    <td data-label="Consentimento"><span class="badge green">Válido</span></td>
                    <td data-label="Último contato">17 jun. 2026</td>
                    <td data-label="Responsável">Ana Martins Demo</td>
                    <td data-label="Ações">
                      <span class="row-actions">
                        <button class="row-action" data-action="edit-contact" title="Editar papel">✎</button>
                        <button class="row-action" data-action="send-email" title="Enviar mensagem">↗</button>
                        <button class="row-action" data-action="new-task" title="Criar tarefa">＋</button>
                      </span>
                    </td>
                  </tr>

                  <tr class="clickable contact-row" data-contact="luciana" data-search="luciana ferraz exemplo contato financeiro consentimento restrito">
                    <td data-label="Selecionar"><input class="contact-check" type="checkbox" aria-label="Selecionar Luciana"></td>
                    <td data-label="Contato">
                      <span class="cell-main">Luciana Ferraz Exemplo</span>
                      <span class="cell-sub">Financeiro e faturamento</span>
                    </td>
                    <td data-label="Papel"><span class="badge">Contato financeiro</span></td>
                    <td data-label="Canais">
                      <span class="cell-main">financeiro@atlas-demo.test</span>
                      <span class="cell-sub">(11) 90000-0003</span>
                    </td>
                    <td data-label="Consentimento"><span class="badge yellow">Escopo restrito</span></td>
                    <td data-label="Último contato">11 jun. 2026</td>
                    <td data-label="Responsável">Equipe financeira</td>
                    <td data-label="Ações">
                      <span class="row-actions">
                        <button class="row-action" data-action="register-consent" title="Registrar consentimento">LG</button>
                        <button class="row-action" data-action="send-email" title="Enviar mensagem">↗</button>
                        <button class="row-action" data-action="new-task" title="Criar tarefa">＋</button>
                      </span>
                    </td>
                  </tr>

                  <tr class="clickable contact-row" data-contact="eduardo" data-search="eduardo lima demonstrativo diretor técnico consentimento pendente">
                    <td data-label="Selecionar"><input class="contact-check" type="checkbox" aria-label="Selecionar Eduardo"></td>
                    <td data-label="Contato">
                      <span class="cell-main">Eduardo Lima Demonstrativo</span>
                      <span class="cell-sub">Interface técnica</span>
                    </td>
                    <td data-label="Papel"><span class="badge">Diretor técnico</span></td>
                    <td data-label="Canais">
                      <span class="cell-main">tecnico@atlas-demo.test</span>
                      <span class="cell-sub">(11) 90000-0004</span>
                    </td>
                    <td data-label="Consentimento"><span class="badge red">Pendente</span></td>
                    <td data-label="Último contato">28 mai. 2026</td>
                    <td data-label="Responsável">Rafael Nogueira Demo</td>
                    <td data-label="Ações">
                      <span class="row-actions">
                        <button class="row-action" data-action="register-consent" title="Registrar consentimento">LG</button>
                        <button class="row-action" data-action="send-email" title="Enviar mensagem">↗</button>
                        <button class="row-action" data-action="new-task" title="Criar tarefa">＋</button>
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="empty-state" id="contactEmpty">
              <div>
                <div class="empty-state-symbol">⌕</div>
                <h3>Nenhum contato corresponde ao filtro</h3>
                <p>Os critérios permanecem visíveis. Limpe a busca para restaurar a lista completa sem perder a ficha.</p>
                <button class="button" data-clear-filter="contactFilter">Limpar filtro</button>
              </div>
            </div>
          </div>
        </div>

        <aside class="preview-panel" id="contactPreview">
          <div class="preview-head">
            <small>Contato selecionado</small>
            <h3>Marina Costa Exemplo</h3>
            <div class="badge-row">
              <span class="badge gold">Principal</span>
              <span class="badge green">Consentimento válido</span>
            </div>
          </div>
          <div class="preview-body">
            <div class="preview-stat"><span>Papel</span><strong>Diretora administrativa</strong></div>
            <div class="preview-stat"><span>E-mail</span><strong>marina@atlas-demo.test</strong></div>
            <div class="preview-stat"><span>Telefone</span><strong>(11) 90000-0001</strong></div>
            <div class="preview-stat"><span>WhatsApp</span><strong>Configurado · aprovação antes do envio</strong></div>
            <div class="preview-stat"><span>Último contato</span><strong>19 jun. 2026 · 10:18</strong></div>
            <div class="preview-stat"><span>Origem do vínculo</span><strong>Cadastro interno · 12 fev. 2025</strong></div>
            <div class="preview-stat"><span>Responsável</span><strong>Ana Martins Demo</strong></div>
            <div class="preview-actions">
              <button class="button compact" data-action="edit-contact">Editar papel</button>
              <button class="button compact" data-action="register-consent">Consentimento</button>
              <button class="button compact" data-action="send-whatsapp">Mensagem</button>
              <button class="button compact" data-action="new-task">Nova tarefa</button>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="tab-panel" id="panel-relacionamentos">
      <div class="section-toolbar">
        <button class="button primary compact" data-action="new-link">Novo vínculo</button>
        <button class="button compact" data-action="relationship-view">Alternar lista/grafo</button>
        <select class="select-compact">
          <option>Todos os vínculos</option>
          <option>Representantes</option>
          <option>Grupo econômico</option>
          <option>Adversos</option>
          <option>Processos e contratos</option>
        </select>
      </div>

      <div class="relationship-layout">
        <div>
          <div class="relationship-map" id="relationshipMap">
            <svg class="relationship-lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
              <line x1="500" y1="300" x2="270" y2="102"></line>
              <line x1="500" y1="300" x2="720" y2="102"></line>
              <line x1="500" y1="300" x2="830" y2="312"></line>
              <line x1="500" y1="300" x2="730" y2="504"></line>
              <line x1="500" y1="300" x2="280" y2="504"></line>
              <line x1="500" y1="300" x2="150" y2="312"></line>
            </svg>

            <button class="relationship-node central node-atlas active" data-link="atlas">
              <strong>Atlas Equipamentos Ltda.</strong>
              <span>Pessoa central · Cliente PJ</span>
            </button>

            <button class="relationship-node node-marina" data-link="marina">
              <strong>Marina Costa Exemplo</strong>
              <span>Representante · contato principal</span>
            </button>

            <button class="relationship-node node-horizonte" data-link="horizonte">
              <strong>Horizonte Energia Renovável Ltda.</strong>
              <span>Coligada informada · confiança 72%</span>
            </button>

            <button class="relationship-node node-adverso" data-link="adverso">
              <strong>Vértice Componentes Demo</strong>
              <span>Adverso conhecido · processo vinculado</span>
            </button>

            <button class="relationship-node node-parceiro" data-link="parceiro">
              <strong>Nexo Consultoria Exemplo</strong>
              <span>Parceiro comercial</span>
            </button>

            <button class="relationship-node node-processo" data-link="processo">
              <strong>Processo DEM-00031</strong>
              <span>Autora · contencioso contratual</span>
            </button>

            <button class="relationship-node node-contrato" data-link="contrato">
              <strong>Contrato CT-2025-014</strong>
              <span>Mensalista · vigente</span>
            </button>
          </div>

          <div class="relationship-mobile-list">
            <button class="relationship-node" style="position:static;width:100%;transform:none" data-link="marina">
              <strong>Marina Costa Exemplo</strong>
              <span>Representante · contato principal</span>
            </button>
            <button class="relationship-node" style="position:static;width:100%;transform:none" data-link="horizonte">
              <strong>Horizonte Energia Renovável Ltda.</strong>
              <span>Coligada informada · confiança 72%</span>
            </button>
            <button class="relationship-node" style="position:static;width:100%;transform:none" data-link="adverso">
              <strong>Vértice Componentes Demo</strong>
              <span>Adverso conhecido · processo vinculado</span>
            </button>
            <button class="relationship-node" style="position:static;width:100%;transform:none" data-link="parceiro">
              <strong>Nexo Consultoria Exemplo</strong>
              <span>Parceiro comercial</span>
            </button>
            <button class="relationship-node" style="position:static;width:100%;transform:none" data-link="processo">
              <strong>Processo DEM-00031</strong>
              <span>Autora · contencioso contratual</span>
            </button>
            <button class="relationship-node" style="position:static;width:100%;transform:none" data-link="contrato">
              <strong>Contrato CT-2025-014</strong>
              <span>Mensalista · vigente</span>
            </button>
          </div>
        </div>

        <aside class="preview-panel" id="relationshipPreview">
          <div class="preview-head">
            <small>Detalhe do vínculo</small>
            <h3>Atlas Equipamentos Ltda.</h3>
            <div class="badge-row">
              <span class="badge blue">Pessoa central</span>
              <span class="badge green">Ativa</span>
            </div>
          </div>
          <div class="preview-body">
            <div class="preview-stat"><span>Tipo de vínculo</span><strong>Registro mestre</strong></div>
            <div class="preview-stat"><span>Origem</span><strong>Cadastro interno</strong></div>
            <div class="preview-stat"><span>Fonte</span><strong>Pessoas · PES-PJ-00418</strong></div>
            <div class="preview-stat"><span>Data</span><strong>12 fev. 2025</strong></div>
            <div class="preview-stat"><span>Responsável</span><strong>Ana Martins Demo</strong></div>
            <div class="preview-stat"><span>Confiança</span><strong>100% · dado mestre</strong></div>
            <div class="preview-stat"><span>Auditoria</span><strong>6 eventos registrados</strong></div>
            <div class="preview-actions">
              <button class="button compact" data-action="edit-link">Editar vínculo</button>
              <button class="button compact" data-action="check-conflict">Checar conflito</button>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="tab-panel" id="panel-processos">
      <div class="section-toolbar">
        <div class="search-field">
          <span>⌕</span>
          <input id="processFilter" type="search" placeholder="Filtrar por CNJ fictício, núcleo, adverso, fase ou responsável">
        </div>
        <select class="select-compact" id="processStatusFilter">
          <option value="">Todos os status</option>
          <option value="ativo">Ativos</option>
          <option value="suspenso">Suspensos</option>
          <option value="encerrado">Encerrados</option>
        </select>
        <button class="button primary compact" data-action="new-process">Novo processo vinculado</button>
        <button class="button compact" data-action="link-process">Vincular processo existente</button>
        <button class="button compact" data-switch-tab="relacionamentos">Ver árvore</button>
      </div>

      <div class="batch-bar" id="processBatch">
        <strong><span id="processSelectedCount">0</span> processos selecionados</strong>
        <div>
          <button class="button compact" data-action="batch-task">Criar tarefa</button>
          <button class="button compact" data-action="batch-export">Exportar seleção</button>
        </div>
      </div>

      <div class="table-layout">
        <div class="table-card">
          <div class="table-scroll" id="processTableWrap">
            <table class="responsive-table" id="processTable">
              <thead>
                <tr>
                  <th><input type="checkbox" id="selectAllProcesses" aria-label="Selecionar todos"></th>
                  <th>Processo / núcleo</th>
                  <th>Posição</th>
                  <th>Adverso</th>
                  <th>Tribunal</th>
                  <th>Fase</th>
                  <th>Próximo prazo</th>
                  <th>Risco</th>
                  <th>Responsável</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                <tr class="clickable selected process-row" data-process="p1" data-status="ativo" data-search="0000000-00.2026.0.00.0000 fornecimento técnico autora vértice componentes demo tribunal demonstrativo conhecimento ana martins">
                  <td data-label="Selecionar"><input class="process-check" type="checkbox" aria-label="Selecionar processo 1"></td>
                  <td data-label="Processo / núcleo">
                    <span class="cell-main">0000000-00.2026.0.00.0000</span>
                    <span class="cell-sub">DEM-00031 · Fornecimento técnico</span>
                  </td>
                  <td data-label="Posição"><span class="badge blue">Autora</span></td>
                  <td data-label="Adverso">Vértice Componentes Demo</td>
                  <td data-label="Tribunal">Tribunal demonstrativo/SP</td>
                  <td data-label="Fase">Conhecimento</td>
                  <td data-label="Próximo prazo"><span class="badge yellow">25 jun. 2026</span></td>
                  <td data-label="Risco"><span class="badge yellow">Médio</span></td>
                  <td data-label="Responsável">Ana Martins Demo</td>
                  <td data-label="Ações">
                    <span class="row-actions">
                      <button class="row-action" data-action="open-process" title="Abrir processo">↗</button>
                      <button class="row-action" data-action="new-deadline" title="Novo prazo">P</button>
                      <button class="row-action" data-action="new-task" title="Nova tarefa">＋</button>
                      <button class="row-action" data-action="start-timer" title="Iniciar timer">T</button>
                    </span>
                  </td>
                </tr>

                <tr class="clickable process-row" data-process="p2" data-status="ativo" data-search="0000001-00.2025.0.00.0000 cobrança empresarial ré horizonte comércio demonstração tribunal arbitragem cumprimento rafael">
                  <td data-label="Selecionar"><input class="process-check" type="checkbox" aria-label="Selecionar processo 2"></td>
                  <td data-label="Processo / núcleo">
                    <span class="cell-main">0000001-00.2025.0.00.0000</span>
                    <span class="cell-sub">DEM-00018 · Cobrança empresarial</span>
                  </td>
                  <td data-label="Posição"><span class="badge purple">Ré</span></td>
                  <td data-label="Adverso">Horizonte Comércio Demo</td>
                  <td data-label="Tribunal">Câmara demonstrativa</td>
                  <td data-label="Fase">Cumprimento</td>
                  <td data-label="Próximo prazo">04 jul. 2026</td>
                  <td data-label="Risco"><span class="badge red">Alto</span></td>
                  <td data-label="Responsável">Rafael Nogueira Demo</td>
                  <td data-label="Ações">
                    <span class="row-actions">
                      <button class="row-action" data-action="open-process" title="Abrir processo">↗</button>
                      <button class="row-action" data-action="new-deadline" title="Novo prazo">P</button>
                      <button class="row-action" data-action="send-email" title="Mensagem">M</button>
                      <button class="row-action" data-action="start-timer" title="Iniciar timer">T</button>
                    </span>
                  </td>
                </tr>

                <tr class="clickable process-row" data-process="p3" data-status="suspenso" data-search="0000002-00.2024.0.00.0000 responsabilidade contratual terceira interessada complexo industrial exemplo suspenso baixo">
                  <td data-label="Selecionar"><input class="process-check" type="checkbox" aria-label="Selecionar processo 3"></td>
                  <td data-label="Processo / núcleo">
                    <span class="cell-main">0000002-00.2024.0.00.0000</span>
                    <span class="cell-sub">DEM-00009 · Responsabilidade contratual</span>
                  </td>
                  <td data-label="Posição"><span class="badge">Terceira interessada</span></td>
                  <td data-label="Adverso">Complexo Industrial Exemplo</td>
                  <td data-label="Tribunal">Tribunal demonstrativo/RJ</td>
                  <td data-label="Fase"><span class="badge">Suspenso</span></td>
                  <td data-label="Próximo prazo">Sem prazo</td>
                  <td data-label="Risco"><span class="badge green">Baixo</span></td>
                  <td data-label="Responsável">Ana Martins Demo</td>
                  <td data-label="Ações">
                    <span class="row-actions">
                      <button class="row-action" data-action="open-process" title="Abrir processo">↗</button>
                      <button class="row-action" data-action="new-task" title="Nova tarefa">＋</button>
                      <button class="row-action" data-action="send-email" title="Mensagem">M</button>
                      <button class="row-action" data-action="start-timer" title="Iniciar timer">T</button>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="empty-state" id="processEmpty">
            <div>
              <div class="empty-state-symbol">⌕</div>
              <h3>Nenhum processo corresponde aos filtros</h3>
              <p>Busca e status foram mantidos para revisão. Limpe os filtros para restaurar todos os vínculos processuais.</p>
              <button class="button" id="clearProcessFilters">Limpar filtros</button>
            </div>
          </div>
        </div>

        <aside class="preview-panel" id="processPreview">
          <div class="preview-head">
            <small>Processo selecionado</small>
            <h3>DEM-00031 · Fornecimento técnico</h3>
            <div class="badge-row">
              <span class="badge blue">Atlas · autora</span>
              <span class="badge yellow">Risco médio</span>
            </div>
          </div>
          <div class="preview-body">
            <div class="preview-stat"><span>CNJ fictício</span><strong>0000000-00.2026.0.00.0000</strong></div>
            <div class="preview-stat"><span>Adverso</span><strong>Vértice Componentes Demo</strong></div>
            <div class="preview-stat"><span>Fase</span><strong>Conhecimento</strong></div>
            <div class="preview-stat"><span>Próximo prazo</span><strong>25 jun. 2026 · 18:00</strong></div>
            <div class="preview-stat"><span>Responsável</span><strong>Ana Martins Demo</strong></div>
            <div class="preview-stat"><span>Última movimentação</span><strong>17 jun. 2026 · recalculada</strong></div>
            <div class="preview-stat"><span>Fonte do vínculo</span><strong>Processos · vínculo confirmado</strong></div>
            <div class="preview-actions">
              <button class="button compact" data-action="open-process">Abrir processo</button>
              <button class="button compact" data-action="new-deadline">Novo prazo</button>
              <button class="button compact" data-action="new-task">Nova tarefa</button>
              <button class="button compact" data-action="start-timer">Iniciar timer</button>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="tab-panel" id="panel-consultivo">
      <div class="section-toolbar">
        <div class="search-field">
          <span>⌕</span>
          <input type="search" placeholder="Buscar assunto, área, responsável ou próxima ação">
        </div>
        <select class="select-compact">
          <option>Todos os status</option>
          <option>Em andamento</option>
          <option>Revisão interna</option>
          <option>Aguardando cliente</option>
        </select>
        <button class="button primary compact" data-action="new-consult">Novo atendimento</button>
        <button class="button compact" data-action="generate-opinion">Gerar parecer</button>
        <button class="button compact" data-action="request-document">Solicitar documento</button>
      </div>

      <article class="card">
        <div class="card-body">
          <div class="demand-card">
            <div>
              <h3>Revisão de contrato de fornecimento técnico</h3>
              <p>Análise de responsabilidades, níveis de serviço, garantias e hipóteses de rescisão.</p>
              <div class="demand-meta">
                <span class="badge blue">Contratos</span>
                <span class="badge yellow">Revisão interna</span>
                <span class="badge">4 documentos</span>
              </div>
            </div>
            <div class="demand-side">
              <strong>Prazo 21 jun. 2026</strong>
              <span>Ana Martins Demo</span><br>
              <span>Próxima ação: consolidar comentários</span>
              <div style="margin-top:8px"><button class="button compact" data-action="open-consult">Abrir</button></div>
            </div>
          </div>

          <div class="demand-card">
            <div>
              <h3>Parecer sobre responsabilidade de fornecedor</h3>
              <p>Consulta sobre alocação de risco em cadeia de fornecimento e documentação de aceite.</p>
              <div class="demand-meta">
                <span class="badge purple">Empresarial</span>
                <span class="badge green">Em andamento</span>
                <span class="badge">2 tarefas</span>
              </div>
            </div>
            <div class="demand-side">
              <strong>Prazo 28 jun. 2026</strong>
              <span>Rafael Nogueira Demo</span><br>
              <span>Próxima ação: pesquisa interna</span>
              <div style="margin-top:8px"><button class="button compact" data-action="generate-opinion">Gerar parecer</button></div>
            </div>
          </div>

          <div class="demand-card">
            <div>
              <h3>Adequação de cláusulas de proteção de dados</h3>
              <p>Atualização de anexos de privacidade para contratos com operadores demonstrativos.</p>
              <div class="demand-meta">
                <span class="badge blue">Digital e LGPD</span>
                <span class="badge yellow">Aguardando cliente</span>
                <span class="badge yellow">1 documento pendente</span>
              </div>
            </div>
            <div class="demand-side">
              <strong>Prazo interno 02 jul.</strong>
              <span>Ana Martins Demo</span><br>
              <span>Próxima ação: receber inventário</span>
              <div style="margin-top:8px"><button class="button compact" data-action="request-document">Solicitar documento</button></div>
            </div>
          </div>

          <div class="demand-card">
            <div>
              <h3>Orientação sobre reorganização societária</h3>
              <p>Mapeamento inicial de empresas relacionadas, governança e etapas documentais.</p>
              <div class="demand-meta">
                <span class="badge gold">Societário</span>
                <span class="badge">Triagem</span>
                <span class="badge">Sem documento</span>
              </div>
            </div>
            <div class="demand-side">
              <strong>Sem prazo aprovado</strong>
              <span>Ana Martins Demo</span><br>
              <span>Próxima ação: reunião de escopo</span>
              <div style="margin-top:8px"><button class="button compact" data-action="new-appointment">Agendar</button></div>
            </div>
          </div>
        </div>
      </article>
    </section>

    <section class="tab-panel" id="panel-contratos">
      <div class="subtabs">
        <button class="subtab active" data-subtab-group="contracts" data-subtab="contracts-active">Vigentes</button>
        <button class="subtab" data-subtab-group="contracts" data-subtab="contracts-review">Em revisão</button>
        <button class="subtab" data-subtab-group="contracts" data-subtab="contracts-finished">Encerrados</button>
        <button class="subtab" data-subtab-group="contracts" data-subtab="contracts-models">Modelos relacionados</button>
      </div>

      <div class="subpanel active" data-subpanel="contracts-active">
        <div class="section-toolbar">
          <div class="search-field"><span>⌕</span><input type="search" placeholder="Buscar contrato por tipo, vigência ou responsável"></div>
          <button class="button primary compact" data-action="create-contract">Criar contrato</button>
          <button class="button compact" data-action="contract-alert">Configurar alerta</button>
        </div>

        <div class="table-card">
          <div class="table-scroll">
            <table class="responsive-table">
              <thead>
                <tr>
                  <th>Contrato</th>
                  <th>Tipo</th>
                  <th>Vigência</th>
                  <th>Assinatura</th>
                  <th>Status</th>
                  <th>Responsável</th>
                  <th>Alerta</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Contrato"><span class="cell-main">CT-2025-014</span><span class="cell-sub">Assessoria jurídica mensalista</span></td>
                  <td data-label="Tipo">Prestação de serviços</td>
                  <td data-label="Vigência">01 mar. 2025 a 28 fev. 2027</td>
                  <td data-label="Assinatura"><span class="badge green">Concluída</span></td>
                  <td data-label="Status"><span class="badge green">Vigente</span></td>
                  <td data-label="Responsável">Ana Martins Demo</td>
                  <td data-label="Alerta">Revisão em 43 dias</td>
                  <td data-label="Ações"><button class="button compact" data-action="open-contract">Abrir</button></td>
                </tr>
                <tr>
                  <td data-label="Contrato"><span class="cell-main">CT-2026-006</span><span class="cell-sub">Fornecimento técnico demonstrativo</span></td>
                  <td data-label="Tipo">Comercial</td>
                  <td data-label="Vigência">15 mai. 2026 a 14 mai. 2028</td>
                  <td data-label="Assinatura"><span class="badge green">Concluída</span></td>
                  <td data-label="Status"><span class="badge green">Vigente</span></td>
                  <td data-label="Responsável">Rafael Nogueira Demo</td>
                  <td data-label="Alerta">Sem alerta crítico</td>
                  <td data-label="Ações"><button class="button compact" data-action="open-contract">Abrir</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="subpanel" data-subpanel="contracts-review">
        <div class="card">
          <div class="card-body">
            <div class="demand-card">
              <div>
                <h3>Minuta de fornecimento técnico · v3</h3>
                <p>Derivada da proposta PROP-2026-011. Comentários do cliente recebidos em 19 jun. 2026.</p>
                <div class="demand-meta">
                  <span class="badge yellow">Revisão interna</span>
                  <span class="badge">Permissão de equipe</span>
                  <span class="badge yellow">Sync parcial</span>
                </div>
              </div>
              <div class="demand-side">
                <strong>Ana Martins Demo</strong>
                <span>Próxima ação: revisar cláusula 8</span>
                <div style="margin-top:8px"><button class="button compact" data-action="open-contract">Abrir minuta</button></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="subpanel" data-subpanel="contracts-finished">
        <div class="empty-state visible">
          <div>
            <div class="empty-state-symbol">CT</div>
            <h3>Nenhum contrato encerrado neste filtro</h3>
            <p>Esta pessoa ainda não possui contratos encerrados visíveis para seu perfil.</p>
          </div>
        </div>
      </div>

      <div class="subpanel" data-subpanel="contracts-models">
        <div class="card">
          <div class="card-body compact-list">
            <div class="list-row">
              <div class="list-main"><strong>Modelo · Prestação de serviços empresariais</strong><span>Versão 6 · aprovado pelo núcleo de Contratos</span></div>
              <div class="list-side"><button class="button compact" data-action="create-contract">Usar modelo</button></div>
            </div>
            <div class="list-row">
              <div class="list-main"><strong>Modelo · Acordo de confidencialidade bilateral</strong><span>Versão 4 · revisão vigente</span></div>
              <div class="list-side"><button class="button compact" data-action="create-contract">Usar modelo</button></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="tab-panel" id="panel-documentos">
      <div class="subtabs">
        <button class="subtab active" data-subtab-group="documents" data-subtab="documents-files">Arquivos</button>
        <button class="subtab" data-subtab-group="documents" data-subtab="documents-folders">Pastas</button>
        <button class="subtab" data-subtab-group="documents" data-subtab="documents-pending">Pendências</button>
        <button class="subtab" data-subtab-group="documents" data-subtab="documents-sync">Sincronização</button>
      </div>

      <div class="subpanel active" data-subpanel="documents-files">
        <div class="section-toolbar">
          <div class="search-field">
            <span>⌕</span>
            <input id="documentFilter" type="search" placeholder="Buscar nome, pasta, tipo, versão ou origem">
          </div>
          <select class="select-compact">
            <option>Todas as pastas</option>
            <option>Cadastro</option>
            <option>Contratos</option>
            <option>Processos</option>
            <option>Procurações</option>
          </select>
          <button class="button primary compact" data-action="new-document">Adicionar documento</button>
          <button class="button compact" data-action="request-document">Solicitar documento</button>
        </div>

        <div class="batch-bar" id="documentBatch">
          <strong>Documentos selecionados</strong>
          <div>
            <button class="button compact" data-action="batch-move">Mover</button>
            <button class="button compact" data-action="batch-permission">Permissões</button>
          </div>
        </div>

        <div class="table-card">
          <div class="table-scroll">
            <table class="responsive-table">
              <thead>
                <tr>
                  <th><input type="checkbox" aria-label="Selecionar todos os documentos"></th>
                  <th>Documento</th>
                  <th>Pasta</th>
                  <th>Tipo</th>
                  <th>Versão</th>
                  <th>Permissão</th>
                  <th>Origem</th>
                  <th>Sincronização</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Selecionar"><input type="checkbox"></td>
                  <td data-label="Documento"><span class="cell-main">Minuta_fornecimento_v3.demo.docx</span><span class="cell-sub">Atualizado ontem · 17:41</span></td>
                  <td data-label="Pasta">Contratos / Em revisão</td>
                  <td data-label="Tipo">Minuta</td>
                  <td data-label="Versão">v3</td>
                  <td data-label="Permissão"><span class="badge blue">Equipe do caso</span></td>
                  <td data-label="Origem">Upload interno</td>
                  <td data-label="Sincronização"><span class="badge yellow">Parcial</span></td>
                  <td data-label="Ações"><button class="button compact" data-action="open-document">Visualizar</button></td>
                </tr>
                <tr>
                  <td data-label="Selecionar"><input type="checkbox"></td>
                  <td data-label="Documento"><span class="cell-main">Contrato_social_demonstrativo.pdf</span><span class="cell-sub">Atualizado em 14 jun. 2026</span></td>
                  <td data-label="Pasta">Cadastro / Societário</td>
                  <td data-label="Tipo">Societário</td>
                  <td data-label="Versão">v1</td>
                  <td data-label="Permissão"><span class="badge">Cadastro</span></td>
                  <td data-label="Origem">Portal demonstrativo</td>
                  <td data-label="Sincronização"><span class="badge green">Sincronizado</span></td>
                  <td data-label="Ações"><button class="button compact" data-action="open-document">Visualizar</button></td>
                </tr>
                <tr>
                  <td data-label="Selecionar"><input type="checkbox"></td>
                  <td data-label="Documento"><span class="cell-main">Procuracao_ad_judicia_demo.pdf</span><span class="cell-sub">Atualizado em 12 jun. 2026</span></td>
                  <td data-label="Pasta">Procurações</td>
                  <td data-label="Tipo">Procuração</td>
                  <td data-label="Versão">v2</td>
                  <td data-label="Permissão"><span class="badge purple">Restrita</span></td>
                  <td data-label="Origem">Processo DEM-00031</td>
                  <td data-label="Sincronização"><span class="badge green">Sincronizado</span></td>
                  <td data-label="Ações"><button class="button compact" data-action="open-document">Visualizar</button></td>
                </tr>
                <tr>
                  <td data-label="Selecionar"><input type="checkbox"></td>
                  <td data-label="Documento"><span class="cell-main">Inventario_dados_pendentes.xlsx</span><span class="cell-sub">Atualizado em 10 jun. 2026</span></td>
                  <td data-label="Pasta">LGPD / Inventários</td>
                  <td data-label="Tipo">Planilha</td>
                  <td data-label="Versão">v1</td>
                  <td data-label="Permissão"><span class="badge blue">Digital e LGPD</span></td>
                  <td data-label="Origem">E-mail vinculado</td>
                  <td data-label="Sincronização"><span class="badge red">Erro recuperável</span></td>
                  <td data-label="Ações"><button class="button compact" data-action="retry-sync">Reprocessar</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="subpanel" data-subpanel="documents-folders">
        <div class="section-grid grid-3">
          <article class="card">
            <div class="card-body">
              <div class="list-main"><strong>Cadastro</strong><span>5 arquivos · acesso administrativo</span></div>
              <div class="badge-row"><span class="badge green">Sincronizada</span></div>
            </div>
          </article>
          <article class="card">
            <div class="card-body">
              <div class="list-main"><strong>Contratos</strong><span>7 arquivos · 1 versão em revisão</span></div>
              <div class="badge-row"><span class="badge yellow">1 alerta</span></div>
            </div>
          </article>
          <article class="card">
            <div class="card-body">
              <div class="list-main"><strong>Processos</strong><span>4 arquivos · permissões por caso</span></div>
              <div class="badge-row"><span class="badge green">Sincronizada</span></div>
            </div>
          </article>
          <article class="card">
            <div class="card-body">
              <div class="list-main"><strong>LGPD</strong><span>1 arquivo · núcleo restrito</span></div>
              <div class="badge-row"><span class="badge red">Erro de sync</span></div>
            </div>
          </article>
          <article class="card">
            <div class="card-body">
              <div class="list-main"><strong>Procurações</strong><span>2 arquivos · dados sensíveis</span></div>
              <div class="badge-row"><span class="badge purple">Restrita</span></div>
            </div>
          </article>
        </div>
      </div>

      <div class="subpanel" data-subpanel="documents-pending">
        <div class="card">
          <div class="card-body">
            <div class="alert">
              <strong>3</strong>
              <div>
                <strong>Documentos aguardando envio do cliente</strong>
                <p>Contrato social atualizado, procuração específica e comprovante de endereço empresarial.</p>
              </div>
              <button class="button compact" data-action="request-document">Enviar checklist</button>
            </div>
          </div>
        </div>
      </div>

      <div class="subpanel" data-subpanel="documents-sync">
        <div class="card">
          <div class="card-body">
            <div class="error-state visible" id="syncErrorState">
              <div>
                <div class="error-state-symbol">!</div>
                <h3>Sincronização interrompida, arquivo local preservado</h3>
                <p>A origem externa demonstrativa não respondeu. Nenhuma versão foi perdida e o reprocessamento será auditado.</p>
                <button class="button" data-action="retry-sync">Tentar novamente</button>
              </div>
            </div>
          </div>
          <footer class="card-footer">
            <span>Última tentativa: 19 jun. 2026 · 09:14</span>
            <span>Log SYNC-DOC-00891</span>
          </footer>
        </div>
      </div>
    </section>

    <section class="tab-panel" id="panel-comunicacoes">
      <div class="subtabs">
        <button class="subtab active" data-subtab-group="communications" data-subtab="communications-all">Todas</button>
        <button class="subtab" data-subtab-group="communications" data-subtab="communications-email">E-mail</button>
        <button class="subtab" data-subtab-group="communications" data-subtab="communications-whatsapp">WhatsApp</button>
        <button class="subtab" data-subtab-group="communications" data-subtab="communications-internal">Registros internos</button>
      </div>

      <div class="subpanel active" data-subpanel="communications-all">
        <div class="section-toolbar">
          <div class="search-field"><span>⌕</span><input id="communicationFilter" type="search" placeholder="Buscar canal, assunto, pessoa, vínculo ou status"></div>
          <select class="select-compact">
            <option>Todos os canais</option>
            <option>E-mail</option>
            <option>WhatsApp</option>
            <option>Interno</option>
          </select>
          <button class="button primary compact" data-action="send-email">Enviar e-mail</button>
          <button class="button compact" data-action="send-whatsapp">Enviar WhatsApp</button>
        </div>

        <div class="alert blue">
          <strong>i</strong>
          <div>
            <strong>Canal WhatsApp em modo supervisionado</strong>
            <p>Mensagens externas exigem aprovação humana. O conteúdo não é enviado automaticamente pela demonstração.</p>
          </div>
          <button class="button compact" data-action="integration-status">Ver integração</button>
        </div>

        <div class="table-card">
          <div class="table-scroll">
            <table class="responsive-table">
              <thead>
                <tr>
                  <th>Canal</th>
                  <th>Assunto</th>
                  <th>Contato</th>
                  <th>Responsável</th>
                  <th>Vínculo</th>
                  <th>Status</th>
                  <th>Data</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Canal"><span class="badge blue">E-mail</span></td>
                  <td data-label="Assunto"><span class="cell-main">Comentários na minuta</span><span class="cell-sub">3 anexos indexados</span></td>
                  <td data-label="Contato">Marina Costa Exemplo</td>
                  <td data-label="Responsável">Ana Martins Demo</td>
                  <td data-label="Vínculo">Consultivo CON-0028</td>
                  <td data-label="Status"><span class="badge green">Recebido e vinculado</span></td>
                  <td data-label="Data">Hoje · 10:18</td>
                  <td data-label="Ações"><button class="button compact" data-action="open-communication">Abrir</button></td>
                </tr>
                <tr>
                  <td data-label="Canal"><span class="badge green">WhatsApp</span></td>
                  <td data-label="Assunto"><span class="cell-main">Confirmação de reunião</span><span class="cell-sub">Modelo operacional aprovado</span></td>
                  <td data-label="Contato">Marina Costa Exemplo</td>
                  <td data-label="Responsável">Ana Martins Demo</td>
                  <td data-label="Vínculo">Compromisso AGE-0194</td>
                  <td data-label="Status"><span class="badge green">Aprovado e registrado</span></td>
                  <td data-label="Data">18 jun. · 15:12</td>
                  <td data-label="Ações"><button class="button compact" data-action="open-communication">Abrir</button></td>
                </tr>
                <tr>
                  <td data-label="Canal"><span class="badge blue">E-mail</span></td>
                  <td data-label="Assunto"><span class="cell-main">Checklist cadastral</span><span class="cell-sub">3 documentos solicitados</span></td>
                  <td data-label="Contato">Marina Costa Exemplo</td>
                  <td data-label="Responsável">Secretaria demonstrativa</td>
                  <td data-label="Vínculo">Cadastro PES-PJ-00418</td>
                  <td data-label="Status"><span class="badge yellow">Aguardando retorno</span></td>
                  <td data-label="Data">16 jun. · 11:09</td>
                  <td data-label="Ações"><button class="button compact" data-action="request-document">Reenviar</button></td>
                </tr>
                <tr>
                  <td data-label="Canal"><span class="badge purple">Interno</span></td>
                  <td data-label="Assunto"><span class="cell-main">Orientação de não envio de valores</span><span class="cell-sub">Nota sensível de relacionamento</span></td>
                  <td data-label="Contato">Equipe interna</td>
                  <td data-label="Responsável">Ana Martins Demo</td>
                  <td data-label="Vínculo">Financeiro</td>
                  <td data-label="Status"><span class="badge purple">Restrito</span></td>
                  <td data-label="Data">12 jun. · 17:24</td>
                  <td data-label="Ações"><button class="button compact" data-action="open-communication">Abrir</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="subpanel" data-subpanel="communications-email">
        <div class="empty-state visible">
          <div>
            <div class="empty-state-symbol">EM</div>
            <h3>Filtro de e-mail pronto</h3>
            <p>Use a busca geral da aba para localizar assunto, remetente ou vínculo jurídico.</p>
            <button class="button" data-action="send-email">Novo e-mail</button>
          </div>
        </div>
      </div>

      <div class="subpanel" data-subpanel="communications-whatsapp">
        <div class="card">
          <div class="card-body">
            <div class="alert">
              <strong>!</strong>
              <div>
                <strong>Integração pendente de validação do canal</strong>
                <p>O composer pode ser preparado, mas o envio permanece bloqueado até aprovação humana e confirmação do destinatário.</p>
              </div>
              <button class="button compact" data-action="send-whatsapp">Abrir composer</button>
            </div>
          </div>
        </div>
      </div>

      <div class="subpanel" data-subpanel="communications-internal">
        <div class="card">
          <div class="card-body compact-list">
            <div class="list-row">
              <div class="list-main"><strong>Nota de relacionamento sensível</strong><span>Visível apenas para equipe autorizada · 12 jun. 2026</span></div>
              <div class="list-side"><span class="badge purple">Restrito</span></div>
            </div>
            <div class="list-row">
              <div class="list-main"><strong>Registro de ligação com diretoria administrativa</strong><span>Vinculado ao atendimento CON-0028 · 10 jun. 2026</span></div>
              <div class="list-side"><span class="badge blue">Operacional</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="tab-panel" id="panel-financeiro">
      <article class="card">
        <div class="permission-lock" id="financeLock">
          <div>
            <div class="lock-symbol">R$</div>
            <h2>Valores financeiros protegidos</h2>
            <p>Seu perfil atual pode visualizar a existência de faturas, honorários, pendências e reembolsos, mas não os valores. A liberação simulada exige motivo, confirmação e registro de auditoria.</p>
            <div class="badge-row" style="justify-content:center;margin-bottom:14px">
              <span class="badge purple">Permissão necessária: FIN-VALORES</span>
              <span class="badge">Fonte: Financeiro</span>
              <span class="badge red">Dados sensíveis</span>
            </div>
            <button class="button primary" data-action="request-finance-access">Solicitar acesso demonstrativo</button>
          </div>
        </div>

        <div class="finance-content" id="financeContent">
          <header class="card-header">
            <div class="card-title">
              <h2>Visão financeira permitida</h2>
              <p>Acesso temporário demonstrativo · valores fictícios</p>
            </div>
            <button class="button compact danger" id="hideFinance">Encerrar visualização</button>
          </header>

          <div class="card-body">
            <div class="alert red">
              <strong>!</strong>
              <div>
                <strong>Acesso temporário e auditado</strong>
                <p>Os valores abaixo são inteiramente demonstrativos. A visualização expira ao encerrar esta sessão simulada.</p>
              </div>
            </div>

            <div class="finance-kpis">
              <div class="finance-kpi"><span>Honorários recorrentes</span><strong>R$ 00.000,00</strong></div>
              <div class="finance-kpi"><span>Faturas abertas</span><strong>2</strong></div>
              <div class="finance-kpi"><span>Pendências</span><strong>R$ 0.000,00</strong></div>
              <div class="finance-kpi"><span>Reembolsos</span><strong>1 em análise</strong></div>
            </div>

            <div class="table-card">
              <div class="table-scroll">
                <table class="responsive-table">
                  <thead>
                    <tr>
                      <th>Documento</th>
                      <th>Competência</th>
                      <th>Contrato vinculado</th>
                      <th>Valor demonstrativo</th>
                      <th>Vencimento</th>
                      <th>Status</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td data-label="Documento">FAT-DEMO-2026-06</td>
                      <td data-label="Competência">Junho/2026</td>
                      <td data-label="Contrato vinculado">CT-2025-014</td>
                      <td data-label="Valor demonstrativo">R$ 00.000,00</td>
                      <td data-label="Vencimento">30 jun. 2026</td>
                      <td data-label="Status"><span class="badge yellow">Emitida</span></td>
                      <td data-label="Ações"><button class="button compact" data-action="open-invoice">Abrir</button></td>
                    </tr>
                    <tr>
                      <td data-label="Documento">REE-DEMO-0041</td>
                      <td data-label="Competência">Maio/2026</td>
                      <td data-label="Contrato vinculado">DEM-00031</td>
                      <td data-label="Valor demonstrativo">R$ 0.000,00</td>
                      <td data-label="Vencimento">Em análise</td>
                      <td data-label="Status"><span class="badge blue">Conferência</span></td>
                      <td data-label="Ações"><button class="button compact" data-action="open-expense">Abrir</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>

    <section class="tab-panel" id="panel-propostas">
      <div class="section-toolbar">
        <div class="search-field"><span>⌕</span><input type="search" placeholder="Buscar proposta, serviço, etapa ou responsável"></div>
        <select class="select-compact">
          <option>Todas as etapas</option>
          <option>Qualificação</option>
          <option>Enviada</option>
          <option>Negociação</option>
          <option>Aprovada</option>
        </select>
        <button class="button primary compact" data-action="create-proposal">Criar proposta</button>
      </div>

      <div class="table-card">
        <div class="table-scroll">
          <table class="responsive-table">
            <thead>
              <tr>
                <th>Proposta</th>
                <th>Serviço</th>
                <th>Etapa comercial</th>
                <th>Valor permitido</th>
                <th>Responsável</th>
                <th>Próxima ação</th>
                <th>Conflito</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Proposta"><span class="cell-main">PROP-2026-011</span><span class="cell-sub">Criada em 08 jun. 2026</span></td>
                <td data-label="Serviço">Revisão de carteira contratual</td>
                <td data-label="Etapa comercial"><span class="badge yellow">Negociação</span></td>
                <td data-label="Valor permitido">R$ ••.•••,00</td>
                <td data-label="Responsável">Ana Martins Demo</td>
                <td data-label="Próxima ação">Retorno em 22 jun.</td>
                <td data-label="Conflito"><span class="badge green">Liberado</span></td>
                <td data-label="Ações"><button class="button compact" data-action="open-proposal">Abrir</button></td>
              </tr>
              <tr>
                <td data-label="Proposta"><span class="cell-main">PROP-2026-017</span><span class="cell-sub">Criada em 15 jun. 2026</span></td>
                <td data-label="Serviço">Reorganização societária</td>
                <td data-label="Etapa comercial"><span class="badge blue">Qualificação</span></td>
                <td data-label="Valor permitido">Não definido</td>
                <td data-label="Responsável">Ana Martins Demo</td>
                <td data-label="Próxima ação">Reunião de escopo</td>
                <td data-label="Conflito"><span class="badge yellow">Rechecagem</span></td>
                <td data-label="Ações"><button class="button compact" data-action="open-proposal">Abrir</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="tab-panel" id="panel-atividades">
      <div class="section-toolbar">
        <button class="button primary compact" data-action="new-task">Nova tarefa</button>
        <button class="button compact" data-action="new-appointment">Novo compromisso</button>
        <select class="select-compact">
          <option>Todas as pessoas responsáveis</option>
          <option>Ana Martins Demo</option>
          <option>Rafael Nogueira Demo</option>
          <option>Secretaria demonstrativa</option>
        </select>
      </div>

      <div class="activity-board">
        <div class="activity-column">
          <div class="activity-column-head"><span>A fazer</span><span class="badge">4</span></div>
          <div class="activity-item">
            <strong>Validar documentos cadastrais</strong>
            <p>Cadastro · prazo 20 jun. 2026</p>
            <span class="badge yellow">Secretaria</span>
          </div>
          <div class="activity-item">
            <strong>Preparar pauta da reunião societária</strong>
            <p>Consultivo · sem prazo aprovado</p>
            <span class="badge blue">Ana Martins Demo</span>
          </div>
          <div class="activity-item">
            <strong>Revisar correspondência de conflito</strong>
            <p>Compliance · decisão sensível</p>
            <span class="badge red">Aprovação</span>
          </div>
        </div>

        <div class="activity-column">
          <div class="activity-column-head"><span>Em andamento</span><span class="badge blue">3</span></div>
          <div class="activity-item">
            <strong>Revisar minuta de fornecimento</strong>
            <p>Hoje · 16:00 · prioridade alta</p>
            <span class="badge yellow">Ana Martins Demo</span>
          </div>
          <div class="activity-item">
            <strong>Pesquisar responsabilidade de fornecedor</strong>
            <p>Parecer · 2 documentos vinculados</p>
            <span class="badge blue">Rafael Nogueira Demo</span>
          </div>
        </div>

        <div class="activity-column">
          <div class="activity-column-head"><span>Aguardando</span><span class="badge yellow">2</span></div>
          <div class="activity-item">
            <strong>Receber inventário de dados</strong>
            <p>Aguardando cliente desde 16 jun.</p>
            <span class="badge yellow">Cliente</span>
          </div>
          <div class="activity-item">
            <strong>Retorno sobre proposta PROP-2026-011</strong>
            <p>Próximo contato em 22 jun.</p>
            <span class="badge gold">CRM</span>
          </div>
        </div>
      </div>
    </section>

    <section class="tab-panel" id="panel-horas">
      <div class="finance-kpis">
        <div class="finance-kpi"><span>Horas no mês</span><strong>18h42</strong></div>
        <div class="finance-kpi"><span>Faturáveis</span><strong>13h29</strong></div>
        <div class="finance-kpi"><span>Não faturáveis</span><strong>5h13</strong></div>
        <div class="finance-kpi"><span>Em revisão</span><strong>1h20</strong></div>
      </div>

      <div class="section-toolbar">
        <button class="button primary compact" data-action="start-timer">Iniciar timer</button>
        <button class="button compact" data-action="manual-time">Lançar horas</button>
        <select class="select-compact">
          <option>Junho de 2026</option>
          <option>Maio de 2026</option>
          <option>Abril de 2026</option>
        </select>
      </div>

      <div class="table-card">
        <div class="table-scroll">
          <table class="responsive-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Profissional</th>
                <th>Descrição</th>
                <th>Vínculo</th>
                <th>Duração</th>
                <th>Classificação</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Data">19 jun. 2026</td>
                <td data-label="Profissional">Ana Martins Demo</td>
                <td data-label="Descrição">Revisão de comentários contratuais</td>
                <td data-label="Vínculo">Consultivo CON-0028</td>
                <td data-label="Duração">01h15</td>
                <td data-label="Classificação"><span class="badge green">Faturável</span></td>
                <td data-label="Status"><span class="badge yellow">Em revisão</span></td>
              </tr>
              <tr>
                <td data-label="Data">18 jun. 2026</td>
                <td data-label="Profissional">Rafael Nogueira Demo</td>
                <td data-label="Descrição">Pesquisa para parecer empresarial</td>
                <td data-label="Vínculo">Consultivo CON-0031</td>
                <td data-label="Duração">02h05</td>
                <td data-label="Classificação"><span class="badge green">Faturável</span></td>
                <td data-label="Status"><span class="badge green">Aprovado</span></td>
              </tr>
              <tr>
                <td data-label="Data">17 jun. 2026</td>
                <td data-label="Profissional">Ana Martins Demo</td>
                <td data-label="Descrição">Preparação de estratégia processual</td>
                <td data-label="Vínculo">Processo DEM-00031</td>
                <td data-label="Duração">01h42</td>
                <td data-label="Classificação"><span class="badge green">Faturável</span></td>
                <td data-label="Status"><span class="badge green">Aprovado</span></td>
              </tr>
              <tr>
                <td data-label="Data">16 jun. 2026</td>
                <td data-label="Profissional">Secretaria demonstrativa</td>
                <td data-label="Descrição">Conferência cadastral</td>
                <td data-label="Vínculo">Pessoa PES-PJ-00418</td>
                <td data-label="Duração">00h35</td>
                <td data-label="Classificação"><span class="badge">Não faturável</span></td>
                <td data-label="Status"><span class="badge green">Aprovado</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="tab-panel" id="panel-procuracoes">
      <div class="section-toolbar">
        <button class="button primary compact" data-action="new-power">Nova procuração</button>
        <button class="button compact" data-action="request-document">Solicitar assinatura</button>
        <select class="select-compact">
          <option>Todas as situações</option>
          <option>Vigentes</option>
          <option>A vencer</option>
          <option>Revogadas</option>
        </select>
      </div>

      <div class="table-card">
        <div class="table-scroll">
          <table class="responsive-table">
            <thead>
              <tr>
                <th>Procuração</th>
                <th>Tipo</th>
                <th>Outorgante</th>
                <th>Escopo</th>
                <th>Vigência</th>
                <th>Documento</th>
                <th>Status</th>
                <th>Responsável</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Procuração">PROC-DEMO-0038</td>
                <td data-label="Tipo">Ad judicia</td>
                <td data-label="Outorgante">Atlas Equipamentos Ltda.</td>
                <td data-label="Escopo">Processo DEM-00031</td>
                <td data-label="Vigência">Sem termo específico</td>
                <td data-label="Documento"><button class="button compact" data-action="open-document">Abrir v2</button></td>
                <td data-label="Status"><span class="badge green">Vigente</span></td>
                <td data-label="Responsável">Ana Martins Demo</td>
              </tr>
              <tr>
                <td data-label="Procuração">PROC-DEMO-0044</td>
                <td data-label="Tipo">Administrativa</td>
                <td data-label="Outorgante">Atlas Equipamentos Ltda.</td>
                <td data-label="Escopo">Órgãos demonstrativos</td>
                <td data-label="Vigência">Até 31 ago. 2026</td>
                <td data-label="Documento"><button class="button compact" data-action="open-document">Abrir v1</button></td>
                <td data-label="Status"><span class="badge yellow">Revisar poderes</span></td>
                <td data-label="Responsável">Rafael Nogueira Demo</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="tab-panel" id="panel-lgpd">
      <div class="section-grid grid-2">
        <div class="section-grid">
          <article class="card">
            <header class="card-header">
              <div class="card-title">
                <h2>Bases legais e finalidades</h2>
                <p>Tratamentos associados ao relacionamento jurídico</p>
              </div>
              <button class="button compact" data-action="register-consent">Registrar consentimento</button>
            </header>
            <div class="card-body">
              <div class="detail-grid">
                <div class="detail-line"><span>Execução contratual</span><strong><span class="badge green">Ativa</span></strong></div>
                <div class="detail-line"><span>Exercício regular de direitos</span><strong><span class="badge green">Ativa</span></strong></div>
                <div class="detail-line"><span>Legítimo interesse</span><strong><span class="badge yellow">Revisão anual</span></strong></div>
                <div class="detail-line"><span>Consentimento de canal</span><strong><span class="badge green">Registrado</span></strong></div>
              </div>
            </div>
          </article>

          <article class="card">
            <header class="card-header">
              <div class="card-title">
                <h2>Preferências de canal</h2>
                <p>Escopo e validade por contato</p>
              </div>
            </header>
            <div class="card-body compact-list">
              <div class="list-row">
                <div class="list-main"><strong>Marina Costa Exemplo</strong><span>E-mail institucional e WhatsApp operacional</span></div>
                <div class="list-side"><span class="badge green">Válido</span></div>
              </div>
              <div class="list-row">
                <div class="list-main"><strong>Rafael Nogueira Demo</strong><span>E-mail institucional</span></div>
                <div class="list-side"><span class="badge green">Válido</span></div>
              </div>
              <div class="list-row">
                <div class="list-main"><strong>Luciana Ferraz Exemplo</strong><span>Somente faturamento e reembolso</span></div>
                <div class="list-side"><span class="badge yellow">Restrito</span></div>
              </div>
              <div class="list-row">
                <div class="list-main"><strong>Eduardo Lima Demonstrativo</strong><span>Nenhum consentimento específico localizado</span></div>
                <div class="list-side"><span class="badge red">Pendente</span></div>
              </div>
            </div>
          </article>

          <article class="card">
            <header class="card-header">
              <div class="card-title">
                <h2>Retenção e governança</h2>
                <p>Políticas aplicadas ao registro</p>
              </div>
            </header>
            <div class="card-body">
              <div class="detail-grid">
                <div class="detail-line"><span>Política</span><strong>PJ-07 · relacionamento empresarial</strong></div>
                <div class="detail-line"><span>Marco de retenção</span><strong>Encerramento + prazo aplicável</strong></div>
                <div class="detail-line"><span>Revisão programada</span><strong>12 fev. 2027</strong></div>
                <div class="detail-line"><span>Responsável</span><strong>Governança demonstrativa</strong></div>
              </div>
            </div>
          </article>
        </div>

        <aside class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>Histórico de consentimentos</h2>
              <p>Trilha com canal, escopo, validade e responsável</p>
            </div>
          </header>
          <div class="card-body timeline">
            <div class="timeline-event">
              <span class="event-dot green">LG</span>
              <div class="event-copy">
                <strong>Preferência de e-mail confirmada</strong>
                <p>Marina Costa Exemplo · comunicações jurídicas e administrativas.</p>
                <small>Registrado por Ana Martins Demo · fonte: confirmação por e-mail</small>
              </div>
              <span class="event-time">16 jun.</span>
            </div>
            <div class="timeline-event">
              <span class="event-dot gold">LG</span>
              <div class="event-copy">
                <strong>Escopo financeiro restringido</strong>
                <p>Luciana Ferraz Exemplo · apenas faturamento e reembolsos.</p>
                <small>Registrado pela equipe financeira · validade revisável</small>
              </div>
              <span class="event-time">10 jun.</span>
            </div>
            <div class="timeline-event">
              <span class="event-dot">LG</span>
              <div class="event-copy">
                <strong>Base de execução contratual registrada</strong>
                <p>Relacionamento principal com Atlas Equipamentos Ltda.</p>
                <small>Fonte: contrato CT-2025-014</small>
              </div>
              <span class="event-time">01 mar. 2025</span>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="tab-panel" id="panel-conflitos">
      <div class="alert">
        <strong>!</strong>
        <div>
          <strong>Checagem CF-2026-0619-04 aguarda decisão humana</strong>
          <p>O sistema encontrou uma relação societária informada com pessoa associada a assunto distinto. Não há bloqueio automático, mas a justificativa é obrigatória.</p>
        </div>
        <button class="button danger compact" data-action="check-conflict">Revisar e decidir</button>
      </div>

      <div class="section-grid grid-2">
        <article class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>Parâmetros da checagem</h2>
              <p>Escopo pesquisado em fontes internas permitidas</p>
            </div>
            <button class="button compact" data-action="check-conflict">Nova checagem</button>
          </header>
          <div class="card-body">
            <div class="detail-grid">
              <div class="detail-line"><span>Pessoa principal</span><strong>Atlas Equipamentos Ltda.</strong></div>
              <div class="detail-line"><span>Grupo econômico</span><strong>Grupo Atlas Demo</strong></div>
              <div class="detail-line"><span>Partes relacionadas</span><strong>6 vínculos analisados</strong></div>
              <div class="detail-line"><span>Área jurídica</span><strong>Empresarial e societário</strong></div>
              <div class="detail-line"><span>Origem do contato</span><strong>Cliente ativo</strong></div>
              <div class="detail-line"><span>Responsável</span><strong>Ana Martins Demo</strong></div>
              <div class="detail-line"><span>Fontes</span><strong>Pessoas, Processos, Contratos, CRM</strong></div>
              <div class="detail-line"><span>Execução</span><strong>19 jun. 2026 · 09:56</strong></div>
            </div>
          </div>
        </article>

        <aside class="card">
          <header class="card-header">
            <div class="card-title">
              <h2>Decisão vigente</h2>
              <p>Resultado não conclusivo até aprovação</p>
            </div>
          </header>
          <div class="card-body">
            <div class="confidence">
              <strong>Status</strong>
              <span class="badge yellow">Aguardando aprovação</span>
            </div>
            <div class="detail-grid" style="grid-template-columns:1fr">
              <div class="detail-line"><span>Classificação automática</span><strong>Potencial</strong></div>
              <div class="detail-line"><span>Decisor necessário</span><strong>Sócio com perfil CF-APROVAR</strong></div>
              <div class="detail-line"><span>Justificativa</span><strong>Não registrada</strong></div>
              <div class="detail-line"><span>Bloqueio operacional</span><strong>Conversão de nova proposta</strong></div>
            </div>
            <button class="button primary" style="width:100%;margin-top:12px" data-action="check-conflict">Abrir decisão humana</button>
          </div>
        </aside>
      </div>

      <article class="card" style="margin-top:11px">
        <header class="card-header">
          <div class="card-title">
            <h2>Resultados encontrados</h2>
            <p>Correspondências não equivalem a impedimento confirmado</p>
          </div>
        </header>
        <div class="card-body">
          <div class="conflict-result potential">
            <div class="conflict-result-head">
              <strong>Empresa relacionada: Horizonte Energia Renovável Ltda.</strong>
              <span class="badge yellow">Correspondência potencial</span>
            </div>
            <p>Vínculo societário informado com confiança de 72%. Existe proposta arquivada em área distinta, sem contratação identificada.</p>
          </div>
          <div class="conflict-result">
            <div class="conflict-result-head">
              <strong>Adverso conhecido: Vértice Componentes Demo</strong>
              <span class="badge blue">Contexto já conhecido</span>
            </div>
            <p>Parte adversa em processo vinculado à própria Atlas. Não representa novo conflito para o relacionamento atual.</p>
          </div>
          <div class="conflict-result">
            <div class="conflict-result-head">
              <strong>Processos com nomes semelhantes</strong>
              <span class="badge green">Sem coincidência material</span>
            </div>
            <p>Duas correspondências fonéticas foram descartadas por documento e vínculo empresarial divergentes.</p>
          </div>
          <div class="conflict-result">
            <div class="conflict-result-head">
              <strong>Contratos ativos e CRM</strong>
              <span class="badge yellow">1 item para revisão</span>
            </div>
            <p>Uma proposta arquivada relacionada à coligada deve ser lida antes da decisão final.</p>
          </div>
        </div>
      </article>
    </section>

    <section class="tab-panel" id="panel-auditoria">
      <div class="section-toolbar">
        <select class="select-compact">
          <option>Últimos 30 dias</option>
          <option>Hoje</option>
          <option>Últimos 7 dias</option>
          <option>Período personalizado</option>
        </select>
        <select class="select-compact">
          <option>Todos os usuários</option>
          <option>Ana Martins Demo</option>
          <option>Rafael Nogueira Demo</option>
          <option>Secretaria demonstrativa</option>
          <option>Sistema</option>
        </select>
        <select class="select-compact">
          <option>Todos os eventos</option>
          <option>Criação</option>
          <option>Edição</option>
          <option>Conflito</option>
          <option>Consentimento</option>
          <option>Exportação</option>
          <option>Comunicação</option>
        </select>
        <select class="select-compact">
          <option>Todas as sensibilidades</option>
          <option>Operacional</option>
          <option>Sensível</option>
          <option>Restrita</option>
        </select>
        <button class="button compact" data-action="export-audit">Exportar trilha</button>
      </div>

      <article class="card">
        <header class="card-header">
          <div class="card-title">
            <h2>Trilha de auditoria</h2>
            <p>Data, usuário, ação, módulo, origem, sensibilidade e detalhes</p>
          </div>
          <span class="badge green">Integridade verificada</span>
        </header>
        <div class="card-body audit-timeline" id="auditTimeline">
          <div class="audit-entry">
            <div class="audit-time">19 jun. 2026 · 10:42:18</div>
            <div class="audit-icon">ED</div>
            <div class="audit-copy">
              <strong>Ana Martins Demo atualizou observação interna</strong>
              <p>Campo alterado sem exposição de conteúdo sensível nesta trilha. Motivo: alinhamento de canal financeiro.</p>
            </div>
            <div class="audit-origin">Pessoas · interface<br><span class="badge purple">Restrita</span></div>
          </div>

          <div class="audit-entry">
            <div class="audit-time">19 jun. 2026 · 10:18:44</div>
            <div class="audit-icon">EM</div>
            <div class="audit-copy">
              <strong>Sistema vinculou e-mail ao atendimento CON-0028</strong>
              <p>Mensagem de Marina Costa Exemplo associada por endereço permitido e revisão da responsável.</p>
            </div>
            <div class="audit-origin">Comunicações · integração<br><span class="badge blue">Operacional</span></div>
          </div>

          <div class="audit-entry">
            <div class="audit-time">19 jun. 2026 · 09:56:03</div>
            <div class="audit-icon">CF</div>
            <div class="audit-copy">
              <strong>Checagem de conflito executada</strong>
              <p>Fontes: Pessoas, Processos, Contratos, CRM e Comunicações. Resultado potencial, aguardando decisão humana.</p>
            </div>
            <div class="audit-origin">Conflitos · automação<br><span class="badge red">Sensível</span></div>
          </div>

          <div class="audit-entry">
            <div class="audit-time">18 jun. 2026 · 17:41:22</div>
            <div class="audit-icon">DO</div>
            <div class="audit-copy">
              <strong>Rafael Nogueira Demo criou a versão 3 de documento</strong>
              <p>Minuta_fornecimento_v3.demo.docx. Versão anterior preservada; sincronização externa ficou parcial.</p>
            </div>
            <div class="audit-origin">Documentos · upload<br><span class="badge blue">Operacional</span></div>
          </div>

          <div class="audit-entry">
            <div class="audit-time">16 jun. 2026 · 11:35:09</div>
            <div class="audit-icon">LG</div>
            <div class="audit-copy">
              <strong>Consentimento de canal registrado</strong>
              <p>Marina Costa Exemplo confirmou e-mail institucional e WhatsApp operacional.</p>
            </div>
            <div class="audit-origin">LGPD · registro manual<br><span class="badge red">Sensível</span></div>
          </div>

          <div class="audit-entry">
            <div class="audit-time">12 jun. 2026 · 14:22:41</div>
            <div class="audit-icon">ST</div>
            <div class="audit-copy">
              <strong>Secretaria demonstrativa alterou status cadastral</strong>
              <p>Status de “em validação” para “ativo”. Motivo e documentos comprobatórios registrados.</p>
            </div>
            <div class="audit-origin">Pessoas · interface<br><span class="badge blue">Operacional</span></div>
          </div>

          <div class="audit-entry">
            <div class="audit-time">05 jun. 2026 · 16:07:12</div>
            <div class="audit-icon">EX</div>
            <div class="audit-copy">
              <strong>Dossiê demonstrativo exportado</strong>
              <p>Escopo: cadastro, contatos e contratos. Dados financeiros e notas restritas foram excluídos.</p>
            </div>
            <div class="audit-origin">Pessoas · exportação<br><span class="badge red">Sensível</span></div>
          </div>

          <div class="audit-entry">
            <div class="audit-time">12 fev. 2025 · 09:30:00</div>
            <div class="audit-icon">CR</div>
            <div class="audit-copy">
              <strong>Registro de pessoa jurídica criado</strong>
              <p>Origem: conversão de prospect após checagem de conflito e aprovação comercial.</p>
            </div>
            <div class="audit-origin">CRM · conversão<br><span class="badge blue">Operacional</span></div>
          </div>
        </div>
      </article>
    </section>
  </main>
</div>

<nav class="mobile-bottom-nav" aria-label="Navegação móvel">
  <button class="bottom-item"><span>⌂</span><span>Início</span></button>
  <button class="bottom-item active" data-switch-tab="resumo"><span>PE</span><span>Ficha</span></button>
  <button class="bottom-item" data-action="new-task"><span>＋</span><span>Novo</span></button>
  <button class="bottom-item" data-switch-tab="atividades"><span>AT</span><span>Atividades</span></button>
  <button class="bottom-item" data-action="analyze-ai"><span>IA</span><span>Assistente</span></button>
</nav>
</div> <div class="skeleton-overlay" id="skeletonOverlay" aria-live="polite"> <div class="skeleton-container"> <div class="skeleton-line sm"></div> <div class="skeleton-card skeleton-hero"></div> <div class="skeleton-line md"></div> <div class="skeleton-grid"> <div class="skeleton-card"></div> <div class="skeleton-card"></div> <div class="skeleton-card"></div> <div class="skeleton-card"></div> <div class="skeleton-card"></div> <div class="skeleton-card"></div> </div> <div class="skeleton-panels"> <div class="skeleton-card"></div> <div class="skeleton-card"></div> </div> </div> </div> <div class="overlay" id="drawerOverlay"></div> <aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerHeading"> <header class="drawer-head"> <div class="drawer-title"> <small id="drawerKicker">LegalOS · Pessoas</small> <h2 id="drawerHeading">Ação contextual</h2> </div> <button class="drawer-close" id="drawerClose" aria-label="Fechar painel">×</button> </header> <div class="drawer-body" id="drawerBody"></div> <footer class="drawer-footer" id="drawerFooter"></footer> </aside> <div class="modal-wrap" id="exportModal" role="dialog" aria-modal="true" aria-labelledby="exportModalTitle"> <div class="modal"> <header class="modal-head"> <div> <h2 id="exportModalTitle">Exportar dossiê da pessoa jurídica</h2> <p>Defina o escopo, revise dados sensíveis e confirme a finalidade</p> </div> <button class="modal-close" data-close-modal="exportModal" aria-label="Fechar modal">×</button> </header>
  <div class="modal-body" id="exportModalBody">
    <div class="alert red">
      <strong>!</strong>
      <div>
        <strong>Operação sensível e auditada</strong>
        <p>A exportação pode conter dados pessoais, vínculos jurídicos e histórico relacional. Os valores financeiros permanecem excluídos sem permissão específica.</p>
      </div>
    </div>

    <div class="drawer-section">
      <h3>Escopo do dossiê</h3>
      <div class="scope-list">
        <label class="scope-option">
          <input type="checkbox" class="dossier-scope" value="Dados cadastrais" checked>
          <span><strong>Dados cadastrais</strong><span>Identificação, endereço, responsável, classificação e origem.</span></span>
        </label>
        <label class="scope-option">
          <input type="checkbox" class="dossier-scope" value="Contatos e consentimentos" checked>
          <span><strong>Contatos e consentimentos</strong><span>Pessoas vinculadas, papéis, canais e registros LGPD.</span></span>
        </label>
        <label class="scope-option">
          <input type="checkbox" class="dossier-scope" value="Processos e consultivo" checked>
          <span><strong>Processos e consultivo</strong><span>Vínculos, posição da parte, status e próximas ações.</span></span>
        </label>
        <label class="scope-option">
          <input type="checkbox" class="dossier-scope" value="Contratos e propostas">
          <span><strong>Contratos e propostas</strong><span>Sem valores não autorizados; inclui etapa e vigência.</span></span>
        </label>
        <label class="scope-option">
          <input type="checkbox" class="dossier-scope" value="Documentos e comunicações">
          <span><strong>Índice de documentos e comunicações</strong><span>Metadados e vínculos, sem copiar conteúdo integral.</span></span>
        </label>
        <label class="scope-option">
          <input type="checkbox" class="dossier-scope" value="Auditoria">
          <span><strong>Trilha de auditoria</strong><span>Eventos permitidos, usuários fictícios e origem.</span></span>
        </label>
      </div>
    </div>

    <div class="form-grid">
      <div class="field">
        <label for="exportFormat">Formato</label>
        <select id="exportFormat">
          <option>HTML demonstrativo</option>
          <option>JSON demonstrativo</option>
          <option>Texto estruturado</option>
        </select>
      </div>
      <div class="field">
        <label for="exportPurpose">Finalidade</label>
        <select id="exportPurpose">
          <option>Diligência interna</option>
          <option>Atendimento ao cliente</option>
          <option>Revisão cadastral</option>
          <option>Outro uso autorizado</option>
        </select>
      </div>
      <div class="field full">
        <label for="exportReason">Justificativa obrigatória</label>
        <textarea id="exportReason" placeholder="Descreva por que o dossiê é necessário e quem poderá acessá-lo."></textarea>
      </div>
    </div>

    <label class="confirmation">
      <input type="checkbox" id="exportConfirm">
      <span>Confirmo que revisei o escopo, tenho autorização simulada e compreendo que a exportação será registrada na auditoria.</span>
    </label>

    <div class="trace-card">
      <div class="trace-grid">
        <div class="trace-item"><span>Fonte</span><strong>Ficha PES-PJ-00418</strong></div>
        <div class="trace-item"><span>Permissão</span><strong>EXPORT-PESSOAS · parcial</strong></div>
        <div class="trace-item"><span>Dados financeiros</span><strong>Excluídos</strong></div>
        <div class="trace-item"><span>Auditoria</span><strong>Evento obrigatório</strong></div>
      </div>
    </div>
  </div>

  <footer class="modal-footer" id="exportModalFooter">
    <button class="button" data-close-modal="exportModal">Cancelar</button>
    <button class="button primary" id="confirmExport" disabled>Gerar dossiê demonstrativo</button>
  </footer>
</div>
</div> <script> (function () { "use strict"; var $ = function (selector, root) { return (root || document).querySelector(selector); }; var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }; var drawer = $("#drawer"); var drawerOverlay = $("#drawerOverlay"); var drawerBody = $("#drawerBody"); var drawerFooter = $("#drawerFooter"); var drawerHeading = $("#drawerHeading"); var drawerKicker = $("#drawerKicker"); var lastFocusedElement = null; var timerInterval = null; var timerSeconds = 0; var timerRunning = false; var traceHtml = function (source, link, status, permission) { return [ '<div class="trace-card">', '<div class="trace-grid">', '<div class="trace-item"><span>Fonte</span><strong>' + source + '</strong></div>', '<div class="trace-item"><span>Vínculo</span><strong>' + link + '</strong></div>', '<div class="trace-item"><span>Status</span><strong>' + status + '</strong></div>', '<div class="trace-item"><span>Permissão</span><strong>' + permission + '</strong></div>', '<div class="trace-item"><span>Auditoria</span><strong>Registro automático ao confirmar</strong></div>', '<div class="trace-item"><span>Ambiente</span><strong>Demonstrativo · sem envio real</strong></div>', '</div>', '</div>' ].join(""); }; var closeMenus = function (except) { $$(".top-menu.open, .search-results.open").forEach(function (menu) { if (menu !== except) { menu.classList.remove("open"); } }); }; var openDrawer = function (title, kicker, body, footer) { lastFocusedElement = document.activeElement; drawerHeading.textContent = title; drawerKicker.textContent = kicker || "LegalOS · Pessoas"; drawerBody.innerHTML = body; drawerFooter.innerHTML = footer || [ '<div class="drawer-footer-left"><span class="badge">Operação auditável</span></div>', '<div class="drawer-footer-right"><button class="button" data-close-drawer>Fechar</button></div>' ].join(""); drawer.classList.add("open"); drawerOverlay.classList.add("visible"); document.body.style.overflow = "hidden"; closeMenus(); window.setTimeout(function () { var focusable = $("input, select, textarea, button", drawer); if (focusable) { focusable.focus(); } }, 80); }; var closeDrawer = function () { drawer.classList.remove("open"); drawerOverlay.classList.remove("visible"); document.body.style.overflow = ""; if (lastFocusedElement && typeof lastFocusedElement.focus === "function") { lastFocusedElement.focus(); } }; var addAudit = function (label, detail, module, sensitivity) { var timeline = $("#auditTimeline"); if (!timeline) { return; } var now = new Date(); var dateText = now.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }) + " · " + now.toLocaleTimeString("pt-BR"); var entry = document.createElement("div"); entry.className = "audit-entry"; entry.innerHTML = [ '<div class="audit-time">' + dateText + '</div>', '<div class="audit-icon">NV</div>', '<div class="audit-copy"><strong>' + label + '</strong><p>' + detail + '</p></div>', '<div class="audit-origin">' + module + ' · interface<br><span class="badge ' + (sensitivity === "Sensível" ? "red" : "blue") + '">' + sensitivity + '</span></div>' ].join(""); timeline.insertBefore(entry, timeline.firstChild); }; var addTimelineEvent = function (label, detail, source) { var timeline = $("#summaryTimeline"); if (!timeline) { return; } var event = document.createElement("div"); event.className = "timeline-event"; event.innerHTML = [ '<span class="event-dot green">NV</span>', '<div class="event-copy"><strong>' + label + '</strong><p>' + detail + '</p><small>' + source + '</small></div>', '<span class="event-time">Agora</span>' ].join(""); timeline.insertBefore(event, timeline.firstChild); }; var showWorkflowResult = function (title, message, eventLabel, details) { drawerBody.innerHTML = [ '<div class="workflow-result">', '<div>', '<div class="result-symbol">✓</div>', '<h3>' + title + '</h3>', '<p>' + message + '</p>', '<div class="result-meta">', '<div class="trace-item"><span>Registro</span><strong>' + details.record + '</strong></div>', '<div class="trace-item"><span>Status</span><strong>' + details.status + '</strong></div>', '<div class="trace-item"><span>Vínculo</span><strong>' + details.link + '</strong></div>', '<div class="trace-item"><span>Auditoria</span><strong>Evento incluído agora</strong></div>', '</div>', '</div>', '</div>' ].join(""); drawerFooter.innerHTML = [ '<div class="drawer-footer-left"><span class="badge green">Operação registrada</span></div>', '<div class="drawer-footer-right">', '<button class="button" data-switch-tab="auditoria">Ver auditoria</button>', '<button class="button primary" data-close-drawer>Concluir</button>', '</div>' ].join(""); addAudit(eventLabel, details.auditDetail, details.module || "Pessoas", details.sensitivity || "Operacional"); addTimelineEvent(eventLabel, details.auditDetail, "Fonte: " + details.module + " · vínculo " + details.link); }; var genericWorkflow = function (config) { var confirmation = config.confirmation !== false; var confirmBlock = confirmation ? [ '<label class="confirmation">', '<input type="checkbox" data-enable-target="workflowConfirm">', '<span>' + (config.confirmationText || "Confirmo que revisei os dados, o vínculo, a permissão e a finalidade desta ação demonstrativa.") + '</span>', '</label>' ].join("") : ""; openDrawer( config.title, config.kicker || "LegalOS · Pessoas · Atlas Equipamentos Ltda.", [ '<div class="drawer-intro">' + config.intro + '</div>', '<div class="drawer-section">', '<h3>' + (config.sectionTitle || "Dados da operação") + '<span class="badge">' + (config.badge || "Rascunho") + '</span></h3>', config.fields, '</div>', config.extra || "", traceHtml( config.source || "Pessoa PES-PJ-00418", config.link || "Atlas Equipamentos Ltda.", config.status || "Rascunho não aplicado", config.permission || "Operacional" ), confirmBlock ].join(""), [ '<div class="drawer-footer-left"><span class="badge">' + (config.footerBadge || "Revisão humana obrigatória") + '</span></div>', '<div class="drawer-footer-right">', '<button class="button" data-close-drawer>Cancelar</button>', '<button class="button primary" id="workflowConfirm" data-complete-workflow="' + config.key + '"' + (confirmation ? " disabled" : "") + '>' + config.primary + '</button>', '</div>' ].join("") ); }; var workflows = { edit: function () { genericWorkflow({ key: "edit", title: "Editar dados cadastrais", intro: "As alterações permanecem em revisão até a confirmação. Mudanças de documento ou status exigem motivo e aparecem na comparação antes/depois.", sectionTitle: "Dados cadastrais", badge: "Visualização → edição", fields: [ '<div class="form-grid">', '<div class="field full"><label>Razão social <small>registro mestre</small></label><input value="Atlas Equipamentos Ltda."></div>', '<div class="field"><label>Tipo</label><select><option>Cliente PJ</option><option>Prospect PJ</option><option>Parceiro PJ</option><option>Adverso PJ</option></select></div>', '<div class="field"><label>Status <small>alteração sensível</small></label><select id="editStatus"><option>Ativo</option><option>Em validação</option><option>Inativo</option><option>Arquivado</option></select></div>', '<div class="field"><label>CNPJ demonstrativo <small>alteração sensível</small></label><input value="00.000.000/0001-00"></div>', '<div class="field"><label>Responsável interno</label><select><option>Ana Martins Demo</option><option>Rafael Nogueira Demo</option></select></div>', '<div class="field"><label>Cidade/UF</label><input value="São Paulo/SP"></div>', '<div class="field"><label>Segmento</label><input value="Indústria e fornecimento técnico"></div>', '<div class="field full"><label>Motivo da alteração <small>obrigatório para documento/status</small></label><textarea placeholder="Descreva o fundamento e a fonte da atualização.">Revisão cadastral periódica demonstrativa.</textarea></div>',
          '</div>',
          '<div class="before-after">',
            '<div class="change-column"><h4>Antes</h4><div class="change-row"><span>Status</span><strong>Ativo</strong></div><div class="change-row"><span>Qualidade</span><strong>87%</strong></div><div class="change-row"><span>Fonte</span><strong>Cadastro interno</strong></div></div>',
            '<div class="change-column"><h4>Depois, se aprovado</h4><div class="change-row"><span>Status</span><strong id="afterStatus">Ativo</strong></div><div class="change-row"><span>Qualidade</span><strong>Recalculada</strong></div><div class="change-row"><span>Fonte</span><strong>Alteração manual justificada</strong></div></div>',
          '</div>'
        ].join(""),
        source: "Cadastro interno + revisão manual",
        link: "PES-PJ-00418",
        status: "Alterações não aplicadas",
        permission: "PES-EDITAR · permitida",
        primary: "Revisar e salvar"
      });
    },

    newProcess: function () {
      genericWorkflow({
        key: "new-process",
        title: "Novo processo vinculado",
        intro: "Atlas Equipamentos Ltda. será incluída como parte. Confirme posição, núcleo e eventual adverso antes de criar o registro.",
        sectionTitle: "Identificação inicial",
        badge: "Pessoa pré-preenchida",
        fields: [
          '<div class="form-grid">',
            '<div class="field full"><label>Pessoa vinculada</label><input value="Atlas Equipamentos Ltda. · 00.000.000/0001-00" readonly></div>',
            '<div class="field"><label>Posição da pessoa</label><select><option>Autora</option><option>Ré</option><option>Terceira interessada</option><option>Assistente</option></select></div>',
            '<div class="field"><label>Núcleo</label><select><option>Empresarial</option><option>Contratos</option><option>Trabalhista empresarial</option><option>Tributário</option></select></div>',
            '<div class="field full"><label>Assunto ou caso</label><input placeholder="Ex.: cobrança decorrente de fornecimento"></div>',
            '<div class="field"><label>Adverso conhecido</label><input placeholder="Pessoa ou empresa demonstrativa"></div>',
            '<div class="field"><label>Tribunal ou ambiente</label><input value="Tribunal demonstrativo/SP"></div>',
            '<div class="field"><label>Responsável</label><select><option>Ana Martins Demo</option><option>Rafael Nogueira Demo</option></select></div>',
            '<div class="field"><label>Risco inicial</label><select><option>A classificar</option><option>Baixo</option><option>Médio</option><option>Alto</option></select></div>',
          '</div>',
          '<div class="alert" style="margin-top:12px"><strong>!</strong><div><strong>Checagem de conflito necessária</strong><p>A criação poderá permanecer em triagem até a revisão do adverso e das partes relacionadas.</p></div></div>'
        ].join(""),
        source: "Pessoas · cadastro mestre",
        link: "Atlas como parte do novo processo",
        status: "Rascunho em triagem",
        permission: "PROCESSO-CRIAR · permitida",
        primary: "Criar em triagem",
        confirmationText: "Confirmo a posição da pessoa, o vínculo e que nenhuma informação foi obtida de fonte real externa."
      });
    },

    newConsult: function () {
      genericWorkflow({
        key: "new-consult",
        title: "Novo atendimento consultivo",
        intro: "Crie uma demanda jurídica sem processo judicial, preservando assunto, prazo interno, documentos e próxima ação.",
        fields: [
          '<div class="form-grid">',
            '<div class="field full"><label>Cliente</label><input value="Atlas Equipamentos Ltda." readonly></div>',
            '<div class="field full"><label>Assunto</label><input placeholder="Descreva a demanda consultiva"></div>',
            '<div class="field"><label>Área</label><select><option>Empresarial</option><option>Contratos</option><option>Societário</option><option>Digital e LGPD</option><option>Tributário</option></select></div>',
            '<div class="field"><label>Responsável</label><select><option>Ana Martins Demo</option><option>Rafael Nogueira Demo</option></select></div>',
            '<div class="field"><label>Prazo interno</label><input type="date" value="2026-06-26"></div>',
            '<div class="field"><label>Status inicial</label><select><option>Triagem</option><option>Em andamento</option><option>Aguardando cliente</option></select></div>',
            '<div class="field full"><label>Próxima ação</label><input placeholder="Ex.: solicitar documentos e validar escopo"></div>',
          '</div>'
        ].join(""),
        source: "Pessoa PES-PJ-00418",
        link: "Atlas · Consultivo",
        status: "Rascunho",
        permission: "CONSULTIVO-CRIAR · permitida",
        primary: "Criar atendimento"
      });
    },

    newTask: function () {
      genericWorkflow({
        key: "new-task",
        title: "Nova tarefa vinculada",
        intro: "A tarefa será criada no contexto de Atlas Equipamentos Ltda. e poderá ser relacionada a processo, consultivo, contrato ou cadastro.",
        fields: [
          '<div class="form-grid">',
            '<div class="field full"><label>Título</label><input placeholder="Ex.: revisar documentos societários"></div>',
            '<div class="field"><label>Responsável</label><select><option>Ana Martins Demo</option><option>Rafael Nogueira Demo</option><option>Secretaria demonstrativa</option></select></div>',
            '<div class="field"><label>Prazo</label><input type="datetime-local" value="2026-06-22T16:00"></div>',
            '<div class="field"><label>Prioridade</label><select><option>Normal</option><option>Alta</option><option>Crítica</option></select></div>',
            '<div class="field"><label>Vínculo</label><select><option>Pessoa · Atlas Equipamentos Ltda.</option><option>Consultivo CON-0028</option><option>Processo DEM-00031</option><option>Contrato CT-2025-014</option></select></div>',
            '<div class="field full"><label>Descrição</label><textarea placeholder="Contexto, resultado esperado e fonte das informações."></textarea></div>',
          '</div>'
        ].join(""),
        source: "Ação manual nesta ficha",
        link: "PES-PJ-00418",
        status: "Rascunho",
        permission: "ATIVIDADE-CRIAR · permitida",
        primary: "Criar tarefa"
      });
    },

    newAppointment: function () {
      genericWorkflow({
        key: "new-appointment",
        title: "Novo compromisso",
        intro: "Agende um compromisso com vínculo jurídico e participantes demonstrativos. Convites externos só seriam enviados após aprovação.",
        fields: [
          '<div class="form-grid">',
            '<div class="field full"><label>Título</label><input value="Reunião com Atlas Equipamentos Ltda."></div>',
            '<div class="field"><label>Início</label><input type="datetime-local" value="2026-06-24T10:00"></div>',
            '<div class="field"><label>Duração</label><select><option>30 minutos</option><option selected>60 minutos</option><option>90 minutos</option></select></div>',
            '<div class="field"><label>Responsável</label><select><option>Ana Martins Demo</option><option>Rafael Nogueira Demo</option></select></div>',
            '<div class="field"><label>Participante principal</label><select><option>Marina Costa Exemplo</option><option>Rafael Nogueira Demo</option></select></div>',
            '<div class="field full"><label>Pauta</label><textarea placeholder="Pontos de decisão, documentos e próximos passos."></textarea></div>',
          '</div>'
        ].join(""),
        source: "Agenda LegalOS",
        link: "Atlas · relacionamento",
        status: "Convite não enviado",
        permission: "AGENDA-CRIAR · permitida",
        primary: "Criar sem enviar convite"
      });
    },

    newDocument: function () {
      genericWorkflow({
        key: "new-document",
        title: "Adicionar documento",
        intro: "Registre metadados, pasta, origem, versão e permissão. Nenhum arquivo real será transmitido nesta demonstração.",
        fields: [
          '<div class="form-grid">',
            '<div class="field full"><label>Arquivo demonstrativo</label><input type="file" aria-label="Selecionar arquivo demonstrativo"></div>',
            '<div class="field"><label>Pasta</label><select><option>Cadastro</option><option>Contratos</option><option>Processos</option><option>Consultivo</option><option>LGPD</option></select></div>',
            '<div class="field"><label>Tipo</label><select><option>Documento cadastral</option><option>Minuta</option><option>Contrato</option><option>Procuração</option><option>Parecer</option></select></div>',
            '<div class="field"><label>Versão</label><input value="v1"></div>',
            '<div class="field"><label>Permissão</label><select><option>Equipe da pessoa</option><option>Equipe do caso</option><option>Restrita</option><option>Administrativa</option></select></div>',
            '<div class="field full"><label>Origem e observação</label><textarea placeholder="Informe quem forneceu o documento e para qual finalidade."></textarea></div>',
          '</div>'
        ].join(""),
        source: "Upload manual demonstrativo",
        link: "Pasta Atlas Equipamentos Ltda.",
        status: "Arquivo não enviado",
        permission: "DOCUMENTO-CRIAR · permitida",
        primary: "Registrar documento"
      });
    },

    sendEmail: function () {
      genericWorkflow({
        key: "send-email",
        title: "Compor e-mail",
        intro: "O destinatário e o vínculo serão preservados. O envio é apenas simulado e exige revisão humana.",
        fields: [
          '<div class="form-grid">',
            '<div class="field full"><label>Para</label><select><option>Marina Costa Exemplo · marina@atlas-demo.test</option><option>Rafael Nogueira Demo · rafael@atlas-demo.test</option><option>Jurídico Atlas · juridico@atlas-demo.test</option></select></div>',
            '<div class="field"><label>Vínculo</label><select><option>Pessoa PES-PJ-00418</option><option>Consultivo CON-0028</option><option>Processo DEM-00031</option><option>Contrato CT-2025-014</option></select></div>',
            '<div class="field"><label>Responsável</label><input value="Ana Martins Demo" readonly></div>',
            '<div class="field full"><label>Assunto</label><input value="Atlas Equipamentos · acompanhamento jurídico"></div>',
            '<div class="field full"><label>Mensagem</label><textarea>Olá, Marina. Registramos o acompanhamento da demanda demonstrativa e encaminhamos esta mensagem para revisão antes do envio.</textarea></div>',
            '<div class="field full"><label>Anexos</label><input type="file" multiple></div>',
          '</div>'
        ].join(""),
        source: "Composer LegalOS",
        link: "Atlas · comunicação externa",
        status: "Não enviado",
        permission: "COMUNICACAO-ENVIAR · permitida",
        primary: "Aprovar e simular envio",
        footerBadge: "Destinatário e conteúdo devem ser revisados",
        confirmationText: "Confirmo que conferi destinatário, assunto, anexos, vínculo e conteúdo da mensagem demonstrativa."
      });
    },

    requestDocument: function () {
      genericWorkflow({
        key: "request-document",
        title: "Solicitar documentos",
        intro: "Monte um checklist, escolha o canal e revise o destinatário. O pedido ficará vinculado ao cadastro e às pendências.",
        fields: [
          '<div class="drawer-section"><h3>Checklist</h3>',
            '<div class="scope-list">',
              '<label class="scope-option"><input type="checkbox" checked><span><strong>Contrato social atualizado</strong><span>Cadastro societário · prioridade alta</span></span></label>',
              '<label class="scope-option"><input type="checkbox" checked><span><strong>Procuração específica</strong><span>Processo DEM-00031</span></span></label>',
              '<label class="scope-option"><input type="checkbox" checked><span><strong>Comprovante de endereço empresarial</strong><span>Validação cadastral</span></span></label>',
              '<label class="scope-option"><input type="checkbox"><span><strong>Inventário de dados pessoais</strong><span>Atendimento consultivo de LGPD</span></span></label>',
            '</div>',
          '</div>',
          '<div class="form-grid">',
            '<div class="field"><label>Canal</label><select><option>E-mail institucional</option><option>WhatsApp supervisionado</option><option>Portal demonstrativo</option></select></div>',
            '<div class="field"><label>Destinatário</label><select><option>Marina Costa Exemplo</option><option>Rafael Nogueira Demo</option></select></div>',
            '<div class="field"><label>Prazo solicitado</label><input type="date" value="2026-06-26"></div>',
            '<div class="field"><label>Responsável interno</label><select><option>Secretaria demonstrativa</option><option>Ana Martins Demo</option></select></div>',
            '<div class="field full"><label>Mensagem de contexto</label><textarea>Para concluir a atualização cadastral demonstrativa, solicitamos o envio dos documentos selecionados.</textarea></div>',
          '</div>'
        ].join(""),
        source: "Pendências cadastrais + ação manual",
        link: "PES-PJ-00418",
        status: "Pedido não enviado",
        permission: "DOCUMENTO-SOLICITAR · permitida",
        primary: "Aprovar solicitação"
      });
    },

    registerConsent: function () {
      genericWorkflow({
        key: "register-consent",
        title: "Registrar consentimento",
        intro: "Registre o canal, escopo, validade, fonte e responsável. O sistema não presume consentimento nem amplia automaticamente a finalidade.",
        fields: [
          '<div class="form-grid">',
            '<div class="field full"><label>Pessoa vinculada</label><select><option>Marina Costa Exemplo</option><option>Rafael Nogueira Demo</option><option>Luciana Ferraz Exemplo</option><option>Eduardo Lima Demonstrativo</option></select></div>',
            '<div class="field"><label>Canal</label><select><option>E-mail institucional</option><option>WhatsApp operacional</option><option>Telefone</option><option>Portal</option></select></div>',
            '<div class="field"><label>Escopo</label><select><option>Comunicações jurídicas</option><option>Comunicações administrativas</option><option>Faturamento e reembolsos</option><option>Todos os escopos permitidos</option></select></div>',
            '<div class="field"><label>Validade</label><input type="date" value="2027-06-19"></div>',
            '<div class="field"><label>Fonte do aceite</label><select><option>Confirmação por e-mail</option><option>Documento assinado</option><option>Registro de ligação</option><option>Portal demonstrativo</option></select></div>',
            '<div class="field full"><label>Observação e evidência</label><textarea placeholder="Descreva a manifestação e onde a evidência está armazenada."></textarea></div>',
          '</div>'
        ].join(""),
        source: "Registro manual com evidência",
        link: "Atlas · pessoa física vinculada",
        status: "Não registrado",
        permission: "LGPD-CONSENTIMENTO · permitida",
        primary: "Registrar consentimento",
        sensitivity: "Sensível"
      });
    },

    startTimer: function () {
      if (timerRunning) {
        genericWorkflow({
          key: "stop-timer",
          title: "Timer em andamento",
          intro: "Há um lançamento ativo nesta ficha. Revise o vínculo e a descrição antes de pausar ou concluir.",
          fields: [
            '<div class="confidence"><strong>Tempo atual</strong><span class="badge green" id="drawerTimerValue">' + formatTime(timerSeconds) + '</span></div>',
            '<div class="form-grid">',
              '<div class="field full"><label>Vínculo</label><input value="Atlas · Consultivo CON-0028" readonly></div>',
              '<div class="field full"><label>Descrição</label><textarea>Revisão de documentos e comentários contratuais demonstrativos.</textarea></div>',
              '<div class="field"><label>Classificação</label><select><option>Faturável</option><option>Não faturável</option></select></div>',
              '<div class="field"><label>Status ao concluir</label><select><option>Enviar para revisão</option><option>Salvar como rascunho</option></select></div>',
            '</div>'
          ].join(""),
          source: "Timer LegalOS",
          link: "Consultivo CON-0028",
          status: "Em andamento",
          permission: "HORAS-LANCAR · permitida",
          primary: "Concluir lançamento"
        });
        return;
      }

      genericWorkflow({
        key: "start-timer",
        title: "Iniciar timer",
        intro: "Escolha o vínculo jurídico e descreva a atividade antes de iniciar. O timer ficará visível na topbar.",
        fields: [
          '<div class="form-grid">',
            '<div class="field full"><label>Pessoa</label><input value="Atlas Equipamentos Ltda." readonly></div>',
            '<div class="field full"><label>Vínculo</label><select><option>Consultivo CON-0028 · revisão contratual</option><option>Processo DEM-00031 · fornecimento técnico</option><option>Contrato CT-2025-014 · mensalista</option><option>Pessoa PES-PJ-00418 · cadastro</option></select></div>',
            '<div class="field full"><label>Descrição</label><textarea>Revisão de documentos e comentários contratuais demonstrativos.</textarea></div>',
            '<div class="field"><label>Classificação</label><select><option>Faturável</option><option>Não faturável</option></select></div>',
            '<div class="field"><label>Responsável</label><input value="Ana Martins Demo" readonly></div>',
          '</div>'
        ].join(""),
        source: "Timer LegalOS",
        link: "Atlas · vínculo a confirmar",
        status: "Não iniciado",
        permission: "HORAS-LANCAR · permitida",
        primary: "Confirmar e iniciar"
      });
    },

    manualTime: function () {
      genericWorkflow({
        key: "manual-time",
        title: "Lançar horas manualmente",
        intro: "O lançamento manual exige data, duração, descrição, vínculo e classificação.",
        fields: [
          '<div class="form-grid">',
            '<div class="field"><label>Data</label><input type="date" value="2026-06-19"></div>',
            '<div class="field"><label>Duração</label><input value="01:00"></div>',
            '<div class="field full"><label>Vínculo</label><select><option>Consultivo CON-0028</option><option>Processo DEM-00031</option><option>Pessoa PES-PJ-00418</option></select></div>',
            '<div class="field full"><label>Descrição</label><textarea placeholder="Descreva a atividade efetivamente realizada."></textarea></div>',
            '<div class="field"><label>Classificação</label><select><option>Faturável</option><option>Não faturável</option></select></div>',
            '<div class="field"><label>Status</label><select><option>Enviar para revisão</option><option>Rascunho</option></select></div>',
          '</div>'
        ].join(""),
        source: "Lançamento manual",
        link: "Atlas Equipamentos Ltda.",
        status: "Rascunho",
        permission: "HORAS-LANCAR · permitida",
        primary: "Registrar horas"
      });
    }
  };

  var openWhatsApp = function () {
    openDrawer(
      "Enviar WhatsApp",
      "LegalOS · Comunicação supervisionada",
      [
        '<div class="wizard-steps">',
          '<div class="wizard-step active">1. Canal</div>',
          '<div class="wizard-step">2. Mensagem</div>',
          '<div class="wizard-step">3. Aprovação</div>',
          '<div class="wizard-step">4. Registro</div>',
        '</div>',
        '<div class="alert">',
          '<strong>!</strong>',
          '<div><strong>Canal em modo supervisionado</strong><p>Nenhuma mensagem será enviada automaticamente. O destinatário, conteúdo e vínculo precisam de aprovação humana.</p></div>',
        '</div>',
        '<div class="form-grid">',
          '<div class="field full"><label>Destinatário</label><select id="waRecipient"><option>Marina Costa Exemplo · (11) 90000-0001</option><option>Rafael Nogueira Demo · (11) 90000-0002</option></select></div>',
          '<div class="field"><label>Canal</label><select><option>WhatsApp demonstrativo · pendente de validação</option></select></div>',
          '<div class="field"><label>Vínculo</label><select><option>Pessoa PES-PJ-00418</option><option>Consultivo CON-0028</option><option>Compromisso AGE-0194</option></select></div>',
          '<div class="field full"><label>Mensagem</label><textarea id="waMessage">Olá, Marina. Esta é uma mensagem demonstrativa preparada para revisão sobre o acompanhamento jurídico da Atlas Equipamentos Ltda.</textarea></div>',
        '</div>',
        traceHtml("Composer supervisionado", "Atlas · comunicação externa", "Canal pendente / não enviado", "COMUNICACAO-WA · supervisionada")
      ].join(""),
      [
        '<div class="drawer-footer-left"><span class="badge yellow">Etapa 1 de 4</span></div>',
        '<div class="drawer-footer-right">',
          '<button class="button" data-close-drawer>Cancelar</button>',
          '<button class="button primary" id="waReview">Avançar para aprovação</button>',
        '</div>'
      ].join("")
    );
  };

  var showWhatsAppReview = function () {
    var recipient = $("#waRecipient") ? $("#waRecipient").value : "Marina Costa Exemplo";
    var message = $("#waMessage") ? $("#waMessage").value : "";

    drawerBody.innerHTML = [
      '<div class="wizard-steps">',
        '<div class="wizard-step done">1. Canal</div>',
        '<div class="wizard-step done">2. Mensagem</div>',
        '<div class="wizard-step active">3. Aprovação</div>',
        '<div class="wizard-step">4. Registro</div>',
      '</div>',
      '<div class="drawer-section">',
        '<h3>Revisão antes do envio <span class="badge yellow">Aguardando aprovação</span></h3>',
        '<div class="preview-panel">',
          '<div class="preview-body">',
            '<div class="preview-stat"><span>Destinatário</span><strong>' + recipient + '</strong></div>',
            '<div class="preview-stat"><span>Canal</span><strong>WhatsApp demonstrativo</strong></div>',
            '<div class="preview-stat"><span>Vínculo</span><strong>Pessoa PES-PJ-00418</strong></div>',
            '<div class="preview-stat"><span>Responsável</span><strong>Ana Martins Demo</strong></div>',
          '</div>',
        '</div>',
        '<div class="field" style="margin-top:11px"><label>Conteúdo final</label><textarea readonly>' + escapeHtml(message) + '</textarea></div>',
      '</div>',
      '<label class="confirmation"><input type="checkbox" data-enable-target="waApprove"><span>Confirmo que conferi o número fictício, a identidade do destinatário, o vínculo e o conteúdo. Autorizo apenas a simulação do envio.</span></label>',
      traceHtml("Composer LegalOS", "Atlas · pessoa e comunicação", "Aguardando aprovação humana", "COMUNICACAO-WA · supervisionada")
    ].join("");

    drawerFooter.innerHTML = [
      '<div class="drawer-footer-left"><span class="badge yellow">Etapa 3 de 4</span></div>',
      '<div class="drawer-footer-right">',
        '<button class="button" data-action="send-whatsapp">Voltar e editar</button>',
        '<button class="button primary" id="waApprove" disabled>Simular envio e registrar</button>',
      '</div>'
    ].join("");
  };

  var openProposalWizard = function () {
    openDrawer(
      "Criar proposta",
      "LegalOS · CRM jurídico · Etapa 1",
      [
        '<div class="wizard-steps">',
          '<div class="wizard-step active">1. Serviço</div>',
          '<div class="wizard-step">2. Escopo</div>',
          '<div class="wizard-step">3. Condições</div>',
          '<div class="wizard-step">4. Conflito</div>',
        '</div>',
        '<div class="drawer-intro">A proposta ficará vinculada à Atlas Equipamentos Ltda. e não poderá avançar para envio sem checagem de conflito válida.</div>',
        '<div class="drawer-section"><h3>Selecione o serviço</h3>',
          '<div class="choice-grid">',
            '<label class="choice-card selected"><input type="radio" name="service" checked><strong>Revisão contratual</strong><span>Análise, comentários e negociação de minuta.</span></label>',
            '<label class="choice-card"><input type="radio" name="service"><strong>Assessoria societária</strong><span>Governança, reorganização ou operação societária.</span></label>',
            '<label class="choice-card"><input type="radio" name="service"><strong>Parecer empresarial</strong><span>Opinião jurídica estruturada sobre questão específica.</span></label>',
            '<label class="choice-card"><input type="radio" name="service"><strong>Escopo personalizado</strong><span>Configuração manual das entregas e premissas.</span></label>',
          '</div>',
        '</div>',
        traceHtml("CRM · ficha da pessoa", "Atlas Equipamentos Ltda.", "Rascunho de proposta", "CRM-PROPOSTA-CRIAR · permitida")
      ].join(""),
      [
        '<div class="drawer-footer-left"><span class="badge">Etapa 1 de 4</span></div>',
        '<div class="drawer-footer-right"><button class="button" data-close-drawer>Cancelar</button><button class="button primary" data-proposal-step="2">Continuar</button></div>'
      ].join("")
    );
  };

  var proposalStep = function (step) {
    if (step === 2) {
      drawerKicker.textContent = "LegalOS · CRM jurídico · Etapa 2";
      drawerBody.innerHTML = [
        '<div class="wizard-steps">',
          '<div class="wizard-step done">1. Serviço</div>',
          '<div class="wizard-step active">2. Escopo</div>',
          '<div class="wizard-step">3. Condições</div>',
          '<div class="wizard-step">4. Conflito</div>',
        '</div>',
        '<div class="form-grid">',
          '<div class="field full"><label>Serviço</label><input value="Revisão contratual" readonly></div>',
          '<div class="field full"><label>Escopo</label><textarea>Revisão de minuta, marcação de riscos, reunião de alinhamento e uma rodada de negociação demonstrativa.</textarea></div>',
          '<div class="field"><label>Responsável</label><select><option>Ana Martins Demo</option><option>Rafael Nogueira Demo</option></select></div>',
          '<div class="field"><label>Prazo estimado</label><select><option>5 dias úteis</option><option>10 dias úteis</option><option>Conforme cronograma</option></select></div>',
          '<div class="field full"><label>Premissas e exclusões</label><textarea>Não inclui contencioso, diligência externa ou emissão de opinião tributária.</textarea></div>',
        '</div>',
        traceHtml("CRM · ficha da pessoa", "Atlas · nova proposta", "Escopo em elaboração", "CRM-PROPOSTA-CRIAR · permitida")
      ].join("");
      drawerFooter.innerHTML = '<div class="drawer-footer-left"><span class="badge">Etapa 2 de 4</span></div><div class="drawer-footer-right"><button class="button" data-proposal-step="1">Voltar</button><button class="button primary" data-proposal-step="3">Continuar</button></div>';
      return;
    }

    if (step === 3) {
      drawerKicker.textContent = "LegalOS · CRM jurídico · Etapa 3";
      drawerBody.innerHTML = [
        '<div class="wizard-steps">',
          '<div class="wizard-step done">1. Serviço</div>',
          '<div class="wizard-step done">2. Escopo</div>',
          '<div class="wizard-step active">3. Condições</div>',
          '<div class="wizard-step">4. Conflito</div>',
        '</div>',
        '<div class="alert blue"><strong>i</strong><div><strong>Valor demonstrativo</strong><p>Não representa preço real. A visualização e o envio dependeriam de permissão comercial.</p></div></div>',
        '<div class="form-grid">',
          '<div class="field"><label>Modelo de cobrança</label><select><option>Valor fixo</option><option>Horas</option><option>Mensalidade adicional</option></select></div>',
          '<div class="field"><label>Valor demonstrativo</label><input value="R$ 00.000,00"></div>',
          '<div class="field"><label>Validade</label><input type="date" value="2026-07-03"></div>',
          '<div class="field"><label>Responsável comercial</label><select><option>Ana Martins Demo</option></select></div>',
          '<div class="field full"><label>Condições</label><textarea>Condições demonstrativas sujeitas à aprovação interna e à checagem de conflito.</textarea></div>',
        '</div>',
        traceHtml("CRM · condições comerciais", "Atlas · nova proposta", "Não aprovada", "CRM-VALORES · demonstrativa")
      ].join("");
      drawerFooter.innerHTML = '<div class="drawer-footer-left"><span class="badge">Etapa 3 de 4</span></div><div class="drawer-footer-right"><button class="button" data-proposal-step="2">Voltar</button><button class="button primary" data-proposal-step="4">Checar conflito</button></div>';
      return;
    }

    if (step === 4) {
      drawerKicker.textContent = "LegalOS · CRM jurídico · Etapa 4";
      drawerBody.innerHTML = [
        '<div class="wizard-steps">',
          '<div class="wizard-step done">1. Serviço</div>',
          '<div class="wizard-step done">2. Escopo</div>',
          '<div class="wizard-step done">3. Condições</div>',
          '<div class="wizard-step active">4. Conflito</div>',
        '</div>',
        '<div class="alert"><strong>!</strong><div><strong>Conversão condicionada</strong><p>A checagem mais recente tem resultado potencial. A proposta será criada como bloqueada para envio até decisão humana.</p></div></div>',
        '<div class="conflict-result potential"><div class="conflict-result-head"><strong>Horizonte Energia Renovável Ltda.</strong><span class="badge yellow">Potencial</span></div><p>Coligada informada com proposta arquivada em área distinta. Exige revisão de sócio.</p></div>',
        '<div class="form-grid" style="margin-top:11px">',
          '<div class="field full"><label>Tratamento inicial</label><select><option>Criar proposta bloqueada para envio</option><option>Cancelar criação e revisar conflito</option></select></div>',
          '<div class="field full"><label>Observação</label><textarea>Aguardar decisão da checagem CF-2026-0619-04 antes de qualquer comunicação externa.</textarea></div>',
        '</div>',
        '<label class="confirmation"><input type="checkbox" data-enable-target="proposalFinish"><span>Confirmo que a proposta deve permanecer bloqueada, sem envio ou conversão, até decisão humana registrada.</span></label>',
        traceHtml("CRM + Conflitos", "Atlas · PROP em criação", "Aguardando aprovação", "CRM-PROPOSTA-CRIAR · bloqueio ativo")
      ].join("");
      drawerFooter.innerHTML = '<div class="drawer-footer-left"><span class="badge yellow">Etapa 4 de 4</span></div><div class="drawer-footer-right"><button class="button" data-proposal-step="3">Voltar</button><button class="button primary" id="proposalFinish" disabled>Criar proposta bloqueada</button></div>';
      return;
    }

    openProposalWizard();
  };

  var openContractWizard = function () {
    openDrawer(
      "Criar contrato",
      "LegalOS · Contratos · Etapa 1",
      [
        '<div class="wizard-steps">',
          '<div class="wizard-step active">1. Origem</div>',
          '<div class="wizard-step">2. Modelo</div>',
          '<div class="wizard-step">3. Partes</div>',
          '<div class="wizard-step">4. Revisão</div>',
        '</div>',
        '<div class="drawer-intro">O contrato pode nascer de uma proposta aprovada ou de um modelo permitido. Nenhum documento real será criado ou assinado.</div>',
        '<div class="choice-grid">',
          '<label class="choice-card selected"><input type="radio" name="contract-origin" checked><strong>Partir de proposta</strong><span>PROP-2026-011 · revisão de carteira contratual.</span></label>',
          '<label class="choice-card"><input type="radio" name="contract-origin"><strong>Partir de modelo</strong><span>Modelo aprovado pelo núcleo de Contratos.</span></label>',
        '</div>',
        traceHtml("Contratos + CRM", "Atlas Equipamentos Ltda.", "Origem não confirmada", "CONTRATO-CRIAR · permitida")
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge">Etapa 1 de 4</span></div><div class="drawer-footer-right"><button class="button" data-close-drawer>Cancelar</button><button class="button primary" data-contract-step="2">Continuar</button></div>'
    );
  };

  var contractStep = function (step) {
    if (step === 2) {
      drawerKicker.textContent = "LegalOS · Contratos · Etapa 2";
      drawerBody.innerHTML = [
        '<div class="wizard-steps"><div class="wizard-step done">1. Origem</div><div class="wizard-step active">2. Modelo</div><div class="wizard-step">3. Partes</div><div class="wizard-step">4. Revisão</div></div>',
        '<div class="form-grid">',
          '<div class="field full"><label>Proposta de origem</label><select><option>PROP-2026-011 · revisão de carteira contratual</option><option>PROP-2026-017 · reorganização societária</option></select></div>',
          '<div class="field full"><label>Modelo</label><select><option>Prestação de serviços empresariais · versão 6</option><option>Acordo de confidencialidade bilateral · versão 4</option></select></div>',
          '<div class="field"><label>Responsável</label><select><option>Ana Martins Demo</option><option>Rafael Nogueira Demo</option></select></div>',
          '<div class="field"><label>Fluxo de aprovação</label><select><option>Núcleo + responsável + cliente</option><option>Responsável + cliente</option></select></div>',
        '</div>',
        traceHtml("Biblioteca de modelos + CRM", "Atlas · contrato em criação", "Modelo não instanciado", "CONTRATO-MODELO · permitida")
      ].join("");
      drawerFooter.innerHTML = '<div class="drawer-footer-left"><span class="badge">Etapa 2 de 4</span></div><div class="drawer-footer-right"><button class="button" data-contract-step="1">Voltar</button><button class="button primary" data-contract-step="3">Continuar</button></div>';
      return;
    }

    if (step === 3) {
      drawerKicker.textContent = "LegalOS · Contratos · Etapa 3";
      drawerBody.innerHTML = [
        '<div class="wizard-steps"><div class="wizard-step done">1. Origem</div><div class="wizard-step done">2. Modelo</div><div class="wizard-step active">3. Partes</div><div class="wizard-step">4. Revisão</div></div>',
        '<div class="form-grid">',
          '<div class="field full"><label>Contratante</label><input value="Atlas Equipamentos Ltda. · 00.000.000/0001-00" readonly></div>',
          '<div class="field full"><label>Contratada</label><input value="Escritório Jurídico Demonstrativo Ltda. · dado fictício" readonly></div>',
          '<div class="field"><label>Representante</label><select><option>Marina Costa Exemplo</option><option>Rafael Nogueira Demo</option></select></div>',
          '<div class="field"><label>Contato de assinatura</label><input value="juridico@atlas-demo.test"></div>',
          '<div class="field"><label>Início da vigência</label><input type="date" value="2026-07-01"></div>',
          '<div class="field"><label>Término</label><input type="date" value="2027-06-30"></div>',
        '</div>',
        '<div class="alert"><strong>!</strong><div><strong>Dados de representação devem ser validados</strong><p>A procuração e o contrato social ainda possuem pendências cadastrais.</p></div></div>',
        traceHtml("Pessoas + Proposta + Modelo", "Atlas · contrato em criação", "Partes em validação", "CONTRATO-CRIAR · permitida")
      ].join("");
      drawerFooter.innerHTML = '<div class="drawer-footer-left"><span class="badge">Etapa 3 de 4</span></div><div class="drawer-footer-right"><button class="button" data-contract-step="2">Voltar</button><button class="button primary" data-contract-step="4">Revisar</button></div>';
      return;
    }

    if (step === 4) {
      drawerKicker.textContent = "LegalOS · Contratos · Etapa 4";
      drawerBody.innerHTML = [
        '<div class="wizard-steps"><div class="wizard-step done">1. Origem</div><div class="wizard-step done">2. Modelo</div><div class="wizard-step done">3. Partes</div><div class="wizard-step active">4. Revisão</div></div>',
        '<div class="alert blue"><strong>i</strong><div><strong>Contrato será criado como minuta</strong><p>Não haverá assinatura, envio ou aprovação automática.</p></div></div>',
        '<div class="preview-panel"><div class="preview-body">',
          '<div class="preview-stat"><span>Origem</span><strong>PROP-2026-011</strong></div>',
          '<div class="preview-stat"><span>Modelo</span><strong>Prestação de serviços · v6</strong></div>',
          '<div class="preview-stat"><span>Contratante</span><strong>Atlas Equipamentos Ltda.</strong></div>',
          '<div class="preview-stat"><span>Responsável</span><strong>Ana Martins Demo</strong></div>',
          '<div class="preview-stat"><span>Vigência</span><strong>01 jul. 2026 a 30 jun. 2027</strong></div>',
          '<div class="preview-stat"><span>Status</span><strong>Minuta aguardando validação</strong></div>',
        '</div></div>',
        '<label class="confirmation"><input type="checkbox" data-enable-target="contractFinish"><span>Confirmo a origem, o modelo, as partes e que o resultado será apenas uma minuta demonstrativa sujeita a revisão.</span></label>',
        traceHtml("Contratos + CRM + Pessoas", "Atlas · nova minuta", "Aguardando confirmação", "CONTRATO-CRIAR · permitida")
      ].join("");
      drawerFooter.innerHTML = '<div class="drawer-footer-left"><span class="badge">Etapa 4 de 4</span></div><div class="drawer-footer-right"><button class="button" data-contract-step="3">Voltar</button><button class="button primary" id="contractFinish" disabled>Criar minuta</button></div>';
      return;
    }

    openContractWizard();
  };

  var openConflictCheck = function () {
    openDrawer(
      "Checar conflito",
      "LegalOS · Conflitos e impedimentos",
      [
        '<div class="drawer-intro">A análise consulta apenas registros demonstrativos permitidos. Correspondências são indícios e não substituem decisão profissional.</div>',
        '<div class="form-grid">',
          '<div class="field full"><label>Pessoa principal</label><input value="Atlas Equipamentos Ltda. · 00.000.000/0001-00" readonly></div>',
          '<div class="field"><label>Área jurídica</label><select><option>Empresarial e societário</option><option>Contratos</option><option>Contencioso empresarial</option><option>Trabalhista empresarial</option></select></div>',
          '<div class="field"><label>Origem do contato</label><select><option>Cliente ativo</option><option>Nova proposta</option><option>Indicação</option><option>Parte adversa</option></select></div>',
          '<div class="field"><label>Grupo econômico</label><input value="Grupo Atlas Demo"></div>',
          '<div class="field"><label>Responsável</label><input value="Ana Martins Demo" readonly></div>',
          '<div class="field full"><label>Partes ou assuntos adicionais</label><textarea>Horizonte Energia Renovável Ltda.; Vértice Componentes Demo; reorganização societária demonstrativa.</textarea></div>',
        '</div>',
        '<div class="drawer-section" style="margin-top:14px">',
          '<h3>Fontes a consultar <span class="badge blue">5 fontes internas</span></h3>',
          '<div class="card">',
            '<div class="scan-source"><span class="scan-icon">PE</span><span class="scan-copy"><strong>Pessoas e grupos econômicos</strong><span>Clientes, prospects, adversos, representantes e vínculos</span></span><span class="scan-status">Pronta</span></div>',
            '<div class="scan-source"><span class="scan-icon">PR</span><span class="scan-copy"><strong>Processos</strong><span>Partes, adversos e correspondências de nomes</span></span><span class="scan-status">Pronta</span></div>',
            '<div class="scan-source"><span class="scan-icon">CT</span><span class="scan-copy"><strong>Contratos</strong><span>Partes, vigência e escopo</span></span><span class="scan-status">Pronta</span></div>',
            '<div class="scan-source"><span class="scan-icon">CR</span><span class="scan-copy"><strong>CRM e propostas</strong><span>Oportunidades abertas e arquivadas</span></span><span class="scan-status">Pronta</span></div>',
            '<div class="scan-source"><span class="scan-icon">CM</span><span class="scan-copy"><strong>Comunicações relevantes</strong><span>Metadados permitidos e vínculos</span></span><span class="scan-status">Pronta</span></div>',
          '</div>',
        '</div>',
        traceHtml("Fontes internas permitidas", "Atlas + grupo + partes relacionadas", "Parâmetros em revisão", "CONFLITO-EXECUTAR · permitida")
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge red">Ação jurídica sensível</span></div><div class="drawer-footer-right"><button class="button" data-close-drawer>Cancelar</button><button class="button primary" id="runConflictScan">Executar checagem</button></div>'
    );
  };

  var showConflictResults = function () {
    drawerKicker.textContent = "LegalOS · Conflitos · Resultado";
    drawerBody.innerHTML = [
      '<div class="alert"><strong>!</strong><div><strong>Resultado potencial</strong><p>Há indícios que exigem leitura humana. Nenhum bloqueio ou liberação foi decidido automaticamente.</p></div></div>',
      '<div class="drawer-section">',
        '<h3>Resultados por fonte <span class="badge yellow">1 potencial · 3 contextuais</span></h3>',
        '<div class="conflict-result potential"><div class="conflict-result-head"><strong>Horizonte Energia Renovável Ltda.</strong><span class="badge yellow">Potencial</span></div><p>Coligada informada com confiança de 72%. Proposta arquivada em área distinta, sem contratação identificada.</p></div>',
        '<div class="conflict-result"><div class="conflict-result-head"><strong>Vértice Componentes Demo</strong><span class="badge blue">Adverso conhecido</span></div><p>Parte adversa no processo DEM-00031 da própria Atlas. Contexto já existente.</p></div>',
        '<div class="conflict-result"><div class="conflict-result-head"><strong>Nomes processuais semelhantes</strong><span class="badge green">Descartados</span></div><p>Duas correspondências fonéticas foram descartadas por documento e relacionamento divergentes.</p></div>',
        '<div class="conflict-result"><div class="conflict-result-head"><strong>Contratos e comunicações</strong><span class="badge green">Sem bloqueio novo</span></div><p>Não foram encontrados contratos ativos contraditórios no escopo permitido.</p></div>',
      '</div>',
      '<div class="drawer-section">',
        '<h3>Decisão humana</h3>',
        '<div class="decision-grid">',
          '<button class="decision" data-conflict-decision="Liberado">Liberado</button>',
          '<button class="decision" data-conflict-decision="Potencial">Potencial</button>',
          '<button class="decision" data-conflict-decision="Bloqueado">Bloqueado</button>',
          '<button class="decision selected" data-conflict-decision="Aguardando aprovação">Aguardar aprovação</button>',
        '</div>',
        '<div class="field" style="margin-top:10px"><label>Justificativa obrigatória</label><textarea id="conflictReason">Correspondência com coligada deve ser revisada pelo sócio responsável antes de qualquer nova conversão comercial.</textarea></div>',
      '</div>',
      '<label class="confirmation"><input type="checkbox" data-enable-target="saveConflictDecision"><span>Confirmo que li as fontes e que esta decisão é humana, fundamentada e limitada ao escopo informado.</span></label>',
      traceHtml("Pessoas, Processos, Contratos, CRM e Comunicações", "CF-2026-0619-04", "Resultado potencial", "CONFLITO-DECIDIR · aprovação necessária")
    ].join("");

    drawerFooter.innerHTML = '<div class="drawer-footer-left"><span class="badge yellow" id="conflictDecisionBadge">Aguardando aprovação</span></div><div class="drawer-footer-right"><button class="button" data-action="check-conflict">Refazer parâmetros</button><button class="button primary" id="saveConflictDecision" disabled>Registrar decisão</button></div>';
  };

  var openAIAnalysis = function () {
    openDrawer(
      "Analisar com IA",
      "LegalOS · IA contextual auditável",
      [
        '<div class="confidence"><strong>Confiança estimada</strong><span class="confidence-meter"><span class="confidence-track"><span></span></span><b>82%</b></span></div>',
        '<div class="drawer-section">',
          '<h3>Resumo assistivo <span class="badge purple">Revisão necessária</span></h3>',
          '<div class="drawer-intro">Atlas Equipamentos Ltda. é cliente PJ mensalista, com três processos ativos, quatro demandas consultivas e dois contratos vigentes. O relacionamento está saudável, mas há uma checagem de conflito potencial aguardando decisão e três documentos cadastrais pendentes.</div>',
        '</div>',
        '<div class="drawer-section">',
          '<h3>Fontes consideradas</h3>',
          '<div class="source-list">',
            '<div class="source-line"><span>Cadastro e relacionamentos</span><strong>7 registros · 100% permitido</strong></div>',
            '<div class="source-line"><span>Processos vinculados</span><strong>3 registros</strong></div>',
            '<div class="source-line"><span>Consultivo</span><strong>4 demandas</strong></div>',
            '<div class="source-line"><span>Contratos e propostas</span><strong>4 registros</strong></div>',
            '<div class="source-line"><span>Comunicações</span><strong>18 metadados permitidos</strong></div>',
            '<div class="source-line"><span>Última indexação</span><strong>18 jun. 2026 · 16:23</strong></div>',
          '</div>',
        '</div>',
        '<div class="drawer-section">',
          '<h3>Lacunas e cautelas</h3>',
          '<div class="alert"><strong>1</strong><div><strong>Grupo econômico incompleto</strong><p>O vínculo com Horizonte Energia Renovável Ltda. tem confiança de 72% e requer comprovação.</p></div></div>',
          '<div class="alert"><strong>2</strong><div><strong>Documentos cadastrais pendentes</strong><p>A qualidade cadastral pode mudar após o recebimento dos três documentos solicitados.</p></div></div>',
        '</div>',
        '<div class="field"><label>Nota revisada para registrar</label><textarea id="aiReviewedNote">Resumo revisado: manter acompanhamento de documentos pendentes e submeter a correspondência de conflito ao sócio responsável antes de nova conversão comercial.</textarea></div>',
        '<label class="confirmation"><input type="checkbox" data-enable-target="saveAiNote"><span>Confirmo que revisei criticamente a análise e assumo a autoria humana da nota que será registrada.</span></label>',
        traceHtml("Índice assistivo LegalOS", "PES-PJ-00418", "Análise não registrada", "IA-CONTEXTO · permitida")
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge purple">IA não decide nem altera dados</span></div><div class="drawer-footer-right"><button class="button" data-close-drawer>Fechar sem registrar</button><button class="button primary" id="saveAiNote" disabled>Registrar nota revisada</button></div>'
    );
  };

  var openEnrichment = function () {
    openDrawer(
      "Importar ou enriquecer CNPJ",
      "LegalOS · Enriquecimento cadastral · Dry-run",
      [
        '<div class="alert blue"><strong>i</strong><div><strong>Nenhuma alteração automática</strong><p>O modo dry-run compara dados atuais e propostas demonstrativas. Fontes externas reais não são consultadas.</p></div></div>',
        '<div class="form-grid">',
          '<div class="field full"><label>CNPJ demonstrativo</label><input value="00.000.000/0001-00" readonly></div>',
          '<div class="field"><label>Fonte simulada</label><select><option>Provedor cadastral demonstrativo</option><option>Arquivo importado pelo usuário</option></select></div>',
          '<div class="field"><label>Modo</label><select><option>Dry-run · comparar apenas</option></select></div>',
        '</div>',
        '<div class="drawer-section" style="margin-top:14px">',
          '<h3>Estado atual <span class="badge yellow">Qualidade 87%</span></h3>',
          '<div class="before-after">',
            '<div class="change-column"><h4>Cadastro LegalOS</h4><div class="change-row"><span>Razão social</span><strong>Atlas Equipamentos Ltda.</strong></div><div class="change-row"><span>Segmento</span><strong>Indústria e fornecimento técnico</strong></div><div class="change-row"><span>Endereço</span><strong>São Paulo/SP</strong></div><div class="change-row"><span>Quadro societário</span><strong>Não validado</strong></div></div>',
            '<div class="change-column"><h4>Proposta simulada</h4><div class="change-row"><span>Razão social</span><strong>Aguardando dry-run</strong></div><div class="change-row"><span>Segmento</span><strong>Aguardando dry-run</strong></div><div class="change-row"><span>Endereço</span><strong>Aguardando dry-run</strong></div><div class="change-row"><span>Quadro societário</span><strong>Aguardando dry-run</strong></div></div>',
          '</div>',
        '</div>',
        traceHtml("Provedor cadastral demonstrativo", "CNPJ 00.000.000/0001-00", "Integração pendente", "PES-ENRIQUECER · dry-run")
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge yellow">Integração pendente</span></div><div class="drawer-footer-right"><button class="button" data-close-drawer>Cancelar</button><button class="button primary" id="runDryRun">Executar dry-run</button></div>'
    );
  };

  var showDryRun = function () {
    drawerKicker.textContent = "LegalOS · Enriquecimento · Resultado do dry-run";
    drawerBody.innerHTML = [
      '<div class="alert"><strong>!</strong><div><strong>3 divergências e 2 complementos</strong><p>Nenhuma informação foi aplicada. Revise cada diferença e solicite aprovação para atualizar o cadastro.</p></div></div>',
      '<div class="before-after">',
        '<div class="change-column">',
          '<h4>Cadastro atual</h4>',
          '<div class="change-row"><span>Razão social</span><strong>Atlas Equipamentos Ltda.</strong></div>',
          '<div class="change-row"><span>Endereço</span><strong>Avenida Exemplo, 1000</strong></div>',
          '<div class="change-row"><span>Segmento</span><strong>Indústria e fornecimento técnico</strong></div>',
          '<div class="change-row"><span>Grupo econômico</span><strong>Grupo Atlas Demo</strong></div>',
          '<div class="change-row"><span>Situação simulada</span><strong>Não informada</strong></div>',
        '</div>',
        '<div class="change-column">',
          '<h4>Proposta demonstrativa</h4>',
          '<div class="change-row"><span>Razão social</span><strong>Atlas Equipamentos Ltda.</strong></div>',
          '<div class="change-row"><span>Endereço</span><strong>Avenida Exemplo, 1000 · Conj. Demo</strong></div>',
          '<div class="change-row"><span>Segmento</span><strong>Fabricação e fornecimento técnico</strong></div>',
          '<div class="change-row"><span>Grupo econômico</span><strong>Atlas Participações Demo</strong></div>',
          '<div class="change-row"><span>Situação simulada</span><strong>Ativa</strong></div>',
        '</div>',
      '</div>',
      '<div class="drawer-section" style="margin-top:14px">',
        '<h3>Campos selecionados para aprovação</h3>',
        '<div class="scope-list">',
          '<label class="scope-option"><input type="checkbox" checked><span><strong>Complemento do endereço</strong><span>Confiança demonstrativa: 94%</span></span></label>',
          '<label class="scope-option"><input type="checkbox" checked><span><strong>Descrição do segmento</strong><span>Confiança demonstrativa: 88%</span></span></label>',
          '<label class="scope-option"><input type="checkbox"><span><strong>Grupo econômico</strong><span>Confiança 61% · exige prova documental</span></span></label>',
          '<label class="scope-option"><input type="checkbox" checked><span><strong>Situação simulada</strong><span>Confiança demonstrativa: 97%</span></span></label>',
        '</div>',
      '</div>',
      '<div class="field"><label>Justificativa da solicitação</label><textarea>Atualização cadastral periódica. O grupo econômico permanecerá sem alteração até comprovação documental.</textarea></div>',
      '<label class="confirmation"><input type="checkbox" data-enable-target="approveDryRun"><span>Confirmo que revisei as divergências e solicito aprovação humana, sem aplicação automática.</span></label>',
      traceHtml("Provedor cadastral demonstrativo", "PES-PJ-00418", "Dry-run concluído · não aplicado", "PES-ENRIQUECER · aprovação")
    ].join("");
    drawerFooter.innerHTML = '<div class="drawer-footer-left"><span class="badge purple">Dry-run concluído</span></div><div class="drawer-footer-right"><button class="button" data-action="enrich">Refazer</button><button class="button primary" id="approveDryRun" disabled>Enviar para aprovação</button></div>';
  };

  var openStatesLab = function () {
    openDrawer(
      "Estados operacionais da ficha",
      "LegalOS · Diagnóstico visual",
      [
        '<div class="drawer-intro">Use os controles abaixo para visualizar estados intermediários sem perder o contexto da pessoa jurídica.</div>',
        '<div class="status-center">',
          '<button class="state-tile" data-simulate-state="loading"><div class="state-tile-head">Skeleton da ficha <span class="mini-dot"></span></div><p>Simula carregamento por dois segundos.</p></button>',
          '<button class="state-tile" data-simulate-state="empty-process"><div class="state-tile-head">Filtro sem resultado <span class="mini-dot"></span></div><p>Abre Processos com critério impossível.</p></button>',
          '<button class="state-tile" data-simulate-state="sync-error"><div class="state-tile-head">Erro recuperável <span class="mini-dot red"></span></div><p>Abre o painel de sincronização documental.</p></button>',
          '<button class="state-tile" data-simulate-state="permission"><div class="state-tile-head">Sem permissão <span class="mini-dot red"></span></div><p>Abre o Financeiro em modo protegido.</p></button>',
          '<button class="state-tile" data-action="enrich"><div class="state-tile-head">Integração e dry-run <span class="mini-dot warning"></span></div><p>Compara dados sem aplicação automática.</p></button>',
          '<button class="state-tile" data-action="check-conflict"><div class="state-tile-head">Aguardando aprovação <span class="mini-dot warning"></span></div><p>Revisa resultado de conflito potencial.</p></button>',
          '<button class="state-tile" data-action="request-document"><div class="state-tile-head">Cadastro incompleto <span class="mini-dot warning"></span></div><p>Abre checklist de documentos pendentes.</p></button>',
          '<button class="state-tile" data-simulate-state="finance-visible"><div class="state-tile-head">Permissão temporária <span class="mini-dot purple"></span></div><p>Simula liberação auditada de valores fictícios.</p></button>',
        '</div>',
        traceHtml("Controlador visual local", "Ficha Atlas", "Nenhuma alteração persistente", "Diagnóstico demonstrativo")
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge">Ambiente demonstrativo</span></div><div class="drawer-footer-right"><button class="button primary" data-close-drawer>Concluir</button></div>'
    );
  };

  var openFinanceAccess = function () {
    genericWorkflow({
      key: "finance-access",
      title: "Solicitar acesso financeiro",
      intro: "A liberação demonstrativa é temporária e exclusivamente visual. A solicitação exige finalidade e confirmação.",
      fields: [
        '<div class="form-grid">',
          '<div class="field"><label>Perfil requerido</label><input value="FIN-VALORES · visualização" readonly></div>',
          '<div class="field"><label>Duração</label><select><option>Somente esta sessão</option><option>15 minutos</option></select></div>',
          '<div class="field full"><label>Finalidade</label><select><option>Revisão de vínculo contratual</option><option>Preparação de reunião</option><option>Conferência de pendência</option></select></div>',
          '<div class="field full"><label>Justificativa</label><textarea>Validar a existência de faturas e o vínculo com contratos demonstrativos da pessoa jurídica.</textarea></div>',
        '</div>'
      ].join(""),
      source: "Controle de acesso financeiro",
      link: "Atlas · Financeiro",
      status: "Sem permissão",
      permission: "FIN-VALORES · não concedida",
      primary: "Simular aprovação temporária",
      confirmationText: "Confirmo a necessidade demonstrativa, o caráter temporário e que os valores exibidos serão fictícios.",
      footerBadge: "Acesso sensível e auditado"
    });
  };

  var simpleAction = function (title, intro, key, primary) {
    genericWorkflow({
      key: key,
      title: title,
      intro: intro,
      fields: [
        '<div class="form-grid">',
          '<div class="field full"><label>Pessoa vinculada</label><input value="Atlas Equipamentos Ltda. · PES-PJ-00418" readonly></div>',
          '<div class="field full"><label>Contexto ou observação</label><textarea placeholder="Registre o contexto e a finalidade desta ação demonstrativa."></textarea></div>',
          '<div class="field"><label>Responsável</label><select><option>Ana Martins Demo</option><option>Rafael Nogueira Demo</option><option>Secretaria demonstrativa</option></select></div>',
          '<div class="field"><label>Status inicial</label><select><option>Rascunho</option><option>Em revisão</option><option>Aguardando aprovação</option></select></div>',
        '</div>'
      ].join(""),
      source: "Ficha da pessoa jurídica",
      link: "PES-PJ-00418",
      status: "Rascunho",
      permission: "Operação contextual · simulada",
      primary: primary || "Confirmar operação"
    });
  };

  var openFolder = function () {
    openDrawer(
      "Pasta da pessoa jurídica",
      "LegalOS · Documentos · Atlas Equipamentos Ltda.",
      [
        '<div class="drawer-intro">Visão contextual da estrutura documental. As permissões variam por pasta e vínculo jurídico.</div>',
        '<div class="compact-list">',
          '<div class="list-row"><div class="list-main"><strong>Cadastro</strong><span>5 arquivos · contrato social, endereço e identificadores</span></div><div class="list-side"><span class="badge green">Permitida</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Contratos</strong><span>7 arquivos · 1 minuta em revisão</span></div><div class="list-side"><span class="badge green">Permitida</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Processos</strong><span>4 arquivos · acesso por equipe do caso</span></div><div class="list-side"><span class="badge blue">Contextual</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Procurações</strong><span>2 arquivos · dados sensíveis</span></div><div class="list-side"><span class="badge purple">Restrita</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>LGPD</strong><span>1 arquivo · erro recuperável de sincronização</span></div><div class="list-side"><span class="badge red">Reprocessar</span></div></div>',
        '</div>',
        traceHtml("Repositório documental local", "Pasta /Pessoas/Atlas-Equipamentos", "5 pastas visíveis", "DOCUMENTOS-VISUALIZAR · parcial")
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge">18 documentos permitidos</span></div><div class="drawer-footer-right"><button class="button" data-action="new-document">Adicionar documento</button><button class="button primary" data-switch-tab="documentos">Abrir módulo</button></div>'
    );
  };

  var openNotifications = function () {
    openDrawer(
      "Notificações",
      "LegalOS · Centro operacional",
      [
        '<div class="compact-list">',
          '<div class="list-row"><div class="list-main"><strong>Conflito potencial aguarda decisão</strong><span>Atlas Equipamentos Ltda. · há 46 minutos</span></div><div class="list-side"><button class="button compact" data-action="check-conflict">Revisar</button></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Sincronização de documento interrompida</strong><span>Arquivo local preservado · há 1 hora</span></div><div class="list-side"><button class="button compact" data-action="retry-sync">Reprocessar</button></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Comentários de Marina recebidos</strong><span>Consultivo CON-0028 · hoje 10:18</span></div><div class="list-side"><button class="button compact" data-switch-tab="comunicacoes">Abrir</button></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Três documentos continuam pendentes</strong><span>Checklist enviado em 16 jun. 2026</span></div><div class="list-side"><button class="button compact" data-action="request-document">Cobrar</button></div></div>',
        '</div>'
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge">4 notificações no contexto</span></div><div class="drawer-footer-right"><button class="button primary" data-close-drawer>Marcar como revisadas</button></div>'
    );
  };

  var openIntegrationStatus = function () {
    openDrawer(
      "Status das integrações",
      "LegalOS · Administração técnica",
      [
        '<div class="compact-list">',
          '<div class="list-row"><div class="list-main"><strong>E-mail demonstrativo</strong><span>Última sincronização: hoje 10:21</span></div><div class="list-side"><span class="badge green">Operacional</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>WhatsApp supervisionado</strong><span>Composer disponível; envio requer aprovação</span></div><div class="list-side"><span class="badge yellow">Pendente</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Documentos externos</strong><span>1 erro recuperável, arquivo local preservado</span></div><div class="list-side"><span class="badge red">Degradada</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Agenda</strong><span>Leitura e criação demonstrativas</span></div><div class="list-side"><span class="badge green">Operacional</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Enriquecimento cadastral</strong><span>Somente dry-run nesta ficha</span></div><div class="list-side"><span class="badge purple">Simulação</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Índice de IA</strong><span>Última indexação em 18 jun. 2026</span></div><div class="list-side"><span class="badge green">Operacional</span></div></div>',
        '</div>',
        traceHtml("Monitor local de integrações", "Ambiente demonstrativo", "7 de 8 operacionais", "ADMIN-INTEGRACOES · leitura")
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge green">Sem perda de dados</span></div><div class="drawer-footer-right"><button class="button" data-action="retry-sync">Reprocessar falha</button><button class="button primary" data-close-drawer>Concluir</button></div>'
    );
  };

  var openAutomationQueue = function () {
    openDrawer(
      "Fila de automações",
      "LegalOS · Automações supervisionadas",
      [
        '<div class="alert blue"><strong>i</strong><div><strong>Execuções não substituem aprovação humana</strong><p>Ações externas e sensíveis permanecem bloqueadas até confirmação.</p></div></div>',
        '<div class="compact-list">',
          '<div class="list-row"><div class="list-main"><strong>Reindexar contexto de Atlas</strong><span>18 fontes permitidas · execução automática interna</span></div><div class="list-side"><span class="badge blue">Em fila</span></div></div>',
          '<div class="list-row"><div class="list-main"><strong>Reprocessar documento LGPD</strong><span>Arquivo local preservado · tentativa 2 de 3</span></div><div class="list-side"><span class="badge yellow">Aguardando</span></div></div>',
        '</div>',
        traceHtml("Orquestrador local", "Atlas Equipamentos Ltda.", "2 itens em fila", "AUTOMACAO-VISUALIZAR · permitida")
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge">2 automações</span></div><div class="drawer-footer-right"><button class="button primary" data-close-drawer>Fechar</button></div>'
    );
  };

  var openUserMenu = function () {
    openDrawer(
      "Perfil e permissões",
      "LegalOS · Sessão demonstrativa",
      [
        '<div class="preview-panel">',
          '<div class="preview-head"><small>Usuária atual</small><h3>Ana Martins Demo</h3><div class="badge-row"><span class="badge blue">Advogada responsável</span><span class="badge green">Sessão ativa</span></div></div>',
          '<div class="preview-body">',
            '<div class="preview-stat"><span>Equipe</span><strong>Empresarial e Contratos</strong></div>',
            '<div class="preview-stat"><span>Pessoas</span><strong>Leitura ampliada e edição</strong></div>',
            '<div class="preview-stat"><span>Conflitos</span><strong>Executar; decisão exige sócio</strong></div>',
            '<div class="preview-stat"><span>Financeiro</span><strong>Sem valores sensíveis</strong></div>',
            '<div class="preview-stat"><span>Exportação</span><strong>Parcial e auditada</strong></div>',
            '<div class="preview-stat"><span>IA contextual</span><strong>Permitida com revisão</strong></div>',
          '</div>',
        '</div>'
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge purple">Ambiente demonstrativo</span></div><div class="drawer-footer-right"><button class="button primary" data-close-drawer>Concluir</button></div>'
    );
  };

  var switchTab = function (name, focus) {
    $$(".tab").forEach(function (tab) {
      tab.classList.toggle("active", tab.getAttribute("data-tab") === name);
    });

    $$(".tab-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.id === "panel-" + name);
    });

    var activeTab = $('.tab[data-tab="' + name + '"]');
    if (activeTab) {
      activeTab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }

    closeDrawer();
    closeMenus();

    if (focus !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  var formatTime = function (seconds) {
    var hours = Math.floor(seconds / 3600);
    var minutes = Math.floor((seconds % 3600) / 60);
    var secs = seconds % 60;
    return [hours, minutes, secs].map(function (value) {
      return String(value).padStart(2, "0");
    }).join(":");
  };

  var updateTimer = function () {
    $("#timerText").textContent = formatTime(timerSeconds);
    var drawerTimer = $("#drawerTimerValue");
    if (drawerTimer) {
      drawerTimer.textContent = formatTime(timerSeconds);
    }
  };

  var startTimer = function () {
    if (timerRunning) {
      return;
    }
    timerRunning = true;
    $("#timerDot").classList.remove("warning");
    $("#topTimer").classList.add("timer-running");
    timerInterval = window.setInterval(function () {
      timerSeconds += 1;
      updateTimer();
    }, 1000);
  };

  var stopTimer = function () {
    timerRunning = false;
    window.clearInterval(timerInterval);
    timerInterval = null;
    $("#timerDot").classList.add("warning");
  };

  var escapeHtml = function (text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  var completeWorkflow = function (key) {
    var configs = {
      edit: {
        title: "Alterações cadastrais registradas",
        message: "A revisão demonstrativa foi salva com motivo, comparação e trilha. Nenhum documento real foi alterado.",
        label: "Dados cadastrais atualizados",
        record: "AUD-PES-2026-0914",
        status: "Aplicado com revisão",
        link: "PES-PJ-00418",
        detail: "Campos cadastrais foram revisados e salvos com motivo informado.",
        module: "Pessoas"
      },
      "new-process": {
        title: "Processo criado em triagem",
        message: "O novo registro foi vinculado à Atlas e permanecerá em triagem até a validação das partes e do conflito.",
        label: "Novo processo criado em triagem",
        record: "DEM-00042",
        status: "Triagem",
        link: "Atlas · parte autora",
        detail: "Processo demonstrativo criado com Atlas como parte e checagem pendente.",
        module: "Processos"
      },
      "new-consult": {
        title: "Atendimento consultivo criado",
        message: "A demanda foi vinculada à pessoa, com responsável e prazo interno preservados.",
        label: "Atendimento consultivo criado",
        record: "CON-0036",
        status: "Triagem",
        link: "PES-PJ-00418",
        detail: "Novo atendimento consultivo demonstrativo vinculado à Atlas.",
        module: "Consultivo"
      },
      "new-task": {
        title: "Tarefa criada",
        message: "A atividade foi adicionada com responsável, prazo, prioridade e vínculo contextual.",
        label: "Tarefa vinculada criada",
        record: "ATV-2026-1048",
        status: "A fazer",
        link: "PES-PJ-00418",
        detail: "Nova tarefa demonstrativa criada na ficha da pessoa jurídica.",
        module: "Atividades"
      },
      "new-appointment": {
        title: "Compromisso criado sem envio externo",
        message: "O horário foi reservado no ambiente demonstrativo. Convites não foram enviados.",
        label: "Compromisso criado",
        record: "AGE-2026-0208",
        status: "Rascunho",
        link: "Atlas · Marina Costa Exemplo",
        detail: "Compromisso demonstrativo criado sem envio de convite externo.",
        module: "Agenda"
      },
      "new-document": {
        title: "Documento registrado",
        message: "Os metadados foram vinculados à pasta selecionada. Nenhum arquivo real foi transmitido.",
        label: "Documento demonstrativo registrado",
        record: "DOC-2026-0831",
        status: "Em validação",
        link: "Pasta Atlas",
        detail: "Novo documento demonstrativo registrado com origem, versão e permissão.",
        module: "Documentos"
      },
      "send-email": {
        title: "Envio demonstrativo registrado",
        message: "O e-mail não foi transmitido externamente. Destinatário, conteúdo, vínculo e aprovação foram registrados.",
        label: "E-mail demonstrativo aprovado",
        record: "COM-EMAIL-00918",
        status: "Simulado",
        link: "Atlas · comunicação externa",
        detail: "Composer de e-mail foi revisado e o envio demonstrativo registrado.",
        module: "Comunicações"
      },
      "request-document": {
        title: "Solicitação registrada",
        message: "O checklist foi vinculado ao cadastro e às pendências. O envio externo foi apenas simulado.",
        label: "Solicitação de documentos criada",
        record: "SOL-DOC-00218",
        status: "Aguardando retorno",
        link: "PES-PJ-00418",
        detail: "Checklist demonstrativo de documentos enviado para aprovação e acompanhamento.",
        module: "Documentos"
      },
      "register-consent": {
        title: "Consentimento registrado",
        message: "Canal, escopo, validade, fonte e responsável foram preservados na trilha LGPD.",
        label: "Consentimento registrado",
        record: "LGPD-CNS-00145",
        status: "Válido",
        link: "Atlas · contato selecionado",
        detail: "Consentimento demonstrativo registrado com escopo e evidência informados.",
        module: "LGPD",
        sensitivity: "Sensível"
      },
      "start-timer": {
        title: "Timer iniciado",
        message: "O contador está visível na topbar e ligado ao contexto selecionado.",
        label: "Timer iniciado",
        record: "TMR-2026-0281",
        status: "Em andamento",
        link: "Consultivo CON-0028",
        detail: "Timer demonstrativo iniciado para atividade vinculada à Atlas.",
        module: "Horas"
      },
      "stop-timer": {
        title: "Lançamento de horas concluído",
        message: "O timer foi encerrado e o lançamento ficou disponível para revisão.",
        label: "Timer encerrado",
        record: "HRS-2026-0714",
        status: "Em revisão",
        link: "Consultivo CON-0028",
        detail: "Lançamento demonstrativo encerrado com " + formatTime(timerSeconds) + ".",
        module: "Horas"
      },
      "manual-time": {
        title: "Horas registradas",
        message: "O lançamento manual foi vinculado à pessoa e enviado para revisão.",
        label: "Horas lançadas manualmente",
        record: "HRS-2026-0715",
        status: "Em revisão",
        link: "Atlas Equipamentos Ltda.",
        detail: "Lançamento manual demonstrativo registrado.",
        module: "Horas"
      },
      "finance-access": {
        title: "Acesso temporário simulado",
        message: "A visualização de valores fictícios foi liberada apenas nesta sessão demonstrativa.",
        label: "Acesso financeiro temporário concedido",
        record: "ACL-FIN-00193",
        status: "Temporário",
        link: "Atlas · Financeiro",
        detail: "Acesso demonstrativo a valores fictícios concedido com justificativa.",
        module: "Financeiro",
        sensitivity: "Sensível"
      }
    };

    var config = configs[key] || {
      title: "Operação registrada",
      message: "A ação demonstrativa foi concluída com vínculo, status e auditoria.",
      label: "Operação contextual concluída",
      record: "REG-DEMO-" + Math.floor(Math.random() * 9000 + 1000),
      status: "Registrada",
      link: "PES-PJ-00418",
      detail: "Operação demonstrativa concluída na ficha da pessoa jurídica.",
      module: "Pessoas"
    };

    if (key === "start-timer") {
      startTimer();
    }

    if (key === "stop-timer") {
      stopTimer();
    }

    if (key === "finance-access") {
      $("#financeLock").classList.add("hidden");
      $("#financeContent").classList.add("visible");
    }

    showWorkflowResult(config.title, config.message, config.label, {
      record: config.record,
      status: config.status,
      link: config.link,
      auditDetail: config.detail,
      module: config.module,
      sensitivity: config.sensitivity || "Operacional"
    });
  };

  var updateContactBatch = function () {
    var checked = $$(".contact-check:checked").length;
    $("#contactSelectedCount").textContent = checked;
    $("#contactBatch").classList.toggle("visible", checked > 0);
  };

  var updateProcessBatch = function () {
    var checked = $$(".process-check:checked").length;
    $("#processSelectedCount").textContent = checked;
    $("#processBatch").classList.toggle("visible", checked > 0);
  };

  var filterContacts = function () {
    var term = $("#contactFilter").value.toLowerCase().trim();
    var visible = 0;
    $$(".contact-row").forEach(function (row) {
      var matches = row.getAttribute("data-search").indexOf(term) !== -1;
      row.style.display = matches ? "" : "none";
      if (matches) {
        visible += 1;
      }
    });
    $("#contactTableWrap").classList.toggle("load-hidden", visible === 0);
    $("#contactEmpty").classList.toggle("visible", visible === 0);
  };

  var filterProcesses = function () {
    var term = $("#processFilter").value.toLowerCase().trim();
    var status = $("#processStatusFilter").value;
    var visible = 0;

    $$(".process-row").forEach(function (row) {
      var matchesText = row.getAttribute("data-search").indexOf(term) !== -1;
      var matchesStatus = !status || row.getAttribute("data-status") === status;
      var matches = matchesText && matchesStatus;
      row.style.display = matches ? "" : "none";
      if (matches) {
        visible += 1;
      }
    });

    $("#processTableWrap").classList.toggle("load-hidden", visible === 0);
    $("#processEmpty").classList.toggle("visible", visible === 0);
  };

  var showSkeleton = function () {
    var skeleton = $("#skeletonOverlay");
    closeDrawer();
    skeleton.classList.add("visible");
    document.body.style.overflow = "hidden";
    window.setTimeout(function () {
      skeleton.classList.remove("visible");
      document.body.style.overflow = "";
    }, 1800);
  };

  var simulateEmptyProcess = function () {
    closeDrawer();
    switchTab("processos");
    $("#processFilter").value = "critério-sem-correspondência-legalos";
    filterProcesses();
  };

  var retrySync = function () {
    openDrawer(
      "Reprocessar sincronização",
      "LegalOS · Documentos · Erro recuperável",
      [
        '<div class="workflow-result">',
          '<div>',
            '<div class="result-symbol">↻</div>',
            '<h3>Reprocessamento concluído</h3>',
            '<p>A sincronização demonstrativa foi restaurada. O arquivo local permaneceu preservado e nenhuma versão foi perdida.</p>',
            '<div class="result-meta">',
              '<div class="trace-item"><span>Log</span><strong>SYNC-DOC-00892</strong></div>',
              '<div class="trace-item"><span>Status</span><strong>Sincronizado</strong></div>',
              '<div class="trace-item"><span>Tentativa</span><strong>2 de 3</strong></div>',
              '<div class="trace-item"><span>Auditoria</span><strong>Registrada</strong></div>',
            '</div>',
          '</div>',
        '</div>'
      ].join(""),
      '<div class="drawer-footer-left"><span class="badge green">Integração restabelecida</span></div><div class="drawer-footer-right"><button class="button primary" data-close-drawer>Concluir</button></div>'
    );

    addAudit("Sincronização documental reprocessada", "Erro recuperável resolvido; arquivo local e versões preservados.", "Documentos", "Operacional");
  };

  var actionHandlers = {
    edit: workflows.edit,
    "new-process": workflows.newProcess,
    "new-consult": workflows.newConsult,
    "new-task": workflows.newTask,
    "new-appointment": workflows.newAppointment,
    "new-document": workflows.newDocument,
    "send-email": workflows.sendEmail,
    "send-whatsapp": openWhatsApp,
    "create-proposal": openProposalWizard,
    "create-contract": openContractWizard,
    "open-folder": openFolder,
    "check-conflict": openConflictCheck,
    "analyze-ai": openAIAnalysis,
    "start-timer": workflows.startTimer,
    "export-dossier": function () {
      $("#exportModal").classList.add("visible");
      document.body.style.overflow = "hidden";
      closeMenus();
    },
    enrich: openEnrichment,
    "request-document": workflows.requestDocument,
    "register-consent": workflows.registerConsent,
    "states-lab": openStatesLab,
    "request-finance-access": openFinanceAccess,
    notifications: openNotifications,
    "integration-status": openIntegrationStatus,
    "automation-queue": openAutomationQueue,
    "user-menu": openUserMenu,
    "manual-time": workflows.manualTime,
    "new-person": function () {
      simpleAction("Nova pessoa", "Cadastre uma pessoa física ou jurídica e execute checagem de duplicidade e conflito antes da conversão.", "new-person", "Criar em validação");
    },
    "new-contact": function () {
      simpleAction("Novo contato", "Inclua uma pessoa física vinculada, defina papel, canais e situação de consentimento.", "new-contact", "Adicionar contato");
    },
    "edit-contact": function () {
      simpleAction("Editar papel do contato", "Altere o papel relacional sem apagar o histórico anterior do vínculo.", "edit-contact", "Registrar alteração");
    },
    "new-link": function () {
      simpleAction("Novo vínculo", "Relacione representante, controlador, coligada, adverso, parceiro, procurador ou contato financeiro.", "new-link", "Criar vínculo");
    },
    "edit-link": function () {
      simpleAction("Editar vínculo", "Atualize tipo, fonte, confiança ou observação mantendo a trilha anterior.", "edit-link", "Salvar vínculo");
    },
    "link-process": function () {
      simpleAction("Vincular processo existente", "Busque um processo demonstrativo, valide a posição de Atlas e confirme a origem do vínculo.", "link-process", "Vincular processo");
    },
    "open-process": function () {
      simpleAction("Prévia do processo", "A ficha profunda do processo seria aberta preservando Atlas como parte vinculada.", "open-process", "Abrir processo");
    },
    "new-deadline": function () {
      simpleAction("Novo prazo processual", "Registre marco, data-base, antecedência e responsável com vínculo ao processo selecionado.", "new-deadline", "Criar prazo");
    },
    "open-consult": function () {
      simpleAction("Atendimento consultivo", "Consulte documentos, tarefas, responsáveis e histórico da demanda selecionada.", "open-consult", "Abrir atendimento");
    },
    "generate-opinion": function () {
      simpleAction("Gerar estrutura de parecer", "Crie um rascunho estruturado com fontes indicadas e revisão humana obrigatória.", "generate-opinion", "Criar rascunho");
    },
    "open-contract": function () {
      simpleAction("Contrato vinculado", "Abra a minuta, versões, aprovações, assinatura e alertas do contrato selecionado.", "open-contract", "Abrir contrato");
    },
    "contract-alert": function () {
      simpleAction("Configurar alerta contratual", "Defina evento, antecedência, responsáveis e canal interno de acompanhamento.", "contract-alert", "Salvar alerta");
    },
    "open-document": function () {
      simpleAction("Prévia de documento", "Visualize metadados, versões, origem, permissão e vínculo antes de abrir o conteúdo.", "open-document", "Abrir visualização");
    },
    "retry-sync": retrySync,
    "open-communication": function () {
      simpleAction("Comunicação vinculada", "Consulte canal, participantes, assunto, vínculo, status e auditoria da comunicação.", "open-communication", "Abrir registro");
    },
    "open-invoice": function () {
      simpleAction("Fatura demonstrativa", "Visualize o vínculo contratual, competência e status sem dados financeiros reais.", "open-invoice", "Abrir fatura");
    },
    "open-expense": function () {
      simpleAction("Reembolso demonstrativo", "Consulte documentos, vínculo e etapa de conferência com valores fictícios.", "open-expense", "Abrir reembolso");
    },
    "open-proposal": function () {
      simpleAction("Proposta comercial", "Consulte escopo, etapa, permissões, conflito e próxima ação da proposta.", "open-proposal", "Abrir proposta");
    },
    "new-power": function () {
      simpleAction("Nova procuração", "Selecione tipo, poderes, escopo, representantes, vigência e fluxo de assinatura.", "new-power", "Criar minuta");
    },
    "duplicate-review": function () {
      simpleAction("Revisar possível duplicidade", "Compare nome, documento, telefone, origem e vínculos antes de manter, arquivar ou mesclar.", "duplicate-review", "Registrar decisão");
    },
    "batch-task": function () {
      simpleAction("Criar tarefa em lote", "A tarefa será vinculada aos itens selecionados, com responsável e auditoria individual.", "batch-task", "Criar tarefas");
    },
    "batch-message": function () {
      simpleAction("Mensagem para contatos selecionados", "Cada destinatário exige canal permitido e revisão antes da simulação de envio.", "batch-message", "Revisar destinatários");
    },
    "batch-export": function () {
      $("#exportModal").classList.add("visible");
      document.body.style.overflow = "hidden";
    },
    "batch-move": function () {
      simpleAction("Mover documentos", "Selecione pasta de destino e confirme permissões para cada arquivo.", "batch-move", "Mover seleção");
    },
    "batch-permission": function () {
      simpleAction("Alterar permissões", "Revise a sensibilidade e os grupos autorizados antes de aplicar a alteração.", "batch-permission", "Aplicar permissões");
    },
    "relationship-view": function () {
      simpleAction("Visualização de relacionamentos", "A alternância preserva filtros e o vínculo atualmente selecionado.", "relationship-view", "Aplicar visualização");
    },
    "export-audit": function () {
      simpleAction("Exportar trilha de auditoria", "Defina período, sensibilidade e finalidade. Eventos restritos dependem de permissão adicional.", "export-audit", "Gerar exportação");
    }
  };

  document.addEventListener("click", function (event) {
    var target = event.target.closest("button, [data-action], [data-switch-tab], [data-state-preview]");
    if (!target) {
      if (!event.target.closest(".top-menu, .new-wrap, .menu-wrap, .global-search")) {
        closeMenus();
      }
      return;
    }

    var tabName = target.getAttribute("data-switch-tab");
    if (tabName) {
      event.preventDefault();
      switchTab(tabName);
      return;
    }

    var tabButton = target.closest("[data-tab]");
    if (tabButton) {
      switchTab(tabButton.getAttribute("data-tab"));
      return;
    }

    var action = target.getAttribute("data-action");
    if (action && actionHandlers[action]) {
      event.preventDefault();
      actionHandlers[action]();
      return;
    }

    var statePreview = target.getAttribute("data-state-preview");
    if (statePreview === "loading") {
      showSkeleton();
      return;
    }

    if (statePreview === "empty") {
      simulateEmptyProcess();
      return;
    }

    if (target.matches("[data-close-drawer]") || target.closest("[data-close-drawer]")) {
      closeDrawer();
      return;
    }

    if (target.id === "newButton") {
      var newMenu = $("#newMenu");
      var willOpen = !newMenu.classList.contains("open");
      closeMenus(newMenu);
      newMenu.classList.toggle("open", willOpen);
      return;
    }

    if (target.id === "moreButton") {
      var moreMenu = $("#moreMenu");
      var open = !moreMenu.classList.contains("open");
      closeMenus(moreMenu);
      moreMenu.classList.toggle("open", open);
      return;
    }

    if (target.id === "waReview") {
      showWhatsAppReview();
      return;
    }

    if (target.id === "waApprove") {
      showWorkflowResult("Mensagem demonstrativa registrada", "Nenhuma mensagem real foi enviada. Destinatário, conteúdo, vínculo e aprovação foram preservados.", "WhatsApp demonstrativo aprovado", {
        record: "COM-WA-00417",
        status: "Simulado",
        link: "PES-PJ-00418",
        auditDetail: "Mensagem de WhatsApp demonstrativa revisada e registrada sem envio externo.",
        module: "Comunicações",
        sensitivity: "Operacional"
      });
      return;
    }

    if (target.hasAttribute("data-proposal-step")) {
      proposalStep(Number(target.getAttribute("data-proposal-step")));
      return;
    }

    if (target.id === "proposalFinish") {
      showWorkflowResult("Proposta criada com bloqueio", "A proposta demonstrativa foi registrada, mas continua impedida de envio até a decisão humana sobre conflito.", "Proposta criada aguardando conflito", {
        record: "PROP-2026-018",
        status: "Bloqueada para envio",
        link: "Atlas · CRM",
        auditDetail: "Proposta demonstrativa criada com bloqueio de envio por checagem potencial.",
        module: "CRM",
        sensitivity: "Sensível"
      });
      return;
    }

    if (target.hasAttribute("data-contract-step")) {
      contractStep(Number(target.getAttribute("data-contract-step")));
      return;
    }

    if (target.id === "contractFinish") {
      showWorkflowResult("Minuta de contrato criada", "A minuta demonstrativa foi gerada a partir da proposta e do modelo selecionados, sem envio ou assinatura.", "Minuta contratual criada", {
        record: "CT-RASC-2026-019",
        status: "Minuta em validação",
        link: "Atlas · PROP-2026-011",
        auditDetail: "Minuta demonstrativa criada a partir de proposta e modelo aprovados para uso.",
        module: "Contratos",
        sensitivity: "Operacional"
      });
      return;
    }

    if (target.id === "runConflictScan") {
      target.disabled = true;
      target.textContent = "Analisando fontes…";
      window.setTimeout(showConflictResults, 720);
      return;
    }

    if (target.hasAttribute("data-conflict-decision")) {
      $$(".decision").forEach(function (button) {
        button.classList.remove("selected");
      });
      target.classList.add("selected");
      var badge = $("#conflictDecisionBadge");
      if (badge) {
        badge.textContent = target.getAttribute("data-conflict-decision");
      }
      return;
    }

    if (target.id === "saveConflictDecision") {
      var selectedDecision = $(".decision.selected");
      var decision = selectedDecision ? selectedDecision.getAttribute("data-conflict-decision") : "Aguardando aprovação";
      var reason = $("#conflictReason") ? $("#conflictReason").value : "";
      showWorkflowResult("Decisão de conflito registrada", "A classificação humana foi registrada com justificativa e escopo. A decisão atual é: " + decision + ".", "Decisão de conflito registrada", {
        record: "CF-2026-0619-04",
        status: decision,
        link: "Atlas + grupo econômico",
        auditDetail: "Decisão humana de conflito: " + decision + ". Justificativa: " + escapeHtml(reason),
        module: "Conflitos",
        sensitivity: "Sensível"
      });
      return;
    }

    if (target.id === "saveAiNote") {
      showWorkflowResult("Nota revisada registrada", "A nota foi atribuída à pessoa responsável, preservando as fontes, a confiança e as lacunas da análise.", "Nota de IA revisada por humana", {
        record: "IA-NOTA-2026-0046",
        status: "Revisada",
        link: "PES-PJ-00418",
        auditDetail: "Nota assistida por IA foi revisada e registrada sob autoria humana.",
        module: "IA contextual",
        sensitivity: "Operacional"
      });
      return;
    }

    if (target.id === "runDryRun") {
      target.disabled = true;
      target.textContent = "Comparando dados…";
      window.setTimeout(showDryRun, 720);
      return;
    }

    if (target.id === "approveDryRun") {
      showWorkflowResult("Atualização enviada para aprovação", "As diferenças selecionadas foram encaminhadas para revisão. Nenhum campo foi aplicado automaticamente.", "Dry-run cadastral enviado para aprovação", {
        record: "ENR-2026-0144",
        status: "Aguardando aprovação",
        link: "PES-PJ-00418",
        auditDetail: "Resultado de enriquecimento demonstrativo revisado e encaminhado sem aplicação automática.",
        module: "Pessoas",
        sensitivity: "Sensível"
      });
      return;
    }

    if (target.hasAttribute("data-complete-workflow")) {
      completeWorkflow(target.getAttribute("data-complete-workflow"));
      return;
    }

    if (target.hasAttribute("data-simulate-state")) {
      var state = target.getAttribute("data-simulate-state");
      if (state === "loading") {
        showSkeleton();
      } else if (state === "empty-process") {
        simulateEmptyProcess();
      } else if (state === "sync-error") {
        closeDrawer();
        switchTab("documentos");
        var syncTab = $('[data-subtab="documents-sync"]');
        if (syncTab) {
          syncTab.click();
        }
      } else if (state === "permission") {
        closeDrawer();
        $("#financeContent").classList.remove("visible");
        $("#financeLock").classList.remove("hidden");
        switchTab("financeiro");
      } else if (state === "finance-visible") {
        $("#financeLock").classList.add("hidden");
        $("#financeContent").classList.add("visible");
        closeDrawer();
        switchTab("financeiro");
      }
      return;
    }

    if (target.hasAttribute("data-clear-filter")) {
      var field = $("#" + target.getAttribute("data-clear-filter"));
      if (field) {
        field.value = "";
        field.dispatchEvent(new Event("input"));
      }
      return;
    }

    if (target.hasAttribute("data-close-modal")) {
      var modal = $("#" + target.getAttribute("data-close-modal"));
      if (modal) {
        modal.classList.remove("visible");
        document.body.style.overflow = "";
      }
      return;
    }

    if (target.id === "confirmExport") {
      generateDossier();
      return;
    }

    if (target.id === "clearProcessFilters") {
      $("#processFilter").value = "";
      $("#processStatusFilter").value = "";
      filterProcesses();
      return;
    }

    if (target.id === "hideFinance") {
      $("#financeContent").classList.remove("visible");
      $("#financeLock").classList.remove("hidden");
      addAudit("Visualização financeira encerrada", "A permissão temporária demonstrativa foi removida.", "Financeiro", "Sensível");
      return;
    }

    var subtab = target.closest("[data-subtab]");
    if (subtab) {
      var group = subtab.getAttribute("data-subtab-group");
      var name = subtab.getAttribute("data-subtab");

      $$('[data-subtab-group="' + group + '"]').forEach(function (button) {
        button.classList.toggle("active", button === subtab);
      });

      $$("[data-subpanel]").forEach(function (panel) {
        if (panel.getAttribute("data-subpanel").indexOf(group + "-") === 0) {
          panel.classList.toggle("active", panel.getAttribute("data-subpanel") === name);
        }
      });
      return;
    }

    var relationshipNode = target.closest("[data-link]");
    if (relationshipNode) {
      updateRelationshipPreview(relationshipNode.getAttribute("data-link"));
      $$(".relationship-node").forEach(function (node) {
        node.classList.toggle("active", node.getAttribute("data-link") === relationshipNode.getAttribute("data-link"));
      });
      return;
    }

    var contactRow = target.closest(".contact-row");
    if (contactRow && !target.closest("button, input")) {
      updateContactPreview(contactRow.getAttribute("data-contact"));
      $$(".contact-row").forEach(function (row) {
        row.classList.toggle("selected", row === contactRow);
      });
      return;
    }

    var processRow = target.closest(".process-row");
    if (processRow && !target.closest("button, input")) {
      updateProcessPreview(processRow.getAttribute("data-process"));
      $$(".process-row").forEach(function (row) {
        row.classList.toggle("selected", row === processRow);
      });
    }
  });

  document.addEventListener("change", function (event) {
    var gate = event.target.getAttribute("data-enable-target");
    if (gate) {
      var button = $("#" + gate);
      if (button) {
        button.disabled = !event.target.checked;
      }
    }

    if (event.target.classList.contains("contact-check")) {
      updateContactBatch();
    }

    if (event.target.classList.contains("process-check")) {
      updateProcessBatch();
    }

    if (event.target.id === "selectAllContacts") {
      $$(".contact-check").forEach(function (checkbox) {
        checkbox.checked = event.target.checked;
      });
      updateContactBatch();
    }

    if (event.target.id === "selectAllProcesses") {
      $$(".process-check").forEach(function (checkbox) {
        checkbox.checked = event.target.checked;
      });
      updateProcessBatch();
    }

    if (event.target.id === "exportConfirm") {
      $("#confirmExport").disabled = !event.target.checked || !$("#exportReason").value.trim();
    }

    if (event.target.id === "processStatusFilter") {
      filterProcesses();
    }

    if (event.target.id === "editStatus") {
      var afterStatus = $("#afterStatus");
      if (afterStatus) {
        afterStatus.textContent = event.target.value;
      }
    }

    if (event.target.matches(".choice-card input")) {
      var parent = event.target.closest(".choice-grid");
      if (parent) {
        $$(".choice-card", parent).forEach(function (card) {
          var input = $("input", card);
          card.classList.toggle("selected", input && input.checked);
        });
      }
    }
  });

  document.addEventListener("input", function (event) {
    if (event.target.id === "contactFilter") {
      filterContacts();
    }

    if (event.target.id === "processFilter") {
      filterProcesses();
    }

    if (event.target.id === "exportReason") {
      $("#confirmExport").disabled = !$("#exportConfirm").checked || !event.target.value.trim();
    }
  });

  var updateRelationshipPreview = function (key) {
    var data = {
      atlas: {
        title: "Atlas Equipamentos Ltda.",
        badges: '<span class="badge blue">Pessoa central</span><span class="badge green">Ativa</span>',
        type: "Registro mestre",
        origin: "Cadastro interno",
        source: "Pessoas · PES-PJ-00418",
        date: "12 fev. 2025",
        owner: "Ana Martins Demo",
        confidence: "100% · dado mestre",
        note: "Pessoa jurídica central desta ficha"
      },
      marina: {
        title: "Marina Costa Exemplo",
        badges: '<span class="badge gold">Representante</span><span class="badge green">Principal</span>',
        type: "Representante e contato principal",
        origin: "Cadastro do cliente",
        source: "Contato CON-PF-0021",
        date: "12 fev. 2025",
        owner: "Ana Martins Demo",
        confidence: "100% · confirmado",
        note: "Diretora administrativa; centraliza aprovações"
      },
      horizonte: {
        title: "Horizonte Energia Renovável Ltda.",
        badges: '<span class="badge yellow">Coligada informada</span><span class="badge">72% confiança</span>',
        type: "Empresa do grupo / coligada",
        origin: "Entrevista cadastral",
        source: "Nota interna + CRM arquivado",
        date: "08 jun. 2026",
        owner: "Ana Martins Demo",
        confidence: "72% · comprovação pendente",
        note: "Vínculo considerado na checagem de conflito"
      },
      adverso: {
        title: "Vértice Componentes Demo",
        badges: '<span class="badge red">Adverso</span><span class="badge blue">Processo</span>',
        type: "Adverso conhecido",
        origin: "Processo vinculado",
        source: "DEM-00031",
        date: "03 mar. 2026",
        owner: "Rafael Nogueira Demo",
        confidence: "100% · vínculo processual",
        note: "Adverso em contencioso de fornecimento"
      },
      parceiro: {
        title: "Nexo Consultoria Exemplo",
        badges: '<span class="badge green">Parceiro</span>',
        type: "Parceiro comercial",
        origin: "Indicação",
        source: "CRM · oportunidade convertida",
        date: "12 fev. 2025",
        owner: "Ana Martins Demo",
        confidence: "93%",
        note: "Origem comercial do relacionamento"
      },
      processo: {
        title: "Processo DEM-00031",
        badges: '<span class="badge blue">Processo</span><span class="badge yellow">Risco médio</span>',
        type: "Processo vinculado",
        origin: "Módulo Processos",
        source: "0000000-00.2026.0.00.0000",
        date: "03 mar. 2026",
        owner: "Ana Martins Demo",
        confidence: "100%",
        note: "Atlas figura como autora"
      },
      contrato: {
        title: "Contrato CT-2025-014",
        badges: '<span class="badge gold">Mensalista</span><span class="badge green">Vigente</span>',
        type: "Contrato de prestação de serviços",
        origin: "Módulo Contratos",
        source: "CT-2025-014 · versão assinada",
        date: "01 mar. 2025",
        owner: "Ana Martins Demo",
        confidence: "100%",
        note: "Contrato principal do relacionamento"
      }
    };

    var item = data[key] || data.atlas;
    $("#relationshipPreview").innerHTML = [
      '<div class="preview-head"><small>Detalhe do vínculo</small><h3>' + item.title + '</h3><div class="badge-row">' + item.badges + '</div></div>',
      '<div class="preview-body">',
        '<div class="preview-stat"><span>Tipo de vínculo</span><strong>' + item.type + '</strong></div>',
        '<div class="preview-stat"><span>Origem</span><strong>' + item.origin + '</strong></div>',
        '<div class="preview-stat"><span>Fonte</span><strong>' + item.source + '</strong></div>',
        '<div class="preview-stat"><span>Data</span><strong>' + item.date + '</strong></div>',
        '<div class="preview-stat"><span>Responsável</span><strong>' + item.owner + '</strong></div>',
        '<div class="preview-stat"><span>Confiança</span><strong>' + item.confidence + '</strong></div>',
        '<div class="preview-stat"><span>Observação</span><strong>' + item.note + '</strong></div>',
        '<div class="preview-actions"><button class="button compact" data-action="edit-link">Editar vínculo</button><button class="button compact" data-action="check-conflict">Checar conflito</button></div>',
      '</div>'
    ].join("");
  };

  var updateContactPreview = function (key) {
    var data = {
      marina: {
        title: "Marina Costa Exemplo",
        role: "Diretora administrativa",
        email: "marina@atlas-demo.test",
        phone: "(11) 90000-0001",
        consent: "Válido · e-mail e WhatsApp operacional",
        last: "19 jun. 2026 · 10:18",
        owner: "Ana Martins Demo"
      },
      rafael: {
        title: "Rafael Nogueira Demo",
        role: "Gerente jurídico",
        email: "rafael@atlas-demo.test",
        phone: "(11) 90000-0002",
        consent: "Válido · e-mail institucional",
        last: "17 jun. 2026",
        owner: "Ana Martins Demo"
      },
      luciana: {
        title: "Luciana Ferraz Exemplo",
        role: "Contato financeiro",
        email: "financeiro@atlas-demo.test",
        phone: "(11) 90000-0003",
        consent: "Restrito a faturamento e reembolso",
        last: "11 jun. 2026",
        owner: "Equipe financeira"
      },
      eduardo: {
        title: "Eduardo Lima Demonstrativo",
        role: "Diretor técnico",
        email: "tecnico@atlas-demo.test",
        phone: "(11) 90000-0004",
        consent: "Pendente",
        last: "28 mai. 2026",
        owner: "Rafael Nogueira Demo"
      }
    };

    var item = data[key] || data.marina;
    $("#contactPreview").innerHTML = [
      '<div class="preview-head"><small>Contato selecionado</small><h3>' + item.title + '</h3><div class="badge-row"><span class="badge gold">' + item.role + '</span></div></div>',
      '<div class="preview-body">',
        '<div class="preview-stat"><span>Papel</span><strong>' + item.role + '</strong></div>',
        '<div class="preview-stat"><span>E-mail</span><strong>' + item.email + '</strong></div>',
        '<div class="preview-stat"><span>Telefone</span><strong>' + item.phone + '</strong></div>',
        '<div class="preview-stat"><span>Consentimento</span><strong>' + item.consent + '</strong></div>',
        '<div class="preview-stat"><span>Último contato</span><strong>' + item.last + '</strong></div>',
        '<div class="preview-stat"><span>Responsável</span><strong>' + item.owner + '</strong></div>',
        '<div class="preview-actions"><button class="button compact" data-action="edit-contact">Editar papel</button><button class="button compact" data-action="register-consent">Consentimento</button><button class="button compact" data-action="send-whatsapp">Mensagem</button><button class="button compact" data-action="new-task">Nova tarefa</button></div>',
      '</div>'
    ].join("");
  };

  var updateProcessPreview = function (key) {
    var data = {
      p1: {
        title: "DEM-00031 · Fornecimento técnico",
        cnj: "0000000-00.2026.0.00.0000",
        position: "Autora",
        adverse: "Vértice Componentes Demo",
        phase: "Conhecimento",
        deadline: "25 jun. 2026 · 18:00",
        risk: "Médio",
        owner: "Ana Martins Demo"
      },
      p2: {
        title: "DEM-00018 · Cobrança empresarial",
        cnj: "0000001-00.2025.0.00.0000",
        position: "Ré",
        adverse: "Horizonte Comércio Demo",
        phase: "Cumprimento",
        deadline: "04 jul. 2026",
        risk: "Alto",
        owner: "Rafael Nogueira Demo"
      },
      p3: {
        title: "DEM-00009 · Responsabilidade contratual",
        cnj: "0000002-00.2024.0.00.0000",
        position: "Terceira interessada",
        adverse: "Complexo Industrial Exemplo",
        phase: "Suspenso",
        deadline: "Sem prazo",
        risk: "Baixo",
        owner: "Ana Martins Demo"
      }
    };

    var item = data[key] || data.p1;
    $("#processPreview").innerHTML = [
      '<div class="preview-head"><small>Processo selecionado</small><h3>' + item.title + '</h3><div class="badge-row"><span class="badge blue">Atlas · ' + item.position + '</span><span class="badge yellow">Risco ' + item.risk.toLowerCase() + '</span></div></div>',
      '<div class="preview-body">',
        '<div class="preview-stat"><span>CNJ fictício</span><strong>' + item.cnj + '</strong></div>',
        '<div class="preview-stat"><span>Adverso</span><strong>' + item.adverse + '</strong></div>',
        '<div class="preview-stat"><span>Fase</span><strong>' + item.phase + '</strong></div>',
        '<div class="preview-stat"><span>Próximo prazo</span><strong>' + item.deadline + '</strong></div>',
        '<div class="preview-stat"><span>Responsável</span><strong>' + item.owner + '</strong></div>',
        '<div class="preview-stat"><span>Fonte do vínculo</span><strong>Processos · vínculo confirmado</strong></div>',
        '<div class="preview-actions"><button class="button compact" data-action="open-process">Abrir processo</button><button class="button compact" data-action="new-deadline">Novo prazo</button><button class="button compact" data-action="new-task">Nova tarefa</button><button class="button compact" data-action="start-timer">Iniciar timer</button></div>',
      '</div>'
    ].join("");
  };

  var generateDossier = function () {
    var scopes = $$(".dossier-scope:checked").map(function (checkbox) {
      return checkbox.value;
    });

    var purpose = $("#exportPurpose").value;
    var reason = $("#exportReason").value.trim();
    var format = $("#exportFormat").value;
    var record = "EXP-PES-" + Date.now().toString().slice(-8);

    var content = [
      "LEGALOS · DOSSIÊ DEMONSTRATIVO",
      "Pessoa: Atlas Equipamentos Ltda.",
      "CNPJ demonstrativo: 00.000.000/0001-00",
      "Registro mestre: PES-PJ-00418",
      "Finalidade: " + purpose,
      "Justificativa: " + reason,
      "Formato solicitado: " + format,
      "Escopo: " + scopes.join(", "),
      "Dados financeiros: excluídos",
      "Ambiente: demonstrativo; nenhum dado real",
      "Registro de auditoria: " + record,
      "",
      "Resumo:",
      "Cliente PJ mensalista, ativo, sediado em São Paulo/SP, com três processos ativos, quatro demandas consultivas, dois contratos vigentes e checagem de conflito potencial aguardando decisão humana.",
      "",
      "Este arquivo foi gerado integralmente no navegador, sem backend ou transmissão externa."
    ].join("\n");

    var blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);

    $("#exportModalBody").innerHTML = [
      '<div class="workflow-result" style="min-height:360px">',
        '<div>',
          '<div class="result-symbol">✓</div>',
          '<h3>Dossiê demonstrativo gerado</h3>',
          '<p>O pacote contém apenas o escopo autorizado nesta simulação. Valores financeiros e notas restritas foram excluídos.</p>',
          '<div class="result-meta">',
            '<div class="trace-item"><span>Registro</span><strong>' + record + '</strong></div>',
            '<div class="trace-item"><span>Escopo</span><strong>' + scopes.length + ' seções</strong></div>',
            '<div class="trace-item"><span>Formato</span><strong>Texto local demonstrativo</strong></div>',
            '<div class="trace-item"><span>Auditoria</span><strong>Registrada</strong></div>',
          '</div>',
          '<a class="button primary" style="margin-top:15px" href="' + url + '" download="LegalOS_Dossie_Atlas_Demonstrativo.txt">Baixar pacote demonstrativo</a>',
        '</div>',
      '</div>'
    ].join("");

    $("#exportModalFooter").innerHTML = '<button class="button primary" data-close-modal="exportModal">Concluir</button>';

    addAudit("Dossiê demonstrativo exportado", "Escopo: " + scopes.join(", ") + ". Valores financeiros excluídos. Finalidade: " + purpose + ".", "Pessoas", "Sensível");
    addTimelineEvent("Dossiê demonstrativo gerado", scopes.length + " seções autorizadas, sem valores financeiros.", "Fonte: ficha PES-PJ-00418 · registro " + record);
  };

  $("#drawerClose").addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);

  $("#mobileMenu").addEventListener("click", function () {
    $("#sidebar").classList.add("open");
    $("#sidebarBackdrop").classList.add("visible");
  });

  $("#sidebarBackdrop").addEventListener("click", function () {
    $("#sidebar").classList.remove("open");
    $("#sidebarBackdrop").classList.remove("visible");
  });

  $("#globalSearch").addEventListener("focus", function () {
    closeMenus($("#searchResults"));
    $("#searchResults").classList.add("open");
  });

  $("#globalSearch").addEventListener("input", function () {
    var term = this.value.toLowerCase().trim();
    $("#searchResults").classList.add("open");
    $$(".search-result", $("#searchResults")).forEach(function (result) {
      result.style.display = !term || result.textContent.toLowerCase().indexOf(term) !== -1 ? "flex" : "none";
    });
  });

  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      $("#globalSearch").focus();
      $("#searchResults").classList.add("open");
    }

    if (event.key === "Escape") {
      closeDrawer();
      closeMenus();
      $$(".modal-wrap.visible").forEach(function (modal) {
        modal.classList.remove("visible");
      });
      document.body.style.overflow = "";
      $("#sidebar").classList.remove("open");
      $("#sidebarBackdrop").classList.remove("visible");
    }
  });

  $$(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      switchTab(tab.getAttribute("data-tab"), false);
    });
  });

  updateTimer();
})();
</script> </body> </html>
