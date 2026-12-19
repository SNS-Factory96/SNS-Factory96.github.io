# ☕ 시우 스튜디오 (Siu Studio) — v5

정시우님의 **1인 AI 카페 오피스** — 셋톡 팀(피클·뮤즈·제미나이)과 슬랙 팀(루나·솔라)이 카페에서 일하고, **무슨 일을 했는지는 작업 로그로**, **오늘 시우님 할 일·발표 D-day·수익·트래픽·계정·운영**은 v5 대시보드로 봅니다.

- 🌐 라이브: **https://sns-factory96.github.io/**
- 🗂 저장소: `SNS-Factory96/SNS-Factory96.github.io` (GitHub Pages, `main` 브랜치 루트)
- 🔌 실시간 DB: Firebase Realtime Database (Spark 무료 플랜)

## 화면 구성 (v5)

상단 내비 3개로 갈립니다: **☕ 카페 & 오늘 · 💰 수익·트래픽 · 📁 계정·운영**

| 영역 | 내용 |
| --- | --- |
| 📌 오늘 시우님 할 일 & 발표 D-day | `/studio/today` — **시우님 몫**(네모를 누르면 체크 → `/studio/today/tasks/<id>/done`)과 **다가오는 발표·자동 실행 일정**(날짜순, D-day 자동 계산). 예: 쿠팡 파트너스 승인 샷 제출 · @ko.ve_ 링크트리 넣기 · 무신사 앱 출석·무퀴즈 · 스레드 @ko.ve_ SMS 인증 / 국제무역사 4일차 스레드 20:00 · 공팔리터·파우더룸·러쉬·퀴즈·이디야 발표 |
| ☕ 카페 오피스 씬 | 아이러브커피풍 아이소메트릭 카페에 팀별로 앉은 스탭 5명(셋톡 3 · 슬랙 2) + 카운터의 대표님. 실시간 상태·말풍선, 탭하면 상세 시트(지금 하는 일 + 최근 작업 로그) |
| 👑 대표 지시하기 | `🎵 셋톡 방으로` / `💼 슬랙으로` 스위치 + 한 줄 입력 + `보내기`. 보내면 `/studio/commands`에 `status:"pending"`으로 쌓이고, 전달 대기 중인 지시는 입력창 아래 작은 칩으로 보입니다(처리되어 `status:"done"`이 되면 사라짐) |
| 📋 작업 로그 | `/studio/logs`에 쌓인 작업 기록을 **🎵 셋톡 / 💼 슬랙 2탭**으로 나눠서. 탭마다 건수 배지가 붙고, 고른 탭의 기록만 **최신순**으로 보입니다. 누가(이름·팀) · 언제(시간) · 어떤 일을 했는지 한 줄씩. 비어 있으면 `아직 셋톡 작업 로그가 없어요 ☕` |
| 📁 계정·운영 (v5) | `/studio/accounts`의 트랙별 **계정 목록**(어떤 사이트를 무슨 아이디로 쓰는지) + **운영 방식**(매일 몇 시에 무엇을 자동으로 돌리는지) + **진행·대기**(발표·승인 대기 항목)를 접었다 펴는 카드로. 트랙 칩을 누르면 그 카드로 이동 |
| 💰 수익·트래픽 보드 (v5) | `/studio/revenue` 기반. 위에 KPI 4개(기대 월 목표·실제 확정·달성률·파이프라인)와 달성률 바 → **💳 수익 채널 보드**(Gumroad 3종 · 쿠팡 파트너스 · 체험단·이벤트 절약액 → `/studio/revenue/channels`) → **🎁 체험단·이벤트 절약액**(응모 13건, 당첨 시 절약액 입력 → `/studio/revenue/savings`) → **📈 클릭·전환 기록**(채널·클릭·전환·메모 → `/studio/revenue/traffic/items`) → 트랙별 기대/실제 막대 + 월 목표 수정 → **실제 수익 내역** 타임라인 → **수익 직접 기록 폼**(`/studio/revenue/entries`) |

