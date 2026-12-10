/* Pocket Studio: offline shell, and cleanup of older caches. */
const CACHE = "pocket-studio-v2";
const SHELL = new URL("./", self.registration.scope).href;

async function precache() {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(SHELL, { cache: "reload" });
    if (res && res.ok) {
      await cache.put(SHELL, res.clone());
      await cache.put(new URL("index.html", SHELL).href, res.clone());
    }
  } catch (e) {}
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const page = req.mode === "navigate";
    const hit = (await cache.match(req, { ignoreSearch: true })) || (page ? await cache.match(SHELL) : undefined);
    const net = fetch(req)
      .then(async (res) => {
        if (res && res.ok && !res.redirected) {
          try { await cache.put(req, res.clone()); } catch (e) {}
        }
        return res;
      })
      .catch(() => null);
    return hit || (await net) || (await cache.match(SHELL)) || Response.error();
  })());
});
