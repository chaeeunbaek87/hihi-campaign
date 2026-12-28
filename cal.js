/* cal.js — 진행 단계 · 일정 캘린더 (투데이 · 테마 기본 정보 공용)
   데이터: camps.plan = [{id, n, kind:'step', s, e, t1, t2, allDay, who, team, md, done}]
   유형 구분 없음 · 새로 등록하는 일정은 모두 'step'. 예전에 다른 유형('meet' 등)으로 저장된 일정도 화면에서는 똑같이 보여 줌.
   기본 단계(STEP_TPL로 자동으로 잡힌 것)는 id가 'st숫자', 직접 등록한 일정은 'ev…' → '단계 다시 잡기' 때 직접 등록한 일정은 그대로 둠.
   calHTML(id, {md}) 로 어디서든 같은 캘린더를 그림. id마다 보고 있는 달 · 보기(월/주)를 따로 기억함. */
/* 기본 단계 = id가 'st숫자'이고, 유형이 '단계'이거나 이름이 기본 단계 이름 그대로인 것 (예전 화면에서 유형만 바꾼 기본 단계도 기본 단계로 봄) */
const cal_isTpl=x=>!!x&&/^st\d+$/.test(String(x.id||''))&&(x.kind==='step'||STEP_TPL_OLD.some(t=>t.n===stK(x)));
/* 기획전마다 쓰는 기본 단계 틀 · 예전 틀(MD 인터뷰 포함)로 잡힌 기획전은 계속 예전 틀 */
const cal_tpl=c=>planOf(c).some(x=>cal_isTpl(x)&&stK(x)==='MD 인터뷰')?STEP_TPL_OLD:STEP_TPL;
/* 지난 6단계 할 일 → 예전 13단계(STEP_TPL_OLD) 완료 여부 */
const STEP_MAP=[['테마 컨펌',t=>/^테마/.test(t)],['디자인 전달',t=>t==='디자인 전달'],['MD 인터뷰',t=>t==='MD 인터뷰'],['디자인 모듈 협의',t=>/^디자인 모듈 협의/.test(t)],['디자인 모듈 세팅',t=>/^디자인 모듈 세팅/.test(t)],['MD 취합 1차',t=>/MD 취합 1차/.test(t)],['KV 제작',t=>/KV/.test(t)],['편성 신청',t=>/편성/.test(t)],['상품 세팅',t=>/최종 세팅/.test(t)],['검수',t=>t==='검수'],['마감',t=>t==='마감'],['기획전 운영',t=>/오픈 확인/.test(t)]];
function planOf(c){if(!c)return [];if(Array.isArray(c.plan))return c.plan;
  const p=genSteps(c.open,c.close,STEP_TPL_OLD),tasks=(c.steps||[]).flatMap(s=>s.tasks||[]);
  p.forEach(x=>{const m=STEP_MAP.find(([n])=>n===x.n);if(m)x.done=tasks.some(t=>t.d&&m[1](String(t.t||'').trim()))});
  return p}
const evEnd=e=>e.e&&e.e>=e.s?e.e:e.s;
/* done 완료 · late 기한이 된 일(미완료) · now 진행 중 · soon 예정 */
const evSt=e=>{const t=tdy();if(e.done)return 'done';if(evEnd(e)<t)return 'late';if(e.s<=t)return 'now';return 'soon'};
/* 상태 이름 · 기한이 된 일은 '기한 D+3' */
const evStN=e=>({done:'완료',late:'기한 '+dlabel(dd(evEnd(e))),now:'진행 중',soon:'예정'})[evSt(e)];
const evWho=e=>[e.team,e.who].filter(Boolean).join(' ');
const evWhen=e=>{const a=md(e.s)+(e.allDay===false&&e.t1?' '+e.t1:''),b=evEnd(e)!==e.s||(e.allDay===false&&e.t2)?md(evEnd(e))+(e.allDay===false&&e.t2?' '+e.t2:''):'';return a+(b?' – '+b:'')};
function planSorted(c,mdOnly){return planOf(c).filter(e=>e&&pd(e.s)&&(!mdOnly||e.md)).slice().sort((a,b)=>a.s.localeCompare(b.s)||evEnd(b).localeCompare(evEnd(a)))}
/* 지금 저장돼 있는 기획전 (팝업을 여는 사이 다른 사람이 고쳤을 수 있음) */
const cal_c=c=>S.camps.find(x=>x.id===c.id)||c;
/* 저장 · 단계 날짜가 바뀌면 취합 마감 등 기한도 함께 맞춤 */
async function savePlan(c,plan){const due={...(c.due||{})},f=dueFrom(plan,c.open);Object.keys(f).forEach(k=>{if(f[k])due[k]=f[k]});
  /* 이어서 바로 고치는 것(날짜를 고치고 곧장 완료 표시)이 앞의 것을 덮지 않게 화면의 값도 먼저 바꿈 */
  const x=S.camps.find(y=>y.id===c.id),was=x&&[x.plan,x.due];if(x){x.plan=clean(plan);x.due=due}
  const ok=await W.upd('camps/'+c.id,{plan:clean(plan),due});if(!ok&&x&&x.plan!==was[0]){x.plan=was[0];x.due=was[1]}return ok}
