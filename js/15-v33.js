
/* ===== v33: AI distance throttling, Gun Game, achievements, scene light, PWA offline cache (additive) ===== */
(function(){try{
const save=()=>{try{localStorage.setItem('ice3',JSON.stringify(GS))}catch(e){}};
const hc=()=>!!GS.hc,gg=()=>!!GS.gg&&(curMode==0||curMode==4);
/* 1) performance: far enemies think every 3rd frame (accumulated dt), near ones every frame */
const _eu=eUpd;eUpd=function(e,dt){if(e.hp>0&&!e.dead&&e.ty!=2){if(e._i===undefined)e._i=Math.random()*3|0;if(Math.hypot(e.x-P.x,e.z-P.z)>45){e._ad=(e._ad||0)+dt;if((SN+e._i)%3)return;dt=e._ad;e._ad=0}else e._ad=0}return _eu.call(this,e,dt)};
/* 2) visuals: soft sky/ground bounce light for a richer, PUBG-like contrast */
const hl=new THREE.HemisphereLight(0xcfe3ff,0x4a3f2c,.32);
const _l0=loop0;loop0=function(t){if(!hl.parent)try{S.add(hl)}catch(e){}return _l0.apply(this,arguments)};
/* 3) Gun Game: weapon ladder, a new weapon each kill (modes: first-to-20 and arena) */
const LAD=[7,13,6,11,3,16,12,4,0,1,15,17,10,5,2];let gi=0;
const give=i=>{try{const id=LAD[i];inv[0]={t:id,a:W[id].mag};equip(0);P.ammo=MG();AM[W[id].am]=Math.max(AM[W[id].am]|0,W[id].mag*4)}catch(e){}};
const _s0=start0;start0=function(){const r=_s0.apply(this,arguments);try{if(gg()){gi=0;give(0);msg('🔫 Gun Game: '+W[LAD[0]].n)}}catch(e){}return r};
const _ok=onKill;onKill=function(e,head){const r=_ok.apply(this,arguments);try{
 if(gg()&&!dead){gi++;if(gi>=LAD.length){GG_WIN=1;endGame(true)}else{give(gi);msg('🔫 '+(gi+1)+'/'+LAD.length+' — '+W[LAD[gi]].n)}}
 ach('fb');if(kills>=10)ach('k10');if(ms_hd>=5)ach('hs5')}catch(x){}return r};
let GG_WIN=0;
/* 4) achievements (saved in localStorage 'ice3ach'), +50 coins each */
const AC={fb:'🎯 أول إسقاط',k10:'🔟 10 إسقاطات في جولة',hs5:'💥 5 ضربات رأس في جولة',gg:'🔫 أنهيت Gun Game',hc:'💀 فزت في Hardcore'};
const rd=()=>{try{return JSON.parse(localStorage.getItem('ice3ach')||'{}')}catch(e){return{}}};
function ach(k){const a=rd();if(a[k])return;a[k]=1;try{localStorage.setItem('ice3ach',JSON.stringify(a))}catch(e){}try{const p=prof();p.coins+=50;saveProf(p)}catch(e){}try{msg('🏅 إنجاز: '+AC[k]);feed('🏅 '+AC[k]+' +50🪙')}catch(e){}}
const _fm=finishMatch;finishMatch=function(win){const r=_fm.apply(this,arguments);try{if(win&&GG_WIN){ach('gg');const p=prof();p.coins+=150;saveProf(p)}if(win&&hc())ach('hc')}catch(e){}GG_WIN=0;return r};
/* 5) Gun Game toggle chip next to the mode cards */
const pk=document.getElementById('pkD');
if(pk){const mk=()=>{if(pk.querySelector('#ggT'))return;const d=document.createElement('div');d.id='ggT';d.className='mdx r'+(GS.gg?' on':'');
 d.innerHTML='<b>🔫 Gun Game</b><small>يعمل مع وضع 20 إسقاط والساحة<br>سلاح جديد بعد كل إسقاط • جائزة 150🪙</small>';
 d.onclick=()=>{GS.gg=GS.gg?0:1;save();d.classList.toggle('on',!!GS.gg)};pk.appendChild(d)};
 mk();new MutationObserver(mk).observe(pk,{childList:true})}
/* 6) PWA: offline after first online load (needs https or localhost) */
try{if(/^https?:/.test(location.protocol)){const l=document.createElement('link');l.rel='manifest';l.href='manifest.json';document.head.appendChild(l);if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}}catch(e){}
window.__ICE3_VERSION__='33';console.info('[ICE3] v33 loaded');
}catch(err){try{console.warn('[ICE3 v33]',err)}catch(_e){}}})();
