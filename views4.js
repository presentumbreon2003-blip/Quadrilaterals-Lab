'use strict';
/* Question rendering, practice / guided / advanced sessions, mistake notebook, textbook exercise guides. */
const hintsOf = q => [...new Set([].concat(q.h || [], TOPIC_HINTS[q.top] || []))].filter(Boolean);

/* ----- answer input for every question type. Returns {el,get,lock(res),onChange,onEnter} ----- */
function qInput(q, init) {
  const el = h('div'); let val = init == null ? null : init, locked = false, paint = () => { };
  const api = { el, get: () => val, lock(res) { locked = true; paint(res); }, onChange: null, onEnter: null, focus() { const i = el.querySelector('input,textarea,button,select'); if (i) i.focus(); } };
  const ch = () => api.onChange && api.onChange(val);
  if (q.t === 'mcq' || q.t === 'tf') {
    const labs = q.t === 'tf' ? ['True', 'False'] : q.o, vals = q.t === 'tf' ? [true, false] : labs.map((x, i) => i);
    const bs = labs.map((o, i) => h('button', { class: 'opt' + (val === vals[i] ? ' sel' : ''), onclick: () => { if (locked) return; val = vals[i]; bs.forEach((b, j) => b.classList.toggle('sel', j === i)); ch(); } }, h('span', { class: 'k' }, q.t === 'tf' ? (i ? 'F' : 'T') : 'ABCDEF'[i]), h('span', null, tx(o))));
    bs.forEach(b => el.append(b));
    paint = () => bs.forEach((b, j) => { b.disabled = true; b.classList.remove('sel'); if (vals[j] === q.a) b.classList.add('good'); else if (vals[j] === val) b.classList.add('badc'); });
  } else if (q.t === 'num' || q.t === 'fill') {
    const inp = h('input', { type: 'text', inputmode: q.t === 'num' ? 'decimal' : 'text', autocomplete: 'off', 'aria-label': 'Your answer', placeholder: q.t === 'num' ? 'Type a number' + (q.unit ? ' (' + q.unit + ')' : '') : 'Type your answer', value: val || '' });
    inp.addEventListener('input', () => { val = inp.value; ch(); }); inp.addEventListener('keydown', e => { if (e.key === 'Enter' && api.onEnter) api.onEnter(); });
    el.append(inp); paint = () => { inp.disabled = true; };
  } else if (q.t === 'match') {
    val = val || q.pairs.map(() => ''); const rights = shuffle(q.pairs.map(p => p[1]), rng(hashStr(q.id)));
    const sels = q.pairs.map((p, i) => { const s = h('select', { 'aria-label': 'Match for ' + p[0], onchange: e => { val[i] = e.target.value; ch(); } }, h('option', { value: '' }, 'Choose…'), rights.map(r => h('option', { value: r }, r))); s.value = val[i] || ''; return s; });
    const rows = q.pairs.map((p, i) => h('div', { class: 'row nw', style: { margin: '.35rem 0' } }, h('div', { class: 'grow small' }, tx(p[0])), h('div', { style: { width: '48%' } }, sels[i])));
    rows.forEach(r => el.append(r)); paint = () => q.pairs.forEach((p, i) => { sels[i].disabled = true; rows[i].style.color = val[i] === p[1] ? 'var(--ok)' : 'var(--bad)'; });
  } else if (q.t === 'order') {
    val = val || []; const base = shuffle(q.steps.map((s, i) => i), rng(hashStr(q.id)));
    if (q.given) el.append(h('div', { class: 'small' }, h('b', null, 'Given: '), tx(q.given)), h('div', { class: 'small' }, h('b', null, 'To prove: '), tx(q.prove)));
    const mine = h('div'), pool = h('div'); el.append(h('div', { class: 'eyebrow', style: { marginTop: '.5rem' } }, 'Your order (tap a step to remove it)'), mine, h('div', { class: 'eyebrow', style: { marginTop: '.5rem' } }, 'Steps to place (tap to add)'), pool);
    const draw = () => { clear(mine); clear(pool); val.forEach((si, i) => mine.append(h('button', { class: 'opt', disabled: locked, onclick: () => { val.splice(i, 1); ch(); draw(); } }, h('span', { class: 'k' }, i + 1), h('span', null, tx(q.steps[si].t))))); base.filter(i => !val.includes(i)).forEach(si => pool.append(h('button', { class: 'opt', disabled: locked, onclick: () => { val.push(si); ch(); draw(); } }, h('span', { class: 'k' }, '+'), h('span', null, tx(q.steps[si].t))))); if (!val.length) mine.append(h('div', { class: 'small faint' }, 'Nothing placed yet.')); };
    draw(); paint = () => { draw(); mine.querySelectorAll('.opt').forEach((b, i) => { const exp = q.steps[i], got = q.steps[val[i]]; const okp = got && (got.g != null ? got.g : val[i]) === (exp.g != null ? exp.g : i); b.classList.add(okp ? 'good' : 'badc'); }); };
  } else if (q.t === 'multi') {
    val = val || q.steps.map(() => null); const groups = q.steps.map((st, si) => { const bs = st.o.map((o, i) => h('button', { class: 'opt' + (val[si] === i ? ' sel' : ''), onclick: () => { if (locked) return; val[si] = i; bs.forEach((b, j) => b.classList.toggle('sel', j === i)); ch(); } }, h('span', { class: 'k' }, 'ABCD'[i]), h('span', null, tx(o)))); el.append(h('div', { style: { marginTop: '.5rem' } }, h('b', null, tx(st.q)), bs)); return bs; });
    paint = () => groups.forEach((bs, si) => bs.forEach((b, j) => { b.disabled = true; b.classList.remove('sel'); if (j === q.steps[si].a) b.classList.add('good'); else if (j === val[si]) b.classList.add('badc'); }));
  } else if (q.t === 'reason') {
    const ta = h('textarea', { placeholder: 'Write your answer in full, as in an exam…', 'aria-label': 'Your written answer', value: val || '' }); ta.addEventListener('input', () => { val = ta.value; ch(); }); el.append(ta); paint = () => { ta.disabled = true; };
  }
  return api;
}
function hasAnswer(q, v) { if (v == null) return false; if (q.t === 'num' || q.t === 'fill' || q.t === 'reason') return String(v).trim().length > 0; if (q.t === 'match') return v.some(x => x); if (q.t === 'order') return v.length > 0; if (q.t === 'multi') return v.some(x => x != null); return true; }

