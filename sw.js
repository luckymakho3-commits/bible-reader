// Offline cache for the Bible reader. Bump CACHE when any cached file changes.
const CACHE = 'bible-reader-v24';
const ASSETS = [
  './',
  './index.html',
  './bible_data.js',
  './daily.js',
  './red_letters.js',
  './manifest.webmanifest',
  './favicon.ico',
  './splash.jpg',
  './daily-bg/photo-2437297.jpg',
  './daily-bg/photo-4464348.jpg',
  './daily-bg/photo-11300496.jpg',
  './daily-bg/photo-5519824.jpg',
  './daily-bg/photo-2986355.jpg',
  './daily-bg/photo-3266537.jpg',
  './daily-bg/photo-3498367.jpg',
  './daily-bg/photo-3312669.jpg',
  './daily-bg/photo-842711.jpg',
  './daily-bg/photo-935944.jpg',
  './icons/icon-192-v17.png',
  './icons/icon-512-v17.png',
  './icons/apple-touch-icon-v17.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    // 'reload' bypasses the browser's HTTP cache, so the copies stored here are the newest files on the server
    caches.open(CACHE)
      .then((cache) => Promise.all(ASSETS.map((url) => fetch(new Request(url, { cache: 'reload' })).then((res) => {
        if (!res.ok) throw new Error('failed to cache ' + url);
        return cache.put(url, res);
      }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache-first for the app's own files; anything missing is fetched once and kept.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
