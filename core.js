/* core.js — 운영 사이트 공통
   상수 · 상태 · 권한(관리자/담당자/MD) · MD 노출 설정 · 화면 조각(칩 선택 · 서식 편집기) · 시트 · 저장 · 렌더 · 데이터 연결
   화면(view)은 각 v-*.js 파일이 VIEWS[route]에 등록하고, 동작은 ACT에 Object.assign으로 더함. */

/* ───────── 공통 상수 ───────── */
const css=t=>{const s=document.createElement('style');s.textContent=t;document.head.appendChild(s)};
const TEAMS=['브랜드전략팀','미디어콘텐츠팀','플랫폼전략팀','LUX·ACTV팀','글로벌패션팀','라이프스타일팀','더현대기프트팀'];
const TEAM_OLD={'럭스액티브팀':'LUX·ACTV팀','럭스·액티브팀':'LUX·ACTV팀','LUX·ACTIVE팀':'LUX·ACTV팀','LUXACTV팀':'LUX·ACTV팀'};
/* 예전 이름 · 띄어쓰기를 지금 팀 이름으로 맞춤 */
const teamN=t=>{const s=String(t||'').trim();return TEAM_OLD[s.replace(/\s/g,'')]||s};
const KINDS={
  head:{n:'제목만 (시간대 타이틀 등)'},kv:{n:'상단 KV · 인트로'},benefit:{n:'혜택 안내'},event:{n:'이벤트 배너 · 참여 안내'},eventline:{n:'이벤트 리마인드 배너'},
  look:{n:'브랜드 룩 (화보 + 상품 3개)',c:'look'},tabs:{n:'탭 상품 리스트',code:'CO_TP_CD_01',c:'product'},grid:{n:'2단 2.5열 상품',code:'CO_PD_GD_01',c:'product'},
  rank:{n:'랭킹 리스트',c:'product'},pick:{n:'대표 상품 대형 이미지',c:'pick'},bslide:{n:'1단 가로 배너 슬라이드',code:'CO_BN_CD_03',c:'banner'},
  banner:{n:'1단 가로 배너',code:'CO_BN_CD_03',c:'banner'},deal:{n:'원데이 특가 (날짜 아이콘 + 타임딜)',code:'CO_BN_IC_05 + DE_PD_CD_01',c:'deal'},
  live:{n:'라이브 배너',c:'live'},curation:{n:'중앙정렬 좌/우 스와이프 배너',code:'CO_BN_CD_09'},video:{n:'영상 배너 + 버튼형 배너',code:'CO_BN_CD_03 + CO_BN_TX_01'},
  reserve:{n:'예약 · 웨이팅'},outro:{n:'하단 마무리'}};
/* 칸 이름은 취합 엑셀 양식(모듈별 행사 취합)과 똑같이 */
const FP=[['brand','브랜드명'],['code','상품코드'],['name','상품명'],['promo','MD프로모션']];
const FIELDS={product:FP,look:[...FP,['img','이미지 업로드']],pick:[...FP,['img','이미지 업로드']],
  banner:[['title','행사명'],['cid','콘텐츠 ID'],['body','내용'],['period','행사기간'],['img','이미지 업로드']],
  deal:[['rank','순위','sel','1순위,2순위,3순위'],['brand','브랜드명'],['code','상품코드'],['name','상품명'],['price','판매가','num'],['deal','런치 딜 혜택가','num'],['qty','구매 가능 수량(개)','num']],
  live:[['brand','브랜드명'],['url','라이브 URL'],['copy','라이브 소구 문구'],['when','방송 일시'],['img','이미지 업로드']],
  excl:[['mdc','MD코드'],['mdn','MD코드명'],['bc','운영브랜드코드'],['brand','운영브랜드명'],['note','비고']],
  evt:[['title','이벤트명'],['body','내용 · 참여 조건'],['prize','경품 · 수량'],['period','기간']]};
const PROPS={
  kv:[['eyebrow','상단 문구'],['word','로고 옆 문구'],['period','기간 표기'],['title','인트로 제목','ta'],['desc','인트로 설명','ta']],
  benefit:[['eye','라벨'],['bars','혜택 바 · 한 줄에 하나 (문구 | 보조 문구)','lines'],['notes','꼭 읽어주세요 · 한 줄에 하나','lines']],
  event:[['eye','라벨'],['bn','배너 문구','ta'],['prize','경품 · 한 줄에 하나 (5만P | [ ]명)','lines'],['acc','안내 · 제목 줄 다음에 항목, 빈 줄로 구분','ta'],['btn','버튼 문구'],['link','이벤트 페이지 URL']],
  eventline:[['eye','라벨'],['line','배너 문구','ta'],['btn','버튼 문구'],['note','하단 안내'],['link','이벤트 페이지 URL']],
  tabs:[['swatch','컬러칩 (라벨 | 이름 | #색상)'],['wide','와이드 배너 자리 문구']],
  rank:[['src','하단 안내']],pick:[['tag','라벨']],banner:[['ph','배너 자리 문구']],live:[['ph','기본 소구 문구','ta']],
  curation:[['items','배너 · 한 줄에 하나 (제목 | 설명 | 이미지 URL | 링크)','lines'],['more','하단 배너 (제목 | 설명 | 이미지 URL | 링크)'],['btn','버튼 (문구 | 링크)']],
  video:[['url','영상 URL'],['thumb','썸네일 이미지 URL'],['btn','버튼 문구']],
  reserve:[['icons','대표 매장 · 한 줄에 하나 (매장 | 설명 | 이미지 URL | 링크)','lines'],['btns','버튼 링크 (예약 | 웨이팅)'],['subt','지점별 제목'],['wait','지점별 매장 · 한 줄에 하나 (지점: 구분 | 매장 | 이미지 URL | 링크)','lines'],['src','출처 안내']],
  outro:[['word','로고 옆 문구'],['lines','마무리 문구','ta'],['notice','하단 유의 문구']]};
const HEADS=[['chapter','시간대 타이틀'],['strip','시간대 소타이틀'],['sub','소제목'],['mhd','묶음 제목'],['center','가운데 제목'],['none','없음']];
/* 기본 진행 단계 · 오픈일 기준 일수 (e:'close' = 종료일) · md: MD에게 기본 공유
   MD 인터뷰 없이 12단계 (나머지 단계 날짜는 예전 틀과 같음) */
const STEP_TPL=[
  {n:'테마 컨펌',s:-34,e:-33},{n:'디자인 전달',s:-32,e:-31},{n:'디자인 모듈 협의',s:-27,e:-26},
  {n:'디자인 모듈 세팅',s:-21,e:-19},{n:'MD 취합 1차',s:-21,e:-17,md:1},{n:'MD 취합 2차',s:-14,e:-11,md:1},{n:'KV 제작',s:-14,e:-11},
  {n:'편성 신청',s:-12,e:-12},{n:'상품 세팅',s:-7,e:-5,md:1},{n:'검수',s:-5,e:-4},{n:'마감',s:-4,e:-4,md:1},{n:'기획전 운영',s:0,e:'close',md:1}];
/* 예전 기본 단계 (MD 인터뷰 포함 13단계) · 이 틀로 잡힌 기획전(1월 HiHi 2027! 등)은 단계를 다시 잡아도 이 틀을 그대로 씀 (cal.js cal_tpl) */
const STEP_TPL_OLD=[
  {n:'테마 컨펌',s:-34,e:-33},{n:'디자인 전달',s:-32,e:-31},{n:'MD 인터뷰',s:-28,e:-26,md:1},{n:'디자인 모듈 협의',s:-27,e:-26},
  {n:'디자인 모듈 세팅',s:-21,e:-19},{n:'MD 취합 1차',s:-21,e:-17,md:1},{n:'MD 취합 2차',s:-14,e:-11,md:1},{n:'KV 제작',s:-14,e:-11},
  {n:'편성 신청',s:-12,e:-12},{n:'상품 세팅',s:-7,e:-5,md:1},{n:'검수',s:-5,e:-4},{n:'마감',s:-4,e:-4,md:1},{n:'기획전 운영',s:0,e:'close',md:1}];
const DUE_N={md1:'MD 취합 1차 마감',slot:'편성 신청 마감',md2:'MD 취합 최종 마감',set:'담당자 세팅 마감',open:'기획전 오픈'};
const PSEUDO={
  _benefit:{id:'_benefit',name:'혜택 취합',collect:'excl',guide:'전관 적립(구매 금액대별 리워드)에서 제외할 브랜드와 브랜드 단독 혜택을 적어 주세요. 이미 제외된 코드는 다시 적지 않아도 돼요.',tabs:[{n:'적립 제외 브랜드',hint:'기존 제외 코드 외에 추가할 브랜드만'},{n:'브랜드 추가 혜택',hint:'중복 쿠폰 적용률 (15% / 10% / 5% / 적용 불가) 또는 단독 적립'}]},
  _event:{id:'_event',name:'팀 이벤트 제안',collect:'evt',guide:'기획전 기간에 진행하는 팀 · 브랜드 단독 이벤트를 적어 주세요.',tabs:[{n:'이벤트 제안'}]},
  _live:{id:'_live',name:'라이브',collect:'live',guide:'행사 기간 라이브 일정과 방송 중 혜택을 숫자로 구체적으로 적어 주세요.',tabs:[{n:'라이브'}]}};

/* 메뉴 · 화면 주소 (md:1 = MD에게만 보이는 메뉴) */
const NAV=[{k:'today',t:'투데이',ic:'today'},
  {g:'기획'},{k:'plan-camp',t:'캠페인 기획',ic:'plan'},{k:'plan-ref',t:'모듈 레퍼런스',ic:'ref'},{k:'plan-report',t:'메모',ic:'doc'},{k:'plan-history',t:'기획전 히스토리',ic:'archive'},
  {g:'취합'},{k:'collect-products',t:'상품',ic:'collect'},{k:'collect-benefit',t:'혜택',ic:'gift'},{k:'collect-live',t:'라이브',ic:'live'},{k:'collect-event',t:'이벤트',ic:'star'},{k:'collect-mine',t:'내 항목',ic:'me',md:1},
  {g:'운영'},{k:'slots',t:'편성',ic:'slots'},{k:'slots-ad',t:'광고',ic:'ad'},{k:'slots-da',t:'DA · 브랜드검색',s:'DA',ic:'da'}];
