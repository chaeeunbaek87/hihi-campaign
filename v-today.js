/* v-today.js — 투데이 (관리자 · 담당자 · MD)
   왼쪽: 테마 기본 정보 (수정을 눌러야 편집) → 진행 단계 / 오른쪽: 오픈까지 · 취합 숫자 → 캘린더 → 기한 · 피드백 · 새 소식 */
css(`
/* 왼쪽 테마 기본 정보 · 오른쪽 일정과 챙길 일 (한 화면에 맞게 채우고, 목록이 길면 목록 안에서 스크롤) */
.td-g{--tbtop:71px;display:grid;grid-template-columns:minmax(0,1fr) clamp(380px,31%,540px);gap:16px;align-items:stretch;min-height:calc(var(--vh) - var(--tbtop) - 50px)}
.td-l,.td-r{display:flex;flex-direction:column;gap:16px;min-width:0}
.td-l>.th-paper{flex:1 0 auto}
@media (min-width:2400px){.td-c{min-height:176px!important}}
/* 보기 상태에서는 문서 끝의 빈 줄을 숨김 */
#app .td-l .rte.ro .rte-ed{padding-bottom:12px}
#app .td-l .rte.ro .rte-ed>:last-child:is(p,div):not(:has(img)):is(:empty,:has(>br:only-child)){display:none}
#app .td-l .pn{padding:16px 20px 14px 28px;border-radius:12px}
/* 진행 단계 · 여러 줄로 한눈에 */
#app .td-l .th-steps{grid-template-columns:repeat(auto-fill,minmax(206px,1fr));gap:2px 20px}
#app .td-l .th-st::before{display:none}
#app .td-r .pn{padding:16px 18px;border-radius:12px}
#app .td-r .cal-h{flex-wrap:wrap;gap:8px}
#app .td-r .cal-r{margin-left:auto}
#app .td-r .cal-t b{min-width:0;font-size:16px}
#app .td-r .ce:not(.big){padding:0 6px;font-size:12px}
#app .td-r .cw{min-height:calc(32px + var(--l,0) * 25px + 6px)}
#app .td-r .cev{padding-top:32px}#app .td-r .cd{padding-top:4px}
/* 숫자 세 칸 */
#app .td-r .td-n{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:0;overflow:hidden}
.td-n>*{padding:13px 18px 12px;border:0;border-left:1px solid var(--ln);background:none;color:inherit;text-align:left}
.td-n>*:first-child{border-left:0}
.td-n>button:hover{background:var(--hover)}
.td-n small{display:block;font-size:13px;line-height:18px;color:var(--ink2);white-space:nowrap}
.td-n b{display:block;margin-top:1px;font-size:23px;line-height:29px;font-weight:700;letter-spacing:-.5px;white-space:nowrap;font-variant-numeric:tabular-nums}
/* MD 취합 기한 */
#app .td-d{display:flex;align-items:center;justify-content:space-between;gap:16px}
.td-d b{display:block;font-size:16px;line-height:22px;font-weight:700}
.td-d small{display:block;margin-top:2px;font-size:13px;line-height:18px;color:var(--ink2)}
.td-d em{flex:none;font-size:24px;line-height:30px;font-style:normal;font-weight:700;letter-spacing:-.5px;white-space:nowrap}
.td-d em.r{color:var(--red)}
/* 기한 · 피드백 · 새 소식 */
.td-c{display:flex;flex-direction:column;flex:1 1 auto;min-height:252px}
.td-tb{flex:none;display:flex;gap:2px;margin:-4px -6px 8px;border-bottom:1px solid var(--ln)}
.td-tb button{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;gap:5px;height:38px;margin-bottom:-1px;padding:0 4px;border:0;border-bottom:2px solid transparent;background:none;color:var(--ink2);font-size:14px;font-weight:500;white-space:nowrap}
.td-tb button.on{border-bottom-color:var(--ink);color:var(--ink);font-weight:700}
.td-b{flex:1 1 0;min-height:0;margin:0 -8px;padding:0 8px;overflow-y:auto}
#app .td-b>.sh:first-child{justify-content:flex-end;min-height:0;margin:0!important}
.td-b>.sh:first-child h2,.td-b>.sh:first-child .rb-n,.td-b>.sh:first-child .th-cnt{display:none}
@media (max-width:899px){#app .td-l .pn{padding:16px}.td-g{margin-top:14px}}
@media (max-width:1100px){.td-g{grid-template-columns:minmax(0,1fr);min-height:0}.td-c{min-height:0}.td-b{flex:none;overflow:visible}}
.lrw{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;padding:6px 0;border:0;border-top:1px solid var(--ln);background:none;text-align:left;font-size:14.5px}
.lrw:first-child{border-top:0}
.lrw b{display:block;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lrw .nm{display:flex;align-items:baseline;gap:8px;min-width:0}.lrw .nm b{flex:0 1 auto;min-width:0}.lrw .nm small{flex:none;margin:0}
.lrw small{display:block;margin-top:1px;font-size:13px;color:var(--ink2)}
.lrw .dn{font-size:14px;font-weight:700;color:var(--red);white-space:nowrap}
.lrw .ico{display:block;box-sizing:border-box;width:48px;height:26px;padding:0 4px;border-radius:7px;background:var(--fill);font-size:12px;line-height:26px;text-align:center;font-weight:600;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
button.lrw:hover{background:var(--hover)}
.nw-i{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;align-items:start;width:100%;padding:8px 0;border:0;border-top:1px solid var(--ln);background:none;text-align:left}
.nw-i:first-child{border-top:0}
.nw-i p{margin:0;overflow-wrap:anywhere;font-size:14.5px;line-height:21px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.nw-i small{display:block;margin-top:2px;font-size:13px;color:var(--ink2)}
`);

