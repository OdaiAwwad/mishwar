// يخلي التطبيق يشتغل بدون إنترنت: بنجرّب النت 3 ثواني، وإذا ما رد بنفتح النسخة المحفوظة.
// ما بتحتاج تغيّر إشي هون مع كل تحديث.
const C='mishwar';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const net=fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r});
  const cached=()=>caches.match(e.request).then(m=>m||caches.match('index.html'));
  const timeout=new Promise(res=>setTimeout(res,3000)).then(()=>caches.match(e.request));
  e.respondWith(Promise.race([net,timeout]).then(r=>r||net).catch(cached));
});
