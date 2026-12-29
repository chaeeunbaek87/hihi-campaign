/* v-da.js — DA · 브랜드검색 광고 소재 (route 'slots-da') · 화면 모양 .ad-* 는 v-ad.js, .sl-* 는 v-slots.js와 같이 씀
   위에서 하나를 고름: 기본 정보 / 네이버 브랜드검색 / 메타 · 카카오 DA (소재를 누르면 그 자리에서 펼쳐지고, 오른쪽은 미리보기 또는 MD에게 보낼 요청 글)
   처음에는 보기 상태, 오른쪽 위 '수정'을 누르면 그 자리에서 바로 적고 자동 저장 · 다 쓰면 '표 복사' → 받은 양식에 붙여 넣기 → '신청 완료로 표시'
   적은 내용 = slots/{기획전 id}_da_{info|nv|mk} {camp, kind:'da', ch, 칸마다 글, ok 신청 완료, okH 신청할 때의 내용(그 뒤에 바뀌었는지 비교), upd}
     info · nv = 아래 DA_IF · DA_NF의 f / mk = path 이미지 취합 경로, it 소재 {이름표:{nm 소재명, day 진행일, how 제작 방식, tx 소구 문구, rw 리워드 O · X, cd 카드 O · X,
     cs 상품 코드(한 줄에 하나 · 코드 뒤에 상품명), img 이미지 업로드 O, url 랜딩 링크, memo 비고, o 순서, del 지움}}
   안 적은 칸(null)은 기획전에서 가져온 값을 보여 줌 (da_auto) · 기획전이 바뀌면 함께 바뀜
   담당자 = samp/_da {who} · 모든 기획전이 함께 씀 (사람 이름 · 서버 주소는 코드에 적지 않음 · GitHub은 누구나 볼 수 있음)
   메모 = camps.daMemo */
css(`
.ad-g.da-w{grid-template-columns:minmax(0,1fr)}
/* 값의 왼쪽 끝을 바깥 줄과 펼친 소재 안의 줄이 같은 선에 (28 + 124 + 20 = 28 + 20 + 104 + 20) */
.da-f{--k:124px}
/* 소재 줄과 오른쪽 끝을 맞춤 */
.da-f[data-da=mk]>.ad-r .ad-v{max-width:none}
/* 넓은 화면에서는 두 줄로 나란히 · 소재 보기는 한 줄로 (상품명이 좁은 칸에서 쪼개지지 않게) */
.da-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px;align-items:start}
.ad-f:not(.gx) .da-d .da-2{grid-template-columns:minmax(0,1fr)}
.da-2>div{min-width:0}
.ad-ta.da-l,.ad-ta.da-s{min-height:62px;padding:5px 12px;border-radius:7px;line-height:26px}
.ad-ta.da-s{min-height:36px}
/* 소재 목록 · 한 줄에 상품 · 리워드 · 카드 · 이미지까지 */
.da-h,.da-b{display:grid;grid-template-columns:minmax(0,1fr) repeat(4,72px) 18px;align-items:center;gap:0 8px}
.da-h{margin-top:6px;padding:14px 20px 0;border-top:1px solid var(--ln);font-size:13.5px;line-height:20px;color:var(--ink2);text-align:center}
.da-h span:first-child{text-align:left}
.da-i{margin-top:10px;border-radius:14px;box-shadow:inset 0 0 0 1px var(--ln)}
.da-i.on{box-shadow:inset 0 0 0 2px var(--tint)}
.da-b{width:100%;min-height:68px;padding:12px 20px;border:0;border-radius:14px;background:none;color:inherit;font-size:15.5px;line-height:22px;text-align:center}
.da-i:not(.on) .da-b:hover{background:var(--hover)}
.da-b .n{min-width:0;text-align:left}
.da-b .n b,.da-b .n small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.da-b .n b{font-size:16.5px;font-weight:700;line-height:24px;letter-spacing:-.2px}
.da-b .n b.e{color:var(--ink2);font-weight:600}
/* 펼친 소재의 이름은 끝까지 */
.da-i.on .da-b .n b{white-space:normal;word-break:keep-all;overflow-wrap:anywhere}
.da-b .n small{display:-webkit-box;white-space:normal;-webkit-box-orient:vertical;-webkit-line-clamp:2;word-break:keep-all;font-size:14px;line-height:20px;color:var(--ink2)}
.da-b .v{font-variant-numeric:tabular-nums}.da-b .v.e{color:var(--ink3)}.da-b .v.z{font-size:13.5px;color:var(--ink2)}.da-b .v.r{color:var(--red);font-weight:600}
.da-b .v small{display:block;font-size:13px;font-weight:500;line-height:17px}
.da-b svg{width:16px;height:16px;color:var(--ink3)}
/* 펼친 소재 · 문구는 바로 아래에 있어서 이름만 */
.da-i.on .da-b{cursor:default}.da-i.on .da-b :is(.n small,svg){display:none}
.da-d{--k:104px;padding:0 20px 6px}
.da-d>.ad-r .ad-v{max-width:none}
.da-d .ad-0{padding:26px 0 30px}
.da-ft{display:flex;align-items:center;gap:12px;min-height:60px;padding:12px 0;border-top:1px solid var(--ln)}
/* 다음 소재 이름이 길면 …으로 줄임 */
.da-ft .co-mb{display:block;flex:0 1 auto;min-width:0;margin-left:auto;overflow:hidden;text-overflow:ellipsis;line-height:32px}
.da-ft .lk{flex:none;padding:0;border:0;background:none;color:var(--red);font-size:14.5px;white-space:nowrap}
.da-ad{padding:14px 0 12px}
/* 상품 코드 · 앞 3개는 썸네일 */
.da-ps{max-width:520px;margin:0;padding:0;list-style:none;counter-reset:p}
.da-ps li{display:flex;align-items:baseline;gap:12px;counter-increment:p}
.da-ps li::before{content:counter(p);flex:none;width:16px;color:var(--ink3);font-size:13.5px;font-variant-numeric:tabular-nums}
.da-ps .c{flex:none;font-variant-numeric:tabular-nums}
.da-ps .m{min-width:0;color:var(--ink2);font-size:15px}
.da-c{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px}
.da-c .ad-c{flex:none;margin:0 2px}
.da-c .co-mb{height:30px;font-size:13.5px}
/* 미리보기 */
.da-v{display:grid;gap:14px}
.da-v .h{display:flex;align-items:center;gap:10px;margin:0;font-size:14px;line-height:19px}
.da-v .h b{display:block;font-weight:600}.da-v .h small{display:block;font-size:12.5px;color:var(--ink2)}
.da-v .h .ad-hi{width:36px;height:36px;border-radius:10px;font-size:18px}
.da-v .im{aspect-ratio:8/7;border-radius:12px}
.da-v .im .sl-ov span{white-space:pre-wrap}
.da-th{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.da-th i{aspect-ratio:1;border-radius:10px}
.da-th span{display:-webkit-box;margin-top:6px;overflow:hidden;font-size:13px;line-height:18px;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:anywhere}
.da-nv{display:grid;grid-template-columns:43% minmax(0,1fr);align-items:start;gap:14px}
.da-nv .sl-kv{aspect-ratio:1}
.da-nv b{display:block;font-size:17px;font-weight:700;line-height:24px;overflow-wrap:anywhere}
.da-nv p{margin:4px 0 0;font-size:14px;line-height:21px;white-space:pre-wrap;overflow-wrap:anywhere}
.da-ns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding-top:14px;border-top:1px solid var(--ln)}
.da-ns .sl-kv{aspect-ratio:16/9;margin-bottom:8px;border-radius:10px}
.da-ns b{display:block;font-size:14.5px;font-weight:600;line-height:20px;overflow-wrap:anywhere}
.da-ns span{display:block;margin-top:2px;font-size:13px;line-height:18px;color:var(--ink2);white-space:pre-wrap;overflow-wrap:anywhere}
/* MD에게 보낼 요청 글 */
.da-q{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;margin:0 0 14px}
.da-q>span{display:flex;align-items:center;gap:8px;font-size:14.5px;color:var(--ink2);white-space:nowrap}
.da-q .th-in{width:136px;height:34px;font-size:15px}.da-q .th-in.t{width:72px}
/* 취합 상품에서 고르기 */
.rf-srch.da-sr{max-width:none;margin:0 0 12px}.da-sr input{font-size:15px}
.da-pk{max-height:min(56vh,520px);overflow-y:auto}.da-p0{margin:28px 0;text-align:center;font-size:14.5px;color:var(--ink2)}
.da-p{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:.5px solid var(--sep);cursor:pointer}
.da-p[hidden]{display:none}.da-p:last-child{border-bottom:0}.da-p:hover{background:var(--hover)}
.da-p input{flex:none;width:18px;height:18px;margin:0;accent-color:var(--tint)}
.da-p b{font-size:15px;font-weight:600;line-height:21px}.da-p small{display:block;font-size:13px;line-height:18px;color:var(--ink2)}
.da-p span{min-width:0;overflow-wrap:anywhere}
@media (max-width:1919px){.da-d .da-2{grid-template-columns:minmax(0,1fr)}}
/* 창이 낮으면 이미지를 조금 낮춰서 아래 안내까지 한눈에 */
@media (min-width:900px) and (max-height:940px){.da-v .im{aspect-ratio:4/3}}
/* 화면 읽기에는 PC에서도 무엇의 값인지 함께 */
@media (min-width:900px){.da-b .v{position:relative}.da-b .v::before{content:attr(data-l)' ';position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
@media (max-width:1599px){.da-f{--k:120px}.da-2{grid-template-columns:minmax(0,1fr)}.da-h,.da-b{grid-template-columns:minmax(0,1fr) repeat(4,54px) 18px;gap:0 6px}.da-h{padding:14px 16px 0}.da-b{padding:12px 16px}.da-d{padding:0 16px 6px}}
/* 창을 반으로 나눠 쓸 때: 위 세 칸의 이름이 잘리지 않게 */
@media (min-width:900px) and (max-width:1199px){.da-t b{white-space:normal;word-break:keep-all}}
@media (max-width:899px){
 .da-t b{display:flex;align-items:center;justify-content:center;min-height:40px;white-space:normal;word-break:keep-all}
 .da-h{display:none}.da-i{margin-top:12px}
 /* 이름과 문구 아래에 네 칸 · 칸마다 이름 아래에 값 · 아직 아무것도 안 적은 소재는 이름만 */
 .da-b{position:relative;grid-template-columns:repeat(4,minmax(0,1fr));align-items:start;align-content:center;gap:6px 8px;padding:12px 14px}
 .da-b .n{grid-column:1/-1;padding-right:26px}.da-b svg{position:absolute;top:18px;right:14px}
 .da-b .v{font-size:14px;text-align:left;white-space:nowrap}.da-b .v.z{color:var(--ink)}.da-b .v::before{content:attr(data-l);display:block;color:var(--ink2);font-size:12.5px;font-weight:400;line-height:18px}
 .da-i:not(.on) .da-b:not(:has(.v:not(.e))) .v{display:none}.da-i:not(.on) .da-b:not(:has(.v:not(.e))) svg{top:50%;margin-top:-8px}
 .da-ft .lk{margin:-12px 0;padding:12px 16px 12px 0}.da-pk{max-height:calc(100dvh - 180px)}
 .da-d{padding:0 14px 4px}.da-ps li{gap:8px}
 .ad-f:not(.gx) .da-d .ad-r.c{grid-template-columns:minmax(0,1fr) auto}}
`);
const DA={
  info:{t:'기본 정보',ic:sv('<rect x="5" y="4" width="14" height="16" rx="2.200"/><path d="M8.500 8.500h7M8.500 12h7M8.500 15.500h4"/>')},
  nv:{t:'네이버 브랜드검색',ic:sv('<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5M8 9.300h5M8 11.900h3"/>')},
  mk:{t:'메타 · 카카오 DA',ic:sv('<rect x="4" y="3.500" width="16" height="11" rx="2.200"/><path d="M4.500 12.500l4-3.500 3.500 3 3-2.500 4.500 4"/><rect x="4" y="17" width="4" height="3.500" rx="1"/><rect x="10" y="17" width="4" height="3.500" rx="1"/><rect x="16" y="17" width="4" height="3.500" rx="1"/>')}};