const ROUTES=NAV.filter(x=>x.k).map(x=>x.k).concat(['search']);
const OLDR={'plan-theme':'today',plan:'plan-camp','plan-mods':'plan-camp',collect:'collect-products'};
/* MD에게 보일 화면의 기본값 · 관리자가 '링크 공유'에서 화면마다 켜고 끔 */
const VIS_DEF={today:'on','plan-camp':'on','collect-products':'on','collect-benefit':'on','collect-live':'on','collect-event':'on','collect-mine':'on',search:'on'};
const VIEWS={},LIVE={},AFTER={};
const DESK=matchMedia('(min-width:900px)');
const sv=(d,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||1.6}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={today:sv('<path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/>'),
  plan:sv('<rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M10.5 18h3"/>'),
  info:sv('<path d="M5 6.5h14M5 12h14M5 17.5h9"/>'),
  archive:sv('<rect x="3.5" y="4.5" width="17" height="4" rx="1"/><path d="M5 8.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8.5M10 12.5h4"/>'),
  collect:sv('<path d="M9 3.5h6v3H9z"/><path d="M15 5h3.5v15.5h-13V5H9"/><path d="M9 11h6M9 15h4"/>'),
  slots:sv('<rect x="4" y="4.5" width="16" height="6" rx="1.8"/><rect x="4" y="13.5" width="9" height="6" rx="1.8"/><rect x="16" y="13.5" width="4" height="6" rx="1.8"/>'),
  ad:sv('<path d="M4 9.5v5h3l6 4V5.5l-6 4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M18.6 6.8a7 7 0 0 1 0 10.4"/>'),
  da:sv('<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><path d="M4 16.500l4.500-4.500 4 4 2.500-2.500 5 4.500"/><circle cx="15.500" cy="9.500" r="1.400"/>'),
  down:sv('<path d="M6 9l6 6 6-6"/>',2.2),updn:sv('<path d="M8 10l4-4 4 4M8 14l4 4 4-4"/>',2),check:sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>',2.6),plus:sv('<path d="M12 5v14M5 12h14"/>',2),more:sv('<path d="M5.5 12h.01M12 12h.01M18.5 12h.01"/>',2.8),minus:sv('<path d="M6.5 12h11"/>',2.8),x:sv('<path d="M6 6l12 12M18 6 6 18"/>',2),
  left:sv('<path d="M15 5l-7 7 7 7"/>',2.2),right:sv('<path d="M9 5l7 7-7 7"/>',2.2),
  eye:sv('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'),
  eyeOff:sv('<path d="M3 3l18 18M10.6 6.1c.5-.1.9-.1 1.4-.1 6 0 9.5 6 9.5 6a17 17 0 0 1-2.7 3.4M6.6 6.7C4 8.5 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.6 0 3-.4 4.2-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
  back:'<svg viewBox="0 0 13 21" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 2 2.5 10.5 11 19"/></svg>',
  cal:sv('<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>'),ref:sv('<rect x="4.5" y="4.5" width="6" height="6" rx="1.2"/><rect x="13.5" y="4.5" width="6" height="6" rx="1.2"/><rect x="4.5" y="13.5" width="6" height="6" rx="1.2"/><rect x="13.5" y="13.5" width="6" height="6" rx="1.2"/>'),doc:sv('<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M9.5 12h6M9.5 15.5h6"/>'),gift:sv('<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3.5 9h17M12 9v11M12 9c-2-4.5-6.5-4.2-6-1.6.3 1.6 6 1.6 6 1.6zm0 0c2-4.5 6.5-4.2 6-1.6-.3 1.6-6 1.6-6 1.6z"/>'),live:sv('<rect x="3.5" y="6" width="13" height="12" rx="2"/><path d="M16.5 10.5l4-2.5v8l-4-2.5"/>'),star:sv('<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>'),me:sv('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>'),
  gem:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5c.7 5.2 4.3 8.8 9.5 9.5-5.2.7-8.8 4.3-9.5 9.5-.7-5.2-4.3-8.8-9.5-9.5 5.2-.7 8.8-4.3 9.5-9.5z"/></svg>',
  pen:sv('<path d="M4.5 19.5l1-4.2L16 4.8a1.8 1.8 0 0 1 2.6 0l.6.6a1.8 1.8 0 0 1 0 2.6L8.7 18.5z"/><path d="M14 6.8l3.2 3.2"/>',1.8),
  chev:'<svg class="chev" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5 7.5 7.5 1.5 13.5"/></svg>'};

/* ───────── 상태 · 기본 도구 ───────── */
/* role: 실제 권한 · as: 관리자/담당자가 다른 화면으로 미리 볼 때 */
const S={route:'',q:'',back:'',samp:{},draft:null,db:null,uid:'',role:'md',as:'',ro:false,boot:true,slow:false,err:'',camps:[],cid:null,subId:undefined,mods:[],modX:[],rows:[],asks:[],talk:[],slots:[],got:{},view:null,pv:null,y:0,sel:{},cal:{},ui:{}};
const $=(s,r)=>(r||document).querySelector(s);
const LS={get(k,d){try{const v=localStorage.getItem('hihi.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('hihi.'+k,JSON.stringify(v))}catch(e){}}};
const clean=o=>JSON.parse(JSON.stringify(o));
const sleep=t=>new Promise(r=>setTimeout(r,t));
const nid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const WK='일월화수목금토';
const pd=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||''));return m?new Date(+m[1],m[2]-1,+m[3]):null};
const today0=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const tdy=()=>ymd(today0());
const addD=(s,n)=>{const d=pd(s);if(!d)return '';d.setDate(d.getDate()+n);return ymd(d)};
const md=s=>{const d=pd(s);return d?(d.getMonth()+1)+'.'+d.getDate()+' ('+WK[d.getDay()]+')':''};
const mdS=s=>{const d=pd(s);return d?(d.getMonth()+1)+'.'+d.getDate():''};
const dd=s=>{const d=pd(s);return d?Math.round((d-today0())/864e5):null};
const dlabel=n=>n==null?'':n===0?'오늘':n>0?'D-'+n:'D+'+(-n);
const tAgo=t=>{if(!t)return '';const s=(Date.now()-t)/1000;if(s<60)return '방금';if(s<3600)return Math.floor(s/60)+'분 전';if(s<86400)return Math.floor(s/3600)+'시간 전';const d=new Date(t);return (d.getMonth()+1)+'.'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const dateEy=()=>{const n=new Date();return `${n.getMonth()+1}월 ${n.getDate()}일 ${WK[n.getDay()]}요일`};

/* ───────── 권한 ─────────
   ROLE(): 지금 보고 있는 화면의 권한 (관리자가 MD 화면으로 보면 'md')
   A(): 관리자 또는 담당자 (기획 · 일정 · 피드백 답변 · 세팅) / ADM(): 관리자만 (링크 공유 · 취합 잠금 · 기획전 만들기)
   MDV(): MD 화면 / STAFF(): 실제 계정이 관리자 · 담당자인지 (보기 전환과 상관없이) */
const ROLE=()=>S.as||S.role;
const A=()=>ROLE()!=='md';
const ADM=()=>ROLE()==='admin';
const MDV=()=>ROLE()==='md';
const STAFF=()=>S.role!=='md';
const ROLE_N={admin:'관리자',manager:'담당자',md:'MD'};
const C=()=>S.camps.find(c=>c.id===S.cid)||null;
/* 작성자 정보: MD 화면과 관리자·담당자 화면을 따로 저장 (MD 화면 미리보기에서 입력해도 관리자 이름이 바뀌지 않게) */
const MEK=()=>A()?'meStaff':'me';
const ME=()=>{const m=LS.get(MEK(),null);return m&&m.team&&m.name?m:null};
/* 글쓴이 표시 · 관리자/담당자는 따로 입력하지 않아도 됨 */
const WHO=()=>{const me=ME();if(A())return {team:(me&&me.team)||'브랜드전략팀',name:(me&&me.name)||ROLE_N[ROLE()],adm:true};return me?{team:me.team,name:me.name,adm:false}:null};
const ct=m=>m?(m.collect||(KINDS[m.kind]||{}).c||null):null;
const sortedMods=()=>[...S.mods].sort((a,b)=>(a.ord||0)-(b.ord||0));
const modById=id=>PSEUDO[id]||S.mods.find(m=>m.id===id)||null;
const modTabs=m=>{const T=(m.tabs&&m.tabs.length?m.tabs:[{n:'전체'}]).map(t=>({...t}));S.rows.forEach(r=>{if(r.mod===m.id&&r.tab&&!T.find(t=>t.n===r.tab)&&!co_oldR(m,r))T.push({n:r.tab,hint:'지우거나 이름을 바꾼 탭의 항목이에요'})});return T};
const PF=window.PLATFORM||null;
const isMine=r=>{const me=ME();if(S.uid&&r.uid)return r.uid===S.uid;return !!(me&&r.team===me.team&&r.name===me.name)};
const canW=()=>!S.ro&&(A()||!(C()||{}).lock);
const canEditRow=r=>A()||(canW()&&isMine(r));
const isLate=()=>{const n=dd(((C()||{}).due||{}).md2);return n!=null&&n<0};
const fLabel=(k,key)=>key==='tab'?'탭':((FIELDS[k]||FP).find(x=>x[0]===key)||[0,key])[1];
const seenMap=()=>LS.get('seen',{});
/* 확인한 때를 적어 두는 열쇠 · 혜택 · 이벤트 · 라이브(_로 시작)는 기획전마다 따로 */
const seenK=(mod,tab,cid)=>(String(mod)[0]==='_'?(cid||S.cid)+':':'')+mod+(tab==null?'':'|'+tab);
const isNew=r=>{if(!A()||(r.edUid||r.uid)===S.uid||(r.src==='xlsx'&&!(r.chg&&r.chg.length)))return false;const s=seenMap();return (r.upd||r.at||0)>Math.max(...[seenK(r.mod,null,r.camp),seenK(r.mod,r.tab||'',r.camp),r.mod,r.mod+'|'+(r.tab||'')].map(k=>s[k]||0))};
/* 메뉴마다 확인 안 한 항목 수 (그 화면에서 확인할 수 있는 모듈만 · 삭제된 모듈의 항목은 세지 않음) */
const nwIds=k=>k==='collect-products'?co_mods().map(m=>m.id):k==='collect-benefit'?['_benefit']:k==='collect-event'?['_event']:k==='collect-live'?(l=>l.length?l:['_live'])(S.mods.filter(m=>m.kind==='live').map(m=>m.id)):[];
const unseen=k=>{if(!A())return 0;const ids=nwIds(k);return S.rows.filter(r=>ids.includes(r.mod)&&isNew(r)&&co_live(r)).length};
const fullFolder=m=>{const b=((C()||{}).folder||'').replace(/\\+$/,'');return m.folder?(b?b+'\\':'')+m.folder:b};
/* 구분 (취합 표 맨 앞 칸) · 직접 적은 값(sec)이 먼저, 없으면 화면의 시간대 · 시간이 없는 기획전은 구역 이름 */
const modInh=ms=>{let t='';const o={};ms.forEach(x=>{const h=x.head||{};if(h.time)t=h.time;else if(h.type==='chapter'&&h.label)t=h.label;o[x.id]=t});return o};
const secOf=ms=>{const o=modInh(ms);ms.forEach(m=>{if(m.sec!=null)o[m.id]=m.sec});return o};
const modSecs=()=>secOf(sortedMods());
const modTime=m=>modSecs()[m.id]||'';
const KI={kv:'KV',benefit:'혜택',event:'이벤트',eventline:'이벤트',outro:'끝'};
/* 아이콘 네모에는 시간(06:00)만 · 시간이 아니면 앞 세 글자만 (네모 밖으로 넘치지 않게) · 전체는 마우스를 올리면 보임 */
const modIcoTx=tm=>{const t=String(tm||'').trim();return (t.match(/\d{1,2}:\d{2}/)||[])[0]||[...t].slice(0,3).join('')||'추가'};
const modIco=(m,tm)=>KI[m.kind]?`<span class="ic l">${KI[m.kind]}</span>`:`<span class="ic l"${tm?` title="${esc(tm)}"`:''}>${esc(modIcoTx(tm))}</span>`;
const topicName=k=>k==='_notice'?'공지':k==='_benefit'?'혜택':k==='_event'?'이벤트':k==='_fb'?'피드백':(modById(k)||{}).name||'모듈';
/* 콘텐츠 ID → 더현대Hi 미리보기 주소 (오픈일 0시 기준) */
const cidUrl=(cid,open)=>{const k=String(cid||'').trim();if(!/^\d+$/.test(k))return '';const d=String(open||'').replace(/-/g,'');return 'https://hi.thehyundai.com/contents/'+k+(d.length===8?'?preview=true&baseDate='+d+'000000':'')};

/* ───────── MD에게 보일 화면 (링크 공유에서 켜고 끔) ───────── */
function visOf(k,c){c=c||C()||{};const v=(c.vis||{})[k];return v&&v.m?v:{m:VIS_DEF[k]||'off',f:'',t:''}}
function visOn(k,c){const v=visOf(k,c);if(v.m==='on')return true;if(v.m!=='range')return false;const t=tdy();return (!v.f||v.f<=t)&&(!v.t||t<=v.t)}
/* 이 메뉴를 지금 화면에서 볼 수 있는지 */
function navOK(x){if(!x||!x.k)return false;if(x.md)return MDV();if(A())return true;return visOn(x.k)}
function routeOK(r){if(r==='search')return true;const x=NAV.find(n=>n.k===r);return navOK(x)}
/* 켜고 끌 수 있는 화면 · 테마 기본 정보는 투데이 안의 칸 */
const shareL=()=>NAV.filter(x=>x.k&&!x.md).flatMap(x=>x.k==='today'?[x,{k:'plan-theme',t:'테마 기본 정보',ic:'info',in:'today'}]:[x]);

/* ───────── 화면 조각 ───────── */
const lt=(t,ey,right)=>`<header class="lt"><p class="ey">${ey}</p><div class="lt-r"><h1>${esc(t)}</h1><div class="lt-x">${right||''}</div></div></header>`;
/* 페이지 머리 */
const campB=()=>DESK.matches||S.camps.length<2&&!ADM()?'':`<button type="button" class="ey-c" data-a="camps" aria-label="기획전 바꾸기"><span>${esc((C()||{}).name||'기획전')}</span>${IC.updn}</button>`;
const head=(t,right,ey)=>lt(t,ey!=null?ey:campB()||esc((C()||{}).name||''),right||'');
const sh=(t,r,first)=>`<div class="sh${first?' first':''}"><h2>${t}</h2>${r||''}</div>`;
const fi=(n,l,v,t,ph)=>`<label class="fl"><span>${esc(l)}</span><input name="${n}" value="${esc(v==null?'':v)}" type="${t||'text'}"${t==='number'?' inputmode="numeric"':t==='date'?' max="2099-12-31"':''}${ph?` placeholder="${esc(ph)}"`:''}></label>`;
const fta=(n,l,v,cls)=>`<label class="fl"><span>${esc(l)}</span><textarea name="${n}" class="${cls||''}">${esc(v==null?'':v)}</textarea></label>`;
const fse=(n,l,v,opts)=>`<label class="fl"><span>${esc(l)}</span><select name="${n}">${opts.map(o=>{const[a,b]=Array.isArray(o)?o:[o,o];return `<option value="${esc(a)}"${String(a)===String(v)?' selected':''}>${esc(b)}</option>`}).join('')}</select></label>`;
const fox=(n,l,v)=>`<div class="row2"><span>${esc(l)}</span><div class="ox" role="radiogroup" aria-label="${esc(l)}">${['O','X'].map(x=>`<label><input type="radio" name="${n}" value="${x}"${v===x?' checked':''}><span>${x==='O'?'있음':'없음'}</span></label>`).join('')}</div></div>`;
const fsw=(n,l,v)=>`<div class="row2"><span>${esc(l)}</span><label class="sw"><input type="checkbox" name="${n}"${v?' checked':''} aria-label="${esc(l)}"><i></i></label></div>`;
const grp=(inner,t,f)=>`${t?`<p class="gt">${esc(t)}</p>`:''}<div class="grp">${inner}</div>${f?`<p class="gf">${esc(f)}</p>`:''}`;

/* 칩 선택 (누르면 바로 선택) · chips(이름, 보기, 값, {multi, other, ph})
   other:true 면 끝에 '기타'가 붙고, 기타를 고를 때만 직접 입력 칸이 열림 · 값은 chipVal(formVals 결과, 이름)으로 읽음 */
function chips(name,opts,val,o){o=o||{};const list=opts.map(x=>Array.isArray(x)?x:[x,x]),known=list.map(x=>x[0]);
  let vals=o.multi?(Array.isArray(val)?val:String(val||'').split(',')).map(s=>String(s).trim()).filter(Boolean):[String(val==null?'':val)];
  const etc=o.other?vals.filter(v=>v&&!known.includes(v)):[];vals=vals.filter(v=>known.includes(v));
  const hv=[...vals,...(etc.length?['__etc']:[])].join(',');
  return `<div class="cpk" data-name="${esc(name)}"${o.multi?' data-multi="1"':''}>${list.map(([v,l])=>`<button type="button" class="cpo${vals.includes(v)?' on':''}" data-a="cpk" data-v="${esc(v)}" aria-pressed="${vals.includes(v)}">${esc(l)}</button>`).join('')}${o.other?`<button type="button" class="cpo${etc.length?' on':''}" data-a="cpk" data-v="__etc" aria-pressed="${!!etc.length}">기타</button>`:''}<input type="hidden" name="${esc(name)}" value="${esc(hv)}">${o.other?`<input class="cpe" name="${esc(name)}_etc" placeholder="${esc(o.ph||'직접 입력')}" value="${esc(etc.join(', '))}"${etc.length?'':' hidden'}>`:''}</div>`}
function chipVal(v,name,multi){const raw=String(v[name]||''),etc=String(v[name+'_etc']||'').trim();
  const a=raw.split(',').map(s=>s.trim()).filter(Boolean).flatMap(x=>x==='__etc'?etc.split(',').map(s=>s.trim()).filter(Boolean):[x]);
  return multi?a:(a[0]||'')}

/* ───────── 서식 편집기 (바로 편집 · 자동 저장) ─────────
   rte(key, html, {ro, ph, min}) → HTML 문자열. 저장은 RTE[key]=async html=>{...} 로 등록 (입력 후 0.8초 · 포커스가 빠질 때 저장)
   서식: 굵게 · 기울임 · 밑줄 · 취소선 · 형광펜 · 글자색 · 글자 크기(소/중/대) · 목록 · 번호 목록 · 표 · 속성 행(좌 회색 / 우 검정) · 링크 · 서식 지우기 · 되돌리기 */
const RTE={};
const RTE_COLORS=[['#111111','검정'],['#8E8E93','회색'],['#E8141E','빨강'],['#E0731A','주황'],['#1F8A4C','초록'],['#0A66D8','파랑'],['#7B3FE4','보라']];
const RTE_HL=[['#FFF3A3','노랑'],['#DDF1F2','민트'],['#FFE0E3','분홍'],['#E8E3FF','연보라']];
const rb=(c,l,ic,x)=>`<button type="button" class="rb" data-rc="${c}"${x?` data-x="${esc(x)}"`:''} title="${esc(l)}" aria-label="${esc(l)}">${ic}</button>`;
const RTE_TB=()=>`<div class="rte-tb" role="toolbar" aria-label="서식">`+
  rb('bold','굵게','<b>B</b>')+rb('italic','기울임','<i style="font-family:Georgia,serif">I</i>')+rb('underline','밑줄','<u>U</u>')+rb('strikeThrough','취소선','<s>S</s>')+'<i class="rs"></i>'+
  `<span class="rpop"><button type="button" class="rb" data-rc="pop" title="형광펜" aria-label="형광펜">${sv('<path d="M5 19h14"/><path d="M8 15l-1.5 3 3-1.5L18 8a1.4 1.4 0 0 0-2-2z"/>')}</button><span class="rpp">${RTE_HL.map(([c,l])=>`<button type="button" class="rsw" data-rc="hilite" data-x="${c}" title="${l}" style="background:${c}"></button>`).join('')}<button type="button" class="rsw none" data-rc="hilite" data-x="transparent" title="형광펜 지우기"></button></span></span>`+
  `<span class="rpop"><button type="button" class="rb" data-rc="pop" title="글자색" aria-label="글자색"><b style="border-bottom:3px solid #E8141E;line-height:1">가</b></button><span class="rpp">${RTE_COLORS.map(([c,l])=>`<button type="button" class="rsw" data-rc="color" data-x="${c}" title="${l}" style="background:${c}"></button>`).join('')}</span></span>`+'<i class="rs"></i>'+
  rb('size','작게','<small>소</small>','s')+rb('size','보통','중','m')+rb('size','크게','<b style="font-size:15px">대</b>','l')+'<i class="rs"></i>'+
  rb('insertUnorderedList','목록',sv('<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.5" cy="6.5" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="17.5" r="1" fill="currentColor"/>'))+
  rb('insertOrderedList','번호 목록',sv('<path d="M10 6.5h10M10 12h10M10 17.5h10M4 5.5l1.5-1v4M3.5 11.2c.4-.6 2.3-.8 2 .5-.2.8-2 1.6-2 2.3h2.3M3.6 16.2c.6-.5 2.2-.4 2 .6-.1.5-.7.6-1 .7.5 0 1.3.3 1.1 1-.2.8-1.7.8-2.2.3"/>'))+'<i class="rs"></i>'+
  rb('kv','속성 행 (좌 회색 · 우 검정)',sv('<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M9.5 5v14M3.5 12h17"/>'))+
  rb('table','표 넣기',sv('<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 10h17M3.5 14.5h17M9 5v14M15 5v14"/>'))+
  `<span class="rtbl">${rb('rowAdd','행 추가','행+')}${rb('colAdd','열 추가','열+')}${rb('rowDel','행 삭제','행−')}</span>`+'<i class="rs"></i>'+
  rb('link','링크',sv('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'))+
  rb('removeFormat','서식 지우기',sv('<path d="M6 5h12M12 5l-3 14M5 19l14-14"/>'))+'<i class="rs"></i>'+
  rb('undo','되돌리기',sv('<path d="M9 7 4.5 11.5 9 16"/><path d="M5 11.5h9a5 5 0 0 1 0 10h-2"/>'))+rb('redo','다시 하기',sv('<path d="M15 7l4.5 4.5L15 16"/><path d="M19 11.5h-9a5 5 0 0 0 0 10h2"/>'))+
  `<span class="rte-st" aria-live="polite"></span></div>`;
function rte(key,html,o){o=o||{};const ro=!!o.ro||S.ro;
  return `<div class="rte${ro?' ro':o.bad?' dirty':''}" data-rte="${esc(key)}">${ro?'':RTE_TB()}<div class="rte-ed" ${ro?'':'contenteditable="true" spellcheck="false"'} data-ph="${esc(o.ph||'내용을 적어 주세요')}" style="${o.min?'min-height:'+o.min+'px':''}">${ro?rteCut(sanitize(html)):sanitize(html)}</div></div>`}
/* 보기 상태: 글 끝의 빈 줄은 보이지 않게 */
const rteCut=h=>h.replace(/(?:\s|<br\s*\/?>|<(p|div)>(?:\s|&nbsp;|<br\s*\/?>)*<\/\1>)+$/i,'');
const KV_ROW='<tr><td class="k">항목</td><td class="v"><br></td></tr>';
const kvTable=rows=>`<table class="kv"><tbody>${rows.map(([k,v])=>`<tr><td class="k">${esc(k)}</td><td class="v">${v||'<br>'}</td></tr>`).join('')}</tbody></table>`;

/* 워드에서 붙여 넣은 글머리표 · 번호 문단 → 목록 (글머리표가 글자 'l'로 남지 않게) */
function rteWord(h){if(!/mso-list/i.test(h))return h;const t=document.createElement('template');t.innerHTML=h;let ul=null;
  t.content.querySelectorAll('p,h1,h2,h3,h4,h5,h6').forEach(p=>{if(!/mso-list:\s*l\d/i.test(p.getAttribute('style')||''))return;
    const ig=[...p.querySelectorAll('[style]')].find(x=>/mso-list:\s*ignore/i.test(x.getAttribute('style'))),mk=ig?ig.textContent.replace(/\s/g,''):'';if(ig)ig.remove();
    const tag=/^\(?(\d{1,3}|[a-z]|[ivx]+|[가-힣])[.)]$/i.test(mk)?'OL':'UL',li=document.createElement('li');while(p.firstChild)li.appendChild(p.firstChild);
    let pv=p.previousSibling;while(pv&&(pv.nodeType===8||pv.nodeType===3&&!pv.data.trim()))pv=pv.previousSibling;
    if(!ul||pv!==ul||ul.tagName!==tag){ul=document.createElement(tag);p.before(ul)}ul.appendChild(li);p.remove()});
  return t.innerHTML}
const rtePaste=h=>sanitize(rteWord(h.replace(/<!--(?:Start|End)Fragment-->/g,'')));
/* 붙여넣기 · 저장 전에 거르는 HTML (허용한 태그 · 속성 · 스타일만 남김) */
const SAFE_TAGS=new Set(['P','DIV','BR','B','STRONG','I','EM','U','S','STRIKE','DEL','MARK','SPAN','UL','OL','LI','TABLE','THEAD','TBODY','TR','TH','TD','A','H1','H2','H3','H4','BLOCKQUOTE','HR','SUB','SUP','SMALL']);
const DROP_TAGS=new Set(['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','LINK','META','TITLE','NOSCRIPT','TEMPLATE','svg','SVG','IMG','VIDEO','AUDIO','FORM','INPUT','BUTTON','SELECT','TEXTAREA']);
const SAFE_CSS=['color','background-color','font-size','font-weight','font-style','text-decoration','text-decoration-line','text-align'];
const SAFE_CLS=new Set(['kv','k','v','sz-s','sz-m','sz-l','hl']);
function sanitize(html){const t=document.createElement('template');t.innerHTML=String(html||'');
  const fix=el=>{[...el.childNodes].forEach(n=>{
    if(n.nodeType===8){n.remove();return}
    if(n.nodeType!==1)return;
    if(DROP_TAGS.has(n.tagName)){n.remove();return}
    fix(n);
    if(n.tagName==='FONT'){const s=document.createElement('span');if(n.getAttribute('color'))s.style.color=n.getAttribute('color');while(n.firstChild)s.appendChild(n.firstChild);n.replaceWith(s);return}
    if(!SAFE_TAGS.has(n.tagName)){const f=document.createDocumentFragment();while(n.firstChild)f.appendChild(n.firstChild);n.replaceWith(f);return}
    [...n.attributes].forEach(a=>{const k=a.name.toLowerCase();
      if(k==='style'){const keep=[];SAFE_CSS.forEach(p=>{const v=n.style.getPropertyValue(p);if(v&&!/url\(|expression|javascript/i.test(v))keep.push(p+':'+v)});if(keep.length)n.setAttribute('style',keep.join(';'));else n.removeAttribute('style');return}
      if(k==='class'){const cs=a.value.split(/\s+/).filter(x=>SAFE_CLS.has(x));if(cs.length)n.setAttribute('class',cs.join(' '));else n.removeAttribute('class');return}
      if(k==='href'&&n.tagName==='A'){if(!/^(https?:|mailto:)/i.test(a.value.trim()))n.removeAttribute('href');else{n.setAttribute('target','_blank');n.setAttribute('rel','noopener')}return}
      if((k==='colspan'||k==='rowspan')&&/^\d{1,2}$/.test(a.value))return;
      if(k==='target'||k==='rel')return;
      n.removeAttribute(a.name)})})};
  fix(t.content);return t.innerHTML.trim()}
/* 글자만 뽑음 · 문단 · 목록 · 표의 줄마다 줄바꿈, 표의 칸 사이는 탭 */
const htmlText=h=>{const d=document.createElement('div');d.innerHTML=sanitize(h);const tx=n=>{let o='';const nl=()=>{if(o&&!o.endsWith('\n'))o+='\n'};
  n.childNodes.forEach(x=>{if(x.nodeType===3){o+=x.data;return}if(x.nodeType!==1)return;const t=x.tagName;if(t==='BR'){o+='\n';return}
    if(t==='TR'){nl();o+=[...x.cells].map(c=>tx(c).trim().replace(/\s*\n\s*/g,' ')).join('\t')+'\n';return}
    if(/^(P|DIV|LI|UL|OL|H\d|TABLE|THEAD|TBODY|BLOCKQUOTE|PRE)$/.test(t)){nl();o+=tx(x);nl()}else o+=tx(x)});return o};
  return tx(d).replace(/\n{3,}/g,'\n\n').trim()};

/* ───────── 수정 버튼 ─────────
   처음에는 모두 보기 상태 · 수정을 눌러야 그 칸만 고칠 수 있음 · 한 번에 한 곳만 · 어디서나 같은 '수정' ↔ '완료' 글자 버튼 (.ed-b)
   (취합 표는 예외 · 누르지 않아도 바로 적고 자동 저장)
   edOn(k): 지금 k를 고치는 중인지 / edBtn(k): 수정 ↔ 완료 버튼
   edEnd(): 기다리던 저장을 모두 보내고 보기 상태로 (저장 안 된 게 남으면 그대로 고치는 중) · ED_END에 화면별 마무리를 등록 */
const ED_END=[];
/* 칸에 커서가 있어 화면을 다시 그리지 않는 동안, 다른 사람이 고친 칸만 바꿔 보여 주는 함수 (화면별로 등록) */
const FRESH=[];
/* 커서 자리를 지키면서 칸의 글을 바꿈 (날짜 칸은 적는 중이면 그대로 둠) */
function fillEl(el,v){if(el.value===v)return;const on=document.activeElement===el;if(on&&el.type==='date')return;const n=el.value.length,s=on&&el.selectionStart,e=on&&el.selectionEnd;el.value=v;
  if(on&&s!=null&&el.setSelectionRange)try{s===n?el.setSelectionRange(v.length,v.length):el.setSelectionRange(s,e)}catch(x){}
  if(el.tagName==='TEXTAREA')taFit(el)}
const edOn=k=>!S.ro&&S.ui.ed===k;
const edBtn=(k,t)=>S.ro?'':edOn(k)?`<button type="button" class="ed-b on" data-a="edTg" data-k="${esc(k)}">완료</button>`:`<button type="button" class="ed-b" data-a="edTg" data-k="${esc(k)}">${t||'수정'}</button>`;
/* 자동 저장 표시 · svHTML(): 표시 자리 / svStat(글자): 지금 상태 */
let SV='';
const svTx=()=>SV||'자동 저장';
const svHTML=()=>`<span class="sv-st${/못/.test(SV)?' r':''}" aria-live="polite">${svTx()}</span>`;
function svStat(t){SV=t;document.querySelectorAll('.sv-st').forEach(e=>{e.textContent=svTx();e.classList.toggle('r',/못/.test(t))})}
/* 여러 줄 칸 높이를 글 길이에 맞춤 (field-sizing을 모르는 브라우저에서만) */
const FSZ=!!(window.CSS&&CSS.supports&&CSS.supports('field-sizing','content'));
/* 날짜 칸이 비었는지 모양으로 알 수 있게 (index.html의 [value=""]) */
document.addEventListener('input',e=>{const t=e.target;if(t&&t.type==='date')t.setAttribute('value',t.value)},true);
/* 줄바꿈 없는 칸에 붙여 넣은 여러 줄은 띄어서 이음 · u 링크 · 경로: 꺾인 주소와 경로는 그대로 잇고, 다음 줄이 설명(PC/MO · 1/4~1/10)이나 다른 주소면 띄어 씀 */
const ln1=(t,u)=>!u?t.replace(/\n+/g,' '):t.split('\n').reduce((a,l)=>{const s=l.trim(),b=a.trimEnd(),nw=/^(https?:|www\.|\\\\|[A-Za-z]:\\)/.test(s)||/\/\/[^/]+\//.test(b)&&/^[\w-]+(\.[\w-]+)+(\/|$)/.test(s);return !s?a:!b?l:!nw&&s.includes('\\')?a+l:b+(!nw&&/^[!-~]+$/.test(s)&&(/[/?&=%#]$/.test(b)||/^[/?&=%#]|\w=|\?\w|%[0-9A-Fa-f]{2}/.test(s)||s.includes('/')&&!/\d{4}$/.test(b)&&!/^(\d{1,2}\/\d|PC\b|MO\b)/i.test(s))?'':' ')+s},'');
/* 창만 떠남 · 다른 창이나 탭에 다녀올 때도 focusout이 오지만 커서는 그 칸에 그대로라, 저장만 하고 적던 글은 정리하거나 되돌리지 않음 */
const isAway=t=>t===document.activeElement;
const taFit=t=>{if(FSZ||!t)return;t.style.height='auto';t.style.height=(t.scrollHeight+2)+'px'};
/* 작은 목록 창 (맥 팝업 메뉴) · popM(누른 버튼, [{t 글자, on 지금 값, red 빨간 글자, f 동작}]) */
let PM=null;
function popX(){if(!PM)return;const m=PM;PM=null;m.remove()}
function popM(a,xs){const was=PM&&PM._a===a;popX();if(was)return;const m=document.createElement('div');m.className='pm';m.setAttribute('role','menu');m._a=a;const tick=xs.some(x=>x&&x.on!=null);
  xs.filter(Boolean).forEach(x=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','menuitem');if(x.red)b.className='r';b.innerHTML=(tick?`<i>${x.on?IC.check:''}</i>`:'')+`<span>${esc(x.t)}</span>`;b.addEventListener('click',e=>{e.stopPropagation();popX();x.f()});m.appendChild(b)});
  document.body.appendChild(m);PM=m;
  /* 화면 확대(zoom)와 상관없이 버튼 바로 아래에 · 아래가 좁으면 위에 · 오른쪽으로 넘치면 왼쪽으로 */
  const r=a.getBoundingClientRect(),q=m.getBoundingClientRect(),k=q.width/m.offsetWidth||1,vh=window.innerHeight,vw=document.documentElement.getBoundingClientRect().width||window.innerWidth;
  const x=Math.max(8,Math.min(r.left,vw-q.width-12)),y=r.bottom+6+q.height>vh-8&&r.top-6-q.height>8?r.top-6-q.height:r.bottom+6;
  m.style.left=m.offsetLeft+(x-q.left)/k+'px';m.style.top=m.offsetTop+(y-q.top)/k+'px';m.classList.add('in');
  m.tabIndex=-1;const f=[...m.children].find((b,i)=>xs.filter(Boolean)[i].on)||(a.matches(':focus-visible')?m.firstChild:m);f.focus({preventScroll:true})}
document.addEventListener('mousedown',e=>{if(PM&&!PM.contains(e.target)&&!(PM._a&&PM._a.contains(e.target)))popX()},true);
document.addEventListener('keydown',e=>{if(!PM)return;const xs=[...PM.children],i=xs.indexOf(document.activeElement);
  if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();e.stopPropagation();const a=PM._a;popX();if(a&&a.isConnected)a.focus()}
  else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=xs[(i+(e.key==='ArrowDown'?1:i<0?0:-1)+xs.length)%xs.length];if(n)n.focus()}},true);
window.addEventListener('scroll',()=>popX(),{passive:true});window.addEventListener('resize',()=>popX());window.addEventListener('hashchange',()=>popX());
async function edEnd(){const a=document.activeElement;if(a&&a!==document.body&&a.closest&&a.closest('#app'))a.blur();
  if(typeof th_fn==='object')Object.keys(th_fn).forEach(th_now);
  /* 글 저장이 끝날 때까지 기다림 · 실패하면 닫지 않고 쓰던 글을 그대로 둠 (연결이 끊기면 6초까지만) */
  let late=0;const cap=p=>Promise.race([p,sleep(late?300:6000).then(()=>{late=1;return []})]);
  document.querySelectorAll('#app .rte.dirty').forEach(rteFlush);const rs=await cap(Promise.all([...WP]));
  if(rs.includes(false)||document.querySelector('#app .rte.dirty')){const ed=document.querySelector('#app .rte-ed[contenteditable="true"]');if(ed){ed.closest('.rte').classList.add('dirty');ed.focus()}return false}
  for(const f of ED_END)if((await cap(Promise.resolve(f())))===false)return false;
  S.ui.ed='';if(late)lateMsg();return true}
/* 연결이 느려 완료한 뒤에도 저장이 안 끝났을 때 */
let lateT=0;
function lateMsg(){const bz=()=>WP.size||SVS.some(x=>x.busy());if(!bz())return;toast('아직 저장 중이에요. 이 창을 닫지 말아 주세요');clearInterval(lateT);lateT=setInterval(()=>{if(!bz()){clearInterval(lateT);toast('저장했어요')}},400)}

/* 빠르게 두 번 누르기: 화면이 바뀐 바로 뒤의 두 번째 누름은 어디에 떨어져도 무시 (막 열린 창이나 펼친 칸에 있던 단추가 눌리지 않게)
   첫 번째 누름부터 바뀐 화면에서 했으면 무시하지 않음 (막 펼친 칸의 낱말을 두 번 눌러 고를 때)
   db1() = 화면이 바뀜 · 창 열기와 닫기, 메뉴 · 기획전 · 모듈 열고 닫기 · 수정 바꾸기(render), 목록 펼치기에서 부름 */
let dbT=0,dnT=0;const db1=()=>{dbT=Date.now()};
['mousedown','click'].forEach(n=>document.addEventListener(n,e=>{if(n==='mousedown'&&e.detail===1)dnT=Date.now();if(e.detail>1&&dnT<=dbT&&Date.now()-dbT<600){e.preventDefault();e.stopImmediatePropagation()}},true));

/* 글을 쓰다가 버튼 · 메뉴를 누를 때 커서가 먼저 빠져 화면이 다시 그려지면 클릭이 사라지므로 막고, 클릭 직전에 커서를 뺌
   (완료 · 수정은 edEnd에서 직접 처리) */
const CLK='[data-a],#sdNav a,#tb a,#app .seg a,#app .ad-im label';
document.addEventListener('mousedown',e=>{const t=e.target;if(!t.closest)return;if(t.closest('.ed-b')){e.preventDefault();return}if(editing()&&!t.closest('input,textarea,select,[contenteditable="true"]')&&t.closest(CLK))e.preventDefault()});
document.addEventListener('click',e=>{if(!editing())return;const b=e.target.closest&&!e.target.closest('input,textarea,select,[contenteditable="true"]')&&e.target.closest(CLK);if(b&&b.dataset.a!=='edTg')document.activeElement.blur()},true);

/* 지금 보고 있는 메뉴를 다시 누르면: 모듈을 열어 둔 상태면 목록으로, 아니면 맨 위로 */
/* 빠르게 두 번 눌러도 한 번만: 켜고 끄는 단추(켜졌다 바로 꺼지지 않게) · 지우기(다음 줄까지 지우지 않게) · 수정/완료(열렸다 바로 닫히지 않게) · 새 메모 */
document.addEventListener('click',e=>{if(e.detail>1&&e.target.closest&&e.target.closest('[data-a][aria-pressed],[data-a=calDone],[data-a=adSubDel],[data-a=daDel],[data-a=daAdd],[data-a=adUse],[data-a=coDel],[data-a=coLnDel],[data-a=cfTabDel],[data-a=cfDel],[data-a=edTg],[data-a=cfEdit],[data-a=cfBack],[data-a=pcAskOk],[data-a=pcAskNo],[data-a=th_new]')){e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('#sdNav a,#tb a');if(!a||a.getAttribute('href')!==location.hash||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const r=location.hash.slice(1);if(r!==S.route&&routeOK(r)){go(r);return}if(S.route==='collect-products'&&co_cur())co_back0();else window.scrollTo({top:0,behavior:'smooth'})});

const rteSave={};
function rteStatus(box,t){const s=box&&box.querySelector('.rte-st');if(s)s.textContent=t;svStat(t==='수정 중'?'저장 중':t)}
async function rteFlush(box){if(!box)return;const key=box.dataset.rte,ed=box.querySelector('.rte-ed');clearTimeout(rteSave[key]);delete rteSave[key];
  if(!box.classList.contains('dirty')||!RTE[key])return;box.classList.remove('dirty');rteStatus(box,'저장 중');
  const ok=await RTE[key](sanitize(ed.innerHTML));rteStatus(box,ok===false?'저장하지 못했어요':'저장됨');if(ok===false)box.classList.add('dirty')}
/* 행 · 열 단추로 바꾼 표 모양은 브라우저의 되돌리기에 잡히지 않아 따로 기억 → ↶ ↷ · Ctrl+Z로 되돌림 (그 뒤에 쓴 글이 있으면 글부터) */
const rteUn=new WeakMap(),rteNz=ed=>th_eStrip(ed.innerHTML).replace(/(<p><br><\/p>)+$/,'');
function rteStep(ed,f){const b=ed.innerHTML;f();const a=rteNz(ed);let u=rteUn.get(ed);if(!u)rteUn.set(ed,u={b:[],r:[]});u.b.push({b,a});u.r=[]}
function rteBack(ed,re){const u=rteUn.get(ed),xs=u?re?u.r:u.b:[],x=xs[xs.length-1];if(!x||rteNz(ed)!==(re?x.b1:x.a))return false;xs.pop();
  if(re){ed.innerHTML=x.a1;u.b.push(x)}else{x.a1=ed.innerHTML;ed.innerHTML=x.b;x.b1=rteNz(ed);u.r.push(x)}
  const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);return true}
function rteCmd(box,c,x){const ed=box.querySelector('.rte-ed');ed.focus();
  const sel=getSelection(),inEd=sel.rangeCount&&ed.contains(sel.anchorNode);
  const cell=()=>{const n=sel.anchorNode&&(sel.anchorNode.nodeType===1?sel.anchorNode:sel.anchorNode.parentNode);return n&&n.closest&&n.closest('td,th')};
  try{document.execCommand('styleWithCSS',false,true)}catch(e){}
  if(c==='color')document.execCommand('foreColor',false,x);
  else if(c==='hilite')document.execCommand('hiliteColor',false,x);
  else if(c==='size'){document.execCommand('styleWithCSS',false,false);document.execCommand('fontSize',false,'7');ed.querySelectorAll('font[size="7"]').forEach(f=>{const s=document.createElement('span');s.style.fontSize=x==='s'?'12px':x==='l'?'19px':'14.5px';if(x==='l')s.style.fontWeight='700';while(f.firstChild)s.appendChild(f.firstChild);f.replaceWith(s)})}
  /* 표 · 속성 행을 새로 넣으면 커서는 그 표 첫 칸으로 (첫 칸 글자를 골라 둬서 바로 덮어 쓰게) */
  else if(c==='table'||c==='kv'&&!(inEd&&cell()&&cell().closest('table.kv'))){
    document.execCommand('insertHTML',false,(c==='table'?'<table data-rtenew><tbody><tr><th>제목</th><th>제목</th><th>제목</th></tr><tr><td><br></td><td><br></td><td><br></td></tr><tr><td><br></td><td><br></td><td><br></td></tr></tbody></table>':`<table class="kv" data-rtenew><tbody>${KV_ROW}</tbody></table>`)+'<p><br></p>');
    const nt=ed.querySelector('table[data-rtenew]');if(nt){nt.removeAttribute('data-rtenew');const f=nt.rows[0]&&nt.rows[0].cells[0];if(f){const r=document.createRange();r.selectNodeContents(f);sel.removeAllRanges();sel.addRange(r)}}}
  else if(c==='kv'){const tr=cell().closest('tr'),nr=document.createElement('tr');nr.innerHTML='<td class="k">항목</td><td class="v"><br></td>';rteStep(ed,()=>tr.after(nr));const r=document.createRange();r.selectNodeContents(nr.firstChild);sel.removeAllRanges();sel.addRange(r)}
  else if(c==='rowAdd'||c==='rowDel'||c==='colAdd'){const td=inEd&&cell();if(!td){toast('표 안을 먼저 눌러 주세요');return}const tr=td.closest('tr'),tb=td.closest('table');
    if(c==='colAdd'&&tb.classList.contains('kv')){toast('속성 행은 두 칸으로 써요');return}
    rteStep(ed,()=>{
    if(c==='rowAdd'){const nr=tr.cloneNode(true);[...nr.cells].forEach(x=>{x.innerHTML=x.classList.contains('k')?'항목':'<br>';if(x.tagName==='TH'&&!tb.classList.contains('kv')){const d=document.createElement('td');d.innerHTML='<br>';x.replaceWith(d)}});tr.after(nr)}
    else if(c==='rowDel'){const one=tb.rows.length<=1,el=one?tb:tr,up=el.parentNode,nx=el.nextSibling;el.remove();
      /* 지운 행을 바로 되살림 (그 사이 다른 칸에 쓴 글은 그대로) */
      toast('행을 지웠어요',{t:'되돌리기',f:()=>{if(!ed.isConnected||!up.isConnected){toast('되돌리지 못했어요. 수정을 누르고 다시 적어 주세요');return}up.insertBefore(el,nx&&nx.parentNode===up?nx:null);rteDirty(box)}})}
    else{const i=td.cellIndex;[...tb.rows].forEach(r=>{const o=r.cells[i],n=document.createElement(o.tagName);n.innerHTML=o.tagName==='TH'?'제목':'<br>';o.after(n)})}})}
  else if(c==='link'){const u=prompt('링크 주소 (https://...)','https://');if(u&&/^https?:\/\//.test(u))document.execCommand('createLink',false,u)}
  else if((c==='undo'||c==='redo')&&rteBack(ed,c==='redo')){}
  else document.execCommand(c,false,null);
  box.classList.add('dirty');rteDirty(box)}
function rteDirty(box){const key=box.dataset.rte;box.classList.add('dirty');rteStatus(box,'수정 중');clearTimeout(rteSave[key]);rteSave[key]=setTimeout(()=>rteFlush(box),800)}
document.addEventListener('mousedown',e=>{const b=e.target.closest('.rte-tb button');if(!b)return;e.preventDefault();
  /* 표 · 속성 행 버튼을 두 번 눌러도 한 번만 (새 표 첫 칸 안에 표가 또 들어가지 않게) */
  if(e.detail>1&&/^(table|kv)$/.test(b.dataset.rc||''))return;const box=b.closest('.rte');
  if(b.dataset.rc==='pop'){const p=b.parentNode;const was=p.classList.contains('open');box.querySelectorAll('.rpop.open').forEach(x=>x.classList.remove('open'));if(!was)p.classList.add('open');return}
  box.querySelectorAll('.rpop.open').forEach(x=>x.classList.remove('open'));rteCmd(box,b.dataset.rc,b.dataset.x)});
document.addEventListener('input',e=>{const ed=e.target.closest&&e.target.closest('.rte-ed');if(ed)rteDirty(ed.closest('.rte'))});
document.addEventListener('focusout',e=>{const ed=e.target.closest&&e.target.closest('.rte-ed');if(ed)rteFlush(ed.closest('.rte'))});
document.addEventListener('paste',e=>{const ed=e.target.closest&&e.target.closest('.rte-ed');if(!ed)return;e.preventDefault();const cd=e.clipboardData,h=cd.getData('text/html'),t=cd.getData('text/plain');
  document.execCommand('insertHTML',false,h?rtePaste(h):esc(t).replace(/\n/g,'<br>'))});
document.addEventListener('keydown',e=>{const ed=e.target.closest&&e.target.closest('.rte-ed');if(!ed||!(e.metaKey||e.ctrlKey))return;const k=e.key.toLowerCase();if(k==='s'){e.preventDefault();rteFlush(ed.closest('.rte'))}else if((k==='z'||k==='y')&&rteBack(ed,k==='y'||e.shiftKey)){e.preventDefault();rteDirty(ed.closest('.rte'))}});
/* 아직 저장하지 않았거나 저장이 끝나지 않은 글이 있으면 떠나기 전에 물어봄 */
window.addEventListener('beforeunload',e=>{const d=document.querySelectorAll('.rte.dirty');d.forEach(rteFlush);SVS.forEach(x=>x.all());if(d.length||WP.size||SVS.some(x=>x.busy())||th_bad()){e.preventDefault();e.returnValue=''}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)SVS.forEach(x=>x.all())});

/* ───────── 시트 · 알림 ─────────
   sheet({t, html, ok, onOk(form, vals), onOpen(body), onClose, wide, cls:'x', ios, edit})
   edit: 보기 팝업 · 오른쪽 위 '수정'을 누르면 수정 팝업을 여는 함수
   ios:true → 좌상단 닫기(X) · 우상단 저장(✓) 동그라미 버튼 (iOS 일정 등록 팝업 형태) */
let SH=null;
function sheet(o){SH=o;db1();$('#shT').textContent=o.t;[$('#shOk'),$('#shOk2')].forEach(ok=>{ok.hidden=!o.ok;ok.textContent=o.ok||'';ok.disabled=false});
  const sc=$('.sh-c');sc.classList.toggle('w',!!o.wide);sc.classList.toggle('x',o.cls==='x');sc.classList.toggle('ios',!!o.ios);
  $('#shX').hidden=!o.ios;const V=$('#shV'),pen=!!o.edit;V.hidden=!o.ios||!(o.ok||pen);V.classList.toggle('pen',pen);V.innerHTML=pen?'수정':IC.check;V.setAttribute('aria-label',pen?'수정':'저장');V.title=pen?'수정':'저장';
  $('#shB').innerHTML=`<form id="shF" autocomplete="off" novalidate>${o.html}</form>`;$('#shB').scrollTop=0;
  $('#sheet').hidden=false;{const b=document.body,w=b.offsetWidth;b.style.overflow='hidden';if(!b.style.paddingRight&&b.offsetWidth>w)b.style.paddingRight=b.offsetWidth-w+'px'}if(o.onOpen)o.onOpen($('#shB'));o.v0=shVal();
  setTimeout(()=>{const f=$('#shB [autofocus]');if(f)f.focus()},60)}
const shVal=()=>JSON.stringify(formVals($('#shF')));
/* 닫기 · Esc · 창 바깥: 적은 내용이 있으면 버릴지 먼저 물어봄 */
async function shAsk(){const o=SH;if(!o)return;if(o.onOk&&shVal()!==o.v0&&!(await ask('적은 내용을 버릴까요?','','버리기',1)))return;if(SH===o)shClose()}
function shClose(){if(!SH)return;const o=SH;SH=null;db1();$('#sheet').hidden=true;$('#shB').innerHTML='';document.body.style.overflow=document.body.style.paddingRight='';if(o.onClose)o.onClose();sched()}
function formVals(f){const o={};for(const el of f.elements){if(!el.name)continue;if(el.type==='checkbox')o[el.name]=el.checked;else if(el.type==='radio'){if(el.checked)o[el.name]=el.value;else if(!(el.name in o))o[el.name]=''}else o[el.name]=String(el.value).trim()}return o}
function ask(t,m,yes,red){return new Promise(r=>{$('#alT').textContent=t;$('#alM').textContent=m||'';const Y=$('#alY'),N=$('#alN');Y.textContent=yes||'확인';Y.className=red?'r':'';$('#alert').hidden=false;db1();const done=v=>{$('#alert').hidden=true;db1();Y.onclick=N.onclick=null;r(v)};Y.onclick=()=>done(true);N.onclick=()=>done(false);setTimeout(()=>Y.focus(),50)})}
/* act: {t:'되돌리기', f} · 알림 안에 누를 수 있는 버튼을 하나 붙임 */
/* 날짜 칸에 연도를 두 자리만 치면(27) 2027년으로 */
function dtFix(t){if(!t||t.type!=='date'||!/^00\d\d-/.test(t.value))return;t.value='20'+t.value.slice(2);['input','change'].forEach(k=>t.dispatchEvent(new Event(k,{bubbles:true})))}
document.addEventListener('focusout',e=>{if(!isAway(e.target))dtFix(e.target)},true);
function toast(m,act){const t=$('#toast');t.textContent=m;t.classList.toggle('act',!!act);if(act){db1();const b=document.createElement('button');b.type='button';b.textContent=act.t;b.onclick=()=>{db1();t.classList.remove('on','act');act.f()};t.appendChild(b)}
  t.classList.add('on');clearTimeout(toast.t);/* 긴 글은 읽을 수 있게 조금 더 오래 */toast.t=setTimeout(()=>t.classList.remove('on','act'),act?7000:Math.max(2600,String(m).length*70))}
async function copy(txt,msg){try{await navigator.clipboard.writeText(txt);toast(msg||'복사했어요')}catch(e){sheet({t:'복사',ok:null,html:grp(fta('x','전체 선택해 복사해 주세요',txt,'tall'))});setTimeout(()=>{const x=$('#shB textarea');if(x){x.focus();x.select()}},350)}}
async function save(name,txt){let dl=null;try{dl=window.claude&&await window.claude.use('downloads')}catch(e){}
  if(dl){try{await dl.save({filename:name,data:txt});toast('파일을 저장했어요');return}catch(e){try{await dl.save({filename:name,data:new Blob([txt],{type:'text/html'})});toast('파일을 저장했어요');return}catch(e2){}}}
  copy(txt,'HTML을 복사했어요. 메모장에 붙여 .html로 저장해 주세요')}
const fname=(c,suf)=>{const d=new Date(),o=pd(c.open);return String(c.name||'기획전').replace(/[^0-9A-Za-z가-힣._-]/g,'')+'_'+(o?(o.getMonth()+1)+'월':'')+suf+'_'+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'.html'};

/* ───────── 저장 ───────── */
async function wr(fn){try{await fn();return true}catch(e){const c=e&&e.code;if(c==='unavailable'){await sleep(400+Math.random()*500);try{await fn();return true}catch(e2){}}
  toast(c==='invalid_argument'?'저장할 권한이 없어요. 새로고침 후에도 같으면 담당자에게 알려 주세요':c==='quota_exceeded'?'저장 공간이 가득 찼어요. 지난 항목을 정리해 주세요':'저장하지 못했어요. 잠시 후 다시 시도해 주세요');
  if(c==='invalid_argument'&&!STAFF()){S.ro=true;sched()}return false}}
/* 지금 진행 중인 저장 (완료를 누르면 모두 끝난 뒤 닫힘) */
const WP=new Set(),trk=p=>{WP.add(p);p.finally(()=>WP.delete(p));return p};
const W={set:(p,d)=>trk(wr(()=>pvPut(p,clean(d),1))),upd:(p,d)=>trk(wr(()=>pvPut(p,clean(d)))),del:p=>trk(wr(()=>S.db.doc(p).delete()))};
const strip=o=>{const d={...o};delete d.id;return d};

/* ───────── 잠근 칸 ─────────
   기획전 문서(camps)는 MD도 읽을 수 있어서, MD 화면에 없는 칸은 slots의 '기획전_pv_화면' 문서에 따로 둠
   (규칙: slots는 관리자 · 담당자만 읽음 · MD는 링크 공유에서 켠 화면의 문서만)
   화면 코드는 그대로 C().notes로 읽고 W.upd('camps/…', {notes})로 저장하면 됨 · 저장할 때 나누고(pvCut) 읽을 때 합침(pvMix)
   이벤트의 예상 비용과 MD에게 안 보이는 진행 단계는 그 부분만 떼어 둠 */
const PV={themeDoc:'plan-theme',theme:'plan-theme',story:'plan-theme',notes:'plan-report',slotMemo:'slots',adMemo:'slots-ad',daMemo:'slots-da',report:'plan',steps:'plan'};
const PV_S=[...new Set(Object.values(PV)),'cost'],pvP=(id,s)=>'slots/'+id+'_pv_'+s,evLn=a=>a.join(' | ').replace(/( \| )+$/,'').trim();
const pvHid=c=>Array.isArray(c.plan)&&c.plan.some(x=>x&&!x.md),pvCs=c=>L(c.events).some(l=>SP(l)[5]),pvDue=c=>!!(c.due&&(c.due.slot||c.due.set));
/* 저장할 칸 d → {pub 기획전 문서에, pv {화면: 따로}} */
function pvCut(d){const pub={},pv={},add=(s,o)=>{pv[s]={...pv[s],...o}};
  for(const k in d){const v=d[k];
    if(PV[k])add(PV[k],{[k]:v});
    else if(k==='plan'&&Array.isArray(v)){const xs=v.filter(Boolean);pub.plan=xs.filter(x=>x.md);add('plan',{hid:xs.filter(x=>!x.md),ord:xs.map(x=>x.id||'')})}
    else if(k==='events'&&v){const cs=[];pub.events=(Array.isArray(v)?v:L(v)).map((l,i)=>{const a=SP(l);if(!a[5])return l;cs.push({i,n:a[0],v:a[5]});a[5]='';return evLn(a)});add('cost',{cs,len:pub.events.length})}
    /* 편성 신청 · 세팅 마감 날짜는 숨긴 단계의 날짜라 비움 (화면은 단계에서 바로 구함) */
    else if(k==='due'&&isOb(v))pub.due={...v,slot:'',set:''};
    else pub[k]=v}
  return {pub,pv}}
/* 기획전 문서 c + 따로 둔 문서 p {화면: 문서} → 예전과 똑같은 모양의 기획전 */
function pvMix(c,p){const o={...c};if(!p)return o;
  for(const k in PV){const v=(p[PV[k]]||{})[k];if(v!=null)o[k]=v}
  const {hid,ord}=p.plan||{},{cs,len}=p.cost||{};
  if(Array.isArray(hid)&&hid.length&&Array.isArray(c.plan)){const ids=new Set(c.plan.map(x=>x&&x.id)),at=x=>{const i=(ord||[]).indexOf(x&&x.id);return i<0?1e6:i};
    o.plan=[...c.plan,...hid.filter(x=>x&&!ids.has(x.id))].map((x,i)=>[at(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2])}
  /* 비용은 같은 이름의 이벤트에 · 이름이 바뀌었으면 같은 자리에 (예전 화면에서 이벤트를 지워 줄이 줄었으면 자리로는 찾지 않음) */
  if(Array.isArray(cs)&&cs.length&&Array.isArray(c.events)){const E=c.events.map(SP),used=new Set(),find=f=>E.findIndex((a,j)=>!used.has(j)&&f(a,j));o.events=[...c.events];
    cs.forEach(x=>{let j=find((a,j)=>j===x.i&&a[0]===x.n);if(j<0)j=find(a=>a[0]===x.n);if(j<0&&!(c.events.length<len))j=find((a,j)=>j===x.i&&!cs.some(y=>y.n===a[0]));if(j<0)return;used.add(j);const a=E[j];if(a[5])return;while(a.length<6)a.push('');a[5]=x.v;o.events[j]=evLn(a)})}
  return o}
/* 저장 · 나눈 문서가 여럿이면 한 번에 (모두 저장되거나 모두 안 됨) · 아직 안 옮긴 칸을 고치면 기획전 문서의 예전 글은 같이 지움 (이미 옮긴 칸이면 예전 화면에서 적은 글이라 두고, pvMove가 합침) */
function pvPut(path,d,set){const id=(/^camps\/([^/]+)$/.exec(path)||[])[1],one=(p,x)=>set?S.db.doc(p).set(x):S.db.doc(p).update(x);if(!id)return one(path,d);
  const {pub,pv}=pvCut(d),raw=!set&&(pvRaw||[]).find(c=>c.id===id)||{},was=(pvD||{})[id]||{},del=Object.keys(d).filter(k=>PV[k]&&raw[k]!=null&&!isOb(raw[k])&&(was[PV[k]]||{})[k]==null);
  if(pv.cost&&!pv.cost.cs.length&&!was.cost)delete pv.cost;
  /* 새 기획전의 빈칸은 따로 만들지 않음 */
  if(set)for(const s in pv){for(const k in pv[s])if(pv[s][k]===''||Array.isArray(pv[s][k])&&!pv[s][k].length)delete pv[s][k];if(!Object.keys(pv[s]).length)delete pv[s]}
  const ops=Object.keys(pv).map(s=>({p:pvP(id,s),set,d:{of:id,kind:'pv',scr:s,...pv[s],upd:Date.now()}}));
  if(set||del.length||Object.keys(pub).length||!ops.length)ops.unshift({p:path,d:pub,set,del});
  return ops.length>1||del.length?S.db.batch(ops):one(ops[0].p,ops[0].d)}

/* 예전에 기획전 문서에 적어 둔 칸을 옮김 · 처음에는 관리자가 열 때 · 그 뒤에 새로고침하지 않은 예전 화면에서 적은 글이 들어오면 관리자 · 담당자 누구든 다시
   읽고 옮기는 사이에 다른 사람이 고쳤으면 처음부터 다시 함 · 옮긴 글은 원래 모양 그대로 남겨 둠 (처음 '기획전_pv_bk' · 그 뒤에 들어온 것 '기획전_pv_bk_…'에 하나씩, was는 그때 있던 글) */
const pvNeed=c=>Object.keys(PV).some(k=>c[k]!=null)||pvHid(c)||pvCs(c)||pvDue(c);
const pvBl=v=>v==null||(Array.isArray(v)?!v.length:typeof v==='string'&&th_blank(v));
const pvBks=h=>{const t=document.createElement('template');t.innerHTML=h;return [...t.content.childNodes].map(n=>n.outerHTML||n.textContent)};
/* a에 b의 새 줄을 더함 · 앞줄에 이어 쓴 줄이면 그 줄을 바꾸고, 아니면 맨 아래에 (어느 쪽 글도 없어지지 않게) */
function pvPlus(a,b){const X=pvBks(a),Y=pvBks(b),tx=h=>htmlText(h).replace(/\s+/g,' ').trim();Y.forEach(y=>{if(X.includes(y))return;const t=tx(y);let i=-1;if(t)X.forEach((x,j)=>{const u=tx(x);if(u&&t.startsWith(u)&&!Y.includes(x))i=j});if(i<0)X.push(y);else X[i]=y});return X.join('')}
/* a의 글이 b에 모두 들어 있는지 (칸 · 줄마다) */
const pvIn=(a,b)=>{const T=h=>String(h||'').replace(/&nbsp;/g,' ').split(/<[^>]*>/).map(x=>x.replace(/\s+/g,'')).filter(Boolean),B=T(b).join('\n');return T(a).every(x=>B.includes(x))};
/* 이미 옮긴 글 a가 있는데 기획전 문서에 또 b가 있을 때 → 남길 글 (메모는 둘 다) */
function pvTwo(k,a,b){if(pvBl(b))return a==null?b:a;if(pvBl(a))return b;
  if(k==='notes'){const m=new Map(a.map(n=>[n.id,n]));b.forEach(n=>{const o=m.get(n.id);m.set(n.id,o?{...o,t:(n.upd||0)>(o.upd||0)&&n.t||o.t,html:pvPlus(o.html||'',n.html||''),upd:Math.max(+o.upd||0,+n.upd||0)}:n)});return [...m.values()]}
  return /Memo$/.test(k)?pvPlus(a,b):a}
const pvMove=id=>S.db.tx(['camps/'+id,pvP(id,'bk'),...PV_S.map(s=>pvP(id,s))],([c,bk,...ds])=>{if(!c||!pvNeed(c))return null;
  const p=Object.fromEntries(PV_S.map((s,i)=>[s,ds[i]||{}])),has=Object.keys(PV).filter(k=>c[k]!=null),up={},m=pvMix(c,p),t=p['plan-theme'].themeDoc,now=Date.now();
  has.forEach(k=>{up[k]=pvTwo(k,p[PV[k]][k],c[k])});
  /* 테마 기본 정보가 두 벌이면 옮겨 둔 것을 그대로 쓰고, 다른 한 벌은 잃지 않게 메모로 (이어 쓴 글이면 앞서 만든 메모를 바꿈)
     메모만 MD에게 켜 둔 기획전에서는 메모로 보이지 않게 테마 문서 맨 아래에 */
  if(!pvBl(t)&&!pvBl(c.themeDoc)&&!pvIn(c.themeDoc,t)){
    if(visOn('plan-report',c)&&!(visOn('today',c)&&visOn('plan-theme',c))){const hd='<p><b>예전 화면에서 적은 글</b></p>',h=hd+c.themeDoc,i=t.lastIndexOf(hd);up.themeDoc=(i>=0&&pvIn(t.slice(i),h)?t.slice(0,i):t)+h}
    else{const ns=up.notes||p['plan-report'].notes||[],o=ns.find(n=>n.old&&pvIn(n.html,c.themeDoc));up.notes=[{id:o?o.id:nid('n'),t:'테마 기본 정보에 적은 글',html:c.themeDoc,upd:now,old:1},...ns.filter(n=>n!==o)]}}
  /* 예전 화면에서 단계를 다시 잡았으면 숨긴 단계의 이름 · 완료 · 담당은 따로 둔 것을 이어받음 */
  if(pvHid(c)){const H=new Map((p.plan.hid||[]).map(x=>[x.id,x]));up.plan=m.plan.map(x=>{const o=!x.md&&H.get(x.id);return o&&o!==x&&stK(o)===stK(x)?{...x,n:o.n,...(o.k?{k:o.k}:{}),done:!!(x.done||o.done),who:x.who||o.who||'',team:x.team||o.team||''}:x})}
  if(pvCs(c))up.events=m.events;if(pvDue(c))up.due=c.due;
  const {pub,pv}=pvCut(up),ops=[{p:'camps/'+id,d:pub,del:has},...Object.entries(pv).map(([s,d])=>({p:pvP(id,s),d:{of:id,kind:'pv',scr:s,...d,upd:now}}))];
  const keep=ks=>Object.fromEntries(ks.map(k=>[k,c[k]])),bkp=(p,d)=>ops.push({p,d:{kind:'bk',of:id,at:now,data:JSON.stringify(d)}});
  if(!bk)bkp(pvP(id,'bk'),keep([...has,'plan','events','due']));
  else if(has.some(k=>!pvBl(c[k]))||up.plan||up.events)bkp(pvP(id,'bk')+'_'+nid('t'),{...keep(Object.keys(up)),was:Object.fromEntries(Object.keys(up).map(k=>[k,k==='plan'?p.plan.hid:k==='events'?p.cost.cs:(p[PV[k]]||{})[k]]))});
  return ops});

/* pvRaw 받은 그대로의 기획전 · pvD 따로 둔 문서 {기획전: {화면: 문서}} (아직 안 왔으면 null) · 둘 중 하나가 올 때마다 pvSync */
let pvRaw=null,pvD=null,pvMv=null,pvRdy=false,mdT=0;const pvT={},pvN={},mdU={},mdV={};
/* 옮기지 못했으면 15초, 30초, 1분… 뒤에 다시 (길어도 5분마다) */
function pvAgain(id,e){console.error(e);const n=pvN[id]=(pvN[id]||0)+1,w=Math.min(3e5,15e3*2**(n-1));pvT[id]=Date.now()+w;setTimeout(pvSync,w+500);if(n===1&&S.role==='admin')toast('MD에게 숨긴 글을 아직 잠그지 못했어요. 잠시 후 다시 할게요')}
function pvSync(){const st=STAFF();if(!pvRaw||st&&!pvD)return;
  if(st){const now=Date.now(),xs=S.ro||pvMv?[]:pvRaw.filter(c=>pvNeed(c)&&(S.role==='admin'||pvD[c.id])&&!(pvT[c.id]>now));
    if(xs.length){xs.forEach(c=>{pvT[c.id]=now+8000});pvMv=Promise.all(xs.map(c=>pvMove(c.id).then(()=>{delete pvN[c.id]},e=>pvAgain(c.id,e)))).then(()=>{pvMv=null;pvRdy=true;pvSync()});
      /* 연결이 느리면 6초 뒤에는 화면부터 엶 · 옮기는 사이에 들어온 예전 글은 조금 뒤에 다시 봄 */
      setTimeout(()=>{pvRdy=true;pvSync()},6000);setTimeout(pvSync,8200)}
    /* 처음에는 다 옮긴 다음 화면을 엶 (빈칸이 보이거나 빈칸 위에 저장하지 않게) */
    if(pvMv&&!pvRdy)return}
  pvJoin();pickCamp();
  if(!st){mdSync();pvJoin();mdT=mdT||Date.now();if(!S.got.camps&&!S.got.slots&&Date.now()-mdT<3000){setTimeout(pvSync,3100);return}}
  S.got.camps=true;migrate();if(S.got.slots)sl_auto(S.subId);sched()}
const pvJoin=()=>{S.camps=(pvRaw||[]).map(c=>pvMix(c,(pvD||{})[c.id]))};
/* MD: 링크 공유에서 켠 화면의 문서만 하나씩 불러옴 (꺼 둔 화면은 규칙이 막음) · mdU 끊는 함수 · mdV 받은 글 (없는 문서는 null) */
const mdDocs=(id,c)=>{const on=k=>visOn(k,c),a=[];if(on('today')&&on('plan-theme'))a.push(pvP(id,'plan-theme'));if(on('plan-report'))a.push(pvP(id,'plan-report'));
  [['slots','sl',SL_K],['slots-ad','ad',AD_K],['slots-da','da',DA_K]].forEach(([k,t,xs])=>{if(on(k))a.push(pvP(id,k),...xs.map(x=>'slots/'+id+'_'+t+'_'+x))});return a};
function mdSync(){if(STAFF()||!S.db)return;const id=S.cid,c=(pvRaw||[]).find(x=>x.id===id),need=c?mdDocs(id,c):[];
  Object.keys(mdU).forEach(p=>{if(need.includes(p))return;try{mdU[p]()}catch(e){}delete mdU[p];delete mdV[p]});
  need.forEach(p=>{if(mdU[p])return;const got=d=>{if(!mdU[p])return;mdV[p]=d;pvSync()};mdU[p]=()=>{};mdU[p]=S.db.doc(p).onSnapshot(s=>got(s&&s.exists?s.data():null),()=>got(null))});
  pvD={[id]:{}};S.slots=[];need.forEach(p=>{const d=mdV[p];if(d&&d.kind==='pv')pvD[id][d.scr]=d;else if(d)S.slots.push({id:p.slice(6),...d})});S.got.slots=need.every(p=>p in mdV)}
/* 칸마다 자동 저장 (편성 · 광고) · 같은 문서는 한 번에 하나씩 보냄 → 먼저 보낸 저장이 늦게 끝나거나 실패해도 그 뒤에 쓴 글을 덮지 않음
   pd 아직 안 보낸 글 · sv 보내는 중인 글 (화면에는 저장된 글 위에 sv, pd를 차례로 겹쳐 보여 줌) · send(열쇠, 글) → false면 실패 · 실패한 글은 pd로 돌아가 다음에 다시 보냄 */
const isOb=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const mgo=(a,b)=>{const o={...(a||{})};for(const k in b||{})o[k]=isOb(b[k])?mgo(isOb(o[k])?o[k]:{},b[k]):b[k];return o};
const SVS=[];
function saver(send,ms=700){const pd={},sv={},tm={},q={},x={pd,sv,
  get:(k,base)=>mgo(mgo(base,sv[k]),pd[k]),
  has:(k,f)=>!!(pd[k]&&f in pd[k]||sv[k]&&f in sv[k]),
  busy:()=>Object.keys(pd).length+Object.keys(q).length>0,
  drop(k){clearTimeout(tm[k]);delete tm[k];delete pd[k]},
  put(k,d,now){pd[k]=mgo(pd[k],d);svStat('저장 중');clearTimeout(tm[k]);if(now)return x.now(k);tm[k]=setTimeout(()=>x.now(k),ms)},
  now(k){clearTimeout(tm[k]);delete tm[k];if(!pd[k])return q[k]||Promise.resolve(true);
    const r=(q[k]||Promise.resolve()).then(async()=>{const d=pd[k];if(!d)return true;delete pd[k];sv[k]=d;let ok=false;try{ok=(await send(k,d))!==false}catch(e){console.error(e)}delete sv[k];if(!ok)pd[k]=mgo(d,pd[k]);return ok});
    q[k]=r;r.then(ok=>{if(q[k]===r)delete q[k];svStat(!ok?'저장하지 못했어요':x.busy()?'저장 중':'저장됨')});return r},
  all:async()=>(await Promise.all([...new Set([...Object.keys(pd),...Object.keys(q)])].map(x.now))).every(Boolean)};
  SVS.push(x);return x}

/* ───────── 공통 시트 ───────── */
/* 작성자 정보 (MD) · 팀은 칩으로 바로 선택, 기타일 때만 직접 입력 */
function meSheet(next,key){const k=key||MEK(),me=LS.get(k,null)||{};
  sheet({t:'작성자 정보',ok:'저장',ios:true,html:`<p class="gt">팀</p>${chips('team',TEAMS,me.team||'',{other:true,ph:'팀 이름'})}<div class="grp" style="margin-top:16px">${fi('name','이름',me.name||'')}</div>`,
    /* 팀을 고르면 바로 이름을 적게 */
    onOpen:b=>{const n=b.querySelector('[name=name]'),t=b.querySelector('input[type=hidden][name=team]');if(me.team&&!me.name)setTimeout(()=>n.focus(),60);t.addEventListener('change',()=>{if(t.value&&t.value!=='__etc'&&!n.value)n.focus()})},
    onOk:(f,v)=>{const team=chipVal(v,'team');if(!team||!v.name){toast('팀과 이름을 적어 주세요');return false}LS.set(k,{team,name:v.name});
      /* 담당자 링크로 들어온 사람은 관리자의 '링크 공유' 명단에도 이름이 보이게 */
      if(k==='meStaff'&&S.role==='manager'&&S.db&&S.uid)S.db.doc('staff/'+S.uid).update({name:v.name,team}).catch(()=>{});
      sched();if(next)setTimeout(next,360);return true}})}
/* 링크 공유 (관리자만)
   MD에게 보일 화면을 스위치로 고름 (camps.vis · 기획전마다 따로 · 누르는 즉시 저장) · '기본 설정으로'는 VIS_DEF로 되돌림
   MD 링크 = 사이트 주소 그대로 · 담당자 링크 = 비밀값(keys/staff)이 붙은 주소. 담당자 링크로 들어온 브라우저는 staff 명단에 올라 담당자가 됨.
   내보내기를 하면 그 사람이 갖고 있는 링크로 다시 들어오지 못하게 담당자 링크도 새로 바꿈 */
IC.link=sv('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>');
css(`.lk-r{display:flex;align-items:center;gap:12px;min-height:52px;padding:9px 14px;border-bottom:.5px solid var(--sep)}.lk-r:last-child{border-bottom:0}
.lk-r>div{flex:1;min-width:0}.lk-r b{display:block;font-size:14px;font-weight:600}.lk-r small{display:block;margin-top:1px;color:var(--ink2,#8E8E93);font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lk-r button{flex:none;height:30px;padding:0 14px;border:0;border-radius:15px;background:#111;color:#fff;font-size:13px;font-weight:600;cursor:pointer}
.lk-r button.o{background:var(--fill);color:var(--red,#E5484D)}
.lk-gt{display:flex;align-items:center;justify-content:space-between;gap:12px}.lk-gt button{padding:0;border:0;background:none;color:light-dark(#0A66D8,#5AA9FF);font-size:13px;font-weight:600}.lk-gt button:disabled{color:var(--ink3);cursor:default}
.lk-sh{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:0}
.lk-s{position:relative;display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 14px;cursor:pointer}
.lk-s>svg{flex:none;width:19px;height:19px;color:var(--ink2)}.lk-s b{flex:1;min-width:0;font-size:14.5px;font-weight:500}
.lk-s.off{opacity:.38;pointer-events:none}
.lk-sh>.lk-s:nth-child(n+3)::before{content:'';position:absolute;top:0;left:14px;right:0;border-top:.5px solid var(--sep)}.lk-sh>.lk-s:nth-child(even)::after{content:'';position:absolute;top:0;bottom:0;left:0;border-left:.5px solid var(--sep)}
/* 개수가 홀수면 마지막 줄은 두 칸을 다 씀 */
.lk-sh>.lk-s:last-child:nth-child(odd){grid-column:1/-1}
@media (max-width:560px){.lk-sh{grid-template-columns:1fr}.lk-sh>.lk-s+.lk-s::before{content:'';position:absolute;top:0;left:14px;right:0;border-top:.5px solid var(--sep)}.lk-sh>.lk-s:nth-child(even)::after{display:none}}
.lk-e{margin:4px 14px 12px;color:var(--red,#E5484D);font-size:13px;line-height:1.5}
.lk-n{display:block;margin:2px auto 6px;border:0;background:none;color:var(--ink2,#8E8E93);font-size:13px;text-decoration:underline;cursor:pointer}`);
const siteUrl=q=>{const qs=[PF&&PF.demo?'demo':'',q||''].filter(Boolean).join('&');return location.origin+location.pathname+(qs?'?'+qs:'')};
const newKey=()=>{const A0='abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789',a=new Uint8Array(20);crypto.getRandomValues(a);return [...a].map(x=>A0[x%A0.length]).join('')};
const lkD=t=>{const d=new Date(t||0);return (d.getMonth()+1)+'.'+d.getDate()};
function linkSheet(){if(S.role!=='admin'||!S.db)return;
  const mdU=siteUrl();
  sheet({t:'링크 공유',ok:null,ios:true,html:`<p class="gt">MD</p><div class="grp"><div class="lk-r"><div><b>MD 링크</b><small>${esc(mdU)}</small></div><button type="button" data-a="lkCopy" data-u="${esc(mdU)}">복사</button></div></div>${shareHTML()}<div id="lkB"><p class="gt">담당자</p><p class="note" style="margin:14px 4px">불러오는 중이에요</p></div>`,onOpen:()=>lkLoad()})}
/* MD에게 보일 화면 스위치 */
function shareHTML(){const c=C();if(!c)return '';const L0=shareL(),def=L0.every(x=>visOn(x.k)===(VIS_DEF[x.k]==='on'));
  return `<p class="gt lk-gt"><span>MD에게 보일 화면 · ${esc(c.name)}</span><button type="button" id="lkDef" data-a="visDef"${def?' disabled':''}>기본 설정으로</button></p><div class="grp lk-sh">${L0.map(x=>`<label class="lk-s${x.in&&!visOn(x.in)?' off':''}"${x.in?` data-in="${x.in}"`:''}>${IC[x.ic]||''}<b>${esc(x.t)}</b><span class="sw sm"><input type="checkbox" role="switch" data-vis="${esc(x.k)}"${visOn(x.k)?' checked':''} aria-label="${esc(x.t)}"><i></i></span></label>`).join('')}</div>`}
function shareSync(){const q=[...document.querySelectorAll('#shB [data-vis]')];if(!q.length)return;const on=k=>{const i=q.find(x=>x.dataset.vis===k);return !!i&&i.checked};
  document.querySelectorAll('#shB .lk-s[data-in]').forEach(l=>l.classList.toggle('off',!on(l.dataset.in)));
  const b=$('#lkDef');if(b)b.disabled=q.every(i=>i.checked===(VIS_DEF[i.dataset.vis]==='on'))}
const visV=on=>({m:on?'on':'off',f:'',t:''});
document.addEventListener('change',async e=>{const t=e.target,k=t&&t.dataset&&t.dataset.vis;if(!k||S.role!=='admin'||!C())return;const on=t.checked;shareSync();
  if(!(await W.upd('camps/'+C().id,{vis:{[k]:visV(on)}}))){t.checked=!on;shareSync()}});
/* 규칙이 막은 것(규칙을 아직 안 붙여 넣음)과 연결 문제를 나눠 안내 · 읽기 오류는 원래 코드, 쓰기 오류는 invalid_argument로 옴 */
const lkDenied=e=>{const c=String((e&&e.code)||'').replace(/^firestore\//,'');return c==='permission-denied'||c==='unauthenticated'||c==='invalid_argument'};
/* 가장 마지막에 시작한 불러오기만 화면에 그림 (창을 닫았다 다시 열거나 링크를 바꾸는 중에 예전 내용이 덮어쓰지 않게) */
let lkGen=0,lkMk=null;
const lkBusy=()=>{++lkGen;const b=$('#lkB');if(b)b.innerHTML='<p class="gt">담당자</p><p class="note" style="margin:14px 4px">불러오는 중이에요</p>'};
async function lkLoad(){const g=++lkGen;let key='',list=[],err='';
  try{const s=await S.db.doc('keys/staff').get();key=(s.exists&&(s.data()||{}).key)||'';
    /* 비밀값이 아직 없으면 하나만 만듦 (동시에 여러 번 불러와도 같은 값을 씀) */
    if(!key){lkMk=lkMk||(async()=>{const k=newKey();await S.db.doc('keys/staff').set({key:k,at:Date.now()});return k})().finally(()=>{lkMk=null});key=await lkMk}
    const q=await S.db.collection('staff').get();list=q.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(a.at||0)-(b.at||0))}
  catch(e){err=lkDenied(e)?'rules':'net'}
  if(g!==lkGen)return;
  const box=$('#lkB');if(!box)return;const jU=key?siteUrl('join='+key):'';
  box.innerHTML='<p class="gt">담당자</p>'+(err?`<p class="lk-e">${err==='rules'?'담당자 링크를 쓰려면 Firebase 규칙을 새로 붙여 넣어 주세요.':'연결이 불안정해요. 잠시 후 다시 열어 주세요.'}</p>`:
`<div class="grp"><div class="lk-r"><div><b>담당자 링크</b><small>${esc(jU)}</small></div><button type="button" data-a="lkCopy" data-u="${esc(jU)}">복사</button></div>
${list.map(m=>`<div class="lk-r"><div><b>${esc(m.name||'담당자')}</b><small>${esc([m.team,lkD(m.at)+' 참여',m.ua].filter(Boolean).join(' · '))}</small></div><button type="button" class="o" data-a="lkOut" data-id="${esc(m.id)}">내보내기</button></div>`).join('')}</div>
<button type="button" class="lk-n" data-a="lkNew">새 링크 만들기</button>`)}
async function lkRotate(){if(!S.db)return false;try{await S.db.doc('keys/staff').set({key:newKey(),at:Date.now()});return true}catch(e){toast('새 링크를 만들지 못했어요');return false}}
function campsSheet(){const list=[...S.camps].sort((a,b)=>String(b.open||'').localeCompare(String(a.open||'')));
  let html=`<div class="grp">${list.map(c=>`<button type="button" class="row2" data-a="campPick" data-id="${c.id}" style="width:100%;border:0;background:none;text-align:left"><span>${esc(c.name)}<br><small style="color:var(--ink2);font-size:13px">${esc(md(c.open)+' - '+md(c.close))}</small></span>${c.id===S.cid?`<span style="width:22px;color:var(--tint)">${IC.check}</span>`:''}</button>`).join('')||'<div class="row2"><span>기획전이 없어요</span></div>'}</div>`;
  if(ADM())html+='<button type="button" class="sbtn" data-a="campNew">새 기획전 만들기</button>';
  sheet({t:'기획전',ok:null,ios:true,html})}
function genSteps(open,close,tpl){close=close||addD(open,6);return (tpl||STEP_TPL).map((t,i)=>({id:'st'+i,n:t.n,k:t.n,kind:'step',s:addD(open,t.s),e:t.e==='close'?close:addD(open,t.e),md:!!t.md,done:false,who:'',team:''}))}
/* 기본 단계의 원래 이름 (이름을 바꿔 적어도 취합 마감 · 편성 신청 같은 기한과 이어지게) */
const stK=x=>x.k||x.n;
/* 남은 것이 있으면 100%, 하나라도 했으면 0%로 보이지 않게 */
const pct=(a,b)=>!b||a<=0?0:a>=b?100:Math.min(99,Math.max(1,Math.round(a/b*100)));
function dueFrom(plan,open){const f=n=>(plan.find(x=>cal_isTpl(x)&&stK(x)===n)||{}).e||'';return {md1:f('MD 취합 1차'),md2:f('MD 취합 2차'),slot:f('편성 신청'),set:f('상품 세팅')||f('마감'),open}}
function campSheet(isN){const c=isN?{}:C(),cur=C()||{};
  let html=grp(fi('name','기획전명',c.name)+fi('open','오픈일',c.open,'date')+fi('close','종료일',c.close,'date'))+`<p class="gt">참여 팀</p>${chips('teams',TEAMS,c.teams||cur.teams||[],{multi:true,other:true,ph:'팀 이름 (쉼표로 구분)'})}`;
  if(isN)html+=grp(fse('from','취합 양식','__tpl',[['__tpl','기본 양식 (HiHi 2027과 동일)'],['','빈 양식으로 시작'],...S.camps.map(x=>[x.id,x.name+' 구성 복사'])]),'',`오픈일 기준으로 진행 단계 ${STEP_TPL.length}개가 캘린더에 잡혀요.`);
  sheet({t:isN?'새 기획전':'기본 정보',ok:isN?'만들기':'저장',ios:true,html,onOk:async(f,v)=>{if(!v.name||!th_okD(v.open)){toast('기획전명과 오픈일을 적어 주세요');return false}
    if(v.close&&(!th_okD(v.close)||v.close<v.open)){toast('종료일을 오픈일 이후로 정해 주세요');return false}
    const teams=chipVal(v,'teams',true),close=v.close||addD(v.open,6);
    if(!isN){if(v.open!==c.open||close!==c.close){S.ui.th_pq={cid:c.id,o:v.open,e:close};setTimeout(th_perAsk,300)}return W.upd('camps/'+c.id,{name:v.name,open:v.open,close,teams,due:{open:v.open}})}
    const id=nid('c'),src=S.camps.find(x=>x.id===v.from),plan=genSteps(v.open,close);
    const ok=await W.set('camps/'+id,{name:v.name,open:v.open,close,theme:'',story:'',teams,folder:'',benefits:[],events:[],refs:src?L(src.refs):[],plan,due:dueFrom(plan,v.open),notes:[],lock:false,at:Date.now()});
    if(!ok)return false;
    if(src){toast('구성을 복사하고 있어요');const days=Math.round((pd(close)-pd(v.open))/864e5)+1;
      const sm=(await S.db.collection('mods').where('camp','==',src.id).get()).docs.map(d=>({id:d.id,...d.data()})).filter(m=>!m.del).map(cf_fix).sort((a,b)=>(a.ord||0)-(b.ord||0));
      /* 취합할 모듈과 시간대 제목만 복사 (KV · 혜택 · 유의사항처럼 지난 기획전 날짜가 적힌 화면은 빼고) · 빠진 모듈이 있어도 구분은 그대로 */
      const cp=sm.filter(m=>ct(m)||m.kind==='head'),s0=secOf(sm),s1=secOf(cp);
      for(const m of cp){const d={...strip(m),...(s0[m.id]!==s1[m.id]?{sec:s0[m.id]}:{}),camp:id,set:false,upd:Date.now()};delete d.tabs0;if(m.kind==='deal'){d.tabs=Array.from({length:days},(_,i)=>{const x=pd(addD(v.open,i));const o=(m.tabs||[])[i]||{};return {n:(x.getMonth()+1)+'.'+x.getDate()+' ('+WK[x.getDay()]+')',hint:o.hint||'',note:'',...(Array.isArray(o.team)?{team:o.team}:{})}})}await W.set('mods/'+nid('m'),d);await sleep(120)}}
    if(v.from==='__tpl')await cf_create(cf_tplMods({open:v.open,close}),id,0);
    S.cid=id;LS.set('camp',id);subCamp(id);toast('새 기획전을 만들었어요');return true}})}
function talkSheet(topic){const who=WHO();if(!who)return meSheet(()=>talkSheet(topic));
  sheet({t:topic==='_notice'?'공지 남기기':'메시지 남기기',ok:'보내기',ios:true,html:grp(fta('text',topic==='_notice'?'모든 작성자에게 보여요':'내용','')),
    onOpen:b=>{const t=b.querySelector('textarea');if(t)t.focus()},
    onOk:(f,v)=>{if(!v.text){toast('내용을 적어 주세요');return false}const w=WHO();return W.set('talk/'+nid('t'),{camp:S.cid,topic,text:v.text,team:w.team,name:w.name,uid:S.uid||'',adm:w.adm,at:Date.now()})}})}
/* MD 취합 기한 안내 (취합 · MD 투데이 공용) */
function dueInfo(c){const d=c.due||{},n1=dd(d.md1),n2=dd(d.md2);
  if(c.lock)return {t:'취합이 마감됐어요',s:'고칠 내용은 모듈의 문의 · 소통에 남겨 주세요.',r:1};
  if(n1!=null&&n1>=0)return {t:'1차 취합 마감 '+md(d.md1),s:'최종 마감 '+md(d.md2),n:n1,r:n1<=2};
  if(n2!=null&&n2>=0)return {t:'최종 취합 마감 '+md(d.md2),s:'이미지 · 영상, 추가 기획전, 리워드 조건까지 확인해 주세요.',n:n2,r:n2<=2};
  if(n2==null)return {t:'취합 기한 미정',s:''};
  return {t:'최종 취합 기한 '+md(d.md2),s:'지금 작성하거나 고친 항목은 마감 후 항목으로 표시돼요.',r:1}}
const emptyCamp=t=>lt(t,dateEy())+(ADM()?`<div class="box"><h3>기획전이 없어요</h3><p>오픈일을 정하면 진행 단계가 캘린더에 자동으로 잡혀요.</p></div><div class="acts"><button type="button" class="btn" data-a="campNew">새 기획전 만들기</button></div>`:'<p class="empty">진행 중인 기획전이 없어요</p>');

/* ───────── 렌더 ─────────
   편집 중(서식 편집기 · 입력 표에 커서가 있을 때)에는 다시 그리지 않고, 커서가 빠지면 그림.
   LIVE[route] = {can(), patch()} 를 등록한 화면은 전체를 다시 그리지 않고 필요한 부분만 바꿈 (예: 캠페인 기획의 폰 화면 유지) */
let rq=0;
/* 다음 프레임에 다시 그림 · 백그라운드 탭처럼 프레임이 멈춘 경우를 위해 타이머도 함께 (먼저 오는 쪽 한 번만) */
function sched(){if(rq)return;rq=1;const go=()=>{if(!rq)return;rq=0;render()};requestAnimationFrame(go);setTimeout(go,80)}
function editing(){const a=document.activeElement;return !!(a&&a!==document.body&&a.closest&&a.closest('#app')&&(a.isContentEditable||a.closest('[data-keep]')||(a.matches('input,textarea,select')&&a.closest('.gx'))))}
document.addEventListener('focusout',()=>{if(render.pend)setTimeout(()=>{if(render.pend&&!editing()){render.pend=false;sched()}},30)},true);
/* 창을 켜 둔 채 날이 바뀌면 다시 그림 (남은 날짜 · 요청 글의 마감이 어제 것으로 남지 않게) */
let dyT=tdy();setInterval(()=>{if(dyT!==tdy()){dyT=tdy();sched()}},60000);
function fixRoute(){let r=OLDR[S.route]||S.route;/* 기획전을 불러오기 전에는 주소에 적힌 화면을 그대로 기억 (링크 공유에서 켠 화면인지 아직 모름) */if(S.boot||(S.db&&!S.got.camps)){S.route=ROUTES.includes(r)?r:'today';return}
  if(r==='search'&&!S.q)r='';
  if(!ROUTES.includes(r)||!routeOK(r)){r=routeOK('today')?'today':(NAV.find(navOK)||{k:'today'}).k}
  S.route=r}
/* 메뉴 옆 빨간 숫자 · 챙길 일이 있는 화면은 모두 표시
   투데이 = 기한 / 캠페인 기획 = 해결 전 피드백 (MD는 안 읽은 답변) / 상품 = 확인 안 한 항목 + 1차 마감이 된 채울 모듈 + 답할 모듈 추가 제안 / 혜택 · 라이브 · 이벤트 = 확인 안 한 항목 / 편성 = 신청할 때가 된 구좌 · 신청한 뒤 내용이 바뀐 구좌 / 광고 · DA = 신청한 뒤 내용이 바뀐 양식 */
function todoOf(k){if(!C())return 0;
  if(k==='today')return A()?lateList(C()).n:0;
  if(k==='plan-camp')return fbTodo();
  if(k==='collect-products')return unseen(k)+(A()?lateList(C()).short.length+askTodo():0);
  if(/^collect-(benefit|live|event)$/.test(k))return unseen(k);
  if(k==='slots')return A()?sl_due().length:0;
  if(k==='slots-ad')return A()&&S.got.slots?AD_K.filter(x=>ad_st(x,ad_d(x),C())==='r').length:0;
  if(k==='slots-da')return A()&&S.got.slots?DA_K.filter(x=>da_st(x)==='r').length:0;
  return 0}
const todoN=n=>n?`<em>${n>99?'99+':n}</em>`:'';
function renderSide(){const c=C();
  $('#sdCamp').textContent=c?c.name:'기획전';$('#sdPer').textContent=c?md(c.open)+' - '+md(c.close):'';
  let g='';const items=[];NAV.forEach(x=>{if(x.g){g=x.g;return}if(!navOK(x))return;items.push([g,x])});
  let last='';$('#sdNav').innerHTML=items.map(([gg,x])=>{let s='';if(gg!==last){last=gg;if(gg)s+=`<p class="sd-g">${gg}</p>`}
    return s+`<a href="#${x.k}" class="sd-i${S.route===x.k?' on':''}"${S.route===x.k?' aria-current="page"':''}>${IC[x.ic]||''}<span>${x.t}</span>${todoN(todoOf(x.k))}</a>`}).join('');
  const me=ME();let f='';
  if(MDV()&&!STAFF())f+=`<button type="button" data-a="me"><span class="sd-av">${esc(me?me.name.slice(-2):'나')}</span><span>${me?`<b>${esc(me.name)}</b><br>${esc(me.team)}`:'작성자 정보 입력'}</span></button>`;
  if(S.role==='admin')f+=`<button type="button" data-a="links"><span class="sd-av g">${IC.link}</span><span><b>링크 공유</b><br><small>MD · 담당자</small></span></button>`;
  if(STAFF()){const opts=S.role==='admin'?['admin','manager','md']:['manager','md'];
    f+=`<div class="sd-role"><span>화면</span><div class="segc sm">${opts.map(r=>`<button type="button" class="${ROLE()===r?'on':''}" data-a="viewAs" data-r="${r}">${ROLE_N[r]}</button>`).join('')}</div></div>`}
  /* 관리자: 구글 로그인 · 로그아웃 / 담당자: 링크로 들어와 로그아웃 없음(로그아웃하면 링크를 다시 받아야 해서) · 이름 바꾸기 + 관리자 로그인 / MD: 관리자 로그인 */
  if(PF){const ms=LS.get('meStaff',null);
    if(S.role==='admin')f+=`<button type="button" data-a="pfOut" title="${esc(PF.email)}"><span class="sd-av g">${IC.me}</span><span><b>관리자</b> · 로그아웃<br><small>${esc(PF.email)}</small></span></button>`;
    else if(S.role==='manager')f+=`<button type="button" data-a="meStaff"><span class="sd-av g">${IC.me}</span><span><b>${esc(ms&&ms.name||'담당자')}</b><br><small>${esc(ms&&ms.team||'브랜드전략팀')} · 이름 바꾸기</small></span></button>`+`<button type="button" data-a="pfIn"><span class="sd-av g">${IC.me}</span><span>${PF.demo?'시험 모드 · 권한 바꾸기':'관리자 로그인'}</span></button>`;
    else f+=`<button type="button" data-a="pfIn"><span class="sd-av g">${IC.me}</span><span>관리자 로그인</span></button>`}
  $('#sdFoot').innerHTML=f}
/* 휴대폰 아래 메뉴: 묶음마다 켜져 있는 첫 화면으로 */
function renderTabbar(){const grpOf=r=>r.split('-')[0],TT={today:'투데이',plan:'기획',collect:'취합',slots:'편성'},IN={collect:['products','benefit','live','event'].map(k=>'collect-'+k),slots:['slots','slots-ad','slots-da']},tl=Object.keys(TT).map(g=>NAV.find(x=>x.k&&grpOf(x.k)===g&&navOK(x))).filter(Boolean);
  /* 편성이 꺼져 있고 광고나 DA만 켜져 있으면 그 화면의 이름으로 */
  $('#tb').innerHTML=tl.map(x=>{const t=x.k,g=grpOf(t),own=g==='slots'&&t!=='slots',n=IN[g]?IN[g].reduce((a,k)=>a+(routeOK(k)?todoOf(k):0),0):todoOf(t);return `<a href="#${t}" class="${grpOf(S.route)===g?'on':''}">${own?IC[x.ic]:IC[g]}${own?x.s||x.t:TT[g]}${n?`<i>${n>99?'99+':n}</i>`:''}</a>`}).join('')}
/* 모바일에서 같은 묶음의 메뉴를 위쪽 분할 버튼으로 */
function mSeg(){if(DESK.matches)return '';const gk=S.route.split('-')[0];if(gk!=='plan'&&gk!=='collect'&&gk!=='slots')return '';const xs=NAV.filter(x=>x.k&&x.k.split('-')[0]===gk&&navOK(x));if(xs.length<2)return '';
  return `<div class="seg" role="tablist">${xs.map(x=>`<a role="tab" href="#${x.k}" class="${S.route===x.k?'on':''}">${x.t}${(n=>n?` <em class="rb-n">${n>99?'99+':n}</em>`:'')(todoOf(x.k))}</a>`).join('')}</div>`}
/* 키보드로 누른 단추는 화면을 다시 그려도 초점을 지킴 (마우스로 누를 때는 그대로) */
let KB=false;addEventListener('keydown',()=>{KB=true},true);addEventListener('pointerdown',()=>{KB=false},true);
const kbKey=x=>JSON.stringify(x.dataset),kbAll=()=>[...document.querySelectorAll('#app button[data-a]')];
function render(){if(editing()){render.pend=true;if(typeof co_fresh==='function')co_fresh();FRESH.forEach(f=>f());return}
  /* 모듈에서 모듈로 넘어갈 때는 뺌 ('다음'을 이어 눌러 넘길 수 있게) */
  fixRoute();{const k=[S.route,S.cid,S.route==='collect-products'&&!!S.view,S.ui.ed,typeof cf_E==='function'&&!!cf_E()].join();if(render.k!==k){render.k=k;db1()}}renderSide();renderTabbar();
  const ready=!S.boot&&S.db&&S.got.camps;
  const lv=LIVE[S.route];if(ready&&lv&&lv.can&&lv.can()){lv.patch();return}
  let h=STAFF()&&S.as?`<div class="mdbar"><span>${ROLE_N[S.as]} 화면으로 보는 중이에요</span><button type="button" data-a="viewAs" data-r="${S.role}">돌아가기</button></div>`:'';
  const tn=S.route==='search'?'검색':(NAV.find(x=>x.k===S.route)||{}).t||'투데이';
  if(S.boot)h+=lt(tn,dateEy())+'<div class="boot">불러오는 중이에요</div>';
  else if(!S.db)h+=lt(tn,dateEy())+'<p class="err">저장 공간에 연결하지 못했어요. 새로고침해 주세요.</p>';
  else if(!S.got.camps)h+=lt(tn,dateEy())+`<div class="boot">${S.slow?'아직 데이터를 불러오지 못했어요. 연결 상태를 확인해 주세요.':'불러오는 중이에요'}</div>`;
  else if(!C()&&S.route!=='plan-history')h+=emptyCamp(tn);
  else{const v=VIEWS[S.route];h+=mSeg()+(v?v():lt(tn,'')+'<p class="empty">준비 중인 화면이에요</p>')}
  if(S.err)h+=`<p class="err">일부 데이터를 불러오지 못했어요. 잠시 후 다시 열어 주세요.</p>`;
  const fa=document.activeElement,fk=KB&&fa&&fa.matches('#app button[data-a]')?[kbKey(fa),kbAll().filter(x=>kbKey(x)===kbKey(fa)).indexOf(fa)]:null;
  $('#app').innerHTML=h;
  /* 휴대폰 위 메뉴가 화면보다 길면 고른 칸이 가운데 보이게 */
  const sg=$('#app>.seg'),so=sg&&sg.querySelector('.on');if(so&&sg.scrollWidth>sg.clientWidth)sg.scrollLeft=so.offsetLeft-sg.offsetLeft-(sg.clientWidth-so.offsetWidth)/2;
  if(ready&&AFTER[S.route])AFTER[S.route]();
  if(fk&&document.activeElement===document.body){const xs=kbAll().filter(x=>kbKey(x)===fk[0]),x=xs[fk[1]]||xs[0];if(x)x.focus({preventScroll:true})}}

/* ───────── 동작 ───────── */
/* 모듈을 닫을 때 방문 기록에 남은 모듈도 지움 (다음에 연 모듈에서 '목록으로'를 누르면 바로 목록이 나오게) */
const mdOff=()=>{S.view=null;try{if(history.state&&history.state.mod)history.replaceState(null,'',location.hash)}catch(e){}};
function go(r){if(location.hash.slice(1)!==r)S.view=null;else mdOff();if(location.hash.slice(1)===r){S.route=r;sched();window.scrollTo(0,0)}else location.hash=r}
const ACT={pfIn:async()=>{if(!PF)return;
    /* 담당자가 잘못 눌러 MD로 바뀌지 않게 한 번 물어봄 (관리자가 담당자 링크로 열어 본 브라우저에서 관리자로 돌아갈 때 씀) */
    if(!PF.demo&&S.role==='manager'&&!(await ask('관리자로 로그인할까요?','관리자 계정이 아니면 이 브라우저는 MD 화면으로 바뀌어요.','로그인')))return;
    if(PF.demo){sheet({t:'시험 모드 · 권한 고르기',ok:null,html:`<div class="grp">${['admin','manager','md'].map(r=>`<button type="button" class="row2" data-a="demoRole" data-r="${r}" style="width:100%;border:0;background:none;text-align:left"><span>${ROLE_N[r]}</span></button>`).join('')}</div>`});return}PF.login()},
  demoRole:el=>PF.login(el.dataset.r),
  pfOut:async()=>{if(PF&&(await ask('로그아웃할까요?','MD 화면으로 돌아가요.','로그아웃')))PF.logout()},
  go:el=>go(el.dataset.t),
  shClose:()=>shAsk(),
  camps:()=>campsSheet(),
  campPick:el=>{const was=S.cid;mdOff();S.cid=el.dataset.id;LS.set('camp',S.cid);subCamp(S.cid);shClose();sched();if(was!==S.cid)cf_left(was)},
  campNew:()=>{shClose();setTimeout(()=>campSheet(true),0)},
  campEdit:()=>campSheet(false),
  edTg:async el=>{const k=el.dataset.k,on=S.ui.ed===k;if(!(await edEnd()))return;SV='';if(!on)S.ui.ed=k;sched();th_perAsk()},
  viewAs:el=>{const r=el.dataset.r;S.ui.ed='';S.as=r===S.role?'':r;{let h=location.hash.slice(1);h=OLDR[h]||h;if(ROUTES.includes(h))S.route=h}mdOff();sched();window.scrollTo(0,0)},
  visDef:async()=>{const c=C();if(!c||S.role!=='admin')return;const vis={};shareL().forEach(x=>{vis[x.k]=visV(VIS_DEF[x.k]==='on')});if(!(await W.upd('camps/'+c.id,{vis})))return;
    document.querySelectorAll('#shB [data-vis]').forEach(i=>{i.checked=VIS_DEF[i.dataset.vis]==='on'});shareSync();toast('기본 설정으로 바꿨어요')},
  me:()=>meSheet(),
  meStaff:()=>meSheet(null,'meStaff'),
  links:()=>linkSheet(),
  lkCopy:el=>copy(el.dataset.u,'링크를 복사했어요'),
  /* 바꾸는 동안에는 예전 링크를 복사하지 못하게 창을 '불러오는 중'으로 두고, 새 링크가 보인 뒤에 알림 */
  lkNew:async()=>{if(!(await ask('새 담당자 링크를 만들까요?','지금 링크로는 더 이상 들어올 수 없어요. 이미 들어온 담당자는 그대로예요.','새 링크')))return;
    lkBusy();const ok=await lkRotate();await lkLoad();if(ok)toast('새 링크를 만들었어요')},
  lkOut:async el=>{const id=el.dataset.id;if(!id||!S.db)return;if(!(await ask('담당자에서 내보낼까요?','이 사람은 MD 화면으로 바뀌어요. 다시 못 들어오게 담당자 링크도 새로 바뀌어요.','내보내기',1)))return;
    /* 링크를 먼저 바꾸고 명단에서 뺌 (링크 바꾸기가 실패하면 내보내지 않음 → 예전 링크로 다시 들어오는 일 없게) */
    lkBusy();if(!(await lkRotate())){await lkLoad();return}
    let ok=true;try{await S.db.doc('staff/'+id).delete()}catch(e){ok=false}
    await lkLoad();toast(ok?'내보냈어요':'내보내지 못했어요')},
  talkNew:el=>talkSheet(el.dataset.k),
  cpk:el=>{const box=el.closest('.cpk'),multi=!!box.dataset.multi,v=el.dataset.v,hid=box.querySelector('input[type=hidden]'),etc=box.querySelector('.cpe');
    if(multi)el.classList.toggle('on');else box.querySelectorAll('.cpo').forEach(b=>b.classList.toggle('on',b===el));
    box.querySelectorAll('.cpo').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('on')));
    hid.value=[...box.querySelectorAll('.cpo.on')].map(b=>b.dataset.v).join(',');
    if(etc){const on=!!box.querySelector('.cpo.on[data-v="__etc"]');etc.hidden=!on;if(on&&v==='__etc')setTimeout(()=>etc.focus(),0)}
    hid.dispatchEvent(new Event('change',{bubbles:true}))},
};
document.addEventListener('click',e=>{const a=e.target.closest('.tb a,.sd-i');if(a&&a.getAttribute('href').slice(1)===S.route&&S.view){e.preventDefault();S.view=null;sched();window.scrollTo({top:0,behavior:'smooth'});return}
  if(!e.target.closest('.rpop'))document.querySelectorAll('.rpop.open').forEach(x=>x.classList.remove('open'));
  const el=e.target.closest('[data-a]');if(!el)return;const f=ACT[el.dataset.a];if(!f)return;e.preventDefault();f(el,e)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#alert').hidden)$('#alN').click();else if(SH)shAsk();else if(document.activeElement===$('#q')&&$('#q').value){$('#q').value='';onQ()}return}
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&DESK.matches){e.preventDefault();$('#q').focus();$('#q').select();return}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[role=button][data-a]')){e.preventDefault();e.target.click()}});
document.addEventListener('submit',e=>e.preventDefault());
/* 팝업의 한 줄 칸에서 Enter → 저장 */
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||e.isComposing||e.keyCode===229||e.defaultPrevented||!SH||!SH.ok||!SH.onOk||$('#shOk').disabled||!$('#alert').hidden)return;if(!t.matches||!t.matches('#shB input:not([type=checkbox],[type=radio],[type=file],[type=hidden])'))return;e.preventDefault();shOk()});
async function shOk(){if(SH&&SH.edit){const f=SH.edit;shClose();f();return}if(!SH||!SH.onOk)return;document.querySelectorAll('#shF input[type=date]').forEach(dtFix);const bs=[$('#shOk'),$('#shOk2'),$('#shV')],o=SH;bs.forEach(b=>b.disabled=true);let r=false;try{r=await o.onOk($('#shF'),formVals($('#shF')))}catch(err){console.error(err);toast('처리하지 못했어요. 다시 시도해 주세요')}bs.forEach(b=>b.disabled=false);if(r!==false&&SH===o)shClose()}
let qt=0;function onQ(){clearTimeout(qt);qt=setTimeout(()=>{S.q=$('#q').value;if(S.q.trim()){if(S.route!=='search'){S.back=S.route;S.view=null;go('search')}else sched()}else if(S.route==='search')go(S.back||'today')},140)}

/* ───────── 데이터 연결 ───────── */
/* 목록 듣기 · 서버에서 온 첫 소식부터 씀 (연결이 끊겼거나 다른 목록 덕에 일부만 먼저 온 것(fromCache)을 쓰면, 빈칸으로 보고 적은 글이 저장된 글을 덮음) · wait 아직 못 받는 중 */
function onSrv(q,f,er,wait){let on=false;return q.onSnapshot(s=>{if(!on&&s.metadata.fromCache){if(wait)wait();return}if(on&&s.docChanges&&!s.docChanges().length)return;on=true;f(s)},er,{includeMetadataChanges:true})}
let uns=[];
function subCamp(id){if(S.subId&&typeof co_flush==='function')co_flush(1);uns.forEach(f=>{try{f()}catch(e){}});uns=[];
  /* 저장 안 한 표 내용은 기획전마다 따로 */
  {const U=S.ui,D=U.co_drafts||(U.co_drafts={});if(S.subId)D[S.subId]=U.co_draft;U.co_draft=D[id]||{}}
  S.subId=id;S.ui.ed='';['mods','rows','asks','talk','slots'].forEach(k=>{S[k]=[];S.got[k]=false});S.modX=[];S.samp={};S.draft=null;S.got.draft=false;if(!id||!S.db)return;
  S.db.doc('samp/'+id).get().then(s=>{const d=s&&s.exists&&s.data();return d&&d.data?JSON.parse(d.data):fetch('samples/'+encodeURIComponent(id)+'.json').then(r=>r.ok?r.json():{})}).then(j=>{if(S.subId===id&&j&&typeof j==='object'){S.samp=j;sched()}}).catch(()=>{});
  /* 캠페인 기획에 올린 HTML 초안 */
  uns.push(S.db.doc('samp/'+id+'__html').onSnapshot(s=>{if(S.subId!==id)return;S.draft=s&&s.exists?s.data():null;S.got.draft=true;sched()},()=>{S.got.draft=true;sched()}));
  /* 편성 · 광고 · DA는 관리자 · 담당자만 한꺼번에 · MD는 켠 화면만 (mdSync) */
  if(!STAFF())mdSync();
  ['mods','rows','asks','talk',...(STAFF()?['slots']:[])].forEach(k=>uns.push((k==='slots'?onSrv:(q,f,er)=>q.onSnapshot(f,er))(S.db.collection(k).where('camp','==',id),q=>{S[k]=q.docs.map(d=>({id:d.id,...d.data()}));if(k==='mods'){const xs=S.mods.map(cf_fix);/* 항목이 있는 채로 지운 모듈(del)은 따로 두고 양식 수정에서만 보여 줌 */S.modX=xs.filter(m=>m.del);S.mods=xs.filter(m=>!m.del)}if(k==='mods'||k==='rows')co_rnAll();S.got[k]=true;if(k==='slots')sl_auto(id);if(k==='mods'||k==='rows')co_liveMv();sched()},e=>{S.err=(e&&e.code)||'error';sched()})))}
function pickCamp(){const ids=S.camps.map(c=>c.id);let id=S.cid;if(!ids.includes(id)){const sv=LS.get('camp','');if(ids.includes(sv))id=sv;else{const t=tdy(),live=S.camps.filter(c=>String(c.close||'')>=t).sort((a,b)=>String(a.open).localeCompare(String(b.open)));id=(live[0]||[...S.camps].sort((a,b)=>String(b.open||'').localeCompare(String(a.open||'')))[0]||{}).id||null}}
  S.cid=id;if(id!==S.subId)subCamp(id)}
/* 한 번만 하는 정리 (관리자 접속 시) · 지난 단계 형식을 13단계 캘린더로 옮기고, 콘텐츠 ID를 채움 */
function migrate(){if(S.role!=='admin'||!S.db)return;S.camps.forEach(c=>{const up={};
  if(!Array.isArray(c.plan)&&typeof planOf==='function'){up.plan=planOf(c)}
  if(c.contentId==null&&c.id==='hihi2027')up.contentId='100000269';
  /* 예전 팀 이름 → 지금 팀 이름 (참여 팀 칩에 바로 선택되게) */
  if(Array.isArray(c.teams)){const nt=c.teams.map(t=>TEAM_OLD[String(t).replace(/\s/g,'')]||t);if(nt.join('|')!==c.teams.join('|'))up.teams=[...new Set(nt)]}
  if(Object.keys(up).length&&!migrate.done[c.id]){migrate.done[c.id]=1;W.upd('camps/'+c.id,up)}})}
migrate.done={};

/* 방문 기록에 남긴 모듈 {mod, i} → 열어 둘 모듈 */
const mdSt=st=>{if(!st||!st.mod)return null;S.sel[st.mod]=+st.i||0;return {id:st.mod}};
function boot(){
  $('#shOk').addEventListener('click',shOk);$('#shOk2').addEventListener('click',shOk);$('#shV').addEventListener('click',shOk);
  $('#q').addEventListener('input',onQ);
  /* 결과에서 화면을 연 뒤 검색 칸에서 Enter → 결과를 다시 보여 줌 */
  $('#q').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229)onQ()});
  window.addEventListener('hashchange',()=>{let h=location.hash.slice(1);h=OLDR[h]||h;if(/^collect-(products|live)$/.test(S.route)&&h!==S.route)cf_left(S.cid);S.route=ROUTES.includes(h)?h:'';if(editing()&&document.activeElement.blur)document.activeElement.blur();
    /* 다른 화면에서 모듈을 바로 연 경우: 목록 → 모듈 순서로 방문 기록을 남겨, 뒤로 가면 목록이 나옴 */
    const pv=S.pv,st=history.state;S.pv=null;S.view=pv||mdSt(st);if(pv&&pv.id&&h==='collect-products')try{history.pushState({mod:pv.id,i:+S.sel[pv.id]||0},'',location.hash)}catch(e){}
    S.ui.ed='';sched();window.scrollTo(0,0);th_perAsk()});
  DESK.addEventListener('change',()=>sched());
  /* 모듈을 열면 방문 기록이 하나 생겨서 (openMod) 브라우저의 뒤로 가기로도 목록으로 돌아옴 */
  window.addEventListener('popstate',e=>{let h=location.hash.slice(1);h=OLDR[h]||h;if(h!==S.route)return;const v0=S.view;S.view=mdSt(e.state);if(editing()&&document.activeElement.blur)document.activeElement.blur();sched();if(v0&&!S.view)co_toY()});
  (async()=>{let h=location.hash.slice(1);h=OLDR[h]||h;S.route=ROUTES.includes(h)?h:'';if(S.route==='collect-products')S.view=mdSt(history.state);render();
    const slow=()=>{if(S.got.camps)return;S.slow=true;sched()},tm=setTimeout(slow,10000),CL=window.claude;
    const [user,db]=await Promise.all([CL&&CL.use?CL.use('user').catch(()=>null):null,CL&&CL.use?CL.use('db').catch(()=>null):null]);
    if(user){try{S.uid=(await user.id())||''}catch(e){}try{S.role=user.role?(await user.role())||'md':((await user.isOwner())?'admin':'md')}catch(e){}try{if((await user.can('data.write'))===false)S.ro=true}catch(e){}}
    S.db=db;S.boot=false;if(!db){clearTimeout(tm);sched();return}
    if(PF&&PF.joined)toast('담당자로 들어왔어요');else if(PF&&PF.joinErr)toast('지금은 쓸 수 없는 담당자 링크예요. 관리자에게 새 링크를 받아 주세요');else if(PF&&PF.netErr)toast('연결이 불안정해요. 잠시 후 새로고침해 주세요');
    onSrv(db.collection('camps'),q=>{pvRaw=q.docs.map(d=>({id:d.id,...d.data()}));pvSync()},e=>{clearTimeout(tm);S.err=(e&&e.code)||'error';S.got.camps=true;sched()},slow);
    /* 따로 둔 칸을 못 불러오면 화면을 열지 않음 */
    if(STAFF())onSrv(db.collection('slots').where('kind','==','pv'),q=>{const o={};q.docs.forEach(d=>{const x=d.data();if(x&&x.of&&x.scr)(o[x.of]=o[x.of]||{})[x.scr]=x});pvD=o;pvSync()},e=>{S.err=(e&&e.code)||'error';slow();sched()},slow);
    sched()})()}
document.addEventListener('DOMContentLoaded',boot);
