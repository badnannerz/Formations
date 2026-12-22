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
const ctx={HF92_KEYS:new Set(),P271_ARC:{},console,FormationsKingdomsCombat:{art:()=>''},FormationsKingdoms:{},FormationsSave:{getItem:()=>null}};
ctx.window=ctx;ctx.parent=ctx;ctx.ExpeditionWorldMode={};vm.createContext(ctx);
vm.runInContext('const F77_CO='+co+'.concat('+extra+');const P245_NAMES='+shapeNames+';'+catalog+'\n'+between(core,'function arcaneRecipes(','function expeditionArcaneEnemy(')+'\nwindow.FormationsKingdomsCombat.arcaneRecipes=arcaneRecipes;',ctx);
const recipes=ctx.FormationsKingdomsCombat.arcaneRecipes();
ctx.FormationsKingdomsCombat.expeditionArcaneEnemy=(cap,roll)=>{const a=recipes.filter(d=>Math.max(d.anchorShape,...d.companionShapes)<=cap&&(cap>=7||['Red','Blue','Yellow','Orange','Green','Purple','White','Black','Brown'].includes(d.anchorColor)));if(!a.length)return null;const d=a[Math.floor(roll*a.length)];return {enemy:[{shape:d.companionShapes[0],color:'Red',count:1,fusionGrade:1},{shape:d.companionShapes[1],color:'Blue',count:1,fusionGrade:1},{shape:d.anchorShape,color:d.anchorColor,count:1,fusionGrade:1},...Array(7).fill(null)],commander:2,arcaneName:d.name};};
vm.runInContext(terrain,ctx);
vm.runInContext(read('expeditions-core.js'),ctx);
vm.runInContext(worldRaw.split('window.FormationsExpeditionWorldSource=')[0],ctx);
// Expose pure world controller helpers without constructing DOM or booting a run.
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')")).replace('const say=','let say=')+"\nwindow.PaceFixture={build:(seed,region,pace)=>{state=fresh(seed);delete state.replayV;delete state.attritionV;delete state.gearRollV;delete state.gearRolls;delete state.challenges;delete state.monoColor;state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,collect:i=>{state.world.pos=i;save=()=>true;refresh=()=>{};say=()=>{};clearSiteNotice=()=>{};interact(i);return state.used.includes(i);},rebuild:()=>{setupWorld();return events;},world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;

const count=Number(process.env.IRONROOT_SEEDS||8); for(const region of [1,2])for(let n=0;n<count;n++){
 const seed=(0x6d2b79f5+Math.imul(n,0x9e3779b9))>>>0;
 const {state,events,depths}=F.build(seed,region,true),switches=Object.entries(events).filter(([i,e])=>e.ironSwitch);
 assert.equal(switches.length,region,'two switches seed '+seed);
 const boss=depths[2].gate;
 assert(!F.canMove(boss)&&F.available(boss).kind==='wall','boss hidden behind wall');for(const j of W.neighbors(boss))assert(!F.adjacentGroups(j).includes(boss),'boss cannot ambush through wall');
 for(const [i,e] of switches){assert.equal(W.depthOf(+i),W.depthOf(e.gate));assert(W.neighbors(+i).includes(e.gate));assert(events[e.gate].switchGuard&&events[e.gate].guardian);
 const g=F.graph(depths[W.depthOf(+i)-1].entry,j=>F.canMove(j));assert(!g.has(+i)&&g.has(e.gate),'guard reachable while lever tile blocked');
 assert(!state.used.includes(e.gate));assert(!F.collect(+i),'guard protects lever');state.used.push(e.gate);assert(F.collect(+i),'actual interact consumes lever');if(region===2&&i===switches[0][0])assert(!F.canMove(boss),'one lever does not open boss');
 }
 assert(F.canMove(boss)&&F.available(boss).boss,'both switches open walls');const rebuilt=F.rebuild();assert.deepEqual(Object.entries(rebuilt).filter(([i,e])=>e.ironSwitch).map(([i,e])=>[i,e.gate]),switches.map(([i,e])=>[i,e.gate]),'same switches after save/reload generation');assert(F.canMove(boss),'both activations persist after reload');
 const old=F.build(seed,region,false);assert(!Object.values(old.events).some(e=>e.ironSwitch));assert(F.canMove(old.depths[2].gate));
}
console.log('PASS '+count+' seeds: region-specific reachable guarded levers, actual guard-locked interaction and activation, boss walls and ambush lock, reload persistence, old map unaffected');
