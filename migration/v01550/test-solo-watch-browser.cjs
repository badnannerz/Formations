const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const url='http://127.0.0.1:'+server.address().port;
 const opts={viewport:{width:412,height:915},hasTouch:true,serviceWorkers:'block'};
 const host=await browser.newPage(opts),guest=await browser.newPage(opts);
 const errors=[];const peers=new Map(),links=new Map();let pending=Promise.resolve(),serial=0;
 const deliver=(page,msg)=>page.evaluate(msg=>window.fakeReceive(msg),msg);
 function queue(f){pending=pending.then(f).catch(e=>{errors.push(String(e));});}
 for(const page of [host,guest]){
  page.on('pageerror',e=>errors.push(e.message));
  await page.exposeFunction('fakeWire',m=>{
   queue(async()=>{
    if(m.type==='register'){peers.set(m.id,page);return deliver(page,{type:'peerOpen',id:m.id});}
    if(m.type==='connect'){const other=peers.get(m.target);if(!other)return deliver(page,{type:'peerError',error:'peer-unavailable'});links.set(m.conn,{a:page,b:other,aId:m.id,bId:m.target});await deliver(other,{type:'incoming',conn:m.conn,peer:m.id,meta:m.meta});await deliver(page,{type:'open',conn:m.conn});await deliver(other,{type:'open',conn:m.conn});return;}
    if(m.type==='data'){const l=links.get(m.conn);if(l)return deliver(l.a===page?l.b:l.a,{type:'data',conn:m.conn,data:m.data});}
    if(m.type==='close'){const l=links.get(m.conn);if(!l)return;links.delete(m.conn);await deliver(l.a===page?l.b:l.a,{type:'close',conn:m.conn});}
    if(m.type==='destroy'){if(peers.get(m.id)===page)peers.delete(m.id);for(const [id,l] of [...links])if(l.a===page||l.b===page){links.delete(id);await deliver(l.a===page?l.b:l.a,{type:'close',conn:id});}}
   });return true;
  });
 }
 async function boot(page){await page.goto(url);await page.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});const nonce=++serial;await page.evaluate(nonce=>{
  class Events{constructor(){this.events={}}on(k,f){(this.events[k]??=[]).push(f)}emit(k,...a){for(const f of this.events[k]||[])f(...a)}}
  const conns=new Map();let peer;
  class Conn extends Events{constructor(conn,other,label,metadata){super();this.conn=conn;this.peer=other;this.label=label;this.metadata=metadata;this.dataChannel={bufferedAmount:0};this.bufferSize=0;conns.set(conn,this);}send(data){fakeWire({type:'data',conn:this.conn,data})}close(){this.emit('close');fakeWire({type:'close',conn:this.conn});}}
  class Peer extends Events{constructor(id,opts){super();this.id=typeof id==='string'?id:'guest-'+nonce;peer=this;setTimeout(()=>fakeWire({type:'register',id:this.id}),0);}connect(target,opt){const c=new Conn('link-'+nonce,target,opt.label,opt.metadata);fakeWire({type:'connect',id:this.id,target,conn:c.conn,meta:opt});return c;}destroy(){fakeWire({type:'destroy',id:this.id});}}
  window.fakeReceive=m=>{if(m.type==='peerOpen')return peer.emit('open',m.id);if(m.type==='peerError')return peer.emit('error',{type:m.error});if(m.type==='incoming'){const c=new Conn(m.conn,m.peer,m.meta.label,m.meta.metadata);return peer.emit('connection',c);}const c=conns.get(m.conn);if(c)c.emit(m.type,m.data);};
  roomLoadPeer74=async()=>Peer;
 },nonce);}
 for(const p of [host,guest])await boot(p);

 await host.evaluate(()=>{const g=f89New({arena:2,shapes:3,hp:100,difficulty:1,speed:0,architects06:false,arenaMode110:'wild'},1,321);f77={mode:'cpu',side:0,g,selected:-1};f77Render();});
 await host.locator('.f91board').waitFor();
 await host.evaluate(()=>{const e=document.createElement('span');e.id='watch-marker';e.textContent='Solo recruiting test';document.querySelector('#panel').append(e);FormationsSoloWatch.sync(true);});
 await host.waitForFunction(()=>/^[a-f0-9]{32}$/.test(FormationsSoloWatch.token()));const token=await host.evaluate(()=>FormationsSoloWatch.token());
 await guest.evaluate(t=>FormationsSoloWatch.watch(t),token);await guest.getByText('Watching Arena · Live view').waitFor({timeout:12000});
 const view=guest.frameLocator('#solo-watch-shell iframe');await view.getByText('Solo recruiting test').waitFor({timeout:12000,state:'attached'});await view.locator('.f91board').waitFor({timeout:12000});console.log('Arena visible');assert.equal(await guest.locator('#solo-watch-shell iframe').getAttribute('sandbox'),'');
 await host.evaluate(()=>{document.querySelector('#watch-marker').textContent='Updated recruiting action';const e=document.createElement('script');e.type='text/plain';e.textContent='window.shouldNotRun=1';document.querySelector('#panel').append(e);});
 await view.getByText('Updated recruiting action').waitFor({timeout:12000,state:'attached'});console.log('Arena updated');assert.equal(await view.locator('script').count(),0);
 await host.evaluate(()=>FormationsSoloWatch.stopHost());await guest.getByText('Friend stopped sharing. You can leave.').waitFor({timeout:10000});await guest.locator('#solo-watch-shell button').click();
 await host.evaluate(()=>{f77Stop(false);f77Title();FormationsKingdoms.openExpedition();});await host.getByRole('button',{name:'New Run',exact:true}).click();await host.locator('#k12-shell iframe').waitFor({timeout:20000});
 await host.waitForFunction(()=>document.querySelector('#k12-shell iframe')?.style.visibility==='visible',null,{timeout:30000});
 await host.evaluate(()=>FormationsSoloWatch.sync(true));await host.waitForFunction(()=>/^[a-f0-9]{32}$/.test(FormationsSoloWatch.token()));const expToken=await host.evaluate(()=>FormationsSoloWatch.token());
 await guest.evaluate(t=>FormationsSoloWatch.watch(t),expToken);await guest.getByText('Watching Expeditions · Live view').waitFor({timeout:15000});
 const expView=guest.frameLocator('#solo-watch-shell iframe');await expView.locator('svg:visible').first().waitFor({timeout:15000});assert.equal(await expView.locator('script').count(),0);
 await host.evaluate(()=>{const d=document.querySelector('#k12-shell iframe').contentDocument;const e=d.createElement('span');e.id='exp-watch-live';e.textContent='Expedition live movement marker';d.body.append(e)});
 await expView.getByText('Expedition live movement marker').waitFor({timeout:12000,state:'attached'});
 await guest.locator('#solo-watch-shell button').click();assert.equal(await host.evaluate(()=>FormationsKingdoms.active()),true);
 await host.evaluate(()=>FormationsSoloWatch.stopHost());// Playwright's serviceWorkers:'block' shim probes navigator.serviceWorker inside opaque iframes. Chromium intentionally rejects that probe; no app scripts are present in the mirrored frame.
const actualErrors=errors.filter(e=>!e.includes("Service worker is disabled because the context is sandboxed and lacks the 'allow-same-origin' flag."));assert.equal(actualErrors.length,0,actualErrors.join('\n'));
 console.log('PASS solo Arena and actual Expedition world live snapshots, changing visible state, opaque sandbox/no scripts, host off switch, safe observer exit.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
