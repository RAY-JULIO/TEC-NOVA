var CACHE = "tecnova-v1";
var CORE = ["./", "./index.html", "./pagina.html", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    })
  );
});

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request).then(function (r) {
      return (
        r ||
        fetch(e.request)
          .then(function (res) {
            var cp = res.clone();
            caches.open(CACHE).then(function (c) { c.put(e.request, cp); });
            return res;
          })
          .catch(function () {
            return caches.match("./index.html");
          })
      );
    })
  );
});
