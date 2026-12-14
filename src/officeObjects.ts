/* PHINDOL OFFICE · 메인 사무실(office 스테이지) 오브젝트 레지스트리 — 수직 슬라이스 1단계
 *
 * 좌표계: 배경 그림 1152×864 기준 px (실제 배경 이미지는 2304×1728, 정확히 2배).
 * 캐릭터 위치는 발 위치, 깊이(depthY)는 오브젝트 바닥 앞쪽 모서리 y.
 *
 * 현재 상태 (2026-12-14 파악):
 * - 배경은 NB_office 한 장(PhindolOffice.tsx에 base64 AVIF). 가구·물건이 전부 그림에 포함.
 * - 그래서 아래 오브젝트는 "인지 데이터"다. 그림은 아직 분리되지 않았고,
 *   asset.status="in-background"인 항목은 개별 에셋이 필요하다는 표시다.
 * - 깊이 순서는 기존 방식 유지: 가림막(occ, 같은 배경을 가구 모양으로 clip) z=1000+occ.y,
 *   봇 z=1000+발 y(앉으면 자리 z). 에셋 분리 후에는 오브젝트를 back/front 두 장으로 나눠
 *   back z=1000+depthY-1, front z=1000+depthY+1 로 두고 봇이 그 사이를 지나가게 한다
 *   (핀돌 하우스 침대 H_BEDS의 empty/occ × back/front 4장 방식과 동일).
 * - 벽·문은 이 파일이 단일 출처다. PhindolOffice.tsx의 STAGE_RAW.office.walls/doors가
 *   여기서 가져간다. A* 격자(navCore.createGrid)는 벽 두께 10px + 여유 2px를 막고,
 *   문 폴리곤 안에서는 몸 폭 검사를 완화해 문으로만 통과시킨다.
 *
 * 제스처 현황 (구현됨 / 설계만):
 * - 걷기: 구현됨. 4×4 아틀라스(WA6/WA7) 정면·뒤·옆 걷기 2프레임 + bob/tilt.
 * - 앉기: 구현됨. 아틀라스 3행(앉기/노트북/떡볶이/뒤로 앉기) + sitAmt 보간, 의자 빼기 틀(FURN, 현재 비어 있음).
 * - 만지기/집기: 미구현. 아틀라스에 팔 뻗기 칸이 없다. 다음 단계에서 캐릭터별
 *   reach(팔 뻗기)·hold(물건 든 손) 칸을 아틀라스에 추가하거나, 손 위치에 소품 이미지를
 *   얹는 방식 중 하나로 간다. 아래 actions의 gesture는 그때 쓸 이름표다.
 */

export type OfficeRoomId =
  | "ceo" | "tech" | "explore" | "creator" | "atrium"
  | "pantry" | "lounge" | "meeting" | "showroom" | "reception";

export type OfficeActionVerb = "sit" | "work" | "use" | "toggle" | "pick" | "look" | "stand" | "drink";

export interface OfficeAction {
  verb: OfficeActionVerb;
  /** 기존 PLACES 자리 id (seats/spots). 캐릭터가 실제로 가는 지점과 연결된다. */
  placeId: string;
  /** 상호작용 지점 = 캐릭터 발 위치 (배경 px) */
  at: [number, number];
  face: "f" | "b" | "l" | "r";
  /** 필요한 제스처 이름표. walk/sit/drink/wine은 구현됨, reach/hold는 설계만. */
  gesture: "walk" | "sit" | "drink" | "wine" | "reach" | "hold" | "idle";
  /** 상태 변화 설명 (예: "켜짐↔꺼짐"). 실제 상태 머신은 다음 단계. */
  state?: string;
}

export interface OfficeObject {
  id: string;
  name: string;
  room: OfficeRoomId;
  kind: "desk" | "chair" | "sofa" | "shelf" | "screen" | "plant" | "machine" | "table" | "vehicle" | "board" | "decor";
  /** 그림 속 차지 영역 [x, y, w, h] (배경 px, 대략치 — 에셋 분리 시 정밀화) */
  bounds: [number, number, number, number];
  /** 바닥 앞쪽 모서리 y = 깊이 기준. 봇 발 y가 이보다 작으면 뒤, 크면 앞. */
  depthY: number;
  /** 걷기 막힘 영역과 겹치는지 (STAGE_RAW.office.block에 이미 등록된 가구) */
  blocksWalk: boolean;
  actions: OfficeAction[];
  asset: {
    status: "in-background" | "separated";
    /** 분리 시 필요한 에셋 설명 */
    needs: string;
  };
}

