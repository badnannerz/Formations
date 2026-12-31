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














 const solo='formations:action-clocks:solo:v1',duel='formations:action-clocks:cpu:v1',get=k=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k),act=k=>page.locator('[data-ac="'+k+'"]');
 await page.evaluate(key=>{const s=FormationsActionClocks290.create(4,{rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,melee299:true,basic300:true,difficulty:'beginner',duelShape294:1,cpuSides:[]});s.units[0].x=35;s.units[1].x=44;s.units[1].cooldowns.basic=99999;localStorage.setItem(key,JSON.stringify(s));},solo);
 await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await act('solo-resume').tap();await page.locator('.ac-burst-shot').first().waitFor({state:'attached',timeout:3000});assert.equal(await page.locator('circle.ac-telegraph.basic').count(),0);await page.screenshot({path:'/tmp/action-clocks300-burst.png'});await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).events.filter(e=>e.type==='hit'&&e.actor===1&&e.basic).length===3,solo,{timeout:5000});let q=await get(solo);assert.equal(q.units[1].hp,70);assert.equal(q.charges[0],100);assert.equal(q.events.filter(e=>e.type==='projectile-launch'&&e.actor===1).length,3);await act('menu').tap();await act('close').tap();
 await page.evaluate(key=>{const s=FormationsActionClocks290.create(6,{rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,melee299:true,basic300:true,difficulty:'beginner',cpuSides:[]});s.units.forEach(u=>u.cooldowns.basic=99999);s.units[0].x=15;s.units[0].y=27;s.units[1].x=15;s.units[1].y=73;s.units[2].x=35;s.units[2].y=50;s.units[2].cooldowns.basic=0;s.units[3].x=43;s.units[3].y=50;s.units[4].x=45;s.units[4].y=55;s.units[5].x=35;s.units[5].y=40;localStorage.setItem(key,JSON.stringify(s));},duel);
 await page.setViewportSize({width:390,height:720});await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await act('resume').tap();await page.locator('.ac-basic-cleave').first().waitFor({state:'attached',timeout:3000});await page.screenshot({path:'/tmp/action-clocks300-cleave.png'});await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).events.filter(e=>e.type==='hit'&&e.actor===3&&e.basic).length===2,duel,{timeout:5000});q=await get(duel);assert.equal(q.units[3].hp,69);assert(Math.abs(q.units[4].hp-83.95)<.01);assert.equal(q.units[5].hp,100);assert.equal(q.charges[0],100);assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 Circle three visible circular projectiles, total10 damage, Triangle native frontal cleave hits two and excludes outside enemy, free charge.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
