'use strict';
/* Core helpers: DOM builders, inline text format, store (cloud + local), router base, small utilities. */
const SVGNS = 'http://www.w3.org/2000/svg';
function add(el, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k == null || k === false || k === true) continue;
    el.append(k.nodeType ? k : document.createTextNode(String(k)));
  }
  return el;
}
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) for (const k in props) {
    const v = props[k];
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'value' || k === 'checked') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  add(el, kids);
  if (props && props.value != null && tag === 'select') el.value = props.value;
  return el;
}
function s(tag, attrs, ...kids) {
  const el = document.createElementNS(SVGNS, tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'text') el.textContent = v;
    else el.setAttribute(k, v);
  }
  add(el, kids);
  return el;
}
function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }
function esc(t) { return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function pushText(out, seg) {
  const parts = seg.split('\n');
  parts.forEach((p, i) => { if (i) out.push(document.createElement('br')); if (p) out.push(p); });
}
/* inline format: **bold**, *italic*, `math`, [[route|label]] */
function tx(str) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\[\[[^\]|]+\|[^\]]+\]\]|\*[^*\n]+\*)/g;
  str = String(str == null ? '' : str);
  let last = 0, m;
  while ((m = re.exec(str))) {
    if (m.index > last) pushText(out, str.slice(last, m.index));
    const t = m[0];
    if (t.startsWith('**')) out.push(h('b', null, t.slice(2, -2)));
    else if (t[0] === '`') out.push(h('span', { class: 'm' }, t.slice(1, -1)));
    else if (t.startsWith('[[')) { const [r, l] = t.slice(2, -2).split('|'); out.push(h('button', { class: 'link', onclick: () => R.go(r) }, l)); }
    else out.push(h('em', null, t.slice(1, -1)));
    last = m.index + t.length;
  }
  if (last < str.length) pushText(out, str.slice(last));
  return out;
}
function P(str, cls) { return h('p', { class: cls }, tx(str)); }
function frac(n, d) { return h('span', { class: 'frac' }, h('span', null, n), h('span', null, d)); }

/* ---------- icons ---------- */
const ICONS = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10', book: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13',
  flask: 'M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3', compass: 'M12 3a9 9 0 100 18 9 9 0 000-18zM15.5 8.5l-2 5-5 2 2-5z',
  thm: 'M12 4L3 20h18zM8 15h8', pencil: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  trophy: 'M7 4h10v5a5 5 0 01-10 0zM7 6H4a3 3 0 003 4M17 6h3a3 3 0 01-3 4M12 14v4M8 21h8', clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  chat: 'M4 5h16v11H9l-5 4z', layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  chart: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8', more: 'M5 12h.01M12 12h.01M19 12h.01',
  moon: 'M20 14A8 8 0 1110 4a7 7 0 0010 10z', sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5', bookmark: 'M6 3h12v18l-6-4-6 4z', check: 'M5 12l5 5 9-10',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14', note: 'M5 3h10l4 4v14H5zM9 11h6M9 15h6'
};
function icon(name, sw) {
  return s('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': sw || 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, s('path', { d: ICONS[name] || '' }));
}

/* ---------- small utilities ---------- */
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const sum = a => a.reduce((x, y) => x + y, 0);
function fmt(n, d = 1) { if (!isFinite(n)) return '–'; const v = Math.abs(n) < 5e-10 ? 0 : n; return v.toFixed(d).replace(/\.0+$/, d ? '' : '').replace(/(\.\d*?)0+$/, '$1'); }
function fmtFixed(n, d = 1) { return isFinite(n) ? (Math.abs(n) < 5e-10 ? 0 : n).toFixed(d) : '–'; }
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
function dayKey(ts) { const d = new Date(ts == null ? Date.now() : ts); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function hashStr(str) { let x = 2166136261; for (let i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; }
function rng(seed) { let a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(arr, rand) { const a = arr.slice(); const r = rand || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const pick = (arr, r) => arr[Math.floor((r || Math.random)() * arr.length)];
function withTimeout(p, ms) { return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]); }
function dur(sec) { sec = Math.round(sec); if (sec < 60) return sec + 's'; const m = Math.floor(sec / 60); if (m < 60) return m + ' min'; return Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; }
function clock(sec) { sec = Math.max(0, Math.round(sec)); return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }

/* ---------- toast / modal ---------- */
function toast(msg, ms) {
  const t = h('div', { class: 'toast', role: 'status' }, msg);
  document.body.append(t); setTimeout(() => t.remove(), ms || 2400);
}
function modal(node, opts) {
  const ov = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true' }, h('div', { class: 'dlg' }, node));
  const close = () => { ov.remove(); opts && opts.onClose && opts.onClose(); };
  ov.addEventListener('pointerdown', e => { if (e.target === ov && !(opts && opts.sticky)) close(); });
  document.body.append(ov);
  return { close, el: ov };
}
function ask(title, body, okLabel, cancelLabel) {
  return new Promise(res => {
    let m;
    const done = v => { m.close(); res(v); };
    m = modal(h('div', { class: 'stack' }, h('h3', { style: { margin: 0 } }, title), P(body, 'muted'),
      h('div', { class: 'row', style: { justifyContent: 'flex-end' } },
        h('button', { class: 'btn', onclick: () => done(false) }, cancelLabel || 'Cancel'),
        h('button', { class: 'btn primary', onclick: () => done(true) }, okLabel || 'OK'))), { sticky: true });
  });
}
async function cap(name) { try { if (window.claude && window.claude.use) return await window.claude.use(name); } catch (e) { } return null; }
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast('Copied'); return true; } catch (e) { }
  const ta = h('textarea', { readonly: true, style: { minHeight: '180px' } }); ta.value = text;
  const m = modal(h('div', { class: 'stack' }, P('Copying was blocked here. Select the text below and copy it.', 'muted'), ta,
    h('button', { class: 'btn', onclick: () => m.close() }, 'Close')));
  ta.focus(); ta.select(); return false;
}
async function saveFile(filename, data) {
  const dl = await cap('downloads');
  if (!dl) { copyText(typeof data === 'string' ? data : ''); return false; }
  try { await dl.save({ filename, data }); toast('Saved ' + filename); return true; }
  catch (e) { if (e && e.code !== 'declined') toast('Could not save the file (' + (e.code || 'error') + ')'); return false; }
}

