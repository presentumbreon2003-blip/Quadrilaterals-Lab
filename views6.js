'use strict';
/* AI tutor (Claude through the artifact "sample" capability, only if granted) with a local chapter-search fallback; revision centre. */
function mdLite(text) {
  const root = h('div'); const lines = String(text).split('\n'); let ul = null, ol = null;
  for (const raw of lines) {
    const ln = raw.replace(/^#{1,4}\s*/, ''), b = ln.match(/^\s*[-*•]\s+(.*)/), n = ln.match(/^\s*\d+[.)]\s+(.*)/);
    if (b) { ol = null; if (!ul) root.append(ul = h('ul')); ul.append(h('li', null, tx(b[1]))); }
    else if (n) { ul = null; if (!ol) root.append(ol = h('ol')); ol.append(h('li', null, tx(n[1]))); }
    else { ul = ol = null; if (ln.trim()) root.append(P(ln)); }
  }
  return root;
}
const TUTOR_MODES = {
  explain: { l: 'Explain', d: 'Explain the idea simply, with a small example.', ph: 'e.g. Why does the Midpoint Theorem work?' },
  hint: { l: 'Hint only', d: 'Give a hint or a guiding question. Do NOT give the full solution or final answer unless the student asks twice.', ph: 'Paste a question you are stuck on' },
  proof: { l: 'Check my proof', d: 'The student pastes their proof. Check each step for logic and reasons, point out gaps or errors kindly, and do not rewrite the whole proof for them.', ph: 'Paste your proof, step by step' },
  quiz: { l: 'Quiz me', d: 'Ask ONE short question at a time from Chapter 12 and wait for the answer. After the answer, say whether it is right and why, then ask the next one.', ph: 'Say which topic, or just “start”' },
  mistake: { l: 'Why was I wrong?', d: 'The student shows a wrong answer or a misunderstanding. Find the exact misconception, explain it kindly, and give one similar question to try.', ph: 'Paste the question and what you did' }
};
const TUTOR_RULES = 'You are a patient maths tutor for a CBSE Class 9 student working on NCERT Ganita Manjari Part II, Chapter 12 “Quadrilaterals”: definitions, parallelograms and Theorems 1 to 5, the Midpoint Theorem and converse (Theorems 6 and 7), medians and the centroid (Theorem 8), the Varignon parallelogram (Theorem 9) and tiling. Keep answers short (under 180 words unless asked), warm and clear. Use plain Unicode maths such as ∠ABC, △ABC, ∥, ⟂, ½, ° and never LaTeX or dollar signs. You may use short paragraphs, numbered steps and bullet points with - . If the question is outside this chapter or class level, say so briefly and help only if it is connected. Never claim a result is in the textbook unless you are sure; say “I think” when unsure. Do not do the student’s homework wholesale: guide them.';
R.routes.tutor = function () {
  const root = h('div', { class: 'stack' }); let mode = 'explain', busy = false, ctrl = null, sample = undefined, limited = '';
  const log = h('div', { class: 'chat' }), inp = h('textarea', { 'aria-label': 'Your message', placeholder: TUTOR_MODES.explain.ph, style: { minHeight: '70px' } }), status = h('div', { class: 'small muted' }), local = h('div', { class: 'stack' });
  const hist = () => St.s.chat;
  function drawLog() {
    clear(log); if (!hist().length) log.append(h('div', { class: 'small faint' }, 'No messages yet. Ask something about the chapter, or tap a suggestion below.'));
    hist().forEach(m => log.append(h('div', { class: 'msg ' + (m.r === 'u' ? 'u' : 'a') }, m.r === 'u' ? m.t : mdLite(m.t))));
  }
  function setMode(m) { mode = m; inp.placeholder = TUTOR_MODES[m].ph; drawModes(); }
  const modes = h('div', { class: 'seg' }); function drawModes() { clear(modes); Object.entries(TUTOR_MODES).forEach(([k, v]) => modes.append(h('button', { class: mode === k ? 'on' : '', title: v.d, onclick: () => setMode(k) }, v.l))); } drawModes();
  function context(q) {
    const st = L.stats(), weak = Object.entries(st).filter(([k, o]) => o.n >= 3 && o.acc < 0.6).map(([k]) => TOPICS[k]), found = L.search(q).filter(e => ['Lesson', 'Theorem', 'Glossary'].includes(e.type)).slice(0, 3);
    return (weak.length ? 'Topics the student currently finds hard (from their own practice data): ' + weak.join(', ') + '.\n' : '') + (found.length ? 'Relevant passages from the chapter notes in this app:\n' + found.map(e => '- ' + e.title + ': ' + e.text.slice(0, 380)).join('\n') + '\n' : '');
  }
  async function send(text) {
    text = (text || inp.value).trim(); if (!text || busy) return; inp.value = '';
    if (sample === undefined) sample = await cap('sample');
    hist().push({ r: 'u', t: text }); const a = { r: 'a', t: '' }; hist().push(a); drawLog();
    if (!sample) { a.t = 'The AI tutor is not available in this view (it needs the Claude app with permission granted). The chapter search below still works.'; hist()[hist().length - 1] = a; St.touch(); drawLog(); showLocal(text); return; }
    busy = true; send.btn.disabled = true; stop.style.display = ''; ctrl = new AbortController();
    const turns = hist().slice(0, -2).slice(-8).map(m => (m.r === 'u' ? 'Student: ' : 'Tutor: ') + m.t).join('\n');
    const prompt = TUTOR_RULES + '\nMode: ' + TUTOR_MODES[mode].d + '\n' + context(text) + (turns ? '\nConversation so far:\n' + turns + '\n' : '') + '\nStudent’s new message:\n' + text + '\n\nReply as the tutor, in the mode above.';
    log.append(h('div', { class: 'msg a dots', id: 'tdots' }, h('span'), h('span'), h('span')));
    try {
      const r = await sample(prompt, { cache: false, signal: ctrl.signal, modelTier: 'default', onText: ({ text: t }) => { a.t = t; const d = document.getElementById('tdots'); if (d) d.remove(); const last = log.lastChild; if (last && last.dataset && last.dataset.live) { clear(last); last.append(mdLite(t)); } else log.append(h('div', { class: 'msg a', 'data-live': '1' }, mdLite(t))); } });
      a.t = (r && r.text) || a.t || '(no reply)';
    } catch (e) {
      const code = e && e.code; if (code === 'not_granted') { a.t = 'Permission for the AI tutor was declined, so I cannot reply here. You can allow it from the artifact’s permissions menu. The chapter search below works without it.'; sample = null; }
      else if (code === 'rate_limited') a.t = 'The tutor is being used too quickly right now. Please wait a little before asking again.'; else if (ctrl && ctrl.signal.aborted) a.t = a.t ? a.t + '\n\n(stopped)' : '(stopped)'; else { a.t = a.t || 'Something went wrong while asking the tutor. Please try again in a moment.'; }
      if (code === 'not_granted') showLocal(text);
    }
    busy = false; send.btn.disabled = false; stop.style.display = 'none'; ctrl = null; L.bump(); St.touch(); drawLog();
  }
  const stop = h('button', { class: 'btn', style: { display: 'none' }, onclick: () => ctrl && ctrl.abort() }, 'Stop');
  send.btn = h('button', { class: 'btn primary', onclick: () => send() }, 'Send');
  function showLocal(q) {
    clear(local); const res = L.search(q).slice(0, 6); local.append(h('div', { class: 'card' }, h('h4', null, 'From this chapter'), res.length ? h('ul', { class: 'list' }, res.map(e => h('li', null, h('div', { class: 'small' }, h('span', { class: 'chip' }, e.type), ' ', h('b', null, e.title), h('div', { class: 'tiny faint' }, L.snippet(e, q))), h('button', { class: 'btn sm', onclick: () => R.go(e.route) }, 'Open')))) : P('Nothing matched. Try a shorter word like “median” or “parallelogram”.', 'muted')));
  }
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) send(); });
  const sugg = ['Why are the diagonals of a parallelogram bisecting each other?', 'Explain the Midpoint Theorem in simple words', 'How do I remember the 2 : 1 ratio of the centroid?', 'Why does Varignon’s quadrilateral always form a parallelogram?'];
  drawLog();
  root.append(pageHead('AI tutor', 'Tutor', 'Claude answers using the chapter as context. It can make mistakes, so check anything important against the textbook and your teacher.'),
    h('div', { class: 'card flat small' }, h('b', null, 'How this works. '), 'Your messages go to Claude only when you press Send, and only after you allow it. Nothing here is a fake or pre-written AI reply. If AI is unavailable, the chapter search below still works. Chats are kept on your device (last 30 messages).'),
    h('div', null, h('div', { class: 'eyebrow' }, 'Mode'), modes, h('div', { class: 'tiny faint' }, TUTOR_MODES.explain.d && '')), log,
    h('div', { class: 'row' }, sugg.map(t => h('button', { class: 'btn sm', onclick: () => send(t) }, t))), inp, h('div', { class: 'row' }, send.btn, stop, h('button', { class: 'btn ghost', onclick: () => { St.s.chat = []; St.touch(); drawLog(); clear(local); } }, 'Clear chat'), h('button', { class: 'btn ghost', onclick: () => showLocal(inp.value || (hist().filter(m => m.r === 'u').slice(-1)[0] || {}).t || '') }, 'Search the chapter instead')), local, status);
  root._cleanup = () => { if (ctrl) ctrl.abort(); }; return root;
};

