/* v-plan.js — 캠페인 기획 (route 'plan-camp')
   왼쪽: 폰 화면 (올린 HTML 초안 · 없으면 취합 양식으로 만든 화면, iframe) + 구성 바로가기 / 오른쪽: 피드백 (위치 핀 · 답글 · 해결)
   투데이 위젯(전역): fbTodayHTML() 관리자 · 담당자 / fbMineHTML() MD / fbUnseen() 사이드바 배지
   피드백 = talk/{id} {camp, topic:'_fb', text, pr:'must'|'want'|'idea', pin:{x(문서 폭 %), y(문서 위에서 px), w(그때 문서 폭 px), snip, src:'draft'|'build', at(초안 시각), box},
            team, name, uid, adm, st:'open'|'done', re:[{text, team, name, adm, uid, at}], at} */
css(`
.pc-wrap{--pc-top:102px}
.pc-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:36px;align-items:start}
.pc-left{position:sticky;top:var(--pc-top);display:flex;flex-direction:column;align-items:center;min-width:0}
.pc-cap{display:flex;align-items:center;justify-content:space-between;gap:10px;width:410px;max-width:100%;height:24px;margin:0 0 8px;padding:0 12px;font-size:14px;color:var(--ink2);white-space:nowrap}
.pc-cap>span{display:flex;align-items:center;gap:6px;min-width:0}
.pc-cap>span:first-child{overflow:hidden}.pc-cap>span:last-child{flex:none}
.pc-cap b{flex:none;color:var(--ink);font-weight:600}
.pc-cap .nm{overflow:hidden;text-overflow:ellipsis}
.pc-cap .lk{padding:0!important;font-size:14px!important}
/* 폰 */
.pc-phone{position:relative;flex:none;width:410px;max-width:100%;height:calc(var(--vh) - 160px);min-height:560px;max-height:940px;padding:10px;border-radius:60px;background:#0C0C0D;box-shadow:inset 0 0 0 1.5px #3A3A3C,0 0 0 1px rgba(0,0,0,.06),0 32px 64px -28px rgba(0,0,0,.45),0 14px 28px -16px rgba(0,0,0,.28);transition:box-shadow .2s}
.pc-phone.cm{box-shadow:inset 0 0 0 1.5px #3A3A3C,0 0 0 3px #0A84FF,0 32px 64px -28px rgba(10,132,255,.5)}
.pc-scr{position:relative;display:flex;flex-direction:column;width:100%;height:100%;border-radius:50px;overflow:hidden;background:#fff;isolation:isolate;color-scheme:light}
.pc-sb{flex:none;position:relative;display:flex;align-items:center;justify-content:space-between;height:48px;padding:4px 28px 0 40px;background:#fff;color:#000;font:600 15px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text",Pretendard,sans-serif;letter-spacing:-.2px}
.pc-sb i{position:absolute;left:50%;top:11px;width:118px;height:34px;margin-left:-59px;border-radius:20px;background:#000}
.pc-sb svg{width:66px;height:13px}
.pc-vp{position:relative;flex:1;min-height:0;background:#fff}
.pc-vp iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}
.pc-vp iframe.pc-nx{visibility:hidden}
.pc-ld{position:absolute;inset:0;z-index:1;display:grid;place-items:center;background:#fff;color:#8E8E93;font-size:13px}
.pc-vp.ok .pc-ld{display:none}
.pc-nn{font-size:15px;line-height:22px;text-align:center}.pc-nn .co-mb{margin-top:14px}
.pc-home{position:absolute;left:50%;bottom:7px;z-index:4;width:134px;height:5px;margin-left:-67px;border-radius:3px;background:rgba(0,0,0,.8);pointer-events:none}
.pc-cmb{position:absolute;left:12px;right:12px;top:58px;z-index:5;display:none;align-items:center;gap:6px;height:40px;padding:0 6px 0 12px;border-radius:20px;background:rgba(17,17,17,.9);color:#fff;font-size:12.5px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.pc-phone.cm .pc-cmb{display:flex;animation:pcIn .2s ease-out}
.pc-cmb>svg{flex:none;width:17px;height:17px;color:#64B5FF}
.pc-cmb span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-cmb button{flex:none;height:28px;padding:0 10px;border:0;border-radius:14px;background:rgba(255,255,255,.16);color:#fff;font-size:12px;font-weight:600}
.pc-cmb button:hover{background:rgba(255,255,255,.26)}
.pc-cmb button.x{display:grid;place-items:center;width:28px;padding:0}
.pc-cmb button.x svg{width:12px;height:12px}
@keyframes pcIn{from{opacity:0;transform:translateY(-6px)}}
/* 머리 오른쪽 */
.pc-pill{display:inline-flex!important;align-items:center;gap:5px}
.pc-pill svg{flex:none;width:15px;height:15px}
/* 오른쪽 패널 */
.pc-right{position:sticky;top:var(--pc-top);display:flex;flex-direction:column;max-height:calc(var(--vh) - 126px);border:1px solid var(--ln);border-radius:16px;background:var(--pn);overflow:hidden}
.pc-ph{flex:none;padding:22px 26px 18px;border-bottom:1px solid var(--ln)}
.pc-ph1{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
.pc-ph1 h2{flex:none;display:flex;align-items:center;gap:7px;margin:0;font-size:20px;line-height:32px;font-weight:700;letter-spacing:-.4px;white-space:nowrap}
.pc-ph1 h2 span{color:var(--ink2);font-weight:600}
.pc-ph2{display:flex;align-items:center;gap:8px;margin-top:16px}
.pc-cta{flex:none;display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 18px 0 14px;border:0;border-radius:18px;background:var(--tint);color:var(--on);font-size:15px;font-weight:600;white-space:nowrap;transition:background .15s}
.pc-cta svg{width:16px;height:16px}
.pc-cta.on{background:#0A84FF;color:#fff}
.pc-seg{display:flex;flex:1;min-width:0;padding:2px;border-radius:9px;background:light-dark(rgba(118,118,128,.12),rgba(118,118,128,.24))}
.pc-seg button{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:0;height:34px;padding:0 8px;border:0;border-radius:7px;background:none;color:var(--ink);font-size:14.5px;font-weight:500;white-space:nowrap;overflow:hidden}
.pc-seg .l{min-width:0;overflow:hidden;text-overflow:ellipsis}
.pc-seg button.on{background:light-dark(#fff,#636366);box-shadow:0 2px 6px rgba(0,0,0,.12),0 1px 1px rgba(0,0,0,.04);font-weight:700}
.pc-seg em{font-style:normal;font-size:13.5px;font-weight:600;color:var(--ink2);font-variant-numeric:tabular-nums}
.pc-tg{flex:none;display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 14px 0 11px;border:1px solid var(--ln);border-radius:18px;background:var(--pn);color:var(--ink2);font-size:14px;font-weight:600;white-space:nowrap}
.pc-tg i{position:relative;width:26px;height:16px;border-radius:8px;background:light-dark(#E5E5EA,#39393D);transition:background .15s}
.pc-tg i::after{content:'';position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2);transition:transform .15s}
.pc-tg.on{color:var(--ink)}
.pc-tg.on i{background:var(--tint)}
.pc-tg.on i::after{transform:translateX(10px);background:var(--on)}
.pc-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px;background:light-dark(#F6F6F8,#141416)}
.pc-empty{display:grid;place-items:center;gap:8px;padding:56px 0;color:var(--ink3);text-align:center}
.pc-empty svg{width:30px;height:30px}
.pc-empty p{margin:0;font-size:15px;color:var(--ink2)}
/* 의견 카드 */
.pc-th{margin:0 0 12px;border:1px solid var(--ln);border-radius:14px;background:var(--pn);transition:border-color .15s,box-shadow .15s}
.pc-th:hover{border-color:light-dark(#D1D1D6,#3A3A3C)}
.pc-th.sel{padding-bottom:16px;border-color:var(--tint);box-shadow:0 0 0 1px var(--tint),0 10px 24px -14px rgba(0,0,0,.25)}
.pc-th.done{opacity:.7}
.pc-th.done.sel{opacity:1}
.pc-th-m{display:block;padding:18px 20px;border-radius:12px;cursor:pointer;outline-offset:-2px}
.pc-th.sel .pc-th-m{padding-bottom:14px}
.pc-th-h{display:flex;align-items:center;gap:8px;min-width:0}
.pc-th-h time{flex:none;font-size:13.5px;color:var(--ink2)}
.pc-sp{flex:1}
.pc-no{flex:none;display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 7px;border-radius:13px 13px 13px 4px;background:light-dark(#111,#F2F2F7);color:light-dark(#fff,#111);font-size:13.5px;font-weight:700;font-variant-numeric:tabular-nums}
.pc-no.m{background:#E8141E;color:#fff}.pc-no.i{background:#8E8E93;color:#fff}
.pc-pr{flex:none;display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:7px;font-size:13px;font-weight:700;white-space:nowrap}
.pc-pr.m{background:light-dark(#FFE8EA,#3A1517);color:var(--red)}
.pc-pr.w{background:var(--tint);color:var(--on)}
.pc-pr.i{background:var(--fill);color:var(--ink2)}
.pc-tag{flex:none;display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:7px;background:var(--fill);color:var(--ink2);font-size:13px;font-weight:600;white-space:nowrap}
.pc-tag.a{background:#DDF1F2;color:#0B4C4F}
.pc-new{flex:none;display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:12px;background:var(--red);color:#fff;font-size:13px;font-weight:700;white-space:nowrap}
.pc-snip{display:inline-flex;align-items:center;gap:4px;max-width:100%;height:28px;margin-top:12px;padding:0 10px;border-radius:8px;background:var(--fill);color:var(--ink2);font-size:13.5px;font-weight:500;vertical-align:top}
.pc-snip svg{flex:none;width:13px;height:13px}
.pc-snip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-snip i{flex:none;margin-left:2px;padding:0 5px;border-radius:4px;background:light-dark(#FFF0D9,#3A2C10);color:light-dark(#8A5300,#FFC266);font-size:12.5px;font-style:normal;font-weight:600;line-height:19px}
.pc-snip.on{background:light-dark(#E8F2FF,#0D2540);color:#0A84FF}
.pc-tx{margin:12px 0 0;font-size:16.5px;line-height:26px;color:var(--ink);overflow-wrap:anywhere}
.pc-tx a,.pc-re-t a{color:#0A66D8;text-decoration:underline;text-underline-offset:2px}
.pc-by{margin:8px 0 0;font-size:14px;color:var(--ink2)}
.pc-rc{display:flex;align-items:center;gap:6px;width:calc(100% - 40px);margin:-4px 20px 16px;padding:9px 12px;border:0;border-radius:10px;background:var(--fill);color:var(--ink2);font-size:14px;text-align:left}
.pc-rc svg{flex:none;width:14px;height:14px}
.pc-rc span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-rc b{color:var(--ink);font-weight:600}
.pc-rc em{flex:none;font-style:normal;font-weight:700}
.pc-res{display:grid;gap:8px;margin:0 20px;padding:14px 0 0;border-top:1px solid var(--ln)}
.pc-re{padding:11px 14px;border-radius:12px;background:var(--fill)}
.pc-re.adm{background:light-dark(#EAF6F6,#12292A)}
.pc-re-h{display:flex;align-items:center;gap:6px;margin:0;font-size:13.5px;color:var(--ink2)}
.pc-re-h b{color:var(--ink);font-weight:600}
.pc-re.adm .pc-re-h b{color:light-dark(#0B4C4F,#8ED9DB)}
.pc-re-h time{margin-left:auto;font-size:13px}
.pc-re-t{margin:4px 0 0;font-size:15.5px;line-height:24px;overflow-wrap:anywhere}
.pc-rbox{display:flex;align-items:flex-end;gap:6px;margin:14px 20px 0;padding:6px 6px 6px 16px;border:1px solid var(--ln);border-radius:21px;background:var(--pn)}
.pc-rbox:focus-within{border-color:var(--tint)}
.pc-rbox textarea{flex:1;min-height:30px;max-height:140px;padding:4px 0;border:0;background:none;font-size:15px;line-height:22px;resize:none;outline:none}
.pc-rsend{flex:none;display:grid;place-items:center;width:30px;height:30px;padding:0;border:0;border-radius:50%;background:var(--tint);color:var(--on)}
.pc-rsend svg{width:15px;height:15px}
.pc-acts{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:14px 20px 0}
.pc-ab{display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 16px;border:0;border-radius:16px;background:var(--fill);color:var(--ink);font-size:14px;font-weight:600;white-space:nowrap}
.pc-ab svg{width:13px;height:13px}
.pc-ab.k{background:var(--tint);color:var(--on)}
.pc-ab.r{color:var(--red)}
.pc-ab:hover{filter:brightness(.95)}
.pc-edit{padding:0 20px}
.pc-edit textarea,.pc-cmp textarea{display:block;width:100%;min-height:96px;padding:12px 14px;border:0;border-radius:12px;background:var(--fill);font-size:16px;line-height:24px;resize:vertical;outline:none}
.pc-edit textarea:focus,.pc-cmp textarea:focus,.pc-in:focus{box-shadow:0 0 0 2px rgba(10,132,255,.35)}
.pc-edit .pc-acts{padding:10px 0 0}.pc-edit+.pc-res{margin-top:14px}
/* 새 의견 */
.pc-cmp{flex:none;max-height:calc(var(--vh) - 244px);overflow-y:auto;margin:18px;padding:18px 20px;border:1.5px solid #0A84FF;border-radius:16px;background:var(--pn);box-shadow:0 10px 28px -16px rgba(10,132,255,.55);animation:pcIn .18s ease-out}
.pc-cmp-h{display:flex;align-items:center;gap:8px;min-width:0}
.pc-cmp-h b{flex:none;font-size:16px;font-weight:700}
.pc-cmp-h .pc-snip{flex:0 1 auto;min-width:0;margin:0}
.pc-x{flex:none;display:grid;place-items:center;width:28px;height:28px;margin-left:auto;padding:0;border:0;border-radius:50%;background:var(--fill);color:var(--ink2)}
.pc-x svg{width:12px;height:12px}
.pc-prs{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin:12px 0 10px;padding:2px;border-radius:9px;background:light-dark(rgba(118,118,128,.12),rgba(118,118,128,.24))}
.pc-prs button{display:flex;align-items:center;justify-content:center;gap:6px;min-width:0;height:34px;padding:0 6px;border:0;border-radius:7px;background:none;color:var(--ink);font-size:14.5px;font-weight:500;white-space:nowrap}
.pc-prs button.on{background:light-dark(#fff,#636366);box-shadow:0 2px 6px rgba(0,0,0,.12),0 1px 1px rgba(0,0,0,.04);font-weight:700}
.pc-edit .pc-prs{margin:0 0 8px}
.pc-l{margin:14px 2px 8px;font-size:14px;font-weight:600;color:var(--ink2)}
.pc-cmp .cpk{gap:6px;margin:0 0 8px}
.pc-cmp .cpo{height:34px;padding:0 14px;font-size:14px}
.pc-cmp .cpe{height:36px;background:var(--fill);box-shadow:none}
.pc-in{display:block;width:100%;height:40px;padding:0 14px;border:0;border-radius:10px;background:var(--fill);font-size:15px;outline:none}
.pc-cmp-f{display:flex;align-items:center;gap:8px;margin-top:10px}
.pc-who{min-width:0;font-size:14px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pc-who .lk{padding:0!important;font-size:14px!important}
.pc-send{flex:none;height:36px;padding:0 20px;border:0;border-radius:18px;background:var(--tint);color:var(--on);font-size:15px;font-weight:700}
.pc-send:disabled{opacity:.4}
/* 투데이 위젯 */
.pc-ti{display:block;width:100%;padding:14px 0;border:0;border-top:1px solid var(--ln);background:none;color:inherit;text-align:left}
.sh+.pc-ti{border-top:0}
button.pc-ti:hover{background:var(--hover);box-shadow:-10px 0 0 var(--hover),10px 0 0 var(--hover)}
.pc-ti-h{display:flex;align-items:center;gap:7px;min-width:0}
.pc-ti-h time{flex:none;margin-left:auto;padding-left:6px;font-size:13.5px;color:var(--ink2)}
.pc-ti-s{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px;color:var(--ink2)}
.pc-ti-t{margin:8px 0 0;font-size:15.5px;line-height:23px;color:var(--ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.pc-ti small{display:block;margin-top:4px;font-size:13.5px;color:var(--ink2)}
.pc-ti-re{display:block;margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--fill);font-size:13.5px;color:var(--ink2)}
.pc-ti-re b{color:var(--ink);font-weight:600}
.pc-ti-re span{margin-top:3px;font-size:15px;line-height:22px;color:var(--ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.pc-ti-re.new{background:light-dark(#FFF0F1,#3A1517)}
.pc-more{display:block;width:100%;margin-top:2px;padding:14px 0 6px;border:0;border-top:1px solid var(--ln);background:none;color:var(--ink2);font-size:14.5px;font-weight:600;text-align:center}
.pc-more:hover{color:var(--ink)}
@media (max-width:899px){.pc-cmp,.pc-edit{scroll-margin:12px 0 calc(68px + env(safe-area-inset-bottom))}.pc-wrap{margin-top:12px}.pc-cap{width:100%}.pc-phone{height:calc(var(--vh) * .76);min-height:520px;border-radius:52px}.pc-scr{border-radius:42px}.pc-seg button{padding:0 4px;font-size:11.5px}}
`);

