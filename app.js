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
      { time: '05:00', name: '아침 체험단 체크', short: '체험단 체크', desc: '출석·체험단·발표 · 경쟁률 5:1 미만·선결제 제외 · 타오바오 제외' },
      { time: '07:30', name: '국제무역사 퀴즈 5+5', short: '무역사 퀴즈', desc: '국제무역사·무역영어 퀴즈 미니앱 아침 5문제·5단어 누적' },
      { time: '09:00', name: '한입 브리핑 발행', short: '한입 브리핑', desc: '단독 기획 · 블로그·X·카톡·유튜브 쇼츠 (인스타 @onebite.fin 개설만)' },
      { time: '13:00', name: 'AI 오토파일럿 발행', short: '오토파일럿', desc: '단독 기획 · 노션 템플릿 + Gumroad 연계 발행' },
      { time: '17:00', name: '국제무역사 발행', short: '국제무역사', desc: '스레드·인스타·유튜브 쇼츠 3채널' },
      { time: '21:00', name: 'kove 쿠팡 추천', short: 'kove 추천', desc: '뷰티·패션 고정 · 쿠팡 링크 변환 후 전 채널 발행' },
      { time: '21:30', name: '국제무역사 퀴즈 5+5', short: '무역사 퀴즈', desc: '국제무역사·무역영어 퀴즈 미니앱 저녁 5문제·5단어 누적' }
    ],
    kpis: [
      { id: 'publish', title: '오늘 4트랙 발행', value: '3/4', sub: '한입 4채널 · 오토파일럿 · 무역사 3채널 · kove 링크 대기', badge: 'kove 12/27 겨울 뷰티 4세트(16종) + 12/26 패션 20종 회신 대기', tone: 'amber', theme: 'plum' },
      { id: 'adsense', title: '애드센스 심사', value: '3/4', sub: '3곳 심사 중 · be-reality66 보류 (12/29 재검토)', badge: '4곳 사이트 연결 · ads.txt 라이브', tone: 'amber', theme: 'rose' },
      { id: 'gumroad', title: 'Gumroad 상품', value: '5종', sub: '$7~$9 PDF·노션 템플릿 게시', badge: '누적 판매 0건 (12/20 기준)', tone: 'rose', theme: 'paper' },
      { id: 'jobs', title: '사람인 구직', value: '24건', sub: '포스코와이드 최종지원 완료(수험번호 100077) · ㈜리탈 인적성 제출 완료 · 1월 면접 대기', badge: '포스코와이드 최종지원 완료 · 서류 발표 대기', tone: 'green', theme: 'paper' }
    ],
    tracks: [
      {
        id: 'kove', no: '01', name: 'kove', tagline: '뷰티·패션 2카테고리 고정',
        links: [
          { label: 'kove-archive.blogspot.com', url: 'https://kove-archive.blogspot.com/' },
          { label: '/p/winter-lookbook-4.html · 겨울 룩북 4세트', url: 'https://kove-archive.blogspot.com/p/winter-lookbook-4.html' },
          { label: '/p/winter-beauty-4.html · 겨울 뷰티 4선', url: 'https://kove-archive.blogspot.com/p/winter-beauty-4.html' },
          { label: '/p/4.html · 링크 모음', url: 'https://kove-archive.blogspot.com/p/4.html' },
          { label: 'linktr.ee/ko.ve_', url: 'https://linktr.ee/ko.ve_' },
          { label: '인스타 @ko.ve_', url: 'https://www.instagram.com/ko.ve_/' },
          { label: '스레드 @ko.ve_', url: 'https://www.threads.com/@ko.ve_' }
        ],
        revenue: ['쿠팡 파트너스', '애드센스'],
        schedule: '매일 21:00 쿠팡 추천 · 뷰티·패션 고정 → 전 채널 발행',
        status: '12/27 겨울 뷰티 4세트(고유 16종) 보드 제작·전달 · 12/22 패션 26종·12/23 뷰티 10종·12/24 패션 16종·12/25 뷰티 16종·12/26 패션 20종과 함께 파트너스 링크 변환 대기',
        bottleneck: '쿠팡 파트너스 사이트 등록 심사 중 · 12/22 26종 + 12/23 10종 + 12/24 16종 + 12/25 16종 + 12/26 20종 + 12/27 16종 링크 회신 대기',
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
          { label: 'X @onebite_fin', url: 'https://x.com/onebite_fin' },
          { label: '카톡 @onebitebrief', url: 'https://pf.kakao.com/_xkInDX' },
          { label: '유튜브 @onebite_fin', url: 'https://www.youtube.com/@onebite_fin' },
          { label: '인스타 @onebite.fin (개설만)', url: 'https://www.instagram.com/onebite.fin/' },
          { label: '한입 머니 체크리스트 $7', url: 'https://solasfactory.gumroad.com/l/exdcfg' },
          { label: '머니 노션 트래커 $9', url: 'https://solasfactory.gumroad.com/l/notion-money-tracker' }
        ],
        revenue: ['애드센스', '$7·$9 Gumroad'],
        schedule: '매일 09:00 단독 기획 · 블로그·X·카톡·유튜브 쇼츠 4채널',
        status: '12/27 「2027년 1월 1일 달라지는 전세대출·월세 세액공제·청약 체크리스트 — 1주택자 보증 축소부터 연 1,400만 원 한도까지」 — 블로그·X·카톡·유튜브 쇼츠 4채널 발행',
        bottleneck: '애드센스 심사 중 · 인스타 @onebite.fin은 개설만 됨 (게시물 0·로그인 수단 필요 — 12/27 세션 부재로 건너뜀)',
        badge: { text: '심사 중', tone: 'amber' },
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
          { label: 'AI 오토파일럿 프롬프트 팩 $9', url: 'https://solasfactory.gumroad.com/l/mrmxrw' },
          { label: '7일 생활 리셋 플래너 $9', url: 'https://solasfactory.gumroad.com/l/otwpwl' },
          { label: '업무 인수인계 노션 템플릿', url: 'https://sky-elm-fce.notion.site/AI-43e57fa177b981479ceef7517f2f96f8?source=copy_link' },
          { label: '연말 성과평가 노션 템플릿', url: 'https://sky-elm-fce.notion.site/AI-43f57fa177b98131ace0e015f714e7ce?source=copy_link' },
          { label: '연봉 협상·면접 노션 템플릿', url: 'https://sky-elm-fce.notion.site/AI-44057fa177b981679a34e599947c901e?source=copy_link' },
          { label: '2027 신년 목표·OKR 노션 템플릿', url: 'https://sky-elm-fce.notion.site/2027-AI-OKR-44157fa177b9817a998fd046f9dbbd1e?source=copy_link' },
          { label: 'AI CS 응대·클레임·FAQ 매크로 보드', url: 'https://sky-elm-fce.notion.site/AI-CS-FAQ-44257fa177b98106bdd5c521268578a4?source=copy_link' },
          { label: 'AI 프로젝트 WBS·리스크·마일스톤 보드', url: 'https://sky-elm-fce.notion.site/AI-WBS-44357fa177b981d4a37ac9ec052e3da8?source=copy_link' }
        ],
        revenue: ['애드센스', '$9 Gumroad'],
        schedule: '매일 13:00 단독 기획 · 노션 템플릿 + Gumroad 연계 발행',
        status: '12/27 「프로젝트 일정·WBS 관리 5분 컷 — 마일스톤·리스크·지연 보고를 한 번에 끝내는 AI 프롬프트 4종」 발행 + 전용 노션 템플릿 「AI 프로젝트 WBS·리스크·마일스톤 보드」(DB 3개·샘플 29행) 추가',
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
          { label: '스레드 @berealty.96', url: 'https://www.threads.com/@berealty.96' },
          { label: '인스타 @berealty.96', url: 'https://www.instagram.com/berealty.96/' },
          { label: '유튜브 @berealty.96', url: 'https://www.youtube.com/@berealty.96' },
          { label: '네이버 OGQ 마켓 · 국제무역사공부방', url: 'https://ogqmarket.naver.com/' },
          { label: 'OGQ 크리에이터 스튜디오', url: 'https://creators.ogq.me/' },
          { label: '자격증 스터디 플래너 $7', url: 'https://solasfactory.gumroad.com/l/notion-study-planner' }
        ],
        revenue: ['애드센스', 'OGQ 스티커', '$7 Gumroad'],
        schedule: '매일 17:00 스레드·인스타·유튜브 쇼츠 3채널 · 07:30·21:30 퀴즈 5+5 누적',
        status: '12/27 스레드 12일차 해상보험계약 · 인스타 9일차 국제항공운송 · 쇼츠 8일차 국제운송의 개관 & 국제해상운송 · 퀴즈 75문제·85단어',
        bottleneck: '애드센스 보류 → 12/29 10:00 재검토 · OGQ 스티커 2세트 심사 중 (12/20·12/22) · 퀴즈 스토어 초안 비공개 보류',
        badge: { text: '검토 보류', tone: 'rose' },
        stages: [
          { label: '발행', state: 'done' },
          { label: '채널', state: 'done' },
          { label: '심사', state: 'wait' },
          { label: '수익', state: 'todo' }
        ]
      },
      {
        id: 'survey', no: '05', name: '설문 패널', tagline: '패널나우 · 엠브레인 앱테크',
        links: [
          { label: '패널나우', url: 'https://www.panelnow.co.kr/' },
          { label: '엠브레인 패널파워', url: 'https://www.panel.co.kr/' }
        ],
        revenue: ['설문 적립'],
        schedule: '매일 설문·출석 (엠브레인은 메일 오면 시우님 직접 응답)',
        status: '패널나우 2,131P (12/25 새 설문 2건 r122382 850P·b122398 100P 대기) · Gallup r122128 450P 보류 · 엠브레인 5,550원+ (156797 12/27 마감)',
        bottleneck: '패널나우 새 설문 2건(r122382 850P·b122398 100P) 응답 대기 · r122128(450P) 시작 버튼 2초 길게 누르기 보류 · 포인트 계좌 등록 필요 · 엠브레인 156797 12/27 마감 · 엠브레인은 AI 대리응답 금지 (메일 오면 직접 응답)',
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
          { label: '포스코와이드 공고 · 행정사무', url: 'https://poscowide.applyin.co.kr/jobs/24057' },
          { label: '포스코와이드 지원확인·수정', url: 'https://poscowide.applyin.co.kr/jobs/24057/applications/check-status' }
        ],
        revenue: ['정규직 이직'],
        schedule: '공고 맞춤 이력서 수정 → 입사지원 → A4 PDF 저장',
        status: '총 24건 지원 · 15곳 열람 · 12/25 포스코와이드 송도 행정사무 최종지원 완료(수험번호 100077) · ㈜리탈 인적성(KHAI-P·O) 제출 완료 · ㈜텐시즌 종결 · 제이씨 인터내셔날 제안 거절(6,600M)',
        bottleneck: '포스코와이드 서류 발표 대기 (수험번호 100077 · 12/25 제출) · ㈜리탈 1차 면접 연락 대기 (1월 중)',
        badge: { text: '최종지원 완료', tone: 'green' },
        stages: [
          { label: '지원 24건', state: 'done' },
          { label: '열람 15곳', state: 'done' },
          { label: '서류 통과 1', state: 'wait' },
          { label: '면접', state: 'todo' }
        ]
      }
    ],
    adsense: {
      master: {
        email: 'un.realty.96@gmail.com',
        pub: 'pub-4368809160373435',
        note: '표준 사용자 수락 — 루나 siu.luna.sns1@gmail.com',
        url: 'https://adsense.google.com/'
      },
      sites: [
        { id: 'be-reality66', host: 'be-reality66.blogspot.com', name: '하루 1개념 · 국제무역사 공부방', added: true, review: '1차 검토 보류 · 12/29 10:00 재검토', reviewTone: 'rose', adsTxt: '200 라이브', pages: '3종 완료' },
        { id: 'onebite-briefing', host: 'onebite-briefing.blogspot.com', name: '한입 브리핑', added: true, review: '심사 중', reviewTone: 'amber', adsTxt: '200 라이브', pages: '3종 완료' },
        { id: 'ai-autopilot-kr', host: 'ai-autopilot-kr.blogspot.com', name: 'AI 오토파일럿', added: true, review: '심사 중', reviewTone: 'amber', adsTxt: '200 라이브', pages: '3종 완료' },
        { id: 'kove-archive', host: 'kove-archive.blogspot.com', name: 'kove', added: true, review: '심사 중', reviewTone: 'amber', adsTxt: '200 라이브', pages: '3종 완료' }
      ]
    }
  };

  var DEFAULT_ACTIONS = [
    { id: 'kove_partner_links', ord: 1, tag: '링크', label: 'kove 쿠팡 파트너스 링크 변환 회신', detail: '12/22 패션 4세트(26종) + 12/23 뷰티 4세트(10종) + 12/24 패션·잡화 4세트(16종) + 12/25 뷰티 4세트(16종) + 12/26 패션·잡화 4세트(20종) + 12/27 겨울 뷰티 4세트(16종) 원본 URL 전달 · 회신 오면 전 채널 일괄 발행' },
    { id: 'survey_accounts', ord: 2, tag: '수익', label: '패널나우 새 설문 2건(r122382 850P·b122398 100P) 응답 · Gallup r122128(450P) · 계좌 등록', detail: '12/25 새 설문 2건(r122382 해외조사 850P·b122398 퀵서베이 100P, 최대 +950P) 응답 대기 · r122128은 시작 버튼 2초 길게 누르기라 보류 · 패널나우 2,131P · 엠브레인 156797 12/27 마감 · 엠브레인 K1098772 5,550원+' },
    { id: 'x_chat_pin', ord: 3, tag: '확인', label: '이디야 × 문대 X 이벤트 개별 DM 확인 (@Haren_476)', detail: '12/23 10:07 @ediya_coffee 개별 DM 발표 완료 — 12/26 17:58 보드에서 완료(확인) 체크됨 · X Chat 4자리 PIN 잠금' },
    { id: '08liter_ticket', ord: 4, tag: '확인', label: '공팔리터 티켓 TKT-20261219-0012 답변 — 인스타 «프로필 편집» 캡처 회신', detail: '12/24 13:05 답변 수신 — 12/27 새 답변 없음 · 인스타 «프로필 편집» 화면 캡처(새 아이디 보이게, 비밀번호 제외)를 문의에 올리면 변경 처리 · 참붕어빵 1건 선정 대기(발표 12/27~30 · 401명/30명 13.4:1) · [바디로그] 코어 데일리B(74938 · 65/30 2.17:1 · 12/29 23:59 마감) · 오픈 예정 [제이름] 깐달걀 피부 모공 세럼(74945 · 12/28 00시~1/4 · 15명 무료 릴스)' },
    { id: 'onebite_insta', ord: 5, tag: '계정', label: '@onebite.fin 인스타그램 로그인 수단 확보 · 첫 발행', detail: '계정은 개설됨 (핸들 @onebite.fin · 게시물 0·팔로워 0) · 12/27도 세션이 @berealty.96뿐이어서 건너뛰어 블로그·X·카톡·쇼츠 4채널만 발행' },
    { id: 'youtube_link_auth', ord: 6, tag: '인증', label: '유튜브 2채널 외부 링크 일회성 인증', detail: '@onebite_fin · @berealty.96 쇼츠 설명란 링크가 아직 텍스트로만 표시됨' },
    { id: 'saramin_picks', ord: 7, tag: '구직', label: '사람인 추천 공고 6선 추가 지원 여부 결정', detail: '12/24 조사 — DHL서플라이체인코리아 · 에스아이앤엘 · NH농협은행 · (주)한진 · 윤익스프레스코리아 · 한국일본통운' },
    { id: 'powderroom_gbh', ord: 8, tag: '체험단', label: '파우더룸 GBH 헤어케어 3종 2건 신청 여부', detail: '12/25 신규 무료·저경쟁 — 인스타 50명 87912379(51/50=1.02:1)·릴스 20명 87912380(38/20=1.9:1, 5:1 미만 유지) · 12/28 마감 · 12/29 발표 · 신청 여부 결정 대기' },
    { id: 'powderroom_age20', ord: 9, tag: '체험단', label: '파우더룸 [에이지투웨니스] 스킨 퍼스트 에그 이븐 프렙 에센스 신청 여부', detail: '12/27 신규 무료·저경쟁 — 카페/블로그 50명 87912378 (30/50=0.6:1) · 에센스 30ml 무료 · 12/29 마감 · 12/31 발표 · 미션 1/6~1/10 · 신청 여부 결정 대기' }
  ];

  var DDAY_SUMMARY = '파우더룸 노에트·슬로우허밍 미당첨 · 방송통계포털 12월 OX 퀴즈 미당첨 · 이디야 문대 DM 확인(12/26 보드 체크) · 공팔리터 참붕어빵 발표 12/27~30 대기(401/30 · 12/27 05:12 기준 미발표) / 기타 4건 · ㈜리탈 인적성 제출 완료(1월 면접 대기) · 포스코와이드 최종지원 완료(수험번호 100077 · 서류 발표 대기) · 파우더룸 한율·러쉬 12/28 · Flelya·국민연금 12/31';
  var DEFAULT_DDAYS = [
    { id: '08l_willslip', date: '2026-12-20', end: '2026-12-23', kind: '체험단', label: '공팔리터 윌슬립', where: '공팔리터 · 기타 이동 (12/23)' },
    { id: '08l_gwimaek', date: '2026-12-21', end: '2026-12-24', kind: '체험단', label: '공팔리터 귀맥 2종', where: '공팔리터 · 기타 이동 (12/24)' },
    { id: '08l_suaire', date: '2026-12-22', end: '2026-12-25', kind: '체험단', label: '공팔리터 수아이레', where: '공팔리터 · 기타 이동 (12/24)' },
    { id: 'ediya_mundae', date: '2026-12-22', kind: '이벤트', label: '이디야 × 문대 X 이벤트', where: '@Haren_476 · 12/23 10:07 개별 DM 발표 — 12/26 17:58 보드 확인 체크' },
    { id: 'pw_noet', date: '2026-12-22', kind: '체험단', label: '파우더룸 노에트 치크 · 미당첨', where: '파우더룸 · @si.u_99 · 12/22 발표 미당첨' },
    { id: 'pw_slowhuming', date: '2026-12-21', kind: '체험단', label: '파우더룸 슬로우허밍 · 미당첨', where: '파우더룸 · 12/21 발표 미당첨' },
    { id: 'quiz_broadcast', date: '2026-12-23', kind: '퀴즈', label: '방송통계포털 12월 OX 퀴즈 · 미당첨', where: '방송통계포털 · 발표 완료 미당첨 (****-1326)' },
    { id: 'lital_aptitude', date: '2026-12-24', kind: '구직', label: '㈜리탈 BOM 인적성검사 · 제출 완료', where: 'KHAI-P·KHAI-O 제출 완료 (12/24) · 1월 중 1차 면접 연락 대기' },
    { id: '08l_chambungeo', date: '2026-12-27', end: '2026-12-30', kind: '체험단', label: '공팔리터 참붕어빵 새해에디션', where: '공팔리터 · 12/21 신청 · 401명/30명 13.4:1 · 발표 12/27~30 (12/27 05:12 기준 발표 전)' },
    { id: 'pw_hanyul', date: '2026-12-28', kind: '체험단', label: '파우더룸 한율 쑥떡팩폼', where: '파우더룸 · 당첨자 선정 중 (12/23 마감)' },
    { id: 'lush', date: '2026-12-28', kind: '체험단', label: '러쉬 체험단', where: '러쉬' },
    { id: 'posco_final', date: '2026-12-25', kind: '구직', label: '포스코와이드 최종지원 · 제출 완료', where: '수험번호 100077 · 12/25 13:18 최종지원 완료 · 서류 발표 대기' },
    { id: 'pw_flelya', date: '2026-12-31', kind: '체험단', label: '파우더룸 Flelya 네일팁 발표', where: '파우더룸 · 2건 신청 (카페·블로그 / @si.u_99)' },
    { id: 'quiz_nps', date: '2026-12-31', kind: '퀴즈', label: '국민연금 웹진 퀴즈 2종', where: '국민연금' }
  ];

  /* ------------------------------------------------------------------ */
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
    DEFAULT_ACTIONS.forEach(function (a) {
      var st = state.actions[a.id] || 'todo';
      if (st === 'done') doneCount++;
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

      var item = h('div', { class: 'action-item', 'data-id': a.id, 'data-state': st },
        cb,
        h('div', { class: 'action-body' },
          h('div', { class: 'action-top' },
            a.tag ? h('span', { class: 'action-tag', text: a.tag }) : null,
            h('span', { class: 'action-label', text: a.label })
          ),
          a.detail ? h('p', { class: 'action-detail', text: a.detail }) : null
        ),
        stateBtn
      );
      list.appendChild(item);
    });
    var prog = $('actions-progress');
    prog.textContent = doneCount + ' / ' + DEFAULT_ACTIONS.length + ' 완료';
    prog.classList.toggle('done', doneCount === DEFAULT_ACTIONS.length);
  }

  function renderDdays() {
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

  /* ---------------- 시작 ---------------- */
  function boot() {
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
