# 핀돌 봇 오피스 · PHINDOL OFFICE (웹사이트)

PHINDOL CREW 캐릭터 5명(PHIN · PULSE · NEX · SAVOR · MIMIC)이 **서울 실제 시각**에 맞춰 사무실 · 루프탑 · 슈퍼차저 · 핀돌 하우스를 오가며 하루를 보내는 웹 앱이에요.
캐릭터를 고르면 0.68초 줌 팝 효과로 상세 페이지로 넘어가고, 일일 업무보고 보드와 일과표도 볼 수 있어요.
아이폰(세로)과 PC(900px 이상 와이드 레이아웃) 둘 다 맞춰져 있어요.

## 🔗 사이트

**https://phindol00.github.io/phindol-office-web/**

이 저장소는 GitHub Pages(`main` 브랜치의 `/docs` 폴더)로 바로 배포돼요. 푸시하면 1~2분 안에 사이트에 반영돼요.

## 구성

```
src/
  PhindolOffice.tsx      앱 본체 (Grok Bot 캔버스 v44 소스 그대로, 이미지는 base64로 내장)
  shim/grok-canvas.tsx   캔버스 런타임("grok/canvas")을 대신하는 로컬 구현 (Page · 테마 · React 훅)
  main.tsx               진입점
  site.css               바탕 스타일
  index.template.html    index.html 템플릿 (모바일 viewport · 파비콘 · og/twitter 메타)
public/                  파비콘 · apple-touch-icon · og 이미지 (빌드 때 docs/ 로 복사)
build.mjs                esbuild 빌드 스크립트 (React 포함 번들 + 압축)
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

## 참고

- 원본은 Grok Bot 캔버스 페이지이고, 이 저장소는 같은 화면을 일반 웹사이트로 옮긴 거예요.
  원본(캔버스) 소스와 작업 기록은 비공개 저장소 `phindol-office` 에서 따로 관리해요.
- 공개 저장소라서 코드와 이미지는 누구나 볼 수 있어요. 토큰 · 비밀번호는 넣지 않아요.
