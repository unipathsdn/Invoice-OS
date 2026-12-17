// الشبكة أولاً عشان التحديثات توصل طوالي، والنسخة المحفوظة لو النت قاطع
var CACHE = 'unipath-receipts';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(function (res) {
    if (res.ok) { var copy = res.clone(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(r, copy); })); }
    return res;
  }).catch(function () { return caches.match(r).then(function (hit) { return hit || Response.error(); }); }));
});
