
/* ===== v43: Gun Game / King of the Hill are OFF at every launch and show clear status; weapon is never wiped; viewmodel self-heal after kills ===== */
(function(){try{
GS.gg=0;GS.kh=0; /* الأوضاع الخاصة تبدأ متوقفة دائماً حتى لا تغيّر سلاحك بالخطأ */
const paint=()=>{try{[['ggT','gg','🔫 Gun Game'],['khT','kh','👑 ملك التل']].forEach(a=>{const d=document.getElementById(a[0]);if(!d)return;const b=d.querySelector('b'),on=!!GS[a[1]];if(b)b.textContent=a[2]+(on?'  ✅ مفعّل':'  ⛔ متوقف');d.style.outline=on?'2px solid #5dff8a':'2px solid #555'})}catch(e){}};
setInterval(paint,400);paint();
const bd=document.createElement('div');bd.style.cssText='position:fixed;top:calc(96px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);font:700 12px sans-serif;color:#ffb703;background:rgba(0,0,0,.5);padding:2px 12px;border-radius:10px;pointer-events:none;display:none';document.body.appendChild(bd);
const _l0=loop0;loop0=function(t){const r=_l0.apply(this,arguments);try{const on=playing&&!paused&&!dead&&GS.gg&&(curMode==0||curMode==4);bd.style.display=on?'block':'none';if(on)bd.textContent='🔫 Gun Game — '+W[wi].n}catch(e){}return r};
/* حماية: بعد كل إسقاط تأكد أن نموذج السلاح ظاهر، وأعد بناءه إن كان فارغاً */
const _ok=onKill;onKill=function(e,h){const r=_ok.apply(this,arguments);try{gm.visible=true;if(gm.children.length===0&&inv[cur])buildGun(wi)}catch(x){}return r};
window.__ICE3_VERSION__='43';console.info('[ICE3] v43 loaded');
}catch(err){try{console.warn('[ICE3 v43]',err)}catch(_e){}}})();
