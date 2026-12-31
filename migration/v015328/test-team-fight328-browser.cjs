const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{


















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await page.locator('[data-ac="team-choose"][data-size="3"]').tap();await pick(14).tap();await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 await page.locator('[data-ac="roster-unit"][data-id="34"]').tap();assert((await act('attack').textContent()).includes('Sanctuary Bolt'));assert((await act('defend').textContent()).includes('Guardian Dash'));const box=await page.locator('#acBoard').boundingBox();const cdp=await page.context().newCDPSession(page),touch=(type,ps)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ps});const point=(x,y)=>({x:box.x+box.width*x/100,y:box.y+box.height*y/100});const center=async(id)=>{const b=await unit(id).boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2}};const tap=async(p)=>{await touch('touchStart',[{...p,id:1}]);await touch('touchEnd',[]);};
 let q=await center(34);await tap(q);await tap(q);await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.ac-unit[data-id="34"]').style.top)-50)<.2,null,{timeout:5000});assert((await unit(3).locator('.ac-hp em').getAttribute('title')).includes('18 HP'));assert(!await unit(2).locator('.ac-hp em').isVisible());await page.waitForTimeout(330);await page.locator('[data-ac="roster-unit"][data-id="34"]').tap();await act('attack').tap();const target=point(95,50);await tap(target);await page.locator('.ac-support-shot328.side0').waitFor({state:'attached',timeout:5000});assert.equal(await page.locator('.ac-barrier-zone.side0').count(),0);await act('menu').first().tap();await act('close').tap();await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 Inverted Triangle nearest ally dash18 shield, aimed traveling piercing support bolt, no old barrier.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