/* '기획전 운영' 단계가 운영 기간과 어긋나 있는지 */
const cal_off=c=>{const r=planOf(c).find(x=>cal_isTpl(x)&&stK(x)==='기획전 운영');return !!r&&(r.s!==c.open||evEnd(r)!==c.close)};

const calSt=id=>S.cal[id]||(S.cal[id]={mode:'month',ref:tdy()});
const pillCls=e=>`ce k-step st-${evSt(e)}`;
const pillTx=e=>`${evSt(e)==='late'?'<i class="ce-x">!</i>':''}${evSt(e)==='done'?'<i class="ce-ok">'+IC.check+'</i>':''}<span>${esc(e.n||'일정')}</span>`;
function calHTML(id,o){o=o||{};const c=C(),st=calSt(id),mdOnly=o.md!=null?o.md:MDV(),ev=planSorted(c,mdOnly),r=pd(st.ref)||today0();
  const ttl=st.mode==='week'?(()=>{const s=new Date(r);s.setDate(r.getDate()-r.getDay());const e=new Date(s);e.setDate(s.getDate()+6);return `${s.getFullYear()}년 ${s.getMonth()+1}월 ${s.getDate()}일 – ${e.getMonth()!==s.getMonth()?(e.getMonth()+1)+'월 ':''}${e.getDate()}일`})():`${r.getFullYear()}년 ${r.getMonth()+1}월`;
  /* 이번 달 · 이번 주를 보고 있으면 '오늘' 버튼은 필요 없음 */
  const wk0=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-x.getDay());return +x},t0=today0(),cur=st.mode==='week'?wk0(r)===wk0(t0):r.getFullYear()===t0.getFullYear()&&r.getMonth()===t0.getMonth();
  let h=`<div class="cal" data-cal="${esc(id)}"><div class="cal-h"><div class="cal-t"><button type="button" class="cal-nv" data-a="calNav" data-d="-1" aria-label="이전">${IC.left}</button><b>${ttl}</b><button type="button" class="cal-nv" data-a="calNav" data-d="1" aria-label="다음">${IC.right}</button>${cur?'':'<button type="button" class="cal-td" data-a="calToday">오늘</button>'}</div>
    <div class="cal-r"><div class="segc sm" role="tablist">${[['month','월'],['week','주']].map(([m,l])=>`<button type="button" role="tab" class="${st.mode===m?'on':''}" aria-selected="${st.mode===m}" data-a="calMode" data-m="${m}">${l}</button>`).join('')}</div>${A()?`<button type="button" class="cal-add" data-a="calAdd" aria-label="일정 등록">${IC.plus}일정</button>`:''}</div></div>`;
  h+=`<div class="cal-wk">${[...WK].map((w,i)=>`<span class="${i===0?'sun':i===6?'sat':''}">${w}</span>`).join('')}</div>`;
  h+=st.mode==='week'?calWeek(ev,r):calMonth(ev,r);
  h+='</div>';
  return h}
