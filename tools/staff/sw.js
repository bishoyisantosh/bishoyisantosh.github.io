const version='staff-mobile-v1',base=self.registration.scope;
const files=['./','manifest.webmanifest','icon192.png','icon512.png'].map(p=>new URL(p,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(version);await c.addAll(files.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const v of await caches.keys())if(v.startsWith('staff-mobile-')&&v!==version)await caches.delete(v);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url);u.search='';if(u.href===base+'index.html')u.href=base;
if(e.request.method!=='GET'||!files.includes(u.href))return;
e.respondWith((async()=>{const c=await caches.open(version);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok&&!r.redirected){await c.put(u.href,r.clone());return r}return await c.match(u.href)||r}catch{return await c.match(u.href)||Response.error()}})())
})