export interface OfficeRoom {
  id: OfficeRoomId;
  name: string;
  bounds: [number, number, number, number];
}

export const OFFICE_ROOMS: OfficeRoom[] = [
  { id: "ceo", name: "01 CEO / PLANNING", bounds: [34, 96, 258, 272] },
  { id: "tech", name: "02 TECH RESEARCHER", bounds: [338, 96, 220, 272] },
  { id: "atrium", name: "중앙 아트리움·복도", bounds: [240, 300, 160, 300] },
  { id: "explore", name: "03 EXPLORATION / RESEARCH", bounds: [34, 368, 248, 218] },
  { id: "creator", name: "04 CREATOR / CONTENT", bounds: [350, 368, 208, 218] },
  { id: "showroom", name: "사트 쇼룸", bounds: [565, 40, 545, 552] },
  { id: "pantry", name: "탕비실", bounds: [34, 586, 314, 246] },
  { id: "lounge", name: "라운지", bounds: [348, 586, 330, 246] },
  { id: "meeting", name: "회의실", bounds: [640, 586, 230, 246] },
  { id: "reception", name: "리셉션", bounds: [870, 586, 250, 246] },
];

/* 벽: 지나갈 수 없는 선(폴리라인). 두께 10px로 격자에서 막힌다.
   separates = 이 벽이 가르는 두 공간 (인지 데이터). */
export interface OfficeWall {
  id: string;
  name: string;
  polyline: number[];
  separates: [string, string];
}

export const OFFICE_WALLS: OfficeWall[] = [
  { id: "wall_ceo_rail", name: "01 오른쪽 난간", polyline: [286, 266, 292, 294, 240, 355, 240, 368], separates: ["ceo", "atrium"] },
  { id: "wall_ceo_explore", name: "01·03 사이 벽", polyline: [34, 368, 243, 368], separates: ["ceo", "explore"] },
  { id: "wall_tech_rail", name: "02 왼쪽 난간", polyline: [343, 266, 340, 300, 390, 345, 390, 368], separates: ["tech", "atrium"] },
  { id: "wall_tech_creator", name: "02·04 사이 벽", polyline: [390, 368, 557, 368], separates: ["tech", "creator"] },
  { id: "wall_explore_rail", name: "03 오른쪽 사선 난간", polyline: [240, 414, 262, 436], separates: ["explore", "atrium"] },
  { id: "wall_corr_left", name: "복도 왼쪽 난간·기둥", polyline: [280, 454, 280, 578], separates: ["explore", "atrium"] },
  { id: "wall_creator_rail", name: "04 왼쪽 사선 난간", polyline: [390, 414, 368, 436], separates: ["creator", "atrium"] },
  { id: "wall_corr_right", name: "복도 오른쪽 난간·기둥", polyline: [349, 454, 349, 578], separates: ["creator", "atrium"] },
  { id: "wall_pantry_top", name: "탕비실 윗벽", polyline: [34, 586, 288, 586], separates: ["explore", "pantry"] },
  { id: "wall_lounge_top", name: "라운지·회의실 윗벽", polyline: [372, 586, 870, 586], separates: ["creator/showroom", "lounge/meeting"] },
  { id: "wall_pantry_lounge", name: "탕비실 | 라운지 칸막이", polyline: [348, 612, 348, 832], separates: ["pantry", "lounge"] },
  { id: "wall_meet_recept_top", name: "회의실 | 리셉션 벽 (위)", polyline: [870, 586, 870, 700], separates: ["meeting", "reception"] },
  { id: "wall_meet_recept_bot", name: "회의실 | 리셉션 벽 (아래)", polyline: [870, 748, 870, 832], separates: ["meeting", "reception"] },
  { id: "wall_showroom", name: "02·04 | 쇼룸 벽", polyline: [565, 40, 565, 586], separates: ["tech/creator", "showroom"] },
];

/* 문: 벽 사이 틈의 출입구 폴리곤. 이 안에서만 벽·몸 폭 검사가 완화된다.
   connects = 이 문이 잇는 두 공간. center는 대표 통과 지점. */
