// Service Worker: guarda la app en caché para que funcione 100% offline.
// Sube CACHE (v2, v3…) cada vez que despliegues cambios para forzar la actualización.
const CACHE = 'gym-tracker-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  // Páginas: responde al instante desde caché y actualiza en segundo plano
  // (útil en el gimnasio con mala cobertura).
  if (req.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then(async c => {
      const cached = await c.match('./index.html');
      const net = fetch(req).then(res => { if (res.ok) c.put('./index.html', res.clone()); return res; }).catch(() => cached);
      return cached || net;
    }));
    return;
  }

  // Resto de archivos: caché primero, red como respaldo.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
