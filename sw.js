/* Jamia TEST PWA Service Worker — Versioned & Self-Updating */
const CACHE_VERSION = 'jamia-pwa-v2.0.3-green';
const PRECACHE = [
  './offline.html?v=2.0.3',
  './manifest.json?v=2.0.3',
  './icons/icon-192.png?v=2.0.3',
  './icons/icon-512.png?v=2.0.3',
  './icons/icon-maskable-512.png?v=2.0.3',
  './icons/apple-touch-icon-180.png?v=2.0.3',
  './icons/favicon-32.png?v=2.0.3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never cache external Google Apps Script responses in the wrapper SW
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML & config.js so updates appear immediately
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/config.js')) {
    event.respondWith(
      fetch(req).catch(() => caches.match('./offline.html?v=2.0.3'))
    );
    return;
  }

  // Cache-first for versioned static icons & manifest
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      if (res && res.status === 200) {
        const clone = res.clone();
        caches.open(CACHE_VERSION).then((c) => c.put(req, clone));
      }
      return res;
    }))
  );
});
