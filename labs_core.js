'use strict';
/* Lab engine: draggable SVG board + generic lab page (explore / experiment / challenge / explain). */
const PX = 40; // 40 px = 1 cm in every lab
const LABS = {};
const cm = v => fmt(v / PX, 2);
const Gx = {
  line(g, a, b, cls, w) { g.append(s('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], style: styleOf(cls, w) })); },
  infLine(g, a, b, cls, w) { const u = G.sub(b, a), L = G.norm(u) || 1, k = 1800 / L; Gx.line(g, [a[0] - u[0] * k, a[1] - u[1] * k], [a[0] + u[0] * k, a[1] + u[1] * k], cls, w); },
  fill(g, pts, cls, op) { g.append(s('polygon', { points: pts.map(p => p.join(',')).join(' '), style: `fill:${colOf(cls)};fill-opacity:${op || .13};stroke:none` })); },
  outline(g, pts, cls, w) { g.append(s('polygon', { points: pts.map(p => p.join(',')).join(' '), style: styleOf(cls, w || 2).replace('fill:none', 'fill:none') })); },
  dot(g, p, r, cls) { g.append(s('circle', { cx: p[0], cy: p[1], r: r || 3.5, style: `fill:${colOf(cls || 'n')}` })); },
  txt(g, p, t, cls, dx, dy, size) { g.append(s('text', { x: p[0] + (dx || 0), y: p[1] + (dy || 0), 'text-anchor': 'middle', style: `fill:${cls ? colOf(cls) : 'var(--ink2)'};font-size:${size || 13}px;font-family:var(--f-math)`, text: t })); },
  vlabel(g, p, t, cen, d) { const v = G.sub(p, cen), L = G.norm(v) || 1, k = d || 20; Gx.txt(g, [p[0] + v[0] / L * k, p[1] + v[1] / L * k], t, 'n', 0, 5, 16); g.lastChild.style.fontWeight = 600; },
  arc(g, v, a, b, r, text, cls, big) { // angle from ray a to ray b (smaller) at v
    const a1 = Math.atan2(a[1] - v[1], a[0] - v[0]); let dl = Math.atan2(b[1] - v[1], b[0] - v[0]) - a1; while (dl > Math.PI) dl -= 2 * Math.PI; while (dl <= -Math.PI) dl += 2 * Math.PI;
    Gx.arcA(g, v, a1, dl, r, text, cls);
  },
  arcA(g, v, a1, dl, r, text, cls) {
    const x1 = v[0] + r * Math.cos(a1), y1 = v[1] + r * Math.sin(a1), x2 = v[0] + r * Math.cos(a1 + dl), y2 = v[1] + r * Math.sin(a1 + dl);
    g.append(s('path', { d: `M${x1} ${y1}A${r} ${r} 0 ${Math.abs(dl) > Math.PI ? 1 : 0} ${dl > 0 ? 1 : 0} ${x2} ${y2}`, style: styleOf(cls || 'a', 1.6) }));
    if (text != null) { const am = a1 + dl / 2, rr = r + 12; Gx.txt(g, [v[0] + rr * Math.cos(am), v[1] + rr * Math.sin(am)], text, cls || 'a', 0, 4, 12); }
  },
  right(g, v, a, b, k) { const u = G.sub(a, v), w = G.sub(b, v), lu = G.norm(u) || 1, lw = G.norm(w) || 1, z = k || 10; const p1 = G.addv(v, G.mul(u, z / lu)), p3 = G.addv(v, G.mul(w, z / lw)), p2 = G.addv(p1, G.mul(w, z / lw)); g.append(s('polyline', { points: [p1, p2, p3].map(x => x.join(',')).join(' '), style: styleOf('n', 1.4) })); },
  tick(g, a, b, n) { const m = G.mid(a, b), u = G.sub(b, a), L = G.norm(u) || 1, e = [u[0] / L, u[1] / L], nr = [-e[1], e[0]]; for (let i = 0; i < n; i++) { const c = G.addv(m, G.mul(e, (i - (n - 1) / 2) * 5)); Gx.line(g, [c[0] - nr[0] * 6, c[1] - nr[1] * 6], [c[0] + nr[0] * 6, c[1] + nr[1] * 6], 'n', 1.7); } },
  par(g, a, b, n) { const m = G.mid(a, b), u = G.sub(b, a), L = G.norm(u) || 1, e = [u[0] / L, u[1] / L], nr = [-e[1], e[0]]; for (let i = 0; i < n; i++) { const c = G.addv(m, G.mul(e, (i - (n - 1) / 2) * 7)); g.append(s('polyline', { points: [G.addv(c, G.addv(G.mul(nr, 6), G.mul(e, -4))), G.addv(c, G.mul(e, 4)), G.addv(c, G.addv(G.mul(nr, -6), G.mul(e, -4)))].map(x => x.join(',')).join(' '), style: styleOf('n', 1.6) })); } },
  len(g, a, b, cls, off) { const m = G.mid(a, b), u = G.sub(b, a), L = G.norm(u) || 1, nr = [-u[1] / L, u[0] / L]; Gx.txt(g, [m[0] + nr[0] * (off || 14), m[1] + nr[1] * (off || 14)], cm(L), cls || 'g', 0, 4, 12); }
};
Gx.interior = function (g, P, i, r, cls, text) {
  const n = P.length, v = P[i], p = P[(i + n - 1) % n], q = P[(i + 1) % n], ang = G.interior(P)[i];
  const u = G.sub(p, v), w = G.sub(q, v), lu = G.norm(u) || 1, lw = G.norm(w) || 1;
  let bis = [u[0] / lu + w[0] / lw, u[1] / lu + w[1] / lw]; if (G.norm(bis) < 1e-6) bis = [-u[1], u[0]];
  let ba = Math.atan2(bis[1], bis[0]); if (ang > 180) ba += Math.PI;
  const half = ang * Math.PI / 360; Gx.arcA(g, v, ba - half, 2 * half, r, text, cls);
};

/* ---------- generic lab page ---------- */
function labView(id, o) {
  o = o || {}; const lab = LABS[id], embed = !!o.embed; L.noteLab(id, 'open');
  const W = lab.w || 600, H = lab.h || 400, S = lab.state ? lab.state() : {}, P = {}; let dragged = false, fs = false;
  const reset = () => { const init = lab.init(S); for (const k in P) delete P[k]; for (const k in init) P[k] = init[k].slice(); dragged = false; };
  reset();
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMid meet', role: 'application', 'aria-label': lab.name + ' board' });
  const under = s('g'), hands = s('g'); svg.append(under, hands);
  const fsread = h('div', { class: 'fsread' });
  const fsBtn = h('button', { class: 'btn sm fsx', title: 'Full screen', onclick: () => setFs(!fs) }, 'Full screen');
  const board = h('div', { class: 'board stk' }, svg, fsBtn, fsread);
  const ro = h('div', { class: 'ro' }), verdict = h('div', { class: 'fb info' }), chBox = h('div'), toggles = h('div', { class: 'stack' });
  let hmap = {}, raf = 0, chTimer = 0;
  function setFs(v) { fs = v; board.classList.toggle('fs', v); fsBtn.textContent = v ? 'Exit full screen' : 'Full screen'; document.body.style.overflow = v ? 'hidden' : ''; fsread.style.display = v ? 'block' : 'none'; if (v) draw(); }
  function rebuildHandles() {
    clear(hands); hmap = {};
    for (const k of lab.drag(S)) {
      const grp = s('g', { class: 'pt', tabindex: 0, role: 'slider', 'aria-label': 'Point ' + k }), hit = s('circle', { r: 24, style: 'fill:transparent' }), vis = s('circle', { r: 7.5, style: 'fill:var(--accent);stroke:var(--surface);stroke-width:2' }), t = s('text', { 'text-anchor': 'middle', dy: -13, style: 'font-size:14px;font-weight:700;fill:var(--ink);font-family:var(--f-math);pointer-events:none', text: k });
      grp.append(hit, vis, t); hands.append(grp); hmap[k] = grp;
      grp.addEventListener('pointerdown', e => { e.preventDefault(); grp.setPointerCapture(e.pointerId); grp._d = true; });
      grp.addEventListener('pointermove', e => { if (!grp._d) return; moveTo(k, e.clientX, e.clientY); });
      const up = e => { grp._d = false; try { grp.releasePointerCapture(e.pointerId); } catch (x) { } };
      grp.addEventListener('pointerup', up); grp.addEventListener('pointercancel', up);
      grp.addEventListener('keydown', e => { const st = e.shiftKey ? 20 : 6, d = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key]; if (d) { e.preventDefault(); moveTo(k, null, null, [P[k][0] + d[0], P[k][1] + d[1]]); } });
    }
  }
  function moveTo(k, cx, cy, abs) {
    let p; if (abs) p = abs; else { const ctm = svg.getScreenCTM(); if (!ctm) return; const pt = svg.createSVGPoint(); pt.x = cx; pt.y = cy; const q = pt.matrixTransform(ctm.inverse()); p = [q.x, q.y]; }
    p = [clamp(p[0], 14, W - 14), clamp(p[1], 14, H - 14)];
    if (lab.constrain) p = lab.constrain(k, p, P, S) || p;
    P[k] = p; dragged = true; update();
  }
  function update() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; draw(); }); }
  function draw() {
    if (lab.derive) lab.derive(P, S);
    clear(under); lab.draw(under, P, S);
    for (const k in hmap) if (P[k]) hmap[k].setAttribute('transform', `translate(${P[k][0]} ${P[k][1]})`);
    const rows = lab.read(P, S); clear(ro);
    for (const r of rows) ro.append(h('span', { class: 'k' }, r[0]), h('span', { class: 'v ' + (r[2] || '') }, r[1]));
    if (fs) { clear(fsread); rows.slice(0, 6).forEach(r => fsread.append(h('div', null, h('span', { class: 'faint' }, r[0] + ': '), h('b', { class: r[2] || '' }, r[1])))); }
    if (lab.verdict) { const v = lab.verdict(P, S); verdict.className = 'fb ' + (v.cls || 'info'); clear(verdict); verdict.append(...tx(v.text)); }
    clearTimeout(chTimer); chTimer = setTimeout(checkCh, 120);
  }
  function checkCh() {
    if (!lab.challenges) return; const rec = St.s.labs[id] = St.s.labs[id] || { opens: 0, ch: {} };
    lab.challenges.forEach(c => { const dot = chBox.querySelector('[data-c="' + c.id + '"]'); const now = !!c.test(P, S); if (now && dragged && !rec.ch[c.id]) { rec.ch[c.id] = Date.now(); L.bump(); St.touch(); toast('Challenge complete: ' + c.title); } if (dot) { dot.className = 'light' + (rec.ch[c.id] ? ' on' : now && dragged ? ' on' : ''); dot.parentNode.querySelector('.cst').textContent = rec.ch[c.id] ? 'Completed' : (now && dragged ? 'Done' : 'Not yet'); } });
  }
  function buildToggles() {
    clear(toggles);
    (lab.modes || []).forEach(m => { toggles.append(h('div', null, h('div', { class: 'eyebrow' }, m.label), h('div', { class: 'seg', style: { marginTop: '.25rem' } }, m.opts.map(([v, l]) => h('button', { class: S[m.k] === v ? 'on' : '', onclick: () => { S[m.k] = v; if (lab.onMode) lab.onMode(m.k, v, P, S); rebuildHandles(); buildToggles(); draw(); } }, l))))); });
    (lab.toggles || []).forEach(t => { if (t.show && !t.show(S)) return; toggles.append(h('label', { class: 'cb' }, h('input', { type: 'checkbox', checked: !!S[t.k], onchange: e => { S[t.k] = e.target.checked; draw(); } }), t.label)); });
    (lab.sliders || []).forEach(sl => { toggles.append(h('div', null, h('div', { class: 'small muted' }, sl.label), h('input', { type: 'range', min: sl.min, max: sl.max, step: sl.step || 1, value: S[sl.k], 'aria-label': sl.label, oninput: e => { S[sl.k] = +e.target.value; draw(); } }))); });
  }
  function applyPreset(p) { if (p.s) Object.assign(S, p.s); if (p.p) { const init = lab.init(S); for (const k in init) P[k] = (p.p[k] || P[k] || init[k]).slice(); } dragged = false; rebuildHandles(); buildToggles(); draw(); }
  const resetAll = () => { Object.assign(S, lab.state ? lab.state() : {}); reset(); rebuildHandles(); buildToggles(); draw(); };
  const presetRow = lab.presets ? h('div', { class: 'row' }, lab.presets.map(p => h('button', { class: 'btn sm', onclick: () => applyPreset(p) }, p.n))) : null;
  const resetBtn = h('button', { class: 'btn sm', onclick: resetAll }, 'Reset');

  const explore = h('div', { class: 'stack' },
    h('div', { class: 'row between' }, h('b', null, 'Measurements'), resetBtn), ro, lab.verdict ? verdict : null, toggles,
    presetRow ? h('div', null, h('div', { class: 'eyebrow' }, 'Presets'), presetRow) : null);

  if (embed) {
    rebuildHandles(); buildToggles(); draw();
    return h('div', { class: 'card flat tight' }, h('div', { class: 'between row' }, h('b', null, lab.name), h('button', { class: 'btn sm ghost', onclick: () => R.go('lab-' + id) }, 'Open full lab')), h('div', { class: 'lab', style: { marginTop: '.6rem' } }, board, h('div', { class: 'stack' }, h('div', { class: 'small muted' }, lab.how[0]), explore)));
  }
  /* experiment */
  const rows = []; const expTable = h('div', { class: 'scroll-x' }); const sum = h('div', { class: 'fb info', style: { display: 'none' } });
  const obsBox = h('textarea', { placeholder: 'What do you notice? Write your conjecture here.', 'aria-label': 'My observation', value: (St.s.labs[id] && St.s.labs[id].obs) || '' });
  function drawRows() {
    clear(expTable); if (!rows.length) { expTable.append(h('div', { class: 'small faint' }, 'No figures recorded yet. Drag the points to a new shape and press “Record this figure”.')); sum.style.display = 'none'; return; }
    expTable.append(h('table', { class: 't tab' }, h('thead', null, h('tr', null, h('th', null, '#'), lab.expCols.map(c => h('th', null, c)))), h('tbody', null, rows.slice(-10).map((r, i) => h('tr', null, h('td', null, rows.length - Math.min(10, rows.length) + i + 1), r.slice(0, lab.expCols.length).map(v => h('td', null, v)))))));
    if (lab.expSummary) { const t = lab.expSummary(rows); sum.style.display = t ? 'block' : 'none'; clear(sum); if (t) sum.append(...tx(t)); }
  }
  drawRows();
  const experiment = h('div', { class: 'stack' }, h('div', null, ...tx(lab.exp.prompt)),
    h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => { rows.push(lab.exp.snap(P, S)); const r = St.s.labs[id] = St.s.labs[id] || { opens: 0, ch: {} }; r.rec = (r.rec || 0) + 1; L.bump(); St.touch(); drawRows(); } }, 'Record this figure'), h('button', { class: 'btn', onclick: () => { rows.length = 0; drawRows(); } }, 'Clear table')),
    expTable, sum, obsBox, h('button', { class: 'btn sm', onclick: () => { const r = St.s.labs[id] = St.s.labs[id] || { opens: 0, ch: {} }; r.obs = obsBox.value; St.touch(); toast('Observation saved'); } }, 'Save my observation'));
  /* challenge */
  const challenge = h('div', { class: 'stack' }, h('div', { class: 'small muted' }, 'A challenge is marked complete only after you move something yourself, so presets alone do not count.'),
    ...(lab.challenges || []).map(c => { const done = St.s.labs[id] && St.s.labs[id].ch && St.s.labs[id].ch[c.id]; let hint = h('div', { class: 'small', style: { display: 'none' } }, c.hint); return h('div', { class: 'card flat tight' }, h('div', { class: 'row between nw' }, h('div', { class: 'grow' }, h('b', null, c.title), h('div', { class: 'small muted' }, ...tx(c.text))), h('div', { class: 'small', style: { textAlign: 'right' } }, h('span', { class: 'light' + (done ? ' on' : ''), 'data-c': c.id }), h('span', { class: 'cst' }, done ? 'Completed' : 'Not yet'))), h('button', { class: 'btn sm ghost', onclick: () => { hint.style.display = hint.style.display === 'none' ? 'block' : 'none'; } }, 'Hint'), hint); }));
  chBox.append(challenge);
  const explain = h('div', null, renderBlocks(lab.explain), lab.thm ? h('div', { class: 'row', style: { marginTop: '.6rem' } }, lab.thm.map(t => h('button', { class: 'btn sm', onclick: () => R.go('thm-' + t) }, 'Theorem ' + thmById(t).n + ' page'))) : null);
  const how = h('ol', { style: { margin: '0 0 .5rem', paddingLeft: '1.2rem' } }, lab.how.map(x => h('li', null, ...tx(x))));
  const tabs = ['Explore', 'Experiment', 'Challenge', 'Explain']; let cur = 0; const body = h('div'), tabBar = h('div', { class: 'tabs' });
  function showTab(i) { cur = i; clear(tabBar); tabs.forEach((t, j) => tabBar.append(h('button', { class: j === i ? 'on' : '', onclick: () => showTab(j) }, t))); clear(body); body.append([h('div', { class: 'stack' }, how, explore), experiment, chBox, explain][i]); if (i === 2) checkCh(); }
  showTab(0); rebuildHandles(); buildToggles(); draw();
  const wrap = h('div', { class: 'stack' },
    h('div', { class: 'ph' }, h('div', null, h('div', { class: 'eyebrow' }, 'Lab'), h('h1', { style: { margin: 0 } }, lab.name), h('p', { class: 'muted', style: { margin: '.2rem 0 0' } }, lab.blurb))),
    h('div', { class: 'lab' }, board, h('div', { class: 'card' }, tabBar, body)));
  wrap._cleanup = () => { document.body.style.overflow = ''; };
  return wrap;
}
