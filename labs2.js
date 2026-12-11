'use strict';
/* ===== 5. Median and Centroid Lab ===== */
const triRows = [['AM', 'A', 'M'], ['BM', 'B', 'M'], ['CM', 'C', 'M']];
LABS.centroid = {
  name: 'Median and Centroid Lab', blurb: 'Draw the three medians, find where they meet, and measure the 2 : 1 ratio.',
  state: () => ({ six: false, proof: false }), init: () => ({ A: [300, 50], B: [90, 330], C: [520, 300] }), drag: () => ['A', 'B', 'C'],
  derive(P) { P.P = G.mid(P.A, P.B); P.Q = G.mid(P.A, P.C); P.R = G.mid(P.B, P.C); P.M = G.lineInter(P.A, P.R, P.B, P.Q) || G.cen(P.A, P.B, P.C); },
  toggles: [{ k: 'six', label: 'Show the six small triangles and compare areas' }, { k: 'proof', label: 'Show the proof construction (X, Y, PQ, XY)' }],
  how: ['Drag A, B or C. M is found as the intersection of two medians (AR and BQ).', 'Check that the **third median CP** still passes through M.', 'Read the ratios AM : MR, BM : MQ, CM : MP.'],
  presets: [{ n: 'Scalene', p: { A: [300, 50], B: [90, 330], C: [520, 300] } }, { n: 'Isosceles', p: { A: [300, 50], B: [120, 330], C: [480, 330] } }, { n: 'Right-angled', p: { A: [110, 70], B: [110, 330], C: [500, 330] } }, { n: 'Obtuse', p: { A: [430, 90], B: [90, 320], C: [560, 330] } }],
  draw(g, P, S) {
    const T = [P.A, P.B, P.C], cen = G.cen(...T), M = P.M; Gx.fill(g, T, 'a', .06);
    if (S.six) { const cols = ['a', 'b', 'c', 'd', 'g', 'a']; [[M, P.A, P.P], [M, P.P, P.B], [M, P.B, P.R], [M, P.R, P.C], [M, P.C, P.Q], [M, P.Q, P.A]].forEach((t, i) => Gx.fill(g, t, cols[i], i % 2 ? .28 : .16)); }
    Gx.outline(g, T, 'n', 2.2);
    if (S.proof) { const X = G.mid(P.B, M), Y = G.mid(P.C, M); Gx.line(g, P.P, P.Q, 'c', 2.4); Gx.line(g, X, Y, 'd', 2.4); Gx.dot(g, X, 3.5, 'd'); Gx.dot(g, Y, 3.5, 'd'); Gx.txt(g, X, 'X', 'd', -4, 18, 14); Gx.txt(g, Y, 'Y', 'd', 4, 18, 14); }
    Gx.line(g, P.A, P.R, 'a', 2); Gx.line(g, P.B, P.Q, 'b', 2); Gx.line(g, P.C, P.P, 'c', 2);
    [[P.P, 1, [P.A, P.B]], [P.Q, 2, [P.A, P.C]], [P.R, 3, [P.B, P.C]]].forEach(([m, n, [a, b]]) => { Gx.tick(g, a, m, n); Gx.tick(g, m, b, n); Gx.dot(g, m, 3.5); });
    Gx.dot(g, M, 5.5, 'n'); Gx.txt(g, M, 'M', null, 14, -8, 16);
    ['P', 'Q', 'R'].forEach(n => Gx.vlabel(g, P[n], n, cen, 17)); ['A', 'B', 'C'].forEach(n => Gx.vlabel(g, P[n], n, cen, 26));
  },
  read(P) {
    const M = P.M, rr = (a, b, m) => { const n = G.d(a, M), d = G.d(M, m); return fmt(n / PX, 2) + ' : ' + fmt(d / PX, 2) + '  (' + fmt(n / d, 3) + ')'; };
    const ar = [[M, P.A, P.P], [M, P.P, P.B], [M, P.B, P.R], [M, P.R, P.C], [M, P.C, P.Q], [M, P.Q, P.A]].map(t => G.area(t)), mx = Math.max(...ar), mn = Math.min(...ar);
    const third = Math.abs(G.orient(P.C, P.P, M)) / Math.max(1, G.d(P.C, P.P));
    return [['AM : MR', rr(P.A, P.R, P.R), Math.abs(G.d(P.A, M) / G.d(M, P.R) - 2) < .01 ? 'good' : 'bad'], ['BM : MQ', rr(P.B, P.Q, P.Q), Math.abs(G.d(P.B, M) / G.d(M, P.Q) - 2) < .01 ? 'good' : 'bad'], ['CM : MP', rr(P.C, P.P, P.P), Math.abs(G.d(P.C, M) / G.d(M, P.P) - 2) < .01 ? 'good' : 'bad'],
      ['Distance of M from median CP', fmt(third / PX, 3) + ' cm', third < .5 ? 'good' : 'bad'], ['Median lengths AR, BQ, CP', cm(G.d(P.A, P.R)) + ', ' + cm(G.d(P.B, P.Q)) + ', ' + cm(G.d(P.C, P.P)) + ' cm'], ['Six small areas', mx - mn < 1e-6 * mx + 0.5 ? 'all equal' : 'differ', mx - mn < 1e-6 * mx + 0.5 ? 'good' : 'bad'], ['Each small area', fmt(ar[0] / (PX * PX), 2) + ' cm²'], ['Total area', fmt(G.area([P.A, P.B, P.C]) / (PX * PX), 2) + ' cm²']];
  },
  verdict() { return { text: 'The three medians **meet at one point M**, and M divides each median in the ratio **2 : 1** from the vertex (Theorem 8).', cls: 'ok' }; },
  challenges: [
    { id: 'c1', title: 'A 9 cm median', text: 'Make the median **AR = 9 cm** (±0.15). Read AM.', test: P => Math.abs(G.d(P.A, P.R) / PX - 9) < 0.15, hint: 'AM should be 6 cm, two thirds of 9.' },
    { id: 'c2', title: 'Equal medians', text: 'Make the medians **BQ and CP equal** (within 1%). What kind of triangle do you get?', test: P => { const a = G.d(P.B, P.Q), b = G.d(P.C, P.P); return Math.abs(a - b) / ((a + b) / 2) < 0.01 && G.area([P.A, P.B, P.C]) > 2000; }, hint: 'It happens exactly when AB = AC (an isosceles triangle).' },
    { id: 'c3', title: 'Median to the hypotenuse', text: 'Make a **right angle at A**. Compare the median AR with ½BC.', test: P => Math.abs(G.angBetween(G.sub(P.B, P.A), G.sub(P.C, P.A)) - 90) < 1.5 && G.area([P.A, P.B, P.C]) > 2000, hint: 'Use the Right-angled preset, then move B or C. AR = ½BC.' }],
  exp: { prompt: 'Record at least five different triangles. What is the ratio AM : MR each time?', snap: P => { const M = P.M, r = (a, m) => fmt(G.d(a, M) / G.d(M, m), 3); return [r(P.A, P.R), r(P.B, P.Q), r(P.C, P.P)]; } },
  expCols: ['AM : MR', 'BM : MQ', 'CM : MP'],
  expSummary(rows) { if (rows.length < 3) return ''; const all = rows.every(r => r.every(v => Math.abs(parseFloat(v) - 2) < .01)); return all ? 'All **' + rows.length * 3 + '** ratios you recorded are **2** (that is, 2 : 1). The ratio does not depend on the triangle.' : 'The ratios you recorded vary; check that M is the intersection of the medians.'; },
  explain: [['p', 'To prove CM : MP = 2 : 1, bisect BM and CM at X and Y. By the Midpoint Theorem PQ ∥ BC with PQ = ½BC, and XY ∥ BC with XY = ½BC. So △MPQ ≅ △MYX (ASA), giving MP = MY = YC and CM = 2MP. Repeating with medians AR and BQ gives the same ratio on BQ, so the intersection point is the same: all three medians are concurrent.'], ['p', 'The six small triangles have equal area because, for example, triangles MPB and MPA share the same height from M and have equal bases PA = PB.']], thm: ['t8']
};

