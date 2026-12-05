// Starlight Odyssey offline cache. Bump VERSION whenever the game files change.
const VERSION = 'starlight-odyssey-v5';
const FILES = ['./', './index.html', './vendor/three.min.js', './fonts/orbitron-latin-700-normal.woff2', './fonts/orbitron-latin-900-normal.woff2', './fonts/exo-2-latin-500-normal.woff2', './fonts/exo-2-latin-700-normal.woff2', './fonts/exo-2-latin-800-normal.woff2', './fonts/lexend-latin-400-normal.woff2', './fonts/lexend-latin-500-normal.woff2', './fonts/lexend-latin-600-normal.woff2', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
const OPTIONAL = ["media/title.png", "media/title.mp4", "media/voice/title1.mp3", "media/voice/ok1.mp3", "media/voice/ok2.mp3", "media/voice/no1.mp3", "media/voice/win1.mp3"];  // downloaded media (title art, video, voices) if present
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES).then(() => Promise.all(OPTIONAL.map(f => c.add(f).catch(() => {}))))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// same-site files: cache first. Fonts and other outside files: network first, cache as fallback.
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  if (new URL(req.url).origin === self.location.origin) e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  else e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; }).catch(() => caches.match(req)));
});
