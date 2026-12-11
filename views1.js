'use strict';
/* Shared view helpers, block renderer, dashboard, lessons. */
function pageHead(eyebrow, title, sub, right) {
  return h('div', { class: 'ph' }, h('div', { class: 'grow' }, eyebrow ? h('div', { class: 'eyebrow' }, eyebrow) : null, h('h1', { style: { margin: 0 } }, title), sub ? P(sub, 'muted') : null), right || null);
}
function bmBtn(kind, id, label) {
  const b = h('button', { class: 'btn sm' + (L.isBm(kind, id) ? ' on' : ''), 'aria-pressed': L.isBm(kind, id) ? 'true' : 'false', onclick: () => { const on = L.bookmark(kind, id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); toast(on ? 'Bookmarked' : 'Bookmark removed'); } }, icon('bookmark'), label || 'Bookmark');
  b.firstChild.style.width = '15px'; b.firstChild.style.height = '15px'; return b;
}
function tabsEl(labels, cur, onSel) {
  const t = h('div', { class: 'tabs', role: 'tablist' });
  labels.forEach((l, i) => t.append(h('button', { role: 'tab', class: i === cur ? 'on' : '', 'aria-selected': i === cur ? 'true' : 'false', onclick: () => onSel(i) }, l)));
  return t;
}
function figNode(spec) { if (typeof spec === 'function') spec = spec(); return spec && spec.nodeType ? spec : Dg(spec); }
function bar(p, label) { return h('div', { class: 'bar-track', role: 'progressbar', 'aria-valuenow': Math.round(p), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': label || 'progress' }, h('div', { class: 'bar-fill', style: { width: clamp(p, 0, 100) + '%' } })); }
function empty(text, btn) { return h('div', { class: 'card flat', style: { textAlign: 'center', color: 'var(--ink2)' } }, P(text), btn || null); }
function tableEl(head, rows) { return h('div', { class: 'scroll-x' }, h('table', { class: 't' }, h('thead', null, h('tr', null, head.map(x => h('th', null, x)))), h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', null, tx(c)))))))); }

/* ---------- block renderer ---------- */
function renderBlocks(blocks, ctx) {
  ctx = ctx || {}; const root = h('div');
  for (const b of blocks || []) {
    const k = b[0];
    if (k === 'p') root.append(P(b[1]));
    else if (k === 'h') root.append(h('h3', null, tx(b[1])));
    else if (k === 'def') root.append(h('div', { class: 'box def' }, h('div', { class: 'bh' }, b[1]), P(b[2], 'st')));
    else if (k === 'thm') root.append(h('div', { class: 'box thm' }, h('div', { class: 'bh' }, b[1]), P(b[2], 'st')));
    else if (k === 'obs') root.append(h('div', { class: 'box obs' }, h('div', { class: 'bh' }, 'Observe'), P(b[1])));
    else if (k === 'mis') root.append(h('div', { class: 'box mis' }, h('div', { class: 'bh' }, 'Common mistake'), P(b[1])));
    else if (k === 'why') root.append(h('div', { class: 'box why' }, h('div', { class: 'bh' }, 'Why this works'), P(b[1])));
    else if (k === 'ex') root.append(h('div', { class: 'box ex' }, h('div', { class: 'bh' }, b[1]), P(b[2])));
    else if (k === 'fig') root.append(figNode(b[1]));
    else if (k === 'figs') root.append(h('div', { class: 'figs' }, b[1].map(figNode)));
    else if (k === 'list') root.append(h('ul', { style: { margin: '.4rem 0', paddingLeft: '1.2rem' } }, b[1].map(x => h('li', null, tx(x)))));
    else if (k === 'table') root.append(tableEl(b[1], b[2]));
    else if (k === 'ref') root.append(h('div', null, h('button', { class: 'btn sm', onclick: () => R.go(b[1]) }, b[2] || 'Open')));
    else if (k === 'think') {
      const ans = h('div', { class: 'fb info', style: { display: 'none' } }, tx(b[2]));
      const btn = h('button', { class: 'btn sm', onclick: () => { ans.style.display = ans.style.display === 'none' ? 'block' : 'none'; btn.textContent = ans.style.display === 'none' ? 'Show an answer' : 'Hide answer'; } }, 'Show an answer');
      root.append(h('div', { class: 'box why' }, h('div', { class: 'bh' }, 'Pause and think'), P(b[1]), btn, ans));
    }
    else if (k === 'lab') {
      const holder = h('div', { class: 'box' }), id = b[1];
      const open = () => { clear(holder); holder.className = ''; holder.append(labView(id, { embed: true })); };
      holder.append(h('div', { class: 'bh' }, 'Interactive lab'), P(b[2] || LABS[id].blurb), h('button', { class: 'btn primary sm', onclick: open }, 'Open ' + LABS[id].name + ' here'));
      root.append(holder);
    }
    else if (k === 'check') root.append(knowledgeCheck(b, ctx));
  }
  return root;
}
function knowledgeCheck([, id, q, opts, ans, expl], ctx) {
  const rec = ctx.unit && St.s.prog[ctx.unit] && St.s.prog[ctx.unit].checks && St.s.prog[ctx.unit].checks[id];
  const box = h('div', { class: 'box' }, h('div', { class: 'bh' }, 'Check your understanding'), P(q)); const fb = h('div'); let done = false;
  const btns = opts.map((o, i) => h('button', { class: 'opt', onclick: () => pick(i) }, h('span', { class: 'k' }, 'ABCD'[i]), h('span', null, tx(o))));
  function pick(i, silent) {
    if (done) return; done = true; const ok = i === ans;
    btns.forEach((b, j) => { b.disabled = true; if (j === ans) b.classList.add('good'); else if (j === i) b.classList.add('badc'); });
    clear(fb); fb.append(h('div', { class: 'fb ' + (ok ? 'ok' : 'bad') }, h('b', null, ok ? 'Correct. ' : 'Not quite. '), h('span', { class: 'body' }, tx(expl))));
    if (!silent && ctx.unit) { const p = St.s.prog[ctx.unit] = St.s.prog[ctx.unit] || { checks: {} }; p.checks = p.checks || {}; p.checks[id] = { sel: i, ok: ok ? 1 : 0, ts: Date.now() }; L.bump(); St.touch(); }
  }
  btns.forEach(b => box.append(b)); box.append(fb); if (rec) pick(rec.sel, true);
  return box;
}

/* ---------- dashboard ---------- */
function kpi(n, l, sub) { return h('div', { class: 'card tight kpi' }, h('div', { class: 'n' }, n), h('div', { class: 'l' }, l), sub ? h('div', { class: 'tiny faint' }, sub) : null); }
function overallAcc() { const a = St.s.att.filter(x => x.mode !== 'discover'); return a.length ? sum(a.map(x => x.sc)) / a.length : null; }
function timeOf(k) { return St.s.time[k] || 0; }
R.routes.dashboard = function () {
  const s = St.s, att = s.att.length, done = L.unitsDone(), st = L.stats(), acc = overallAcc(), tot = sum(Object.values(s.time));
  const hour = new Date().getHours(), greet = hour < 5 ? 'Hello' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const wrap = h('div', { class: 'stack' });
  wrap.append(pageHead(new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }), greet + ', ' + (s.name || 'there'), 'Ganita Manjari Part II, Chapter 12: Quadrilaterals. Everything below comes from what you have actually done here.'));
  wrap.append(h('div', { class: 'grid g4' },
    kpi(done + ' / ' + UNITS.length, 'lessons completed'), kpi(String(att), 'questions answered', att ? 'last 900 kept' : 'none yet'),
    kpi(acc == null ? '–' : Math.round(acc * 100) + '%', 'overall accuracy', acc == null ? 'answer a few questions' : null),
    kpi(String(s.streak.n && (s.streak.last === dayKey() || s.streak.last === dayKey(Date.now() - 864e5)) ? s.streak.n : 0), 'day streak', 'days with real activity'),
    kpi(dur(timeOf(dayKey())), 'time today', 'total ' + dur(tot)), kpi(Object.keys(s.labs).length + ' / ' + Object.keys(LABS).length, 'labs opened'), kpi(String(s.exams.length), 'exams taken'), kpi(String(L.openMistakes().length), 'open mistakes')));
  const recs = L.recs(); const rc = h('div', { class: 'card' }, h('h3', null, 'What to do next'), h('p', { class: 'small faint' }, 'Suggestions come from your attempts, due reviews and unfinished lessons.'));
  recs.forEach(r => rc.append(h('div', { class: 'row between', style: { padding: '.5rem 0', borderTop: '1px solid var(--line)' } }, h('div', { class: 'grow small' }, tx(r.msg)), h('div', { class: 'row' }, h('button', { class: 'btn sm primary', onclick: () => R.go(r.route) }, r.label), r.route2 ? h('button', { class: 'btn sm', onclick: () => R.go(r.route2) }, r.label2) : null))));
  wrap.append(rc);
  const mast = h('div', { class: 'card' }, h('h3', null, 'Topic mastery'), h('p', { class: 'small faint' }, 'Difficulty-weighted accuracy over your last 40 attempts per topic. “Mastered” needs 10+ attempts, 90% and three unaided correct answers at level 3 or 4.'));
  for (const k in TOPICS) { const o = st[k]; mast.append(h('div', { style: { padding: '.45rem 0', borderTop: '1px solid var(--line)' } }, h('div', { class: 'row between' }, h('button', { class: 'link', onclick: () => R.go('practice-' + k) }, TOPICS[k]), h('span', { class: 'chip ' + o.level.cls }, o.level.name)), bar(o.n ? o.acc * 100 : 0, TOPICS[k]), h('div', { class: 'tiny faint' }, L.levelWhy(k, o)))); }
  wrap.append(h('div', { class: 'grid g2' }, mast, dailyCard()));
  const due = h('div', { class: 'card' }, h('h3', null, 'Due for review'));
  const dc = L.dueCards().length, dr = L.dueRevs(), mi = L.openMistakes().length;
  due.append(h('ul', { class: 'list' }, h('li', null, h('span', null, dc + ' flashcard' + (dc === 1 ? '' : 's') + ' due'), h('button', { class: 'btn sm', onclick: () => R.go('revise') }, 'Review')), h('li', null, h('span', null, mi + ' open mistake' + (mi === 1 ? '' : 's')), h('button', { class: 'btn sm', onclick: () => R.go('mistakes') }, 'Open')), ...dr.slice(0, 3).map(r => h('li', null, h('span', null, r.label), h('button', { class: 'btn sm', onclick: () => R.go(r.route) }, 'Revise')))));
  const ev = []; s.att.slice(-30).forEach(a => ev.push({ t: a.t, x: (a.ok ? 'Correct' : 'Incorrect') + ' · ' + TOPICS[a.top] + ' (' + a.mode + ')', ok: a.ok })); s.exams.slice(-5).forEach(e => ev.push({ t: e.ts, x: 'Exam: ' + e.title + ' · ' + e.score + '/' + e.max })); Object.values(s.prog).forEach(p => p.done && ev.push({ t: p.ts, x: 'Completed a lesson' }));
  ev.sort((a, b) => b.t - a.t); const rec = h('div', { class: 'card' }, h('h3', null, 'Recent activity'));
  rec.append(ev.length ? h('ul', { class: 'list' }, ev.slice(0, 7).map(e => h('li', null, h('span', { class: 'small' }, e.x), h('span', { class: 'tiny faint' }, new Date(e.t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }))))) : P('No activity yet. Open a lesson or a lab to begin.', 'muted'));
  wrap.append(h('div', { class: 'grid g2' }, due, rec));
  wrap.append(h('div', { class: 'tiny faint' }, 'Saving: ' + St.status.text));
  return wrap;
};
function dailyCard() {
  const q = L.daily(), key = dayKey(), card = h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, 'Question of the day'), h('span', { class: 'chip' }, TOPICS[q.top])));
  const done = St.s.daily[key]; card.append(h('div', { style: { marginTop: '.6rem' } }, qCard(q, { mode: 'daily', compact: true, once: true, done: done ? { ok: done.ok } : null, onDone: res => { St.s.daily[key] = { ok: res.ok ? 1 : 0, q: q.id }; St.touch(); } })));
  return card;
}

