/* 길찾기 코어 (순수 로직, React/브라우저 의존 없음)
 * PhindolOffice.tsx에서 분리 — scripts/test-office-nav.mjs가 실제 이 코드를 검증한다.
 *
 * 규칙: 캐릭터는 벽(walls)을 뚫고 지나가지 않는다. 방 사이 이동은 문(doors)
 * 폴리곤을 통해서만 가능하다. 격자 셀은 걷기 영역(walk) 안이면서 가구 막힘
 * (block)과 벽(두께 WALL_T + 여유 2px)에서 떨어져 있어야 열린다. 문 안에서는
 * 몸 폭 검사를 완화해 좁은 문도 통과한다. 닿을 수 없는 목표는 벽을 뚫는 직선
 * 대신 같은 구역에서 가장 가까운 칸까지만 간다.
 */

export interface NavRaw {
  walk: number[][];
  block: number[][];
  walls?: number[][];
  doors?: [string, number[]][];
  /** 공간 구역. 구역이 바뀌는 이동은 문 폴리곤 안에서만 허용된다. */
  zones?: { id: string; polygon: number[] }[];
}

export interface NavPt { x: number; y: number }

export const GC = 8;
export const GW = 144;
export const GH = 108;
export const WALL_T = 10;

export function inPoly(x: number, y: number, p: number[]): boolean {
  let c = false;
  const n = p.length / 2;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = p[i * 2]; const yi = p[i * 2 + 1]; const xj = p[j * 2]; const yj = p[j * 2 + 1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

function segDist(x: number, y: number, ax: number, ay: number, bx: number, by: number): number {
  const vx = bx - ax, vy = by - ay;
  const L = vx * vx + vy * vy;
  const t = L > 0 ? Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / L)) : 0;
  return Math.hypot(x - ax - vx * t, y - ay - vy * t);
}

export function nearWall(walls: number[][] | undefined, x: number, y: number, rad: number): boolean {
  if (!walls) return false;
  for (const w of walls) for (let i = 0; i + 3 < w.length; i += 2) if (segDist(x, y, w[i], w[i + 1], w[i + 2], w[i + 3]) < rad) return true;
  return false;
}

/** 선분 a→b 가 벽을 가로지르는지 (앉기 미끄러짐·경로 검사용) */
export function crossesWall(walls: number[][] | undefined, a: NavPt, b: NavPt): boolean {
  if (!walls) return false;
  const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2));
  for (let i = 0; i <= n; i++) { const t = i / n; if (nearWall(walls, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 3)) return true; }
  return false;
}

export function createGrid(r: NavRaw): Uint8Array {
  const g = new Uint8Array(GW * GH);
  const offs = [[0, 0], [-6, 0], [6, 0], [0, -4], [0, 4]];
  for (let cy = 0; cy < GH; cy++) {
    for (let cx = 0; cx < GW; cx++) {
      const x = cx * GC + GC / 2;
      const y = cy * GC + GC / 2;
      const inDoor = (r.doors ?? []).some((d) => inPoly(x, y, d[1]));
      if (!inDoor && !r.walk.some((p) => inPoly(x, y, p))) continue;
      const hit = (inDoor ? [[0, 0]] : offs).some((o) => r.block.some((p) => inPoly(x + o[0], y + o[1], p)) || false) || nearWall(r.walls, x, y, WALL_T / 2 + 2);
      if (!hit) g[cy * GW + cx] = 1;
    }
  }
  return g;
}

export function freeAt(g: Uint8Array, x: number, y: number): boolean {
  const cx = Math.floor(x / GC);
  const cy = Math.floor(y / GC);
  return cx >= 0 && cy >= 0 && cx < GW && cy < GH && g[cy * GW + cx] === 1;
}

export function nearestCell(g: Uint8Array, x: number, y: number): number {
  const cx0 = Math.min(GW - 1, Math.max(0, Math.floor(x / GC)));
  const cy0 = Math.min(GH - 1, Math.max(0, Math.floor(y / GC)));
  if (g[cy0 * GW + cx0] === 1) return cy0 * GW + cx0;
  for (let r = 1; r < 60; r++) {
    let best = -1;
    let bd = 1e9;
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const cx = cx0 + dx;
        const cy = cy0 + dy;
        if (cx < 0 || cy < 0 || cx >= GW || cy >= GH || g[cy * GW + cx] !== 1) continue;
        const d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = cy * GW + cx; }
      }
    }
    if (best >= 0) return best;
  }
  return cy0 * GW + cx0;
}

export function cellPt(c: number): NavPt { return { x: (c % GW) * GC + GC / 2, y: Math.floor(c / GW) * GC + GC / 2 }; }

