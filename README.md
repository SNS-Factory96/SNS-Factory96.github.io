# 하렌 | 수익보드

정시우님의 **1인 수익화 대시보드** — 내가 직접 해야 할 일(수익화·이직 6건, 2그룹)과 다가오는 일정·발표 D-day, 핵심 숫자 4칸, 수익 트랙 파이프라인(콘텐츠 4트랙 + 설문 패널 · 사람인 구직), **전환 퍼널(조회수 → 클릭 → 수익)**, 구글 애드센스 현황을 한 화면에서 봅니다. (2026-12-29 23:50 KST 전환 퍼널 추가·동기화)

- 🌐 라이브: **https://sns-factory96.github.io/** (GitHub Pages · `SNS-Factory96/SNS-Factory96.github.io` `main` 브랜치 루트)
- 📱 미니앱: `haren-revenue-board/` — `pickle://mini-app?id=53224a8c-1681-4338-bd29-a262956cdfe0` (제목 `하렌 | 수익보드`, 아이콘 📊)
- 🔌 실시간 DB: Firebase Realtime Database `siu-studio-ef3ef` (Spark 무료) — `/studio/haren`
- 🎨 팔레트: 웜 크림 아이보리 `#FAF6F0` / `#FFFDF9` · 더스티 로즈 모브 `#B3888E` / `#F3E4E6` · 딥 플럼 차콜 `#2D2430` · 샴페인 골드 `#D9B68C`, 그린/앰버/로즈 신호등 배지
- 🖼 프로필: `assets/siu_sd_profile.png` (2D 일본풍 SD 캐릭터 · 닉네임 `하렌`)

## 화면 구성 (위에서부터)

