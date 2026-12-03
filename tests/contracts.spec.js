const { test, expect } = require('@playwright/test');
const { boot, toHangar, offer, startContract, finishContract } = require('./helpers');

test('cada cláusula inicia e roda sem erro', async ({ page }) => {
  const errors = await boot(page);
  await toHangar(page);
  const keys = await page.evaluate(() => Object.keys(TF.CL));
  for (const k of keys) {
    await startContract(page, offer('cl-' + k, { cl: [k], pr: 2, lv: 2 }));
    await page.waitForTimeout(1200);
    expect(errors, `cláusula ${k}`).toEqual([]);
    await finishContract(page);
  }
});

test('porte da encomenda: faixas, frequências e regras do quadro', async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => {
    const n = {}, q = {}; let allPad = 0, gigAdiant = 0;
    for (let i = 0; i < 400; i++) {
      TF.M.board = null; const B = TF.board();
      if (B.every(o => o.pt === 'pad')) allPad++;
      for (const o of B) {
        n[o.pt] = (n[o.pt] || 0) + 1;
        const v = TF.offerQuota(o); q[o.pt] = q[o.pt] || [1e9, 0];
        q[o.pt][0] = Math.min(q[o.pt][0], v); q[o.pt][1] = Math.max(q[o.pt][1], v);
        if (o.pt === 'gig' && o.cl.includes('adiant')) gigAdiant++;
      }
    }
    const base = TF.S.r.quota, ref = TF.S.r.qGiant;
    return { n, q, allPad, gigAdiant, base, ref };
  });
  expect(r.allPad).toBe(0);
  expect(r.gigAdiant).toBe(0);
  const near = (v, x) => Math.abs(v - x) <= 50;
  expect(near(r.q.peq[0], r.base * 0.6) && r.q.peq[1] <= r.base * 0.8 + 50).toBe(true);
  expect(r.q.gra[0] >= r.base * 1.5 - 50 && r.q.gra[1] <= r.base * 2.5 + 50).toBe(true);
  expect(r.q.gig[0]).toBeGreaterThanOrEqual(r.ref);
  expect(r.q.gig[1]).toBeLessThanOrEqual(r.ref * 1.3 + 50);
  for (const k of ['peq', 'pad', 'gra', 'gig']) expect(r.n[k]).toBeGreaterThan(20);
});

test('Adiantamento multiplica a cota por 1,5', async ({ page }) => {
  await boot(page);
  await toHangar(page);
  const o = offer('adiant', { cl: ['adiant'], pr: 3, lv: 2, pt: 'gra', qf: 0.5 });
  const esperado = await page.evaluate(o => Math.round(TF.offerQuota(o) * 1.5 / 50) * 50, o);
  await startContract(page, o);
  expect(await page.evaluate(() => TF.G.quota)).toBe(esperado);
});

test('cobrador do pedágio: guarda, combate, retorno e recuperação', async ({ page }) => {
  const errors = await boot(page);
  await toHangar(page);
  await startContract(page, offer('toll', { cl: ['pedagio'], pr: 3, lv: 2 }));
  const P = () => page.evaluate(() => { const p = TF.G.pirates.find(x => x.toll); return { ts: p.ts, hp: p.hp, hpMax: p.hpMax, t: p.t, d0: Math.hypot(p.px - TF.G.ship.x, p.py - TF.G.ship.y), dp: Math.hypot(p.x - p.px, p.y - p.py) }; });

  let p = await P();
  expect(p.t).toBe('boss');
  expect(p.hpMax).toBe(Math.round(120 * 1.2));
  expect(p.d0).toBeGreaterThan(2400);
  await page.waitForTimeout(1500);
  p = await P();
  expect(p.ts).toBe('guard');
  expect(p.dp).toBeLessThan(80);

  await page.evaluate(() => { const G = TF.G, p = G.pirates.find(x => x.toll); G.ship.x = p.px - 900; G.ship.y = p.py; G.ship.vx = G.ship.vy = 0; });
  await page.waitForTimeout(600);
  expect((await P()).ts).toBe('guard');

  await page.evaluate(() => { const G = TF.G, p = G.pirates.find(x => x.toll); G.ship.x = p.px - 500; G.ship.y = p.py; G.ship.vx = G.ship.vy = 0; G.ship.hull = 9999; });
  await page.waitForTimeout(800);
  expect((await P()).ts).toBe('fight');

  await page.evaluate(() => { const G = TF.G, p = G.pirates.find(x => x.toll); p.hp = p.hpMax * 0.4; G.ship.x = p.x - 1600; G.ship.y = p.y; G.ship.vx = G.ship.vy = 0; });
  await page.waitForTimeout(500);
  const hp0 = (await P()).hp;
  expect((await P()).ts).not.toBe('fight');
  await page.waitForTimeout(5500);
  expect((await P()).hp).toBeGreaterThan(hp0 + 10);
  expect(errors).toEqual([]);
});
