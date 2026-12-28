/* v-ad.js — 광고 신청 (route 'slots-ad') · 앱푸시 · LMS · 카톡플친
   위에서 하나를 고르면 왼쪽은 신청 양식, 오른쪽은 예시(또는 내가 쓴 글 미리보기)
   처음에는 보기 상태, 오른쪽 위 '수정'을 누르면 그 자리에서 바로 적고 자동 저장 · 다 쓰면 '신청 글 복사' → 팀즈에 붙여 넣기 → '신청 완료로 표시'
   신청 글 = slots/{기획전 id}_ad_{push|lms|kko} {camp, kind:'ad', ch, txt 문구, url 링크(없으면 콘텐츠 ID로 만든 주소), tgm 타겟 직접 지정, tg 타겟,
             img 이미지, ti 타이틀, body 본문, sb 서브 기획전 {이름표:{ti, tx, img, url, o 순서, del 지움}} (한 사람이 고치는 동안 다른 사람이 지우거나 넣어도 섞이지 않게), ok 신청 완료, okH 신청할 때의 글(그 뒤에 바뀌었는지 비교), upd}
   담당자 · 신청 방법 = samp/_ad {who:{push…}, how:{push…}} · 늘 같아서 모든 기획전이 함께 씀 (사람 이름은 코드에 적지 않음 · GitHub은 누구나 볼 수 있음)
   메모 = camps.adMemo */
