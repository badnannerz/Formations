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
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')")).replace('let toastTimer;const say=','let toastTimer;let say=')+"\nwindow.PaceFixture={build:(seed,region,pace)=>{state=freshRun(seed);delete state.replayV;delete state.attritionV;delete state.gearRollV;delete state.gearRolls;delete state.challenges;delete state.monoColor;state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},state:()=>state,profile:()=>profile,shim:()=>{refresh=()=>{};say=()=>{};dialog=null;map={center(){}};},purchase,armLove,selectLove,spendLove,finishLove,loveResolution,loveCandidates,loveRare,collectVeil,activateVeil,veilActive,veilStatus,veilMoveStep,veilEligible,canSlipAt,takeVeilSlip,veilTreasureAllowed,veilOverlapHere,leaveVeilOverlap,graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,pacedTreasureLoot,advanceRegion,continueLegacyMarsh,shopStock,campaignLength,world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;




const seed=1013904226;
let {state:s}=F.build(seed,0,true);F.shim();
const copy=x=>JSON.parse(JSON.stringify(x)),enemy={enemy:[{shape:3,color:'Red',count:1,fusionGrade:3,flipped:true},{shape:5,color:'Blue',count:1,fusionGrade:2},null],commander:0};
s.consumables.love=2;assert(F.armLove());assert(!F.armLove());assert.equal(s.consumables.love,1);assert(s.loveArmed);assert(ctx.FormationsExpeditionRogueValid(s));
assert(!F.selectLove({...enemy,boss:true},22));assert(s.loveArmed);assert(F.selectLove(enemy,23));const target=copy(s.loveTarget);assert(!s.loveArmed);assert.equal(target.offer.fusionGrade,1);assert(enemy.enemy.some(u=>u&&u.shape===target.offer.shape&&u.color===target.offer.color));assert(!F.spendLove(enemy,23));assert.equal(s.consumables.love,1);assert(!s.loveOffers);
F.finishLove(23,true);assert(!s.loveTarget);assert.deepEqual(copy(s.loveOffers),[target.offer]);assert(ctx.FormationsExpeditionRogueValid(s));F.finishLove(23,true);assert.equal(s.loveOffers.length,1);
s.baseParty[0]={...target.offer};s.army[0]={...target.offer,kingdomHP:.4};const before=s.fusion.regular[target.offer.shape]||0;assert(F.loveResolution('merge'));assert.equal(s.fusion.regular[target.offer.shape],before+1);assert(!F.loveResolution('merge'));assert.equal(s.army[0].kingdomHP,.4);
assert(F.spendLove(enemy,23));assert.equal(s.consumables.love,0);assert.deepEqual(copy(s.loveTarget),target);F.finishLove(23,false);assert(!s.loveTarget);assert.equal(s.loveOffers.length,0);assert(!F.loveResolution('decline'));
s.consumables.love=2;assert(F.spendLove(enemy,24));F.finishLove(24,true);let recruit=copy(s.loveOffers[0]);assert(F.loveResolution('replace',1));assert(Number.isSafeInteger(s.army[1].masteryId));assert.equal(s.army[1].masteryId,s.baseParty[1].masteryId);assert.deepEqual(copy({...s.army[1],masteryId:undefined}),recruit);assert.deepEqual(copy({...s.baseParty[1],masteryId:undefined}),recruit);assert(F.spendLove(enemy,25));F.finishLove(25,true);const roster=copy(s.baseParty);assert(F.loveResolution('decline'));assert.deepEqual(copy(s.baseParty),roster);assert(ctx.FormationsExpeditionRogueValid(s));
let shops=0,treasures=0;for(let i=0;i<10000;i++){if(F.loveRare(i,'shop'))shops++;if(F.loveRare(i,'treasure'))treasures++;}assert(shops>1550&&shops<2050);assert(treasures>600&&treasures<1000);
console.log('PASS Love Potion arm/consume, one deterministic eligible actual recruit, Normal downgrade, exact match one regular merge, decline/replace, flee no reward, save validator; rarity '+shops+'/10000 shops, '+treasures+'/10000 treasures.');