/* ───────── 상수 ───────── */
const PC_PR={must:'필수 반영',want:'반영 희망',idea:'단순 의견'};
const PC_PK=['must','want','idea'];
const PC_C={must:'m',want:'w',idea:'i'};
const PC_MAX=900*1024;
const PC_SANDBOX='allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms allow-modals';
const PC_I={
  tg:sv('<path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/>'),
  cm:sv('<path d="M4.5 19.5v-8a7.5 7.5 0 1 1 7.5 7.5H5.5z"/><path d="M12 8.5v6M9 11.5h6"/>'),
  up:sv('<path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9M5 19.5h14"/>'),
  dl:sv('<path d="M12 4.5v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/>'),
  au:sv('<path d="M12 18.5v-13M6.5 11 12 5.5 17.5 11"/>',2),
  ad:sv('<path d="M12 5.5v13M6.5 13l5.5 5.5 5.5-5.5"/>',2),
  send:sv('<path d="M12 18.5V6M6.5 11.5 12 6l5.5 5.5"/>',2.4),
  re:sv('<path d="M9.5 8 5 12.5 9.5 17"/><path d="M5 12.5h9a5 5 0 0 1 5 5V19"/>')};
const PC_SBI='<svg viewBox="0 0 66 13" fill="currentColor" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="4.5" y="6" width="3" height="6" rx=".8"/><rect x="9" y="3.5" width="3" height="8.5" rx=".8"/><rect x="13.5" y="1" width="3" height="11" rx=".8"/><path d="M29.5 3.2c2.3 0 4.4.9 6 2.4l1-1.1a10 10 0 0 0-14 0l1 1.1a8.6 8.6 0 0 1 6-2.4zm0 3.3c1.4 0 2.6.5 3.6 1.4l1-1.1a6.7 6.7 0 0 0-9.2 0l1 1.1c1-.9 2.2-1.4 3.6-1.4zm0 3.2c.6 0 1.1.2 1.5.6l-1.5 1.6-1.5-1.6c.4-.4.9-.6 1.5-.6z"/><rect x="41.5" y="1" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".4"/><rect x="43" y="2.5" width="18" height="8" rx="2"/><path d="M63.8 4.5v4c.8-.3 1.4-1 1.4-2s-.6-1.7-1.4-2z" opacity=".45"/></svg>';
/* 폰 iframe 안에 넣는 스타일 (스크롤바 숨김 · 핀 · 선택 상자 · 의견 커서) */
const PC_HEAD=`<style id="__pcfb-css">html{scrollbar-width:none;overscroll-behavior:contain}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}
#__pcfb{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:0!important;margin:0!important;padding:0!important;border:0!important;transform:none!important;z-index:2147483600!important;pointer-events:none!important;font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo',Pretendard,sans-serif;letter-spacing:0;line-height:1}
#__pcfb .ps{position:absolute;left:0;top:0;width:100%;height:0}
#__pcfb .p{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:28px;height:28px;margin:-28px 0 0;padding:0;border-radius:14px 14px 14px 3px;background:#111;color:#fff;box-shadow:0 0 0 2px #fff,0 4px 12px rgba(0,0,0,.28);pointer-events:auto;cursor:pointer;transform-origin:0 100%;transition:transform .15s ease;z-index:1}
#__pcfb .p b{font-size:12px;font-weight:700;line-height:1;color:#fff;font-variant-numeric:tabular-nums}
#__pcfb .p.r{margin-left:-28px;border-radius:14px 14px 3px 14px;transform-origin:100% 100%}
#__pcfb .p.m{background:#E8141E}#__pcfb .p.i{background:#8E8E93}#__pcfb .p.d{opacity:.45}
#__pcfb .p:hover,#__pcfb .p.s{transform:scale(1.15);z-index:3}
#__pcfb .p.s{box-shadow:0 0 0 2px #fff,0 0 0 4.5px rgba(10,132,255,.6),0 6px 16px rgba(0,0,0,.3)}
#__pcfb .p.n{background:#0A84FF;z-index:4;animation:pcdrop .28s cubic-bezier(.2,1.4,.4,1)}
#__pcfb .p.o{opacity:.55;box-shadow:0 0 0 2px #fff,0 0 0 3.5px rgba(0,0,0,.3)}
#__pcfb .p.o:hover{opacity:1}
#__pcfb .p.o.s{opacity:1;box-shadow:0 0 0 2px #fff,0 0 0 4.5px rgba(10,132,255,.6),0 6px 16px rgba(0,0,0,.3)}
#__pcfb .p.pu::after{content:'';position:absolute;inset:-2px;border-radius:inherit;animation:pcpulse 1.1s ease-out 2}
@keyframes pcpulse{0%{box-shadow:0 0 0 0 rgba(10,132,255,.6)}100%{box-shadow:0 0 0 18px rgba(10,132,255,0)}}
@keyframes pcdrop{0%{transform:translateY(-10px) scale(.6);opacity:0}100%{transform:none;opacity:1}}
#__pcfb .hl,#__pcfb .bx{position:absolute;display:none;box-sizing:border-box;border:2px solid #0A84FF;border-radius:6px;background:rgba(10,132,255,.07);pointer-events:none}
#__pcfb .hl{transition:left .06s,top .06s,width .06s,height .06s}
#__pcfb .hl.on{display:block}
#__pcfb .bx.on{display:block;background:rgba(10,132,255,.1);animation:pcfade 1.8s ease forwards}
@keyframes pcfade{0%,60%{opacity:1}100%{opacity:0}}
html.__pcfb-on,html.__pcfb-on *{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Cpath d='M3 12a9 9 0 1 1 9 9H3z' fill='%230A84FF' stroke='white' stroke-width='1.6'/%3E%3Cpath d='M12 8v8M8 12h8' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") 3 21,crosshair!important;-webkit-user-select:none!important;user-select:none!important}
html.__pcfb-on #__pcfb .p{cursor:pointer!important}</style>`;

