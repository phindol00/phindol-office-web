# 핀돌 봇 오피스 · PHINDOL OFFICE (웹사이트)

PHINDOL CREW 캐릭터 5명(PHIN · PULSE · NEX · SAVOR · MIMIC)이 **서울 실제 시각**에 맞춰 사무실 · 루프탑 · 슈퍼차저 · 핀돌 하우스를 오가며 하루를 보내는 웹 앱이에요.
캐릭터를 고르면 그 캐릭터가 선택 화면에서 떨어져 나와 상세 장면 속 자기 자리로 날아가며(0.68초 플라이인) 상세 페이지가 뒤에서 만들어지고, 일일 업무보고 보드와 일과표도 볼 수 있어요.
아이폰(세로)과 PC(900px 이상 와이드 레이아웃) 둘 다 맞춰져 있어요.

## 🔗 사이트

**https://phindol00.github.io/phindol-office-web/**

이 저장소는 GitHub Pages(`main` 브랜치의 `/docs` 폴더)로 바로 배포돼요. 푸시하면 1~2분 안에 사이트에 반영돼요.

## 구성

```
src/
  PhindolOffice.tsx      앱 본체 (Grok Bot 캔버스 소스 기반)
  img/                   그림 파일(AVIF/WebP) — 빌드 때 docs/assets/이름-해시.avif 로 복사돼요
  shim/grok-canvas.tsx   캔버스 런타임("grok/canvas")을 대신하는 로컬 구현 (Page · 테마 · React 훅)
  main.tsx               진입점 + 서비스 워커 등록
  site.css               바탕 스타일 (Pretendard 폰트)
  index.template.html    index.html 템플릿 (viewport · PWA 메타 · 파비콘 · og/twitter 메타)
  sw.template.js         서비스 워커 템플릿 (빌드 때 버전·프리캐시 목록이 채워짐)
public/                  아이콘(192/512/maskable/180) · manifest.webmanifest · og 이미지 · 폰트(assets/fonts/pretendard)
build.mjs                esbuild 빌드 스크립트 (app-[해시].js · 이미지 파일 분리 · sw.js 생성)
docs/                    빌드 결과물 — GitHub Pages가 서비스하는 폴더 (직접 수정 X)
```

- 모든 경로가 상대 경로라서 `/phindol-office-web/` 하위 주소에서도 그대로 동작해요.
- 시간대는 앱 안에서 Asia/Seoul 기준으로 계산해요.

## 수정하는 방법 (src 수정 → 빌드 → 푸시)

```bash
git clone https://github.com/phindol00/phindol-office-web.git
cd phindol-office-web
npm install            # 처음 한 번만
# src/PhindolOffice.tsx 를 수정  (일일 업무보고는 DAILY_REPORTS 배열 맨 앞에 항목 추가)
npm run build          # docs/ 가 새로 만들어져요
git add -A && git commit -m "v45: 변경 내용" && git push
```

로컬에서 미리 보려면 `npm run build` 후 `npm run serve` 를 실행하고 http://localhost:8080 을 열어요.

## 아이폰 홈 화면 앱으로 쓰기 (PWA)

1. 아이폰 Safari 에서 사이트를 열어요.
2. 아래 **공유** 버튼 → **홈 화면에 추가** → 이름 `핀돌오피스` 그대로 **추가**.
3. 홈 화면 아이콘으로 열면 주소창 없이 전체 화면으로 열리고, 한 번 열어 둔 뒤엔 오프라인에서도 열려요.

새 버전을 푸시하면 앱을 다시 열 때 자동으로 새 버전으로 바뀌어요(페이지는 네트워크 우선, 해시 붙은 파일은 캐시 우선).

## 버전

| 버전 | 날짜 | 내용 |
|---|---|---|
| v44 | 2026-12-09 | Grok Bot 캔버스 v44 를 정적 사이트로 이전 (PC 900px 이상 와이드 레이아웃, 0.68초 줌 팝 전환) · 태그 `v44-site` |
| v45 | 2026-12-09 | **5명 모두 캐릭터 플라이인 전환**(PHIN 방식 통일: 캐릭터만 떨어져 나와 상세 장면 속 자기 자리로 날아가 착지, 장면은 흐린 배경에서 초점이 맞춰지며 완성) · **상세 장면 고해상도**(2배, 1016px) · 선택 컷아웃·PHIN 상세·초상도 2배 · **PWA**(홈 화면 앱, 오프라인, 아이콘) · **한글 웹폰트 Pretendard** · 이미지를 번들에서 분리(첫 로딩 JS 1.6MB → 0.58MB) · 태그 `v45` |
| v46 | 2026-12-09 | **공간 전환 시스템(SceneTransition) 1차: 오피스 ↔ 루프탑 왕복** — 약 2초 카메라 이동(준비 0.4s 줌아웃+금빛 입자 → 0.9s 천장/옥상 슬래브를 뚫고 상승·하강, 위층/아래층 실시간 합성·금빛 잔상·패럴랙스 → 0.7s 감속 안착). 공간 지도(SPACE_MAP)로 다른 경로 추가 가능 · 전환 중 연타 무시 · 시뮬레이션/봇 상태 유지 · 동작 줄이기 설정 시 0.5초 부드러운 버전 · 나머지 공간 전환은 기존 그대로 · 태그 `v46` |
| v47 | 2026-12-09 | **모든 SPACE 전환을 좌/우 카메라 패닝으로 통일**(SceneTransition, 사무실·루프탑·슈퍼차저·핀돌 하우스 전 조합 · 탭 순서 기준: 오른쪽 탭이면 카메라가 오른쪽으로, 왼쪽 탭이면 왼쪽으로) · **1초**(준비 0.2s → 이동 0.45s → 도착 0.35s) · 금빛 입자 제거 · 세로 벽/기둥 구간이 화면을 스쳐 지나가며 한쪽엔 출발 공간, 반대쪽엔 도착 공간 · 탭·이벤트 배너·봇 점프 모두 동일 · 연타 무시 · 시뮬레이션 유지 · 동작 줄이기 대응 · 태그 `v47` (롤백 `v46`) |
| v48 | 2026-12-09 | **Liquid Glass UI** — 상단 바·탭·버튼·배너·카드 전부 반투명 유리(블러+채도, 밝은 림, 반사광, 굴절 그라데이션, 크림·골드 틴트) · 젤리 프레스 · 물방울 탭 인디케이터(탭은 누르는 즉시 이동) · 포인터/터치/기울기 반사광(권한 요청 없음) · 겹 그림자 · 팝업 시 뒤 장면 축소+블러+어둡게(심도) · 배너 등장 시 고도감 · 블러 레이어 수 제한 · 동작 줄이기 대응 · 태그 `v48` (롤백 `v47`) |

## 폰트 라이선스

한글 웹폰트는 [Pretendard](https://github.com/orioncactus/pretendard) (Copyright © 2021 Kil Hyung-jin, SIL Open Font License 1.1) 의 공식 dynamic subset 파일을 수정 없이 그대로 넣었어요 (`public/assets/fonts/pretendard/LICENSE.txt`).

## 참고

- 원본은 Grok Bot 캔버스 페이지이고, 이 저장소는 같은 화면을 일반 웹사이트로 옮긴 거예요.
  예전 캔버스 주소는 이 사이트로 옮겼다는 안내만 남아 있어요.
- 공개 저장소라서 코드와 이미지는 누구나 볼 수 있어요. 토큰 · 비밀번호는 넣지 않아요.
