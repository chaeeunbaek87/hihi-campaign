/* v-today.js — 투데이 (관리자 · 담당자 · MD)
   위: 지금 진행 중인 단계 한 줄 요약 / 왼쪽: 진행 단계 캘린더 / 오른쪽: 밀린 일 · 피드백 · 새 소식 */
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

function todaySummary(c,mdOnly){const ev=planSorted(c,mdOnly),cur=ev.filter(e=>evSt(e)==='now'),next=ev.find(e=>evSt(e)==='soon'),dO=dd(c.open),dC=dd(c.close);
  const big=dO>0?['오픈까지','D-'+dO]:dC!=null&&dC>=0?['운영',(1-dO)+'일차']:['','종료'];
  const range=cur.length?mdS(cur.reduce((a,e)=>e.s<a?e.s:a,cur[0].s))+' – '+mdS(cur.reduce((a,e)=>evEnd(e)>a?evEnd(e):a,evEnd(cur[0]))):'';
  return `<div class="tsum"><div class="now"><p class="ey2">${cur.length?'진행 중':next?'다음 일정':'일정'}</p><b>${esc(cur.length?cur.map(e=>e.n).join(' · '):next?next.n:'등록된 일정이 없어요')}</b><small>${esc(cur.length?range:next?evWhen(next):'')}</small></div><div class="meta"><b>${esc(c.name)}</b><br>${esc(md(c.open)+' – '+md(c.close))}</div><div class="dday"><small>${big[0]}</small><b>${big[1]}</b></div></div>`}

/* 밀린 일 · 기한이 지났는데 끝나지 않은 일만 모아 보여 줌 */
function lateList(c){const t=tdy(),plan=planSorted(c,false);
  const late=plan.filter(e=>!e.done&&evEnd(e)<t).sort((a,b)=>evEnd(a).localeCompare(evEnd(b)));
  const due=dueFrom(plan,c.open),md1=due.md1||(c.due||{}).md1;
  const short=[];if(md1&&md1<=t){let tm='';sortedMods().forEach(m=>{const hh=m.head||{};if(hh.time)tm=hh.time;if(ct(m)!=='product'||!m.min)return;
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

VIEWS.today=()=>{const c=C();let h=head('투데이','',dateEy());
  if(MDV()){const di=dueInfo(c),mine=S.rows.filter(isMine);
    h+=`<div class="tsum"><div class="now"><p class="ey2">MD 취합</p><b>${esc(di.t)}</b><small>${esc(di.s)}</small></div><div class="meta"><b>${esc(c.name)}</b><br>${esc(md(c.open)+' – '+md(c.close))}</div>${di.n!=null&&di.n>=0?`<div class="dday"><small>남은 기간</small><b>${dlabel(di.n)}</b></div>`:''}</div>`;
    const side=[typeof fbMineHTML==='function'?`<div class="pn">${fbMineHTML()}</div>`:'',noticeHTML(),
      `<div class="pn">${sh('내 항목','<button type="button" class="lk" data-a="go" data-t="collect-mine">모두 보기</button>',1)}<div class="tiles"><div class="tile"><b>${mine.length}</b><span>작성</span></div><div class="tile"><b>${mine.filter(r=>r.set).length}</b><span>세팅 완료</span></div><div class="tile"><b>${mine.filter(r=>!r.set).length}</b><span>세팅 전</span></div></div></div>`].join('');
    return h+`<div class="tgrid"><div class="pn">${calHTML('today',{md:true})}</div><div class="tcol">${side}</div></div>`}
  h+=todaySummary(c,false);
  const side=`<div class="pn">${lateHTML(c)}</div>`+(typeof fbTodayHTML==='function'?`<div class="pn">${fbTodayHTML()}</div>`:'')+`<div class="pn">${newsHTML()}</div>`;
  return h+`<div class="tgrid"><div class="pn">${calHTML('today')}</div><div class="tcol">${side}</div></div>`};
Object.assign(ACT,{
  tdAll:()=>{S.ui.td_all=!S.ui.td_all;sched()},
  openTopic:el=>{const k=el.dataset.k;if(k==='_notice'||k==='_benefit'||k==='_event'){go(k==='_benefit'?'collect-benefit':k==='_event'?'collect-event':'collect-products');return}if(k==='_fb'){go('plan-camp');return}if(typeof openMod==='function')openMod(k)}});
