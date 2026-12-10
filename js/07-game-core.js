
/* ===== v31: terrain API stub (real implementation is in the v31 block at the end) ===== */
var TR={gv:new THREE.Vector3(),sB(){},sE(){},begin(){},build(){},rec(){},ri(){},h(){return 0},ray(){return 1e9},nrm(a,b,o){return o.set(0,1,0)},step(c){beep(fsf*(c?.7:1),.05,c?.02:.05)},sd(){return''}};
var lastAm='';const $=id=>document.getElementById(id),c=$('c');var LGN=0,ATT={sc:0,sup:0,grip:0,mag:0},SKI=0,OFI=0,lastSK=-1,GT=0,swT=0,drop=false,zone=null,adT=30,smokes=[],crates=[],lastWin=false;const EN={},T=s=>LGN&&EN[s]||s;const XA=[['كاتم صوت',0x7a7f86,'هدوء'],['مقبض أمامي',0x8a6a45,'-30% ارتداد'],['مخزن ممتد',0x66e0a3,'+40% سعة'],['منظار 2x',0x4cc9f0,'2x'],['منظار 4x',0x4a90ff,'4x'],['منظار 6x',0xc77dff,'6x']],OF=[{n:'أزرق',c:0x2d6a9f,p:0,h:'#2d6a9f'},{n:'أحمر',c:0xb02a2a,p:100,h:'#b02a2a'},{n:'أسود',c:0x222a30,p:200,h:'#222a30'},{n:'وردي',c:0xc2548a,p:150,h:'#c2548a'},{n:'ذهبي',c:0xd4a017,p:300,h:'#d4a017'}],SK=[{n:'أصلي',c:null,p:0,h:'#667'},{n:'نيون',c:0x00e5ff,p:150,h:'#00e5ff'},{n:'ناري',c:0xff4d00,p:250,h:'#ff4d00'},{n:'ذهبي',c:0xffd700,p:400,h:'#ffd700'}];
const R=new THREE.WebGLRenderer({canvas:c,antialias:!(('ontouchstart' in window)||navigator.maxTouchPoints>0),powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
const S=new THREE.Scene();S.background=new THREE.Color(0x9ec9e8);S.fog=new THREE.Fog(0xe3c79a,35,130);const SU={a:{value:new THREE.Color(0xf2d19a)},b:{value:new THREE.Color(0x387fdc)},sd:{value:new THREE.Vector3(.5,.8,.33)},tm:{value:0},cl:{value:1}};const sky=new THREE.Mesh(new THREE.SphereGeometry(190,24,12),new THREE.ShaderMaterial({uniforms:SU,side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b,sd;uniform float tm,cl;varying vec3 p;float h2(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}float fb(vec2 x){float v=0.,k=.5;for(int i=0;i<4;i++){v+=k*n2(x);x*=2.03;k*=.5;}return v;}void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 col=mix(a,b,pow(h,.45));float L=clamp(dot(a+b,vec3(.6)),0.,1.);float mu=max(dot(d,sd),0.);col+=vec3(1.,.85,.6)*(pow(mu,24.)*.3+pow(mu,600.)*1.4)*clamp(L*2.5,0.,1.);col+=a*pow(mu,3.)*.12*(1.-h);if(cl>.5&&d.y>.02){vec2 uv=d.xz/(d.y+.25)*1.4+vec2(tm*.012,tm*.005);float c=smoothstep(.45,.78,fb(uv))*smoothstep(.02,.22,d.y);vec3 cc=mix(vec3(1.),a*1.1+.35,.35)*clamp(L*1.8,.1,1.);col=mix(col,cc,c*.6);}gl_FragColor=vec4(col,1.);}'}));S.add(sky);
const cam=new THREE.PerspectiveCamera(75,1,.1,200);cam.rotation.order='YXZ';S.add(cam);
const hemi=new THREE.HemisphereLight(0xffffff,0xc9a66b,.6);S.add(hemi);
const sun=new THREE.DirectionalLight(0xfff1d0,1.5);sun.position.set(30,50,20);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-70,right:70,top:70,bottom:-70,far:150});sun.shadow.mapSize.set(1024,1024);S.add(sun);
const obs=[],meshes=[],WG=new THREE.Group();S.add(WG);
const BC=[0xc4121f,0x2ecc4a,0xf4d21b,0x9b35ff,0x2d8cff],bcol=()=>BC[GS.blood|0],DUST=[0xc8b48a,0x9aa0a6,0xffffff,0x888888,0x6a7a5a,0xd9b77c,0xe8eef5,0x8a96a6];
const pk=[],parts=[],decals=[],gl=[];let spawns=[],startPos=[0,50],snow=null,TX,WT,CT,curMap=0;
const exl=new THREE.PointLight(0xffa040,0,28);S.add(exl);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshStandardMaterial({roughness:1}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
const W0=[{n:'ICE-R',mag:30,rate:.1,b:25,h:70,sp:.012,r0:120,fov:50,a:30,r:120},{n:'ICE-P',mag:12,rate:.28,b:34,h:95,sp:.008,r0:60,fov:55,a:12,r:60},{n:'ICE-S',mag:5,rate:1.1,b:100,h:200,sp:.002,r0:20,fov:22,a:5,r:20}];
const W=[{n:'M416',at:'5.56',mag:30,rate:.085,b:24,h:62,sp:.009,fov:52,pk:30,rl:1.8,rec:.010,mz:-.8,am:0,fm:[0,1,2]},{n:'AKM',at:'7.62',mag:30,rate:.105,b:34,h:85,sp:.013,fov:55,pk:30,rl:2.1,rec:.016,mz:-.88,am:1,fm:[0,1]},{n:'AWM',at:'.300',mag:5,rate:1.5,b:110,h:260,sp:.0012,fov:18,pk:6,rl:2.8,rec:.05,mz:-1,am:2,fm:[1]},{n:'UZI',at:'9mm',mag:25,rate:.06,b:17,h:34,sp:.016,fov:60,pk:50,rl:1.7,rec:.008,mz:-.6,am:3,fm:[0,1]},{n:'UMP45',at:'.45',mag:25,rate:.092,b:21,h:42,sp:.011,fov:56,pk:50,rl:1.9,rec:.009,mz:-.7,am:4,fm:[0,1,2]},{n:'Kar98k',at:'7.62',mag:5,rate:1.7,b:90,h:200,sp:.0015,fov:20,pk:10,rl:3,rec:.045,mz:-1,am:1,fm:[1]},{n:'S686',at:'12G',mag:2,rate:.45,b:11,h:20,sp:.045,fov:58,pk:8,rl:2.4,rec:.03,mz:-.8,am:5,fm:[1],pel:9},{n:'P1911',at:'.45',mag:7,rate:.2,b:30,h:70,sp:.009,fov:62,pk:21,rl:1.5,rec:.02,mz:-.35,am:4,fm:[1]},{n:'M249',at:'LMG',mag:75,rate:.075,b:20,h:46,sp:.014,fov:58,pk:75,rl:4.2,rec:.012,mz:-.95,am:6,fm:[0]},{n:'THERMAL-X',at:'.300',mag:5,rate:1.3,b:95,h:230,sp:.001,fov:14,pk:6,rl:2.6,rec:.04,mz:-1,am:2,fm:[1],th:1},{n:'MK14',at:'7.62',mag:10,rate:.21,b:52,h:125,sp:.003,fov:34,pk:20,rl:2.2,rec:.028,mz:-1,am:1,fm:[1]},{n:'DBS',at:'12G',mag:5,rate:.55,b:12,h:22,sp:.04,fov:58,pk:10,rl:3,rec:.032,mz:-.85,am:5,fm:[1],pel:8},{n:'AKSU-74',at:'5.45',mag:30,rate:.07,b:20,h:48,sp:.012,fov:56,pk:30,rl:1.7,rec:.009,mz:-.65,am:0,fm:[0,1]},{n:'DEAGLE',at:'.50',mag:7,rate:.32,b:55,h:140,sp:.007,fov:62,pk:21,rl:1.6,rec:.035,mz:-.33,am:4,fm:[1]},{n:'SPAS-12',at:'12G',mag:8,rate:.38,b:10,h:18,sp:.05,fov:58,pk:16,rl:3.2,rec:.035,mz:-.72,am:5,fm:[1],pel:9}];
const free=(x,z,r)=>!obs.some(o=>x>o.x0-r&&x<o.x1+r&&z>o.z0-r&&z<o.z1+r);
const fmt=t=>(t/60|0)+':'+('0'+(t%60|0)).slice(-2);
function cvs(n){const k=document.createElement('canvas');k.width=k.height=n;return k}
function tex(k,rep){const t=new THREE.CanvasTexture(k);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=4;return t}
function mkGround(b,d,l){return tex(cvs(4),1)}
function mkTex(b,ln,rep){const k=cvs(256),g=k.getContext('2d');g.fillStyle=b;g.fillRect(0,0,256,256);for(let i=0;i<2500;i++){g.fillStyle='rgba(60,50,40,'+Math.random()*.12+')';g.fillRect(Math.random()*256,Math.random()*256,2,2)}g.strokeStyle=ln;g.lineWidth=2;for(let y=0;y<=256;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke();for(let x=(y/64%2)*64;x<256;x+=128){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+64);g.stroke()}}return tex(k,rep)}
function wTex(b,w){const k=cvs(128),g=k.getContext('2d');g.fillStyle=b;g.fillRect(0,0,128,128);g.fillStyle=w;for(let y=10;y<128;y+=32)for(let x=8;x<128;x+=32)g.fillRect(x,y,18,18);return tex(k,1)}
function mkStripe(){const k=cvs(128),g=k.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,128,128);g.fillStyle='rgba(0,0,0,.28)';for(let x=0;x<128;x+=16)g.fillRect(x,0,3,128);return tex(k,1)}

/* ===== v20: shared materials, instancing, pools ===== */
const MC={};function smat(col,map,nm){const k=col+'|'+(map?map.uuid:'-')+(nm?'n':'');return MC[k]||(MC[k]=new THREE.MeshStandardMaterial({color:col,map:nm?null:(map||TX),roughness:nm?1:.9}))}
let IM={};const _D=new THREE.Object3D(),IG={};
function inst(k,geo,mat,x,y,z,rx,ry,rz,sx,sy,sz,order,ray){let o=IM[k];if(!o){o=new THREE.InstancedMesh(geo,mat,400);o.count=0;o.frustumCulled=false;o.castShadow=true;o.receiveShadow=true;o.userData.keep=1;WG.add(o);IM[k]=o;if(ray)meshes.push(o)}if(o.count>=400)return;_D.rotation.order=order||'XYZ';_D.position.set(x,y,z);_D.rotation.set(rx,ry,rz);_D.scale.set(sx,sy,sz);_D.updateMatrix();TR.ri(o,o.count,x,z);o.setMatrixAt(o.count++,_D.matrix);o.instanceMatrix.needsUpdate=true}
function gg(k,f){return IG[k]||(IG[k]=f())}

const BI={};
function ibox(x,y,z,w,h,d,mat,cyl){TR.rec(x,y,z,w,h,d);const key=mat.uuid+(cyl?'c':'b');let a=BI[key]||(BI[key]=[]),o=a[a.length-1];if(!o||o.count>=512){o=new THREE.InstancedMesh(gg(cyl?'ucy':'ubx',()=>cyl?new THREE.CylinderGeometry(.5,.5,1,12):new THREE.BoxGeometry(1,1,1)),mat,512);o.count=0;o.frustumCulled=false;o.castShadow=o.receiveShadow=true;o.userData.keep=1;WG.add(o);meshes.push(o);a.push(o)}_D.rotation.set(0,0,0);_D.position.set(x,y,z);_D.scale.set(w,h,d);_D.updateMatrix();o.setMatrixAt(o.count++,_D.matrix);o.instanceMatrix.needsUpdate=true}
function box(x,z,w,d,h,col,cyl,mp){ibox(x,h/2,z,w,h,cyl?w:d,smat(col,mp),cyl);obs.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2})}
function deco(x,y,z,w,h,d,col){ibox(x,y,z,w,h,d,smat(col,null),0)}
function house(x,z,w,d,col,hh=4,roof=0x8a6a45){interiors.push({x,z,w,d});const g=2.4,sw=(w-g)/2;box(x-w/2,z,.5,d,hh,col);box(x+w/2,z,.5,d,hh,col);box(x,z-d/2,w,.5,hh,col);box(x-g/2-sw/2,z+d/2,sw,.5,hh,col);box(x+g/2+sw/2,z+d/2,sw,.5,hh,col);deco(x,hh+.2,z,w+.8,.4,d+.8,roof);deco(x,hh-.6,z+d/2,g,1.2,.5,col);deco(x,.05,z,w-.5,.1,d-.5,0x6b5a45);deco(x,2.2,z-d/2-.26,1.4,1,.05,0x1c2530);deco(x-w/2-.26,2.2,z,.05,1,1.4,0x1c2530);deco(x+w/2+.26,2.2,z,.05,1,1.4,0x1c2530)}
function wallsB(h,col){box(0,-70,142,2,h,col);box(0,70,142,2,h,col);box(-70,0,2,142,h,col);box(70,0,2,142,h,col)}
function bld(x,z,w,d,h,col){const t=WT.clone();t.needsUpdate=true;t.repeat.set(Math.max(1,w/4|0),Math.max(1,h/3|0));const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:col,map:t,roughness:.85}));m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;WG.add(m);meshes.push(m);obs.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2})}
function car(x,z,ax,col){box(x,z,ax?4.2:1.9,ax?1.9:4.2,1.3,col);deco(x,1.6,z,ax?2.2:1.7,.6,ax?1.7:2.2,0x1d2630)}
function cont(x,z,ax,col){box(x,z,ax?12:2.6,ax?2.6:12,2.7,col,0,CT)}
function pine(x,z){inst('pt',gg('pt',()=>new THREE.CylinderGeometry(.25,.35,2.5,8)),smat(0x5a4030,null,1),x,1.25,z,0,0,0,1,1,1,null,1);obs.push({x0:x-.4,x1:x+.4,z0:z-.4,z1:z+.4});for(let i=0;i<3;i++){inst('pc'+i,gg('pc'+i,()=>new THREE.ConeGeometry(2.2-i*.55,2.6,8)),smat(i?0x2f6b45:0x28593a,null,1),x,3+i*1.5,z,0,0,0,1,1,1)}}
function ice(x,z,s){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(s,0),new THREE.MeshStandardMaterial({color:0xa6d8ff,roughness:.12,metalness:.15,transparent:true,opacity:.88}));m.position.set(x,s*.8,z);m.rotation.y=Math.random()*3;m.scale.y=1.3;m.castShadow=true;WG.add(m);meshes.push(m);obs.push({x0:x-s*.8,x1:x+s*.8,z0:z-s*.8,z1:z+s*.8})}
function rocks(n,col){for(let i=0;i<n;i++){const r=.3+Math.random()*.6;inst('rk'+col,gg('rk',()=>new THREE.DodecahedronGeometry(1,0)),smat(col,null,1),(Math.random()-.5)*130,.2,(Math.random()-.5)*130,Math.random()*3,Math.random()*3,0,r,r,r)}}
function palm(x,z){inst('pm',gg('pm',()=>new THREE.CylinderGeometry(.18,.28,6,8)),smat(0x7a5a34,null,1),x,3,z,0,0,0,1,1,1,null,1);obs.push({x0:x-.3,x1:x+.3,z0:z-.3,z1:z+.3});for(let k=0;k<7;k++){const q=k*.9;inst('pl',gg('pl',()=>new THREE.BoxGeometry(.6,.05,3.4)),gg('plm',()=>new THREE.MeshStandardMaterial({color:0x3d7a35,roughness:.8,side:THREE.DoubleSide})),x+Math.sin(q)*1.5,5.8,z+Math.cos(q)*1.5,.5,q,0,1,1,1,'YXZ')}}
function mkSnow(rn,pn){const n=900,g=new THREE.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*60;a[i*3+1]=(Math.random()-.33)*30;a[i*3+2]=(Math.random()-.5)*60}g.setAttribute('position',new THREE.BufferAttribute(a,3));snow=new THREE.Points(g,new THREE.PointsMaterial({color:pn?0xffb7d5:rn?0x9fc4e8:0xffffff,size:pn?.16:rn?.07:.12,transparent:true,opacity:rn?.6:.85}));snow.userData.sp=pn?1.6:rn?22:2.5;snow.frustumCulled=false;WG.add(snow)}
function env(a,b,fc,fn,ff,sc,si,hs,hg,ex){SU.a.value.set(a);SU.b.value.set(b);S.fog.color.set(fc);S.fog.near=fn;S.fog.far=ff;sun.color.set(sc);sun.intensity=si;hemi.color.set(hs);hemi.groundColor.set(hg);R.toneMappingExposure=ex}
function spawnPk(){for(let i=0;i<7;i++){let x,z,n=0;do{x=(Math.random()-.5)*120;z=(Math.random()-.5)*120}while(!free(x,z,1.5)&&n++<40);const t=i%2,m=new THREE.Mesh(new THREE.BoxGeometry(.5,.5,.5),new THREE.MeshStandardMaterial({color:t?0x2ecc71:0xf1c40f,emissive:t?0x0a5a2a:0x6a5400,roughness:.4}));m.position.set(x,TR.h(x,z)+.6,z);m.castShadow=true;WG.add(m);pk.push({m,t,x,z,a:1,tm:0})}}
function clearWorld(){IM={};for(const k in BI)delete BI[k];while(WG.children.length){const o=WG.children[0];o.traverse(m=>{if(m.geometry)m.geometry.dispose()});WG.remove(o)}obs.length=0;meshes.length=0;pk.length=0;snow=null;decals.forEach(d=>decFree(d.m));decals.length=0;parts.forEach(q=>pRel(q.m));parts.length=0;gl.forEach(g=>S.remove(g.m));gl.length=0;while(LG.children.length)LG.remove(LG.children[0]);loot.length=0;interiors.length=0;if(fl.material.map){fl.material.map.dispose();fl.material.map=null}}
function fTemple(){env(0xf2d19a,0x387fdc,0xe3c79a,35,130,0xfff1d0,1.5,0xffffff,0xc9a66b,1.25);TX=mkTex('#d8c08e','rgba(80,60,30,.45)',1);fl.material.map=mkGround('#d2b27a','rgba(110,85,50,A)','rgba(255,240,200,A)');
const SD=0xc8a768,ST=0xb08d57;wallsB(9,ST);
for(let z=-54;z<=54;z+=12){box(-14,z,1.8,1.8,9,0xdcc08a,1);box(14,z,1.8,1.8,9,0xdcc08a,1)}
box(0,0,16,16,1.6,SD);box(0,0,11,11,3.2,ST);box(0,0,6,6,4.8,SD);
[[-32,-22,10,1.6],[32,18,10,1.6],[-36,32,1.6,12],[36,-32,1.6,12],[0,-42,14,1.6],[0,44,14,1.6],[-50,-5,1.6,10],[50,5,1.6,10]].forEach(a=>box(a[0],a[1],a[2],a[3],3.2,ST));
box(0,-64,3,3,14,0x232a36);box(0,-64,1.4,1.4,17,0xd9b04a);
const av=mkTex('#cdb68a','rgba(80,60,30,.45)',5);av.repeat.set(5,28);const ap=new THREE.Mesh(new THREE.PlaneGeometry(26,140),new THREE.MeshStandardMaterial({map:av,roughness:1}));ap.rotation.x=-Math.PI/2;ap.position.y=.02;ap.receiveShadow=true;WG.add(ap);
[[-50,-35,14,10],[50,-45,12,12],[-52,45,14,12],[42,40,12,10],[-30,8,10,10],[30,-12,10,10]].forEach((a,i)=>house(a[0],a[1],a[2],a[3],[0xe6d3a8,0xd9bf8c,0xcfae78][i%3]));
rocks(50,0x9a8460);[[-24,-10],[24,10],[-24,22],[24,-24],[-8,40],[8,-34],[-60,15],[60,-20]].forEach(a=>palm(a[0],a[1]));
[[-14,-30],[14,-30],[-14,30],[14,30]].forEach(a=>{const l=new THREE.PointLight(0xff9a3c,.8,24);l.position.set(a[0],4.5,a[1]);WG.add(l)});
spawns=[[-55,-55],[55,-55],[-55,55],[55,-60],[0,-58],[-58,0],[58,-10],[-30,-50]];startPos=[0,50];mkSnow(0,1)}
function fCity(){env(0xffa466,0x4a5f99,0xd9a074,30,120,0xffb070,1.3,0xffd9b0,0x555566,1.2);TX=mkTex('#9b9a97','rgba(50,50,50,.5)',1);fl.material.map=mkGround('#4a4c52','rgba(20,20,25,A)','rgba(200,200,210,A)');WT=wTex('#a9a59c','#27384a');wallsB(10,0x777b80);
[[-45,-45,20,16,14],[45,-45,18,18,10],[-48,45,16,20,12],[45,48,20,14,16],[-20,-25,10,10,8],[22,-22,12,10,9],[-22,24,10,12,8],[24,28,10,10,12],[0,-55,24,8,10]].forEach((a,i)=>bld(a[0],a[1],a[2],a[3],a[4],[0xd6c3a5,0xb7b3ac,0xc9a58a][i%3]));
house(-55,0,12,10,0xcfc2a8,4,0x5a5a60);house(55,0,12,10,0xbfb59e,4,0x5a5a60);
[[-8,-40,1,0xc0392b],[10,-12,0,0x2c6fbb],[-10,10,0,0xe0e0e0],[8,35,1,0x2a2a2a],[-30,-10,1,0xf1c40f],[30,12,1,0x27ae60],[-36,20,0,0x7f8c8d],[36,-8,0,0x8e44ad]].forEach(a=>car(a[0],a[1],a[2],a[3]));
[[-5,-5],[6,5],[-40,30],[40,-30],[0,20],[0,-20]].forEach(a=>box(a[0],a[1],2,2,2,0x8a6a3a));[[-15,0],[15,0]].forEach(a=>box(a[0],a[1],4,1,1.1,0x9a9a9a));
rocks(20,0x666a70);
spawns=[[-64,-64],[64,-64],[-64,64],[64,64],[-64,-30],[64,30],[0,-64],[-30,0]];startPos=[0,55];mkSnow(0,1)}
function fSnow(){env(0xd3e3f2,0x5b82c0,0xcfdcea,25,95,0xdbe8ff,1.1,0xdce9ff,0xaebfd6,1.15);TX=mkTex('#ccd7e4','rgba(110,130,160,.5)',1);fl.material.map=mkGround('#e9eff6','rgba(150,170,200,A)','rgba(255,255,255,A)');wallsB(7,0xbcd2ea);
const lk=new THREE.Mesh(new THREE.PlaneGeometry(34,30),new THREE.MeshStandardMaterial({color:0xaee0ff,roughness:.08,metalness:.4}));lk.rotation.x=-Math.PI/2;lk.position.y=.03;lk.receiveShadow=true;WG.add(lk);
[[-40,-30,12,10],[40,-35,12,10],[-45,35,12,10],[42,38,10,10]].forEach(a=>house(a[0],a[1],a[2],a[3],0x7a5a3a,4,0xf2f6fa));
[[-12,-10,2],[12,8,2.4],[0,28,1.8],[-28,10,2],[26,-14,2.2],[-8,-38,2.4],[10,-50,2],[-52,-8,2.4],[52,8,2],[0,-20,1.6]].forEach(a=>ice(a[0],a[1],a[2]));
spawns=[[-62,-62],[62,-62],[-62,62],[62,62],[0,-62],[-62,0],[62,0],[0,62]];startPos=[0,52];
for(let i=0,n=0;i<42&&n<500;n++){const x=(Math.random()-.5)*128,z=(Math.random()-.5)*128;if(free(x,z,3)&&Math.hypot(x-startPos[0],z-startPos[1])>7&&!spawns.some(s=>Math.hypot(s[0]-x,s[1]-z)<4)&&!(Math.abs(x)<17&&Math.abs(z)<15)){pine(x,z);i++}}
mkSnow()}
function fPort(){mkWater();env(0xc7cbcf,0x66808f,0xa9b0b4,28,105,0xe6eef5,1,0xdfe6ee,0x666b70,1.15);TX=mkTex('#7a7d80','rgba(40,40,40,.5)',1);CT=mkStripe();fl.material.map=mkGround('#7e8083','rgba(30,30,35,A)','rgba(220,220,225,A)');wallsB(8,0x6b7079);
const cols=[0xc0392b,0x2980b9,0x27ae60,0xd35400,0x7f8c8d,0xf1c40f];let k=0;
for(const z of [-45,-25,25,45])for(const x of [-52,-38,-24,24,38,52]){if((k++*7)%5==0)continue;cont(x,z,1,cols[k%6])}
cont(-8,-38,0,cols[4]);cont(8,38,0,cols[1]);house(0,-5,18,12,0x8d99a6,6,0x56606b);
[[-6,20],[6,-18],[-18,0],[18,0]].forEach(a=>box(a[0],a[1],1,1,1.2,0xc0392b,1));
spawns=[[-64,-64],[64,-64],[-64,64],[64,64],[-64,0],[64,0],[-64,30],[64,-30]];startPos=[0,55];mkSnow(1)}
/* ===== v25: three new dense maps ===== */
function scat(n,r,fn){for(let i=0,k=0;i<n&&k<n*40;k++){const x=(Math.random()-.5)*124,z=(Math.random()-.5)*124;if(free(x,z,r)&&Math.hypot(x-startPos[0],z-startPos[1])>8&&!spawns.some(s=>Math.hypot(s[0]-x,s[1]-z)<5)){fn(x,z);i++}}}
function fDesert(){env(0xf6dca8,0x4f9be0,0xe8cfa0,40,150,0xfff0d0,1.6,0xffffff,0xc9a66b,1.25);TX=mkTex('#c9a572','rgba(90,60,30,.45)',1);WT=wTex('#b08a5a','#3a2a1a');CT=mkStripe();fl.material.map=mkGround('#d9b77c','rgba(150,110,60,A)','rgba(255,235,190,A)');wallsB(12,0xb5673c);
spawns=[[-60,-60],[60,-60],[-60,58],[60,58],[0,-64],[-62,8],[62,-8],[-30,62]];startPos=[0,58];
deco(0,.04,0,15,.08,136,0xb8925c);deco(0,.05,-10,134,.08,9,0xb8925c);
const WC=[0x8a6a45,0x9b7a52,0x7a5a3a,0xa8855a,0x6f5238],RC=[0x5a3d28,0x6b4a30,0x7a5035];
[[-18,-52,12,10],[-18,-34,14,10],[-18,6,12,12],[-18,24,14,10],[-18,42,12,10],[18,-52,14,10],[18,-34,12,10],[18,6,14,12],[18,24,12,10],[18,42,14,10]].forEach((a,i)=>house(a[0],a[1],a[2],a[3],WC[i%5],i%3?4:5,RC[i%3]));
house(0,-46,22,12,0x8a5a3a,6,0x4a3020);deco(0,7.4,-39.6,10,1.6,.2,0xe9d3a0);
[[-54,-24,16,22,10],[56,-26,14,20,9],[-56,26,14,20,8],[58,24,12,22,10]].forEach((a,i)=>{const c=[0xc4673a,0xb5562e,0xd0794a][i%3];box(a[0],a[1],a[2],a[3],a[4],c);deco(a[0],a[4]+.2,a[1],a[2]+1,.4,a[3]+1,0xd9a066)});
box(30,-28,.7,.7,8,0x5a3d28);box(33.6,-28,.7,.7,8,0x5a3d28);box(30,-31.6,.7,.7,8,0x5a3d28);box(33.6,-31.6,.7,.7,8,0x5a3d28);ibox(31.8,9.5,-29.8,5.4,4,5.4,smat(0x7a5a3a,null,1),1);deco(31.8,12,-29.8,5.8,.5,5.8,0x4a3020);
box(-34,-26,2,2,10,0x8a8a8a);deco(-34,10,-26,.3,5,.3,0x6a6a6a);deco(-34,10,-26,5,.3,.3,0xc9c2b0);deco(-34,10,-26,.3,.3,5,0xc9c2b0);
for(let k=0;k<4;k++)box(-46+k*11,52,10,3,3.4,[0x2f2f33,0x6a3a2a,0x6a3a2a,0x3a4a5a][k]);deco(-30,.05,52,70,.06,3.4,0x4a3a2a);
cont(36,-58,1,0x9a3a2a);cont(50,-58,1,0x3a5a8a);cont(43,-50,0,0x6a6a3a);
for(let x=-48;x<=-36;x+=2)deco(x,.55,-44,.2,1.1,.2,0x5a3d28);deco(-42,.9,-44,12,.12,.1,0x7a5a3a);
[[-8,18,0],[10,-22,1],[-6,-24,0],[8,34,1]].forEach(a=>car(a[0],a[1],a[2],0x6b4a2a));
scat(18,1.2,(x,z)=>box(x,z,.9,.9,1.1,0x6b4a2a,1));scat(12,1.4,(x,z)=>box(x,z,1.6,1.2,1.2,0xd8b45a));
scat(28,1.2,(x,z)=>{const h=1.8+Math.random();box(x,z,.6,.6,h,0x3c7a3a);deco(x+.5,h*.6,z,.7,.25,.25,0x3c7a3a)});
rocks(45,0xb07a4a)}
function fArctic(){env(0xe4eef8,0x6c9ad6,0xd6e2ee,30,120,0xfff3dc,1.2,0xdce9ff,0xaebfd6,1.15);TX=mkTex('#d5dde6','rgba(120,140,170,.45)',1);WT=wTex('#cfd6de','#2b3b4e');CT=mkStripe();fl.material.map=mkGround('#eef3f8','rgba(160,180,210,A)','rgba(255,255,255,A)');wallsB(8,0xc4d3e3);
spawns=[[-62,-62],[62,-62],[-62,62],[62,62],[0,-64],[-64,0],[64,0],[0,64]];startPos=[0,56];
bld(0,0,28,20,9,0xdfe5ec);deco(0,9.3,0,29,.6,21,0xffffff);bld(-40,-8,16,12,7,0xd9dfe6);deco(-40,7.3,-8,17,.5,13,0xffffff);bld(36,-12,18,14,8,0xd9dfe6);deco(36,8.3,-12,19,.5,15,0xffffff);bld(-10,-40,22,10,6,0xd5dce4);deco(-10,6.3,-40,23,.5,11,0xffffff);bld(30,34,14,14,7,0xd9dfe6);deco(30,7.3,34,15,.5,15,0xffffff);bld(-38,32,16,12,6,0xd5dce4);deco(-38,6.3,32,17,.5,13,0xffffff);
box(-30,-30,3,3,14,0x8a95a3);ibox(-30,15,-30,9,.8,9,smat(0x2aa9d0,null,1),1);ibox(-30,16.2,-30,1.2,1.6,1.2,smat(0xe8edf2,null,1),1);deco(-30,17,-30,.3,2,.3,0xc0392b);
{const l=new THREE.PointLight(0x4fd8ff,1,30);l.position.set(-30,10,-30);WG.add(l)}
[[-50,12],[-24,22],[22,-34],[50,-40],[44,16],[-20,56]].forEach((a,i)=>house(a[0],a[1],i%2?12:10,10,0x7a5a3a,4,0xf2f6fa));
const cc=[0xd96a1b,0x2a6fb0,0xe8edf2,0x2a8a5a];cont(-50,-48,1,cc[0]);cont(-36,-48,1,cc[1]);cont(-40,-38,0,cc[2]);cont(52,48,1,cc[3]);cont(52,36,1,cc[0]);cont(14,50,0,cc[1]);cont(-8,24,1,cc[2]);
[[46,28],[46,38],[52,33]].forEach(a=>box(a[0],a[1],5,5,5,0x9aa5b1,1));deco(46,5.4,28,5.4,.4,5.4,0xffffff);deco(46,5.4,38,5.4,.4,5.4,0xffffff);deco(52,5.4,33,5.4,.4,5.4,0xffffff);
deco(0,.5,-17,2,.5,30,0x6b7a8a);deco(-18,.5,10,26,.5,2,0x6b7a8a);box(16,22,2,2,2.4,0x3a4a5a);box(-22,-12,2,2,2.4,0x3a4a5a);
[[-6,-22,0,0xd96a1b],[12,18,1,0x2a6fb0],[-28,-52,1,0x2a8a5a],[34,-30,0,0xe8edf2]].forEach(a=>car(a[0],a[1],a[2],a[3]));
for(let x=-46;x<=-30;x+=2)deco(x,.6,10,.2,1.2,.2,0x8a95a3);
scat(34,3,(x,z)=>pine(x,z));scat(20,1.4,(x,z)=>box(x,z,1.4,1.4,1.2,0xeef3f8,1));rocks(30,0xeef3f8);
[[-14,-10,2],[14,12,2.4],[-4,34,1.8],[26,-52,2.2],[-52,-24,2],[50,-20,2.4]].forEach(a=>ice(a[0],a[1],a[2]));mkSnow()}
function fMetro(){env(0x0a1a38,0x040a18,0x0a1424,14,85,0x7fb7ff,.65,0x4a7ac0,0x101830,.95);TX=mkTex('#59616d','rgba(20,25,35,.5)',1);WT=wTex('#6b7380','#7fd8ff');CT=mkStripe();fl.material.map=mkGround('#3b4350','rgba(10,14,22,A)','rgba(120,140,170,A)');wallsB(14,0x2f3a4a);
spawns=[[-64,-40],[64,-40],[-64,40],[64,40],[0,-64],[0,64],[-30,-64],[30,64]];startPos=[0,56];
const TC=[0x1f9fd0,0x2fae6a,0xe07a1f,0x2a6fb0];
for(const z of [-32,0,32]){for(let k=0;k<10;k++){const x=-55+k*12;if((k*7+(z>0?3:z<0?1:0))%5==0)continue;box(x,z,11,3.4,3.8,TC[(k+(z+32)/32|0)%4]);deco(x,2.5,z-1.72,9,.8,.06,0x9fe8ff);deco(x,2.5,z+1.72,9,.8,.06,0x9fe8ff);deco(x,.9,z-1.72,11,.25,.06,0xf2c230);deco(x,.9,z+1.72,11,.25,.06,0xf2c230)}deco(0,.03,z,136,.05,3.4,0x22262e)}
for(const z of [-16,16]){deco(0,.07,z,136,.1,8,0x8a93a2);deco(0,.1,z-3.7,136,.1,.5,0xf2c230);deco(0,.1,z+3.7,136,.1,.5,0xf2c230);for(let x=-48;x<=48;x+=16)box(x,z,1.4,1.4,9,0x8d97a6);deco(0,9.5,z,136,.6,1.2,0x2f3a4a)}
for(let x=-56;x<=56;x+=14)for(const z of [-16,16])deco(x,9.1,z,3,.2,.6,0x9ff0ff);
[[-40,-16],[0,16],[40,-16],[-20,0],[30,0]].forEach((a,i)=>{const l=new THREE.PointLight(i%2?0xff4a5a:0x4fd8ff,.9,30);l.position.set(a[0],7,a[1]);WG.add(l)});
house(-50,-56,16,10,0x4a5a72,5,0x2a3342);house(50,-56,16,10,0x4a5a72,5,0x2a3342);house(-50,56,16,10,0x4a5a72,5,0x2a3342);house(50,56,16,10,0x4a5a72,5,0x2a3342);
cont(-24,-56,1,0xd96a1b);cont(24,-56,1,0x2a6fb0);cont(-24,56,1,0x2a8a5a);cont(26,56,1,0xe8edf2);
scat(10,1.8,(x,z)=>box(x,z,3,2,2.4,0x3a6ea5));scat(18,1.2,(x,z)=>box(x,z,1.2,1.2,1.2,0x8a6a3a));scat(14,1.4,(x,z)=>box(x,z,4,.6,1.2,0xe8a020));scat(10,1,(x,z)=>box(x,z,.8,.8,1.1,0x3a4a3a,1));
rocks(10,0x555a62)}
const MAPS=[{n:'🏛️ المعبد الفرعوني',f:fTemple,fs:120},{n:'🏙️ المدينة (غروب)',f:fCity,fs:160},{n:'❄️ الجبل الثلجي',f:fSnow,fs:80},{n:'🚢 الميناء',f:fPort,fs:200},{n:'🧟 أرض الزومبي',f:fZombie,fs:140},{n:'🏜️ مدينة الغرب',f:fDesert,fs:140},{n:'🔬 القاعدة القطبية',f:fArctic,fs:90},{n:'🚇 محطة المترو',f:fMetro,fs:160}];

