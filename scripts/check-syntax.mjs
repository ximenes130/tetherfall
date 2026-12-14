// Confere a sintaxe dos scripts do jogo, na ordem em que o index.html os carrega.
// Acusa arquivo listado que não existe e arquivo em js/ que o index.html não carrega.
// Uso: node scripts/check-syntax.mjs
import { readFileSync, existsSync, readdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const html = readFileSync('index.html', 'utf8');
const srcs = [...html.matchAll(/<script src="([^"?:]+)[^"]*"/g)].map(m => m[1]);
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.js') ? [join(d, e.name).replaceAll('\\', '/')] : []);
let ok = true;
const err = (...m) => { ok = false; console.error('ERRO', ...m); };

for (const f of srcs) if (!existsSync(f)) err(f, 'listado no index.html, mas não existe');
for (const f of walk('js')) if (!srcs.includes(f)) err(f, 'existe, mas o index.html não carrega');
const hrefs = [...html.matchAll(/<link rel="stylesheet" href="(css\/[^"?]+)[^"]*"/g)].map(m => m[1]);
for (const f of hrefs) if (!existsSync(f)) err(f, 'listado no index.html, mas não existe');
for (const f of readdirSync('css').filter(n => n.endsWith('.css')).map(n => 'css/' + n)) if (!hrefs.includes(f)) err(f, 'existe, mas o index.html não carrega');

const dir = mkdtempSync(join(tmpdir(), 'tf-'));
const files = inline.map((code, i) => { const f = join(dir, `inline-${i}.js`); writeFileSync(f, code); return f; });
files.push(...srcs.filter(existsSync));
for (const f of files) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe', env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' } }); }
  catch (e) { err(f, '\n' + e.stderr.toString()); }
}
console.log(`${ok ? 'ok' : 'falhou'}: ${files.length} scripts`);
process.exit(ok ? 0 : 1);
