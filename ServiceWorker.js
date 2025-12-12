const CACHE_NAME = 'aetheria-cache-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/manifest.json',
    
    // DATA
    '/data/config.json',
    '/data/elements.json',
    '/data/classes.json',
    '/data/enemies.json',
    '/data/loot.json',
    
    // SCRIPTS
    '/scripts/game.js',
    '/scripts/modules/DataLoader.js',
    '/scripts/modules/Entity.js',
    '/scripts/modules/Player.js',
    '/scripts/modules/Enemy.js',
    '/scripts/modules/Combat.js',
    '/scripts/modules/UI.js',
    '/scripts/modules/LootSystem.js',
    
    // STYLES
    '/styles/main.css',
    '/styles/animations.css',
    '/styles/ui.css',
    '/styles/inventory.css',
    
    // ICONS (Necesarios para la PWA)
    '/icons/icon-192x192.png',
    '/icons/icon-512x512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Devuelve el recurso de la caché si existe, si no, lo busca en la red.
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});