/* 기한 · 기한이 된 일(일정 · 채울 탭 · 편성 신청)만 모아 보여 줌 */
function lateList(c){const t=tdy(),plan=planSorted(c,false);
  const late=plan.filter(e=>!e.done&&evEnd(e)<t).sort((a,b)=>evEnd(a).localeCompare(evEnd(b)));
  const due=dueFrom(plan,c.open),md1=due.md1||(c.due||{}).md1;
  const short=S.got.mods&&S.got.rows&&md1&&md1<=t?co_shorts():[];
  const slots=sl_due().sort((a,b)=>String(a.due).localeCompare(String(b.due))),today=plan.filter(e=>!e.done&&evEnd(e)===t&&e.s<=t);
  return {late,short,slots,today,n:late.length+short.length+slots.length+today.length}}
/* 한 줄에 하나 · [날짜나 시간대] 이름 (무슨 일인지) · 오른쪽에 빨간 글자 */
const lateRow=(at,ic,n,sm,r)=>`<button type="button" class="lrw" ${at}><span class="ico">${esc(ic||'·')}</span><span class="nm"><b>${esc(n)}</b><small>${esc(sm)}</small></span><span class="dn">${esc(r)}</span></button>`;
function lateHTML(c){const L0=lateList(c);if(!L0.n)return '<p class="note">지금 챙길 기한이 없어요</p>';
  return [...L0.late,...L0.today].map(e=>lateRow(`data-a="calEv" data-id="${esc(e.id)}"`,mdS(evEnd(e)),e.n||'일정',['일정',evWho(e)].filter(Boolean).join(' · '),dlabel(dd(evEnd(e))))).join('')
    +L0.slots.map(s=>lateRow('data-a="go" data-t="slots"',mdS(s.due),s.place||s.ch||'구좌','편성 신청',dlabel(dd(s.due)))).join('')
    +L0.short.map(x=>lateRow(`data-a="openMod" data-id="${esc(x.m.id)}" data-i="${x.tabs[0].i}" title="${esc(x.tabs.map(t=>t.n+' '+t.k+'/'+t.min).join(', '))}"`,x.tm,x.m.name,'상품 채우기',x.tabs.length>1?`탭 ${x.tabs.length}개`:`${x.tabs[0].n} ${x.tabs[0].k}/${x.tabs[0].min}`)).join('')}
/* 새 소식 · 다른 사람이 남긴 글 가운데 아직 안 본 것만 빨간 숫자로 */
const nwAll=()=>S.talk.filter(x=>x.topic!=='_fb').sort((a,b)=>(b.at||0)-(a.at||0));
const nwNew=()=>{const ts=LS.get('nwSeen',{})[S.cid]||0;return nwAll().filter(x=>x.uid!==S.uid&&(x.at||0)>ts).length};
function nwSee(){if(!nwNew())return;const m=LS.get('nwSeen',{});m[S.cid]=Date.now();LS.set('nwSeen',m)}
function newsHTML(){const tk=nwAll().slice(0,12);
  let h=sh('새 소식',S.ro?'':'<button type="button" class="lk" data-a="talkNew" data-k="_notice">공지 남기기</button>',1);
  if(!tk.length)return h+'<p class="note">아직 새 소식이 없어요</p>';
  return h+tk.map(x=>`<button type="button" class="nw-i" data-a="openTopic" data-k="${esc(x.topic)}"><span class="ic l" style="width:28px;height:28px;border-radius:8px;font-size:10px">${esc(String(x.team||'').slice(0,2))}</span><span><p>${esc(x.text)}</p><small>${esc(x.team)} ${esc(x.name)} · ${esc(topicName(x.topic))} · ${tAgo(x.at)}</small></span></button>`).join('')}
