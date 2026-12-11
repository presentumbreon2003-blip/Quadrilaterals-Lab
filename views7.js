'use strict';
/* Tools: more menu, glossary, search, notes, diagram workspace, analytics, data export/import, preferences. */
const MORE = [
  ['Learn and explore', [['discover', 'Discovery mode', 'Predict, test, conclude', 'compass'], ['theorems', 'Theorems and proofs', 'Statements, proofs, Proof Builder', 'thm'], ['map', 'Theorem map', 'How the results connect', 'map'], ['exercises', 'Textbook exercise guides', 'Hints and worked solutions', 'book']]],
  ['Practise', [['guided', 'Guided mode', 'Hints that fade as you improve', 'pencil'], ['challenge', 'Advanced challenges', 'Level 4 and written reasoning', 'trophy'], ['exams', 'Tests', 'Quick, topic, chapter and mock', 'clock'], ['mistakes', 'Mistake notebook', 'Retry what you missed', 'note']]],
  ['Tools', [['tutor', 'AI tutor', 'Ask Claude about the chapter', 'chat'], ['revise', 'Revision', 'Flashcards, sheets, reminders', 'layers'], ['glossary', 'Glossary', 'Every term in the chapter', 'book'], ['search', 'Search the chapter', 'Lessons, theorems, questions', 'search'], ['notes', 'My notes', 'Your own notes', 'note'], ['draw', 'Diagram workspace', 'Draw and measure', 'compass']]],
  ['You', [['analytics', 'Analytics', 'Your real performance', 'chart'], ['data', 'Save, export, import', 'Your data and backup', 'grid'], ['preferences', 'Preferences', 'Theme, text size, name', 'more']]]
];
R.routes.more = function () {
  const wrap = h('div', { class: 'stack' }, pageHead('Everything else', 'More'));
  MORE.forEach(([t, items]) => wrap.append(h('div', null, h('div', { class: 'eyebrow', style: { margin: '.4rem 0' } }, t), h('div', { class: 'grid g2' }, items.map(([r, l, d, ic]) => h('button', { class: 'card tight', style: { textAlign: 'left', cursor: 'pointer', display: 'flex', gap: '.7rem', alignItems: 'center' }, onclick: () => R.go(r) }, h('span', { style: { width: '22px', height: '22px', color: 'var(--accent)', flex: 'none' } }, icon(ic)), h('span', null, h('b', null, l), h('div', { class: 'small muted' }, d))))))));
  return wrap;
};
R.routes.glossary = function () {
  const q = h('input', { type: 'text', placeholder: 'Filter terms…', 'aria-label': 'Filter glossary' }), list = h('div', { class: 'stack' });
  const draw = () => { clear(list); const t = q.value.toLowerCase(), g = GLOSS.filter(x => !t || x.t.toLowerCase().includes(t) || x.d.toLowerCase().includes(t)); if (!g.length) list.append(P('No term matches.', 'muted')); g.forEach(x => list.append(h('div', { class: 'card tight' }, h('b', null, x.t), P(x.d), x.r ? h('button', { class: 'btn sm', onclick: () => R.go(x.r) }, 'Read more') : null))); };
  q.addEventListener('input', draw); draw(); return h('div', { class: 'stack' }, pageHead('Glossary', GLOSS.length + ' terms', 'Every term used in the chapter.'), q, list);
};
R.routes.search = function (arg) {
  const q = h('input', { type: 'search', placeholder: 'Search lessons, theorems, glossary, flashcards, exercises, questions…', 'aria-label': 'Search the chapter', value: arg ? decodeURIComponent(arg) : '' }), out = h('div', { class: 'stack' });
  const run = () => { clear(out); const t = q.value.trim(); if (t.length < 2) { out.append(P('Type at least two letters. Try “centroid”, “converse” or “∥”.', 'muted')); return; } const res = L.search(t); if (!res.length) { out.append(empty('No results for “' + t + '”.')); return; } out.append(h('div', { class: 'small muted' }, res.length + ' result' + (res.length > 1 ? 's' : ''))); res.forEach(e => out.append(h('div', { class: 'card tight' }, h('div', { class: 'row between nw' }, h('div', { class: 'grow' }, h('span', { class: 'chip' }, e.type), ' ', h('b', null, e.title), h('div', { class: 'small muted' }, L.snippet(e, t))), h('button', { class: 'btn sm', onclick: () => R.go(e.route) }, 'Open'))))); };
  let tm = 0; q.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(run, 180); }); run(); return h('div', { class: 'stack' }, pageHead('Search', 'Search the chapter'), q, out);
};
R.routes.notes = function () {
  const wrap = h('div', { class: 'stack' }), list = h('div', { class: 'stack' }), q = h('input', { type: 'text', placeholder: 'Search my notes…', 'aria-label': 'Search my notes' });
  const free = () => Object.entries(St.s.notes).filter(([k]) => k[0] === 'f');
  function draw() {
    clear(list); const t = q.value.toLowerCase(), all = Object.entries(St.s.notes).filter(([k, v]) => !t || (typeof v === 'string' ? v : v.title + ' ' + v.text).toLowerCase().includes(t)).sort((a, b) => (b[1].ts || 0) - (a[1].ts || 0));
    if (!all.length) { list.append(empty(t ? 'No notes match.' : 'No notes yet. Add one above, or write notes inside any lesson.')); return; }
    all.forEach(([k, v]) => { if (k[0] === 'u') { const u = UNITS.find(x => 'u:' + x.id === k); list.append(h('div', { class: 'card tight' }, h('div', { class: 'row between' }, h('div', { class: 'eyebrow' }, 'Lesson note · ' + (u ? u.n + ' ' + u.title : k)), u ? h('button', { class: 'btn sm', onclick: () => R.go('learn-' + u.id) }, 'Open lesson') : null), P(v))); }
      else { const ti = h('input', { type: 'text', value: v.title, 'aria-label': 'Title' }), ta = h('textarea', { value: v.text, 'aria-label': 'Note' }); const save = () => { v.title = ti.value; v.text = ta.value; v.ts = Date.now(); St.touch(); }; ti.addEventListener('change', save); ta.addEventListener('change', save); list.append(h('div', { class: 'card tight stack' }, ti, ta, h('div', { class: 'row between' }, h('span', { class: 'tiny faint' }, 'Saves when you click away'), h('button', { class: 'btn sm danger', onclick: () => { delete St.s.notes[k]; St.touch(); draw(); } }, 'Delete')))); } });
  }
  const nt = h('input', { type: 'text', placeholder: 'Title', 'aria-label': 'New note title' }), nb = h('textarea', { placeholder: 'Write a note, a formula you keep forgetting, or a question for your teacher…', 'aria-label': 'New note' });
  wrap.append(pageHead('My notes', 'Notes', 'Your own notes, kept with your progress.'), h('div', { class: 'card stack' }, nt, nb, h('button', { class: 'btn primary', onclick: () => { if (!nb.value.trim() && !nt.value.trim()) return toast('Write something first'); St.s.notes['f' + Date.now()] = { title: nt.value || 'Untitled', text: nb.value, ts: Date.now() }; nt.value = nb.value = ''; St.touch(); draw(); } }, 'Save note')), q, list);
  q.addEventListener('input', draw); draw(); return wrap;
};

