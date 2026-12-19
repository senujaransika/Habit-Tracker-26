const CACHE_NAME = "habit-tracker-v5";
const ASSETS = ["./","./index.html","./manifest.json","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS.map((u) => new Request(u, {cache: "reload"})))));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Network first, so new versions show up on the next open; cache is the offline fallback.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const req = event.request.mode === "navigate" ? new Request(event.request.url, {cache: "no-cache"}) : event.request;
  event.respondWith(
    fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
      return res;
    }).catch(() => caches.match(event.request).then((m) => m || caches.match("./index.html")))
  );
});
