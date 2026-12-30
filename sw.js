const key='isle-online-34.1'
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==location.origin||url.pathname.includes('/api/')||url.pathname.endsWith('courses.json')||req.headers.has('authorization')||!(/\.(mp3|wav|js|png|html)$/.test(url.pathname)||url.pathname.endsWith('/')))return;
 e.respondWith((async()=>{
 const cache=await caches.open(key),saved=await cache.match(req)
 if(saved&&req.mode!=='navigate')return saved
 try{const r=await fetch(req);if(r.status===200&&!r.redirected&&!/no-store/.test(r.headers.get('cache-control')||''))await cache.put(req,r.clone()).catch(()=>{});return r}
 catch(err){return saved||await cache.match(new URL('./index.html',self.registration.scope).href)||Response.error()}
 })())
})
