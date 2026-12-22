/* v-collect.js — 취합 (상품 · 혜택 · 라이브 · 이벤트 · 내 항목) · 검색
   관리자 · 담당자: 취합을 받는 쪽 — 전체를 실시간으로 보고 세팅 완료 표시 · 표 복사 · 엑셀 가져오기 · 잠금(관리자만)
   모든 표는 처음에 보기 상태 · '작성' / '수정'을 눌러야 입력칸이 열리고 '완료'를 누르면 저장 후 보기로 돌아옴
   MD: 모듈 표에 입력 (엑셀 붙여넣기 · Enter 아래 · Tab 오른쪽) → 저장 한 번. 팀 · 이름은 처음 한 번만 물어봄
   입력 중인 값은 S.ui.co_draft['모듈id|탭'] = {e:{행id:{칸:값}}, n:[새 행], open} 에 보관해 다시 그려도 유지 */
css(`
/* 제작 정보 */
/* 넓은 화면은 제작 정보와 숫자를 한 줄에 */
.co-tp{display:grid;gap:12px;margin:0 0 16px}
@media (min-width:1700px){.co-tp{grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:16px}}
.co-info{display:grid;grid-template-columns:auto auto minmax(0,1fr);border:1px solid var(--ln);border-radius:14px;background:var(--pn)}
.co-info>div{display:flex;flex-direction:column;justify-content:center;gap:3px;min-width:0;padding:11px 18px}
.co-info>div+div{border-left:1px solid var(--ln)}
.co-info .k{font-size:12.5px;font-weight:600;line-height:17px;color:var(--ink2)}
.co-info .v{display:flex;align-items:center;gap:6px;min-width:0;min-height:32px;font-size:14.5px}
.co-info .v .ed-i{margin:0 -6px 0 0}
.co-info .v .ed-b{height:30px}
.co-info .v small{flex:none;font-size:12.5px;color:var(--ink2)}
.co-v{display:inline-flex;align-items:center;gap:5px;min-width:0;max-width:100%;padding:0;border:0;background:none;color:var(--ink);font-weight:600;text-align:left}
.co-v span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.co-v .chev{flex:none;width:7px;height:12px}
button.co-v:hover span{text-decoration:underline}
.co-none{color:var(--ink3);font-weight:500}
.co-num{font-size:16px;font-weight:700;letter-spacing:0;font-variant-numeric:tabular-nums}
.co-cid{width:136px;height:30px;padding:0 10px;border:1px solid var(--ln);border-radius:8px;background:var(--pn);font-size:14px;font-weight:600;letter-spacing:0;font-variant-numeric:tabular-nums;outline:none}
.co-cid:focus{border-color:var(--tint);box-shadow:0 0 0 3px light-dark(rgba(0,0,0,.07),rgba(255,255,255,.14))}
.co-url{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:light-dark(#0066CC,#4DA3FF);font-size:14px;text-decoration:none}
.co-url:hover{text-decoration:underline}
.co-mb{flex:none;display:inline-flex;align-items:center;height:28px;padding:0 12px;border:1px solid var(--ln);border-radius:14px;background:var(--pn);color:var(--ink);font-size:12.5px;font-weight:600;line-height:1;white-space:nowrap;text-decoration:none;cursor:pointer}
.co-mb:hover{background:var(--hover)}
.co-mb.k{border-color:var(--tint);background:var(--tint);color:var(--on)}
/* 요약 */
.co-st{display:flex;border:1px solid var(--ln);border-radius:14px;background:var(--pn);overflow:hidden}
.co-st>*{flex:1 1 auto;min-width:0;padding:11px 16px;border:0;background:none;color:inherit;font:inherit;text-align:left}
.co-st>*+*{border-left:1px solid var(--ln)}
.co-st>button:hover{background:var(--hover)}
.co-st small{display:block;font-size:12.5px;line-height:17px;font-weight:600;white-space:nowrap;color:var(--ink2)}
.co-st b{display:block;margin-top:3px;font-size:22px;line-height:32px;font-weight:700;letter-spacing:-.4px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.co-st .r b{color:var(--red)}
.co-st.w{max-width:560px;margin:0 0 4px}
.co-dr{display:flex;align-items:center;gap:12px}
.co-nt{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;margin:0 0 16px;padding:10px 14px;border:1px solid light-dark(#CFE9EA,#24494A);border-radius:10px;background:light-dark(#F1FAFA,#122526)}
.co-nt p{margin:0;font-size:14.5px;line-height:21px;white-space:pre-line;overflow-wrap:anywhere}
.co-nt small{font-size:12px;color:var(--ink2);white-space:nowrap}
/* 모듈 목록 */
.co-mtw{overflow-x:auto}
.rt.co-mt td{padding-top:8px;padding-bottom:8px;vertical-align:middle}
.rt.co-mt td b{font-size:14.5px}
.co-mt td small.co-k{display:block;margin-top:1px;font-size:12.5px;color:var(--ink2)}
.rt.co-mt td.st{white-space:normal}
.rt.co-mt td.st .bd{margin:2px 4px 2px 0}
.co-code{font:12px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:0;color:var(--ink);overflow-wrap:anywhere}
.co-tks{display:flex;flex-wrap:wrap;gap:3px 4px}
.co-tk{display:inline-flex;align-items:center;gap:4px;height:23px;padding:0 8px;border-radius:6px;background:var(--fill);color:var(--ink2);font-size:12.5px;white-space:nowrap}
.co-tk b{color:var(--ink);font-weight:700;font-variant-numeric:tabular-nums}
.co-tk.lo{background:color-mix(in srgb,var(--red) 8%,transparent)}
.co-tk.lo b{color:var(--red)}
.co-cnt{color:var(--ink2);white-space:nowrap;font-variant-numeric:tabular-nums}
.co-cnt b{color:var(--ink);font-size:16px}
.bd.co-bdd{background:light-dark(#FFF3D6,#3A2C10);color:light-dark(#8A5300,#FFC266)}
.co-asks{border:1px solid var(--ln);border-radius:12px;background:var(--pn)}
.co-ask{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 14px}
.co-ask+.co-ask{border-top:1px solid var(--ln)}
.co-ai{display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:var(--aqua);color:#08393B}
.co-ai svg{width:14px;height:14px}
.co-ask b{display:block;font-size:14.5px;font-weight:600}
.co-ask small{display:block;margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;color:var(--ink2)}
/* 모듈 상세 */
.co-crumb{display:inline-flex;align-items:center;gap:1px;height:20px;margin:0 8px 0 -5px;padding:0 6px 0 2px;border:0;border-radius:6px;background:none;color:var(--ink);font-size:12.5px;font-weight:600;vertical-align:-1px}
.co-crumb:hover{background:var(--hover)}
.co-crumb svg{width:13px;height:13px}
.co-ey{color:var(--ink2)}
.co-pn{display:inline-flex;gap:4px}
.co-nv{display:grid;place-items:center;width:30px;height:30px;padding:0;border:1px solid var(--ln);border-radius:50%;background:var(--pn);color:var(--ink)}
.co-nv:hover:not(:disabled){background:var(--hover)}
.co-nv:disabled{opacity:.35;cursor:default}
.co-nv svg{width:14px;height:14px}
.co-lock{margin:0 0 12px;padding:10px 14px;border-radius:10px;background:color-mix(in srgb,var(--red) 7%,var(--pn));color:var(--red);font-size:13px;font-weight:600}
@media (min-width:900px){.mdetail.co-md{grid-template-columns:minmax(0,1fr) 290px}}
/* 오른쪽 칸: 위에 붙는 페이지 머리 아래로 · 길면 칸 안에서 스크롤 */
@media (min-width:1280px){.mdetail.co-md>.maside{top:88px;max-height:calc(var(--vh) - 104px);overflow-y:auto;overscroll-behavior:contain}}
.co-main{min-width:0}
.co-chips .chip i.lo{color:var(--red);opacity:1;font-weight:700}
.co-nsv{margin-left:6px;font-style:normal;font-size:12px;font-weight:600;color:light-dark(#8A5300,#FFC266)}
.co-ti{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:14px 0 0;font-size:13.5px}
.co-ti b{font-weight:700}
.co-hint{margin-left:8px;font-size:12.5px;color:var(--ink2)}
.co-tn{flex:none;color:var(--ink2);font-variant-numeric:tabular-nums}
.co-tn b{color:var(--ink);font-size:18px}
.co-tn b.r{color:var(--red)}
/* 입력 표 */
.co-gs{margin-top:10px}
.co-gt{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;min-height:32px;margin:12px 0 10px}
.co-gl,.co-gr{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.co-me{font-size:13px;color:var(--ink2)}
.co-me b{color:var(--ink);font-weight:600}
.co-me .lk{padding:0;font-size:13px!important}
.co-add{display:inline-flex;align-items:center;gap:4px;font-weight:600}
.co-add svg{width:14px;height:14px}
.warn.co-warn{margin:0 0 8px}
.co-gw{position:relative;overflow:auto;max-height:max(360px,calc(var(--vh) - 250px));border:1px solid var(--ln);border-radius:10px;background:var(--pn);overscroll-behavior-x:contain}
.co-grid{min-width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;font-size:14px;line-height:1.35}
.co-grid th{position:sticky;top:0;z-index:2;height:36px;padding:0 10px;border-bottom:1px solid var(--ln);border-right:1px solid var(--ln);background:var(--th);color:var(--ink2);font-size:12.5px;font-weight:600;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.co-grid td{position:relative;height:36px;padding:0;border-bottom:1px solid var(--ln);border-right:1px solid var(--ln);background:var(--pn);vertical-align:middle}
.co-grid th:last-child,.co-grid td:last-child{border-right:0}
.co-grid .n{position:sticky;left:0;z-index:1;text-align:center;color:var(--ink2);font-size:12.5px;font-variant-numeric:tabular-nums}
.co-grid th.n{z-index:3}
.co-grid .ac{position:sticky;right:0;z-index:1;border-left:1px solid var(--ln);text-align:center;white-space:nowrap}
.co-grid th.ac{z-index:3}
.co-grid input,.co-grid select{display:block;width:100%;height:35px;margin:0;padding:0 10px;border:0;border-radius:0;background:transparent;color:var(--ink);font-size:14px;outline:none}
.co-grid select{appearance:none;-webkit-appearance:none;padding-right:20px;cursor:pointer;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%238E8E93' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat right 7px center/9px 6px}
.co-grid input:focus,.co-grid select:focus{position:relative;z-index:1;background-color:var(--pn);box-shadow:inset 0 0 0 2px var(--tint)}
.co-grid input[data-f=code]{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;letter-spacing:0}
.co-grid td.num input{text-align:right;font-variant-numeric:tabular-nums}
.co-grid td.ro{padding:0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.co-grid.ed td.ro{background:light-dark(#FAFAFB,#1A1A1C)}
/* 보기 상태: 세로줄 없이 넉넉한 행 */
.co-grid.vw th,.co-grid.vw td{border-right:0}
.co-grid.vw td{height:44px}
.co-grid.vw .ac{border-left:0}
.co-grid.vw td.au{white-space:normal}
.co-grid.vw td.ro{padding:10px;white-space:normal;overflow-wrap:anywhere}
.co-grid.vw tr:last-child td{border-bottom:0}
.co-grid.vw td.num{text-align:right}
.co-grid td.co-dirty,.co-grid td.co-dirty input,.co-grid td.co-dirty select{background-color:light-dark(#FFF8E1,#2E2810)}
.co-grid td.bad,.co-grid td.bad input{background-color:light-dark(#FFF0F1,#3A1517);color:var(--red)}
.co-grid td.bad{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--red) 45%,transparent)}
.co-grid td.co-chg{background:light-dark(#FFF0F1,#3A1517)}
.co-grid td.co-chg small{display:block;margin-top:1px;overflow:hidden;text-overflow:ellipsis;color:var(--ink2);font-size:12px}
.co-grid td.au{padding:0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink2);font-size:12.5px}
.co-grid td.au span{color:var(--ink)}
.co-grid td.au small{color:var(--ink2);font-size:12px}
.co-grid td.au .bd{height:18px;margin-left:4px;vertical-align:1px}
.co-grid tr.co-n td.n{color:var(--ink3);font-size:13px}
.co-grid tr.co-cur td.n{color:var(--ink);font-weight:700}
.co-grid tr.co-hl td{animation:coHl 2.8s ease-out}
@keyframes coHl{0%,45%{background-color:light-dark(#DDF1F2,#16302F)}}
.co-gs>.co-e0:first-of-type{margin-top:12px}
.co-e0{display:flex;align-items:center;justify-content:center;gap:16px;min-height:84px;padding:0 20px;border:1px solid var(--ln);border-radius:12px;background:var(--pn);color:var(--ink2);font-size:14.5px}
.co-grid tr.co-n:not(:has(td.co-dirty)) .co-x{visibility:hidden}
.co-ck{display:inline-grid;place-items:center;width:22px;height:22px;margin:0 2px;padding:0;border:1.5px solid var(--ink3);border-radius:50%;background:none;color:transparent;vertical-align:middle}
.co-ck svg{width:12px;height:12px}
.co-ck:hover{border-color:var(--ink2)}
.co-ck.on{border-color:var(--tint);background:var(--tint);color:var(--on)}
.co-x{display:inline-grid;place-items:center;width:24px;height:24px;margin:0 1px;padding:0;border:0;border-radius:6px;background:none;color:var(--ink3);vertical-align:middle}
.co-x:hover{background:color-mix(in srgb,var(--red) 10%,transparent);color:var(--red)}
.co-x svg{width:12px;height:12px}
.co-bar{position:sticky;bottom:0;z-index:4;display:flex;align-items:center;gap:14px;padding:10px 0 12px;background:linear-gradient(to bottom,transparent,var(--pcbg,var(--bg)) 40%)}
.co-sp{flex:1}
.co-tip{font-size:12px;color:var(--ink3)}
.co-rv{color:var(--ink2)!important}
.co-save{min-width:88px;height:34px;padding:0 18px;border:0;border-radius:8px;background:var(--tint);color:var(--on);font-size:13.5px;font-weight:600}
.co-save:disabled{background:light-dark(#E5E5EA,#2C2C2E);color:var(--ink3);cursor:default}
/* 오른쪽 칸 */
.co-ms{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--ln);color:var(--ink2);font-size:13px}
/* 내 항목 · 혜택 · 이벤트 · 검색 */
.co-gh{display:flex;align-items:baseline;gap:10px;margin:28px 0 0}
.co-ghb{display:inline-flex;align-items:center;gap:6px;padding:0;border:0;background:none;color:var(--ink);font-size:15px;font-weight:700}
.co-ghb .chev{width:7px;height:12px}
.co-gh span{color:var(--ink2);font-size:12.5px}
.box.co-bn{margin-top:0}
.co-2{display:grid;gap:0 24px;align-items:start}
.co-2>div{min-width:0}
.co-2>div>.sh:first-child{min-height:34px;align-items:center}
.co-gt .ed-b:not(.on),.co-2 .sh .ed-b:not(.on){background:var(--pn);box-shadow:inset 0 0 0 1px var(--ln)}
.co-gt .pill,.co-2 .sh .pill{border:1px solid var(--ln)!important;border-radius:16px!important;background:var(--pn);height:32px!important;line-height:30px!important}
.co-2>div+div>.sh:first-child{margin-top:28px}
@media (min-width:1500px){.co-2{grid-template-columns:clamp(400px,30%,520px) minmax(0,1fr)}.co-2>div+div>.sh:first-child{margin-top:0}}
.co-2 .evgrid{grid-template-columns:minmax(0,1fr);gap:12px}
/* 줄 고치기: 보던 자리에서 글자칸으로 */
.co-lc{position:relative;display:grid;gap:4px;margin:0 0 10px;padding:12px 44px 12px 14px;border:1px solid var(--ln);border-radius:12px;background:var(--pn)}
.co-lc:focus-within{border-color:var(--tint)}
.co-lc label{display:grid;grid-template-columns:76px minmax(0,1fr);align-items:start;gap:8px}
.co-lc label>span{padding-top:7px;font-size:13px;line-height:20px;color:var(--ink2)}
.co-lc label.f{grid-template-columns:minmax(0,1fr)}
.co-lc textarea{display:block;width:100%;min-height:34px;padding:6px 10px;border:1px solid transparent;border-radius:8px;background:var(--fill);color:var(--ink);font:inherit;font-size:14.5px;line-height:21px;resize:none;outline:none;field-sizing:content}
.co-lc textarea:focus{border-color:var(--tint);background:var(--pn)}
.co-lc textarea.b{font-weight:600}
.co-lc>.co-x{position:absolute;top:11px;right:10px}
.co-lt{margin:18px 0 8px;font-size:13.5px;font-weight:600;color:var(--ink2)}
/* 전관 혜택: 혜택 아래에 조건 · 유의사항 */
.co-bnl>b{display:block;margin-top:11px;padding-top:11px;border-top:1px solid var(--ln);overflow-wrap:anywhere;font-size:15.5px;line-height:23px;font-weight:600}
.co-bnl>b:first-child{margin-top:0;padding-top:0;border-top:0}
.box .co-bnl>span{display:block;margin-top:2px;overflow-wrap:anywhere;font-size:14.5px;line-height:22px;color:var(--ink2)}
.co-bnl>span:empty{display:none!important}
.co-bnt{margin-top:12px;padding-top:10px;border-top:1px solid var(--ln)}
.co-bnt b{display:block;font-size:14px;font-weight:600}
.co-bnt ul{margin:6px 0 0;padding-left:18px;color:var(--ink2);font-size:14px;line-height:21px}
.co-bnt li{overflow-wrap:anywhere}
.co-bnt li+li{margin-top:2px}
.co-shr{display:flex;align-items:center;gap:14px}
.co-evt{color:var(--ink2);font-size:13.5px;white-space:nowrap;font-variant-numeric:tabular-nums}
.co-evt b{margin-left:6px;color:var(--ink);font-weight:700}
.co-xr{margin-top:12px;padding-top:10px;border-top:1px solid var(--ln)}
.co-xr summary{cursor:pointer;font-size:13px;font-weight:600}
.co-lst{color:var(--ink2);font-size:12px}
mark.co-mk{padding:0 1px;border-radius:3px;background:light-dark(#FFF3A3,#5C4B00);color:inherit}
@media (max-width:899px){
 .co-info{grid-template-columns:1fr}
 .co-info>div+div{border-left:0;border-top:1px solid var(--ln)}
 .co-st{flex-wrap:wrap}
 .co-st>*{flex:1 1 30%}
 .co-gw{max-height:none}
 .co-tp{margin-top:14px}
 .co-tip{display:none}
}
`);

