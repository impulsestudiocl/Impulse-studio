// Generado con node herramientas/catalogo-webpay.cjs
const catalog = [
  {
    "id": "landing",
    "name": "Impulse Landing",
    "price": 99990,
    "max": 1,
    "included": []
  },
  {
    "id": "negocio",
    "name": "Impulse Negocio",
    "price": 179990,
    "max": 1,
    "included": [
      "catalogo",
      "webpay"
    ]
  },
  {
    "id": "tienda",
    "name": "Impulse Prime",
    "price": 299990,
    "max": 1,
    "included": [
      "catalogo",
      "webpay",
      "carrito",
      "pedidos",
      "correos",
      "panel"
    ]
  },
  {
    "id": "seccion",
    "name": "Sección adicional",
    "price": 10000,
    "max": 20
  },
  {
    "id": "pagina",
    "name": "Página adicional",
    "price": 15000,
    "max": 20
  },
  {
    "id": "logo",
    "name": "Diseño de logotipo básico",
    "price": 10000,
    "max": 1
  },
  {
    "id": "animaciones",
    "name": "Animaciones avanzadas",
    "price": 20000,
    "max": 1
  },
  {
    "id": "banner",
    "name": "Banner personalizado",
    "price": 10000,
    "max": 20
  },
  {
    "id": "catalogo",
    "name": "Catálogo digital básico",
    "price": 30000,
    "max": 1
  },
  {
    "id": "webpay",
    "name": "Integración Webpay estándar",
    "price": 50000,
    "max": 1
  },
  {
    "id": "carrito",
    "name": "Carrito de compras",
    "price": 50000,
    "max": 1,
    "requires": [
      "catalogo",
      "webpay"
    ]
  },
  {
    "id": "productos10",
    "name": "Carga de 10 productos adicionales",
    "price": 10000,
    "max": 20,
    "requires": [
      "catalogo"
    ]
  },
  {
    "id": "inventario",
    "name": "Gestión de inventario",
    "price": 50000,
    "max": 1,
    "requires": [
      "catalogo"
    ]
  },
  {
    "id": "pedidos",
    "name": "Gestión de pedidos",
    "price": 80000,
    "max": 1,
    "requires": [
      "carrito"
    ]
  },
  {
    "id": "reservas",
    "name": "Sistema de reservas",
    "price": 40000,
    "max": 1
  },
  {
    "id": "chatbot",
    "name": "Chatbot básico",
    "price": 20000,
    "max": 1
  },
  {
    "id": "correos",
    "name": "Correos automatizados",
    "price": 20000,
    "max": 1
  },
  {
    "id": "multidioma",
    "name": "Sitio multidioma",
    "price": 15000,
    "max": 1
  },
  {
    "id": "login",
    "name": "Registro e inicio de sesión",
    "price": 40000,
    "max": 1
  },
  {
    "id": "cotizador",
    "name": "Cotizador automático",
    "price": 50000,
    "max": 1
  },
  {
    "id": "seo",
    "name": "SEO avanzado inicial",
    "price": 40000,
    "max": 1
  }
];


function quote({plan, extras, clp}) {
  const base = catalog.find(x=>x.included && x.id===plan);
  if (!base || !extras || typeof extras!=='object' || Array.isArray(extras)) return;
  const lines = [{name:base.name, price:base.price}];
  for (const [id,n] of Object.entries(extras)) {
    const x = catalog.find(x=>!x.included && x.id===id);
    if (!x || base.included.includes(id) || !Number.isInteger(n) || n<1 || n>x.max) return;
    if (x.requires?.some(r=>!base.included.includes(r) && !Object.hasOwn(extras,r))) return;
    // Una mejora reemplaza a su versión básica: no se aceptan las dos y, si el plan trae la básica, se descuenta.
    if (x.upgrade && extras[x.upgrade]) return;
    const basic = x.upgrade && base.included.includes(x.upgrade) ? catalog.find(y=>y.id===x.upgrade).price : 0;
    lines.push({name:x.name+' × '+n,price:(x.price-basic)*n});
  }
  const total = lines.reduce((s,x)=>s+x.price,0);
  if (total!==clp || !Number.isSafeInteger(total) || total<=0) return;
  const amount = Math.floor(total/2);
  return {total,amount,balance:total-amount};
}