/* ───────── 상태 · 도구 ───────── */
function pc_ui(){const u=S.ui;if(!u.pc_f)u.pc_f='all';if(!u.pc_rt)u.pc_rt={};if(!u.pc_cmp)u.pc_cmp={text:'',pr:'want',team:'',name:''};return u}
const pc_lay=()=>[S.cid,ROLE(),DESK.matches?1:0,S.as||'-',S.got.draft?1:0].join('|');
const pc_all=()=>S.talk.filter(t=>t&&t.topic==='_fb').sort((a,b)=>(a.at||0)-(b.at||0));
const pc_nos=()=>{const m={};pc_all().forEach((t,i)=>{m[t.id]=i+1});return m};
const pc_prk=t=>PC_PR[t&&t.pr]?t.pr:'want';
const pc_who=x=>[x&&x.team,x&&x.name].filter(Boolean).join(' ');
const pc_lastAdm=t=>(t.re||[]).reduce((a,r)=>r&&r.adm?Math.max(a,r.at||0):a,0);
const pc_act=t=>(t.re||[]).reduce((a,r)=>Math.max(a,(r&&r.at)||0),t.at||0);
const pc_smd=()=>{const m=LS.get('fbSeenMd',{});return m&&typeof m==='object'?m:{}};
function pc_seeMd(id){const m=pc_smd();m[id]=Date.now();LS.set('fbSeenMd',m)}
const pc_seenTs=()=>{const m=LS.get('fbSeen',{});return (m&&typeof m==='object'&&m[S.cid])||0};
const pc_hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return (h>>>0).toString(36)};
const pc_bsig=()=>{const c=C()||{};return pc_hash(JSON.stringify([S.cid,c.name,c.open,c.close,S.mods.map(m=>[m.id,m.upd,m.ord]),S.rows.length,S.rows.reduce((a,r)=>Math.max(a,r.upd||r.at||0),0),Object.keys(S.samp||{}).length]))};
/* 폰에 보일 화면: 올린 초안(d…) 또는 모듈로 만든 화면(b…) */
function pc_src(){const d=S.draft;if(d&&d.html)return {k:'d'+(d.at||0),draft:true,at:d.at||0,html:d.html};return {k:'b'+pc_bsig(),draft:false,at:0,html:''}}
const pc_old=(p,src)=>!!p&&(src.draft?(p.src!=='draft'||(p.at||0)!==src.at):p.src==='draft');
const pc_visOk=t=>{const u=pc_ui();return (u.pc_f==='all'||pc_prk(t)===u.pc_f)&&(!!u.pc_done||t.st!=='done')};
const pc_vis=()=>pc_all().filter(pc_visOk).sort((a,b)=>((a.st==='done')-(b.st==='done'))||((b.at||0)-(a.at||0)));
/* 글 속 링크 · 따옴표 · 꺾쇠(이미 &quot; 등으로 바뀐 것) · 붙여 쓴 한글 · 끝 문장부호는 링크에서 뺌 */
const pc_tx=s=>nlb(s).replace(/https?:\/\/(?:(?!&quot;|&#39;|&lt;|&gt;)[!-;=-~])+/g,m=>{const t=(/[.,!?:)\]]+$/.exec(m)||[''])[0],u=t?m.slice(0,-t.length):m;return /^https?:\/\/./.test(u)?`<a href="${u}" target="_blank" rel="noopener">${u}</a>${t}`:m});
const pc_el=t=>t&&t.nodeType===1?t:(t&&t.parentElement)||null;
const pc_typing=t=>!!(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName||'')));
/* 관리자 · 담당자 기준 ts 이후 다른 사람이 남긴 새 의견 / MD 새 답글 */
const pc_newS=(t,ts)=>t.uid!==S.uid&&(t.at||0)>ts?'새 의견':(t.re||[]).some(r=>r&&!r.adm&&r.uid!==S.uid&&(r.at||0)>ts)?'새 답글':'';
function pc_newOf(t){const u=pc_ui();
  if(A())return pc_newS(t,u.pc_prev||0);
  return isMine(t)&&pc_lastAdm(t)>(pc_smd()[t.id]||0)?'새 답변':''}
/* 이 화면에 들어온 때를 기억 (새 의견 표시) · 관리자 · 담당자는 본 시각 저장, MD는 열어 본 의견의 답변을 읽음 처리
   다른 기획전으로 바꾸면 쓰던 새 의견 · 답글 칸은 비움 */
function pc_campReset(u){u.pc_new=null;u.pc_cm=false;pc_edKeep();u.pc_rt={};u.pc_cmp={text:'',pr:'want',team:'',name:''}}
function pc_visit(){const u=pc_ui();
  if(u.pc_vc!==S.cid){if(u.pc_vc)pc_campReset(u);u.pc_vc=S.cid}
  if(u.pc_vk!==S.cid){u.pc_vk=S.cid;u.pc_prev=pc_seenTs()}
  if(A()&&S.got.talk){let m=LS.get('fbSeen',{});if(!m||typeof m!=='object')m={};m[S.cid]=Date.now();LS.set('fbSeen',m)}
  if(MDV()&&u.pc_sel){const t=S.talk.find(x=>x.id===u.pc_sel);if(t&&isMine(t)&&pc_lastAdm(t)>(pc_smd()[t.id]||0))pc_seeMd(t.id)}}

/* ───────── 화면 조각 ───────── */
/* 초안도, 취합 양식도 없는 기획전 */
const pc_none=()=>S.got.draft&&S.got.mods&&!(S.draft&&S.draft.html)&&!co_all().length;
function pc_headR(){if(!A())return '';
  return (S.ro?'':`<button type="button" class="pill pc-pill" data-a="pcUp">${PC_I.up}${S.draft&&S.draft.html?'초안 바꾸기':'초안 올리기'}</button>`)+(pc_none()?'':`<button type="button" class="pill pc-pill" data-a="pcDl">${PC_I.dl}HTML 받기</button>`)}
function pc_capHTML(){const d=S.draft,ed=A()&&!S.ro;
  if(d&&d.html)return `<span title="${esc(d.by||'')}"><b>초안</b><span class="nm">${esc(d.name||'HTML')}</span></span><span>${esc(tAgo(d.at))}${ed?' · <button type="button" class="lk" data-a="pcDraftDel">내리기</button>':''}</span>`;
  return pc_none()?'':'<span><b>취합 양식으로 만든 화면</b></span>'}
const pc_cmbTx=()=>{const n=pc_ui().pc_new;return n&&!n.nopin?'다른 곳을 누르면 위치가 바뀌어요':'의견 남길 곳을 눌러 주세요'};
function pc_phoneHTML(){const u=pc_ui(),none=pc_none();
  const vp=none?`<div class="pc-vp"><div class="pc-ld pc-nn"><p>아직 화면이 없어요${A()&&!S.ro?'<br><button type="button" class="co-mb k" data-a="pcUp">초안 올리기</button>':''}</p></div></div>`:S.got.draft?`<div class="pc-vp"><iframe id="pcFrame" title="캠페인 화면" sandbox="${PC_SANDBOX}"></iframe><div class="pc-ld">불러오는 중이에요</div></div>`:'<div class="pc-vp"><div class="pc-ld">불러오는 중이에요</div></div>';
  const cmb=`<div class="pc-cmb">${PC_I.cm}<span id="pcCmbT">${esc(pc_cmbTx())}</span><button type="button" data-a="pcNoPin">위치 없이</button><button type="button" class="x" data-a="pcCmOff" aria-label="의견 남기기 취소">${IC.x}</button></div>`;
  return `<div class="pc-cap" id="pcCap">${pc_capHTML()}</div><div class="pc-pw"><div class="pc-phone${u.pc_cm?' cm':''}" id="pcPhone"><div class="pc-scr"><div class="pc-sb"><b>9:41</b><i></i>${PC_SBI}</div>${vp}${cmb}<i class="pc-home"></i></div></div>${none?'':ph_rail()}</div>`}
const pc_prBtns=(cur,act)=>PC_PK.map(k=>`<button type="button" role="radio" aria-checked="${cur===k}" class="${cur===k?'on':''}" data-a="${act}" data-v="${k}">${PC_PR[k]}</button>`).join('');
function pc_phHTML(all){const u=pc_ui(),base=all.filter(t=>u.pc_done||t.st!=='done'),dn=all.filter(t=>t.st==='done').length;
  const open=all.length-dn,cnt=k=>k==='all'?base.length:base.filter(t=>pc_prk(t)===k).length;
  const cta=S.ro?'':`<button type="button" class="pc-cta${u.pc_cm?' on':''}" data-a="pcCm" aria-pressed="${!!u.pc_cm}" title="의견 남기기 (C)">${u.pc_cm?'선택 취소':`${PC_I.cm}의견 남기기`}</button>`;
  const tg=dn?`<button type="button" class="pc-tg${u.pc_done?' on':''}" data-a="pcDone" aria-pressed="${!!u.pc_done}" title="해결된 의견 보기"><i></i>해결됨 ${dn}</button>`:'';
  return `<div class="pc-ph"><div class="pc-ph1"><h2>피드백${S.got.talk&&open?(A()?`<em class="rb-n">${open}</em>`:`<span>${open}</span>`):''}</h2><span class="pc-sp"></span>${tg}${cta}</div><div class="pc-ph2"><div class="pc-seg" role="tablist" aria-label="반영 희망 정도">${[['all','전체'],...PC_PK.map(k=>[k,PC_PR[k]])].map(([k,l])=>`<button type="button" role="tab" aria-selected="${u.pc_f===k}" class="${u.pc_f===k?'on':''}" data-a="pcF" data-f="${k}"><span class="l">${l}</span><em>${cnt(k)}</em></button>`).join('')}</div></div></div>`}
function pc_cmpHTML(){const u=pc_ui(),n=u.pc_new,cm=u.pc_cmp,w=WHO();
  const chip=n.nopin?`<span class="pc-snip">${PC_I.tg}<span>위치 없이</span></span>`:`<span class="pc-snip on" title="선택한 부분">${PC_I.tg}<span>${esc(n.snip||'선택한 부분')}</span></span>`;
  return `<form class="pc-cmp" id="pcCmp" data-keep autocomplete="off"><div class="pc-cmp-h"><b>새 의견</b>${chip}<button type="button" class="pc-x" data-a="pcCancel" aria-label="닫기">${IC.x}</button></div>`+
    `<div class="pc-prs" role="radiogroup" aria-label="반영 희망 정도">${pc_prBtns(cm.pr,'pcPr')}</div>`+
    `<textarea id="pcCmpT" name="text" rows="3" placeholder="예) 13:00 – 15:00 사이에 하나 더 넣을 수 있을까요?" aria-label="의견">${esc(cm.text||'')}</textarea>`+
    (w?'':`<p class="pc-l">팀</p>${chips('team',TEAMS,cm.team||'',{other:true,ph:'팀 이름'})}<input class="pc-in" name="name" value="${esc(cm.name||'')}" placeholder="이름" aria-label="이름">`)+
    `<div class="pc-cmp-f">${w?`<span class="pc-who">${esc(pc_who(w))} · <button type="button" class="lk" data-a="pcMe">변경</button></span>`:''}<span class="pc-sp"></span><button type="button" class="pc-send" data-a="pcSend" title="남기기 (Ctrl + Enter)">남기기</button></div></form>`}
function pc_editHTML(t){const e=pc_ui().pc_et||{text:t.text,pr:pc_prk(t)};
  return `<div class="pc-edit" data-keep><div class="pc-prs" role="radiogroup" aria-label="반영 희망 정도">${pc_prBtns(e.pr,'pcEditPr')}</div><textarea id="pcEditT" rows="3" aria-label="의견 수정">${esc(e.text||'')}</textarea><div class="pc-acts"><button type="button" class="pc-ab" data-a="pcEditCancel">취소</button><button type="button" class="pc-ab k" data-a="pcEditSave" data-id="${esc(t.id)}">완료</button></div></div>`}
function pc_card(t,nos,src){const u=pc_ui(),k=pc_prk(t),c=PC_C[k],id=esc(t.id),sel=u.pc_sel===t.id,mine=isMine(t),re=(t.re||[]).filter(Boolean),nw=pc_newOf(t),done=t.st==='done',ed=sel&&mine&&u.pc_edit===t.id;
  const canRe=!S.ro&&(A()||mine),canDel=!S.ro&&(A()||mine),canEd=!S.ro&&mine;
  let h=`<article class="pc-th${sel?' sel':''}${done?' done':''}" id="pcth-${id}"><div class="pc-th-m" data-a="pcSel" data-id="${id}" role="button" tabindex="0" aria-expanded="${sel}">`;
  h+=`<div class="pc-th-h"><span class="pc-no ${c}">${nos[t.id]||''}</span><span class="pc-pr ${c}">${PC_PR[k]}</span>${done?'<span class="pc-tag">해결됨</span>':''}${nw?`<span class="pc-new">${nw}</span>`:''}<span class="pc-sp"></span><time>${esc(tAgo(t.at))}</time></div>`;
  if(t.pin)h+=`<span class="pc-snip">${PC_I.tg}<span>${esc(t.pin.snip||'선택한 부분')}</span>${pc_old(t.pin,src)?'<i>이전 버전</i>':''}</span>`;
  if(!ed)h+=`<p class="pc-tx">${pc_tx(t.text)}</p><p class="pc-by">${esc(pc_who(t))}${t.edAt?' · 수정됨':''}</p>`;
  h+='</div>';
  if(ed)h+=pc_editHTML(t);
  if(re.length){
    if(sel)h+=`<div class="pc-res">${re.map(r=>`<div class="pc-re${r.adm?' adm':''}"><p class="pc-re-h"><b>${esc(pc_who(r))}</b><time>${esc(tAgo(r.at))}</time></p><p class="pc-re-t">${pc_tx(r.text)}</p></div>`).join('')}</div>`;
    else{const l=re[re.length-1];h+=`<button type="button" class="pc-rc" data-a="pcSel" data-id="${id}">${PC_I.re}<span><b>${esc(pc_who(l))}</b> ${esc(String(l.text||'').replace(/\s+/g,' '))}</span>${re.length>1?`<em>${re.length}</em>`:''}</button>`}}
  if(sel&&!ed){
    if(canRe)h+=`<div class="pc-rbox" data-keep><textarea rows="1" data-pc-rep="${id}" placeholder="${A()?'답변 달기':'답글 달기'}" aria-label="답글">${esc(u.pc_rt[t.id]||'')}</textarea><button type="button" class="pc-rsend" data-a="pcReply" data-id="${id}" aria-label="보내기" title="보내기 (Ctrl + Enter)">${PC_I.send}</button></div>`;
    const acts=(A()&&!S.ro?`<button type="button" class="pc-ab${done?'':' k'}" data-a="pcResolve" data-id="${id}">${done?'다시 열기':IC.check+'해결'}</button>`:'')+(canEd?`<button type="button" class="pc-ab" data-a="pcEdit" data-id="${id}">수정</button>`:'')+(canDel?`<button type="button" class="pc-ab r" data-a="pcDel" data-id="${id}">삭제</button>`:'');
    if(acts)h+=`<div class="pc-acts">${acts}</div>`}
  return h+'</article>'}
function pc_panelHTML(){const u=pc_ui(),all=pc_all();let h=pc_phHTML(all);
  if(u.pc_new&&!S.ro)h+=pc_cmpHTML();
  h+='<div class="pc-list" data-sk="fb">';
  if(!S.got.talk)h+='<p class="empty sm">불러오는 중이에요</p>';
  else{const xs=pc_vis(),nos=pc_nos(),src=pc_src();h+=xs.length?xs.map(t=>pc_card(t,nos,src)).join(''):`<div class="pc-empty">${PC_I.cm}<p>${all.length?'해당하는 의견이 없어요':'아직 의견이 없어요'}</p></div>`}
  return h+'</div>'}
/* ───────── 화면 등록 ───────── */
VIEWS['plan-camp']=()=>{pc_visit();const ph=pc_panelHTML();
  return head('캠페인 기획',pc_headR())+`<div class="pc-wrap" data-lay="${esc(pc_lay())}"><div class="pc-grid"><div class="pc-left">${pc_phoneHTML()}</div><section class="pc-right" id="pcPanel" aria-label="피드백" data-pcg="${pc_hash(ph)}">${ph}</section></div></div>`};
AFTER['plan-camp']=()=>{const u=pc_ui(),fr=$('#pcFrame');if(fr)pc_load(fr,false);
  pc_listFix(true);pc_focus();
  if(u.pc_jump){const c=document.getElementById('pcth-'+u.pc_jump);if(c)c.scrollIntoView({block:'nearest'})}};
/* 폰 iframe이 그대로면 전체를 다시 그리지 않고 머리 · 패널 · 핀만 바꿈 */
LIVE['plan-camp']={can:()=>{if(S.route!=='plan-camp'||!C())return false;const wr=$('#app .pc-wrap'),fr=$('#pcFrame');return !!(wr&&fr&&fr.isConnected&&!pc_none()&&wr.dataset.lay===pc_lay())},patch:()=>pc_patch()};
/* 바뀐 게 없으면 그대로 둠 (취합이 몰릴 때 자주 다시 그리면 누르던 버튼 · 포커스가 사라짐) */
function pc_patch(){pc_visit();
  const hd=$('#app > header.lt');if(hd){const h=head('캠페인 기획',pc_headR()),g=pc_hash(h);if(hd.dataset.pcg!==g){hd.outerHTML=h;const n=$('#app > header.lt');if(n)n.dataset.pcg=g}}
  const cap=$('#pcCap');if(cap){const h=pc_capHTML(),g=pc_hash(h);if(cap.dataset.pcg!==g){cap.innerHTML=h;cap.dataset.pcg=g}}
  const fr=$('#pcFrame');if(fr&&fr.dataset.k!==pc_src().k)pc_reload(fr);
  pc_cmSync();pc_panelPatch();pc_pins();pc_focus()}
function pc_panelPatch(top){const p=$('#pcPanel');if(!p)return;const h=pc_panelHTML(),g=pc_hash(h);if(!top&&p.dataset.pcg===g)return;
  const l=p.querySelector('.pc-list'),y=l?l.scrollTop:0;p.innerHTML=h;p.dataset.pcg=g;const l2=p.querySelector('.pc-list');if(l2)l2.scrollTop=top?0:y;pc_listFix(false)}
function pc_listFix(restore){if(restore)document.querySelectorAll('.pc-right .pc-list[data-sk]').forEach(l=>{l.scrollTop=S.ui['pc_sk_'+l.dataset.sk]||0});document.querySelectorAll('#pcPanel [data-pc-rep]').forEach(pc_grow)}
function pc_focus(){const u=pc_ui(),f=(id,k)=>{if(!u[k])return;u[k]=false;const t=$(id);if(t){t.focus();const n=t.value.length;try{t.setSelectionRange(n,n)}catch(e){}/* 휴대폰: 남기기 버튼까지 아래 메뉴에 가리지 않게 */if(!DESK.matches){const b=t.closest('.pc-cmp,.pc-edit');if(b)b.scrollIntoView({block:'nearest'})}}};f('#pcCmpT','pc_focus');f('#pcEditT','pc_efocus')}
const pc_grow=t=>{t.style.height='auto';t.style.height=Math.min(140,t.scrollHeight)+'px'};

/* ───────── 폰 화면 (iframe) ───────── */
const pc_doc=()=>{const fr=$('#pcFrame');if(!fr||!fr._ready)return null;try{return fr.contentDocument}catch(e){return null}};
function pc_inject(html){const s=String(html||'');let m=/<head(\s[^>]*)?>/i.exec(s);if(m){const i=m.index+m[0].length;return s.slice(0,i)+PC_HEAD+s.slice(i)}
  m=/<html(\s[^>]*)?>/i.exec(s);if(m){const i=m.index+m[0].length;return s.slice(0,i)+'<head>'+PC_HEAD+'</head>'+s.slice(i)}
  m=/<!doctype[^>]*>/i.exec(s);if(m){const i=m.index+m[0].length;return s.slice(0,i)+PC_HEAD+s.slice(i)}
  return PC_HEAD+s}
/* iframe 안 문서 · 우리가 넣은 srcdoc 문서일 때만 연결 (iframe을 붙이는 순간 생기는 빈 about:blank의 load는 건너뜀) */
const pc_cdoc=fr=>{try{return fr.contentDocument}catch(e){return null}};
const pc_isDoc=(fr,old)=>{const d=pc_cdoc(fr);return !!(d&&d!==old&&d.URL==='about:srcdoc'&&d.documentElement)};
/* swap: 새 iframe을 뒤에서 불러온 다음 바꿔 끼움 (깜빡임 없이) */
function pc_load(fr,swap){const src=pc_src(),k=src.k;let html;
  try{html=src.draft?src.html:cpDoc(C(),S.mods,S.rows.filter(co_live),S.samp)}catch(e){console.error(e);html='<!doctype html><p style="padding:24px;font:14px sans-serif;color:#888">화면을 만들지 못했어요</p>'}
  const doc=pc_inject(html);
  if(!swap||!fr._ready){fr._ready=false;fr.dataset.k=k;delete fr.dataset.nk;const old=pc_cdoc(fr);
    fr.onload=()=>{if(fr.dataset.k!==k||!pc_isDoc(fr,old))return;fr._ready=true;pc_wire(fr)};fr.srcdoc=doc;
    /* 이미지가 많아 load가 늦으면 문서가 그려진 뒤 먼저 연결 (load 때 다시 불려도 pc_wire가 같은 문서는 건너뜀) */
    let n=0;const early=()=>{if(fr._ready||fr.dataset.k!==k||!fr.isConnected)return;const d=pc_cdoc(fr);
      if(pc_isDoc(fr,old)&&d.readyState!=='loading'&&d.body){fr._ready=true;pc_wire(fr)}else if(++n<20)setTimeout(early,500)};
    setTimeout(early,2500);return}
  const vp=fr.parentNode;if(!vp)return;const nf=document.createElement('iframe');
  nf.title=fr.title;nf.setAttribute('sandbox',PC_SANDBOX);nf.className='pc-nx';nf.dataset.k=k;fr.dataset.nk=k;
  nf.onload=()=>{if(!pc_isDoc(nf))return;if(nf._ready){pc_wire(nf);return}
    if(!fr.isConnected||fr.dataset.nk!==k){nf.onload=null;nf.remove();return}
    fr.removeAttribute('id');nf.id='pcFrame';nf._ready=true;pc_wire(nf);nf.classList.remove('pc-nx');fr.remove()};
  /* srcdoc을 먼저 넣고 붙임 · 반대로 하면 붙이는 순간 빈 about:blank의 load가 먼저 와서 빈 화면을 연결해 버림 */
  nf.srcdoc=doc;vp.insertBefore(nf,fr)}
let pc_rlT=0;
function pc_reload(fr){const src=pc_src();if(fr.dataset.k===src.k||fr.dataset.nk===src.k)return;
  if(src.draft){clearTimeout(pc_rlT);pc_rlT=0;pc_load(fr,true);return}
  if(pc_rlT)return;pc_rlT=setTimeout(()=>{pc_rlT=0;const f=$('#pcFrame'),k=pc_src().k;if(f&&f.dataset.k!==k&&f.dataset.nk!==k)pc_load(f,true)},900)}
/* 다시 그린 뒤 보던 위치로 · 사용자가 직접 움직이거나 핀으로 이동한 뒤에는 건드리지 않음 */
function pc_scrollBack(d,w){const y=d&&d.__pcy;if(!y||d.__pcu)return;try{if(Math.abs((w.scrollY||0)-y)>2)w.scrollTo(0,y)}catch(e){}}
function pc_wire(fr){const u=pc_ui(),k=fr.dataset.k;let d,w;try{d=fr.contentDocument;w=fr.contentWindow}catch(e){return}if(!d||!w||!d.documentElement)return;
  if(fr.parentNode)fr.parentNode.classList.add('ok');
  /* 같은 문서는 한 번만 연결 (일찍 연결한 뒤 load가 와도 핀 · 위치만 다시 맞춤) */
  if(d.__pcw){pc_cmSync();pc_pins();pc_scrollBack(d,w);return}d.__pcw=1;
  const pk=u.pc_fk||'',y=u.pc_fc===S.cid&&pk&&(pk===k||(pk[0]==='b'&&k[0]==='b'))?(u.pc_fy||0):0;
  u.pc_fk=k;u.pc_fc=S.cid;u.pc_fy=y;d.__pcy=y;
  const usr=()=>{d.__pcu=1};['wheel','pointerdown','keydown','touchstart'].forEach(t=>w.addEventListener(t,usr,{capture:true,passive:true}));
  pc_scrollBack(d,w);setTimeout(()=>pc_scrollBack(d,w),400);
  w.addEventListener('scroll',()=>{if(fr.id==='pcFrame')u.pc_fy=w.scrollY||0},{passive:true});
  w.addEventListener('mousemove',e=>pc_hover(e,d,w),true);
  d.documentElement.addEventListener('mouseleave',()=>pc_hlOff(d));
  const block=e=>{if(pc_ui().pc_cm&&!pc_isPin(e.target)){e.preventDefault();e.stopPropagation()}};
  w.addEventListener('pointerdown',block,true);w.addEventListener('mousedown',block,true);
  w.addEventListener('click',e=>pc_click(e,d,w),true);
  w.addEventListener('keydown',pc_key,true);
  w.addEventListener('submit',e=>e.preventDefault(),true);
  pc_cmSync();pc_pins();ph_index(d,w);
  if(u.pc_jump){const id=u.pc_jump;u.pc_jump=null;setTimeout(()=>pc_goPin(id),160)}}
const pc_isPin=t=>{const el=pc_el(t);return !!(el&&el.closest&&el.closest('#__pcfb .p'))};
/* 마우스 아래에서 의견을 달 만한 요소 (너무 작은 글자 조각이면 위로) */
function pc_target(t,d){for(let el=pc_el(t);el&&el!==d.body&&el!==d.documentElement;el=el.parentElement){if(el.id==='__pcfb')return null;const r=el.getBoundingClientRect();if((r.width>=40&&r.height>=18)||/^(img|a|button|video|picture|svg)$/i.test(el.tagName))return el}return null}
function pc_snip(el){let s='';for(let n=el,i=0;n&&i<4&&!s;n=n.parentElement,i++){if(/^(BODY|HTML)$/i.test(n.tagName))break;s=String(n.innerText||n.textContent||'').replace(/\s+/g,' ').trim();if(!s){const im=/^img$/i.test(n.tagName)?n:n.querySelector&&n.querySelector('img');if(im)s=String(im.getAttribute('alt')||'').trim()||'이미지'}}
  return s.length>40?s.slice(0,38)+'…':s}
function pc_hover(e,d,w){if(!pc_ui().pc_cm)return;const hl=d.querySelector('#__pcfb .hl');if(!hl)return;const el=pc_isPin(e.target)?null:pc_target(e.target,d);if(!el){hl.classList.remove('on');return}
  const r=el.getBoundingClientRect(),W=d.documentElement.clientWidth||r.right,l=Math.max(0,r.left),rr=Math.min(W,r.right);
  hl.style.left=(l+w.scrollX)+'px';hl.style.top=(r.top+w.scrollY)+'px';hl.style.width=Math.max(0,rr-l)+'px';hl.style.height=r.height+'px';hl.classList.add('on')}
function pc_hlOff(d){const hl=d&&d.querySelector('#__pcfb .hl');if(hl)hl.classList.remove('on')}
function pc_click(e,d,w){const el=pc_el(e.target),pin=el&&el.closest&&el.closest('#__pcfb .p');
  if(pin){e.preventDefault();e.stopPropagation();if(pin.dataset.id)pc_select(pin.dataset.id,'pin');return}
  if(el&&el.closest&&el.closest('#__pcfb'))return;
  if(pc_ui().pc_cm){e.preventDefault();e.stopPropagation();pc_place(e,d,w);return}
  const a=el&&el.closest&&el.closest('a[href]');if(a){const h=String(a.getAttribute('href')||'').trim();if(/^https?:\/\//i.test(h)){e.preventDefault();try{w.open(h,'_blank','noopener')}catch(x){}}
    else if(h[0]==='#'){e.preventDefault();let k=h.slice(1);try{k=decodeURIComponent(k)}catch(x){}const t=k&&(d.getElementById(k)||d.getElementsByName(k)[0]);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}
    else if(!/^(javascript|mailto|tel|sms):/i.test(h))e.preventDefault()}}
function pc_key(e){if(S.route!=='plan-camp'||SH||!$('#alert').hidden)return;
  if(e.key==='Escape'){if(pc_cancelAny(e.target))e.preventDefault();return}
  if(pc_typing(e.target)||e.metaKey||e.ctrlKey||e.altKey||e.repeat||e.isComposing)return;
  if(e.code==='KeyC'&&!S.ro){e.preventDefault();pc_toggleCm()}}
/* 누른 곳에 새 핀 · x는 문서 폭 %, y는 문서 위에서 px */
function pc_place(e,d,w){const u=pc_ui(),W=d.documentElement.clientWidth||390,el=pc_target(e.target,d),src=pc_src(),r2=v=>Math.round(v*100)/100;
  let box=null;if(el){const r=el.getBoundingClientRect();box={x:r2(Math.max(0,(r.left+w.scrollX)/W*100)),y:Math.round(r.top+w.scrollY),w:r2(Math.min(100,r.width/W*100)),h:Math.round(r.height)}}
  u.pc_new={x:r2(Math.max(0,Math.min(100,e.pageX/W*100))),y:Math.max(0,Math.round(e.pageY)),w:W,snip:el?pc_snip(el):'',box,src:src.draft?'draft':'build',at:src.at};
  u.pc_focus=true;pc_hlOff(d);pc_cmSync();pc_pins();pc_panelPatch();pc_focus()}
function pc_pins(){const d=pc_doc();if(!d||!d.documentElement)return;let ly=d.getElementById('__pcfb');
  if(!ly){ly=d.createElement('div');ly.id='__pcfb';ly.innerHTML='<div class="ps"></div><div class="bx"></div><div class="hl"></div>';d.documentElement.appendChild(ly)}
  const u=pc_ui(),src=pc_src(),nos=pc_nos(),H=Math.max(0,((d.body&&d.body.scrollHeight)||0)-6);
  const one=(id,p,cls,lbl,old,tt)=>{const x=Math.max(0,Math.min(100,+p.x||0)),y=Math.max(28,Math.min(H||1e6,+p.y||0));return `<div class="p ${cls}${old?' o':''}${x>88?' r':''}"${id?` data-id="${esc(id)}"`:''} style="left:${x}%;top:${y}px"${tt?` title="${esc((old?'이전 버전 · ':'')+tt)}"`:''}><b>${lbl}</b></div>`};
  let h=pc_vis().filter(t=>t.pin).reverse().map(t=>{const k=pc_prk(t);return one(t.id,t.pin,PC_C[k]+(t.st==='done'?' d':'')+(u.pc_sel===t.id?' s':''),nos[t.id],pc_old(t.pin,src),PC_PR[k]+' · '+String(t.text||'').replace(/\s+/g,' ').slice(0,80))}).join('');
  if(u.pc_new&&!u.pc_new.nopin)h+=one('',u.pc_new,'n s',pc_all().length+1,false,'');
  const ps=ly.querySelector('.ps'),sg=pc_hash(h);if(ps&&ly.dataset.sig!==sg){ly.dataset.sig=sg;ps.innerHTML=h}}
function pc_pulse(id){const d=pc_doc(),p=d&&d.querySelector('#__pcfb .p[data-id="'+CSS.escape(id)+'"]');if(!p)return;p.classList.remove('pu');void p.offsetWidth;p.classList.add('pu');clearTimeout(p._t);p._t=setTimeout(()=>p.classList.remove('pu'),2400)}
function pc_flash(p){const d=pc_doc(),bx=d&&d.querySelector('#__pcfb .bx');if(!bx||!p||!p.box)return;const b=p.box;bx.style.left=(+b.x||0)+'%';bx.style.top=(+b.y||0)+'px';bx.style.width=(+b.w||0)+'%';bx.style.height=(+b.h||0)+'px';bx.classList.remove('on');void bx.offsetWidth;bx.classList.add('on')}
function pc_goPin(id){const fr=$('#pcFrame'),t=S.talk.find(x=>x.id===id);if(!fr||!fr._ready||!t||!t.pin)return;let w;try{w=fr.contentWindow}catch(e){return}if(!w)return;
  const d=pc_cdoc(fr);if(d)d.__pcu=1;
  /* 구성 목록을 누른 뒤라도 마지막에 고른 의견 자리로 */
  const y=Math.max(0,(+t.pin.y||0)-(fr.clientHeight||600)*0.35);ph_go(w,()=>y);
  pc_pulse(id);pc_flash(t.pin)}
/* 의견 고르기 (목록 · 핀 · 투데이에서) */
function pc_select(id,from){const u=pc_ui(),t=S.talk.find(x=>x.id===id);if(!t)return;let ch=u.pc_sel!==id;u.pc_sel=id;
  if(u.pc_edit&&u.pc_edit!==id)pc_edKeep();
  if(!pc_visOk(t)){u.pc_f='all';if(t.st==='done')u.pc_done=true;ch=true}
  if(MDV()&&isMine(t)&&pc_lastAdm(t)>(pc_smd()[id]||0)){pc_seeMd(id);ch=true;renderSide()}
  if(ch){pc_panelPatch();pc_pins()}
  if(t.pin)pc_goPin(id);
  const c=document.getElementById('pcth-'+id);if(c)c.scrollIntoView({block:'nearest',behavior:from==='list'?'auto':'smooth'})}
function pc_cmSync(){const u=pc_ui(),ph=$('#pcPhone');if(ph)ph.classList.toggle('cm',!!u.pc_cm);const t=$('#pcCmbT');if(t)t.textContent=pc_cmbTx();
  const d=pc_doc();if(d&&d.documentElement){d.documentElement.classList.toggle('__pcfb-on',!!u.pc_cm);if(!u.pc_cm)pc_hlOff(d)}}
function pc_toggleCm(on){const u=pc_ui();if(S.ro)return;u.pc_cm=on==null?!u.pc_cm:!!on;
  if(!u.pc_cm&&u.pc_new&&!u.pc_new.nopin&&!String(u.pc_cmp.text||'').trim())u.pc_new=null;
  if(u.pc_cm)pc_edKeep();
  pc_cmSync();pc_pins();pc_panelPatch()}
/* 고치던 의견은 다른 곳을 누르거나 화면을 떠나면 그대로 저장 (취소 · Esc를 누를 때만 버림) */
async function pc_edKeep(){const u=pc_ui(),id=u.pc_edit,e=u.pc_et,cid=S.cid;u.pc_edit=null;u.pc_et=null;if(!id||!e||S.ro)return;
  const text=String(e.text||'').trim(),pr=PC_PR[e.pr]?e.pr:e.p0;if(!text||(text===String(e.t0||'').trim()&&pr===e.p0))return;
  if(await W.upd('talk/'+id,{text,pr,edAt:Date.now()})){toast('고친 의견을 저장했어요');return}
  if(S.cid===cid&&!u.pc_edit){u.pc_edit=id;u.pc_et=e;pc_panelPatch()}}
window.addEventListener('pagehide',()=>{pc_edKeep()});
function pc_blurPanel(){const a=document.activeElement;if(a&&a.closest&&a.closest('#pcPanel'))a.blur()}
function pc_cancelCmp(){const u=pc_ui();u.pc_new=null;u.pc_cm=false;pc_blurPanel();pc_cmSync();pc_pins();pc_panelPatch()}
/* Esc · 수정 취소 → 새 의견 · 선택 취소 → 답글 칸 나가기 */
function pc_cancelAny(t){const u=pc_ui();
  if(u.pc_edit){u.pc_edit=null;u.pc_et=null;pc_blurPanel();pc_panelPatch();return true}
  if(u.pc_new||u.pc_cm){pc_cancelCmp();return true}
  if(t&&t.dataset&&t.dataset.pcRep!=null){t.blur();return true}
  return false}

/* ───────── 저장 ───────── */
async function pc_send(){const u=pc_ui(),f=$('#pcCmp');if(!f||u.pc_busy||S.ro)return;const v=formVals(f),ta=$('#pcCmpT'),text=String(ta?ta.value:v.text||'').trim();
  if(!text){toast('내용을 적어 주세요');if(ta)ta.focus();return}
  if(!WHO()){const team=chipVal(v,'team'),name=String(v.name||'').trim();if(!team||!name){toast('팀과 이름을 적어 주세요');return}LS.set('me',{team,name})}
  const w=WHO();if(!w)return;
  const n=u.pc_new||{nopin:true},pr=PC_PR[u.pc_cmp.pr]?u.pc_cmp.pr:'want',id=nid('t');
  const doc={camp:S.cid,topic:'_fb',text,pr,team:w.team,name:w.name,uid:S.uid||'',adm:!!w.adm,st:'open',re:[],at:Date.now()};
  if(!n.nopin)doc.pin={x:n.x,y:n.y,w:n.w,snip:n.snip||'',src:n.src,at:n.at||0,box:n.box||null};
  u.pc_busy=true;const ok=await W.set('talk/'+id,doc);u.pc_busy=false;if(!ok)return;
  u.pc_new=null;u.pc_cmp={text:'',pr:'want',team:'',name:''};u.pc_cm=false;u.pc_sel=id;if(u.pc_f!=='all'&&u.pc_f!==pr)u.pc_f='all';
  pc_blurPanel();pc_cmSync();toast('의견을 남겼어요');sched()}
async function pc_reply(id){const u=pc_ui(),t=S.talk.find(x=>x.id===id);if(!t||S.ro||u.pc_busy||!(A()||isMine(t)))return;
  const ta=document.querySelector('[data-pc-rep="'+CSS.escape(id)+'"]'),text=String(ta?ta.value:u.pc_rt[id]||'').trim();if(!text){if(ta)ta.focus();return}
  const w=WHO();if(!w){meSheet(()=>pc_reply(id));return}
  const re=[...(t.re||[]).filter(Boolean),{text,team:w.team,name:w.name,adm:!!w.adm,uid:S.uid||'',at:Date.now()}];
  u.pc_busy=true;const ok=await W.upd('talk/'+id,{re});u.pc_busy=false;if(!ok)return;
  delete u.pc_rt[id];if(ta)ta.value='';pc_blurPanel();if(!w.adm)pc_seeMd(id);sched()}
function pc_cmpSave(){const f=$('#pcCmp');if(!f)return;const u=pc_ui(),v=formVals(f),ta=$('#pcCmpT');u.pc_cmp.text=ta?ta.value:'';if('name' in v)u.pc_cmp.name=v.name;if('team' in v)u.pc_cmp.team=chipVal(v,'team')}
/* HTML 초안 올리기 · 파일 고르기 창은 화면을 다시 그려도 사라지지 않도록 body에 하나만 둠 */
let pc_fileEl=null;
function pc_fileIn(){if(!pc_fileEl){pc_fileEl=document.createElement('input');pc_fileEl.type='file';pc_fileEl.accept='.html,.htm,text/html';pc_fileEl.hidden=true;
  pc_fileEl.addEventListener('change',()=>{const f=pc_fileEl.files&&pc_fileEl.files[0];pc_fileEl.value='';if(f)pc_upload(f)});document.body.appendChild(pc_fileEl)}return pc_fileEl}
async function pc_upload(file){const c=C();if(!c||!A()||S.ro)return;const big='파일이 너무 커요 (900KB까지). 이미지는 파일 대신 링크로 넣어 주세요';
  if(!/\.html?$/i.test(file.name||'')&&!/html/i.test(file.type||'')){toast('HTML 파일(.html)을 올려 주세요');return}
  if(file.size>PC_MAX){toast(big);return}
  let html='';try{const buf=await file.arrayBuffer();try{html=new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch(e){html=new TextDecoder('euc-kr').decode(buf)}}catch(e){toast('파일을 읽지 못했어요');return}
  if(!/<[a-z!]/i.test(html)){toast('HTML 파일(.html)을 올려 주세요');return}
  if(new Blob([html]).size>PC_MAX){toast(big);return}
  if(S.draft&&S.draft.html&&!(await ask('초안을 바꿀까요?',(S.draft.name||'지금 초안')+' → '+file.name,'바꾸기')))return;
  if(await W.set('samp/'+c.id+'__html',{camp:c.id,html,name:file.name,at:Date.now(),by:pc_who(WHO())})){toast('초안을 올렸어요');cf_afterUp(html,c.id)}}
/* MD 모듈 추가 제안 */
function pc_askSheet(){if(!WHO())return meSheet(pc_askSheet);const ms=sortedMods();
  sheet({t:'모듈 추가 제안',ok:'보내기',ios:true,html:grp(fse('after','어디 뒤에 넣을까요',(ms[ms.length-2]||{}).id||'',ms.map(m=>[m.id,[(m.head||{}).time,m.name].filter(Boolean).join(' ')]))+fse('kind','모듈 유형','bslide',Object.entries(KINDS).filter(([k])=>!['kv','outro','benefit','event','eventline','head'].includes(k)).map(([k,v])=>[k,v.n]))+fi('title','모듈 제목','')+fta('note','넣고 싶은 내용 (브랜드, 기획전 ID, 상품 등)','')),
    onOk:(f,v)=>{if(!v.title){toast('모듈 제목을 적어 주세요');return false}const w=WHO()||{};return W.set('asks/'+nid('a'),{camp:S.cid,after:v.after,kind:v.kind,title:v.title,note:v.note,team:w.team||'',name:w.name||'',uid:S.uid||'',at:Date.now(),st:'검토'})}})}

/* ───────── 동작 ───────── */
const pc_byId=el=>S.talk.find(x=>x.id===(el&&el.dataset&&el.dataset.id));
Object.assign(ACT,{
  pcCm:()=>pc_toggleCm(),
  pcCmOff:()=>pc_toggleCm(false),
  pcNoPin:()=>{const u=pc_ui();if(S.ro)return;pc_edKeep();u.pc_new={nopin:true};u.pc_cm=false;u.pc_focus=true;pc_cmSync();pc_pins();pc_panelPatch();pc_focus()},
  pcCancel:()=>pc_cancelCmp(),
  pcPr:el=>{pc_ui().pc_cmp.pr=el.dataset.v;el.parentNode.querySelectorAll('button').forEach(b=>{const on=b===el;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})},
  pcSend:()=>pc_send(),
  pcMe:()=>meSheet(),
  pcF:el=>{pc_ui().pc_f=el.dataset.f;pc_panelPatch(true);pc_pins()},
  pcDone:()=>{const u=pc_ui();u.pc_done=!u.pc_done;pc_panelPatch(true);pc_pins()},
  pcSel:(el,e)=>{const a=e&&e.target&&e.target.closest&&e.target.closest('a[href]');if(a){window.open(a.href,'_blank','noopener');return}pc_select(el.dataset.id,'list')},
  pcReply:el=>pc_reply(el.dataset.id),
  pcResolve:async el=>{const t=pc_byId(el);if(!t||!A()||S.ro)return;const done=t.st!=='done';if(await W.upd('talk/'+t.id,{st:done?'done':'open',doneAt:done?Date.now():0,doneBy:done?pc_who(WHO()):''}))toast(done?'해결했어요':'다시 열었어요')},
  pcEdit:el=>{const u=pc_ui(),t=pc_byId(el);if(!t||!isMine(t)||S.ro)return;if(u.pc_edit!==t.id)pc_edKeep();u.pc_edit=t.id;u.pc_sel=t.id;u.pc_et={text:t.text||'',pr:pc_prk(t),t0:t.text||'',p0:pc_prk(t)};u.pc_efocus=true;pc_panelPatch();pc_focus()},
  pcEditPr:el=>{const u=pc_ui();if(!u.pc_et)return;u.pc_et.pr=el.dataset.v;el.parentNode.querySelectorAll('button').forEach(b=>{const on=b===el;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})},
  pcEditSave:async el=>{const u=pc_ui(),t=pc_byId(el),ta=$('#pcEditT');if(!t||!ta||!isMine(t))return;const text=ta.value.trim();if(!text){toast('내용을 적어 주세요');ta.focus();return}
    const pr=PC_PR[(u.pc_et||{}).pr]?u.pc_et.pr:pc_prk(t);if(await W.upd('talk/'+t.id,{text,pr,edAt:Date.now()})){u.pc_edit=null;u.pc_et=null;pc_blurPanel();sched()}},
  pcEditCancel:()=>{const u=pc_ui();u.pc_edit=null;u.pc_et=null;pc_blurPanel();pc_panelPatch()},
  pcDel:async el=>{const u=pc_ui(),t=pc_byId(el);if(!t||S.ro||!(A()||isMine(t)))return;if(!(await ask('의견을 삭제할까요?',(t.re||[]).length?'답글도 함께 지워져요.':'','삭제',1)))return;if(await W.del('talk/'+t.id)){if(u.pc_sel===t.id)u.pc_sel=null;toast('삭제했어요')}},
  pcUp:()=>{if(A()&&!S.ro&&C())pc_fileIn().click()},
  pcDl:()=>{const c=C();if(!c)return;if(S.draft&&S.draft.html){save(S.draft.name||fname(c,'초안'),S.draft.html);return}save(fname(c,'캠페인'),cpDoc(c,S.mods,S.rows.filter(co_live),S.samp))},
  pcDraftDel:async()=>{const c=C();if(!c||!A()||S.ro||!S.draft)return;if(!(await ask('초안을 내릴까요?','취합 양식으로 만든 화면이 대신 보여요.','내리기',1)))return;if(await W.del('samp/'+c.id+'__html'))toast('초안을 내렸어요')},
  /* 투데이 → 캠페인 기획 (그 의견을 골라서 열기) */
  pcGo:el=>{const u=pc_ui(),id=el.dataset.id;if(u.pc_vc!==S.cid){if(u.pc_vc)pc_campReset(u);u.pc_vc=S.cid}
    if(id){const t=S.talk.find(x=>x.id===id);u.pc_sel=id;u.pc_jump=id;if(t&&!pc_visOk(t)){u.pc_f='all';if(t.st==='done')u.pc_done=true}if(t&&MDV()&&isMine(t))pc_seeMd(id)}
    if(el.dataset.cm&&!S.ro)u.pc_cm=true;go('plan-camp')},
  pcAskNew:()=>pc_askSheet(),
  /* 투데이 › 피드백의 모듈 제안 → 상품 화면 아래 '모듈 추가 제안' */
  askGo:async()=>{if(S.ui.ed)await edEnd();S.ui.co_ask=1;go('collect-products')},
  pcAskOk:async el=>{if(!A()||S.ro)return;const a=S.asks.find(x=>x.id===el.dataset.id),ms=sortedMods();if(!a||a.st==='반영'||a._b)return;a._b=1;const i=ms.findIndex(m=>m.id===a.after),p=ms[i],n=ms[i+1],ord=p?(n?((p.ord||0)+(n.ord||0))/2:(p.ord||0)+1):(ms.length?(ms[ms.length-1].ord||0)+1:1);
    const id=nid('m'),cl=(KINDS[a.kind]||{}).c;
    if(await W.set('mods/'+id,{camp:S.cid,ord,name:a.title,kind:a.kind,code:(KINDS[a.kind]||{}).code||'',head:{type:'mhd',title:a.title,desc:''},tabs:cl?[{n:a.kind==='look'?'LOOK 01':'전체',hint:'',note:''}]:[],guide:a.note||'',min:0,max:0,brandMax:cl==='product'?3:0,folder:'',props:{},ref:{t:'',url:'',imgs:[]},from:pc_who(a),upd:Date.now()}))
      {await W.upd('asks/'+a.id,{st:'반영',mod:id});toast('취합 표에 넣었어요. 양식 수정에서 다듬어 주세요')}else a._b=0},
  pcAskNo:el=>{if(A()&&!S.ro)W.upd('asks/'+el.dataset.id,{st:'보류'})},
  askNew:()=>pc_askSheet()});

/* ───────── 입력 · 단축키 ───────── */
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.closest)return;
  if(t.closest('#pcCmp'))pc_cmpSave();
  else if(t.dataset&&t.dataset.pcRep!=null){pc_ui().pc_rt[t.dataset.pcRep]=t.value;pc_grow(t)}
  else if(t.id==='pcEditT'){const u=pc_ui();if(u.pc_et)u.pc_et.text=t.value}});
