const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),adapter=process.argv[3],mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(name==='js/strongholds-online.js'&&adapter?adapter:f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const url='http://127.0.0.1:'+server.address().port;
 const opts={viewport:{width:412,height:915},hasTouch:true,serviceWorkers:'block'};
 const host=await browser.newPage(opts),guest=await browser.newPage(opts),intruder=await browser.newPage(opts),spectator=await browser.newPage(opts);
 const errors=[];const peers=new Map(),links=new Map();let pending=Promise.resolve(),serial=0;
 const deliver=(page,msg)=>page.evaluate(msg=>window.fakeReceive(msg),msg);
 function queue(f){pending=pending.then(f).catch(e=>{errors.push(String(e));});}
 for(const page of [host,guest,intruder,spectator]){
  page.on('pageerror',e=>errors.push(e.message));
  await page.exposeFunction('fakeWire',m=>{
   queue(async()=>{
    if(m.type==='register'){if(peers.has(m.id)&&peers.get(m.id)!==page)return deliver(page,{type:'peerError',error:'unavailable-id'});peers.set(m.id,page);return deliver(page,{type:'peerOpen',id:m.id});}
    if(m.type==='connect'){const other=peers.get(m.target);if(!other)return deliver(page,{type:'peerError',error:'peer-unavailable'});links.set(m.conn,{a:page,b:other,aId:m.id,bId:m.target});await deliver(other,{type:'incoming',conn:m.conn,peer:m.id,meta:m.meta});await deliver(page,{type:'open',conn:m.conn});await deliver(other,{type:'open',conn:m.conn});return;}
    if(m.type==='data'){const l=links.get(m.conn);if(l)return deliver(l.a===page?l.b:l.a,{type:'data',conn:m.conn,data:m.data});}
    if(m.type==='close'){const l=links.get(m.conn);if(!l)return;links.delete(m.conn);await deliver(l.a===page?l.b:l.a,{type:'close',conn:m.conn});}
    if(m.type==='destroy'){if(peers.get(m.id)===page)peers.delete(m.id);for(const [id,l] of [...links])if(l.a===page||l.b===page){links.delete(id);await deliver(l.a===page?l.b:l.a,{type:'close',conn:id});}}
   });return true;
  });
 }
 async function boot(page){await page.goto(url);await page.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});const nonce=++serial;await page.evaluate(nonce=>{
  class Events{constructor(){this.events={}}on(k,f){(this.events[k]??=[]).push(f)}emit(k,...a){for(const f of this.events[k]||[])f(...a)}}
  const conns=new Map();let peer,peerSeq=0,linkSeq=0;
  class Conn extends Events{constructor(conn,other,label,metadata){super();this.conn=conn;this.peer=other;this.label=label;this.metadata=metadata;this.dataChannel={bufferedAmount:0};this.bufferSize=0;conns.set(conn,this);}send(data){fakeWire({type:'data',conn:this.conn,data})}close(){this.emit('close');fakeWire({type:'close',conn:this.conn});}}
  class Peer extends Events{constructor(id,opts){super();this.id=typeof id==='string'?id:'guest-'+nonce+'-'+(++peerSeq);peer=this;setTimeout(()=>fakeWire({type:'register',id:this.id}),0);}connect(target,opt){const c=new Conn('link-'+nonce+'-'+(++linkSeq),target,opt.label,opt.metadata);fakeWire({type:'connect',id:this.id,target,conn:c.conn,meta:opt});return c;}destroy(){fakeWire({type:'destroy',id:this.id});}}
  window.fakeReceive=m=>{if(m.type==='peerOpen')return peer.emit('open',m.id);if(m.type==='peerError')return peer.emit('error',{type:m.error});if(m.type==='incoming'){const c=new Conn(m.conn,m.peer,m.meta.label,m.meta.metadata);return peer.emit('connection',c);}const c=conns.get(m.conn);if(c)c.emit(m.type,m.data);};
  roomLoadPeer74=async()=>Peer;
 },nonce);}

 for(const p of [host,guest,intruder])await boot(p);
 const sh=p=>p.locator('#strongholds282'),snap=p=>p.evaluate(()=>FormationsStrongholdsOnline282.snapshot()),assertSync=async rev=>{await host.waitForFunction(n=>FormationsStrongholdsOnline282.snapshot()?.revision===n,rev);await guest.waitForFunction(n=>FormationsStrongholdsOnline282.snapshot()?.revision===n,rev);assert.deepEqual((await snap(host)).state,(await snap(guest)).state);};
 async function open(p){await p.getByRole('button',{name:'Alternate Modes',exact:true}).click();await p.getByRole('button',{name:'Strongholds · Prototype',exact:true}).click();await sh(p).waitFor();}
 for(const p of [host,guest,intruder])await open(p);
 await sh(host).locator('[data-sh=host]').tap();await sh(host).getByText('waiting',{exact:true}).waitFor();const code=await sh(host).locator('code').innerText();assert.match(code,/^[A-HJ-NP-Z2-9]{6}$/);
 await sh(guest).locator('[data-sh-code]').fill(code);await sh(guest).locator('[data-sh=join]').tap();await sh(guest).locator('.sh-pool').waitFor();await assertSync(0);assert.equal(await sh(guest).locator('[data-sh=pick]:enabled').count(),0);assert.equal(await sh(host).locator('[data-sh=pick]:enabled').count(),(await snap(host)).state.pool.length);
 await sh(host).locator('[data-sh=pick]:enabled').first().tap();await assertSync(1);assert.equal(await sh(host).locator('[data-sh=pick]:enabled').count(),0);await sh(guest).locator('[data-sh=pick]:enabled').first().tap();await assertSync(2);
 await sh(intruder).locator('[data-sh-code]').fill(code);await sh(intruder).locator('[data-sh=join]').tap();await intruder.waitForFunction(()=>['error','disconnected'].includes(FormationsStrongholdsOnline282.snapshot()?.status));await assertSync(2);
 // Pause by using actual menu, then resume exact guest seat via saved code.
 await sh(guest).locator('[data-sh=exit]').tap();await sh(guest).locator('[data-sh=leave-confirm]').tap();await host.waitForFunction(()=>FormationsStrongholdsOnline282.snapshot()?.status==='disconnected');assert.equal((await snap(host)).revision,2);
 await sh(guest).locator('[data-sh=online-resume]').tap();await sh(guest).locator('.sh-pool').waitFor();await assertSync(2);
 for(let rev=3;rev<=6;rev++){const actor=(await snap(host)).state.current===0?host:guest;await sh(actor).locator('[data-sh=pick]:enabled').first().tap();await assertSync(rev);}
 let rev=6;while((await snap(host)).state.phase!=='orders'){const actor=(await snap(host)).state.current===0?host:guest;await sh(actor).locator('[data-sh=plan-choice]:enabled').first().tap();await assertSync(++rev);assert(rev<40);}
 await sh(host).locator('.sh-order-crew').waitFor();await sh(guest).locator('.sh-order-crew').waitFor();const before=(await snap(host)).state;assert.equal(await sh(host).locator('.sh-order-crew button').count(),3);assert.equal(await sh(guest).locator('.sh-order-crew button').count(),3);
 for(const id of before.picks[0]){await sh(host).locator('[data-sh=order-select][data-id="'+id+'"]').tap();await sh(host).locator('[data-order=guard]').tap();}await sh(host).locator('[data-sh=orders-lock]').tap();await sh(host).getByText('Orders locked',{exact:true}).waitFor();await sh(guest).getByText('Opponent locked',{exact:true}).waitFor();assert.deepEqual((await snap(guest)).state,before);assert.equal((await snap(guest)).ordersLocked[1],false);
 for(const id of before.picks[1]){await sh(guest).locator('[data-sh=order-select][data-id="'+id+'"]').tap();await sh(guest).locator('[data-order=hunt]').tap();}await sh(guest).locator('[data-sh=orders-lock]').tap();await host.waitForFunction(()=>FormationsStrongholdsOnline282.snapshot()?.state.phase==='battle');await guest.waitForFunction(()=>FormationsStrongholdsOnline282.snapshot()?.state.phase==='battle');assert.equal((await snap(guest)).state.orders[before.picks[0][0]],'guard');assert.equal((await snap(host)).state.orders[before.picks[1][0]],'hunt');await host.waitForFunction(n=>FormationsStrongholdsOnline282.snapshot()?.revision>n,rev+1);await guest.waitForFunction(n=>FormationsStrongholdsOnline282.snapshot()?.revision>n,rev+1);
 await host.setViewportSize({width:320,height:720});await guest.setViewportSize({width:390,height:720});
 assert.equal(await sh(host).evaluate(el=>el.scrollWidth<=el.clientWidth+1),true);
 assert.equal(await sh(guest).evaluate(el=>el.scrollWidth<=el.clientWidth+1),true);
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 Strongholds online host/create/join and snake draft and public prep, secret per-recruit orders hidden until both lock, automatic action sync, seat gating/third refusal, guest menu/resume (paired fake PeerJS transport).');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
