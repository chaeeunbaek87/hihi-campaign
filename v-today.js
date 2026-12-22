/* v-today.js — 투데이 (관리자 · 담당자 · MD)
   왼쪽: 진행 단계 캘린더 · 밀린 일/진행 단계/피드백/새 소식 / 오른쪽 큰 칸: 테마 기본 정보 (바로 편집) */
css(`
.tsum{display:flex;align-items:center;gap:28px;margin:0 0 16px;padding:16px 20px;border-radius:14px;background:var(--pn);border:1px solid var(--ln)}
.tsum .now{flex:1;min-width:0}
.tsum .ey2{margin:0;font-size:12px;font-weight:600;color:var(--ink2)}
.tsum .now b{display:block;margin-top:2px;font-size:17px;font-weight:700;letter-spacing:-.3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tsum .now small{display:block;margin-top:2px;font-size:12.5px;color:var(--ink2)}
.tsum .meta{flex:0 1 auto;min-width:0;max-width:42%;overflow-wrap:anywhere;font-size:12.5px;line-height:18px;color:var(--ink2);text-align:right}
.tsum .meta b{color:var(--ink);font-weight:600}
.tsum .dday{flex:none;display:flex;flex-direction:column;align-items:flex-end;padding-left:24px;border-left:1px solid var(--ln)}
.tsum .dday small{font-size:12px;color:var(--ink2)}
.tsum .dday b{font-size:26px;line-height:30px;font-weight:700;letter-spacing:-.5px;white-space:nowrap}
.tsum .dday small{white-space:nowrap}
/* 왼쪽 캘린더 · 오른쪽 테마 기본 정보 (가장 크게) */
.td-g{--tbtop:71px;display:grid;grid-template-columns:clamp(360px,30%,520px) minmax(0,1fr);gap:16px;align-items:start}
.td-l{display:grid;gap:16px}
#app .td-l .pn{padding:16px;border-radius:12px}
#app .td-l .cal-h{flex-wrap:wrap;row-gap:8px}
#app .td-l .cal-t b{min-width:0;font-size:15px}
#app .td-l .ce:not(.big){padding:0 5px}
.td-seg{display:flex;align-items:center;gap:3px;margin-top:9px}
.td-seg button{flex:1 1 0;max-width:52px;height:8px;padding:0;border:0;border-radius:4px;background:var(--fill)}
.td-seg button.done{background:color-mix(in srgb,var(--tint) 32%,transparent)}.td-seg button.now{background:var(--tint)}.td-seg button.late{background:var(--red)}
.td-seg button:hover{transform:scaleY(1.5)}
.tsum .td-seg small{flex:none;margin:0 0 0 8px;font-size:12px;white-space:nowrap;font-variant-numeric:tabular-nums}
.td-k{flex:none;padding:4px 10px;border:0;border-radius:10px;background:none;color:inherit;text-align:right}
.td-k:hover{background:var(--hover)}
.td-k small{display:block;font-size:12px;color:var(--ink2);white-space:nowrap}.td-k b{display:block;font-size:17px;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
.td-tb{display:flex;gap:2px;margin:-4px -4px 10px;border-bottom:1px solid var(--ln)}
.td-tb button{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;gap:4px;height:36px;margin-bottom:-1px;padding:0 4px;border:0;border-bottom:2px solid transparent;background:none;color:var(--ink2);font-size:13px;font-weight:500;white-space:nowrap}
.td-tb button.on{border-bottom-color:var(--ink);color:var(--ink);font-weight:700}
.td-tb em{min-width:17px;height:17px;padding:0 5px;border-radius:9px;background:var(--fill);color:var(--ink2);font-size:11px;font-style:normal;font-weight:700;line-height:17px;text-align:center}
.td-tb em.r{background:var(--red);color:#fff}
#app .td-b>.sh:first-child{justify-content:flex-end;min-height:0;margin:0!important}
.td-b>.sh:first-child h2,.td-b>.sh:first-child .cnt,.td-b>.sh:first-child .pc-cnt,.td-b>.sh:first-child .th-cnt{display:none}
@media (max-width:1100px){.td-g{grid-template-columns:minmax(0,1fr)}.td-g .th-paper{order:-1}}
@media (max-width:600px){.td-k{padding:4px 0;text-align:left}.tsum .dday{margin-left:auto}}
/* 좁은 화면: 진행 중 한 줄 → 아래에 기획전 이름 · D-day */
@media (max-width:600px){.tsum{flex-wrap:wrap;gap:12px 16px}.tsum .now{flex:1 0 100%}.tsum .meta{flex:1 1 0;max-width:none;text-align:left}.tsum .dday{padding-left:16px}}
.tgrid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:16px;align-items:start}
.tcol{display:grid;gap:16px}
@media (min-width:1500px){.tgrid{grid-template-columns:minmax(0,1fr) 400px}}
@media (max-width:1100px){.tgrid{grid-template-columns:1fr}}
.lt-g{margin:14px 0 4px;font-size:12px;font-weight:600;color:var(--ink2)}
.lt-g:first-of-type{margin-top:4px}
.lrw{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;padding:8px 0;border:0;border-top:1px solid var(--ln);background:none;text-align:left;font-size:13.5px}
.lt-g+.lrw{border-top:0}
.lrw b{display:block;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lrw small{display:block;margin-top:1px;font-size:12px;color:var(--ink2)}
.lrw .dn{font-size:13px;font-weight:700;color:var(--red);white-space:nowrap}
.lrw .ck{width:22px;height:22px}.lrw .ck svg{width:12px;height:12px}
.lrw .ico{display:grid;place-items:center;box-sizing:border-box;min-width:28px;width:max-content;max-width:64px;height:28px;padding:0 6px;border-radius:8px;background:var(--fill);font-size:11px;font-weight:700;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
button.lrw:hover{background:var(--hover)}
.tcs{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.tcs span{max-width:100%;overflow-wrap:anywhere;padding:1px 7px;border-radius:5px;background:color-mix(in srgb,var(--red) 9%,transparent);font-size:11.5px;color:var(--ink2)}
.tcs span b{display:inline;color:var(--red);font-weight:700}
.cnt{min-width:22px;height:22px;padding:0 7px;border-radius:11px;background:var(--red);color:#fff;font-size:12px;font-weight:700;line-height:22px;text-align:center}
.cnt.z{background:var(--fill);color:var(--ink2)}
.nw-i{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;align-items:start;width:100%;padding:8px 0;border:0;border-top:1px solid var(--ln);background:none;text-align:left}
.nw-i:first-child{border-top:0}
.nw-i p{margin:0;overflow-wrap:anywhere;font-size:13.5px;line-height:19px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.nw-i small{display:block;margin-top:2px;font-size:12px;color:var(--ink2)}
`);

