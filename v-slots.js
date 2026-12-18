/* v-slots.js — 편성 (관리자 · 담당자) */
const slotIco=s=>{const x=(s.ch||'')+' '+(s.place||'');return /푸시/.test(x)?'푸시':/카카오|알림톡|친구톡/.test(x)?'톡':/인스타/.test(x)?'인스타':/LMS|문자/.test(x)?'문자':/배너/.test(x)?'배너':/앱/.test(x)?'앱':esc((s.ch||'구좌').slice(0,2))};
VIEWS.slots=()=>{const c=C(),d=(c.due||{}).slot,ss=[...S.slots].sort((a,b)=>String(a.due||'9').localeCompare(String(b.due||'9'))),wait=S.slots.filter(s=>(s.st||'준비')==='준비').length;
  let h=head('편성',A()?'<button type="button" class="pill k" data-a="slotEdit">구좌 추가</button>':'');
  const flow=`<div class="box"><h3>편성 신청 순서</h3><div class="flow">${['구좌 정리','신청','편성 확정','소재 전달','집행'].map((x,i)=>`<div><b>${i+1}</b>${x}</div>`).join('')}</div></div>`;
  const due=d?`<div class="box due${dd(d)<=3&&wait?' r':''}"><div><b>편성 신청 마감 ${esc(md(d))}</b><br><span>${wait?`신청 전 구좌 ${wait}개`:'모든 구좌를 신청했어요'}</span></div><span class="dn">${dlabel(dd(d))}</span></div>`:'';
  h+=DESK.matches?`<div class="cols">${'<div>'+flow+'</div><div>'+due+'</div>'}</div>`:flow+due;
  h+=sh(`구좌 ${ss.length}개`,'');
  if(!ss.length)return h+'<p class="empty">신청할 구좌를 추가해 주세요</p>';
  const stB=s=>{const st=s.st||'준비';return `<span class="bd${st==='편성 확정'||st==='집행 완료'?' k':st==='반려'?' r':''}">${esc(st)}</span>`};
  if(DESK.matches)return h+`<div class="tw"><table class="rt"><thead><tr><th>채널</th><th>구좌</th><th>노출 일정</th><th>신청 기한</th><th>신청처 · 담당자</th><th>전달할 소재</th><th>소재 기한</th><th>상태</th><th>메모</th></tr></thead><tbody>${ss.map(s=>{const n=dd(s.due),ur=(s.st||'준비')==='준비'&&n!=null&&n<=3;return `<tr data-a="slotEdit" data-id="${s.id}" tabindex="0" role="button"><td>${esc(s.ch)}</td><td>${esc(s.place)}</td><td class="mono">${esc(s.when)}</td><td class="mono">${s.due?`<span class="${ur?'hl':''}">${esc(md(s.due))} · ${dlabel(n)}</span>`:''}</td><td>${esc(s.to)||'<span class="bd">확인 필요</span>'}</td><td>${esc(s.asset)}</td><td class="mono">${esc(md(s.adue))}</td><td class="st">${stB(s)}</td><td class="w2">${esc(s.memo)}</td></tr>`}).join('')}</tbody></table></div>`;
  return h+ss.map(s=>{const n=dd(s.due),st=s.st||'준비',ur=st==='준비'&&n!=null&&n<=3;return `<button type="button" class="ar" data-a="slotEdit" data-id="${s.id}"><span class="ic${SLOT_ST.indexOf(st)>=2&&st!=='반려'?'':' l'}">${slotIco(s)}</span><span><span class="t">${esc(s.place||'구좌')}</span><span class="s">${esc([s.ch,s.when&&'노출 '+s.when,s.to||'신청처 확인 필요'].filter(Boolean).join(' · '))}</span><span class="bds">${stB(s)}${s.due?`<span class="bd${ur?' r':''}">신청 ${esc(mdS(s.due))} · ${dlabel(n)}</span>`:''}${s.adue?`<span class="bd">소재 ${esc(mdS(s.adue))}</span>`:''}</span></span><span class="r">${IC.chev}</span></button>`}).join('')};
function slotSheet(s){const isN=!s;s=s||{st:'준비'};if(!A())return;
  sheet({t:isN?'구좌 추가':'구좌',ok:'저장',ios:true,html:grp(fi('ch','채널',s.ch)+fi('place','구좌',s.place)+fi('when','노출 일정',s.when)+fse('st','상태',s.st||'준비',SLOT_ST))+grp(fi('due','신청 기한',s.due,'date')+fi('to','신청처 · 담당자',s.to)+fi('asset','전달할 소재',s.asset)+fi('adue','소재 전달 기한',s.adue,'date')+fta('memo','메모',s.memo),'신청')+(isN?'':`<button type="button" class="dang" data-a="slotDel" data-id="${s.id}">구좌 삭제</button>`),
    onOk:(f,v)=>{if(!v.place&&!v.ch){toast('채널이나 구좌를 적어 주세요');return false}return W.set('slots/'+(isN?nid('s'):s.id),{...strip(s),...v,camp:S.cid,upd:Date.now()})}})}
Object.assign(ACT,{
  slotEdit:el=>slotSheet(el.dataset.id?S.slots.find(s=>s.id===el.dataset.id):null),
  slotDel:async el=>{if(!(await ask('구좌를 삭제할까요?','','삭제',1)))return;if(await W.del('slots/'+el.dataset.id)){shClose();toast('삭제했어요')}}});