/* ───────── 기본 도구 ───────── */
const co_W={tab:118,brand:124,code:120,name:230,promo:170,img:84,title:180,cid:110,body:250,period:150,rank:86,price:100,deal:100,qty:96,url:210,copy:250,when:140,bc:116,mdc:100,note:230,prize:160,memo:150};
const co_PK=['product','look','pick','deal'];
const co_F=m=>FIELDS[ct(m)]||FP;
const co_lb=l=>String(l||'').replace(/ \(.*\)$/,'');
const co_has=(F,f)=>F.some(([k,,t])=>t!=='ox'&&t!=='sel'&&String((f||{})[k]==null?'':(f||{})[k]).trim());
const co_norm=(t,k,v)=>{v=String(v==null?'':v).trim();if(k==='code')v=v.toUpperCase().replace(/\s/g,'');if(t==='num')v=v.replace(/[^0-9]/g,'');return v};
const co_byAt=(a,b)=>(a.at||0)-(b.at||0);
const co_rowsOf=(id,tab)=>S.rows.filter(r=>r.mod===id&&(tab==null||r.tab===tab));
const co_mods=()=>sortedMods().filter(m=>ct(m)&&m.kind!=='live');
const co_tabI=m=>Math.max(0,Math.min(+S.sel[m.id]||0,modTabs(m).length-1));
const co_id=p=>nid(p)+Math.random().toString(36).slice(2,6);
const co_blur=()=>{const a=document.activeElement;if(a&&a.closest&&a.closest('#app .gx'))a.blur()};
const co_isCell=el=>!!(el&&el.dataset&&el.dataset.g&&el.closest&&el.closest('.co-grid'));
/* 탭 이름이 바뀌어 남은 탭 (modTabs가 붙여 줌) · 목표 계산 · 새 행 입력에서 뺌 */
const co_orph=(m,t)=>!(m.tabs&&m.tabs.length?m.tabs:[{n:'전체'}]).some(x=>x.n===t.n);
/* 탭 하나에 필요한 최소 개수 (채울 탭 판단) */
function co_tmin(m,t){const k=ct(m);if(co_orph(m,t))return 0;if(k==='deal'||k==='pick')return 1;if(k==='look')return /추가/.test(t.n)?0:3;if(k==='product')return m.kind==='rank'?(m.max||5):(m.min||0);return 0}
function co_sub(m){const T=m.tabs||[];switch(ct(m)){case 'look':return `LOOK ${T.filter(t=>!/추가/.test(t.n)).length}개 · 브랜드 1개 + 상품 3개`;case 'deal':return `${T.length}일 · 일자별 1개 + 예비`;case 'pick':return `대표 상품 ${T.length}개`;case 'banner':return '기획전 배너 · 이미지';
  default:return m.kind==='rank'?`탭 ${T.length}개 · TOP ${m.max||5}`:`탭 ${T.length}개${m.min?` · 탭별 ${m.min}개 이상`:''}`}}
function co_rowTxt(r,k){const f=r.f||{},j=(a,s)=>a.filter(Boolean).join(s);switch(k){
  case 'banner':return [f.title||'행사명 없음',j([f.cid&&'ID '+f.cid,f.body,f.period],' · ')];
  case 'deal':return [j([f.rank,j([f.brand,f.name],' ')],' · '),j([f.code,f.price&&(won(f.price)+' → '+(won(f.deal)||'-')),f.qty&&f.qty+'개'],' · ')];
  case 'live':return [j([f.brand,f.when],' · ')||'라이브',j([f.copy,f.url],' · ')];
  case 'excl':return [j([f.brand,f.bc],' · ')||'브랜드',j([f.mdc&&'MD '+f.mdc,f.note],' · ')];
  case 'evt':return [f.title||'이벤트명 없음',j([f.body,f.prize,f.period],' · ')];
  default:return [j([f.brand,f.name],' '),j([f.code,f.promo],' · ')]}}

/* ───────── 입력 표 상태 ─────────
   표마다 짧은 id(g1, g2 …)를 붙여 DOM에서 찾고, 실제 입력값은 키(모듈id|탭)로 S.ui에 보관 */
const co_GK={},co_GI={},co_busy={};
let co_gn=0,co_meAt=0,co_XL=null;
const co_gid=key=>co_GK[key]||(co_GK[key]='g'+(++co_gn));
function co_dr(key){const D=S.ui.co_draft||(S.ui.co_draft={});return D[key]||(D[key]={e:{},n:[],open:false})}
const co_newRow=()=>({k:co_id(''),f:{},memo:''});
function co_ctx(key,m,o){const gid=co_gid(key),g={gid,key,m,t:o.t||null,tab:o.tab==null?null:o.tab,tabCol:!!o.tabCol,allowNew:!!o.allowNew,rows:o.rows};co_GI[gid]=g;return g}
/* 새 행 입력칸: 엑셀처럼 처음부터 빈 줄이 깔려 있음 (탭별 40줄) */
const co_showNew=g=>g.allowNew&&!S.ro&&(A()||canW());
/* 지금 이 표를 고치는 중인지 (저장 안 한 내용이 남아 있으면 계속 입력 상태) */
const co_canEd=g=>!S.ro&&(co_showNew(g)||g.rows().some(canEditRow));
const co_ek=g=>S.route==='collect-live'||g.tabCol?'grid:'+g.m.id:'grid';
const co_edG=g=>co_canEd(g)&&(edOn(co_ek(g))||co_dirtyOf(g).n>0);
/* 작성(수정) ↔ 완료 */
function co_edB(g,on,k){if(!co_canEd(g))return '';return on?`<button type="button" class="ed-b on" data-a="coEd" data-gid="${g.gid}" data-on="1">${IC.check}완료</button>`:`<button type="button" class="ed-b${k?' on':''}" data-a="coEd" data-gid="${g.gid}">${IC.pen}${g.rows().some(r=>A()||isMine(r))?'수정':'작성'}</button>`}
const co_cols=g=>[...(g.tabCol?[['tab',ct(g.m)==='deal'?'일자':'탭','tab']]:[]),...co_F(g.m),['memo','메모']];
const co_first=g=>{const cs=co_cols(g);return (cs.find(c=>c[2]!=='ox'&&c[2]!=='sel'&&c[2]!=='tab')||cs[0])[0]};
/* 새 행 x.sv = 저장 중 (화면에서 잠시 숨김: 저장된 행과 겹쳐 보이지 않게) */
const co_nv=d=>d.n.filter(x=>!x.sv);
/* 줄 수를 양식에 맞춤 · 저장된 항목이 늘면 남는 빈 줄은 뺌 (행 추가로 만든 줄 kp는 그대로) */
const co_free=g=>ct(g.m)==='product'&&g.m.kind!=='rank';
function co_pad(g){const d=co_dr(g.key),F=co_F(g.m),n=g.rows().length,want=g.tabCol?0:Math.max(cf_ln(g.m,g.tab)-n,co_free(g)?1:0),bl=x=>!x.kp&&!x.sv&&!co_has(F,x.f)&&!String(x.memo||'').trim();
  while(co_nv(d).length<want)d.n.push(co_newRow());
  while(co_nv(d).length>want&&bl(d.n[d.n.length-1])&&(!co_free(g)||d.n.length<2||!co_has(F,d.n[d.n.length-2].f)))d.n.pop();
  if(co_free(g)&&d.n.length&&co_has(F,d.n[d.n.length-1].f))d.n.push(co_newRow())}
/* 저장값 + 입력 중인 값 */
function co_eff(g){const d=co_dr(g.key),F=co_F(g.m);
  const ex=g.rows().map(r=>{const e=d.e[r.id]||{},f={...(r.f||{})};F.forEach(([k,,t])=>{if(k in e)f[k]=co_norm(t,k,e[k])});return {id:r.id,f}});
  if(!co_showNew(g))return ex;
  return ex.concat(co_nv(d).map(x=>{const f={};F.forEach(([k,,t])=>{f[k]=co_norm(t,k,x.f[k])});return {id:'n:'+x.k,f}}).filter(x=>co_has(F,x.f)))}
function co_allEff(g,eff){const ids=new Set(eff.map(x=>x.id));return eff.concat(S.rows.filter(r=>r.mod===g.m.id&&!ids.has(r.id)).map(r=>({id:r.id,f:r.f||{}})))}
/* 검사: 상품코드 10자리 · 같은 모듈 중복 코드 · 탭별 브랜드 수 · LOOK 한 브랜드 */
function co_valid(g){const m=g.m,k=ct(m),eff=co_eff(g),bad=new Set(),warn=[];
  if(co_PK.includes(k)){const fm=eff.filter(x=>x.f.code&&!pcode(x.f.code));fm.forEach(x=>bad.add(x.id+'|code'));if(fm.length)warn.push(`상품코드는 10자리예요 (${fm.length}건)`);
    const cc={};co_allEff(g,eff).forEach(x=>{const c=pcode(x.f.code);if(c)cc[c]=(cc[c]||0)+1});
    const dp=eff.filter(x=>cc[pcode(x.f.code)]>1);dp.forEach(x=>bad.add(x.id+'|code'));if(dp.length)warn.push(`같은 모듈에 겹치는 상품코드가 있어요 (${dp.length}건)`)}
  if(!g.tabCol&&k==='product'&&m.brandMax){const bc={};eff.forEach(x=>{const b=String(x.f.brand||'').trim();if(b)bc[b]=(bc[b]||0)+1});
    const ov=Object.entries(bc).filter(([,v])=>v>m.brandMax);
    if(ov.length){const os=new Set(ov.map(([b])=>b));eff.forEach(x=>{if(os.has(String(x.f.brand||'').trim()))bad.add(x.id+'|brand')});warn.push(`브랜드당 ${m.brandMax}개까지예요: ${ov.map(([b,v])=>b+' '+v+'개').join(', ')}`)}}
  if(!g.tabCol&&k==='look'){const b=new Set(eff.map(x=>String(x.f.brand||'').trim()).filter(Boolean));if(b.size>1)warn.push('LOOK 하나는 한 브랜드로 채워 주세요')}
  return {bad,warn}}
