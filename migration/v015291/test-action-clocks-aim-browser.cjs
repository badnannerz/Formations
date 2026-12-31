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
 await page.evaluate(key=>{let s=FormationsActionClocks290.create(4,{cpuSides:[]});s.units[0].x=20;s.units[0].y=25;s.units[1].x=25;s.units[1].y=50;s.units[2].x=25;s.units[2].y=75;s.units[3].x=49;s.units[3].y=50;s.units[4].x=75;s.units[4].y=35;s.units[5].x=44;s.units[5].y=75;localStorage.setItem(key,JSON.stringify(s));},key);
 await entry();await act('resume').tap();await page.setViewportSize({width:390,height:720});const cdp=await page.context().newCDPSession(page);
 const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:(type==='touchEnd'||type==='touchCancel')?[]:[{x,y}]});
 const from=async(k)=>{const b=await act(k).boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2};};const to=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();return {x:b.x+b.width*x/100,y:b.y+b.height*y/100};};const drag=async(k,x,y,cancel=false,shot=null)=>{const a=await from(k),b=await to(x,y);await touch('touchStart',a.x,a.y);await touch('touchMove',(a.x+b.x)/2,(a.y+b.y)/2);await touch('touchMove',b.x,b.y);await page.waitForTimeout(120);assert(await page.locator('.ac-aim').count()>0);if(shot)await page.screenshot({path:'/tmp/action-clocks291-'+shot+'.png'});await touch(cancel?'touchCancel':'touchEnd',b.x,b.y);await page.waitForTimeout(270);};
 await unit(2).tap();let q=await get(),n=q.events.filter(e=>e.type==='telegraph'&&e.actor===2&&!e.basic).length;await drag('attack',49,50,false,'moon');q=await get();assert.equal(q.events.filter(e=>e.type==='telegraph'&&e.actor===2&&!e.basic).length,n+1);assert(q.pendingAttacks.some(a=>a.actor===2&&!a.basic&&a.kind==='circle'));assert(q.units[1].cooldowns.attack>q.time);
 await unit(3).tap();q=await get();n=q.events.filter(e=>e.type==='telegraph'&&e.actor===3&&!e.basic).length;await drag('attack',91,10,false,'invalid');q=await get();assert.equal(q.events.filter(e=>e.type==='telegraph'&&e.actor===3&&!e.basic).length,n);assert.equal(q.units[2].cooldowns.attack,0);assert.equal(q.units[2].moving,null);
 await drag('attack',44,75,true);q=await get();assert.equal(q.units[2].cooldowns.attack,0);assert.equal(q.units[2].moving,null);
 await drag('attack',44,75,false,'triangle');q=await get();assert(q.pendingAttacks.some(a=>a.actor===3&&!a.basic&&a.kind==='line'));assert(q.units[2].cooldowns.attack>q.time);
 await page.setViewportSize({width:320,height:568});await unit(3).tap();await act('defend').tap();q=await get();assert(q.units.some(u=>u.side===0&&u.shield));assert.equal(await page.locator('[data-ac=cancel]').count(),0);assert.equal(errors.length,0,errors.join('; '));
 console.log('PASS real CDP mobile hold/drag/release Moon AoE and Triangle line, exact live aim, rejected out-of-range and canceled no spend/cooldown/move, instant auto Rally Shield.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
