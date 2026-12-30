const CACHE_NAME = 'tabungan-zh-v5';
const ASSETS = [
    './',
    './index.html',
    './home.html',
    './wishlist.html',
    './Galeri.html',
    './luv.html',
    './login.html',
    './style.css',
    './manifest.json'
];

// Install: simpan file ke cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activate: bersihkan cache lama jika ada pembaruan
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch: tetap utamakan jaringan untuk data Firebase agar selalu real-time
self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('firebaseio.com') || event.request.url.includes('firebasedatabase.app')) {
    return;
  }
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