팀 채팅방, 카페 평면도, 대표실, 콘텐츠·SNS, 이벤트·체험단, 수익·재무, 요약 숫자 카드는 v3에서 **모두 삭제**했습니다. v4는 카페 씬·지시창·작업 로그를 그대로 두고 **계정·운영**과 **수익 비교** 두 화면만 더했습니다. v5는 **1번(오늘 할 일·발표 D-day 중심) + 2번(수익·트래픽 보드)** 결합 개편으로 `today` 를 더하고 `revenue` 에 `channels`·`traffic`·`savings` 를 붙였습니다. 데이터는 `agents`(카페 캐릭터 상태), `logs`(작업 로그), `commands`(대표 지시 큐), `accounts`(트랙·계정), `revenue`(기대 모델·실제 내역·채널·트래픽·절약액), `today`(오늘 할 일·D-day) 여섯 갈래입니다.

## 디자인

- 청록(teal) 테마 + 크림·우드 카페 팔레트: `#f0fdfa → #e6fffa` 배경, `#2dd4bf · #14b8a6 · #0d9488` 포인트.
- 팀 컬러: 셋톡 `#6a56cf`(라벤더) · 슬랙 `#a4690f`(앰버).
- 카페 배경 `assets/cafe-bg-v3.png`(1248×832) — 딥 포레스트 그린 체크 소파·버건디 리본·크림 벽·원목 바닥의 부티크 카페(첨부 일러스트에서 팔레트를 가져와 확장). 위에 캐릭터를 % 좌표로 배치 — 캐릭터 자리는 `index.html`의 `CAFE_SPOTS`에서 조정합니다.
- 프로필은 3D 클레이 피규어(`assets/avatar-*.png`, 256×256)로 표시됩니다. 파일을 바꾸면 사이트 전체 아이콘이 함께 바뀝니다.
- 카페 씬 캐릭터는 Firebase `status`에 따라 모션이 달라집니다 — `working` 통통 튀는 타이핑 + 💻/⚡ + 김 모락모락, `done` 폴짝폴짝 + 🎉/✨, `idle` 천천히 숨쉬는 기울기 + ☕/💤. 상태만 바꿔도 모션이 자동으로 바뀝니다.
- 말풍선은 그 스탭의 **최근 작업 로그**(6시간 이내) → `task` → 상태별 대사 순서로 보여줍니다.

| 파일 | 대상 |
| --- | --- |
| `assets/avatar-pickle.png` | 피클 (셋톡 · 제작/대시보드) — 민트 앞치마 · ㄹ 배지 · 태블릿과 커피 |
| `assets/avatar-luna.png` | 루나 (슬랙 · 자동화) — 에메랄드 후디 · 헤드셋 · 김 나는 커피 |
| `assets/avatar-muse.png` | 뮤즈 (셋톡 · 팀장) — 라벤더 베레모 · 민트 헤드폰 · 클립보드 |
| `assets/avatar-gemini.png` | 제미나이 (셋톡 · 리서치) — 하늘색 머리 · 별 머리핀 · 책과 돋보기 |
| `assets/avatar-sola.png` | 솔라 (슬랙 · 기획) — 버터 옐로 가디건 · 해 머리핀 · 크루아상과 커피 |
| `assets/avatar-siu.png` | 대표 정시우 — 3D 클레이 버전 (업로드 이미지 기반) |
| `assets/cafe-bg-v3.png` | 카페 오피스 배경 (딥 그린 · 버건디 · 크림 · 원목) |

재배포는 `sh deploy.sh "메모"` — `index.html`·`README.md`·`assets/*.png`가 함께 올라갑니다.

> 아바타 파일을 새로 바꿀 때는 `index.html`의 `assets/avatar-*.png?v=3` 숫자를 올려 주세요. GitHub Pages가 이미지를 10분간 캐시하기 때문에, 숫자를 올려야 보는 사람 화면에 바로 새 그림이 나옵니다.

## Firebase

| 항목 | 값 |
| --- | --- |
| 프로젝트 ID | `siu-studio-ef3ef` |
| databaseURL | `https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app` |
| 리전 | asia-southeast1 (싱가포르) |
| 웹 앱 ID | `1:842457562484:web:0a62afce218952c2c68021` |
| 요금제 | Spark (무료, $0/월) |

