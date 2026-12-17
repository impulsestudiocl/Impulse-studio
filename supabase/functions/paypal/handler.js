import catalog from './catalog.js';

function quote({plan, extras, clp}) {
  const base = catalog.find(x=>x.included && x.id===plan);
  if (!base || !extras || typeof extras!=='object' || Array.isArray(extras)) return;
  const lines = [{name:base.name, price:base.price}];
  for (const [id,n] of Object.entries(extras)) {
    const x = catalog.find(x=>!x.included && x.id===id);
    if (!x || base.included.includes(id) || !Number.isInteger(n) || n<1 || n>x.max) return;
    lines.push({name:x.name+' × '+n,price:x.price*n});
  }
  if (lines.reduce((s,x)=>s+x.price,0)===clp) return lines;
}

export default async function handler(req) {
  const env = k=>Deno.env.get('PAYPAL_'+k);
  const site = env('SITE') || 'https://impulsastudio.app';
  const headers = {'Access-Control-Allow-Origin':site,'Access-Control-Allow-Headers':'content-type',
    'Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store'};
  const send = (data,status=200)=>Response.json(data,{headers,status});
  if(req.headers.get('origin')!==site) return send({},403);
  if(req.method==='OPTIONS') return new Response(null,{headers});
  if(req.method!=='POST') return send({},405);
  const live = env('MODE')==='live';
  const host = live?'https://api-m.paypal.com':'https://api-m.sandbox.paypal.com';
  const rate = Number(env('CLP_PER_USD'));
  const client = env('CLIENT_ID'), secret = env('CLIENT_SECRET');
  if(!client || !secret || !Number.isFinite(rate) || rate<1 || rate>100000) return send({},503);
  const input = await req.json().catch(()=>null);
  if(!input) return send({},400);
  const {action,id} = input;
  const lines = quote(input);
  if(action==='capture') {
    if(typeof id!=='string'|| !/^[A-Z0-9]{10,32}$/.test(id)) return send({},400);
  } else if(!lines || !['quote','create'].includes(action)) return send({},400);
  const value = (Math.round(input.clp*100/rate)/100).toFixed(2);
  if(action==='quote') return send({value,rate,live});
  if(action==='create' && (input.value!==value || input.live!==live)) return send({},409);
  try {
    const token = await fetch(host+'/v1/oauth2/token',{method:'POST',
      headers:{Authorization:'Basic '+btoa(client+':'+secret),'Content-Type':'application/x-www-form-urlencoded'},
      body:'grant_type=client_credentials'}).then(r=>r.json());
    if(!token.access_token) throw Error();
    async function orders(path,body,key) {
      const r = await fetch(host+'/v2/checkout/orders'+path,{
        method:body?'POST':'GET',headers:{Authorization:'Bearer '+token.access_token,
          'Content-Type':'application/json',Prefer:'return=representation',
          ...(key?{'PayPal-Request-Id':key}:{})},body:JSON.stringify(body)});
      if(!r.ok) throw Error();
      return r.json();
    }
    const bytes = new TextEncoder();
    const key = await crypto.subtle.importKey('raw',bytes.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
    const payload = (order,amount)=>bytes.encode(['impulse',site,order,amount].join('|'));
    if(action==='create') {
      let cents = Math.round(input.clp*100/rate);
      const items = lines.map(({name,price},i)=>{
        const cost = i===lines.length-1?cents:Math.round(price*100/rate);
        cents-=cost;
        return {name,quantity:'1',category:'DIGITAL_GOODS',unit_amount:{currency_code:'USD',value:(cost/100).toFixed(2)}};
      });
      const total = {currency_code:'USD',value};
      const order = await orders('',{intent:'CAPTURE',purchase_units:[{
        description:'Impulse Studio · '+lines[0].name+' · CLP '+input.clp,
        items,amount:{...total,breakdown:{item_total:total}}}],
        payment_source:{paypal:{experience_context:{shipping_preference:'NO_SHIPPING',user_action:'PAY_NOW',
          return_url:site+'/?paypal=ok',cancel_url:site+'/?paypal=cancel'}}}},crypto.randomUUID());
      const url = new URL(order.links.find(x=>['payer-action','approve'].includes(x.rel)).href);
      if(url.origin!==(live?'https://www.paypal.com':'https://www.sandbox.paypal.com')) throw Error();
      const sig = await crypto.subtle.sign('HMAC',key,payload(order.id,value));
      return send({id:order.id,url:url.href,value,sig:btoa(String.fromCharCode(...new Uint8Array(sig)))});
    }
    if(!await crypto.subtle.verify('HMAC',key,Uint8Array.from(atob(input.sig),c=>c.charCodeAt(0)),payload(id,input.value))) return send({},403);
    let order = await orders('/'+id);
    const unit = order.purchase_units[0];
    if(order.id!==id || unit.amount.currency_code!=='USD'||unit.amount.value!==input.value) throw Error();
    if(order.status==='APPROVED') order = await orders('/'+id+'/capture',{},'impulse-'+id);
    const capture = order.purchase_units[0].payments?.captures?.[0];
    if(order.id!==id || order.status!=='COMPLETED'||capture?.status!=='COMPLETED'||
       capture.amount.currency_code!=='USD'||capture.amount.value!==input.value || !capture.id) return send({},409);
    return send({receipt:capture.id,value:input.value,live});
  } catch { return send({},502); }
}
