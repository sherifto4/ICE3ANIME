
/* ===== v38: hit-spark color by ammo type, FPS log per map saved in 'ice3fps' and shown in the records screen (additive, all guarded) ===== */
(function(){try{
/* 1) hit sparks follow ammo type (AP cyan, incendiary orange): detected via enemy HP drop around each shot (hitFx is private to the game, so it is not wrapped) */
if(typeof fire1==='function'){const _f=fire1;fire1=function(){const h0=En.map(e=>e.hp),r=_f.apply(this,arguments);try{const a=window.__ICE3_AT&&window.__ICE3_AT();if(a)En.forEach((e,k)=>{if(e.hp<h0[k])burst(new THREE.Vector3(e.x,1.4,e.z),a==1?0x4cc9f0:0xff7a2e,a==1?6:8,3,.4,-1)})}catch(x){}return r}}
/* 2) FPS log per map: average + lowest, saved every ~5s while playing so you can read it in the records screen */
const rd=()=>{try{return JSON.parse(localStorage.getItem('ice3fps')||'{}')}catch(e){return{}}};
let fc=0,t0=performance.now(),sum=0,cnt=0,mn=999,lastSave=0,curMap=-1;
const _s0=start0;start0=function(){sum=0;cnt=0;mn=999;fc=0;t0=performance.now();lastSave=t0;curMap=GS.map|0;return _s0.apply(this,arguments)};
const _l0=loop0;loop0=function(t){const r=_l0.apply(this,arguments);try{fc++;const n=performance.now();
 if(n-t0>=500){const f=fc*1000/(n-t0);fc=0;t0=n;if(playing&&!paused&&!dead){sum+=f;cnt++;if(f<mn)mn=f}
  if(playing&&cnt>=6&&n-lastSave>5000){lastSave=n;const o=rd();o[curMap]={a:Math.round(sum/cnt),m:Math.round(mn),s:cnt,d:Date.now()};try{localStorage.setItem('ice3fps',JSON.stringify(o))}catch(e){}}}
}catch(e){}return r};
/* 3) show the FPS table inside the records overlay whenever it opens */
const ov=document.getElementById('recOv');
if(ov)new MutationObserver(()=>{try{if(ov.style.display==='block'&&!ov.querySelector('#fpsRec')){const o=rd(),ks=Object.keys(o);
 const nm=i=>{try{return MAPS[i].n}catch(e){return 'خريطة '+i}};
 const d=document.createElement('div');d.id='fpsRec';d.style.cssText='margin-top:14px';
 d.innerHTML='<b>📊 أداء FPS لكل خريطة (متوسط / الأدنى)</b>'+(ks.length?ks.map(k=>'<div style="padding:4px 0;color:'+(o[k].a>=30?'#7f7':'#f77')+'">'+nm(k)+': '+o[k].a+' / '+o[k].m+'</div>').join(''):'<div style="opacity:.5;padding:4px 0">العب جولة أولاً</div>');
 ov.appendChild(d)}}catch(e){}}).observe(ov,{attributes:true,attributeFilter:['style']});
window.__ICE3_VERSION__='38';console.info('[ICE3] v38 loaded');
}catch(err){try{console.warn('[ICE3 v38]',err)}catch(_e){}}})();