/* 밀린 일 · 기한이 지났는데 끝나지 않은 일만 모아 보여 줌 */
function lateList(c){const t=tdy(),plan=planSorted(c,false);
  const late=plan.filter(e=>!e.done&&evEnd(e)<t).sort((a,b)=>evEnd(a).localeCompare(evEnd(b)));
  const due=dueFrom(plan,c.open),md1=due.md1||(c.due||{}).md1;
  const short=[];if(md1&&md1<=t){const sec=modSecs();sortedMods().forEach(m=>{const tm=sec[m.id]||'';if(ct(m)!=='product'||!m.min)return;
    const tabs=(m.tabs||[]).map(x=>({n:x.n,k:S.rows.filter(r=>r.mod===m.id&&r.tab===x.n).length})).filter(x=>x.k<m.min);if(tabs.length)short.push({m,tm,tabs})})}
  const slots=S.slots.filter(s=>(s.st||'준비')==='준비'&&s.due&&s.due<t);
  return {late,short,slots,today:plan.filter(e=>!e.done&&evEnd(e)===t&&e.s<=t),n:late.length+short.length+slots.length}}
function lateHTML(c){const L0=lateList(c);let h=sh('밀린 일',`<span class="cnt${L0.n?'':' z'}">${L0.n}</span>`,1);
  if(!L0.n&&!L0.today.length)return h+'<p class="note">기한이 지난 일이 없어요</p>';
  if(L0.late.length)h+=`<p class="lt-g">일정</p>`+L0.late.map(e=>`<div class="lrw"><button type="button" class="ck" data-a="calDone" data-id="${esc(e.id)}" aria-label="${esc(e.n)} 완료">${IC.check}</button><button type="button" style="border:0;background:none;padding:0;text-align:left" data-a="calEv" data-id="${esc(e.id)}"><b>${esc(e.n)}</b><small>기한 ${esc(md(evEnd(e)))}${evWho(e)?' · '+esc(evWho(e)):''}</small></button><span class="dn">${dlabel(dd(evEnd(e)))}</span></div>`).join('');
  const md1=(dueFrom(planOf(c),c.open).md1||(c.due||{}).md1),SH0=S.ui.td_all?L0.short:L0.short.slice(0,4);
  if(L0.short.length)h+=`<p class="lt-g">목표에 못 미친 탭 · 1차 마감 ${md1===tdy()?'오늘':esc(mdS(md1))}</p>`+SH0.map(x=>`<button type="button" class="lrw" data-a="openMod" data-id="${esc(x.m.id)}" data-i="${(x.m.tabs||[]).findIndex(t=>t.n===x.tabs[0].n)}"><span class="ico">${esc(x.tm||'·')}</span><span><b>${esc(x.m.name)}</b><span class="tcs">${x.tabs.map(t=>`<span>${esc(t.n)} <b>${t.k}</b>/${x.m.min}</span>`).join('')}</span></span>${IC.chev}</button>`).join('')+(L0.short.length>4?`<button type="button" class="lk" style="margin-top:4px" data-a="tdAll">${S.ui.td_all?'접기':'모듈 '+L0.short.length+'개 모두 보기'}</button>`:'');
  if(L0.slots.length)h+=`<p class="lt-g">편성 신청</p>`+L0.slots.map(s=>`<button type="button" class="lrw" data-a="go" data-t="slots"><span class="ico">${esc(String(s.ch||'구좌').slice(0,2))}</span><span><b>${esc(s.place||s.ch||'구좌')}</b><small>신청 기한 ${esc(md(s.due))}</small></span><span class="dn">${dlabel(dd(s.due))}</span></button>`).join('');
  if(L0.today.length)h+=`<p class="lt-g">오늘 마감</p>`+L0.today.map(e=>`<div class="lrw"><button type="button" class="ck" data-a="calDone" data-id="${esc(e.id)}" aria-label="${esc(e.n)} 완료">${IC.check}</button><button type="button" style="border:0;background:none;padding:0;text-align:left" data-a="calEv" data-id="${esc(e.id)}"><b>${esc(e.n)}</b>${evWho(e)?`<small>${esc(evWho(e))}</small>`:''}</button><span class="dn" style="color:var(--ink)">오늘</span></div>`).join('');
  return h}