function fZombie(){env(0x2a3d33,0x07100c,0x1b2a22,10,62,0x8aa0b8,.5,0x486070,0x101a12,.85);TX=mkTex('#4a5648','rgba(15,25,15,.5)',1);WT=wTex('#3d423c','#1e2a22');fl.material.map=mkGround('#2c3828','rgba(8,14,8,A)','rgba(80,115,65,A)');wallsB(8,0x2e342d);
[[-40,-35,14,10],[38,-38,12,10],[-42,32,12,12],[40,36,14,10]].forEach(a=>house(a[0],a[1],a[2],a[3],0x4a4f46,4,0x2a2a28));
bld(0,-52,16,10,9,0x3a403a);bld(-57,0,10,16,8,0x3a403a);bld(57,5,10,14,8,0x3a403a);
for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)if(Math.abs(i+j)%2==0)box(i*5,j*5+6,.9,.35,1.3,0x8a8f88);
[[-15,-20,1,0x5a2a2a],[18,-15,0,0x2a3a5a],[-22,22,0,0x4a4a2a],[24,24,1,0x3a3a3a],[0,-30,1,0x2a2a2a]].forEach(a=>car(a[0],a[1],a[2],a[3]));
[[-30,0],[30,-5],[-10,40],[12,-42],[-48,-20],[48,18],[0,52],[-20,-52]].forEach(a=>pine(a[0],a[1]));
rocks(40,0x3a4038);spawns=[[-64,-64],[64,-64],[-64,64],[64,64],[-64,0],[64,0],[0,-64],[0,64]];startPos=[0,34];mkSnow(1)}
Object.assign(EN,{'مدينة الغرب':'Frontier Town','القاعدة القطبية':'Arctic Base','محطة المترو':'Metro Station','🏜️ مدينة الغرب':'🏜️ Frontier Town','🔬 القاعدة القطبية':'🔬 Arctic Base','🚇 محطة المترو':'🚇 Metro Station','🧟 أرض الزومبي':'🧟 Zombie Land','💣 مفجّر قادم!':'💣 Bomber incoming!','⚠️ ضربة أرضية!':'⚠️ Ground slam!','👹 اندفاع!':'👹 Charge!','🔫 وابل!':'🔫 Barrage!'});
function warmUp(){try{S.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{if(x.map&&R.initTexture)R.initTexture(x.map)})});R.compile(S,cam)}catch(e){}}
function buildMap(i){TR.sB();try{TR.begin();clearWorld();curMap=i;MAPS[i].f();fsf=MAPS[i].fs;TR.build(i);fl.material.needsUpdate=true;spawnPk();spawnLoot();spawnItems();mkBase(i);warmUp()}finally{TR.sE()}}
let baseRatio=1,dRes=1,dT=0,lastEnc=null;
function hdr(q){const enc=q>=4?THREE.sRGBEncoding:THREE.LinearEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=q>=4?1.05:1.25;if(enc!==lastEnc){lastEnc=enc;R.outputEncoding=enc;S.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{x.needsUpdate=true})})}}
const AQ={ri:0,sh:0,dd:0,pc:0,base:0,ok:0},RS=[1,.85,.7,.6],DDS=[100,80,60];let DD=100;
function aqReset(){AQ.ri=0;AQ.sh=0;AQ.dd=0;AQ.pc=0;AQ.base=0;AQ.ok=0;DD=100;PCAP=260}
function aqShadow(){const l=AQ.sh;if(!AQ.base)AQ.base=sun.shadow.mapSize.x;const sz=AQ.base>>l;if(sz<512||AQ.base<=512&&l>0){sun.castShadow=false;return}sun.castShadow=(GS.q|0)>0&&!!GS.sh;if(sun.shadow.mapSize.x!=sz){sun.shadow.mapSize.set(sz,sz);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}
function adaptRes(fp){if(!playing||paused||(GS.q|0)<2)return;dT+=.5;if(dT<2)return;dT=0;let ch=0;
if(fp<50&&AQ.ri<3){AQ.ri++;ch=1}
if(fp<40&&AQ.sh<3){AQ.sh++;aqShadow()}
if(fp<35&&AQ.dd<2){AQ.dd++;DD=DDS[AQ.dd]}
if(fp<30&&AQ.pc<1){AQ.pc=1;PCAP=130}
if(fp>57){AQ.ok++;if(AQ.ok>=3){AQ.ok=0;if(AQ.pc){AQ.pc=0;PCAP=260}else if(AQ.dd){AQ.dd--;DD=DDS[AQ.dd]}else if(AQ.sh){AQ.sh--;aqShadow()}else if(AQ.ri){AQ.ri--;ch=1}}}else if(fp<50)AQ.ok=0;
if(ch){dRes=RS[AQ.ri];R.setPixelRatio(baseRatio*dRes)}}
function applyQ(){const q=GS.q|0,d=devicePixelRatio||1;baseRatio=[.75,1,Math.min(d,2),Math.min(d,2.5),Math.min(d,3)][q];dRes=1;aqReset();R.setPixelRatio(baseRatio);hdr(q);sun.castShadow=q>0&&!!GS.sh;const ms=[512,1024,2048,3072,4096][q];if(sun.shadow.mapSize.x!=ms){sun.shadow.mapSize.set(ms,ms);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}
const PG=new THREE.BoxGeometry(.07,.07,.07),pmc={};
let PCAP=260;const PN=300,PXP=[];
function mkPx(){return{isP:1,position:new THREE.Vector3(),scale:{v:1,setScalar(v){this.v=v}},r:1,g:1,b:1}}
for(let i=0;i<PN;i++)PXP.push(mkPx());
const PGe=new THREE.BufferGeometry(),PPos=new Float32Array(PN*3),PCol=new Float32Array(PN*3),PSz=new Float32Array(PN),PUn={ps:{value:600}};
PGe.setAttribute('position',new THREE.BufferAttribute(PPos,3));PGe.setAttribute('col',new THREE.BufferAttribute(PCol,3));PGe.setAttribute('sz',new THREE.BufferAttribute(PSz,1));PGe.setDrawRange(0,0);
const PPts=new THREE.Points(PGe,new THREE.ShaderMaterial({uniforms:PUn,vertexShader:'attribute float sz;attribute vec3 col;uniform float ps;varying vec3 vc;void main(){vc=col;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=max(2.,sz*ps/max(.1,-mv.z));gl_Position=projectionMatrix*mv;}',fragmentShader:'varying vec3 vc;void main(){gl_FragColor=vec4(vc,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'}));
PPts.frustumCulled=false;S.add(PPts);
function pAcq(mt){const m=PXP.pop()||mkPx();m.r=mt.color.r;m.g=mt.color.g;m.b=mt.color.b;m.scale.v=1;return m}
const SHP=[];function pRel(m){if(m.isMesh){m.visible=false;SHP.push(m);return}PXP.push(m)}
function ptsUpd(){let n=0;for(let i=0;i<parts.length&&n<PN;i++){const m=parts[i].m;if(!m.isP)continue;const p=m.position,k=n*3;PPos[k]=p.x;PPos[k+1]=p.y;PPos[k+2]=p.z;PCol[k]=m.r;PCol[k+1]=m.g;PCol[k+2]=m.b;PSz[n]=.1*m.scale.v;n++}PGe.setDrawRange(0,n);PGe.attributes.position.needsUpdate=PGe.attributes.col.needsUpdate=PGe.attributes.sz.needsUpdate=true;PUn.ps.value=R.domElement.height/(2*Math.tan(cam.fov*Math.PI/360))}
/* tracer pool */
const TP=[];for(let i=0;i<50;i++){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0x9fe8ff,transparent:true}));l.frustumCulled=false;l.visible=false;S.add(l);TP.push(l)}
function trRel(l){l.visible=false;TP.push(l)}
function burst(p,col,n,sp,life,gr,nrm){const mt=pmc[col]||(pmc[col]=new THREE.MeshBasicMaterial({color:col}));for(let i=0;i<n&&parts.length<PCAP;i++){const m=pAcq(mt);m.position.copy(p);const v=(m.v||(m.v=new THREE.Vector3())).set(Math.random()-.5,Math.random()*.8+.2,Math.random()-.5).multiplyScalar(sp);if(nrm)v.addScaledVector(nrm,sp*.6);parts.push({m,v,l:life*(.6+Math.random()*.8),gr})}}

