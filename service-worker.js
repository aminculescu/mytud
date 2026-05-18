const CACHE_NAME = "tudelftapp-v5";
const FILES_TO_CACHE = [
  "./?v=5",
  "./index.html",
  "./manifest.webmanifest?v=5",
  "./assets/icon-180.png?v=5",
  "./assets/icon-192.png?v=5",
  "./assets/icon-512.png?v=5",
  "./assets/profile-photo.png",
  "./assets/profile-photo-128.png"
];

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE)));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
