// Confere a sintaxe do script embutido no index.html e dos arquivos JS da raiz.
// Uso: node scripts/check-syntax.mjs
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const html = readFileSync('index.html', 'utf8');
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!inline.length) { console.error('Nenhum <script> embutido encontrado'); process.exit(1); }
const dir = mkdtempSync(join(tmpdir(), 'tf-'));
const files = inline.map((code, i) => { const f = join(dir, `inline-${i}.js`); writeFileSync(f, code); return f; });
files.push('env.js', 'badge.js');
let ok = true;
for (const f of files) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); console.log('ok  ', f.includes(dir) ? 'index.html <script>' : f); }
  catch (e) { ok = false; console.error('ERRO', f, '\n' + e.stderr.toString()); }
}
process.exit(ok ? 0 : 1);
