'use strict';
/* Pure geometry helpers. Points are [x, y] arrays. No DOM access. */
const G = (() => {
  const d = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const addv = (p, q) => [p[0] + q[0], p[1] + q[1]];
  const mul = (p, k) => [p[0] * k, p[1] * k];
  const dot = (p, q) => p[0] * q[0] + p[1] * q[1];
  const cross = (p, q) => p[0] * q[1] - p[1] * q[0];
  const norm = p => Math.hypot(p[0], p[1]);
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const cen = (...ps) => [ps.reduce((a, p) => a + p[0], 0) / ps.length, ps.reduce((a, p) => a + p[1], 0) / ps.length];
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const deg = r => r * 180 / Math.PI;
  const angBetween = (u, v) => { const n = norm(u) * norm(v); return n < 1e-12 ? 0 : deg(Math.acos(cl(dot(u, v) / n, -1, 1))); };
  const lineAng = u => ((deg(Math.atan2(u[1], u[0])) % 180) + 180) % 180;
  const parDiff = (u, v) => { const a = Math.abs(lineAng(u) - lineAng(v)); return Math.min(a, 180 - a); }; // 0..90 degrees between two lines
  const area2 = poly => { let a = 0; for (let i = 0; i < poly.length; i++) a += cross(poly[i], poly[(i + 1) % poly.length]); return a; };
  const area = poly => Math.abs(area2(poly)) / 2;
  const orient = (a, b, c) => cross(sub(b, a), sub(c, a));
  const segCross = (p1, p2, p3, p4) => {
    const o1 = orient(p1, p2, p3), o2 = orient(p1, p2, p4), o3 = orient(p3, p4, p1), o4 = orient(p3, p4, p2);
    return o1 * o2 < 0 && o3 * o4 < 0;
  };
  const lineInter = (p1, p2, p3, p4) => {
    const r = sub(p2, p1), q = sub(p4, p3), den = cross(r, q);
    if (Math.abs(den) < 1e-9) return null;
    const t = cross(sub(p3, p1), q) / den;
    return [p1[0] + r[0] * t, p1[1] + r[1] * t];
  };
  const interior = poly => {
    const n = poly.length, sg = Math.sign(area2(poly));
    return poly.map((v, i) => {
      const p = poly[(i + n - 1) % n], q = poly[(i + 1) % n];
      const a = angBetween(sub(p, v), sub(q, v)), turn = cross(sub(v, p), sub(q, v));
      return turn * sg < 0 ? 360 - a : a;
    });
  };
  const rawAngles = poly => poly.map((v, i) => { const n = poly.length; return angBetween(sub(poly[(i + n - 1) % n], v), sub(poly[(i + 1) % n], v)); });
  const collinear = (a, b, c) => Math.abs(orient(a, b, c)) < 0.012 * Math.max(1e-9, d(a, b) * d(a, c)) || d(a, b) < 1e-6 || d(a, c) < 1e-6;

  /* Classify four points taken in order A, B, C, D. */
  function classify(P) {
    const [A, B, C, D] = P;
    const base = { diagInt: segCross(A, C, B, D), reflex: -1 };
    if (collinear(A, B, C) || collinear(A, B, D) || collinear(A, C, D) || collinear(B, C, D))
      return Object.assign(base, { kind: 'degenerate', angles: rawAngles(P) });
    if (segCross(A, B, C, D) || segCross(B, C, D, A))
      return Object.assign(base, { kind: 'selfint', angles: rawAngles(P) });
    const sg = [0, 1, 2, 3].map(i => Math.sign(cross(sub(P[i], P[(i + 3) % 4]), sub(P[(i + 1) % 4], P[i]))));
    const pos = sg.filter(x => x > 0).length;
    if (pos === 4 || pos === 0) return Object.assign(base, { kind: 'convex', angles: interior(P) });
    const major = pos > 2 ? 1 : -1;
    return Object.assign(base, { kind: 'nonconvex', reflex: sg.findIndex(x => x !== major), angles: interior(P) });
  }

  /* Live condition tests with tolerances (used by the labs). */
  function conditions(P, tol) {
    const T = Object.assign({ par: 1.3, side: 0.018, ang: 1.6, diag: 0.018 }, tol || {});
    const [A, B, C, D] = P, cls = classify(P);
    const AB = d(A, B), BC = d(B, C), CD = d(C, D), DA = d(D, A), AC = d(A, C), BD = d(B, D);
    const eq = (x, y) => Math.abs(x - y) / Math.max(1e-9, (x + y) / 2) < T.side;
    const an = cls.angles;
    const parABCD = parDiff(sub(B, A), sub(C, D)) < T.par, parADBC = parDiff(sub(D, A), sub(C, B)) < T.par;
    const dm = d(mid(A, C), mid(B, D)) / Math.max(1e-9, (AC + BD) / 2);
    const perp = Math.abs(angBetween(sub(C, A), sub(D, B)) - 90) < T.ang;
    const c = {
      kind: cls.kind, simple: cls.kind === 'convex' || cls.kind === 'nonconvex',
      oppSides: eq(AB, CD) && eq(BC, DA), onePairSides: eq(AB, CD) || eq(BC, DA),
      oppAngles: Math.abs(an[0] - an[2]) < T.ang && Math.abs(an[1] - an[3]) < T.ang,
      onePairAngles: Math.abs(an[0] - an[2]) < T.ang || Math.abs(an[1] - an[3]) < T.ang,
      diagBisect: dm < T.diag, parBoth: parABCD && parADBC, parOne: parABCD || parADBC,
      eqPar: (parABCD && eq(AB, CD)) || (parADBC && eq(BC, DA)),
      diagEq: eq(AC, BD), diagPerp: perp, sides: [AB, BC, CD, DA], diags: [AC, BD], angles: an
    };
    c.isPar = c.simple && c.parBoth;
    return c;
  }
  function shapeName(P) {
    const c = conditions(P), cls = c.kind;
    if (cls === 'degenerate') return 'Not a quadrilateral (three points are in a line)';
    if (cls === 'selfint') return c.oppSides ? 'Self-intersecting (anti-parallelogram)' : 'Self-intersecting quadrilateral';
    const [AB, BC, CD, DA] = c.sides, eq = (x, y) => Math.abs(x - y) / ((x + y) / 2) < 0.018;
    const right = c.angles.every(a => Math.abs(a - 90) < 1.6);
    const kite = (eq(AB, DA) && eq(BC, CD)) || (eq(AB, BC) && eq(CD, DA));
    if (cls === 'nonconvex') return kite ? 'Non-convex kite (arrowhead / dart)' : 'Non-convex quadrilateral';
    if (c.parBoth) {
      const allEq = eq(AB, BC) && eq(BC, CD) && eq(CD, DA);
      if (allEq && right) return 'Square'; if (right) return 'Rectangle'; if (allEq) return 'Rhombus'; return 'Parallelogram';
    }
    if (c.parOne) return (eq(c.sides[1], c.sides[3]) || eq(AB, CD)) && c.diagEq ? 'Isosceles trapezium' : 'Trapezium';
    if (kite) return 'Kite';
    return 'General convex quadrilateral';
  }

  /* point in polygon (even-odd), works for non-convex polygons */
  function inPoly(pt, poly) {
    let ins = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) ins = !ins;
    }
    return ins;
  }

  /* Tilings. method: 'rot' (half-turns about edge midpoints, also Methods 2 and 3), 'naive' (translation by two sides), 'tri' (triangle). */
  function tiling(Q, method, N) {
    const out = [];
    let v1, v2, R;
    if (method === 'tri') { const [A, B, C] = Q; v1 = sub(B, A); v2 = sub(C, A); R = X => [B[0] + C[0] - X[0], B[1] + C[1] - X[1]]; }
    else if (method === 'naive') { const [A, B, , D] = Q; v1 = sub(B, A); v2 = sub(D, A); R = null; }
    else { const [A, B, C, D] = Q; v1 = sub(C, A); v2 = sub(D, B); R = X => [A[0] + B[0] - X[0], A[1] + B[1] - X[1]]; }
    const base0 = Q, base1 = R ? Q.map(R) : null;
    for (let m = -N; m <= N; m++) for (let n = -N; n <= N; n++) {
      const off = [m * v1[0] + n * v2[0], m * v1[1] + n * v2[1]];
      out.push({ poly: base0.map(p => [p[0] + off[0], p[1] + off[1]]), t: 0, m, n });
      if (base1) out.push({ poly: base1.map(p => [p[0] + off[0], p[1] + off[1]]), t: 1, m, n });
    }
    return { tiles: out, v1, v2 };
  }
  /* sample a window with a jittered-free irrational grid; report % of points with 0 tiles (gaps) and 2+ tiles (overlaps) */
  function coverage(tiles, win, nx, ny) {
    const [x0, y0, x1, y1] = win; let gap = 0, over = 0, tot = 0;
    const boxes = tiles.map(t => { let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (const p of t.poly) { a = Math.min(a, p[0]); b = Math.min(b, p[1]); c = Math.max(c, p[0]); e = Math.max(e, p[1]); } return [a, b, c, e]; });
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const pt = [x0 + (i + 0.4142) / nx * (x1 - x0), y0 + (j + 0.7321) / ny * (y1 - y0)];
      let c = 0;
      for (let k = 0; k < tiles.length; k++) { const bx = boxes[k]; if (pt[0] < bx[0] || pt[0] > bx[2] || pt[1] < bx[1] || pt[1] > bx[3]) continue; if (inPoly(pt, tiles[k].poly)) c++; }
      tot++; if (c === 0) gap++; else if (c > 1) over++;
    }
    return { gap: 100 * gap / tot, over: 100 * over / tot, n: tot };
  }
  /* Varignon parallelogram of four points */
  const varignon = P => [mid(P[0], P[1]), mid(P[1], P[2]), mid(P[2], P[3]), mid(P[3], P[0])];
  const centroid3 = (A, B, C) => cen(A, B, C);
  return { d, sub, addv, mul, dot, cross, norm, mid, cen, lerp, angBetween, lineAng, parDiff, area2, area, orient, segCross, lineInter, interior, rawAngles, classify, conditions, shapeName, inPoly, tiling, coverage, varignon, centroid3, deg };
})();
