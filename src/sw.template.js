/* PHINDOL OFFICE 서비스 워커 — 빌드 때 버전·목록이 채워져요 (src/sw.template.js)
   - index.html(페이지 이동): 네트워크 우선 → 새 배포가 바로 보이고, 오프라인이면 캐시
   - 해시가 붙은 앱 · 이미지 · 폰트: 캐시 우선 (이름이 바뀌면 새 파일)
   - 새 버전이 설치되면 예전 캐시는 지워요 */
const VERSION = "__VERSION__";
const CACHE = "phindol-office-" + VERSION;
const FONT_CACHE = "phindol-office-fonts-v1";
const PRECACHE = __PRECACHE__;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== FONT_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope);
  if (!url.pathname.startsWith(scope.pathname)) return;
  const isPage = req.mode === "navigate" || url.pathname === scope.pathname || url.pathname.endsWith("/index.html");
  if (isPage) {
    e.respondWith(
      fetch(req).then((r) => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put("./", cp)); } return r; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("./")))
    );
    return;
  }
  const font = url.pathname.includes("/assets/fonts/");
  e.respondWith(
    caches.match(req, { ignoreSearch: font }).then((hit) => hit || fetch(req).then((r) => {
      if (r.ok && (font || url.pathname.includes("/assets/") || /\/app-[\w-]+\.(js|css)$/.test(url.pathname))) {
        const cp = r.clone(); caches.open(font ? FONT_CACHE : CACHE).then((c) => c.put(req, cp));
      }
      return r;
    }))
  );
});
