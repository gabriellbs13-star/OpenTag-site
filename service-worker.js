const cacheName = "opentag-cache-v2";
const assets = [
  "./",
  "./index.html",
  "./servicos.html",
  "./portfolio.html",
  "./contato.html",
  "./assets/css/style.css",
  "./assets/img/logo_opentag.png",
  "./manifest.json"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(assets))
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== cacheName).map(key => caches.delete(key)))
    )
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(cacheRes => cacheRes || fetch(e.request))
  );
});