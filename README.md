# 하렌 | 수익보드

정시우님의 **1인 수익화 대시보드** — 오늘 시우님이 직접 해야 할 일과 당첨 발표 D-day, 핵심 숫자 4칸, 4대 수익 트랙 파이프라인, 구글 애드센스 현황을 한 화면에서 봅니다.

- 🌐 라이브: **https://sns-factory96.github.io/** (GitHub Pages · `SNS-Factory96/SNS-Factory96.github.io` `main` 브랜치 루트)
- 📱 미니앱: `haren-revenue-board/` — `pickle://mini-app?id=53224a8c-1681-4338-bd29-a262956cdfe0` (제목 `하렌 | 수익보드`, 아이콘 📊)
- 🔌 실시간 DB: Firebase Realtime Database `siu-studio-ef3ef` (Spark 무료) — `/studio/haren`
- 🎨 팔레트: 웜 크림 아이보리 `#FAF6F0` / `#FFFDF9` · 더스티 로즈 모브 `#B3888E` / `#F3E4E6` · 딥 플럼 차콜 `#2D2430` · 샴페인 골드 `#D9B68C`, 그린/앰버/로즈 신호등 배지
- 🖼 프로필: `assets/siu_sd_profile.png` (2D 일본풍 SD 캐릭터 · 닉네임 `하렌`)

## 화면 구성 (위에서부터)

| # | 영역 | 내용 |
| --- | --- | --- |
| 헤더 | `하렌 \| 수익보드` | 로고 + 아바타 + 오늘 날짜 · 자동 스케줄 5개 시간표(`05:00 · 09:00 · 13:00 · 17:00 · 21:00`, 다음 차례 강조) |
| 1 | **내가 직접 해야 할 일 (하렌 1분 액션 & D-day)** | ① 쿠팡 파트너스 사이트 등록 심사 확인(캡처 3종 전달 완료) ② 매일 21:00 kove 추천 상품 파트너스 링크 변환 ③ `@onebite_fin` 인스타 개설(필요 시 폰 앱). 체크박스(완료) / 상태 배지(대기→하는 중→완료) / D-day 카드(누르면 확인함). **모든 변경은 Firebase RTDB `/studio/haren` 에 바로 저장** |
| 2 | **핵심 숫자 4칸 (KPI)** | ① 오늘 4트랙 발행 `4/4` ② 애드센스 연결/심사 `4/4 · ads.txt 완료 · 심사 중` ③ 쿠팡 파트너스 `4개 링크 라이브 · 사이트 심사 중` ④ Gumroad 판매/수익 `$0 · 3개 상품 $9·$7·$9 게시` (`mrmxrw` · `exdcfg` · `otwpwl`) |
| 3 | **4대 수익 트랙 파이프라인** | ① `kove` ② `한입 브리핑` ③ `AI 오토파일럿` ④ `하루 1개념 · 국제무역사 공부방` — 모든 계정·채널은 바로 누를 수 있는 `<a>` 링크(`target="_blank"` 없음), 수익원 · 스케줄 · 상태 · 병목 · 4단계(발행→채널→심사→수익) |
| 4 | **구글 애드센스 현황** | 마스터 `un.realty.96@gmail.com` (`pub-4368809160373435`, 표준 사용자 수락 — 루나 `siu.luna.sns1@gmail.com`) + `https://adsense.google.com/` 링크. 블로그 4곳 표: 블로그 URL · `/ads.txt` 링크 · 사이트 추가 O · 검토 상태(준비 중) · ads.txt 200 라이브 O · 필수 페이지 3종 O |

### 트랙별 링크

- **kove** — `https://kove-archive.blogspot.com/` · `https://kove-archive.blogspot.com/p/4.html` · `https://linktr.ee/ko.ve_` · `https://www.instagram.com/ko.ve_/` · `https://www.threads.com/@ko.ve_`
- **한입 브리핑** — `https://onebite-briefing.blogspot.com/` · `https://x.com/onebite_fin` · `https://pf.kakao.com/_xkInDX` · `https://solasfactory.gumroad.com/l/exdcfg`
- **AI 오토파일럿** — `https://ai-autopilot-kr.blogspot.com/` · `https://solasfactory.gumroad.com/l/mrmxrw` (AI 오토파일럿 프롬프트 팩 $9) · `https://solasfactory.gumroad.com/l/otwpwl` (7일 생활 리셋 플래너 $9)
- **하루 1개념 · 국제무역사 공부방** — `https://be-reality66.blogspot.com/` · `https://www.threads.com/@berealty.96` · `https://www.instagram.com/berealty.96/`