const DPH=[],DPS=[],HG=new THREE.CircleGeometry(.07,8),HM=new THREE.MeshBasicMaterial({color:0x151515}),SG=new THREE.CircleGeometry(1,12);
function mkDec(pool,geo,mat){const m=new THREE.Mesh(geo,mat);m.visible=false;m.userData.pool=pool;S.add(m);pool.push(m)}
function mkSp(){return new THREE.MeshBasicMaterial({color:0xc4121f,transparent:true,opacity:.8,depthWrite:false})}
for(let i=0;i<70;i++)mkDec(DPH,HG,HM);for(let i=0;i<30;i++)mkDec(DPS,SG,mkSp());
function decFree(m){if(m.userData.pool){m.visible=false;m.userData.pool.push(m)}else{S.remove(m);dsp(m)}}
function addDecal(m,life){decals.push({m,l:life});if(decals.length>90){const o=decals.shift();decFree(o.m)}}
function hole(p,n){if(!DPH.length)mkDec(DPH,HG,HM);const m=DPH.pop();m.visible=true;m.position.copy(p).addScaledVector(n,.02);m.lookAt(tmp.copy(p).add(n));addDecal(m,40)}
function splat(x,z){if(!DPS.length)mkDec(DPS,SG,mkSp());const m=DPS.pop(),r=.6+Math.random()*.5;m.visible=true;m.scale.set(r,r,1);m.material.color.set(bcol());m.material.opacity=.8;m.rotation.set(-Math.PI/2,0,0);m.position.set(x,TR.h(x,z)+.045,z);addDecal(m,25)}
function feed(t){const d=document.createElement('div');d.textContent=T(t);$('fd').appendChild(d);while($('fd').children.length>4)$('fd').firstChild.remove();setTimeout(()=>d.remove(),4000)}
function endGame(win){if(dead)return;dead=true;playing=false;paused=false;$('pov').style.display='none';music(0);$('zn').style.display='none';$('zov').style.opacity=0;rstIn();document.exitPointerLock&&document.exitPointerLock();$('dt').textContent=T(win?'🏆 فزت!':'انتهت الجولة');$('dt').style.color=win?'#2ecc71':'#e74c3c';$('ds').innerHTML=T('الإسقاطات: ')+kills+(curMode==1?T(' — الموجة ')+wave:'')+T(' — الوقت ')+fmt(matchT)+finishMatch(win)+TR.sd();$('dead').style.display='flex'}
function onKill(e,head){kills++;dropLoot(e);if(e.ty==2){dropLoot(e);addLoot(-1,e.x-.8,e.z,null,1,mkIt('p',Math.random()*3|0))}splat(e.x,e.z);feed('🎯 '+(head?'ضربة رأس':'إسقاط')+' #'+kills);msg(head?'ضربة رأس!':'إسقاط');streak();if(curMode==0&&kills>=20)endGame(true)}
var stk=0,stkT=-99;function streak(){stk=matchT-stkT<4?stk+1:1;stkT=matchT;if(stk>=2){say(['','','Double kill','Triple kill','Quad kill','Rampage'][Math.min(stk,5)]);msg(['','','DOUBLE KILL! ⚡','TRIPLE KILL! 🔥','QUAD KILL! 💥','RAMPAGE! 👑'][Math.min(stk,5)]);if(stk>=3)P.hp=Math.min(100,P.hp+10)}}
const GRG=new THREE.SphereGeometry(.12,8,6),GRP=[];let GRM=null;
function throwG(){if(gren<=0||!playing)return;gren--;if(!GRM)GRM=[0x3b5a2a,0x9aa5b1,0xffd166].map(c=>mat(c));const d=new THREE.Vector3(0,.25,-1).applyQuaternion(cam.quaternion).normalize(),m=GRP.pop()||new THREE.Mesh(GRG);m.material=GRM[GT];m.position.set(P.x,P.y-.2,P.z);S.add(m);gl.push({m,v:d.multiplyScalar(15),t:2,k:GT});beep(400,.05,.1)}
function cycG(){GT=(GT+1)%3;msg(['💣 قنبلة','☁️ دخانية','⚡ صادمة'][GT])}
function gex(k,p){k==1?smokeAt(p):k==2?stunAt(p):boom(p)}
const SMG=new THREE.SphereGeometry(1,8,6),SMP=[];
function smokeAt(p){let o=SMP.pop();if(!o){o={mt:new THREE.MeshBasicMaterial({color:0xcfd3d6,transparent:true,opacity:.55,depthWrite:false}),ms:[]};for(let i=0;i<8;i++)o.ms.push(new THREE.Mesh(SMG,o.mt))}o.mt.opacity=.55;const ms=o.ms;for(let i=0;i<8;i++){const m=ms[i];m.scale.setScalar(1.6+Math.random()*1.2);m.position.set(p.x+(Math.random()-.5)*4,p.y+1+Math.random()*2.2,p.z+(Math.random()-.5)*4);S.add(m)}smokes.push({x:p.x,z:p.z,t:11,ms,o});beep(120,.5,.15)}
function smkUpd(dt){for(let i=smokes.length;i--;){const s=smokes[i];s.t-=dt;if(s.t<2)s.ms.forEach(m=>m.material.opacity=Math.max(0,s.t/2*.55));if(s.t<=0){s.ms.forEach(m=>S.remove(m));if(s.o)SMP.push(s.o);smokes.splice(i,1)}}}
function stunAt(p){for(const e of En)if(e.hp>0&&Math.hypot(e.x-p.x,e.z-p.z)<12)e.stun=4;exl.position.copy(p);exl.intensity=8;burst(p,0xffffff,24,6,.5,4);beep(900,.25,.3);if(Math.hypot(P.x-p.x,P.z-p.z)<7)flT=1.2}
function alertTeam(e){for(const o of En)if(o!==e&&o.hp>0&&o.st=='patrol'&&Math.hypot(o.x-e.x,o.z-e.z)<30){o.st='search';o.tx=P.x;o.tz=P.z}}
function airdrop(){let x,z,n=0;do{x=(Math.random()-.5)*110;z=(Math.random()-.5)*110}while(!free(x,z,2)&&n++<40);const rare=[2,9,10,8,5];addLoot(rare[Math.random()*rare.length|0],x,z,null,1);addLoot(rare[Math.random()*rare.length|0],x+1,z+1,null,1);addLoot(-1,x-1,z,null,0,rItem());addLoot(-1,x,z-1,null,0,rItem());const m=new THREE.Mesh(new THREE.CylinderGeometry(.18,.5,60,8,1,true),new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.4,side:THREE.DoubleSide,depthWrite:false}));m.position.set(x,30,z);WG.add(m);crates.push({m,t:60,x,z});msg('📦 حقيبة إسقاط!');feed('📦 إسقاط جوي على الخريطة');beep(300,.4,.2)}
function crUpd(dt){for(let i=crates.length;i--;){const c=crates[i];c.t-=dt;c.m.material.opacity=.25+Math.sin(performance.now()/300)*.15;if(c.t<=0){WG.remove(c.m);crates.splice(i,1)}}}
function initZone(){const R=[100,65,42,24,11,4];zone={cx:0,cz:0,r:100,ph:0,st:0,t:35,R,m:null};const m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,70,64,1,true),new THREE.MeshBasicMaterial({color:0x2a8bff,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));WG.add(m);zone.m=m;zUpd(0)}
function zUpd(dt){const z=zone;if(!z)return;z.t-=dt;if(z.st==0){if(z.t<=0&&dt>0){z.st=1;z.t=20;z.o=[z.cx,z.cz,z.r];const nr=z.R[z.ph+1]||3,a=Math.random()*6.28,dd=Math.random()*(z.r-nr)*.8;z.n=[z.cx+Math.cos(a)*dd,z.cz+Math.sin(a)*dd,nr];msg('⚠️ المنطقة تضيق!')}}else{const k=1-Math.max(0,z.t)/20;z.cx=z.o[0]+(z.n[0]-z.o[0])*k;z.cz=z.o[1]+(z.n[1]-z.o[1])*k;z.r=z.o[2]+(z.n[2]-z.o[2])*k;if(z.t<=0){z.st=0;z.t=30;z.ph++}}
z.m.position.set(z.cx,30,z.cz);z.m.scale.set(z.r,1,z.r);const d=Math.hypot(P.x-z.cx,P.z-z.cz),out=d>z.r;if(dt>0&&playing&&!dead&&out){P.hp-=dt*(2+z.ph*1.5);if(P.hp<=0)endGame(false)}$('zov').style.opacity=out?.7:0;const al=En.filter(e=>e.hp>0).length;$('zn').style.display='block';$('zn').textContent=T(z.st?'المنطقة تضيق: ':'تضيق خلال: ')+Math.ceil(Math.max(0,z.t))+'s • '+T('أحياء: ')+al+(out?' ⚠️':'')}
function boom(p){burst(p,0xffa31a,40,8,.7,6);burst(p,0x555555,18,5,1.2,1);beep(70,.5,.5);nz(.9,.7,900);setTimeout(()=>nz(.5,.3,300),120);camShake=.6;exl.position.copy(p);exl.intensity=5;
for(const e of En){if(e.hp<=0)continue;const dx=e.x-p.x,dz=e.z-p.z,dd=Math.hypot(dx,dz)||1;if(dd<9){e.hp-=140*(1-dd/9);if(e.st=='patrol'||e.st=='search')e.st='attack';burst(new THREE.Vector3(e.x,1.2,e.z),bcol(),14,4,.8,9);if(e.hp<=0){e.dead=4;e.rg={vx:dx/dd*7,vz:dz/dd*7,vy:5};onKill(e,false)}}}
const pd=Math.hypot(P.x-p.x,P.z-p.z);if(pd<7)hurt(70*(1-pd/7))}
const P={x:0,y:1.7,z:50,vy:0,hp:100,ammo:30,res:120,rl:0,cd:0,noise:0,g:1,h:1.7};
let yaw=0,pitch=0,playing=false,dead=false,ads=false,fireHeld=false,kills=0,gk=0,fv=0,bob=0,msT=0,hmT=0,flT=0,tps=true,leanV=0,crouch=false,slideT=0,wi=0,camShake=0,stepT=0,fsf=120,curMode=0,wave=0,waitW=false,waveT=0,matchT=0,gren=3,EH=100,DF=1,fpsA=0,fpsT=0;
const gunG=new THREE.Group(),mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.45,metalness:.35});function bx(w,h,d,x,y,z,c,p){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;p.add(m)}const OUT=new THREE.MeshBasicMaterial({color:0x10121a,side:THREE.BackSide}),FC={},BPG=new THREE.PlaneGeometry(1,.09),BBG=new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.6,depthTest:false});
function amat(c,e){return new THREE.MeshStandardMaterial({color:c,roughness:.75,metalness:.05,emissive:e||0,emissiveIntensity:e?.6:0})}
function dsp(m){if(m.geometry)m.geometry.dispose();if(m.material&&m.material.dispose)m.material.dispose()}
function ab(w,h,d,x,y,z,c,p){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),amat(c));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
function faceMatOld(ec){if(FC[ec])return FC[ec];const cv=document.createElement('canvas');cv.width=512;cv.height=256;const g=cv.getContext('2d'),h='#'+ec.toString(16).padStart(6,'0');
for(const s of[-1,1]){const x=128+s*32,y=142;g.fillStyle='#fff';g.beginPath();g.ellipse(x,y,17,26,0,0,7);g.fill();g.fillStyle=h;g.beginPath();g.ellipse(x,y+2,13,22,0,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.ellipse(x,y+3,7,13,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-5,y-9,6,0,7);g.fill();g.beginPath();g.arc(x+5,y+11,3,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=5;g.beginPath();g.moveTo(x-19,y-22);g.lineTo(x+18,y-27);g.stroke();g.fillStyle='rgba(255,110,130,.45)';g.beginPath();g.ellipse(x+s*10,y+34,12,6,0,0,7);g.fill()}
g.strokeStyle='#8a3a3a';g.lineWidth=3;g.beginPath();g.arc(128,172,6,.2,2.9);g.stroke();
return FC[ec]=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}
function dress(g,o){const u=g.userData;u.body.material.color.set(o.cl);u.acc.material.color.set(o.ac);u.pants.forEach(m=>m.material.color.set(o.pt));u.scM.color.set(o.sc);u.hm.color.set(o.hr);u.hm.emissive.set(o.hg||0);u.hm.emissiveIntensity=o.hg?.6:0;if(u.vz)u.vz.material.color.set(o.ey);else u.face.material=faceMat(o.ey);u.hn.visible=!!o.hn;u.cp.visible=!!o.cp;u.hb.visible=!!o.hb;u.hb.material.color.set(o.sc);u.pd.visible=!!o.pd}
function animeOld(o){const g=new THREE.Group(),u=g.userData;u.pants=[];
u.body=ab(.5,.6,.3,0,1.2,0,o.cl,g);const ol=new THREE.Mesh(u.body.geometry,OUT);ol.scale.setScalar(1.09);ol.position.set(0,1.2,0);g.add(ol);
u.acc=ab(.56,.42,.36,0,1.26,0,o.ac,g);
u.l=new THREE.Group();u.r=new THREE.Group();u.l.position.set(-.14,.9,0);u.r.position.set(.14,.9,0);
[u.l,u.r].forEach(l=>{u.pants.push(ab(.2,.85,.22,0,-.42,0,o.pt,l));ab(.22,.12,.3,0,-.85,.04,0x15181f,l);g.add(l)});
ab(.13,.13,.55,.22,1.22,.28,o.cl,g);ab(.13,.13,.45,-.08,1.18,.32,o.cl,g);ab(.09,.12,.85,.15,1.2,.45,0x222222,g);
u.scM=amat(o.sc);const sc=new THREE.Mesh(new THREE.TorusGeometry(.21,.06,6,14),u.scM);sc.rotation.x=Math.PI/2;sc.position.y=1.52;g.add(sc);
const st=new THREE.Mesh(new THREE.BoxGeometry(.1,.45,.04),u.scM);st.position.set(-.12,1.3,-.2);st.rotation.x=.25;g.add(st);
u.pd=new THREE.Group();[-1,1].forEach(s=>{const p=new THREE.Mesh(new THREE.SphereGeometry(.17,8,6),amat(0x8a8d95));p.position.set(s*.34,1.45,0);u.pd.add(p)});g.add(u.pd);
u.cp=new THREE.Mesh(new THREE.BoxGeometry(.62,.95,.04),amat(0x8a1020));u.cp.position.set(0,1.05,-.2);u.cp.rotation.x=.12;g.add(u.cp);
if(o.sk){const k=new THREE.Mesh(new THREE.CylinderGeometry(.24,.38,.3,10),amat(o.ac));k.position.y=.95;g.add(k)}
const hd=new THREE.Group();hd.position.y=1.78;g.add(hd);u.head=hd;
const sk=new THREE.Mesh(new THREE.SphereGeometry(.29,16,12),amat(0xffe0c8));sk.castShadow=true;hd.add(sk);
const ho=new THREE.Mesh(new THREE.SphereGeometry(.29,16,12),OUT);ho.scale.setScalar(1.07);hd.add(ho);
u.face=new THREE.Mesh(new THREE.SphereGeometry(.296,20,14),faceMat(o.ey));hd.add(u.face);
const hm=u.hm=amat(o.hr,o.hg),hh=(geo,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,hm);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);m.castShadow=true;hd.add(m);return m};
hh(new THREE.SphereGeometry(.315,14,10,0,6.2832,0,1.4),0,0,0);
hh(new THREE.SphereGeometry(.31,14,10,Math.PI,Math.PI,0,2.2),0,0,0);
const fg=new THREE.ConeGeometry(.07,.17,5);for(let i=-2;i<=2;i++)hh(fg,i*.1,.11,.28-Math.abs(i)*.05,Math.PI,0,i*.12);
const sg=new THREE.ConeGeometry(.09,.36,5);for(let i=0;i<7;i++){const a=i/7*6.2832;hh(sg,Math.cos(a)*.17,.3,Math.sin(a)*.17,Math.sin(a)*.7,0,-Math.cos(a)*.7)}
if(o.tl==2){[-1,1].forEach(s=>hh(new THREE.ConeGeometry(.1,.7,6),s*.3,-.2,-.08,Math.PI,0,s*.2))}else if(o.tl==1)hh(new THREE.ConeGeometry(.1,.6,6),0,-.1,-.33,Math.PI-.5,0,0);
u.hn=new THREE.Group();[-1,1].forEach(s=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.06,.32,6),amat(0xffe9b0));m.position.set(s*.17,.36,.05);m.rotation.z=-s*.5;u.hn.add(m)});hd.add(u.hn);
u.hb=new THREE.Mesh(new THREE.TorusGeometry(.3,.025,6,18),amat(o.ac));u.hb.rotation.x=Math.PI/2;u.hb.position.y=.1;hd.add(u.hb);
dress(g,o);return g}
function tone(ec){const i=(ec>>4)%5;return{sk:['#f1c9a5','#e0ac85','#c68d62','#a46c47','#7b4a2e'][i],ir:['#5a3a1e','#2f5d8a','#3a6b3a','#2a1d14','#7a5a2a'][(ec>>2)%5],br:['#1a120d','#2a1c12','#3b2a1a','#150f0b','#4a3422'][(ec>>1)%5],lip:['#b0615a','#a5544c','#8f4a44','#7d3f3a','#6a3834'][i],lip2:['#c4726a','#b96a60','#a45a52','#91504a','#7c4640'][i],hr:['#1a1410','#2b1d12','#4a3020','#6b4a2b','#14100c'][(ec>>3)%5]}}
function faceMat(ec){if(FC[ec])return FC[ec];const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d'),T=tone(ec),X=256,Y=250;let gr;
for(const s of[-1,1]){const x=X+s*42,y=Y-8;gr=g.createRadialGradient(x,y,4,x,y,34);gr.addColorStop(0,'rgba(60,30,20,.28)');gr.addColorStop(1,'rgba(60,30,20,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,34,0,7);g.fill();
g.fillStyle='#f4efe9';g.beginPath();g.ellipse(x,y,20,9,0,0,7);g.fill();gr=g.createRadialGradient(x,y,1,x,y,9);gr.addColorStop(0,'#000');gr.addColorStop(.4,T.ir);gr.addColorStop(1,'#111');g.fillStyle=gr;g.beginPath();g.arc(x,y,8.5,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(x,y,3.5,0,7);g.fill();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x-3,y-3,2.2,0,7);g.fill();
g.strokeStyle='#2a1a14';g.lineWidth=3;g.beginPath();g.ellipse(x,y,20,9,0,Math.PI*1.05,Math.PI*1.95);g.stroke();g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,20,9,0,.1,Math.PI-.1);g.stroke();g.strokeStyle='rgba(70,40,30,.5)';g.lineWidth=2;g.beginPath();g.ellipse(x,y-5,20,10,0,Math.PI*1.1,Math.PI*1.9);g.stroke();
g.strokeStyle=T.br;g.lineCap='round';g.lineWidth=7;g.beginPath();g.moveTo(x-s*20,y-26);g.quadraticCurveTo(x+s*2,y-37,x+s*26,y-30);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(x-s*18,y-30);g.quadraticCurveTo(x+s*2,y-40,x+s*24,y-34);g.stroke();
gr=g.createRadialGradient(X+s*58,Y+46,2,X+s*58,Y+46,26);gr.addColorStop(0,'rgba(220,100,90,.18)');gr.addColorStop(1,'rgba(220,100,90,0)');g.fillStyle=gr;g.beginPath();g.arc(X+s*58,Y+46,26,0,7);g.fill();g.fillStyle='rgba(50,20,15,.75)';g.beginPath();g.ellipse(X+s*9,Y+40,4.5,3,0,0,7);g.fill()}
g.fillStyle='rgba(90,45,30,.2)';g.beginPath();g.ellipse(X+12,Y+22,6,18,.1,0,7);g.fill();g.fillStyle='rgba(255,235,215,.22)';g.beginPath();g.arc(X,Y+32,6,0,7);g.fill();
g.fillStyle=T.lip;g.beginPath();g.moveTo(X-30,Y+78);g.quadraticCurveTo(X-12,Y+68,X,Y+72);g.quadraticCurveTo(X+12,Y+68,X+30,Y+78);g.quadraticCurveTo(X,Y+82,X-30,Y+78);g.fill();g.fillStyle=T.lip2;g.beginPath();g.moveTo(X-28,Y+79);g.quadraticCurveTo(X,Y+100,X+28,Y+79);g.quadraticCurveTo(X,Y+84,X-28,Y+79);g.fill();g.strokeStyle='rgba(40,10,10,.8)';g.lineWidth=2;g.beginPath();g.moveTo(X-30,Y+78);g.quadraticCurveTo(X,Y+83,X+30,Y+78);g.stroke();
return FC[ec]=new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(cv),transparent:true,roughness:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}
/* ===== v30: merged character geometry — one mesh per (bone, material) instead of one per box ===== */
function mergeParts(items,vc){let nv=0,ni=0;items.forEach(a=>{nv+=a.g.attributes.position.count;ni+=a.g.index.count});
const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=vc?new Float32Array(nv*3):null,I=nv>65535?new Uint32Array(ni):new Uint16Array(ni),col=new THREE.Color();let vo=0,io=0;
items.forEach(a=>{const q=a.g,n=q.attributes.position.count,ix=q.index.array;P.set(q.attributes.position.array,vo*3);N.set(q.attributes.normal.array,vo*3);if(C){col.setHex(a.c);for(let i=0;i<n;i++){const k=(vo+i)*3;C[k]=col.r;C[k+1]=col.g;C[k+2]=col.b}}for(let i=0;i<ix.length;i++)I[io+i]=ix[i]+vo;vo+=n;io+=ix.length;q.dispose()});
const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(P,3));r.setAttribute('normal',new THREE.BufferAttribute(N,3));if(C)r.setAttribute('color',new THREE.BufferAttribute(C,3));r.setIndex(new THREE.BufferAttribute(I,1));return r}
const CGC={};
function cgeo(){if(CGC.ok)return CGC;
const Y=y=>y-.92,m4=(x,y,z)=>new THREE.Matrix4().makeTranslation(x,y,z),B={};
const add=(k,w,h,d,mx)=>{const g=new THREE.BoxGeometry(w,h,d);g.applyMatrix4(mx);(B[k]||(B[k]=[])).push({g})};
add('thigh',.16,.46,.18,m4(0,-.23,0));add('thigh',.17,.12,.19,m4(0,-.04,.005));
add('shin',.145,.44,.165,m4(0,-.22,0));add('boot',.15,.09,.27,m4(0,-.46,.05));add('hip',.4,.16,.24,m4(0,.97,0));
add('body',.4,.58,.24,m4(0,Y(1.22),0));
[[-1,.5],[1,-.35]].forEach(a=>{const ar=new THREE.Object3D(),e=new THREE.Object3D();ar.position.set(a[0]*.26,Y(1.46),0);ar.rotation.order='YXZ';ar.rotation.set(-1.25,a[1],0);e.position.y=-.3;e.rotation.x=-.3;ar.add(e);ar.updateMatrixWorld(true);
 const w=(o,x,y,z)=>new THREE.Matrix4().multiplyMatrices(o.matrixWorld,m4(x,y,z));
 add('body',.12,.12,.12,w(ar,0,0,0));add('body',.11,.3,.11,w(ar,0,-.15,0));add('body',.1,.27,.1,w(e,0,-.135,0));add('glove',.11,.1,.11,w(e,0,-.3,0))});
add('acc',.44,.36,.28,m4(0,Y(1.27),.01));[-1,0,1].forEach(i=>add('pouch',.1,.11,.06,m4(i*.125,Y(1.1),.16)));
add('belt',.46,.05,.26,m4(0,Y(.97),0));add('scarf',.2,.06,.2,m4(0,Y(1.5),0));[-1,1].forEach(s=>add('pad',.15,.1,.2,m4(s*.27,Y(1.5),0)));
[[.06,.1,.5,Y(1.37),.5],[.025,.025,.4,Y(1.385),.95],[.05,.1,.22,Y(1.35),.15],[.05,.17,.06,Y(1.26),.45],[.05,.045,.16,Y(1.45),.5]].forEach(p=>add('gun',p[0],p[1],p[2],m4(.04,p[3],p[4])));
add('skin',.22,.24,.22,m4(0,0,0));add('neck',.225,.1,.225,m4(0,-.07,0));
add('hair',.255,.11,.255,m4(0,.1,0));add('hair',.255,.2,.04,m4(0,.04,-.105));add('hair',.27,.025,.27,m4(0,.04,0));
[-1,1].forEach(s=>add('horn',.04,.14,.04,m4(s*.1,.2,0)));
for(const k in B)CGC[k]=mergeParts(B[k],false);
CGC.vz=new THREE.BoxGeometry(.2,.06,.03);CGC.hb=new THREE.BoxGeometry(.262,.03,.262);CGC.cp=new THREE.BoxGeometry(.5,.9,.04);CGC.fc=new THREE.BoxGeometry(.01,.01,.01);
CGC.ok=1;return CGC}
function blocky(o){const g=new THREE.Group(),u=g.userData,T=tone(o.ey),G=cgeo(),M=(c,r,m)=>new THREE.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0,flatShading:true}),skin=M(T.sk,.7),Y=y=>y-.92,
mk=(geo,mt,p,cs)=>{const m=new THREE.Mesh(geo,mt);if(cs)m.castShadow=true;p.add(m);return m};
u.pants=[];const pm_=M(o.pt),boot=M(0x15181f,.7),glove=M(0x1b1e24,.7),cl=M(o.cl,.9);
u.l=new THREE.Group();u.r=new THREE.Group();u.l.position.set(-.105,.92,0);u.r.position.set(.105,.92,0);u.kl=new THREE.Group();u.kr=new THREE.Group();
[[u.l,u.kl],[u.r,u.kr]].forEach(a=>{const l=a[0],k=a[1];u.pants.push(mk(G.thigh,pm_,l,1));k.position.y=-.46;l.add(k);u.pants.push(mk(G.shin,pm_,k,1));mk(G.boot,boot,k,1);g.add(l)});
u.pants.push(mk(G.hip,pm_,g,1));
u.up=new THREE.Group();u.up.position.y=.92;g.add(u.up);const up=u.up;
u.body=mk(G.body,cl,up,1);mk(G.glove,glove,up);u.acc=mk(G.acc,M(o.ac,.8),up,1);mk(G.pouch,M(o.ac,.8),up);mk(G.belt,M(0x15181f,.7),up);
u.scM=M(o.sc,.9);mk(G.scarf,u.scM,up);
u.pd=new THREE.Group();mk(G.pad,M(0x8a8d95,.5,.4),u.pd);up.add(u.pd);u.pd.visible=!!o.pd;
mk(G.gun,M(0x1d2026,.5,.5),up);
const hd=new THREE.Group();hd.position.y=Y(1.66);up.add(hd);u.head=hd;
mk(G.skin,skin,hd,1);mk(G.neck,u.scM,hd);
u.hm=M(o.hr,.55,.1);mk(G.hair,u.hm,hd,1);
u.vz=new THREE.Mesh(G.vz,new THREE.MeshBasicMaterial({color:o.ey}));u.vz.position.set(0,.025,.118);hd.add(u.vz);
u.face=new THREE.Mesh(G.fc);u.face.visible=false;hd.add(u.face);
u.hb=mk(G.hb,M(o.sc,.8),hd);u.hb.position.set(0,.035,0);u.hb.visible=!!o.hb;
u.hn=new THREE.Group();u.hn.visible=false;hd.add(u.hn);mk(G.horn,M(0xd8d2c0,.6),u.hn);
u.cp=new THREE.Group();u.cp.visible=false;g.add(u.cp);const cpm=mk(G.cp,M(0x8a1020,.9),u.cp);cpm.position.set(0,1.02,-.17);return g}
function anime(o){return blocky(o)}
function animeSmooth(o){const g=new THREE.Group(),u=g.userData,T=tone(o.ey),M=(c,r,m)=>new THREE.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}),skin=M(T.sk,.6),cyl=(a,b,h,mt,x,y,z,p,sd,cs)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,sd||10),mt);m.position.set(x,y,z);if(cs)m.castShadow=true;p.add(m);return m},sph=(r,mt,x,y,z,p,sx,sy,sz)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),mt);m.position.set(x,y,z);m.scale.set(sx||1,sy||1,sz||1);p.add(m);return m};
u.pants=[];const pm_=M(o.pt),boot=M(0x15181f,.7),glove=M(0x1b1e24,.7),cl=M(o.cl,.9);
u.l=new THREE.Group();u.r=new THREE.Group();u.l.position.set(-.1,.92,0);u.r.position.set(.1,.92,0);u.kl=new THREE.Group();u.kr=new THREE.Group();
[[u.l,u.kl],[u.r,u.kr]].forEach(a=>{const l=a[0],k=a[1];u.pants.push(cyl(.082,.066,.46,pm_,0,-.23,0,l,10,1));k.position.y=-.46;l.add(k);u.pants.push(cyl(.064,.05,.44,pm_,0,-.22,0,k,10,1));const b=new THREE.Mesh(new THREE.BoxGeometry(.105,.09,.27),boot);b.position.set(0,-.46,.06);b.castShadow=true;k.add(b);g.add(l)});
u.pants.push(cyl(.17,.16,.2,pm_,0,.95,0,g,12,1));u.up=new THREE.Group();u.up.position.y=.92;g.add(u.up);const up=u.up,Y=y=>y-.92;
u.body=cyl(.19,.165,.58,cl,0,Y(1.22),0,up,14,1);u.body.scale.z=.62;u.acc=new THREE.Mesh(new THREE.BoxGeometry(.38,.34,.25),M(o.ac,.8));u.acc.position.set(0,Y(1.27),.012);u.acc.castShadow=true;up.add(u.acc);
[-1,0,1].forEach(i=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.09,.1,.05),M(o.ac,.8));p.position.set(i*.11,Y(1.14),.15);up.add(p)});
cyl(.05,.055,.1,skin,0,Y(1.54),0,up,8);u.scM=M(o.sc,.9);const sc=new THREE.Mesh(new THREE.TorusGeometry(.075,.028,6,14),u.scM);sc.rotation.x=Math.PI/2;sc.position.y=Y(1.52);up.add(sc);
u.pd=new THREE.Group();[-1,1].forEach(s=>sph(.1,M(0x8a8d95,.5,.4),s*.24,Y(1.46),0,u.pd,1,.8,1));up.add(u.pd);u.pd.visible=!!o.pd;
[[-1,.5],[1,-.35]].forEach(a=>{const s=a[0],ar=new THREE.Group();ar.position.set(s*.235,Y(1.46),0);ar.rotation.order='YXZ';ar.rotation.set(-1.25,a[1],0);sph(.07,cl,0,0,0,ar);cyl(.052,.046,.3,cl,0,-.15,0,ar,8,1);const e=new THREE.Group();e.position.y=-.3;e.rotation.x=-.3;ar.add(e);cyl(.045,.04,.27,cl,0,-.135,0,e,8,1);sph(.05,glove,0,-.29,0,e);up.add(ar)});
const gc=M(0x1d2026,.5,.5);[[.06,.1,.5,Y(1.37),.5],[.025,.025,.4,Y(1.385),.95],[.05,.1,.22,Y(1.35),.15],[.05,.17,.06,Y(1.26),.45],[.05,.045,.16,Y(1.45),.5]].forEach(p=>{const m=new THREE.Mesh(new THREE.BoxGeometry(p[0],p[1],p[2]),gc);m.position.set(.04,p[3],p[4]);up.add(m)});
const hd=new THREE.Group();hd.position.y=Y(1.66);up.add(hd);u.head=hd;sph(.115,skin,0,0,0,hd,.92,1.18,1).castShadow=true;sph(.085,skin,0,-.075,.02,hd,1,.8,.95);[-1,1].forEach(s=>sph(.025,skin,s*.105,-.01,0,hd,.6,1.2,1));
u.face=new THREE.Mesh(new THREE.SphereGeometry(.1165,28,20),faceMat(o.ey));u.face.scale.set(.92,1.18,1);hd.add(u.face);
u.hm=M(T.hr,.55,.1);const hh=(geo,x,y,z)=>{const m=new THREE.Mesh(geo,u.hm);m.position.set(x,y,z);m.scale.set(.95,1.18,1.04);hd.add(m);return m};hh(new THREE.SphereGeometry(.122,18,12,0,6.2832,0,1.1),0,.012,-.004);hh(new THREE.SphereGeometry(.121,16,12,Math.PI*1.08,Math.PI*.84,0,2.15),0,.008,-.004);
if(o.tl){const pt=cyl(.03,.012,.26,u.hm,0,-.1,-.17,hd,6);pt.rotation.x=.5}
u.hb=new THREE.Mesh(new THREE.TorusGeometry(.118,.014,6,20),M(o.sc,.8));u.hb.rotation.x=Math.PI/2;u.hb.position.y=.045;u.hb.scale.set(.95,1.04,1.2);u.hb.visible=!!o.hb;hd.add(u.hb);
u.hn=new THREE.Group();u.hn.visible=false;hd.add(u.hn);u.cp=new THREE.Group();u.cp.visible=false;g.add(u.cp);return g}
function animChar(g,mv,t){const u=g.userData;if(!u.up)return;u.mv=(u.mv||0)+(mv-(u.mv||0))*.18;const m=u.mv,ph=t*9,s=Math.sin(ph)*m;u.l.rotation.x=s*.75;u.r.rotation.x=-s*.75;u.kl.rotation.x=Math.max(0,Math.cos(ph))*m;u.kr.rotation.x=Math.max(0,-Math.cos(ph))*m;u.up.position.y=.92+Math.abs(Math.sin(ph))*.035*m;u.up.rotation.x=.1*m+Math.sin(t*1.6)*.012;u.up.rotation.z=Math.sin(ph)*.03*m;u.up.scale.y=1+Math.sin(t*2.2)*.006;u.head.rotation.y=Math.sin(t*.8)*.12*(1-m);u.head.rotation.x=-.1*m+Math.sin(t*1.1)*.02}
const ES=[{cl:0x4a5a3a,ac:0x2e3a28,pt:0x2f3a2a,sc:0x888a70,hr:0x1a1a22,ey:0xd62828},
{cl:0x5a4a3a,ac:0x8a2a1a,pt:0x3a2a2a,sc:0xff7a1a,hr:0xd62828,ey:0xffcc00},
{cl:0x7a2a2a,ac:0x3a0f12,pt:0x2a1a1a,sc:0xffd700,hr:0xf2f2ff,hg:0x553377,ey:0xff2a2a,hn:1,cp:1},
{cl:0x2a3a6a,ac:0x1a2444,pt:0x1e2638,sc:0x4cc9f0,hr:0x2d8cff,hg:0x0a3a7a,ey:0x00e5ff,hb:1},
{cl:0x6a6a72,ac:0x44454c,pt:0x3a3b40,sc:0x9aa5b1,hr:0x2ecc71,ey:0x66ff99,pd:1},
{cl:0xaa2222,ac:0x551111,pt:0x2a1a1a,sc:0xff3300,hr:0xff6600,hg:0x883300,ey:0xffee00},
{cl:0xeeeeee,ac:0x2ecc71,pt:0x8899aa,sc:0xffffff,hr:0xff9ec7,ey:0x44ff88,hb:1},
{cl:0x4a6a3a,ac:0x2a3a22,pt:0x2a2a1a,sc:0x6a8a4a,hr:0x1a1a1a,ey:0xffee33}];
const pm=anime({cl:0x2d6a9f,ac:0x1f3a5a,pt:0x24303f,sc:0xff7a1a,hr:0x00e5ff,hg:0x004a5a,ey:0xff4d9a,hb:1,sk:1,tl:2});pm.visible=false;S.add(pm);
const gm=new THREE.Group();gunG.add(gm);
const flash=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({color:0xffdd55}));flash.position.set(0,.02,-.8);flash.visible=false;gunG.add(flash);
gunG.position.set(.22,-.2,-.45);cam.add(gunG);const mlight=new THREE.PointLight(0xffd080,0,8);mlight.position.set(0,.05,-.9);gunG.add(mlight);
const GP=[[[.07,.1,.5,0,0,0,0x2b3038],[.06,.07,.3,0,.01,-.38,0x3c4450],[.026,.026,.22,0,.015,-.63,0x14171b],[.05,.17,.07,0,-.13,.03,0x1b1f25],[.06,.09,.22,0,-.01,.34,0x2b3038],[.074,.018,.5,0,.052,0,0x4cc9f0]],
[[.07,.1,.5,0,0,0,0x3a3a3a],[.072,.085,.3,0,0,-.38,0x8b5a2b],[.026,.026,.26,0,.015,-.68,0x1b1b1b],[.05,.2,.07,0,-.15,.01,0x2a2a2a],[.06,.1,.24,0,-.01,.35,0x8b5a2b],[.074,.018,.5,0,.052,0,0xffa31a]],
[[.07,.1,.6,0,0,0,0x3f5d3a],[.03,.03,.7,0,.015,-.65,0x181818],[.055,.055,.09,0,.015,-1.03,0x333333],[.052,.052,.32,0,.105,-.05,0x111111],[.05,.09,.08,0,-.09,.02,0x222222],[.07,.12,.3,0,-.01,.45,0x3f5d3a]],
[[.06,.09,.3,0,0,0,0x2a2a2a],[.025,.025,.15,0,.01,-.22,0x151515],[.045,.16,.05,0,-.12,.05,0x222222],[.05,.1,.05,0,-.09,.15,0x2a2a2a],[.04,.04,.1,0,.02,.2,0x2a2a2a]],
[[.065,.09,.4,0,0,0,0x444b52],[.026,.026,.2,0,.01,-.3,0x151515],[.05,.16,.06,0,-.12,.02,0x222222],[.05,.1,.2,0,-.01,.28,0x444b52],[.07,.015,.4,0,.05,0,0x66e0a3]],
[[.06,.09,.5,0,0,0,0x6b4423],[.026,.026,.75,0,.02,-.6,0x1c1c1c],[.05,.06,.12,0,-.07,.05,0x222222],[.07,.11,.35,0,-.01,.42,0x6b4423],[.04,.04,.25,0,.09,-.05,0x111111]],
[[.07,.1,.3,0,0,0,0x7a5230],[.03,.03,.5,0,.03,-.4,0x222222],[.03,.03,.5,0,-.01,-.4,0x222222],[.07,.1,.3,0,-.01,.3,0x7a5230]],
[[.04,.06,.2,0,0,-.05,0x333333],[.035,.1,.05,0,-.07,.05,0x2a2a2a],[.04,.03,.18,0,.045,-.05,0xbfc7d1]],
[[.08,.11,.55,0,0,0,0x3a4048],[.03,.03,.45,0,.02,-.5,0x151515],[.12,.12,.12,0,-.12,0,0x2b3a22],[.07,.1,.25,0,-.01,.4,0x3a4048],[.02,.12,.02,.03,-.09,-.5,0x222222],[.02,.12,.02,-.03,-.09,-.5,0x222222],[.07,.015,.5,0,.06,0,0xff6b3d]],
[[.07,.1,.6,0,0,0,0x1f2a3a],[.03,.03,.7,0,.015,-.65,0x151515],[.07,.07,.34,0,.11,-.05,0x0a0a0a],[.05,.05,.02,0,.11,-.23,0xff4d00],[.05,.09,.08,0,-.09,.02,0x222222],[.07,.12,.3,0,-.01,.45,0x1f2a3a],[.074,.018,.6,0,.052,0,0xff4d00]],[[.07,.1,.55,0,0,0,0x4a3f2e],[.03,.03,.6,0,.015,-.55,0x151515],[.05,.11,.08,0,-.09,.02,0x222222],[.07,.12,.3,0,-.01,.42,0x4a3f2e],[.05,.05,.28,0,.1,-.05,0x111111]],[[.07,.1,.45,0,0,0,0x2e2e2e],[.03,.03,.55,0,.03,-.45,0x222222],[.03,.03,.55,0,-.01,-.45,0x222222],[.07,.1,.28,0,-.01,.3,0x6b4423]],
[[.07,.1,.42,0,0,0,0x3a3a3a],[.07,.08,.2,0,0,-.31,0x8b5a2b],[.026,.026,.2,0,.015,-.5,0x1b1b1b],[.04,.04,.05,0,.015,-.62,0x111111],[.05,.2,.07,0,-.15,.03,0x2a2a2a],[.04,.07,.2,0,-.01,.3,0x2a2a2a],[.074,.018,.42,0,.052,0,0xffb347]],
[[.05,.085,.34,0,0,-.06,0xaab0b8],[.035,.035,.1,0,.01,-.26,0x2b2f36],[.048,.17,.075,0,-.125,.08,0x1b1b1b],[.03,.03,.1,0,-.06,0,0x2b2f36],[.052,.014,.3,0,.05,-.06,0xff3b3b]],
[[.07,.1,.45,0,0,0,0x2b2b2b],[.045,.045,.5,0,.02,-.45,0x1b1b1b],[.04,.04,.4,0,-.03,-.4,0x3a3a3a],[.06,.06,.18,0,-.05,-.3,0x222222],[.05,.1,.3,0,-.02,.37,0x2b2b2b],[.074,.018,.45,0,.052,0,0x4dd0e1]]];
const LC=[0x4cc9f0,0xffa31a,0xc77dff,0xff5d73,0x66e0a3,0xffd166,0xff8c42,0xbfc7d1,0xff6b3d,0xff4d00,0x9be564,0xff9f1c,0xffb347,0xff3b3b,0x4dd0e1],AM=[90,0,0,0,0,0,0],inv=[{t:0,a:30},null],PR=2.8,LG=new THREE.Group(),loot=[],interiors=[],LGc={},LMc={},RMc=[],BMc=[],RGm=new THREE.RingGeometry(.5,.68,24),BGm=new THREE.CylinderGeometry(.035,.035,3.2,6);let cur=0,lootId=0,lootT=0,nearL=null;S.add(LG);
Object.defineProperty(P,'ammo',{get:()=>inv[cur].a,set:v=>{inv[cur].a=v}});Object.defineProperty(P,'res',{get:()=>AM[W[wi].am],set:v=>{AM[W[wi].am]=v}});
function buildGun(t){while(gm.children.length){const o=gm.children[0];gm.remove(o);o.geometry.dispose();o.material.dispose()}GP[t].forEach(p=>bx(p[0],p[1],p[2],p[3],p[4],p[5],p[6],gm));{const sk=SK[SKI];if(sk&&sk.c!=null&&gm.children[0])gm.children[0].material.color.set(sk.c)}if(ATT.sup)bx(.045,.045,.22,0,.015,W[t].mz+.02,0x1a1a1a,gm);if(ATT.grip)bx(.04,.11,.04,0,-.1,-.32,0x222222,gm);if(ATT.sc)bx(.05,.05,.16+.03*ATT.sc,0,.095,-.05,0x0a0a0a,gm);gm.scale.setScalar(W[t].mz<-.95?.8:1);flash.position.z=W[t].mz}
function equip(s){cur=s;wi=inv[s].t;P.rl=0;swT=.25;buildGun(wi)}
function resetInv(){ATT.sc=ATT.sup=ATT.grip=ATT.mag=0;AM.fill(0);AM[0]=90;MD.fill(0);MD[0]=2;BL=0;perk.sp=perk.dd=perk.iv=0;AR.al=AR.ad=AR.hl=AR.hd=0;hst=null;inv[0]={t:0,a:30};inv[1]=null;equip(0)}
function sw(s){if(!playing||s==cur)return;if(!inv[s]){msg('الخانة '+(s+1)+' فارغة');return}equip(s);beep(500,.05,.1)}
function giveAmmo(){const ts=[...new Set(inv.filter(Boolean).map(x=>x.t))];ts.forEach(t=>AM[W[t].am]+=W[t].pk);feed('🔫 '+ts.map(t=>W[t].n+' +'+W[t].pk).join(' • '))}
const LVM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.35}),LGm={};
function lootGeo(k,parts){return LGm[k]||(LGm[k]=mergeParts(parts.map(p=>{const q=new THREE.BoxGeometry(p[0],p[1],p[2]);q.translate(p[3],p[4],p[5]);return{g:q,c:p[6]}}),true))}
const LPOOL={};function addLoot(t,x,z,a,dr,it){if(a==null&&!it)a=W[t].mag;if(dr){const ds=loot.filter(l=>l.dr);if(ds.length>=20)removeLoot(ds[0])}
const lk=t+'|'+(it?it.c:'');const pq=LPOOL[lk];if(pq&&pq.length){const pm=pq.pop(),pg=pm.children[2];pm.position.set(x,TR.h(x,z),z);pg.position.y=.55;pg.rotation.y=0;LG.add(pm);const PL={id:++lootId,t,a,x,z,m:pm,g:pg,dr:!!dr,it,lk};loot.push(PL);return PL}
const m=new THREE.Group(),g=new THREE.Group();g.add(new THREE.Mesh(lootGeo(it?'i'+it.c:'w'+t,it?[[.3,.2,.3,0,0,0,it.c]]:GP[t]),LVM));
g.scale.setScalar(it?1:W[t].mz<-.95?1.15:1.4);g.position.y=.55;
const lc=it?it.c:LC[t],ck=it?'i'+it.c:t;const ring=new THREE.Mesh(RGm,RMc[ck]||(RMc[ck]=new THREE.MeshBasicMaterial({color:lc,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false})));ring.rotation.x=-Math.PI/2;ring.position.y=.13;
const beam=new THREE.Mesh(BGm,BMc[ck]||(BMc[ck]=new THREE.MeshBasicMaterial({color:lc,transparent:true,opacity:.28,depthWrite:false})));beam.position.y=1.7;
m.add(ring,beam,g);m.position.set(x,TR.h(x,z),z);LG.add(m);const L={id:++lootId,t,a,x,z,m,g,dr:!!dr,it,lk};loot.push(L);return L}
function removeLoot(L){LG.remove(L.m);if(L.lk&&L.m.children.length==3){const q=LPOOL[L.lk]||(LPOOL[L.lk]=[]);if(q.length<24)q.push(L.m)}const i=loot.indexOf(L);if(i>=0)loot.splice(i,1)}
function spawnLoot(){const pick=n=>{const a=n?[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]:[0,0,0,1,1,3,4,6,7,8,10,11,12,13,14];return a[Math.random()*a.length|0]};
interiors.forEach(h=>{for(let i=0,n=h.w*h.d>150?2:1;i<n;i++)addLoot(pick(1),h.x+(Math.random()-.5)*(h.w-3.5),h.z+(Math.random()-.5)*(h.d-3.5))});
for(let i=0,n=0;i<8&&n<200;n++){const x=(Math.random()-.5)*120,z=(Math.random()-.5)*120;if(free(x,z,1.2)){addLoot(pick(0),x,z);i++}}}
function dropLoot(e){const t=Math.random()*W.length|0;addLoot(t,e.x,e.z,1+(Math.random()*W[t].mag|0),1);if(Math.random()<.7)addLoot(-1,e.x+.8,e.z+.8,null,1,rItem())}
function pickup(L){if(L.it){pickItem(L);return}const t=L.t;const same=inv.findIndex(x=>x&&x.t==t);
if(same>=0){AM[W[t].am]+=L.a+W[t].pk;feed('📦 ذخيرة '+W[t].n)}
else{let sl=inv.findIndex(x=>!x);if(sl<0){sl=cur;const o=inv[sl],q={x:P.x-Math.sin(yaw)*1.2,z:P.z-Math.cos(yaw)*1.2};push(q,.5);addLoot(o.t,q.x,q.z,o.a,1)}
inv[sl]={t,a:L.a};AM[W[t].am]+=W[t].pk;equip(sl);feed('🔫 التقطت '+W[t].n);msg(W[t].n)}
removeLoot(L);beep(650,.08,.15);lootT=0}
function pickNear(){if(playing&&nearL)pickup(nearL)}
function lootUpd(dt,t){healUpd(dt);armUI();$('c').classList.toggle('th',!!(playing&&ads&&W[wi].th));for(const L of loot){L.g.rotation.y+=dt*1.6;L.g.position.y=.55+Math.sin(t/380+L.id)*.07}
const bp=$('bp'),ll=$('lootl');if(!playing){bp.style.display=ll.style.display='none';nearL=null;if(invOpen){invOpen=false;invUI()}return}
lootT-=dt;if(lootT>0)return;lootT=.12;
const nl=[];for(const L of loot){const d=Math.hypot(L.x-P.x,L.z-P.z);if(d<12)nl.push({L,d})}nl.sort((a,b)=>a.d-b.d);
nearL=nl.length&&nl[0].d<PR?nl[0].L:null;
ll.style.display=nl.length?'block':'none';
ll.innerHTML='<h6>'+T('📦 غنائم قريبة')+'</h6>'+nl.slice(0,4).map(r=>{const it=r.L.it,w=it||W[r.L.t],on=r.d<PR;return '<div class="lr'+(on?' in':'')+'" data-id="'+r.L.id+'"><i style="background:#'+(it?it.c:LC[r.L.t]).toString(16)+'"></i><b>'+w.n+'</b><span>'+(it?it.d:r.L.a+' • '+w.at)+'</span><em>'+(on?'التقاط':Math.round(r.d)+'م')+'</em></div>'}).join('');
if(nearL){const t=nearL.t,rep=!nearL.it&&inv.every(Boolean)&&!inv.some(x=>x.t==t);bp.textContent=(rep?T('🔄 استبدال '):T('✋ التقاط '))+(nearL.it?nearL.it.n:W[t].n)+(touch?'':' [F]');bp.style.display='flex'}else bp.style.display='none'}
$('bp').addEventListener('pointerdown',e=>{e.preventDefault();pickNear()});
$('lootl').addEventListener('pointerdown',e=>{const r=e.target.closest('.lr');if(!r)return;const L=loot.find(l=>l.id==r.dataset.id);if(!L)return;Math.hypot(L.x-P.x,L.z-P.z)<PR+.5?pickup(L):msg('اقترب أكثر')});
let held0=0,bst=0;const mdOf=x=>x.md==null?W[x.t].fm[0]:x.md;
function nextMode(){if(!playing)return;const x=inv[cur],f=W[x.t].fm;if(f.length<2){msg('نمط واحد فقط');return}x.md=f[(f.indexOf(mdOf(x))+1)%f.length];bst=0;msg(['AUTO','SEMI','BURST x3'][x.md]);beep(420,.04,.1)}
function trig(){const md=mdOf(inv[cur]);if(md==0){fire();return}if(!held0){held0=1;if(md==1)fire();else bst=3}}
function fire(){if(P.rl>0||P.cd>0)return;if(P.ammo<=0){reload();return}const n=W[wi].pel|0;ms_s++;fire1();if(n>1){const c=P.cd;for(let i=1;i<n;i++){P.cd=0;P.ammo++;fire1(1)}P.cd=c}}
$('bx').addEventListener('pointerdown',nextMode);
const MED=[{n:'ضمادة',h:10,cap:75,t:1.5,c:0xf2f2f2},{n:'علبة إسعاف',h:40,cap:75,t:3,c:0xff6b6b},{n:'حقيبة طبية',h:100,cap:100,t:5,c:0xe63946},{n:'مشروب طاقة',h:25,cap:100,t:3,c:0x57e389},{n:'مسكنات',h:30,cap:100,t:3.5,c:0xffd166},{n:'أدرينالين',h:50,cap:100,t:4,c:0xff9ff3}],CAPS=[4,10,16,22],RED=[0,.3,.45,.6],LCL=[0x9aa5b1,0x4cc9f0,0xc77dff],MD=[0,0,0,0,0,0],AR={al:0,ad:0,hl:0,hd:0};let BL=0,hst=null,invOpen=false,lastArm='';
const medN=()=>MD.reduce((a,b)=>a+b,0);
function mkIt(ty,i){if(ty=='p')return{ty,i,n:PK[i].n,c:PK[i].c,d:PK[i].t+'s'};if(ty=='x')return{ty,i,n:XA[i][0],c:XA[i][1],d:XA[i][2]};if(ty=='m')return{ty,i,n:MED[i].n,c:MED[i].c,d:'+'+MED[i].h+' HP'};const nm={a:'درع',h:'خوذة',b:'حقيبة'}[ty];return{ty,i,n:nm+' م'+(i+1),c:LCL[i],d:ty=='b'?'سعة '+CAPS[i+1]:'-'+Math.round(RED[i+1]*100)+'%'}}
function rItem(){const r=Math.random(),lv=Math.random()<.6?0:Math.random()<.75?1:2;if(r>.97)return mkIt('p',Math.random()*3|0);if(r>.88)return mkIt('x',Math.random()*6|0);return r<.55?mkIt('m',[0,0,0,1,1,2,3,4,5][Math.random()*9|0]):r<.7?mkIt('a',lv):r<.85?mkIt('h',lv):mkIt('b',lv)}
function spawnItems(){interiors.forEach(h=>{for(let i=0;i<2;i++)addLoot(-1,h.x+(Math.random()-.5)*(h.w-3.5),h.z+(Math.random()-.5)*(h.d-3.5),null,0,rItem())});for(let i=0,n=0;i<8&&n<200;n++){const x=(Math.random()-.5)*120,z=(Math.random()-.5)*120;if(free(x,z,1.2)){addLoot(-1,x,z,null,0,rItem());i++}}}
function pickItem(L){const it=L.it,lv=it.i+1;if(it.ty=='p'){perk[PK[it.i].k]=PK[it.i].t;msg('⚡ '+it.n)}else if(it.ty=='x'){const i=it.i;if(i==0)ATT.sup=1;else if(i==1)ATT.grip=1;else if(i==2)ATT.mag=1;else ATT.sc=i-2;buildGun(wi);msg('🔧 '+it.n)}else if(it.ty=='m'){if(medN()>=CAPS[BL]){msg('الحقيبة ممتلئة');return}MD[it.i]++}else if(it.ty=='b'){if(lv<=BL){msg('لديك حقيبة أفضل');return}BL=lv}else{const s=it.ty=='a'?['al','ad']:['hl','hd'];if(lv<=AR[s[0]]&&AR[s[1]]>0){msg('لديك أفضل');return}AR[s[0]]=lv;AR[s[1]]=100}feed('🎒 '+it.n);removeLoot(L);beep(650,.08,.15);lootT=0;if(invOpen)invUI()}
function absorb(d){if(perk.iv>0)return 0;if(hst){hst=null;msg('أُلغي العلاج')}let r=0;if(Math.random()<.15){d*=1.8;if(AR.hd>0){r=RED[AR.hl];AR.hd=Math.max(0,AR.hd-d*.6)}}else if(AR.ad>0){r=RED[AR.al];AR.ad=Math.max(0,AR.ad-d*.5)}return d*(1-r)}
function useMed(i){if(hst||!MD[i]||!playing)return;const m=MED[i];if(P.hp>=m.cap){msg('الصحة كافية');return}hst={i,t:m.t,x:P.x,z:P.z}}
function quickHeal(){for(const i of[0,3,4,1,5,2])if(MD[i]&&P.hp<MED[i].cap){useMed(i);return}msg('لا أدوات علاج')}
function healUpd(dt){for(const k in perk)if(perk[k]>0)perk[k]-=dt;bossUI();if(!hst)return;if(Math.hypot(P.x-hst.x,P.z-hst.z)>.6){hst=null;msg('أُلغي العلاج: تحرّكت');return}hst.t-=dt;if(hst.t<=0){const m=MED[hst.i];MD[hst.i]--;P.hp=Math.min(m.cap,P.hp+m.h);msg('+'+m.h+' صحة');hst=null;if(invOpen)invUI()}}
function armUI(){const s=playing?'🛡'+AR.al+' '+Math.round(AR.ad)+'% | ⛑'+AR.hl+' '+Math.round(AR.hd)+'% | 🎒'+BL+' '+medN()+'/'+CAPS[BL]+(hst?' | 💊 '+hst.t.toFixed(1)+'s':'')+perks()+(ATT.sup?' | 🔇':'')+(ATT.grip?' | ✊':'')+(ATT.mag?' | ▮▮':'')+(ATT.sc?' | 🔭'+['','2x','4x','6x'][ATT.sc]:''):'';if(s!=lastArm){$('arm').textContent=s;lastArm=s}}
function dropMed(i){if(!MD[i])return;MD[i]--;const q={x:P.x-Math.sin(yaw)*1.2,z:P.z-Math.cos(yaw)*1.2};push(q,.5);addLoot(-1,q.x,q.z,null,1,mkIt('m',i))}
function invUI(){const p=$('inv');p.style.display=invOpen?'block':'none';if(!invOpen)return;p.innerHTML='<h5>🎒 حقيبة مستوى '+BL+' ('+medN()+'/'+CAPS[BL]+')</h5><div class="ir">🛡 درع م'+AR.al+' — '+Math.round(AR.ad)+'%</div><div class="ir">⛑ خوذة م'+AR.hl+' — '+Math.round(AR.hd)+'%</div>'+MED.map((m,i)=>MD[i]?'<div class="ir"><b>'+m.n+' ×'+MD[i]+'</b><span>+'+m.h+'</span><u data-u="'+i+'">استخدام</u><u data-d="'+i+'">إسقاط</u></div>':'').join('')+'<div class="ir"><u data-x="1" style="flex:1;text-align:center">إغلاق</u></div>'}
function toggleInv(){if(!playing)return;invOpen=!invOpen;if(invOpen&&document.exitPointerLock)document.exitPointerLock();invUI()}
$('inv').addEventListener('pointerdown',e=>{const d=e.target.dataset;if(d.u!=null)useMed(+d.u);else if(d.d!=null)dropMed(+d.d);else if(d.x)toggleInv();invUI()});
$('bi').addEventListener('pointerdown',toggleInv);$('bh').addEventListener('pointerdown',quickHeal);
const XC=['#f2f2f2','#e01b1b','#c8c82a','#12b012','#1ab8d8','#1e88e5','#d92bd9','#ff6b97','#000000'],HC=['#e74c3c','#2ecc2e','#1f7a1f','#ffff80'],XS=['✚','┼','◎','•'];
function applyXh(){const x=$('xh');x.dataset.s=GS.xs|0;x.style.setProperty('--xc',XC[GS.xc|0]);const pv=$('xp');if(pv){pv.dataset.s=GS.xs|0;pv.style.setProperty('--xc',XC[GS.xc|0])}document.querySelectorAll('.xsw,.xst').forEach(e=>e.classList.toggle('on',(GS[e.dataset.k]|0)==+e.dataset.v))}
function mkOpts(id,k,arr,txt){$(id).innerHTML=arr.map((v,i)=>txt?'<b class="xst" data-k="'+k+'" data-v="'+i+'">'+v+'</b>':'<i class="xsw" data-k="'+k+'" data-v="'+i+'" style="background:'+v+'"></i>').join('')}
mkOpts('xcs','xc',XC);mkOpts('xss','xs',XS,1);mkOpts('hcs','hc',HC);
$('set').addEventListener('pointerdown',e=>{const t=e.target.closest('.xsw,.xst');if(!t)return;GS[t.dataset.k]=+t.dataset.v;applySt()});
function sensNow(){return(tps?GS.sens:(GS.sf??GS.sens))*(ads?GS.ads:1)}
function initSens(){const g={s1:()=>GS.sens,s5:()=>GS.sf??GS.sens,s2:()=>GS.ads},e5=$('s5');e5.value=GS.sf??GS.sens;e5.oninput=()=>{GS.sf=+e5.value;applySt()};for(const id in g){const el=$(id),sp=document.createElement('b'),m=document.createElement('i'),p=document.createElement('i'),u=()=>setTimeout(()=>sp.textContent=Math.round(g[id]()*100)+'%',0);sp.className='sv';sp.textContent=Math.round(g[id]()*100)+'%';m.className=p.className='pm';m.textContent='−';p.textContent='+';m.dataset.id=p.dataset.id=id;m.dataset.d=-1;p.dataset.d=1;el.before(m);el.after(p);p.after(sp);el.addEventListener('input',u)}}
$('set').addEventListener('pointerdown',e=>{const b=e.target.closest('.pm');if(!b)return;const el=$(b.dataset.id);el.value=Math.min(+el.max,Math.max(+el.min,+el.value+b.dataset.d*+el.step));el.dispatchEvent(new Event('input'))});
const CS={modes:['اقضِ على 20 عدواً قبل أن يقضوا عليك','موجات لا تنتهي مع زعيم كل 5 موجات','ناجٍ أخير مع منطقة تضيق وحقائب إسقاط','أهداف متحركة بدون خطر لتجربة كل الأسلحة'],maps:['أهرامات ومعابد','شوارع المدينة وقت الغروب','جبال وثلوج','ميناء وحاويات']};
function cardMode(el,id,t,i,get,set,arr){if(!el.classList.contains('cds'))return false;const m=t.match(/^(\S+)\s+(.*)$/),d=document.createElement('div'),on=get()==i;d.className='card'+(on?' on':'');d.innerHTML='<span class="ci">'+(m?m[1]:'🎮')+'</span><b>'+(m?m[2]:t)+'</b><small>'+((CS[id]||[])[i]||'')+'</small>'+(on?'<em>✓ محدد</em>':'');d.onclick=()=>{set(i);chips(id,arr,get,set)};el.appendChild(d);return true}
$('modes').classList.add('cds');$('maps').classList.add('cds');
const coarse=matchMedia('(pointer:coarse)').matches||(navigator.maxTouchPoints>0&&/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent||''));
async function goLand(){if(!coarse)return;try{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'})}catch(e){}try{await screen.orientation.lock('landscape')}catch(e){}}
addEventListener('touchend',()=>{if(coarse&&!document.fullscreenElement)goLand()},true);
const rz=()=>setTimeout(resize,150);addEventListener('orientationchange',rz);if(screen.orientation)screen.orientation.addEventListener('change',rz);if(window.visualViewport)visualViewport.addEventListener('resize',rz);
const DC=['#ffffff','#2ecc2e','#e74c3c','#ffff80'];
function buildSettings(){const root=$('set').firstElementChild,H=id=>$(id).previousElementSibling,mk=(t,h)=>{const e=document.createElement(t);if(h)e.innerHTML=h;return e};
const dch=mk('div','لون الضرر'),dcs=mk('div'),qh=mk('div','جودة الرسومات'),qs=mk('div',['منخفضة','متوسطة','عالية','فائقة'].map((n,i)=>'<b class="xst" data-k="q" data-v="'+i+'" style="width:auto;padding:0 12px;font-size:14px">'+n+'</b>').join('')),pv=mk('div','<div id="xp"></div>'),ed=mk('button','🕹️ تعديل أماكن الأزرار'),nt=mk('div','اسحب أزرار اللمس إلى المكان المناسب ثم احفظ.');dch.className=qh.className=nt.className='r';dcs.id='dcs';pv.id='xpb';ed.className='go';ed.style.cssText='margin:8px 0;padding:10px 16px;font-size:14px';ed.onclick=startEdit;
const TB=[['🎯','نقطة التصويب',[pv,H('xcs'),$('xcs'),H('xss'),$('xss')]],['🖱️','الحساسية',['s1','s5','s2','s3','s4'].map(i=>$(i).parentElement)],['🎨','الرسومات',[qh,qs,$('tv'),$('tsh'),$('tq'),$('taa'),$('tau'),$('tmu'),$('tlg')]],['💥','التأثيرات',[H('hcs'),$('hcs'),dch,dcs,$('bl').parentElement]],['🕹️','تخطيط الأزرار',[nt,ed]]];
const side=mk('div','<h3>الإعدادات <u id="sx">✕</u></h3>'),main=mk('div');side.id='sd';main.id='mn2';
TB.forEach((p,i)=>{const t=mk('div','<span>'+p[0]+'</span>'+p[1]),pn=mk('div');t.className='tb'+(i?'':' on');pn.className='tp'+(i?'':' on');p[2].forEach(n=>pn.appendChild(n));main.appendChild(pn);t.onclick=()=>{side.querySelectorAll('.tb').forEach((x,j)=>x.classList.toggle('on',j==i));main.querySelectorAll('.tp').forEach((x,j)=>x.classList.toggle('on',j==i))};side.appendChild(t)});
const sm=$('sm'),sc=$('sc');side.appendChild(sm);side.appendChild(sc);root.textContent='';root.className='st2';root.append(side,main);$('sx').onclick=()=>sc.click()}
buildSettings();mkOpts('dcs','dc',DC);
let edCur={},dr=null;const hudLoad=()=>{try{return JSON.parse(localStorage.getItem('ice3hud')||'{}')}catch(e){return{}}};
function place(b,x,y){b.style.left=x+'px';b.style.top=y+'px';b.style.right='auto';b.style.bottom='auto'}
function applyHud(){const o=hudLoad();document.querySelectorAll('.btn').forEach(b=>{b.style.left=b.style.top=b.style.right=b.style.bottom=''});for(const id in o){const b=$(id);if(b)place(b,o[id][0]*innerWidth,o[id][1]*innerHeight)}}
function startEdit(){edCur={};document.body.classList.add('ed')}
function endEdit(){document.body.classList.remove('ed')}
$('ebs').onclick=()=>{try{localStorage.setItem('ice3hud',JSON.stringify(Object.assign(hudLoad(),edCur)))}catch(e){}endEdit();msg('تم حفظ التخطيط')};
$('ebr').onclick=()=>{try{localStorage.removeItem('ice3hud')}catch(e){}edCur={};applyHud()};
$('ebc').onclick=()=>{edCur={};applyHud();endEdit()};
addEventListener('pointerdown',e=>{if(!document.body.classList.contains('ed'))return;const b=e.target.closest('.btn');if(!b)return;e.stopPropagation();e.preventDefault();const r=b.getBoundingClientRect();dr={b,dx:e.clientX-r.left,dy:e.clientY-r.top};if(b.setPointerCapture)b.setPointerCapture(e.pointerId)},true);
addEventListener('pointermove',e=>{if(!dr)return;const b=dr.b,ml=parseFloat(getComputedStyle(b).marginLeft)||0;place(b,Math.max(0,Math.min(innerWidth-b.offsetWidth,e.clientX-dr.dx))-ml,Math.max(0,Math.min(innerHeight-b.offsetHeight,e.clientY-dr.dy)))});
addEventListener('pointerup',()=>{if(!dr)return;const b=dr.b;edCur[b.id]=[parseFloat(b.style.left)/innerWidth,parseFloat(b.style.top)/innerHeight];dr=null});
addEventListener('resize',applyHud);applyHud();
CS.diffs=['أعداء أضعف','توازن','أعداء أقوى'];$('diffs').classList.add('cds');
const prof=()=>{try{return Object.assign({xp:0,coins:0,kills:0,heads:0,m:0,w:0,bk:0,bw:0,own:['o0','s0'],top:[]},JSON.parse(localStorage.getItem('ice3p')||'{}'))}catch(e){return{xp:0,coins:0,kills:0,heads:0,m:0,w:0,bk:0,bw:0,own:['o0','s0'],top:[]}}},saveProf=p=>{try{localStorage.setItem('ice3p',JSON.stringify(p))}catch(e){}},lvlOf=x=>Math.floor(Math.sqrt(x/50))+1;
let ms_s=0,ms_h=0,ms_hd=0;
function finishMatch(win){lastWin=win;const p=prof(),tr=curMode==3,xp=tr?0:kills*10+ms_hd*5+(win?50:0)+Math.floor(matchT/30),co=tr?0:kills*5+(win?30:0);p.xp+=xp;p.coins+=co;p.kills+=kills;p.heads+=ms_hd;p.m++;if(win)p.w++;p.bk=Math.max(p.bk,kills);if(curMode==1)p.bw=Math.max(p.bw,wave);if(!tr)p.top=(p.top||[]).concat({k:kills,m:curMode,t:Math.round(matchT)}).sort((a,b)=>b.k-a.k).slice(0,5);const dm=tr?[]:dailyUpd().filter(x=>x.just);p.coins+=100*dm.length;dm.forEach(()=>{p.xp=50*Math.pow(lvlOf(p.xp),2)});saveProf(p);return'<br>🎯 '+T('الدقة ')+(ms_s?Math.round(ms_h/ms_s*100):0)+'% • 💀 '+T('ضربات رأس ')+ms_hd+'<br>⭐ +'+xp+' '+T('خبرة')+' • 🪙 +'+co+' • '+T('مستوى ')+lvlOf(p.xp)+'<br>🏅 '+T('أفضل إسقاطات: ')+p.bk+(curMode==1?' • '+T('أعلى موجة: ')+p.bw:'')+'<br>⏱ '+fmt(matchT)+dm.map(x=>'<br>✅ '+dmName(x)+' +100🪙').join('')}
const DP=[{n:'اقتل {t} عدواً في مباراة',t:12,f:()=>kills},{n:'{t} ضربات رأس في مباراة',t:6,f:()=>ms_hd},{n:'دقة {t}% أو أكثر',t:30,f:()=>ms_s>=15?Math.round(ms_h/ms_s*100):0},{n:'اصمد {t} ثانية',t:240,f:()=>Math.floor(matchT)},{n:'فز بمباراة',t:1,f:()=>lastWin?1:0}];
function dmName(x){return T(x.n).replace('{t}',x.t)}
function dailyLoad(){const d=Math.floor(Date.now()/864e5);let o={};try{o=JSON.parse(localStorage.getItem('ice3d')||'{}')}catch(e){}if(o.d!==d)o={d,v:{},c:{}};return o}
function dailyList(){const o=dailyLoad(),d=o.d;return[d%5,(d+2)%5,(d+4)%5].map(i=>{const m=DP[i],v=Math.min(m.t,o.v[i]||0);return{i,n:m.n,t:m.t,v,done:!!o.c[i]}})}
function dailyUpd(){const o=dailyLoad(),d=o.d,out=[];[d%5,(d+2)%5,(d+4)%5].forEach(i=>{const m=DP[i],v=Math.max(o.v[i]||0,m.f());o.v[i]=v;let just=false;if(v>=m.t&&!o.c[i]){o.c[i]=1;just=true}out.push({n:m.n,t:m.t,just})});try{localStorage.setItem('ice3d',JSON.stringify(o))}catch(e){}return out}
const PNL={w:()=>'<h3>🎒 الأسلحة ('+W.length+')</h3>'+W.map(w=>'<div class="ir"><b>'+w.n+'</b><span>'+w.b+'/'+w.h+'</span><span>'+w.mag+'</span><span>'+w.at+'</span></div>').join('')+'<p style="font-size:11px;color:#9fb3c8">ضرر جسم/رأس • المخزن • الذخيرة. تلتقطها من الأرض أو من الأعداء.</p>',
m:()=>{const p=prof();return'<h3>📅 '+T('مهام اليوم (+100 🪙)')+'</h3>'+dailyList().map(x=>'<div class="ms"><div>'+dmName(x)+' <small>'+x.v+'/'+x.t+(x.done?' ✅':'')+'</small></div><i><u style="width:'+x.v/x.t*100+'%"></u></i></div>').join('')+'<h3>🎯 '+T('المهام')+'</h3>'+[['اقتل 20 عدواً',p.kills,20],['10 ضربات رأس',p.heads,10],['العب 5 مباريات',p.m,5],['فز بمباراة',p.w,1],['15 إسقاطاً في مباراة',p.bk,15]].map(x=>{const v=Math.min(x[1],x[2]);return'<div class="ms"><div>'+x[0]+' <small>'+v+'/'+x[2]+(v>=x[2]?' ✅':'')+'</small></div><i><u style="width:'+v/x[2]*100+'%"></u></i></div>'}).join('')},
p:()=>{const p=prof(),own=p.own||[],row=(k,it,eq)=>'<div class="shp"><i class="dot" style="background:'+it.h+'"></i><b>'+T(it.n)+'</b>'+(own.includes(k)?(eq?'<u class="off">✓</u>':'<u data-a="eq:'+k+'">'+T('تجهيز')+'</u>'):'<u data-a="buy:'+k+'">🪙 '+it.p+'</u>')+'</div>';return'<h3>🛒 '+T('المتجر')+' • 🪙 '+p.coins+'</h3><div class="sm">'+T('الزي')+'</div>'+OF.map((it,i)=>row('o'+i,it,(GS.of|0)==i)).join('')+'<div class="sm">'+T('تلوين السلاح')+'</div>'+SK.map((it,i)=>row('s'+i,it,(GS.gs|0)==i)).join('')+'<p style="font-size:11px;color:#9fb3c8">'+T('عناصر شكلية فقط بدون أي ميزة قتالية.')+'</p>'},
s:()=>{const p=prof(),l=lvlOf(p.xp),a=50*(l-1)*(l-1),b=50*l*l;return'<h3>🏆 الإحصائيات</h3><div class="ms">مستوى '+l+' <small>'+p.xp+' / '+b+' خبرة</small><i><u style="width:'+(p.xp-a)/(b-a)*100+'%"></u></i></div>'+[['🪙 عملات',p.coins],['💀 إسقاطات',p.kills],['🎯 ضربات رأس',p.heads],['🎮 مباريات',p.m],['🏆 انتصارات',p.w],['⭐ أعلى إسقاطات',p.bk],['🌊 أعلى موجة',p.bw]].map(x=>'<div class="ir"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')+'<h3>🏅 '+T('أفضل النتائج')+'</h3>'+((p.top||[]).length?(p.top||[]).map((r,i)=>'<div class="ir"><b>#'+(i+1)+' • '+['⚔️','🌊','🪂'][r.m]+'</b><span>'+r.k+' 💀</span><span>'+fmt(r.t)+'</span></div>').join(''):'<div class="ir"><b>-</b></div>')},
h:()=>'<h3>❓ شرح سريع</h3>'+['🕹️ الحركة: العصا اليسرى (أو WASD)','👆 النظر: اسحب على يمين الشاشة','🔥 نار • 🎯 تصويب • 🔄 تعبئة • 💣 قنبلة','✋ الالتقاط: الزر الأخضر قرب السلاح (F)','🎒 الحقيبة (I) • 💊 علاج سريع (H)','نمط: تبديل الآلي/نصف الآلي/رشقة (B)','⚙️ الإعدادات: الحساسية ونقطة التصويب وتخطيط الأزرار'].map(t=>'<div class="ir"><b>'+t+'</b></div>').join('')};
const mnu=$('menu'),pfc=document.createElement('div'),nvb=document.createElement('div'),pp=document.createElement('div');pfc.id='pfc';nvb.id='nvb';pp.id='pp';
nvb.innerHTML=[['w','🎒'],['m','🎯'],['s','🏆'],['p','🛒'],['h','❓']].map(a=>'<div class="nv" data-p="'+a[0]+'">'+a[1]+'</div>').join('');mnu.append(pfc,nvb,pp);
function renderPf(){const p=prof();pfc.textContent=(getName()||'لاعب')+' • Lv.'+lvlOf(p.xp)+' • 🪙 '+p.coins}
function openP(k){pp.innerHTML='<div>'+PNL[k]()+'<button class="go" id="ppx" style="margin:10px 0 0;padding:8px 24px;font-size:14px">إغلاق</button></div>';pp.style.display='flex';$('ppx').onclick=()=>{pp.style.display='none'};trAll()}
nvb.onclick=e=>{const t=e.target.closest('.nv');if(t)openP(t.dataset.p)};pp.onclick=e=>{if(e.target===pp){pp.style.display='none';return}const u=e.target.closest('[data-a]');if(!u)return;const[a,k]=u.dataset.a.split(':'),it=k[0]=='o'?OF[+k.slice(1)]:SK[+k.slice(1)],p=prof();if(a=='buy'){if(p.coins<it.p){msg('عملات غير كافية');return}p.coins-=it.p;p.own.push(k);saveProf(p)}if(k[0]=='o')GS.of=+k.slice(1);else GS.gs=+k.slice(1);applySt();openP('p')};
renderPf();setInterval(renderPf,1500);try{if(!localStorage.getItem('ice3t')){localStorage.setItem('ice3t','1');openP('h')}}catch(e){}
const PK=[{n:'سرعة',c:0x3dff8a,t:15,k:'sp'},{n:'ضرر مضاعف',c:0xff4d4d,t:15,k:'dd'},{n:'حصانة',c:0xffd700,t:8,k:'iv'}],perk={sp:0,dd:0,iv:0};
function perks(){return(perk.sp>0?' | ⚡'+perk.sp.toFixed(0):'')+(perk.dd>0?' | 💥'+perk.dd.toFixed(0):'')+(perk.iv>0?' | 🌟'+perk.iv.toFixed(0):'')}
function setTy(e){const r=Math.random(),bs=curMode==1&&wave>0&&wave%5==0&&!En.some(x=>x!==e&&x.ty==2&&x.hp>0);e.ty=curMode==3?0:curMap==4?(bs||r<.03?2:r<.12?0:r<.2?6:r<.28?4:0):bs||r<.03?2:r<.1?3:r<.18?4:r<.24?1:r<.3?6:r<.5?1:0;e.fl=Math.random()<.45;e.sc=[1,.92,1.55,1,1.15,1,.95,1.05][e.ty];e.g.scale.setScalar(e.sc);e.hp=EH*[1,.6,6,.7,2.2,.5,.8,1.3][e.ty];e.mh=e.hp;e.stun=0;e.bm=null;e.bt=4;e.fuse=0;if(e.ty==5)msg('💣 مفجّر قادم!');dress(e.g,ES[e.ty|0]);if(e.ty==2)msg('👹 زعيم!')}
function cover(e){if(e.cv&&e.ct>0){e.ct-=.016;return e.cv}let b=null,bd=1e9;for(const o of obs){const w=o.x1-o.x0,d=o.z1-o.z0,cx=(o.x0+o.x1)/2,cz=(o.z0+o.z1)/2,q=Math.hypot(cx-e.x,cz-e.z);if(q<25&&q<bd&&w<20&&d<20){bd=q;b=o}}if(!b){e.cv=null;return null}const cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2,ax=cx-P.x,az=cz-P.z,l=Math.hypot(ax,az)||1,r=Math.max(b.x1-b.x0,b.z1-b.z0)/2+1.2;e.cv={x:cx+ax/l*r,z:cz+az/l*r};e.ct=1;return e.cv}
function bossUI(){const b=playing&&En.find(e=>e.ty==2&&e.hp>0),el=$('bb');if(!b){if(el.style.display!='none')el.style.display='none';return}el.style.display='block';el.firstChild.style.width=Math.max(0,b.hp/b.mh*100)+'%'}
function showDmg(p,dm,head,kill){const v=p.clone().project(cam);if(v.z>1)return;const d=document.createElement('div');d.className='dn'+(head?' hd':'')+(kill?' kl':'');if(!head&&!kill)d.style.color=DC[GS.dc|0];d.textContent=Math.round(dm)+(head?'!':'');d.style.left=(v.x*.5+.5)*innerWidth+'px';d.style.top=(-v.y*.5+.5)*innerHeight+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),700)}
buildGun(0);
const En=[];
function mkE(){const g=anime(ES[0]);S.add(g);
const e={g,x:0,z:0,hp:100,st:'patrol',wp:null,t:0,cd:1,see:false,lost:0,dead:0,tx:0,tz:0,dir:1};e.hp=0;e.g.visible=false;e.g.rotation.order='YXZ';const b=new THREE.Group(),bgm=new THREE.Mesh(BPG,BBG),fm=new THREE.Mesh(BPG,new THREE.MeshBasicMaterial({color:0x3dff8a,depthTest:false,transparent:true}));fm.position.z=.001;bgm.scale.set(1.04,1.5,1);bgm.renderOrder=10;fm.renderOrder=11;b.add(bgm,fm);b.visible=false;S.add(b);e.bar=b;e.bf=fm;En.push(e)}
function barUpd(){for(const e of En){const b=e.bar;if(!b)continue;const sh=playing&&e.hp>0&&e.g.visible&&e.mh>0;b.visible=sh;if(!sh)continue;const k=Math.max(0,Math.min(1,e.hp/e.mh));b.position.set(e.x,(e.gy||0)+2.3*(e.sc||1)+.1,e.z);b.quaternion.copy(cam.quaternion);b.scale.setScalar(e.ty==2?1.6:.8);e.bf.scale.x=Math.max(.001,k);e.bf.position.x=-(1-k)/2;e.bf.material.color.set(k>.5?0x3dff8a:k>.25?0xffc15e:0xff4d4d)}}
function spawn(e){let s,n=0;do{s=spawns[Math.random()*spawns.length|0]}while(Math.hypot(s[0]-P.x,s[1]-P.z)<30&&n++<20);Object.assign(e,{cx:undefined,cz:undefined,pth:null,pw:0,x:s[0],z:s[1],hp:EH,st:'patrol',wp:null,dead:0,see:false});setTy(e);e.rg=null;e.g.rotation.order='YXZ';e.g.rotation.set(0,0,0);e.g.position.y=TR.h(s[0],s[1]);e.g.visible=true}
for(let i=0;i<14;i++)mkE();
function push(p,r){for(const o of obs){const cx=Math.max(o.x0,Math.min(p.x,o.x1)),cz=Math.max(o.z0,Math.min(p.z,o.z1)),dx=p.x-cx,dz=p.z-cz,d=Math.hypot(dx,dz);if(d<r){if(d<1e-4){p.x+=r;continue}p.x+=dx/d*(r-d);p.z+=dz/d*(r-d)}}}
const rc=new THREE.Raycaster(),v1=new THREE.Vector3(),v2=new THREE.Vector3(),tmp=new THREE.Vector3();
function segD(x1,z1,x2,z2,px,pz){const dx=x2-x1,dz=z2-z1,l=dx*dx+dz*dz||1;let t=((px-x1)*dx+(pz-z1)*dz)/l;t=Math.max(0,Math.min(1,t));return Math.hypot(x1+dx*t-px,z1+dz*t-pz)}
function los(x,y,z,a,b,d){for(const sm of smokes)if(segD(x,z,a,d,sm.x,sm.z)<4.2)return false;v1.set(x,y,z);v2.set(a,b,d).sub(v1);const l=v2.length();rc.set(v1,v2.normalize());rc.far=l;if(TR.ray(x,y,z,rc.ray.direction,l)<l)return false;return rc.intersectObjects(meshes).length==0}
let ac;function beep(f,d,v=.2,pan=0){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(40,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);if(ac.createStereoPanner){const pn=ac.createStereoPanner();pn.pan.value=Math.max(-1,Math.min(1,pan||0));g.connect(pn);pn.connect(ac.destination)}else g.connect(ac.destination);o.start();o.stop(t+d)}
function msg(t){const m=$('ms');m.textContent=T(t);msT=1}
let nb,mus=null,paused=false,fpsLow=0,diT=0;
function MG(){return W[wi].mag+(ATT.mag?Math.ceil(W[wi].mag*.4):0)}
function gunSnd(t,pan){if(!ac)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const w=W[t],big=w.mag<6||w.pel,sm=w.rate<.1,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime,du=big?.35:sm?.1:.18;s.buffer=nb;f.type='lowpass';f.frequency.setValueAtTime(big?2500:sm?5000:3500,n);f.frequency.exponentialRampToValueAtTime(300,n+du);g.gain.setValueAtTime(ATT.sup?.12:.45,n);g.gain.exponentialRampToValueAtTime(.001,n+du);s.connect(f);f.connect(g);g.connect(ac.destination);s.start(n);s.stop(n+du);beep(big?90:sm?200:140,du,ATT.sup?.05:.2,pan||0)}
function rlSnd(){beep(260,.06,.12);setTimeout(()=>beep(180,.08,.14),350);setTimeout(()=>beep(340,.05,.16),Math.max(500,(W[wi].rl||1.8)*1000-200))}
function music(on){if(!ac)return;if(mus){try{mus.o.forEach(o=>o.stop())}catch(e){}mus=null}if(!on)return;try{const g=ac.createGain();g.gain.value=.025;g.connect(ac.destination);const o=[55,82.4,110].map((f,i)=>{const x=ac.createOscillator();x.type=i?'sine':'triangle';x.frequency.value=f;x.connect(g);x.start();return x});const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=.15;lg.gain.value=.012;l.connect(lg);lg.connect(g.gain);l.start();o.push(l);mus={o,g}}catch(e){}}
function setPause(v){if(v&&(!playing||dead))return;paused=v;$('pov').style.display=v?'flex':'none';fireHeld=false;if(ac){if(v)ac.suspend&&ac.suspend();else ac.resume&&ac.resume()}if(v&&document.exitPointerLock)document.exitPointerLock();else if(!v&&!touch&&playing&&c.requestPointerLock)c.requestPointerLock()}
function dirInd(e){if(!e)return;const dx=e.x-P.x,dz=e.z-P.z,fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw),a=Math.atan2(dx*rx+dz*rz,dx*fx+dz*fz),d=$('di');d.style.transform='rotate('+a+'rad)';d.style.opacity=1;diT=.8}
function hurt(d,src){d=absorb(d);P.hp-=d;flT=.4;camShake=.4;beep(120,.15,.3);dirInd(src);if(navigator.vibrate)try{navigator.vibrate(40)}catch(e){}if(P.hp<=0&&!dead){if(curMode==4)respawnP();else endGame(false)}}
function eShoot(e,d){if(curMode==3)return;beep(180,.08,Math.max(.03,.2-d/200),((e.x-P.x)*Math.cos(yaw)-(e.z-P.z)*Math.sin(yaw))/(d||1));if(!e.see)return;if(Math.random()<Math.max(.1,.6-d/45)*DF)hurt((6+Math.random()*5)*[1,.85,1.9,3.2,1.2,.3,.5,0][e.ty|0],e);e.dir=Math.random()<.4?-e.dir:e.dir}