export interface OfficeDoor {
  id: string;
  name: string;
  polygon: number[];
  center: [number, number];
  connects: [string, string];
}

export const OFFICE_DOORS: OfficeDoor[] = [
  { id: "door_ceo", name: "01 CEO", polygon: [270, 210, 298, 210, 298, 258, 270, 258], center: [284, 234], connects: ["ceo", "atrium"] },
  { id: "door_tech", name: "02 TECH", polygon: [330, 212, 356, 212, 356, 258, 330, 258], center: [343, 235], connects: ["tech", "atrium"] },
  { id: "door_explore", name: "03", polygon: [252, 424, 292, 424, 292, 462, 252, 462], center: [272, 443], connects: ["explore", "atrium"] },
  { id: "door_creator", name: "04", polygon: [338, 424, 378, 424, 378, 462, 338, 462], center: [358, 443], connects: ["creator", "atrium"] },
  { id: "door_hall", name: "탕비실·라운지", polygon: [288, 580, 372, 580, 372, 620, 288, 620], center: [330, 600], connects: ["atrium", "pantry/lounge"] },
  { id: "door_pantry", name: "탕비실", polygon: [286, 606, 304, 606, 304, 672, 286, 672], center: [295, 639], connects: ["hall", "pantry"] },
  { id: "door_reception", name: "리셉션", polygon: [856, 702, 884, 702, 884, 746, 856, 746], center: [870, 724], connects: ["meeting", "reception"] },
  { id: "door_entry", name: "ENTRY", polygon: [945, 796, 1035, 796, 1035, 830, 945, 830], center: [990, 813], connects: ["reception", "outside"] },
];

const A = (
  verb: OfficeActionVerb, placeId: string, at: [number, number],
  face: OfficeAction["face"], gesture: OfficeAction["gesture"], state?: string,
): OfficeAction => ({ verb, placeId, at, face, gesture, state });

const BG = (needs: string): OfficeObject["asset"] => ({ status: "in-background", needs });

/* bounds/depthY는 배경 그림과 기존 block/occ/seats 좌표에서 뽑은 값.
   actions.at은 기존 자리(seats의 접근점 ax,ay / spots 좌표)와 맞췄다. */
