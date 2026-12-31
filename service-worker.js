const CACHE_NAME = 'mathverse-shell-v2';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/core.js',
  './js/main.js',
  './js/games/balance-temple.js',
  './js/games/bond-blitz.js',
  './js/games/prime-hunter.js',
  './js/games/fraction-pizza.js',
  './js/games/highway-dodge.js',
  './js/games/geometry-builder-3d.js',
  './js/games/number-line-jump.js',
  './js/games/memory-match.js',
  './js/games/pattern-detective.js',
  './js/games/dice-math-3d.js',
  './js/games/angle-master.js',
  './js/games/zombie-saga.js',
  './js/games/dragon-duel.js',
  './js/games/kingdom-conquest.js',
  './js/games/number-maze.js',
  './js/games/coordinate-battle.js',
  './js/games/code-vault.js',
  './js/games/math-fortress.js',
  './js/games/market-tycoon.js',
  './js/games/graph-rider.js',
  './js/games/cross-sums.js',
  './js/games/probability-lab.js',
  './js/games/target-strike.js',
  './js/games/sky-builder.js',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
  );
  self.clients.claim();
});

/* Network first, so a new deploy is picked up straight away; the cache is only the offline fallback. */
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request).then(hit => hit || caches.match('./index.html')))
  );
});
