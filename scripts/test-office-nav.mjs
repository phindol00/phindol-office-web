/* 메인 사무실 벽·문 동선 테스트
 * 실행: node scripts/test-office-nav.mjs
 * 실제 앱 코드(PhindolOffice.tsx → navCore.ts + officeObjects.ts)를 esbuild로
 * 번들해 그대로 검증한다. 복제 로직이 아니다.
 *
 * 검증:
 * 1. 방↔방 경로는 벽을 가로지르지 않고 문 폴리곤을 통과한다.
 * 2. 문을 전부 제거하면 방 사이가 끊긴다 (벽이 실제로 막는다는 증거).
 * 3. 모든 자리(seats/spots) 접근점이 입구와 같은 연결 구역에 있다.
 * 4. 오브젝트 레지스트리의 action placeId가 실제 자리에 존재한다.
 */
import { build } from "esbuild";
import { writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const entry = path.join(root, "scripts/.nav-test-entry.ts");
const out = path.join(root, "scripts/.nav-test-bundle.cjs");
writeFileSync(entry, `
export { __NAV_TEST } from "../src/PhindolOffice";
export { OFFICE_WALLS, OFFICE_DOORS, OFFICE_OBJECTS } from "../src/officeObjects";
export * as navCore from "../src/navCore";
`);
await build({
  entryPoints: [entry], outfile: out, bundle: true, platform: "node", format: "cjs",
  jsx: "automatic", logLevel: "silent",
  loader: { ".tsx": "tsx", ".avif": "dataurl", ".webp": "dataurl", ".png": "dataurl" },
  alias: { "grok/canvas": path.join(root, "src/shim/grok-canvas.tsx") },
});
const { createRequire } = await import("node:module");
const { __NAV_TEST, OFFICE_WALLS, OFFICE_DOORS, OFFICE_OBJECTS, navCore } = createRequire(import.meta.url)(out);
rmSync(entry); rmSync(out);

const { STAGE_RAW, PLACES, gridOf, findPath, navComps, crossesWall, navFix, NAV_FIXED, bodyBlocked, stepToward } = __NAV_TEST;
navFix(); // 앱 시작 시와 동일하게 자리 접근점 보정
const raw = STAGE_RAW.office;
const grid = gridOf("office");
const walls = OFFICE_WALLS.map((w) => w.polyline);

let fail = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
  if (!ok) fail++;
};

/* 경로가 벽을 가로지르는 구간이 있는지 (2px 간격 샘플, 벽 3px 이내 접근 금지) */
function pathCrossesWall(pts) {
  for (let i = 0; i + 1 < pts.length; i++) {
    if (crossesWall("office", pts[i], pts[i + 1])) return [pts[i], pts[i + 1]];
  }
  return null;
}
function pathThroughDoor(pts, doorId) {
  const d = OFFICE_DOORS.find((x) => x.id === doorId);
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2));
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      if (navCore.inPoly(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, d.polygon)) return true;
    }
  }
  return false;
}
const place = (id) => PLACES.office[id];
const fromTo = (aId, bId) => {
  const a = place(aId), b = place(bId);
  const start = { x: a.ax, y: a.ay };
  return [start, ...findPath("office", start, { x: b.ax, y: b.ay })];
};

// 1. 방↔방: CEO 책상 → 테크 책상 (문 2개 통과, 벽 통과 없음)
{
  const pts = fromTo("ceo_desk", "srv_chair");
  check("CEO→TECH 경로 존재", pts.length > 1, `${pts.length}점`);
  check("CEO→TECH 벽 통과 없음", !pathCrossesWall(pts), JSON.stringify(pathCrossesWall(pts) || ""));
  check("CEO→TECH CEO 문 통과", pathThroughDoor(pts, "door_ceo"));
  check("CEO→TECH TECH 문 통과", pathThroughDoor(pts, "door_tech"));
}
// 1b. 탐험실 → 크리에이터 (복도 경유)
{
  const pts = fromTo("map_stool", "x_desk");
  check("03→04 경로 존재", pts.length > 1, `${pts.length}점`);
  check("03→04 벽 통과 없음", !pathCrossesWall(pts), JSON.stringify(pathCrossesWall(pts) || ""));
  check("03→04 03 문 통과", pathThroughDoor(pts, "door_explore"));
  check("03→04 04 문 통과", pathThroughDoor(pts, "door_creator"));
}
// 1c. CEO → 회의실 (탕비실·라운지 문 경유, 쇼룸 벽 안 넘음)
{
  const pts = fromTo("ceo_desk", "meet_l1");
  check("CEO→회의실 경로 존재", pts.length > 1, `${pts.length}점`);
  check("CEO→회의실 벽 통과 없음", !pathCrossesWall(pts), JSON.stringify(pathCrossesWall(pts) || ""));
  check("CEO→회의실 탕비실·라운지 문 통과", pathThroughDoor(pts, "door_hall"));
}
// 1d. 입구 → CEO (리셉션 문 + 복도 + CEO 문)
{
  const a = place("ceo_desk");
  const pts = [{ x: raw.entry[0], y: raw.entry[1] }, ...findPath("office", { x: raw.entry[0], y: raw.entry[1] }, { x: a.ax, y: a.ay })];
  check("ENTRY→CEO 경로 존재", pts.length > 1, `${pts.length}점`);
  check("ENTRY→CEO 벽 통과 없음", !pathCrossesWall(pts), JSON.stringify(pathCrossesWall(pts) || ""));
  check("ENTRY→CEO 리셉션 문 통과", pathThroughDoor(pts, "door_reception"));
  check("ENTRY→CEO CEO 문 통과", pathThroughDoor(pts, "door_ceo"));
}

