const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{




















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await page.locator('[data-ac-speed]').evaluate(e=>{e.value='150';e.dispatchEvent(new Event('input',{bubbles:true}));});await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 await page.locator('[data-ac="roster-unit"][data-id="3"]').tap();assert((await page.locator('#acDetails').textContent()).includes('+20% movement/basic attack rate'));assert((await act('defend').textContent()).includes('Inspire'));assert(await act('defend').isDisabled());
 const box=await page.locator('#acBoard').boundingBox(),point=(x,y)=>({x:box.x+box.width*x/100,y:box.y+box.height*y/100}),cdp=await page.context().newCDPSession(page),touch=(type,ps)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ps}),tap=async(p)=>{await touch('touchStart',[{...p,id:1}]);await touch('touchEnd',[]);},center=async(id)=>{const b=await unit(id).boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2}};
 await tap(point(15,61));await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="3"]').classList.contains('moving'),null,{timeout:5000});assert(!await act('defend').isDisabled());await page.waitForTimeout(330);let q=await center(3);await page.evaluate(()=>{window.ev330=[];for(const type of ["pointerdown","pointerup","pointercancel","click"])document.addEventListener(type,e=>window.ev330.push([type,e.target.dataset?.id,e.clientX,e.clientY,performance.now()]),true);});await page.touchscreen.tap(q.x,q.y);await page.touchscreen.tap(q.x,q.y);await page.waitForFunction(()=>document.querySelector('[data-ac=defend]').disabled,null,{timeout:2000}).catch(async e=>{console.log('events',await page.evaluate(()=>window.ev330));console.log('debug',await page.locator('#acNotice').textContent(),await page.locator('#acDetails').textContent(),await page.locator('.ac-unit.side0').evaluateAll(es=>es.map(x=>({id:x.dataset.id,left:x.style.left,top:x.style.top,cl:x.className}))));await page.screenshot({path:'/tmp/inspiredebug.png'});throw e;});assert((await unit(2).locator('small').textContent()).includes('↑'));assert(!(await unit(3).locator('small').textContent()).includes('↑'));assert(!(await unit(1).locator('small').textContent()).includes('↑'));assert(!await unit(2).locator('.ac-hp em').isVisible());await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="2"]').classList.contains('inspired330'),null,{timeout:5000});await act('menu').first().tap();await act('practice-choose').tap();await page.locator('[data-ac="practice-pick"][data-shape="3"]').tap();await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert(await act('defend').isDisabled());assert((await act('defend').textContent()).includes('Needs nearby ally'));await act('menu').first().tap();await act('close').tap();await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS 320/390 Triangle Inspire real doubletap, nearby ally arrow, no self/far/shield, expiry at150%, solo disabled.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
