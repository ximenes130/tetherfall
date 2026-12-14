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
  const own = [];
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
      seen.set(n, f); own.push(n);
    }
  });
  // Cabeçalho: a linha "// Expõe:" (e continuações "//   ") lista exatamente os nomes de topo do arquivo.
  const L = src.split('\n'), h = L.findIndex(l => l.startsWith('// Expõe:'));
  if (h < 0 || h > 3) { err(`${f}: falta a linha "// Expõe:" no cabeçalho`); continue; }
  let txt = L[h].slice(9); for (let i = h + 1; L[i]?.startsWith('//   '); i++) txt += ' ' + L[i].slice(2);
  const decl = txt.trim() === '(nada)' ? [] : txt.split(',').map(x => x.trim()).filter(Boolean);
  const miss = own.filter(n => !decl.includes(n)), extra = decl.filter(n => !own.includes(n));
  if (miss.length) err(`${f}: cabeçalho não lista ${miss.join(', ')}`);
  if (extra.length) err(`${f}: cabeçalho lista ${extra.join(', ')}, que não está declarado no arquivo`);
}
console.log(`${ok ? 'ok' : 'falhou'}: ${seen.size} nomes globais em ${srcs.length} arquivos`);
process.exit(ok ? 0 : 1);