/* 저장할 것: 고친 기존 행 + 내용이 있는 새 행 */
function co_dirtyOf(g){const d=co_dr(g.key),F=co_F(g.m),edits=[],news=[];
  g.rows().forEach(r=>{const e=d.e[r.id];if(!e||S.ro||!canEditRow(r))return;const of=r.f||{},nf={...of};F.forEach(([k,,t])=>{if(k in e)nf[k]=co_norm(t,k,e[k])});
    const memo='memo' in e?String(e.memo).trim():(r.memo||''),tab='tab' in e&&e.tab?e.tab:r.tab;
    if(F.some(([k])=>String(of[k]==null?'':of[k])!==String(nf[k]==null?'':nf[k]))||memo!==(r.memo||'')||tab!==r.tab)edits.push({r,nf,memo,tab,empty:!co_has(F,nf)&&!memo})});
  if(co_showNew(g))co_nv(d).forEach(x=>{const nf={};F.forEach(([k,,t])=>{nf[k]=co_norm(t,k,x.f[k])});if(co_has(F,nf)||String(x.memo||'').trim())news.push({x,nf,memo:String(x.memo||'').trim(),tab:g.tab})});
  return {edits,news,n:edits.length+news.length}}
/* 저장 안 한 칸 수 (목록 · 탭 표시용) · pre가 '|'로 끝나면 모듈 전체 */
function co_dn(pre){const D=S.ui.co_draft||{};let n=0;for(const k in D){if(k===pre||(pre.endsWith('|')&&k.startsWith(pre))){const d=D[k];n+=Object.keys(d.e).filter(id=>S.rows.some(r=>r.id===id)).length+d.n.filter(x=>[...Object.values(x.f),x.memo].some(v=>String(v||'').trim())).length}}return n}

/* ───────── 입력 표 그리기 ───────── */
function co_cell(g,rid,c,v,ed,cls,pv){const [k,l,t,opt]=c,tt='';v=v==null?'':String(v);
  if(!ed){const x=t==='ox'?(v==='O'?'있음':v==='X'?'없음':v):t==='num'&&/^\d+$/.test(v)?Number(v).toLocaleString('ko-KR'):v;return `<td class="ro${t==='num'?' num':''}${cls?' '+cls:''}"${x?` title="${esc(x)}"`:''}>${esc(x)}${pv==null?'':`<small title="${esc(pv)}">이전 ${esc(pv||'빈칸')}</small>`}</td>`}
  const at=`data-g="${g.gid}" data-r="${esc(rid)}" data-f="${k}" aria-label="${esc(co_lb(l))}"`;
  if(t==='ox'||t==='sel'||t==='tab'){const os=t==='ox'?[['','–'],['O','있음'],['X','없음']]:t==='tab'?(g.T||[]).map(x=>[x,x]):[['','–'],...String(opt||'').split(',').map(s=>[s,s])];
    return `<td class="${cls}"${tt}><select ${at}>${os.some(o=>o[0]===v)?'':`<option value="${esc(v)}" selected>${esc(v)}</option>`}${os.map(([a,b])=>`<option value="${esc(a)}"${a===v?' selected':''}>${esc(b)}</option>`).join('')}</select></td>`}
  return `<td class="${cls}${t==='num'?' num':''}"${tt}><input ${at} value="${esc(v)}"${t==='num'?' inputmode="numeric"':''} spellcheck="false" autocomplete="off"></td>`}
function co_row(g,r,i,cols,V,hl,cat,on){const d=co_dr(g.key),e=d.e[r.id]||{},ed=on&&!S.ro&&canEditRow(r),f=r.f||{},nw=isNew(r),chg=r.chg||[],staff=A();
  const cells=cols.map(c=>{const k=c[0],sv=k==='memo'?(r.memo||''):k==='tab'?(r.tab||''):(f[k]==null?'':f[k]),has=ed&&(k in e),ch=!on&&nw&&chg.includes(k);
    const cls=[V.bad.has(r.id+'|'+k)?'bad':'',has?'co-dirty':'',ch?'co-chg':''].filter(Boolean).join(' ');
    return co_cell(g,r.id,c,has?e[k]:sv,ed,cls,ch?String((r.prev||{})[k]==null?'':(r.prev||{})[k]):null)}).join('');
  const who=g.tabCol?'':(!staff&&isMine(r)?'나':([r.team,r.name].filter(Boolean).join(' ')||(r.src==='xlsx'?'엑셀':''))),when=tAgo(r.upd||r.at);
  const bds=(r.late?'<span class="bd r">마감 후</span>':'')+(nw?`<span class="bd r">${chg.length?'바뀐 항목':'새 항목'}</span>`:'')+(!staff&&r.set?'<span class="bd k">세팅 완료</span>':'');
  const ac=(staff&&!on?r.set?'<span class="bd k">완료</span>':'':staff?`<button type="button" class="co-ck${r.set?' on':''}" data-a="coRowSet" data-id="${esc(r.id)}" title="세팅 완료" aria-label="세팅 완료" aria-pressed="${!!r.set}">${IC.check}</button>`:'')+(ed?`<button type="button" class="co-x" data-a="coRowDel" data-id="${esc(r.id)}" title="삭제" aria-label="삭제">${IC.x}</button>`:'');
  return `<tr data-row="${esc(r.id)}" class="${[nw?'new':'',hl===r.id?'co-hl':''].filter(Boolean).join(' ')}"><td class="n">${i+1}</td>${cat||''}${cells}<td class="au" title="${esc([who,when].filter(Boolean).join(' · '))}">${who?`<span>${esc(who)}</span> `:''}<small>${esc(when)}</small>${bds}</td><td class="ac">${ac}</td></tr>`}
function co_newTr(g,x,cols,V,no,cat){const rid='n:'+x.k;
  const cells=cols.map(c=>{const k=c[0],v=k==='memo'?(x.memo||''):(x.f[k]==null?'':x.f[k]);return co_cell(g,rid,c,v,true,[V&&V.bad.has(rid+'|'+k)?'bad':'',String(v).trim()?'co-dirty':''].filter(Boolean).join(' '))}).join('');
  return `<tr data-row="${rid}" class="co-n"><td class="n">${no||g.rows().length+co_nv(co_dr(g.key)).indexOf(x)+1}</td>${cat||''}${cells}<td class="au"></td><td class="ac"><button type="button" class="co-x" data-a="coNewDel" data-gid="${g.gid}" data-n="${esc(x.k)}" title="행 지우기" aria-label="행 지우기">${IC.x}</button></td></tr>`}
function co_table(g){const d=co_dr(g.key),on=co_edG(g),staff=A(),rs=g.rows(),showN=on&&co_showNew(g),cols=co_cols(g).filter(c=>on||c[0]!=='memo'||rs.some(r=>String(r.memo||'').trim()));if(showN)co_pad(g);
  g.T=g.tabCol?modTabs(g.m).map(t=>t.n):[];
  const V=co_valid(g),h0=S.ui.co_hl,hl=h0&&Date.now()-h0.t<3500?h0.id:'';
  const T0=on&&!g.tabCol&&g.t?g.t:null,ct0=T0?cf_cat(g.m,T0):'';let cf=ct0;const once=()=>{const x=cf;cf='';return x};
  const sv=staff&&rs.some(r=>r.set),nar=(T0||!on)&&cf_on()&&innerWidth<1900?{brand:104,code:106,name:186,promo:132,img:76}:{};
  const ws=[44,...(T0?[nar.brand?96:116]:[]),...cols.map(c=>{const w=nar[c[0]]||co_W[c[0]]||150;if(on)return w;/* 보기 상태: 비어 있는 칸은 좁게, 상품명은 넉넉하게 */const k=c[0],e=k!=='memo'&&!rs.some(r=>String((r.f||{})[k]==null?'':r.f[k]).trim());return e?Math.min(w,102):k==='name'&&innerWidth>=2200?w+130:w}),g.tabCol?130:staff&&!(nar.brand&&!on)?200:150,staff&&(on||sv)?nar.brand&&!on?84:92:on?42:12];
  let h=`<table class="co-grid ${on?'ed':'vw'}" style="width:${ws.reduce((a,b)=>a+b,0)}px"><colgroup>${ws.map(w=>`<col style="width:${w}px">`).join('')}</colgroup>`;
  h+=`<thead><tr><th class="n">No.</th>${T0?`<th>${cf_catL(g.m)}</th>`:''}${cols.map(([,l,t])=>`<th title="${esc(l)}"${!on&&t==='num'?' style="text-align:right"':''}>${esc(co_lb(l))}</th>`).join('')}<th>${g.tabCol?'상태':'작성'}</th><th class="ac">${staff&&(on||sv)?'세팅 완료':''}</th></tr></thead><tbody>`;
  if(showN&&T0&&cf_ex(g.m,'brand')!==null)h+=`<tr class="co-ex"><td class="n">예시</td>${once()}${cols.map(c=>`<td title="${esc(cf_ex(g.m,c[0]))}">${esc(cf_ex(g.m,c[0]))}</td>`).join('')}<td></td><td class="ac"></td></tr>`;
  rs.forEach((r,i)=>{h+=co_row(g,r,i,cols,V,hl,once(),on)});
  if(showN)co_nv(d).forEach((x,i)=>{h+=co_newTr(g,x,cols,V,rs.length+i+1,once())});
  return h+'</tbody></table>'}
/* 표 한 덩어리: 위 줄(작성자 · 도구 · 수정) · 경고 · 표 · 아래 저장 줄 (고치는 중에만) */
function co_grid(g,o){o=o||{};const staff=A(),on=co_edG(g),showN=on&&co_showNew(g),D=co_dirtyOf(g),V=co_valid(g),busy=!!co_busy[g.gid],emp=!on&&!g.rows().length;
  let l=o.left||'';
  if(!staff&&showN&&ME()){const me=ME();l+=`<span class="co-me"><b>${esc(me.team)} ${esc(me.name)}</b> 님으로 작성 중 · <button type="button" class="lk" data-a="me">변경</button></span>`}
  const r=emp?'':(on?'':o.tools||'')+co_edB(g,on),top=l||r?`<div class="co-gt"><div class="co-gl">${l}</div><div class="co-gr">${r}</div></div>`:'';
  const bar=on?`<div class="co-bar" data-cobar="${g.gid}">${showN?`<button type="button" class="lk co-add" data-a="coAddRow" data-gid="${g.gid}">${IC.plus}행 추가</button><span class="co-tip">엑셀에서 복사해 붙여 넣을 수 있어요</span>`:''}<span class="co-sp"></span><button type="button" class="lk co-rv" data-a="coRevert" data-gid="${g.gid}"${D.n&&!busy?'':' hidden'}>되돌리기</button><button type="button" class="co-save" data-a="coSave" data-gid="${g.gid}"${D.n&&!busy?'':' disabled'}>${busy?'저장 중':D.n?'저장 '+D.n:'저장'}</button></div>`:'';
  return `<div class="co-gs">${top}<div class="warn co-warn" data-cowarn="${g.gid}"${V.warn.length?'':' hidden'}>${V.warn.map(esc).join('<br>')}</div>${emp?`<div class="co-e0"><span>아직 작성된 항목이 없어요</span>${co_edB(g,false,1)}</div>`:`<div class="co-gw gx" data-cogw="${g.gid}">${co_table(g)}</div>`}${bar}</div>`}
/* 입력하는 동안에는 전체를 다시 그리지 않으므로 저장 버튼 · 경고만 직접 고침 */
function co_sync(g){const bar=document.querySelector(`[data-cobar="${g.gid}"]`);if(!bar)return;const D=co_dirtyOf(g),b=bar.querySelector('.co-save'),rv=bar.querySelector('.co-rv'),busy=!!co_busy[g.gid];
  if(b){b.disabled=busy||!D.n;b.textContent=busy?'저장 중':D.n?'저장 '+D.n:'저장'}if(rv)rv.hidden=busy||!D.n}
function co_check(g){const V=co_valid(g),w=document.querySelector(`[data-cowarn="${g.gid}"]`);if(w){w.innerHTML=V.warn.map(esc).join('<br>');w.hidden=!V.warn.length}
  document.querySelectorAll(`[data-cogw="${g.gid}"] [data-f]`).forEach(el=>{const td=el.parentNode;if(td&&td.classList)td.classList.toggle('bad',V.bad.has(el.dataset.r+'|'+el.dataset.f))})}
function co_paint(g,fo){const w=document.querySelector(`[data-cogw="${g.gid}"]`);if(!w){sched();return}const sx=w.scrollLeft,sy=w.scrollTop;w.innerHTML=co_table(g);w.scrollLeft=sx;w.scrollTop=sy;
  if(fo){const el=w.querySelector(`[data-r="${CSS.escape(fo.r)}"][data-f="${CSS.escape(fo.f)}"]`);if(el){el.focus();if(el.select)el.select()}}co_sync(g);co_check(g)}

/* ───────── 입력 · 이동 · 붙여넣기 ───────── */
function co_setVal(g,rid,f,v){const d=co_dr(g.key);v=v==null?'':String(v);
  if(rid.startsWith('n:')){const x=d.n.find(y=>y.k===rid.slice(2));if(!x)return false;if(f==='memo')x.memo=v;else x.f[f]=v;return true}
  const r=S.rows.find(y=>y.id===rid);if(!r||S.ro||!canEditRow(r))return false;const t=(co_cols(g).find(z=>z[0]===f)||[])[2];
  const sv=f==='memo'?(r.memo||''):f==='tab'?(r.tab||''):((r.f||{})[f]==null?'':(r.f||{})[f]);
  const e=d.e[rid]||(d.e[rid]={});if(co_norm(t,f,v)===co_norm(t,f,sv))delete e[f];else e[f]=v;if(!Object.keys(e).length)delete d.e[rid];return true}
