// PHINDOL OFFICE v46 · SceneTransition — 공간 사이 "카메라 이동" 전환 공통 모듈
//  - SPACE_MAP: 각 공간이 건물/부지 어디에 있는지 (x = 부지 가로 위치, y = 층)
//  - routeOf(from, to): 활성화된 경로면 전환 종류를 돌려줌 (없으면 null → 기존 즉시 전환)
//  - runSceneTransition(route, host): 살아있는 장면(카메라 래퍼)을 CSS 3D 로 움직이고,
//    중간(슬래브 통과 순간)에 host.swap() 으로 공간을 교체. 시뮬레이션은 건드리지 않음.
//  transform / opacity 만 애니메이션(필터는 정적 고스트에만) + 가벼운 캔버스 입자 오버레이.

export type SpaceId = "office" | "roof" | "sc" | "house";

export const SPACE_MAP: Record<SpaceId, { x: number; y: number }> = {
  office: { x: 0, y: 0 }, // 본관 1층
  roof: { x: 0, y: 1 }, // 본관 옥상 (오피스 바로 위)
  sc: { x: 1, y: 0 }, // 본관 옆 슈퍼차저 (바깥)
  house: { x: 2, y: 0 }, // 길 건너 핀돌하우스
};

// 지금 활성화된 경로 (나중에 "office>sc", "sc>house" … 를 추가하면 됨)
const ENABLED: Record<string, true> = { "office>roof": true, "roof>office": true };

export type Route = { kind: "vertical"; dir: 1 | -1; from: SpaceId; to: SpaceId };

export function routeOf(from: SpaceId, to: SpaceId): Route | null {
  if (from === to || !ENABLED[`${from}>${to}`]) return null;
  const a = SPACE_MAP[from], b = SPACE_MAP[to];
  if (a.x === b.x && a.y !== b.y) return { kind: "vertical", dir: b.y > a.y ? 1 : -1, from, to };
  return null;
}

export interface TxHost {
  box: HTMLElement; // .hud-box (overflow hidden)
  cam: HTMLElement; // 카메라 래퍼 (장면 + 봇 + 이름표)
  world: HTMLElement | null; // 줌 레이어 (고스트 크기 맞춤용)
  bg: (s: SpaceId) => string; // 공간 배경 이미지
  zoomTr: (s: SpaceId) => string; // 공간별 현재 줌 transform
  tint: (s: SpaceId) => { c: string; o: number }; // 공간별 현재 시간대 색조
  swap: () => void; // 실제 공간 교체 (setView)
  reduced: boolean;
  onDone: () => void;
}

export const TX_MS = 2000;
const SWAP_MS = 850;
const RED_MS = 520;

const ease = {
  inQ: "cubic-bezier(.55,0,.85,.35)",
  outQ: "cubic-bezier(.12,.72,.2,1)",
  io: "cubic-bezier(.45,.05,.55,.95)",
  soft: "cubic-bezier(.33,0,.2,1)",
};

const mk = (tag: string, css: string, parent: HTMLElement, before?: Node | null): HTMLElement => {
  const e = document.createElement(tag);
  e.style.cssText = css;
  e.setAttribute("aria-hidden", "true");
  if (before) parent.insertBefore(e, before); else parent.appendChild(e);
  return e;
};

// 카메라 키프레임 (dir=1 상승: 세상이 아래로 빠짐 / dir=-1 하강: 세상이 위로 빠짐)
function camOut(d: number): Keyframe[] {
  return [
    { offset: 0, transform: "translate3d(0,0,0) scale(1) rotateX(0deg)", easing: ease.soft },
    { offset: 400 / SWAP_MS, transform: `translate3d(0,${d * 1.6}%,0) scale(.94) rotateX(${d * 1.5}deg)`, easing: "cubic-bezier(.5,0,.75,.4)" },
    { offset: 680 / SWAP_MS, transform: `translate3d(0,${d * 22}%,0) scale(.86) rotateX(${d * 7}deg)`, easing: "linear" },
    { offset: 1, transform: `translate3d(0,${d * 66}%,0) scale(.8) rotateX(${d * 12}deg)` },
  ];
}
function camIn(d: number): Keyframe[] {
  const n = TX_MS - SWAP_MS;
  return [
    { offset: 0, transform: `translate3d(0,${-d * 36}%,0) scale(1.1) rotateX(${-d * 9}deg)`, easing: ease.outQ },
    { offset: 450 / n, transform: `translate3d(0,${-d * 2.6}%,0) scale(1.018) rotateX(${-d * 0.8}deg)`, easing: ease.soft },
    { offset: 1, transform: "translate3d(0,0,0) scale(1) rotateX(0deg)" },
  ];
}

