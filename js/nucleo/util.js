// Utilitários sem dependência: sorteio, formatação, cores e interpolação.
// Expõe: rnd, fmt, shRnd, RGBC, rgbOf, shc, cl01, sst
const rnd=(a,b)=>a+Math.random()*(b-a);
const fmt=n=>Math.round(n).toLocaleString('pt-BR');
const shRnd=(a,b)=>Math.min(a,b)+Math.random()*Math.abs(b-a);
const RGBC={},rgbOf=h=>RGBC[h]||(RGBC[h]=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
const shc=(c,f)=>`rgb(${Math.min(255,c[0]*f)|0},${Math.min(255,c[1]*f)|0},${Math.min(255,c[2]*f)|0})`;
const cl01=v=>v<0?0:v>1?1:v,sst=(a,b,v)=>{const t=cl01((v-a)/(b-a));return t*t*(3-2*t)};
