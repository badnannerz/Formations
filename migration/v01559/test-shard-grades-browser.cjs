const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const data=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);}catch{res.writeHead(404);res.end();}});
const key='formations:expeditions:world:v3',profile='formations:expeditions:profile:v2';
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const page=await browser.newPage({viewport:{width:412,height:915},isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port);

 async function entry(){await page.getByRole('button',{name:'Alternate Modes',exact:true}).click();await page.getByRole('button',{name:'Expeditions',exact:true}).click();}

 await entry();await page.getByRole('button',{name:'New Run',exact:true}).click();
 let frame=page.frameLocator('iframe[title="Formations Expeditions world"]');await frame.locator('#world-grid [data-index]').first().waitFor({timeout:30000});
 const read=()=>page.evaluate(key=>JSON.parse(window.FormationsSave.getItem(key)),key);
 await page.evaluate(key=>{const s=JSON.parse(window.FormationsSave.getItem(key));for(let i=0;i<3;i++){s.army[i].fusionGrade=s.baseParty[i].fusionGrade=i+1;}s.shapeItems=5;delete s.trimCount;window.FormationsSave.setItem(key,JSON.stringify(s));},key);
 await page.reload();await entry();await page.getByRole('button',{name:'Continue',exact:true}).click();await frame.locator('#world-grid [data-index]').first().waitFor({timeout:30000});
 await frame.locator('#exp-merge').click();const whole=frame.getByRole('button',{name:/Advance entire .*6 shape shards/});assert(await whole.isDisabled());
 await frame.getByRole('button',{name:/Increase to Square · 3 shape shards/}).click();let s=await read();assert.equal(s.shapeItems,2);assert.equal(s.baseParty[2].shape,4);assert.equal(s.baseParty[2].fusionGrade,3);
 assert(await frame.getByRole('button',{name:/Increase to Pentagon · 3 shape shards/}).isDisabled());
 await frame.getByRole('button',{name:'Trim shape · free'}).click();await frame.getByRole('button',{name:/Platinum Square → Triangle · 100% recovery/}).click();s=await read();assert.equal(s.shapeItems,3);assert.equal(s.baseParty[2].shape,3);assert.equal(s.trimCount,1);await page.reload();await entry();await page.getByRole('button',{name:'Continue',exact:true}).click();await frame.locator('#world-grid [data-index]').first().waitFor({timeout:30000});assert.deepEqual((await read()).baseParty,s.baseParty);assert.equal((await read()).shapeItems,3);assert.equal(errors.length,0,JSON.stringify(errors));console.log('PASS actual mobile grade-cost controls, insufficient disabled, Platinum trim guaranteed one shard, old save and reload.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
