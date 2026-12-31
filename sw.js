'use strict';
// Incrémenter RELEASE à chaque publication modifiant les fichiers mis en cache.
const RELEASE = '1.4.3';
const SCOPE = self.registration.scope;
const CACHE_PREFIX = `chaos-blanket:${SCOPE}:`;
const CACHE = `${CACHE_PREFIX}${RELEASE}`;
const url = path => new URL(path, SCOPE).href;
const ENTRY = url('./index.html');
const SHELL = [ENTRY, ...[
  './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png',
  './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
].map(url)];
const ASSETS = new Set(SHELL.slice(1));

self.addEventListener('install', event => {
  // Ne pas activer de force une mise à jour pendant un tirage en cours.
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(path => new Request(path, {cache: 'reload'})));
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Les autres applications du même domaine ne sont jamais touchées.
    for (const key of await caches.keys()) {
      if (key.startsWith(CACHE_PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const target = new URL(request.url);
  if (target.origin !== self.location.origin) return;
  const entry = new URL(ENTRY);
  const root = new URL(SCOPE);
  if (request.mode === 'navigate' && (target.pathname === root.pathname || target.pathname === entry.pathname)) {
    // Réseau en priorité; la dernière version chargée reste accessible hors ligne.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request, {cache: 'no-cache'});
        if (response.ok && (response.headers.get('content-type') || '').includes('text/html')) {
          try { await cache.put(ENTRY, response.clone()); } catch (_) { /* quota éventuel */ }
          return response;
        }
        return (await cache.match(ENTRY)) || response;
      } catch (_) {
        return (await cache.match(ENTRY)) || new Response('Application indisponible hors ligne. Reconnectez-vous.', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
      }
    })());
  } else if (ASSETS.has(target.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
