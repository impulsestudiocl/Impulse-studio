// Node 20+. Todo en memoria, sin credenciales ni solicitudes externas.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {webcrypto:crypto} = require('node:crypto');
const root = path.resolve(__dirname,'..');
const source = fs.readFileSync(path.join(root,'supabase/functions/webpay/index.ts'),'utf8');
const site = 'https://impulsestudio.cl';
const api = 'https://project.invalid';
const endpoint = api+'/functions/v1/webpay';
const pass = crypto.randomUUID().replaceAll('-','');
const verify = {action:'validate50',pass,confirm:50};
const quote = {action:'quote',plan:'landing',extras:{},clp:99990};
const sale = {...quote,action:'create',live:true,deposit:49995};
function fixture(mode='validacion'){
  const env = {WEBPAY_MODE:mode,WEBPAY_LIVE_CODE:'000000000001',WEBPAY_LIVE_KEY:'fake',
    WEBPAY_VALIDATION_PASS:pass,SUPABASE_URL:api,SUPABASE_SERVICE_ROLE_KEY:'mock'};
  const rows=[], calls=[], transactions=new Map(), options={};
  let handle;
  async function mock(url,{method,body,headers}){
    const u=new URL(url), data=body && JSON.parse(body);
    if (u.origin===api && u.pathname==='/rest/v1/impulse_webpay'){
      if(method==='POST'){
        if(rows.some(r=>r.buy_order===data.buy_order)) return new Response(null,{status:409});
        rows.push({...data,state:'pending'});
        return Response.json([rows.at(-1)]);
      }
      const found=rows.filter(row=>[...u.searchParams].every(([key,value])=>{
        if(['select','limit'].includes(key)) return true;
        const prop=key.split('->>').reduce((r,k)=>r?.[k],row);
        return value==='eq.'+prop;
      }));
      if(method==='PATCH') found.forEach(row=>Object.assign(row,data));
      return Response.json(found);
    }
    const live=u.host==='webpay3g.transbank.cl';
    if(!live && u.host!=='webpay3gint.transbank.cl') throw Error('Red no permitida');
    if(live && headers['Tbk-Api-Key-Secret']!=='fake') throw Error('Clave equivocada');
    calls.push({method,live,data});
    if(method==='POST'){
      const token=crypto.randomUUID().replaceAll('-','');
      transactions.set(token,data);
      return Response.json({token,url:options.url||u.origin+'/webpay'});
    }
    if(method==='PUT' && options.timeout) throw Error('Timeout');
    const tx=transactions.get(u.pathname.split('/').pop());
    return Response.json({...tx,status:'AUTHORIZED',response_code:0,authorization_code:'123456',
      transaction_date:'2026-12-30T12:00:00Z',installments_number:1,payment_type_code:'VD',...options.tx});
  }
  vm.runInNewContext(source,{Deno:{serve:fn=>handle=fn,env:{get:k=>env[k]}},URL,Response,crypto,TextEncoder,AbortSignal,fetch:mock});
  async function call(input,origin=site){
    const r=await handle(new Request(endpoint,{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(input)}));
    return {status:r.status,...await r.json()};
  }
  const back=(token,abort=false)=>handle(new Request(endpoint+'/return',{method:'POST',body:new URLSearchParams(abort?
    {TBK_TOKEN:token,TBK_ORDEN_COMPRA:rows.at(-1).buy_order,TBK_ID_SESION:rows.at(-1).session_id}:{token_ws:token})}));
  async function activate(){
    const c=await call(verify);assert.equal(c.status,200);
    await back(c.token);assert.equal(rows[0].state,'paid');
    env.WEBPAY_MODE='live';
  }
  return {env,rows,calls,options,call,back,activate};
}
test('Sin configuración, con origen ajeno y sin clave no hay órdenes',async()=>{
  const f=fixture('off');
  assert.equal((await f.call(verify)).status,503);
  f.env.WEBPAY_MODE='validacion';
  assert.equal((await f.call(verify,'https://example.invalid')).status,403);
  delete f.env.WEBPAY_LIVE_KEY;
  assert.equal((await f.call(verify)).status,503);
  assert.equal(f.calls.length,0);
});
test('Validación bloquea anticipos, códigos ajenos y montos modificados',async()=>{
  const f=fixture();
  for(const i of [sale,quote,{...verify,pass:'0'.repeat(32)},{...verify,confirm:1},{...verify,plan:'landing'}])
    assert.ok((await f.call(i)).status>=400);
  assert.equal(f.calls.length,0);
});
test('Una orden real de 50, sin plan ni saldo, con retorno y comprobante separados',async()=>{
  const f=fixture();
  assert.equal((await f.call({action:'availability'})).validation,true);
  const c=await f.call(verify);
  assert.equal(c.amount,50);assert.equal(c.live,true);assert.equal(c.validation,true);
  assert.equal(f.calls[0].data.return_url,endpoint+'/return');
  assert.equal(f.calls[0].data.amount,50);
  assert.equal(f.rows[0].cart.kind,'validation');
  assert.ok(!JSON.stringify(f.rows).includes(c.token)&&!JSON.stringify(f.rows).includes(pass));
  assert.equal((await f.call(verify)).status,409);
  const r=await f.back(c.token);
  const id=f.rows[0].session_id;
  assert.equal(r.headers.get('location'),site+'/#webpay='+id);
  const receipt=await f.call({action:'status',id});
  assert.equal(receipt.balance,null);assert.equal(receipt.state,'paid');assert.equal(receipt.validation,true);
  assert.equal((await f.call({action:'availability'})).sales,false);
  assert.equal((await f.call(verify)).status,409);
  assert.equal((await f.call(sale)).status,403);
});
test('No se puede saltar la validación cambiando a live',async()=>{
  const f=fixture('live');
  assert.equal((await f.call(sale)).status,403);
  assert.equal((await f.call(verify)).status,403);
  assert.equal((await f.call({action:'availability'})).sales,false);
  assert.equal(f.calls.length,0);
});
test('Aprobación y cambio manual a live habilitan solo ese comercio',async()=>{
  const f=fixture();await f.activate();
  assert.equal((await f.call({action:'availability'})).sales,true);
  assert.equal((await f.call(verify)).status,403);
  f.env.WEBPAY_LIVE_CODE='000000000002';
  assert.equal((await f.call(sale)).status,403);
});
for(const [plan,clp,deposit,extras] of [['landing',99990,49995,{}],['negocio',179990,89995,{}],['tienda',299990,149995,{}],['negocio',214990,107495,{logo:1,multidioma:1,seccion:1}]]){
  test('50% de '+plan+' por '+deposit,async()=>{
    const f=fixture();await f.activate();
    const input={...sale,plan,clp,deposit,extras};
    assert.equal((await f.call({...input,action:'quote'})).amount,deposit);
    const c=await f.call(input);
    assert.equal(c.amount,deposit);assert.equal(c.validation,false);
    assert.equal(f.calls.at(-1).data.amount,deposit);
    await f.back(c.token);
    const row=await f.call({action:'status',id:f.rows.at(-1).session_id});
    assert.equal(row.state,'paid');assert.equal(row.balance,clp-deposit);
  });
}
test('Excluye extras no cotizables, incluidos o sin requisitos, cantidades y precios incorrectos',async()=>{
  const f=fixture();await f.activate();
  for(const edit of [{clp:100,deposit:50},{deposit:50},{live:false},{extras:{carrito:1},clp:149990,deposit:74995},
    {extras:{webpayMedida:1}},{extras:{logo:2}},{plan:'negocio',extras:{webpay:1}},{plan:'actual'}])
    assert.equal((await f.call({...sale,...edit})).status,400);
  assert.equal(f.rows.length,1);
});
test('Reintento de retorno y respuesta lenta no duplican la confirmación',async()=>{
  const f=fixture();f.options.timeout=true;
  const c=await f.call(verify);await f.back(c.token);await f.back(c.token);
  assert.deepEqual(f.calls.map(x=>x.method),['POST','PUT','GET']);assert.equal(f.rows[0].state,'paid');
});
test('Rechazo, cancelación y datos inconsistentes nunca activan ventas',async()=>{
  for(const tx of [null,{status:'FAILED'},{amount:100},{session_id:'otra'},{buy_order:'otra'},{response_code:-1},{authorization_code:''}]){
    const f=fixture();f.options.tx=tx;
    const c=await f.call(verify);await f.back(c.token,!tx);
    assert.equal(f.rows[0].state,!tx?'cancelled':tx.status?'failed':'processing');
    f.env.WEBPAY_MODE='live';assert.equal((await f.call(sale)).status,403);
  }
});
test('Pausa bloquea nuevas ventas pero permite finalizar la orden anterior',async()=>{
  const f=fixture();await f.activate();const c=await f.call(sale);
  f.env.WEBPAY_MODE='pausa';await f.back(c.token);
  assert.equal(f.rows.at(-1).state,'paid');assert.equal((await f.call(sale)).status,403);
});
test('Simulador aislado y destino de redirección verificado',async()=>{
  const f=fixture('test');assert.equal((await f.call(verify)).status,403);
  const c=await f.call({...sale,live:false});assert.equal(c.live,false);
  assert.equal(new URL(c.url).hostname,'webpay3gint.transbank.cl');
  f.options.url='https://example.invalid';
  assert.equal((await f.call({...sale,live:false})).status,502);
});