const DA_K=Object.keys(DA),da_ch=()=>DA[S.ui.da_ch]?S.ui.da_ch:'info';
/* 칸 · f 저장 이름, l 화면의 이름, x 받은 양식의 이름, m 1 여러 줄 · 2 링크, n 최대 글자 수(띄어쓰기 빼고), p 빈칸 안내 */
const DA_IF=[[{f:'per',l:'기간',p:'예: 1.4~10'},{f:'nm',l:'기획전명'},{f:'th',l:'테마',m:1},{f:'cp',l:'기획전 구성',m:1,p:'- 내용:\n- MD:'},{f:'url',l:'랜딩 링크',m:2}],
  [{f:'dc',l:'할인율',x:'할인율 (~OO%)',p:'예: ~70%'},{f:'cu',l:'쿠폰 혜택',m:1},{f:'cd',l:'카드 혜택',m:1},{f:'pt',l:'적립 혜택',m:1},{f:'ev',l:'이벤트',m:1},{f:'rl',l:'일자별 릴레이 혜택',m:1},{f:'et',l:'기타 소구 포인트',x:'기타 주요 소구 포인트',m:1}]];
const DA_NF=[{f:'mt',l:'메인 제목',x:'상단 메인 소구 문구_제목'},{f:'mc',l:'메인 카피',x:'상단 메인 소구 문구_카피',m:1,p:'완성된 카피가 아니어도 돼요'},
  ...[1,2].flatMap(i=>[{f:'t'+i,l:i+'번 썸네일 제목',x:i+'번 썸네일_제목 (~7자)',n:7},{f:'c'+i,l:i+'번 썸네일 내용',x:i+'번 썸네일_내용 (PC)',m:1}])];
const DA_MH=['진행일','소재명','제작 방식','광고 이미지 내 소구문구 + 혜택\n구체적으로 적어주세요\nOO% 할인, OO% 특가, 단독 아이템 등','리워드 적용 여부','카드 적용\n여부','하단 상품 코드 5개 이상 ~\n앞 3개 코드는 상품 썸네일이\n광고에 그대로 노출\n3개 통일성 필요 + 감도','이미지 업로드 여부\n(상단 경로)','기획전 랜딩 링크','비고'];
/* 기본 구성 · KV 소재 1개 + 기획 소재 3종 (이름표를 정해 두어 두 사람이 함께 적어도 한 소재로 모임) */
const DA_KV='키비주얼 + 혜택 강조',DA_IT=['kv','p1','p2','p3'],DA_MIN=5;

/* ───────── 불러오기 · 저장 (칸마다 자동 · 저장기는 core.js의 saver) ───────── */
const DA_FX='samp/_da';let da_fx=null,da_rdy=false;
function da_load(){if(da_rdy||!S.db)return;da_rdy=true;S.db.doc(DA_FX).onSnapshot(s=>{da_fx=s&&s.exists?s.data():{};sched()},()=>{da_fx=da_fx||{};sched()})}
const da_p=(ch,cid)=>'slots/'+(cid||S.cid)+'_da_'+ch;
const da_d=ch=>{const p=da_p(ch);return SVD.get(p,S.slots.find(s=>'slots/'+s.id===p))};
const da_who=()=>String(SVD.get(DA_FX,da_fx).who||'').trim();
/* 저장한 값이 돌아오기 전에 예전 글이 잠깐 보이지 않게 화면의 값도 바꿈 */
const SVD=saver(async(p,d)=>{const m=/^slots\/(.+)_da_(\w+)$/.exec(p),o={...(m?{camp:m[1],kind:'da',ch:m[2]}:{}),...d,upd:Date.now()};if(!(await W.upd(p,o)))return false;
  if(!m)da_fx=mgo(da_fx,o);else if(S.subId===m[1]){const id=p.slice(6),s=S.slots.find(x=>x.id===id);if(s)Object.assign(s,mgo(s,o));else S.slots.push({id,...clean(o)})}return true});
/* 칸 이름 x = 'fx:who' · 'info:nm' · 'mk:path' · 'mk:{소재}:{칸}' */
const da_at=x=>{const [ch,a,b]=x.split(':');return ch==='fx'?[DA_FX,[a]]:[da_p(ch),b?['it',a,b]:[a]]};
/* 내가 적는 소재를 다른 사람이 지웠어도 계속 적으면 다시 살아남 (del:0) */
const da_put=(x,v,now)=>{const [p,ks]=da_at(x),d=ks.reduceRight((o,k)=>({[k]:o}),v);if(d.it)d.it[ks[1]].del=0;return SVD.put(p,d,now)};
/* 완료: 추가만 하고 비워 둔 소재는 지움 · 다른 사람이 막 추가한 소재는 그대로 (내가 추가했거나 10분이 지난 것만 · 이름표에 만든 때가 들어 있음) */
ED_END.push(async()=>{if(S.ui.ed!=='slots-da')return true;const xs=da_its().filter(x=>!DA_IT.includes(x._k)&&!da_on(x)&&((S.ui.da_nw||{})[x._k]||Date.now()-parseInt(x._k.slice(1,-4),36)>6e5));if(xs.length)SVD.put(da_p('mk'),{it:Object.fromEntries(xs.map(x=>[x._k,{del:1}]))});return SVD.all()});

