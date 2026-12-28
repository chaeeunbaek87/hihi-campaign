/* 기획전 페이지 빌더 : 미리보기 · HTML 내보내기 공용 (cpBuild · cpRT · cpDoc · refDoc) */
/* ───────── 기획전 페이지 (HiHi v16 스타일) : 미리보기 · HTML 내보내기 공용 ───────── */
const CP_CSS=`
.cp{--black:#222;--g900:#222;--g700:#555;--g500:#888;--g300:#D9D9D9;--g200:#EBEBEB;--g100:#F5F5F5;--aqua:#85CED1;--red:#E8141E;
 max-width:480px;margin:0 auto;background:#fff;position:relative;min-height:100%;color:var(--g900);container-type:inline-size;
 font-family:'Pretendard',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo',sans-serif;-webkit-font-smoothing:antialiased;letter-spacing:-0.25px;color-scheme:light}
.cp *{box-sizing:border-box}
.cp a{color:inherit;text-decoration:none}
.cp button{font-family:inherit;color:inherit}
.cp img{display:block;max-width:100%}
.cp [hidden]{display:none!important}
.ph{background:var(--g200);color:var(--g500);display:flex;align-items:flex-end;padding:12px;font-size:11px;line-height:1.4;letter-spacing:0;border-radius:6px;overflow:hidden}
.ph img{width:100%;height:100%;object-fit:cover}
.apphd{position:sticky;top:0;z-index:30;display:flex;align-items:center;height:52px;padding:0 12px;background:#fff}
.apphd button{width:36px;height:36px;border:0;background:none;display:flex;align-items:center;justify-content:center;cursor:pointer}
.apphd svg{width:24px;height:24px;stroke:#111;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.apphd .sp{flex:1}
.kv{padding:48px 20px 0;background:#fff;text-align:center}
.kv .eyebrow{display:block;font-size:12px;font-weight:600;letter-spacing:.16em;color:var(--g500)}
.lockup{display:flex;align-items:flex-end;justify-content:center;gap:10px;margin:22px 0 0;line-height:1}
.lockup img{height:60px;width:auto}
.lockup b.hh{font-family:'Federo',serif;font-weight:400;font-size:64px;line-height:.8;color:#000;-webkit-text-stroke:.03em #000}
.lockup span{font-family:'Federo',serif;font-weight:400;font-size:79px;line-height:.74;letter-spacing:-0.01em;color:#000;-webkit-text-stroke:.026em #000}
.kv .kvd{display:inline-block;margin:28px 0 0;padding:7px 14px;border-radius:16px;background:#E9F6F6;font-size:13px;font-weight:600;letter-spacing:.04em;color:#0B4C4F}
.intro{padding:56px 20px 72px;text-align:center}
.intro h2{margin:0;font-size:22px;line-height:1.45;font-weight:600;color:var(--black)}
.intro p{margin:20px 0 0;font-size:15px;line-height:1.8;color:var(--g700)}
.blk{padding:56px 20px 64px;border-top:10px solid var(--g100)}
.eye{display:block;font-size:12px;font-weight:600;letter-spacing:.12em;color:var(--g500)}
.blk h3,.ch h3{margin:8px 0 0;font-size:24px;line-height:1.4;font-weight:600;color:var(--black)}
.blk .desc,.ch .desc{margin:12px 0 0;font-size:15px;line-height:1.7;color:var(--g700)}
.blk .desc{margin-bottom:28px}
.ev .desc{margin-bottom:24px}
.bbar{display:flex;align-items:center;justify-content:space-between;height:64px;padding:0 20px;border-radius:10px;margin-bottom:8px;font-size:16px;font-weight:600}
.bbar.card7{background:linear-gradient(110deg,#5FBFC3 0%,var(--aqua) 55%,#B6E3E5 100%);color:#08393B}
.bbar.pt{background:#E9F6F6;color:#0B4C4F}
.bbar i{font-style:normal;font-size:12px;font-weight:600;opacity:.75}
.must{margin-top:16px;padding:20px;border-radius:10px;background:var(--g100)}
.must b{display:block;font-size:12px;margin-bottom:8px;color:var(--g900)}
.must ul{margin:0;padding-left:16px;font-size:12px;line-height:1.8;color:var(--g500)}
.prize{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.prize div{padding:14px;border-radius:8px;background:var(--g100);text-align:center}
.prize b{display:block;font-size:20px;font-weight:800;color:var(--black);letter-spacing:-0.03em}
.prize span{font-size:12px;color:var(--g700)}
.evbn{display:block}
.evbn .ph{position:relative;aspect-ratio:2/1;border-radius:10px;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:20px;background:linear-gradient(160deg,#D9F1F2,var(--aqua));color:#0B3D3F;font-size:12px}
.evbn .ph b{font-size:20px;line-height:1.35;font-weight:700;color:#0B3D3F;letter-spacing:-0.03em}
.evbn .ph i{position:absolute;top:12px;left:12px;font-style:normal;font-size:11px;color:rgba(11,61,63,.55)}
.accd{margin-top:24px;border-top:1px solid var(--g200)}
.accd details{border-bottom:1px solid var(--g200)}
.accd summary{display:flex;justify-content:space-between;align-items:center;height:50px;font-size:14px;font-weight:600;color:var(--black);cursor:pointer;list-style:none}
.accd summary::-webkit-details-marker{display:none}
.accd summary::after{content:'';width:8px;height:8px;margin-right:4px;border-right:1.5px solid #111;border-bottom:1.5px solid #111;transform:rotate(45deg) translateY(-3px);transition:transform .2s}
.accd details[open] summary::after{transform:rotate(-135deg) translateY(-2px)}
.accd ul,.accd ol{margin:0 0 16px;padding-left:18px;font-size:13px;line-height:1.8;color:var(--g700)}
.evbtn{display:flex;align-items:center;justify-content:center;height:52px;margin-top:28px;border:1px solid #111;border-radius:8px;background:#fff;font-size:15px;font-weight:600;color:#111}
.evline{display:grid;grid-template-columns:96px minmax(0,1fr);gap:14px;align-items:center;padding:12px;border-radius:10px;background:var(--g100)}
.evline .ph{aspect-ratio:1/1;padding:8px;font-size:10px;background:linear-gradient(160deg,#D9F1F2,var(--aqua));color:#0B3D3F}
.evline b{display:block;font-size:15px;line-height:1.45;color:var(--black)}
.evline span{display:inline-block;margin-top:8px;font-size:13px;font-weight:700;color:var(--black)}
.note2{margin:12px 0 0;font-size:11px;color:var(--g500)}
.ch{padding:0 0 64px;background:#fff;border-top:10px solid var(--g100)}
.mq,.strip{display:flex;align-items:baseline;gap:12px;margin:0 0 32px;padding:18px 20px;background:#111;color:#fff}
.strip{margin-top:72px}
.mq b,.strip b{font-size:22px;font-weight:700;letter-spacing:-0.02em;color:#fff}
.mq span,.strip span{font-size:11px;font-weight:600;letter-spacing:.14em;color:rgba(255,255,255,.7)}
.strip em{margin-left:auto;font-style:normal;font-size:10px;font-weight:800;letter-spacing:.14em;padding:3px 7px;border:1px solid rgba(255,255,255,.7);border-radius:3px;color:#fff}
.strip.hot{background:var(--red)}
.strip.hot span{color:#fff}
.hd{padding:0 20px}
.wk{display:inline-flex;gap:6px;align-items:center;margin-top:16px;padding:6px 12px;border-radius:16px;background:var(--g100);font-size:12px;color:var(--g700)}
.wk b{font-size:10px;letter-spacing:.1em;color:var(--g500)}
.sub{display:flex;justify-content:space-between;align-items:baseline;margin:64px 20px 0;font-size:18px;font-weight:600;color:var(--black)}
.sub small{font-size:12px;font-weight:500;color:var(--g500)}
.mini-hd{padding:0 20px}
.mini-hd h4{margin:0;font-size:22px;line-height:1.4;font-weight:600;color:var(--black)}
.mini-hd p{margin:10px 0 0;font-size:15px;line-height:1.7;color:var(--g700)}
.mini-hd p em{font-style:normal;font-weight:600;color:var(--red)}
.tabs{display:flex;gap:6px;overflow-x:auto;padding:0 20px;margin:32px 0 20px;scrollbar-width:none}
.mini-hd + .tabs{margin-top:28px}
.sub + .tabs,.mhd + .tabs{margin-top:16px}
.tabs::-webkit-scrollbar{display:none}
.tab{flex:none;height:34px;padding:0 14px;border:0;border-radius:17px;background:var(--g100);font-size:13px;font-weight:500;color:var(--g700);cursor:pointer;white-space:nowrap}
.tab.on{background:#111;color:#fff}
.combo{margin:0 20px 20px;padding:14px 16px;border-radius:8px;background:var(--g100);font-size:13px;line-height:1.5;color:var(--g700)}
.combo b{margin-right:6px;color:var(--black)}
.slide{display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,auto);grid-auto-columns:42%;gap:32px 12px;overflow-x:auto;padding:0 20px;scrollbar-width:none;scroll-snap-type:x mandatory;scroll-padding:0 20px}
.slide.one{grid-template-rows:auto}
.slide::-webkit-scrollbar{display:none}
.slide .card{scroll-snap-align:start}
.mhd + .slide,.mhd + .pn .slide{margin-top:20px}
.card{position:relative;display:block}
.card .ph{aspect-ratio:1/1;border-radius:4px;padding:0}
.card .br{margin:12px 0 4px;font-size:13px;font-weight:700;color:var(--black)}
.card .nm{margin:0;min-height:39px;font-size:13px;line-height:1.5;color:var(--g700);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card .pr,.lrow .pr,.rank .pr{display:block;margin:4px 0 0;font-size:15px;font-weight:700;color:var(--black)}
.pr em{font-style:normal;color:var(--red);margin-right:4px}
.card del,.lrow del,.rank del{display:block;margin-top:8px;font-size:12px;color:var(--g500)}
.prm{display:block;margin-top:4px;font-size:12px;font-weight:600;color:var(--red)}
.mk{display:block;height:0}
.gem{position:absolute;top:6px;right:6px;width:30px;height:30px;border:0;background:none;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
.gem svg{width:24px;height:24px;fill:rgba(255,255,255,.75);stroke:#BDBDBD;stroke-width:1.2}
.gem.on svg{fill:#111;stroke:#111}
.looks{display:grid;grid-auto-flow:column;grid-auto-columns:84%;gap:12px;overflow-x:auto;padding:0 20px;margin-top:32px;scrollbar-width:none;scroll-snap-type:x mandatory;scroll-padding:0 20px}
.looks::-webkit-scrollbar{display:none}
.look{scroll-snap-align:start;min-width:0}
.look .bn{position:relative;aspect-ratio:4/5;border-radius:8px;flex-direction:column;align-items:flex-start;justify-content:flex-end;padding:18px;background:#D8D4CE;color:#fff}
.look .bn::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,.45));border-radius:8px}
.look .bn > *{position:relative}
.look .bn .lbl2{position:absolute;top:12px;left:12px;font-size:11px;color:rgba(0,0,0,.45)}
.look .bn b{font-size:12px;letter-spacing:.14em;color:#fff}
.look .bn strong{margin-top:4px;font-size:20px;font-weight:700;letter-spacing:-0.02em;color:#fff}
.look .bn span{margin-top:4px;font-size:13px;color:rgba(255,255,255,.9)}
.lrow{position:relative;display:grid;grid-template-columns:76px minmax(0,1fr) 30px;gap:14px;align-items:center;padding:12px 0;border-bottom:1px solid var(--g200)}
.lrow .ph{aspect-ratio:1/1;padding:0;border-radius:4px}
.lrow .br{margin:0;font-size:12px;font-weight:700;color:var(--black)}
.lrow .nm{margin:2px 0 0;font-size:12px;line-height:1.45;color:var(--g700);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.lrow .pr{margin:4px 0 0;font-size:13px}
.lrow .gem{position:static}
.dots{display:flex;justify-content:center;gap:6px;margin-top:20px}
.dots i{width:6px;height:6px;border-radius:3px;background:var(--g300);transition:width .2s}
.dots i.on{width:18px;background:#111}
.swatch{display:flex;gap:14px;align-items:center;margin:32px 20px 0;padding:16px;border-radius:10px;border:1px solid var(--g200)}
.swatch div{width:48px;height:48px;border-radius:50%;background:var(--aqua);flex:none}
.swatch p{margin:0;font-size:13px;line-height:1.5;color:var(--g700)}
.swatch p b{display:block;color:var(--black);font-size:12px;letter-spacing:.08em}
.wide{aspect-ratio:16/10;margin:12px 20px 0}
.dts{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 40px - 40px) / 4.5);gap:10px;overflow-x:auto;padding:0 20px;margin:24px 0 0;scrollbar-width:none}
.dts::-webkit-scrollbar{display:none}
.dt{aspect-ratio:1/1;border:0;border-radius:50%;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#E6E6E6;color:#9A9A9A;font-size:13px;font-weight:600;line-height:1.25;cursor:pointer;transition:box-shadow .15s}
.dt b{font-size:19px;font-weight:700;color:#9A9A9A}
.dt.today{background:linear-gradient(135deg,#3FA9F5 0%,var(--aqua) 100%);color:#fff}
.dt.today b{color:#fff}
.dt.sel{box-shadow:inset 0 0 0 2.5px #222}
.dt.today.sel{box-shadow:none}
.cdw{margin:28px 20px 0}
.cdw small{display:block;font-size:13px;font-weight:600;color:var(--g700)}
.cdn{margin-top:4px;font-size:44px;line-height:1.1;font-weight:700;letter-spacing:-0.01em;color:#111;font-variant-numeric:tabular-nums}
.cdn i{font-style:normal;font-size:30px;margin:0 2px;vertical-align:4px}
.dview{position:relative;margin:20px 20px 0}
.dnb{position:absolute;left:0;right:0;top:0;aspect-ratio:1/1;pointer-events:none;z-index:2}
.dnv{position:absolute;top:calc(50% - 20px);width:40px;height:40px;border:0;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 2px 10px rgba(0,0,0,.12);display:flex;align-items:center;justify-content:center;cursor:pointer;pointer-events:auto}
.dnv svg{width:18px;height:18px;stroke:#111;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dnv.prev{left:10px}.dnv.next{right:10px}
.dnv[disabled]{opacity:0;pointer-events:none}
.dcard{display:block;position:relative}
.dcard .ph{aspect-ratio:1/1;padding:0;border-radius:4px;align-items:center;justify-content:center}
.dcard .br{margin:14px 0 4px;font-size:13px;font-weight:700;color:var(--black)}
.dcard .nm{margin:0;font-size:14px;line-height:1.5;color:var(--g700)}
.dcard del{display:block;margin-top:8px;font-size:12px;color:var(--g500)}
.dcard .dp{margin:2px 0 0;font-size:17px;font-weight:700;color:var(--black)}
.dcard .dp em{font-style:normal;color:var(--red);margin-right:6px}
.dpn .gem{top:8px;right:8px}
.dpn{position:relative}
.cur-hd{margin:40px 20px 0;text-align:center}
.cur-hd b{display:block;font-size:18px;font-weight:600;color:var(--black)}
.cur-hd span{display:block;margin-top:6px;font-size:13px;color:var(--g500)}
.cur{display:grid;grid-auto-flow:column;grid-auto-columns:64cqw;gap:12px;overflow-x:auto;padding:0 18cqw;margin-top:20px;scrollbar-width:none;scroll-snap-type:x mandatory}
.cur::-webkit-scrollbar{display:none}
.cur a{scroll-snap-align:center;min-width:0}
.cur .ph{aspect-ratio:4/5;padding:0;border-radius:6px}
.cur p,.cur small{word-break:keep-all}
.cur p{margin:12px 0 0;font-size:15px;line-height:1.4;font-weight:700;color:var(--black);text-align:center}
.cur small{display:block;margin-top:4px;font-size:12px;line-height:1.5;color:var(--g500);text-align:center}
.icons{display:flex;justify-content:space-between;margin:32px 20px 0}
.icons a{width:30%;text-align:center;font-size:12px;line-height:1.5;color:var(--g700)}
.icons .ph{aspect-ratio:1/1;border-radius:50%;margin-bottom:10px;padding:0;justify-content:center;align-items:center}
.icons a b{display:block;font-size:14px;font-weight:600;color:var(--black)}
.btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:28px 20px 0}
.btns a{display:flex;align-items:center;justify-content:center;height:52px;border-radius:8px;font-size:14px;font-weight:600;background:#111;color:#fff}
.btns a.line{background:#fff;color:#111;border:1px solid #111}
.rest{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 12px;padding:0 20px}
.rest .ph{aspect-ratio:1/1;padding:0}
.rest .tag{display:inline-block;margin-top:12px;padding:3px 7px;border-radius:4px;font-size:11px;font-weight:700;background:var(--g100);color:var(--g700)}
.rest .tag.w{background:#111;color:#fff}
.rest p{margin:6px 0 0;font-size:14px;font-weight:600;color:var(--black)}
.rest small{display:block;margin-top:2px;font-size:12px;color:var(--g500)}
.src{margin:20px 20px 0;font-size:11px;line-height:1.6;color:var(--g500)}
.live{display:grid;grid-template-columns:120px minmax(0,1fr);gap:16px;align-items:center;margin:64px 20px 0;padding:14px;border-radius:14px;background:var(--g100);color:var(--black)}
.live + .live{margin-top:12px}
.live .ph{aspect-ratio:3/4}
.live .onair{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;color:var(--red);letter-spacing:.08em}
.live .onair::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--red)}
.live .lt{margin:6px 0 0;font-size:15px;font-weight:700;line-height:1.45}
.live .ls{margin:6px 0 0;font-size:12px;color:var(--g500)}
.live .lb{display:inline-block;margin-top:10px;font-size:12px;font-weight:700}
.rank{padding:0 20px}
.rank a{display:grid;grid-template-columns:26px 76px minmax(0,1fr);gap:14px;align-items:center;padding:14px 0;border-bottom:1px solid var(--g200)}
.rank a:first-child{border-top:1px solid var(--g200)}
.rank .n{font-size:20px;font-weight:700;color:var(--black)}
.rank .ph{aspect-ratio:1/1;padding:0}
.rank .k{margin:0 0 3px;font-size:12px;font-weight:700;color:var(--black)}
.rank .t{margin:0;font-size:13px;line-height:1.4;color:var(--g700)}
.rank .pr{margin:3px 0 0;font-size:13px}
.ptag{display:block;margin:32px 20px 0;font-size:12px;font-weight:600;letter-spacing:.12em;color:var(--g500)}
.pick{display:grid;grid-template-columns:1.25fr 1fr;grid-template-rows:1fr 1fr;gap:8px;margin:16px 20px 0}
.pick a:first-child{grid-row:span 2}
.pick .ph{position:relative;height:100%;min-height:146px;padding:0;background:#fff;border:1px solid var(--g200)}
.pick .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pick .cap{position:absolute;left:0;right:0;bottom:0;padding:10px 12px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.95) 40%);font-size:11px;line-height:1.4;color:var(--g700);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.pick a:first-child .ph{min-height:300px}
.pick .cap b{display:block;font-size:11px;color:var(--black)}
.outro{padding:56px 24px 72px;text-align:center;background:#fff;border-top:10px solid var(--g100)}
.outro .lockup img{height:40px}
.outro .lockup span{font-size:53px}
.outro .lockup b.hh{font-size:44px}
.outro p{margin:20px 0 0;font-size:15px;line-height:1.7;color:var(--g700)}
.outro .notice{margin-top:28px;font-size:11px;color:var(--g500)}
.totop{position:fixed;bottom:20px;z-index:40;width:48px;height:48px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.14);display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .2s}
.totop.show{opacity:1;pointer-events:auto}
.totop svg{width:22px;height:22px;stroke:#111;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.cpt{position:fixed;left:50%;bottom:84px;z-index:60;transform:translate(-50%,10px);max-width:440px;width:calc(100% - 40px);padding:13px 16px;border-radius:8px;background:rgba(17,17,17,.92);color:#fff;font-size:13px;line-height:1.5;text-align:center;opacity:0;pointer-events:none;transition:all .2s}
.cpt.show{opacity:1;transform:translate(-50%,0)}
.mhd{margin:64px 20px 0}
.mhd b{display:block;font-size:18px;font-weight:600;color:var(--black)}
.mhd span{display:block;margin-top:6px;font-size:13px;line-height:1.5;color:var(--g500)}
.bslide{display:grid;grid-auto-flow:column;grid-auto-columns:82%;gap:12px;overflow-x:auto;padding:0 20px;margin-top:20px;scrollbar-width:none;scroll-snap-type:x mandatory;scroll-padding:0 20px}
.bslide::-webkit-scrollbar{display:none}
.bslide a{scroll-snap-align:start;min-width:0}
.bslide .ph{aspect-ratio:4/3;border-radius:6px}
.bslide p{margin:12px 0 0;font-size:15px;font-weight:600;color:var(--black)}
.bslide small{display:block;margin-top:4px;font-size:13px;font-weight:600;color:var(--red)}
.kbn{display:block;margin:32px 20px 0}
.kbn .ph{aspect-ratio:2/1;border-radius:6px}
.kbn p{margin:12px 0 0;font-size:15px;font-weight:600;color:var(--black)}
.kbn small{display:block;margin-top:4px;font-size:13px;color:var(--g500)}
.vbn{display:block;margin:20px 20px 0}
.vbn .ph{aspect-ratio:16/9;padding:0;border-radius:6px}
.vbtn{display:flex;align-items:center;justify-content:center;height:52px;margin:16px 20px 0;border:1px solid #111;border-radius:8px;background:#fff;font-size:15px;font-weight:600;color:#111}
.drag{cursor:grab}
.drag.dragging{cursor:grabbing;scroll-snap-type:none}
.drag.dragging *{pointer-events:none}
`;
const GEM='<svg viewBox="0 0 24 24"><path d="M12 2.5c.7 5.2 4.3 8.8 9.5 9.5-5.2.7-8.8 4.3-9.5 9.5-.7-5.2-4.3-8.8-9.5-9.5 5.2-.7 8.8-4.3 9.5-9.5z"/></svg>';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nlb=s=>esc(s).replace(/\n/g,'<br>');
const emb=s=>nlb(s).replace(/\*(.+?)\*/g,'<em>$1</em>');
const L=v=>Array.isArray(v)?v.map(x=>String(x).trim()).filter(Boolean):String(v||'').split('\n').map(s=>s.trim()).filter(Boolean);
const SP=s=>String(s||'').split('|').map(x=>x.trim());
const won=n=>{const v=Number(String(n).replace(/[^0-9.]/g,''));return v?v.toLocaleString('ko-KR')+'원':''};
/* 쉼표나 '원'이 섞여 저장된 금액도 읽음 */
/* 숫자 하나로만 적은 값 → 숫자 · '39,000~45,000'처럼 설명이 섞인 글은 0 (화면에는 글 그대로) */
const numP=v=>{const s=String(v==null?'':v).replace(/[,\s원₩]/g,'');return /^\d+(\.\d+)?$/.test(s)?Number(s):0};
const okUrl=u=>/^https:\/\/[^\s"'<>]+$/.test(String(u||'').trim());
const pcode=c=>{const k=String(c||'').trim().toUpperCase();return /^[0-9A-Z]{10}$/.test(k)?k:''};
const imgU=c=>{const k=pcode(c);return k?`https://image.thehyundai.com/${k[8]}/${k[7]}/${k[6]}/${k.slice(4,6)}/${k.slice(2,4)}/${k}_0.jpg?RS=500&SF=webp&AO=1`:''};
const prodU=c=>{const k=pcode(c);return k?'https://hi.thehyundai.com/product/'+k:''};

function cpBuild(c,mods,rows,o){
  const I=!!o.img,ms=[...mods].sort((a,b)=>(a.ord||0)-(b.ord||0)),SM=o.samp||{};
  const P=m=>m.props||{};
  const lnk=u=>okUrl(u)?`href="${esc(u.trim())}" target="_blank" rel="noopener"`:'href="#"';
  const im=(src,lbl)=>I&&okUrl(src)?`<img src="${esc(src)}" alt="" loading="lazy" data-fb="1">`:esc(lbl||'');
  const logo=I?'<img src="https://image.thehyundai.com/images/logo_hihi.svg" alt="">':'<b class="hh">HiHi</b>';
  const byCode={};Object.values(SM).forEach(mm=>Object.values(mm).forEach(arr=>arr.forEach(a=>{byCode[a[6]]=a})));
  const fromS=a=>({b:a[0],n:a[1],p:a[2],o:a[3],r:a[4],ip:a[5],code:a[6],pm:''});
  const fromR=r=>{const f=r.f||{},a=byCode[pcode(f.code)];return {b:f.brand||(a&&a[0])||'',n:f.name||(a&&a[1])||'',p:a?a[2]:0,o:a?a[3]:0,r:a?a[4]:0,ip:a?a[5]:'',code:f.code||'',pm:f.promo||'',f}};
  const RW=(m,t)=>rows.filter(r=>r.mod===m.id&&(t==null||r.tab===t)&&r.f&&(r.f.code||r.f.name)).sort((a,b)=>(a.at||0)-(b.at||0));
  const items=(m,t)=>{const xs=RW(m,t);return xs.length?xs.map(fromR):((SM[m.id]||{})[t]||[]).map(fromS)};
  const iu=x=>x.ip?'https://image.thehyundai.com'+x.ip+'?RS=500&SF=webp&AO=1':imgU(x.code);
  const pu=x=>prodU(x.code);
  const pr=x=>(x.p?(x.r>0?`<del>${won(x.o)}</del>`:'')+`<span class="pr">${x.r>0?`<em>${x.r}%</em>`:''}${won(x.p)}</span>`:'')+(x.pm?`<span class="prm">${esc(x.pm)}</span>`:'');
  const card=x=>`<div class="card"><a ${lnk(pu(x))}><div class="ph">${im(iu(x))}</div><p class="br">${esc(x.b)}</p><p class="nm">${esc(x.n)}</p>${pr(x)}</a><button type="button" class="gem" aria-label="젬하기">${GEM}</button></div>`;
  const empty=n=>Array.from({length:n},()=>'<div class="card"><div class="ph">상품 취합 전</div><p class="br">브랜드명</p><p class="nm">상품명</p></div>').join('');
  const tabRow=(m,names)=>names.length>1?`<div class="tabs drag" data-tabs="${esc(m.id)}">${names.map((n,i)=>`<button type="button" class="tab${i?'':' on'}">${esc(n)}</button>`).join('')}</div>`:'';
  const pn=(m,i,html)=>`<div class="pn" data-pn="${esc(m.id)}"${i?' hidden':''}>${html}</div>`;
  const hd=m=>{const h=m.head||{},t=h.title||'',d=h.desc||'';switch(h.type){
    case 'chapter':return `<div class="mq"><b>${esc(h.time)}</b><span>${esc(h.label)}</span></div><div class="hd"><h3>${nlb(t)}</h3>${d?`<p class="desc">${nlb(d)}</p>`:''}${h.wk?`<span class="wk"><b>WEEKEND</b>${esc(h.wk)}</span>`:''}</div>`;
    case 'strip':return `<div class="strip${h.hot?' hot':''}"><b>${esc(h.time)}</b><span>${esc(h.label)}</span>${h.em?`<em>${esc(h.em)}</em>`:''}</div><div class="mini-hd"><h4>${nlb(t)}</h4>${d?`<p>${emb(d)}</p>`:''}</div>`;
    case 'sub':return `<p class="sub">${esc(t)}${d?`<small>${esc(d)}</small>`:''}</p>`;
    case 'mhd':return `<div class="mhd"><b>${esc(t)}</b>${d?`<span>${nlb(d)}</span>`:''}</div>`;
    case 'center':return `<div class="cur-hd"><b>${esc(t)}</b>${d?`<span>${nlb(d)}</span>`:''}</div>`;
    default:return '';}};
  const lrow=x=>x?`<div class="lrow"><a ${lnk(pu(x))}><div class="ph">${im(iu(x))}</div></a><a ${lnk(pu(x))}><p class="br">${esc(x.b)}</p><p class="nm">${esc(x.n)}</p>${pr(x)}</a><button type="button" class="gem" aria-label="젬하기">${GEM}</button></div>`:'<div class="lrow"><div class="ph">상품</div><div><p class="br">브랜드명</p><p class="nm">상품 취합 전</p></div><span></span></div>';
  const K={
    head:()=>'',
    kv:m=>{const p=P(m);return `<section class="kv"><span class="eyebrow">${esc(p.eyebrow)}</span><h1 class="lockup" aria-label="${esc(c.name)}">${logo}<span>${esc(p.word)}</span></h1><p class="kvd">${esc(p.period)}</p></section><section class="intro"><h2>${nlb(p.title)}</h2><p>${nlb(p.desc)}</p></section>`},
    benefit:m=>{const p=P(m),h=m.head||{},n=L(p.notes);return `<section class="blk"><span class="eye">${esc(p.eye)}</span><h3>${nlb(h.title)}</h3><p class="desc">${nlb(h.desc)}</p>${L(p.bars).map((l,i)=>{const[a,b]=SP(l);return `<div class="bbar ${i?'pt':'card7'}">${esc(a)}${b?`<i>${esc(b)}</i>`:''}</div>`}).join('')}${n.length?`<div class="must"><b>꼭 읽어주세요!</b><ul>${n.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}</section>`},
    event:m=>{const p=P(m),h=m.head||{},go=okUrl(p.link)?lnk(p.link):'href="#" data-go="이벤트 페이지로 이동해요"';
      const blocks=String(p.acc||'').split(/\n\s*\n/).map(b=>L(b)).filter(b=>b.length);
      return `<section class="blk ev"><span class="eye">${esc(p.eye)}</span><h3>${nlb(h.title)}</h3><p class="desc">${nlb(h.desc)}</p><a class="evbn" ${go}><div class="ph"><i>영상 · GIF 배너</i><b>${nlb(p.bn)}</b></div></a>${L(p.prize).length?`<div class="prize">${L(p.prize).map(l=>{const[a,b]=SP(l);return `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`}).join('')}</div>`:''}${blocks.length?`<div class="accd">${blocks.map((b,i)=>{const tg=i?'ul':'ol';return `<details${i?'':' open'}><summary>${esc(b[0])}</summary><${tg}>${b.slice(1).map(x=>`<li>${esc(x)}</li>`).join('')}</${tg}></details>`}).join('')}</div>`:''}<a class="evbtn" ${go}>${esc(p.btn||'참여하러 가기')}</a></section>`},
    eventline:m=>{const p=P(m),h=m.head||{},go=okUrl(p.link)?lnk(p.link):'href="#" data-go="이벤트 페이지로 이동해요"';return `<section class="blk ev"><span class="eye">${esc(p.eye)}</span><h3>${nlb(h.title)}</h3><p class="desc">${nlb(h.desc)}</p><a class="evline" ${go}><div class="ph">이벤트 배너 이미지</div><div><b>${nlb(p.line)}</b><span>${esc(p.btn||'참여하러 가기')} ›</span></div></a>${p.note?`<p class="note2">${esc(p.note)}</p>`:''}</section>`},
    outro:m=>{const p=P(m);return `<section class="outro"><h2 class="lockup" aria-label="${esc(c.name)}">${logo}<span>${esc(p.word)}</span></h2><p>${nlb(p.lines)}</p><p class="notice">${esc(p.notice)}</p></section>`},
    tabs:m=>{const p=P(m),T=m.tabs||[];let s='';
      if(p.swatch){const[a,b,col]=SP(p.swatch);s+=`<div class="swatch"><div${/^#[0-9a-f]{3,8}$/i.test(col||'')?` style="background:${col}"`:''}></div><p><b>${esc(a)}</b>${esc(b)}</p></div>`}
      if(p.wide)s+=`<div class="ph wide">${esc(p.wide)}</div>`;
      s+=tabRow(m,T.map(t=>t.n));
      s+=T.map((t,i)=>{const xs=items(m,t.n);return pn(m,i,`${t.note?`<p class="combo"><b>${esc(t.n)}</b>${esc(t.note)}</p>`:''}<div class="slide drag">${xs.length?xs.map(card).join(''):empty(4)}</div>`)}).join('');return s},
    grid:m=>{const xs=(m.tabs&&m.tabs.length?m.tabs:[{n:null}]).flatMap(t=>items(m,t.n));return `<div class="slide drag">${xs.length?xs.map(card).join(''):empty(6)}</div>`},
    look:m=>{const T=(m.tabs||[]).filter(t=>!/추가/.test(t.n));return `<div class="looks drag">${T.map(t=>{const xs=items(m,t.n).slice(0,3),b=(xs[0]&&xs[0].b)||'브랜드';return `<div class="look"><a href="#" data-go="${esc(b)} 브랜드관으로 이동해요"><div class="ph bn"><span class="lbl2">${esc(b)} 화보 이미지</span><b>${esc(t.n)}</b><strong>${esc(b)}</strong><span>${esc(t.note||'')}</span></div></a>${[0,1,2].map(i=>lrow(xs[i])).join('')}</div>`}).join('')}</div><div class="dots">${T.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>`},
    rank:m=>{const p=P(m),T=m.tabs||[];return tabRow(m,T.map(t=>t.n))+T.map((t,i)=>{const xs=items(m,t.n).slice(0,m.max||5);return pn(m,i,`<div class="rank">${xs.length?xs.map((x,j)=>`<a ${lnk(pu(x))}><span class="n">${j+1}</span><div class="ph">${im(iu(x))}</div><div><p class="k">${esc(x.b)}</p><p class="t">${esc(x.n)}</p>${pr(x)}</div></a>`).join(''):'<a href="#"><span class="n">1</span><div class="ph"></div><div><p class="k">브랜드명</p><p class="t">상품 취합 전</p></div></a>'}</div>`)}).join('')+(p.src?`<p class="src">${esc(p.src)}</p>`:'')},
    pick:m=>{const p=P(m),T=(m.tabs||[]).slice(0,3);return `<span class="ptag">${esc(p.tag||'PICK')}</span><div class="pick">${T.map(t=>{const x=items(m,t.n)[0];return x?`<a ${lnk(pu(x))}><div class="ph">${im(iu(x))}<span class="cap"><b>${esc(x.b)}</b>${esc(x.n)}</span></div></a>`:`<a href="#"><div class="ph"><span class="cap"><b>${esc(t.n)}</b>대표 상품 취합 전</span></div></a>`}).join('')}</div>`},
    bslide:m=>{const xs=rows.filter(r=>r.mod===m.id&&r.f&&r.f.title).sort((a,b)=>(a.at||0)-(b.at||0));const one=(t,b,cid)=>`<a ${lnk(/^\d+$/.test(String(cid||'').trim())?'https://hi.thehyundai.com/contents/'+String(cid).trim():'')}><div class="ph">${esc(t)} 대표 이미지</div><p>${esc(t)}</p><small>${esc(b)}</small></a>`;return `<div class="bslide drag">${xs.length?xs.map(r=>one(r.f.title,r.f.body,r.f.cid)).join(''):(m.tabs||[{n:'브랜드'}]).map(t=>one(t.n+' 기획전','혜택 취합 전')).join('')}</div>`},
    banner:m=>{const p=P(m),xs=rows.filter(r=>r.mod===m.id&&r.f&&r.f.title);const one=f=>`<a class="kbn" ${lnk(/^\d+$/.test(String(f.cid||'').trim())?'https://hi.thehyundai.com/contents/'+String(f.cid).trim():'')}><div class="ph">${esc(p.ph||'기획전 이미지 (가로형)')}</div><p>${esc(f.title||'[기획전명]')}</p><small>${esc(f.body||'[혜택 문구]')}</small></a>`;return xs.length?xs.map(r=>one(r.f||{})).join(''):one({})},
    deal:m=>{const T=m.tabs||[];
      const pick=t=>{const xs=RW(m,t.n).sort((x,y)=>String((x.f||{}).rank||'9').localeCompare(String((y.f||{}).rank||'9')));if(xs.length){const r=xs[0],f=r.f||{},x=fromR(r),tx=[f.deal,f.price].find(v=>String(v||'').trim())||'',a=numP(f.price)||x.o||x.p,b=numP(f.deal)||x.p;return {...x,dp:a,dd:b,tx:numP(tx)?'':tx}}const s=((SM[m.id]||{})[t.n]||[])[0];return s?{...fromS(s),dp:s[3],dd:s[2]}:null};
      const dc=(x,t)=>{if(!x)return `<div class="dcard"><div class="ph">${esc(t.hint||'')} 상품 취합 전</div><p class="br">브랜드명</p><p class="nm">상품명</p></div>`;const a=x.dp||0,b=x.dd||0,rt=!x.tx&&a&&b&&b<a?Math.round((1-b/a)*100):0;return `<a class="dcard" ${lnk(pu(x))}><div class="ph">${im(iu(x))}</div><p class="br">${esc(x.b)}</p><p class="nm">${esc(x.n)}</p>${rt?`<del>${won(a)}</del>`:''}<p class="dp">${rt?`<em>${rt}%</em>`:''}${x.tx?esc(x.tx):won(b||a)}</p></a><button type="button" class="gem" aria-label="젬하기">${GEM}</button>`};
      const day=i=>{const d=new Date(...String(c.open||'2000-01-01').split('-').map((v,j)=>j===1?v-1:+v));d.setDate(d.getDate()+i);return [d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),'일월화수목금토'[d.getDay()]]};
      return `<div class="dts drag" data-dts="${esc(m.id)}">${T.map((t,i)=>{const[dt,w]=day(i);return `<button type="button" class="dt${i?'':' sel'}" data-date="${dt}" data-w="${w}"><b>${esc(String(t.n).split(' ')[0])}</b><span>12:00</span></button>`}).join('')}</div><div class="cdw"><small>오늘의 딜 종료까지</small><div class="cdn" data-cd>00<i>:</i>00<i>:</i>00</div></div><div class="dview" data-dv="${esc(m.id)}"><div class="dnb"><button type="button" class="dnv prev" aria-label="이전 날짜" disabled><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><button type="button" class="dnv next" aria-label="다음 날짜"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button></div>${T.map((t,i)=>`<div class="dpn"${i?' hidden':''}>${dc(pick(t),t)}</div>`).join('')}</div>`},
    live:m=>{const p=P(m),xs=rows.filter(r=>r.mod===m.id&&r.f&&(r.f.copy||r.f.brand));const one=f=>`<a class="live" ${okUrl(f.url)?lnk(f.url):'href="#" data-go="라이브 방송 페이지로 이동해요"'}><div class="ph">라이브 방송 이미지</div><div><span class="onair">LIVE</span><p class="lt">${nlb(f.copy||p.ph||'방송 중에만 열리는 혜택까지')}</p><p class="ls">${esc([f.when,f.brand].filter(Boolean).join(' · ')||'[방송 일시 · 방송명]')}</p><span class="lb">LIVE 보러 가기 ›</span></div></a>`;return xs.length?xs.map(r=>one(r.f||{})).join(''):one({})},
    curation:m=>{const p=P(m),it=L(p.items).map(SP),mo=SP(p.more),bt=SP(p.btn);return `<div class="cur drag">${it.map(([t,s,img,u])=>`<a ${lnk(u)}><div class="ph">${im(img,'콘텐츠 이미지')}</div><p>${esc(t)}</p><small>${esc(s)}</small></a>`).join('')}</div>${mo[0]?`<a class="kbn" ${lnk(mo[3])}><div class="ph" style="padding:0">${im(mo[2],'콘텐츠 배너')}</div><p>${esc(mo[0])}</p><small>${esc(mo[1])}</small></a>`:''}${bt[0]?`<a class="vbtn" ${lnk(bt[1])}>${esc(bt[0])}</a>`:''}`},
    video:m=>{const p=P(m);return `<a class="vbn" ${lnk(p.url)}><div class="ph">${im(p.thumb,'영상 썸네일')}</div></a><a class="vbtn" ${lnk(p.url)}>${esc(p.btn||'영상 보러 가기')}</a>`},
    reserve:m=>{const p=P(m),ic=L(p.icons).map(SP),bt=SP(p.btns),W={};L(p.wait).forEach(l=>{const k=l.indexOf(':');if(k<0)return;const st=l.slice(0,k).trim();(W[st]=W[st]||[]).push(SP(l.slice(k+1)))});const ks=Object.keys(W),fake={id:m.id+'w'};
      return `<div class="icons">${ic.map(([n,s,img,u])=>`<a ${lnk(u)}><div class="ph">${im(img)}</div><b>${esc(n)}</b>${esc(s)}</a>`).join('')}</div><div class="btns"><a ${lnk(bt[0])}>예약하기</a><a class="line" ${lnk(bt[1])}>웨이팅 등록하기</a></div>${p.subt?`<p class="sub">${esc(p.subt)}</p>`:''}${tabRow(fake,ks)}${ks.map((k,i)=>pn(fake,i,`<div class="rest">${W[k].map(([g,n,img,u])=>`<a ${lnk(u)}><div class="ph">${im(img)}</div><span class="tag${g==='웨이팅'?' w':''}">${esc(g)}</span><p>${esc(n)}</p><small>${g==='웨이팅'?'바로 웨이팅 ›':'바로 예약 ›'}</small></a>`).join('')}</div>`)).join('')}${p.src?`<p class="src">${esc(p.src)}</p>`:''}`},
  };
  let out='<header class="apphd"><button type="button" data-go="이전 화면으로 이동해요" aria-label="뒤로"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><span class="sp"></span><button type="button" data-go="더현대Hi 홈으로 이동해요" aria-label="홈"><svg viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/></svg></button><button type="button" data-go="공유하기" aria-label="공유"><svg viewBox="0 0 24 24"><path d="M12 15V4M8 8l4-4 4 4M5 12v8h14v-8"/></svg></button></header>',open=false;
  const close=()=>{if(open){out+='</section>';open=false}};
  const mk=m=>o.mark?`<span class="mk" data-m="${esc(m.id)}"></span>`:'';
  for(const m of ms){const k=m.kind,h=m.head||{};
    if(['kv','benefit','event','eventline','outro'].includes(k)){close();out+=mk(m)+K[k](m);continue}
    if(h.type==='chapter'||!open){close();out+='<section class="ch">';open=true}
    out+=mk(m)+hd(m)+(K[k]?K[k](m):'');}
  close();
  return '<main class="cp">'+out+'</main><button type="button" class="totop" aria-label="맨 위로"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button><div class="cpt" role="status"></div>';
}

/* 페이지 동작 : 미리보기(shadow root)와 내보낸 HTML(document)에서 같이 씀 · 바깥 변수를 쓰지 않음 */
function cpRT(root,o){
  o=o||{};
  var qa=function(s,r){return Array.prototype.slice.call((r||root).querySelectorAll(s))};
  var tEl=root.querySelector('.cpt'),tt,iv;
  function toast(m){if(!tEl)return;tEl.textContent=m;tEl.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){tEl.classList.remove('show')},2000)}
  function selDeal(box,i){var dts=qa('.dt',box);i=Math.max(0,Math.min(dts.length-1,i));dts.forEach(function(d,j){d.classList.toggle('sel',j===i)});box.setAttribute('data-sel',i);
    var dv=root.querySelector('[data-dv="'+box.getAttribute('data-dts')+'"]');if(dv){qa('.dpn',dv).forEach(function(p,j){p.hidden=j!==i});var pv=dv.querySelector('.prev'),nx=dv.querySelector('.next');if(pv)pv.disabled=i===0;if(nx)nx.disabled=i===dts.length-1}
    var b=dts[i];if(b&&box.scrollTo)box.scrollTo({left:b.offsetLeft-box.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}
  root.addEventListener('click',function(e){
    var t=e.target.closest('.tab');
    if(t&&t.parentNode.getAttribute('data-tabs')){var id=t.parentNode.getAttribute('data-tabs'),ts=qa('.tab',t.parentNode),i=ts.indexOf(t);ts.forEach(function(x){x.classList.toggle('on',x===t)});qa('[data-pn="'+id+'"]').forEach(function(p,j){p.hidden=j!==i;var s=p.querySelector('.slide');if(s)s.scrollLeft=0});return}
    var g=e.target.closest('.gem');if(g){e.preventDefault();g.classList.toggle('on');toast(g.classList.contains('on')?'젬에 담았어요':'젬에서 뺐어요');return}
    var d=e.target.closest('.dt');if(d){selDeal(d.parentNode,qa('.dt',d.parentNode).indexOf(d));return}
    var n=e.target.closest('.dnv');if(n){var dv=n.closest('[data-dv]'),box=root.querySelector('[data-dts="'+dv.getAttribute('data-dv')+'"]');selDeal(box,(+box.getAttribute('data-sel')||0)+(n.classList.contains('next')?1:-1));return}
    var tp=e.target.closest('.totop');if(tp){window.scrollTo({top:0,behavior:'smooth'});return}
    var a=e.target.closest('[data-go]');if(a){e.preventDefault();toast(a.getAttribute('data-go'));return}
    var h=e.target.closest('a');if(h&&(o.preview||h.getAttribute('href')==='#')){e.preventDefault();if(o.preview&&h.getAttribute('href')!=='#')toast('미리보기에서는 링크가 열리지 않아요')}
  });
  root.addEventListener('error',function(e){var t=e.target;if(!t||t.tagName!=='IMG')return;if(t.getAttribute('data-fb')==='1'){t.setAttribute('data-fb','2');t.src=t.src.replace('_0.jpg','_0.png')}else{t.style.display='none'}},true);
  qa('.looks').forEach(function(l){l.addEventListener('scroll',function(){var f=l.querySelector('.look');if(!f)return;var i=Math.round(l.scrollLeft/(f.offsetWidth+12)),ds=l.nextElementSibling;if(ds&&ds.classList.contains('dots'))qa('i',ds).forEach(function(x,j){x.classList.toggle('on',j===i)})},{passive:true})});
  var now=new Date(),td=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
  qa('[data-dts]').forEach(function(box){var dts=qa('.dt',box),k=0;dts.forEach(function(d,j){if(d.getAttribute('data-date')===td){d.classList.add('today');var s=d.querySelector('span');if(s)s.textContent=d.getAttribute('data-w')+'요일';k=j}});selDeal(box,k)});
  function tick(){var n=new Date(),t=new Date(n);t.setHours(24,0,0,0);var s=Math.max(0,Math.floor((t-n)/1000)),f=function(v){return(v<10?'0':'')+v};qa('[data-cd]').forEach(function(el){el.innerHTML=[f(Math.floor(s/3600)),f(Math.floor(s%3600/60)),f(s%60)].join('<i>:</i>')})}
  tick();iv=setInterval(tick,1000);
  if(!o.preview){
    var tb=root.querySelector('.totop'),pg=root.querySelector('.cp');
    function place(){if(tb&&pg)tb.style.left=(pg.getBoundingClientRect().right-64)+'px'}
    window.addEventListener('resize',place);place();
    window.addEventListener('scroll',function(){if(tb)tb.classList.toggle('show',window.scrollY>600)},{passive:true});
    qa('.drag').forEach(function(el){var down=false,moved=false,sx=0,sl=0;
      el.addEventListener('mousedown',function(e){down=true;moved=false;sx=e.pageX;sl=el.scrollLeft});
      window.addEventListener('mousemove',function(e){if(!down)return;var dx=e.pageX-sx;if(!moved&&Math.abs(dx)>5){moved=true;el.classList.add('dragging')}if(moved){el.scrollLeft=sl-dx;e.preventDefault()}});
      window.addEventListener('mouseup',function(){if(!down)return;down=false;if(moved){el.classList.remove('dragging');el._d=true;setTimeout(function(){el._d=false},50)}});
      el.addEventListener('click',function(ev){if(el._d){ev.stopPropagation();ev.preventDefault()}},true);
      el.addEventListener('dragstart',function(e){e.preventDefault()})});
  }
  return function(){clearInterval(iv);clearTimeout(tt)};
}

function cpDoc(c,mods,rows,samp){
  const H='<'+'head>',HE='</'+'head>',SC='<'+'script>',SE='</'+'script>';
  return '<!doctype html>\n<html lang="ko">\n'+H+'\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>'+esc(c.name)+' | 더현대Hi</title>\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/federo@5/index.css">\n<style>\nhtml,body{margin:0;background:#EFEFEF}'+CP_CSS+'.cp{min-height:100vh}\n</style>\n'+HE+'\n<body>\n'+cpBuild(c,mods,rows,{img:true,samp:samp})+'\n'+SC+'\n('+cpRT.toString()+')(document,{});\n'+SE+'\n</body>\n</html>\n';
}

/* 모듈 레퍼런스 문서 (HiHi2027_모듈레퍼런스 형식) */
function refDoc(c,mods,KN){
  const H='<'+'head>',HE='</'+'head>';
  const ms=[...mods].sort((a,b)=>(a.ord||0)-(b.ord||0)).filter(m=>m.code||(m.ref&&m.ref.t));
  const d=new Date(),dl=(d.getMonth()+1)+'.'+d.getDate();
  const where=m=>{const h=m.head||{};return [h.time,m.name].filter(Boolean).join(' ')};
  const row=m=>`<tr><td>${esc(where(m))}</td><td><code>${esc(m.code||'코드 확인 필요')}</code> ${esc((KN[m.kind]||{}).n||'')}</td><td>${esc((m.ref&&m.ref.t)||'')}</td></tr>`;
  const card=m=>{const r=m.ref||{},im=L(r.imgs).filter(okUrl);return `<div class="ref"><div class="rh"><b>${esc(m.code||'코드 확인 필요')}</b> · ${esc((KN[m.kind]||{}).n||'')}<br>적용 : ${esc(where(m))}${r.t?'<span class="used">실사용</span>':''}</div>${r.t?`<div class="mt"><b>${esc(r.t)}</b>${okUrl(r.url)?`<span><a href="${esc(r.url)}" target="_blank">${esc(r.url)}</a></span>`:''}</div>`:''}${im.length?`<div class="row">${im.map(u=>`<div class="img"><img src="${esc(u)}" alt=""></div>`).join('')}</div>`:''}<div class="pad"></div></div>`};
  return '<!DOCTYPE html>\n<html lang="ko">\n'+H+'\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+esc(c.name)+' 모듈 레퍼런스</title>\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">\n<style>body{margin:0;background:#f3f4f5;font-family:Pretendard,-apple-system,sans-serif;color:#222;letter-spacing:-.25px}.wrap{max-width:1080px;margin:0 auto;padding:40px 24px 80px}h1{margin:0;font-size:26px}header p{margin:8px 0 0;font-size:14px;color:#555}.box{margin-top:24px;padding:24px 28px;border-radius:14px;background:#fff}.box h2{margin:0 0 14px;font-size:17px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{padding:10px 8px;border-bottom:1px solid #ececec;text-align:left;vertical-align:top;line-height:1.6}th{color:#8c8c8c;font-size:12px}code{padding:1px 6px;border-radius:4px;background:#f6f6f6;font-size:12px;font-family:inherit;font-weight:600}.refs{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px;margin-top:16px}.ref{border:1px solid #ececec;border-radius:12px;overflow:hidden;background:#fff}.rh{padding:12px 14px;background:#f6f6f6;font-size:12px;line-height:1.6}.rh b{font-size:13px}.used{display:inline-block;margin-left:4px;padding:1px 6px;border-radius:4px;background:#111;color:#fff;font-size:10px}.mt{padding:16px 16px 0}.mt b{display:block;font-size:15px}.mt span{display:block;margin-top:3px;font-size:11.5px;color:#8c8c8c;overflow-wrap:anywhere}.mt a{color:inherit}.row{display:grid;grid-auto-flow:column;grid-auto-columns:80%;gap:8px;overflow-x:auto;padding:12px 16px 0}.img{aspect-ratio:4/3;border-radius:6px;background:#ececec;overflow:hidden}.img img{width:100%;height:100%;object-fit:cover}.pad{height:20px}</style>\n'+HE+'\n<body>\n<div class="wrap">\n<header><h1>'+esc(c.name)+' 모듈 레퍼런스</h1><p>더현대Hi 운영 기획전 실사용 모듈 · '+dl+' 기준</p></header>\n<div class="box"><h2>□ 적용 모듈 목록</h2><table><tr><th style="width:190px">적용 위치</th><th style="width:300px">모듈</th><th>실사용 레퍼런스</th></tr>'+ms.map(row).join('')+'</table></div>\n<div class="box"><h2>□ 레퍼런스</h2><div class="refs">'+ms.map(card).join('')+'</div></div>\n</div>\n</body>\n</html>\n';
}