document.addEventListener('change',e=>{const t=e.target;if(t&&t.closest&&t.closest('#pcCmp'))pc_cmpSave()});
document.addEventListener('scroll',e=>{const t=e.target;if(!t||!t.classList)return;if(t.classList.contains('pc-list')&&t.dataset.sk)S.ui['pc_sk_'+t.dataset.sk]=t.scrollTop},true);
/* C: 의견 남기기 · Esc: 취소 (시트보다 먼저 받지 않도록 시트 · 알림이 열려 있으면 그냥 둠) */
document.addEventListener('keydown',e=>{if(S.route!=='plan-camp'||!C())return;
  if(e.key==='Escape'){if(SH||!$('#alert').hidden||(e.target&&e.target.id==='q'))return;if(pc_cancelAny(e.target))e.preventDefault();return}
  pc_key(e)},true);
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||!(e.metaKey||e.ctrlKey)||e.isComposing)return;const t=e.target;if(!t||!t.closest)return;
  if(t.closest('#pcCmp')){e.preventDefault();pc_send()}
  else if(t.dataset&&t.dataset.pcRep!=null){e.preventDefault();pc_reply(t.dataset.pcRep)}
  else if(t.id==='pcEditT'){const b=$('#pcPanel [data-a="pcEditSave"]');if(b){e.preventDefault();ACT.pcEditSave(b)}}});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if((OLDR[h]||h)==='plan-camp')return;const u=pc_ui();u.pc_vk=null;u.pc_cm=false;pc_edKeep();if(u.pc_new&&!String(u.pc_cmp.text||'').trim())u.pc_new=null});

