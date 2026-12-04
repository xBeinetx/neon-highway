const V='neon-highway-v2';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./maskable-512.png','./apple-touch-icon.png'];
const LIB='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const CSS='https://fonts.googleapis.com/css2?family=Russo+One&family=Inter:wght@400;600&display=swap';
const EXT=['cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
const ok=r=>r&&(r.ok||r.type==='opaque');
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V);await c.addAll(CORE);
  for(const u of [LIB,CSS]){try{const r=await fetch(new Request(u,{mode:'no-cors'}));if(ok(r))await c.put(u,r)}catch(_){}}
  self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==V)await caches.delete(k);
  await self.clients.claim();
})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),own=u.origin===location.origin;
  if(!own&&!EXT.includes(u.hostname))return;
  e.respondWith((async()=>{
    const m=await caches.match(r,{ignoreSearch:own});if(m)return m;
    try{const res=await fetch(r);if(ok(res)){const c=await caches.open(V);c.put(r,res.clone())}return res}
    catch(err){if(r.mode==='navigate'){const f=await caches.match('./index.html');if(f)return f}throw err}
  })());
});
