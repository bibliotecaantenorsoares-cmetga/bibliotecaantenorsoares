// Guarda o programa no computador: abre na hora e sem internet; com internet, busca a versão nova para a próxima abertura.
const C='biblioteca-v1',L=['./','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const k=e.request.mode==='navigate'?'./':e.request;
  const p=caches.open(C);
  const rede=p.then(c=>fetch(k==='./'?new Request('./',{cache:'no-cache'}):k).then(r=>{if(r.ok)return c.put(k,r.clone()).then(()=>r);return r}));
  e.waitUntil(rede.catch(()=>{}));
  e.respondWith(p.then(c=>c.match(k)).then(r=>r||rede));
});
