const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{

















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await page.locator('[data-ac="team-choose"][data-size="3"]').tap();await page.locator('[data-ac-speed]').evaluate(e=>{e.value='75';e.dispatchEvent(new Event('input',{bubbles:true}));});await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();

 await page.locator('[data-ac="roster-unit"][data-id="3"]').tap();assert((await page.locator('#acDetails').textContent()).includes('12 damage'));assert((await act('attack').textContent()).includes('Charge'));const box=await page.locator('#acBoard').boundingBox();let b=await unit(3).boundingBox();const y=(b.y+b.height/2-box.y)/box.height*100;await page.touchscreen.tap(box.x+box.width*.36,box.y+box.height*y/100);await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="3"]').classList.contains('moving'),null,{timeout:10000});
 await act('attack').tap();await page.touchscreen.tap(box.x+box.width*.9,box.y+box.height*y/100);await page.waitForFunction(()=>parseFloat(document.querySelector('.ac-unit[data-id="3"]').style.left)>52,null,{timeout:10000});assert((await act('attack').textContent()).includes('Charge'));assert.equal(await act('attack').isDisabled(),true);await act('menu').first().tap();await act('close').tap();await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS 320/390 fresh Triangle Charge displays12 damage, directional travel and cooldown unchanged.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