/* ===== v20: AI pathfinding worker ===== */
let AIW=null,aiVer='';
try{const src=`let G=null,N=70,C=2,O=70;
function build(obs){G=new Uint8Array(N*N);for(const o of obs){const x0=Math.max(0,Math.floor((o[0]-.7+O)/C)),x1=Math.min(N-1,Math.floor((o[1]+.7+O)/C)),z0=Math.max(0,Math.floor((o[2]-.7+O)/C)),z1=Math.min(N-1,Math.floor((o[3]+.7+O)/C));for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++)G[i*N+j]=1}}
function cell(v){return Math.max(0,Math.min(N-1,Math.floor((v+O)/C)))}
function los(a,b,c,d){const n=Math.ceil(Math.hypot(c-a,d-b)/1.0);for(let i=0;i<=n;i++){const x=cell(a+(c-a)*i/n),z=cell(b+(d-b)*i/n);if(G[x*N+z])return false}return true}
function astar(sx,sz,tx,tz){const s=cell(sx)*N+cell(sz);let t=cell(tx)*N+cell(tz);if(G[t]){let best=-1,bd=1e9;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=Math.floor(t/N)+i,z=t%N+j;if(x<0||z<0||x>=N||z>=N||G[x*N+z])continue;const dd=i*i+j*j;if(dd<bd){bd=dd;best=x*N+z}}if(best<0)return null;t=best}
const g=new Float32Array(N*N).fill(1e9),par=new Int32Array(N*N).fill(-1),cl=new Uint8Array(N*N);g[s]=0;const open=[[0,s]];const tx2=Math.floor(t/N),tz2=t%N;let it=0;
while(open.length&&it++<2500){let bi=0;for(let i=1;i<open.length;i++)if(open[i][0]<open[bi][0])bi=i;const cur=open.splice(bi,1)[0][1];if(cl[cur])continue;cl[cur]=1;if(cur===t)break;const cx=Math.floor(cur/N),cz=cur%N;
for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){if(!dx&&!dz)continue;const nx=cx+dx,nz=cz+dz;if(nx<0||nz<0||nx>=N||nz>=N)continue;const ni=nx*N+nz;if(G[ni]||cl[ni])continue;if(dx&&dz&&(G[(cx+dx)*N+cz]||G[cx*N+cz+dz]))continue;const ng=g[cur]+(dx&&dz?1.414:1);if(ng<g[ni]){g[ni]=ng;par[ni]=cur;open.push([ng+Math.hypot(nx-tx2,nz-tz2),ni])}}}
if(par[t]<0&&t!==s)return null;const p=[];let c=t;while(c!==s&&c>=0){p.push([(Math.floor(c/N)+.5)*C-O,(c%N+.5)*C-O]);c=par[c]}p.reverse();
const out=[];let ax=sx,az=sz,i=0;while(i<p.length){let j=p.length-1;while(j>i&&!los(ax,az,p[j][0],p[j][1]))j--;out.push(p[j]);ax=p[j][0];az=p[j][1];i=j+1}return out}
onmessage=e=>{const m=e.data;if(m.init){build(m.init);return}if(!G)return;let r=null;try{r=astar(m.sx,m.sz,m.tx,m.tz)}catch(x){}postMessage({e:m.e,p:r})}`;
AIW=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
AIW.onmessage=ev=>{const m=ev.data,e=En[m.e];if(!e)return;e.pw=0;e.pth=m.p&&m.p.length?m.p:null};AIW.onerror=()=>{AIW=null}}catch(x){AIW=null}
function segBlk(x1,z1,x2,z2){const dx=x2-x1,dz=z2-z1;for(const o of obs){let a=0,b=1;const mn=[o.x0-.5,o.z0-.5],mx=[o.x1+.5,o.z1+.5],p=[x1,z1],d=[dx,dz];let ok=true;for(let k=0;k<2;k++){if(Math.abs(d[k])<1e-6){if(p[k]<mn[k]||p[k]>mx[k]){ok=false;break}}else{let t1=(mn[k]-p[k])/d[k],t2=(mx[k]-p[k])/d[k];if(t1>t2){const q=t1;t1=t2;t2=q}a=Math.max(a,t1);b=Math.min(b,t2);if(a>b){ok=false;break}}}if(ok)return true}return false}
function aiPath(e,dt,tx,tz){if(!AIW)return null;const key=curMap+'|'+obs.length;if(aiVer!==key){aiVer=key;AIW.postMessage({init:obs.map(o=>[o.x0,o.x1,o.z0,o.z1])})}
e.bk=(e.bk||0)-dt;if(e.bk<=0){e.bk=.25;e.blk=Math.hypot(tx-e.x,tz-e.z)>5&&segBlk(e.x,e.z,tx,tz)}
if(!e.blk){e.pth=null;return null}
e.pq=(e.pq||0)-dt;if(e.pq<=0&&!e.pw){e.pq=.7;e.pw=1;AIW.postMessage({e:En.indexOf(e),sx:e.x,sz:e.z,tx,tz})}
const p=e.pth;if(!p||!p.length)return null;while(p.length&&Math.hypot(p[0][0]-e.x,p[0][1]-e.z)<1.3)p.shift();return p.length?p[0]:null}
function eUpd(e,dt){
if(e.hp<=0){if(e.rg){const r=e.rg,p=e.g.position;r.vy-=18*dt;p.x+=r.vx*dt;p.z+=r.vz*dt;{const gh=TR.h(p.x,p.z)+.25;p.y=Math.max(gh,p.y+r.vy*dt);if(p.y<=gh){r.vx*=.92;r.vz*=.92;r.vy=0}}const q={x:p.x,z:p.z};push(q,.4);p.x=q.x;p.z=q.z;e.g.rotation.x=Math.max(-1.5,e.g.rotation.x-dt*7);if(p.y>TR.h(p.x,p.z)+.3)e.g.rotation.y+=dt*10}if(e.dead>0){e.dead-=dt;if(e.dead<=0){if(curMode==0||curMode==3||curMode==4){spawn(e);if(curMode==4)feed('🎮 لاعب جديد انضم')}else e.g.visible=false}}return}
if(curMode==3)e.st='patrol';if(e.stun>0){e.stun-=dt;e.g.rotation.z=e.stun>0?Math.sin(performance.now()/90)*.1:0;return}const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz);
if(e.ty==6){e.hc=(e.hc||0)-dt;if(e.hc<=0){e.hc=1.2;for(const o of En)if(o!==e&&o.hp>0&&o.hp<o.mh&&Math.hypot(o.x-e.x,o.z-e.z)<14){o.hp=Math.min(o.mh,o.hp+o.mh*.25);burst(new THREE.Vector3(o.x,1.6,o.z),0x3dff8a,8,2,.6,-2)}}}
e.t-=dt;if(e.t<=0){e.t=.25;e.see=e.ty==7?d<70:d<(e.ty==3?90:55)&&los(e.x,(e.gy||0)+1.6,e.z,P.x,P.y,P.z)}
e.lost=e.see?0:e.lost+dt;
let sp=0,tx=e.x,tz=e.z;
if(e.st=='patrol'){if(!e.wp||Math.hypot(e.wp.x-e.x,e.wp.z-e.z)<1.5||(e.wt=(e.wt||0)+dt)>6)e.wt=0,e.wp={x:(Math.random()-.5)*120,z:(Math.random()-.5)*120};tx=e.wp.x;tz=e.wp.z;sp=2;
 if(e.see){e.st='attack';alertTeam(e)}else if(P.noise>0&&d<60){e.st='search';e.tx=P.x;e.tz=P.z}}
