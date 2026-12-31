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


















 const key='formations:action-clocks:cpu:v1',get=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]');
 const fixture=()=>page.evaluate(k=>{const s=FormationsActionClocks290.create(4,{rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,melee299:true,basic300:true,dash302:true,energyOnly303:true,difficulty:'beginner',cpuSides:[]});s.units.forEach(u=>u.cooldowns.basic=99999);s.units[0].hp=20;s.units[1].hp=40;s.units[2].hp=55;localStorage.setItem(k,JSON.stringify(s));},key);
 await fixture();await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.evaluate(()=>FormationsActionClocksUI290.open({legacy:true}));const cdp=await page.context().newCDPSession(page);
 const resetFixture=async()=>{await act('menu').tap();await fixture();await act('resume').tap();await page.waitForTimeout(340);};const center=async(id)=>{const r=await unit(id).boundingBox();return {x:r.x+r.width/2,y:r.y+r.height/2};};const dbl=async(id)=>{const p=await center(id);await page.touchscreen.tap(p.x,p.y);let s=await get();assert(!s.events.some(e=>['telegraph','heal','defend','dash-start'].includes(e.type)));await page.touchscreen.tap(p.x,p.y);return get();};
 await act('resume').tap();let q=await dbl(1);assert.equal(q.events.filter(e=>e.type==='telegraph'&&!e.basic&&e.actor===1).length,1);assert(q.charges[0]<70);await resetFixture();q=await dbl(3);assert(q.units[1].shield);assert.equal(q.events.filter(e=>e.type==='defend'&&e.actor===3).length,1);await resetFixture();q=await dbl(2);assert.equal(q.units[0].hp,44);assert.equal(q.units[2].hp,55);assert.equal(q.events.filter(e=>e.type==='heal'&&e.actor===2).length,1);await resetFixture();await unit(2).tap();await act('defend').tap();q=await get();assert.equal(q.units[0].hp,44);assert.equal(q.units[2].hp,55);assert.equal(await act('cancel').count(),0);
 const hold=async(id,x,y,expected,extra=false)=>{await resetFixture();const p=await center(id),b=await page.locator('#acBoard').boundingBox(),f={x:b.x+b.width*x/100,y:b.y+b.height*y/100};await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...p,id:1}]});let a=await get();assert.equal(a.charges[0],100);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...p,id:1},{...f,id:2}]});await page.waitForFunction(({k,expected,id})=>{const s=JSON.parse(localStorage.getItem(k));return s.events.some(e=>e.type===expected&&e.actor===id&&!e.basic);},{k:key,expected,id},{timeout:2000});a=await get();assert.equal(a.events.filter(e=>e.type===expected&&e.actor===id&&!e.basic).length,1);assert(!a.events.some(e=>e.type==='move'&&e.actor===id));if(extra){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...p,id:1},{...f,id:2},{x:f.x-20,y:f.y+20,id:3}]});a=await get();assert.equal(a.events.filter(e=>e.type===expected&&e.actor===id&&!e.basic).length,1);}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(320);return get();};
 q=await hold(1,90,27,'dash-start',true);assert(q.events.some(e=>e.type==='dash-start'));q=await hold(2,40,50,'telegraph');assert(q.events.some(e=>e.type==='telegraph'&&e.actor===2&&!e.basic));q=await hold(3,90,73,'telegraph');assert(q.pendingAttacks.some(e=>e.actor===3&&e.charge294));
 await resetFixture();const p=await center(2),b=await page.locator('#acBoard').boundingBox(),f={x:b.x+b.width*.95,y:b.y+b.height*.1};await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...p,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...p,id:1},{...f,id:2}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(320);q=await get();assert.equal(q.charges[0],100);assert(!q.events.some(e=>e.type==='telegraph'||e.type==='move'));await resetFixture();await unit(1).tap();const m=await page.locator('#acBoard').boundingBox();await page.touchscreen.tap(m.x+m.width*.4,m.y+m.height*.27);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).charges[0]<99,key,{timeout:3000});q=await get();assert(q.units[0].moving);const before=q.charges[0],r=await center(1);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...r,id:4}]});q=await get();assert(q.units[0].moving,'pointerdown should not stop movement');await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});q=await get();assert.equal(q.units[0].moving,null);assert(q.charges[0]>before-4);assert.equal(q.events.filter(e=>e.type==='stop'&&e.actor===1).length,1);await page.setViewportSize({width:320,height:568});assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual dual-contact pointerdown casts all aimed skills before release, doubletap all immediate skills, auto lowest HP Moon button, no double cast/movement or invalid spend; short moving tap stops on pointerup only.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
