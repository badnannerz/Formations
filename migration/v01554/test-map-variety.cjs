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


const counts=Array.from({length:4},()=>({surface:{},depths:{},minShop:Infinity,maxShop:0,maxStairs:0,pockets:0}));
const walk=i=>W.tile(i)==='r'||W.depthOf(i)&&W.tile(i)==='a';
const degree=i=>W.neighbors(i).filter(walk).length;
for(let region=0;region<4;region++)for(let j=0;j<24;j++){
 const seed=(0x6d2b79f5+Math.imul(j,0x9e3779b9))>>>0,x=F.build(seed,region,true),c=counts[region],rows=Object.entries(x.events);
 const stairs=rows.find(([i,e])=>!W.depthOf(+i)&&e.kind==='portal'&&e.to===x.depths[0].entry),shops=rows.filter(([i,e])=>!W.depthOf(+i)&&e.kind==='shop');assert(stairs,'missing stairs');assert.equal(shops.length,1,'missing/duplicate merchant');
 const a=F.graph(x.start),b=F.graph(+stairs[0]),shop=+shops[0][0];assert(a.has(shop)&&b.has(shop));assert(a.get(shop)>=6&&b.get(shop)<a.get(shop),JSON.stringify({seed,region,a:a.get(shop),b:b.get(shop)}));c.minShop=Math.min(c.minShop,a.get(shop));c.maxShop=Math.max(c.maxShop,a.get(shop));c.maxStairs=Math.max(c.maxStairs,b.get(shop));
 const deg=degree(x.start);c.surface[deg]=(c.surface[deg]||0)+1;const near=new Set([...a].filter(([,d])=>d<=6).map(([i])=>{const c=W.coord(i);return c.x+','+c.y}));if(deg===2&&[...near].some(k=>{const [x,y]=k.split(',').map(Number);return near.has((x+1)+','+y)&&near.has(x+','+(y+1))&&near.has((x+1)+','+(y+1))}))c.pockets++;
 for(const d of x.depths.slice(0,region===3?2:3)){const q=F.graph(d.entry);assert(q.has(d.gate),'guardian unreachable');if(d.down!==null)assert(q.has(d.down),'stairs unreachable');const k=degree(d.entry);c.depths[k]=(c.depths[k]||0)+1;}
 for(const [i,e] of rows){const depth=W.depthOf(+i);assert(F.graph(depth?x.depths[depth-1].entry:x.start).has(+i),'event unreachable '+i+' '+e.kind);}
 if(j===0){const before=JSON.stringify(rows);const repeat=F.build(seed,region,true);assert.equal(JSON.stringify(Object.entries(repeat.events)),before,'seed repeat mismatch');}
}
for(const [r,c] of counts.entries()){assert(Object.keys(c.surface).length>=2,'surface topology repeats '+r);assert(c.surface[4]>0,'four exits missing '+r);assert(c.pockets>0,'open two-exit pocket missing '+r);assert(Object.keys(c.depths).length>=2,'depth topology repeats '+r);}
console.log('PASS 96 seeded regional maps, every event/stair/guardian connected, merchant closer to stairs, deterministic regen',JSON.stringify(counts));
