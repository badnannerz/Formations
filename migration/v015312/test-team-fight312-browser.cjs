const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{








 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),portrait=id=>page.locator('[data-ac="roster-unit"][data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();
 const choose=async(n)=>page.locator('[data-ac="team-choose"][data-size="'+n+'"]').tap();const size=async(n)=>page.locator('[data-ac-speed]').evaluate((e,n)=>{e.value=String(n);e.dispatchEvent(new Event('input',{bubbles:true}));},n);
 await choose(1);assert.equal(await act('team-pick').count(),20);assert.equal(await page.locator('.ac-passive-tag').count(),20);assert((await pick(7).textContent()).includes('Shuriken Mark'));await pick(7).tap();await size(150);await act('team-mirror').tap();await act('team-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await unit(7).count(),1);assert.equal(await unit(17).count(),1);assert.equal(await page.locator('.ac-basic-range[r="29"]').count(),2);assert((await unit(7).locator('img').getAttribute('src')).includes('ninja'));assert((await act('attack').textContent()).includes('Shuriken'));assert((await act('defend').textContent()).includes('Ricochet'));assert((await page.locator('#acDetails').textContent()).includes('68/68 HP'));
 const pt=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();return {x:b.x+b.width*x/100,y:b.y+b.height*y/100}};const center=async(id)=>{const b=await unit(id).boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2}};const cdp=await page.context().newCDPSession(page),touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
 let c=await center(7);await page.touchscreen.tap(c.x,c.y);await page.touchscreen.tap(c.x,c.y);assert(await act('defend').isDisabled());assert((await unit(7).locator('small').textContent()).includes('↪'));await page.waitForTimeout(340);
 c=await center(7);let f=await pt(90,50);await touch('touchStart',[{...c,id:1}]);await touch('touchStart',[{...c,id:1},{...f,id:2}]);await page.locator('.ac-telegraph.side0').first().waitFor({state:'attached',timeout:2000});assert(await act('attack').isDisabled());await touch('touchEnd',[]);await page.locator('.ac-shuriken.side0').first().waitFor({timeout:3000});await page.waitForTimeout(340);await act('menu').first().tap();
 await choose(3);await pick(7).tap();await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await unit(7).count(),1);await portrait(7).tap();const m=await pt(40,73);await page.touchscreen.tap(m.x,m.y);await page.waitForFunction(()=>document.querySelector('.ac-unit[data-id="17"] small').textContent.includes('✦'),null,{timeout:15000});assert((await page.locator('#acDetails').textContent()).includes('Shuriken Mark'));await page.close();
 }assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 seven class chooser, Ninja29 range, doubletap Ricochet, two-finger visible Shuriken and actual basic marks on practice dummies at150%.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
