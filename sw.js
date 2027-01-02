// Offline support. The app opens from the copy saved on the phone, so it starts right away even
// where the gym's signal is weak. A new version downloads in the background as one complete set
// (old and new files never mix), and the app reloads itself at a quiet moment: see the end of app.js.
// For a release, bump CACHE here and APP_VERSION in app.js together.
const CACHE = "spotme-v39", VERSION = CACHE.slice("spotme-v".length);
// The Firebase SDK, fonts and other pinned downloads. These carry over from version to version, so the
// app can still open the shared log when the first start after an update has no signal.
const LIBS = "spotme-libs";
const SHELL = ["./", "app.js", "exercises.js", "own.js", "notes.js", "cycle.js", "strength.js", "pixels.js", "cat-icons.js", "config.js", "styles.css", "manifest.webmanifest", "icons/icon-192.png?v=2", "icons/apple-touch-icon.png?v=2"];
const SDK = ["firebase-app.js", "firebase-auth.js", "firebase-firestore.js"].map(f => "https://www.gstatic.com/firebasejs/10.12.2/" + f);
const ROOT = new URL("./", location).pathname;
// Pinned versions never change, so these are safe to serve from the cache (the barcode reader and the
// Anthropic SDK on jsDelivr included). Calls to Anthropic, Firestore and sign-in go to other hosts.
const isLib = url => url.hostname === "www.gstatic.com" || url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com" || url.hostname === "cdnjs.cloudflare.com" || url.hostname.endsWith("jsdelivr.net");

// Get every file of this version before saving any of them. Just after a release a server can still
// hand out an old file or two; then stop here, and the browser tries again later.
async function getShell() {
  const got = await Promise.all(SHELL.map(p => fetch(new Request(p, { cache: "reload" }))));
  got.forEach((res, i) => { if (!res.ok) throw new Error(SHELL[i] + ": " + res.status); });
  if (!(await got[SHELL.indexOf("app.js")].clone().text()).includes("APP_VERSION = " + VERSION + ";")) throw new Error("app.js isn't version " + VERSION + " yet");
  // GitHub Pages stamps the files of one release within seconds of each other (its servers don't all
  // finish at the same moment). A file left over from the release before is older than that.
  const at = got.map(res => Date.parse(res.headers.get("last-modified"))).filter(t => t > 0);
  if (location.hostname.endsWith(".github.io") && Math.max(...at) - Math.min(...at) > 2 * 60e3) throw new Error("files from two releases");
  return got;
}
async function saveSdk() {
  const libs = await caches.open(LIBS);
  await Promise.all(SDK.map(async u => { if (await libs.match(u)) return; const res = (await caches.match(u)) || (await fetch(u)); if (res.ok) await libs.put(u, res); }));
}
self.addEventListener("install", e => e.waitUntil((async () => {
  const got = await getShell(), cache = await caches.open(CACHE);
  await Promise.all(SHELL.map((p, i) => cache.put(p, got[i])));
  await saveSdk().catch(() => {}); // nice to have now; otherwise it's saved the first time it's used
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  try {
    const libs = await caches.open(LIBS);
    // Only this app's caches: other sites on the same address keep theirs.
    for (const k of await caches.keys()) {
      if (!k.startsWith("spotme-") || k === CACHE || k === LIBS) continue;
      // Up to version 31 the fonts were kept in the versioned cache.
      const old = await caches.open(k);
      for (const req of await old.keys()) if (new URL(req.url).hostname.startsWith("fonts.") && !(await libs.match(req))) { const res = await old.match(req); if (res) await libs.put(req, res); }
      await caches.delete(k);
    }
  } catch (err) {}
  await self.clients.claim();
})()));

async function fromApp(key, req) {
  const cache = await caches.open(CACHE), hit = await cache.match(key);
  if (hit) return hit;
  // The phone cleared it, say: get it, and keep it for next time.
  const res = await fetch(req); if (res.ok) await cache.put(key, res.clone()); return res;
}
async function fromLibs(req) {
  const libs = await caches.open(LIBS), hit = await libs.match(req, { ignoreVary: true });
  if (hit && !(hit.type === "opaque" && req.mode === "cors")) return hit;
  // Only good responses are kept (opaque ones too, e.g. the font CSS), so a server hiccup isn't saved for good.
  const res = await fetch(req); if (res.ok || res.type === "opaque") libs.put(req, res.clone()).catch(() => {}); return res;
}
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (isLib(url)) { e.respondWith(fromLibs(req)); return; }
  if (url.origin !== location.origin || !url.pathname.startsWith(ROOT)) return;
  const path = url.pathname.slice(ROOT.length);
  const key = path === "" || path === "index.html" ? "./" : SHELL.find(p => p.split("?")[0] === path);
  if (key) e.respondWith(fromApp(key, req)); // anything else goes to the network as usual
});
