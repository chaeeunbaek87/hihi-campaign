/* v-form.js — 취합 양식 · 화면 보며 등록
   1) 기본 양식(CF_TPL): '모듈별 행사 취합' 엑셀과 같은 구성 · 문구 · 탭
   2) cf_scan(문서): 기획전 화면(HTML)에서 구분 · 모듈 · 탭을 읽음 → 취합 표 자동 만들기, 캠페인 기획의 구성 바로가기, 상품 화면의 모듈 표시에 같이 씀
   3) 양식 수정: 상품 화면 안에서 바로 구분 · 이름 · 안내 · 탭을 고침 (팝업 없음 · 완료를 눌러야 저장)
   4) 화면 보며 등록: 상품 · 라이브 화면 왼쪽에 기획전 화면과 구성 목록 · 누르면 오른쪽 칸이 그 모듈의 표로 바뀜 (화면은 그대로) */
css(`
/* 폰 옆 스크롤 막대 · 구성 바로가기 */
.pc-pw{display:flex;align-items:stretch;gap:12px;width:100%}
.pc-left{align-items:flex-start!important;width:100%;max-width:606px;margin:0 auto}
.pc-pw .pc-phone{width:410px;flex:0 1 410px}
.ph-tr{position:relative;flex:none;width:10px;margin:44px 0;border-radius:5px;background:light-dark(rgba(0,0,0,.07),rgba(255,255,255,.1));cursor:pointer;touch-action:none}
.ph-tr i{position:absolute;left:0;right:0;top:0;min-height:36px;border-radius:5px;background:light-dark(#A9A9B0,#6C6C72);cursor:grab}
.ph-tr:hover i,.ph-tr.drag i{background:var(--ink)}
.ph-tr.drag i{cursor:grabbing}
.ph-ix{position:relative;flex:none;width:160px}
.ph-ix>div{position:absolute;inset:36px 0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
.ph-ix>div::-webkit-scrollbar{display:none}
.ph-ix.mu>div{--mu:34px}.ph-ix.md>div{--md:34px}
.ph-ix:is(.mu,.md)>div{-webkit-mask-image:linear-gradient(to bottom,transparent,#000 var(--mu,0px),#000 calc(100% - var(--md,0px)),transparent);mask-image:linear-gradient(to bottom,transparent,#000 var(--mu,0px),#000 calc(100% - var(--md,0px)),transparent)}
.ph-ix button{display:block;width:100%;padding:7px 10px;border:0;border-radius:8px;background:none;color:var(--ink2);font-size:13.5px;line-height:18px;text-align:left;word-break:keep-all;overflow-wrap:anywhere}
.ph-ix button b{display:block;color:var(--ink);font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}
.ph-ix button.s{padding:4px 10px 4px 18px}
.ph-ix button:hover{background:var(--hover);color:var(--ink)}
.ph-ix button.on{background:var(--sel);color:var(--ink);font-weight:600}
/* 화면 보며 등록 */
.cf-g{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:start}
.cf-g.p{grid-template-columns:522px minmax(0,1fr);gap:28px}
@media (min-width:2200px){.cf-g.p{grid-template-columns:530px minmax(0,1fr)}}
.cf-ph{position:sticky;top:102px;min-width:0}
.cf-dv{display:flex;gap:12px;height:min(calc(var(--vh) - 136px),744px);min-height:480px}
.cf-dv .ph-tr{margin:26px 0}
.cf-dv .ph-ix{flex:1 1 auto;width:auto;min-width:0}
.cf-dv .ph-ix>div{inset:8px 0}
.cf-vp{position:relative;flex:0 0 336px;border:7px solid #111;border-radius:42px;background:#fff;overflow:hidden;color-scheme:light}
.cf-vp iframe{position:absolute;left:0;top:0;width:390px;border:0;background:#fff;transform-origin:0 0}
.cf-vp .pc-ld{z-index:0}
.ph-ix button.z{color:var(--ink3)}.ph-ix button.z b{color:var(--ink3)}
@media (max-width:1799px){.cf-g.p{grid-template-columns:458px minmax(0,1fr);gap:24px}.cf-vp{flex-basis:304px;border-radius:38px}.cf-dv{height:min(calc(var(--vh) - 136px),680px)}}
@media (max-width:1599px){.cf-g.p{grid-template-columns:312px minmax(0,1fr);gap:22px}.cf-dv{gap:10px;height:min(calc(var(--vh) - 136px),648px)}.cf-vp{flex-basis:292px;border-width:6px}.cf-dv .ph-ix{display:none}}
@media (max-width:1359px){.cf-g.p{grid-template-columns:280px minmax(0,1fr);gap:18px}.cf-vp{flex-basis:260px;border-radius:34px}.cf-dv{height:min(calc(var(--vh) - 136px),580px)}}
/* 공통 안내 (목록 맨 위) */
.cf-top{margin:0 -28px;padding:20px 28px;border-bottom:1px solid var(--ln)}
.cf-top h2{margin:0;font-size:17px;line-height:25px;font-weight:700;letter-spacing:-.3px}
.cf-top ul{margin:6px 0 0;padding:0;list-style:none;color:var(--ink2);font-size:14.5px;line-height:23px}
.cf-top li{overflow-wrap:anywhere}
.cf-top li::before{content:'ㆍ'}
.cf-top textarea{display:block;width:100%;margin-top:10px}
#cfEdit .cf-top{margin:0 0 14px;padding:0;border:0}
/* 바로 편집 */
.cf-ed{display:grid;gap:0}
.cf-e{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;padding:12px 14px;border:1px solid var(--ln);border-radius:12px;background:var(--pn)}
.cf-e:focus-within{border-color:var(--tint)}
.cf-h{margin:0 0 14px;font-size:18px;line-height:26px;font-weight:700;letter-spacing:-.3px}
.cf-l1{display:grid;grid-template-columns:104px minmax(0,1fr) 172px;gap:8px}
.cf-l1 select{appearance:none;-webkit-appearance:none;padding-right:28px;cursor:pointer;background:var(--fill) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%238E8E93' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat right 11px center/9px 6px}
.cf-i{width:100%;height:38px;padding:0 11px;border:1px solid transparent;border-radius:8px;background:var(--fill);color:var(--ink);font-size:15px;outline:none}
textarea.cf-i{height:auto;min-height:38px;padding:7px 11px;line-height:22px;resize:none;field-sizing:content}
.cf-i:focus{border-color:var(--tint);background:var(--pn)}
.cf-i.b{font-weight:600}
.cf-e .cf-i::placeholder{color:var(--ink3)}
.cf-l2{margin-top:8px}
.cf-l3{display:flex;flex-wrap:wrap;align-items:stretch;gap:6px 2px;margin-top:8px}
.cf-t{position:relative;min-width:132px;max-width:min(100%,420px);padding:5px 26px 6px 6px;border:1px solid var(--ln);border-radius:9px;background:var(--pn)}
.cf-t:focus-within{border-color:var(--tint)}
.cf-t input{display:block;width:auto;min-width:100%;max-width:100%;height:25px;padding:0 5px;border:0;border-radius:5px;background:none;color:var(--ink);font-size:14.5px;font-weight:600;outline:none;field-sizing:content}
.cf-t input+input{height:21px;color:var(--ink2);font-size:13px;font-weight:400}
.cf-t input::placeholder{color:var(--ink3);font-weight:400}
.cf-t button{position:absolute;top:4px;right:3px;display:grid;place-items:center;width:22px;height:22px;padding:0;border:0;border-radius:6px;background:none;color:var(--ink2)}
.cf-t button:hover{background:var(--hover);color:var(--red)}
.cf-t button svg{width:12px;height:12px}
.cf-p{display:inline-flex;align-items:center;justify-content:center;gap:5px;align-self:center;min-width:24px;height:24px;padding:0;border:0;border-radius:12px;background:none;color:var(--ink2);font-size:13.5px;font-weight:600;white-space:nowrap}
.cf-p:last-child{height:30px;margin-left:8px;padding:0 13px 0 10px;border-radius:15px;background:var(--fill);color:var(--ink)}
.cf-p:hover{background:var(--tint);color:var(--on)}
.cf-p svg{width:13px;height:13px}
.cf-l4{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-top:12px;color:var(--ink2);font-size:14px}
.cf-l4 label{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.cf-l4 label.f{flex:1 1 240px}
.cf-l4 .cf-i{width:62px;height:34px;font-size:14.5px;text-align:center}
.cf-l4 .f .cf-i{width:auto;flex:1;min-width:0;text-align:left}
.cf-a{display:flex;flex-direction:column;gap:2px}
.cf-a button{display:grid;place-items:center;width:28px;height:28px;padding:0;border:0;border-radius:7px;background:none;color:var(--ink2)}
.cf-a button:hover:not(:disabled){background:var(--hover);color:var(--ink)}
.cf-a button.r:hover{color:var(--red)}
.cf-a button:disabled{opacity:.25;cursor:default}
.cf-a svg{width:14px;height:14px}
.cf-in{display:flex;align-items:center;gap:8px;width:100%;height:32px;padding:0 14px;border:0;background:none;color:var(--ink2);font-size:13.5px;font-weight:600}
.cf-in::before,.cf-in::after{content:'';flex:1;border-top:1px dashed var(--ln)}
.cf-in svg{width:12px;height:12px}
.cf-in:hover{color:var(--ink)}.cf-in:hover::before,.cf-in:hover::after{border-color:var(--ink)}
.cf-sv{position:sticky;bottom:0;z-index:5;display:flex;align-items:center;gap:8px;padding:12px 0;background:linear-gradient(to bottom,transparent,var(--pn) 35%)}
/* 스크롤 칸의 아래 여백까지 덮어 뒤 내용이 비치지 않게 */
@media (min-width:900px){.co-pb>.cf-sv{bottom:-36px;margin-bottom:-36px;padding:26px 0 20px;background:linear-gradient(to bottom,transparent,var(--pn) 24px)}}
@media (min-width:900px){.co-pb>.cf-sv{display:none}}
.cf-hb{display:inline-flex;align-items:center;gap:10px}
.cf-pl{margin:0 0 6px}
.cf-dx{margin-top:26px;padding-top:20px;border-top:1px solid var(--ln)}
.cf-dx h3{margin:0 0 6px;font-size:16px;line-height:24px;font-weight:700}
.cf-dx>div{display:flex;align-items:center;gap:14px;min-height:48px;font-size:15px}
.cf-dx>div+div{border-top:1px solid var(--ln)}
.cf-dx b{flex:0 1 auto;min-width:0;font-weight:600;overflow-wrap:anywhere}
.cf-dx span{flex:1;color:var(--ink2);font-size:14px;white-space:nowrap}
/* 처음 시작 */
.cf-st{padding:36px 28px;border:1px solid var(--ln);border-radius:14px;background:var(--pn);text-align:center}
.cf-st h2{margin:0 0 18px;font-size:18px;font-weight:700;letter-spacing:-.3px}
.cf-st>div{display:grid;gap:10px;max-width:420px;margin:0 auto}
.cf-st button{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;border:1px solid var(--ln);border-radius:12px;background:var(--pn);color:var(--ink);font-size:14.5px;font-weight:600;text-align:left}
.cf-st button small{display:block;margin-top:2px;font-size:12.5px;font-weight:400;color:var(--ink2)}
.cf-st button:hover{border-color:var(--tint)}
.cf-st button.k{border-color:var(--tint);background:var(--tint);color:var(--on)}
.cf-st button.k small{color:inherit;opacity:.72}
.cf-st button.k .chev{color:var(--on)}
.cf-st .chev{flex:none;width:8px;height:14px}
@media (max-width:1179px){.pc-left,.pc-right{position:static!important}.pc-right{height:auto!important;min-height:0!important;max-height:none!important}.pc-list{overflow:visible!important}}
@media (min-width:1180px) and (max-width:1399px){.pc-grid{grid-template-columns:480px minmax(0,1fr);gap:28px}.pc-pw .pc-phone{flex-basis:328px;border-radius:52px}.pc-pw .pc-scr{border-radius:43px}.pc-pw .pc-sb{padding:4px 18px 0 28px}.pc-pw .pc-sb i{top:12px;width:98px;height:31px;margin-left:-49px}.pc-pw .ph-ix{width:118px}#pcFrame,.pc-vp>iframe{zoom:.79}}
@media (min-width:1400px){.pc-grid{grid-template-columns:606px minmax(0,1fr)}}
@media (max-width:899px){#app .cf-hb{display:none}.cf-top{margin:0 -16px;padding:18px 16px}.cf-sv{bottom:calc(52px + env(safe-area-inset-bottom));flex-wrap:wrap;background:linear-gradient(to bottom,transparent,var(--pn) 16px)}.cf-sv>.pill:first-child:not([data-a=cfCancel]){flex:1 0 100%}.ph-ix,.ph-tr{display:none}#pcFrame,.pc-vp>iframe{zoom:.83}.cf-l1{grid-template-columns:104px minmax(0,1fr)}.cf-l1 select{grid-area:1/2}.cf-l1 [data-cf=name]{grid-column:1/-1}.cf-st{padding:28px 16px}}
`);

