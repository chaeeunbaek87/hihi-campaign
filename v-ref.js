/* v-ref.js — 모듈 레퍼런스 · 기획전 히스토리
   모듈 레퍼런스: 과거 기획전 페이지에서 캡처한 모듈 카드 → 누르면 그 예시 기획전 페이지가 새 탭으로 열림
   기획전 히스토리: 참고 기획전 + 끝난 우리 기획전(자동 아카이브)을 한곳에서 · 페이지를 열지 않아도 혜택 · 이벤트를 봄 */
css(`
/* 모듈 레퍼런스 · 캡처 카드 */
.sh h2 .rf-n{margin-left:6px;font-style:normal;font-weight:600;color:var(--ink2)}
.rf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:18px}
.rf-card{display:flex;flex-direction:column;min-width:0;border-radius:18px;background:var(--pn);box-shadow:0 0 0 .5px var(--ln),0 1px 2px rgba(0,0,0,.03);overflow:hidden;color:inherit;text-decoration:none;transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
.rf-card:hover{transform:translateY(-4px);box-shadow:0 0 0 .5px var(--ln),0 16px 36px rgba(0,0,0,.1)}
.rf-card:active{transform:translateY(-2px)}
.rf-card:focus-visible{outline:2px solid var(--tint);outline-offset:2px}
.rf-img{display:flex;align-items:flex-start;aspect-ratio:3/4;margin:8px 8px 0;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 .5px rgba(0,0,0,.08);overflow:hidden}
.rf-img.fit{align-items:center}
.rf-img img{display:block;width:100%;height:auto}
.rf-tx{padding:12px 16px 16px}
.rf-cd{margin:0;font-size:15px;line-height:21px;font-weight:700;letter-spacing:-.2px;overflow-wrap:anywhere}
.rf-ds{margin:2px 0 0;font-size:13px;line-height:18px;color:var(--ink2)}
.rf-mt{margin:8px 0 0;font-size:12px;line-height:17px;color:var(--ink3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rf-mu{margin:0;font-size:13px;line-height:19px;color:var(--ink3)}
/* 기획전 히스토리 */
.rf-add{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 13px 0 10px;border:0;border-radius:15px;background:var(--tint);color:var(--on);font-size:13px;font-weight:600;white-space:nowrap}
.rf-add svg{width:15px;height:15px}
.rf-tools{display:flex;align-items:center;flex-wrap:wrap;gap:10px 12px;margin:0 0 22px}
.rf-srch{display:flex;align-items:center;gap:8px;flex:1 1 260px;max-width:420px;height:36px;padding:0 12px;border:1px solid var(--ln);border-radius:10px;background:var(--pn);color:var(--ink2)}
.rf-srch svg{flex:none;width:15px;height:15px}
.rf-srch input{flex:1;min-width:0;height:34px;border:0;background:none;outline:none;font-size:14px;color:var(--ink)}
.rf-srch:focus-within{border-color:var(--tint)}
.rf-tools .segc button i{margin-left:5px;font-style:normal;font-size:11.5px;font-weight:500;color:var(--ink2)}
.rf-hist{min-width:0}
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
.rf-hf{display:flex;align-items:center;gap:12px;margin:14px 0 0;font-size:12.5px;color:var(--ink2)}
.rf-hf .sp{flex:1}
.rf-hf .lk{font-size:12.5px!important}
.rf-hf .lk.r{color:var(--red)}
.rf-cur{display:inline-flex;align-items:center;gap:5px;font-weight:600;color:light-dark(#0B6A6E,#8ED9DB)}
.rf-cur::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--aqua)}
@media (max-width:899px){
 .rf-bx{grid-template-columns:1fr;gap:14px}.rf-hh{flex-wrap:wrap}.rf-tools .segc{width:100%}.rf-tools .segc button{flex:1;min-width:0}
}
`);

/* 참고 기획전 요약 (각 페이지를 직접 읽고 정리 · 2026.12) · 참고 기획전 링크와 url의 /contents/<id>로 연결
   [{name, period, url, title, theme, benefits:[string], events:[{name, period, how, prize, announce}]}] */
