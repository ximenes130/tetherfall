// Service worker do PWA: rede primeiro, cache só como reserva para jogar sem conexão.
// Cada deploy traz ?v=commit nos endereços; o cache guarda uma cópia por caminho (ignora a query).
const CACHE='tf-'+self.registration.scope;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const cacheable=u=>u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
self.addEventListener('fetch',e=>{const rq=e.request,u=new URL(rq.url);if(rq.method!=='GET'||!cacheable(u))return;
 e.respondWith(fetch(rq).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();e.waitUntil(caches.open(CACHE).then(async c=>{await c.delete(rq,{ignoreSearch:true});await c.put(rq,cp)}))}return r})
  .catch(()=>caches.open(CACHE).then(c=>c.match(rq,{ignoreSearch:true})).then(r=>r||Response.error())))});
