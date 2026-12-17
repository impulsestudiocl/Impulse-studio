(function(I){
  'use strict';
  const tr = (es,en)=>I.lang==='en'?en:es;
  const endpoint = I.sitio.envioDirecto.url.replace(/enviar-solicitud$/, 'paypal');
  const box = document.createElement('dialog');
  box.className='pp-box';
  box.setAttribute('aria-label','Impulse Studio · PayPal');
  box.innerHTML='<strong>Impulse Studio · PayPal</strong><p role="status"></p><button type="button" hidden></button><button type="button"></button>';
  document.body.append(box);
  const [next,close] = box.querySelectorAll('button');
  close.onclick=()=>box.close();
  function show(text,action,label){
    box.querySelector('p').textContent=text;
    next.hidden=!action;
    next.onclick=action||null;
    next.textContent=label||tr('Continuar a PayPal','Continue to PayPal');
    close.textContent=tr('Cerrar','Close');
    if(!box.open) box.showModal();
  }
  async function api(action,data){
    const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({...data,action}),signal:AbortSignal.timeout(25000)});
    if(!r.ok) throw Error();
    return r.json();
  }
  const storage=id=>'impulse-paypal-'+id;
  const test=live=>live?'':tr('PRUEBA · Sin cobro real\n','TEST · No real charge\n');
  const waiting=()=>show(tr('Consultando el importe…','Checking amount…'));
  const fail=()=>show(tr('PayPal no está disponible en este momento. Puedes solicitar una cotización o escribirnos por WhatsApp.','PayPal is unavailable. Request a quote or contact us on WhatsApp.'));
  let attempt=0;
  I.paypal=async (cart,name)=>{
    const current=++attempt;
    waiting();
    try{
      const {value,rate,live}=await api('quote',cart);
      if(!box.open||current!==attempt) return;
      show(test(live)+name+'\nCLP '+cart.clp.toLocaleString('es-CL')+'  →  USD '+value+'\n1 USD = '+rate+' CLP\n\n'+
        tr('Pago único del plan y extras seleccionados. No incluye mantención mensual. Continúa solo si ya acordaste este importe con el equipo.',
           'One-time payment for your plan and chosen extras. Monthly maintenance is excluded. Continue only if you agreed on this amount with our team.'),async ()=>{
        show(tr('Abriendo PayPal…','Opening PayPal…'));
        try{
          const {url,...order}=await api('create',{...cart,value,live});
          if(!box.open||current!==attempt) return;
          sessionStorage.setItem(storage(order.id),JSON.stringify(order));
          location.assign(url);
        }catch{if(box.open&&current===attempt) fail();}
      });
    }catch{if(box.open&&current===attempt) fail();}
  };
  const params=new URLSearchParams(location.search), result=params.get('paypal'), id=params.get('token');
  const clean=()=>history.replaceState(null,'',location.pathname+'#precios');
  if(result==='cancel'){
    clean();
    show(tr('Cancelaste el pago. Puedes volver a elegir tu plan.','Payment canceled. You can choose your plan again.'));
  }
  async function confirmPayment(){
    show(tr('Verificando el pago. Mantén esta ventana abierta…','Verifying payment. Keep this window open…'));
    try{
      const order=JSON.parse(sessionStorage.getItem(storage(id)));
      if(!id||order?.id!==id) throw Error();
      const {receipt,value,live}=await api('capture',order);
      if(!receipt) throw Error();
      sessionStorage.removeItem(storage(id));
      clean();
      show(test(live)+tr('Pago confirmado','Payment confirmed')+' · USD '+value+'\n'+tr('Comprobante','Receipt')+' '+receipt);
    }catch{
      show(tr('No pudimos confirmar el pago. Revisa tu actividad en PayPal antes de volver a pagar. Si necesitas ayuda, envíanos la referencia por WhatsApp.',
        'Payment unconfirmed. Check your PayPal activity before paying again. Contact us with the reference for assistance.')+'\n'+(id||'').slice(0,32),confirmPayment,tr('Verificar de nuevo','Check again'));
    }
  }
  if(result==='ok') confirmPayment();
})(window.IMPULSE);
