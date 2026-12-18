/* v-ref.js — 모듈 레퍼런스 · 기획전 히스토리
   모듈 레퍼런스: 모듈 유형마다 실제 화면 축소본 카드 → 누르면 예시 기획전 화면에서 그 모듈 위치로 이동
   기획전 히스토리: 참고 기획전 + 끝난 우리 기획전(자동 아카이브)을 한곳에서 · 페이지를 열지 않아도 혜택 · 이벤트를 봄 */
css(`
/* 모듈 레퍼런스 · 카드 */
.sh h2 .rf-n{margin-left:6px;font-style:normal;font-weight:600;color:var(--ink2)}
.rf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px}
.rf-card{display:flex;flex-direction:column;min-width:0;border-radius:18px;background:var(--pn);box-shadow:0 0 0 .5px var(--ln),0 1px 2px rgba(0,0,0,.03);overflow:hidden;cursor:pointer;transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
.rf-card:hover{transform:translateY(-4px);box-shadow:0 0 0 .5px var(--ln),0 16px 36px rgba(0,0,0,.1)}
.rf-card:active{transform:translateY(-2px)}
.rf-img{position:relative;display:flex;justify-content:center;height:252px;margin:8px 8px 0;padding-top:20px;border-radius:13px;background:light-dark(#F3F4F6,#2C2C2E);overflow:hidden}
.rf-img::after{content:'';position:absolute;left:0;right:0;bottom:0;height:44px;background:linear-gradient(transparent,light-dark(#F3F4F6,#2C2C2E));pointer-events:none}
.rf-scr{flex:none;width:216px;height:100%;border-radius:14px 14px 0 0;background:#fff;overflow:hidden;box-shadow:0 6px 22px rgba(0,0,0,.08),0 0 0 .5px rgba(0,0,0,.07)}
.rf-mh{display:block;width:390px;transform:scale(.5538);transform-origin:0 0;pointer-events:none}
.rf-tx{padding:14px 18px 18px}
.rf-cd{margin:0;font-size:15px;line-height:21px;font-weight:700;letter-spacing:-.2px;overflow-wrap:anywhere}
.rf-cd.no{color:var(--red)}
.rf-cd.mu,.rf-code.mu{color:var(--ink2)}
.rf-ds{margin:2px 0 0;font-size:13px;line-height:18px;color:var(--ink2)}
.rf-mt{display:flex;flex-wrap:wrap;margin:10px 0 0;font-size:12px;line-height:17px;color:var(--ink2)}
.rf-mt span+span::before{content:'·';margin:0 5px;color:var(--ink3)}
.rf-mt .on{color:var(--ink);font-weight:600}
.rf-mt .u{color:light-dark(#0B6A6E,#8ED9DB);font-weight:600}
/* 모듈 레퍼런스 · 상세 (왼쪽 폰 · 오른쪽 정보) */
.rf-sx{display:grid;grid-template-columns:auto minmax(0,1fr);gap:28px;align-items:start;padding:2px 0 4px}
.rf-sx>div:first-child{position:sticky;top:0}
.rf-phone{width:356px;border:8px solid #111;border-radius:36px;background:#fff;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.18)}
.rf-pvs{position:relative;height:min(calc(100vh - 250px),680px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
.rf-pvs::-webkit-scrollbar{display:none}
.rf-ld{position:absolute;inset:0;display:grid;place-items:center;margin:0;font-size:13px;color:#8E8E93}
.rf-hl{position:absolute;left:0;right:0;z-index:5;border-radius:6px;box-shadow:inset 0 0 0 2px var(--aqua),0 0 0 3000px rgba(0,0,0,.34);pointer-events:none;transition:opacity .7s ease}
.rf-hl.out{opacity:0}
.rf-pcap{margin:10px 0 0;font-size:12px;color:var(--ink2);text-align:center}
.rf-sr{min-width:0;padding-top:6px}
.rf-k{margin:0;font-size:12px;font-weight:600;color:var(--ink2)}
.rf-code{margin:2px 0 0;font-size:24px;line-height:30px;font-weight:700;letter-spacing:-.4px;overflow-wrap:anywhere}
.rf-code.no{color:var(--red)}
.rf-desc{margin:4px 0 0;font-size:14px;color:var(--ink2)}
.rf-bds{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}
.rf-sr .grp{margin-bottom:8px}
.rf-sr .rf-pl{gap:0;padding:0}
.rf-pl:hover{background:var(--hover)}
.rf-pl.on{background:light-dark(#EEF8F8,#122526)}
.rf-plb{flex:1;display:flex;align-items:center;gap:10px;min-width:0;min-height:46px;padding:6px 14px 6px 16px;border:0;background:none;color:inherit;text-align:left;cursor:pointer}
.rf-pl .tm{flex:none;min-width:42px;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}
.rf-pl .nm{flex:1;min-width:0;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rf-pl .cd2{flex:none;font-size:12px;color:var(--ink2)}
.rf-pl .cd2.no{color:var(--red)}
.rf-pl .chev{flex:none}
.rf-sr .rf-ple{flex:none;align-self:stretch;padding:0 16px 0 6px}
.rf-ref{margin:0 0 10px;padding:14px 16px;border-radius:12px;background:var(--cell);box-shadow:0 0 0 .5px var(--sep);overflow:hidden}
.rf-ref>b{display:block;font-size:14.5px;line-height:20px;font-weight:600}
.rf-ref>small{display:block;margin-top:2px;font-size:12px;color:var(--ink2)}
.rf-go{display:inline-flex;align-items:center;gap:4px;height:32px;margin-top:10px;padding:0 14px;border-radius:16px;background:var(--tint);color:var(--on);font-size:13px;font-weight:600;text-decoration:none}
.rf-go svg{width:14px;height:14px}
.rf-strip{display:grid;grid-auto-flow:column;grid-auto-columns:136px;gap:8px;overflow-x:auto;margin:12px -16px 0;padding:0 16px 2px;scrollbar-width:thin}
.rf-strip a{display:block;aspect-ratio:3/4;border-radius:8px;background:var(--fill);overflow:hidden}
.rf-strip img{display:block;width:100%;height:100%;object-fit:cover}
.rf-mu{margin:0;font-size:13px;line-height:19px;color:var(--ink3)}
/* 기획전 히스토리 */
.rf-add{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 13px 0 10px;border:0;border-radius:15px;background:var(--tint);color:var(--on);font-size:13px;font-weight:600;white-space:nowrap}
.rf-add svg{width:15px;height:15px}
.rf-tools{display:flex;align-items:center;flex-wrap:wrap;gap:10px 12px;max-width:1040px;margin:0 0 22px}
.rf-srch{display:flex;align-items:center;gap:8px;flex:1 1 260px;max-width:420px;height:36px;padding:0 12px;border:1px solid var(--ln);border-radius:10px;background:var(--pn);color:var(--ink2)}
.rf-srch svg{flex:none;width:15px;height:15px}
.rf-srch input{flex:1;min-width:0;height:34px;border:0;background:none;outline:none;font-size:14px;color:var(--ink)}
.rf-srch:focus-within{border-color:var(--tint)}
.rf-tools .segc button i{margin-left:5px;font-style:normal;font-size:11.5px;font-weight:500;color:var(--ink2)}
.rf-hist{max-width:1040px}
.rf-g{margin:0 0 26px}
.rf-gh{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:15px;line-height:22px;font-weight:700}
.rf-gh i{font-style:normal;font-size:12px;font-weight:600;color:var(--ink2)}
.rf-tl{position:relative;display:grid;gap:12px;padding-left:26px}
.rf-tl::before{content:'';position:absolute;left:6px;top:12px;bottom:12px;width:2px;border-radius:1px;background:var(--ln)}
.rf-hc{position:relative;min-width:0;padding:18px 22px 16px;border-radius:16px;background:var(--pn);box-shadow:0 0 0 .5px var(--ln)}
.rf-hc::before{content:'';position:absolute;left:-25px;top:22px;width:12px;height:12px;border-radius:50%;background:var(--pcbg,var(--bg));box-shadow:inset 0 0 0 2px var(--ink3)}
.rf-hc.own::before{box-shadow:inset 0 0 0 6px var(--ink3)}
.rf-hc.st-now::before{box-shadow:inset 0 0 0 6px var(--tint)}
.rf-hc.st-soon::before{box-shadow:inset 0 0 0 6px var(--aqua)}
.rf-hc.cur{box-shadow:0 0 0 1.5px var(--aqua)}
.rf-hh{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.rf-ht{min-width:0}
.rf-hb{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;font-size:12.5px;color:var(--ink2)}
.bd.rf-o{background:none;box-shadow:inset 0 0 0 1px var(--ln);color:var(--ink2)}
.rf-hc h3{margin:6px 0 0;font-size:18px;line-height:24px;font-weight:700;letter-spacing:-.3px;overflow-wrap:anywhere}
.rf-sub{margin:2px 0 0;font-size:13px;line-height:18px;color:var(--ink2)}
.rf-open{flex:none;display:inline-flex;align-items:center;gap:3px;height:30px;padding:0 11px 0 13px;border:1px solid var(--ln);border-radius:15px;background:var(--pn);color:var(--ink);font-size:12.5px;font-weight:600;text-decoration:none;white-space:nowrap}
.rf-open:hover{background:var(--hover)}
.rf-open svg{width:13px;height:13px}
.rf-theme{margin:10px 0 0;font-size:14px;line-height:21px;white-space:pre-line;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rf-bx{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:24px;margin:14px 0 0;padding:14px 0 0;border-top:1px solid var(--ln)}
.rf-ct{margin:0 0 8px;font-size:12px;font-weight:700;color:var(--ink2)}
.rf-bl{display:grid;gap:6px;margin:0;padding:0;list-style:none}
.rf-bl li{position:relative;padding-left:12px;font-size:13.5px;line-height:19px;overflow-wrap:anywhere}
.rf-bl li::before{content:'';position:absolute;left:1px;top:8px;width:4px;height:4px;border-radius:50%;background:var(--ink3)}
.rf-bl li small{display:block;font-size:12px;line-height:17px;color:var(--ink2)}
.rf-evs{display:grid;gap:10px}
.rf-en{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;margin:0}
.rf-en b{font-size:13.5px;line-height:19px;font-weight:600}
.rf-en em{font-style:normal;font-size:12px;color:var(--ink2)}
.rf-ev dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:1px 8px;margin:3px 0 0;font-size:12px;line-height:17px;color:var(--ink2)}
.rf-ev dt{color:var(--ink3)}
.rf-ev dd{margin:0;overflow-wrap:anywhere}
.rf-chips{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 0}
.rf-chip{display:inline-flex;align-items:center;gap:4px;min-height:24px;padding:3px 10px;border-radius:12px;background:var(--fill);font-size:12px;line-height:18px;font-weight:500;color:var(--ink2);overflow-wrap:anywhere}
.rf-chip i{font-style:normal;font-weight:700;color:var(--ink)}
.rf-note{margin:10px 0 0;font-size:12.5px;line-height:18px;color:var(--ink2)}
.rf-hf{display:flex;align-items:center;gap:12px;margin:14px 0 0;font-size:12.5px;color:var(--ink2)}
.rf-hf .sp{flex:1}
.rf-hf .lk{font-size:12.5px!important}
.rf-hf .lk.r{color:var(--red)}
.rf-cur{display:inline-flex;align-items:center;gap:5px;font-weight:600;color:light-dark(#0B6A6E,#8ED9DB)}
.rf-cur::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--aqua)}
@media (max-width:899px){
 .rf-sx{grid-template-columns:1fr}.rf-sx>div:first-child{position:static}.rf-phone{width:min(100%,356px);margin:0 auto}.rf-pvs{height:62vh}
 .rf-bx{grid-template-columns:1fr;gap:14px}.rf-hh{flex-wrap:wrap}.rf-tools .segc{width:100%}.rf-tools .segc button{flex:1;min-width:0}
}
`);

