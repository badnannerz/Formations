const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{




















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await act('practice-choose').tap();await page.locator('[data-ac="practice-pick"][data-shape="13"]').tap();await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 const box=await page.locator('#acBoard').boundingBox(),point=(x,y)=>({x:box.x+box.width*x/100,y:box.y+box.height*y/100}),cdp=await page.context().newCDPSession(page),touch=(type,ps)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ps});const b=await unit(33).boundingBox(),c={x:b.x+b.width/2,y:b.y+b.height/2};const tap=async(p)=>{await touch('touchStart',[{...p,id:1}]);await touch('touchEnd',[]);};const move=async(x,y)=>{await touch('touchMove',[{...point(x,y),id:1}]);await page.locator('.ac-beam-readout332').waitFor({state:'attached'});const want=15+42-18*Math.max(0,Math.min(1,(Math.abs(x-15)-5)/35));await page.waitForFunction(w=>Math.abs(Number(document.querySelector('line.ac-beam-line332.ac-aim')?.getAttribute('x2'))-w)<.6,want,{timeout:2000});};const val=async()=>{const l=page.locator('line.ac-beam-line332.ac-aim');return [Number(await l.getAttribute('x2')),await page.locator('.ac-beam-readout332').textContent(),await page.locator('.ac-beam-cone332.ac-aim').count()];};
 await tap(c);await touch('touchStart',[{...c,id:1}]);await move(19,50);let [x,t,k]=await val();assert(Math.abs(x-57)<.2);assert(t.includes('25.0 dmg'));assert.equal(k,0);
 await move(37.5,50);[x,t,k]=await val();assert(Math.abs(x-48)<.5);assert(t.includes('19.5 dmg')||t.includes('19.4 dmg')||t.includes('19.6 dmg'));assert.equal(k,1);await move(85,50);[x,t,k]=await val();assert(Math.abs(x-39)<.2);assert(t.includes('14.0 dmg'));assert(t.includes('60°'));assert.equal(k,1);await page.screenshot({path:'/tmp/lens-spread332-'+width+'.png'});await touch('touchEnd',[]);const tele=page.locator('line.ac-beam-line332.ac-telegraph');await tele.waitFor({state:'attached'});assert(Math.abs(Number(await tele.getAttribute('x2'))-39)<.2);assert.equal(await page.locator('.ac-beam-cone332.ac-telegraph').count(),1);assert(await act('attack').isDisabled());await act('practice-reset').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();await page.waitForTimeout(330);
 const q=await act('attack').boundingBox();await touch('touchStart',[{x:q.x+q.width/2,y:q.y+q.height/2,id:1}]);await move(19,50);[x,t,k]=await val();assert(Math.abs(x-57)<.2);assert(t.includes('25.0 dmg'));await touch('touchCancel',[]);assert(!await act('attack').isDisabled());await act('menu').first().tap();await act('close').tap();await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS 320/390 Lens near/mid/far continuous range/damage/cone, exact committed geometry, button drag, cancel.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
