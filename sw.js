// Service worker minimo: serve solo a rendere il sito installabile.
// Non salva nulla in memoria, così la radio e la playlist restano sempre aggiornate.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
