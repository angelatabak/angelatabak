/* Service worker voor Siña Papiamentu — maakt de app installeerbaar en offline bruikbaar.
   Bump CACHE bij een nieuwe versie zodat oude bestanden opgeruimd worden. */
const CACHE = "sina-pap-v4";
const CORE = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    try { await c.add("./audio-pap.js"); } catch (err) {}  /* echte stem; mag ontbreken */
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;  /* Claude API & Supabase met rust laten */

  const isDoc = req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("index.html");
  if (isDoc) {
    /* network-first: online altijd de nieuwste app, offline uit de cache */
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        const c = await caches.open(CACHE); c.put("./index.html", res.clone());
        return res;
      } catch (err) {
        return (await caches.match("./index.html")) || (await caches.match("./")) || Response.error();
      }
    })());
    return;
  }

  /* de echte stem is groot (7 MB): speel uit de cache, maar kijk op de achtergrond of er
     een nieuwere versie op GitHub staat. Die is dan de volgende keer dat je de app opent actief. */
  if (url.pathname.endsWith("/audio-pap.js")) {
    e.respondWith((async () => {
      const cached = await caches.match(req);
      if (cached) { e.waitUntil(refreshAudio(req, cached.headers.get("etag"))); return cached; }
      const res = await fetch(req);
      if (res.ok) { const c = await caches.open(CACHE); await c.put(req, res.clone()); }
      return res;
    })());
    return;
  }

  /* overige eigen bestanden (audio, iconen, manifest): cache-first, scheelt data */
  e.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok) { const c = await caches.open(CACHE); c.put(req, res.clone()); }
      return res;
    } catch (err) { throw err; }
  })());
});

async function refreshAudio(req, oldTag) {
  try {
    const head = await fetch(req.url, { method: "HEAD", cache: "no-store" });
    const bare = t => (t || "").replace(/^W\//, "");
    const tag = head.ok ? bare(head.headers.get("etag")) : "";
    if (!tag || tag === bare(oldTag)) return;
    const res = await fetch(req.url, { cache: "no-store" });
    if (res.ok) { const c = await caches.open(CACHE); await c.put(req, res); }
  } catch (err) {}  /* offline: volgende keer weer proberen */
}