function weekRow(ev,days,inMonth,maxL){const d0=days[0],d6=days[6],t=tdy();
  const xs=ev.filter(e=>e.s<=d6&&evEnd(e)>=d0),lanes=[],placed=[],more=Array(7).fill(0);
  xs.forEach(e=>{const c0=Math.max(0,days.indexOf(e.s)<0?0:days.indexOf(e.s)),ce=evEnd(e),c1=ce>d6?6:days.indexOf(ce);
    let l=lanes.findIndex(a=>a.every(([x,y])=>c1<x||c0>y));if(l<0){l=lanes.length;lanes.push([])}lanes[l].push([c0,c1]);
    if(l<maxL)placed.push({e,c0,c1,l,cont:e.s<d0,goes:ce>d6});else for(let i=c0;i<=c1;i++)more[i]++});
  const nL=Math.min(lanes.length,maxL);
  return `<div class="cw" style="--l:${nL}"><div class="cbg">${days.map((d,i)=>{const dt=pd(d),o=inMonth&&!inMonth(dt);return `<div class="cd${o?' out':''}${d===t?' today':''}${i===0?' sun':i===6?' sat':''}"${A()?` data-a="calAdd" data-d="${d}" role="button" tabindex="-1" title="${esc(md(d))} 일정 등록"`:''}><span class="cn">${dt.getDate()===1&&inMonth?(dt.getMonth()+1)+'.':''}${dt.getDate()}</span>${more[i]?`<button type="button" class="cmore" data-a="calDay" data-d="${d}">+${more[i]}</button>`:''}</div>`}).join('')}</div>
    <div class="cev">${placed.map(({e,c0,c1,l,cont,goes})=>`<button type="button" class="${pillCls(e)}${cont?' cont':''}${goes?' goes':''}" style="grid-column:${c0+1}/span ${c1-c0+1};grid-row:${l+1}" data-a="calEv" data-id="${esc(e.id)}" title="${esc(e.n+' · '+evWhen(e)+(evWho(e)?' · '+evWho(e):''))}">${pillTx(e)}</button>`).join('')}</div></div>`}
function calMonth(ev,r){const y=r.getFullYear(),m=r.getMonth(),first=new Date(y,m,1),s=new Date(first);s.setDate(1-first.getDay());const last=new Date(y,m+1,0);
  let h='<div class="cal-m">';const cur=new Date(s);
  while(cur<=last||cur.getDay()!==0){const days=[];for(let i=0;i<7;i++){days.push(ymd(cur));cur.setDate(cur.getDate()+1)}h+=weekRow(ev,days,d=>d.getMonth()===m,3);if(cur>last&&cur.getDay()===0)break}
  return h+'</div>'}
function calWeek(ev,r){const s=new Date(r);s.setDate(r.getDate()-r.getDay());const days=[];for(let i=0;i<7;i++){const d=new Date(s);d.setDate(s.getDate()+i);days.push(ymd(d))}
  const t=tdy();
  return `<div class="cal-w">${days.map((d,i)=>{const xs=ev.filter(e=>e.s<=d&&evEnd(e)>=d),dt=pd(d);
    return `<div class="cwd${d===t?' today':''}${i===0?' sun':i===6?' sat':''}"><div class="cwh"${A()?` data-a="calAdd" data-d="${d}" role="button" tabindex="-1"`:''}><span class="cn">${dt.getDate()}</span></div>${xs.map(e=>`<button type="button" class="${pillCls(e)} big" data-a="calEv" data-id="${esc(e.id)}">${pillTx(e)}${(sub=>sub?`<small>${esc(sub)}</small>`:'')([e.allDay===false&&e.t1?e.t1:'',evWho(e)].filter(Boolean).join(' · '))}</button>`).join('')||'<p class="cw-e"></p>'}</div>`}).join('')}</div>`}

/* 일정 보기 · 오른쪽 위 수정을 눌러야 수정 팝업으로 */
function evView(ev){const can=A()&&!S.ro,r=(k,v)=>v?`<div class="row2"><span>${k}</span><span class="v2">${esc(v)}</span></div>`:'';
  sheet({t:ev.n||'일정',ok:null,ios:true,edit:can?()=>evSheet(ev):null,/* 제목 칸에 다 들어가지 않는 긴 이름만 아래에 모두 보여 줌 */
    onOpen:()=>{const t=$('#shT'),p=$('#shB .nt-t');if(t&&p)p.hidden=t.scrollHeight<=t.clientHeight+2},html:`<div class="grp"><p class="nt-t">${esc(ev.n||'')}</p>${r('일시',evWhen(ev))}${r('담당',evWho(ev))}${r('상태',evStN(ev))}${can&&ev.md?r('공유','MD에게 공유'):''}</div>${can?`<button type="button" class="sbtn" data-a="calDoneV" data-id="${esc(ev.id)}">${ev.done?'완료 취소':'완료로 표시'}</button>`:''}`})}