function co_onInput(el){const g=co_GI[el.dataset.g];if(!g)return;const rid=el.dataset.r,f=el.dataset.f;if(!co_setVal(g,rid,f,el.value))return;
  const isN=rid.startsWith('n:'),td=el.parentNode;if(td&&td.classList)td.classList.toggle('co-dirty',isN?!!String(el.value).trim():f in (co_dr(g.key).e[rid]||{}));
  if(isN)co_grow(g,rid);co_sync(g);co_check(g)}
/* 마지막 빈 행에 쓰기 시작하면 아래에 빈 행 하나를 더 붙임 */
function co_grow(g,rid){if(!co_free(g)&&!g.m.id.startsWith('_'))return;const d=co_dr(g.key),x=d.n[d.n.length-1];if(!x||'n:'+x.k!==rid||!co_has(co_F(g.m),x.f))return;const y=co_newRow();d.n.push(y);
  const tb=document.querySelector(`[data-cogw="${g.gid}"] tbody`);if(tb){const em=tb.querySelector('.co-emp');if(em)em.remove();tb.insertAdjacentHTML('beforeend',co_newTr(g,y,co_cols(g),null))}}
function co_cells(gid){const w=document.querySelector(`[data-cogw="${gid}"]`);return w?[...w.querySelectorAll('tbody tr')].map(tr=>[...tr.querySelectorAll('[data-f]')]).filter(a=>a.length):[]}
/* Enter · ↑↓ 위아래, Tab 좌우 (끝에서 새 행) */
function co_go(el,dr,dc){const gid=el.dataset.g,g=co_GI[gid];let M=co_cells(gid),ri=M.findIndex(a=>a.includes(el));if(ri<0)return false;let ci=M[ri].indexOf(el);
  if(dc){ci+=dc;if(ci>=M[ri].length){ci=0;ri++}else if(ci<0){ri--;if(ri<0)return false;ci=M[ri].length-1}}else ri+=dr;
  if(ri<0)return false;
  if(ri>=M.length){if(!g||!co_showNew(g))return false;const y=co_newRow();y.kp=1;co_dr(g.key).n.push(y);const tb=el.closest('tbody');if(tb)tb.insertAdjacentHTML('beforeend',co_newTr(g,y,co_cols(g),null));M=co_cells(gid);if(ri>=M.length)return false}
  const row=M[ri],tg=dc?row[Math.min(ci,row.length-1)]:(row.find(x=>x.dataset.f===el.dataset.f)||row[Math.min(ci,row.length-1)]);
  if(!tg)return false;tg.focus();if(tg.select)tg.select();tg.scrollIntoView({block:'nearest',inline:'nearest'});return true}
/* 엑셀 복사 내용 (탭 · 줄바꿈, 따옴표로 감싼 칸 포함) → 2차원 배열 */
function co_parse(t){const out=[];let row=[],cur='',q=false;t=String(t||'').replace(/\r\n?/g,'\n');
  for(let i=0;i<t.length;i++){const ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch;continue}
    if(ch==='"'&&cur===''){q=true;continue}
    if(ch==='\t'){row.push(cur);cur='';continue}
    if(ch==='\n'){row.push(cur);out.push(row);row=[];cur='';continue}
    cur+=ch}
  if(cur!==''||row.length){row.push(cur);out.push(row)}
  return out.filter(r=>r.some(x=>String(x).trim()))}
function co_pv(g,c,raw){const [k,,t,opt]=c,v=String(raw==null?'':raw).replace(/\s+/g,' ').trim();
  if(t==='ox')return /^(o|y|yes|있음|유|○|◯|v|✓|✔)$/i.test(v)?'O':/^(x|n|no|없음|무|×|✕|-)$/i.test(v)?'X':'';
  if(t==='sel'){const os=String(opt||'').split(',');return os.includes(v)?v:((v&&os.find(o=>o.startsWith(v)))||'')}
  if(t==='tab'){const T=modTabs(g.m).map(x=>x.n);return T.includes(v)?v:null}
  if(t==='num')return v.replace(/[^0-9]/g,'');
  if(k==='code')return v.toUpperCase().replace(/\s/g,'');
  return v}
function co_paste(el,text){const g=co_GI[el.dataset.g];if(!g)return;let M=co_parse(text);if(!M.length)return;
  const cols=co_cols(g),c0=cols.findIndex(c=>c[0]===el.dataset.f);if(c0<0)return;
  if(M.length>1&&/브랜드|상품코드|상품명|행사명|이벤트명|라이브 URL|운영브랜드/.test(M[0].join(' '))&&!/\d{6,}/.test(M[0].join(' ')))M=M.slice(1);
  const d=co_dr(g.key),slots=[...g.rows().filter(r=>!S.ro&&canEditRow(r)).map(r=>r.id),...(co_showNew(g)?co_nv(d).map(x=>'n:'+x.k):[])],s0=slots.indexOf(el.dataset.r);if(s0<0)return;
  let n=0,skip=0;
  M.forEach((row,i)=>{let rid=slots[s0+i];if(!rid){if(!co_showNew(g)){skip++;return}const y=co_newRow();d.n.push(y);rid='n:'+y.k;slots.push(rid)}
    row.forEach((raw,j)=>{const c=cols[c0+j];if(!c)return;const v=co_pv(g,c,raw);if(v!==null)co_setVal(g,rid,c[0],v)});n++});
  co_paint(g,{r:el.dataset.r,f:el.dataset.f});
  toast(`${n}행을 붙여 넣었어요${skip?` · ${skip}행은 넣을 자리가 없어요`:''}`)}

/* ───────── 저장 ───────── */
/* fin: 완료를 눌러 저장하는 중 (작성자 정보를 적고 나면 이어서 완료까지) */
async function co_save(gid,fin){const g=co_GI[gid];if(!g||co_busy[gid])return;const D=co_dirtyOf(g);
  if(S.ro){toast('보기 전용이에요');return}
  if(!A()&&!canW()){toast('취합이 마감돼 고칠 수 없어요');return}
  if(!D.n){toast('바뀐 내용이 없어요');return}
  if(D.news.length&&!WHO()){co_blur();meSheet(()=>fin?edEnd().then(ok=>{if(ok)sched()}):co_save(gid));return}
  co_busy[gid]=true;co_sync(g);
  const m=g.m,d=co_dr(g.key),F=co_F(m),staff=A(),hadNew=staff&&co_rowsOf(m.id).some(isNew);let ok=0,fail=false;
  try{
    const empt=D.edits.filter(x=>x.empty);
    if(empt.length){const yes=await ask(`내용을 모두 지운 ${empt.length}개 항목을 삭제할까요?`,'','삭제',1);
      for(const x of empt){if(yes){if(await W.del('rows/'+x.r.id))delete d.e[x.r.id]}else delete d.e[x.r.id]}}
    /* 마감 후 표시는 MD가 쓴 것만 (관리자 · 담당자가 고치거나 직접 추가한 건 표시하지 않음) */
    const w=WHO()||{team:'',name:''},now=Date.now(),late=!staff&&isLate(),ops=[];
    D.edits.filter(x=>!x.empty).forEach(x=>{const r=x.r,of=r.f||{},chg=F.map(c=>c[0]).filter(k=>String(of[k]==null?'':of[k])!==String(x.nf[k]==null?'':x.nf[k]));if(x.tab!==r.tab)chg.push('tab');
      if(!chg.length&&x.memo===(r.memo||'')){delete d.e[r.id];return}
      const prev={};chg.forEach(k=>{prev[k]=k==='tab'?(r.tab||''):String(of[k]==null?'':of[k])});
      ops.push({p:'rows/'+r.id,d:{...strip(r),f:x.nf,tab:x.tab,memo:x.memo,upd:now,chg:chg.length?chg:(r.chg||[]),prev:chg.length?prev:(r.prev||{}),ed:[w.team,w.name].filter(Boolean).join(' '),edUid:S.uid||'',late:!!r.late||late,set:A()?!!r.set:(chg.length?false:!!r.set)},done:()=>{delete d.e[r.id]}})});
    /* 순위(sel)를 비워 두면 탭 안 순서대로 1순위 · 2순위 … */
    const sel=F.find(c=>c[2]==='sel');let base=sel?co_rowsOf(m.id,g.tab).length:0;
    D.news.forEach((x,i)=>{const nf={...x.nf};if(sel&&!nf[sel[0]]){const os=String(sel[3]||'').split(',');nf[sel[0]]=os[Math.min(base++,os.length-1)]||''}
      x.x.sv=1;ops.push({p:'rows/'+co_id('r'),d:{camp:S.cid,mod:m.id,tab:x.tab,f:nf,memo:x.memo,team:w.team,name:w.name,uid:S.uid||'',at:now+i,upd:now+i,chg:[],prev:{},ed:'',late,set:false},done:()=>{const j=d.n.indexOf(x.x);if(j>=0)d.n.splice(j,1)}})});
    for(let i=0;i<ops.length&&!fail;i+=8){const part=ops.slice(i,i+8),res=await Promise.all(part.map(o=>W.set(o.p,o.d)));res.forEach((v,j)=>{if(v){ok++;part[j].done()}else fail=true})}
  }finally{co_busy[gid]=false;d.n.forEach(x=>{delete x.sv})}
  /* 관리자 · 담당자가 고친 항목은 edUid로 자기 화면의 '새 항목'에서 빠짐 (확인 안 한 항목이 없던 모듈은 확인 시점도 갱신) */
  if(staff&&ok&&!hadNew){const s=seenMap();s[m.id]=Date.now();LS.set('seen',s)}
  if(ok&&!fail)toast(`${ok}건 저장했어요`+(co_valid(g).warn.length?' · 빨간 칸을 확인해 주세요':''));
  co_blur();sched()}

/* 완료를 누르면: 지금 보이는 모듈의 저장 안 한 줄(다른 탭 포함)과 혜택 · 이벤트 줄을 모두 저장 */
ED_END.push(async()=>{const gs=[],D=S.ui.co_draft||{};document.querySelectorAll('#app [data-cogw]').forEach(w=>{const g=co_GI[w.dataset.cogw];if(!g||gs.includes(g))return;gs.push(g);
    if(!g.tabCol)modTabs(g.m).forEach(t=>{if(D[g.m.id+'|'+t.n]&&t.n!==g.tab&&co_dn(g.m.id+'|'+t.n))gs.push(co_tg(g.m,t))})});
  for(const g of gs){if(!co_canEd(g)){if(co_dn(g.key))toast('취합이 마감돼 저장하지 못했어요');continue}if(!co_dirtyOf(g).n)continue;await co_save(g.gid,1);if(co_dirtyOf(g).n)return false}
  for(const g in co_LNG)if(edOn('ln:'+g))for(const k of co_LNG[g])if(!(await co_lnSave(k)))return false});

/* ───────── 모듈 화면 조각 ───────── */
/* 표 위 안내: 엑셀의 ■ 제목 · 안내 · 이미지 업로드 경로 그대로 */
function co_guide(m){const staff=A(),real=m.id[0]!=='_',fd=(m.folder||co_F(m).some(x=>x[2]==='ox'))?fullFolder(m):'';
  const ms=real&&staff?`<button type="button" class="co-mb${m.set?' k':''}" data-a="coModSet" data-id="${esc(m.id)}">${m.set?'세팅 완료됨':'세팅 완료로 표시'}</button>`:'';
  /* 상품 화면은 페이지 제목에 모듈 이름이 있어 안내만 */
  const own=S.route==='collect-products',gd=m.guide?`<p>${esc(m.guide)}</p>`:'';
  const inner=(real?`<div class="cf-gh"><div>${own?m.sub?`<h3>${esc(m.sub)}</h3>`:'':`<h2>${esc([modTime(m),m.name].filter(Boolean).join(' '))}${m.sub?`<small>${esc(m.sub)}</small>`:''}</h2>`}${gd}</div>${ms}</div>`:gd)+(fd?`<div class="cf-pt"><span>이미지 업로드</span><code title="${esc(fd)}">${esc(fd)}</code><button type="button" class="co-mb" data-a="coPath" data-id="${esc(m.id)}">복사</button></div>`:'')+(!staff&&m.set?'<p class="note">세팅이 끝난 모듈이에요</p>':'');
  return inner?`<div class="cf-gd">${inner}</div>`:''}
function co_talk(topic,first){const ms=S.talk.filter(x=>x.topic===topic).sort(co_byAt);
  return `<div class="sh${first?' first':''}" style="justify-content:flex-start"><h2>문의 · 소통</h2>${S.ro?'':`<button type="button" class="co-mb" data-a="talkNew" data-k="${esc(topic)}">남기기</button>`}</div>`+(ms.length?`<div class="msgs">${ms.map(x=>`<div class="msg${S.uid&&x.uid===S.uid?' mine':x.adm?' adm':''}"><small>${esc([x.team,x.name].filter(Boolean).join(' '))} · ${tAgo(x.at)}</small><p>${esc(x.text)}</p></div>`).join('')}</div>`:'<p class="note">아직 메시지가 없어요</p>')}
