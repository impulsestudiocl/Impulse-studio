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
  /* Luces de árbol: focos colgando de un cable con caída, sobre el borde superior de los cuadros y sobre los títulos */
  var COLORS=['#e0303f','#f2c14e','#3fcf47','#f08a3c','#5aa9e6'],NS='http://www.w3.org/2000/svg',layer=null,obs=null,timer=0;
  var FRAMES='.imp-browser,.xmas-offers,#compareBox,.offer-grid',TITLES='main h2:not(.sr-only)';
  var GLASS='M0 3.2C3.4 5.2 4.3 9.2 2.7 12.3 1.7 14.2-1.7 14.2-2.7 12.3-4.3 9.2-3.4 5.2 0 3.2Z';
  function node(tag,attrs,parent){var n=document.createElementNS(NS,tag);for(var k in attrs)n.setAttribute(k,attrs[k]);if(parent)parent.appendChild(n);return n;}
  function defs(){
    var svg=node('svg',{width:0,height:0,'aria-hidden':'true',focusable:'false',style:'position:absolute'}),d=node('defs',{},svg);
    COLORS.forEach(function(c,i){var g=node('radialGradient',{id:'xlGlow'+i},d);node('stop',{offset:0,'stop-color':c,'stop-opacity':.55},g);node('stop',{offset:1,'stop-color':c,'stop-opacity':0},g);});
    layer.appendChild(svg);
  }
  function bulb(svg,x,y,deg,n){
    var i=n%COLORS.length,g=node('g',{'class':'xl-g',transform:'translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+deg.toFixed(1)+') scale('+(window.innerWidth<640?1:1.2)+')',style:'--d:-'+((n*.77)%3.4).toFixed(2)+'s;--t:'+(2.8+(n%3)*.6).toFixed(1)+'s'},svg);
    node('circle',{'class':'xl-glow',cx:0,cy:9,r:11,fill:'url(#xlGlow'+i+')'},g);
    node('rect',{'class':'xl-cap',x:-1.9,y:-.6,width:3.8,height:4.4,rx:.9},g);
    node('path',{'class':'xl-glass',d:GLASS,fill:COLORS[i]},g);
    node('ellipse',{cx:-1.15,cy:7.4,rx:.75,ry:1.9,fill:'#fff',opacity:.6},g);
  }
  function place(svg,x,y,w,h){svg.setAttribute('width',w);svg.setAttribute('height',h);svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.style.left=x+'px';svg.style.top=y+'px';layer.appendChild(svg);obs.observe(svg);}
  /* Cable con caídas suaves entre puntos de amarre y focos repartidos a lo largo */
  function strand(x,y,w,start,dark){
    var small=window.innerWidth<640,span=small?110:150,sag=small?9:12,m=Math.max(1,Math.round(w/span)),mw=w/m,top=6,h=sag+top+26;
    var svg=node('svg',{'class':'xl-svg'+(dark?' xl-dark':''),'aria-hidden':'true',focusable:'false'}),d='M0 '+top;
    for(var i=0;i<m;i++)d+='Q'+((i+.5)*mw).toFixed(1)+' '+(top+2*sag)+' '+((i+1)*mw).toFixed(1)+' '+top;
    place(svg,Math.round(x),Math.round(y-top),Math.round(w),h);
    node('path',{d:d,'class':'xl-w'},svg);
    for(var a=0;a<=m;a++)node('circle',{cx:(a*mw).toFixed(1),cy:top,r:1.6,'class':'xl-knot'},svg);
    var per=small?3:4;
    for(var s=0;s<m;s++)for(var k=1;k<=per;k++){
      var t=k/(per+1),x0=s*mw,px=x0+t*mw,py=top+2*sag*t*(1-t)*2*.5*2,slope=(2*sag*2*(1-2*t))/mw,deg=Math.max(-22,Math.min(22,Math.atan(slope)*57.3));
      bulb(svg,px,py,deg,start+s*per+k);
    }
    return m*per;
  }
  function onDark(el){return !!el.closest('.xmas-panel,.xmas-campaign,[data-tone="dark"]');}
  function frame(el,sy,n){
    var r=el.getBoundingClientRect();if(r.width<80||r.height<40)return n;
    return n+strand(r.left+scrollX,r.top+sy-16,r.width,n,onDark(el));
  }
  function title(el,sy,n){
    if(!el.getClientRects().length)return n;
    var rg=document.createRange();rg.selectNodeContents(el);var r=rg.getBoundingClientRect();if(r.width<60)return n;
    return n+strand(r.left+scrollX,r.top+sy-30,Math.min(r.width,560),n,onDark(el));
  }
  function build(){
    if(!layer)return;var sy=scrollY,n=0;layer.textContent='';defs();
    document.querySelectorAll(FRAMES).forEach(function(el){n=frame(el,sy,n);});
    document.querySelectorAll(TITLES).forEach(function(el){n=title(el,sy,n);});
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
  /* Planes: una sola sección. En campaña, pestañas «Ofertas de diciembre» y «Planes». */
  var plansOn=null;
  function selectTab(which,focus){
    var m=document.documentElement.dataset.holiday,on=m==='active'||m==='preview';
    var tO=document.getElementById('tabOfertas'),tP=document.getElementById('tabPlanes'),pO=document.getElementById('panelOfertas'),pP=document.getElementById('panelPlanes');
    if(!tO||!tP||!pO||!pP)return;
    var showO=on&&which==='ofertas';
    tO.setAttribute('aria-selected',String(showO));tP.setAttribute('aria-selected',String(!showO));
    tO.tabIndex=showO?0:-1;tP.tabIndex=showO?-1:0;
    pO.hidden=!showO;pP.hidden=showO;
    if(on){pP.setAttribute('role','tabpanel');pP.setAttribute('aria-labelledby','tabPlanes');pP.tabIndex=0;}
    else{pP.removeAttribute('role');pP.removeAttribute('aria-labelledby');pP.removeAttribute('tabindex');}
    if(focus)(showO?tO:tP).focus();
    later();
  }
  function syncPlans(m){var on=m==='active'||m==='preview';if(on===plansOn)return;plansOn=on;selectTab(on?'ofertas':'planes');}
  document.addEventListener('click',function(e){
    var t=e.target.closest('.plans-tablist [role="tab"]');if(t){selectTab(t.id==='tabOfertas'?'ofertas':'planes');return;}
    var l=e.target.closest('[data-plans-tab]');if(l)selectTab(l.dataset.plansTab);
  });
  document.addEventListener('keydown',function(e){
    var t=e.target.closest&&e.target.closest('.plans-tablist [role="tab"]');if(!t)return;
    var k=e.key;if(k!=='ArrowLeft'&&k!=='ArrowRight'&&k!=='Home'&&k!=='End')return;e.preventDefault();
    var next=k==='Home'?'ofertas':k==='End'?'planes':(t.id==='tabOfertas'?'planes':'ofertas');selectTab(next,true);
  });
  function syncLogos(){var m=document.documentElement.dataset.holiday;logos(m);lights(m==='active'||m==='preview');syncPlans(m);}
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
