# 하렌 | 수익보드

정시우님의 **1인 수익화 대시보드** — 상단 헤더 아래 **2탭**으로 나뉩니다: **탭 1 「운영 · 할 일」**(내가 직접 해야 할 일·D-day, 핵심 숫자 4칸, 수익 트랙 파이프라인 6장)과 **탭 2 「성과 · 퍼널 · 검색」**(전환 퍼널, 실제 검색 노출(색인) 현황, 구글 애드센스 현황). (2026-12-31 00:30 KST 개편 · 2탭 분리 · 검색 색인 실측 · 문구 정리)

- 🌐 라이브: **https://sns-factory96.github.io/** (GitHub Pages · `SNS-Factory96/SNS-Factory96.github.io` `main` 브랜치 루트)
- 📱 미니앱: `haren-revenue-board/` — `pickle://mini-app?id=53224a8c-1681-4338-bd29-a262956cdfe0` (제목 `하렌 | 수익보드`, 아이콘 📊)
- 🔌 실시간 DB: Firebase Realtime Database `siu-studio-ef3ef` (Spark 무료) — `/studio/haren`
- 🎨 팔레트: 웜 크림 아이보리 `#FAF6F0` / `#FFFDF9` · 더스티 로즈 모브 `#B3888E` / `#F3E4E6` · 딥 플럼 차콜 `#2D2430` · 샴페인 골드 `#D9B68C`, 그린/앰버/로즈 신호등 배지
- 🖼 프로필: `assets/siu_sd_profile.png` (2D 일본풍 SD 캐릭터 · 닉네임 `하렌`)

## 화면 구성 (위에서부터)