// 2. 문 제거 시 방 사이 단절 (벽이 실제로 막음)
{
  const noDoors = { ...raw, doors: [] };
  const g2 = navCore.createGrid(noDoors);
  const lab = navCore.components(g2, noDoors);
  const comp = (id) => { const p = place(id); return lab[navCore.nearestCell(g2, p.ax, p.ay)]; };
  check("문 없으면 CEO≠TECH 구역", comp("ceo_desk") !== comp("srv_chair"));
  check("문 없으면 03≠04 구역", comp("map_stool") !== comp("x_desk"));
  check("문 없으면 CEO≠회의실 구역", comp("ceo_desk") !== comp("meet_l1"));
  const pts = navCore.findPath(noDoors, g2, { x: place("ceo_desk").ax, y: place("ceo_desk").ay }, { x: place("srv_chair").ax, y: place("srv_chair").ay });
  const end = pts[pts.length - 1];
  check("문 없으면 TECH 책상에 도달 못 함", !end || Math.hypot(end.x - place("srv_chair").ax, end.y - place("srv_chair").ay) > 40,
    end ? `종점 (${Math.round(end.x)},${Math.round(end.y)})` : "경로 없음");
}

// 3. 모든 자리 접근점이 입구와 같은 구역
{
  const lab = navComps("office");
  const main = lab[navCore.nearestCell(grid, raw.entry[0], raw.entry[1])];
  const bad = Object.values(PLACES.office).filter((p) => lab[navCore.nearestCell(grid, p.ax, p.ay)] !== main);
  check(`사무실 자리 ${Object.keys(PLACES.office).length}개 전부 입구와 연결`, bad.length === 0,
    bad.map((p) => p.id).join(","));
  console.log(`INFO  navFix 보정된 자리: ${NAV_FIXED.filter((x) => x.startsWith("office:")).join(" · ") || "없음"}`);
}

// 4. 오브젝트 레지스트리 정합성
{
  const missing = [];
  OFFICE_OBJECTS.forEach((o) => o.actions.forEach((a) => { if (!PLACES.office[a.placeId]) missing.push(`${o.id}→${a.placeId}`); }));
  check(`오브젝트 ${OFFICE_OBJECTS.length}개 action 자리 연결`, missing.length === 0, missing.join(","));
  const dup = OFFICE_OBJECTS.map((o) => o.id).filter((v, i, arr) => arr.indexOf(v) !== i);
  check("오브젝트 id 중복 없음", dup.length === 0, dup.join(","));
  check(`벽 ${OFFICE_WALLS.length}개 · 문 ${OFFICE_DOORS.length}개 등록`, OFFICE_WALLS.length === 14 && OFFICE_DOORS.length === 8);
  check("앱 벽 데이터 = 레지스트리", JSON.stringify(raw.walls) === JSON.stringify(walls));
}

// 5. 모든 자리 접근점/스팟 발 위치가 가구·벽·걷기 영역 밖에 있지 않다 (전 스테이지)
{
  const bad = [];
  for (const s of Object.keys(PLACES)) {
    for (const p of Object.values(PLACES[s])) {
      if (bodyBlocked(STAGE_RAW[s], p.ax, p.ay)) bad.push(`${s}:${p.id}(${p.ax},${p.ay})`);
      if (p.seat && crossesWall(s, { x: p.ax, y: p.ay }, { x: p.x, y: p.y })) bad.push(`${s}:${p.id} 앉기 미끄러짐이 벽 통과`);
    }
  }
  check("전 스테이지 자리 접근점 막힘 없음 + 앉기 벽 통과 없음", bad.length === 0, bad.join(","));
}

// 6. 실제 이동 시뮬레이션: 사무실 전 자리 쌍을 2px 서브스텝(stepToward)으로 걸어
//    발 위치가 한 번도 가구/벽/걷기 영역 밖에 들어가지 않고 목표에 닿는지
{
  const ids = Object.keys(PLACES.office);
  let viol = 0, stuck = 0, total = 0;
  const ex = [];
  for (const a of ids) for (const b of ids) {
    if (a === b) continue;
    total++;
    const A = PLACES.office[a], B = PLACES.office[b];
    let pos = { x: A.ax, y: A.ay };
    let path = findPath("office", pos, { x: B.ax, y: B.ay });
    let steps = 0;
    while (path.length > 0 && steps++ < 4000) {
      const q = path[0];
      const res = stepToward(raw, pos, q, 2);
      if (res.blocked) {
        if (Math.hypot(q.x - pos.x, q.y - pos.y) < 14) { path.shift(); continue; }
        const re = findPath("office", pos, { x: B.ax, y: B.ay });
        if (re.length > 0 && Math.hypot(re[0].x - q.x, re[0].y - q.y) > 4) { path = re; continue; }
        path.shift(); continue;
      }
      pos = { x: res.x, y: res.y };
      if (bodyBlocked(raw, pos.x, pos.y)) { viol++; if (ex.length < 8) ex.push(`${a}->${b} @${Math.round(pos.x)},${Math.round(pos.y)}`); break; }
      if (res.reached) path.shift();
    }
    if (Math.hypot(pos.x - B.ax, pos.y - B.ay) > 20) { stuck++; if (ex.length < 8) ex.push(`${a}->${b} 종점 ${Math.round(pos.x)},${Math.round(pos.y)}`); }
  }
  check(`사무실 전 자리 쌍 ${total}개 이동 중 발 막힘 침범 없음`, viol === 0, ex.join(" · "));
  check(`사무실 전 자리 쌍 ${total}개 목표 도달(20px 이내)`, stuck === 0, ex.join(" · "));
}

console.log(fail ? `\n${fail}개 실패` : "\n전부 통과");
process.exit(fail ? 1 : 0);
