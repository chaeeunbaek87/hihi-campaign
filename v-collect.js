/* v-collect.js — 취합 (상품 · 혜택 · 라이브 · 이벤트 · 내 항목) · 검색
   상품 · 라이브: 왼쪽 기획전 화면(스크롤 · 구성 목록) + 오른쪽 취합 칸. 화면이나 목록에서 영역을 누르면 오른쪽 칸만 그 모듈의 표로 바뀜 · '목록으로'(또는 브라우저의 뒤로 가기)로 돌아옴
   입력 표: 수정 · 저장 버튼 없음. 칸을 눌러 바로 적으면 0.8초 뒤, 그 줄 · 탭 · 화면을 벗어나면 바로 저장 (엑셀 붙여넣기 · Enter 아래 · Tab 오른쪽)
   팀 배정: mods.tabs[i].team = [팀 이름] (없으면 모든 팀) · MD 화면에는 우리 팀 탭과 모든 팀 탭만 보임
   혜택 · 이벤트: 위에는 전관 혜택 · 기획전 이벤트를 문서처럼 크게 (수정을 눌러 그 자리에서 적음), 아래에는 팀 취합 표와 문의를 작게 */
css(`
/* ── 취합 칸 ── */
.co-pane{display:flex;flex-direction:column;min-width:0;border:1px solid var(--ln);border-radius:16px;background:var(--pn);overflow:hidden}
.co-ph{position:relative;z-index:4;flex:none;padding:0 28px;border-bottom:1px solid var(--ln);background:var(--pn)}
.co-pb{flex:1 1 auto;min-height:0;padding:0 28px 36px;overflow-y:auto;overscroll-behavior:contain}
.co-pb.s{padding-top:28px}
.co-sp{flex:1 1 auto}
/* 목록으로 · 이전 · 다음 */
.co-nav{display:flex;align-items:center;gap:8px;padding:20px 0 0}
.co-back{display:inline-flex;align-items:center;gap:5px;height:40px;padding:0 20px 0 12px;border:0;border-radius:20px;background:var(--tint);color:var(--on);font-size:16px;font-weight:600;letter-spacing:-.2px;white-space:nowrap}
.co-back svg{width:18px;height:18px}
.co-back:hover{opacity:.86}
.co-nv{display:inline-flex;align-items:center;gap:3px;height:36px;padding:0 14px 0 9px;border:0;border-radius:18px;background:var(--fill);color:var(--ink);font-size:14.5px;font-weight:500;white-space:nowrap}
.co-nv.x{padding:0 9px 0 14px}
.co-nv svg{width:14px;height:14px}
.co-nv:hover:not(:disabled){background:light-dark(#E3E4E8,#3A3A3C)}
.co-nv:disabled{color:var(--ink3);cursor:default}
.co-hd{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;padding:18px 0 20px}
.co-hd h2{flex:1 1 300px;min-width:0;margin:0;font-size:22px;line-height:30px;font-weight:700;letter-spacing:-.5px;overflow-wrap:anywhere}
.co-hd h2 span{margin-right:8px;color:var(--ink2);font-weight:600;font-variant-numeric:tabular-nums}
.co-hd h2 small{display:block;margin-top:2px;color:var(--ink2);font-size:15px;line-height:22px;font-weight:400;letter-spacing:-.2px}
.co-nav+.co-hd{padding-top:16px}
.co-ph .chips{gap:4px!important;margin:-6px -28px 0!important;padding:0 16px;border:0!important;flex-wrap:wrap}
.co-ph .chip,.co-cd .chip{display:inline-flex;align-items:center;gap:6px;height:46px!important;padding:0 12px;font-size:15.5px!important;margin-bottom:0}
.co-ph .chip i,.co-cd .chip i{margin:0;font-size:14px;opacity:1;color:var(--ink2);font-weight:500;font-variant-numeric:tabular-nums}
.co-ph .chip i.lo,.co-cd .chip i.lo{color:var(--red);font-weight:700}
.co-ph .chip em:not(.rb-n){font-style:normal;font-size:13px;font-weight:500;color:var(--ink2)}
.co-tg{display:inline-flex;align-items:center;height:26px;padding:0 11px;border-radius:13px;background:var(--fill);color:var(--ink2);font-size:13.5px;font-weight:600;white-space:nowrap}
.co-tg.u{background:#DDF1F2;color:#0B4C4F}
.co-mb{flex:none;display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 14px;border:0;border-radius:16px;background:var(--fill);color:var(--ink);font-size:14px;font-weight:500;line-height:1;white-space:nowrap;text-decoration:none;cursor:pointer}
.co-mb svg{width:14px;height:14px}
.co-mb:hover{background:light-dark(#E3E4E8,#3A3A3C)}
.co-mb.k{background:var(--tint);color:var(--on)}
/* ── 목록 머리: 숫자 · 콘텐츠 ID ── */
.co-st{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(max-content,1fr);margin:0 -28px;border-bottom:1px solid var(--ln)}
.co-st>*{min-width:0;padding:20px 12px 18px 24px;border:0;background:none;color:inherit;font:inherit;text-align:left}
.co-st>*:first-child{padding-left:28px}
.co-st>*+*{border-left:1px solid var(--ln)}
.co-st>button:hover{background:var(--hover)}
.co-st small{display:block;font-size:14px;line-height:20px;white-space:nowrap;color:var(--ink2);overflow:hidden;text-overflow:ellipsis}
.co-st b{display:block;margin-top:2px;font-size:25px;line-height:32px;font-weight:700;letter-spacing:-.6px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.co-st .r b{color:var(--red)}
.co-st small i{font-style:normal}
.co-lock+.co-st.w{margin-top:20px}
.co-st.w{max-width:620px;margin:0 0 28px;border:1px solid var(--ln);border-radius:16px;background:var(--pn);overflow:hidden}
.co-id{display:flex;align-items:center;gap:12px;min-height:60px;font-size:15px}
.co-id .k{flex:none;color:var(--ink2);font-size:14.5px}.co-id b{flex:none}
.co-num{font-weight:600;font-variant-numeric:tabular-nums}
.co-cid{flex:none;width:128px;height:36px;padding:0 12px;border:0;border-radius:8px;background:var(--fill);font-size:15px;font-weight:600;font-variant-numeric:tabular-nums;outline:none;transition:background .12s,box-shadow .12s}
.co-cid::placeholder{font-weight:400;color:var(--ink3)}
.co-cid:focus{background:var(--pn);box-shadow:0 0 0 1.5px var(--tint)}
.co-url{flex:0 1 auto;min-width:0;margin-left:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:light-dark(#0066CC,#4DA3FF);font-size:15px;text-decoration:none}
.co-url:hover{text-decoration:underline}
.co-id .co-url{margin-left:4px;font-size:14.5px}
/* MD 머리: 기한 · 우리 팀 */
.co-due{display:flex;align-items:center;gap:16px;padding:22px 0 18px}
.co-due div{flex:1 1 auto;min-width:0}
.co-due b{display:block;font-size:20px;line-height:28px;font-weight:700;letter-spacing:-.4px}
.co-due small{display:block;margin-top:1px;font-size:14.5px;line-height:21px;color:var(--ink2)}
.co-due em{flex:none;font-style:normal;font-size:30px;line-height:36px;font-weight:700;letter-spacing:-.6px;white-space:nowrap}
.co-due em.r{color:var(--red)}
.co-us{display:flex;align-items:center;flex-wrap:wrap;gap:10px 14px;margin:0 -28px;padding:14px 28px;border-top:1px solid var(--ln);font-size:15.5px}
.co-us .segc button{height:32px;line-height:32px;padding:0 16px;font-size:14.5px}
.co-us .segc i{margin-left:5px;font-style:normal;color:var(--ink2);font-variant-numeric:tabular-nums}
.co-tb{display:inline-flex;align-items:center;gap:5px;height:36px;padding:0 12px 0 16px;border:0;border-radius:18px;background:#DDF1F2;color:#0B4C4F;font-size:15.5px;font-weight:700;white-space:nowrap}
.co-tb svg{width:13px;height:13px}
.co-us .n b{font-weight:700}.co-us .n b.r{color:var(--red)}
.co-tms{display:flex;flex-wrap:wrap;gap:8px}
.co-tms button{height:36px;padding:0 16px;border:0;border-radius:18px;background:var(--fill);color:var(--ink);font-size:15px;font-weight:500;white-space:nowrap}
.co-tms button:hover{background:light-dark(#E3E4E8,#3A3A3C)}
.co-tms button.on{background:var(--tint);color:var(--on);font-weight:600}
.co-tms button i{margin-left:6px;font-style:normal;font-size:13.5px;opacity:.6;font-variant-numeric:tabular-nums}
.co-tmh{padding:22px 0 20px}
.co-tmh h2{margin:0 0 14px;font-size:19px;line-height:26px;font-weight:700;letter-spacing:-.4px}
/* 공지 · 안내 */
.co-nt{display:flex;align-items:baseline;gap:12px;margin:0 -28px;padding:16px 28px;border-bottom:1px solid var(--ln);background:light-dark(#F1FAFA,#122526)}
.co-nt p{flex:1;margin:0;font-size:15px;line-height:23px;white-space:pre-line;overflow-wrap:anywhere}
.co-nt small{flex:none;font-size:13.5px;color:var(--ink2);white-space:nowrap}
.co-lock{margin:20px 0 0;padding:12px 16px;border-radius:12px;background:color-mix(in srgb,var(--red) 7%,var(--pn));color:var(--red);font-size:14.5px;line-height:21px;font-weight:600}
/* ── 모듈 목록 ── */
.co-ml{margin:0 -28px}
.co-mr{display:grid;grid-template-columns:52px minmax(0,1fr) auto 10px;align-items:start;gap:2px 16px;padding:16px 28px 18px;cursor:pointer}
.co-mr+.co-mr{border-top:1px solid light-dark(#F0F0F2,#262628)}
.co-mr.g0+.co-mr.g0,.co-mr+.co-mr.g0{border-top-color:light-dark(#DADADF,#3A3A3C)}
.co-mr[data-a]:hover{background:var(--hover)}
.co-mr.see{background:light-dark(#EEF5FF,#14202E)}
.co-mr .tm{font-size:15px;line-height:24px;font-weight:700;color:var(--ink2);font-variant-numeric:tabular-nums;white-space:nowrap}
.co-mr .nm{min-width:0}
.co-mr .nm>b{display:block;font-size:16.5px;line-height:24px;font-weight:600;letter-spacing:-.3px;overflow-wrap:anywhere}
.co-mr .ct{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:6px;min-height:24px}
.co-mr .ct>b{font-size:16.5px;font-weight:700;font-variant-numeric:tabular-nums}
.co-mr .chev{margin-top:6px;width:8px;height:13px;color:var(--ink3)}
.co-mr .bd,.co-tl .bd,.co-g .bd,.co-asks .bd{height:24px;padding:0 9px;border-radius:12px;font-size:13px}
.co-tks{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.co-tk{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:0;border-radius:8px;background:var(--fill);color:var(--ink2);font-size:14px;white-space:nowrap}
.co-tk b{color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}
.co-tk.lo b{color:var(--red)}
.co-tk.u{background:#DDF1F2;color:#0B4C4F}
.co-tk.u b{color:#0B4C4F}.co-tk.u.lo b{color:var(--red)}
span.co-tk[data-a]:hover{background:light-dark(#E0E1E5,#3A3A3C)}span.co-tk.u[data-a]:hover{background:#C6E6E8}
/* 팀 배정 */
button.co-tk{height:32px;padding:0 12px;border-radius:16px;color:var(--ink);font-size:14.5px;box-shadow:inset 0 0 0 1px transparent}
button.co-tk:hover{background:light-dark(#E3E4E8,#3A3A3C)}
button.co-tk small{font-size:13px;color:var(--ink2)}
button.co-tk.on{background:var(--tint);color:var(--on);font-weight:600}
button.co-tk.on small{color:inherit;opacity:.7}
button.co-tk svg{width:13px;height:13px;margin-left:-3px}
.co-ta{grid-column:3/-1;margin:-4px -14px 0 0;height:32px;padding:0 14px;border:0;border-radius:16px;background:none;color:var(--ink2);font-size:14px;font-weight:500;white-space:nowrap}
.co-ta:hover{background:var(--fill);color:var(--ink)}
/* 모듈 추가 제안 */
.co-asks{margin:0 -28px}
.co-ask{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;padding:14px 28px;border-top:1px solid var(--ln)}
.co-ask b{display:block;font-size:15.5px;line-height:23px;font-weight:600}
.co-ask small{display:block;margin-top:1px;font-size:14px;line-height:20px;color:var(--ink2);overflow-wrap:anywhere}
.co-ask>span{display:flex;align-items:center;gap:6px}
/* ── 모듈 안내 ── */
.co-gd{padding:20px 0 0;font-size:15.5px;line-height:24px}
.co-gd p{margin:0;white-space:pre-line;overflow-wrap:anywhere}
.co-pt{display:flex;align-items:center;gap:10px;margin-top:10px;font-size:14.5px;line-height:21px;color:var(--ink2)}
.co-pt>span{flex:none}
.co-pt code{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:inherit;color:var(--ink)}
.co-tl{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;min-height:36px;margin:22px 0 12px}
.co-tl h3{margin:0;font-size:18px;line-height:26px;font-weight:700;letter-spacing:-.3px}
.co-tl>p{flex:0 1 auto;min-width:0;margin:0;font-size:14.5px;line-height:21px;color:var(--ink2);overflow-wrap:anywhere}
.co-tn{flex:none;font-size:15px;color:var(--ink2);font-variant-numeric:tabular-nums;white-space:nowrap}
.co-tn b{color:var(--ink);font-size:18px}
.co-tn b.r{color:var(--red)}
.co-tr{display:flex;align-items:center;gap:8px;margin-left:auto}
.co-tr .sv-st{margin-right:4px}
.warn.co-warn{margin:0 0 12px;font-size:14.5px;line-height:21px}
/* ── 입력 표 ── */
.co-w{position:relative;margin:0 -28px;border-bottom:1px solid var(--ln);overflow-x:auto;overscroll-behavior-x:contain}
.co-w.fit{overflow:visible}.co-w:not(.fit){--co-th:0px}
.co-g{border-collapse:separate;border-spacing:0;table-layout:fixed;font-size:15px;line-height:22px;letter-spacing:-.2px}
.co-g th{position:sticky;top:var(--co-th,0px);z-index:3;height:42px;padding:0 12px;border-top:1px solid var(--ln);border-bottom:1px solid var(--ln);background:var(--th);color:var(--ink2);font-size:14px;font-weight:600;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.co-g td{position:relative;height:47px;padding:0;border-bottom:1px solid light-dark(#ECECEF,#2A2A2C);background:var(--pn);vertical-align:top}
.co-g tr:last-child td{border-bottom:0}
.co-g th+th,.co-g td+td{border-left:1px solid light-dark(#F0F0F3,#262628)}
.co-g .n{padding:0;text-align:center}
.co-g td.n{color:var(--ink2);font-size:14px;line-height:46px;font-variant-numeric:tabular-nums}
.co-g .ok{padding:0;text-align:center}
.co-g td.ok{padding-top:12px}
.co-w:not(.fit) .n{position:sticky;left:0;z-index:2}.co-w:not(.fit) th.n{z-index:4}
.co-g textarea,.co-g input,.co-g select{display:block;width:100%;height:46px;margin:0;padding:12px;border:0;border-radius:0;background:none;color:var(--ink);font:inherit;letter-spacing:inherit;outline:none;resize:none}
.co-g textarea{height:auto;min-height:46px;overflow:hidden;overflow-wrap:anywhere;field-sizing:content}
.co-g select{appearance:none;-webkit-appearance:none;padding-right:26px;cursor:pointer;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%238E8E93' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat right 10px center/9px 6px}
.co-g td.c{cursor:text}
.co-g :is(textarea,input,select){scroll-margin-top:calc(var(--co-th,0px) + 46px)}
.co-g td.c:hover{background:var(--hover)}
.co-g td.c:focus-within{z-index:1;background:var(--pn);box-shadow:inset 0 0 0 2px light-dark(#0A66D8,#4DA3FF)}
.co-g td.num textarea,.co-g td.num.ro,.co-g tr.co-ex td.num,.co-g th.num{text-align:right;font-variant-numeric:tabular-nums}
.co-g input[data-f=code],.co-g input[data-f=cid]{font-variant-numeric:tabular-nums}
.co-g td.ro{padding:12px;white-space:pre-line;overflow-wrap:anywhere}
.co-g td.bad{background:light-dark(#FFF0F1,#3A1517)}
.co-g td.bad textarea,.co-g td.bad input{color:var(--red)}
.co-g td.chg{background:light-dark(#FFF6E5,#332711)}
.co-g td .pv{display:block;margin-top:-8px;padding:0 12px 10px;font-size:13.5px;line-height:19px;color:var(--ink2);overflow-wrap:anywhere}
.co-g td.ro .pv{margin:2px 0 0;padding:0}
.co-g td.who textarea,.co-g td.who.ro{color:var(--ink2);font-size:14px}.co-g td.who textarea::placeholder{color:var(--ink3)}
.co-g tr:not(.has) td.who textarea,.co-g tr:not(.has) select{color:var(--ink3)}
.co-g .bds{display:flex;flex-wrap:wrap;gap:4px;margin-top:-4px;padding:0 10px 10px}
.co-g td.ro .bds{margin:4px 0 0 -2px;padding:0}.co-g td.ro .bds:first-child{margin-top:-1px}
.co-g tr.co-ex td{height:42px;padding:9px 12px;background:light-dark(#FAFAFB,#19191B);color:var(--ink3);font-size:14.5px;line-height:22px;overflow-wrap:anywhere}
.co-g tr.co-ex td.n{padding:9px 0;font-size:13.5px;line-height:22px}
.co-g tr.co-oth td{height:46px}
.co-oth button{position:sticky;left:0;display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 18px;border:0;background:none;color:var(--ink2);font:inherit;font-size:14.5px;font-weight:600}
.co-oth button:hover{color:var(--ink)}
.co-oth .chev{width:8px;height:13px;transition:transform .15s}
.co-oth button[aria-expanded=true] .chev{transform:rotate(90deg)}
/* 좁은 화면 */
.co-w.tt th{padding:0 8px;font-size:13.5px}.co-w.tt th.n,.co-w.tt th.ok{padding:0}
.co-w.tt td :is(textarea,input,select),.co-w.tt td.ro,.co-w.tt tr.co-ex td{padding-left:8px;padding-right:8px}
.co-w.tt td select{padding-right:18px;background-position:right 6px center}
.co-w.tt td.n,.co-w.tt tr.co-ex td.n{padding-left:0;padding-right:0}
.co-w.tt td.who textarea,.co-w.tt td.who.ro{font-size:13px}
.co-w.t3 th{padding:0 6px;font-size:13px;letter-spacing:-.3px}.co-w.t3 td :is(textarea,input,select),.co-w.t3 td.ro,.co-w.t3 tr.co-ex td{padding-left:6px;padding-right:6px;font-size:13px}
.co-w.t3 td select{padding-right:16px;background-position:right 4px center}.co-w.t3 td.n,.co-w.t3 tr.co-ex td.n{padding-left:0;padding-right:0}
.co-g tr.co-hl td{animation:coHl 2.8s ease-out}
@keyframes coHl{0%,45%{background-color:light-dark(#DDF1F2,#16302F)}}
/* 번호 자리: 줄에 마우스를 올리거나 적는 중이면 지우기 버튼으로 */
.co-g td.n .rm-b{display:none;margin:12px auto 0}
.co-g tr.has:hover td.n .rm-b,.co-g tr.has:focus-within td.n .rm-b{display:grid}
.co-g tr.has:hover td.n .rm-b+span,.co-g tr.has:focus-within td.n .rm-b+span{display:none}
.co-ck{display:inline-grid;place-items:center;width:23px;height:23px;margin:0;padding:0;border:1.5px solid var(--ink3);border-radius:50%;background:none;color:transparent;vertical-align:top}
.co-ck svg{width:13px;height:13px}
.co-ck:hover{border-color:var(--ink)}
.co-ck.on{border-color:var(--tint);background:var(--tint);color:var(--on)}
.co-g tr:not(.has) .co-ck{visibility:hidden}
.co-add{display:inline-flex;align-items:center;gap:7px;height:46px;padding:0 2px;border:0;background:none;color:var(--ink);font-size:15px;font-weight:600}
.co-add svg{width:16px;height:16px}
.co-add:hover{color:var(--ink2)}
/* 문의 · 소통 */
.co-tk0{margin-top:36px}
.co-tk0>div:first-child,.co-ch{display:flex;align-items:center;gap:12px;min-height:34px}
.co-tk0 h3,.co-ch h2{margin:0;font-size:18px;line-height:26px;font-weight:700;letter-spacing:-.3px}
.co-tk0>div:first-child{justify-content:space-between}
.co-tk0 .msgs{margin-top:12px}
.co-tk0 .msg p{font-size:15.5px;line-height:23px}
.co-tk0 .msg small{font-size:13px}
.co-tk0 .note{margin:8px 0 0}
/* ── 혜택 · 이벤트: 위 큰 칸 ── */
.co-big{padding:26px 36px 32px!important}
.co-bh{display:flex;align-items:center;gap:14px;min-height:36px;margin-bottom:10px}
.co-bh h2{flex:1;margin:0;font-size:24px;line-height:34px;font-weight:700;letter-spacing:-.6px}
.co-evt{color:var(--ink2);font-size:15px;white-space:nowrap;font-variant-numeric:tabular-nums}
.co-evt b{margin-left:6px;color:var(--ink);font-weight:700}
.co-bg{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:0 56px;align-items:start}
.co-bg.o{grid-template-columns:minmax(0,1fr)}
.co-bg>div{min-width:0}
.co-big .co-bl h3{margin:14px 0 12px;font-size:15px;line-height:22px;font-weight:500;color:var(--ink2)}
.co-bi{display:grid;grid-template-columns:minmax(0,1fr);gap:0 10px;align-items:start;padding:16px 0;border-top:1px solid var(--ln)}
.co-big .co-bi p,.co-big .co-pr>p{margin:0;color:var(--ink)}
.co-bi b{display:block;font-size:20px;line-height:30px;font-weight:700;letter-spacing:-.4px;overflow-wrap:anywhere}
.co-bi span{display:block;margin-top:3px;font-size:16.5px;line-height:26px;color:var(--ink2);overflow-wrap:anywhere}
.co-big .co-bi p{font-size:16px;line-height:26px;overflow-wrap:anywhere}
.co-bi span:empty{display:none}
.co-bi.e{grid-template-columns:minmax(0,1fr) 22px;padding:12px 0}
.co-bi .rm-b{margin-top:9px}
.co-fi{display:block;width:100%;min-height:40px;padding:8px 12px;border:0;border-radius:8px;background:var(--fill);color:var(--ink);font:inherit;font-size:16px;line-height:24px;letter-spacing:-.2px;resize:none;overflow:hidden;outline:none;field-sizing:content;transition:background .12s,box-shadow .12s}
.co-fi.b{font-size:18px;font-weight:600;line-height:26px}
.co-fi+.co-fi{margin-top:6px}
.co-fi::placeholder{color:var(--ink3);font-weight:400}
.co-fi:focus{background:var(--pn);box-shadow:0 0 0 1.5px var(--tint)}
.co-ev{padding:18px 0 12px;border-top:1px solid var(--ln)}
.co-ev+.co-ev{margin-top:14px}
.co-evh{display:flex;align-items:center;gap:12px;min-height:40px}
.co-big .co-evh h3{margin:0;font-size:21px;line-height:30px;font-weight:700;letter-spacing:-.5px;overflow-wrap:anywhere}
.co-evh .bd{height:27px;padding:0 12px;border-radius:14px;font-size:14px}
.co-evh .co-fi{min-height:42px}
.co-evh .rm-b{margin-top:0}
.co-evg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px;margin-top:6px}
.co-pr{display:grid;grid-template-columns:104px minmax(0,1fr);gap:0 12px;padding:13px 0;font-size:16px;line-height:26px}
.co-pr>span{color:var(--ink2);font-size:15px}
.co-big .co-pr>p{font-size:16px;line-height:26px;white-space:pre-line;overflow-wrap:anywhere}
.co-pr.e{padding:6px 0}.co-pr.e>span{line-height:40px}
/* 아래 작은 칸들 */
.co-b2{display:grid;grid-template-columns:minmax(0,2fr) minmax(300px,1fr);gap:24px;align-items:start;margin-top:24px}
.co-cd{--co-th:79px;min-width:0;padding:22px 24px 24px;border:1px solid var(--ln);border-radius:16px;background:var(--pn)}
.co-cd .co-ch h2{font-size:17px}
.co-cd .chips{gap:2px!important;margin:4px -24px 0!important;padding:0 14px}
.co-cd .chip{height:42px!important;font-size:14.5px!important}
.co-cd .co-gd{padding-top:14px;font-size:14.5px;line-height:22px;color:var(--ink2)}
.co-cd .co-tl{margin:14px 0 10px}
.co-cd .co-tl h3{font-size:15.5px}
.co-cd .co-w{margin:0 -24px}
.co-cd .co-g{font-size:14.5px}
.co-cd .co-g td{height:43px}.co-cd .co-g textarea,.co-cd .co-g input,.co-cd .co-g select{min-height:42px;height:42px;padding:10px 12px}.co-cd .co-g textarea{height:auto}
.co-cd .co-g td.n{line-height:42px}.co-cd .co-g td.ro{padding:10px 12px}.co-cd .co-g td.n .rm-b{margin-top:10px}.co-cd .co-g td.ok{padding-top:10px}
.co-cd .co-tk0{margin-top:0}.co-cd .co-tk0 h3{font-size:17px}
.co-cd>.co-add{margin-bottom:-12px}
.co-xr{margin-top:16px;font-size:14.5px;line-height:22px}
.co-xr summary{display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-weight:600;list-style:none}
.co-xr summary::-webkit-details-marker{display:none}
.co-xr summary svg{width:15px;height:15px;color:var(--ink2);transition:transform .15s}
.co-xr[open] summary svg{transform:rotate(90deg)}
.co-xr p{margin:8px 0 0;color:var(--ink2)}
/* 내 항목 */
.co-cd.m+.co-cd.m{margin-top:20px}
.co-ghb{display:inline-flex;align-items:center;gap:8px;padding:0;border:0;background:none;color:var(--ink);font-size:17px;line-height:26px;font-weight:700;text-align:left}
.co-ghb .chev{width:7px;height:12px}
.co-ch>span{color:var(--ink2);font-size:14px}
.co-cd.m .co-w{margin-top:12px}
.co-e0{display:flex;align-items:center;justify-content:center;gap:18px;min-height:120px;padding:0 24px;border:1px solid var(--ln);border-radius:16px;background:var(--pn);color:var(--ink2);font-size:15.5px}
.co-save{min-width:88px;height:36px;padding:0 20px;border:0;border-radius:18px;background:var(--tint);color:var(--on);font-size:14.5px;font-weight:600}
.co-save:disabled{background:light-dark(#E5E5EA,#2C2C2E);color:var(--ink3);cursor:default}
mark.co-mk{padding:0 1px;border-radius:3px;background:light-dark(#FFF3A3,#5C4B00);color:inherit}
@media (min-width:900px){.co-pane{position:sticky;top:102px;height:calc(var(--vh) - 136px);min-height:480px}#app:has(.co-pane){padding-bottom:28px!important}}
@media (min-width:900px) and (max-width:1399px){.co-st:not(.w)>*{padding:18px 4px 16px 16px}.co-st:not(.w) small{font-size:13.5px}}
@media (min-width:1400px) and (max-width:1599px){.co-b2{grid-template-columns:minmax(0,1fr) 280px}}
@media (max-width:1399px){.co-b2{grid-template-columns:minmax(0,1fr)}}
@media (max-width:1179px){.co-bg{grid-template-columns:minmax(0,1fr)}.co-bg{gap:16px 0}}
@media (hover:none){.co-g tr.has:hover:not(:focus-within) td.n .rm-b{display:none}.co-g tr.has:hover:not(:focus-within) td.n .rm-b+span{display:inline}}
@media (max-width:899px){
 .co-pane{margin-top:14px;overflow:visible}
 .co-ph{padding:0 16px;border-radius:16px 16px 0 0}.co-pb{padding:0 16px 24px;overflow:visible}
 .co-st,.co-us,.co-nt,.co-ml,.co-asks,.co-w,.co-ph .chips{margin-left:-16px!important;margin-right:-16px!important}
 .co-st{grid-auto-flow:row;grid-template-columns:repeat(3,minmax(0,1fr))}.co-st>*:nth-child(3n+1){border-left:0}.co-st>*:nth-child(n+4){border-top:1px solid var(--ln)}.co-st>*,.co-st>*:first-child{padding:12px 12px 12px 16px}.co-st small i{display:none}.co-st b{font-size:20px;line-height:26px}
 .co-us,.co-nt,.co-ask,.co-mr{padding-left:16px;padding-right:16px}
 .co-mr{grid-template-columns:44px minmax(0,1fr) auto 8px;gap:2px 10px}
 .co-id{padding:12px 0}.co-id .co-url{flex:1 1 0;margin-left:0}
 .co-id:has(>.co-sp){flex-wrap:wrap;gap:8px 12px}.co-id .co-sp{order:1}.co-id .ed-b{order:2}.co-id:has(>.co-sp) .co-url{order:3;flex:1 1 56%}.co-id:has(>.co-sp) .co-mb{order:4}
 .co-hd h2{font-size:19px;line-height:26px}
 .co-ph .chips{padding-bottom:14px}.co-ph .chip.on i,.co-cd .chip.on i{color:inherit;opacity:.65}.co-ph .chip.on i.lo,.co-cd .chip.on i.lo{color:#FF9AA0;opacity:1}
 .co-mr:has(.co-ta){grid-template-columns:44px minmax(0,1fr)}.co-ta{grid-column:2;justify-self:start;margin:6px 0 0 -14px}
 .co-back{height:38px;font-size:15px}
 .co-big{padding:18px 16px 20px!important;margin-top:14px;border:1px solid var(--ln)!important;border-radius:16px;background:var(--pn)!important}
 .co-evg{grid-template-columns:minmax(0,1fr)}.co-evh{flex-wrap:wrap}.gx .co-evh{flex-wrap:nowrap}.co-pr{grid-template-columns:84px minmax(0,1fr)}
 .co-cd{padding:16px}.co-cd .co-w,.co-cd .chips{margin-left:-16px!important;margin-right:-16px!important}
 .co-b2{margin-top:14px;gap:14px}
}
`);

