/* v-theme.js — 테마 기본 정보(plan-theme) · 보고 자료(plan-report)
   테마 기본 정보: 문서처럼 그 자리에서 바로 편집 (팝업 없음)
     · 위 속성(기획전명 · 운영 기간 · 참여 팀 · 콘텐츠 ID)은 고치는 즉시 camps에 저장
     · 아래 서식 문서는 camps.themeDoc · 테마/스토리/이미지 경로 행은 camps.theme/story/folder에도 맞춰 저장 (다른 화면이 그대로 씀)
     · 오른쪽(좁으면 아래): 투데이와 같은 일정 캘린더 + 13단계 목록
   보고 자료: 메모장처럼 여러 개 · camps.notes = [{id, t, html, upd}] (배열 통째로 저장)
     · 예전 report 형식은 첫 메모 '보고 자료'로 보여 주고, 처음 고칠 때 notes로 옮김 (report.mig 표시) */
css(`
.th-grid{--tbtop:71px;display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:start}
.th-grid>.th-paper,.th-side{max-width:860px}
@media (min-width:1280px){.th-grid{grid-template-columns:minmax(0,860px) 360px;justify-content:start}}
@media (min-width:1440px){.th-grid{grid-template-columns:minmax(0,860px) 400px}}
@media (min-width:1680px){.th-grid{grid-template-columns:minmax(0,860px) 440px}}
.th-side{display:grid;gap:16px;min-width:0}
#app .th-side .pn{padding:16px;border-radius:12px}
#app .th-side .cal-h{flex-wrap:wrap;row-gap:8px}
#app .th-side .cal-t b{min-width:0;font-size:15px}
#app .th-side .ce:not(.big){padding:0 5px}
.th-cnt{font-size:12.5px;font-weight:600;color:var(--ink2);font-variant-numeric:tabular-nums}
/* 문서 (종이) · 툴바는 맨 위에 붙어 있음 */
.th-paper{position:relative;min-width:0;background:var(--pn);border:1px solid var(--ln);border-radius:12px}
#app .th-paper .rte{border:0;border-radius:12px;background:none}
#app .th-paper .rte-tb{padding:7px 14px;border-radius:12px 12px 0 0}
#app .th-paper .rte-ed{padding:2px 36px 40px;font-size:14.5px;line-height:1.75}
#app .th-paper .rte-ed table.kv{width:calc(100% + 20px);margin:6px -10px;font-size:14.5px}
#app .th-paper .rte-ed>table.kv:first-child{margin-top:0}
#app .th-paper .rte-ed table.kv td{padding:11px 10px;border:0;border-bottom:1px solid var(--ln);line-height:1.6;vertical-align:top}
#app .th-paper .rte-ed table.kv td.k{width:112px;padding-right:16px;font-size:13px;font-weight:500;color:var(--ink2);white-space:normal}
#app .th-paper .rte-ed table.kv td.v{font-size:14.5px;color:var(--ink)}
#app .th-paper .rte-ed table.kv tr:last-child td{border-bottom:1px solid var(--ln)}
#app .th-paper .rte:not(.ro) .rte-ed table.kv tr:hover td{background:var(--hover)}
/* 속성 (좌 회색 라벨 · 우 검정 값) */
.th-props{padding:14px 36px 0}
.th-pr{display:grid;grid-template-columns:112px minmax(0,1fr);align-items:center;min-height:46px;margin:0 -10px;padding:6px 10px;border-bottom:1px solid var(--ln)}
.th-props.gx .th-pr:hover{background:var(--hover)}
.th-pr.top{align-items:start}
.th-k{padding-right:16px;font-size:13px;font-weight:500;line-height:34px;color:var(--ink2)}
.th-v{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;min-width:0;font-size:14.5px;color:var(--ink)}
.th-in{width:calc(100% + 16px);height:34px;margin:0 -8px;padding:0 8px;border:0;border-radius:7px;background:none;font-size:14.5px;color:var(--ink);outline:none;transition:background .12s,box-shadow .12s}
.th-in.b{font-weight:600}
.th-in.n{width:180px;margin-right:0;font-variant-numeric:tabular-nums}
.th-in::placeholder{color:var(--ink3);font-weight:400}
.th-in:hover{background:var(--pn)}
.th-in:focus{background:var(--pn);box-shadow:0 0 0 1.5px var(--tint)}
.th-per{display:inline-flex;align-items:center;gap:6px}
.th-per i{font-style:normal;color:var(--ink3)}
.th-dt{height:32px;padding:0 10px;border:0;border-radius:8px;background:var(--fill);font-size:14px;color:var(--ink);font-variant-numeric:tabular-nums;outline:none}
.th-dt:focus{box-shadow:0 0 0 1.5px var(--tint)}
.th-mt{font-size:12.5px;color:var(--ink2);white-space:nowrap}
.th-lk{padding:0;border:0;background:none;font-size:12.5px;font-weight:600;color:var(--ink);text-decoration:underline;text-underline-offset:3px;white-space:nowrap;cursor:pointer}
a.th-lk{color:#0A66D8;text-decoration:none}
a.th-lk:hover{text-decoration:underline}
.th-tm{width:100%}
#app .th-props .cpk{gap:6px;margin:3px 0}
#app .th-props .cpo{height:28px;padding:0 12px;border-radius:14px;font-size:13px}
#app .th-props .cpe{height:34px;font-size:13.5px}
.th-tx{line-height:34px}
.th-tx.b{font-weight:600}
.th-tx.e{color:var(--ink3)}
.th-tags{display:flex;flex-wrap:wrap;gap:6px;padding:4px 0}
.th-tags span{height:26px;padding:0 10px;border-radius:13px;background:var(--fill);font-size:13px;line-height:26px}
/* 진행 단계 목록 */
.th-steps{display:grid}
.th-st{position:relative;display:grid;grid-template-columns:22px minmax(0,1fr) auto;align-items:center;gap:10px;margin:0 -8px;padding:8px;border-radius:8px}
.th-st+.th-st::before{content:'';position:absolute;top:0;left:40px;right:8px;border-top:1px solid var(--ln)}
.th-st:hover{background:var(--hover)}
#app .th-st .ck{width:22px;height:22px;border-width:1.5px}
#app .th-st .ck svg{width:12px;height:12px}
.th-dot{justify-self:center;width:8px;height:8px;border-radius:50%;background:var(--ink3)}
.th-dot.now{background:var(--tint)}.th-dot.late{background:var(--red)}.th-dot.done{background:var(--ln)}
.th-stb{display:block;min-width:0;padding:0;border:0;background:none;text-align:left;color:inherit}
.th-stb b{display:block;font-size:13.5px;font-weight:600;line-height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.th-stb small{display:block;margin-top:1px;font-size:12px;line-height:16px;color:var(--ink2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums}
.th-st.done .th-stb b{color:var(--ink3);font-weight:500}
.th-st.late .th-stb b{color:var(--red)}
.th-pl{height:22px;padding:0 8px;border-radius:11px;font-size:11.5px;font-weight:700;line-height:22px;white-space:nowrap}
.th-pl.now{background:var(--tint);color:var(--on)}
.th-pl.late{background:light-dark(#FFE5E7,#3A1517);color:var(--red)}
.th-pl.done{background:var(--fill);color:var(--ink3)}
.th-pl.soon{background:var(--fill);color:var(--ink2)}
/* 보고 자료 · 메모 */
.th-memo{--tbtop:71px;display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}
@media (min-width:900px){.th-memo{grid-template-columns:236px minmax(0,1fr)}}
@media (min-width:1280px){.th-memo{grid-template-columns:272px minmax(0,860px)}}
.th-nl{min-width:0;padding:6px;background:var(--pn);border:1px solid var(--ln);border-radius:12px}
@media (min-width:900px){.th-nl{position:sticky;top:calc(var(--tbtop) + 12px);max-height:calc(100vh - var(--tbtop) - 32px);overflow-y:auto;overscroll-behavior:contain}}
@media (max-width:899px){.th-nl{max-height:280px;overflow-y:auto}}
.th-nadd{display:flex;align-items:center;gap:8px;width:100%;height:38px;margin-bottom:2px;padding:0 10px;border:0;border-radius:8px;background:none;font-size:13.5px;font-weight:600;color:var(--ink)}
.th-nadd svg{width:16px;height:16px}
.th-nadd:hover{background:var(--hover)}
.th-ni{position:relative;display:block;width:100%;padding:10px 12px;border:0;border-radius:8px;background:none;text-align:left;color:inherit}
.th-ni+.th-ni::before{content:'';position:absolute;top:0;left:12px;right:12px;border-top:1px solid var(--ln)}
.th-ni.on::before,.th-ni.on+.th-ni::before{display:none}
.th-ni:hover{background:var(--hover)}
.th-ni.on{background:var(--sel)}
.th-ni b{display:block;font-size:13.5px;font-weight:600;line-height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.th-ni b.e{color:var(--ink3)}
.th-ni span{display:block;margin-top:2px;font-size:12px;line-height:17px;color:var(--ink2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.th-ni time{margin-right:6px;color:var(--ink);opacity:.72}
.th-nh{display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px 12px;padding:20px 36px 0}
.th-ttl{flex:1 1 240px;min-width:0;margin:0;padding:0;border:0;background:none;font-size:24px;line-height:34px;font-weight:700;letter-spacing:-.4px;color:var(--ink);outline:none}
.th-ttl::placeholder{color:var(--ink3)}
.th-na{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;padding-top:3px}
.th-ab{height:28px;padding:0 10px;border:1px solid var(--ln);border-radius:7px;background:var(--pn);font-size:12.5px;font-weight:500;color:var(--ink);white-space:nowrap}
.th-ab:hover{background:var(--hover)}
.th-ab.r{color:var(--red)}
.th-meta{margin:2px 36px 8px;font-size:12px;color:var(--ink2)}
.th-meta:empty{display:none}
.th-np .empty{padding:90px 0}
@media (max-width:899px){
 .th-props,.th-nh{padding-left:16px;padding-right:16px}
 #app .th-paper .rte-ed{padding:2px 16px 28px}
 .th-meta{margin-left:16px;margin-right:16px}
 .th-pr{grid-template-columns:84px minmax(0,1fr)}
 #app .th-paper .rte-ed table.kv td.k{width:84px}
 .th-ttl{font-size:21px}
}
`);