/* ───────── 1. 기본 양식 (취합 엑셀 '① 모듈별 행사 취합' 그대로) ─────────
   id: 1월 HiHi 2027의 같은 모듈 · g 구분 · l 영문 라벨 · n 이름 · s 제목 옆 설명 · d 안내 · t 탭 [이름, 예시 품목] */
const CF_MIN='(탭별 6개 이상 작성 부탁드립니다)';
const CF_TPL=[
 {id:'h27m04',k:'look',g:'06:00',l:'WAKE UP & STRETCH',n:'WAKE UP & STRETCH - LOOK',s:'*1 LOOK = 1 브랜드 (화보 + 동일 브랜드 상품 3개)',d:'새해 첫 루틴, 가볍게 몸 풀고 하루를 시작하는 액티브 룩 (총 4개 LOOK 노출 / 브랜드 중복 X)',t:[['LOOK 01'],['LOOK 02'],['LOOK 03'],['LOOK 04'],['추가 제안']]},
 {id:'h27m05',k:'tabs',g:'06:00',l:'WAKE UP & STRETCH',n:'WAKE UP & STRETCH - 액티브웨어',d:'스트레칭 · 새벽 러닝 · 주말 산행까지, 새해 루틴을 함께할 액티브웨어 '+CF_MIN,m:6,t:[['상의','롱슬리브 · 브라탑 · 맨투맨'],['하의','레깅스 · 조거팬츠 · 와이드 팬츠'],['아우터','러닝 재킷 · 플리스 · 집업'],['슈즈','러닝화'],['맨즈'],['주말 아웃도어','플리스 · 경량 다운 · 배낭 · 트레일러닝화']]},
 {id:'h27m06',k:'tabs',g:'06:30',l:'BREAKFAST',n:'BREAKFAST',d:'가볍지만 든든하게, 몸이 좋아하는 아침 한 끼 (탭별 아침 조합 구성 가능한 상품) '+CF_MIN,m:6,t:[['한식 아침','잡곡 · 두부 · 된장 · 들기름 · 김'],['빵 & 잼','브리오쉬 · 버터 · 잼 · 홍차'],['그릭요거트 볼','그릭요거트 · 그래놀라 · 베리 · 꿀'],['아사이 볼','아사이 · 바나나 · 냉동 베리 · 견과'],['고구마 & 귀리','고구마 · 단호박 · 귀리 · 두유']]},
 {id:'h27m07',k:'tabs',g:'06:30',l:'BREAKFAST',n:'HEALTHY START',d:'아침에 챙기는 한 포, 이너뷰티 · 건강기능식품',m:6,t:[['콜라겐'],['유산균'],['비타민'],['홍삼']]},
 {id:'h27m08',k:'tabs',g:'08:00',l:'COLOR OF 2027',n:'COLOR OF 2027',s:'*PANTONE 14-4812 아쿠아 스플래시 (Aqua Splash)',d:'민트 · 스카이블루 · 터콰이즈 등 올해의 컬러 아이템, 출근길 · 주말 나들이 룩 '+CF_MIN,m:6,img:1,t:[['코트'],['재킷'],['니트','니트 · 가디건 · 베스트'],['머플러 · 모자'],['주얼리','터콰이즈 등'],['맨즈']]},
 {id:'h27m09',k:'tabs',g:'11:30',l:'LUNCH WORKOUT',n:'LUNCH WORKOUT',d:'점심시간 30분 운동 & 주말 하이킹 · 테니스 아이템 '+CF_MIN,m:6,t:[['러닝','러닝 베스트 · 캡 · 삭스 · 러닝화'],['요가 · 필라테스','매트 · 토삭스 · 레깅스'],['웨이트','덤벨 · 트레이닝화 · 짐백'],['주말 하이킹 · 테니스','배낭 · 트레일러닝화 · 테니스 웨어']]},
 {id:'h27m10',k:'bslide',g:'11:30',l:'LUNCH WORKOUT',n:'스포츠 · 아웃도어 브랜드 기획전',s:'*슬라이드 배너',d:'새해 운동 의지, 장비로 부스팅 : 1월 할인 중인 스포츠 · 아웃도어 브랜드 기획전',t:[['스포츠'],['아웃도어']]},
 {id:'h27m11',k:'deal',g:'12:00',l:'LUNCH DEAL',n:'LUNCH DEAL',s:'*ONE DAY 특가 / 일자별 1개 상품 노출',d:'매일 낮 12시 오픈, 해당 일자에만 노출되는 원데이 특가 (전팀 작성 / 희망 일자에 기재, 중복 시 조율)'},
 {id:'h27m12',k:'banner',g:'13:00',l:'KIDS',n:'KIDS - 유아동 기획전',s:'*가로형 배너 1개',d:'2027년 양의 해(정미년), 아이와 함께 포근하게 시작하는 새해',t:[['유아동']]},
 {id:'h27m13',k:'tabs',g:'13:00',l:'KIDS',n:'KIDS - 상품',d:'겨울 등원룩 · 양띠 선물 등 아이의 새해 아이템 '+CF_MIN,m:6,t:[['유아 의류'],['키즈 아우터'],['키즈 슈즈'],['장난감 · 인형','*양 캐릭터 상품 우선']]},
 {id:'h27m18',k:'tabs',g:'20:00',l:'HOME & HOBBY',n:'HOME',d:'퇴근 후, 집이 제일 좋은 곳이 되게 : 공간으로 고르는 리빙 아이템 '+CF_MIN,m:6,t:[['거실','체어 · 테이블 · 조명 · 쿠션'],['다이닝','냄비 · 웍 · 식기'],['티타임','티 세트 · 머그 · 디저트 플레이트'],['향','캔들 · 디퓨저']]},
 {id:'h27m19',k:'tabs',g:'20:00',l:'HOME & HOBBY',n:'HOBBY',d:'올해는 취미도 하나, 새해에 시작하기 좋은 취미 아이템 '+CF_MIN,m:6,t:[['아트','작품 · 포스터 · 액자'],['음악','턴테이블 · 스피커 · 헤드폰'],['게임','콘솔 · 타이틀 · 퍼즐 · 보드게임'],['홈카페','드리퍼 · 그라인더 · 머신']]},
 {id:'h27m20',k:'live',g:'20:00',l:'HOME & HOBBY',n:'HiHi LIVE',d:'행사 기간 내 진행 라이브, 방송 중에만 열리는 혜택 소구 (전팀 작성)',t:[['라이브']]},
 {id:'h27m23',k:'grid',g:'21:00',l:'WINE NIGHT',n:'WINE NIGHT',d:'새해 첫 잔, 가까운 더현대에서 픽업하는 추천 와인 (상품명에 픽업 점포 표기)',m:6,t:[['픽업 와인','레드 · 화이트 · 스파클링 · 샴페인']]},
 {id:'h27m24',k:'rank',g:'22:00',l:'BEST OF 2026 BEAUTY',n:'BEST OF 2026 BEAUTY',s:'*26年 더현대Hi 판매 데이터 기준 랭킹',d:'2026년 한 해 더현대Hi에서 가장 사랑받은 뷰티 아이템 TOP 5 (No. = 판매 순위)',m:5,x:5,t:[['스킨케어'],['핸드 · 바디'],['립'],['헤어 · 향']]},
 {id:'h27m25',k:'tabs',g:'22:30',l:'READING',n:'READING',d:'자기 전, 책 열 페이지 : 휴대폰 대신 펼치는 도서 · 다이어리',m:6,t:[['에세이'],['자기계발'],['아트 · 라이프'],['다이어리 · 필기']]},
 {id:'h27m27',k:'pick',g:'23:30',l:'GOOD NIGHT RITUAL',n:'GOOD NIGHT RITUAL - NIGHT PICK',s:'*대표 상품 3개 대형 이미지 노출',d:'베개, 파자마, 향 하나. 숙면 루틴 대표 상품 (팀별 1개 이상 제안)',t:[['베개 · 침구'],['나이트웨어'],['아로마']]},
 {id:'h27m28',k:'tabs',g:'23:30',l:'GOOD NIGHT RITUAL',n:'GOOD NIGHT RITUAL',d:'잘 자야 내일 6시도 가벼워요 : 숙면을 위한 침구 · 나이트웨어 · 아로마 '+CF_MIN,m:6,t:[['베개 · 침구'],['나이트웨어','파자마 · 블랭킷'],['아로마','필로우 미스트 · 디퓨저 · 수면 안대'],['허브티']]}];
/* 1월 HiHi 2027의 이름 · 안내 · 탭 예시를 엑셀 문구로 보여 줌 (저장된 데이터는 그대로 · 화면에서 한 번 고친 모듈(fm)은 고친 값 그대로) */
function cf_fix(m){if(m.fm||!/^h27m\d\d$/.test(m.id||''))return m;const t=CF_TPL.find(x=>x.id===m.id);if(!t)return m;
  const H={};(t.t||[]).forEach(([n,h])=>{H[n]=h||''});
  return {...m,name:t.n,sub:t.s||'',guide:t.d,min:t.m||m.min||0,...(t.img?{img:1}:{}),tabs:(m.tabs||[]).map(x=>x.n in H?{...x,hint:H[x.n]}:x)}}
/* 표에 미리 만들어 두는 줄 수 · 탭별 40줄 (LOOK · 딜 · 배너처럼 개수가 정해진 모듈은 엑셀과 같은 줄 수) */
function cf_ln(m,tab){if(+m.ln>0)return Math.min(200,+m.ln);switch(ct(m)){case 'look':return /추가/.test(tab||'')?6:3;case 'deal':return 3;case 'pick':return 3;case 'banner':return 4;case 'live':case 'excl':return 5;case 'evt':return 3;
  default:return m.kind==='rank'?(m.max||5):40}}
