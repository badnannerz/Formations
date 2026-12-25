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
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')")).replace('let toastTimer;const say=','let toastTimer;let say=')+"\nwindow.PaceFixture={build:(seed,region,pace)=>{state=fresh(seed);delete state.replayV;delete state.attritionV;delete state.gearRollV;delete state.gearRolls;delete state.challenges;delete state.monoColor;state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},state:()=>state,profile:()=>profile,shim:()=>{refresh=()=>{};say=()=>{};dialog=null;map={center(){}};},growMembers,growthSpec,growthCost,trimMember,trimRoll,graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,pacedTreasureLoot,advanceRegion,continueLegacyMarsh,shopStock,campaignLength,world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;



const n=20000, rates=[1,2,3].map(grade=>Array.from({length:n},(_,i)=>F.trimRoll(0x12345678,i+1,grade)).filter(Boolean).length/n);
assert(Math.abs(rates[0]-.25)<.012);assert(Math.abs(rates[1]-.5)<.012);assert.equal(rates[2],1);
const {state}=F.build(12345,0,true);F.shim();
const a=state.army,b=state.baseParty;
for(let i=0;i<3;i++){a[i].fusionGrade=b[i].fusionGrade=i+1;a[i].kingdomHP=.42;}
const all=()=>[0,1,2].map(F.growthSpec),snap=()=>JSON.stringify(state);state.shapeItems=5;
const initial=snap();assert.equal(F.growMembers(all()),false);assert.equal(snap(),initial);
state.shapeItems=6;const specs=all();assert(F.growMembers(specs));assert.equal(state.shapeItems,0);assert.equal(F.growMembers(specs),false);for(let i=0;i<3;i++){assert.equal(a[i].shape,specs[i].shape+1);assert.equal(a[i].fusionGrade,i+1);assert.equal(a[i].kingdomHP,.42);assert.equal(a[i].color,b[i].color);}
for(let i=0;i<3;i++){state.shapeItems=i;assert.equal(F.growMembers([F.growthSpec(i)]),false);state.shapeItems=i+1;assert(F.growMembers([F.growthSpec(i)]));assert.equal(state.shapeItems,0);}
state.shapeItems=3;const old=ctx.FormationsSave.setItem,prior=snap();ctx.FormationsSave.setItem=()=>{throw Error('full')};assert.equal(F.growMembers([F.growthSpec(2)]),false);assert.equal(snap(),prior);ctx.FormationsSave.setItem=old;
delete state.trimCount;state.shapeItems=0;for(let i=0;i<3;i++){const before=state.shapeItems,t=F.trimMember(i,a[i].shape);assert(t);assert.equal(t.recovered,F.trimRoll(state.seed,i+1,i+1));assert.equal(state.shapeItems-before,Number(t.recovered));}assert.equal(state.trimCount,3);
console.log('PASS 20k deterministic trim rates '+rates.map(x=>(100*x).toFixed(2)+'%').join(', ')+', mixed party growth 6 total, individual 1/2/3, insufficient/repeated/failed save rollback, old-save serial, HP and grade preserved.');