/* ───────── 도구 ───────── */
/* 저장이 화면에 반영되기 전까지 방금 쓴 값을 대신 보여 줌 (깜빡임 방지) */
const th_ov={};
const th_ovSet=(k,v)=>{th_ov[k]={v,at:Date.now()}};
function th_ovGet(k,saved){const o=th_ov[k];if(!o)return saved;if(o.v===saved||Date.now()-o.at>8000){delete th_ov[k];return saved}return o.v}
/* 입력 후 잠시 뒤 저장 · 포커스가 빠지면 바로 저장 */
const th_tm={},th_fn={};
function th_later(k,fn,ms){clearTimeout(th_tm[k]);th_fn[k]=fn;th_tm[k]=setTimeout(()=>th_now(k),ms)}
function th_now(k){clearTimeout(th_tm[k]);const f=th_fn[k];delete th_fn[k];delete th_tm[k];if(f)f()}
function th_drop(k){clearTimeout(th_tm[k]);delete th_fn[k];delete th_tm[k]}
const th_camp=id=>S.camps.find(c=>c.id===id)||null;
const th_norm=s=>String(s||'').replace(/[\s:：]/g,'');
const th_okD=s=>{const d=pd(s);return !!d&&d.getFullYear()>=2000&&d.getFullYear()<=2100};
const th_blank=h=>!String(h||'').replace(/<br\s*\/?>|<\/?(p|div|span)\b[^>]*>|&nbsp;|\s/gi,'');
const th_tail=h=>/<\/table>\s*$/i.test(h)?h+'<p><br></p>':h;
/* 서식 편집기의 툴바와 본문 사이에 머리(속성 · 제목)를 끼움 → 툴바가 종이 맨 위에 붙음 */
const th_inject=(r,top)=>{const i=r.indexOf('<div class="rte-ed"');return i<0?top+r:r.slice(0,i)+top+r.slice(i)};
const th_cq=s=>window.CSS&&CSS.escape?CSS.escape(String(s)):String(s).replace(/["\\]/g,'\\$&');
const th_ST={now:'진행 중',late:'기한 지남',done:'완료',soon:'예정'};
function th_after(){const lt=$('#app .lt'),box=$('#app [data-thtb]');if(lt&&box&&DESK.matches)box.style.setProperty('--tbtop',lt.offsetHeight+'px')}

/* ───────── 테마 기본 정보 · 문서 ───────── */
const th_PEND=/前|미정|확인|전$/;
const th_bnHTML=c=>L(c.benefits).map(SP).map(([a,b])=>esc(a)+(b?' — '+esc(b):'')).join('<br>');
const th_evHTML=c=>L(c.events).map(SP).map(([n,cd,pz,dt,st])=>{const d=[cd,pz,dt].filter(Boolean).join(' · ');return `<b>${esc(n)}</b>${st?` <span style="color:${th_PEND.test(st)?'#E8141E':'#8E8E93'}">${esc(st)}</span>`:''}${d?' — '+esc(d):''}`}).join('<br>');
/* 문서에 꼭 있어야 하는 속성 행 (기획전명 · 운영 기간 · 참여 팀은 위 속성 칸) */
const th_REQ=[['테마',c=>esc(c.theme||'')],['스토리',c=>nlb(c.story||'')],['이미지 경로',c=>esc(c.folder||'')]];
const th_SYNC={'테마':'theme','스토리':'story','이미지경로':'folder'};
const th_docInit=c=>kvTable([...th_REQ.map(([k,f])=>[k,f(c)]),['혜택',th_bnHTML(c)],['이벤트',th_evHTML(c)]])+'<p><br></p>';
/* 꼭 있어야 하는 행이 지워졌으면 값과 함께 다시 넣어 보여 줌 */
function th_docFix(html,c){const t=document.createElement('template');t.innerHTML=html;const R=t.content;
  const has=k=>[...R.querySelectorAll('table.kv td.k')].some(x=>th_norm(x.textContent)===th_norm(k));
  const miss=th_REQ.filter(([k])=>!has(k));if(!miss.length)return html;
  let tb=R.querySelector('table.kv tbody');
  if(!tb){const d=document.createElement('template');d.innerHTML=kvTable([]);R.insertBefore(d.content,R.firstChild);tb=R.querySelector('table.kv tbody')}
  miss.forEach(([k,f])=>{const tr=document.createElement('tr');tr.innerHTML=`<td class="k">${esc(k)}</td><td class="v">${f(c)||'<br>'}</td>`;
    let at=null;for(let i=th_REQ.findIndex(x=>x[0]===k)-1;i>=0&&!at;i--)at=[...tb.querySelectorAll('td.k')].find(x=>th_norm(x.textContent)===th_norm(th_REQ[i][0]))||null;
    if(at)at.parentNode.after(tr);else tb.insertBefore(tr,tb.firstChild)});
  return t.innerHTML}
/* 문서의 테마 · 스토리 · 이미지 경로 행 → camps.theme/story/folder */
function th_sync(c,html){const t=document.createElement('template');t.innerHTML=html;const up={},seen={};
  t.content.querySelectorAll('table.kv tr').forEach(tr=>{const k=tr.querySelector('td.k'),v=tr.querySelector('td.v');if(!k||!v)return;
    const f=th_SYNC[th_norm(k.textContent)];if(!f||seen[f])return;seen[f]=1;
    const val=htmlText(v.innerHTML).trim();if(val!==String(c[f]||'').trim())up[f]=val});
  return up}
let th_docCid=null;
RTE.th_doc=html=>{const c=th_camp(th_docCid);if(!c)return false;th_ovSet('d:'+c.id,html);return W.upd('camps/'+c.id,{themeDoc:html,...th_sync(c,html)})};

/* ───────── 테마 기본 정보 · 속성 (바로 저장) ───────── */
function th_saveName(cid,v){v=String(v||'').trim();const c=th_camp(cid);if(!c||!v||v===c.name)return;W.upd('camps/'+cid,{name:v})}
function th_saveCont(cid,el,quiet){const c=th_camp(cid);if(!c||!el)return;const v=String(el.value||'').replace(/\s/g,'');
  if(v&&!/^\d+$/.test(v)){if(!quiet){el.value=c.contentId||'';toast('콘텐츠 ID는 숫자로 적어 주세요')}return}
  if(v===String(c.contentId||''))return;W.upd('camps/'+cid,{contentId:v})}
/* 운영 기간 · 오픈일을 옮기면 기간 길이를 유지하며 종료일도 함께 옮김
   quiet: 입력 중(날짜 칸을 고치는 중)에는 틀린 값을 되돌리거나 알리지 않고 건너뜀 · 포커스가 빠질 때 확인 */
function th_savePer(cid,which,box,quiet){const c=th_camp(cid);if(!c||!box)return;const oi=box.querySelector('[data-th="open"]'),ei=box.querySelector('[data-th="close"]');if(!oi||!ei)return;
  const o=oi.value;let e=ei.value;
  if(!th_okD(o)){if(quiet)return;if(th_okD(c.open))oi.value=c.open;toast('오픈일을 정해 주세요');return}
  if(quiet&&which==='close'&&!th_okD(e))return;
  if(which==='open'&&th_okD(c.open)&&th_okD(c.close)&&e===c.close)e=addD(c.close,Math.round((pd(o)-pd(c.open))/864e5));
  if(!th_okD(e))e=th_okD(c.close)&&c.close>=o?c.close:addD(o,6);
  if(e<o){if(which==='close'){if(quiet)return;ei.value=c.close||'';toast('종료일을 오픈일 이후로 정해 주세요');return}e=o}
  if(ei.value!==e)ei.value=e;
  if(o===c.open&&e===c.close)return;
  W.upd('camps/'+cid,{open:o,close:e,due:{open:o}})}
function th_saveTeams(cid,w){const c=th_camp(cid);if(!c||!w)return;const hid=w.querySelector('input[type=hidden]'),etc=w.querySelector('.cpe');if(!hid)return;
  const v={[hid.name]:hid.value};if(etc)v[etc.name]=etc.value;
  const teams=[...new Set(chipVal(v,hid.name,true))];if(teams.join('|')===(c.teams||[]).join('|'))return;W.upd('camps/'+cid,{teams})}
function th_props(c,can){const days=th_okD(c.open)&&th_okD(c.close)?Math.round((pd(c.close)-pd(c.open))/864e5)+1:0,dO=dd(c.open),dC=dd(c.close);
  const st=dO==null?'':dO>0?'D-'+dO:dC!=null&&dC>=0?'운영 '+(1-dO)+'일차':'종료';
  const meta=`<small class="th-mt">${esc([days>0?days+'일':'',st].filter(Boolean).join(' · '))}</small>`;
  const cu=cidUrl(c.contentId,c.open),pv=cu?`<a class="th-lk" href="${esc(cu)}" target="_blank" rel="noopener">미리보기</a>`:'';
  const row=(k,v,x)=>`<div class="th-pr${x?' '+x:''}"><span class="th-k">${k}</span><div class="th-v">${v}</div></div>`;
  if(!can){const tm=(c.teams||[]).filter(Boolean);
    return `<div class="th-props ro">${row('기획전명',`<span class="th-tx b">${esc(c.name||'')}</span>`)}${row('운영 기간',`<span class="th-tx">${esc(md(c.open)+' – '+md(c.close))}</span>${meta}`)}${row('참여 팀',tm.length?`<span class="th-tags">${tm.map(t=>`<span>${esc(t)}</span>`).join('')}</span>`:'<span class="th-tx e">-</span>')}${c.contentId?row('콘텐츠 ID',`<span class="th-tx">${esc(c.contentId)}</span>${pv}`):''}</div>`}
  /* 운영 기간이 '기획전 운영' 단계와 어긋나면 단계 날짜를 다시 잡는 버튼 (cal.js planReset · 확인 후 실행) */
  const run=planOf(c).find(x=>x&&x.kind==='step'&&x.n==='기획전 운영'),off=!!run&&(run.s!==c.open||evEnd(run)!==c.close);
  return `<div class="th-props gx" data-cid="${esc(c.id)}">`+
    row('기획전명',`<input class="th-in b" data-th="name" value="${esc(c.name||'')}" placeholder="기획전명" aria-label="기획전명" autocomplete="off">`)+
    row('운영 기간',`<span class="th-per"><input type="date" class="th-dt" data-th="open" value="${esc(c.open||'')}" aria-label="오픈일"><i>–</i><input type="date" class="th-dt" data-th="close" value="${esc(c.close||'')}" aria-label="종료일"></span>${meta}${off?'<button type="button" class="th-lk" data-a="planReset">진행 단계도 옮기기</button>':''}`)+
    row('참여 팀',`<div class="th-tm" data-th="teams">${chips('th_teams',TEAMS,c.teams||[],{multi:true,other:true,ph:'팀 이름 (쉼표로 구분)'})}</div>`,'top')+
    row('콘텐츠 ID',`<input class="th-in n" data-th="content" value="${esc(c.contentId||'')}" placeholder="예: 100000269" inputmode="numeric" aria-label="콘텐츠 ID" autocomplete="off">${pv}`)+
    '</div>'}

/* 13단계 목록 · 누르면 일정 팝업(evSheet) · 왼쪽 동그라미로 완료 표시 */
function th_steps(c){const can=A()&&!S.ro,xs=planSorted(c,MDV()).filter(e=>e.kind==='step'),done=xs.filter(e=>e.done).length;
  if(!xs.length)return sh('진행 단계','',1)+'<p class="note">등록된 단계가 없어요</p>';
  return sh('진행 단계',`<span class="th-cnt">${done}/${xs.length} 완료</span>`,1)+`<div class="th-steps">${xs.map(e=>{const st=evSt(e),who=evWho(e),end=evEnd(e);
    return `<div class="th-st ${st}">${can?`<button type="button" class="ck${e.done?' on':''}" data-a="calDone" data-id="${esc(e.id)}" aria-label="${esc(e.n)} ${e.done?'완료 취소':'완료'}" aria-pressed="${!!e.done}">${IC.check}</button>`:`<i class="th-dot ${st}"></i>`}<button type="button" class="th-stb" data-a="calEv" data-id="${esc(e.id)}"><b>${esc(e.n)}</b><small>${esc(md(e.s)+(end!==e.s?' – '+md(end):'')+(who?' · '+who:''))}</small></button><span class="th-pl ${st}">${th_ST[st]}</span></div>`}).join('')}</div>`}

/* 혜택 · 이벤트 불러오기 · 취합 화면의 지금 값으로 채움 (편집기 화면을 직접 고친 뒤 바로 저장)
   문서: '혜택' · '이벤트' 속성 행 / 보고 메모: '- 혜택:' · '- 이벤트:' 줄 (예전 '혜택 · 이벤트 다시 채우기'와 같은 형식)
   th_fillPlan → [{k, h(새 HTML), el(지금 칸 · 줄, 없으면 null)}] · 취합 값이 없는 쪽(혜택 또는 이벤트)은 건드리지 않음 */
const th_tx=s=>String(s||'').replace(/\s+/g,' ').trim();
const th_txt=h=>{const d=document.createElement('div');d.innerHTML=h;return th_tx(d.textContent)};
function th_fillPlan(ed,c,doc){const nb=L(c.benefits).length,ne=L(c.events).length;
  if(doc)return [['혜택',th_bnHTML(c),nb],['이벤트',th_evHTML(c),ne]].filter(x=>x[2]).map(([k,h])=>{const td=[...ed.querySelectorAll('table.kv td.k')].find(x=>th_norm(x.textContent)===k);return {k,h,el:td?td.parentNode.querySelector('td.v'):null}});
  const N='①②③④⑤⑥⑦⑧⑨⑩',bn=L(c.benefits).map(l=>SP(l)[0]).filter(Boolean).join(', ');
  const ev=L(c.events).map((l,i)=>{const[a,,p]=SP(l);return (N[i]||'·')+' '+esc(a)+(p?' ('+esc(p)+')':'')}).join('<br>');
  return [['혜택','- 혜택: '+esc(bn),nb],['이벤트','- 이벤트: '+ev,ne]].filter(x=>x[2]).map(([k,h])=>{const re=new RegExp('^[-–·•ㆍ]?\\s*'+k+'\\s*[:：]');return {k,h,el:[...ed.children].find(x=>re.test(th_tx(x.textContent)))||null}})}
function th_fillApply(ed,plan,doc){plan.forEach(p=>{if(p.el){p.el.innerHTML=p.h||'<br>';return}
  if(!doc){const el=document.createElement('p');el.innerHTML=p.h;ed.appendChild(el);return}
  let tb=ed.querySelector('table.kv tbody');if(!tb){ed.insertAdjacentHTML('afterbegin',kvTable([]));tb=ed.querySelector('table.kv tbody')}
  const tr=document.createElement('tr');tr.innerHTML=`<td class="k">${esc(p.k)}</td><td class="v">${p.h||'<br>'}</td>`;tb.appendChild(tr)})}
/* 이미 적어 둔 내용이 바뀌는지 (줄 머리 '- 혜택:'은 빼고 봄) */
const th_fillOver=p=>!!p.el&&!!th_tx(p.el.textContent).replace(/^[-–·•ㆍ]?\s*(혜택|이벤트)\s*[:：]/,'').trim()&&th_tx(p.el.textContent)!==th_txt(p.h);

VIEWS['plan-theme']=()=>{const c=C();if(!c)return emptyCamp('테마 기본 정보');const can=A()&&!S.ro;th_docCid=c.id;
  const raw=th_ovGet('d:'+c.id,c.themeDoc||''),doc=th_tail(th_blank(raw)?th_docInit(c):th_docFix(raw,c));
  const paper=`<div class="th-paper">${th_inject(rte('th_doc',doc,{ro:!can,ph:'내용을 적어 주세요',min:can?220:0}),th_props(c,can))}</div>`;
  const side=`<aside class="th-side"><div class="pn">${sh('일정 · 기한','',1)}${calHTML('theme')}</div><div class="pn">${th_steps(c)}</div></aside>`;
  return head('테마 기본 정보',can?'<button type="button" class="pill" data-a="th_fill" data-k="doc" title="취합한 혜택 · 이벤트로 문서의 혜택 · 이벤트 행을 채워요">혜택 · 이벤트 불러오기</button>':'')+`<div class="th-grid" data-thtb>${paper}${side}</div>`};
AFTER['plan-theme']=th_after;

/* ───────── 보고 자료 · 메모 ───────── */
const th_repHas=c=>!!(c.report&&typeof c.report==='object'&&!c.report.mig);
function th_repHTML(r){const N='①②③④⑤⑥⑦⑧⑨⑩',ev=L(r.events),p=s=>'<p>'+(s||'<br>')+'</p>';
  return p('ㆍ'+nlb(r.goal||''))+p('- 내용: '+nlb(r.body||''))+p('- MD: '+nlb(r.md||''))+p('- 혜택: '+nlb(r.benefit||''))+p('- 이벤트: '+ev.map((e,i)=>(N[i]||'·')+' '+esc(e)).join('<br>'))+(r.note?p(nlb(r.note)):'')}
/* 저장된 메모 (없고 예전 report가 있으면 그걸 첫 메모로) */
function th_notes(c){if(Array.isArray(c.notes)&&c.notes.length)return c.notes.filter(n=>n&&n.id);return th_repHas(c)?[{id:'n_rep',t:'보고 자료',html:th_repHTML(c.report),upd:0}]:[]}
/* 방금 만든 메모는 저장이 반영되기 전에도 바로 보이게 */
let th_newp=null;
function th_view(c){let xs=th_notes(c);
  if(th_newp&&th_newp.cid===c.id){if(xs.some(n=>n.id===th_newp.n.id)||Date.now()-th_newp.at>8000)th_newp=null;else xs=[th_newp.n,...xs]}
  return xs.slice().sort((a,b)=>(b.upd||0)-(a.upd||0))}
/* 메모 배열 저장 · 차례대로 (앞 저장이 화면에 반영된 뒤 다음 저장을 계산해 서로 덮어쓰지 않게)
   fn(목록) → 새 목록 · true(바꿀 것 없음) · null(실패) */
let th_chain=Promise.resolve();
function th_put(cid,fn){return new Promise(res=>{th_chain=th_chain.then(async()=>{let pr=null;
  try{const c=th_camp(cid),nx=c?fn(th_notes(c).map(n=>({...n}))):null;
    if(nx===true){res(true);return}if(!nx){res(false);return}
    const up={notes:nx.map(n=>({id:String(n.id),t:String(n.t||''),html:String(n.html||''),upd:+n.upd||0}))};if(th_repHas(c))up.report={mig:true};
    pr=W.upd('camps/'+cid,up);pr.then(res,()=>res(false))}catch(err){console.error(err);res(false);return}
  await Promise.all([Promise.race([pr,sleep(300)]),sleep(40)])}).catch(()=>{})})}
const th_key=(cid,id)=>'th_n_'+cid+'_'+id;
function th_saveHtml(cid,id,html){th_ovSet('h:'+cid+':'+id,html);return th_put(cid,l=>{const x=l.find(n=>n.id===id);if(!x)return null;if(x.html===html)return true;x.html=html;x.upd=Date.now();return l})}
function th_saveTitle(cid,id,v){th_ovSet('t:'+cid+':'+id,v);return th_put(cid,l=>{const x=l.find(n=>n.id===id);if(!x)return null;if((x.t||'')===v)return true;x.t=v;x.upd=Date.now();return l})}
function th_liveTitle(id,v){const b=document.querySelector('#app .th-ni[data-id="'+th_cq(id)+'"] b');if(b){b.textContent=v||'새 메모';b.classList.toggle('e',!v)}}
function th_when(t,long){if(!t)return '';const d=new Date(t),n=new Date(),hm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  if(long)return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${hm}`;
  if(d.toDateString()===n.toDateString())return hm;
  const y=new Date(n);y.setDate(n.getDate()-1);if(d.toDateString()===y.toDateString())return '어제';
  return (d.getFullYear()===n.getFullYear()?'':String(d.getFullYear()).slice(2)+'.')+(d.getMonth()+1)+'.'+d.getDate()}
const th_first=h=>{const s=htmlText(h).replace(/\t+/g,' ').split('\n').map(x=>x.trim()).find(x=>/[0-9A-Za-z가-힣]/.test(x))||'';return s.length>70?s.slice(0,70)+'…':s};
/* 복사 · 메일 · 팀즈에 붙이면 서식(굵게 · 표)까지, 메모장에는 글자만 */
function th_mail(html){const t=document.createElement('template');t.innerHTML=sanitize(html);const R=t.content,st=(q,s)=>R.querySelectorAll(q).forEach(e=>{e.style.cssText+=';'+s});
  st('p,div','margin:0');st('table','border-collapse:collapse;margin:6px 0');
  st('table:not(.kv) th,table:not(.kv) td','border:1px solid #D9DBE0;padding:6px 10px;vertical-align:top;text-align:left');st('table:not(.kv) th','background:#F5F5F7;font-weight:600');
  st('table.kv td','padding:5px 0;vertical-align:top;border-bottom:1px solid #EEEEF0');st('table.kv td.k','padding-right:18px;color:#8E8E93;white-space:nowrap');
  return '<div style="font-family:-apple-system,\'Apple SD Gothic Neo\',\'Malgun Gothic\',sans-serif;font-size:14px;line-height:1.6;color:#111">'+t.innerHTML+'</div>'}
async function th_copyRich(html){const txt=htmlText(html);if(!txt){toast('복사할 내용이 없어요');return}
  try{if(window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write){await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([th_mail(html)],{type:'text/html'}),'text/plain':new Blob([txt],{type:'text/plain'})})]);toast('복사했어요');return}}catch(e){}
  copy(txt,'복사했어요')}

VIEWS['plan-report']=()=>{const c=C();if(!c)return emptyCamp('보고 자료');const can=A()&&!S.ro,list=th_view(c),sel=list.find(n=>n.id===S.ui.th_note)||list[0]||null,h0=head('보고 자료','');
  if(!list.length&&!can)return h0+'<p class="empty">메모가 없어요</p>';
  const T=n=>th_ovGet('t:'+c.id+':'+n.id,n.t||''),H=n=>th_ovGet('h:'+c.id+':'+n.id,n.html||'');
  const items=list.map(n=>{const t=T(n),on=!!sel&&n.id===sel.id;
    return `<button type="button" class="th-ni${on?' on':''}" data-a="th_pick" data-id="${esc(n.id)}"${on?' aria-current="true"':''}><b${t?'':' class="e"'}>${esc(t||'새 메모')}</b><span>${n.upd?`<time>${esc(th_when(n.upd))}</time>`:''}${esc(th_first(H(n))||'내용 없음')}</span></button>`}).join('');
  const nav=`<nav class="th-nl" aria-label="메모 목록">${can?`<button type="button" class="th-nadd" data-a="th_new">${IC.plus}<span>새 메모</span></button>`:''}${items}</nav>`;
  if(!sel)return h0+`<div class="th-memo" data-thtb>${nav}<div class="th-paper th-np"><p class="empty">메모가 없어요</p></div></div>`;
  const cid=c.id,id=sel.id,key=th_key(cid,id),t=T(sel);if(can)RTE[key]=html=>th_saveHtml(cid,id,html);
  const top=`<div class="th-nh${can?' gx':''}" data-cid="${esc(cid)}">${can?`<input class="th-ttl" data-th="title" data-id="${esc(id)}" value="${esc(t)}" placeholder="제목" aria-label="메모 제목" autocomplete="off" maxlength="80">`:`<h2 class="th-ttl">${esc(t||'제목 없음')}</h2>`}<div class="th-na"><button type="button" class="th-ab" data-a="th_copy" data-id="${esc(id)}">복사</button>${can?`<button type="button" class="th-ab" data-a="th_fill" data-k="note" data-id="${esc(id)}" title="취합한 혜택 · 이벤트로 '- 혜택:' · '- 이벤트:' 줄을 채워요">혜택 · 이벤트 불러오기</button><button type="button" class="th-ab r" data-a="th_del" data-id="${esc(id)}">삭제</button>`:''}</div></div><p class="th-meta">${esc(th_when(sel.upd,1))}</p>`;
  return h0+`<div class="th-memo" data-thtb>${nav}<div class="th-paper">${th_inject(rte(key,th_tail(H(sel)),{ro:!can,ph:'내용을 적어 주세요',min:can?360:0}),top)}</div></div>`};
AFTER['plan-report']=()=>{th_after();
  const f=S.ui.th_focus;if(f){const i=document.querySelector('#app .th-ttl[data-id="'+th_cq(f)+'"]');if(i){delete S.ui.th_focus;i.focus()}}
  if(S.ui.th_jump){delete S.ui.th_jump;if(!DESK.matches){const p=$('#app .th-memo .th-paper');if(p)p.scrollIntoView({behavior:'smooth',block:'start'})}}};

/* ───────── 동작 ───────── */
Object.assign(ACT,{
  th_new:()=>{const c=C();if(!c||!A()||S.ro)return;const n={id:nid('n'),t:'',html:'',upd:Date.now()};th_newp={cid:c.id,n,at:Date.now()};S.ui.th_note=n.id;S.ui.th_focus=n.id;
    th_put(c.id,l=>[n,...l]).then(ok=>{if(!ok){if(th_newp&&th_newp.n.id===n.id)th_newp=null;sched()}});sched()},
  th_pick:el=>{if(S.ui.th_note===el.dataset.id)return;S.ui.th_note=el.dataset.id;S.ui.th_jump=1;sched()},
  th_copy:el=>{const c=C();if(!c)return;const id=el.dataset.id,n=th_view(c).find(x=>x.id===id);if(!n)return;
    const ed=document.querySelector('#app [data-rte="'+th_cq(th_key(c.id,id))+'"] .rte-ed');th_copyRich(ed?ed.innerHTML:th_ovGet('h:'+c.id+':'+id,n.html||''))},
  th_del:async el=>{const c=C();if(!c||!A()||S.ro)return;const id=el.dataset.id,list=th_view(c),i=list.findIndex(n=>n.id===id);if(i<0)return;
    if(!(await ask('메모를 삭제할까요?','삭제하면 되돌릴 수 없어요.','삭제',1)))return;
    const nx=list[i+1]||list[i-1];S.ui.th_note=nx?nx.id:'';if(th_newp&&th_newp.n.id===id)th_newp=null;
    if(await th_put(c.id,l=>l.filter(n=>n.id!==id)))toast('삭제했어요');sched()},
  th_fill:async el=>{const c=C();if(!c||!A()||S.ro)return;if(!L(c.benefits).length&&!L(c.events).length){toast('등록된 혜택 · 이벤트가 없어요');return}
    const doc=el.dataset.k==='doc',key=doc?'th_doc':th_key(c.id,el.dataset.id);
    const find=()=>{const box=document.querySelector('#app [data-rte="'+th_cq(key)+'"]');return [box,box&&box.querySelector('.rte-ed[contenteditable]')]};
    let [box,ed]=find();if(!ed)return;let plan=th_fillPlan(ed,c,doc);
    if(!plan.some(p=>!p.el||th_tx(p.el.textContent)!==th_txt(p.h))){toast('이미 최신 내용이에요');return}
    if(plan.some(th_fillOver)){if(!(await ask('혜택 · 이벤트를 다시 채울까요?',doc?'문서의 혜택 · 이벤트 행을 취합한 내용으로 바꿔요.':'메모의 혜택 · 이벤트 줄을 취합한 내용으로 바꿔요.','채우기')))return;
      [box,ed]=find();if(!ed)return;plan=th_fillPlan(ed,c,doc)}
    th_fillApply(ed,plan,doc);box.classList.add('dirty');rteFlush(box);toast('혜택 · 이벤트를 채웠어요')}});

/* 속성 칸 · 메모 제목 입력 (.gx 안이라 입력 중에는 화면을 다시 그리지 않음) */
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.closest)return;const box=t.closest('.th-props.gx,.th-nh.gx');if(!box)return;const cid=box.dataset.cid,k=t.dataset.th;
  if(k==='name'){const v=t.value;th_later('name',()=>th_saveName(cid,v),900)}
  else if(k==='content')th_later('content',()=>th_saveCont(cid,t,true),900);
  else if(k==='title'){const id=t.dataset.id,v=t.value;th_ovSet('t:'+cid+':'+id,v);th_liveTitle(id,v);th_later('title',()=>th_saveTitle(cid,id,v),700)}
  else if(t.classList.contains('cpe')){const w=t.closest('[data-th="teams"]');if(w)th_later('teams',()=>th_saveTeams(cid,w),900)}});
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.closest)return;const box=t.closest('.th-props.gx');if(!box)return;const cid=box.dataset.cid,k=t.dataset.th;
  if(k==='open'||k==='close'){const per=t.closest('.th-per');th_later('per',()=>th_savePer(cid,k,per,true),700);return}
  const w=t.closest('[data-th="teams"]');if(w&&t.type==='hidden'){th_drop('teams');th_saveTeams(cid,w)}});
document.addEventListener('focusout',e=>{const t=e.target;if(!t||!t.closest)return;const box=t.closest('.th-props.gx,.th-nh.gx');if(!box)return;const k=t.dataset.th;
  if(k==='name'){th_now('name');if(!t.value.trim()){const c=th_camp(box.dataset.cid);if(c)t.value=c.name||'';toast('기획전명을 적어 주세요')}}
  else if(k==='content'){th_drop('content');th_saveCont(box.dataset.cid,t,false)}
  else if(k==='open'||k==='close'){th_drop('per');th_savePer(box.dataset.cid,k,t.closest('.th-per'),false)}
  else if(k==='title')th_now('title');
  else if(t.classList.contains('cpe'))th_now('teams')});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return;const t=e.target;if(!t||!t.closest||!t.closest('.th-props.gx,.th-nh.gx'))return;const k=t.dataset.th;
  if(k==='title'){e.preventDefault();const r0=t.closest('.rte'),ed=r0&&r0.querySelector('.rte-ed[contenteditable]');if(!ed){t.blur();return}
    ed.focus();const r=document.createRange();r.selectNodeContents(ed);r.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(r);return}
  if(k==='name'||k==='content'||k==='open'||k==='close'||t.classList.contains('cpe')){e.preventDefault();t.blur()}});
window.addEventListener('resize',()=>{if(S.route==='plan-theme'||S.route==='plan-report')th_after()});
/* 창을 닫기 전에 기다리던 저장(기획전명 · 콘텐츠 ID · 기간 · 팀 · 메모 제목)을 바로 보냄 */
window.addEventListener('beforeunload',()=>{Object.keys(th_fn).forEach(th_now)});
