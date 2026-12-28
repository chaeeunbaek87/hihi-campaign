/* v-today.js — 투데이 (관리자 · 담당자 · MD)
   위: 테마 기본 정보 (수정을 눌러야 편집) | 숫자 · 기한 · 피드백 · 새 소식 / 아래: 캘린더 | 진행 단계 (날짜순 한 줄씩)
   화면을 꽉 채우지 않고, 내용만큼 아래로 이어짐 */
css(`
.td-g{--tbtop:79px;display:grid;grid-template-columns:minmax(0,1.62fr) minmax(380px,1fr);gap:24px;align-items:stretch}
.td-g>*{min-width:0}
.td-r{display:flex;flex-direction:column;gap:24px}
/* 보기 상태에서는 문서 끝의 빈 줄을 숨김 */
#app .td-g .rte.ro .rte-ed{padding-bottom:20px}
#app .td-g .rte.ro .rte-ed>:last-child:is(p,div):not(:has(img)):is(:empty,:has(>br:only-child)){display:none}
/* 캘린더 · 옆 칸(진행 단계)이 더 길면 주 칸이 늘어나 아래가 비지 않게 */
#app .td-g .pn:has(>.cal),#app .td-g .cal,#app .td-g .cal-m{display:flex;flex-direction:column}
#app .td-g .cal,#app .td-g .cal-m,#app .td-g .cal-w{flex:1 1 auto}
#app .td-g .cal-m>.cw{flex:1 0 auto}
#app .td-g .cal-h{margin-bottom:16px}
#app .td-g .cal-t b{font-size:19px;line-height:28px}
#app .td-g .cal-wk{font-size:13px;padding-bottom:8px}
#app .td-g .cn{min-width:26px;height:26px;border-radius:13px;font-size:14px}
#app .td-g .ce:not(.big){height:24px;padding:0 9px;font-size:13px;line-height:24px}
#app .td-g .cev{grid-auto-rows:24px;row-gap:3px;padding-top:38px}
#app .td-g .cw{min-height:calc(40px + var(--l,0) * 27px + 12px)}
#app .td-g .ce.big{font-size:13px}#app .td-g .ce.big small{font-size:12px}
#app .td-g .cmore{height:18px;font-size:12px}
/* 숫자 세 칸 */
#app .td-n{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:0;overflow:hidden}
.td-n>*{padding:20px 24px 18px;border:0;border-left:1px solid var(--ln);background:none;color:inherit;text-align:left}
.td-n>*:first-child{border-left:0}
.td-n>button:hover{background:var(--hover)}
@media (min-width:900px) and (max-width:1399px){#app .td-n>*{padding:18px 6px 16px 16px}}
.td-n small{display:block;font-size:14px;line-height:20px;color:var(--ink2);white-space:nowrap}
.td-n b{display:block;margin-top:2px;font-size:27px;line-height:34px;font-weight:700;letter-spacing:-.6px;white-space:nowrap;font-variant-numeric:tabular-nums}
#app .td-n b.r{color:var(--red)}
/* MD 취합 기한 */
#app .td-d{display:flex;align-items:center;justify-content:space-between;gap:16px}
.td-d b{display:block;font-size:18px;line-height:26px;font-weight:700}
.td-d small{display:block;margin-top:2px;font-size:14.5px;line-height:21px;color:var(--ink2)}
.td-d em{flex:none;font-size:30px;line-height:36px;font-style:normal;font-weight:700;letter-spacing:-.6px;white-space:nowrap}
.td-d em.r{color:var(--red)}
/* 기한 · 피드백 · 새 소식 */
#app .td-c{display:flex;flex-direction:column;flex:1 1 auto;min-height:540px;padding:12px 28px 16px}
.td-tb{flex:none;display:flex;gap:4px;margin:0 0 8px;border-bottom:1px solid var(--ln)}
.td-tb button{flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:50px;margin-bottom:-1px;padding:0 4px;border:0;border-bottom:2px solid transparent;background:none;color:var(--ink2);font-size:16px;font-weight:500;white-space:nowrap}
.td-tb button.on{border-bottom-color:var(--ink);color:var(--ink);font-weight:700}
.td-b{flex:1 1 0;min-height:0;margin:0 -12px;padding:0 12px 26px;overflow-y:auto;overscroll-behavior:contain;-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 30px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 30px),transparent)}
#app .td-b>.sh:first-child{justify-content:flex-end;min-height:0;margin:0!important}
.td-b>.sh:first-child h2,.td-b>.sh:first-child .rb-n{display:none}
.td-b>.note{margin:18px 0}
.lrw{display:grid;grid-template-columns:60px minmax(0,1fr) auto;gap:14px;align-items:center;width:100%;min-height:58px;padding:8px 0;border:0;border-top:1px solid var(--ln);background:none;text-align:left}
.lrw:first-child{border-top:0}
.lrw b{display:block;font-size:15.5px;line-height:22px;font-weight:600;word-break:keep-all;overflow-wrap:anywhere}
.lrw .nm{min-width:0}
.lrw small{display:block;margin-top:1px;font-size:13.5px;line-height:19px;color:var(--ink2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lrw .dn{font-size:15px;font-weight:700;color:var(--red);white-space:nowrap}
.lrw .ico{font-size:14.5px;line-height:22px;font-weight:600;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
button.lrw:hover{background:var(--hover);box-shadow:-10px 0 0 var(--hover),10px 0 0 var(--hover)}
.nw-i{display:block;width:100%;padding:14px 0;border:0;border-top:1px solid var(--ln);background:none;text-align:left}
.nw-i:first-child{border-top:0}
.nw-i p{margin:0;overflow-wrap:anywhere;font-size:15.5px;line-height:23px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.nw-i small{display:block;margin-top:4px;font-size:13.5px;line-height:19px;color:var(--ink2)}
.td-nt .nw-i p{display:block;overflow:visible;white-space:pre-line}
#shB .nt-t{margin:0;padding:14px 16px;font-size:16px;line-height:24px;white-space:pre-line;overflow-wrap:anywhere}
button.nw-i:hover{background:var(--hover);box-shadow:-10px 0 0 var(--hover),10px 0 0 var(--hover)}
@media (max-width:1100px){.td-g{grid-template-columns:minmax(0,1fr)}#app .td-c{min-height:0}.td-b{flex:none;max-height:none;padding-bottom:4px;overflow:visible;-webkit-mask-image:none;mask-image:none}}
@media (max-width:899px){.td-g{gap:14px;margin-top:14px}#app .td-g .pn{padding:18px 16px}#app .td-c{padding:6px 16px 10px!important}#app .td-n{padding:0!important}.td-n>*{padding:14px}.td-n b{font-size:22px;line-height:28px}.td-n small{font-size:13px}.td-r{gap:14px}
 .th-stb{grid-template-columns:84px 22px minmax(0,1fr);gap:0 10px}.th-stb time{font-size:13px}.th-stb .tx{display:block}
 .th-stb b{white-space:normal}
 #app .td-g .ce:not(.big){padding:0 4px;font-size:11px}#app .td-g .cev{padding-top:34px}#app .td-g .ce.big{padding:5px 3px;font-size:11px;line-height:15px}}
`);

