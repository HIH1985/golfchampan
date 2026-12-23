// Permite abrir y recargar la app sin cobertura (tras haberla abierto una vez con internet)
const CACHE = 'golfchampan-1';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.add(new Request('./', { cache: 'reload' }))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  // Primero internet (máx. 3 s) para tener la última versión; si no, la copia guardada
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(e.request).then(r => { if (r.ok) cache.put('./', r.clone()); return r; });
    net.catch(() => {});
    try {
      return await Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]);
    } catch (err) {
      return (await cache.match('./')) || net;
    }
  })());
});
