// Offline-first Service Worker — imports single-source-of-truth catalog from js/demos-data.js
importScripts('./js/demos-data.js');

const CACHE = 'fizikaszertar-v3';
const CORE_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/core.js',
  './js/demos-data.js',
  './js/qr.js',
  './data/demos.json',
  './manifest.json',
  './assets/favicon.svg',
  './assets/apple-touch-icon.png'
];
const ALL_ASSETS = CORE_ASSETS.concat((self.FIZIKA_DEMOS || []).map((d) => `./${d.file}`));

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ALL_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        if (res && res.ok && new URL(e.request.url).origin === self.location.origin) {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