/* 기한 · 기한이 된 일(일정 · 채울 탭 · 편성 신청)만 모아 보여 줌 */
function lateList(c){const t=tdy(),plan=planSorted(c,false);
  const late=plan.filter(e=>!e.done&&evEnd(e)<t).sort((a,b)=>evEnd(a).localeCompare(evEnd(b)));
  const due=dueFrom(plan,c.open),md1=due.md1||(c.due||{}).md1;
  const short=S.got.mods&&S.got.rows&&md1&&md1<=t?co_shorts():[];
  const ap=sl_ap(c),today=plan.filter(e=>!e.done&&evEnd(e)===t&&e.s<=t);
  /* 편성 신청은 남은 구좌 수와 함께 한 줄로 (누르면 편성 화면) */
  const st=S.got.slots&&(ap||!sl_left().length)?sl_step(c):null;if(st)[late,today].forEach(xs=>{const i=xs.findIndex(e=>e.id===st.id);if(i>=0)xs.splice(i,1)});
  return {late,short,ap,today,md:due.md2||(c.due||{}).md2||md1,n:late.length+short.length+(ap?1:0)+today.length}}
/* 한 줄에 하나 · 날짜순 · [날짜] 이름 (무슨 일인지) · 오른쪽에 빨간 글자 */
const lateRow=(at,ic,n,sm,r)=>`<button type="button" class="lrw" ${at}><span class="ico">${esc(ic||'')}</span><span class="nm"><b>${esc(n)}</b><small>${esc(sm)}</small></span><span class="dn">${esc(r)}</span></button>`;
function lateHTML(c){const L0=lateList(c);if(!L0.n)return '<p class="note">지금 챙길 기한이 없어요</p>';
  const xs=[...L0.late,...L0.today].map(e=>[evEnd(e),lateRow(`data-a="calEv" data-id="${esc(e.id)}"`,mdS(evEnd(e)),e.n||'일정',['일정',evWho(e)].filter(Boolean).join(' · '),dlabel(dd(evEnd(e))))]);
  if(L0.ap){const x=L0.ap.x,e=evEnd(x);xs.push([e,lateRow('data-a="go" data-t="slots"',mdS(e),x.n||SL.ap,[`남은 구좌 ${L0.ap.left.length}곳`,evWho(x)].filter(Boolean).join(' · '),dlabel(dd(e)))])}
  L0.short.forEach(x=>xs.push([L0.md,lateRow(`data-a="openMod" data-id="${esc(x.m.id)}" data-i="${x.tabs[0].i}" title="${esc(x.tabs.map(t=>t.n+' '+t.k+'/'+t.min).join(', '))}"`,mdS(L0.md),x.m.name,['상품 채우기',x.tm].filter(Boolean).join(' · '),x.tabs.length>1?`탭 ${x.tabs.length}개`:`${x.tabs[0].n} ${x.tabs[0].k}/${x.tabs[0].min}`)]));
  /* 같은 날은 일정 → 편성 → 상품 순서 그대로 */
  return xs.map((x,i)=>[...x,i]).sort((a,b)=>String(a[0]).localeCompare(String(b[0]))||a[2]-b[2]).map(x=>x[1]).join('')}