const CF_KN={tabs:'탭 상품',grid:'상품 (탭 없음)',look:'브랜드 룩 (화보)',rank:'랭킹',pick:'대표 상품',bslide:'기획전 배너 (슬라이드)',banner:'기획전 배너 (1개)',deal:'원데이 특가 (일자별)',live:'라이브'};
const CF_EX={brand:'나이키',code:'40B0777777',name:'트레이닝 팬츠',promo:'10% 할인',img:'나이키_01.jpg',price:'50,000',deal:'39,000',qty:'30',title:'나이키 신년 특가',cid:'123459',body:'최대 30% 할인 + 추가 쿠폰',url:'https://hi.thehyundai.com/contents/live/...',copy:'라이브 전용 쿠폰 / 온라인 최저가 등',when:'1/6 (수) 20:00',mdc:'0062',mdn:'가전',bc:'142469',note:''};
function cf_ex(m,k){const t=ct(m);if(t==='evt')return null;if(k==='rank')return '';if(k==='memo'||k==='tab')return '';if(t==='excl'&&k==='brand')return '애플';if(t==='live'&&k==='brand')return '설화수';
  if(k==='period'){const c=C()||{};return '기본 '+[mdS(c.open),mdS(c.close)].filter(Boolean).join(' - ')+' (특이사항 있을 경우만)'}return CF_EX[k]||''}

function cf_days(c){const n=pd(c.open)&&pd(c.close)?Math.min(31,Math.max(1,Math.round((pd(c.close)-pd(c.open))/864e5)+1)):7;return Array.from({length:n},(_,i)=>{const s=c.open?addD(c.open,i):'';return {n:s?md(s):(i+1)+'일차',hint:'',note:''}})}
const cf_tab=(n,hint)=>({n,hint:hint||'',note:''});
/* 일자별 표(런치 딜)의 날짜 탭을 운영 기간에 맞춤 · 이미 맞으면 null
   기간을 통째로 옮겼으면 n번째 날 → n번째 날, 길이만 바뀌었으면 같은 날짜끼리 (맡은 팀 · 안내도 함께) · 빠진 날에 작성된 줄은 그 날짜 탭에 그대로 남음 */
function cf_dealMap(m,c){const T=m.tabs||[],D=cf_days(c),N=D.map(d=>d.n);if(!pd(c.open)||T.length===N.length&&T.every((t,i)=>t.n===N[i]))return null;
  const by=T.length===N.length||!T.some(t=>N.includes(t.n)),mp={};
  return {mp,tabs:D.map((d,i)=>{const o=by?T[i]:T.find(t=>t.n===d.n);if(!o)return d;if(o.n!==d.n)mp[o.n]=d.n;return {...d,hint:o.hint||'',note:o.note||'',...(Array.isArray(o.team)?{team:o.team}:{})}})}}
const cf_dealOff=c=>c&&S.cid===c.id&&S.got.mods&&S.got.rows?co_all().filter(m=>m.kind==='deal'&&cf_dealMap(m,c)):[];
async function cf_dealMv(c){for(const m of cf_dealOff(c)){const q=cf_dealMap(m,c),mv=S.rows.filter(r=>r.mod===m.id&&q.mp[r.tab]).map(r=>[r.id,q.mp[r.tab]]);
    if(!(await W.upd('mods/'+m.id,{tabs:q.tabs,upd:Date.now()})))return false;
    for(let i=0;i<mv.length;i+=8)if(!(await Promise.all(mv.slice(i,i+8).map(([id,t])=>W.upd('rows/'+id,{tab:t})))).every(Boolean))return false}
  return true}
/* 모듈 문서 하나 · 구역이 바뀌는 첫 모듈에 시간대(또는 구역 이름) 제목을 붙임 */
function cf_doc(o,first,c){const cl=(KINDS[o.k]||{}).c;return {name:o.n,kind:o.k,code:(KINDS[o.k]||{}).code||'',sec:o.g||'',sub:o.s||'',guide:o.d||'',
  head:first?{type:'chapter',time:/\d{1,2}:\d{2}/.test(o.g||'')?o.g:'',label:o.l||o.g||'',title:o.ti||o.l||o.n,desc:o.de||''}:{type:cl?'mhd':'none',title:o.ti||o.n,desc:''},
  tabs:o.k==='deal'?cf_days(c):(o.t&&o.t.length?o.t:[['전체']]).map(t=>cf_tab(t[0],t[1])),min:o.m||0,max:o.x||(cl==='product'?40:0),brandMax:0,folder:'',xl:[o.g,o.n].filter(Boolean).join(' '),props:{},set:false,fm:1,...(o.img?{img:1}:{})}}
function cf_docs(list,c){let g=null;return list.map(o=>{const f=o.g!==g;g=o.g;return cf_doc(o,f,c)})}
const cf_tplMods=c=>cf_docs(CF_TPL,c);
async function cf_create(docs,camp,ord){let ok=true;for(let i=0;i<docs.length&&ok;i+=8){const r=await Promise.all(docs.slice(i,i+8).map((d,j)=>W.set('mods/'+nid('m'),{...d,camp,ord:ord+i+j+1,upd:Date.now()})));ok=r.every(Boolean)}return ok}

/* ───────── 2. 화면(HTML) 읽기 ─────────
   결과 {nav:[{el,g,t,lv}], blocks:[{k,els,g,l,ti,de,t:[탭]}]} · HiHi 형식(시간대 띠 · 탭 · 상품 줄)을 먼저 읽고, 다른 형식이면 제목 · 탭 목록 · 가격이 있는 상품 묶음으로 짐작 */
const cf_tx=e=>e?String(e.innerText||e.textContent||'').replace(/[\p{Extended_Pictographic}\uFE0F\u200d]/gu,'').replace(/\s+/g,' ').trim():'';
const cf_own=e=>{if(!e)return '';const b=e.querySelector('b,strong');if(b)return cf_tx(b);const c=e.cloneNode(true);c.querySelectorAll('small').forEach(x=>x.remove());return cf_tx(c)};
function cf_scan(root,c){const nav=[],blocks=[],known=root.querySelector('.mq,.strip,.looks,.tabs .tab,.slide');
  if(!known)return cf_scanAny(root);
  let g='',l='',ti='',de='',pend=null,cur=false;
  const add=(k,el,t)=>{const p=pend;pend=null;cur=false;blocks.push({k,els:p?[p.el,el]:[el],g,l,ti,de,t:t||(p?p.t:[]),id:p?p.id:''})};
  root.querySelectorAll('.kv,.blk,.outro,.mq,.strip,.hd,.mini-hd,.sub,.mhd,.cur-hd,.looks,.tabs,.slide,.rank,.bslide,.kbn,.live,.pick,.dts,.cur,.icons,.rest,.vbn').forEach(el=>{const C0=x=>el.classList.contains(x),last=blocks[blocks.length-1];
    if(C0('kv')){nav.push({el,g:'',t:'KV',lv:0});return}
    if(C0('blk')){nav.push({el,g:'',t:cf_tx(el.querySelector('.eye'))||cf_tx(el.querySelector('h2,h3')),lv:0});return}
    if(C0('outro')){nav.push({el,g:'',t:'마무리',lv:0});return}
    if(C0('mq')||C0('strip')){g=cf_tx(el.querySelector('b'));l=cf_tx(el.querySelector('span'));ti=de='';pend=null;cur=false;nav.push({el,g,t:l,lv:0});return}
    if(C0('hd')||C0('mini-hd')){de=[...el.querySelectorAll('p')].map(cf_tx).filter(Boolean).join(' ');return}
    if(C0('sub')||C0('mhd')||C0('cur-hd')){ti=cf_own(el);pend=null;cur=false;const s=el.querySelector('small,span');de=cf_tx(s);if(ti)nav.push({el,g:'',t:ti,lv:1});return}
    if(C0('tabs')){pend={el,id:el.dataset.tabs||'',t:[...el.querySelectorAll('.tab')].map(cf_tx).filter(Boolean)};return}
    if(C0('slide')||C0('rank')){const pn=el.closest('[data-pn]');if(pn&&last&&last.id&&last.id===pn.dataset.pn){last.els.push(el);return}
      const many=pend&&pend.t.length;add(C0('rank')?'rank':many?'tabs':'grid',el);const b=blocks[blocks.length-1];if(pn)b.id=pn.dataset.pn;return}
    if(C0('looks')){const n=el.querySelectorAll('.look').length||4;add('look',el,[...Array.from({length:n},(_,i)=>'LOOK '+String(i+1).padStart(2,'0')),'추가 제안']);return}
    if(C0('bslide')){pend=null;add('bslide',el);return}
    if(C0('live')||C0('kbn')){const k=C0('live')?'live':'banner';if(cur&&k==='banner')return;if(last&&last.k===k&&last.g===g&&last.ti===ti){last.els.push(el);return}pend=null;add(k,el,k==='live'?['라이브']:[]);return}
    if(C0('pick')){pend=null;add('pick',el,[...el.querySelectorAll('a')].map((_,i)=>'대표 상품 '+(i+1)));return}
    if(C0('dts')){pend=null;add('deal',el);const v=el.parentNode&&el.parentNode.querySelector('.dview');if(v)blocks[blocks.length-1].els.push(v);return}
    pend=null;cur=true});
  return {nav,blocks}}
function cf_scanAny(root){const nav=[],blocks=[],vis=e=>{const r=e.getBoundingClientRect();return r.width>40&&r.height>8};
  const isTab=e=>e.getAttribute('role')==='tablist'||/(^|[\s_-])tabs?($|[\s_-](list|wrap|menu|nav|bar|row|group)?)/i.test(String(e.getAttribute('class')||''));
  const names=e=>{const b=[...e.querySelectorAll('[role=tab],button,a,li')].filter(x=>!x.querySelector('button,a,li')).map(cf_tx);return b.length>1&&b.length<=16&&b.every(x=>x&&x.length<=18)?b:null};
  const pr=/\d[\d,]{2,}\s*원|₩\s*\d|\d+\s*%/,isList=e=>{const k=[...e.children];return k.length>=3&&k.filter(x=>x.querySelector('img,picture,[style*=background],[class*=img],[class*=thumb]')&&pr.test(x.textContent||'')).length>=3};
  let h={g:'',t:''},tab=null,seen=[];const top={t:''};
  root.querySelectorAll('h1,h2,h3,h4,[role=tablist],[class*=tab],ul,ol,div,section').forEach(e=>{if(seen.some(x=>x.contains(e))||!vis(e))return;
    if(/^H[1-4]$/.test(e.tagName)){const t=cf_tx(e);if(!t)return;const lv=+e.tagName[1]>2&&nav.length?1:0;if(!lv)top.t=t.slice(0,24);const s=e.closest('section')||e.parentNode,tm=(String(s&&s.textContent||'').slice(0,80).match(/\b\d{1,2}:\d{2}\b/)||[''])[0];h={g:tm||top.t,t:t.slice(0,40)};tab=null;nav.push({el:e,g:tm,t:t.slice(0,24),lv});return}
    if(isTab(e)){const n=names(e);if(n){tab={el:e,t:n};seen.push(e)}return}
    if(isList(e)){seen.push(e);const last=blocks[blocks.length-1];if(last&&!tab&&last.h===h){last.els.push(e);return}blocks.push({k:tab?'tabs':'grid',els:tab?[tab.el,e]:[e],g:h.g,l:h.t,ti:'',de:'',t:tab?tab.t:[],h});tab=null}});
  return {nav:nav.slice(0,80),blocks}}
