const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(process.argv[2]||'web'),read=f=>fs.readFileSync(path.join(root,'js',f),'utf8');
const worldRaw=read('expeditions-world.js'),world=JSON.parse(worldRaw.split('window.FormationsExpeditionWorldSource=')[1].trim().slice(0,-1)),html=JSON.parse(read('kingdoms-campaign-document.js').split('window.KingdomsCampaignDocument=')[1].trim().slice(0,-1)),terrain=html.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
// Run the actual native Arcane catalogue extraction, shared by earlier recipe fixtures.
const engine=read('engine.js'),core=read('kingdoms-core.js');
const between=(s,a,b)=>{let i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);};
const line=(s,a)=>{const l=s.split('\n').find(x=>x.startsWith(a));assert(l,a);return l};
function arrayDeclaration(s,name){const re=new RegExp('const '+name+'\\s*=\\s*\\[','m'),m=re.exec(s);assert(m,name);let j=s.indexOf('\n];',m.index);assert(j>=0,name);return s.slice(m.index,j+3);}
const co=engine.match(/F77_CO=(\[[^\]]+\])/)[1],extra=engine.match(/P260_NAMES=(\[[^\]]+\])/)[1],shapeNames=engine.match(/const P245_NAMES=(.*?);/)[1];
const catalog=arrayDeclaration(engine,'P261_ARC')+[...engine.matchAll(/^P261_ARC\.push\(\s*\n[\s\S]*?^\);/gm)].map(x=>x[0]).join('\n')+arrayDeclaration(engine,'HF92_LESSER')+
line(engine,'for(let i=P261_ARC.length-1;i>=0;i--)if(!P261_ARC[i][7]&&[0,1,3]')+'\n'+line(engine,'P261_ARC.push(...HF92_LESSER')+'\n'+arrayDeclaration(engine,'HF93_BRANCHES')+'\n'+line(engine,'const HF93_BY_KEY=')+'\n'+line(engine,'for(let i=P261_ARC.length-1;i>=0;i--)if(!P261_ARC[i][7]&&[2,4,5]')+'\n'+line(engine,'for(const [parent,co,key,name,detail] of HF93_BRANCHES)')+'\n'+arrayDeclaration(engine,'HF94_BRANCHES')+'\n'+line(engine,'for(const [parent,co,key,name,detail] of HF94_BRANCHES)')+'\n'+line(engine,'const HF94_KEYS=')+'\n'+line(engine,'for(let i=P261_ARC.length-1;i>=0;i--)if(P261_ARC[i][7])');
const ctx={HF92_KEYS:new Set(),P271_ARC:{},console,FormationsKingdomsCombat:{art:()=>'',expeditionPower:()=>1},FormationsKingdoms:{},FormationsSave:{getItem:()=>null,setItem(k,v){if(k==='formations:expeditions:world:v3'&&!ctx.FormationsExpeditionRogueValid(JSON.parse(v)))throw Error('invalid world save');if(k==='formations:expeditions:profile:v2'&&!ctx.FormationsExpeditionsCore.profileValid(JSON.parse(v)))throw Error('invalid profile');}},requestAnimationFrame:()=>{}};
ctx.window=ctx;ctx.parent=ctx;ctx.ExpeditionWorldMode={};vm.createContext(ctx);
vm.runInContext('const F77_CO='+co+'.concat('+extra+');const P245_NAMES='+shapeNames+';'+catalog+'\n'+between(core,'function arcaneRecipes(','function expeditionArcaneEnemy(')+'\nwindow.FormationsKingdomsCombat.arcaneRecipes=arcaneRecipes;',ctx);
const recipes=ctx.FormationsKingdomsCombat.arcaneRecipes();
ctx.FormationsKingdomsCombat.expeditionArcaneEnemy=(cap,roll)=>{const a=recipes.filter(d=>Math.max(d.anchorShape,...d.companionShapes)<=cap&&(cap>=7||['Red','Blue','Yellow','Orange','Green','Purple','White','Black','Brown'].includes(d.anchorColor)));if(!a.length)return null;const d=a[Math.floor(roll*a.length)];return {enemy:[{shape:d.companionShapes[0],color:'Red',count:1,fusionGrade:1},{shape:d.companionShapes[1],color:'Blue',count:1,fusionGrade:1},{shape:d.anchorShape,color:d.anchorColor,count:1,fusionGrade:1},...Array(7).fill(null)],commander:2,arcaneName:d.name};};
vm.runInContext(terrain,ctx);
vm.runInContext(read('expeditions-core.js'),ctx);
vm.runInContext(worldRaw.split('window.FormationsExpeditionWorldSource=')[0],ctx);
// Expose pure world controller helpers without constructing DOM or booting a run.
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')")).replace('let toastTimer;const say=','let toastTimer;let say=')+"\nwindow.PaceFixture={build:(seed,region,pace,modern=false,turns=0,wins=0,gold=0,real=false,size=3)=>{profile.grandCleared=true;state=modern?freshRun(seed,{partySize:size}):fresh(seed);state.enemyTurn=turns;state.pressureWins=wins;state.pressureBattleGold=gold;if(!real){delete state.replayV;delete state.attritionV;delete state.gearRollV;delete state.gearRolls;delete state.challenges;delete state.monoColor;}state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},state:()=>state,profile:()=>profile,shim:()=>{refresh=()=>{};say=()=>{};dialog=null;map={center(){}};},repairEntrances,prepareArrival,arrivalGraceActive,floorEntrance,arrivalMobile,purchase,resaleValue,shopSellRows,sellInventory,mergeColorEssence,colorEssenceResult,placeRecipeScrolls,randomRecipeScrolls,hiddenScroll,publicScrolls,scrollPool,merchantScrolls,pressureStage,pressureScore,pressureRoll,pressureArmy,ironrootRegionWins,freezePressureFloor,capIronrootHigh,migrateGuardPressure,migratePressure,enterPressureFloor,rebuild:()=>{setupWorld();return events;},floors,graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,pacedTreasureLoot,advanceRegion,continueLegacyMarsh,shopStock,campaignLength,world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;