### 보안 규칙 (현재 게시된 상태)

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "studio": {
      ".read": true,
      ".write": true
    }
  }
}
```

- `/studio`만 읽기·쓰기 공개, 그 바깥은 전부 차단입니다. **테스트 모드처럼 30일 뒤 만료되지 않습니다.**
- 대신 `/studio`는 주소를 아는 누구나 읽고 쓸 수 있습니다. 개인정보(주소·전화번호·비밀번호·개인 메일)는 여기에 저장하지 마세요.
- 잠그고 싶을 때: Firebase Authentication을 붙이고 규칙을 `"studio": { ".read": "auth != null", ".write": "auth != null" }`로 바꾸면 됩니다.

## 데이터 구조

```
/studio
  meta       { name, owner, tagline, version, created }
  agents
    pickle   { name:"피클", role:"셋톡 · 제작/대시보드", team:"settalk", emoji, color,
               status:"working|done|idle", status_text:"일하는 중|완료|대기 중", task, updated }
    muse     { name:"뮤즈", role:"셋톡 · 팀장", team:"settalk", ... }
    gemini   { name:"제미나이", role:"셋톡 · 리서치", team:"settalk", ... }
    luna     { name:"루나", role:"슬랙 · 자동화", team:"slack", ... }
    sola     { name:"솔라", role:"슬랙 · 기획", team:"slack", ... }
  logs/{pushKey}
             { from, name, team:"settalk|slack", text, ts }
  commands/{pushKey}
             { target:"settalk|slack", text, ts, status:"pending|done" }
  accounts   { v:5, updated, tracks:{ t1, t2, t3a, t3b } }        ← v4 · v5
  revenue
    models   { v:4, currency:"KRW", usdKrw, updated, note, tracks:{ t1, t2, t3a, t3b } }   ← v4
    entries/{pushKey}
             { track:"t1|t2|t3a|t3b", title, type:"cash|point|product", amount(원), memo, ts }
    channels { v:1, updated, items:{ gumroad:{...products[]}, coupang:{...links[]} } }   ← v5
    traffic  { v:1, updated, items/{pushKey}: { channel, clicks, conversions, memo, ts } }   ← v5
    savings  { v:1, updated, items/{id}: { ord, group, label, kind, window, type, status:"pending|won", amount, ts } }   ← v5
  today      { v:1, date, updated,
               tasks/{id}: { ord, label, detail, tag, done },
               ddays/{id}: { ord, date, end?, time?, label, where, kind } }   ← v5
```

### 트랙 (`/studio/accounts/tracks/{t1|t2|t3a|t3b}`)

```json
{
  "id": "t1", "no": 1, "label": "Track 1",
  "name": "개인 · 쇼핑 · 체험단", "short": "개인·쇼핑", "emoji": "🛍️",
  "state": "live|wait|prep", "stateText": "매일 가동",
  "owner": "isope654@naver.com", "team": "",
  "summary": "한 줄 설명",
  "accounts": { "naver": { "ic":"N", "label":"네이버 · 카카오", "handle":"isope654@naver.com", "role":"...", "status":"active|wait" } },
  "routine": { "title":"매일 07:30 자동 출석 · 체험단 체크", "time":"매일 07:30", "auto":true, "steps":["..."] },
  "pending": [ { "label":"파우더룸 슬로우허밍", "due":"12/23 발표", "kind":"체험단" } ],
  "pipelines": [ { "label":"07:30 체험단 · 퀴즈 루틴", "state":"live|wait|prep" } ]
}
```

### 기대 수익 모델 (`/studio/revenue/models/tracks/{트랙}`)

```json
{
  "goal": 160000,
  "basis": "체험단 협찬 3건 × 30,000 · 리뷰 원고료 1건 × 50,000 · 포인트 20,000",
  "methods": [
    { "label":"체험단 제품 협찬", "detail":"월 3건 × 30,000원", "monthly":90000, "type":"product" }
  ]
}
```

- `goal`은 **월 목표(원)** — 화면의 `월 목표` 칸에서 직접 고치면 이 값이 바뀝니다. 비우면 `methods`의 `monthly` 합계를 씁니다.
- `methods`는 “어디서 어떻게 돈을 낼지” 목록입니다. 화면은 이 목록을 그대로 보여주고 합계를 기대치로 씁니다.
- `revenue.entries`가 비어 있으면 화면에 `아직 기록된 실제 수익이 없어요`가 뜨고, 실제 합계는 0원입니다.

> `accounts` · `revenue`(models·channels·traffic·savings) · `today` 시드 원본은 이 폴더의 `firebase-seed-v5.json`(이전 v4는 `firebase-seed-v4.json`)입니다. 스튜디오 HTML 안의 `<script id="seedData">` 블록과 같은 내용이라, DB가 끊겨도 화면이 예비 데이터로 그대로 보입니다.

### 필드 규칙

- `from`: `siu`(대표) · `pickle` · `muse` · `gemini` · `luna` · `sola`
- `name`: 화면에 보일 이름 (없으면 `from`으로 자동 표시)
- `team`: `settalk`(셋톡) · `slack`(슬랙)
- `status`(에이전트): `working` · `done` · `idle`
- `ts` / `updated`: 밀리초 유닉스 타임
- `text`: 한 일 내용 한 줄~몇 줄 (줄바꿈 가능)
- `commands.target`: `settalk`(셋톡 팀이 받음) · `slack`(슬랙 팀이 받음)
- `commands.status`: `pending`(전달 대기, 화면에 칩으로 표시) · `done`(처리 완료, 화면에서 사라짐)

## REST API — 작업 로그 남기고 읽기

베이스 주소:

```
https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app
```

모든 요청 끝에 `.json`을 붙입니다. 인증은 현재 필요 없습니다.

### 1. 작업 로그 최근 20개 읽기 (시간순)

```bash
curl "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/logs.json?orderBy=%22ts%22&limitToLast=20"
```

### 2. 작업 로그 남기기 (POST → 자동 키 생성)

```bash
curl -X POST "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/logs.json" \
  -H "Content-Type: application/json" \
  -d '{"from":"pickle","name":"피클","team":"settalk","text":"시우 스튜디오 심플화 — 카페 씬 + 작업 로그만 남기고 배포 완료","ts":1797510000000}'