css(`
/* 위 세 칸 · 무엇을 · 누구에게 · 어디까지 했는지 */
.ad-t{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0 0 28px}
.ad-t button{display:grid;grid-template-columns:42px minmax(0,1fr) auto;align-items:center;gap:0 14px;min-height:78px;padding:14px 20px 14px 18px;border:0;border-radius:16px;background:var(--pn);box-shadow:inset 0 0 0 1px var(--ln);color:inherit;text-align:left;transition:box-shadow .15s}
.ad-t button:hover{box-shadow:inset 0 0 0 1px light-dark(#C9CCD2,#48484A)}
.ad-t button.on{box-shadow:inset 0 0 0 2px var(--tint)}
.ad-t .i{display:grid;place-items:center;width:42px;height:42px;border-radius:11px;background:var(--fill)}
.ad-t .on .i{background:var(--tint);color:var(--on)}
.ad-t .i svg{width:22px;height:22px}
.ad-t b,.ad-t small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ad-t b{font-size:17px;font-weight:700;line-height:24px;letter-spacing:-.3px}
.ad-t small{font-size:14px;line-height:20px;color:var(--ink2)}
/* 왼쪽 양식 · 오른쪽 예시 */
.ad-g{display:grid;grid-template-columns:minmax(0,1fr) 440px;gap:32px;align-items:start}
.ad-f{--k:140px;padding:24px 28px 14px}
.ad-h{display:flex;align-items:center;gap:8px;min-height:32px;margin-bottom:12px}
.ad-h h2{flex:1;margin:0;font-size:18px;line-height:26px;font-weight:700;letter-spacing:-.3px}
.ad-h .co-mb[hidden]{display:none}
.ad-w{margin:0 0 12px;padding:10px 14px;border-radius:10px;background:light-dark(#FFF0F1,#3A1517);color:var(--red);font-size:14.5px;font-weight:600;line-height:21px}
.ad-r{display:grid;grid-template-columns:var(--k) minmax(0,1fr);gap:0 20px;padding:16px 0;border-top:1px solid var(--ln)}
.ad-k{padding-right:4px;font-size:14.5px;font-weight:500;line-height:26px;color:var(--ink2)}
.ad-k small{display:block;font-size:13px;font-weight:400;line-height:19px}
.ad-v{max-width:720px;font-size:16px;line-height:26px;white-space:pre-wrap;overflow-wrap:anywhere}
.ad-v a{color:light-dark(#0A66D8,#5AA9FF);text-decoration:none}.ad-v a:hover{text-decoration:underline}
.ad-f.gx .ad-r{padding:12px 0}
.ad-f.gx .ad-k{line-height:36px}.ad-f.gx .ad-k small{margin-top:-4px}
/* 적는 칸은 줄 끝까지 (보기의 글은 읽기 좋은 너비까지만) */
.ad-f.gx .ad-v{max-width:none;white-space:normal}
.ad-ta{display:block;width:100%;min-height:108px;margin:0;padding:10px 12px;border:0;border-radius:8px;background:var(--fill);color:var(--ink);font-size:16px;line-height:1.6;resize:none;overflow:hidden;overflow-wrap:anywhere;field-sizing:content;outline:none;transition:background .12s,box-shadow .12s}
.ad-ta.l{min-height:420px}
.ad-ta.u{min-height:36px;padding:5px 12px;line-height:26px;border-radius:7px}
.ad-ta::placeholder{color:var(--ink3)}
.ad-ta:focus{background:var(--pn);box-shadow:0 0 0 1.5px var(--tint)}
.ad-n{margin:6px 2px 0;font-size:13.5px;line-height:20px;color:var(--ink2)}
.ad-c{display:flex;flex-wrap:wrap;gap:0 14px;margin:6px 2px 0;font-size:13.5px;line-height:20px;color:var(--ink2);font-variant-numeric:tabular-nums}
.ad-c .r{color:var(--red);font-weight:600}
.ad-seg+.ad-ta{margin-top:10px}
.ad-seg button{height:30px;padding:0 16px;font-size:14px;line-height:30px}
/* 서브 기획전 */
.ad-s{margin:0 0 10px;padding:12px 16px 16px;border-radius:12px;box-shadow:inset 0 0 0 1px var(--ln)}
.ad-s p{display:flex;align-items:center;justify-content:space-between;margin:0 0 6px;font-size:14.5px;font-weight:600;line-height:24px}
.ad-s p button{width:24px;height:24px}
.ad-s div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px}
.ad-s label{display:block;min-width:0}.ad-s small{display:block;margin:0 2px 4px;font-size:13px;line-height:18px;color:var(--ink2)}
.ad-s .ad-ta{font-size:15px}
.ad-sv{margin:0;padding:0;list-style:none}
.ad-sv li+li{margin-top:12px}
.ad-sv b{display:block;font-weight:600}.ad-sv span{display:block;color:var(--ink2);font-size:15px;line-height:24px}
.ad-0{padding:36px 0 40px;border-top:1px solid var(--ln);text-align:center;color:var(--ink2);font-size:15.5px}
.ad-0 button{margin-top:14px}
/* 양식 아래 메모 */
.ad-m{min-width:0}.ad-m>.sl-m{margin-top:20px}
/* 오른쪽 · 페이지를 내려도 따라오고 안에서 따로 내려 봄 */
.ad-x{min-width:0}
.ad-x .ad-h{margin-bottom:6px}
.ad-l{display:grid;gap:26px;padding:6px 6px 24px}
.ad-e>header{display:flex;align-items:center;gap:8px;min-height:32px;margin:0 0 8px}
.ad-e>header b{flex:1;font-size:14.5px;font-weight:600;line-height:20px;color:var(--ink2);overflow-wrap:anywhere}
.ad-e>header .ov{flex:none;font-size:13px;line-height:20px;color:var(--ink2)}
.ad-e>header .co-mb{height:28px;padding:0 12px;font-size:13px}
@media (min-width:900px){.ad-x{position:sticky;top:96px;display:flex;flex-direction:column;max-height:calc(var(--vh) - 116px)}
 .ad-l{overflow-y:auto;scrollbar-width:thin;margin:0 -6px;-webkit-mask-image:linear-gradient(#000 calc(100% - 28px),transparent);mask-image:linear-gradient(#000 calc(100% - 28px),transparent)}}
/* 말풍선 · 받는 사람 화면처럼 */
.ad-hi{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:11px;background:#0B0B0C;color:#fff;font:400 20px/1 Federo,sans-serif;letter-spacing:-.5px}
.ad-b{border-radius:16px;background:var(--pn);box-shadow:0 1px 2px rgba(0,0,0,.05),0 4px 16px rgba(0,0,0,.05);color:var(--ink);font-size:15px;line-height:23px;overflow-wrap:anywhere;white-space:pre-wrap}
.ad-b p{margin:0}
.ad-b.p{display:flex;gap:12px;padding:14px 16px 16px;white-space:normal}
.ad-b.p>div{flex:1;min-width:0}
.ad-b.p .h{display:flex;justify-content:space-between;font-size:13px;line-height:18px;color:var(--ink2)}
.ad-b.p .t{font-weight:600}.ad-b.p .x{white-space:pre-wrap}
.ad-b.m{padding:16px 18px;border-bottom-left-radius:5px}
.ad-kk{display:flex;gap:10px}
.ad-kk>div{flex:1;min-width:0}
.ad-kk[data-a]{cursor:zoom-in}.ad-kk[data-a]:hover .ad-b{box-shadow:0 1px 2px rgba(0,0,0,.08),0 8px 24px rgba(0,0,0,.12)}
.ad-kk .h{margin:0 0 6px;font-size:13.5px;line-height:18px;color:var(--ink2)}
.ad-b.k{overflow:hidden;white-space:normal}
.ad-b.k .im{display:grid;place-content:center;gap:2px;min-height:128px;padding:18px;background:light-dark(#E9ECEF,#2C2C2E);text-align:center;font-size:14px;line-height:20px;color:light-dark(#3C3C43,#D1D1D6)}
.ad-b.k .im b{font-size:18px;line-height:26px;font-weight:700;color:var(--ink)}
.ad-b.k .im svg{width:22px;height:22px;margin:0 auto 4px;color:var(--ink3)}
.ad-b.k .ti{padding:16px 18px 0;font-size:16px;font-weight:600;line-height:24px}
.ad-b.k .bo{padding:12px 18px 18px;white-space:pre-wrap}
.ad-b.k .ti+.bo{margin-top:12px;padding-top:12px;position:relative}.ad-b.k .ti+.bo::before{content:'';position:absolute;top:0;left:18px;right:18px;border-top:1px solid var(--ln)}
.ad-b.k .bt{margin:0 18px 18px;height:40px;border-radius:8px;background:var(--fill);text-align:center;font-size:14.5px;line-height:40px}
.ad-b.k.s .im{margin:14px 18px 0;border-radius:6px}.ad-b.k.s .bo{padding-top:10px}
.ad-b.k.s .su{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px;padding:0 18px 20px}.ad-b.k.s .im+.su{padding-top:18px}
.ad-b.k.s .su .im{margin:0 0 8px;min-height:104px;padding:10px}
.ad-b.k.s .su b,.ad-b.k.s .su span{display:block;font-size:14.5px;line-height:21px}.ad-b.k.s .su b{font-weight:600}.ad-b.k.s .su span{color:var(--ink2);font-size:13.5px;line-height:19px}
.ad-pic{display:block;width:100%;height:auto;border-radius:12px;background:var(--fill)}
/* 처음 한 번 · 데이터 파일 올리기 */
.ad-im{display:flex;align-items:center;gap:12px;margin:-8px 0 24px;padding:12px 14px 12px 20px;border-radius:14px;background:var(--pn);box-shadow:inset 0 0 0 1px var(--ln);font-size:15px;line-height:22px}
.ad-im span{flex:1}
.ad-im label{cursor:pointer}
@media (min-width:900px) and (max-width:1599px){.ad-g{grid-template-columns:minmax(0,1fr) 372px;gap:24px}.ad-f{--k:116px;padding:22px 28px 12px}.ad-r{gap:0 16px}
 .ad-t button{padding:12px 14px;gap:0 12px}}
/* 창을 반으로 나눠 쓸 때: 양식이 좁아지지 않게 미리보기를 아래로 */
@media (min-width:900px) and (max-width:1199px){.ad-g{grid-template-columns:minmax(0,1fr)}.ad-x{position:static;max-width:440px;max-height:none!important}.ad-l{overflow:visible;-webkit-mask-image:none;mask-image:none}.ad-t.sl-5{grid-template-columns:repeat(3,minmax(0,1fr))}
 /* 위 세 칸의 이름이 잘리지 않게 그림을 뺌 (광고 · DA) */
 .ad-t:not(.sl-5) button{grid-template-columns:minmax(0,1fr) auto}.ad-t:not(.sl-5) .i{display:none}}
@media (max-width:899px){
 .ad-t{gap:8px;margin:16px 0 20px}.ad-t button{grid-template-columns:1fr;justify-items:center;gap:6px 0;min-height:0;padding:14px 6px 12px;text-align:center}
 .ad-t .i{width:38px;height:38px}.ad-t b{font-size:15px;line-height:20px}.ad-t small{display:none}.ad-t .sl-st{justify-self:center;height:22px;padding:0 9px;font-size:12px}
 .ad-g{display:flex;flex-direction:column;align-items:stretch;gap:0}.ad-m{display:contents}.ad-m>.sl-m{order:3;margin-top:32px}.ad-f{padding:16px}.ad-h{flex-wrap:wrap}.ad-f .ad-h h2{flex:1 0 100%}
 .ad-r{display:block}.ad-f.gx .ad-k{line-height:24px;margin-bottom:6px}.ad-f.gx .ad-k small{display:inline;margin:0 0 0 6px}
 .ad-x{margin-top:28px}.ad-l{padding:6px 0 0}.ad-s div{grid-template-columns:1fr}.ad-im{margin:0 0 20px;flex-wrap:wrap}.ad-im span{flex:1 0 100%}}
`);
const AD={
  push:{t:'앱푸시',ic:sv('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 2H4.400z"/><path d="M10 20.700a2.200 2.200 0 0 0 4 0"/>'),how:'팀즈 채널 1) 앱푸시에 쓰레드로 등록'},
  lms:{t:'LMS',ic:sv('<path d="M4.500 6.500a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8.500a2 2 0 0 1-2 2H11L6.500 20.500V17a2 2 0 0 1-2-2z"/><path d="M8.500 9h7M8.500 12.500h4.500"/>'),how:'팀즈 채널 2) LMS에 쓰레드로 등록'},
  kko:{t:'카톡플친',ic:sv('<path d="M12 4.500c4.800 0 8.600 2.900 8.600 6.700s-3.800 6.700-8.600 6.700c-.8 0-1.500-.1-2.200-.2L6 20.300l.8-3.700c-2.100-1.200-3.400-3.200-3.400-5.400 0-3.800 3.800-6.700 8.600-6.700z"/>'),how:'팀즈 채널 3) 카톡플친에 쓰레드로 등록'}};
const AD_K=Object.keys(AD),AD_TG='해당 카테고리 최근 구매고객 약 2만명',AD_ML={ti:20,body:164,br:2,sub:3};
/* 처음 한 번 · 데이터 파일 올리기 (광고 · DA 화면에 같이) · 파일에 든 HiHi 2027!에서만, 아직 안 적은 양식(left)이 있을 때
   수정하는 동안에는 누르기 전에 보이던 그대로 (양식이 위아래로 움직이지 않게) */
