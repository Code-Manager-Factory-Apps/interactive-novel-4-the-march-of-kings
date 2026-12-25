'use strict';

const CACHE_NAME = 'march-of-kings-v1';
const CORE_ASSETS = [
  './', './index.html', './library.html', './css/style.css', './css/library.css',
  './site.schema.json', './js/state.js', './js/ui.js', './js/app.js',
  './js/chapters/ch1-ch2.js', './js/chapters/ch3-ch4.js',
  './js/chapters/ch5-ch6.js', './js/chapters/ch7-endings.js', './assets/crest.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE_ASSETS.map(async (url) => {
      try { await cache.add(new Request(url, { cache: 'reload' })); } catch (error) { /* optional assets may arrive in another slice */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name !== CACHE_NAME && name.startsWith('march-of-kings-')).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cached = await caches.match(request, { ignoreSearch: false });
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (request.mode === 'navigate') {
        const fallback = await caches.match('./index.html');
        if (fallback) return fallback;
      }
      return new Response('Offline and this page is not cached yet.', {
        status: 503, statusText: 'Offline', headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
