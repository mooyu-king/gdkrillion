const CACHE = 'gdkrillion-28a27e468090b9ff-arcade-787205d202-rock-ae6334bc95f5';
const ASSETS = new Set(["/arcade/arcade.js","/arcade/arcade.css","/more-games.css","/assets/fortillion.css?v=d8d951486eab","/assets/site.css?v=f1beadb5c40c","/assets/site.js?v=6bb0a2640ff5","/images/fortillion-cover.webp","/images/fortillion-question-cards.webp","/images/gd-krillion-app-192.png","/images/gd-krillion-app-512.png","/images/gd-krillion-cover.webp","/images/gd-krillion-crowd.webp","/images/gd-krillion-favicon.png","/images/gd-krillion-logo.webp","/images/gd-krillion-rare.webp","/images/gd-krillion-topics.webp","/images/gdkrillion-kegillion-avatar-morgan.webp","/images/gdkrillion-kegillion-campus-cover.webp","/images/gdkrillion-kegillion-feedback-mia.webp","/images/gdkrillion-kegillion-host-mia.webp","/images/medical-krillion-cover.webp","/images/medical-krillion-scoring.webp","/images/medical-krillion-timing.webp","/images/medical-krillion-vocabulary.webp","/site.webmanifest"]);
const PAGES = new Set(["/","/guides/rare-vs-crowd/","/guides/daily-strategy/","/about/","/privacy-policy/","/contact/","/terms/","/medical-krillion/","/kegillion-game/","/xmasillion/","/marvel-krillion/","/fortillion/"]);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([...PAGES, ...ASSETS, '/offline.html'])));
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('gdkrillion-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        return await fetch(request);
      } catch {
        const cache = await caches.open(CACHE);
        const route = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
        return (PAGES.has(route) && await cache.match(route)) || await cache.match('/offline.html');
      }
    })());
    return;
  }
  if (ASSETS.has(url.pathname + url.search)) {
    event.respondWith(caches.open(CACHE).then(async (cache) => await cache.match(request) || fetch(request)));
  }
});