/* 읽은 구성 → 취합 모듈 · 1월 양식과 같은 구역이면 그 안내 문구와 예시 품목을 씀 */
const cf_grpK=k=>k==='grid'||k==='tabs'?'p':k==='bslide'||k==='banner'?'b':k;
const cf_ov=(a,b)=>a.length&&b.length?a.filter(x=>b.includes(x)).length/Math.max(a.length,b.length):0;
function cf_fromScan(scan,c){const used=new Set(),cnt={};scan.blocks.forEach(b=>{cnt[b.g+b.l]=(cnt[b.g+b.l]||0)+1});
  const list=scan.blocks.map(b=>{const N=b.t,t=CF_TPL.find(x=>!used.has(x)&&cf_grpK(x.k)===cf_grpK(b.k)&&((x.g===b.g&&x.l===b.l&&(!(x.t||[]).length||!N.length||b.k!=='tabs'||cf_ov(N,x.t.map(y=>y[0]))>=.5))||(b.k==='tabs'&&cf_ov(N,(x.t||[]).map(y=>y[0]))>=.6)));
    if(t){used.add(t);const hs=Object.fromEntries((t.t||[]).map(y=>[y[0],y[1]]));return {...t,k:b.k,g:b.g||t.g,l:b.l||t.l,t:b.k==='tabs'&&N.length?N.map(n=>[n,hs[n]||'']):t.t,ti:b.ti,de:b.de}}
    const kn={look:'LOOK',tabs:'상품',grid:'상품',rank:'랭킹',pick:'대표 상품',bslide:'브랜드 기획전',banner:'기획전 배너',deal:'원데이 특가',live:'라이브'}[b.k],p=cf_grpK(b.k)==='p';
    return {k:b.k,g:b.g||b.l,l:b.l,n:b.ti||(cnt[b.g+b.l]>1?[b.l,kn].filter(Boolean).join(' - '):b.l||kn),d:[b.de,p?CF_MIN:''].filter(Boolean).join(' '),m:b.k==='rank'?5:p?6:0,x:b.k==='rank'?5:0,t:(N.length?N:['전체']).map(n=>[n,'']),ti:b.ti,de:b.de}});
  return cf_docs(list,c)}
/* 올린 HTML을 보이지 않는 곳에서 열어 구성을 읽음 (탭은 화면이 열리면서 만들어지는 경우가 많아서) */
function cf_read(html,c){return new Promise(res=>{const f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts allow-same-origin');f.style.cssText='position:fixed;left:-5000px;top:0;width:390px;height:844px;border:0;visibility:hidden';let done=0;
  const fin=()=>{if(done)return;done=1;let r=[];try{r=cf_fromScan(cf_scan(f.contentDocument),c)}catch(e){console.error(e)}f.remove();res(r)};
  f.onload=()=>{try{if(f.contentDocument.URL==='about:srcdoc')setTimeout(fin,700)}catch(e){fin()}};f.srcdoc=html;document.body.appendChild(f);setTimeout(fin,9000)})}
const cf_none=()=>toast('화면에서 취합할 구성을 찾지 못했어요. 기본 양식으로 시작해 주세요');
async function cf_auto(){const c=C();if(!c||!A()||S.ro||!S.draft||!S.draft.html||cf_auto.b)return;cf_auto.b=1;toast('화면에서 구성을 읽고 있어요');
  try{const ds=await cf_read(S.draft.html,c);if(!ds.length){cf_none();return}if(co_mods().length)return;
    if(await cf_create(ds,c.id,S.mods.length?Math.max(...S.mods.map(m=>m.ord||0)):0))toast(`취합 표 ${ds.length}개를 만들었어요`)}finally{cf_auto.b=0}}
/* 캠페인 기획에서 초안을 올린 직후: 표가 없으면 바로 만들고, 표는 있는데 작성된 항목이 없으면 물어보고 새로 만듦 */
async function cf_afterUp(html,cid){const c=C();if(!c||c.id!==cid||!S.got.mods||!S.got.rows)return;const old=S.mods.filter(m=>ct(m)),ids=new Set(old.map(m=>m.id));
  if(S.rows.some(r=>ids.has(r.mod)))return;const ds=await cf_read(html,c);if(!ds.length||S.cid!==cid)return;
  if(old.length){if(!(await ask('취합 표도 이 화면에 맞출까요?',`지금 표 ${old.length}개를 새 구성 ${ds.length}개로 바꿔요. 아직 작성된 항목은 없어요.`,'맞추기')))return;
    if(S.rows.some(r=>ids.has(r.mod))){toast('그 사이 작성된 항목이 있어 바꾸지 않았어요');return}
    for(const m of old)if(!(await W.del('mods/'+m.id)))return}
  const rest=S.mods.filter(m=>!ids.has(m.id));if(await cf_create(ds,cid,rest.length?Math.max(...rest.map(m=>m.ord||0)):0))toast(`취합 표 ${ds.length}개를 만들었어요`)}

/* ───────── 3. 바로 편집 ───────── */
/* 고치던 양식은 기획전마다 따로 기억 (다른 기획전 · 화면에 다녀와도 그대로) · 완료를 눌러야 저장 */
const cf_E=()=>{const e=(S.ui.cf_es||{})[S.cid];return e&&A()&&!S.ro?e:null};
const cf_setE=(cid,e)=>{const M=S.ui.cf_es||(S.ui.cf_es={});if(e)M[cid]=e;else delete M[cid]};
const cf_row=(m,sec)=>({id:m.id,k:co_id('e'),sec:sec||'',name:m.name||'',kind:m.kind,guide:m.guide||'',sub:m.sub||'',folder:m.folder||'',min:m.min<0?'0':m.min||'',ln:m.ln||'',tabs:(m.tabs&&m.tabs.length?m.tabs:[{n:'전체'}]).map(t=>({...t,o:t.n}))});
const cf_new=sec=>({id:'',k:co_id('e'),sec:sec||'',name:'',kind:'tabs',guide:'',sub:'',folder:'',min:'',ln:'',tabs:[{n:'',hint:''}]});
const cf_sig=r=>JSON.stringify([r.sec,r.name,r.kind,r.guide,r.sub,r.folder,String(r.min),String(r.ln),r.tabs.map(t=>[t.n,t.hint||'',t.o||''])]);
const cf_notes=c=>c.colNotes!=null?L(c.colNotes):['각 모듈의 기획전 (콘텐츠ID) / 상품코드는 각 담당팀에서 세팅해주시기 바랍니다.',...(L(c.benefits).length?['프로모션 : '+L(c.benefits).map((x,i)=>('①②③④⑤⑥⑦⑧⑨'[i]||'·')+' '+SP(x).filter(Boolean).join(' ')).join(' ')]:[])];
function cf_open(only,blank){const sec=modSecs(),rows=co_all().map(m=>cf_row(m,sec[m.id]));if(blank&&!rows.length)rows.push(cf_new(''));
  cf_setE(S.cid,{cid:S.cid,only:only||'',rows,del:[],old:Object.fromEntries(rows.filter(r=>r.id).map(r=>[r.id,cf_sig(r)])),base:JSON.parse(JSON.stringify(Object.fromEntries(rows.filter(r=>r.id).map(r=>[r.id,r])))),seq:rows.filter(r=>r.id).map(r=>r.id).join(),notes:cf_notes(C()).join('\n'),notes0:cf_notes(C()).join('\n')});sched()}
const co_all=()=>sortedMods().filter(m=>ct(m));
function cf_eRow(r,i,n,only){const id=`data-k="${r.k}"`,inp=(f,v,ph,cls,al)=>`<input class="cf-i${cls||''}" ${id} data-cf="${f}" value="${esc(v)}" placeholder="${esc(ph)}" aria-label="${esc(al||ph)}" autocomplete="off">`;
  const tabs=r.kind==='deal'?'':`<div class="cf-l3">${r.tabs.map((t,j)=>`<span class="cf-t"><input ${id} data-cf="tn" data-j="${j}" value="${esc(t.n)}" placeholder="탭 이름" aria-label="탭 이름" autocomplete="off"><input ${id} data-cf="th" data-j="${j}" value="${esc(t.hint||'')}" placeholder="예시 품목" aria-label="예시 품목" autocomplete="off">${r.tabs.length>1?`<button type="button" data-a="cfTabDel" ${id} data-j="${j}" aria-label="탭 삭제" title="탭 삭제">${IC.x}</button>`:''}</span><button type="button" class="cf-p" data-a="cfTabAdd" ${id} data-j="${j}" aria-label="여기에 탭 추가" title="여기에 탭 추가">${IC.plus}${j===r.tabs.length-1?'탭 추가':''}</button>`).join('')}</div>`;
  return `<div class="cf-e" data-e="${r.k}"><div><div class="cf-l1">${inp('sec',r.sec,'구분',' b')}${inp('name',r.name,'모듈 이름',' b')}<select class="cf-i" ${id} data-cf="kind" aria-label="유형">${Object.entries(CF_KN).map(([k,l])=>`<option value="${k}"${k===r.kind?' selected':''}>${l}</option>`).join('')}</select></div><div class="cf-l2"><textarea class="cf-i" rows="1" ${id} data-cf="guide" placeholder="안내 문구" aria-label="안내 문구">${esc(r.guide)}</textarea></div>${tabs}<div class="cf-l4"><label>${r.kind==='rank'?'순위 수':r.kind==='deal'?'일자별 줄':r.tabs.length>1?'탭별 줄':'줄 수'} ${inp('ln',r.ln||cf_ln({kind:r.kind,max:0},''),'40','','탭별 줄 수')}</label>${/^(tabs|grid|look)$/.test(r.kind)?`<label>최소 ${inp('min',r.min||(r.kind==='look'?3:''),'0','','탭별 최소 개수')}개</label>`:''}<label class="f">이미지 폴더 ${inp('folder',r.folder,'예: 1. LOOK','','이미지 폴더')}</label></div></div>${only?'':`<div class="cf-a"><button type="button" data-a="cfMv" ${id} data-d="-1" aria-label="위로" title="위로"${i?'':' disabled'}>${PC_I.au}</button><button type="button" data-a="cfMv" ${id} data-d="1" aria-label="아래로" title="아래로"${i<n-1?'':' disabled'}>${PC_I.ad}</button><button type="button" class="r" data-a="cfDel" ${id} aria-label="모듈 삭제" title="모듈 삭제">${IC.x}</button></div>`}</div>`}
function cf_edHTML(){const e=cf_E(),xs=e.only?e.rows.filter(r=>r.id===e.only):e.rows,ins=k=>e.only?'':`<button type="button" class="cf-in" data-a="cfAdd" data-k="${k}">${IC.plus}모듈 추가</button>`;
  /* 작성된 항목이 있는 채로 지운 모듈 (되살리면 항목도 함께 돌아옴) */
  const dx=e.only?[]:(S.modX||[]).filter(m=>ct(m)).sort((a,b)=>(a.ord||0)-(b.ord||0));
  return `${e.only?'<h2 class="cf-h">양식 수정</h2>':`<div class="cf-top gx"><h2>${esc(cf_ttl(C()))}</h2><textarea class="cf-i" rows="2" data-cf="notes" aria-label="공통 안내">${esc(e.notes)}</textarea></div>${S.draft&&S.draft.html?'<div class="cf-pl"><button type="button" class="co-mb" data-a="cfPull">캠페인 화면에서 새 구성 가져오기</button></div>':''}`}<div class="cf-ed gx" id="cfEd">${ins('')}${xs.map((r,i)=>cf_eRow(r,i,xs.length,e.only)+ins(r.k)).join('')}</div>${dx.length?`<div class="cf-dx"><h3>지운 모듈</h3>${dx.map(m=>`<div><b>${esc(m.name||'이름 없음')}</b><span>항목 ${S.rows.filter(r=>r.mod===m.id).length}건</span><button type="button" class="co-mb" data-a="cfBack" data-id="${esc(m.id)}">되살리기</button></div>`).join('')}</div>`:''}<div class="cf-sv">${cf_hdB()}</div>`}
