// PHINDOL OFFICE v48 · Liquid Glass — 반투명 유리 재질 · 젤리 프레스 · 물방울 탭 표시 · 반사광 · 그림자/심도
//  - LG_CSS: 기존 스타일 위에 덮어쓰는 레이어(문서 맨 끝에 붙여 우선 적용). 장면 이미지·캐릭터는 건드리지 않음.
//  - 블러(backdrop-filter) 레이어 수 제한: 큰 패널(상단 바·하단 독·선택 패널·배너·팝업 배경)만. 작은 버튼/카드는 블러 없이 틴트 유리.
//  - installLiquidGlass(): 물방울 인디케이터(세그먼트/탭) + 포인터/기울기 반사광. 동작 줄이기면 애니메이션 최소화.

const TINT = "linear-gradient(115deg,rgba(255,255,255,.5) 0%,rgba(255,255,255,.08) 30%,rgba(255,240,212,.16) 62%,rgba(255,255,255,.34) 100%)";
const SPEC = "radial-gradient(130% 90% at var(--lgx) var(--lgy),rgba(255,255,255,.62),rgba(255,255,255,0) 58%)";
const RIM = "inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(201,160,90,.28),inset 0 0 0 .5px rgba(255,255,255,.55)";
const SHADOW = "0 1px 1px rgba(80,60,30,.06),0 4px 10px rgba(80,60,30,.07),0 14px 30px rgba(80,60,30,.10),0 30px 60px rgba(80,60,30,.08)";
const SHADOW_SM = "0 1px 1px rgba(80,60,30,.07),0 3px 8px rgba(80,60,30,.08),0 10px 22px rgba(80,60,30,.07)";

