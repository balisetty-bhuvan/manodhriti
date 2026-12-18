/**
 * ManoDhriti — Offline-First Service Worker (v5.8)
 * Caches all 29 core platform assets (5 root apps, modular JS/CSS engines,
 * slide-out drawer nav, trilingual i18n, PIN-verified engine, cloud-sync,
 * Hindi pack, manifest & all 9 smartboard worksheets) for offline use.
 */
const SW_VERSION = "5.8";
const CACHE_NAME = "manodhriti-lab-v5.8";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./dashboard.html",
  "./focus-lab.html",
  "./safeguarding-guide.html",
  "./observation-tools.html",
  "./mindbridge-theme-v5.css",
  "./mindbridge-engine.js",
  "./mindbridge-ui.css",
  "./hindi-pack.js",
  "./cloud-sync.js",
  "./module-patches-v4.js",
  "./manodhriti-nav.js",
  "./manodhriti-i18n-v5.js",
  "./index-app.js",
  "./dashboard-app.js",
  "./focus-lab-app.js",
  "./safeguarding-app.js",
  "./observation-app.js",
  "./manifest.json",
  "./worksheets/01_stress_lab.html",
  "./worksheets/02_pocso_shield.html",
  "./worksheets/03_hostel_resilience.html",
  "./worksheets/04_focus_boundaries_trust.html",
  "./worksheets/05_peer_pressure_refusal.html",
  "./worksheets/06_digital_wellbeing.html",
  "./worksheets/07_exam_readiness_memory.html",
  "./worksheets/08_strengths_career_exploration.html",
  "./worksheets/09_antibullying_upstander.html"
];

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(
        CORE_ASSETS.map(url =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => null)
        )
      )
    )
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then(networkRes => {
        if (networkRes && networkRes.status === 200) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone)).catch(() => {});
        }
        return networkRes;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: true }).then(cached => {
          if (cached) return cached;
          if (event.request.mode === "navigate") return caches.match("./index.html");
          return new Response("", { status: 404 });
        })
      )
  );
});
