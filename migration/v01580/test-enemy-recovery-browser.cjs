// Real Expedition entry/playback smoke in mobile-sized Chromium; isolated localhost save fixture.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const key='formations:expeditions:world:v3';
async function enter(page,btn){await page.getByRole('button',{name:'Alternate Modes',exact:true}).click();await page.getByRole('button',{name:'Expeditions',exact:true}).click();await page.getByRole('button',{name:btn,exact:true}).click();const frame=page.frameLocator('iframe[title="Formations Expeditions world"]');await frame.locator('#world-grid .world-tile').first().waitFor({state:'visible',timeout:60000});return page.frames().find(f=>f.url()==='about:srcdoc');}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const ctx=await browser.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/js/expeditions-world.js',async route=>{const body=fs.readFileSync(path.join(root,'js/expeditions-world.js'),'utf8').replaceAll('(Date.now()^Math.floor(Math.random()*0xffffffff))>>>0','2654435761');await route.fulfill({contentType:'application/javascript',body});});
 await page.goto('http://127.0.0.1:'+server.address().port);let frame=await enter(page,'New Run');
 const fixture=await frame.evaluate(key=>{
  const W=window.KingdomsWorld,events=window.ExpeditionWorldMode.events(),s=JSON.parse(parent.FormationsSave.getItem(key)),C=parent.FormationsKingdomsCombat,valid=i=>W.depthOf(i)===0&&W.tile(i)==='r'&&!W.portalAt(i)&&events[i]?.kind!=='highground',origin=s.world.pos;if(s.seed!==2654435761)throw Error('Fixture seed mismatch');
  const distance=new Map([[origin,0]]),q=[origin];for(let k=0;k<q.length;k++)for(const j of W.neighbors(q[k]))if(valid(j)&&!distance.has(j)){distance.set(j,distance.get(q[k])+1);q.push(j);}let tiles=null;search:for(const p of q.filter(i=>distance.get(i)>=10&&!events[i]))for(const a of W.neighbors(p).filter(valid))for(const b of W.neighbors(a).filter(i=>i!==p&&valid(i)))for(const c of W.neighbors(p).filter(i=>i!==a&&i!==b&&valid(i))){const d=W.neighbors(c).find(i=>i!==p&&i!==a&&i!==b&&valid(i)&&!W.neighbors(p).includes(i));if(d===undefined)continue;tiles=[p,a,b,c,d];break search;}if(!tiles)throw Error('No guard fixture path');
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
       if(!outcome.done&&fallen<3&&outcome.survivors[1].some(Boolean)&&outcome.survivors[1].slice(0,3).some(u=>!u||u.kingdomHP<.8)){trial={army,enemy,fallen,steps,enemyHP:outcome.survivors[1].slice(0,3).map(u=>u?u.kingdomHP:0)};break;}
     }
   }finally{session.close();}if(trial)break;
  }if(trial)break;}if(trial)break;}if(trial)break;}
  if(!trial)throw Error('Unable to seed opening KO without full defeat');
  delete s.replayV;delete s.attritionV;delete s.gearRollV;delete s.gearRolls;delete s.challenges;delete s.monoColor;s.world.pos=p;s.world.explored=[...new Set([...W.visible(p,true),a,b,c,d])];s.used=Object.entries(events).filter(([id])=>+id!==a&&+id!==b).map(([id])=>+id);
  s.spawned={[a]:{kind:'fight',spawned:true,pressureSpawn:true,lootSalt:123,name:'Fixture stationary treasure guard',treasureGuard:true,enemy:trial.enemy,commander:0},[b]:{kind:'treasure',name:'Fixture guarded chest',gate:a,shape:1,type:'regular'}};s.patrols={};s.enemyTurn=20;s.spawnClock={0:1};s.spawnCount={};s.pending=null;s.battlePending=null;s.army=trial.army;s.baseParty=trial.army.map(u=>u?{...u,kingdomHP:1}:null);s.gear=parent.FormationsExpeditionGear.empty();s.items=[];s.armed=null;s.arcaneScrolls=[];s.recovery=null;s.enemyRecovery={};
  parent.FormationsSave.setItem(key,JSON.stringify(s));return {p,a,b,c,d,fallen:trial.fallen,steps:trial.steps,enemyHP:trial.enemyHP};
 },key);
 console.log('Seeded actual opening damage',JSON.stringify(fixture));
 await page.reload();frame=await enter(page,'Continue');
 assert.equal(await frame.evaluate(i=>window.ExpeditionWorldMode.canMove(i),fixture.b),false);
 await frame.locator('#world-grid [data-index="'+fixture.a+'"]').click();
 const flee=page.locator('#exp-round-flee');await flee.waitFor({state:'visible',timeout:60000});
 for(let step=1;step<fixture.steps;step++){await page.getByRole('button',{name:'Attack',exact:true}).click();await flee.waitFor({state:'visible',timeout:60000});}
 await page.waitForFunction(()=>{const b=document.querySelector('#exp-round-flee');return b&&!b.disabled&&!b.hidden;},null,{timeout:60000});
 await flee.click();

 const read=()=>page.evaluate(key=>JSON.parse(window.FormationsSave.getItem(key)),key);await page.waitForFunction(({key,id})=>!!JSON.parse(FormationsSave.getItem(key)).enemyRecovery?.[id],{key,id:fixture.a});let s=await read(),r=s.enemyRecovery[fixture.a];assert.equal(r.stage,0);assert(r.hp.slice(0,3).some(x=>x<1));for(let i=0;i<3;i++)assert(Math.abs(r.hp[i]-fixture.enemyHP[i])<1e-6,JSON.stringify({saved:r.hp,expected:fixture.enemyHP}));assert(!s.used.includes(fixture.a));assert.equal(s.gold,0);
 const original=JSON.stringify(r);await page.reload();frame=await enter(page,'Continue');assert.equal(JSON.stringify((await read()).enemyRecovery[fixture.a]),original);const tile=frame.locator('#world-grid [data-index="'+fixture.a+'"]'),box=await tile.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.waitForTimeout(650);await page.mouse.up();await frame.getByText(/Recovering from previous battle/).waitFor({state:'visible'});await frame.getByRole('button',{name:'Close',exact:true}).tap();assert.equal(JSON.stringify((await read()).enemyRecovery[fixture.a]),original);
 const turn=s.enemyTurn;await frame.locator('#world-grid [data-index="'+fixture.c+'"]').tap();await page.waitForFunction(({key,id})=>JSON.parse(FormationsSave.getItem(key)).enemyRecovery?.[id]?.stage===1,{key,id:fixture.a});s=await read();assert.equal(s.enemyTurn,turn+1);for(let i=0;i<3;i++)assert(Math.abs(s.enemyRecovery[fixture.a].hp[i]-(r.hp[i]+(1-r.hp[i])*.5))<1e-6);
 await frame.evaluate(()=>window.ExpeditionWorldMode.waitTurn());await page.waitForFunction(({key,id})=>!JSON.parse(FormationsSave.getItem(key)).enemyRecovery?.[id],{key,id:fixture.a});s=await read();assert.equal(s.enemyTurn,turn+2);assert(!s.used.includes(fixture.a));assert.equal(await frame.evaluate(i=>window.ExpeditionWorldMode.canMove(i),fixture.b),false);assert.equal(s.gold,0);assert.equal(errors.length,0,JSON.stringify(errors));console.log('PASS actual mobile Flee keeps enemy HP, reload and scout do not heal, first safe movement half recovery, second safe wait full; guard remains, no reward.');await ctx.close();
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
