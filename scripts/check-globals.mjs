// Os arquivos de js/ são scripts clássicos e compartilham o escopo global.
// Acusa nome declarado no nível de topo em mais de um arquivo e nomes que o navegador não deixa redeclarar.
// Uso: node scripts/check-globals.mjs
import { readFileSync } from 'node:fs';

const BAN = new Set(['top', 'location', 'document', 'window', 'self', 'name', 'status', 'parent', 'frames', 'history', 'navigator', 'event']);
const html = readFileSync('index.html', 'utf8');
const srcs = [...html.matchAll(/<script src="(js\/[^"?]+)[^"]*"/g)].map(m => m[1]);

// Profundidade de chaves no início de cada linha, ignorando strings, templates e comentários.
function depths(src) {
  const out = []; let d = 0, i = 0, q = null, tpl = [];
  out.push(0);
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (c === '\n') { out.push(q ? -1 : d); i++; continue; }
    if (q === '//') { i++; if (src[i] === '\n') q = null; continue; }
    if (q === '/*') { if (c === '*' && n === '/') { q = null; i += 2 } else i++; continue; }
    if (q === "'" || q === '"') { if (c === '\\') i += 2; else { if (c === q) q = null; i++ } continue; }
    if (q === '`') {
      if (c === '\\') i += 2;
      else if (c === '`') { q = null; i++ }
      else if (c === '$' && n === '{') { tpl.push(d); d++; q = null; i += 2 }
      else i++;
      continue;
    }
    if (c === '/' && n === '/') { q = '//'; i += 2; continue; }
    if (c === '/' && n === '*') { q = '/*'; i += 2; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; i++; continue; }
    if (c === '{') d++;
    else if (c === '}') { d--; if (tpl.length && d === tpl.at(-1)) { tpl.pop(); q = '`' } }
    i++;
  }
  return { out, end: d };
}

const seen = new Map();
let ok = true;
const err = m => { ok = false; console.error('ERRO ' + m); };
for (const f of srcs) {
  const src = readFileSync(f, 'utf8'), { out, end } = depths(src);
  if (end !== 0) err(`${f}: chaves desbalanceadas (${end}); a checagem deste arquivo não é confiável`);
  src.split('\n').forEach((line, k) => {
    if (out[k] !== 0) return;
    const m = line.match(/^(?:const|let|var|class|(?:async )?function\*?)\s+(.*)/);
    if (!m) return;
    const names = /^(?:const|let|var)/.test(line)
      ? [...m[1].matchAll(/(?:^|,)\s*([A-Za-z_$][\w$]*)\s*=(?!>)/g)].map(x => x[1])
      : [m[1].match(/^([A-Za-z_$][\w$]*)/)?.[1]].filter(Boolean);
    for (const n of names) {
      if (BAN.has(n)) err(`${f}: "${n}" colide com propriedade de window`);
      if (seen.has(n) && seen.get(n) !== f) err(`"${n}" declarado em ${seen.get(n)} e ${f}`);
      seen.set(n, f);
    }
  });
}
console.log(`${ok ? 'ok' : 'falhou'}: ${seen.size} nomes globais em ${srcs.length} arquivos`);
process.exit(ok ? 0 : 1);