function newsHTML(){const tk=S.talk.filter(x=>x.topic!=='_fb').sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,6);
  let h=sh('새 소식','<button type="button" class="lk" data-a="talkNew" data-k="_notice">공지 남기기</button>',1);
  if(!tk.length)return h+'<p class="note">아직 새 소식이 없어요</p>';
  return h+tk.map(x=>`<button type="button" class="nw-i" data-a="openTopic" data-k="${esc(x.topic)}"><span class="ic l" style="width:28px;height:28px;border-radius:8px;font-size:10px">${esc(String(x.team||'').slice(0,2))}</span><span><p>${esc(x.text)}</p><small>${esc(x.team)} ${esc(x.name)} · ${esc(topicName(x.topic))} · ${tAgo(x.at)}</small></span></button>`).join('')}
function noticeHTML(){const nt=S.talk.filter(x=>x.topic==='_notice').sort((a,b)=>b.at-a.at).slice(0,3);if(!nt.length)return '';
  return `<div class="pn">${sh('공지','',1)}${nt.map(x=>`<div class="nw-i" style="grid-template-columns:1fr"><span><p style="-webkit-line-clamp:4">${esc(x.text)}</p><small>${esc(x.team)} ${esc(x.name)} · ${tAgo(x.at)}</small></span></div>`).join('')}</div>`}