/* ---------- lessons ---------- */
R.routes.learn = function (arg) { return arg ? unitView(arg) : learnIndex(); };
function learnIndex() {
  const wrap = h('div', { class: 'stack' }, pageHead('Chapter 12', 'Learn', 'Eight short lessons that follow the textbook. Each has diagrams, a lab you can open in place, and quick checks.'));
  const nextU = UNITS.find(u => !(St.s.prog[u.id] && St.s.prog[u.id].done));
  wrap.append(h('div', { class: 'bar-track' }, h('div', { class: 'bar-fill', style: { width: pct(L.unitsDone(), UNITS.length) + '%' } })));
  UNITS.forEach(u => {
    const p = St.s.prog[u.id], chk = p && p.checks ? Object.values(p.checks) : [], total = u.blocks.filter(b => b[0] === 'check').length;
    wrap.append(h('div', { class: 'card tight' }, h('div', { class: 'row between nw' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, u.n + ' · about ' + u.time + ' min'), h('button', { class: 'link', style: { fontFamily: 'var(--f-head)', fontSize: '1.08rem', fontWeight: 600 }, onclick: () => R.go('learn-' + u.id) }, u.title), h('div', { class: 'small muted' }, u.sub)),
      h('div', { style: { textAlign: 'right' } }, p && p.done ? h('span', { class: 'chip ok' }, 'Completed') : nextU && nextU.id === u.id ? h('span', { class: 'chip acc' }, 'Up next') : null, total ? h('div', { class: 'tiny faint' }, chk.length + ' / ' + total + ' checks') : null))));
  });
  return wrap;
}
function unitView(id) {
  const u = UNITS.find(x => x.id === id); if (!u) return empty('That lesson does not exist.', h('button', { class: 'btn', onclick: () => R.go('learn') }, 'All lessons'));
  L.bump(); const i = UNITS.indexOf(u), wrap = h('div', { class: 'stack' }); const p = () => St.s.prog[u.id];
  wrap.append(pageHead(u.n, u.title, u.sub, h('div', { class: 'row noprint' }, bmBtn('n', 'learn-' + u.id))));
  wrap.append(h('div', { class: 'row' }, h('span', { class: 'chip' }, '~' + u.time + ' min'), ...(u.tags || []).map(t => h('span', { class: 'chip acc' }, TOPICS[t]))));
  wrap.append(h('div', { class: 'card flat' }, h('div', { class: 'eyebrow' }, 'By the end you can'), h('ul', { style: { margin: '.3rem 0 0', paddingLeft: '1.2rem' } }, (u.goals || []).map(g => h('li', null, tx(g))))));
  wrap.append(renderBlocks(u.blocks, { unit: u.id }));
  const done = h('button', { class: 'btn primary' }), setDone = () => { const on = !!(p() && p().done); done.textContent = on ? 'Completed (tap to undo)' : 'Mark lesson complete'; done.classList.toggle('on', on); done.classList.toggle('primary', !on); };
  done.onclick = () => { const on = !(p() && p().done); L.completeUnit(u.id, on); setDone(); if (on) toast('Lesson complete. A revision reminder is set for 3 days from now.'); }; setDone();
  const note = h('textarea', { placeholder: 'Your own notes for this lesson (saved automatically)', 'aria-label': 'My notes', value: St.s.notes['u:' + u.id] || '' }); let nt = 0;
  note.addEventListener('input', () => { clearTimeout(nt); nt = setTimeout(() => { if (note.value.trim()) St.s.notes['u:' + u.id] = note.value; else delete St.s.notes['u:' + u.id]; St.touch(); }, 600); });
  wrap.append(h('div', { class: 'card' }, h('h3', null, 'My notes'), note), h('div', { class: 'row between noprint' }, done, h('div', { class: 'row' },
    i > 0 ? h('button', { class: 'btn', onclick: () => R.go('learn-' + UNITS[i - 1].id) }, '← ' + UNITS[i - 1].n) : null, i < UNITS.length - 1 ? h('button', { class: 'btn', onclick: () => R.go('learn-' + UNITS[i + 1].id) }, UNITS[i + 1].n + ' →') : null)));
  return wrap;
}
