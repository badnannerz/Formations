const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const web=process.argv[2]||'web',ctx={window:{}};vm.createContext(ctx);
for(const f of ['bounty-flips.js','bounty-classes.js','bounty-ranks.js','bounty-maps.js','bounty-journey-maps.js','bounty-tactics.js','bounty-journeys.js'])vm.runInContext(fs.readFileSync(path.join(web,'js',f),'utf8'),ctx);
const fragDefinition=fs.readFileSync(path.join(web,'js/expeditions-world.js'),'utf8').split('\n').find(x=>x.startsWith('window.FormationsExpeditionFragments='));assert(fragDefinition);vm.runInContext(fragDefinition,ctx);
const {FormationsBountyJourneys243:J,FormationsBountyRanks241:R,FormationsBountyMaps241:M,FormationsBountyJourneyMaps243:JM,FormationsBountyTactics219:T,FormationsBountyClasses222:K,FormationsExpeditionFragments:F}=ctx.window;
const clean=x=>JSON.parse(JSON.stringify(x)),unit=(id,shape,color,lv)=>{const growth222={};for(let l=2;l<=lv;l++)for(const [k,n] of Object.entries(K.growth(7829,id,l,shape,'balanced',false)))growth222[k]=(growth222[k]||0)+n;return {rosterId:id,shape,color,fusionGrade:1,kingdomHP:1,level233:lv,growth222}};
const party=[unit(1,1,'Red',3),unit(2,3,'Yellow',3),unit(3,4,'Blue',3)];
let count=0;
for(let rank=0;rank<5;rank++)for(let seed=0;seed<10;seed++){const j=J.start(rank,seed);assert(J.valid(j));for(const [area,scene] of [[0,'main'],[1,'main'],[2,'main'],[3,'main'],[0,'cave'],[1,'cave']]){
 const o=J.encounter(j,area,scene),again=J.encounter(j,area,scene);assert.deepEqual(clean(o),clean(again));assert(F.colors.includes(o.fragment));for(const [i,u] of o.team.entries()){const q=R.enemy(o.seed,o.rank,o.stage,o.choice,i,{...u,flipped229:T.enemyFlipped(o.seed,o.stage,o.choice,i)});assert.deepEqual(clean(u.growth222),clean(q.growth222));assert.equal(u.level233,q.level233);assert.deepEqual(clean(u.mastery240),clean(T.enemyMastery(o.seed,o.stage,o.choice,i,u.fusionGrade)));}
 const terrain=JM.make(j.seed,rank,area,scene);assert(JM.valid(terrain,j.seed,rank,area,scene));assert(M.connected(terrain.walls));const reachable=JM.reachable(terrain.walls,[2,3,4]);assert(reachable.has(terrain.exitTile));assert.equal(terrain.caveTile!==null,scene==='main'&&area<2);if(terrain.caveTile!==null){assert(reachable.has(terrain.caveTile));assert.notEqual(terrain.caveTile,terrain.exitTile);}assert(terrain.cacheTiles.every(i=>reachable.has(i)&&i!==terrain.exitTile&&i!==terrain.caveTile));count++;
}}
console.log('PASS deterministic Journey descriptor growth/mastery/fragment schema and legal reachable exits/caves/caches for',count,'route-area-cave encounters.');
// Stance is a preference, never a combat action. It persists via roster/ledger.
{
 const base=[{...party[0],endStance243:'brace'},{...party[1],kingdomHP:.5},{...party[2],kingdomHP:.5}];
 const m=T.make(42,0,0,base,[{shape:1,color:'Red',fusionGrade:1}],true,0,{3:{endStance243:'brace'}},true);
 const a=m.units[0],b=m.units[1],c=m.units[2];assert.equal(a.endStance243,'brace');assert.equal(b.endStance243,'rest');assert.equal(c.endStance243,'brace');assert(T.valid(m));const prior=clean(m);assert.equal(T.toggleEndStance(m,1),'rest');prior.units[0].endStance243='rest';assert.deepEqual(clean(m),prior);assert.equal(T.toggleEndStance(m,1),'brace');assert.equal(T.toggleEndStance(m,11),false);assert.equal(T.toggleEndStance(m,3),'rest');assert.equal(T.toggleEndStance(m,3),'brace');const invalid=clean(m);invalid.units[0].endStance243='invalid';assert(!T.valid(invalid));
 // No engagement is forced here; all three start far away, at most the enemy moves.
 a.hp=.5;const aHP=a.hp,bHP=b.hp,cHP=c.hp;const trace=[];T.enemyTurn(m,step=>trace.push(step));const early=trace.filter(x=>x.id<11);
 assert(early.some(x=>x.kind==='defend'&&x.id===1));assert(early.some(x=>x.kind==='support'&&x.id===2));assert(early.some(x=>x.kind==='defend'&&x.id===3));
 assert.equal(a.hp,aHP);assert(b.hp>bHP);assert.equal(c.hp,cHP);assert(m.units.slice(0,3).every(x=>!x.defending&&!x.spent&&!x.moved));assert.equal(a.endStance243,'brace');assert.equal(b.endStance243,'rest');
 console.log('PASS remembered Brace/Rest preference toggle no action and mixed automatic stance resolution.');
}
// A conservative legal-action policy (uses only the deterministic forecast the
// player can see).  This measures sample playability, not a universal win rate.
function policy(m){
 const dist=(x,y)=>Math.abs(x%7-y%7)+Math.abs(Math.floor(x/7)-Math.floor(y/7));
 const path=(start,goal)=>{const walls=new Set(m.walls),seen=new Map([[start,0]]),q=[start];for(let i=0;i<q.length;i++){const v=q[i];if(v===goal)return seen.get(v);for(const w of [v-7,v+7,v-1,v+1]){if(w<0||w>=49||dist(v,w)!==1||walls.has(w)||seen.has(w)||T.cell(m,w)&&w!==goal)continue;seen.set(w,seen.get(v)+1);q.push(w);}}return 99;};
 const options=u=>{let best=null;for(const e of T.targets(m,u)){const p=T.forecast(m,u,e);if(!p)continue;const loss=p.result.flat().filter(x=>x.side===1).reduce((n,x)=>n+x.before-x.hp+(x.hp===0?.5:0),0),cost=p.result.flat().filter(x=>x.side===0).reduce((n,x)=>n+x.before-x.hp+(x.hp===0?5:0),0),value=loss-cost*.45;if(!best||value>best.value)best={value,target:e.id,ability:null};}for(const a of T.activeOptions(m,u))if(a.mp>=a.cost)for(const tile of a.targets){const p=T.activePreview(m,u.id,a.id,tile);if(!p)continue;const benefit=p.result.flat().reduce((n,x)=>n+(x.side===1?x.before-x.hp+(x.hp===0?.5:0):(x.hp-x.before)*.65),0)-a.cost*.06;if(!best||benefit>best.value)best={value:benefit,target:tile,ability:a.id};}return best;};
 for(let turn=0;turn<24&&!T.outcome(m);turn++){
  for(const u of T.live(m,0)){if(T.outcome(m)||u.spent)continue;let best=options(u);if(!best||best.value<=0){const foes=T.live(m,1),moves=T.moves(m,u),ranked=moves.map(tile=>({tile,d:Math.min(...foes.map(e=>path(tile,e.tile)))})).sort((a,b)=>a.d-b.d||a.tile-b.tile);const now=Math.min(...foes.map(e=>path(u.tile,e.tile)));if(ranked.length&&ranked[0].d<now)T.move(m,u.id,ranked[0].tile);best=options(u);}
   if(best&&best.value>0){if(best.ability)T.active(m,u.id,best.ability,best.target);else T.attack(m,u.id,best.target);}
  }if(!T.outcome(m))T.enemyTurn(m);
 }
 return T.outcome(m);
}
// Extract the production wrapper and HP/MP accounting helpers, rather than
// replicating the map construction and carry-over implementation.
const bounties=fs.readFileSync(path.join(web,'js/bounties.js'),'utf8');
for(const [a,b] of [['function makeJourneyMap243(','function journeyDeploy243('],['function syncJourneyParty243(','function journeyBattleFinish243(']]){const i=bounties.indexOf(a),j=bounties.indexOf(b,i);assert(i>=0&&j>i);vm.runInContext(bounties.slice(i,j),ctx);}
Object.assign(ctx,{J,T,JM,own:(id,hp)=>({...ctx.roster.find(x=>x.rosterId===id),kingdomHP:hp})});
function makeRun(j,roster=party){ctx.roster=roster;return {journey243:j,party:roster.map(x=>x.rosterId),hp:Object.fromEntries(roster.map(x=>[x.rosterId,x.kingdomHP])),journeyMP243:Object.fromEntries(roster.map(x=>[x.rosterId,K.mana(x).maxMP])),activeLedger233:{}};}
let native=0;
for(let rank=0;rank<5;rank++)for(let seed=0;seed<8;seed++){let j=J.start(rank,seed),r=makeRun(j);for(let area=0;area<4;area++){const o=J.current(j),m=ctx.makeJourneyMap243(r);assert.deepEqual(clean(m.terrain243),clean(JM.make(j.seed,j.route,j.main,j.phase)));assert.equal(m.terrain241,undefined);assert.equal(m.cache222,undefined);assert.deepEqual(clean(m.walls),clean(m.terrain243.walls));for(let i=0;i<o.team.length;i++){const a=m.units.find(x=>x.id===11+i),b=o.team[i];assert.equal(a.level233,b.level233);assert.equal(a.grade,b.fusionGrade);assert.deepEqual(clean(a.growth222),clean(b.growth222));assert.deepEqual(clean(a.mastery240),clean(b.mastery240));}
 native++;assert(J.completeBattle(j,true));if(area<2){assert(J.enterCave(j));const cave=ctx.makeJourneyMap243(r);assert(cave.terrain243.scene==='cave');assert(JM.valid(cave.terrain243));assert(J.completeBattle(j,true));assert(J.leaveCave(j));native++;}assert(J.advanceMain(j));}assert(j.phase==='done'&&J.valid(j));}
