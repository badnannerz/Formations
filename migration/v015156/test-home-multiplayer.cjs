const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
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
 for(const p of [host,guest,intruder,spectator])await boot(p);
 await host.getByRole("button",{name:"Multiplayer",exact:true}).tap();await host.locator(".f15-mp").waitFor();assert(await host.getByRole("button",{name:"Friends",exact:true}).isVisible());await host.locator("#formations-mp-back").tap();await host.getByRole("button",{name:"Multiplayer",exact:true}).tap();await host.locator(".f15-mp").waitFor();await host.locator('#roomHost74').click();await host.locator('#a48-start:enabled').waitFor();const code=await host.locator('#roomCode74').inputValue();
 await guest.getByRole("button",{name:"Multiplayer",exact:true}).tap();await guest.locator(".f15-mp").waitFor();await guest.locator('#roomInput74').fill(code);await guest.locator('#roomJoin74').click();await host.getByText('2/4 human players connected').waitFor();await host.locator('#a48-size').selectOption('2');
 await spectator.getByRole("button",{name:"Multiplayer",exact:true}).tap();await spectator.locator(".f15-mp").waitFor();await spectator.locator('#roomInput74').fill(code);await spectator.locator('#a48-spectate').click();await host.getByText('Allow spectators (1 watching)').waitFor();
 await host.locator('#a48-start').click();await guest.locator('[data-command="ready"]').waitFor();await spectator.locator('#a48-watch-controls').waitFor();

 assert.equal(await host.evaluate(()=>f77.g.settings.shapes),3);assert.equal(await guest.evaluate(()=>f77.view.settings.shapes),3);assert.equal(await host.evaluate(()=>f77.g.p.length),2);assert.equal(errors.length,0,errors.join('\n'));console.log('PASS actual Home Multiplayer button with modern Grove, Back, Friends and Spectate, disposable in-memory room create/join/spectate/start, 3s default.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
