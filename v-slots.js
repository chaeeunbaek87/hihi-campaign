/* v-slots.js — 편성 신청 (route 'slots') · 광고 신청은 v-ad.js, DA · 브랜드검색은 v-da.js (화면 모양 .ad-* · .sl-* 는 같이 씀)
   신청할 곳은 늘 다섯 곳: 그리팅배너 · 전문관배너 · 배너+상품2열(1) · 아이콘키워드배너(하이라이트) · 샵메인 (2월에 여는 기획전부터 이름이 바뀌는 곳은 t2)
   위에서 하나를 고르면 왼쪽은 적는 칸, 오른쪽은 미리보기와 규격 · 오른쪽 위 '수정'을 누르면 그 자리에서 바로 적고 자동 저장, '완료'를 누르면 다시 보기
   적은 내용 = slots/{기획전 id}_sl_{gr|hall|bp|kw|shop} {camp, kind:'sl', ch, ti 타이틀(전문관명 · 키워드명), sb 서브타이틀, mo 더보기 문구, img 누끼컷 · KV 파일,
               url 링크 · code 랜딩 코드 (비워 두면 기획전의 콘텐츠 ID로), ok 신청 완료, okH 신청할 때의 내용(그 뒤에 바뀌었는지 비교), upd}
   늘 같은 값 = samp/_sl {who 편성 담당자, as 소재 담당자, how 신청 방법 (구좌마다), path 누끼컷 폴더} · 모든 기획전이 함께 씀 (사람 이름 · 서버 주소는 코드에 적지 않음 · GitHub은 누구나 볼 수 있음)
   신청 기한 = 진행 단계의 '편성 신청' · 메모 = camps.slotMemo */