/* ───────── 기본 도구 ───────── */
/* 칸마다 [최소 폭, 남는 폭을 나눠 갖는 비율, 좁은 화면에서의 최소 폭] */
const co_W={tab:[116,.4,98],brand:[98,1,78],code:[118,.1,108],name:[148,2.6,104],promo:[104,1.3,92],img:[112,1.1,92],title:[160,1.5,112],cid:[112,.1,100],body:[190,2,126],period:[128,1,92],rank:[84,0,66],price:[98,.2,88],deal:[98,.2,88],qty:[68,.2,58],url:[170,1.6,124],copy:[180,1.8,140],when:[130,.8,106],bc:[116,.5,98],mdc:[90,.4,76],mdn:[110,.8,90],note:[150,1.6,120],prize:[130,1.2,104],memo:[84,1,62],who:[142,.4,122]};
/* 한 줄로 적는 칸 (나머지는 글이 길면 아래로 늘어남) */
const co_ONE=['code','cid','bc','mdc'];
const co_PK=['product','look','pick','deal'];
const co_F=m=>FIELDS[ct(m)]||FP;
const co_LS={'런치 딜 혜택가':'혜택가','구매 가능 수량(개)':'수량','운영브랜드코드':'브랜드코드','운영브랜드명':'브랜드명'};
const co_lb=l=>co_LS[l]||String(l||'').replace(/ \(.*\)$/,'');
const co_has=(F,f)=>F.some(([k,,t])=>t!=='sel'&&String((f||{})[k]==null?'':(f||{})[k]).trim());
const co_norm=(t,k,v)=>{v=String(v==null?'':v).replace(/\s*\n\s*/g,' ').trim();if(k==='code')v=v.toUpperCase().replace(/\s/g,'');return t==='num'?co_nv(v):v};
/* 숫자 칸: 숫자 하나로 읽히면 숫자로 (쉼표 · 원 · 개를 뺌) · 범위나 설명이 섞였으면 쓴 그대로 둠 */
const co_nv=v=>{const s=v.normalize('NFKC').trim(),n=co_amt(s.replace(/^₩\s*/,'').replace(/\s*(개|건|매|원)$/,''));return n!=null?String(n):/^[-–—]$/.test(s)?'':v};
const co_byAt=(a,b)=>(a.at||0)-(b.at||0);
/* 유형을 바꾸기 전에 적은 줄 (지금 양식에는 보일 칸이 없음) · 표와 개수에서 빼고 그대로 보관 → 유형을 되돌리면 다시 보임 */
const co_oldR=(m,r)=>{const f=r.f||{},F=co_F(m),tx=k=>String(f[k]==null?'':f[k]).trim();return !co_has(F,f)&&!String(r.memo||'').trim()&&Object.keys(f).some(k=>tx(k)&&!F.some(c=>c[0]===k))};
const co_live=r=>{const m=modById(r.mod);return !m||!co_oldR(m,r)};
/* 지금 유형에 없는 칸(유형을 바꾸기 전에 쓴 글)이 남아 있는 줄 · 보이는 칸을 비워도 문서는 지우지 않음 */
const co_hid=(m,r)=>{const F=co_F(m),f=r.f||{};return Object.keys(f).some(k=>String(f[k]==null?'':f[k]).trim()&&!F.some(c=>c[0]===k))};
const co_rowsOf=(id,tab)=>S.rows.filter(r=>r.mod===id&&(tab==null||r.tab===tab)&&co_live(r));
/* 이름이 바뀐 탭 (mods.ren {예전 이름: 새 이름}) → 지금 이름 · 이름을 바꾸는 순간 쓰던 줄도 새 탭으로 */
const co_rn=(m,n)=>{const R=m&&m.ren;if(!R)return n;const T=(m.tabs||[]).map(t=>t.n);for(let i=0;i<9&&!T.includes(n)&&R[n];i++)n=R[n];return n};
const co_rnAll=()=>{const M=new Map(S.mods.filter(m=>m.ren).map(m=>[m.id,m]));if(!M.size)return;S.rows.forEach(r=>{const m=M.get(r.mod);if(m)r.tab=co_rn(m,r.tab)});
  /* '새 항목 확인'을 한 때도 새 이름으로 이어짐 */
  const s=seenMap();let ch=0;M.forEach(m=>{for(const o in m.ren){const n=co_rn(m,o),a=s[m.id+'|'+o]||0;if(n!==o&&a>(s[m.id+'|'+n]||0)){s[m.id+'|'+n]=a;ch=1}}});if(ch)LS.set('seen',s)};
const co_mods=()=>sortedMods().filter(m=>ct(m)&&m.kind!=='live');
const co_lives=()=>sortedMods().filter(m=>m.kind==='live');
const co_id=p=>nid(p)+Math.random().toString(36).slice(2,6);
const co_blur=()=>{const a=document.activeElement;if(a&&a.closest&&a.closest('#app .gx'))a.blur()};
const co_isCell=el=>!!(el&&el.dataset&&el.dataset.g&&el.dataset.f&&el.closest&&el.closest('.co-g'));
/* 탭 이름이 바뀌어 남은 탭 (modTabs가 붙여 줌) · 목표 계산 · 새 줄 입력에서 뺌 */
const co_orph=(m,t)=>!(m.tabs&&m.tabs.length?m.tabs:[{n:'전체'}]).some(x=>x.n===t.n);
/* 탭 하나에 필요한 최소 개수 (채울 탭 판단) */
function co_tmin(m,t){const k=ct(m);if(co_orph(m,t))return 0;if(k==='deal'||k==='pick')return 1;if(k==='look')return /추가/.test(t.n)||m.min<0?0:+m.min||3;if(k==='product')return m.kind==='rank'?(m.max||5):(m.min||0);return 0}

