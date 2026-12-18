/* 더현대Hi 기획전 운영 — Firebase 연결층
   앱은 window.claude.use('db' | 'user' | 'downloads') 형태로 데이터에 접근함.
   config.js에 Firebase 설정이 있으면 Firestore, 없으면 이 브라우저에만 저장되는 데모 모드로 동작함. */
(function(){
'use strict';
var CFG=window.FIREBASE_CONFIG||{};
var ADMINS=(window.ADMIN_EMAILS||[]).map(function(s){return String(s).trim().toLowerCase()}).filter(Boolean);
var LIVE=!!(CFG.apiKey&&CFG.projectId&&window.firebase);
var COLLS=['camps','mods','slots','rows','asks','talk','samp'];
var P=window.PLATFORM={live:LIVE,ready:null,email:'',admin:false,uid:''};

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
    auth.onAuthStateChanged(function(u){
      if(!u){auth.signInAnonymously().catch(function(e){P.authErr=codeOf(e);res()});return}
      P.uid=u.uid;P.email=(u.email||'').toLowerCase();P.admin=!u.isAnonymous&&ADMINS.indexOf(P.email)>=0;
      if(first){first=false;res()}else location.reload();
    });
  });
  P.login=function(){var pr=new firebase.auth.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});
    return auth.signInWithPopup(pr).catch(function(e){if(e&&e.code==='auth/popup-blocked')return auth.signInWithRedirect(pr);alert('로그인하지 못했어요. ('+(e&&e.code||'오류')+')')})};
  P.logout=function(){return auth.signOut()};
  function D(path){var r=fs.doc(path);return{id:r.id,path:path,
    get:function(){return r.get()},
    set:function(d){return r.set(d).catch(function(e){throw wrapErr(e)})},
    update:function(d){return r.set(d,{merge:true}).catch(function(e){throw wrapErr(e)})},
    delete:function(){return r.delete().catch(function(e){throw wrapErr(e)})},
    onSnapshot:function(a,b){return r.onSnapshot(a,function(e){b&&b(wrapErr(e))})}}}
  function Q(q){return{where:function(k,o,v){return Q(q.where(k,o,v))},orderBy:function(k,d){return Q(q.orderBy(k,d))},limit:function(n){return Q(q.limit(n))},
    get:function(){return q.get()},onSnapshot:function(a,b){return q.onSnapshot(a,function(e){b&&b(wrapErr(e))})}}}
  P.db={doc:D,collection:function(c){var q=Q(fs.collection(c));q.doc=function(id){return D(c+'/'+(id||fs.collection(c).doc().id))};return q}};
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
  var t=null;function notify(){persist();clearTimeout(t);t=setTimeout(function(){subs.forEach(function(s){s.fn(run(s.c,s.f))})},10)}
  function Q(c,f){return{where:function(k,o,v){return Q(c,f.concat([[k,o,v]]))},orderBy:function(){return Q(c,f)},limit:function(){return Q(c,f)},
    get:function(){return Promise.resolve(run(c,f))},onSnapshot:function(fn){var s={c:c,f:f,fn:fn};subs.push(s);setTimeout(function(){fn(run(c,f))},10);return function(){var i=subs.indexOf(s);if(i>=0)subs.splice(i,1)}},
    doc:function(id){return D(c+'/'+(id||Math.random().toString(36).slice(2,12)))}}}
  function D(p){return{id:p.split('/').pop(),path:p,get:function(){return Promise.resolve(snap(p))},
    set:function(d){docs[p]=clone(d);notify();return Promise.resolve()},
    update:function(d){docs[p]=docs[p]||{};merge(docs[p],d);notify();return Promise.resolve()},
    delete:function(){delete docs[p];notify();return Promise.resolve()},
    onSnapshot:function(fn){setTimeout(function(){fn(snap(p))},10);return function(){}}}}
  P.db={doc:D,collection:function(c){return Q(c,[])}};
  P.admin=localStorage.getItem('hihi.demo.admin')!=='0';P.uid='demo';P.email=P.admin?'demo@local':'';
  P.ready=Promise.resolve();
  P.login=function(){localStorage.setItem('hihi.demo.admin','1');location.reload()};
  P.logout=function(){localStorage.setItem('hihi.demo.admin','0');location.reload()};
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
function firstRunBar(){if(!P.admin||!P.db)return;
  P.db.collection('camps').get().then(function(q){if(!q.empty)return;
    var d=document.createElement('div');d.id='pfBar';d.className='pf-bar';
    d.innerHTML='<span>등록된 기획전이 없어요. 전달받은 데이터 파일(.json)이 있으면 올려서 시작하세요.</span><label class="pf-btn">데이터 파일 올리기<input type="file" accept=".json" hidden></label>';
    d.querySelector('input').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;d.querySelector('span').textContent='파일을 읽는 중';
      P.importFile(f).catch(function(){d.querySelector('span').textContent='파일을 넣지 못했어요. 전달받은 .json 파일인지 확인해 주세요'})});
    document.body.appendChild(d)})}

if(LIVE)liveSetup();else demoSetup();

window.claude={use:function(n){return P.ready.then(function(){
  if(n==='db')return P.authErr?null:P.db;
  if(n==='user')return{id:function(){return Promise.resolve(P.uid)},isOwner:function(){return Promise.resolve(P.admin)},canEdit:function(){return Promise.resolve(P.admin)},can:function(){return Promise.resolve(!P.authErr)}};
  if(n==='downloads')return{save:function(o){saveFile(o.filename,o.data);return Promise.resolve()}};
  return null})}};
P.ready.then(function(){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',firstRunBar);else firstRunBar()});
})();
