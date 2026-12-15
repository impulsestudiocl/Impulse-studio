/* Cambiar enabled a false para desactivar la campaña. Fechas ISO en hora de Santiago. */
(function () {
  'use strict';
  var config = {enabled:true,start:'2026-12-01',end:'2026-12-31',timeZone:'America/Santiago'};
  var root=document.documentElement;
  function dateKey(now){
    var parts=new Intl.DateTimeFormat('en-CA',{timeZone:config.timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
    var values={};parts.forEach(function(p){values[p.type]=p.value;});return values.year+'-'+values.month+'-'+values.day;
  }
  function refresh(now){
    var date=dateKey(now||new Date()), preview=new URLSearchParams(location.search).get('navidad')==='1';
    var active=config.enabled && date>=config.start && date<=config.end;
    root.dataset.holiday=active?'active':preview?'preview':'off';
    return root.dataset.holiday;
  }
  window.ImpulseHoliday={config:config,refresh:refresh};
  try{refresh();}catch(e){root.dataset.holiday='off';}
})();