css(`
/* 제목 아래 한 줄 · 신청 기한과 남은 구좌 */
.sl-t{display:flex;align-items:center;flex-wrap:wrap;gap:6px 24px;margin:0 0 20px;font-size:15.5px;font-weight:600;line-height:26px}
.sl-t>span{display:inline-flex;align-items:center;gap:8px;height:26px;white-space:nowrap}
.sl-t .dn{height:26px;padding:0 11px;border-radius:13px;background:var(--fill);font-size:14px;font-style:normal;font-weight:700;line-height:26px}
.sl-t .dn.r{background:light-dark(#FFE8EA,#3A1517);color:var(--red)}
.sl-st{display:inline-flex;align-items:center;justify-content:center;height:26px;padding:0 11px;border:0;border-radius:13px;background:var(--fill);color:var(--ink);font-size:13px;font-weight:600;white-space:nowrap}
.sl-st.k{background:var(--tint);color:var(--on)}.sl-st.r{background:light-dark(#FFE8EA,#3A1517);color:var(--red)}
/* 위 다섯 칸 · 이름이 길어도 잘리지 않게 그림과 상태 아래에 이름 */
.ad-t.sl-5{grid-template-columns:repeat(5,minmax(0,1fr))}
.ad-t.sl-5 button{grid-template-columns:minmax(0,1fr) auto;align-content:start;align-items:center;gap:12px 8px;min-height:0;padding:16px 16px 15px 18px}
.ad-t.sl-5 .i{width:38px;height:38px;border-radius:10px}
.ad-t.sl-5 .sl-st{grid-area:1/2}
.ad-t.sl-5 .x{grid-area:2/1/3/3;min-width:0}
.ad-t.sl-5 b{font-size:16.5px;line-height:23px;white-space:normal;word-break:keep-all;overflow-wrap:anywhere}
.ad-t.sl-5 small{margin-top:2px}
/* 짧은 문구 칸 · 오른쪽에 글자 수 / 담당자 두 칸 */
.sl-1{display:flex;align-items:center;gap:12px}
.sl-1 .th-in{flex:1;min-width:0}
.sl-1 .ad-c{flex:none;width:62px;margin:0;white-space:nowrap}
.sl-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 20px}
.sl-2 label{display:flex;align-items:center;gap:10px;min-width:0;font-size:14.5px;color:var(--ink2)}
.sl-2 label span{flex:none}
.sl-0{color:var(--ink3)}
.sl-x{line-height:36px}
/* 보기 · 한 칸씩 복사 */
.ad-f:not(.gx) .ad-r.c{grid-template-columns:var(--k,140px) minmax(0,1fr) auto}
.sl-cp{align-self:start;height:30px;margin:-2px -10px -2px 0;padding:0 10px;border:0;border-radius:8px;background:none;color:var(--ink2);font-size:14px;line-height:30px;white-space:nowrap}
.sl-cp:hover{background:var(--fill);color:var(--ink)}
.sl-nx{display:flex;justify-content:flex-end;padding:14px 0 10px;border-top:1px solid var(--ln)}
/* 오른쪽 미리보기 · 사이트에서 보이는 모양 (회색 자리는 다른 배너와 상품) */
.sl-v{container-type:inline-size;padding:16px;border-radius:16px;background:var(--pn);box-shadow:inset 0 0 0 1px var(--ln);overflow:hidden}
.sl-v i,.sl-v u{display:block;background:light-dark(#ECEEF1,#2E2E31)}
.sl-v u{height:8px;border-radius:4px}
.sl-v .e{font-style:normal;font-weight:500;opacity:.5}
.sl-kv{position:relative;display:grid;place-content:center;justify-items:center;gap:4px;border-radius:12px;background:light-dark(#DDE1E7,#3A3A3E);color:light-dark(#646A73,#A5A5AB);font-size:13px;line-height:18px;text-align:center;overflow:hidden}
.sl-kv svg{width:24px;height:24px}
.sl-ov{position:absolute;inset:auto 0 0;padding:52px 16px 16px;background:linear-gradient(transparent,rgba(0,0,0,.6));color:#fff;text-align:left;overflow-wrap:anywhere}
.sl-ov b,.sl-ov span{display:block}.sl-ov b{font-size:19px;font-weight:700;line-height:26px}.sl-ov span{font-size:14px;font-weight:400;line-height:20px}
.sl-ov .e{opacity:.75}
.sl-gr{display:grid;grid-template-columns:minmax(0,1fr) 30%;align-items:center;gap:8px;aspect-ratio:750/374;padding:0 4.5cqw;border-radius:12px;background:light-dark(#ECEEF1,#2C2C2F)}
.sl-gr b{display:block;font-size:max(14px,4.7cqw);font-weight:700;line-height:1.4;overflow-wrap:anywhere}
.sl-gr small{display:block;margin-top:2cqw;font-size:max(12px,3.3cqw);line-height:1.4;overflow-wrap:anywhere}
.sl-gr .sl-kv{aspect-ratio:1;border:1.5px dashed light-dark(#B9BFC8,#5A5A60);background:none}
.sl-ha{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 12px}
.sl-ha i{aspect-ratio:1;border-radius:50%}.sl-ha u{width:64%;margin:13px auto 0}
.sl-ha b{display:block;margin:8px -6px 0;font-size:13.5px;font-weight:600;line-height:18px;text-align:center;overflow-wrap:anywhere}
.sl-ha .on i{background:var(--tint)}
.sl-bp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-height:88cqw;overflow:hidden;-webkit-mask-image:linear-gradient(#000 78%,transparent);mask-image:linear-gradient(#000 78%,transparent)}
.sl-bp>div{display:grid;gap:10px;align-content:start}
.sl-bp .sl-kv{aspect-ratio:3/4}
.sl-bp .sl-ov{padding:40px 12px 12px}.sl-bp .sl-ov b{font-size:15.5px;line-height:21px}.sl-bp .sl-ov span{font-size:12.5px;line-height:17px}
.sl-pd i{aspect-ratio:1;border-radius:12px}.sl-pd u{width:46%;margin-top:12px}.sl-pd u+u{width:78%;margin-top:9px}
.sl-kw{display:grid;gap:10px}
.sl-kw p{display:flex;gap:10px;margin:0}
.sl-kw p>span{flex:none;display:flex;align-items:center;gap:9px;height:46px;padding:0 18px 0 6px;border-radius:23px;box-shadow:inset 0 0 0 1px var(--ln)}
.sl-kw i{width:34px;height:34px;border-radius:50%}.sl-kw u{width:68px}
.sl-kw p>.on{box-shadow:inset 0 0 0 1.5px var(--ink)}
.sl-kw .sl-kv{width:34px;height:34px;border-radius:50%}.sl-kw .sl-kv svg{width:18px;height:18px}
.sl-kw b{font-size:15px;font-weight:600;white-space:nowrap}
.sl-sh{width:78%;margin:0 auto;aspect-ratio:750/936}.sl-sh .sl-ov b{font-size:16px;line-height:23px}
/* 규격 */
.sl-sp{margin:18px 2px 0;font-size:14.5px;line-height:22px}
.sl-sp div{display:grid;grid-template-columns:76px minmax(0,1fr);gap:0 12px;padding:10px 0;border-top:1px solid var(--ln)}
.sl-sp div:first-child{border-top:0}
.sl-sp dt{color:var(--ink2)}.sl-sp dd{margin:0;overflow-wrap:anywhere;word-break:keep-all}
/* 메모 (편성 · 광고) */
.sl-m{margin-top:24px}
#app .sl-m .rte.ro .rte-ed{font-size:16px;line-height:1.7}
#app .sl-m .rte-ed{font-size:16px;line-height:1.7}
.sl-m .rte:not(.ro){margin-top:4px}
/* 서식 단추가 두 줄이 될 때 줄 끝에 막대만 남지 않게 */
@media (max-width:1599px){.sl-m .rs{display:none}}
@media (max-width:899px){
 .sl-t{margin:16px 0 14px}
 .ad-t.sl-5{display:block;margin-top:0;padding:4px 16px;border-radius:14px;background:var(--pn);box-shadow:inset 0 0 0 1px var(--ln)}
 .ad-t.sl-5 button{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:9px 0;border-radius:0;background:none;box-shadow:none;text-align:left}
 .ad-t.sl-5 button.on{box-shadow:none}.ad-t.sl-5 button+button{border-top:1px solid var(--ln)}
 .ad-t.sl-5 .i{flex:none;width:34px;height:34px}.ad-t.sl-5 .i svg{width:20px;height:20px}.ad-t.sl-5 .x{flex:1}.ad-t.sl-5 b{font-size:15.5px;line-height:21px}.ad-t.sl-5 .sl-st{flex:none}
 .sl-2{grid-template-columns:1fr}.ad-f .sl-1{flex-wrap:wrap;gap:4px 12px}.ad-f .sl-1 .th-in{flex:1 0 100%}
 .ad-f:not(.gx) .ad-r.c{display:grid;grid-template-columns:minmax(0,1fr) auto}.ad-r.c .sl-cp{grid-area:1/2}.ad-r.c .ad-v{grid-column:1/3}}
`);
const SL={ap:'편성 신청',md:'0091 마케팅',dir:'7. 플랫폼전략팀\\1.편성\\{연도}\\홈피드_그리팅배너'};
const SL_DOC='확정파일에 기입 · Teams 채널 › 더현대Hi 편성 › 편성 확정',SL_PIC='jpg · png · gif 700KB 이하',SL_MOV=SL_PIC+'<br>영상 mp4 · avi · mpeg 10MB 이하',SL_TX=['글자','이미지에 넣지 않고 타이틀로 따로 등록'],SL_LN=['링크','HUB의 링크 칸 옆 돋보기에서 콘텐츠를 찾아 고르면 자동 입력'],SL_LATE=['늦을 때','HUB 신청을 먼저 하고, 기타 요청사항에 ‘이미지/소재 0월 0일까지 추후 전달 예정’<br>HUB에 올린 뒤 팀즈 파트방에서 편성 담당자에게 알리기'];
/* 다섯 구좌 · t2 2월부터 이름 · f 적는 문구 [저장 이름, 보이는 말, 최대 글자 수] (첫 칸이 대표 문구) · img [이름, 필요한 것] · hub HUB에서 신청 · sp 규격 (더현대Hi 편성 가이드) */
const SLA={
  gr:{t:'그리팅배너',how:SL_DOC,ic:sv('<rect x="2.800" y="6" width="18.400" height="12" rx="2.200"/><path d="M6 10.300h5.500M6 13.700h3.500"/><circle cx="16.300" cy="12" r="2.300"/>'),
    f:[['ti','타이틀',12],['sb','서브타이틀',12],['mo','더보기 문구',18]],img:['누끼컷','배경이 없는 상품 컷'],
    sp:[['누끼컷','배경이 없는 상품 컷'],['배너','750×374 · 플랫폼전략팀이 만들어요'],['카피','플랫폼전략팀 검토 후 바뀔 수 있어요']]},
  hall:{t:'전문관배너',how:SL_DOC,ic:sv('<circle cx="5.800" cy="10" r="2.800"/><circle cx="12" cy="10" r="2.800"/><circle cx="18.200" cy="10" r="2.800"/><path d="M4.300 16.500h3M10.500 16.500h3M16.700 16.500h3"/>'),
    f:[['ti','전문관명',5]],code:1,sp:[]},
  bp:{t:'배너+상품2열(1)',t2:'배너+상품2열(1, 추천)',how:'HUB 신청',hub:1,ic:sv('<rect x="3.500" y="4" width="7.700" height="10.500" rx="1.800"/><rect x="3.500" y="17.500" width="7.700" height="2.500" rx="1.200"/><rect x="13.800" y="4" width="6.700" height="7" rx="1.800"/><rect x="13.800" y="13.500" width="6.700" height="6.500" rx="1.800"/>'),
    f:[['ti','전시 타이틀',11],['sb','서브타이틀',13]],img:['KV','750×1000 이미지나 영상'],
    sp:[['KV','750×1000 · 아래 25%는 어둡게'],['파일',SL_MOV],SL_TX,['상품','기획전 첫 번째 앵커에 5개 이상 (콘텐츠 관리 › 상품 관리 › 앵커)'],SL_LN,SL_LATE]},
  kw:{t:'아이콘키워드배너(하이라이트)',t2:'아이콘+키워드배너(1)',how:'HUB 신청',hub:1,ic:sv('<rect x="2.800" y="5" width="12.500" height="6" rx="3"/><rect x="2.800" y="13.500" width="18.400" height="6" rx="3"/><circle cx="5.900" cy="8" r=".6"/><circle cx="5.900" cy="16.500" r=".6"/>'),
    f:[['ti','키워드명',8]],img:['KV','70×70 아이콘'],
    sp:[['KV','70×70 아이콘'],['모양','원형으로 잘려서 가장자리 10%는 비우기'],['파일',SL_PIC],['키워드','짧게 적어도 알 수 있는 행사 (예: 일라일 시즌오프)'],SL_LN,SL_LATE]},
  shop:{t:'샵메인',how:'HUB 신청 · 메인 편성 관리(TIDP0701) › 전시매장 SHOP › 전시영역 샵메인배너',hub:1,ic:sv('<rect x="5.500" y="3" width="13" height="18" rx="2.200"/><path d="M8.500 14.500h7M8.500 17.500h4"/>'),
    f:[['ti','전시 타이틀',22],['sb','서브타이틀',26]],img:['KV','750×936 이미지나 영상'],
    sp:[['KV','750×936 · 세로형'],['파일',SL_MOV],SL_TX,SL_LN,SL_LATE]}};