| # | 영역 | 내용 |
| --- | --- | --- |
| 헤더 | `하렌 \| 수익보드` | 로고 + 아바타 + 오늘 날짜 · 자동 스케줄 7개 시간표(`05:00 아침 출석·설문` · `07:30 무역사 퀴즈` · `09:00 한입 브리핑` · `13:00 오토파일럿` · `17:00 국제무역사` · `21:00 kove 추천` · `21:30 무역사 퀴즈`, 다음 차례 강조) |
| 1 | **내가 직접 해야 할 일** | 수익화·이직 관련 **6건을 2그룹**으로 묶음. 각 항목 = 완료 체크박스 + **날짜/상태 배지** + 짧은 굵은 제목 + 1줄 메모 + 상태 버튼(대기→하는 중→완료). **모든 변경은 Firebase RTDB `/studio/haren` 에 바로 저장** |
| | 🔥 곧 다가오는 일정 (3) | ① `12/30(수) 15:00` **티엑스글로벌 대면 면접** (송도 스마트스퀘어 A동 1318호 · 11:30 리마인드 + 역질문 체크리스트 자동 발송) ② `검토 대기` **후지테크코리아 확인본 검토** (맞춤 이력서·지원 확인본 검토 후 제출 여부 결정 · 12/30 면접 뒤 처리) ③ `1/1 재확인` **후쿠오카·유후인 유류할증료 재확인** (5/21~23 3주년 여행 · 1/1 유류할증료 인하 반영 후 항공권·료칸 예약) |
| | 💰 수익화 · 설정 (3) | ④ `승인 대기` **kove 뷰티 4세트(16종) 승인** (12/29 탐색 보드 4장 · 쿠팡 링크 변환·발행 사전 승인 대기) ⑤ `1분 컷` **유튜브 2채널 외부 링크 일회성 인증** (`@onebite_fin` · `@berealty.96` · 폰 인증 1분) ⑥ `2,193P` **패널나우 정산 계좌 등록** (보유 2,193P · 계좌 등록 후 출금 가능) |
| | 다가오는 일정 · 발표 D-day (5) | `txg_interview` 12/30 D-1 · `adsense_review` 12/29 D-DAY(4곳 모두 준비 중 · be-reality66 12/28 21:07 재요청) · `fukuoka_fuel` 2027-01-01 D-3 · `posco_final` 12/25 제출 완료(확인함 · 수험번호 100077 · 서류 발표 대기) · `lital_aptitude` 12/24 인적성 제출 완료(확인함 · 1월 중 1차 면접 대기). 카드를 누르면 ‘확인함’으로 체크 |
| 2 | **핵심 숫자 4칸 (KPI)** | ① 오늘 4트랙 발행 `4/4` (한입 2편 · 오토 2편 · 무역사 3채널 · kove 2편 공개, 12/30 3편 예약) ② 애드센스 심사 `4/4` (4곳 모두 준비 중 · 정책 위반 0건 · GSC 3곳 등록·색인 요청 · 누적 74편) ③ Gumroad 상품 `5종` (`mrmxrw` · `exdcfg` · `otwpwl` · `notion-money-tracker` · `notion-study-planner`, 누적 판매 0건 · $0 · 조회 38 · 12/29 23:45 기준) ④ 사람인 구직 `24건` (내일 12/30 15:00 티엑스글로벌 면접 · 포스코와이드 서류 발표 대기 · ㈜리탈 1월 면접 대기) |
| 3 | **수익 트랙 파이프라인** | ① `kove`(12/29 겨울 뷰티 4세트(16종) 보드 전달 · 겨울 모노톤 코디(12:00)·뷰티 글램 케어 13종(18:00) 공개 · 12/30 3편 예약 · 4곳 프사·문구 리브랜딩) ② `한입 브리핑`(12/29 이직·퇴사 체크리스트(12:00) + 2027 최저임금 10,700원(05:41) · X·카톡·쇼츠 3채널 · 인스타는 하지 않음) ③ `AI 오토파일럿`(12/29 신년사(05:38) + 거래처 미수금 독촉·연체 안내 메일(13:21) + 노션 「AI 미수금 회수·거래처 정산 추적 보드」 DB 3개·샘플 33행 · 누적 21편) 04 `하루 1개념 · 국제무역사 공부방`(12/29 스레드 14일차 해상보험증권 · 인스타 11일차 국제운송규칙 · 쇼츠 10일차 국제복합운송 · 퀴즈 17회차 누적 95문제·105단어) ⑤ `설문 패널`(파우더룸 35P · 패널나우 2,193P · r122559 670P 조기 마감(22:30) · 퀵폴 6P 대기 · 엠브레인 제외) ⑥ `사람인 구직`(총 24건 지원 · 15곳 열람 · 티엑스글로벌 면접 확정 12/30 · 포스코와이드 최종지원 완료 · ㈜리탈 인적성 제출 완료 · 후지테크 확인본 검토 대기) — 모든 계정·채널은 바로 누를 수 있는 `<a>` 링크(`target="_blank"` 없음), 수익원 · 스케줄 · 상태 · 병목 · 4단계 |
| 4 | **전환 퍼널 — 조회수 → 클릭 → 수익** | 12/29 23:50 KST 읽기 전용 실측. 요약 4칸(블로그 4곳 조회 877 · 스레드 조회 946 · 링크트리 CTR 4% · Gumroad 전환 0%) + 채널 10줄(블로그 4곳: 오토 92·한입 260·kove 148(05:15)·무역사 377 / 스레드 @berealty.96 946(최근 30일·조회한 사람 603) · @ko.ve_ 미확인 / 인스타 @berealty.96 미노출(조회수 "--", 프로필 방문·외부 링크 누름 0) · @ko.ve_ 미확인 / 링크트리 누적 25뷰·1클릭·4%·7일 8뷰 0클릭 / Gumroad 38뷰·0판매·0%·상품별 스터디 18·트래커 9·체크리스트 7·AI 4·7일 리셋 0). 앱·웹에 수치가 없으면 **미노출**, 이번에 로그인 세션을 못 열면 **미확인**으로 표시. 데이터는 `app.js` `DEFAULT_BOARD.funnel` 및 `/studio/haren/board/funnel` |
| 5 | **구글 애드센스 현황** | 마스터 `un.realty.96@gmail.com` (`pub-4368809160373435`, 표준 사용자 수락 — 루나 `siu.luna.sns1@gmail.com`) + `https://adsense.google.com/` 링크. 블로그 4곳 표: **4곳 모두 준비 중**(`be-reality66`은 12/28 21:07 재요청 · 정책 위반 0건 · `ai-autopilot-kr`·`kove-archive`는 ads.txt 200 라이브로 재크롤 대기) · ads.txt 200 라이브 · 필수 페이지 3종 완료 · GSC 3곳 등록·소유 확인·sitemap 제출·홈 색인 요청 완료(12/29) |

