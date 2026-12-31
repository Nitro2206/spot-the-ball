const C='stb-v1',F=['./','./index.html','./piper.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const keep=(req,r)=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(req,k))}return r};
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;const u=new URL(e.request.url);
 // the voice file is saved by the game itself
 if(u.hostname.endsWith('huggingface.co')||u.hostname.endsWith('.hf.co'))return;
 // voice engine files never change: saved copy first
 if(u.hostname=='cdn.jsdelivr.net'||u.hostname=='cdnjs.cloudflare.com')return e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>keep(e.request,r))));
 // the game: newest copy when online, saved copy when not
 e.respondWith(fetch(e.request).then(r=>keep(e.request,r)).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))))});
