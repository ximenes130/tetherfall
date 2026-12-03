// Utilitários dos testes. O jogo expõe ganchos em window.TF (estado G, meta M, ajustes S, geradores etc.).

const BIOMAS = ['gelo', 'nebulosa', 'ferro', 'cemiterio', 'gigante', 'vazio', 'ions'];

// Carrega o jogo sem fontes externas e devolve a lista de erros de página.
async function boot(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.goto('/index.html');
  await page.waitForFunction(() => window.TF && window.TF.GEN);
  return errors;
}

async function toHangar(page) {
  await page.click('#bPlay');
  await page.waitForSelector('#hgGo', { state: 'visible' });
}

// Oferta de contrato no formato do quadro. cl: cláusulas, fav: condições favoráveis, pt: porte.
function offer(seed, extra = {}) {
  return { seed, cl: [], fav: [], pr: 0, lv: 1, tag: 'teste', pt: 'pad', qf: 0.5, ...extra };
}

// Inicia um contrato com a oferta dada, fecha o briefing e remove as ondas (mantém o cobrador).
async function startContract(page, o) {
  await page.evaluate(o => {
    TF.M.board = [o, { ...o, seed: o.seed + 'b', cl: [] }, { ...o, seed: o.seed + 'c', cl: [] }];
    TF.M.bpick = 0;
  }, o);
  if (!(await page.isVisible('#hgGo'))) { await page.evaluate(() => TF.openHangar()); }
  await page.waitForSelector('#hgGo', { state: 'visible' });
  await page.click('#hgGo');
  await page.waitForFunction(() => TF.G && TF.G.sec);
  await page.evaluate(() => { document.getElementById('brief').classList.remove('show'); });
}

// Encerra o contrato cumprido e volta ao hangar.
async function finishContract(page) {
  await page.evaluate(() => { const G = TF.G; G.credits = G.quota + 200; TF.endRun(true); });
  await page.waitForSelector('#bNext', { state: 'visible' });
  await page.click('#bNext');
}

// Primeira semente encontrada para cada bioma.
async function biomeSeeds(page) {
  return page.evaluate(B => {
    const o = {};
    for (let i = 0; i < 2000 && Object.keys(o).length < B.length; i++) {
      const s = 'bio' + i, k = TF.mkSector(s).vis.bk;
      if (!o[k]) o[k] = s;
    }
    return o;
  }, BIOMAS);
}

// Quadros por segundo medidos com requestAnimationFrame.
async function fps(page, ms = 1500) {
  return page.evaluate(ms => new Promise(r => {
    let n = 0; const t0 = performance.now();
    const f = () => { n++; performance.now() - t0 < ms ? requestAnimationFrame(f) : r(Math.round(n * 1000 / ms)); };
    requestAnimationFrame(f);
  }), ms);
}

module.exports = { BIOMAS, boot, toHangar, offer, startContract, finishContract, biomeSeeds, fps };
