// Medição informativa: com WebGL por software os números são relativos, não absolutos.
// O resultado fica nas anotações do relatório; o teste só falha se o jogo travar.
const { test, expect } = require('@playwright/test');
const { boot, toHangar, offer, startContract, biomeSeeds, fps } = require('./helpers');

test('quadros por segundo com e sem cenário', async ({ page }, info) => {
  await boot(page);
  await toHangar(page);
  const seeds = await biomeSeeds(page);
  await startContract(page, offer(seeds.gigante));
  await page.evaluate(() => { const s = TF.G.ship; s.x = 1900; s.y = 1500; s.vx = s.vy = 0; });
  await page.waitForTimeout(800);
  const on = await fps(page);
  await page.evaluate(() => { TF.S.f.scene = false; TF.S.f.ambient = false; });
  await page.waitForTimeout(300);
  const off = await fps(page);
  info.annotations.push({ type: 'fps', description: `cenário ligado ${on} · desligado ${off}` });
  console.log(`[${info.project.name}] fps cenário ligado ${on} · desligado ${off}`);
  expect(on).toBeGreaterThan(3);
});