/* ───────── 팀 배정 ─────────
   mods.tabs[i].team: 그 탭을 맡은 팀들 · 없거나 비어 있으면 모든 팀 (탭 안내가 팀 이름이면 그 팀) */
const co_team=()=>teamN((LS.get(MEK(),null)||{}).team||'');
const co_ts=t=>Array.isArray(t.team)?t.team.map(teamN).filter(Boolean):TEAMS.includes(teamN(t.hint))?[teamN(t.hint)]:[];
const co_asg=()=>co_all().some(m=>(m.tabs||[]).some(t=>co_ts(t).length));
const co_teams=()=>{const a=((C()||{}).teams||[]).map(teamN).filter(Boolean);return a.length?[...new Set(a)]:TEAMS};
const co_ours=t=>{const a=co_ts(t);return !a.length||a.includes(co_team())};
/* MD: 우리 팀 · 모든 팀 탭만 보는 중인지 (전체를 누르면 다 보임) */
const co_only=()=>!A()&&!!co_team()&&LS.get('coAll',false)!==true&&co_asg();
/* 화면에 보이는 탭 [{t, i}] · 내가 이미 적은 탭과 검색에서 찾아온 탭은 늘 보임 */
const co_vt=m=>{const T=modTabs(m).map((t,i)=>({t,i}));if(!co_only())return T;const sh=(S.ui.co_sh||{})[m.id];return T.filter(({t,i})=>co_ours(t)||i===sh||S.rows.some(r=>r.mod===m.id&&r.tab===t.n&&isMine(r)))};
const co_vm=()=>co_mods().filter(m=>co_vt(m).length);
const co_tabI=m=>{const v=co_vt(m).map(x=>x.i),s=+S.sel[m.id]||0;return v.includes(s)?s:v.length?v[0]:Math.max(0,Math.min(s,modTabs(m).length-1))};

/* ───────── 입력 표 (바로 작성 · 자동 저장) ─────────
   표마다 짧은 id(g1, g2 …)를 붙여 DOM에서 찾음. S.ui.co_draft['모듈id|탭'] =
     {n:[행id]        화면에 깔린 줄 · 새 줄도 저장될 문서 id를 미리 가져서, 저장된 뒤에도 그 자리를 지킴
      e:{행id:{칸:값}} 아직 저장되지 않은 값 (저장되면 지움)
      b:{행id:문서}    그 줄을 고치기 시작할 때의 저장값 (되돌리기 · 고치는 사이 다른 사람이 지웠을 때 씀)
      k:{행id:1}      '줄 추가'로 만든 줄}
   co_sv[행id] = {b:저장 중, a:그 사이 또 바뀜, f:저장 실패, at:줄 순서, d:이번에 고치는 동안 마지막으로 저장한 문서, x:지움} */
const co_GK={},co_GI={},co_sv={};
let co_gn=0,co_sT=0,co_rT=0,co_meK='',co_XL=null;
const co_gid=key=>co_GK[key]||(co_GK[key]='g'+(++co_gn));
/* 이름이 바뀐 탭에 쓰던 줄: 예전 열쇠 → 새 열쇠 */
const co_AL={};
function co_adopt(m,t){const k=m.id+'|'+t.n,D=S.ui.co_draft||{};delete co_AL[k];if(!m.ren)return;const T=(m.tabs||[]).map(x=>x.n);
  Object.keys(m.ren).forEach(o=>{const k0=m.id+'|'+o,a=D[k0],b=D[k];if(k0===k||!a||T.includes(o)||co_rn(m,o)!==t.n)return;
    if(b){a.n=[...(b.n||[]),...(a.n||[])];['e','b','k'].forEach(x=>{a[x]={...(b[x]||{}),...(a[x]||{})}})}
    D[k]=a;delete D[k0];co_AL[k0]=k;if(co_GK[k0])co_GK[k]=co_GK[k0]})}
function co_dr(key,cid){key=co_AL[key]||key;const U=S.ui,D=cid&&cid!==S.subId&&(U.co_drafts||{})[cid]||U.co_draft||(U.co_draft={}),d=D[key]||(D[key]={});['e','b','k'].forEach(x=>{if(!d[x])d[x]={}});if(!d.n)d.n=[];return d}
function co_ctx(key,m,o){const g={gid:co_gid(key),key,cid:S.cid,m,t:o.t||null,tab:o.tab==null?null:o.tab,tabCol:!!o.tabCol,allowNew:!!o.allowNew,rows:o.rows};co_GI[g.gid]=g;return g}
const co_tg=(m,t)=>(co_adopt(m,t),0)||co_ctx(m.id+'|'+t.n,m,{tab:t.n,t,allowNew:!co_orph(m,t),rows:()=>co_rowsOf(m.id,t.n).sort(co_byAt)});
/* 새 줄을 적을 수 있는지 */
const co_showNew=g=>g.allowNew&&!S.ro&&(A()||canW());
const co_canEd=g=>!S.ro&&(co_showNew(g)||g.rows().some(canEditRow));
const co_cols=g=>[...(g.tabCol?[['tab',ct(g.m)==='deal'?'일자':'탭','tab']]:[]),...co_F(g.m),['memo','메모'],...(g.tabCol?[]:[['who','작성자']])];
/* 줄 수가 정해진 모듈(LOOK · 랭킹 · 특가 · 대표 상품)이 아니면 늘 빈 줄이 하나 남아 있음 */
const co_free=g=>!['look','deal','pick'].includes(ct(g.m))&&g.m.kind!=='rank';
const co_find=id=>S.rows.find(r=>r.id===id)||null;
const co_wtx=o=>[o&&o.team,o&&o.name].filter(Boolean).join(' ');
/* 저장된 값 · 화면에 보일 값(저장 전 값 → 저장된 값 → 기본값) */
const co_sav=(r,k)=>k==='memo'?(r.memo||''):k==='tab'?(r.tab||''):k==='who'?co_wtx(r):((r.f||{})[k]==null?'':String(r.f[k]));
const co_me0=()=>WHO()||LS.get(MEK(),null)||{};
const co_def=(g,k,i)=>{if(k==='who')return co_wtx(co_me0());if(k==='rank'){const os=String((co_F(g.m).find(c=>c[0]==='rank')||[])[3]||'').split(',');const E=co_dr(g.key,g.cid).e,L0=co_lines(g),rk=x=>{const e=E[x.id]||{};return 'rank' in e?e.rank:x.r?(x.r.f||{}).rank||'':''},us=new Set(L0.map(rk));return os.filter(o=>!us.has(o))[L0.slice(0,i).filter(x=>!rk(x)).length]||os[os.length-1]||''}return ''};
const co_val=(g,ln,k)=>{const e=co_dr(g.key,g.cid).e[ln.id];return e&&k in e?e[k]:ln.r?co_sav(ln.r,k):co_def(g,k,ln.i)};
/* 저장값 + 저장 전 값 (칸 값만) */
const co_ff=(g,id,r)=>{const e=co_dr(g.key,g.cid).e[id]||{},f={...((r&&r.f)||{})};co_F(g.m).forEach(([k,,t])=>{if(k in e)f[k]=co_norm(t,k,e[k])});return f};
const co_mm=(g,id,r)=>{const e=co_dr(g.key,g.cid).e[id]||{};return String('memo' in e?e.memo:(r&&r.memo)||'').trim()};
const co_full=(g,id,r)=>co_has(co_F(g.m),co_ff(g,id,r))||!!co_mm(g,id,r);
/* 화면의 줄 순서: 저장된 줄(쓴 순서) → 이 화면에서 만든 줄(빈 줄 포함 · 자리 그대로) */
function co_lines(g){const d=co_dr(g.key,g.cid),R=g.rows(),by=new Map(R.map(r=>[r.id,r])),own=new Set(d.n),nw=co_showNew(g);
  return [...R.filter(r=>!own.has(r.id)).map(r=>r.id),...d.n.filter(id=>by.has(id)||(nw&&!co_find(id)))].map((id,i)=>{const r=by.get(id)||null;return {id,r,i,ed:!S.ro&&(r?canEditRow(r):nw)}})}
/* 빈 줄 수를 양식에 맞춤 (탭별 40줄 등) */
function co_pad(g){if(!co_showNew(g))return;const d=co_dr(g.key,g.cid),R=g.rows(),ids=new Set(R.map(r=>r.id)),bl=id=>!ids.has(id)&&!co_full(g,id,null),want=Math.max(cf_ln(g.m,g.tab)-R.length-d.n.filter(id=>!ids.has(id)&&!bl(id)).length,co_free(g)?(A()?1:3):0);let n=d.n.filter(bl).length;
  while(n<want){d.n.push(co_id('r'));n++}
  while(n>want&&d.n.length&&bl(d.n[d.n.length-1])&&!d.k[d.n[d.n.length-1]]&&!d.e[d.n[d.n.length-1]]){d.n.pop();n--}}
const co_cnt=g=>co_lines(g).filter(x=>co_full(g,x.id,x.r)).length;
/* 검사: 상품코드 10자리 · 같은 모듈 중복 코드 · 탭별 브랜드 수 · LOOK 한 브랜드 */
function co_valid(g){const m=g.m,k=ct(m),eff=co_lines(g).map(x=>({id:x.id,my:A()||x.ed,f:co_ff(g,x.id,x.r)})).filter(x=>co_has(co_F(m),x.f)),bad=new Set(),warn=[];
  /* MD에게는 자기 줄에 고칠 것이 있을 때만 알림 (다른 담당자 줄은 고칠 수 없음) */
  if(co_PK.includes(k)){const fm=eff.filter(x=>x.my&&x.f.code&&!pcode(x.f.code));fm.forEach(x=>bad.add(x.id+'|code'));if(fm.length)warn.push(`상품코드는 10자리예요 (${fm.length}건)`);
    const ids=new Set(eff.map(x=>x.id)),cc={};eff.concat(S.rows.filter(r=>r.mod===m.id&&!ids.has(r.id)).map(r=>({id:r.id,f:r.f||{}}))).forEach(x=>{const c=pcode(x.f.code);if(c)cc[c]=(cc[c]||0)+1});
    const dp=eff.filter(x=>x.my&&cc[pcode(x.f.code)]>1);dp.forEach(x=>bad.add(x.id+'|code'));if(dp.length)warn.push(`같은 모듈에 겹치는 상품코드가 있어요 (${dp.length}건)`)}
  if(!g.tabCol&&k==='product'&&m.brandMax){const bc={};eff.forEach(x=>{const b=String(x.f.brand||'').trim();if(b)bc[b]=(bc[b]||0)+1});
    const ov=Object.entries(bc).filter(([b,v])=>v>m.brandMax&&eff.some(x=>x.my&&String(x.f.brand||'').trim()===b));
    if(ov.length){const os=new Set(ov.map(([b])=>b));eff.forEach(x=>{if(x.my&&os.has(String(x.f.brand||'').trim()))bad.add(x.id+'|brand')});warn.push(`브랜드당 ${m.brandMax}개까지예요: ${ov.map(([b,v])=>b+' '+v+'개').join(', ')}`)}}
  if(!g.tabCol&&k==='look'&&!/추가/.test(g.tab||'')){const b=new Set(eff.map(x=>String(x.f.brand||'').trim()).filter(Boolean));if(b.size>1&&eff.some(x=>x.my))warn.push('LOOK 하나는 한 브랜드로 채워 주세요')}
  return {bad,warn}}

/* 그리기 */
const co_num=v=>/^\d+$/.test(v)?Number(v).toLocaleString('ko-KR'):v;
function co_cell(g,ln,c,V){const [k,l,t,opt]=c,r=ln.r,v=co_val(g,ln,k),nw=r&&isNew(r)&&(r.chg||[]).includes(k),pv=nw?`<span class="pv">이전 ${esc(t==='num'?co_num(String((r.prev||{})[k]||''))||'빈칸':(r.prev||{})[k]||'빈칸')}</span>`:'';
  const cls=[k==='who'?'who':'',t==='num'?'num':'',V.bad.has(ln.id+'|'+k)?'bad':'',nw?'chg':''].filter(Boolean).join(' ');
  let bd='';if(k==='who'&&r){const n=isNew(r)?(r.chg||[]).length?'바뀐 항목':'새 항목':'';bd=(n?`<span class="bd r">${n}</span>`:'')+(r.late?'<span class="bd r">마감 후</span>':'')+(!A()&&r.set?'<span class="bd k">세팅 완료</span>':'');if(bd)bd=`<div class="bds">${bd}</div>`}
  const tt=k==='who'&&r?` title="${esc([co_wtx(r),tAgo(r.upd||r.at)].filter(Boolean).join(' · '))}"`:'';
  if(!ln.ed)return `<td class="ro ${cls}"${tt}>${esc(t==='num'?co_num(v):v)}${pv}${bd}</td>`;
  const at=`data-g="${g.gid}" data-r="${esc(ln.id)}" data-f="${k}" aria-label="${esc(ln.i+1+'번 '+co_lb(l))}"${k==='who'&&!v?' placeholder="팀 이름"':''}`;let h;
  if(t==='sel'||t==='tab'){const os=t==='tab'?modTabs(g.m).map(x=>x.n):String(opt||'').split(',');h=`<select ${at}>${os.includes(v)?'':`<option value="${esc(v)}" selected>${esc(v||'–')}</option>`}${os.map(a=>`<option value="${esc(a)}"${a===v?' selected':''}>${esc(a)}</option>`).join('')}</select>`}
  else if(co_ONE.includes(k))h=`<input ${at} value="${esc(v)}" spellcheck="false" autocomplete="off">`;
  else h=`<textarea rows="1" ${at}${t==='num'?' inputmode="numeric"':''} spellcheck="false" autocomplete="off">${esc(t==='num'?co_num(v):v)}</textarea>`;
  return `<td class="c ${cls}"${tt}>${h}${pv}${bd}</td>`}
function co_tr(g,ln,cols,V,hl){const r=ln.r,has=co_full(g,ln.id,r),st=A()&&!g.tabCol;
  return `<tr data-row="${esc(ln.id)}" class="${[has?'has':'',hl===ln.id?'co-hl':''].filter(Boolean).join(' ')}"><td class="n">${ln.ed?`<button type="button" class="rm-b" tabindex="-1" data-a="coDel" data-g="${g.gid}" data-r="${esc(ln.id)}" aria-label="${ln.i+1}번 줄 지우기" title="줄 지우기">${IC.minus}</button>`:''}<span>${ln.i+1}</span></td>${st?`<td class="ok"><button type="button" class="co-ck${r&&r.set?' on':''}" tabindex="-1" data-a="coRowSet" data-id="${esc(ln.id)}" aria-label="${ln.i+1}번 세팅 완료" aria-pressed="${!!(r&&r.set)}"${S.ro?' disabled':''}>${IC.check}</button></td>`:''}${cols.map(c=>co_cell(g,ln,c,V)).join('')}${g.tabCol?`<td class="ro">${co_rst(r)}</td>`:''}</tr>`}
/* MD: 다른 담당자가 작성한 줄이 많으면 맨 위 한 줄로 접음 → 내가 쓸 줄이 바로 보임 (검색에서 찾아온 줄이면 펼침) */
const co_oth=g=>A()||g.tabCol||!co_showNew(g)?[]:co_lines(g).filter(x=>x.r&&!x.ed);
function co_fold(g,L0,hl){const o=S.ui.co_ox||(S.ui.co_ox={}),xs=co_oth(g);if(xs.length<4)return null;if(hl&&xs.some(x=>x.id===hl))o[g.key]=1;const on=!!o[g.key],hs=new Set(on?[]:xs.map(x=>x.id));return {n:xs.length,on,L:L0.filter(x=>!hs.has(x.id))}}
const co_rst=r=>r?`<div class="bds">${r.set?'<span class="bd k">세팅 완료</span>':'<span class="bd">세팅 전</span>'}${r.late?'<span class="bd r">마감 후</span>':''}</div>`:'';
function co_table(g){co_pad(g);const L0=co_lines(g),cols=co_cols(g),V=co_valid(g),st=A()&&!g.tabCol,h0=S.ui.co_hl,hl=h0&&Date.now()-h0.t<3500?h0.id:'',ex=co_showNew(g)&&!g.tabCol&&cf_ex(g.m,'brand')!==null,fd=co_fold(g,L0,hl);
  const ws=[[46,0,40],...(st?[[54,0,46]]:[]),...cols.map(c=>co_W[c[0]]||[140,1,110]),...(g.tabCol?[[120,0,110]]:[])];
  return `<table class="co-g"><colgroup>${ws.map(([m,w,t])=>`<col data-m="${m}" data-w="${w}" data-t="${t}">`).join('')}</colgroup><thead><tr><th class="n">No.</th>${st?'<th class="ok">세팅</th>':''}${cols.map(([,l,t])=>`<th${t==='num'?' class="num"':''} title="${esc(l)}">${esc(co_lb(l))}</th>`).join('')}${g.tabCol?'<th>상태</th>':''}</tr></thead><tbody>${ex?`<tr class="co-ex"><td class="n">예시</td>${st?'<td></td>':''}${cols.map(c=>`<td${c[2]==='num'?' class="num"':''}>${esc(cf_ex(g.m,c[0])||'')}</td>`).join('')}</tr>`:''}${fd?`<tr class="co-oth"><td colspan="${cols.length+1}"><button type="button" data-a="coOth" data-g="${g.gid}" aria-expanded="${fd.on}">${IC.chev}다른 담당자가 작성한 ${fd.n}개</button></td></tr>`:''}${(fd?fd.L:L0).map(x=>co_tr(g,x,cols,V,hl)).join('')}</tbody></table>`}
