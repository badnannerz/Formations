const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{























 const errors=[];for(const [width,height] of [[844,390],[740,360],[320,720],[390,720]]){
 const landscape=width>height,world=landscape?Math.round(width/height*100000)/1000:100,page=await browser.newPage({viewport:{width,height},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await page.locator('[data-ac="objective"][data-mode="capture"]').tap();await page.locator('[data-ac-capture-time]').evaluate(e=>{e.value='35';e.dispatchEvent(new Event('input',{bubbles:true}));});await page.locator('[data-ac="team-choose"][data-size="1"]').tap();assert.equal(await page.locator('[data-ac-capture-time]').inputValue(),'35');await act('team-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 const c=page.locator('rect.ac-capture-zone');assert.equal(await c.getAttribute('width'),'64');assert.equal(await c.getAttribute('height'),'26');assert.equal(Number(await c.getAttribute('x')),world/2-32);assert.equal(Number(await c.getAttribute('y')),5);assert((await page.locator('#acObjective').textContent()).includes('35s'));assert.equal(await page.locator('.ac-lines').getAttribute('viewBox'),'0 0 '+world+' 100');assert(Math.abs(parseFloat(await unit(1).evaluate(e=>e.style.left))-100*15/world)<.001);
 const b=await page.locator('#acBoard').boundingBox();assert(Math.abs(b.width/b.height-world/100)<.05);const vp=await page.locator('#actionClocks290').evaluate(e=>({scroll:e.scrollHeight,client:e.clientHeight,width:e.clientWidth}));if(landscape){assert(vp.scroll<=vp.client+1);assert(vp.width>=width-1);assert(b.width>=width*.89);assert(b.height>=height*.96);assert(await act('attack').isVisible());assert(await act('defend').isVisible());assert(await act('focus-order').isVisible());assert(await act('group-clear').isVisible());await page.screenshot({path:'/tmp/team-capture335-'+width+'.png'});}else{assert(await act('attack').isVisible());assert(await act('defend').isVisible());}
 const cdp=await page.context().newCDPSession(page),touch=(type,ps)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ps}),point=async(x,y)=>{const bb=await page.locator('#acBoard').boundingBox();return {x:bb.x+bb.width*x/world,y:bb.y+bb.height*y/100};},center=async(e)=>{const bb=await e.boundingBox();return {x:bb.x+bb.width/2,y:bb.y+bb.height/2};},tap=async(x,y)=>{const p=await point(x,y);await page.touchscreen.tap(p.x,p.y);};await tap(world/2,13);await page.waitForFunction(()=>document.querySelector('.ac-unit.side0').classList.contains('moving'));await page.waitForTimeout(200);
 // Mid-match orientation preserves world dimensions. Default landscape menu exits without losing event state unexpectedly.
 if(landscape){await page.setViewportSize({width:390,height:720});assert.equal(await page.locator('.ac-lines').getAttribute('viewBox'),'0 0 '+world+' 100');await page.getByText('Rotate back to landscape',{exact:true}).waitFor();await page.setViewportSize({width,height});await page.locator('.ac-orientation339').waitFor({state:'detached'});await act('land-menu').tap();assert(await page.locator('[data-land-ac="menu"]').isVisible());await page.locator('[data-land-ac="menu"]').tap();}else await act('menu').first().tap();
 await page.locator('[data-ac="objective"][data-mode="elimination"]').tap();await act('practice-choose').tap();await page.locator('[data-ac="practice-pick"][data-shape="13"]').tap();await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();const u=unit(33);assert.equal(await page.locator('.ac-lines').getAttribute('viewBox'),'0 0 '+world+' 100');const centerX=world/2+10;assert(Math.abs(parseFloat(await unit(12).evaluate(e=>e.style.left))-100*centerX/world)<.01);assert.equal(await page.locator('.ac-unit.side1 .ac-sandbag').count(),3);
 // Beam gesture in real wide world (short raw drag preserves max range) then second finger zone in same geometry.
 const cc=await center(u),tapC=async()=>{await touch('touchStart',[{...cc,id:1}]);await touch('touchEnd',[]);};await tapC();await touch('touchStart',[{...cc,id:1}]);await touch('touchMove',[{...await point(19,50),id:1}]);await page.locator('.ac-beam-readout332').waitFor({state:'attached'});assert((await page.locator('.ac-beam-readout332').textContent()).includes('25.0 dmg'));await touch('touchEnd',[]);await page.locator('.ac-beam-line332.ac-telegraph').waitFor({state:'attached'});await page.waitForTimeout(1600);
 // Focus icon can traverse whole arena; Stop by actual tap on focused recruit.
 const icon=await center(act('focus-order')),target=await center(unit(12));await touch('touchStart',[{...icon,id:1}]);await touch('touchMove',[{...target,id:1}]);await page.locator('.ac-focus-reticle334.valid').waitFor({state:'attached'});await touch('touchEnd',[]);await page.locator('.ac-focus-reticle334.locked').waitFor({state:'attached'});await page.waitForTimeout(350);const after=await center(u);await page.touchscreen.tap(after.x,after.y);assert.equal(await page.locator('.ac-focus-reticle334.locked').count(),0);
 if(landscape){await act('land-menu').tap();await act('land-controls').tap();assert(await act('attack').isVisible());await act('land-menu').tap();await page.locator('[data-land-ac="menu"]').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();const p1=await point(35,18),p2=await point(3,86);await touch('touchStart',[{...p1,id:1}]);await touch('touchMove',[{...p2,id:1}]);await touch('touchEnd',[]);await page.waitForFunction(()=>document.querySelectorAll('.ac-unit.group-selected').length===3);const ico=await center(act('focus-order')),t=await center(unit(12));await touch('touchStart',[{...ico,id:1}]);await touch('touchMove',[{...t,id:1}]);await page.locator('.ac-focus-reticle334.valid').waitFor({state:'attached'});await touch('touchEnd',[]);await page.waitForFunction(()=>document.querySelectorAll('.ac-focus-line334.locked').length===3);await page.waitForTimeout(330);await page.keyboard.press('s');await page.waitForFunction(()=>document.querySelectorAll('.ac-focus-line334.locked').length===0);await act('land-menu').tap();await page.locator('[data-land-ac="menu"]').tap();}else await act('menu').first().tap();await act('close').tap();await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 844x390/740x360 landscape exact viewport-ratio fixed geometry, rectangle/time, no scroll/compact selected skills and focus/deselect, orientation preserved, Lens/focus/Stop and portrait regression.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
