// Lets the installed app open without a connection. Online, the newest version always wins.
const CACHE = "learning-games-1";
const FILES = ["./","index.html","grownups.html","sports.html","training.html","bank.js","creatures.js","fx.js","log.js","pad.js","passages.js","players.js","rescue2.js","training.js",
  "year2/adventure.html","year2/album.html","year2/weekly.html","year2/robot-penguin.html","year2/cards.js","year2/quiz.js","year2/themes.js","year2/weeks.js",
  "year5/animal-rescue.html","year5/weeks5.js","manifest.webmanifest","sheets/practice-sheet-year2.pdf","sheets/practice-sheet-year5.pdf","images/icon-180.png","images/icon-192.png","images/icon-512.png",
  "images/animal-deer.webp","images/animal-fox.webp","images/animal-goat.webp","images/animal-hedgehog.webp","images/animal-otter.webp","images/animal-owl.webp","images/animal-rabbit.webp","images/animal-swan.webp","images/animal-tortoise.webp","images/fire-dragon.webp","images/frost-seal.webp","images/golden-tiger.webp","images/jewel-peacock.webp","images/mighty-t-rex.webp","images/moon-owl.webp","images/rescue-centre.webp","images/robot-penguin.webp","images/silver-shark.webp","images/sky-eagle.webp","images/space-island.webp","images/sport-cycling.webp","images/sport-football.webp","images/sport-gymnastics.webp","images/sport-netball.webp","images/sport-running.webp","images/sport-swimming.webp","images/sports-park.webp","images/star-unicorn.webp"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f))))); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache:"no-cache" }).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch:true }).then(r => r || Response.error())));
});