/* ───────── 기획전에서 가져오는 값 ───────── */
/* 기간 · 1.4~10 (달이 다르면 1.28~2.3) */
const da_per=(c,s)=>{const a=pd(c.open),b=pd(c.close),f=d=>d.getMonth()+1+s+d.getDate();return !a?'':!b||c.open===c.close?f(a):f(a)+'~'+(a.getMonth()===b.getMonth()&&a.getFullYear()===b.getFullYear()?b.getDate():f(b))};
const da_ben=(c,re,no)=>L(c.benefits).map(SP).filter(x=>x[0]&&re.test(x[0])&&!(no&&no.test(x[0]))).map(x=>x[0]+(x[1]?' ('+x[1]+')':'')).join('\n');
/* 보고 자료 메모의 '- 내용:' · '- MD:' 줄 ('- 내용:'이 있는 메모만 · 보고 자료가 먼저) */
function da_rep(c){const xs=th_notes(c).map(n=>({b:n.id==='n_rep'||/보고/.test(n.t||''),l:htmlText(String(n.html||'')).split('\n').map(s=>s.trim()).filter(s=>/^-\s*(내용|MD)\s*:/i.test(s))})).filter(x=>x.l.some(s=>/^-\s*내용/.test(s))),x=xs.find(x=>x.b)||xs[0];return x?x.l.join('\n'):''}
const DA_AU={per:c=>da_per(c,'.'),nm:c=>String(c.name||'').trim(),th:c=>rf_themeOf(c),cp:da_rep,url:c=>cidUrl(c.contentId,c.open),cu:c=>da_ben(c,/쿠폰/),cd:c=>da_ben(c,/카드|즉시\s*할인/,/쿠폰/),pt:c=>da_ben(c,/적립/),
  ev:c=>{const xs=L(c.events).map(SP).filter(x=>x[0]);return xs.map((x,i)=>(xs.length>1?String.fromCharCode(9312+i)+' ':'')+x[0]+(x[2]?' ('+x[2]+')':'')).join('\n')}};
/* 이미지 취합 경로 · 서버 주소는 기획전의 '이미지 경로'에서 */
const da_dir=c=>{const h=sl_root(c);return (h?h+'\\':'')+['7. 플랫폼전략팀','4. 전관 기획전',sl_y(c),da_v('info:nm').replace(/[\\/:*?"<>|]/g,' ').trim()||'기획전명','광고용 이미지'].join('\\')};
function da_auto(x){const c=C(),[ch,a,b]=x.split(':');return ch==='info'?DA_AU[a]?DA_AU[a](c):'':x==='nv:mt'?da_v('info:nm').trim():x==='mk:path'?da_dir(c):b==='day'?da_per(c,'/'):b==='url'?da_v('info:url'):x==='mk:kv:nm'?DA_KV:''}
/* 화면에 보여 줄 값 · 링크와 경로는 지우면 다시 가져온 값, 다른 칸은 지우면 빈칸 */
const da_al=x=>/:(url|path)$/.test(x);
/* 직접 적은 값 (없으면 null) */
const da_ow=x=>{const [p,ks]=da_at(x);let o=p===DA_FX?SVD.get(DA_FX,da_fx):da_d(x.split(':')[0]);for(const k of ks)o=isOb(o)?o[k]:null;return o==null||da_al(x)&&!String(o).trim()?null:String(o)};
function da_v(x){const v=da_ow(x);return v==null?da_auto(x):v}

/* ───────── 소재 · 상품 코드 ───────── */
/* 추가만 하고 비워 둔 소재는 수정할 때만 보임 */
const da_its=()=>{const it=da_d('mk').it||{},ed=edOn('slots-da');return [...DA_IT.map((k,i)=>({o:i,...it[k],_k:k})),...Object.entries(it).filter(([k,x])=>!DA_IT.includes(k)&&isOb(x)).map(([k,x])=>({...x,_k:k}))].filter(x=>!x.del&&(ed||DA_IT.includes(x._k)||da_on(x))).sort((a,b)=>(a.o||0)-(b.o||0)||(a._k<b._k?-1:1))};
/* 소재의 칸 · 받은 표의 순서대로 */
const DA_XF=['day','nm','how','tx','rw','cd','cs','img','url','memo'],da_on=x=>DA_XF.some(f=>String(x[f]||'').trim());
const da_cur=()=>{const xs=da_its();return xs.find(x=>x._k===S.ui.da_it)||xs[0]||null};
/* 화면에 펼쳐 둔 소재 · 다른 사람이 지웠어도 적는 동안에는 그 소재로 */
const da_op=()=>{const b=$('.da-i.on'),k=b&&b.dataset.k;return k?{...(da_d('mk').it||{})[k],_k:k}:da_cur()};
/* 넘어가려는 소재를 다른 사람이 방금 지웠으면 알리고 지금 소재에 그대로 (다른 소재가 열려 글이 그리로 들어가지 않게) */
const da_gone=k=>{if(da_its().some(x=>x._k===k))return false;sched();toast('다른 담당자가 지운 소재예요');return true};
const da_nm=x=>da_v(`mk:${x._k}:nm`).trim();
/* 이름을 아직 안 적은 소재 */
const da_nm0=x=>da_nm(x)||(x._k==='kv'?'KV 소재':('기획 소재 '+(da_its().filter(y=>y._k!=='kv').findIndex(y=>y._k===x._k)+1||'')).trim());
/* 상품 코드 읽기 · 한 줄에 하나, 붙여 넣은 글에서 코드와 상품명을 나눔 · 이름이 없으면 취합한 상품에서 찾음 */
const DA_CD=/\b\d{2}[0-9A-Za-z]\d{7}\b/g,da_tr=s=>{s=s.replace(/^[\s\-–—:;|,/·.)\]"]+|[\s\-–—:;|,/·(["]+$/g,'').replace(/\s+/g,' ');return /[\p{L}\p{N}]/u.test(s)?s:''};
/* DA_NO 번호만 있는 글(1. · ①) · DA_CX 자릿수가 틀린 코드나 다른 주소로 보이는 글 (상품명으로 읽지 않고, 표에도 남겨 알아보게) */
const DA_NO=/^[\s\d.()•·*\-–—①-⑳]*$/,DA_CX=/:\/\/|(?<![0-9A-Za-z])(?=(?:[A-Za-z]*\d){4})[0-9A-Za-z]{7,12}(?![0-9A-Za-z])/;
const da_pn=c=>{const r=S.rows.find(r=>r.f&&r.f.name&&pcode(r.f.code)===c);return r?String(r.f.name).replace(/\s+/g,' ').trim():''};
/* 상품 페이지 링크는 상품 코드만 남김 · 카카오톡에서 복사한 말머리([이름] [오후 2:14])와 엑셀 첫 칸의 줄 번호는 뺌 */
const DA_PU=/https?:\/\/[^\s,;]*?\b(\d{2}[0-9A-Za-z]\d{7})\b(?:[/?#&][^\s,;]*)?/g,DA_KT=/^(?:\[[^\]\n]+\] ?\[(?:오전|오후) ?\d{1,2}:\d{2}\] ?)+|^[ \t]*\d{1,3}\t/gm;
/* 함께 적은 칸 이름(상품코드: · 상품명:)은 상품명으로 읽지 않음 · 칸 이름만 있는 줄(엑셀 머리글)은 뺌 */
const DA_LW='(?:상품\\s?(?:코드|번호|명|이름|링크)|품번)',DA_L0=new RegExp('^(?:'+DA_LW+'\\s*[:：]\\s*)+'),DA_L1=new RegExp('(^|[\\s/|,·(\\[])'+DA_LW+'\\s*[:：]\\s*','g'),DA_L2=new RegExp('(^|[\\s/|,·(\\[])'+DA_LW+'\\s*$'),DA_HD=new RegExp('^(?=.*'+DA_LW+')[\\s|,/·:：();.-]*(?:(?:'+DA_LW+'|No\\.?|번호|순번|브랜드명?|카테고리|가격|정상가|판매가|할인가|할인율|이미지|비고)[\\s|,/·:：();.-]*)+$','i');
const da_lb=s=>{let p;do{p=s;s=da_tr(s.replace(DA_L1,'$1').replace(DA_L2,'$1'))}while(s!==p);return DA_HD.test(s)?'':s};
function da_cs(t){let xs=[];const seen={};String(t||'').replace(DA_KT,'').replace(DA_PU,' $1 ').split('\n').forEach(l=>{const ms=[...l.matchAll(DA_CD)];if(!ms.length){const s=l.trim(),n=s.replace(DA_L0,'');if(n&&!DA_HD.test(n))xs.push({t:n,lb:/^상품\s?(?:명|이름)/.test(s)});return}
  /* g 코드 앞 · 사이 · 뒤의 글 (맨 앞의 번호는 뺌) · 마지막 코드 뒤에 글이 없고 앞에 있으면 이름이 코드 앞에 적힌 줄 (둘째 코드부터 모두 쉼표나 / 바로 뒤에 있으면 코드 뒤에 적은 줄) */
  const g=[];let i=0;ms.forEach(m=>{g.push(da_lb(l.slice(i,m.index)));i=m.index+m[0].length});g.push(da_lb(l.slice(i)));if(DA_NO.test(g[0]))g[0]='';
  /* 코드 여러 개 앞에만 적은 글은 묶음 이름이라 따로 한 줄로 */
  if(g[0]&&ms.length>1&&!g.slice(1).some(Boolean)){xs.push({t:g[0]});g[0]=''}const sp=m=>/[,/|;]\s*$/.test(l.slice(0,m.index)),bf=g[0]&&!g[ms.length]&&(sp(ms[0])||!ms.slice(1).every(sp));
  /* 같은 코드가 또 나오면 한 번만 · 이름이 다르면 이어 붙임 */
  ms.forEach((m,j)=>{const c=m[0].toUpperCase(),n=bf?g[j]:[j?'':g[0],g[j+1]].filter(Boolean).join(' '),s=seen[c];if(!s)xs.push(seen[c]={c,n});else if(n&&!s.n.split(' / ').includes(n))s.n=[s.n,n].filter(Boolean).join(' / ')})});
  /* 이름과 코드를 한 줄씩 번갈아 적은 글이면 짝지음 (코드가 하나뿐일 때는 '상품명:'이라고 적었을 때만)
     코드 앞뒤에 모두 글이 있어 어느 쪽이 이름인지 알 수 없으면 적은 그대로 둠 */
  const cs=xs.filter(x=>x.c);
  if(cs.length&&cs.every(x=>!x.n)){const at=(n,lb)=>xs.every((x,i)=>{const y=xs[i+n];return !x.c||!!y&&y.t!=null&&(!lb||y.lb)&&!DA_CX.test(y.t)}),pr=lb=>at(1,lb)-at(-1,lb),d=pr(1)||(cs.length>1?pr(0):0);
    if(d)xs=xs.flatMap((x,i)=>x.c?[{c:x.c,n:DA_NO.test(xs[i+d].t)?'':da_lb(xs[i+d].t)}]:(xs[i-d]||{}).c?[]:[x])}
  return xs.map(x=>x.c?{c:x.c,n:x.n||da_pn(x.c)}:{t:x.t})}
/* 고를 수 있는 취합 상품 (지운 모듈의 상품은 뺌) */
const da_rs=()=>S.rows.filter(r=>r.f&&pcode(r.f.code)&&modById(r.mod)&&co_live(r));
const da_csT=xs=>xs.map(x=>x.t||x.c+(x.n?' '+x.n:'')).join('\n');
const da_n=x=>da_cs(x.cs).filter(y=>y.c).length;
/* 받은 양식의 상품 코드 칸에는 코드만 (코드가 아직 하나도 없으면 적은 글) */
const da_cO=t=>{const a=da_cs(t),k=a.some(y=>y.c);return a.filter(y=>y.c||!k||DA_CX.test(y.t)).map(y=>y.c||y.t).join('\n')};
const da_need=x=>x._k==='kv'?0:Math.max(0,DA_MIN-da_n(x));
/* 하나라도 넣은 뒤에 모자라면 빨갛게 */
const da_cnt=x=>{const n=da_n(x),k=n?da_need(x):0;return `<span${k?' class="r"':''}>${n?n+'개'+(k?` · ${k}개 더`:''):x._k==='kv'?'없어도 돼요':DA_MIN+'개 이상'}</span>`};

/* ───────── 받은 양식 그대로의 표 (엑셀에 붙여 넣기) ───────── */
const da_len=t=>ad_len(String(t||'').replace(/\s+/g,''));
const da_row=x=>DA_XF.map(f=>f==='cs'?da_cO(x.cs):da_v(`mk:${x._k}:${f}`).trim());
function da_rows(ch){const g=(ch,xs)=>xs.map(x=>[x.x||x.l,da_v(ch+':'+x.f).trim()]);
  if(ch==='info')return [['구분','내용 작성'],...g('info',DA_IF[0]),['',''],...g('info',DA_IF[1])];
  if(ch==='nv')return [['구분','내용 작성 (완성된 카피일 필요 X)'],...g('nv',DA_NF)];
  return [DA_MH,...da_its().filter(da_on).map(da_row)]}
/* 표로 복사 · 엑셀에서 한 칸 안의 줄바꿈이 다른 칸으로 나뉘지 않게, 코드가 숫자로 바뀌지 않게
   top 표 위에 붙는 한 줄 (이미지 취합 경로) · 긴 경로 때문에 아래 표의 첫 칸이 넓어지지 않게 따로 된 표로 */
async function da_cp(rows,msg,top){const q=s=>/[\t\n"]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s,txt=[...(top?[top]:[]),...rows].map(r=>r.map(q).join('\t')).join('\n'),two=rows[0].length===2;
  const td=(s,h)=>`<td style="border:1px solid #C8C8CE;padding:6px 10px;vertical-align:top;mso-number-format:'\\@'${h?';background:#F2F2F5;font-weight:bold':''}">${esc(s).replace(/\n/g,'<br style="mso-data-placement:same-cell">')}</td>`;
  const tb=(xs,h)=>'<table style="border-collapse:collapse;font-size:14px">'+xs.map((r,i)=>'<tr>'+r.map((s,j)=>td(s,h(i,j))).join('')+'</tr>').join('')+'</table>',html=(top?tb([top],(i,j)=>!j):'')+tb(rows,(i,j)=>!i||two&&!j);
  try{if(window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write){await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html],{type:'text/html'}),'text/plain':new Blob([txt],{type:'text/plain'})})]);toast(msg);return}}catch(e){}
  copy(txt,msg)}

