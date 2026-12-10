
/* ===== v37: records screen (achievements + local leaderboard), FPS meter, ammo-type sounds (additive, every call guarded) ===== */
(function(){try{
const ALL=[['fb','🎯 أول إسقاط'],['k10','🔟 10 إسقاطات في جولة'],['hs5','💥 5 ضربات رأس في جولة'],['gg','🔫 أنهيت Gun Game'],['hc','💀 فزت في Hardcore'],['w5','🌊 نجوت 5 موجات'],['w10','🌋 نجوت 10 موجات']];
const MN=['20 إسقاط','موجات','باتل رويال','تدريب','ساحة'];
const rd=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}};
/* records overlay */
const ov=document.createElement('div');ov.id='recOv';ov.style.cssText='position:fixed;inset:0;z-index:9998;display:none;background:rgba(4,8,14,.96);color:#fff;font:14px sans-serif;direction:rtl;overflow:auto;padding:14px';document.body.appendChild(ov);
function openRec(){const a=rd('ice3ach','{}'),b=rd('ice3lb','[]'),n=ALL.filter(x=>a[x[0]]).length;
 ov.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">🏅 السجل</b><button id="recX" style="font-size:18px;padding:6px 16px;border-radius:10px;border:0;background:#4cc9f0;color:#000">✕</button></div>'
 +'<div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:10px"><div style="flex:1;min-width:230px"><b>الإنجازات ('+n+'/'+ALL.length+')</b>'+ALL.map(x=>'<div style="padding:5px 0;opacity:'+(a[x[0]]?1:.45)+'">'+(a[x[0]]?'✅ ':'🔒 ')+x[1]+'</div>').join('')+'</div>'
 +'<div style="flex:1;min-width:230px"><b>🏆 المتصدرون (أفضل 10)</b>'+(b.length?b.map((r,i)=>'<div style="padding:5px 0">'+(i+1)+'. '+r.k+' إسقاط — '+(MN[r.m]||'')+(r.w?' — موجة '+r.w:'')+' — '+new Date(r.d).toLocaleDateString('ar')+'</div>').join(''):'<div style="opacity:.5;padding:5px 0">لا نتائج بعد</div>')+'</div></div>';
 ov.style.display='block';const x=document.getElementById('recX');if(x)x.onclick=()=>{ov.style.display='none'}}
window.__openRec=openRec;
const rb=document.createElement('button');rb.textContent='🏅';rb.title='السجل';rb.style.cssText='position:fixed;top:calc(4px + env(safe-area-inset-top,0px));left:calc(50% - 44px);z-index:50;display:none;padding:3px 10px;border-radius:14px;border:1px solid #4cc9f0;background:rgba(0,0,0,.55);color:#fff;font:15px sans-serif';
rb.onclick=openRec;document.body.appendChild(rb);
setInterval(()=>{try{rb.style.display=((window.__menuOn?window.__menuOn():!playing)&&ov.style.display!=='block')?'block':'none'}catch(e){}},400);
/* FPS meter (to measure real performance on the phone) */
const fp=document.createElement('div');fp.style.cssText='position:fixed;top:calc(44px + env(safe-area-inset-top,0px));left:8px;font:700 11px monospace;color:#5f5;background:rgba(0,0,0,.35);padding:2px 6px;border-radius:8px;pointer-events:none;display:none';document.body.appendChild(fp);
let fc=0,ft0=performance.now(),fs=0,fn=0;
const _l0=loop0;loop0=function(t){const r=_l0.apply(this,arguments);try{fc++;const n=performance.now();if(n-ft0>=500){const f=Math.round(fc*1000/(n-ft0));fc=0;ft0=n;if(playing&&!paused){fs+=f;fn++}fp.textContent='FPS '+f;fp.style.color=f>=30?'#5f5':'#f66';fp.style.display=playing?'block':'none'}}catch(e){}return r};
const _s0=start0;start0=function(){fs=fn=0;return _s0.apply(this,arguments)};
const _eg=endGame;endGame=function(){const was=dead,r=_eg.apply(this,arguments);try{if(!was&&fn){const ds=document.getElementById('ds');void 0}}catch(e){}return r};
/* ammo-type sounds: AP = sharp high click, incendiary = low thud */
const _gs=gunSnd;gunSnd=function(i){const r=_gs.apply(this,arguments);try{const a=window.__ICE3_AT&&window.__ICE3_AT();if(a==1)beep(1100,.03,.05);else if(a==2)beep(180,.06,.07)}catch(e){}return r};
window.__ICE3_VERSION__='37';console.info('[ICE3] v37 loaded');
}catch(err){try{console.warn('[ICE3 v37]',err)}catch(_e){}}})();
