const prefix = "gaudi:" + self.registration.scope + ":";
const cacheName = prefix + "architecture-games-3";
const files = [
  "./", "./index.html", "./style.css?v=3", "./story.js", "./visit.js?v=2", "./photo-credits.js?v=3", "./game.js?v=2", "./architecture.js?v=3",
  "./app.webmanifest", "./app-icon.png", "./app-icon-192.png", "./apple-icon.png", "./barcelona.webp",
  "./photos/sagrada-2023.webp", "./photos/batllo.webp", "./photos/mila.webp",
  "./photos/vicens.webp", "./photos/park.webp", "./photos/palau.webp", "./photos/batllo-sant-jordi.webp", "./photos/nacimiento-marina.webp", "./photos/nacimiento-terrestre.webp"
];
const urls = new Set(files.map(file => new URL(file,self.registration.scope).href));
self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))
  )));
});
self.addEventListener("fetch", event => {
  const {request} = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.open(cacheName).then(cache => cache.match("./index.html"))));
  } else if (urls.has(request.url)) {
    event.respondWith(caches.open(cacheName).then(async cache => await cache.match(request) || fetch(request)));
  }
});