else if(e.st=='search'){tx=e.tx;tz=e.tz;sp=4;if(e.see)e.st='attack';else if(Math.hypot(tx-e.x,tz-e.z)<2)e.st='patrol'}
else if(e.st=='attack'){
 if(e.ty==5){tx=P.x;tz=P.z;sp=7.5;if(d<4)e.fuse+=dt;if(d<2.6||e.fuse>.7)bomber(e)}else if(e.ty==7){tx=P.x;tz=P.z;sp=5.2;if(e.hf<=0||!e.hf)e.g.rotation.x=.22;if(Math.random()<dt*.2&&d<35)nz(.6,.1,260);if(d<1.9){e.cd-=dt;if(e.cd<=0){e.cd=1;hurt(9*DF,e)}}}else if(e.hp<30)e.st='retreat';
 else if(!e.see){tx=P.x;tz=P.z;sp=4;if(e.lost>3){e.st='search';e.tx=P.x;e.tz=P.z}}
 else{if(e.ty==3||e.ty==6){if(d<35){tx=e.x-dx;tz=e.z-dz;sp=3.5}else if(d>70){tx=P.x;tz=P.z;sp=3}}else if(d>22){tx=P.x;tz=P.z;sp=4}else if(d<9){tx=e.x-dx;tz=e.z-dz;sp=3}else if(e.fl){const a=Math.atan2(e.z-P.z,e.x-P.x)+e.dir*.6;tx=P.x+Math.cos(a)*13;tz=P.z+Math.sin(a)*13;sp=4}else{tx=e.x-dz*e.dir;tz=e.z+dx*e.dir;sp=2.5}
  e.cd-=dt;if(e.cd<=0){e.cd=(e.ty==3?2.2:.7)+Math.random()*.6;eShoot(e,d)}}}
