/* v-theme.js — 테마 기본 정보(투데이 왼쪽 큰 칸) · 메모(plan-report)
   둘 다 처음에는 보기 상태 · '수정'을 누르면 그 자리에서 바로 편집, '완료'를 누르면 다시 보기 (core.js edOn/edBtn)
   테마 기본 정보:
     · 위 속성(기획전명 · 운영 기간 · 참여 팀 · 콘텐츠 ID)은 고치는 즉시 camps에 저장
     · 아래 서식 문서는 camps.themeDoc · 테마/스토리/이미지 경로 행은 camps.theme/story/folder에도 맞춰 저장 (다른 화면이 그대로 씀)
     · 맨 아래 빈 줄에 적으면 새 속성 행(좌 회색 항목 → Enter/Tab → 우 검정 내용) · 키 규칙은 아래 '문서 편집 규칙'
   메모: 메모장처럼 여러 개 · camps.notes = [{id, t, html, upd}] (배열 통째로 저장)
     · 예전 report 형식은 첫 메모 '보고 자료'로 보여 주고, 처음 고칠 때 notes로 옮김 (report.mig 표시) */
css(`
.th-cnt{font-size:12.5px;font-weight:600;color:var(--ink2);font-variant-numeric:tabular-nums}
/* 문서 (종이) · 툴바는 맨 위에 붙어 있음 */
.th-paper{position:relative;min-width:0;background:var(--pn);border:1px solid var(--ln);border-radius:12px}
#app .th-paper .rte{border:0;border-radius:12px;background:none}
#app .th-paper .rte-tb{padding:7px 14px;border-radius:12px 12px 0 0}
#app .th-paper .rte-ed{padding:0 28px 28px;font-size:16px;line-height:1.7}
#app .th-paper .rte-ed table.kv{width:calc(100% + 20px);margin:0 -10px;font-size:16px}
/* 서식 버튼으로 넣은 글자 크기(작게 · 보통 · 크게)도 본문에 맞춰 키움 */
#app .th-paper .rte-ed [style*="font-size:14.5px"],#app .th-paper .rte-ed [style*="font-size: 14.5px"]{font-size:16px!important}
#app .th-paper .rte-ed [style*="font-size:12px"],#app .th-paper .rte-ed [style*="font-size: 12px"]{font-size:13.5px!important}
#app .th-paper .rte-ed [style*="font-size:19px"],#app .th-paper .rte-ed [style*="font-size: 19px"]{font-size:21px!important}
#app .th-paper .rte-ed>table.kv:first-child{margin-top:0}
#app .th-paper .rte-ed table.kv td{padding:14px 10px;border:0;border-bottom:1px solid var(--ln);line-height:1.6;vertical-align:top}
#app .th-paper .rte-ed table.kv td.k{width:112px;padding-right:16px;font-size:14.5px;line-height:25.6px;font-weight:500;color:var(--ink2);white-space:normal}
#app .th-paper .rte-ed table.kv td.v{font-size:16px;color:var(--ink)}
#app .th-paper .rte:not(.ro) .rte-ed table.kv tr:last-child td{border-bottom:1px solid var(--ln)}
#app .th-paper .rte:not(.ro) .rte-ed table.kv tr:hover td{background:var(--hover)}
/* 속성 (좌 회색 라벨 · 우 검정 값) */
.th-props{padding:8px 28px 0}
.th-pr{display:grid;grid-template-columns:112px minmax(0,1fr);align-items:center;min-height:50px;margin:0 -10px;padding:7px 10px;border-bottom:1px solid var(--ln)}
.th-props.gx .th-pr:hover{background:var(--hover)}
.th-pr.top{align-items:start}
.th-pr.pv .th-v{flex-wrap:nowrap;gap:6px}
.th-pr.pv .co-url{flex:0 1 auto;margin-right:6px}
.th-hd{display:flex;align-items:center;gap:8px;padding:18px 20px 0 28px}
.th-hd h2{flex:1;margin:0;font-size:14.5px;line-height:32px;font-weight:600;color:var(--ink2);letter-spacing:-.2px}
/* 보기 상태 머리 · 기획전명(크게) · 기간 · 참여 팀 · 미리보기 주소 */
.th-top{padding:2px 28px 18px}
.th-top h3{margin:0;font-size:30px;line-height:38px;font-weight:700;letter-spacing:-.6px;overflow-wrap:anywhere}
.th-top .d{display:flex;flex-wrap:wrap;gap:2px 16px;margin:6px 0 0;font-size:16px;line-height:24px;color:var(--ink)}
.th-top .d span{color:var(--ink2)}
.th-top .th-tags{margin-top:12px;padding:0}
.th-top .u{display:flex;align-items:center;gap:10px;margin:12px 0 0;font-size:14.5px}
.th-top .u a{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#0A66D8;text-decoration:none}
.th-top .u a:hover{text-decoration:underline}
#app .th-paper .rte.ro{border-top:0}
#app .th-paper .rte.ro .rte-ed>table.kv:first-child{border-top:1px solid var(--ln)}
.th-k{padding-right:16px;font-size:14.5px;font-weight:500;line-height:36px;color:var(--ink2)}
.th-v{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;min-width:0;font-size:16px;color:var(--ink)}
.th-in{width:calc(100% + 16px);height:36px;margin:0 -8px;padding:0 8px;border:0;border-radius:7px;background:var(--fill);font-size:16px;color:var(--ink);outline:none;transition:background .12s,box-shadow .12s}
.th-in.b{font-weight:600}
.th-in.n{width:180px;margin-right:0;font-variant-numeric:tabular-nums}
.th-in::placeholder{color:var(--ink3);font-weight:400}
.th-in:focus{background:var(--pn);box-shadow:0 0 0 1.5px var(--tint)}
.th-per{display:inline-flex;align-items:center;gap:6px}
.th-per i{font-style:normal;color:var(--ink3)}
.th-dt{height:32px;padding:0 10px;border:0;border-radius:8px;background:var(--fill);font-size:15px;color:var(--ink);font-variant-numeric:tabular-nums;outline:none}
.th-dt:focus{box-shadow:0 0 0 1.5px var(--tint)}
.th-mt{font-size:14px;color:var(--ink2);white-space:nowrap}
.th-lk{padding:0;border:0;background:none;font-size:12.5px;font-weight:600;color:var(--ink);text-decoration:underline;text-underline-offset:3px;white-space:nowrap;cursor:pointer}
a.th-lk{color:#0A66D8;text-decoration:none}
a.th-lk:hover{text-decoration:underline}
.th-tm{width:100%}
#app .th-props .cpk{gap:6px;margin:3px 0}
#app .th-props .cpo{height:32px;padding:0 14px;border-radius:16px;font-size:14px}
#app .th-props .cpe{height:36px;font-size:15px}
.th-tags{display:flex;flex-wrap:wrap;gap:6px;padding:4px 0}
.th-tags span{height:30px;padding:0 13px;border-radius:15px;background:var(--fill);font-size:14px;line-height:30px}
/* 진행 단계 목록 */
.th-steps{display:grid}
.th-st{position:relative;display:grid;grid-template-columns:22px minmax(0,1fr) auto;align-items:center;gap:10px;margin:0 -8px;padding:8px;border-radius:8px}
.th-st+.th-st::before{content:'';position:absolute;top:0;left:40px;right:8px;border-top:1px solid var(--ln)}
.th-st:hover{background:var(--hover)}
#app .th-st .ck{width:22px;height:22px;border-width:1.5px}
#app .th-st .ck svg{width:12px;height:12px}
.th-st.nk{grid-template-columns:minmax(0,1fr) auto}
.th-st.nk+.th-st.nk::before{left:8px}
.th-stb{display:block;min-width:0;padding:0;border:0;background:none;text-align:left;color:inherit}
.th-stb b{display:block;font-size:14px;font-weight:600;line-height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.th-stb small{display:block;margin-top:1px;font-size:12px;line-height:16px;color:var(--ink2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums}
.th-shr{display:inline-flex;align-items:center;gap:10px}
.th-st.done .th-stb b{color:var(--ink2);font-weight:500}
.th-st.late .th-stb b{color:var(--red)}
.th-pl{height:22px;padding:0 8px;border-radius:11px;font-size:11.5px;font-weight:700;line-height:22px;white-space:nowrap}
.th-pl.now{background:var(--tint);color:var(--on)}
.th-pl.late{background:light-dark(#FFE5E7,#3A1517);color:var(--red)}
.th-pl.done{background:var(--fill);color:var(--ink2)}
.th-pl.soon{background:var(--fill);color:var(--ink2)}
/* 보고 자료 · 메모 */
.th-memo{--tbtop:71px;display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}
@media (min-width:900px){.th-memo{grid-template-columns:clamp(236px,20%,320px) minmax(0,1fr)}}
.th-nl{min-width:0;padding:6px;background:var(--pn);border:1px solid var(--ln);border-radius:12px}
@media (min-width:900px){.th-nl{position:sticky;top:calc(var(--tbtop) + 12px);max-height:calc(var(--vh) - var(--tbtop) - 32px);overflow-y:auto;overscroll-behavior:contain}}
@media (max-width:899px){.th-nl{max-height:280px;overflow-y:auto}}
.th-ni{position:relative;display:block;width:100%;padding:10px 12px;border:0;border-radius:8px;background:none;text-align:left;color:inherit}
.th-ni+.th-ni::before{content:'';position:absolute;top:0;left:12px;right:12px;border-top:1px solid var(--ln)}
.th-ni.on::before,.th-ni.on+.th-ni::before{display:none}
.th-ni:hover{background:var(--hover)}
.th-ni.on{background:var(--sel)}
.th-ni b{display:block;font-size:14.5px;font-weight:600;line-height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.th-ni b.e{color:var(--ink3)}
.th-ni span{display:block;margin-top:2px;font-size:12px;line-height:17px;color:var(--ink2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.th-ni time{margin-right:6px;color:var(--ink);opacity:.72}
.th-nh{display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px 12px;padding:20px 20px 0 28px}
.th-ttl{flex:1 1 240px;min-width:0;margin:0;padding:0;border:0;background:none;font-size:26px;line-height:34px;font-weight:700;letter-spacing:-.5px;color:var(--ink);outline:none}
.th-ttl::placeholder{color:var(--ink3)}
.th-na{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;padding-top:1px}
.th-ab{height:32px;padding:0 13px;border:0;border-radius:16px;background:var(--fill);font-size:13.5px;font-weight:600;color:var(--ink);white-space:nowrap}
.th-ab:hover{background:var(--hover)}
.th-ab.r{color:var(--red)}
.th-meta{margin:2px 28px 14px;font-size:13px;color:var(--ink2)}
.th-meta:empty{display:none}
@media (max-width:899px){
 .th-hd{flex-wrap:wrap;padding-left:16px;padding-right:16px}
 .th-top{padding-left:16px;padding-right:16px}.th-top h3{font-size:25px;line-height:32px}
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
RTE.th_doc=html=>{const c=th_camp(th_docCid);if(!c)return false;html=th_eStrip(html);th_ovSet('d:'+c.id,html);return W.upd('camps/'+c.id,{themeDoc:html,...th_sync(c,html)})};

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
/* 보기 상태 머리 */
function th_top(c){const days=th_okD(c.open)&&th_okD(c.close)?Math.round((pd(c.close)-pd(c.open))/864e5)+1:0,tm=(c.teams||[]).filter(Boolean),cu=cidUrl(c.contentId,c.open);
  return `<div class="th-top"><h3>${esc(c.name||'')}</h3><p class="d">${esc(md(c.open)+' – '+md(c.close))}${days>0?`<span>${days}일</span>`:''}${c.contentId?`<span>콘텐츠 ID ${esc(c.contentId)}</span>`:''}</p>${tm.length?`<div class="th-tags">${tm.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}${cu?`<p class="u"><a href="${esc(cu)}" target="_blank" rel="noopener" title="${esc(cu)}">${esc(cu.replace(/^https:\/\//,''))}</a><button type="button" class="co-mb" data-a="coCopy" data-v="${esc(cu)}">주소 복사</button></p>`:''}</div>`}
function th_props(c){const days=th_okD(c.open)&&th_okD(c.close)?Math.round((pd(c.close)-pd(c.open))/864e5)+1:0,dO=dd(c.open),dC=dd(c.close);
  const st=dO==null?'':dO>0?'D-'+dO:dC!=null&&dC>=0?'운영 '+(1-dO)+'일차':'종료';
  const meta=`<small class="th-mt">${esc([days>0?days+'일':'',st].filter(Boolean).join(' · '))}</small>`;
  const cu=cidUrl(c.contentId,c.open); 
  const row=(k,v,x)=>`<div class="th-pr${x?' '+x:''}"><span class="th-k">${k}</span><div class="th-v">${v}</div></div>`;
  /* 미리보기 주소를 그대로 보여 줌 */
  const pvR=cu?row('미리보기',`<a class="co-url" href="${esc(cu)}" target="_blank" rel="noopener" title="${esc(cu)}">${esc(cu.replace(/^https:\/\//,''))}</a><a class="co-mb k" href="${esc(cu)}" target="_blank" rel="noopener">열기 ↗</a><button type="button" class="co-mb" data-a="coCopy" data-v="${esc(cu)}">복사</button>`,'pv'):'';
  /* 운영 기간이 '기획전 운영' 단계와 어긋나면 단계 날짜를 다시 잡는 버튼 (cal.js planReset · 확인 후 실행) */
  const run=planOf(c).find(x=>cal_isTpl(x)&&x.n==='기획전 운영'),off=!!run&&(run.s!==c.open||evEnd(run)!==c.close);
  return `<div class="th-props gx" data-cid="${esc(c.id)}">`+
    row('기획전명',`<input class="th-in b" data-th="name" value="${esc(c.name||'')}" placeholder="기획전명" aria-label="기획전명" autocomplete="off">`)+
    row('운영 기간',`<span class="th-per"><input type="date" class="th-dt" data-th="open" value="${esc(c.open||'')}" aria-label="오픈일"><i>–</i><input type="date" class="th-dt" data-th="close" value="${esc(c.close||'')}" aria-label="종료일"></span>${meta}${off?'<button type="button" class="th-lk" data-a="planReset">진행 단계도 옮기기</button>':''}`)+
    row('참여 팀',`<div class="th-tm" data-th="teams">${chips('th_teams',TEAMS,c.teams||[],{multi:true,other:true,ph:'팀 이름 (쉼표로 구분)'})}</div>`,'top')+
    row('콘텐츠 ID',`<input class="th-in n" data-th="content" value="${esc(c.contentId||'')}" placeholder="예: 100000269" inputmode="numeric" aria-label="콘텐츠 ID" autocomplete="off">`)+pvR+
    '</div>'}

/* 진행 단계 목록 · 누르면 일정 보기 · 수정을 누르면 왼쪽 동그라미로 바로 완료 표시 */
function th_steps(c){const can=A()&&!S.ro,ed=can&&edOn('steps'),xs=planSorted(c,MDV()),done=xs.filter(e=>e.done).length;
  if(!xs.length)return sh('진행 단계','',1)+'<p class="note">등록된 단계가 없어요</p>';
  return sh('진행 단계',`<span class="th-shr"><span class="th-cnt">${done}/${xs.length} 완료</span>${ed?'<button type="button" class="th-ab" data-a="planReset">단계 다시 잡기</button>':''}${can?edBtn('steps'):''}</span>`,1)+`<div class="th-steps">${xs.map(e=>{const st=evSt(e),who=evWho(e),end=evEnd(e);
    return `<div class="th-st ${st}${can?'':' nk'}">${can&&!ed?`<span class="ck${e.done?' on':''}" data-a="calEv" data-id="${esc(e.id)}" aria-hidden="true">${IC.check}</span>`:can?`<button type="button" class="ck${e.done?' on':''}" data-a="calDone" data-id="${esc(e.id)}" aria-label="${esc(e.n)} ${e.done?'완료 취소':'완료'}" aria-pressed="${!!e.done}">${IC.check}</button>`:''}<button type="button" class="th-stb" data-a="calEv" data-id="${esc(e.id)}"><b>${esc(e.n)}</b><small>${esc(md(e.s)+(end!==e.s?' – '+md(end):'')+(who?' · '+who:''))}</small></button>${can&&(st==='done'||st==='soon')?'':`<span class="th-pl ${st}">${esc(evStN(e))}</span>`}</div>`}).join('')}</div>`}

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

/* ───────── 문서 편집 규칙 (테마 기본 정보 · 보고 자료 종이 안) ─────────
   속성 행(table.kv) = 왼쪽 회색 항목 칸(td.k) + 오른쪽 검정 내용 칸(td.v)
   · 테마 기본 정보: 맨 아래 빈 줄에 커서가 오면(클릭 · 화살표) 그 자리에 새 속성 행이 생기고 항목 칸부터 적음
     (아무것도 안 적고 나가면 사라짐 · 바로 위가 속성 표면 그 표에 이어 붙이고, 아니면 새 속성 표를 시작)
   · 항목 칸 Enter · Tab → 같은 행 내용 칸 끝 / 내용 칸 Enter → 칸 안에서 줄 바꿈 (지금 행들과 같음)
   · 표 안 Tab → 다음 칸 (마지막 칸이면 새 행) · Shift+Tab → 앞 칸 / 목록에서는 들여쓰기 · 내어쓰기 / 그 밖에서는 아무것도 안 함
     (Tab으로 커서가 문서 밖 엉뚱한 곳으로 나가지 않음)
   · Backspace → 앞 글자만 지움 · 내용 칸 맨 앞이면 같은 행 항목 끝으로 · 빈 행의 항목 칸 맨 앞이면 그 행을 지우고 바로 윗줄 끝으로
     · 표 바로 아래 줄 맨 앞이면 표 마지막 칸 끝으로 (브라우저가 표 전체를 골라 커서가 맨 위 '테마'로 튀던 것 막음)
   · Delete → 칸 끝 · 표 바로 앞에서는 아무것도 안 함 (빈 줄이면 그 줄만 지움)
   · 항목 칸에 붙여 넣으면 한 줄 글자로 · 항목 · 내용이 모두 빈 행은 저장하지 않음 */
const th_eOf=n=>{const e=n&&(n.nodeType===1?n:n.parentNode),ed=e&&e.closest?e.closest('.rte-ed[contenteditable="true"]'):null;return ed&&ed.closest('#app .th-paper')?ed:null};
const th_eDoc=ed=>!!ed.closest('[data-rte="th_doc"]');
/* 편집 중인(포커스가 있는) 종이 편집기 */
const th_eAct=n=>{const ed=th_eOf(n);return ed&&document.activeElement===ed?ed:null};
const th_eEl=n=>n&&(n.nodeType===1?n:n.parentNode);
/* 커서가 있는 표 칸 · kv: 속성 행 칸만 */
function th_eCell(n,ed,kv){const e=th_eEl(n),td=e&&e.closest?e.closest('td,th'):null;if(!td||!ed.contains(td))return null;
  return !kv||(td.closest('table').classList.contains('kv')&&(td.classList.contains('k')||td.classList.contains('v')))?td:null}
/* 보이는 내용이 있는지 (공백 · 빈 줄만 있으면 false) */
const th_eVis=n=>!!n&&(n.nodeType===3?/[^\s\u200b]/.test(n.data):n.nodeType===1&&(/^(TABLE|HR|UL|OL)$/.test(n.nodeName)||!!th_tx(String(n.textContent).replace(/\u200b/g,''))||!!n.querySelector('hr,table,li')));
const th_eWs=n=>!!n&&(n.nodeType===8||(n.nodeType===3&&!/[^\s\u200b]/.test(n.data)));
const th_eTop=(n,ed)=>{while(n&&n.parentNode!==ed)n=n.parentNode;return n||null};
const th_eSib=(n,f)=>{let x=n&&n[f];while(x&&th_eWs(x))x=x[f];return x||null};
const th_eAt=(ed,i,back)=>{let x=ed.childNodes[back?i-1:i];while(x&&th_eWs(x))x=back?x.previousSibling:x.nextSibling;return x||null};
/* 커서가 box 맨 앞(end: 맨 끝)인지 · 사이에 보이는 글자 · 줄바꿈이 없으면 맨 앞 (끝의 자리 표시 줄바꿈 하나는 줄로 치지 않음) */
function th_eEdge(box,r,end){const x=document.createRange();
  try{if(end){x.setStart(r.endContainer,r.endOffset);x.setEnd(box,box.nodeType===3?box.length:box.childNodes.length)}else{x.setStart(box,0);x.setEnd(r.startContainer,r.startOffset)}}catch(err){return false}
  const f=x.cloneContents();if(/[^ \t\n\r\u200b]/.test(f.textContent)||f.querySelector('hr,img,table,li'))return false;
  const br=f.querySelectorAll('br').length;return end?br<=1:!br}
/* 커서를 n의 맨 앞(end: 맨 끝 글자 뒤)에 둠 */
function th_eTo(n,end){if(!n||!n.isConnected)return;const r=document.createRange();
  if(n.nodeType===3)r.setStart(n,end?n.length:0);
  else if(n.nodeType!==1||/^(BR|HR|IMG)$/.test(n.nodeName)){if(end)r.setStartAfter(n);else r.setStartBefore(n)}
  else if(!end)r.setStart(n,0);
  else{let x=n;for(;;){const l=x.lastChild;if(!l){r.setStart(x,0);break}if(l.nodeType===3){r.setStart(l,l.length);break}if(l.nodeType!==1||/^(BR|HR|IMG|TABLE)$/.test(l.nodeName)){r.setStartBefore(l);break}x=l}}
  r.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(r);
  const el=th_eEl(r.startContainer);if(el&&el.scrollIntoView)el.scrollIntoView({block:'nearest'})}
const th_eDirty=ed=>{const b=ed.closest('.rte');if(b)rteDirty(b)};
const th_eRowBlank=tr=>![...tr.cells].some(th_eVis);
/* 빈 행 추가 (tr 다음 · 없으면 body 끝) · data-thnew: 비워 둔 채 커서가 나가면 지움 (저장할 때는 이 표시가 빠짐) */
function th_eRowAdd(tr,body){const nr=document.createElement('tr'),kv=(tr||body).closest('table').classList.contains('kv');nr.setAttribute('data-thnew','');
  nr.innerHTML=kv?'<td class="k"><br></td><td class="v"><br></td>':'<td><br></td>'.repeat(Math.max(1,tr?tr.cells.length:1));
  if(tr)tr.after(nr);else body.appendChild(nr);return nr}
/* 빈 행 지우기 → 바로 윗줄 끝으로 (윗줄이 없으면 아랫줄 앞으로) */
function th_eRowDel(tr,ed){const tb=tr.closest('table'),rs=[...tb.rows],i=rs.indexOf(tr),pv=rs[i-1],nx=rs[i+1];tr.remove();
  if(pv&&pv.cells.length)th_eTo(pv.cells[pv.cells.length-1],1);
  else if(nx&&nx.cells.length)th_eTo(nx.cells[0],0);
  else{const top=tb.parentNode===ed,up=top?th_eSib(tb,'previousSibling'):null,dn=top?th_eSib(tb,'nextSibling'):null;
    if(up){tb.remove();th_eTo(up,1)}else if(dn&&dn.nodeName!=='TABLE'){tb.remove();th_eTo(dn,0)}
    else{const p=document.createElement('p');p.innerHTML='<br>';tb.replaceWith(p);th_eTo(p,0)}}
  th_eDirty(ed)}
function th_eTab(td,back){const tr=td.parentNode,tb=td.closest('table');if(!tr||!tb||!tr.isConnected)return;
  const rs=[...tb.rows],ri=rs.indexOf(tr),cs=[...tr.cells],ci=cs.indexOf(td);
  if(back){if(ci>0)th_eTo(cs[ci-1],1);else{const pv=rs[ri-1];if(pv&&pv.cells.length)th_eTo(pv.cells[pv.cells.length-1],1)}return}
  if(ci<cs.length-1){th_eTo(cs[ci+1],1);return}
  const nx=rs[ri+1];if(nx&&nx.cells.length){th_eTo(nx.cells[0],1);return}
  if(!th_eRowBlank(tr))th_eTo(th_eRowAdd(tr).cells[0],0)}
/* Backspace · 처리했으면 true (브라우저 기본 동작을 막음) */
function th_eBack(ed,r){const n=r.startContainer,td=th_eCell(n,ed,1);
  if(td){if(!th_eEdge(td,r))return false;const tr=td.parentNode,cs=[...tr.cells],i=cs.indexOf(td);
    if(i>0)th_eTo(cs[i-1],1);else if(th_eRowBlank(tr))th_eRowDel(tr,ed);return true}
  if(th_eCell(n,ed))return false;
  let blk=null,up;
  if(n===ed)up=th_eAt(ed,r.startOffset,1);
  else{blk=th_eTop(n,ed);if(!blk||!th_eEdge(blk,r))return false;up=th_eSib(blk,'previousSibling')}
  if(!up||up.nodeName!=='TABLE')return false;
  if(blk&&!th_eVis(blk)&&th_eSib(blk,'nextSibling')){blk.remove();th_eDirty(ed)}
  const lr=up.rows[up.rows.length-1];th_eTo(lr&&lr.cells.length?lr.cells[lr.cells.length-1]:up,1);return true}
/* Delete · 처리했으면 true */
function th_eFwd(ed,r){const n=r.endContainer,td=th_eCell(n,ed);
  if(td)return th_eEdge(td,r,1);
  let blk=null,dn;
  if(n===ed)dn=th_eAt(ed,r.endOffset,0);
  else{blk=th_eTop(n,ed);if(!blk||!th_eEdge(blk,r,1))return false;dn=th_eSib(blk,'nextSibling')}
  if(!dn||dn.nodeName!=='TABLE')return false;
  if(blk&&!th_eVis(blk)){blk.remove();th_eDirty(ed);const fr=dn.rows[0];th_eTo(fr&&fr.cells.length?fr.cells[0]:dn,0)}
  return true}
/* 한글 입력(조합) 중에 누른 Tab은 글자가 확정된 뒤에 옮김 */
function th_eIme(f){let d=0;const run=()=>{if(d)return;d=1;document.removeEventListener('compositionend',run,true);setTimeout(f,0)};document.addEventListener('compositionend',run,true);setTimeout(run,400)}
/* 테마 기본 정보 맨 아래 빈 줄 → 새 속성 행 (아래에 내용이 있는 빈 줄은 그대로 빈 줄) */
function th_eSlot(ed,n,off){const ks=[...ed.childNodes];let i;
  if(n===ed)i=off;else{const top=th_eTop(n,ed);if(!top||th_eVis(top))return;i=ks.indexOf(top)}
  if(i<0||ks.slice(i).some(th_eVis))return;
  let j=i-1;while(j>=0&&!th_eVis(ks[j]))j--;
  const last=j>=0?ks[j]:null;let tb=last&&last.nodeName==='TABLE'&&last.classList.contains('kv')?last:null;
  if(!tb){tb=document.createElement('table');tb.className='kv';tb.setAttribute('data-thnew','');tb.appendChild(document.createElement('tbody'));if(last)last.after(tb);else ed.insertBefore(tb,ed.firstChild)}
  const nx=th_eSib(tb,'nextSibling');if(!nx||th_eVis(nx)){const p=document.createElement('p');p.innerHTML='<br>';tb.after(p)}
  const rs=tb.rows,lr=rs[rs.length-1];th_eTo((lr&&th_eRowBlank(lr)?lr:th_eRowAdd(null,tb.tBodies[0]||tb)).cells[0],0)}
/* 비워 둔 새 행은 커서가 떠나면 지움 */
function th_eGc(a){document.querySelectorAll('#app .th-paper tr[data-thnew]').forEach(tr=>{if(a&&tr.contains(a))return;
  if(!th_eRowBlank(tr)){tr.removeAttribute('data-thnew');return}const tb=tr.closest('table');tr.remove();if(tb&&tb.hasAttribute('data-thnew')&&!tb.rows.length)tb.remove()})}
/* 막 만든 빈 새 행의 회색 항목 칸에 여러 줄 · 표 · 목록이 들어오려 하면 → 그 행을 거두고 표 바로 아래 빈 줄에 넣음
   (바로 아래가 빈 줄이 아니면 빈 줄을 하나 만들어서 넣음 · 아래에 있던 글은 건드리지 않음) */
function th_eUnslot(){const s=getSelection(),e=s.rangeCount?th_eEl(s.anchorNode):null,td=e&&e.closest?e.closest('table.kv td.k'):null,tr=td&&td.closest('tr[data-thnew]');if(!tr||!th_eRowBlank(tr))return false;
  const tb=tr.closest('table');let p=th_eSib(tb,'nextSibling');if(!p||th_eVis(p)){p=document.createElement('p');p.innerHTML='<br>';tb.after(p)}
  tr.remove();if(tb.hasAttribute('data-thnew')&&!tb.rows.length)tb.remove();th_eTo(p,0);return true}
function th_eSel(){const s=getSelection(),a=s.rangeCount?s.anchorNode:null,ed=a?th_eOf(a):null;
  if(ed&&s.isCollapsed&&document.activeElement===ed&&th_eDoc(ed))th_eSlot(ed,a,s.anchorOffset);
  th_eGc(s.rangeCount?s.anchorNode:null)}
/* 저장할 때 항목 · 내용이 모두 빈 속성 행(과 행이 없는 속성 표)은 뺌 */
function th_eStrip(h){if(!/<table/i.test(h||''))return h;const t=document.createElement('template');t.innerHTML=h;let ch=0;
  t.content.querySelectorAll('table.kv').forEach(tb=>{[...tb.rows].forEach(tr=>{if(th_eRowBlank(tr)){tr.remove();ch=1}});if(!tb.rows.length){tb.remove();ch=1}});
  return ch?t.innerHTML:h}
/* 테마 문서는 늘 빈 줄로 끝나게 (새 행을 시작할 자리) */
const th_eTail=h=>/<(p|div)(\s[^>]*)?>(\s|&nbsp;|<br\s*\/?>)*<\/\1>\s*$/i.test(h)?h:h+'<p><br></p>';
/* 마우스를 누르고 있는 동안(끌어서 고르는 중)은 새 행을 만들지 않고, 뗀 뒤에 봄 */
let th_eMd=0,th_eImeAt=0;
document.addEventListener('mousedown',e=>{if(e.button===0)th_eMd=1},true);
document.addEventListener('mouseup',()=>{if(!th_eMd)return;th_eMd=0;setTimeout(th_eSel,0)},true);
document.addEventListener('selectionchange',()=>{if(!th_eMd)th_eSel()});
document.addEventListener('keydown',e=>{if(th_eMd){th_eMd=0;th_eSel()}
  if(e.defaultPrevented||e.altKey||e.metaKey)return;const k=e.key,tab=k==='Tab'||e.code==='Tab';if(!tab&&k!=='Backspace'&&k!=='Delete')return;
  const s=getSelection();if(!s.rangeCount)return;const ed=th_eAct(s.anchorNode);if(!ed)return;
  if(tab){if(e.ctrlKey)return;e.preventDefault();const sh=e.shiftKey;
    const go=()=>{const q=getSelection();if(!q.rangeCount||!ed.isConnected)return;const nd=q.focusNode||q.anchorNode;if(th_eOf(nd)!==ed)return;
      const td=th_eCell(nd,ed);if(td){th_eTab(td,sh);return}const el=th_eEl(nd),li=el&&el.closest?el.closest('li'):null;if(li&&ed.contains(li))document.execCommand(sh?'outdent':'indent')};
    /* 한글 조합 중 Tab은 확정 뒤에 한 번만 (브라우저가 같은 Tab을 한 번 더 보내도 두 칸 가지 않게) */
    if(e.isComposing||e.keyCode===229){th_eImeAt=Date.now();th_eIme(go)}else if(Date.now()-th_eImeAt<500)th_eImeAt=0;else go();return}
  if(e.isComposing||e.keyCode===229||!s.isCollapsed)return;const r=s.getRangeAt(0);
  if(k==='Backspace'?th_eBack(ed,r):th_eFwd(ed,r))e.preventDefault()});
/* 항목 칸 Enter → 내용 칸 (한글 조합 중 Enter도 글자 확정 뒤 여기로 옴) · 화면 키보드의 지우기도 같은 규칙 */
document.addEventListener('beforeinput',e=>{const t=e.inputType||'',s=getSelection();if(!s.rangeCount)return;const ed=th_eAct(s.anchorNode);if(!ed)return;
  if(t==='insertParagraph'||t==='insertLineBreak'){const td=th_eCell(s.anchorNode,ed,1);if(!td||!td.classList.contains('k')||!td.contains(s.focusNode))return;
    e.preventDefault();th_eTo([...td.parentNode.cells].find(x=>x.classList.contains('v'))||td,1);return}
  if(!s.isCollapsed)return;const r=s.getRangeAt(0);
  if(/^delete(Content|Word)Backward$/.test(t)){if(th_eBack(ed,r))e.preventDefault()}
  else if(/^delete(Content|Word)Forward$/.test(t)){if(th_eFwd(ed,r))e.preventDefault()}});
document.addEventListener('paste',e=>{const s=getSelection();if(!s.rangeCount)return;const ed=th_eAct(s.anchorNode),td=ed&&th_eCell(s.anchorNode,ed,1);if(!td||!td.classList.contains('k')||!td.contains(s.focusNode))return;
  e.preventDefault();e.stopImmediatePropagation();const cd=e.clipboardData,raw=cd?cd.getData('text/plain'):'',h=cd?cd.getData('text/html'):'';
  /* 맨 아래 새 행에 여러 줄(엑셀 표 포함)을 붙여 넣으면 → 표 아래 빈 줄에 그대로 (지금 문서 붙여 넣기와 같은 방식) */
  if(/[\n\t]/.test(raw.trim())&&td.parentNode.hasAttribute('data-thnew')&&th_eUnslot()){document.execCommand('insertHTML',false,h?sanitize(h.replace(/<!--(?:Start|End)Fragment-->/g,'')):esc(raw).replace(/\n/g,'<br>'));return}
  const t=th_tx(raw);if(t)document.execCommand('insertText',false,t)},true);
/* 맨 아래 새 행에서 표 · 목록 버튼 → 그 행을 거두고 아래 빈 줄에 만듦 */
document.addEventListener('mousedown',e=>{const b=e.target.closest&&e.target.closest('.rte-tb button');if(!b||!/^(table|insertUnorderedList|insertOrderedList)$/.test(b.dataset.rc||'')||!b.closest('[data-rte="th_doc"]'))return;th_eUnslot()},true);

/* 투데이에 들어가는 테마 기본 정보 종이 */
function th_paper(c){const can=A()&&edOn('theme');th_docCid=c.id;
  const raw=th_ovGet('d:'+c.id,c.themeDoc||''),doc=(can?th_eTail:th_tail)(th_blank(raw)?th_docInit(c):th_docFix(raw,c));
  const hd=`<div class="th-hd"><h2>테마 기본 정보</h2>${can?'<button type="button" class="th-ab" data-a="th_fill" data-k="doc" title="취합한 혜택 · 이벤트로 문서의 혜택 · 이벤트 행을 채워요">혜택 · 이벤트 불러오기</button>':visCtl('plan-theme')}${A()?edBtn('theme'):''}</div>`;
  return `<div class="th-paper">${th_inject(rte('th_doc',doc,{ro:!can,ph:'내용을 적어 주세요',min:can?220:0}),hd+(can?th_props(c):th_top(c)))}</div>`}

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
function th_put(cid,fn){return trk(new Promise(res=>{th_chain=th_chain.then(async()=>{let pr=null;
  try{const c=th_camp(cid),nx=c?fn(th_notes(c).map(n=>({...n}))):null;
    if(nx===true){res(true);return}if(!nx){res(false);return}
    const up={notes:nx.map(n=>({id:String(n.id),t:String(n.t||''),html:String(n.html||''),upd:+n.upd||0}))};if(th_repHas(c))up.report={mig:true};
    pr=W.upd('camps/'+cid,up);pr.then(res,()=>res(false))}catch(err){console.error(err);res(false);return}
  await Promise.all([Promise.race([pr,sleep(300)]),sleep(40)])}).catch(()=>{})}))}
const th_key=(cid,id)=>'th_n_'+cid+'_'+id;
function th_saveHtml(cid,id,html){html=th_eStrip(html);th_ovSet('h:'+cid+':'+id,html);return th_put(cid,l=>{const x=l.find(n=>n.id===id);if(!x)return null;if(x.html===html)return true;x.html=html;x.upd=Date.now();return l})}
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

VIEWS['plan-report']=()=>{const c=C();if(!c)return emptyCamp('메모');const staff=A()&&!S.ro,list=th_view(c),sel=list.find(n=>n.id===S.ui.th_note)||list[0]||null,can=staff&&!!sel&&edOn('note:'+sel.id),h0=head('메모',staff?`<button type="button" class="cal-add" data-a="th_new">${IC.plus}새 메모</button>`:'');
  if(sel)S.ui.th_note=sel.id;
  if(!list.length&&!staff)return h0+'<p class="empty">메모가 없어요</p>';
  const T=n=>th_ovGet('t:'+c.id+':'+n.id,n.t||''),H=n=>th_ovGet('h:'+c.id+':'+n.id,n.html||'');
  const items=list.map(n=>{const t=T(n),on=!!sel&&n.id===sel.id;
    return `<button type="button" class="th-ni${on?' on':''}" data-a="th_pick" data-id="${esc(n.id)}"${on?' aria-current="true"':''}><b${t?'':' class="e"'}>${esc(t||'새 메모')}</b><span>${n.upd?`<time>${esc(th_when(n.upd))}</time>`:''}${esc(th_first(H(n))||'내용 없음')}</span></button>`}).join('');
  const nav=`<nav class="th-nl" aria-label="메모 목록">${items}</nav>`;
  if(!sel)return h0+'<p class="empty">메모가 없어요</p>';
  const cid=c.id,id=sel.id,key=th_key(cid,id),t=T(sel);if(can)RTE[key]=html=>th_saveHtml(cid,id,html);
  const top=`<div class="th-nh${can?' gx':''}" data-cid="${esc(cid)}">${can?`<input class="th-ttl" data-th="title" data-id="${esc(id)}" value="${esc(t)}" placeholder="제목" aria-label="메모 제목" autocomplete="off" maxlength="80">`:`<h2 class="th-ttl">${esc(t||'제목 없음')}</h2>`}<div class="th-na">${can?'':`<button type="button" class="th-ab" data-a="th_copy" data-id="${esc(id)}">복사</button>`}${can?`<button type="button" class="th-ab" data-a="th_fill" data-k="note" data-id="${esc(id)}" title="취합한 혜택 · 이벤트로 '- 혜택:' · '- 이벤트:' 줄을 채워요">혜택 · 이벤트 불러오기</button><button type="button" class="th-ab r" data-a="th_del" data-id="${esc(id)}">삭제</button>`:''}${staff?edBtn('note:'+id):''}</div></div><p class="th-meta">${esc(th_when(sel.upd,1))}</p>`;
  return h0+`<div class="th-memo" data-thtb>${nav}<div class="th-paper">${th_inject(rte(key,th_tail(H(sel)),{ro:!can,ph:'내용을 적어 주세요',min:can?360:0}),top)}</div></div>`};
AFTER['plan-report']=()=>{th_after();
  const f=S.ui.th_focus;if(f){const i=document.querySelector('#app .th-ttl[data-id="'+th_cq(f)+'"]');if(i){delete S.ui.th_focus;i.focus()}}
  if(S.ui.th_jump){delete S.ui.th_jump;if(!DESK.matches){const p=$('#app .th-memo .th-paper');if(p)p.scrollIntoView({behavior:'smooth',block:'start'})}}};

/* ───────── 동작 ───────── */
Object.assign(ACT,{
  th_new:async()=>{if(!(await edEnd()))return;const c=C();if(!c||!A()||S.ro)return;const n={id:nid('n'),t:'',html:'',upd:Date.now()};th_newp={cid:c.id,n,at:Date.now()};S.ui.th_note=n.id;S.ui.th_focus=n.id;S.ui.ed='note:'+n.id;
    th_put(c.id,l=>[n,...l]).then(ok=>{if(!ok){if(th_newp&&th_newp.n.id===n.id)th_newp=null;sched()}});sched()},
  th_pick:async el=>{const id=el.dataset.id;if(S.ui.th_note===id||!(await edEnd()))return;S.ui.th_note=id;S.ui.th_jump=1;sched()},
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
window.addEventListener('resize',()=>{if(S.route==='today'||S.route==='plan-report')th_after()});
/* 창을 닫기 전에 기다리던 저장(기획전명 · 콘텐츠 ID · 기간 · 팀 · 메모 제목)을 바로 보냄 */
window.addEventListener('beforeunload',()=>{Object.keys(th_fn).forEach(th_now)});
