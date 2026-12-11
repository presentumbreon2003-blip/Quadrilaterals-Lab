'use strict';
/* Learning logic: attempts, mastery, recommendations, spaced repetition, search, daily question. Works on St.s. */
const TOPIC_UNIT = { def: 'u1', par: 'u2', conv: 'u2', mid: 'u3', med: 'u4', var: 'u5', til: 'u6' };
const exHash = e => 'exercises-' + e.s.replace('.', 'p') + '-' + e.q;
const INTERVALS = [0, 1, 3, 7, 14, 30];
const L = {
  today: () => dayKey(),
  /* streak counts days with real activity (an attempt, a lesson, a lab action) */
  bump() {
    const s = St.s, t = dayKey(), y = dayKey(Date.now() - 864e5);
    if (s.streak.last === t) return;
    s.streak.n = s.streak.last === y ? s.streak.n + 1 : 1; s.streak.last = t;
  },
  record(q, res, o) {
    o = o || {}; const s = St.s;
    s.att.push({ t: Date.now(), q: q.id, top: q.top, d: q.d, sc: Math.round((res.score == null ? (res.ok ? 1 : 0) : res.score) * 100) / 100, ok: res.ok ? 1 : 0, mode: o.mode || 'practice', sec: Math.round(o.sec || 0), hints: o.hints || 0, self: res.self ? 1 : 0 });
    const m = s.mistakes[q.id];
    if (!res.ok) s.mistakes[q.id] = { n: (m ? m.n : 0) + 1, last: Date.now(), res: 0, note: m ? m.note : '' };
    else if (m && !m.res && (o.mode === 'practice' || o.mode === 'mistakes' || o.mode === 'guided' || o.mode === 'daily')) { m.res = 1; m.last = Date.now(); }
    L.bump(); St.touch();
  },
  stats() {
    const out = {}; for (const k in TOPICS) out[k] = { n: 0, w: 0, wsum: 0, ok: 0, hi: 0, byD: { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0] } };
    const recent = {}; // keep last 40 attempts per topic
    for (const a of St.s.att) { if (!out[a.top] || a.mode === 'discover') continue; (recent[a.top] = recent[a.top] || []).push(a); }
    for (const k in recent) {
      const arr = recent[k].slice(-40), o = out[k];
      for (const a of arr) {
        const eff = a.sc * (a.hints > 0 ? 0.7 : 1), w = a.d; o.n++; o.w += eff * w; o.wsum += w; o.ok += a.sc >= 0.75 ? 1 : 0;
        o.byD[a.d][0] += a.sc >= 0.75 ? 1 : 0; o.byD[a.d][1]++; if (a.d >= 3 && a.sc >= 0.75 && !a.hints) o.hi++;
      }
    }
    for (const k in out) { const o = out[k]; o.acc = o.wsum ? o.w / o.wsum : 0; o.level = L.level(o); o.total = St.s.att.filter(a => a.top === k).length; }
    return out;
  },
  level(o) {
    if (!o.n) return { k: 0, name: 'Not started', cls: '' };
    if (o.n < 5) return { k: 1, name: 'Getting started', cls: '' };
    if (o.acc < 0.5) return { k: 2, name: 'Needs work', cls: 'bad' };
    if (o.acc < 0.75) return { k: 3, name: 'Developing', cls: 'warn' };
    if (o.acc >= 0.9 && o.n >= 10 && o.hi >= 3) return { k: 5, name: 'Mastered', cls: 'ok' };
    return { k: 4, name: 'Strong', cls: 'ok' };
  },
  levelWhy(top, o) {
    if (!o.n) return 'No questions attempted yet.';
    const need = []; if (o.n < 5) need.push('at least 5 attempts (you have ' + o.n + ')');
    if (o.n >= 5 && o.level.k === 4) { if (o.n < 10) need.push('10 attempts (' + o.n + ' so far)'); if (o.hi < 3) need.push('3 correct unaided answers at level 3 or 4 (' + o.hi + ' so far)'); if (o.acc < 0.9) need.push('difficulty-weighted accuracy of 90% (now ' + Math.round(o.acc * 100) + '%)'); }
    return 'Weighted accuracy ' + Math.round(o.acc * 100) + '% over ' + o.n + ' recent attempts.' + (need.length ? ' For “Mastered” you need ' + need.join(', ') + '.' : '');
  },
  unitsDone() { return UNITS.filter(u => St.s.prog[u.id] && St.s.prog[u.id].done).length; },
  openMistakes() { return Object.keys(St.s.mistakes).filter(k => !St.s.mistakes[k].res && getQ(k)); },
  dueCards() { const t = dayKey(); return CARDS.filter(c => { const f = St.s.fc[c.id]; return !f || f.due <= t; }); },
  gradeCard(id, good) {
    const f = St.s.fc[id] || { box: 0, n: 0 }; f.n++; f.box = good ? Math.min(5, f.box + 1) : 0;
    f.due = dayKey(Date.now() + INTERVALS[f.box] * 864e5); f.last = dayKey(); St.s.fc[id] = f; L.bump(); St.touch(); return f;
  },
  dueRevs() { const t = dayKey(); return Object.entries(St.s.revs).filter(([k, v]) => v.due <= t).map(([k, v]) => Object.assign({ key: k }, v)); },
  addRev(key, label, route, days) { St.s.revs[key] = { label, route, due: dayKey(Date.now() + days * 864e5), set: dayKey() }; St.touch(); },
  completeUnit(id, on) {
    const u = UNITS.find(x => x.id === id); const p = St.s.prog[id] = St.s.prog[id] || { checks: {} };
    p.done = !!on; p.ts = Date.now(); if (on) { L.bump(); L.addRev('unit-' + id, 'Revise ' + u.n + ' ' + u.title, 'learn-' + id, 3); } else delete St.s.revs['unit-' + id];
    St.touch();
  },
  recs() {
    const s = St.s, st = L.stats(), out = []; const att = s.att.length;
    if (!att && !L.unitsDone() && !Object.keys(s.labs).length) return [{ k: 'start', msg: 'Nothing recorded yet. Begin with the opening unit, then try a lab.', route: 'learn-u0', label: 'Start unit 12.0' }];
    const weak = Object.entries(st).filter(([k, o]) => o.n >= 3 && o.acc < 0.6).sort((a, b) => a[1].acc - b[1].acc);
    for (const [k, o] of weak.slice(0, 2)) out.push({ k: 'weak', msg: TOPICS[k] + ': weighted accuracy is ' + Math.round(o.acc * 100) + '% over ' + o.n + ' attempts. Revisit the lesson, then practise again.', route: 'learn-' + TOPIC_UNIT[k], label: 'Review lesson', route2: 'practice-' + k, label2: 'Practise' });
    const thin = Object.entries(st).filter(([k, o]) => o.n < 5 && o.n > 0);
    for (const [k, o] of thin.slice(0, 1)) out.push({ k: 'thin', msg: 'Only ' + o.n + ' attempt' + (o.n > 1 ? 's' : '') + ' on ' + TOPICS[k] + ', which is not enough to judge how you are doing. Try a few more.', route: 'practice-' + k, label: 'Practise' });
    const open = L.openMistakes().length; if (open) out.push({ k: 'mist', msg: 'You have ' + open + ' question' + (open > 1 ? 's' : '') + ' in your mistake notebook that you have not yet answered correctly.', route: 'mistakes', label: 'Open notebook' });
    const due = L.dueCards().length; if (due && (s.fc && Object.keys(s.fc).length || att)) out.push({ k: 'cards', msg: due + ' flashcard' + (due > 1 ? 's are' : ' is') + ' due for review.', route: 'revise', label: 'Review cards' });
    const dr = L.dueRevs(); if (dr.length) out.push({ k: 'rev', msg: 'Revision due: ' + dr.map(r => r.label).slice(0, 2).join('; ') + '.', route: dr[0].route, label: 'Revise now' });
    const nextU = UNITS.find(u => !(s.prog[u.id] && s.prog[u.id].done)); if (nextU && L.unitsDone() < UNITS.length) out.push({ k: 'next', msg: 'Next unfinished unit: ' + nextU.n + ' ' + nextU.title + '.', route: 'learn-' + nextU.id, label: 'Continue' });
    const untried = Object.keys(LABS).filter(k => !s.labs[k]); if (untried.length && out.length < 4) out.push({ k: 'lab', msg: 'You have not opened the ' + LABS[untried[0]].name + ' yet.', route: 'lab-' + untried[0], label: 'Open lab' });
    const strong = Object.entries(st).filter(([k, o]) => o.level.k >= 4); if (strong.length && out.length < 4) out.push({ k: 'strong', msg: 'Solid on ' + strong.map(([k]) => TOPICS[k]).join(', ') + '. Try advanced challenges to stretch yourself.', route: 'challenge', label: 'Advanced challenges' });
    return out.slice(0, 5);
  },
  /* pick a practice question */
  pickQ(f) {
    f = f || {}; const seen = {}; for (const a of St.s.att.slice(-200)) seen[a.q] = (seen[a.q] || 0) + 1;
    const excl = new Set(f.exclude || []);
    const fits = q => q && (!f.top || q.top === f.top) && (!f.d || q.d === f.d) && (!f.types || f.types.includes(q.t)) && !excl.has(q.id) && (!f.maxD || q.d <= f.maxD) && (!f.minD || q.d >= f.minD);
    let pool = QB.filter(fits);
    const tryGen = () => { const ks = GENKEYS.filter(k => !f.top || genQ(k, 1).top === f.top); if (!ks.length) return null; for (let i = 0; i < 8; i++) { const q = genQ(pick(ks), Math.floor(Math.random() * 1e6)); if (fits(q)) return q; } return null; };
    if (f.proof) { const ids = allOrderIds().map(getQ).filter(fits); if (ids.length) return pick(ids); }
    const useGen = Math.random() < 0.3 || !pool.length; if (useGen) { const g = tryGen(); if (g) return g; }
    if (!pool.length) return null;
    const unseen = pool.filter(q => !seen[q.id]); const base = unseen.length ? unseen : pool.sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0)).slice(0, Math.max(4, Math.floor(pool.length / 3)));
    return pick(base);
  },
  daily() {
    const k = dayKey(); const pool = QB.filter(q => ['mcq', 'num', 'tf'].includes(q.t) && q.d <= 3);
    return pool[hashStr('daily' + k) % pool.length];
  },
  /* ---- search ---- */
  _idx: null,
  strip(s) { return String(s).replace(/[`*]/g, '').replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1'); },
  index() {
    if (L._idx) return L._idx; const ix = [];
    for (const u of UNITS) {
      const parts = [u.sub, ...(u.goals || [])];
      for (const b of u.blocks) { if (b[0] === 'p' || b[0] === 'h' || b[0] === 'obs' || b[0] === 'mis' || b[0] === 'why') parts.push(b[1]); else if (b[0] === 'def' || b[0] === 'thm' || b[0] === 'ex' || b[0] === 'think') parts.push(b[1] + ' ' + (b[2] || '')); else if (b[0] === 'list') parts.push(b[1].join(' ')); }
      ix.push({ type: 'Lesson', title: u.n + ' ' + u.title, text: L.strip(parts.join(' ')), route: 'learn-' + u.id });
    }
    for (const t of THMS) ix.push({ type: 'Theorem', title: 'Theorem ' + t.n + ': ' + t.title, text: L.strip([t.ifthen, t.converse, t.idea, ...t.parts.map(p => p.title + ' ' + p.given + ' ' + p.prove + ' ' + p.steps.map(s => s.t + ' ' + s.r).join(' '))].join(' ')), route: 'thm-' + t.id });
    for (const g of GLOSS) ix.push({ type: 'Glossary', title: g.t, text: L.strip(g.d), route: 'glossary' });
    for (const c of CARDS) ix.push({ type: 'Flashcard', title: c.f, text: L.strip(c.b), route: 'revise' });
    for (const e of EXG) ix.push({ type: 'Textbook exercise', title: 'Exercise ' + e.s + ' Q' + e.q, text: L.strip(e.t + ' ' + e.a), route: exHash(e) });
    for (const q of QB) ix.push({ type: 'Question', title: L.strip(q.q).slice(0, 90), text: L.strip(q.q + ' ' + (q.e || '')), route: 'practice-' + q.top, qid: q.id });
    ix.forEach(e => { e.tl = e.title.toLowerCase(); e.xl = e.text.toLowerCase(); });
    return (L._idx = ix);
  },
  search(qs) {
    const terms = qs.toLowerCase().split(/[^a-z0-9∠△°∥]+/).filter(x => x.length > 1 || /[∠△∥]/.test(x)); if (!terms.length) return [];
    const res = [];
    for (const e of L.index()) {
      let sc = 0, hit = 0;
      for (const t of terms) { let h1 = e.tl.includes(t), h2 = 0, i = -1, c = 0; while ((i = e.xl.indexOf(t, i + 1)) >= 0 && c < 4) { c++; } h2 = c; if (h1 || h2) hit++; sc += (h1 ? 6 : 0) + h2; }
      if (hit === terms.length) { if (e.tl.includes(qs.toLowerCase())) sc += 10; res.push({ e, sc }); }
    }
    return res.sort((a, b) => b.sc - a.sc).slice(0, 40).map(r => r.e);
  },
  snippet(e, qs) {
    const t = e.text, low = e.xl; const w = qs.toLowerCase().split(/\s+/).filter(Boolean)[0] || ''; let i = low.indexOf(w); if (i < 0) i = 0;
    const a = Math.max(0, i - 50); return (a ? '…' : '') + t.slice(a, a + 160) + (a + 160 < t.length ? '…' : '');
  },
  attemptsCSV() { const rows = [['date', 'question', 'topic', 'level', 'score', 'mode', 'seconds', 'hints']]; for (const a of St.s.att) rows.push([new Date(a.t).toISOString(), a.q, a.top, a.d, a.sc, a.mode, a.sec, a.hints]); return rows.map(r => r.join(',')).join('\n'); },
  examsCSV() { const rows = [['date', 'type', 'title', 'score', 'max', 'percent', 'seconds']]; for (const e of St.s.exams) rows.push([new Date(e.ts).toISOString(), e.type, '"' + e.title + '"', e.score, e.max, pct(e.score, e.max), e.secs]); return rows.map(r => r.join(',')).join('\n'); },
  addTime(sec) { const k = dayKey(); St.s.time[k] = (St.s.time[k] || 0) + sec; St.touch(); },
  noteLab(id, what) { const l = St.s.labs[id] = St.s.labs[id] || { opens: 0, ch: {} }; if (what === 'open') l.opens++; l.last = Date.now(); L.bump(); St.touch(); },
  bookmark(kind, id) { const b = St.s.bm[kind]; if (b[id]) delete b[id]; else b[id] = Date.now(); St.touch(); return !!b[id]; },
  isBm(kind, id) { return !!St.s.bm[kind][id]; }
};