/* ---------- revision centre ---------- */
function blocksToText(blocks) {
  return blocks.map(b => { if (b[0] === 'table') return [b[1].join(' | '), ...b[2].map(r => r.join(' | '))].join('\n'); if (b[0] === 'list') return b[1].map(x => '- ' + x).join('\n'); if (b[0] === 'def' || b[0] === 'thm' || b[0] === 'ex') return b[1] + ': ' + b[2]; if (typeof b[1] === 'string') return b[1]; return ''; }).filter(Boolean).join('\n\n').replace(/[`*]/g, '');
}
R.routes.revise = function (arg) {
  let tab = { cards: 0, sheets: 1, bookmarks: 2, reminders: 3 }[arg] || 0; const root = h('div', { class: 'stack' }), body = h('div'); const labs = ['Flashcards', 'One-page sheets', 'Bookmarks', 'Reminders'];
  const tabsHolder = h('div'); const drawTabs = () => { clear(tabsHolder); tabsHolder.append(tabsEl(labs, tab, i => { tab = i; drawTabs(); render(); })); };
  function cards() {
    const box = h('div', { class: 'stack' }); let all = false, tag = '', queue = [], cur = null, flipped = false;
    const tags = [...new Set(CARDS.map(c => c.tag))], stat = h('div', { class: 'small muted' }), card = h('div'), ctl = h('div', { class: 'row' });
    function build() { const due = L.dueCards().filter(c => !tag || c.tag === tag); queue = (all ? shuffle(CARDS.filter(c => !tag || c.tag === tag)) : due).slice(); next(); }
    function next() { cur = queue.shift(); flipped = false; draw(); }
    function draw() {
      const boxes = [0, 0, 0, 0, 0, 0]; CARDS.forEach(c => boxes[(St.s.fc[c.id] || { box: 0 }).box]++);
      clear(stat); stat.append((all ? 'Practice mode (does not change due dates until you grade)' : L.dueCards().length + ' due today') + ' · box counts: ' + boxes.map((n, i) => (i + 1) + ':' + n).join(' ')); clear(card); clear(ctl);
      if (!cur) { card.append(h('div', { class: 'card', style: { textAlign: 'center' } }, h('h3', null, 'All done for now'), P(all ? 'You went through every card.' : 'No cards are due. Cards come back after 1, 3, 7, 14 and 30 days as you get them right.', 'muted'), h('button', { class: 'btn', onclick: () => { all = true; build(); } }, 'Practise all cards anyway'))); return; }
      card.append(h('div', { class: 'card fcard', tabindex: 0, role: 'button', 'aria-label': flipped ? 'Answer. Press to see the question' : 'Question. Press to reveal answer', onclick: () => { flipped = !flipped; draw(); }, onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipped = !flipped; draw(); } } }, h('div', null, h('div', { class: 'eyebrow', style: { marginBottom: '.5rem' } }, flipped ? 'Answer' : 'Question · ' + TOPICS[cur.tag]), tx(flipped ? cur.b : cur.f))));
      if (!flipped) ctl.append(h('button', { class: 'btn primary', onclick: () => { flipped = true; draw(); } }, 'Show answer')); else ctl.append(h('button', { class: 'btn', onclick: () => { L.gradeCard(cur.id, false); next(); } }, 'Again'), h('button', { class: 'btn primary', onclick: () => { L.gradeCard(cur.id, true); next(); } }, 'I knew it'));
      ctl.append(h('span', { class: 'tiny faint' }, queue.length + ' more'));
    }
    const sel = h('select', { 'aria-label': 'Filter cards by topic', onchange: e => { tag = e.target.value; build(); }, style: { maxWidth: '14rem' } }, h('option', { value: '' }, 'All topics'), tags.map(t => h('option', { value: t }, TOPICS[t])));
    build(); box.append(h('div', { class: 'row between' }, sel, h('label', { class: 'cb' }, h('input', { type: 'checkbox', onchange: e => { all = e.target.checked; build(); } }), 'Practise even if not due')), stat, card, ctl); return box;
  }
  function sheets() {
    let cur = 0; const box = h('div', { class: 'stack' }), view = h('div'), seg = h('div', { class: 'seg' });
    const draw = () => { clear(seg); SHEETS.forEach((sh, i) => seg.append(h('button', { class: cur === i ? 'on' : '', onclick: () => { cur = i; draw(); } }, sh.title))); clear(view); view.append(h('div', { class: 'card' }, h('h3', null, SHEETS[cur].title), renderBlocks(SHEETS[cur].blocks), h('div', { class: 'row noprint' }, h('button', { class: 'btn sm', onclick: () => copyText(SHEETS[cur].title + '\n\n' + blocksToText(SHEETS[cur].blocks)) }, 'Copy as text'), h('span', { class: 'tiny faint' }, 'To print, use your browser’s print command (Ctrl or Cmd + P); the sheet is laid out for paper.')))); };
    draw(); box.append(seg, view); return box;
  }
  function bookmarks() {
    const b = St.s.bm, box = h('div', { class: 'stack' }); const th = Object.keys(b.t), qs = Object.keys(b.q).filter(getQ), ls = Object.keys(b.n);
    if (!th.length && !qs.length && !ls.length) return empty('Nothing bookmarked yet. Use the Bookmark button on a lesson, theorem or question.');
    if (ls.length) box.append(h('div', { class: 'card' }, h('h4', null, 'Lessons'), h('ul', { class: 'list' }, ls.map(k => { const u = UNITS.find(x => 'learn-' + x.id === k); return u ? h('li', null, h('button', { class: 'link', onclick: () => R.go(k) }, u.n + ' ' + u.title), h('button', { class: 'btn sm ghost', onclick: () => { L.bookmark('n', k); render(); } }, 'Remove')) : null; }))));
    if (th.length) box.append(h('div', { class: 'card' }, h('h4', null, 'Theorems'), h('ul', { class: 'list' }, th.map(k => { const t = thmById(k); return t ? h('li', null, h('button', { class: 'link', onclick: () => R.go('thm-' + k) }, 'Theorem ' + t.n + ': ' + t.title), h('button', { class: 'btn sm ghost', onclick: () => { L.bookmark('t', k); render(); } }, 'Remove')) : null; }))));
    if (qs.length) { const area = h('div'); box.append(h('div', { class: 'card' }, h('h4', null, 'Questions'), h('ul', { class: 'list' }, qs.map(k => { const q = getQ(k); return h('li', null, h('span', { class: 'small' }, tx(L.strip(q.q).slice(0, 110))), h('div', { class: 'row nw' }, h('button', { class: 'btn sm', onclick: () => { clear(area); area.append(h('div', { class: 'card' }, qCard(q, { mode: 'practice', once: false }))); area.scrollIntoView({ behavior: 'smooth' }); } }, 'Try'), h('button', { class: 'btn sm ghost', onclick: () => { L.bookmark('q', k); render(); } }, 'Remove'))); })), area)); }
    return box;
  }
  function reminders() {
    const box = h('div', { class: 'stack' }), t = dayKey(), rv = Object.entries(St.s.revs).sort((a, b) => a[1].due.localeCompare(b[1].due));
    box.append(h('div', { class: 'card' }, h('h4', null, 'Revision reminders'), h('p', { class: 'small faint' }, 'Reminders appear on the dashboard when they are due. Completing a lesson, rebuilding a proof or missing a question adds one automatically.'),
      rv.length ? h('ul', { class: 'list' }, rv.map(([k, v]) => h('li', null, h('div', { class: 'small' }, h('button', { class: 'link', onclick: () => R.go(v.route) }, v.label), h('div', { class: 'tiny faint' }, v.due <= t ? 'Due now' : 'Due ' + v.due)), h('div', { class: 'row nw' }, h('button', { class: 'btn sm', onclick: () => { L.addRev(k, v.label, v.route, 7); render(); } }, 'Done, repeat in 7 days'), h('button', { class: 'btn sm ghost', onclick: () => { delete St.s.revs[k]; St.touch(); render(); } }, 'Delete')))) ) : P('No reminders yet.', 'muted')));
    const lab = h('input', { type: 'text', placeholder: 'e.g. Redo Exercise 12.3 Q4', 'aria-label': 'Reminder text' }), days = h('input', { type: 'number', min: 1, max: 90, value: 3, 'aria-label': 'Days from now', style: { width: '5rem' } });
    box.append(h('div', { class: 'card' }, h('h4', null, 'Add your own'), h('div', { class: 'row' }, h('div', { class: 'grow' }, lab), days, h('span', { class: 'small muted' }, 'days'), h('button', { class: 'btn primary', onclick: () => { if (!lab.value.trim()) return toast('Write what to revise'); L.addRev('my-' + Date.now(), lab.value.trim(), 'revise', clamp(+days.value || 3, 1, 90)); render(); } }, 'Add'))));
    return box;
  }
  function render() { clear(body); body.append([cards, sheets, bookmarks, reminders][tab]()); }
  drawTabs(); render(); root.append(pageHead('Notes and revision', 'Revise', 'Spaced flashcards, one-page sheets, bookmarks and reminders.'), tabsHolder, body); return root;
};
