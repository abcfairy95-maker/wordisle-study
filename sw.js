const wiCache='wi-public-32', wiBase=self.registration.scope
const wiFiles=['install.html','isle.webmanifest','apple.png','icon.png','logo.png','','index.html','go/','go/index.html','mobile.html','study29.js','study.html','lite.html']
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url),path=url.origin+url.pathname
 if(e.request.method!=='GET'||!path.startsWith(wiBase)||!wiFiles.includes(path.slice(wiBase.length))||url.searchParams.has('code')||e.request.headers.has('authorization'))return
 e.stopImmediatePropagation()
 const cached=caches.open(wiCache).catch(()=>null)
 const live=fetch(e.request).then(async r=>{
  const c=await cached
  if(c&&r.status===200&&!r.redirected&&!(r.headers.get('cache-control')||'').includes('no-store')){
   try{await c.put(path,r.clone())}catch(err){}
  }
  return r
 })
 e.waitUntil(live.then(()=>{},()=>{}))
 e.respondWith((async()=>{
  const c=await cached
  let previous
  try{previous=c&&await c.match(path)}catch(err){}
  if(previous){
   const r=await Promise.race([live.catch(()=>null),new Promise(resolve=>setTimeout(()=>resolve(null),1800))])
   return r&&r.ok?r:previous
  }
  try{return await live}catch(err){
   if(c&&e.request.mode==='navigate'){
    for(const f of ['mobile.html','go/','go/index.html']){
     const r=await c.match(wiBase+f);if(r)return r
    }
   }
   return Response.error()
  }
 })())
})
