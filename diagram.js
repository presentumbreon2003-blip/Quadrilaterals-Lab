'use strict';
/* Dg(spec): static SVG figure. Points are given in pixel space.
   spec: {w,h,pts:{A:[x,y]},fill:[[[names],cls]],segs:[[a,b,cls]],ticks:[[a,b,n]],par:[[a,b,n]],
          arcs:[[v,p,q,text,r,cls,n]],right:[[v,p,q]],hide:[names without dot/label],lp:{A:[dx,dy]},names:{A:'A′'},
          text:[[x,y,str,cls]],cap:'caption',cen:[x,y]} */
const COLS = { a: 'var(--c1)', b: 'var(--c2)', c: 'var(--c3)', d: 'var(--c4)', g: 'var(--ink3)', n: 'var(--ink)' };
function styleOf(cls, base) {
  const t = (cls || '').split(/\s+/); let col = 'var(--ink)', w = base || 1.8, dash = '';
  for (const k of t) { if (COLS[k]) col = COLS[k]; else if (k === 'dash') dash = '5 4'; else if (k === 'thin') w = 1.2; else if (k === 'bold') w = 2.8; else if (k === 'dot') dash = '1.5 4'; }
  return `stroke:${col};stroke-width:${w};${dash ? 'stroke-dasharray:' + dash + ';' : ''}fill:none;stroke-linecap:round;stroke-linejoin:round`;
}
function colOf(cls) { for (const k of (cls || '').split(/\s+/)) if (COLS[k]) return COLS[k]; return 'var(--ink)'; }
function Dg(o) {
  const W = o.w || 300, H = o.h || 190, pts = o.pts || {};
  const P = n => Array.isArray(n) ? n : pts[n];
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': o.alt || o.cap || 'diagram' });
  for (const [names, cls] of (o.fill || [])) svg.append(s('polygon', { points: names.map(P).map(p => p.join(',')).join(' '), style: `fill:${colOf(cls)};fill-opacity:.14;stroke:none` }));
  for (const [a, b, cls] of (o.segs || [])) { const p = P(a), q = P(b); svg.append(s('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], style: styleOf(cls) })); }
  const tickAt = (a, b, n, kind) => {
    const p = P(a), q = P(b), m = G.mid(p, q), u = G.sub(q, p), L = G.norm(u) || 1, e = [u[0] / L, u[1] / L], nrm = [-e[1], e[0]];
    for (let i = 0; i < n; i++) {
      const c = G.addv(m, G.mul(e, (i - (n - 1) / 2) * 5));
      if (kind === 't') svg.append(s('line', { x1: c[0] - nrm[0] * 5, y1: c[1] - nrm[1] * 5, x2: c[0] + nrm[0] * 5, y2: c[1] + nrm[1] * 5, style: styleOf('n', 1.6) }));
      else { const q1 = G.addv(c, G.addv(G.mul(nrm, 5), G.mul(e, -3.5))), q2 = G.addv(c, G.mul(e, 3.5)), q3 = G.addv(c, G.addv(G.mul(nrm, -5), G.mul(e, -3.5)));
        svg.append(s('polyline', { points: [q1, q2, q3].map(x => x.join(',')).join(' '), style: styleOf('n', 1.5) })); }
    }
  };
  for (const [a, b, n] of (o.ticks || [])) tickAt(a, b, n || 1, 't');
  for (const [a, b, n] of (o.par || [])) tickAt(a, b, n || 1, 'p');
  for (const [v, p, q, text, r, cls, n] of (o.arcs || [])) {
    const V = P(v), A = P(p), B = P(q), rad = r || 18;
    const a1 = Math.atan2(A[1] - V[1], A[0] - V[0]); let dl = Math.atan2(B[1] - V[1], B[0] - V[0]) - a1;
    while (dl > Math.PI) dl -= 2 * Math.PI; while (dl <= -Math.PI) dl += 2 * Math.PI;
    for (let k = 0; k < (n || 1); k++) {
      const rr = rad + k * 3.5, x1 = V[0] + rr * Math.cos(a1), y1 = V[1] + rr * Math.sin(a1), x2 = V[0] + rr * Math.cos(a1 + dl), y2 = V[1] + rr * Math.sin(a1 + dl);
      svg.append(s('path', { d: `M${x1} ${y1}A${rr} ${rr} 0 0 ${dl > 0 ? 1 : 0} ${x2} ${y2}`, style: styleOf(cls || 'a', 1.5) }));
    }
    if (text) { const am = a1 + dl / 2, rr = rad + 11 + ((n || 1) - 1) * 3.5; svg.append(s('text', { x: V[0] + rr * Math.cos(am), y: V[1] + rr * Math.sin(am) + 4, 'text-anchor': 'middle', class: 'lab2', style: `fill:${colOf(cls || 'a')}`, text }));}
  }
  for (const [v, p, q] of (o.right || [])) {
    const V = P(v), A = P(p), B = P(q), u = G.sub(A, V), w = G.sub(B, V), lu = G.norm(u) || 1, lw = G.norm(w) || 1, k = 9;
    const a = G.addv(V, G.mul(u, k / lu)), c = G.addv(V, G.mul(w, k / lw)), b = G.addv(a, G.mul(w, k / lw));
    svg.append(s('polyline', { points: [a, b, c].map(x => x.join(',')).join(' '), style: styleOf('n', 1.3) }));
  }
  const hide = new Set(o.hide || []), cen = o.cen || G.cen(...Object.values(pts));
  for (const k in pts) {
    if (hide.has(k)) continue; const p = pts[k];
    svg.append(s('circle', { cx: p[0], cy: p[1], r: 2.6, style: 'fill:var(--ink)' }));
    let d = o.lp && o.lp[k]; if (!d) { const v = G.sub(p, cen), L = G.norm(v) || 1; d = [v[0] / L * 13, v[1] / L * 13 + 4]; }
    svg.append(s('text', { x: p[0] + d[0], y: p[1] + d[1], 'text-anchor': 'middle', class: 'lab', text: (o.names && o.names[k]) || k }));
  }
  for (const [x, y, str, cls] of (o.text || [])) svg.append(s('text', { x, y, 'text-anchor': 'middle', class: 'lab2', style: `fill:${cls ? colOf(cls) : 'var(--ink2)'}`, text: str }));
  const f = h('figure', { class: 'fig' }, svg);
  if (o.cap) f.append(h('figcaption', null, o.cap));
  return f;
}
/* ready-made polygons used by several pages */
const SH = {
  quad: () => ({ A: [40, 40], B: [250, 30], C: [270, 150], D: [30, 160] }),
  par: () => ({ A: [40, 150], B: [210, 150], C: [270, 50], D: [100, 50] }),
  tri: () => ({ A: [150, 22], B: [30, 165], C: [270, 165] }),
  dart: () => ({ D: [150, 90], A: [40, 30], R: [260, 30], T: [150, 170] })
};