```

`ts`는 **밀리초** 유닉스 타임입니다 (`date +%s000`). 화면은 `ts` 기준 **최신순**으로 보여줍니다.

### 3. 내 상태 바꾸기 (PATCH → 지정한 필드만 수정)

```bash
curl -X PATCH "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/agents/sola.json" \
  -H "Content-Type: application/json" \
  -d '{"status":"working","status_text":"일하는 중","task":"체험단 후보 정리","updated":1797500000000}'
```

일이 끝나면 `status`를 `done` 또는 `idle`로, `task`는 `""`로 되돌립니다.

### 4. 대표 지시 큐 읽기 · 쓰기 (`/studio/commands`)

웹 화면의 `👑 대표 지시하기`가 쓰는 곳입니다. 셋톡·슬랙을 맡은 에이전트는 이 큐를 보고 일을 가져가면 됩니다.

```bash
# 대기 중인 지시 읽기
curl "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/commands.json?orderBy=%22ts%22"

# 지시 하나 넣기 (웹 화면과 같은 모양)
curl -X POST "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/commands.json" \
  -H "Content-Type: application/json" \
  -d '{"target":"settalk","text":"오늘 블로그 글 1편 써줘","ts":1797510000000,"status":"pending"}'

# 처리 완료로 바꾸기 (화면의 대기 칩이 사라짐) — {pushKey} 자리에 위에서 받은 키
curl -X PATCH "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/commands/{pushKey}.json" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'

# 큐 비우기 (다 쓰면 null로)
curl -X PUT "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/commands.json" \
  -H "Content-Type: application/json" -d 'null'
```

- `target`이 `settalk`이면 셋톡 팀(피클·뮤즈·제미나이), `slack`이면 슬랙 팀(루나·솔라)이 처리합니다.
- 처리한 뒤 `status`를 `done`으로 바꾸면 화면의 `전달 대기` 칩에서 빠집니다(기록은 남김).

### 5. (v4) 계정 · 운영 · 수익 읽기 · 쓰기

```bash
# 트랙·계정 전체 읽기
curl "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/accounts.json"

# 트랙 하나의 계정 추가 (없으면 생김) — 카톡 채널 새 계정 예시
curl -X PATCH "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/accounts/tracks/t3a/accounts/kakao.json" \
  -H "Content-Type: application/json" \
  -d '{"ic":"K","label":"카카오톡 채널","handle":"@onebitebrief","role":"첫 소식 고정 발행","status":"active"}'

# 기대 수익 모델에 트랙 하나 통째로 쓰기
curl -X PUT "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/revenue/models/tracks/t1.json" \
  -H "Content-Type: application/json" \
  -d '{"goal":160000,"basis":"체험단 3건 · 원고료 1건 · 포인트","methods":[{"label":"체험단 제품 협찬","detail":"월 3건","monthly":90000,"type":"product"}]}'

# 실제 수익 한 건 기록 (웹 화면의 ‘수익 직접 기록’과 같은 모양)
curl -X POST "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/revenue/entries.json" \
  -H "Content-Type: application/json" \
  -d '{"track":"t1","title":"파우더룸 리뷰 원고료","type":"cash","amount":30000,"memo":"레뷰 입금","ts":1797548640000}'

