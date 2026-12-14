/* PHINDOL OFFICE 서비스 워커 — 빌드 때 버전·목록이 채워져요 (src/sw.template.js)
   - index.html(페이지 이동): 네트워크 우선 → 새 배포가 바로 보이고, 오프라인이면 캐시
   - 해시가 붙은 앱 · 이미지 · 폰트: 캐시 우선 (이름이 바뀌면 새 파일)
   - 새 버전이 설치되면 예전 캐시는 지워요 */
const VERSION = "e5d70691d9";
const CACHE = "phindol-office-" + VERSION;
const FONT_CACHE = "phindol-office-fonts-v1";
const PRECACHE = ["./","./app-FXQ2MVTP.css","./app-PTQUVHTD.js","./apple-touch-icon.png","./assets/DECO_bat-VWGOKH3J.webp","./assets/DECO_jack-664DK466.webp","./assets/DECO_pumpkins-6OVL64PW.webp","./assets/DECO_witchhat-SHWSFDQP.webp","./assets/DT_PHIN-2JB2MYJV.avif","./assets/DT_PLATE-ET3HWV2X.avif","./assets/DT_PORT-YBJNGJDC.avif","./assets/HB_E_B-BCNDB23W.avif","./assets/HB_E_F-47NLA6IA.avif","./assets/HB_O_grok_B-LIWQ2G4C.avif","./assets/HB_O_grok_F-SBNDJKMZ.avif","./assets/HB_O_meme_B-UJBJQJHX.avif","./assets/HB_O_meme_F-6GAJSOGH.avif","./assets/HB_O_nyam_B-4LGG7KQN.avif","./assets/HB_O_nyam_F-W6AD7LRR.avif","./assets/HB_O_tech_B-EWSZW7LS.avif","./assets/HB_O_tech_F-CWUUVNUV.avif","./assets/HB_O_xer_B-XMBM7ENR.avif","./assets/HB_O_xer_F-4WRJGPSP.avif","./assets/MT_TABLE-5CRBL66S.avif","./assets/PS_0-DCUO5HY5.avif","./assets/PS_1-ALO6YDUD.avif","./assets/PS_2-EUAR6T6I.avif","./assets/PS_3-VEKCKMT7.avif","./assets/PS_4-CMC7U7TQ.avif","./assets/PS_5-EHOYATIE.avif","./assets/RL_grok-A3NICSIS.avif","./assets/RL_meme-QQNWUSGZ.avif","./assets/RL_nyam-FIXTDXTX.avif","./assets/RL_tech-2WCMNHLP.avif","./assets/RL_xer-EEGWKWVC.avif","./assets/SC_meme_em0-OMESURV7.avif","./assets/SC_meme_em1-FZGIGHKW.avif","./assets/SC_meme_em2-TTRCHWE5.avif","./assets/SC_meme_em3-GIY2WJ7Y.avif","./assets/SC_meme_em4-42W4BMTI.avif","./assets/SC_meme_em5-HH62GGYE.avif","./assets/SC_meme_fg-EX6NZCYT.avif","./assets/SC_meme_pl-43CPJXSW.avif","./assets/SC_meme_pt-47SWLDJY.avif","./assets/SC_meme_sc-T2KNBZJR.avif","./assets/SC_nyam_em0-FXGNYZUV.avif","./assets/SC_nyam_em1-ESIDIKNF.avif","./assets/SC_nyam_em2-3TTUGYQ2.avif","./assets/SC_nyam_em3-SMGAWMYH.avif","./assets/SC_nyam_em4-OT7MCLKW.avif","./assets/SC_nyam_em5-I5BHOCRI.avif","./assets/SC_nyam_fg-MYHZHVUF.avif","./assets/SC_nyam_pl-DUFOUH2I.avif","./assets/SC_nyam_pt-VTNBXJYH.avif","./assets/SC_nyam_sc-LYQO7CUS.avif","./assets/SC_tech_em0-XIRAB3UG.avif","./assets/SC_tech_em1-OUQWOVQF.avif","./assets/SC_tech_em2-K5ZKMNBJ.avif","./assets/SC_tech_em3-EX3HCDXR.avif","./assets/SC_tech_em4-3KGHUGR7.avif","./assets/SC_tech_em5-Q5L3MZWP.avif","./assets/SC_tech_fg-MNX6KDZO.avif","./assets/SC_tech_pl-YZNOQCCT.avif","./assets/SC_tech_pt-EH6EERF4.avif","./assets/SC_tech_sc-KZPLGNU5.avif","./assets/SC_xer_em0-YQKLXVX7.avif","./assets/SC_xer_em1-GQ2QIHQL.avif","./assets/SC_xer_em2-573QKMLH.avif","./assets/SC_xer_em3-PUIPDZTU.avif","./assets/SC_xer_em4-52NO5U5Z.avif","./assets/SC_xer_em5-I36N4FGR.avif","./assets/SC_xer_fg-DHRMQEPU.avif","./assets/SC_xer_pl-HUQJ4WIZ.avif","./assets/SC_xer_pt-E4E7K2VO.avif","./assets/SC_xer_sc-W5FIBZ5K.avif","./assets/SL_PLATE-6WT6OXKC.avif","./assets/SL_grok-QRWLDMSC.avif","./assets/SL_meme-VFZLPB35.avif","./assets/SL_nyam-EXK3UNGW.avif","./assets/SL_tech-SCCDPJ65.avif","./assets/SL_xer-AO7MRLU2.avif","./assets/WA6_meme-YTW5JR55.avif","./assets/WA6_nyam-EPXUE6CD.avif","./assets/WA6_tech-ESUZHU7E.avif","./assets/WA6_xer-LIAOUHM4.avif","./assets/WA7_grok-R7SMFDR6.avif","./assets/WS_meme-26NOKQ4Q.avif","./assets/WS_nyam-NVRMVDTR.avif","./assets/WS_tech-I73VQE45.avif","./assets/WS_xer-5WP3AU4F.avif","./favicon.ico","./favicon.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./manifest.webmanifest"];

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
