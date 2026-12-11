const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const br = await chromium.launch(); const ctx = await br.newContext({ viewport: { width: 1200, height: 900 } });
  await ctx.addInitScript(() => { const store = {}; window.__saved = []; window.__n = 0;
    window.claude = { use: async n => { if (n === 'user') return { id: async () => 'u1' }; if (n === 'db') return { doc: p => ({ get: async () => ({ exists: p in store, data: () => store[p] }), set: async d => { store[p] = d; window.__dbw = (window.__dbw || 0) + 1; } }) }; if (n === 'downloads') return { save: async f => { window.__saved.push(f.filename); } };
      if (n === 'sample') { const f = async (i, o) => { window.__n++; window.__lastPrompt = i; let t = ''; for (const w of 'Stub answer: PQ is half of BC.'.split(' ')) { t += w + ' '; o.onText({ text: t }); } return { text: t }; }; f.limits = async () => ({}); return f; } return null; } }; });
  const page = await ctx.newPage(); const errs = [], ok = (c, m) => console.log((c ? 'ok   ' : 'FAIL ') + m); page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|Failed to load/.test(m.text())) errs.push(m.text()); });
  await page.goto('file://' + path.resolve(__dirname, '../dist/index.html')); await page.waitForTimeout(500);
  const go = async r => { await page.evaluate(r => { location.hash = r; }, r); await page.waitForTimeout(200); };
  /* ---- labs ---- */
  for (const lab of ['explorer', 'parallelogram', 'identify', 'midpoint', 'centroid', 'varignon', 'tiling']) {
    await go('lab-' + lab);
    const hs = page.locator('.board:not(.fs) svg g.pt'); const nh = await hs.count(); const before = await hs.first().getAttribute('transform');
    const box = await hs.first().locator('circle').nth(1).boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await page.mouse.down(); await page.mouse.move(box.x + 60, box.y + 40, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(150);
    const after = await hs.first().getAttribute('transform'); ok(nh >= 3 && before !== after, lab + ': ' + nh + ' handles, drag moves point (' + before + ' -> ' + after + ')');
    const readout = await page.locator('.lab .ro').first().innerText(); ok(readout.length > 20, lab + ': readouts present');
    await page.getByRole('tab', { name: 'Experiment' }).click().catch(() => { }); await page.getByText('Experiment', { exact: true }).first().click(); await page.waitForTimeout(80);
    for (let i = 0; i < 4; i++) { await page.getByRole('button', { name: /Record this figure/ }).click(); const b2 = await hs.first().locator('circle').nth(1).boundingBox(); await page.mouse.move(b2.x + 5, b2.y + 5); await page.mouse.down(); await page.mouse.move(b2.x + 20 + i * 15, b2.y + 10 + i * 9, { steps: 3 }); await page.mouse.up(); }
    const rows = await page.locator('table.t tbody tr').count(); ok(rows === 4, lab + ': 4 experiment rows (' + rows + ')');
    await page.getByText('Challenge', { exact: true }).first().click(); const chs = await page.locator('.lab .card.flat').count(); ok(chs >= 3, lab + ': challenges listed (' + chs + ')');
    await page.getByText('Full screen').click(); await page.waitForTimeout(100); const fs = await page.locator('.board.fs').count(); await page.keyboard.press('Escape'); await page.waitForTimeout(100); const fs2 = await page.locator('.board.fs').count(); ok(fs === 1 && fs2 === 0, lab + ': fullscreen on and Esc exits');
  }
  /* tiling defaults */
  await go('labs'); await go('lab-tiling'); let t = await page.locator('.lab .ro').first().innerText(); ok(/Tiles the plane/.test(t), 'tiling default tiles: ' + t.replace(/\n/g, ' | ').slice(0, 200));
  await page.getByRole('button', { name: 'Plain translation' }).click(); await page.waitForTimeout(250); t = await page.locator('.lab .ro').first().innerText(); ok(/Does not tile/.test(t), 'plain translation of irregular quad does not tile');
  await page.getByRole('button', { name: 'Parallelogram', exact: true }).click(); await page.waitForTimeout(250); t = await page.locator('.lab .ro').first().innerText(); ok(/Tiles the plane/.test(t), 'plain translation of parallelogram tiles');
  /* ---- proof builder ---- */
  await go('proofs-t1-0');
  const steps = await page.evaluate(() => thmById('t1').parts[0].steps.map(s => s.t)); 
  const order = await page.evaluate(() => thmById('t1').parts[0].steps.map(s => s.r));
  for (let k = 0; k < steps.length; k++) { /* add the correct next step by text */ const want = steps[k].replace(/`/g, ''); const btns = page.locator('.card .opt'); const cnt = await btns.count(); let clicked = false; for (let i = 0; i < cnt; i++) { const tx = (await btns.nth(i).innerText()).replace(/^\+\s*/, '').trim(); if (tx === want) { await btns.nth(i).click(); clicked = true; break; } } if (!clicked) { ok(false, 'step not found ' + want); break; } }
  const sels = page.locator('select[aria-label^="Reason"]'); const ns = await sels.count();
  for (let i = 0; i < ns; i++) { const label = await page.evaluate(([i]) => { const placedTexts = [...document.querySelectorAll('.proofrow')].map(r => r.children[1].children[0].innerText); const idx = thmById('t1').parts[0].steps.findIndex(s => s.t.replace(/`/g, '') === placedTexts[i]); return thmById('t1').parts[0].steps[idx].r.replace(/`/g, ''); }, [i]); await sels.nth(i).selectOption({ label }); }
  await page.getByRole('button', { name: 'Check my proof' }).click(); await page.waitForTimeout(150);
  ok(/Proof complete/.test(await page.locator('main').innerText()), 'proof builder accepts correct proof'); 
  /* wrong proof */
  await go('proofs-t1-1'); const b = page.locator('.card .opt'); await b.nth(0).click(); await page.getByRole('button', { name: 'Check my proof' }).click(); ok(/Place all/.test(await page.locator('main').innerText()), 'incomplete proof asks to place all steps');
  /* ---- practice ---- */
  await go('practice-par'); await page.waitForTimeout(150);
  for (let i = 0; i < 6; i++) { const q = await page.locator('main .opt').count(); if (q) { await page.locator('main .opt').first().click(); } else { const inp = page.locator('main input[type=text]').first(); if (await inp.count()) await inp.fill('45'); } await page.getByRole('button', { name: 'Check answer' }).first().click().catch(() => { }); await page.waitForTimeout(100); const nx = page.getByRole('button', { name: 'Next question' }); if (await nx.count()) await nx.click(); await page.waitForTimeout(100); }
  const n = await page.evaluate(() => St.s.att.length); ok(n >= 3, 'practice records attempts (' + n + ')'); 
  const mis = await page.evaluate(() => Object.keys(St.s.mistakes).length); console.log('mistakes', mis);
  /* ---- exam ---- */
  await go('exam-quick'); await page.waitForTimeout(500); ok(/Question 1 of/i.test(await page.locator('main').innerText()), 'exam started');
  for (let i = 0; i < 8; i++) { const o = page.locator('main .opt'); if (await o.count()) await o.first().click(); else { const inp = page.locator('main input[type=text]'); if (await inp.count()) await inp.first().fill('10'); else { const ta = page.locator('main textarea'); if (await ta.count()) await ta.first().fill('because of the theorem'); } } const nx = page.getByRole('button', { name: 'Next', exact: true }); if (await nx.count()) await nx.click(); await page.waitForTimeout(60); }
  await page.getByRole('button', { name: 'Review and submit' }).click(); await page.getByRole('button', { name: 'Submit', exact: true }).last().click(); await page.waitForTimeout(400);
  const rep = await page.locator('main').innerText(); ok(/By topic/.test(rep) && /Question review/.test(rep), 'exam report shown'); const ex = await page.evaluate(() => St.s.exams.length); ok(ex === 1, 'exam saved');
  /* ---- tutor ---- */
  await go('tutor'); await page.locator('textarea[aria-label="Your message"]').fill('Explain the midpoint theorem'); await page.getByRole('button', { name: 'Send' }).click(); await page.waitForTimeout(500);
  ok(/Stub answer/.test(await page.locator('.chat').innerText()), 'tutor streams reply'); ok(await page.evaluate(() => /Chapter 12/.test(String(window.__lastPrompt)) && /Explain the midpoint theorem/.test(String(window.__lastPrompt))), 'prompt has context and the question');
  /* ---- persistence ---- */
  await page.waitForTimeout(1800); ok((await page.evaluate(() => window.__dbw || 0)) >= 1, 'state written to db doc'); const ls = await page.evaluate(() => localStorage.getItem('quad-lab-v1') && JSON.parse(localStorage.getItem('quad-lab-v1')).att.length); ok(ls > 0, 'localStorage mirror has attempts (' + ls + ')');
  await go('data'); await page.getByRole('button', { name: /Save backup/ }).click(); await page.waitForTimeout(200); ok((await page.evaluate(() => window.__saved)).some(f => /backup/.test(f)), 'backup saved through downloads');
  await go('dashboard'); const dtxt = await page.locator('main').innerText(); ok(/questions answered/.test(dtxt) && /Topic mastery/.test(dtxt), 'dashboard shows real stats');
  /* mobile */
  const mob = await br.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true }); await mob.addInitScript(() => { window.claude = { use: async () => null }; }); const mp = await mob.newPage(); await mp.goto('file://' + path.resolve(__dirname, '../dist/index.html')); await mp.waitForTimeout(500);
  const bad = []; for (const r of ['dashboard', 'learn-u2', 'lab-tiling', 'lab-varignon', 'theorems', 'thm-t8', 'proofs-t6-0', 'map', 'practice', 'exams', 'tutor', 'revise', 'analytics', 'draw', 'more']) { await mp.evaluate(r => { location.hash = r; }, r); await mp.waitForTimeout(150); const w = await mp.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]); if (w[0] > w[1] + 2) bad.push(r + ' ' + w.join('/')); }
  ok(bad.length === 0, 'mobile: no horizontal page scroll ' + JSON.stringify(bad)); await mp.screenshot({ path: '/tmp/claude-0/-home-claude/7355e34e-5afc-51f6-9b1e-c01048d5f584/scratchpad/mob.png' });
  console.log('errors', JSON.stringify(errs.slice(0, 8))); await br.close();
})();