export const LG_CSS = `
@property --lgx{syntax:'<percentage>';inherits:true;initial-value:28%}
@property --lgy{syntax:'<percentage>';inherits:true;initial-value:0%}
:root{--lgx:28%;--lgy:0%;transition:--lgx .7s cubic-bezier(.2,.8,.2,1),--lgy .7s cubic-bezier(.2,.8,.2,1)}
/* ── 큰 유리 패널 (블러 O) */
.hud-gl,.mb,.sl-pnl{background:${SPEC},${TINT},rgba(255,252,246,.52)!important;-webkit-backdrop-filter:blur(22px) saturate(1.8) brightness(1.04)!important;backdrop-filter:blur(22px) saturate(1.8) brightness(1.04)!important;border:1px solid rgba(255,255,255,.62)!important;box-shadow:${RIM},${SHADOW}!important}
.mb.dk{background:radial-gradient(130% 90% at var(--lgx) var(--lgy),rgba(255,230,170,.16),rgba(255,230,170,0) 58%),linear-gradient(115deg,rgba(255,255,255,.12),rgba(255,255,255,0) 35%,rgba(242,198,109,.08) 70%,rgba(255,255,255,.1)),rgba(26,19,13,.56)!important;border-color:rgba(242,198,109,.3)!important;box-shadow:inset 0 1px 0 rgba(255,236,190,.35),inset 0 -1px 0 rgba(242,198,109,.25),0 10px 30px rgba(0,0,0,.35),0 30px 60px rgba(0,0,0,.25)!important}
.sl-pnl{position:relative}
/* ── 작은 유리 (블러 X, 틴트 + 림 + 반사광) */
.hud-ic,.mb-ic,.hud-x,.hud-pill,.hud-b.solo,.sl-cd,.sl-chips button,.hud-emp,.hud-met span,.hud-sch-row,.hud-lead,.hud-rep{background:${SPEC},${TINT},rgba(255,253,248,.7)!important;border:1px solid rgba(255,255,255,.75)!important;box-shadow:${RIM},${SHADOW_SM}!important}
.mb.dk .mb-ic{background:linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.03))!important;border-color:rgba(242,198,109,.3)!important;box-shadow:inset 0 1px 0 rgba(255,236,190,.3),0 4px 12px rgba(0,0,0,.25)!important}
.sl-cd{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.hud-pill.here,.hud-emp.here,.hud-b.solo.on{background:${SPEC},linear-gradient(160deg,rgba(255,244,214,.9),rgba(250,226,170,.55))!important;border-color:rgba(232,196,122,.9)!important;box-shadow:${RIM},0 0 0 1px rgba(214,166,80,.25),0 6px 18px rgba(196,145,60,.22)!important}
.sl-cd.on{background:radial-gradient(130% 90% at var(--lgx) var(--lgy),rgba(255,255,255,.55),rgba(255,255,255,0) 55%),linear-gradient(165deg,#ebc97f,#c39041 70%,#b07f33)!important;border-color:#f6dea6!important;box-shadow:inset 0 1px 0 rgba(255,246,220,.95),inset 0 -2px 4px rgba(120,80,20,.25),0 0 0 1px rgba(255,236,190,.5),0 10px 24px rgba(196,145,60,.45),0 0 20px rgba(255,205,110,.4)!important}
.sl-chips button.on{border-color:rgba(214,166,80,.85)!important;box-shadow:${RIM},0 0 0 1px rgba(214,166,80,.3),0 6px 16px rgba(214,166,80,.25)!important}
.hud-b.pri,.sl-go{box-shadow:inset 0 1px 0 rgba(255,250,232,.95),inset 0 -2px 6px rgba(150,100,30,.28),0 0 0 1px rgba(214,160,70,.3),0 6px 16px rgba(196,145,60,.35),0 18px 36px rgba(196,145,60,.22)!important;background-image:radial-gradient(120% 80% at var(--lgx) var(--lgy),rgba(255,255,255,.55),rgba(255,255,255,0) 55%),linear-gradient(180deg,#f3d48f,#d9b064 55%,#bf8f42)!important}
.sl-go{background-image:radial-gradient(120% 80% at var(--lgx) var(--lgy),rgba(255,255,255,.65),rgba(255,255,255,0) 55%),linear-gradient(180deg,#fff2c8,#f4cf7c 55%,#e0ac52)!important}
/* 상세 카드: 뒤가 이미 흐린 배경이라 블러 없이 밝은 유리 + 깊은 층 그림자 */
.dt-pn{background:${SPEC},${TINT},rgba(255,251,244,.88)!important;border:1px solid rgba(255,255,255,.8)!important;box-shadow:${RIM},0 0 0 1px rgba(242,198,109,.28),0 6px 14px rgba(0,0,0,.18),0 24px 50px rgba(0,0,0,.32),0 50px 90px rgba(0,0,0,.22)!important}
.dt-rail{background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.06))!important;border-color:rgba(255,255,255,.32)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 10px 28px rgba(0,0,0,.35)!important}
/* 세그먼트 · 탭 홈(움푹 들어간 유리 트랙) */
.hud-tabs,.hud-sm,.hud-grp,.mb-seg,.hud-seg{background:linear-gradient(180deg,rgba(120,96,60,.10),rgba(120,96,60,.05))!important;box-shadow:inset 0 1px 2px rgba(80,60,30,.12),inset 0 -1px 0 rgba(255,255,255,.6)}
.mb.dk .mb-seg{background:rgba(255,255,255,.07)!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.3),inset 0 -1px 0 rgba(255,255,255,.08)}
/* ── 물방울 인디케이터 */
.lg-seg{position:relative}
.lg-seg>:not(.lg-ind){position:relative;z-index:1}
.lg-seg.lg-has>.on,.lg-seg.lg-has>[aria-selected="true"]{background:transparent!important;box-shadow:none!important}
.lg-ind{position:absolute;left:0;top:0;z-index:0;border-radius:11px;pointer-events:none;transform-origin:0 50%;will-change:transform;opacity:0;transition:opacity .2s;
  background:radial-gradient(120% 90% at var(--lgx) var(--lgy),rgba(255,255,255,1),rgba(255,255,255,0) 60%),linear-gradient(180deg,rgba(255,255,255,.96),rgba(255,250,240,.82));
  box-shadow:inset 0 1px 0 #fff,inset 0 -2px 0 rgba(211,169,90,.75),0 1px 2px rgba(80,60,30,.14),0 4px 12px rgba(80,60,30,.12),0 0 0 .5px rgba(201,160,90,.25)}
.lg-ind.lg-vis{opacity:1}
.mb.dk .lg-ind{background:radial-gradient(120% 90% at var(--lgx) var(--lgy),rgba(255,250,230,.8),rgba(255,250,230,0) 60%),linear-gradient(180deg,#f6d993,#d3a24c);box-shadow:inset 0 1px 0 rgba(255,246,220,.9),0 0 12px rgba(242,198,109,.38)}
.mb.dk .mb-seg button.on{color:#2b1d0c}
/* ── 젤리 프레스 (scale 속성만 사용 → 기존 transform 과 충돌 없음) */
.hud button:not(.sl-ch),.cx button:not(.sl-ch){transition:scale .6s cubic-bezier(.26,1.9,.42,1),background-color .2s,box-shadow .25s,border-color .25s,color .2s,opacity .2s,transform .3s,filter .3s}
.hud button:not(.sl-ch):active,.cx button:not(.sl-ch):active{scale:.93 .89;transition:scale .09s ease-out,background-color .2s,box-shadow .25s,border-color .25s,color .2s,opacity .2s,transform .3s,filter .3s}
.hud-rep-h:active,.hud-emp:active,.sl-go:active,.hud-pill:active{scale:.97 .94!important}
.hud-tab:active,.hud-b:active,.hud-ic:active,.sl-go:active{transform:none}
.hud-tab:active,.hud-smb:active,.hud-b:not(.pri):active,.mb-seg button:active,.hud-seg button:active{background-color:rgba(255,255,255,.5)}
/* ── 심도: 팝업(카드)이 뜨면 뒤 장면이 살짝 물러나고(축소) 흐려지고 어두워짐 */
.hud-scene{transition:transform .55s cubic-bezier(.2,.9,.25,1)}
.hud-stage:has(.hud-pop) .hud-scene{transform:scale(.965)}
.hud-pop{background:radial-gradient(120% 90% at 50% 40%,rgba(42,32,20,.16),rgba(42,32,20,.40))!important;-webkit-backdrop-filter:blur(9px) saturate(1.15)!important;backdrop-filter:blur(9px) saturate(1.15)!important;animation:lgDim .35s ease-out both!important}
.hud-stage:has(.hud-pop) .hud-nav,.hud-stage:has(.hud-pop) .hud-dock,.hud-stage:has(.hud-pop) .lg-ban{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.hud-pop>.hud-sheet{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:${SPEC},${TINT},rgba(255,252,246,.86)!important;box-shadow:${RIM},0 2px 4px rgba(40,28,10,.08),0 16px 36px rgba(40,28,10,.18),0 44px 90px rgba(40,28,10,.26)!important;animation:lgRise .55s cubic-bezier(.2,1.25,.35,1) both}
.hud-pop .hud-h{background:linear-gradient(180deg,rgba(255,253,249,.94),rgba(255,253,249,.8))!important}
@keyframes lgDim{from{opacity:0}to{opacity:1}}
@keyframes lgRise{from{opacity:0;scale:.94;translate:0 16px}to{opacity:1;scale:1;translate:0 0}}
/* ── 이벤트 배너: 유리 + 뜰 때 잠깐 주변이 어두워지는 고도감 */
.lg-ban{display:flex;align-items:center;gap:8px;padding:5px 8px 5px 14px;border-radius:999px;font-size:clamp(10.5px,1.2vw,14px);font-weight:800;color:#4a3208;text-align:center;
  background:${SPEC},linear-gradient(160deg,rgba(255,246,220,.78),rgba(255,228,160,.48))!important;-webkit-backdrop-filter:blur(14px) saturate(1.7);backdrop-filter:blur(14px) saturate(1.7);
  border:1px solid rgba(255,255,255,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(201,140,40,.45),0 0 0 1px rgba(201,138,26,.35),0 4px 10px rgba(90,60,10,.16),0 14px 30px rgba(90,60,10,.18)}
.lg-ban-go{font:inherit;font-size:.9em;padding:3px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.85);color:#5a3a00;cursor:pointer;background:radial-gradient(120% 90% at var(--lgx) var(--lgy),#fff,rgba(255,255,255,.4) 60%),rgba(255,255,255,.6);box-shadow:inset 0 -1px 0 rgba(201,138,26,.4),0 2px 6px rgba(90,60,10,.14)}
.lg-banw::before{content:'';position:absolute;left:-60vw;right:-60vw;top:-20px;height:min(46vh,420px);pointer-events:none;z-index:-1;background:radial-gradient(60% 70% at 50% 0%,rgba(36,26,12,.32),rgba(36,26,12,0) 70%);animation:lgBanDim 2.2s ease-out both}
@keyframes lgBanDim{0%{opacity:0}18%{opacity:1}60%{opacity:1}100%{opacity:.35}}
/* ── 동작 줄이기 */
@media (prefers-reduced-motion: reduce){
:root{transition:none}
.hud button:not(.sl-ch),.cx button:not(.sl-ch){transition:scale .12s ease,background-color .2s,box-shadow .2s,color .2s,opacity .2s}
.hud button:not(.sl-ch):active,.cx button:not(.sl-ch):active{scale:.97}
.hud-pop>.hud-sheet,.hud-pop{animation:none!important}
.hud-scene{transition:none}
.lg-banw::before{animation:none;opacity:.35}
}
`;