/* 취소 · 완료 (다른 화면처럼 오른쪽 위 · 휴대폰은 아래에 붙어 따라다님) */
const cf_hdB=()=>{const e=cf_E();return !e?'':`<span class="sv-st cf-stt">${cf_dt(e)?'저장 전':''}</span><button type="button" class="ed-b" data-a="cfCancel"${e.busy?' disabled':''}>취소</button><button type="button" class="ed-b on" data-a="cfSave"${e.busy?' disabled':''}>${e.busy?'저장 중':'완료'}</button>`};
const cf_hdUp=()=>{const h=document.querySelector('#app .cf-hb');if(h)h.innerHTML=cf_hdB()};
const cf_stUp=()=>document.querySelectorAll('#app .cf-stt').forEach(x=>{const e=cf_E();x.textContent=e&&cf_dt(e)?'저장 전':''});
/* 저장 전인 양식을 두고 다른 화면 · 기획전으로 가면 알려 줌 (글은 그대로 남아 있음) */
function cf_left(cid){const e=(S.ui.cf_es||{})[cid];if(!e||e.busy||!cf_dt(e))return;toast('양식 수정이 아직 저장 전이에요',{t:'돌아가기',f:()=>{if(S.cid!==cid){S.cid=cid;LS.set('camp',cid);subCamp(cid)}if(e.only)S.view={id:e.only};if(S.route==='collect-products'){sched();return}if(e.only)S.pv={id:e.only};go('collect-products')}})}
const cf_ttl=c=>`[ ${c.name} (${[mdS(c.open),mdS(c.close)].filter(Boolean).join(' - ')}) ] 모듈별 행사 취합`;
const cf_topHTML=()=>{const c=C();return `<div class="cf-top"><h2>${esc(cf_ttl(c))}</h2><ul>${cf_notes(c).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`};
function cf_startHTML(){const d=S.draft&&S.draft.html;return `<div class="cf-st"><h2>취합 표를 만들어 주세요</h2><div>${d?`<button type="button" class="k" data-a="cfAuto"><span>캠페인 화면에 맞춰 만들기<small>${esc(S.draft.name||'올린 HTML')}에서 구분 · 모듈 · 탭을 읽어요</small></span>${IC.chev}</button>`:''}<button type="button" class="${d?'':'k'}" data-a="cfTpl"><span>기본 양식으로 만들기<small>HiHi 2027과 같은 구성 ${CF_TPL.length}개 · 탭별 40줄</small></span>${IC.chev}</button>${d?'':`<button type="button" data-a="go" data-t="plan-camp"><span>캠페인 화면 올리고 자동으로 만들기<small>캠페인 기획에서 HTML 초안을 올려요</small></span>${IC.chev}</button>`}<button type="button" data-a="cfBlank"><span>직접 만들기</span>${IC.chev}</button></div></div>`}
/* 고치기 시작한 뒤 다른 담당자가 바꾼 내용에 내가 바꾼 칸만 얹음 (탭도 하나씩 비교) */
function cf_merge(e,rows){const sec=modSecs(),tr=v=>String(v==null?'':v).trim(),sg=l=>JSON.stringify(l.map(t=>[tr(t.n),tr(t.hint)]));
  return rows.map(r=>{const m=S.mods.find(x=>x.id===r.id),b=(e.base||{})[r.id];if(!m||!b)return r;const cur=cf_row(m,sec[m.id]),o={...r};
    ['sec','name','kind','guide','sub','folder','min','ln'].forEach(f=>{if(tr(r[f])===tr(b[f]))o[f]=cur[f]});
    if(sg(r.tabs)===sg(b.tabs))o.tabs=cur.tabs;
    else if(sg(cur.tabs)!==sg(b.tabs)){const B=new Map(b.tabs.map(t=>[t.n,t])),N=new Map(cur.tabs.map(t=>[t.n,t]));
      const ts=r.tabs.map(t=>{const b0=t.o?B.get(t.o):null,n0=t.o?N.get(t.o):null;if(!b0)return t;const hs=tr(t.hint)===tr(b0.hint);if(!n0)return tr(t.n)===tr(b0.n)&&hs?null:t;return hs?{...t,hint:n0.hint||''}:t}).filter(Boolean);
      cur.tabs.forEach((t,i)=>{if(B.has(t.n)||ts.some(x=>x.n===t.n))return;let p=-1;for(let j=i-1;j>=0&&p<0;j--)p=ts.findIndex(x=>(x.o||x.n)===cur.tabs[j].n);ts.splice(p+1,0,t)});if(ts.length)o.tabs=ts}
    return o})}
async function cf_save(){const e=cf_E(),c=C();if(!e||e.busy)return;
  const raw=e.rows.map(r=>({...r,name:r.name.trim(),sec:r.sec.trim(),tabs:r.tabs.map(t=>({...t,n:String(t.n||'').trim(),hint:String(t.hint||'').trim()})).filter(t=>t.n||t.o)})).filter(r=>r.id||r.name||r.guide.trim()||r.tabs.some(t=>t.n));
  for(const r of raw){if(!r.name){toast('모듈 이름을 적어 주세요');return}r.tabs=r.tabs.filter(t=>t.n);if(!r.tabs.length)r.tabs=[cf_tab('전체')];const ns=r.tabs.map(t=>t.n);if(new Set(ns).size!==ns.length){toast(`${r.name}: 탭 이름이 겹쳐요`);return}}
  let rows=cf_merge(e,raw),byId=Object.fromEntries(S.mods.map(m=>[m.id,m]));
  /* 작성된 항목이 있는 탭 · 모듈을 지우면 한 번 물어봄 */
  let lost=0,lm=0;rows.forEach(r=>{const m=byId[r.id];if(!m||r.kind==='deal')return;const keep=new Set(r.tabs.map(t=>t.o));(m.tabs||[]).forEach(t=>{if(!keep.has(t.n))lost+=S.rows.filter(x=>x.mod===m.id&&x.tab===t.n).length})});e.del.forEach(id=>{lm+=S.rows.filter(x=>x.mod===id).length});
  if(lm&&!(await ask('항목이 작성된 모듈을 지울까요?',`작성된 ${lm}건도 함께 안 보여요. 양식 수정 맨 아래 '지운 모듈'에서 되살릴 수 있어요.`,'지우기',1)))return;
  if(lost&&!(await ask('항목이 작성된 탭을 지울까요?',`작성된 ${lost}건은 지워지지 않고, 그 탭 이름으로 맨 뒤에 남아 있어요.`,'지우기',1)))return;
  /* 유형을 바꾸면 새 유형에 없는 칸은 안 보임 (글은 그대로 보관) */
  const kn0=rows.map(r=>{const m=byId[r.id];if(!m||m.kind===r.kind)return null;const F=new Set(co_F({kind:r.kind}).map(x=>x[0])),D=r.kind==='deal'?new Set(cf_days(c).map(t=>t.n)):null,k=S.rows.filter(x=>x.mod===m.id&&(D&&!D.has(x.tab)||Object.keys(x.f||{}).some(y=>!F.has(y)&&String(x.f[y]==null?'':x.f[y]).trim()))).length;return k?r.name+' '+k+'건':null}).filter(Boolean);
  if(kn0.length&&!(await ask('유형을 바꿀까요?',`이미 작성된 ${kn0.join(', ')}은 새 유형에 없는 칸이나 탭이 있어 일부가 안 보여요. 유형을 되돌리면 그대로 돌아와요.`,'바꾸기')))return;
  if(lost||lm||kn0.length){rows=cf_merge(e,raw);byId=Object.fromEntries(S.mods.map(m=>[m.id,m]))}
  e.busy=1;cf_paint();cf_hdUp();let ok=true;const put=async p=>{if(ok&&!(await p))ok=false};
  try{
    for(const id of e.del)if(byId[id])await put(S.rows.some(x=>x.mod===id)?W.upd('mods/'+id,{del:Date.now()}):W.del('mods/'+id));
    /* 순서: 원래 자리들을 새 순서대로 다시 나눠 갖고, 새 모듈은 앞 모듈 바로 뒤에 */
    const live=rows.filter(r=>!r.id||byId[r.id]),full=sortedMods().filter(m=>!e.del.includes(m.id)),slots=full.filter(m=>ct(m)&&live.some(r=>r.id===m.id)),seq0=live.filter(r=>r.id),same=e.seq.split(',').filter(id=>seq0.some(r=>r.id===id)).join()===seq0.map(r=>r.id).join(),seq=same?slots.map(m=>seq0.find(r=>r.id===m.id)):seq0,pos=new Map();
    slots.forEach((m,i)=>pos.set(m.id,seq[i]));const order=[],put1=r=>order.push({r,id:r.id});let li=0;
    const news=()=>{while(li<live.length&&!live[li].id)put1(live[li++])};
    if(!slots.length){full.filter(m=>m.kind!=='outro').forEach(m=>order.push({m,id:m.id}));news();full.filter(m=>m.kind==='outro').forEach(m=>order.push({m,id:m.id}))}
    else{let s0=false;full.forEach(m=>{const r=pos.get(m.id);if(!r){order.push({m,id:m.id});return}if(!s0){s0=true;news()}put1(r);li=live.indexOf(r)+1;news()})}
    const ords=[];let prev=null;order.forEach((o,i)=>{const cur=o.id?byId[o.id].ord||0:null;ords[i]=cur});
    /* 순서가 그대로인 것은 번호를 두고, 어긋난 곳부터만 새 번호 */
    let bad=false;const kn=ords.filter(x=>x!=null);for(let i=1;i<kn.length;i++)if(kn[i]<=kn[i-1])bad=true;
    if(bad)order.forEach((o,i)=>{ords[i]=i+1});else order.forEach((o,i)=>{if(ords[i]!=null){prev=ords[i];return}let j=i;while(j<order.length&&ords[j]==null)j++;const nx=j<order.length?ords[j]:(prev||0)+(j-i)+1;ords[i]=(prev||0)+(nx-(prev||0))/(j-i+1);prev=ords[i]});
    const sec0=modSecs();
    /* 새 순서에서 화면의 시간대로 정해지는 구분과 다를 때만 구분을 따로 저장 */
    const ghost=order.map((o,i)=>({...(o.id?byId[o.id]:{id:o.r.k,head:{type:'none'}}),ord:ords[i]})),inh=modInh(ghost);
    for(let i=0;i<order.length&&ok;i++){const o=order[i],r=o.r,m=o.id?byId[o.id]:null,mv=m&&(m.ord||0)!==ords[i];
      if(!r){if(mv)await put(W.upd('mods/'+m.id,{ord:ords[i]}));continue}
      const cl=(KINDS[r.kind]||{}).c,auto=inh[m?m.id:r.k],sec=r.sec===auto&&(!m||m.sec==null)?null:r.sec,ch=!m||cf_sig(r)!==cf_sig(cf_row(m,sec0[m.id])),secCh=m&&sec!==(m.sec==null?null:m.sec);
      if(m&&!ch&&!mv&&!secCh)continue;
      const kc=m&&m.kind!==r.kind,num=v=>+String(v).replace(/\D/g,'')||0,dl=cf_ln({kind:r.kind,max:0},''),ln=num(r.ln);
      const d={name:r.name,kind:r.kind,guide:r.guide.trim(),sub:r.sub,folder:r.folder.trim(),min:r.kind==='look'&&/^\s*0+\s*$/.test(r.min)?-1:num(r.min),ln:ln===dl?0:ln,ord:ords[i],fm:1,upd:Date.now(),tabs:r.kind==='deal'&&(!m||kc)?cf_days(c):r.tabs.map(t0=>{const t=m&&t0.o&&(m.tabs||[]).find(x=>x.n===t0.o)||t0;return {n:t0.n,hint:t0.hint||'',note:t.note||'',...(Array.isArray(t.team)?{team:t.team}:{})}})};
      if(r.kind==='rank')d.max=d.ln||5;else if(kc)d.max=cl==='product'?40:0;
      if(sec!=null)d.sec=sec;
      /* 일자별 유형으로 바꾸기 전의 탭 (유형을 되돌리면 그대로 돌아오게) */
      if(m&&kc&&r.kind==='deal')d.tabs0=m.tabs||[];
      if(!m||kc)d.code=(KINDS[r.kind]||{}).code||'';
      if(!m)await put(W.set('mods/'+nid('m'),{...d,camp:c.id,max:r.kind==='rank'?d.max:cl==='product'?40:0,brandMax:0,head:{type:cl?'mhd':'none',title:r.name,desc:''},xl:[r.sec,r.name].filter(Boolean).join(' '),props:{},set:false}));
      else{
        /* 탭 이름을 바꾸면 이미 작성된 항목도 새 이름으로 옮김 · 바꾼 이름은 ren에 남겨, 그 순간 쓰던 줄과 휴대폰 화면의 예전 탭 이름도 이어지게 (co_rn) */
        const ren=Object.fromEntries(r.tabs.filter(t=>t.o&&t.o!==t.n).map(t=>[t.o,t.n])),rn=Object.keys(ren).length,mvR=rn?S.rows.filter(x=>x.mod===m.id&&ren[x.tab]).map(x=>[x.id,ren[x.tab]]):[];
        if(!ch&&!secCh)await put(W.upd('mods/'+m.id,{ord:ords[i]}));else await put(W.upd('mods/'+m.id,rn?{...d,ren}:d));
        if(rn&&ok){for(let j=0;j<mvR.length&&ok;j+=8){const res=await Promise.all(mvR.slice(j,j+8).map(([id,t])=>W.upd('rows/'+id,{tab:t})));ok=res.every(Boolean)}}}}
    if(!e.only&&e.notes.trim()!==e.notes0.trim())await put(W.upd('camps/'+c.id,{colNotes:L(e.notes)}));
  }finally{e.busy=0}
  if(!ok){cf_paint();cf_hdUp();return}cf_setE(e.cid,null);toast('저장했어요');cf_blur();sched()}