/* 위 한 줄: 지금 하는 일 · 전체 단계(칸 하나 = 단계 하나, 누르면 일정) · 상품 취합 · 오픈까지 */
function tdBar(c){const ev=planSorted(c,false),cur=ev.filter(e=>evSt(e)==='now'),next=ev.find(e=>evSt(e)==='soon'),done=ev.filter(e=>e.done).length,dO=dd(c.open),dC=dd(c.close);
  const big=dO>0?['오픈까지','D-'+dO]:dC!=null&&dC>=0?['운영',(1-dO)+'일차']:['','종료'];
  const R=S.rows.filter(r=>S.mods.some(m=>m.id===r.mod)),sd=R.filter(r=>r.set).length;
  return `<div class="tsum"><div class="now"><p class="ey2">${cur.length?'진행 중':next?'다음 일정':'일정'}</p><b>${esc(cur.length?cur.map(e=>e.n).join(' · '):next?next.n:'등록된 일정이 없어요')}</b><div class="td-seg">${ev.map(e=>`<button type="button" class="${evSt(e)}" data-a="calEv" data-id="${esc(e.id)}" title="${esc(e.n+' · '+evWhen(e))}" aria-label="${esc(e.n)}"></button>`).join('')}<small>${done}/${ev.length} 완료</small></div></div><button type="button" class="td-k" data-a="go" data-t="collect-products"><small>상품 취합</small><b>${R.length.toLocaleString('ko-KR')}건</b><small>세팅 ${R.length?Math.round(sd/R.length*100):0}%</small></button><div class="dday"><small>${big[0]}</small><b>${big[1]}</b></div></div>`}
/* 캘린더 아래 한 칸에 모음: 밀린 일 · 진행 단계 · 피드백 · 새 소식 */
function tdCard(c){const n=lateList(c).n,fb=S.talk.filter(t=>t.topic==='_fb'&&t.st!=='done').length,nw=S.talk.filter(x=>x.topic!=='_fb').length;
  const T=[['late','밀린 일',n],['steps','진행 단계',0],['fb','피드백',fb],['news','새 소식',nw]],on=T.some(t=>t[0]===S.ui.td_tab)?S.ui.td_tab:n?'late':'steps';
  return `<div class="pn td-c"><div class="td-tb" role="tablist">${T.map(([k,l,m])=>`<button type="button" role="tab" aria-selected="${on===k}" class="${on===k?'on':''}" data-a="tdTab" data-k="${k}">${l}${m?`<em class="${k==='late'?'r':''}">${m>99?'99+':m}</em>`:''}</button>`).join('')}</div><div class="td-b">${on==='late'?lateHTML(c):on==='steps'?th_steps(c):on==='fb'?fbTodayHTML():newsHTML()}</div></div>`}
VIEWS.today=()=>{const c=C(),h=head('투데이','',dateEy());
  if(MDV()){const di=dueInfo(c),mine=S.rows.filter(isMine),th=visOn('plan-theme');
    const bar=`<div class="tsum"><div class="now"><p class="ey2">MD 취합</p><b>${esc(di.t)}</b><small>${esc(di.s)}</small></div><div class="meta"><b>${esc(c.name)}</b><br>${esc(md(c.open)+' – '+md(c.close))}</div>${di.n!=null&&di.n>=0?`<div class="dday"><small>남은 기간</small><b>${dlabel(di.n)}</b></div>`:''}</div>`;
    const side=[`<div class="pn">${fbMineHTML()}</div>`,noticeHTML(),
      `<div class="pn">${sh('내 항목','<button type="button" class="lk" data-a="go" data-t="collect-mine">모두 보기</button>',1)}<div class="tiles"><div class="tile"><b>${mine.length}</b><span>작성</span></div><div class="tile"><b>${mine.filter(r=>r.set).length}</b><span>세팅 완료</span></div><div class="tile"><b>${mine.filter(r=>!r.set).length}</b><span>세팅 전</span></div></div></div>`].join('');
    /* 관리자가 테마 기본 정보를 MD에게 공개했을 때만 큰 칸에 보여 줌 */
    if(th)return h+bar+`<div class="td-g" data-thtb><div class="td-l"><div class="pn">${calHTML('today',{md:true})}</div>${side}</div>${th_paper(c)}</div>`;
    return h+bar+`<div class="tgrid"><div class="pn">${calHTML('today',{md:true})}</div><div class="tcol">${side}</div></div>`}
  return h+tdBar(c)+`<div class="td-g" data-thtb><div class="td-l"><div class="pn">${calHTML('today')}</div>${tdCard(c)}</div>${th_paper(c)}</div>`};
AFTER.today=()=>th_after();
Object.assign(ACT,{
  tdTab:el=>{S.ui.td_tab=el.dataset.k;sched()},
  tdAll:()=>{S.ui.td_all=!S.ui.td_all;sched()},
  openTopic:el=>{const k=el.dataset.k;if(k==='_notice'||k==='_benefit'||k==='_event'){go(k==='_benefit'?'collect-benefit':k==='_event'?'collect-event':'collect-products');return}if(k==='_fb'){go('plan-camp');return}if(typeof openMod==='function')openMod(k)}});