type Seg = { el: HTMLElement; ind: HTMLElement; act: Element | null; x: number; y: number; w: number; h: number };
const SEG_SEL = ".hud-tabs,.mb-seg,.hud-seg,.hud-sm,.hud-grp";

export function installLiquidGlass(): void {
  if (typeof document === "undefined") return;
  const st = document.createElement("style");
  st.id = "lg-css";
  st.textContent = LG_CSS;
  document.body.appendChild(st); // React 의 인라인 <style> 보다 뒤 → 우선 적용
  const reduced = (): boolean => !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const segs = new Map<HTMLElement, Seg>();
  const actOf = (el: HTMLElement): HTMLElement | null => {
    for (const c of Array.from(el.children)) {
      if (c.classList.contains("lg-ind")) continue;
      if (c.classList.contains("on") || c.getAttribute("aria-selected") === "true") return c as HTMLElement;
    }
    return null;
  };
  const update = (s: Seg, animate: boolean): void => {
    const a = actOf(s.el);
    if (!a) { s.ind.classList.remove("lg-vis"); s.el.classList.remove("lg-has"); s.act = null; return; }
    const x = a.offsetLeft, y = a.offsetTop, w = a.offsetWidth, h = a.offsetHeight;
    if (s.act === a && x === s.x && w === s.w && y === s.y && h === s.h) return;
    const prev = s.act && s.w > 0 ? { x: s.x, w: s.w } : null;
    s.act = a; s.x = x; s.y = y; s.w = w; s.h = h;
    const r = getComputedStyle(a).borderRadius;
    s.ind.style.cssText = `width:${w}px;height:${h}px;transform:translate3d(${x}px,${y}px,0);border-radius:${r}`;
    s.ind.classList.add("lg-vis");
    s.el.classList.add("lg-has");
    if (!animate || !prev || reduced() || typeof s.ind.animate !== "function") return;
    // 물방울: 출발 → 두 탭을 잇는 늘어난 방울(세로로 살짝 눌림) → 도착 지점에서 출렁이며 안착
    const dir = x > prev.x ? 1 : -1;
    const l = Math.min(prev.x, x), span = Math.max(prev.x + prev.w, x + w) - l;
    const T = (tx: number, sx: number, sy: number): string => `translate3d(${tx}px,${y}px,0) scale(${(sx / w).toFixed(4)},${sy})`;
    s.ind.animate([
      { transform: T(prev.x, prev.w, 1), easing: "cubic-bezier(.3,0,.5,1)" },
      { transform: T(l + (dir > 0 ? 0 : 0), span * 0.86, 0.84), offset: 0.38, easing: "cubic-bezier(.3,.7,.4,1)" },
      { transform: T(x - dir * 2, w * 1.07, 0.93), offset: 0.7, easing: "ease-out" },
      { transform: T(x + dir * 1, w * 0.98, 1.02), offset: 0.86 },
      { transform: T(x, w, 1) },
    ], { duration: 520 });
  };
  const scan = (animate: boolean): void => {
    document.querySelectorAll<HTMLElement>(SEG_SEL).forEach((el: HTMLElement) => {
      let s = segs.get(el);
      if (!s) {
        const ind = document.createElement("span");
        ind.className = "lg-ind";
        ind.setAttribute("aria-hidden", "true");
        el.classList.add("lg-seg");
        el.insertBefore(ind, el.firstChild);
        s = { el, ind, act: null, x: 0, y: 0, w: 0, h: 0 };
        segs.set(el, s);
        update(s, false);
      } else update(s, animate);
    });
    segs.forEach((s: Seg, el: HTMLElement) => { if (!el.isConnected) segs.delete(el); });
  };
  let q = 0;
  const kick = (): void => { if (!q) q = requestAnimationFrame(() => { q = 0; scan(true); }); };
  // 세그먼트 안의 class/aria 변화 + 새 세그먼트 등장만 감시 (봇 스프라이트 스타일 변화는 무시)
  const mo = new MutationObserver((ms: MutationRecord[]) => {
    for (const m of ms) {
      const t = m.target as HTMLElement;
      if (m.type === "attributes") { if (t.parentElement && segs.has(t.parentElement)) { kick(); return; } }
      else if (m.addedNodes.length || m.removedNodes.length) {
        if (t.closest && (t.closest(SEG_SEL) || t.querySelector?.(SEG_SEL))) { kick(); return; }
        for (const n of Array.from(m.addedNodes)) if (n instanceof HTMLElement && (n.matches(SEG_SEL) || n.querySelector(SEG_SEL))) { kick(); return; }
      }
    }
  });
  mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "aria-selected"] });
  window.addEventListener("resize", () => requestAnimationFrame(() => { segs.forEach((s: Seg) => { s.act = null; update(s, false); }); }));
  scan(false);
  setTimeout(() => scan(false), 600);
  // 반사광: 포인터(데스크톱 이동 · 모바일 터치 위치) + 기울기(권한 요청 없이 오는 경우만). 50ms 스로틀
  if (reduced()) return;
  const root = document.documentElement;
  let last = 0, lx = -1, ly = -1;
  const setL = (fx: number, fy: number): void => {
    const now = performance.now();
    const x = Math.round(Math.max(0, Math.min(1, fx)) * 100), y = Math.round(Math.max(0, Math.min(1, fy)) * 100);
    if (now - last < 50 || (Math.abs(x - lx) < 3 && Math.abs(y - ly) < 3)) return;
    last = now; lx = x; ly = y;
    root.style.setProperty("--lgx", `${x}%`);
    root.style.setProperty("--lgy", `${y}%`);
  };
  window.addEventListener("pointermove", (e: PointerEvent) => { if (e.pointerType === "mouse") setL(e.clientX / innerWidth, e.clientY / innerHeight); }, { passive: true });
  window.addEventListener("pointerdown", (e: PointerEvent) => setL(e.clientX / innerWidth, e.clientY / innerHeight), { passive: true });
  window.addEventListener("deviceorientation", (e: DeviceOrientationEvent) => {
    if (e.gamma == null || e.beta == null) return;
    setL(0.5 + e.gamma / 60, 0.1 + (e.beta - 45) / 90);
  }, { passive: true });
}
