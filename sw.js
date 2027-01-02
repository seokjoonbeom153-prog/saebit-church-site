const CACHE = "saebit-20270103-v9";
const ASSETS = [
  "./resources/",
  "./resources/family-prayers/",
  "./assets/habakkuk-banner.webp",
  "./assets/habakkuk-brush.ttf",
  "./assets/saebit-main-banner.webp",
  "./assets/electronic-bulletin.css",
  "./assets/saebit-logo-mobile.jpg",
  "./assets/bulletin-2026-12-27-thumb.webp",
  "./dates/new-year-prayer.ics",
  "./assets/church-home.css",
  "./assets/church-home.js",
  "./assets/saebit-logo.webp",
  "./assets/bulletin-2026-12-27-p1.webp",
  "./assets/bulletin-2026-12-27-p2.webp",
  "./bulletins/2027-01-03.html",
  "./assets/bulletin-2027-01-03-p1.jpg",
  "./assets/bulletin-2027-01-03-p2.jpg",
  "./bulletins/2026-12-27.html",
  "./bulletins/2026-12-20.html",
  "./bible-reading/new-testament-week20.html",
  "./bulletins/2026-12-13.html",
  "./bible-reading/new-testament-week19.html",
  "./bulletins/2026-12-06.html",
  "./bible-reading/new-testament-week18.html",
  "./assets/bulletin-2026-12-06-p1.jpg",
  "./assets/bulletin-2026-12-06-p2.jpg",

  "./bible-reading/new-testament-week16.html",
  "./bible-reading/new-testament-week15.html",
  "./bulletins/2026-11-22.html",
  "./assets/bulletin-2026-11-22-p1.jpg",
  "./assets/bulletin-2026-11-22-p2.jpg",
  "./bulletins/2026-11-15.html",
  "./assets/bulletin-2026-11-15-p1.jpg",
  "./assets/bulletin-2026-11-15-p2.jpg",
  "./bulletins/2026-11-08.html",
  "./assets/bulletin-2026-11-08-p1.jpg",
  "./assets/bulletin-2026-11-08-p2.jpg",
  "./bible-reading/new-testament-week14.html",
  "./bulletins/2026-11-01.html",
  "./assets/bulletin-2026-11-01-p1.svg",
  "./assets/bulletin-2026-11-01-p2.svg",
  "./bible-reading/new-testament-week13.html",
  "./bulletins/2026-10-25.html",
  "./assets/bulletin-2026-10-25-p1.jpg",
  "./assets/bulletin-2026-10-25-p2.jpg",
  "./bible-reading/new-testament-week12.html",
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.webmanifest",
  "./app-icon.svg",
  "./bulletins/index.html",
  "./bulletins/2026-10-18.html",
  "./assets/bulletin-2026-10-18-p1.jpg",
  "./assets/bulletin-2026-10-18-p2.jpg",
  "./bulletins/2026-10-11.html",
  "./bulletins/2026-10-04.html",
  "./assets/bulletin-2026-10-04-p1.jpg",
  "./assets/bulletin-2026-10-04-p2.jpg",
  "./assets/bible-week-09.png",
  "./bible-reading/index.html",
  "./bible-reading/new-testament-week11.html",
  "./bible-reading/new-testament-week10.html",
  "./bible-reading/new-testament-week9.html",
  "./family-prayers/index.html",
  "./family-prayers/prayer-for-family.html",
  "./sermons/index.html",
  "./assets/family-prayer/prayer-for-family.pdf",
  "./assets/family-prayer/prayer-for-family-p1.jpg",
  "./assets/family-prayer/prayer-for-family-p2.jpg",
  "./assets/family-prayer/prayer-for-family-p3.jpg",
  "./assets/family-prayer/prayer-for-family-p4.jpg",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.includes("/news/2027/media/") || event.request.headers.has("range")) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        if (response.status === 404) return caches.match(event.request).then((cached) => cached || response);
        return response;
      })
      .catch(() =>
        caches
          .match(event.request)
          .then((r) => r || (event.request.mode === "navigate" ? caches.match("./index.html") : Response.error())),
      ),
  );
});

