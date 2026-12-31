const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{























 const errors=[];for(const [width,height] of [[320,720],[390,720],[844,390]]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await act('practice-choose').tap();await page.locator('[data-ac="practice-pick"][data-shape="1"]').tap();await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 assert.equal(await page.locator('.ac-unit.side0').count(),1);assert.equal(await page.locator('.ac-unit.side1 .ac-sandbag').count(),3);
 if(width>height){await act('land-menu').tap();await act('land-controls').tap();}
 await page.waitForFunction(()=>document.querySelector('#acDetails').textContent.includes('70/70 HP'));assert.equal(await page.locator('.ac-unit.side0 .ac-hp i').evaluate(e=>e.style.width),'100%');
 if(width>height){await act('land-menu').tap();await page.locator('[data-land-ac="menu"]').tap();}else await act('menu').first().tap();
 await page.locator('[data-ac="team-choose"][data-size="1"]').tap();await act('team-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();assert.equal(await page.locator('.ac-unit.side0').count(),1);assert.equal(await page.locator('.ac-unit.side1').count(),1);
 if(width>height){await act('land-menu').tap();await act('land-controls').tap();}
 await page.waitForFunction(()=>document.querySelector('#acDetails').textContent.includes('70/70 HP'));await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual mobile Circle solo and 1v1 selected max HP70, dummy count3, portrait320/390 and landscape844.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