// 미리 계산한 속도 곡선 → 입자 변위 (결정적: 시간만으로 위치 계산 → 프레임 드랍에도 일관)
const DISP: number[] = (() => {
  const out: number[] = [];
  let acc = 0;
  for (let i = 0; i <= TX_MS; i++) {
    const t = i / 1000;
    const pulse = Math.exp(-Math.pow((t - 0.86) / 0.24, 2));
    const tail = t > 0.4 ? 0.06 * Math.exp(-(t - 0.4) * 1.6) : 0;
    acc += (pulse * 3.1 + tail) / 1000;
    out.push(acc);
  }
  return out;
})();
const speedAt = (ms: number): number => { const i = Math.max(1, Math.min(TX_MS, Math.round(ms))); return (DISP[i] - DISP[i - 1]) * 1000; };

export function runSceneTransition(route: Route, host: TxHost): { cancel: () => void } {
  const { box, cam } = host;
  const d = route.dir;
  const made: HTMLElement[] = [];
  const anims: Animation[] = [];
  const timers: number[] = [];
  let raf = 0;
  let done = false;
  box.classList.add("pbw-tx");
  // 입력 차단 막(투명) — 줌/팬/탭 전부 막고, 끝나면 제거
  const shield = mk("div", "position:absolute;inset:0;z-index:3260;background:transparent;touch-action:none;", box);
  made.push(shield);
  ["pointerdown", "touchstart", "wheel", "click", "dblclick"].forEach((ev: string) => shield.addEventListener(ev, (e: Event) => { e.stopPropagation(); if (ev !== "touchstart") e.preventDefault(); }, { passive: ev === "touchstart" }));
  // 목적지 배경 미리 디코드 (교체 순간 빈 프레임 방지)
  try { const im = new Image(); im.src = host.bg(route.to); if (im.decode) im.decode().catch(() => undefined); } catch (_e) { /* noop */ }

  const finish = (): void => {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    timers.forEach((t: number) => window.clearTimeout(t));
    anims.forEach((a: Animation) => { try { a.cancel(); } catch (_e) { /* noop */ } });
    made.forEach((e: HTMLElement) => e.remove());
    cam.style.transform = "";
    cam.style.willChange = "";
    box.style.perspective = "";
    box.classList.remove("pbw-tx");
    host.onDone();
  };
  let swapped = false;
  const doSwap = (): void => { if (!swapped && !done) { swapped = true; host.swap(); } };

  // ── 접근성: 동작 줄이기 → 짧고 부드러운 버전 (크림 베일 + 6px 이동)
  if (host.reduced) {
    const veil = mk("div", "position:absolute;inset:0;z-index:3250;pointer-events:none;background:#f4eee4;opacity:0;", box);
    made.push(veil);
    anims.push(veil.animate([{ opacity: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: RED_MS, easing: "ease-in-out", fill: "both" }));
    anims.push(cam.animate([{ transform: "none" }, { transform: `translate3d(0,${d * 6}px,0)`, offset: 0.5 }, { transform: `translate3d(0,${-d * 6}px,0)`, offset: 0.5001 }, { transform: "none" }], { duration: RED_MS, easing: "ease-in-out" }));
    timers.push(window.setTimeout(doSwap, RED_MS * 0.5));
    timers.push(window.setTimeout(finish, RED_MS + 20));
    return { cancel: finish };
  }

  const W = box.clientWidth, H = box.clientHeight;
  const t0 = performance.now();
  box.style.perspective = `${Math.round(Math.max(W, H) * 1.6)}px`;
  cam.style.willChange = "transform";

  // ── 원경: 건물 샤프트(층 라인) — 느린 패럴랙스
  const far = mk("div", `position:absolute;left:-10%;width:120%;top:-150%;height:400%;z-index:-1;pointer-events:none;
    background:
      radial-gradient(60% 18% at 50% 50%, rgba(255,226,160,.35), rgba(255,226,160,0) 70%),
      repeating-linear-gradient(180deg, rgba(178,140,70,0) 0, rgba(178,140,70,0) ${Math.round(H * 0.42)}px, rgba(190,150,80,.42) ${Math.round(H * 0.42)}px, rgba(255,240,205,.7) ${Math.round(H * 0.42) + 2}px, rgba(178,140,70,0) ${Math.round(H * 0.42) + 6}px),
      linear-gradient(90deg, #e7dccb 0%, #f3ecdf 22%, #f7f1e6 50%, #f3ecdf 78%, #e7dccb 100%);`, box, cam);
  made.push(far);
  anims.push(far.animate([
    { transform: "translate3d(0,0,0)", easing: ease.soft },
    { transform: `translate3d(0,${d * 1}%,0)`, offset: 0.2, easing: ease.io },
    { transform: `translate3d(0,${d * 17}%,0)`, offset: 0.68, easing: ease.outQ },
    { transform: `translate3d(0,${d * 19}%,0)` },
  ], { duration: TX_MS, fill: "both" }));

  // ── 잔상(금빛 고스트): 출발/도착 장면 그림을 카메라 뒤에서 살짝 늦게 따라오게
  const ghost = (s: SpaceId, kf: Keyframe[], start: number, dur: number, lag: number, op: number): void => {
    const g = mk("div", `position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0;transform-origin:50% 50%;`, box, cam);
    const w = host.world;
    const inner = mk("div", `position:absolute;left:0;top:0;width:${w ? w.offsetWidth : W}px;height:${w ? w.offsetHeight : H}px;transform-origin:0 0;transform:${host.zoomTr(s)};`, g);
    const img = mk("img", "position:absolute;inset:0;width:100%;height:100%;display:block;filter:sepia(.85) saturate(1.6) brightness(1.12) blur(1.5px);", inner) as HTMLImageElement;
    img.src = host.bg(s);
    img.alt = "";
    made.push(g);
    anims.push(g.animate(kf, { duration: dur, delay: start + lag, fill: "both" }));
    anims.push(g.animate([{ opacity: 0 }, { opacity: op, offset: 0.25 }, { opacity: op * 0.8, offset: 0.7 }, { opacity: 0 }], { duration: dur * 0.9, delay: start + lag, fill: "both" }));
  };
  ghost(route.from, camOut(d), 0, SWAP_MS, 55, 0.34);
  ghost(route.from, camOut(d), 0, SWAP_MS, 110, 0.18);
  ghost(route.to, camIn(d), SWAP_MS, 520, 50, 0.32);
  ghost(route.to, camIn(d), SWAP_MS, 520, 100, 0.16);

  // ── 카메라 (살아있는 장면 전체)
  const a1 = cam.animate(camOut(d), { duration: SWAP_MS, fill: "forwards" });
  anims.push(a1);
  let phase2 = false;
  const toPhase2 = (): void => {
    if (phase2 || done) return;
    phase2 = true;
    makeFromWin();
    toWin.style.display = "none";
    doSwap();
    try { a1.cancel(); } catch (_e) { /* noop */ }
    anims.push(cam.animate(camIn(d), { duration: TX_MS - SWAP_MS, fill: "forwards" }));
  };
  timers.push(window.setTimeout(toPhase2, SWAP_MS + 40)); // 안전망 (보통은 rAF 에서 프레임 맞춰 교체)

  // ── 근경: 천장/옥상 슬래브 + 빔 (빠른 패럴랙스). 상승이면 위→아래, 하강이면 아래→위로 스침
  const slabCss = (h: number, body: string): string => `position:absolute;left:-15%;width:130%;height:${h}%;top:0;z-index:3240;pointer-events:none;will-change:transform;background:${body};`;
  const sweep = (el: HTMLElement, hPct: number, t0: number, dur: number, easing: string): void => {
    const from = d > 0 ? -hPct - 5 : 105, to = d > 0 ? 105 : -hPct - 5;
    // translateY 는 요소 자신의 높이 기준 % → 상자 높이 기준으로 환산
    const k = 100 / hPct;
    anims.push(el.animate([
      { transform: `translate3d(0,${from * k}%,0)` },
      { transform: `translate3d(0,${to * k}%,0)` },
    ], { duration: dur, delay: t0, easing, fill: "both" }));
  };
  // 메인 슬래브: 교체 순간(≈0.85s)에 화면을 덮음 (검정 X, 크림 콘크리트 + 금빛 엣지 라이트)
  // 슬래브 두께(상자 높이 %) — 교체 순간(SWAP_MS)에 화면 한가운데를 지나감
  const SH = 30, SD = 440, S0 = SWAP_MS - SD / 2;
  const yA = d > 0 ? -SH - 2 : 102, yB = d > 0 ? 102 : -SH - 2; // 슬래브 위쪽 모서리 위치(상자 %) 시작→끝
  const slab = mk("div", slabCss(SH, `
      radial-gradient(16px 10px at 50% 88%, rgba(255,246,214,1), rgba(255,226,150,.6) 45%, rgba(255,226,150,0) 100%) 0 0 / 20% 100% repeat-x,
      linear-gradient(180deg,
        rgba(255,238,196,1) 0, #f1e0bd 3%, #e6d1ad 8%, #dcc39c 14%, rgba(201,160,90,1) 16%, rgba(255,232,170,1) 18%,
        #ebe0cf 20%, #e2d5c0 36%, #d9cab2 38%, #e5d9c6 40%, #dfd1bb 58%, #d6c6ab 60%, #e1d4bf 62%, #dbcbb3 72%,
        rgba(201,160,90,1) 74%, rgba(255,232,170,1) 76%, #f4ede2 78%, #f8f3ea 90%, #f1e8d9 97%, rgba(232,190,100,.95) 99%, rgba(255,236,190,1) 100%),
      repeating-linear-gradient(90deg, rgba(120,90,50,.05) 0 1px, rgba(0,0,0,0) 1px 38px)`) + "box-shadow:0 0 30px 6px rgba(232,184,74,.34);", box);
  made.push(slab);
  anims.push(slab.animate([{ transform: `translate3d(0,${(yA * 100) / SH}%,0)` }, { transform: `translate3d(0,${(yB * 100) / SH}%,0)` }], { duration: SD, delay: S0, easing: "linear", fill: "both" }));
  // 합성 창: 슬래브 앞쪽(진행 방향)엔 목적지, 뒤쪽엔 출발지 — 슬래브 모서리에 붙어 같이 움직이고 내용은 제자리
  const persp = box.style.perspective;
  const windowOf = (ahead: boolean, plateKf: Keyframe[], plateDelay: number, plateDur: number, fill: (cam: HTMLElement) => void, vis0: number, off: number): HTMLElement => {
    // ahead(목적지 쪽): d>0 이면 슬래브 위, d<0 이면 슬래브 아래
    const above = ahead === d > 0;
    const T = (y: number): number => (above ? y - 100 : y + SH);
    const win = mk("div", "position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;z-index:3230;pointer-events:none;visibility:hidden;", box);
    const inn = mk("div", `position:absolute;left:0;top:0;width:100%;height:100%;perspective:${persp};perspective-origin:50% 50%;`, win);
    const pc = mk("div", "position:absolute;inset:0;transform-origin:50% 50%;", inn);
    fill(pc);
    made.push(win);
    anims.push(win.animate([{ transform: `translate3d(0,${T(yA)}%,0)` }, { transform: `translate3d(0,${T(yB)}%,0)` }], { duration: SD, delay: S0 - off, easing: "linear", fill: "both" }));
    anims.push(inn.animate([{ transform: `translate3d(0,${-T(yA)}%,0)` }, { transform: `translate3d(0,${-T(yB)}%,0)` }], { duration: SD, delay: S0 - off, easing: "linear", fill: "both" }));
    anims.push(pc.animate(plateKf, { duration: plateDur, delay: plateDelay - off, easing: "linear", fill: "both" }));
    if (vis0 - off > 0) anims.push(win.animate([{ visibility: "hidden" }, { visibility: "visible" }], { duration: 1, delay: vis0 - off, easing: "step-start", fill: "forwards" }));
    else win.style.visibility = "visible";
    return win;
  };
  // 목적지 판(교체 전): 배경 + 시간대 색조 (줌 상태 동일)
  const toWin = windowOf(true, [
    { transform: `translate3d(0,${-d * 72}%,0) scale(1.14) rotateX(${-d * 11}deg)` },
    { transform: `translate3d(0,${-d * 36}%,0) scale(1.1) rotateX(${-d * 9}deg)` },
  ], S0, SWAP_MS - S0, (pc: HTMLElement) => {
    const w = host.world;
    const wd = mk("div", `position:absolute;left:0;top:0;width:${w ? w.offsetWidth : W}px;height:${w ? w.offsetHeight : H}px;transform-origin:0 0;transform:${host.zoomTr(route.to)};`, pc);
    const im = mk("img", "position:absolute;inset:0;width:100%;height:100%;display:block;", wd) as HTMLImageElement;
    im.src = host.bg(route.to);
    im.alt = "";
    const tn = host.tint(route.to);
    if (tn.o > 0) mk("div", `position:absolute;inset:0;background:${tn.c};opacity:${tn.o};`, wd);
  }, S0, 0);
  let fromWin: HTMLElement | null = null;
  const makeFromWin = (): void => {
    // 출발지 판(교체 후): 교체 직전의 살아있는 장면(배경·가구·봇)을 그대로 복제
    const w = host.world;
    if (!w) return;
    const cl = w.cloneNode(true) as HTMLElement;
    cl.removeAttribute("id");
    fromWin = windowOf(false, [{ transform: `translate3d(0,${d * 66}%,0) scale(.8) rotateX(${d * 12}deg)` }, { transform: `translate3d(0,${d * 92}%,0) scale(.77) rotateX(${d * 13}deg)` }], SWAP_MS, S0 + SD - SWAP_MS,
      (pc: HTMLElement) => { pc.appendChild(cl); }, 0, performance.now() - t0);
  };
  // 얇은 빔(층 구조) — 앞뒤로 서로 다른 속도
  const beam = (t0: number, dur: number, hPct: number, op: number): void => {
    const b = mk("div", slabCss(hPct, `linear-gradient(180deg, rgba(255,232,180,${op}) 0, rgba(233,220,198,${op}) 25%, rgba(214,196,166,${op}) 80%, rgba(201,160,90,${op}) 100%)`) + "box-shadow:0 0 18px rgba(232,184,74,.28);", box);
    made.push(b);
    sweep(b, hPct, t0, dur, "linear");
  };
  beam(470, 330, 7, 0.75);
  beam(560, 300, 3.5, 0.55);
  beam(1010, 330, 9, 0.8);
  beam(1110, 380, 4, 0.5);

  // ── 중앙 금빛 에너지 (준비 단계에 모였다가 출발 때 위/아래로 늘어나며 사라짐)
  const glow = mk("div", `position:absolute;left:50%;top:50%;width:${Math.round(Math.min(W, H) * 0.9)}px;height:${Math.round(Math.min(W, H) * 0.9)}px;margin-left:-${Math.round(Math.min(W, H) * 0.45)}px;margin-top:-${Math.round(Math.min(W, H) * 0.45)}px;z-index:3245;pointer-events:none;border-radius:50%;
    background:radial-gradient(circle, rgba(255,238,192,.7) 0, rgba(246,206,110,.32) 22%, rgba(236,190,90,.1) 45%, rgba(236,190,90,0) 66%);opacity:0;`, box);
  made.push(glow);
  anims.push(glow.animate([
    { opacity: 0, transform: "scale(.45)", easing: ease.soft },
    { opacity: 0.7, transform: "scale(1)", offset: 0.2, easing: ease.inQ },
    { opacity: 0, transform: `scale(.7,2.6) translate3d(0,${d * 18}%,0)`, offset: 0.46 },
    { opacity: 0, transform: "scale(.7,2.6)" },
  ], { duration: TX_MS, fill: "both" }));
  // 도착 후 은은한 금빛 안착 광(번쩍임 X)
  const settle = mk("div", "position:absolute;inset:0;z-index:3245;pointer-events:none;opacity:0;background:radial-gradient(120% 80% at 50% 55%, rgba(255,232,170,.0) 40%, rgba(240,200,110,.22) 100%);", box);
  made.push(settle);
  anims.push(settle.animate([{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: TX_MS, easing: "ease-in-out", fill: "both" }));

  // ── 캔버스: 금빛 입자 → 트레일 (가벼운 2D, dpr ≤ 2)
  const cv = mk("canvas", "position:absolute;inset:0;width:100%;height:100%;z-index:3250;pointer-events:none;", box) as HTMLCanvasElement;
  made.push(cv);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.max(1, Math.round(W * dpr));
  cv.height = Math.max(1, Math.round(H * dpr));
  const ctx = cv.getContext("2d");
  const N = W * H > 600000 ? 90 : 64;
  let seed = 7;
  const rnd = (): number => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const P = Array.from({ length: N }, () => ({ a: rnd() * Math.PI * 2, r: 0.35 + rnd() * 0.45, xs: rnd(), m: 0.55 + rnd() * 0.9, sz: 0.8 + rnd() * 1.8, y0: rnd(), hue: rnd() }));
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 32;
  const sg = sprite.getContext("2d");
  if (sg) {
    const gr = sg.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, "rgba(255,246,214,1)");
    gr.addColorStop(0.3, "rgba(246,206,110,.85)");
    gr.addColorStop(1, "rgba(232,184,74,0)");
    sg.fillStyle = gr;
    sg.fillRect(0, 0, 32, 32);
  }
  const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.5;
  const sm = (x: number): number => x * x * (3 - 2 * x);
  const draw = (): void => {
    if (done || !ctx) return;
    const ms = Math.min(TX_MS, performance.now() - t0);
    if (ms >= SWAP_MS - 8) toPhase2();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const kA = sm(Math.min(1, ms / 400));
    const D = DISP[Math.round(ms)];
    const sp = speedAt(ms);
    const fade = ms < 1300 ? 1 : Math.pow(Math.max(0, 1 - (ms - 1300) / 700), 1.4);
    const burst = sm(Math.min(1, Math.max(0, (ms - 400) / 360)));
    ctx.lineCap = "round";
    for (const p of P) {
      const ang = p.a + kA * 1.1;
      const rr = p.r * R * (1 - kA * 0.82);
      const gx = cx + Math.cos(ang) * rr, gy = cy + Math.sin(ang) * rr * 0.8;
      const x = gx + (p.xs * W - gx) * burst;
      let y = gy + (p.y0 - 0.5) * H * 0.6 * burst + d * D * p.m * H;
      const span = H * 1.2;
      y = ((((y + H * 0.1) % span) + span) % span) - H * 0.1;
      const al = (ms < 400 ? 0.15 + kA * 0.75 : 0.9) * fade * (0.55 + p.m * 0.35);
      if (al < 0.01) continue;
      const len = sp * p.m * H * 0.055;
      const s = p.sz * (0.8 + p.m * 0.5);
      if (len > 2) {
        ctx.strokeStyle = p.hue > 0.5 ? `rgba(236,190,90,${(al * 0.55).toFixed(3)})` : `rgba(250,222,150,${(al * 0.6).toFixed(3)})`;
        ctx.lineWidth = s * 0.9;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y - d * len);
        ctx.stroke();
      }
      ctx.globalAlpha = al;
      ctx.drawImage(sprite, x - s * 3, y - s * 3, s * 6, s * 6);
      ctx.globalAlpha = 1;
    }
    if (ms < TX_MS) raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);

  timers.push(window.setTimeout(finish, TX_MS + 30));
  return { cancel: finish };
}