export const OFFICE_OBJECTS: OfficeObject[] = [
  // ── 01 CEO ──
  { id: "ceo_desk", name: "CEO 책상+모니터", room: "ceo", kind: "desk", bounds: [155, 215, 123, 85], depthY: 302, blocksWalk: true,
    actions: [A("work", "ceo_desk", [240, 306], "b", "sit"), A("look", "ceo_v2", [250, 298], "l", "idle")],
    asset: { status: "separated", needs: "시범 완료(?assets=1): CEO_DESK.webp back/front clip. 모니터 on/off는 미구현" } },
  { id: "ceo_sofa", name: "CEO 소파", room: "ceo", kind: "sofa", bounds: [63, 218, 80, 94], depthY: 310, blocksWalk: true,
    actions: [A("sit", "ceo_sofa", [148, 270], "r", "sit"), A("sit", "ceo_v1", [147, 232], "f", "sit")],
    asset: { status: "separated", needs: "시범 완료(?assets=1): CEO_SOFA.webp 원본 배경에서 분리(방향·각도 원본 동일) back/front clip. 앉은 눌림 2장은 미구현" } },
  { id: "ceo_shelf", name: "CEO 선반·P 로고 벽", room: "ceo", kind: "shelf", bounds: [120, 110, 150, 100], depthY: 224, blocksWalk: false,
    actions: [A("look", "ceo_shelf", [150, 224], "b", "reach", "물건 집기 후보")],
    asset: BG("벽 부착이라 배경 유지 가능. 집을 소품만 개별 에셋") },
  // ── 02 TECH ──
  { id: "tech_desk", name: "테크 책상+멀티모니터", room: "tech", kind: "desk", bounds: [425, 150, 121, 122], depthY: 272, blocksWalk: true,
    actions: [A("work", "srv_chair", [456, 292], "b", "sit")],
    asset: BG("책상+모니터 4대+의자 back/front, 화면 on/off") },
  { id: "tech_rack", name: "서버 랙", room: "tech", kind: "machine", bounds: [368, 130, 70, 115], depthY: 244, blocksWalk: true,
    actions: [A("use", "srv_rack", [390, 244], "b", "reach", "점검·LED 상태")],
    asset: BG("랙 본체 분리 + LED 점멸 레이어") },
  { id: "tech_cabinet", name: "테크 앞 수납장", room: "tech", kind: "shelf", bounds: [368, 284, 62, 28], depthY: 312, blocksWalk: true,
    actions: [A("look", "srv_desk", [498, 292], "b", "idle")],
    asset: BG("수납장+위 소품 분리") },
  // ── 아트리움 ──
  { id: "atrium_planter", name: "아트리움 화분 벤치", room: "atrium", kind: "plant", bounds: [270, 300, 92, 148], depthY: 448, blocksWalk: true,
    actions: [A("look", "corr_a", [330, 322], "f", "idle")],
    asset: BG("육각 화분+나무 back/front (뒤로 지나가면 가려져야 함)") },
  // ── 03 EXPLORATION ──
  { id: "explore_desk", name: "탐험실 책상+모니터+지구본", room: "explore", kind: "desk", bounds: [112, 425, 140, 90], depthY: 518, blocksWalk: true,
    actions: [A("work", "map_stool", [205, 528], "b", "sit"), A("look", "map_globe", [236, 522], "b", "reach", "지구본 돌리기")],
    asset: BG("책상+모니터+지구본+의자 back/front, 지구본 회전 레이어") },
  { id: "explore_map", name: "세계지도 벽", room: "explore", kind: "board", bounds: [100, 385, 110, 45], depthY: 430, blocksWalk: false,
    actions: [A("look", "map_desk", [78, 528], "r", "idle")],
    asset: BG("벽 부착, 배경 유지 가능") },
  // ── 04 CREATOR ──
  { id: "creator_desk", name: "크리에이터 책상+모니터", room: "creator", kind: "desk", bounds: [408, 430, 93, 85], depthY: 516, blocksWalk: true,
    actions: [A("work", "x_desk", [453, 530], "b", "sit")],
    asset: BG("책상+모니터+의자 back/front, 화면 on/off") },
  { id: "creator_ringlight", name: "링라이트+삼각대", room: "creator", kind: "machine", bounds: [385, 415, 45, 95], depthY: 510, blocksWalk: true,
    actions: [A("toggle", "file_mid", [392, 524], "r", "reach", "켜짐↔꺼짐")],
    asset: BG("링라이트 분리 + 발광 레이어") },
  { id: "creator_camera", name: "카메라 삼각대", room: "creator", kind: "machine", bounds: [492, 430, 53, 95], depthY: 526, blocksWalk: true,
    actions: [A("use", "meme_cam", [490, 532], "b", "reach", "촬영 시작/종료")],
    asset: BG("카메라+삼각대 분리, 녹화 LED 레이어") },
  { id: "creator_beanbag", name: "빈백", room: "creator", kind: "sofa", bounds: [492, 482, 53, 44], depthY: 526, blocksWalk: true,
    actions: [A("sit", "meme_bag", [478, 530], "f", "sit")],
    asset: BG("빈백 빈/앉은 2장") },
  { id: "creator_shelf", name: "크리에이터 선반", room: "creator", kind: "shelf", bounds: [440, 380, 105, 55], depthY: 435, blocksWalk: false,
    actions: [A("look", "file_cab", [480, 446], "b", "reach", "소품 집기 후보")],
    asset: BG("벽 선반 배경 유지, 소품만 분리") },
  // ── 쇼룸 ──
  { id: "showroom_truck", name: "사이버트럭 (턴테이블)", room: "showroom", kind: "vehicle", bounds: [660, 320, 275, 195], depthY: 515, blocksWalk: true,
    actions: [A("look", "show_m", [780, 540], "b", "idle"), A("look", "show_l", [600, 450], "r", "idle"), A("look", "show_r", [955, 430], "l", "idle"), A("toggle", "show_side", [990, 560], "l", "reach", "라이트바 점등")],
    asset: BG("차체 분리 시 턴테이블 회전 가능. 현재는 배경 고정 + 라이트바 이펙트만 코드") },
  { id: "showroom_wall", name: "PHINDOL OFFICE 로고 벽+링 조명", room: "showroom", kind: "decor", bounds: [640, 70, 300, 220], depthY: 292, blocksWalk: false,
    actions: [A("look", "show_tv", [630, 306], "b", "idle")],
    asset: BG("벽 배경 유지, 링 조명 발광 레이어만 분리 후보") },
  { id: "showroom_kiosk", name: "쇼룸 키오스크", room: "showroom", kind: "machine", bounds: [975, 440, 43, 75], depthY: 515, blocksWalk: true,
    actions: [A("use", "show_win", [1028, 430], "r", "reach", "화면 터치")],
    asset: BG("키오스크 분리 + 화면 on/off") },
  { id: "showroom_window", name: "통창", room: "showroom", kind: "decor", bounds: [1022, 110, 108, 500], depthY: 612, blocksWalk: true,
    actions: [A("look", "show_win", [1028, 430], "r", "idle")],
    asset: BG("배경 유지 (창밖 풍경 시간대 변화는 별도)") },
  // ── 탕비실 ──
  { id: "pantry_counter", name: "탕비실 조리대+커피머신", room: "pantry", kind: "machine", bounds: [100, 596, 190, 60], depthY: 656, blocksWalk: true,
    actions: [A("drink", "pantry", [300, 614], "l", "drink", "커피 내리기")],
    asset: BG("조리대+커피머신 분리, 추출 이펙트 레이어") },
  { id: "pantry_island", name: "아일랜드+스툴 4", room: "pantry", kind: "table", bounds: [96, 668, 186, 100], depthY: 770, blocksWalk: true,
    actions: [A("sit", "pan_stool1", [180, 782], "b", "sit"), A("sit", "pan_stool2", [216, 782], "b", "sit")],
    asset: BG("아일랜드 back/front + 스툴 개별 (앉으면 빼기)") },
  { id: "pantry_fridge", name: "냉장고", room: "pantry", kind: "machine", bounds: [300, 590, 42, 110], depthY: 700, blocksWalk: true,
    actions: [A("use", "pantry", [300, 614], "l", "reach", "문 열기/닫기")],
    asset: BG("냉장고 분리 + 문 열린 2장") },
  // ── 라운지 ──
  { id: "lounge_sofa", name: "라운지 소파", room: "lounge", kind: "sofa", bounds: [388, 640, 70, 165], depthY: 804, blocksWalk: true,
    actions: [A("sit", "lounge_sofa", [470, 706], "r", "sit"), A("sit", "lounge_sofa2", [480, 746], "b", "sit")],
    asset: BG("소파 back/front, 빈/앉은 2장") },
  { id: "lounge_tv", name: "라운지 TV+선반", room: "lounge", kind: "screen", bounds: [372, 590, 234, 55], depthY: 645, blocksWalk: true,
    actions: [A("toggle", "meet_tv", [530, 668], "b", "reach", "켜짐↔꺼짐"), A("look", "meme_s1", [470, 668], "b", "idle")],
    asset: BG("TV 화면 레이어 분리 (on/off·채널)") },
  { id: "lounge_table", name: "라운지 원형 테이블", room: "lounge", kind: "table", bounds: [495, 690, 62, 50], depthY: 740, blocksWalk: true,
    actions: [A("pick", "meme_s2", [540, 668], "b", "hold", "컵·소품 집기 후보")],
    asset: BG("테이블 분리 + 위 소품 개별") },
  { id: "lounge_beanbag", name: "라운지 빈백", room: "lounge", kind: "sofa", bounds: [565, 706, 57, 60], depthY: 766, blocksWalk: true,
    actions: [A("sit", "meme_mid", [620, 782], "f", "sit")],
    asset: BG("빈백 빈/앉은 2장") },
  // ── 회의실 ──
  { id: "meeting_table", name: "회의 테이블+의자 8", room: "meeting", kind: "table", bounds: [688, 684, 90, 90], depthY: 800, blocksWalk: true,
    actions: [
      A("sit", "meet_top", [662, 682], "f", "sit"), A("sit", "meet_l1", [656, 700], "r", "sit"),
      A("sit", "meet_l2", [656, 724], "r", "sit"), A("sit", "meet_l3", [656, 748], "r", "sit"),
      A("sit", "meet_r1", [810, 712], "l", "sit"), A("sit", "meet_r2", [810, 724], "l", "sit"),
      A("sit", "meet_r3", [810, 748], "l", "sit"), A("sit", "meet_bot", [735, 792], "b", "sit"),
    ],
    asset: BG("테이블 back/front + 의자 8개 개별 (앉으면 빼기/일체형)") },
  { id: "meeting_board", name: "회의 보드 (Better Ideas)", room: "meeting", kind: "board", bounds: [650, 590, 160, 80], depthY: 670, blocksWalk: true,
    actions: [A("look", "meet_board", [760, 680], "b", "reach", "포스트잇 붙이기 (기존 핀 연동)")],
    asset: BG("보드 배경 유지, 포스트잇은 이미 코드로 얹음") },
  // ── 리셉션 ──
  { id: "reception_desk", name: "리셉션 데스크", room: "reception", kind: "desk", bounds: [915, 620, 135, 82], depthY: 702, blocksWalk: true,
    actions: [A("stand", "show_side", [990, 560], "l", "idle")],
    asset: BG("데스크 back/front 분리") },
  { id: "reception_mat", name: "PHINDOL OFFICE 매트", room: "reception", kind: "decor", bounds: [915, 720, 140, 75], depthY: 795, blocksWalk: false,
    actions: [A("stand", "show_side", [990, 560], "l", "idle")],
    asset: BG("바닥 배경 유지") },
];