const co_wrap=g=>{const V=co_valid(g);return `<div class="warn co-warn" data-cowarn="${g.gid}"${V.warn.length?'':' hidden'}>${V.warn.map(esc).join('<br>')}</div><div class="co-w gx" data-cogw="${g.gid}">${co_table(g)}</div>`};
/* 칸 폭: 들어가면 남는 폭을 나눠 갖고, 조금 모자라면 칸을 좁히고(tt · 몇 px만 넘치면 글이 긴 칸에서 더 줄임), 노트북 폭에서 조금 더 모자라면 글자와 칸을 함께 줄이고(t3), 그래도 크면 표 안에서 옆으로 스크롤 */
function co_fit(w){const tb=w.firstElementChild,W=w.clientWidth;if(!tb||!W)return;const cs=[...tb.querySelectorAll('col')],add=k=>cs.reduce((a,c)=>a+ +c.dataset[k],0),tt=add('m')>W,k=tt?'t':'m',big=cs.filter(c=>c.dataset.w>=1.5),lk=add(k)-W,sq=lk>0&&lk<=12*big.length?lk/big.reduce((a,c)=>a+ +c.dataset.w,0):0,fx=cs.reduce((a,c)=>a+(+c.dataset.w?0:+c.dataset.t),0),f=lk>0&&!sq&&W>=560?(W-fx)/(add('t')-fx):0,t3=f>=.84,sum=sq||t3?W:add(k),wt=add('w')||1,ex=Math.max(0,W-sum);
  w.classList.toggle('fit',sum<=W);w.classList.toggle('tt',tt);w.classList.toggle('t3',t3);cs.forEach(c=>{c.style.width=+c.dataset[k]*(t3&&+c.dataset.w?f:1)+ex*c.dataset.w/wt-(sq&&c.dataset.w>=1.5?sq*c.dataset.w:0)+'px'});tb.style.width=sum<=W?'100%':sum+'px';if(!FSZ)w.querySelectorAll('textarea').forEach(taFit)}
const co_fits=()=>document.querySelectorAll('#app .co-w').forEach(co_fit);
window.addEventListener('resize',co_fits);
/* 적는 동안에는 화면 전체를 다시 그리지 않으므로 개수 · 경고 · 줄 모양만 직접 고침 */
const co_nTx=(n,mn)=>mn&&n<mn?`<b class="${co_hot()?'r':''}">${n}</b> / ${mn}개`:`<b>${n}</b>개`;
/* 모자란 개수를 빨갛게 보일 때 · 투데이의 '기한'과 같은 기준 (관리자 · 담당자: 1차 마감날부터 · MD: 마감 이틀 전부터) */
const co_hot=()=>{const c=C();if(!c)return false;if(!A())return !!dueInfo(c).r;const d=dueFrom(planSorted(c,false),c.open).md1||(c.due||{}).md1;return !!d&&d<=tdy()};
function co_cntUp(g){if(g.tabCol)return;const n=co_cnt(g),mn=g.t?co_tmin(g.m,g.t):0,b=document.querySelector(`[data-cotn="${g.gid}"]`),i=document.querySelector(`.chip[data-ch="${CSS.escape(g.key)}"] i`);if(b)b.innerHTML=co_nTx(n,mn);if(i){i.textContent=n;i.classList.toggle('lo',!!mn&&n<mn&&co_hot())}}
function co_check(g){const V=co_valid(g),w=document.querySelector(`[data-cowarn="${g.gid}"]`);if(w){w.innerHTML=V.warn.map(esc).join('<br>');w.hidden=!V.warn.length}
  document.querySelectorAll(`[data-cogw="${g.gid}"] [data-f]`).forEach(el=>{const td=el.parentNode;if(td&&td.classList)td.classList.toggle('bad',V.bad.has(el.dataset.r+'|'+el.dataset.f))})}
function co_paint(g,fo){const w=document.querySelector(`[data-cogw="${g.gid}"]`);if(!w){sched();return}const a=document.activeElement;if(!fo&&co_isCell(a)&&a.dataset.g===g.gid)fo={r:a.dataset.r,f:a.dataset.f};const sx=w.scrollLeft;w.innerHTML=co_table(g);co_fit(w);w.scrollLeft=sx;
  if(fo){const el=w.querySelector(`[data-r="${CSS.escape(fo.r)}"][data-f="${CSS.escape(fo.f)}"]`);if(el)el.focus({preventScroll:true})}co_cntUp(g);co_check(g)}

/* 표 안에서 쓰는 동안에는 화면을 다시 그리지 않으므로, 그 사이 다른 사람이 고친 칸은 값만 바로 바꿔 둠 (내가 쓰던 칸 · 저장 중인 줄은 그대로) */
function co_freshEl(g,el,i){const id=el.dataset.r,k=el.dataset.f,r=co_find(id),d=co_dr(g.key,g.cid);if(k in (d.e[id]||{})||(co_sv[id]||{}).b)return false;
  const num=el.parentNode.classList.contains('num'),nz=x=>co_norm(num?'num':'',k,x),v=r?co_sav(r,k):co_def(g,k,i||0);if(nz(el.value)===nz(v))return false;
  el.value=num&&el!==document.activeElement?co_num(v):v;if(el.tagName==='TEXTAREA')taFit(el);return true}
function co_fresh(){const a=document.activeElement;if(!co_isCell(a)||!S.got.rows)return;const g=co_GI[a.dataset.g],w=document.querySelector(`[data-cogw="${a.dataset.g}"]`);if(!g||!w||g.cid!==S.subId)return;
  let n=0;const at=new Map(co_lines(g).map(x=>[x.id,x.i]));w.querySelectorAll('tbody tr[data-row]').forEach(tr=>{let h=0;tr.querySelectorAll('[data-f]').forEach(el=>{if(co_freshEl(g,el,at.get(tr.dataset.row)))h=1});if(h){n++;tr.classList.toggle('has',co_full(g,tr.dataset.row,co_find(tr.dataset.row)))}});if(n){co_cntUp(g);co_check(g)}}

/* 입력 · 이동 · 붙여넣기 */
function co_set(g,id,f,v){const r=co_find(id);if(S.ro||(r?!canEditRow(r):!co_showNew(g)))return false;const d=co_dr(g.key,g.cid),t=(co_cols(g).find(z=>z[0]===f)||[])[2],e=d.e[id]||(d.e[id]={}),bz=co_sv[id]&&co_sv[id].b;v=String(v==null?'':v);
  if(r&&!d.b[id])d.b[id]=strip(r);
  if(!bz&&(r?co_norm(t,f,v)===co_norm(t,f,co_sav(r,f)):!v.trim()))delete e[f];else e[f]=v;
  if(!Object.keys(e).length)co_drop(d,id);return true}
const co_drop=(d,id)=>{delete d.e[id];delete d.b[id]};
function co_later(){clearTimeout(co_sT);co_sT=setTimeout(()=>co_flush(),800);svStat('저장 중')}
function co_onInput(el){const g=co_GI[el.dataset.g];if(!g)return;const id=el.dataset.r;co_inN++;co_inT=Date.now();
  if(ct(g.m)==='deal'&&el.dataset.f!=='rank'&&!co_find(id)){const s=el.closest('tr').querySelector('[data-f=rank]');if(s&&s.value&&!('rank' in (co_dr(g.key,g.cid).e[id]||{})))co_set(g,id,'rank',s.value)}
  if(!co_set(g,id,el.dataset.f,el.value)){toast('취합이 마감돼 고칠 수 없어요');return}
  taFit(el);const tr=el.closest('tr');if(tr)tr.classList.toggle('has',co_full(g,id,co_find(id)));el.parentNode.classList.remove('bad');co_grow(g,id);co_cntUp(g);co_later()}
/* 마지막 빈 줄에 쓰기 시작하면 아래에 빈 줄을 하나 더 */
function co_addTr(g,id){const w=document.querySelector(`[data-cogw="${g.gid}"] tbody`),ln=co_lines(g).find(x=>x.id===id);if(w&&ln)w.insertAdjacentHTML('beforeend',co_tr(g,ln,co_cols(g),{bad:new Set()},''))}
function co_grow(g,id){if(!co_free(g)||!co_showNew(g))return;const d=co_dr(g.key,g.cid);if(d.n[d.n.length-1]!==id||!co_full(g,id,co_find(id)))return;const y=co_id('r');d.n.push(y);co_addTr(g,y)}
function co_line(g){const d=co_dr(g.key,g.cid),y=co_id('r');d.n.push(y);d.k[y]=1;co_addTr(g,y);return y}
function co_cells(gid){const w=document.querySelector(`[data-cogw="${gid}"]`);return w?[...w.querySelectorAll('tbody tr')].map(tr=>[...tr.querySelectorAll('[data-f]')]).filter(a=>a.length):[]}
/* Enter · ↑↓ 위아래, Tab 좌우 (끝에서 새 줄) */
function co_go(el,dr,dc,add){const gid=el.dataset.g,g=co_GI[gid];let M=co_cells(gid),ri=M.findIndex(a=>a.includes(el));if(ri<0)return false;let ci=M[ri].indexOf(el);
  if(dc){ci+=dc;if(ci>=M[ri].length){ci=0;ri++}else if(ci<0){ri--;if(ri<0)return false;ci=M[ri].length-1}}else ri+=dr;
  if(ri<0)return false;
  if(ri>=M.length){if(!add||!g||!co_showNew(g)||!co_full(g,el.dataset.r,co_find(el.dataset.r)))return false;co_line(g);M=co_cells(gid);if(ri>=M.length)return false}
  const row=M[ri],tg=dc?row[Math.min(ci,row.length-1)]:(row.find(x=>x.dataset.f===el.dataset.f)||row[Math.min(ci,row.length-1)]);
  if(!tg)return false;tg.focus();if(tg.select)tg.select();tg.scrollIntoView({block:'nearest',inline:'nearest'});return true}
/* 엑셀 복사 내용 (탭 · 줄바꿈, 따옴표로 감싼 칸 포함) → 2차원 배열 */
function co_parse(t){const out=[];let row=[],cur='',q=false;t=String(t||'').replace(/\r\n?/g,'\n');
  for(let i=0;i<t.length;i++){const ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch;continue}
    if(ch==='"'&&cur===''&&/^"(?:[^"]|"")*"(?=[\t\n]|$)/.test(t.slice(i))){q=true;continue}
    if(ch==='\t'){row.push(cur);cur='';continue}
    if(ch==='\n'){row.push(cur);out.push(row);row=[];cur='';continue}
    cur+=ch}
  if(cur!==''||row.length){row.push(cur);out.push(row)}
  while(out.length&&!out[out.length-1].some(x=>String(x).trim()))out.pop();return out}
/* 엑셀 제목 줄의 다른 이름 */
const co_XA={'브랜드':'brand','코드':'code','상품':'name','프로모션':'promo','이미지':'img','비고':'memo','url':'url','소구문구':'copy','문구':'copy','일시':'when','혜택가':'deal','수량':'qty','기간':'period','콘텐츠id':'cid'};
function co_pv(g,c,raw){const [k,,t,opt]=c,v=String(raw==null?'':raw).replace(/\s+/g,' ').trim();
  if(t==='sel'){const os=String(opt||'').split(',');return os.includes(v)?v:((v&&os.find(o=>o.startsWith(v)))||null)}
  if(t==='tab'){const T=modTabs(g.m).map(x=>x.n);return T.includes(v)?v:null}
  if(k==='who')return v||null;
  return co_norm(t,k,v)}
/* 엑셀의 탭 칸 글자 → 이 모듈의 탭 이름 (1/4 → 1.4 · 앞부분만 같아도 같은 탭) */
const co_tabOf=(T,s)=>{s=String(s||'').replace(/^(\d+)\/(\d+)/,'$1.$2');return T.find(t=>t===s)||(s&&T.find(t=>t.startsWith(s)||s.startsWith(t)))||''};
async function co_paste(el,text){const g=co_GI[el.dataset.g];if(!g)return;const m0=g.m;let M=co_parse(text);if(!M.length)return;
  const cols=co_cols(g),c0=cols.findIndex(c=>c[0]===el.dataset.f);if(c0<0)return;
  /* 첫 줄이 제목 줄인지: 칸 이름과 똑같은 칸이 있을 때만 ('브랜드 룰렛 이벤트' 같은 내용은 제목이 아님) */
  let ix=null,tj=-1,ot=0;if(M.length>1&&!/\d{6,}/.test(M[0].join(' '))){const N=x=>String(x||'').replace(/\(.*?\)|\s/g,'').toLowerCase(),by=M[0].map(h=>{const n=N(h);return n?cols.findIndex(c=>N(c[1])===n||N(co_lb(c[1]))===n||co_XH[String(h).trim()]===c[0]||co_XA[n]===c[0]):-1});const hit=by.filter(i=>i>=0).length;if(hit>1){ix=by;tj=M[0].findIndex(h=>N(h)==='팀')}if(ix||(hit===1&&M.every(r=>r.length===1))||M[0].some(x=>/^(브랜드명?|상품코드|상품명|행사명|이벤트명|라이브 ?URL|운영브랜드(코드|명)?)\s*(\(.*\))?$/i.test(String(x).trim()))){const H=M[0].map(h=>String(h==null?'':h).trim());M=M.slice(1);
      /* '표 복사'나 취합 엑셀처럼 탭 · 모듈 칸이 있는 표: 지금 보고 있는 탭의 줄만 (섞여 있을 때) · 합쳐진 칸은 위 칸 값을 이어 씀 */
      const bj=ix&&!g.tabCol?H.findIndex(h=>h==='탭'||co_XH[h]==='tab'):-1,mj=H.indexOf('모듈');if(bj>=0){const T=modTabs(m0).map(t=>t.n),V=(r,j)=>String(r[j]==null?'':r[j]).split('\n')[0].trim();let ct0='',cm0='';
        const xs=M.filter(r=>r.some(x=>String(x).trim())&&V(r,bj)!==H[bj]).map(r=>{ct0=V(r,bj)||ct0;cm0=mj>=0&&V(r,mj)||cm0;return [r,(mj<0||!cm0||cm0===m0.name)&&co_tabOf(T,ct0)===g.tab]}),me=xs.filter(x=>x[1]);
        if(me.length&&me.length<xs.length){ot=xs.length-me.length;M=me.map(x=>x[0])}}}}
  const L0=co_cells(g.gid).map(a=>a[0].dataset.r),s0=L0.indexOf(el.dataset.r);if(s0<0)return;
  const bk=[],d=co_dr(g.key,g.cid);let n=0,skip=0;
  M.forEach((row,i)=>{let id=L0[s0+i];if(!id){if(!co_showNew(g)){skip++;return}id=co_id('r');d.n.push(id);d.k[id]=1;L0.push(id)}
    if(!row.some(x=>String(x).trim()))return;
    const r=co_find(id),x={id,doc:r?strip(r):null,set:{}};bk.push(x);row.forEach((raw,j)=>{const c=cols[ix?ix[j]:c0+j];if(!c||(c[0]==='who'&&!ix&&el.dataset.f!=='who'))return;const v=co_pv(g,c,c[0]==='who'&&tj>=0?[row[tj],raw].filter(x=>String(x||'').trim()).join(' '):raw);if(v!==null&&co_set(g,id,c[0],v))x.set[c[0]]=v});n++});
  co_paint(g,{r:el.dataset.r,f:el.dataset.f});await co_flush(1);bk.forEach(x=>{x.sg=co_sg(g,x.id)});
  toast(`${n}줄을 붙여 넣었어요${ot?` · 다른 탭 ${ot}줄은 뺐어요`:''}${skip?` · ${skip}줄은 넣을 자리가 없어요`:''}`,co_un(g,()=>co_unPaste(g,bk)))}
/* ───── 되돌리기: 알림의 '되돌리기' · Ctrl+Z (칸에 쓴 글은 브라우저가 되돌리고, 여러 줄 붙여넣기와 줄 지우기는 여기서) ───── */
const co_UN=[];let co_inN=0,co_inT=0;
function co_un(g,f){const u={g,f,at:Date.now()};co_UN.push(u);if(co_UN.length>30)co_UN.shift();return {t:'되돌리기',f:()=>co_unDo(u)}}
function co_unDo(u){const i=co_UN.indexOf(u);if(i<0)return;co_UN.splice(i,1);u.f()}
/* 줄 내용 (저장 전 글 포함) · 붙여 넣은 뒤 그 줄이 또 바뀌었는지 볼 때 */
const co_sg=(g,id)=>{const r=co_find(id),f=co_ff(g,id,r),e=co_dr(g.key,g.cid).e[id]||{};return JSON.stringify([co_F(g.m).map(([k])=>String(f[k]==null?'':f[k])),co_mm(g,id,r),'tab' in e?e.tab:r?r.tab||'':''])};
/* 붙여넣기 되돌리기: 그대로인 줄은 통째로, 그 뒤에 고친 줄은 붙여 넣은 칸 중 안 고친 칸만 */
async function co_unPaste(g,bk){const d=co_dr(g.key,g.cid),all=[],part=[];co_blur();bk.forEach(x=>(x.sg===co_sg(g,x.id)?all:part).push(x));
  part.forEach(x=>{const r=co_find(x.id),e={...(d.e[x.id]||{})};for(const k in x.set){const t=(co_cols(g).find(z=>z[0]===k)||[])[2],now=k in e?e[k]:r?co_sav(r,k):'';if(co_norm(t,k,now)===co_norm(t,k,x.set[k]))co_set(g,x.id,k,x.doc?co_sav(x.doc,k):'')}});
  if(part.length){co_paint(g);await co_flush(1)}if(all.length)await co_back(g,all.map(x=>[x.id,x.doc]));else toast('되돌렸어요')}
