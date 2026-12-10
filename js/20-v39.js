
/* ===== v39: cheap sky reflection on weapon metal (one tiny canvas env map, weapons only) ===== */
(function(){try{
let ENV=null;
const mkEnv=()=>{const c=document.createElement('canvas');c.width=64;c.height=32;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,32);
 g.addColorStop(0,'#6fb4ff');g.addColorStop(.48,'#dfeeff');g.addColorStop(.52,'#8a8070');g.addColorStop(1,'#3a3328');x.fillStyle=g;x.fillRect(0,0,64,32);
 const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.needsUpdate=true;return t};
const shine=()=>{try{if(!ENV)ENV=mkEnv();gm.children.forEach(o=>{const m=o.material;if(m&&m.isMeshStandardMaterial){m.envMap=ENV;m.envMapIntensity=.7;m.metalness=Math.max(m.metalness||0,.55);m.roughness=Math.min(m.roughness==null?1:m.roughness,.42);m.needsUpdate=true}})}catch(e){}};
if(typeof buildGun==='function'){const _bg=buildGun;buildGun=function(){const r=_bg.apply(this,arguments);shine();return r};shine()}
window.__ICE3_VERSION__='39';console.info('[ICE3] v39 loaded');
}catch(err){try{console.warn('[ICE3 v39]',err)}catch(_e){}}})();
