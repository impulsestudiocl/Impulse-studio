/* Interactive collection filter and quote hand-off. No automatic submissions. */
(function(){
  'use strict';
  var I=window.IMPULSE, grid=document.querySelector('.collection-grid');
  if(!grid) return;
  var filters=Array.from(document.querySelectorAll('[data-filter-collection]'));
  var cards=Array.from(grid.querySelectorAll('[data-collection]'));
  filters.forEach(function(button){button.addEventListener('click',function(){
    var filter=button.dataset.filterCollection;
    filters.forEach(function(b){b.setAttribute('aria-pressed',String(b===button));});
    cards.forEach(function(card){card.hidden=filter!=='all'&&card.dataset.collection!==filter;});
    grid.classList.toggle('is-filtered',filter!=='all');
  });});
  document.addEventListener('click',function(event){
    var a=event.target.closest('[data-collection-quote]'); if(!a) return;
    var label=a.dataset.collectionQuote, field=document.getElementById('message');
    if(I&&I.quote&&I.quote.setMode) I.quote.setMode('rapida');
    if(I&&I.quickPreselect) I.quickPreselect('web');
    if(field){
      var prefix=I&&I.lang==='en'?'I am interested in: ':'Me interesa: ';
      var old=field.value.trim();
      // Preserve an existing personal message; replace only our own previous generated line.
      var rest=old.replace(/^(?:Me interesa: |I am interested in: |Oferta Navidad 2026: |Holiday 2026 offer: )[^\n]*(?:\n|$)/,'').trim();
      field.value=prefix+label+'.'+(rest?'\n'+rest:'\n');
      field.dispatchEvent(new Event('input',{bubbles:true}));
    }
    if(I&&I.track) I.track('cta_click',{ubicacion:'web_collection',coleccion:label});
  });
})();
