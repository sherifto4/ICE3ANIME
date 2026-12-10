
/* ===== ICE3 v23: every enemy is a shooter - visible enemy fire, reaction delay ===== */
(function(){try{
const _es=eShoot,o=new THREE.Vector3(),t=new THREE.Vector3(),NOW=()=>performance.now();
eShoot=function(e,d){
 if(curMode==3)return _es.apply(this,arguments);
 if(!e.see){e._sT=0;return _es.apply(this,arguments)}
 const n=NOW();if(!e._sT)e._sT=n;
 /* short reaction time after first spotting you, shorter on harder difficulty */
 if(n-e._sT<(650/Math.max(.6,DF))*(e.ty==3?1.6:1)){e.dir=Math.random()<.4?-e.dir:e.dir;return}
 try{const k=e.sc||1,dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1;
  o.set(e.x+dx/l*.6,(e.gy||0)+1.35*k,e.z+dz/l*.6);
  const m=Math.min(1.4,.25+d/60);t.set(P.x+(Math.random()-.5)*m*2,P.y-.25+(Math.random()-.5)*m,P.z+(Math.random()-.5)*m*2);
  tracer(o,t)}catch(x){}
 return _es.apply(this,arguments)};
}catch(e){try{console.warn('ICE3 v23',e)}catch(_){}}})();
