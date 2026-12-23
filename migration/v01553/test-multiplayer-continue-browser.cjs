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
 await host.evaluate(()=>friendMenu52());await host.locator('#roomHost74').click();await host.locator('#a48-start:enabled').waitFor();const code=await host.locator('#roomCode74').inputValue();
 await guest.evaluate(()=>friendMenu52());await guest.locator('#roomInput74').fill(code);await guest.locator('#roomJoin74').click();await host.getByText('2/4 human players connected').waitFor();await host.locator('#a48-size').selectOption('2');
 await spectator.evaluate(()=>friendMenu52());await spectator.locator('#roomInput74').fill(code);await spectator.locator('#a48-spectate').click();await host.getByText('Allow spectators (1 watching)').waitFor();
 await host.locator('#a48-start').click();await guest.locator('[data-command="ready"]').waitFor();await spectator.locator('#a48-watch-controls').waitFor();
 async function resolve(){await host.evaluate(()=>{const g=f77.g;for(const [i,p] of g.p.entries()){if(p.architect06&&!p.architect06.chosen)p.architect06.chosen=p.architect06.offers[0];p.board=f171Board([1,2,3],[1,1,1],[0,1,3],i===0?2:1).map(u=>({...u,id:++g.uid}));p.ready=true;}g.settings.speed=2;f77.playSpeed=2;f77Resolve();});for(const page of [host,guest]){await page.evaluate(()=>{const d=document.querySelector('#architect06-dialog');if(d){d.close();d.remove();}});await page.locator('.a53-continue').waitFor({timeout:60000});}}
 async function refreshGuest(){const old=[...links].find(([id,l])=>l.a===guest);if(old){links.delete(old[0]);await deliver(host,{type:'close',conn:old[0]});}await boot(guest);await guest.evaluate(()=>friendMenu52());await guest.getByRole('button',{name:'Rejoin room '+code}).click();await guest.locator('.a53-continue').waitFor({timeout:60000});}
 const original=await host.evaluate(()=>({id:f77.g.id,round:f77.g.round}));await resolve();assert.deepEqual(await host.evaluate(()=>f77.g.resultReady53),[false,false]);assert.equal(await spectator.locator('.a53-continue').count(),0);
 await spectator.evaluate(()=>{const l=[...friend52.links.values()][0];l.send({type:'f77action',act:'replaydone',id:f77.view.id,round:f77.view.round});});await pending;assert.deepEqual(await host.evaluate(()=>f77.g.resultReady53),[false,false]);
 await guest.locator('.a53-analyzer').click();await guest.getByRole('heading',{name:'Battle Analyzer'}).waitFor();
 await host.locator('.a53-continue').click();await host.getByText('Waiting for 1 other player to Continue.').waitFor();await host.waitForTimeout(1800);assert.deepEqual(await host.evaluate(()=>f77.g.resultReady53),[true,false]);assert.equal(await host.evaluate(()=>f77.g.round),original.round);assert(await guest.getByRole('heading',{name:'Battle Analyzer'}).isVisible());
 await guest.locator('[data-fg-close]').click();await refreshGuest();assert.equal(await guest.locator('.a53-continue').isEnabled(),true);await guest.locator('.a53-continue').click();await host.waitForFunction(n=>f77.g.round===n+1&&f77.g.phase==='recruit',original.round);await guest.waitForFunction(n=>f77.view.round===n+1&&f77.view.phase==='recruit',original.round);
 console.log('PASS host-first continue, analyzer open, spectator forged ack rejected, guest refresh preserves waiting');
 await resolve();const round=await host.evaluate(()=>f77.g.round);await guest.locator('.a53-continue').click();await host.waitForFunction(()=>f77.g.resultReady53[1]===true);assert.deepEqual(await host.evaluate(()=>f77.g.resultReady53),[false,true]);
 const old=[...links].find(([id,l])=>l.a===guest);if(old){links.delete(old[0]);}
 await boot(host);await host.evaluate(()=>friendMenu52());await host.getByRole('button',{name:'Restore room '+code}).click();await host.locator('.a53-continue').waitFor({timeout:60000});assert.deepEqual(await host.evaluate(()=>({id:f77.g.id,round:f77.g.round,ready:f77.g.resultReady53})),{id:original.id,round,ready:[false,true]});assert.equal(await host.locator('.a53-continue').isEnabled(),true);
 await boot(guest);await guest.evaluate(()=>friendMenu52());await guest.getByRole('button',{name:'Rejoin room '+code}).click();await guest.locator('.a53-continue').waitFor({timeout:60000});assert.equal(await guest.locator('.a53-continue').isDisabled(),true);assert.match(await guest.locator('.a53-continue').textContent(),/Waiting/);
 await host.locator('.a53-continue').click();await host.waitForFunction(n=>f77.g.round===n+1||f77.g.phase==='over',round);await guest.waitForFunction(n=>f77.view.round===n+1||f77.view.phase==='over',round);
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS guest-first continue, authoritative persisted host/guest readiness, restore stays in resolved round, no extra guest Continue and next round only after host confirms.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
