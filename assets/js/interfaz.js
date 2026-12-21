/* Visor ampliado: abre la página de un proyecto dentro del sitio, a pantalla casi completa,
   para recorrer su interfaz (scroll, menús, botones). Se activa en enlaces con [data-interfaz]
   y al hacer clic en la imagen de un proyecto que tenga uno de esos enlaces. */
(function(){
  'use strict';
  var I=window.IMPULSE||{};
  function en(){return I.lang==='en';}
  var T={
    es:{desk:'Escritorio',mob:'Móvil',open:'Abrir en pestaña nueva',close:'Cerrar ✕',load:'Cargando la página…',hint:'Puedes recorrer la página: desplázate, abre menús y prueba los botones.'},
    en:{desk:'Desktop',mob:'Mobile',open:'Open in new tab',close:'Close ✕',load:'Loading the page…',hint:'You can browse the page: scroll, open menus and try the buttons.'}
  };
  var dlg,frame,titleEl,openA,last;
  function tx(k){return T[en()?'en':'es'][k];}
  function build(){
    dlg=document.createElement('dialog');dlg.className='ivw';dlg.setAttribute('aria-labelledby','ivwTitle');
    dlg.innerHTML='<div class="ivw-bar"><strong class="ivw-title" id="ivwTitle"></strong><div class="ivw-tools">'+
      '<button type="button" data-ivw="desk" aria-pressed="true"></button><button type="button" data-ivw="mob" aria-pressed="false"></button>'+
      '<a data-ivw="open" target="_blank" rel="noopener noreferrer"></a><button type="button" class="ivw-close" data-ivw="close"></button></div></div>'+
      '<div class="ivw-stage"><div class="ivw-frame"><div class="ivw-load"></div><iframe title="" loading="eager" referrerpolicy="no-referrer"></iframe></div></div><p class="ivw-hint"></p>';
    document.body.appendChild(dlg);
    frame=dlg.querySelector('iframe');titleEl=dlg.querySelector('.ivw-title');openA=dlg.querySelector('[data-ivw="open"]');
    frame.addEventListener('load',function(){if(frame.src&&frame.src!=='about:blank')dlg.querySelector('.ivw-load').hidden=true;});
    dlg.addEventListener('click',function(e){
      var b=e.target.closest('[data-ivw]');
      if(e.target===dlg||(b&&b.dataset.ivw==='close')){dlg.close();return;}
      if(!b||b.dataset.ivw==='open')return;
      var mob=b.dataset.ivw==='mob';dlg.classList.toggle('is-mobile',mob);
      dlg.querySelectorAll('[data-ivw="desk"],[data-ivw="mob"]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
    });
    dlg.addEventListener('close',function(){frame.src='about:blank';document.documentElement.style.overflow='';if(last&&last.focus)last.focus();});
  }
  function labels(){
    dlg.querySelector('[data-ivw="desk"]').textContent=tx('desk');dlg.querySelector('[data-ivw="mob"]').textContent=tx('mob');
    openA.textContent=tx('open');dlg.querySelector('[data-ivw="close"]').textContent=tx('close');
    dlg.querySelector('.ivw-load').textContent=tx('load');dlg.querySelector('.ivw-hint').textContent=tx('hint');
  }
  function titleFor(a){
    var box=a.closest('.gl-item,.imp,.collection-card,figure,.transform-case');
    var cat=box&&box.classList.contains('collection-card')&&box.querySelector('.collection-chrome span,.collection-art strong');
    if(cat)return cat.textContent.trim();
    var h=box&&(box.querySelector('h3')||box.closest('.transform-case')&&box.closest('.transform-case').querySelector('h3'));
    var tag=a.closest('figure')&&a.closest('figure').querySelector('.transform-tag');
    return ((h?h.textContent.trim():'')+(tag?' · '+tag.textContent.trim():'')).replace(/\.$/,'')||'Impulse Studio';
  }
  function open(a){
    if(!dlg)build();
    labels();last=a;
    var url=a.getAttribute('href'),title=a.getAttribute('data-titulo')||titleFor(a);
    titleEl.textContent=title;frame.title=title;openA.href=url;openA.hidden=a.hasAttribute('data-sin-enlace');
    dlg.querySelector('.ivw-load').hidden=false;
    var small=window.matchMedia('(max-width:700px)').matches;
    dlg.classList.toggle('is-mobile',false);
    dlg.querySelectorAll('[data-ivw="desk"],[data-ivw="mob"]').forEach(function(x){x.hidden=small;x.setAttribute('aria-pressed',String(x.dataset.ivw==='desk'));});
    frame.src=url;
    document.documentElement.style.overflow='hidden';
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
    if(I.track)I.track('cta_click',{ubicacion:'visor_interfaz',destino:url});
  }
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey)return;
    var a=e.target.closest('a[data-interfaz]');
    if(!a){
      var vis=e.target.closest('.imp-visual,.collection-visual');
      if(vis){var card=vis.closest('.imp,.collection-card');a=card&&card.querySelector('a[data-interfaz]');}
    }
    /* Direcciones completas o páginas del propio sitio (por ejemplo demos/orion/) */
    if(!a||!/^(https?:|[a-z0-9-]+\/)/i.test(a.getAttribute('href')||''))return;
    e.preventDefault();open(a);
  });
})();
