const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const host=await browser.newPage({viewport:{width:412,height:915},hasTouch:true,serviceWorkers:'block'}),guest=await browser.newPage({viewport:{width:412,height:915},hasTouch:true,serviceWorkers:'block'});
 const errors=[];for(const p of [host,guest]){p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:'+server.address().port);await p.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});}
 // Two independent actual game instances use the production host/guest receive
 // and send functions. A local test relay substitutes only for PeerJS transport.
 const init=(p,role)=>p.evaluate(role=>{
  window.rrPackets=[];window.rrLink={open:true,hello:true,seat:role==='host'?1:null,ack:0,name:'Friend',send:m=>{rrPackets.push(JSON.parse(JSON.stringify(m)));return true;}};
  window.rrRoom=friend52={arena48:true,role,links:new Map([['other',rrLink]]),started:role==='host',stage74:'connected',status:'Ready',dc:{readyState:'open'},rules:null,roster:['Host','Guest']};
  if(role==='host'){
   const cfg=f115Rules(window.FormationsArena110.settings({...f77Settings,arena:2,shapes:3,hp:100,difficulty:1,speed:0,flipEnabled:false,architects06:true,fusionEnabled1020:true},'wild',true));if(!cfg)throw Error('invalid setup');
   rrRoom.rules=cfg;const g=f89New(cfg,2,12345);g.humanNames=['Host','Guest'];g.rematch=[false,false];
   for(const p of g.p){p.tier=3;p.gold=40;p.ready=false;p.auto=false;p.architect06=null;p.board=[0,0,0,1,1,1].map(c=>({...f171Unit(1,c,1,1),id:++g.uid}));}
   f77={mode:'online',side:0,g,selected:-1};f77Render();f77Send();
  }
 },role);
 const relay=async(from,to)=>{const packets=await from.evaluate(()=>rrPackets.splice(0));for(const m of packets)await to.evaluate(m=>window.FormationsArenaRoom48.receive(rrRoom,rrLink,m),m);};
 await init(host,'host');await init(guest,'guest');await relay(host,guest);
 await guest.evaluate(()=>{Object.defineProperty(Element.prototype,'moveBefore',{value:undefined,configurable:true});});
 const modal=p=>p.locator('.f86 > .f86overlay');const fuse=p=>p.locator('.p219-fuse');const arc=p=>p.locator('#arc136-button');const battle=p=>p.locator('[data-command="ready"]');
 for(const p of [host,guest]){assert.equal(await p.evaluate(()=>cabinetTheme137()),'world4');assert.match(await battle(p).textContent(),/^BATTLE$/);if(!(await modal(p).count()))await fuse(p).click();assert.match(await modal(p).innerText(),/Fusion ready/i);}
 // Close the guest's fusion, leaving host's dialog available while guest rolls.
 await guest.locator('[data-p219-keep]').click();
 await host.getByLabel('Fusion group').selectOption('1');await host.evaluate(()=>window.rrModal=document.querySelector('.f86overlay'));
 await guest.evaluate(()=>{if(!f86Send({act:'roll'}))throw Error('guest roll rejected')});await relay(guest,host);await relay(host,guest);
 assert(await host.evaluate(()=>rrModal===document.querySelector('.f86overlay')),'host fusion DOM replaced on guest action');
 assert.equal(await host.getByLabel('Fusion group').inputValue(),'1');
 await host.locator('[data-p219-fuse]').click();await relay(host,guest);
 assert.equal(await host.evaluate(()=>f77.g.p[0].board.length),4,'selected host fusion did not succeed');
 assert.equal(await host.evaluate(()=>f77.g.p[0].board.some(u=>u.co===1&&u.lv===2)),true,'host fused wrong group');
 // Guest keeps the already-selected fusion while host rerolls, then confirms via actual button.
 await fuse(guest).click();await guest.getByLabel('Fusion group').selectOption('1');await guest.evaluate(()=>window.rrModal=document.querySelector('.f86overlay'));
 await host.evaluate(()=>{if(!f86Send({act:'roll'}))throw Error('host roll rejected')});await relay(host,guest);
 assert(await guest.evaluate(()=>rrModal===document.querySelector('.f86overlay')),'guest fusion replaced on host action');
 assert.equal(await guest.getByLabel('Fusion group').inputValue(),'1');
 await guest.locator('[data-p219-fuse]').click();await relay(guest,host);await relay(host,guest);
 assert.equal(await host.evaluate(()=>f77.g.p[1].board.length),4,'guest fusion failed');
 // Arcane recipe search, filter, scroll and focus remain in place in both roles.
 for(const [local,remote] of [[host,guest],[guest,host]]){
  if(await modal(local).count())await modal(local).locator('[data-x]').click();
  await arc(local).click();
  await local.locator('#arc136-filter').selectOption('all');await local.locator('#arc136-search').fill('a');await local.locator('#arc136-search').focus();
  await local.evaluate(()=>{window.rrModal=document.querySelector('.f86overlay');const d=rrModal.querySelector('.f86dialog');d.scrollTop=80;window.rrScroll=d.scrollTop;});
  await remote.evaluate(()=>{if(!f86Send({act:'roll'}))throw Error('remote roll rejected')});
  if(remote===guest){await relay(guest,host);await relay(host,guest);}else await relay(host,guest);
  assert(await local.evaluate(()=>rrModal===document.querySelector('.f86overlay')),'recipe DOM replaced');
  assert.equal(await local.locator('#arc136-search').inputValue(),'a');assert.equal(await local.locator('#arc136-filter').inputValue(),'all');
  assert(await local.evaluate(()=>document.activeElement===document.querySelector('#arc136-search')),'recipe focus lost');
  assert(await local.evaluate(()=>Math.abs(rrModal.querySelector('.f86dialog').scrollTop-rrScroll)<=4),'recipe scroll lost');
  await modal(local).locator('[data-x]').click();
 }
 // A real change to the local player's army invalidates a stale modal.
 await arc(guest).click();await host.evaluate(()=>{f77.g.p[1].gold++;f77Send()});await relay(host,guest);
 assert.equal(await modal(guest).count(),0,'stale local dialog persisted');
 // Multiplayer lock is reversible before all humans lock; remote locks don't close local recipe.
 await arc(host).click();await battle(guest).click();await relay(guest,host);await relay(host,guest);
 assert.match(await battle(guest).textContent(),/🔒 BATTLE/);assert.equal(await battle(guest).getAttribute('aria-pressed'),'true');assert.equal(await modal(host).locator('#arc136-search').count(),1);
 await battle(guest).click();await relay(guest,host);await relay(host,guest);assert.equal(await battle(guest).textContent(),'BATTLE');assert.equal(await host.evaluate(()=>f77.g.p[1].ready),false);
 await modal(host).locator('[data-x]').click();
 await battle(host).click();await relay(host,guest);assert.match(await battle(host).textContent(),/🔒 BATTLE/);await battle(host).click();await relay(host,guest);assert.equal(await battle(host).textContent(),'BATTLE');
 // A genuine phase/round change must never keep a stale modal (no fake battle).
 await arc(guest).click();await host.evaluate(()=>{f77.g.round++;f77Send()});await relay(host,guest);assert.equal(await modal(guest).count(),0);
 // Existing solo preference is independent; an explicit multiplayer selection overrides default.
 await guest.evaluate(()=>{music313Select('arena','journey')});assert.equal(await guest.evaluate(()=>cabinetTheme137()),'world4');
 await guest.evaluate(()=>{music313Select('online','world3')});assert.equal(await guest.evaluate(()=>cabinetTheme137()),'world3');
 await guest.evaluate(()=>{music313Select('online','world4')});assert.equal(await guest.evaluate(()=>cabinetThemes137[cabinetTheme137()].src),'confluence-valley-hq.mp3');
 assert.equal(errors.length,0,errors.join('\n'));
 console.log('PASS actual host and guest recruit screens, native room actions and state packets: fusion choice and confirmation, Arcane search/filter/focus/scroll, local/round invalidation, BATTLE lock/unlock and independent Confluence default.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