const cf_blur=()=>{const a=document.activeElement;if(a&&a.closest&&a.closest('.cf-ed,.cf-top'))a.blur()};
/* 편집 칸만 다시 그림 · fo: 커서를 둘 칸 */
function cf_paint(fo){const h=$('#cfEdit');if(!h||!cf_E()){sched();return}h.innerHTML=cf_edHTML();cf_stUp();if(fo){const el=h.querySelector(fo);if(el){el.focus();el.scrollIntoView({block:'nearest'})}}}
const cf_dt=e=>!!(e.del.length||e.notes!==e.notes0||e.rows.filter(r=>r.id).map(r=>r.id).join()!==e.seq||e.rows.some(r=>r.id?cf_sig(r)!==e.old[r.id]:r.name||r.guide||r.tabs.some(t=>t.n)));
const cf_dirty=()=>{const e=cf_E();return !!e&&cf_dt(e)};
const cf_at=el=>{const e=cf_E();return e?e.rows.findIndex(r=>r.k===el.dataset.k):-1};

/* ───────── 4. 화면 보며 등록 (상품 · 라이브 화면 왼쪽) ───────── */
const cf_wide=matchMedia('(min-width:1180px)');cf_wide.addEventListener('change',()=>sched());
const cf_can=()=>cf_wide.matches&&(A()||routeOK('plan-camp'))&&co_all().length>0;
const cf_on=()=>cf_can()&&LS.get('cfPh',true)!==false;
const cf_HEAD=`<style id="__cf-css">html{scrollbar-width:none}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}
#__cf{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:0!important;margin:0!important;padding:0!important;z-index:2147483600!important;pointer-events:none!important;font-family:-apple-system,BlinkMacSystemFont,Pretendard,sans-serif;letter-spacing:-.2px}
#__cf div{position:absolute;left:4px;right:4px;box-sizing:border-box;border:2px dashed rgba(10,132,255,.35);border-radius:12px}
#__cf div.h{border-color:#0A84FF;background:rgba(10,132,255,.05)}
#__cf div.s{border:3px solid #0A84FF;background:rgba(10,132,255,.05)}
#__cf b{position:absolute;right:6px;top:-23px;display:flex;gap:6px;align-items:center;max-width:94%;height:27px;padding:0 11px;border-radius:14px;background:#111;color:#fff;font-size:13.5px;font-weight:600;line-height:27px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.25);pointer-events:auto;cursor:pointer}
#__cf b span{overflow:hidden;text-overflow:ellipsis}
#__cf b i{flex:none;font-style:normal;font-weight:700;color:#FF9AA0}#__cf b i.k{color:#8BE3C0}#__cf b i.n{color:#C7C7CC}
#__cf div.s b{background:#0A84FF}#__cf div.s b i{color:#fff}</style>`;
const cf_doc0=()=>{const f=$('#cfFr');if(!f||!f._ok)return null;try{return f.contentDocument}catch(e){return null}};
const cf_phHTML=()=>`<div class="cf-ph"><div class="cf-dv"><div class="cf-vp" id="cfVp"><div class="pc-ld">불러오는 중이에요</div></div>${ph_rail()}</div></div>`;
let cf_T=0;
function cf_load(){const vp=$('#cfVp');if(!vp||!S.got.draft)return;const src=pc_src(),cur=vp.querySelector('iframe:last-of-type');if(cur&&cur.dataset.k===src.k)return;
  if(cur&&!src.draft){if(cf_T)return;cf_T=setTimeout(()=>{cf_T=0;cf_mk()},1200);return}cf_mk()}
function cf_mk(){const vp=$('#cfVp');if(!vp)return;const src=pc_src();vp.querySelectorAll('iframe').forEach(x=>{if(!x._ok)x.remove()});const old=vp.querySelector('iframe'),y=old&&old._ok?old.contentWindow.scrollY:(S.ui.cf_yc===S.cid&&S.ui.cf_y||0);
  let html;try{html=src.draft?src.html:cpDoc(C(),S.mods,S.rows.filter(co_live),S.samp)}catch(e){console.error(e);return}
  const f=document.createElement('iframe');f.title='기획전 화면';f.setAttribute('sandbox','allow-scripts allow-same-origin');f.dataset.k=src.k;f.style.visibility='hidden';
  f.srcdoc=pc_inject(html).replace(PC_HEAD,()=>cf_HEAD);
  const go=()=>{let d;try{d=f.contentDocument}catch(e){return false}if(f._ok||!f.isConnected||!d||d.URL!=='about:srcdoc'||d.readyState==='loading'||!d.body)return !!f._ok;
    f._ok=1;f.id='cfFr';if(old){old.removeAttribute('id');old.remove()}cf_size();f.style.visibility='';/* 같은 모듈을 보던 중이면 스크롤 자리를 그대로 */f._last=old&&old._last?old._last.split('|')[0]+'|':'';cf_wire(f,d,y);return true};
  f.onload=()=>{go();setTimeout(()=>{cf_marks();cf_goSel()},300)};let n=0;const t=()=>{if(!go()&&++n<40&&f.isConnected)setTimeout(t,300)};setTimeout(t,900);vp.appendChild(f)}
function cf_size(){const vp=$('#cfVp'),f=$('#cfFr');if(!vp||!f)return;const k=vp.clientWidth/390;f.style.transform=`scale(${k})`;f.style.height=Math.ceil(vp.clientHeight/k)+'px'}
function cf_wire(f,d,y){const w=f.contentWindow;f._last=f._last||'';
  w.addEventListener('click',e=>cf_click(e),true);
  w.addEventListener('mousemove',e=>{const m=cf_fx(d,e.target)?null:cf_hit(d,e.pageY),id=m?m.id:'';if(f._h===id)return;f._h=id;d.querySelectorAll('#__cf div').forEach(x=>x.classList.toggle('h',x.dataset.id===id));d.documentElement.style.cursor=id?'pointer':''},true);
  let t=0;w.addEventListener('scroll',()=>{S.ui.cf_y=w.scrollY;S.ui.cf_yc=S.cid;clearTimeout(t);t=setTimeout(cf_see,80)},{passive:true});
  if(w.ResizeObserver)new w.ResizeObserver(()=>{clearTimeout(f._r);f._r=setTimeout(()=>{cf_marks();cf_goSel();ph_fix(w)},120)}).observe(d.body);
  ph_index(d,w,i=>cf_sec(i),()=>cf_dim());cf_marks();w.scrollTo(0,y);cf_goSel()}
/* 화면에서 읽은 묶음 ↔ 취합 모듈 짝 맞추기 (종류 · 구분 · 이름 · 탭이 비슷한 순서대로) */
function cf_match(bl){const sec=modSecs(),used=new Set(),out=[];
  const sc=(m,b)=>{const T=(m.tabs||[]).map(t=>t.n);if(cf_grpK(m.kind)!==cf_grpK(b.k))return 0;return 2+(b.g&&sec[m.id]===b.g?3:0)+(b.ti&&(m.name||'').includes(b.ti)?2:0)+(b.l&&(m.name||'').includes(b.l)?1:0)+(b.k==='tabs'?cf_ov(b.t,T)*5:0)};
  const ps=[];co_all().forEach(m=>bl.forEach((b,i)=>{const s=sc(m,b);if(s>=4)ps.push([s,m,i])}));ps.sort((a,b)=>b[0]-a[0]).forEach(([,m,i])=>{if(used.has(m.id)||used.has(i))return;used.add(m.id);used.add(i);out.push({m,b:bl[i]})});return out}
function cf_marks(){const d=cf_doc0();if(!d||!d.body)return;const w=d.defaultView;let ly=d.getElementById('__cf');if(!ly){ly=d.createElement('div');ly.id='__cf';d.documentElement.appendChild(ly)}
  const sel=(co_cur()||{}).id||'';
  d.__all=cf_match(cf_scan(d).blocks).map(({m,b})=>{let t=1e9,z=-1e9;b.els.forEach(e=>{const r=e.getBoundingClientRect();if(r.height>4){t=Math.min(t,r.top);z=Math.max(z,r.bottom)}});return {id:m.id,b,t:t+w.scrollY-6,z:z+w.scrollY+6}}).filter(x=>x.z>x.t&&x.t<1e8&&routeOK(modById(x.id).kind==='live'?'collect-live':'collect-products')).sort((a,b)=>a.t-b.t);
  /* MD: 우리 팀이 작성할 영역만 표시 */
  d.__cf=co_only()?d.__all.filter(x=>co_vt(modById(x.id)).length):d.__all;
  const hot=co_hot(),h=d.__cf.map(x=>{const m=modById(x.id),T=co_vt(m).map(v=>v.t),n=T.reduce((a,t)=>a+co_rowsOf(x.id,t.n).length,0),sh0=T.filter(t=>{const mn=co_tmin(m,t);return mn&&co_rowsOf(m.id,t.n).length<mn}).length;
    return `<div data-id="${esc(x.id)}" class="${sel===x.id?'s':''}" style="top:${x.t}px;height:${x.z-x.t}px"><b><span>${esc(m.name)}</span><i class="${m.set||!sh0?'k':hot?'':'n'}">${m.set?'완료':n?n+'건':'작성 전'}</i></b></div>`}).join('');
  if(ly.__h!==h){ly.__h=h;ly.innerHTML=h}cf_see();cf_dim()}
