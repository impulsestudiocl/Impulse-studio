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
  /* Luces de árbol: rodean proyectos y cuadros y cuelgan sobre los títulos. Solo en campaña. */
  var COLORS=['#d7263d','#f4c95d','#3fcf47','#e8793a'],NS='http://www.w3.org/2000/svg',layer=null,obs=null,timer=0;
  var FRAMES='.imp-browser,.xmas-offers,#compareBox,.offer-grid',TITLES='main h2:not(.sr-only)';
  function node(tag,attrs,parent){var n=document.createElementNS(NS,tag);for(var k in attrs)n.setAttribute(k,attrs[k]);if(parent)parent.appendChild(n);return n;}
  function bulb(svg,x,y,n){
    var g=node('g',{'class':'xl-g',style:'--d:'+((n*.43)%2.6).toFixed(2)+'s'},svg),c=COLORS[n%4];
    node('circle',{cx:x.toFixed(1),cy:y.toFixed(1),r:7,fill:c,opacity:.2},g);
    node('circle',{cx:x.toFixed(1),cy:y.toFixed(1),r:3.2,fill:c},g);
  }
  function place(svg,x,y,w,h){svg.setAttribute('width',w);svg.setAttribute('height',h);svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.style.left=x+'px';svg.style.top=y+'px';layer.appendChild(svg);obs.observe(svg);}
  function frame(el,sy){
    var r=el.getBoundingClientRect();if(r.width<60||r.height<40)return;
    var P=12,w=Math.round(r.width+2*P),h=Math.round(r.height+2*P),rad=parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,svg=node('svg',{'class':'xl-svg','aria-hidden':'true',focusable:'false'});
    place(svg,Math.round(r.left+scrollX-P),Math.round(r.top+sy-P),w,h);
    var wire=node('rect',{x:P-5,y:P-5,width:r.width+10,height:r.height+10,rx:rad+5,'class':'xl-w'},svg),len=wire.getTotalLength(),gap=window.innerWidth<640?30:36,n=Math.max(8,Math.round(len/gap));
    for(var i=0;i<n;i++){var p=wire.getPointAtLength(len*i/n);bulb(svg,p.x,p.y,i);}
  }
  function title(el,sy){
    if(!el.getClientRects().length)return;
    var rg=document.createRange();rg.selectNodeContents(el);var r=rg.getBoundingClientRect();if(r.width<60)return;
    var m=Math.max(1,Math.round(r.width/90)),mw=r.width/m,w=Math.round(r.width),h=26,svg=node('svg',{'class':'xl-svg','aria-hidden':'true',focusable:'false'}),d='M0 3';
    for(var i=0;i<m;i++)d+='Q'+((i+.5)*mw).toFixed(1)+' 23 '+((i+1)*mw).toFixed(1)+' 3';
    place(svg,Math.round(r.left+scrollX),Math.round(r.top+sy-18),w,h);
    var wire=node('path',{d:d,'class':'xl-w'},svg),len=wire.getTotalLength(),n=Math.max(6,Math.round(len/34));
    for(var j=0;j<n;j++){var p=wire.getPointAtLength(len*(j+.5)/n);bulb(svg,p.x,p.y+4,j);}
  }
  function build(){
    if(!layer)return;var sy=scrollY;layer.textContent='';
    document.querySelectorAll(FRAMES).forEach(function(el){frame(el,sy);});
    document.querySelectorAll(TITLES).forEach(function(el){title(el,sy);});
  }
  function later(){clearTimeout(timer);timer=setTimeout(build,140);}
  function lights(on){
    if(!on){if(layer){layer.remove();layer=null;if(obs)obs.disconnect();window.removeEventListener('resize',later);}return;}
    if(layer)return;
    layer=document.createElement('div');layer.className='xmas-layer';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);
    obs=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('xl-off',!e.isIntersecting);});},{rootMargin:'120px'});
    window.addEventListener('resize',later);window.addEventListener('load',later);
    if(window.ResizeObserver)new ResizeObserver(later).observe(document.body);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);
    build();
  }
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
