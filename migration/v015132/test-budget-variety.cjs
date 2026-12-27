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
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')")).replace('let toastTimer;const say=','let toastTimer;let say=')+"\nwindow.PaceFixture={build:(seed,region,pace,modern=false,turns=0,wins=0,gold=0,real=false,size=3)=>{profile.grandCleared=true;state=modern?freshRun(seed,{partySize:size}):fresh(seed);state.enemyTurn=turns;state.pressureWins=wins;state.pressureBattleGold=gold;if(!real){delete state.replayV;delete state.attritionV;delete state.gearRollV;delete state.gearRolls;delete state.challenges;delete state.monoColor;}state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},state:()=>state,profile:()=>profile,shim:()=>{refresh=()=>{};say=()=>{};dialog=null;map={center(){}};},repairEntrances,prepareArrival,arrivalGraceActive,floorEntrance,arrivalMobile,purchase,resaleValue,shopSellRows,sellInventory,mergeColorEssence,colorEssenceResult,placeRecipeScrolls,randomRecipeScrolls,hiddenScroll,publicScrolls,scrollPool,merchantScrolls,pressureStage,pressureScore,pressureRoll,pressureArmy,budgetArmy,budgetBand,budgetPoints,budgetSnapshot,budgetRegionStart,placeTrailDiscoveries,travelPairedWaygate,collectPathCache,bargainOffers,claimBargain,waygatePassable,ironrootRegionWins,freezePressureFloor,capIronrootHigh,migrateGuardPressure,migratePressure,enterPressureFloor,rebuild:()=>{setupWorld();return events;},floors,graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,pacedTreasureLoot,advanceRegion,continueLegacyMarsh,shopStock,campaignLength,world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;




const {ctx:native}=require('../v01534/native-harness.cjs'),C=native.FormationsKingdomsCombat;
const make=()=>({kind:'fight',enemy:[{shape:8,color:'Red',count:1,fusionGrade:2},...Array(9).fill(null)],commander:0});
function kind(a,size){const p=C.expeditionPreview(a,[],size),tags=p.filter(u=>u.hfVisual8).map(u=>u.hfVisual8.kind);return tags.length===size?tags[0]:tags.length>=3?'partial':'none';}
const results=[];let coherent=0,total=0;
for(const size of [3,5])for(const region of [1,2,3]){F.build(2333,region,true,true,0,0,0,true,size);for(const [score,wins,global] of [[0,0,180],[80,10,360],[160,20,520],[280,34,720]]){
const snap={score,wins,global},band=F.budgetBand(region,snap,size),counts={},patterns=new Set(),oldPatterns=new Set(),p=[],old=[],skips={up:0,down:0};for(let k=1;k<=160;k++){
 const e=make(),prior=make(),seed=Math.imul(k,2654435761)>>>0;F.budgetArmy(prior,seed,2,snap);assert(F.budgetArmy(e,seed,2,{...snap,variety:1}));
 const v=F.budgetPoints(e.enemy),a=e.enemy.filter(Boolean),s=a.map(u=>u.shape),name=kind(e.enemy,size);
 assert.equal(a.length,size);assert(v<=band[1]+1e-8);assert(a.every(u=>F.budgetPoints([u])<=v*.76+1e-8));assert.equal(e.budgetPoints,v);assert.equal(e.reinforcementScale,1);if(region===1){assert(a.every(u=>u.fusionGrade<3));assert(a.filter(u=>u.shape>=5&&u.fusionGrade>1).length<=1);}
 assert.notEqual(name,'partial');counts[name]=(counts[name]||0)+1;if(name!=='none')coherent++;total++;patterns.add(s.join('-'));oldPatterns.add(prior.enemy.filter(Boolean).map(u=>u.shape).join('-'));if(['up','down'].includes(name)&&Math.abs(s[1]-s[0])>1)skips[name]++;p.push(v);old.push(F.budgetPoints(prior.enemy));
 }
 p.sort((a,b)=>a-b);old.sort((a,b)=>a-b);const row={region,size,score,counts,patterns:patterns.size,oldPatterns:oldPatterns.size,skips,p50:p[80],old50:old[80],p90:p[144],old90:old[144],max:p[159]};results.push(row);console.log(JSON.stringify(row));assert(p[80]>=old[80]*.8&&p[80]<=old[80]*1.23,JSON.stringify(row));assert(patterns.size>oldPatterns.size);
}}
assert(coherent/total>=.8&&coherent/total<=.85,{coherent,total});console.log(JSON.stringify({coherent,total,rate:coherent/total}));
const f=F.build(13579,1,true,true,1000,80,100,true,3),key='1:0';assert.equal(f.state.budgetFloorSnapshots[key].variety,1);const current=JSON.stringify(F.rebuild());assert.equal(JSON.stringify(F.rebuild()),current);delete f.state.budgetFloorSnapshots[key].variety;const legacy=JSON.stringify(F.rebuild());assert.equal(JSON.stringify(F.rebuild()),legacy);assert.notEqual(legacy,current);
for(const size of [3,5]){const g=F.build(333,0,true,true,650,40,40,true,size),before=JSON.stringify(g.events);assert(!g.state.budgetFloorSnapshots['0:0']);delete g.state.budgetV;assert.equal(JSON.stringify(F.rebuild()),before);}
console.log('PASS real native formations, exact budgets, legacy floor snapshots, unchanged Grove.');