const RF_HIST=[
  {"name":"바캉스위시리스트","period":"6.26 - 7.5","url":"https://hi.thehyundai.com/contents/737445?preview=true&baseDate=20260627000000","title":"VACANCE WISH LIST","theme":"HiHi가 제안하는 스타일리시한 써머 바캉스 아이템 (LIMITED·TREND·ESSENTIAL·EXPERIENCE 4챕터)","benefits":["현대백화점카드 최대 8% 즉시 할인 (6.26~7.5)","우리카드 최대 7% 즉시 할인 (6.26~6.30)","20/40/60/100만원 이상 구매 시 2/4/6/10만 H.Point 적립 (최대 10%, 신청 필수)","가전·식품 등 일부 상품은 결제 금액의 50%만 인정"],"events":[{"name":"FIND YOUR GEM! 바캉스 지원금 이벤트","period":"26.6.26(금)~7.5(일)","how":"상품·브랜드 등 10개 이상 GEM 하면 자동 응모 (7.22까지 GEM 유지해야 인정)","prize":"H.Point 5만P(10명)·2만P(20명)·1만P(50명), 참여자 전원 100P","announce":"7.22(수) 당첨자 게시판 발표(별도 SMS 안내), 7.23(목) 일괄 지급"}]},
  {"name":"레저앤리빙페스타","period":"8.10 - 8.16","url":"https://hi.thehyundai.com/contents/758370?preview=true&baseDate=20260810000000","title":"레저&리빙 페스타","theme":"밖(레저)과 안(리빙)을 오가는 8월 일상 아이템 제안, 4챕터 구성","benefits":["현대백화점카드 최대 7% 즉시 할인 (8.10~8.16)","KB국민카드 최대 6% 즉시 할인 (8.10~8.13)","20/40/60/100만원 이상 구매 시 2/4/6/10만 H.Point 적립 (리워드 10%, 신청 필수)","일부 브랜드·상품은 카드 즉시 할인·10% 적립 미적용"],"events":[{"name":"MISSION: 토마토를 찾아라 (보물찾기)","period":"","how":"APP(PUSH 수신동의) 접속, 힌트로 9개 페이지에 숨은 토마토 찾고 [경품받기] (ID당 1회)","prize":"H.Point 1,000P (유효기간 30일)","announce":"9개 모두 찾고 '경품받기' 클릭 시 즉시 지급"}]},
  {"name":"뉴시즌슈퍼적립위크","period":"8.31 - 9.13","url":"https://hi.thehyundai.com/contents/764027?preview=true&baseDate=20260908000000","title":"뉴 시즌 슈퍼 적립 위크","theme":"가을 일상의 밖(패션·액티브)과 안(리빙·미식·뷰티)을 채우는 14일간 NEW SEASON WEEK","benefits":["[기본] 20/40/60/100만원 구매 시 1/4/7/15만 H.Point (최대 15%)","[신상품] 20/40/60/100만원 구매 시 2/4/6/10만 H.Point (최대 10%)","신상품은 [기본]+[신상품] 중복 적립 가능 (최대 25%, 브랜드별 상이)","[기본]·[신상품] 건별 신청 필수 (8.31~9.13), 대상 상품에 '슈퍼 적립' 엠블럼","카드 즉시 할인: 현대백화점카드 7%·KB국민카드 6%","BENEFIT 2: APP 신규 가입 선착순 1,000명 아메리카노 증정","일부 브랜드·상품은 카드 즉시 할인 및 적립 제외"],"events":[{"name":"최대 100만 P의 행운 (APP 전용 구매 추첨)","period":"행사 기간(8.31~9.13)","how":"APP 주문 건당 실결제 10만원 이상 구매 시 자동 응모 (1인 1회)","prize":"H.Point 100만(1명)·50만(2명)·20만(5명)·5만(20명)·1만(100명)","announce":"9.29(화) 오후 발표, 10.2(금) 오후 지급 (5만 초과 당첨 시 제세공과금 22%)"},{"name":"스페셜 룰렛 (APP 전용)","period":"","how":"APP PUSH 수신동의 H.Point 회원, 1인 1일 1회 응모","prize":"H.Point·쿠폰·기프티콘","announce":"쿠폰·H.Point 즉시 지급, 기프티콘 9.18(금) 일괄 발송"},{"name":"신규 가입 커피 증정 이벤트","period":"8.31~9.13","how":"기간 내 APP 설치·신규 가입 후 이벤트 페이지에서 응모 (선착순 1,000명)","prize":"투썸플레이스 아메리카노(R) 모바일 쿠폰 1매","announce":"9.23(수) 일괄 발송 예정"}]},
  {"name":"2026 추석 기프트","period":"9.4 - 9.23","url":"https://hi.thehyundai.com/contents/758888?preview=true&baseDate=20260904000000","title":"THE HYUNDAI GIFT","theme":"현대백화점 헤리티지 안목으로 엄선한 명절 선물세트 큐레이션과 품격 있는 패키지","benefits":["현대백화점카드 최대 7% 즉시 할인 (9.4~9.23)","KB국민카드 최대 5% 즉시 할인 (9.4~9.11)","선물세트 5%·10% 할인 다운로드 쿠폰","정관장 구매금액의 5% 적립","일부 상품 적용 제외"],"events":[]},
  {"name":"더현대스마트가이드","period":"10.16 - 10.25","url":"https://hi.thehyundai.com/contents/776954?preview=true&baseDate=20261016000000","title":"더현대 스마트 가이드","theme":"오프라인 백화점 경험(지점이용·예약/웨이팅·스토어픽)을 HiHi 앱에서 먼저 편하게","benefits":["참여 브랜드 20/40/60/100만원 구매 시 10% H.Point 적립","최대 7% 카드 즉시 할인","행사 기간(10.16~10.25) 리워드 프로모션 신청 필수","일부 브랜드·상품은 카드 즉시 할인 및 적립 제외"],"events":[{"name":"스토어픽 이용하고 2,000P 받기","period":"10.16~10.25","how":"스토어픽 대상 상품 실결제 1만원 이상 주문 후 매장 픽업 완료 시 자동 응모","prize":"H.Point 2,000P (1인 1회)","announce":"10.29(목) 18시 이후 순차 지급 (10.28 12시까지 픽업 완료 건)"}]},
  {"name":"고메앤트래블위크","period":"10.26 - 11.1","url":"https://hi.thehyundai.com/contents/777992?preview=true&baseDate=20261027000000","title":"Gourmet & Travel Week","theme":"'여행' 중심, 지역 무드를 담은 여행·식품·리빙 큐레이션 (ASIA·EUROPE·북미·KOREA)","benefits":["현대백화점카드 7%(10.26~11.1)·KB카드 6%(10.26~29) 할인","식품/리빙 10/20/40/60/100/200만원 구매 시 7% H.Point 적립 (구매금액 100% 인정)","여행 상품 구매 시 2% H.Point 적립","미식&여행 엠블럼 부착 브랜드만 적용"],"events":[{"name":"정기구독 신규가입 이벤트","period":"","how":"정기구독 신규 가입 (1회 맛보기·30일 이내 구독 취소 제외)","prize":"H.Point 15,000P","announce":"이벤트 종료 후 30일 이내 지급 예정"},{"name":"최다 구매 고객 이벤트","period":"","how":"식품·리빙 각각 구매금액 상위 3명","prize":"H.Point 1만/2만/3만P","announce":""}]},
  {"name":"슈퍼위크","period":"11.2 - 11.15","url":"https://hi.thehyundai.com/contents/779476?preview=true&baseDate=20261103000000","title":"SUPER HiHi WEEK","theme":"1년에 단 한 번 역대급 혜택 위크: 최대 100만원 더블 적립·베스트셀러 단독 특가","benefits":["[기본] 최대 10% + [더블] 최대 10% H.Point 적립 (각각 신청 필수, 중복 가능)","30·50·100·200·300·500만원 구매 시 최대 10%+10% 적립 (11.2~11.15)","일부 브랜드는 더블 적립 제외","최대 7% 카드 즉시 할인","HiHi 50% 페이백: 매일 한정 수량 딜, 최종 결제금액 50% H.Point 적립","페이백 포인트는 배송일로부터 7일 내 지급, 90일간 사용","일부 브랜드·상품은 카드 즉시 할인·적립 제외"],"events":[{"name":"최대 5만 H.Point 추첨 (APP 결제)","period":"행사 기간(11.2~11.15)","how":"APP 주문 건당 실결제 10만원 이상 구매 시 자동 응모 (1인 1회)","prize":"H.Point 5만(30명)·2만(100명)·1만(150명)","announce":"11.27(금) 오후 발표, 11.30(월) 오후 순차 지급"},{"name":"매일 돌리는 스페셜 룰렛","period":"","how":"APP PUSH 수신동의 H.Point 회원, ID당 1일 1회","prize":"피자·치킨 기프티콘, 쿠폰, H.Point","announce":""}]},
  {"name":"홀리데이개더링","period":"12월","url":"https://hi.thehyundai.com/contents/788979?preview=true&baseDate=20261130000000","title":"Holiday Gathering","theme":"연말 홈파티: 리빙 아이템부터 미식까지 홈파티·선물·겨울 공간 스타일링 제안","benefits":["참여 브랜드 최대 11% H.Point 적립 (11.30~12.6, 적립 신청 필수)","리빙·식품 10/20/50/100만원 이상 구매 시 0.5/1.5/5/11만 H.Point","최대 7% 카드 즉시 할인 (조기 종료 가능)","HOME PARTY WEEK 5/10/15/20% 다운로드 쿠폰 (11.30~12.6)","쿠폰은 할인율별 대상 브랜드 상이, 다른 쿠폰과 중복 불가","쿠폰할인·배송비·H.Point 사용액은 구매금액에서 제외, 일부 브랜드 제외"],"events":[]},
  {"name":"HiHi Gift Guide","period":"12.7 - 12.20","url":"https://hi.thehyundai.com/contents/790995","title":"HiHi Gift Guide","theme":"홀리데이 기프트 가이드: 선물 큐레이션·바로 선물하기·오프라인 기프트 매장 혜택","benefits":["20·40·60·100·200·300만원 구매 시 최대 10% 적립 (적립 신청 필수)","최대 7% 카드 즉시 할인","[기프트 가이드] 더플러스 3% 쿠폰 (일반 쿠폰과 중복 가능, 최대 1만원 할인)","더플러스 쿠폰: 지정 기프트 상품 한정, ID당 1일 1매, 발급 당일 자정까지","일부 브랜드·상품은 카드 즉시 할인·적립 제외"],"events":[{"name":"최대 5만 H.Point 추첨 (APP 결제)","period":"행사 기간(12.7~12.20)","how":"APP 주문 건당 실결제 10만원 이상 구매 시 자동 응모 (1인 1회)","prize":"H.Point 5만(30명)·2만(100명)·1만(150명)","announce":"1.15(금) 오후 발표, 1.18(월) 오후 순차 지급"},{"name":"매일 돌리는 스페셜 룰렛","period":"","how":"APP PUSH 수신동의 H.Point 회원, ID당 1일 1회","prize":"파리바게뜨·교촌치킨·아웃백 기프티콘, 쿠폰, H.Point","announce":""},{"name":"HiHi Only 크리스마스 카드 증정","period":"12.7(월)~12.20(일)","how":"교환권 다운로드 후 무역센터점 B1 더현대 기프트 매장 방문 (통합멤버십 고객)","prize":"크리스마스 카드 1인 1개(택1), 400개 한정","announce":"매장 방문 시 증정"}]}
];

