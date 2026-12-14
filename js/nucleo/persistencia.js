// Persistência: todo acesso ao localStorage passa por aqui.
// KP separa os saves por ambiente (produção sem prefixo, hml_, dev_). Chaves: tf_s (ajustes S), tf_meta (progresso M), tf_ads (telemetria T).
const KP=(window.TF_ENV&&TF_ENV.prefix)||'';
const ldJ=(k,d)=>{try{const v=localStorage.getItem(KP+k);return v?JSON.parse(v):d}catch(e){return d}};
const svJ=(k,v)=>{try{localStorage.setItem(KP+k,JSON.stringify(v))}catch(e){}};
