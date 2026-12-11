'use strict';
/* App shell, router, preferences, activity timer and boot. */
const NAV = [
  ['dashboard', 'Home', 'home'], ['learn', 'Learn', 'book'], ['labs', 'Labs', 'flask'], ['discover', 'Discover', 'compass'], ['theorems', 'Theorems', 'thm'], ['practice', 'Practice', 'pencil'], ['exams', 'Tests', 'clock'],
  ['|', 'Tools'], ['tutor', 'AI tutor', 'chat'], ['revise', 'Revise', 'layers'], ['glossary', 'Glossary', 'book'], ['search', 'Search', 'search'], ['notes', 'Notes', 'note'], ['draw', 'Diagrams', 'compass'], ['analytics', 'Analytics', 'chart'], ['data', 'Save and export', 'grid'], ['preferences', 'Preferences', 'more']
];
const GROUP = { dashboard: 'dashboard', learn: 'learn', exercises: 'learn', labs: 'labs', lab: 'labs', discover: 'discover', theorems: 'theorems', thm: 'theorems', proofs: 'theorems', map: 'theorems', practice: 'practice', guided: 'practice', challenge: 'practice', mistakes: 'practice', exams: 'exams', exam: 'exams' };
const TABS = [['dashboard', 'Home', 'home'], ['learn', 'Learn', 'book'], ['labs', 'Labs', 'flask'], ['practice', 'Practice', 'pencil'], ['more', 'More', 'more']];
const TABGROUP = { dashboard: 'dashboard', learn: 'learn', exercises: 'learn', labs: 'labs', lab: 'labs', discover: 'labs', practice: 'practice', guided: 'practice', challenge: 'practice', mistakes: 'practice', exams: 'practice', exam: 'practice' };
function applyPrefs() {
  const r = document.documentElement, t = St.s.theme; if (t === 'light' || t === 'dark') r.setAttribute('data-theme', t); else r.removeAttribute('data-theme');
  r.style.setProperty('--fsr', String(clamp((St.s.fs || 100) / 100, .85, 1.45)));
}
function isDark() { const t = St.s.theme; return t === 'dark' || (t !== 'light' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); }
let sideEl, barEl, mainEl;
function buildShell() {
  const app = document.getElementById('app'); clear(app);
  sideEl = h('nav', { class: 'side', 'aria-label': 'Main' }, h('div', { class: 'brand' }, h('span', { style: { display: 'inline-flex' }, html: '<svg width="30" height="30" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" rx="56" fill="#0d1b3a"/><polygon points="48,184 72,56 208,40 216,192" fill="none" stroke="#e7edfb" stroke-width="9" stroke-linejoin="round"/><polygon points="60,120 140,48 212,116 132,188" fill="#7ba4ff" fill-opacity=".38" stroke="#7ba4ff" stroke-width="7" stroke-linejoin="round"/><g fill="#e7edfb"><circle cx="48" cy="184" r="10"/><circle cx="72" cy="56" r="10"/><circle cx="208" cy="40" r="10"/><circle cx="216" cy="192" r="10"/></g><g fill="#7ba4ff" stroke="#0d1b3a" stroke-width="4"><circle cx="60" cy="120" r="9"/><circle cx="140" cy="48" r="9"/><circle cx="212" cy="116" r="9"/><circle cx="132" cy="188" r="9"/></g></svg>' }), 'Quadrilaterals'),
    NAV.map(n => n[0] === '|' ? h('div', { class: 'navsep' }, n[1]) : h('button', { class: 'nav', 'data-r': n[0], onclick: () => R.go(n[0]) }, icon(n[2]), n[1])));
  barEl = h('nav', { class: 'bar', 'aria-label': 'Main' }, TABS.map(([r, l, ic]) => h('button', { 'data-t': r, onclick: () => R.go(r), 'aria-label': l }, icon(ic), l)));
  const themeBtn = h('button', { class: 'btn sm ghost', 'aria-label': 'Toggle light and dark theme', onclick: () => { St.s.theme = isDark() ? 'light' : 'dark'; St.touch(); applyPrefs(); themeBtn.replaceChildren(icon(isDark() ? 'sun' : 'moon')); } }, icon(isDark() ? 'sun' : 'moon')); themeBtn.firstChild.style.width = '18px'; themeBtn.firstChild.style.height = '18px';
  const sBtn = h('button', { class: 'btn sm ghost', 'aria-label': 'Search', onclick: () => R.go('search') }, icon('search')); sBtn.firstChild.style.width = '18px'; sBtn.firstChild.style.height = '18px';
  const top = h('div', { class: 'top noprint' }, h('div', { class: 'small faint' }, 'Ganita Manjari · Part II · Chapter 12'), h('div', { class: 'row', style: { gap: '.2rem' } }, sBtn, themeBtn));
  mainEl = h('main', { class: 'main', id: 'main', tabindex: '-1' }); R.mount = mainEl;
  app.append(sideEl, h('div', null, h('div', { class: 'main', style: { paddingBottom: 0, paddingTop: '.6rem' } }, top), mainEl), barEl);
  app.firstChild.nextSibling.style.minWidth = 0;
  app.className = 'app';
}
function markNav(name) {
  const g = GROUP[name] || name, tg = TABGROUP[name] || 'more';
  sideEl.querySelectorAll('.nav').forEach(b => b.classList.toggle('on', b.dataset.r === g));
  barEl.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.t === tg));
}
R.render = function () {
  const { name, arg } = R.parse(); if (!mainEl) return;
  if (R.view && R.view._cleanup) { try { R.view._cleanup(); } catch (e) { } }
  document.body.style.overflow = '';
  const fn = R.routes[name]; let node;
  try { node = fn ? fn(arg) : empty('There is no page called “' + name + '”.', h('button', { class: 'btn', onclick: () => R.go('dashboard') }, 'Go home')); }
  catch (e) { console.error(e); node = h('div', { class: 'card' }, h('h3', null, 'Something went wrong on this page'), P('Your progress is safe. Go back and try again.', 'muted'), h('button', { class: 'btn', onclick: () => R.go('dashboard') }, 'Go home')); }
  clear(mainEl); mainEl.append(node); R.view = node; window.scrollTo(0, 0); markNav(name);
  document.title = 'Quadrilaterals Lab';
};
/* time on task: counts only while the page is visible and the person has done something in the last minute */
let lastAct = Date.now(), tickAcc = 0;
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));
setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - lastAct < 60000 && St.s) { tickAcc += 5; if (tickAcc >= 15) { L.addTime(tickAcc); tickAcc = 0; } } }, 5000);
addEventListener('keydown', e => { if (e.key === 'Escape') { const f = document.querySelector('.board.fs .fsx'); if (f) f.click(); } });
addEventListener('hashchange', () => R.render());
addEventListener('pagehide', () => { try { St.mirror(); St.flush(); } catch (e) { } });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && St.s) { try { St.flush(); } catch (e) { } } });
(async function boot() {
  St.s = St.def(); applyPrefs(); buildShell(); R.render();
  try { await St.init(); } catch (e) { console.error(e); }
  applyPrefs(); buildShell(); R.render();
})();
