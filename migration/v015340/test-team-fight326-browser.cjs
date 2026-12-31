const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{


















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await page.locator('[data-ac="team-choose"][data-size="3"]').tap();await pick(13).tap();await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 await page.locator('[data-ac="roster-unit"][data-id="33"]').tap();assert((await page.locator('#acDetails').textContent()).includes('25 dmg/42 reach'));assert((await act('defend').textContent()).includes('Expose'));const box=await page.locator('#acBoard').boundingBox();const cdp=await page.context().newCDPSession(page),touch=(type,ps)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ps});const point=(x,y)=>({x:box.x+box.width*x/100,y:box.y+box.height*y/100});let b=await unit(33).boundingBox();let center={x:b.x+b.width/2,y:b.y+b.height/2};const tap=async()=>{await touch('touchStart',[{...center,id:1}]);await touch('touchEnd',[]);},drag=async(p)=>{const b=await act('defend').boundingBox(),q={x:b.x+b.width/2,y:b.y+b.height/2};await touch('touchStart',[{...q,id:1}]);await touch('touchMove',[{...p,id:1}]);await page.locator('.ac-exposure-aim326').waitFor({state:'attached',timeout:3000});};
 await tap();await tap();assert.equal(await page.locator('.ac-exposure-zone326.side0').count(),0);await page.waitForTimeout(400);await drag(point(90,73));await touch('touchCancel',[]);assert.equal(await page.locator('.ac-exposure-zone326.side0').count(),0);await page.waitForTimeout(400);
 await drag(point(90,73));const aim=page.locator('.ac-exposure-aim326');const cx=Number(await aim.getAttribute('cx')),cy=Number(await aim.getAttribute('cy'));assert(Math.abs(Math.hypot(cx-15,cy-73)-40)<.15);assert.equal(await aim.getAttribute('r'),'12');await touch('touchEnd',[]);await page.locator('.ac-exposure-zone326.side0').waitFor({state:'attached'});assert.equal(await page.locator('.ac-exposure-zone326.side0').count(),1);assert((await act('defend').textContent()).includes('s'));await page.waitForTimeout(400);await act('practice-reset').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();await page.locator('[data-ac="roster-unit"][data-id="33"]').tap();
 // Explicit button tap arms (does not cast); subsequent field tap commits.
 await act('defend').tap();assert.equal(await page.locator('.ac-exposure-zone326.side0').count(),0);const z=point(38,73);await page.touchscreen.tap(z.x,z.y);await page.locator('.ac-exposure-zone326.side0').waitFor({state:'attached'});assert.equal(await page.locator('.ac-exposure-zone326.side0').count(),1);await act('menu').first().tap();await act('close').tap();await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS 320/390 Lens real explicit-button hold drag release, range clamp preview, cancel/quick no cast, explicit button fallback and 25 beam.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
