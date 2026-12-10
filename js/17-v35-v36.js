
/* ===== v35+v36: ammo types (normal/AP/incendiary + tracer colors), visible extended mag, Squad ally bot with commands (additive) ===== */
(function(){try{
const sv=()=>{try{localStorage.setItem('ice3',JSON.stringify(GS))}catch(e){}};
const mkBtn=(id,x,t)=>{const b=document.createElement('div');b.id=id;b.className='btn sb';b.style.cssText='left:'+x+'px;right:auto;bottom:calc(225px + env(safe-area-inset-bottom,0px));width:auto;min-width:46px;padding:0 8px;border-radius:23px;font-size:11px;touch-action:none';b.textContent=t;document.body.appendChild(b);return b};
/* 1) ammo types: 0 normal, 1 armor-piercing (+25% dmg, 2 ammo/shot), 2 incendiary (+12% dmg, 2 ammo/shot) */
const AT=[['🔸 عادية',1,0xffe9a0],['🔹 خارقة',1.25,0x4cc9f0],['🔥 حارقة',1.12,0xff7a2e]];let at=0,inF=0;
const ab=mkBtn('bam',238,AT[0][0]);
ab.addEventListener('pointerdown',e=>{e.stopPropagation();at=(at+1)%3;ab.textContent=AT[at][0];msg('الذخيرة: '+AT[at][0]);beep(520,.04,.1)});
window.__ICE3_AT=()=>at;const _f1=fire1;fire1=function(ex){const w=W[wi],b0=w.b,h0=w.h,a0=P.ammo,m=AT[at][1];inF=1;if(m!=1){w.b=b0*m;w.h=h0*m}
 try{const r=_f1.apply(this,arguments);if(at&&P.ammo<a0&&P.ammo>0)P.ammo--;return r}finally{w.b=b0;w.h=h0;inF=0}};
const _tr=tracer;tracer=function(a,b){const n=trs.length;const r=_tr.apply(this,arguments);try{if(trs.length>n){const l=trs[trs.length-1],mt=l.material;if(mt.color){if(l._c0===undefined)l._c0=mt.color.getHex();mt.color.setHex(inF?AT[at][2]:l._c0)}}}catch(e){}return r};
/* 2) visible extended magazine */
const _bg=buildGun;buildGun=function(t){const r=_bg.apply(this,arguments);try{if(ATT.mag)bx(.04,.15,.06,0,-.11,.04,0x2b2b2b,gm)}catch(e){}return r};
/* 3) Squad v36: 3 allies in formation with walk animation + wall push; commands cycle OFF > advance > hold > cover. They weaken enemies (never kill) */
const CM=['👥 فريق: إيقاف','⬆ تقدّم','⛺ تمركز','🛡 غطّني'];let cm=0,AL=[],lt=performance.now();
const cb=mkBtn('bsq',294,CM[0]);
const rm=()=>{AL.forEach(a=>S.remove(a.g));AL=[]};
const mk=()=>{for(let i=0;i<3;i++){const g=anime(ES[0]);g.scale.setScalar(.95);const m=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0x4cc9f0}));m.position.y=2.35;g.add(m);S.add(g);AL.push({g,x:P.x-2-i*1.5,z:P.z-2+i,f:i*.25})}};
cb.addEventListener('pointerdown',e=>{e.stopPropagation();cm=(cm+1)%4;cb.textContent=CM[cm];if(cm==0)rm();else if(!AL.length&&playing){try{mk()}catch(x){rm();msg('تعذّر إنشاء الحلفاء')}}msg('الأوامر: '+CM[cm]);beep(600,.04,.1)});
const _s0=start0;start0=function(){rm();const r=_s0.apply(this,arguments);try{if(cm&&curMode!=3)mk();if(S.fog&&!S.fog._v36){S.fog.near=Math.round(S.fog.far*.18);S.fog._v36=1}}catch(e){}return r};
const _eg=endGame;endGame=function(){const r=_eg.apply(this,arguments);rm();return r};
/* 4) HUD ammo-type tag + real burn (incendiary): burning enemies lose HP over 3s, never below 8 so kills stay yours */
const hud=document.createElement('div');hud.style.cssText='position:fixed;top:calc(44px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);font:700 11px sans-serif;color:#fff;background:rgba(0,0,0,.35);padding:2px 10px;border-radius:10px;pointer-events:none';document.body.appendChild(hud);
const _f2=fire1;fire1=function(){const h0=En.map(e=>e.hp),r=_f2.apply(this,arguments);try{if(window.__ICE3_AT()==2)En.forEach((e,k)=>{if(e.hp>0&&e.hp<h0[k])e._bn=3})}catch(x){}return r};
let bt=0;
const _l0=loop0;loop0=function(t){const r=_l0.apply(this,arguments);try{
 const on=playing&&!paused&&!dead,dsp=on?'flex':'none';if(ab.style.display!=dsp){ab.style.display=dsp;cb.style.display=dsp;hud.style.display=on?'block':'none'}
 const now=performance.now(),dt=Math.min(.1,(now-lt)/1000);lt=now;
 if(on){hud.textContent='الذخيرة: '+AT[window.__ICE3_AT()][0];bt+=dt;const tk=bt>=.5;if(tk)bt=0;
  for(const e of En){if(e._bn>0&&e.hp>0){e._bn-=dt;e.hp=Math.max(8,e.hp-6*dt);if(tk)burst(new THREE.Vector3(e.x,1.6,e.z),0xff7a2e,3,1.5,.35,-1)}}}
 if(AL.length&&on){const fx=-Math.sin(yaw),fz=-Math.cos(yaw);
  AL.forEach((a,k)=>{const lat=(k-1)*3;let tx,tz,sp=cm==2?0:6;
   if(cm==1){tx=P.x+fx*10-fz*lat;tz=P.z+fz*10+fx*lat}else if(cm==2){tx=a.hx!=null?a.hx:a.x;tz=a.hz!=null?a.hz:a.z}else{tx=P.x-fx*2.5-fz*lat;tz=P.z-fz*2.5+fx*lat}
   if(cm==2){a.hx=tx;a.hz=tz}else a.hx=a.hz=null;
   const dx=tx-a.x,dz=tz-a.z,d=Math.hypot(dx,dz);let mv=0;
   if(d>1&&sp){const q=Math.min(1,sp*dt/d),n={x:a.x+dx*q,z:a.z+dz*q};push(n,.5);a.x=n.x;a.z=n.z;a.g.rotation.y=Math.atan2(-dx,-dz);mv=1}
   a.g.position.set(a.x,TR.h(a.x,a.z),a.z);animChar(a.g,mv,now/1000);
   a.f-=dt;if(a.f<=0){a.f=(cm==3?.45:.8)+k*.1;let bn=null,bd=40;for(const e of En){if(e.hp<=0||e.dead)continue;const q=Math.hypot(e.x-a.x,e.z-a.z);if(q<bd){bd=q;bn=e}}
    if(bn){a.g.rotation.y=Math.atan2(-(bn.x-a.x),-(bn.z-a.z));if(bn.hp>10)bn.hp=Math.max(10,bn.hp-5);tracer(new THREE.Vector3(a.x,TR.h(a.x,a.z)+1.3,a.z),new THREE.Vector3(bn.x,(bn.gy||0)+1.2,bn.z));beep(300,.04,.05)}}})}
}catch(e){}return r};
window.__ICE3_VERSION__='36';console.info('[ICE3] v36 loaded');
}catch(err){try{console.warn('[ICE3 v36]',err)}catch(_e){}}})();
