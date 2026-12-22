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
ctx.document={createElement:()=>({}),getElementById:()=>null};ctx.window=ctx;ctx.parent=ctx;ctx.ExpeditionWorldMode={};vm.createContext(ctx);
vm.runInContext('const F77_CO='+co+'.concat('+extra+');const P245_NAMES='+shapeNames+';'+catalog+'\n'+between(core,'function arcaneRecipes(','function expeditionArcaneEnemy(')+'\nwindow.FormationsKingdomsCombat.arcaneRecipes=arcaneRecipes;',ctx);
const recipes=ctx.FormationsKingdomsCombat.arcaneRecipes();
ctx.FormationsKingdomsCombat.expeditionArcaneEnemy=(cap,roll)=>{const a=recipes.filter(d=>Math.max(d.anchorShape,...d.companionShapes)<=cap&&(cap>=7||['Red','Blue','Yellow','Orange','Green','Purple','White','Black','Brown'].includes(d.anchorColor)));if(!a.length)return null;const d=a[Math.floor(roll*a.length)];return {enemy:[{shape:d.companionShapes[0],color:'Red',count:1,fusionGrade:1},{shape:d.companionShapes[1],color:'Blue',count:1,fusionGrade:1},{shape:d.anchorShape,color:d.anchorColor,count:1,fusionGrade:1},...Array(7).fill(null)],commander:2,arcaneName:d.name};};
vm.runInContext(terrain,ctx);
vm.runInContext(read('expeditions-core.js'),ctx);
vm.runInContext(worldRaw.split('window.FormationsExpeditionWorldSource=')[0],ctx);
// Expose pure world controller helpers without constructing DOM or booting a run.
vm.runInContext(world.slice(0,world.indexOf("const css=el('style')")).replace('let toastTimer;const say=','let toastTimer;let say=')+"\nwindow.PaceFixture={build:(seed,region,pace)=>{state=fresh(seed);if(pace)state.replayV=1;else {delete state.replayV;delete state.attritionV;delete state.gearRollV;delete state.gearRolls;}state.region=region;state.world=newWorld(region);if(pace===false){delete state.compactPaceV;delete state.paceStarterWins;}setupWorld();return {state,events,depths:copy(W.depths),start:starts[region]};},state:()=>state,profile:()=>profile,shim:()=>{refresh=()=>{};say=()=>{};dialog=null;map={center(){}};},graph,spawnPatrol,pursue,position,available,canMove,adjacentGroups,commander,nextBattleAmbush,runLoot,pacedTreasureLoot,collect:i=>{refresh=()=>{};say=()=>{};clearSiteNotice=()=>{};state.world.pos=i;interact(i);return state.used.includes(i);},travel:(from,to)=>{state.world.pos=from;if(!state.world.explored.includes(to))state.world.explored.push(to);return commit({type:'travel',to});},rebuild:()=>{setupWorld();return events;},openLibrary:i=>{const children=[];popup=()=>dialog={append(...a){children.push(...a)},close(){}};arcArt=()=>({});interact(i);children.find(n=>n.textContent==='Study inscriptions').onclick();},advanceRegion,continueLegacyMarsh,shopStock,campaignLength,world:W};}\nexpeditionWorld();",ctx);
const W=ctx.KingdomsWorld,F=ctx.PaceFixture;


let vaults=0,libraries=0,treasures=0,absent=0;
for(const region of [0,1,2,3])for(let n=0;n<Number(process.env.VAULT_SEEDS||8);n++){
 const seed=(0x6d2b79f5+Math.imul(n,0x9e3779b9))>>>0,{state,events,depths,start}=F.build(seed,region,true),rows=Object.entries(events),keys=rows.filter(([i,e])=>e.kind==='vaultKey');
 const legacy=F.build(seed,region,false);assert(!Object.values(legacy.events).some(e=>e.vaultSite),'legacy must not change');
 // Restore the seeded fresh run before exercising actual controller functions.
 const rebuilt=F.build(seed,region,true);assert.deepEqual(JSON.stringify(Object.entries(rebuilt.events).filter(([i,e])=>e.vaultSite)),JSON.stringify(rows.filter(([i,e])=>e.vaultSite)));
 if(!keys.length){absent++;continue;}assert.equal(keys.length,1);vaults++;
 let st=rebuilt.state;const ev=rebuilt.events,[keyText,k]=Object.entries(ev).find(([i,e])=>e.kind==='vaultKey'),key=+keyText,door=k.door,[rewardText,r]=Object.entries(ev).find(([i,e])=>e.vaultSite&&e.gate===door),reward=+rewardText,depth=W.depthOf(key),entry=depth?rebuilt.depths[depth-1].entry:rebuilt.start;
 assert(F.graph(door).has(reward));assert(!F.graph(entry,j=>j!==door).has(reward));assert.equal(W.depthOf(door),depth);
 assert(F.graph(entry,j=>F.canMove(j)&&!ev[j]?.treasureGuard).has(key),'key accessible without door or treasure guards');assert(!F.canMove(door)&&!F.canMove(reward),'locked before key');assert(!F.collect(door),'locked door cannot be forced');
 assert(F.collect(key),'key collected via actual interact');assert(F.canMove(door)&&!F.canMove(reward),'key acquired but door not opened');const approach=W.neighbors(door).find(j=>F.canMove(j)&&F.graph(entry,k=>k!==door).has(j));assert(approach!==undefined);assert(F.travel(approach,door),'actual travel enters key-opened doorway');st=F.state();assert(st.used.includes(door)&&st.world.pos===door,'door unlock saved with movement');assert(F.canMove(reward),'reward unlocked');assert(ctx.FormationsExpeditionRogueValid(st));
 const regened=F.rebuild();assert.equal(regened[key].door,door);assert.equal(regened[door].key,key);assert(F.canMove(door)&&F.canMove(reward),'collected key and lock persist after regeneration');
 if(r.kind==='vaultLibrary'){libraries++;st.world.pos=reward;F.openLibrary(reward);assert(st.used.includes(reward));assert(r.recipes.every(k=>st.arcaneScrolls.includes(k)));assert(ctx.FormationsExpeditionRogueValid(st));}
 else {treasures++;const loot=F.pacedTreasureLoot(reward,r,[]);assert(loot.some(x=>x.kind==='fusion')&&loot.some(x=>x.kind==='gear'||x.kind==='shape'));}
}
assert(vaults>0&&libraries>0&&treasures>0&&absent>0,JSON.stringify({vaults,libraries,treasures,absent}));console.log('PASS optional keyed vault generation and controller state across regions',JSON.stringify({vaults,libraries,treasures,absent}));
