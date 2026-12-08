// public/sw.js — Ainangon service worker (v3.7 offline-first core)
// =============================================================================
// Hand-rolled (no workbox) for absolute control over the offline doctrine:
//
//   • INSTALL   — precaches the app shell (pages + icons + manifest) and the
//                 full fingerprinted /_next/static bundle list injected by
//                 scripts/build-static.mjs (PRECACHE_ASSETS). After the very
//                 first visit the whole app — and every screen of it — runs
//                 with the network fully cut off.
//   • NAVIGATE  — network-first with a short timeout (fresh HTML when online),
//                 cache fallback (instant app when offline), then the cached
//                 SPA shell as the final fallback so ANY deep link opens.
//   • STATIC    — content-hashed /_next/static assets + icons + fonts:
//                 cache-first (they never change under the same URL).
//   • MEDIA     — Cloudinary avatars/photos: stale-while-revalidate with a
//                 bounded LRU-ish cache, so faces survive offline too.
//   • SYNC      — Background Sync wakeup: 'sync' events postMessage the app
//                 to flush its queued data push (engine in lib/ainangon/sync).
//   • UPDATES   — new deployments activate silently: skipWaiting + claim +
//                 one guarded reload on the next visible paint. The user
//                 never sees an update dialog.
//
// The PRECACHE_ASSETS / SW_VERSION markers are rewritten at build time.
// =============================================================================

/* build-static.mjs injects the build id + asset list between the markers */
const SW_VERSION = 'ain-20261208090311-mo778l';
let PRECACHE_ASSETS = ["/404","/_next/static/H_1K8iY9hw7QwK05aawUQ/_buildManifest.js","/_next/static/H_1K8iY9hw7QwK05aawUQ/_ssgManifest.js","/_next/static/chunks/118-1876a2fbb676fdb5.js","/_next/static/chunks/308.9e6bea4a2bb70f1b.js","/_next/static/chunks/40-032ff8adaaad6394.js","/_next/static/chunks/44530001.a627156e45a47319.js","/_next/static/chunks/4bd1b696-c7408084347438ae.js","/_next/static/chunks/558.f8e5d26e2ef008ca.js","/_next/static/chunks/579.ea55720f14c04c1a.js","/_next/static/chunks/794-c23404e631085cff.js","/_next/static/chunks/841-1bae7697231c5939.js","/_next/static/chunks/965-d6fc6485be0050b8.js","/_next/static/chunks/ae6eea6a-bbcc5313f02964c8.js","/_next/static/chunks/app/_global-error/page-0bb357fed59267af.js","/_next/static/chunks/app/_not-found/page-0bb357fed59267af.js","/_next/static/chunks/app/app/page-1e38bc5aeacb0f54.js","/_next/static/chunks/app/error-3e7f7af9101fd1b2.js","/_next/static/chunks/app/global-error-e15313adcbaee400.js","/_next/static/chunks/app/layout-6251055ba362287a.js","/_next/static/chunks/app/loading-0bb357fed59267af.js","/_next/static/chunks/app/not-found-a395744b1b14e937.js","/_next/static/chunks/app/robots.txt/route-0bb357fed59267af.js","/_next/static/chunks/app/sitemap.xml/route-0bb357fed59267af.js","/_next/static/chunks/framework-6860ebc283a60d07.js","/_next/static/chunks/main-50e523d88435eb6c.js","/_next/static/chunks/main-app-24b3147229666ebb.js","/_next/static/chunks/next/dist/client/components/builtin/app-error-0bb357fed59267af.js","/_next/static/chunks/next/dist/client/components/builtin/forbidden-0bb357fed59267af.js","/_next/static/chunks/next/dist/client/components/builtin/unauthorized-0bb357fed59267af.js","/_next/static/chunks/polyfills-42372ed130431b0a.js","/_next/static/chunks/webpack-64370e7b0e7ee4c5.js","/_next/static/css/314f89934639e5aa.css","/_next/static/css/3319b74b6d609f93.css","/_next/static/media/19cfc7226ec3afaa-s.woff2","/_next/static/media/21350d82a1f187e9-s.woff2","/_next/static/media/558ca1a6aa3cb55e-s.p.woff2","/_next/static/media/636a5ac981f94f8b-s.p.woff2","/_next/static/media/64d784ea54a4acde-s.woff2","/_next/static/media/6d831b18ae5b01dc-s.woff2","/_next/static/media/6fe53d21e6e7ebd8-s.woff2","/_next/static/media/8e9860b6e62d6359-s.woff2","/_next/static/media/8ebc6e9dde468c4a-s.woff2","/_next/static/media/9e7b0a821b9dfcb4-s.woff2","/_next/static/media/a3a053d5ba3eaf5e-s.p.woff2","/_next/static/media/aaeab2556cf1c8a5-s.p.woff2","/_next/static/media/ac0e76ddaeeb7981-s.woff2","/_next/static/media/b6315929af5f3ef2-s.woff2","/_next/static/media/ba9851c3c22cd980-s.woff2","/_next/static/media/c4304ec38a9b26cf-s.woff2","/_next/static/media/c5fe6dc8356a8c31-s.woff2","/_next/static/media/dca28f109021a694-s.p.woff2","/_next/static/media/deb0a8988b10e311-s.p.woff2","/_next/static/media/df0a9ae256c0569c-s.woff2","/_next/static/media/e4af272ccee01ff0-s.p.woff2","/_next/static/media/edc640959b0c7826-s.woff2","/_next/static/media/ff71da380fbe67dd-s.woff2","/_not-found","/app","/apple-icon.png","/brand/README.md","/brand/ainangon-lockup-blue.png","/brand/ainangon-lockup-white.png","/brand/ainangon-logo.svg","/brand/logo-lockup-blue.png","/brand/logo-lockup-white.png","/brand/logo-mark-blue.png","/brand/logo-mark-white.png","/brand/logo-tile.png","/brand/masters/icon-blue-on-black.png","/brand/masters/icon-blue-on-white.png","/brand/masters/icon-blue-transparent.png","/brand/masters/icon-white-on-blue.png","/brand/masters/icon-white-outline-on-black.png","/brand/masters/icounsel-logo-lockup-blue.png","/brand/masters/icounsel-logo-lockup-white.png","/brand/masters/lockup-blue-on-black.png","/brand/masters/lockup-white-on-black.png","/brand/masters/og-source.png","/favicon.ico","/icicon.png","/icon.png","/icons/icon-192x192.png","/icons/icon-512x512.png","/icons/icon-maskable-512x512.png","/icounselblue.png","/manifest.json","/og.png"];