const ad_impH=(left,ed)=>(ed?S.ui.ad_im:S.ui.ad_im=left)&&S.cid==='hihi2027'&&STAFF()&&PF&&PF.importFile?'<div class="ad-im"><span>받은 데이터 파일로 담당자와 이번 기획전 문구를 한 번에 넣을 수 있어요</span><label class="co-mb k">파일 올리기<input type="file" accept=".json,application/json" hidden data-adfile></label></div>':'';
const AD_PIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="5" width="17" height="14" rx="2.200"/><path d="M4 16.500l4.500-4.500 3.500 3.500 3-3 5 5"/><circle cx="15.500" cy="9.300" r="1.300"/></svg>';

/* ───────── 예시 · 지난 광고 문구 (카톡플친은 받은 메시지 화면에서 글만 옮김) · im 이미지에 적힌 문구 · bt 버튼 ───────── */
const AD_EX={
  push:[{n:'Holiday Week',txt:`[Holiday Week] 연말을 더욱 특별하게 ✨
인기 컨템포러리 브랜드 시즌오프부터 MD 추천 선물까지🎁 현대백화점카드 최대 7% 할인 + 최대 30만 H.Point 적립으로 올 연말, 쇼핑의 즐거움을 더해보세요.`},
  {n:'HiHi Gift Guide',txt:`🎁선물 고민 끝! HiHi Gift Guide
설레는 연말을 위한 선물 큐레이션! 취향 저격 뷰티부터 센스 있는 리빙 아이템까지 ✨`},
  {n:'HOME PARTY WEEK',txt:`HOME PARTY WEEK!
브랜드별 최대 70% 할인 + 최대 11% 적립 혜택.
다양한 리빙 아이템과 미식 상품을 만나보세요✨`}],
  lms:[{n:'HiHi HOME PARTY WEEK',txt:`[HiHi HOME PARTY WEEK]
홈파티 위크

소중한 사람들과 함께하는 연말
필요한 상품들만 모아 최대 혜택으로!

다양한 인테리어 아이템과 겨울 가전,
그리고 함께 즐길 수 있는 미식까지
브랜드별 할인과 최대 11% 적립 혜택으로 만나보세요!

♥ 홈파티 위크 혜택 ♥
① 최대 11% H.Point 적립
② 최대 7% 추가 카드 할인

━━━━━━━━━━━━
【리델 홀리데이 프로모션】
포도 품종과 와인 특성에 맞는 쉐입으로
최상의 맛을 구현하는 오스트리아
크리스탈 글라스 16%+10% 할인
━━━━━━━━━━━━
【미식으로 전하는 마음】
시바스리갈 X 샤를르클레르 단독 출시!
연말 선물 정관장 구매금액의 7% 적립,
베즐리 크리스마스 케이크 사전예약 시작 (12.1 ~ 12.16)
━━━━━━━━━━━━
【가전제품 혜택 찬스】
집에서 즐기는 플레이스테이션 GTA6,
보스 스피커, 네스프레소 커피 머신,
겨울 대비 난방가전 外 가전 특가 혜택!
━━━━━━━━━━━━
【프리미엄 조명/인테리어】
이탈리아 플로스 10%+10%+적립 혜택,
덴마크 루이스폴센 2026 신제품 포함
5%+5%+7% 최대 혜택가!

▼ 자세히 보기
go.ehyundai.com/4kw4A9b

* 행사 기간 : 11/30 ~ 12/6
* 일부 상품 및 브랜드는 혜택 적용이 제외될 수 있습니다.
* 행사 내용은 당사 사정에 의해 변경될 수 있습니다.`},
  {n:'더현대Hi Holiday Week',txt:`더현대Hi Holiday Week
━━━━━━━━━━━━
더현대Hi에서 준비한
연말을 더 특별하게 보내는 방법 ♬
모임을 빛내줄 연말 룩부터
마음을 전할 선물 아이템까지!

클럽모나코, 쉐르, A.P.C. 등
컨템포러리 시즌 오프 인기 상품도
함께 만나보세요.
━━━━━━━━━━━━
♥ MD 추천 10% 할인 쿠폰
♥ 현대백화점카드 최대 7% 할인
♥ H.Point 최대 10% 적립 (최대 30만P)

▼ 자세히 보기
go.ehyundai.com/4fWUF9J
━━━━━━━━━━━━
※ 자세한 내용은 기획전 페이지를 확인해주세요.`},
  {n:'브랜드 입점 소식 (A.P.C. · 리바이스)',txt:`더현대가 선보이는
새로운 취향 플랫폼, 더현대Hi

센스 있는 룩을 위한
패션 브랜드 혜택 소식을
알려 드려요.
━━━━━━━━━━━━
■ A.P.C. 공식 입점
　 아페쎄 남녀 라인 공식 런칭!
　 지금 바로 더블 혜택으로
　 만나보세요.

① 최대 10% 적립 + 단독 혜택
② 시즌 베스트 아이템 총집합
③ 구매 고객 대상
　 미니 볼캡 키링 선착순 증정

▼ 자세히 보기
go.ehyundai.com/487BUMS

━━━━━━━━━━━━
■ 데님의 정수, 리바이스
　 LVC, BLUE TAB 라인 입고

　 데님의 새로운 형태를
　 제안하는 BLUE TAB 라인을
　 더현대Hi에서 만나보세요.

▼ 자세히 보기
go.ehyundai.com/3OAv6kb`}],
  kko:[{n:'더현대Hi 단독 브랜드 위크',im:['COS | ARKET | &OTHER STORIES','브랜드별 사은품 증정','H.Point 10% · 최대 4만원 적립'],ti:'더현대Hi 단독 브랜드 위크',body:`오직 더현대Hi에서만 만날 수 있는 특별한 혜택을 지금 확인해 보세요.
* 합산 구매 금액 H.Point 최대 10% 적립
* 브랜드 별 사은품 증정`,bt:'지금 보러가기'},
  {n:'서브 기획전이 있을 때 · HiHi Gift Guide',pic:1,im:['','HiHi GIFT GUIDE'],ti:'연말 선물 뭐 하지?🎁 취향별 기프트 & 혜택 총집합!',body:`HiHi가 제안하는 선물 가이드✨
~30만P 적립+카드 할인+중복 쿠폰!`,subs:[{ti:'겨울 내내 곁에 둘 포근한 선물 🧣',tx:'니트·머플러·장갑으로 전하는 센스!'},{ti:'연말 식탁을 빛낼 미식 선물🍽️',tx:'향긋한 차와 디저트로 연말 분위기 완성'}]},
  {n:'A.P.C 공식 입점',im:['A.P.C','15% 할인+적립 10%'],ti:'A.P.C 공식 입점',body:`변하지 않는 가치, 아페쎄의 공식 론칭을 기념하며 오직 지금만 허락된 가장 특별한 베네핏을 제안합니다.
✨ 전 상품 15% 할인 + 최대 10% 적립금 동시 혜택
아페쎄의 시그니처 아이템들을 놓치지 마세요.`,bt:'지금 보러가기'},
  {n:'K2 & 노르디스크 그룹전',im:['K2 | 노르디스크','최대 60% 할인'],ti:'K2 & 노르디스크 그룹전',body:`하이킹, 캠핑, 골프 등 액티브한 라이프를 즐기는 방법!
MD's Pick ✔ 최대 60% 할인 혜택 아이템을 만나보세요.`,bt:'지금 보러가기'},
  {n:'플라워노즈 GRAND OPEN',im:['플라워노즈','15% OFF+ 5% 쿠폰'],ti:'플라워노즈 GRAND OPEN',body:`NEW 버니가든 컬렉션 런칭!
🎀 전상품 15% 할인 + 5% 쿠폰 혜택과 구매금액대별 사은품까지 준비했어요.
지금 놓치면 안 되는 혜택을 확인해보세요.`,bt:'지금 보러가기'},
  {n:'SK-II LIVE',im:['SK-II','단독 기획+20% 쿠폰'],ti:'SK-II LIVE',body:`SK-II에서 가정의 달 맞이 최대 혜택을 드려요.
✔ 피테라 330ml 한정 단독 기획세트, 전상품 20% 쿠폰 + 현대백화점카드 5% 할인
✔ 구매금액대별 매직베어 & 어버이날 기프트팩 사은품`,bt:'알림 신청하기'},
  {n:'HiHi Outer Week',im:['HiHi','Outer week','November 16th—22th'],ti:'[아우터 위크] 쿠폰+적립 혜택',body:`다가오는 겨울, 스타일과 보온성을 모두 챙길 아우터 쇼핑 찬스!❄️

듀베티카, 김해김, 코스, 클럽모나코 등 인기 브랜드의 아우터를 스타일별로 만나보세요.

✔ 아우터 10% 다운로드 쿠폰
✔ 현대백화점 카드 최대 7% 할인
✔ H.Point 최대 10% 적립 (최대 20만)`}]};
/* LMS 기본 틀 · 기획전명 · 기간 · 링크는 테마 기본 정보에서 */
const ad_day=s=>{const d=pd(s);return d?`${d.getMonth()+1}.${d.getDate()}(${WK[d.getDay()]})`:''};
const ad_tpl=c=>`(광고) [더현대Hi] ${c.name||''}
━━━━━━━━━━━━
기획전 한 줄 소개

어떤 상품과 혜택을 만날 수 있는지
두세 줄로 적어 주세요.

① 혜택 1
② 혜택 2
③ 혜택 3
━━━━━━━━━━━━
▼ 자세히 보기
${cidUrl(c.contentId,c.open)||'랜딩 링크'}
━━━━━━━━━━━━
* 행사 기간 : ${ad_day(c.open)} - ${ad_day(c.close)}
* 일부 상품 및 브랜드는 혜택 적용에서 제외될 수 있습니다.
* 카드 할인 및 적립 조건은 행사 페이지에서 확인해 주세요.
* 할인율은 최초 판매가 기준입니다.
* 행사 내용은 당사 사정에 따라 변경될 수 있습니다.`;

