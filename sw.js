const C = 'gezi-v2';
const APP = ['./', './gezi-haritam.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const EXTRA = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin !== location.origin && !EXTRA.includes(u.hostname)) return;
  e.respondWith(
    fetch(e.request, u.origin === location.origin ? { cache: 'no-cache' } : undefined)
      .then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request).then(m => m || caches.match('./gezi-haritam.html')))
  );
});
