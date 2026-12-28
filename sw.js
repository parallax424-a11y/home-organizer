const CACHE = 'home-organizer-v32';
const ASSETS = ["./", "./index.html", "./manifest.json?v=23", "./icon-192.png?v=23", "./icon-512.png?v=23", "./fridge.png?v=20", "./pantry.png?v=20", "./vanity.png?v=20", "./livingbox.png", "./icons/canned.png", "./icons/cream-jar.png", "./icons/drip-coffee.png", "./icons/egg.png", "./icons/kimchi.png", "./icons/meat.png", "./icons/noodles.png", "./icons/pot-soup.png", "./icons/pump-bottle.png", "./icons/ramen-pack.png", "./icons/rice-bowl.png", "./icons/soba.png", "./icons/stick-coffee.png", "./icons/stick.png", "./icons/tofu.png", "./icons/tube.png"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = e.request.url || '';
  if (url.includes('manifest.json') || url.includes('icon-') || url.includes('fridge.png') || url.includes('pantry.png') || url.includes('vanity.png') || e.request.mode === 'navigate' || url.endsWith('.html')) {
    e.respondWith(
      fetch(e.request).then(res => {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {});
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