else{const cv=cover(e);if(cv){tx=cv.x;tz=cv.z}else{tx=e.x-dx;tz=e.z-dz}sp=5;e.hp+=dt*6;if(e.hp>60)e.st='patrol'}
if(curMode==2&&zone&&Math.hypot(e.x-zone.cx,e.z-zone.cz)>zone.r){tx=zone.cx;tz=zone.cz;sp=Math.max(sp,4.5);e.hp-=dt*(1.5+zone.ph);if(e.hp<=0){e.dead=4;e.rg=null;e.g.rotation.x=-1.5;return}}
if(e.ty==2&&e.st=='attack'&&bossAI(e,d,dx,dz,dt))sp=0;
if(sp&&e.ty!=5){const w=aiPath(e,dt,tx,tz);if(w){tx=w[0];tz=w[1]}}
const mx=tx-e.x,mz=tz-e.z,md=Math.hypot(mx,mz);
if(sp&&md>.1){const f=[1,1.6,.85,.8,.7,1.9,1.1,.9][e.ty|0];e.x+=mx/md*sp*dt*f;e.z+=mz/md*sp*dt*f;push(e,.5)}
e.x=Math.max(-68,Math.min(68,e.x));e.z=Math.max(-68,Math.min(68,e.z));
e.ox=e.cx===undefined?e.x:e.cx;e.oz=e.cz===undefined?e.z:e.cz;e.cx=e.x;e.cz=e.z;e.sn=SN;e.g.position.set(e.x,(e.gy=TR.h(e.x,e.z)),e.z);animChar(e.g,sp>0?1:0,performance.now()/1000+e.x);e.g.rotation.y=Math.atan2(e.see?dx:mx,e.see?dz:mz)}
const trs=[];function tracer(a,b){const l=TP.pop();if(!l)return;const p=l.geometry.attributes.position.array;p[0]=a.x;p[1]=a.y;p[2]=a.z;p[3]=b.x;p[4]=b.y;p[5]=b.z;l.geometry.attributes.position.needsUpdate=true;l.material.opacity=1;l.visible=true;l.life=.08;trs.push(l)}function rag(e,d,h){e.rg={vx:d.x*7,vz:d.z*7,vy:h?7:5}}function crch(){if(P.moving&&P.g&&(K.ShiftLeft||K.ShiftRight||touch)){slideT=.7;crouch=true}else crouch=!crouch}function reload(){if(P.rl>0||P.ammo>=MG()||P.res<=0||!playing)return;P.rl=W[wi].rl;rlSnd()}
const _hs=new THREE.Sphere(new THREE.Vector3(),1),_hb=new THREE.Box3();
function fire1(ex){
if(P.rl>0||P.cd>0)return;if(P.ammo<=0){reload();return}
P.ammo--;P.cd=W[wi].rate;P.noise=ATT.sup?(Math.random()<.25?.2:0):1.5;gk=.03+W[wi].rec*1.2;const gr=ATT.grip?.7:1;if(!ex){pitch+=W[wi].rec*gr;yaw+=(Math.random()-.5)*W[wi].rec*.5*gr}fv=.04;flash.visible=true;flash.scale.setScalar(2.2+Math.random()*1.6);flash.rotation.z=Math.random()*6;if(!ex){shell();lf=performance.now()}mlight.intensity=2;if(!ex)gunSnd(wi);
const mv=P.moving?.012:0,sp=((ads?W[wi].sp/4:W[wi].sp)+mv)*(ATT.grip?.85:1);
const dir=new THREE.Vector3((Math.random()-.5)*sp*2,(Math.random()-.5)*sp*2,-1).applyQuaternion(cam.quaternion).normalize();
if(GS.aa){let bb=null,ba=.06;for(const e of En){if(e.hp<=0)continue;const v=new THREE.Vector3(e.x,(e.gy||0)+1.2,e.z).sub(cam.position),l=v.length();v.normalize();const a=Math.acos(Math.min(1,v.dot(dir)));if(a<ba&&l<60){ba=a;bb=v}}if(bb)dir.lerp(bb,.5).normalize()}
rc.set(cam.position,dir);rc.far=200;const hw=rc.intersectObjects(meshes)[0];let bd=hw?hw.distance:200,best=null,head=false,_tg=false;{const th=TR.ray(rc.ray.origin.x,rc.ray.origin.y,rc.ray.origin.z,rc.ray.direction,bd);if(th<bd){bd=th;_tg=true}}
for(const e of En){if(e.hp<=0)continue;
 let p=(_hs.center.set(e.x,(e.gy||0)+1.78*(e.sc||1),e.z),_hs.radius=.32*(e.sc||1),rc.ray.intersectSphere(_hs,tmp));
 if(p){const d=p.distanceTo(cam.position);if(d<bd){bd=d;best=e;head=true}}
 p=(_hb.min.set(e.x-.4*(e.sc||1),(e.gy||0),e.z-.4*(e.sc||1)),_hb.max.set(e.x+.4*(e.sc||1),(e.gy||0)+1.55*(e.sc||1),e.z+.4*(e.sc||1)),rc.ray.intersectBox(_hb,tmp));
 if(p){const d=p.distanceTo(cam.position);if(d<bd){bd=d;best=e;head=false}}}
const hp_=cam.position.clone().addScaledVector(dir,bd);tracer(cam.localToWorld(new THREE.Vector3(.2,-.18,-.9)),hp_);
if(best){const dm=(head?W[wi].h:W[wi].b)*(perk.dd>0?2:1)*(arrow&&!ex?(arrow=0,4):1)*(best.ty==4&&!head?.55:1);best.hp-=dm;if(!ex){ms_h++;if(head)ms_hd++}if(!ex)showDmg(hp_,dm,head,best.hp<=0);hmT=.2;best.hf=.15;$('hm').style.borderColor=best.hp<=0?'#ffd166':head?'#ff9f1c':HC[GS.hc|0];beep(head?1200:800,.04,.12);burst(hp_,bcol(),head?28:14,4,.8,9);if(best.st=='patrol'||best.st=='search')best.st='attack';
 if(best.hp<=0){best.dead=4;rag(best,dir,head);onKill(best,head)}else if(head)msg('ضربة رأس!')}
else if(hw||_tg){const n=_tg?TR.nrm(hp_.x,hp_.z,new THREE.Vector3()):hw.face.normal.clone().transformDirection(hw.object.matrixWorld);burst(hp_,DUST[curMap],7,2.5,.5,8,n);burst(hp_,0xffc34a,7,6,.3,10,n);hole(hp_,n)}}
const GS=Object.assign({sens:1,ads:.6,fov:75,dist:3.2,tps:1,sh:1,q:2,blood:0,diff:1,map:0,mode:0},(()=>{try{return JSON.parse(localStorage.getItem('ice3')||'{}')}catch(e){return{}}})());tps=!!GS.tps;applyXh();initSens();const lab=()=>{$('tv').textContent='المنظور: '+(GS.tps?'شخص ثالث (TPS)':'شخص أول (FPS)');$('tsh').textContent='الظلال: '+(GS.sh?'تشغيل':'إيقاف');$('tq').textContent=T('الجودة: ')+[T('منخفضة'),T('متوسطة'),T('عالية'),T('فائقة'),'Ultra HDR'][GS.q|0];$('taa').textContent=T('تصويب تلقائي: ')+(GS.aa?T('تشغيل'):T('إيقاف'));$('tau').textContent=T('جودة تلقائية: ')+(GS.au===0?T('إيقاف'):T('تشغيل'));$('tmu').textContent=T('الموسيقى: ')+(GS.mu===0?T('إيقاف'):T('تشغيل'));$('tlg').textContent='Language: '+(GS.lg?'English':'العربية');document.querySelectorAll('.sw').forEach((s,i)=>s.classList.toggle('on',i==(GS.blood|0)))};function applySt(){LGN=GS.lg|0;SKI=GS.gs|0;OFI=GS.of|0;try{pm.userData.body.material.color.set(OF[OFI].c)}catch(e){}if(SKI!=lastSK){lastSK=SKI;try{buildGun(wi)}catch(e){}}applyXh();try{localStorage.setItem('ice3',JSON.stringify(GS))}catch(e){}applyQ();lab();trAll()}$('taa').onclick=()=>{GS.aa=GS.aa?0:1;applySt()};$('tau').onclick=()=>{GS.au=GS.au===0?1:0;applySt()};$('tmu').onclick=()=>{GS.mu=GS.mu===0?1:0;if(playing)music(GS.mu!==0);applySt()};$('tlg').onclick=()=>{GS.lg=GS.lg?0:1;applySt()};[['s1','sens'],['s2','ads'],['s3','fov'],['s4','dist']].forEach(a=>{const el=$(a[0]);el.value=GS[a[1]];el.oninput=()=>{GS[a[1]]=+el.value;applySt()}});$('tv').onclick=()=>{GS.tps=GS.tps?0:1;tps=!!GS.tps;applySt()};$('tsh').onclick=()=>{GS.sh=GS.sh?0:1;applySt()};$('gear').onclick=()=>{fireHeld=false;if(playing)paused=true;$('set').style.display='flex';document.exitPointerLock&&document.exitPointerLock()};$('sc').onclick=()=>{$('set').style.display='none';const pv=$('pov').style.display==='flex';if(!pv)paused=false;if(!pv&&!touch&&playing&&c.requestPointerLock)c.requestPointerLock()};$('pz').onclick=()=>setPause(true);$('prs').onclick=()=>setPause(false);$('pst').onclick=()=>{$('set').style.display='flex'};$('pmn').onclick=()=>{if(curMode==4&&kills>0)try{finishMatch(false);renderPf()}catch(e){}setPause(false);playing=false;music(0);$('menu').style.display='flex'};document.addEventListener('visibilitychange',()=>{if(document.hidden)setTimeout(()=>{if(document.hidden&&playing&&!paused)setPause(true)},800)});BC.forEach((c,i)=>{const s=document.createElement('span');s.className='sw';s.style.background='#'+c.toString(16).padStart(6,'0');s.onclick=()=>{GS.blood=i;applySt()};$('bl').appendChild(s)});$('tq').onclick=()=>{GS.q=((GS.q|0)+1)%5;GS.au=0;applySt()};$('sm').onclick=()=>{$('set').style.display='none';paused=false;$('pov').style.display='none';playing=false;music(0);fireHeld=false;$('menu').style.display='flex'};applySt();const K={};
addEventListener('keydown',e=>{K[e.code]=1;if(e.code=='KeyP')setPause(!paused);if(e.code=='KeyT')cycG();if(e.code=='KeyR')reload();if(e.code=='Space')jump();if(e.code=='KeyV')tps=!tps;if(e.code=='KeyC')crch();if(e.code=='Digit1')sw(0);if(e.code=='Digit2')sw(1);if(e.code=='KeyF')pickNear();if(e.code=='KeyB')nextMode();if(e.code=='KeyI')toggleInv();if(e.code=='KeyH')quickHeal();if(e.code=='KeyG')throwG();if(e.code=='KeyX')ability()});addEventListener('keyup',e=>K[e.code]=0);
var plk=0;document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement){plk=1;return}if(plk){plk=0;if(playing&&!touch&&!paused&&!dead&&$('set').style.display!='flex'&&!invOpen)setPause(true)}});

var dashT=0,abT=0,arrow=0,lf=0,myStp=0;
const _sv1=new THREE.Vector3(),_sv2=new THREE.Vector3();
function shell(){let m=SHP.pop();if(!m){m=new THREE.Mesh(PG,pmc.brass||(pmc.brass=new THREE.MeshBasicMaterial({color:0xe0b040})));m.userData.v=new THREE.Vector3();S.add(m)}m.visible=true;m.rotation.set(0,0,0);m.scale.setScalar(1);m.position.copy(cam.localToWorld(_sv1.set(.25,-.15,-.5)));const v=m.userData.v.set(1,0,0).applyQuaternion(cam.quaternion).multiplyScalar(2+Math.random()*1.5).addScaledVector(_sv2.set(0,1,0),2+Math.random());parts.push({m,v,l:1,gr:14,sp:18+Math.random()*14})}
function nz(du,v,f){if(!ac||!nb)return;const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime;s.buffer=nb;fl.type='lowpass';fl.frequency.setValueAtTime(f,n);fl.frequency.exponentialRampToValueAtTime(80,n+du);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+du);s.connect(fl);fl.connect(g);g.connect(ac.destination);s.start(n);s.stop(n+du)}
function say(t){try{if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=1.15;u.pitch=.8;u.volume=.8;speechSynthesis.speak(u)}catch(e){}}
function ability(){if(!playing||paused||abT>0)return;const k=OFI%3;if(k==0){dashT=.25;perk.iv=Math.max(perk.iv,.3);abT=5;msg('💨 اندفاع!');nz(.25,.3,2500)}else if(k==1){perk.iv=3;abT=12;msg('🛡 درع مؤقت 3ث');beep(600,.3,.2)}else{arrow=1;abT=8;msg('🏹 الطلقة التالية ×4');beep(900,.2,.2)}}
function upd2(dt){if((mchk-=dt)<=0){mchk=4;chkMis()}if(abT>0)abT=Math.max(0,abT-dt);const b=$('bs');if(b){const c=abT>0;b.classList.toggle('cd',c);const t=c?Math.ceil(abT):'✨';if(b.textContent!=t)b.textContent=t}
for(const e of En)if(e.hf>0){e.hf-=dt;if(e.hp>0)e.g.rotation.x=e.hf>0?-.35*e.hf/.15:0}
if(P.moving&&P.g&&(myStp-=dt)<=0){myStp=(K.ShiftLeft||touch)?.3:.45}
if(mus&&mus.g){const k=Math.max(0,1-(performance.now()-lf)/4000);mus.g.gain.value=.025+.04*k}}
function bomber(e){if(e.hp<=0)return;e.hp=0;e.dead=4;e.rg=null;e.g.visible=false;const p=new THREE.Vector3(e.x,1,e.z);boom(p)}
function bossAI(e,d,dx,dz,dt){e.bt-=dt;const m=e.bm;
if(!m){if(e.bt<=0){e.bt=5+Math.random()*2;const r=Math.random();if(r<.34){e.bm='charge';e.cT=1.1;e.cr=Math.atan2(dx,dz);e.hit=0;msg('👹 اندفاع!')}else if(r<.67){e.bm='slam';e.cT=.9;msg('⚠️ ضربة أرضية!')}else{e.bm='barrage';e.cT=1;e.bs=0;msg('🔫 وابل!')}}return 0}
e.cT-=dt;
if(m=='charge'){e.x+=Math.sin(e.cr)*14*dt;e.z+=Math.cos(e.cr)*14*dt;push(e,.6);if(d<2.6&&!e.hit){e.hit=1;hurt(25,e)}if(e.cT<=0)e.bm=null;return 0}
if(m=='slam'){if(Math.random()<.5)burst(new THREE.Vector3(e.x,.2,e.z),0xffd166,3,3,.4,2);if(e.cT<=0){e.bm=null;const p=new THREE.Vector3(e.x,.3,e.z);burst(p,0xffa31a,30,7,.6,4);burst(p,0x777777,14,5,.9,1);beep(60,.4,.4);nz(.6,.6,600);camShake=.7;if(d<9)hurt(12+30*(1-d/9),e)}return 1}
e.bs-=dt;if(e.bs<=0){e.bs=.15;eShoot(e,d)}if(e.cT<=0)e.bm=null;return 1}

var deaths=0;const lobL=new THREE.PointLight(0xdfeeff,0,7);S.add(lobL);
function autoQ(){if(GS.au===0)return;const c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||4;let q=c>=8&&m>=6?3:(c>=6||m>=4)?2:c>=4?1:0;q=Math.min(q,GS.qc==null?3:GS.qc|0);if((GS.q|0)!=q){GS.q=q;applySt()}}
function showPm(){const d=new THREE.Vector3();cam.getWorldDirection(d);pm.position.copy(cam.position).addScaledVector(d,1.5);pm.position.y=cam.position.y+d.y*1.5-1.45;pm.rotation.y=Math.atan2(cam.position.x-pm.position.x,cam.position.z-pm.position.z)+.3+Math.sin(performance.now()/1800)*.12;lobL.position.copy(cam.position).add(new THREE.Vector3(.5,.6,0));lobL.intensity=1.8}
function respawnP(){deaths++;feed('💀 تم إسقاطك');msg('💀 تعود للقتال...');let s,n=0;do{s=spawns[Math.random()*spawns.length|0]}while(n++<25&&En.some(e=>e.hp>0&&Math.hypot(e.x-s[0],e.z-s[1])<25));P.x=s[0];P.z=s[1];P.hp=100;P.y=P.h;P.vy=0;hst=null;stk=0;perk.iv=3;P.rl=0;P.ammo=MG();giveAmmo();flT=.6}
const MT=[{i:'🏛️',g:'#e0a93a,#6b4a14'},{i:'🏙️',g:'#ff8a4c,#4a3a6a'},{i:'❄️',g:'#dff0ff,#5b82c0'},{i:'🚢',g:'#3a6a8c,#0c1a28'},{i:'🧟',g:'#4f8a48,#0b140c'},{i:'🏜️',g:'#e8b86a,#7a3f1a'},{i:'🔬',g:'#e4eef8,#2a5a8a'},{i:'🚇',g:'#2a8fd0,#07101f'}],MODEN={2:'مصنف',4:'تدريب الساحة'},DIFFN=['سهل','متوسط','صعب'],mname=i=>MAPS[i].n.replace(/^\S+\s*/,'');
function homeUI(){const t=MT[selMap]||MT[0];$('mapThumb').style.background='linear-gradient(135deg,'+t.g+')';$('mapThumb').textContent=t.i;
$('hStat').textContent='الخريطة: '+mname(selMap)+' | النمط: '+MODEN[selMode]+' ('+DIFFN[selDiff]+')';
$('pkT').innerHTML=MAPS.map((m,i)=>'<div class="tl'+(i==selMap?' on':'')+'" data-m="'+i+'" style="background:linear-gradient(135deg,'+MT[i].g+')"><i>'+MT[i].i+'</i>'+mname(i)+'</div>').join('');
$('pkM').innerHTML='<div class="mdx g'+(selMode==2?' on':'')+'" data-md="2"><b>مصنف</b><small>آخر لاعب يبقى هو الفائز<br>'+(13+1)+' لاعب • منطقة تضيق</small></div><div class="mdx r'+(selMode==4?' on':'')+'" data-md="4"><b>تدريب الساحة</b><small>قتال لا ينتهي • لاعبون جدد ينضمون<br>وتعود للقتال بعد الموت</small></div>';
$('pkD').innerHTML='<div style="width:100%;font-size:12px;color:#9fb3c8">الصعوبة</div>'+DIFFN.map((n,i)=>'<button class="df df'+i+(i==selDiff?' on':'')+'" data-d="'+i+'">'+['🙂 ','😐 ','😡 '][i]+n+'</button>').join('')}

function getName(){try{return localStorage.getItem('ice3name')||''}catch(e){return''}}
function askName(f){if(getName()&&!f)return;$('nameBox').style.display='flex';$('nmIn').value=getName();setTimeout(()=>{try{$('nmIn').focus()}catch(e){}},250)}
function chkMis(){const j=dailyUpd().filter(x=>x.just);if(!j.length)return;const p=prof();p.coins+=100*j.length;j.forEach(()=>{p.xp=50*Math.pow(lvlOf(p.xp),2)});saveProf(p);msg('✅ مهمة مكتملة! ⬆ مستوى '+lvlOf(p.xp));feed('✅ '+dmName(j[0])+' +100🪙');renderPf()}
var mchk=4;
function jump(){if(P.g){P.vy=6.5;P.g=0}}
function look(dx,dy,s){yaw-=dx*s;pitch=Math.max(-1.4,Math.min(1.4,pitch-dy*s))}
c.addEventListener('mousedown',e=>{if(!playing)return;if(document.pointerLockElement!==c){c.requestPointerLock&&c.requestPointerLock();return}if(e.button==0)fireHeld=true;if(e.button==2)ads=true});
addEventListener('mouseup',e=>{if(e.button==0)fireHeld=false;if(e.button==2)ads=false});
addEventListener('mousemove',e=>{if(document.pointerLockElement===c)look(e.movementX,e.movementY,.0022*sensNow())});
c.addEventListener('contextmenu',e=>e.preventDefault());
let joyId=null,lookId=null,jo={x:0,y:0},jv={x:0,y:0},lp={x:0,y:0};
const touch=coarse;
if(touch){['bf','bf2','bg','bs','bt','bq','be','bj','br','ba','bw','bc','bv','bx','bi','bh','mm'].forEach(i=>$(i).style.display=i=='mm'?'block':'flex')}else $('mm').style.display='block';
document.addEventListener('touchstart',e=>{for(const t of e.changedTouches){if(!playing||paused||t.target.closest('.btn,#gear,#set,#bp,#lootl,#inv,#pz,#pov,#hud2'))continue;
 if((window.__lh?t.clientX>=innerWidth/2:t.clientX<innerWidth/2)&&joyId==null){joyId=t.identifier;jo={x:t.clientX,y:t.clientY};const b=$('jb');b.style.display='block';b.style.left=t.clientX+'px';b.style.top=t.clientY+'px'}
 else if(lookId==null&&(window.__lh?t.clientX<innerWidth/2:t.clientX>=innerWidth/2)){lookId=t.identifier;lp={x:t.clientX,y:t.clientY}}}},{passive:false});
document.addEventListener('touchmove',e=>{if(!playing||e.target.closest('#menu,#set'))return;e.preventDefault();for(const t of e.changedTouches){
 if(t.identifier==joyId){let dx=t.clientX-jo.x,dy=t.clientY-jo.y;const l=Math.hypot(dx,dy),m=50;if(l>m){dx*=m/l;dy*=m/l}jv={x:dx/m,y:dy/m};$('jk').style.transform=`translate(${dx}px,${dy}px)`}
 else if(t.identifier==lookId){look(t.clientX-lp.x,t.clientY-lp.y,.005*sensNow());lp={x:t.clientX,y:t.clientY}}}},{passive:false});
const tend=e=>{for(const t of e.changedTouches){if(t.identifier==joyId){joyId=null;jv={x:0,y:0};$('jb').style.display='none';$('jk').style.transform=''}if(t.identifier==lookId)lookId=null}};
document.addEventListener('touchend',tend);document.addEventListener('touchcancel',tend);
const bf=$('bf');bf.addEventListener('pointerdown',()=>fireHeld=true);['pointerup','pointercancel','pointerleave'].forEach(n=>bf.addEventListener(n,()=>fireHeld=false));
$('bj').addEventListener('pointerdown',jump);$('bs').addEventListener('pointerdown',ability);$('bw').addEventListener('pointerdown',()=>sw(cur^1));$('bc').addEventListener('pointerdown',crch);$('bv').addEventListener('pointerdown',()=>{tps=!tps;GS.tps=tps?1:0;applySt()});const b2=$('bf2');b2.addEventListener('pointerdown',()=>fireHeld=true);['pointerup','pointercancel','pointerleave'].forEach(n=>b2.addEventListener(n,()=>fireHeld=false));['bq','be'].forEach((i,n)=>{const b=$(i),k=n?'KeyE':'KeyQ';b.addEventListener('pointerdown',()=>K[k]=1);['pointerup','pointercancel','pointerleave'].forEach(v=>b.addEventListener(v,()=>K[k]=0))});$('br').addEventListener('pointerdown',reload);$('bt').addEventListener('pointerdown',cycG);$('bg').addEventListener('pointerdown',throwG);$('ba').addEventListener('pointerdown',()=>ads=!ads);
let selMap=GS.map|0,selMode=GS.mode|0,selDiff=GS.diff==null?1:(GS.diff|0);
function chips(id,arr,get,set){const el=$(id);el.innerHTML='';arr.forEach((t,i)=>{if(cardMode(el,id,t,i,get,set,arr))return;const b=document.createElement('button');b.className='chip'+(get()==i?' on':'');b.textContent=t;b.onclick=()=>{set(i);chips(id,arr,get,set)};el.appendChild(b)})}
chips('maps',MAPS.map(m=>m.n),()=>selMap,i=>{selMap=GS.map=i;buildMap(i);applySt()});
chips('modes',['⚔️ نزال (20 إسقاط)','🌊 بقاء (موجات)','🪂 باتل رويال','🎯 ميدان تدريب'],()=>selMode,i=>{selMode=GS.mode=i;applySt()});
chips('diffs',['😊 سهل','😐 متوسط','🔥 صعب'],()=>selDiff,i=>{selDiff=GS.diff=i;applySt()});
if(selMode!=2&&selMode!=4)selMode=GS.mode=4;
$('mapCard').onclick=()=>{$('pick').style.display='flex'};$('pkX').onclick=()=>{$('pick').style.display='none'};
$('pkp').onclick=e=>{e.stopPropagation();const m=e.target.closest('[data-m]'),md=e.target.closest('[data-md]'),d=e.target.closest('[data-d]');if(m){selMap=GS.map=+m.dataset.m;buildMap(selMap);applySt()}else if(md){selMode=GS.mode=+md.dataset.md;applySt()}else if(d){selDiff=GS.diff=+d.dataset.d;applySt()}homeUI()};
$('pick').onclick=()=>{$('pick').style.display='none'};homeUI();

const TIPS=['💡 الضربة في الرأس تضرب أقوى','💡 اضغط ✨ لاستخدام قدرتك الخاصة','💡 استخدم القنبلة الدخانية للانسحاب','💡 المسعف يعالج زملاءه — اسقطه أولًا','💡 الزعيم يغيّر نمط هجومه كل بضع ثوانٍ','💡 في المصنف ابقَ داخل المنطقة الزرقاء','💡 خريطة الزومبي: لا تتوقف عن الحركة'],TITLES=['مبتدئ','مقاتل','محترف','نخبة','أسطورة'];let tipI=0;
function ownedO(){return(prof().own||[]).filter(k=>k[0]=='o').map(k=>+k.slice(1))}
function xpUI(){const p=prof(),L=lvlOf(p.xp),a=50*(L-1)*(L-1),b=50*L*L;$('xpl').textContent='Lv.'+L+' • '+TITLES[Math.min(4,L>>2)];$('xpb').firstChild.style.width=Math.max(2,Math.min(100,(p.xp-a)/(b-a)*100))+'%';const o=OF[OFI]||OF[0];$('chN').innerHTML='<i style="background:'+o.h+'"></i>'+o.n+'<small>'+(ownedO().length>1?'اضغط الأسهم لتبديل الشخصية':'افتح المزيد من المتجر 🛒')+'</small>'}
function cycO(d){const l=ownedO();if(l.length<2){msg('🛒 اشترِ أزياء من المتجر');return}const i=l.indexOf(OFI|0);GS.of=l[(i+d+l.length)%l.length];applySt();xpUI()}
$('nmOk').onclick=()=>{const v=$('nmIn').value.replace(/[<>]/g,'').trim().slice(0,14);if(v.length<2){$('nmErr').textContent='اكتب اسمًا من حرفين على الأقل';return}try{localStorage.setItem('ice3name',v)}catch(e){}renderPf();$('nameBox').style.display='none'};$('nmIn').onkeydown=e=>{if(e.key=='Enter')$('nmOk').click()};pfc.onclick=()=>askName(1);renderPf();askName();autoQ();$('chL').onclick=()=>cycO(1);$('chR').onclick=()=>cycO(-1);
setInterval(()=>{if($('menu').style.display=='none')return;xpUI();tipI++;const t=$('tip');t.style.opacity=0;setTimeout(()=>{t.textContent=TIPS[tipI%TIPS.length];t.style.opacity=1},400)},6000);$('tip').textContent=TIPS[0];xpUI();
document.addEventListener('pointerdown',e=>{if(e.target.closest('#menu button,#mapCard,.tl,.mdx,.df,.nv')){try{if(!ac)ac=new AudioContext();if(ac.state=='suspended')ac.resume();beep(900,.05,.08)}catch(x){}if(navigator.vibrate)try{navigator.vibrate(8)}catch(x){}}},true);
$('go').onclick=()=>{const m=$('mmk'),n=selMode==2?14:8;m.style.display='flex';$('mmt').textContent=selMode==2?'جاري البحث عن لاعبين...':'جاري دخول الساحة...';const bar=$('mmb').firstChild;let c=0;const iv=setInterval(()=>{c+=1+(Math.random()*2|0);if(c>=n)c=n;$('mmt').textContent=(selMode==2?'اللاعبون ':'المتواجدون ')+c+' / '+n;bar.style.width=c/n*100+'%';if(c>=n){clearInterval(iv);setTimeout(()=>{m.style.display='none';start()},350)}},170)};