/* ---------- store: one state object, saved to a private per-viewer doc and mirrored in localStorage ---------- */
const St = {
  KEY: 'quad-lab-v1', s: null, doc: null, timer: null, writing: false, dirty: false, listeners: [],
  status: { mode: 'memory', text: 'Not saved yet. Your progress will be kept for this visit only.' },
  def() {
    return {
      v: 1, updatedAt: 0, name: 'Sanskar', theme: 'auto', fs: 100,
      prog: {}, bm: { t: {}, q: {}, n: {} }, notes: {}, att: [], exams: [], mistakes: {}, fc: {}, daily: {},
      disc: {}, labs: {}, chat: [], proof: {}, guided: { lvl: 3, hist: [] }, time: {}, revs: {}, streak: { last: '', n: 0 }, dc: {}, ch: {}, seen: {}
    };
  },
  async init() {
    let local = null;
    try { const raw = localStorage.getItem(this.KEY); if (raw) local = JSON.parse(raw); } catch (e) { }
    this.s = Object.assign(this.def(), local || {});
    if (local) this.status = { mode: 'local', text: 'Saved in this browser.' };
    try {
      const user = await cap('user'); const db = await cap('db');
      const id = user && await user.id();
      if (db && id) {
        this.doc = db.doc('data/users/' + id + '/state');
        const snap = await withTimeout(this.doc.get(), 7000);
        let remote = null;
        if (snap.exists) { const d = snap.data(); if (d && d.json) remote = JSON.parse(d.json); }
        if (remote && (remote.updatedAt || 0) > (this.s.updatedAt || 0)) {
          this.s = Object.assign(this.def(), remote); this.mirror();
        } else if (this.s.updatedAt > 0 && (!remote || this.s.updatedAt > (remote.updatedAt || 0))) { this.dirty = true; this.schedule(300); }
        this.status = { mode: 'cloud', text: 'Saved to your Claude account (private to you) and mirrored in this browser.' };
      } else if (local) this.status.text = 'Saved in this browser only. Sign in to Claude to also keep a private copy in your account.';
    } catch (e) {
      this.status = { mode: local ? 'local' : 'memory', text: 'Could not reach your account store, so progress is kept in this browser.' };
    }
  },
  mirror() { try { localStorage.setItem(this.KEY, JSON.stringify(this.s)); } catch (e) { } },
  trim() {
    const s = this.s; if (s.att.length > 900) s.att = s.att.slice(-900);
    if (s.exams.length > 40) s.exams = s.exams.slice(-40);
    if (s.chat.length > 30) s.chat = s.chat.slice(-30);
    if (s.guided.hist.length > 60) s.guided.hist = s.guided.hist.slice(-60);
    const keys = Object.keys(s.daily).sort(); while (keys.length > 120) delete s.daily[keys.shift()];
  },
  touch() { this.s.updatedAt = Date.now(); this.dirty = true; this.trim(); this.mirror(); this.schedule(1500); this.listeners.forEach(f => f()); },
  schedule(ms) { clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), ms); },
  async flush() {
    if (!this.doc || !this.dirty || this.writing) return;
    this.writing = true; this.dirty = false;
    try {
      let js = JSON.stringify(this.s);
      if (js.length > 235000) { this.s.att = this.s.att.slice(-300); this.s.exams = this.s.exams.slice(-12); this.s.chat = this.s.chat.slice(-8); js = JSON.stringify(this.s); }
      await this.doc.set({ json: js });
      this.status = { mode: 'cloud', text: 'Saved to your Claude account (private to you) and mirrored in this browser.' };
    } catch (e) {
      this.dirty = true; this.status = { mode: 'local', text: 'Could not write to your account right now. Progress is saved in this browser.' };
    }
    this.writing = false;
    if (this.dirty) this.schedule(5000);
  },
  exportJSON() { return JSON.stringify(this.s, null, 1); },
  importJSON(txt) {
    const o = JSON.parse(txt);
    if (!o || typeof o !== 'object' || !o.prog || !o.att) throw new Error('This file is not a Quadrilaterals Lab backup.');
    this.s = Object.assign(this.def(), o); this.touch();
  },
  reset() { this.s = this.def(); this.touch(); }
};

/* ---------- router base (views are registered in R.routes by the view files) ---------- */
const R = {
  routes: {}, view: null, mount: null,
  go(r) { if (location.hash === '#' + r) R.render(); else location.hash = r; },
  parse() { const raw = (location.hash || '').replace(/^#/, '') || 'dashboard'; const i = raw.indexOf('-'); return { raw, name: i < 0 ? raw : raw.slice(0, i), arg: i < 0 ? '' : raw.slice(i + 1) }; }
};