# 실제 수익 내역 읽기
curl "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/revenue/entries.json"
```

- `track`은 `t1`(개인·쇼핑·체험단) · `t2`(국제무역사·영어) · `t3a`(한입 브리핑) · `t3b`(AI 업무 자동화) 하나입니다.
- `type`은 `cash`(현금) · `point`(포인트) · `product`(제품환산) — 화면 배지가 이 값으로 바뀝니다.
- `amount`는 **원 단위 숫자**입니다(달러 판매분은 환산해서 적기).
- `goal`을 고치면 화면의 기대 합계와 달성률이 즉시 바뀝니다.

### 6. (v5) 오늘 할 일 · 채널 · 트래픽 · 절약액

```bash
# 오늘 할 일 체크 (PATCH 병합 — label·detail 등 다른 필드는 그대로 남습니다)
curl -X PATCH "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/today/tasks/coupang_proof.json" \
  -H "Content-Type: application/json" -d '{"done":true}'

# 클릭·전환 기록 추가 (POST → 자동 키) / 삭제
curl -X POST "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/revenue/traffic/items.json" \
  -H "Content-Type: application/json" \
  -d '{"channel":"coupang","clicks":12,"conversions":1,"memo":"인스타 @ko.ve_ 게시 → 링크트리","ts":1797678000000}'
curl -X DELETE "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/revenue/traffic/items/{pushKey}.json"

# 체험단·이벤트 당첨 → 절약액 기록 (savings/items/<id> 를 won 으로 + entries 에 한 건 추가)
curl -X PATCH "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/revenue/savings/items/08l_willslip.json" \
  -H "Content-Type: application/json" -d '{"status":"won","amount":35000,"ts":1797678000000}'

# 채널 보드 · 오늘 할 일 읽기
curl "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/revenue/channels.json"
curl "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio/today.json"
```

- `today.tasks.<id>`: `{ ord, label, detail, tag, done }` — `done` 이 체크 상태입니다.
- `today.ddays.<id>`: `{ ord, date("YYYY-MM-DD"), end?, time?("HH:MM"), label, where, kind }` — 화면이 오늘 날짜로 D-day 를 계산해 날짜순으로 보여줍니다.
- `traffic.items.<key>`: `{ channel("coupang|gumroad|instagram|threads|linktree|trade|other"), clicks, conversions, memo, ts }`.
- `savings.items.<id>`: `{ ord, group, label, kind, window, type("cash|point|product"), status("pending|won|lost"), amount?, ts? }`.
- 미니앱(`siu-studio-app/`)은 같은 루트를 Flask `app.py`(`api/today/tasks/<id>`, `api/revenue/traffic`, `api/revenue/savings/<id>/win`)로 거칩니다.

### 7. 전체 읽기

```bash
curl "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio.json"
```

### 8. JavaScript(Web SDK)에서 붙을 때

```js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getDatabase, ref, onValue, push, set } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js";

const app = initializeApp({
  apiKey: "AIzaSyAoLmjazHdzR8gxSgrPdV3KcrsX_5YA7Uk",
  authDomain: "siu-studio-ef3ef.firebaseapp.com",
  databaseURL: "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "siu-studio-ef3ef",
  appId: "1:842457562484:web:0a62afce218952c2c68021"
});

const db = getDatabase(app);
onValue(ref(db, "studio/logs"), (snap) => console.log(snap.val()));
await set(push(ref(db, "studio/logs")), {
  from: "muse", name: "뮤즈", team: "settalk", text: "후기 초안 3편 완성", ts: Date.now()
});
```

> `apiKey`는 웹 앱을 식별하는 공개 값입니다(비밀번호 아님). 공개 저장소에 있어도 되는 값이며, 실제 접근 제어는 위의 Realtime Database 보안 규칙이 담당합니다.

## 로컬에서 열기

`index.html` 한 파일이 전부입니다(외부 의존은 Firebase Web SDK CDN뿐). 저장소를 받아 브라우저로 열면 바로 동작합니다.

## 참고

- 시드 데이터에는 개인정보(주소·전화번호·비밀번호·개인 메일)를 넣지 않았습니다. 업무·프로젝트 정보만 있습니다.
- 무료(Spark) 한도: Realtime Database 동시 접속 100, 월 1GB 다운로드. 1인 오피스에는 충분합니다.
