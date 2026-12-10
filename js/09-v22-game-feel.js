
/* ===== ICE3 v22: game feel - recoil recovery + pattern, dynamic crosshair, real perf meter ===== */
(function(){try{
const $$=id=>document.getElementById(id);
let rcA=0,shots=0,lastShot=0,spread=0,lastT=performance.now();
/* recoil: ADS reduces kick, small deterministic drift, view recovers when you stop firing */
const _f=fire1;fire1=function(ex){const a=P.ammo,p0=pitch,r=_f.apply(this,arguments);
 try{if(!ex&&P.ammo<a){const now=performance.now();if(now-lastShot>400)shots=0;lastShot=now;shots++;
  const k=W[wi].rec*(ATT.grip?.7:1);
  if(ads){pitch-=(pitch-p0)*.3}
  yaw+=Math.sin(shots*1.7)*k*.35*(ads?.7:1);
  rcA=Math.min(rcA+(pitch-p0),.35);spread=Math.min(spread+.3,1.2)}}catch(e){}
 return r};
const _l0=loop0;let xhS=-1;const xh=$$('xh');
loop0=function(t){_l0.apply(this,arguments);
 try{const now=performance.now(),dt=Math.min(.05,(now-lastT)/1000);lastT=now;
  if(rcA>0&&now-lastShot>120){const d=rcA*Math.min(1,dt*5);pitch-=d*.6;rcA-=d;if(rcA<.0005)rcA=0}
  spread=Math.max(0,spread-dt*3);
  if(xh){const s=1+(P.moving?.3:0)+(ads?-.25:0)+spread;if(Math.abs(s-xhS)>.02){xhS=s;xh.style.transform='translate(-50%,-50%) scale('+s.toFixed(2)+')'}}
 }catch(e){}};
/* real frame-time meter: measured values only, toggle in settings */
const box=document.createElement('div');box.id='pfm';box.style.cssText='position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:60;background:rgba(0,0,0,.6);color:#0f0;font:11px monospace;padding:3px 8px;border-radius:6px;display:none;pointer-events:none;white-space:pre';document.body.appendChild(box);
const fr=[];let pfOn=false,last=0;
function pfTick(t){if(!pfOn)return;requestAnimationFrame(pfTick);if(last){fr.push(t-last);if(fr.length>600)fr.shift()}last=t;
 if(fr.length>30&&(fr.length%20==0)){const a=fr.slice().sort((x,y)=>x-y),n=a.length,avg=a.reduce((x,y)=>x+y,0)/n,p99=a[Math.floor(n*.99)-1]||a[n-1];
  box.textContent='FPS '+(1000/avg).toFixed(1)+'  1%low '+(1000/p99).toFixed(1)+'  max '+a[n-1].toFixed(1)+'ms'}}
function pfSet(){if(GS.pf&&!pfOn){pfOn=true;last=0;fr.length=0;requestAnimationFrame(pfTick)}else if(!GS.pf)pfOn=false;box.style.display=GS.pf?'block':'none'}
try{Object.assign(EN,{'قياس الأداء: ':'Perf meter: '})}catch(e){}
const tp=document.createElement('button');tp.className='go';tp.id='tpf';tp.style.cssText='margin:6px 4px;padding:8px 14px;font-size:14px';
tp.onclick=()=>{GS.pf=GS.pf?0:1;applySt()};
const an=$$('tlh')||$$('tatm')||$$('taa');an.parentNode.insertBefore(tp,an.nextSibling);
const _as=applySt;applySt=function(){const r=_as.apply(this,arguments);try{tp.textContent=T('قياس الأداء: ')+(GS.pf?T('تشغيل'):T('إيقاف'));pfSet()}catch(_){}return r};applySt();
}catch(e){try{console.warn('ICE3 v22',e)}catch(_){}}})();
