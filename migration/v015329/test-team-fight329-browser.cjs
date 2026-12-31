const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{



















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="practice-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await act('practice-choose').tap();assert.equal(await act('practice-pick').count(),20);assert.deepEqual(await page.locator('.ac-role321 h3').allTextContents(),['Support','Assassin','Bruiser','Tank']);await pick(13).tap();await page.locator('[data-ac-speed]').evaluate(e=>{e.value='150';e.dispatchEvent(new Event('input',{bubbles:true}));});await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert((await page.locator('.ac-header').textContent()).includes('SOLO PRACTICE'));assert.equal(await page.locator('.ac-unit.side0').count(),1);assert.equal(await page.locator('.ac-unit.side1 .ac-sandbag').count(),3);assert.equal(await act('roster-unit').count(),1);assert((await unit(33).locator('img').getAttribute('src')).includes('flipped/lens'));assert((await page.locator('.ac-header').textContent()).includes('150%'));assert.equal(await page.locator('#acObjective').isVisible(),false);
 const point=async(x,y)=>{const box=await page.locator('#acBoard').boundingBox();return {x:box.x+box.width*x/100,y:box.y+box.height*y/100}};const tap=async(x,y)=>{const p=await point(x,y);await page.touchscreen.tap(p.x,p.y);};await tap(37,50);await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="33"]').classList.contains('moving'),null,{timeout:5000});await act('defend').tap();await tap(60,50);await page.locator('.ac-exposure-zone326.side0').waitFor({state:'attached'});await act('reset').count();await act('practice-reset').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await page.locator('.ac-unit.side0').count(),1);assert.equal(await page.locator('.ac-exposure-zone326').count(),0);
 await act('practice-change').tap();await pick(9).tap();await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await page.locator('.ac-unit.side0').count(),1);assert.equal(await unit(9).count(),1);await tap(39,50);await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="9"]').classList.contains('moving'),null,{timeout:5000});await act('attack').tap();await tap(60,50);await page.locator('.ac-coil-shot.side0').waitFor({state:'attached',timeout:5000});await act('practice-change').tap();await pick(2).tap();await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await unit(2).count(),1);assert(await act('defend').isDisabled());assert((await act('defend').textContent()).includes('injured ally'));await act('practice-change').tap();await pick(14).tap();await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert(await act('defend').isDisabled());assert((await act('defend').textContent()).includes('ally'));await act('menu').first().tap();assert.equal(await act('resume').count(),0);await page.locator('[data-ac="team-choose"][data-size="3"]').tap();assert.deepEqual(await page.locator('[data-ac="team-side"][data-side="0"] img').evaluateAll(a=>a.map(x=>x.alt)),['Circle','Moon','Triangle']);assert.deepEqual(await page.locator('[data-ac="team-side"][data-side="1"] img').evaluateAll(a=>a.map(x=>x.alt)),['Circle','Moon','Triangle']);await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await page.locator('.ac-unit.side0').count(),3);await act('menu').first().tap();await act('close').tap();assert.equal(await page.evaluate(()=>localStorage.getItem('formations:team-fight:practice:v1')),null);await page.reload();await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await act('practice-choose').tap();assert.equal(await pick(14).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('[data-ac-speed]').inputValue(),'150');await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 Solo Practice 20 grouped choices, one recruit/3 stationary dummies, Lens/Hexagon/Moon/Inverted, reset/change and settings separation, group mode preserved.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
