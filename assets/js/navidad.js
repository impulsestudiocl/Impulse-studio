(function(){
  'use strict';
  var holiday=window.ImpulseHoliday,I=window.IMPULSE;
  if(!holiday)return;
  var preview=document.querySelector('[data-xmas-preview]'), links=Array.from(document.querySelectorAll('[data-xmas-offer]'));
  function sync(){
    var mode;try{mode=holiday.refresh();}catch(e){return 'off';}
    if(preview)preview.hidden=mode!=='preview';
    links.forEach(function(a){if(mode==='active'){a.removeAttribute('aria-disabled');a.removeAttribute('tabindex');}else{a.setAttribute('aria-disabled','true');a.setAttribute('tabindex','-1');}});
    return mode;
  }
  sync();setInterval(sync,60000);document.addEventListener('visibilitychange',function(){if(!document.hidden)sync();});
  document.addEventListener('click',function(event){
    var a=event.target.closest('[data-xmas-offer]');if(!a)return;
    if(sync()!=='active'){event.preventDefault();return;}
    if(I&&I.quote&&I.quote.setMode)I.quote.setMode('rapida');
    if(I&&I.quickPreselect)I.quickPreselect(a.dataset.xmasService);
    var field=document.getElementById('message'),en=I&&I.lang==='en',name=en?a.dataset.xmasNameEn:a.dataset.xmasNameEs;
    if(field){
      var price=Number(a.dataset.xmasPrice).toLocaleString(en?'en-US':'es-CL');
      var line=en?'Holiday 2026 offer: '+name+' (from CLP '+price+', subject to confirmation).':'Oferta Navidad 2026: '+name+' (desde $'+price+' CLP, sujeto a confirmación).';
      var rest=field.value.trim().replace(/^(?:Oferta Navidad 2026: |Holiday 2026 offer: |Me interesa: |I am interested in: )[^\n]*(?:\n|$)/,'').trim();
      field.value=line+(rest?'\n'+rest:'\n');field.dispatchEvent(new Event('input',{bubbles:true}));
    }
    if(I&&I.track)I.track('cta_click',{ubicacion:'navidad_2026',oferta:a.dataset.xmasOffer});
  });
})();