/* ───────── 불러오기 · 저장 (칸마다 자동 · 저장기는 core.js의 saver) ─────────
   ad_fx 담당자 · 신청 방법 / ad_ps 다른 기획전에서 쓴 글(예시 맨 위에 보여 줌 · 관리자 · 담당자만) · 광고 화면을 처음 열 때 한 번 불러옴 */
const AD_FX='samp/_ad';let ad_fx=null,ad_ps=[],ad_on=false,ad_pq=false;
function ad_load(){if(!S.db)return;if(!ad_on){ad_on=true;S.db.doc(AD_FX).onSnapshot(s=>{ad_fx=s&&s.exists?s.data():{};sched()},()=>{ad_fx=ad_fx||{};sched()})}
  if(!ad_pq&&!MDV()){ad_pq=true;ad_loadPs()}}
const ad_loadPs=()=>S.db.collection('slots').where('kind','==','ad').get().then(q=>{ad_ps=q.docs.map(d=>({id:d.id,...d.data()}));sched()}).catch(()=>{})
const ad_p=(ch,cid)=>'slots/'+(cid||S.cid)+'_ad_'+ch;
const ad_d=ch=>{const p=ad_p(ch);return SVA.get(p,S.slots.find(s=>'slots/'+s.id===p))};
const ad_f=()=>SVA.get(AD_FX,ad_fx);
const ad_who=ch=>((ad_f().who||{})[ch]||'').trim();
const ad_how=ch=>{const h=(ad_f().how||{})[ch];return h==null?AD[ch].how:h.trim()};
/* 저장한 값이 돌아오기 전에 예전 글이 잠깐 보이지 않게 화면의 값도 바꿈 */
const SVA=saver(async(p,d)=>{const m=/^slots\/(.+)_ad_(\w+)$/.exec(p),o={...(m?{camp:m[1],kind:'ad',ch:m[2]}:{}),...d,upd:Date.now()};if(!(await W.upd(p,o)))return false;
  if(m){const id=p.slice(6),put=xs=>{const s=xs.find(x=>x.id===id);if(s)Object.assign(s,mgo(s,o));else xs.push({id,...clean(o)})};if(S.subId===m[1])put(S.slots);put(ad_ps)}else ad_fx=mgo(ad_fx,o);return true});
const ad_put=SVA.put;
/* 서브 기획전 목록 · 예시는 subs 배열, 저장한 글은 sb (지운 것은 빼고 넣은 순서대로) */
const ad_ss=d=>{d=d||{};if(isOb(d.sb))return Object.entries(d.sb).filter(([,s])=>isOb(s)&&!s.del).map(([k,s])=>({...s,_k:k})).sort((a,b)=>(a.o||0)-(b.o||0)||(a._k<b._k?-1:1));return Array.isArray(d.subs)?d.subs.filter(isOb):[]};
const ad_sb0=s=>!['ti','tx','img','url'].some(k=>String((s||{})[k]||'').trim());
/* 완료: 남은 글을 저장하고 비워 둔 서브 기획전은 지움 */
ED_END.push(async()=>{if(S.ui.ed!=='slots-ad')return true;const bl=ad_ss(ad_d('kko')).filter(ad_sb0);if(bl.length)ad_put(ad_p('kko'),{sb:Object.fromEntries(bl.map(s=>[s._k,{del:1}]))});return SVA.all()});

/* ───────── 신청 글 ───────── */
/* 링크를 비워 두거나 기본 주소 그대로면 콘텐츠 ID · 오픈일을 바꿀 때 함께 바뀜 */
const ad_u=(d,c)=>String(d.url||'').trim()||cidUrl(c.contentId,c.open);
const ad_has=(ch,d)=>!!String((ch==='kko'?(d.ti||'')+(d.body||''):d.txt)||'').trim();
/* 눈에 보이는 한 글자를 1자로 셈 (이모지도 1자) */
const ad_sg=window.Intl&&Intl.Segmenter?new Intl.Segmenter('ko',{granularity:'grapheme'}):null;
const ad_len=t=>{t=String(t||'').trim();return ad_sg?[...ad_sg.segment(t)].length:[...t].length},ad_br=t=>(String(t||'').trim().match(/\n/g)||[]).length;
/* 문구 말고 다른 칸이라도 적어 둔 게 있는지 (보기 화면에 보여 줌) */
const ad_any=(ch,d)=>{const t=v=>!!String(v||'').trim();return ad_has(ch,d)||(ch==='lms'?!!d.tgm&&t(d.tg):t(d.url)||ch==='kko'&&(t(d.img)||ad_ss(d).some(s=>!ad_sb0(s))))};
const ad_tg=d=>d.tgm?String(d.tg||'').trim():AD_TG+' (기본)';
/* 팀즈에 붙여 넣을 글 · 받은 양식의 번호 그대로 */
function ad_txt(ch,d,c){const g=(t,v)=>t+'\n'+(String(v||'').trim()||'-');
  return (ch==='push'?[g('① 문구',d.txt),g('② URL',ad_u(d,c))]:ch==='lms'?[g('① 타겟',ad_tg(d)),g('② 문구',d.txt)]:
    [g('① 이미지',d.img),g('② 타이틀',d.ti),g('③ 본문',d.body),g('④ 랜딩 링크',ad_u(d,c)),...ad_ss(d).filter(s=>!ad_sb0(s)).map((s,i)=>`[서브 기획전 ${i+1}]\n`+[['타이틀',s.ti],['설명',s.tx],['이미지',s.img],['랜딩 링크',s.url]].filter(x=>String(x[1]||'').trim()).map(x=>x[0]+': '+x[1].trim()).join('\n'))]).join('\n\n')}
