// Real Expedition entry/playback smoke in mobile-sized Chromium; isolated localhost save fixture.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const key='formations:expeditions:world:v3';
async function enter(page,btn){await page.getByRole('button',{name:'Alternate Modes',exact:true}).click();await page.getByRole('button',{name:'Expeditions',exact:true}).click();await page.getByRole('button',{name:btn,exact:true}).click();const frame=page.frameLocator('iframe[title="Formations Expeditions world"]');await frame.locator('#world-grid .world-tile').first().waitFor({state:'visible',timeout:60000});return page.frames().find(f=>f.url()==='about:srcdoc');}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const ctx=await browser.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port);let frame=await enter(page,'New Run');
 const fixture=await frame.evaluate(key=>{
  const W=window.KingdomsWorld,events=window.ExpeditionWorldMode.events(),s=JSON.parse(parent.FormationsSave.getItem(key)),C=parent.FormationsKingdomsCombat,valid=i=>W.depthOf(i)===0&&W.tile(i)==='r'&&!W.portalAt(i)&&events[i]?.kind!=='highground',origin=s.world.pos;
  let tiles=null;search:for(const p of [origin,...W.visible(origin,true)].filter(valid))for(const a of W.neighbors(p).filter(valid))for(const b of W.neighbors(a).filter(i=>i!==p&&valid(i)))for(const c of W.neighbors(p).filter(i=>i!==a&&i!==b&&valid(i))){const d=W.neighbors(c).find(i=>i!==p&&i!==a&&i!==b&&valid(i)&&!W.neighbors(p).includes(i));if(d===undefined)continue;tiles=[p,a,b,c,d];break search;}if(!tiles)throw Error('No guard fixture path');
  const [p,a,b,c,d]=tiles,unit=(shape,color,fusionGrade=1,hp=1)=>({shape,color,count:1,fusionGrade,kingdomHP:hp}),pad=x=>[...x,...Array(10-x.length).fill(null)];
  // Find an actual opening combat with one or two KOs and survivors on both sides.
  let trial=null;
  for(const shape of [4,3,2,1,5,6]){for(const color of ['Red','Yellow','Blue']){for(const grade of [1,2]){for(const weak of [0,1,2]){
   const army=pad([unit(4,'Red',2),unit(2,'Blue',2),unit(3,'Yellow',2)]);army[weak]={...army[weak],kingdomHP:.001,fusionGrade:1};
   const enemy=pad([unit(shape,color,grade),unit(3,'Red',1),unit(2,'Blue',1)]);
   const session=C.create(army,enemy,(s.seed^Math.imul(a+1,2654435761)^s.region)>>>0,{playerFirst:true,openingSide:0,expeditionParty:true,expeditionArcaneKeys:[],expeditionEnemyFormation:true,expeditionFusion:true,equipment:{},playerFortification:1,enemyFortification:1,enemyReinforcement:1});
   try{let outcome=session.step(); // round 0 is only the initial frame; match the shell's automatic opening attack
     for(let steps=1;steps<=6&&!outcome.done;steps++){outcome=session.step({taunt:{},expeditionTactics:true,target:null});
       const fallen=outcome.survivors?.[0]?.slice(0,3).filter(u=>!u).length||0;
       if(!outcome.done&&fallen>0&&fallen<3&&outcome.survivors[1].some(Boolean)){trial={army,enemy,fallen,steps};break;}
     }
   }finally{session.close();}if(trial)break;
  }if(trial)break;}if(trial)break;}if(trial)break;}
  if(!trial)throw Error('Unable to seed opening KO without full defeat');
  delete s.replayV;delete s.attritionV;delete s.gearRollV;delete s.gearRolls;delete s.challenges;delete s.monoColor;s.world.pos=p;s.world.explored=[...new Set([...W.visible(p,true),a,b,c,d])];s.used=Object.entries(events).filter(([id])=>+id!==a&&+id!==b).map(([id])=>+id);
  s.spawned={[a]:{kind:'fight',name:'Fixture stationary treasure guard',treasureGuard:true,enemy:trial.enemy,commander:0},[b]:{kind:'treasure',name:'Fixture guarded chest',gate:a,shape:1,type:'regular'}};s.patrols={};s.enemyTurn=0;s.spawnClock={};s.spawnCount={};s.pending=null;s.battlePending=null;s.army=trial.army;s.baseParty=trial.army.map(u=>u?{...u,kingdomHP:1}:null);s.gear=parent.FormationsExpeditionGear.empty();s.items=[];s.armed=null;s.arcaneScrolls=[];s.recovery=null;
  parent.FormationsSave.setItem(key,JSON.stringify(s));return {p,a,b,c,d,fallen:trial.fallen,steps:trial.steps};
 },key);
 console.log('Seeded actual opening KO',JSON.stringify(fixture));
 await page.reload();frame=await enter(page,'Continue');
 assert.equal(await frame.evaluate(i=>window.ExpeditionWorldMode.canMove(i),fixture.b),false);
 await frame.locator('#world-grid [data-index="'+fixture.a+'"]').click();
 const flee=page.locator('#exp-round-flee');await flee.waitFor({state:'visible',timeout:60000});
 for(let step=1;step<fixture.steps;step++){await page.getByRole('button',{name:'Attack',exact:true}).click();await flee.waitFor({state:'visible',timeout:60000});}
 await page.waitForFunction(()=>{const b=document.querySelector('#exp-round-flee');return b&&!b.disabled&&!b.hidden;},null,{timeout:60000});
 await flee.click();
 const read=()=>page.evaluate(key=>JSON.parse(window.FormationsSave.getItem(key)),key);
 await page.waitForFunction(key=>{const s=JSON.parse(window.FormationsSave.getItem(key));return !s.battlePending&&s.recovery&&s.army.slice(0,3).some(x=>!x);},key,{timeout:30000});
 let s=await read();assert.equal(s.status,'active');assert.equal(s.world.pos,fixture.p);assert(!s.used.includes(fixture.a));assert(s.army.slice(0,3).some(u=>!u));assert(s.army.slice(0,3).some(Boolean));assert.equal(s.baseParty.slice(0,3).filter(Boolean).length,3);
 assert.equal(await frame.evaluate(i=>window.ExpeditionWorldMode.canMove(i),fixture.b),false);
 assert.equal(await frame.evaluate(i=>window.ExpeditionWorldMode.encounterAt(i),fixture.a),fixture.a);
 assert(!errors.length,JSON.stringify(errors));
 // Leave and return to the mode through a reload: save must remain valid and guard must remain alive.
 await page.reload();frame=await enter(page,'Continue');s=await read();assert(s.army.slice(0,3).some(u=>!u));assert.equal(s.world.pos,fixture.p);assert.equal(await frame.evaluate(i=>window.ExpeditionWorldMode.canMove(i),fixture.b),false);
 // Walk away twice to revive and recover, rather than resetting the encounter.
 await frame.locator('#world-grid [data-index="'+fixture.c+'"]').click();
 await page.waitForFunction(({key,p})=>JSON.parse(window.FormationsSave.getItem(key)).world.pos===p,{key,p:fixture.c},{timeout:30000});
 await page.waitForFunction(()=>{const f=document.querySelector('iframe[title="Formations Expeditions world"]');return f&&!f.contentWindow.ExpeditionWorldMode.busy();},null,{timeout:30000});
 await frame.locator('#world-grid [data-index="'+fixture.d+'"]').click();
 await page.waitForFunction(({key,p})=>JSON.parse(window.FormationsSave.getItem(key)).world.pos===p,{key,p:fixture.d},{timeout:30000});
 s=await read();assert(s.army.slice(0,3).every(u=>u&&(u.kingdomHP??1)===1));assert(!s.used.includes(fixture.a));assert.equal(s.recovery,null);assert(!errors.length,JSON.stringify(errors));
 console.log('PASS real mobile-width Expedition guard battle: Flee after actual KO persists wounds/KO across reload, guard/chest remain locked, walking two steps revives and restores party.');
 await ctx.close();
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
