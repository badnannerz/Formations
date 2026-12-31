const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{























 const errors=[];for(const [width,height,shapes] of [[844,390,Array.from({length:20},(_,i)=>i+1)],[915,412,[4,13,5]],[390,844,[1,4,6,13]],[320,720,[1,4,6,13]]]){
 const wide=width>height,page=await browser.newPage({viewport:{width,height},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>{Object.defineProperty(screen.orientation,'lock',{value:()=>Promise.reject(Error('unsupported test lock')),configurable:true});});
 const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]');await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await act('practice-choose').tap();for(const shape of shapes){
 await page.locator('[data-ac=practice-pick][data-shape="'+shape+'"]').tap();await act('practice-start').tap();if(!wide)await act('orientation-portrait').tap();const expect=[1,5,6,13].includes(shape)?['attack','defend']:['defend','attack'];const buttons=page.locator('#acActions button[data-ac=attack],#acActions button[data-ac=defend]'),leds=page.locator('.ac-roster [data-led]');assert.deepEqual(await buttons.evaluateAll(es=>es.map(e=>e.dataset.ac)),expect,shape+' action order');assert.deepEqual(await leds.evaluateAll(es=>es.map(e=>e.dataset.led)),expect,shape+' LED order');assert.equal(await page.locator('.ac-roster button').count(),1);assert.equal(await page.locator('.ac-roster i.ready').count(),2);assert((await buttons.first().getAttribute('aria-label')).includes('Q'));assert((await buttons.last().getAttribute('aria-label')).includes('E'));const labels=await buttons.locator('b').allTextContents();if(shape===4){assert.deepEqual(labels,['Steel','Gravity Pull']);await buttons.first().focus();await page.keyboard.press('q');await page.waitForFunction(()=>document.querySelector('.ac-roster [data-led=defend]').classList.contains('locked'));assert(await leds.first().evaluate(e=>e.classList.contains('locked')));assert(await leds.last().evaluate(e=>e.classList.contains('ready')));await page.keyboard.press('e');await page.waitForFunction(()=>document.querySelector('.ac-roster [data-led=attack]').classList.contains('locked'));}if(shape===13){assert.deepEqual(labels,['Prism Beam','Expose']);await buttons.first().focus();await page.keyboard.press('q');assert.equal(await buttons.first().getAttribute('aria-pressed'),'true');await page.keyboard.press('e');assert.equal(await buttons.last().getAttribute('aria-pressed'),'true');const b=await page.locator('#acBoard').boundingBox(),world=Number((await page.locator('.ac-lines').getAttribute('viewBox')).split(' ')[2]);await page.touchscreen.tap(b.x+b.width*25/world,b.y+b.height*.5);const zone=page.locator('.ac-exposure-zone326');await zone.waitFor();assert.equal(Number(await zone.getAttribute('r')),wide?16.2:12);await page.screenshot({path:'/tmp/team344-lens-'+width+'.png'});}if(wide){await act('land-menu').tap();await page.locator('[data-land-ac=practice-change]').tap();}else await act('practice-change').tap();}
 console.log('PASS actual slot ordering and LED order',width,height,shapes.length);await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual all20 mapping, Square/Lens hotkeys, scaled exposure zone, dummy exclusion and portrait');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
