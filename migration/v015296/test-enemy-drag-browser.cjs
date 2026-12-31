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











 const key='formations:action-clocks:practice:v1',get=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key),act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]');
 await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await act('practice-new').tap();await page.setViewportSize({width:390,height:720});const cdp=await page.context().newCDPSession(page),touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:(type==='touchEnd'||type==='touchCancel')?[]:[{x,y}]});
 const dragEnemy=async(id,target)=>{const a=await unit(id).boundingBox(),b=await unit(target).boundingBox(),from={x:a.x+a.width/2,y:a.y+a.height/2},to={x:b.x+b.width/2,y:b.y+b.height/2};await touch('touchStart',from.x,from.y);await touch('touchMove',(from.x+to.x)/2,(from.y+to.y)/2);await touch('touchMove',to.x,to.y);await page.waitForTimeout(80);assert(await page.locator('.ac-move-aim.valid').count());await touch('touchEnd',to.x,to.y);await page.waitForTimeout(280);};
 assert.equal(await page.locator('.ac-basic-range[r="10"]').count(),1);await dragEnemy(1,11);let q=await get();assert(q.units[0].moving);assert(Math.abs(q.units[0].moving.x-(60-10*.92))<.05);assert.equal(q.events.filter(e=>e.type==='move'&&e.actor===1).length,1);assert.equal(q.events.find(e=>e.type==='move'&&e.actor===1).cost,0);await page.waitForFunction(key=>{const s=JSON.parse(localStorage.getItem(key));return !s.units[0].moving&&s.events.some(e=>e.type==='hit'&&e.actor===1);},key,{timeout:14000});q=await get();assert(Math.hypot(q.units[0].x-q.units[3].x,q.units[0].y-q.units[3].y)<=10);const moves=q.events.filter(e=>e.type==='move'&&e.actor===1).length;await dragEnemy(1,11);q=await get();assert.equal(q.units[0].moving,null);assert.equal(q.events.filter(e=>e.type==='move'&&e.actor===1).length,moves);assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual mobile direct melee recruit-to-enemy sprite drag, exactly one approach at basic range, zero upfront cost, auto-hit, already-in-range drag no additional move.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
