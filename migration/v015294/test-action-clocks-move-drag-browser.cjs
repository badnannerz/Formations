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
 const point=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();return {x:b.x+b.width*x/100,y:b.y+b.height*y/100};};const drag=async(id,x,y,cancel=false)=>{const a=await unit(id).boundingBox(),from={x:a.x+a.width/2,y:a.y+a.height/2},to=await point(x,y);await touch('touchStart',from.x,from.y);await touch('touchMove',(from.x+to.x)/2,(from.y+to.y)/2);await touch('touchMove',to.x,to.y);await page.waitForTimeout(80);assert(await page.locator('.ac-move-aim').count());await touch(cancel?'touchCancel':'touchEnd',to.x,to.y);await page.waitForTimeout(260);};
 await unit(2).tap();let q=await get();assert.equal(q.units[1].moving,null);assert.equal(q.charges[0],100);await drag(2,60,50);q=await get();assert.equal(q.units[1].moving,null);assert.equal(q.charges[0],100);await drag(2,35,50,true);q=await get();assert.equal(q.units[1].moving,null);assert.equal(q.charges[0],100);await drag(2,35,50);await page.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).charges[0]<100,key,{timeout:3000});q=await get();assert(q.units[1].moving);assert.equal(q.events.filter(e=>e.type==='move'&&e.actor===2).length,1);assert(q.charges[0]<100);assert.match(await act('stop').innerText(),/STOP/);await act('stop').tap();q=await get();assert.equal(q.units[1].moving,null);assert.equal(errors.length,0,errors.join('; '));console.log('PASS real mobile recruit short tap selection only, invalid/canceled drag no spend, valid directional movement drag exact single native cost and Stop.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