### 제외한 항목 (2026-12-28 저녁 정리)
- 시우님이 접기로 한 것 — **체험단 전부**(파우더룸 GBH·에이지투웨니스·더페이스샵, 공팔리터 티켓·바디로그·모공세럼, 레뷰 등), **엠브레인 설문·계좌**, **한입 브리핑 인스타그램(@onebite.fin) 개설/가입**, **사람인 12/24 기존 추천 공고 6선**, **생활 항목(1000일 기념일 · 기아 모닝 당근 직거래)**.
- 예전에 시우님이 완료 체크해 둔 `x_chat_pin`(이디야 × 문대 DM 확인, `state: done`, `ts: 1798275521605`)은 `actions` 목록에서는 빠지고 `/studio/haren/archive/actions/x_chat_pin` 에 보존했으며, 제거된 이전 D-day 기록도 `/studio/haren/archive/ddays_1227` 에 남겨 두었다.

### 트랙별 링크

- **kove** — `https://kove-archive.blogspot.com/` · `https://kove-archive.blogspot.com/p/winter-lookbook-4.html` · `https://kove-archive.blogspot.com/p/winter-beauty-4.html` · `https://kove-archive.blogspot.com/p/4.html` · `https://linktr.ee/ko.ve_` · `https://www.instagram.com/ko.ve_/` · `https://www.threads.com/@ko.ve_`
- **한입 브리핑** — `https://onebite-briefing.blogspot.com/` · `https://x.com/onebite_fin` · `https://pf.kakao.com/_xkInDX` · `https://www.youtube.com/@onebite_fin` · `https://solasfactory.gumroad.com/l/exdcfg` · `https://solasfactory.gumroad.com/l/notion-money-tracker`
- **AI 오토파일럿** — `https://ai-autopilot-kr.blogspot.com/` · `https://solasfactory.gumroad.com/l/mrmxrw` (AI 오토파일럿 프롬프트 팩 $9) · `https://solasfactory.gumroad.com/l/otwpwl` (7일 생활 리셋 플래너 $9) · `https://sky-elm-fce.notion.site/AI-44457fa177b98181bed4cf46171e7230?source=copy_link` (AI 경비·지출결의·예실 마감 보드 · DB 3개·샘플 31행) · `https://sky-elm-fce.notion.site/AI-43e57fa177b981479ceef7517f2f96f8?source=copy_link` (업무 인수인계 노션 템플릿) · `https://sky-elm-fce.notion.site/AI-43f57fa177b98131ace0e015f714e7ce?source=copy_link` (연말 성과평가 노션 템플릿) · `https://sky-elm-fce.notion.site/AI-44057fa177b981679a34e599947c901e?source=copy_link` (연봉 협상·면접 노션 템플릿) · `https://sky-elm-fce.notion.site/2027-AI-OKR-44157fa177b9817a998fd046f9dbbd1e?source=copy_link` (2027 신년 목표·OKR 노션 템플릿) · `https://sky-elm-fce.notion.site/AI-CS-FAQ-44257fa177b98106bdd5c521268578a4?source=copy_link` (AI CS 응대·클레임·FAQ 매크로 보드) · `https://sky-elm-fce.notion.site/AI-WBS-44357fa177b981d4a37ac9ec052e3da8?source=copy_link` (AI 프로젝트 WBS·리스크·마일스톤 보드)
- **하루 1개념 · 국제무역사 공부방** — `https://be-reality66.blogspot.com/` · `https://www.threads.com/@berealty.96` · `https://www.instagram.com/berealty.96/` · `https://www.youtube.com/@berealty.96` · `https://ogqmarket.naver.com/` (OGQ 마켓 `국제무역사공부방` 심사 중 2건: 12/20 · 12/22 코발트 에디션) · `https://creators.ogq.me/` · `https://solasfactory.gumroad.com/l/notion-study-planner`
- **설문 패널** — `https://www.panelnow.co.kr/` (패널나우 `시우75` 2,131P)
- **사람인 구직** — `https://www.saramin.co.kr/` · `https://www.saramin.co.kr/zf_user/persons/apply-status-list` (`realstory06` · 총 24건 지원 · 15곳 열람) · `https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=55922070` (티엑스글로벌 공고) · `https://poscowide.applyin.co.kr/jobs/24057` (포스코와이드 공고) · `https://poscowide.applyin.co.kr/jobs/24057/applications/check-status` (지원확인·수정)

## 파일 구조

