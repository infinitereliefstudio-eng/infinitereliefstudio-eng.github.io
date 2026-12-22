/* Apéro : page « réseau d'abord » (mise à jour dès l'ouverture), copie locale hors ligne ou si le réseau est lent. */
const CACHE = 'apero-2.2';
const PAGE = './index.html';
const ASSETS = ['./', PAGE, './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon.png'];
const SLOW = 3000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

/* On ne supprime que les anciens caches d'Apéro : une autre appli peut partager la même adresse. */
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('apero-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function page(e, req) {
  const cache = await caches.open(CACHE);
  const net = fetch(req.url, { cache: 'no-cache' }).then(async r => {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    await cache.put(PAGE, r.clone());
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const local = await cache.match(PAGE);
  if (!local) return net;
  const slow = new Promise(ok => setTimeout(() => ok(local.clone()), SLOW));
  return Promise.race([net.catch(() => local.clone()), slow]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') { e.respondWith(page(e, req)); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(req)).then(r => r || fetch(req)));
});
