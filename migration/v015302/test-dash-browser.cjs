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
















 const key='formations:action-clocks:practice:v1',get=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),act=k=>page.locator('[data-ac="'+k+'"]');
 await page.evaluate(k=>{const s=FormationsActionClocks290.create(4,{rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,melee299:true,basic300:true,dash302:true,difficulty:'beginner',practice293:true});localStorage.setItem(k,JSON.stringify(s));},key);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await act('practice-resume').tap();await page.setViewportSize({width:390,height:720});let q=await get();assert(q.dash302);assert.match(await act('defend').innerText(),/Dash/);assert.match(await act('defend').innerText(),/24 charge/);
 const cdp=await page.context().newCDPSession(page),touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:(type==='touchEnd'||type==='touchCancel')?[]:[{x,y}]});const drag=async(cancel)=>{const b=await act('defend').boundingBox(),m=await page.locator('#acBoard').boundingBox(),a={x:b.x+b.width/2,y:b.y+b.height/2},z={x:m.x+m.width*.9,y:m.y+m.height*.27};await touch('touchStart',a.x,a.y);await touch('touchMove',(a.x+z.x)/2,(a.y+z.y)/2);await touch('touchMove',z.x,z.y);await page.locator('circle.ac-dash-end.ac-aim.valid').waitFor({timeout:2000});await touch(cancel?'touchCancel':'touchEnd',z.x,z.y);if(cancel)await page.waitForTimeout(250);};
 await drag(true);q=await get();assert.equal(q.charges[0],100);assert.equal(q.units[0].cooldowns.defend,0);assert(!q.units[0].dash302);await drag(false);q=await get();const e=q.events.find(e=>e.type==='dash-start');assert(e);assert.equal(q.units[0].cooldowns.defend-e.time,5000);assert(Math.abs(q.charges[0]-76)<.5);await page.locator('.ac-unit.dashing').waitFor({timeout:3000});await page.screenshot({path:'/tmp/action-clocks302-dash.png'});await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).events.some(e=>e.type==='dash-end'),key,{timeout:5000});q=await get();assert(Math.abs(q.units[0].x-47)<.1);assert(q.charges[0]>=76&&q.charges[0]<82);assert.equal(q.events.filter(e=>e.type==='dash-start').length,1);assert(q.units.filter(u=>u.side===1).every(u=>u.hp===u.maxHP));assert(await act('defend').isDisabled());await page.setViewportSize({width:320,height:568});const b=await page.locator('#acActions').boundingBox();assert(b.y+b.height<=568);await act('practice-reset').tap();q=await get();const board=await page.locator('#acBoard').boundingBox();await page.touchscreen.tap(board.x+board.width*.25,board.y+board.height*.27);q=await get();const move=q.events.find(e=>e.type==='move'&&e.actor===1);assert(move&&Math.abs(move.durationMs-952.4)<30,JSON.stringify({move,q}));await page.waitForFunction(k=>{const t=JSON.parse(localStorage.getItem(k));return t.units[0].x>19;},key,{timeout:3000});q=await get();assert(Math.abs((q.units[0].x-15)/(q.time-move.time)*1000-10.5)<.15);assert(Math.abs((100-q.charges[0])-(q.units[0].x-15)*.9)<.01);assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 Circle Dash touch far-direction preview, cancel free, actual rapid32 travel, one 24 charge/5sec cooldown, no extra drain or damage; ordinary +50% travel retains actual-distance cost.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