/* ---------- diagram workspace ---------- */
R.routes.draw = function () {
  const W = 600, H = 400, pts = [], segs = []; let tool = 'point', sel = [], nameN = 0;
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, role: 'application', 'aria-label': 'Drawing board' }), bg = s('rect', { x: 0, y: 0, width: W, height: H, style: 'fill:transparent' }), layer = s('g'); svg.append(bg, layer);
  const board = h('div', { class: 'board' }, svg), info = h('div', { class: 'ro' }), hint = h('div', { class: 'small muted' });
  const nm = () => { const i = nameN++; return String.fromCharCode(65 + (i % 26)) + (i >= 26 ? Math.floor(i / 26) : ''); };
  const lenCm = (a, b) => fmt(G.d(a, b) / PX, 2);
  function draw() {
    clear(layer); segs.forEach(([a, b]) => layer.append(s('line', { x1: pts[a].p[0], y1: pts[a].p[1], x2: pts[b].p[0], y2: pts[b].p[1], style: 'stroke:var(--ink);stroke-width:2' }), s('text', { x: (pts[a].p[0] + pts[b].p[0]) / 2 + 6, y: (pts[a].p[1] + pts[b].p[1]) / 2 - 6, style: 'font-size:11px;fill:var(--ink3);font-family:var(--f-ui)', text: lenCm(pts[a].p, pts[b].p) })));
    pts.forEach((o, i) => { const g = s('g', { class: 'pt', tabindex: 0, 'aria-label': 'Point ' + o.n }); g.append(s('circle', { cx: o.p[0], cy: o.p[1], r: 20, style: 'fill:transparent' }), s('circle', { cx: o.p[0], cy: o.p[1], r: sel.includes(i) ? 8 : 6, style: `fill:${sel.includes(i) ? 'var(--c3)' : 'var(--accent)'};stroke:var(--surface);stroke-width:2` }), s('text', { x: o.p[0] + 9, y: o.p[1] - 9, style: 'font-size:14px;font-weight:700;fill:var(--ink)', text: o.n }));
      g.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); if (tool === 'move') { g.setPointerCapture(e.pointerId); g._d = i; return; } if (tool === 'delete') { pts.splice(i, 1); for (let k = segs.length - 1; k >= 0; k--) { if (segs[k][0] === i || segs[k][1] === i) segs.splice(k, 1); else { if (segs[k][0] > i) segs[k][0]--; if (segs[k][1] > i) segs[k][1]--; } } sel = []; draw(); return; } sel = sel.includes(i) ? sel.filter(x => x !== i) : [...sel, i].slice(tool === 'segment' ? -2 : -3); if (tool === 'segment' && sel.length === 2) { if (!segs.some(sg => (sg[0] === sel[0] && sg[1] === sel[1]) || (sg[0] === sel[1] && sg[1] === sel[0]))) segs.push([sel[0], sel[1]]); sel = []; } draw(); });
      g.addEventListener('pointermove', e => { if (g._d == null) return; const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); o.p = [clamp(q.x, 8, W - 8), clamp(q.y, 8, H - 8)]; draw(); });
      g.addEventListener('pointerup', () => { g._d = null; }); layer.append(g); });
    clear(info);
    if (sel.length === 2) info.append(h('span', { class: 'k' }, 'Distance ' + pts[sel[0]].n + pts[sel[1]].n), h('span', { class: 'v' }, lenCm(pts[sel[0]].p, pts[sel[1]].p) + ' cm'));
    if (sel.length === 3) { const [a, b, c] = sel.map(i => pts[i].p); info.append(h('span', { class: 'k' }, '∠' + pts[sel[0]].n + pts[sel[1]].n + pts[sel[2]].n + ' (at ' + pts[sel[1]].n + ')'), h('span', { class: 'v' }, fmt(G.angBetween(G.sub(a, b), G.sub(c, b)), 1) + '°')); }
    hint.textContent = { point: 'Tap the board to place a point.', segment: 'Tap two points to join them with a segment.', move: 'Drag a point to move it.', measure: 'Tap two points for a distance, or three points for an angle at the middle one.', delete: 'Tap a point to delete it.' }[tool];
  }
  bg.addEventListener('pointerdown', e => { if (tool !== 'point') { sel = []; draw(); return; } const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); if (pts.length >= 26) return toast('That is plenty of points'); pts.push({ n: nm(), p: [clamp(q.x, 8, W - 8), clamp(q.y, 8, H - 8)] }); draw(); });
  const tools = h('div', { class: 'seg' }); const dt = () => { clear(tools); [['point', 'Point'], ['segment', 'Segment'], ['move', 'Move'], ['measure', 'Measure'], ['delete', 'Delete']].forEach(([k, l]) => tools.append(h('button', { class: tool === k ? 'on' : '', onclick: () => { tool = k; sel = []; dt(); draw(); } }, l))); }; dt();
  const mid = () => { if (sel.length !== 2) return toast('Select two points first (Measure tool)'); const a = pts[sel[0]].p, b = pts[sel[1]].p; pts.push({ n: nm(), p: G.mid(a, b) }); sel = []; draw(); };
  const exportSvg = () => { const clone = svg.cloneNode(true); clone.setAttribute('xmlns', SVGNS); clone.querySelectorAll('.pt').forEach(g => g.removeAttribute('tabindex')); const css = getComputedStyle(document.documentElement); const rep = t => t.replace(/var\(--([a-z0-9-]+)\)/g, (m, n) => css.getPropertyValue('--' + n).trim() || '#000'); let txt = new XMLSerializer().serializeToString(clone); txt = rep(txt).replace('<rect', '<rect fill="' + css.getPropertyValue('--surface').trim() + '"'); saveFile('my-diagram.svg', txt); };
  draw();
  return h('div', { class: 'stack' }, pageHead('Diagram workspace', 'Draw and measure', 'Place points, join them, drag them and read lengths (1 cm = 40 pixels) and angles. Good for trying out a construction before a proof.'), tools, hint, board, h('div', { class: 'card flat' }, info.children.length ? info : h('span', { class: 'small faint' }, 'Measurements appear here.')), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: mid }, 'Midpoint of selected two'), h('button', { class: 'btn', onclick: () => { pts.length = 0; segs.length = 0; sel = []; nameN = 0; draw(); } }, 'Clear board'), h('button', { class: 'btn', onclick: exportSvg }, 'Save as SVG')));
};

