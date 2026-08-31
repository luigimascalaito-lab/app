/* Service worker del dizionario English ⇄ Romagnol.
   Strategia: cache-first su tutto (il dizionario è un file statico e non cambia
   fra un aggiornamento e l'altro), con rete di riserva. Per cambiare versione
   dei file basta incrementare VERSIONE: la vecchia cache viene eliminata. */

const VERSIONE = 'dizioneri-en-v2';
const RISORSE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icona.svg',
  './icona-192.png',
  './icona-512.png',
  './icona-512-maskable.png',
  './icona-apple-180.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(VERSIONE)
      .then(function (c) { return c.addAll(RISORSE); })
      .then(function () { return self.skipWaiting(); })
      .catch(function () { /* una risorsa mancante non deve bloccare l'installazione */ })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (chiavi) {
      return Promise.all(chiavi.map(function (k) {
        return k === VERSIONE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (risposta) {
      if (risposta) return risposta;
      return fetch(e.request).then(function (rete) {
        if (rete && rete.status === 200 && rete.type === 'basic') {
          var copia = rete.clone();
          caches.open(VERSIONE).then(function (c) { c.put(e.request, copia); });
        }
        return rete;
      }).catch(function () {
        // offline e risorsa non in cache: per le navigazioni si serve l'app
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    })
  );
});
