
/* ===== v26 HUD: compass bar, match info pill, bigger minimap, low-ammo warning ===== */
(function(){try{
const st=document.createElement('style');st.textContent=
'#cmp,#cmi{display:none;position:fixed;left:50%;transform:translateX(-50%);pointer-events:none;direction:ltr;z-index:5}'+
'body.pl #cmp{display:block}body.pl #cmi{display:flex}'+
'#cmp{top:calc(6px + env(safe-area-inset-top,0px));width:min(300px,46vw);height:24px;overflow:hidden;background:linear-gradient(180deg,#0b1520cc,#0b152066);border:1px solid #00e5ff66;border-radius:12px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent);mask-image:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent)}'+
'#cmps{position:absolute;top:0;left:0;height:100%;will-change:transform}'+
'#cmps span{position:absolute;top:3px;transform:translateX(-50%);font:700 12px Cairo,system-ui,sans-serif;color:#9fb3c8;text-shadow:0 1px 2px #000;white-space:nowrap}'+
'#cmps span.c{color:#fff;font-size:14px}#cmps span.n{color:#ff5a5a}#cmps span.t{color:#5d7186;font-size:10px;top:6px}'+
'#cmp:after{content:"";position:absolute;left:50%;bottom:0;transform:translateX(-50%);border:5px solid transparent;border-bottom-color:#ffd166}'+
'#cmi{top:calc(34px + env(safe-area-inset-top,0px));gap:12px;padding:2px 12px;border-radius:12px;background:#0b1520cc;border:1px solid #ffffff22;font:700 12px Cairo,system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000;white-space:nowrap}'+
'#mm{width:128px!important;height:128px!important}';
document.head.appendChild(st);
const cmp=document.createElement('div');cmp.id='cmp';const strip=document.createElement('div');strip.id='cmps';cmp.appendChild(strip);
const CD={0:'N',45:'NE',90:'E',135:'SE',180:'S',225:'SW',270:'W',315:'NW'},PX=3;
for(let d=-360;d<=720;d+=15){const n=((d%360)+360)%360,sp=document.createElement('span');sp.style.left=((d+360)*PX)+'px';
 if(CD[n]){sp.textContent=CD[n];sp.className=n==0?'c n':'c'}else if(n%30==0){sp.textContent=n}else{sp.textContent='·';sp.className='t'}strip.appendChild(sp)}
document.body.appendChild(cmp);
const cmi=document.createElement('div');cmi.id='cmi';document.body.appendChild(cmi);
let lb=-99,cw=0,ti=0,lowA=null;const am=document.getElementById('am');
const _l0=loop0;loop0=function(t){_l0.apply(this,arguments);
 try{if(!playing)return;
  const b=((-yaw*180/Math.PI)%360+360)%360;
  if(Math.abs(b-lb)>.25){lb=b;if(!cw)cw=cmp.clientWidth||300;strip.style.transform='translateX('+(cw/2-(b+360)*PX).toFixed(1)+'px)'}
  const n=performance.now();
  if(n-ti>250){ti=n;let a=0;for(const e of En)if(e.hp>0)a++;
   cmi.textContent='';cmi.innerHTML='<span>\u{1F465} '+a+'</span><span>\u{1F3AF} '+kills+'</span><span>\u23F1 '+fmt(matchT)+'</span>';cw=cmp.clientWidth||cw;
   if(am){const low=P.ammo<=Math.ceil(MG()*.25);if(low!==lowA){lowA=low;am.style.color=low?'#ff5a5a':''}}}
 }catch(e){}};
}catch(e){try{console.warn('ICE3 v26',e)}catch(_){}}})();
