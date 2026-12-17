# ☕ 시우 스튜디오 (Siu Studio)

정시우님의 **1인 AI 카페 오피스** — 셋톡 팀(피클·뮤즈·제미나이·클로드)과 슬랙 팀(루나·솔라)이 카페에서 일하고, **무슨 일을 했는지는 작업 로그로** 한눈에 봅니다.

- 🌐 라이브: **https://sns-factory96.github.io/**
- 🗂 저장소: `SNS-Factory96/SNS-Factory96.github.io` (GitHub Pages, `main` 브랜치 루트)
- 🔌 실시간 DB: Firebase Realtime Database (Spark 무료 플랜)

## 무엇을 보여주나요

화면은 세 덩어리입니다.

| 영역 | 내용 |
| --- | --- |
| ☕ 카페 오피스 씬 | 아이러브커피풍 아이소메트릭 카페에 팀별로 앉은 캐릭터 6명 + 카운터의 대표님. 실시간 상태·말풍선, 탭하면 상세 시트(지금 하는 일 + 최근 작업 로그) |
| 👑 대표 지시하기 | `🎵 셋톡 방으로` / `💼 슬랙으로` 스위치 + 한 줄 입력 + `보내기`. 보내면 `/studio/commands`에 `status:"pending"`으로 쌓이고, 전달 대기 중인 지시는 입력창 아래 작은 칩으로 보입니다(처리되어 `status:"done"`이 되면 사라짐) |
| 📋 작업 로그 | `/studio/logs`에 쌓인 작업 기록을 **최신순**으로. 누가(이름·팀) · 언제(시간) · 어떤 일을 했는지 한 줄씩. 비어 있으면 `아직 기록된 작업 로그가 없어요 ☕` |

팀 채팅방, 카페 평면도, 대표실, 콘텐츠·SNS, 이벤트·체험단, 수익·재무, 요약 숫자 카드는 **모두 삭제**했습니다. 남은 데이터는 `agents`(카페 캐릭터 상태), `logs`(작업 로그), `commands`(대표 지시 큐) 셋뿐입니다.

## 디자인

- 청록(teal) 테마 + 크림·우드 카페 팔레트: `#f0fdfa → #e6fffa` 배경, `#2dd4bf · #14b8a6 · #0d9488` 포인트.
- 팀 컬러: 셋톡 `#6a56cf`(라벤더) · 슬랙 `#a4690f`(앰버).
- 카페 배경 `assets/cafe-office-bg.png`(1050×744, 228KB) 위에 캐릭터를 % 좌표로 배치 — 캐릭터 자리는 `index.html`의 `CAFE_SPOTS`에서 조정합니다.
- 프로필은 3D 클레이 피규어(`assets/avatar-*.png`, 256×256)로 표시됩니다. 파일을 바꾸면 사이트 전체 아이콘이 함께 바뀝니다.
- 카페 씬 캐릭터는 Firebase `status`에 따라 모션이 달라집니다 — `working` 통통 튀는 타이핑 + 💻/⚡ + 김 모락모락, `done` 폴짝폴짝 + 🎉/✨, `idle` 천천히 숨쉬는 기울기 + ☕/💤. 상태만 바꿔도 모션이 자동으로 바뀝니다.
- 말풍선은 그 스탭의 **최근 작업 로그**(6시간 이내) → `task` → 상태별 대사 순서로 보여줍니다.

| 파일 | 대상 |
| --- | --- |
| `assets/avatar-pickle.png` | 피클 (셋톡 · 제작/대시보드) — 민트 앞치마 · ㄹ 배지 · 태블릿과 커피 |
| `assets/avatar-luna.png` | 루나 (슬랙 · 자동화) — 에메랄드 후디 · 헤드셋 · 김 나는 커피 |
| `assets/avatar-muse.png` | 뮤즈 (셋톡 · 팀장) — 라벤더 베레모 · 민트 헤드폰 · 클립보드 |
| `assets/avatar-gemini.png` | 제미나이 (셋톡 · 리서치) — 하늘색 머리 · 별 머리핀 · 책과 돋보기 |
| `assets/avatar-claude.png` | 클로드 (셋톡 · 검수/코드) — 둥근 안경 · 코랄 스웨터 · 노트북 |
| `assets/avatar-sola.png` | 솔라 (슬랙 · 기획) — 버터 옐로 가디건 · 해 머리핀 · 크루아상과 커피 |
| `assets/avatar-siu.png` | 대표 정시우 — 3D 클레이 버전 (업로드 이미지 기반) |
| `assets/cafe-office-bg.png` | 카페 오피스 배경 |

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
    claude   { name:"클로드", role:"셋톡 · 검수/코드", team:"settalk", ... }
    luna     { name:"루나", role:"슬랙 · 자동화", team:"slack", ... }
    sola     { name:"솔라", role:"슬랙 · 기획", team:"slack", ... }
  logs/{pushKey}
             { from, name, team:"settalk|slack", text, ts }
  commands/{pushKey}
             { target:"settalk|slack", text, ts, status:"pending|done" }
```

### 필드 규칙

- `from`: `siu`(대표) · `pickle` · `muse` · `gemini` · `claude` · `luna` · `sola`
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

- `target`이 `settalk`이면 셋톡 팀(피클·뮤즈·제미나이·클로드), `slack`이면 슬랙 팀(루나·솔라)이 처리합니다.
- 처리한 뒤 `status`를 `done`으로 바꾸면 화면의 `전달 대기` 칩에서 빠집니다(기록은 남김).

### 5. 전체 읽기

```bash
curl "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app/studio.json"
```

### 6. JavaScript(Web SDK)에서 붙을 때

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
