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
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')")).replace('let toastTimer;const say=','let toastTimer;let say=')+"\nwindow.PaceFixture={build:(seed,region,pace)=>{state=fresh(seed);delete state.replayV;delete state.attritionV;delete state.gearRollV;delete state.gearRolls;delete state.challenges;delete state.monoColor;state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},state:()=>state,profile:()=>profile,shim:()=>{refresh=()=>{};say=()=>{};dialog=null;map={center(){}};},graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,pacedTreasureLoot,advanceRegion,continueLegacyMarsh,shopStock,campaignLength,world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;

function distance(start,target){const d=F.graph(start,j=>F.canMove(j));assert(d.has(target),'unreachable path '+start+' -> '+target);return d.get(target);}
const E=ctx.FormationsExpeditionsCore,old={schema:1,seen:[true,true,false],cleared:[true,false,false],bestPower:99};assert(E.profileValid(old));const migrated=E.profileNormalize(old);assert.equal(migrated.seen.length,4);assert.equal(migrated.cleared[0],true);assert.equal(migrated.reached[1],true);assert.equal(migrated.reached[3],false);assert.equal(migrated.bestPower,99);
assert(E.profileValid(migrated));assert.equal(E.regions[3].name,'Astral Marsh');
let min=Infinity,max=0,scrollCount=0,eliteCount=0;
for(let i=0;i<8;i++){const seed=(0x6d2b79f5+Math.imul(i,0x9e3779b9))>>>0,x=F.build(seed,3,true),events=x.events,rows=Object.entries(events),st=x.state;
 assert(ctx.FormationsExpeditionRogueValid(st),'fourth region save rejected');
 const surface=rows.find(([id,e])=>W.depthOf(+id)===0&&e.kind==='portal'),g1=x.depths[0],g2=x.depths[1];assert(surface&&g1.down!==null&&g2.down===null&&x.depths[2].down===null,'two-floor layout');
 assert.equal(rows.filter(([id])=>W.depthOf(+id)===3).length,0,'inaccessible third-floor events leaked');
 assert(events[g1.gate].guardian&&!events[g1.gate].boss&&events[g1.down].to===g2.entry&&events[g1.down].gate===g1.gate,'wrong first floor gate');
 const boss=events[g2.gate];assert(boss.boss&&boss.finalBoss&&boss.name==='Astral Weaver'&&boss.arcaneKey==='imperialcrown'&&boss.enemy[boss.commander].shape===10&&boss.enemy[boss.commander].fusionGrade===3);
 assert(boss.enemy.filter(Boolean).every((u,i)=>u.fusionGrade===(i===boss.commander?3:2)));
 assert.equal(rows.filter(([,e])=>e.boss).length,1,'duplicate boss');
 const steps=distance(x.start,+surface[0])+distance(g1.entry,g1.gate)+distance(g1.gate,g1.down)+distance(g2.entry,g2.gate);min=Math.min(min,steps);max=Math.max(max,steps);
 assert(steps>=70&&steps<=112,'finale route '+steps);
 const scrolls=rows.filter(([,e])=>e.kind==='scroll').map(([,e])=>recipes.find(r=>r.key===e.recipe));assert(scrolls.length===3&&scrolls.some(r=>r.anchorShape===10)&&scrolls.every(r=>r.anchorShape>=7));scrollCount+=scrolls.length;
 const merchant=rows.find(([,e])=>e.kind==='shop');assert(merchant);const stock=F.shopStock(+merchant[0]).filter(x=>x.item.kind==='scroll');assert(stock.some(x=>recipes.find(r=>r.key===x.item.recipe).anchorShape===10));
 const patrols=rows.filter(([,e])=>e.arcane&&!e.boss);assert(patrols.some(([,e])=>e.enemy[e.commander].shape>=7),'late Arcane patrol missing');eliteCount+=patrols.length;
 assert(rows.filter(([,e])=>e.treasureGuard).length>=2,'guarded detours missing');
 const before=JSON.stringify(events);const again=F.build(seed,3,true);assert.equal(JSON.stringify(again.events),before,'seeded final region not stable');
}
const previous=F.build(123,2,true);previous.state.status='cleared';previous.state.gold=19;previous.state.shapeItems=3;previous.state.arcaneScrolls=['lunarsanctuary'];previous.state.marshV=1;F.shim();assert(F.advanceRegion(),'actual transition failed');
const next=F.state();assert.equal(next.region,3);assert.equal(next.gold,19);assert.equal(next.shapeItems,3);assert.equal(next.arcaneScrolls[0],'lunarsanctuary');assert.equal(next.world.pos,W.districts[3].home);assert.equal(next.status,'active');assert(F.profile().reached[3]);assert(ctx.FormationsExpeditionRogueValid(next));next.status='cleared';assert.equal(F.advanceRegion(),false,'past final region permitted');
const priorWin=F.build(911,2,true);delete priorWin.state.marshV;priorWin.state.status='won';F.shim();assert.equal(F.campaignLength(),3);assert.equal(F.advanceRegion(),false);assert(F.continueLegacyMarsh());assert.equal(F.state().region,3);assert.equal(F.campaignLength(),4);
console.log('PASS 8 seeded Astral maps, 2 floors, '+min+'–'+max+' direct tiles, '+scrollCount+' scrolls and '+eliteCount+' late Arcane elite patrols; profile migration and actual transition preserve inventory, existing win history and four-region validation.');
