
/* ===== ICE3 v17: sprint + weapon inspect + weapon skins shop + fusion + character tint ===== */
(function(){
var $q=function(id){return document.getElementById(id)};
function safe(f){try{return f()}catch(e){try{showErr('V17: '+(e&&e.message))}catch(_){}}}

/* ---------- new base weapon: SCAR-L (needed for the Joker skin) ---------- */
safe(function(){
  if(W.length===12){
    W.push({n:'SCAR-L',at:'5.56',mag:30,rate:.09,b:25,h:66,sp:.0095,fov:52,pk:30,rl:1.9,rec:.011,mz:-.82,am:0,fm:[0,1,2]});
    GP.push([[.07,.1,.52,0,0,0,0x6b5d45],[.065,.075,.3,0,.01,-.4,0x7a6b50],[.026,.026,.24,0,.015,-.66,0x14171b],[.05,.17,.07,0,-.13,.03,0x1b1f25],[.06,.09,.24,0,-.01,.36,0x6b5d45],[.074,.018,.5,0,.052,0,0xc77dff]]);
    LC.push(0x9b6bff);
  }
});

/* ---------- colour helpers ---------- */
var rgb=function(c){return[c>>16&255,c>>8&255,c&255]};
var toI=function(r,g,b){var f=function(v){return Math.max(0,Math.min(255,v|0))};return(f(r)<<16)|(f(g)<<8)|f(b)};
var mixc=function(a,b,t){var A=rgb(a),B=rgb(b);return toI(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t)};
var shade=function(c,f){var A=rgb(c);return toI(A[0]*f,A[1]*f,A[2]*f)};
var css=function(c,a){var A=rgb(c);return'rgba('+A[0]+','+A[1]+','+A[2]+','+(a==null?1:a)+')'};
var hex=function(n){return'#'+('000000'+(n>>>0).toString(16)).slice(-6)};

/* ---------- tiers (upgrade levels, PUBG style) ---------- */
var TIER=[{n:'عادي',c:'#9aa7b4'},{n:'نادر',c:'#46d17a'},{n:'ملحمي',c:'#4aa3ff'},{n:'أسطوري',c:'#c06bff'},{n:'خرافي',c:'#ffb020'}];
var MAXL=5,FUSE_COST=300,WELCOME=500;

/* ---------- weapon skins ---------- */
var BASE=[
 {id:'m416_cls',t:0, n:'M416 الكلاسيكي',en:'Classic',free:1,base:150,a:0x39424d,b:0x4a5563,g:0x4cc9f0,fx:'none'},
 {id:'m416_ice',t:0, n:'M416 الجليد',en:'Glacier',free:1,base:250,a:0x8fe3ff,b:0xe9f9ff,g:0x2ec8ff,fx:'ice'},
 {id:'scar_jk', t:12,n:'SCAR-L الجوكر',en:'Joker',free:1,base:250,a:0x7b2fd0,b:0x19c25a,g:0xd2ff3a,fx:'joker'},
 {id:'m416_blood',t:0,n:'M416 دم التنين',en:'Blood Dragon',price:450,a:0x9e1020,b:0x1a1a1f,g:0xff3a2a,fx:'fire'},
 {id:'m416_aur',t:0, n:'M416 الشفق',en:'Aurora',price:1100,a:0x19f2c8,b:0xa24dff,g:0xff4fb0,fx:'neon'},
 {id:'akm_pha', t:1, n:'AKM الفرعون',en:'Pharaoh',price:600,a:0xd9a520,b:0x7a4b10,g:0xffe27a,fx:'gold'},
 {id:'akm_drg', t:1, n:'AKM التنين اليشمي',en:'Jade Dragon',price:850,a:0x1f9a5a,b:0xd9b44a,g:0x7dffb0,fx:'fire'},
 {id:'kar_wav', t:5, n:'Kar98k الأمواج',en:'Tidal',price:700,a:0x1c6fd1,b:0x7fe0ff,g:0x4fd8ff,fx:'ice'},
 {id:'awm_roy', t:2, n:'AWM الملكي',en:'Royal',price:1200,a:0x5a2ab0,b:0xf0c24a,g:0xffd86b,fx:'gold'},
 {id:'ump_cyb', t:4, n:'UMP45 سايبر',en:'Cyber',price:500,a:0xff3fa4,b:0x1a2a4a,g:0x37f0ff,fx:'neon'},
 {id:'uzi_tox', t:3, n:'UZI السام',en:'Toxic',price:400,a:0x7ad01f,b:0x20242b,g:0xc8ff3a,fx:'toxic'},
 {id:'m249_mag',t:8, n:'M249 الحمم',en:'Magma',price:800,a:0xe2481a,b:0x2a1a14,g:0xffb020,fx:'fire'},
 {id:'dbs_thn', t:11,n:'DBS الرعد',en:'Thunder',price:650,a:0xf2d21a,b:0x2255cc,g:0xfff27a,fx:'spark'},
 {id:'mk14_emr',t:10,n:'MK14 الزمرد',en:'Emerald',price:700,a:0x16b86a,b:0x0e3a2a,g:0x62ffb4,fx:'gold'}
];

/* ---------- persistent state ---------- */
var KEY='ice3ws1';
var defSt=function(){return{own:{m416_cls:1,m416_ice:1,scar_jk:1},sel:'m416_ice',fused:[],gift:0}};
var ST;try{ST=Object.assign(defSt(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){ST=defSt()}
var saveST=function(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
var all=function(){return BASE.concat(ST.fused||[])};
var byId=function(id){return all().filter(function(s){return s.id==id})[0]};
var lv=function(id){return ST.own[id]|0};
var curSkin=function(){var s=byId(ST.sel);return(s&&lv(s.id))?s:BASE[0]};
var worth=function(sk){return sk.price||sk.base||300};
var upCost=function(sk){return Math.round(worth(sk)*.4*lv(sk.id)/10)*10};
var tier=function(l){return TIER[Math.max(1,Math.min(MAXL,l))-1]};
var fxList=function(sk){return(sk.fxs&&sk.fxs.length?sk.fxs:[sk.fx||'none'])};

/* ---------- coins ---------- */
var coins=function(){return prof().coins};
function spend(n){var p=prof();if(p.coins<n){toast({k:'عملات غير كافية',t:'تحتاج 🪙 '+n,s:'رصيدك 🪙 '+p.coins,c:'#ff5d5d',ic:'🪙'});return false}p.coins-=n;saveProf(p);safe(renderPf);return true}

/* ---------- seeded random (stable particle layout per skin) ---------- */
function rng(str){var h=1779033703^str.length;for(var i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}var s=h>>>0;return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- shared part colouring + level decorations ---------- */
function partCol(i,o,sk){var R=rgb(o),av=(R[0]+R[1]+R[2])/3;if(av<30)return mixc(o,sk.a,.3);return shade(i%2?sk.b:sk.a,.9+.1*(((i*37)%5)/4))}
function decor(sk,l){
  var P=GP[sk.t],p0=P[0],o=[],topY=p0[4]+p0[1]/2,mz=W[sk.t].mz;
  o.push([.02,.012,p0[2]*.8,0,topY+.006,p0[5],sk.g,'strip']);
  if(l>=2)o.push([.05,.05,.03,0,.015,mz+.04,sk.g,'muz']);
  if(l>=3){o.push([.006,p0[1]*.5,p0[2]*.6,p0[0]/2+.004,p0[4],p0[5],sk.g,'plate']);o.push([.006,p0[1]*.5,p0[2]*.6,-p0[0]/2-.004,p0[4],p0[5],sk.g,'plate'])}
  if(l>=4){o.push([.03,.01,p0[2]*.7,0,p0[4]-p0[1]/2-.005,p0[5],sk.g,'under']);var pl=P[P.length-1];o.push([.02,.012,pl[2]*.7,0,pl[4]+pl[1]/2+.006,pl[5],sk.g,'strip'])}
  if(l>=5)o.push([.04,.04,.04,0,topY+.035,p0[5]-p0[2]*.25,mixc(sk.g,0xffffff,.55),'gem']);
  return o}

/* ---------- 2D side-view renderer (used for every thumbnail, no WebGL needed) ---------- */
var THC={};
function fx2d(g,sk,l,w,h,R){
  var fxs=fxList(sk),n=4+l*3;
  for(var i=0;i<n;i++){
    var f=fxs[i%fxs.length],x=R()*w,y=R()*h,s=3+R()*5,c=[sk.a,sk.g,sk.b][i%3];
    g.save();g.translate(x,y);g.rotate(R()*6.28);g.globalAlpha=.55+R()*.4;g.fillStyle=g.strokeStyle=css(mixc(c,0xffffff,.25),1);
    if(f=='ice'){g.beginPath();for(var k=0;k<4;k++){g.moveTo(0,0);g.lineTo(0,-s*1.6);g.rotate(Math.PI/2)}g.lineWidth=1.4;g.stroke()}
    else if(f=='joker'){g.fillRect(-s*.7,-s,s*1.4,s*2);g.fillStyle='#fff';g.fillRect(-s*.3,-s*.5,s*.6,s)}
    else if(f=='fire'){g.beginPath();g.moveTo(0,-s*1.5);g.quadraticCurveTo(s,0,0,s);g.quadraticCurveTo(-s,0,0,-s*1.5);g.fill()}
    else if(f=='gold'){g.beginPath();g.moveTo(0,-s*1.4);g.lineTo(s*.5,0);g.lineTo(0,s*1.4);g.lineTo(-s*.5,0);g.closePath();g.fill()}
    else if(f=='neon'){g.lineWidth=1.6;g.beginPath();g.arc(0,0,s,0,6.3);g.stroke()}
    else if(f=='toxic'){g.beginPath();g.arc(0,0,s*.8,0,6.3);g.fill();g.globalAlpha=.9;g.fillStyle='#fff';g.fillRect(-1,-s*.4,2,2)}
    else if(f=='spark'){g.lineWidth=2;g.beginPath();g.moveTo(-s,-s*1.4);g.lineTo(s*.2,-s*.2);g.lineTo(-s*.2,s*.2);g.lineTo(s,s*1.4);g.stroke()}
    else{g.beginPath();g.arc(0,0,s*.5,0,6.3);g.fill()}
    g.restore()}}
function thumb(sk,l,w,h){
  l=Math.max(1,Math.min(MAXL,l||1));w=w||320;h=h||130;
  var key=sk.id+':'+l+':'+w+':'+h;if(THC[key])return THC[key];
  var cv=document.createElement('canvas');cv.width=w;cv.height=h;var g=cv.getContext('2d');
  if(!g)return'';
  var P=GP[sk.t],z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;
  P.forEach(function(p){z0=Math.min(z0,p[5]-p[2]/2);z1=Math.max(z1,p[5]+p[2]/2);y0=Math.min(y0,p[4]-p[1]/2);y1=Math.max(y1,p[4]+p[1]/2)});
  var sc=Math.min(w*.84/(z1-z0),h*.62/(y1-y0)),zc=(z0+z1)/2,yc=(y0+y1)/2;
  var X=function(z){return w/2-(z-zc)*sc},Y=function(y){return h/2-(y-yc)*sc};
  var R=rng(sk.id+l);
  var gl=g.createRadialGradient(w/2,h/2,2,w/2,h/2,w*.5);gl.addColorStop(0,css(sk.g,.32+.06*l));gl.addColorStop(1,css(sk.g,0));g.fillStyle=gl;g.fillRect(0,0,w,h);
  fx2d(g,sk,l,w,h,R);
  P.forEach(function(p,i){
    var col=partCol(i,p[6],sk),x=X(p[5]+p[2]/2),y=Y(p[4]+p[1]/2),ww=p[2]*sc,hh=Math.max(2,p[1]*sc);
    var gr=g.createLinearGradient(0,y,0,y+hh);gr.addColorStop(0,css(mixc(col,0xffffff,.35)));gr.addColorStop(.45,css(col));gr.addColorStop(1,css(shade(col,.55)));
    g.fillStyle=gr;g.fillRect(x,y,ww,hh);g.strokeStyle='rgba(0,0,0,.65)';g.lineWidth=1.2;g.strokeRect(x,y,ww,hh)});
  g.globalCompositeOperation='lighter';
  decor(sk,l).forEach(function(d){
    var x=X(d[5]+d[2]/2),y=Y(d[4]+d[1]/2),ww=d[2]*sc,hh=Math.max(2,d[1]*sc);
    if(d[7]=='gem'){g.fillStyle=css(d[6]);g.beginPath();g.moveTo(x+ww/2,y-hh*.2);g.lineTo(x+ww,y+hh/2);g.lineTo(x+ww/2,y+hh*1.2);g.lineTo(x,y+hh/2);g.closePath();g.fill()}
    else if(d[7]=='muz'){var mg=g.createRadialGradient(x+ww/2,y+hh/2,1,x+ww/2,y+hh/2,hh*.9);mg.addColorStop(0,css(d[6],1));mg.addColorStop(1,css(d[6],0));g.fillStyle=mg;g.fillRect(x-hh,y-hh*.4,ww+hh*2,hh*1.8)}
    else{g.fillStyle=css(d[6],d[7]=='plate'?.55:.9);g.fillRect(x,y,ww,hh)}});
  g.globalCompositeOperation='source-over';
  return THC[key]=cv.toDataURL()}

/* ---------- 3D gun (shared by in-game gun + preview) ---------- */
function paintGun3D(grp,n,sk,l){
  for(var i=0;i<n&&i<grp.children.length;i++){
    var m=grp.children[i];if(!m.material||!m.material.color)continue;
    m.material.color.setHex(partCol(i,m.material.color.getHex(),sk));m.material.metalness=.7;m.material.roughness=.28;
    if(i%2===0&&l>=2){m.material.emissive.setHex(sk.g);m.material.emissiveIntensity=.07*l}}
  decor(sk,l).forEach(function(d){
    var geo=d[7]=='gem'?new THREE.OctahedronGeometry(.032):new THREE.BoxGeometry(d[0],d[1],d[2]);
    var mt=new THREE.MeshBasicMaterial({color:d[6]});if(d[7]=='plate'){mt.transparent=true;mt.opacity=.75}
    var m=new THREE.Mesh(geo,mt);m.position.set(d[3],d[4],d[5]);grp.add(m)})}

/* in-game: recolour the equipped gun when it matches the selected skin's weapon */
safe(function(){
  var _bg=buildGun;
  window.buildGun=function(t){
    _bg(t);
    safe(function(){
      var sk=curSkin(),match=sk&&sk.t===t&&sk.id!=='m416_cls';
      if(match)paintGun3D(gm,GP[t].length,sk,lv(sk.id)||1);
      flash.material.color.setHex(match?sk.g:0xffdd55)})}
  /* start with the chosen weapon */
  var _ri=resetInv;
  window.resetInv=function(){
    _ri();SPR.on=false;SPR.st=100;document.body.classList.remove('spr');
    safe(function(){
      var sk=curSkin(),t=sk.t;
      if(t!==0){inv[0]={t:t,a:W[t].mag};AM[W[t].am]=Math.max(AM[W[t].am]|0,90);equip(0)}})}
});

/* ---------- particle aura / preview fx (3D) ---------- */
function mkFx(sk,l,count,R,H){
  var grp=new THREE.Group(),fxs=fxList(sk),items=[];
  for(var i=0;i<count;i++){
    var f=fxs[i%fxs.length],geo;
    if(f=='ice')geo=new THREE.OctahedronGeometry(.035);
    else if(f=='joker')geo=new THREE.PlaneGeometry(.07,.1);
    else if(f=='fire')geo=new THREE.ConeGeometry(.03,.1,5);
    else if(f=='gold')geo=new THREE.OctahedronGeometry(.026);
    else if(f=='neon')geo=new THREE.TorusGeometry(.04,.008,6,12);
    else if(f=='toxic')geo=new THREE.SphereGeometry(.03,8,6);
    else if(f=='spark')geo=new THREE.BoxGeometry(.012,.11,.012);
    else geo=new THREE.SphereGeometry(.02,6,5);
    var col=[sk.a,sk.g,sk.b][i%3];
    var m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:mixc(col,0xffffff,.2),transparent:true,opacity:.88,side:THREE.DoubleSide,depthWrite:false}));
    m.userData={a:Math.random()*6.28,r:R*(.7+Math.random()*.6),y:Math.random()*H,sp:.3+Math.random()*.6,ph:Math.random()*6.28,f:f};
    grp.add(m);items.push(m)}
  return{group:grp,update:function(t){
    items.forEach(function(m){var u=m.userData,a=u.a+t*u.sp;
      var y=u.f=='fire'?((t*u.sp*.45+u.ph)%1)*H:u.y+Math.sin(t*1.5+u.ph)*.08*H;
      m.position.set(Math.cos(a)*u.r,y,Math.sin(a)*u.r);m.rotation.x+=.03;m.rotation.y+=.04})}}}
function disposeTree(o){
  while(o.children.length){var c=o.children[0];o.remove(c);if(c.children&&c.children.length)disposeTree(c);if(c.geometry)c.geometry.dispose();if(c.material)c.material.dispose()}}

/* ---------- toast (PUBG-like upgraded weapon banner) ---------- */
var toastT;
function toast(o){
  var e=$q('wsToast');if(!e)return;
  e.style.setProperty('--tc',o.c||'#4aa3ff');
  e.innerHTML=(o.img?'<img src="'+o.img+'">':'<i>'+(o.ic||'🔔')+'</i>')+'<div><small>'+(o.k||'')+'</small><b>'+o.t+'</b><span>'+(o.s||'')+'</span></div>';
  e.classList.remove('on');void e.offsetWidth;e.classList.add('on');
  clearTimeout(toastT);toastT=setTimeout(function(){e.classList.remove('on')},3800);
  safe(function(){beep(880,.08,.12);setTimeout(function(){beep(1320,.14,.12)},90)})}
function upToast(sk,head){var l=lv(sk.id),T=tier(l);toast({k:head,t:sk.n,s:'⭐ المستوى '+l+' • '+T.n,c:T.c,img:thumb(sk,l,200,90)})}

/* ---------- lobby card ---------- */
function updCard(){
  var sk=curSkin(),l=lv(sk.id)||1,T=tier(l),c=$q('wsCard');if(!c)return;
  c.style.setProperty('--wt',T.c);c.style.setProperty('--wg',T.c+'66');c.style.setProperty('--wa',css(sk.a,.55));
  $q('wcImg').src=thumb(sk,l,300,120);$q('wcN').textContent=sk.n;$q('wcL').textContent='LV.'+l+' • '+T.n}

/* ---------- character tint ---------- */
var DEFC=null,aura=null,auraKey='';
function tintChar(){
  safe(function(){
    var u=pm.userData;
    if(!DEFC)DEFC={sc:u.scM.color.getHex(),hr:u.hm.color.getHex(),hg:u.hm.emissive.getHex(),hgi:u.hm.emissiveIntensity,ac:u.acc.material.color.getHex(),hb:u.hb.material.color.getHex()};
    var sk=curSkin(),l=lv(sk.id)||1,none=sk.id==='m416_cls';
    if(none){
      u.scM.color.setHex(DEFC.sc);u.hm.color.setHex(DEFC.hr);u.hm.emissive.setHex(DEFC.hg);u.hm.emissiveIntensity=DEFC.hgi;u.acc.material.color.setHex(DEFC.ac);u.hb.material.color.setHex(DEFC.hb);
      if(u.body.material.emissive){u.body.material.emissive.setHex(0);u.body.material.emissiveIntensity=0}
      try{lobL.color.setHex(0xffffff)}catch(e){}}
    else{
      u.scM.color.setHex(sk.b);u.hm.color.setHex(sk.a);u.hm.emissive.setHex(sk.g);u.hm.emissiveIntensity=.45+.14*l;
      u.acc.material.color.setHex(shade(sk.a,.4));u.hb.material.color.setHex(sk.g);
      if(u.body.material.emissive){u.body.material.emissive.setHex(sk.g);u.body.material.emissiveIntensity=.04+.03*l}
      try{lobL.color.setHex(sk.g)}catch(e){}}
    var k=sk.id+':'+l;
    if(k!==auraKey){
      auraKey=k;
      if(aura){pm.remove(aura.group);disposeTree(aura.group);aura=null}
      if(!none){
        var fx=mkFx(sk,l,6+l*3,.75,2.1),grp=new THREE.Group(),rm=function(r,o){var m=new THREE.Mesh(new THREE.RingGeometry(r,r+.06,40),new THREE.MeshBasicMaterial({color:sk.g,transparent:true,opacity:o,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04;return m};
        grp.add(rm(.55,.55));if(l>=3)grp.add(rm(.8,.35));if(l>=5)grp.add(rm(1.05,.22));grp.add(fx.group);
        pm.add(grp);aura={group:grp,fx:fx}}}})}

/* ---------- 3D preview modal ---------- */
var PV={r:null,ok:true,run:0,sk:null,l:1,ry:.6,drag:null,t0:0,last:0,fx:null,gunW:null};
function pvBuild(){
  if(!PV.ok||!PV.r)return;
  disposeTree(PV.root);
  var sk=PV.sk,l=PV.l,P=GP[sk.t],g=new THREE.Group(),z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;
  P.forEach(function(p){
    var m=new THREE.Mesh(new THREE.BoxGeometry(p[0],p[1],p[2]),new THREE.MeshStandardMaterial({color:p[6],roughness:.45,metalness:.35}));
    m.position.set(p[3],p[4],p[5]);g.add(m);
    z0=Math.min(z0,p[5]-p[2]/2);z1=Math.max(z1,p[5]+p[2]/2);y0=Math.min(y0,p[4]-p[1]/2);y1=Math.max(y1,p[4]+p[1]/2)});
  paintGun3D(g,P.length,sk,l);
  g.position.set(-0,-(y0+y1)/2,-(z0+z1)/2);
  var wrap=new THREE.Group();wrap.add(g);wrap.scale.setScalar(1.55/(z1-z0));
  PV.gunW=wrap;PV.root.add(wrap);
  PV.fx=mkFx(sk,l,10+l*5,.95,1.0);PV.fx.group.position.y=-.45;PV.root.add(PV.fx.group);
  var T=tier(l);PV.ring.material.color.set(T.c);PV.pt.color.setHex(sk.g)}
function pvInit(){
  if(PV.r||!PV.ok)return;
  try{
    var cv=$q('pvC');PV.r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});PV.r.setPixelRatio(Math.min(devicePixelRatio,2));
    PV.s=new THREE.Scene();PV.cam=new THREE.PerspectiveCamera(32,1.6,.1,20);PV.cam.position.set(0,.2,3);PV.cam.lookAt(0,0,0);
    PV.s.add(new THREE.HemisphereLight(0xffffff,0x334455,.9));
    var d1=new THREE.DirectionalLight(0xffffff,1.3);d1.position.set(2,3,3);PV.s.add(d1);
    var d2=new THREE.DirectionalLight(0x88aaff,.7);d2.position.set(-3,1,-2);PV.s.add(d2);
    PV.pt=new THREE.PointLight(0xffffff,1.2,7);PV.pt.position.set(0,.5,1.2);PV.s.add(PV.pt);
    PV.ring=new THREE.Mesh(new THREE.RingGeometry(.8,.88,56),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.65,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
    PV.ring.rotation.x=-Math.PI/2;PV.ring.position.y=-.5;PV.s.add(PV.ring);
    PV.root=new THREE.Group();PV.s.add(PV.root);
    cv.addEventListener('pointerdown',function(e){PV.drag={x:e.clientX,ry:PV.ry};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
    cv.addEventListener('pointermove',function(e){if(PV.drag)PV.ry=PV.drag.ry+(e.clientX-PV.drag.x)*.012});
    var up=function(){PV.drag=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)
  }catch(e){PV.ok=false;PV.r=null}}
function pvLoop(t){
  if(!PV.run)return;requestAnimationFrame(pvLoop);
  try{
    var cv=$q('pvC'),w=cv.clientWidth,h=cv.clientHeight;
    if(w&&h&&(cv.width!==(w*PV.r.getPixelRatio()|0)||cv.height!==(h*PV.r.getPixelRatio()|0))){PV.r.setSize(w,h,false);PV.cam.aspect=w/h;PV.cam.updateProjectionMatrix()}
    var dt=Math.min((t-PV.last)/1000,.05);PV.last=t;if(!PV.drag)PV.ry+=dt*.7;
    PV.root.rotation.y=PV.ry;PV.root.rotation.x=.12;PV.ring.rotation.z=t/1500;
    if(PV.fx)PV.fx.update((t-PV.t0)/1000);
    PV.r.render(PV.s,PV.cam)}
  catch(e){PV.ok=false;PV.run=0;pvFallback()}}
function pvFallback(){$q('pvC').style.display='none';var f=$q('pvF');f.style.display='block';f.src=thumb(PV.sk,PV.l,640,260)}

function openPrev(id,l0){
  var sk=byId(id);if(!sk)return;
  PV.sk=sk;PV.l=Math.max(1,Math.min(MAXL,l0||lv(id)||1));
  $q('wsPrev').classList.add('on');
  pvInit();
  if(PV.ok&&PV.r){$q('pvC').style.display='block';$q('pvF').style.display='none';pvBuild();PV.t0=performance.now();PV.last=PV.t0;if(!PV.run){PV.run=1;requestAnimationFrame(pvLoop)}}
  else pvFallback();
  pvPanel()}
function pvPanel(){
  var sk=PV.sk,l=PV.l,own=lv(sk.id),T=tier(l),box=document.querySelector('#wsPrev .pvBox'),W0=W[sk.t];
  box.style.setProperty('--tc',T.c);box.style.setProperty('--tg',T.c+'66');box.style.setProperty('--pa',css(sk.a,.5));box.style.setProperty('--pg',css(sk.g,.28));
  $q('pvN').textContent=sk.n;$q('pvE').textContent=(W0.n+' • '+sk.en).toUpperCase();
  $q('pvT').textContent=own?('⭐ مستواك الحالي: '+own+' • '+tier(own).n):'🔒 غير مملوك';
  $q('pvLv').innerHTML=TIER.map(function(t,i){return'<b data-a="lv:'+(i+1)+'" class="'+(i+1==l?'on':'')+'" style="--c:'+t.c+'">'+(i+1>own?'🔒':'')+'Lv'+(i+1)+'</b>'}).join('');
  var st=[['ضرر الجسم',W0.b,130],['ضرر الرأس',W0.h,270],['المخزن',W0.mag,75],['المعدل',Math.round(10/W0.rate)/10,16]];
  $q('pvS').innerHTML=st.map(function(r){return'<div class="st"><span>'+r[0]+'</span><i><u style="width:'+Math.min(100,r[1]/r[2]*100)+'%"></u></i><s>'+r[1]+'</s></div>'}).join('')+'<div class="st" style="color:#9fb3c8;font-size:10px">المظهر فقط يتغيّر مع المستوى • الإحصائيات ثابتة</div>';
  var b='';
  if(!own)b='<u data-a="buy:'+sk.id+'">🪙 شراء '+(sk.price||0)+'</u>';
  else{b=ST.sel==sk.id?'<u class="off">✓ مجهّز</u>':'<u class="g" data-a="eq:'+sk.id+'">تجهيز</u>';if(own<MAXL)b+='<u data-a="up:'+sk.id+'">⬆ ترقية 🪙 '+upCost(sk)+'</u>'}
  $q('pvB').innerHTML=b}
function closePrev(){PV.run=0;$q('wsPrev').classList.remove('on')}

/* ---------- shop ---------- */
var TAB='shop',FZ={a:null,b:null},NEWID=null;
function cardHTML(sk){
  var own=lv(sk.id),l=own||1,T=tier(l),sel=ST.sel==sk.id&&own;
  var pips=[1,2,3,4,5].map(function(i){return'<i class="'+(i<=own?'on':'')+'" style="'+(i<=own?'background:'+tier(i).c+';color:'+tier(i).c:'')+'"></i>'}).join('');
  var ac;
  if(!own)ac='<u data-a="buy:'+sk.id+'">🪙 '+sk.price+'</u>';
  else{ac=sel?'<u class="off">✓ مجهّز</u>':'<u class="g" data-a="eq:'+sk.id+'">تجهيز</u>';if(own<MAXL)ac+='<u data-a="up:'+sk.id+'">⬆ 🪙 '+upCost(sk)+'</u>'}
  return'<div class="wc'+(own&&l>=4?' hi':'')+(NEWID==sk.id?' new':'')+'" style="--tc:'+T.c+';--tg:'+T.c+'55;--bg2:linear-gradient(155deg,'+css(sk.a,.6)+','+css(sk.b,.18)+' 45%,#0a121c 80%)">'+
   '<div class="ti">'+(own?'LV.'+l+' '+T.n:'🔒 '+T.n)+'</div>'+(sk.fused?'<div class="fu">🧬 مدموج</div>':'')+
   '<img data-a="pv:'+sk.id+'" src="'+thumb(sk,l)+'"><b>'+sk.n+'</b><small>'+W[sk.t].n+' • '+sk.en+'</small><div class="pips">'+pips+'</div><div class="ac">'+ac+'</div></div>'}
function fuseSkin(A,B){
  var fx=[];fxList(A).concat(fxList(B)).forEach(function(x){if(x&&x!='none'&&fx.indexOf(x)<0)fx.push(x)});if(!fx.length)fx=['neon'];fx=fx.slice(0,3);
  return{id:'f_'+A.id+'_'+B.id,t:A.t,n:W[A.t].n+' '+A.en+' × '+B.en,en:A.en+' × '+B.en,base:Math.round((worth(A)+worth(B))/2),a:A.a,b:B.a,g:mixc(A.g,B.g,.5),fx:fx[0],fxs:fx,fused:1,parents:[A.id,B.id]}}
function renderShop(){
  var body=$q('wsBody');if(!body)return;
  $q('wsCo').textContent='🪙 '+coins();
  document.querySelectorAll('#wsShop .wsT b').forEach(function(b){b.classList.toggle('on',b.dataset.tab==TAB)});
  body.classList.toggle('fz',TAB=='fuse');
  if(TAB=='shop'){
    var L=all().slice().sort(function(a,b){return(lv(b.id)?1:0)-(lv(a.id)?1:0)||worth(a)-worth(b)});
    var unowned=L.filter(function(s){return!lv(s.id)}),owned=L.filter(function(s){return lv(s.id)});
    body.innerHTML=unowned.concat(owned).map(cardHTML).join('')}
  else if(TAB=='mine'){
    var M=all().filter(function(s){return lv(s.id)});
    body.innerHTML=M.map(cardHTML).join('')||'<p style="grid-column:1/-1;text-align:center;color:#9fb3c8">لا تملك أسلحة بعد</p>'}
  else{
    var owned2=all().filter(function(s){return lv(s.id)});
    var slot=function(sk,lbl){
      if(!sk)return'<div class="fzs">'+lbl+'<br><span class="fzp">＋</span></div>';
      var l=lv(sk.id),T=tier(l);
      return'<div class="fzs f" data-a="clr:'+lbl+'" style="--tc:'+T.c+';--bg2:linear-gradient(155deg,'+css(sk.a,.6)+',#0a121c 80%)"><img src="'+thumb(sk,l,240,100)+'"><b style="font-size:12px">'+sk.n+'</b><small style="color:'+T.c+'">LV.'+l+'</small></div>'};
    var A=FZ.a&&byId(FZ.a),B=FZ.b&&byId(FZ.b),res='',go='',note='اختر سلاحين من مخزنك. السلاح الناتج يأخذ جسم الأول وألوان وتأثيرات الاثنين، ويكون مستواه أعلى بمستوى.';
    if(A&&B&&A.id!==B.id){
      var F=fuseSkin(A,B),exists=!!byId(F.id),nl=Math.min(MAXL,Math.max(lv(A.id),lv(B.id))+1);
      res='<div class="fzp">➜</div>'+'<div class="fzs f" style="--tc:'+tier(nl).c+';--bg2:linear-gradient(155deg,'+css(F.a,.6)+','+css(F.b,.5)+' 55%,#0a121c 90%)"><img src="'+thumb(F,nl,240,100)+'"><b style="font-size:12px">'+F.n+'</b><small style="color:'+tier(nl).c+'">🧬 LV.'+nl+'</small></div>';
      go=exists?'<u class="off">هذا الدمج موجود بالفعل</u>':'<u data-a="fuse:go">🧬 دمج 🪙 '+FUSE_COST+'</u>'}
    else if(A&&B)note='اختر سلاحين مختلفين';
    body.innerHTML='<div class="fzr">'+slot(A,'a')+'<div class="fzp">＋</div>'+slot(B,'b')+res+'</div><div class="fzn">'+note+'</div><div class="fzg">'+go+'</div><div class="fzl">'+
      owned2.map(function(s){var l=lv(s.id),T=tier(l);return'<div class="fzc'+((FZ.a==s.id||FZ.b==s.id)?' on':'')+'" data-a="pick:'+s.id+'" style="--tc:'+T.c+';--bg2:linear-gradient(155deg,'+css(s.a,.55)+',#0a121c 85%)"><img src="'+thumb(s,l,200,84)+'">'+s.en+'<br><small style="color:'+T.c+'">LV.'+l+'</small></div>'}).join('')+'</div>'}
}
function openShop(tab){TAB=tab||'shop';$q('wsShop').classList.add('on');renderShop()}
function closeShop(){$q('wsShop').classList.remove('on')}

/* ---------- actions ---------- */
function afterChange(){updCard();tintChar();renderShop();if($q('wsPrev').classList.contains('on')){pvPanel()}saveST()}
function doBuy(id){
  var sk=byId(id);if(!sk||lv(id))return;
  if(!spend(sk.price))return;
  ST.own[id]=1;ST.sel=id;NEWID=id;saveST();upToast(sk,'⚔ سلاح مطوّر جديد!');afterChange()}
function doEquip(id){
  var sk=byId(id);if(!sk||!lv(id))return;
  ST.sel=id;saveST();upToast(sk,'✓ تم تجهيز السلاح');afterChange()}
function doUp(id){
  var sk=byId(id),l=lv(id);if(!sk||!l||l>=MAXL)return;
  if(!spend(upCost(sk)))return;
  ST.own[id]=l+1;NEWID=id;saveST();upToast(sk,'⬆ تمت ترقية السلاح');afterChange()}
function doFuse(){
  var A=byId(FZ.a),B=byId(FZ.b);if(!A||!B||A.id===B.id)return;
  var F=fuseSkin(A,B);if(byId(F.id)){return}
  if(!spend(FUSE_COST))return;
  ST.fused.push(F);ST.own[F.id]=Math.min(MAXL,Math.max(lv(A.id),lv(B.id))+1);ST.sel=F.id;NEWID=F.id;FZ={a:null,b:null};saveST();upToast(F,'🧬 تم دمج السلاح!');afterChange();TAB='mine';renderShop()}

/* ---------- DOM ---------- */
function build(){
  var d=document.createElement('div');
  d.innerHTML=
   '<div id="wsToast"></div>'+
   '<div id="wsShop"><div class="wsP"><div class="wsH"><button class="wsX" id="wsXs">✕</button><h3>🔫 متجر الأسلحة</h3><div class="wsT"><b data-tab="shop">المتجر</b><b data-tab="mine">مخزني</b><b data-tab="fuse">🧬 الدمج</b></div><div class="co" id="wsCo"></div></div><div id="wsBody"></div></div></div>'+
   '<div id="wsPrev"><div class="pvBox"><button class="pvX" id="pvX">✕</button><div class="pvL"><canvas id="pvC"></canvas><img id="pvF"><em>اسحب لتدوير السلاح</em></div><div class="pvR"><h3 id="pvN"></h3><small id="pvE"></small><div id="pvT"></div><div id="pvLv"></div><div id="pvS"></div><div id="pvB"></div></div></div></div>'+
   '<div id="spl"></div><div class="btn sb" id="bsp"><span>🏃</span></div><div class="btn sb" id="bin">🔍</div>';
  while(d.firstChild)document.body.appendChild(d.firstChild);
  var card=document.createElement('div');card.id='wsCard';
  card.innerHTML='<div class="wk">⚔ السلاح المجهّز</div><img id="wcImg" alt=""><div id="wcN"></div><div id="wcL"></div><div class="wb"><button class="wsb hot" id="wcShop">🛒 المتجر</button><button class="wsb" id="wcPrev">👁 معاينة</button></div>';
  $q('menu').appendChild(card);

  card.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.id=='wcPrev'){openPrev(curSkin().id);return}if(b&&b.id=='wcShop'){openShop('shop');return}openShop('mine')});
  $q('wsXs').onclick=closeShop;$q('pvX').onclick=closePrev;
  $q('wsShop').addEventListener('click',function(e){
    if(e.target.id=='wsShop'){closeShop();return}
    var tb=e.target.closest('[data-tab]');if(tb){TAB=tb.dataset.tab;renderShop();return}
    var u=e.target.closest('[data-a]');if(!u)return;
    var p=u.dataset.a.split(':'),a=p[0],k=p[1];
    if(a=='buy')doBuy(k);else if(a=='eq')doEquip(k);else if(a=='up')doUp(k);else if(a=='pv')openPrev(k,lv(k)||1);
    else if(a=='pick'){if(FZ.a==k)FZ.a=null;else if(FZ.b==k)FZ.b=null;else if(!FZ.a)FZ.a=k;else if(!FZ.b)FZ.b=k;else FZ.b=k;renderShop()}
    else if(a=='clr'){FZ[k]=null;renderShop()}
    else if(a=='fuse')doFuse()});
  $q('wsPrev').addEventListener('click',function(e){
    if(e.target.id=='wsPrev'){closePrev();return}
    var u=e.target.closest('[data-a]');if(!u)return;
    var p=u.dataset.a.split(':'),a=p[0],k=p[1];
    if(a=='lv'){PV.l=+k;if(PV.ok&&PV.r)pvBuild();else pvFallback();pvPanel()}
    else if(a=='buy')doBuy(k);else if(a=='eq')doEquip(k);else if(a=='up')doUp(k)});
}

/* ---------- sprint (hold-free toggle with stamina) + weapon inspect ---------- */
var SPR={on:false,st:100},bspEl,binEl,insT=0;
window.SPRM=function(dt,l,blocked){
  var moving=l>.1,run=SPR.on&&moving&&SPR.st>0&&!blocked;
  if(run){SPR.idle=0;SPR.st=Math.max(0,SPR.st-14*dt);if(SPR.st<=0){SPR.on=false;try{msg('😮‍💨 نفد النفس')}catch(e){}}}
  else{
    /* tapping the button while standing still arms it; it only switches off after 2s without moving */
    if(SPR.on&&!moving){SPR.idle=(SPR.idle||0)+dt;if(SPR.idle>2)SPR.on=false}
    SPR.st=Math.min(100,SPR.st+((SPR.on&&moving)?0:18)*dt)}
  if(bspEl){bspEl.style.setProperty('--st',SPR.st);bspEl.classList.toggle('on',run)}
  document.body.classList.toggle('spr',run);
  return run?1.6:1};
function inspect(){
  if(typeof playing==='undefined'||!playing)return;
  insT=1.9;safe(function(){var sk=curSkin();if(sk.t===wi){msg('🔍 '+sk.n+' • LV.'+(lv(sk.id)||1))}else msg('🔍 '+W[wi].n)})}
function initCtl(){
  bspEl=$q('bsp');binEl=$q('bin');
  bspEl.style.display='flex';binEl.style.display='flex';
  bspEl.addEventListener('pointerdown',function(e){e.preventDefault();SPR.on=!SPR.on;SPR.idle=0;if(SPR.on&&SPR.st<=5)SPR.on=false;bspEl.classList.toggle('on',SPR.on)});
  binEl.addEventListener('pointerdown',function(e){e.preventDefault();inspect()});
  addEventListener('keydown',function(e){if(e.code=='KeyY'&&!e.repeat)inspect();if(e.code=='KeyX'&&!e.repeat){SPR.on=!SPR.on;SPR.idle=0}});
  /* gun inspect animation (rotates the gun model group, not touched by the game loop) */
  var last=performance.now();
  (function tick(t){
    requestAnimationFrame(tick);
    var dt=Math.min((t-last)/1000,.05);last=t;
    safe(function(){
      if(aura&&pm.visible)aura.fx.update(t/1000);
      hfUpdate(dt);
      if(document.body.classList.contains('spr')&&typeof playing!=='undefined'&&!playing){SPR.on=false;document.body.classList.remove('spr')}
      if(insT>0){
        insT-=dt;var p=1-Math.max(0,insT)/1.9,e=Math.sin(Math.min(1,p)*Math.PI);
        gm.rotation.y=-1.25*e;gm.rotation.z=.35*e;gm.rotation.x=-.2*Math.sin(Math.min(1,p)*Math.PI*2);
        if(insT<=0){gm.rotation.set(0,0,0)}}})})(last)}


/* ---------- hit effects on the enemy (per skin colour / fusion mixes both) ---------- */
var HF=[],RINGS=[],TINTS=[];
function fxGeo(f){
  return f=='ice'?new THREE.OctahedronGeometry(.07):f=='joker'?new THREE.PlaneGeometry(.14,.2):f=='fire'?new THREE.ConeGeometry(.06,.2,5):
    f=='gold'?new THREE.OctahedronGeometry(.05):f=='neon'?new THREE.TorusGeometry(.08,.016,6,12):f=='toxic'?new THREE.SphereGeometry(.07,8,6):
    f=='spark'?new THREE.BoxGeometry(.025,.24,.025):new THREE.SphereGeometry(.05,6,5)}
var FXP={ice:{c:function(k){return[0xffffff,k.g,k.b]},sp:3.5,life:.9,gr:3},fire:{c:function(k){return[k.g,k.a,0xffd27a]},sp:2.6,life:.8,gr:-4},
 joker:{c:function(k){return[k.a,k.b,k.g]},sp:5,life:1,gr:6},gold:{c:function(k){return[k.g,0xfff2b0,k.a]},sp:4,life:.8,gr:4},
 neon:{c:function(k){return[k.a,k.g,k.b]},sp:7,life:.5,gr:0},toxic:{c:function(k){return[k.a,k.g]},sp:3,life:1,gr:12},
 spark:{c:function(k){return[0xffffff,k.g,k.a]},sp:8,life:.35,gr:0}};
function nearEnemy(p){
  var best=null,bd=2.6;
  for(var i=0;i<En.length;i++){var e=En[i];if(!e||!e.g)continue;var d=Math.hypot(e.x-p.x,e.z-p.z);if(d<bd){bd=d;best=e}}
  return best}
function tintEnemy(e,col,dur){
  e.g.traverse(function(o){
    var m=o.material;if(!m||!m.emissive||Array.isArray(m))return;
    if(!m.userData.v17){m.userData.v17={c:m.emissive.getHex(),i:m.emissiveIntensity}}
    m.emissive.setHex(col);m.emissiveIntensity=.9});
  for(var i=0;i<TINTS.length;i++)if(TINTS[i].e===e){TINTS[i].t=dur;TINTS[i].d=dur;return}
  TINTS.push({e:e,t:dur,d:dur})}
function untint(e){
  e.g.traverse(function(o){var m=o.material;if(m&&m.userData&&m.userData.v17){m.emissive.setHex(m.userData.v17.c);m.emissiveIntensity=m.userData.v17.i}})}
function addRing(p,col,big){
  var m=new THREE.Mesh(new THREE.RingGeometry(.25,.34,28),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.position.copy(p);try{m.lookAt(cam.position)}catch(e){}S.add(m);RINGS.push({m:m,t:.38,k:big?7:4.5})}
function hitFx(p,head,kill){
  if(typeof playing==='undefined'||!playing)return;
  var sk=curSkin();if(!sk||sk.id==='m416_cls'||sk.t!==wi)return;
  var l=lv(sk.id)||1,fxs=fxList(sk),n=5+l*2+(head?5:0)+(kill?10:0),per=Math.max(3,Math.ceil(n/fxs.length));
  fxs.forEach(function(f){var P=FXP[f]||FXP.neon,cs=P.c(sk);
    cs.forEach(function(c,i){burst(p,c,Math.ceil(per/cs.length)+1,P.sp,P.life,P.gr)})});
  if(l>=3||head||kill)addRing(p,sk.g,kill);
  var e=nearEnemy(p);
  if(e){
    tintEnemy(e,sk.g,kill?.9:.5);
    /* crystals / flames / cards stuck to the enemy body for a moment */
    var cnt=Math.min(14,3+l*2+(kill?4:0));
    for(var i=0;i<cnt&&HF.length<140;i++){
      var f=fxs[i%fxs.length],col=[sk.a,sk.g,sk.b][i%3];
      var m=new THREE.Mesh(fxGeo(f),new THREE.MeshBasicMaterial({color:mixc(col,0xffffff,.25),transparent:true,opacity:.95,side:THREE.DoubleSide,depthWrite:false}));
      var a=Math.random()*6.28,r=.25+Math.random()*.15;
      m.position.set(Math.cos(a)*r,.3+Math.random()*1.6,Math.sin(a)*r);m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
      e.g.add(m);HF.push({m:m,par:e.g,t:0,life:.9+Math.random()*.6,f:f})}}}
function hfUpdate(dt){
  for(var i=HF.length;i--;){var h=HF[i];h.t+=dt;var k=h.t/h.life;
    h.m.scale.setScalar(k<.15?k/.15:1-Math.max(0,(k-.6)/.4)*.9);h.m.material.opacity=k>.6?Math.max(0,1-(k-.6)/.4):.95;
    if(h.f=='fire')h.m.position.y+=dt*.8;else if(h.f=='joker'||h.f=='spark')h.m.rotation.y+=dt*8;else h.m.rotation.y+=dt*2;
    if(k>=1){try{h.par.remove(h.m)}catch(e){}h.m.geometry.dispose();h.m.material.dispose();HF.splice(i,1)}}
  for(var j=RINGS.length;j--;){var r=RINGS[j];r.t-=dt;var q=1-Math.max(0,r.t)/.38;r.m.scale.setScalar(1+q*r.k);r.m.material.opacity=.9*(1-q);
    if(r.t<=0){S.remove(r.m);r.m.geometry.dispose();r.m.material.dispose();RINGS.splice(j,1)}}
  for(var k2=TINTS.length;k2--;){var T=TINTS[k2];T.t-=dt;if(T.t<=0){untint(T.e);TINTS.splice(k2,1)}else{var f2=T.t/T.d,e2=T.e;e2.g.traverse(function(o){var m=o.material;if(m&&m.userData&&m.userData.v17)m.emissiveIntensity=.2+.7*f2})}}}
safe(function(){var _sd=showDmg;window.showDmg=function(p,dm,head,kill){_sd.apply(this,arguments);safe(function(){hitFx(p,head,kill)})}});

/* ---------- init ---------- */
safe(function(){
  build();initCtl();
  if(!ST.gift){ST.gift=1;var p=prof();p.coins+=WELCOME;saveProf(p);saveST();safe(renderPf);setTimeout(function(){toast({k:'🎁 هدية ترحيب',t:'+'+WELCOME+' 🪙 عملات',s:'جرّب شراء سلاح أو ترقيته أو دمجه',c:'#ffb020',ic:'🎁'})},1400)}
  var _as=applySt;window.applySt=function(){_as.apply(this,arguments);tintChar()};
  var _h=PNL.h;PNL.h=function(){return _h()+['🔍 معاينة السلاح داخل اللعبة: زر 🔍 (أو Y)','🔫 تغيير السلاح المجهّز: من بطاقة السلاح في القائمة الرئيسية'].map(function(t){return'<div class="ir"><b>'+t+'</b></div>'}).join('')};
  updCard();tintChar();
  setInterval(function(){var s=$q('wsShop');if(s&&s.classList.contains('on'))$q('wsCo').textContent='🪙 '+coins()},1000)
});
})();