const co_tg=(m,t)=>co_ctx(m.id+'|'+t.n,m,{tab:t.n,t,allowNew:!co_orph(m,t),rows:()=>co_rowsOf(m.id,t.n).sort(co_byAt)});
/* 모듈 한 개: 안내 · 이미지 경로 → 탭 · 탭 현황 · 표 → 문의 */
function co_body(m){const T=modTabs(m),ti=co_tabI(m),t=T[ti],all=co_rowsOf(m.id),staff=A(),k=ct(m);
  const g=co_tg(m,t),rs=g.rows();
  let main='';
  if(T.length>1)main+=`<div class="chips co-chips" role="tablist">${T.map((x,i)=>{const n=all.filter(r=>r.tab===x.n).length,mn=co_tmin(m,x);return `<button type="button" role="tab" aria-selected="${i===ti}" class="chip${i===ti?' on':''}" data-a="coTab" data-id="${esc(m.id)}" data-i="${i}">${esc(x.n)}<i class="${mn&&n<mn?'lo':''}">${n}</i>${co_dn(m.id+'|'+x.n)?'<em class="co-nsv">저장 전</em>':''}</button>`}).join('')}</div>`;
  const mn=co_tmin(m,t),mx=m.max||0,n=rs.length,tg=mn?(k==='product'&&m.kind!=='rank'?`개 · ${mn}개 이상 필요`:` / ${mn}개`):'';
  const left=!n&&!mn?'':`<span class="co-tn"><b class="${mn&&n<mn?'r':''}">${n}</b>${tg||'개'}</span>`;
  const tools=staff?(rs.some(r=>!r.set)?`<button type="button" class="pill" data-a="coSetTab" data-id="${esc(m.id)}">이 탭 세팅 완료</button>`:'')+(all.some(isNew)?`<button type="button" class="pill" data-a="coSeen" data-id="${esc(m.id)}">모두 확인</button>`:'')+`<button type="button" class="pill" data-a="coTsv" data-id="${esc(m.id)}">표 복사</button>`:'';
  main+=co_grid(g,{tools,left});
  return `${co_guide(m)}<div class="co-main">${main}</div>${co_talk(m.id)}`}

/* ───────── 상품 (목록) ───────── */
/* 제작 정보: 디자인 초안 → 콘텐츠 ID → 미리보기 (페이지 제작 순서) */
function co_info(){const c=C(),cid=String(c.contentId==null?'':c.contentId).trim(),url=cidUrl(cid,c.open),dr=S.draft,staff=A(),canPlan=routeOK('plan-camp');
  const nm=dr?esc(dr.name||'HTML 초안'):'';
  const d1=dr?`<span class="v">${canPlan?`<button type="button" class="co-v" data-a="go" data-t="plan-camp"><span>${nm}</span>${IC.chev}</button>`:`<span class="co-v"><span>${nm}</span></span>`}${dr.at?`<small>${tAgo(dr.at)}</small>`:''}</span>`:`<span class="v"><span class="co-none">아직 없어요</span>${staff&&canPlan?'<button type="button" class="co-mb" data-a="go" data-t="plan-camp">올리기</button>':''}</span>`;
  const ce=staff&&edOn('cid'),d2=ce?`<span class="v gx"><input class="co-cid" data-cocid="1" value="${esc(cid)}" inputmode="numeric" maxlength="12" placeholder="숫자만" aria-label="콘텐츠 ID" autocomplete="off">${edBtn('cid')}</span>`:`<span class="v">${cid?`<b class="co-num">${esc(cid)}</b>`:`<span class="co-none">${staff?'미정':'–'}</span>`}${staff&&!S.ro?`<button type="button" class="ed-i" data-a="edTg" data-k="cid" aria-label="콘텐츠 ID 수정" title="수정">${IC.pen}</button>`:''}</span>`;
  const d3=url?`<span class="v"><a class="co-url" href="${esc(url)}" target="_blank" rel="noopener" title="${esc(url)}">${esc(url.replace(/^https:\/\//,''))}</a><a class="co-mb k" href="${esc(url)}" target="_blank" rel="noopener">열기 ↗</a><button type="button" class="co-mb" data-a="coCopy" data-v="${esc(url)}">복사</button></span>`:`<span class="v"><span class="co-none">${staff?'콘텐츠 ID를 넣으면 생겨요':'준비 중이에요'}</span></span>`;
  return `<div class="co-info" role="group" aria-label="제작 정보"><div><span class="k">디자인 초안</span>${d1}</div><div><span class="k">콘텐츠 ID</span>${d2}</div><div><span class="k">미리보기</span>${d3}</div></div>`}
/* 관리자 · 담당자: 숫자 요약 (누르면 해당 모듈로) */
/* 아직 덜 채운 모듈 (투데이 기한 · 상품 메뉴 숫자 · 상품 화면이 모두 이 목록을 씀) */
const co_shorts=()=>{const sec=modSecs();return co_mods().map(m=>({m,tm:sec[m.id]||'',tabs:modTabs(m).map((x,i)=>({n:x.n,i,min:co_tmin(m,x),k:co_rowsOf(m.id,x.n).length})).filter(x=>x.min&&x.k<x.min)})).filter(x=>x.tabs.length)};
function co_stats(){const c=C(),ms=co_mods(),ids=new Set(ms.map(m=>m.id)),R=S.rows.filter(r=>ids.has(r.mod)),tot=R.length,sd=R.filter(r=>r.set).length,nw=R.filter(isNew).sort(co_byAt),lt=R.filter(r=>r.late).length,di=dueInfo(c);
  const sl=co_shorts(),short=sl.length,sm=short?[sl[0].m.id,sl[0].tabs[0].i]:null;
  const nm=nw[0],cell=(l,v,cls,a)=>a?`<button type="button" class="${cls||''}" ${a}><small>${l}</small><b>${v}</b></button>`:`<div class="${cls||''}"><small>${l}</small><b>${v}</b></div>`;
  const na=nm?`data-a="openMod" data-id="${esc(nm.mod)}" data-i="${modTabs(modById(nm.mod)).findIndex(t=>t.n===nm.tab)}" data-hl="${esc(nm.id)}"`:'';
  return `<div class="co-st">${cell('접수',tot)}${cell('세팅 완료',(tot?Math.round(sd/tot*100):0)+'%')}${cell('새 항목',nw.length,nw.length?'r':'',na)}${cell('채울 모듈',short,short?'r':'',sm?`data-a="openMod" data-id="${esc(sm[0])}" data-i="${sm[1]}"`:'')}${lt?cell('마감 후 접수',lt):''}${cell(esc(di.t),c.lock?'잠김':di.n!=null?dlabel(di.n):'–',di.r?'r':'')}</div>`}
/* MD: 기한 · 내 항목 · 최근 공지 */
function co_mdTop(){const c=C(),di=dueInfo(c),mine=S.rows.filter(isMine).length,nt=S.talk.filter(x=>x.topic==='_notice').sort((a,b)=>(b.at||0)-(a.at||0))[0];
  let h=`<div class="box due${di.r?' r':''}"><div><b>${esc(di.t)}</b><br><span>${esc(di.s)}</span></div><div class="co-dr">${di.n!=null&&di.n>=0?`<span class="dn">${dlabel(di.n)}</span>`:''}${routeOK('collect-mine')?`<button type="button" class="co-mb" data-a="go" data-t="collect-mine">내 항목 ${mine}</button>`:''}</div></div>`,n='';
  if(nt)n=`<div class="co-nt"><span class="bd k">공지</span><p>${esc(nt.text)}</p><small>${tAgo(nt.at)}</small></div>`;
  return [h,n]}
function co_trow(m,tm,first){const rs=co_rowsOf(m.id),T=modTabs(m),nw=rs.filter(isNew).length,lt=rs.filter(r=>r.late).length,sd=rs.filter(r=>r.set).length,staff=A(),ph=cf_on();
  let goal=0,short=0;const tks=T.map(t=>{const n=rs.filter(r=>r.tab===t.n).length,mn=co_tmin(m,t);goal+=mn;if(mn&&n<mn)short++;return `<span class="co-tk${mn&&n<mn?' lo':''}">${esc(t.n)} <span><b>${n}</b>${mn&&n<mn?'/'+mn:''}</span></span>`});
  const tk=tks.length>8?tks.slice(0,8).join('')+`<span class="co-tk">+${tks.length-8}</span>`:tks.join(''),dn=co_dn(m.id+'|'),mine=staff?0:rs.filter(isMine).length;
  const st=(nw?`<span class="bd r">새 ${nw}</span>`:'')+(short?`<span class="bd r">채울 탭 ${short}</span>`:!rs.length?'<span class="bd">접수 전</span>':'')+(lt?`<span class="bd r">마감 후 ${lt}</span>`:'')+(m.set?'<span class="bd k">세팅 완료</span>':sd?`<span class="bd k">세팅 ${Math.round(sd/rs.length*100)}%</span>`:'')+(mine?`<span class="bd a">내 항목 ${mine}</span>`:'')+(dn?`<span class="bd co-bdd">저장 전 ${dn}</span>`:'');
  return `<tr class="${first?'g0':''}" data-a="openMod" data-id="${esc(m.id)}" role="button" tabindex="0"><td class="sec">${first?esc(tm):''}</td><td><b>${esc(m.name)}</b><small class="co-k">${esc(ph?(m.kind==='look'?'브랜드 1개 + 상품 3개':m.code||''):co_sub(m))}</small></td>${ph?'':`<td>${m.code?`<span class="co-code">${esc(m.code)}</span>`:`<span class="co-none">${staff?'확인 필요':'–'}</span>`}</td>`}<td><div class="co-tks">${tk}</div></td><td class="r"><span class="co-cnt"><b>${rs.length}</b>${goal?' / '+goal:''}</span></td><td class="st">${st}</td><td class="c">${IC.chev}</td></tr>`}
function co_mtable(){let last=null,body='';const sec=modSecs();co_mods().forEach(m=>{const s=sec[m.id]||'';body+=co_trow(m,s,s!==last);last=s});
  return `<div class="co-mtw"><table class="rt mods co-mt"><thead><tr><th style="width:76px">구분</th><th>모듈</th>${cf_on()?'':'<th style="width:140px">디자인 모듈</th>'}<th>탭별 수집</th><th class="r" style="width:92px">접수</th><th style="width:${cf_on()?118:180}px">상태</th><th style="width:30px"></th></tr></thead><tbody>${body}</tbody></table></div>`}
function co_mlist(){let tm='',lab='',out='',last='',grp='';const sec=modSecs();
  const flush=()=>{if(grp)out+=`<p class="gl">${esc(last||'상단')}</p><div class="alist">${grp}</div>`;grp=''};
  sortedMods().forEach(m=>{tm=lab=sec[m.id]||'';if(!ct(m)||m.kind==='live')return;if(lab!==last){flush();last=lab}
    const rs=co_rowsOf(m.id),nw=rs.filter(isNew).length,lt=rs.filter(r=>r.late).length;
    grp+=`<button type="button" class="ar" data-a="openMod" data-id="${esc(m.id)}">${modIco(m,tm)}<span><span class="t">${esc(m.name)}</span><span class="s">${esc([m.code,co_sub(m)].filter(Boolean).join(' · '))}</span><span class="bds">${nw?`<span class="bd r">새 ${nw}</span>`:''}${lt?`<span class="bd r">마감 후 ${lt}</span>`:''}${m.set?'<span class="bd k">세팅 완료</span>':''}</span></span><span class="r"><b style="font-size:17px">${rs.length}</b>${IC.chev}</span></button>`});
  flush();return out}
function co_asks(){const as=[...S.asks].sort((a,b)=>(b.at||0)-(a.at||0));if(!as.length)return '';
  return sh(`모듈 추가 제안 ${as.length}`,A()&&routeOK('plan-camp')?'<button type="button" class="lk" data-a="go" data-t="plan-camp">캠페인 기획에서 보기</button>':'')+`<div class="co-asks">${as.map(a=>`<div class="co-ask"><span class="co-ai">${IC.plus}</span><div><b>${esc(a.title||'제목 없음')}</b><small>${esc([[a.team,a.name].filter(Boolean).join(' '),(KINDS[a.kind]||{}).n,a.note].filter(Boolean).join(' · '))}</small></div><span class="bd${a.st==='반영'?' k':a.st==='보류'?'':' a'}">${esc(!a.st||a.st==='검토'?'검토 중':a.st)}</span></div>`).join('')}</div>`}
/* 목록 · 상세를 머리 / 위 / 본문으로 나눠 돌려줌 (왼쪽 화면은 그대로 두고 나머지만 바꾸려고) */
const co_phBtn=()=>cf_can()&&!cf_on()?'<button type="button" class="pill" data-a="cfPh">화면 보며 등록</button>':'';
function co_parts(){if(S.view&&S.view.t==='mod'){const m=modById(S.view.id);if(m&&m.id[0]!=='_'&&ct(m)&&m.kind!=='live')return co_detail(m)}return co_list()}
function co_list(){if(S.ui.ed==='grid')S.ui.ed='';const c=C(),staff=A(),e=cf_E(),ed=e&&!e.only,has=co_all().length>0;let right='';
  if(ed)right='';
  else if(staff&&!S.ro)right=co_phBtn()+(has?'<button type="button" class="ed-b" data-a="cfEdit">'+IC.pen+'양식 수정</button><button type="button" class="pill" data-a="coXlsx">엑셀 가져오기</button><button type="button" class="pill" data-a="coTsvAll">전체 표 복사</button>':'')+`<button type="button" class="pill" data-a="talkNew" data-k="_notice">공지</button>`+(ADM()?`<button type="button" class="pill${c.lock?' k':''}" data-a="coLock">${c.lock?'잠금 해제':'취합 잠그기'}</button>`:'');
  else if(!staff)right=co_phBtn()+(canW()?'<button type="button" class="pill" data-a="coAskNew">모듈 추가 제안</button>':'');
  const p={head:head('상품',right),top:'',body:''},ro=S.ro?'<p class="err">보기 전용이에요</p>':'';
  if(ed){p.body='<div id="cfEdit">'+cf_edHTML()+'</div>';return p}
  const tp=x=>`<div class="co-tp">${co_info()}${x}</div>${ro}`;p.top=tp('');
  if(!S.got.mods||!S.got.rows){p.body='<p class="empty">불러오는 중이에요</p>';return p}
  if(!has){p.body=(staff&&!S.ro?cf_startHTML():'<p class="empty">취합 준비 중이에요</p>')+co_asks();return p}
  const mt=staff?null:co_mdTop();p.top=staff?tp(co_stats()):tp(mt[0])+mt[1];
  p.body=cf_topHTML()+(DESK.matches?co_mtable():co_mlist())+co_asks();return p}
