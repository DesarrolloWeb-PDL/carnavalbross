// Carna-Bros — Service Worker (offline-first)
// Cachea todos los archivos del juego en la instalación y los sirve
// sin conexión. Actualizar CACHE_VERSION fuerza la revalidación.

const CACHE_VERSION = 'v21';
const CACHE_NAME = `carna-bros-${CACHE_VERSION}`;
const ASSETS = [
  './',
  './index.html',
  './juego.html',
  './descripcion.html',
  './landing.css',
  './manifest.webmanifest',
  './icon.png',
  './icon-192.png',
  './icon-maskable.png',
  './apple-touch-icon.png',
  './escenario.svg',
  // Sprites de la landing y la descripción
  './sprites/hero-turtle.png', './sprites/hero-eagle.png',
  './sprites/hero-lion.png', './sprites/hero-hummingbird.png',
  './sprites/rival-turtle.png', './sprites/rival-eagle.png',
  './sprites/rival-lion.png', './sprites/rival-hummingbird.png',
  './sprites/elder-turtle.png', './sprites/elder-eagle.png',
  './sprites/elder-lion.png', './sprites/elder-hummingbird.png',
  './sprites/alegory-snake.png', './sprites/alegory-ship.png',
  './sprites/alegory-dragon.png', './sprites/alegory-spider.png',
  './sprites/enemy-pasista.png', './sprites/enemy-confeti.png',
  './sprites/enemy-borrachin.png', './sprites/enemy-caretta.png',
  './sprites/enemy-despistado.png', './sprites/enemy-brasa.png',
  './sprites/enemy-batero.png', './sprites/enemy-punga.png',
  './sprites/enemy-baiana.png', './sprites/enemy-vendedor.png',
  './sprites/enemy-lanzanieve.png',
  './sprites/obj-pluma.png', './sprites/obj-tambor.png',
  './sprites/obj-ritmo.png', './sprites/obj-passaporte.png',
  './sprites/obj-abalorio.png', './sprites/obst-carro.png',
  './sprites/reina.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// La app pedida desde el modal "ACTUALIZAR" puede pedir el cambio inmediato
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;

  // Cache-first: el juego es un archivo fijo, lo local manda.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok && request.url.startsWith(location.origin)) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => {
        // Solo las NAVEGACIONES caen al index. Un asset que falla falla limpio:
        // nunca devolver HTML como imagen (eso causaba los recuadros rotos).
        if (request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
