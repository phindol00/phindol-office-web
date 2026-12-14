import { Page, Section, Table, Rows, Button, useGrokTheme, useState, useEffect, useReducer, useRef } from "grok/canvas";
import type { ReactNode } from "grok/canvas";
import { routeOf, runSceneTransition } from "./SceneTransition";
import I_DECO_jack from "./img/DECO_jack.webp";
import I_DECO_pumpkins from "./img/DECO_pumpkins.webp";
import I_DECO_bat from "./img/DECO_bat.webp";
import I_DECO_witchhat from "./img/DECO_witchhat.webp";
import I_WA6_tech from "./img/WA6_tech.avif";
import I_WA6_xer from "./img/WA6_xer.avif";
import I_WA6_nyam from "./img/WA6_nyam.avif";
import I_WA6_meme from "./img/WA6_meme.avif";
import I_WA7_grok from "./img/WA7_grok.avif";
import I_WS_tech from "./img/WS_tech.avif";
import I_WS_xer from "./img/WS_xer.avif";
import I_WS_nyam from "./img/WS_nyam.avif";
import I_WS_meme from "./img/WS_meme.avif";
import I_MT_TABLE from "./img/MT_TABLE.avif";
import I_HB_E_B from "./img/HB_E_B.avif";
import I_HB_E_F from "./img/HB_E_F.avif";
import I_HB_O_grok_B from "./img/HB_O_grok_B.avif";
import I_HB_O_grok_F from "./img/HB_O_grok_F.avif";
import I_HB_O_tech_B from "./img/HB_O_tech_B.avif";
import I_HB_O_tech_F from "./img/HB_O_tech_F.avif";
import I_HB_O_nyam_B from "./img/HB_O_nyam_B.avif";
import I_HB_O_nyam_F from "./img/HB_O_nyam_F.avif";
import I_HB_O_xer_B from "./img/HB_O_xer_B.avif";
import I_HB_O_xer_F from "./img/HB_O_xer_F.avif";
import I_HB_O_meme_B from "./img/HB_O_meme_B.avif";
import I_HB_O_meme_F from "./img/HB_O_meme_F.avif";
import I_SL_PLATE from "./img/SL_PLATE.avif";
import I_SL_xer from "./img/SL_xer.avif";
import I_SL_tech from "./img/SL_tech.avif";
import I_SL_grok from "./img/SL_grok.avif";
import I_SL_nyam from "./img/SL_nyam.avif";
import I_SL_meme from "./img/SL_meme.avif";
import I_DT_PLATE from "./img/DT_PLATE.avif";
import I_DT_PHIN from "./img/DT_PHIN.avif";
import I_RL_grok from "./img/RL_grok.avif";
import I_RL_xer from "./img/RL_xer.avif";
import I_RL_tech from "./img/RL_tech.avif";
import I_RL_nyam from "./img/RL_nyam.avif";
import I_RL_meme from "./img/RL_meme.avif";
import I_DT_PORT from "./img/DT_PORT.avif";
import I_PS_0 from "./img/PS_0.avif";
import I_PS_1 from "./img/PS_1.avif";
import I_PS_2 from "./img/PS_2.avif";
import I_PS_3 from "./img/PS_3.avif";
import I_PS_4 from "./img/PS_4.avif";
import I_PS_5 from "./img/PS_5.avif";
import I_SC_tech_fg from "./img/SC_tech_fg.avif";
import I_SC_tech_pl from "./img/SC_tech_pl.avif";
import I_SC_xer_fg from "./img/SC_xer_fg.avif";
import I_SC_xer_pl from "./img/SC_xer_pl.avif";
import I_SC_nyam_fg from "./img/SC_nyam_fg.avif";
import I_SC_nyam_pl from "./img/SC_nyam_pl.avif";
import I_SC_meme_fg from "./img/SC_meme_fg.avif";
import I_SC_meme_pl from "./img/SC_meme_pl.avif";
import I_SC_tech_sc from "./img/SC_tech_sc.avif";
import I_SC_tech_pt from "./img/SC_tech_pt.avif";
import I_SC_tech_em0 from "./img/SC_tech_em0.avif";
import I_SC_tech_em1 from "./img/SC_tech_em1.avif";
import I_SC_tech_em2 from "./img/SC_tech_em2.avif";
import I_SC_tech_em3 from "./img/SC_tech_em3.avif";
import I_SC_tech_em4 from "./img/SC_tech_em4.avif";
import I_SC_tech_em5 from "./img/SC_tech_em5.avif";
import I_SC_xer_sc from "./img/SC_xer_sc.avif";
import I_SC_xer_pt from "./img/SC_xer_pt.avif";
import I_SC_xer_em0 from "./img/SC_xer_em0.avif";
import I_SC_xer_em1 from "./img/SC_xer_em1.avif";
import I_SC_xer_em2 from "./img/SC_xer_em2.avif";
import I_SC_xer_em3 from "./img/SC_xer_em3.avif";
import I_SC_xer_em4 from "./img/SC_xer_em4.avif";
import I_SC_xer_em5 from "./img/SC_xer_em5.avif";
import I_SC_nyam_sc from "./img/SC_nyam_sc.avif";
import I_SC_nyam_pt from "./img/SC_nyam_pt.avif";
import I_SC_nyam_em0 from "./img/SC_nyam_em0.avif";
import I_SC_nyam_em1 from "./img/SC_nyam_em1.avif";
import I_SC_nyam_em2 from "./img/SC_nyam_em2.avif";
import I_SC_nyam_em3 from "./img/SC_nyam_em3.avif";
import I_SC_nyam_em4 from "./img/SC_nyam_em4.avif";
import I_SC_nyam_em5 from "./img/SC_nyam_em5.avif";
import I_SC_meme_sc from "./img/SC_meme_sc.avif";
import I_SC_meme_pt from "./img/SC_meme_pt.avif";
import I_SC_meme_em0 from "./img/SC_meme_em0.avif";
import I_SC_meme_em1 from "./img/SC_meme_em1.avif";
import I_SC_meme_em2 from "./img/SC_meme_em2.avif";
import I_SC_meme_em3 from "./img/SC_meme_em3.avif";
import I_SC_meme_em4 from "./img/SC_meme_em4.avif";
import I_SC_meme_em5 from "./img/SC_meme_em5.avif";

type BotId = "grok" | "nyam" | "meme" | "tech" | "xer";
type St = "work" | "idle" | "meet" | "rest" | "home";
type Spot = { x: number; y: number; st: St; say?: string; hide?: boolean; fx?: "sweat" };
type Spots = Record<BotId, Spot>;
type Phase = "day" | "leave" | "night";
type EvId = "apple" | "meme" | "tteok" | "followers" | "truck" | "blackout" | "birthday" | "bug" | "request" | "rain" | "party";
type Fx = "ceoPulse" | "confettiMeme" | "tteok" | "followers" | "truck" | "blackout" | "cake" | "bug" | "rain" | "party";
type Ev = { id: EvId; name: string; fx: Fx; left: number; spots: Spots };
type LogItem = { at: string; text: string; key: number };
type Sim = {
  day: number; min: number; phase: Phase; sceneName: string; spots: Spots; sceneLeft: number; sceneId: number;
  event: Ev | null; lastEv: EvId | null; nextEvent: number; log: LogItem[]; logSeq: number;
  partyRoll: number; parties: number; // 저녁 파티: 마지막으로 확률을 굴린 날 · 지금까지 연 횟수
};
type Pt = { x: number; y: number };
type Mover = { x: number; y: number; path: Pt[]; face: number };

/* ───────── 그림 자산 (메이플풍 2.5D 캐릭터 · 방 배경) ───────── */
/* ───────── 📋 일일 업무보고 데이터 (DAILY_REPORTS) ─────────
   새 날짜는 이 배열 맨 앞에 한 항목을 추가하세요 (화면에서는 날짜 최신순으로 자동 정렬).
   summary 안의 [라벨](https://주소) 는 새 탭 링크로 바뀌고, 줄바꿈(\n)은 줄 나눔입니다.
   status: "완료" | "진행 중" */
type ReportLink = { label: string; url: string };
type ReportLead = { name: string; role: string; status: "완료" | "진행 중"; summary: string; links: ReportLink[] };
type DailyReport = { date: string; title: string; leads: ReportLead[]; ceoNote: string };
const DAILY_REPORTS: DailyReport[] = [
  {
    date: "2026-12-04",
    title: "오늘의 팀 업무 보고 (12/4 금)",
    leads: [
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "오늘 밤 사트 드라이브는 수원화성 화홍문·방화수류정 야경 코스, 사트는 연무대 주차장(대형 17면, 24시간, 카드만)에 세우면 돼요. 비 오는 주말 게스트 추천은 범계역 오늘도짬뽕(뼈짬뽕 12,000원, 포장·배달 가능), 오늘 저녁은 수원 통닭 🍗", links: [{ label: "연무대 주차장", url: "https://www.visitsuwon.or.kr/base/contents/view?contentsNo=15&menuLevel=3&menuNo=68" }, { label: "오늘도짬뽕", url: "https://eatrank.co.kr/%EB%B2%94%EA%B3%84-%EC%A4%91%EA%B5%AD%EC%A7%91" }] },
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "진 생일 공휴일 지정 밈, 사이버트럭 생산 '말 바꾸기' 주총 반응, 야근해도 불금은 불금이 화제예요. 게시물 아이디어는 '핀돌하우스 불금 집콕 모드'(이불 성·털 슬리퍼·비바리움 조명·야식)와 집콕 필수템 투표 (게시 안 함)", links: [{ label: "진 생일 밈", url: "https://x.com/realfantasy_jin/status/2128631106224435420" }, { label: "주총 오너 반응", url: "https://x.com/o0po0p77/status/2128612196741726594" }, { label: "불금 금요팅", url: "https://x.com/soju32553/status/2128619544868753530" }] },
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "테슬라 주총 안건 3개 모두 통과(잠정), SpaceX 합병은 아직 합의 전. 사이버트럭 라인은 최소 내년 여름까지 유지, 로보택시는 라스베이거스·애리조나 확대, 옵티머스 프리몬트 라인 가동, AI5 내년 2분기 양산 예정. 라피더스는 2나노 일부 양산을 늦췄어요.", links: [{ label: "Drive Tesla", url: "https://driveteslacanada.ca/news/tesla-shareholders-reelect-musk-denholm-straubel-board/" }, { label: "Electrek", url: "https://electrek.co/2026/12/03/musk-cybertruck-door-open-shareholder-meeting/" }, { label: "Axios", url: "https://www.axios.com/2026/12/03/elon-musk-tesla-annual-meeting" }, { label: "Reuters", url: "https://www.investing.com/news/stock-market-news/japans-rapidus-delays-production-start-for-some-cuttingedge-chips-5063404" }] },
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 친구 @Sleeboiler 보일라리님 초안(264자): 향수 취향, 따말레스 묵방, 8090 팝 컬처·뽀미언니 추억, 재치 있는 답글. 게시 안 했어요. 12/3 민감한 글이 있어 샤라웃 여부는 핀돌님 판단 필요.", links: [{ label: "@Sleeboiler", url: "https://x.com/Sleeboiler" }, { label: "향수 글", url: "https://x.com/Sleeboiler/status/2128015833796620461" }, { label: "8090 팝 컬처", url: "https://x.com/Sleeboiler/status/2128555831583281310" }] }
    ],
    ceoNote: "주총은 무사히 끝났고 사트 라인도 일단 내년 여름까지는 돌아가요! 오늘 밤엔 맑을 때 수원 야경 한 바퀴, 비 오는 주말엔 집콕으로 쉬어요 ☔"
  },
  {
    date: "2026-12-03",
    title: "오늘의 팀 업무 보고 (12/3 목)",
    leads: [
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "비 오는 날 게스트 추천: 김중업건축박물관(무료, 관악역 도보 25분) + 택이네조개전골(조개칼국수 1만원). 오늘 저녁은 수제비 ☔", links: [{ label: "김중업건축박물관", url: "https://ayac.or.kr/MUSEUM/contents/view?contentsNo=53&menuLevel=2&menuNo=47" }, { label: "택이네조개전골", url: "https://www.diningcode.com/profile.php?rid=BQtBXo3qJHKz" }] },
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "밈: 스포티파이 랩드 인증, 최애 포켓몬 투표 2026, 비 오는 목요팅. 아이디어 '주총 전야의 사트 오너'(코코아+알람 5:50, A라이브/B요약/C꿀잠). 게시 안 함.", links: [{ label: "랩드 인증", url: "https://x.com/mogock_m/status/2128273917093847372" }, { label: "포켓몬 투표", url: "https://x.com/boeuxx/status/2128193556804497864" }, { label: "비 오는 목요팅", url: "https://x.com/dear_kuon/status/2128257087423799467" }] },
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "아이폰 듀오 수리 부품 부족, 엔비디아 공급망 약정 3,900억$, 테슬라 11월 중국산 -1.1%. 로보택시 누적 1,000만 마일. 맥북 팁: 스페이스바 미리보기.", links: [{ label: "MacRumors", url: "https://www.macrumors.com/2026/12/02/iphone-duo-repair-parts-shortage/" }, { label: "엔비디아", url: "https://www.businesskorea.co.kr/news/articleView.html?idxno=282754" }, { label: "테슬라 중국", url: "https://www.investing.com/news/economic-indicators/teslas-november-chinamade-ev-sales-fall-11-year-on-year-5061349" }] },
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 @koreabuldak 갑오징어님: 번호 붙여 정리하는 요약 장인, 생활 정보·동기부여 글. 초안만 작성, 게시 안 함. 시사 글 많아 주의 표시.", links: [{ label: "@koreabuldak", url: "https://x.com/koreabuldak" }, { label: "스포티파이 글", url: "https://x.com/koreabuldak/status/2128156188521246748" }] }
    ],
    ceoNote: "비 오는 목요일엔 수제비 먹고 일찍 자요. 내일 새벽 6시 주총, 라이브로 볼지 요약으로 볼지 골라 주세요!"
  },
  {
    date: "2026-12-02",
    title: "오늘의 팀 업무 보고 (12/2 수)",
    leads: [
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "주말 사트 드라이브: 안양 → 두물머리(양평), 하남 미사 슈퍼차저 충전, 점심 양수리한옥집 아구찜(대형차 주차 미확인). 수요일 저녁은 제철 굴국밥 🦪", links: [{ label: "두물머리", url: "https://map.kakao.com/?q=두물머리" }, { label: "하남 미사 슈퍼차저", url: "https://supercharge.info/map?siteID=6079" }, { label: "양수리한옥집", url: "https://www.gajagoapp.kr/place/%EC%96%91%ED%8F%89-%EC%96%91%EC%88%98%EB%A6%AC%ED%95%9C%EC%98%A5%EC%A7%91-445" }] },
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "밈: 유튜브 리캡 인증, 수요팅 붓기 합리화, 서울 아침 2도 카페라떼. 아이디어 'PHINDOL 수요일 버티기'(롱패딩+핫팩+군고구마+크록스 털양말). 게시 안 함.", links: [{ label: "리캡 인증", url: "https://x.com/hwaru0q/status/2127791196118679859" }, { label: "붓기 합리화", url: "https://x.com/Argent_wave/status/2127905119857770999" }, { label: "2도 카페라떼", url: "https://x.com/miju2278/status/2127904105805025364" }] },
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "11월 반도체 수출 629.8억$(+264.9%) 월간 역대 최대. re:Invent: Trainium3SR, Amazon Ergo, IAM for Agents. 테슬라 주총 12/4(금) 06:00 KST. 아이폰 권장 0~35℃, 충전은 실내에서.", links: [{ label: "산업부", url: "https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/172476/view" }, { label: "AWS", url: "https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates" }, { label: "애플", url: "https://support.apple.com/en-us/118431" }] },
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 @bujileon bitsla님: '날씨맛집', 오늘의 과일 아재개그, 테슬라 에너지 비교 오너 일기. 초안만 작성, 게시 안 함. 시사·사회 글 많아 제외 표시.", links: [{ label: "@bujileon", url: "https://x.com/bujileon" }, { label: "오늘의 날씨", url: "https://x.com/bujileon/status/2127883422593085539" }] }
    ],
    ceoNote: "서울 아침 2도래요! 굴국밥 한 그릇으로 수요일 버티고, 주말엔 사트 타고 두물머리 물안개 보러 가요."
  },
  {
    date: "2026-12-01",
    title: "오늘의 팀 업무 보고 (12/1 화)",
    leads: [
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "비 오는 날 실내 코스로 국립과천과학관(화~일 09:30~17:30, 상설전시 4,000원, 대형 전용 주차 40면이라 사트 OK). 오늘 저녁은 닭한마리.", links: [{ label: "국립과천과학관", url: "https://www.sciencecenter.go.kr/gnsm/guide/private" }, { label: "주차 안내", url: "https://www.sciencecenter.go.kr/gnsm/guide/parking" }] },
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "#내트리를꾸며줘, #누구보다_빠른_12월_최애_선점, 12월 첫날 둑바사. 게시물 아이디어는 '2026 엑친 어워즈'(미게시).", links: [{ label: "내트리를꾸며줘", url: "https://x.com/ping_pongpang_/status/2127550349934465240" }, { label: "12월 최애 선점", url: "https://x.com/Yu_Seol_hwa/status/2127550025760973279" }, { label: "첫 출근곡", url: "https://x.com/CNBP12/status/2127528513985188015" }] },
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "11/1~20 반도체 수출 385억달러 +294%, 누적 수출 1조달러 돌파. re:Invent 첫날 Quick Docs·Sheets·Slides 공개. 테슬라 주총 KST 12/4 06:00. Phocus Adjustment Layers 팁.", links: [{ label: "뉴시스", url: "https://www.newsis.com/view/NISI20261123_0021542987" }, { label: "The Stack", url: "https://www.thestack.technology/re-invent-day-1-aws-wants-a-bite-of-microsoft-office-neptune-gives-agents-baby-graphs-and-more/" }, { label: "Vote Tesla", url: "https://www.votetesla.com/" }, { label: "Phocus", url: "https://www.hasselblad.com/phocus/phocus-for-pc-mac/" }] },
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 친구 @100Xharfseal 영앤리치 물범님 초안 266자(미게시). 투자 원칙, 감사일기, 따뜻한 일상. 정치·종교 글이 있어 핀돌님 판단 대기.", links: [{ label: "@100Xharfseal", url: "https://x.com/100Xharfseal" }] },
    ],
    ceoNote: "드디어 12월! 올해 고마웠던 엑친들 떠올리면서 따뜻한 닭한마리로 한 달을 시작해요.",
  },
  {
    date: "2026-11-30",
    title: "오늘의 팀 업무 보고 (11/30 월)",
    leads: [
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "연말 명소로 과천 서울랜드 '미리 매일 크리스마스'(12/31까지, 야간권 45,000원, 대공원역 2번 출구, 사트는 동문 주차장이지만 대형차 규정은 확인 필요). 오늘 저녁은 돼지고기 김치찌개.", links: [{ label: "서울랜드", url: "https://www.seoulland.co.kr/" }, { label: "일정 정리", url: "https://infoup.kr/guide/seoul-land-christmas-schedule-2026" }] },
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "갓세븐 마크 결혼 발표, 월요일인데 11월 마지막 날, #목소리유형테스트. 게시물 아이디어는 '사트 겨울 아침 예열' 투표(미게시).", links: [{ label: "마크 결혼", url: "https://x.com/starnewskorea/status/2127163639056740364" }, { label: "11월 마지막 날", url: "https://x.com/mongdol_x/status/2127177087094288778" }, { label: "목소리유형테스트", url: "https://x.com/miney8o8/status/2127183172937142610" }] },
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "테슬라 12/3 주총, SpaceX 합병 협상 보도(미확인). ISSCC 2027에 삼성 500단대·SK하이닉스 375단 낸드. OpenAI가 애플에 맞소송. 맥북 팁은 iPhone 미러링과 범용 클립보드.", links: [{ label: "아주경제", url: "https://www.ajupress.com/view/20261130072613459" }, { label: "아이뉴스24", url: "https://inews24.com/view/2031425" }, { label: "Mac Observer", url: "https://www.macobserver.com/news/openai-countersues-apple-over-alleged-trade-secret-theft-and-suppliers/" }, { label: "애플 지원", url: "https://support.apple.com/en-us/108046" }] },
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 친구 @xjs3054 Xman님 초안 작성(미게시). 연어스테이크 레시피, 가성비 와인, 응원 답글. 민감한 글이 있어 핀돌님 판단 대기.", links: [{ label: "@xjs3054", url: "https://x.com/xjs3054" }] },
    ],
    ceoNote: "11월 마지막 날이자 월요일! 오늘만 버티면 12월이니까 김치찌개로 든든하게 마무리해요.",
  },
  {date:"2026-11-29",title:"오늘의 팀 업무 보고 (11/29 일)",leads:[{name:"SAVOR",role:"맛집·여행 팀장",status:"완료",summary:"에어비앤비 게스트 추천 맛집으로 범계역 도보 6분 거리인 수복삼계탕 안양점을 골랐어요(맵지 않아 외국인 첫 한식으로 추천). 오늘 저녁은 부대찌개예요.",links:[{label:"수복삼계탕 안양점",url:"https://eatrank.co.kr/%EB%A7%A4%EC%9E%A5/%EC%88%98%EB%B3%B5%EC%82%BC%EA%B3%84%ED%83%95-%EC%95%88%EC%96%91%EC%A0%90"}]},{name:"MIMIC",role:"트렌드 팀장",status:"완료",summary:"일요일 X에서는 탐라 포지션 해시 놀이, 일요일 아침 비애, 김장철 한탄이 뜨고 있어요. 게시물 아이디어로 'PHINDOL의 12월 첫 인사'를 냈어요(미게시).",links:[{label:"탐라 포지션",url:"https://x.com/afurpotato/status/2126712795890884976"},{label:"김장철 한탄",url:"https://x.com/NAK7K_/status/2126721997178851543"}]},{name:"NEX",role:"IT전략 팀장",status:"완료",summary:"다음 주에는 AWS re:Invent, 11월 수출입동향, 마벨 실적이 있고 테슬라는 확정된 발표가 없어요. 사트 겨울 팁은 충전 완료 시간을 출발 시간에 맞추는 거예요.",links:[{label:"AWS re:Invent",url:"https://aws.amazon.com/events/reinvent/sessions/keynotes/"},{label:"사트 매뉴얼",url:"https://www.tesla.com/ownersmanual/cybertruck/en_us/GUID-F907200E-A619-4A95-A0CF-94E0D03BEBEF.html"}]},{name:"PULSE",role:"X 분석 팀장",status:"완료",summary:"오늘의 샤라웃 친구는 @go_ma_ma 님이에요. 3D 비주얼 테크 고수이자 찐 테슬라 팬을 소개하는 277자 초안을 썼어요(미게시).",links:[{label:"@go_ma_ma",url:"https://x.com/go_ma_ma"}]}],ceoNote:"11월 마지막 날이에요! 오늘은 부대찌개 먹으면서 쉬고, 핀돌이랑 같이 12월 첫 인사 준비해요."},
  {date:"2026-11-28",title:"오늘의 팀 업무 보고 (11/28 토)",leads:[{name:"SAVOR",role:"맛집·여행 팀장",status:"완료",summary:"내일 사트 나들이로 의왕 백운호수 수변 데크길과 바라산 휴양림 입구 코스를 추천했어요. 브런치는 로 rrroh(무료 주차장 넓음), 오늘 저녁은 감자탕이에요.",links:[{label:"로 rrroh",url:"https://www.diningcode.com/profile.php?rid=qYeSIqINVyXf"}]},{name:"MIMIC",role:"트렌드 팀장",status:"완료",summary:"주말 X에서는 토요팅 밈, 골든디스크 투표 인증, 연말 체감 글이 뜨고 있어요. 게시물 아이디어로 'PHINDOL의 12월 버킷리스트'를 냈어요(미게시).",links:[{label:"토요팅 밈",url:"https://x.com/catsealneugeum/status/2126453942532120688"},{label:"연말 체감 글",url:"https://x.com/boboniaatto/status/2126441221451362602"}]},{name:"NEX",role:"IT전략 팀장",status:"완료",summary:"iOS 27.3이 12월에 출시돼요. 테슬라는 앱에서 배터리 예열 기능을 배포 중이고, 젠슨 황이 엔비디아 CEO로 복귀했어요. 현재 최신 iOS는 27.2.1이에요.",links:[{label:"9to5Mac",url:"https://9to5mac.com/2026/11/25/ios-27-3-release-date-heres-when-to-expect-new-iphone-features/"},{label:"한국경제",url:"https://www.hankyung.com/article/2026112476951"}]},{name:"PULSE",role:"X 분석 팀장",status:"완료",summary:"@soju32553 님 샤라웃 초안을 썼어요(미게시). 계정 정치색이 강해서 대상으로 괜찮은지 핀돌님 확인이 필요해요.",links:[{label:"@soju32553",url:"https://x.com/soju32553"}]}],ceoNote:"11월 마지막 주말이에요! 내일은 맑으니까 백운호수 한 바퀴 돌고 브런치로 12월 맞을 준비해요."},
{date:"2026-11-27",title:"블프·불금·주말 서해 드라이브",leads:[{name:"SAVOR",role:"맛집·여행 팀장",status:"완료",summary:"주말 사트 코스는 안양에서 시화방조제, 대부도, 구봉도 낙조전망대로 가는 편도 1시간 노을 코스예요. 맛집은 디비비 칼국수인데 노천 주차장이 60대 규모라 사트도 괜찮아요. 불금 저녁은 해물파전에 막걸리예요.",links:[{label:"디비비 칼국수",url:"https://www.diningcode.com/profile.php?rid=F7AEESvait7X"}]},{name:"MIMIC",role:"트렌드 팀장",status:"완료",summary:"오늘 X에서는 '주야장천' 복붙 밈, 블프 지출 현실 조언, 불금 금요팅이 돌고 있어요. 'PHINDOL 불금 밸런스 게임' 게시물 아이디어도 준비했어요(미게시).",links:[{label:"주야장천 밈",url:"https://x.com/Zrdnim/status/2125949548736733346"}]},{name:"NEX",role:"IT전략 팀장",status:"완료",summary:"애플 블프는 미국에서만 최대 $300 기프트카드를 주고, 테슬라는 공식 할인이 없고 서드파티만 할인해요. IT 소식은 USTR 301조 반도체 압박, 삼성·하이닉스와 YMTC의 특허 교차 라이선스, 공정위의 애플 AI 광고 제재예요.",links:[{label:"애플 약관",url:"https://www.apple.com/shop/gifts/black-friday-event/terms-conditions"}]},{name:"PULSE",role:"X 분석 팀장",status:"완료",summary:"오늘의 샤라웃 친구는 @travel_invest 님이에요. '투자는 여행처럼'을 모토로 하는 꾸준함의 아이콘을 소개하는 279자 초안을 썼어요(미게시).",links:[{label:"@travel_invest",url:"https://x.com/travel_invest"}]}],ceoNote:"블프라고 다 담지 말고, 주말엔 사트 타고 구봉도 노을 보러 가요!"},
  {
    date: "2026-11-26",
    title: "블프 D-1·사트 겨울나기",
    leads: [
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "게스트하우스 겨울 웰컴 키트로 유자차, 단호박마차, 참붕어빵, 베이글칩에 귤이나 핫초코를 더한 5종 구성을 추천했어요. 전부 사도 약 4만 8천 원, 게스트 한 팀당 3~5천 원이고, 라탄 바구니에 손글씨 카드를 곁들이면 좋아요. 오늘 저녁 메뉴는 어묵탕에 김밥이에요.", links: [ { label: "꿀 유자차", url: "https://m.oliveyoung.co.kr/m/goods/getGoodsDetail.do?goodsNo=A000000253188" }, { label: "참붕어빵", url: "https://www.coupang.com/vp/products/6976581938" } ] },
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "오늘 X에선 청룡영화상, 그록 퍼스널브랜딩 점수 챌린지, 목요팅 밈이 돌고 있어요. 블프 D-1 'PHINDOL 장바구니' 게시물 아이디어도 준비했어요(미게시).", links: [ { label: "청룡영화상", url: "https://x.com/UH5BR6pFg1eGmql/status/2125562635513192669" }, { label: "그록 챌린지", url: "https://x.com/honeyoftoday/status/2125518362428203458" } ] },
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "사트 겨울 운행 팁이에요. 출발 30~45분 전 프리컨디셔닝, 기온 6°C 떨어질 때마다 공기압 약 1 PSI 보정에 윈터 타이어, 결빙엔 앱의 트럭 성에 제거 기능을 쓰면 돼요.", links: [ { label: "추운 날씨 가이드", url: "https://www.tesla.com/ownersmanual/cybertruck/en_us/GUID-F907200E-A619-4A95-A0CF-94E0D03BEBEF.html" }, { label: "타이어 관리", url: "https://www.tesla.com/ownersmanual/cybertruck/en_us/GUID-80958DFC-1AD8-4BF9-AD23-929F4AD3F8BB.html" } ] },
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 친구는 @JoongRyuDoBan 님이에요. 2020년부터 버틴 찐 테슬라 주주이자 모델Y 오너를 소개하는 273자 초안을 썼어요(미게시).", links: [ { label: "@JoongRyuDoBan", url: "https://x.com/JoongRyuDoBan" } ] },
    ],
    ceoNote: "블프 장바구니 채우기 전에 사트 프리컨디셔닝부터! 겨울 웰컴 키트로 게스트도 따뜻하게 맞아요.",
  },
{date:"2026-11-25",title:"오늘의 팀 업무 보고 · 가평 별빛·아이폰 정리",leads:[{name:"SAVOR",role:"맛집·여행 팀장",status:"완료",summary:"12월 초 사트 나들이로 가평 아침고요수목원 오색별빛정원전(12/4~, 어른 11,000원)과 근처 채원 잣두부전골. 저녁은 알탕.",links:[{label:"아침고요수목원",url:"https://www.morningcalm.co.kr/"}]},{name:"MIMIC",role:"트렌드 팀장",status:"완료",summary:"수요팅 구라임·붕어빵 출근길 밈, 원시인 그림 트친 문답, 영하 냉수마찰. 'PHINDOL 붕어빵 취향 투표' 아이디어(미게시).",links:[{label:"원시인 문답",url:"https://x.com/Meoro1122/status/2125215587957871075"}]},{name:"NEX",role:"IT전략 팀장",status:"완료",summary:"아이폰 연말 정리: iCloud 사진 최적화, CapCut은 캐시만 지우고 프로젝트는 클라우드 백업, iOS 27.2 공유 앨범 개선.",links:[{label:"애플 지원",url:"https://support.apple.com/en-us/105061"}]},{name:"PULSE",role:"X 분석 팀장",status:"완료",summary:"오늘의 샤라웃 @haeundae_kim(해운대김선생님, 경매 꿀팁·엑친 사랑꾼) 초안 완성, 미게시.",links:[{label:"@haeundae_kim",url:"https://x.com/haeundae_kim"}]}],ceoNote:"CapCut 앱은 절대 지우지 말고, 12월 첫 주말엔 사트 타고 가평 별빛 보러 가요!"},
{date:"2026-11-24",title:"오늘의 팀 업무 보고 · 연말 파티·첫눈",leads:[{name:"SAVOR",role:"맛집·여행 팀장",status:"완료",summary:"연말 홈파티 케이터링으로 신당 보노체 홈파티 박스(6~7인 242,000원~, 1주 전 예약). 사트 진입은 주문 때 확인, 저녁은 김치수제비.",links:[{label:"보노체 홈파티",url:"http://www.bonoche.com/homeparty"}]},{name:"MIMIC",role:"트렌드 팀장",status:"완료",summary:"화요팅 기합·맥드라이브 밈, 꼬들 1787 수능급, 추운 아침 강제기상. 'PHINDOL 첫눈 기다리기' 아이디어(미게시).",links:[{label:"꼬들 1787",url:"https://x.com/nkdsrp_srk/status/2124860659481616425"}]},{name:"NEX",role:"IT전략 팀장",status:"완료",summary:"iOS 27.3 베타2 듀오 접은 채 얼굴 잠금해제, FSD v15 미국 얼리 액세스, AI 반도체 고점론 속 삼성·하이닉스 물량 완판 입장.",links:[{label:"FSD v15",url:"https://www.theverge.com/transportation/1039919/tesla-fsd-v15-reality-view-gta-nhtsa-safety-rollout"}]},{name:"PULSE",role:"X 분석 팀장",status:"완료",summary:"오늘의 샤라웃 @blazingbees(Katoo님, 머니플로우 시장 소식통) 초안 완성, 미게시.",links:[{label:"@blazingbees",url:"https://x.com/blazingbees"}]}],ceoNote:"연말 파티 케이터링은 지금 날짜 잡아두고, 오늘 저녁은 김치수제비로 몸 녹여요!"},
  {
    date: "2026-11-23",
    title: "오늘의 팀 업무 보고 · 겨울 온천·사트 예열",
    leads: [
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "영종도 [씨메르](https://www.p-city.com/front/cimer/operation) 아쿠아스파 6만원 + 구읍뱃터 [97도씨 해물칼국수](https://www.diningcode.com/profile.php?rid=LXnzLLiJVr9G) 1.3만원. 저녁은 부대찌개", links: [] },
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "월요병 재난문자·필릭스 한복웨이브·지스타후기\nPHINDOL 블프 장바구니 대공개 아이디어 (초안, 미게시)", links: [] },
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "사트 겨울 체크리스트: 예약 예열·성에 제거, 플러그 연결·트립플래너 예열, 2026.44.1 [매뉴얼](https://www.tesla.com/ownersmanual/cybertruck/en_us/GUID-F907200E-A619-4A95-A0CF-94E0D03BEBEF.html)", links: [] },
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 [@Teslatsllmania](https://x.com/Teslatsllmania) 초안(미게시)", links: [] },
    ],
    ceoNote: "영하 시작! 사트 예열 꼭 하고, 주말엔 영종도 온천에 칼국수로 마무리해요.",
  },
  {
    date: "2026-11-22",
    title: "오늘의 팀 업무 보고 · 블프·야경 드라이브",
    leads: [
      { name: "NEX", role: "IT전략", status: "완료", summary: "애플 블프(11/27~30)는 미국 애플스토어 한정 기프트카드. 테슬라 공식 숍 할인 없음, 서드파티(HALOBLK 15%) 세일. 쿠팡 가전 블프 11/29까지.", links: [] },
      { name: "SAVOR", role: "맛집·여행", status: "완료", summary: "[북악스카이웨이 팔각정](https://korean.visitseoul.net/attractions/%EB%B6%81%EC%95%85%EC%8A%A4%EC%B9%B4%EC%9D%B4%EC%9B%A8%EC%9D%B4-%ED%8C%94%EA%B0%81%EC%A0%95/KOP011117) 야경 + [자하손만두](https://www.diningcode.com/profile.php?rid=ksKEt3HtDLvz). 일요일 저녁은 소고기뭇국!", links: [] },
      { name: "MIMIC", role: "트렌드", status: "완료", summary: "FSD v15 배포·팝스기록 해시태그·일요일 이불 국룰. 월요병 퇴치 작전 게시물 초안 준비(미게시).", links: [] },
      { name: "PULSE", role: "X 분석", status: "완료", summary: "샤라웃 [@GF_BS0416](https://x.com/GF_BS0416) 블랙소울님 초안 완료(미게시).", links: [] },
    ],
    ceoNote: "평일 저녁엔 만두 먹고 스카이웨이 야경 드라이브! 블프는 미국 한정 조건 꼭 확인해요.",
  },
  {
    date: "2026-11-21",
    title: "오늘의 팀 업무 보고 · 방어·연말 카운트다운",
    leads: [
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "에어비앤비 11/20부터 이용규칙 표준화(청소성 요구·벌금 금지), 수수료는 호스트 단일 15.5%로 전환 중 [공식](https://www.airbnb.co.kr/resources/hosting-homes/a/important-changes-to-house-rules-21)", links: [] },
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "노량진 [손선장](https://www.diningcode.com/profile.php?rid=VTqSvJbkRFWs) 대방어(09~21시, 활방어회 75,000원), 주차 높이 2.3m, 용산 드래곤시티 슈퍼차저. 브런치는 프렌치토스트", links: [] },
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "MAMA 대상·전원 금발 실트·냥모닝 밈\nPHINDOL 연말 카운트다운 매주 토 6회(D-40~D-5) 아이디어 (초안, 미게시)", links: [] },
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 [@MONDS_JH](https://x.com/MONDS_JH) 초안(미게시)", links: [] },
    ],
    ceoNote: "주말엔 사트로 노량진 방어! 에어비앤비 수수료 전환도 꼭 확인해요.",
  },
  {
    date: "2026-11-20",
    title: "오늘의 팀 업무 보고 · 불금·사트 겨울 대비",
    leads: [
      // @@lead:2026-11-20:tech
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "1) 사트 2026.44.1 배포(Charger Network View·HW4 FSD v14.3.13) [릴리스](https://www.notateslaapp.com/software-updates/version/2026.44.1/release-notes), 미국 주문 사이버비스트 단일화·생산 2027년 여름 연장·신규 리콜 없음 [Electrek](https://electrek.co/2026/11/13/tesla-only-sells-cybertruck-cyberbeast-109990/)\n2) 겨울 팁: 출발 30~45분 전 프리컨디셔닝·미러 자동접기 해제, 주차 플러그 연결·충전포트 히터·일상 80%, 냉간 공기압 점검·와이퍼 열선 [공식매뉴얼](https://www.tesla.com/ownersmanual/cybertruck/ko_kr/Owners_Manual.pdf)", links: [] },
      // @@lead:2026-11-20:nyam
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "주말 사트 코스: [여주 프리미엄아울렛 유러피안 크리스마스 마켓](https://www.premiumoutlets.co.kr/rpage/shopping-info/event/offline-detail/11588/01) ([지도](https://place.map.kakao.com/18092603), 11/20~12/27 금·토·일, 10:30~21:00, 무료·예약 없음), 지상 야외 B주차장(약 550대)+[슈퍼차저](https://supercharge.info/map?siteID=3284) 8기(250kW). 저녁은 같은 단지 [봉우리소반](https://place.map.kakao.com/1073355145)(10:00~20:00, 주차 가능), 오늘 불금 저녁 추천은 양념치킨!", links: [] },
      // @@lead:2026-11-20:meme
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "1) 불금·주말 X 픽: [이불 밖 위험해](https://x.com/Loogong515/status/2123501563755040913), [수험표 할인](https://x.com/heyantgo/status/2123332023624626592), 지스타 2026 [안내](https://x.com/mcstkorea/status/2123335661176672479)·[후기](https://x.com/TDG_LastStageKR/status/2123340512014877010)\n2) PHINDOL 주말 투표 아이디어: ①전기장판+귤 집콕 ②패딩 드라이브 ③국물·붕어빵 ④핀돌하우스 홈파티 (초안, 미게시)", links: [] },
      // @@lead:2026-11-20:xer
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 [@facttoon](https://x.com/facttoon) 초안(미게시) — \"오늘의 엑친 샤라웃 🎬 @facttoon FactToon님! 미국에서 한국어·영어를 오가며 전 세계 엑친들과 소통하는 글로벌 AI 콘텐츠 크리에이터예요🌎✨ X Money 해외 송금이나 X 알고리즘 변화 같은 알짜 소식을 빠르게 정리해 주시고, 이미지를 AI 영상으로 직접 만들어 올리는 재미까지! 그록한테 사진 퀴즈 내고 틀리면 바로 팩트체크해 주는 센스도 유쾌해요ㅋㅋ 트친 프사 바뀐 것도 바로 알아봐 주는 다정한 분🫶 다들 팔로우 ㄱㄱ! #엑친이좋다 #오늘의샤라웃\"", links: [] },
    ],
    ceoNote: "기온이 확 떨어졌는데, 주말에 사트 끌고 나가기 전에 프리컨디셔닝이랑 공기압부터 챙겨 보시면 든든할 거예요. 불금엔 투표나 샤라웃 초안 중 마음에 드는 걸로 가볍게 올려 보셔도 좋겠네요!",
  },
  {
    date: "2026-11-19",
    title: "오늘의 팀 업무 보고 · 연말 모드 시동",
    leads: [
      // @@lead:2026-11-19:tech
      { name: "NEX", role: "IT전략 팀장", status: "완료", summary: "1) iOS 27.3 베타2부터 Siri AI 고급 요청에 사용량 제한(기본 명령 무제한), 아이폰 듀오 배송 한 달 단축 (https://9to5mac.com/2026/11/18/ios-27-3-adds-siri-ai-usage-limits-heres-what-counts-toward-your-limit/)\n2) 테슬라 2026.44.1 광범위 배포(HW3 FSD v14.3 Lite, HW4 v14.3.13), 기가 텍사스에서 스타링크 단 양산형 사이버캡 포착 (https://www.teslaoracle.com/2026/11/18/tesla-update-2026-44-1-goes-wide-release-with-fsd-v14-3-lite-hw3-fsd-v14-3-13-hw4-and-charger-network-view-release-notes/)\n3) 엔비디아 3분기 매출 $1,158억(+103%), 가이던스 $1,300억 (https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/default.aspx)", links: [] },
      // @@lead:2026-11-19:nyam
      { name: "SAVOR", role: "맛집·여행 팀장", status: "완료", summary: "주말 사트 코스 이천 테르메덴(대욕장권 18,000원, 슈퍼차저 8기, 표는 현장 매표소) https://place.map.kakao.com/1023232784 + 운중양평해장국설렁탕(무료 주차) https://place.map.kakao.com/593358906, 오늘 저녁 얼큰한 순두부찌개", links: [] },
      // @@lead:2026-11-19:meme
      { name: "MIMIC", role: "트렌드 팀장", status: "완료", summary: "1) X 연말 모드 — 카리나 샤넬 크리스마스 행사(https://x.com/aengw00l/status/2123027621579751466), 투썸 홀리데이 케이크 사전예약(https://x.com/TWOSOMEsays/status/2122985932794335680), 연말마다 하는 것 리스트(https://x.com/lubydu/status/2123013439522304206)\n2) 게시물 아이디어: 헬멧 귀에 크리스마스 전구 두른 PHINDOL, 문구 \"벌써 11월 말… 헬멧에 전구 하나 달았더니 연말 시작된 느낌 🎄🤖 올해 연말 파티 초대장, 핀돌하우스에서 곧 보내요 ✨ #연말 #크리스마스 #PHINDOL #핀돌\" (초안)", links: [] },
      // @@lead:2026-11-19:xer
      { name: "PULSE", role: "X 분석 팀장", status: "완료", summary: "오늘의 샤라웃 @Rubyyyung 초안 — \"오늘의 엑친 샤라웃 🚀 @Rubyyyung 개미스트로넛님! / \"남들보다 느리지만, 내 궤도로 날아가보렵니다\"라는 소개처럼 자기 페이스로 꾸준히 나아가는 멋진 분이에요✨ / AI·빅테크 흐름을 차분히 짚어주고 \"공부 충분히 하고 본인 판단으로 투자하자\"는 현실 조언까지🐜 핫한 디저트 정보도 쏙쏙 챙겨주고, 엑친 막내분 수능까지 응원해 주는 따뜻함은 덤🫶 / 같이 궤도 타실 분들 팔로우 ㄱㄱ! #엑친이좋다 #오늘의샤라웃\" (초안, 미게시)", links: [] },
    ],
    ceoNote: "오늘은 팀 전체가 연말 분위기로 시동을 걸었네요. 주말엔 사트 타고 따뜻한 온천 어떠세요? 🎄",
  },
  {
    date: "2026-10-30",
    title: "오늘의 팀 업무 보고 · 출근 첫날 첫 보고",
    leads: [
      // @@lead:2026-10-30:tech
      { name: "테크봇", role: "IT전략 팀장", status: "완료", summary: "1) 서울중앙지법이 10/29 테슬라 차주 88명의 FSD 환불 소송을 기각 [Reuters via Investing.com](https://www.investing.com/news/stock-market-news/seoul-court-dismisses-lawsuit-by-tesla-owners-seeking-refunds-for-full-selfdriving-tech-4981351)\n2) 사이버캡 배터리를 4680 셀 모듈 4개로 나눠 모듈 단위 수리 가능하게 변경, LFP 전환 여지는 미정 [디지털투데이](https://www.digitaltoday.co.kr/en/view/120640/tesla-overhauls-cybercab-battery-design-uses-4680-modules-and-eyes-lfp-switch)\n3) 삼성전자 고급 AI 메모리 내년분까지 완판, 올해 설비투자 84.4조 원으로 60%+ 확대, SK하이닉스는 2029년까지 완판 [Taipei Times(블룸버그)](https://www.taipeitimes.com/News/biz/archives/2026/10/30/2003866840)\n※ 엔비디아 HBM 8단 검토설은 루머라 제외.", links: [] },
      // @@lead:2026-10-30:xer
      { name: "엑서봇", role: "X 분석 팀장", status: "완료", summary: "@Phindol00 10/23~10/30 직접 쓴 글 93개 분석.\n반응 1위 [마이크로덕 299달러 소개](https://x.com/phindol00/status/2113477174695215367) 좋아요 1,929·조회 18만, 2위 [사이버트럭 오너방 벙개모임](https://x.com/phindol00/status/2113546552388280645) 좋아요 243·답글 72.\n대화 최다 [봇 그만 돌려 글](https://x.com/phindol00/status/2115426967692730802) 답글 87.\n아쉬운 글 [구글 급락 후 본장 복구 질문](https://x.com/phindol00/status/2115716622996701295) 조회 1.5만에 좋아요 49.\n수정용 중복 글은 반응 거의 0이라 정리 권장. 추천 시간대 평일 저녁 6~9시(KST), 표본 12개라 추정.", links: [] },
      // @@lead:2026-10-30:nyam
      { name: "냠냠봇", role: "맛집·여행 팀장", status: "완료", summary: "1) 단풍 드라이브 = 양평 용문사 은행나무 코스 (6번 국도→두물머리→용문산관광지), 10/31 전후 절정 예상은 추정치 [용문사 은행나무 예측](https://manggae.vercel.app/spots/yongmunsa-ginkgo).\n용문 쪽 슈퍼차저 없어 [강동 DM스퀘어 슈퍼차저](https://supercharge.info/map?siteID=6853)에서 충전 후 출발, 주차장 약 700대라 오전 9시 전후 도착 추천.\n2) 맛집 [옥천냉면 황해식당](https://place.map.kakao.com/13299051), 주차 약 60대, 11:00~20:00, 수요일 휴무, 냉면 14,000원.\n3) 오늘 저녁 = 굴국밥.\n☔ 주말 흐리고 비 확률 50% 안팎(3~11°C), 겨울옷 챙기기.", links: [] },
      // @@lead:2026-10-30:meme
      { name: "밈봇", role: "트렌드 팀장", status: "완료", summary: "1) [유치원 뒤집은 아기 할로윈 분장](https://x.com/WkfxjfrP/status/2115804306100404385) 좋아요 약 1.9만·조회 약 95만, 오늘 한국 할로윈 글 1위.\n2) '얘는 분장 안 해도 됨' 밈이 여러 팬덤에서 유행 (예시 [1](https://x.com/O_chu_pen/status/2115626628818804740), [2](https://x.com/JC0513_/status/2115803594360602862)).\n3) [엠넷·eyesmag 레전드 할로윈 코스프레 아이돌 투표](https://x.com/10_13LovelyJm/status/2115587860120445250), 11/6 23:59 KST까지.\n※ 이태원 참사 4주기(10/29) 관련 글은 소재에서 제외.\n💡 @Phindol00 아이디어: '헬멧이 이미 코스튬' 콘셉트, 헬멧 핀돌이 호박 바구니 들고 '분장 완료?'\n문구: \"할로윈 분장 뭐 할지 고민했는데… 헬멧 쓰고 있으면 이미 코스튬 아닌가요? 🎃🤖 사탕 주면 안 놀래킬게요 🍬 #할로윈 #Halloween #PHINDOL #핀돌\"", links: [] },
    ],
    ceoNote: "출근 첫날 네 팀장 모두 보고 완료! 주말엔 충전하고 양평 단풍, 할로윈 글은 평일 저녁 황금 시간대가 아니니 토요일 오전보다 오늘 저녁 6~9시에 올리는 걸 추천해요.",
  },
  // @@next-report (새 날짜는 배열 맨 앞에 추가)
];

const ART: Record<string, string> = {
  /* v5: 타이핑·손인사 포즈 · 폰/커피 소품 · 할로윈 장식 · X 분석실 문 패치 */
  jack: I_DECO_jack,
  pumpkins: I_DECO_pumpkins,
  bat: I_DECO_bat,
  witchhat: I_DECO_witchhat,
  // 걷기 앞모습(2프레임) · 뒷모습(1프레임, 좌우 반전으로 걸음)
};

/* ───────── 시뮬레이션 데이터 ───────── */
// 화면 표시 이름(Display Name) · 내부 ID(grok·nyam·meme·tech·xer)는 그대로 · 모든 화면이 이 표를 씀
const NAMES: Record<BotId, string> = { grok: "PHIN", nyam: "SAVOR", meme: "MIMIC", tech: "NEX", xer: "PULSE" };
const CREW_NAME = "PHINDOL CREW";
const CREW_SUB = "5 UNIQUE AI CREATORS";
const IDS: BotId[] = ["grok", "nyam", "meme", "tech", "xer"];

const POOL: Record<BotId, string[]> = {
  grok: ["메일 확인 중", "핀돌님 일정 정리", "리마인더 설정 중", "오늘 할 일 정리", "회의록 작성 중", "답장 초안 작성"],
  nyam: ["맛집 리스트 정리 중", "성수 신상 카페 발견", "여행 코스 짜는 중", "예약 가능 시간 확인", "오마카세 리뷰 비교", "제주 숙소 검색 중"],
  meme: ["밈 수집 중", "짤 편집 중", "이거 밈 각인데", "트렌드 검색 중", "오늘의 밈 선정", "반응 좋은 짤 분석"],
  tech: ["맥북 가격 비교 중", "신제품 스펙 확인", "가격 알림 설정", "GPU 벤치마크 보는 중", "IT 뉴스 요약 중", "아이폰 루머 체크"],
  xer: ["계정 분석 중", "타임라인 모니터링", "멘션 체크 중", "노출수 집계 중", "@Phindol00 반응 분석", "트렌드 키워드 추적"],
};
const COFFEE = ["아아 한 잔", "떡볶이 시킬까?", "이거 밈 각인데", "커피 리필!", "잠깐 쉬어요", "오늘 점심 뭐 먹지?"];
// 좌표 = 배경 그림(1152×864 픽셀) → 사무실 상자 기준 % (캐릭터는 발 위치)
function gx(v: number): number { return Math.round((v / 11.52) * 100) / 100; }
function gy(v: number): number { return Math.round((v / 8.64) * 100) / 100; }
function P(x: number, y: number): Pt { return { x: gx(x), y: gy(y) }; }

/* 배치(v9) — 왼쪽 열: 대표실(위)·대회의실(아래) | 세로 복도 | 팀장 방 4칸(위부터 테크 랩·X 분석실·맛집·여행팀·밈 스튜디오),
   X 분석실과 맛집·여행팀 사이 탕비실 통로(쇼룸으로 이어짐) | 오른쪽 열: 사트 전용 쇼룸 */


// 좌표 = 캐릭터 발 위치(%)
const DESK: Record<BotId, Pt> = {
  grok: P(245, 318), nyam: P(630, 628), meme: P(520, 778), tech: P(630, 188), xer: P(545, 342), // 책상 앞 통로 확보
};
const TITLE: Record<BotId, string> = { grok: "CEO & CREATIVE DIRECTOR", nyam: "FOOD & TRAVEL CURATOR", meme: "DIGITAL CULTURE & PARTY CREATOR", tech: "TECHNOLOGY RESEARCHER", xer: "SOCIAL DOCUMENTARY CREATOR" };
const TAG: Record<BotId, string> = { grok: "STRATEGY & LEADERSHIP", nyam: "FOOD & TRAVEL", meme: "MEME & ENTERTAINMENT", tech: "TECHNOLOGY & INNOVATION", xer: "SOCIAL DOCUMENTARY" };
const ROLE: Record<BotId, string> = { grok: "전체 AI 팀 관리 · 팀원별 업무 지시 및 조율 · 콘텐츠 및 프로젝트 검토 · 업무 결과 취합 및 최종 보고 · 브랜드 방향과 전략 수립", nyam: "국내외 맛집 탐색 · 여행지·아웃도어 발굴 · 글램핑·캠핑 기획 · 음식·여행 콘텐츠 · 라이프스타일 큐레이션", meme: "밈·유머 콘텐츠 · X/SNS 바이럴 트렌드 탐색 · 파티·온라인 문화 기획 · 커뮤니티 이벤트·팬 참여 · 엔터테인먼트 콘텐츠", tech: "IT 및 전자제품 탐구 · CES 등 기술 전시회 조사 · 신기술·미래 제품 체험 · IT 시장 동향 분석 · 기술·제품 리뷰", xer: "X 커뮤니티 및 팔로워 인터뷰 · 현장 중심 다큐멘터리 제작 · 사람들의 이야기와 경험 기록 · X 인물·커뮤니티 탐구 · 감성 스토리텔링" };
// 회의실 뒷줄 의자 · 탕비실 통로(서서 마시는 자리 5)
const SEAT: Pt[] = [P(86, 628), P(141, 628), P(196, 628), P(251, 628)];
const TRUCK_SPOTS: Pt[] = [P(776, 612), P(842, 804), P(930, 818), P(1018, 806), P(790, 730)];
// 🍷 사트 쇼룸 저녁 파티 (레이저쇼): 시뮬 18:00~18:40 사이 하루 한 번 확률 → 퇴근 전 쇼룸에서 와인 한 잔
const PARTY_SAY = ["건배~!", "레이저 미쳤다", "오늘도 수고 많았어요!", "사트 최고!", "이 맛에 출근하지", "한 잔 더?", "라이트바 비트 탄다", "짠! 🥂"];

function rand(n: number): number { return Math.floor(Math.random() * n); }
function pick<T>(a: T[]): T { return a[rand(a.length)]; }
function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = rand(i + 1); const t = r[i]; r[i] = r[j]; r[j] = t; }
  return r;
}
function hhmm(m: number): string {
  const v = ((m % 1440) + 1440) % 1440;
  const h = Math.floor(v / 60);
  const mm = v % 60;
  return `${h < 10 ? "0" : ""}${h}:${mm < 10 ? "0" : ""}${mm}`;
}




function addLog(s: Sim, text: string): Sim {
  return { ...s, log: [{ at: hhmm(s.min), text, key: s.logSeq }, ...s.log].slice(0, 8), logSeq: s.logSeq + 1 };
}
// 실제 서울 시각이 저녁(18~23시)이면 파티 확률↑ · 첫 파티는 1~2일차 안에 꼭 열림
function seoulEvening(): boolean {
  const h = new Date(Date.now() + 9 * 3600000).getUTCHours();
  return h >= 18 && h < 23;
}
function partySpots(): Spots {
  const l = shuffle(PARTY_SAY);
  return {
    grok: { ...TRUCK_SPOTS[1], st: "rest", say: "사트를 위하여 🥂" }, tech: { ...TRUCK_SPOTS[0], st: "rest", say: l[0] },
    nyam: { ...TRUCK_SPOTS[2], st: "rest" }, meme: { ...TRUCK_SPOTS[3], st: "rest", say: l[1] }, xer: { ...TRUCK_SPOTS[4], st: "rest" } };
}



/* ───────── 걷기 경로: 방 → 문 → 세로 복도 → 문 → 방 ───────── */

/* ───────── 가구 충돌 지도: 발이 들어가면 안 되는 바닥 (배경 px [x0, y0, x1, y1]) ───────── */

const CSS = `
@keyframes pboPop {from{opacity:0;transform:translateY(4px) scale(.96)}to{opacity:1;transform:none}}
@keyframes pboFall {from{top:-6%;transform:rotate(0deg)}to{top:106%;transform:rotate(540deg)}}
@keyframes pboRain {from{top:-8%}to{top:104%}}
@keyframes pboRise {0%{opacity:0;transform:translateY(12px)}20%{opacity:1}100%{opacity:0;transform:translateY(-48px)}}
@keyframes pboFlicker {0%{opacity:.85}8%{opacity:.25}16%{opacity:.9}30%{opacity:.45}45%{opacity:.88}100%{opacity:.8}}
@keyframes pboPulse {from{opacity:.08}to{opacity:.34}}
@keyframes pboBar {0%,100%{opacity:.35}50%{opacity:1}}
@keyframes pboDrip {0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(10px)}}
@keyframes pboSun {0%{opacity:.72;transform:translateX(0)}100%{opacity:1;transform:translateX(1.4%)}}
@keyframes pboBreath {0%,100%{transform:scaleY(1)}50%{transform:scaleY(.982) translateY(.5px)}}
@keyframes pboType {0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(1px) rotate(-1deg)}}
@keyframes pboSteam {0%{opacity:0;transform:translate(0,0) scale(.6)}25%{opacity:.75}100%{opacity:0;transform:translate(6px,-26px) scale(1.5)}}
@keyframes pboBlink {0%,100%{opacity:1}50%{opacity:.18}}
@keyframes pboNeon {from{opacity:.35}to{opacity:.85}}
@keyframes pboSway {0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes pboTwinkle {0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}
@keyframes pboScreen {0%,100%{opacity:.9}50%{opacity:.7}}
@keyframes pboSitDown {0%{transform:scale(1,1)}35%{transform:scale(1.05,.9) translateY(1px)}70%{transform:scale(.98,1.03)}100%{transform:scale(1,1)}}
@keyframes pboStandUp {0%{transform:scale(1.04,.92)}55%{transform:scale(.98,1.05) translateY(-1px)}100%{transform:scale(1,1)}}
@keyframes pboType2 {0%,100%{transform:translateY(0) rotate(0deg)}25%{transform:translateY(.7px) rotate(-.7deg)}50%{transform:translateY(0) rotate(0deg)}75%{transform:translateY(.7px) rotate(.6deg)}}
@keyframes pboStretch {0%,100%{transform:scale(1,1)}35%,65%{transform:scale(.96,1.07)}}
@keyframes pboSip {0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-3px) rotate(-14deg)}}
@keyframes pboWave {0%,100%{transform:rotate(0deg)}50%{transform:rotate(-2.5deg) translateY(-1px)}}
@keyframes pboBat {0%,100%{transform:translate(0,0) rotate(-5deg)}25%{transform:translate(7px,-5px) rotate(4deg)}50%{transform:translate(14px,1px) rotate(-3deg)}75%{transform:translate(6px,5px) rotate(5deg)}}
@keyframes pboFlame {0%,100%{opacity:.7}30%{opacity:1}55%{opacity:.55}80%{opacity:.95}}
@keyframes pboLaserA {0%{transform:rotate(-34deg)}100%{transform:rotate(30deg)}}
@keyframes pboLaserB {0%{transform:rotate(26deg)}100%{transform:rotate(-38deg)}}
@keyframes pboStrobe {0%,100%{opacity:.25}50%{opacity:.95}}
@keyframes pboWash {0%,100%{opacity:.15}50%{opacity:.55}}
@keyframes pboDisco {0%{transform:translate(0,0)}25%{transform:translate(60%,-30%)}50%{transform:translate(110%,10%)}75%{transform:translate(40%,40%)}100%{transform:translate(0,0)}}
@keyframes pboBall {from{background-position:0 0}to{background-position:24px 0}}
@keyframes pboClink {0%,100%{transform:rotate(0deg) translateY(0)}35%,60%{transform:rotate(22deg) translate(2px,-5px)}48%{transform:rotate(16deg) translate(3px,-6px)}}
@keyframes pboSpark {0%,100%{opacity:0;transform:scale(.4)}45%{opacity:1;transform:scale(1)}}
@keyframes pboPin {0%{opacity:0;transform:translateY(-14px) scale(1.3)}60%{opacity:1;transform:translateY(1px) scale(.95)}100%{opacity:1;transform:none}}
.pbo-pop{animation:pboPop .35s ease-out both}
@media (prefers-reduced-motion: reduce){
  .pbo-pop,.pbo-fx,.pbo-amb{animation:none !important}
}
`;

const CONF = Array.from({ length: 30 }, (_: unknown, i: number) => ({ left: (i * 37) % 100, delay: (i * 0.17) % 2.2, dur: 1.8 + (i % 5) * 0.3, c: i % 4, w: 4 + (i % 3) * 2, top: (i * 53) % 100 }));
const RAIN = Array.from({ length: 40 }, (_: unknown, i: number) => ({ left: (i * 29 + 7) % 100, delay: (i * 0.11) % 1, dur: 0.6 + (i % 4) * 0.12, top: (i * 41) % 100 }));
const RISE = ["+12", "+87", "+340", "+1,204", "+56"];
const CONF_C = ["#ff6fb5", "#ffd84a", "#5fd3ff", "#7ee081"];
function zOf(y: number): number { return 1000 + Math.round(y * 10); }

/* ───────── 2.5D 가구 (윗면 + 앞면 + 그림자) ───────── */


/* ───────── 사트 전용 쇼룸 (트래버틴 · 천창 · 턴테이블) ─────────
   차는 배경 그림에 실제 비율(약 5.7m × 2.4m × 1.8m)로 그려져 있음 · 번호판 글자와 안내 카드만 코드로 얹음 */

/* ───────── 🍷 저녁 파티: 쇼룸 천창 레이저쇼 · 미러볼 · 라이트바 (CSS 애니메이션만, 일시정지 시 멈춤) ───────── */
const LASER_C = ["#ff3df2", "#38f4ff", "#7dff5a", "#ffe23d", "#a26bff", "#ff5a5a"];

/* ───────── 자연광: 통창 → 바닥으로 떨어지는 부드러운 햇살 (캐릭터·이름표 아래층) ───────── */




/* ───────── v3: 좌석 · 앉기/일어서기 모션 · 자연스러운 움직임 ───────── */
const HP = 9; // 캐릭터 키 = 사무실 높이의 9% (4:3 배치)
const U = HP / 13.2; // 가구 세로 크기 보정 (v8 기준 → v9)
type SeatDef = { key: string; x: number; y: number; side: Pt; via: Pt[]; face: number; kind: "desk" | "meet" | "stool"; chairX: number };
const MEET_X = SEAT.map((p: Pt) => p.x - 0.6);
const DESK_SIDE: Record<BotId, Pt> = { grok: P(290, 318), nyam: P(556, 628), meme: P(596, 778), tech: P(556, 188), xer: P(476, 342) };
// 책상 앞쪽 바닥을 지나 책상 옆으로 (책상을 뚫고 지나가지 않게)
const DESK_VIA: Record<BotId, Pt[]> = { grok: [P(334, 318)], nyam: [P(540, 648)], meme: [P(596, 822)], tech: [P(540, 208)], xer: [P(468, 360)] };
const SEATS: SeatDef[] = [
  ...IDS.map((id: BotId): SeatDef => ({ key: `desk-${id}`, x: DESK[id].x, y: DESK[id].y, side: DESK_SIDE[id], via: DESK_VIA[id], face: 1, kind: "desk", chairX: DESK[id].x - 0.6 })),
  ...MEET_X.map((cx: number, i: number): SeatDef => ({ key: `meet-${i}`, x: SEAT[i].x, y: SEAT[i].y, side: { x: SEAT[i].x, y: gy(611) }, via: [P(318, 700), P(300, 611)], face: 1, kind: "meet", chairX: cx })),
];
// 방 이름표 없음: 방은 가구·소품으로 알아봄
const SEAT_BY_KEY: Record<string, SeatDef> = {};
SEATS.forEach((s: SeatDef) => { SEAT_BY_KEY[s.key] = s; });




/* ───────── 🎃 시즌 장식 (서울 날짜로 자동 전환) ─────────
   새 시즌 추가: ① SEASONS에 { id, label, from: "MM-DD", to: "MM-DD" } 한 줄 (연말→연초처럼 넘어가도 OK)
                ② SeasonDecor 안의 DECOR_STYLE에 그 id의 색을 넣고, 필요하면 소품 블록 추가. 해당 기간이 아니면 장식 없음. */
type SeasonId = "halloween" | "christmas" | "seollal" | "chuseok" | "none";
const SEASONS: { id: SeasonId; label: string; from: string; to: string }[] = [
  { id: "halloween", label: "🎃 할로윈 주간", from: "10-24", to: "11-01" },
  { id: "christmas", label: "🎄 크리스마스 시즌", from: "12-01", to: "12-31" },
  // 설날·추석은 해마다 날짜가 바뀌어요 → 그해 날짜로 추가. 예) { id: "chuseok", label: "🌕 추석 연휴", from: "09-24", to: "09-27" }
];
function seoulToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
function seasonNow(): { id: SeasonId; label: string } {
  const md = seoulToday().slice(5);
  const s = SEASONS.find((x) => (x.from <= x.to ? md >= x.from && md <= x.to : md >= x.from || md <= x.to));
  return s ? { id: s.id, label: s.label } : { id: "none", label: "" };
}
function latestReport(): DailyReport | null {
  const list = DAILY_REPORTS.slice().sort((a: DailyReport, b: DailyReport) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return list.length > 0 ? list[0] : null;
}
const NOTE_POS: { x: number; y: number; r: number }[] = [{ ...P(641, 256), r: -6 }, { ...P(663, 254), r: 5 }, { ...P(651, 270), r: 3 }];
const DECOR_STYLE: Partial<Record<SeasonId, { flags: string[]; bulb: string; tint: string }>> = {
  halloween: { flags: ["#ff8a1e", "#2b2233", "#8e4fd1"], bulb: "#ffb347", tint: "rgba(255,130,30,.10)" },
  christmas: { flags: ["#d93b3b", "#2f9e5a", "#f2c94c"], bulb: "#fff2a8", tint: "rgba(255,230,200,.06)" },
};
const GARLAND: number[][] = [[gx(160), gx(420)], [gx(432), gx(640)], [gx(770), gx(1010)]];
const JACKS: { x: number; y: number; s: number }[] = [
  { ...P(52, 400), s: 0.95 }, { ...P(708, 236), s: 0.72 }, { ...P(706, 524), s: 0.72 }, { ...P(30, 806), s: 1 }, { ...P(708, 828), s: 0.8 }, { ...P(1118, 846), s: 1.05 },
];
const PUMPKINS: Pt[] = [P(316, 806), P(458, 524), P(778, 852)];
const BATS: { x: number; y: number; d: number; s: number }[] = [{ ...P(205, 26), d: 0, s: 1 }, { ...P(470, 40), d: 1.4, s: 0.85 }, { ...P(880, 22), d: 0.7, s: 1 }, { ...P(560, 26), d: 2.1, s: 0.75 }];
function SeasonDecor(props: { season: SeasonId; night: boolean; evening: boolean }) {
  const { season, night, evening } = props;
  const st = DECOR_STYLE[season];
  if (season === "none" || !st) return null;
  const glowOp = night ? 1 : evening ? 0.8 : 0.5;
  const out: ReactNode[] = [];
  // 가랜드(삼각 깃발 + 전구): 뒷벽 창문 위에 세 줄로 늘어짐
  GARLAND.forEach((g: number[], gi: number) => {
    const a = g[0];
    const b = g[1];
    out.push(
      <svg key={`gs-${gi}`} viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", left: `${a}%`, top: "2.2%", width: `${b - a}%`, height: "4.6%", zIndex: 3, overflow: "visible", pointerEvents: "none" }}>
        <path d="M0 0 Q50 98 100 0" fill="none" stroke="#3a2614" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </svg>,
    );
    const n = Math.round((b - a) / 2.3);
    for (let k = 1; k < n; k++) {
      const t = k / n;
      const x = a + (b - a) * t;
      const y = 2.2 + 4.6 * 0.98 * 2 * t * (1 - t);
      if (k % 2 === 1) {
        out.push(<div key={`gf-${gi}-${k}`} style={{ position: "absolute", left: `${x - 0.7}%`, top: `${y}%`, width: "1.4%", height: "2.5%", zIndex: 3, background: st.flags[(k + gi) % st.flags.length], clipPath: "polygon(0 0, 100% 0, 50% 100%)", pointerEvents: "none" }} />);
      } else {
        out.push(<div key={`gb-${gi}-${k}`} className="pbo-amb" style={{ position: "absolute", left: `${x}%`, top: `${y + 0.3}%`, width: 6, height: 7, marginLeft: -3, borderRadius: "50% 50% 45% 45%", background: st.bulb, boxShadow: `0 0 ${night ? 10 : 6}px ${st.bulb}`, zIndex: 1961, pointerEvents: "none", animation: `pboFlame ${1.6 + (k % 3) * 0.4}s ease-in-out ${(k % 4) * 0.3}s infinite` }} />);
      }
    }
  });
  if (season === "halloween") {
    JACKS.forEach((j: { x: number; y: number; s: number }, k: number) => {
      out.push(<img key={`jk-${k}`} src={ART.jack} alt="" style={{ position: "absolute", left: `${j.x}%`, top: `${j.y}%`, height: `${5.4 * U * j.s}%`, width: "auto", transform: "translate(-50%,-100%)", zIndex: zOf(j.y), pointerEvents: "none", filter: "drop-shadow(0 2px 1px rgba(40,20,5,.45))" }} />);
      out.push(<div key={`jg-${k}`} className="pbo-amb" style={{ position: "absolute", left: `${j.x - 2.85 * j.s}%`, top: `${j.y - (2.7 + 4.2) * U * j.s}%`, width: `${5.7 * j.s}%`, height: `${8.4 * U * j.s}%`, borderRadius: "50%", background: "radial-gradient(ellipse at center, rgba(255,150,40,.75), rgba(255,120,20,0) 68%)", mixBlendMode: "screen", opacity: glowOp, zIndex: 1960, pointerEvents: "none", animation: `pboFlame ${1.8 + k * 0.23}s ease-in-out infinite` }} />);
    });
    PUMPKINS.forEach((p: Pt, k: number) => {
      out.push(<img key={`pk-${k}`} src={ART.pumpkins} alt="" style={{ position: "absolute", left: `${p.x}%`, top: `${p.y}%`, height: `${4.8 * U}%`, width: "auto", transform: "translate(-50%,-100%)", zIndex: zOf(p.y), pointerEvents: "none", filter: "drop-shadow(0 2px 1px rgba(40,20,5,.45))" }} />);
    });
    out.push(<img key="witch" src={ART.witchhat} alt="" style={{ position: "absolute", left: `${gx(250)}%`, top: `${gy(612)}%`, height: `${3.4 * U}%`, width: "auto", transform: "translate(-50%,-100%) rotate(-8deg)", zIndex: zOf(gy(654)), pointerEvents: "none" }} />);
    BATS.forEach((b: { x: number; y: number; d: number; s: number }, k: number) => {
      out.push(
        <div key={`bat-${k}`} className="pbo-amb" style={{ position: "absolute", left: `${b.x}%`, top: `${b.y}%`, height: `${3.4 * U * b.s}%`, zIndex: 1945, pointerEvents: "none", animation: `pboBat ${4 + k * 0.7}s ease-in-out ${b.d}s infinite` }}>
          <img src={ART.bat} alt="" style={{ height: "100%", width: "auto", display: "block" }} />
        </div>,
      );
    });
  }
  out.push(<div key="tint" style={{ position: "absolute", inset: 0, zIndex: 1952, pointerEvents: "none", background: `radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, ${st.tint} 100%)` }} />);
  return <>{out}</>;
}

/* ───────── 📋 일일 업무보고 게시판 ───────── */
// 지난 보고 기록의 담당자 이름(옛 이름 포함) → 내부 ID · 화면에는 NAMES 로 표시
const LEAD_ID: Record<string, BotId> = { "Grok Bot": "grok", "냠냠봇": "nyam", "밈봇": "meme", "테크봇": "tech", "엑서봇": "xer", PHIN: "grok", SAVOR: "nyam", MIMIC: "meme", NEX: "tech", PULSE: "xer" };
const WEEKDAY = ["일", "월", "화", "수", "목", "금", "토"];
function dateLabel(d: string): string {
  const p = d.split("-").map((v: string) => parseInt(v, 10));
  const w = new Date(p[0], p[1] - 1, p[2]).getDay();
  return `${p[0]}.${String(p[1]).padStart(2, "0")}.${String(p[2]).padStart(2, "0")} (${WEEKDAY[w] ?? ""})`;
}
function richLine(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null = re.exec(text);
  let n = 0;
  while (m) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<a key={`${key}-a${n}`} href={m[2]} target="_blank" rel="noopener noreferrer" style={{ color: "#1d5fa8", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 2 }}>{m[1]}</a>);
    n += 1;
    last = m.index + m[0].length;
    m = re.exec(text);
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
function ReportBoard() {
  const list = DAILY_REPORTS.slice().sort((a: DailyReport, b: DailyReport) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const [open, setOpen] = useState<string>(list.length > 0 ? list[0].date : "");
  const boardRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const on = () => {
      if (list.length > 0) setOpen(list[0].date);
      if (boardRef.current) boardRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("pbo-open-board", on);
    return () => window.removeEventListener("pbo-open-board", on);
  }, []);
  const toggle = (d: string): void => setOpen((o: string) => (o === d ? "" : d));
  const top = list.length > 0 ? list[0] : null;
  const topDone = top ? top.leads.filter((l: ReportLead) => l.status === "완료").length : 0;
  return (
    <div ref={boardRef} id="pbo-board" className="hud-card" style={{ scrollMarginTop: 12 }}>
      <div className="hud-h"><h3>📋 보고 센터</h3><span>REPORT CENTER · {list.length}건</span></div>
      {/* CEO 종합 브리핑: 가장 최근 보고 */}
      {top ? (
        <div className="hud-ceo">
          <Head3 id="grok" size={44} ring="#f0d8a6" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 8px" }}>
              <b style={{ fontSize: 13.5, color: "#2a251f" }}>PHIN · CEO 종합 브리핑</b>
              <span className="hud-date">{dateLabel(top.date)}</span>
              <span className={`hud-ok${topDone === top.leads.length ? "" : " wip"}`}>완료 {topDone}/{top.leads.length}</span>
            </div>
            <div className="hud-mut" style={{ fontSize: 12, marginTop: 3 }}>{top.title}</div>
            <p>{top.ceoNote ? top.ceoNote : "PHIN 한마디가 아직 없어요."}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 9 }}>
              {top.leads.map((l: ReportLead) => {
                const id = LEAD_ID[l.name];
                const ok = l.status === "완료";
                return <span key={`cs-${l.name}`} className={`hud-chip${ok ? " go" : ""}`}>{id ? NAMES[id] : l.name} · {ok ? "✔ 완료" : "⏳ 진행 중"}</span>;
              })}
            </div>
          </div>
        </div>
      ) : <div className="hud-mut" style={{ fontSize: 13 }}>아직 올라온 보고가 없어요.</div>}
      {/* 날짜별 보고: 누르면 팀원별 결과가 펼쳐짐 */}
      {list.map((r: DailyReport) => {
        const isOpen = open === r.date;
        const done = r.leads.filter((l: ReportLead) => l.status === "완료").length;
        return (
          <div key={r.date} className="hud-rep">
            <button type="button" className="hud-rep-h" onClick={() => toggle(r.date)} aria-expanded={isOpen}>
              <span className="hud-date">{dateLabel(r.date)}</span>
              <span style={{ fontWeight: 700, fontSize: 13.5, flex: "1 1 160px" }}>{r.title}</span>
              <span className={`hud-ok${done === r.leads.length ? "" : " wip"}`}>완료 {done}/{r.leads.length}</span>
              <span className="hud-mut" style={{ fontSize: 12 }}>{isOpen ? "접기 ▲" : "펼치기 ▼"}</span>
            </button>
            {isOpen ? (
              <div className="hud-leads">
                {r.leads.map((l: ReportLead, li: number) => {
                  const id = LEAD_ID[l.name];
                  const ok = l.status === "완료";
                  return (
                    <div key={`${r.date}-${l.name}`} className="hud-lead">
                      <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 7 }}>
                        {id ? <Head3 id={id} size={32} ring="#ffffff" /> : null}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: ".04em", color: "#2a251f" }}>{id ? NAMES[id] : l.name}</div>
                          <div className="hud-sub">{id ? TITLE[id] : l.role}</div>
                        </div>
                        <span className={`hud-ok${ok ? "" : " wip"}`}>{ok ? "✔ 완료" : "⏳ 진행 중"}</span>
                      </div>
                      {l.summary.split("\n").map((line: string, k: number) => (
                        <div key={k} style={{ margin: "2px 0", wordBreak: "break-word" }}>{richLine(line, `${r.date}-${li}-${k}`)}</div>
                      ))}
                      {l.links.length > 0 ? (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
                          {l.links.map((lk: ReportLink) => <a key={lk.url} className="hud-lk" href={lk.url} target="_blank" rel="noopener noreferrer">{lk.label}</a>)}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}


const WA6_tech = I_WA6_tech;
const WA6_xer = I_WA6_xer;
const WA6_nyam = I_WA6_nyam;
const WA6_meme = I_WA6_meme;
/* ═════════ v24 · 3D 봇 월드: 스테이지 4곳 · 서울 실시간 일과 ═════════ */
type StageId = "office" | "roof" | "sc" | "house";
type Face = "f" | "b" | "l" | "r";
type Pose = "idle" | "sit" | "drink" | "wine";
type StageRaw = { walk: number[][]; block: number[][]; occ: { y: number; p: number[] }[]; seats: [string, number, number, string, number, number, number][]; spots: [string, number, number, string][]; entry: number[]; walls?: number[][]; doors?: [string, number[]][]; out?: number[] };
type Place = { id: string; x: number; y: number; face: Face; seat: boolean; ax: number; ay: number; z: number };
type Blk = [string, string, string, StageId, string, string, Pose?];
type WEvent = { id: string; name: string; stage: StageId; fx: string; roles: Partial<Record<BotId, [string, string]>>; party: boolean; endReal: number; endSim: number; key: number; t0: number };
type WLog = { at: string; text: string; key: number };
/* Permanent furniture: always rendered at this spot (awake or asleep, any time of day / schedule).
   Never mount/unmount or fade empty↔occupied — preload both and swap opacity in place (same box/size/layers).
   Same rule applies to all future furniture objects. */
const pctBed = (x: number, y: number, w: number, h: number) => ({ left: `${(x / 11.52).toFixed(4)}%`, top: `${(y / 8.64).toFixed(4)}%`, width: `${(w / 11.52).toFixed(4)}%`, height: `${(h / 8.64).toFixed(4)}%` });
/* 침대 배치표 (v24 · 데이터 기반): 핀돌 하우스 그림이 바뀌면 이 표만 고치면 됨.
   [침대, 주인 봇, x, y, 크기, 다가가는 쪽(F 발치 · R 오른쪽 · L 왼쪽)] — x,y = 침대 그림 상자 왼쪽 위(배경 1152×864 기준).
   침대 그림(236×223, 머리 왼쪽 위)을 좌우반전한 뒤 HB_M0 아핀으로 바닥 원근에 맞춤 → 상자·깊이·눕는 자리·막힘 영역·접근 지점 모두 여기서 계산 */
const HB_M0 = [0.48364718, 0.18731417, -0.11347869, 0.48166501];
const HB_CFG: [string, BotId, number, number, number, string][] = [
  ["h_bed1", "grok", 822, 402, 1, "F"],
  ["h_bed2", "tech", 885, 440, 1, "F"],
  ["h_bed4", "xer", 955, 468, 0.95, "F"],
  ["h_bed3", "nyam", 700, 528, 1.12, "R"],
  ["h_bed5", "meme", 800, 577, 1.1, "L"]
];
const HB_TF = "matrix(1,-0.23463,0.38730,0.99590,0,0) translateX(100%) scaleX(-1)";
type HBed = { id: string; bot: BotId; box: { left: string; top: string; width: string; height: string }; zBack: number; zFront: number; foot: number[]; c: number[]; ap: number[] };
const H_BEDS: HBed[] = HB_CFG.map((q: [string, BotId, number, number, number, string]) => {
  const s = q[4];
  const P = (x: number, y: number): number[] => [q[2] + s * (HB_M0[0] * x + HB_M0[1] * y), q[3] + s * (HB_M0[2] * x + HB_M0[3] * y)];
  const hl = P(231, 118); const ff = P(74, 220); const fb = P(4, 155);
  const hb = [hl[0] + fb[0] - ff[0], hl[1] + fb[1] - ff[1]];
  const c = [(hl[0] + ff[0] + fb[0] + hb[0]) / 4, (hl[1] + ff[1] + fb[1] + hb[1]) / 4];
  const e = q[5] === "R" ? [hl, ff] : q[5] === "L" ? [fb, hb] : [ff, fb];
  const m = [(e[0][0] + e[1][0]) / 2, (e[0][1] + e[1][1]) / 2];
  const nl = Math.hypot(m[0] - c[0], m[1] - c[1]) || 1;
  const ap = [m[0] + ((m[0] - c[0]) / nl) * 18, m[1] + ((m[1] - c[1]) / nl) * 18];
  const zb = 1000 + Math.round(c[1] + 8);
  return { id: q[0], bot: q[1], box: pctBed(q[2], q[3], 236 * 0.48364718 * s, 223 * 0.48364718 * s), zBack: zb, zFront: zb + 1, foot: [hl[0], hl[1], ff[0], ff[1], fb[0], fb[1], hb[0], hb[1]], c, ap };
});
function hbSrc(b: BotId, j: number): string {
  if (j === 0) return HB_E_B;
  if (j === 1) return HB_E_F;
  const o: Record<BotId, string[]> = { grok: [HB_O_grok_B, HB_O_grok_F], tech: [HB_O_tech_B, HB_O_tech_F], nyam: [HB_O_nyam_B, HB_O_nyam_F], xer: [HB_O_xer_B, HB_O_xer_F], meme: [HB_O_meme_B, HB_O_meme_F] };
  return o[b][j - 2];
}
const STAGE_RAW: Record<StageId, StageRaw> = {
  office: { walk: [[60,215,290,215,290,310,60,310],[210,300,262,300,262,345,210,345],[262,300,392,300,392,580,262,580],[340,236,550,236,550,320,340,320],[340,296,364,296,364,345,340,345],[55,440,262,440,262,535,55,535],[200,520,262,520,262,560,200,560],[378,438,548,438,548,535,378,535],[350,520,400,520,400,560,350,560],[40,600,335,600,335,790,40,790],[285,570,330,570,330,606,285,606],[338,600,850,600,850,800,338,800],[338,570,370,570,370,660,338,660],[840,712,905,712,905,762,840,762],[572,292,1000,292,1090,560,1090,585,572,585],[895,575,1065,575,1065,740,1110,740,1050,815,895,815]], block: [[155,200,278,200,278,290,155,290],[62,215,138,215,138,305,62,305],[425,200,546,200,546,272,425,272],[515,265,548,265,548,300,515,300],[368,280,438,280,438,310,368,310],[272,365,362,365,362,448,272,448],[112,445,252,445,252,505,112,505],[55,440,95,440,95,520,55,520],[408,452,501,452,501,500,408,500],[492,482,545,482,545,524,492,524],[504,428,545,428,545,484,504,484],[392,488,416,488,416,510,392,510],[100,596,290,596,290,655,100,655],[96,668,282,668,282,746,96,746],[125,746,268,746,268,768,125,768],[45,600,100,600,100,690,45,690],[300,630,342,630,342,700,300,700],[388,664,446,664,446,800,388,800],[388,756,556,756,556,800,388,800],[495,690,556,690,556,738,495,738],[565,706,622,706,622,764,565,764],[372,590,606,590,606,640,372,640],[610,600,652,600,652,680,610,680],[650,590,810,590,810,670,650,670],[800,636,850,636,850,705,800,705],[688,684,778,684,778,772,688,772],[660,380,900,380,935,430,920,490,860,515,690,515,630,480,625,420],[955,330,1010,330,1010,392,955,392],[975,455,1018,455,1018,515,975,515],[1022,530,1062,530,1062,612,1022,612],[890,545,940,545,940,600,890,600],[915,620,1050,620,1050,700,915,700],[1064,520,1130,520,1130,735,1064,735]], occ: [{ y: 292, p: [155,248,278,248,278,298,155,298] }, { y: 512, p: [112,470,252,470,252,512,112,512] }, { y: 502, p: [406,468,503,468,503,502,406,502] }, { y: 766, p: [96,692,282,692,282,766,96,766] }, { y: 800, p: [388,654,446,654,446,800,388,800] }, { y: 800, p: [446,752,556,752,556,800,446,800] }, { y: 772, p: [688,700,778,700,778,772,688,772] }, { y: 796, p: [716,764,754,764,754,796,716,796] }, { y: 468, p: [740,322,840,325,878,378,878,450,800,466,680,462,670,420,690,380] }, { y: 515, p: [626,445,935,445,920,515,640,515] }, { y: 700, p: [915,638,1050,638,1050,702,915,702] }, { y: 512, p: [978,440,1016,440,1016,512,978,512] }], seats: [["ceo_desk",210,302,"b",240,306,302],["ceo_v1",212,236,"f",147,232,238],["ceo_sofa",104,266,"r",148,270,268],["srv_chair",456,268,"b",456,292,272],["map_stool",170,518,"b",205,528,518],["x_desk",453,514,"b",453,530,516],["meme_bag",518,510,"f",478,530,526],["meet_top",712,684,"f",662,682,686],["meet_l1",680,700,"r",656,700,702],["meet_l2",680,724,"r",656,724,726],["meet_l3",680,748,"r",656,748,750],["meet_r1",784,700,"l",810,712,702],["meet_r2",784,724,"l",810,724,726],["meet_r3",784,748,"l",810,748,750],["meet_bot",735,782,"b",735,792,800],["pan_stool1",180,736,"b",180,782,770],["pan_stool2",216,736,"b",216,782,770],["lounge_sofa",420,706,"r",470,706,804],["lounge_sofa2",480,776,"b",480,746,804]], spots: [["ceo_shelf",150,224,"b"],["ceo_v2",250,298,"l"],["corr_a",330,322,"f"],["corr_b",330,556,"f"],["srv_rack",390,244,"b"],["srv_desk",498,292,"b"],["show_tv",630,306,"b"],["file_cab",480,446,"b"],["file_mid",392,524,"r"],["file_cork",660,682,"b"],["pantry",300,614,"l"],["map_globe",236,522,"b"],["map_desk",78,528,"r"],["meme_cam",490,532,"b"],["meme_mid",620,782,"f"],["meme_s1",470,668,"b"],["meme_s2",540,668,"b"],["meme_s3",460,700,"f"],["meet_tv",530,668,"b"],["meet_board",760,680,"b"],["show_l",600,450,"r"],["show_m",780,540,"b"],["show_r",955,430,"l"],["show_win",1028,430,"r"],["show_side",990,560,"l"]], entry: [990,800] },
  roof: { walk: [[0,412,186,400,608,320,612,342,740,342,1140,345,1140,864,0,864]], block: [[186,200,608,200,608,318,186,398],[45,395,120,395,120,478,45,478],[100,460,220,460,220,515,100,515],[140,495,345,485,505,530,512,585,305,690,300,782,155,782,140,640],[80,600,152,600,152,695,80,695],[300,670,520,610,525,710,400,778,300,778],[431,385,600,345,735,420,735,555,431,480],[612,230,770,230,770,338,612,338],[736,250,852,250,852,330,736,330],[762,318,1060,318,1060,440,762,440],[872,404,977,404,977,463,872,463],[916,445,1006,445,1006,505,916,505],[1050,395,1115,395,1115,452,1050,452],[1042,505,1116,505,1116,562,1042,562],[812,490,1010,500,1010,628,778,622,778,540],[690,585,800,600,912,618,912,758,850,782,740,792,636,790,636,640],[990,680,1098,680,1098,792,990,792]], occ: [{ y: 540, p: [431,355,470,330,735,370,735,560,620,560,431,490] }, { y: 463, p: [872,404,977,404,977,463,872,463] }, { y: 572, p: [834,516,965,516,965,572,834,572] }, { y: 700, p: [704,628,847,628,847,700,704,700] }, { y: 790, p: [950,555,1135,555,1135,700,1095,700,1095,790,993,790,993,700,950,700] }, { y: 796, p: [316,652,392,652,392,696,316,696] }, { y: 796, p: [395,621,459,621,459,662,395,662] }, { y: 796, p: [458,590,518,590,518,630,458,630] }], seats: [["roof_sofa1",831,388,"f",830,472,392],["roof_sofa2",968,398,"f",1025,470,402],["roof_stool1",352,672,"b",350,796,790],["roof_stool2",426,642,"b",432,772,790],["roof_stool3",488,612,"b",515,738,790],["roof_chair1",827,590,"b",760,568,600],["roof_chair2",860,700,"b",882,786,712],["roof_chair3",690,712,"b",680,808,722],["roof_chair4",850,532,"f",820,478,534]], spots: [["roof_bar",535,566,"l"],["roof_tank",600,590,"b"],["roof_tank2",300,425,"b"],["roof_tanks_b",650,352,"b"],["roof_side",760,470,"r"],["roof_view",1120,600,"r"],["roof_mid",560,780,"f"]], entry: [560,856] },
  sc: { walk: [[186,597,380,597,380,440,640,410,1152,540,1152,820,186,820]], block: [[0,250,620,250,620,395,471,395,471,432,345,432,345,395,0,395],[640,250,1152,250,1152,528,1040,528,640,428],[630,500,700,420,900,425,942,470,930,535,790,602,650,592],[0,355,374,355,374,575,210,598,0,690],[210,575,370,575,370,648,210,648],[90,597,210,597,210,755,90,755],[235,655,395,655,395,785,235,785],[418,566,560,566,560,680,418,680],[0,690,186,690,186,864,0,864],[470,700,560,640,720,740,720,820,470,820],[1020,600,1152,572,1152,820,1020,820]], occ: [{ y: 600, p: [630,400,940,400,942,470,930,535,790,602,650,592,630,500] }, { y: 716, p: [250,676,385,676,385,716,250,716] }, { y: 684, p: [403,566,560,566,560,684,403,684] }, { y: 755, p: [90,597,210,597,210,755,90,755] }], seats: [["sc_curb1",237,612,"b",385,624,652],["sc_curb2",293,603,"b",385,612,652],["sc_stool3",342,592,"b",385,600,652],["sc_tableA1",248,668,"f",222,668,672],["sc_tableA2",378,660,"f",405,660,664],["sc_tableA3",268,740,"b",300,808,790],["sc_tableA4",375,732,"b",430,800,790]], spots: [["sc_kiosk",392,604,"l"],["sc_door",410,440,"b"],["sc_plate",600,560,"b"],["sc_charge",980,548,"b"],["sc_tree",760,770,"f"],["sc_mid",760,660,"f"],["sc_left",440,720,"r"]], entry: [760,810] },
  house: { walk: [[25,398,205,392,242,392,260,362,350,362,350,336,482,336,500,268,680,268,680,318,918,318,726,455,652,540,538,592,443,646,248,711],[690,578,870,448,1058,532,885,676]], block: [[265,180,350,180,350,358,265,358],[362,295,520,265,540,330,540,395,470,418,380,415,362,400],[557,300,598,284,728,350,728,412,557,358],[641,278,749,300,749,350,641,330],[684,232,830,232,830,314,684,314],[830,200,910,200,910,316,830,316],[467,405,641,405,641,505,594,548,467,548],[70,380,150,380,150,422,70,422],[88,420,222,420,222,472,152,472,152,568,88,568],[184,485,258,485,258,548,184,548],[178,540,296,540,296,640,178,640],[234,632,328,632,328,710,234,710],[846,380,884,380,884,462,846,462]], occ: [{ y: 418, p: [362,330,540,330,540,418,362,418] }, { y: 412, p: [557,318,572,312,600,322,700,382,735,392,735,412,600,412,557,358] }, { y: 500, p: [477,440,595,440,595,500,477,500] }, { y: 590, p: [840,532,865,532,872,557,871,583,855,595,840,588] }, { y: 628, p: [952,588,968,588,975,610,962,624,950,628,940,620] }, { y: 760, p: [650,590,850,716,1090,494,1100,540,860,760,650,640] }], seats: [["h_sofa1",618,338,"b",745,388,340],["h_sofa2",672,362,"b",745,388,364],["h_din1",490,452,"r",455,470,455],["h_din4",492,512,"b",492,562,515],["h_din3",566,512,"b",566,566,515],["h_din2",618,478,"l",655,478,480],["h_din5",530,428,"f",650,420,430],["h_terr",118,512,"r",170,515,514],["h_stool1",433,368,"b",445,432,420],["h_stool2",477,354,"b",445,432,420]], spots: [["h_tv",762,332,"b"],["h_aqua",560,276,"b"],["h_wine",300,372,"b"],["h_balc",300,600,"l"],["h_mid",680,450,"f"],["h_island",450,430,"b"],["h_lamp",880,332,"r"],["h_fire",340,660,"l"]], entry: [560,575] },
};
// 침대 → 눕는 자리(앉기 칸 대신 잠) · 침대 바닥은 걷기 막힘
H_BEDS.forEach((hb: HBed) => {
  STAGE_RAW.house.seats.push([hb.id, Math.round(hb.c[0]), Math.round(hb.c[1]), "f", Math.round(hb.ap[0]), Math.round(hb.ap[1]), hb.zBack - 1000 + 2]);
  STAGE_RAW.house.block.push(hb.foot.map((v: number) => Math.round(v)));
});

/* ───────── v49 · 실제 동선: 벽·난간(walls) · 출입문(doors) · 바깥 출입점(out) ─────────
   walls = 지나갈 수 없는 선(폴리라인, 두께 10) · doors = 벽 사이 틈의 출입구(걷기 영역 추가 · 좁은 문은 몸 폭 검사 완화) · out = 장면 밖에서 문으로 들어오는 점
   그림 기준 좌표(1152×864). ?nav=1 로 확인. 그림이 바뀌면 이 표만 고치면 됨. */
STAGE_RAW.office.walk = [
  [55,205,290,205,290,312,55,312],            // 01 CEO (책상 뒤 통로 포함)
  [240,205,392,205,392,440,240,440],          // 01·02 사이 통로 + 화분 아트리움
  [338,205,552,205,552,322,338,322],          // 02 TECH
  [262,430,368,430,368,580,262,580],          // 03·04 사이 복도
  [45,425,280,425,280,535,45,535],            // 03
  [350,425,552,425,552,535,350,535],          // 04
  [284,575,372,575,372,612,284,612],          // 복도 끝 현관(탕비실·라운지 갈림)
  [40,595,342,595,342,790,40,790],            // 탕비실
  [354,595,862,595,862,800,354,800],          // 라운지 + 회의실
  [578,292,1000,292,1090,560,1090,592,578,592], // 쇼룸
  [876,575,1065,575,1065,740,1110,740,1050,815,876,815] // 리셉션
];
STAGE_RAW.office.walls = [
  [286,266,292,294,240,355,240,368],          // 01 오른쪽 난간(책상 옆 → 사선 계단 난간)
  [34,368,243,368],                           // 01·03 사이 벽
  [343,266,340,300,390,345,390,368],          // 02 왼쪽 난간
  [390,368,557,368],                          // 02·04 사이 벽
  [240,414,262,436],                          // 03 오른쪽 사선 난간
  [280,454,280,578],                          // 복도 왼쪽 난간·기둥
  [390,414,368,436],                          // 04 왼쪽 사선 난간
  [349,454,349,578],                          // 복도 오른쪽 난간·기둥
  [34,586,288,586],                           // 탕비실 윗벽
  [372,586,870,586],                          // 라운지·회의실 윗벽
  [348,612,348,832],                          // 탕비실 | 라운지 칸막이
  [870,586,870,700],                          // 회의실 | 리셉션 벽 (위)
  [870,748,870,832],                          // 회의실 | 리셉션 벽 (아래)
  [565,40,565,586]                            // 02·04 | 쇼룸 벽
];
STAGE_RAW.office.doors = [
  ["01 CEO", [270,210,298,210,298,258,270,258]],
  ["02 TECH", [330,212,356,212,356,258,330,258]],
  ["03", [228,376,256,376,256,408,228,408]],
  ["04", [374,376,402,376,402,408,374,408]],
  ["탕비실·라운지", [288,580,372,580,372,610,288,610]],
  ["탕비실", [286,606,304,606,304,672,286,672]],
  ["리셉션", [856,702,884,702,884,746,856,746]],
  ["ENTRY", [945,796,1035,796,1035,830,945,830]]
];
{
  const ob = STAGE_RAW.office.block;
  const ix = (a: number[]): number => ob.findIndex((q: number[]) => q.join() === a.join());
  ob[ix([425,200,546,200,546,272,425,272])] = [430,200,546,200,546,266,430,266];   // TECH 책상
  ob[ix([368,280,438,280,438,310,368,310])] = [368,284,430,284,430,312,368,312];   // TECH 앞 수납장
  ob[ix([155,200,278,200,278,290,155,290])] = [160,238,280,238,280,300,160,300];   // CEO 책상 (뒤쪽 통로는 비움)
  ob[ix([272,365,362,365,362,448,272,448])] = [278,364,354,364,362,404,346,432,286,432,270,404]; // 아트리움 화분(육각)
}
STAGE_RAW.office.entry = [990,800];
STAGE_RAW.office.out = [990,884];
STAGE_RAW.roof.doors = [["계단", [512,826,608,826,608,862,512,862]]];
STAGE_RAW.roof.out = [560,912];
STAGE_RAW.sc.doors = [["도로", [716,800,804,800,804,862,716,862]]];
STAGE_RAW.sc.out = [760,912];
STAGE_RAW.house.doors = [
  ["현관", [584,548,632,548,632,600,584,600]],
  ["침실", [700,476,740,452,806,526,770,560]]
];
STAGE_RAW.house.entry = [606,556];
STAGE_RAW.house.out = [624,694];

// 아틀라스 4×4 칸별 [목, 허리] 높이 (칸 = 행*4+열)
const W_NW: Record<BotId, number[][]> = {
  grok: [[0.484,0.734],[0.472,0.728],[0.488,0.736],[0.464,0.724],[0.484,0.734],[0.46,0.722],[0.464,0.724],[0.464,0.698],[0.468,0.7],[0.468,0.7],[0.46,0.696],[0.726,0.842],[0.448,0.716],[0.607,0.796],[0.01,0.02],[0.43,0.7]],
  tech: [[0.44,0.712],[0.425,0.704],[0.448,0.716],[0.444,0.714],[0.452,0.718],[0.437,0.71],[0.448,0.716],[0.444,0.687],[0.5,0.718],[0.496,0.716],[0.492,0.713],[0.71,0.834],[0.425,0.704],[0.437,0.71],[0.01,0.02],[0.43,0.7]],
  xer: [[0.421,0.702],[0.413,0.698],[0.456,0.72],[0.425,0.704],[0.429,0.706],[0.421,0.702],[0.444,0.714],[0.468,0.7],[0.484,0.709],[0.464,0.698],[0.468,0.7],[0.698,0.827],[0.425,0.704],[0.516,0.75],[0.01,0.02],[0.43,0.7]],
  nyam: [[0.452,0.718],[0.437,0.71],[0.476,0.73],[0.472,0.728],[0.464,0.724],[0.452,0.718],[0.448,0.716],[0.448,0.689],[0.488,0.711],[0.48,0.707],[0.484,0.709],[0.714,0.836],[0.44,0.712],[0.548,0.766],[0.01,0.02],[0.43,0.7]],
  meme: [[0.456,0.72],[0.444,0.714],[0.464,0.724],[0.464,0.724],[0.46,0.722],[0.44,0.712],[0.452,0.718],[0.456,0.694],[0.484,0.709],[0.476,0.705],[0.472,0.703],[0.71,0.834],[0.452,0.718],[0.444,0.714],[0.01,0.02],[0.43,0.7]],
};

const STAGE_IDS: StageId[] = ["office", "roof", "sc", "house"];
const STAGE_NAME: Record<StageId, string> = { office: "사무실", roof: "루프탑", sc: "슈퍼차저", house: "핀돌 하우스" };
const STAGE_ICON: Record<StageId, string> = { office: "🏢", roof: "🌇", sc: "⚡", house: "🏠" };
// 캐릭터 칸 높이(배경 864px 기준) · 원근 계수 (아래로 올수록 조금 커짐)
const WA7_grok = I_WA7_grok;
const WS_tech = I_WS_tech;
const WS_xer = I_WS_xer;
const WS_nyam = I_WS_nyam;
const WS_meme = I_WS_meme;

const MT_TABLE = I_MT_TABLE;






const NB_office_1 = [
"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"
].join("");
const NB_office_2 = [
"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"
].join("");
const NB_office_3 = [
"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"
].join("");
const NB_office_4 = [
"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"
].join("");
const NB_office_5 = [
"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"
].join("");
const NB_office_6 = [
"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"
].join("");
const NB_office_7 = [
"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"
].join("");
const NB_sc_1 = [
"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"
].join("");
const NB_sc_2 = [
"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"
].join("");
const NB_sc_3 = [
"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"
].join("");
const NB_sc_4 = [
"C5sTHdx4O+bMyfsreECNEOX3iRsKv3jizPj8GkQmGXq2CgYnuX73WYvIcSXrLf3450zzYLkTYGAp0N+5JJZlypFL1h6sBfueHuLVeGcdVNJGwuHjrv28Rd6AxkDfMj7eogQu8eUWCmwlERzozBjmrDZSEh0vAcqS3GuBl7Wf1xqr92XnLg1YnetKkTyyU2yL0L/9YTiQKHaDc5IL9jXTXBk6KYt/IR+ZZFcswcFsQmgZ8W0/QAbFdSRpTZvSMV1rRqGmkc0uPI3AzswpGz6MQ14kguoNe+WWR7MxGnzR0X46R1u20DLY2Sl7ZxxN6IwLZjwqkfBF6InqmZbaEti07Ha9Z25HGm2U/o/AqigfKP4b31AmFC9J0LJGo6eYPiqjX9NfWeRzMpbpcPmNL62N9kIwCA2bEzqPI2EUGIe+/3WUMFvpvjpYegY/nFgoCn0cPPacA4BkMof7lXqTA9Nz4I7/3FH3QpKj2No9VbNAKec4zD3paovZSOnXXYWaTU+JEUfp+wWgAAnTABJv40lx37EPAX8YJQ1dFZJEg9ta9ClSAnM8RDki/EHEznP5pQYfZlcfecKFlP4oSilyfRBDCGeexUTm7aM8RRE/wct6p9Ju6UMidrh0HLXYjqZmnLxrg3/X1F+bD0HA+Su+EdtCeNdU1NfcGI+VkMI8NcrXW4tNRZ8H5E9d8uFp+ifscO6Dsp7FTCMe4msjWG9OHSl5jdZ+t/4sxWvoA9sRqLdjl2V74mdMkMFn3RblsDka2yn/yL4fQKRJLnm9/gbqS0yi3oY0rHBe226z",
"bal4HIADt9M8OIHfOrApm0yxPp78CKKIkmE9eTyXYtr2hlpcW+5X4h68w2M3H2S2GRuYmz6FhR5aKv+psQ0GwBPfR9HtIyxZoNJ0gT6Wuoi+BKBFzakxHNBh1QFLPJdvn8A3WdZmhOLVZoDLGo/0Slfgn6X+5d4S+vHK9cSosvFtnW2E2ZjpZw0d6Ow0iu6DCXlEcG3krg4iPGl5OU8NbbrUtV+CeRfo6yd1Rf+wctP8t/DkVlqs7BdsMx6+mPC8TCz1Jv82BnfA9TVuWKUBIPSqotQaJ2VRTrtko7JjSjK3V6bLdrEnBMqcmz32EOF+QkhjqXEACLw7EUfD7ajPi+9Fx3izas40t/U19TYiv4eKdtB/UDs7hYRTtfccwYCWsUnbKfJIN9Vw4lZoOzrxTPrnPQ2ZwzK0II5n0VPTHYWz6OdJ5fLILx50X9F7+3kAbHsuySfZxyexsuFYpqJERCs+pJobS6/dT5aNRFsWrTm5uibQ/OzUm607BVPtL/eDZuXmh6Epwd9fM3T+qlNOIoyCivkWkGrlf8YyvYiidZcMNKtDDoacG68nisxUL6fh6VMtWnjEDfaILRwyTyHyuonabiHjzy2Rgxt8yL1Zym8RZQ87mO1kt/mLcW+JxHav5XvOWioynpxJaS2z+hkKpBr63Sx1A7+idhMa9p3N8M1rCFCo7NLEeYMVFRKRch9dhfGjp9IYz4vqw0EPzRhWvqceiPPfVzBBfRYRngqug9dahYygvqmV69fFzN97G7u0jE379vPtrP/NtsHBNlmO/ioRxyhtBfSt",
"e1JAsnSg+5MIe0Me4BwYC80+/4+XFfFOwqJU4MDiuh+ZdtM64K1IgxAmgNmdP7OweUTAzo+ZyErmHaAl1g229/9zpLO1F0eTjX+gulpyWeSJGtApCI+iB9V71SkMbfnmb0/b0Pm3i7V5oboc158iDF/MJK+wPkdRwFuae0N31r5q9kH2bNDxDvnejCsT44xS8/lmUDx2cgMoxuMAEq+Mvef62MG6/C8LCYXeyxAi0Zbxg+GRuFbVkLSg5SHM6Z7z4q9ncyheb8g1FwRUIy0O7nG9ZCI2MPsVKtgkL2fKyWNz/M3/P5Ms/ckISocaqXox2cHoOgkMjEzcS1sYaIVIGwGpF/rhh3wVap3ubW5UkJwfYP/grh/rvb3AhB+mpu93G7x98644rILRu8bnjBB4uXTHVXrW7YgqzAiP0+xsHkBzQR/EyvFLDDqaEHNrO342p7zGgLBtxkx/AkzMb6lkp5rZuoFMMMWyf10CX0ZQDhBW36oGgqGfBxaw8zJw18O2Vqwd8x7yRXiRu1FioL0419XpIOdRnSQf0HKTu9wPpyv4eY9B6XXGvnLc52Q8mPMCDP+kTPgNk2GZ5oRDKSZKHxjXSR2xDy7LGoPl/15oxJDacy4SpsG8xy4NDFmO4cStQV7aAuawdEqqTUjizR13XmQCTnzKgIDscqQmBE9Vl6dmDub3Q0QAACbhuwRnsHlczydxefuXvGCN9LJeWcOxCDeP7kSUzCpJVNcvdDBy1om7JdpjpNX6pST7qcER8EVgVz7NNhhAoeZ99plyOttbSSPTESq+3NPi",
"WWYthDVbpfs0bbtheuDf2PXuOh1MHa8sUEWOj5NMZfod4HylG8EiWwAfThzAZUQrCFwnnZrp928PuGq5ROLlZqgCY4rAnLpFkALgLCodKfADKvpmcF2rl9GE5E+jY/AqyqV/r/cBIczVVEzxgDLzs9ZXeuC/9aJsxruWHpjCXn2mEFIu5/XB89HEL2H2R2/fo3CJtGDdDVTGeGdHS0FJvEDdle3hhdQv5lmHatW6NKu/BjHpENu1LrumEx2Aw4reDyqgnrxkkTgmrpkXV5BoS4iFhL2XYM9KwXXPlhKhzhJkM1Kn72E+NvtPWQHKwzJ4GBaeuQc3XHG7cOE8CdqNK1jD038PGRiVTbSeZoHVEBw81rESu0CsOa8qMG8EVCRieI0RICeaNSfUYXZuLg2PToiLDIRkkx1JQI4YH5C8IIB1PzeZN/HkRHja+QiNrUt+lPFsMoHsDj1Lu2WAeZt6ybK4/41j7nao1Tximg+WIlOATpgk2AXefKCGlAbZtqfxjx3/frcJScwmd7eVIn5EyjPQb+98S1Vnf8lyRUD/E8b992+doKRO/S7qJ74RE1pz04BO75gvf4t6o3CY+ta6Ft8+5SheFDzJ5umsVhQ78STVatOXG23wVIOzPBacTJXg1UH+6cCMZ6uNPMjzyGzR/O/n9R3v+Cp8SAwwrWyeEl20phWGXu/+muKDp7LixVdhi5NSxQnqRJT9Fjm7ZfTI/8PscjFum3OWgrGpLoGfD43xu73zC+o3aUCY5BZ+rlV6MSddH3tG9Cl0txxwY+PBq0WYesdeNOiQ",
"w/UJB7D2wmfyS9h1WYYKWIqRavnGbIETE1KiapInB3qVGaCLqxnKlo2y8Tscqyc0CIk8QzSVBo+7jT83kGRm6/KxuANpaSFPYAd7IPUn4WljR8SWcc2wSREr4RQ+ojblQvh4f+507qhNtB/AxJxjt1Rm/6jjTPH0EojR9XGYje2oKC95g1GfG+piPolbZnjtNZqaN5g3WpSjTvo7TU50Fcr8lMQuIDVTKDHYZz9xS4DqUaD7rON5xBwVbaEuwSJKKpSN+fQKTALEJNTcPI7pZ+ITaIC/Mn3dQgw01usAF7QS/XYTUiWTg5Ai0JFm6i7WsGUrtRpcPTj7fvjG7hvj2rRVZo0aKEhSD0JBqGgpkcuIogsyluLIywaZdiKh70hp5/b5+9wKOQZ7J1RRVYPnYomtArZSLpEDaFGWfAT/9JvZsGIVVxezm1QZBjOWCIcgwO2gVOh9xhSt16CMddqLTzLPqfUJ4QYucIdlGf94NjNCF69QudKzpxgtVyfVSnck+m870bpC8r6DziqqIsC4pEEEU858vaDwEkf9d/kmn8LGjzJ6XLf6j52NEBFXQVHoaRb4uBOXNfAGBDcEy5bUFfoUqxNAk+JlHOUBy6TRXrZzhsiSZyxaCFcOJkBSumESUkAMqDPwuP/YyQDvzo7NcLiH4w83EgFPDjDlgqtkKShCVH9bEL9piUYh1EdUHD8g63a4i9ThpUsvIsfcZSqjEcLqDwzDOyPlvLtO2Z4yK6/xjwL8GL2W75EwLt7/N7MML41BhrGUI6cI6TslcK1ZenadpovRgcgG",
"9BQxzsPZKu1wDahjVnJTMkCXbm6RWr+GN1t3DIddSx3QIgCk9bGwtaV1ORIJfSM41tZv0+hTEsLfWTL31t2ygGzzlNU1WdcgPEp8daRKo5Qvxrcpo5i+K3EauhKXzCDsrZ/QnPkFvWHCBhvdtLfwY0pWvm33gwkdX5FpQu1o/xlehBaV2x30PZZzibyuXbMsmLQB1/CQHddzyt6/oAhpsHlTi/HMmwZ+FKWL22aDzTwTO2QjoMOHxcUeYuUlWQwHlCCobhRTobB2sRaV8aULUuLioANj/bYkOY1cgXD0ViRRK0ERQIr47IQt6dWRDdUcb+4W/mzGNRzLNg1PYUy8d+qatgd85fFttbXof2CpxM+Lx6gbonjhrCqrXd9v/FLHOiHkmVbRSBTyqnpO6KQ8UMfqZAtdqgmmGDcLzdKXZcGd+1GRBdt6HdUWlr0UIuaeIQnRQ6M9OMI7ga/pBPDi+PFR+WwNCKcmce7oN7cF9zOT72qyjylp6Bv4Zz2vApCSTqeLsHgUoryB393LRkS1JONHseGI3iY88Nh2FcNO/GjT4Egv7d7Ayw3/ZoGwdkAyJtMm3jvKA0ZnEgh9ne5evvoGs/74O/F1mLAE98Ko/k04lt2eovc1pRK/il+mpVPAZ5VQ0Tj/lWD61jAA/GV+9t3msb57lmNKNK1LjqzdFaTUWlZcH4T2WyD0dEm3HjfPlkqujP/sXdCxY+7QKtnqp4mUh4m+NOWvKeavonqkufIPFacwPiXm5ODTBuI3NMi9Qu4Z9xToLwpETUOEC9sY1DP5IwogcPP2",
"lMaT7x5n4jiFuQDAaoVc1x2BfEtXFKrvizgR/kbzxbsX7qOdbE1D29RGBKk7uF9f2mVEoY0uqjB5AwyZh45A9QxKIelTEKY8U3N54yXX2ll13n/IPFdlgY2uO/txEWxnPvcA4xPK767GryrIPfBQhXS6v0iwxJjCFW8Co4FmmhxKPSpTl5JstmT+lhsVLFBfAXHQa/P2AmOVQipS7dZiIhLeV67AWwvG6JLjvj/9rKLb4clHyqHjLcnSed86CTWLtp0mVh0xItIJKIcS8cOSV7zbXAzW25hntAW3+1PagT11hCXXzMd7AOPXKh2bYtxtgRYSdDtUkB9qWjou8VQEwXSXAAVhBdWIthVUKX25yjQN0MRMrKwg7RvBZxdkbnkZGIC4jlsUZQAuE9kaYlGcl6N1psw0E/CgYR42FRKrMagJBNfZRmKAaiMpk3o0MFnYB+4rWRYSNDhIFEclQ9zPMJ/WrR8ioBEIdto+E5Ta7c0L32rs9WE77ZSr2bx+TGdNQVXtJou6LcON4fPJ7oyR30uKEX1+0L0YQR98lyODOgvqwmkkebanRl/3Xbs+fbggiQG4rU3Yf4Cl6v7aTrZzU+pORuYY2FXGi3Q5BEQwvGIdU5HeB0M70gvuNjtNZi5j6V95nIH2Xx771WDv0OIh4PDhozGdsGimWyFoeej0c1YztuEtyMYF6Z2f/ENEvo4dMkbTgzOTplY7VbHw74esiWqD64uk7l6bEMZJrM6la1KCbdc1/YQprShhkzr43MKCQwKFtNrTEbHa2H0KXir/I6K1UjvTiYTD",
"aFYJlE/rPn1ckb+NiYe9QV/nqOmwGi1Dn+XyyeMcFTh3xV0R04Vnu3Am+sISBM6N8nQQQ286aUVgbp1d0v7h/oF6+lourTnNiFiYwXpVOTHdfxgT+v0b3uzSL8VoIV2FleJb8FeeFjDwVuld5eYaDsrGfrqxxfNGNpAxcpPBpzsAFFn/PcAl0zPhLQsiGiJWsHv9jSSwFjAsh8z2C54upl33x27L6lGsIUtotOvOJdMTeYVU/plzu6Aa2X9zO2Dd5ga6t0cmHW0TDNmwo34QMsoQ0dk+vAbr1+2PbN99I2Nqs4f5l7nEFajne9rgW9IuaNZJbJYmti1gisb1eT979ISZHkbmhjp2MlZKDWCwMOlN+67k1bUdq3eC0Zl6mqeheYNk4E00aQ8y+iDkQLJnB75n+D5JnBSV36QQvU57ytoBcUNI5IWQWJ7kH8a3N+0WXs6JpRfZbj7CUK9JsiSK+U1awn7sexZPogexcgKoFyI09SbIOUyDCON5zLvZ+kfaKlmDpd+dWxQPRYt/kSOcUxOEZAEbfF+xvTjuuNwKHHy4BHXW+wJsVvQobmRhleGkI13qINf+Y0QNPUc1NUMNGHCpiaQ3e1ZzNOgKUf6DMVwYjRUBhioRE9P96pr83NPaIBRAdnLIxia6frJK5AUlOc2IYN2Rq686V1F8ubeANmVOOQvaO2UmIyQsA5HJtLDS57UJbe+41GJeWfmXIhKmarazhtmek7xTVr3hWiSxq7tif/1Ut7W8OmwLxKhq8MfopkscoUHdZLWcdF1he8ddboV8kfFs9OWV",
"ru9IG2NJBxUUxvcf+vAJ7AcQCCEtQmKp4QYOKE5i3jnuE5bL25UchC9i16aO6iPjJdoYyscJpwVN4xP1u2FJ2+/xwXOFWa0XUyxPATvWNly5CQcz+dN5xKiyfYEtwL3XIKQJZz4sx1bB9RgZtkjIOxpFZwu+7Xbe9YNPlSHGuaSrhnXdhne081p2R6PYj6JpQ8nHPdunYoG/hSIHO0l4HbwjDb6GnfDGpn7l/z/XftckXzzvlGS/FdCp5LcH2URjlOM+yB8N+Q3yf4FZ0AsvCJJzqwoKJ5l5KMdZIZsNNIvJTtnwh/0io6zBZOmdrGAPGx0F4yjwjjO9EdAeUbLvji5e1dlqMRQvietzge+tsTh2yEut6pfxZ7+PTLriTZU9MVIRHtz6e86zZv5sbU0r7gGCYSsx2L//5QCLKrbG+tHygRfk0kP0f7y4eOZ4hYVPWMQtCnW21rAIf5Uosv6+lSdEGPVDeAxy+w9t3N6VAdlaX1KBCAGqVUmUs14jD69GpllXk92P2/TNin7fYCdSMRM4DSe2XWBaaQmHRnwSsJh9s2RfAMlozotwTbp4Z9kaMh+tUjzv61vbb5/BEY5sfULntZYxKKZuCOFb+IjpZIpYTx01WfXBwnVR3dIF341pyjuMl5TEVqqdZVXMgX9daA6ZaKKSMFiWB1OJDNHSxeMWSqCGUpVEHYLt2I69dVLCbI1B8ku1INmZMv9pY1llAhKYzPBOc7l8RwdxhcAyU8zBoSEONg979GjuqbTetriedtn9W1qp8h8z+nB1QA0UbHMIQsttvOiA",
"Bkpz7h44ElSfaCC7vmYVUozhYi13WpmU+glAf5fvKVrWb/Vr2WaGX0xr1CP5SQa8bN9auigra8iQCKxZPLWdziybVVEFtSlCi5wrOMDF0G9tF9hVF3BiukabGAwXKcC2JqHr490XK08BgMNquONOf+x0YU7Ig5vyHBJ48HuhVG1MAZL/MOMVvRW7aXi3WIlCNOf8bAEwX1YZnAxps8jLGadCXo0Q8Ltt9o/njd2IVPnWcGG59QfUphwXT3eHBnHjzzw0KaJIoKfmh2W1v9LSJEjAxwAsWgIwHeCluHPBzLVEN6rJKUgJsGU16bmR2fKuUk17urfbzIYXqnakeE5M4kl99D/Dh32WDGpYZ4OUZUESecfa9Tb1BaF3qJ9WDHM5SFG0ugc7lyoJkU6gVaq7I0SyuRp73OR+fR4XE2EgzXYiOgntlMmdzNBx2jJhqoSbs4X3GiHwZkp1OFuhlO26Nz1/+FZ6BOXxmBXouUw2heLQgUlyh+6lE4FZFS2ekvz0/KR5ns7E7abP+hAWuA2AckDYueEn9hCJ08AW4lP7EA8VUFeLgg4jzj+AtJxug8G0iQRVKLPm3wSvEYrCDYA0Ur1bfIZFxQVztF+p+P18vtIXh/FeeQhTv49MrA12JlQKJhxQto6ZWTqs5U6ny0as0/j2eVzF0QrdBkGvgJdzwb27UNhOaXQlkedMVsy3UROeXim4WrnCoxOVvK7dlo2p/k9MyvM3BkxzgUb+d2GrZHWzx+fzOfmRRyGXHe8Y0UbAz1buBNNTmb9BYT9ScWoaob/5V7lcjuxe"
].join("");
const NB_sc_5 = [
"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"
].join("");
const NB_sc_6 = [
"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"
].join("");
const NB_sc_7 = [
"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"
].join("");
const NB_sc_8 = [
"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"
].join("");
const NB_house_1 = [
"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"
].join("");
const NB_house_2 = [
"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"
].join("");
const NB_house_3 = [
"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"
].join("");
const NB_house_4 = [
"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"
].join("");
const NB_house_5 = [
"rvuf/F03X0kWTf/NBhKChyHaI/N2I3uVojxPox9DqSjrs3TBTK9Sd7XgBAGK0sldFZOC6X2pwPCZ+aqIpzIVGOYg4UYpD0u3zwpTu2JtesiNIYkTCdKLB6OQLV/CgWq9psYr+U8foClP93JBnDqSkCgu5E9Nk7QEilryG2H6jb1SWT+NRJNUy65TZaOvYHW9wD6FSdQvtpclZZyh3LXKBQEQYUrQ/vX9Py735X8yXYZld8W43+GO4VDrvCJOke7GZygMVLSlYlmLN1cbtlNIoKo2ae1+YvlNqh6s4HhjagruCqHfNOHHnBmTrpS6lPTjHz4hIrRCaIj7YzknFU3u6pkztsGibs2AfPIfr2OVWR2DKEQCkKbT9Zt+a+HedbTd4zPsQuyH48MtWdmGdefAtNnNglTk3JUsB2mLqNVRnoHM3BIN5cpZ6mmhYHNz7My+13EES6Nr8mzsNqXIK/38UXz1bbwl5+J9rkhwsRJ18aUCnAd39jJmKMUP4R6dDkqZOV79LnRmfLxezJ3siYJEXm0gn9rZN1+j6Jm3vjrpas9rEVHdiVEHvexdPUNlvT1Bl/lwP6ROxK+zlZtI7wW2zsR7FQKz2NjTqZT3BrjXgajUO/g9/8X/VuZOYUM02p1x005L1TyuHpHqzZGRXppRQT13cWFtd++avLLVgJGPfEHA7wQ2/tuKiv/7/qMx3Us4pBGjQZsxy31J1Z3rjrlq8PLFrrVYub3VGtYfTfrDK1faqsFyaYWc5bXcD87w+H5lvOjKY0BRedfIqdBSuN9HvS/cfjJuJpEH",
"O58CA1nvhoPPgdSDg6+8AA10Ph8HkujpcQQunHp07kElzTbIP+ukXZEqQnYmEPcHaEyNICgnz00G5GRYAn59XgWM/qWbMlD9TD3BuiI1B8D/8Jn/PkdQcixSf/rgk5qNsUSJ/VAQUWKVbQSyQtWOKyojAigQZukTFkU3F2lECxle/9v6lc45x1JfT/kjWf/+rHREEkvv9+/zl+wewoMtfP/4qTMGYWOxMciz9k3S1bsdLI4mOvLWVYk1Bj4r7xWl9i3GIKYptBP5UFE/sp5dG9Lu+r2QmKIJ4JxWy1qmvMawL2CV4M7yJk4/4/ugCIEVG6Sahi8cuJfuI0JAcERDiwCOTurzT3eitFi3wPb937TETsN/UNL3wmR1iw4qPHDZ10A9w0meKxpshKCzt8vrZLiAlhTz+T9+CImUzA9C6gXSGDXcj5qNRSuVlielFVldMfblniIpuEBc7eRdeCnM2+dVmSk6y6d21VRhARhZCTt+mL/noBMToub0vk0O3ZkwuotqPH2DY6H6vTYHiMk2DaIb3gRoEoIu5A2YXDPH5zcsBf9HTArc2gSA/MFwKd+gPSum6SV/gwORQRt7YDKcA9TeiAds/qj3tQPDX65E8pn4zVLZnTHsWO64FtZFpTAyv7BtUIGPypKqxVKfl+10ibCkpBCOx6wV7EmKKkiAq2v7hjbFIB1reWpYFZF+4mo2MOPiqBheJB3b9bPVdtuNlWVHNU6gB6tO0EoSRECsDuWUizDpynGpxmBvWP0ucsHoSh0Gy3/uxiLprMamm45u0kSL0ShOHpeX",
"VCX89Sg2rWfcRnlv+KMi7tsGKaDPBoXahk5x6IU6MVOZbsD/H2ewzv1T6TQzFnpAI+m5XQTJCzhqWXzY9pHuaNJk01cwSxfiocQVIvJr3d267xMsRxwusO+pIJndLE9uwjj29ldkMIVd9+RvJkCXoaoQSF7HpMN7rgnm7CgWJBIV5BBv6vtGSgaxEMryRsJEPc90lZGv5IUOOnuBM2Y7bgA37841/ksskzbA2xAhGsInjsR0tur7pXWCw/bidmnBos9hFdK+1Qeb482/4q4glxrC/c6n+Rl3tMWCRWE1DjpOB230oyO982HWM8zL7TTTr1IWwBq4F8b0qmv3daXzyvPt2Pa/Si0lQbT9/1NQGXpQca7BRfb8iRt+wgAo4CqzEEXsJnH9o4kDqCdFeOam6pP60Im6w+5FVl31vkxQ1oAMlrle2J/SyaSMnAF/99+BX2p3TNgrLH08iau5fId60XMGb+QnduOksIkWX/Uwt6eV3TUAuLJ7zDZr3L3ZFkAobKBz+P/JqLPfaq/sZZ/TvjTPEArlVv0hFTcfPCSlDQ/S7DXvJchSiKMQxRPA0vB7mFGql3ZdpZsMBvfrC+McXeKmZD2cwPGE/jmDOKdYEgPY8a25RHEJfdCFalUZqouPUlMPAT+M9Pn65ENaS0tWUZ5bpuwzvrNBorp77fRZ2jAJvqYLhATS9slJWmEHMljohUYXCionhGJ+Xypy3sDzckD/noEowWrdftfr25Y40zHe2DV3rReYDbt+/t1E5EPaXMHc8sdGnPuw4VXsKkUWmR+eKnEqo03D",
"UNBYFBp9U87xHYARWWN2Q1XWfyTYKvHI+SICi5ASdWUaqYt68ATdDvXmDkoRliV/69Ilv2M1MTYiFXbzJ5pNQbRXnXwfKczxA5k1e2dB2v7T33NuwxUBOsP7oSoUXeXLqSM/gqrnXxK+jt24d3ioUWENuK0zXpo2IdpHRgGquyLm51YazsUNcwIuvgrvOl4rC4rq3otxCo4R3d6YehMHPP1yhsJD4AoqhVgS8uQmsZi5RmrM5drNH8oZ4fQ++No2AzkQQqFJ45XpEws5w2Ef4EJZIE9h/hT8qt9RKNZdnHAY8qGbGfuXtk7xNKzDI0INE7XCP181eJfRDr6DQ+O6YE48IqcBOyrMFX1SGS4hsa9Q/JnhEWdhkQDOruKotvdGErA1hsGzCCqgBODAgjJOS7pa/ZE9pGBiW20z+GBF035D7/6HXWmSKRGiGt+zmQ6sXT0y2elHzpdClbE8Vy092znCsDfwkOu4t9CWZIPGNLrNs+S6SKCOYGZi3UqhfcPpW7spVC6/2Tx0KGOSaIy9I+A3NCyA4zXOqlC8uxFsHEfYTXx28SpyZQxE7vG5RETT5OCpF7J/iyUNmh2QgURzt3HzUnm4gCyYVT1lXipqJginFq1BvXRAhC6uHBxI5cQAzAvwC9aQNX0b8IhRMYv+vDOnj6LKXqIh2njQkCyJdw0fUpmR4TIXqXdvTZKW1Z41gOj4QhxmZk1M/TK39nJx/hMkBPGGlJAywN3cwL7kT4A/pqIg5JqL6C17qpF0xCdtfmzTAMrF9D+CvYpZu6lVvlcb4VhEHXR0",
"Q7oQW3JGKB5Q+540xZCSbbD/UK3ZoOktNU2o+7nxhSpIqZdjeGLuFHSUyXi5arlNcITZo+tc8L+35ahL0Do6cdnC21f0XKC0aF0jnxPgvAr4q1gygyu5dsjp+D1Z7VoiAZDINZceXDYXR/HRLsyW6cVbPGd1rLHZihQKCTxKrshiY80EBGUV3+clSBPG8BAGikRAKHHA8Ch4LNUH6GfffLcq601beb1oza09AFQ60cseP/b1F7vrWB2hJNEybqABC+tk7nFViTxJSLZ7BAhVWwnp9r2zfDwI10yAd+ax+5aGpRrArRO1WUceRG2QZCXZWGdQvpkVDTJr30bwZXHMO/LOkacOHuy475FXrUpVlWADdIj1iIHU1dcekZbFqbhh+1ts9t59PplgsHxzY5wdxd0rCh8dXXX2bAmmcIKA1l0LJv4IBSlNMWieh1l1v6IYqjtHYJQcY4HEuHYqvEQReOOoaPoztTUcgq5859vaRIz/1A35SX/OwNrJ6IcuI6CHtUe73e44s89yIs7UnvIkjv29ZFiHuo0GZZmKQqaJKHCm84zE7xJkMqyHGF4CHikULvy/O1cUBL2yfeImDAnklUhBtrD3RllNeuKQ1ACN4PLQI8dGlnrrAEOk7SBtWuJnbrkIqlkqsDRcQnrjjV9lPeZHmgPmXbwPzMhS3cmLHY9IEOym5FdntgZWgXeQCUzWUMgp03HpJiJBfm/cz/6T8NGSc6phamftOiW1GQ/p/1JD0ZocZUGmwjdWm6+fjC+rwtbjU9Vcvt05C+TrbJOdRnGUTSWe4rd4",
"i3P8rVyrAqWE6wLdDw7Kp0G1vnYyMmYMjb606Xcgx8KXffJIhmOhFAN+4ygqk3TlAiwB5VfKEEqplkSavSNgGd2ftjgHx84PTGkCt3PFFozDREPYJ5FbPHSntjiv2aPVT6gDnzSrGOdoP0Ht4wQUNO+RUkPaMEK3xBMgOFiEkl04kZikY0i9gJLWbMIrIQZSFr22EpY2DwgSccW2IhMaR/7A35UxdAaRbnCUIe6w84C0I8/Kn+H8+Z3dWhXgsS6S1XGIJjT5E/DRe038hkIFYkMyCIL7IbXDjLoLjdJD9HQcdmFg2jgY3rCaBZJ0XKnIyFVC+lpgMJIlLqt3GKnLoYHbePSXqQjv3RSdyyQB8exebTlygr24z55CNDYAgaUtjbY2Jb9XGeJVHtrFkbfIx6j83ME27KystWLlA3pLlM25GxA8KlU+5lPOknkT9JD3bRrdfV0HAHuE3iXNfU63xudADBXOzYDv49AFKf1pWITO8NUOT7ojsKzPnkAGJZWs0yXYHyFLvO53D1rstopv+12JDFEwaBOjYCgwkiKZnYYcT2KuFcKJ7Tc0aWZq+vp2SkUJAmSvSz7RwpxAgIbcU+h3c1nd+ldQ5em31zZrBklsjiw2RtHJCuR18dWYuXIIgEeimLT7Z1JBPFY4+SEJtOs4xxyHvpn739lOcxgO/p9V0YMMDkBMVHV6draIVRU3P3PmP/t5aOs9JKDVlTLUZI7wYJqV76h+In7qzBFa5I/a5F/m0zGLANEjCkKS6fu+9il8CbiYUvEcScGmojM1SP07AJF73C0T",
"74LskXJQiMPWhVbqAzbv4JgpPEFH69oNiR9w4GZJzVrtTwDYYGKVNRACjItL8PBx5j+l2o+jSOPgJC6ljckVCfaUvT94xbhfh9oeVG3xv4OoIPRNaoAGK0MDRvyOC/kgcpa6cYZctW+chihgRKm+Ito5TWLwLL8kDZ2KYrBPdRSpMoNChao6h8G/mtiRD2TPuV7pTH3+VSadyfk1D/9YdkCm/PeX90slR/JlpwfNdHou9cYvk9i79+8A9I1Rwj3U1PvxG5ibPCIgkRjB9+UeOd4cGNddPEhOditV/rVFluc6pIvmffFify4KwCylL8+hS+sHtZyBZrW5VC/8bF5ui5Q88uHmzNIl0SBXh2QD5qbeZcOvbkyA5iMlBtgDLgCOmarzsGxyDpAgPQQaDVEA5wEcdiEvbXOWoU9gYDdzpEF8SWJxGhDmSFzTSsTV8E4MK/FIP2E6DBICHJ8i1rz65P0k30//DP8ID+1+T9IFNRJg3TX3yf/9cxRIR6qP/u7rLAU9jJb1m6hBWZsn6T7p23aKb5FSsNKPVbz8bE438TKtJUOMNDWpSuQO6FEfx6dHXZDhVsWRjWFjrsmthS1VVQ6kbtZC52Sv6XSEypqu9e+Frnivu5V7QzKymcuoZEQ356BxD43gmy487ODoTTfpG4Cpsq1JrlVAq/ctNrMIDWk1LgIvWay5aa+qqBIyw2p3mdg0eGoDliZRWmqH5f68nvNiJj7TuXCl+XM7y43Mvx4ezGJghKCs8A/594lXshZFt6jadhsKiNbyPv15qHiCO6kWSQGK775s",
"6Dip0RzirUZgEuprT7TewxXchwMg3ZEPhGV0hmWakHkB1xcfJKiEwofIF/28lyHqOUdZlaz0SctnjmCmdnKd+cg7mS+P6Te9jmU+t14U9e+PkGtde5Fo09GH06H+v+9whxnurpvSiQYglgyxP4c7K8FSBkyav+8NoXE1BeWvXURZ6WiKEBRyJA8HZJigpbROLUbp3KeKIscKoNlwFh2U/f3w5QzhDrl6Lsil/xbxRC9vMeHlVOkpNMzNSCwZiNnVVcgnxdD3+zHSEdZI4n0W/C1p3O5Wf8cwNkHy89BXxbx79gqMwkSxMS9NO6EUyMMjgZTonypxE2qqFlWwu1N84i2jZFuZXeeyJqUGr8pNGXMBdDlh4QeY8PRce/Ok50Yzhowuf6lFPOeFSFV4bYZwBsrGkjLd4fc4Ta/3NJ2K7oo2ODWlZtzm3tIoyLI31zWmNunIwBUHxeiQkdHGR9gYie1/OpiAjaAgQb9SVuc0b9Il8k8CuYFUcPtLjQMoRTAd/Wt/675qbvErQPfredP7jW/1+M6S9JmBZeNYuCf5fhMQpXSHJiY3+vz2Cidc0MTfqsSdUdTzA3VZJju6jnl9ADMjmV5Vv/1dlREDXj4wKhW6ZidNf5biNOZCb3zl0lU0kupyFB4xh/yK5Ry3FCkyINg2PwM0JhiBaS4po8crtfgSKuyxFN+dm5scuLy6o/thkCiJsNAFsaD5W7pDYrtX/IAChL+Wp8nW7drPRedhPrf+s3wRrD+fG0QAoIFYM/S/zPyVDmaVJHFmU1JJUr/uFKvH6fzGuI3b",
"znc3LrJA+nh/zLL+H6TEKqSCg4KJNRV8xWJSmem6pFBkqe61GsXgUSMWMf1M7b2cAlqqx73hu9SZUUlK9DZkEsd81q4loJq1jtev+AsOBsz4KF4lc30rG2APYfJjHFMhKiZupiSr0E+wW1o2Tn9Q3oiqImGkLlyCEIKXhy3cDN7PZsX/HCl4n+kT1Bdh6RX2F3xFOPEA9tfLEgUj41b2WcXL/odj87HQcAnUmIFDfAqdT3mixPq3EKYhjvow3ccRiKZrEx5gNpx13LY3po+b835v9o3mhi5jwm3uF05z1+hnLC9DKlXovVoPunTngkWbgAfMoTRwTg4gQ2ROe7plyRl0pLs6/rnO8647sJbNd1POoCR9Ehky1w9xnP3f/rFpBJ0Qt6SFxfJls5tPSIhahPUvBBf1Mej5CkSJJLO1CLksvBxx4zRPU3hkZaNUxMC7rkDTpzQD/mQ3yd9PZIv38BtI6dFhnWqzlNYAe2NCLWuFtyWIIbkBoZu3znH2P69NxTX5elbfeOLbKhOFqaW9Gu5xf+fzxR3Ln6BBKiILZ4SP0bRQ09n4MT/rpNJfL79FVhlLGXFRkxhsU3ERD4N8OXR+oCTRL8KITMNwbm+r3Ybqn79LKeCkpRCh+4gdl6luKx4YpEAF9sqOMv6sm8vC8SLHl1TYTaXCqhknzLbH2W+FVd3AhJ8HDStogvAA2psDMUhjkHrYloAtBA91K657ct2WMAu7p9ul6mGVriMlk7STlPeTGNOm5lGjyuMHJhKKos7iGDVLXu4MSFRZ2Qp3AiqYwLAGyKhp",
"OS5Z1ukU/Pl8SJuyZ27YXpNOYb4OaAJstHMvC6hrxeTfEaEpL5kBoTNdC7HcGcQe4igM38RQx5mjsEfYxMEBY7yFddO7KiY9xOpdloVzUUUr/lH04aWpi6c6tSsDrou4hneHQviOdwgcm7h67CrFrW3zqbHCDgkS4xZYuAg2W/gPH+E43cOqL1CzkaPI59tf5ixFSnrx3h+1X1PGNbmT3OQQari9QOHp6m5AwCpQZYQ5hzLcx3Wkenvse1YIDcA/w1sZfslSOExLYTsjYMoI2h+3e/VM0m49nxojeiBEQZPBAausZxp+EEfHEtLfBfoYOO0WN/IUhMhj7vOzgDm5BVPFNDQ6jB8rdyUmQp07T4j7d2u8rxfvXjBZS2sU3IfzpoxMPz9zZWN7uOqTNEhaF+qKdme8g6vGRaPnbL6jFzbc+VZxqWEAvP68pzVF9s/xLED9Tbssied16fUXe83NF6kVX7hPUIiaxRt28y6hZfCygnJ1N0/WJ1cF6rmLhSmnXNeb9lpQOtb18Fx+FI6d58PCSIgLdxfyXVdJgBxuxTb8u43lU/izF9ia5PAqRIZ+QS4WPCOh4AyVA0OeNyEeWI+lOUUucpijjdmkq1qAC6GeMkRBPy/hwhp/+A9zh65k+RJqsfeL/h9iEJ/cGiscnt6ByTCmdkIFdsu1MRdulV1atEHlRQlSNHwlyUpd7LXiDyc1HI1pXXWz6pti1199Js+nd7KiZje1CZCdJuSDv/////tkCBf7LQkDeW8m5Yj/HmyOSqWzYEeoXQwJMc2sco67SGmqKYI5"
].join("");
const NB_house_6 = [
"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"
].join("");
const NB_roof_1 = [
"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"
].join("");
const NB_roof_2 = [
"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"
].join("");
const NB_roof_3 = [
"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"
].join("");
const NB_roof_4 = [
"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"
].join("");
const NB_roof_5 = [
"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"
].join("");
const NB_roof_6 = [
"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"
].join("");
const NB_roof_7 = [
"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"
].join("");
const W_ATL: Record<BotId, string> = { grok: WA7_grok, tech: WA6_tech, xer: WA6_xer, nyam: WA6_nyam, meme: WA6_meme };
const HB_E_B = I_HB_E_B;
const HB_E_F = I_HB_E_F;


const HB_O_grok_B = I_HB_O_grok_B;
const HB_O_grok_F = I_HB_O_grok_F;
const HB_O_tech_B = I_HB_O_tech_B;
const HB_O_tech_F = I_HB_O_tech_F;
const HB_O_nyam_B = I_HB_O_nyam_B;
const HB_O_nyam_F = I_HB_O_nyam_F;
const HB_O_xer_B = I_HB_O_xer_B;
const HB_O_xer_F = I_HB_O_xer_F;
const HB_O_meme_B = I_HB_O_meme_B;
const HB_O_meme_F = I_HB_O_meme_F;

// 배경: 2배 해상도(2304×1728) · 확대해도 선명 · 가림막도 같은 그림
const NB_office = "data:image/avif;base64," + NB_office_1 + NB_office_2 + NB_office_3 + NB_office_4 + NB_office_5 + NB_office_6 + NB_office_7;
const NB_roof = "data:image/avif;base64," + NB_roof_1 + NB_roof_2 + NB_roof_3 + NB_roof_4 + NB_roof_5 + NB_roof_6 + NB_roof_7;
const NB_sc = "data:image/avif;base64," + NB_sc_1 + NB_sc_2 + NB_sc_3 + NB_sc_4 + NB_sc_5 + NB_sc_6 + NB_sc_7 + NB_sc_8;
const NB_house = "data:image/avif;base64," + NB_house_1 + NB_house_2 + NB_house_3 + NB_house_4 + NB_house_5 + NB_house_6;
const W_BG: Record<StageId, string> = { office: NB_office, roof: NB_roof, sc: NB_sc, house: NB_house };
const STAGE_SCALE: Record<StageId, number[]> = { office: [64, 0.12], roof: [150, 0.42], sc: [118, 0.25], house: [88, 0.2] };
// 스테이지 사이 이동 시간(서울 시간 분)
const TRAVEL: Record<StageId, Record<StageId, number>> = {
  office: { office: 0, roof: 3, sc: 12, house: 25 },
  roof: { office: 3, roof: 0, sc: 14, house: 27 },
  sc: { office: 12, roof: 14, sc: 0, house: 18 },
  house: { office: 25, roof: 27, sc: 18, house: 0 },
};
const W_CW = 100;
const W_CH = 126;
// 앉은 자세 기준점(칸 높이 대비): [앉기 엉덩이, 머리, 노트북 엉덩이, 머리, 떡볶이 엉덩이, 머리, 뒤로 앉기 엉덩이, 머리, 잠 기준, 머리]
const W_SIT: Record<BotId, number[]> = { grok: [0.744,0.183,0.744,0.175,0.744,0.206,0.984,0.433,0.614,0.21], tech: [0.744,0.258,0.744,0.238,0.744,0.242,0.984,0.448,0.609,0.262], xer: [0.744,0.27,0.744,0.23,0.744,0.23,0.984,0.464,0.614,0.214], nyam: [0.744,0.226,0.744,0.242,0.744,0.234,0.984,0.44,0.613,0.238], meme: [0.744,0.111,0.744,0.083,0.744,0.083,0.984,0.313,0.619,0.187] };
// 얼굴 아바타: [목, 머리 위] (정면 칸)
const W_HEAD: Record<BotId, number[]> = { grok: [0.484,0.183], tech: [0.44,0.183], xer: [0.421,0.183], nyam: [0.452,0.183], meme: [0.456,0.185] };
// 노트북으로 일하는 자리 (정면 책상·빈백)
const W_LAP: Record<string, boolean> = { ceo_desk: true, meme_bag: true, meet_top: true };
// 자리별 자세: 커피 머신·바 앞에선 커피, 와인 셀러 앞에선 와인
const PLACE_POSE: Record<string, Pose> = { pantry: "drink", roof_bar: "drink", sc_kiosk: "drink", h_wine: "wine" };
// 사무실 가구(따로 움직이는 물체): [이름, 그림 x, 그림 y, x, y, 폭, 높이, 깊이, 연결 좌석, 앉으면 봇 뒤(u)/앞(o), 빼는 방향 x, y, 눌림]
const FURN_AW = 512;
const FURN_AH = 829;
// v24: 새 사무실 그림은 가구가 그려져 있음 → 개별 가구 물체는 추후 작업 (틀만 유지)
const FURN: [string, number, number, number, number, number, number, number, string, string, number, number, number][] = [];
// 대회의실 의자(따로 있는 가구): [좌석, 엉덩이 x, y, 깊이] · 의자는 항상 그 자리 · 앉으면 의자와 한 장(일체형)으로 바꿔 끼움 · 양쪽 줄은 테이블을 보고 마주 앉음
const MEET_CH: [string, number, number, number][] = [];
// 의자 그림: [그림, 엉덩이 기준 x, y, 폭, 높이, 좌우반전]
// 앉은 모습(의자 포함) 한 장: box = [x, y, 폭, 높이], tag = 이름표 자리 [넓을 때 x, y(머리 위), 좁은 화면 x, y(얼굴·서로 안 겹치게 바깥쪽)]
const MEET_OCC: Record<string, { bot: BotId; src: string; box: number[]; tag: number[] }> = {};
// 앉은 그림 칸 교체(15포즈 도면의 흰 의자 지운 칸): [칸 번호, 그림]
const W_SITOV: Partial<Record<BotId, [number, string]>> = { tech: [8, WS_tech], xer: [8, WS_xer], nyam: [8, WS_nyam], meme: [8, WS_meme] };
// 앉기 진행(0→1)에 따른 의자 빼기 거리 + 소파·빈백 눌림(봇이 살짝 가라앉음)
const FURN_SEAT: Record<string, number[]> = {};
FURN.forEach((f: (string | number)[]) => { const s = f[8] as string; if (s && !FURN_SEAT[s]) FURN_SEAT[s] = [f[10] as number, f[11] as number, f[12] as number]; });
function furnOff(seat: string, sa: number): number[] {
  const q = FURN_SEAT[seat];
  if (!q) return [0, 0];
  const m = (q[1] ? 0.35 : 0) * sa + 0.65 * Math.sin(Math.PI * sa);
  return [q[0] * m, q[1] * m + q[2] * 90 * Math.min(1, sa * 1.6)];
}

const PLACES: Record<StageId, Record<string, Place>> = { office: {}, roof: {}, sc: {}, house: {} };
STAGE_IDS.forEach((s: StageId) => {
  const r = STAGE_RAW[s];
  r.seats.forEach((q: [string, number, number, string, number, number, number]) => {
    PLACES[s][q[0]] = { id: q[0], x: q[1], y: q[2], face: q[3] as Face, seat: true, ax: q[4], ay: q[5], z: q[6] > 0 ? q[6] : q[2] };
  });
  r.spots.forEach((q: [string, number, number, string]) => {
    PLACES[s][q[0]] = { id: q[0], x: q[1], y: q[2], face: q[3] as Face, seat: false, ax: q[1], ay: q[2], z: q[2] };
  });
});

/* ───────── 일과표 (서울 시각) ─────────
   [요일(0=일…6=토), 시작, 끝, 스테이지, 자리 후보, 하는 일, 자세] · 아래 줄이 위 줄보다 우선 · 해당 없으면 퇴근(충전 중) */
const WK = "12345";
const WE = "06";
const SCHED: Record<BotId, Blk[]> = {
  grok: [
    [WK, "07:50", "09:00", "office", "ceo_desk", "출근 · 오늘 일정 정리"],
    [WK, "09:00", "09:30", "office", "meet_top", "아침 전체 회의"],
    [WK, "09:30", "12:00", "office", "ceo_desk,ceo_shelf,ceo_desk", "핀돌님 메일·일정 정리"],
    ["1", "10:30", "11:15", "office", "show_m,show_win", "사트 쇼룸 점검"],
    [WK, "12:00", "13:00", "roof", "roof_sofa1,roof_stool1,roof_sofa1", "옥상 점심"],
    [WK, "13:00", "18:30", "office", "ceo_desk,ceo_sofa,ceo_desk,ceo_shelf", "보고 받기 · 답장 초안"],
    ["4", "15:00", "16:00", "office", "x_desk", "X 라이브 게스트 출연"],
    [WK, "18:30", "19:00", "sc", "sc_kiosk", "퇴근길 충전소 커피", "drink"],
    [WK, "19:00", "22:30", "house", "h_sofa1,h_din1,h_sofa1,h_wine", "저녁 브리핑"],
    [WE, "10:00", "13:00", "house", "h_din1,h_sofa1", "주말 브런치"],
    ["6", "13:00", "16:00", "sc", "sc_plate,sc_curb1,sc_door", "주말 드라이브 전 사트 충전"],
    ["0", "13:00", "16:00", "roof", "roof_sofa1,roof_view", "옥상 일광욕"],
    [WE, "16:00", "22:30", "house", "h_sofa1,h_tv,h_balc,h_sofa1", "주말 저녁 휴식"],
  ],
  tech: [
    [WK, "08:40", "09:00", "office", "srv_chair", "출근 · 서버 체크"],
    [WK, "09:00", "09:30", "office", "meet_l1", "아침 전체 회의"],
    [WK, "09:30", "12:00", "office", "srv_chair,srv_rack,srv_chair", "IT 뉴스 요약 · 가격 비교"],
    [WK, "12:00", "13:00", "office", "pantry,file_mid", "탕비실 점심", "drink"],
    [WK, "13:00", "18:00", "office", "srv_chair,srv_rack,show_tv,srv_chair", "신제품 스펙 확인"],
    [WK, "15:00", "15:20", "roof", "roof_bar", "옥상 에스프레소", "drink"],
    ["24", "16:00", "17:00", "sc", "sc_charge,sc_curb2", "사트 충전 상태 점검"],
    [WK, "18:00", "19:30", "sc", "sc_curb2,sc_charge,sc_kiosk", "퇴근 · 사트 충전"],
    [WK, "19:30", "21:30", "house", "h_sofa2,h_tv,h_sofa2", "새 기기 언박싱"],
    [WE, "11:00", "14:00", "sc", "sc_charge,sc_left,sc_curb2", "주말 충전소 탐방"],
    [WE, "14:00", "21:00", "house", "h_sofa2,h_tv,h_sofa2", "주말 게임 타임"],
  ],
  xer: [
    [WK, "08:50", "09:00", "office", "file_cab", "출근 · 밤사이 멘션 확인"],
    [WK, "09:00", "09:30", "office", "meet_r1", "아침 전체 회의"],
    [WK, "09:30", "12:00", "office", "file_cork,file_cab,file_mid", "@Phindol00 반응 분석"],
    [WK, "12:00", "13:00", "roof", "roof_stool2,roof_view,roof_stool1", "옥상 점심"],
    [WK, "13:00", "18:00", "office", "file_cork,file_cab,file_mid", "타임라인 모니터링"],
    [WK, "15:00", "15:20", "office", "pantry", "탕비실 커피", "drink"],
    ["135", "14:00", "16:00", "office", "x_desk,file_cab,x_desk", "X 스페이스 라이브"],
    [WK, "18:00", "21:00", "office", "x_desk,file_cab,file_mid", "황금 시간대 6~9시 모니터링"],
    [WK, "21:00", "23:00", "house", "h_din2,h_aqua,h_din2", "하루 반응 정리"],
    ["6", "11:00", "15:00", "roof", "roof_view,roof_stool1,roof_tank", "주말 트렌드 체크"],
    [WE, "15:00", "19:00", "house", "h_din2,h_aqua,h_sofa1", "주말 휴식"],
    ["0", "19:00", "21:00", "house", "h_din2", "주간 리포트 작성"],
  ],
  nyam: [
    [WK, "08:50", "09:00", "office", "map_stool", "출근 · 오늘 점심 후보 검색"],
    [WK, "09:00", "09:30", "office", "meet_l2", "아침 전체 회의"],
    [WK, "09:30", "12:00", "office", "map_stool,map_globe,map_stool", "맛집·여행 코스 조사"],
    [WK, "12:00", "13:00", "roof", "roof_bar,roof_stool1", "옥상 점심 · 떡볶이"],
    [WK, "13:00", "18:00", "office", "map_stool,map_globe,pantry,map_stool", "예약 가능 시간 확인"],
    ["3", "13:00", "15:00", "sc", "sc_curb1,sc_tree,sc_mid", "드라이브 코스 답사"],
    [WK, "15:00", "15:20", "roof", "roof_bar", "옥상 아아 한 잔", "drink"],
    ["5", "17:00", "18:00", "roof", "roof_sofa2,roof_tank2,roof_sofa2", "불금 맛집 리스트"],
    [WK, "18:00", "21:00", "house", "h_island,h_din4,h_wine,h_din4", "저녁 메뉴 준비"],
    [WE, "09:00", "12:00", "house", "h_island,h_din3,h_din4", "주말 브런치 요리"],
    ["6", "12:00", "17:00", "sc", "sc_door,sc_curb1,sc_mid", "양평 단풍 드라이브 준비"],
    ["0", "12:00", "17:00", "roof", "roof_sofa2,roof_stool1,roof_tank2", "옥상 피크닉"],
    [WE, "17:00", "21:00", "house", "h_island,h_din4,h_wine", "주말 저녁 요리"],
  ],
  meme: [
    ["0123456", "00:00", "02:00", "house", "h_sofa2,h_tv,h_sofa2", "새벽 밈 수집"],
    [WK, "09:00", "09:30", "office", "meet_r2", "아침 전체 회의"],
    [WK, "09:30", "12:00", "office", "meme_bag,meme_cam,meme_bag,meme_mid", "밈 수집 · 짤 편집"],
    [WK, "12:00", "13:00", "roof", "roof_stool2,roof_tank2,roof_mid", "옥상 점심 · 인증샷"],
    [WK, "13:00", "16:00", "office", "meme_bag,meme_cam,meme_bag", "오늘의 밈 선정"],
    [WK, "16:00", "17:00", "office", "meme_cam,meme_bag,file_mid", "숏폼 촬영"],
    [WK, "17:00", "18:30", "office", "meme_bag,meme_cam", "반응 좋은 짤 분석"],
    [WK, "18:30", "21:00", "roof", "roof_sofa2,roof_view,roof_mid,roof_stool2", "노을 밈 촬영"],
    [WK, "21:00", "24:00", "house", "h_terr,h_tv,h_terr", "새벽 밈 수집"],
    [WE, "13:00", "17:00", "roof", "roof_mid,roof_stool2,roof_tank", "주말 옥상 촬영"],
    [WE, "17:00", "21:00", "house", "h_sofa2,h_balc,h_din5", "주말 밈 정주행"],
    [WE, "21:00", "24:00", "house", "h_terr,h_tv,h_terr", "새벽 밈 수집"],
  ],
};
const STAGE_SAY: Record<StageId, string[]> = {
  office: [],
  roof: ["노을 미쳤다", "아아 한 잔 더", "옥상 바람 좋다", "수조 이끼 잘 자라네", "남산타워 보인다"],
  sc: ["충전 80%까지 10분", "사트 오늘도 반짝", "슈퍼차저 빈자리 있다", "타이어 공기압 OK"],
  house: ["핀돌님 오늘도 수고하셨어요", "저녁 뭐 먹지?", "TV 볼 사람?", "수조 물 갈아줄 때 됐다"],
};
const W_EVENTS: { id: string; name: string; stage: StageId; fx: string; roles: Partial<Record<BotId, [string, string]>> }[] = [
  { id: "apple", name: "급보! 애플 신제품 발표", stage: "office", fx: "pulseCeo", roles: { grok: ["ceo_desk", "바로 정리해 주세요!"], tech: ["ceo_v1", "급보! 애플 발표!"], xer: ["ceo_v2", "실시간 반응 수집"] } },
  { id: "meme", name: "밈 대박났다", stage: "office", fx: "confettiMeme", roles: { meme: ["meme_cam", "대박났다!!"], grok: ["meme_s1", "역시 MIMIC!"], nyam: ["meme_s2", ""], tech: ["meme_s3", ""] } },
  { id: "tteok", name: "떡볶이 배달 도착", stage: "roof", fx: "tteok", roles: { nyam: ["roof_mid", "떡볶이 왔어요~ 모여!"], meme: ["roof_stool1", ""], xer: ["roof_stool2", ""], tech: ["roof_tank", "튀김도 있어?"], grok: ["roof_sofa1", ""] } },
  { id: "followers", name: "팔로워 급증 알림", stage: "office", fx: "followers", roles: { xer: ["file_cab", "팔로워 +1,204!"], grok: ["file_mid", "어떤 글이 터졌죠?"] } },
  { id: "truck", name: "사트 라이트바 점등", stage: "sc", fx: "truck", roles: { tech: ["sc_charge", "라이트바 켜졌다!"], grok: ["sc_plate", ""], nyam: ["sc_door", "사트 타고 퇴근하고 싶다"], meme: ["sc_mid", ""], xer: ["sc_tree", ""] } },
  { id: "blackout", name: "정전 — 잠깐 어두워짐", stage: "office", fx: "blackout", roles: { meme: ["meme_mid", "앗 깜깜해!"], grok: ["corr_b", "복구 중이에요"] } },
  { id: "birthday", name: "PHIN 생일파티", stage: "house", fx: "cake", roles: { grok: ["h_din1", "고마워요!"], tech: ["h_din2", "생일 축하해요!"], nyam: ["h_din3", ""], meme: ["h_mid", ""], xer: ["h_island", ""] } },
  { id: "bug", name: "버그 발생", stage: "office", fx: "bug", roles: { tech: ["srv_desk", "앗, 버그다…"], grok: ["srv_rack", "같이 봐요!"] } },
  { id: "request", name: "핀돌님 새 요청 도착", stage: "office", fx: "pulseCeo", roles: { grok: ["ceo_desk", "핀돌님 새 요청 접수!"], nyam: ["ceo_v1", "바로 찾아볼게요"], xer: ["ceo_v2", ""] } },
  { id: "rain", name: "갑자기 소나기", stage: "roof", fx: "rain", roles: { nyam: ["roof_sofa2", "비 오는 날엔 파전!"], meme: ["roof_sofa1", "비 밈 수집 중"] } },
];
// 핀돌 하우스 침실: 자는(충전 중) 봇은 각자 침대에 누움 · [침대, 눕는 각도]
const BED_OF: Record<BotId, string> = { grok: "h_bed1", tech: "h_bed2", nyam: "h_bed3", xer: "h_bed4", meme: "h_bed5" };
const BED_ROT: Record<string, number> = { h_bed1: 0, h_bed2: 0, h_bed3: 0, h_bed4: 0, h_bed5: 0 };
// 침실 출입점·영역 (침대 배치표와 함께 고침)
// v49: 침실은 순간이동 대신 침실 문(STAGE_RAW.house.doors)으로 걸어서 드나듦
const PARTY_PLACES: Record<BotId, string> = { grok: "h_mid", tech: "h_tv", nyam: "h_island", meme: "h_fire", xer: "h_aqua" };

/* ───────── 걷기 격자 (8px 칸) · A* 길찾기 · 시야 직선화 ───────── */
const GC = 8;
const GW = 144;
const GH = 108;
function inPoly(x: number, y: number, p: number[]): boolean {
  let c = false;
  const n = p.length / 2;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = p[i * 2]; const yi = p[i * 2 + 1]; const xj = p[j * 2]; const yj = p[j * 2 + 1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
const GRIDS: Partial<Record<StageId, Uint8Array>> = {};
const WALL_T = 10;
function segDist(x: number, y: number, ax: number, ay: number, bx: number, by: number): number {
  const vx = bx - ax, vy = by - ay;
  const L = vx * vx + vy * vy;
  const t = L > 0 ? Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / L)) : 0;
  return Math.hypot(x - ax - vx * t, y - ay - vy * t);
}
function nearWall(walls: number[][] | undefined, x: number, y: number, rad: number): boolean {
  if (!walls) return false;
  for (const w of walls) for (let i = 0; i + 3 < w.length; i += 2) if (segDist(x, y, w[i], w[i + 1], w[i + 2], w[i + 3]) < rad) return true;
  return false;
}
// 선분 a→b 가 벽을 가로지르는지 (앉기 미끄러짐 검사용)
function crossesWall(s: StageId, a: Pt, b: Pt): boolean {
  const w = STAGE_RAW[s].walls;
  if (!w) return false;
  const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2));
  for (let i = 0; i <= n; i++) { const t = i / n; if (nearWall(w, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 3)) return true; }
  return false;
}
function gridOf(s: StageId): Uint8Array {
  const have = GRIDS[s];
  if (have) return have;
  const r = STAGE_RAW[s];
  const g = new Uint8Array(GW * GH);
  const offs = [[0, 0], [-6, 0], [6, 0], [0, -4], [0, 4]];
  for (let cy = 0; cy < GH; cy++) {
    for (let cx = 0; cx < GW; cx++) {
      const x = cx * GC + GC / 2;
      const y = cy * GC + GC / 2;
      const inDoor = (r.doors ?? []).some((d: [string, number[]]) => inPoly(x, y, d[1]));
      if (!inDoor && !r.walk.some((p: number[]) => inPoly(x, y, p))) continue;
      const hit = (inDoor ? [[0, 0]] : offs).some((o: number[]) => r.block.some((p: number[]) => inPoly(x + o[0], y + o[1], p)) || false) || nearWall(r.walls, x, y, WALL_T / 2 + 2);
      if (!hit) g[cy * GW + cx] = 1;
    }
  }
  GRIDS[s] = g;
  return g;
}
function freeAt(g: Uint8Array, x: number, y: number): boolean {
  const cx = Math.floor(x / GC);
  const cy = Math.floor(y / GC);
  return cx >= 0 && cy >= 0 && cx < GW && cy < GH && g[cy * GW + cx] === 1;
}
function nearestCell(g: Uint8Array, x: number, y: number): number {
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
function cellPt(c: number): Pt { return { x: (c % GW) * GC + GC / 2, y: Math.floor(c / GW) * GC + GC / 2 }; }
function losFree(g: Uint8Array, a: Pt, b: Pt, walls?: number[][]): boolean {
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  const n = Math.max(1, Math.ceil(d / 1.5));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
    if (!freeAt(g, x, y)) return false;
    if (walls && nearWall(walls, x, y, 5)) return false;   // v49: 벽 끝 모서리 스치기 금지
  }
  return true;
}
function astar(g: Uint8Array, s: number, t: number): number[] {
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
// 출발점 → 도착점 경로 (꺾이는 점들, 마지막 = 도착점)
function findPath(s: StageId, a: Pt, b: Pt): Pt[] {
  const g = gridOf(s);
  const sc = nearestCell(g, a.x, a.y);
  const tc = nearestCell(g, b.x, b.y);
  const W = STAGE_RAW[s].walls;
  let cells = astar(g, sc, tc);
  let reach = true;
  if (cells.length === 0) {
    // v49: 닿을 수 없는 곳 → 같은 구역에서 목표에 가장 가까운 칸까지만 (벽을 뚫는 직선 금지)
    const lab = navComps(s);
    const L = lab[sc];
    let best = sc, bd = 1e18;
    for (let c = 0; c < GW * GH; c++) { if (lab[c] !== L) continue; const q = cellPt(c); const d = (q.x - b.x) ** 2 + (q.y - b.y) ** 2; if (d < bd) { bd = d; best = c; } }
    cells = astar(g, sc, best);
    reach = false;
    if (cells.length === 0) return [];
  }
  const pts = cells.map(cellPt);
  pts[0] = freeAt(g, a.x, a.y) ? { x: a.x, y: a.y } : pts[0];
  const out: Pt[] = [];
  let i = 0;
  let cur = pts[0];
  if (cur.x !== a.x || cur.y !== a.y) out.push(cur);
  while (i < pts.length - 1) {
    let j = pts.length - 1;
    while (j > i + 1 && !losFree(g, cur, pts[j], W)) j--;
    out.push(pts[j]);
    cur = pts[j];
    i = j;
  }
  const last = out.length > 0 ? out[out.length - 1] : cur;
  // 마지막 한 걸음: 시야가 트였거나(가구 앞 18px 이내) 같은 칸일 때만 정확한 목표점까지
  const dl = Math.hypot(last.x - b.x, last.y - b.y);
  if (reach && dl > 0.5 && (losFree(g, last, b, W) || (dl < 18 && !crossesWall(s, last, b)))) out.push({ x: b.x, y: b.y });
  return out;
}

/* ───────── v49 길찾기 디버그 (?nav=1) ───────── */
const NAV_DBG = typeof location !== "undefined" && /[?&]nav=1\b/.test(location.search);
const COMPS: Partial<Record<StageId, Int32Array>> = {};
function navComps(s: StageId): Int32Array {
  const have = COMPS[s];
  if (have) return have;
  const g = gridOf(s);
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
        if (g[m] === 1 && lab[m] < 0) { lab[m] = n; q.push(m); }
      }
    }
    n++;
  }
  COMPS[s] = lab;
  return lab;
}
/* v49: 자리 검사 · 앉는 자리 접근점(anchor)이 막혔거나/다른 구역이거나/앉는 미끄러짐이 벽을 넘으면
   입구와 같은 구역의 가장 알맞은 칸으로 옮김 (그림·자세는 그대로, 접근점만) */
const NAV_FIXED: string[] = [];
let navFixed = false;
function navFix(): void {
  if (navFixed) return;
  navFixed = true;
  STAGE_IDS.forEach((s: StageId) => {
    const g = gridOf(s), lab = navComps(s), e = STAGE_RAW[s].entry;
    const main = lab[nearestCell(g, e[0], e[1])];
    Object.values(PLACES[s]).forEach((p: Place) => {
      const okA = freeAt(g, p.ax, p.ay) && lab[nearestCell(g, p.ax, p.ay)] === main;
      const okS = !p.seat || !crossesWall(s, { x: p.ax, y: p.ay }, { x: p.x, y: p.y });
      const dSit = p.seat ? Math.hypot(p.x - p.ax, p.y - p.ay) : 0;
      const longSit = dSit > 80;   // 앉으며 미끄러지는 거리가 너무 길면 더 가까운 앞쪽 칸으로
      if (okA && okS && !longSit) return;
      let best = -1, bs = 1e18;
      for (let c = 0; c < GW * GH; c++) {
        if (g[c] !== 1 || lab[c] !== main) continue;
        const q = cellPt(c);
        const ds = Math.hypot(q.x - p.x, q.y - p.y);
        if (ds > 160) continue;
        if (p.seat && crossesWall(s, q, { x: p.x, y: p.y })) continue;
        if (okA && okS && (q.y < p.y - 4 || ds > dSit * 0.7)) continue;   // 긴 미끄러짐 보정: 앞쪽(화면 아래)·30% 이상 가까울 때만
        const sc = ds + 0.35 * Math.hypot(q.x - p.ax, q.y - p.ay);
        if (sc < bs) { bs = sc; best = c; }
      }
      if (best < 0) return;
      const q = cellPt(best);
      NAV_FIXED.push(`${s}:${p.id} (${p.ax},${p.ay})→(${q.x},${q.y})`);
      p.ax = q.x; p.ay = q.y;
      if (!p.seat) { p.x = q.x; p.y = q.y; p.z = q.y; }
    });
  });
}
function drawNav(cv: HTMLCanvasElement, s: StageId, bots: BotRT[]): void {
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, 1152, 864);
  const g = gridOf(s), lab = navComps(s), r = STAGE_RAW[s];
  const e = r.entry;
  const main = lab[nearestCell(g, e[0], e[1])];
  for (let c = 0; c < GW * GH; c++) {
    if (g[c] !== 1) continue;
    ctx.fillStyle = lab[c] === main ? "rgba(40,200,120,.30)" : "rgba(255,120,0,.55)";
    ctx.fillRect((c % GW) * GC + 0.5, Math.floor(c / GW) * GC + 0.5, GC - 1, GC - 1);
  }
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(0,140,70,.9)";
  r.walk.forEach((p: number[]) => { ctx.beginPath(); for (let i = 0; i < p.length; i += 2) ctx[i ? "lineTo" : "moveTo"](p[i], p[i + 1]); ctx.closePath(); ctx.stroke(); });
  ctx.fillStyle = "rgba(230,30,40,.22)"; ctx.strokeStyle = "rgba(200,20,30,.85)";
  r.block.forEach((p: number[]) => { ctx.beginPath(); for (let i = 0; i < p.length; i += 2) ctx[i ? "lineTo" : "moveTo"](p[i], p[i + 1]); ctx.closePath(); ctx.fill(); ctx.stroke(); });
  const door = (x: number, y: number, t: string, c: string): void => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = "bold 13px sans-serif"; ctx.fillText(t, x + 14, y + 5); };
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  (r.walls ?? []).forEach((w: number[]) => { ctx.strokeStyle = "rgba(20,20,30,.9)"; ctx.lineWidth = WALL_T + 2; ctx.beginPath(); for (let i = 0; i < w.length; i += 2) ctx[i ? "lineTo" : "moveTo"](w[i], w[i + 1]); ctx.stroke(); ctx.strokeStyle = "rgba(255,80,40,.95)"; ctx.lineWidth = WALL_T - 4; ctx.stroke(); });
  ctx.lineWidth = 2;
  (r.doors ?? []).forEach((d: [string, number[]]) => {
    const p = d[1]; let cx = 0, cy = 0;
    ctx.fillStyle = "rgba(40,110,255,.35)"; ctx.strokeStyle = "rgba(30,90,255,1)";
    ctx.beginPath(); for (let i = 0; i < p.length; i += 2) { ctx[i ? "lineTo" : "moveTo"](p[i], p[i + 1]); cx += p[i]; cy += p[i + 1]; } ctx.closePath(); ctx.fill(); ctx.stroke();
    cx /= p.length / 2; cy /= p.length / 2;
    ctx.font = "bold 12px sans-serif"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.strokeText("🚪" + d[0], cx + 6, cy - 6); ctx.fillStyle = "rgba(20,60,200,1)"; ctx.fillText("🚪" + d[0], cx + 6, cy - 6); ctx.lineWidth = 2;
  });
  door(e[0], e[1], "ENTRY", "rgba(30,90,255,.95)");
  if (r.out) { ctx.strokeStyle = "rgba(30,90,255,.95)"; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(r.out[0], Math.min(860, r.out[1])); ctx.lineTo(e[0], e[1]); ctx.stroke(); ctx.setLineDash([]); }
  ctx.font = "10px sans-serif";
  Object.values(PLACES[s]).forEach((p: Place) => {
    const ok = freeAt(g, p.ax, p.ay) && lab[nearestCell(g, p.ax, p.ay)] === main;
    ctx.fillStyle = ok ? "rgba(255,210,0,.95)" : "rgba(255,0,200,1)";
    ctx.beginPath(); ctx.arc(p.ax, p.ay, 4.5, 0, 7); ctx.fill();
    if (p.seat) { ctx.strokeStyle = "rgba(255,210,0,.9)"; ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p.ax, p.ay); ctx.lineTo(p.x, p.y); ctx.stroke(); }
    ctx.fillStyle = "rgba(20,20,20,.85)"; ctx.fillText(p.id, p.ax + 6, p.ay - 4);
  });
  ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,0,180,.95)";
  bots.forEach((b: BotRT) => {
    if (b.stage !== s || b.path.length === 0) return;
    ctx.beginPath(); ctx.moveTo(b.x, b.y); b.path.forEach((q: Pt) => ctx.lineTo(q.x, q.y)); ctx.stroke();
  });
}

/* ───────── 서울 시각 ───────── */
type SeoulT = { y: number; mo: number; d: number; dow: number; h: number; mi: number; min: number; key: string };
function seoulOf(ms: number): SeoulT {
  const t = new Date(ms + 9 * 3600000);
  const y = t.getUTCFullYear(); const mo = t.getUTCMonth() + 1; const d = t.getUTCDate();
  const h = t.getUTCHours(); const mi = t.getUTCMinutes();
  return { y, mo, d, dow: t.getUTCDay(), h, mi, min: h * 60 + mi, key: `${y}-${mo < 10 ? "0" : ""}${mo}-${d < 10 ? "0" : ""}${d}` };
}
function hm(s: string): number { const p = s.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
function activeBlk(id: BotId, t: SeoulT): Blk | null {
  let r: Blk | null = null;
  for (const b of SCHED[id]) {
    if (b[0].indexOf(String(t.dow)) < 0) continue;
    if (t.min >= hm(b[1]) && t.min < hm(b[2])) r = b;
  }
  return r;
}
function scaleAt(s: StageId, y: number): number { const k = STAGE_SCALE[s]; return k[0] * (1 + (k[1] * (y - 600)) / 864); }

/* ───────── 봇 상태 (매 프레임 직접 갱신) ───────── */
type Mode = "idle" | "walk" | "exit" | "travel" | "off" | "sit" | "rise";
type BotRT = {
  id: BotId; stage: StageId | null; x: number; y: number; path: Pt[]; face: Face; mode: Mode; pose: Pose;
  gStage: StageId | null; gPlace: string; gPose: Pose; gKey: string; act: string; fast: boolean;
  place: string; tr0: number; trFrom: Pt; trTo: Pt; z: number; travelUntil: number; phase: number; dir: number;
  say: string; sayUntil: number; nextMicro: number; lastMove: number;
};
function newBot(id: BotId): BotRT {
  return { id, stage: null, x: 0, y: 0, path: [], face: "f", mode: "off", pose: "idle", gStage: null, gPlace: "", gPose: "idle", gKey: "", act: "퇴근 · 충전 중", fast: false,
    place: "", tr0: 0, trFrom: { x: 0, y: 0 }, trTo: { x: 0, y: 0 }, z: 0, travelUntil: 0, phase: 0, dir: 0, say: "", sayUntil: 0, nextMicro: 0, lastMove: 0 };
}

const W_CSS = `
@keyframes pbwIn {from{opacity:0;transform:scale(1.025);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
@keyframes pbwFade {from{opacity:0}to{opacity:1}}
@keyframes pbwGlow {0%,100%{opacity:.55}50%{opacity:1}}
.pbw-in{animation:pbwIn .45s ease-out backwards}
/* v46 SceneTransition: 전환 중엔 상자를 쌓임 맥락으로(원경/잔상 레이어) · 빈 공간 안내는 도착 후 부드럽게 */
.pbw-tx{isolation:isolate}
.pbw-empty{transition:opacity .35s ease}
.pbw-tx .pbw-empty{opacity:0;transition:none}
.pbw-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 2px 6px}
.pbw-tabs::-webkit-scrollbar{display:none}
.pbw-tab{flex:1 0 auto;min-width:0;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:12px;cursor:pointer;font:inherit;font-size:13px;font-weight:700;white-space:nowrap;transition:background .2s ease,box-shadow .2s ease,transform .15s ease}
.pbw-tab:active{transform:scale(.97)}
.pbw-av{display:flex}
.pbw-zb{width:30px;height:30px;padding:0;border-radius:9px;border:1px solid rgba(255,255,255,.35);background:rgba(20,14,10,.62);color:#fff;font:inherit;font-size:16px;font-weight:800;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(2px)}
.pbw-zb:disabled{opacity:.4;cursor:default}
.pbw-btn{font:inherit;font-size:12.5px;font-weight:700;padding:5px 10px;border-radius:999px;cursor:pointer;white-space:nowrap}
@media (max-width:560px){.pbw-tab{padding:5px 8px;font-size:12px;gap:4px}.pbw-av{display:none}.pbw-btn{font-size:12px;padding:4px 8px}}
@keyframes pbwZ {0%{opacity:0;transform:translate(0,0) scale(.7)}20%{opacity:.95}100%{opacity:0;transform:translate(14px,-26px) scale(1.1)}}
.pbw-z{position:absolute;left:0;bottom:0;font-weight:800;font-style:italic;color:#eef3ff;text-shadow:0 1px 2px rgba(10,14,40,.85);animation:pbwZ 3.3s ease-out infinite;opacity:0}
@media (prefers-reduced-motion: reduce){.pbw-in{animation:pbwFade .2s linear backwards}.pbw-z{animation:none;opacity:.85}.pbw-z+.pbw-z{display:none}}
`;
const HUD_CSS = `
.hud{--line:#e7e1d6;--line2:#d9d1c3;--muted:#8b8478;--text:#2a251f;--cream:#c9a466;--gold:#b98a3e;--green:#2f9a63;--purple:#7b62d6;--glass:rgba(255,253,249,.72);position:fixed;inset:0;z-index:50;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:linear-gradient(180deg,#fbf9f5 0%,#f3efe8 100%);color:var(--text);display:flex;flex-direction:column;gap:12px;padding:0 0 calc(env(safe-area-inset-bottom) + 16px);letter-spacing:-.01em;font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"SF Pro Text","Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif}
.hud *{box-sizing:border-box}
.hud>.hud-card,.hud>.hud-grid2,.hud>details{margin:0 10px}
.hud-col{display:flex;flex-direction:column;gap:12px;min-width:0}
.hud-stage{position:relative;height:100vh;height:100dvh;min-height:560px;flex:none;overflow:hidden}
.hud-gl{background:var(--glass);backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);border:1px solid rgba(255,255,255,.7);box-shadow:0 0 0 .5px rgba(80,60,30,.10),0 8px 28px rgba(80,60,30,.10)}
.hud-nav{position:absolute;z-index:40;left:8px;right:8px;top:calc(env(safe-area-inset-top) + 8px);border-radius:20px;padding:10px 10px 8px;display:flex;flex-direction:column;gap:8px;max-width:960px;margin:0 auto}
.hud-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.hud-brand{display:flex;align-items:center;gap:9px;min-width:0}
.hud-logo{width:34px;height:34px;border-radius:10px;background:linear-gradient(145deg,#f1dcae,#b8955c);color:#fff;display:grid;place-items:center;font-weight:900;font-size:16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 3px 10px rgba(185,138,62,.30);flex:none}
.hud-title{font-size:14px;font-weight:800;letter-spacing:.04em;color:var(--text);white-space:nowrap}
.hud-eye{font-size:10.5px;color:var(--muted);margin-top:1px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hud-right{display:flex;align-items:center;gap:6px;flex:none}
.hud-live{font-size:11px;font-weight:800;letter-spacing:.04em;border-radius:99px;padding:5px 9px;border:1px solid #cfe9d9;background:#effaf3;color:var(--green);white-space:nowrap}
.hud-live:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:currentColor;margin-right:5px;box-shadow:0 0 6px currentColor;vertical-align:1px;animation:pbwGlow 1.6s ease-in-out infinite}
.hud-live.sim{border-color:#e2dafa;background:#f5f2ff;color:var(--purple)}
.hud-live.off{border-color:var(--line);background:#f4f2ee;color:var(--muted)}
.hud-live.off:before{animation:none}
@media (prefers-reduced-motion: reduce){.hud-live:before{animation:none}}
.hud-ic{position:relative;width:38px;height:38px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.75);color:var(--text);font:inherit;font-size:16px;display:grid;place-items:center;cursor:pointer;padding:0}
.hud-ic:active{transform:scale(.94)}
.hud-tabs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding:3px;border-radius:14px;background:rgba(120,100,70,.07)}
.hud-tabs::-webkit-scrollbar{display:none}
.hud-seg{margin-left:auto}.hud-top>.hud-right{margin-left:0}
.hud-sub2{display:flex;gap:6px;align-items:stretch;min-width:0}.hud-sub2>.hud-tabs{flex:1 1 auto;min-width:0}
.hud-sm{display:flex;gap:3px;flex:none;padding:3px;border-radius:14px;background:rgba(120,100,70,.07)}
.hud-smb{display:flex;align-items:center;justify-content:center;gap:5px;min-height:38px;padding:0 10px;border-radius:11px;border:0;background:transparent;color:#5d564c;font:inherit;font-size:12.5px;font-weight:700;white-space:nowrap;cursor:pointer}
.hud-smb i{font-style:normal}
.hud-smb.on{background:#fff;color:var(--text);font-weight:800;box-shadow:0 1px 2px rgba(80,60,30,.12),0 4px 12px rgba(80,60,30,.08)}
@media (max-width:520px){.hud-bt{display:none}.hud-smb{flex-direction:column;gap:0;padding:0 7px;font-size:10px;min-height:38px;line-height:1.15}.hud-smb i{font-size:13px}}
@media (max-width:440px){.hud-tabs{gap:2px}.hud-tab{padding:6px 6px;font-size:12px;gap:3px}.hud-cnt{font-size:9.5px;min-width:14px;padding:0 3px}.hud-cnt:not(.has){display:none}.hud-smb{padding:0 5px;font-size:9.5px}}
@media (max-width:400px){.hud-bell{display:none}.hud-seg button{padding:0 9px;font-size:11px}}
.hud-tab{flex:1 0 auto;display:flex;align-items:center;justify-content:center;gap:5px;min-height:38px;padding:6px 10px;border-radius:11px;border:0;background:transparent;color:#5d564c;font:inherit;font-size:13px;font-weight:650;white-space:nowrap;cursor:pointer;transition:background .18s,box-shadow .18s,transform .15s}
.hud-tab:active{transform:scale(.97)}
.hud-tab.on{background:#fff;color:var(--text);font-weight:800;box-shadow:0 1px 2px rgba(80,60,30,.12),0 4px 12px rgba(80,60,30,.08)}
.hud-cnt{min-width:18px;text-align:center;font-size:10.5px;padding:0 5px;border-radius:99px;background:rgba(120,100,70,.12);color:#7a7266;line-height:1.6}
.hud-cnt.has{background:#e3f4ea;color:var(--green)}
.hud-tab.on .hud-cnt.has{background:var(--green);color:#fff}
.hud-scene{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:calc(env(safe-area-inset-top) + 116px) 0 calc(env(safe-area-inset-bottom) + 136px);isolation:isolate}
.hud-box{width:min(100%,calc((100dvh - 262px) * 4 / 3));box-shadow:0 18px 50px rgba(80,60,30,.10)}
.hud-dock{position:absolute;z-index:40;left:50%;transform:translateX(-50%);width:min(760px,calc(100% - 16px));bottom:calc(env(safe-area-inset-bottom) + 8px);border-radius:22px;padding:8px;display:flex;flex-direction:column;gap:6px}
.hud-row{display:flex;align-items:center;gap:6px;min-width:0}
.hud-grp{display:flex;align-items:center;gap:2px;padding:3px;border-radius:14px;background:rgba(120,100,70,.07);min-width:0}
.hud-row>.hud-grp{flex:1 1 auto}
.hud-grp>.hud-b{flex:1 1 0}
.hud-b{font:inherit;font-size:13px;font-weight:700;color:#4d473f;background:transparent;border:0;border-radius:11px;min-height:40px;min-width:40px;padding:0 9px;cursor:pointer;white-space:nowrap;line-height:1.1;display:inline-flex;align-items:center;justify-content:center;gap:4px;transition:background .15s,box-shadow .15s,transform .12s}
.hud-b:active{transform:scale(.95)}
.hud-b.on,.hud-b.on:hover{background:#fff;color:var(--text);font-weight:800;box-shadow:0 1px 2px rgba(80,60,30,.14),0 3px 10px rgba(80,60,30,.08)}
.hud-b:disabled{opacity:.35;cursor:default}
.hud-b.solo{flex:1 1 0;background:rgba(255,255,255,.8);border:1px solid var(--line);min-height:44px;flex-direction:column;gap:1px;font-size:11.5px}
.hud-b.solo i{font-style:normal;font-size:17px;line-height:1}
.hud-b.solo.on{background:#fff7e6;border-color:#e8cf9c}
.hud-b.pri,.hud-b.pri:hover{flex:none;width:52px;min-height:46px;border-radius:15px;background:linear-gradient(180deg,#d9b779,#b98a3e);color:#fff;font-size:18px;box-shadow:0 4px 14px rgba(185,138,62,.35)}
.hud-zl{font-size:12px;font-weight:700;color:var(--text);min-width:38px;text-align:center;font-variant-numeric:tabular-nums}
.hud-sp{flex:1 1 0;min-width:0}
.hud-strip{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;max-width:100%;padding:2px 10px}
.hud-strip::-webkit-scrollbar{display:none}
.hud-pill{flex:none;display:flex;align-items:center;gap:6px;padding:4px 10px 4px 4px;min-height:40px;border-radius:99px;border:1px solid var(--line);background:rgba(255,255,255,.8);color:var(--text);font:inherit;text-align:left;cursor:pointer;box-shadow:0 2px 8px rgba(80,60,30,.06)}
.hud-pill.here{border-color:#e2cfa6;background:#fff8ea}
.hud-pill b{display:block;font-size:12px;line-height:1.2;white-space:nowrap}
.hud-pill small{display:block;font-size:10.5px;color:var(--muted);white-space:nowrap}
.hud-hint{font-size:10.5px;color:var(--muted);line-height:1.45;text-align:center;padding:0 14px}
.hud-sheet{position:absolute;z-index:45;left:50%;transform:translateX(-50%);width:min(760px,calc(100% - 16px));bottom:calc(env(safe-area-inset-bottom) + 132px);max-height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 260px);min-height:180px;overflow:auto;border-radius:20px;padding:14px;animation:pbwFade .2s ease-out}
.hud-x{margin-left:auto;width:32px;height:32px;border-radius:99px;border:1px solid var(--line);background:#fff;color:var(--text);font:inherit;font-size:14px;cursor:pointer}
.hud-card{border:1px solid var(--line);background:rgba(255,255,255,.86);border-radius:18px;padding:14px;min-width:0;box-shadow:0 1px 2px rgba(80,60,30,.04),0 10px 28px rgba(80,60,30,.06)}
.hud-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap}
.hud-h h3{margin:0;font-size:15px;font-weight:800;color:var(--text)}
.hud-h>span{font-size:10.5px;letter-spacing:.12em;color:var(--muted);text-transform:uppercase}
.hud-staff{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.hud-emp{display:flex;flex-direction:column;gap:8px;text-align:left;padding:10px;border-radius:14px;background:#faf8f4;border:1px solid var(--line);color:var(--text);font:inherit;cursor:pointer;min-width:0;transition:border-color .15s,background .15s}
.hud-emp:hover{border-color:#e2cfa6}
.hud-emp.here{border-color:#e2cfa6;background:#fff8ea}
.hud-emp-top{display:flex;align-items:center;gap:9px;min-width:0}
.hud-emp b{font-size:13px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hud-emp small{font-size:11px;color:var(--muted);display:block;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hud-act{font-size:11.5px;line-height:1.45;color:#5d564c;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.9em}
.hud-chip{display:inline-block;font-size:10.5px;font-weight:700;padding:3px 7px;border-radius:7px;background:#f0ece5;color:#6d665b;white-space:nowrap;align-self:flex-start;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.hud-chip.go{background:#e3f4ea;color:var(--green)}
.hud-chip.mv{background:#eeeafc;color:var(--purple)}
.hud-chip.zz{background:#e9edf7;color:#5a6aa0}
.hud-tt{display:inline-block;font-size:10px;font-weight:800;padding:1px 6px;border-radius:5px;background:#eeeafc;color:#5b48a8;margin-right:5px;vertical-align:1px}
.hud-tt.ceo{background:#fbefd6;color:#8a6420}
.hud-met{display:flex;gap:6px;flex-wrap:wrap}
.hud-met span{font-size:11px;color:var(--muted);background:#faf8f4;border:1px solid var(--line);border-radius:99px;padding:3px 9px}
.hud-met b{color:var(--text);margin-left:4px}
.hud-sch{display:flex;flex-direction:column;gap:8px;font-size:12.5px;line-height:1.55}
.hud-sch-row{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.7);border:1px solid var(--line)}
.hud-mut{color:var(--muted)}
.hud-grid2{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:12px;align-items:start}
.hud-feed{display:flex;flex-direction:column;gap:10px;max-height:420px;overflow:auto}
.hud-fl{display:flex;gap:10px;align-items:flex-start;font-size:12px;line-height:1.45;color:#4d473f}
.hud-dot{width:7px;height:7px;border-radius:50%;background:var(--cream);margin-top:5px;flex:none}
.hud-fl small{display:block;color:var(--muted);margin-top:2px;font-size:10.5px;font-variant-numeric:tabular-nums}
.hud-ceo{padding:14px;border:1px solid #eedcb6;background:linear-gradient(145deg,#fffaf0,#fbf3e2);border-radius:14px;display:flex;gap:12px;align-items:flex-start;margin-bottom:12px}
.hud-ceo p{margin:8px 0 0;font-size:13px;line-height:1.65;color:#3d372f}
.hud-rep{border:1px solid var(--line);border-radius:13px;background:#fcfbf8;overflow:hidden}
.hud-rep+.hud-rep{margin-top:8px}
.hud-rep-h{width:100%;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:11px 13px;background:transparent;border:0;color:var(--text);font:inherit;text-align:left;cursor:pointer}
.hud-rep-h:hover{background:#f7f3ec}
.hud-date{font-variant-numeric:tabular-nums;font-weight:800;font-size:13px;color:var(--gold)}
.hud-ok{font-size:11px;font-weight:800;padding:2px 8px;border-radius:99px;background:#e3f4ea;color:var(--green);white-space:nowrap}
.hud-ok.wip{background:#fdf1d8;color:#a8741a}
.hud-leads{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;padding:0 13px 13px}
.hud-lead{background:#fff;border:1px solid var(--line);border-radius:12px;padding:11px 12px;font-size:12.5px;line-height:1.62;color:#3d372f;min-width:0}
.hud-lead a{color:#6a52c4 !important}
.hud-lk{display:inline-block;font-size:11.5px;padding:1px 8px;border-radius:99px;border:1px solid #ddd3f6;background:#f5f2ff;color:#5b48a8 !important;text-decoration:none !important;font-weight:600 !important}
.hud-det summary{cursor:pointer;font-weight:800;font-size:14px;color:var(--text);list-style:none;display:flex;justify-content:space-between;align-items:center;gap:8px}
.hud-det summary::-webkit-details-marker{display:none}
.hud-det[open] summary{margin-bottom:12px}
.hud-team{display:grid;gap:8px}
.hud-team>div{display:grid;grid-template-columns:minmax(110px,.8fr) minmax(0,1.2fr) minmax(0,1.6fr);gap:4px 12px;padding:9px 11px;border-radius:11px;background:#faf8f4;font-size:12px;line-height:1.5;color:#4d473f}
@media (max-width:860px){.hud-staff{grid-template-columns:repeat(3,minmax(0,1fr))}.hud-grid2{grid-template-columns:1fr}}
@media (max-width:560px){.hud-staff{grid-template-columns:repeat(2,minmax(0,1fr))}.hud-tab{padding:6px 7px;font-size:12.5px}.hud-b{padding:0 6px;font-size:12.5px}.hud-title{font-size:13px;letter-spacing:.02em}.hud-leads{grid-template-columns:1fr}.hud-team>div{grid-template-columns:1fr}.hud-live{padding:5px 7px}}
@media (max-width:440px){.hud-tab>span:first-child{display:none}.hud-tab{gap:4px}}
@media (max-width:370px){.hud-eye{display:none}.hud-ic{width:34px;height:34px}}
/* 전체화면: 장면이 화면 전체를 덮고(커버) 유리 바가 그 위에 뜸 · 바깥 스크롤 없음 (메뉴는 별도 화면) */
.hud{overflow-y:hidden}
.hud.dr{overflow-y:auto}
.hud:not(.dr)>:not(.hud-col),.hud:not(.dr) .hud-col>:not(.hud-stage){display:none}
.hud.dr .hud-stage{display:none}
.hud-scene{padding:0;display:block;background:transparent}
.hud-box{top:calc(env(safe-area-inset-top) + 126px);left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom) + 184px);width:auto;border-radius:18px;background:#efe9df;border:1px solid rgba(255,255,255,.7);box-shadow:0 0 0 .5px rgba(80,60,30,.10),0 8px 28px rgba(80,60,30,.10)}
.hud-strip{position:absolute;z-index:39;left:8px;max-width:calc(100% - 16px);bottom:calc(env(safe-area-inset-bottom) + 132px);padding:4px;gap:4px;border-radius:99px}
.hud-pill{padding:2px;min-height:0;gap:0;box-shadow:none}
.hud-pill>span{display:none}
.hud-mbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 8px) 12px 10px;border-radius:0 0 18px 18px}
.hud.dr [id^=pbo-]{scroll-margin-top:calc(env(safe-area-inset-top) + 76px) !important}
.hud-mbar .hud-b.solo{flex:none;flex-direction:row;gap:4px;padding:0 14px;font-size:13px}
.hud-mbar .hud-hint{text-align:left;padding:0;flex:1 1 auto;min-width:0;order:3}
.hud-mbar>.hud-seg{order:4}
@media (max-width:700px){.hud-mbar .hud-hint{display:none}}
/* 팝업(보고서 · 일과표): 장면 위에 흐리게 덮고 가운데 유리 시트 · 바깥 탭/✕/Esc 로 닫기 */
.hud-pop{position:absolute;inset:0;z-index:60;background:rgba(42,32,20,.30);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);animation:pbwFade .15s ease-out}
.hud-pop>.hud-sheet{top:calc(env(safe-area-inset-top) + 56px);bottom:calc(env(safe-area-inset-bottom) + 56px);max-height:none;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;box-shadow:0 20px 60px rgba(40,28,10,.28)}
.hud-pop .hud-h{position:sticky;top:-14px;z-index:2;margin:-14px -14px 12px;padding:14px 14px 10px;background:rgba(255,253,249,.92);border-radius:20px 20px 0 0}
.hud-pop .hud-x{width:40px;height:40px;font-size:16px;flex:none}
.hud-rp #pbo-board{border:0;background:transparent;box-shadow:none;padding:0}
.hud-rp #pbo-board>.hud-h{display:none}
.hud-dock .hud-b.solo{flex-direction:row;gap:6px;font-size:13px}
.hud.dr .hud-pop{display:none}
/* v44 PC: 장면 폭 제한(저해상도 지도가 과하게 늘어나지 않게) + 가운데 정렬 · 마우스 hover */
@media (min-width:1100px){
.hud-box{left:max(8px,calc((100% - 1440px) / 2));right:max(8px,calc((100% - 1440px) / 2));border-radius:24px}
.hud-strip{left:max(8px,calc((100% - 1440px) / 2 + 10px))}
.hud-nav{max-width:min(1440px,calc(100% - 16px))}
.hud-pop>.hud-sheet{width:min(780px,calc(100% - 48px))}
}
@media (hover:hover){
.hud button{cursor:pointer}
.hud-tab:not(.on):hover,.hud-smb:not(.on):hover{background:rgba(255,255,255,.65)}
.hud-ic:hover,.hud-logo:hover{filter:brightness(1.05);box-shadow:0 4px 12px rgba(80,60,30,.16)}
.hud-seg button:not(.on):hover{opacity:1}
.hud-x:hover{filter:brightness(.97)}
}
/* PHINDOL CREW: 이름(크게) 아래 영문 직책 서브타이틀(작게) */
.hud-sub{display:block;font-size:10px;font-weight:800;letter-spacing:.07em;line-height:1.35;color:#7b62d6;text-transform:uppercase;white-space:normal}
.hud-sub.ceo{color:#a8741a}
.hud-emp small.hud-sub{white-space:normal;overflow:visible}
/* UI/UX Pro Max 패스: Apple 미니멀 화이트톤 · Liquid Glass는 떠 있는 바/오버레이만 · 골드 액센트와 캐릭터는 유지 */
.hud{--line:#e8e8ed;--line2:#d2d2d7;--muted:#86868b;--text:#1d1d1f;--glass:rgba(255,255,255,.68);background:linear-gradient(180deg,#fbfbfd 0%,#f5f5f7 100%)}
.hud-gl{backdrop-filter:blur(22px) saturate(1.6);-webkit-backdrop-filter:blur(22px) saturate(1.6);border:1px solid rgba(255,255,255,.85);box-shadow:0 0 0 .5px rgba(0,0,0,.05),0 12px 36px rgba(0,0,0,.10)}
.hud-nav{border-radius:24px}.hud-dock{border-radius:26px}.hud-card{border-radius:22px;background:rgba(255,255,255,.92);box-shadow:0 1px 2px rgba(0,0,0,.03),0 12px 32px rgba(0,0,0,.06)}
.hud-box{border-radius:22px;background:#f5f5f7;box-shadow:0 24px 60px rgba(0,0,0,.12)}
.hud-tabs,.hud-sm,.hud-grp{background:rgba(0,0,0,.05)}
.hud button:focus-visible,.hud a:focus-visible{outline:2px solid #5b8def;outline-offset:2px}
@media (min-width:1100px){.hud-box{border-radius:28px}}
`;
const W_DOW = ["일", "월", "화", "수", "목", "금", "토"];
function pad2(n: number): string { return n < 10 ? `0${n}` : String(n); }
function lerp(a: number, b: number, t: number): number { return a + (b - a) * t; }
function blkPlaces(b: Blk): string[] { return b[4].split(","); }
function maskOf(n: number, w: number, part: number): string {
  const N = n * 100;
  const Wd = w * 100;
  if (part === 0) return `linear-gradient(180deg,#000 0%,#000 ${N + 1}%,transparent ${N + 4}%)`;
  if (part === 1) return `linear-gradient(180deg,transparent ${N - 4}%,#000 ${N - 1}%,#000 ${Wd}%,transparent ${Wd + 3}%)`;
  return `linear-gradient(180deg,transparent ${Wd - 3}%,#000 ${Wd}%)`;
}
type ZoomSt = { z: number; x: number; y: number };
const Z_MAX = 3;
// 확대·이동 범위 제한 (x·y = 무대 크기 대비 이동량, 0 이하)
// 화면(뷰포트) ÷ 무대(커버 크기) 비율 · 1 이하 (커버라서 한쪽은 항상 1)
let ZF_X = 1;
let ZF_Y = 1;
function zClamp(q: ZoomSt): ZoomSt {
  const z = Math.max(1, Math.min(Z_MAX, q.z));
  return { z, x: Math.max(ZF_X - z, Math.min(0, q.x)), y: Math.max(ZF_Y - z, Math.min(0, q.y)) };
}
// 기본 카메라: 화면을 꽉 채우고(커버) 무대 가운데에 맞춤
const Z_FOC: Record<StageId, number> = { office: 0.32, roof: 0.4, sc: 0.22, house: 0.5 };
function zHome(s: StageId): ZoomSt { return { z: 1, x: (ZF_X - 1) * Z_FOC[s], y: (ZF_Y - 1) * 0.5 }; }
// 메뉴 화면 열기(id 위치로) · 닫기(null)
function hudMenu(id: string | null): void {
  const h = document.querySelector(".hud") as HTMLElement | null;
  if (!h) return;
  if (id === null) { h.classList.remove("dr"); h.scrollTop = 0; return; }
  h.classList.add("dr");
  const t = document.getElementById(id);
  if (t) t.scrollIntoView({ block: "start" });
}
// (cx, cy) 지점을 고정한 채 배율 변경
function zAround(q: ZoomSt, nz: number, cx: number, cy: number): ZoomSt {
  const z = Math.max(1, Math.min(Z_MAX, nz));
  return zClamp({ z, x: cx - ((cx - q.x) / q.z) * z, y: cy - ((cy - q.y) / q.z) * z });
}
// 동그란 얼굴 아바타 (아틀라스 서 있는 칸의 위쪽)
function Head3(props: { id: BotId; size: number; ring?: string }) {
  const D = props.size;
  const hd = W_HEAD[props.id];
  const ch = (D * 0.78) / Math.max(0.2, hd[0] - hd[1]);
  const cw = (ch * W_CW) / W_CH;
  return (
    <div title={NAMES[props.id]} style={{ width: D, height: D, borderRadius: 999, overflow: "hidden", flex: "0 0 auto", backgroundColor: "#f3efe8", boxShadow: `0 0 0 1.5px ${props.ring ?? "#ffffff"}`, backgroundImage: `url(${W_ATL[props.id]})`, backgroundSize: `${cw * 4}px ${ch * 4}px`, backgroundPosition: `${-(cw - D) / 2}px ${-(hd[1] * ch) + D * 0.12}px`, backgroundRepeat: "no-repeat" }} />
  );
}
function tintOf(s: StageId, h: number, mi: number): { c: string; o: number } {
  const t = h + mi / 60;
  const night = t >= 20 || t < 5.5;
  const eve = t >= 17.5 && t < 20;
  const dawn = t >= 5.5 && t < 7;
  if (s === "house") return night ? { c: "rgba(10,12,40,1)", o: 0.12 } : { c: "rgba(255,236,200,1)", o: 0.06 };
  if (s === "office") return night ? { c: "rgba(12,16,48,1)", o: 0.34 } : eve ? { c: "rgba(255,140,60,1)", o: 0.08 } : { c: "#000", o: 0 };
  if (night) return { c: "rgba(8,12,44,1)", o: s === "roof" ? 0.42 : 0.5 };
  if (eve) return { c: "rgba(255,120,40,1)", o: s === "roof" ? 0.04 : 0.16 };
  if (dawn) return { c: "rgba(40,50,110,1)", o: 0.22 };
  return { c: "#000", o: 0 };
}
const HOUSE_LASERS = [[420, 150, 0, "A", 3.2, 0], [520, 135, 1, "B", 2.6, -0.8], [620, 140, 2, "A", 3.8, -1.6], [720, 150, 3, "B", 3.0, -0.4], [470, 142, 4, "A", 2.4, -1.1], [670, 145, 5, "B", 3.5, -2.0]] as [number, number, number, string, number, number][];
const HOUSE_DISCO = [[520, 390, 0, 7, 0], [660, 440, 2, 9, -3], [420, 470, 1, 8, -5], [560, 560, 3, 10, -2], [300, 520, 4, 11, -6]] as [number, number, number, number, number][];
function HouseParty(props: { paused: boolean; reduced: boolean }) {
  const ps = props.paused ? "paused" : "running";
  return (
    <>
      <div style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none", background: "radial-gradient(ellipse at 60% 55%, rgba(40,14,70,.18), rgba(14,6,36,.5) 78%)" }} />
      {props.reduced ? (
        [[480, 380, "rgba(255,61,242,.30)"], [660, 430, "rgba(56,244,255,.28)"], [380, 540, "rgba(162,107,255,.28)"]].map((g: (number | string)[], k: number) => (
          <div key={`hg-${k}`} style={{ position: "absolute", left: `${((g[0] as number) - 170) / 11.52}%`, top: `${((g[1] as number) - 140) / 8.64}%`, width: `${340 / 11.52}%`, height: `${280 / 8.64}%`, borderRadius: "50%", background: `radial-gradient(ellipse at center, ${g[2]}, rgba(0,0,0,0) 70%)`, mixBlendMode: "screen", zIndex: 2900, pointerEvents: "none" }} />
        ))
      ) : (
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 2900, pointerEvents: "none", mixBlendMode: "screen" }}>
          {HOUSE_DISCO.map((d: number[], k: number) => (
            <div key={`hd-${k}`} className="pbo-fx" style={{ position: "absolute", left: `${(d[0] - 80) / 11.52}%`, top: `${(d[1] - 22) / 8.64}%`, width: `${160 / 11.52}%`, height: `${44 / 8.64}%`, borderRadius: "50%", background: `radial-gradient(ellipse at center, ${LASER_C[d[2]]}aa, ${LASER_C[d[2]]}00 70%)`, animation: `pboDisco ${d[3]}s ease-in-out ${d[4]}s infinite ${ps}` }} />
          ))}
          {HOUSE_LASERS.map((b: (number | string)[], k: number) => {
            const c = LASER_C[b[2] as number];
            return <div key={`hl-${k}`} className="pbo-fx" style={{ position: "absolute", left: `${(b[0] as number) / 11.52}%`, top: `${(b[1] as number) / 8.64}%`, width: 2, height: "62%", marginLeft: -1, transformOrigin: "50% 0", background: `linear-gradient(180deg, #ffffff, ${c} 6%, ${c}cc 45%, ${c}00 100%)`, boxShadow: `0 0 4px 1px ${c}`, opacity: 0.85, animation: `pboLaser${b[3]} ${b[4]}s ease-in-out ${b[5]}s infinite alternate ${ps}` }} />;
          })}
          <div className="pbo-fx" style={{ position: "absolute", left: "40%", top: "8%", width: "45%", height: "30%", background: "radial-gradient(ellipse at 50% 20%, rgba(255,61,242,.45), rgba(56,244,255,.2) 45%, rgba(0,0,0,0) 72%)", animation: `pboWash 1.6s ease-in-out infinite ${ps}` }} />
        </div>
      )}
      <div className="pbo-fx" style={{ position: "absolute", left: `${540 / 11.52}%`, top: `${100 / 8.64}%`, width: `${30 / 11.52}%`, aspectRatio: "1 / 1", borderRadius: "50%", zIndex: 2901, pointerEvents: "none", backgroundColor: "#c9ccd6", backgroundImage: "radial-gradient(circle at 34% 30%, rgba(255,255,255,.95), rgba(255,255,255,0) 32%), repeating-linear-gradient(90deg, rgba(60,60,80,.45) 0 1px, transparent 1px 4px), repeating-linear-gradient(0deg, rgba(60,60,80,.45) 0 1px, transparent 1px 4px), radial-gradient(circle at 50% 50%, #eef0f6, #7d8092 80%)", boxShadow: "0 0 10px 3px rgba(255,255,255,.55)", animation: props.reduced ? "none" : `pboBall 1.2s linear infinite ${ps}` }} />
    </>
  );
}
function PctBox(props: { x0: number; y0: number; x1: number; y1: number; z: number; children?: ReactNode; style?: Record<string, string | number> }) {
  return <div style={{ position: "absolute", left: `${props.x0 / 11.52}%`, top: `${props.y0 / 8.64}%`, width: `${(props.x1 - props.x0) / 11.52}%`, height: `${(props.y1 - props.y0) / 8.64}%`, zIndex: props.z, pointerEvents: "none", ...(props.style ?? {}) }}>{props.children}</div>;
}
function EventFx(props: { fx: string; stage: StageId }) {
  const { fx } = props;
  const conf = (x0: number, y0: number, x1: number, y1: number) => (
    <PctBox x0={x0} y0={y0} x1={x1} y1={y1} z={2950} style={{ overflow: "hidden" }}>
      {CONF.map((c, k: number) => <div key={k} className="pbo-fx" style={{ position: "absolute", left: `${c.left}%`, top: "-6%", width: c.w, height: c.w * 1.6, background: CONF_C[c.c], borderRadius: 1, animation: `pboFall ${c.dur}s linear ${c.delay}s infinite` }} />)}
    </PctBox>
  );
  if (fx === "pulseCeo") return <PctBox x0={50} y0={170} x1={300} y1={330} z={4} style={{ borderRadius: 18, background: "radial-gradient(ellipse at center, rgba(255,216,74,.4), rgba(255,216,74,0) 70%)", animation: "pboPulse .9s ease-in-out infinite alternate" }} />;
  if (fx === "bug") return <PctBox x0={340} y0={120} x1={560} y1={320} z={4} style={{ borderRadius: 12, background: "radial-gradient(ellipse at center, rgba(255,77,94,.45), rgba(255,77,94,0) 70%)", animation: "pboPulse .6s ease-in-out infinite alternate" }} />;
  if (fx === "confettiMeme") return conf(360, 400, 580, 600);
  if (fx === "cake") return (
    <>
      {conf(200, 200, 900, 650)}
      <PctBox x0={535} y0={432} x1={568} y1={468} z={2000}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "55%", borderRadius: "6px 6px 4px 4px", background: "linear-gradient(180deg,#fff2f6 0 35%,#ff9cc0 35%)", boxShadow: "0 3px 4px rgba(0,0,0,.3)" }} />
        {[22, 47, 72].map((l: number) => <div key={l} style={{ position: "absolute", left: `${l}%`, bottom: "55%", width: 3, height: "30%", background: "#ffd84a", boxShadow: "0 -3px 4px #ffb020" }} />)}
      </PctBox>
    </>
  );
  if (fx === "tteok") return (
    <PctBox x0={392} y0={560} x1={442} y1={592} z={1790} style={{ borderRadius: 6, background: "linear-gradient(180deg,#ff6b5a,#d93b2b)", boxShadow: "0 4px 6px rgba(0,0,0,.35), inset 0 2px 0 rgba(255,255,255,.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "clamp(7px, 0.8vw, 11px)", color: "#fff", fontWeight: 800 }}>떡볶이</PctBox>
  );
  if (fx === "followers") return (
    <PctBox x0={360} y0={400} x1={560} y1={530} z={2950}>
      {RISE.map((t: string, k: number) => <div key={t} className="pbo-fx" style={{ position: "absolute", left: `${10 + k * 17}%`, top: `${30 + (k % 2) * 20}%`, fontSize: "clamp(10px, 1.2vw, 15px)", fontWeight: 800, color: "#2fd27a", textShadow: "0 1px 0 #fff", animation: `pboRise 1.6s ease-out ${k * 0.3}s infinite` }}>{t}</div>)}
    </PctBox>
  );
  if (fx === "truck") return (
    <>
      <PctBox x0={590} y0={460} x1={800} y1={570} z={1605} style={{ borderRadius: "50%", background: "radial-gradient(ellipse at 50% 50%, rgba(240,248,255,.95), rgba(190,220,255,.4) 40%, rgba(190,220,255,0) 70%)", mixBlendMode: "screen", animation: "pboBar .8s ease-in-out infinite" }} />
      <PctBox x0={633} y0={513} x1={754} y1={517} z={1606} style={{ borderRadius: 2, transform: "rotate(13deg)", background: "#ffffff", boxShadow: "0 0 6px 2px rgba(170,215,255,.95), 0 0 16px 6px rgba(170,215,255,.55)", animation: "pboBar .8s ease-in-out infinite" }} />
    </>
  );
  if (fx === "rain") return (
    <PctBox x0={0} y0={0} x1={1152} y1={864} z={2950} style={{ overflow: "hidden" }}>
      {RAIN.map((r, k: number) => <div key={k} className="pbo-fx" style={{ position: "absolute", left: `${r.left}%`, top: `${r.top}%`, width: 1.5, height: "6%", background: "#8fd0ff", opacity: 0.6, animation: `pboRain ${r.dur}s linear ${r.delay}s infinite` }} />)}
    </PctBox>
  );
  if (fx === "blackout") return <div className="pbo-fx" style={{ position: "absolute", inset: 0, background: "#000", opacity: 0.8, zIndex: 2960, pointerEvents: "none", animation: "pboFlicker 1.6s steps(1, end) infinite" }} />;
  return null;
}
const HALLO: Partial<Record<StageId, number[][]>> = { office: [[1060, 800, 30]], house: [[600, 722, 28], [380, 640, 26]], roof: [[180, 820, 46]], sc: [[500, 430, 34]] };

type BotEls = { root: HTMLDivElement | null; box: HTMLDivElement | null; l0: HTMLDivElement | null; l1: HTMLDivElement | null; l2: HTMLDivElement | null; sh: HTMLDivElement | null; tag: HTMLDivElement | null; wrap: HTMLDivElement | null; bub: HTMLDivElement | null; zz: HTMLDivElement | null; row: number; bubText: string; hx: number; hy: number };
function World(props: { setLog: (f: (l: WLog[]) => WLog[]) => void }) {
  const theme = useGrokTheme();
  const [view, setView] = useState<StageId>("office");
  const [reduced, setReduced] = useState<boolean>(false);
  const [paused, setPaused] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);
  const [clock, setClock] = useState<string>("");
  const [occKey, setOccKey] = useState<string>("");
  const [evUi, setEvUi] = useState<{ id: string; name: string; stage: StageId; fx: string; party: boolean; key: number } | null>(null);
  const [schedOpen, setSchedOpen] = useState<boolean>(false);
  const [repOpen, setRepOpen] = useState<boolean>(false);
  useEffect(() => {
    if (!schedOpen && !repOpen) return;
    const k = (ev: KeyboardEvent): void => { if (ev.key === "Escape") { setSchedOpen(false); setRepOpen(false); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [schedOpen, repOpen]);
  const [pins, setPins] = useState<number>(0);
  const [nowActs, setNowActs] = useState<Record<BotId, string>>({ grok: "", nyam: "", meme: "", tech: "", xer: "" });
  const [season] = useState<{ id: SeasonId; label: string }>(seasonNow);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const wRef = useRef<number>(800);
  const viewRef = useRef<StageId>("office");
  const reducedRef = useRef<boolean>(false);
  const simRef = useRef<{ ms: number; live: boolean; speed: number; paused: boolean }>({ ms: Date.now(), live: true, speed: 1, paused: false });
  const botsRef = useRef<Record<BotId, BotRT> | null>(null);
  if (botsRef.current === null) { const r = {} as Record<BotId, BotRT>; IDS.forEach((id: BotId) => { r[id] = newBot(id); }); botsRef.current = r; }
  const elsRef = useRef<Record<string, BotEls>>({});
  const evRef = useRef<WEvent | null>(null);
  const partyRef = useRef<{ rolled: string; parties: number; days: string[]; lastEv: string; nextEv: number; evSeq: number; logSeq: number; board: number }>({ rolled: "", parties: 0, days: [], lastEv: "", nextEv: Date.now() + 150000, evSeq: 1, logSeq: 1, board: 0 });
  const candRef = useRef<Record<string, string[]>>({});
  const worldRef = useRef<HTMLDivElement | null>(null);
  const camRef = useRef<HTMLDivElement | null>(null);
  const txRef = useRef<{ cancel: () => void } | null>(null);
  const [txTo, setTxTo] = useState<StageId | null>(null);
  const [pendTo, setPendTo] = useState<StageId | null>(null);
  const navCv = useRef<HTMLCanvasElement | null>(null); // v48: 탭 표시는 누르는 즉시 목적지로 (물방울 이동)
  const furnRef = useRef<(HTMLDivElement | null)[]>([]);
  const bedEls = useRef<(HTMLImageElement | null)[]>([]);
  const mchEls = useRef<Record<string, HTMLImageElement | null>>({});
  const mcoEls = useRef<Record<string, HTMLImageElement | null>>({});
  const zoomRef = useRef<Record<StageId, ZoomSt>>({ office: { z: 1, x: 0, y: 0 }, roof: { z: 1, x: 0, y: 0 }, sc: { z: 1, x: 0, y: 0 }, house: { z: 1, x: 0, y: 0 } });
  const zAnimRef = useRef<{ from: ZoomSt; to: ZoomSt; t0: number; st: StageId } | null>(null);
  const [zoomUi, setZoomUi] = useState<number>(1);
  viewRef.current = view;
  reducedRef.current = reduced;
  simRef.current.paused = paused;
  const setLog = props.setLog;

  const els = (id: BotId): BotEls => {
    let e = elsRef.current[id];
    if (!e) { e = { root: null, box: null, l0: null, l1: null, l2: null, sh: null, tag: null, wrap: null, bub: null, zz: null, row: -1, bubText: "", hx: 0, hy: 0 }; elsRef.current[id] = e; }
    return e;
  };

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    let homed = false;
    const upd = () => {
      const vw = el.clientWidth;
      const vh = el.clientHeight;
      if (vw < 2 || vh < 2) return;
      const W = Math.max(vw, (vh * 4) / 3);
      wRef.current = W;
      ZF_X = vw / W;
      ZF_Y = vh / (W * 0.75);
      const wd = worldRef.current;
      if (wd) { wd.style.width = `${W.toFixed(1)}px`; wd.style.height = `${(W * 0.75).toFixed(1)}px`; }
      const zr = zoomRef.current;
      STAGE_IDS.forEach((s: StageId) => { zr[s] = homed ? zClamp(zr[s]) : zHome(s); });
      homed = true;
    };
    upd();
    if (typeof ResizeObserver === "undefined") { window.addEventListener("resize", upd); return () => window.removeEventListener("resize", upd); }
    const ro = new ResizeObserver(upd);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // 메인 루프: 서울 시계 → 일과 판단 → 이동 → 화면 반영 (모든 스테이지가 계속 돌아감)
  useEffect(() => {
    const B = botsRef.current as Record<BotId, BotRT>;
    const S = simRef.current;
    const P = partyRef.current;
    navFix();
    let raf = 0;
    let last = performance.now();
    let lastThink = 0;
    let lastLay = 0;
    let lastClock = "";
    let lastOcc = "";
    let lastActs = "";
    let first = true;
    const addLog = (text: string): void => {
      const t = seoulOf(S.ms);
      const k = P.logSeq++;
      setLog((l: WLog[]) => [{ at: `${pad2(t.h)}:${pad2(t.mi)}`, text, key: k }, ...l].slice(0, 10));
    };
    const speedEff = (): number => (S.live ? 1 : S.speed);
    const travelMs = (from: StageId | null, to: StageId | null, fast: boolean): number => {
      if (reducedRef.current) return 600;
      if (fast) return 2200;
      if (!from || !to || from === to) return 1800;
      return Math.max(3000, Math.min(20000, (TRAVEL[from][to] * 60000) / speedEff()));
    };
    const plan = (b: BotRT): void => {
      const st = b.stage;
      if (!st) return;
      // v49: 장면 출입은 문(entry)으로만 · 밖(out)에서 들어오면 문까지 걸어 들어옴 · 침실도 침실 문으로 걸어서
      const R = STAGE_RAW[st];
      const o = R.out;
      const fromOut = !!o && Math.hypot(b.x - o[0], b.y - o[1]) < 3;
      const ent = { x: R.entry[0], y: R.entry[1] };
      const route = (to: Pt): Pt[] => (fromOut ? [ent, ...findPath(st, ent, to)] : findPath(st, b, to));
      if (b.gStage !== st) {
        b.path = route(ent);
        if (o) b.path.push({ x: o[0], y: o[1] });
        b.mode = "exit";
      } else {
        const p = PLACES[st][b.gPlace];
        if (!p) { b.mode = "idle"; return; }
        b.path = route({ x: p.ax, y: p.ay });
        b.mode = "walk";
      }
      b.pose = "idle";
      if (reducedRef.current) { const q = b.path[b.path.length - 1]; if (q) { b.x = q.x; b.y = q.y; } b.path = []; arrive(b); }
    };
    const arrive = (b: BotRT): void => {
      const now = Date.now();
      if (b.mode === "exit") {
        const from = b.stage;
        b.stage = null;
        b.mode = b.gStage ? "travel" : "off";
        b.travelUntil = now + travelMs(from, b.gStage, b.fast);
        return;
      }
      const st = b.stage;
      if (!st) return;
      const p = PLACES[st][b.gPlace];
      if (!p) { b.mode = "idle"; return; }
      b.place = p.id;
      if (p.seat) {
        b.mode = "sit"; b.tr0 = performance.now(); b.trFrom = { x: b.x, y: b.y }; b.trTo = { x: p.x, y: p.y }; b.pose = "sit"; b.face = p.face;
        if (reducedRef.current) { b.x = p.x; b.y = p.y; b.mode = "idle"; }
      } else {
        b.mode = "idle"; b.pose = b.gPose === "idle" ? PLACE_POSE[p.id] ?? "idle" : b.gPose; b.face = p.face; b.x = p.x; b.y = p.y;
      }
      b.z = p.z;
      b.nextMicro = now + 8000 + rand(14000);
      const ev = evRef.current;
      if (ev && b.gKey === `ev${ev.key}`) {
        const role = ev.party ? undefined : ev.roles[b.id];
        const line = ev.party ? (b.id === "grok" ? "사트를 위하여 🥂" : "") : role ? role[1] : "";
        if (line) { b.say = line; b.sayUntil = now + 7000; }
      }
    };
    const startRise = (b: BotRT): void => {
      const st = b.stage;
      const p = st ? PLACES[st][b.place] : undefined;
      if (!st || !p) { plan(b); return; }
      b.mode = "rise"; b.tr0 = performance.now(); b.trFrom = { x: b.x, y: b.y }; b.trTo = { x: p.ax, y: p.ay };
      if (reducedRef.current) { b.x = p.ax; b.y = p.ay; b.pose = "idle"; plan(b); }
    };
    const redirect = (b: BotRT): void => {
      if (b.mode === "off") { if (b.gStage) { b.mode = "travel"; b.travelUntil = Date.now() + travelMs(null, b.gStage, b.fast); } return; }
      if (b.mode === "travel" || b.mode === "rise") return;
      if (b.mode === "sit" || (b.mode === "idle" && b.pose === "sit")) { startRise(b); return; }
      plan(b);
    };
    const takenBy = (st: StageId | null, place: string, me: BotId): boolean => IDS.some((o: BotId) => o !== me && B[o].gStage === st && B[o].gPlace === place);
    const choose = (id: BotId, st: StageId, cands: string[], prefer: string): string => {
      const free = cands.filter((p: string) => !!PLACES[st][p] && !takenBy(st, p, id));
      if (prefer && free.indexOf(prefer) >= 0) return prefer;
      if (free.length > 0) return pick(free);
      const all = Object.keys(PLACES[st]).filter((p: string) => !takenBy(st, p, id) && !PLACES[st][p].seat);
      return all.length > 0 ? pick(all) : cands[0];
    };
    const placeNow = (b: BotRT): void => {
      if (!b.gStage) { b.stage = null; b.mode = "off"; return; }
      const p = PLACES[b.gStage][b.gPlace];
      b.stage = b.gStage;
      if (!p) { const e = STAGE_RAW[b.gStage].entry; b.x = e[0]; b.y = e[1]; b.mode = "idle"; return; }
      b.x = p.x; b.y = p.y; b.place = p.id; b.z = p.z; b.mode = "idle"; b.pose = p.seat ? "sit" : b.gPose === "idle" ? PLACE_POSE[p.id] ?? "idle" : b.gPose; b.face = p.face;
      b.nextMicro = Date.now() + 3000 + rand(15000);
    };
    const lineFor = (b: BotRT): string => {
      if (b.pose === "drink") return pick(COFFEE);
      if (b.stage && b.stage !== "office" && Math.random() < 0.6) return pick(STAGE_SAY[b.stage]);
      return pick(POOL[b.id]);
    };
    const startEv = (d0: { id: string; name: string; stage: StageId; fx: string; roles: Partial<Record<BotId, [string, string]>> }, party: boolean, forced?: boolean): void => {
      const now = Date.now();
      const roles: Partial<Record<BotId, [string, string]>> = {};
      IDS.forEach((id: BotId) => { const r = d0.roles[id]; if (r && (forced || (B[id].gKey !== "sleep" && (B[id].gStage !== null || B[id].mode !== "off")))) roles[id] = r; });
      const d = { ...d0, roles };
      const key = P.evSeq++;
      const prev = evRef.current;
      if (prev) addLog(prev.party ? "🍷 파티 끝 · 다들 일과로 복귀" : `✔ ${prev.name} 마무리`);
      evRef.current = { id: d.id, name: d.name, stage: d.stage, fx: d.fx, roles: d.roles, party, key,
        endReal: now + (party ? 90000 : 45000), endSim: S.ms + (party ? 80 : 60) * 60000, t0: now };
      P.lastEv = d.id;
      setEvUi({ id: d.id, name: d.name, stage: d.stage, fx: d.fx, party, key });
      addLog(party ? `🍷 ${d.name}` : `🔔 ${d.name} · ${STAGE_NAME[d.stage]}`);
    };
    const startParty = (): void => {
      const t = seoulOf(S.ms);
      P.rolled = t.key; P.parties += 1;
      startEv({ id: "party", name: "핀돌 하우스 저녁 파티 · 레이저쇼", stage: "house", fx: "party", roles: {} }, true);
    };
    const seoulEve = (): boolean => { const h = seoulOf(Date.now()).h; return h >= 18 && h < 23; };
    // 파티 확률(하루 한 번 18:00~18:40에 굴림): 첫 파티 35%(사흘째부터 60%), 이후 20% → 저녁 일과가 더 자주 보임
    const partyOdds = (): number => (P.parties === 0 ? (P.days.length >= 3 ? 0.6 : 0.35) : seoulEve() ? 0.25 : 0.2);
    const randomEvent = (): void => {
      const t = seoulOf(S.ms);
      if (t.min >= 1020 && t.min < 1140 && P.rolled !== t.key) { startParty(); return; }
      const d = pick(W_EVENTS.filter((e) => e.id !== P.lastEv));
      startEv(d, false, true);
    };
    (window as unknown as { __pbwEvent?: (forced?: string) => StageId })["__pbwEvent"] = (forced?: string): StageId => {
      if (forced === "party") startParty();
      else if (forced) { const d = W_EVENTS.find((e) => e.id === forced); if (d) startEv(d, false, true); }
      else randomEvent();
      const e = evRef.current;
      return e ? e.stage : viewRef.current;
    };
    (window as unknown as { __pbwBots?: Record<BotId, BotRT> })["__pbwBots"] = B;
    (window as unknown as { __pbwFree?: (s: StageId, x: number, y: number) => boolean })["__pbwFree"] = (s: StageId, x: number, y: number): boolean => freeAt(gridOf(s), x, y);
    (window as unknown as { __pbwSim?: { ms: number; live: boolean; speed: number; paused: boolean } })["__pbwSim"] = S;
    (window as unknown as { __pbwPut?: (id: BotId, st: StageId, place: string) => void })["__pbwPut"] = (id: BotId, st: StageId, place: string): void => { const b = B[id]; b.gStage = st; b.gPlace = place; placeNow(b); };
    (window as unknown as { __pbwZoom?: Record<StageId, ZoomSt> })["__pbwZoom"] = zoomRef.current;
    (window as unknown as { __pbwTx?: () => boolean })["__pbwTx"] = (): boolean => !!txRef.current;

    const think = (): void => {
      const t = seoulOf(S.ms);
      const now = Date.now();
      if (P.days.indexOf(t.key) < 0) P.days.push(t.key);
      let ev = evRef.current;
      if (ev && (ev.party ? (S.ms >= ev.endSim && now >= ev.t0 + 30000) || (now >= ev.endReal && S.ms >= ev.endSim) : now >= ev.endReal || (S.ms >= ev.endSim && now >= ev.t0 + 12000))) {
        addLog(ev.party ? "🍷 파티 끝 · 다들 일과로 복귀" : `✔ ${ev.name} 마무리`);
        evRef.current = null; ev = null; setEvUi(null);
        P.nextEv = now + 150000 + rand(180000);
      }
      if (!ev && t.min >= 1080 && t.min < 1120 && P.rolled !== t.key) {
        P.rolled = t.key;
        if (Math.random() < partyOdds()) { startParty(); ev = evRef.current; }
      }
      if (!ev && now >= P.nextEv && t.h >= 8 && t.h < 22) {
        P.nextEv = now + 150000 + rand(180000);
        const d = pick(W_EVENTS.filter((e) => e.id !== P.lastEv && Object.keys(e.roles).some((k: string) => B[k as BotId].gStage !== null)));
        if (d) { startEv(d, false); ev = evRef.current; }
      }
      // 📋 업무보고 게시: 오늘 보고가 있으면 사무실에 있는 팀장이 게시판에 붙이러 감
      if (!ev && P.board > 0 && now >= P.board && t.h >= 8 && t.h < 20) {
        P.board = 0;
        const r = latestReport();
        if (r && r.date === seoulToday()) {
          const ids = r.leads.map((l: ReportLead) => LEAD_ID[l.name]).filter((x: BotId) => !!x && x !== "grok" && B[x].stage === "office" && B[x].mode !== "exit");
          if (ids.length > 0) startEv({ id: "board", name: "오늘 업무보고 게시판에 붙이기", stage: "office", fx: "board", roles: { [pick(ids)]: ["file_cork", "오늘 업무보고 게시!"] } }, false);
        }
      }
      ev = evRef.current;
      const acts = {} as Record<BotId, string>;
      IDS.forEach((id: BotId) => {
        const b = B[id];
        let st: StageId | null = null;
        let place = "";
        let pose: Pose = "idle";
        let act = "퇴근 · 충전 중 💤";
        let key = "off";
        let cands: string[] = [];
        const role = ev ? (ev.party ? PARTY_PLACES[id] : ev.roles[id] ? (ev.roles[id] as [string, string])[0] : "") : "";
        if (ev && role) {
          st = ev.stage; place = role; pose = ev.party ? "wine" : "idle"; act = ev.party ? "🍷 저녁 파티" : `🔔 ${ev.name}`; key = `ev${ev.key}`; cands = [role];
        } else {
          const blk = activeBlk(id, t);
          if (blk) { st = blk[3]; cands = blkPlaces(blk); pose = blk[6] ?? "idle"; act = blk[5]; key = `${blk[0]}|${blk[1]}|${blk[3]}|${blk[5]}|${t.key}`; }
          else { st = "house"; cands = [BED_OF[id]]; key = "sleep"; }
        }
        acts[id] = st && key !== "sleep" ? `${STAGE_NAME[st]} · ${act}` : act;
        if (key === b.gKey) return;
        const prevStage = b.gStage;
        const prevAct = b.act;
        b.gStage = st; b.gPose = pose; b.gKey = key; b.act = act; b.fast = key.indexOf("ev") === 0;
        b.gPlace = st ? (role ? role : choose(id, st, cands, "")) : "";
        candRef.current[id] = cands;
        if (first) { placeNow(b); return; }
        if (!b.fast && (prevStage !== st || prevAct !== act) && !(ev && ev.party)) addLog(st && key !== "sleep" ? `${NAMES[id]} → ${STAGE_NAME[st]} · ${act}` : `${NAMES[id]} 퇴근 · 충전하러 감`);
        redirect(b);
      });
      if (first) {
        first = false;
        const tt = seoulOf(S.ms);
        addLog(`서울 ${pad2(tt.h)}:${pad2(tt.mi)} 접속 · 다들 각자 일과 중`);
        if (latestReport()) P.board = now + 3500;
      }
      const ak = JSON.stringify(acts);
      if (ak !== lastActs) { lastActs = ak; setNowActs(acts); }
      // 잔잔한 행동: 자리 바꾸기 · 혼잣말
      IDS.forEach((id: BotId) => {
        const b = B[id];
        if (b.mode !== "idle" || now < b.nextMicro || !b.stage) return;
        b.nextMicro = now + 14000 + rand(26000);
        if (b.gKey === "sleep") return;
        const evNow = evRef.current;
        if (evNow && evNow.party) { if (Math.random() < 0.7) { b.say = id === "grok" && Math.random() < 0.4 ? "사트를 위하여 🥂" : pick(PARTY_SAY); b.sayUntil = now + 4500; } return; }
        const r = Math.random();
        const cands = candRef.current[id] ?? [];
        if (r < 0.3 && !b.fast && cands.length > 1 && b.gStage === b.stage) {
          const np = choose(id, b.stage, cands.filter((p: string) => p !== b.gPlace), "");
          if (np && np !== b.gPlace) { b.gPlace = np; redirect(b); return; }
        }
        if (r < 0.85) { b.say = lineFor(b); b.sayUntil = now + 5200; }
      });
      if (P.board === 0 && latestReport() && Math.random() < 0.0015) P.board = now + 1000;
    };

    const move = (dt: number, tNow: number): void => {
      const now = Date.now();
      IDS.forEach((id: BotId) => {
        const b = B[id];
        if (b.mode === "travel") {
          if (now >= b.travelUntil) {
            if (b.gStage) {
              b.stage = b.gStage;
              const R = STAGE_RAW[b.gStage];
              const e = R.out ?? R.entry;
              b.x = e[0]; b.y = e[1]; b.lastMove = tNow; b.face = "b";
              plan(b);
            } else b.mode = "off";
          }
          return;
        }
        if (b.mode === "sit" || b.mode === "rise") {
          const p = Math.min(1, (tNow - b.tr0) / 450);
          const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          b.x = lerp(b.trFrom.x, b.trTo.x, e); b.y = lerp(b.trFrom.y, b.trTo.y, e);
          if (p >= 1) {
            if (b.mode === "sit") b.mode = "idle";
            else { b.pose = "idle"; plan(b); }
          }
          return;
        }
        if ((b.mode === "walk" || b.mode === "exit") && b.stage) {
          const cellH = scaleAt(b.stage, b.y);
          let rem = cellH * 0.95 * dt;
          while (rem > 0 && b.path.length > 0) {
            const q = b.path[0];
            const dx = q.x - b.x;
            const dy = q.y - b.y;
            const d = Math.hypot(dx, dy);
            if (d > 0.01) {
              const ax = Math.abs(dx);
              const ay = Math.abs(dy) * 1.25;
              const nd = ax > ay * (b.dir === 1 ? 0.8 : 1.15) ? 1 : dy > 0 ? 0 : 2;
              b.dir = nd;
              if (nd === 1) b.face = dx > 0 ? "r" : "l";
            }
            if (d <= rem) { b.x = q.x; b.y = q.y; rem -= d; b.path.shift(); b.phase += d / (cellH * 0.85); }
            else { b.x += (dx / d) * rem; b.y += (dy / d) * rem; b.phase += rem / (cellH * 0.85); rem = 0; }
          }
          b.lastMove = tNow;
          if (b.path.length === 0) arrive(b);
        }
      });
    };

    // 앉기: 0(서 있음) → 1(완전히 앉음)
    const sitAmt = (b: BotRT, tNow: number): number => {
      if (b.mode === "sit") return Math.min(1, (tNow - b.tr0) / 450);
      if (b.mode === "rise") return 1 - Math.min(1, (tNow - b.tr0) / 450);
      return b.mode === "idle" && b.pose === "sit" ? 1 : 0;
    };
    const FOOT = 1 - 2 / W_CH;
    const zApply = (tNow: number): ZoomSt => {
      const v = viewRef.current;
      const an = zAnimRef.current;
      if (an) {
        const p = reducedRef.current ? 1 : Math.min(1, (tNow - an.t0) / 260);
        const e = 1 - Math.pow(1 - p, 3);
        zoomRef.current[an.st] = { z: lerp(an.from.z, an.to.z, e), x: lerp(an.from.x, an.to.x, e), y: lerp(an.from.y, an.to.y, e) };
        if (p >= 1) zAnimRef.current = null;
      }
      const q = zoomRef.current[v];
      const W = wRef.current;
      const el = worldRef.current;
      if (el) {
        const tr = `translate(${(q.x * W).toFixed(2)}px, ${(q.y * W * 0.75).toFixed(2)}px) scale(${q.z.toFixed(4)})`;
        if (el.style.transform !== tr) el.style.transform = tr;
      }
      const box = boxRef.current;
      if (box) {
        const ta = "none";
        if (box.style.touchAction !== ta) box.style.touchAction = ta;
        const cu = "grab";
        if (box.style.cursor !== cu) box.style.cursor = cu;
      }
      return q;
    };
    let lastZui = 1;
    const render = (tNow: number): void => {
      const W = wRef.current;
      const k = (W * 0.75) / 864;
      const v = viewRef.current;
      const red = reducedRef.current;
      const now = Date.now();
      const Z = zApply(tNow);
      const zr = Math.round(Z.z * 10) / 10;
      if (zr !== lastZui) { lastZui = zr; setZoomUi(zr); }
      const occS: Record<string, number> = {};
      IDS.forEach((id: BotId, idx: number) => {
        const b = B[id];
        const e = els(id);
        if (!e.root || !e.box || !e.l0 || !e.l1 || !e.l2 || !e.tag || !e.sh) return;
        const vis = b.stage === v && (b.mode !== "travel" && b.mode !== "off");
        e.root.style.display = vis ? "block" : "none";
        if (!vis || !b.stage) { e.tag.style.display = "none"; return; }
        const walking = (b.mode === "walk" || b.mode === "exit") && b.path.length > 0;
        const seat = !walking ? PLACES[b.stage][b.place] : undefined;
        const sa = seat && seat.seat ? sitAmt(b, tNow) : 0;
        const seated = sa >= 0.5 && !!seat;
        const bedR = sa > 0 && seat && b.stage === "house" ? BED_ROT[seat.id] : undefined;
        const lying = bedR !== undefined && seated;
        if (lying && seat && seat.id === BED_OF[id]) e.root.style.display = "none";
        if (seated && seat && b.stage === "office" && MEET_OCC[seat.id] && MEET_OCC[seat.id].bot === id) e.root.style.display = "none";
        const ys = sa > 0 && seat ? seat.ay : b.y;
        const cellH = scaleAt(b.stage, ys) * k;
        const cellW = (cellH * W_CW) / W_CH;
        const z = b.mode === "idle" || b.mode === "sit" || b.mode === "rise" ? b.z : b.y;
        // 사무실 의자: 앉을 때 살짝 빼고, 일어나면 다시 넣음 → 봇도 같이 움직임
        let fx = 0;
        let fy = 0;
        if (b.stage === "office" && sa > 0 && seat) {
          occS[seat.id] = sa;
          const fo = furnOff(seat.id, sa);
          fx = fo[0]; fy = fo[1];
        }
        e.root.style.transform = `translate(${(b.x + fx) * k}px, ${(b.y + fy) * k}px)`;
        e.root.style.zIndex = String(1000 + Math.round(z));
        // 아틀라스 4×4: [정면, 앞걷기, 왼쪽, 옆걷기] / [뒤, 뒤걷기, 손인사, 춤] / [앉기, 노트북, 떡볶이, 뒤로 앉기] / [커피, 와인, 잠, -]
        let row = 0;
        let col = 0;
        let flip = false;
        let bobT = 0;
        let bobH = 0;
        let tilt = 0;
        let sway = 0;
        let hip = FOOT;
        let top = 0.03;
        let sleepRot = 0;
        const evN = evRef.current;
        if (sa > 0 && seat) {
          const m = W_SIT[id];
          const f = seat.face;
          const kind = bedR !== undefined ? 4 : f === "b" ? 3 : W_LAP[seat.id] ? 1 : b.stage === "sc" || (!!evN && evN.fx === "tteok") ? 2 : 0;
          const ee = sa < 0.5 ? 2 * sa * sa : 1 - Math.pow(-2 * sa + 2, 2) / 2;
          hip = lerp(FOOT, m[kind * 2], ee);
          if (bedR !== undefined) {
            if (seated) { row = 3; col = 2; flip = bedR > 0; top = m[9]; sleepRot = bedR < 0 ? bedR + 57 : bedR - 57; }
            else { hip = lerp(FOOT, 0.55, ee); row = 0; col = 0; }
          }
          else if (seated) { row = 2; col = kind; top = m[kind * 2 + 1]; }
          else { if (f === "b") { row = 1; col = 0; } else if (f === "l" || f === "r") { row = 0; col = 2; flip = f === "r"; } }
        }
        if (walking) {
          const u = red ? 0 : b.phase * 8;
          const s = Math.floor(u) % 8;
          const step = Math.floor(s / 2) % 2 === 0;
          if (b.dir === 1) { row = 0; col = step ? 3 : 2; flip = b.face === "r"; }
          else if (b.dir === 2) { row = 1; col = step ? 1 : 0; }
          else { row = 0; col = step ? 1 : 0; }
          const A = (b.dir === 1 ? 0.026 : 0.022) * cellH;
          bobT = (A * (1 + Math.cos((2 * Math.PI * u) / 4))) / 2;
          bobH = ((A * (1 + Math.cos((2 * Math.PI * (u - 0.8)) / 4))) / 2) * 1.1;
          tilt = 2.2 * Math.sin((2 * Math.PI * (u - 0.8)) / 8);
          sway = b.dir === 1 ? 2 : 1.6 * Math.sin((2 * Math.PI * u) / 8);
        } else {
          const tt = tNow / 1000 + idx * 0.7;
          const br = red ? 0 : Math.sin((2 * Math.PI * tt) / 2.8);
          let dancing = false;
          if (sa > 0 && seat) { /* 위에서 정함 */ }
          else if (b.pose === "drink") { row = 3; col = 0; }
          else if (b.pose === "wine") {
            dancing = !red && !!evN && evN.party && (tt + idx * 1.9) % 9 < 4.2;
            if (dancing) { row = 1; col = 3; } else { row = 3; col = 1; }
          }
          else if (b.face === "b") { row = 1; col = 0; }
          else if (b.face === "l" || b.face === "r") { row = 0; col = 2; flip = b.face === "r"; }
          else if (!red && ((!!b.say && now < b.sayUntil && b.sayUntil - now > 3400) || (tt + idx * 3.1) % 15 < 1.6)) { row = 1; col = 2; }
          bobT = (0.006 * cellH * (1 + br)) / 2;
          bobH = bobT * 1.25;
          tilt = red || lying ? 0 : (seated ? 0.6 : 0.9) * Math.sin((2 * Math.PI * tt) / 5.3);
          if (lying) { bobT = (0.012 * cellH * (1 + Math.sin((2 * Math.PI * tt) / 4.2))) / 2 * (red ? 0 : 1); bobH = bobT; }
          if (dancing) {
            const d = Math.abs(Math.sin((2 * Math.PI * tt) / 0.9));
            bobT = 0.035 * cellH * d; bobH = bobT * 1.1;
            tilt = 4 * Math.sin((2 * Math.PI * tt) / 1.8);
            sway = 3 * Math.sin((2 * Math.PI * tt) / 1.8);
          }
          if (!red && b.pose === "drink") tilt -= 5 * Math.pow(Math.max(0, Math.sin((2 * Math.PI * tt) / 4.6)), 10);
          if (!red && b.pose === "wine" && !dancing) tilt += 3 * Math.sin((2 * Math.PI * tt) / 1.7);
        }
        let alpha = 1;
        if (b.mode === "exit" && b.path.length > 0) {
          const q = b.path[b.path.length - 1];
          alpha = Math.max(0, Math.min(1, (Math.hypot(q.x - b.x, q.y - b.y) - 4) / 36));
        }
        const RO = b.stage ? STAGE_RAW[b.stage].out : undefined;
        if (RO && b.mode === "walk") { const d = Math.hypot(b.x - RO[0], b.y - RO[1]); if (d < 40) alpha = Math.min(alpha, Math.max(0, (d - 4) / 36)); }
        e.root.style.opacity = String(alpha);
        e.tag.style.opacity = String(alpha);
        const bx = e.box.style;
        bx.width = `${cellW}px`; bx.height = `${cellH}px`;
        bx.left = `${-cellW / 2}px`; bx.top = `${-cellH * hip}px`;
        if (bedR !== undefined) {
          const ee = sa < 0.5 ? 2 * sa * sa : 1 - Math.pow(-2 * sa + 2, 2) / 2;
          bx.transformOrigin = `50% ${(hip * 100).toFixed(1)}%`;
          bx.transform = seated ? `translate(${((flip ? 0.22 : -0.22) * cellW).toFixed(1)}px, ${(-0.07 * cellH).toFixed(1)}px) rotate(${sleepRot.toFixed(1)}deg) scaleX(${flip ? -1 : 1}) scale(0.86)` : `rotate(${(bedR * ee).toFixed(1)}deg) scale(${(1 - 0.16 * ee).toFixed(3)})`;
        } else {
          bx.transformOrigin = "50% 100%";
          bx.transform = `scaleX(${flip ? -1 : 1}) rotate(${sway}deg)`;
        }
        const cell = row * 4 + col;
        const sov = W_SITOV[id];
        const ovOn = !!sov && sov[0] === cell;
        const bp = ovOn ? "0% 0%" : `${(col * 100) / 3}% ${(row * 100) / 3}%`;
        e.l0.style.backgroundPosition = bp; e.l1.style.backgroundPosition = bp; e.l2.style.backgroundPosition = bp;
        if (e.row !== cell) {
          e.row = cell;
          const bi = ovOn && sov ? `url(${sov[1]})` : `url(${W_ATL[id]})`;
          const bz = ovOn ? "100% 100%" : "400% 400%";
          e.l0.style.backgroundImage = bi; e.l1.style.backgroundImage = bi; e.l2.style.backgroundImage = bi;
          e.l0.style.backgroundSize = bz; e.l1.style.backgroundSize = bz; e.l2.style.backgroundSize = bz;
          const nw = W_NW[id][cell];
          const m0 = maskOf(nw[0], nw[1], 0); const m1 = maskOf(nw[0], nw[1], 1); const m2 = maskOf(nw[0], nw[1], 2);
          e.l0.style.webkitMaskImage = m0; e.l0.style.maskImage = m0;
          e.l1.style.webkitMaskImage = m1; e.l1.style.maskImage = m1;
          e.l2.style.webkitMaskImage = m2; e.l2.style.maskImage = m2;
          e.l0.style.transformOrigin = `50% ${nw[0] * 100}%`;
        }
        e.l1.style.transform = `translateY(${bobT.toFixed(2)}px)`;
        e.l0.style.transform = `translateY(${bobH.toFixed(2)}px) rotate(${tilt.toFixed(2)}deg)`;
        const sh = e.sh.style;
        sh.width = `${cellW * 0.66}px`; sh.height = `${cellH * 0.1}px`; sh.left = `${-cellW * 0.33}px`; sh.top = `${cellH * (FOOT - hip) - cellH * 0.06}px`;
        sh.opacity = bedR !== undefined ? "0" : seated ? (seat && seat.face === "f" ? "0.35" : "0") : "1";
        // 이름표 + 말풍선 위치 (머리 위, 확대 반영 · 글자 크기는 그대로)
        e.hx = lying && bedR !== undefined ? b.x * k + cellH * 0.25 * Math.sin((bedR * Math.PI) / 180) : (b.x + fx) * k;
        e.hy = lying && bedR !== undefined ? b.y * k - cellH * 0.25 * Math.cos((bedR * Math.PI) / 180) - cellH * 0.2 : seated ? (b.y + fy) * k - cellH * (hip - top) + cellH * 0.02 : b.y * k - cellH * 0.97;
        const mo = seated && seat && b.stage === "office" ? MEET_OCC[seat.id] : undefined;
        const moOn = !!mo && mo.bot === id;
        if (mo && moOn) { const dn = k * Z.z < 0.75; e.hx = mo.tag[dn ? 2 : 0] * k; e.hy = mo.tag[dn ? 3 : 1] * k; }
        const ttl = e.tag.querySelector("[data-pbw-title]") as HTMLElement | null;
        if (ttl) { const td = moOn ? "none" : ""; if (ttl.style.display !== td) ttl.style.display = td; }
        const H = W * 0.75;
        const sx = Z.x * W + e.hx * Z.z;
        const sy = Z.y * H + e.hy * Z.z;
        const inView = sx > -40 && sx < W * ZF_X + 40 && sy > -10 && sy < H * ZF_Y + 120;
        e.tag.style.display = inView ? "block" : "none";
        e.tag.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
        if (e.zz) { const zd = lying ? "block" : "none"; if (e.zz.style.display !== zd) e.zz.style.display = zd; }
        const showSay = !lying && !!b.say && now < b.sayUntil && !walking && b.mode !== "rise";
        const txt = showSay ? b.say : "";
        if (e.bub && e.bubText !== txt) {
          e.bubText = txt;
          e.bub.textContent = txt;
          e.bub.style.display = txt ? "block" : "none";
        }
      });
      // 가구 깊이: 앉은 봇에 맞춰 의자·소파를 봇 뒤(u) 또는 앞(o)으로
      if (v === "office") {
        MEET_CH.forEach((c: [string, number, number, number]) => {
          const o = MEET_OCC[c[0]];
          let occ = false;
          if (o) { const bb = B[o.bot]; const wk = (bb.mode === "walk" || bb.mode === "exit") && bb.path.length > 0; occ = bb.stage === "office" && bb.place === c[0] && !wk && sitAmt(bb, tNow) >= 0.5; }
          const em = mchEls.current[c[0]]; if (em) em.style.opacity = occ ? "0" : "1";
          const om = mcoEls.current[c[0]]; if (om) om.style.opacity = occ ? "1" : "0";
        });
        FURN.forEach((f: (string | number)[], i: number) => {
          const el = furnRef.current[i];
          if (!el) return;
          const sid = f[8] as string;
          const a = sid ? occS[sid] ?? 0 : 0;
          const pl = sid ? PLACES.office[sid] : undefined;
          const zz = a > 0 && pl ? 1000 + pl.z + (f[9] === "o" ? 1 : -1) : 1000 + (f[7] as number);
          const zs = String(zz);
          if (el.style.zIndex !== zs) el.style.zIndex = zs;
          const m = (f[11] ? 0.35 : 0) * a + 0.65 * Math.sin(Math.PI * a);
          const sq = 1 - (f[12] as number) * Math.min(1, a * 1.6);
          const tr = a > 0 ? `translate(${((f[10] as number) * m * k).toFixed(2)}px, ${((f[11] as number) * m * k).toFixed(2)}px) scaleY(${sq.toFixed(4)})` : "none";
          if (el.style.transform !== tr) el.style.transform = tr;
        });
      }
      if (v === "house") {
        H_BEDS.forEach((hb: HBed, i: number) => {
          const bb = B[hb.bot];
          const wk = (bb.mode === "walk" || bb.mode === "exit") && bb.path.length > 0;
          const occ = bb.stage === "house" && bb.place === hb.id && !wk && sitAmt(bb, tNow) >= 0.5;
          for (let j = 0; j < 4; j++) { const el = bedEls.current[i * 4 + j]; if (el) el.style.opacity = (j < 2) !== occ ? "1" : "0"; }
        });
      }
    };
    // 말풍선·이름표 겹치지 않게 위로 쌓기 + 화면 밖으로 안 나가게
    const layout = (): void => {
      const W = wRef.current;
      const v = viewRef.current;
      type It = { id: BotId; cx: number; top: number; w: number; h: number; y: number; wrap: HTMLDivElement };
      const items: It[] = [];
      IDS.forEach((id: BotId) => {
        const b = B[id];
        const e = els(id);
        if (!e.wrap || b.stage !== v || b.mode === "travel" || b.mode === "off") return;
        const Z = zoomRef.current[v];
        const headY = Z.y * W * 0.75 + e.hy * Z.z;
        const w = e.wrap.offsetWidth;
        const h = e.wrap.offsetHeight;
        items.push({ id, cx: Z.x * W + e.hx * Z.z, top: headY - h, w, h, y: b.y, wrap: e.wrap });
      });
      items.sort((a: It, c: It) => c.y - a.y);
      const placed: { cx: number; top: number; w: number; h: number }[] = [];
      items.forEach((it: It) => {
        let top = it.top;
        for (let pass = 0; pass < 6; pass++) {
          let moved = false;
          for (const p of placed) {
            if (Math.abs(it.cx - p.cx) < (it.w + p.w) / 2 + 3 && top < p.top + p.h + 2 && top + it.h > p.top - 2) { top = p.top - it.h - 3; moved = true; }
          }
          if (!moved) break;
        }
        let dx = 0;
        if (it.cx - it.w / 2 < 3) dx = 3 - (it.cx - it.w / 2);
        if (it.cx + it.w / 2 > W * ZF_X - 3) dx = W * ZF_X - 3 - (it.cx + it.w / 2);
        const off = it.top - top;
        it.wrap.style.transform = `translate(calc(-50% + ${dx.toFixed(1)}px), ${(-off).toFixed(1)}px)`;
        placed.push({ cx: it.cx + dx, top, w: it.w, h: it.h });
      });
    };

    const loop = (tNow: number): void => {
      const rawDt = Math.max(0, (tNow - last) / 1000);
      last = tNow;
      const dt = Math.min(0.05, rawDt);
      if (!S.paused) {
        if (S.live) S.ms = Date.now();
        else S.ms += Math.min(rawDt, 1) * 1000 * S.speed;
        if (tNow - lastThink > 250 || first) { lastThink = tNow; think(); }
        move(dt, tNow);
      }
      render(tNow);
      if (tNow - lastLay > 160) {
        lastLay = tNow;
        layout();
        const t = seoulOf(S.ms);
        const c = `${t.mo}월 ${t.d}일 (${W_DOW[t.dow]}) ${pad2(t.h)}:${pad2(t.mi)}`;
        if (c !== lastClock) { lastClock = c; setClock(c); }
        const ok = STAGE_IDS.map((s: StageId) => IDS.filter((id: BotId) => B[id].stage === s && B[id].mode !== "travel" && B[id].mode !== "off").join(",")).join("|")
          + "#" + IDS.filter((id: BotId) => B[id].mode === "travel").join(",") + "#" + IDS.filter((id: BotId) => B[id].mode === "off" || B[id].gKey === "sleep").join(",") + "#" + t.h;
        if (ok !== lastOcc) { lastOcc = ok; setOccKey(ok); }
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // 확대·이동: 두 손가락 핀치 · 확대 후 한 손가락 드래그 · 두 번 탭 = 원래대로 / Ctrl(⌘)+휠 · 드래그 · 더블클릭
  const zoomTo = (to: ZoomSt): void => {
    const st = viewRef.current;
    zAnimRef.current = { from: { ...zoomRef.current[st] }, to: zClamp(to), t0: performance.now(), st };
  };
  const zoomBtn = (f: number): void => {
    const q = zoomRef.current[viewRef.current];
    zoomTo(f === 0 ? zHome(viewRef.current) : zAround(q, q.z * f, ZF_X / 2, ZF_Y / 2));
  };
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const rel = (cx: number, cy: number): { x: number; y: number } => {
      const r = el.getBoundingClientRect();
      const Wp = Math.max(1, wRef.current);
      return { x: (cx - r.left) / Wp, y: (cy - r.top) / (Wp * 0.75) };
    };
    const cur = (): ZoomSt => zoomRef.current[viewRef.current];
    const setQ = (q: ZoomSt): void => { zAnimRef.current = null; zoomRef.current[viewRef.current] = zClamp(q); };
    const toggleAt = (cx: number, cy: number): void => {
      const q = cur();
      const p = rel(cx, cy);
      zoomTo(q.z > 1.05 ? zHome(viewRef.current) : zAround(q, 2.2, p.x, p.y));
    };
    let pinch: { d0: number; m0: { x: number; y: number }; q0: ZoomSt } | null = null;
    let pan: { x0: number; y0: number; q0: ZoomSt; moved: boolean; t0: number } | null = null;
    let lastTap = { t: 0, x: 0, y: 0 };
    let eatClick = false;
    const two = (t: TouchList): { d: number; m: { x: number; y: number } } => {
      const a = t[0];
      const b = t[1];
      return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), m: rel((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2) };
    };
    const onTS = (e: TouchEvent): void => {
      if (e.touches.length >= 2) {
        const g = two(e.touches);
        pinch = { d0: Math.max(10, g.d), m0: g.m, q0: { ...cur() } };
        pan = null;
        e.preventDefault();
      } else if (e.touches.length === 1) {
        const t = e.touches[0];
        pan = { x0: t.clientX, y0: t.clientY, q0: { ...cur() }, moved: false, t0: Date.now() };
      }
    };
    const onTM = (e: TouchEvent): void => {
      if (pinch && e.touches.length >= 2) {
        const g = two(e.touches);
        const q0 = pinch.q0;
        const z = Math.max(1, Math.min(Z_MAX, (q0.z * g.d) / pinch.d0));
        const wx = (pinch.m0.x - q0.x) / q0.z;
        const wy = (pinch.m0.y - q0.y) / q0.z;
        setQ({ z, x: g.m.x - wx * z, y: g.m.y - wy * z });
        e.preventDefault();
        return;
      }
      if (pan && e.touches.length === 1) {
        const t = e.touches[0];
        const dx = t.clientX - pan.x0;
        const dy = t.clientY - pan.y0;
        if (Math.hypot(dx, dy) > 6) pan.moved = true;
        if (pan.moved) {
          const Wp = Math.max(1, wRef.current);
          setQ({ z: pan.q0.z, x: pan.q0.x + dx / Wp, y: pan.q0.y + dy / (Wp * 0.75) });
          e.preventDefault();
        }
      }
    };
    const onTE = (e: TouchEvent): void => {
      if (pinch) {
        if (e.touches.length === 1) { const t = e.touches[0]; pan = { x0: t.clientX, y0: t.clientY, q0: { ...cur() }, moved: true, t0: Date.now() }; }
        else pan = null;
        pinch = null;
        eatClick = true;
        return;
      }
      if (pan && e.touches.length === 0) {
        const t = e.changedTouches[0];
        if (pan.moved) { eatClick = true; }
        else if (t && Date.now() - pan.t0 < 300) {
          const now = Date.now();
          if (now - lastTap.t < 320 && Math.hypot(t.clientX - lastTap.x, t.clientY - lastTap.y) < 30) {
            toggleAt(t.clientX, t.clientY);
            lastTap = { t: 0, x: 0, y: 0 };
            if (e.cancelable) e.preventDefault();
          } else lastTap = { t: now, x: t.clientX, y: t.clientY };
        }
        pan = null;
      }
    };
    const onGest = (e: Event): void => { e.preventDefault(); };
    // 마우스: 확대 상태에서 드래그로 이동
    let mdrag: { x0: number; y0: number; q0: ZoomSt; moved: boolean; id: number } | null = null;
    const onPD = (e: PointerEvent): void => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const q = cur();
      mdrag = { x0: e.clientX, y0: e.clientY, q0: { ...q }, moved: false, id: e.pointerId };
    };
    const onPM = (e: PointerEvent): void => {
      if (!mdrag || e.pointerId !== mdrag.id) return;
      const dx = e.clientX - mdrag.x0;
      const dy = e.clientY - mdrag.y0;
      if (!mdrag.moved && Math.hypot(dx, dy) > 4) {
        mdrag.moved = true;
        el.style.cursor = "grabbing";
        try { el.setPointerCapture(e.pointerId); } catch (_err) { /* 무시 */ }
      }
      if (mdrag.moved) {
        const Wp = Math.max(1, wRef.current);
        setQ({ z: mdrag.q0.z, x: mdrag.q0.x + dx / Wp, y: mdrag.q0.y + dy / (Wp * 0.75) });
      }
    };
    const onPU = (e: PointerEvent): void => {
      if (!mdrag || e.pointerId !== mdrag.id) return;
      if (mdrag.moved) { eatClick = true; el.style.cursor = ""; try { el.releasePointerCapture(e.pointerId); } catch (_err) { /* 무시 */ } }
      mdrag = null;
    };
    const onClick = (e: MouseEvent): void => {
      if (eatClick) { eatClick = false; e.stopPropagation(); e.preventDefault(); }
    };
    const onDbl = (e: MouseEvent): void => {
      if ((e.target as HTMLElement).closest("button")) return;
      toggleAt(e.clientX, e.clientY);
      e.preventDefault();
    };
    const onWheel = (e: WheelEvent): void => {
      const q = cur();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
      if (e.ctrlKey || e.metaKey) {
        const p = rel(e.clientX, e.clientY);
        setQ(zAround(q, q.z * Math.exp((-e.deltaY * unit) / 300), p.x, p.y));
        e.preventDefault();
        return;
      }
      const Wp = Math.max(1, wRef.current);
      const n = zClamp({ z: q.z, x: q.x - (e.deltaX * unit) / Wp, y: q.y - (e.deltaY * unit) / (Wp * 0.75) });
      if (Math.abs(n.x - q.x) > 1e-5 || Math.abs(n.y - q.y) > 1e-5) { setQ(n); e.preventDefault(); }
    };
    const opt = { passive: false } as AddEventListenerOptions;
    el.addEventListener("touchstart", onTS, opt);
    el.addEventListener("touchmove", onTM, opt);
    el.addEventListener("touchend", onTE, opt);
    el.addEventListener("touchcancel", onTE, opt);
    el.addEventListener("gesturestart", onGest, opt);
    el.addEventListener("gesturechange", onGest, opt);
    el.addEventListener("pointerdown", onPD);
    el.addEventListener("pointermove", onPM);
    el.addEventListener("pointerup", onPU);
    el.addEventListener("pointercancel", onPU);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dblclick", onDbl);
    el.addEventListener("wheel", onWheel, opt);
    return () => {
      el.removeEventListener("touchstart", onTS, opt);
      el.removeEventListener("touchmove", onTM, opt);
      el.removeEventListener("touchend", onTE, opt);
      el.removeEventListener("touchcancel", onTE, opt);
      el.removeEventListener("gesturestart", onGest, opt);
      el.removeEventListener("gesturechange", onGest, opt);
      el.removeEventListener("pointerdown", onPD);
      el.removeEventListener("pointermove", onPM);
      el.removeEventListener("pointerup", onPU);
      el.removeEventListener("pointercancel", onPU);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("dblclick", onDbl);
      el.removeEventListener("wheel", onWheel, opt);
    };
  }, []);

  // 게시판 메모 핀
  useEffect(() => {
    if (!evUi || evUi.id !== "board") return;
    const t = window.setTimeout(() => setPins((n: number) => Math.min(3, n + 1)), 9000);
    return () => window.clearTimeout(t);
  }, [evUi]);

  const tabsRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const on = el.querySelector('[aria-selected="true"]') as HTMLElement | null;
    if (!on) return;
    const l = on.offsetLeft - el.offsetLeft;
    if (l < el.scrollLeft || l + on.offsetWidth > el.scrollLeft + el.clientWidth) el.scrollTo({ left: Math.max(0, l - 8), behavior: reduced ? "auto" : "smooth" });
  }, [view, reduced]);
  const parts = occKey.split("#");
  const occ = {} as Record<StageId, BotId[]>;
  const per = (parts[0] ?? "").split("|");
  STAGE_IDS.forEach((s: StageId, i: number) => { occ[s] = (per[i] ?? "").split(",").filter((x: string) => !!x) as BotId[]; });
  const moving = (parts[1] ?? "").split(",").filter((x: string) => !!x) as BotId[];
  const sleeping = (parts[2] ?? "").split(",").filter((x: string) => !!x) as BotId[];
  const hour = parseInt(parts[3] ?? "12", 10);
  const tSim = seoulOf(simRef.current.ms);
  const tint = tintOf(view, tSim.h, tSim.mi);
  // v47: 모든 공간 전환 — SceneTransition(탭 순서 기준 좌/우 카메라 패닝, 1초). 탭·이벤트 배너·봇 점프 전부 이 함수를 거침
  //  전환 중엔 모든 공간 이동 입력 무시(더블탭 방지) · 시뮬레이션/봇/줌 상태는 ref 그대로 유지
  const go = (s: StageId): void => {
    if (txRef.current) return;
    const from = viewRef.current;
    if (s === from) return;
    const rt = routeOf(from, s);
    const box = boxRef.current, cam = camRef.current;
    if (!rt || !box || !cam || typeof cam.animate !== "function") { setTxTo(null); setView(s); return; }
    const W = wRef.current;
    setPendTo(s);
    txRef.current = runSceneTransition(rt, {
      box, cam, world: worldRef.current,
      bg: (k: StageId) => W_BG[k],
      tint: (k: StageId) => { const tt = seoulOf(simRef.current.ms); return tintOf(k, tt.h, tt.mi); },
      zoomTr: (k: StageId) => { const q = zoomRef.current[k]; return `translate(${(q.x * W).toFixed(2)}px, ${(q.y * W * 0.75).toFixed(2)}px) scale(${q.z.toFixed(4)})`; },
      swap: () => { setTxTo(s); setView(s); },
      reduced: reducedRef.current,
      onDone: () => { txRef.current = null; setPendTo(null); },
    });
  };
  useEffect(() => () => { if (txRef.current) txRef.current.cancel(); }, []);
  useEffect(() => {
    (window as unknown as { __pbwNav?: unknown })["__pbwNav"] = { gridOf, navComps, findPath, STAGE_RAW, PLACES, GW, GH, GC, NAV_FIXED, crossesWall };
    if (!NAV_DBG) return;
    let id = 0;
    const f = (): void => { const cv = navCv.current; if (cv) drawNav(cv, viewRef.current, IDS.map((k: BotId) => (botsRef.current as Record<BotId, BotRT>)[k])); id = requestAnimationFrame(f); };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }, []);
  const setSpd = (n: number): void => {
    const S = simRef.current;
    if (n === 1) { S.live = true; S.speed = 1; S.ms = Date.now(); }
    else { S.live = false; S.speed = n; }
    setSpeed(n);
  };
  const openBoard = (): void => { setSchedOpen(false); setRepOpen(true); };
  useEffect(() => { const r = (): void => { setSchedOpen(false); setRepOpen(true); }; const c = (): void => { setRepOpen(false); setSchedOpen(true); }; const x = (): void => { setRepOpen(false); setSchedOpen(false); }; window.addEventListener("pbo-rep", r); window.addEventListener("pbo-sch", c); window.addEventListener("pbo-crew", x); return () => { window.removeEventListener("pbo-rep", r); window.removeEventListener("pbo-sch", c); window.removeEventListener("pbo-crew", x); }; }, []);
  const isNight = hour >= 22 || hour < 7;
  const bg = W_BG[view];
  const occs = STAGE_RAW[view].occ;
  const hallo = season.id === "halloween" ? HALLO[view] ?? [] : [];
  const showEv = evUi && evUi.stage === view;
  const live = speed === 1;
  const where = (id: BotId): StageId | null => { for (const s of STAGE_IDS) { if (occ[s].indexOf(id) >= 0) return s; } return null; };
  const jump = (id: BotId): void => { const b = (botsRef.current as Record<BotId, BotRT>)[id]; const s = where(id) ?? b.stage ?? b.gStage; if (s) go(s); };
  const onStage = IDS.filter((id: BotId) => where(id) !== null && sleeping.indexOf(id) < 0).length;
  return (
    <div className="hud-col">
      <style>{CSS + W_CSS + HUD_CSS}</style>
      <section className="hud-stage">
      {/* 상단 내비: 브랜드 · 서울 시각 · LIVE · 알림 · 메뉴 · 공간 탭 (반투명 플로팅) */}
      <header className="hud-nav hud-gl">
      <div className="hud-top">
        <div className="hud-brand">
          <button type="button" className="hud-logo" style={{ border: 0, cursor: "pointer", font: "inherit", fontWeight: 900, fontSize: 16 }} aria-label="캐릭터 선택 화면" title="캐릭터 선택 화면" onClick={() => window.dispatchEvent(new Event("pbo-crew"))}>P</button>
          <div className="hud-bt" style={{ minWidth: 0 }}>
            <div className="hud-title">PHINDOL OFFICE</div>
            <div className="hud-eye">SEOUL · {clock}</div>
          </div>
        </div>
        <nav className="hud-seg" aria-label="메인 메뉴">
          <button type="button" onClick={() => window.dispatchEvent(new Event("pbo-crew"))}>INTRODUCE</button>
          <button type="button" className="on" aria-current="page">SPACE</button>
        </nav>
        <div className="hud-right">
          <span className={`hud-live${paused ? " off" : live ? "" : " sim"}`}>{paused ? "PAUSED" : live ? "LIVE" : `×${speed}`}</span>
          <button type="button" className="hud-ic hud-bell" aria-label="알림 · 활동 로그" title="알림 · 활동 로그" onClick={() => hudMenu("pbo-log")}>🔔</button>
          <button type="button" className="hud-ic" aria-label="메뉴 · 팀원 상태" title="메뉴 · 팀원 상태" onClick={() => hudMenu("pbo-team")}>☰</button>
        </div>
      </div>
      <div className="hud-sub2">
      <div ref={tabsRef} className="hud-tabs" role="tablist" aria-label="스테이지">
        {STAGE_IDS.map((s: StageId) => {
          const on = s === (pendTo ?? view);
          const who = occ[s];
          const hot = !!evUi && evUi.stage === s;
          return (
            <button key={s} type="button" role="tab" aria-selected={on} className={`hud-tab${on ? " on" : ""}`} onClick={() => go(s)}>
              <span aria-hidden="true">{STAGE_ICON[s]}</span>
              <span>{STAGE_NAME[s]}</span>
              <span className={`hud-cnt${who.length > 0 ? " has" : ""}`}>{who.length}</span>
              <span className="pbw-av" style={{ gap: 0 }}>
                {who.map((id: BotId, i: number) => <div key={id} style={{ marginLeft: i === 0 ? 0 : -5 }}><Head3 id={id} size={18} ring="#ffffff" /></div>)}
              </span>
              {hot ? <span aria-hidden="true" style={{ fontSize: 11, animation: "pbwGlow 1s ease-in-out infinite" }}>{evUi && evUi.party ? "🍷" : "🔔"}</span> : null}
            </button>
          );
        })}
      </div>
      <div className="hud-sm" role="group" aria-label="스페이스 메뉴">
        <button type="button" className={`hud-smb${repOpen ? " on" : ""}`} onClick={() => { if (repOpen) setRepOpen(false); else openBoard(); }} aria-haspopup="dialog" aria-expanded={repOpen}><i aria-hidden="true">📋</i><span>업무보고</span></button>
        <button type="button" className={`hud-smb${schedOpen ? " on" : ""}`} onClick={() => { setRepOpen(false); setSchedOpen((o: boolean) => !o); }} aria-haspopup="dialog" aria-expanded={schedOpen}><i aria-hidden="true">🗓</i><span>일과표</span></button>
      </div>
      </div>
      </header>

      <div className="hud-scene">
        <div ref={boxRef} className="hud-box" style={{ position: "absolute", overflow: "hidden", touchAction: "none", userSelect: "none", WebkitUserSelect: "none" }}>
          <div ref={camRef} className="pbw-cam" style={{ position: "absolute", inset: 0, transformOrigin: "50% 50%" }}>
          <div ref={worldRef} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", transformOrigin: "0 0" }}>
          <div key={view} className={txTo === view ? "pbw-in0" : "pbw-in"} style={{ position: "absolute", inset: 0 }}>
            <img src={bg} alt={`${STAGE_NAME[view]} 배경`} draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", zIndex: 1 }} />
            {/* 가림막: 같은 배경 그림을 가구 모양으로 잘라 위에 얹음 → 봇이 가구 뒤로 지나감 */}
            {occs.map((o: { y: number; p: number[] }, i: number) => {
              const pts: string[] = [];
              for (let j = 0; j < o.p.length; j += 2) pts.push(`${(o.p[j] / 11.52).toFixed(2)}% ${(o.p[j + 1] / 8.64).toFixed(2)}%`);
              return <div key={`oc-${i}`} style={{ position: "absolute", inset: 0, zIndex: 1000 + o.y, backgroundImage: `url(${bg})`, backgroundSize: "100% 100%", clipPath: `polygon(${pts.join(",")})`, WebkitClipPath: `polygon(${pts.join(",")})`, pointerEvents: "none" }} />;
            })}
            {view === "office" ? FURN.map((f: (string | number)[], i: number) => {
              const w = f[5] as number;
              const h = f[6] as number;
              return <div key={`fu-${f[0]}`} ref={(el: HTMLDivElement | null) => { furnRef.current[i] = el; }} style={{ position: "absolute", left: `${(f[3] as number) / 11.52}%`, top: `${(f[4] as number) / 8.64}%`, width: `${w / 11.52}%`, height: `${h / 8.64}%`, zIndex: 1000 + (f[7] as number), backgroundImage: f[0] === "mtable" ? `url(${MT_TABLE})` : "none", backgroundSize: f[0] === "mtable" ? "100% 100%" : `${(FURN_AW / 2 / w) * 100}% ${(FURN_AH / 2 / h) * 100}%`, backgroundPosition: f[0] === "mtable" ? "0% 0%" : `${((f[1] as number) / (FURN_AW - 2 * w)) * 100}% ${((f[2] as number) / (FURN_AH - 2 * h)) * 100}%`, backgroundRepeat: "no-repeat", transformOrigin: "50% 100%", pointerEvents: "none" }} />;
            }) : null}
            {view === "house" ? (
              <>
                {H_BEDS.flatMap((hb: HBed, i: number) => [0, 1, 2, 3].map((j: number) => (
                  <img key={hb.id + "-" + j} ref={(el: HTMLImageElement | null) => { bedEls.current[i * 4 + j] = el; }} data-pbw-furn={hb.id} data-pbw-furn-layer={["empty-back", "empty-front", "occ-back", "occ-front"][j]} src={hbSrc(hb.bot, j)} alt="" draggable={false} style={{ position: "absolute", left: hb.box.left, top: hb.box.top, width: hb.box.width, height: hb.box.height, zIndex: j % 2 ? hb.zFront : hb.zBack, pointerEvents: "none", opacity: j < 2 ? 1 : 0, transition: "none", transform: HB_TF, transformOrigin: "0 0" }} />
                )))}
              </>
            ) : null}
            {hallo.map((h: number[], i: number) => (
              <img key={`hw-${i}`} src={ART.pumpkins} alt="" style={{ position: "absolute", left: `${(h[0] - h[2]) / 11.52}%`, top: `${(h[1] - h[2] * 1.2) / 8.64}%`, width: `${(h[2] * 2) / 11.52}%`, height: "auto", zIndex: 1000 + h[1], pointerEvents: "none", filter: "drop-shadow(0 2px 2px rgba(0,0,0,.35))" }} />
            ))}
            {season.id === "halloween" && (view === "roof" || view === "sc") ? [[180, 60, 0], [520, 40, 1.4], [880, 70, 0.7]].map((b: number[], i: number) => (
              <img key={`bat-${i}`} src={ART.bat} alt="" className="pbo-amb" style={{ position: "absolute", left: `${b[0] / 11.52}%`, top: `${b[1] / 8.64}%`, width: "4%", height: "auto", zIndex: 2, pointerEvents: "none", animation: `pboBat 6s ease-in-out ${b[2]}s infinite`, animationPlayState: paused ? "paused" : "running" }} />
            )) : null}
            {view === "office" ? (
              <>
                {NOTE_POS.slice(0, pins).map((n: { x: number; y: number; r: number }, i: number) => (
                  <div key={`pin-${i}`} style={{ position: "absolute", left: `${(694 + i * 14) / 11.52}%`, top: `${(600 + (i % 2) * 6) / 8.64}%`, width: `${12 / 11.52}%`, height: `${15 / 8.64}%`, zIndex: 3, transform: `rotate(${n.r}deg)`, pointerEvents: "none" }}>
                    <div className="pbo-fx" style={{ position: "relative", width: "100%", height: "100%", borderRadius: 1, background: "#fffdf3", boxShadow: "0 1px 2px rgba(0,0,0,.45)", animation: "pboPin .5s ease-out both" }} />
                  </div>
                ))}
                <button type="button" title="📋 일일 업무보고 게시판 열기" aria-label="일일 업무보고 게시판 열기" onClick={openBoard}
                  style={{ position: "absolute", left: `${790 / 11.52}%`, top: `${606 / 8.64}%`, transform: "translate(-50%,-50%)", zIndex: 3200, width: "clamp(22px, 2.6vw, 30px)", height: "clamp(22px, 2.6vw, 30px)", padding: 0, borderRadius: 999, border: "1px solid rgba(17,17,20,.14)", background: "rgba(255,255,255,.88)", fontSize: "clamp(11px, 1.2vw, 15px)", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 6px rgba(0,0,0,.22)" }}>📋</button>
              </>
            ) : null}
            {NAV_DBG ? <canvas ref={navCv} width={1152} height={864} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 5000, pointerEvents: "none" }} /> : null}
            <div style={{ position: "absolute", inset: 0, zIndex: 2990, pointerEvents: "none", background: tint.c, opacity: tint.o, transition: "opacity 1.5s ease, background 1.5s ease" }} />
            {showEv && evUi ? (evUi.party ? <HouseParty paused={paused} reduced={reduced} /> : <EventFx fx={evUi.fx} stage={evUi.stage} />) : null}
          </div>

          {/* 봇 (모든 스테이지 공용 · 지금 보는 스테이지에 있는 봇만 보임) */}
          {IDS.map((id: BotId) => (
            <div key={`bot-${id}`} data-pbw-bot={id} ref={(el: HTMLDivElement | null) => { els(id).root = el; }} style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, display: "none", pointerEvents: "none" }}>
              <div ref={(el: HTMLDivElement | null) => { els(id).sh = el; }} style={{ position: "absolute", borderRadius: "50%", background: "radial-gradient(ellipse at center, rgba(20,16,24,.5), rgba(20,16,24,0) 70%)" }} />
              <div ref={(el: HTMLDivElement | null) => { els(id).box = el; }} style={{ position: "absolute", transformOrigin: "50% 100%" }}>
                {[2, 1, 0].map((part: number) => (
                  <div key={part} ref={(el: HTMLDivElement | null) => { const e = els(id); if (part === 0) e.l0 = el; else if (part === 1) e.l1 = el; else e.l2 = el; e.row = -1; }}
                    role={part === 0 ? "img" : undefined} aria-label={part === 0 ? NAMES[id] : undefined}
                    style={{ position: "absolute", inset: 0, backgroundImage: `url(${W_ATL[id]})`, backgroundSize: "400% 400%", backgroundRepeat: "no-repeat" }} />
                ))}
              </div>
            </div>
          ))}
          </div>
          {IDS.map((id: BotId) => (
            <div key={`tag-${id}`} ref={(el: HTMLDivElement | null) => { els(id).tag = el; }} style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, zIndex: 3100, display: "none", pointerEvents: "none" }}>
              <div ref={(el: HTMLDivElement | null) => { els(id).zz = el; }} aria-hidden="true" style={{ display: "none", position: "absolute", left: 10, bottom: 8, width: 0, height: 0, animationPlayState: paused ? "paused" : "running" }}>
                {[0, 1, 2].map((i: number) => <span key={i} className="pbw-z" style={{ animationDelay: `${i * 1.1}s`, fontSize: `${11 + i * 2}px`, animationPlayState: paused ? "paused" : "running" }}>z</span>)}
              </div>
              <div ref={(el: HTMLDivElement | null) => { els(id).wrap = el; }} style={{ position: "absolute", left: 0, bottom: 0, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, transition: "transform .25s ease-out" }}>
                <div ref={(el: HTMLDivElement | null) => { els(id).bub = el; }} className="pbo-pop" style={{ display: "none", background: "#fffdf7", color: "#3a2a1c", border: "1.5px solid #6b4a2c", borderRadius: 10, padding: "2px 8px", fontSize: "clamp(9.5px, 1.15vw, 12.5px)", lineHeight: 1.3, width: "max-content", maxWidth: "clamp(110px, 16vw, 170px)", textAlign: "center", boxShadow: "0 2px 0 rgba(107,74,44,.35)", fontWeight: 600 }} />
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1, padding: "1px 6px 2px", borderRadius: 5, background: "rgba(28,20,14,.74)", fontSize: "clamp(9.5px, 1.1vw, 12px)", lineHeight: 1.2, color: id === "grok" ? "#ffe27a" : "#ffffff", width: "max-content", fontWeight: 800, letterSpacing: ".06em" }}>
                  {NAMES[id]}
                </div>
              </div>
            </div>
          ))}

          </div>
          {/* 시계 · 이동 중 */}
          <div style={{ position: "absolute", left: 8, top: 8, zIndex: 3300, display: "flex", flexWrap: "wrap", gap: 4, maxWidth: "70%", pointerEvents: "none" }}>
            <div style={{ padding: "2px 9px", borderRadius: 9, background: "rgba(255,253,249,.78)", border: "1px solid rgba(255,255,255,.8)", boxShadow: "0 2px 8px rgba(80,60,30,.12)", color: "#2a251f", fontSize: "clamp(10px, 1.1vw, 12.5px)", fontWeight: 700, lineHeight: 1.6, backdropFilter: "blur(6px)", fontVariantNumeric: "tabular-nums" }}>
              ◷ 서울 {clock}{speed > 1 ? ` · ×${speed}` : " · 실시간"}{paused ? " · 일시정지" : ""}
            </div>
            {moving.length > 0 ? (
              <div style={{ padding: "2px 8px", borderRadius: 999, background: "rgba(20,14,10,.55)", color: "#fff", fontSize: "clamp(9.5px, 1vw, 12px)", lineHeight: 1.6 }}>
                🚶 이동 중 · {moving.map((id: BotId) => NAMES[id]).join("·")}
              </div>
            ) : null}
          </div>
          {occ[view].length === 0 ? (
            <div className="pbw-empty" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", zIndex: 3300, padding: "6px 14px", borderRadius: 12, background: "rgba(20,14,10,.62)", color: "#fff", fontSize: "clamp(11px, 1.3vw, 14px)", fontWeight: 700, textAlign: "center", pointerEvents: "none" }}>
              지금은 아무도 없어요{isNight ? " · 다들 충전 중 💤" : ""}<br /><span style={{ fontWeight: 500, fontSize: "0.88em", opacity: 0.85 }}>위 메뉴의 숫자 = 지금 그 스테이지에 있는 봇 수</span>
            </div>
          ) : null}
          {evUi ? (
            <div key={`ban-${evUi.key}`} className="lg-banw" style={{ position: "absolute", left: "50%", top: 8, transform: "translateX(-50%)", zIndex: 3400, display: "flex", justifyContent: "center", maxWidth: "92%", pointerEvents: showEv ? "none" : "auto" }}>
              <div className="pbo-pop lg-ban" style={{ marginTop: occ[view].length === 0 ? 0 : 26 }}>
                <span>{evUi.party ? "🍷 저녁 파티" : "🔔 이벤트"} · {evUi.name}</span>
                {!showEv ? <button type="button" className="lg-ban-go" onClick={() => go(evUi.stage)}>{STAGE_NAME[evUi.stage]} 보러가기 →</button> : null}
              </div>
            </div>
          ) : null}
        </div>
        <div className="hud-strip hud-gl" role="list" aria-label="팀원 바로가기">
          {IDS.map((id: BotId) => {
            const s = where(id);
            const zz = sleeping.indexOf(id) >= 0;
            const mv = moving.indexOf(id) >= 0;
            return (
              <button key={`pill-${id}`} type="button" role="listitem" className={`hud-pill${s !== null && s === view ? " here" : ""}`} onClick={() => jump(id)} aria-label={`${NAMES[id]} · ${zz ? "충전 중" : mv ? "이동 중" : s ? STAGE_NAME[s] : "퇴근"}`} title={`${NAMES[id]} · ${zz ? "충전 중" : mv ? "이동 중" : s ? STAGE_NAME[s] : "퇴근"}`}>
                <Head3 id={id} size={28} ring="#ffffff" />
                <span><b>{NAMES[id]}</b><small>{zz ? "💤 충전 중" : mv ? "🚶 이동 중" : s ? `${STAGE_ICON[s]} ${STAGE_NAME[s]}` : "퇴근"}</small></span>
              </button>
            );
          })}
        </div>
      </div>
      {schedOpen ? (
        <div className="hud-pop" onClick={() => setSchedOpen(false)}>
        <div className="hud-sheet hud-gl" role="dialog" aria-modal="true" aria-label="일과표" onClick={(ev: { stopPropagation: () => void }) => ev.stopPropagation()}>
          <div className="hud-h"><h3>🗓 일과표</h3><span>DAILY SCHEDULE</span><button type="button" className="hud-x" aria-label="닫기" onClick={() => setSchedOpen(false)}>✕</button></div>
          <div className="hud-mut" style={{ fontSize: 12, lineHeight: 1.55, marginBottom: 10 }}>서울 실제 시각 기준 일과 (평일 = 월~금 · 주말 = 토·일). 배속을 올리면 시계가 빨라지고, 다른 스테이지를 보고 있어도 모두 계속 움직여요. 저녁 6시대에는 핀돌 하우스 파티가 열릴 수 있어요.</div>
          <div className="hud-sch">
            {IDS.map((id: BotId) => (
              <div key={`sch-${id}`} className="hud-sch-row">
                <Head3 id={id} size={30} ring="#ffffff" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 800 }}><span style={{ fontSize: 14, letterSpacing: ".05em" }}>{NAMES[id]}</span> <span style={{ fontWeight: 600, color: "#2f9a63" }}>· 지금: {nowActs[id]}</span></div>
                  <div className={`hud-sub${id === "grok" ? " ceo" : ""}`} style={{ marginBottom: 2 }}>{TITLE[id]}</div>
                  <div className="hud-mut" style={{ display: "flex", flexWrap: "wrap", gap: "2px 10px" }}>
                    {SCHED[id].filter((b: Blk) => b[0] === WK).map((b: Blk, i: number) => <span key={`w${i}`}>{b[1]} {STAGE_ICON[b[3]]} {b[5]}</span>)}
                  </div>
                  <div className="hud-mut" style={{ display: "flex", flexWrap: "wrap", gap: "2px 10px", opacity: 0.8 }}>
                    {SCHED[id].filter((b: Blk) => b[0] !== WK).map((b: Blk, i: number) => <span key={`x${i}`}>[{b[0] === WE ? "주말" : b[0] === "0123456" ? "매일" : b[0].split("").map((c: string) => W_DOW[parseInt(c, 10)]).join("")}] {b[1]} {STAGE_ICON[b[3]]} {b[5]}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      ) : null}
      {repOpen ? (
        <div className="hud-pop" onClick={() => setRepOpen(false)}>
          <div className="hud-sheet hud-gl hud-rp" role="dialog" aria-modal="true" aria-label="업무보고" onClick={(ev: { stopPropagation: () => void }) => ev.stopPropagation()}>
            <div className="hud-h"><h3>📋 업무보고</h3><span>REPORT CENTER</span><button type="button" className="hud-x" aria-label="닫기" onClick={() => setRepOpen(false)}>✕</button></div>
            <ReportBoard />
          </div>
        </div>
      ) : null}

      {/* 하단 플로팅 컨트롤: 재생 · 배속 · 카메라 (업무보고 · 일과표는 상단 스페이스 메뉴) */}
      <nav className="hud-dock hud-gl" role="toolbar" aria-label="시간 · 카메라 조작">
        <div className="hud-row">
          <button type="button" className="hud-b pri" onClick={() => setPaused((p: boolean) => !p)} aria-pressed={paused} aria-label={paused ? "재생" : "일시정지"} title={paused ? "재생" : "일시정지"}>{paused ? "▶" : "Ⅱ"}</button>
          <div className="hud-grp" role="group" aria-label="배속">
            {[1, 10, 60, 300].map((n: number) => (
              <button key={n} type="button" className={`hud-b${speed === n ? " on" : ""}`} onClick={() => setSpd(n)} aria-pressed={speed === n}>{n === 1 ? "실시간" : `×${n}`}</button>
            ))}
          </div>
        </div>
        <div className="hud-row">
          <div className="hud-grp" role="group" aria-label="카메라 확대" style={{ flex: "1 1 auto" }}>
            <button type="button" className="hud-b" aria-label="축소" title="축소" disabled={zoomUi <= 1} onClick={() => zoomBtn(1 / 1.5)}>−</button>
            <button type="button" className="hud-b hud-zl" aria-label="원래 크기" title="원래 크기로" disabled={zoomUi <= 1} onClick={() => zoomBtn(0)}>{zoomUi.toFixed(1)}×</button>
            <button type="button" className="hud-b" aria-label="확대" title="확대" disabled={zoomUi >= Z_MAX} onClick={() => zoomBtn(1.5)}>+</button>
          </div>
        </div>
      </nav>
      </section>
      <div className="hud-mbar hud-gl">
        <button type="button" className="hud-b solo" onClick={() => hudMenu(null)}>← 오피스</button>
        <nav className="hud-seg" aria-label="메인 메뉴">
          <button type="button" onClick={() => window.dispatchEvent(new Event("pbo-crew"))}>INTRODUCE</button>
          <button type="button" className="on" onClick={() => hudMenu(null)}>SPACE</button>
        </nav>
        <div className="hud-hint">🔍 한 손가락 = 이동 · 두 손가락 = 확대 · 두 번 탭 = 원래대로 (PC: 드래그 · Ctrl/⌘+휠 · 더블클릭)</div>
      </div>
      {/* 직원 패널: 얼굴 · 이름 · 직함 · 지금 하는 일 · 위치 (누르면 그 스테이지로 이동) */}
      <div id="pbo-team" className="hud-card" style={{ margin: "0 10px", scrollMarginTop: 12 }}>
        <div className="hud-h">
          <h3>{CREW_NAME} <span className="hud-sub" style={{ display: "block", marginTop: 2 }}>{CREW_SUB} · 팀원 상태</span></h3>
          <div className="hud-met">
            <span>근무 중<b>{onStage}</b></span>
            <span>이동 중<b>{moving.length}</b></span>
            <span>충전 중<b>{sleeping.length}</b></span>
          </div>
        </div>
        <div className="hud-staff">
          {IDS.map((id: BotId) => {
            const s = where(id);
            const mv = moving.indexOf(id) >= 0;
            const zz = sleeping.indexOf(id) >= 0;
            const b = (botsRef.current as Record<BotId, BotRT>)[id];
            const dest = s ?? b.gStage;
            return (
              <button key={`emp-${id}`} type="button" className={`hud-emp${s !== null && s === view ? " here" : ""}`} onClick={() => jump(id)} title={dest ? `${STAGE_NAME[dest]} 보러가기` : NAMES[id]}>
                <div className="hud-emp-top">
                  <Head3 id={id} size={40} ring={id === "grok" ? "#f0d8a6" : "#3b3547"} />
                  <div style={{ minWidth: 0 }}>
                    <b style={{ letterSpacing: ".05em" }}>{NAMES[id]}</b>
                    <small className="hud-sub">{TITLE[id]}</small>
                  </div>
                </div>
                <div className="hud-act">{nowActs[id] || "…"}</div>
                <span className={`hud-chip${zz ? " zz" : mv ? " mv" : s ? " go" : ""}`}>{zz ? `💤 충전 중${s ? ` · ${STAGE_NAME[s]}` : ""}` : mv ? `🚶 이동 중${dest ? ` → ${STAGE_NAME[dest]}` : ""}` : s ? `${STAGE_ICON[s]} ${STAGE_NAME[s]}` : "퇴근"}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const TEAM_INFO: [BotId, string, string][] = [
  ["grok", "사무실 01 CEO 룸 · 저녁엔 핀돌 하우스", "보라 바이저 골드 핀돌 헬멧·흰 후디·진주빛 망토·흰 클로그"],
  ["tech", "사무실 02 테크룸 · 슈퍼차저", "검정 동그란 안경·흰 반팔 셔츠·백팩·검정 반바지·워커"],
  ["xer", "사무실 04 크리에이터 룸 · X 라이브", "검정 𝕏 캡·그레이 테크웨어·짐벌 카메라·백팩"],
  ["nyam", "사무실 03 탐험실 · 루프탑 · 핀돌 하우스 주방", "고글 얹은 아웃도어 캡·하이킹 재킷·배낭·등산화"],
  ["meme", "사무실 04 크리에이터 룸 · 루프탑 노을 촬영", "로켓 파티 고깔모자·선글라스·우주 티셔츠·보라 스니커즈"],
];
const SL_PLATE = I_SL_PLATE;
const SL_xer = I_SL_xer;
const SL_tech = I_SL_tech;
const SL_grok = I_SL_grok;
const SL_nyam = I_SL_nyam;
const SL_meme = I_SL_meme;
const DT_PLATE = I_DT_PLATE;
const DT_PHIN = I_DT_PHIN;
const RL_grok = I_RL_grok;
const RL_xer = I_RL_xer;
const RL_tech = I_RL_tech;
const RL_nyam = I_RL_nyam;
const RL_meme = I_RL_meme;
const DT_PORT = I_DT_PORT;
const PS_0 = I_PS_0;
const PS_1 = I_PS_1;
const PS_2 = I_PS_2;
const PS_3 = I_PS_3;
const PS_4 = I_PS_4;
const PS_5 = I_PS_5;
/* ───────── 캐릭터 선택 · 캐릭터 상세 (PHINDOL CREW) ───────── */
const CS_ORDER: BotId[] = ["xer", "tech", "grok", "nyam", "meme"];
// 숨쉬기 · 흔들기 · 고개 주기(초), 시작 지연(초), 흔들림 각도 — 캐릭터마다 다르게
const CS_IDLE: Record<BotId, number[]> = { grok: [3.6, 5.3, 4.4, -0.4, 0.8], xer: [3.1, 4.7, 3.8, -1.7, 1.1], tech: [3.9, 6.1, 5.2, -2.6, 0.7], nyam: [3.3, 5.6, 4.1, -0.9, 1], meme: [2.8, 4.3, 3.4, -2.1, 1.3] };
const CD_INFO: Record<BotId, { q: string; intro: string; at: [string, string, number][]; sk: [string, string][]; tags: string[] }> = {
  grok: { q: "상상은 현실이 되고, 콘텐츠는 세계로 간다.", intro: "PHIN은 핀돌 오피스의 대표이자 크리에이티브 디렉터예요. 다섯 AI 크리에이터를 이끌며 업무를 지시·조율하고, 콘텐츠와 프로젝트를 검토해 최종 보고까지 책임져요. 핀돌 오피스의 브랜드 방향과 전략을 세우는 리더예요.", at: [["💡", "기획력", 97], ["🎨", "크리에이티브", 96], ["🧭", "리더십", 93], ["🚀", "상상력", 93], ["🤝", "팀 시너지", 98]], sk: [["🎬", "콘텐츠 기획"], ["📦", "프로젝트 연출"], ["🌐", "브랜드 확장"]], tags: ["크리에이티브", "기획", "브랜딩", "AI", "테크", "우주", "디렉터"] },
  xer: { q: "모든 사람의 이야기는 한 편의 다큐가 된다.", intro: "PULSE는 X 커뮤니티와 팔로워를 직접 만나 인터뷰하고, 현장 중심의 다큐멘터리로 사람들의 이야기와 경험을 기록해요.", at: [["🎥", "현장 취재", 96], ["🎙️", "인터뷰", 94], ["💬", "스토리텔링", 95], ["🫶", "공감력", 97], ["⚡", "기동력", 90]], sk: [["🎥", "다큐 제작"], ["🎙️", "팔로워 인터뷰"], ["🔎", "커뮤니티 탐구"]], tags: ["다큐", "인터뷰", "X커뮤니티", "현장", "감성"] },
  tech: { q: "미래는 먼저 써 본 사람의 것.", intro: "NEX는 IT와 전자제품을 탐구하고 CES 같은 글로벌 전시회를 조사해요. 신기술을 직접 체험하고 시장 흐름을 분석해 리뷰 콘텐츠로 만들어요.", at: [["🔬", "분석력", 97], ["💻", "IT 지식", 98], ["🧪", "체험", 92], ["📈", "트렌드", 91], ["📝", "리뷰", 94]], sk: [["🔬", "제품 리뷰"], ["🛰️", "전시회 리서치"], ["📈", "시장 분석"]], tags: ["IT", "CES", "신기술", "가젯", "리뷰"] },
  nyam: { q: "맛있는 곳엔 늘 좋은 이야기가 있다.", intro: "SAVOR는 국내외 맛집과 여행지, 아웃도어 장소를 발굴하고 글램핑·캠핑 콘텐츠를 기획하는 라이프스타일 큐레이터예요.", at: [["🍜", "미식", 98], ["🗺️", "탐험", 95], ["🏕️", "캠핑", 92], ["📸", "큐레이션", 93], ["😋", "먹방력", 96]], sk: [["🍜", "맛집 탐색"], ["🗺️", "여행 코스"], ["🏕️", "글램핑 기획"]], tags: ["맛집", "여행", "캠핑", "글램핑", "라이프스타일"] },
  meme: { q: "오늘의 밈이 내일의 문화가 된다.", intro: "MIMIC은 인터넷 밈과 유머 콘텐츠를 만들고, X와 SNS의 바이럴 트렌드를 찾아 파티와 커뮤니티 이벤트를 기획해요.", at: [["😂", "유머", 98], ["🔥", "바이럴", 96], ["🎉", "파티력", 97], ["📡", "트렌드", 94], ["🎭", "엔터", 93]], sk: [["😂", "밈 제작"], ["📡", "트렌드 탐색"], ["🎉", "파티 기획"]], tags: ["밈", "트렌드", "파티", "바이럴", "엔터"] },
};
// 감정 · 포즈 (아틀라스 칸 = 행*4+열)
const CD_POSE: [number, string][] = [[6, "인사"], [7, "환호"], [9, "업무"], [12, "커피"], [13, "건배"], [14, "충전"]];
function CsSpr(props: { id: BotId; cell: number; idle?: boolean }) {
  const r = Math.floor(props.cell / 4), c = props.cell % 4;
  const hd = W_HEAD[props.id];
  const k = CS_IDLE[props.id];
  const bg = { backgroundImage: `url(${W_ATL[props.id]})`, backgroundSize: "400% 400%", backgroundPosition: `${c * 33.333}% ${r * 33.333}%` };
  const st = { "--b": `${k[0]}s`, "--s": `${k[1]}s`, "--h": `${k[2]}s`, "--d": `${k[3]}s`, "--a": k[4], "--o": `${hd[0] * 100}%` } as Record<string, string | number>;
  return (
    <div className={props.idle === false ? "cs-spr" : "cs-spr cs-sw"} style={st}>
      <div className="cs-br" style={bg} />
      {props.idle === false ? null : <div className="cs-hd" style={{ ...bg, clipPath: `inset(0 0 ${100 - hd[0] * 100 - 1.5}% 0)` }} />}
    </div>
  );
}
// 라인 아이콘 (24×24, 선)
const IC: Record<string, string> = {
  cam: "M4 8h3l2-2h6l2 2h3v11H4zM8.5 13a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0",
  lap: "M5 6h14v9H5zM3 18h18",
  crown: "M4 17l-1-9 5 4 4-6 4 6 5-4-1 9zM5 20h14",
  mtn: "M3 19l6-9 4 5 3-4 5 8zM8 6.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
  rocket: "M12 3c3 2 5 6 4 11l-4 3-4-3c-1-5 1-9 4-11zM9 16l-2 4M15 16l2 4M10.5 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
  bars: "M5 19v-4M10 19v-7M15 19V9M20 19V5",
  chip: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
  plane: "M3 13l18-7-5 14-3-6zM13 14l8-8",
  pad: "M7 9h10a4 4 0 0 1 3.5 6.5l-1 1a2 2 0 0 1-3-.5L15 14H9l-1.5 2a2 2 0 0 1-3 .5l-1-1A4 4 0 0 1 7 9zM8.5 10.5v3M7 12h3M15.5 12h.01M17.5 12h.01",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.6 1 2.5h6c0-.9.2-1.7 1-2.5A6 6 0 0 0 12 3z",
  team: "M6 11a3 3 0 1 0 6 0a3 3 0 1 0-6 0M2.5 20c.5-3 3.2-5 6.5-5s6 2 6.5 5M14.5 8.5a2.5 2.5 0 1 1 2.5 4M17 15.2c2.2.4 4 2 4.5 4.8",
  layer: "M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5",
  globe: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M3 12h18M12 3c3.5 3.5 3.5 14.5 0 18M12 3c-3.5 3.5-3.5 14.5 0 18",
  target: "M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 12h.01",
  user: "M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21c.8-4 4-6 8-6s7.2 2 8 6",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  shirt: "M8 4L3 7l2 4 3-1v10h8V10l3 1 2-4-5-3c-.8 1.6-2.3 2.3-4 2.3S8.8 5.6 8 4z",
  box: "M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10",
  play: "M8 5v14l11-7z",
  star: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z",
  booth: "M3 9l2-5h14l2 5zM3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3M5 12v8h14v-8M10 20v-5h4v5",
  vr: "M4 8h16a1 1 0 0 1 1 1v6a2 2 0 0 1-2 2h-4l-2-2.5h-2L9 17H5a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1z",
  trend: "M3 19l6-6 4 4 8-8M15 9h6v6",
  heart: "M12 20s-7-4.4-9-9a4.6 4.6 0 0 1 9-3 4.6 4.6 0 0 1 9 3c-2 4.6-9 9-9 9z",
  playsq: "M4 5h16v14H4zM10 9v6l5-3z",
  playc: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M10 8.5v7l6-3.5z",
  flame: "M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-8z",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6",
  fork: "M7 3v6a2 2 0 0 0 4 0V3M9 3v18M16 3c-1.7 0-3 2.2-3 5s1.3 4 3 4v9M16 3v18",
  pin: "M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM10 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  tent: "M12 4L3 20h18zM9 20l3-6 3 6",
  mtn2: "M3 19l6-10 4 6 2.5-3.5L21 19z",
  book: "M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3zM21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21z",
  wave: "M3 11v2M6.5 8v8M10 4v16M13.5 7v10M17 9.5v5M20.5 11v2",
  clap: "M4 10h16v10H4zM4 10l1-5h15l-1 5M8.5 5l-1 5M13 5l-1 5M17.5 5l-1 5M10 13.5v4l3.5-2z",
  mega: "M3 10v4h3l7 4V6L6 10zM16 9a4 4 0 0 1 0 6M19 7a7 7 0 0 1 0 10",
  cal: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z",
  head: "M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z",
  inv: "M7 5l2 2M17 5l-2 2M6 9h12v6H6zM4 11v4M20 11v4M8 15l-2 3M16 15l2 3M9.5 11.5h.01M14.5 11.5h.01"
};
function Ico(props: { n: string; s?: number }) {
  const s = props.s ?? 18;
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={IC[props.n]} /></svg>;
}
// 선택 화면 시안 레이어(위치 %): 무대 판 · 캐릭터 컷아웃
const SL_GEO: Record<BotId, number[]> = { xer: [2.02, 56.65, 17.43, 38.91], tech: [21.79, 56.40, 15.94, 39.16], grok: [36.98, 54.63, 26.04, 42.21], nyam: [63.34, 56.15, 15.94, 39.42], meme: [80.55, 53.11, 17.22, 42.46] };
const SL_IMG: Record<BotId, string> = { grok: SL_grok, xer: SL_xer, tech: SL_tech, nyam: SL_nyam, meme: SL_meme };
const RL_IMG: Record<BotId, string> = { grok: RL_grok, xer: RL_xer, tech: RL_tech, nyam: RL_nyam, meme: RL_meme };
const SL_ICON: Record<BotId, string> = { grok: "crown", xer: "cam", tech: "lap", nyam: "mtn", meme: "rocket" };
const SL_SHORT: Record<BotId, string> = { grok: "CREATIVE DIRECTOR", xer: "DOCUMENTARY", tech: "TECH RESEARCHER", nyam: "FOOD & TRAVEL", meme: "DIGITAL CULTURE" };
const SL_FIELD: Record<BotId, string> = { grok: "브랜드 · 기획 · 총괄", xer: "다큐 · 현장 · 스토리", tech: "IT · 리뷰 · 시장분석", nyam: "맛집 · 여행 · 라이프", meme: "밈 · 트렌드 · 파티" };
const SL_CHIP: [string, string, BotId][] = [["cam", "콘텐츠 제작", "xer"], ["bars", "트렌드 분석", "grok"], ["chip", "IT · 테크 리뷰", "tech"], ["plane", "맛집 · 여행", "nyam"], ["pad", "밈 · 문화", "meme"]];
const SL_RAIL: BotId[] = ["grok", "xer", "tech", "nyam", "meme"];
// PHIN 상세(시안 그대로)
const DT_GEO = [21.71, 23.00, 78.29, 37.74];
const PH_INFO = {
  q: "아이디어를 가치로, 크리에이티브를 현실로.",
  intro: "PHINDOL OFFICE의 대표로서 팀의 방향을 설정하고, 각 크리에이터의 콘텐츠를 총괄 기획·검토하며 가치를 만들어가는 크리에이티브 디렉터입니다.",
  at: [["target", "전략 기획력", 99], ["user", "리더십", 99], ["bulb", "창의적 비전", 98], ["eye", "콘텐츠 통찰력", 97], ["bolt", "실행 추진력", 99]] as [string, string, number][],
  sk: [["bulb", "전략 수립"], ["team", "팀 빌딩"], ["layer", "콘텐츠 총괄"], ["rocket", "신규 사업"], ["globe", "글로벌 확장"]] as [string, string][],
  tags: ["대표", "크리에이티브", "전략", "글로벌", "PHINDOL"]
};
const PH_POSE: [string, string][] = [[PS_0, "웃음"], [PS_1, "두 손 모음"], [PS_2, "팔짱"], [PS_3, "생각"], [PS_4, "태블릿"], [PS_5, "윙크"]];
// sc = 장면(2x 고해상도), fg = 장면에서 오려 낸 캐릭터(장면과 같은 크기·같은 픽셀, 플라이인용), pl = 캐릭터를 지운 흐린 플레이트(전환 중 배경)
const SC_IMG: Partial<Record<BotId, { sc: string; pt: string; em: string[]; fg: string; pl: string }>> = {
  tech:{sc:I_SC_tech_sc,fg:I_SC_tech_fg,pl:I_SC_tech_pl,pt:I_SC_tech_pt,em:[I_SC_tech_em0,I_SC_tech_em1,I_SC_tech_em2,I_SC_tech_em3,I_SC_tech_em4,I_SC_tech_em5]},
  xer:{sc:I_SC_xer_sc,fg:I_SC_xer_fg,pl:I_SC_xer_pl,pt:I_SC_xer_pt,em:[I_SC_xer_em0,I_SC_xer_em1,I_SC_xer_em2,I_SC_xer_em3,I_SC_xer_em4,I_SC_xer_em5]},
  nyam:{sc:I_SC_nyam_sc,fg:I_SC_nyam_fg,pl:I_SC_nyam_pl,pt:I_SC_nyam_pt,em:[I_SC_nyam_em0,I_SC_nyam_em1,I_SC_nyam_em2,I_SC_nyam_em3,I_SC_nyam_em4,I_SC_nyam_em5]},
  meme:{sc:I_SC_meme_sc,fg:I_SC_meme_fg,pl:I_SC_meme_pl,pt:I_SC_meme_pt,em:[I_SC_meme_em0,I_SC_meme_em1,I_SC_meme_em2,I_SC_meme_em3,I_SC_meme_em4,I_SC_meme_em5]}
};
// 상세 장면(시안 좌측 장면 그대로) · 패널 텍스트(시안 그대로) · 눈 위치(장면 비율 x1,y1,x2,y2 / 선택 컷아웃 비율)
type ScInfo = { t: string; ic: string; q: string; intro: string; at: [string, string, number][]; sk: [string, string][]; tags: string[]; ps: string[]; eye: number[]; sel: number[] };
const SC_INFO: Partial<Record<BotId, ScInfo>> = {
  tech: { t: "TECH RESEARCHER", ic: "chip", q: "미래의 기술이, 오늘의 이야기가 된다.", intro: "전 세계의 최신 IT 기술과 신제품을 직접 경험하고, 시장 동향을 분석해 흥미롭고 깊이 있는 테크 콘텐츠로 전달하는 IT 리서처이자 리뷰어입니다.", at: [["chip", "기술 분석력", 98], ["booth", "시장 트렌드", 97], ["vr", "제품 이해도", 96], ["trend", "리뷰 기획력", 94], ["heart", "인사이트", 95]], sk: [["chip", "신제품 분석"], ["vr", "실물 체험/리뷰"], ["bars", "시장 리서치"], ["playsq", "테크 콘텐츠"]], tags: ["CES", "신제품", "IT리뷰", "미래기술", "AI"], ps: ["아이디어", "궁금", "촬영", "VR 체험", "리뷰 작업", "신남"], eye: [0.5059, 0.3865, 0.6398, 0.3744], sel: [0.429, 0.259, 0.65, 0.244] },
  xer: { t: "SOCIAL INTELLIGENCE CREATOR", ic: "wave", q: "사람들의 이야기에서, 다음 트렌드를 발견한다.", intro: "X 커뮤니티의 다양한 사람들을 직접 만나 이야기를 듣고, 그들의 경험과 인사이트를 다큐멘터리로 기록하는 소셜 크리에이터입니다.", at: [["bulb", "스토리 발굴력", 98], ["team", "인터뷰/소통력", 97], ["playc", "트렌드 분석력", 95], ["flame", "콘텐츠 연출력", 96], ["heart", "공감 스토리텔링", 97]], sk: [["cam", "인터뷰 취재"], ["clap", "다큐멘터리 제작"], ["team", "커뮤니티 운영"], ["wave", "트렌드 리포트"], ["book", "스토리 기획"]], tags: ["다큐멘터리", "인터뷰", "커뮤니티", "트렌드", "사람이야기"], ps: ["환호", "촬영", "생각", "메모", "태블릿", "여행 풍경"], eye: [0.3248, 0.4605, 0.4567, 0.4428], sel: [0.51, 0.266, 0.702, 0.266] },
  nyam: { t: "FOOD & TRAVEL CREATOR", ic: "tent", q: "맛있는 경험이, 가장 좋은 여행이 된다.", intro: "전국의 맛집과 숨은 여행지를 발굴하고, 직접 경험한 리얼한 맛과 여행 스토리를 콘텐츠로 전하는 푸드·트래블 크리에이터입니다.", at: [["fork", "맛집 탐색력", 98], ["mtn2", "여행 기획력", 97], ["cam", "콘텐츠 연출력", 96], ["flame", "현장 경험치", 95], ["heart", "트렌드 감각", 94]], sk: [["fork", "맛집 큐레이션"], ["pin", "여행 코스 기획"], ["cam", "촬영/편집"], ["tent", "아웃도어 콘텐츠"]], tags: ["맛집", "여행", "글램핑", "캠핑", "아웃도어"], ps: ["맛있다", "먹방", "촬영", "커피", "기타", "캠프파이어"], eye: [0.4232, 0.5008, 0.5512, 0.4807], sel: [0.36, 0.284, 0.567, 0.269] },
  meme: { t: "PARTY & MEME CREATOR", ic: "inv", q: "밈은 문화고, 파티는 콘텐츠다!", intro: "전 세계의 밈과 트렌드 문화를 빠르게 포착하고 재치있는 콘텐츠로 확산하는 파티 & 밈 컬처 크리에이터입니다.", at: [["flame", "밈 트렌드 감각", 99], ["bolt", "바이럴 기획력", 97], ["team", "커뮤니티 영향력", 98], ["spark", "이벤트 연출력", 96], ["heart", "콘텐츠 센스", 97]], sk: [["vr", "밈 큐레이션"], ["mega", "바이럴 확산"], ["cal", "이벤트 기획"], ["head", "DJ/파티 연출"], ["playsq", "숏폼 제작"]], tags: ["밈", "파티", "트렌드", "커뮤니티", "컬처"], ps: ["신남", "하트", "노트북", "DJ", "파티", "무대"], eye: [0.3937, 0.4589, 0.5807, 0.4364], sel: [0.37, 0.33, 0.60, 0.315] }
};
function MainBar(props: { at: "intro" | "space"; dark?: boolean; back?: () => void; intro: () => void; space: () => void; menu: () => void }) {
  return (
    <header className={`mb${props.dark ? " dk" : ""}`}>
      {props.back ? <button type="button" className="mb-ic mb-bk" onClick={props.back} aria-label="캐릭터 선택으로 돌아가기">‹</button> : null}
      <button type="button" className="mb-brand" onClick={props.intro} aria-label="PHINDOL OFFICE 처음 화면"><i>P</i><b>PHINDOL OFFICE<small>AI CREATIVE STUDIO</small></b></button>
      <nav className="mb-seg" aria-label="메인 메뉴">
        <button type="button" className={props.at === "intro" ? "on" : ""} aria-current={props.at === "intro" ? "page" : undefined} onClick={props.intro}>INTRODUCE</button>
        <button type="button" className={props.at === "space" ? "on" : ""} aria-current={props.at === "space" ? "page" : undefined} onClick={props.space}>SPACE</button>
      </nav>
      <button type="button" className="mb-ic" onClick={props.menu} aria-label="메뉴 · 팀" title="메뉴 · 팀">☰</button>
    </header>
  );
}
function DtFig(props: { id: BotId; pose: number | null }) {
  if (props.id !== "grok") return props.pose === null ? <div className="dt-alt dt-sw" key="a-st"><span className="dt-so" style={{ backgroundImage: `url(${SL_IMG[props.id]})` }} /></div> : <div className="dt-alt" key={`a${props.pose}`}><CsSpr id={props.id} cell={props.pose} /></div>;
  return <div className="dt-sw"><div className="dt-ph" style={{ backgroundImage: `url(${DT_PHIN})` }} /></div>;
}
function Crew(props: { sel: BotId; setSel: (id: BotId) => void; mode: string; setMode: (m: string) => void; leave: (to: string) => void }) {
  const { sel, mode } = props;
  const [tr, setTr] = useState<string>("");
  const [pose, setPose] = useState<number | null>(null);
  const [more, setMore] = useState<boolean>(false);
  const root = useRef<HTMLDivElement | null>(null);
  const anims = useRef<Animation[]>([]);
  const tm = useRef<number>(0);
  useEffect(() => {
    const r = root.current;
    if (r) { r.querySelectorAll(".sl,.dt").forEach((e: Element) => { (e as HTMLElement).scrollTop = 0; }); }
    return () => { window.clearTimeout(tm.current); anims.current.forEach((a: Animation) => a.cancel()); anims.current = []; };
  }, []);
  const rm = typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = (): void => { if (tr) return; setPose(null); setMore(false); setTr("go"); };
  const back = (): void => { if (tr) return; setTr("back"); };
  const fin = useRef<() => void>(() => undefined);
  useEffect(() => {
    const r = root.current;
    if (!tr || !r) { anims.current.forEach((a: Animation) => a.cancel()); anims.current = []; fin.current = () => undefined; return; }
    const q = (s: string): HTMLElement | null => r.querySelector(s) as HTMLElement | null;
    const qa = (s: string): HTMLElement[] => Array.prototype.slice.call(r.querySelectorAll(s)) as HTMLElement[];
    const rev = tr === "back";
    const T = rm ? 220 : rev ? 520 : 680, E = "cubic-bezier(.45,0,.25,1)";
    const run = (el: HTMLElement | null, k: Keyframe[], dl: number, du: number, ea?: string): Animation | null => {
      if (!el) return null;
      let a: Animation;
      try { a = el.animate(k, { duration: du, delay: dl, easing: ea || E, fill: "both" }); } catch (er) { return null; }
      anims.current.push(a);
      return a;
    };
    const O0 = { opacity: 0 }, O1 = { opacity: 1 };
    let raf = 0, wd = 0, ended = false;
    const t0 = performance.now();
    const off = (): void => { cancelAnimationFrame(raf); window.clearTimeout(tm.current); window.clearTimeout(wd); document.removeEventListener("visibilitychange", onVis); };
    const commit = (): void => { try { props.setMode(rev ? "sel" : "det"); } finally { setTr(""); } };
    // 끝내기는 한 번만: 타이머·워치독·탭 숨김·오류 어느 쪽이 먼저 와도 상세(또는 선택)로 확정
    const done = (): void => { if (ended) return; ended = true; off(); commit(); };
    const finAll = (): void => { anims.current.forEach((a: Animation) => { try { a.finish(); } catch (er) { try { a.cancel(); } catch (er2) { /* noop */ } } }); };
    const finish = (): void => { if (ended) return; finAll(); done(); };
    // 스킵: 짧은 전환이라 시작 0.25초 동안만 무시(연속 탭 방지), 이후 탭 한 번이면 즉시 상세로
    const skip = (): void => { if (ended || performance.now() - t0 < 250) return; finish(); };
    const onVis = (): void => { if (document.hidden) finish(); };
    fin.current = skip;
    document.addEventListener("visibilitychange", onVis);
    const W = window.innerWidth, H = window.innerHeight;
    const from = q(".sl-ch.on .sl-sp"), to = q(".dt-fw");
    const fr = from ? from.getBoundingClientRect() : null, tt = to ? to.getBoundingClientRect() : null;
    // 상세 등장: 모든 요소가 아래→위 한 방향으로
    const rise = (p0: number): void => {
      run(q(".dt .mb"), [O0, O1], p0 + 60, 220, "ease-out");
      run(q(".dt-pn"), [{ transform: "translateY(18px)" }, { transform: "none" }], p0 - 40, 420, "cubic-bezier(.2,.8,.2,1)");
      qa(".dt-pn > *").forEach((el: HTMLElement, i: number) => run(el, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], p0 + 80 + Math.min(i, 10) * 25, 220, "ease-out"));
      run(q(".dt-rail"), [{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }], p0 + 200, 240, "cubic-bezier(.2,.8,.2,1)");
    };
    const clearSel = (du: number, dim: number): void => {
      qa(".sl .mb, .sl-cards, .sl-go, .sl-now, .sl-pnl").forEach((el: HTMLElement) => run(el, [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(12px)" }], 0, 170, "linear"));
      if (dim < 1) run(q(".sl-st"), [O1, { opacity: dim }], 0, du, "ease-out");
      const ox = q(".sl-ch.on") ? (q(".sl-ch.on") as HTMLElement).getBoundingClientRect() : null;
      qa(".sl-ch:not(.on)").forEach((el: HTMLElement) => {
        const b = el.getBoundingClientRect(), d = ox && b.left + b.width / 2 < ox.left + ox.width / 2 ? -1 : 1;
        run(el, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translate(${d * 34}px,26px) scale(.9)` }], 0, du, "ease-out");
      });
      run(from, [O0, O0], 0, T);
    };
    // ───── v45 선택↔상세 전환: 5명 공통 '캐릭터 플라이인' ─────
    //  PHIN(v42)과 같은 방식을 PULSE·NEX·SAVOR·MIMIC 에도 그대로 적용. 캐릭터 그림만 따로 떨어져 나와, 선택 화면 자리에서 상세 장면 속 자기 자리로
    //  날아가며 커지고(transform·opacity만), 그 사이 상세 화면은 뒤에서 만들어짐.
    //  착지 대상(fig): PHIN = 상세 앉은 그림(.dt-fw 상자에 DT_PHIN) · 장면 4명 = 장면 그림 상자(.dt-sc.scn) 전체 크기의 캐릭터 컷아웃(SC_IMG.fg, 장면과 같은 픽셀)
    //  → 착지 순간 컷아웃이 장면 속 캐릭터와 한 픽셀도 다르지 않게 겹침. 장면 쪽은 캐릭터를 지우고 흐린 플레이트(SC_IMG.pl)로 시작해 착지 직전 선명한 장면으로 초점이 맞춰짐.
    const ph0 = sel === "grok", scd = SC_INFO[sel], scEl = q(".dt-sc.scn"), vpEl = q(".dt-vp"), plEl = q(".dt-scpl"), cl = q(".cx-cl");
    const gd = q(".cx-gd"), gh = q(".cx-gh");
    const fig: { box: DOMRect; de: number[]; se: number[]; scn: boolean } | null = ph0
      ? (tt && tt.height > 0 ? { box: tt, de: [0.389, 0.457, 0.599, 0.454], se: [0.435, 0.264, 0.589, 0.263], scn: false } : null)
      : scd && scEl ? { box: scEl.getBoundingClientRect(), de: scd.eye, se: scd.sel, scn: true } : null;
    const pt = (b: DOMRect, fx: number, fy: number): number[] => [b.left + fx * b.width, b.top + fy * b.height];
    // 상세 장면 카드 모양으로 컷아웃을 잘라 주는 창(화면 좌표, 변형 없는 래퍼라 clip-path가 화면 기준)
    const clipTo = (): string[] => {
      const v = vpEl ? vpEl.getBoundingClientRect() : null;
      const rad = vpEl ? parseFloat(window.getComputedStyle(vpEl).borderTopLeftRadius) || 0 : 0;
      const c0 = `inset(0px 0px 0px 0px round ${rad.toFixed(1)}px)`;
      return v ? [c0, `inset(${v.top.toFixed(1)}px ${(W - v.right).toFixed(1)}px ${(H - v.bottom).toFixed(1)}px ${v.left.toFixed(1)}px round ${rad.toFixed(1)}px)`] : [c0, c0];
    };
    try {
    if (rm) {
      run(q(".sl"), rev ? [O0, O1] : [O1, O0], 0, T, "linear");
      run(q(".dt"), rev ? [O1, O0] : [O0, O1], 0, T, "linear");
    } else if (rev) {
      // 뒤로(0.52초): 패널이 아래로 빠지고, 상세 캐릭터가 선택 화면 제자리로 날아가 서 있는 모습으로 이어짐 (흰 플래시 없음)
      run(q(".dt-pn"), [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(36px)" }], 0, 240, "cubic-bezier(.4,0,1,1)");
      run(q(".dt-rail"), [O1, { opacity: 0, translate: "0 16px" }], 0, 180, "ease-in");
      run(q(".dt .mb"), [O1, O0], 0, 160, "linear");
      run(q(".dt"), [O1, { opacity: 1, offset: 0.25 }, O0], 0, 420, "linear");
      run(q(".sl"), [O0, { opacity: 1, offset: 0.42 }, O1], 0, 460, "linear");
      qa(".sl .mb, .sl-cards, .sl-go, .sl-now, .sl-pnl").forEach((el: HTMLElement, i: number) => run(el, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], 240 + i * 30, 220, "cubic-bezier(.2,.8,.2,1)"));
      qa(".sl-ch:not(.on)").forEach((el: HTMLElement) => run(el, [{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], 200, 280, "cubic-bezier(.2,.8,.2,1)"));
      run(from, [O0, O0], 0, T);
      if (fr && fr.height > 0 && fig && gd && gh) {
        const B = fig.box;
        if (ph0 && to) run(to, [O0, O0], 0, T);
        // 장면: 캐릭터가 떠나는 자리는 흐린 플레이트로 먼저 덮고(빈자리·이중 그림 없음), 카드 창도 화면 전체로 열림
        if (fig.scn) {
          if (plEl) run(plEl, [O0, { opacity: 1, offset: 0.16 }, O1], 0, T, "linear");
          if (cl) { const c = clipTo(); run(cl, [{ clipPath: c[1] }, { clipPath: c[0] }], 70, 400, "cubic-bezier(.5,0,.2,1)"); }
        }
        // 기준점: PHIN은 헬멧(상세 0.51/0.255·폭 0.645, 선택 0.50/0.15·폭 0.52), 장면 4명은 두 눈 가운데(눈 간격 비율로 배율)
        const SE = fig.se, DE = fig.de;
        const a0 = ph0 ? [0.51, 0.255] : [(DE[0] + DE[2]) / 2, (DE[1] + DE[3]) / 2], a1 = ph0 ? [0.5, 0.15] : [(SE[0] + SE[2]) / 2, (SE[1] + SE[3]) / 2];
        const sD = ph0 ? (0.52 * fr.width) / (0.645 * B.width)
          : Math.hypot((SE[2] - SE[0]) * fr.width, (SE[3] - SE[1]) * fr.height) / Math.max(1, Math.hypot((DE[2] - DE[0]) * B.width, (DE[3] - DE[1]) * B.height));
        const X0 = B.left + a0[0] * B.width, Y0 = B.top + a0[1] * B.height, X1 = fr.left + a1[0] * fr.width, Y1 = fr.top + a1[1] * fr.height;
        const tf = (bx: number, by: number, bw: number, bh: number, au: number[], X: number, Y: number, s: number): string => `translate(${(X - bx - s * au[0] * bw).toFixed(1)}px,${(Y - by - s * au[1] * bh).toFixed(1)}px) scale(${s.toFixed(4)})`;
        const lerp = (a: number, b: number, u: number): number => a + (b - a) * u;
        const path = (bx: number, by: number, bw: number, bh: number, au: number[], s0: number, s1: number): Keyframe[] => [0, 0.5, 1].map((u: number) => ({ transform: tf(bx, by, bw, bh, au, lerp(X0, X1, u), lerp(Y0, Y1, u) - Math.sin(u * Math.PI) * 22, Math.exp(lerp(Math.log(s0), Math.log(s1), u))), offset: u }));
        gd.style.left = `${B.left}px`; gd.style.top = `${B.top}px`; gd.style.width = `${B.width}px`; gd.style.height = `${B.height}px`; gd.style.transformOrigin = "0 0";
        gh.style.left = `${fr.left}px`; gh.style.top = `${fr.top}px`; gh.style.width = `${fr.width}px`; gh.style.height = `${fr.height}px`; gh.style.transformOrigin = "0 0";
        run(gd, path(B.left, B.top, B.width, B.height, a0, 1, sD), 70, 400, "cubic-bezier(.5,0,.2,1)");
        run(gd, [O1, { opacity: 1, offset: 0.42 }, { opacity: 0, offset: 0.72 }, O0], 70, 400, "linear");
        run(gh, path(fr.left, fr.top, fr.width, fr.height, a1, 1 / sD, 1), 70, 400, "cubic-bezier(.5,0,.2,1)");
        run(gh, [O0, { opacity: 0, offset: 0.38 }, { opacity: 1, offset: 0.68 }, O1], 70, 400, "linear");
      }
    } else if (fr && fr.height > 0 && fig && gd) {
      // 선택→상세(0.68초): 선택한 캐릭터가 제자리에서 떨어져 나와 앞으로 커지며 상세 속 자기 자리로 날아가 착지. 선택 UI는 사라지고 상세 화면은 뒤에서 스르르 만들어짐.
      //  날아가는 그림 = 상세의 그 캐릭터 그림 그대로(gd). 상세 상자에 원래 크기로 배치하고, 기준점(두 눈 가운데)을 선택 화면 눈 위치로 옮겨 s0로 줄인 상태에서 출발 → none(제자리)
      //  s0 = 선택 화면 눈 간격 / 상세 눈 간격. 서 있는 선택 컷아웃(gh)도 같은 눈 기준으로 같은 비율만큼 함께 커지며 처음 0.16초 안에 스르르 바뀜 → 얼굴·헬멧이 어긋나지 않음
      const ZOOM = "cubic-bezier(.3,.05,.2,1)";
      const B = fig.box, SE = fig.se, DE = fig.de;
      const s1 = pt(fr, SE[0], SE[1]), s2 = pt(fr, SE[2], SE[3]), d1 = pt(B, DE[0], DE[1]), d2 = pt(B, DE[2], DE[3]);
      const ms = [(s1[0] + s2[0]) / 2, (s1[1] + s2[1]) / 2], md = [(d1[0] + d2[0]) / 2, (d1[1] + d2[1]) / 2];
      const s0 = Math.max(0.03, Math.hypot(s2[0] - s1[0], s2[1] - s1[1]) / Math.max(1, Math.hypot(d2[0] - d1[0], d2[1] - d1[1])));
      clearSel(150, 0.5);
      run(q(".sl"), [O1, O1], 0, T, "linear");
      run(q(".dt"), [O0, { opacity: 0, offset: 0.10 }, { opacity: 1, offset: 0.62 }, O1], 0, T, "linear");
      if (ph0 && to) run(to, [O0, O0], 0, T);
      rise(60);
      const odx = md[0] - B.left, ody = md[1] - B.top, dtx = ms[0] - md[0], dty = ms[1] - md[1];
      gd.style.left = `${B.left}px`; gd.style.top = `${B.top}px`; gd.style.width = `${B.width}px`; gd.style.height = `${B.height}px`;
      gd.style.transformOrigin = `${odx.toFixed(2)}px ${ody.toFixed(2)}px`; gd.style.backgroundSize = "100% 100%"; gd.style.backgroundPosition = "0 0";
      run(gd, [{ transform: `translate(${dtx.toFixed(2)}px,${dty.toFixed(2)}px) scale(${s0.toFixed(5)})` }, { transform: "none" }], 0, T, ZOOM);
      // 장면: 착지 끝(92%~)에 컷아웃을 같은 픽셀의 장면 속 캐릭터로 넘겨줌 → 확정 순간 레일·상단바와 겹치는 부분도 튐 없음
      run(gd, fig.scn ? [O0, { opacity: 0, offset: 0.03 }, { opacity: 1, offset: 0.24 }, { opacity: 1, offset: 0.92 }, O0] : [O0, { opacity: 0, offset: 0.03 }, { opacity: 1, offset: 0.24 }, O1], 0, T, "linear");
      if (gh) {
        const ogx = ms[0] - fr.left, ogy = ms[1] - fr.top, kk = 1 / s0, gtx = md[0] - ms[0], gty = md[1] - ms[1];
        gh.style.left = `${fr.left}px`; gh.style.top = `${fr.top}px`; gh.style.width = `${fr.width}px`; gh.style.height = `${fr.height}px`;
        gh.style.transformOrigin = `${ogx.toFixed(2)}px ${ogy.toFixed(2)}px`; gh.style.backgroundSize = "100% 100%"; gh.style.backgroundPosition = "0 0";
        run(gh, [{ transform: "none" }, { transform: `translate(${gtx.toFixed(2)}px,${gty.toFixed(2)}px) scale(${kk.toFixed(5)})` }], 0, T, ZOOM);
        run(gh, [O1, { opacity: 1, offset: 0.03 }, { opacity: 0, offset: 0.24 }, O0], 0, T, "linear");
      }
      if (fig.scn) {
        // 장면: 캐릭터 자리는 흐린 플레이트(이중 그림 없음) → 착지 직전(80~92%) 선명한 장면으로 초점 이동. 컷아웃은 카드 밖으로 삐져나온 부분(발 등)이 카드 창 안으로 점점 잘려 들어감
        if (plEl) run(plEl, [O1, { opacity: 1, offset: 0.8 }, { opacity: 0, offset: 0.92 }, O0], 0, T, "linear");
        if (cl) { const c = clipTo(); run(cl, [{ clipPath: c[0] }, { clipPath: c[1] }], 0, T, ZOOM); }
      }
    } else {
      run(q(".sl"), rev ? [O0, O1] : [O1, O0], 0, 420, "linear");
      run(q(".dt"), rev ? [O1, O0] : [O0, O1], 0, 420, "linear");
      if (!rev) rise(200);
    }
    } catch (er) { window.setTimeout(finish, 0); }
    tm.current = window.setTimeout(done, T + 30);
    wd = window.setTimeout(finish, T + 500);
    return () => { window.clearTimeout(tm.current); window.clearTimeout(wd); cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", onVis); };
  }, [tr]);
  useEffect(() => {
    const k = (e: { key: string }): void => {
      if (tr) { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") fin.current(); return; }
      if (e.key === "Escape" && mode === "det") back();
    };
    const v = (): void => { if (root.current) root.current.classList.toggle("hid", document.hidden); };
    window.addEventListener("keydown", k); document.addEventListener("visibilitychange", v);
    return () => { window.removeEventListener("keydown", k); document.removeEventListener("visibilitychange", v); };
  });
  // 장면 그림 미리 디코드: 선택된 캐릭터의 장면·초상을 고르는 순간 미리 풀어 두어, 확대 시작 프레임이 끊기지 않게
  useEffect(() => {
    const d = SC_IMG[sel];
    if (!d || typeof Image === "undefined") return;
    [d.sc, d.pt, d.fg, d.pl].forEach((u: string) => { const im = new Image(); im.src = u; if (im.decode) im.decode().catch(() => undefined); });
  }, [sel]);
  const pick = (id: BotId): void => { if (id === sel) go(); else props.setSel(id); };
  const showSel = mode === "sel" || tr !== "", showDet = mode === "det" || tr !== "";
  const bar = (det: boolean) => <MainBar at="intro" dark={det} back={det ? back : undefined} intro={det ? back : () => undefined} space={() => props.leave("office")} menu={() => props.leave("team")} />;
  const ph = sel === "grok";
  const inf = CD_INFO[sel];
  const sd = SC_INFO[sel], si = SC_IMG[sel];
  const at: [string, string, number][] = ph ? PH_INFO.at : sd ? sd.at : inf.at;
  const sk: [string, string][] = ph ? PH_INFO.sk : sd ? sd.sk : inf.sk;
  const tags: string[] = ph ? PH_INFO.tags : sd ? sd.tags : inf.tags;
  const nPose = ph ? PH_POSE.length : sd ? sd.ps.length : CD_POSE.length;
  const hv = tr === "go" && !rm;
  return (
    <div ref={root} className={`cx${tr ? " tr" : ""}`}>
      {showSel ? (
        <div className={`sl${tr ? " pre" : ""}`} role="dialog" aria-label="캐릭터 선택">
          <i className="sl-bd" style={{ backgroundImage: `url(${SL_PLATE})` }} aria-hidden="true" />
          {bar(false)}
          <div className="sl-col">
            <div className="sl-st" style={{ backgroundImage: `url(${SL_PLATE})` }}>
              <h2 className="sl-vh">SELECT YOUR CHARACTER · {CREW_NAME} · {CREW_SUB}</h2>
              {CS_ORDER.map((id: BotId) => {
                const g = SL_GEO[id], k = CS_IDLE[id];
                const st = { left: `${g[0]}%`, top: `${g[1]}%`, width: `${g[2]}%`, height: `${g[3]}%`, "--b": `${k[0]}s`, "--s": `${k[1]}s`, "--h": `${k[2]}s`, "--d": `${k[3]}s`, "--a": k[4] * 0.8 } as Record<string, string | number>;
                const bg = { backgroundImage: `url(${SL_IMG[id]})` };
                return (
                  <button key={`sl-${id}`} type="button" className={`sl-ch${id === sel ? " on" : ""}`} style={st} aria-pressed={id === sel} aria-label={`${NAMES[id]} · ${TITLE[id]}${id === sel ? " · 한 번 더 누르면 캐릭터 정보" : ""}`} onClick={() => pick(id)}>
                    <i className="sl-gl" /><i className="sl-pd" />
                    <span className="sl-sp"><span className="sl-br" style={bg} /><span className="sl-hd" style={bg} /></span>
                  </button>
                );
              })}
            </div>
            <div className="sl-cards" role="listbox" aria-label="크루 캐릭터">
              {CS_ORDER.map((id: BotId) => (
                <button key={`sc-${id}`} type="button" role="option" aria-selected={id === sel} className={`sl-cd${id === sel ? " on" : ""}`} onClick={() => pick(id)}>
                  <Ico n={SL_ICON[id]} s={17} /><b>{NAMES[id]}</b><small>{SL_SHORT[id]}</small><em>{SL_FIELD[id]}</em>
                </button>
              ))}
            </div>
            <div className="sl-sd">
            <button type="button" className="sl-go" onClick={go}><Ico n="play" s={18} /><span>캐릭터 정보 보기</span><i aria-hidden="true">›</i></button>
            <div className="sl-now" aria-live="polite" key={`now-${sel}`}><b>{NAMES[sel]}</b> · {TITLE[sel]}</div>
            <section className="sl-pnl">
              <div className="sl-ph"><div><h3>{CREW_NAME}</h3><p>핀돌 크루 · 5명의 AI 크리에이터 팀</p></div><p>트렌드, 테크, 여행, 밈, 다큐까지<br />세상의 모든 이야기를 만드는<br />AI 크리에이티브 팀</p></div>
              <div className="sl-chips">
                {SL_CHIP.map((c: [string, string, BotId]) => <button key={c[1]} type="button" className={c[2] === sel ? "on" : ""} onClick={() => props.setSel(c[2])}><Ico n={c[0]} s={20} /><span>{c[1]}</span></button>)}
              </div>
            </section>
            </div>
          </div>
        </div>
      ) : null}
      {showDet ? (
        <div className={`dt${ph ? " ph" : ""}${sd ? ` th th-${sel}` : ""}${tr ? " pre" : ""}`} role="dialog" aria-label={`${NAMES[sel]} 캐릭터 정보`}>
          {bar(true)}
          <i className="dt-bd" aria-hidden="true" style={{ backgroundImage: `url(${sd && si ? si.sc : DT_PLATE})` }} />
          <div className="dt-wrap">
            <div className="dt-lf">
            <div className={`dt-vp${sd && si ? " scn" : ""}`}>
              {sd && si ? (
              <div className="dt-sc scn" style={{ "--ey": ((sd.eye[1] + sd.eye[3]) / 2).toFixed(4), "--tp": Math.max(0.3 - 1.38 * (sd.eye[1] + sd.eye[3]) / 2, -0.38).toFixed(4) } as Record<string, string>}>
                <img className="dt-scimg" src={si.sc} alt="" draggable={false} />
                <img className="dt-scimg dt-scpl" src={si.pl} alt="" draggable={false} aria-hidden="true" />
              </div>
              ) : (
              <div className={`dt-sc${ph ? "" : " alt"}`}>
                {ph ? <i className="dt-pl" style={{ backgroundImage: `url(${DT_PLATE})` }} /> : <i className="dt-pl dt-dk" />}
                <div className="dt-amb" aria-hidden="true">
                  <i className="dt-ceil" /><i className="dt-logo" /><i className="dt-neon" /><i className="dt-glass" /><i className="dt-sweep" />
                  {[8, 19, 27, 36, 44, 52, 61, 70, 78, 86, 93, 14, 57, 82].map((x: number, i: number) => <i key={`pt${i}`} className="dt-pt" style={{ left: `${x}%`, top: `${20 + ((i * 37) % 66)}%`, animationDuration: `${9 + (i % 5) * 2.3}s`, animationDelay: `${-i * 1.7}s` }} />)}
                </div>
                {ph ? null : <i className="dt-disc" />}
                <div className="dt-fw" style={ph ? { left: `${DT_GEO[0]}%`, top: `${DT_GEO[1]}%`, width: `${DT_GEO[2]}%`, height: `${DT_GEO[3]}%` } : undefined}><DtFig id={sel} pose={ph ? null : pose} /></div>
              </div>
              )}
            </div>
              <div className="dt-rail" role="list" aria-label="캐릭터 바꾸기">
                <i aria-hidden="true">⌃</i>
                {SL_RAIL.map((id: BotId) => <button key={`r-${id}`} type="button" role="listitem" className={id === sel ? "on" : ""} aria-label={NAMES[id]} aria-current={id === sel} onClick={() => { props.setSel(id); setPose(null); setMore(false); }}><img src={RL_IMG[id]} alt="" /></button>)}
                <i aria-hidden="true">⌄</i>
              </div>
            </div>
            <section className="dt-pn">
              <div className="dt-por" aria-hidden="true" key={`por-${sel}-${pose}`}>
                {ph ? <img src={pose === null ? DT_PORT : PH_POSE[pose][0]} alt="" className={pose === null ? "" : "ps"} /> : si ? <img src={pose === null ? si.pt : si.em[pose]} alt="" className={pose === null ? "pt" : "ps"} /> : (pose === null ? <img src={SL_IMG[sel]} alt="" className="st" /> : <CsSpr id={sel} cell={CD_POSE[pose][0]} idle={false} />)}
              </div>
              <div className="dt-eye">PHINDOL CREW</div>
              <h2 className="dt-name">{NAMES[sel]}{ph ? <span className="dt-cr" aria-hidden="true"><Ico n="crown" s={30} /></span> : sd ? <span className="dt-cr" aria-hidden="true"><Ico n={sd.ic} s={30} /></span> : null}</h2>
              <div className="dt-ttl">{sd ? sd.t : TITLE[sel]}</div>
              <p className="dt-q">“{ph ? PH_INFO.q : sd ? sd.q : inf.q}”</p>
              <p className="dt-in">{ph ? PH_INFO.intro : sd ? sd.intro : inf.intro}</p>
              <h4><Ico n="star" s={13} />ATTRIBUTES</h4>
              {at.map((a: [string, string, number], i: number) => (
                <div key={`a${a[1]}`} className="dt-at"><span className="dt-ai">{IC[a[0]] ? <Ico n={a[0]} s={14} /> : a[0]}</span><span>{a[1]}</span><i><b style={{ transform: `scaleX(${a[2] / 100})`, transitionDelay: `${0.15 + i * 0.07}s` }} /></i><em>{a[2]}</em></div>
              ))}
              <h4><Ico n="crown" s={13} />CORE SKILLS</h4>
              <div className="dt-sk" style={sk.length !== 5 ? { gridTemplateColumns: `repeat(${sk.length},minmax(0,1fr))` } : undefined}>{sk.map((s: [string, string]) => <div key={s[1]}><i>{IC[s[0]] ? <Ico n={s[0]} s={22} /> : s[0]}</i>{s[1]}</div>)}</div>
              <h4><Ico n="star" s={13} />KEY TAGS</h4>
              <div className="dt-tg">{tags.map((t: string) => <span key={t}>#{t}</span>)}</div>
              <h4 id="dt-poses"><Ico n="star" s={13} />EMOTION &amp; POSE</h4>
              <div className="dt-ps">
                {(ph ? PH_POSE.map((p: [string, string], i: number) => [i, p[1]] as [number, string]) : sd ? sd.ps.map((l: string, i: number) => [i, l] as [number, string]) : CD_POSE.map((p: [number, string], i: number) => [i, p[1]] as [number, string])).map((p: [number, string]) => (
                  <button key={`ps${p[0]}`} type="button" className={pose === p[0] ? "on" : ""} aria-pressed={pose === p[0]} aria-label={p[1]} title={p[1]} onClick={() => setPose(pose === p[0] ? null : p[0])}>
                    {ph ? <img src={PH_POSE[p[0]][0]} alt="" /> : si ? <img src={si.em[p[0]]} alt="" className="em" /> : <CsSpr id={sel} cell={CD_POSE[p[0]][0]} idle={false} />}
                  </button>
                ))}
              </div>
              {more ? (
                <div className="dt-more">
                  <div><b>직책</b>{TITLE[sel]} · {TAG[sel]}</div>
                  <div><b>역할</b>{ROLE[sel]}</div>
                  {TEAM_INFO.filter((t: [BotId, string, string]) => t[0] === sel).map((t: [BotId, string, string]) => <div key="ti"><b>주 무대</b>{t[1]}<br /><b>특징</b>{t[2]}</div>)}
                </div>
              ) : null}
              <button type="button" className="dt-pri" aria-expanded={more} onClick={() => setMore(!more)}><Ico n="play" s={18} />{more ? "상세 프로필 접기" : "상세 프로필 보기"}</button>
              <div className="dt-bt">
                <button type="button" onClick={() => props.leave("sched")}><Ico n="shirt" s={20} />오늘 업무</button>
                <button type="button" onClick={() => setPose(pose === null ? 0 : (pose + 1) % nPose)}><Ico n="box" s={20} />포즈 보기</button>
              </div>
            </section>
          </div>
        </div>
      ) : null}
      {tr ? <div className={`cx-tr${hv ? " sk" : ""}`} onClick={hv ? () => fin.current() : undefined}>{tr && !rm && (ph || si) ? <i className="cx-cl" aria-hidden="true"><i className="cx-gd" style={{ backgroundImage: `url(${ph ? DT_PHIN : si ? si.fg : SL_IMG[sel]})`, backgroundSize: "100% 100%" }} /></i> : null}<i className="cx-bl" aria-hidden="true" /><i className="cx-gh" aria-hidden="true" style={{ backgroundImage: `url(${SL_IMG[sel]})` }} /></div> : null}
    </div>
  );
}
const CREW_CSS = `
.hud.csx{overflow:hidden}.hud.csx .hud-stage{visibility:hidden}
.cx *,.cx{box-sizing:border-box}
.cx{--gold:#c8963f;--ink:#2a2420;font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"SF Pro Text","Apple SD Gothic Neo","Noto Sans KR",sans-serif;letter-spacing:-.01em}
.cx button{font:inherit;-webkit-tap-highlight-color:transparent}
.sl,.dt{position:fixed;inset:0;z-index:80;overflow:hidden auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
.dt{z-index:81}
.cx .pre{opacity:0}
.cx.hid *{animation-play-state:paused!important}
.mb{position:fixed;z-index:5;left:8px;right:8px;top:calc(env(safe-area-inset-top) + 8px);max-width:960px;margin:0 auto;display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:20px;background:rgba(255,253,249,.74);backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);border:1px solid rgba(255,255,255,.75);box-shadow:0 0 0 .5px rgba(80,60,30,.10),0 8px 28px rgba(80,60,30,.12);color:#2a251f}
.mb.dk{background:rgba(22,16,11,.66);border-color:rgba(242,198,109,.22);color:#f6ead2;box-shadow:0 8px 28px rgba(0,0,0,.35)}
.mb-brand{display:flex;align-items:center;gap:8px;border:0;background:none;color:inherit;padding:0;cursor:pointer;min-width:0;text-align:left}
.mb-brand i,.hud-logo{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-style:normal;font-weight:900;font-size:16px;color:#fff;background:linear-gradient(145deg,#f1dcae,#b8955c);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 3px 10px rgba(185,138,62,.3);flex:none}
.mb-brand b{font-size:13.5px;font-weight:800;letter-spacing:.04em;white-space:nowrap;line-height:1.1}.mb-brand small{display:block;font-size:8.5px;letter-spacing:.24em;opacity:.6;font-weight:700;margin-top:2px}
.mb-seg,.hud-seg{display:flex;gap:2px;padding:3px;border-radius:14px;background:rgba(120,100,70,.09);margin-left:auto;flex:none}
.mb.dk .mb-seg{background:rgba(255,255,255,.08)}
.mb-seg button,.hud-seg button{border:0;background:transparent;color:inherit;font-size:12px;font-weight:800;letter-spacing:.08em;min-height:34px;padding:0 12px;border-radius:11px;cursor:pointer;opacity:.62;transition:background .2s,opacity .2s,box-shadow .2s}
.mb-seg button.on,.hud-seg button.on{opacity:1;background:#fff;color:#2a251f;box-shadow:0 1px 2px rgba(80,60,30,.14),0 3px 10px rgba(80,60,30,.10),inset 0 -2px 0 #d3a95a}
.mb.dk .mb-seg button.on{background:linear-gradient(180deg,#f6d993,#d3a24c);color:#2b1d0c;box-shadow:0 0 12px rgba(242,198,109,.35)}
.mb-ic{width:38px;height:38px;flex:none;border-radius:12px;border:1px solid rgba(120,100,70,.18);background:rgba(255,255,255,.7);color:inherit;font-size:16px;display:grid;place-items:center;cursor:pointer;padding:0}
.mb.dk .mb-ic{background:rgba(255,255,255,.06);border-color:rgba(242,198,109,.25)}
.mb-bk{font-size:24px;line-height:1}
@media (max-width:480px){.mb-brand b{display:none}.mb-seg button{padding:0 10px;font-size:11.5px}}
.sl{background:linear-gradient(180deg,#f7f1ea 0%,#fbf8f4 40%,#f4eee6 100%);color:var(--ink)}
.sl-bd{position:fixed;inset:-40px;background-size:cover;background-position:50% 30%;filter:blur(26px) saturate(1.05);opacity:.55;pointer-events:none}
.sl-col{position:relative;max-width:560px;min-height:100%;margin:0 auto;padding:calc(env(safe-area-inset-top) + 58px) 8px calc(env(safe-area-inset-bottom) + 14px);display:flex;flex-direction:column;align-items:stretch}
.sl-st{position:relative;margin-top:auto!important;aspect-ratio:941/789;background-size:100% 100%;margin:0 -8px;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 7%,#000 100%);mask-image:linear-gradient(180deg,transparent 0,#000 7%,#000 100%)}
.sl-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);margin:0}
.sl-ch{position:absolute;padding:0;border:0;background:none;cursor:pointer;transform-origin:50% 100%;transition:transform .5s cubic-bezier(.4,0,.2,1)}
.sl-ch:focus-visible{outline:2px solid #d3a95a;outline-offset:2px;border-radius:12px}
.sl-sp{position:absolute;inset:0;transform-origin:50% 100%;animation:slSw var(--s) ease-in-out var(--d) infinite;transition:filter .45s ease-in-out}
.sl-br,.sl-hd{position:absolute;inset:0;background-size:100% 100%;background-repeat:no-repeat;transform-origin:50% 100%}
.sl-br{animation:slBr var(--b) ease-in-out var(--d) infinite}
.sl-hd{clip-path:inset(0 0 56% 0);transform-origin:50% 44%;animation:slHd var(--h) ease-in-out var(--d) infinite}
.sl-ch:not(.on) .sl-sp{filter:brightness(.9) saturate(.82) contrast(.96)}
.sl-ch.on .sl-sp{filter:drop-shadow(0 0 8px rgba(255,205,110,.65))}
.sl-gl{position:absolute;left:-18%;right:-18%;top:6%;bottom:-4%;border-radius:50%;background:radial-gradient(50% 50% at 50% 58%,rgba(255,214,130,.55),rgba(255,214,130,0) 70%);opacity:0;transition:opacity .45s ease-in-out}
.sl-ch.on .sl-gl{opacity:1;animation:slGl 3.2s ease-in-out infinite}
.sl-pd{position:absolute;left:-6%;right:-6%;bottom:-3.5%;height:9%;border-radius:50%;border:2px solid rgba(255,210,120,.0);box-shadow:none;transition:box-shadow .45s,border-color .45s}
.sl-ch.on .sl-pd{border-color:rgba(255,206,112,.9);box-shadow:0 0 16px 4px rgba(255,196,90,.55),inset 0 0 10px rgba(255,214,140,.6)}
.sl-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-top:-1%;position:relative;z-index:2}
.sl-cd{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0;padding:7px 2px 7px;border-radius:13px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.8);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 4px 14px rgba(90,70,40,.10);color:#2a2420;cursor:pointer;transition:transform .35s cubic-bezier(.4,0,.2,1),box-shadow .35s,background .35s}
.sl-cd svg{color:#5a5047;margin-bottom:2px}
.sl-cd b{font-size:15px;font-weight:900;letter-spacing:.03em;line-height:1.1}
.sl-cd small{font-size:7.4px;font-weight:700;letter-spacing:0;opacity:.75;line-height:1.15;text-align:center;min-height:2.3em;display:flex;align-items:center}
.sl-cd em{font-style:normal;font-size:8.4px;opacity:.75;line-height:1.2;text-align:center;word-break:keep-all;margin-top:1px}
.sl-cd.on{background:linear-gradient(165deg,#e8c47a,#c39041 70%,#b07f33);border-color:#f3d79a;color:#fff;box-shadow:0 0 0 1px rgba(255,236,190,.7) inset,0 8px 22px rgba(196,145,60,.45),0 0 18px rgba(255,205,110,.45);transform:translateY(-3px)}
.sl-cd.on svg{color:#fff3d2}.sl-cd.on small,.sl-cd.on em{opacity:.92}
.sl-go{align-self:center;display:flex;align-items:center;gap:10px;margin-top:14px;min-width:min(290px,80%);justify-content:center;padding:13px 24px;border-radius:999px;border:1px solid rgba(255,240,200,.9);background:linear-gradient(180deg,#fff2c8,#f4cf7c 55%,#e0ac52);color:#2b1d0c;font-size:16px;font-weight:800;box-shadow:0 0 0 1px rgba(214,160,70,.35),0 8px 22px rgba(214,160,70,.42),inset 0 1px 0 rgba(255,255,255,.8);cursor:pointer;animation:slGo 3.4s ease-in-out infinite}
.sl-go i{font-style:normal;font-size:22px;line-height:1;margin-left:6px}
.sl-go:active{transform:scale(.97)}
.sl-now{text-align:center;font-size:11px;color:#7d7266;margin:7px 0 14px;letter-spacing:.04em;animation:slFd .4s ease-out both}.sl-now b{color:#a3752d;letter-spacing:.08em}
.sl-pnl{margin-top:max(12px,calc((100dvh - 860px) / 2));border-radius:20px;padding:13px 12px 12px;background:rgba(255,255,255,.74);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);box-shadow:0 8px 26px rgba(90,70,40,.10)}
.sl-ph{display:flex;align-items:center;gap:12px}.sl-ph h3{margin:0;font-size:17px;font-weight:900;letter-spacing:.03em}
.sl-ph p{margin:3px 0 0;font-size:10.5px;color:#6d645a}.sl-ph>p{margin:0 0 0 auto;padding-left:12px;border-left:1px solid rgba(120,100,70,.22);font-size:10.5px;line-height:1.45;color:#4c443c}
.sl-chips{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:11px}
.sl-chips button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 2px 8px;border-radius:13px;border:1px solid rgba(120,100,70,.12);background:rgba(255,255,255,.82);color:#3a332c;font-size:10px;font-weight:700;cursor:pointer;white-space:nowrap;transition:border-color .3s,box-shadow .3s}
.sl-chips button.on{border-color:rgba(214,166,80,.7);box-shadow:0 0 0 1px rgba(214,166,80,.25),0 4px 12px rgba(214,166,80,.2)}
.dt{background:#0b0907;color:#f6ead2}
.dt-wrap{--vw:100vw;position:relative;display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top) + 64px) 0 calc(env(safe-area-inset-bottom) + 14px);gap:12px}
.dt-lf{position:relative}
.dt-vp{position:relative;width:100%;height:calc(var(--vw) * 1.18);max-height:560px;overflow:hidden}
.dt-sc{position:absolute;left:0;right:0;top:-15vw;aspect-ratio:645/1248}
.dt-sc.alt{top:0;bottom:0;aspect-ratio:auto}
.dt-pl{position:absolute;inset:0;background-size:100% 100%}
.dt-dk{background:radial-gradient(60% 40% at 50% 62%,rgba(255,190,100,.22),rgba(255,190,100,0) 70%),radial-gradient(90% 60% at 50% 0,rgba(120,80,150,.25),rgba(0,0,0,0) 70%),linear-gradient(180deg,#1c140f,#0b0806)}
.dt-amb{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.dt-amb i{position:absolute;display:block}
.dt-ceil{left:0;right:0;top:0;height:12%;background:radial-gradient(70% 100% at 50% 0,rgba(255,200,120,.45),rgba(255,200,120,0) 70%);mix-blend-mode:screen;animation:dtCe 7s ease-in-out infinite}
.dt-logo{left:30%;width:56%;top:4%;height:20%;border-radius:50%;background:radial-gradient(50% 50% at 50% 50%,rgba(255,220,150,.34),rgba(255,220,150,0) 70%);mix-blend-mode:screen;animation:dtLg 4.6s ease-in-out infinite}
.dt-neon{left:0;right:0;bottom:4%;height:4%;background:radial-gradient(60% 100% at 50% 50%,rgba(255,196,100,.4),rgba(255,196,100,0) 70%);mix-blend-mode:screen;animation:dtLg 5.4s ease-in-out -2s infinite}
.dt-glass{left:60%;right:0;top:4%;height:40%;background:linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,230,190,.12) 45%,rgba(255,255,255,0) 60%);animation:dtGs 12s ease-in-out infinite}
.dt-sweep{top:-20%;bottom:-20%;width:26%;left:0;background:linear-gradient(100deg,rgba(255,225,160,0),rgba(255,225,160,.12),rgba(255,225,160,0));transform:translateX(-140%) skewX(-12deg);animation:dtSw 11s ease-in-out 1.5s infinite}
.dt-pt{width:3px;height:3px;border-radius:50%;background:#ffd88a;box-shadow:0 0 6px 1px rgba(255,200,110,.7);opacity:0;animation:dtPt 11s linear infinite}
.dt-disc{position:absolute;left:18%;right:18%;bottom:6%;height:8%;border-radius:50%;background:radial-gradient(50% 50% at 50% 50%,rgba(255,210,130,.55),rgba(255,180,90,.12) 60%,rgba(0,0,0,0) 72%);animation:dtDs 4s ease-in-out infinite}
.dt-fw{position:absolute}
.dt-sc.alt .dt-fw{left:12%;right:12%;top:12%;bottom:7%}
.cs-spr{position:absolute;left:0;right:0;bottom:0;margin:0 auto;height:100%;aspect-ratio:300/378;transform-origin:50% 100%}
.cs-br,.cs-hd{position:absolute;inset:0;background-repeat:no-repeat;transform-origin:50% 100%}
.cs-sw{animation:csSw var(--s) ease-in-out var(--d) infinite}
.cs-sw .cs-br{animation:csBr var(--b) ease-in-out var(--d) infinite}
.cs-sw .cs-hd{transform-origin:50% var(--o);animation:csHd var(--h) ease-in-out var(--d) infinite}
.dt-sw{position:absolute;inset:0;transform-origin:50% 100%;animation:dtSk 6.2s ease-in-out infinite}
.dt-ph{position:absolute;inset:0;background-size:100% 100%;transform-origin:50% 100%;animation:dtBr 4.1s ease-in-out infinite}
.dt-alt{position:absolute;inset:0}
.dt-sc.scn{top:calc(min(var(--vw) * 1.18,560px) * .3 - var(--ey) * var(--vw) * 1242 / 508);aspect-ratio:508/1242}
.dt-bd{display:none}
.sl-sd{display:contents}
.dt-scimg{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:fill;user-select:none;-webkit-user-select:none;pointer-events:none}
.dt.th-tech{--t1:#d6b8ff;--t2:#9b55f6;--t3:#6c1fe3;--tc:#7b3fe0;--tg:rgba(123,63,224,.4);--p1:#fbf6fb;--p2:#f1e7f2}
.dt.th-xer{--t1:#e8c8ae;--t2:#af7142;--t3:#844213;--tc:#93592b;--tg:rgba(147,89,43,.4);--p1:#fdf6f0;--p2:#f6e9de}
.dt.th-nyam{--t1:#ffd39a;--t2:#ef8529;--t3:#d85300;--tc:#e2690f;--tg:rgba(226,105,15,.4);--p1:#fef6f0;--p2:#f8e7dc}
.dt.th-meme{--t1:#e6b4ff;--t2:#a72ff5;--t3:#6c00d4;--tc:#8a1fe0;--tg:rgba(138,31,224,.4);--p1:#fcf6fb;--p2:#f2e4f3}
.dt.th .dt-pn{background:linear-gradient(180deg,var(--p1),var(--p2));box-shadow:0 0 0 1px var(--tg),0 20px 50px rgba(0,0,0,.45)}
.dt.th .dt-cr{color:var(--tc);filter:drop-shadow(0 2px 3px var(--tg))}
.dt.th .dt-pn h4 svg,.dt.th .dt-sk i{color:var(--tc)}
.dt.th .dt-ai{border-color:var(--tg);color:var(--tc)}
.dt.th .dt-at{grid-template-columns:22px 96px 1fr 24px}
.dt.th .dt-at b{background:repeating-linear-gradient(90deg,rgba(255,255,255,0) 0 calc(12.5% - 1px),rgba(255,255,255,.55) calc(12.5% - 1px) 12.5%),linear-gradient(180deg,var(--t1),var(--t2) 55%,var(--t3))}
.dt.th .dt-ps button.on{border-color:var(--tc);box-shadow:0 0 0 1px var(--tg),0 0 12px var(--tg)}
.dt.th .dt-more b{color:var(--tc)}
.dt.th .dt-pri{border-color:rgba(255,255,255,.7);background:linear-gradient(180deg,var(--t1),var(--t2) 60%,var(--t3));text-shadow:0 1px 2px rgba(0,0,0,.25);box-shadow:0 8px 20px var(--tg),inset 0 1px 0 rgba(255,255,255,.5)}
.dt.th .dt-rail button.on{border-color:var(--t1);box-shadow:0 0 0 1.5px var(--t2),0 0 16px var(--tg)}
.dt-por img.pt{object-position:100% 0}
.dt-ps button img.em{object-fit:cover;object-position:50% 50%}
.cx.tr .dt.th .dt-pn{box-shadow:0 0 0 1px var(--tg)}
.dt-so{position:absolute;inset:0;background:no-repeat 50% 100%/contain;transform-origin:50% 100%;animation:dtBr 4.1s ease-in-out infinite}
.dt-por img.st{object-position:50% 100%;-webkit-mask-image:none;mask-image:none}
.dt-rail{position:absolute;left:10px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:7px;padding:6px 6px;border-radius:18px;background:rgba(255,255,255,.12);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.2);box-shadow:0 8px 24px rgba(0,0,0,.35)}
.dt-rail>i{font-style:normal;font-size:14px;line-height:.6;color:rgba(255,255,255,.75)}
.dt-rail button{width:48px;height:48px;padding:0;border-radius:13px;overflow:hidden;border:1.5px solid rgba(255,255,255,.35);background:#f4eee6;cursor:pointer;transition:transform .3s,box-shadow .3s,border-color .3s}
.dt-rail button img{width:100%;height:100%;display:block;object-fit:cover}
.dt-rail button.on{border-color:#f2c66d;box-shadow:0 0 0 1.5px rgba(242,198,109,.8),0 0 16px rgba(242,198,109,.6);transform:scale(1.06)}
.dt-pn{position:relative;margin:0 10px;border-radius:22px;padding:16px 14px 14px;background:linear-gradient(180deg,#fffcf7,#faf5ed);border:1px solid rgba(255,255,255,.85);box-shadow:0 0 0 1px rgba(242,198,109,.25),0 20px 50px rgba(0,0,0,.45);color:#2a2420}
.dt-por{position:absolute;right:4px;top:4px;width:37%;max-width:142px;aspect-ratio:188/292;pointer-events:none;animation:slFd .45s ease-out both}
.dt-por img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:100% 0;-webkit-mask-image:linear-gradient(180deg,#000 78%,transparent);mask-image:linear-gradient(180deg,#000 78%,transparent)}
.dt-por img.ps{object-position:70% 20%;width:80%;left:10%}
.dt-por .cs-spr{bottom:8%;height:86%}
.dt-eye{font-size:11px;letter-spacing:.26em;font-weight:800;color:#8b7b66}
.dt-name{position:relative;margin:2px 0 0;font-size:46px;line-height:1;font-weight:900;letter-spacing:.02em;color:#1e1915;display:flex;align-items:flex-end;gap:6px}
.dt-cr{color:#d29b3c;filter:drop-shadow(0 2px 3px rgba(200,150,60,.35));transform:translateY(-6px)}
.dt-ttl{margin-top:6px;max-width:64%;font-size:12px;font-weight:900;letter-spacing:.04em;color:#2a2420}
.dt-q{margin:12px 0 5px;max-width:60%;font-size:12.5px;font-weight:800;color:#2a2420}
.dt-in{margin:0;max-width:60%;font-size:11px;line-height:1.55;color:#4d453c}
.dt-pn h4{display:flex;align-items:center;gap:6px;margin:15px 0 8px;font-size:12px;letter-spacing:.06em;font-weight:900;color:#2a2420}
.dt-pn h4 svg{color:#c8963f}
.dt-at{display:grid;grid-template-columns:22px 82px 1fr 24px;align-items:center;gap:6px;font-size:12px;font-weight:700;margin:6px 0}
.dt-ai{width:22px;height:22px;border-radius:7px;display:grid;place-items:center;border:1px solid rgba(200,150,63,.45);color:#b5853a;font-size:12px}
.dt-at i{height:8px;border-radius:9px;background:#ebe3d6;overflow:hidden;box-shadow:inset 0 1px 2px rgba(80,60,30,.15)}
.dt-at b{display:block;height:100%;border-radius:9px;transform-origin:0 50%;background:linear-gradient(180deg,#f6d68a,#d29b3c 60%,#b97f2c);transition:transform .9s cubic-bezier(.4,0,.2,1)}
.cx.tr .dt-at b{transform:scaleX(0)!important}
.dt-at em{font-style:normal;font-weight:900;text-align:right}
.dt-sk{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.dt-sk div{display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 2px 8px;border-radius:13px;border:1px solid rgba(120,100,70,.14);background:#fffdf9;font-size:10.5px;font-weight:800;text-align:center;box-shadow:0 2px 8px rgba(90,70,40,.06)}
.dt-sk i{font-style:normal;font-size:20px;color:#b5853a;line-height:1}
.dt-tg{display:flex;flex-wrap:wrap;gap:6px}
.dt-tg span{font-size:11.5px;font-weight:800;padding:6px 11px;border-radius:999px;border:1px solid rgba(120,100,70,.14);background:#fffdf9}
.dt-ps{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px}
.dt-ps button{position:relative;aspect-ratio:82/115;padding:0;border-radius:12px;border:1px solid rgba(120,100,70,.14);background:linear-gradient(180deg,#fffdf9,#f3ece2);cursor:pointer;overflow:hidden;transition:border-color .25s,box-shadow .25s}
.dt-ps button img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%}
.dt-ps button.on{border-color:#d29b3c;box-shadow:0 0 0 1px rgba(210,155,60,.5),0 0 12px rgba(210,155,60,.35)}
.dt-ps .cs-spr{left:-10%;right:-10%;bottom:2%;height:auto;margin:0}
.dt-more{margin-top:12px;display:grid;gap:6px;font-size:12px;line-height:1.55;padding:10px 12px;border-radius:12px;background:#f5efe6;animation:slFd .35s ease-out both}
.dt-more b{color:#a3752d;margin-right:8px}
.dt-pri{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin-top:16px;padding:13px;border-radius:999px;border:1px solid rgba(255,240,200,.9);background:linear-gradient(180deg,#f9dd95,#dca54b 60%,#c38a35);color:#fff;font-size:15px;font-weight:900;text-shadow:0 1px 2px rgba(120,80,20,.35);box-shadow:0 8px 20px rgba(196,140,50,.4),inset 0 1px 0 rgba(255,255,255,.6);cursor:pointer}
.dt-bt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.dt-bt button{display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:999px;border:1px solid rgba(120,100,70,.16);background:#fffdf9;color:#2a2420;font-size:13.5px;font-weight:800;cursor:pointer;box-shadow:0 3px 10px rgba(90,70,40,.08)}
.cx-tr{position:fixed;inset:0;z-index:90;pointer-events:none}
.cx-gh{position:fixed;opacity:0;background-size:100% 100%;transform-origin:50% 50%;will-change:transform,opacity}
.cx-bl{position:fixed;left:0;top:0;width:240px;height:240px;border-radius:50%;opacity:0;transform-origin:50% 50%;will-change:transform,opacity;background:radial-gradient(closest-side,#ffeec4 0,#f5d185 26%,#dcae5c 46%,#a774d6 68%,rgba(78,40,120,.75) 84%,rgba(42,22,66,0) 100%)}
.cx.tr *{animation-play-state:paused!important}
.cx-tr.sk{pointer-events:auto;cursor:pointer}
.cx.tr .sl,.cx.tr .dt{pointer-events:none}
.cx-cl{position:fixed;inset:0;pointer-events:none;will-change:clip-path}
.dt-scpl{opacity:0}
.cx-gd{position:fixed;opacity:0;background-repeat:no-repeat;background-position:50% 100%;transform-origin:0 0;will-change:transform,opacity}
.cx.tr .sl-pnl,.cx.tr .mb,.cx.tr .dt-rail{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.cx.tr .sl-pnl{background:rgba(255,255,255,.92)}.cx.tr .sl .mb{background:rgba(255,253,249,.95)}.cx.tr .mb.dk{background:rgba(22,16,11,.92)}.cx.tr .dt-rail{background:rgba(40,30,22,.7)}
.cx.tr .dt-pn{box-shadow:0 0 0 1px rgba(242,198,109,.25)}
.cx.tr .dt-vp,.cx.tr .dt-pn,.cx.tr .sl-st{will-change:transform,opacity}
/* 태블릿 600~899: 가운데 정렬 + 폭 600 제한 */
@media (min-width:600px) and (max-width:899px){
.sl-col{max-width:640px}
.dt-wrap{--vw:600px;max-width:600px;margin:0 auto;width:100%}
.mb{max-width:640px}
.sl-cd small{font-size:8px}.sl-cd em{font-size:9px}
}
/* 데스크톱 900+: 왼쪽 레일 · 큰 장면 · 오른쪽 패널, 전체 폭 상단 바 */
@media (min-width:900px){
.mb{max-width:min(1400px,calc(100vw - 32px))}
.sl-col{max-width:min(1400px,100%);padding:calc(env(safe-area-inset-top) + 76px) 32px 28px;display:grid;grid-template-columns:minmax(0,1fr) clamp(340px,28vw,430px);grid-template-rows:auto auto;column-gap:36px;align-content:center;justify-content:center}
.sl-st{grid-column:1;grid-row:1;margin:0!important;width:min(100%,900px,calc((100dvh - 250px) * 941 / 789));justify-self:center;-webkit-mask-image:none;mask-image:none;border-radius:26px;box-shadow:0 24px 70px rgba(90,60,30,.22)}
.sl-cards{grid-column:1;grid-row:2;width:min(100%,900px,calc((100dvh - 250px) * 941 / 789));justify-self:center;margin-top:12px;gap:10px}
.sl-sd{display:flex;flex-direction:column;justify-content:center;grid-column:2;grid-row:1 / span 2;min-width:0}
.sl-go{margin-top:0;order:2;width:100%}
.sl-now{order:3;margin:10px 0 18px;font-size:12.5px}
.sl-pnl{order:4;margin-top:0;padding:18px 16px 16px}
.sl-ph{flex-direction:column;align-items:flex-start;gap:8px}.sl-ph h3{font-size:22px}.sl-ph p{font-size:12.5px}
.sl-ph>p{margin:0;padding:0;border:0;font-size:12.5px}
.sl-chips{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.sl-chips button{flex-direction:row;justify-content:flex-start;gap:9px;padding:11px 12px;font-size:12px}
.sl-cd{padding:11px 4px 10px;border-radius:15px}.sl-cd small{font-size:9.5px}.sl-cd em{font-size:10.5px}.sl-cd b{font-size:19px}
.sl-bd{filter:blur(40px) saturate(1.1);opacity:.7}
.dt-bd{display:block;position:absolute;inset:-60px;background-size:cover;background-position:50% 30%;filter:blur(46px) saturate(1.2) brightness(.55);pointer-events:none}
.dt-wrap{flex-direction:row;justify-content:center;align-items:stretch;height:100dvh;max-width:1480px;margin:0 auto;padding:calc(env(safe-area-inset-top) + 74px) 28px 22px;gap:22px}
.dt-lf{display:flex;align-items:stretch;gap:14px;height:100%;flex:none}
.dt-vp{width:auto;height:100%;max-height:none;aspect-ratio:645/1248;border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.5);flex:none}
.dt-vp:has(.alt){aspect-ratio:645/1100}
.dt-vp.scn{aspect-ratio:508/900;max-width:600px}
.dt-sc.scn{top:calc(var(--tp) * 100%);height:138%;left:0;right:auto;bottom:auto;aspect-ratio:508/1242}
.dt-sc{top:0;bottom:0}
.dt-rail{position:static;transform:none;align-self:center;left:auto;top:auto;padding:8px;gap:9px;background:rgba(255,255,255,.1)}
.dt-rail button{width:56px;height:56px}
.dt-pn{margin:0;flex:none;width:clamp(400px,30vw,520px);overflow:hidden auto;scrollbar-width:thin;max-height:100%}
.dt-name{font-size:52px}
}
.dt-rail{order:-1}
@media (min-width:1600px){.dt-wrap{gap:28px}.sl-sd{zoom:1.12}}
@media (min-width:1600px) and (min-height:950px){.dt-pn{zoom:1.1}}
@media (min-width:1900px) and (min-height:1040px){.dt-pn{zoom:1.16}.sl-sd{zoom:1.2}}
/* 마우스: hover/포커스 (터치 기기엔 영향 없음) */
@media (hover:hover){
.cx button{transition:filter .2s,transform .25s,box-shadow .25s,border-color .25s,background .25s}
.sl-ch:not(.on):hover .sl-sp{filter:brightness(1.02) saturate(1) contrast(1)}
.sl-cd:not(.on):hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(90,70,40,.18);background:#fff}
.sl-go:hover{filter:brightness(1.05);transform:translateY(-1px)}
.sl-chips button:hover{border-color:rgba(214,166,80,.6);box-shadow:0 4px 12px rgba(214,166,80,.18)}
.dt-rail button:not(.on):hover{transform:scale(1.07);border-color:rgba(255,255,255,.75)}
.dt-ps button:not(.on):hover{border-color:rgba(120,100,70,.4);box-shadow:0 4px 10px rgba(90,70,40,.15);transform:translateY(-2px)}
.dt-pri:hover{filter:brightness(1.05);transform:translateY(-1px)}
.dt-bt button:hover{background:#fff;border-color:rgba(120,100,70,.3);transform:translateY(-1px)}
.dt-tg span:hover{border-color:rgba(120,100,70,.35)}
.mb-seg button:not(.on):hover,.mb-ic:hover{opacity:1}
}
.cx button:focus-visible{outline:2px solid #d3a95a;outline-offset:2px}
@keyframes csSw{0%,100%{transform:rotate(calc(var(--a) * -1deg))}50%{transform:rotate(calc(var(--a) * 1deg))}}
@keyframes csBr{0%,100%{transform:scale(1,1)}50%{transform:scale(1.01,1.022)}}
@keyframes csHd{0%,100%{transform:rotate(-1.3deg)}35%{transform:rotate(1.1deg) translateY(-.4%)}70%{transform:rotate(.2deg)}}
@keyframes slSw{0%,100%{transform:rotate(calc(var(--a) * -1deg))}50%{transform:rotate(calc(var(--a) * 1deg))}}
@keyframes slBr{0%,100%{transform:scale(1,1)}50%{transform:scale(1.008,1.018)}}
@keyframes slHd{0%,100%{transform:rotate(-.9deg)}35%{transform:rotate(.8deg) translateY(-.4%)}70%{transform:rotate(.15deg)}}
@keyframes slGl{0%,100%{opacity:.75}50%{opacity:1}}
@keyframes slGo{0%,100%{box-shadow:0 0 0 1px rgba(214,160,70,.35),0 8px 22px rgba(214,160,70,.42),inset 0 1px 0 rgba(255,255,255,.8)}50%{box-shadow:0 0 0 1px rgba(214,160,70,.5),0 8px 28px rgba(230,170,70,.62),inset 0 1px 0 rgba(255,255,255,.8)}}
@keyframes slFd{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes dtBr{0%,100%{transform:scale(1,1)}50%{transform:scale(1.004,1.013)}}
@keyframes dtSk{0%,100%{transform:skewX(-.45deg)}50%{transform:skewX(.45deg)}}
@keyframes dtCe{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes dtLg{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes dtGs{0%,100%{transform:translateX(-6%);opacity:.6}50%{transform:translateX(6%);opacity:1}}
@keyframes dtSw{0%{transform:translateX(-140%) skewX(-12deg)}35%,100%{transform:translateX(480%) skewX(-12deg)}}
@keyframes dtPt{0%{opacity:0;transform:translate(0,0)}15%{opacity:.8}85%{opacity:.5}100%{opacity:0;transform:translate(14px,-60px)}}
@keyframes dtDs{0%,100%{opacity:.7;transform:scaleX(.97)}50%{opacity:1;transform:scaleX(1.02)}}
@media (prefers-reduced-motion: reduce){.cx *,.cx{animation:none!important;transition-duration:.01s!important;transition-delay:0s!important}}
`;
export default function App() {
  const [log, setLog] = useState<WLog[]>([]);
  const [crew, setCrew] = useState<string>("sel");
  const [csSel, setCsSel] = useState<BotId>("grok");
  const [crewKey, setCrewKey] = useState<number>(0);
  useEffect(() => { const f = (): void => { hudMenu(null); setCrewKey((k: number) => k + 1); setCrew("sel"); }; window.addEventListener("pbo-crew", f); return () => window.removeEventListener("pbo-crew", f); }, []);
  const leave = (to: string): void => {
    setCrew("");
    window.setTimeout(() => { if (to === "team") hudMenu("pbo-team"); else { hudMenu(null); if (to !== "office") window.dispatchEvent(new Event(to === "story" ? "pbo-rep" : "pbo-sch")); } }, 40);
  };
  return (
    <Page title="핀돌 봇 오피스" summary="다섯 AI 봇이 서울 실제 시각에 맞춰 네 스테이지를 오가며 일하는 핀돌 오피스" width="wide" lang="ko">
      <style>{CREW_CSS}</style>
      {crew ? <Crew key={`crew-${crewKey}`} sel={csSel} setSel={setCsSel} mode={crew} setMode={setCrew} leave={leave} /> : null}
      <div className={`hud${crew ? " csx" : ""}`}>
        <World setLog={setLog} />
        <div className="hud-grid2" style={{ gridTemplateColumns: "1fr" }}>
          <div id="pbo-log" className="hud-card" style={{ scrollMarginTop: 12 }}>
            <div className="hud-h"><h3>활동 로그</h3><span>LIVE FEED</span></div>
            <div className="hud-feed">
              {log.length === 0 ? <div className="hud-mut" style={{ fontSize: 12 }}>아직 기록이 없어요.</div> : null}
              {log.map((l: WLog) => (
                <div key={l.key} className="hud-fl"><i className="hud-dot" /><div>{l.text}<small>서울 {l.at}</small></div></div>
              ))}
            </div>
          </div>
        </div>
        <details className="hud-card hud-det">
          <summary><span>{CREW_NAME} 상세</span><span className="hud-mut" style={{ fontSize: 11, fontWeight: 600 }}>직책 · 역할 · 주 무대 · 특징 ▾</span></summary>
          <div className="hud-team">
            {TEAM_INFO.map((t: [BotId, string, string]) => (
              <div key={`ti-${t[0]}`}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Head3 id={t[0]} size={26} ring="#ffffff" /><div><b style={{ color: "#2a251f", letterSpacing: ".05em" }}>{NAMES[t[0]]}</b><div className="hud-sub">{TITLE[t[0]]}</div></div></div>
                <div><span className="hud-mut">직책 </span>{TITLE[t[0]]} · {TAG[t[0]]}<br /><span className="hud-mut">역할 </span>{ROLE[t[0]]}<br /><span className="hud-mut">주 무대 </span>{t[1]}</div>
                <div className="hud-mut">{t[2]}</div>
              </div>
            ))}
          </div>
        </details>
      </div>
    </Page>
  );
}