/* 모듈 상세 (상품 화면 안 · S.view={t:'mod', id}) */
function co_detail(m){const tm=modTime(m),list=co_mods(),i=list.findIndex(x=>x.id===m.id),pv=i>0?list[i-1]:null,nx=i>=0?list[i+1]:null;
  const nb=(x,ic,l)=>x?`<button type="button" class="co-nv" data-a="openMod" data-id="${esc(x.id)}" title="${esc(x.name)}" aria-label="${l}">${ic}</button>`:`<button type="button" class="co-nv" disabled aria-label="${l}">${ic}</button>`;
  const ey=`<button type="button" class="co-crumb" data-a="coBack">${IC.left}<span>상품</span></button><span class="co-ey">${esc([tm,(KINDS[m.kind]||{}).n,m.code].filter(Boolean).join(' · '))}</span>`;
  const e=cf_E(),ed=e&&e.only===m.id;let h='';const hd=head(m.name,(ed?'':co_phBtn()+(A()&&!S.ro?`<button type="button" class="ed-b" data-a="cfEdit" data-id="${esc(m.id)}">${IC.pen}양식 수정</button>`:''))+`<span class="co-pn">${nb(pv,IC.left,'이전 모듈')}${nb(nx,IC.right,'다음 모듈')}</span>`,ey);
  if(S.ro)h+='<p class="err">보기 전용이에요</p>';
  else if(!A()&&(!canW()||isLate()))h+=`<p class="co-lock">${esc(dueInfo(C()).t)}${canW()?' · 지금 쓰면 마감 후 항목으로 표시돼요':''}</p>`;
  if(!S.got.rows)h+='<p class="empty">불러오는 중이에요</p>';
  else h+=ed?'<div id="cfEdit">'+cf_edHTML()+'</div>':co_body(m);
  return {head:hd,top:'',body:h}}

/* ───────── 혜택 · 이벤트: 수정을 누르면 그 자리에서 고치는 줄 (관리자 · 담당자 · 자동 저장) ───────── */
/* camps.benefits · camps.events: "a | b | c" 줄 (새 칸은 항상 끝에 붙임) · camps.benefitNotes: 유의사항 한 줄에 하나 */
const co_LN={benefits:['혜택','조건'],benefitNotes:['유의사항'],events:['이름','참여 조건','경품','발표 · 지급','상태','예상 비용','유의사항']};
/* 수정 · 완료를 한 번에 여닫는 묶음 */
const co_LNG={benefits:['benefits','benefitNotes'],events:['events']};
/* 고치는 줄은 그 기획전에만 (다른 기획전으로 바꾸면 닫힘) */
const co_lnRows=k=>{const s=S.ui.co_ln;return s&&s._c===S.cid?s[k]:undefined};
/* 예상 비용 합계: 300만원 · 1,200,000원 · 1억 2천만 처럼 숫자로 읽히는 것만 · 하나라도 못 읽으면 합계 안 보임 */
/* 금액 글자 → 원 · 억/만 묶음 안의 천·백·십을 먼저 더한 뒤 묶음 단위를 곱함 (2천5백만 = 2,500만) · 읽을 수 없으면 null */
function co_amt(s){s=String(s||'').replace(/[\s,]/g,'').replace(/원$/,'');if(!/^\d/.test(s))return null;
  const re=/((?:\d+(?:\.\d+)?[천백십]?)+)(억|만)?/y,su={천:1e3,백:100,십:10};let t=0;
  while(re.lastIndex<s.length){const at=re.lastIndex,m=re.exec(s);if(!m||re.lastIndex===at)return null;let g=0;
    for(const x of m[1].matchAll(/(\d+(?:\.\d+)?)([천백십]?)/g))g+=parseFloat(x[1])*(su[x[2]]||1);
    t+=g*({억:1e8,만:1e4}[m[2]]||1);if(!m[2]&&re.lastIndex<s.length)return null}
  return Math.round(t)}
function co_amtTxt(n){if(n>=1e4&&n%1e4===0){const e=Math.floor(n/1e8),r=(n%1e8)/1e4;return [e?e.toLocaleString('ko-KR')+'억':'',r?r.toLocaleString('ko-KR')+'만':''].filter(Boolean).join(' ')+'원'}return n.toLocaleString('ko-KR')+'원'}
function co_evTot(ev){const cs=ev.map(r=>String(r[5]||'').trim()).filter(Boolean);if(cs.length<2)return '';const v=cs.map(co_amt);return v.some(x=>x==null)?'':co_amtTxt(v.reduce((a,b)=>a+b,0))}
function co_lnGrid(k){const cols=co_LN[k],rows=co_lnRows(k)||[],PH={benefits:['예) 자사 7% 즉시할인','조건 (선택)'],benefitNotes:['예) 일부 브랜드 제외']}[k];
  const ta=(r,i,j)=>`<textarea rows="1" data-coln="${k}" data-i="${i}" data-j="${j}"${j?'':' class="b"'} placeholder="${esc(PH?PH[j]||'':'')}" aria-label="${esc(cols[j])}" spellcheck="false">${esc(r[j]||'')}</textarea>`;
  return `<div class="gx">${rows.map((r,i)=>`<div class="co-lc">${cols.map((c,j)=>`<label${PH?' class="f"':''}>${PH?'':`<span>${esc(c)}</span>`}${ta(r,i,j)}</label>`).join('')}<button type="button" class="co-x" data-a="coLnDel" data-k="${k}" data-i="${i}" title="삭제" aria-label="삭제">${IC.x}</button></div>`).join('')}<div class="co-bar" style="position:static;padding:2px 0 4px;background:none"><button type="button" class="lk co-add" data-a="coLnAdd" data-k="${k}">${IC.plus}${{benefits:'혜택',benefitNotes:'유의사항',events:'이벤트'}[k]} 추가</button><span class="co-sp"></span><span class="co-lst" data-colnst="${k}"></span></div></div>`}
/* 고치던 줄 → 저장할 글자 (표에 없는 뒤쪽 칸도 그대로) · st._b = 고치기 시작할 때의 값 */
const co_lnTxt=(k,rows)=>{const n=co_LN[k].length,cl=x=>String(x||'').replace(/\|/g,'/').replace(/\s*\n\s*/g,' ').trim();return rows.filter(r=>r.slice(0,n).some(cl)).map(r=>r.map(cl).join(' | ').replace(/( \| )+$/,''))};
let co_lnT=0;
/* 수정을 누른 순간의 값으로 고칠 줄을 만듦 · 보기 상태면 비움 */
function co_lnOn(k){const on=A()&&edOn('ln:'+k),ks=co_LNG[k];if(!S.ui.co_ln||S.ui.co_ln._c!==S.cid)S.ui.co_ln={_c:S.cid};const st=S.ui.co_ln;
  if(!on){ks.forEach(x=>{delete st[x]});return false}
  if(!st[k]){ks.forEach(x=>{const n=co_LN[x].length,rows=L(C()[x]).map(l=>{const a=SP(l);return co_LN[x].map((y,j)=>a[j]||'').concat(a.slice(n))});if(!rows.length)rows.push(co_LN[x].map(()=>''));st[x]=rows;(st._b||(st._b={}))[x]=JSON.stringify(co_lnTxt(x,rows))});S.ui.co_lnF={k,i:0,j:0}}
  return true}
function co_lnInput(el){const rows=co_lnRows(el.dataset.coln),i=+el.dataset.i,j=+el.dataset.j;if(!rows||!rows[i])return;rows[i][j]=el.value;const st=document.querySelector(`[data-colnst="${el.dataset.coln}"]`);if(st)st.textContent='수정 중';clearTimeout(co_lnT);co_lnT=setTimeout(()=>co_lnSave(el.dataset.coln),800)}
async function co_lnSave(k){const rows=co_lnRows(k),c=C();if(!rows||!c||!A()||S.ro)return true;clearTimeout(co_lnT);
  const B=S.ui.co_ln._b,mine=co_lnTxt(k,rows),js=JSON.stringify(mine),st=()=>document.querySelector(`[data-colnst="${k}"]`);if(js===B[k]){if(st())st().textContent='';return true}
  /* 내가 바꾼 것만 반영 · 그사이 다른 담당자가 넣거나 지운 줄은 그대로 */
  const b0=JSON.parse(B[k]),cur=L(c[k]),lines=mine.filter(x=>!b0.includes(x)||cur.includes(x)).concat(cur.filter(x=>!b0.includes(x)&&!mine.includes(x)));
  if(st())st().textContent='저장 중';const ok=await W.upd('camps/'+c.id,{[k]:lines});if(ok)B[k]=js;if(st())st().textContent=ok?'저장됨':'저장하지 못했어요';return ok}
function co_lnNext(el){const k=el.dataset.coln,i=+el.dataset.i,j=+el.dataset.j,at=(a,b)=>document.querySelector(`[data-coln="${k}"][data-i="${a}"][data-j="${b}"]`),nx=at(i,j+1)||at(i+1,0);if(nx){nx.focus();nx.select();return}
  const rows=co_lnRows(k);if(!rows)return;rows.push(co_LN[k].map(()=>''));S.ui.co_lnF={k,i:rows.length-1,j:0};el.blur();sched()}
/* 예상 비용은 관리자 · 담당자에게만 · 예상 비용 · 유의사항은 적었을 때만 */
const co_evCards=ev=>ev.length?`<div class="${DESK.matches?'evgrid':''}">${ev.map(([n,cd,pz,dt,st,cs,nt])=>`<div class="box"><h3>${esc(n)} ${st?`<span class="bd${/미정|확인|전$/.test(st)?' r':' k'}">${esc(st)}</span>`:''}</h3><dl class="kv2"><dt>참여 조건</dt><dd>${esc(cd||'-')}</dd><dt>경품</dt><dd>${esc(pz||'-')}</dd><dt>발표 · 지급</dt><dd>${esc(dt||'-')}</dd>${cs&&A()?`<dt>예상 비용</dt><dd>${esc(cs)}</dd>`:''}${nt?`<dt>유의사항</dt><dd>${esc(nt)}</dd>`:''}</dl></div>`).join('')}</div>`:'<p class="note">등록된 이벤트가 없어요</p>';

