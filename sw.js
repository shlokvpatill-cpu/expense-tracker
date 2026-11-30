// Offline copy of the web app (the iPhone Home Screen version).
// scripts/build-web.js fills in the cache name and the file list.
const CACHE = "canteen-1.8.0-90691af2";
const FILES = ["./","app.js","apple-touch-icon.png","excel.js","favicon.svg","icon-192.png","icon-512.png","index.html","manifest.webmanifest","maskable-512.png","styles.css","sync.js","vendor/exceljs.min.js"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('canteen-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// The app's own files: try the internet first so updates arrive straight away, but give up
// after 3 seconds and use the saved copy, so a slow or missing connection never blocks the app.
// Anything else (cloud sync, bill photos) is left to the network.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const fromNet = fetch(req).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    });
    const timeout = new Promise(r => setTimeout(r, 3000));
    try {
      const res = await Promise.race([fromNet, timeout]);
      if (res) return res;
    } catch (err) { /* offline */ }
    const saved = await cache.match(req, { ignoreSearch: true });
    return saved || fromNet;
  })());
});