export function zoneAt(r: NavRaw, x: number, y: number): string {
  if (!r.zones) return "";
  for (const z of r.zones) if (inPoly(x, y, z.polygon)) return z.id;
  return "";
}
export function inDoorAt(r: NavRaw, x: number, y: number): boolean {
  return (r.doors ?? []).some((d) => inPoly(x, y, d[1]));
}
/** 두 점 사이 이동이 구역 경계를 문 밖에서 넘는지 */
function zoneCrossBlocked(r: NavRaw, a: NavPt, b: NavPt): boolean {
  if (!r.zones) return false;
  const za = zoneAt(r, a.x, a.y), zb = zoneAt(r, b.x, b.y);
  if (!za || !zb || za === zb) return false;
  return !inDoorAt(r, a.x, a.y) && !inDoorAt(r, b.x, b.y);
}

/** 발 위치가 실제로 막힌 곳인지: 가구(block) 안, 걷기 영역 밖, 벽 7px 이내.
 *  문 폴리곤 안에서는 걷기 영역·벽 검사를 완화하되 가구 안은 여전히 막힌다
 *  (문 폴리곤이 가구와 겹치는 데이터에서도 가구 모서리를 자르지 않기 위함). */
export function bodyBlocked(r: NavRaw, x: number, y: number): boolean {
  if (r.block.some((p) => inPoly(x, y, p))) return true;
  if (inDoorAt(r, x, y)) return false;
  if (!r.walk.some((p) => inPoly(x, y, p))) return true;
  if (nearWall(r.walls, x, y, 7)) return true;
  return false;
}

/** 경로점 쪽으로 최대 maxStep만큼 한 걸음. 막히면 축 슬라이딩을 시도하고,
 *  그래도 막히면 제자리에서 blocked를 돌려준다 (호출 쪽이 재계획/경로점 스킵).
 *  배속·프레임 스킵과 무관하게 호출 쪽이 2px 서브스텝으로 쪼개 부르면
 *  벽·가구 모서리를 건너뛰는 일이 없다. */
export function stepToward(r: NavRaw, pos: NavPt, target: NavPt, maxStep: number): { x: number; y: number; blocked: boolean; reached: boolean } {
  const dx = target.x - pos.x, dy = target.y - pos.y;
  const d = Math.hypot(dx, dy);
  if (d <= 0.01) return { x: target.x, y: target.y, blocked: false, reached: true };
  const step = Math.min(maxStep, d);
  const cand = { x: pos.x + (dx / d) * step, y: pos.y + (dy / d) * step };
  if (!bodyBlocked(r, cand.x, cand.y)) return { ...cand, blocked: false, reached: step >= d };
  const slideX = { x: cand.x, y: pos.y };
  if (Math.abs(slideX.x - pos.x) > 0.01 && !bodyBlocked(r, slideX.x, slideX.y)) return { ...slideX, blocked: false, reached: false };
  const slideY = { x: pos.x, y: cand.y };
  if (Math.abs(slideY.y - pos.y) > 0.01 && !bodyBlocked(r, slideY.x, slideY.y)) return { ...slideY, blocked: false, reached: false };
  return { x: pos.x, y: pos.y, blocked: true, reached: false };
}

export function losFree(g: Uint8Array, a: NavPt, b: NavPt, walls?: number[][], raw?: NavRaw): boolean {
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  const n = Math.max(1, Math.ceil(d / 1.5));
  let prev: NavPt = a;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
    if (!freeAt(g, x, y)) return false;
    if (raw && bodyBlocked(raw, x, y)) return false; // 가구 모서리·벽·걷기 영역 밖 자르기 금지
    if (walls && nearWall(walls, x, y, 5) && !(raw && inDoorAt(raw, x, y))) return false; // 벽 끝 모서리 스치기 금지
    if (raw && zoneCrossBlocked(raw, prev, { x, y })) return false; // 구역 경계는 문으로만
    prev = { x, y };
  }
  return true;
}