/* ───────── 혜택 · 라이브 · 이벤트 · 내 항목 ───────── */
function co_benefit(){const c=C(),on=co_lnOn('benefits');
  let l=sh('전관 혜택',A()?edBtn('ln:benefits'):'',1);
  if(on)l+=co_lnGrid('benefits')+'<p class="co-lt">유의사항</p>'+co_lnGrid('benefitNotes');
  else{const bn=L(c.benefits).map(SP),nt=L(c.benefitNotes),xr=L(c.exclRef);
    l+=`<div class="box co-bn">${bn.length?`<div class="co-bnl">${bn.map(([a,b])=>`<b>${esc(a)}</b><span>${esc(b||'')}</span>`).join('')}</div>`:'<p style="margin:0">확정 전이에요</p>'}${nt.length?`<div class="co-bnt"><b>유의사항</b><ul>${nt.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}${xr.length?`<details class="co-xr"><summary>이미 적립에서 제외된 브랜드 ${xr.length}개</summary><p>${esc(xr.map(x=>SP(x).reverse().filter(Boolean).join(' ')).join(' · '))}</p></details>`:''}</div>`}
  const r=!S.got.rows?'<p class="empty">불러오는 중이에요</p>':sh('혜택 취합','',1)+(!A()&&!canW()?`<p class="co-lock">${esc(dueInfo(c).t)}</p>`:'')+co_body(PSEUDO._benefit);
  return head('혜택','')+`<div class="co-2"><div>${l}</div><div>${r}</div></div>`}
function co_live(){const lv=sortedMods().filter(m=>m.kind==='live'),list=lv.length?lv:[PSEUDO._live];let h=head('라이브','');
  if(!S.got.mods||!S.got.rows)return h+'<p class="empty">불러오는 중이에요</p>';
  if(!A()&&!canW())h+=`<p class="co-lock">${esc(dueInfo(C()).t)}</p>`;
  return h+list.map((m,i)=>(lv.length>1?sh(esc(m.name),'',i===0):'')+co_body(m)).join('')}
function co_event(){const c=C(),on=co_lnOn('events'),ev=L(c.events).map(SP),tot=!on&&A()?co_evTot(ev):'',ed=A()?edBtn('ln:events'):'';
  const l=sh('기획전 이벤트',tot?`<span class="co-shr"><span class="co-evt">예상 비용 합계<b>${esc(tot)}</b></span>${ed}</span>`:ed,1)+(on?co_lnGrid('events'):co_evCards(ev));
  const r=!S.got.rows?'<p class="empty">불러오는 중이에요</p>':sh('팀 이벤트 제안','',1)+co_body(PSEUDO._event);
  return head('이벤트','')+`<div class="co-2"><div>${l}</div><div>${r}</div></div>`}
/* 내 항목 (MD) · 모듈별로 같은 입력 표 (탭도 고칠 수 있음) */
function co_mine(){let h=head('내 항목','');if(!S.got.rows)return h+'<p class="empty">불러오는 중이에요</p>';const mine=S.rows.filter(isMine);
  if(!mine.length)return h+'<div class="co-e0"><span>작성한 항목이 없어요</span><button type="button" class="ed-b on" data-a="go" data-t="collect-products">상품 등록하기</button></div>';
  h+=`<div class="co-st w">${[['작성',mine.length],['세팅 완료',mine.filter(r=>r.set).length],['마감 후',mine.filter(r=>r.late).length]].map(([l,v],i)=>`<div${i===2&&v?' class="r"':''}><small>${l}</small><b>${v}</b></div>`).join('')}</div>`;
  if(!canW())h+=`<p class="co-lock" style="margin-top:12px">${esc(dueInfo(C()).t)}</p>`;
  const order=sortedMods().map(m=>m.id).concat(['_benefit','_live','_event']);
  const ids=[...new Set(mine.map(r=>r.mod))].sort((a,b)=>{const x=order.indexOf(a),y=order.indexOf(b);return (x<0?999:x)-(y<0?999:y)});
  ids.forEach(id=>{const real=modById(id),m=real||{id,name:'삭제된 모듈',tabs:[]},T=modTabs(m).map(t=>t.n);
    const g=co_ctx('mine|'+id,m,{tabCol:true,allowNew:false,rows:()=>S.rows.filter(r=>r.mod===id&&isMine(r)).sort((a,b)=>T.indexOf(a.tab)-T.indexOf(b.tab)||co_byAt(a,b))});
    const sub=[S.mods.some(x=>x.id===id)?modTime(m):'',m.code].filter(Boolean).join(' · ');
    h+=`<div class="co-gh">${real?`<button type="button" class="co-ghb" data-a="openMod" data-id="${esc(id)}">${esc(m.name)}${IC.chev}</button>`:`<b class="co-ghb">${esc(m.name)}</b>`}${sub?`<span>${esc(sub)}</span>`:''}</div>`+co_grid(g)});
  return h}

/* ───────── 검색 ───────── */
function co_mark(s,q){s=String(s==null?'':s);if(!q)return esc(s);const lo=s.toLowerCase();let out='',i=0,j;while((j=lo.indexOf(q,i))>=0){out+=esc(s.slice(i,j))+'<mark class="co-mk">'+esc(s.slice(j,j+q.length))+'</mark>';i=j+q.length}return out+esc(s.slice(i))}
function co_search(){const q=String(S.q||'').trim().toLowerCase();let h=head('검색','');
  if(!q)return h+'<p class="empty">브랜드, 상품코드, 상품명으로 찾아요</p>';
  const hit=x=>String(x==null?'':x).toLowerCase().includes(q);
  const ms=sortedMods().filter(m=>ct(m)&&(hit(m.name)||hit(m.code)||hit((m.head||{}).title)||(m.tabs||[]).some(t=>hit(t.n))));
  const rs=S.rows.filter(r=>Object.values(r.f||{}).some(hit)||hit(r.memo)||hit(r.team)||hit(r.name));
  if(ms.length)h+=sh(`모듈 ${ms.length}개`,'',1)+`<div class="alist">${ms.map(m=>`<button type="button" class="ar" data-a="openMod" data-id="${esc(m.id)}">${modIco(m,modTime(m))}<span><span class="t">${co_mark(m.name,q)}</span><span class="s">${esc([m.code,(KINDS[m.kind]||{}).n].filter(Boolean).join(' · '))}</span></span><span class="r">${IC.chev}</span></button>`).join('')}</div>`;
  h+=sh(`항목 ${rs.length}건`,'',!ms.length);
  if(!rs.length)return h+'<p class="empty">찾는 항목이 없어요</p>';
  h+=`<div class="tw"><table class="rt"><thead><tr><th>모듈</th><th>탭</th><th>브랜드</th><th>상품코드</th><th>상품명 · 내용</th><th>작성</th><th>상태</th></tr></thead><tbody>${rs.slice(0,300).map(r=>{const m=modById(r.mod)||{id:r.mod,name:'삭제된 모듈',tabs:[]},f=r.f||{},ti=modTabs(m).findIndex(t=>t.n===r.tab);
    return `<tr data-a="openMod" data-id="${esc(r.mod)}" data-i="${ti}" data-hl="${esc(r.id)}" tabindex="0" role="button"><td class="nw">${esc(m.name)}</td><td class="nw">${esc(r.tab)}</td><td class="nw">${co_mark(f.brand||f.title||'',q)}</td><td class="mono">${co_mark(f.code||f.cid||f.bc||'',q)}</td><td class="w">${co_mark(f.name||f.body||f.copy||f.note||r.memo||'',q)}</td><td class="au">${esc([r.team,r.name].filter(Boolean).join(' '))}</td><td class="st">${r.set?'<span class="bd k">세팅 완료</span>':''}${r.late?'<span class="bd r">마감 후</span>':''}</td></tr>`}).join('')}</tbody></table></div>`;
  return h+(rs.length>300?'<p class="note">300건까지 보여요</p>':'')}

/* ───────── 표 복사 · 엑셀 가져오기 ───────── */
function co_tsvOf(m){const F=co_F(m),T=modTabs(m).map(t=>t.n),rs=co_rowsOf(m.id).sort((a,b)=>T.indexOf(a.tab)-T.indexOf(b.tab)||co_byAt(a,b));
  return [['구분','모듈','탭',...F.map(x=>x[1]),'메모','팀','작성자','세팅','수정'],...rs.map(r=>[modTime(m),m.name,r.tab,...F.map(([x])=>(r.f||{})[x]==null?'':(r.f||{})[x]),r.memo||'',r.team||'',r.name||'',r.set?'완료':'',r.chg&&r.chg.length?'수정됨':''])].map(a=>a.map(x=>String(x).replace(/[\t\n]/g,' ')).join('\t')).join('\n')}
const co_XH={'브랜드명':'brand','상품코드':'code','상품명':'name','MD프로모션':'promo','이미지 업로드':'img','행사명':'title','콘텐츠 ID':'cid','내용':'body','행사기간':'period','판매가':'price','런치 딜 혜택가':'deal','구매 가능 수량(개)':'qty','라이브 URL':'url','라이브 소구 문구':'copy','방송 일시':'when','카테고리 구분':'tab','LOOK 구분':'tab','일자':'tab'};
function co_loadXLSX(){return new Promise((ok,no)=>{if(window.XLSX)return ok(window.XLSX);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=()=>ok(window.XLSX);s.onerror=()=>no(new Error('load'));document.head.appendChild(s)})}
function co_xlParse(wb){const X=window.XLSX,name=wb.SheetNames.find(n=>/모듈별/.test(n))||wb.SheetNames.find(n=>{const ws=wb.Sheets[n];return Object.keys(ws).some(k=>ws[k]&&typeof ws[k].v==='string'&&ws[k].v.startsWith('■'))});if(!name)return null;
  const grid=X.utils.sheet_to_json(wb.Sheets[name],{header:'A',blankrows:true,defval:'',raw:false}),secs=[],V=(r,c)=>String(r[c]==null?'':r[c]).trim();let cur=null,hdr=null,tab='';
  grid.forEach((r,i)=>{const e=V(r,'E');
    if(e.startsWith('■')){cur={title:e.slice(1).trim(),rows:[]};secs.push(cur);hdr=null;tab='';return}
    if(e==='No.'){hdr={};'FGHIJKLM'.split('').forEach(c=>{const x=V(r,c);if(co_XH[x])hdr[co_XH[x]]=c});return}
    if(!cur||!hdr||e==='0')return;
    const f0=V(r,'F');if(f0){let t=f0.split('\n')[0].trim();if(/^\d+\/\d+/.test(t))t=t.replace(/^(\d+)\/(\d+)/,'$1.$2');tab=t}
    const f={};Object.entries(hdr).forEach(([k,c])=>{if(k!=='tab'){const x=V(r,c);if(x&&x!=='-')f[k]=x}});
    if(!['brand','code','name','title','url','copy','body'].some(k=>f[k]))return;
    let memo='';['name','code'].forEach(k=>{if(/^추후\s*기재$/.test(f[k]||'')){delete f[k];memo='상품 추후 기재'}});
    if(f.promo&&/^[XxOo]$/.test(f.promo))delete f.promo;
    if(f.code)f.code=f.code.toUpperCase().replace(/\s/g,'');
    if(!f.code&&!f.name&&f.brand&&!memo)memo='상품 추후 기재';
    cur.rows.push({tab,f,memo,no:e,xr:i+1})});
  return secs.filter(s=>s.rows.length)}
function co_xlGuess(title){const ex=sortedMods().filter(m=>ct(m)&&m.xl&&title.startsWith(m.xl)).sort((a,b)=>b.xl.length-a.xl.length)[0];if(ex)return ex.id;
  const tm=(title.match(/\d{1,2}:\d{2}/)||[''])[0];let best='',bs=0,cur='';const sec=modSecs();
  sortedMods().forEach(m=>{const hh=m.head||{};cur=sec[m.id]||'';if(!ct(m))return;let s=0;if(tm&&cur===tm)s+=2;
    [m.name,hh.title,hh.label,...(m.tabs||[]).map(t=>t.n)].join(' ').split(/[\s·,&]+/).filter(w=>w.length>1).forEach(w=>{if(title.includes(w))s+=1});
    if(/LOOK/.test(title)&&m.kind==='look')s+=3;if(/기획전/.test(title)&&ct(m)==='banner')s+=2;if(/DEAL|딜/.test(title)&&m.kind==='deal')s+=3;if(/LIVE/.test(title)&&m.kind==='live')s+=3;if(/PICK/.test(title)&&m.kind==='pick')s+=3;
    if(s>bs){bs=s;best=m.id}});
  return bs>=3?best:''}
const co_xlKey=(mod,tab,f)=>[mod,tab,pcode(f.code)||(String(f.brand||f.title||'')+'|'+String(f.name||f.body||f.copy||''))].join('§');
function co_xlSheet(){if(!A()||S.ro)return;co_XL=null;
  sheet({t:'엑셀 가져오기',ok:null,ios:true,cls:'x',html:grp(`<label class="fl"><span>MD 취합 엑셀 (.xlsx)</span><input type="file" name="file" accept=".xlsx,.xls" id="coXf"></label>`,'','같은 상품코드가 이미 있으면 건너뛰어요.')+'<div id="coXo"></div>',
    onOpen:b=>{b.querySelector('#coXf').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;const out=b.querySelector('#coXo');out.innerHTML='<p class="note">파일을 읽고 있어요</p>';
      try{const X=await co_loadXLSX(),wb=X.read(await file.arrayBuffer(),{type:'array'}),secs=co_xlParse(wb);
        if(!secs||!secs.length){out.innerHTML='<p class="err">취합 구역(■)을 찾지 못했어요. 모듈별 행사 취합 시트가 있는 파일인지 확인해 주세요.</p>';return}
        co_XL={secs,name:file.name};const opts=[['','넣지 않음'],...sortedMods().filter(m=>ct(m)).map(m=>[m.id,[modTime(m),m.name].filter(Boolean).join(' ')])];
        out.innerHTML=grp(secs.map((s,i)=>{const gs=co_xlGuess(s.title);return `<label class="fl"><span>${esc(s.title)} · ${s.rows.length}건</span><select name="map${i}">${opts.map(([a,b2])=>`<option value="${esc(a)}"${a===gs?' selected':''}>${esc(b2)}</option>`).join('')}</select></label>`}).join(''),'구역 → 모듈');
        if(SH){SH.ok='가져오기';[$('#shOk'),$('#shOk2')].forEach(x=>{if(x){x.hidden=false;x.textContent='가져오기'}});if($('#shV'))$('#shV').hidden=false}}
      catch(err){out.innerHTML='<p class="err">파일을 읽지 못했어요. 엑셀 파일(.xlsx)인지 확인해 주세요.</p>'}})},
    onOk:async(f,v)=>{if(!co_XL)return false;const have=new Set(S.rows.map(r=>co_xlKey(r.mod,r.tab,r.f||{}))),todo=[];
      co_XL.secs.forEach((s,i)=>{const mid=v['map'+i],m=mid&&modById(mid);if(!m)return;const T=modTabs(m).map(t=>t.n),dealN={};
        s.rows.forEach(r=>{const tab=T.find(t=>t===r.tab)||T.find(t=>r.tab&&(t.startsWith(r.tab)||r.tab.startsWith(t)))||(T.length===1?T[0]:r.tab||T[0]),f2={...r.f};
          if(m.kind==='deal'){dealN[tab]=(dealN[tab]||0)+1;f2.rank=dealN[tab]+'순위'}
          const k=co_xlKey(mid,tab,f2);if(have.has(k))return;have.add(k);todo.push({mod:mid,tab,f:f2,memo:[r.memo,m.kind==='rank'&&r.no?'엑셀 No. '+r.no:''].filter(Boolean).join(' · ')})})});
      if(!todo.length){toast('새로 넣을 항목이 없어요');return true}
      if(!(await ask(`${todo.length}건을 넣을까요?`,'같은 상품코드가 이미 있는 항목은 건너뛰어요.','넣기')))return false;
      const now=Date.now(),team='엑셀 취합';let n=0;
      for(let i=0;i<todo.length;i+=10){const res=await Promise.all(todo.slice(i,i+10).map((x,j)=>W.set('rows/'+co_id('x'),{camp:S.cid,mod:x.mod,tab:x.tab,f:x.f,memo:x.memo,team,name:'',uid:'',at:now+i+j,upd:now+i+j,chg:[],prev:{},ed:'',late:false,set:false,src:'xlsx'})));
        n+=res.filter(Boolean).length;if(res.some(x=>!x))break;if(todo.length>20)toast(`${n} / ${todo.length}건 넣는 중`)}
      toast(`${n}건을 넣었어요`);co_XL=null;return true},
    onClose:()=>{co_XL=null}})}

/* ───────── 모듈 추가 제안 (MD) ───────── */
function co_askSheet(){if(!WHO())return meSheet(co_askSheet);const ms=sortedMods();
  const kinds=Object.entries(KINDS).filter(([,v])=>v.c).map(([k,v])=>[k,co_lb(v.n)]);
  sheet({t:'모듈 추가 제안',ok:'보내기',ios:true,
    html:`<div class="grp"><label class="fl"><span>모듈 제목</span><input name="title" placeholder="예: 겨울 아우터 특가 배너" autofocus></label></div><p class="gt">유형</p>${chips('kind',kinds,'bslide')}<div class="grp">${ms.length?fse('after','넣을 위치 (이 모듈 뒤)',(ms[ms.length-2]||ms[0]).id,ms.map(m=>[m.id,[modTime(m),m.name].filter(Boolean).join(' ')])):''}${fta('note','넣고 싶은 내용 (브랜드 · 상품 · 기획전 ID)','')}</div>`,
    onOk:(f,v)=>{if(!v.title){toast('모듈 제목을 적어 주세요');return false}const w=WHO();if(!w)return false;
      return W.set('asks/'+co_id('a'),{camp:S.cid,after:v.after||'',kind:chipVal(v,'kind')||'bslide',title:v.title,note:v.note||'',team:w.team,name:w.name,uid:S.uid||'',at:Date.now(),st:'검토'}).then(ok=>{if(ok)toast('제안을 보냈어요');return ok})}})}

/* 콘텐츠 ID 저장 (관리자 · 담당자) */
async function co_cidSave(el){const c=C();if(!c||!A()||S.ro)return;const v=String(el.value||'').replace(/\s/g,'');
  if(v&&!/^\d+$/.test(v)){toast('콘텐츠 ID는 숫자만 적어 주세요');el.value=c.contentId||'';return}
  if(v===String(c.contentId==null?'':c.contentId))return;if(await W.upd('camps/'+c.id,{contentId:v}))toast(v?'콘텐츠 ID를 저장했어요':'콘텐츠 ID를 지웠어요')}

/* ───────── 모듈 열기 (투데이 · 검색 · 목록에서 사용) ─────────
   openMod(모듈id, 탭 번호, 강조할 행 id) · 혜택 · 이벤트 · 라이브는 각 화면으로 */
function openMod(id,i,hl){if(!id)return;
  if(S.route==='collect-products'&&S.ui.ed==='grid'&&S.view&&S.view.t==='mod'&&S.view.id!==id){edEnd().then(ok=>{if(ok)openMod(id,i,hl)});return}
  co_blur();const m=modById(id);if(i!=null&&i!==''&&+i>=0)S.sel[id]=+i;if(hl)S.ui.co_hl={id:String(hl),t:Date.now(),done:false};
  const r=id==='_benefit'?'collect-benefit':id==='_event'?'collect-event':(id==='_live'||(m&&m.kind==='live'))?'collect-live':'collect-products';
  if(r!=='collect-products'){go(r);return}
  if(S.route!=='collect-products')S.y=0;else if(!(S.view&&S.view.t==='mod'))S.y=window.scrollY;const v={t:'mod',id};
  if(location.hash.slice(1)==='collect-products'){S.route='collect-products';S.view=v;sched();window.scrollTo(0,0)}else{S.pv=v;go('collect-products')}}

/* ───────── 화면 등록 ───────── */
VIEWS['collect-products']=()=>{const p=co_parts();return p.head+cf_wrap(p.top,p.body)};
VIEWS['collect-benefit']=()=>co_benefit();
VIEWS['collect-live']=()=>co_live();
VIEWS['collect-event']=()=>co_event();
VIEWS['collect-mine']=()=>co_mine();
VIEWS.search=()=>co_search();
/* 다시 그린 뒤: 표 스크롤 위치 · 이어서 입력할 칸 · 검색에서 온 행 강조 */
function co_after(){const sx=S.ui.co_sx||{};document.querySelectorAll('.co-gw[data-cogw]').forEach(w=>{const s=sx[w.dataset.cogw];if(s){w.scrollLeft=s[0];w.scrollTop=s[1]}});
  const f=S.ui.co_focus;if(f){S.ui.co_focus=null;const el=document.querySelector(`[data-g="${f.g}"][data-r="${CSS.escape(f.r)}"][data-f="${CSS.escape(f.f)}"]`);if(el){el.focus({preventScroll:true});if(el.select)el.select();el.scrollIntoView({block:'nearest'})}}
  const fo=S.ui.co_foc;if(fo){S.ui.co_foc=null;const w=document.querySelector(`[data-cogw="${fo}"]`),el=w&&([...w.querySelectorAll('tr.co-n input')][0]||w.querySelector('[data-f]'));if(el){el.focus({preventScroll:true});const tr=el.closest('tr');if(tr.offsetTop>w.clientHeight-60)w.scrollTop=tr.offsetTop-w.clientHeight/2}}
  if(edOn('cid')&&!S.ui.co_cidF){S.ui.co_cidF=1;const el=$('.co-cid');if(el){el.focus();el.select()}}else if(!edOn('cid'))S.ui.co_cidF=0;
  const lf=S.ui.co_lnF;if(lf){S.ui.co_lnF=null;const el=document.querySelector(`[data-coln="${lf.k}"][data-i="${lf.i}"][data-j="${lf.j||0}"]`);if(el)el.focus()}
  const h=S.ui.co_hl;if(h&&!h.done){const tr=document.querySelector(`.co-grid tr[data-row="${CSS.escape(h.id)}"]`);if(tr){h.done=true;setTimeout(()=>tr.scrollIntoView({block:'center',behavior:'smooth'}),60)}}}
['collect-benefit','collect-live','collect-event','collect-mine','search'].forEach(r=>{AFTER[r]=co_after});

/* ───────── 동작 ───────── */
Object.assign(ACT,{
  openMod:el=>openMod(el.dataset.id,el.dataset.i,el.dataset.hl),
  coAskNew:()=>co_askSheet(),
  coBack:()=>{co_blur();S.view=null;sched();const y=S.y||0;setTimeout(()=>window.scrollTo(0,y),100)},
  coTab:el=>{co_blur();S.sel[el.dataset.id]=+el.dataset.i;sched()},
  coSave:el=>co_save(el.dataset.gid),
  coRevert:async el=>{const g=co_GI[el.dataset.gid];if(!g)return;co_blur();if(!(await ask('저장하지 않은 내용을 되돌릴까요?','','되돌리기',1)))return;const d=co_dr(g.key);d.e={};d.n=[];sched()},
  coAddRow:el=>{const g=co_GI[el.dataset.gid];if(!g||!co_showNew(g))return;co_blur();const y=co_newRow();y.kp=1;co_dr(g.key).n.push(y);S.ui.co_focus={g:g.gid,r:'n:'+y.k,f:co_first(g)};sched()},
  coNewDel:el=>{const g=co_GI[el.dataset.gid];if(!g)return;co_blur();const d=co_dr(g.key),i=d.n.findIndex(x=>x.k===el.dataset.n);if(i>=0)d.n.splice(i,1);sched()},
  coRowSet:el=>{if(!A())return;co_blur();const r=S.rows.find(x=>x.id===el.dataset.id);if(r)W.upd('rows/'+r.id,{set:!r.set,setAt:Date.now()})},
  coRowDel:async el=>{const r=S.rows.find(x=>x.id===el.dataset.id);if(!r||S.ro||!canEditRow(r))return;co_blur();const t=co_rowTxt(r,ct(modById(r.mod)))[0];
    if(!(await ask('항목을 삭제할까요?',t||'','삭제',1)))return;if(await W.del('rows/'+r.id)){Object.values(S.ui.co_draft||{}).forEach(d=>{delete d.e[r.id]});toast('삭제했어요')}},
  coSeen:el=>{const s=seenMap();s[el.dataset.id]=Date.now();LS.set('seen',s);co_blur();sched();toast('모두 확인했어요')},
  coSetTab:async el=>{if(!A())return;const m=modById(el.dataset.id);if(!m)return;co_blur();const t=modTabs(m)[co_tabI(m)],rs=co_rowsOf(m.id,t.n).filter(r=>!r.set);if(!rs.length){toast('세팅할 항목이 없어요');return}
    if(!(await ask(`${t.n} ${rs.length}건을 세팅 완료로 표시할까요?`,'','표시')))return;let n=0;
    for(let i=0;i<rs.length;i+=8){const res=await Promise.all(rs.slice(i,i+8).map(r=>W.upd('rows/'+r.id,{set:true,setAt:Date.now()})));n+=res.filter(Boolean).length;if(res.some(x=>!x))break}
    toast(`${n}건 세팅 완료`)},
  coTsv:el=>{const m=modById(el.dataset.id);if(m)copy(co_tsvOf(m),'표를 복사했어요. 엑셀에 붙여 넣어 주세요')},
  coTsvAll:()=>{const ms=[...sortedMods().filter(m=>ct(m)),PSEUDO._benefit,PSEUDO._live,PSEUDO._event];copy(ms.map(co_tsvOf).filter(t=>t.split('\n').length>1).join('\n\n')||'작성된 항목이 없어요','전체 표를 복사했어요')},
  coPath:el=>{const m=modById(el.dataset.id);if(m)copy(fullFolder(m),'경로를 복사했어요')},
  coLock:async()=>{const c=C();if(!c||!ADM())return;co_blur();if(!c.lock&&!(await ask('취합을 잠글까요?','MD는 더 추가하거나 고칠 수 없어요. 메시지는 남길 수 있어요.','잠그기')))return;if(await W.upd('camps/'+c.id,{lock:!c.lock}))toast(c.lock?'잠금을 풀었어요':'취합을 잠갔어요')},
  coXlsx:()=>co_xlSheet(),
  coModSet:el=>{if(!A())return;co_blur();const m=S.mods.find(x=>x.id===el.dataset.id);if(m)W.upd('mods/'+m.id,{set:!m.set,setAt:Date.now()})},
  coCopy:el=>copy(el.dataset.v||'','주소를 복사했어요'),
  /* 작성(수정) → 입력칸 열고 첫 빈칸으로 / 완료 → 쓴 내용을 저장하고 보기로 (저장이 안 되면 그대로) */
  coEd:async el=>{const g=co_GI[el.dataset.gid];if(!g)return;const on=el.dataset.on==='1';if(!(await edEnd()))return;if(!on){S.ui.ed=co_ek(g);S.ui.co_foc=g.gid}sched()},
  coLnAdd:el=>{const k=el.dataset.k,rows=co_lnRows(k);if(!rows)return;co_blur();rows.push(co_LN[k].map(()=>''));S.ui.co_lnF={k,i:rows.length-1,j:0};sched()},
  coLnDel:async el=>{const k=el.dataset.k,rows=co_lnRows(k),i=+el.dataset.i;if(!rows||!rows[i])return;co_blur();
    if(rows[i].some(x=>String(x||'').trim())&&!(await ask('이 줄을 삭제할까요?',String(rows[i][0]||''),'삭제',1)))return;rows.splice(i,1);if(!rows.length)rows.push(co_LN[k].map(()=>''));await co_lnSave(k);sched()}});

/* ───────── 입력 표 이벤트 ───────── */
document.addEventListener('input',e=>{const el=e.target;if(co_isCell(el))co_onInput(el);else if(el&&el.dataset&&el.dataset.coln)co_lnInput(el)});
document.addEventListener('change',e=>{const el=e.target;if(!el||!el.dataset)return;if(co_isCell(el)&&el.tagName==='SELECT')co_onInput(el);else if(el.dataset.coln)co_lnSave(el.dataset.coln);else if(el.dataset.cocid)co_cidSave(el)});
document.addEventListener('keydown',e=>{const el=e.target;if(!el||!el.dataset)return;
  if(el.dataset.cocid){if(e.key==='Enter'&&!e.isComposing){e.preventDefault();el.blur();if(edOn('cid'))edEnd().then(ok=>{if(ok)sched()})}return}
  if(el.dataset.coln){if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();co_lnNext(el)}return}
  if(!co_isCell(el))return;
  if((e.metaKey||e.ctrlKey)&&!e.altKey&&String(e.key).toLowerCase()==='s'){e.preventDefault();co_save(el.dataset.g);return}
  if(e.isComposing||e.keyCode===229)return;
  if(e.key==='Enter'){e.preventDefault();co_go(el,e.shiftKey?-1:1,0)}
  else if(e.key==='Tab'){if(co_go(el,0,e.shiftKey?-1:1))e.preventDefault()}
  else if(el.tagName==='INPUT'&&!e.altKey&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();co_go(el,e.key==='ArrowDown'?1:-1,0)}});
document.addEventListener('paste',e=>{const el=e.target;if(!co_isCell(el))return;const cd=e.clipboardData||window.clipboardData,t=cd?cd.getData('text/plain'):'';if(!t||!/[\t\n]/.test(t.replace(/[\r\n]+$/,'')))return;e.preventDefault();co_paste(el,t)});
/* MD가 새 행에 처음 들어올 때만 팀 · 이름을 물어봄 */
document.addEventListener('focusin',e=>{const el=e.target;if(!co_isCell(el))return;const tr=el.closest('tr');
  document.querySelectorAll('.co-grid tr.co-cur').forEach(x=>{if(x!==tr)x.classList.remove('co-cur')});if(tr)tr.classList.add('co-cur');
  if(String(el.dataset.r).startsWith('n:')&&!A()&&!ME()&&!SH&&Date.now()-co_meAt>1500){co_meAt=Date.now();const fo={g:el.dataset.g,r:el.dataset.r,f:el.dataset.f};el.blur();meSheet(()=>{S.ui.co_focus=fo;sched()})}});
/* 입력 중에 화면 버튼을 누르면: 누르는 순간엔 포커스를 그대로 두고(저장 · 다시 그리기로 버튼이 바뀌어 클릭이 사라지는 것 방지),
   클릭 직전에 포커스를 뺀 뒤 동작 실행. 저장 버튼만 저장이 끝날 때까지 포커스를 유지 (그 사이 표가 다시 그려지지 않게) */
const co_inEd=()=>{const a=document.activeElement;return !!(a&&a.closest&&a.closest('#app .co-gw,#app .co-info,#app [data-coln]'))};
document.addEventListener('mousedown',e=>{if(!co_inEd())return;const b=e.target.closest&&e.target.closest('#app [data-a]');if(b)e.preventDefault()});
document.addEventListener('click',e=>{if(!co_inEd())return;const b=e.target.closest&&e.target.closest('#app [data-a]');if(b&&b.dataset.a!=='coSave')co_blur()},true);
document.addEventListener('scroll',e=>{const w=e.target;if(w&&w.classList&&w.classList.contains('co-gw')&&w.dataset.cogw)(S.ui.co_sx||(S.ui.co_sx={}))[w.dataset.cogw]=[w.scrollLeft,w.scrollTop]},true);
window.addEventListener('beforeunload',e=>{const D=S.ui.co_draft||{};const dirty=Object.keys(D).some(k=>{const d=D[k];return Object.keys(d.e).some(id=>S.rows.some(r=>r.id===id))||d.n.some(x=>[...Object.values(x.f),x.memo].some(v=>String(v||'').trim()))});const ln=Object.keys(co_LN).some(k=>{const r=co_lnRows(k);return r&&JSON.stringify(co_lnTxt(k,r))!==S.ui.co_ln._b[k]});if(dirty||ln){e.preventDefault();e.returnValue=''}});