// Ejecuta el cotizador real con un DOM mínimo y la misma función en memoria.
async function screen(f,search='',hash=''){
  const tags={},sent=[],stored=[];
  const noop=()=>{};
  function element(tag){
    const children={}, node={tag,style:{},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},
      setAttribute:noop,removeAttribute:noop,remove:noop,before:noop,focus:noop,
      addEventListener:(name,fn)=>node[name]=fn,removeEventListener:noop,
      appendChild:child=>node.child=child,append:child=>node.child=child,
      showModal:()=>node.open=true,submit:()=>sent.push(node),
      querySelector:q=>q.startsWith('.px-x[')||q==='#pxAsk'?null:children[q] ||= element('item'),
      querySelectorAll:q=>q==='button'?[node.go=element('button'),element('button')]:[]};
    return tags[tag]=node;
  }
  const app=element('app'),document={body:element('body'),getElementById:id=>id==='preciosApp'?app:null,
    createElement:element,querySelector:()=>null,dispatchEvent:noop,addEventListener:noop};
  const ctx=vm.createContext({document,URL,URLSearchParams,Event,AbortSignal,location:{search,hash,pathname:'/'},
    sessionStorage:{getItem:()=>null,setItem:(k,v)=>stored.push(v)},history:{replaceState:noop},
    setTimeout:noop,matchMedia:()=>({matches:false,addEventListener:noop}),IMPULSE:{},
    fetch:async(url,opts)=>{
      assert.ok(url.endsWith('/functions/v1/webpay'));
      const {status,...data}=await f.call(JSON.parse(opts.body));return Response.json(data,{status});
    }});
  ctx.window=ctx;
  for(const file of ['config/sitio.js','config/precios.js','assets/js/precios.js'])
    vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
  const settle=()=>new Promise(resolve=>setTimeout(resolve,30));
  await settle();
  return {app,tags,sent,stored,settle,box:tags.dialog,button:app.querySelector('#pxWebpay'),message:()=>tags.dialog.querySelector('p').textContent};
}
test('Interfaz simulada · prueba real separada y comprobante sin saldo',async()=>{
  const f=fixture(), ui=await screen(f,'?webpay=validar');
  assert.match(ui.message(),/\$50 CLP reales/);assert.equal(ui.sent.length,0);
  ui.tags.input.value=pass;await ui.box.go.onclick();
  assert.equal(ui.sent.length,1);assert.equal(ui.sent[0].child.name,'token_ws');
  assert.equal(ui.sent[0].method,'POST');assert.equal(new URL(ui.sent[0].action).host,'webpay3g.transbank.cl');
  assert.ok(!ui.stored.join('').includes(pass));
  await f.back(ui.sent[0].child.value);
  const receipt=await screen(f,'','#webpay='+f.rows[0].session_id);
  assert.match(receipt.message(),/Prueba de \$50 · Pago confirmado/);
  assert.doesNotMatch(receipt.message(),/Saldo|Anticipo/);
});
test('Interfaz simulada · botón oculto antes de la aprobación, anticipo y saldo después',async()=>{
  const f=fixture();
  const pick=async ui=>{ui.app.change({target:{name:'pxPlan',value:'negocio'}});await ui.settle()};
  const initial=await screen(f);await pick(initial);assert.ok(initial.button.hidden);
  await f.activate();
  const ui=await screen(f);await pick(ui);assert.equal(ui.button.hidden,false);
  ui.app.click({target:{closest:q=>q==='#pxWebpay'?ui.button:null}});
  await ui.settle();assert.match(ui.message(),/Anticipo hoy .*89\.995/);
  await ui.box.go.onclick();assert.equal(ui.sent.length,1);
  await f.back(ui.sent[0].child.value);
  const receipt=await screen(f,'','#webpay='+f.rows.at(-1).session_id);
  assert.match(receipt.message(),/Anticipo confirmado/);assert.match(receipt.message(),/Saldo al aprobar .*89\.995/);
});