/* 되돌리기: [[행id, 전 문서 또는 null, 화면 줄 번호]] */
async function co_back(g,bk){const d=co_dr(g.key,g.cid);co_blur();bk.forEach(([id,doc,i])=>{co_drop(d,id);if(!doc)delete d.k[id];if(i>=0&&!d.n.includes(id))d.n.splice(i,0,id);if(doc&&co_sv[id])co_sv[id].x=0});
  const ok=await Promise.all(bk.map(async([id,doc])=>{const r=doc?await W.set('rows/'+id,doc):co_find(id)?await W.del('rows/'+id):true;if(r)doc?co_loc(g,id,doc,1):co_loc(g,id,null);return r}));if(ok.every(Boolean))toast('되돌렸어요');co_paint(g)}
/* 저장이 끝난 내용을 화면이 쓰는 목록(S.rows)에도 바로 넣음 (서버 알림이 조금 늦게 와도 줄이 깜빡이지 않게) */
function co_loc(g,id,doc,fo){if(S.subId!==g.cid)return;const i=S.rows.findIndex(r=>r.id===id);if(!doc){if(i>=0)S.rows.splice(i,1)}else if(i<0)S.rows.push({id,...doc});else if(fo||(S.rows[i].upd||0)<doc.upd)S.rows[i]={id,...doc}}

/* 저장 */
/* '팀 이름' 글자 → {team, name} */
function co_whoP(s,r){s=String(s||'').replace(/\s+/g,' ').trim();if(r&&r.team==='엑셀 취합'&&!s.startsWith(r.team))r={...r,team:''};const T=[r&&r.team,(LS.get(MEK(),null)||{}).team,...co_teams(),...TEAMS,...Object.keys(TEAM_OLD)].filter(Boolean).sort((a,b)=>b.length-a.length).find(t=>s===t||s.startsWith(t+' '));
  if(T)return {team:teamN(T),name:s.slice(T.length).trim()};const p=s.split(' ');if(/(팀|부|실|본부|센터)$/.test(p[0])&&p[0].length>1)return {team:p[0],name:p.slice(1).join(' ')};
  return {team:s?(r?r.team||'':(WHO()||{}).team||''):'',name:s}}
/* 저장된 값과 다른 것만 · z: 비교할 저장값 (고치는 사이 다른 사람이 지웠으면 지우기 전 문서) */
function co_diff(g,id){const d=co_dr(g.key,g.cid),e=d.e[id]||{},r=co_find(id),z=r||(co_sv[id]||{}).d||d.b[id]||null,of=(z&&z.f)||{},f={},o={};
  co_F(g.m).forEach(([k,,t])=>{if(k in e){const v=co_norm(t,k,e[k]);if(v!==String(of[k]==null?'':of[k]))f[k]=v}});
  if('memo' in e&&e.memo.trim()!==((z&&z.memo)||''))o.memo=e.memo.trim();
  if(e.tab&&(!z||e.tab!==z.tab))o.tab=e.tab;
  if('who' in e){const w=co_whoP(e.who,z);if(!z||w.team!==(z.team||'')||w.name!==(z.name||''))o.who=w}
  return {r,z,f,o,any:Object.keys(f).length+Object.keys(o).length>0,empty:!co_full(g,id,z)}}
/* 새 줄의 순서값: 화면에서 위 · 아래 줄 사이에 오도록 */
function co_at(g,id){const at=x=>x.r?x.r.at||0:(co_sv[x.id]||{}).at||0,L0=co_lines(g),i=L0.findIndex(x=>x.id===id),a=L0.slice(0,i).reduce((m,x)=>Math.max(m,at(x)),0),b=L0.slice(i+1).reduce((m,x)=>{const v=at(x);return v&&v>a?Math.min(m,v):m},Infinity),now=Date.now();
  return b===Infinity?Math.max(now,a+1):a?(a+b)/2:Math.min(now,b-1)}
/* 바뀐 칸 표시 · 방금 새로 쓴 줄은 이어서 쓰는 것으로 보고, 같은 사람이 10분 안에 고친 것은 한 번으로 묶음 */
function co_hist(D,now){const r=D.r,ks=[...Object.keys(D.f),...(D.o.tab?['tab']:[])];if(!ks.length)return {};
  if(S.uid&&r.uid===S.uid&&!r.set&&!r.ed&&!(r.chg||[]).length&&now-(r.upd||r.at||0)<18e5)return {};
  const s=!!S.uid&&r.edUid===S.uid&&now-(r.upd||0)<6e5,prev=s?{...(r.prev||{})}:{},nv=k=>k==='tab'?D.o.tab:D.f[k];let chg=s?[...(r.chg||[])]:[];
  ks.forEach(k=>{if(!chg.includes(k)){chg.push(k);prev[k]=co_sav(r,k)}});chg=chg.filter(k=>!ks.includes(k)||String(nv(k))!==String(prev[k]==null?'':prev[k]));
  return {chg,prev,ed:co_wtx(WHO()),edUid:S.uid||''}}
/* 한 줄 저장 · gone: 그 줄을 떠남 (다 지운 줄은 떠날 때 지움) */
async function co_put(g,id,gone){const q=co_sv[id]||(co_sv[id]={}),d=co_dr(g.key,g.cid);if(q.b){q.a=1;q.g=q.g||gone;return q.p}
  const bye=()=>{q.f=0;if(gone&&!d.e[id]){delete d.b[id];q.d=null}};
  if(!d.e[id]){bye();return}const D=co_diff(g,id);if(!D.any){delete d.e[id];bye();return}
  if(D.empty&&!(D.r&&gone&&co_hid(g.m,D.r))){if(!gone)return;if(D.r)return co_del(g,id,1);if(D.z||!String(d.e[id].who||'').trim())co_drop(d,id);bye();return}
  if(D.o.who&&D.o.who.name&&!A()&&!ME()){const m0=LS.get('me',null)||{};LS.set('me',{...m0,team:D.o.who.team||m0.team||'',name:D.o.who.name})}
  const snap={...d.e[id]},now=Date.now(),late=!A()&&isLate(),ref=S.db.doc('rows/'+id);let doc,up=null;q.x=0;
  if(!D.r){const b=D.z,w=D.o.who||b||co_me0(),f={...((b&&b.f)||{}),...D.f};if(!b&&ct(g.m)==='deal'&&!f.rank)f.rank=co_def(g,'rank',(co_lines(g).find(x=>x.id===id)||{i:0}).i);
    q.at=(b&&b.at)||co_at(g,id);doc={...(b||{chg:[],prev:{},ed:'',set:false,uid:S.uid||''}),camp:g.cid,mod:g.m.id,tab:D.o.tab||co_rn(modById(g.m.id)||g.m,(b&&b.tab)||g.tab),f,memo:'memo' in D.o?D.o.memo:(b&&b.memo)||'',team:w.team||'',name:w.name||'',at:q.at,upd:now,late:!!(b&&b.late)||late}}
  else{up={upd:now,late:!!D.r.late||late,...co_hist(D,now)};if(Object.keys(D.f).length)up.f=D.f;if('memo' in D.o)up.memo=D.o.memo;if(D.o.tab)up.tab=D.o.tab;if(D.o.who)Object.assign(up,D.o.who);
    /* MD가 내용을 고치면 세팅 완료 표시가 풀림 */
    if(!A()&&D.r.set&&(up.f||up.tab))up.set=false;doc={...strip(D.r),...up,f:{...(D.r.f||{}),...D.f}}}
  q.b=1;q.a=0;q.g=0;q.p=trk((async()=>{let ok=false;try{await(up?ref.update(clean(up)):ref.set(clean(doc)));ok=true}catch(e){console.error(e)}q.b=0;q.f=ok?0:(q.f||0)+1;
    if(ok&&!q.x){q.d=doc;co_loc(g,id,doc);const e=d.e[id];if(e){for(const k in snap)if(e[k]===snap[k])delete e[k];if(!Object.keys(e).length)delete d.e[id]}
      if(d.e[id]&&q.a)await co_put(g,id,q.g);else if((gone||q.g)&&!d.e[id]){delete d.b[id];q.d=null}}
    co_stat()})());return q.p}
/* 저장 상태 표시 · 실패하면 조금 뒤 다시 */
/* 저장 전 글: [기획전 id, 표마다 쓰던 내용] · 저장이 도는 중에 다른 기획전으로 옮겨도 빠뜨리지 않게 모두 봄 */
const co_sets=()=>{const U=S.ui,B=U.co_drafts||{},a=[[S.subId,U.co_draft||{}]];for(const c in B)if(c!==S.subId&&B[c])a.push([c,B[c]]);return a};
const co_gOf=(key,cid)=>{const g=co_GI[co_GK[key]];return g&&(g.cid===cid?g:{...g,cid})};
const co_dirty=()=>co_sets().some(([cid,D])=>Object.keys(D).some(k=>{const g=co_gOf(k,cid);return g&&Object.keys(D[k].e||{}).some(id=>{const x=co_diff(g,id);return x.any&&!(x.empty&&!x.r)})}));
function co_stat(){const v=Object.values(co_sv),n=Math.max(0,...v.map(q=>q.f||0)),bz=()=>Object.values(co_sv).some(q=>q.b),b=bz();clearTimeout(co_rT);
  co_rT=b?setTimeout(()=>{if(bz())svStat('인터넷 연결을 기다리는 중')},8000):n?setTimeout(()=>co_flush(),6000*Math.min(5,n)):0;
  svStat(b?'저장 중':n?'저장하지 못했어요 · 다시 시도하는 중':co_dirty()?'저장 중':'저장됨')}
/* 기다리던 저장을 모두 보냄 · 지금 쓰고 있는 줄은 계속 고치는 것으로 봄 (all: 모두 떠난 것으로) */
function co_flush(all){clearTimeout(co_sT);const a=document.activeElement,cur=!all&&co_isCell(a)?a.dataset.r:'',ps=[];if(!S.db)return Promise.resolve();
  for(const [cid,D] of co_sets())for(const key in D){const g=co_gOf(key,cid),d=D[key];if(!g||!d.e)continue;const o=d.n||[];[...new Set([...Object.keys(d.e),...Object.keys(d.b||{}),...o.filter(id=>(co_sv[id]||{}).d)])].sort((x,y)=>o.indexOf(x)-o.indexOf(y)).forEach(id=>ps.push(co_put(g,id,id!==cur)))}
  if(ps.length||SV==='저장 중')co_stat();return Promise.all(ps)}
/* 줄 지우기 (묻지 않고 지우고, 알림에서 되돌릴 수 있음) · keep: 줄 자리는 남김 */
async function co_del(g,id,keep){const r=co_find(id),d=co_dr(g.key,g.cid),q=co_sv[id]||(co_sv[id]={}),doc=r?(d.b[id]||strip(r)):null,i=d.n.indexOf(id),now=!r&&!keep&&d.e[id]?{...d.e[id]}:null;if(r&&!canEditRow(r))return;
  const bz=q.b;co_drop(d,id);q.x=1;q.f=0;q.d=null;if(!keep&&i>=0)d.n.splice(i,1);
  if(doc||bz){if(!(await W.del('rows/'+id))){q.x=0;co_paint(g);return}co_loc(g,id,null)}
  if(!keep)co_paint(g);else co_cntUp(g);co_stat();
  if(doc)toast('줄을 지웠어요',co_un(g,()=>co_back(g,[[id,doc,keep?-1:i]])));
  else if(now)toast('줄을 지웠어요',co_un(g,()=>{q.x=0;d.n.splice(Math.max(0,i),0,id);d.e[id]=now;co_paint(g);co_flush(1)}))}
/* 다른 곳의 '수정' · '완료'를 누르기 전에 표와 혜택 · 이벤트 글을 모두 저장 */
ED_END.push(async()=>{await co_flush(1);for(const g in co_LNG)if(edOn('ln:'+g))for(const k of co_LNG[g])if(!(await co_lnSave(k)))return false});

/* ───────── 취합 칸: 모듈 한 개 ───────── */
/* 표 위 안내 · 이미지 업로드 경로 (이미지 칸이 있는 모듈만) */
function co_guide(m,sub){const fd=(m.folder||co_F(m).some(x=>x[0]==='img'))&&m.id[0]!=='_'?fullFolder(m):'',h=(sub&&m.sub?`<p>${esc(m.sub)}</p>`:'')+(m.guide?`<p>${esc(m.guide)}</p>`:'')+(fd?`<div class="co-pt"><span>이미지 올릴 폴더</span><code title="${esc(fd)}">${esc(fd)}</code><button type="button" class="co-mb" data-a="coPath" data-id="${esc(m.id)}">복사</button></div>`:'');
  return h?`<div class="co-gd">${h}</div>`:''}
function co_talk(topic){const ms=S.talk.filter(x=>x.topic===topic).sort(co_byAt);
  return `<div class="co-tk0"><div><h3>문의 · 소통</h3>${S.ro?'':`<button type="button" class="co-mb" data-a="talkNew" data-k="${esc(topic)}">남기기</button>`}</div>${ms.length?`<div class="msgs">${ms.map(x=>`<div class="msg${S.uid&&x.uid===S.uid?' mine':x.adm?' adm':''}"><small>${esc([x.team,x.name].filter(Boolean).join(' '))} · ${tAgo(x.at)}</small><p>${esc(x.text)}</p></div>`).join('')}</div>`:'<p class="note">아직 메시지가 없어요</p>'}</div>`}
/* 탭 · 개수가 모자라면 빨간 숫자 · 새 항목이 있으면 빨간 동그라미 숫자 */
function co_tabs(m){const vt=co_vt(m),ti=co_tabI(m),hot=co_hot();if(modTabs(m).length<2)return '';
  return `<div class="chips co-chips" role="tablist">${vt.map(({t,i})=>{const g=i===ti?co_tg(m,t):null,n=g?co_cnt(g):co_rowsOf(m.id,t.n).length,mn=co_tmin(m,t),nw=A()&&!S.ro?co_rowsOf(m.id,t.n).filter(isNew).length:0,ot=!A()&&!co_only()&&co_ts(t).length&&!co_ours(t);return `<button type="button" role="tab" aria-selected="${i===ti}" class="chip${i===ti?' on':''}" data-a="coTab" data-id="${esc(m.id)}" data-i="${i}" data-ch="${esc(m.id+'|'+t.n)}">${esc(t.n)}<i class="${hot&&mn&&n<mn?'lo':''}">${n}</i>${nw?`<em class="rb-n" title="새 항목">${nw}</em>`:''}${ot?`<em>${esc(co_ts(t).join(' · '))}</em>`:''}</button>`}).join('')}</div>`}
const co_tmTag=t=>{const a=co_ts(t);if(A())return a.map(x=>`<span class="co-tg">${esc(x)}</span>`).join('');if(!co_asg())return '';return !a.length?'<span class="co-tg">모든 팀이 작성</span>':a.includes(co_team())?'<span class="co-tg u">우리 팀이 작성</span>':`<span class="co-tg">${esc(a.join(' · '))}이 작성</span>`};
/* 탭 하나의 표: 이름 · 개수 · 저장 상태 → 표 */
function co_tbl(m){const t=modTabs(m)[co_tabI(m)],g=co_tg(m,t),staff=A(),rs=g.rows(),one=modTabs(m).length<2,mn=co_tmin(m,t),n=co_cnt(g),can=co_canEd(g),hs=String(t.hint||'').trim(),ht=TEAMS.includes(teamN(hs))?'':hs;
  const cn=`<span class="co-tn" data-cotn="${g.gid}">${co_nTx(n,mn)}</span>`;
  const r=(can?svHTML():'')+(staff&&!S.ro&&rs.some(isNew)?`<button type="button" class="co-mb" data-a="coSeen" data-id="${esc(m.id)}">새 항목 확인</button>`:'')+(staff&&!S.ro&&rs.some(x=>!x.set)?`<button type="button" class="co-mb" data-a="coSetTab" data-id="${esc(m.id)}">${one?'모두':'이 탭'} 세팅 완료</button>`:'')+(staff&&rs.length?`<button type="button" class="co-mb" data-a="coTsv" data-id="${esc(m.id)}">표 복사</button>`:'');
  return `<div class="co-tl">${one?'':`<h3>${esc(t.n)}</h3>`}${cn}${m.id[0]==='_'?'':co_tmTag(t)}${ht?`<p>${esc(ht)}</p>`:''}<div class="co-tr">${r}</div></div>${co_wrap(g)}${co_showNew(g)&&!co_free(g)?`<button type="button" class="co-add" data-a="coAdd" data-g="${g.gid}">${IC.plus}줄 추가</button>`:''}`}
const co_lockMsg=()=>S.ro?'<p class="co-lock">보기 전용이에요</p>':!A()&&(!canW()||isLate())?`<p class="co-lock">${esc(dueInfo(C()).t)}${canW()?' · 지금 쓰면 마감 후 항목으로 표시돼요':''}</p>`:'';
/* 상품 · 라이브의 모듈 화면 */
function co_mod(m,live){const real=m.id[0]!=='_',list=live?co_lives():co_vm(),i=list.findIndex(x=>x.id===m.id),pv=list[i-1],nx=i>=0?list[i+1]:null,tabs=co_tabs(m);
  const nb=(x,p)=>`<button type="button" class="co-nv${p?'':' x'}"${x?` data-a="openMod" data-id="${esc(x.id)}" title="${esc([modTime(x),x.name].filter(Boolean).join(' '))}"`:' disabled'}>${p?IC.left+'이전':'다음'+IC.right}</button>`;
  /* 검색에서 열었으면 검색 결과로 돌아감 */
  const sr=S.ui.co_sr&&S.ui.co_sr.id===m.id?`<button type="button" class="co-back" data-a="coBackQ">${IC.left}검색 결과로</button>`:'';
  const nav=live?(sr||list.length>1?`<div class="co-nav">${sr}<span class="co-sp"></span>${list.length>1?nb(pv,1)+nb(nx):''}</div>`:''):`<div class="co-nav">${sr||`<button type="button" class="co-back" data-a="coBack">${IC.left}목록으로</button>`}<span class="co-sp"></span>${nb(pv,1)}${nb(nx)}</div>`;
  const set=real&&A()&&!S.ro?`<button type="button" class="co-mb${m.set?' k':''}" data-a="coModSet" data-id="${esc(m.id)}" aria-pressed="${!!m.set}">${m.set?IC.check+'세팅 완료':'세팅 완료로 표시'}</button>`:m.set?'<span class="bd k">세팅 완료</span>':'';
  return `<div class="co-ph">${nav}<div class="co-hd"><h2>${modTime(m)?`<span>${esc(modTime(m))}</span>`:''}${esc(m.name)}${m.sub?`<small>${esc(m.sub)}</small>`:''}</h2>${set}</div>${tabs}</div><div class="co-pb" data-sk="${esc(m.id+'|'+co_tabI(m))}">${co_lockMsg()}${co_guide(m)}${co_tbl(m)}${co_talk(m.id)}</div>`}

