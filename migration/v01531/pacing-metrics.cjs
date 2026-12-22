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
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')"))+"\nwindow.PaceFixture={build:(seed,region,pace)=>{state=fresh(seed);delete state.replayV;delete state.challenges;delete state.monoColor;state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,pacedTreasureLoot,world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;
function shortest(start,target,events,blocked=[]){const prev=new Map([[start,null]]),queue=[start];for(let k=0;k<queue.length;k++){const id=queue[k];if(id===target)break;for(const j of W.neighbors(id)){if(W.depthOf(j)!==W.depthOf(start)||prev.has(j)||blocked.includes(j)||!(W.tile(j)==='r'||W.depthOf(j)&&W.tile(j)==='a'))continue;const e=events[j];if(e?.treasureGuard||e?.kind==='treasure')continue;prev.set(j,id);queue.push(j);}}assert(prev.has(target),'Unreachable '+start+' to '+target);const p=[];for(let i=target;i!==start;i=prev.get(i))p.unshift(i);return p;}
function analyze(seed,region,pace){const x=F.build(seed,region,pace),events=x.events,entries=Object.entries(events),portal=entries.find(([i,e])=>W.depthOf(+i)===0&&e.kind==='portal');assert(portal,'missing entrance');let paths=[shortest(x.start,+portal[0],events)];
 for(let i=0;i<3;i++){const d=x.depths[i],gate=events[d.gate];assert(gate?.guardian&&gate.kind==='fight'&&!!gate.boss===(i===2),'Invalid guardian/boss');if(i<2){assert(events[d.down]?.gate===d.gate&&events[d.down]?.to===x.depths[i+1].entry,'Broken portal');paths.push([...shortest(d.entry,d.gate,events),...shortest(d.gate,d.down,events)]);}else paths.push(shortest(d.entry,d.gate,events));}
 const mobile=entries.filter(([i,e])=>e.kind==='fight'&&!e.guardian&&!e.boss&&!e.treasureGuard);
 const counts=[0,1,2,3].map(d=>mobile.filter(([i])=>W.depthOf(+i)===d).length);
 const switchDetour=x.depths.slice(0,2).reduce((sum,d,i)=>{const lever=entries.find(([id,e])=>W.depthOf(+id)===i+1&&e.ironSwitch);if(!lever)return sum;const [sid,e]=lever;return sum+shortest(d.entry,e.gate,events,[+sid]).length+shortest(e.gate,+sid,events).length+shortest(+sid,d.gate,events).length+shortest(d.gate,d.down,events).length-paths[i+1].length;},0);
 return {steps:paths.reduce((a,p)=>a+p.length,0),switchDetour,pathSteps:paths.map(p=>p.length),routeEncounters:paths.flat().filter(i=>events[i]?.kind==='fight').length,patrols:mobile.length,counts,branches:entries.filter(([,e])=>e.treasureGuard).length,scrolls:entries.filter(([,e])=>e.kind==='scroll').length,shops:entries.filter(([,e])=>e.kind==='shop').length};
}
// Deterministic "direct-route" encounter proxy: do not pretend to simulate
// battle balance. Give each encounter three attack-round world turns and treat
// it as won, then perform actual patrol movements/spawns along the mandatory path.
function simulate(seed,region,pace){
 const {state,events,depths,start}=F.build(seed,region,pace),portal=Object.entries(events).find(([i,e])=>W.depthOf(+i)===0&&e.kind==='portal');
 const routes=[{start,path:shortest(start,+portal[0],events)},...depths.map((d,i)=>{const lever=Object.entries(events).find(([id,e])=>W.depthOf(+id)===i+1&&e.ironSwitch),via=lever?[...shortest(d.entry,lever[1].gate,events,[+lever[0]]),...shortest(lever[1].gate,+lever[0],events),...shortest(+lever[0],d.gate,events)]:shortest(d.entry,d.gate,events);return {start:d.entry,path:i===2?via:[...via,...shortest(d.gate,d.down,events)]};})];
 let battles=0,steps=0,spawned=0;
 const own=()=>state.world.pos,enemyAt=i=>F.available(i)?.kind==='fight'?F.available(i):null;
 function fight(first){let e=first;while(e){assert(++battles<300,'Runaway patrol chain');const id=e.id;for(let r=0;r<3;r++){F.spawnPatrol(true);F.pursue(true,id);}state.used.push(id);const next=F.nextBattleAmbush(id);e=next?.e||null;}}
 for(const route of routes){state.world.pos=route.start;for(const i of route.path){const e=enemyAt(i);if(e){fight(e);if(e.boss)return {steps,battles,spawned:Object.values(state.spawnCount||{}).reduce((a,b)=>a+b,0)};}state.world.pos=i;steps++;if(events[i]?.ironSwitch&&!state.used.includes(i)){assert(state.used.includes(events[i].gate),'lever guard not defeated');state.used.push(i);}F.spawnPatrol();const moved=F.pursue(false);if(moved.some(m=>m.to===i)){const hit=enemyAt(i);if(hit){fight(hit);if(hit.boss)return {steps,battles,spawned:Object.values(state.spawnCount||{}).reduce((a,b)=>a+b,0)};}}}}
 return {steps,battles,spawned:Object.values(state.spawnCount||{}).reduce((a,b)=>a+b,0)};
}
const sample=process.env.PACE_SEED?[Number(process.env.PACE_SEED)>>>0]:Array.from({length:Number(process.env.PACE_SEEDS||8)},(_,i)=>(0x6d2b79f5+Math.imul(i,0x9e3779b9))>>>0);
for(const region of [0,1,2]){const before=sample.map(seed=>analyze(seed,region,false)),after=sample.map(seed=>analyze(seed,region,true));const mean=(rows,k)=>Math.round(rows.reduce((a,v)=>a+v[k],0)/rows.length*10)/10;const summary=rows=>({steps:mean(rows,'steps'),routeEncounters:mean(rows,'routeEncounters'),switchDetour:mean(rows,'switchDetour'),patrols:mean(rows,'patrols'),branches:mean(rows,'branches'),scrolls:mean(rows,'scrolls'),shops:mean(rows,'shops'),minSteps:Math.min(...rows.map(x=>x.steps)),maxSteps:Math.max(...rows.map(x=>x.steps))});const b=summary(before),a=summary(after);console.log(JSON.stringify({region,seeds:sample.length,before:b,after:a}));if(process.env.PACE_COMPARE_ONLY!=='1'){assert(a.maxSteps<=176&&a.steps<b.steps*.94&&a.steps>b.steps*.70,'route not sufficiently shortened');if(sample.length>1)assert(a.maxSteps>a.minSteps,'stairs must vary by seed');assert(a.patrols<b.patrols&&a.branches>=b.branches&&a.scrolls>=b.scrolls&&a.shops===1,'exploration or patrol budget changed unexpectedly');for(const v of after){assert(v.counts[0]<=8&&v.counts.slice(1).every(x=>x<=4),'patrol cap failed');}}
 const proxy=sample.slice(0,3).map(seed=>({old:simulate(seed,region,false),paced:simulate(seed,region,true)}));console.log('proxy (3 attack rounds per encounter, assumed victories): '+JSON.stringify({region,proxy}));
 if(process.env.PACE_COMPARE_ONLY!=='1'){assert((region>0||proxy.reduce((a,x)=>a+x.paced.battles,0)<proxy.reduce((a,x)=>a+x.old.battles,0))&&proxy.every(x=>x.paced.spawned>5),'expected fewer encounters from a shorter route but continuing reinforcements');}
}
const stage=F.build(12345,0,true),p=stage.state,treasures=Object.entries(stage.events).filter(([id,e])=>e.kind==='treasure');
if(process.env.PACE_COMPARE_ONLY!=='1'){
 assert(treasures.length>=2);const [id,e]=treasures[0],a=F.pacedTreasureLoot(+id,e,[]);assert(a[0].kind==='gear'&&a[1].kind==='fusion'&&a[1].type==='regular','treasure equipment + fusion');p.items.push(a[0].id);p.used.push(+id);const [id2,e2]=treasures[1],b=F.pacedTreasureLoot(+id2,e2,[]);assert(b[0].kind==='gear'&&b[0].id!==a[0].id&&b[1].shape===a[1].shape,'unique equipment and matching early fusion pair');assert(ctx.FormationsExpeditionGear.catalog[a[0].id].slot!==ctx.FormationsExpeditionGear.catalog[b[0].id].slot,'prefer missing gear slot');
 const old=F.build(12345,0,false),oldChest=Object.entries(old.events).find(([id,e])=>e.kind==='treasure'),normal=[{kind:'shape'}];assert.equal(JSON.stringify(F.pacedTreasureLoot(+oldChest[0],oldChest[1],normal)),JSON.stringify(normal),'legacy treasure unchanged');
 const fresh=F.build(12345,0,true),p2=fresh.state;
 p2.spawnClock={0:9};p2.spawnCount={0:12};F.spawnPatrol(true);assert.equal(p2.spawnClock[0],10,'combat turn did not advance reinforcement clock');assert.equal(p2.spawnCount[0],13,'reinforcements must continue after many waves');
}
console.log('PASS seeded route, patrol, branch/scroll/shop, spawn and progression fixtures.');