/* ───────── 상태 ───────── */
const da_any=ch=>{const d=da_d(ch);return ch==='info'?DA_IF.flat().some(x=>d[x.f]!=null):ch==='nv'?DA_NF.some(x=>String(d[x.f]||'').trim()):da_its().some(da_on)};
/* 신청할 것이 있는지 · 기본 정보는 기획전에서 가져온 테마 · 구성 · 혜택 · 이벤트도 셈 (기간 · 이름 · 링크는 늘 들어 있어서 뺌) */
const da_has=ch=>!!da_d(ch).ok||da_any(ch)||ch==='info'&&['th','cp','cu','cd','pt','ev'].some(f=>da_v('info:'+f).trim());
/* 신청할 때의 내용 · 적힌 칸만 비교 (표 머리글을 다듬거나 칸이 늘어도 '신청 후 바뀜'이 되지 않게) */
const da_sig=ch=>{const g=xs=>xs.filter(x=>x[1]);return pc_hash(JSON.stringify(ch==='mk'?[da_v('mk:path').trim(),...da_its().filter(da_on).map(x=>g(da_row(x).map((v,i)=>[DA_XF[i],v])))]:g((ch==='info'?DA_IF.flat():DA_NF).map(x=>[x.f,da_v(ch+':'+x.f).trim()]))))};
/* 대표 문구를 적었는지 · 네이버는 메인 카피, 메타 · 카카오는 소재 하나의 소구 문구 */
const da_tx=ch=>ch==='nv'?!!da_v('nv:mc').trim():ch!=='mk'||da_its().some(x=>da_v(`mk:${x._k}:tx`).trim());
/* '' 작성 전 · p 작성 중(대표 문구가 아직) · w 신청 전 · k 신청 완료 · r 신청한 뒤 바뀜 (말은 v-ad.js의 AD_ST) */
const da_st=ch=>{const d=da_d(ch);return d.ok?STAFF()&&d.okH&&d.okH!==da_sig(ch)?'r':'k':!da_has(ch)?'':da_tx(ch)?'w':'p'};

/* ───────── MD에게 보낼 요청 글 ───────── */
/* 마감 · 처음에는 내일 (쉬는 날이면 그다음 날) */
function da_due(){let d=addD(tdy(),1);while([0,6].includes(pd(d).getDay())||/(01-01|03-01|05-05|06-06|08-15|10-03|10-09|12-25)$/.test(d))d=addD(d,1);return d}
/* 고친 마감은 그 기획전에서 그날만 (다른 기획전이나 다음 날의 글에 남지 않게) · 지난 날짜는 쓰지 않음 · 날짜를 비우면 '빠른 시일 안에'
   연말에 월 · 일만 고쳐 올해 1월이 되면 내년 1월로 읽음 (두 달 안일 때만) */