const RF_IC={search:sv('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',2),out:sv('<path d="M8 16 16 8M10 8h6v6"/>',2)};
const RF_STRUCT=['head','kv','outro'];
const rf_cache={},rf_load={};
let rf_kt=0;

/* ───────── 도구 ───────── */
const rf_hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)+s.length.toString(36)};
const rf_cid=u=>{const m=/\/contents\/(\d+)/.exec(String(u||''));return m?m[1]:''};
/* 같은 기획전인지 판단하는 키 · 더현대Hi 콘텐츠는 /contents/<id>로 비교 */
function rf_key(url,name){const id=rf_cid(url);if(id)return 'c:'+id;
  const u=String(url||'').trim().replace(/#.*$/,'').replace(/^https?:\/\/(www\.)?/i,'').replace(/\/+$/,'').toLowerCase();
  return u?'u:'+u:'n:'+String(name||'').trim().replace(/\s+/g,' ').toLowerCase()}
const rf_lk=l=>{const p=SP(l);return rf_key(p[2],p[0])};
const rf_cl=s=>String(s==null?'':s).replace(/\|/g,'/').replace(/\s+/g,' ').trim();
const rf_strs=v=>(Array.isArray(v)?v:L(v)).map(x=>typeof x==='string'?x.trim():x&&typeof x==='object'?String(x.t||x.name||x.text||'').trim():String(x==null?'':x).trim()).filter(Boolean);
const rf_evs=v=>(Array.isArray(v)?v:[]).map(e=>typeof e==='string'?{name:e.trim()}:e&&typeof e==='object'?{name:String(e.name||e.t||''),period:String(e.period||''),how:String(e.how||''),prize:String(e.prize||''),announce:String(e.announce||'')}:null).filter(e=>e&&(e.name||e.how||e.prize));

/* ───────── 다른 기획전 모듈 (히스토리의 모듈 수 · 최근 12개만 한 번씩 읽음) ───────── */
const rf_byOpen=(a,b)=>String(b.open||'').localeCompare(String(a.open||''));
function rf_ensure(){if(!S.db)return;
  S.camps.filter(c=>c.id!==S.cid).sort(rf_byOpen).slice(0,12).filter(c=>!rf_load[c.id]).forEach(c=>{rf_load[c.id]=1;
    S.db.collection('mods').where('camp','==',c.id).get().then(q=>{rf_cache[c.id]={mods:q.docs.map(d=>({id:d.id,...d.data()}))};rf_load[c.id]=2;
      /* 여러 기획전이 거의 같이 도착하므로 한 번만 다시 그림 */
      clearTimeout(rf_kt);rf_kt=setTimeout(sched,150)}).catch(()=>{rf_load[c.id]=3})})}

/* ───────── 모듈 레퍼런스 ───────── */
/* 과거 기획전 페이지에서 캡처한 모듈 · img/ref/<코드>.jpg (가로 420px, 마지막 숫자는 캡처 높이) */
const RF_SRC={hg:["홀리데이개더링","https://hi.thehyundai.com/contents/788979?preview=true&baseDate=20261130000000"],gg:["HiHi Gift Guide","https://hi.thehyundai.com/contents/790995?preview=true&baseDate=20261208000000"],sw:["슈퍼위크","https://hi.thehyundai.com/contents/779476?preview=true&baseDate=20261103000000"],gt:["고메앤트래블위크","https://hi.thehyundai.com/contents/777992?preview=true&baseDate=20261027000000"],sg:["더현대스마트가이드","https://hi.thehyundai.com/contents/776954?preview=true&baseDate=20261016000000"],ns:["뉴시즌슈퍼적립위크","https://hi.thehyundai.com/contents/764027?preview=true&baseDate=20260908000000"],cs:["2026 추석 기프트","https://hi.thehyundai.com/contents/758888?preview=true&baseDate=20260904000000"],ll:["레저앤리빙페스타","https://hi.thehyundai.com/contents/758370?preview=true&baseDate=20260810000000"],vc:["바캉스위시리스트","https://hi.thehyundai.com/contents/737445?preview=true&baseDate=20260627000000"]};
const RF_MODS=[
  ["혜택 · 이벤트",[
    ["CO_BN_LI_07","1단 띠 배너 롤링 타입","Benefits","hg",201],
    ["BT_BN_LI_03","소형 쿠폰 모듈","Special Benefit","hg",437],
    ["BT_BN_LI_05","정액 쿠폰 즉시 다운 리스트","선물세트 5% 및 10% 할인","cs",186],
    ["CO_BN_LI_04","1열 슬림 이미지 타이틀 배너","SPECIAL BENEFITS","gt",426],
    ["CO_BN_LI_06","콘텐츠 아코디언 모듈","EVENT 1. 최대 5만 H.Point 추첨 이벤트","gg",321],
    ["PR_BN_CD_01","선공개 상품배너","HiHi 50% 페이백","sw",395],
    ["LV_BN_CD_01","라이브 알림신청 배너","HiHi LIVE","gg",415]]],
  ["배너",[
    ["CO_BN_LI_03","수기등록 이미지 배너","KV","hg",524],
    ["CO_BN_CD_02","세로 중앙정렬형 전면 메인배너","KV","gt",525],
    ["CO_BN_CD_01","세로 중앙정렬형 전면 메인배너","BEHIND THE CART","gg",558],
    ["CO_BN_LI_02","가로형 이미지 배너","Exclusive Offer","hg",569],
    ["CO_BN_CD_10","1단 가로 리스트 배너","Holiday Dining","hg",331],
    ["CO_BN_CD_03","1단 가로 리스트 배너","선물은 HiHi에서!","gg",427],
    ["CO_BN_CD_09","중앙정렬 좌/우 스와이프 3단 배너","어떤 마음을 전하고 싶은가요?","gg",537],
    ["CO_BN_CD_04","세로형 1.5 스와이프 배너","백화점의 특별한 소식을 앱에서 바로","sg",537],
    ["CO_BN_CD_05","세로 1.5 더보기 배너","ASIA","gt",508],
    ["CO_BN_CD_06","세로 1.5 스와이프 엠블럼 배너","HERO BRANDS","gt",537],
    ["CO_BN_CD_11","이미지 내 텍스트 2.5단 세로 배너","둘러보면 좋을 선물 브랜드","gg",261],
    ["CO_BN_COL2_02","정방형 2열 외부 타이틀 배너","Brand Week","hg",714],
    ["CO_TB_COL2_01","탭 + 정방형 2열 중앙 타이틀 배너","지점별 예약 & 웨이팅 TOP 6","sg",706],
    ["CO_BN_IC_05","좌/우 스크롤 4.5열 아이콘 배너","48HR 단독 브랜드데이","sw",158],
    ["CO_BN_IC_04","3열 아이콘 배너 리스트","BRAND FOCUS","sw",760],
    ["CO_BN_IC_03","4열 아이콘 배너 리스트","뷰티 BEST","sw",190],
    ["CO_BN_KW_01","아이콘 + 키워드 좌/우 스크롤 배너","올여름 잊지 못할 럭셔리 바캉스","vc",181],
    ["CO_BN_CD_19","브랜드관 바로가기 배너","라 그랑드 에피세리","vc",88],
    ["SF_VD_CD_01","1.5열 가로 스크롤 숏폼","VACANCE EDIT","vc",340]]],
  ["상품",[
    ["CO_TP_CD_01","탭 상품 리스트","Best Item","hg",767],
    ["CO_TB_GD_01","탭 세로배너 3열 상품","Holiday Decoration","hg",764],
    ["CO_BP_LI_02","세로배너 + 가로 스와이프 상품","Gourmet Gathering","hg",744],
    ["CO_BP_CD_02","원형 배너 상품 2.5 스와이프 리스트","Holiday Dining","hg",413],
    ["CO_TG_GD_01","좌표 상품 더보기 배너","Holiday Table","hg",582],
    ["CO_BP_LI_01","가로배너 + 가로 더보기 상품","정지선 셰프의 선택 깊은 풍미, 백주","cs",563],
    ["CO_PD_GD_01","2단 2.5열 상품","미식가를 위한 연말 고메 기프트","gg",671],
    ["CO_TP_COL2_01","2단 탭 2열 상품 리스트","앱으로 주문하고 매장에서 만나는 스토어픽","sg",760],
    ["CO_BTP_CD_01","배너 탭 2.5 스와이프 상품","카테고리 BEST 50","ns",760],
    ["CO_TB_GD_03","구획형 탭 이미지 상품","M.A.R.K the City","ll",520],
    ["DE_PD_CD_01","타임딜 사각형 상품","미식 데일리 딜","gt",449],
    ["SB_PD_CD_01","1.5열 스와이프 구독상품","정기구독","gt",470]]],
  ["텍스트",[
    ["CO_IF_TX_02","텍스트 영역","HOLIDAY GATHERING | 연말 홈파티","hg",250],
    ["CONTENTS_TX_02","본문 타이틀 (역순)","Gourmet & Travel WEEK","gt",329],
    ["CO_IF_TX_01","안내사항 텍스트","H.Point 적립 프로모션 관련 안내","hg",236],
    ["HF_BN_TX_01","가로 1단 말풍선","Holiday Table","hg",46],
    ["AT_BN_TX_02","마퀴 배너","마퀴","hg",80],
    ["CO_BN_TX_01","버튼형 배너","스페셜 룰렛 돌리러 가기","gg",44]]]];
function rf_card([cd,nm,tt,src,h]){const s=RF_SRC[src]||['',''];
  return `<a class="rf-card" href="${esc(s[1])}" target="_blank" rel="noopener" aria-label="${esc(cd+' '+nm+' · '+s[0])}"><div class="rf-img${h<=560?' fit':''}"><img src="img/ref/${esc(cd)}.jpg" alt="" width="420" height="${+h||420}" loading="lazy" decoding="async"></div><div class="rf-tx"><p class="rf-cd">${esc(cd)}</p><p class="rf-ds">${esc(nm)}</p><p class="rf-mt">${esc(s[0]+' · '+tt)}</p></div></a>`}
/* 화면을 다시 그려야 하는지 판단 (같으면 그대로 둬서 이미지가 깜빡이지 않게) */
const rf_refSig=()=>{const c=C()||{};return rf_hash(JSON.stringify([S.cid,S.role,S.as,S.ro,!!S.err,DESK.matches,c.name||'',c.vis||null]))};
VIEWS['plan-ref']=()=>{const n=RF_MODS.reduce((a,g)=>a+g[1].length,0);let h=head('모듈 레퍼런스','',esc('모듈 '+n+'종'));
  RF_MODS.forEach(([g,xs],i)=>{h+=sh(`${esc(g)}<i class="rf-n">${xs.length}</i>`,'',!i)+`<div class="rf-grid">${xs.map(rf_card).join('')}</div>`});
  return h+`<i class="rf-pg" data-sig="${esc(rf_refSig())}" hidden></i>`};
LIVE['plan-ref']={can:()=>{const pg=document.querySelector('#app .rf-pg');return !!pg&&pg.dataset.sig===rf_refSig()},patch:()=>{}};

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
      ben:rf_strs(h.benefits).map(x=>({t:x,s:''})),evs:rf_evs(h.events),hist:!!r.h,from:r.from,edit:r.src>0})});
  S.camps.forEach(c=>{const st=!c.open?'done':String(c.close||c.open)<t?'done':String(c.open)>t?'soon':'now',isC=c.id===S.cid,ms=isC?(S.got.mods?S.mods:null):(rf_cache[c.id]||{}).mods||null,rr=ownR[c.id]||null,h=(rr&&rr.h)||{};
    let ben=L(c.benefits).map(l=>{const[a,b]=SP(l);return {t:a,s:b||''}}).filter(x=>x.t),evs=L(c.events).map(l=>{const[a,b,cc,d,e]=SP(l);return {name:a,how:b||'',prize:cc||'',announce:d||'',st:e||''}}).filter(x=>x.name);
    /* 우리 기획전에 적어 둔 게 없으면 같은 콘텐츠의 조사 요약으로 채움 */
    if(!ben.length)ben=rf_strs(h.benefits).map(x=>({t:x,s:''}));if(!evs.length)evs=rf_evs(h.events);
    const sm=ms?ms.filter(m=>KINDS[m.kind]&&!RF_STRUCT.includes(m.kind)):null;
    out.push({t:'own',key:'own:'+c.id,id:c.id,name:c.name||'기획전',sub:'',period:rf_per(c.open,c.close),open:c.open||'',start:pd(c.open),st,url:cidUrl(c.contentId,c.open),theme:rf_themeOf(c)||String(h.theme||'').trim(),
      ben,evs,nMods:sm?sm.length:null,nRows:isC&&S.got.rows?S.rows.length:null,cur:isC,hist:true,from:rr?rr.from:[],refKey:rr&&rr.edit?rr.key:''})});
  return out}