/* 참고 기획전 조사 요약 · 리드가 채워 넣음 (참고 기획전 링크와 url의 /contents/<id>로 연결)
   [{name, period, url, title, theme, benefits:[string], events:[{name, period, how, prize, announce}], modules:[string], note}] */
/* 참고 기획전 요약 (각 페이지를 직접 읽고 정리 · 2026.12) */
const RF_HIST=[
  {"name":"바캉스위시리스트","period":"6.26 - 7.5","url":"https://hi.thehyundai.com/contents/737445?preview=true&baseDate=20260627000000","title":"VACANCE WISH LIST","theme":"HiHi가 제안하는 스타일리시한 써머 바캉스 아이템 (LIMITED·TREND·ESSENTIAL·EXPERIENCE 4챕터)","benefits":["현대백화점카드 최대 8% 즉시 할인 (6.26~7.5)","우리카드 최대 7% 즉시 할인 (6.26~6.30)","20/40/60/100만원 이상 구매 시 2/4/6/10만 H.Point 적립 (최대 10%, 신청 필수)","가전·식품 등 일부 상품은 결제 금액의 50%만 인정"],"events":[{"name":"FIND YOUR GEM! 바캉스 지원금 이벤트","period":"26.6.26(금)~7.5(일)","how":"상품·브랜드 등 10개 이상 GEM 하면 자동 응모 (7.22까지 GEM 유지해야 인정)","prize":"H.Point 5만P(10명)·2만P(20명)·1만P(50명), 참여자 전원 100P","announce":"7.22(수) 당첨자 게시판 발표(별도 SMS 안내), 7.23(목) 일괄 지급"}],"modules":["브랜드 하이라이트, 일자별 브랜드데이 (CO_BN_IC_05, CO_TP_CD_01)","슈퍼 원데이, 매일 오전 9시 특가 (DE_PD_CD_01)","인플루언서 Pick (CO_BP_LI_02)","킬잇 스타일링 좌표 상품, 6/30~ (CO_TG_GD_01)","VIVA LA RIVIERA 오프라인 연계 큐레이션 (CO_BP_CD_02)","바캉스 에센셜 탭 상품 (CO_TP_CD_01)","라 그랑드 에피세리 브랜드관 · 럭셔리 바캉스 키워드 배너 (CO_BN_CD_19, CO_BN_KW_01)","Hi-er's Pick · VACANCE EDIT 숏폼 (CO_BN_CD_09, SF_VD_CD_01)"],"note":""},
  {"name":"레저앤리빙페스타","period":"8.10 - 8.16","url":"https://hi.thehyundai.com/contents/758370?preview=true&baseDate=20260810000000","title":"레저&리빙 페스타","theme":"밖(레저)과 안(리빙)을 오가는 8월 일상 아이템 제안, 4챕터 구성","benefits":["현대백화점카드 최대 7% 즉시 할인 (8.10~8.16)","KB국민카드 최대 6% 즉시 할인 (8.10~8.13)","20/40/60/100만원 이상 구매 시 2/4/6/10만 H.Point 적립 (리워드 10%, 신청 필수)","일부 브랜드·상품은 카드 즉시 할인·10% 적립 미적용"],"events":[{"name":"MISSION: 토마토를 찾아라 (보물찾기)","period":"","how":"APP(PUSH 수신동의) 접속, 힌트로 9개 페이지에 숨은 토마토 찾고 [경품받기] (ID당 1회)","prize":"H.Point 1,000P (유효기간 30일)","announce":"9개 모두 찾고 '경품받기' 클릭 시 즉시 지급"}],"modules":["이번주 하이라이트 주요 기획전 (CO_BP_LI_02)","FESTA 특가, 일자별 카테고리딜 (CO_BN_IC_05, CO_PD_GD_01)","Hi-er's Pick: Leisure 탭 세로배너 (CO_TB_GD_01)","M.A.R.K the City, 4개 도시 리빙숍 (CO_TB_GD_03)","아이콘의 취향이 담긴 공간 (CO_BN_COL2_02)","니치 카테고리 (CO_BP_CD_02)","Hi-er's Pick: Living 리추얼 (CO_BN_CD_09)","이지웨어·홈웨어 탭 상품 (CO_TP_CD_01)"],"note":""},
  {"name":"뉴시즌슈퍼적립위크","period":"8.31 - 9.13","url":"https://hi.thehyundai.com/contents/764027?preview=true&baseDate=20260908000000","title":"뉴 시즌 슈퍼 적립 위크","theme":"가을 일상의 밖(패션·액티브)과 안(리빙·미식·뷰티)을 채우는 14일간 NEW SEASON WEEK","benefits":["[기본] 20/40/60/100만원 구매 시 1/4/7/15만 H.Point (최대 15%)","[신상품] 20/40/60/100만원 구매 시 2/4/6/10만 H.Point (최대 10%)","신상품은 [기본]+[신상품] 중복 적립 가능 (최대 25%, 브랜드별 상이)","[기본]·[신상품] 건별 신청 필수 (8.31~9.13), 대상 상품에 '슈퍼 적립' 엠블럼","카드 즉시 할인: 현대백화점카드 7%·KB국민카드 6%","BENEFIT 2: APP 신규 가입 선착순 1,000명 아메리카노 증정","일부 브랜드·상품은 카드 즉시 할인 및 적립 제외"],"events":[{"name":"최대 100만 P의 행운 (APP 전용 구매 추첨)","period":"행사 기간(8.31~9.13)","how":"APP 주문 건당 실결제 10만원 이상 구매 시 자동 응모 (1인 1회)","prize":"H.Point 100만(1명)·50만(2명)·20만(5명)·5만(20명)·1만(100명)","announce":"9.29(화) 오후 발표, 10.2(금) 오후 지급 (5만 초과 당첨 시 제세공과금 22%)"},{"name":"스페셜 룰렛 (APP 전용)","period":"","how":"APP PUSH 수신동의 H.Point 회원, 1인 1일 1회 응모","prize":"H.Point·쿠폰·기프티콘","announce":"쿠폰·H.Point 즉시 지급, 기프티콘 9.18(금) 일괄 발송"},{"name":"신규 가입 커피 증정 이벤트","period":"8.31~9.13","how":"기간 내 APP 설치·신규 가입 후 이벤트 페이지에서 응모 (선착순 1,000명)","prize":"투썸플레이스 아메리카노(R) 모바일 쿠폰 1매","announce":"9.23(수) 일괄 발송 예정"}],"modules":["뉴 시즌 Picks, 이번주 메인 행사 (CO_BP_LI_02)","원데이 타임딜 24시간 특가 (CO_BN_IC_05, DE_PD_CD_01)","HiHi가 제안하는 F/W 셀렉션 (CO_BN_CD_09)","뉴 시즌 아이템 ACTIVE·FASHION·BEAUTY (CO_BP_CD_02)","마지막 찬스, 써머 세일 (CO_BP_CD_02)","HiHi 브랜드 Picks (CO_TB_GD_01)","HiHi MD Picks · HiHi Live (CO_TP_CD_01, CO_BN_CD_09)","이번주 주목 기획전 · 카테고리 BEST 50 (CO_BN_COL2_02, CO_BTP_CD_01)"],"note":""},
  {"name":"2026 추석 기프트","period":"9.4 - 9.23","url":"https://hi.thehyundai.com/contents/758888?preview=true&baseDate=20260904000000","title":"THE HYUNDAI GIFT","theme":"현대백화점 헤리티지 안목으로 엄선한 명절 선물세트 큐레이션과 품격 있는 패키지","benefits":["현대백화점카드 최대 7% 즉시 할인 (9.4~9.23)","KB국민카드 최대 5% 즉시 할인 (9.4~9.11)","선물세트 5%·10% 할인 다운로드 쿠폰","정관장 구매금액의 5% 적립","일부 상품 적용 제외"],"events":[],"modules":["선물세트 할인 쿠폰 다운로드 (BT_BN_LI_05)","명절배송 안내 아이콘 (CO_BN_IC_04)","명절 선물 BEST · 지금 주목할 특가 탭 (CO_PD_GD_01, CO_TP_CD_01)","정지선 셰프 백주, 픽업 전용 (CO_BP_LI_01)","바다에서 온 깊은 맛 (CO_BP_LI_02)","비식품 선물 제안 탭 (CO_TP_CD_01)","한우 테이스팅 가이드 · 가격대별 선물 추천 (CO_BN_CD_03, CO_TP_CD_01)","명인명촌 · 명절영상 · 브랜드 직송관 (CO_BN_LI_07, CO_BN_CD_09, CO_BN_LI_02)"],"note":""},
  {"name":"더현대스마트가이드","period":"10.16 - 10.25","url":"https://hi.thehyundai.com/contents/776954?preview=true&baseDate=20261016000000","title":"더현대 스마트 가이드","theme":"오프라인 백화점 경험(지점이용·예약/웨이팅·스토어픽)을 HiHi 앱에서 먼저 편하게","benefits":["참여 브랜드 20/40/60/100만원 구매 시 10% H.Point 적립","최대 7% 카드 즉시 할인","행사 기간(10.16~10.25) 리워드 프로모션 신청 필수","일부 브랜드·상품은 카드 즉시 할인 및 적립 제외"],"events":[{"name":"스토어픽 이용하고 2,000P 받기","period":"10.16~10.25","how":"스토어픽 대상 상품 실결제 1만원 이상 주문 후 매장 픽업 완료 시 자동 응모","prize":"H.Point 2,000P (1인 1회)","announce":"10.29(목) 18시 이후 순차 지급 (10.28 12시까지 픽업 완료 건)"}],"modules":["지점이용 기능 안내 (CO_IF_TX_02, CO_BN_CD_03)","HiHi에서 만나는 오프라인 팝업 (CO_BP_LI_02)","백화점의 특별한 소식 (CO_BN_CD_04)","예약·웨이팅 대표 브랜드 · 버튼 (CO_BN_IC_04, CO_BN_TX_01)","지점별 예약&웨이팅 TOP 6 (CO_TB_COL2_01)","시그니처 브랜드관 (CO_BN_CD_10, CO_TP_CD_01)","스토어픽 지점별 상품 (CO_TP_COL2_01)","무형/서비스 상품 · 크리스마스 빌리지 예약 안내 (CO_TP_CD_01, CO_IF_TX_02)"],"note":""},
  {"name":"고메앤트래블위크","period":"10.26 - 11.1","url":"https://hi.thehyundai.com/contents/777992?preview=true&baseDate=20261027000000","title":"Gourmet & Travel Week","theme":"'여행' 중심, 지역 무드를 담은 여행·식품·리빙 큐레이션 (ASIA·EUROPE·북미·KOREA)","benefits":["현대백화점카드 7%(10.26~11.1)·KB카드 6%(10.26~29) 할인","식품/리빙 10/20/40/60/100/200만원 구매 시 7% H.Point 적립 (구매금액 100% 인정)","여행 상품 구매 시 2% H.Point 적립","미식&여행 엠블럼 부착 브랜드만 적용"],"events":[{"name":"정기구독 신규가입 이벤트","period":"","how":"정기구독 신규 가입 (1회 맛보기·30일 이내 구독 취소 제외)","prize":"H.Point 15,000P","announce":"이벤트 종료 후 30일 이내 지급 예정"},{"name":"최다 구매 고객 이벤트","period":"","how":"식품·리빙 각각 구매금액 상위 3명","prize":"H.Point 1만/2만/3만P","announce":""}],"modules":["가을 인기 여행지 (CO_BP_LI_02)","1:1 맞춤상담 Virtuoso 컨시어지 (CO_BN_LI_06)","대륙별 여행 배너 ASIA·EUROPE·북미·KOREA (CO_BN_CD_05)","여행지별 식품·리빙 탭 상품 (CO_TP_CD_01)","데일리 라이브 알림신청 (LV_BN_CD_01)","미식·리빙 데일리 딜 (CO_BN_IC_05, DE_PD_CD_01)","HERO BRANDS · BRAND SALE (CO_BN_CD_06, CO_BP_CD_02)","Buyer's Pick · 정기구독 (CO_TP_CD_01, SB_PD_CD_01)"],"note":""},
  {"name":"슈퍼위크","period":"11.2 - 11.15","url":"https://hi.thehyundai.com/contents/779476?preview=true&baseDate=20261103000000","title":"SUPER HiHi WEEK","theme":"1년에 단 한 번 역대급 혜택 위크: 최대 100만원 더블 적립·베스트셀러 단독 특가","benefits":["[기본] 최대 10% + [더블] 최대 10% H.Point 적립 (각각 신청 필수, 중복 가능)","30·50·100·200·300·500만원 구매 시 최대 10%+10% 적립 (11.2~11.15)","일부 브랜드는 더블 적립 제외","최대 7% 카드 즉시 할인","HiHi 50% 페이백: 매일 한정 수량 딜, 최종 결제금액 50% H.Point 적립","페이백 포인트는 배송일로부터 7일 내 지급, 90일간 사용","일부 브랜드·상품은 카드 즉시 할인·적립 제외"],"events":[{"name":"최대 5만 H.Point 추첨 (APP 결제)","period":"행사 기간(11.2~11.15)","how":"APP 주문 건당 실결제 10만원 이상 구매 시 자동 응모 (1인 1회)","prize":"H.Point 5만(30명)·2만(100명)·1만(150명)","announce":"11.27(금) 오후 발표, 11.30(월) 오후 순차 지급"},{"name":"매일 돌리는 스페셜 룰렛","period":"","how":"APP PUSH 수신동의 H.Point 회원, ID당 1일 1회","prize":"피자·치킨 기프티콘, 쿠폰, H.Point","announce":""}],"modules":["48HR 단독 브랜드데이 (CO_BN_IC_05, CO_BN_CD_09, CO_TP_CD_01)","HiHi LIVE 일정·혜택 미리보기 (CO_BN_LI_02)","HiHi 50% 페이백 딜 (PR_BN_CD_01)","이번 주 하이라이트 (CO_TB_GD_01)","BRAND FOCUS (CO_BN_IC_04)","카테고리 HIGHLIGHTS · SUPER PRICE (CO_BP_LI_02, CO_TP_CD_01)","MOST LOVED · 아우터/잡화/뷰티 BEST (CO_BP_CD_02, CO_BN_IC_03)","겨울 여행 큐레이션 · 홀리데이 기프트 (CO_BN_CD_09, CO_BN_CD_03)"],"note":""},
  {"name":"홀리데이개더링","period":"12월","url":"https://hi.thehyundai.com/contents/788979?preview=true&baseDate=20261130000000","title":"Holiday Gathering","theme":"연말 홈파티: 리빙 아이템부터 미식까지 홈파티·선물·겨울 공간 스타일링 제안","benefits":["참여 브랜드 최대 11% H.Point 적립 (11.30~12.6, 적립 신청 필수)","리빙·식품 10/20/50/100만원 이상 구매 시 0.5/1.5/5/11만 H.Point","최대 7% 카드 즉시 할인 (조기 종료 가능)","HOME PARTY WEEK 5/10/15/20% 다운로드 쿠폰 (11.30~12.6)","쿠폰은 할인율별 대상 브랜드 상이, 다른 쿠폰과 중복 불가","쿠폰할인·배송비·H.Point 사용액은 구매금액에서 제외, 일부 브랜드 제외"],"events":[],"modules":["HOME PARTY WEEK 쿠폰 (BT_BN_LI_03)","Best Item · Gift Recommendations 탭 (CO_TP_CD_01)","Holiday Table 말풍선 · 좌표 상품 (HF_BN_TX_01, CO_TG_GD_01)","Holiday Dining (CO_BN_CD_10, CO_BP_CD_02)","Gourmet Gathering (CO_BP_LI_02)","Holiday Decoration 브랜드 탭 (CO_TB_GD_01)","Exclusive Offer (CO_BN_LI_02)","Brand Week (CO_BN_COL2_02)"],"note":"페이지 표기 혜택 기간은 11.30(월)~12.6(일)"},
  {"name":"HiHi Gift Guide","period":"12.7 - 12.20","url":"https://hi.thehyundai.com/contents/790995","title":"HiHi Gift Guide","theme":"홀리데이 기프트 가이드: 선물 큐레이션·바로 선물하기·오프라인 기프트 매장 혜택","benefits":["20·40·60·100·200·300만원 구매 시 최대 10% 적립 (적립 신청 필수)","최대 7% 카드 즉시 할인","[기프트 가이드] 더플러스 3% 쿠폰 (일반 쿠폰과 중복 가능, 최대 1만원 할인)","더플러스 쿠폰: 지정 기프트 상품 한정, ID당 1일 1매, 발급 당일 자정까지","일부 브랜드·상품은 카드 즉시 할인·적립 제외"],"events":[{"name":"최대 5만 H.Point 추첨 (APP 결제)","period":"행사 기간(12.7~12.20)","how":"APP 주문 건당 실결제 10만원 이상 구매 시 자동 응모 (1인 1회)","prize":"H.Point 5만(30명)·2만(100명)·1만(150명)","announce":"1.15(금) 오후 발표, 1.18(월) 오후 순차 지급"},{"name":"매일 돌리는 스페셜 룰렛","period":"","how":"APP PUSH 수신동의 H.Point 회원, ID당 1일 1회","prize":"파리바게뜨·교촌치킨·아웃백 기프티콘, 쿠폰, H.Point","announce":""},{"name":"HiHi Only 크리스마스 카드 증정","period":"12.7(월)~12.20(일)","how":"교환권 다운로드 후 무역센터점 B1 더현대 기프트 매장 방문 (통합멤버십 고객)","prize":"크리스마스 카드 1인 1개(택1), 400개 한정","announce":"매장 방문 시 증정"}],"modules":["더플러스 3% 쿠폰 (BT_BN_LI_03)","기프트 가이드 3단 배너 (CO_BN_CD_09)","홀리데이 에디션 기프트 (CO_BP_CD_02)","시즌 소식 주요 기획전 탭 (CO_TB_GD_01)","선물 브랜드 세로 배너 (CO_BN_CD_11)","대상별·가격대별·카테고리별 기프트 (CO_TP_CD_01, CO_BP_CD_02)","에딧뎁트 · AI 헤이디 선물 추천 (CO_BN_CD_03, CO_IF_TX_02)","BEHIND THE CART · 기프트 매장 안내 (CO_BN_CD_01, CO_BN_LI_06)"],"note":"모듈 레퍼런스로 쓴 페이지"}
];