const da_q0=()=>{const q=S.ui.da_q;return q&&q.c===S.cid&&q.on===tdy()?q:{}};
const da_ny=d=>{if(!d||d>=tdy()||!pd(d))return d;const n=[0,1].map(i=>+tdy().slice(0,4)+i+d.slice(4)).find(x=>x>=tdy());return n&&pd(n)&&dd(n)<=60?n:d};
const da_q=()=>{const q=da_q0(),d=da_ny(q.d);return {d:d===''||d>=tdy()&&pd(d)?d:da_due(),t:q.t==null?'3시':q.t}};
/* 영어로 끝나는 이름은 읽는 소리를 알 수 없어서 'COS 상품을' · %는 '퍼센트를' */
const da_eul=s=>{if(/%[^0-9A-Za-z가-힣%]*$/.test(s||''))return '를';const c=String(s||'').replace(/[^0-9A-Za-z가-힣]+$/,'').slice(-1);return /[가-힣]/.test(c)?(c.charCodeAt(0)-44032)%28?'을':'를':/[013678]/.test(c)?'을':/[2459]/.test(c)?'를':' 상품을'};
/* 상품이 모자라면 상품까지, 아니면 이미지만 (이미지를 이미 올렸으면 적립 · 카드 확인만) */
const da_qt=x=>{const t=(S.ui.da_qt||{})[S.cid+x._k];return t||(da_need(x)?'more':'img')};
function da_rq(x){const c=C(),q=da_q(),nm=da_nm(x)||'(소재명)',d=pd(q.d),n=d?dd(q.d):null,md2=d?`${d.getMonth()+1}/${d.getDate()}`:'',w=d?WK[d.getDay()]:'',day=n===0?'오늘':n===1?'내일':'';
  const tx=da_v(`mk:${x._k}:tx`).split('\n').map(s=>s.trim()).filter(Boolean).join(' / ')||'(소구 문구)',pr=(/(\d+(?:\.\d+)?)\s*%/.exec(da_v('info:cd'))||[])[1],xs=da_cs(x.cs),ls=xs.map(y=>y.t||y.c+(y.n?' '+y.n:'')),k=xs.filter(y=>y.c).length,need=DA_MIN-k;
  const ad=['','■ 광고 문구: '+tx,'■ 광고 예시 이미지: 아래','','[요청 사항]'],yn=['- H.Point 적립: 가능 / 불가',`- 카드 ${pr?pr+'% ':''}할인: 가능 / 불가`],end='참고용 광고 이미지 첨부드립니다. 감사합니다!';
  if(da_qt(x)==='more')return [`안녕하세요! ${nm}${da_eul(nm)} 카톡/메타 광고 소재로 사용하려고 하는데, ${need>0?`상품이 최소 ${DA_MIN}개 있어야 광고가 가능하다고 해서 `:''}${!d?'빠른 시일':day||`${md2}(${w})`}${d?'까지':' 안에'} 추가 자료 요청드릴 수 있을까요?`,...ad,
    `1. ${k?'추가 ':''}상품코드 ${need>0?`${need}개 이상 (광고 최소 ${DA_MIN}개 필요)`:''}`.trim(),'2. 광고용 상품 이미지','3. 아래 항목 확인',...yn,'',...(ls.length?[k?`[현재 상품코드 ${k}개]`:'[현재 상품]',...ls,'']:[]),'일부 상품만 불가한 경우 해당 상품코드도 함께 부탁드립니다.',end].join('\n');
  const tm=String(q.t).trim().replace(/\s*까지$/,''),by=d?(day?`${day}(${md2}, ${w})`:`${md2}(${w})`)+(tm?' '+tm:''):'',im=x.img==='O';
  return [`안녕하세요! ${nm}${da_eul(nm)} 카톡/메타 광고 소재로 사용하려고 하여 요청드립니다.`,(by?by+'까지 ':'빠른 시일 안에 ')+'확인 부탁드립니다.',...ad,...(im?[]:['1. 상품 이미지 업로드','공유폴더에 아직 이미지가 없어 업로드 부탁드립니다.',String(c.folder||'').trim()||'(공유폴더 경로)','']),
    (im?'':'2. ')+'아래 항목 중 불가한 내용이 있으면 꼭 말씀 부탁드립니다.',...yn,'※ 일부 상품만 불가한 경우 해당 상품코드도 함께 부탁드립니다.','',...(ls.length?['[광고 상품코드]',...ls,'']:[]),end].join('\n')}

/* ───────── 화면 ───────── */
/* 양식과 오른쪽 칸이 나란히 보이는 너비 */
const DA_SIDE=matchMedia('(min-width:1200px)');
const da_no=t=>`<span class="sl-0">${t||'–'}</span>`;
const da_r=(l,v,s,x)=>`<div class="ad-r${x?' c':''}"><div class="ad-k">${l}${s?`<small>${s}</small>`:''}</div><div class="ad-v">${v}</div>${x?`<button type="button" class="sl-cp" data-a="daCp" data-x="${x}" data-l="${l}" aria-label="${l} 복사">복사</button>`:''}</div>`;
const da_in=(x,l,ph)=>`<input class="th-in" data-dx="${x}" value="${esc(da_v(x))}" placeholder="${esc(ph==null?l:ph)}" aria-label="${esc(l)}" autocomplete="off" spellcheck="false">`;
/* 여러 줄 칸 · u 1 줄바꿈 없는 칸(링크 · 경로), 2 한 줄에서 시작해 늘어나는 칸 */
const da_ta=(x,l,ph,u)=>`<textarea class="ad-ta ${u===2?'da-s':u?'u':'da-l'}" rows="${u?1:2}" data-dx="${x}" placeholder="${esc(ph==null?l:ph)}" aria-label="${esc(l)}" autocomplete="off" spellcheck="false">${esc(da_v(x))}</textarea>`;
const da_sg=(x,l,xs)=>{const v=da_v(x);return `<div class="segc ad-seg" role="radiogroup" aria-label="${l}">${xs.map(([k,t])=>`<button type="button" role="radio" class="${v===k?'on':''}" aria-checked="${v===k}" data-a="daSg" data-x="${x}" data-v="${k}">${t}</button>`).join('')}</div>`};
/* 링크가 비어 있을 때 칸 이름 아래에 */
const DA_LN='콘텐츠 ID로 자동';
const da_whoR=ed=>ed?da_r('담당자',`<div class="sl-1">${da_in('fx:who','담당자','이름')}</div>`,'모든 기획전 공통'):da_who()?da_r('담당자',esc(da_who())):'';
const da_lcnt=x=>{const n=da_len(da_v('nv:'+x.f));return `<span${n>x.n?' class="r"':''}>${n} / ${x.n}자</span>`};
/* 기본 정보 · 네이버의 한 줄 */
function da_fr(ch,x,ed){const b=ch+':'+x.f,v=da_v(b).trim();
  if(ed)return da_r(x.l,x.n?`<div class="sl-1">${da_in(b,x.l)}<span class="ad-c" data-dn="${x.f}">${da_lcnt(x)}</span></div>`:x.m===2?da_ta(b,x.l,'https://',1):x.m?da_ta(b,x.l,x.p,ch==='info'&&!/\n/.test(x.p||'')?2:0):da_in(b,x.l,x.p),x.n?'공백 빼고 '+x.n+'자 이내':x.m===2&&!v?DA_LN:'');
  return da_r(x.l,v?(x.m===2?ad_ln(v):esc(v))+(x.n&&da_len(v)>x.n?`<div class="ad-c" style="margin:4px 0 0">${da_lcnt(x)}</div>`:''):da_no(x.n?x.n+'자 이내':x.f==='url'&&A()&&!S.ro?'투데이 › 테마 기본 정보에 콘텐츠 ID를 적으면 자동으로 들어가요':''),'',v?b:'')}
/* 소재 한 줄 · 이름과 문구 / 상품 / 리워드 / 카드 / 이미지 */
function da_sum(x){const on=da_on(x),nm=da_nm(x),tx=da_v(`mk:${x._k}:tx`).split('\n').map(s=>s.trim()).filter(Boolean).join(' / '),n=da_n(x),need=n?da_need(x):0,v=(l,t,r,z)=>`<span class="v${t?r?' r':'':on&&z?' z':' e'}" data-l="${l}">${t||on&&z||'–'}${r?`<small>${r}개 더</small>`:''}</span>`;
  return `<span class="n"><b${nm?'':' class="e"'}>${esc(da_nm0(x))}</b>${tx?`<small>${esc(tx)}</small>`:''}</span>${v('상품',n?n+'개':'',need,x._k==='kv'?'':'아직')+v('리워드',esc(x.rw||''),0,'확인 전')+v('카드',esc(x.cd||''),0,'확인 전')+v('이미지',esc(x.img||''),0,'아직')}${IC.down}`}