/* ───────── 취합 칸: 모듈 목록 ───────── */
/* 아직 덜 채운 모듈 (투데이 기한 · 상품 메뉴 숫자 · 상품 화면이 모두 이 목록을 씀) */
const co_shorts=()=>{const sec=modSecs();return co_mods().map(m=>({m,tm:sec[m.id]||'',tabs:modTabs(m).map((x,i)=>({n:x.n,i,min:co_tmin(m,x),k:co_rowsOf(m.id,x.n).length})).filter(x=>x.min&&x.k<x.min)})).filter(x=>x.tabs.length)};
/* 관리자 · 담당자: 숫자 요약 (누르면 해당 모듈로) */
function co_stats(){const c=C(),ms=co_mods(),ids=new Set(ms.map(m=>m.id)),R=S.rows.filter(r=>ids.has(r.mod)&&co_live(r)),tot=R.length,sd=R.filter(r=>r.set).length,nw=R.filter(isNew).sort(co_byAt),lt=R.filter(r=>r.late).length,di=dueInfo(c),dn=di.n!=null?di.n:dd((c.due||{}).md2),sl=co_shorts(),nm=nw[0];
  const cell=(l,v,cls,a)=>a?`<button type="button" class="${cls||''}" ${a}><small>${l}</small><b>${v}</b></button>`:`<div class="${cls||''}"><small>${l}</small><b>${v}</b></div>`;
  return `<div class="co-st">${cell('접수',tot+'건')}${cell('세팅 완료',pct(sd,tot)+'%')}${cell('새 항목',nw.length,nw.length?'r':'',nm?`data-a="openMod" data-id="${esc(nm.mod)}" data-i="${modTabs(modById(nm.mod)).findIndex(t=>t.n===nm.tab)}" data-hl="${esc(nm.id)}"`:'')}${cell('채울 모듈',sl.length,sl.length&&co_hot()?'r':'',sl.length?`data-a="openMod" data-id="${esc(sl[0].m.id)}" data-i="${sl[0].tabs[0].i}"`:'')}${lt?cell('마감 후 접수',lt):''}${cell(c.lock?'취합 마감':esc(di.t.replace(/취합 (마감|기한)/,'$1')).replace(/^(\S+) (마감|기한)/,'<i>$1 </i>$2').replace(/ (\([일월화수목금토]\))$/,'<i> $1</i>'),c.lock?'잠김':dn!=null?dlabel(dn):'–',di.r?'r':'')}</div>`}
