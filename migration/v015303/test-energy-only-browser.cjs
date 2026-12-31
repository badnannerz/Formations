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

















 const key='formations:action-clocks:practice:v1',get=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),act=k=>page.locator('[data-ac="'+k+'"]'),point=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();await page.touchscreen.tap(b.x+b.width*x/100,b.y+b.height*y/100);};
 await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await act('practice-new').tap();await page.setViewportSize({width:390,height:720});let q=await get();assert(q.energyOnly303&&q.dash302);assert.match(await act('defend').innerText(),/24 charge/);
 await act('defend').tap();await point(90,27);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).events.filter(e=>e.type==='dash-end').length===1,key,{timeout:5000});q=await get();assert.equal(q.units[0].cooldowns.defend,0);assert(!await act('defend').isDisabled());assert.match(await act('defend').innerText(),/24 charge/);await act('defend').tap();await point(4,27);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).events.filter(e=>e.type==='dash-end').length===2,key,{timeout:5000});q=await get();assert.equal(q.units[0].cooldowns.defend,0);assert(Math.abs(q.units[0].x-15)<.1);
 await act('practice-reset').tap();await act('attack').tap();q=await get();assert.equal(q.units[0].cooldowns.attack,0);assert(await act('attack').isDisabled());assert.match(await act('attack').innerText(),/Casting/);await page.waitForFunction(()=>!document.querySelector('[data-ac=attack]').disabled,{timeout:5000});await act('attack').tap();q=await get();assert.equal(q.events.filter(e=>e.type==='telegraph'&&!e.basic&&e.actor===1).length,2);assert.equal(q.units[0].cooldowns.attack,0);await page.setViewportSize({width:320,height:568});assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual mobile energy-only specials: two immediate successive Dash after travel, two Quick Slash after actual windup, zero cooldown, actual cast lock shown and no timer.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
