const CACHE = 'home-organizer-v185';
const ASSETS = ["./", "./index.html", "./manifest.json?v=23", "./icon-192.png?v=23", "./icon-512.png?v=23", "./fridge.png?v=20", "./pantry.png?v=20", "./vanity.png?v=20", "./livingbox.png", "./icons/anchovy-broth.png", "./icons/bread.png", "./icons/broth-coin.png", "./icons/butter.png", "./icons/canned.png", "./icons/cheese.png", "./icons/chicken-breast.png", "./icons/chili-pepper.png", "./icons/cream-jar.png", "./icons/cup-ramen.png", "./icons/curry.png", "./icons/drip-coffee.png", "./icons/dumpling.png", "./icons/egg.png", "./icons/fish-cake.png", "./icons/fish.png", "./icons/flour-bag.png", "./icons/fruit.png", "./icons/garlic.png", "./icons/grains.png", "./icons/granola.png", "./icons/green-onion.png", "./icons/ice-cream.png", "./icons/ice-cube.png", "./icons/jam-jar.png", "./icons/jang-tub.png", "./icons/jujube-tea.png", "./icons/kimchi.png", "./icons/lettuce.png", "./icons/meat.png", "./icons/milk-carton.png", "./icons/mini-fridge.png", "./icons/mushroom.png", "./icons/noodles.png", "./icons/nuts.png", "./icons/pickled-radish.png", "./icons/popcorn.png", "./icons/pot-soup.png", "./icons/pump-bottle.png", "./icons/ramen-pack.png", "./icons/red-sauce.png", "./icons/rice-bowl.png", "./icons/sauce-jar.png", "./icons/seaweed.png", "./icons/shrimp.png", "./icons/smoked-duck.png", "./icons/udon-ramen.png", "./icons/soda-can.png", "./icons/stick-coffee.png", "./icons/stick.png", "./icons/sweet-potato.png", "./icons/tofu.png", "./icons/tonkatsu.png", "./icons/tteok.png", "./icons/tube.png", "./icons/vitamin-bottle.png", "./icons/wine-bottle.png"];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(async c => {
      await Promise.all(ASSETS.map(url => {
        const isFresh = url === './' || url.endsWith('.html') || url.includes('manifest.json');
        return fetch(url, isFresh ? { cache: 'reload' } : undefined)
          .then(res => res.ok ? c.put(url, res) : null)
          .catch(() => null);
      }));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = e.request.url || '';
  if (url.includes('sw.js')) {
    e.respondWith(fetch(e.request, { cache: 'no-store' }));
    return;
  }
  if (url.includes('manifest.json') || url.includes('icon-') || url.includes('fridge.png') || url.includes('pantry.png') || url.includes('vanity.png') || e.request.mode === 'navigate' || url.endsWith('.html')) {
    e.respondWith(
      fetch(e.request, { cache: 'no-store' }).then(res => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
