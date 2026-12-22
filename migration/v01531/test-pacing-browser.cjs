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
 const freshSave=await read();assert.equal(freshSave.compactPaceV,1);
 async function check(region,compact){await frame.evaluate(({key,region,compact})=>{
  const W=window.KingdomsWorld,s=JSON.parse(parent.FormationsSave.getItem(key));s.seed=123456789;delete s.replayV;delete s.attritionV;delete s.gearRollV;delete s.gearRolls;delete s.challenges;delete s.monoColor;s.region=region;s.status='active';s.world.pos=W.districts[region].home;s.world.explored=W.visible(s.world.pos,true);s.used=[];s.patrols={};s.spawned={};s.spawnClock={};s.spawnCount={};s.enemyTurn=0;s.wild={};s.fledUntil={};s.surroundIds=[];s.battlePending=null;s.pending=null;if(compact){s.compactPaceV=1;}else {delete s.compactPaceV;delete s.paceStarterWins;}parent.FormationsSave.setItem(key,JSON.stringify(s));
 },{key,region,compact});await page.reload();frame=await enter(page,'Continue');
 return frame.evaluate(()=>{
  const W=window.KingdomsWorld,E=window.ExpeditionWorldMode,events=E.events(),rows=Object.entries(events),mobile=rows.filter(([,e])=>e.kind==='fight'&&!e.guardian&&!e.boss&&!e.treasureGuard);
  const dist=(start,target)=>{const d=new Map([[start,0]]),q=[start];for(let i=0;i<q.length;i++)for(const j of W.neighbors(q[i]))if(W.depthOf(j)===W.depthOf(start)&&(W.tile(j)==='r'||W.depthOf(j)&&W.tile(j)==='a')&&!d.has(j)&&!events[j]?.treasureGuard&&events[j]?.kind!=='treasure'){d.set(j,d.get(q[i])+1);q.push(j);}return d.get(target);};
  const surface=rows.find(([id,e])=>W.depthOf(+id)===0&&e.kind==='portal'),region=JSON.parse(parent.FormationsSave.getItem('formations:expeditions:world:v3')).region,counts=[0,1,2,3].map(d=>mobile.filter(([i])=>W.depthOf(+i)===d).length);
  let steps=dist(W.districts[region].home,+surface[0]);if(!Number.isFinite(steps))throw Error('Surface entrance unreachable');const floors=[];
  for(const [i,d] of W.depths.entries()){const gd=events[d.gate];if(!gd?.guardian||Boolean(gd.boss)!==(i===2))throw Error('Missing guardian/boss');let n=dist(d.entry,d.gate);if(i<2){const portal=events[d.down];if(portal?.gate!==d.gate||portal?.to!==W.depths[i+1].entry)throw Error('Wrong stair gate');n+=dist(d.gate,d.down);}if(!Number.isFinite(n))throw Error('Unreachable guardian/stair');steps+=n;floors.push({gate:d.gate-d.entry,down:d.down===null?null:d.down-d.entry});}
  return {steps,counts,floors,branches:rows.filter(([,e])=>e.treasureGuard).length,scrolls:rows.filter(([,e])=>e.kind==='scroll').length,shops:rows.filter(([,e])=>e.kind==='shop').length};
 });
 }
 for(let region=0;region<3;region++){const old=await check(region,false),compact=await check(region,true);assert(old.steps>=170);assert(compact.steps<=176&&compact.steps>=110);assert(compact.counts[0]<=8&&compact.counts.slice(1).every(n=>n<=4));assert(compact.branches>=old.branches&&compact.scrolls>=old.scrolls&&compact.shops===1);assert(compact.floors.slice(0,2).every(d=>d.down>=10&&d.down<=14&&[2,3].includes(d.down-d.gate)));assert(compact.floors[2].gate>=8&&compact.floors[2].gate<=12&&compact.floors[2].down===null);console.log('Actual region '+region+' direct path '+old.steps+' -> '+compact.steps+', mobile patrols '+old.counts.reduce((a,b)=>a+b,0)+' -> '+compact.counts.reduce((a,b)=>a+b,0)+'; guarded branches '+compact.branches);}
 // Actual compact stair interaction must remain blocked before the guardian falls.
 const fixture=await frame.evaluate(key=>{const W=window.KingdomsWorld,d=W.depths[0],s=JSON.parse(parent.FormationsSave.getItem(key));s.world.pos=d.down;s.world.explored=W.visible(d.down,true);s.used=s.used.filter(i=>i!==d.gate);parent.FormationsSave.setItem(key,JSON.stringify(s));return {down:d.down,gate:d.gate,next:W.depths[1].entry};},key);
 await page.reload();frame=await enter(page,'Continue');
 await frame.evaluate(i=>window.ExpeditionWorldMode.interact(i),fixture.down);assert.equal((await read()).world.pos,fixture.down);
 await frame.evaluate(({key,gate})=>{const s=JSON.parse(parent.FormationsSave.getItem(key));s.used.push(gate);parent.FormationsSave.setItem(key,JSON.stringify(s));},{key,gate:fixture.gate});
 await page.reload();frame=await enter(page,'Continue');await frame.evaluate(i=>window.ExpeditionWorldMode.interact(i),fixture.down);assert.equal((await read()).world.pos,fixture.next);
 const chest=await frame.evaluate(key=>{const W=window.KingdomsWorld,E=window.ExpeditionWorldMode,events=E.events(),s=JSON.parse(parent.FormationsSave.getItem(key)),[id,e]=Object.entries(events).find(([id,v])=>v.kind==='treasure');s.world.pos=+id;s.world.explored=W.visible(+id,true);s.used=[e.gate];s.items=[];s.gear=parent.FormationsExpeditionGear.empty();s.fusion=parent.FormationsExpeditionFusion.empty();parent.FormationsSave.setItem(key,JSON.stringify(s));return +id;},key);
 await page.reload();frame=await enter(page,'Continue');await frame.evaluate(i=>window.ExpeditionWorldMode.interact(i),chest);await frame.getByRole('button',{name:'Open chest',exact:true}).click();
 const earned=await read();assert.equal(earned.items.length,1);assert.equal(Object.values(earned.fusion.greater).reduce((a,b)=>a+b,0),1);assert(earned.used.includes(chest));
 await frame.getByRole('button',{name:'Use Now',exact:true}).click();await frame.getByRole('button',{name:'Equipment · 1',exact:true}).click();await frame.getByRole('button',{name:'Equip',exact:true}).click();
 const equipped=await read();assert(Object.values(equipped.gear).includes(earned.items[0]));assert(await page.evaluate(gear=>Object.keys(window.FormationsExpeditionGear.effect(gear)).length>0,equipped.gear));await frame.getByRole('button',{name:'Close',exact:true}).click();
 // Nothing introduces a compulsory treasure gate: original guardian/boss event remains a fight.
 assert(await frame.evaluate(()=>Object.values(window.ExpeditionWorldMode.events()).some(e=>e.boss&&e.kind==='fight')));
 for(const region of [1,2]){
  await check(region,true);
  const mechanics=await frame.evaluate(()=>{const W=window.KingdomsWorld,E=window.ExpeditionWorldMode,events=E.events(),levers=Object.entries(events).filter(([id,e])=>e.ironSwitch).map(([id,e])=>({id:+id,guard:e.gate,depth:W.depthOf(+id)}));const boss=W.depths[2].gate;return {levers,boss,locked:!E.canMove(boss)};});
  assert.equal(mechanics.levers.length,region);assert(mechanics.locked);
  for(const [i,lever] of mechanics.levers.entries()){
   assert.equal(await frame.evaluate(id=>window.ExpeditionWorldMode.canMove(id),lever.id),false);
   await frame.evaluate(({key,lever})=>{const W=window.KingdomsWorld,s=JSON.parse(parent.FormationsSave.getItem(key));s.used.push(lever.guard);s.world.pos=lever.id;s.world.explored=W.visible(lever.id,true);parent.FormationsSave.setItem(key,JSON.stringify(s));},{key,lever});
   await page.reload();frame=await enter(page,'Continue');
   assert.equal(await frame.evaluate(id=>window.ExpeditionWorldMode.canMove(id),lever.id),true);
   await frame.evaluate(id=>window.ExpeditionWorldMode.interact(id),lever.id);
   assert((await read()).used.includes(lever.id));
   assert.equal(await frame.evaluate(id=>window.ExpeditionWorldMode.canMove(id),mechanics.boss),i===region-1);
  }
  assert(await frame.evaluate(boss=>window.ExpeditionWorldMode.encounterAt(boss)===boss,mechanics.boss));
  console.log('Actual regional lever locks: '+region+' lever(s) open boss approach, no required chest');
 }
 assert(!errors.length,JSON.stringify(errors));console.log('PASS actual mobile-width Expedition setup all regions, legacy generation, guardian stairs, real guarded chest grants and equips gear, optional fusion, and one Ironroot / two Confluence levers unlock their final bosses.');
 await ctx.close();
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
