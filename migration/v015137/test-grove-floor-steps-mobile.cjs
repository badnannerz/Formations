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






 const key='formations:expeditions:world:v3';
 const data=async(depth)=>frame.evaluate(({key,depth})=>{const E=ExpeditionWorldMode,W=KingdomsWorld,s=JSON.parse(parent.FormationsSave.getItem(key)),events=E.events(),rows=Object.entries(events).filter(([id,e])=>(W.depthOf(+id)||0)===depth&&e.budgetLimit);return {marker:s.groveBudgetFloors['0:'+depth],rows:rows.map(([id,e])=>[id,e.budgetPoints,e.budgetLimit]),boss:parent.FormationsKingdomsCombat.expeditionBudget(Object.values(events).find(e=>e.boss).enemy)};},{key,depth});const stored=[];
 for(let depth=0;depth<3;depth++){if(depth){await frame.evaluate(({key,depth})=>{const W=KingdomsWorld,s=JSON.parse(parent.FormationsSave.getItem(key));s.world.pos=W.depths[depth-1].entry;s.world.explored=W.visible(s.world.pos,true);parent.FormationsSave.setItem(key,JSON.stringify(s));},{key,depth});await page.reload();frame=await enter(page,'Continue');}const d=await data(depth);assert.equal(d.marker.score,0);assert.equal(d.marker.capV,3);assert.equal(d.boss,36);assert(d.rows.length>0);assert(d.rows.every(r=>r[2]===[5,12,20][depth]&&r[1]<=r[2]));stored.push(d.rows);}
 await page.reload();frame=await enter(page,'Continue');assert.deepEqual((await data(2)).rows,stored[2]);assert.equal(errors.length,0,JSON.stringify(errors));console.log('PASS real mobile Grove floor entries at identical rushed pressure, 5/12/20 caps, all three floor snapshots and exact resume; boss unchanged.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