const SL_K=Object.keys(SLA),sl_k=()=>SLA[S.ui.sl_k]?S.ui.sl_k:SL_K[0];
/* 2027년 2월에 여는 기획전부터 새 이름 */
const sl_feb=c=>String(c.open||'')>='2027-02-01',sl_nm=(k,c)=>sl_feb(c)&&SLA[k].t2||SLA[k].t;
const sl_nmH=t=>esc(t).replace('(','<wbr>(');

/* ───────── 불러오기 · 저장 (칸마다 자동 · 저장기는 core.js의 saver) ───────── */
const SL_FX='samp/_sl';let sl_fx=null,sl_on=false;
function sl_load(){if(sl_on||!S.db)return;sl_on=true;S.db.doc(SL_FX).onSnapshot(s=>{sl_fx=s&&s.exists?s.data():{};sched()},()=>{sl_fx=sl_fx||{};sched()})}
const sl_p=(k,cid)=>'slots/'+(cid||S.cid)+'_sl_'+k;
const sl_d=k=>{const p=sl_p(k);return SLV.get(p,S.slots.find(s=>'slots/'+s.id===p))};
const sl_f=()=>SLV.get(SL_FX,sl_fx);
/* 저장 중인 콘텐츠 ID까지 넣은 기획전 */
const sl_c=()=>{const c=C(),p='camps/'+c.id;return SLV.pd[p]||SLV.sv[p]?SLV.get(p,c):c};
/* 저장한 값이 돌아오기 전에 예전 글이 잠깐 보이지 않게 화면의 값도 바꿈 */
const SLV=saver(async(p,d)=>{if(/^camps\//.test(p)){if(!(await W.upd(p,d)))return false;const c=S.camps.find(x=>'camps/'+x.id===p);if(c)Object.assign(c,d);return true}
  const m=/^slots\/(.+)_sl_(\w+)$/.exec(p),o={...(m?{camp:m[1],kind:'sl',ch:m[2]}:{}),...d,upd:Date.now()};if(!(await W.upd(p,o)))return false;
  if(!m)sl_fx=mgo(sl_fx,o);else if(S.subId===m[1]){const id=p.slice(6),s=S.slots.find(x=>x.id===id);if(s)Object.assign(s,mgo(s,o));else S.slots.push({id,...clean(o)})}return true});
ED_END.push(async()=>S.ui.ed!=='slots'||SLV.all());

/* ───────── 늘 같은 값 · 자동으로 들어가는 값 ───────── */
const sl_step=c=>planOf(c).find(x=>cal_isTpl(x)&&stK(x)===SL.ap);
/* 이 기획전 → 최근 기획전 순서 */
const sl_cs=c=>[c,...S.camps.filter(x=>x.id!==c.id).sort((a,b)=>String(b.open||'').localeCompare(String(a.open||'')))];
/* 담당자 · 한 번 적으면 모든 기획전에 · 아직 안 적은 구좌에는 다른 구좌에 적은 이름을, 편성 담당자를 한 번도 안 적었으면 진행 단계 '편성 신청'의 담당자를 넣음 */
function sl_who(a,k){const m=sl_f()[a]||{},t=x=>String(m[x]||'').trim();if(m[k]!=null)return t(k);
  const h=!!SLA[k].hub,near=[...SL_K.filter(x=>!!SLA[x].hub===h),...SL_K].map(t).find(Boolean);
  return near||(a==='who'?sl_cs(C()).map(c=>evWho(sl_step(c)||{})).find(Boolean)||'':'')}
const sl_how=k=>{const h=(sl_f().how||{})[k];return h==null?SLA[k].how:String(h).trim()};
/* 누끼컷을 올리는 공유 폴더 · 서버 주소는 기획전의 '이미지 경로'에서 가져옴 · 연도는 기획전에 맞춰 바뀜 */
const sl_y=c=>String(c.open||tdy()).slice(0,4);
const sl_root=c=>sl_cs(c).map(x=>(/^\\\\[^\\]+\\[^\\]+/.exec(String(x.folder||'').trim())||[])[0]).find(Boolean)||'';
const sl_dir=c=>{const h=sl_root(c);return (h?h+'\\':'')+sl_yr(SL.dir,c)};
/* 경로의 {연도} ↔ 그 기획전의 연도 */
const sl_yr=(p,c)=>p.split('{연도}').join(sl_y(c)),sl_yr0=(p,c)=>p.split('\\').map(x=>x===sl_y(c)?'{연도}':x).join('\\');
const sl_path=c=>{const p=String(sl_f().path||'').trim();return p?sl_yr(p,c):sl_dir(c)};
/* 확정파일의 이미지 경로에 적을 글 · 폴더 + 파일 이름 (파일 이름이 아직이면 폴더까지, 경로까지 적었으면 그대로) */
const sl_full=(d,c)=>{const f=String(d.img||'').trim(),p=sl_path(c);return !f?p:/^(\\\\|[a-z]:|https?:)/i.test(f)||!p?f:p.replace(/\\+$/,'')+'\\'+f};
const sl_id=c=>String(c.contentId==null?'':c.contentId).trim();
/* 고객이 보는 주소 (미리보기 주소가 아님) */
const sl_u=(d,c)=>String(d.url||'').trim()||cidUrl(sl_id(c));
const sl_code=(d,c)=>String(d.code||'').trim()||sl_id(c);

/* ───────── 상태 · 신청할 내용 ───────── */
const sl_has=d=>!!String(d.ti||'').trim();
const sl_any=(k,d)=>[...SLA[k].f.map(x=>x[0]),'img','url','code'].some(f=>String(d[f]||'').trim());
const sl_sig=(k,d,c)=>pc_hash(JSON.stringify([...SLA[k].f.map(x=>x[0]),'img'].map(f=>String(d[f]||'').trim()).concat(SLA[k].code?sl_code(d,c):sl_u(d,c),SLA[k].hub?sl_id(c):'',c.open||'',c.close||'')));
/* '' 작성 전 · p 작성 중(대표 문구가 아직) · w 신청 전 · k 신청 완료 · r 신청한 뒤 바뀜 (말은 v-ad.js의 AD_ST) */
const sl_st=(k,d,c)=>!sl_has(d)?(sl_any(k,d)?'p':''):!d.ok?'w':d.okH&&d.okH!==sl_sig(k,d,c)?'r':'k';
const sl_left=()=>{const c=sl_c();return S.got.slots?SL_K.filter(k=>sl_st(k,sl_d(k),c)!=='k'):[]};
/* 신청할 때가 됐는데(3일 안 · 지남) 남은 구좌 · 투데이의 기한 */
function sl_ap(c){const x=sl_step(c),n=x&&!x.done?dd(evEnd(x)):null,left=n!=null&&n<=3?sl_left():[];return left.length?{x,left}:null}
/* 메뉴의 빨간 숫자 · 신청한 뒤 내용이 바뀐 구좌는 날짜와 상관없이 */
function sl_due(){const c=C();if(!c||!S.got.slots)return [];const a=sl_ap(c),k=sl_c();return a?a.left:SL_K.filter(x=>sl_st(x,sl_d(x),k)==='r')}
/* 칸의 값 · 복사할 때와 화면에 보여 줄 때 */
const sl_v=(k,f,d,c)=>f==='url'?sl_u(d,c):f==='code'?sl_code(d,c):f==='cid'?sl_id(c):f==='md'?SL.md:f==='path'?sl_path(c):f==='img'&&k==='gr'?sl_full(d,c):String(d[f]||'').trim();
/* 복사할 순서대로 [이름, 저장 이름] */
const sl_rows=k=>{const K=SLA[k];return [...K.f.map(x=>[x[1],x[0]]),...(K.code?[['랜딩 코드','code']]:K.hub?[[K.img[0],'img'],['MD','md'],['콘텐츠 ID','cid'],['연결 URL','url']]:[['랜딩 URL','url'],['누끼컷 경로','img']])]};
const sl_txt=(k,d,c)=>sl_rows(k).map(([l,f])=>l+': '+(sl_v(k,f,d,c)||'-')).join('\n');
const sl_cnt=(k,f,d)=>{const x=SLA[k].f.find(y=>y[0]===f),n=ad_len(d[f]);return `<span${n>x[2]?' class="r"':''}>${n} / ${x[2]}자</span>`};
const sl_ov=(k,d)=>SLA[k].f.filter(x=>ad_len(d[x[0]])>x[2]).map(x=>`${x[1]} ${ad_len(d[x[0]])}자 (최대 ${x[2]}자)`);

/* ───────── 화면 ───────── */
function sl_pv(k,d){const K=SLA[k],x=f=>{const v=String(d[f]||'').trim();return v?esc(v):`<em class="e">${K.f.find(y=>y[0]===f)[1]}</em>`},kv=t=>AD_PIC+(t?`<span>${t}</span>`:'');
  const ov=`<div class="sl-ov"><b>${x('ti')}</b>${K.f[1]?`<span>${x('sb')}</span>`:''}</div>`,pd='<div class="sl-pd"><i></i><u></u><u></u></div>',ch='<span><i></i><u></u></span>';
  return k==='gr'?`<div class="sl-gr"><div><b>${x('ti')}</b><b>${x('sb')}</b><small>${x('mo')} ›</small></div><div class="sl-kv">${kv('누끼컷')}</div></div>`:
    k==='hall'?`<div class="sl-ha"><div class="on"><i></i><b>${x('ti')}</b></div>${'<div><i></i><u></u></div>'.repeat(4)}</div>`:
    k==='bp'?`<div class="sl-bp"><div><div class="sl-kv">${kv('KV 750×1000')}${ov}</div>${pd}</div><div>${pd}${pd}</div></div>`:
    k==='kw'?`<div class="sl-kw"><p><span class="on"><span class="sl-kv">${kv()}</span><b>${x('ti')}</b></span>${ch+ch}</p><p>${ch+ch+ch}</p></div>`:
    `<div class="sl-kv sl-sh">${kv('KV 750×936')}${ov}</div>`}
const sl_right=(k,d)=>`<div class="ad-h"><h2>미리보기</h2></div><div class="ad-l" tabindex="0" aria-label="미리보기와 규격"><div><div class="sl-v" aria-hidden="true">${sl_pv(k,d)}</div>${SLA[k].sp.length?`<dl class="sl-sp">${SLA[k].sp.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`:''}</div></div>`;
function sl_form(k,ed,staff){const c=sl_c(),d=sl_d(k),K=SLA[k],st=sl_st(k,d,c),has=sl_has(d),id=sl_id(c),who=sl_who('who',k),as=K.img?sl_who('as',k):'',how=sl_how(k);
  const r=(l,v,s,f)=>`<div class="ad-r${f?' c':''}"><div class="ad-k">${l}${s?`<small>${s}</small>`:''}</div><div class="ad-v">${v}</div>${f?`<button type="button" class="sl-cp" data-a="slCp" data-f="${f}" data-l="${l}" aria-label="${l} 복사">복사</button>`:''}</div>`;
  let h=`<div class="ad-h"><h2>${sl_nmH(sl_nm(k,c))}</h2>${!staff?'':has||ed?`<button type="button" class="co-mb${st==='k'?'':' k'}" data-a="slCopy"${has?'':' hidden'}>내용 복사</button><button type="button" class="co-mb${st==='k'?' k':''}" data-a="slOk" aria-pressed="${st==='k'}"${has?'':' hidden'}>${ad_okT(st)}</button>`:'<button type="button" class="co-mb k" data-a="slGo">작성하기</button>'}</div>`;
  if(st==='r'&&staff)h+=`<p class="ad-w">신청한 뒤 내용이나 기간이 바뀌었어요. ${K.hub?'HUB에 신청한 내용':'확정파일'}도 고쳐 주세요.</p>`;
  if(ed){const all='모든 기획전 공통';
    const i=(a,v,ph,x)=>`<input class="th-in" ${a} value="${esc(v||'')}" placeholder="${esc(ph)}" aria-label="${esc(x||ph)}" autocomplete="off" spellcheck="false">`;
    const g=(a,v,ph,x)=>`<textarea class="ad-ta u" rows="1" ${a} placeholder="${esc(ph)}" aria-label="${esc(x||ph)}" autocomplete="off" spellcheck="false">${esc(v||'')}</textarea>`;
    /* 콘텐츠 ID가 아직 없는 기획전: 여기서 적으면 기획전에 저장되어 다섯 곳의 링크가 모두 채워짐 (이번에 수정하는 동안은 계속 고칠 수 있게) */
    if(!id)S.ui.sl_cm=c.id;const cm=S.ui.sl_cm===c.id,idR=r('콘텐츠 ID',i('data-sk="contentId" inputmode="numeric"',id,'예: 100000269','콘텐츠 ID'),'이 기획전 공통');
    h+=r('담당자',K.img?`<div class="sl-2"><label><span>편성</span>${i('data-sc="who"',who,'이름','편성 담당자')}</label><label><span>소재</span>${i('data-sc="as"',as,'이름','소재 담당자')}</label></div>`:`<div class="sl-1">${i('data-sc="who"',who,'이름','편성 담당자')}</div>`,all)+r('신청 방법',g('data-sc="how"',how,'신청 방법'),all)+
      K.f.map(x=>r(x[1],`<div class="sl-1">${i(`data-sf="${x[0]}"`,d[x[0]],x[1])}<span class="ad-c" data-slc="${x[0]}">${sl_cnt(k,x[0],d)}</span></div>`)).join('');
    if(K.code)h+=(cm?idR:'')+r('랜딩 코드',`<div class="sl-1">${i('data-sf="code"',sl_code(d,c),'랜딩 코드')}</div>`);
    else if(K.hub)h+=r('KV',g('data-sf="img"',d.img,'파일 이름이나 경로','KV'))+r('MD',`<div class="sl-x">${SL.md}</div>`)+(cm?idR:r('콘텐츠 ID',`<div class="sl-x">${esc(id)}</div>`))+r('연결 URL',g('data-sf="url"',sl_u(d,c),'https://','연결 URL'));
    else h+=(cm?idR:'')+r('랜딩 URL',g('data-sf="url"',sl_u(d,c),'https://','랜딩 URL'))+r('누끼컷',g('data-sf="img"',d.img,'파일 이름','누끼컷 파일 이름'))+r('누끼컷 경로',g('data-sc="path"',sl_path(c),'누끼컷을 올리는 폴더','누끼컷 경로'),all);
    const nx=SL_K[SL_K.indexOf(k)+1];
    return h+(nx?`<div class="sl-nx"><button type="button" class="co-mb" data-a="slK" data-k="${nx}">다음: ${esc(sl_nm(nx,c))}</button></div>`:'')}
  const no=t=>`<span class="sl-0">${t}</span>`,u=sl_u(d,c),t=(l,f,z,s)=>{const v=String(d[f]||'').trim();return r(l,v?esc(v)+(s||''):no(z),'',v?f:'')};
  h+=(who||as?r('담당자',as?[who&&'편성 '+who,'소재 '+as].filter(Boolean).map(esc).join(' · '):esc(who)):'')+(how?r('신청 방법',esc(how)):'')+(K.t2&&!sl_feb(c)?r('2월부터 이름',esc(K.t2)):'');
  h+=K.f.map(x=>t(x[1],x[0],x[2]+'자 이내',ad_len(d[x[0]])>x[2]?`<div class="ad-c" style="margin:4px 0 0">${sl_cnt(k,x[0],d)}</div>`:'')).join('');
  const U=l=>r(l,u?ad_ln(u):no('콘텐츠 ID를 적으면 자동으로 들어가요'),'',u?'url':'');
  if(K.code){const v=sl_code(d,c);return h+r('랜딩 코드',v?esc(v):no('콘텐츠 ID를 적으면 자동으로 들어가요'),'',v?'code':'')}
  return h+(K.hub?t('KV','img',K.img[1])+r('MD',SL.md,'','md')+r('콘텐츠 ID',id?esc(id):no('아직 없어요'),'',id?'cid':'')+U('연결 URL'):U('랜딩 URL')+t('누끼컷','img',K.img[1])+r('누끼컷 경로',esc(sl_path(c)),'','path'))}
/* 아래 메모 칸 (편성 · 광고 공용) · k 편집기 이름 · mk camps에 저장하는 이름 */
function sl_memo(k,mk,ed,staff){const c=C(),cid=c.id,o='m:'+cid+mk,rk=k+'_'+cid,mm=th_ovGet(o,c[mk]||'');
  if(ed)RTE[rk]=html=>{html=th_eStrip(html);const m=th_mg(rk,html,(th_camp(cid)||{})[mk]||'');th_ovSet(o,html);const p=W.upd('camps/'+cid,{[mk]:m.out});p.then(m.end,()=>m.end(false));return th_ovEnd(o,html,p)};
  return ed||!th_blank(mm)?`<div class="pn sl-m">${sh('메모','',1)}${rte(rk,mm,{ro:!ed,ph:'메모를 적어 주세요',min:ed?140:0,bad:th_bad('m:'+cid+mk)})}</div>`:staff?`<div class="pn sl-m">${sh('메모','',1)}<p class="note" style="margin:0">적어 둔 메모가 없어요</p></div>`:''}
/* 다섯 곳을 모두 신청하면 진행 단계의 '편성 신청'도 완료로 · 두 사람이 거의 함께 마지막 구좌를 눌러도 (방금 신청 완료를 누른 사람의 화면에서만) */
async function sl_fin(){const c=C(),x=c&&sl_step(c);if(!x||S.ui.sl_ok!==c.id||!S.got.slots||sl_left().length)return false;delete S.ui.sl_ok;if(x.done)return true;await sl_mark(c,x,true);return true}
const sl_mark=(c,x,v)=>{const pl=planOf(c).map(y=>({...y}));pl.find(y=>y.id===x.id).done=v;return savePlan(c,pl)};
VIEWS.slots=()=>{sl_load();const staff=A()&&!S.ro,ed=staff&&edOn('slots'),k=sl_k();if(!ed)S.ui.sl_cm=null;
  let h=head('편성',staff?(ed||/못/.test(SV)&&SLV.busy()?svHTML():'')+edBtn('slots'):'');
  if(!S.got.slots||!sl_fx)return h+'<p class="empty">불러오는 중이에요</p>';
  const c=sl_c(),x=sl_step(c),L=sl_left().length,n=x&&!x.done?dd(evEnd(x)):null;
  h+=`<div class="sl-t">${!L?'<span>다섯 곳 모두 신청했어요</span>':(n!=null?`<span>${esc(x.n)} ${esc(md(evEnd(x)))}<em class="dn${n<=3?' r':''}">${dlabel(n)}</em></span>`:'')+`<span>남은 구좌 ${L}곳</span>`}</div>`;
  h+=`<div class="ad-t sl-5" role="tablist" aria-label="편성 구좌">${SL_K.map(j=>{const d=sl_d(j),[l,y]=AD_ST[sl_st(j,d,c)],m=String(d.ti||'').trim();return `<button type="button" role="tab" class="${j===k?'on':''}" aria-selected="${j===k}" data-a="slK" data-k="${j}"><span class="i">${SLA[j].ic}</span><span class="x"><b>${sl_nmH(sl_nm(j,c))}</b>${m?`<small>${esc(m)}</small>`:''}</span><span class="sl-st${y}">${l}</span></button>`}).join('')}</div>`;
  return h+`<div class="ad-g"><div class="ad-m"><section class="pn ad-f${ed?' gx':''}" data-sl="${k}">${sl_form(k,ed,staff)}</section>${sl_memo('sl_slot','slotMemo',ed,staff)}</div><section class="ad-x">${sl_right(k,sl_d(k))}</section></div>`};
AFTER.slots=()=>{th_after();document.querySelectorAll('.ad-f textarea').forEach(taFit);ad_stick([S.cid,'sl',sl_k()].join());if(S.ui.sl_ok)sl_fin();
  /* sl_fc 1 첫 빈 칸에 커서 · 2 자리만 맞춤 (휴대폰에서 자판이 바로 올라오지 않게) */
  const fc=S.ui.sl_fc,f=fc&&$('.ad-f.gx');if(!f)return;delete S.ui.sl_fc;const xs=[...f.querySelectorAll('[data-sf]')],i=xs.find(e=>!e.value.trim())||xs[0];if(!i)return;if(fc===1)i.focus({preventScroll:true});
  /* 고른 양식의 처음이 위쪽 제목 줄에 가리지 않게 */
  const lt=$('#app .lt'),y=f.getBoundingClientRect().top-Math.max(0,lt?lt.getBoundingClientRect().bottom:0)-16;if(y<0)window.scrollBy(0,y);else if(fc===1&&i.getBoundingClientRect().bottom>innerHeight-20)i.scrollIntoView({block:'center'})};
/* 쓰는 동안: 글자 수 · 미리보기를 바로 바꿈 (화면은 커서가 빠질 때 다시 그림) */
function sl_live(k){const d=sl_d(k),has=sl_has(d);ad_okL(sl_st(k,d,sl_c()),k,'slOk','slCopy');document.querySelectorAll('.ad-f [data-a=slCopy],.ad-f [data-a=slOk]').forEach(b=>{b.hidden=!has});document.querySelectorAll('.ad-f [data-slc]').forEach(e=>{e.innerHTML=sl_cnt(k,e.dataset.slc,d)});const v=$('.sl-v');if(v)v.innerHTML=sl_pv(k,d)}
document.addEventListener('input',e=>{const t=e.target,f=t&&t.closest&&t.closest('.ad-f.gx[data-sl]');if(!f)return;const k=f.dataset.sl,p=sl_p(k),D=t.dataset,c=sl_c();
  if(D.sf){const u=D.sf==='url',v=ln1(t.value,u),own=u?cidUrl(sl_id(c)):D.sf==='code'?sl_id(c):'';SLV.put(p,{[D.sf]:own&&v.trim()===own?'':v})}
  else if(D.sc==='path'){const v=ln1(t.value,1).trim();SLV.put(SL_FX,{path:v===sl_dir(c)?'':sl_yr0(v,c)})}
  else if(D.sc)SLV.put(SL_FX,{[D.sc]:{[k]:ln1(t.value)}});
  else if(D.sk){/* 숫자만 · 콘텐츠 주소나 번호가 든 글을 붙여 넣으면 번호만 뽑음 */let v=t.value;if(/\D/.test(v)){v=(/contents\/(\d+)/.exec(v)||[])[1]||(v.match(/\d{8,}/g)||[]).sort((a,b)=>b.length-a.length)[0]||v.replace(/\D/g,'');t.value=v}
    SLV.put('camps/'+c.id,{contentId:v});const n=sl_c(),d=sl_d(k);f.querySelectorAll('[data-sf=url],[data-sf=code]').forEach(x=>{fillEl(x,sl_v(k,x.dataset.sf,d,n));if(x.tagName==='TEXTAREA')taFit(x)})}
  else return;
  if(t.tagName==='TEXTAREA')taFit(t);sl_live(k)});
document.addEventListener('focusout',e=>{const t=e.target,f=t&&t.closest&&t.closest('.ad-f.gx[data-sl]');if(!f)return;SLV.all();if(isAway(t))return;
  /* 링크 · 랜딩 코드를 지우면 기본값으로 돌아간 것을 바로 보여 줌 */
  const k=f.dataset.sl,x=t.dataset.sf;if(/^(url|code)$/.test(x||'')&&!t.value.trim())fillEl(t,sl_v(k,x,sl_d(k),sl_c()))});
/* 다른 칸에 커서가 있는 동안 다른 사람이 고친 칸을 바로 보여 줌 (내가 적는 중인 칸은 그대로) */
FRESH.push(()=>{const f=document.querySelector('#app .ad-f.gx[data-sl]');if(!f||S.route!=='slots'||!S.got.slots||!sl_fx)return;const k=f.dataset.sl,p=sl_p(k),d=sl_d(k),c=sl_c(),me=document.activeElement;
  f.querySelectorAll('[data-sf],[data-sc],[data-sk]').forEach(el=>{const {sf,sc,sk}=el.dataset;
    if(sf){const v=String(d[sf]||''),au=/^(url|code)$/.test(sf)&&!v.trim();if(!SLV.has(p,sf)&&!(au&&el===me))fillEl(el,au?sl_v(k,sf,d,c):v)}
    else if(el!==me&&!SLV.has(sk?'camps/'+c.id:SL_FX,sc||sk))fillEl(el,sk?sl_id(c):sc==='how'?sl_how(k):sc==='path'?sl_path(c):sl_who(sc,k))});
  sl_live(k)});
/* 마지막 칸에서 Enter: 다음 구좌로 (그 앞 칸들은 v-ad.js가 다음 칸으로) */
document.addEventListener('keydown',e=>{const t=e.target,f=t&&t.closest&&t.closest('.ad-f.gx[data-sl]');if(e.key!=='Enter'||e.isComposing||e.keyCode===229||!f||t.tagName!=='INPUT'&&!t.matches('.ad-ta.u'))return;
  const xs=[...f.querySelectorAll('input,textarea')],nx=SL_K[SL_K.indexOf(f.dataset.sl)+1];if(xs[xs.length-1]===t&&nx){S.ui.sl_k=nx;S.ui.sl_fc=1;sched()}});
Object.assign(ACT,{
  slK:el=>{const k=el.dataset.k;if(!SLA[k]||k===sl_k())return;db1();S.ui.sl_k=k;if(S.ui.ed==='slots')S.ui.sl_fc=DESK.matches?1:2;sched()},
  slGo:async()=>{if(!A()||S.ro||!(await edEnd()))return;SV='';S.ui.ed='slots';S.ui.sl_fc=1;sched()},
  slCopy:()=>{const k=sl_k(),c=sl_c(),d=sl_d(k),o=sl_ov(k,d);copy(`[${sl_nm(k,c)}] ${c.name} (${mdS(c.open)} - ${mdS(c.close)})\n\n`+sl_txt(k,d,c),o.length?'복사했어요. 글자 수가 넘었어요: '+o.join(' · '):'내용을 복사했어요')},
  slCp:el=>{const k=sl_k();copy(sl_v(k,el.dataset.f,sl_d(k),sl_c()),'복사했어요 · '+el.dataset.l)},
  slOk:async()=>{if(!A()||S.ro)return;const k=sl_k(),c=sl_c(),d=sl_d(k),p=sl_p(k),on=sl_st(k,d,c)!=='k';if(!sl_has(d))return;
    if(await SLV.put(p,{ok:on,okH:on?sl_sig(k,d,c):'',okAt:on?Date.now():0},1)){const here=S.cid===c.id,n=here?sl_left().length:5,x=here?sl_step(C()):null;
      /* 다섯 곳을 다 신청해 둔 상태에서 하나를 취소하면 진행 단계도 다시 되돌림 (신청 후 바뀐 곳도 신청한 것으로 셈) */
      if(on)S.ui.sl_ok=c.id;else delete S.ui.sl_ok;if(on)await sl_fin();else if(x&&x.done&&SL_K.every(j=>j===k||sl_d(j).ok))await sl_mark(C(),x,false);
      toast(on&&!n?'다섯 곳 모두 신청했어요':sl_nm(k,c)+(on?' 신청 완료':' 신청 완료를 취소했어요'))}
    /* 저장하지 못했으면 완료된 것처럼 보이지 않게 */
    else{const q=SLV.pd[p];if(q){['ok','okH','okAt'].forEach(f=>delete q[f]);if(!Object.keys(q).length)SLV.drop(p)}}
    sched()}});

/* ───────── 예전 구좌 표 정리 (관리자 · 담당자가 기획전을 열 때) ─────────
   줄마다 자유롭게 적던 표에서 다섯 구좌로 바뀜 · 예시로 넣어 둔 채 한 번도 안 고친 줄과 빈 줄은 지우고, 직접 적은 줄은 글을 편성 메모에 옮긴 다음 지움 */
const SL_OLD=['ch','place','when','to','due','copy','asset','ato','adue','memo'],SL_EX='예시 구좌예요. 실제 신청처와 기한으로 고쳐 주세요.';
const sl_did={};
function sl_auto(id){if(S.role==='md'||S.ro||!S.db||sl_did[id]||!S.camps.some(x=>x.id===id)||!S.slots.some(s=>!s.kind))return;sl_did[id]=1;sl_old(id).catch(e=>{console.error(e);/* 권한이 없으면 되풀이하지 않음 */if((e&&e.code)!=='invalid_argument')delete sl_did[id]})}
async function sl_old(id){const doc=p=>S.db.doc(p),xs=(await S.db.collection('slots').where('camp','==',id).get()).docs.map(d=>({id:d.id,...d.data()})).filter(s=>!s.kind).sort((a,b)=>(a.ord||0)-(b.ord||0)),memo=[];
  for(const s of xs){if(s.memo===SL_EX&&s.upd===1765700000000)continue;
    /* 구좌 칸에 "이건 메모"라고 적어 둔 줄은 그 말만 빼고 */
    const t=SL_OLD.filter(k=>!(k==='ch'&&/메모/.test(String(s.ch||''))&&/구좌\s*추가가?\s*아니/.test(String(s.ch||'')))&&!(k==='memo'&&s.memo===SL_EX)).map(k=>/due$/.test(k)&&pd(s[k])?mdS(s[k]):String(s[k]||'').trim()).filter(Boolean);
    if(t.length)memo.push(esc(t.join(' · ')))}
  if(memo.length){const c=S.camps.find(x=>x.id===id)||{},add=memo.filter(t=>!String(c.slotMemo||'').includes(t));if(add.length)await doc('camps/'+id).update({slotMemo:(c.slotMemo||'')+add.map(t=>'<p>'+t+'</p>').join('')})}
  for(const s of xs)await doc('slots/'+s.id).delete()}