function rf_evHTML(e){const kv=[['참여 방법',e.how],['경품',e.prize],['발표',e.announce]].filter(x=>String(x[1]||'').trim());
  return `<div class="rf-ev"><p class="rf-en"><b>${esc(e.name||'이벤트')}</b>${e.period?`<em>${esc(e.period)}</em>`:''}${e.st?`<span class="bd${/前|미정|확인|전$/.test(e.st)?' r':''}">${esc(e.st)}</span>`:''}</p>${kv.length?`<dl>${kv.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''}</div>`}
function rf_hcard(x){const own=x.t==='own',staff=A()&&!S.ro;
  const bd=own?(x.st==='now'?'<span class="bd k">진행 중</span>':x.st==='soon'?`<span class="bd a">오픈 ${esc(dlabel(dd(x.open)))}</span>`:'<span class="bd">종료</span>'):'<span class="bd rf-o">참고</span>';
  const none=t=>`<p class="rf-mu">${own?t:x.hist?'없어요':'요약 준비 중'}</p>`;
  const ben=x.ben.length?`<ul class="rf-bl">${x.ben.map(b=>`<li>${esc(b.t)}${b.s?`<small>${esc(b.s)}</small>`:''}</li>`).join('')}</ul>`:none('등록된 혜택이 없어요');
  const ev=x.evs.length?`<div class="rf-evs">${x.evs.map(rf_evHTML).join('')}</div>`:none('등록된 이벤트가 없어요');
  const fl=[],fr=[];
  if(own){if(x.nMods!=null)fl.push('모듈 '+x.nMods+'개');if(x.nRows!=null)fl.push('취합 '+x.nRows+'건');
    if(staff&&x.refKey)fr.push(`<button type="button" class="lk r" data-a="rfRefDel" data-key="${esc(x.refKey)}">참고 해제</button>`);
    if(x.cur)fr.push('<span class="rf-cur">지금 보는 기획전</span>');else fr.push(`<button type="button" class="lk" data-a="rfCamp" data-id="${esc(x.id)}">이 기획전 열기</button>`)}
  else{if(staff&&x.edit)fr.push(`<button type="button" class="lk" data-a="rfRefEdit" data-key="${esc(x.key)}">편집</button>`,`<button type="button" class="lk r" data-a="rfRefDel" data-key="${esc(x.key)}">삭제</button>`)}
  const ft=fl.length||fr.length?`<div class="rf-hf"><span>${fl.join(' · ')}</span><span class="sp"></span>${fr.join('')}</div>`:'';
  const q=[x.name,x.sub,x.period,x.theme,own?'우리 기획전':'참고 기획전',...x.ben.map(b=>b.t+' '+b.s),...x.evs.map(e=>[e.name,e.period,e.how,e.prize,e.announce].join(' '))].join(' ').replace(/\s+/g,' ').toLowerCase();
  const url=String(x.url||'').trim();
  return `<article class="rf-hc ${own?'own st-'+x.st:'ref'}${x.cur?' cur':''}" data-t="${own?'own':'ref'}" data-q="${esc(q)}"><div class="rf-hh"><div class="rf-ht"><div class="rf-hb">${bd}${x.period?`<span>${esc(x.period)}</span>`:''}</div><h3>${esc(x.name)}</h3>${x.sub?`<p class="rf-sub">${esc(x.sub)}</p>`:''}</div>${okUrl(url)?`<a class="rf-open" href="${esc(url)}" target="_blank" rel="noopener">페이지 열기${RF_IC.out}</a>`:''}</div>${x.theme?`<p class="rf-theme">${esc(x.theme)}</p>`:''}<div class="rf-bx"><div><p class="rf-ct">혜택</p>${ben}</div><div><p class="rf-ct">이벤트</p>${ev}</div></div>${ft}</article>`}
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
