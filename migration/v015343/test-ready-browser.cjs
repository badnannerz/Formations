const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{























 const errors=[];for(const [width,height] of [[320,720],[390,844],[844,390],[915,412]]){
 const wide=width>height,page=await browser.newPage({viewport:{width,height},hasTouch:true,serviceWorkers:'block',reducedMotion:width===320?'reduce':'no-preference'});page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>{Object.defineProperty(screen.orientation,'lock',{value:()=>Promise.reject(Error('unsupported test lock')),configurable:true});});
 const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),ready=page.locator('.ac-ready343');await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await act('practice-choose').tap();await page.locator('[data-ac=practice-pick][data-shape="1"]').tap();await page.locator('[data-ac-speed]').evaluate(e=>{e.value='150';e.dispatchEvent(new Event('input',{bubbles:true}));});await act('practice-start').tap();if(!wide)await act('orientation-portrait').tap();assert.equal(await ready.count(),0);const portraits=page.locator('.ac-roster button'),led=slot=>portraits.first().locator('[data-led='+slot+']');assert.equal(await portraits.count(),1);assert.equal(await portraits.first().locator('i.ready').count(),2);assert(!await portraits.first().locator('small').isVisible());if(wide){const b=await portraits.first().boundingBox();assert(b.x<15&&b.y>height-60);}assert((await act('defend').textContent()).includes('Dash'));await act('defend').tap();const bb=await page.locator('#acBoard').boundingBox(),world=Number((await page.locator('.ac-lines').getAttribute('viewBox')).split(' ')[2]);await page.touchscreen.tap(bb.x+bb.width*25/world,bb.y+bb.height*.50);await page.waitForFunction(()=>document.querySelector('#acActions [data-ac=defend]')?.disabled===true);assert(await led('defend').evaluate(e=>e.classList.contains('locked')));await ready.waitFor({timeout:15000});assert(await led('defend').evaluate(e=>e.classList.contains('ready')));assert.equal(await ready.textContent(),'Dash ready');assert.equal(await ready.count(),1);assert.equal(await page.locator('.ac-unit.side1 .ac-ready343,.ac-unit.friendly-dummy342 .ac-ready343').count(),0);const rbox=await ready.boundingBox(),ubox=await page.locator('.ac-unit.side0:not(.friendly-dummy342)').boundingBox();assert(rbox.y+rbox.height<=ubox.y+1);if(width===320)assert.equal(await ready.evaluate(e=>getComputedStyle(e).animationName),'none');await page.screenshot({path:'/tmp/team343-ready-'+width+'.png'});const elapsed=Date.now();await ready.waitFor({state:'detached',timeout:3000});assert(Date.now()-elapsed<2000);await page.waitForTimeout(250);assert.equal(await ready.count(),0);if(wide){await act('land-menu').tap();await page.locator('[data-land-ac=practice-reset]').tap();}else await act('practice-reset').tap();if(!wide)await act('orientation-portrait').tap();assert.equal(await ready.count(),0);for(const n of [2,3]){if(wide){await act('land-menu').tap();await page.locator('[data-land-ac=menu]').tap();}else await act('menu').tap();await page.locator('[data-ac=team-choose][data-size="'+n+'"]').tap();await act('team-start').tap();if(!wide)await act('orientation-portrait').tap();assert.equal(await portraits.count(),n);assert.equal(await portraits.locator('i.ready').count(),2*n);assert.equal(await portraits.locator('i').count(),2*n);await portraits.nth(n-1).tap();assert.equal(await portraits.nth(n-1).getAttribute('aria-pressed'),'true');assert((await portraits.nth(n-1).getAttribute('aria-label')).includes('cooldown ready'));if(wide){const b=await portraits.first().boundingBox();assert(b.x<15&&b.y>height-60);}await page.screenshot({path:'/tmp/team343-led-'+width+'-'+n+'.png'});}console.log('PASS actual ready notification and 1/2/3 portraits',width,height);await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual friendly cooldown transition, no initial/reset/enemy/dummy, no repeating, reduced motion');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