/* ───────── 투데이 위젯 · 배지 ───────── */
/* 관리자 · 담당자: 새 피드백 (필수 반영 먼저, 최신순) */
function fbTodayHTML(){const all=pc_all(),ak=S.asks.filter(a=>!a.st||a.st==='검토').sort((a,b)=>(b.at||0)-(a.at||0)),open=all.filter(t=>t.st!=='done'),seen=pc_seenTs(),nos=pc_nos();
  let h=sh('새 피드백','',1);
  if(!S.got.talk)return h+'<p class="note">불러오는 중이에요</p>';
  if(!open.length&&!ak.length)return h+'<p class="note">새 피드백이 없어요</p>';
  h+=ak.map(a=>`<button type="button" class="pc-ti" data-a="askGo"><span class="pc-ti-h"><span class="pc-tag a">모듈 제안</span><time>${esc(tAgo(a.at))}</time></span><span class="pc-ti-t">${esc(a.title||'')}</span><small>${esc(pc_who(a))}</small></button>`).join('');
  const xs=open.slice().sort((a,b)=>((pc_prk(a)==='must'?0:1)-(pc_prk(b)==='must'?0:1))||((b.at||0)-(a.at||0)));
  h+=xs.slice(0,5).map(t=>{const k=pc_prk(t),c=PC_C[k],rn=(t.re||[]).length,nw=pc_newS(t,seen);
    return `<button type="button" class="pc-ti" data-a="pcGo" data-id="${esc(t.id)}"><span class="pc-ti-h"><span class="pc-no ${c}">${nos[t.id]}</span><span class="pc-pr ${c}">${PC_PR[k]}</span>${nw?`<span class="pc-new">${nw}</span>`:''}${t.pin&&t.pin.snip?`<span class="pc-ti-s">${esc(t.pin.snip)}</span>`:''}<time>${esc(tAgo(t.at))}</time></span><span class="pc-ti-t">${esc(t.text)}</span><small>${esc(pc_who(t))}${rn?' · 답글 '+rn:''}</small></button>`}).join('');
  return h+`<button type="button" class="pc-more" data-a="pcGo">${xs.length>5?`${xs.length-5}건 더 보기`:'캠페인 기획에서 보기'}</button>`}