function noticeHTML(){const nt=S.talk.filter(x=>x.topic==='_notice').sort((a,b)=>b.at-a.at).slice(0,3);if(!nt.length)return '';
  return `<div class="pn">${sh('공지','',1)}${nt.map(x=>`<div class="nw-i" style="grid-template-columns:1fr"><span><p style="-webkit-line-clamp:4">${esc(x.text)}</p><small>${esc(x.team)} ${esc(x.name)} · ${tAgo(x.at)}</small></span></div>`).join('')}</div>`}

/* 숫자 세 칸: 오픈까지 · 상품 취합 · 세팅 완료 */
function tdNums(c){const dO=dd(c.open),dC=dd(c.close),R=S.rows.filter(r=>S.mods.some(m=>m.id===r.mod)),sd=R.filter(r=>r.set).length;
  const a=dO>0?['오픈까지','D-'+dO]:dC!=null&&dC>=0?['운영',(1-dO)+'일차']:['운영','종료'];
  const go=(l,v)=>`<button type="button" data-a="go" data-t="collect-products"><small>${l}</small><b>${v}</b></button>`;
  return `<div class="pn td-n"><div><small>${a[0]}</small><b>${a[1]}</b></div>${go('상품 취합',R.length.toLocaleString('ko-KR')+'건')}${go('세팅 완료',(R.length?Math.round(sd/R.length*100):0)+'%')}</div>`}
/* 캘린더 아래 한 칸: 기한 · 피드백 · 새 소식 (챙길 일이 있으면 모두 빨간 숫자) */
function tdCard(c){const n=lateList(c).n,fb=fbTodo(),nw=S.ui.td_tab==='news'?0:nwNew();
  const T=[['late','기한',n],['fb','피드백',fb],['news','새 소식',nw]],on=T.some(t=>t[0]===S.ui.td_tab)?S.ui.td_tab:n||!fb?'late':'fb';
  return `<div class="pn td-c"><div class="td-tb" role="tablist">${T.map(([k,l,m])=>`<button type="button" role="tab" aria-selected="${on===k}" class="${on===k?'on':''}" data-a="tdTab" data-k="${k}">${l}${m?`<em class="rb-n">${m>99?'99+':m}</em>`:''}</button>`).join('')}</div><div class="td-b" data-k="${on}">${on==='late'?lateHTML(c):on==='fb'?fbTodayHTML():newsHTML()}</div></div>`}
VIEWS.today=()=>{const c=C(),h=head('투데이','',dateEy());
  if(MDV()){const di=dueInfo(c),mine=S.rows.filter(isMine),cal=`<div class="pn">${calHTML('today',{md:true})}</div>`;
    const due=`<div class="pn td-d"><div><b>${esc(di.t)}</b>${di.s?`<small>${esc(di.s)}</small>`:''}</div>${di.n!=null&&di.n>=0?`<em${di.r?' class="r"':''}>${dlabel(di.n)}</em>`:''}</div>`;
    const side=`<div class="pn td-n">${[['내가 작성한 항목',mine.length],['세팅 완료',mine.filter(r=>r.set).length],['세팅 전',mine.filter(r=>!r.set).length]].map(([l,v])=>`<button type="button" data-a="go" data-t="collect-mine"><small>${l}</small><b>${v}</b></button>`).join('')}</div>${noticeHTML()}<div class="pn">${fbMineHTML()}</div>`;
    /* 관리자가 테마 기본 정보를 MD에게 공개했을 때만 큰 칸에 보여 줌 */
    return h+(visOn('plan-theme')?`<div class="td-g" data-thtb>${th_paper(c)}<div class="td-r">${due}${cal}${side}</div></div>`:`<div class="td-g" data-thtb style="align-items:start">${cal}<div class="td-r">${due}${side}</div></div>`)}
  return h+`<div class="td-g" data-thtb><div class="td-l">${th_paper(c)}<div class="pn">${th_steps(c)}</div></div><div class="td-r">${tdNums(c)}<div class="pn">${calHTML('today')}</div>${tdCard(c)}</div></div>`};
/* 다시 그려도 목록을 보던 자리를 그대로 */
AFTER.today=()=>{th_after();const b=$('#app .td-b');if(!b)return;if(b.dataset.k==='news'&&!document.hidden)nwSee();const u=S.ui;if(u.td_sk===b.dataset.k)b.scrollTop=u.td_sy||0;b.onscroll=()=>{u.td_sk=b.dataset.k;u.td_sy=b.scrollTop}};
Object.assign(ACT,{
  tdTab:el=>{if(el.dataset.k==='news')nwSee();S.ui.td_tab=el.dataset.k;S.ui.td_sy=0;sched()},
  openTopic:el=>{const k=el.dataset.k;if(k==='_notice'||k==='_benefit'||k==='_event'){go(k==='_benefit'?'collect-benefit':k==='_event'?'collect-event':'collect-products');return}if(k==='_fb'){go('plan-camp');return}if(typeof openMod==='function')openMod(k)}});