/* ---------- analytics (all numbers are computed from your own attempts) ---------- */
function barsSvg(vals, labels, o) {
  o = o || {}; const W = 320, H = 90, bw = W / vals.length, mx = o.max || Math.max(1, ...vals);
  return s('svg', { viewBox: `0 0 ${W} ${H + 18}`, width: '100%', style: 'max-width:420px', role: 'img', 'aria-label': o.label || 'bar chart' }, vals.map((v, i) => s('g', null, s('rect', { x: i * bw + 3, y: H - Math.max(v ? 2 : 0, v / mx * H), width: bw - 6, height: Math.max(v ? 2 : 0, v / mx * H), rx: 3, style: 'fill:var(--accent)' }), s('text', { x: i * bw + bw / 2, y: H + 13, 'text-anchor': 'middle', style: 'font-size:10px;fill:var(--ink3);font-family:var(--f-ui)', text: labels[i] }))), s('line', { x1: 0, x2: W, y1: H, y2: H, style: 'stroke:var(--line2)' }));
}
R.routes.analytics = function () {
  const s0 = St.s, att = s0.att.filter(a => a.mode !== 'discover'), wrap = h('div', { class: 'stack' }); wrap.append(pageHead('Analytics', 'Your performance', 'Every figure here is calculated from your own recorded answers, time and tests.'));
  if (!att.length && !s0.exams.length) { wrap.append(empty('No answers recorded yet, so there is nothing to analyse. Answer some questions in Practice and come back.', h('button', { class: 'btn primary', onclick: () => R.go('practice') }, 'Start practising'))); return wrap; }
  const st = L.stats(), unaided = att.filter(a => !a.hints), hinted = att.filter(a => a.hints);
  wrap.append(h('div', { class: 'grid g4' }, kpi(String(att.length), 'answers recorded'), kpi(Math.round(100 * sum(att.map(a => a.sc)) / att.length) + '%', 'average score'), kpi(unaided.length ? Math.round(100 * sum(unaided.map(a => a.sc)) / unaided.length) + '%' : '–', 'without hints', hinted.length + ' used hints'), kpi(fmt(sum(att.map(a => a.sec)) / att.length, 0) + ' s', 'average time per answer')));
  const topics = Object.keys(TOPICS), byT = h('div', { class: 'card' }, h('h3', null, 'Accuracy by topic'), h('p', { class: 'small faint' }, 'Share of answers scoring 75% or more, all attempts (not just recent).'));
  const rows = topics.map(k => { const a = att.filter(x => x.top === k); return [TOPICS[k], a.length, a.length ? Math.round(100 * a.filter(x => x.sc >= .75).length / a.length) : null]; });
  byT.append(h('div', { class: 'scroll-x' }, h('table', { class: 't' }, h('thead', null, h('tr', null, ['Topic', 'Answers', 'Correct', ''].map(x => h('th', null, x)))), h('tbody', null, rows.map(r => h('tr', null, h('td', null, r[0]), h('td', null, r[1]), h('td', null, r[2] == null ? '–' : r[2] + '%'), h('td', { style: { width: '35%' } }, r[2] == null ? null : bar(r[2], r[0]))))))));
  const dl = [1, 2, 3, 4].map(d => { const a = att.filter(x => x.d === d); return a.length ? Math.round(100 * a.filter(x => x.sc >= .75).length / a.length) : 0; }), dn = [1, 2, 3, 4].map(d => att.filter(x => x.d === d).length);
  const days = [...Array(14)].map((_, i) => dayKey(Date.now() - (13 - i) * 864e5)), perDay = days.map(d => att.filter(a => dayKey(a.t) === d).length), tDay = days.map(d => Math.round((s0.time[d] || 0) / 60));
  wrap.append(h('div', { class: 'grid g2' }, byT, h('div', { class: 'card' }, h('h3', null, 'Accuracy by difficulty'), barsSvg(dl, dn.map((n, i) => 'L' + (i + 1) + ' (' + n + ')'), { max: 100, label: 'Accuracy by level' }), h('p', { class: 'tiny faint' }, 'Bars show % correct; the number in brackets is how many answers.'))));
  wrap.append(h('div', { class: 'grid g2' }, h('div', { class: 'card' }, h('h3', null, 'Answers per day (14 days)'), barsSvg(perDay, days.map(d => d.slice(8)), { label: 'Answers per day' })), h('div', { class: 'card' }, h('h3', null, 'Minutes studied per day'), barsSvg(tDay, days.map(d => d.slice(8)), { label: 'Minutes per day' }), h('p', { class: 'tiny faint' }, 'Time counts only while this page is open and you are active.'))));
  const slow = att.filter(a => a.sec > 0), bySlow = topics.map(k => { const a = slow.filter(x => x.top === k); return a.length >= 3 ? [k, sum(a.map(x => x.sec)) / a.length] : null; }).filter(Boolean).sort((a, b) => b[1] - a[1]);
  const ins = h('div', { class: 'card' }, h('h3', null, 'What the data suggests')), notes = [];
  const weak = topics.filter(k => st[k].n >= 3 && st[k].acc < 0.6); weak.forEach(k => notes.push('Weighted accuracy on ' + TOPICS[k] + ' is ' + Math.round(st[k].acc * 100) + '%, which is the area to work on first.'));
  const strong = topics.filter(k => st[k].level.k >= 4); if (strong.length) notes.push('You are doing well on ' + strong.map(k => TOPICS[k]).join(', ') + '.');
  const thin = topics.filter(k => st[k].total > 0 && st[k].total < 5); if (thin.length) notes.push('Too few answers to judge: ' + thin.map(k => TOPICS[k]).join(', ') + '.'); const none = topics.filter(k => !st[k].total); if (none.length) notes.push('Not attempted yet: ' + none.map(k => TOPICS[k]).join(', ') + '.');
  if (hinted.length >= 5 && unaided.length >= 5) { const a = sum(hinted.map(x => x.sc)) / hinted.length, b = sum(unaided.map(x => x.sc)) / unaided.length; if (b - a > 0.15) notes.push('Answers with hints score lower than unaided ones, so try the question once before opening a hint.'); }
  if (bySlow.length) notes.push('Slowest topic on average: ' + TOPICS[bySlow[0][0]] + ' (' + Math.round(bySlow[0][1]) + ' s per answer).');
  ins.append(notes.length ? h('ul', { style: { paddingLeft: '1.2rem' } }, notes.map(n => h('li', null, n))) : P('Keep practising. Patterns show up once there are more answers.', 'muted')); wrap.append(ins);
  const mis = L.openMistakes(); if (mis.length) { const by = {}; mis.forEach(k => { const q = getQ(k); by[q.top] = (by[q.top] || 0) + 1; }); wrap.append(h('div', { class: 'card' }, h('h3', null, 'Open mistakes by topic'), h('div', { class: 'row' }, Object.entries(by).map(([k, n]) => h('span', { class: 'chip bad' }, TOPICS[k] + ': ' + n)), h('button', { class: 'btn sm', onclick: () => R.go('mistakes') }, 'Open notebook')))); }
  return wrap;
};

