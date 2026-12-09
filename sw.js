// HR & Labour Law Daily — service worker: app shell cached for offline use; news data always fetched fresh first.
const SHELL = 'hrld-shell-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k !== 'hrld-data').map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // News data: network first, fall back to the last copy.
  if (url.pathname.endsWith('/data.json')) {
    e.respondWith(
      fetch(e.request).then((r) => {
        const copy = r.clone();
        caches.open('hrld-data').then((c) => c.put('data.json', copy));
        return r;
      }).catch(() => caches.match('data.json', { cacheName: 'hrld-data' }))
    );
    return;
  }
  // Same-origin app files: cache first, refresh in the background.
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(e.request).then((hit) => {
        const net = fetch(e.request).then((r) => {
          if (r.ok) caches.open(SHELL).then((c) => c.put(e.request, r.clone()));
          return r;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
