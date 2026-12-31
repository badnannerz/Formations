const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{












 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),portrait=id=>page.locator('[data-ac="roster-unit"][data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();
 const choose=async(n)=>page.locator('[data-ac="team-choose"][data-size="'+n+'"]').tap();const size=async(n)=>page.locator('[data-ac-speed]').evaluate((e,n)=>{e.value=String(n);e.dispatchEvent(new Event('input',{bubbles:true}));},n);
 await choose(3);assert.equal(await act('team-pick').count(),20);assert((await pick(11).textContent()).includes('Three-point Star'));assert((await pick(11).textContent()).includes('Bleed'));await pick(11).tap();await size(150);await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await unit(31).count(),1);assert.equal(await unit(41).count(),1);assert((await unit(31).locator('img').getAttribute('src')).includes('flipped/three-point-star'));assert.equal(await page.locator('.ac-basic-range.side0[r="13"]').count(),1);
 const pt=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();return {x:b.x+b.width*x/100,y:b.y+b.height*y/100}};const center=async(id)=>{const b=await unit(id).boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2}};const cdp=await page.context().newCDPSession(page),touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
 await portrait(31).tap();assert((await act('attack').textContent()).includes('Blink'));assert((await act('defend').textContent()).includes('Ghost Step'));let c=await center(31);await page.touchscreen.tap(c.x,c.y);await page.touchscreen.tap(c.x,c.y);assert(await unit(31).evaluate(e=>e.classList.contains('ghost')));assert.equal(await unit(31).locator('img').evaluate(e=>getComputedStyle(e).opacity),'0.35');assert(await act('defend').isDisabled());await page.waitForTimeout(330);
 let m=await pt(41,73);await page.touchscreen.tap(m.x,m.y);await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="31"]').classList.contains('moving'),null,{timeout:10000});c=await center(31);let t=await center(41);await touch('touchStart',[{...c,id:1}]);await touch('touchStart',[{...c,id:1},{...t,id:2}]);await touch('touchEnd',[{...t,id:2}]);await touch('touchEnd',[]);await page.waitForFunction(()=>parseFloat(document.querySelector('.ac-unit[data-id="31"]').style.left)>63.5);assert(await act('attack').isDisabled());await page.waitForFunction(()=>/B[1-5]/.test(document.querySelector('.ac-unit[data-id="41"] small').textContent),null,{timeout:6000});await page.waitForTimeout(330);
 await act('practice-reset').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();await portrait(31).tap();m=await pt(15,64);await page.touchscreen.tap(m.x,m.y);await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="31"]').classList.contains('moving'),null,{timeout:5000});await act('attack').tap();assert(await unit(3).evaluate(e=>e.classList.contains('heal-target')));await portrait(3).tap();await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.ac-unit[data-id="31"]').style.top)-50)<.1);assert(await act('attack').isDisabled());await page.close();
 }assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 eleven classes, correct flipped Three-point Star, quick transparent Ghost Step, two-finger enemy behind blink, actual practice bleed marker, ally portrait blink at150%.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