/* ---------- data: export, import, backup ---------- */
R.routes.data = function () {
  const wrap = h('div', { class: 'stack' }), msg = h('div'), ta = h('textarea', { placeholder: 'Paste backup JSON here, or choose a file above', 'aria-label': 'Backup JSON', style: { minHeight: '110px' } });
  const doImport = txt => { try { const o = JSON.parse(txt); if (!o || !o.prog || !o.att) throw new Error('not a backup'); } catch (e) { clear(msg); msg.append(h('div', { class: 'fb bad' }, 'That does not look like a Quadrilaterals Lab backup file.')); return; }
    ask('Replace your current progress?', 'Importing replaces everything saved here with the contents of the backup.', 'Import', 'Cancel').then(ok => { if (!ok) return; try { St.importJSON(txt); applyPrefs(); clear(msg); msg.append(h('div', { class: 'fb ok' }, 'Backup imported.')); } catch (e) { clear(msg); msg.append(h('div', { class: 'fb bad' }, 'Import failed: ' + e.message)); } }); };
  const file = h('input', { type: 'file', accept: '.json,application/json', 'aria-label': 'Choose backup file', onchange: e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => doImport(String(r.result)); r.readAsText(f); } });
  wrap.append(pageHead('Your data', 'Save, export, import', 'Everything you do is stored as one small file of data. You can back it up or move it to another device.'),
    h('div', { class: 'card' }, h('h3', null, 'Where is my progress saved?'), P(St.status.text), P('Mode: **' + ({ cloud: 'account and this browser', local: 'this browser only', memory: 'this visit only' }[St.status.mode]) + '**. If the status says “this browser only”, clearing browser data would erase your progress, so export a backup now and then.', 'muted')),
    h('div', { class: 'card stack' }, h('h3', null, 'Export'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => saveFile('quadrilaterals-backup-' + dayKey() + '.json', St.exportJSON()) }, 'Save backup (JSON)'), h('button', { class: 'btn', onclick: () => copyText(St.exportJSON()) }, 'Copy backup to clipboard'), h('button', { class: 'btn', onclick: () => saveFile('my-answers.csv', L.attemptsCSV()) }, 'Answers (CSV)'), h('button', { class: 'btn', onclick: () => saveFile('my-tests.csv', L.examsCSV()) }, 'Test results (CSV)')), h('div', { class: 'tiny faint' }, 'If saving a file is blocked in your browser, the data is copied instead so you can paste it into a file yourself.')),
    h('div', { class: 'card stack' }, h('h3', null, 'Import'), file, ta, h('button', { class: 'btn', onclick: () => doImport(ta.value) }, 'Import pasted text'), msg),
    h('div', { class: 'card stack' }, h('h3', null, 'Start again'), P('Clears all lessons, answers, notes, bookmarks and tests on this device (and your saved copy).', 'muted'), h('button', { class: 'btn danger', onclick: async () => { if (await ask('Erase everything?', 'This cannot be undone. Export a backup first if you might want it back.', 'Erase all', 'Cancel')) { St.reset(); applyPrefs(); toast('Progress cleared'); R.render(); } } }, 'Erase all progress')));
  return wrap;
};
R.routes.preferences = function () {
  const s0 = St.s, wrap = h('div', { class: 'stack' }), nm = h('input', { type: 'text', value: s0.name || '', maxlength: 30, 'aria-label': 'Your name' });
  nm.addEventListener('change', () => { s0.name = nm.value.trim(); St.touch(); });
  const th = h('div', { class: 'seg' }), drawTh = () => { clear(th); [['auto', 'Match device'], ['light', 'Light'], ['dark', 'Dark']].forEach(([k, l]) => th.append(h('button', { class: s0.theme === k ? 'on' : '', onclick: () => { s0.theme = k; St.touch(); applyPrefs(); drawTh(); } }, l))); }; drawTh();
  const fs = h('input', { type: 'range', min: 85, max: 145, step: 5, value: s0.fs, 'aria-label': 'Text size', oninput: e => { s0.fs = +e.target.value; applyPrefs(); lbl.textContent = s0.fs + '%'; }, onchange: () => St.touch() }), lbl = h('b', null, s0.fs + '%');
  wrap.append(pageHead('Preferences', 'Preferences'), h('div', { class: 'card stack' }, h('div', null, h('div', { class: 'eyebrow' }, 'Your name'), nm), h('div', null, h('div', { class: 'eyebrow' }, 'Theme'), th), h('div', null, h('div', { class: 'row between' }, h('div', { class: 'eyebrow' }, 'Text size'), lbl), fs, P('The quick brown fox: ∠ABC + ∠BCD = 180°', 'm'))));
  return wrap;
};