/* ===== 6. Varignon Lab ===== */
const vshape = V => { const ar = G.area(V); if (ar < 40) return 'Segment (degenerate)'; const n = G.shapeName(V); return n.startsWith('Not a') ? 'Segment (degenerate)' : n; };
LABS.varignon = {
  name: 'Varignon Lab', blurb: 'Join the midpoints of the sides of any quadrilateral and see what appears.',
  state: () => ({ diag: true, half: true }), init: () => ({ A: [110, 90], B: [470, 60], C: [520, 310], D: [130, 300] }), drag: () => ['A', 'B', 'C', 'D'],
  derive(P) { const V = G.varignon(Q4(P)); P.P = V[0]; P.Q = V[1]; P.R = V[2]; P.S = V[3]; },
  toggles: [{ k: 'diag', label: 'Show the diagonals AC and BD' }, { k: 'half', label: 'Show parallel and equal marks' }],
  how: ['Drag the vertices to any shape, even a dart or a bow-tie.', 'PQRS (blue) is always a parallelogram. Check which diagonal each side is parallel to.', 'Use the presets to make PQRS a **rhombus**, **rectangle** or **square**. What must be true about AC and BD?'],
  presets: [{ n: 'Square', p: { A: [200, 310], B: [200, 90], C: [420, 90], D: [420, 310] } }, { n: 'Rectangle', p: { A: [140, 300], B: [140, 100], C: [460, 100], D: [460, 300] } }, { n: 'Rhombus', p: { A: [300, 50], B: [470, 200], C: [300, 350], D: [130, 200] } }, { n: 'Kite', p: { A: [300, 50], B: [450, 160], C: [300, 350], D: [150, 160] } }, { n: 'Isosceles trapezium', p: { A: [110, 310], B: [190, 110], C: [410, 110], D: [490, 310] } }, { n: 'Dart', p: { A: [100, 70], B: [300, 340], C: [500, 70], D: [300, 170] } }, { n: 'Bow-tie', p: { A: [150, 310], B: [450, 90], C: [450, 310], D: [150, 90] } }],
  draw(g, P, S) {
    const Q = Q4(P), V = [P.P, P.Q, P.R, P.S], c = G.classify(Q), cen = G.cen(...Q);
    Gx.fill(g, Q, KIND_CLS[c.kind], .08); Gx.outline(g, Q, c.kind === 'selfint' ? 'd' : 'n', 2.2); Gx.fill(g, V, 'a', .3); Gx.outline(g, V, 'a', 2.8);
    if (S.diag) { Gx.line(g, P.A, P.C, 'g dash'); Gx.line(g, P.B, P.D, 'g dash'); }
    if (S.half) { Gx.par(g, P.P, P.Q, 1); Gx.par(g, P.S, P.R, 1); Gx.par(g, P.Q, P.R, 2); Gx.par(g, P.P, P.S, 2); if (S.diag) { Gx.par(g, P.A, G.mid(P.A, P.C), 1); Gx.par(g, G.mid(P.A, P.C), P.C, 1); Gx.par(g, P.B, G.mid(P.B, P.D), 2); Gx.par(g, G.mid(P.B, P.D), P.D, 2); } }
    ['P', 'Q', 'R', 'S'].forEach(n => { Gx.dot(g, P[n], 4, 'a'); Gx.vlabel(g, P[n], n, G.cen(...V), 17); }); ['A', 'B', 'C', 'D'].forEach((n, i) => Gx.vlabel(g, Q[i], n, cen, 26));
  },
  read(P) {
    const Q = Q4(P), V = [P.P, P.Q, P.R, P.S], c = G.classify(Q), simple = c.kind === 'convex' || c.kind === 'nonconvex', AC = G.d(P.A, P.C), BD = G.d(P.B, P.D), a1 = G.area(Q), a2 = G.area(V), ang = G.angBetween(G.sub(P.C, P.A), G.sub(P.D, P.B));
    const ok = (x, y) => Math.abs(x - y) < 0.6 ? 'good' : 'bad';
    return [['ABCD is', KIND_TXT[c.kind].split(' (')[0] + (simple ? ' (' + G.shapeName(Q).toLowerCase() + ')' : '')], ['PQRS is', vshape(V), 'good'], ['AC / BD', cm(AC) + ' / ' + cm(BD) + ' cm'], ['PQ (and SR)', cm(G.d(P.P, P.Q)) + ' cm', ok(G.d(P.P, P.Q), AC / 2)], ['½ AC', cm(AC / 2) + ' cm'], ['QR (and PS)', cm(G.d(P.Q, P.R)) + ' cm', ok(G.d(P.Q, P.R), BD / 2)], ['½ BD', cm(BD / 2) + ' cm'], ['Angle between AC and BD', fmt(ang, 1) + '°'],
      ['Area of PQRS', fmt(a2 / (PX * PX), 2) + ' cm²'], ['Area of ABCD', simple ? fmt(a1 / (PX * PX), 2) + ' cm²' : '–'], ['Area PQRS / area ABCD', simple && a1 > 1 ? fmt(a2 / a1, 3) : '–', simple && Math.abs(a2 / a1 - .5) < .002 ? 'good' : '']];
  },
  verdict(P) { const V = [P.P, P.Q, P.R, P.S], nm = vshape(V); const AC = G.d(P.A, P.C), BD = G.d(P.B, P.D), eq = Math.abs(AC - BD) / ((AC + BD) / 2) < .018, pe = Math.abs(G.angBetween(G.sub(P.C, P.A), G.sub(P.D, P.B)) - 90) < 1.6;
    let t = 'PQRS is a **' + nm.toLowerCase() + '**.'; if (nm === 'Segment (degenerate)') t = 'PQRS has collapsed to a segment: the diagonals AC and BD are parallel (End-of-chapter Q13).'; else if (nm === 'Square') t += ' The diagonals of ABCD are **equal and perpendicular**.'; else if (nm === 'Rhombus') t += ' The diagonals of ABCD are **equal**.'; else if (nm === 'Rectangle') t += ' The diagonals of ABCD are **perpendicular**.'; else t += ' (Equal diagonals would make it a rhombus; perpendicular diagonals a rectangle.)';
    return { text: t, cls: 'ok' }; },
  challenges: [
    { id: 'c1', title: 'A rhombus from a non-rhombus', text: 'Make PQRS a **rhombus** while ABCD is **not** a rhombus or square.', test: P => { const Q = Q4(P), n = G.shapeName(Q); return G.classify(Q).kind !== 'selfint' && vshape([P.P, P.Q, P.R, P.S]) === 'Rhombus' && n !== 'Rhombus' && n !== 'Square'; }, hint: 'Make the diagonals equal: try the Isosceles trapezium preset.' },
    { id: 'c2', title: 'A rectangle from a non-rectangle', text: 'Make PQRS a **rectangle** while ABCD is not a rectangle or square.', test: P => { const Q = Q4(P), n = G.shapeName(Q); return G.classify(Q).kind !== 'selfint' && vshape([P.P, P.Q, P.R, P.S]) === 'Rectangle' && n !== 'Rectangle' && n !== 'Square'; }, hint: 'Make the diagonals perpendicular: try the Kite preset.' },
    { id: 'c3', title: 'A square from a non-square', text: 'Make PQRS a **square** while ABCD is **not** a square.', test: P => { const Q = Q4(P); return G.classify(Q).kind !== 'selfint' && vshape([P.P, P.Q, P.R, P.S]) === 'Square' && G.shapeName(Q) !== 'Square'; }, hint: 'Equal and perpendicular diagonals. Start from a square and drag two opposite vertices along the diagonal directions.' },
    { id: 'c4', title: 'A dent does not matter', text: 'Make ABCD **non-convex** and confirm PQRS is still a parallelogram.', test: P => G.classify(Q4(P)).kind === 'nonconvex', hint: 'Use the Dart preset or drag one vertex inside the others.' },
    { id: 'c5', title: 'Collapse it', text: 'Make PQRS collapse to a **segment**.', test: P => vshape([P.P, P.Q, P.R, P.S]) === 'Segment (degenerate)', hint: 'The diagonals AC and BD must be parallel, which needs a bow-tie.' }],
  exp: { prompt: 'Record at least six quadrilaterals of different kinds. Look at the diagonals AC and BD and the shape of PQRS.', snap: P => { const V = [P.P, P.Q, P.R, P.S], AC = G.d(P.A, P.C), BD = G.d(P.B, P.D); return [G.classify(Q4(P)).kind === 'selfint' ? 'Crossing' : G.shapeName(Q4(P)), cm(AC), cm(BD), vshape(V), Math.abs(AC - BD) / ((AC + BD) / 2) < .018 ? 'E' : 'N', Math.abs(G.angBetween(G.sub(P.C, P.A), G.sub(P.D, P.B)) - 90) < 1.6 ? 'P' : 'N']; } },
  expCols: ['ABCD', 'AC', 'BD', 'PQRS'],
  expSummary(rows) { if (rows.length < 4) return ''; const nd = rows.filter(r => !/Segment/.test(r[3])); const par = nd.length; const rh = nd.filter(r => /Rhombus|Square/.test(r[3])), eqd = nd.filter(r => r[4] === 'E'); const rhOK = rh.every(r => r[4] === 'E') && eqd.every(r => /Rhombus|Square/.test(r[3])); const re = nd.filter(r => /Rectangle|Square/.test(r[3])), pd = nd.filter(r => r[5] === 'P'); const reOK = re.every(r => r[5] === 'P') && pd.every(r => /Rectangle|Square/.test(r[3])); return 'PQRS was a parallelogram (or special parallelogram) in **' + par + '** of ' + rows.length + ' figures. ' + (rhOK ? 'It was a rhombus exactly when AC = BD. ' : '') + (reOK ? 'It was a rectangle exactly when AC ⟂ BD.' : ''); },
  explain: [['p', 'Each side of PQRS is the midsegment of a triangle cut off by a diagonal: PQ joins the midpoints of AB and BC in △ABC, so PQ ∥ AC and PQ = ½AC. Likewise SR ∥ AC (in △ADC), QR ∥ BD (in △BCD) and PS ∥ BD (in △BAD). Both pairs of opposite sides are parallel, so PQRS is a parallelogram whose sides are half the diagonals.'], ['p', 'That is why equal diagonals give equal sides (a rhombus), and perpendicular diagonals give perpendicular sides (a rectangle). No convexity was used, so it works for darts and bow-ties too.']], thm: ['t9']
};

