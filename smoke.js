const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const br = await chromium.launch(); const ctx = await br.newContext({ viewport: { width: 1200, height: 900 } });
  await ctx.addInitScript(() => {
    const store = {}; window.__saved = []; window.__sampleCalls = 0;
    window.claude = { use: async (n) => {
      if (n === 'user') return { id: async () => 'u1', isOwner: async () => true };
      if (n === 'db') return { doc: p => ({ get: async () => ({ exists: p in store, data: () => store[p] }), set: async d => { store[p] = d; } }) };
      if (n === 'downloads') return { save: async f => { window.__saved.push(f.filename); } };
      if (n === 'sample') { const f = async (input, o) => { window.__sampleCalls++; let t = ''; for (const w of 'Hello from the stub tutor. The midpoint theorem says PQ is half of BC.'.split(' ')) { t += w + ' '; o && o.onText && o.onText({ text: t, delta: w }); } return { text: t, truncated: false }; }; f.limits = async () => ({}); return f; }
      return null; } };
  });
  const page = await ctx.newPage(); const errs = [];
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) errs.push('console: ' + m.text()); });
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  const url = 'file://' + path.resolve(__dirname, '../dist/index.html'); await page.goto(url); await page.waitForTimeout(600);
  const routes = ['dashboard', 'learn', 'learn-u0', 'learn-u1', 'learn-u2', 'learn-u3', 'learn-u4', 'learn-u5', 'learn-u6', 'learn-u7', 'labs', 'lab-explorer', 'lab-parallelogram', 'lab-identify', 'lab-midpoint', 'lab-centroid', 'lab-varignon', 'lab-tiling', 'discover', 'discover-d1', 'discover-d4', 'theorems', 'thm-t1', 'thm-t6', 'thm-t9', 'proofs', 'proofs-t1-0', 'proofs-t6-0', 'map', 'practice', 'practice-med', 'guided', 'challenge', 'mistakes', 'exercises', 'exercises-12p1-2', 'exercises-End-1', 'exams', 'tutor', 'revise', 'revise-sheets', 'more', 'glossary', 'search', 'search-centroid', 'notes', 'draw', 'analytics', 'data', 'preferences', 'nope'];
  const bad = [];
  for (const r of routes) {
    await page.evaluate(r => { location.hash = r; }, r); await page.waitForTimeout(120);
    const n = await page.evaluate(() => document.getElementById('main').innerText.length); const wide = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
    if (n < 30) bad.push('empty ' + r); if (wide) bad.push('h-scroll ' + r);
  }
  console.log('routes visited', routes.length, 'problems', JSON.stringify(bad));
  console.log('errors', JSON.stringify(errs.slice(0, 10)));
  await br.close();
})();