const cf_hit=(d,y)=>(d.__cf||[]).find(x=>y>=x.t-24&&y<=x.z);
/* 화면에 붙어 따라다니는 것(위쪽 막대 · 맨 위로 버튼)을 눌렀는지 · 영역 안의 탭 줄은 영역으로 봄 */
function cf_fx(d,el){const w=d.defaultView,xs=d.__all||[];for(let n=el;n&&n.nodeType===1&&n!==d.body&&n!==d.documentElement&&n.id!=='__cf';n=n.parentElement){const p=w.getComputedStyle(n).position;if(p==='fixed'||p==='sticky'&&!xs.some(x=>x.b.els.some(b=>b.contains(n))))return true}return false}
/* 그 영역에서 지금 휴대폰 화면에 떠 있는 탭 · 날짜 · LOOK이 표의 몇 번째 탭인지 (모르면 -1) */
function cf_vi(m,x){const el=x.b.els[0],q=s=>[...el.querySelectorAll(s)];
  if(m.kind==='deal')return q('.dt').findIndex(e=>/(^|\s)(sel|on|active)(\s|$)/.test(e.className));
  if(m.kind==='look'){const c=el.getBoundingClientRect(),mid=c.left+c.width/2;let b=-1,bd=1e9;q('.look').forEach((e,i)=>{const r=e.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-mid);if(d<bd){bd=d;b=i}});return b}
  if(x.b.k!=='tabs')return -1;
  const on=q('.tab,[role=tab],button,a,li').find(e=>e.getAttribute('aria-selected')==='true'||/(^|[\s_-])(on|active|selected|current)($|[\s_-])/i.test(String(e.getAttribute('class')||''))),n=on?cf_tx(on):'';
  return n?cf_ti(m,n):-1}
/* 휴대폰 화면의 탭 글자 → 취합 표의 몇 번째 탭인지 (취합에서 탭 이름을 바꿨어도 이어짐) */
const cf_ti=(m,n)=>{n=co_rn(m,n);return (m.tabs||[]).findIndex(t=>t.n===n)};
function cf_click(e){const d=cf_doc0();if(!d)return;const el=e.target.closest?e.target:e.target.parentElement,pill=el&&el.closest('#__cf [data-id]'),x=pill?(d.__cf||[]).find(y=>y.id===pill.dataset.id):cf_hit(d,e.pageY),a=el&&el.closest('a');
  if(d.__mute)return;if(a||pill)e.preventDefault();if(!pill&&cf_fx(d,el))return;if(!x){if((d.__all||[]).some(y=>e.pageY>=y.t&&e.pageY<=y.z))toast('다른 팀이 작성하는 영역이에요');return}const m=modById(x.id);if(!m)return;
  if(cf_E()&&$('#cfEdit')){e.preventDefault();toast('양식 수정을 마친 뒤 눌러 주세요');return}
  let i=null;const tb=el&&el.closest('.tab,[role=tab]')||(x.b.k==='tabs'&&x.b.els[0].contains(el)?el.closest('button,a,li'):null);
  if(tb)i=cf_ti(m,cf_tx(tb));
  else if(m.kind==='look'){const l=el.closest('.look');if(l)i=[...l.parentNode.children].indexOf(l)}
  else if(m.kind==='deal'){const l=el.closest('.dt');if(l)i=[...l.parentNode.children].indexOf(l)}
  const go=()=>{
    /* MD가 다른 팀 탭을 누르면 우리 팀 탭을 엶 */
    if(i!=null&&i>=0&&!co_vt(m).some(v=>v.i===i)){const t=modTabs(m)[i];toast(t?`${t.n} 탭은 ${co_ts(t).join(' · ')}이 작성해요`:'없는 탭이에요');i=null}
    /* 탭을 모르면 비워 둠 → 휴대폰 화면도 표와 같은 탭으로 바뀜 */
    const f=$('#cfFr');if(!f)return;f._last=m.id+'|'+(i!=null&&i>=0?i:'');openMod(m.id,i!=null&&i>=0?i:null)};
  /* 상품 · 날짜 화살표를 누르면 화면이 바뀐 다음, 지금 떠 있는 탭의 표를 엶 */
  if(i!=null&&i>=0||pill){go();return}
  setTimeout(()=>{const v=cf_vi(m,x);i=v>=0?v:null;go()},0)}
/* 구성 목록의 i번째 구역에 있는 취합 모듈들 (시간대는 아래 소제목까지 포함) */
function cf_in(i){const ix=$('#phIx'),d=cf_doc0(),xs=ix&&ix._items;if(!xs||!xs[i]||!d||!d.__cf)return [];const y=ix._y(xs[i].el),nx=xs.slice(i+1).find(x=>x.lv<=xs[i].lv),z=nx?ix._y(nx.el):1e9;return d.__cf.filter(m=>m.t+8>=y-4&&m.t+8<z)}
/* 구성 목록을 누르면 화면이 그 자리로 가고, 오른쪽 칸도 그 모듈로 */
function cf_sec(i){const x=cf_in(i)[0];if(!x||(cf_E()&&$('#cfEdit')))return;const f=$('#cfFr'),m=modById(x.id),v=cf_vi(m,x),j=v>=0&&co_vt(m).some(q=>q.i===v)?v:null;if(f)f._last=x.id+'|'+(j!=null?j:'');openMod(x.id,j)}
function cf_dim(){const ix=$('#phIx');if(ix)ix.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('z',!cf_in(i).length))}
/* 오른쪽에서 고른 모듈 · 탭으로 화면도 이동 */
function cf_goSel(){const f=$('#cfFr'),d=cf_doc0();if(!f||!d||!d.__cf)return;const id=(co_cur()||{}).id||'';if(!id){f._last='';return}const m=modById(id),x=d.__cf.find(y=>y.id===id);if(!m||!x)return;const i=co_tabI(m),k=id+'|'+i;if(f._last===k)return;const same=f._last.split('|')[0]===id;f._last=k;
  const n=(modTabs(m)[i]||{}).n,bs=[...x.b.els[0].querySelectorAll('.tab,[role=tab],button,a,li')].filter(b=>co_rn(m,cf_tx(b))===n);if(x.b.k!=='grid'&&bs[0]){d.__mute=1;try{bs[0].click()}catch(e){}d.__mute=0;cf_marks()}
  if(m.kind==='deal'){const b=x.b.els[0].querySelectorAll('.dt')[i];if(b){d.__mute=1;b.click();d.__mute=0}}
  if(m.kind==='look'){const bx=x.b.els[0],L=[...bx.querySelectorAll('.look')];if(L[i]&&cf_vi(m,x)!==i)bx.scrollTo({left:L[i].offsetLeft-L[0].offsetLeft,behavior:'smooth'})}
  if(!same){const w=d.defaultView;ph_go(w,()=>{const z=d.__cf.find(z=>z.id===id)||x;let t=1e9;z.b.els.forEach(e=>{const r=e.getBoundingClientRect();if(r.height>4)t=Math.min(t,r.top)});return t<1e8?t+w.scrollY-96:z.t-90})}}
/* 목록에서 지금 화면에 보이는 모듈 표시 */
function cf_see(){const d=cf_doc0();if(!d)return;const w=d.defaultView,y=w.scrollY+w.innerHeight*.35,x=(d.__cf||[]).filter(z=>z.t<=y).pop();document.querySelectorAll('.co-mr[data-id]').forEach(t=>t.classList.toggle('see',!!x&&t.dataset.id===x.id))}
window.addEventListener('resize',()=>{cf_size()});

/* ───────── 스크롤 막대 · 구성 바로가기 (캠페인 기획 · 상품 공용) ─────────
   w: 문서 창(iframe) 또는 스크롤되는 요소 */
/* 문서 맨 위에 붙어 따라다니는 막대의 높이 (한 번만 잼) */
function ph_top(d){if(d.__top==null){const w=d.defaultView,H=d.documentElement.scrollHeight;let h=0;d.querySelectorAll('body *').forEach(e=>{const s=w.getComputedStyle(e);if(s.position!=='sticky'&&s.position!=='fixed'||s.top!=='0px'||s.display==='none')return;const r=e.getBoundingClientRect(),p=e.parentElement;if(r.width>w.innerWidth*.6&&r.height>20&&r.height<140&&(s.position==='fixed'||p.getBoundingClientRect().height>H*.6))h=Math.max(h,r.height)});d.__top=h}return d.__top}
const ph_v=w=>w.document?{y:()=>w.scrollY,max:()=>Math.max(1,w.document.documentElement.scrollHeight-w.innerHeight),h:()=>w.innerHeight,to:(y,s)=>w.scrollTo({top:y,behavior:s?'smooth':'auto'})}:{y:()=>w.scrollTop,max:()=>Math.max(1,w.scrollHeight-w.clientHeight),h:()=>w.clientHeight,to:(y,s)=>w.scrollTo({top:y,behavior:s?'smooth':'auto'})};
/* 부드럽게 이동하고, 이미지가 늦게 떠 자리가 밀렸거나 멈췄으면 정확한 자리로 다시 맞춤 (그 사이 직접 스크롤하면 그만둠) */
function ph_go(w,yf){const v=ph_v(w),t=w.__go=(w.__go||0)+1,at=()=>Math.min(v.max(),Math.max(0,yf()));const stop=()=>{w.__go++};['wheel','pointerdown','touchstart'].forEach(e=>w.addEventListener(e,stop,{once:true,passive:true}));w.__want={t,f:at,at:Date.now()};const y0=at(),dy=y0-v.y();if(Math.abs(dy)>v.h()*3)v.to(y0-Math.sign(dy)*v.h()*.5);v.to(y0,true);
  [700,1500,3000].forEach(ms=>setTimeout(()=>{if(w.__go===t){const y=at();if(Math.abs(v.y()-y)>3)v.to(y)}if(w.__phL)w.__phL()},ms))}
/* 이미지가 뜨면서 길이가 바뀔 때마다 가려던 자리로 다시 맞춤 */
function ph_fix(w){const q=w.__want,s=q?Date.now()-q.at:0;if(!q||q.t!==w.__go||s<450||s>9000)return;const v=ph_v(w),y=q.f();if(Math.abs(v.y()-y)>3)v.to(y)}
function ph_track(tr,w,on){if(!tr)return;const v=ph_v(w),th=tr.firstElementChild;if(w.__phL)w.removeEventListener('scroll',w.__phL);
  const up=()=>{if(!tr.isConnected)return;tr.style.visibility=v.max()>2?'':'hidden';const H=tr.clientHeight,r=v.h()/(v.max()+v.h()),t=Math.max(36,H*r);th.style.height=t+'px';th.style.transform=`translateY(${(H-t)*Math.min(1,v.y()/v.max())}px)`;if(on)on()};
  tr._up=up;tr.onpointerdown=e=>{e.preventDefault();w.__go=(w.__go||0)+1;if(w.document)w.document.__pcu=1;const b=tr.getBoundingClientRect(),k=th.getBoundingClientRect(),inT=e.target===th,off=inT?e.clientY-k.top:k.height/2;
    const mv=x=>v.to((x.clientY-b.top-off)/Math.max(1,b.height-k.height)*v.max());if(!inT)mv(e);tr.classList.add('drag');try{tr.setPointerCapture(e.pointerId)}catch(x){}tr.onpointermove=mv;tr.onpointerup=tr.onpointercancel=()=>{tr.onpointermove=null;tr.classList.remove('drag')}};
  w.__phL=up;w.addEventListener('scroll',up,{passive:true});up();[400,1500,4000].forEach(t=>setTimeout(up,t))}
