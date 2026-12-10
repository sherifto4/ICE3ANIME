
/* ===== v41: ساعة بلا إعلانات — شاهد إعلانين أو اشترِ بالعملات؛ تكديس حتى 3 ساعات؛ 100% محلي (localStorage) ===== */
(function(){try{
const HOUR=3600000,MAXMS=3*HOUR,PRICE=300; /* سعر الساعة بالعملات: غيّره من هنا */
const K1='ad_free_until',K2='ads_watched_step';
const gi=(k)=>{try{return parseInt(localStorage.getItem(k)||'0',10)||0}catch(e){return 0}};
const si=(k,v)=>{try{localStorage.setItem(k,String(v))}catch(e){}};
const left=()=>Math.max(0,gi(K1)-Date.now());
/* دالة عامة: هل فترة بلا إعلانات فعّالة الآن؟ */
window.isAdFreeActive=function(){return Date.now()<gi(K1)};
/* ضع هنا كود إظهار/إخفاء إعلانات لعبتك الحقيقية (بانر / بيني...) */
window.enableAllAds=function(){window.__adsEnabled=true;/* مثال: AdMob.showBanner(); */};
window.disableAllAds=function(){window.__adsEnabled=false;/* مثال: AdMob.removeBanner(); */};
/* إضافة ساعة: تتكدس فوق الرصيد الحالي ولا تتجاوز 3 ساعات من الآن */
function addHour(){const now=Date.now(),base=Math.max(now,gi(K1));si(K1,Math.min(base+HOUR,now+MAXMS))}
/* ===== جسر الإعلان المكافئ ===== */
window.triggerRewardedAd=function(){return new Promise(res=>{
 /* >>> هنا تضع كود AdMob الحقيقي (Capacitor) عند النشر، مثال:
    const {AdMob}=window.Capacitor.Plugins; await AdMob.prepareRewardVideoAd({adId:'ca-app-pub-xxx/yyy'});
    const r=await AdMob.showRewardVideoAd(); if(r){window.onAdRewardEarned();} res(!!r); return;  <<< */
 const ms=window.__ADS_MOCK_MS||5000,o=document.createElement('div');
 o.style.cssText='position:fixed;inset:0;z-index:10001;background:#000;color:#fff;display:flex;align-items:center;justify-content:center;flex-direction:column;font:700 18px sans-serif;direction:rtl';
 let t=Math.ceil(ms/1000);o.innerHTML='<div>📺 إعلان تجريبي</div><div id="adT" style="font-size:44px;margin-top:10px">'+t+'</div>';document.body.appendChild(o);
 const iv=setInterval(()=>{t--;const e=document.getElementById('adT');if(e)e.textContent=Math.max(t,0)},1000);
 setTimeout(()=>{clearInterval(iv);o.remove();window.onAdRewardEarned();res(true)},ms)})};
/* تُستدعى عند اكتمال مشاهدة الإعلان */
window.onAdRewardEarned=function(){let st=gi(K2)+1;if(st>=2){st=0;addHour();try{msg('⏱ تم تفعيل ساعة بلا إعلانات!')}catch(e){}}si(K2,st);refresh()};
/* ===== الواجهة ===== */
const sh=document.createElement('div');sh.id='adSheet';sh.style.cssText='position:fixed;inset:0;z-index:10000;display:none;background:rgba(0,0,0,.6);direction:rtl;font-family:sans-serif';
document.body.appendChild(sh);
const fmt=ms=>{const s=Math.floor(ms/1000),h=String(Math.floor(s/3600)).padStart(2,'0'),m=String(Math.floor(s%3600/60)).padStart(2,'0'),c=String(s%60).padStart(2,'0');return h+':'+m+':'+c};
const coins=()=>{try{return prof().coins|0}catch(e){return 0}};
let busy=false;
function render(){const st=Math.min(2,gi(K2)),max=left()>=MAXMS-60000,c=coins();
 const dot=(n)=>'<div style="width:30px;height:30px;border-radius:50%;background:'+(st>=n?'#00D2D3':'#333')+';color:'+(st>=n?'#000':'#999')+';display:flex;align-items:center;justify-content:center;font-weight:700">'+n+'</div>';
 const lbl=max?'تم الوصول للحد الأقصى (3 ساعات)':busy?'جارٍ تحميل الإعلان...':st==0?'شاهد الإعلان الأول':'شاهد الإعلان الثاني لتفعيل الساعة';
 const room=left()<=MAXMS-HOUR,can=room&&c>=PRICE;
 sh.innerHTML='<div style="position:absolute;bottom:0;left:0;right:0;max-height:92%;overflow:auto;background:#1E1E1E;color:#fff;border-radius:22px 22px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom,0px))">'
 +'<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:19px">⏱ ساعة بلا إعلانات</b><button id="adX" style="font-size:18px;padding:4px 14px;border:0;border-radius:10px;background:#333;color:#fff">✕</button></div>'
 +'<div style="display:flex;align-items:center;gap:8px;margin:16px 0 6px">'+dot(1)+'<div style="flex:1;height:4px;background:'+(st>=1?'#00D2D3':'#333')+'"></div>'+dot(2)+'</div>'
 +'<div style="text-align:center;color:#00D2D3;font-weight:700">شاهدت '+st+' من 2</div>'
 +'<ul style="line-height:1.9;padding-right:20px;color:#ccc;margin:12px 0"><li>إعلانان قصيران = 60 دقيقة بلا إعلانات</li><li>تبدأ فور انتهاء الإعلان الثاني</li><li>كرّر حتى 3 ساعات مقدماً</li></ul>'
 +(left()>0?'<div style="text-align:center;margin-bottom:10px;color:#FF6B00;font-weight:700">المتبقي: '+fmt(left())+'</div>':'')
 +'<button id="adGo" '+((max||busy)?'disabled':'')+' style="width:100%;padding:14px;border:0;border-radius:14px;font:700 16px sans-serif;background:'+((max||busy)?'#444':'#00D2D3')+';color:'+((max||busy)?'#999':'#000')+'">'+lbl+'</button>'
 +'<div style="text-align:center;color:#888;margin:10px 0">— أو —</div>'
 +'<button id="adBuy" '+(can?'':'disabled')+' style="width:100%;padding:14px;border:0;border-radius:14px;font:700 16px sans-serif;background:'+(can?'#FF6B00':'#444')+';color:'+(can?'#000':'#999')+'">'+(room?'🪙 اشترِ ساعة بـ '+PRICE+' عملة (رصيدك: '+c+')':'🪙 الشراء متاح عند بقاء أقل من ساعتين')+'</button></div>';
 const x=document.getElementById('adX');if(x)x.onclick=()=>{sh.style.display='none'};
 const g=document.getElementById('adGo');if(g)g.onclick=async()=>{if(busy)return;busy=true;render();try{await window.triggerRewardedAd()}catch(e){}busy=false;render()};
 const b=document.getElementById('adBuy');if(b)b.onclick=()=>{try{const p=prof();if((p.coins|0)<PRICE||left()>MAXMS-HOUR)return;p.coins-=PRICE;saveProf(p);addHour();try{msg('⏱ تم شراء ساعة بلا إعلانات')}catch(e){}}catch(e){}refresh()}}
function refresh(){tick();if(sh.style.display==='block')render()}
window.__openAdSheet=function(){sh.style.display='block';render()};
/* زر في القائمة الرئيسية بجانب زر السجل */
const bt=document.createElement('button');bt.textContent='⏱';bt.title='ساعة بلا إعلانات';bt.style.cssText='position:fixed;top:calc(4px + env(safe-area-inset-top,0px));left:calc(50% + 6px);z-index:50;display:none;padding:3px 10px;border-radius:14px;border:1px solid #FF6B00;background:rgba(0,0,0,.55);color:#fff;font:15px sans-serif';
bt.onclick=window.__openAdSheet;document.body.appendChild(bt);
/* شارة العدّاد الحي (تظهر فقط أثناء فترة بلا إعلانات) */
const bd=document.createElement('div');bd.style.cssText='position:fixed;top:calc(70px + env(safe-area-inset-top,0px));left:8px;z-index:49;font:700 12px monospace;color:#00D2D3;background:rgba(0,0,0,.5);padding:2px 8px;border-radius:10px;pointer-events:none;display:none;direction:ltr';document.body.appendChild(bd);
let was=null;
function tick(){const a=window.isAdFreeActive();bd.style.display=a?'block':'none';if(a)bd.textContent='🚫📺 '+fmt(left());
 if(a!==was){was=a;try{a?window.disableAllAds():window.enableAllAds()}catch(e){}}
 if(sh.style.display==='block'&&left()>0&&!busy)render()}
setInterval(()=>{try{tick();bt.style.display=((window.__menuOn?window.__menuOn():!playing)&&sh.style.display!=='block')?'block':'none'}catch(e){}},1000);
tick();
window.__ICE3_VERSION__='41';console.info('[ICE3] v41 loaded');
}catch(err){try{console.warn('[ICE3 v41]',err)}catch(_e){}}})();