/** 오브젝트 id → 오브젝트 */
export const OFFICE_OBJECT_BY_ID: Record<string, OfficeObject> = {};
OFFICE_OBJECTS.forEach((o) => { OFFICE_OBJECT_BY_ID[o.id] = o; });

/** 자리(placeId) → 그 자리에서 상호작용하는 오브젝트들 (캐릭터 인지 조회용) */
export const OFFICE_OBJECTS_BY_PLACE: Record<string, OfficeObject[]> = {};
OFFICE_OBJECTS.forEach((o) => {
  o.actions.forEach((a) => {
    (OFFICE_OBJECTS_BY_PLACE[a.placeId] = OFFICE_OBJECTS_BY_PLACE[a.placeId] || []).push(o);
  });
});

/* 공간 구역(존): 캐릭터가 어느 방에 있는지 인지하는 단위.
 * 격자에서 구역이 바뀌는 이동은 문 폴리곤 안에서만 허용된다(navCore).
 * 즉 벽·난간에 틈이 있어도 문이 아니면 방을 오갈 수 없다.
 * 배열 순서 = 라벨 우선순위 (겹치면 먼저 온 구역). 아트리움 현관 포켓은
 * 탕비실·라운지보다 먼저 와서 홀 공간으로 잡힌다.
 * 쇼룸과 리셉션, 라운지와 회의실은 벽 없는 오픈 공간이라 한 구역이다. */