/* root: 문서 또는 shadow root */
function ph_index(root,w,pick,made){const tr=$('#phTr'),ix=$('#phIx');if(!tr||!ix)return;const v=ph_v(w),base=w.document?0:null,yOf=el=>{const r=el.getBoundingClientRect();if(base===0)return r.top+v.y();const b=w.getBoundingClientRect();return (r.top-b.top)/(b.height/w.offsetHeight||1)+v.y()};let items=[],sig='',lk=-1;
  const build=()=>{if(!ix.isConnected)return;try{items=cf_scan(root).nav.filter(x=>x.t||x.g)}catch(e){items=[]}
    const h=items.map((x,i)=>`<button type="button" class="${x.lv?'s':''}" data-i="${i}" title="${esc([x.g,x.t].filter(Boolean).join(' '))}">${x.g?`<b>${esc(x.g)}</b>`:''}${x.g?esc(x.t):x.lv?esc(x.t):`<b>${esc(x.t)}</b>`}</button>`).join('');if(h!==sig){sig=h;ix.firstElementChild.innerHTML=h;lk=-1}mark();ix._items=items;ix._y=yOf;if(made)made()};
  const bx0=ix.firstElementChild,edge=()=>{ix.classList.toggle('mu',bx0.scrollTop>4);ix.classList.toggle('md',bx0.scrollTop+bx0.clientHeight<bx0.scrollHeight-4)};bx0.onscroll=edge;
  const mark=()=>{edge();const y=v.y()+80;let k=-1;items.forEach((x,i)=>{if(yOf(x.el)<=y)k=i});if(v.max()>40&&v.y()>=v.max()-2)k=items.length-1;const bs=ix.querySelectorAll('button');bs.forEach((b,i)=>b.classList.toggle('on',i===k));if(k===lk)return;lk=k;const b=bs[k],bx=ix.firstElementChild;if(b&&(b.offsetTop<bx.scrollTop+20||b.offsetTop+b.offsetHeight>bx.scrollTop+bx.clientHeight-20))bx.scrollTop=b.offsetTop-bx.clientHeight/2};
  ix.onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=items[+b.dataset.i];if(!x)return;const d=w.document;if(d)d.__pcu=1;ph_go(w,()=>yOf(x.el)-(d?ph_top(d)+8:52));if(pick)pick(+b.dataset.i)};
  build();ph_track(tr,w,mark);[700,2500].forEach(t=>setTimeout(build,t))}
const ph_rail=()=>'<div class="ph-tr" id="phTr"><i></i></div><nav class="ph-ix" id="phIx" aria-label="구성 바로가기"><div></div></nav>';

/* ───────── 상품 · 라이브 화면 등록 ───────── */
const cf_lay=()=>[S.cid,ROLE(),S.as||'-',cf_on()?1:0,DESK.matches?1:0].join('|');
const cf_wrap=body=>`<div class="cf-g${cf_on()?' p':''}" data-cflay="${esc(cf_lay())}">${cf_on()?cf_phHTML():''}<section class="co-pane" id="cfR" aria-label="취합">${body}</section></div>`;
/* 왼쪽 화면(iframe)이 떠 있으면 그대로 두고 나머지만 바꿈 */
const cf_lv={can:()=>{const g=$('#app [data-cflay]');return cf_on()&&!!C()&&!!g&&g.dataset.cflay===cf_lay()&&!!$('#cfVp')},
  patch:()=>{const p=co_parts(),hd=$('#app > header.lt');if(hd&&hd.outerHTML!==p.head)hd.outerHTML=p.head;$('#cfR').innerHTML=p.body;co_after();cf_after()}};
['collect-products','collect-live'].forEach(r=>{LIVE[r]=cf_lv;AFTER[r]=()=>{co_after();cf_after()}});
function cf_after(){if(cf_on()){cf_load();cf_marks();cf_goSel()}}

Object.assign(ACT,{
  cfPh:()=>{co_blur();LS.set('cfPh',!cf_on());sched()},
  cfEdit:async el=>{const id=el.dataset.id||'',e=cf_E();if(e&&(e.only||'')!==id&&cf_dirty()&&!(await ask('다른 곳에서 고치던 양식을 버릴까요?','저장하지 않은 내용이 있어요.','버리기',1)))return;co_blur();cf_open(id)},
  cfBlank:()=>cf_open('',1),
  cfAuto:()=>cf_auto(),
  cfTpl:async()=>{const c=C();if(!c||!A()||S.ro||cf_auto.b||co_all().length)return;cf_auto.b=1;try{if(await cf_create(cf_tplMods(c),c.id,S.mods.length?Math.max(...S.mods.map(m=>m.ord||0)):0))toast(`취합 표 ${CF_TPL.length}개를 만들었어요`)}finally{cf_auto.b=0}},
  cfCancel:async()=>{const cid=S.cid;if(cf_dirty()&&!(await ask('고친 내용을 버릴까요?','','버리기',1)))return;cf_blur();cf_setE(cid,null);sched()},
  /* 지운 모듈 되살리기 (누르는 즉시 · 원래 자리로) */
  cfBack:async el=>{const e=cf_E(),m=(S.modX||[]).find(x=>x.id===el.dataset.id);if(!e||!m||!(await W.upd('mods/'+m.id,{del:0})))return;S.modX=(S.modX||[]).filter(x=>x.id!==m.id);if(!S.mods.some(x=>x.id===m.id))S.mods.push({...m,del:0});if(e.rows.some(r=>r.id===m.id)){cf_paint();return}
    const r=cf_row(m,modSecs()[m.id]),od=x=>(S.mods.find(y=>y.id===x.id)||{}).ord||0,i=e.rows.findIndex(x=>x.id&&od(x)>(m.ord||0)),at=i<0?e.rows.length:i;e.rows.splice(at,0,r);e.old[m.id]=cf_sig(r);e.base[m.id]=JSON.parse(JSON.stringify(r));
    const q=e.seq.split(',').filter(Boolean),pv=e.rows.slice(0,at).reverse().find(x=>q.includes(x.id));q.splice(pv?q.indexOf(pv.id)+1:0,0,m.id);e.seq=q.join();cf_paint();const n=document.querySelector(`[data-e="${r.k}"]`);if(n)n.scrollIntoView({block:'center'});toast('모듈을 되살렸어요')},
  cfSave:()=>cf_save(),
  cfAdd:el=>{const e=cf_E();if(!e)return;const i=el.dataset.k?cf_at(el):-1,r=cf_new((e.rows[i]||{}).sec||'');e.rows.splice(i+1,0,r);cf_paint(`[data-k="${r.k}"][data-cf="${r.sec?'name':'sec'}"]`)},
  cfDel:el=>{const e=cf_E(),i=cf_at(el);if(i<0)return;const [r]=e.rows.splice(i,1);if(r.id)e.del.push(r.id);cf_paint();
    if(r.id||r.name||r.tabs.some(t=>t.n))toast('모듈을 지웠어요',{t:'되돌리기',f:()=>{if(cf_E()!==e||e.busy||e.rows.includes(r))return;e.rows.splice(Math.min(i,e.rows.length),0,r);e.del=e.del.filter(x=>x!==r.id);cf_paint()}})},
  cfMv:el=>{const e=cf_E(),i=cf_at(el),j=i+(+el.dataset.d);if(i<0||j<0||j>=e.rows.length)return;const [r]=e.rows.splice(i,1);e.rows.splice(j,0,r);cf_paint();const n=document.querySelector(`[data-e="${r.k}"]`);if(n)n.scrollIntoView({block:'nearest'})},
  cfTabAdd:el=>{const e=cf_E(),i=cf_at(el);if(i<0)return;const j=+el.dataset.j+1;e.rows[i].tabs.splice(j,0,{n:'',hint:''});cf_paint(`[data-k="${e.rows[i].k}"][data-cf="tn"][data-j="${j}"]`)},
  cfTabDel:el=>{const e=cf_E(),i=cf_at(el);if(i<0)return;const r=e.rows[i],j=+el.dataset.j,[t]=r.tabs.splice(j,1);cf_paint();
    if(t&&t.n)toast('탭을 지웠어요',{t:'되돌리기',f:()=>{if(cf_E()!==e||e.busy||!e.rows.includes(r)||r.tabs.includes(t))return;r.tabs.splice(Math.min(j,r.tabs.length),0,t);cf_paint()}})},
  /* 화면에는 있는데 취합 표에는 없는 구성만 편집 칸에 더함 (완료를 눌러야 저장) */
  cfPull:async()=>{const e=cf_E(),c=C();if(!e||!S.draft)return;toast('화면에서 구성을 읽고 있어요');const ds=await cf_read(S.draft.html,c);if(cf_E()!==e)return;if(!ds.length){cf_none();return}
    const have=r=>e.rows.some(x=>cf_grpK(x.kind)===cf_grpK(r.kind)&&(x.name===r.name||(r.kind==='tabs'&&cf_ov(r.tabs.map(t=>t.n),x.tabs.map(t=>t.n))>=.5)||(r.kind!=='tabs'&&x.sec===r.sec)));
    let n=0,at=-1;ds.forEach(d=>{const i=e.rows.findIndex(x=>cf_grpK(x.kind)===cf_grpK(d.kind)&&x.name===d.name);if(have(d)){if(i>=0)at=i;return}const r={...cf_new(d.sec),name:d.name,kind:d.kind,guide:d.guide,min:d.min||'',tabs:d.tabs.map(t=>({n:t.n,hint:t.hint}))};if(at<0)at=e.rows.map(x=>x.sec).lastIndexOf(d.sec);if(at<0)at=e.rows.length-1;e.rows.splice(++at,0,r);n++});
    cf_paint();toast(n?`새 구성 ${n}개를 넣었어요. 확인 후 완료를 눌러 주세요`:'새로 생긴 구성이 없어요')}});
document.addEventListener('input',e=>{const t=e.target,k=t&&t.dataset&&t.dataset.cf,E=k&&cf_E();if(!E)return;if(k==='notes'){E.notes=t.value;cf_stUp();return}const r=E.rows[cf_at(t)];if(!r)return;if(k==='tn'||k==='th'){const x=r.tabs[+t.dataset.j];if(x)x[k==='tn'?'n':'hint']=t.value}else r[k]=t.value;cf_stUp()});
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.cf==='kind'&&cf_E()){const r=cf_E().rows[cf_at(t)];if(r){const m=S.mods.find(x=>x.id===r.id);if(m&&m.kind==='deal'&&t.value!=='deal'&&(m.tabs0||[]).length&&!r.t0){r.t0=1;r.tabs=m.tabs0.map(x=>({...x,o:x.n}))}r.kind=t.value;r.ln='';cf_paint()}}});
/* 편집 칸에서 버튼을 누를 때 커서가 먼저 빠져 화면이 다시 그려지는 것 막음 */
document.addEventListener('mousedown',e=>{const b=e.target.closest&&e.target.closest('#cfEdit button');if(b)e.preventDefault()});
document.addEventListener('keydown',e=>{const t=e.target;if(!t||!t.dataset||!t.dataset.cf||e.isComposing||e.keyCode===229||e.key!=='Enter'||t.tagName==='TEXTAREA')return;e.preventDefault();if(t.dataset.cf==='tn'){const b=t.closest('.cf-t').nextElementSibling;if(b&&t.value.trim())ACT.cfTabAdd(b)}else t.blur()});
window.addEventListener('beforeunload',e=>{if(Object.values(S.ui.cf_es||{}).some(cf_dt)){e.preventDefault();e.returnValue=''}});
