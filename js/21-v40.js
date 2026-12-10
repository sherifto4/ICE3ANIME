
/* ===== v40: map fun pack (jump pads + medic stations on every map) and King of the Hill mode (additive, all guarded) ===== */
(function(){try{
const sv=()=>{try{localStorage.setItem('ice3',JSON.stringify(GS))}catch(e){}};
const kh=()=>!!GS.kh&&(curMode==0||curMode==4);
let pads=[],meds=[],hill=null,pts=0,hT=0,pc=0,tt=0,ck=0;
const all=()=>[].concat(pads,meds,hill?[hill]:[]).map(o=>o.g);
const clear=()=>{all().forEach(o=>{try{S.remove(o)}catch(e){}});pads=[];meds=[];hill=null};
const land=(a,b)=>{for(let i=0;i<30;i++){const an=Math.random()*6.283,r=a+Math.random()*(b-a),x=Math.cos(an)*r,z=Math.sin(an)*r;if(Math.abs(x)<67&&Math.abs(z)<67&&TR.h(x,z)>.4)return[x,z]}return null};
const disc=(rad,col,op)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(rad,24),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;return m};
const mkPad=(x,z,col,kind)=>{const g=new THREE.Group();g.add(disc(1.7,col,.75));const r=disc(2.1,col,.25);r.position.y=.02;g.add(r);
 const b=new THREE.Mesh(new THREE.CylinderGeometry(.5,1.2,kind=='pad'?7:4,10,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false}));b.position.y=kind=='pad'?3.5:2;g.add(b);
 g.position.set(x,TR.h(x,z)+.08,z);S.add(g);return {g,x,z}};
const mkHill=()=>{const p=land(18,52);if(!p)return;const g=new THREE.Group(),r=new THREE.Mesh(new THREE.RingGeometry(8.2,9,48),new THREE.MeshBasicMaterial({color:0xffc83d,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));r.rotation.x=-Math.PI/2;g.add(r);
 const f=disc(8.2,0xffc83d,.12);f.position.y=.02;g.add(f);const b=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,34,8,1,true),new THREE.MeshBasicMaterial({color:0xffc83d,transparent:true,opacity:.35,depthWrite:false}));b.position.y=17;g.add(b);
 g.position.set(p[0],TR.h(p[0],p[1])+.1,p[1]);S.add(g);hill={g,x:p[0],z:p[1],r};hT=0};
const hud=document.createElement('div');hud.style.cssText='position:fixed;top:calc(72px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);font:700 14px sans-serif;color:#ffc83d;background:rgba(0,0,0,.45);padding:3px 14px;border-radius:12px;pointer-events:none;display:none';document.body.appendChild(hud);
const setup=()=>{if(curMode==3)return;for(let i=0;i<5;i++){const p=land(10,62);if(p)pads.push(mkPad(p[0],p[1],0x35e0ff,'pad'))}for(let i=0;i<2;i++){const p=land(12,58);if(p)meds.push(mkPad(p[0],p[1],0x3dff7a,'med'))}if(kh()){pts=0;mkHill();msg('👑 سيطر على التل الذهبي: 100 نقطة للفوز')}};
const _s0=start0;start0=function(){clear();const r=_s0.apply(this,arguments);try{pts=0;setup()}catch(e){}return r};
const _eg=endGame;endGame=function(){const r=_eg.apply(this,arguments);try{clear()}catch(e){}return r};
const _l0=loop0;loop0=function(t){const r=_l0.apply(this,arguments);try{
 const on=playing&&!paused&&!dead,n=performance.now(),dt=Math.min(.1,(n-tt)/1000||.016);tt=n;
 if(!on){hud.style.display='none';return r}
 if(all().length&&!all()[0].parent){all().forEach(o=>S.add(o))}
 pc-=dt;const k=1+.08*Math.sin(n/160);
 for(const q of pads){q.g.scale.set(k,1,k);const d=Math.hypot(P.x-q.x,P.z-q.z);if(d<2&&pc<=0&&P.y-TR.h(q.x,q.z)<3){P.vy=10.5;P.g=0;pc=.6;beep(700,.1,.15)}}
 for(const q of meds){if(Math.hypot(P.x-q.x,P.z-q.z)<2.2&&P.hp<100)P.hp=Math.min(100,P.hp+8*dt)}
 if(hill){const inn=Math.hypot(P.x-hill.x,P.z-hill.z)<9;hill.r.material.color.setHex(inn?0x5dff8a:0xffc83d);if(inn)pts+=dt;hT+=dt;
  if(hT>50){const p=land(18,52);if(p){hill.x=p[0];hill.z=p[1];hill.g.position.set(p[0],TR.h(p[0],p[1])+.1,p[1]);hT=0;msg('👑 التل انتقل!')}}
  hud.style.display='block';hud.textContent='👑 التل: '+Math.floor(pts)+'/100'+(inn?' ✅':'');hud.style.color=inn?'#5dff8a':'#ffc83d';
  if(pts>=100){pts=0;try{const p=prof();p.coins+=150;saveProf(p)}catch(e){}endGame(true)}}else hud.style.display='none'
}catch(e){window.__v40e=String(e)}return r};
/* King of the Hill toggle chip next to the mode cards */
const pk=document.getElementById('pkD');
if(pk){const mkc=()=>{if(pk.querySelector('#khT'))return;const d=document.createElement('div');d.id='khT';d.className='mdx r'+(GS.kh?' on':'');
 d.innerHTML='<b>👑 ملك التل</b><small>يعمل مع وضع 20 إسقاط والساحة<br>سيطر على التل 100 ثانية • جائزة 150🪙</small>';
 d.onclick=()=>{GS.kh=GS.kh?0:1;sv();d.classList.toggle('on',!!GS.kh)};pk.appendChild(d)};
 mkc();new MutationObserver(mkc).observe(pk,{childList:true})}
window.__v40={get:()=>({pts,pads:pads.length,meds:meds.length,hill:hill?{x:hill.x,z:hill.z}:null})};
window.__ICE3_VERSION__='40';console.info('[ICE3] v40 loaded');
}catch(err){try{console.warn('[ICE3 v40]',err)}catch(_e){}}})();