## 파일 구조

| 파일 | 설명 |
| --- | --- |
| `index.html` | 정적 웹 페이지 (미니앱 `haren-revenue-board/index.html` 에서 웹 폰트 링크와 `data-firebase.js` 만 바꿔 만든 것) |
| `style.css` | 화면 스타일 (미니앱과 공용) |
| `app.js` | 화면 로직 + 기본 데이터(`DEFAULT_BOARD` · `DEFAULT_ACTIONS` · `DEFAULT_DDAYS`) (미니앱과 공용) |
| `data-firebase.js` | 정적 웹용 Firebase JS SDK 어댑터 (`/studio/haren` 실시간 구독 + `update`) |
| `assets/siu_sd_profile.png` · `assets/favicon.png` | 프로필 SD 캐릭터(384×384) · 파비콘 |
| `firebase-seed-haren.json` | `/studio/haren` 초기 시드 (할 일 3건 · D-day 10건 `todo`/`false`) |
| `deploy.sh` | 재배포 스크립트 |

미니앱(`haren-revenue-board/`)은 같은 `index.html` 에 `data-api.js`(Flask 백엔드 `api/...` 호출)를 붙인 것이다. 미니앱 페이지는 바깥 네트워크가 막혀 있어서 `app.py` 가 Firebase RTDB 와 대신 통신한다.

## Firebase (`/studio/haren`)

| 항목 | 값 |
| --- | --- |
| 프로젝트 ID | `siu-studio-ef3ef` |
| databaseURL | `https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app` |
| 리전 | asia-southeast1 |
| 규칙 | `/studio` 만 읽기·쓰기 공개 (기존 v5 와 동일). 개인정보는 저장하지 말 것 |

```
/studio/haren
  v        1
  updated  <ms>
  actions/{id}  { state: "todo|doing|done", ts }      id: coupang_review · kove_links · onebite_insta
  ddays/{id}    { checked: true|false, result, ts }   id: 08l_willslip · 08l_gwimaek · 08l_suaire · ediya_mundae ·
                                                           pw_noet · pw_slowhuming · quiz_broadcast ·
                                                           pw_hanyul · lush · quiz_nps
  board    (선택) v=1 일 때만 페이지 기본값 위에 덮어씀 — 지금은 비워 둠(페이지 내장 기본값 사용)
```

- 페이지 기본값(할 일 문구·D-day 날짜·KPI·트랙 카드·애드센스 표)은 `app.js` 의 `DEFAULT_*` 에 있다. 내용을 바꾸려면 `app.js` 를 고쳐 재배포한다.
- 할 일 문구를 바꾸면 id 는 그대로 두는 편이 좋다(저장된 체크 상태가 id 로 이어지므로).

### REST 예시

```sh
RTDB=https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app
# 할 일 상태
curl -X PATCH "$RTDB/studio/haren/actions/coupang_review.json" -d '{"state":"done","ts":1797691260000}'
# D-day 확인
curl -X PATCH "$RTDB/studio/haren/ddays/pw_noet.json" -d '{"checked":true}'
```

### 미니앱 백엔드 (`haren-revenue-board/app.py`)

| 메서드 | 경로 | 하는 일 |
| --- | --- | --- |
| GET | `api/load` · `api/board` | `/studio/haren` 요약 (`connected`, `actions`, `ddays`, `board`) |
| POST | `api/actions/<id>` | `{"state":"todo|doing|done"}` → `actions/<id>` PATCH |
| POST | `api/ddays/<id>` | `{"checked":true|false}` → `ddays/<id>` PATCH |

## 재배포

```sh
sh deploy.sh "메모"
```

`index.html` · `style.css` · `app.js` · `data-firebase.js` · `README.md` · `firebase-seed-haren.json` · `assets/*.png` 를 `.site-repo/` 로 복사해 `SNS-Factory96/SNS-Factory96.github.io` `main` 에 push 한다 (반영까지 약 30~60초).

> 정적 `index.html` 은 `haren-revenue-board/` 에서 만든다. 미니앱 쪽 화면을 고친 뒤에는 `python3 work/haren_build/build_static.py` 로 정적 `index.html` · `style.css` · `app.js` · `assets/` 를 다시 뽑고 `deploy.sh` 로 올린다.
