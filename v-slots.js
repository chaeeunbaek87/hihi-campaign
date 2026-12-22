/* v-slots.js — 편성 (관리자 · 담당자) · 줄은 보기만, 연필을 눌러야 고침 */
css(`
.sl-t{display:flex;align-items:center;flex-wrap:wrap;gap:10px 28px;margin:0 0 14px;padding:12px 18px;border:1px solid var(--ln);border-radius:14px;background:var(--pn)}
@media (max-width:899px){.sl-t{margin-top:14px}.sl-f{margin-left:0}}
@media (min-width:1800px){.sl-r td.w2{min-width:330px}}
.sl-n{display:inline-flex;align-items:center;gap:6px}
.sl-d{display:flex;align-items:center;gap:10px;font-size:15.5px;font-weight:600}
.sl-d b{font-size:20px;font-weight:700;letter-spacing:-.3px}
.sl-d.r b{color:var(--red)}
.sl-f{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;margin:0 0 0 auto;padding:0;list-style:none;font-size:14px;color:var(--ink2)}
.sl-f li+li::before{content:'›';margin-right:8px;color:var(--ink3)}
.rt.sl-r tbody tr{cursor:default}
.rt.sl-r tbody tr:hover{background:none}
.rt.sl-r td{height:44px;vertical-align:middle}
.rt.sl-r .e{width:48px;padding:0 8px 0 0;text-align:right}
.rt.sl-r .hl{color:var(--red);font-weight:600}
.sl-c{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:14px 8px 14px 16px;border-bottom:1px solid var(--ln);background:var(--pn)}
.sl-c b{display:block;font-size:16px;font-weight:600}
.sl-c p{margin:2px 0 0;font-size:14px;line-height:20px;color:var(--ink2)}
.sl-c .bds{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}
`);
/* 신청 기한이 된(3일 안 · 지남) 아직 신청 전인 구좌 */
const sl_due=()=>S.slots.filter(s=>{const n=dd(s.due);return (s.st||'준비')==='준비'&&n!=null&&n<=3});
VIEWS.slots=()=>{const c=C(),d=(c.due||{}).slot,ss=[...S.slots].sort((a,b)=>String(a.due||'9').localeCompare(String(b.due||'9'))),wait=S.slots.filter(s=>(s.st||'준비')==='준비').length,due=sl_due().length;
  let h=head('편성',A()?'<button type="button" class="cal-add" data-a="slotEdit">'+IC.plus+'구좌 추가</button>':'');
  const n0=dd(d),steps=['구좌 정리','신청','편성 확정','소재 전달','집행'];
  h+=`<div class="sl-t">${d?`<div class="sl-d${wait&&n0<=3?' r':''}"><span>편성 신청 ${esc(md(d))}</span><b>${dlabel(n0)}</b>${due?`<span class="sl-n">지금 신청할 구좌<em class="rb-n">${due}</em></span>`:wait?`<span class="bd">신청 전 ${wait}</span>`:'<span class="bd k">모두 신청</span>'}</div>`:''}<ol class="sl-f" aria-label="편성 신청 순서">${steps.map((x,i)=>`<li>${i+1}. ${x}</li>`).join('')}</ol></div>`;
  if(!ss.length)return h+'<p class="empty">신청할 구좌를 추가해 주세요</p>';
  const stB=s=>{const st=s.st||'준비';return `<span class="bd${st==='편성 확정'||st==='집행 완료'?' k':st==='반려'?' r':''}">${esc(st)}</span>`};
  if(DESK.matches)return h+`<div class="tw"><table class="rt sl-r"><thead><tr><th>채널</th><th>구좌</th><th>노출 일정</th><th>신청 기한</th><th>신청처 · 담당자</th><th>전달할 소재</th><th>소재 기한</th><th>상태</th><th>메모</th><th></th></tr></thead><tbody>${ss.map(s=>{const n=dd(s.due),ur=(s.st||'준비')==='준비'&&n!=null&&n<=3;return `<tr><td class="nw">${esc(s.ch)}</td><td>${esc(s.place)}</td><td class="mono">${esc(s.when)}</td><td class="mono">${s.due?`<span class="${ur?'hl':''}">${esc(md(s.due))} · ${dlabel(n)}</span>`:''}</td><td>${esc(s.to)||'<span class="bd">확인 필요</span>'}</td><td>${esc(s.asset)}</td><td class="mono">${esc(md(s.adue))}</td><td class="st">${stB(s)}</td><td class="w2">${esc(s.memo)}</td><td class="e">${edPen('slotEdit',s.id,s.place)}</td></tr>`}).join('')}</tbody></table></div>`;
  return h+`<div class="alist">${ss.map(s=>{const n=dd(s.due),st=s.st||'준비',ur=st==='준비'&&n!=null&&n<=3;return `<div class="sl-c"><div><b>${esc(s.place||'구좌')}</b><p>${esc([s.ch,s.when&&'노출 '+s.when,s.to||'신청처 확인 필요'].filter(Boolean).join(' · '))}</p><div class="bds">${stB(s)}${s.due?`<span class="bd${ur?' r':''}">신청 ${esc(mdS(s.due))} · ${dlabel(n)}</span>`:''}${s.adue?`<span class="bd">소재 ${esc(mdS(s.adue))}</span>`:''}</div></div>${edPen('slotEdit',s.id,s.place)}</div>`}).join('')}</div>`};
function slotSheet(s){const isN=!s;s=s||{st:'준비'};if(!A())return;
  sheet({t:isN?'구좌 추가':'구좌 수정',ok:'저장',ios:true,html:grp(fi('ch','채널',s.ch)+fi('place','구좌',s.place)+fi('when','노출 일정',s.when)+fse('st','상태',s.st||'준비',SLOT_ST))+grp(fi('due','신청 기한',s.due,'date')+fi('to','신청처 · 담당자',s.to)+fi('asset','전달할 소재',s.asset)+fi('adue','소재 전달 기한',s.adue,'date')+fta('memo','메모',s.memo),'신청')+(isN?'':`<button type="button" class="dang" data-a="slotDel" data-id="${s.id}">구좌 삭제</button>`),
    onOk:(f,v)=>{if(!v.place&&!v.ch){toast('채널이나 구좌를 적어 주세요');return false}return W.set('slots/'+(isN?nid('s'):s.id),{...strip(s),...v,camp:S.cid,upd:Date.now()})}})}
Object.assign(ACT,{
  slotEdit:el=>slotSheet(el.dataset.id?S.slots.find(s=>s.id===el.dataset.id):null),
  slotDel:async el=>{if(!(await ask('구좌를 삭제할까요?','','삭제',1)))return;if(await W.del('slots/'+el.dataset.id)){shClose();toast('삭제했어요')}}});