/* ----- one question card with hints, checking, feedback, retry ----- */
function qCard(q, o) {
  o = o || {}; const root = h('div', { class: 'stack' }); let t0 = Date.now(), hintN = 0, recorded = false, tries = 0, finished = false;
  const ladder = hintsOf(q), gl = o.guided ? St.s.guided.lvl : null;
  function build() {
    clear(root); const inp = qInput(q); let fbBox = h('div'), hintBox = h('div'); tries++;
    const done = o.done;
    root.append(h('div', { class: 'row' }, h('span', { class: 'chip acc' }, TOPICS[q.top]), h('span', { class: 'chip' }, 'Level ' + q.d + ' · ' + DLEV[q.d]), h('span', { class: 'chip' }, (q.m || 1) + (q.m > 1 ? ' marks' : ' mark')), q.gen ? h('span', { class: 'chip' }, 'Generated') : null), h('div', { style: { fontSize: '1.02rem' } }, tx(q.q)), inp.el, hintBox, fbBox);
    if (o.guided && gl >= 2) { root.insertBefore(h('div', { class: 'fb info small' }, h('b', null, 'Plan: '), '1. Draw and label the figure. 2. Write down what is given. 3. Choose the theorem that links the given to the unknown. 4. Calculate or argue. 5. Check that the answer is sensible.'), inp.el); }
    const showHint = () => { clear(hintBox); const k = Math.min(hintN, ladder.length); ladder.slice(0, k).forEach((t, i) => hintBox.append(h('div', { class: 'fb info small' }, h('b', null, 'Hint ' + (i + 1) + ': '), tx(t)))); hb.textContent = hintN >= ladder.length ? 'No more hints' : 'Hint (' + hintN + ' / ' + ladder.length + ')'; hb.disabled = hintN >= ladder.length; };
    const hb = h('button', { class: 'btn', onclick: () => { if (hintN < ladder.length) { hintN++; showHint(); } } }, 'Hint (0 / ' + ladder.length + ')');
    const check = h('button', { class: 'btn primary', onclick: submit }, 'Check answer');
    const bm = bmBtn('q', q.id, ''); bm.setAttribute('aria-label', 'Bookmark this question');
    const bar = h('div', { class: 'row' }, check, (!o.guided || gl >= 1) && ladder.length ? hb : null, bm);
    root.append(bar); inp.onEnter = submit;
    if (o.guided && gl >= 3) { hintN = Math.min(1, ladder.length); showHint(); } else if (o.guided && gl === 2) { hintN = 1; showHint(); }
    if (done) { inp.lock({}); check.disabled = true; hb.disabled = true; fbBox.append(h('div', { class: 'fb ' + (done.ok ? 'ok' : 'bad') }, done.ok ? 'You answered this one correctly today.' : 'You answered this one today and missed it.' + ' The answer is: ', done.ok ? null : h('b', null, tx(answerText(q))))); }
    function submit() {
      if (finished) return; const v = inp.get(); if (!hasAnswer(q, v)) { toast('Write or choose an answer first'); return; }
      const sec = (Date.now() - t0) / 1000;
      if (q.t === 'reason') return selfMark(v, sec);
      const res = checkQ(q, v); if (res.bad) { toast('Enter a number, for example 65 or 7.5'); return; }
      inp.lock(res); finish(res, sec, inp);
    }
    function selfMark(v, sec) {
      inp.lock({}); check.disabled = true; clear(fbBox); const ticks = q.key.map(() => false), out = h('div');
      fbBox.append(h('div', { class: 'fb info' }, h('b', null, 'Mark yourself honestly. '), 'Tick each point your answer made. Written answers cannot be checked automatically.'), h('div', { class: 'box why' }, h('div', { class: 'bh' }, 'Model answer'), P(q.model)),
        ...q.key.map((k, i) => h('label', { class: 'cb', style: { margin: '.3rem 0' } }, h('input', { type: 'checkbox', onchange: e => { ticks[i] = e.target.checked; } }), tx(k))), h('button', { class: 'btn primary', onclick: () => { const res = checkQ(q, ticks); out.remove(); finish(res, sec, null, true); } }, 'Record my marking'), out);
    }
    function finish(res, sec, i2, self) {
      finished = true; const first = !recorded; recorded = true; if (self) clear(fbBox);
      if (first && !o.noRecord) L.record(q, res, { mode: o.mode || 'practice', sec, hints: hintN });
      else if (!first && res.ok && St.s.mistakes[q.id] && !St.s.mistakes[q.id].res) { St.s.mistakes[q.id].res = 1; St.touch(); }
      if (o.onDone && first) o.onDone(res, { hints: hintN, sec });
      const pctTxt = res.score != null && res.score < 1 && res.score > 0 ? ' (' + Math.round(res.score * 100) + '% of this question)' : '';
      fbBox.append(h('div', { class: 'fb ' + (res.ok ? 'ok' : 'bad') }, h('b', null, res.ok ? 'Correct. ' : 'Not correct' + pctTxt + '. '), res.ok ? null : h('span', { class: 'body' }, 'Answer: ', h('b', null, tx(answerText(q))), '. '), q.e ? h('div', { class: 'body', style: { marginTop: '.3rem' } }, tx(q.e)) : null));
      check.disabled = true; hb.disabled = true; const nb = h('div', { class: 'row' });
      if (!res.ok && !o.once && q.t !== 'reason') { const first = !res.ok; nb.append(h('button', { class: 'btn', onclick: () => { finished = false; t0 = Date.now(); build(); root.prepend(h('div', { class: 'tiny faint' }, 'Second try: this will not be counted as a new attempt, but a correct answer clears it from your mistake notebook.')); } }, 'Try again')); }
      if (o.onNext) nb.append(h('button', { class: 'btn primary', onclick: o.onNext }, o.nextLabel || 'Next question'));
      if (o.reviewAdd && !res.ok) nb.append(h('button', { class: 'btn sm', onclick: () => { L.addRev('q-' + q.id, 'Retry: ' + L.strip(q.q).slice(0, 50), 'practice-' + q.top, 2); toast('Added to revision in 2 days'); } }, 'Remind me in 2 days'));
      fbBox.append(nb);
    }
  }
  build(); return root;
}