/* 일정 등록 · 수정 팝업 (iOS 일정 등록 형태) */
function evSheet(ev,day){const c=C(),isN=!ev,base={id:nid('ev'),kind:'step',n:'',s:day||tdy(),e:day||tdy(),allDay:true,t1:'',t2:'',who:'',team:'',md:false,done:false};ev={...base,...(ev||{})};
  if(!A()||S.ro)return;
  const html=`<div class="grp"><label class="fl"><span>일정</span><input name="n" value="${esc(ev.n)}" placeholder="예) KV 시안 확인" ${isN?'autofocus':''}></label></div>
    <p class="gt">담당</p><div class="grp">${fi('who','담당자',ev.who,'text','이름')}</div>${chips('team',TEAMS,ev.team,{other:true,ph:'팀 이름'})}
    <p class="gt">일시</p><div class="grp">${fsw('allDay','종일',ev.allDay!==false)}
      <div class="row2"><span>시작</span><span class="dt2"><input type="date" max="2099-12-31" name="s" value="${esc(ev.s)}" aria-label="시작일"><input type="time" name="t1" value="${esc(ev.t1||'')}" class="tm" aria-label="시작 시간"${ev.allDay!==false?' hidden':''}></span></div>
      <div class="row2"><span>종료</span><span class="dt2"><input type="date" max="2099-12-31" name="e" value="${esc(evEnd(ev))}" aria-label="종료일"><input type="time" name="t2" value="${esc(ev.t2||'')}" class="tm" aria-label="종료 시간"${ev.allDay!==false?' hidden':''}></span></div></div>
    <div class="grp">${fsw('done','완료',ev.done)}${fsw('md','MD에게 공유',ev.md)}</div>
    ${isN?'':`<button type="button" class="dang" data-a="evDel" data-id="${esc(ev.id)}">일정 삭제</button>`}`;
  sheet({t:isN?'일정 등록':'일정 수정',ok:'저장',ios:true,html,
    onOpen:b=>{const sw=b.querySelector('[name=allDay]');sw.addEventListener('change',()=>b.querySelectorAll('.tm').forEach(x=>x.hidden=sw.checked));
      const s=b.querySelector('[name=s]'),e=b.querySelector('[name=e]');s.addEventListener('change',()=>{if(!e.value||e.value<s.value)e.value=s.value})},
    onOk:(f,v)=>{if(!v.n){toast('일정을 적어 주세요');return false}if(!th_okD(v.s)){toast('시작일을 정해 주세요');return false}
      if(v.e&&(!th_okD(v.e)||v.e<v.s)){toast('종료일을 시작일 이후로 정해 주세요');return false}
      const e=v.e||v.s;if(!v.allDay&&e===v.s&&v.t1&&v.t2&&v.t2<v.t1){toast('종료 시간을 시작 시간 이후로 정해 주세요');return false}
      const nx={...ev,kind:ev.kind||'step',n:v.n,s:v.s,e,allDay:!!v.allDay,t1:v.allDay?'':v.t1,t2:v.allDay?'':v.t2,who:v.who,team:chipVal(v,'team'),md:!!v.md,done:!!v.done};if(cal_isTpl(ev))nx.k=stK(ev);
      const c1=cal_c(c),plan=planOf(c1).map(x=>({...x})),i=plan.findIndex(x=>x.id===ev.id),was={...ev,e:evEnd(ev)};if(i>=0)Object.keys(nx).forEach(k=>{if(nx[k]!==was[k])plan[i][k]=nx[k]});else plan.push(nx);return savePlan(c1,plan)}})}
function dayList(d){const c=C(),xs=planSorted(c,MDV()).filter(e=>e.s<=d&&evEnd(e)>=d);
  sheet({t:md(d),ok:null,ios:true,html:`<div class="grp">${xs.map(e=>`<button type="button" class="row2" data-a="calEv" data-id="${esc(e.id)}" style="width:100%;border:0;background:none;text-align:left"><span class="${pillCls(e)} inl">${pillTx(e)}</span><span class="v2">${esc(evWho(e))}</span></button>`).join('')}</div>`+(A()?`<button type="button" class="sbtn" data-a="calAdd" data-d="${d}">이 날 일정 등록</button>`:'')})}
