// Real Expedition entry/playback smoke in mobile-sized Chromium; isolated localhost save fixture.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const key='formations:expeditions:world:v3';
async function enter(page,btn){await page.getByRole('button',{name:'Alternate Modes',exact:true}).click();await page.getByRole('button',{name:'Expeditions',exact:true}).click();await page.getByRole('button',{name:btn,exact:true}).click();const frame=page.frameLocator('iframe[title="Formations Expeditions world"]');await frame.locator('#world-grid .world-tile').first().waitFor({state:'visible',timeout:60000});return page.frames().find(f=>f.url()==='about:srcdoc');}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const ctx=await browser.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port);let frame=await enter(page,'New Run');
 const read=()=>page.evaluate(key=>JSON.parse(window.FormationsSave.getItem(key)),key);


 const starter=await read(),u=starter.army[0],shape=u.shape;
 await frame.locator('#k15-army-slots .k15-regiment').first().click();assert.equal(await frame.locator('#exp-party-fusion-ready').count(),0);await frame.getByRole('button',{name:'Close',exact:true}).click();
 starter.fusion.regular[shape]=3;starter.fusion.greater[shape]=2;
 await page.evaluate(s=>FormationsSave.setItem('formations:expeditions:world:v3',JSON.stringify(s)),starter);
 await page.reload();frame=await enter(page,'Continue');await frame.locator('#k15-army-slots .k15-regiment').first().click();const ready=()=>frame.locator('#exp-party-fusion-ready');assert(await ready().isVisible());await ready().click();assert.deepEqual((await read()).fusion,starter.fusion);await frame.getByRole('button',{name:/→ Gold · 3\/2/}).click();
 let saved=await read();assert.equal(saved.army[0].fusionGrade,2);assert.equal(saved.fusion.regular[shape],1);assert.equal(saved.enemyTurn,starter.enemyTurn);
 await frame.getByRole('button',{name:'Back to party',exact:true}).click();assert.equal(await ready().count(),0);
 saved.fusion.greater[shape]=3;await page.evaluate(s=>FormationsSave.setItem('formations:expeditions:world:v3',JSON.stringify(s)),saved);await page.reload();frame=await enter(page,'Continue');await frame.locator('#k15-army-slots .k15-regiment').first().click();assert(await ready().isVisible());await ready().click();await frame.getByRole('button',{name:/→ Platinum · 3\/3/}).click();await frame.getByRole('button',{name:'Back to party',exact:true}).click();assert.equal(await ready().count(),0);assert.equal((await read()).army[0].fusionGrade,3);assert.equal(errors.length,0,errors.join('\n'));console.log('PASS mobile party Fusion ready: hidden with insufficient elements, no cost opening, Gold and Platinum, reevaluate after fusion, no turn.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