function astar(g: Uint8Array, s: number, t: number, raw?: NavRaw): number[] {
  if (s === t) return [s];
  const N = GW * GH;
  const gs = new Float32Array(N).fill(1e9);
  const from = new Int32Array(N).fill(-1);
  const closed = new Uint8Array(N);
  const heap: number[] = [];
  const fs: number[] = [];
  const tx = t % GW;
  const ty = Math.floor(t / GW);
  const h = (c: number): number => { const dx = Math.abs((c % GW) - tx); const dy = Math.abs(Math.floor(c / GW) - ty); return dx + dy + (1.4142 - 2) * Math.min(dx, dy); };
  const push = (c: number, f: number): void => {
    heap.push(c); fs.push(f);
    let i = heap.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (fs[p] <= fs[i]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; [fs[p], fs[i]] = [fs[i], fs[p]]; i = p; }
  };
  const pop = (): number => {
    const top = heap[0];
    const lc = heap.pop() as number; const lf = fs.pop() as number;
    if (heap.length > 0) {
      heap[0] = lc; fs[0] = lf;
      let i = 0;
      for (;;) {
        const l = i * 2 + 1; const r = l + 1; let m = i;
        if (l < heap.length && fs[l] < fs[m]) m = l;
        if (r < heap.length && fs[r] < fs[m]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]]; [fs[m], fs[i]] = [fs[i], fs[m]]; i = m;
      }
    }
    return top;
  };
  gs[s] = 0;
  push(s, h(s));
  const DIRS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142]];
  while (heap.length > 0) {
    const c = pop();
    if (c === t) break;
    if (closed[c]) continue;
    closed[c] = 1;
    const cx = c % GW;
    const cy = Math.floor(c / GW);
    for (const d of DIRS) {
      const nx = cx + d[0];
      const ny = cy + d[1];
      if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
      const n = ny * GW + nx;
      if (g[n] !== 1 || closed[n]) continue;
      if (raw && zoneCrossBlocked(raw, cellPt(c), cellPt(n))) continue; // 구역 경계는 문으로만
      if (d[0] !== 0 && d[1] !== 0 && (g[cy * GW + nx] !== 1 || g[ny * GW + cx] !== 1)) continue;
      const ng = gs[c] + d[2];
      if (ng < gs[n]) { gs[n] = ng; from[n] = c; push(n, ng + h(n)); }
    }
  }
  if (from[t] < 0) return [];
  const out: number[] = [];
  let c = t;
  while (c !== s && c >= 0) { out.push(c); c = from[c]; }
  out.push(s);
  return out.reverse();
}

/** 연결 구역 라벨 (벽·가구로 끊긴 영역 구분) */
export function components(g: Uint8Array, raw?: NavRaw): Int32Array {
  const lab = new Int32Array(GW * GH).fill(-1);
  let n = 0;
  for (let c0 = 0; c0 < GW * GH; c0++) {
    if (g[c0] !== 1 || lab[c0] >= 0) continue;
    const q = [c0]; lab[c0] = n;
    while (q.length) {
      const c = q.pop() as number; const cx = c % GW; const cy = Math.floor(c / GW);
      for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + d[0], ny = cy + d[1];
        if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
        const m = ny * GW + nx;
        if (g[m] === 1 && lab[m] < 0 && !(raw && zoneCrossBlocked(raw, cellPt(c), cellPt(m)))) { lab[m] = n; q.push(m); }
      }
    }
    n++;
  }
  return lab;
}

/** 출발점 → 도착점 경로 (꺾이는 점들, 마지막 = 도착점). 벽은 절대 가로지르지 않는다. */
export function findPath(r: NavRaw, g: Uint8Array, a: NavPt, b: NavPt): NavPt[] {
  const sc = nearestCell(g, a.x, a.y);
  const tc = nearestCell(g, b.x, b.y);
  const W = r.walls;
  let cells = astar(g, sc, tc, r);
  let reach = true;
  if (cells.length === 0) {
    // 닿을 수 없는 곳 → 같은 구역에서 목표에 가장 가까운 칸까지만 (벽을 뚫는 직선 금지)
    const lab = components(g, r);
    const L = lab[sc];
    let best = sc, bd = 1e18;
    for (let c = 0; c < GW * GH; c++) { if (lab[c] !== L) continue; const q = cellPt(c); const d = (q.x - b.x) ** 2 + (q.y - b.y) ** 2; if (d < bd) { bd = d; best = c; } }
    cells = astar(g, sc, best, r);
    reach = false;
    if (cells.length === 0) return [];
  }
  const pts = cells.map(cellPt);
  pts[0] = freeAt(g, a.x, a.y) ? { x: a.x, y: a.y } : pts[0];
  const out: NavPt[] = [];
  let i = 0;
  let cur = pts[0];
  if (cur.x !== a.x || cur.y !== a.y) out.push(cur);
  while (i < pts.length - 1) {
    let j = pts.length - 1;
    while (j > i + 1 && !losFree(g, cur, pts[j], W, r)) j--;
    out.push(pts[j]);
    cur = pts[j];
    i = j;
  }
  const last = out.length > 0 ? out[out.length - 1] : cur;
  // 마지막 한 걸음: 시야가 트였을 때만 정확한 목표점까지 (가구 모서리 자르기 금지)
  const dl = Math.hypot(last.x - b.x, last.y - b.y);
  if (reach && dl > 0.5 && losFree(g, last, b, W, r)) out.push({ x: b.x, y: b.y });
  return out;
}