/* '' 아직 안 씀 · p 문구만 아직 · w 신청 전 · k 신청 완료 · r 신청한 뒤 글이 바뀜 */
const ad_st=(ch,d,c)=>!ad_has(ch,d)?(ad_any(ch,d)?'p':''):!d.ok?'w':d.okH&&d.okH!==pc_hash(ad_txt(ch,d,c))?'r':'k';
const AD_ST={'':['작성 전',''],p:['작성 중',''],w:['신청 전',''],k:['신청 완료',' k'],r:['신청 후 바뀜',' r']};
/* 신청 완료 단추의 글 / 적는 동안 단추와 위 칸의 상태도 바로 바꿈 (편성 · 광고) · k 고른 칸, a 완료 단추, b 복사 단추 */
const ad_okT=st=>st==='k'?IC.check+'신청 완료':st==='r'?'다시 신청 완료로 표시':'신청 완료로 표시';
function ad_okL(st,k,a,b){const ok=$(`.ad-f [data-a=${a}]`),cp=$(`.ad-f [data-a=${b}]`),g=$(`.ad-t [data-k="${k}"] .sl-st`),[l,x]=AD_ST[st],on=st==='k';
  if(ok&&ok.dataset.st!==st){ok.dataset.st=st;ok.innerHTML=ad_okT(st);ok.classList.toggle('k',on);ok.setAttribute('aria-pressed',on);if(cp)cp.classList.toggle('k',!on)}
  if(g&&g.textContent!==l){g.textContent=l;g.className='sl-st'+x}}

/* ───────── 말풍선 (예시 · 미리보기) ───────── */
/* 긴 주소는 / ? & 뒤에서 줄을 바꿈 (콘텐츠 번호나 날짜가 가운데에서 나뉘지 않게) */
const ad_ln=t=>esc(t).replace(/https?:\/\/[^\s<]+/g,u=>`<a href="${u}" target="_blank" rel="noopener">${u.replace(/([^\/]\/(?!\/)|\?|&amp;)/g,'$1<wbr>')}</a>`);
const AD_HI='<span class="ad-hi" aria-hidden="true">Hi</span>';
function ad_bub(ch,d){const pic=d.pic?' data-a="adPic" title="이미지 보기"':'';const tr=x=>String(x||'').trim();
  if(ch==='push'){const [a,...b]=tr(d.txt).split('\n');return `<div class="ad-b p">${AD_HI}<div><p class="h"><span>더현대Hi</span><span>지금</span></p><p class="t">${esc(a)}</p>${b.length?`<p class="x">${esc(b.join('\n').trim())}</p>`:''}</div></div>`}
  if(ch==='lms')return `<div class="ad-b m">${esc(tr(d.txt))}</div>`;
  const sb=ad_ss(d).filter(s=>!ad_sb0(s)),im=(xs,note)=>`<div class="im">${xs?xs.filter(Boolean).map((x,i)=>i===(xs[0]?1:0)?`<b>${esc(x)}</b>`:`<span>${esc(x)}</span>`).join(''):AD_PIC+(tr(note)?`<span>${esc(tr(note))}</span>`:'')}</div>`;
  const ti=tr(d.ti)?`<p class="ti">${esc(tr(d.ti))}</p>`:'',bo=tr(d.body)?`<p class="bo">${esc(tr(d.body))}</p>`:'',I=im(d.im,d.img);
  return `<div class="ad-kk"${pic}>${AD_HI}<div><p class="h">(광고) 더현대Hi</p><div class="ad-b k${sb.length?' s':''}">${sb.length?ti+I+bo+`<div class="su">${sb.map(s=>`<div>${im(null,s.img)}<b>${esc(tr(s.ti))}</b><span>${esc(tr(s.tx))}</span></div>`).join('')}</div>`:I+ti+bo+(d.bt?`<p class="bt">${esc(d.bt)}</p>`:'')}</div></div></div>`}
/* 예시 목록 · 다른 기획전에서 쓴 글(최근 순) → 지난 광고 */
function ad_exs(ch){const c=C(),ps=(MDV()?[]:ad_ps).filter(s=>s.ch===ch&&s.camp!==c.id&&ad_has(ch,s)).map(s=>[S.camps.find(x=>x.id===s.camp),s]).filter(x=>x[0]).sort((a,b)=>String(b[0].open).localeCompare(String(a[0].open)));
  return [...(ch==='lms'?[{n:'기본 틀',txt:ad_tpl(c)}]:[]),...ps.map(([k,s])=>({n:k.name,txt:s.txt,ti:s.ti,body:s.body,subs:ad_ss(s),img:s.img})),...AD_EX[ch]]}
function ad_right(ch,ed){const d=ad_d(ch),has=ad_has(ch,d),pv=has&&S.ui.ad_pv;
  return `<div class="ad-h"><h2>${pv?'미리보기':'예시'}</h2>${has?`<div class="segc sm" role="tablist">${[['','예시'],['1','미리보기']].map(([v,l])=>`<button type="button" role="tab" class="${!!v===!!pv?'on':''}" aria-selected="${!!v===!!pv}" data-a="adPv" data-v="${v}">${l}</button>`).join('')}</div>`:''}</div>
   <div class="ad-l" tabindex="0" aria-label="${pv?'미리보기':'예시'}">${pv?`<article class="ad-e">${ad_bub(ch,d)}</article>`:ad_exs(ch).map((x,i)=>`<article class="ad-e"><header><b>${esc(x.n)}</b>${ch==='kko'&&ad_ov(x).length?`<span class="ov">${ad_ov(x).map(o=>o[0]).join(' · ')}</span>`:''}${x.pic?'<button type="button" class="co-mb" data-a="adPic">이미지 보기</button>':''}${ed?`<button type="button" class="co-mb" data-a="adUse" data-i="${i}">양식에 넣기</button>`:''}</header>${ad_bub(ch,x)}</article>`).join('')}</div>`}

