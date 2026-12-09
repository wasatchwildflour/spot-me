// Offline support: app files are network-first (so updates show up), with the
// cached copy used at the gym when there's no signal. Firebase SDK and fonts are cache-first.
const CACHE = "spotme-v30";
const SHELL = ["./", "index.html", "app.js", "calendar.js", "exercises.js", "cat-icons.js", "config.js", "styles.css", "manifest.webmanifest", "icons/icon-192.png?v=2", "icons/apple-touch-icon.png?v=2"];

self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("googleapis.com") && !url.hostname.startsWith("fonts.")) return; // Firestore/Auth traffic
  // Pinned versions never change, so these are safe to serve from the cache (the barcode reader and the
  // Anthropic SDK on jsDelivr included). Calls to Anthropic's API are POSTs or other hosts, so they pass through.
  const sdkOrFont = url.hostname === "www.gstatic.com" || url.hostname.startsWith("fonts.") || url.hostname === "cdnjs.cloudflare.com" || url.hostname.endsWith("jsdelivr.net");
  if (sdkOrFont) {
    // Only good responses are kept (opaque ones too, e.g. the font CSS), so a server hiccup isn't cached for good.
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })));
    return;
  }
  if (url.origin !== location.origin) return;
  // no-cache: always check with the server (cheap ETag check) so a new version shows up right away.
  e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("index.html"))));
});