function start(){try{start0()}catch(e){playing=false;$('menu').style.display='flex';showErr('START: '+(e&&e.message)+' | '+((e&&e.stack||'').split('\n')[1]||'').trim().slice(0,120))}}
function start0(){try{goLand()}catch(e){}ms_s=ms_h=ms_hd=0;deaths=0;autoQ();abT=3;if(!ac)try{ac=new AudioContext()}catch(e){}
if(ac&&ac.resume)ac.resume();paused=false;rstIn();$('pov').style.display='none';music(GS.mu!==0);
buildMap(selMap);curMode=selMode;DF=[.6,1,1.4][selDiff];EH=[80,100,130][selDiff];
Object.assign(P,{x:startPos[0],z:startPos[1],y:1.7,h:1.7,vy:0,hp:100,rl:0,cd:0,g:1});kills=0;stk=0;stkT=-99;wave=0;waitW=false;waveT=2;matchT=0;gren=3;resetInv();crouch=false;slideT=0;dead=false;playing=true;yaw=0;pitch=0;
En.forEach(e=>{e.hp=0;e.dead=0;e.rg=null;e.g.visible=false});drop=false;zone=null;adT=30;crates.length=0;smokes.forEach(q=>{q.ms.forEach(m=>S.remove(m));if(q.o)SMP.push(q.o)});smokes.length=0;GT=0;$('zn').style.display='none';$('zov').style.opacity=0;
if(curMode==0||curMode==3||curMode==4)for(let i=0;i<(curMode==3||curMode==4?8:6);i++)spawn(En[i]);else if(curMode==2){for(let i=0;i<13;i++){spawn(En[i]);for(let n=0;n<30;n++){const x=(Math.random()-.5)*130,z=(Math.random()-.5)*130;if(free(x,z,1)){En[i].x=x;En[i].z=z;break}}}initZone();let n=0,x,z;do{x=(Math.random()-.5)*100;z=(Math.random()-.5)*100}while(!free(x,z,1.5)&&n++<40);P.x=x;P.z=z;P.y=75;P.vy=-7;P.g=0;drop=true;msg('🪂 اهبط!')}
$('fd').innerHTML='';$('menu').style.display='none';$('dead').style.display='none';if(!touch&&c.requestPointerLock)c.requestPointerLock()}
$('go').onclick=start;$('rs').onclick=start;$('bm').onclick=()=>{$('dead').style.display='none';$('menu').style.display='flex'};
const mm=$('mm').getContext('2d'),base=document.createElement('canvas');base.width=base.height=110;
function mkBase(i){const b=base.getContext('2d');b.clearRect(0,0,110,110);b.fillStyle=['#8a6a3a','#7a7a82','#a9c4e4','#8a7a6a','#4a5a45','#b0804a','#9fb6cc','#4a6a8c'][i];obs.forEach(o=>b.fillRect((o.x0+75)*.733,(o.z0+75)*.733,Math.max(2,(o.x1-o.x0)*.733),Math.max(2,(o.z1-o.z0)*.733)))}buildMap(selMap);
function resize(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',resize);resize();
let last=performance.now();


const OCC=[],_b3=new THREE.Box3(),_p0=new THREE.Vector3(),_pd=new THREE.Vector3(),_pc=new THREE.Vector3();let occI=0,occN=-1;
function occBuild(){OCC.length=0;for(const o of WG.children){if(!o.isMesh||o.isInstancedMesh||!o.geometry)continue;_b3.setFromObject(o);if(_b3.max.y-_b3.min.y>2.5&&_b3.max.x-_b3.min.x>3&&_b3.max.z-_b3.min.z>3)OCC.push(o)}occN=WG.children.length;occI=0}
function occStep(){if(!playing||sun.castShadow){for(const o of OCC)o.userData.occ=0;return}if(occN!==WG.children.length)occBuild();if(!OCC.length)return;const o=OCC[occI++%OCC.length];_b3.setFromObject(o);if(_b3.containsPoint(cam.position)||_b3.distanceToPoint(cam.position)<6){o.userData.occ=0;return}
const mn=_b3.min,mx=_b3.max,w=(mx.x-mn.x)*.35,d=(mx.z-mn.z)*.35,my=(mn.y+mx.y)/2,cx=(mn.x+mx.x)/2,cz=(mn.z+mx.z)/2;
const pts=[[cx,my,cz],[cx,mx.y-.1,cz],[cx-w,my,cz-d],[cx+w,my,cz-d],[cx-w,my,cz+d],[cx+w,my,cz+d]];let all=true;
for(const p of pts){_p0.set(p[0],p[1],p[2]);_pd.copy(_p0).sub(cam.position);const L=_pd.length();rc.set(cam.position,_pd.normalize());rc.far=L;const hs=rc.intersectObjects(OCC);let bl=false;for(const h of hs){if(h.object===o)continue;if(h.distance<L-.4){bl=true;break}}if(!bl){all=false;break}}
o.userData.occ=all?1:0}

var WU=window.WU;
function mkWater(){const m=new THREE.Mesh(new THREE.PlaneGeometry(260,40,1,1),new THREE.ShaderMaterial({uniforms:WU,transparent:true,fog:false,vertexShader:'varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
fragmentShader:'uniform float tm;varying vec3 wp;void main(){vec2 u=wp.xz*.35;float a1=u.x*2.1+tm*1.3,a2=u.y*2.7-tm*1.7,a3=(u.x+u.y)*1.9+tm*.9;float w1=sin(a1)+sin(a2)+sin(a3);vec3 n=normalize(vec3(cos(a1)*.35+cos(a3)*.25,1.,cos(a2)*.35+cos(a3)*.25));vec3 v=normalize(cameraPosition-wp);float f=pow(1.-max(dot(n,v),0.),3.);vec3 c=mix(mix(vec3(.05,.2,.3),vec3(.25,.5,.6),.5+.15*w1),vec3(.7,.8,.9),f*.7);vec3 l=normalize(vec3(.5,.8,.33));c+=vec3(1.,.95,.8)*pow(max(dot(reflect(-l,n),v),0.),60.)*.8;float d=length(wp.xz-cameraPosition.xz);c=mix(c,vec3(.66,.69,.71),smoothstep(30.,110.,d));gl_FragColor=vec4(c,.92);}'}));
m.rotation.x=-Math.PI/2;m.position.set(0,.05,86);WG.add(m);obs.push({x0:-130,x1:130,z0:66,z1:106})}
const VGT=['rgba(255,170,60,.07)','rgba(255,110,60,.08)','rgba(120,170,255,.06)','rgba(140,170,190,.05)','rgba(60,140,80,.08)'];let vgK='';
function vgUpd(){const k=curMap+'|'+((GS.q|0)>=2)+'|'+playing;if(k===vgK)return;vgK=k;const v=$('vg');if(!v)return;if(!playing||(GS.q|0)<2){v.style.display='none';return}const t=VGT[curMap]||VGT[0];v.style.background='radial-gradient(ellipse at center,rgba(0,0,0,0) 52%,rgba(0,0,0,.42) 100%),linear-gradient('+t+','+t+')';v.style.display='block'}
let cullT=0;function cullUpd(){const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,lim=DD;for(let i=0,c=WG.children,n=c.length;i<n;i++){const o=c[i];if(!o.isMesh||o.userData.keep)continue;let r=o.userData.r;if(r===undefined){if(!o.geometry){o.userData.keep=1;continue}if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();r=o.userData.r=o.geometry.boundingSphere.radius*Math.max(o.scale.x,o.scale.y,o.scale.z)}const dx=o.position.x-cx,dy=o.position.y-cy,dz=o.position.z-cz,d=Math.sqrt(dx*dx+dy*dy+dz*dz)-r;o.visible=d<lim&&!o.userData.occ}}
function loop(t){requestAnimationFrame(loop);try{loop0(t)}catch(e){showErr('LOOP: '+(e&&e.message)+' | '+((e&&e.stack||'').split('\n')[1]||'').trim().slice(0,90));try{R.render(S,cam)}catch(x){}}}
const FD=1/60;let acc=0,alpha=1,SN=0;
function phys(dt,t){SN++;
if(playing&&!paused){P.px=P.x;P.py=P.y;P.pz=P.z;
 let fw=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-jv.y,sd=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+jv.x;
 const l=Math.hypot(fw,sd);if(l>1){fw/=l;sd/=l}P.moving=l>.1;
 let sp=(K.ShiftLeft||K.ShiftRight||touch?8:6)*(ads?.6:1)*(window.SPRM?SPRM(dt,l,crouch||ads):1);if(crouch)sp*=.55;if(perk.sp>0)sp*=1.5;if(slideT>0){sp=3+11*slideT/.7;slideT-=dt}if(drop)sp=16;if(dashT>0){sp=24;dashT-=dt;if(l<.1)fw=1}
 P.x+=(-Math.sin(yaw)*fw+Math.cos(yaw)*sd)*sp*dt;P.z+=(-Math.cos(yaw)*fw-Math.sin(yaw)*sd)*sp*dt;
 P.x=Math.max(-68,Math.min(68,P.x));P.z=Math.max(-68,Math.min(68,P.z));push(P,.5);
 P.h+=((crouch?1.05:1.7)-P.h)*.2;if(drop)P.vy=-7;else P.vy-=18*dt;P.y+=P.vy*dt;if(P.y<=P.h){P.y=P.h;P.vy=0;P.g=1;if(drop){drop=false;msg('🪂 هبطت!')}}
 if(P.moving&&P.g)bob+=dt*(sp>7?12:9);
 P.cd-=dt;P.noise-=dt;if(P.rl>0){P.rl-=dt;if(P.rl<=0){const k=Math.min(MG()-P.ammo,P.res);P.ammo+=k;P.res-=k}}
 if(fireHeld||window.__afOn)trig();else held0=0;if(bst>0){if(P.ammo<=0||P.rl>0)bst=0;else if(P.cd<=0){bst--;fire()}}
 if(flash.visible&&P.cd<.06)flash.visible=false;upd2(dt);
 En.forEach(e=>eUpd(e,dt));matchT+=dt;stepT-=dt;if(curMode==2){zUpd(dt);if(!dead&&matchT>6&&En.every(e=>e.hp<=0))endGame(true)}if((curMode==1||curMode==2||curMode==4)&&(adT-=dt)<=0){adT=50;airdrop()}if(P.moving&&P.g&&stepT<=0){stepT=sp>7?.3:.42;TR.step(crouch)}
if(curMode==1){const al=En.filter(e=>e.hp>0).length;if(al==0){if(!waitW){waitW=true;waveT=3;if(wave>0){msg('تمت الموجة '+wave);P.hp=Math.min(100,P.hp+30);giveAmmo();gren=Math.min(5,gren+1)}}waveT-=dt;if(waveT<=0){wave++;waitW=false;EH=[80,100,130][selDiff]*(1+wave*.12);const n=Math.min(10,2+wave);for(let i=0;i<n;i++)spawn(En[i]);msg('الموجة '+wave)}}}
 if(P.hp<100&&!dead)P.hp=Math.min(100,P.hp+dt*1.5);
}
for(let i=parts.length;i--;){const q=parts[i];q.l-=dt;q.v.y-=q.gr*dt;q.m.position.addScaledVector(q.v,dt);if(q.sp&&q.m.position.y>.04){q.m.rotation.x+=q.sp*dt;q.m.rotation.z+=q.sp*.6*dt}if(q.m.position.y<.03){q.m.position.y=.03;q.v.multiplyScalar(.2)}q.m.scale.setScalar(Math.max(.05,Math.min(1,q.l*3)));if(q.l<=0){pRel(q.m);parts.splice(i,1)}}
for(let i=decals.length;i--;){const d=decals[i];d.l-=dt;if(d.m.material.transparent)d.m.material.opacity=Math.min(.8,d.l/5);if(d.l<=0){decFree(d.m);decals.splice(i,1)}}
smkUpd(dt);crUpd(dt);for(let i=gl.length;i--;){const g=gl[i],p=g.m.position;g.t-=dt;g.v.y-=14*dt;const ox=p.x,oz=p.z;p.addScaledVector(g.v,dt);if(p.y<.12){p.y=.12;g.v.y*=-.4;g.v.x*=.7;g.v.z*=.7}{const gh=TR.h(p.x,p.z)+.12;if(p.y<gh){p.y=gh;const gn=TR.nrm(p.x,p.z,TR.gv),dn=g.v.dot(gn);if(dn<0){g.v.addScaledVector(gn,-1.4*dn);g.v.multiplyScalar(.82)}}}if(!free(p.x,p.z,.1)&&p.y<4){p.x=ox;p.z=oz;g.v.x*=-.4;g.v.z*=-.4}if(g.t<=0){gex(g.k,p.clone());S.remove(g.m);GRP.push(g.m);gl.splice(i,1)}}
lootUpd(dt,t);barUpd();if(playing)pk.forEach(k=>{if(!k.a){k.tm-=dt;if(k.tm<=0){k.a=1;k.m.visible=true}return}k.m.rotation.y+=dt*2;k.m.position.y=TR.h(k.x,k.z)+.6+Math.sin(t/300+k.x)*.1;if(Math.hypot(P.x-k.x,P.z-k.z)<1.5){k.a=0;k.tm=25;k.m.visible=false;if(k.t){P.hp=Math.min(100,P.hp+40);feed('➕ صحة')}else{giveAmmo();gren=Math.min(5,gren+1)}beep(700,.1,.15)}});
if(snow){const a=snow.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i+1]-=dt*snow.userData.sp;a[i]+=snow.userData.sp>5?0:Math.sin(t/900+i)*dt*.4;if(a[i+1]<-10)a[i+1]+=30}snow.geometry.attributes.position.needsUpdate=true;snow.position.copy(cam.position)}
}
let _kl='',mmF=0;function KLs(t){if(t!==_kl){_kl=t;$('kl').textContent=t}}
function loop0(t){const rdt=Math.min((t-last)/1000,.1),ts=window.__ts||1;last=t;
if(paused){phys(0,t);acc=0;alpha=1}else{acc+=rdt;let n=0;while(acc>=FD&&n<5){phys(FD*ts,t);acc-=FD;n++}if(n>=5)acc=0;alpha=acc/FD}
const dt=paused?0:rdt*ts;occStep();cullT-=rdt;if(cullT<=0){cullT=.25;cullUpd()}
camShake*=.9;mlight.intensity*=.7;exl.intensity*=.85;if(!paused){fpsA++;fpsT+=dt}if(fpsT>.5){const fp=fpsA/fpsT;adaptRes(fp);$('fps').textContent=Math.round(fp)+' FPS • '+R.info.render.calls+' DC';$('pz').style.display=playing?'flex':'none';if(!playing){$('zn').style.display='none';$('zov').style.opacity=0}if(playing&&!paused&&GS.au!==0){fpsLow=fp<28?fpsLow+1:0;if(fpsLow>=6&&(GS.q|0)>0){GS.q=(GS.q|0)-1;GS.qc=GS.q;fpsLow=0;applySt();msg('خُفضت الجودة تلقائياً')}}fpsA=0;fpsT=0}diT-=dt;if(diT<=0)$('di').style.opacity=0;
gk*=.85;fv*=.85;swT=Math.max(0,swT-dt);const bb=Math.sin(bob)*.015;
leanV+=(((K.KeyE?1:0)-(K.KeyQ?1:0))-leanV)*.15;const rx=Math.cos(yaw),rz=-Math.sin(yaw),ia=(playing&&P.px!==undefined&&Math.abs(P.x-P.px)<2&&Math.abs(P.z-P.pz)<2&&Math.abs(P.y-P.py)<2)?alpha:1,ix=ia<1?P.px+(P.x-P.px)*ia:P.x,iy=ia<1?P.py+(P.y-P.py)*ia:P.y,iz=ia<1?P.pz+(P.z-P.pz)*ia:P.z,hx=ix+rx*leanV*.45,hz=iz+rz*leanV*.45,hy=iy+bb;if(tps){const ux=Math.sin(yaw)*Math.cos(pitch),uy=-Math.sin(pitch),uz=Math.cos(yaw)*Math.cos(pitch);v1.set(hx,hy,hz);v2.set(ux+rx*.25,uy+.15,uz+rz*.25).normalize();rc.set(v1,v2);rc.far=GS.dist;const hh=rc.intersectObjects(meshes)[0],dd=hh?Math.max(.4,hh.distance-.3):GS.dist;cam.position.copy(v1).addScaledVector(v2,dd)}else cam.position.set(hx,hy,hz);if(playing)cam.position.y=Math.max(cam.position.y,TR.h(cam.position.x,cam.position.z)+.35);if(playing)cam.rotation.set(pitch+(Math.random()-.5)*camShake*.05,yaw+(Math.random()-.5)*camShake*.05,-leanV*.2);else{cam.position.set(Math.sin(t/7000)*48,14,Math.cos(t/7000)*48);cam.lookAt(0,2,0)}sky.position.copy(cam.position);const menuOn=!playing&&$('menu').style.display!='none';pm.visible=tps&&playing||menuOn;gunG.visible=!tps&&playing;if(menuOn)showPm();else{lobL.intensity=0;pm.position.set(P.x,P.y-P.h,P.z);pm.rotation.y=yaw+Math.PI}animChar(pm,P.moving&&P.g?1:0,performance.now()/1000);pm.scale.y=Math.max(.65,P.h/1.7);for(let i=trs.length;i--;){const l=trs[i];l.life-=dt;l.material.opacity=Math.max(0,l.life*12);if(l.life<=0){trRel(l);trs.splice(i,1)}}
const zm=[1,1.8,3.2,4.8][ATT.sc|0],tf=ads?Math.max(6,W[wi].fov/zm):GS.fov;$('scp').style.display=(playing&&!paused&&ads&&(ATT.sc>=2||W[wi].fov<25))?'block':'none';if(Math.abs(cam.fov-tf)>.1){cam.fov+=(tf-cam.fov)*.2;cam.updateProjectionMatrix()}
gunG.position.set(ads?0:.22,(ads?-.14:-.2)+bb*.5+fv*.3-swT*.5,-.45+gk*3+(P.rl>0?.05:0));gunG.rotation.x=(P.rl>0?-.5:fv+swT*1.2)+Math.sin(t/1100)*.004*(ads?.3:1);{const sw=(ads?.15:1)*(P.moving&&P.g?1:.25);gunG.rotation.z=Math.sin(bob*.5)*.03*sw;gunG.rotation.y=Math.sin(bob*.25)*.015*sw;gunG.position.x+=Math.sin(bob*.5)*.008*sw}
$('hpf').style.width=Math.max(0,P.hp)+'%';hud2();{const as=P.rl>0?'<i style="font-style:normal;font-size:14px;color:#ffd166">'+T('تعبئة...')+'</i>':'<b>'+P.ammo+'</b><s>/'+P.res+'</s>',h='<div class="aw">'+W[wi].n+'<small>'+['AUTO','SEMI','x3'][mdOf(inv[cur])]+'</small></div><div class="an">'+as+'</div><div class="ag">'+['💣','☁️','⚡'][GT]+' '+gren+'</div>';if(h!==lastAm){lastAm=h;$('am').innerHTML=h}}KLs(curMode==1?(T('الموجة ')+wave+' • '+T('إسقاطات ')+kills+' • '+fmt(matchT)):curMode==2?('👥 '+(En.filter(e=>e.hp>0).length+1)+' • '+T('إسقاطات ')+kills+' • '+fmt(matchT)):curMode==4?('🏟 '+T('إسقاطات ')+kills+' • 💀 '+deaths+' • '+fmt(matchT)):curMode==3?(T('ميدان تدريب')+' • '+kills+' • '+fmt(matchT)):(T('الإسقاطات ')+kills+' / 20 • '+fmt(matchT)));
msT-=dt;$('ms').style.opacity=Math.max(0,Math.min(1,msT*2));hmT-=dt;$('hm').style.opacity=Math.max(0,hmT*5);flT-=dt;$('fl').style.opacity=Math.max(0,flT*1.5);
for(const e of En){if(e.hp>0&&e.sn===SN&&e.cx!==undefined&&alpha<1&&Math.abs(e.cx-e.ox)<3&&Math.abs(e.cz-e.oz)<3)e.g.position.set(e.ox+(e.cx-e.ox)*alpha,e.g.position.y,e.oz+(e.cz-e.oz)*alpha)}
ptsUpd();SU.tm.value=t/1000;SU.sd.value.copy(sun.position).normalize();SU.cl.value=(GS.q|0)>=2?1:0;WU.tm.value=t/1000;vgUpd();
if(++mmF&1){mm.clearRect(0,0,110,110);mm.drawImage(base,0,0);
En.forEach(e=>{if(e.hp<=0)return;mm.fillStyle=e.st=='attack'?'#ff4757':'#ffa502';mm.beginPath();mm.arc((e.x+75)*.733,(e.z+75)*.733,3,0,7);mm.fill()});
loot.forEach(L=>{mm.fillStyle=L.it?(L.it.ty=='p'?'#ff7aff':'#ffffff88'):'#ffd166';mm.fillRect((L.x+75)*.733-1.5,(L.z+75)*.733-1.5,3,3)});En.forEach(e=>{if(e.hp>0&&e.ty==2){mm.strokeStyle='#ff7a1a';mm.beginPath();mm.arc((e.x+75)*.733,(e.z+75)*.733,5,0,6.3);mm.stroke()}});crates.forEach(c=>{mm.fillStyle='#f33';mm.fillRect((c.x+75)*.733-2,(c.z+75)*.733-2,4,4)});if(zone&&curMode==2){mm.strokeStyle='#4af';mm.lineWidth=2;mm.beginPath();mm.arc((zone.cx+75)*.733,(zone.cz+75)*.733,zone.r*.733,0,6.3);mm.stroke();mm.lineWidth=1}mm.save();mm.translate((P.x+75)*.733,(P.z+75)*.733);mm.rotate(-yaw);mm.fillStyle='#4cc9f0';mm.beginPath();mm.moveTo(0,-6);mm.lineTo(4,4);mm.lineTo(-4,4);mm.fill();mm.restore()}
R.render(S,cam)}
requestAnimationFrame(loop);
Object.assign(EN,{"ابدأ اللعب": "Start Game", "اختر الخريطة": "Choose map", "نمط اللعب": "Game mode", "الصعوبة": "Difficulty", "العب مرة أخرى": "Play again", "القائمة": "Menu", "انتهت الجولة": "Round over", "🏆 فزت!": "🏆 You won!", "الإعدادات": "Settings", "حساسية TPP (شخص ثالث)": "TPP sensitivity", "حساسية FPP (شخص أول)": "FPP sensitivity", "حساسية التصويب (ADS)": "ADS sensitivity", "زاوية الرؤية FOV": "Field of view", "مسافة كاميرا TPS": "TPS camera distance", "لون الدم": "Blood color", "لون نقطة التصويب": "Crosshair color", "نمط نقطة التصويب": "Crosshair style", "لون الإصابة": "Hit color", "لون الضرر": "Damage color", "القائمة الرئيسية": "Main menu", "رجوع": "Back", "⏸ إيقاف مؤقت": "⏸ Paused", "متابعة": "Resume", "أدر جهازك إلى الوضع الأفقي": "Rotate your device to landscape", "نقطة التصويب": "Crosshair", "الحساسية": "Sensitivity", "الرسومات": "Graphics", "التأثيرات": "Effects", "تخطيط الأزرار": "Button layout", "جودة الرسومات": "Graphics quality", "🕹️ تعديل أماكن الأزرار": "🕹️ Edit button layout", "اسحب أزرار اللمس إلى المكان المناسب ثم احفظ.": "Drag the touch buttons then save.", "حفظ": "Save", "إعادة تعيين": "Reset", "إلغاء": "Cancel", "BATTLE • LOOT • SURVIVE": "BATTLE • LOOT • SURVIVE", "المعبد الفرعوني": "Pharaoh Temple", "المدينة (غروب)": "City (Sunset)", "الجبل الثلجي": "Snow Mountain", "الميناء": "Port", "نزال (20 إسقاط)": "Deathmatch (20 kills)", "بقاء (موجات)": "Survival (waves)", "باتل رويال": "Battle Royale", "ميدان تدريب": "Training Range", "سهل": "Easy", "متوسط": "Medium", "صعب": "Hard", "✓ محدد": "✓ Selected", "أهرامات ومعابد": "Pyramids & temples", "شوارع المدينة وقت الغروب": "City streets at sunset", "جبال وثلوج": "Mountains & snow", "ميناء وحاويات": "Port & containers", "اقضِ على 20 عدواً قبل أن يقضوا عليك": "Eliminate 20 enemies first", "موجات لا تنتهي مع زعيم كل 5 موجات": "Endless waves, a boss every 5", "ناجٍ أخير مع منطقة تضيق وحقائب إسقاط": "Last one standing, shrinking zone, airdrops", "أهداف متحركة بدون خطر لتجربة كل الأسلحة": "Moving targets, no danger, try every weapon", "أعداء أضعف": "Weaker enemies", "توازن": "Balanced", "أعداء أقوى": "Tougher enemies", "الجودة: ": "Quality: ", "منخفضة": "Low", "متوسطة": "Medium", "عالية": "High", "فائقة": "Ultra", "تشغيل": "On", "إيقاف": "Off", "جودة تلقائية: ": "Auto quality: ", "الموسيقى: ": "Music: ", "تصويب تلقائي: ": "Aim assist: ", "تعبئة...": "Reloading...", "📦 غنائم قريبة": "📦 Nearby loot", "🔄 استبدال ": "🔄 Swap ", "✋ التقاط ": "✋ Pick up ", "التقاط": "Pick up", "اقترب أكثر": "Get closer", "الموجة ": "Wave ", "إسقاطات ": "Kills ", "الإسقاطات ": "Kills ", "الإسقاطات: ": "Kills: ", " — الموجة ": " — Wave ", " — الوقت ": " — Time ", "الدقة ": "Accuracy ", "ضربات رأس ": "Headshots ", "خبرة": "XP", "مستوى ": "Level ", "أفضل إسقاطات: ": "Best kills: ", "أعلى موجة: ": "Top wave: ", "المنطقة تضيق: ": "Zone closing: ", "تضيق خلال: ": "Closes in: ", "أحياء: ": "Alive: ", "مهام اليوم (+100 🪙)": "Daily missions (+100 🪙)", "المهام": "Missions", "اقتل {t} عدواً في مباراة": "Kill {t} enemies in a match", "{t} ضربات رأس في مباراة": "{t} headshots in a match", "دقة {t}% أو أكثر": "{t}% accuracy or more", "اصمد {t} ثانية": "Survive {t} seconds", "فز بمباراة": "Win a match", "المتجر": "Shop", "الزي": "Outfit", "تلوين السلاح": "Weapon skin", "تجهيز": "Equip", "عناصر شكلية فقط بدون أي ميزة قتالية.": "Cosmetic only, no combat advantage.", "أفضل النتائج": "Best scores", "أزرق": "Blue", "أحمر": "Red", "أسود": "Black", "وردي": "Pink", "ذهبي": "Gold", "أصلي": "Default", "نيون": "Neon", "ناري": "Fire", "كاتم صوت": "Suppressor", "مقبض أمامي": "Foregrip", "مخزن ممتد": "Extended mag", "منظار 2x": "2x scope", "منظار 4x": "4x scope", "منظار 6x": "6x scope", "⚠️ المنطقة تضيق!": "⚠️ Zone is closing!", "📦 حقيبة إسقاط!": "📦 Airdrop!", "🪂 اهبط!": "🪂 Land!", "🪂 هبطت!": "🪂 Landed!", "👹 زعيم!": "👹 Boss!", "ضربة رأس!": "Headshot!", "إسقاط": "Kill", "💣 قنبلة": "💣 Frag", "☁️ دخانية": "☁️ Smoke", "⚡ صادمة": "⚡ Stun", "خُفضت الجودة تلقائياً": "Quality lowered automatically", "تم حفظ التخطيط": "Layout saved", "عملات غير كافية": "Not enough coins", "نمط واحد فقط": "Only one mode", "الصحة كافية": "Health is enough", "لا أدوات علاج": "No healing items", "الحقيبة ممتلئة": "Bag is full", "لديك حقيبة أفضل": "You have a better bag", "لديك أفضل": "You have better", "❓ شرح سريع": "❓ Quick guide", "🕹️ الحركة: العصا اليسرى (أو WASD)": "🕹️ Move: left stick (or WASD)", "👆 النظر: اسحب على يمين الشاشة": "👆 Look: drag on the right side", "🔥 نار • 🎯 تصويب • 🔄 تعبئة • 💣 قنبلة": "🔥 Fire • 🎯 Aim • 🔄 Reload • 💣 Grenade", "✋ الالتقاط: الزر الأخضر قرب السلاح (F)": "✋ Pick up: green button near a weapon (F)", "🎒 الحقيبة (I) • 💊 علاج سريع (H)": "🎒 Bag (I) • 💊 Quick heal (H)", "نمط: تبديل الآلي/نصف الآلي/رشقة (B)": "Fire mode: auto/semi/burst (B)", "⚙️ الإعدادات: الحساسية ونقطة التصويب وتخطيط الأزرار": "⚙️ Settings: sensitivity, crosshair, layout", "إغلاق": "Close"});
function trAll(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const pr=n.parentNode;if(!pr||/SCRIPT|STYLE/.test(pr.tagName))continue;const o=n._o||(n._o=n.nodeValue),k=o.trim();if(!k)continue;const tr=LGN?EN[k]:null,v=tr?o.replace(k,tr):o;if(n.nodeValue!==v)n.nodeValue=v}document.documentElement.lang=LGN?'en':'ar';document.documentElement.dir=LGN?'ltr':'rtl'}
var lastH2='';const MI=['🩹','🧰','⛑️','🥤','💊','💉'];
function hud2(){const el=$('hud2');if(!el)return;if(!playing&&document.body.classList.contains('ed')){const sm='<div class="row2"><div class="mds"><div class="md">💣<b>3</b></div></div><div class="ws on"><em>1</em><b>M416</b><span>30/90 <small>AUTO</small></span></div><div class="ws"><em>2</em><b>AKM</b><span>30/60 <small>SEMI</small></span></div><div class="mds"></div></div><div class="hb"><u style="width:100%"></u><span>100</span></div>';if(lastH2!==sm){lastH2=sm;el.innerHTML=sm}el.style.display='flex';return}if(!playing){if(el.style.display!=='none')el.style.display='none';return}
const sl=inv.map((x,i)=>'<div class="ws'+(i==cur?' on':'')+'" data-s="'+i+'"><em>'+(i+1)+'</em><b>'+(x?W[x.t].n:'—')+'</b><span>'+(x?(i==cur?(P.rl>0?T('تعبئة...'):P.ammo+'/'+P.res):x.a+'/'+AM[W[x.t].am])+' <small>'+['AUTO','SEMI','x3'][mdOf(x)]+'</small>':'')+'</span></div>').join('');
const md=MED.map((m,i)=>MD[i]?'<div class="md" data-m="'+i+'">'+MI[i]+'<b>'+MD[i]+'</b></div>':'').join(''),gr='<div class="md" data-g="1">'+['💣','☁️','⚡'][GT]+'<b>'+gren+'</b></div>',hp=Math.max(0,Math.ceil(P.hp));
const h='<div class="row2"><div class="mds">'+gr+'</div>'+sl+'<div class="mds">'+md+'</div></div><div class="hb"><u class="'+(hp<30?'lo':'')+'" style="width:'+Math.min(100,hp)+'%"></u><span>'+(hst?'💊 '+hst.t.toFixed(1)+'s':hp)+'</span></div>';
if(h!==lastH2){lastH2=h;el.innerHTML=h}if(el.style.display!=='flex')el.style.display='flex'}
$('hud2').addEventListener('pointerdown',e=>{const t=e.target.closest('[data-s],[data-m],[data-g]');if(!t)return;e.preventDefault();if(t.dataset.s!=null){const si=+t.dataset.s;sw(si);if(cur==si)reload()}else if(t.dataset.m!=null)useMed(+t.dataset.m);else throwG()});
function rstIn(){joyId=null;lookId=null;jv={x:0,y:0};ads=false;fireHeld=false;held0=0;bst=0;for(const k in K)K[k]=0;$('jb').style.display='none';$('jk').style.transform=''}addEventListener('blur',()=>{rstIn()});
applySt();setTimeout(()=>{const l=$('ld');if(l){l.style.opacity=0;setTimeout(()=>l.remove(),600)}},400);
;(function(){try{
let wl=null;const lock=async()=>{try{if('wakeLock'in navigator&&!wl&&!document.hidden){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){}};
addEventListener('pointerdown',lock,{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)lock()});
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>e.preventDefault()));
let lt=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lt<300)e.preventDefault();lt=n},{passive:false});
const cv=document.getElementById('c');if(cv){cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>location.reload())}
addEventListener('unhandledrejection',e=>{e.preventDefault()});
}catch(e){}})();
;(function(){try{
GS.au=0;
const el=id=>document.getElementById(id),K2='ice3hud2',IDS=['kc','kf','hud2'];let cur2={},selId='kc',drag2=null;
const ld=()=>{try{return JSON.parse(localStorage.getItem(K2)||'{}')}catch(e){return{}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
try{Object.assign(EN,{'إسقاطاتك':'KILLS'})}catch(e){}
function ap(id,v){const e=el(id);if(!e)return;if(!v){e.style.left=e.style.top=e.style.right='';e.style.removeProperty('--ks');e.style.transformOrigin='';if(id=='hud2'){e.style.bottom='';e.style.transform=''}return}
e.style.setProperty('--ks',v[2]||1);e.style.transformOrigin='top left';e.style.right='auto';if(id=='hud2'){e.style.bottom='auto';e.style.transform='scale(var(--ks,1))'}e.style.left=v[0]*innerWidth+'px';e.style.top=v[1]*innerHeight+'px'}
const applyAll=()=>{const o=Object.assign({},ld(),cur2);IDS.forEach(id=>ap(id,o[id]))};
const base=id=>{const t=el(id),r=t.getBoundingClientRect(),v=cur2[id]||ld()[id]||[r.left/innerWidth,r.top/innerHeight,1];cur2[id]=v;return v};
const K3='ice3hud3';let cur3={};
const ld3=()=>{try{return JSON.parse(localStorage.getItem(K3)||'{}')}catch(e){return{}}};
const isK=id=>IDS.includes(id);
const getS=id=>isK(id)?((cur2[id]||ld()[id]||[0,0,1])[2]||1):((id in cur3?cur3[id]:ld3()[id])||1);
const ap3=()=>{const o=Object.assign({},ld3(),cur3);document.querySelectorAll('.btn').forEach(b=>{if(o[b.id])b.style.setProperty('--ks',o[b.id]);else b.style.removeProperty('--ks')})};
const lbl=()=>{const l=el('ezl');if(l)l.textContent=Math.round(getS(selId)*100)+'%'};
function sel(id){selId=id;IDS.forEach(i=>el(i)&&el(i).classList.toggle('sel',i===id));document.querySelectorAll('.btn').forEach(b=>b.classList.toggle('sel',b.id===id));lbl()}
addEventListener('pointerdown',e=>{if(!document.body.classList.contains('ed'))return;const b=e.target.closest('.btn');if(b)sel(b.id)},true);
addEventListener('pointerdown',e=>{if(!document.body.classList.contains('ed'))return;const t=e.target.closest('#kc,#kf,#hud2');if(!t)return;e.stopPropagation();e.preventDefault();sel(t.id);const r=t.getBoundingClientRect();ap(t.id,base(t.id));drag2={id:t.id,dx:e.clientX-r.left,dy:e.clientY-r.top};try{t.setPointerCapture(e.pointerId)}catch(_){}},true);
addEventListener('pointermove',e=>{if(!drag2)return;const t=el(drag2.id),r=t.getBoundingClientRect(),v=cur2[drag2.id];v[0]=Math.max(0,Math.min(innerWidth-r.width,e.clientX-drag2.dx))/innerWidth;v[1]=Math.max(0,Math.min(innerHeight-r.height,e.clientY-drag2.dy))/innerHeight;ap(drag2.id,v)});
addEventListener('pointerup',()=>{drag2=null});
function scl(d){const id=selId;if(!el(id))return;if(isK(id)){const t=el(id),v=base(id);v[2]=Math.max(.5,Math.min(2.5,Math.round(((v[2]||1)+d)*10)/10));ap(id,v);const r=t.getBoundingClientRect();if(r.right>innerWidth)v[0]=Math.max(0,(innerWidth-r.width)/innerWidth);if(r.bottom>innerHeight)v[1]=Math.max(0,(innerHeight-r.height)/innerHeight);ap(id,v)}else{const n=Math.max(.5,Math.min(2.5,Math.round((getS(id)+d)*10)/10));cur3[id]=n;el(id).style.setProperty('--ks',n)}lbl()}
el('ezm').onclick=()=>scl(-.1);el('ezp').onclick=()=>scl(.1);
el('ebs').addEventListener('click',()=>{try{localStorage.setItem(K2,JSON.stringify(Object.assign(ld(),cur2)));localStorage.setItem(K3,JSON.stringify(Object.assign(ld3(),cur3)))}catch(e){}cur2={};cur3={}});
el('ebr').addEventListener('click',()=>{try{localStorage.removeItem(K2);localStorage.removeItem(K3)}catch(e){}cur2={};cur3={};applyAll();ap3()});
el('ebc').addEventListener('click',()=>{cur2={};cur3={};applyAll();ap3()});
addEventListener('resize',applyAll);applyAll();ap3();
/* sample entry while editing */
new MutationObserver(()=>{const on=document.body.classList.contains('ed'),f=el('kf');if(on){sel('kc');if(f&&!f.querySelector('.sample'))f.insertAdjacentHTML('beforeend','<div class="ke me sample">'+N(me(),1)+'<small>AK-47</small><i>›</i>'+HS+N('Ryu')+'</div><div class="ke bot sample">'+N('Kai')+'<small>SMG</small><i>›</i>'+N('Nova')+'</div>')}else if(f){f.querySelectorAll('.sample').forEach(x=>x.remove())}}).observe(document.body,{attributes:true,attributeFilter:['class']});
/* names + feed (text only, synced with saved player name) */
const NMS=['Ryu','Kai','Sora','Akira','Hana','Rei','Yuki','Taro','Mika','Zed','Nova','Kuro','Hiro','Ren','Aoi','Riku','Nami','Saya','Kenji','Mio','Zero','Blaze','Frost','Viper','Ghost','Falcon','Rex','Luna','Orion','Shadow','Storm','Nitro','Echo','Raven','سيف','ليث','فهد','ياسر','نور','جود'];
const me=()=>{let n='';try{n=localStorage.getItem('ice3name')||''}catch(e){}n=n.trim();return n||(LGN?'You':'أنت')};
const rn=ex=>{const m=me().toLowerCase(),used=new Set(En.filter(x=>x.hp>0).map(x=>x._nm));let n,t=0;do{n=NMS[Math.random()*NMS.length|0]}while(t++<20&&(n.toLowerCase()===m||n===ex||used.has(n)));return n};
const nm=e=>e._nm||(e._nm=rn());
const N=(t,m)=>'<span class="n'+(m?' me':'')+'">'+esc(t)+'</span>';
const HS='<em class="hs">HS</em>';
function ent(cls,html){const f=el('kf');if(!f)return;const d=document.createElement('div');d.className='ke '+cls;d.innerHTML=html;f.appendChild(d);while(f.children.length>5)f.firstChild.remove();setTimeout(()=>d.remove(),4500)}
const _ok=onKill;onKill=function(e,h){const r=_ok.apply(this,arguments);try{ent('me',N(me(),1)+'<small>'+esc(W[wi].n)+'</small><i>›</i>'+(h?HS:'')+N(nm(e)));const k=el('kc');k.classList.remove('bump');void k.offsetWidth;k.classList.add('bump')}catch(_){}return r};
function dth(){let b=null,bd=1e9;for(const e of En){if(e.hp<=0)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<bd){bd=d;b=e}}ent('dd',N(b?nm(b):(LGN?'Enemy':'عدو'))+'<i>›</i>'+N(me(),1))}
/* live ambient feed: other fighters eliminating each other when many enemies are alive */
let at=3;setInterval(()=>{try{if(!playing||paused||dead||curMode==3)return;const al=En.filter(e=>e.hp>0);if(al.length<4)return;at-=.5;if(at>0)return;at=Math.max(1.8,7-al.length*.35)*(.7+Math.random()*.6);const kn=nm(al[Math.random()*al.length|0]),vn=rn(kn);ent('bot',N(kn)+'<small>'+esc(W[Math.random()*W.length|0].n)+'</small><i>›</i>'+N(vn))}catch(_){}},500);
const _rp=respawnP;respawnP=function(){try{dth()}catch(_){}return _rp.apply(this,arguments)};
const _eg=endGame;endGame=function(w){try{if(!w&&!dead&&playing&&P.hp<=0)dth()}catch(_){}return _eg.apply(this,arguments)};
/* counter sync */
let lk=-1,lp=null,ln='';setInterval(()=>{try{const p=!!playing;if(p!==lp){lp=p;document.body.classList.toggle('pl',p)}if(kills!==lk){lk=kills;el('kcn').textContent=kills}const mn=me();if(mn!==ln){ln=mn;el('kcl').textContent=mn}}catch(_){}},150);
}catch(e){try{console.warn('ICE3 v10',e)}catch(_){}}})();

;(function(){try{
const $$=id=>document.getElementById(id);
if(GS.af===undefined)GS.af=1;
try{Object.assign(EN,{'إطلاق تلقائي: ':'Auto-fire: '})}catch(e){}
const tf=document.createElement('button');tf.className='go';tf.id='taf';tf.style.cssText='margin:6px 4px;padding:8px 14px;font-size:14px';
const ta=$$('taa');ta.parentNode.insertBefore(tf,ta.nextSibling);
const updAF=()=>{tf.textContent=T('إطلاق تلقائي: ')+(GS.af?T('تشغيل'):T('إيقاف'))};
tf.onclick=()=>{GS.af=GS.af?0:1;applySt()};
const _as=applySt;applySt=function(){const r=_as.apply(this,arguments);try{updAF()}catch(_){}return r};
applySt();
const RC=new THREE.Raycaster(),V=new THREE.Vector3(),V2=new THREE.Vector3(),SP=new THREE.Sphere(),BX=new THREE.Box3(),xh=$$('xh');let tk=0;
function aimed(){V.set(0,0,-1).applyQuaternion(cam.quaternion).normalize();RC.set(cam.position,V);RC.far=120;const hw=RC.intersectObjects(meshes)[0],wd=hw?hw.distance:120;
for(const e of En){if(e.hp<=0||(e.g&&e.g.visible===false))continue;const s=e.sc||1;
SP.set(new THREE.Vector3(e.x,1.78*s,e.z),.32*s+.12);let p=RC.ray.intersectSphere(SP,V2);if(p&&p.distanceTo(cam.position)<wd)return true;
BX.set(new THREE.Vector3(e.x-.4*s,0,e.z-.4*s),new THREE.Vector3(e.x+.4*s,1.55*s,e.z+.4*s));p=RC.ray.intersectBox(BX,V2);if(p&&p.distanceTo(cam.position)<wd)return true}return false}
setInterval(()=>{let on=false;try{if(GS.af&&playing&&!paused&&!dead&&P.rl<=0)on=aimed();const m=mdOf(inv[cur])|0;tk++;window.__afOn=on&&(m===0||tk%2===0)}catch(e){window.__afOn=false}
if(xh)xh.classList.toggle('lock',on)},33);
}catch(e){try{console.warn('ICE3 autofire',e)}catch(_){}}})();
;(function(){try{
const $$=id=>document.getElementById(id),L=(a,e)=>LGN?e:a,vib=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
const WK={};let LR=null;
const me3=()=>{let n='';try{n=localStorage.getItem('ice3name')||''}catch(e){}return n.trim()||L('أنت','You')};
/* weapon feel: recoil punch, hit/kill haptics + sound, kill flash */
const _f1=fire1;fire1=function(ex){const a=P.ammo,h0=ms_h,r=_f1.apply(this,arguments);if(!ex&&P.ammo<a){camShake=Math.max(camShake,.16);if(ms_h>h0)vib(12)}return r};
const kf=document.createElement('div');kf.id='kfl';document.body.appendChild(kf);
const lh=document.createElement('div');lh.id='lhv';document.body.appendChild(lh);
const _ok=onKill;onKill=function(e,h){const r=_ok.apply(this,arguments);try{if(kills===1)for(const k in WK)delete WK[k];const n=W[wi].n;WK[n]=(WK[n]||0)+1;vib(h?35:22);beep(h?1600:1250,.07,.18);kf.classList.remove('on');void kf.offsetWidth;kf.classList.add('on')}catch(_){}return r};
setInterval(()=>{try{document.body.classList.toggle('lh',!!playing&&!paused&&P.hp>0&&P.hp<30)}catch(e){}},300);
/* results screen: stats, personal best, level-up reward, share */
const _fm=finishMatch;finishMatch=function(win){let p0,lv0,pb,acc,hd,k,t;try{p0=prof();lv0=lvlOf(p0.xp);pb=p0.bk;acc=ms_s>=1?Math.round(ms_h/ms_s*100):0;hd=ms_hd;k=kills;t=matchT}catch(e){}
let h=_fm.apply(this,arguments);try{const p=prof(),gain=lvlOf(p.xp)-lv0;if(gain>0){p.coins+=50*gain;saveProf(p)}
const bw=Object.entries(WK).sort((a,b)=>b[1]-a[1])[0],rec=k>pb&&k>0&&curMode!=3;
LR={n:me3(),k,acc,hd,t:fmt(t),bw:bw?bw[0]:'—',win,lv:lvlOf(p.xp)};
const c=(l,v)=>'<b class="rc"><small>'+l+'</small>'+v+'</b>';
h+='<div class="rs">'+c(L('الدقة','Accuracy'),acc+'%')+c(L('ضربات رأس','Headshots'),hd)+c(L('أفضل سلاح','Best weapon'),bw?bw[0]+' ×'+bw[1]:'—')+c(L('المستوى','Level'),lvlOf(p.xp))+'</div>'+(rec?'<div class="rb">🏆 '+L('رقم قياسي جديد!','New personal best!')+'</div>':'')+(gain>0?'<div class="rb">⬆ '+L('ترقية! +','Level up! +')+50*gain+' 🪙</div>':'')+'<button class="go" id="shr" style="margin:8px;padding:8px 22px;font-size:14px">📤 '+L('مشاركة النتيجة','Share result')+'</button>'}catch(e){}return h};
document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#shr')||!LR)return;try{const c=document.createElement('canvas');c.width=800;c.height=420;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,800,420);g.addColorStop(0,'#0b1a28');g.addColorStop(1,'#2a1205');x.fillStyle=g;x.fillRect(0,0,800,420);x.strokeStyle='#00e5ff';x.lineWidth=4;x.strokeRect(12,12,776,396);
x.fillStyle='#00e5ff';x.font='900 56px Cairo,system-ui';x.fillText('VOXEL VANGUARD',40,92);x.fillStyle='#ffb36b';x.font='700 22px Cairo,system-ui';x.fillText('BATTLE • LOOT • SURVIVE',40,128);x.fillStyle='#fff';x.font='800 42px Cairo,system-ui';x.fillText(LR.n,40,200);x.fillStyle=LR.win?'#2ecc71':'#e74c3c';x.font='800 28px Cairo,system-ui';x.fillText(LR.win?'VICTORY':'MATCH OVER',40,240);
x.fillStyle='#fff';x.font='700 30px Cairo,system-ui';[['Kills',LR.k],['Accuracy',LR.acc+'%'],['Headshots',LR.hd],['Time',LR.t],['Best weapon',LR.bw],['Level',LR.lv]].forEach((r,i)=>{x.fillText(r[0]+': '+r[1],40+(i%2)*380,295+Math.floor(i/2)*38)});
c.toBlob(async b=>{try{const f=new File([b],'ice3.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Voxel Vanguard'});else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='ice3-result.png';a.click()}}catch(_){}})}catch(_){}});
/* button size presets */
try{Object.assign(EN,{'حجم الأزرار: ':'Button size: ','صغير':'Small','كبير':'Large'})}catch(e){}
const tb=document.createElement('button');tb.className='go';tb.id='tbs';tb.style.cssText='margin:6px 4px;padding:8px 14px;font-size:14px';const tf=$$('taf')||$$('taa');tf.parentNode.insertBefore(tb,tf.nextSibling);
const updBS=()=>{const i=GS.bs===undefined?1:GS.bs|0;document.documentElement.style.setProperty('--bs',[.8,1,1.25][i]);tb.textContent=T('حجم الأزرار: ')+T(['صغير','متوسط','كبير'][i])};
tb.onclick=()=>{GS.bs=((GS.bs===undefined?1:GS.bs|0)+1)%3;applySt()};
const _as=applySt;applySt=function(){const r=_as.apply(this,arguments);try{updBS()}catch(_){}return r};applySt();
}catch(e){try{console.warn('ICE3 v14',e)}catch(_){}}})();
;(function(){try{
const $$=id=>document.getElementById(id);
if(GS.atm===undefined)GS.atm=0;if(GS.lh===undefined)GS.lh=0;
try{Object.assign(EN,{'الأجواء: ':'Atmosphere: ','افتراضي':'Default','ضباب':'Fog','ليل':'Night','غروب':'Sunset','اليد اليسرى: ':'Left-hand: ','أخضر':'Green','بنفسجي':'Purple','أبيض':'White','برتقالي':'Orange','ملكي':'Royal','جليدي':'Icy','سام':'Toxic','ماسي':'Diamond'})}catch(e){}
/* ---- shop: more outfits, weapon skins, weapons ---- */
OF.push({n:'أخضر',c:0x2f7d4f,p:250,h:'#2f7d4f'},{n:'بنفسجي',c:0x7a3fb5,p:350,h:'#7a3fb5'},{n:'أبيض',c:0xe8edf2,p:300,h:'#e8edf2'},{n:'برتقالي',c:0xe8761a,p:400,h:'#e8761a'},{n:'ملكي',c:0x14307a,p:500,h:'#14307a'});
SK.push({n:'جليدي',c:0x9fe8ff,p:500,h:'#9fe8ff'},{n:'بنفسجي',c:0xb388ff,p:600,h:'#b388ff'},{n:'سام',c:0x39ff14,p:700,h:'#39ff14'},{n:'وردي',c:0xff4fd8,p:800,h:'#ff4fd8'},{n:'ماسي',c:0x6ef3ff,p:1200,h:'#6ef3ff'});
const cp=(i,a,b)=>GP[i].map((p,k)=>{p=p.slice();if(k==0&&a!=null)p[6]=a;if(k==1&&b!=null)p[6]=b;return p});
W.push({n:'SCAR-L',at:'5.56',mag:30,rate:.09,b:26,h:66,sp:.010,fov:52,pk:30,rl:1.9,rec:.011,mz:-.85,am:0,fm:[0,1,2]},{n:'VECTOR',at:'9mm',mag:33,rate:.055,b:16,h:33,sp:.015,fov:60,pk:50,rl:1.6,rec:.007,mz:-.55,am:3,fm:[0,1]},{n:'SLR',at:'7.62',mag:10,rate:.24,b:48,h:118,sp:.003,fov:36,pk:20,rl:2.2,rec:.026,mz:-1,am:1,fm:[1]},{n:'DESERT-E',at:'.45',mag:8,rate:.26,b:38,h:95,sp:.008,fov:62,pk:21,rl:1.6,rec:.024,mz:-.35,am:4,fm:[1]});
GP.push(cp(0,0x6b5b3a,0x8a7a52),cp(3,0x2a2a35,0x4a4a66),cp(10,0x4a3a22,0x6a5230),cp(7,0xb0b0b8,0xd8d8e0));
/* ---- atmosphere presets ---- */
let EA=null;const _env=env;
function atm(){hemi.intensity=.6;const m=GS.atm|0;if(!m)return;
if(m==1){S.fog.color.lerp(new THREE.Color(0xb8c2cc),.7);S.fog.near=6;S.fog.far=Math.min(S.fog.far,55);sun.intensity*=.7}
else if(m==2){SU.a.value.set(0x0a1230);SU.b.value.set(0x02050f);S.fog.color.set(0x070d1c);S.fog.near=15;S.fog.far=Math.min(S.fog.far,85);sun.color.set(0x6f8cff);sun.intensity=.45;hemi.color.set(0x4a5a99);hemi.groundColor.set(0x101830);hemi.intensity=.35}
else{SU.a.value.set(0xff8a3d);SU.b.value.set(0x5a3b7a);S.fog.color.set(0xd98a5a);sun.color.set(0xffa860);sun.intensity=1.4;hemi.color.set(0xffc9a0);hemi.groundColor.set(0x6a3b30)}}
env=function(){EA=[].slice.call(arguments);_env.apply(this,arguments);atm()};
/* ---- slow-mo on the winning kill ---- */
let sl=0;const _eg=endGame;endGame=function(w){if(w&&!dead&&playing&&!paused&&!sl){sl=1;window.__ts=.22;document.body.classList.add('slow');setTimeout(()=>{window.__ts=1;document.body.classList.remove('slow');sl=0;_eg(w)},1100);return}return _eg.apply(this,arguments)};
/* ---- left-hand mode ---- */
function mirror(){window.__lh=!!GS.lh;if(!GS.lh)return;document.querySelectorAll('.btn').forEach(b=>{if(b.style.left)return;const cs=getComputedStyle(b);if(cs.left==='auto'&&/px$/.test(cs.right)){b.style.left=cs.right;b.style.right='auto'}else if(/px$/.test(cs.left)&&cs.right==='auto'){b.style.right=cs.left;b.style.left='auto'}})}
const _ah=applyHud;applyHud=function(){_ah.apply(this,arguments);mirror()};addEventListener('resize',()=>setTimeout(mirror,0));
/* ---- settings buttons ---- */
const mk=(id,fn)=>{const b=document.createElement('button');b.className='go';b.id=id;b.style.cssText='margin:6px 4px;padding:8px 14px;font-size:14px';b.onclick=fn;return b};
const ta=mk('tatm',()=>{GS.atm=((GS.atm|0)+1)%4;applySt();if(EA){_env.apply(null,EA);atm()}}),tl=mk('tlh',()=>{GS.lh=GS.lh?0:1;applySt();applyHud()});
const an=$$('tbs')||$$('taa');an.parentNode.insertBefore(ta,an.nextSibling);ta.parentNode.insertBefore(tl,ta.nextSibling);
const upd=()=>{ta.textContent=T('الأجواء: ')+T(['افتراضي','ضباب','ليل','غروب'][GS.atm|0]);tl.textContent=T('اليد اليسرى: ')+(GS.lh?T('تشغيل'):T('إيقاف'));window.__lh=!!GS.lh};
const _as=applySt;applySt=function(){const r=_as.apply(this,arguments);try{upd()}catch(_){}return r};applySt();applyHud();
}catch(e){try{console.warn('ICE3 v15',e)}catch(_){}}})();
