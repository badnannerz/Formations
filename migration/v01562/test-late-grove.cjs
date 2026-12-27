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
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')")).replace('let toastTimer;const say=','let toastTimer;let say=')+"\nwindow.PaceFixture={build:(seed,region,pace)=>{state=fresh(seed);delete state.replayV;delete state.attritionV;delete state.gearRollV;delete state.gearRolls;delete state.challenges;delete state.monoColor;state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},state:()=>state,profile:()=>profile,shim:()=>{refresh=()=>{};say=()=>{};dialog=null;map={center(){}};},purchase,groveLateGold,normalizeGroveEnemy,sparseLoot,rebuild:()=>{setupWorld();return events;},graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,pacedTreasureLoot,advanceRegion,continueLegacyMarsh,shopStock,campaignLength,world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;



const n=12000,rates={};for(let d=0;d<3;d++)for(const tick of [170,180,230,240,500]){
 const hits=Array.from({length:n},(_,i)=>Math.imul(i+1,2654435761)>>>0).filter(seed=>F.groveLateGold(seed,d,tick)).length;
 const rate=hits/n;rates[d+':'+tick]=rate;if(tick<180)assert.equal(hits,0);else assert(Math.abs(rate-(tick<240?.15:.25))<.02);}
assert(!F.groveLateGold(1,3,240));
const seed=Array.from({length:200},(_,i)=>Math.imul(i+1,2654435761)>>>0).find(seed=>F.groveLateGold(seed,0,240));const {state,events,start}=F.build(seed,0,true);F.shim();state.used=Object.keys(events).filter(id=>events[id].kind==='fight').map(Number);
const options=[...F.graph(start)].filter(([i,d])=>d>=5&&d<=10&&F.canMove(i)&&!events[i]&&!W.portalAt(i));assert(options.length);
state.spawnCount={0:17};state.spawnClock={0:239};const saveAll=options.map(([i])=>[i,events[i]]);for(const [i] of saveAll)events[i]={kind:'highground'};F.spawnPatrol();assert.equal(state.spawnClock[0],240);assert.equal(state.spawnCount[0],17);assert.equal(Object.keys(state.spawned).length,0);for(const [i] of saveAll)delete events[i];
state.spawnClock[0]=239;F.spawnPatrol();const [id,e]=Object.entries(state.spawned)[0];assert(e.groveLateGold&&e.elite&&e.goldLoot);assert.equal(state.spawnCount[0],18);assert.equal(ctx.FormationsExpeditionFusion.grade(F.commander(e)),2);assert.equal(e.enemy.filter(u=>u&&ctx.FormationsExpeditionFusion.grade(u)>1).length,1);assert(F.commander(e).shape<=5);
const restored=F.rebuild()[id];assert(restored.groveLateGold);assert.equal(ctx.FormationsExpeditionFusion.grade(F.commander(restored)),2);
const old=JSON.parse(JSON.stringify(e));delete old.groveLateGold;F.normalizeGroveEnemy(old,0);assert.equal(ctx.FormationsExpeditionFusion.grade(F.commander(old)),1);assert(!old.goldLoot);
let drops=0;const original=state.seed;for(let i=1;i<=n;i++){state.seed=Math.imul(i,2654435761)>>>0;const loot=F.sparseLoot(+id,{...e,enemy:[F.commander(e)],commander:0});if(loot.some(r=>r.kind==='fusion'&&r.type==='regular')){const drop=loot.find(r=>r.kind==='fusion'&&r.type==='regular');assert.equal(drop.shape,F.commander(e).shape);drops++;}}
state.seed=original;assert(Math.abs(drops/n-.15)<.015);const shop=Number(Object.entries(F.rebuild()).find(([id,e])=>e.kind==='shop')[0]);assert(!F.shopStock(shop).some(row=>row.item.kind==='fusion'&&row.item.shape===3));assert.equal(state.spawnClock[0],240);console.log('PASS per-depth late Gold rates '+JSON.stringify(rates)+'; blocked spawn increments time without spawning; actual late commander alone Gold, survives rebuild, old patrol stays Normal, updated Gold fusion drops '+(drops/n*100).toFixed(2)+'%; shop gating untouched.');
