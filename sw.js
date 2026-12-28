const CACHE = 'home-organizer-v4';
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./fridge.png", "./pantry.png", "./vanity.png", "./livingbox.png", "./icons/canned.png", "./icons/cream-jar.png", "./icons/drip-coffee.png", "./icons/kimchi.png", "./icons/meat.png", "./icons/noodles.png", "./icons/pot-soup.png", "./icons/pump-bottle.png", "./icons/ramen-pack.png", "./icons/rice-bowl.png", "./icons/soba.png", "./icons/stick-coffee.png", "./icons/stick.png", "./icons/tofu.png", "./icons/tube.png"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
