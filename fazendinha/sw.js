// App da Fazendinha: busca sempre a pagina nova; sem internet abre a ultima guardada
var C = 'fazendinha';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // 24/12: 'no-cache' = confere com o site se mudou (antes usava a pagina guardada por ate 10 minutos)
  var q = e.request.mode === 'navigate' ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request, { cache: e.request.cache === 'default' ? 'no-cache' : e.request.cache });
  e.respondWith(q.then(function (r) {
    if (r.ok) { var k = r.clone(); caches.open(C).then(function (c) { c.put(e.request, k); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
