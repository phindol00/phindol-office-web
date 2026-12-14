// PHINDOL OFFICE v47+UIUX · SceneTransition — 공간 사이 "카메라 이동" 전환 공통 모듈 (좌/우 패닝, 1초)
//  + 유니크 레이어: 아이소메트릭 바닥 타일 패럴랙스 · Liquid Glass 굴절 밴드 · PHINDOL 볼 음표(파랑/노랑) 트레일 · 목적지 유리 필
//  - SPACE_ORDER: SPACE 메뉴 탭 순서 = 공간 지도의 가로 배치. 오른쪽 탭으로 가면 카메라가 오른쪽(장면은 왼쪽)으로, 왼쪽 탭이면 반대.
//  - SPACE_MAP: 각 공간의 위치(x = 탭 순서, y = 층). 나중에 위/아래 경로를 다시 쓰고 싶으면 y 로 구분하면 됨.
//  - routeOf(from, to): 전환 정보(방향) 반환. 같은 공간이면 null.
//  - runSceneTransition(route, host): 살아있는 장면(카메라 래퍼)을 CSS 3D 로 옆으로 밀어내고, 세로 벽/기둥 구간이 화면을 쓸고 지나가는
//    순간(출발지=한쪽, 목적지=반대쪽)에 host.swap() 으로 공간을 교체. 시뮬레이션은 건드리지 않음. transform/opacity 위주.

export type SpaceId = "office" | "roof" | "sc" | "house";

export const SPACE_ORDER: SpaceId[] = ["office", "roof", "sc", "house"]; // = SPACE 메뉴 탭 순서
export const SPACE_MAP: Record<SpaceId, { x: number; y: number }> = {
  office: { x: 0, y: 0 },
  roof: { x: 1, y: 0 },
  sc: { x: 2, y: 0 },
  house: { x: 3, y: 0 },
};
// 목적지 필 표시용 이름/액센트 (음표 마크 색과 맞춤)
export const SPACE_LABEL: Record<SpaceId, { name: string; accent: string }> = {
  office: { name: "사무실", accent: "#5b8def" },
  roof: { name: "루프탑", accent: "#f2b705" },
  sc: { name: "슈퍼차저", accent: "#2f9a63" },
  house: { name: "핀돌 하우스", accent: "#7b62d6" },
};

// 카메라 방향: dir = +1 → 카메라가 오른쪽으로(장면은 왼쪽으로 빠짐), -1 → 왼쪽
export type Route = { kind: "horizontal"; dir: 1 | -1; from: SpaceId; to: SpaceId; hops: number };

export function routeOf(from: SpaceId, to: SpaceId): Route | null {
  if (from === to) return null;
  const a = SPACE_MAP[from], b = SPACE_MAP[to];
  if (a.x === b.x) return null;
  return { kind: "horizontal", dir: b.x > a.x ? 1 : -1, from, to, hops: Math.abs(b.x - a.x) };
}

export interface TxHost {
  box: HTMLElement; // .hud-box (overflow hidden)
  cam: HTMLElement; // 카메라 래퍼 (장면 + 봇 + 이름표)
  world: HTMLElement | null; // 줌 레이어
  bg: (s: SpaceId) => string; // 공간 배경 이미지
  zoomTr: (s: SpaceId) => string; // 공간별 현재 줌 transform
  tint: (s: SpaceId) => { c: string; o: number }; // 공간별 현재 시간대 색조
  swap: () => void; // 실제 공간 교체 (setView)
  reduced: boolean;
  onDone: () => void;
}

export const TX_MS = 1000;
const SWAP_MS = 430; // 벽이 화면을 가로지르는 한가운데
const RED_MS = 520;

