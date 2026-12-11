# 피싱업체2 링크 — 읽기 좋게 정리한 소스

세로 화면 낚시 게임 **피싱업체2**의 링크 버전(저장 없는 정적 웹 게임) 소스입니다.
2026-12-11 기준 스냅샷입니다.

## 원본 소스(src/, package.json, vite.config 등)를 넣지 못한 이유

이 링크 버전은 Muse 안에 **번들링이 끝난 `index.html` 하나와 이미지 에셋** 형태로만
존재합니다. 빌드하기 전의 원본 소스 폴더(`src/`의 .jsx/.tsx 파일들), `package.json`,
`vite.config` 같은 빌드 설정 파일은 이 버전의 폴더에 들어 있지 않아서 그대로 드릴 수
없었습니다.

대신 이 zip에는 다음을 넣었습니다.

- `js/app.js` — 번들 결과물을 Prettier로 **읽기 좋게 포맷팅**한 버전 (동작은 동일).
  기능별 시작 위치에 한국어 배너 주석을 달아 두었습니다.
- `css/style.css` — 같은 방식으로 포맷팅한 CSS.
- `CODE-MAP.md` — 낚시·상점·보스전·펫 말풍선·캐릭터/코디 등 기능별 코드 위치 목록.
- 이미지 에셋 전체 (기존 소스 zip과 같은 `assets/` 구조).
- 실행용 최소 `package.json`과 `scripts/` (아래 설명 참고. 원래 빌드 설정이 아니라,
  외부에서 바로 실행·배포할 수 있게 새로 만든 편의용 파일입니다).

변수명은 번들링 때 축약된 상태이고 JSX는 `r.jsx(...)` 호출 형태로 바뀌어 있습니다.
수정 위치는 화면의 한국어 문구(예: "낚시하기", "보스 게이지")나 `assets/` 경로,
`aria-label` 값을 검색하면 잘 찾습니다. 자세한 위치는 `CODE-MAP.md`를 보세요.

## 폴더 구성

```
pisingeobce2-link-readable-source/
├─ index.html        게임 진입점 (css/js 파일을 불러옵니다)
├─ css/
│  └─ style.css      Tailwind 컴파일 CSS + 게임 전용 커스텀 CSS (파일 아래쪽)
├─ js/
│  └─ app.js         게임 전체 코드 (포맷팅된 React 번들, 배너 주석 포함)
├─ assets/           이미지 에셋 (전부 .webp)
│  ├─ coordi/        코디(의상) 이미지
│  ├─ suit/          전신슈트
│  ├─ wing/          날개
│  ├─ fish/          물고기
│  ├─ fx/            이펙트
│  ├─ items/         아이템·아이콘
│  ├─ pets/          펫
│  ├─ arms/          팔·낚싯대 관련
│  └─ design/        디자인 시트용 이미지
├─ scripts/
│  ├─ serve.mjs      개발 서버 (의존성 없음)
│  └─ build.mjs      dist/ 폴더로 복사하는 빌드 스크립트
├─ package.json      npm run dev / npm run build 스크립트
├─ CODE-MAP.md       기능별 코드 위치 목록
├─ README.md         이 파일
└─ CLAUDE.md         클로드 코드가 읽는 프로젝트 설명·규칙
```

## 설치와 실행

Node.js만 있으면 됩니다. 설치할 패키지가 없어서 `npm install`은 사실상 할 일이 없지만,
습관대로 실행해도 됩니다.

```bash
cd pisingeobce2-link-readable-source
npm install        # 설치할 의존성이 없어 바로 끝납니다
npm run dev        # http://localhost:8000 에서 게임 실행
```

Node 없이 파이썬으로도 됩니다.

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

- VS Code의 Live Server 확장으로 `index.html`을 열어도 됩니다.
- 폰트(Jua)는 Google Fonts CDN에서 불러오므로 인터넷 연결이 필요합니다. 폰트만 안 불러와지면 기본 폰트로 표시됩니다.
- 저장이 없습니다. 새로고침하면 캐릭터 선택부터 다시 시작하고 Lv.1 · 코인 300 · 미끼 20으로 시작합니다.

## 빌드와 배포

원래 빌드 과정이 없는 정적 사이트라, 빌드는 배포용 폴더로 복사하는 것뿐입니다.

```bash
npm run build      # dist/ 폴더에 index.html, css/, js/, assets/ 복사
```

`dist/` 폴더를 그대로 올리면 됩니다.

- GitHub Pages: 저장소에 `dist/` 내용을 올리고 Pages 활성화
- Netlify / Vercel: `dist/` 폴더를 드래그해 배포하거나 저장소 연결

## 클로드 코드로 이어서 만들기

```bash
cd pisingeobce2-link-readable-source
claude
```

- `CLAUDE.md`에 게임 규칙과 디자인 기준이 정리되어 있어 클로드 코드가 자동으로 읽습니다.
- `CODE-MAP.md`를 함께 보라고 지시하면 기능별 위치를 바로 찾습니다.
  예: "CODE-MAP.md를 보고 상점 코디 가격을 바꾸는 위치를 찾아줘"
- 이미지를 교체할 때는 같은 파일명으로 덮어쓰면 코드 수정 없이 반영됩니다.
  새 이미지를 추가하면 `js/app.js` 안의 경로 문자열도 함께 바꿔야 합니다.

## 알아둘 점

- 백엔드가 없어서 온라인 초대·랭킹·저장은 없습니다. 기록은 캐릭터별 기록으로 표시됩니다.
- 플래티(펫) 대사는 물고기 TMI와 오늘의 날 대사만 나옵니다(실시간 날씨·주식·뉴스 없음).
- 오리 찌와 수박 찌는 아직 준비 중 상태입니다.
