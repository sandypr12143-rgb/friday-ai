const CACHE_NAME = 'jarvis-ai-ssc-v1';
const ASSETS = ['./', './index.html', './manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('https://groq.com')) return;
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
