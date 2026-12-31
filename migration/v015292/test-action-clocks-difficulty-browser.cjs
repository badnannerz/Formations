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







 const key='formations:action-clocks:cpu:v1',get=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key),act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),entry=async()=>{await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await page.locator('#actionClocks290').waitFor();};
 await entry();assert.equal(await page.locator('[data-ac=new]').count(),2);await page.locator('[data-ac=new][data-difficulty=beginner]').tap();let q=await get();assert.equal(q.difficulty,'beginner');assert(q.rules292);assert.match(await page.locator('#acMeters').innerText(),/Beginner/);assert.match(await act('attack').innerText(),/33 charge/);await act('menu').tap();await act('resume').tap();assert.equal((await get()).difficulty,'beginner');await act('menu').tap();await page.locator('[data-ac=new][data-difficulty=hard]').tap();q=await get();assert.equal(q.difficulty,'hard');assert(q.rules292);assert.match(await page.locator('#acMeters').innerText(),/Hard/);await act('menu').tap();await act('close').tap();
 await page.evaluate(key=>{let s=FormationsActionClocks290.create(4,{cpuSides:[],difficulty:'beginner',rules292:true});s.units[0].x=20;s.units[0].y=25;s.units[1].x=25;s.units[1].y=50;s.units[1].hp=40;s.units[2].x=25;s.units[2].y=69;s.units[3].x=49;s.units[3].y=50;s.units[4].x=75;s.units[4].y=35;s.units[5].x=44;s.units[5].y=75;localStorage.setItem(key,JSON.stringify(s));},key);
 await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await act('resume').tap();
 for(const [width,height] of [[320,568],[390,720]]){await page.setViewportSize({width,height});const box=await page.locator('#acActions').boundingBox();assert(box.y+box.height<=height);}
 await unit(3).tap();assert.match(await act('defend').innerText(),/33 charge/);await act('defend').tap();q=await get();assert(q.units[1].shield);assert.equal(await page.locator('[data-ac=cancel]').count(),0);assert(q.units[2].cooldowns.defend>q.time);
 await unit(2).tap();assert.match(await act('defend').innerText(),/39 charge/);await act('defend').tap();q=await get();assert(q.units[1].guard&&q.units[2].guard);
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS real mobile Beginner and Hard choice, resume, new charge costs, instantly targets wounded ally with Rally Shield, immediate Moon Ward, no aiming or extra spend.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
