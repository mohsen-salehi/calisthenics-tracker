// One-time migration: remove the old cache-first worker and its stale assets.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith("calisthenics-tracker-")).map(key=>caches.delete(key)));
  await self.registration.unregister();
  await self.clients.claim();
  const clients=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for(const client of clients) client.postMessage({type:"CALISTHENICS_CACHE_CLEARED"});
})()));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET") return;
  event.respondWith(fetch(event.request));
});
