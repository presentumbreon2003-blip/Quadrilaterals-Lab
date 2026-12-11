'use strict';
/* Exam centre: quick, topic, chapter and CBSE-style mock tests with timer, report and history. */
let EXAM = null;
const EXAM_KINDS = {
  quick: { title: 'Quick test', spec: [[1, 5], [2, 3]], min: 10 },
  topic: { title: 'Topic test', spec: [[1, 6], [2, 3], [3, 1]], min: 15 },
  chapter: { title: 'Chapter test', spec: [[1, 10], [2, 6], [3, 3], [4, 1]], min: 30 },
  mock: { title: 'CBSE-style mock test', spec: [[1, 10], [2, 5], [3, 4], [4, 2]], min: 60 }
};
function buildExam(type, top) {
  const K = EXAM_KINDS[type], used = new Set(), qs = [];
  for (const [m, n] of K.spec) {
    let pool = shuffle(QB.filter(q => (q.m || 1) === m && !used.has(q.id) && (!top || q.top === top)));
    if (pool.length < n && top) pool = pool.concat(shuffle(QB.filter(q => (q.m || 1) === m && !used.has(q.id) && q.top !== top)));
    pool.slice(0, n).forEach(q => { used.add(q.id); qs.push(q); });
  }
  const title = K.title + (top ? ': ' + TOPICS[top] : '');
  return { type, top: top || '', title, qs, resp: qs.map(() => null), flag: qs.map(() => false), cur: 0, start: Date.now(), limit: K.min * 60, endAt: Date.now() + K.min * 60000, max: sum(qs.map(q => q.m || 1)) };
}
function sectionOf(m) { return m === 1 ? 'Section A · 1 mark' : m === 2 ? 'Section B · 2 marks' : m === 3 ? 'Section C · 3 marks' : 'Section D · 4 marks'; }
R.routes.exams = function () {
  const wrap = h('div', { class: 'stack' }, pageHead('Exam centre', 'Tests', 'Timed tests with no hints and no feedback until you submit, like a real paper.'));
  if (EXAM && !EXAM.submitted) wrap.append(h('div', { class: 'fb info' }, h('b', null, 'A test is in progress: '), EXAM.title + '. ', h('button', { class: 'link', onclick: () => R.go('exam-run') }, 'Resume')));
  const sel = h('select', { 'aria-label': 'Topic for the topic test', style: { maxWidth: '16rem' } }, Object.entries(TOPICS).map(([k, l]) => h('option', { value: k }, l)));
  const card = (k, desc, extra) => { const K = EXAM_KINDS[k], marks = sum(K.spec.map(([m, n]) => m * n)), nq = sum(K.spec.map(x => x[1])); return h('div', { class: 'card' }, h('h3', null, K.title), h('div', { class: 'row' }, h('span', { class: 'chip' }, nq + ' questions'), h('span', { class: 'chip' }, marks + ' marks'), h('span', { class: 'chip' }, K.min + ' min')), P(desc, 'muted'), extra || null, h('button', { class: 'btn primary', onclick: () => R.go('exam-' + (k === 'topic' ? 'topic-' + sel.value : k)) }, 'Start')); };
  wrap.append(h('div', { class: 'grid g2' }, card('quick', 'A short mixed check of the whole chapter.'), card('topic', 'Questions from one topic only.', sel), card('chapter', 'Longer mixed paper covering every topic.'), card('mock', 'Pattern of 10 one-mark, 5 two-mark, 4 three-mark and 2 four-mark questions, as in a 40-mark school paper. It is modelled on the usual CBSE pattern, not an actual board paper.')));
  const ex = St.s.exams;
  if (!ex.length) wrap.append(empty('No tests taken yet. Your scores will be saved here.'));
  else {
    const hist = h('div', { class: 'card' }, h('h3', null, 'History'));
    if (ex.length >= 2) { const pts = ex.slice(-12), W = 320, H = 70, bw = W / pts.length; hist.append(h('div', { class: 'scroll-x' }, s('svg', { viewBox: `0 0 ${W} ${H + 16}`, width: W, role: 'img', 'aria-label': 'Percentage score of recent tests' }, pts.map((e, i) => { const p = pct(e.score, e.max), bh = Math.max(2, p / 100 * H); return s('g', null, s('rect', { x: i * bw + 4, y: H - bh, width: bw - 8, height: bh, rx: 3, style: 'fill:var(--accent)' }), s('text', { x: i * bw + bw / 2, y: H + 12, 'text-anchor': 'middle', style: 'font-size:10px;fill:var(--ink3);font-family:var(--f-ui)', text: p + '%' })); })))); }
    hist.append(h('ul', { class: 'list' }, ex.map((e, i) => [e, i]).reverse().map(([e, i]) => h('li', null, h('div', null, h('button', { class: 'link', onclick: () => R.go('exam-report-' + i) }, e.title), h('div', { class: 'tiny faint' }, new Date(e.ts).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ' · ' + dur(e.secs))), h('span', { class: 'chip ' + (pct(e.score, e.max) >= 75 ? 'ok' : pct(e.score, e.max) >= 50 ? 'warn' : 'bad') }, e.score + ' / ' + e.max)))));
    wrap.append(hist);
  }
  return wrap;
};
R.routes.exam = function (arg) {
  if (arg.startsWith('report-')) return examReport(+arg.slice(7));
  if (arg === 'run') return EXAM && !EXAM.submitted ? examRun() : (EXAM && EXAM.submitted && EXAM.saved != null ? examReport(EXAM.saved) : empty('No test in progress.', h('button', { class: 'btn', onclick: () => R.go('exams') }, 'Tests')));
  const [type, top] = [arg.split('-')[0], arg.split('-')[1]];
  if (!EXAM_KINDS[type]) return empty('Unknown test.', h('button', { class: 'btn', onclick: () => R.go('exams') }, 'Tests'));
  const go = () => { EXAM = buildExam(type, top && TOPICS[top] ? top : ''); L.bump(); R.go('exam-run'); };
  if (EXAM && !EXAM.submitted) { const w = h('div', { class: 'stack' }, h('div', { class: 'card' }, h('h3', null, 'A test is already in progress'), P('Starting a new one will discard it.', 'muted'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => R.go('exam-run') }, 'Resume it'), h('button', { class: 'btn danger', onclick: go }, 'Discard and start new')))); return w; }
  setTimeout(go, 0); return h('div', { class: 'boot' }, 'Preparing your test…');
};
function examRun() {
  const E = EXAM, root = h('div', { class: 'stack' }), qa = h('div'), pal = h('div', { class: 'qgrid', role: 'group', 'aria-label': 'Question palette' }), clk = h('span', { class: 'chip acc tab', 'aria-live': 'off' });
  let iv = 0;
  function tick() { const left = Math.round((E.endAt - Date.now()) / 1000); clk.textContent = clock(left); clk.className = 'chip tab ' + (left < 120 ? 'bad' : 'acc'); if (left <= 0) { clearInterval(iv); submit(true); } }
  function palette() { clear(pal); E.qs.forEach((q, i) => pal.append(h('button', { class: 'qn' + (hasAnswer(q, E.resp[i]) ? ' ans' : '') + (E.flag[i] ? ' flag' : '') + (i === E.cur ? ' cur' : ''), 'aria-label': 'Question ' + (i + 1) + (hasAnswer(q, E.resp[i]) ? ', answered' : '') + (E.flag[i] ? ', flagged' : ''), onclick: () => { E.cur = i; show(); } }, i + 1))); }
  function show() {
    const q = E.qs[E.cur], inp = qInput(q, E.resp[E.cur]); clear(qa); palette();
    inp.onChange = v => { E.resp[E.cur] = v; palette(); };
    qa.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('div', { class: 'eyebrow' }, 'Question ' + (E.cur + 1) + ' of ' + E.qs.length), h('div', { class: 'row' }, h('span', { class: 'chip' }, sectionOf(q.m || 1)), h('span', { class: 'chip' }, TOPICS[q.top]))), h('div', { style: { fontSize: '1.02rem', margin: '.4rem 0' } }, tx(q.q)), inp.el,
      h('div', { class: 'row between', style: { marginTop: '.7rem' } }, h('button', { class: 'btn sm' + (E.flag[E.cur] ? ' on' : ''), onclick: () => { E.flag[E.cur] = !E.flag[E.cur]; show(); } }, E.flag[E.cur] ? 'Flagged for review' : 'Flag for review'), h('div', { class: 'row' }, h('button', { class: 'btn', disabled: E.cur === 0, onclick: () => { E.cur--; show(); } }, 'Previous'), E.cur < E.qs.length - 1 ? h('button', { class: 'btn primary', onclick: () => { E.cur++; show(); } }, 'Next') : h('button', { class: 'btn primary', onclick: () => submit(false) }, 'Review and submit')))));
  }
  async function submit(auto) {
    if (!auto) { const un = E.qs.filter((q, i) => !hasAnswer(q, E.resp[i])).length, fl = E.flag.filter(Boolean).length; const ok = await ask('Submit the test?', (un ? un + ' question' + (un > 1 ? 's are' : ' is') + ' unanswered. ' : 'Every question is answered. ') + (fl ? fl + ' flagged. ' : '') + 'You cannot change answers afterwards.', 'Submit', 'Keep working'); if (!ok) return; }
    clearInterval(iv); finishExam(); R.go('exam-run');
  }
  root.append(h('div', { class: 'row between sticky-h' }, h('div', null, h('b', null, E.title), h('div', { class: 'tiny faint' }, E.max + ' marks · no hints or feedback until you submit')), h('div', { class: 'row' }, clk, h('button', { class: 'btn primary sm', onclick: () => submit(false) }, 'Submit'))), pal, qa);
  show(); tick(); iv = setInterval(tick, 1000); root._cleanup = () => clearInterval(iv); return root;
}
function finishExam() {
  const E = EXAM; if (E.submitted) return; E.submitted = true; const secs = Math.min(E.limit, Math.round((Date.now() - E.start) / 1000)), per = secs / E.qs.length;
  const items = E.qs.map((q, i) => {
    const v = E.resp[i], m = q.m || 1; if (!hasAnswer(q, v)) return { id: q.id, m, sc: 0, un: 1 };
    if (q.t === 'reason') return { id: q.id, m, sc: 0, self: 1, un: 0 };
    const r = checkQ(q, v); L.record(q, { ok: r.ok, score: r.score }, { mode: 'exam', sec: per }); return { id: q.id, m, sc: r.bad ? 0 : r.score, ok: r.ok ? 1 : 0, un: 0 };
  });
  E.items = items; const rec = { ts: Date.now(), type: E.type, title: E.title, top: E.top, secs, max: E.max, items: items.map(x => [x.id, Math.round(x.sc * 100) / 100, x.m, x.un ? 1 : 0, x.self ? 1 : 0]), score: 0 };
  rec.score = scoreOf(rec); St.s.exams.push(rec); E.saved = St.s.exams.length - 1; St.touch();
}
const scoreOf = rec => Math.round(sum(rec.items.map(x => x[1] * x[2])) * 2) / 2;
function examReport(idx) {
  const rec = St.s.exams[idx]; if (!rec) return empty('That report is not available.', h('button', { class: 'btn', onclick: () => R.go('exams') }, 'Tests'));
  const live = EXAM && EXAM.saved === idx ? EXAM : null, root = h('div', { class: 'stack' }), head = h('div', { class: 'card' }), qs = h('div', { class: 'stack' });
  function drawHead() {
    const p = pct(rec.score, rec.max), un = rec.items.filter(x => x[3]).length, selfPending = rec.items.filter(x => x[4] && !(rec.marked && rec.marked[x[0]])).length;
    clear(head); head.append(h('div', { class: 'eyebrow' }, rec.title), h('div', { class: 'kpi' }, h('div', { class: 'n', style: { fontSize: '2.2rem' } }, rec.score + ' / ' + rec.max), h('div', { class: 'l' }, p + '% · time used ' + dur(rec.secs) + ' · ' + un + ' unanswered')), bar(p, 'score'));
    if (selfPending) head.append(h('div', { class: 'fb info', style: { marginTop: '.6rem' } }, selfPending + ' written question' + (selfPending > 1 ? 's' : '') + ' still need your own marking below. Their marks are counted as 0 until you mark them.'));
    const by = {}; rec.items.forEach(x => { const q = getQ(x[0]); if (!q) return; const b = by[q.top] = by[q.top] || [0, 0]; b[0] += x[1] * x[2]; b[1] += x[2]; });
    head.append(h('h4', { style: { marginTop: '.8rem' } }, 'By topic'), tableEl(['Topic', 'Marks', '%'], Object.entries(by).map(([k, v]) => [TOPICS[k], (Math.round(v[0] * 10) / 10) + ' / ' + v[1], pct(v[0], v[1]) + '%'])));
  }
  rec.items.forEach((x, i) => {
    const q = getQ(x[0]); if (!q) return; const frac = x[1], st = x[3] ? ['Skipped', 'warn'] : x[4] && !(rec.marked && rec.marked[x[0]]) ? ['Self-mark', 'acc'] : frac >= 0.999 ? ['Correct', 'ok'] : frac > 0 ? ['Partly', 'warn'] : ['Incorrect', 'bad'];
    const card = h('div', { class: 'card tight' }, h('div', { class: 'row between' }, h('div', { class: 'eyebrow' }, 'Q' + (i + 1) + ' · ' + TOPICS[q.top] + ' · ' + x[2] + (x[2] > 1 ? ' marks' : ' mark')), h('span', { class: 'chip ' + st[1] }, st[0] + (x[3] ? '' : ' · ' + (Math.round(frac * x[2] * 10) / 10) + '/' + x[2]))), h('div', null, tx(q.q)));
    if (live && live.resp[i] != null && q.t !== 'reason' && !x[3]) card.append(h('div', { class: 'small muted' }, 'Your answer: ', tx(respText(q, live.resp[i]))));
    if (q.t === 'reason') {
      const ticks = q.key.map(() => false); if (live && live.resp[i]) card.append(h('div', { class: 'box why' }, h('div', { class: 'bh' }, 'Your answer'), P(String(live.resp[i]))));
      card.append(h('div', { class: 'box why' }, h('div', { class: 'bh' }, 'Model answer'), P(q.model)));
      if (!x[3]) q.key.forEach((k, j) => card.append(h('label', { class: 'cb', style: { margin: '.25rem 0' } }, h('input', { type: 'checkbox', onchange: e => { ticks[j] = e.target.checked; const f = ticks.filter(Boolean).length / q.key.length; rec.items[i][1] = f; rec.marked = rec.marked || {}; const first = !rec.marked[x[0]]; rec.marked[x[0]] = 1; rec.score = scoreOf(rec); if (first) L.record(q, { ok: f >= .75, score: f, self: true }, { mode: 'exam' }); else St.touch(); St.touch(); drawHead(); } }), tx(k))));
      else card.append(P('Skipped.', 'muted'));
    } else card.append(h('div', { class: 'small' }, h('b', null, 'Correct answer: '), tx(answerText(q))), q.e ? h('div', { class: 'small muted' }, tx(q.e)) : null);
    qs.append(card);
  });
  drawHead(); root.append(h('div', { class: 'row between' }, h('button', { class: 'link small', onclick: () => R.go('exams') }, '← Tests'), h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => R.go('mistakes') }, 'Mistake notebook'), h('button', { class: 'btn sm primary', onclick: () => R.go('exam-' + (rec.type === 'topic' && rec.top ? 'topic-' + rec.top : rec.type)) }, 'Take another'))), head, h('h3', null, 'Question review'), qs);
  return root;
}
function respText(q, v) {
  if (q.t === 'mcq') return q.o[v]; if (q.t === 'tf') return v ? 'True' : 'False'; if (q.t === 'match') return q.pairs.map((p, i) => p[0] + ' → ' + (v[i] || '—')).join('; ');
  if (q.t === 'order') return v.map((i, k) => (k + 1) + '. ' + q.steps[i].t).join('  '); if (q.t === 'multi') return q.steps.map((s, i) => v[i] != null ? s.o[v[i]] : '—').join(', '); return String(v);
}
