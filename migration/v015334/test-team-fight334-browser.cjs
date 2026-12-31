const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{






















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await act('practice-choose').tap();await page.locator('[data-ac="practice-pick"][data-shape="1"]').tap();await page.locator('[data-ac-speed]').evaluate(e=>{e.value='150';e.dispatchEvent(new Event('input',{bubbles:true}));});await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 const cdp=await page.context().newCDPSession(page),touch=(type,ps)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ps}),point=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();return {x:b.x+b.width*x/100,y:b.y+b.height*y/100};},center=async(e)=>{const b=await e.boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2};},tap=async(x,y)=>{const p=await point(x,y);await page.touchscreen.tap(p.x,p.y);},drag=async(a,b)=>{await touch('touchStart',[{...a,id:1}]);await touch('touchMove',[{...b,id:1}]);},end=()=>touch('touchEnd',[]),focus=async(id)=>{await drag(await center(act('focus-order')),await center(unit(id)));await page.locator('.ac-focus-reticle334.valid').waitFor({state:'attached'});await end();await page.locator('.ac-focus-reticle334.locked').waitFor({state:'attached'});};
 assert(await act('focus-order').isVisible());await focus(11);assert.equal(await page.locator('.ac-focus-reticle334.locked').getAttribute('cy'),'40');await page.waitForFunction(()=>document.querySelector('.ac-unit.side0').classList.contains('moving'),null,{timeout:3000});await focus(13);assert.equal(await page.locator('.ac-focus-reticle334.locked').getAttribute('cy'),'60');await page.waitForFunction(()=>!document.querySelector('.ac-unit.side0').classList.contains('moving')&&parseFloat(document.querySelector('.ac-unit.side0').style.left)>40,null,{timeout:8000});await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="13"] small').textContent.includes('100'),null,{timeout:4000});assert((await unit(11).locator('small').textContent()).includes('80'));await page.screenshot({path:'/tmp/focus334-'+width+'.png'});await act('stop').tap();assert.equal(await page.locator('.ac-focus-reticle334.locked').count(),0);await focus(12);await page.waitForTimeout(330);await tap(25,75);assert.equal(await page.locator('.ac-focus-reticle334.locked').count(),0);await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.ac-unit.side0').style.left)-25)<.2,null,{timeout:8000});
 await act('menu').first().tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();await drag(await point(3,12),await point(27,86));await end();await page.waitForFunction(()=>document.querySelectorAll('.ac-unit.group-selected').length===3);await focus(12);assert.equal(await page.locator('.ac-focus-line334.locked').count(),3);assert.equal(await page.locator('.ac-focus-reticle334.locked').count(),1);await act('group-stop').tap();await page.waitForFunction(()=>document.querySelectorAll('.ac-focus-line334.locked').length===0,null,{timeout:2000});await act('group-clear').first().tap();assert(!await act('focus-order').isVisible());await act('menu').first().tap();await act('close').tap();await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 focus icon drag to chosen enemy, retarget, approach/body contact auto, Stop and ordinary literal move cancel, group focus and group stop.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
