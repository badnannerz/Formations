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


 const starter=await read();starter.fusion.regular={1:2};starter.fusion.greater={10:1};
 await page.evaluate(s=>FormationsSave.setItem('formations:expeditions:world:v3',JSON.stringify(s)),starter);
 await page.reload();frame=await enter(page,'Continue');
 await frame.locator('#exp-merge').click();await frame.getByRole('button',{name:/^Fusion elements ·/}).click();
 await frame.getByText('Direct conversions',{exact:true}).click();await frame.getByText('Convert regular elements',{exact:true}).click();
 await frame.getByRole('button',{name:'Upgrade: 2 × Circle → 1 × Moon',exact:true}).click();
 await frame.getByRole('button',{name:'Cancel',exact:true}).click();
 assert.equal((await read()).fusion.regular[1],2);
 await frame.getByText('Direct conversions',{exact:true}).click();await frame.getByText('Convert regular elements',{exact:true}).click();
 await frame.getByRole('button',{name:'Upgrade: 2 × Circle → 1 × Moon',exact:true}).click();
 await frame.getByRole('button',{name:'Confirm conversion',exact:true}).click();
 let saved=await read();assert.equal(saved.fusion.regular[1],0);assert.equal(saved.fusion.regular[2],1);assert.equal(saved.fusion.greater[10],1);
 await frame.getByText('Direct conversions',{exact:true}).click();await frame.getByText('Convert regular elements',{exact:true}).click();
 await frame.getByRole('button',{name:'Break down: 1 × Moon → 1 × Circle',exact:true}).click();
 await frame.getByRole('button',{name:'Confirm conversion',exact:true}).click();
 saved=await read();assert.equal(saved.fusion.regular[1],1);assert.equal(saved.fusion.regular[2],0);
 await frame.getByText('Direct conversions',{exact:true}).click();await frame.getByText('Convert greater elements',{exact:true}).click();
 await frame.getByRole('button',{name:'Break down: 1 × Star → 1 × Ninja Star',exact:true}).click();
 await frame.getByRole('button',{name:'Confirm conversion',exact:true}).click();
 saved=await read();assert.equal(saved.fusion.greater[9],1);assert.equal(saved.fusion.greater[10],0);assert.equal(saved.fusion.regular[1],1);
 await page.reload();frame=await enter(page,'Continue');assert.equal((await read()).fusion.greater[9],1);assert.equal(errors.length,0,errors.join('\n'));console.log('PASS mobile conversion cancellation, regular upgrade/breakdown, greater breakdown, and reload');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