/* ───────── 화면 ───────── */
/* 글자 수 · 넘으면 빨갛게 */
const ad_cnt=(k,d)=>{const n=ad_len(d[k]),b=ad_br(d.body);return `<span${n>AD_ML[k]?' class="r"':''}>${n} / ${AD_ML[k]}자</span>${k==='body'?`<span${b>AD_ML.br?' class="r"':''}>줄바꿈 ${b} / ${AD_ML.br}번</span>`:''}`};
/* 카톡플친 최대 글자 수를 넘긴 칸 · [짧은 표시, 안내] */
const ad_ov=d=>[ad_len(d.ti)>AD_ML.ti&&[`타이틀 ${ad_len(d.ti)}자`,`타이틀이 ${AD_ML.ti}자를 넘었어요`],ad_len(d.body)>AD_ML.body&&[`본문 ${ad_len(d.body)}자`,`본문이 ${AD_ML.body}자를 넘었어요`],ad_br(d.body)>AD_ML.br&&[`줄바꿈 ${ad_br(d.body)}번`,`줄바꿈이 ${AD_ML.br}번을 넘었어요`]].filter(Boolean);
function ad_form(ch,ed,staff){const c=C(),d=ad_d(ch),K=AD[ch],st=ad_st(ch,d,c),has=ad_has(ch,d),u=ad_u(d,c),who=ad_who(ch),how=ad_how(ch);
  const r=(k,v,s)=>`<div class="ad-r"><div class="ad-k">${k}${s?`<small>${s}</small>`:''}</div><div class="ad-v">${v}</div></div>`;
  const i=(a,v,ph,x)=>`<input class="th-in" ${a} value="${esc(v||'')}" placeholder="${esc(ph)}" aria-label="${esc(x||ph)}" autocomplete="off" spellcheck="false">`;
  const g=(a,v,ph,x)=>`<textarea class="ad-ta u" rows="1" ${a} placeholder="${esc(ph)}" aria-label="${esc(x||ph)}" autocomplete="off" spellcheck="false">${esc(v||'')}</textarea>`;
  const t=(k,x,ph,l)=>`<textarea class="ad-ta${l?' l':''}" data-ad="${k}" placeholder="${esc(ph)}" aria-label="${x}" spellcheck="false">${esc(d[k]||'')}</textarea>`;
  const n=k=>`<p class="ad-c" data-adc="${k}">${ad_cnt(k,d)}</p>`;
  let h=`<div class="ad-h"><h2>${K.t}</h2>${staff?`<button type="button" class="co-mb${st==='k'?'':' k'}" data-a="adCopy"${has?'':' hidden'}>신청 글 복사</button><button type="button" class="co-mb${st==='k'?' k':''}" data-a="adOk" aria-pressed="${st==='k'}"${has?'':' hidden'}>${ad_okT(st)}</button>`:''}</div>`;
  if(st==='r'&&staff)h+='<p class="ad-w">신청한 뒤 글이 바뀌었어요. 팀즈에 올린 글도 고쳐 주세요.</p>';
  if(ed){
    h+=r('담당자',i(`data-adf="who"`,(ad_f().who||{})[ch],'이름','담당자'),'모든 기획전 공통')+r('신청 방법',i(`data-adf="how"`,(ad_f().how||{})[ch]==null?K.how:ad_f().how[ch],'신청 방법'),'모든 기획전 공통');
    const uR=l=>r(l,g('data-ad="url"',u,'https://','랜딩 링크'));
    if(ch==='push')h+=r('① 문구',t('txt','문구','첫 줄은 제목처럼, 이어서 혜택을 적어 주세요'),'3줄 이상 · 페이지에서 바로 보이는 혜택 위주')+uR('② URL');
    else if(ch==='lms')h+=r('① 타겟',`<div class="segc ad-seg" role="radiogroup" aria-label="타겟">${[['','기본'],['1','직접 지정']].map(([v,l])=>`<button type="button" role="radio" class="${!!v===!!d.tgm?'on':''}" aria-checked="${!!v===!!d.tgm}" data-a="adTg" data-v="${v}">${l}</button>`).join('')}</div>${d.tgm?`<textarea class="ad-ta" style="min-height:62px" data-ad="tg" placeholder="Hi 고객번호 또는 원하는 조건" aria-label="타겟">${esc(d.tg||'')}</textarea><p class="ad-n">특정 조건으로 뽑아야 하면 담당자와 따로 논의가 필요해요</p>`:`<p class="ad-n">${AD_TG}으로 추출돼요</p>`}`)+r('② 문구',t('txt','문구','예시의 기본 틀을 넣고 고치면 쉬워요',1),'상세 혜택 · 랜딩 링크 포함');
    else{const xs=ad_ss(d);h+=r('① 이미지',g('data-ad="img"',d.img,'이미지 파일이나 전달 방법','이미지'),'JPG · PNG · PSD')+r('② 타이틀',`<div class="sl-1">${i('data-ad="ti"',d.ti,'타이틀')}<span class="ad-c" data-adc="ti">${ad_cnt('ti',d)}</span></div>`)+
      r('③ 본문',t('body','본문','완성된 카피가 아니어도 돼요. 중요한 내용을 구체적으로 적어 주세요')+n('body'),'최대 164자 · 줄바꿈 2번')+uR('④ 랜딩 링크')+
      r('서브 기획전',xs.map((s,j)=>`<div class="ad-s"><p>서브 ${j+1}<button type="button" class="rm-b" data-a="adSubDel" data-k="${esc(s._k)}" aria-label="서브 ${j+1} 삭제" title="삭제">${IC.minus}</button></p><div>${[['ti','타이틀','짧게 한 줄'],['tx','설명','짧게 한 줄'],['img','이미지','이미지 파일이나 전달 방법'],['url','랜딩 링크','https://']].map(([k,l,ph])=>`<label><small>${l}</small>${g(`data-ads="${esc(s._k)}:${k}"`,s[k],ph,`서브 ${j+1} ${l}`)}</label>`).join('')}</div></div>`).join('')+
        `<div style="display:flex;gap:8px">${xs.length<AD_ML.sub?`<button type="button" class="co-mb" data-a="adSubAdd">${IC.plus}서브 추가</button>`:''}<button type="button" class="co-mb" data-a="adPic">예시 이미지</button></div>`,'최대 3개 · 문구는 짧게')}
    return h}
  h+=(who?r('담당자',esc(who)):'')+(how?r('신청 방법',esc(how)):'');
  if(!ad_any(ch,d))return h+`<div class="ad-0">아직 적은 글이 없어요${staff?'<br><button type="button" class="co-mb k" data-a="adGo">작성하기</button>':''}</div>`;
  /* 보기에서는 넘긴 칸에만 글자 수를 보여 줌 */
  const ov=k=>{const m=ad_cnt(k,d).match(/<span class="r">.*?<\/span>/g);return m?`<div class="ad-c" style="margin:4px 0 0">${m.join('')}</div>`:''};
  const no='<span style="color:var(--ink3)">–</span>',U=u?ad_ln(u):no,x=v=>String(v||'').trim()?esc(String(v).trim()):no;
  if(ch==='push')h+=r('① 문구',x(d.txt))+r('② URL',U);
  else if(ch==='lms')h+=r('① 타겟',x(ad_tg(d)))+r('② 문구',has?ad_ln(String(d.txt||'').trim()):no);
  else{const xs=ad_ss(d).filter(s=>!ad_sb0(s));h+=r('① 이미지',x(d.img))+r('② 타이틀',x(d.ti)+ov('ti'))+r('③ 본문',x(d.body)+ov('body'))+r('④ 랜딩 링크',U)+
    (xs.length?r('서브 기획전',`<ol class="ad-sv">${xs.map(s=>`<li><b>${esc(s.ti||'')}</b>${[s.tx,s.img].filter(Boolean).map(y=>`<span>${esc(y)}</span>`).join('')}${s.url?`<span>${ad_ln(s.url)}</span>`:''}</li>`).join('')}</ol>`):'')}
  return h}
