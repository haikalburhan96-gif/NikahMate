// NikahMate offline support for the iPhone / web version.
// Raise CACHE when you release a new version so phones pick up the update.
const CACHE = 'nikahmate-1.0.24';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png',
  './fonts/great-vibes-latin-400-normal.woff2', './fonts/great-vibes-latin-ext-400-normal.woff2',
  './fonts/cormorant-garamond-latin-600-normal.woff2', './fonts/cormorant-garamond-latin-600-italic.woff2',
  './fonts/cormorant-garamond-latin-700-normal.woff2',
  './kad/index.html', './ekad/engine.js?v=1', './ekad/engine.css?v=1', './ekad/lib/lz-string.min.js'
];
// e-Kad designs and their fonts are saved the first time they are opened (see fetch below).
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Pages: try the network first so updates arrive, fall back to the saved copy offline.
    // The guest invitation (kad/) is kept apart from the app page.
    const isKad = /\/kad\/(index\.html)?$/.test(new URL(req.url).pathname);
    const key = isKad ? './kad/index.html' : './index.html';
    e.respondWith(fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
      return r;
    }).catch(() => caches.match(key)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    // Keep e-Kad designs and fonts for offline use once they have been loaded.
    if (r.ok && /\/(ekad|fonts)\//.test(new URL(req.url).pathname)) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
