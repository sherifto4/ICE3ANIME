
/* ===== v42: end-screen fit + hidden floating buttons on results; auto-fire fix (recoil compensation + aim assist on auto shots); more ammo ===== */
(function(){try{
/* 1) responsive end screen for short landscape phones */
const st=document.createElement('style');st.textContent='@media (max-height:520px){#dead{overflow-y:auto!important;-webkit-overflow-scrolling:touch;justify-content:flex-start!important;padding:calc(6px + env(safe-area-inset-top,0px)) 10px 10px!important}#dead *{overflow-wrap:anywhere}#dead h1,#dead h2{font-size:clamp(20px,7vh,32px)!important;margin:4px 0!important}#dead #ds{font-size:clamp(12px,3.4vh,16px)!important;line-height:1.45!important}#dead .rs{gap:6px!important}#dead .rc{padding:4px 8px!important}#dead .go{padding:6px 18px!important;font-size:clamp(12px,3.6vh,16px)!important;margin:3px!important}#dead .rb{font-size:clamp(11px,3.2vh,15px)!important}}';document.head.appendChild(st);
const vis=id=>{const e=document.getElementById(id);if(!e)return false;const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&c.opacity!=='0'&&e.getClientRects().length>0};
window.__menuOn=()=>{try{return !playing&&!vis('dead')}catch(e){return true}};
/* 2) auto-fire: bullets drifted off target (recoil climbs, no compensation). On auto shots: keep only 20% of the recoil kick and enable aim assist for that shot */
if(typeof fire1==='function'){const _f=fire1;fire1=function(ex){let a=false,p0=0,y0=0;try{a=!ex&&!!window.__afOn;p0=pitch;y0=yaw}catch(e){}const aa=GS.aa;if(a)GS.aa=1;
 try{const r=_f.apply(this,arguments);if(a){try{pitch=p0+(pitch-p0)*.2;yaw=y0+(yaw-y0)*.2}catch(e){}}return r}finally{GS.aa=aa}}}
/* 3) ammo: double pickup amounts, bigger starting reserve, kills refund half a magazine */
try{W.forEach(w=>{if(w.pk&&!w._x2){w.pk=Math.round(w.pk*2);w._x2=1}})}catch(e){}
if(typeof resetInv==='function'){const _r=resetInv;resetInv=function(){const r=_r.apply(this,arguments);try{AM[0]=240}catch(e){}return r}}
if(typeof onKill==='function'){const _k=onKill;onKill=function(e,h){const r=_k.apply(this,arguments);try{const t=W[wi].am;AM[t]=Math.min(600,(AM[t]|0)+Math.ceil(W[wi].mag*.5))}catch(x){}return r}}
window.__ICE3_VERSION__='42';console.info('[ICE3] v42 loaded');
}catch(err){try{console.warn('[ICE3 v42]',err)}catch(_e){}}})();
