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
  /* Logo con gorro: se usa solo durante la campaña (activa o vista previa) */
  var LOGO_L='assets/img/marca/logo-navidad-claro.png',LOGO_D='assets/img/marca/logo-navidad-oscuro.png',LOGO_N0={};
  function logos(mode){
    var on=mode==='active'||mode==='preview',brand=document.getElementById('brandLogo');
    if(brand){
      if(!LOGO_N0.l){LOGO_N0.l=brand.dataset.lightLogo;LOGO_N0.d=brand.dataset.darkLogo;}
      brand.dataset.lightLogo=on?LOGO_L:LOGO_N0.l;brand.dataset.darkLogo=on?LOGO_D:LOGO_N0.d;
      var dark=document.documentElement.dataset.theme==='dark'||document.getElementById('siteHeader').classList.contains('on-dark')||document.body.classList.contains('menu-open');
      brand.setAttribute('src',dark?brand.dataset.darkLogo:brand.dataset.lightLogo);
    }
    document.querySelectorAll('.footer-logo,.intro-logo-img').forEach(function(img){
      if(!img.dataset.src0)img.dataset.src0=img.getAttribute('src');
      img.setAttribute('src',on?LOGO_D:img.dataset.src0);
    });
  }
  /* Guirnalda de luces fija en el borde superior: solo en campaña, sin tapar contenido */
  var COLORS=['#d7263d','#f4c95d','#3fcf47','#e8793a'],lightsEl=null,lightsW=0;
  function swag(i){
    var pts=[.2,.4,.6,.8],bulbs=pts.map(function(t,k){
      var x=(84*t).toFixed(1),y=(2*t*(1-t)*20).toFixed(1),n=(i*4+k);
      return '<g class="xl" style="--c:'+COLORS[n%4]+';--d:'+((n*.43)%2.6).toFixed(2)+'s"><rect x="'+(x-1.2)+'" y="'+y+'" width="2.4" height="2.6" rx=".6" class="xl-s"/><ellipse cx="'+x+'" cy="'+(+y+5.4)+'" rx="2.6" ry="3.4" class="xl-b"/></g>';
    }).join('');
    return '<svg viewBox="0 0 84 16" width="84" height="16" aria-hidden="true" focusable="false"><path d="M0 0Q42 20 84 0" class="xl-w"/>'+bulbs+'</svg>';
  }
  function lights(on){
    if(!on){if(lightsEl){lightsEl.remove();lightsEl=null;lightsW=0;}return;}
    var w=window.innerWidth;if(lightsEl&&w===lightsW)return;
    if(!lightsEl){lightsEl=document.createElement('div');lightsEl.className='xmas-lights';lightsEl.setAttribute('aria-hidden','true');document.body.appendChild(lightsEl);}
    lightsW=w;var n=Math.ceil(w/84)+1,h='';for(var i=0;i<n;i++)h+=swag(i);lightsEl.innerHTML=h;
  }
  window.addEventListener('resize',function(){clearTimeout(lights.t);lights.t=setTimeout(syncLogos,150);});
  function syncLogos(){var m=document.documentElement.dataset.holiday;logos(m);lights(m==='active'||m==='preview');}
  sync();syncLogos();setInterval(function(){sync();syncLogos();},60000);document.addEventListener('visibilitychange',function(){if(!document.hidden)sync();});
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
