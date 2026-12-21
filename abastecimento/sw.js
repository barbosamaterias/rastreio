// App do Abastecimento: so para o celular deixar "instalar" (sempre busca a versao nova na internet)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
