// Zeka 10: internet varsa her zaman yeni sürümü alır, yoksa telefondaki kopyayı açar.
const C='zeka10';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||r.mode!=='navigate')return;
 e.respondWith((async()=>{
  const c=await caches.open(C),old=await c.match('./');
  const net=fetch(r.url,{cache:'no-cache'}).then(async x=>{if(x.ok&&!x.redirected)await c.put('./',x.clone());return x});
  net.catch(()=>{});
  if(!old)return net;
  try{const x=await Promise.race([net,new Promise((_,n)=>setTimeout(n,5000))]);return x&&x.ok?x:old}catch(_){return old}
 })());
});
