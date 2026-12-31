const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{



















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await act('practice-choose').tap();await page.locator('[data-ac="practice-pick"][data-shape="13"]').tap();await page.locator('[data-ac-speed]').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));},width===320?'75':'150');await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 const box=await page.locator('#acBoard').boundingBox(),point=(x,y)=>({x:box.x+box.width*x/100,y:box.y+box.height*y/100}),cdp=await page.context().newCDPSession(page),touch=(type,ps)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ps});let b=await unit(33).boundingBox(),c={x:b.x+b.width/2,y:b.y+b.height/2};const tap=async(p)=>{await touch('touchStart',[{...p,id:1}]);await touch('touchEnd',[]);};const aim=async(p)=>{await tap(c);await touch('touchStart',[{...c,id:1}]);await touch('touchMove',[{...p,id:1}]);await page.locator('line.ac-aim').waitFor({state:'attached',timeout:3000});};
 // Quick double tap casts neither spell. A canceled held aim is also free.
 await tap(c);await tap(c);assert(!await act('attack').isDisabled());assert(!await act('defend').isDisabled());await page.waitForTimeout(400);await aim(point(96,50));await touch('touchCancel',[]);assert(!await act('attack').isDisabled());await page.waitForTimeout(400);
 await aim(point(125,50));const line=page.locator('line.ac-aim').first();assert(Number(await line.getAttribute('x2'))>38);assert(Number(await line.getAttribute('x2'))<40);await touch('touchEnd',[]);assert(await act('attack').isDisabled());assert(!await act('defend').isDisabled());await page.waitForTimeout(800);
 // First held finger then field touch casts zone on the second DOWN, before release.
 await touch('touchStart',[{...c,id:1}]);await touch('touchStart',[{...c,id:1},{...point(90,50),id:2}]);await touch('touchEnd',[{...point(90,50),id:2}]);await page.locator('.ac-exposure-zone326.side0').waitFor({state:'attached'});assert.equal(await page.locator('.ac-exposure-zone326.side0').count(),1);assert(Math.abs(Number(await page.locator('.ac-exposure-zone326.side0').getAttribute('cx'))-55)<.2);assert(await act('defend').isDisabled());await touch('touchEnd',[]);assert.equal(await page.locator('.ac-exposure-zone326.side0').count(),1);
 await act('practice-reset').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();b=await unit(33).boundingBox();c={x:b.x+b.width/2,y:b.y+b.height/2};await act('defend').tap();await tap(point(38,50));assert.equal(await page.locator('.ac-exposure-zone326.side0').count(),1);await act('attack').tap();await tap(point(95,50));assert(await act('attack').isDisabled());await act('menu').first().tap();await act('close').tap();await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS 320/390 Lens held second tap directional Beam, beyond-range release, cancel/quick safe; two-thumb expose commits on second release exactly once; explicit buttons retained.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