const ease = {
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

// s = 장면이 움직이는 방향 (+1 오른쪽 / -1 왼쪽) = -dir
const OUT_END = (s: number): string => `translate3d(${s * 66}%,0,0) scale(.8) rotateY(${-s * 12}deg)`;
const IN_START = (s: number): string => `translate3d(${-s * 36}%,0,0) scale(1.1) rotateY(${s * 9}deg)`;
function camOut(s: number): Keyframe[] {
  return [
    { offset: 0, transform: "translate3d(0,0,0) scale(1) rotateY(0deg)", easing: ease.soft },
    { offset: 200 / SWAP_MS, transform: `translate3d(${s * 1.6}%,0,0) scale(.94) rotateY(${-s * 1.5}deg)`, easing: "cubic-bezier(.5,0,.75,.4)" },
    { offset: 345 / SWAP_MS, transform: `translate3d(${s * 22}%,0,0) scale(.86) rotateY(${-s * 7}deg)`, easing: "linear" },
    { offset: 1, transform: OUT_END(s) },
  ];
}
function camIn(s: number): Keyframe[] {
  const n = TX_MS - SWAP_MS;
  return [
    { offset: 0, transform: IN_START(s), easing: ease.outQ },
    { offset: 225 / n, transform: `translate3d(${-s * 2.6}%,0,0) scale(1.018) rotateY(${s * 0.8}deg)`, easing: ease.soft },
    { offset: 1, transform: "translate3d(0,0,0) scale(1) rotateY(0deg)" },
  ];
}

export function runSceneTransition(route: Route, host: TxHost): { cancel: () => void } {
  const { box, cam } = host;
  const s = -route.dir; // 장면 이동 방향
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
    const veil = mk("div", "position:absolute;inset:0;z-index:3250;pointer-events:none;background:#f5f5f7;opacity:0;", box);
    made.push(veil);
    anims.push(veil.animate([{ opacity: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: RED_MS, easing: "ease-in-out", fill: "both" }));
    anims.push(cam.animate([{ transform: "none" }, { transform: `translate3d(${s * 6}px,0,0)`, offset: 0.5 }, { transform: `translate3d(${-s * 6}px,0,0)`, offset: 0.5001 }, { transform: "none" }], { duration: RED_MS, easing: "ease-in-out" }));
    timers.push(window.setTimeout(doSwap, RED_MS * 0.5));
    timers.push(window.setTimeout(finish, RED_MS + 20));
    return { cancel: finish };
  }

  const W = box.clientWidth, H = box.clientHeight;
  const t0 = performance.now();
  box.style.perspective = `${Math.round(Math.max(W, H) * 1.6)}px`;
  cam.style.willChange = "transform";

  // ── 원경: 건물 외벽 기둥 라인 — 느린 패럴랙스
  const colW = Math.round(W * 0.42);
  const far = mk("div", `position:absolute;top:-10%;height:120%;left:-150%;width:400%;z-index:-1;pointer-events:none;
    background:
      radial-gradient(18% 60% at 50% 50%, rgba(255,226,160,.28), rgba(255,226,160,0) 70%),
      repeating-linear-gradient(90deg, rgba(178,140,70,0) 0, rgba(178,140,70,0) ${colW}px, rgba(190,150,80,.42) ${colW}px, rgba(255,240,205,.7) ${colW + 2}px, rgba(178,140,70,0) ${colW + 6}px),
      linear-gradient(180deg, #e7dccb 0%, #f3ecdf 22%, #f7f1e6 50%, #f3ecdf 78%, #e7dccb 100%);`, box, cam);
  made.push(far);
  anims.push(far.animate([
    { transform: "translate3d(0,0,0)", easing: ease.soft },
    { transform: `translate3d(${s * 1}%,0,0)`, offset: 0.2, easing: ease.io },
    { transform: `translate3d(${s * 17}%,0,0)`, offset: 0.68, easing: ease.outQ },
    { transform: `translate3d(${s * 19}%,0,0)` },
  ], { duration: TX_MS, fill: "both" }));

  // ── 잔상(고스트): 출발/도착 장면 그림을 카메라 뒤에서 살짝 늦게 따라오게
  const ghost = (sp: SpaceId, kf: Keyframe[], start: number, dur: number, lag: number, op: number): void => {
    const g = mk("div", `position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0;transform-origin:50% 50%;`, box, cam);
    const w = host.world;
    const inner = mk("div", `position:absolute;left:0;top:0;width:${w ? w.offsetWidth : W}px;height:${w ? w.offsetHeight : H}px;transform-origin:0 0;transform:${host.zoomTr(sp)};`, g);
    const img = mk("img", "position:absolute;inset:0;width:100%;height:100%;display:block;filter:sepia(.85) saturate(1.6) brightness(1.12) blur(1.5px);", inner) as HTMLImageElement;
    img.src = host.bg(sp);
    img.alt = "";
    made.push(g);
    anims.push(g.animate(kf, { duration: dur, delay: start + lag, fill: "both" }));
    anims.push(g.animate([{ opacity: 0 }, { opacity: op, offset: 0.25 }, { opacity: op * 0.8, offset: 0.7 }, { opacity: 0 }], { duration: dur * 0.9, delay: start + lag, fill: "both" }));
  };
  ghost(route.from, camOut(s), 0, SWAP_MS, 28, 0.34);
  ghost(route.from, camOut(s), 0, SWAP_MS, 55, 0.18);
  ghost(route.to, camIn(s), SWAP_MS, 260, 25, 0.32);
  ghost(route.to, camIn(s), SWAP_MS, 260, 50, 0.16);

  // ── 카메라 (살아있는 장면 전체)
  const a1 = cam.animate(camOut(s), { duration: SWAP_MS, fill: "forwards" });
  anims.push(a1);
  let phase2 = false;
  const makeFromWin = (): void => { /* 아래에서 정의 */ };
  let fromHook: () => void = makeFromWin;
  let toHide: () => void = () => undefined;
  const toPhase2 = (): void => {
    if (phase2 || done) return;
    phase2 = true;
    fromHook();
    toHide();
    doSwap();
    try { a1.cancel(); } catch (_e) { /* noop */ }
    anims.push(cam.animate(camIn(s), { duration: TX_MS - SWAP_MS, fill: "forwards" }));
  };
  timers.push(window.setTimeout(toPhase2, SWAP_MS + 30)); // 안전망 (보통은 rAF 에서 프레임 맞춰 교체)

  // ── 근경: 벽/기둥 구간 + 빔 (빠른 패럴랙스). 장면이 움직이는 방향으로 스침
  const wallCss = (w: number, body: string): string => `position:absolute;top:0;height:100%;width:${w}%;left:0;z-index:3240;pointer-events:none;will-change:transform;background:${body};`;
  const sweep = (el: HTMLElement, wPct: number, st: number, dur: number, easing: string): void => {
    const from = s > 0 ? -wPct - 5 : 105, to = s > 0 ? 105 : -wPct - 5;
    const k = 100 / wPct; // translateX % 는 요소 자신의 폭 기준 → 상자 폭 기준으로 환산
    anims.push(el.animate([{ transform: `translate3d(${from * k}%,0,0)` }, { transform: `translate3d(${to * k}%,0,0)` }], { duration: dur, delay: st, easing, fill: "both" }));
  };
  // 벽 폭(상자 폭 %) — 교체 순간(SWAP_MS)에 화면 한가운데를 지나감
  const WW = W > 700 ? 20 : 30, SD = 220, S0 = SWAP_MS - SD / 2;
  const xA = s > 0 ? -WW - 2 : 102, xB = s > 0 ? 102 : -WW - 2; // 벽 왼쪽 모서리 위치(상자 %) 시작→끝
  const wall = mk("div", wallCss(WW, `
      linear-gradient(90deg,
        rgba(255,238,196,1) 0, #f1e0bd 3%, #e6d1ad 8%, #dcc39c 14%, rgba(201,160,90,1) 16%, rgba(255,232,170,1) 18%,
        #ebe0cf 20%, #e2d5c0 36%, #d9cab2 38%, #e5d9c6 40%, #dfd1bb 58%, #d6c6ab 60%, #e1d4bf 62%, #dbcbb3 72%,
        rgba(201,160,90,1) 74%, rgba(255,232,170,1) 76%, #f4ede2 78%, #f8f3ea 90%, #f1e8d9 97%, rgba(232,190,100,.95) 99%, rgba(255,236,190,1) 100%),
      repeating-linear-gradient(0deg, rgba(120,90,50,.05) 0 1px, rgba(0,0,0,0) 1px 38px)`) + "box-shadow:0 0 30px 6px rgba(232,184,74,.34);", box);
  made.push(wall);
  anims.push(wall.animate([{ transform: `translate3d(${(xA * 100) / WW}%,0,0)` }, { transform: `translate3d(${(xB * 100) / WW}%,0,0)` }], { duration: SD, delay: S0, easing: "linear", fill: "both" }));
  // 합성 창: 벽 뒤쪽(장면이 오는 쪽)엔 목적지, 앞쪽엔 출발지 — 벽 모서리에 붙어 같이 움직이고 내용은 제자리
  const persp = box.style.perspective;
  const windowOf = (ahead: boolean, plateKf: Keyframe[], plateDelay: number, fill: (pc: HTMLElement) => void, vis0: number, off: number): HTMLElement => {
    // ahead(목적지 쪽): s>0 이면 벽 왼쪽, s<0 이면 벽 오른쪽
    const left = ahead === s > 0;
    const T = (x: number): number => (left ? x - 100 : x + WW);
    const win = mk("div", "position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;z-index:3230;pointer-events:none;visibility:hidden;", box);
    const inn = mk("div", `position:absolute;left:0;top:0;width:100%;height:100%;perspective:${persp};perspective-origin:50% 50%;`, win);
    const pc = mk("div", "position:absolute;inset:0;transform-origin:50% 50%;", inn);
    fill(pc);
    made.push(win);
    anims.push(win.animate([{ transform: `translate3d(${T(xA)}%,0,0)` }, { transform: `translate3d(${T(xB)}%,0,0)` }], { duration: SD, delay: S0 - off, easing: "linear", fill: "both" }));
    anims.push(inn.animate([{ transform: `translate3d(${-T(xA)}%,0,0)` }, { transform: `translate3d(${-T(xB)}%,0,0)` }], { duration: SD, delay: S0 - off, easing: "linear", fill: "both" }));
    anims.push(pc.animate(plateKf, { duration: SWAP_MS - S0 + (ahead ? 0 : SD - (SWAP_MS - S0)), delay: plateDelay - off, easing: "linear", fill: "both" }));
    if (vis0 - off > 0) anims.push(win.animate([{ visibility: "hidden" }, { visibility: "visible" }], { duration: 1, delay: vis0 - off, easing: "step-start", fill: "forwards" }));
    else win.style.visibility = "visible";
    return win;
  };
  // 목적지 판(교체 전): 배경 + 시간대 색조 (줌 상태 동일)
  const toWin = windowOf(true, [
    { transform: `translate3d(${-s * 72}%,0,0) scale(1.14) rotateY(${s * 11}deg)` },
    { transform: IN_START(s) },
  ], S0, (pc: HTMLElement) => {
    const w = host.world;
    const wd = mk("div", `position:absolute;left:0;top:0;width:${w ? w.offsetWidth : W}px;height:${w ? w.offsetHeight : H}px;transform-origin:0 0;transform:${host.zoomTr(route.to)};`, pc);
    const im = mk("img", "position:absolute;inset:0;width:100%;height:100%;display:block;", wd) as HTMLImageElement;
    im.src = host.bg(route.to);
    im.alt = "";
    const tn = host.tint(route.to);
    if (tn.o > 0) mk("div", `position:absolute;inset:0;background:${tn.c};opacity:${tn.o};`, wd);
  }, S0, 0);
  toHide = (): void => { toWin.style.display = "none"; };
  fromHook = (): void => {
    // 출발지 판(교체 후): 교체 직전의 살아있는 장면(배경·가구·봇)을 그대로 복제
    const w = host.world;
    if (!w) return;
    const cl = w.cloneNode(true) as HTMLElement;
    cl.removeAttribute("id");
    windowOf(false, [{ transform: OUT_END(s) }, { transform: `translate3d(${s * 92}%,0,0) scale(.77) rotateY(${-s * 13}deg)` }], SWAP_MS,
      (pc: HTMLElement) => { pc.appendChild(cl); }, 0, performance.now() - t0);
  };
  // 얇은 기둥(벽 구조) — 앞뒤로 서로 다른 속도
  const beam = (st: number, dur: number, wPct: number, op: number): void => {
    const b = mk("div", wallCss(wPct, `linear-gradient(90deg, rgba(255,232,180,${op}) 0, rgba(233,220,198,${op}) 25%, rgba(214,196,166,${op}) 80%, rgba(201,160,90,${op}) 100%)`) + "box-shadow:0 0 18px rgba(232,184,74,.28);", box);
    made.push(b);
    sweep(b, wPct, st, dur, "linear");
  };
  beam(235, 165, 7, 0.75);
  beam(280, 150, 3.5, 0.55);
  beam(505, 165, 9, 0.8);
  beam(555, 190, 4, 0.5);

  // ── 유니크 레이어 1: 아이소메트릭 바닥 타일 — 카메라 이동 방향과 반대로 흐르는 다이아몬드 그리드(디오라마 바닥감)
  const tile = Math.max(34, Math.round(W / 16));
  const floor = mk("div", `position:absolute;left:-25%;width:150%;bottom:-4%;height:34%;z-index:3242;pointer-events:none;opacity:0;
    transform-origin:50% 100%;
    background:
      repeating-linear-gradient(30deg, rgba(255,255,255,.55) 0 1.5px, rgba(255,255,255,0) 1.5px ${tile}px),
      repeating-linear-gradient(-30deg, rgba(120,140,180,.28) 0 1.5px, rgba(120,140,180,0) 1.5px ${tile}px),
      linear-gradient(180deg, rgba(245,245,247,0) 0%, rgba(245,245,247,.38) 55%, rgba(233,236,242,.55) 100%);
    -webkit-mask-image:linear-gradient(180deg, transparent 0%, #000 38%, #000 100%);
    mask-image:linear-gradient(180deg, transparent 0%, #000 38%, #000 100%);`, box);
  made.push(floor);
  anims.push(floor.animate([
    { opacity: 0, transform: `translate3d(${s * 4}%,6%,0) scaleY(.92)`, easing: ease.soft },
    { opacity: 1, transform: `translate3d(${s * -2}%,0,0) scaleY(1)`, offset: 0.42, easing: ease.io },
    { opacity: 0.9, transform: `translate3d(${s * -7}%,0,0) scaleY(1)`, offset: 0.72, easing: ease.outQ },
    { opacity: 0, transform: `translate3d(${s * -9}%,3%,0) scaleY(.96)` },
  ], { duration: TX_MS, fill: "both" }));

  // ── 유니크 레이어 2: Liquid Glass 굴절 밴드 — 벽보다 살짝 늦게 따라오며 장면을 유리처럼 굴절/블러
  const bandW = W > 700 ? 13 : 19;
  const band = mk("div", `position:absolute;top:-6%;height:112%;left:0;width:${bandW}%;z-index:3243;pointer-events:none;will-change:transform;
    background:linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.34) 30%, rgba(210,226,255,.20) 52%, rgba(255,240,200,.26) 72%, rgba(255,255,255,0) 100%);
    border-left:1px solid rgba(255,255,255,.65);border-right:1px solid rgba(255,255,255,.45);
    box-shadow:0 0 42px rgba(160,190,240,.30), inset 0 0 28px rgba(255,255,255,.35);
    backdrop-filter:blur(7px) saturate(1.7);-webkit-backdrop-filter:blur(7px) saturate(1.7);`, box);
  made.push(band);
  const bFrom = s > 0 ? -bandW - 6 : 106, bTo = s > 0 ? 106 : -bandW - 6, bk = 100 / bandW;
  anims.push(band.animate([
    { transform: `translate3d(${bFrom * bk}%,0,0) skewX(${-s * 5}deg)`, easing: ease.io },
    { transform: `translate3d(${((bFrom + bTo) / 2) * bk}%,0,0) skewX(${-s * 2}deg)`, offset: 0.55, easing: ease.outQ },
    { transform: `translate3d(${bTo * bk}%,0,0) skewX(0deg)` },
  ], { duration: 640, delay: 210, fill: "both" }));

  // ── 유니크 레이어 3: PHINDOL 볼 음표 트레일 — 파랑/노랑 음표가 이동 방향으로 흩날리며 목적지를 예고
  const noteGlyphs = ["♪", "♫", "♪", "♩", "♫", "♪"];
  const noteCols = ["#5b8def", "#f2b705"];
  const nCount = Math.min(9, 5 + route.hops * 2);
  for (let i = 0; i < nCount; i++) {
    const yPct = 16 + ((i * 53) % 62);
    const size = 15 + ((i * 7) % 14);
    const note = mk("div", `position:absolute;left:0;top:${yPct}%;z-index:3244;pointer-events:none;opacity:0;
      font-size:${size}px;font-weight:800;line-height:1;color:${noteCols[i % 2]};
      text-shadow:0 1px 0 rgba(255,255,255,.9),0 4px 14px rgba(90,120,200,.35);will-change:transform,opacity;`, box);
    note.textContent = noteGlyphs[i % noteGlyphs.length];
    made.push(note);
    const drift = 58 + ((i * 11) % 30); // 상자 폭 % 이동량
    const x0 = ((s > 0 ? 6 + (i % 3) * 5 : 88 - (i % 3) * 5) / 100) * W;
    const driftPx = (drift / 100) * W;
    anims.push(note.animate([
      { opacity: 0, transform: `translate3d(${x0}px,0,0) rotate(0deg) scale(.7)`, easing: ease.soft },
      { opacity: 0.95, transform: `translate3d(${x0 + s * driftPx * 0.45}px,${-14 - (i % 4) * 7}px,0) rotate(${s * 14}deg) scale(1.05)`, offset: 0.45, easing: ease.io },
      { opacity: 0, transform: `translate3d(${x0 + s * driftPx}px,${-30 - (i % 4) * 9}px,0) rotate(${s * 26}deg) scale(.9)` },
    ], { duration: 620, delay: 150 + i * 52, fill: "both" }));
  }

  // ── 유니크 레이어 4: 목적지 유리 필 — 교체 순간 상단에서 살짝 내려와 도착 공간을 알려주고 사라짐
  const lab = SPACE_LABEL[route.to];
  const pill = mk("div", `position:absolute;left:50%;top:14px;z-index:3246;pointer-events:none;opacity:0;
    display:flex;align-items:center;gap:7px;padding:7px 14px;border-radius:999px;white-space:nowrap;
    background:rgba(255,255,255,.66);border:1px solid rgba(255,255,255,.9);
    box-shadow:0 0 0 .5px rgba(0,0,0,.05),0 10px 28px rgba(0,0,0,.12);
    backdrop-filter:blur(16px) saturate(1.6);-webkit-backdrop-filter:blur(16px) saturate(1.6);
    font-size:13px;font-weight:800;letter-spacing:-.01em;color:#1d1d1f;will-change:transform,opacity;`, box);
  const dot = mk("span", `width:8px;height:8px;border-radius:50%;background:${lab.accent};box-shadow:0 0 8px ${lab.accent};flex:none;`, pill);
  void dot;
  const pillTx = mk("span", "", pill);
  pillTx.textContent = `${route.dir > 0 ? "→" : "←"} ${lab.name}`;
  made.push(pill);
  anims.push(pill.animate([
    { opacity: 0, transform: `translate3d(calc(-50% + ${s * -26}px),-10px,0) scale(.92)`, easing: ease.outQ },
    { opacity: 1, transform: "translate3d(-50%,0,0) scale(1)", offset: 0.32, easing: ease.soft },
    { opacity: 1, transform: "translate3d(-50%,0,0) scale(1)", offset: 0.78, easing: ease.io },
    { opacity: 0, transform: `translate3d(calc(-50% + ${s * 18}px),-6px,0) scale(.96)` },
  ], { duration: 560, delay: SWAP_MS - 60, fill: "both" }));

  // 도착 후 은은한 안착 광(번쩍임 X)
  const settle = mk("div", "position:absolute;inset:0;z-index:3245;pointer-events:none;opacity:0;background:radial-gradient(120% 80% at 50% 55%, rgba(255,232,170,.0) 40%, rgba(240,200,110,.22) 100%);", box);
  made.push(settle);
  anims.push(settle.animate([{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: TX_MS, easing: "ease-in-out", fill: "both" }));

  // 교체 시각은 rAF 에서 프레임에 맞춰 (타이머는 안전망)
  const tick = (): void => {
    if (done) return;
    if (performance.now() - t0 >= SWAP_MS - 8) toPhase2();
    if (performance.now() - t0 < TX_MS) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  timers.push(window.setTimeout(finish, TX_MS + 30));
  return { cancel: finish };
}
