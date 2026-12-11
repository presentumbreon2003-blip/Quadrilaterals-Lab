'use strict';
/* Labs hub, single lab, discovery mode. */
R.routes.labs = function () {
  const wrap = h('div', { class: 'stack' }, pageHead('Interactive geometry', 'Labs', 'Seven labs with draggable points. Every measurement is computed live from the figure you are holding.'));
  const g = h('div', { class: 'grid g2' });
  Object.keys(LABS).forEach(k => {
    const l = LABS[k], rec = St.s.labs[k], nch = l.challenges ? l.challenges.length : 0, dn = rec && rec.ch ? Object.keys(rec.ch).length : 0;
    g.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, l.name), rec ? h('span', { class: 'chip ok' }, 'Opened ' + rec.opens + '×') : h('span', { class: 'chip' }, 'New')), P(l.blurb, 'muted'),
      h('div', { class: 'row between' }, h('span', { class: 'small faint' }, nch ? dn + ' / ' + nch + ' challenges' : ''), h('button', { class: 'btn primary sm', onclick: () => R.go('lab-' + k) }, 'Open lab'))));
  });
  wrap.append(g, h('div', { class: 'card flat' }, h('b', null, 'Looking for guided investigations? '), h('button', { class: 'link', onclick: () => R.go('discover') }, 'Open Discovery mode'), '. You predict first, then test your prediction in a lab.'));
  return wrap;
};
R.routes.lab = function (id) {
  if (!LABS[id]) return empty('That lab does not exist.', h('button', { class: 'btn', onclick: () => R.go('labs') }, 'All labs'));
  const v = labView(id); const wrap = h('div', { class: 'stack' }, h('div', null, h('button', { class: 'link small', onclick: () => R.go('labs') }, '← All labs')), v);
  wrap._cleanup = v._cleanup; return wrap;
};
R.routes.discover = function (id) {
  if (!id) {
    const wrap = h('div', { class: 'stack' }, pageHead('Mathematical Discovery', 'Discover', 'Predict first, experiment in a lab, then compare with the theorem. Predicting before testing is how mathematicians actually work.'));
    DISC.forEach(d => { const r = St.s.disc[d.id]; wrap.append(h('div', { class: 'card tight' }, h('div', { class: 'row between nw' }, h('div', { class: 'grow' }, h('button', { class: 'link', style: { fontFamily: 'var(--f-head)', fontWeight: 600 }, onclick: () => R.go('discover-' + d.id) }, d.title), h('div', { class: 'tiny faint' }, 'Lab: ' + LABS[d.lab].name + (d.thm ? ' · Theorem ' + thmById(d.thm).n : ''))), r ? h('span', { class: 'chip ' + (r.ok ? 'ok' : 'warn') }, r.ok ? 'Predicted correctly' : 'Revised prediction') : h('span', { class: 'chip' }, 'Not tried')))); });
    return wrap;
  }
  const d = DISC.find(x => x.id === id); if (!d) return empty('Not found.', h('button', { class: 'btn', onclick: () => R.go('discover') }, 'All investigations'));
  const wrap = h('div', { class: 'stack' }), body = h('div', { class: 'stack' }); let phase = 0;
  const rec = St.s.disc[d.id];
  function show() {
    clear(body);
    if (phase === 0) {
      body.append(h('div', { class: 'card' }, h('div', { class: 'eyebrow' }, 'Step 1 · Predict'), P(d.pred), ...d.opts.map((o, i) => h('button', { class: 'opt', onclick: () => { const ok = i === d.right; St.s.disc[d.id] = { pred: i, ok: ok ? 1 : 0, ts: Date.now() }; L.bump(); St.touch(); phase = 1; show(); } }, h('span', { class: 'k' }, 'ABCD'[i]), h('span', null, tx(o)))), h('div', { class: 'small faint' }, 'No penalty. Your prediction is kept so you can compare it with what you find.')));
    } else {
      const r = St.s.disc[d.id], lv = labView(d.lab, { embed: true });
      body.append(h('div', { class: 'fb ' + (r.ok ? 'ok' : 'info') }, 'You predicted: ', h('b', null, tx(d.opts[r.pred])), '. Now test it.'), h('div', { class: 'card' }, h('div', { class: 'eyebrow' }, 'Step 2 · Experiment'), h('ol', { style: { paddingLeft: '1.2rem' } }, d.steps.map(x => h('li', null, tx(x))))), lv);
      const concl = h('div', { class: 'card' }, h('div', { class: 'eyebrow' }, 'Step 3 · Conclude'), h('button', { class: 'btn', onclick: () => { clear(concl); concl.append(h('div', { class: 'eyebrow' }, 'Conclusion'), h('div', { class: 'fb ' + (r.ok ? 'ok' : 'info') }, r.ok ? 'Your prediction held. ' : 'The result was different from your prediction (' + L.strip(d.opts[d.right]) + '). '), P(d.conc), h('div', { class: 'row' }, (d.thm ? h('button', { class: 'btn sm', onclick: () => R.go('thm-' + d.thm) }, 'Read Theorem ' + thmById(d.thm).n) : h('button', { class: 'btn sm', onclick: () => R.go(d.lab === 'tiling' ? 'learn-u6' : 'learn-u1') }, 'Read the lesson')), h('button', { class: 'btn sm', onclick: () => { phase = 0; show(); } }, 'Try the prediction again'))); } }, 'I have experimented: show the conclusion'));
      body.append(concl);
    }
  }
  if (rec) phase = 1; show();
  wrap.append(h('div', null, h('button', { class: 'link small', onclick: () => R.go('discover') }, '← All investigations')), pageHead('Discovery', d.title), body);
  return wrap;
};
