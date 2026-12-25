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
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')")).replace('let toastTimer;const say=','let toastTimer;let say=')+"\nwindow.PaceFixture={build:(seed,region,pace,modern=false,turns=0,wins=0,gold=0,real=false,half=true)=>{state=modern?freshRun(seed):fresh(seed);if(!half){delete state.densityV;delete state.densityLegacyFloors;}state.enemyTurn=turns;state.pressureWins=wins;state.pressureBattleGold=gold;if(!real){delete state.replayV;delete state.attritionV;delete state.gearRollV;delete state.gearRolls;delete state.challenges;delete state.monoColor;}state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},state:()=>state,profile:()=>profile,shim:()=>{refresh=()=>{};say=()=>{};dialog=null;map={center(){}};},ordinaryPatrol,victoryPause,earlyPurse,ordinaryPatrolCap,migrateDensity,halfInitialPatrols,repairEntrances,prepareArrival,arrivalGraceActive,floorEntrance,arrivalMobile,purchase,placeRecipeScrolls,randomRecipeScrolls,hiddenScroll,publicScrolls,scrollPool,merchantScrolls,pressureStage,pressureScore,pressureRoll,pressureArmy,migrateGuardPressure,migratePressure,enterPressureFloor,rebuild:()=>{setupWorld();return events;},floors,graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,pacedTreasureLoot,advanceRegion,continueLegacyMarsh,shopStock,campaignLength,world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;








const f=F.build(2654435761,0,true,true,20,0,0,true),s=f.state;F.shim();assert.equal(s.consumables.heal,1);F.rebuild();assert.equal(s.consumables.heal,1);s.consumables.heal=0;F.rebuild();assert.equal(s.consumables.heal,0);const e={kind:'fight',enemy:[{shape:1,color:'Red',count:1,fusionGrade:1}],commander:0};const id=9999999;s.victoryPauseUntil=22;
assert(F.victoryPause(e,id,3,null));assert(!F.victoryPause(e,id,1,null));assert(!F.victoryPause({...e,alpha:'bat'},id,3,null));assert(!F.victoryPause({...e,guardian:true},id,3,null));assert(!F.victoryPause(e,id,3,id));assert(ctx.FormationsExpeditionRogueValid(s));F.rebuild();assert.equal(s.victoryPauseUntil,22);
s.enemyTurn=21;assert(F.victoryPause(e,id,2,null));s.enemyTurn=22;assert(F.victoryPause(e,id,2,null));s.enemyTurn=23;assert(!F.victoryPause(e,id,2,null));
const rates=[];for(const region of [0,1]){s.region=region;let counts={shape:0,fusion:0,gear:0,essence:0,none:0};for(let n=0;n<20000;n++){const loot=F.runLoot(id+n,e);counts[loot[0]?.kind||'none']++;}rates.push(counts);}assert(Math.abs(rates[0].shape/20000-.12)<.01);assert(Math.abs(rates[1].shape/20000-.08)<.01);for(const k of ['fusion','gear','essence'])assert(Math.abs(rates[0][k]-rates[1][k])<200);console.log('PASS pause exact turn bounds, adjacent/Alpha/guardian/combat excluded, saved timer; 40,000 loot samples',rates);

s.region=0;let trialBonus=0;for(let n=0;n<7;n++){s.pressureWins=n;trialBonus+=F.earlyPurse(e,id);}assert.equal(trialBonus,4);s.pressureWins=0;assert.equal(F.earlyPurse({...e,treasureGuard:true},id),0);s.region=1;assert.equal(F.earlyPurse(e,id),0);console.log('PASS early purse caps four total run wins, excludes guards and later regions');