/* ===== 7. Tiling Lab ===== */
const tileBase = S => S.shape === 'tri' ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];
LABS.tiling = {
  name: 'Tiling Lab', blurb: 'Tile the plane with any quadrilateral (or triangle), then test whether it really works.',
  w: 600, h: 400,
  state: () => ({ shape: 'quad', method: 'rot', shown: 150, para: false }),
  init: S => S.shape === 'tri' ? { A: [250, 130], B: [215, 250], C: [365, 235] } : { A: [235, 130], B: [335, 108], C: [378, 214], D: [255, 252] },
  drag: S => tileBase(S),
  modes: [{ k: 'shape', label: 'Tile shape', opts: [['quad', 'Quadrilateral'], ['tri', 'Triangle']] }, { k: 'method', label: 'Method (quadrilateral)', opts: [['rot', '1: Half-turns'], ['var', '2: Varignon grid'], ['naive', 'Plain translation']] }],
  onMode(k, v, P, S) { if (k === 'shape') { const i = LABS.tiling.init(S); for (const n in i) P[n] = i[n].slice(); if (v === 'tri') delete P.D; } },
  sliders: [{ k: 'shown', label: 'Copies shown (drag left to build the pattern step by step)', min: 1, max: 150 }],
  toggles: [{ k: 'para', label: 'Show the parallelogram made by two triangles', show: S => S.shape === 'tri' }],
  how: ['Drag the vertices of the **base tile** (the outlined one) to any shape.', 'Method 1 rotates a copy by 180° about the midpoint of every side. Check the **gap and overlap** readouts.', 'Method 2 shows the dashed grid of **Varignon parallelograms**. Plain translation only works for a parallelogram.', 'Slide “Copies shown” to build the pattern step by step.'],
  presets: [{ n: 'Irregular', s: { shape: 'quad' }, p: { A: [235, 130], B: [335, 108], C: [378, 214], D: [255, 252] } }, { n: 'Dart', s: { shape: 'quad' }, p: { A: [215, 120], B: [300, 255], C: [385, 120], D: [300, 175] } }, { n: 'Parallelogram', s: { shape: 'quad' }, p: { A: [225, 240], B: [325, 240], C: [385, 150], D: [285, 150] } }, { n: 'Rectangle', s: { shape: 'quad' }, p: { A: [235, 240], B: [350, 240], C: [350, 150], D: [235, 150] } }, { n: 'Triangle', s: { shape: 'tri' }, p: { A: [250, 130], B: [215, 250], C: [365, 235] } }],
  derive(P, S) { },
  draw(g, P, S) {
    const tri = S.shape === 'tri', base = tri ? [P.A, P.B, P.C] : Q4(P), method = tri ? 'tri' : S.method === 'naive' ? 'naive' : 'rot';
    const info = G.tiling(base, method, 1), L1 = G.norm(info.v1), L2 = G.norm(info.v2);
    S._thin = Math.min(L1, L2) < 24 || Math.abs(G.cross(info.v1, info.v2)) < 400 || (!tri && G.classify(base).kind === 'degenerate');
    if (S._thin) { Gx.outline(g, base, 'n', 2.4); Gx.txt(g, [300, 200], 'This shape is too thin to tile on the board. Drag the points apart.', 'c', 0, 0, 15); S._cov = null; return; }
    const N = clamp(Math.ceil(520 / Math.min(L1, L2)) + 1, 3, 8), T = G.tiling(base, method, N), c0 = G.cen(...base);
    const inView = t => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of t.poly) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); } return x1 > -10 && x0 < 610 && y1 > -10 && y0 < 410; };
    const vis = T.tiles.filter(inView).map(t => ({ t, d: G.d(G.cen(...t.poly), c0) })).sort((a, b) => a.d - b.d).map(x => x.t);
    const shown = vis.slice(0, S.shown), cls = ['a', 'c'];
    for (const t of shown) { g.append(s('polygon', { points: t.poly.map(p => p.join(',')).join(' '), style: `fill:${colOf(method === 'naive' ? 'a' : cls[t.t])};fill-opacity:${t === shown[0] ? .34 : .16};stroke:var(--ink3);stroke-width:1.1;stroke-linejoin:round` })); }
    if (!tri && S.method === 'var') for (const t of shown) { const V = G.varignon(t.poly); g.append(s('polygon', { points: V.map(p => p.join(',')).join(' '), style: 'fill:var(--c4);fill-opacity:.2;stroke:var(--c4);stroke-width:1.6;stroke-dasharray:4 3' })); }
    if (tri && S.para) { const R = X => [P.B[0] + P.C[0] - X[0], P.B[1] + P.C[1] - X[1]]; Gx.outline(g, [P.A, P.B, R(P.A), P.C], 'd dash', 2.4); }
    Gx.outline(g, base, 'n', 2.6);
    ['A', 'B', 'C', 'D'].slice(0, base.length).forEach((n, i) => Gx.vlabel(g, base[i], n, c0, 24));
    // coverage in a central window
    const cx = c0[0], cy = c0[1], w = 150, hh = 100; const cov = G.coverage(T.tiles, [cx - w, cy - hh, cx + w, cy + hh], 56, 38); S._cov = cov; S._shown = shown.length;
  },
  read(P, S) {
    const tri = S.shape === 'tri', base = tri ? [P.A, P.B, P.C] : Q4(P);
    if (S._thin || !S._cov) return [['Status', 'Shape too thin', 'bad']];
    const cv = S._cov, an = tri ? G.interior(base) : G.classify(base).angles, ok = cv.gap < .6 && cv.over < .6;
    return [['Tile', tri ? 'Triangle' : KIND_TXT[G.classify(base).kind].split(' (')[0] + ' quadrilateral'], ['Method', tri ? 'Two triangles = parallelogram' : { rot: 'Half-turns about side midpoints', var: 'Half-turns (with Varignon grid)', naive: 'Plain translation' }[S.method]], ['Copies drawn', String(S._shown)],
      ['Gaps (centre of pattern)', fmt(cv.gap, 1) + ' %', cv.gap < .6 ? 'good' : 'bad'], ['Overlaps (centre of pattern)', fmt(cv.over, 1) + ' %', cv.over < .6 ? 'good' : 'bad'],
      [tri ? 'Three angles' : 'Four angles meeting at a point', an.map(a => Math.round(a) + '°').join(' + ') + ' = ' + Math.round(an.reduce((a, b) => a + b, 0)) + '°'], ['Verdict', ok ? 'Tiles the plane' : 'Does not tile', ok ? 'good' : 'bad']];
  },
  verdict(P, S) {
    if (S._thin || !S._cov) return { text: 'Drag the points apart so the tile is not flat.', cls: 'info' }; const cv = S._cov, ok = cv.gap < .6 && cv.over < .6, tri = S.shape === 'tri';
    if (!tri && G.classify(Q4(P)).kind === 'selfint') return { text: 'A self-intersecting figure is not an ordinary quadrilateral, and the chapter’s tiling result is only for ordinary ones.', cls: 'bad' };
    if (ok) return { text: 'No gaps and no overlaps found (checked at about 2000 sample points). ' + (tri ? 'Two triangles make a parallelogram, which tiles.' : S.method === 'naive' ? 'This shape is a parallelogram, so plain translation works.' : 'Half-turns about the midpoints of the sides tile the plane, even for a dent.'), cls: 'ok' };
    return { text: 'Gaps ' + fmt(cv.gap, 1) + '%, overlaps ' + fmt(cv.over, 1) + '%. Plain translation of a non-parallelogram does not tile. Switch to Method 1.', cls: 'bad' };
  },
  challenges: [
    { id: 'c1', title: 'A dent that tiles', text: 'With Method 1, make a **non-convex** quadrilateral and confirm that it still tiles.', test: (P, S) => S.shape === 'quad' && S.method !== 'naive' && G.classify(Q4(P)).kind === 'nonconvex' && S._cov && S._cov.gap < .6 && S._cov.over < .6, hint: 'Use the Dart preset, or drag one vertex inside the triangle of the others.' },
    { id: 'c2', title: 'Plain translation works only sometimes', text: 'With **Plain translation**, find a quadrilateral that tiles with no gaps. What shape is it?', test: (P, S) => S.shape === 'quad' && S.method === 'naive' && S._cov && S._cov.gap < .6 && S._cov.over < .6 && G.conditions(Q4(P)).isPar, hint: 'Only a parallelogram works. Start from the Parallelogram preset.' },
    { id: 'c3', title: 'Plain translation fails', text: 'With **Plain translation**, make a quadrilateral that leaves more than **8%** gaps or overlaps.', test: (P, S) => S.shape === 'quad' && S.method === 'naive' && S._cov && S._cov.gap + S._cov.over > 8, hint: 'Drag the vertices to a very irregular shape.' },
    { id: 'c4', title: 'Tile with a triangle', text: 'Switch to **Triangle** and confirm it tiles (End-of-chapter Q1).', test: (P, S) => S.shape === 'tri' && S._cov && S._cov.gap < .6 && S._cov.over < .6, hint: 'Turn on “Show the parallelogram made by two triangles”.' }],
  exp: { prompt: 'Record at least six combinations: different shapes (include a dart) with **Method 1** and with **Plain translation**. When are there gaps?', snap: (P, S) => { const tri = S.shape === 'tri'; return [tri ? 'Triangle' : G.shapeName(Q4(P)), tri ? 'Half-turn' : { rot: 'Method 1', var: 'Method 2', naive: 'Translation' }[S.method], S._cov ? fmt(S._cov.gap, 1) + ' %' : '–', S._cov ? fmt(S._cov.over, 1) + ' %' : '–']; } },
  expCols: ['Shape', 'Method', 'Gaps', 'Overlaps'],
  expSummary(rows) { if (rows.length < 4) return ''; const m1 = rows.filter(r => r[1] !== 'Translation'), tr = rows.filter(r => r[1] === 'Translation'); const z = r => parseFloat(r[2]) < .6 && parseFloat(r[3]) < .6; return 'Half-turn methods tiled in **' + m1.filter(z).length + ' of ' + m1.length + '** records. Plain translation tiled in **' + tr.filter(z).length + ' of ' + tr.length + '**' + (tr.filter(z).length ? ' (only parallelograms).' : '.'); },
  explain: [['p', 'Around any point of a tiling the angles must add up to 360°, and the four angles of a quadrilateral also add up to 360°, so four copies fit around a point, using each angle once. Method 1 places a copy by a half-turn about the midpoint of each side. Two half-turns about neighbouring midpoints P and Q combine to a translation by 2PQ, which equals the diagonal vector AC (Midpoint Theorem), so the pattern repeats along AC and BD.'], ['p', 'Method 2: each copy’s Varignon parallelogram is a grid cell, and the dashed cells in the lab line up as a grid. Plain translation by the side vectors AB and AD only fits when opposite sides are parallel and equal, that is, for a parallelogram. The readouts are computed by sampling points, not by assuming the result.']], thm: ['t9', 't4']
};
