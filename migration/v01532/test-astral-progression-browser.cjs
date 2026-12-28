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
 const initial=await read();assert.equal(initial.marshV,1);
 // Simulate an existing active v0.15.31 Confluence save, without the new campaign flag.
 await frame.evaluate(key=>{const s=JSON.parse(parent.FormationsSave.getItem(key)),W=window.KingdomsWorld;delete s.marshV;delete s.replayV;delete s.attritionV;delete s.gearRollV;delete s.gearRolls;delete s.challenges;delete s.monoColor;s.seed=123456789;s.region=2;s.world.pos=W.districts[2].home;s.world.explored=W.visible(s.world.pos,true);s.status='active';s.pending=null;s.battlePending=null;s.used=[];s.spawned={};s.patrols={};s.fledUntil={};s.gold=30;s.shapeItems=5;s.arcaneScrolls=['lunarsanctuary'];parent.FormationsSave.setItem(key,JSON.stringify(s));parent.FormationsSave.setItem('formations:expeditions:profile:v2',JSON.stringify({schema:1,seen:[true,true,false],cleared:[true,true,false],bestPower:42}));},key);
 await page.reload();frame=await enter(page,'Continue');assert.equal((await read()).marshV,1);
 // Fixture battles remain actual native combat. Choose an appropriate seeded
 // strong army for the UI progression test (not a claim about balance).
 async function prep(region){return frame.evaluate(({key,region})=>{
  const W=window.KingdomsWorld,E=window.ExpeditionWorldMode,ev=E.events(),s=JSON.parse(parent.FormationsSave.getItem(key)),C=parent.FormationsKingdomsCombat;
  const [id,event]=Object.entries(ev).find(([,e])=>e.boss),boss=+id;
  const p=W.neighbors(boss).find(i=>W.depthOf(i)===W.depthOf(boss)&&['r','a'].includes(W.tile(i))&&ev[i]?.kind!=='treasure');
  if(p===undefined)throw Error('No boss approach tile');const unit=(shape,color,fusionGrade)=>({shape,color,count:1,fusionGrade}),pad=x=>[...x,...Array(10-x.length).fill(null)];
  const builds=[
   {name:'Tidal Constellation',army:pad([unit(2,'White',2),unit(7,'Blue',2),unit(9,'Blue',3)]),learned:['tide'],gear:{weapon:'waveblade',armor:'riverguard',charm:'tidecharm'}},
   {name:'Solar Crown',army:pad([unit(1,'Blue',2),unit(3,'White',2),unit(10,'Red',3)]),learned:['crown'],gear:{weapon:'needle',armor:'ironplate',charm:'scoutcharm'}},
   {name:'Balanced Ladder',army:pad([unit(6,'Yellow',2),unit(8,'Brown',2),unit(10,'Blue',3)]),learned:[],gear:{weapon:'sunlance',armor:'ironplate',charm:'stormcharm'}},
   {name:'Overleveled smoke fixture',army:pad([unit(2,'White',3),unit(7,'Blue',3),unit(9,'Blue',3)]),learned:['tide'],gear:{weapon:'waveblade',armor:'riverguard',charm:'tidecharm'}},
   {name:'Overleveled burst',army:pad([unit(1,'Red',3),unit(3,'White',3),unit(10,'Orange',3)]),learned:['imperialcrown'],gear:{weapon:'sunlance',armor:'ironplate',charm:'scoutcharm'}}
  ];
  const simulate=(build,seed)=>{const C=parent.FormationsKingdomsCombat,gear=parent.FormationsExpeditionGear.effect(build.gear);const session=C.create(build.army,event.enemy,seed,{playerFirst:true,openingSide:0,expeditionParty:true,expeditionArcaneKeys:build.learned,expeditionEnemyFormation:true,expeditionFusion:true,equipment:gear,playerFortification:1,enemyFortification:1,enemyReinforcement:1});let outcome,rounds=0;try{outcome=session.step();for(;rounds<60&&!outcome.done;rounds++)outcome=session.step({taunt:{},expeditionTactics:true,target:null});return {win:!!(outcome.done&&outcome.survivors[0].some(Boolean)&&!outcome.survivors[1].some(Boolean)),rounds};}finally{session.close();}};
  const results={},seed=(s.seed^Math.imul(boss+1,2654435761)^region)>>>0;
  for(const build of builds.slice(0,3)){results[build.name]=Array.from({length:4},(_,n)=>simulate(build,(seed+n*1009)>>>0));}
  const chosen=builds.find(b=>simulate(b,seed).win);if(!chosen)throw Error('Even strong native fixture cannot defeat boss '+event.name+' '+JSON.stringify(results));
  const active=C.arcaneMatchKeys(event.enemy);
  if(region===3&&(!active.includes('imperialcrown')||event.enemy[event.commander].shape!==10))throw Error('Final boss does not activate its Star recipe '+JSON.stringify({active,event}));
  if(region===2)s.astralBossV=0; // Legacy Imperial Crown finale contract; modern finale has its own v015146 fixture.
  s.world.pos=p;s.world.explored=W.visible(p,true);s.used=Object.keys(ev).map(Number).filter(i=>i!==boss);s.spawned={};s.spawnClock={};s.spawnCount={};s.patrols={};s.surroundIds=[];s.fledUntil={};s.wild={};s.enemyTurn=0;s.pending=null;s.battlePending=null;s.status='active';s.army=chosen.army;s.baseParty=JSON.parse(JSON.stringify(chosen.army));s.arcaneScrolls=[...new Set([...s.arcaneScrolls,...chosen.learned])];s.gear=chosen.gear;s.items=Object.values(chosen.gear);s.armed=null;s.recovery=null;
  parent.FormationsSave.setItem(key,JSON.stringify(s));
  return {boss,p,chosen:chosen.name,results,active,bossName:event.name};
 },{key,region});}
 async function defeat(fixture,want){await page.reload();frame=await enter(page,'Continue');await frame.locator('#world-grid [data-index="'+fixture.boss+'"]').click();let s=await read(),attempt=0;while(s.status==='active'&&attempt++<40){try{await page.getByRole('button',{name:'Attack',exact:true}).click({timeout:1800});}catch{}s=await read();if(s.status==='lost')throw Error('Unexpected loss '+JSON.stringify(fixture));}assert.equal(s.status,want,JSON.stringify({fixture,status:s.status,errors}));assert(s.used.includes(fixture.boss));assert.equal(s.world.pos,fixture.p);return s;}
 const c=await prep(2);console.log('Confluence smoke combat '+JSON.stringify(c));const cleared=await defeat(c,'cleared');if(await frame.getByRole('button',{name:'Continue',exact:true}).isVisible())await frame.getByRole('button',{name:'Continue',exact:true}).click();await frame.getByRole('button',{name:'Enter Astral Marsh',exact:true}).click();
 const arrived=await read();assert.equal(arrived.region,3);assert.equal(arrived.status,'active');assert.equal(arrived.gold,cleared.gold);assert.equal(arrived.shapeItems,cleared.shapeItems);assert.deepEqual(arrived.items,cleared.items);assert.deepEqual(arrived.arcaneScrolls,cleared.arcaneScrolls);assert.deepEqual(arrived.fusion,cleared.fusion);
 const p0=await page.evaluate(()=>JSON.parse(window.FormationsSave.getItem('formations:expeditions:profile:v2')));assert(p0.cleared[2]&&p0.reached[3]);assert.equal(p0.seen.length,4);
 const mapStats=await frame.evaluate(()=>{const W=window.KingdomsWorld,E=window.ExpeditionWorldMode,ev=E.events(),rows=Object.entries(ev),boss=rows.find(([,e])=>e.boss);return {start:W.districts[3].home,floors:W.depths.map(d=>d.down),bossDepth:W.depthOf(+boss[0]),boss:boss[1].name,deepEvents:rows.filter(([id])=>W.depthOf(+id)===3).length,scrolls:rows.filter(([,e])=>e.kind==='scroll').length,arcane:rows.filter(([,e])=>e.arcane&&!e.boss).length,ambience:document.querySelectorAll('.exp-ambient-astral-mote,.exp-ambient-astral-lily,.exp-ambient-astral-mist,.exp-ambient-astral-reed').length,music:window.KingdomsMusicContext()};});
 assert.equal(arrived.world.pos,mapStats.start);assert.equal(mapStats.floors[1],null);assert.equal(mapStats.bossDepth,2);assert.equal(mapStats.boss,'Astral Weaver');assert.equal(mapStats.deepEvents,0);assert.equal(mapStats.scrolls,3);assert(mapStats.arcane>0);assert.equal(mapStats.music,'astral-marsh');console.log('Actual Confluence -> Astral transition: '+JSON.stringify(mapStats));
 const final=await prep(3);console.log('Native final boss sanity results (4 seeds each, equal fusion investment, geared builds): '+JSON.stringify(final.results));assert(final.active.includes('imperialcrown'));
 const completed=await defeat(final,'won');if(await frame.getByRole('button',{name:'Continue',exact:true}).isVisible())await frame.getByRole('button',{name:'Continue',exact:true}).click();
 await frame.getByRole('heading',{name:'Expedition complete!',exact:true}).waitFor({timeout:30000});assert(await frame.getByText('You conquered all four regions in one run and defeated the Astral Weaver.',{exact:true}).isVisible());
 const profile=await page.evaluate(()=>JSON.parse(window.FormationsSave.getItem('formations:expeditions:profile:v2')));assert(profile.cleared[3]&&profile.seen[3]&&profile.reached[3]);assert.equal(completed.region,3);assert(!errors.length,JSON.stringify(errors));
 console.log('PASS real mobile-width Expedition: existing Confluence save migrated, actual Leviathan victory, enter Astral with inventory and Arcane learned intact, two floors, active final Star Arcane and real final victory/profile across four regions.');
 // Returning from the main menu with a completed pre-Marsh run still offers
 // its recorded original victory, with optional continuation into new content.
 await frame.evaluate(key=>{const s=JSON.parse(parent.FormationsSave.getItem(key)),W=window.KingdomsWorld;delete s.marshV;s.region=2;s.status='won';s.world.pos=W.districts[2].home;s.world.explored=W.visible(s.world.pos,true);s.used=[];s.spawned={};s.patrols={};s.pending=null;s.battlePending=null;parent.FormationsSave.setItem(key,JSON.stringify(s));},key);
 await page.reload();frame=await enter(page,'Continue');assert.equal((await read()).status,'won');
 await frame.getByRole('button',{name:'Continue to Astral Marsh',exact:true}).click();assert.equal((await read()).region,3);assert.equal((await read()).marshV,1);assert((await page.evaluate(()=>JSON.parse(window.FormationsSave.getItem('formations:expeditions:profile:v2')))).cleared[3]);
 console.log('PASS previously completed three-region run can optionally continue without deleting its victory record.');
 await ctx.close();
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