| # | 영역 | 내용 |
| --- | --- | --- |
| 헤더 | `하렌 \| 수익보드` | 로고 + 아바타 + 오늘 날짜 · 자동 스케줄 7개 시간표(`05:00 파우더룸 출석` · `07:30 무역사 퀴즈` · `09:00 한입 브리핑` · `13:00 오토파일럿` · `17:00 국제무역사` · `21:00 kove 추천` · `21:30 무역사 퀴즈`, 다음 차례 강조) |
| 탭 바 | **운영 · 할 일** (기본) / **성과 · 퍼널 · 검색** | 헤더 아래 2개 탭 버튼(순수 CSS/JS `role="tab"` 전환 · 고른 탭은 `sessionStorage` 에 기억). 탭 1 = 1~3번 영역, 탭 2 = 4~6번 영역 |
| 1 (탭 1) | **내가 직접 해야 할 일** | 수익화·이직 관련 **9건을 2그룹**으로 묶음. 각 항목 = 완료 체크박스 + **날짜/상태 배지** + 짧은 굵은 제목 + 1줄 메모 + 상태 버튼(대기→하는 중→완료). **모든 변경은 Firebase RTDB `/studio/haren` 에 바로 저장** |
| | 🔥 곧 다가오는 일정 (4) | ① `1/1 14:00` **후쿠오카·유후인 유류할증료 재확인** (5/21~23 3주년 여행 · 1/1 14:00 자동 조회 예약 · 25→17단계 인하 후 항공권·료칸 예약) ② `1/4~1/6` **티엑스글로벌 입사일 앞당김 회신·감사 답장** (1/21(목) 입사 확정 · 김아송 Associate에게 회신 · 연봉 3,100만+식대 8,000원 비과세 · 수습 100%) ③ `1/4(월)` **현 직장 1/4 퇴사 통보** (티엑스글로벌 1/21 입사 확정 → 1/4(월) 사직 통보 예정 · 인수인계·서류 정리) ④ `1/5 09:00` **월급날 지인 이체 125,999원** (에스파 연습실·스튜 55,125원 · 에스파 감독님 37,500원 · 매니악 연습실·스튜 33,374원) |
| | 💰 수익화 · 설정 (5) | ⑤ `승인 대기` **kove 겨울 패션 4세트(20종) 승인** (12/30 탐색 보드 4장(661,070원) · 쿠팡 파트너스 링크 변환 후 발행 대기) ⑥ `승인 대기` **kove 뷰티 4세트(16종) 승인** (12/29 탐색 보드 4장 · 쿠팡 파트너스 링크 변환 후 발행 대기) ⑦ `링크 변환` **kove 겨울 뷰티 4세트(16종) 링크 변환** (12/31 21:30 보드 4장·원본 URL 1~16번 전달 · 쿠팡 파트너스 링크 변환 대기) ⑧ `1분 컷` **유튜브 2채널 외부 링크 일회성 인증** (`@onebite_fin` · `@berealty.96` · 폰 인증 1분) ⑨ `2,302P` **패널나우 정산 계좌 등록** (보유 2,302P · 유료 설문 중단 · 계좌 등록 후 출금 가능) |
| | 다가오는 일정 · 발표 D-day (6) | `txg_join` 2027-01-21 D-21(**티엑스글로벌 입사 · 1/21(목) 확정** · 1/4~1/6 앞당김 회신 · 1/4 퇴사 통보 · 연봉 3,100만+식대 8,000원 비과세) · `adsense_review` 12/29 D+2(4곳 모두 준비 중 · 12/31 변동 메일 없음 · GSC 4곳 소유자 확인·사이트맵 성공) · `fukuoka_fuel` 2027-01-01 D-1(14:00 자동 재확인 예약) · `transfer_0105` 2027-01-05 D-5(09:00 알림 예약 · 지인 이체 125,999원) · `posco_final` 12/25 제출 완료(확인함 · 수험번호 100077 · 서류 발표 대기) · `lital_aptitude` 12/24 인적성 제출 완료(확인함 · 1월 중 1차 면접 대기). 카드를 누르면 ‘확인함’으로 체크 |
| 2 (탭 1) | **핵심 숫자 4칸 (KPI)** | ① 오늘 4트랙 발행 `4/4` (한입 4대보험 요율 인상 4채널 · 오토 온보딩 30-60-90 · 무역사 3채널 · kove 릴스 2·3·4번 공개, 뷰티 4세트(16종)·패션 4세트(20종) 링크 변환 대기) ② 애드센스 심사 `4/4` (4곳 모두 준비 중 · 정책 위반 0건 · GSC 4곳 소유자 확인·사이트맵 성공 · 누적 83편) ③ Gumroad 상품 `5종` (`mrmxrw` · `exdcfg` · `otwpwl` · `notion-money-tracker` · `notion-study-planner`, 누적 판매 0건 · $0 · 조회 41 · 12/31 23:40 기준) ④ 사람인 구직 `25건` (25건 지원 · 15곳 열람 · 티엑스글로벌 최종 합격 1/21 입사 확정 · 1/4 퇴사 통보 예정 · 포스코와이드·㈜리탈·후지테크 결과 대기) |
| 3 (탭 1) | **수익 트랙 파이프라인** | ① `kove`(12/31 릴스 2번 뷰티 9종(09:00·4회)·3번 패션 4세트(15:00·4회)·4번 뷰티 13종(21:00·0회) 공개 · 1번 릴스 125회 · 겨울 뷰티 4세트(16종) 보드·원본 URL 전달 · 누적 11편) ② `한입 브리핑`(12/31 「2027년 4대보험 요율 인상 계산법」(09:35~09:54) · 블로그·X·카톡·쇼츠(MUX69iz4hgc) 4채널 발행 완료 · 누적 23편) ③ `AI 오토파일럿`(12/31 「입사·온보딩 첫 달 체크리스트 & 30-60-90일 적응 플랜 5분 컷」(13:21) + 전용 노션 「AI 신규 입사·온보딩 30-60-90일 적응 보드」 · 누적 23편) 04 `하루 1개념 · 국제무역사 공부방`(12/31 스레드 16일차 · 인스타 13일차 해상위험·해상손해 · 쇼츠 12일차 해상보험계약 · 블로그 19차 5절 신용장결제방식 공개(26편) · 퀴즈 21회차 반영 누적 115문제·125단어) ⑤ `설문 패널`(파우더룸 42점(+6pp, 12/31 05:10 · 12월 5주차 5일·32pp) · 패널나우 2,302P(12/30 유료 설문 중단)) ⑥ `사람인 구직`(총 25건 지원 · 15곳 열람 · 티엑스글로벌 최종 합격(12/31 10:24 · 1/21 입사 확정 · 연봉 3,100만+식대 8,000원 비과세 · 면접비 3만 원 입금) · 포스코와이드·㈜리탈·후지테크코리아 결과 대기) — 모든 계정·채널은 바로 누를 수 있는 `<a>` 링크(`target="_blank"` 없음), 수익원 · 스케줄 · 상태 · 병목 · 4단계 |
| 4 (탭 2) | **전환 퍼널 — 조회수 → 클릭 → 수익** | 12/31 23:45 KST 읽기 전용 실측. 요약 4칸(블로그 4곳 조회 1,030 · 스레드 조회 1,030 · 링크트리 CTR 11.5% · Gumroad 전환 0%) + 채널 10줄(블로그 4곳: 오토 98·한입 354·kove 183·무역사 395 / 스레드 @berealty.96 1,030(최근 30일·조회한 사람 643) · @ko.ve_ 미확인(웹 계정 전환 미지원) / 인스타 @berealty.96 통계 미제공(조회수 "--", 프로필 방문·외부 링크 누름 0) · @ko.ve_ 최근 30일 계정 조회수 78·조회한 사람 67·릴스 100%(릴스 1번 125회, 2번 4회, 3번 4회, 4번 0회) / 링크트리 누적 26뷰·3클릭·11.5%·7일 8뷰 2클릭 / Gumroad 41뷰·0판매·0%·변동 없음). 앱·웹에 수치가 없으면 **통계 미제공**, 이번에 로그인 세션을 못 열면 **미확인**으로 표시. 데이터는 `app.js` `DEFAULT_BOARD.funnel` 및 `/studio/haren/board/funnel` |
| 5 (탭 2) | **실제 검색 노출(색인) 현황** | 2026-12-31 23:55 KST 직접 검색 실측(읽기 전용). 요약 4칸: 구글 노출 블로그 `4 / 4` · 구글 확인 결과 `11건`(홈 4 · 글·페이지 7) · 네이버 노출 `0 / 4` · 12/31 글 노출 `0 / 4`. 블로그 4곳 각각 구글 `site:` 결과·대표 노출·네이버 0건과 한계 메모, 구글 `site:`·네이버 검색로 바로 가는 정적 `<a>` 링크. GSC 4곳 소유자 확인·사이트맵 성공(12/31 08:15 진단 · 페이지 리포트 26.12.28 지연 · 속성 4개 계정 분산, 한 계정으로 모으기 vs 유지 시우님 선택 대기). 데이터는 `app.js` `DEFAULT_BOARD.searchIndex` 및 `/studio/haren/board/searchIndex` |
| 6 (탭 2) | **구글 애드센스 현황** | 마스터 `un.realty.96@gmail.com` (`pub-4368809160373435`, 표준 사용자 수락 — 루나 `siu.luna.sns1@gmail.com`) + `https://adsense.google.com/` 링크. 블로그 4곳 표: **4곳 모두 준비 중**(`be-reality66`은 12/28 21:07 재요청 · 정책 위반 0건 · `ai-autopilot-kr`·`kove-archive`는 ads.txt 200 라이브로 재크롤 대기 · 12/31 변동 메일 없음) · ads.txt 200 라이브 · 필수 페이지 3종 완료 · GSC 4곳 소유자 확인·사이트맵 성공(12/31 08:15 진단) |

