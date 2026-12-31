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













 const key='formations:action-clocks:solo:v1',get=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key),act=k=>page.locator('[data-ac="'+k+'"]');
 await page.evaluate(key=>{const s=FormationsActionClocks290.create(4,{rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,melee299:true,difficulty:'beginner',duelShape294:1,cpuSides:[]});s.units[0].x=35;s.units[1].x=44;s.units[1].cooldowns.basic=99999;localStorage.setItem(key,JSON.stringify(s));},key);
 await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await act('solo-resume').tap();await page.locator('.ac-melee-shot.slash').first().waitFor({timeout:3000});assert.equal(await page.locator('circle.ac-telegraph.basic').count(),0);await page.screenshot({path:'/tmp/action-clocks299-melee.png'});await page.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).events.some(e=>e.type==='hit'&&e.actor===1&&e.basic),key,{timeout:5000});const q=await get();assert.equal(q.units[1].hp,70);assert.equal(q.charges[0],100);assert(q.events.some(e=>e.type==='projectile-launch'&&e.actor===1));assert.equal(q.events.filter(e=>e.type==='hit'&&e.actor===1&&e.basic).length,1);await act('menu').tap();await act('close').tap();await page.evaluate(key=>{const s=FormationsActionClocks290.create(5,{rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,melee299:true,difficulty:'beginner',duelShape294:3,cpuSides:[]});s.units[0].x=35;s.units[1].x=46;s.units[1].cooldowns.basic=99999;localStorage.setItem(key,JSON.stringify(s));},key);await page.setViewportSize({width:390,height:720});await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await act('solo-resume').tap();await page.locator('.ac-melee-shot.jab').first().waitFor({state:'attached',timeout:3000});assert.equal(await page.locator('circle.ac-telegraph.basic').count(),0);await page.screenshot({path:'/tmp/action-clocks299-jab.png'});await page.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).events.some(e=>e.type==='hit'&&e.actor===3&&e.basic),key,{timeout:5000});const t=await get();assert.equal(t.units[1].hp,89);assert.equal(t.charges[0],100);assert.equal(t.events.filter(e=>e.type==='hit'&&e.actor===3&&e.basic).length,1);assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 melee basic visible traveling Circle slash/Triangle jab, no projected AoE circle, exact single native hit and free energy.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
