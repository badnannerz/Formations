const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const page=await browser.newPage({viewport:{width:320,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,id='formations:bounties:profile:v1';
 await page.goto(url);await page.waitForFunction(()=>window.FormationsCareer41&&window.FormationsBountyTickets227&&window.FormationsBounties215);
 const readRaw=()=>page.evaluate(id=>FormationsSave.getItem(id),id),read=async()=>JSON.parse(await readRaw());
 const open=async()=>{await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Bounties · Prototype',exact:true}).tap();await page.locator('#bounty215').waitFor();};
 const reopen=async()=>{await page.reload();await page.waitForFunction(()=>window.FormationsCareer41&&window.FormationsBountyTickets227&&window.FormationsBounties215);await open();};
 const seed=async(profile)=>{if(await page.locator('#bounty215').count())await page.evaluate(()=>FormationsBounties215.close());await page.evaluate(()=>FormationsSave.removeItem('formations:bounties:parked-menu251'));await page.evaluate(({id,raw})=>FormationsSave.setItem(id,raw),{id,raw:JSON.stringify(profile)});const entry=page.getByRole('button',{name:'Bounties · Prototype',exact:true});if(await entry.count())await entry.tap();else await open();await page.locator('#bounty215').waitFor();};
 const tap=async(key,slot)=>page.locator('[data-bou="'+key+'"]'+(slot===undefined?'':'[data-id="'+slot+'"]')).tap();

 const before=await page.evaluate(()=>({career:JSON.stringify(FormationsCareer41.snapshot()),exp:FormationsSave.getItem('formations:expeditions:profile:v2'),b:FormationsSave.getItem('formations:bounties:profile:v1')}));
 const get=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('formations:strongholds:local:v1'))),sh=(key,id)=>page.locator('[data-sh="'+key+'"]'+(id===undefined?'':'[data-id="'+id+'"]'));
 const entry=async()=>{await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Strongholds · Prototype',exact:true}).tap();await page.locator('#strongholds282').waitFor();};
 const ready=async()=>{if(await sh('ready').count())await sh('ready').tap();};
 await entry();await sh('local-new').tap();let p=await get();assert.equal(p.phase,'draft');assert.equal(p.pool.length,20);assert.equal(await sh('pick').count(),20);
 for(let i=0;i<6;i++){await ready();await sh('pick').first().tap();}
 p=await get();assert.equal(p.phase,'specialize');assert.equal(new Set(p.picks.flat()).size,6);
 for(let i=0;i<6;i++){await ready();const options=await page.evaluate(async()=>FormationsStrongholdsCore282.choices(JSON.parse(localStorage.getItem('formations:strongholds:local:v1'))));const index=options.findIndex(o=>o.action.choice===(i%2?'wing':'advanced'));assert(index>=0);await sh('plan-choice',index).tap();}
 p=await get();assert.equal(p.phase,'weapons');
 for(let i=0;i<6;i++){await ready();await sh('plan-choice').first().tap();}
 p=await get();assert(['orders','planning'].includes(p.phase));assert.equal(new Set(Object.values(p.builds).map(b=>b.weaponId)).size,6);
 if(p.phase==='orders'){
  await ready();const id=p.picks[0][0];await page.locator('[data-sh=order][data-id="'+id+'"][data-order="hunt"]').tap();await sh('orders-lock').tap();assert.equal(await sh('ready').count(),1);assert(!(await page.locator('#strongholds282').innerText()).includes('Hunt'));await ready();assert.equal(await page.locator('[data-sh=order][aria-pressed=true][data-order=capture]').count(),3);await sh('orders-lock').tap();
 }else throw Error('Expected sealed orders phase');
 await page.locator('.sh-map').waitFor();const committed=await get();assert.equal(committed.phase,'battle');assert.equal(committed.orders[String(p.picks[0][0])],'hunt');
 assert.equal(await sh('tile').count(),49);
 for(const width of [320,390]){await page.setViewportSize({width,height:720});assert(await page.locator('.sh-map').evaluate(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().width<=innerWidth));await page.screenshot({path:'/tmp/strongholds282-'+width+'.png'});}
 // Automatic action reducer should move/attack and end without click. Wait until upgrade phase.
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('formations:strongholds:local:v1')).phase==='planning',{},{timeout:45000});p=await get();assert.equal(p.turns[0],1);assert.equal(p.turns[1],1);assert(p.map.seq>0||p.map.units.some(u=>u.tile!==[44,45,46,2,3,4][u.id<=3?u.id-1:u.id-8]));
 await ready();await sh('plan-choice').first().tap();await ready();await sh('plan-choice').first().tap();p=await get();assert.equal(p.phase,'orders');assert.equal(p.planningDone.length,0);
 await sh('exit').tap();await sh('leave-confirm').tap();assert(await sh('local-resume').count());const raw=await get();await page.reload();await page.waitForFunction(()=>window.FormationsStrongholds282);await entry();await sh('local-resume').tap();assert.deepEqual(await get(),raw);
 assert.deepEqual(await page.evaluate(()=>({career:JSON.stringify(FormationsCareer41.snapshot()),exp:FormationsSave.getItem('formations:expeditions:profile:v2'),b:FormationsSave.getItem('formations:bounties:profile:v1')})),before);assert.equal(errors.length,0,errors.join('; '));
 console.log('PASS actual 320/390 local Strongholds staged draft, legal specialization and shared weapons, private order handoff, automatic native tactical first round, between-round upgrades, isolated resume, untouched single-player saves.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