/* 새 소식 · 다른 사람이 남긴 글 가운데 아직 안 본 것만 빨간 숫자로 */
const nwAll=()=>S.talk.filter(x=>x.topic!=='_fb').sort((a,b)=>(b.at||0)-(a.at||0));
const nwNew=()=>{const ts=LS.get('nwSeen',{})[S.cid]||0;return nwAll().filter(x=>x.uid!==S.uid&&(x.at||0)>ts).length};
function nwSee(){if(!nwNew())return;const m=LS.get('nwSeen',{});m[S.cid]=Date.now();LS.set('nwSeen',m)}
function newsHTML(){const tk=nwAll().slice(0,12);
  let h=sh('새 소식',S.ro?'':'<button type="button" class="co-mb" data-a="talkNew" data-k="_notice">공지 남기기</button>',1);
  if(!tk.length)return h+'<p class="note">아직 새 소식이 없어요</p>';
  return h+tk.map(x=>`<button type="button" class="nw-i" data-a="openTopic" data-k="${esc(x.topic)}" data-id="${esc(x.id)}"><p>${esc(x.text)}</p><small>${esc(x.team)} ${esc(x.name)} · ${esc(topicName(x.topic))} · ${tAgo(x.at)}</small></button>`).join('')}
/* MD 투데이의 공지 · 줄바꿈까지 모두 보여 줌 · 최근 3개, 나머지는 눌러서 */
function noticeHTML(){const nt=S.talk.filter(x=>x.topic==='_notice').sort((a,b)=>(b.at||0)-(a.at||0)),m=S.ui.nt_all?0:nt.length-3;if(!nt.length)return '';
  return `<div class="pn td-nt">${sh('공지','',1)}${(m>0?nt.slice(0,3):nt).map(x=>`<div class="nw-i"><p>${esc(x.text)}</p><small>${esc(x.team)} ${esc(x.name)} · ${tAgo(x.at)}</small></div>`).join('')}${m>0?`<button type="button" class="pc-more" data-a="ntAll">지난 공지 ${m}개 더 보기</button>`:''}</div>`}

/* 공지 보기 · 삭제 */
function ntView(x){if(!x)return;sheet({t:'공지',ok:null,ios:true,html:`<div class="grp"><p class="nt-t">${esc(x.text)}</p></div><p class="note" style="margin:0 0 16px">${esc([x.team,x.name].filter(Boolean).join(' '))} · ${tAgo(x.at)}</p>${S.ro?'':`<button type="button" class="dang" data-a="ntDel" data-id="${esc(x.id)}">공지 삭제</button>`}`})}
ACT.ntDel=async el=>{const x=S.talk.find(y=>y.id===el.dataset.id);if(!x||!A()||S.ro)return;const o=strip(x);if(await W.del('talk/'+x.id)){shClose();toast('공지를 지웠어요',{t:'되돌리기',f:()=>W.set('talk/'+x.id,o)})}};