/* ----- a practice session: shows one question at a time ----- */
function session(o) {
  const root = h('div', { class: 'stack' }), box = h('div', { class: 'card' }), stats = h('div', { class: 'row between small muted' }); let n = 0, ok = 0, ex = [], cur = null;
  const upd = () => { clear(stats); stats.append(h('span', null, 'This session: ' + n + ' answered, ' + ok + ' correct'), o.extra ? o.extra() : null); };
  function next() {
    cur = o.next(ex); if (!cur) { clear(box); box.append(h('p', null, o.emptyText || 'No more questions match these filters.'), h('button', { class: 'btn', onclick: () => { ex = []; next(); } }, 'Start over')); return; }
    ex.push(cur.id); clear(box);
    box.append(qCard(cur, Object.assign({}, o.card, { onDone: (res, i) => { n++; if (res.ok) ok++; upd(); o.card && o.card.onDone && o.card.onDone(res, i, cur); }, onNext: next, reviewAdd: true })));
    upd();
  }
  next(); root.append(stats, box); return root;
}
const PF = { top: '', d: 0, adaptive: false, proof: false };
function adaptiveD(top) {
  const a = St.s.att.filter(x => (!top || x.top === top) && x.mode !== 'discover' && x.mode !== 'proof').slice(-4); if (!a.length) return 1;
  const last = a[a.length - 1].d, acc = sum(a.map(x => x.sc * (x.hints ? 0.7 : 1))) / a.length; return acc >= 0.8 ? Math.min(4, last + 1) : acc < 0.5 ? Math.max(1, last - 1) : last;
}
R.routes.practice = function (arg) {
  if (arg && TOPICS[arg]) PF.top = arg; if (arg === 'all') PF.top = '';
  const wrap = h('div', { class: 'stack' }), area = h('div'); wrap.append(pageHead('Practice centre', 'Practice', QB.length + ' written questions plus generated ones with fresh numbers. Eight question types, four difficulty levels, hints and retry.'));
  const topSeg = h('div', { class: 'seg' }), dSeg = h('div', { class: 'seg' });
  function ctl() {
    clear(topSeg); clear(dSeg);
    [['', 'All topics'], ...Object.entries(TOPICS)].forEach(([k, l]) => topSeg.append(h('button', { class: PF.top === k ? 'on' : '', onclick: () => { PF.top = k; ctl(); go(); } }, l)));
    [[0, 'All levels'], [1, '1 Foundation'], [2, '2 Standard'], [3, '3 Higher'], [4, '4 Advanced']].forEach(([k, l]) => dSeg.append(h('button', { class: !PF.adaptive && PF.d === k ? 'on' : '', onclick: () => { PF.d = k; PF.adaptive = false; ctl(); go(); } }, l)));
    dSeg.append(h('button', { class: PF.adaptive ? 'on' : '', onclick: () => { PF.adaptive = true; ctl(); go(); } }, 'Adaptive'));
  }
  function go() {
    clear(area);
    const s = session({ card: { mode: 'practice' }, next: ex => { const f = { exclude: ex, proof: PF.proof }; if (PF.top) f.top = PF.top; if (PF.adaptive) f.d = adaptiveD(PF.top); else if (PF.d) f.d = PF.d; let q = L.pickQ(f); if (!q && PF.adaptive) { delete f.d; q = L.pickQ(f); } return q; }, extra: () => PF.adaptive ? h('span', { class: 'chip acc' }, 'Next level ' + adaptiveD(PF.top)) : null });
    area.append(s);
  }
  ctl(); go();
  wrap.append(h('div', { class: 'stack' }, h('div', null, h('div', { class: 'eyebrow' }, 'Topic'), topSeg), h('div', null, h('div', { class: 'eyebrow' }, 'Difficulty'), dSeg, h('div', { class: 'tiny faint' }, 'Adaptive moves up after good recent results and down after poor ones.'))), area,
    h('div', { class: 'row noprint' }, h('button', { class: 'btn', onclick: () => R.go('guided') }, 'Guided mode'), h('button', { class: 'btn', onclick: () => R.go('challenge') }, 'Advanced challenges'), h('button', { class: 'btn', onclick: () => R.go('mistakes') }, 'Mistake notebook'), h('button', { class: 'btn', onclick: () => R.go('exams') }, 'Take a test')));
  return wrap;
};
R.routes.guided = function () {
  const g = St.s.guided; const wrap = h('div', { class: 'stack' }); let streak = 0;
  const lvlNames = ['No support', 'Hints on request', 'First hint and a plan', 'Full scaffold'];
  const info = h('div', { class: 'card flat' }), upd = () => { clear(info); info.append(h('div', { class: 'row between' }, h('b', null, 'Support level: ' + lvlNames[g.lvl]), h('span', { class: 'chip acc' }, g.lvl + ' / 3')), bar(100 - g.lvl * 33.3, 'independence'), h('div', { class: 'small muted' }, 'Two correct answers in a row without hints lower the support. A wrong answer raises it. You are in control: use the buttons to change it yourself.'), h('div', { class: 'seg', style: { marginTop: '.4rem' } }, [3, 2, 1, 0].map(l => h('button', { class: g.lvl === l ? 'on' : '', onclick: () => { g.lvl = l; St.touch(); R.render(); } }, lvlNames[l])))); }; upd();
  wrap.append(pageHead('Guided problem solving', 'Guided mode', 'Start with full support. As you succeed, the help fades away until you can solve problems alone.'), info,
    session({ card: { mode: 'guided', guided: true, onDone: (res, i, q) => { if (res.ok && !i.hints) { streak++; if (streak >= 2 && g.lvl > 0) { g.lvl--; streak = 0; toast('Support lowered: well done'); } } else { streak = 0; if (!res.ok && g.lvl < 3) { g.lvl++; toast('Support raised for the next question'); } } g.hist.push({ t: Date.now(), q: q.id, ok: res.ok ? 1 : 0, l: g.lvl }); St.touch(); } }, next: ex => L.pickQ({ exclude: ex, maxD: g.lvl >= 2 ? 2 : 4, types: ['mcq', 'num', 'tf', 'fill', 'multi'] }) }));
  return wrap;
};
R.routes.challenge = function () {
  const wrap = h('div', { class: 'stack' }, pageHead('Advanced Challenge mode', 'Advanced challenges', 'Level 4 problems, proof reordering and written reasoning. These are harder than the textbook examples.'));
  const kinds = [['Mixed', { minD: 4 }], ['Proof ordering', { proof: true }], ['Written reasoning', { types: ['reason'], minD: 3 }]]; let cur = 0; const area = h('div');
  const seg = h('div', { class: 'seg' }), draw = () => { clear(seg); kinds.forEach((k, i) => seg.append(h('button', { class: cur === i ? 'on' : '', onclick: () => { cur = i; draw(); go(); } }, k[0]))); }, go = () => { clear(area); area.append(session({ card: { mode: 'practice' }, next: ex => L.pickQ(Object.assign({ exclude: ex }, kinds[cur][1])) || L.pickQ({ exclude: ex, minD: 3 }) })); };
  draw(); go(); wrap.append(seg, area); return wrap;
};

