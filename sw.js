// Service Worker der HV-Datenbank: macht die App installierbar und offline nutzbar.
// Strategie "network first": online immer der aktuelle Stand (Daten und App), jede Antwort wird
// zwischengespeichert; ohne Netz kommt die zuletzt gespeicherte Fassung aus dem Cache.
// Die Datendateien werden beim Installieren aus data/manifest.js ermittelt, damit neue Dateien
// automatisch offline verfügbar sind. Bei Änderungen an der Liste SHELL die VERSION erhöhen.
const VERSION = "hvdb-v2";
const SHELL = [
  "./", "index.html", "styles.css", "app.js", "pwa.js", "manifest.webmanifest", "data/manifest.js",
  "icons/logo.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(SHELL);
    try {
      const text = await (await fetch("data/manifest.js", { cache: "no-cache" })).text();
      const block = (text.match(/files:\s*\[([\s\S]*?)\]/) || [])[1] || "";
      const files = [...block.matchAll(/"([^"]+\.js)"/g)].map(m => "data/" + m[1]);
      await cache.addAll(files);
    } catch (e) { /* Datendateien werden dann beim ersten Abruf gespeichert */ }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== VERSION) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      const res = await fetch(req, { cache: "no-cache" });
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (e) {
      return (await cache.match(req, { ignoreSearch: true }))
        || (req.mode === "navigate" && await cache.match("index.html"))
        || Response.error();
    }
  })());
});