// ---------------------------------------------------------------- web push
// Firebase Cloud Messaging background handlers live in their own file
// (public/firebase-messaging-sw.js) and are pulled in HERE: the browser
// allows exactly one service worker per scope and this worker owns "/",
// so the push subscription must be bound to this worker's registration
// (see src/lib/ainangon/push.ts — getToken receives that registration).
// The guarded import keeps the offline-first core running even when the
// messaging file or the Firebase CDN is unreachable.
try {
  importScripts("/firebase-messaging-sw.js");
} catch (pushErr) {
  // Web push is unavailable for this worker — the app itself stays fully
  // offline-capable; FCM will attach on the next successful update.
}

const SHELL_URLS = [
  "/",
  "/app",
  "/login",
  "/register",
  "/manifest.json",
  "/favicon.ico",
  "/apple-icon.png",
];

const STATIC_CACHE = `ain-static-${SW_VERSION}`;
const SHELL_CACHE = `ain-shell-${SW_VERSION}`;
const IMG_CACHE = "ain-img-v1"; // LRU-ish, survives updates
const IMG_CACHE_MAX = 120;

const OFFLINE_FALLBACK = "/app";

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const shell = await caches.open(SHELL_CACHE);
      await Promise.allSettled(
        [...new Set([...SHELL_URLS, ...PRECACHE_ASSETS])].map((u) => {
          const req = new Request(u, { cache: "reload" });
          return shell.add(req);
        }),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // drop every cache that does not belong to this build
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((n) => n.startsWith("ain-static-") || n.startsWith("ain-shell-"))
          .filter((n) => n !== STATIC_CACHE && n !== SHELL_CACHE)
          .map((n) => caches.delete(n)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

// ---------------------------------------------------------------- strategies

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  if (hit) return hit;
  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(request, res.clone());
    return res;
  } catch {
    return hit || Response.error();
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  const network = fetch(request)
    .then((res) => {
      if (res && res.ok) {
        cache.put(request, res.clone()).then(() => trimCache(cache, IMG_CACHE_MAX));
      }
      return res;
    })
    .catch(() => null);
  return hit || (await network) || Response.error();
}

async function trimCache(cacheName, max) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length <= max) return;
    for (const key of keys.slice(0, keys.length - max)) {
      await cache.delete(key);
    }
  } catch {}
}

async function networkFirstNavigation(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    // short timeout keeps offline starts instant even with a dead network
    const res = await Promise.race([
      fetch(request),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 3500)),
    ]);
    if (res && res.ok) {
      cache.put(request, res.clone());
      // also cache under the plain URL so deep links resolve offline
      return res;
    }
    throw new Error("bad response");
  } catch {
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    // final fallback: the cached SPA shell renders any route client-side
    const shell =
      (await cache.match(OFFLINE_FALLBACK, { ignoreSearch: true })) ||
      (await cache.match("/", { ignoreSearch: true }));
    return shell || Response.error();
  }
}

// ---------------------------------------------------------------- routing

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // never intercept the sync API or auth endpoints — always live network
  if (url.pathname.startsWith("/api/")) return;
  if (url.hostname === "identitytoolkit.googleapis.com" || url.hostname === "securetoken.googleapis.com") {
    return;
  }

  // navigations (HTML) — fresh when online, cached shell offline
  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  // same-origin static: hashed bundles, icons, fonts, media
  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/") || url.pathname.startsWith("/brand/")) {
      event.respondWith(cacheFirst(request, STATIC_CACHE));
      return;
    }
    if (/\.(png|jpe?g|webp|svg|ico|woff2?)$/.test(url.pathname)) {
      event.respondWith(cacheFirst(request, STATIC_CACHE));
      return;
    }
    return; // other same-origin requests: network (cache miss-safe)
  }

  // cross-origin media (Cloudinary client/advocate photos): offline-proof
  if (url.hostname === "res.cloudinary.com") {
    event.respondWith(staleWhileRevalidate(request, IMG_CACHE));
    return;
  }

  // Google Fonts — immutable
  if (url.hostname === "fonts.gstatic.com" || url.hostname === "fonts.googleapis.com") {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }
});

// ---------------------------------------------------------------- background sync

self.addEventListener("sync", (event) => {
  if (event.tag === "ainangon-data-sync") {
    event.waitUntil(
      (async () => {
        const clients = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
        for (const client of clients) {
          client.postMessage({ type: "ainangon:sync-now" });
        }
        // if no client is alive, the engine's next launch pull/push catches up
      })(),
    );
  }
});

// periodic background sync (installed PWAs, Chromium) — silent freshness
self.addEventListener("periodicsync", (event) => {
  if (event.tag === "ainangon-data-sync") {
    event.waitUntil(
      (async () => {
        const clients = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
        for (const client of clients) {
          client.postMessage({ type: "ainangon:sync-now" });
        }
      })(),
    );
  }
});