console.log('PASS production Journey map wrapper using native T.make across',native,'main/cave maps, exact terrain and level/grade/mastery.');
// After a clear, the production controller resets only spent/moved so a
// surviving recruit may walk naturally to the marker without a free heal.
function reachExit(m,target){
 const alive=T.live(m,0);for(const u of alive){u.moved=false;u.spent=false;u.defending=false;}
 const hpMP=()=>alive.map(x=>[x.hp,x.active233.mp]),prior=JSON.stringify(hpMP());const d=(a,b)=>Math.abs(a%7-b%7)+Math.abs(Math.floor(a/7)-Math.floor(b/7));
 function path(a){const seen=new Map([[a,0]]),q=[a];for(let i=0;i<q.length;i++){const v=q[i];if(v===target)return seen.get(v);for(const w of [v-7,v+7,v-1,v+1])if(w>=0&&w<49&&d(v,w)===1&&!m.walls.includes(w)&&!seen.has(w)&&!T.cell(m,w)){seen.set(w,seen.get(v)+1);q.push(w);}}return 99;}
 if(alive.some(x=>x.tile===target))return true;const mover=[...alive].sort((a,b)=>path(a.tile)-path(b.tile))[0];for(let step=0;step<24&&mover.tile!==target;step++){let choices=T.moves(m,mover),best=choices.sort((a,b)=>path(a)-path(b)||a-b)[0];if(best===undefined||path(best)>=path(mover.tile))return false;assert(T.move(m,mover.id,best));mover.moved=false;mover.spent=false;}
 assert.equal(JSON.stringify(hpMP()),prior);return mover.tile===target;
}
const reports=[];for(let trial=0;trial<12;trial++){const seed=trial<6?trial:(trial-6)%3,style=trial<6?'Lv4 mixed':trial<9?'Lv5 primary':'Lv6 primary',lv=trial<6?4:trial<9?5:6,team=trial<6?[unit(1,3,'Red',4),unit(2,4,'Black',4),unit(3,6,'White',4)]:[unit(1,1,'Red',lv),unit(2,2,'Blue',lv),unit(3,3,'Yellow',lv)];if(trial>=3&&trial<6||trial>=9)team[0].fusionGrade=2;const j=J.start(0,17033+seed),r=makeRun(j,team),rounds=[];let ok=true;for(let i=0;i<4;i++){const o=J.current(j);r.map219=ctx.makeJourneyMap243(r);assert(T.valid(r.map219));const mpBefore=clean(r.journeyMP243),hpBefore=clean(r.hp);for(const u of T.live(r.map219,0)){assert.equal(u.active233.mp,mpBefore[u.rosterId]);assert.equal(u.hp,hpBefore[u.rosterId]);}
 const result=policy(r.map219);assert(result==='won'||result==='lost');ctx.syncJourneyParty243(r);rounds.push({area:i+1,result,turns:r.map219.turn,hp:clean(r.hp),mp:clean(r.journeyMP243)});assert(J.completeBattle(j,result==='won'));if(result==='lost'){ok=false;assert.equal(j.phase,'lost');assert.equal(j.pending.seals,0);break;}
 assert(reachExit(r.map219,r.map219.terrain243.exitTile),'actual surviving recruit can reach marked exit through legal T.move actions');assert(J.advanceMain(j));if(j.phase!=='done')for(const u of team){const k=u.rosterId;if(r.hp[k]>0){r.hp[k]=Math.min(1,r.hp[k]+.15);r.journeyMP243[k]=Math.min(K.mana(u).maxMP,r.journeyMP243[k]+1);}}r.party=r.party.filter(id=>r.hp[id]>0);
 }if(ok){assert.equal(j.phase,'done');const p={seals:0,shards:0,fragments:{},elements:{regular:{},greater:{}},weapons221:{}};assert(J.bank(p,j));const snapshot=clean(p);assert(!J.bank(p,j));assert.deepEqual(clean(p),snapshot);}reports.push({style,seed:17033+seed,grade:team[0].fusionGrade,won:ok,rounds});}
console.log('Sample legal-action low Journey:',JSON.stringify(reports.map(x=>({style:x.style,seed:x.seed,grade:x.grade,won:x.won,areas:x.rounds.map(y=>y.result+'@'+y.turns),final:x.rounds.at(-1)}))));assert(reports.some(x=>x.won),'at least one representative low-route policy run must clear');