function da_item(x,on,ed,staff){const b=f=>`mk:${x._k}:${f}`,kv=x._k==='kv';let h='';
  if(on&&ed){const xs=da_its(),nx=xs[xs.findIndex(y=>y._k===x._k)+1],ox=[['','확인 전'],['O','O'],['X','X']];
    h=`<div class="da-2"><div>${da_r('소재명',da_in(b('nm'),'소재명',kv?DA_KV:'브랜드나 기획 이름'))}${da_r('소구 문구',da_ta(b('tx'),'소구 문구','OO% 할인, OO% 특가, 단독 아이템처럼 구체적으로'),'이미지에 넣을 글')}${da_r('상품 코드',da_ta(b('cs'),'상품 코드','한 줄에 하나씩')+`<div class="da-c"><span class="ad-c" data-dn="cs">${da_cnt(x)}</span>${da_rs().length?'<button type="button" class="co-mb" data-a="daPick">취합 상품에서 고르기</button>':''}</div>`,'앞 3개는 썸네일')}</div>
     <div>${da_r('진행일',da_in(b('day'),'진행일'))}${da_r('제작 방식',da_in(b('how'),'제작 방식','선택 사항'))}${da_r('리워드 적용',da_sg(b('rw'),'리워드 적용',ox))}${da_r('카드 적용',da_sg(b('cd'),'카드 적용',ox))}${da_r('이미지 업로드',da_sg(b('img'),'이미지 업로드',[['','아직'],['O','O']]))}${da_r('비고',da_in(b('memo'),'비고','선택 사항'))}</div></div>${da_r('랜딩 링크',da_ta(b('url'),'랜딩 링크','https://',1),da_v(b('url')).trim()?'':DA_LN)}
     <div class="da-ft"><button type="button" class="lk" data-a="daDel" data-k="${esc(x._k)}">소재 삭제</button>${nx?`<button type="button" class="co-mb" data-a="daIt" data-k="${esc(nx._k)}">다음: ${esc(da_nm0(nx))}</button>`:''}</div>`}
  else if(on&&!da_on(x))h=`<div class="ad-0">아직 적은 글이 없어요${staff?'<br><button type="button" class="co-mb k" data-a="daGo">작성하기</button>':''}</div>`;
  else if(on){const v=f=>da_v(b(f)).trim(),cs=da_cs(x.cs);
    const ps=cs.length?`<ol class="da-ps">${cs.map(y=>y.t?`<li><span class="m">${esc(y.t)}</span></li>`:`<li><span class="c">${y.c}</span><span class="m">${esc(y.n)}</span></li>`).join('')}</ol>`:'';
    h=`<div class="da-2"><div>${da_r('소구 문구',v('tx')?esc(v('tx')):da_no(),'',v('tx')?b('tx'):'')}${ps||!kv?da_r('상품 코드',ps||da_no(DA_MIN+'개 이상'),ps?'앞 3개는 썸네일':'',ps?b('cs'):''):''}</div>
     <div>${da_r('진행일',esc(v('day'))||da_no())}${v('how')?da_r('제작 방식',esc(v('how'))):''}${da_r('랜딩 링크',v('url')?ad_ln(v('url')):da_no(staff?'콘텐츠 ID가 아직 없어요':''),'',v('url')?b('url'):'')}${v('memo')?da_r('비고',esc(v('memo'))):''}</div></div>${staff&&!kv&&!(S.ui.da_pv==='rq'&&DA_SIDE.matches)?'<div class="da-ft"><button type="button" class="co-mb" data-a="daRqGo">요청 글 보기</button></div>':''}`}
  return `<div class="da-i${on?' on':''}" data-k="${esc(x._k)}"><button type="button" class="da-b" data-a="daIt" data-k="${esc(x._k)}" aria-expanded="${!!on}">${da_sum(x)}</button>${h?`<div class="da-d">${h}</div>`:''}</div>`}
function da_form(ch,ed,staff){const st=da_st(ch),has=da_has(ch);
  let h=`<div class="ad-h"><h2>${DA[ch].t}</h2>${!staff?'':has||ed?`<button type="button" class="co-mb${st==='k'?'':' k'}" data-a="daCopy"${has?'':' hidden'}>표 복사</button><button type="button" class="co-mb${st==='k'?' k':''}" data-a="daOk" aria-pressed="${st==='k'}"${has?'':' hidden'}>${ad_okT(st)}</button>`:ch==='mk'&&da_cur()?'':'<button type="button" class="co-mb k" data-a="daGo">작성하기</button>'}</div>`;
  if(st==='r'&&staff)h+='<p class="ad-w">신청한 뒤 내용이 바뀌었어요. 신청한 양식도 고쳐 주세요.</p>';
  if(ch==='info')return h+`<div class="da-2"><div>${da_whoR(ed)}${DA_IF[0].map(x=>da_fr(ch,x,ed)).join('')}</div><div>${DA_IF[1].map(x=>da_fr(ch,x,ed)).join('')}</div></div>`;
  if(ch==='nv')return h+da_whoR(ed)+DA_NF.map(x=>da_fr(ch,x,ed)).join('');
  const cur=da_cur(),pt=da_v('mk:path');
  return h+da_whoR(ed)+(ed?da_r('이미지 취합 경로',da_ta('mk:path','이미지 취합 경로','공유 폴더',1)):da_r('이미지 취합 경로',esc(pt),'','mk:path'))+
    `<div class="da-h" aria-hidden="true"><span>소재</span><span>상품</span><span>리워드</span><span>카드</span><span>이미지</span></div>`+da_its().map(x=>da_item(x,cur&&x._k===cur._k,ed,staff)).join('')+
    (ed?`<div class="da-ad"><button type="button" class="co-mb" data-a="daAdd">${IC.plus}소재 추가</button></div>`:'<div style="height:12px"></div>')}
/* 오른쪽 · 미리보기 */
function da_pvN(){const v=f=>{const t=da_v('nv:'+f).trim();return t?esc(t):`<em class="e">${DA_NF.find(x=>x.f===f).l}</em>`};
  return `<p class="h">${AD_HI}<span><b>더현대Hi</b><small>hi.thehyundai.com</small></span></p><div class="da-nv"><div class="sl-kv">${AD_PIC}<span>메인 이미지</span></div><div><b>${v('mt')}</b><p>${v('mc')}</p></div></div>
   <div class="da-ns">${[1,2].map(i=>`<div><div class="sl-kv">${AD_PIC}</div><b>${v('t'+i)}</b><span>${v('c'+i)}</span></div>`).join('')}</div>`}
function da_pvM(x){const t=da_v(`mk:${x._k}:tx`).split('\n').map(s=>s.trim()).filter(Boolean),cs=da_cs(x.cs).filter(y=>y.c).slice(0,3);
  return `<p class="h">${AD_HI}<span><b>더현대Hi</b><small>광고</small></span></p><div class="sl-kv im">${AD_PIC}<span>광고 이미지</span><div class="sl-ov"><b>${t[0]?esc(t[0]):'<em class="e">소구 문구</em>'}</b>${t.length>1?`<span>${esc(t.slice(1).join('\n'))}</span>`:''}</div></div>${x._k==='kv'&&!cs.length?'':`<div class="da-th">${[0,1,2].map(i=>`<div><i></i><span>${cs[i]?esc(cs[i].n||cs[i].c):`<em class="e">상품 ${i+1}</em>`}</span></div>`).join('')}</div>`}`}