VIEWS['slots-ad']=()=>{ad_load();const c=C(),staff=A()&&!S.ro,ed=staff&&edOn('slots-ad'),ch=AD[S.ui.ad_ch]?S.ui.ad_ch:'push';
  let h=head('광고',staff?(ed||/못/.test(SV)&&SVA.busy()?svHTML():'')+edBtn('slots-ad'):'');
  if(!S.got.slots||!ad_fx)return h+'<p class="empty">불러오는 중이에요</p>';
  h+=`<div class="ad-t" role="tablist" aria-label="광고 종류">${AD_K.map(k=>{const [l,x]=AD_ST[ad_st(k,ad_d(k),c)],w=ad_who(k);return `<button type="button" role="tab" class="${k===ch?'on':''}" aria-selected="${k===ch}" data-a="adCh" data-k="${k}"><span class="i">${AD[k].ic}</span><span><b>${AD[k].t}</b>${w?`<small>${esc(w)}</small>`:''}</span><span class="sl-st${x}">${l}</span></button>`}).join('')}</div>`;
  if(staff)h+=ad_impH(AD_K.some(k=>!ad_st(k,ad_d(k),c)),ed);
  return h+`<div class="ad-g"><div class="ad-m"><section class="pn ad-f${ed?' gx':''}" data-ch="${ch}">${ad_form(ch,ed,staff)}</section>${sl_memo('ad_memo','adMemo',ed,staff)}</div><section class="ad-x">${ad_right(ch,ed)}</section></div>`};
/* 오른쪽 칸을 제목 줄 바로 아래에 붙이고, 화면을 다시 그려도 내려 보던 자리를 지킴 (편성 · 광고) · k 지금 보는 것 */
function ad_stick(k){const lt=$('#app .lt'),x=$('.ad-x'),l=$('.ad-l');if(lt&&x&&DESK.matches){x.style.top=lt.offsetHeight+16+'px';/* 위 16 + 본문 아래 여백 72 · 맨 아래까지 내려도 제목 줄에 가리지 않게 */x.style.maxHeight=`calc(var(--vh) - ${lt.offsetHeight+88}px)`}
  if(!l)return;if(S.ui.ad_yk===k)l.scrollTop=S.ui.ad_y||0;else{S.ui.ad_yk=k;S.ui.ad_y=0}l.addEventListener('scroll',()=>{S.ui.ad_y=l.scrollTop},{passive:true})}
AFTER['slots-ad']=()=>{th_after();ad_impOn();document.querySelectorAll('.ad-f textarea').forEach(taFit);ad_stick([S.cid,S.ui.ad_ch,!!S.ui.ad_pv].join());
  const f=S.ui.ad_fc;if(f){delete S.ui.ad_fc;const i=document.querySelector('.ad-f '+f);if(i)i.focus()}};
/* 쓰는 동안: 글자 수 · 미리보기를 바로 바꿈 (화면은 커서가 빠질 때 다시 그림) */
function ad_live(ch){const d=ad_d(ch);ad_okL(ad_st(ch,d,C()),ch,'adOk','adCopy');document.querySelectorAll('.ad-f [data-a=adCopy],.ad-f [data-a=adOk]').forEach(b=>{b.hidden=!ad_has(ch,d)});document.querySelectorAll('.ad-f [data-adc]').forEach(e=>{e.innerHTML=ad_cnt(e.dataset.adc,d)});const a=S.ui.ad_pv&&$('.ad-l .ad-e');if(a&&ad_has(ch,d))a.innerHTML=ad_bub(ch,d)}
document.addEventListener('input',e=>{const t=e.target,f=t&&t.closest&&t.closest('.ad-f.gx');if(!f)return;const ch=f.dataset.ch,k=t.dataset;
  if(k.ad){const u=k.ad==='url',v=u||k.ad==='img'?ln1(t.value,u):t.value,c=C();ad_put(ad_p(ch),{[k.ad]:u&&v.trim()===cidUrl(c.contentId,c.open)?'':v})}
  else if(k.adf)ad_put(AD_FX,{[k.adf]:{[ch]:t.value}});
  else if(k.ads){const [i,x]=k.ads.split(':');ad_put(ad_p(ch),{sb:{[i]:{[x]:ln1(t.value,x==='url'),del:0}}})}
  else return;
  if(t.tagName==='TEXTAREA')taFit(t);ad_live(ch)});
document.addEventListener('focusout',e=>{if(e.target&&e.target.closest&&e.target.closest('.ad-f.gx'))SVA.all()});
/* 붙여 넣기 (편성 · 광고 · DA): 엑셀에서 여러 줄이 든 한 칸을 복사하면 앞뒤에 붙는 따옴표를 뗌 · 줄바꿈 없는 칸에는 저장될 모양대로 한 줄로 */
document.addEventListener('paste',e=>{const t=e.target,cd=e.clipboardData;if(!cd||!t||!/^(INPUT|TEXTAREA)$/.test(t.tagName)||!t.closest('.ad-f.gx'))return;
  const x=cd.getData('text/plain').replace(/\r\n?/g,'\n'),m=/^"((?:[^"]|"")*)"\s*$/.exec(x),q=m&&/\n/.test(m[1]),s=q?m[1].replace(/""/g,'"'):x,u=t.matches('.u'),D=t.dataset;if(!q&&!(u&&/\n/.test(s)))return;e.preventDefault();
  document.execCommand('insertText',false,u?ln1(s.trim(),/(^|:)(url|path)$/.test(D.dx||D.sf||D.sc||D.ad||D.ads||'')):t.tagName==='INPUT'?s.replace(/\s*\n\s*/g,' '):s)});
/* 다른 칸에 커서가 있는 동안 다른 사람이 고친 칸을 바로 보여 줌 (내가 적는 중인 칸은 그대로) */
FRESH.push(()=>{const f=document.querySelector('#app .ad-f.gx');if(!f||S.route!=='slots-ad'||!S.got.slots||!ad_fx)return;const ch=f.dataset.ch,p=ad_p(ch),d=ad_d(ch),fx=ad_f(),me=document.activeElement,mine=(p,...ks)=>[SVA.pd[p],SVA.sv[p]].some(o=>{for(const k of ks){if(!isOb(o)||!(k in o))return false;o=o[k]}return true});
  f.querySelectorAll('[data-ad],[data-adf],[data-ads]').forEach(el=>{const k=el.dataset;
    if(k.ad){const v=String(d[k.ad]||''),au=k.ad==='url'&&!v.trim();if(!mine(p,k.ad)&&!(au&&el===me))fillEl(el,au?ad_u(d,C()):v)}
    else if(k.adf){const v=(fx[k.adf]||{})[ch];if(!mine(AD_FX,k.adf,ch))fillEl(el,v==null?(k.adf==='how'?AD[ch].how:''):String(v))}
    else{const [i,x]=k.ads.split(':'),s=(d.sb||{})[i];if(s&&!s.del&&!mine(p,'sb',i,x))fillEl(el,String(s[x]||''))}});
  ad_live(ch)});
/* 한 줄 칸에서 Enter: 다음 칸으로 */
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||e.isComposing||e.keyCode===229||!t||!t.closest||!t.closest('.ad-f.gx')||t.tagName!=='INPUT'&&!t.matches('.ad-ta.u'))return;e.preventDefault();
  const xs=[...t.closest('.ad-f').querySelectorAll('input,textarea')],n=xs[xs.indexOf(t)+1];if(n)n.focus();else t.blur()});
/* 광고 데이터 파일 올리기 · 광고 · DA의 글과 담당자만, 비어 있는 칸에만 넣음 (이미 적은 글 · 신청 완료한 글 · 취합 자료는 그대로)
   소재는 하나씩 통째로: 이미 다른 소재를 적었거나 지운 자리는 건너뜀 (파일에 든 다른 소재의 상품 코드가 섞이지 않게) */
const ad_impIt=(was,it)=>{const n=y=>String((y||{}).nm||'').replace(/\s+/g,''),w0=(was||{}).it||{};return Object.fromEntries(Object.entries(it).filter(([k,x])=>{const w=w0[k]||{};
  return !w.del&&(k==='kv'||!da_on(w)||n(w)===n(x))&&!(n(x)&&Object.entries(w0).some(([j,z])=>j!==k&&isOb(z)&&!z.del&&n(z)===n(x)))}))};
