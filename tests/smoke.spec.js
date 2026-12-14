const { test, expect } = require('@playwright/test');
const { boot, toHangar, offer, startContract, finishContract } = require('./helpers');

test('carrega, abre o hangar e mostra 3 contratos', async ({ page }) => {
  const errors = await boot(page);
  await toHangar(page);
  await expect(page.locator('#hgBoard .ct')).toHaveCount(3);
  expect(errors).toEqual([]);
});

test('todos os arquivos locais carregam e os ganchos de teste existem', async ({ page }) => {
  const bad = [];
  page.on('response', r => { if (r.status() >= 400 && !r.url().endsWith('favicon.ico')) bad.push(`${r.status()} ${r.url()}`); });
  page.on('requestfailed', r => { if (!/fonts\.(googleapis|gstatic)/.test(r.url())) bad.push(`falhou ${r.url()}`); });
  const errors = await boot(page);
  const keys = await page.evaluate(() => Object.keys(window.TF));
  for (const k of ['GEN', 'R3', 'CL', 'QT', 'BIO', 'mkSector', 'board', 'endRun', 'openHangar', 'spawnWave', 'G', 'M', 'S', 'mode']) expect(keys).toContain(k);
  expect(bad).toEqual([]);
  expect(errors).toEqual([]);
});

test('save usa o prefixo do ambiente', async ({ page }) => {
  await boot(page);
  await toHangar(page);
  const env = await page.evaluate(() => window.TF_ENV);
  await startContract(page, offer('smoke'));
  await finishContract(page);
  const keys = await page.evaluate(() => Object.keys(localStorage));
  expect(keys).toContain(env.prefix + 'tf_meta');
  if (env.prefix) expect(keys).not.toContain('tf_meta');
});

test('Three.js carrega do vendor e o 3D liga', async ({ page }) => {
  const errors = await boot(page);
  const cdn = [];
  page.on('request', r => { if (r.url().includes('cdnjs')) cdn.push(r.url()); });
  await toHangar(page);
  await startContract(page, offer('tres'));
  await page.waitForFunction(() => TF.R3.ok || TF.R3.fail, null, { timeout: 30_000 });
  expect(await page.evaluate(() => TF.R3.ok)).toBe(true);
  expect(cdn).toEqual([]);
  expect(errors).toEqual([]);
});

test('contrato completo: jogar, cumprir e voltar ao hangar', async ({ page }) => {
  const errors = await boot(page);
  await toHangar(page);
  await startContract(page, offer('ciclo'));
  await page.waitForTimeout(1500);
  await finishContract(page);
  await expect(page.locator('#hgBoard .ct')).toHaveCount(3);
  expect(errors).toEqual([]);
});
