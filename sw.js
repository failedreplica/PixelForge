const CACHE = 'pixelforge-mobile-0.3-v1';
const ASSETS = ['./','./index.html','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener('activate', event => event.waitUntil(Promise.all([caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('pixelforge-mobile-') && key !== CACHE).map(key => caches.delete(key)))),self.clients.claim()])));
self.addEventListener('fetch', event => {
 const request = event.request;
 if(request.method !== 'GET' || new URL(request.url).origin !== self.location.origin || !request.url.startsWith(self.registration.scope)) return;
 if(request.mode === 'navigate') {event.respondWith(fetch(request).catch(() => caches.open(CACHE).then(cache => cache.match('./index.html')))); return;}
 event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || fetch(request)));
});