const count=e=>e.enemy.filter(u=>u&&u.shape>=5&&(u.fusionGrade||1)>1).length,clone=x=>JSON.parse(JSON.stringify(x)),make=()=>({kind:'fight',enemy:[{shape:8,color:'Red',count:1,fusionGrade:2},...Array(9).fill(null)],commander:0});
let multiplesBefore=0,multiplesAfter=0;
for(const size of [3,5])for(const stage of [6,7]){
 const f=F.build(2345,1,true,true,2000,80,100,true,size),s=f.state;
 assert(s.ironrootHighCapFloors['1:0']);s.floorBattleWins={'0:0':100,'1:0':20,'1:1':14};
 assert.equal(F.ironrootRegionWins(),34);let cut=0;
 for(let seed=1;seed<=2000;seed++){
  const capped=make(),uncapped=make(),guard=make(),guardExpected=make();
  F.pressureArmy(capped,stage,seed,false,2,2,14,2000);F.pressureArmy(uncapped,stage,seed,false,2,2,14,2000,false);
  assert(count(capped)<=1);if(count(uncapped)>1){cut++;multiplesBefore++;assert.equal(count(capped),1);assert.equal(capped.enemy[capped.commander].fusionGrade,uncapped.enemy[uncapped.commander].fusionGrade);}
  else assert.deepEqual(capped,uncapped);
  F.pressureArmy(guard,stage,seed,true,2,2,14,2000);F.pressureArmy(guardExpected,stage,seed,true,2,2,14,2000,false);assert.deepEqual(guard,guardExpected);
 }
 s.floorBattleWins['1:2']=1;assert.equal(F.ironrootRegionWins(),35);
 for(let seed=1;seed<=2000;seed++){const a=make(),b=make();F.pressureArmy(a,stage,seed,false,2,2,1,2000);F.pressureArmy(b,stage,seed,false,2,2,1,2000,false);assert.deepEqual(a,b);if(count(a)>1)multiplesAfter++;}
 F.freezePressureFloor(1);assert.equal(s.ironrootHighCapFloors['1:1'],false);F.freezePressureFloor(0);assert.equal(s.ironrootHighCapFloors['1:0'],true);assert(ctx.FormationsExpeditionRogueValid(s));
 const before=clone(F.rebuild());delete s.ironrootHighCapFloors;const legacy=clone(F.rebuild());assert.equal(s.ironrootHighCapFloors,undefined);assert(Object.entries(before).filter(([id,e])=>e.boss||e.guardian||e.treasureGuard||e.alpha).every(([id,e])=>JSON.stringify(e)===JSON.stringify(legacy[id])));
}
for(const region of [0,2,3]){F.build(123,region,true,true,2000,80,100,true,3);for(let seed=0;seed<200;seed++){const a=make(),b=make();F.pressureArmy(a,7,seed,false,2,2,0,2000,true);F.pressureArmy(b,7,seed,false,2,2,0,2000,false);assert.deepEqual(a,b);}}
assert(multiplesBefore>0&&multiplesAfter>0);console.log('PASS Ironroot cap 34 local wins vs 35, 3s/5s, 8,000 seeds before/after; uncapped multiple high-grade teams',multiplesBefore,'after',multiplesAfter,'guards, existing floor snapshots, other regions unchanged');
