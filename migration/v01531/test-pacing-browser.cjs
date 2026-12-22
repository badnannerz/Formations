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
 const freshSave=await read();assert.equal(freshSave.compactPaceV,1);assert.equal(freshSave.paceStarterWins,0);
 async function check(region,compact){await frame.evaluate(({key,region,compact})=>{
  const W=window.KingdomsWorld,s=JSON.parse(parent.FormationsSave.getItem(key));s.seed=123456789;s.region=region;s.status='active';s.world.pos=W.districts[region].home;s.world.explored=W.visible(s.world.pos,true);s.used=[];s.patrols={};s.spawned={};s.spawnClock={};s.spawnCount={};s.enemyTurn=0;s.wild={};s.fledUntil={};s.surroundIds=[];s.battlePending=null;s.pending=null;if(compact){s.compactPaceV=1;s.paceStarterWins=0;}else {delete s.compactPaceV;delete s.paceStarterWins;}parent.FormationsSave.setItem(key,JSON.stringify(s));
 },{key,region,compact});await page.reload();frame=await enter(page,'Continue');
 return frame.evaluate(()=>{
  const W=window.KingdomsWorld,E=window.ExpeditionWorldMode,events=E.events(),rows=Object.entries(events),mobile=rows.filter(([,e])=>e.kind==='fight'&&!e.guardian&&!e.boss&&!e.treasureGuard);
  const dist=(start,target)=>{const d=new Map([[start,0]]),q=[start];for(let i=0;i<q.length;i++)for(const j of W.neighbors(q[i]))if(W.depthOf(j)===W.depthOf(start)&&E.canMove(j)&&!d.has(j)&&!events[j]?.treasureGuard&&events[j]?.kind!=='treasure'){d.set(j,d.get(q[i])+1);q.push(j);}return d.get(target);};
  const surface=rows.find(([id,e])=>W.depthOf(+id)===0&&e.kind==='portal'),region=JSON.parse(parent.FormationsSave.getItem('formations:expeditions:world:v3')).region,counts=[0,1,2,3].map(d=>mobile.filter(([i])=>W.depthOf(+i)===d).length);
  let steps=dist(W.districts[region].home,+surface[0]);if(!Number.isFinite(steps))throw Error('Surface entrance unreachable');const floors=[];
  for(const [i,d] of W.depths.entries()){const gd=events[d.gate];if(!gd?.guardian||Boolean(gd.boss)!==(i===2))throw Error('Missing guardian/boss');let n=dist(d.entry,d.gate);if(i<2){const portal=events[d.down];if(portal?.gate!==d.gate||portal?.to!==W.depths[i+1].entry)throw Error('Wrong stair gate');n+=dist(d.gate,d.down);}if(!Number.isFinite(n))throw Error('Unreachable guardian/stair');steps+=n;floors.push({gate:d.gate-d.entry,down:d.down===null?null:d.down-d.entry});}
  return {steps,counts,floors,branches:rows.filter(([,e])=>e.treasureGuard).length,scrolls:rows.filter(([,e])=>e.kind==='scroll').length,shops:rows.filter(([,e])=>e.kind==='shop').length};
 });
 }
 for(let region=0;region<3;region++){const old=await check(region,false),compact=await check(region,true);assert(old.steps>=170);assert(compact.steps<=112);assert(compact.counts[0]<=6&&compact.counts.slice(1).every(n=>n<=3));assert(compact.branches>=old.branches&&compact.scrolls>=old.scrolls&&compact.shops===1);assert.deepEqual(compact.floors,[{gate:6,down:8},{gate:6,down:8},{gate:7,down:null}]);console.log('Actual region '+region+' direct path '+old.steps+' -> '+compact.steps+', mobile patrols '+old.counts.reduce((a,b)=>a+b,0)+' -> '+compact.counts.reduce((a,b)=>a+b,0)+'; guarded branches '+compact.branches);}
 // Actual compact stair interaction must remain blocked before the guardian falls.
 const fixture=await frame.evaluate(key=>{const W=window.KingdomsWorld,d=W.depths[0],s=JSON.parse(parent.FormationsSave.getItem(key));s.world.pos=d.down;s.world.explored=W.visible(d.down,true);s.used=s.used.filter(i=>i!==d.gate);parent.FormationsSave.setItem(key,JSON.stringify(s));return {down:d.down,gate:d.gate,next:W.depths[1].entry};},key);
 await page.reload();frame=await enter(page,'Continue');
 await frame.evaluate(i=>window.ExpeditionWorldMode.interact(i),fixture.down);assert.equal((await read()).world.pos,fixture.down);
 await frame.evaluate(({key,gate})=>{const s=JSON.parse(parent.FormationsSave.getItem(key));s.used.push(gate);parent.FormationsSave.setItem(key,JSON.stringify(s));},{key,gate:fixture.gate});
 await page.reload();frame=await enter(page,'Continue');await frame.evaluate(i=>window.ExpeditionWorldMode.interact(i),fixture.down);assert.equal((await read()).world.pos,fixture.next);
 assert(!errors.length,JSON.stringify(errors));console.log('PASS actual mobile-width Expedition setup all three existing regions, legacy generation and compact guardian stairs still locked until victory.');
 await ctx.close();
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
