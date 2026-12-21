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
    "max": 1
  },
  {
    "id": "productos10",
    "name": "Carga de 10 productos adicionales",
    "price": 10000,
    "max": 20
  },
  {
    "id": "inventario",
    "name": "Gestión de inventario",
    "price": 50000,
    "max": 1
  },
  {
    "id": "pedidos",
    "name": "Gestión de pedidos",
    "price": 80000,
    "max": 1
  },
  {
    "id": "despacho",
    "name": "Integración con empresa de despacho",
    "price": 80000,
    "max": 1
  },
  {
    "id": "webpayMedida",
    "name": "Integración Webpay a medida",
    "price": 100000,
    "max": 1,
    "upgrade": "webpay"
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
    "id": "panel",
    "name": "Panel administrativo personalizado",
    "price": 80000,
    "max": 1
  },
  {
    "id": "chatbotIA",
    "name": "Chatbot con inteligencia artificial",
    "price": 100000,
    "max": 1,
    "upgrade": "chatbot"
  },
  {
    "id": "seo",
    "name": "SEO avanzado inicial",
    "price": 40000,
    "max": 1
  },
  {
    "id": "auditoria",
    "name": "Auditoría web",
    "price": 15000,
    "max": 1
  },
  {
    "id": "velocidad",
    "name": "Optimización de velocidad",
    "price": 30000,
    "max": 1
  },
  {
    "id": "migracion",
    "name": "Migración de sitio web",
    "price": 30000,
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
    // Una mejora reemplaza a su versión básica: no se aceptan las dos y, si el plan trae la básica, se descuenta.
    if (x.upgrade && extras[x.upgrade]) return;
    const basic = x.upgrade && base.included.includes(x.upgrade) ? catalog.find(y=>y.id===x.upgrade).price : 0;
    lines.push({name:x.name+' × '+n,price:(x.price-basic)*n});
  }
  if (lines.reduce((s,x)=>s+x.price,0)===clp) return lines;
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
  const live=env('WEBPAY_MODE')==='live';
  const prefix=live?'WEBPAY_LIVE_':'WEBPAY_TEST_';
  // Transbank public simulator only. Never reuse simulator defaults in production.
  const code=live?env(prefix+'CODE'):'597055555532';
  const secret=live?env(prefix+'KEY'):'579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C';
  const host=live?'https://webpay3g.transbank.cl':'https://webpay3gint.transbank.cl';
  const path=new URL(req.url).pathname;
  const callback=path.endsWith('/return');
  async function db(filter,method='GET',data){
    const r=await fetch(base+'/rest/v1/impulse_webpay?'+filter,{
      method,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'},
      body:JSON.stringify(data),signal:AbortSignal.timeout(6000)});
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
    if(!base||!key||!code||!secret) return callback?back():send({},503);
    if(callback){
      const form=req.method==='POST'?await req.formData():new URL(req.url).searchParams;
      const token=form.get('token_ws')||form.get('TBK_TOKEN');
      if(!valid(token)) return back();
      const filter='token_hash=eq.'+await digest(token)+'&live=eq.'+live;
      order=await db(filter);
      if(!order) return back();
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
    if(input?.action==='status' && /^[0-9a-f-]{36}$/.test(input.id)){
      const row=await db('session_id=eq.'+input.id);
      if(!row) return send({},404);
      const {state,amount,buy_order,authorization,paid_at,live,installments}=row;
      return send({state,amount,buy_order,authorization,paid_at,live,installments});
    }
    if(!input || !quote(input)) return send({},400);
    const {plan,extras,clp:amount}=input;
    if(input.action==='quote') return send({amount,live});
    if(input.action!=='create'||input.live!==live) return send({},400);
    const session_id=crypto.randomUUID(), buy_order='IS'+crypto.randomUUID().replaceAll('-','').slice(0,22);
    const {token,url}=await tbk('POST','',{buy_order,session_id,amount,return_url:base+'/functions/v1/webpay/return'});
    if(!valid(token)||new URL(url).origin!==host) return send({},502);
    if(!await db('','POST',{buy_order,session_id,amount,cart:{plan,extras},token_hash:await digest(token),live})) throw Error();
    return send({url,token,buy_order});
  }catch{return callback?back(order?.session_id):send({},502);}
}

Deno.serve(handler);
