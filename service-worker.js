/* MathVerse service worker.
   Bump VERSION on every deploy. Old caches are deleted, files are always requested from the
   server first (bypassing the browser's HTTP cache), and the cache is used only when offline. */
const VERSION = '2026-12-31-3';
const CACHE_NAME = 'mathverse-shell-' + VERSION;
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
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.all(APP_SHELL.map(url =>
        fetch(new Request(url, { cache: 'reload' })).then(res => res.ok ? cache.put(url, res) : null).catch(() => null)
      )))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request, { cache: 'no-store' })
      .then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(request, { ignoreSearch: true }).then(hit =>
          hit || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error())
        )
      )
  );
});
