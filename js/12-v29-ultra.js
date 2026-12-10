
/* ICE3 v29 — additive quality/material pass. No game data, maps, weapons,
   controls, progression, or existing asset definitions are replaced. */
(function(){
 'use strict';
 try{
   if(window.__ICE3_V29_READY)return;
   window.__ICE3_V29_READY=true;
   window.__ICE3_VERSION__='29.0 ULTRA ANIME';
   /* Apply the user's requested Ultra preset while preserving every other saved option. */
   if(typeof GS!=='undefined' && typeof applySt==='function'){
     GS.q=4;
     if(GS.au===undefined)GS.au=1;
     applySt();
   }
   var lastPolish=0, polished=new WeakSet();
   function polishScene(){
     if(typeof S==='undefined'||typeof R==='undefined')return;
     var maxAniso=1;
     try{maxAniso=Math.max(1,R.capabilities.getMaxAnisotropy())}catch(_e){}
     S.traverse(function(o){
       if(!o||!o.isMesh)return;
       var mats=Array.isArray(o.material)?o.material:(o.material?[o.material]:[]);
       for(var i=0;i<mats.length;i++){
         var m=mats[i];if(!m)continue;
         /* Preserve anime colors and emissive accents; refine surface response only. */
         if(m.isMeshStandardMaterial||m.isMeshPhysicalMaterial){
           if(m.roughness!==undefined)m.roughness=Math.max(.34,Math.min(.88,m.roughness));
           if(m.metalness!==undefined)m.metalness=Math.max(0,Math.min(.28,m.metalness));
         }
         ['map','normalMap','roughnessMap','metalnessMap','emissiveMap','aoMap'].forEach(function(k){
           var tx=m[k];if(tx&&tx.isTexture&&tx.anisotropy!==maxAniso){tx.anisotropy=maxAniso;tx.needsUpdate=true}
         });
       }
       if(o.castShadow!==undefined && o.userData && o.userData.keepShadow)o.castShadow=true;
       polished.add(o);
     });
   }
   /* Keep the original Ultra profile, but avoid a 3x DPR memory spike on phones. */
   if(typeof applyQ==='function'){
     var originalApplyQ=applyQ;
     applyQ=function(){
       var result=originalApplyQ.apply(this,arguments);
       try{
         var phone=('ontouchstart' in window)||navigator.maxTouchPoints>0;
         var cap=phone?2.15:2.5;
         var wanted=Math.min((window.devicePixelRatio||1)*1.0,cap);
         if((GS.q|0)>=3 && R.getPixelRatio()>wanted)R.setPixelRatio(wanted);
       }catch(_e){}
       return result;
     };
   }
   try{if(typeof applyQ==='function')applyQ()}catch(_e){}
   /* Maintain the original simulation/render loop; refresh new map/enemy materials periodically. */
   if(typeof loop0==='function'){
     var originalLoop=loop0;
     loop0=function(t){
       var result=originalLoop.apply(this,arguments);
       if(!lastPolish||t-lastPolish>2500){lastPolish=t;try{polishScene()}catch(_e){}}
       return result;
     };
   }
   /* A subtle anime-friendly color finish; does not alter textures or UI layout. */
   try{if(typeof R!=='undefined'){R.toneMapping=THREE.ACESFilmicToneMapping;R.outputEncoding=THREE.sRGBEncoding;R.toneMappingExposure=1.05}}catch(_e){}
   try{polishScene()}catch(_e){}
   console.info('[ICE3] v29 Ultra Anime patch loaded; original v28 systems retained.');
 }catch(err){try{console.warn('[ICE3 v29 patch]',err)}catch(_e){}}
})();