export interface OfficeZone { id: string; name: string; polygon: number[] }
export const OFFICE_ZONES: OfficeZone[] = [
  { id: "ceo", name: "01 CEO", polygon: [34, 96, 292, 96, 292, 312, 240, 312, 240, 368, 34, 368] },
  { id: "tech", name: "02 TECH", polygon: [338, 96, 565, 96, 565, 368, 392, 368, 392, 322, 338, 322] },
  { id: "explore", name: "03 EXPLORATION", polygon: [34, 368, 262, 368, 262, 586, 34, 586] },
  { id: "creator", name: "04 CREATOR", polygon: [368, 368, 565, 368, 565, 586, 368, 586] },
  { id: "atrium", name: "아트리움·복도·현관", polygon: [282, 580, 372, 580, 372, 612, 282, 612] },
  { id: "pantry", name: "탕비실", polygon: [34, 586, 348, 586, 348, 832, 34, 832] },
  { id: "lounge", name: "라운지·회의실", polygon: [348, 586, 870, 586, 870, 832, 348, 832] },
  { id: "showroom", name: "쇼룸·리셉션", polygon: [565, 40, 1120, 40, 1120, 832, 870, 832, 870, 586, 565, 586] },
  { id: "atrium", name: "아트리움·복도", polygon: [240, 96, 338, 96, 338, 322, 392, 322, 392, 368, 368, 368, 368, 612, 262, 612, 262, 312, 240, 312] },
];