const RF_IC={search:sv('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',2),out:sv('<path d="M8 16 16 8M10 8h6v6"/>',2)};
const RF_STRUCT=['head','kv','outro'];
/* 카드 축소본: 앱 머리 · 구역 위 회색 띠 · 첫 여백을 빼서 모듈만 보이게 */
const RF_MINI=`
.apphd,.totop,.cpt{display:none!important}
.cp{min-height:0!important}
.ch,.blk,.outro{border-top:0!important}
.ch{padding-top:26px!important}
.ch:has(>.mq:first-child){padding-top:0!important}
.ch>:first-child{margin-top:0!important}
.blk,.outro{padding-top:32px!important}
.kv{padding-top:30px!important}
.intro{padding-top:36px!important}
`;
const rf_sheets={},rf_cache={},rf_load={},rf_rowsP={};
let rf_stop=null,rf_open=null,rf_kt=0;

/* ───────── 도구 ───────── */
const rf_hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)+s.length.toString(36)};
const rf_kn=k=>String((KINDS[k]||{}).n||k||'').replace(/\s*\([^)]*\)/g,'').trim();
const rf_cid=u=>{const m=/\/contents\/(\d+)/.exec(String(u||''));return m?m[1]:''};
/* 같은 기획전인지 판단하는 키 · 더현대Hi 콘텐츠는 /contents/<id>로 비교 */
function rf_key(url,name){const id=rf_cid(url);if(id)return 'c:'+id;
  const u=String(url||'').trim().replace(/#.*$/,'').replace(/^https?:\/\/(www\.)?/i,'').replace(/\/+$/,'').toLowerCase();
  return u?'u:'+u:'n:'+String(name||'').trim().replace(/\s+/g,' ').toLowerCase()}
const rf_lk=l=>{const p=SP(l);return rf_key(p[2],p[0])};
const rf_cl=s=>String(s==null?'':s).replace(/\|/g,'/').replace(/\s+/g,' ').trim();
const rf_strs=v=>(Array.isArray(v)?v:L(v)).map(x=>typeof x==='string'?x.trim():x&&typeof x==='object'?String(x.t||x.name||x.text||'').trim():String(x==null?'':x).trim()).filter(Boolean);
const rf_evs=v=>(Array.isArray(v)?v:[]).map(e=>typeof e==='string'?{name:e.trim()}:e&&typeof e==='object'?{name:String(e.name||e.t||''),period:String(e.period||''),how:String(e.how||''),prize:String(e.prize||''),announce:String(e.announce||'')}:null).filter(e=>e&&(e.name||e.how||e.prize));
/* shadow root 스타일 · 한 번 만든 스타일시트를 카드마다 같이 씀 */
function rf_css(sr,kind){const txt=CP_CSS+(kind==='mini'?RF_MINI:'.cp{min-height:100%}');
  try{if(!rf_sheets[kind]){const s=new CSSStyleSheet();s.replaceSync(txt);rf_sheets[kind]=s}sr.adoptedStyleSheets=[rf_sheets[kind]];return ''}catch(e){return '<style>'+txt+'</style>'}}
function rf_imgErr(e){const t=e.target;if(!t||t.tagName!=='IMG')return;if(t.getAttribute('data-fb')==='1'){t.setAttribute('data-fb','2');t.src=t.src.replace('_0.jpg','_0.png')}else t.style.display='none'}

/* ───────── 다른 기획전 모듈 (예시 · 아카이브용, 최근 12개만 한 번씩 읽음) ───────── */
const rf_byOpen=(a,b)=>String(b.open||'').localeCompare(String(a.open||''));
function rf_others(){return S.camps.filter(c=>c.id!==S.cid&&rf_cache[c.id]).sort(rf_byOpen).map(c=>({camp:c,mods:rf_cache[c.id].mods,samp:rf_cache[c.id].samp}))}
function rf_ensure(){if(!S.db)return;
  S.camps.filter(c=>c.id!==S.cid).sort(rf_byOpen).slice(0,12).filter(c=>!rf_load[c.id]).forEach(c=>{rf_load[c.id]=1;
    const mods=S.db.collection('mods').where('camp','==',c.id).get().then(q=>q.docs.map(d=>({id:d.id,...d.data()})));
    const samp=S.db.doc('samp/'+c.id).get().then(s=>{const d=s&&s.exists&&s.data();return d&&d.data?JSON.parse(d.data):{}}).catch(()=>({}));
    /* 여러 기획전이 거의 같이 도착하므로 한 번만 다시 그림 */
    Promise.all([mods,samp]).then(([ms,sp])=>{rf_cache[c.id]={mods:ms.sort((a,b)=>(a.ord||0)-(b.ord||0)),samp:sp&&typeof sp==='object'?sp:{}};rf_load[c.id]=2;clearTimeout(rf_kt);rf_kt=setTimeout(sched,150)}).catch(()=>{rf_load[c.id]=3})})}
function rf_rowsOf(id){if(!rf_rowsP[id])rf_rowsP[id]=S.db.collection('rows').where('camp','==',id).get().then(q=>q.docs.map(d=>({id:d.id,...d.data()}))).catch(()=>[]);return rf_rowsP[id]}

/* ───────── 모듈 유형 정보 ───────── */
/* cur: 이번 기획전 모듈 · oth: 이번에 없으면 다른 기획전 예시 · codes: 모듈 코드 · refs: 실사용 레퍼런스 */
function rf_kindInfo(k){const cur=sortedMods().filter(m=>m.kind===k);let oth=null;
  if(!cur.length)for(const o of rf_others()){const ms=o.mods.filter(m=>m.kind===k);if(ms.length){oth={camp:o.camp,mods:ms,samp:o.samp};break}}
  const codes=[...new Set((cur.length?cur:oth?oth.mods:[]).map(m=>String(m.code||'').trim()).filter(Boolean))];
  if(!codes.length&&KINDS[k]&&KINDS[k].code)codes.push(KINDS[k].code);
  return {cur,oth,codes,refs:rf_refsOf(k)}}
function rf_refsOf(k){const out=[],seen=new Set();
  const add=(m,camp)=>{const r=m.ref||{},t=String(r.t||'').trim(),u=String(r.url||'').trim(),im=rf_strs(r.imgs).filter(okUrl);if(!t&&!okUrl(u)&&!im.length)return;
    const key=String(u||t||im[0]).toLowerCase();if(seen.has(key))return;seen.add(key);out.push({t,u,im,camp})};
  sortedMods().filter(m=>m.kind===k).forEach(m=>add(m,null));
  rf_others().forEach(o=>o.mods.filter(m=>m.kind===k).forEach(m=>add(m,o.camp)));
  return out}
const rf_used=()=>{const o=[];sortedMods().forEach(m=>{if(KINDS[m.kind]&&!o.includes(m.kind))o.push(m.kind)});return o};
const rf_time=(ms,m)=>{let t='';for(const x of ms){const h=x.head||{};if(h.time)t=h.time;if(x.id===m.id)break}return t};

/* 이번 기획전에 없는 유형을 보여 줄 기본 모듈 (예시 문구) */
function rf_def(k){const o=(C()||{}).open||tdy();
  const D={
    head:{head:{type:'chapter',time:'12:00',label:'LUNCH TIME',title:'점심시간에만 열리는 특가'}},
    kv:{props:{eyebrow:'THE HYUNDAI',word:'2027',period:'1.4 – 1.10',title:'새해 첫 쇼핑을\n더현대Hi에서',desc:'한 주 동안 매일 새로운 혜택을 만나 보세요'}},
    benefit:{head:{title:'기획전 혜택',desc:'결제 금액대별로 리워드를 드려요'},props:{eye:'BENEFIT',bars:['카드 7% 청구 할인 | 30만 원 이상','H.Point 5% 적립 | 전 구매 고객'],notes:['일부 브랜드는 제외돼요']}},
    event:{head:{title:'출석 체크 이벤트',desc:'매일 출석하면 포인트를 드려요'},props:{eye:'EVENT',bn:'매일 출석하고\n포인트 받기',prize:['5만P | 100명','1만P | 500명'],acc:'참여 방법\n기간 안에 출석 체크\n\n유의 사항\nID당 하루 1회',btn:'참여하러 가기'}},
    eventline:{head:{title:'아직 참여 안 하셨나요?'},props:{eye:'EVENT',line:'출석 체크하고\n포인트 받기',btn:'참여하러 가기',note:'이벤트 기간에 1회 참여할 수 있어요'}},
    look:{head:{type:'mhd',title:'브랜드 룩',desc:'이번 시즌 화보'},tabs:[{n:'LOOK 01',note:'시즌 화보'},{n:'LOOK 02'}]},
    tabs:{head:{type:'sub',title:'카테고리별 추천'},tabs:[{n:'여성'},{n:'남성'},{n:'뷰티'},{n:'리빙'}]},
    grid:{head:{type:'mhd',title:'놓치면 아쉬운 상품'}},
    rank:{head:{type:'mhd',title:'실시간 랭킹'},tabs:[{n:'전체'},{n:'패션'},{n:'뷰티'}]},
    pick:{head:{type:'mhd',title:'에디터 픽'},props:{tag:'PICK'},tabs:[{n:'대표 상품'},{n:'추천 1'},{n:'추천 2'}]},
    bslide:{head:{type:'mhd',title:'브랜드 기획전'},tabs:[{n:'브랜드 A'},{n:'브랜드 B'}]},
    banner:{head:{type:'mhd',title:'함께 보면 좋은 기획전'},props:{ph:'기획전 이미지 (가로형)'}},
    deal:{head:{type:'strip',time:'12:00',label:'ONE DAY DEAL',title:'오늘의 원데이 특가'},tabs:Array.from({length:5},(_,i)=>{const d=pd(addD(o,i))||today0();return {n:(d.getMonth()+1)+'.'+d.getDate()+' ('+WK[d.getDay()]+')'}})},
    live:{head:{type:'mhd',title:'라이브'},props:{ph:'방송 중에만 열리는 혜택까지'}},
    curation:{head:{type:'center',title:'에디터 추천',desc:'좌우로 넘겨 보세요'},props:{items:['겨울 아우터 | 따뜻한 스타일링','홈 파티 | 테이블웨어','선물 추천 | 마음을 전해요']}},
    video:{head:{type:'mhd',title:'영상으로 만나요'},props:{btn:'영상 보러 가기'}},
    reserve:{head:{type:'mhd',title:'예약 · 웨이팅'},props:{icons:['매장 A | 디저트','매장 B | 베이커리','매장 C | 카페'],subt:'지점별 매장',wait:['판교점: 예약 | 매장 A','판교점: 웨이팅 | 매장 B','더현대 서울: 예약 | 매장 C']}},
    outro:{props:{word:'2027',lines:'올해도 더현대Hi와 함께해요',notice:'상품 가격과 혜택은 바뀔 수 있어요'}}};
  return {id:'rf-'+k,kind:k,ord:0,name:(KINDS[k]||{}).n||k,head:{type:'none'},tabs:[],props:{},...(D[k]||{})}}
const rf_hasHead=m=>{const t=(m.head||{}).type;return !!t&&t!=='none'};
/* 내용이 얼마나 채워졌는지 (취합 · 기획안 상품 · 문구) */
function rf_score(m,rows,samp){let n=0;rows.forEach(r=>{if(r.mod===m.id)n++});const sm=(samp||{})[m.id];if(sm&&typeof sm==='object')Object.values(sm).forEach(a=>{if(Array.isArray(a))n+=a.length});
  Object.values(m.props||{}).forEach(v=>{if(Array.isArray(v)?v.length:String(v==null?'':v).trim())n++});if((m.head||{}).title)n++;return n}
/* 비어 있는 모듈은 빈 칸만 기본 예시로 채움 */
function rf_fill(m,d){const props={...(d.props||{})};Object.entries(m.props||{}).forEach(([k,v])=>{if(Array.isArray(v)?v.length:String(v==null?'':v).trim())props[k]=v});
  const keep=rf_hasHead(m)||(m.kind!=='head'&&!!(m.head||{}).title);
  return {...m,props,head:keep?m.head:d.head,tabs:m.tabs&&m.tabs.length?m.tabs:(d.tabs||[])}}
/* 카드 축소본에 쓸 모듈 · 같은 유형이 여럿이면 내용이 가장 많은 것 */
function rf_mini(k){const info=rf_kindInfo(k),d=rf_def(k);let c=C()||{},ms=info.cur,rows=S.rows,samp=S.samp||{};
  if(!ms.length&&info.oth){c=info.oth.camp;ms=info.oth.mods;rows=[];samp=info.oth.samp||{}}
  if(!ms.length)return {c,m:d,rows:[],samp:{}};
  let b=ms[0],bs=-1;ms.forEach(m=>{const s=rf_score(m,rows,samp);if(s>bs){b=m;bs=s}});
  return {c,m:bs>0&&(k!=='head'||rf_hasHead(b))?b:rf_fill(b,d),rows,samp}}

/* ───────── 모듈 레퍼런스 ───────── */
/* 화면을 다시 그려야 하는지 판단 (같으면 카드 축소본을 그대로 둠) */
function rf_refSig(){const c=C()||{};let mx=0;S.rows.forEach(r=>{const t=r.upd||r.at||0;if(t>mx)mx=t});
  /* #app 전체(보기 전환 띠 · 모바일 탭 · MD 노출 버튼 · 오류 문구)에 영향을 주는 값까지 포함 */
  return rf_hash(JSON.stringify([S.cid,S.role,S.as,S.ro,!!S.err,DESK.matches,tdy(),!!S.got.mods,c.name,c.open,c.vis||null,S.camps.map(x=>x.id+':'+(x.name||'')).join(),
    S.mods.map(m=>[m.id,m.upd||0,m.ord,m.kind,m.code,m.name,m.ref,m.head,m.props,m.tabs]),S.rows.length,mx,Object.keys(S.samp||{}).length,Object.keys(rf_cache).sort().join()]))}
function rf_card(k,used){const info=rf_kindInfo(k),K=KINDS[k];
  const meta=[used?`<span class="on">이번 기획전 ${info.cur.length}곳</span>`:info.oth?`<span>${esc(info.oth.camp.name||'')}에서 사용</span>`:'',info.refs.length?'<span class="u">실사용 레퍼런스 있음</span>':''].filter(Boolean).join('');
  return `<div class="rf-card" role="button" tabindex="0" data-a="rfOpen" data-k="${esc(k)}" aria-label="${esc(K.n)}"><div class="rf-img"><div class="rf-scr"><div class="rf-mh" data-rfk="${esc(k)}"></div></div></div><div class="rf-tx">${info.codes.length?`<p class="rf-cd">${esc(info.codes.join(' · '))}</p>`:RF_STRUCT.includes(k)?'<p class="rf-cd mu">공통 영역</p>':'<p class="rf-cd no">코드 확인 필요</p>'}<p class="rf-ds">${esc(K.n)}</p>${meta?`<p class="rf-mt">${meta}</p>`:''}</div></div>`}
VIEWS['plan-ref']=()=>{const sig=rf_refSig();
  let h=head('모듈 레퍼런스',A()?'<button type="button" class="pill" data-a="rfExport">레퍼런스 HTML 받기</button>':'');
  if(!S.got.mods)return h+'<div class="boot">불러오는 중이에요</div>';
  const used=rf_used(),rest=Object.keys(KINDS).filter(k=>!used.includes(k));
  const miss=S.mods.filter(m=>KINDS[m.kind]&&!RF_STRUCT.includes(m.kind)&&!String(m.code||'').trim()&&!KINDS[m.kind].code).length;
  if(used.length)h+=sh(`이번 기획전 모듈<i class="rf-n">${used.length}</i>`,miss?`<span class="bd r">코드 확인 필요 ${miss}</span>`:'',1)+`<div class="rf-grid">${used.map(k=>rf_card(k,1)).join('')}</div>`;
  if(rest.length)h+=sh(`${used.length?'다른 모듈':'모듈 유형'}<i class="rf-n">${rest.length}</i>`,'',!used.length)+`<div class="rf-grid">${rest.map(k=>rf_card(k,0)).join('')}</div>`;
  return h+`<i class="rf-pg" data-sig="${esc(sig)}" hidden></i>`};
/* 카드 자리에 실제 모듈 화면을 축소해서 넣음 */
AFTER['plan-ref']=()=>{rf_ensure();
  document.querySelectorAll('#app .rf-mh[data-rfk]').forEach(el=>{const k=el.dataset.rfk;if(!KINDS[k])return;
    const sr=el.shadowRoot||el.attachShadow({mode:'open'});
    try{const x=rf_mini(k);sr.innerHTML=rf_css(sr,'mini')+cpBuild(x.c,[x.m],x.rows||[],{img:true,samp:x.samp||{}})}catch(e){sr.innerHTML=''}
    sr.addEventListener('error',rf_imgErr,true)})};
LIVE['plan-ref']={can:()=>{const pg=document.querySelector('#app .rf-pg');return !!pg&&pg.dataset.sig===rf_refSig()},patch:()=>{}};

/* 상세: 왼쪽 폰(예시 기획전 화면, 그 모듈 위치로 이동) · 오른쪽 코드 · 적용 위치 · 실사용 레퍼런스 */
function rf_sheetHTML(k,info,src,places){const K=KINDS[k],cd=info.codes,isS=RF_STRUCT.includes(k);
  /* 이번 기획전 모듈은 관리자 · 담당자가 여기서 바로 편집 (모듈 코드 · 실사용 레퍼런스) */
  const ed=!!src.cur&&A()&&!S.ro&&typeof ACT.modEdit==='function';
  let r=`<p class="rf-k">모듈 코드</p><h3 class="rf-code${cd.length?'':isS?' mu':' no'}">${cd.length?esc(cd.join(' · ')):isS?'공통 영역':'코드 확인 필요'}</h3><p class="rf-desc">${esc(K.n)}</p>`;
  const bds=(K.c?'<span class="bd a">MD 취합</span>':'')+(src.cur?'':src.demo?'<span class="bd">이번 기획전엔 없어요</span>':`<span class="bd">${esc((src.c||{}).name||'')} 예시</span>`);
  if(bds)r+=`<div class="rf-bds">${bds}</div>`;
  if(places.length)r+=`<p class="gt">${src.cur?'이번 기획전':esc((src.c||{}).name||'')} ${places.length}곳</p><div class="grp">${places.map((m,i)=>{const c2=String(m.code||'').trim(),tm=rf_time(src.mods,m),id=esc(m.id);
    return `<div class="row2 rf-pl${i?'':' on'}" data-id="${id}"><button type="button" class="rf-plb" data-a="rfTo" data-id="${id}"><span class="tm">${esc(tm||'–')}</span><span class="nm">${esc(m.name||K.n)}</span>${c2&&cd.length>1?`<span class="cd2">${esc(c2)}</span>`:!c2&&!K.code&&!isS?'<span class="cd2 no">코드 확인 필요</span>':''}${ed?'':IC.chev}</button>${ed?`<button type="button" class="lk rf-ple" data-a="rfEdit" data-id="${id}">편집</button>`:''}</div>`}).join('')}</div>`;
  r+='<p class="gt">실사용 레퍼런스</p>'+(info.refs.length?info.refs.map(x=>`<div class="rf-ref"><b>${esc(x.t||'예시 기획전')}</b>${x.camp?`<small>${esc(x.camp.name||'')}</small>`:''}${okUrl(x.u)?`<a class="rf-go" href="${esc(x.u)}" target="_blank" rel="noopener">예시 기획전 열기${RF_IC.out}</a>`:''}${x.im.length?`<div class="rf-strip">${x.im.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="" loading="lazy"></a>`).join('')}</div>`:''}</div>`).join(''):'<p class="rf-mu">아직 없어요</p>');
  return `<div class="rf-sx"><div><div class="rf-phone"><div class="rf-pvs"><div class="rf-pvh"></div><p class="rf-ld">불러오는 중이에요</p></div></div><p class="rf-pcap">${src.demo?'예시 화면':esc((src.c||{}).name||'')}</p></div><div class="rf-sr">${r}</div></div>`}
function rf_refOpen(k){if(!KINDS[k]||!S.got.mods)return;const info=rf_kindInfo(k);let src,places;
  if(info.cur.length){src={c:C()||{},mods:sortedMods(),rows:S.rows,samp:S.samp||{},cur:1};places=info.cur}
  else if(info.oth){const o=rf_cache[info.oth.camp.id]||{};src={c:info.oth.camp,mods:o.mods||info.oth.mods,rows:null,samp:o.samp||{}};places=src.mods.filter(m=>m.kind===k)}
  else{src={c:C()||{},mods:[rf_def(k)],rows:[],samp:{},demo:1};places=[]}
  const st={src,first:(places[0]||src.mods[0]||{}).id||''};rf_open=st;
  sheet({t:KINDS[k].n,ok:null,ios:true,cls:'x',html:rf_sheetHTML(k,info,src,places),
    onOpen:b=>rf_mount(b,st),
    onClose:()=>{if(rf_stop){rf_stop();rf_stop=null}if(rf_open===st)rf_open=null}})}
function rf_mount(b,st){const host=b.querySelector('.rf-pvh');if(!host)return;
  const draw=rows=>{if(rf_open!==st||!host.isConnected)return;if(rf_stop){rf_stop();rf_stop=null}
    const sr=host.shadowRoot||host.attachShadow({mode:'open'}),s=st.src;
    try{sr.innerHTML=rf_css(sr,'full')+cpBuild(s.c,s.mods,rows||[],{img:true,samp:s.samp,mark:true});rf_stop=cpRT(sr,{preview:true})}catch(e){sr.innerHTML='';return}
    const ld=b.querySelector('.rf-ld');if(ld)ld.remove();
    setTimeout(()=>rf_pvTo(st.first,false),90)};
  if(st.src.rows)draw(st.src.rows);else rf_rowsOf(st.src.c.id).then(draw)}
/* 폰 화면을 그 모듈 위치로 옮기고 잠깐 강조 */
function rf_pvTo(id,smooth){const b=$('#shB');if(!b||!id)return;b.querySelectorAll('.rf-pl').forEach(x=>x.classList.toggle('on',x.dataset.id===id));
  const sc=b.querySelector('.rf-pvs'),host=sc&&sc.querySelector('.rf-pvh'),sr=host&&host.shadowRoot;if(!sr)return;
  const mks=[...sr.querySelectorAll('.mk')],i=mks.findIndex(x=>x.dataset.m===id);if(i<0)return;
  const R=sc.getBoundingClientRect(),z=R.height&&sc.offsetHeight?R.height/sc.offsetHeight:1,y=el=>(el.getBoundingClientRect().top-R.top)/z+sc.scrollTop;
  const top=y(mks[i]),cp=sr.querySelector('.cp'),end=mks[i+1]?y(mks[i+1]):cp?(cp.getBoundingClientRect().bottom-R.top)/z+sc.scrollTop:top+240;
  sc.scrollTo({top:Math.max(0,top-60),behavior:smooth?'smooth':'auto'});
  sc.querySelectorAll('.rf-hl').forEach(x=>x.remove());
  const hl=document.createElement('div');hl.className='rf-hl';hl.style.top=top+'px';hl.style.height=Math.max(48,end-top)+'px';sc.appendChild(hl);
  setTimeout(()=>hl.classList.add('out'),smooth?1700:1400);setTimeout(()=>hl.remove(),2600)}

/* ───────── 기획전 히스토리 ───────── */
/* 기간 글자에서 시작일 찾기 (연도가 없으면 그 링크를 넣은 기획전 오픈일 기준으로 가장 가까운 지난 날짜) */
function rf_date(s,base){s=String(s||'');const ok=(y,mo,d)=>mo>=1&&mo<=12&&d>=1&&d<=31?new Date(y,mo-1,d):null;let m,r;
  if((m=/(\d{4})\s*[.\-/년]\s*(\d{1,2})\s*[.\-/월]\s*(\d{1,2})/.exec(s))&&(r=ok(+m[1],+m[2],+m[3])))return r;
  if((m=/(?:^|\D)(\d{2})([./])(\d{1,2})\2(\d{1,2})(?!\d)/.exec(s))&&+m[1]>=18&&+m[1]<=40&&(r=ok(2000+(+m[1]),+m[3],+m[4])))return r;
  if((m=/(\d{4})\s*[.\-/년]\s*(\d{1,2})(?!\d)/.exec(s))&&(r=ok(+m[1],+m[2],1)))return r;
  if((m=/(?:^|\D)(\d{1,2})\s*[./월]\s*(\d{1,2})(?!\d)/.exec(s))){const b=base||today0();r=ok(b.getFullYear(),+m[1],+m[2]);if(r&&r>b)r.setFullYear(r.getFullYear()-1);return r}
  if((m=/(?:^|\D)(\d{1,2})\s*월/.exec(s))){const b=base||today0();r=ok(b.getFullYear(),+m[1],1);if(r&&r>b)r.setFullYear(r.getFullYear()-1);return r}
  return null}
/* 미리보기 주소의 baseDate=YYYYMMDD… (연도 추정 · 기간을 못 읽을 때 시작일로 씀) */
const rf_bd=u=>{const m=/[?&]baseDate=(\d{4})(\d{2})(\d{2})/.exec(String(u||''));return m?new Date(+m[1],m[2]-1,+m[3]):null};
function rf_per(a,b){const x=pd(a),y=pd(b);if(!x)return '';return x.getFullYear()+'.'+md(a)+(y&&b!==a?' – '+(y.getFullYear()!==x.getFullYear()?y.getFullYear()+'.':'')+md(b):'')}
/* 테마 · 없으면 테마 기본 정보 문서의 '테마' 행 */
function rf_themeOf(c){const t=String(c.theme||'').trim();if(t||!c.themeDoc)return t;
  const tp=document.createElement('template');tp.innerHTML=String(c.themeDoc);
  for(const tr of tp.content.querySelectorAll('tr')){const k=tr.querySelector('td.k,th');if(!k||k.textContent.trim()!=='테마')continue;const v=tr.querySelector('td.v')||k.nextElementSibling;if(v)return v.textContent.trim()}
  return ''}
function rf_chips(ms){const o=new Map();[...ms].sort((a,b)=>(a.ord||0)-(b.ord||0)).forEach(m=>{if(!m||!KINDS[m.kind]||RF_STRUCT.includes(m.kind))return;const n=rf_kn(m.kind);o.set(n,(o.get(n)||0)+1)});return [...o.entries()]}
/* 목록 만들기: 참고 기획전(모든 기획전의 refs 줄 + 조사 요약) + 우리 기획전 */
function rf_items(){const t=tdy(),refs=new Map(),out=[],ownK=new Map(),ownR={};
  /* 우리 기획전을 참고로 넣은 경우 카드 하나로 합침 (콘텐츠 ID 기준) */
  S.camps.forEach(c=>{const id=String(c.contentId||'').trim();if(/^\d+$/.test(id))ownK.set('c:'+id,c)});
  const nk=n=>String(n||'').trim().replace(/\s+/g,' ').toLowerCase();
  /* 이름으로 잇기 · 둘 다 콘텐츠 ID가 있는데 서로 다르면 다른 기획전 */
  const byName=(n,key)=>{const k=nk(n);if(!k)return null;for(const r of refs.values())if(!r.h&&nk(r.name)===k&&!(key.startsWith('c:')&&r.key.startsWith('c:')&&r.key!==key))return r;return null};
  S.camps.forEach(c=>L(c.refs).forEach(line=>{const[n,p,u]=SP(line);if(!n&&!u)return;const key=rf_key(u,n);let r=refs.get(key);
    if(!r){r={key,name:n||'',period:p||'',url:u||'',from:[],src:0,base:null,h:null};refs.set(key,r)}
    if(!r.name&&n)r.name=n;if(!r.period&&p)r.period=p;if(!r.url&&u)r.url=u;
    if(c.name&&!r.from.includes(c.name))r.from.push(c.name);r.src++;const o=pd(c.open);if(o&&(!r.base||o<r.base))r.base=o}));
  (Array.isArray(RF_HIST)?RF_HIST:[]).forEach(h=>{if(!h||typeof h!=='object')return;const key=rf_key(h.url,h.name||h.title);
    let r=refs.get(key);if(r&&r.h)return;
    if(!r)r=byName(h.name,key)||byName(h.title,key);
    if(!r){r={key,name:String(h.name||h.title||''),period:String(h.period||''),url:String(h.url||''),from:[],src:0,base:null,h:null};refs.set(key,r)}
    r.h=h});
  refs.forEach(r=>{const oc=ownK.get(r.key);if(oc){ownR[oc.id]={key:r.key,from:r.from.filter(n=>n!==oc.name),edit:r.src>0,h:r.h};return}
    const h=r.h||{},name=r.name||String(h.name||h.title||'')||'이름 없음',hp=String(h.period||''),period=r.period&&(rf_date(r.period,r.base)||!hp||!rf_date(hp,r.base))?r.period:(hp||r.period),ttl=String(h.title||'').trim(),url=r.url||String(h.url||''),bd=rf_bd(url);
    /* 연도: 미리보기 baseDate가 있으면 그 기준(기간 시작이 조금 앞설 수 있어 45일 여유), 없으면 링크를 넣은 기획전 오픈일 */
    out.push({t:'ref',key:r.key,name,sub:ttl&&ttl!==name?ttl:'',period,start:rf_date(period,bd?new Date(bd.getFullYear(),bd.getMonth(),bd.getDate()+45):r.base)||bd,url,theme:String(h.theme||'').trim(),
      ben:rf_strs(h.benefits).map(x=>({t:x,s:''})),evs:rf_evs(h.events),mods:rf_strs(h.modules).map(x=>[x,1]),note:String(h.note||'').trim(),hist:!!r.h,from:r.from,edit:r.src>0})});
  S.camps.forEach(c=>{const st=!c.open?'done':String(c.close||c.open)<t?'done':String(c.open)>t?'soon':'now',isC=c.id===S.cid,ms=isC?(S.got.mods?S.mods:null):(rf_cache[c.id]||{}).mods||null,rr=ownR[c.id]||null,h=(rr&&rr.h)||{};
    let ben=L(c.benefits).map(l=>{const[a,b]=SP(l);return {t:a,s:b||''}}).filter(x=>x.t),evs=L(c.events).map(l=>{const[a,b,cc,d,e]=SP(l);return {name:a,how:b||'',prize:cc||'',announce:d||'',st:e||''}}).filter(x=>x.name);
    /* 우리 기획전에 적어 둔 게 없으면 같은 콘텐츠의 조사 요약으로 채움 */
    if(!ben.length)ben=rf_strs(h.benefits).map(x=>({t:x,s:''}));if(!evs.length)evs=rf_evs(h.events);
    const sm=ms?ms.filter(m=>KINDS[m.kind]&&!RF_STRUCT.includes(m.kind)):null;
    out.push({t:'own',key:'own:'+c.id,id:c.id,name:c.name||'기획전',sub:'',period:rf_per(c.open,c.close),open:c.open||'',start:pd(c.open),st,url:cidUrl(c.contentId,c.open),theme:rf_themeOf(c)||String(h.theme||'').trim(),
      ben,evs,mods:ms?rf_chips(ms):h.modules?rf_strs(h.modules).map(x=>[x,1]):null,nMods:sm?sm.length:null,nRows:isC&&S.got.rows?S.rows.length:null,cur:isC,hist:true,from:rr?rr.from:[],refKey:rr&&rr.edit?rr.key:'',note:String(h.note||'').trim()})});
  return out}
function rf_evHTML(e){const kv=[['참여 방법',e.how],['경품',e.prize],['발표',e.announce]].filter(x=>String(x[1]||'').trim());
  return `<div class="rf-ev"><p class="rf-en"><b>${esc(e.name||'이벤트')}</b>${e.period?`<em>${esc(e.period)}</em>`:''}${e.st?`<span class="bd${/前|미정|확인|전$/.test(e.st)?' r':''}">${esc(e.st)}</span>`:''}</p>${kv.length?`<dl>${kv.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''}</div>`}
function rf_hcard(x){const own=x.t==='own',staff=A()&&!S.ro;
  const bd=own?(x.st==='now'?'<span class="bd k">진행 중</span>':x.st==='soon'?`<span class="bd a">오픈 ${esc(dlabel(dd(x.open)))}</span>`:'<span class="bd">종료</span>'):'<span class="bd rf-o">참고</span>';
  const none=t=>`<p class="rf-mu">${own?t:x.hist?'없어요':'요약 준비 중'}</p>`;
  const ben=x.ben.length?`<ul class="rf-bl">${x.ben.map(b=>`<li>${esc(b.t)}${b.s?`<small>${esc(b.s)}</small>`:''}</li>`).join('')}</ul>`:none('등록된 혜택이 없어요');
  const ev=x.evs.length?`<div class="rf-evs">${x.evs.map(rf_evHTML).join('')}</div>`:none('등록된 이벤트가 없어요');
  const chips=x.mods&&x.mods.length?`<div class="rf-chips">${x.mods.map(([n,k])=>`<span class="rf-chip">${esc(n)}${k>1?`<i>${k}</i>`:''}</span>`).join('')}</div>`:'';
  const fl=[],fr=[];
  if(own){if(x.nMods!=null)fl.push('모듈 '+x.nMods+'개');if(x.nRows!=null)fl.push('취합 '+x.nRows+'건');if(x.from.length)fl.push(esc(x.from.join(', '))+'에서 참고');
    if(staff&&x.refKey)fr.push(`<button type="button" class="lk r" data-a="rfRefDel" data-key="${esc(x.refKey)}">참고 해제</button>`);
    if(x.cur)fr.push('<span class="rf-cur">지금 보는 기획전</span>');else fr.push(`<button type="button" class="lk" data-a="rfCamp" data-id="${esc(x.id)}">이 기획전 열기</button>`)}
  else{if(x.from.length)fl.push(esc(x.from.join(', '))+'에서 참고');
    if(staff&&x.edit)fr.push(`<button type="button" class="lk" data-a="rfRefEdit" data-key="${esc(x.key)}">편집</button>`,`<button type="button" class="lk r" data-a="rfRefDel" data-key="${esc(x.key)}">삭제</button>`)}
  const ft=fl.length||fr.length?`<div class="rf-hf"><span>${fl.join(' · ')}</span><span class="sp"></span>${fr.join('')}</div>`:'';
  const q=[x.name,x.sub,x.period,x.theme,x.note,own?'우리 기획전':'참고 기획전',...x.from,...x.ben.map(b=>b.t+' '+b.s),...x.evs.map(e=>[e.name,e.period,e.how,e.prize,e.announce].join(' ')),...(x.mods||[]).map(m=>m[0])].join(' ').replace(/\s+/g,' ').toLowerCase();
  const url=String(x.url||'').trim();
  return `<article class="rf-hc ${own?'own st-'+x.st:'ref'}${x.cur?' cur':''}" data-t="${own?'own':'ref'}" data-q="${esc(q)}"><div class="rf-hh"><div class="rf-ht"><div class="rf-hb">${bd}${x.period?`<span>${esc(x.period)}</span>`:''}</div><h3>${esc(x.name)}</h3>${x.sub?`<p class="rf-sub">${esc(x.sub)}</p>`:''}</div>${okUrl(url)?`<a class="rf-open" href="${esc(url)}" target="_blank" rel="noopener">페이지 열기${RF_IC.out}</a>`:''}</div>${x.theme?`<p class="rf-theme">${esc(x.theme)}</p>`:''}<div class="rf-bx"><div><p class="rf-ct">혜택</p>${ben}</div><div><p class="rf-ct">이벤트</p>${ev}</div></div>${chips}${x.note?`<p class="rf-note">${esc(x.note)}</p>`:''}${ft}</article>`}
VIEWS['plan-history']=()=>{const items=rf_items(),f=S.ui.rf_f||'all',c=C(),staff=A()&&!S.ro;
  const nRef=items.filter(x=>x.t==='ref').length,nOwn=items.length-nRef;
  let h=head('기획전 히스토리',staff&&c?`<button type="button" class="rf-add" data-a="rfRefAdd">${IC.plus}<span>참고 기획전</span></button>`:'',esc('기획전 '+items.length+'개'));
  h+=`<div class="rf-tools"><label class="rf-srch" data-keep>${RF_IC.search}<input type="search" class="rf-q" value="${esc(S.ui.rf_q||'')}" placeholder="기획전 · 혜택 · 이벤트 검색" aria-label="기획전 검색" autocomplete="off" spellcheck="false"></label><div class="segc" role="tablist" aria-label="보기">${[['all','전체',items.length],['ref','참고 기획전',nRef],['own','우리 기획전',nOwn]].map(([k,l,n])=>`<button type="button" role="tab" class="${f===k?'on':''}" aria-selected="${f===k}" data-a="rfF" data-f="${k}">${l}<i>${n}</i></button>`).join('')}</div></div>`;
  if(!items.length)return h+'<p class="empty">아직 기획전 기록이 없어요</p>';
  /* 맨 위: 진행 중 · 예정인 우리 기획전 / 그 아래: 최신순 (연도별) */
  const live=items.filter(x=>x.t==='own'&&x.st!=='done').sort((a,b)=>(a.st===b.st?0:a.st==='now'?-1:1)||String(a.open).localeCompare(String(b.open)));
  const tv=x=>x.start?x.start.getTime():-1e15;
  const rest=items.filter(x=>!live.includes(x)).sort((a,b)=>tv(b)-tv(a)||(a.t===b.t?0:a.t==='own'?-1:1)||String(a.name).localeCompare(String(b.name),'ko'));
  const groups=[];if(live.length)groups.push([live.some(x=>x.st==='now')?(live.some(x=>x.st==='soon')?'진행 중 · 예정':'진행 중'):'예정',live,0]);
  rest.forEach(x=>{const g=x.start?x.start.getFullYear()+'년':'기간 미확인',last=groups[groups.length-1];if(last&&last[2]&&last[0]===g)last[1].push(x);else groups.push([g,[x],1])});
  return h+`<div class="rf-hist">${groups.map(([g,xs])=>`<section class="rf-g"><h3 class="rf-gh">${esc(g)}<i>${xs.length}</i></h3><div class="rf-tl">${xs.map(rf_hcard).join('')}</div></section>`).join('')}<p class="empty rf-none" hidden>찾는 기획전이 없어요</p></div>`};
/* 검색 · 보기 필터 (다시 그리지 않고 바로 걸러서 입력 중 커서를 지킴) */
function rf_filter(){const root=document.querySelector('#app .rf-hist');if(!root)return;
  const ws=String(S.ui.rf_q||'').trim().toLowerCase().split(/\s+/).filter(Boolean),f=S.ui.rf_f||'all';let any=0;
  root.querySelectorAll('.rf-g').forEach(g=>{let n=0;g.querySelectorAll('.rf-hc').forEach(el=>{const ok=(f==='all'||el.dataset.t===f)&&ws.every(w=>(el.dataset.q||'').includes(w));el.hidden=!ok;if(ok)n++});
    g.hidden=!n;const i=g.querySelector('.rf-gh i');if(i)i.textContent=n;any+=n});
  const e=root.querySelector('.rf-none');if(e)e.hidden=!!any}
AFTER['plan-history']=()=>{rf_ensure();rf_filter()};
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.classList||!t.classList.contains('rf-q'))return;S.ui.rf_q=t.value;rf_filter()});

/* 참고 기획전 추가 · 편집 (관리자 · 담당자) · 지금 기획전의 refs 줄 "이름 | 기간 | 링크" 로 저장 */
function rf_refSheet(x){if(!A()||S.ro)return;const isN=!x;if(isN&&!C()){toast('기획전을 먼저 골라 주세요');return}
  sheet({t:isN?'참고 기획전 추가':'참고 기획전',ok:'저장',ios:true,
    html:grp(fi('name','이름',x?x.name:'','text','예) 2025 홀리데이 기획전')+fi('period','기간',x?x.period:'','text','예) 2025.12.1 – 12.25')+fi('url','링크',x?x.url:'','url','https://hi.thehyundai.com/contents/…'))+(isN?'':`<button type="button" class="dang" data-a="rfRefDel" data-key="${esc(x.key)}">삭제</button>`),
    onOpen:b=>{const i=b.querySelector('[name=name]');if(i)setTimeout(()=>i.focus(),80)},
    onOk:async(f,v)=>{const name=rf_cl(v.name),period=rf_cl(v.period),url=String(v.url||'').trim().replace(/\|/g,'%7C');
      if(!name){toast('이름을 적어 주세요');return false}
      if(url&&!okUrl(url)){toast('https:// 로 시작하는 링크를 적어 주세요');return false}
      const line=[name,period,url].join(' | ').replace(/(\s*\|\s*)+$/,''),key=rf_key(url,name);
      if(isN){const cc=C();if(!cc)return false;const ls=L(cc.refs);if(ls.some(l=>rf_lk(l)===key)){toast('이미 등록된 기획전이에요');return false}
        return W.upd('camps/'+cc.id,{refs:[...ls,line]})}
      /* 같은 링크를 넣어 둔 모든 기획전의 줄을 함께 고침 */
      const jobs=[];S.camps.forEach(cc=>{const ls=L(cc.refs);if(!ls.some(l=>rf_lk(l)===x.key))return;const seen=new Set(),nx=[];
        ls.forEach(l=>{const nl=rf_lk(l)===x.key?line:l,k2=rf_lk(nl);if(seen.has(k2))return;seen.add(k2);nx.push(nl)});jobs.push(W.upd('camps/'+cc.id,{refs:nx}))});
      if(!jobs.length)return false;
      return (await Promise.all(jobs)).every(Boolean)}})}

Object.assign(ACT,{
  rfOpen:el=>rf_refOpen(el.dataset.k),
  rfTo:el=>{const id=el.dataset.id;if(rf_open)rf_open.first=id;rf_pvTo(id,true)},
  rfEdit:el=>{if(!A()||S.ro||typeof ACT.modEdit!=='function'||!S.mods.some(m=>m.id===el.dataset.id))return;
    /* 모듈 편집 시트로 바뀌면 이 시트의 onClose가 불리지 않으므로 미리보기 런타임을 먼저 정리 */
    if(rf_stop){rf_stop();rf_stop=null}rf_open=null;ACT.modEdit(el)},
  rfExport:()=>{const c=C();if(c)save(fname(c,'모듈레퍼런스'),refDoc(c,S.mods,KINDS))},
  rfF:el=>{S.ui.rf_f=el.dataset.f||'all';el.parentNode.querySelectorAll('button').forEach(b=>{const on=b===el;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});rf_filter()},
  rfRefAdd:()=>rf_refSheet(null),
  rfRefEdit:el=>{const x=rf_items().find(i=>i.t==='ref'&&i.key===el.dataset.key);if(x)rf_refSheet(x)},
  rfRefDel:async el=>{if(!A()||S.ro)return;const key=el.dataset.key,x=rf_items().find(i=>i.t==='ref'?i.key===key:i.refKey===key);if(!x)return;const own=x.t==='own';
    const many=x.from.length>1?' · 기획전 '+x.from.length+'곳에서 함께 빠져요':'';
    if(!(await ask(own?'참고 기획전에서 뺄까요?':'참고 기획전을 삭제할까요?',x.name+many,own?'빼기':'삭제',1)))return;
    const jobs=[];S.camps.forEach(cc=>{const ls=L(cc.refs),nx=ls.filter(l=>rf_lk(l)!==key);if(nx.length!==ls.length)jobs.push(W.upd('camps/'+cc.id,{refs:nx}))});
    if(!jobs.length)return;
    if((await Promise.all(jobs)).every(Boolean)){if(SH)shClose();toast(own?'뺐어요':'삭제했어요')}},
  rfCamp:el=>{const c=S.camps.find(x=>x.id===el.dataset.id);if(!c)return;S.cid=c.id;LS.set('camp',c.id);subCamp(c.id);toast('기획전을 바꿨어요');go('today')}});