const da_sp=xs=>`<dl class="sl-sp">${xs.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
function da_right(ch,staff){const x=ch==='mk'?da_cur():null,rq=x&&staff&&x._k!=='kv'&&da_on(x),on=rq&&S.ui.da_pv==='rq',q=da_q();
  if(ch==='mk'&&!x)return '';
  const top=`<div class="ad-h"><h2>${on?'요청 글':'미리보기'}</h2>${rq?`<div class="segc sm" role="tablist">${[['','미리보기'],['rq','요청 글']].map(([k,l])=>`<button type="button" role="tab" class="${!!k===!!on?'on':''}" aria-selected="${!!k===!!on}" data-a="daPv" data-v="${k}">${l}</button>`).join('')}</div>`:''}</div>`;
  if(on){const ty=da_qt(x);return top+`<div class="ad-l" tabindex="0" aria-label="요청 글"><article class="ad-e"><div class="da-q"><div class="segc" role="radiogroup" aria-label="요청할 것">${[['img',x.img==='O'?'확인만':'이미지만'],['more','상품까지']].map(([k,l])=>`<button type="button" role="radio" class="${ty===k?'on':''}" aria-checked="${ty===k}" data-a="daQt" data-v="${k}">${l}</button>`).join('')}</div><span data-keep>마감<input type="date" class="th-in" data-dq="d" value="${esc(q.d)}" min="${tdy()}" max="2099-12-31" aria-label="마감 날짜">${ty==='img'?`<input class="th-in t" data-dq="t" value="${esc(q.t)}" placeholder="3시" aria-label="마감 시간" autocomplete="off">`:''}</span></div>
     <header><b>${esc(da_nm0(x))}</b><button type="button" class="co-mb k" data-a="daRq">요청 글 복사</button></header><div class="ad-b m" data-rq>${esc(da_rq(x))}</div>${ty==='img'&&x.img!=='O'&&!String(C().folder||'').trim()?'<p class="ad-n">투데이 › 테마 기본 정보에 이미지 경로를 적으면 공유폴더 경로가 자동으로 들어가요</p>':''}</article></div>`}
  return top+`<div class="ad-l" tabindex="0" aria-label="미리보기"><div><div class="sl-v" aria-hidden="true"><div class="da-v">${ch==='nv'?da_pvN():da_pvM(x)}</div></div>${ch==='nv'?'':da_sp([['구성','KV 소재 1개 + 기획 소재 3종'],['문구','OO% 할인 · OO% 특가 · 단독 아이템처럼 구체적으로'],['상품',DA_MIN+'개 이상 · 앞 3개는 썸네일로 그대로 노출, 통일성과 감도 필요']])}</div></div>`}
VIEWS['slots-da']=()=>{da_load();const staff=A()&&!S.ro,ed=staff&&edOn('slots-da'),ch=da_ch();
  let h=head('DA · 브랜드검색',staff?(ed||/못/.test(SV)&&SVD.busy()?svHTML():'')+edBtn('slots-da'):'');
  if(!S.got.slots||!da_fx)return h+'<p class="empty">불러오는 중이에요</p>';
  const n=da_its().filter(da_on).length,sm={info:da_v('info:nm').trim(),nv:da_any('nv')?da_v('nv:mt').trim():'',mk:n?'소재 '+n+'개':''};
  h+=`<div class="ad-t da-t" role="tablist" aria-label="광고 소재">${DA_K.map(k=>{const [l,x]=AD_ST[da_st(k)];return `<button type="button" role="tab" class="${k===ch?'on':''}" aria-selected="${k===ch}" data-a="daCh" data-k="${k}"><span class="i">${DA[k].ic}</span><span><b>${DA[k].t}</b>${sm[k]?`<small>${esc(sm[k])}</small>`:''}</span><span class="sl-st${x}">${l}</span></button>`}).join('')}</div>`;
  if(staff)h+=ad_impH(DA_K.some(k=>!da_st(k)),ed);
  return h+`<div class="ad-g${ch==='info'?' da-w':''}"><div class="ad-m"><section class="pn ad-f da-f${ed?' gx':''}" data-da="${ch}">${da_form(ch,ed,staff)}</section>${sl_memo('da_memo','daMemo',ed,staff)}</div>${ch==='info'?'':`<section class="ad-x">${da_right(ch,staff)}</section>`}</div>`};
AFTER['slots-da']=()=>{th_after();ad_impOn();document.querySelectorAll('.ad-f textarea').forEach(taFit);ad_stick([S.cid,'da',da_ch(),S.ui.da_it,S.ui.da_pv].join());
  /* 요청 글이 양식 아래에 있을 때: 그 자리로 내려감 */
  if(S.ui.da_go){delete S.ui.da_go;const x=$('.ad-x'),lt=$('#app .lt');if(x&&!DA_SIDE.matches)window.scrollBy({top:x.getBoundingClientRect().top-(DESK.matches&&lt?lt.offsetHeight:0)-16,behavior:'smooth'})}
  /* 위의 소재가 접혀도 누른 줄이 그 자리에 있게 */
  if(S.ui.da_y!=null){const y=S.ui.da_y,b=$('.da-i.on .da-b');delete S.ui.da_y;if(b)window.scrollBy(0,b.getBoundingClientRect().top-y)}
  /* da_fc 1 첫 빈 칸에 커서 (안 적어도 되는 칸은 건너뜀) · 2 자리만 맞춤 */
  const fc=S.ui.da_fc,f=fc&&$('.ad-f.gx');if(!f)return;delete S.ui.da_fc;const box=$('.da-i.on')||f,xs=[...box.querySelectorAll('[data-dx]')].filter(e=>!/^fx:|:(path|how|memo)$|^mk:kv:cs$/.test(e.dataset.dx)),i=xs.find(e=>!e.value.trim())||xs[0];if(!i)return;if(fc===1)i.focus({preventScroll:true});
  const lt=$('#app .lt'),y=box.getBoundingClientRect().top-Math.max(0,lt?lt.getBoundingClientRect().bottom:0)-16,d=fc===1?i.getBoundingClientRect().bottom-innerHeight+20:0;
  /* 커서가 화면 아래에 있으면 그만큼 내리되 소재 이름 줄은 보이게 */
  if(y<0)window.scrollBy(0,y);else if(d>0)window.scrollBy(0,box===f?d:Math.min(d,y))};
/* 쓰는 동안: 글자 수 · 개수 · 미리보기 · 상태를 바로 바꿈 (화면은 커서가 빠질 때 다시 그림) */
function da_live(){const ch=da_ch(),has=da_has(ch),x=ch==='mk'?da_op():null;ad_okL(da_st(ch),ch,'daOk','daCopy');document.querySelectorAll('.ad-f [data-a=daCopy],.ad-f [data-a=daOk]').forEach(b=>{b.hidden=!has});
  document.querySelectorAll('.ad-f [data-dn]').forEach(e=>{const f=e.dataset.dn;e.innerHTML=f==='cs'?x?da_cnt(x):'':da_lcnt(DA_NF.find(y=>y.f===f))});
  if(x){const b=$('.da-i.on .da-b');if(b)b.innerHTML=da_sum(x);const r=$('[data-rq]');if(r)r.textContent=da_rq(x)}
  const v=$('.da-v');if(v)v.innerHTML=ch==='nv'?da_pvN():x?da_pvM(x):''}
document.addEventListener('input',e=>{const t=e.target,x=t&&t.dataset&&t.dataset.dx;if(!x||!t.closest('.ad-f.gx[data-da]'))return;const v=t.tagName==='INPUT'||t.matches('.u')?ln1(t.value,da_al(x)):t.value,a=da_auto(x);
  /* 가져온 값과 같으면(둘 다 빈칸이어도) 따로 저장하지 않아 기획전을 바꿀 때 함께 바뀜 */
  da_put(x,v.trim()===a.trim()?null:v);if(t.tagName==='TEXTAREA')taFit(t);da_live()});
document.addEventListener('focusout',e=>{const t=e.target,x=t&&t.dataset&&t.dataset.dx;if(!x||!t.closest('.ad-f.gx[data-da]'))return;
  if(isAway(t)){SVD.all();return}
  /* 상품 코드는 한 줄에 하나씩 정리하고 상품명을 붙임 · 정리한 글만 저장 (da_put은 다른 사람이 지운 소재를 되살림) */
  if(/:cs$/.test(x)){const v=da_csT(da_cs(t.value));if(v!==t.value){fillEl(t,v);SVD.put(da_p('mk'),{it:{[x.split(':')[1]]:{cs:v}}});da_live()}}
  SVD.all();if(da_al(x)&&!t.value.trim())fillEl(t,da_v(x))});
/* 다른 사람이 고친 칸을 바로 보여 줌 (내가 적는 중인 칸은 그대로 · 커서가 있는 칸이 비어 있으면 가져온 값을 다시 채우지 않음) */
const da_mine=x=>{const [p,ks]=da_at(x);return [SVD.pd[p],SVD.sv[p]].some(o=>{for(const k of ks){if(!isOb(o)||!(k in o))return false;o=o[k]}return true})};
FRESH.push(()=>{const f=document.querySelector('#app .ad-f.gx[data-da]');if(!f||S.route!=='slots-da'||!S.got.slots||!da_fx)return;f.querySelectorAll('[data-dx]').forEach(el=>{const x=el.dataset.dx;if(!da_mine(x)&&!(el===document.activeElement&&da_ow(x)==null))fillEl(el,da_v(x))});
  f.querySelectorAll('[data-a=daSg]').forEach(b=>{const on=da_v(b.dataset.x)===b.dataset.v;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});da_live()});
/* 마지막 칸에서 Enter: 다음 소재로 (그 앞 칸들은 v-ad.js가 다음 칸으로) */
document.addEventListener('keydown',e=>{const t=e.target,f=t&&t.closest&&t.closest('.ad-f.gx[data-da=mk]');if(e.key!=='Enter'||e.isComposing||e.keyCode===229||!f||t.tagName!=='INPUT'&&!t.matches('.ad-ta.u'))return;
  const xs=[...f.querySelectorAll('input,textarea')],n=f.querySelector('.da-ft [data-a=daIt]');if(xs[xs.length-1]===t&&n&&!da_gone(n.dataset.k)){S.ui.da_it=n.dataset.k;S.ui.da_fc=1;sched()}});
/* 요청 글의 마감 */
document.addEventListener('input',e=>{const t=e.target,k=t&&t.dataset&&t.dataset.dq;if(!k)return;S.ui.da_q={...da_q0(),c:S.cid,on:tdy(),[k]:t.value};const x=da_op(),r=$('[data-rq]');if(x&&r)r.textContent=da_rq(x)});
/* 날짜 칸을 떠나면 글에 쓰인 날짜와 같게 */
document.addEventListener('focusout',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.dq!=='d'||!t.value||isAway(t))return;const d=da_q().d;if(t.value===d)return;if(da_ny(t.value)!==d)toast('지난 날짜는 마감으로 쓸 수 없어요');t.value=d;S.ui.da_q={...da_q0(),c:S.cid,on:tdy(),d}});
Object.assign(ACT,{
  daCh:el=>{const k=el.dataset.k;if(!DA[k]||k===da_ch())return;S.ui.da_ch=k;if(S.ui.ed==='slots-da')S.ui.da_fc=DESK.matches?1:2;sched()},
  daIt:el=>{const k=el.dataset.k,x=da_op();if(x&&x._k===k||da_gone(k))return;db1();S.ui.da_it=k;if(el.matches('.da-b'))S.ui.da_y=el.getBoundingClientRect().top;if(S.ui.ed==='slots-da')S.ui.da_fc=DESK.matches?1:2;sched()},
  daGo:async()=>{if(!A()||S.ro||!(await edEnd()))return;SV='';S.ui.ed='slots-da';S.ui.da_fc=1;sched()},
  daPv:el=>{S.ui.da_pv=el.dataset.v;sched()},
  daRqGo:()=>{db1();S.ui.da_pv='rq';S.ui.da_go=1;sched()},
  daSg:el=>{da_put(el.dataset.x,el.dataset.v,1);sched()},
  daCp:el=>{const x=el.dataset.x,v=da_v(x).trim();copy(/:cs$/.test(x)?da_cO(v):v,'복사했어요 · '+el.dataset.l)},
  daCopy:()=>{const ch=da_ch();da_cp(da_rows(ch),'표를 복사했어요. 신청 양식에 붙여 넣어 주세요',ch==='mk'&&['※ 이미지 취합경로','경로 : '+da_v('mk:path').trim()])},
  daOk:async()=>{if(!A()||S.ro)return;const ch=da_ch(),p=da_p(ch),on=da_st(ch)!=='k';if(!da_has(ch))return;
    if(await SVD.put(p,{ok:on,okH:on?da_sig(ch):'',okAt:on?Date.now():0},1))toast(DA[ch].t+(on?' 신청 완료':' 신청 완료를 취소했어요'));
    /* 저장하지 못했으면 완료된 것처럼 보이지 않게 */
    else{const q=SVD.pd[p];if(q){['ok','okH','okAt'].forEach(f=>delete q[f]);if(!Object.keys(q).length)SVD.drop(p)}}
    sched()},
  daAdd:()=>{const k=nid('s'),xs=da_its();db1();S.ui.da_nw={...S.ui.da_nw,[k]:1};SVD.put(da_p('mk'),{it:{[k]:{nm:'',o:Math.max(3,...xs.map(x=>x.o||0))+1}}},1);S.ui.da_it=k;S.ui.da_fc=1;sched()},
  /* 되돌리기는 그 사이 기획전을 바꿨어도 지운 그 기획전에 */
  daDel:el=>{const p=da_p('mk'),c=S.cid,k=el.dataset.k,xs=da_its(),i=xs.findIndex(x=>x._k===k),x=xs[i];if(!x)return;SVD.put(p,{it:{[k]:{del:1}}},1);S.ui.da_it=(xs[i+1]||xs[i-1]||{})._k;sched();
    if(DA_IT.includes(k)||da_on(x))toast('소재를 지웠어요',{t:'되돌리기',f:()=>{SVD.put(p,{it:{[k]:{del:0}}},1);if(S.cid===c)S.ui.da_it=k;sched()}})},
  daQt:el=>{const x=da_op();if(!x)return;S.ui.da_qt={...S.ui.da_qt,[S.cid+x._k]:el.dataset.v};sched()},
  daRq:()=>{const x=da_op();if(!x)return;const t=da_rq(x),no=['소재명','소구 문구','공유폴더 경로'].filter(s=>t.includes('('+s+')'));copy(t,no.length?'복사했어요. 비어 있는 곳: '+no.join(' · '):'요청 글을 복사했어요. 예시 이미지도 함께 보내 주세요')},
  /* 취합한 상품에서 골라 넣기 · 고른 순서대로 · of 단추가 있는 소재의 지금 글 */
  daPick:el=>{const bx=el.closest('.da-i');if(!bx)return;const k0=bx.dataset.k,of=()=>({...(da_d('mk').it||{})[k0],_k:k0}),x=of(),seen={},had=da_cs(x.cs),pick=[];had.forEach(y=>{if(y.c)seen[y.c]=1});
    const ps=da_rs().map(r=>({r,f:r.f,c:pcode(r.f.code)})).filter(p=>!seen[p.c]&&(seen[p.c]=1)).sort((a,b)=>String(a.f.brand||'').localeCompare(String(b.f.brand||''),'ko'));
    if(!ps.length){toast('고를 수 있는 상품이 없어요');return}
    const q0=da_nm(x),hit=p=>String(p.f.brand||'').trim().toLowerCase()===q0.toLowerCase(),q=q0&&ps.some(hit)?q0:'';
    sheet({t:'취합 상품에서 고르기',ok:'넣기',ios:true,wide:true,html:`<label class="rf-srch da-sr">${RF_IC.search}<input type="search" data-dps value="${esc(q)}" placeholder="브랜드 · 상품명 · 코드" aria-label="상품 찾기" autocomplete="off" spellcheck="false"></label><p class="da-p0" hidden>찾는 상품이 없어요</p><div class="grp da-pk">${ps.map(p=>`<label class="da-p" data-q="${esc([p.f.brand,p.f.name,p.c].join(' ').toLowerCase())}"><input type="checkbox" name="p_${p.c}" value="1"><span><b>${esc([p.f.brand,p.f.name].filter(Boolean).join(' · ')||p.c)}</b><small>${esc([p.c,p.f.promo].filter(Boolean).join(' · '))}</small></span></label>`).join('')}</div>`,
      onOpen:b=>{const s=b.querySelector('[data-dps]'),go=()=>{const ws=s.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let n=0;b.querySelectorAll('.da-p').forEach(l=>{l.hidden=!ws.every(w=>l.dataset.q.includes(w));if(!l.hidden)n++});const p0=b.querySelector('.da-p0'),br=y=>(S.rows.find(r=>r.f&&pcode(r.f.code)===y.c)||{f:{}}).f.brand;p0.hidden=!!n;p0.textContent=!n&&had.some(y=>y.c&&ws.every(w=>[y.c,y.n,br(y)].join(' ').toLowerCase().includes(w)))?'이미 넣은 상품이에요':'찾는 상품이 없어요';b.querySelector('.da-pk').hidden=!n};s.addEventListener('input',go);go();
        if(DESK.matches)setTimeout(()=>{s.focus({preventScroll:true});s.select()},60);
        /* Enter로 창이 닫히지 않게 */
        s.addEventListener('keydown',e=>{if(e.key==='Enter')e.preventDefault()});
        b.querySelector('.da-pk').addEventListener('change',e=>{const m=/^p_(\w+)$/.exec(e.target.name||'');if(!m)return;const i=pick.indexOf(m[1]);if(e.target.checked){if(i<0)pick.push(m[1])}else if(i>=0)pick.splice(i,1);$('#shT').textContent='취합 상품에서 고르기'+(pick.length?' · '+pick.length+'개':'')})},
      onOk:()=>{if(!pick.length){toast('상품을 골라 주세요');return false}da_put(`mk:${k0}:cs`,da_csT([...da_cs(of().cs),...pick.map(c=>{const p=ps.find(z=>z.c===c);return {c,n:String(p.f.name||'').replace(/\s+/g,' ').trim()}})]),1);return true}})}});
