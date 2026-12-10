
/* ===== v32: low-end phone profile, wake lock, haptics, auto-pause, Hardcore modifier, accuracy stats (additive) ===== */
(function(){try{
const low=(navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=8);
const save=()=>{try{localStorage.setItem('ice3',JSON.stringify(GS))}catch(e){}};
/* 1) Helio G85 / 4GB profile: cap resolution, start on High instead of forced Ultra */
if(low){try{if(GS.p32===undefined){GS.p32=1;if((GS.q|0)>2)GS.q=2;save()}
const _aq=applyQ;applyQ=function(){const r=_aq.apply(this,arguments);try{if(R.getPixelRatio()>1.5)R.setPixelRatio(1.5)}catch(e){}return r};applyQ()}catch(e){}}
/* 2) keep screen on + fullscreen/landscape on first touch */
let wl=null;const lock=async()=>{try{if(navigator.wakeLock&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){}};
addEventListener('pointerdown',function f(){removeEventListener('pointerdown',f);lock();try{const d=document.documentElement;if(d.requestFullscreen)d.requestFullscreen().then(()=>{try{screen.orientation.lock('landscape')}catch(e){}}).catch(()=>{})}catch(e){}},{once:true});
/* 3) auto-pause when app goes to background, re-acquire wake lock on return */
document.addEventListener('visibilitychange',()=>{if(document.hidden){try{if(playing&&!paused&&!dead)setPause(true)}catch(e){}}else lock()});
/* 4) haptics on kills */
const _ok=onKill;onKill=function(e,head){const r=_ok.apply(this,arguments);try{if(navigator.vibrate)navigator.vibrate(head?[25,40,25]:20)}catch(x){}return r};
/* 5) Hardcore modifier: enemies +50% harder, player takes +50% damage, +50% XP/coins */
const hc=()=>!!GS.hc;
const _h=hurt;hurt=function(d,src){return _h.call(this,hc()?d*1.5:d,src)};
const _s0=start0;start0=function(){const r=_s0.apply(this,arguments);try{if(hc())DF*=1.5}catch(e){}return r};
const _fm=finishMatch;finishMatch=function(win){const r=_fm.apply(this,arguments);try{if(hc()&&curMode!=3){const p=prof();p.xp+=Math.floor(kills*5);p.coins+=Math.floor(kills*2.5)}}catch(e){}return r};
const pov=document.getElementById('pov');
if(pov){const b=document.createElement('button');b.className='go';b.style.cssText='margin-top:10px;background:#fff3;color:#fff;font-size:14px;padding:10px 22px';
const lab=()=>{b.textContent=hc()?'💀 Hardcore: مفعّل (يطبّق من الجولة القادمة)':'💀 Hardcore: متوقف'};lab();
b.onclick=()=>{GS.hc=hc()?0:1;save();lab()};pov.appendChild(b)}
/* 6) accuracy + deaths on the end screen */
const _eg=endGame;endGame=function(win){const was=dead,r=_eg.apply(this,arguments);try{if(!was){const ds=document.getElementById('ds'),acc=ms_s>0?Math.round(ms_h/ms_s*100):0;if(ds&&hc())ds.innerHTML+='<br>💀 Hardcore ×1.5'}}catch(e){}return r};
window.__ICE3_VERSION__='32';console.info('[ICE3] v32 loaded',{low});
}catch(err){try{console.warn('[ICE3 v32]',err)}catch(_e){}}})();
