// Offline cache. Change VERSION whenever index.html changes so tablets pick up the update.
const VERSION = 'ep-v28';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './audio/u1-g.mp3', './audio/u1-b.mp3', './audio/u2-g.mp3', './audio/u2-b.mp3', './audio/u3-g.mp3', './audio/u3-b.mp3', './audio/u4-g.mp3', './audio/u4-b.mp3', './audio/u5-g.mp3', './audio/u5-b.mp3', './audio/u6-g.mp3', './audio/u6-b.mp3', './audio/u7-g.mp3', './audio/u7-b.mp3', './audio/u8-g.mp3', './audio/u8-b.mp3', './audio/u9-g.mp3', './audio/u9-b.mp3', './audio/u10-g.mp3', './audio/u10-b.mp3'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // network first for the page (so updates arrive), cache fallback when offline
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