Object.assign(ACT,{
  calNav:el=>{const id=el.closest('[data-cal]').dataset.cal,st=calSt(id),r=pd(st.ref)||today0();if(st.mode==='week')r.setDate(r.getDate()+7*(+el.dataset.d));else{r.setDate(1);r.setMonth(r.getMonth()+(+el.dataset.d))}st.ref=ymd(r);sched()},
  calToday:el=>{calSt(el.closest('[data-cal]').dataset.cal).ref=tdy();sched()},
  calMode:el=>{calSt(el.closest('[data-cal]').dataset.cal).mode=el.dataset.m;sched()},
  calAdd:el=>{if(SH)shClose();setTimeout(()=>evSheet(null,el.dataset.d),SH?0:0)},
  calDay:(el,e)=>{e.stopPropagation();dayList(el.dataset.d)},
  calEv:el=>{const ev=planOf(C()).find(x=>x.id===el.dataset.id);if(!ev)return;if(SH)shClose();evView(ev)},
  calDoneV:async el=>{shClose();await ACT.calDone(el)},
  calDone:async el=>{const c=C(),plan=planOf(c).map(x=>({...x})),x=plan.find(p=>p.id===el.dataset.id);if(!x)return;x.done=!x.done;if(await savePlan(c,plan))toast(x.done?`${x.n} 완료`:`${x.n} 완료를 취소했어요`)},
  evDel:async el=>{const c0=C();if(!(await ask('일정을 삭제할까요?','','삭제',1)))return;const c=cal_c(c0);if(await savePlan(c,planOf(c).filter(x=>x.id!==el.dataset.id))){shClose();toast('삭제했어요')}},
  /* 옮기기: 바뀐 날수만큼 함께 (직접 고친 날짜도 그만큼 옮김 · 끝난 단계는 그대로) / 단계 다시 잡기(data-re): 기본 날짜로 · 어느 쪽이든 직접 등록한 일정은 그대로 · 예전 틀(MD 인터뷰 포함)로 잡힌 기획전은 예전 틀로 */
  planReset:async el=>{let c=C();if(!c||!A()||S.ro)return;S.ui.th_pq=null;const mv=!el||!el.dataset.re,off=cal_off(c),dl=cf_dealOff(c),run=p=>p.find(x=>cal_isTpl(x)&&stK(x)==='기획전 운영');if(mv&&!off&&!dl.length)return;
    const gap=c=>{const r=run(planOf(c));return r?Math.round((pd(c.open)-pd(r.s))/864e5):0},dT=dl.length?dl[0].name+' 일자':'';
    if(!(await (mv?ask(off?'진행 단계도 옮길까요?':dT+'도 옮길까요?',[off?(gap(c)?'바뀐 날수만큼 함께 옮겨요. 끝난 단계와 직접 등록한 일정은 그대로 둬요.':'기획전 운영 단계를 새 기간에 맞춰요.'):'',dT?dT+(off?'도':'를')+' 새 기간에 맞춰요.':''].filter(Boolean).join(' '),'옮기기'):
      ask('진행 단계를 다시 잡을까요?',md(c.open)+' 오픈 기준 기본 날짜로 '+cal_tpl(c).length+'단계를 다시 잡아요. 완료 표시와 직접 등록한 일정은 그대로 둬요.'+(dT?' '+dT+'도 새 기간에 맞춰요.':''),'다시 잡기'))))return;c=cal_c(c);
    const was=clean(planOf(c)),done=async(plan,t)=>{if(await savePlan(c,plan)&&await cf_dealMv(cal_c(c)))toast(t,JSON.stringify(was)===JSON.stringify(clean(plan))?null:{t:'되돌리기',f:()=>savePlan(cal_c(c),was)})};
    if(mv){const n=gap(c),r=run(was);await done(was.map(x=>!cal_isTpl(x)?x:r&&x.id===r.id?{...x,s:c.open,e:c.close}:x.done||!n?x:{...x,s:addD(x.s,n),e:addD(evEnd(x),n)}),off?'진행 단계를 옮겼어요':dT+'를 옮겼어요');return}
    const old=planOf(c),tpl=cal_tpl(c),keep=old.filter(x=>!cal_isTpl(x)),st=genSteps(c.open,c.close,tpl).map(x=>{const o=old.filter(y=>cal_isTpl(y)&&stK(y)===x.n).sort((a,b)=>!!b.done-!!a.done)[0];return o?{...x,id:o.id,n:o.n,done:!!o.done,who:o.who||'',team:o.team||'',md:o.md!=null?!!o.md:x.md}:{...x,id:''}});
    /* 새로 생긴 기본 단계 id가 남은 일정과 겹치지 않게 */
    const used=new Set([...keep,...st].map(x=>x.id).filter(Boolean));let k=0;st.forEach(x=>{if(x.id)return;while(used.has('st'+k))k++;x.id='st'+k;used.add(x.id)});
    await done([...st,...keep],'진행 단계를 다시 잡았어요')}});
