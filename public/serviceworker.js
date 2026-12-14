const assets = [
  "/",
  "/index.html",
  "/css/style.css",
  "/js/app.js",
  "/frontEndData.json",
  "/manifest.json",
  "/images/logo.png",
  "/images/favicon.png",
  "/icons/icon-128x128.png",
  "/icons/icon-192x192.png",
  "/icons/icon-384x384.png",
  "/icons/icon-512x512.png",
  "/icons/desktop_screenshot.png",
  "/icons/mobile_screenshot.png",
];

const CATALOGUE_ASSETS = "catalogue-assets-v2";

// INSTALL - Store files in the cache
self.addEventListener("install", (evt) => {
  evt.waitUntil(
    caches
      .open(CATALOGUE_ASSETS)
      .then((cache) => {
        return cache.addAll(assets);
      })
      .then(() => self.skipWaiting()),
  );
});

// ACTIVATE - Remove outdated caches
self.addEventListener("activate", (evt) => {
  evt.waitUntil(
    caches
      .keys()
      .then((keys) => {
        return Promise.all(
          keys.map((key) => {
            if (
              key.startsWith("catalogue-assets") &&
              key !== CATALOGUE_ASSETS
            ) {
              return caches.delete(key);
            }
          }),
        );
      })
      .then(() => self.clients.claim()),
  );
});

// FETCH - Use cached files when offline
self.addEventListener("fetch", (evt) => {
  if (evt.request.method !== "GET") {
    return;
  }

  evt.respondWith(
    fetch(evt.request).catch(() => {
      return caches
        .open(CATALOGUE_ASSETS)
        .then((cache) => cache.match(evt.request))
        .then((response) => response || Response.error());
    }),
  );
});
