// Offline copy of the web app (the iPhone Home Screen version).
// scripts/build-web.js fills in the cache name, the stamp of this version and the file list.
const CACHE = "canteen-2.0.0-52114707";
const STAMP = "578ddd68";
const FILES = ["./","app.js?v=578ddd68","apple-touch-icon.png","excel.js?v=578ddd68","favicon.svg","icon-192.png","icon-512.png","index.html","manifest.webmanifest","maskable-512.png","styles.css?v=578ddd68","sync.js?v=578ddd68","vendor/exceljs.min.js","visuals.js?v=578ddd68"];

// Every version keeps its own complete set of files. Just after an update the internet can still hand out
// an older file; then the set is not used, and the phone tries again the next time the app is opened.
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(FILES.map(async f => {
      const res = await fetch(f, { cache: 'no-cache' });
      const stamped = f === './' || f === 'index.html' || f.includes('?v=');
      if (!res.ok || (stamped && !(await res.clone().text()).includes(STAMP))) throw new Error('not ready yet: ' + f);
      await cache.put(f, res);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('canteen-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// The page: ask the internet first, so a new version shows the next time the app is opened, but give up
// after 3 seconds and use the saved copy, so a slow or missing connection never blocks the app.
// Its files are asked for by version (app.js?v=...), so a saved one is always the right one.
// Anything else (cloud sync, bill photos) is left to the network.
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const own = url.searchParams.has('v') && await cache.match(req);
    if (own) return own;
    const fromNet = req.mode === 'navigate' ? fetch(req, { cache: 'no-cache' }).catch(() => fetch(req)) : fetch(req);
    const timeout = new Promise(r => setTimeout(r, 3000));
    try {
      const res = await Promise.race([fromNet, timeout]);
      if (res && res.status < 500) return res;
    } catch (err) { /* offline */ }
    const saved = await cache.match(req, { ignoreSearch: true });
    return saved || fromNet;
  })());
});