const ad_gap=(was,d)=>{const o={};for(const k in d){if(k==='upd')continue;const a=(was||{})[k],b=d[k];if(isOb(b)){const g=ad_gap(isOb(a)?a:{},b);if(Object.keys(g).length)o[k]=g}else if(!Array.isArray(b)&&b!=null&&b!==''&&(a==null||String(a).trim()===''))o[k]=b}return o};
async function ad_imp(f){let ds=[];try{ds=Object.entries(JSON.parse(await f.text()).docs||{}).filter(([p,d])=>{const m=/^slots\/(.+)_(ad_(push|lms|kko)|da_(info|nv|mk))$/.exec(p);return isOb(d)&&(p===AD_FX||p===DA_FX||m&&S.camps.some(c=>c.id===m[1]))})}catch(e){}
  if(!ds.length){toast('광고 데이터 파일이 아니에요. 이름에 ‘광고’가 있는 파일을 골라 주세요');return}
  let n=0;for(const [p,d] of ds){const s=await S.db.doc(p).get(),was=s&&s.exists?s.data():{};if(was.ok&&Object.keys(was).some(k=>!/^(ok|okH|okAt|upd|camp|kind|ch)$/.test(k)&&was[k]!=null))continue;
    const up=ad_gap(was,isOb(d.it)?{...d,it:ad_impIt(was,d.it)}:d);if(!Object.keys(up).some(k=>!/^(camp|kind|ch)$/.test(k)))continue;if(!(await W.upd(p,{...up,upd:Date.now()})))return;n++}
  S.ui.ad_im=0;await ad_loadPs();toast(n?'담당자와 문구를 넣었어요':'이미 모두 들어 있어요')}
/* 파일을 고르는 동안 다른 사람이 저장해 화면이 다시 그려져도 고른 파일이 들어가게 칸에 바로 붙임 */
const ad_impOn=()=>{const i=$('[data-adfile]');if(i)i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;i.value='';toast('파일을 넣고 있어요');ad_imp(f).catch(()=>toast('파일을 넣지 못했어요. 잠시 후 다시 올려 주세요'))}};
const ad_ch=()=>AD[S.ui.ad_ch]?S.ui.ad_ch:'push';
/* 예시를 넣기 전의 글 (예시를 이어서 바꿔 넣어도 되돌리기는 직접 쓴 글로) · now = 예시를 넣은 직후의 글 */
const ad_us={};
const ad_tx=(ch,d)=>ch==='kko'?JSON.stringify([d.ti||'',d.body||'',ad_ss(d).filter(s=>!ad_sb0(s)).map(s=>[s.ti||'',s.tx||'',s.img||'',s.url||''])]):String(d.txt||'');
Object.assign(ACT,{
  adCh:el=>{if(S.ui.ad_ch===el.dataset.k)return;S.ui.ad_ch=el.dataset.k;S.ui.ad_pv='';sched()},
  adPv:el=>{S.ui.ad_pv=el.dataset.v;sched()},
  adGo:async()=>{if(!A()||S.ro||!(await edEnd()))return;SV='';S.ui.ed='slots-ad';S.ui.ad_fc=ad_ch()==='kko'?'[data-ad=img]':'[data-ad=txt]';sched()},
  adCopy:()=>{const ch=ad_ch(),c=C(),o=ch==='kko'?ad_ov(ad_d(ch)):[];copy(`[${AD[ch].t}] ${c.name} (${mdS(c.open)} - ${mdS(c.close)})\n\n`+ad_txt(ch,ad_d(ch),c),o.length?'복사했어요. '+o.map(x=>x[1]).join(' · '):'신청 글을 복사했어요. 팀즈에 붙여 넣어 주세요')},
  adOk:async()=>{if(!A()||S.ro)return;const ch=ad_ch(),d=ad_d(ch),c=C(),p=ad_p(ch),on=ad_st(ch,d,c)!=='k';
    if(await ad_put(p,{ok:on,okH:on?pc_hash(ad_txt(ch,d,c)):'',okAt:on?Date.now():0},1))toast(AD[ch].t+(on?' 신청 완료':' 신청 완료를 취소했어요'));
    /* 저장하지 못했으면 완료된 것처럼 보이지 않게 */
    else{const q=SVA.pd[p];if(q){['ok','okH','okAt'].forEach(k=>delete q[k]);if(!Object.keys(q).length)SVA.drop(p)}}
    sched()},
  adTg:el=>{ad_put(ad_p('lms'),{tgm:el.dataset.v?1:0},1);if(el.dataset.v)S.ui.ad_fc='[data-ad=tg]';sched()},
  adSubAdd:()=>{const xs=ad_ss(ad_d('kko'));if(xs.length>=AD_ML.sub)return;const k=nid('b');ad_put(ad_p('kko'),{sb:{[k]:{ti:'',tx:'',img:'',url:'',o:Math.max(0,...xs.map(s=>s.o||0))+1}}},1);S.ui.ad_fc=`[data-ads="${k}:ti"]`;sched()},
  adSubDel:el=>{const p=ad_p('kko'),k=el.dataset.k,s=ad_ss(ad_d('kko')).find(x=>x._k===k);if(!s)return;ad_put(p,{sb:{[k]:{del:1}}},1);sched();if(!ad_sb0(s))toast('서브 기획전을 지웠어요',{t:'되돌리기',f:()=>{ad_put(p,{sb:{[k]:{del:0}}},1);sched()}})},
  /* 예시를 양식에 넣기 · 직접 쓴 글이 있으면 먼저 물어봄 */
  adUse:async el=>{if(!A()||S.ro)return;const ch=ad_ch(),x=ad_exs(ch)[+el.dataset.i],p=ad_p(ch),kk=ch==='kko',d=ad_d(ch),u=ad_us[p],same=u&&u.now===ad_tx(ch,d);if(!x)return;
    if(!same&&(kk?ad_has(ch,d)||ad_ss(d).some(s=>!ad_sb0(s)):ad_has(ch,d))&&!(await ask('쓰던 글 대신 예시를 넣을까요?','지금 적은 글은 예시로 바뀌어요.','넣기')))return;
    const old=ad_ss(d).map(s=>s._k),add=kk?ad_ss(x).map((s,i)=>[nid('b')+i,{ti:s.ti||'',tx:s.tx||'',img:s.img||'',url:s.url||'',o:i+1,del:0}]):[],of=(ks,v)=>Object.fromEntries(ks.map(k=>[k,{del:v}]));
    const was=same?u.was:kk?{ti:d.ti||'',body:d.body||'',sb:of(old,0)}:{txt:d.txt||''},nx=kk?{ti:x.ti||'',body:x.body||'',sb:{...of(old,1),...Object.fromEntries(add)}}:{txt:x.txt||''};
    if(kk){was.sb={...was.sb,...of(add.map(a=>a[0]),1)};[was,nx].forEach(o=>{if(!Object.keys(o.sb).length)delete o.sb})}
    ad_put(p,nx,1);ad_us[p]={was,now:ad_tx(ch,ad_d(ch))};sched();toast('예시를 양식에 넣었어요',{t:'되돌리기',f:()=>{delete ad_us[p];ad_put(p,was,1);sched()}})},
  adPic:()=>sheet({t:'서브 기획전 예시',ok:null,ios:true,wide:true,html:'<img class="ad-pic" src="img/ad/kko-sub.webp" width="802" height="1250" alt="대표 이미지 아래에 서브 기획전 썸네일이 두 칸씩 놓인 카톡플친 메시지">'})});
