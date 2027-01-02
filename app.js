/* 하렌 | 수익보드 — 화면 로직 (미니앱 · 정적 웹 공용) */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  기본 데이터 (v1 · 2026-12-19 밤 기준)
   *  Firebase /studio/haren/board 도 같은 v면 이 위에 덮어쓴다.
   * ------------------------------------------------------------------ */
  var DEFAULT_BOARD = {
    v: 2,
    brand: {
      name: '하렌',
      board: '수익보드',
      title: '하렌 | 수익보드',
      nick: '하렌'
    },
    schedules: [
      { time: '05:00', name: '파우더룸 출석 체크', short: '파우더룸 출석', desc: '파우더룸 출석 체크 (패널나우 유료 설문 중단 · 잔액 2,302P) — 체험단 제외' },
      { time: '07:30', name: '국제무역사 퀴즈 5+5', short: '무역사 퀴즈', desc: '국제무역사·무역영어 퀴즈 미니앱 아침 5문제·5단어 누적' },
      { time: '09:00', name: '한입 브리핑 발행', short: '한입 브리핑', desc: '단독 기획 · 블로그·X·카톡·유튜브 쇼츠 4채널' },
      { time: '13:00', name: 'AI 오토파일럿 발행', short: '오토파일럿', desc: '단독 기획 · 노션 템플릿 + Gumroad 연계 발행' },
      { time: '17:00', name: '국제무역사 발행', short: '국제무역사', desc: '스레드·인스타·유튜브 쇼츠 3채널' },
      { time: '21:00', name: 'kove 쿠팡 추천', short: 'kove 추천', desc: '뷰티·패션 고정 · 쿠팡 링크 변환 후 전 채널 발행' },
      { time: '21:30', name: '국제무역사 퀴즈 5+5', short: '무역사 퀴즈', desc: '국제무역사·무역영어 퀴즈 미니앱 저녁 5문제·5단어 누적' }
    ],
    kpis: [
      { id: 'publish', title: '오늘 4트랙 발행', value: '4/4', sub: '한입 청년도약계좌 vs 청년미래적금 4채널 · 오토 발주서·납기 안내 메일 · 무역사 3채널 · kove 겨울 뷰티 4세트(16종) 탐색·보드', badge: 'kove 뷰티·패션 3세트(16·20·16종) 링크 변환 대기', tone: 'amber', theme: 'plum' },
      { id: 'adsense', title: '애드센스 심사', value: '3/4', sub: '3곳 준비 중 · onebite-briefing만 주의 필요(1/1 03:36) · 정책 위반 0건', badge: '누적 89편 (무역사 28 · 한입 25 · 오토 25 · kove 11)', tone: 'rose', theme: 'rose' },
      { id: 'gumroad', title: 'Gumroad 상품', value: '5종', sub: '$7~$9 PDF·노션 템플릿 게시 · 조회 42 · 판매 0', badge: '누적 판매 0건 · $0 (1/2 23:40 기준)', tone: 'rose', theme: 'paper' },
      { id: 'jobs', title: '사람인 구직', value: '25건', sub: '25건 지원 · 15곳 열람 · 티엑스글로벌 최종 합격(1/21 입사 확정) · 포스코와이드·㈜리탈·후지테크 결과 대기', badge: '티엑스글로벌 합격 통보 (12/31 10:24) · 1/4 퇴사 통보 예정', tone: 'green', theme: 'paper' }
    ],
    tracks: [
      {
        id: 'kove', no: '01', name: 'kove', tagline: '뷰티·패션 2카테고리 고정',
        links: [
          { label: 'kove-archive.blogspot.com', url: 'https://kove-archive.blogspot.com/' },
          { label: '/p/winter-lookbook-4.html · 겨울 룩북 4세트', url: 'https://kove-archive.blogspot.com/p/winter-lookbook-4.html' },
          { label: '/p/winter-beauty-4.html · 겨울 뷰티 4선', url: 'https://kove-archive.blogspot.com/p/winter-beauty-4.html' },
          { label: '12/30 겨울 패션 클래식 20종', url: 'https://kove-archive.blogspot.com/2026/12/winter-classic-layers-20.html' },
          { label: '/p/4.html · 링크 모음', url: 'https://kove-archive.blogspot.com/p/4.html' },
          { label: 'linktr.ee/ko.ve_', url: 'https://linktr.ee/ko.ve_' },
          { label: '인스타 @ko.ve_', url: 'https://www.instagram.com/ko.ve_/' },
          { label: '릴스 1번 겨울 패션 · 첫 3D 캐릭터 (12/30)', url: 'https://www.instagram.com/ko.ve_/reel/DhjGMSHg4iz/' },
          { label: '릴스 2번 겨울 뷰티 큐레이션 9종 (12/31 09:00)', url: 'https://www.instagram.com/ko.ve_/reel/Dhl4_o3MYFk/' },
          { label: '릴스 3번 겨울 모노톤 코디 4세트 (12/31 15:00)', url: 'https://www.instagram.com/ko.ve_/reel/DhmiKK7sovu/' },
          { label: '릴스 4번 겨울 뷰티 4세트 13종 (12/31 21:00)', url: 'https://www.instagram.com/ko.ve_/reel/DhnLavxs53l/' },
          { label: '릴스 5번 겨울 스타일 4세트 17종 (1/1 09:00)', url: 'https://www.instagram.com/ko.ve_/reel/DhodynQs3BS/' },
          { label: '릴스 6번 겨울 뷰티 4세트 16종 (1/1 15:00)', url: 'https://www.instagram.com/ko.ve_/reel/DhpG7vrMZxU/' },
          { label: '스레드 @ko.ve_', url: 'https://www.threads.com/@ko.ve_' }
        ],
        revenue: ['쿠팡 파트너스', '애드센스'],
        schedule: '매일 21:00 쿠팡 추천 · 뷰티·패션 고정 → 전 채널 발행',
        status: '1/2 겨울 뷰티 4세트(16종·214,250원) 탐색·보드 4장 전달 · 릴스 1~6번 125·7·6·1·22·52회(5·6번 공개 후 +12·+17) · 누적 11편',
        bottleneck: '쿠팡 파트너스 사이트 등록 심사 중 · 12/31 뷰티 4세트(16종)·1/1 겨울 패션 4세트(20종)·1/2 겨울 뷰티 4세트(16종) 링크 변환 대기(시우님 변환 후 발행)',
        badge: { text: '심사 중', tone: 'amber' },
        stages: [
          { label: '발행', state: 'done' },
          { label: '채널', state: 'done' },
          { label: '심사', state: 'wait' },
          { label: '수익', state: 'todo' }
        ]
      },
      {
        id: 'onebite', no: '02', name: '한입 브리핑', tagline: '금융·IT·부동산',
        links: [
          { label: 'onebite-briefing.blogspot.com', url: 'https://onebite-briefing.blogspot.com/' },
          { label: '1/2 청년도약계좌 vs 청년미래적금 비교', url: 'https://onebite-briefing.blogspot.com/2027/01/2027-youth-leap-vs-future-savings-calc.html' },
          { label: '1/2 X 게시물 @onebite_fin', url: 'https://x.com/onebite_fin/status/2139161228899721222' },
          { label: '1/2 카카오톡 채널 게시물', url: 'https://pf.kakao.com/_xkInDX/contents/posts/115847511' },
          { label: '1/2 유튜브 쇼츠 eYalw24fTc8', url: 'https://www.youtube.com/shorts/eYalw24fTc8' },
          { label: 'X @onebite_fin', url: 'https://x.com/onebite_fin' },
          { label: '카톡 @onebitebrief', url: 'https://pf.kakao.com/_xkInDX' },
          { label: '유튜브 @onebite_fin', url: 'https://www.youtube.com/@onebite_fin' },
          { label: '한입 머니 체크리스트 $7', url: 'https://solasfactory.gumroad.com/l/exdcfg' },
          { label: '머니 노션 트래커 $9', url: 'https://solasfactory.gumroad.com/l/notion-money-tracker' }
        ],
        revenue: ['애드센스', '$7·$9 Gumroad'],
        schedule: '매일 09:00 단독 기획 · 블로그·X·카톡·유튜브 쇼츠 4채널',
        status: '1/2 「2027년 청년도약계좌 vs 청년미래적금 비교」(09:42~09:55) — 블로그·X·카톡·쇼츠(eYalw24fTc8) 4채널 발행 완료 · 누적 25편 · GSC 검색 노출 12/30부터 수집 시작',
        bottleneck: '애드센스 주의 필요(1/1 03:36 · 가치가 별로 없는 콘텐츠·게시자 콘텐츠가 없는 화면에 Google 게재 광고) — 필수 페이지 점검 vs 글 쌓으며 대기 선택 대기',
        badge: { text: '주의 필요', tone: 'rose' },
        stages: [
          { label: '발행', state: 'done' },
          { label: '채널', state: 'done' },
          { label: '심사', state: 'wait' },
          { label: '수익', state: 'todo' }
        ]
      },
      {
        id: 'autopilot', no: '03', name: 'AI 오토파일럿', tagline: '노션·AI 자동화',
        links: [
          { label: 'ai-autopilot-kr.blogspot.com', url: 'https://ai-autopilot-kr.blogspot.com/' },
          { label: '1/2 거래처 발주서·납기 확인·납품 지연 안내 메일 3분 컷', url: 'https://ai-autopilot-kr.blogspot.com/2027/01/vendor-po-delivery-delay-email-ai-prompts-2027.html' },
          { label: 'AI 거래처 발주·납기·지연 관리 보드', url: 'https://sky-elm-fce.notion.site/AI-44957fa177b981b0b5fefdb048f59c48?source=copy_link' },
          { label: '1/1 1분기(Q1) 업무·예산·연차 계획표 5분 컷', url: 'https://ai-autopilot-kr.blogspot.com/2027/01/q1-work-budget-leave-plan-ai-prompts-2027.html' },
          { label: 'AI 2027 1분기(Q1) 업무·예산·연차 계획 보드', url: 'https://sky-elm-fce.notion.site/AI-2027-1-Q1-44857fa177b9814391cee5664102ffa3?source=copy_link' },
          { label: 'AI 오토파일럿 프롬프트 팩 $9', url: 'https://solasfactory.gumroad.com/l/mrmxrw' },
          { label: '7일 생활 리셋 플래너 $9', url: 'https://solasfactory.gumroad.com/l/otwpwl' },
          { label: 'AI 경비·지출결의·예실 마감 보드', url: 'https://sky-elm-fce.notion.site/AI-44457fa177b98181bed4cf46171e7230?source=copy_link' },
          { label: 'AI 미수금 회수·거래처 정산 추적 보드', url: 'https://sky-elm-fce.notion.site/AI-44557fa177b98178a2b0f00f0bc6dc96?source=copy_link' },
          { label: 'AI 연말정산·증빙·절세 체크리스트 보드', url: 'https://sky-elm-fce.notion.site/AI-44657fa177b981d19a88c51dcf80427f?source=copy_link' },
          { label: '업무 인수인계 노션 템플릿', url: 'https://sky-elm-fce.notion.site/AI-43e57fa177b981479ceef7517f2f96f8?source=copy_link' },
          { label: '연말 성과평가 노션 템플릿', url: 'https://sky-elm-fce.notion.site/AI-43f57fa177b98131ace0e015f714e7ce?source=copy_link' },
          { label: '연봉 협상·면접 노션 템플릿', url: 'https://sky-elm-fce.notion.site/AI-44057fa177b981679a34e599947c901e?source=copy_link' },
          { label: '2027 신년 목표·OKR 노션 템플릿', url: 'https://sky-elm-fce.notion.site/2027-AI-OKR-44157fa177b9817a998fd046f9dbbd1e?source=copy_link' },
          { label: 'AI CS 응대·클레임·FAQ 매크로 보드', url: 'https://sky-elm-fce.notion.site/AI-CS-FAQ-44257fa177b98106bdd5c521268578a4?source=copy_link' },
          { label: 'AI 프로젝트 WBS·리스크·마일스톤 보드', url: 'https://sky-elm-fce.notion.site/AI-WBS-44357fa177b981d4a37ac9ec052e3da8?source=copy_link' }
        ],
        revenue: ['애드센스', '$9 Gumroad'],
        schedule: '매일 13:00 단독 기획 · 노션 템플릿 + Gumroad 연계 발행',
        status: '1/2 「거래처 발주서·납기 확인·납품 지연 안내 메일 3분 컷」(13:18) 발행 + 전용 노션 「AI 거래처 발주·납기·지연 관리 보드」(DB 4개·샘플 42행) · 누적 25편',
        bottleneck: '애드센스 심사 중',
        badge: { text: '심사 중', tone: 'amber' },
        stages: [
          { label: '발행', state: 'done' },
          { label: '채널', state: 'done' },
          { label: '심사', state: 'wait' },
          { label: '수익', state: 'todo' }
        ]
      },
      {
        id: 'trade', no: '04', name: '하루 1개념 · 국제무역사 공부방', tagline: '국제무역사 1급 · 해외 토픽',
        links: [
          { label: 'be-reality66.blogspot.com', url: 'https://be-reality66.blogspot.com/' },
          { label: '1/2 블로그 21차 7절 무역보험제도', url: 'https://be-reality66.blogspot.com/2027/01/1-21-7.html' },
          { label: '1/2 스레드 18일차 4절 추심결제방식', url: 'https://www.threads.com/@berealty.96/post/Dhr6bhFH2Aa' },
          { label: '1/2 인스타 15일차 1편 무역계약 총정리', url: 'https://www.instagram.com/berealty.96/p/Dhr7IOUGbCR/' },
          { label: '1/2 쇼츠 14일차 해상보험증권과 협회적하약관', url: 'https://www.youtube.com/shorts/dJCi1WK1X4M' },
          { label: '스레드 @berealty.96', url: 'https://www.threads.com/@berealty.96' },
          { label: '인스타 @berealty.96', url: 'https://www.instagram.com/berealty.96/' },
          { label: '유튜브 @berealty.96', url: 'https://www.youtube.com/@berealty.96' },
          { label: '네이버 OGQ 마켓 · 국제무역사공부방', url: 'https://ogqmarket.naver.com/' },
          { label: 'OGQ 크리에이터 스튜디오', url: 'https://creators.ogq.me/' },
          { label: '자격증 스터디 플래너 $7', url: 'https://solasfactory.gumroad.com/l/notion-study-planner' }
        ],
        revenue: ['애드센스', 'OGQ 스티커', '$7 Gumroad'],
        schedule: '매일 17:00 스레드·인스타·유튜브 쇼츠 3채널 · 07:30·21:30 퀴즈 5+5 누적',
        status: '1/2 스레드 18일차(4절 추심결제방식) · 인스타 15일차(1편 무역계약 총정리) · 쇼츠 14일차 해상보험증권과 협회적하약관 · 블로그 21차 7절 무역보험제도 공개(28편) · 퀴즈 24회차(CISG)·25회차(관세법·대외무역관리규정) 반영(누적 135문제·145단어)',
        bottleneck: '애드센스 4곳 준비 중(1/1 진단 · onebite-briefing만 주의 필요) · GSC 4곳 소유자 확인·사이트맵 성공(12/31 진단, 페이지 리포트 26.12.28 지연) · OGQ 스티커 2세트 심사 중 (12/20·12/22) · 퀴즈 스토어 초안 비공개 보류',
        badge: { text: '심사 중', tone: 'amber' },
        stages: [
          { label: '발행', state: 'done' },
          { label: '채널', state: 'done' },
          { label: '심사', state: 'wait' },
          { label: '수익', state: 'todo' }
        ]
      },
      {
        id: 'survey', no: '05', name: '설문 패널', tagline: '패널나우 설문 적립',
        links: [
          { label: '패널나우', url: 'https://www.panelnow.co.kr/' }
        ],
        revenue: ['설문 적립'],
        schedule: '매일 05:00 아침 루틴에서 파우더룸 출석 체크',
        status: '파우더룸 54점(+11pp, 1/2 05:08 · 7일 개근 보너스 10pp 포함 · 12월 5주차 7일·44pp · 1/3부터 1월 1주차) · 패널나우 2,302P(12/30 유료 설문 중단)',
        bottleneck: '패널나우 유료 설문 중단(2,302P 보유) · 정산 계좌 미등록',
        badge: { text: '적립 중', tone: 'green' },
        stages: [
          { label: '가입', state: 'done' },
          { label: '설문', state: 'done' },
          { label: '계좌등록', state: 'todo' },
          { label: '출금', state: 'todo' }
        ]
      },
      {
        id: 'jobs', no: '06', name: '사람인 구직', tagline: '인천 · 송도/연수 정규직',
        links: [
          { label: '사람인', url: 'https://www.saramin.co.kr/' },
          { label: '입사지원 현황', url: 'https://www.saramin.co.kr/zf_user/persons/apply-status-list' },
          { label: '티엑스글로벌 공고 · 포워딩 운영·서류', url: 'https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=55922070' },
          { label: '후지테크코리아 공고 · 구매', url: 'https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=55820583' },
          { label: '포스코와이드 공고 · 행정사무', url: 'https://poscowide.applyin.co.kr/jobs/24057' },
          { label: '포스코와이드 지원확인·수정', url: 'https://poscowide.applyin.co.kr/jobs/24057/applications/check-status' }
        ],
        revenue: ['정규직 이직'],
        schedule: '공고 맞춤 이력서 수정 → 입사지원 → A4 PDF 저장',
        status: '총 25건 지원 · 15곳 열람 · 티엑스글로벌 최종 합격(12/31 10:24 · 1/21 입사 확정 · 연봉 3,100만+식대 8,000원 비과세 · 면접비 3만 원 입금) · 포스코와이드·㈜리탈·후지테크코리아 결과 대기',
        bottleneck: '현 직장 1/4(월) 퇴사 통보 예정 · 1/4~1/6 입사일 앞당김 여부 회신 · 포스코와이드·㈜리탈·후지테크 결과 대기',
        badge: { text: '최종 합격', tone: 'green' },
        stages: [
          { label: '지원 25건', state: 'done' },
          { label: '열람 15곳', state: 'done' },
          { label: '최종 합격 12/31', state: 'done' },
          { label: '입사 1/21', state: 'wait' }
        ]
      }
    ],
    adsense: {
      master: {
        email: 'un.realty.96@gmail.com',
        pub: 'pub-4368809160373435',
        note: '표준 사용자 수락 — 루나 siu.luna.sns1@gmail.com · 1/1 10:29~10:44 정밀 진단 · 1/2 23:44 재확인(변동 없음) · 정책 위반 0건 · 잔액 $6.07 · onebite-briefing만 주의 필요(가치가 별로 없는 콘텐츠·게시자 콘텐츠가 없는 화면에 Google 게재 광고) · GSC 한입 검색 노출 12/30부터 수집 시작',
        url: 'https://adsense.google.com/'
      },
      sites: [
        { id: 'be-reality66', host: 'be-reality66.blogspot.com', name: '하루 1개념 · 국제무역사 공부방', added: true, review: '준비 중 · 12/28 21:07 재요청', reviewTone: 'amber', adsTxt: '승인됨', pages: '3종 완료' },
        { id: 'onebite-briefing', host: 'onebite-briefing.blogspot.com', name: '한입 브리핑', added: true, review: '주의 필요 · 1/1 03:36', reviewTone: 'rose', adsTxt: '승인됨', pages: '3종 완료 · 점검 선택 대기' },
        { id: 'ai-autopilot-kr', host: 'ai-autopilot-kr.blogspot.com', name: 'AI 오토파일럿', added: true, review: '준비 중 · 화면상 ads.txt 없음', reviewTone: 'amber', adsTxt: '200 라이브 (HTTP)', pages: '3종 완료' },
        { id: 'kove-archive', host: 'kove-archive.blogspot.com', name: 'kove', added: true, review: '준비 중 · 화면상 ads.txt 없음', reviewTone: 'amber', adsTxt: '200 라이브 (HTTP)', pages: '3종 완료' }
      ]
    },
    funnel: {
      updated: '2027-01-02 23:45 KST',
      summary: [
        { k: '블로그 4곳 조회', v: '1,156', s: '무역사 456 · 한입 396 · kove 194 · 오토 110' },
        { k: '스레드 조회', v: '1,083', s: '@berealty.96 최근 30일 · 조회한 사람 660' },
        { k: '링크트리 CTR', v: '11.5%', s: '누적 26뷰 → 3클릭 · 7일 8뷰 2클릭' },
        { k: 'Gumroad 전환', v: '0%', s: '조회 42 → 판매 0건 · $0' }
      ],
      note: '통계 미제공 = 앱·웹에 수치가 없음 · 미확인 = 이번에 로그인 세션을 못 열음 · 블로그 트래픽 소스·검색어는 Blogger 통계에서 제공하지 않음 · @ko.ve_ 스레드 인사이트는 웹 계정 전환 미지원으로 미확인 · 인스타는 게시 직후 집계 전 조회수 "--" · 기준 1/2 23:45 KST',
      rows: [
        { group: '블로그', name: 'AI 오토파일럿', handle: 'ai-autopilot-kr.blogspot.com', views: '110', viewsSub: '7일 35 · 오늘 1', clicks: '통계 미제공', clicksSub: '아웃바운드 클릭 추적 없음', ctr: '—', note: '글 25편(1/2 거래처 발주서·납기 확인 메일 공개) · 검색어·리퍼러 통계 미제공' },
        { group: '블로그', name: '한입 브리핑', handle: 'onebite-briefing.blogspot.com', views: '396', viewsSub: '7일 175 · 오늘 11', clicks: '통계 미제공', clicksSub: '아웃바운드 클릭 추적 없음', ctr: '—', note: '글 25편(1/2 청년도약계좌 vs 청년미래적금 공개) · 검색어·리퍼러 통계 미제공' },
        { group: '블로그', name: 'kove 아카이브', handle: 'kove-archive.blogspot.com', views: '194', viewsSub: '7일 53 · 오늘 1', clicks: '통계 미제공', clicksSub: '아웃바운드 클릭 추적 없음', ctr: '—', note: '글 11편(최근 12/30 겨울 패션 클래식 20종) · 검색어·리퍼러 통계 미제공' },
        { group: '블로그', name: '하루 1개념 · 국제무역사 공부방', handle: 'be-reality66.blogspot.com', views: '456', viewsSub: '7일 124 · 오늘 15', clicks: '통계 미제공', clicksSub: '아웃바운드 클릭 추적 없음', ctr: '—', note: '글 28편(21차 7절 무역보험제도 1/2 공개) · 검색어·리퍼러 통계 미제공' },
        { group: '스레드', name: '스레드 @berealty.96', handle: 'threads.com/@berealty.96', views: '1,083', viewsSub: '최근 30일 · 조회한 사람 660', clicks: '통계 미제공', clicksSub: '링크 클릭 통계 없음', ctr: '—', note: '순 팔로워 +2 · 반응 4 · 상위 글 14차 해상보험증권 53회 · 12차 해상보험계약 41회 · 18차(1/2) 추심결제방식 37회 · 운송규칙 37회' },
        { group: '스레드', name: '스레드 @ko.ve_', handle: 'threads.com/@ko.ve_', views: '미확인', viewsSub: '세션 @berealty.96 · 웹 전환 미지원', clicks: '미확인', clicksSub: '—', ctr: '—', note: 'Threads 웹은 다계정 전환 불가 · @ko.ve_ 팔로워 0 · 게시물 3' },
        { group: '인스타', name: '인스타 @berealty.96', handle: 'instagram.com/berealty.96', views: '통계 미제공', viewsSub: '게시물 15 · 팔로워 0', clicks: '0', clicksSub: '프로필 방문 0 · 외부 링크 누름 0', ctr: '—', note: '15일차 게시물(1/2) 조회수·조회한 사람 "--" · 게시물 반응 0' },
        { group: '인스타', name: '인스타 @ko.ve_', handle: 'instagram.com/ko.ve_', views: '160', viewsSub: '최근 30일 계정 · 조회한 사람 137 · 릴스 100%', clicks: '0', clicksSub: '프로필 활동 0 · 좋아요·댓글·저장·공유 0', ctr: '—', note: '게시물 12 · 팔로워 0 · 릴스 1번 125회(12/30) · 2번 7회 · 3번 6회 · 4번 1회 · 5번 22회(1/1 09:00) · 6번 52회(1/1 15:00) · 비팔로워 100%' },
        { group: '링크트리', name: 'linktr.ee/ko.ve_', handle: 'linktr.ee/ko.ve_', views: '26', viewsSub: '누적 26 · 7일 8', clicks: '3', clicksSub: '누적 3클릭 · 7일 2클릭', ctr: '11.5%', note: 'Direct·kove-archive.blogspot.com 유입 · 15개 링크 1페이지 · 최다 클릭 겨울 데일리 뷰티 4선·Winter Beauty Ritual 16종 · New contacts 0 · Pro 무료체험 1/5 09:59 종료 예정' },
        { group: 'Gumroad', name: 'Gumroad 5종 상품', handle: 'solasfactory.gumroad.com', views: '42', viewsSub: '12/2~1/2 · 판매 0 · $0', clicks: '0 판매', clicksSub: '체크아웃 데이터 0 · UTM 링크 0', ctr: '0%', note: '1/1과 동일 42뷰(12/2~1/2 기준) · 유입 Direct 28 · solasfactory 5 · Facebook 5 · l.threads.com 2 · m.facebook.com 2 · 체크아웃 데이터 0 · 상품별 12/30 내역 유지: 스터디 18 · 트래커 9 · 한입 체크리스트 8 · AI 프롬프트 5 · 7일 리셋 1' }
      ]
    },
    searchIndex: {
      updated: '2027-01-02 23:50 KST',
      method: '구글 site:도메인 검색 · 네이버 site:도메인 검색 직접 확인 (읽기 전용)',
      summary: [
        { k: '구글 노출 블로그', v: '4 / 4', s: '4곳 모두 site: 검색결과에 홈 이상 표시' },
        { k: '구글 확인 결과', v: '11건', s: '홈 4 · 글·페이지 7' },
        { k: '네이버 노출', v: '0 / 4', s: 'site: 결과 없음' },
        { k: '1/2 글 노출', v: '0 / 3', s: '구글 결과에 1/2 새 글 없음' }
      ],
      rows: [
        { id: 'ai-autopilot-kr', name: 'AI 오토파일럿', host: 'ai-autopilot-kr.blogspot.com', state: '일부 노출', tone: 'amber',
          google: '2건', googleNote: '기본 2건 · 1/2 글 없음',
          googleRep: '홈 + 12/20 주간보고 요약 글 1편',
          naver: '0건', naverNote: 'site: 결과 없음' },
        { id: 'onebite-briefing', name: '한입 브리핑', host: 'onebite-briefing.blogspot.com', state: '일부 노출', tone: 'amber',
          google: '2건', googleNote: '기본 2건 · 1/2 글 없음',
          googleRep: '홈 + 12/20 신용점수제 글 1편',
          naver: '0건', naverNote: 'site: 결과 없음' },
        { id: 'kove-archive', name: 'kove 아카이브', host: 'kove-archive.blogspot.com', state: '일부 노출', tone: 'amber',
          google: '3건', googleNote: '4→3건 · 12/19 뷰티 글 비표시 · 새 글 없음',
          googleRep: '홈 + Monotone Winter·Winter Beauty Edit 페이지',
          naver: '0건', naverNote: 'site: 결과 없음' },
        { id: 'be-reality66', name: '하루 1개념 · 국제무역사 공부방', host: 'be-reality66.blogspot.com', state: '일부 노출', tone: 'amber',
          google: '4건', googleNote: '3→4건 · 성인인증 제외 안내로 일부 비표시 · 1/2 글 없음',
          googleRep: '홈 + 2025/02 글 + 12/13 해외 토픽 글 + 국제무역사 1급 1차 1절 무역계약 글',
          naver: '0건', naverNote: 'site: 결과 없음' }
      ],
      note: '확인 시각 2027-01-02 23:50 KST · 구글은 로그인(un.realty.96@gmail.com) · KR 검색 환경 기준 site:도메인 검색(filter=0), 네이버는 site:도메인 검색. 구글은 전체 색인 건수를 표시하지 않아 화면에 실제로 표시된 결과 수만 셈. be-reality66은 청소년에게 유해한 결과 제외 안내로 일부 결과가 보이지 않음. 네이버는 blogspot.com 결과에 robots.txt로 인해 정보를 수집할 수 없습니다 라고 표시하며 4곳 모두 결과가 없음. 1/2 새 글 3편(한입 청년도약계좌·오토 발주서 메일·무역사 21차 7절)은 구글·네이버 결과에 아직 없음. kove 12/19 뷰티 글은 이번 조회에서 비표시(4→3건), be-reality66은 무역계약 글 추가로 3→4건. GSC 4곳 소유자 확인·사이트맵 성공(12/31 08:15 진단) · 한입 브리핑 구글 검색 노출수 2026-12-30부터 수집 시작(1/1 08:22 알림) · 페이지 리포트 26.12.28 지연 · 속성 4개 계정 분산(한 계정으로 모으기 vs 유지 시우님 선택 대기).'
    }
  };

  var DEFAULT_ACTIONS = [
    { id: 'fukuoka_fuel', ord: 1, group: 'soon', badge: '재조회 완료', tone: 'amber', label: '후쿠오카·유후인 유류할증료 인하 반영 · 항공권 예약', detail: '1/1 14:06 재조회 완료 · 대한항공 공식 997,400원(-65,200 · KE780 스탠다드 매진) · 이스타 최저 859,791원 · 2월 인상 전 1월 중 결제 유리' },
    { id: 'txg_reply', ord: 2, group: 'soon', badge: '1/4~1/6', tone: 'amber', label: '티엑스글로벌 입사일 앞당김 회신·감사 답장', detail: '1/21(목) 입사 확정 · 1/4~1/6 김아송 Associate에게 회신 · 연봉 3,100만+식대 8,000원 비과세 · 수습 100%' },
    { id: 'txg_resign', ord: 3, group: 'soon', badge: '1/4(월)', tone: 'amber', label: '현 직장 1/4 퇴사 통보', detail: '티엑스글로벌 1/21 입사 확정 → 1/4(월) 사직 통보 예정 · 인수인계·서류 정리' },
    { id: 'transfer_0105', ord: 4, group: 'soon', badge: '1/5 09:00', tone: 'plum', label: '월급날 지인 이체 125,999원', detail: '에스파 연습실·스튜 55,125원 · 에스파 감독님 37,500원 · 매니악 연습실·스튜 33,374원' },
    { id: 'linktree_trial', ord: 5, group: 'soon', badge: '1/5 09:59', tone: 'amber', label: 'Linktree Pro 무료체험 종료 전 결정', detail: '1/5(화) 09:59 KST 종료 · 결제수단 미등록 시 자동 Free 전환 · Pro 유지(결제수단 등록) vs Free 전환(빠지는 기능 확인) 선택' },
    { id: 'adsense_onebite_fix', ord: 6, group: 'soon', badge: '선택 대기', tone: 'rose', label: '한입 브리핑 애드센스 수정 — 필수 페이지 점검 vs 글 쌓기', detail: '1/1 03:36 주의 필요(가치가 별로 없는 콘텐츠·게시자 콘텐츠가 없는 화면에 Google 게재 광고) · 1/2 23:44 재확인 변동 없음 · 필수 페이지 점검 또는 글 쌓으며 대기 선택' },
    { id: 'kove_beauty_0102', ord: 7, group: 'money', badge: '링크 변환', tone: 'rose', label: 'kove 겨울 뷰티 4세트(16종) 링크 변환', detail: '1/2 21:20 보드 4장·원본 URL 1~16번 전달(총 214,250원) · 쿠팡 파트너스 링크 변환 대기' },
    { id: 'kove_fashion_0101', ord: 8, group: 'money', badge: '링크 변환', tone: 'rose', label: 'kove 겨울 패션 4세트(20종) 링크 변환', detail: '1/1 21:07 보드 4장·원본 URL 1~20번 전달(총 404,910원) · 쿠팡 파트너스 링크 변환 대기' },
    { id: 'kove_fashion_1230', ord: 9, group: 'money', badge: '승인 대기', tone: 'rose', label: 'kove 겨울 패션 4세트(20종) 승인', detail: '12/30 탐색 보드 4장(661,070원) · 쿠팡 파트너스 링크 변환 후 발행 대기' },
    { id: 'kove_beauty_1229', ord: 10, group: 'money', badge: '승인 대기', tone: 'rose', label: 'kove 뷰티 4세트(16종) 승인', detail: '12/29 탐색 보드 4장 · 쿠팡 파트너스 링크 변환 후 발행 대기' },
    { id: 'kove_beauty_1231', ord: 11, group: 'money', badge: '링크 변환', tone: 'rose', label: 'kove 겨울 뷰티 4세트(16종) 링크 변환', detail: '12/31 21:30 보드 4장·원본 URL 1~16번 전달 · 쿠팡 파트너스 링크 변환 대기' },
    { id: 'youtube_link_auth', ord: 12, group: 'money', badge: '1분 컷', tone: 'green', label: '유튜브 2채널 외부 링크 일회성 인증', detail: '@onebite_fin · @berealty.96 · 폰 인증 1분' },
    { id: 'panelnow_account', ord: 13, group: 'money', badge: '2,302P', tone: 'gold', label: '패널나우 정산 계좌 등록', detail: '보유 2,302P · 유료 설문 중단 · 계좌 등록 후 출금 가능' }
  ];

  var DDAY_SUMMARY = '티엑스글로벌 최종 합격(12/31 10:24) → 1/21 입사 확정 · 1/4 퇴사 통보 예정 · 1/4~1/6 입사일 앞당김 회신 · 애드센스 onebite-briefing 주의 필요(1/1 03:36, 3곳 준비 중) · Linktree Pro 무료체험 1/5 09:59 종료 · 유류할증료 인하 반영(대한항공 997,400원·이스타 859,791원) · 1/5 09:00 지인 이체 125,999원 · 포스코와이드 서류 발표 대기(수험번호 100077) · ㈜리탈 1월 1차 면접 대기';
  var DEFAULT_DDAYS = [
    { id: 'txg_join', date: '2027-01-21', kind: '구직', label: '티엑스글로벌 입사 · 1/21(목) 확정', where: '1/4~1/6 앞당김 회신 · 1/4 퇴사 통보 · 연봉 3,100만+식대 8,000원 비과세' },
    { id: 'adsense_review', date: '2026-12-29', kind: '심사', label: '애드센스 4곳 재검토 · 1곳 주의 · 3곳 준비 중', where: 'onebite-briefing 주의 필요(1/1 03:36 · 가치가 별로 없는 콘텐츠 등) · 나머지 3곳 준비 중 · 정책 위반 0건 · 잔액 $6.07 · 1/2 23:44 재확인 변동 없음' },
    { id: 'fukuoka_fuel', date: '2027-01-01', kind: '여행', label: '후쿠오카·유후인 유류할증료 인하 반영 · 항공권 결제', where: '1/1 14:06 재조회 완료 · 대한항공 997,400원(KE780 스탠다드 매진)·이스타 최저 859,791원 · 5/21~23 3주년 · 1월 중 결제 유리' },
    { id: 'transfer_0105', date: '2027-01-05', kind: '이체', label: '지인 이체 125,999원', where: '09:00 알림 예약 · 에스파 연습실·스튜 55,125원 · 에스파 감독님 37,500원 · 매니악 연습실·스튜 33,374원' },
    { id: 'posco_final', date: '2026-12-25', kind: '구직', label: '포스코와이드 최종지원 · 제출 완료', where: '수험번호 100077 · 12/25 13:18 제출 · 서류 발표 대기' },
    { id: 'lital_aptitude', date: '2026-12-24', kind: '구직', label: '㈜리탈 BOM 인적성검사 · 제출 완료', where: 'KHAI-P·KHAI-O 제출 완료 (12/24) · 1월 중 1차 면접 대기' }
  ];

  /* ------------------------------------------------------------------ */
  var ACTION_GROUPS = [
    { id: 'soon', emoji: '🔥', title: '곧 다가오는 일정' },
    { id: 'money', emoji: '💰', title: '수익화 · 설정' }
  ];

  var ACTION_CYCLE = ['todo', 'doing', 'done'];
  var ACTION_META = {
    todo: { label: '대기', cls: 'todo' },
    doing: { label: '하는 중', cls: 'doing' },
    done: { label: '완료', cls: 'done' }
  };
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  var KST_MS = 9 * 3600 * 1000;

  var ICONS = {
    spark: '<svg class="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 2.4c.5 4.6 2.5 6.6 7.1 7.1-4.6.5-6.6 2.5-7.1 7.1-.5-4.6-2.5-6.6-7.1-7.1 4.6-.5 6.6-2.5 7.1-7.1Z" fill="currentColor"/><path d="M18.7 14.4c.25 2.05 1.15 2.95 3.2 3.2-2.05.25-2.95 1.15-3.2 3.2-.25-2.05-1.15-2.95-3.2-3.2 2.05-.25 2.95-1.15 3.2-3.2Z" fill="currentColor" opacity=".62"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5l4.4 4.4L19 7.4" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.5 5H19v5.5M19 5l-7.5 7.5M10.5 7H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  var KPI_ICONS = {
    publish: '<svg class="kpi-ic" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 3.8 3.6 10.6l5.9 2.3 2.3 5.9 8.7-15Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9.5 12.9 4.6-4.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    adsense: '<svg class="kpi-ic" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19v-6M10 19V7M15 19v-9M20 19V4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    coupang: '<svg class="kpi-ic" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.2 13.8a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.2 1.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M13.8 10.2a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.2-1.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    gumroad: '<svg class="kpi-ic" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12.5 12.5 20 4 11.5V4h7.5L20 12.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="8.2" cy="8.2" r="1.4" fill="currentColor"/></svg>',
    jobs: '<svg class="kpi-ic" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2.6" stroke="currentColor" stroke-width="1.9"/><path d="M9 7V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6V7M3 12.6h18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'
  };

  var state = {
    board: DEFAULT_BOARD,
    actions: {},
    ddays: {},
    connected: null
  };
  var pending = 0;
  var lastSig = '';
  var refreshing = false;
  var refreshTimer = null;
  var toastTimer = null;

  /* ---------------- helpers ---------------- */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v; /* 우리가 만든 상수 SVG 만 */
        else if (k === 'text') el.textContent = v;
        else if (k.indexOf('on') === 0 && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : String(v));
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var kid = arguments[i];
      if (kid === null || kid === undefined || kid === false) continue;
      el.appendChild(typeof kid === 'string' ? document.createTextNode(kid) : kid);
    }
    return el;
  }

  function $(id) { return document.getElementById(id); }

  function kstNow() {
    return new Date(Date.now() + KST_MS);
  }
  function kstParts() {
    var t = kstNow();
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), hh: t.getUTCHours(), mm: t.getUTCMinutes(), wd: t.getUTCDay() };
  }
  function parseYMD(s) {
    var p = String(s || '').split('-').map(Number);
    if (p.length !== 3 || !p[0] || !p[1] || !p[2]) return null;
    return Date.UTC(p[0], p[1] - 1, p[2]);
  }
  function todayUTC() {
    var p = kstParts();
    return Date.UTC(p.y, p.m - 1, p.d);
  }
  function fmtDot(ymd) {
    var p = String(ymd || '').split('-');
    if (p.length !== 3) return '';
    return Number(p[1]) + '.' + Number(p[2]);
  }
  function fmtWhen(d) {
    var a = fmtDot(d.date);
    if (!d.end || d.end === d.date) return a;
    return a + ' ~ ' + fmtDot(d.end);
  }
  function ddayInfo(d) {
    var start = parseYMD(d.date);
    var end = parseYMD(d.end || d.date);
    var today = todayUTC();
    if (start === null) return { text: '', cls: '' };
    if (today < start) {
      var n = Math.round((start - today) / 86400000);
      return { text: 'D-' + n, cls: n <= 2 ? 'soon' : '' };
    }
    if (today <= end) {
      return { text: (end > start ? '발표 중' : 'D-DAY'), cls: 'today' };
    }
    var past = Math.round((today - end) / 86400000);
    return { text: 'D+' + past, cls: 'past' };
  }
  function nextScheduleIndex(schedules) {
    if (!schedules || !schedules.length) return -1;
    var p = kstParts();
    var nowMin = p.hh * 60 + p.mm;
    var best = -1, bestMin = Infinity, first = -1, firstMin = Infinity;
    schedules.forEach(function (s, i) {
      var parts = String(s.time || '0:0').split(':').map(Number);
      var m = (parts[0] || 0) * 60 + (parts[1] || 0);
      if (m < firstMin) { firstMin = m; first = i; }
      if (m >= nowMin && m < bestMin) { bestMin = m; best = i; }
    });
    return best >= 0 ? best : first;
  }

  /* ---------------- 데이터 흡수 ---------------- */
  function absorb(payload) {
    if (!payload || typeof payload !== 'object') payload = {};
    state.connected = payload.connected === true ? true : (payload.connected === false ? false : null);

    var b = payload.board;
    if (b && typeof b === 'object' && Number(b.v) === Number(DEFAULT_BOARD.v) && Array.isArray(b.tracks) && Array.isArray(b.kpis)) {
      state.board = b;
    } else {
      state.board = DEFAULT_BOARD;
    }

    var dbA = (payload.actions && typeof payload.actions === 'object') ? payload.actions : {};
    state.actions = {};
    DEFAULT_ACTIONS.forEach(function (a) {
      var raw = dbA[a.id];
      var s = raw && typeof raw === 'object' ? raw.state : null;
      state.actions[a.id] = ACTION_CYCLE.indexOf(s) >= 0 ? s : 'todo';
    });

    var dbD = (payload.ddays && typeof payload.ddays === 'object') ? payload.ddays : {};
    state.ddays = {};
    DEFAULT_DDAYS.forEach(function (d) {
      var raw = dbD[d.id];
      state.ddays[d.id] = { checked: !!(raw && raw.checked), result: (raw && raw.result) || '' };
    });
  }

  function applyPayload(payload) {
    absorb(payload);
    var sig = JSON.stringify([state.connected, state.board, state.actions, state.ddays]);
    if (sig === lastSig) { updateSyncLabel(); return; }
    lastSig = sig;
    renderAll();
  }

  /* ---------------- 렌더 ---------------- */
  function renderAll() {
    renderSchedules();
    renderActions();
    renderDdays();
    renderKpis();
    renderTracks();
    renderFunnel();
    renderSearchIndex();
    renderAdsense();
    updateSyncLabel();
  }

  function renderSchedules() {
    var wrap = $('schedule-strip');
    wrap.textContent = '';
    var list = state.board.schedules || [];
    var nextIdx = nextScheduleIndex(list);
    list.forEach(function (s, i) {
      var isNext = i === nextIdx;
      var chip = h('span', { class: 'slot' + (isNext ? ' next' : ''), title: s.name + (s.desc ? ' · ' + s.desc : '') },
        h('span', { class: 't', text: s.time }),
        h('span', { class: 'n', text: s.short || s.name }),
        isNext ? h('span', { class: 'nx', text: '다음' }) : null
      );
      wrap.appendChild(chip);
    });

    var p = kstParts();
    $('today-date').textContent = p.m + '월 ' + p.d + '일 ' + WD[p.wd] + '요일';
    var nextS = nextIdx >= 0 ? list[nextIdx] : null;
    $('today-note').textContent = '자동 스케줄 ' + list.length + '개' + (nextS ? ' · 다음은 ' + nextS.time + ' ' + nextS.name : '');
  }

  function renderActions() {
    var list = $('action-list');
    list.textContent = '';
    var doneCount = 0;
    var byGroup = {};
    DEFAULT_ACTIONS.forEach(function (a) {
      var g = a.group || 'etc';
      if (!byGroup[g]) byGroup[g] = [];
      byGroup[g].push(a);
    });

    ACTION_GROUPS.forEach(function (g) {
      var items = byGroup[g.id] || [];
      if (!items.length) return;
      var groupDone = 0;
      var itemsWrap = h('div', { class: 'action-group-items' });

      items.forEach(function (a) {
        var st = state.actions[a.id] || 'todo';
        if (st === 'done') { doneCount++; groupDone++; }
        var cb = h('button', {
          class: 'check', type: 'button', role: 'checkbox',
          'aria-checked': st === 'done' ? 'true' : 'false',
          'aria-label': a.label + ' — 완료 체크',
          onclick: function () { toggleCheck(a.id); }
        }, h('span', { class: 'box', html: ICONS.check }));

        var stateBtn = h('button', {
          class: 'state-btn ' + st, type: 'button',
          'aria-label': a.label + ' — 상태 바꾸기 (' + ACTION_META[st].label + ')',
          onclick: function () { cycleAction(a.id); }
        }, h('span', { class: 'dot' }), ACTION_META[st].label);

        itemsWrap.appendChild(h('div', { class: 'action-item', 'data-id': a.id, 'data-state': st },
          cb,
          h('div', { class: 'action-body' },
            h('div', { class: 'action-top' },
              a.badge ? h('span', { class: 'action-badge ab-' + (a.tone || 'neutral'), text: a.badge }) : null,
              h('span', { class: 'action-label', text: a.label })
            ),
            a.detail ? h('p', { class: 'action-detail', text: a.detail }) : null
          ),
          stateBtn
        ));
      });

      list.appendChild(h('div', { class: 'action-group action-group--' + g.id, 'data-group': g.id },
        h('div', { class: 'action-group-head' },
          h('span', { class: 'action-group-title' },
            h('span', { class: 'ag-em', 'aria-hidden': 'true', text: g.emoji }),
            g.title
          ),
          h('span', { class: 'action-group-count', text: groupDone + ' / ' + items.length })
        ),
        itemsWrap
      ));
    });

    var prog = $('actions-progress');
    prog.textContent = doneCount + ' / ' + DEFAULT_ACTIONS.length + ' 완료';
    prog.classList.toggle('done', doneCount === DEFAULT_ACTIONS.length);
  }

  function renderDdays() {
    var sum = $('dday-summary');
    if (sum) sum.textContent = DDAY_SUMMARY;
    var list = $('dday-list');
    list.textContent = '';
    var left = 0;
    DEFAULT_DDAYS.forEach(function (d) {
      var s = state.ddays[d.id] || { checked: false };
      if (!s.checked) left++;
      var info = ddayInfo(d);
      var cls = ['dday-item', info.cls, s.checked ? 'checked' : ''].filter(Boolean).join(' ');
      var btn = h('button', {
        class: cls, type: 'button', 'aria-pressed': s.checked ? 'true' : 'false',
        'aria-label': d.label + ' — 발표 확인 ' + (s.checked ? '완료' : '안 함') + ', 누르면 체크',
        onclick: function () { toggleDday(d.id); }
      },
        h('span', { class: 'dday-top' },
          h('span', { class: 'dday-kind k-' + d.kind, text: d.kind }),
          h('span', { class: 'dday-count', text: s.checked ? '확인함' : info.text })
        ),
        h('span', { class: 'dday-label', text: d.label }),
        h('span', { class: 'dday-where', text: fmtWhen(d) + (d.where ? ' · ' + d.where : '') })
      );
      list.appendChild(btn);
    });
    $('dday-note').textContent = left ? ('확인 전 ' + left + '건') : '모두 확인함';
  }

  function renderKpis() {
    var grid = $('kpi-grid');
    grid.textContent = '';
    (state.board.kpis || []).forEach(function (k) {
      var el = h('div', { class: 'kpi kpi--' + (k.theme || 'paper') },
        h('div', { class: 'kpi-head' },
          h('span', { class: 'kpi-title', text: k.title }),
          h('span', { html: KPI_ICONS[k.id] || KPI_ICONS.publish })
        ),
        h('div', { class: 'kpi-value', text: k.value }),
        h('div', { class: 'kpi-sub', text: k.sub }),
        h('div', { class: 'kpi-foot' },
          h('span', { class: 'pill ' + (k.tone || 'green') }, h('span', { class: 'dot' }), k.badge)
        )
      );
      grid.appendChild(el);
    });
  }

  function renderTracks() {
    var wrap = $('track-list');
    wrap.textContent = '';
    (state.board.tracks || []).forEach(function (t) {
      var card = h('article', { class: 'track' });

      card.appendChild(h('div', { class: 'track-head' },
        h('span', { class: 'track-no', text: t.no || '' }),
        t.badge ? h('span', { class: 'pill ' + (t.badge.tone || 'amber') }, h('span', { class: 'dot' }), t.badge.text) : null
      ));
      card.appendChild(h('h3', { class: 'track-name', text: t.name }));
      if (t.tagline) card.appendChild(h('p', { class: 'track-tag', text: t.tagline }));

      if (t.links && t.links.length) {
        var links = h('div', { class: 'track-links' });
        t.links.forEach(function (l) {
          links.appendChild(h('a', { class: 'tlink', href: l.url }, l.label, h('span', { html: ICONS.ext })));
        });
        card.appendChild(links);
      }

      var meta = h('div', { class: 'track-meta' });
      if (t.revenue && t.revenue.length) {
        var chips = h('div', { class: 'chips' });
        t.revenue.forEach(function (r) { chips.appendChild(h('span', { class: 'chip', text: r })); });
        meta.appendChild(h('div', { class: 'mrow' }, h('span', { class: 'mk', text: '수익원' }), chips));
      }
      if (t.schedule) meta.appendChild(h('div', { class: 'mrow' }, h('span', { class: 'mk', text: '스케줄' }), h('span', { class: 'mv', text: t.schedule })));
      if (t.status) meta.appendChild(h('div', { class: 'mrow' }, h('span', { class: 'mk', text: '상태' }), h('span', { class: 'mv ok', text: t.status })));
      if (t.bottleneck) meta.appendChild(h('div', { class: 'mrow warn' }, h('span', { class: 'mk', text: '병목' }), h('span', { class: 'mv warn', text: t.bottleneck })));
      card.appendChild(meta);

      if (t.stages && t.stages.length) {
        var stages = h('div', { class: 'stages' });
        t.stages.forEach(function (s) {
          stages.appendChild(h('div', { class: 'stage ' + s.state },
            h('span', { class: 'stage-bar' }),
            h('span', { class: 'stage-label', text: s.label })
          ));
        });
        card.appendChild(stages);
      }
      wrap.appendChild(card);
    });
  }

  function renderFunnel() {
    var f = state.board.funnel;
    var sub = $('funnel-sub');
    if (sub) sub.textContent = f && f.updated ? ('기준 ' + f.updated + ' · 블로그 4곳 · 스레드 · 인스타 · 링크트리 · Gumroad 실측 (읽기 전용)') : '실측 데이터 없음';
    var upd = $('funnel-updated');
    if (upd) upd.textContent = f && f.updated ? f.updated : '—';

    var sum = $('funnel-summary');
    if (sum) {
      sum.textContent = '';
      if (f && f.summary) {
        f.summary.forEach(function (s) {
          sum.appendChild(h('div', { class: 'fn-stat' },
            h('div', { class: 'fn-stat-k', text: s.k }),
            h('div', { class: 'fn-stat-v', text: s.v }),
            h('div', { class: 'fn-stat-s', text: s.s })
          ));
        });
      }
    }

    var wrap = $('funnel-table');
    if (!wrap) return;
    wrap.textContent = '';
    wrap.appendChild(h('div', { class: 'fn-head' },
      h('span', { text: '채널' }),
      h('span', { text: '조회수' }),
      h('span', { text: '클릭 · 전환' }),
      h('span', { text: 'CTR' })
    ));
    ((f && f.rows) || []).forEach(function (r) {
      var mute = (r.views === '통계 미제공' || r.views === '미확인');
      wrap.appendChild(h('div', { class: 'fn-row' },
        h('div', { class: 'fn-main' },
          h('div', { class: 'fn-title' },
            h('span', { class: 'fn-group', text: r.group }),
            h('span', { class: 'fn-name', text: r.name })
          ),
          h('span', { class: 'fn-handle', text: r.handle })
        ),
        h('div', { class: 'fn-cell' },
          h('span', { class: 'cell-k', text: '조회수' }),
          h('span', { class: 'cell-v', text: r.views }),
          h('span', { class: 'cell-s', text: r.viewsSub })
        ),
        h('div', { class: 'fn-cell' },
          h('span', { class: 'cell-k', text: '클릭 · 전환' }),
          h('span', { class: 'cell-v', text: r.clicks }),
          h('span', { class: 'cell-s', text: r.clicksSub })
        ),
        h('div', { class: 'fn-cell' + (mute ? ' mute' : '') },
          h('span', { class: 'cell-k', text: 'CTR' }),
          h('span', { class: 'cell-v', text: r.ctr })
        ),
        h('p', { class: 'fn-note', text: r.note })
      ));
    });

    var note = $('funnel-note');
    if (note) note.textContent = (f && f.note) || '';
  }

  function renderSearchIndex() {
    var s = (state.board && state.board.searchIndex) || DEFAULT_BOARD.searchIndex;
    if (!s) return;
    var sub = $('search-sub');
    if (sub) sub.textContent = s.method || '구글 site: 검색 · 네이버 검색 직접 확인 (읽기 전용)';
    var upd = $('search-updated');
    if (upd) upd.textContent = s.updated ? (s.updated + ' 확인') : '—';

    var sum = $('search-summary');
    if (sum) {
      sum.textContent = '';
      (s.summary || []).forEach(function (it) {
        sum.appendChild(h('div', { class: 'si-stat' },
          h('div', { class: 'si-stat-k', text: it.k }),
          h('div', { class: 'si-stat-v', text: it.v }),
          h('div', { class: 'si-stat-s', text: it.s })
        ));
      });
    }

    var wrap = $('search-table');
    if (!wrap) return;
    wrap.textContent = '';
    wrap.appendChild(h('div', { class: 'si-head' },
      h('span', { text: '블로그' }),
      h('span', { text: '구글 노출' }),
      h('span', { text: '대표 노출' }),
      h('span', { text: '네이버' })
    ));
    (s.rows || []).forEach(function (r) {
      var links = h('div', { class: 'si-links' },
        h('a', { class: 'tlink', href: 'https://www.google.com/search?q=' + encodeURIComponent('site:' + r.host) }, '구글 site: 검색', h('span', { html: ICONS.ext })),
        h('a', { class: 'tlink', href: 'https://search.naver.com/search.naver?query=' + encodeURIComponent(r.host) }, '네이버 검색', h('span', { html: ICONS.ext }))
      );
      wrap.appendChild(h('div', { class: 'si-row', 'data-id': r.id },
        h('div', { class: 'si-main' },
          h('div', { class: 'si-title' },
            h('span', { class: 'si-name', text: r.name }),
            r.state ? h('span', { class: 'pill ' + (r.tone || 'amber') }, h('span', { class: 'dot' }), r.state) : null
          ),
          h('span', { class: 'si-host', text: r.host }),
          links
        ),
        h('div', { class: 'si-cell' },
          h('span', { class: 'cell-k', text: '구글 노출' }),
          h('span', { class: 'cell-v', text: r.google }),
          h('span', { class: 'cell-s', text: r.googleNote })
        ),
        h('div', { class: 'si-cell' },
          h('span', { class: 'cell-k', text: '대표 노출' }),
          h('span', { class: 'cell-v sm', text: r.googleRep })
        ),
        h('div', { class: 'si-cell mute' },
          h('span', { class: 'cell-k', text: '네이버' }),
          h('span', { class: 'cell-v', text: r.naver }),
          h('span', { class: 'cell-s', text: r.naverNote })
        )
      ));
    });

    var note = $('search-note');
    if (note) note.textContent = s.note || '';
  }

  function asCell(label, ok, value, cls) {
    return h('div', { class: 'as-cell ' + (cls || '') },
      ok ? h('span', { class: 'ck', html: ICONS.check }) : null,
      h('span', null,
        h('span', { class: 'cell-k', text: label }),
        h('span', { class: 'cell-v', text: value })
      )
    );
  }

  function renderAdsense() {
    var ads = state.board.adsense || {};
    var m = ads.master;

    var mWrap = $('adsense-master');
    mWrap.textContent = '';
    if (m) {
      var right = h('div', { class: 'am-right' });
      if (m.url) {
        right.appendChild(h('a', { class: 'as-url', href: m.url }, 'adsense.google.com 열기', h('span', { html: ICONS.ext })));
      }
      if (m.pub) right.appendChild(h('span', { class: 'am-pub', text: m.pub }));
      if (m.note) right.appendChild(h('span', { class: 'am-note', text: m.note }));
      mWrap.appendChild(h('div', { class: 'am-left' },
        h('div', { class: 'am-k', text: 'Google AdSense 마스터 계정' }),
        h('div', { class: 'am-mail', text: m.email || '' })
      ));
      mWrap.appendChild(right);
    }

    var wrap = $('adsense-table');
    wrap.textContent = '';
    wrap.appendChild(h('div', { class: 'as-head' },
      h('span', { text: '블로그' }),
      h('span', { text: '사이트 추가' }),
      h('span', { text: '검토 상태' }),
      h('span', { text: 'ads.txt' }),
      h('span', { text: '필수 페이지 3종' })
    ));
    (ads.sites || []).forEach(function (s) {
      var host = String(s.host || '').replace(/^https?:\/\//, '').replace(/\/+$/, '');
      var urls = h('div', { class: 'as-urls' },
        h('a', { class: 'as-url', href: 'https://' + host + '/' }, 'https://' + host + '/', h('span', { html: ICONS.ext })),
        h('a', { class: 'as-url txt', href: 'https://' + host + '/ads.txt' }, '/ads.txt', h('span', { html: ICONS.ext }))
      );
      var row = h('div', { class: 'as-row' },
        h('div', { class: 'as-site' },
          h('div', { class: 'as-name', text: s.name || host }),
          urls
        ),
        asCell('사이트 추가', !!s.added, s.added ? '추가됨' : '대기', s.added ? 'ok' : 'no'),
        h('div', { class: 'as-cell review' + (s.reviewTone === 'rose' ? ' warn' : '') },
          h('span', { class: 'cell-k', text: '검토 상태' }),
          h('span', { class: 'cell-v' },
            h('span', { class: 'pill ' + (s.reviewTone || 'amber') }, h('span', { class: 'dot' }), s.review || '준비 중')
          )
        ),
        asCell('ads.txt', !!s.adsTxt, s.adsTxt || '대기', s.adsTxt ? 'ok' : 'no'),
        asCell('필수 페이지 3종', !!s.pages, s.pages || '대기', s.pages ? 'ok' : 'no')
      );
      wrap.appendChild(row);
    });
  }

  function updateSyncLabel() {
    var el = $('sync-state');
    if (!el) return;
    if (pending > 0) { el.textContent = '저장 중…'; return; }
    if (state.connected === true) el.textContent = 'Firebase RTDB 실시간 동기화';
    else if (state.connected === false) el.textContent = '오프라인 · 기본값 표시';
    else el.textContent = '불러오는 중…';
  }

  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2800);
  }

  /* ---------------- 저장 ---------------- */
  function saveAction(id, next) {
    var prev = state.actions[id] || 'todo';
    if (prev === next) return;
    if (!window.HB || typeof window.HB.setAction !== 'function') { toast('저장 기능을 쓸 수 없어요.'); return; }
    state.actions[id] = next;
    pending++;
    renderActions();
    updateSyncLabel();
    window.HB.setAction(id, next).then(function () {
      pending = Math.max(0, pending - 1);
      updateSyncLabel();
      scheduleRefresh();
    }).catch(function () {
      pending = Math.max(0, pending - 1);
      if (state.actions[id] === next) state.actions[id] = prev;
      renderActions();
      updateSyncLabel();
      toast('저장을 못 했어요. 연결을 확인하고 다시 눌러 주세요.');
    });
  }

  function toggleCheck(id) {
    var cur = state.actions[id] || 'todo';
    saveAction(id, cur === 'done' ? 'todo' : 'done');
  }

  function cycleAction(id) {
    var cur = state.actions[id] || 'todo';
    var next = ACTION_CYCLE[(ACTION_CYCLE.indexOf(cur) + 1) % ACTION_CYCLE.length];
    saveAction(id, next);
  }

  function toggleDday(id) {
    var prev = state.ddays[id] || { checked: false, result: '' };
    var next = { checked: !prev.checked, result: prev.result || '' };
    if (!window.HB || typeof window.HB.setDday !== 'function') { toast('저장 기능을 쓸 수 없어요.'); return; }
    state.ddays[id] = next;
    pending++;
    renderDdays();
    updateSyncLabel();
    window.HB.setDday(id, { checked: next.checked }).then(function () {
      pending = Math.max(0, pending - 1);
      updateSyncLabel();
      scheduleRefresh();
    }).catch(function () {
      pending = Math.max(0, pending - 1);
      var cur = state.ddays[id] || {};
      if (cur.checked === next.checked) state.ddays[id] = prev;
      renderDdays();
      updateSyncLabel();
      toast('저장을 못 했어요. 연결을 확인하고 다시 눌러 주세요.');
    });
  }

  /* ---------------- 새로고침 ---------------- */
  function refresh() {
    if (!window.HB || typeof window.HB.load !== 'function' || refreshing) return;
    refreshing = true;
    Promise.resolve()
      .then(function () { return window.HB.load(); })
      .then(function (p) {
        if (p && pending === 0) {
          applyPayload(p);
        } else {
          if (state.connected === null) state.connected = false;
          updateSyncLabel();
        }
      })
      .catch(function () {
        if (state.connected === null) { state.connected = false; updateSyncLabel(); }
      })
      .then(function () { refreshing = false; });
  }

  function scheduleRefresh() {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(refresh, 350);
  }

  /* ---------------- 탭 전환 ---------------- */
  function initTabs() {
    var btns = document.querySelectorAll('.tab-btn');
    var panels = document.querySelectorAll('.tab-panel');
    if (!btns.length || !panels.length) return;
    var saved = null;
    try { saved = sessionStorage.getItem('haren:tab'); } catch (e) { /* 저장소 막힘 무시 */ }
    function activate(name) {
      var found = false;
      panels.forEach(function (p) {
        if (p.getAttribute('data-tab-panel') === name) found = true;
      });
      if (!found) name = 'ops';
      btns.forEach(function (b) {
        var on = b.getAttribute('data-tab') === name;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.classList.toggle('is-active', on);
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-tab-panel') !== name;
      });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var name = b.getAttribute('data-tab');
        activate(name);
        try { sessionStorage.setItem('haren:tab', name); } catch (e) { /* 저장소 막힘 무시 */ }
      });
    });
    activate(saved === 'perf' ? 'perf' : 'ops');
  }

  /* ---------------- 시작 ---------------- */
  function boot() {
    initTabs();
    if (window.HB && window.HB.initial) {
      applyPayload(window.HB.initial);
    } else {
      applyPayload(null);
    }
    if (window.HB && typeof window.HB.subscribe === 'function') {
      window.HB.subscribe(function (p) {
        if (pending === 0 && p) applyPayload(p);
      });
    }
    refresh();
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') refresh();
    });
  }

  if (window.HB) boot();
  else window.addEventListener('hb-ready', boot);
})();
