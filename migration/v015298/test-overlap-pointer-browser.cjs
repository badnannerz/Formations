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












 const key='formations:action-clocks:cpu:v1',get=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key),act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]');
 const fixture=()=>page.evaluate(key=>{const s=FormationsActionClocks290.create(4,{rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,difficulty:'beginner',cpuSides:[]});s.units[0].x=45;s.units[0].y=50;s.units[1].x=15;s.units[1].y=27;s.units[2].x=15;s.units[2].y=73;s.units[3].x=50.5;s.units[3].y=50;s.units[4].y=27;s.units[5].y=73;s.units.forEach(u=>u.cooldowns.basic=99999);localStorage.setItem(key,JSON.stringify(s));},key);
 await fixture();await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();const cdp=await page.context().newCDPSession(page),touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:(type==='touchEnd'||type==='touchCancel')?[]:[{x,y}]});
 for(const [width,height] of [[320,568],[390,720]]){await page.setViewportSize({width,height});await act('resume').tap();await unit(2).tap();assert.equal(await unit(2).evaluate(e=>e.classList.contains('selected')),true);const a=await unit(1).boundingBox(),b=await unit(11).boundingBox(),board=await page.locator('#acBoard').boundingBox();assert(a.x+a.width>b.x&&b.x+b.width>a.x);assert.equal(await unit(11).evaluate(e=>e.tagName),'DIV');assert.equal(await unit(11).evaluate(e=>getComputedStyle(e).pointerEvents),'none');assert.equal(await unit(11).evaluate(e=>getComputedStyle(e.querySelector('small')).pointerEvents),'none');assert.equal(await page.locator('.ac-unit.side1[data-ac]').count(),0);
 const x=Math.max(a.x,b.x)+(Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x))*.7,y=a.y+a.height/2,tx=board.x+board.width*.25,ty=board.y+board.height*.5;await touch('touchStart',x,y);assert.equal(await unit(1).evaluate(e=>e.classList.contains('selected')),true);await touch('touchMove',(x+tx)/2,(y+ty)/2);await touch('touchMove',tx,ty);await page.locator('circle.ac-move-aim.valid').waitFor({timeout:2000});await touch('touchEnd',tx,ty);let q=await get();assert(q.units[0].moving);assert(!q.units[1].moving);assert.equal(q.events.filter(e=>e.type==='move'&&e.actor===1).length,1);assert.equal(q.events.find(e=>e.type==='move'&&e.actor===1).cost,0);await page.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).charges[0]<99.5,key,{timeout:5000});q=await get();assert(Math.abs((100-q.charges[0])-(45-q.units[0].x)*.9)<.01);await act('stop').tap();await act('menu').tap();await fixture();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 overlapping melee sprite rectangles: enemies are noninteractive; pointerdown inside intersection picks friendly instead of enemy; drag away commits once and only actual travel drains, no separate enemy controls.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