### 제외한 항목 (2026-12-28 저녁 정리)
- 시우님이 접기로 한 것 — **체험단 전부**(파우더룸 GBH·에이지투웨니스·더페이스샵, 공팔리터 티켓·바디로그·모공세럼, 레뷰 등), **엠브레인 설문·계좌**, **한입 브리핑 인스타그램(@onebite.fin) 개설/가입**, **사람인 12/24 기존 추천 공고 6선**, **생활 항목(1000일 기념일 · 기아 모닝 당근 직거래)**.
- 예전에 시우님이 완료 체크해 둔 `x_chat_pin`(이디야 × 문대 DM 확인, `state: done`, `ts: 1798275521605`)은 `actions` 목록에서는 빠지고 `/studio/haren/archive/actions/x_chat_pin` 에 보존했으며, 제거된 이전 D-day 기록도 `/studio/haren/archive/ddays_1227` 에 남겨 두었다.

### 트랙별 링크

- **kove** — `https://kove-archive.blogspot.com/` · `https://kove-archive.blogspot.com/p/winter-lookbook-4.html` · `https://kove-archive.blogspot.com/p/winter-beauty-4.html` · `https://kove-archive.blogspot.com/p/4.html` · `https://linktr.ee/ko.ve_` · `https://www.instagram.com/ko.ve_/` · `https://www.threads.com/@ko.ve_` · `https://kove-archive.blogspot.com/2026/12/winter-classic-layers-20.html` (12/30 겨울 패션 클래식 20종) · `https://www.instagram.com/ko.ve_/reel/DhjGMSHg4iz/` (릴스 1번 첫 3D 캐릭터) · `https://www.instagram.com/ko.ve_/reel/Dhl4_o3MYFk/` (릴스 2번 뷰티 9종) · `https://www.instagram.com/ko.ve_/reel/DhmiKK7sovu/` (릴스 3번 패션 4세트) · `https://www.instagram.com/ko.ve_/reel/DhnLavxs53l/` (릴스 4번 뷰티 13종)
- **한입 브리핑** — `https://onebite-briefing.blogspot.com/` · `https://onebite-briefing.blogspot.com/2026/12/2027-4-insurance-rates-net-pay-calc.html` (12/31 4대보험 요율 인상 계산법) · `https://x.com/onebite_fin` · `https://pf.kakao.com/_xkInDX` · `https://www.youtube.com/@onebite_fin` · `https://solasfactory.gumroad.com/l/exdcfg` · `https://solasfactory.gumroad.com/l/notion-money-tracker`
- **AI 오토파일럿** — `https://ai-autopilot-kr.blogspot.com/` · `https://ai-autopilot-kr.blogspot.com/2026/12/onboarding-30-60-90-plan-ai-prompts-2027.html` (12/31 입사·온보딩 30-60-90일 적응 플랜) · `https://sky-elm-fce.notion.site/AI-30-60-90-44757fa177b98175b849f27dece7b089?source=copy_link` (AI 신규 입사·온보딩 30-60-90일 적응 보드) · `https://solasfactory.gumroad.com/l/mrmxrw` (AI 오토파일럿 프롬프트 팩 $9) · `https://solasfactory.gumroad.com/l/otwpwl` (7일 생활 리셋 플래너 $9) · `https://sky-elm-fce.notion.site/AI-44457fa177b98181bed4cf46171e7230?source=copy_link` (AI 경비·지출결의·예실 마감 보드 · DB 3개·샘플 31행) · `https://sky-elm-fce.notion.site/AI-43e57fa177b981479ceef7517f2f96f8?source=copy_link` (업무 인수인계 노션 템플릿) · `https://sky-elm-fce.notion.site/AI-43f57fa177b98131ace0e015f714e7ce?source=copy_link` (연말 성과평가 노션 템플릿) · `https://sky-elm-fce.notion.site/AI-44057fa177b981679a34e599947c901e?source=copy_link` (연봉 협상·면접 노션 템플릿) · `https://sky-elm-fce.notion.site/2027-AI-OKR-44157fa177b9817a998fd046f9dbbd1e?source=copy_link` (2027 신년 목표·OKR 노션 템플릿) · `https://sky-elm-fce.notion.site/AI-CS-FAQ-44257fa177b98106bdd5c521268578a4?source=copy_link` (AI CS 응대·클레임·FAQ 매크로 보드) · `https://sky-elm-fce.notion.site/AI-WBS-44357fa177b981d4a37ac9ec052e3da8?source=copy_link` (AI 프로젝트 WBS·리스크·마일스톤 보드) · `https://sky-elm-fce.notion.site/AI-44657fa177b981d19a88c51dcf80427f?source=copy_link` (AI 연말정산·증빙·절세 체크리스트 보드)
- **하루 1개념 · 국제무역사 공부방** — `https://be-reality66.blogspot.com/` · `https://www.threads.com/@berealty.96` · `https://www.instagram.com/berealty.96/` · `https://www.youtube.com/@berealty.96` · `https://ogqmarket.naver.com/` (OGQ 마켓 `국제무역사공부방` 심사 중 2건: 12/20 · 12/22 코발트 에디션) · `https://creators.ogq.me/` · `https://solasfactory.gumroad.com/l/notion-study-planner`
- **설문 패널** — `https://www.panelnow.co.kr/` (패널나우 `시우75` 2,302P)
- **사람인 구직** — `https://www.saramin.co.kr/` · `https://www.saramin.co.kr/zf_user/persons/apply-status-list` (`realstory06` · 총 25건 지원 · 15곳 열람) · `https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=55922070` (티엑스글로벌 공고) · `https://poscowide.applyin.co.kr/jobs/24057` (포스코와이드 공고) · `https://poscowide.applyin.co.kr/jobs/24057/applications/check-status` (지원확인·수정) · `https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=55820583` (후지테크코리아 공고)