/* 숫자 세 칸: 오픈까지 · 상품 취합 · 세팅 완료 */
function tdNums(c){const dO=dd(c.open),dC=dd(c.close),ids=new Set(co_mods().map(m=>m.id)),R=S.rows.filter(r=>ids.has(r.mod)&&co_live(r)),sd=R.filter(r=>r.set).length;
  const a=dO>0?['오픈까지','D-'+dO]:dC!=null&&dC>=0?['운영',(1-dO)+'일차']:['운영','종료'];
  const go=(l,v)=>`<button type="button" data-a="go" data-t="collect-products"><small>${l}</small><b>${v}</b></button>`;
  return `<div class="pn td-n"><div><small>${a[0]}</small><b>${a[1]}</b></div>${go('상품 취합',R.length.toLocaleString('ko-KR')+'건')}${go('세팅 완료',pct(sd,R.length)+'%')}</div>`}
/* 캘린더 아래 한 칸: 기한 · 피드백 · 새 소식 (챙길 일이 있으면 모두 빨간 숫자) */
function tdCard(c){const n=lateList(c).n,fb=fbTodo()+askTodo(),nw=S.ui.td_tab==='news'?0:nwNew();
  const T=[['late','기한',n],['fb','피드백',fb],['news','새 소식',nw]],on=T.some(t=>t[0]===S.ui.td_tab)?S.ui.td_tab:n||!fb?'late':'fb';
  return `<div class="pn td-c"><div class="td-tb" role="tablist">${T.map(([k,l,m])=>`<button type="button" role="tab" aria-selected="${on===k}" class="${on===k?'on':''}" data-a="tdTab" data-k="${k}">${l}${m?`<em class="rb-n">${m>99?'99+':m}</em>`:''}</button>`).join('')}</div><div class="td-b" data-k="${on}">${on==='late'?lateHTML(c):on==='fb'?fbTodayHTML():newsHTML()}</div></div>`}
VIEWS.today=()=>{const c=C(),h=head('투데이',campB(),dateEy());
  if(MDV()){const di=dueInfo(c),mine=co_mineR(),cal=`<div class="pn">${calHTML('today',{md:true})}</div>`;
    const due=`<div class="pn td-d"><div><b>${esc(di.t)}</b>${di.s?`<small>${esc(di.s)}</small>`:''}</div>${di.n!=null&&di.n>=0?`<em${di.r?' class="r"':''}>${dlabel(di.n)}</em>`:''}</div>`;
    /* 테마 기본 정보는 링크 공유에서 켰을 때만 보임 */
    const lf=visOn('collect-products')?co_left():null,sd=mine.filter(r=>r.set).length,N=lf?[['남은 탭',lf.lf,'collect-products',lf.lf&&co_hot()],['내 항목',mine.length],['세팅 완료',sd]]:[['내 항목',mine.length],['세팅 완료',sd],['세팅 전',mine.length-sd]];
    const nums=`<div class="pn td-n">${N.map(([l,v,r,red])=>`<button type="button" data-a="go" data-t="${r||'collect-mine'}"><small>${l}</small><b${red?' class="r"':''}>${v}</b></button>`).join('')}</div>`,steps=`<div class="pn">${th_steps(c)}</div>`,fb=`<div class="pn">${fbMineHTML()}</div>`;
    return h+(visOn('plan-theme')?`<div class="td-g" data-thtb>${th_paper(c)}<div class="td-r">${due}${nums}${noticeHTML()}${fb}</div>${cal}${steps}</div>`:`<div class="td-g" data-thtb>${cal}<div class="td-r">${due}${nums}${noticeHTML()}${steps}${fb}</div></div>`)}
  return h+`<div class="td-g" data-thtb>${th_paper(c)}<div class="td-r">${tdNums(c)}${tdCard(c)}</div><div class="pn">${calHTML('today')}</div><div class="pn">${th_steps(c)}</div></div>`};
/* 다시 그려도 목록을 보던 자리를 그대로 */
AFTER.today=()=>{th_after();const b=$('#app .td-b');if(!b)return;if(b.dataset.k==='news'&&!document.hidden)nwSee();const u=S.ui;if(u.td_sk===b.dataset.k)b.scrollTop=u.td_sy||0;b.onscroll=()=>{u.td_sk=b.dataset.k;u.td_sy=b.scrollTop}};
Object.assign(ACT,{
  ntAll:()=>{S.ui.nt_all=1;sched()},
  tdTab:el=>{if(el.dataset.k==='news')nwSee();S.ui.td_tab=el.dataset.k;S.ui.td_sy=0;sched()},
  openTopic:el=>{const k=el.dataset.k;if(k==='_notice'&&A()){ntView(S.talk.find(x=>x.id===el.dataset.id));return}if(k==='_notice'||k==='_benefit'||k==='_event'){go(k==='_benefit'?'collect-benefit':k==='_event'?'collect-event':'collect-products');return}if(k==='_fb'){go('plan-camp');return}if(typeof openMod==='function')openMod(k)}});