/* MD: 내 의견 · 최근 답변 (안 읽은 답변은 '답변 도착') */
function fbMineHTML(){const ok=!!C()&&routeOK('plan-camp'),nos=pc_nos(),sm=pc_smd(),mine=pc_all().filter(isMine).sort((a,b)=>pc_act(b)-pc_act(a));
  let h=sh('내 의견',ok&&!S.ro?'<button type="button" class="co-mb" data-a="pcGo" data-cm="1">의견 남기기</button>':'',1);
  if(!S.got.talk)return h+'<p class="note">불러오는 중이에요</p>';
  if(!mine.length)return h+'<p class="note">남긴 의견이 없어요</p>';
  h+=mine.slice(0,5).map(t=>{const k=pc_prk(t),c=PC_C[k],adm=(t.re||[]).filter(r=>r&&r.adm),last=adm[adm.length-1],nw=!!last&&(last.at||0)>(sm[t.id]||0),tag=ok?'button':'div';
    return `<${tag} class="pc-ti"${ok?` type="button" data-a="pcGo" data-id="${esc(t.id)}"`:''}><span class="pc-ti-h"><span class="pc-no ${c}">${nos[t.id]}</span><span class="pc-pr ${c}">${PC_PR[k]}</span>${nw?'<span class="pc-new">답변 도착</span>':t.st==='done'?'<span class="pc-tag">해결됨</span>':''}<time>${esc(tAgo(t.at))}</time></span><span class="pc-ti-t">${esc(t.text)}</span>${last?`<span class="pc-ti-re${nw?' new':''}"><b>${esc(pc_who(last))}</b> · ${esc(tAgo(last.at))}<span>${esc(last.text)}</span></span>`:t.st==='done'?'':'<small>답변 대기</small>'}</${tag}>`}).join('');
  if(mine.length>5&&ok)h+=`<button type="button" class="pc-more" data-a="pcGo">${mine.length-5}건 더 보기</button>`;
  return h}
/* 챙길 피드백 수 (캠페인 기획 메뉴의 빨간 숫자): 관리자 · 담당자 = 해결 전 의견 / MD = 안 읽은 답변이 있는 내 의견 */
const fbTodo=()=>A()?(S.got.talk?pc_all().filter(t=>t.st!=='done').length:0):fbUnseen();
/* 아직 답하지 않은 모듈 추가 제안 (상품 화면 아래에서 반영 · 보류) · 상품 메뉴와 투데이 › 피드백 숫자에 더함 */
const askTodo=()=>A()?S.asks.filter(a=>!a.st||a.st==='검토').length:0;
function fbUnseen(){if(!C()||!S.got.talk)return 0;const all=pc_all();
  const sm=pc_smd();return all.filter(t=>isMine(t)&&pc_lastAdm(t)>(sm[t.id]||0)).length}
