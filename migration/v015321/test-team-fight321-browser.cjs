const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]'),side=n=>page.locator('[data-ac="team-side"][data-side="'+n+'"]'),choose=n=>page.locator('[data-ac="team-choose"][data-size="'+n+'"]').tap();
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();
 await choose(3);assert.deepEqual(await page.locator('.ac-role321 h3').allTextContents(),['Support','Assassin','Bruiser','Tank']);assert.equal(await act('team-pick').count(),20);assert.equal(new Set(await act('team-pick').evaluateAll(a=>a.map(b=>b.dataset.shape))).size,20);
 await pick(9).tap();await pick(6).tap();await pick(12).tap();await side(1).tap();await pick(19).tap();await pick(20).tap();await pick(13).tap();assert.deepEqual(await side(0).locator('img').evaluateAll(a=>a.map(x=>x.alt)),['Hexagon','Pentagon','Octagon']);assert.deepEqual(await side(1).locator('img').evaluateAll(a=>a.map(x=>x.alt)),['Star','Decagon','Lens']);
 const size=page.locator('[data-ac-speed]');await size.evaluate(e=>{e.value='150';e.dispatchEvent(new Event('input',{bubbles:true}));});await act('team-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();for(const name of ['sprites/hexagon','sprites/pentagon','sprites/octagon'])assert.equal(await page.locator('.ac-unit.side0 img[src*="'+name+'"]').count(),1);for(const name of ['sprites/star','flipped/decagon','flipped/lens'])assert.equal(await page.locator('.ac-unit.side1 img[src*="'+name+'"]').count(),1);
 assert((await page.locator('.ac-header').textContent()).includes('150%'));await page.waitForTimeout(1200);assert.equal(await page.locator('.ac-unit.side1').count(),3);await act('menu').first().tap();assert.equal(await act('resume').count(),0);
 await choose(1);await pick(4).tap();await side(1).tap();await pick(16).tap();await act('team-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await page.locator('.ac-unit.side0').count(),1);assert.equal(await page.locator('.ac-unit.side1').count(),1);assert((await page.locator('.ac-unit.side1 img').getAttribute('src')).includes('shield'));await act('menu').first().tap();
 await page.locator('[data-ac="objective"][data-mode="capture"]').tap();await choose(2);await pick(19).tap();await pick(20).tap();await side(1).tap();if(await pick(7).getAttribute('aria-pressed')!=='true')await pick(7).tap();assert.equal(await side(1).locator('img').count(),2);await act('team-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await page.locator('.ac-unit.side0').count(),2);assert.equal(await page.locator('.ac-unit.side1').count(),2);assert((await page.locator('.ac-header').textContent()).includes('CAPTURE'));await act('menu').first().tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await page.locator('.ac-unit.side0').count(),3);assert.equal(await page.locator('.ac-unit.side1').count(),3);await act('menu').first().tap();await act('close').tap();
 await page.reload();await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await choose(3);assert.deepEqual(await side(1).locator('img').evaluateAll(a=>a.map(x=>x.alt)),['Star','Decagon','Lens']);assert.equal(await size.inputValue(),'150');assert.equal(await act('resume').count(),0);await page.close();
 }assert.equal(errors.length,0,errors.join('; '));console.log('PASS 320/390 mobile four role headings, all twenty unique shapes, independent teams 1/2/3, capture/practice, persisted preferences/no resume.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
