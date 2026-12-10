
/* ===== v34: cinematic grade, shadow bias, wave rewards (Last Stand), wave achievements, local leaderboard (additive) ===== */
(function(){try{
/* 1) graphics: cheap cinematic grade overlay (no filter / blend-mode cost) + cleaner shadows */
const g=document.createElement('div');g.id='grade';g.style.cssText='position:fixed;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(255,186,120,.07),rgba(0,0,0,0) 38%,rgba(50,85,140,.09))';document.body.appendChild(g);
try{if(typeof sun!=='undefined'){sun.shadow.bias=-.0004;sun.shadow.normalBias=.03}}catch(e){}
/* 2) Last Stand rewards in wave mode: coins every cleared wave, wave achievements */
const rd=()=>{try{return JSON.parse(localStorage.getItem('ice3ach')||'{}')}catch(e){return{}}};
const AW={w5:'🌊 نجوت 5 موجات',w10:'🌋 نجوت 10 موجات'};
function ach(k){const a=rd();if(a[k])return;a[k]=1;try{localStorage.setItem('ice3ach',JSON.stringify(a))}catch(e){}try{const p=prof();p.coins+=50;saveProf(p)}catch(e){}try{msg('🏅 إنجاز: '+AW[k]);feed('🏅 '+AW[k]+' +50🪙')}catch(e){}}
let lw=0;
const _s0=start0;start0=function(){lw=0;return _s0.apply(this,arguments)};
const _l0=loop0;loop0=function(t){const r=_l0.apply(this,arguments);try{
 if(curMode==1&&waitW&&wave>0&&lw!=wave){lw=wave;const c=Math.min(60,wave*8);const p=prof();p.coins+=c;saveProf(p);feed('💰 مكافأة الموجة '+wave+': +'+c+'🪙');if(wave>=5)ach('w5');if(wave>=10)ach('w10')}
}catch(e){}return r};
/* 3) local leaderboard: top 10 results kept in localStorage 'ice3lb', best shown on the end screen */
const _eg=endGame;endGame=function(win){const was=dead,r=_eg.apply(this,arguments);try{
 if(!was&&curMode!=3){let b=[];try{b=JSON.parse(localStorage.getItem('ice3lb')||'[]')}catch(e){}
  b.push({k:kills,m:curMode,t:Math.round(matchT),w:wave|0,d:Date.now()});b.sort((x,y)=>y.k-x.k||y.w-x.w);b=b.slice(0,10);
  try{localStorage.setItem('ice3lb',JSON.stringify(b))}catch(e){}
  void 0}}catch(e){}return r};
window.__ICE3_VERSION__='34';console.info('[ICE3] v34 loaded');
}catch(err){try{console.warn('[ICE3 v34]',err)}catch(_e){}}})();
