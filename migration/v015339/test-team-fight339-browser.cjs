const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{























 const errors=[];for(const [width,height] of [[844,390],[915,412],[390,844]]){
 const landscape=width>height,page=await browser.newPage({viewport:{width,height},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>{Object.defineProperty(screen.orientation,'lock',{value:()=>Promise.reject(Error('unsupported test lock')),configurable:true});});
 const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]');await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await page.locator('[data-ac="objective"][data-mode="capture"]').tap();await page.locator('[data-ac="team-choose"][data-size="1"]').tap();await act('team-start').tap();
 if(!landscape){await act('orientation-portrait').waitFor();assert.equal(await page.locator('#acBoard').count(),0);await act('orientation-portrait').tap();}
 const world=landscape?Math.round(width/height*100000)/1000:100,c=page.locator('rect.ac-capture-zone');assert.equal(await c.getAttribute('width'),'64');assert.equal(await c.getAttribute('height'),'26');assert.equal(Number(await c.getAttribute('y')),5);assert.equal(await page.locator('.ac-lines').getAttribute('viewBox'),'0 0 '+world+' 100');
 const b=await page.locator('#acBoard').boundingBox(),vp=await page.evaluate(()=>({w:visualViewport.width,h:visualViewport.height}));if(landscape){assert(Math.abs(b.width-vp.w)<=1,JSON.stringify({b,vp}));assert(Math.abs(b.height-vp.h)<=1,JSON.stringify({b,vp}));assert(Math.abs(b.x)<=1&&Math.abs(b.y)<=1);assert(!await act('attack').isVisible());await page.screenshot({path:'/tmp/team339-'+width+'.png'});await page.setViewportSize({width:390,height:844});await page.getByText('Rotate back to landscape',{exact:true}).waitFor();assert.equal(await page.locator('.ac-lines').getAttribute('viewBox'),'0 0 '+world+' 100');await page.setViewportSize({width,height});await page.locator('.ac-orientation339').waitFor({state:'detached'});await act('land-menu').tap();await page.locator('[data-land-ac="menu"]').tap();}else{await page.setViewportSize({width:844,height:390});await act('orientation-restart').waitFor();await act('orientation-restart').tap();assert.equal(await page.locator('.ac-lines').getAttribute('viewBox'),'0 0 216.41 100');}
 console.log('actual viewport',width,height,world,b,vp);await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual wide native entry, portrait unsupported fallback, rotation/pause/restart and full board geometry');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