/* ----- mistake notebook ----- */
R.routes.mistakes = function () {
  const wrap = h('div', { class: 'stack' }), list = h('div', { class: 'stack' }), run = h('div');
  function draw() {
    clear(list); const ids = Object.keys(St.s.mistakes).filter(k => getQ(k)).sort((a, b) => St.s.mistakes[b].last - St.s.mistakes[a].last), open = ids.filter(k => !St.s.mistakes[k].res), solved = ids.filter(k => St.s.mistakes[k].res);
    if (!ids.length) { list.append(empty('No mistakes recorded. Questions you get wrong in practice or tests will appear here so you can retry them.')); return; }
    list.append(h('div', { class: 'row between' }, h('b', null, open.length + ' to retry, ' + solved.length + ' cleared'), open.length ? h('button', { class: 'btn primary', onclick: () => retry(open) }, 'Retry all open') : null));
    const item = k => { const q = getQ(k), m = St.s.mistakes[k], note = h('input', { type: 'text', placeholder: 'What went wrong? (your note)', 'aria-label': 'Note', value: m.note || '' }); note.addEventListener('change', () => { m.note = note.value; St.touch(); });
      return h('div', { class: 'card tight' }, h('div', { class: 'row between nw' }, h('div', { class: 'grow small' }, h('div', { class: 'eyebrow' }, TOPICS[q.top] + ' · missed ' + m.n + '×'), tx(L.strip(q.q).slice(0, 160))), m.res ? h('span', { class: 'chip ok' }, 'Cleared') : null), note, h('div', { class: 'row', style: { marginTop: '.4rem' } }, h('button', { class: 'btn sm primary', onclick: () => retry([k]) }, 'Retry'), h('button', { class: 'btn sm ghost', onclick: () => { delete St.s.mistakes[k]; St.touch(); draw(); } }, 'Remove'))); };
    open.forEach(k => list.append(item(k))); if (solved.length) { list.append(h('h3', null, 'Cleared')); solved.slice(0, 15).forEach(k => list.append(item(k))); }
  }
  function retry(ids) { let i = 0; const nxt = () => { clear(run); if (i >= ids.length) { run.append(h('div', { class: 'fb ok' }, 'Finished. Check the notebook for what is still open.')); draw(); return; } const q = getQ(ids[i++]); run.append(h('div', { class: 'card' }, h('div', { class: 'small faint' }, 'Question ' + i + ' of ' + ids.length), qCard(q, { mode: 'mistakes', onNext: nxt, nextLabel: i < ids.length ? 'Next' : 'Finish', onDone: draw }))); run.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; nxt(); }
  draw(); wrap.append(pageHead('Mistake notebook', 'Mistakes', 'A mistake is cleared only when you answer that question correctly in a retry. Tests do not clear mistakes.'), run, list); return wrap;
};

/* ----- textbook exercise guides ----- */
R.routes.exercises = function (arg) {
  const m = (arg || '').match(/^(.+?)-(.+)$/), sec = m ? m[1].replace('p', '.') : ''; const wrap = h('div', { class: 'stack' });
  const groups = ['12.1', '12.2', '12.3', '12.4', 'End'], names = { '12.1': 'Exercise 12.1', '12.2': 'Exercise 12.2', '12.3': 'Exercise 12.3', '12.4': 'Exercise 12.4', End: 'End of chapter' };
  wrap.append(pageHead('Textbook exercises', 'Exercise guides', 'Each exercise has a hint first and a worked solution after. The solutions are my own working, not the textbook’s answer key, so compare with your teacher if in doubt.'));
  let cur = m ? groups.indexOf(sec) : 0; if (cur < 0) cur = 0; const area = h('div', { class: 'stack' }), seg = h('div', { class: 'seg' });
  function draw() {
    clear(seg); groups.forEach((g, i) => seg.append(h('button', { class: cur === i ? 'on' : '', onclick: () => { cur = i; draw(); } }, names[g]))); clear(area);
    EXG.filter(e => e.s === groups[cur]).forEach(e => {
      const hint = h('div', { class: 'fb info', style: { display: 'none' } }, h('b', null, 'Hint: '), tx(e.h)), ans = h('div', { class: 'fb ok', style: { display: 'none' } }, h('div', { class: 'eyebrow' }, 'Worked solution (my own working)'), P(e.a, 'body'));
      const done = St.s.seen['ex:' + e.s + '_' + e.q], card = h('div', { class: 'card', id: 'ex-' + e.s.replace('.', 'p') + '-' + e.q }, h('div', { class: 'row between' }, h('div', { class: 'eyebrow' }, names[e.s] + ' · Q' + e.q + (e.star ? ' · challenging' : '')), done ? h('span', { class: 'chip ok' }, 'Viewed') : null), P(e.t),
        h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => { hint.style.display = hint.style.display === 'none' ? 'block' : 'none'; } }, 'Hint'), h('button', { class: 'btn sm primary', onclick: () => { ans.style.display = 'block'; St.s.seen['ex:' + e.s + '_' + e.q] = 1; L.bump(); St.touch(); } }, 'Show worked solution'), e.lab ? h('button', { class: 'btn sm', onclick: () => R.go('lab-' + e.lab) }, 'Open lab') : null, h('button', { class: 'btn sm', onclick: () => R.go('practice-' + e.tag) }, 'Practise this topic')), hint, ans);
      area.append(card);
    });
  }
  draw(); wrap.append(seg, area); if (m) setTimeout(() => { const el = document.getElementById('ex-' + m[1] + '_' + m[2]); if (el) { el.scrollIntoView({ block: 'start' }); el.style.outline = '2px solid var(--accent)'; } }, 60); return wrap;
};
