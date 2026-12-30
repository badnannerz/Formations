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
 await host.evaluate(()=>friendMenu52());assert.equal(await host.locator('#cabinetName65').inputValue(),'Player');await host.locator('#cabinetName65').fill('Stephen');await host.locator('#roomHost74').click();
 await host.locator('#a48-start:enabled').waitFor({timeout:10000});
 assert(await host.locator('.f15-mp').isVisible());assert(await host.locator('text=Host · Stephen').isVisible());assert(await host.locator('#formations-mp-back').isVisible());const code=await host.locator('#roomCode74').inputValue();
 await guest.evaluate(()=>friendMenu52());await guest.locator('#cabinetName65').fill('Friend Test');await guest.locator('#cabinetSaveName65').click();assert.equal(await guest.locator('#cabinetName65').inputValue(),'Friend Test');await guest.locator('#roomInput74').fill(code);await guest.locator('#roomJoin74').click();
 await host.getByText('2/4 human players connected').waitFor({timeout:10000});assert(await host.getByText('Player 2 · Friend Test').isVisible());assert(await guest.locator('.f15-mp').isVisible());
 await host.locator('#a48-watch-allow').uncheck();
 await spectator.evaluate(()=>friendMenu52());await spectator.locator('#roomInput74').fill(code);await spectator.locator('#a48-spectate').click();await spectator.waitForFunction(()=>!friend52,null,{timeout:10000});
 assert(await host.getByText('Allow spectators (0 watching)').isVisible());
 await host.locator('#a48-watch-allow').check();
 await spectator.evaluate(()=>friendMenu52());await spectator.locator('#cabinetName65').fill('Watcher');await spectator.locator('#roomInput74').fill(code);await spectator.locator('#a48-spectate').click();
 await spectator.getByText('Watch only. Wait for the host to start the Arena.').waitFor();
 await host.getByText('Allow spectators (1 watching)').waitFor();assert(await host.getByText('2/4 human players connected').isVisible());
 await host.locator('#a48-random212').check();await guest.getByText(/Random flipped/).waitFor();await host.locator('#a48-start').click();await spectator.locator('#a48-watch-controls').waitFor({timeout:10000});assert(await host.evaluate(()=>f77.g.settings.randomFlipped212&&f77.g.p.every(p=>p.shop.every(u=>typeof u.alt199Override==="boolean"))));assert(await guest.evaluate(()=>f77.view.settings.randomFlipped212&&f77.view.me.shop.every(u=>typeof u.alt199Override==="boolean")));assert(await spectator.evaluate(()=>f77.view.settings.randomFlipped212));
 assert.equal(await host.evaluate(()=>f77.g.humans),2);assert(await spectator.locator('.f86').evaluate(el=>el.inert));
 await spectator.locator('#a48-watch-seat').selectOption('1');await spectator.waitForFunction(()=>f77?.side===1);
 await guest.locator('[data-command="ready"]').waitFor({timeout:10000});for(const page of [host,guest]){if(await page.locator('#architect06-dialog').count()){await page.locator('#architect06-dialog [data-choice]').first().tap();await page.locator('#architect06-dialog [data-confirm]').tap();}}
 await host.evaluate(()=>{for(const p of f77.g.p){if(p.architect06&&!p.architect06.chosen)p.architect06.chosen=p.architect06.offers[0];p.gold=40;}f77Send();f77Render()});
 await guest.waitForFunction(()=>f77.view.me.gold===40);
 console.log('room started');await host.evaluate(()=>{const p=f77.g.p[1];p.tier=5;p.board=[false,true,false].map(alt=>({...f171Unit(4,0,1,1),id:++f77.g.uid,alt199:alt,alt199Override:alt}));f77Send();});await guest.locator('[data-stance212="true"]').tap();await guest.locator('[data-p219-fuse]').tap();await guest.waitForFunction(()=>f77.view.me.board.length===1&&f77.view.me.board[0].lv===2&&f199Alt(f77.view.me.board[0]));assert(await host.evaluate(()=>f77.g.p[1].board.length===1&&f199Alt(f77.g.p[1].board[0])));
 const original=await guest.evaluate(()=>({id:f77.view.id,round:f77.view.round,seat:f77.side,board:f77.view.me.board,gold:f77.view.me.gold}));
 await guest.evaluate(()=>{if(!f86Send({act:'roll'}))throw Error('roll rejected')});
 await guest.waitForFunction(g=>f77.view.me.gold<g,original.gold);
 console.log('first action accepted');
 const afterRoll=await guest.evaluate(()=>JSON.stringify(f77.view.me));
 await spectator.waitForFunction(s=>{const p=JSON.parse(s);return f77.view.me.gold===p.gold&&JSON.stringify(f77.view.me.shop)===JSON.stringify(p.shop)},afterRoll,{timeout:8000});console.log("watch live");
 const pre=await host.evaluate(()=>JSON.stringify(f77.g.p));
 assert.equal(await spectator.evaluate(()=>f86Send({act:'roll'})),false);
 await spectator.evaluate(()=>{const n=friend52,l=[...n.links.values()][0];l.send({type:'f77action',act:'roll',match1111:f77.view.id,round:f77.view.round,phase1111:'recruit',req1111:123});l.send({type:'f77cancel'});});
 await pending;console.log("forgery sent");assert.equal(await host.evaluate(()=>JSON.stringify(f77.g.p)),pre);
 console.log('switching host');await spectator.locator('#a48-watch-seat').selectOption('0');await spectator.waitForFunction(()=>f77?.side===0);assert.equal(await spectator.evaluate(()=>f77.view.me.gold),40);console.log('host watched');
 await spectator.locator('#a48-watch-leave').click();await spectator.waitForFunction(()=>!friend52);console.log('watch left');assert(await host.evaluate(()=>!!f77?.g));
 // Late spectator can join a started room; playback uses the actual battle frames and does not consume a seat.
 await spectator.evaluate(()=>friendMenu52());await spectator.locator('#roomInput74').fill(code);await spectator.locator('#a48-spectate').click();await spectator.locator('#a48-watch-controls').waitFor({timeout:10000});console.log('late joined');
 await spectator.locator('#a48-watch-leave').click();await spectator.waitForFunction(()=>!friend52);console.log('watch left');
 // Refresh the guest: connection is gone, host retains authoritative state.
 const guestConn=[...links].find(([id,l])=>l.a===guest);assert(guestConn);links.delete(guestConn[0]);await deliver(host,{type:'close',conn:guestConn[0]});
 await boot(guest);await guest.evaluate(()=>friendMenu52());
 await guest.getByRole('button',{name:'Rejoin room '+code}).click();
 await guest.locator('[data-command="ready"]').waitFor({timeout:10000});for(const page of [host,guest]){if(await page.locator('#architect06-dialog').count()){await page.locator('#architect06-dialog [data-choice]').first().tap();await page.locator('#architect06-dialog [data-confirm]').tap();}}
 assert.equal(await guest.evaluate(()=>f77.view.id),original.id);assert.equal(await guest.evaluate(()=>f77.side),original.seat);assert.equal(await guest.evaluate(()=>JSON.stringify(f77.view.me)),afterRoll);
 console.log('guest restored');
 // New connection can action with fresh sequence; own state—not another seat—is changed.
 const gold=await guest.evaluate(()=>f77.view.me.gold);await guest.evaluate(()=>f86Send({act:'roll'}));await guest.waitForFunction(g=>f77.view.me.gold<g,gold);
 // A stranger knowing only the room code can't occupy the disconnected seat.
 const second=[...links].find(([id,l])=>l.a===guest);links.delete(second[0]);await deliver(host,{type:'close',conn:second[0]});
 await intruder.evaluate(code=>{friendMenu52();roomInput74=code;document.querySelector('#roomInput74').value=code;roomStart74('guest')},code);
 await intruder.waitForFunction(()=>!friend52,null,{timeout:10000});assert.equal(await intruder.evaluate(()=>!!f77?.view),false);
 console.log('intruder rejected');
 // Host reload also preserves its authoritative checkpoint and room code.
 const checkpoint=await host.evaluate(()=>({id:f77.g.id,round:f77.g.round,p:JSON.stringify(f77.g.p)}));
 await boot(host);await host.evaluate(()=>friendMenu52());await host.getByRole('button',{name:'Restore room '+code}).click();
 await host.locator('[data-command="ready"]').waitFor({timeout:10000});
 assert.deepEqual(await host.evaluate(()=>({id:f77.g.id,round:f77.g.round,p:JSON.stringify(f77.g.p)})),checkpoint);
 await boot(guest);await guest.evaluate(()=>friendMenu52());await guest.getByRole('button',{name:'Rejoin room '+code}).click();await guest.locator('[data-command="ready"]').waitFor({timeout:10000});for(const page of [host,guest]){if(await page.locator('#architect06-dialog').count()){await page.locator('#architect06-dialog [data-choice]').first().tap();await page.locator('#architect06-dialog [data-confirm]').tap();}}
 assert.equal(await guest.evaluate(()=>f77.view.id),original.id);
 // Recipe visual: anchor colored; two actual SVG outlines regardless of owned status.
 await guest.locator('#arc136-button').click();
 const art=guest.locator('.arc136-art').first();assert.equal(await art.locator('.arc136-shadow svg g[fill="none"]').count(),2);
 assert.equal(await art.locator('.arc136-anchor svg g[fill="none"]').count(),0);
 // Enter a real battle and receive actual playback frames from the host.
 await spectator.evaluate(()=>friendMenu52());await spectator.locator('#roomInput74').fill(code);await spectator.locator('#a48-spectate').click();await spectator.locator('#a48-watch-controls').waitFor({timeout:10000});
 await host.evaluate(()=>{for(const [i,p] of f77.g.p.entries()){p.board=f171Board([1,2,3],[1,1,1],[0,1,3],2).map(u=>({...u,id:++f77.g.uid}));p.ready=true;}f77Resolve();});
 await spectator.waitForFunction(()=>f77?.view?.phase==='battle'&&!!document.querySelector('#f77battle .f78arena'),null,{timeout:10000});
 assert.equal(await host.evaluate(()=>f77.g.humans),2);assert.equal(await host.evaluate(()=>f77.replayDone.length),2);
 assert(await spectator.locator('#f77battle .f78combatlog').isVisible());console.log('spectator battle playback');
 await spectator.locator('#a48-watch-leave').click();await spectator.waitForFunction(()=>!friend52);
 assert.equal(errors.length,0,errors.join('\n'));
 console.log('PASS spectator recruitment, live roll state, switching, forged action/cancel rejection, late join and safe exit; guest refresh and rejoin, exact seat/shop/gold preservation, post-rejoin actions, room-code-only intruder rejection, host refresh and restoration, hollow companion art.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