## 파일 구조

| 파일 | 설명 |
| --- | --- |
| `index.html` | 정적 웹 페이지 (미니앱 `haren-revenue-board/index.html` 에서 웹 폰트 링크와 `data-firebase.js` 만 바꿔 만든 것) |
| `style.css` | 화면 스타일 (미니앱과 공용) — 12/28 그룹 헤더·배지(`action-group`, `action-badge.ab-*`) + 12/29 전환 퍼널(`funnel-panel`, `fn-*`) + 12/30 D-day `k-이체` 추가 |
| `app.js` | 화면 로직 + 기본 데이터(`DEFAULT_BOARD` — kpis · tracks · adsense · funnel · `ACTION_GROUPS` · `DEFAULT_ACTIONS` · `DDAY_SUMMARY` · `DEFAULT_DDAYS`) (미니앱과 공용) |
| `data-firebase.js` | 정적 웹용 Firebase JS SDK 어댑터 (`/studio/haren` 실시간 구독 + `update`) |
| `assets/siu_sd_profile.png` · `assets/favicon.png` | 프로필 SD 캐릭터(384×384) · 파비콘 |
| `firebase-seed-haren.json` | `/studio/haren` 초기 시드 (v2 · 보드 스냅샷(전환 퍼널 포함) · 할 일 9건 · D-day 6건 `todo`/`false`) |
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
  board          DEFAULT_BOARD 와 같은 v=2 스냅샷 (12/31 23:45 KST 동기화 · funnel · searchIndex 포함)
  actions/{id}  { state: "todo|doing|done", ts }
                id: fukuoka_fuel · txg_reply · txg_resign · transfer_0105 · kove_fashion_1230 · kove_beauty_1229 · kove_beauty_1231 · youtube_link_auth · panelnow_account (9건)
  ddays/{id}    { checked: true|false, result, ts }
                id: txg_join(2027-01-21) · adsense_review · fukuoka_fuel · transfer_0105 · posco_final(checked·done) · lital_aptitude(checked·done) (6건)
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