const site = 'https://impulsestudio.cl';
const headers = {'Access-Control-Allow-Origin':site,'Access-Control-Allow-Headers':'content-type',
  'Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store','Referrer-Policy':'no-referrer'};
const send = (data,status=200)=>Response.json(data,{headers,status});
const back = (id='unknown')=>new Response(null,{status:303,headers:{...headers,Location:site+'/#webpay='+id}});
const digest = async t=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))),x=>x.toString(16).padStart(2,'0')).join('');
const valid = t=>typeof t==='string' && /^[a-zA-Z0-9_-]{32,128}$/.test(t);

async function handler(req){
  const env=k=>Deno.env.get(k);
  const base=env('SUPABASE_URL'), key=env('SUPABASE_SERVICE_ROLE_KEY');
  const mode=env('WEBPAY_MODE') || 'off';
  // Pausa mantiene el retorno de órdenes reales ya emitidas.
  const live=['validacion','live','pausa'].includes(mode);
  // Transbank public simulator only. Never reuse simulator defaults in production.
  const code=live?env('WEBPAY_LIVE_CODE')?.trim():'597055555532';
  const secret=live?env('WEBPAY_LIVE_KEY')?.trim():'579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C';
  const host=live?'https://webpay3g.transbank.cl':'https://webpay3gint.transbank.cl';
  const path=new URL(req.url).pathname;
  const callback=path.endsWith('/return');
  async function db(filter,method='GET',data){
    const r=await fetch(base+'/rest/v1/impulse_webpay?'+filter,{
      method,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'},
      redirect:'error',body:JSON.stringify(data),signal:AbortSignal.timeout(6000)});
    if(!r.ok) throw Error('Storage');
    return (await r.json())[0];
  }
  async function tbk(method,token='',data){
    const r=await fetch(host+'/rswebpaytransaction/api/webpay/v1.2/transactions'+(token?'/'+token:''),{
      method,headers:{'Tbk-Api-Key-Id':code,'Tbk-Api-Key-Secret':secret,'Content-Type':'application/json'},
      redirect:'error',body:JSON.stringify(data),signal:AbortSignal.timeout(12000)});
    if(!r.ok) throw Error('Gateway');
    return r.json();
  }
  let order;
  try{
    if(req.method==='OPTIONS') return new Response(null,{headers});
    if(!base||!key||!code||!secret||(!live && mode!=='test')||
       (live && (!/^[0-9]{12}$/.test(code)||code==='597055555532'))) return callback?back():send({},503);
    const merchant=await digest(code);
    // El resultado solo vale para el comercio que efectuó la prueba.
    // Verificar también que existan todas las columnas usadas al confirmar el pago.
    const validated=async()=>!!await db(
      'select=buy_order,session_id,token_hash,authorization,paid_at,installments,payment_type'+
      '&live=eq.true&state=eq.paid&amount=eq.50&cart->>kind=eq.validation&cart->>merchant=eq.'+merchant+'&limit=1'
    );
    if(callback){
      const form=req.method==='POST'?await req.formData():new URL(req.url).searchParams;
      const token=form.get('token_ws')||form.get('TBK_TOKEN');
      if(!valid(token)) return back();
      const filter='token_hash=eq.'+await digest(token)+'&live=eq.'+live;
      order=await db(filter);
      if(!order || (order.cart?.merchant && order.cart.merchant!==merchant)) return back();
      if(order.state==='pending' && !form.get('token_ws')){
        if(form.get('TBK_ORDEN_COMPRA')!==order.buy_order || form.get('TBK_ID_SESION')!==order.session_id) return back();
        await db(filter+'&state=eq.pending','PATCH',{state:'cancelled'});
        return back(order.session_id);
      }
      const claim=order.state==='pending' && await db(filter+'&state=eq.pending','PATCH',{state:'processing'});
      if(claim || order.state==='processing'){
        let tx;
        try{tx=await tbk(claim?'PUT':'GET',token);}
        catch{tx=await tbk('GET',token);}
        if(tx.buy_order===order.buy_order && tx.session_id===order.session_id && tx.amount===order.amount){
          if(tx.status==='AUTHORIZED' && tx.response_code===0 && tx.authorization_code){
            await db(filter+'&state=eq.processing','PATCH',{state:'paid',authorization:tx.authorization_code,paid_at:tx.transaction_date||new Date().toISOString(),
              installments:Number.isInteger(tx.installments_number)?tx.installments_number:0,payment_type:typeof tx.payment_type_code==='string'?tx.payment_type_code.slice(0,4):null});
          }else if(tx.status==='FAILED'){
            await db(filter+'&state=eq.processing','PATCH',{state:'failed'});
          }
        }
      }
      return back(order.session_id);
    }
    if(req.method!=='POST'||req.headers.get('origin')!==site) return send({},403);
    const input=await req.json().catch(()=>null);
    if(input?.action==='status' && typeof input.id==='string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(input.id)){
      const row=await db('session_id=eq.'+input.id);
      if(!row) return send({},404);
      const {state,amount,buy_order,authorization,paid_at,live,installments}=row;
      const balance=row.cart?.kind==='deposit' ? row.cart.balance : null;
      return send({state,amount,buy_order,authorization,paid_at,live,installments,balance,validation:row.cart?.kind==='validation'});
    }
    if(!input || typeof input!=='object' || Array.isArray(input)) return send({},400);
    if(input.action==='availability') {
      return send({sales:mode==='live' && await validated(),
        validation:mode==='validacion' && /^[a-f0-9]{32}$/i.test(env('WEBPAY_VALIDATION_PASS')?.trim()||'') && !await validated()});
    }
    const session_id=crypto.randomUUID();
    let buy_order='IS'+crypto.randomUUID().replaceAll('-','').slice(0,22);
    let amount,cart;
    if(input.action==='validate50'){
      // Una orden por código temporal. Nunca se acepta el precio o un plan del cliente.
      const pass=env('WEBPAY_VALIDATION_PASS')?.trim();
      if(mode!=='validacion'||!pass||!/^[a-f0-9]{32}$/i.test(pass)||
         typeof input.pass!=='string'||input.pass.length!==32||
         await digest(input.pass)!==await digest(pass)) return send({},403);
      if(input.confirm!==50 || Object.keys(input).length!==3) return send({},400);
      buy_order='IV'+(await digest('validation:'+merchant+':'+pass)).slice(0,22);
      if(await validated() || await db('select=buy_order&buy_order=eq.'+buy_order)) return send({},409);
      amount=50;
      cart={kind:'validation',merchant,total:50};
    }else{
      if(!['quote','create'].includes(input.action)) return send({},400);
      if(live && (mode!=='live' || !await validated())) return send({},403);
      const pricing=quote(input);
      if(!pricing) return send({},400);
      if(input.action==='quote') return send({...pricing,live});
      amount=pricing.amount;
      if(input.live!==live||input.deposit!==amount) return send({},400);
      cart={plan:input.plan,extras:input.extras,kind:'deposit',total:pricing.total,balance:pricing.balance,merchant};
    }
    const {token,url}=await tbk('POST','',{buy_order,session_id,amount,return_url:base+'/functions/v1/webpay/return'});
    if(!valid(token)||new URL(url).origin!==host) return send({},502);
    if(!await db('','POST',{buy_order,session_id,amount,cart,token_hash:await digest(token),live})) throw Error();
    return send({url,token,buy_order,amount,live,validation:cart.kind==='validation'});
  }catch{return callback?back(order?.session_id):send({},502);}
}

Deno.serve(handler);
