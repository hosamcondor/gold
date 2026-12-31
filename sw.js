// الشبكة الأول دايمًا عشان الأسعار ما تبقاش قديمة. النسخة المحفوظة للاحتياط لو مفيش نت
const K='gold-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gold-')&&x!==K).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(K).then(x=>x.put(u.pathname,c)))}return r}).catch(async()=>(await caches.match(u.pathname))||Response.error()));
});
