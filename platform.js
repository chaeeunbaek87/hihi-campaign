/* 더현대Hi 기획전 운영 — Firebase 연결층
   앱은 window.claude.use('db' | 'user' | 'downloads') 형태로 데이터에 접근함.
   config.js에 Firebase 설정이 있으면 Firestore, 없으면 이 브라우저에만 저장되는 데모 모드로 동작함. */
(function(){
'use strict';
var CFG=window.FIREBASE_CONFIG||{};
var low=function(a){return (a||[]).map(function(s){return String(s).trim().toLowerCase()}).filter(Boolean)};
var ADMINS=low(window.ADMIN_EMAILS);
/* 주소 끝에 ?demo 를 붙이면 실제 데이터와 상관없이 이 브라우저에서만 시험해 볼 수 있음 */
var DEMO=/[?&]demo\b/.test(location.search);
var LIVE=!DEMO&&!!(CFG.apiKey&&CFG.projectId&&window.firebase);
var COLLS=['camps','mods','slots','rows','asks','talk','samp'];
/* role: admin(관리자 · 구글 로그인) · manager(담당자 · 관리자가 보낸 담당자 링크로 들어옴) · md(그냥 사이트 주소로 들어옴) */
var P=window.PLATFORM={live:LIVE,demo:DEMO,ready:null,email:'',admin:false,role:'md',uid:'',joined:false,joinErr:false,netErr:false};
function roleOf(email){return ADMINS.indexOf(email)>=0?'admin':'md'}
/* 담당자 링크: 주소에 ?join=비밀값 이 붙어 있으면 이 브라우저를 담당자 명단(staff/내 uid)에 올림.
   한 번 들어오면 주소에서 비밀값을 지움 (주소창을 복사해 보내도 비밀값이 새지 않게) */
var JOIN=(function(){var m=/[?&]join=([A-Za-z0-9_-]{8,64})/.exec(location.search);return m?m[1]:''})();
function dropJoin(){if(!/[?&]join=/.test(location.search))return;
  try{var q=location.search.slice(1).split('&').filter(function(s){return s&&!/^join=/.test(s)}).join('&');history.replaceState(null,'',location.pathname+(q?'?'+q:'')+location.hash)}catch(e){}}
function uaShort(){var u=navigator.userAgent||'',os=/iPhone|iPad/.test(u)?'iOS':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac OS X/.test(u)?'Mac':'',
  br=/Edg\//.test(u)?'Edge':/Whale\//.test(u)?'Whale':/Chrome\//.test(u)?'Chrome':/Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':'';return [os,br].filter(Boolean).join(' · ')}
/* 이 브라우저에 담당자 이름이 남아 있으면(예전에 이름 바꾸기를 했으면) 명단에 올릴 때 같이 적음 */
function myName(){try{var m=JSON.parse(localStorage.getItem('hihi.meStaff')||'null')||{};return {name:String(m.name||'').slice(0,40),team:String(m.team||'').slice(0,40)}}catch(e){return {name:'',team:''}}}
function staffDoc(key){var n=myName();return {key:key,at:Date.now(),ua:uaShort(),name:n.name,team:n.team}}

function codeOf(e){var c=(e&&e.code)||'';c=String(c).replace(/^firestore\//,'');
  return c==='permission-denied'||c==='unauthenticated'?'invalid_argument':c==='resource-exhausted'?'quota_exceeded':c==='unavailable'||c==='deadline-exceeded'?'unavailable':c||'error'}
function wrapErr(e){var x=new Error((e&&e.message)||'error');x.code=codeOf(e);return x}
function saveFile(name,data){var b=data instanceof Blob?data:new Blob([data],{type:/\.html?$/i.test(name)?'text/html;charset=utf-8':'text/plain;charset=utf-8'});
  var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}

/* ───────── Firestore 모드 ───────── */
function liveSetup(){
  firebase.initializeApp(CFG);
  var auth=firebase.auth(),fs=firebase.firestore();
  try{fs.settings({ignoreUndefinedProperties:true,merge:true})}catch(e){}
  P.ready=new Promise(function(res){
    var first=true;
    var denied=function(e){var c=String((e&&e.code)||'').replace(/^firestore\//,'');return c==='permission-denied'||c==='unauthenticated'};
    auth.onAuthStateChanged(function(u){
      /* 익명 접속이 안 되면(연결 문제 등) 주소의 담당자 비밀값을 남겨 둠 → 새로고침하면 다시 시도.
         로그아웃 직후에 실패하면 화면이 예전 권한으로 남지 않게 새로고침 */
      if(!u){auth.signInAnonymously().catch(function(e){P.authErr=codeOf(e);if(first){first=false;res()}else location.reload()});return}
      P.uid=u.uid;P.email=(u.email||'').toLowerCase();
      /* 담당자 비밀값은 페이지를 처음 열 때 한 번만 씀 (그 뒤 로그아웃 등으로 바뀐 계정에 다시 쓰지 않게) */
      var j=first?JOIN:'',settled=false,keep=false,tm=null;JOIN='';
      var done=function(role,keepJoin){if(settled)return;settled=true;clearTimeout(tm);
        P.role=role;P.admin=role!=='md';if(!keepJoin)dropJoin();
        if(!first){location.reload();return}
        first=false;
        /* 담당자 링크로 열어 본 브라우저에서 관리자로 로그인했으면, 그 브라우저의 예전 담당자 자리는 지움 */
        try{var pa=sessionStorage.getItem('hihi.prevAnon');if(pa){sessionStorage.removeItem('hihi.prevAnon');if(role==='admin'&&pa!==u.uid)fs.doc('staff/'+pa).delete().catch(function(){})}}catch(e){}
        res()};
      if(!u.isAnonymous&&roleOf(P.email)==='admin'){done('admin');return}
      /* 그 밖의 사람: 담당자 명단에 있으면 담당자, 없으면 MD. 담당자 링크로 처음 왔으면 명단에 올림.
         규칙이 막으면(비밀값이 바뀜 · 규칙을 아직 안 붙여 넣음) '쓸 수 없는 링크', 연결 문제면 '새로고침' 안내 */
      var fail=function(e){if(denied(e)){if(j)P.joinErr=true}else{P.netErr=true;keep=!!j}return false};
      tm=setTimeout(function(){P.netErr=true;done('md',!!j)},9000);
      var ref=fs.doc('staff/'+u.uid);
      ref.get().then(function(s){
        if(s.exists)return true;
        if(!j)return false;
        return ref.set(staffDoc(j)).then(function(){P.joined=true;return true},function(e){
          /* 같은 링크를 두 탭에서 동시에 열면 늦은 쪽은 막힘 → 이미 명단에 올랐는지 다시 보고, 올랐으면 성공 */
          if(!denied(e))return fail(e);
          return ref.get().then(function(s2){if(s2.exists){P.joined=true;return true}return fail(e)},function(e2){return fail(e2)})});
      },fail).then(function(ok){done(ok?'manager':'md',keep)});
    });
  });
  P.login=function(){try{var cu=auth.currentUser;if(cu&&cu.isAnonymous)sessionStorage.setItem('hihi.prevAnon',cu.uid)}catch(e){}
    var pr=new firebase.auth.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});
    return auth.signInWithPopup(pr).catch(function(e){var c=(e&&e.code)||'';if(c==='auth/popup-blocked')return auth.signInWithRedirect(pr);
      if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')return;alert('로그인하지 못했어요. ('+(c||'오류')+')')})};
  P.logout=function(){return auth.signOut()};
  function D(path){var r=fs.doc(path);return{id:r.id,path:path,
    get:function(){return r.get()},
    set:function(d){return r.set(d).catch(function(e){throw wrapErr(e)})},
    update:function(d){return r.set(d,{merge:true}).catch(function(e){throw wrapErr(e)})},
    delete:function(){return r.delete().catch(function(e){throw wrapErr(e)})},
    onSnapshot:function(a,b){return r.onSnapshot(a,function(e){b&&b(wrapErr(e))})}}}
  function Q(q){return{where:function(k,o,v){return Q(q.where(k,o,v))},orderBy:function(k,d){return Q(q.orderBy(k,d))},limit:function(n){return Q(q.limit(n))},
    get:function(){return q.get()},onSnapshot:function(a,b,o){return q.onSnapshot(o||{},a,function(e){b&&b(wrapErr(e))})}}}
  /* 저장할 칸 + 지울 칸 */
  function withDel(o){var x={},k;for(k in o.d)x[k]=o.d[k];(o.del||[]).forEach(function(n){x[n]=firebase.firestore.FieldValue.delete()});return x}
  P.db={doc:D,collection:function(c){var q=Q(fs.collection(c));q.doc=function(id){return D(c+'/'+(id||fs.collection(c).doc().id))};return q},
    /* 여러 문서를 한 번에 저장 (모두 되거나 모두 안 됨) · ops [{p 문서, d 저장할 칸, set 1이면 통째로 새로, del 지울 칸 이름들}] */
    batch:function(ops){var b=fs.batch();ops.forEach(function(o){if(o.set)b.set(fs.doc(o.p),o.d);else b.set(fs.doc(o.p),withDel(o),{merge:true})});return b.commit().catch(function(e){throw wrapErr(e)})},
    /* 지금 저장된 문서들을 읽고 고침 · 그 사이 다른 사람이 고쳤으면 처음부터 다시 읽음 · fn(문서들, 없으면 null) → ops (할 일이 없으면 null) */
    tx:function(ps,fn){return fs.runTransaction(function(t){return Promise.all(ps.map(function(p){return t.get(fs.doc(p))})).then(function(ss){
      var ops=fn(ss.map(function(s){return s.exists?s.data():null}))||[];ops.forEach(function(o){t.set(fs.doc(o.p),withDel(o),{merge:true})});return ops.length})}).catch(function(e){throw wrapErr(e)})}};
  P.batchSet=function(entries,onProg){var i=0;function next(){if(i>=entries.length)return Promise.resolve();var b=fs.batch();entries.slice(i,i+400).forEach(function(e){b.set(fs.doc(e[0]),e[1])});i+=400;return b.commit().then(function(){onProg&&onProg(Math.min(i,entries.length),entries.length);return next()})}return next()};
}

/* ───────── 데모 모드 (이 브라우저에만 저장) ───────── */
function demoSetup(){
  var KEY='hihi.demo.docs',docs={};try{docs=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
  var subs=[],clone=function(o){return JSON.parse(JSON.stringify(o))};
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(docs))}catch(e){}}
  function merge(t,s){for(var k in s){if(s[k]===undefined)continue;if(s[k]&&typeof s[k]==='object'&&!Array.isArray(s[k])&&t[k]&&typeof t[k]==='object'&&!Array.isArray(t[k]))merge(t[k],s[k]);else t[k]=clone(s[k])}}
  var par=function(p){return p.split('/').slice(0,-1).join('/')};
  function snap(p){var d=docs[p];return{id:p.split('/').pop(),exists:!!d,data:function(){return d?clone(d):undefined},metadata:{fromCache:false,hasPendingWrites:false}}}
  function run(c,f){var ds=Object.keys(docs).filter(function(p){return par(p)===c}).filter(function(p){return f.every(function(x){return x[1]==='=='?docs[p][x[0]]===x[2]:true})}).sort().map(snap);return{docs:ds,size:ds.length,empty:!ds.length,metadata:{fromCache:false}}}
  var t=null;function notify(){persist();clearTimeout(t);t=setTimeout(function(){subs.forEach(function(s){s.fn(s.p?snap(s.p):run(s.c,s.f))})},10)}
  function Q(c,f){return{where:function(k,o,v){return Q(c,f.concat([[k,o,v]]))},orderBy:function(){return Q(c,f)},limit:function(){return Q(c,f)},
    get:function(){return Promise.resolve(run(c,f))},onSnapshot:function(fn){var s={c:c,f:f,fn:fn};subs.push(s);setTimeout(function(){fn(run(c,f))},10);return function(){var i=subs.indexOf(s);if(i>=0)subs.splice(i,1)}},
    doc:function(id){return D(c+'/'+(id||Math.random().toString(36).slice(2,12)))}}}
  function D(p){return{id:p.split('/').pop(),path:p,get:function(){return Promise.resolve(snap(p))},
    set:function(d){docs[p]=clone(d);notify();return Promise.resolve()},
    update:function(d){docs[p]=docs[p]||{};merge(docs[p],d);notify();return Promise.resolve()},
    delete:function(){delete docs[p];notify();return Promise.resolve()},
    onSnapshot:function(fn){var s={p:p,fn:fn};subs.push(s);setTimeout(function(){fn(snap(p))},10);return function(){var i=subs.indexOf(s);if(i>=0)subs.splice(i,1)}}}}
  function put(o){if(o.set)docs[o.p]=clone(o.d);else{docs[o.p]=docs[o.p]||{};merge(docs[o.p],o.d)}(o.del||[]).forEach(function(k){delete docs[o.p][k]})}
  P.db={doc:D,collection:function(c){return Q(c,[])},
    batch:function(ops){ops.forEach(put);notify();return Promise.resolve()},
    tx:function(ps,fn){var ops=fn(ps.map(function(p){return docs[p]?clone(docs[p]):null}))||[];if(ops.length){ops.forEach(put);notify()}return Promise.resolve(ops.length)}};
  P.role=localStorage.getItem('hihi.demo.role')||'admin';if(['admin','manager','md'].indexOf(P.role)<0)P.role='admin';
  /* 시험 모드에서도 담당자 링크(?demo&join=…)를 열면 담당자로 바뀜 */
  /* 이미 담당자면 실제 사이트처럼 아무 일 없음 */
  if(JOIN){if(P.role!=='manager'){var sk=docs['keys/staff'];if(sk&&sk.key===JOIN){P.role='manager';localStorage.setItem('hihi.demo.role','manager');docs['staff/demo-manager']=staffDoc(JOIN);persist();P.joined=true}else P.joinErr=true}dropJoin()}
  P.admin=P.role!=='md';P.uid=P.admin?'demo-'+P.role:'demo-md';P.email=P.admin?'demo@local':'';
  P.ready=Promise.resolve();
  P.login=function(r){localStorage.setItem('hihi.demo.role',r||'admin');location.reload()};
  P.logout=function(){localStorage.setItem('hihi.demo.role','md');location.reload()};
  P.batchSet=function(entries,onProg){entries.forEach(function(e){docs[e[0]]=clone(e[1])});notify();onProg&&onProg(entries.length,entries.length);return Promise.resolve()};
  P.reset=function(){if(confirm('데모 데이터를 모두 지울까요?')){localStorage.removeItem(KEY);location.reload()}};
}

/* ───────── 기존 데이터 파일 넣기 ───────── */
P.importFile=function(file){return file.text().then(function(txt){var j=JSON.parse(txt),ent=[];
  Object.keys(j.docs||{}).forEach(function(p){if(COLLS.indexOf(p.split('/')[0])>=0&&p.split('/').length===2)ent.push([p,j.docs[p]])});
  Object.keys(j.samples||{}).forEach(function(id){ent.push(['samp/'+id,{camp:id,data:JSON.stringify(j.samples[id])}])});
  if(!ent.length)throw new Error('empty');
  var bar=document.getElementById('pfBar');
  return P.batchSet(ent,function(n,t){if(bar)bar.querySelector('span').textContent='데이터 넣는 중 '+n+' / '+t}).then(function(){location.reload()})})};
function firstRunBar(){if(P.role!=='admin'||!P.db)return;
  P.db.collection('camps').get().then(function(q){if(!q.empty)return;
    var d=document.createElement('div');d.id='pfBar';d.className='pf-bar';
    d.innerHTML='<span>등록된 기획전이 없어요. 전달받은 데이터 파일(.json)이 있으면 올려서 시작하세요.</span><label class="pf-btn">데이터 파일 올리기<input type="file" accept=".json" hidden></label>';
    d.querySelector('input').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;d.querySelector('span').textContent='파일을 읽는 중';
      P.importFile(f).catch(function(){d.querySelector('span').textContent='파일을 넣지 못했어요. 전달받은 .json 파일인지 확인해 주세요'})});
    document.body.appendChild(d)})}

if(LIVE)liveSetup();else demoSetup();

window.claude={use:function(n){return P.ready.then(function(){
  if(n==='db')return P.authErr?null:P.db;
  if(n==='user')return{id:function(){return Promise.resolve(P.uid)},role:function(){return Promise.resolve(P.role)},isOwner:function(){return Promise.resolve(P.admin)},canEdit:function(){return Promise.resolve(P.admin)},can:function(){return Promise.resolve(!P.authErr)}};
  if(n==='downloads')return{save:function(o){saveFile(o.filename,o.data);return Promise.resolve()}};
  return null})}};
P.ready.then(function(){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',firstRunBar);else firstRunBar()});
})();