| 파일 | 설명 |
| --- | --- |
| `index.html` | 정적 웹 페이지 (미니앱 `haren-revenue-board/index.html` 에서 웹 폰트 링크와 `data-firebase.js` 만 바꿔 만든 것) |
| `style.css` | 화면 스타일 (미니앱과 공용) — 12/28 그룹 헤더·배지(`action-group`, `action-badge.ab-*`) + 12/29 전환 퍼널(`funnel-panel`, `fn-*`) 추가 |
| `app.js` | 화면 로직 + 기본 데이터(`DEFAULT_BOARD` — kpis · tracks · adsense · funnel · `ACTION_GROUPS` · `DEFAULT_ACTIONS` · `DDAY_SUMMARY` · `DEFAULT_DDAYS`) (미니앱과 공용) |
| `data-firebase.js` | 정적 웹용 Firebase JS SDK 어댑터 (`/studio/haren` 실시간 구독 + `update`) |
| `assets/siu_sd_profile.png` · `assets/favicon.png` | 프로필 SD 캐릭터(384×384) · 파비콘 |
| `firebase-seed-haren.json` | `/studio/haren` 초기 시드 (v2 · 보드 스냅샷(전환 퍼널 포함) · 할 일 6건 · D-day 5건 `todo`/`false`) |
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
  v        2
  updated  <ms>
  board          DEFAULT_BOARD 와 같은 v=2 스냅샷 (12/29 23:50 KST 동기화 · funnel 포함)
  actions/{id}  { state: "todo|doing|done", ts }
                id: txg_interview · fujitech_review · fukuoka_fuel · kove_beauty_1229 · youtube_link_auth · panelnow_account (6건)
  ddays/{id}    { checked: true|false, result, ts }
                id: txg_interview · adsense_review · fukuoka_fuel · posco_final(checked·done) · lital_aptitude(checked·done) (5건)
  archive/      actions/x_chat_pin(done·12/26 17:58) · ddays_1227(제거된 D-day 14건 기록) · archived_at
```

- 페이지 기본값(할 일 문구·배지·그룹·D-day 날짜·KPI·트랙 카드·애드센스 표)은 `app.js` 의 `DEFAULT_*` 에 있고, 같은 v=2 스냅샷이 `/studio/haren/board` 에도 저장돼 있다(둘 중 `/studio/haren/board` 가 페이지 기본값 위에 덮어씀). 내용을 바꾸려면 `app.js` 와 `/studio/haren/board` 를 함께 갱신한다.
- 할 일 문구를 바꾸면 id 는 그대로 두는 편이 좋다(저장된 체크 상태가 id 로 이어지므로). `actions` 노드는 id 별 상태만 저장하고, 그룹·배지·제목·메모는 `app.js` 의 `DEFAULT_ACTIONS`(`group`, `badge`, `tone`, `label`, `detail`)에 있다.
- 주의: Firebase REST `PATCH` 는 한 단계 위 경로(`/studio/haren`)에 객체(`actions`, `ddays`)를 넘기면 그 객체 전체를 교체한다. 하위 키 하나만 바꿀 때는 `/studio/haren/actions/<id>.json` 처럼 그 키 경로에 PATCH 한다.

### REST 예시

```sh
RTDB=https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app
# 할 일 상태
curl -X PATCH "$RTDB/studio/haren/actions/adsense_review.json" -d '{"state":"done","ts":1797863072828}'
# D-day 확인
curl -X PATCH "$RTDB/studio/haren/ddays/txg_interview.json" -d '{"checked":true}'
```

### 미니앱 백엔드 (`haren-revenue-board/app.py`)

| 메서드 | 경로 | 하는 일 |
| --- | --- | --- |
| GET | `api/load` · `api/board` | `/studio/haren` 요약 (`connected`, `actions`, `ddays`, `board`) |
| POST | `api/actions/<id>` | `{"state":"todo|doing|done"}` → `actions/<id>` PATCH |
| POST | `api/ddays/<id>` | `{"checked":true|false}` → `ddays/<id>` PATCH |

## 재배포

```sh
python3 work/haren_build/build_static.py
sh siu-studio/deploy.sh "메모"
```

`index.html` · `style.css` · `app.js` · `data-firebase.js` · `README.md` · `firebase-seed-haren.json` · `assets/*.png` 를 `.site-repo/` 로 복사해 `SNS-Factory96/SNS-Factory96.github.io` `main` 에 push 한다 (반영까지 약 30~60초).

> 정적 `index.html` 은 `haren-revenue-board/` 에서 만든다. 미니앱 쪽 화면을 고친 뒤에는 `python3 work/haren_build/build_static.py` 로 정적 `index.html` · `style.css` · `app.js` · `assets/` 를 다시 뽑고 `deploy.sh` 로 올린다. 미니앱은 `mini-app update 53224a8c-1681-4338-bd29-a262956cdfe0 --file haren-revenue-board/index.html --seen <marker>` 로 갱신한다.