/* 콘텐츠 ID · 미리보기 주소 (관리자 · 담당자는 수정을 눌러 고침) */
function co_idbar(){const c=C(),u=S.ui,cid=String(c.contentId==null?'':c.contentId).trim(),url=cidUrl(cid,c.open),can=A()&&!S.ro,ed=can&&edOn('cid');if(!can&&!url)return '';
  if(!ed)u.co_cidE=0;else if(!u.co_cidE)u.co_cidE=u.co_cidF=1;
  return `<div class="co-id${ed?' gx':''}">${can?`<span class="k">콘텐츠 ID</span>${ed?`<input class="co-cid" data-cocid="1" value="${esc(cid)}" inputmode="numeric" maxlength="12" placeholder="숫자만" aria-label="콘텐츠 ID" autocomplete="off">`:`<b>${esc(cid||'–')}</b>`}`:'<span class="k">미리보기</span>'}${url?`<a class="co-url" href="${esc(url)}" target="_blank" rel="noopener" title="${esc(url)}">${esc(url.replace(/^https:\/\//,''))}</a><button type="button" class="co-mb" data-a="coCopy" data-v="${esc(url)}">주소 복사</button>`:''}${can?`<span class="co-sp"></span>${edBtn('cid')}`:''}</div>`}
/* MD: 기한 → 우리 팀이 작성할 탭 */
/* 우리 팀 탭: us 맡은 탭 · nd 채울 개수가 정해진 탭 · lf 그중 아직 덜 채운 탭 (팀을 고르기 전 · 채울 탭이 없으면 투데이에는 안 보임) */
function co_tabN(){const all=co_all().flatMap(m=>(m.tabs&&m.tabs.length?m.tabs:[{n:'전체'}]).map(t=>({m,t}))),us=all.filter(x=>co_ours(x.t)),nd=us.filter(x=>co_tmin(x.m,x.t));return {all,us,nd,lf:nd.filter(x=>co_rowsOf(x.m.id,x.t.n).length<co_tmin(x.m,x.t)).length}}
function co_left(){if(!S.got.mods||!S.got.rows||co_asg()&&!co_team())return null;const n=co_tabN();return n.nd.length?n:null}
function co_mdHead(){const c=C(),di=dueInfo(c),asg=co_asg(),tm=co_team(),mine=co_mineR().length,{nd,lf}=co_tabN();
  const due=`<div class="co-due"><div><b>${esc(di.t)}</b>${di.s?`<small>${esc(di.s)}</small>`:''}</div>${di.n!=null&&di.n>=0?`<em${di.r?' class="r"':''}>${dlabel(di.n)}</em>`:''}</div>`;
  const my=routeOK('collect-mine')&&mine?`<button type="button" class="co-mb" data-a="go" data-t="collect-mine">내 항목 ${mine}</button>`:'';
  if(asg&&!tm)return due+`<div class="co-us"><b>우리 팀을 골라 주세요</b><div class="co-tms">${co_teams().map(t=>`<button type="button" data-a="coTeam" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`;
  return due+`<div class="co-us">${tm?`<button type="button" class="co-tb" data-a="coTeamM" aria-haspopup="menu">${esc(tm)}${IC.down}</button>`:''}${nd.length?`<span class="n">작성할 탭 <b>${nd.length}</b> · 남은 탭 <b class="${lf&&co_hot()?'r':''}">${lf}</b></span>`:''}${my}${asg?`<span class="co-sp"></span><div class="segc" role="group" aria-label="보이는 탭">${[['','우리 팀'],['1','전체']].map(([v,l])=>`<button type="button" class="${!!v===!co_only()?'on':''}" data-a="coAllT" data-v="${v}">${l}</button>`).join('')}</div>`:''}</div>`}
function co_notice(){const nt=S.talk.filter(x=>x.topic==='_notice').sort((a,b)=>(b.at||0)-(a.at||0))[0];return nt&&!A()?`<div class="co-nt"><span class="bd k">공지</span><p>${esc(nt.text)}</p><small>${tAgo(nt.at)}</small></div>`:''}
function co_mrow(m,tm,first){const vis=co_only()?new Set(co_vt(m).map(x=>x.t.n)):null,rs=co_rowsOf(m.id).filter(r=>!vis||vis.has(r.tab)),nw=rs.filter(isNew).length,lt=A()?rs.filter(r=>r.late).length:0,sd=rs.filter(r=>r.set).length,asg=!A()&&co_asg(),hot=co_hot();
  const tks=co_vt(m).map(({t,i})=>{const n=rs.filter(r=>r.tab===t.n).length,mn=co_tmin(m,t),lo=mn&&n<mn,us=asg&&co_ts(t).includes(co_team());return `<span class="co-tk${lo&&hot?' lo':''}${us?' u':''}" data-a="openMod" data-id="${esc(m.id)}" data-i="${i}">${esc(t.n)}<b>${n}${lo?'/'+mn:''}</b></span>`});
  const st=(nw?`<span class="bd r">새 ${nw}</span>`:'')+(lt?`<span class="bd r">마감 후 ${lt}</span>`:'')+(m.set?'<span class="bd k">세팅 완료</span>':sd?`<span class="bd">세팅 ${pct(sd,rs.length)}%</span>`:'');
  return `<div class="co-mr${first?' g0':''}" data-a="openMod" data-id="${esc(m.id)}" role="button" tabindex="0"><span class="tm">${first?esc(tm):''}</span><div class="nm"><b>${esc(m.name)}</b><div class="co-tks">${tks.join('')}</div></div><span class="ct">${st}<b>${rs.length}</b></span>${IC.chev}</div>`}
/* 팀 배정: 위에서 팀을 고르고, 맡길 탭을 누름 (모듈 전체는 오른쪽 버튼) */
function co_tmHead(){const u=S.ui,ts=co_teams();if(!ts.includes(u.co_tm))u.co_tm=ts.find(t=>!/브랜드전략|미디어|플랫폼/.test(t))||ts[0];const T=co_all().flatMap(m=>m.tabs||[]);
  return `<div class="co-tmh"><h2>팀을 고르고, 맡길 탭을 누르세요</h2><div class="co-tms">${ts.map(t=>`<button type="button" class="${t===u.co_tm?'on':''}" data-a="coTmPick" data-v="${esc(t)}">${esc(t)}<i>${T.filter(x=>co_ts(x).includes(t)).length}</i></button>`).join('')}</div></div>`}
function co_tmRow(m,tm,first){const me=S.ui.co_tm,T=m.tabs&&m.tabs.length?m.tabs:[{n:'전체'}],full=T.every(t=>co_ts(t).includes(me));
  return `<div class="co-mr${first?' g0':''}"><span class="tm">${first?esc(tm):''}</span><div class="nm"><b>${esc(m.name)}</b><div class="co-tks">${T.map((t,i)=>{const a=co_ts(t),on=a.includes(me),ot=a.filter(x=>x!==me);return `<button type="button" class="co-tk${on?' on':''}" data-a="coTmTg" data-id="${esc(m.id)}" data-i="${i}" aria-pressed="${on}">${on?IC.check:''}${esc(t.n)}${ot.length?`<small>${esc(ot.map(x=>x.replace(/팀$/,'')).join(' · '))}</small>`:''}</button>`}).join('')}</div></div><button type="button" class="co-ta" data-a="coTmTg" data-id="${esc(m.id)}" data-i="all">${full?'모두 빼기':'모두 맡기기'}</button><span></span></div>`}
function co_mrows(tm){let last=null,h='';const sec=modSecs();(tm?co_all():co_vm()).forEach(m=>{const s=sec[m.id]||'';h+=(tm?co_tmRow:co_mrow)(m,s,s!==last);last=s});
  return h?`<div class="co-ml">${h}</div>`:'<p class="empty">우리 팀에 배정된 탭이 없어요</p>'}
/* MD가 보낸 모듈 추가 제안 · 관리자 · 담당자가 바로 반영 · 보류 */
function co_asks(){const as=[...S.asks].sort((a,b)=>(b.at||0)-(a.at||0));if(!as.length)return '';const wait=a=>!a.st||a.st==='검토',ed=A()&&!S.ro;
  return `<div class="co-tl"><h3>모듈 추가 제안</h3><span class="co-tn"><b>${as.length}</b>개</span></div><div class="co-asks">${as.map(a=>{const w=wait(a),tg=`<span class="bd${a.st==='반영'?' k':w?' a':''}">${esc(w?'검토 중':a.st)}</span>`,ok=`<button type="button" class="co-mb k" data-a="pcAskOk" data-id="${esc(a.id)}">반영</button>`;
    return `<div class="co-ask"><div><b>${esc(a.title||'제목 없음')}</b><small>${esc([[a.team,a.name].filter(Boolean).join(' '),(KINDS[a.kind]||{}).n,a.note].filter(Boolean).join(' · '))}</small></div><span>${!ed||a.st==='반영'?tg:w?`${ok}<button type="button" class="co-mb" data-a="pcAskNo" data-id="${esc(a.id)}">보류</button>`:tg+ok}</span></div>`}).join('')}</div>`}
function co_list(){const staff=A(),tm=staff&&edOn('team');
  if(!co_all().length)return `<div class="co-pb s">${staff&&!S.ro?cf_startHTML():'<p class="empty">취합 준비 중이에요</p>'}${co_asks()}</div>`;
  return `<div class="co-ph">${tm?co_tmHead():staff?co_stats()+co_idbar():co_mdHead()+co_idbar()}</div><div class="co-pb" data-sk="${tm?'team':'list'}">${tm?'':co_notice()+(S.ro?co_lockMsg():'')+cf_topHTML()}${co_mrows(tm)}${tm?'':co_asks()}</div>`}
/* 상품 · 라이브 화면을 머리 / 오른쪽 칸으로 나눠 돌려줌 (왼쪽 기획전 화면은 그대로 두고 나머지만 바꾸려고) */
function co_cur(){const v=S.view&&S.view.id?modById(S.view.id):null;if(S.route==='collect-live')return v&&v.kind==='live'?v:co_lives()[0]||PSEUDO._live;return S.route==='collect-products'&&v&&v.id[0]!=='_'&&ct(v)&&v.kind!=='live'?v:null}
function co_parts(){const live=S.route==='collect-live',m=co_cur(),e=cf_E(),ed=!!e&&(live||m?!!m&&e.only===m.id:!e.only),staff=A()&&!S.ro,ph=cf_can()?`<button type="button" class="ed-b" data-a="cfPh">${cf_on()?'화면 접기':'화면 보기'}</button>`:'',real=m&&m.id[0]!=='_';let r='';
  if(ed)r=`<span class="cf-hb">${cf_hdB()}</span>`;else if(edOn('team')&&!m&&!live)r=svHTML()+edBtn('team');
  else if(staff)r=ph+(m?real?`<button type="button" class="ed-b" data-a="cfEdit" data-id="${esc(m.id)}">양식 수정</button>`:'':co_all().length?`<button type="button" class="ed-b" data-a="cfEdit">양식 수정</button>${edBtn('team','팀 배정')}<button type="button" class="ed-b mo" data-a="coMore" aria-haspopup="menu" aria-label="더보기" title="더보기">${IC.more}</button>`:'');
  else if(!A())r=ph+(!live&&canW()?'<button type="button" class="ed-b" data-a="coAskNew">모듈 추가 제안</button>':'');
  return {head:head(live?'라이브':'상품',r),body:ed?`<div class="co-pb s" id="cfEdit" data-sk="edit">${cf_edHTML()}</div>`:!S.got.mods||!S.got.rows?'<div class="co-pb s"><p class="empty">불러오는 중이에요</p></div>':m?co_mod(m,live):co_list()}}

/* ───────── 혜택 · 이벤트: 수정을 누르면 그 자리에서 고치는 글 (관리자 · 담당자 · 자동 저장) ───────── */

/* camps.benefits · camps.events: "a | b | c" 줄 (새 칸은 항상 끝에 붙임) · camps.benefitNotes: 유의사항 한 줄에 하나 */
const co_LN={benefits:['혜택','조건'],benefitNotes:['유의사항'],events:['이벤트 이름','참여 조건','경품','발표 · 지급','상태','예상 비용','유의사항']};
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
/* 고치던 줄 → 저장할 글자 (표에 없는 뒤쪽 칸도 그대로) · st._b = 고치기 시작할 때의 값 */
/* 줄바꿈을 그대로 두는 칸: 이벤트의 참여 조건 · 경품 · 발표 · 유의사항 */
const co_ML={events:[1,2,3,6]};
const co_lnTxt=(k,rows)=>{const n=co_LN[k].length,ml=co_ML[k]||[],cl=(x,j)=>{x=String(x||'').replace(/\|/g,'/');return ml.includes(j)?x.split('\n').map(y=>y.trim()).join('\n').replace(/\n{3,}/g,'\n\n').trim():x.replace(/\s*\n\s*/g,' ').trim()};return rows.filter(r=>r.slice(0,n).some(x=>cl(x,-1))).map(r=>r.map(cl).join(' | ').replace(/( \| )+$/,'').trim())};
let co_lnT=0;
/* 수정을 누른 순간의 값으로 고칠 줄을 만듦 · 보기 상태면 비움 */
function co_lnOn(k){const on=A()&&edOn('ln:'+k),ks=co_LNG[k];if(!S.ui.co_ln||S.ui.co_ln._c!==S.cid)S.ui.co_ln={_c:S.cid};const st=S.ui.co_ln;
  if(!on){ks.forEach(x=>{delete st[x]});return false}
  if(!st[k]){ks.forEach(x=>{const n=co_LN[x].length,rows=L(C()[x]).map(l=>{const a=SP(l);return co_LN[x].map((y,j)=>a[j]||'').concat(a.slice(n))});if(!rows.length)rows.push(co_LN[x].map(()=>''));st[x]=rows;(st._b||(st._b={}))[x]=JSON.stringify(co_lnTxt(x,rows))});S.ui.co_lnF={k,i:0,j:0}}
  return true}
function co_lnInput(el){const rows=co_lnRows(el.dataset.coln),i=+el.dataset.i,j=+el.dataset.j;if(!rows||!rows[i])return;rows[i][j]=el.value;taFit(el);svStat('저장 중');clearTimeout(co_lnT);co_lnT=setTimeout(()=>co_lnSave(el.dataset.coln),800)}
async function co_lnSave(k){const rows=co_lnRows(k),c=C();if(!rows||!c||!A()||S.ro)return true;clearTimeout(co_lnT);
  const B=S.ui.co_ln._b,mine=co_lnTxt(k,rows),js=JSON.stringify(mine);if(js===B[k]){if(SV==='저장 중')svStat('저장됨');return true}
  /* 내가 바꾼 것만 반영 · 그사이 다른 담당자가 넣거나 지운 줄은 그대로 */
  const b0=JSON.parse(B[k]),cur=L(c[k]),lines=mine.filter(x=>!b0.includes(x)||cur.includes(x)),at=x=>{const i=lines.indexOf(x),j=i<0&&mine.length===b0.length?b0.indexOf(x):-1;return j<0?i:lines.indexOf(mine[j])};
  cur.forEach((x,i)=>{if(b0.includes(x)||mine.includes(x))return;let p=-1;for(let j=i-1;j>=0&&p<0;j--)p=at(cur[j]);lines.splice(p+1,0,x)});
  const was=B[k];B[k]=js;svStat('저장 중');const ok=await W.upd('camps/'+c.id,{[k]:lines});if(!ok&&B[k]===js)B[k]=was;svStat(ok?'저장됨':'저장하지 못했어요');return ok}
/* Enter: 다음 칸으로 · 마지막 칸이면 새 줄 */
function co_lnNext(el){const k=el.dataset.coln,i=+el.dataset.i,nx=[...document.querySelectorAll(`[data-coln="${k}"]`)],n=nx[nx.indexOf(el)+1];if(n){n.focus();n.select();return}
  const rows=co_lnRows(k);if(!rows||!rows[i]||!rows[i].some(x=>String(x||'').trim()))return;rows.push(co_LN[k].map(()=>''));S.ui.co_lnF={k,i:rows.length-1,j:0};el.blur();sched()}
/* 고치는 칸 · 지우기 · 추가 */
const co_fld=(k,i,j,ph,cls)=>`<textarea rows="1" class="co-fi${cls||''}" data-coln="${k}" data-i="${i}" data-j="${j}" placeholder="${esc(ph||'')}" aria-label="${esc(co_LN[k][j])}" spellcheck="false">${esc((co_lnRows(k)[i]||[])[j]||'')}</textarea>`;
const co_lnX=(k,i)=>`<button type="button" class="rm-b" data-a="coLnDel" data-k="${k}" data-i="${i}" aria-label="${co_LN[k][0]} 지우기" title="지우기">${IC.minus}</button>`;
const co_lnPl=(k,t)=>`<button type="button" class="co-add" data-a="coLnAdd" data-k="${k}">${IC.plus}${t}</button>`;
/* 위 큰 칸의 머리 · 아래 작은 칸 (취합 표 · 문의) */
const co_bigH=(t,k,x)=>`<div class="co-bh"><h2>${t}</h2>${x||''}${edOn('ln:'+k)?svHTML():''}${A()?edBtn('ln:'+k):''}</div>`;
const co_card=(m,ttl,x)=>`<section class="co-cd"><div class="co-ch"><h2>${esc(ttl)}</h2></div>${co_tabs(m)}${co_guide(m)}${co_tbl(m)}${x||''}</section>`;
const co_two=(m,ttl,x)=>S.got.rows?`<div class="co-b2">${co_card(m,ttl,x)}<section class="co-cd">${co_talk(m.id)}</section></div>`:'<p class="empty">불러오는 중이에요</p>';
/* 혜택: 전관 혜택 크게 → 취합 표 · 문의 작게 */
function co_benefit(){const c=C(),on=co_lnOn('benefits'),bn=L(c.benefits).map(SP),nt=L(c.benefitNotes),xr=L(c.exclRef);let b;
  if(on)b=`<div class="co-bg gx"><div class="co-bl"><h3>혜택</h3>${co_lnRows('benefits').map((r,i)=>`<div class="co-bi e"><div>${co_fld('benefits',i,0,'예) 자사 7% 즉시할인',' b')}${co_fld('benefits',i,1,'조건')}</div>${co_lnX('benefits',i)}</div>`).join('')}${co_lnPl('benefits','혜택 추가')}</div><div class="co-bl"><h3>유의사항</h3>${co_lnRows('benefitNotes').map((r,i)=>`<div class="co-bi e"><div>${co_fld('benefitNotes',i,0,'예) 일부 브랜드 제외')}</div>${co_lnX('benefitNotes',i)}</div>`).join('')}${co_lnPl('benefitNotes','유의사항 추가')}</div></div>`;
  else b=bn.length||nt.length?`<div class="co-bg${nt.length?'':' o'}"><div class="co-bl">${nt.length?'<h3>혜택</h3>':''}${bn.length?bn.map(([x,y])=>`<div class="co-bi"><b>${esc(x)}</b><span>${esc(y||'')}</span></div>`).join(''):'<div class="co-bi"><p>확정 전이에요</p></div>'}</div>${nt.length?`<div class="co-bl"><h3>유의사항</h3>${nt.map(x=>`<div class="co-bi"><p>${esc(x)}</p></div>`).join('')}</div>`:''}</div>`:'<p class="empty">아직 정해진 혜택이 없어요</p>';
  const x=xr.length?`<details class="co-xr"><summary>${IC.chev}이미 적립에서 제외된 브랜드 ${xr.length}개</summary><p>${esc(xr.map(z=>SP(z).reverse().filter(Boolean).join(' ')).join(' · '))}</p></details>`:'';
  return head('혜택','')+co_lockMsg()+`<section class="box co-big">${co_bigH('전관 혜택','benefits')}${b}</section>`+co_two(PSEUDO._benefit,'혜택 취합',x)}
/* 이벤트: 기획전 이벤트 크게 → 팀 이벤트 제안 · 문의 작게 · 예상 비용은 관리자 · 담당자에게만 */
function co_event(){const c=C(),on=co_lnOn('events'),ev=L(c.events).map(SP),tot=!on&&A()?co_evTot(ev):'',pr=(l,v,e)=>`<div class="co-pr${e?' e':''}"><span>${l}</span>${e?v:`<p>${esc(v||'–')}</p>`}</div>`;let b;
  if(on)b=`<div class="gx">${co_lnRows('events').map((r,i)=>`<div class="co-ev"><div class="co-evh">${co_fld('events',i,0,'이벤트 이름',' b')}${co_lnX('events',i)}</div><div class="co-evg">${[[1,'참여 조건'],[2,'경품'],[3,'발표 · 지급'],[5,'예상 비용'],[6,'유의사항'],[4,'상태']].map(([j,l])=>pr(l,co_fld('events',i,j,{5:'예) 300만원',4:'예) 확정'}[j]),1)).join('')}</div></div>`).join('')}${co_lnPl('events','이벤트 추가')}</div>`;
  else b=ev.length?ev.map(([n,cd,pz,dt,st,cs,nt])=>`<div class="co-ev"><div class="co-evh"><h3>${esc(n)}</h3>${st?`<span class="bd${/미정|확인|전$/.test(st)?' r':''}">${esc(st)}</span>`:''}</div><div class="co-evg">${pr('참여 조건',cd)}${pr('경품',pz)}${pr('발표 · 지급',dt)}${cs&&A()?pr('예상 비용',cs):''}${nt?pr('유의사항',nt):''}</div></div>`).join(''):'<p class="empty">아직 정해진 이벤트가 없어요</p>';
  return head('이벤트','')+co_lockMsg()+`<section class="box co-big">${co_bigH('기획전 이벤트','events',tot?`<span class="co-evt">예상 비용 합계<b>${esc(tot)}</b></span>`:'')}${b}</section>`+co_two(PSEUDO._event,'팀 이벤트 제안')}
/* 내 항목 (MD) · 모듈별로 같은 입력 표 (탭도 고칠 수 있음) */
const co_mineR=()=>S.rows.filter(r=>isMine(r)&&co_live(r));
function co_mine(){let h=head('내 항목','');if(!S.got.rows)return h+'<p class="empty">불러오는 중이에요</p>';const mine=co_mineR();
  if(!mine.length){const to=['collect-products','collect-live','collect-benefit','collect-event'].find(routeOK);return h+`<div class="co-e0"><span>작성한 항목이 없어요</span>${to?`<button type="button" class="ed-b on" data-a="go" data-t="${to}">작성하러 가기</button>`:''}</div>`}
  h+=co_lockMsg()+`<div class="co-st w">${[['작성',mine.length],['세팅 완료',mine.filter(r=>r.set).length],['마감 후',mine.filter(r=>r.late).length]].map(([l,v],i)=>`<div${i===2&&v?' class="r"':''}><small>${l}</small><b>${v}</b></div>`).join('')}</div>`;
  const order=sortedMods().map(m=>m.id).concat(['_benefit','_live','_event']);
  const ids=[...new Set(mine.map(r=>r.mod))].sort((a,b)=>{const x=order.indexOf(a),y=order.indexOf(b);return (x<0?999:x)-(y<0?999:y)});
  ids.forEach(id=>{const real=modById(id),dx=S.modX.find(x=>x.id===id),m=real||(dx?{...dx,name:dx.name+' (지운 모듈)'}:{id,name:'삭제된 모듈',tabs:[]}),T=modTabs(m).map(t=>t.n),n=mine.filter(r=>r.mod===id).length;
    const g=co_ctx('mine|'+id,m,{tabCol:true,allowNew:false,rows:()=>co_mineR().filter(r=>r.mod===id).sort((a,b)=>T.indexOf(a.tab)-T.indexOf(b.tab)||co_byAt(a,b))});
    h+=`<section class="co-cd m"><div class="co-ch">${(nm=>real&&routeOK(co_rt(id))?`<button type="button" class="co-ghb" data-a="openMod" data-id="${esc(id)}">${nm}${IC.chev}</button>`:`<b class="co-ghb">${nm}</b>`)(esc([S.mods.some(x=>x.id===id)?modTime(m):'',m.name].filter(Boolean).join(' ')))}<span class="co-tn"><b>${n}</b>개</span><div class="co-tr">${co_canEd(g)?svHTML():''}</div></div>${co_wrap(g)}</section>`});
  return h}

/* ───────── 검색 ───────── */
function co_mark(s,q){s=String(s==null?'':s);if(!q)return esc(s);const lo=s.toLowerCase();let out='',i=0,j;while((j=lo.indexOf(q,i))>=0){out+=esc(s.slice(i,j))+'<mark class="co-mk">'+esc(s.slice(j,j+q.length))+'</mark>';i=j+q.length}return out+esc(s.slice(i))}
function co_search(){const q=String(S.q||'').trim().toLowerCase();let h=head('검색','');
  if(!q)return h+'<p class="empty">브랜드, 상품코드, 상품명으로 찾아요</p>';
  const hit=x=>String(x==null?'':x).toLowerCase().includes(q);
  const ms=sortedMods().filter(m=>ct(m)&&routeOK(co_rt(m.id))&&(hit(m.name)||hit(m.code)||hit((m.head||{}).title)||(m.tabs||[]).some(t=>hit(t.n))));
  const rs=S.rows.filter(r=>routeOK(co_rt(r.mod))&&(Object.values(r.f||{}).some(hit)||hit(r.memo)||hit(r.team)||hit(r.name)));
  if(ms.length)h+=sh(`모듈 ${ms.length}개`,'',1)+`<div class="alist co-sm">${ms.map(m=>`<button type="button" class="ar" data-a="openMod" data-id="${esc(m.id)}">${modIco(m,modTime(m))}<span><span class="t">${co_mark(m.name,q)}</span><span class="s">${esc([m.code,(KINDS[m.kind]||{}).n].filter(Boolean).join(' · '))}</span></span><span class="r">${IC.chev}</span></button>`).join('')}</div>`;
  h+=sh(`항목 ${rs.length}건`,'',!ms.length);
  if(!rs.length)return h+'<p class="empty">찾는 항목이 없어요</p>';
  h+=`<div class="tw"><table class="rt"><thead><tr><th>모듈</th><th>탭</th><th>브랜드</th><th>상품코드</th><th>상품명 · 내용</th><th>작성</th><th>상태</th></tr></thead><tbody>${rs.slice(0,300).map(r=>{const m=modById(r.mod)||{id:r.mod,name:'삭제된 모듈',tabs:[]},f=r.f||{},ti=modTabs(m).findIndex(t=>t.n===r.tab);
    return `<tr data-a="openMod" data-id="${esc(r.mod)}" data-i="${ti}" data-hl="${esc(r.id)}" tabindex="0" role="button"><td class="nw">${esc(m.name)}</td><td class="nw">${esc(r.tab)}</td><td class="nw">${co_mark(f.brand||f.title||'',q)}</td><td class="mono">${co_mark(f.code||f.cid||f.bc||'',q)}</td><td class="w">${co_mark(f.name||f.body||f.copy||f.note||r.memo||'',q)}</td><td class="au">${esc([r.team,r.name].filter(Boolean).join(' '))}</td><td class="st">${r.set?'<span class="bd k">세팅 완료</span>':''}${r.late?'<span class="bd r">마감 후</span>':''}</td></tr>`}).join('')}</tbody></table></div>`;
  return h+(rs.length>300?'<p class="note">300건까지 보여요</p>':'')}

/* ───────── 표 복사 · 엑셀 가져오기 ───────── */
function co_tsvOf(m,tab){const F=co_F(m),T=modTabs(m).map(t=>t.n),rs=co_rowsOf(m.id,tab).sort((a,b)=>T.indexOf(a.tab)-T.indexOf(b.tab)||co_byAt(a,b));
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
          co_F(m).forEach(([k,,t])=>{if(t!=='num'||f2[k]==null)return;f2[k]=co_norm(t,k,f2[k]);if(!f2[k])delete f2[k]});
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

/* ───────── 모듈 열기 (화면 · 목록 · 투데이 · 검색에서 사용) ─────────
   openMod(모듈id, 탭 번호, 강조할 행 id) · 혜택 · 이벤트는 각 화면으로, 상품 · 라이브는 같은 화면에서 오른쪽 칸만 바뀜
   상품에서 모듈을 열면 방문 기록이 하나 생겨, 브라우저의 뒤로 가기로도 목록으로 돌아옴 */
const co_rt=id=>{const m=modById(id);return id==='_benefit'?'collect-benefit':id==='_event'?'collect-event':id==='_live'||(m&&m.kind==='live')?'collect-live':'collect-products'};
const co_nar=()=>!DESK.matches;
function openMod(id,i,hl){if(!id||!modById(id)){if(id)toast('삭제된 모듈이에요');return}co_blur();
  S.ui.co_sr=S.route==='search'?String(S.q||'').trim()?{id,q:S.q}:null:S.view&&S.view.id===id?S.ui.co_sr:null;
  if(i!=null&&i!==''&&+i>=0){S.sel[id]=+i;if(hl)(S.ui.co_sh||(S.ui.co_sh={}))[id]=+i}if(hl)S.ui.co_hl={id:String(hl),t:Date.now(),done:false};
  const r=co_rt(id),k=S.ui.co_sk||(S.ui.co_sk={}),m=modById(id);k[id+'|'+co_tabI(m)]=0;
  if(r==='collect-benefit'||r==='collect-event'){if(S.route!==r)go(r);else sched();return}
  if(S.route!==r){S.pv={id};go(r);return}
  if(co_nar()&&!co_cur())k.y=window.scrollY;
  if(r==='collect-products')try{history[S.view?'replaceState':'pushState']({mod:id,i:co_tabI(m)},'',location.hash)}catch(e){}
  S.view={id};sched();if(co_nar())window.scrollTo(0,0)}
/* 좁은 화면: 목록으로 돌아오면 보던 자리로 (브라우저의 뒤로 가기도 같음) */
function co_toY(){if(co_nar()){const y=(S.ui.co_sk||{}).y||0;setTimeout(()=>window.scrollTo(0,y),120)}}
function co_back0(){co_blur();if(history.state&&history.state.mod)history.back();else{S.view=null;sched();co_toY()}}
/* 취합 표를 만들기 전에 적어 둔 라이브는 새로 생긴 라이브 표로 옮김 */
const co_lvM={};
function co_liveMv(){if(S.role==='md'||S.ro||!S.db||!S.got.mods||!S.got.rows)return;const m=co_lives()[0];if(!m)return;const tab=(modTabs(m)[0]||{}).n;
  S.rows.forEach(r=>{if(r.mod!=='_live'||co_lvM[r.id])return;co_lvM[r.id]=1;S.db.doc('rows/'+r.id).update({mod:m.id,tab}).then(()=>{delete co_lvM[r.id]},()=>{})})}

/* ───────── 화면 등록 (상품 · 라이브는 v-form.js의 왼쪽 화면과 함께) ───────── */
['collect-products','collect-live'].forEach(r=>{VIEWS[r]=()=>{const p=co_parts();return p.head+cf_wrap(p.body)}});
VIEWS['collect-benefit']=()=>co_benefit();
VIEWS['collect-event']=()=>co_event();
VIEWS['collect-mine']=()=>co_mine();
VIEWS.search=()=>co_search();
/* 다시 그린 뒤: 칸 폭 · 스크롤 위치 · 이어서 쓸 칸 · 검색에서 온 줄 강조 */
function co_after(){co_fits();if(S.ui.co_ask&&S.route==='collect-products'){const e=$('#app .co-asks');if(e){S.ui.co_ask=0;setTimeout(()=>{const x=$('#app .co-asks');if(x)x.scrollIntoView({block:'center'})},60)}}const sk=S.ui.co_sk||{},sx=S.ui.co_sx||{};document.querySelectorAll('#app [data-sk]').forEach(e=>{const y=sk[e.dataset.sk];if(y)e.scrollTop=y});
  document.querySelectorAll('#app .co-w[data-cogw]').forEach(w=>{const x=sx[w.dataset.cogw];if(x)w.scrollLeft=x});
  if(S.ui.co_cidF){S.ui.co_cidF=0;const i=$('#app .co-cid');if(i){i.focus();i.select()}}
  const f=S.ui.co_focus;if(f){S.ui.co_focus=null;const el=document.querySelector(`[data-g="${f.g}"][data-r="${CSS.escape(f.r)}"][data-f="${CSS.escape(f.f)}"]`);if(el){el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})}}
  const lf=S.ui.co_lnF;if(lf){S.ui.co_lnF=null;const el=document.querySelector(`[data-coln="${lf.k}"][data-i="${lf.i}"][data-j="${lf.j||0}"]`);if(el){el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'});const n=el.value.length;try{el.setSelectionRange(n,n)}catch(e){}}}
  if(!FSZ)document.querySelectorAll('#app .co-fi').forEach(taFit);
  const h=S.ui.co_hl;if(h&&!h.done){const tr=document.querySelector(`.co-g tr[data-row="${CSS.escape(h.id)}"]`);if(tr){h.done=true;setTimeout(()=>{if(tr.isConnected)tr.scrollIntoView({block:'center'})},60)}}}
['collect-benefit','collect-event','collect-mine','search'].forEach(r=>{AFTER[r]=co_after});

/* ───────── 동작 ───────── */
/* 방금 적은 줄이 저장되는 중이면 잠깐 기다림 */
const co_rdy=()=>Promise.race([co_flush(),sleep(1500)]);
const co_setTeam=t=>{LS.set(MEK(),{...(LS.get(MEK(),null)||{}),team:t});sched()};
Object.assign(ACT,{
  openMod:el=>openMod(el.dataset.id,el.dataset.i,el.dataset.hl),
  coAskNew:()=>co_askSheet(),
  coBack:()=>co_back0(),
  coBackQ:()=>{const q=(S.ui.co_sr||{}).q;co_blur();S.ui.co_sr=null;if(!q){co_back0();return}S.q=$('#q').value=q;S.back='collect-products';go('search')},
  coTab:el=>{co_blur();const id=el.dataset.id,i=+el.dataset.i;S.sel[id]=i;if(history.state&&history.state.mod===id)try{history.replaceState({mod:id,i},'',location.hash)}catch(e){}sched()},
  coAdd:el=>{const g=co_GI[el.dataset.g];if(!g||!co_showNew(g))return;const y=co_line(g),x=document.querySelector(`[data-cogw="${g.gid}"] tr[data-row="${CSS.escape(y)}"] :is(textarea,input)`);if(x){x.focus({preventScroll:true});x.scrollIntoView({block:'nearest'})}},
  coDel:el=>{const g=co_GI[el.dataset.g];if(g)co_del(g,el.dataset.r)},
  coOth:el=>{const g=co_GI[el.dataset.g],o=S.ui.co_ox||(S.ui.co_ox={});if(!g)return;o[g.key]=o[g.key]?0:1;co_paint(g)},
  coRowSet:async el=>{if(!A()||S.ro)return;const id=el.dataset.id;if(!co_find(id))await co_rdy();const r=co_find(id);if(!r)return;const on=!r.set;el.classList.toggle('on',on);el.setAttribute('aria-pressed',on);W.upd('rows/'+r.id,{set:on,setAt:Date.now()})},
  coSeen:el=>{const s=seenMap(),id=el.dataset.id,m=modById(id),T=m?modTabs(m):[],t=T[m?co_tabI(m):0];s[seenK(id,t&&t.n)]=Date.now();LS.set('seen',s);sched();toast(t&&T.length>1?`${t.n} 탭의 새 항목을 확인했어요`:'새 항목을 확인했어요')},
  coSetTab:async el=>{if(!A())return;await co_rdy();const m=modById(el.dataset.id);if(!m)return;const t=modTabs(m)[co_tabI(m)],rs=co_rowsOf(m.id,t.n).filter(r=>!r.set);if(!rs.length){toast('세팅할 항목이 없어요');return}
    if(!(await ask(`${t.n} ${rs.length}건을 세팅 완료로 표시할까요?`,'','표시')))return;let n=0;
    for(let i=0;i<rs.length;i+=8){const res=await Promise.all(rs.slice(i,i+8).map(r=>W.upd('rows/'+r.id,{set:true,setAt:Date.now()})));n+=res.filter(Boolean).length;if(res.some(x=>!x))break}
    toast(`${n}건 세팅 완료`)},
  coTsv:async el=>{await co_rdy();const m=modById(el.dataset.id);if(m){const T=modTabs(m),t=T[co_tabI(m)];copy(co_tsvOf(m,t.n),`${T.length>1?t.n+' ':''}표를 복사했어요. 엑셀에 붙여 넣어 주세요`)}},
  coTsvAll:async()=>{await co_rdy();const ms=[...sortedMods().filter(m=>ct(m)),PSEUDO._benefit,PSEUDO._live,PSEUDO._event];copy(ms.map(m=>co_tsvOf(m)).filter(t=>t.split('\n').length>1).join('\n\n')||'작성된 항목이 없어요','전체 표를 복사했어요')},
  coPath:el=>{const m=modById(el.dataset.id);if(m)copy(fullFolder(m),'경로를 복사했어요')},
  coLock:async()=>{const c=C();if(!c||!ADM())return;if(!c.lock&&!(await ask('취합을 잠글까요?','MD는 더 추가하거나 고칠 수 없어요. 메시지는 남길 수 있어요.','잠그기')))return;if(await W.upd('camps/'+c.id,{lock:!c.lock}))toast(c.lock?'잠금을 풀었어요':'취합을 잠갔어요')},
  coXlsx:()=>co_xlSheet(),
  coModSet:el=>{if(!A()||S.ro)return;const m=S.mods.find(x=>x.id===el.dataset.id);if(m)W.upd('mods/'+m.id,{set:!m.set,setAt:Date.now()})},
  coCopy:el=>copy(el.dataset.v||'','주소를 복사했어요'),
  coMore:el=>{const c=C();popM(el,[{t:'엑셀 가져오기',f:()=>co_xlSheet()},{t:'전체 표 복사',f:()=>ACT.coTsvAll()},{t:'공지 남기기',f:()=>talkSheet('_notice')},ADM()&&{t:c.lock?'취합 잠금 풀기':'취합 잠그기',red:!c.lock,f:()=>ACT.coLock()}])},
  /* MD: 우리 팀 · 보이는 탭 */
  coTeam:el=>co_setTeam(el.dataset.v),
  coTeamM:el=>popM(el,co_teams().map(t=>({t,on:t===co_team(),f:()=>co_setTeam(t)}))),
  coAllT:el=>{LS.set('coAll',el.dataset.v==='1');sched()},
  /* 팀 배정: 고른 팀을 탭에 넣고 뺌 (누르는 즉시 저장) */
  coTmPick:el=>{S.ui.co_tm=el.dataset.v;sched()},
  coTmTg:async el=>{const m=S.mods.find(x=>x.id===el.dataset.id),me=S.ui.co_tm;if(!m||!A()||S.ro||!me)return;const T=(m.tabs&&m.tabs.length?m.tabs:[{n:'전체',hint:'',note:''}]).map(t=>({...t})),all=el.dataset.i==='all',xs=all?T:[T[+el.dataset.i]];if(!xs[0])return;const on=xs.every(t=>co_ts(t).includes(me));
    xs.forEach(t=>{const a=co_ts(t).filter(x=>x!==me);t.team=on?a:[...a,me]});m.tabs=T;svStat('저장 중');sched();svStat(await W.upd('mods/'+m.id,{tabs:T})?'저장됨':'저장하지 못했어요')},
  coLnAdd:el=>{const k=el.dataset.k,rows=co_lnRows(k);if(!rows)return;rows.push(co_LN[k].map(()=>''));S.ui.co_lnF={k,i:rows.length-1,j:0};sched()},
  /* 지운 줄은 알림에서 되돌릴 수 있음 */
  coLnDel:async el=>{const cid=S.cid,k=el.dataset.k,rows=co_lnRows(k),i=+el.dataset.i;if(!rows||!rows[i])return;const [x]=rows.splice(i,1);if(!rows.length)rows.push(co_LN[k].map(()=>''));sched();await co_lnSave(k);
    if(x.some(v=>String(v||'').trim()))toast('지웠어요',{t:'되돌리기',f:async()=>{const r=co_lnRows(k);if(r){r.splice(i,0,x);co_blur();sched();await co_lnSave(k);return}const c1=S.camps.find(z=>z.id===cid),l=co_lnTxt(k,[x])[0];if(!c1||!l)return;const xs=[...L(c1[k])];xs.splice(i,0,l);if(await W.upd('camps/'+cid,{[k]:xs}))sched()}})}});

/* ───────── 입력 표 이벤트 ───────── */
document.addEventListener('input',e=>{const el=e.target;if(co_isCell(el))co_onInput(el);else if(el&&el.dataset&&el.dataset.coln)co_lnInput(el)});
document.addEventListener('change',e=>{const el=e.target;if(!el||!el.dataset)return;if(el.dataset.coln)co_lnSave(el.dataset.coln);else if(el.dataset.cocid)co_cidSave(el)});
document.addEventListener('keydown',e=>{const el=e.target;if(!el||!el.dataset)return;
  if(el.dataset.cocid){if(e.key==='Enter'&&!e.isComposing){e.preventDefault();ACT.edTg({dataset:{k:'cid'}})}return}
  if(el.dataset.coln){if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229&&!(e.shiftKey&&(co_ML[el.dataset.coln]||[]).includes(+el.dataset.j))){e.preventDefault();co_lnNext(el)}return}
  if(!co_isCell(el))return;
  if((e.metaKey||e.ctrlKey)&&!e.altKey&&(e.code==='KeyS'||String(e.key).toLowerCase()==='s')){e.preventDefault();co_flush();return}
  if(e.isComposing||e.keyCode===229)return;
  if(e.key==='Enter'){e.preventDefault();co_go(el,e.shiftKey?-1:1,0,1)}
  else if(e.key==='Tab'){if(co_go(el,0,e.shiftKey?-1:1,1))e.preventDefault()}
  else if(e.key==='Escape')el.blur();
  else if(el.tagName!=='SELECT'&&!e.altKey&&!e.shiftKey&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
    /* 여러 줄로 늘어난 칸에서는 글 맨 위 · 맨 아래에 있을 때만 줄을 옮김 */
    const dn=e.key==='ArrowDown',one=el.tagName==='INPUT'||el.scrollHeight<64;if(one||(dn?el.selectionStart>=el.value.length:el.selectionEnd<=0)){if(co_go(el,dn?1:-1,0))e.preventDefault()}}});
/* 혜택 · 유의사항에 여러 줄을 붙여 넣으면 한 줄이 한 항목으로 (앞의 점 · 번호는 뺌) · 이벤트의 긴 칸은 줄바꿈 그대로, 나머지는 한 줄로 */
document.addEventListener('paste',e=>{const el=e.target;if(!el||!el.dataset||!el.dataset.coln)return;const k=el.dataset.coln,i=+el.dataset.i,j=+el.dataset.j,t=String((e.clipboardData||window.clipboardData).getData('text/plain')||'').replace(/\r\n?/g,'\n').trim();if(!/\n/.test(t)||(co_ML[k]||[]).includes(j))return;e.preventDefault();
  const rows=co_lnRows(k);if(!rows||!rows[i]||k==='events'||j){document.execCommand('insertText',false,t.replace(/\s*\n\s*/g,' '));return}
  const xs=t.split('\n').map(x=>x.split('\t').map(y=>y.trim())).map(a=>[a[0].replace(/^(?:[•●▪·ㆍ∙*–-]|\d{1,2}[.)])\s+/,''),...a.slice(1)]).filter(a=>a.some(Boolean));if(!xs.length)return;const was=JSON.parse(JSON.stringify(rows)),n=co_LN[k].length,mk=a=>co_LN[k].map((_,q)=>a[q]||'');
  document.execCommand('insertText',false,xs[0][0]);if(xs[0][1]&&n>1&&!String(rows[i][1]||'').trim())rows[i][1]=xs[0][1];rows.splice(i+1,0,...xs.slice(1).map(mk));S.ui.co_lnF={k,i:i+xs.length-1,j:0};co_blur();sched();co_lnSave(k);
  if(xs.length>1)toast(`${xs.length}개로 나눠 넣었어요`,{t:'되돌리기',f:()=>{const r=co_lnRows(k);if(!r)return;r.splice(0,r.length,...was);co_blur();sched();co_lnSave(k)}})});
/* Ctrl+Z: 여러 줄 붙여넣기 · 줄 지우기 바로 뒤면 그것부터 · 그 뒤에 칸에 쓴 글이 있으면 글부터 (브라우저가 되돌릴 글이 없으면 다시 여기서) */
document.addEventListener('keydown',e=>{if(!(e.metaKey||e.ctrlKey)||e.altKey||e.shiftKey||!(e.code==='KeyZ'||String(e.key).toLowerCase()==='z'))return;const el=e.target,cl=co_isCell(el);
  if(!cl&&(SH||!$('#alert').hidden||el.closest&&el.closest('input,textarea,select,[contenteditable="true"]')))return;
  const u=[...co_UN].reverse().find(x=>x.g.cid===S.subId&&document.querySelector(`[data-cogw="${x.g.gid}"]`));if(!u)return;
  if(!cl||u.at>=co_inT){e.preventDefault();co_unDo(u);return}const n=co_inN;setTimeout(()=>{if(co_inN===n)co_unDo(u)},90)});
/* 고칠 수 없는 줄을 누르면 까닭을 알림 (MD) */
document.addEventListener('click',e=>{if(A()||S.ro)return;const td=e.target.closest&&e.target.closest('.co-g tr[data-row] td.ro'),r=td&&co_find(td.parentNode.dataset.row);if(!r||canEditRow(r)||String(getSelection()))return;toast(canW()?'다른 담당자가 작성한 줄이에요':dueInfo(C()).t)});
document.addEventListener('paste',e=>{const el=e.target;if(!co_isCell(el))return;const cd=e.clipboardData||window.clipboardData,t=cd?cd.getData('text/plain'):'';const t1=t.replace(/[\r\n]+$/,'');if(!/[\t\n]/.test(t1)){if(el.tagName==='SELECT'){e.preventDefault();co_paste(el,t1)}else if(t1!==t){e.preventDefault();if(t1)document.execCommand('insertText',false,t1)}return}e.preventDefault();
  if(!/\t/.test(t)&&/^(copy|body|memo|period|prize|cond|note)$/.test(el.dataset.f)&&!/<t(able|r|d)[\s>]/i.test(cd.getData('text/html')||'')){document.execCommand('insertText',false,t.trim().replace(/\s*\n\s*/g,' '));return}
  co_paste(el,t)});
/* 칸을 떠날 때: 숫자에 쉼표 · 검사 · 줄을 떠났으면 바로 저장 */
document.addEventListener('focusout',e=>{const el=e.target;if(!co_isCell(el))return;const g=co_GI[el.dataset.g],to=e.relatedTarget;if(!g)return;
  if(el.parentNode.classList.contains('num')&&!isAway(el)){el.value=co_num(co_norm('num',el.dataset.f,el.value));taFit(el)}co_check(g);
  if(!(co_isCell(to)&&to.dataset.g===el.dataset.g&&to.dataset.r===el.dataset.r))co_flush()});
/* MD가 새 줄에 처음 들어올 때 한 번만 팀 · 이름을 물어봄 (닫아도 작성은 됨) · 숫자는 쉼표를 빼고 고침 */
document.addEventListener('focusin',e=>{const el=e.target;if(!co_isCell(el))return;const g=co_GI[el.dataset.g];if(!g)return;
  /* 이미 지워진 줄: 비어 있던 줄이면 새 줄로 이어 쓰고, 내용이 보이던 줄이면 표를 새로 그림 */
  {const id=el.dataset.r,d=co_dr(g.key,g.cid);if(!co_find(id)&&!d.n.includes(id)&&!d.b[id]&&!d.e[id]){if(!co_showNew(g)||el.closest('tr').classList.contains('has')){co_paint(g);toast('다른 담당자가 지운 줄이에요');return}d.n.push(id);d.k[id]=1;if(co_sv[id])co_sv[id].x=0}co_freshEl(g,el,co_lines(g).findIndex(x=>x.id===id))}
  if(el.parentNode.classList.contains('num')&&/^\d[\d,]*,\d+$/.test(el.value)){el.value=el.value.replace(/,/g,'');el.select()}
  if(!A()&&!ME()&&!SH&&!co_meK&&!co_find(el.dataset.r)&&el.dataset.f!=='who'){co_meK='1';const fo={g:g.gid,r:el.dataset.r,f:el.dataset.f};el.blur();meSheet(()=>{S.ui.co_focus=fo;sched()})}});
/* 칸의 빈 곳(이전 값 · 표시 옆)을 눌러도 그 칸에 커서가 감 */
document.addEventListener('mousedown',e=>{const td=e.target.closest&&e.target.closest('.co-g td.c');if(!td||e.target.closest('textarea,input,select,button'))return;const x=td.querySelector('textarea,input,select');if(x){e.preventDefault();x.focus();if(x.setSelectionRange&&x.tagName==='TEXTAREA')x.setSelectionRange(x.value.length,x.value.length)}});
document.addEventListener('scroll',e=>{const w=e.target;if(!w||!w.dataset)return;if(w.dataset.sk)(S.ui.co_sk||(S.ui.co_sk={}))[w.dataset.sk]=w.scrollTop;else if(w.dataset.cogw)(S.ui.co_sx||(S.ui.co_sx={}))[w.dataset.cogw]=w.scrollLeft},true);
/* 창을 닫거나 다른 앱으로 가면 바로 저장 · 저장이 안 끝났을 때만 닫기 전에 물어봄 */
const co_lnDirty=()=>Object.keys(co_LN).some(k=>{const r=co_lnRows(k);return r&&JSON.stringify(co_lnTxt(k,r))!==S.ui.co_ln._b[k]});
const co_now=()=>{co_flush();Object.keys(co_LN).forEach(k=>{if(co_lnRows(k))co_lnSave(k)})};
document.addEventListener('visibilitychange',()=>{if(document.hidden)co_now()});
window.addEventListener('pagehide',co_now);
window.addEventListener('beforeunload',e=>{const d=co_dirty()||co_lnDirty()||Object.values(co_sv).some(q=>q.b);if(d){co_now();e.preventDefault();e.returnValue=''}});
