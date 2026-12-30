const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const web=process.argv[2]||'web',external=process.argv[3],oldDir=process.argv[4];
function load(replacement){
 const ctx={window:{}};vm.createContext(ctx);
 for(const f of ['bounty-flips.js','bounty-classes.js','bounty-ranks.js','bounty-maps.js','bounty-journey-maps.js','bounty-tactics.js','bounty-journeys.js']){
  const source=replacement&&['bounty-ranks.js','bounty-journeys.js'].includes(f)?path.join(replacement,f):path.join(web,'js',f);
  vm.runInContext(fs.readFileSync(source,'utf8'),ctx);
 }
 const f=fs.readFileSync(path.join(web,'js/expeditions-world.js'),'utf8').split('\n').find(x=>x.startsWith('window.FormationsExpeditionFragments='));
 assert(f);vm.runInContext(f,ctx);return ctx.window;
}
const cur=load(external),R=cur.FormationsBountyRanks241,J=cur.FormationsBountyJourneys243,K=cur.FormationsBountyClasses222,T=cur.FormationsBountyTactics219;
const old=oldDir?load(oldDir):null;
const sha=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex'),clean=x=>JSON.parse(JSON.stringify(x));
const levels=[[1,1,2],[4,5,6],[6,7,8],[8,9,10],[10,11,12],[13,15,17]];
assert.deepEqual(clean(R.profiles278.map(p=>p.levels)),levels);
let ordinary=0,journeys=0,cave=0;const prior=[];
const unit=(shape,color,grade,flipped229)=>({shape,color,fusionGrade:grade,kingdomHP:1,flipped229});
function expectedGrowth(seed,u,stage,choice,i){
 const id=(11+i+Math.imul(stage+1,101)+Math.imul(choice+1,1009))>>>0,growth={};
 for(let lv=2;lv<=u.level233;lv++){const g=K.growth(seed,id,lv,u.shape,'balanced',!!u.flipped229);for(const [k,v] of Object.entries(g))growth[k]=(growth[k]||0)+v;}
 assert.deepEqual(clean(u.growth222),growth);
}
for(let rank=0;rank<6;rank++)for(let seed=0;seed<10;seed++)for(let stage=0;stage<3;stage++)for(let choice=0;choice<2;choice++){
 const inputs=[unit(1,'Red',1,false),unit(6,'White',2,true),unit(10,'Blue',3,false)];
 for(const [i,u] of inputs.entries()){
  for(const curve of [false,true]){
   const v=R.enemy(seed,rank,stage,choice,i,u,curve);if(old)assert.deepEqual(clean(v),clean(old.FormationsBountyRanks241.enemy(seed,rank,stage,choice,i,u,curve)));prior.push(v);
  }
  const got=R.enemy(seed,rank,stage,choice,i,u,278);
  assert.equal(got.level233,Math.min(levels[rank][2],levels[rank][stage]+(choice===1&&stage<2?1:0)));
  assert.equal(got.advanced274===true,got.level233>10);
  expectedGrowth(seed,got,stage,choice,i);ordinary++;
 }
}
for(let rank=0;rank<5;rank++)for(let seed=0;seed<16;seed++)for(const curve of [false,true,278]){
 const j=J.start(rank,seed,true,true,true,curve);
 assert(J.valid(j));
 if(curve===278){assert(j.rankCurve278===true&&!Object.hasOwn(j,'rankCurve270'));assert(!J.valid({...j,rankCurve270:true}));assert(!J.valid({...j,rankCurve278:false}));}
 else {if(old)assert.deepEqual(clean(j),clean(old.FormationsBountyJourneys243.start(rank,seed,true,true,true,curve)));prior.push(j);}
 for(let area=0;area<4;area++)for(const scene of area<2?['main','cave']:['main']){
  const o=J.encounter(j,area,scene);assert(o);assert.deepEqual(clean(o),clean(J.encounter(j,area,scene)));
  if(curve!==278){if(old)assert.deepEqual(clean(o),clean(old.FormationsBountyJourneys243.encounter(j,area,scene)));prior.push(o);continue;}
  const rank2=area<2&&!(scene==='cave'&&area===1)?rank:rank+1;
  const stage=scene==='cave'?(area===0?1:0):[0,2,0,1][area];
  for(const [i,u] of o.team.entries()){
   assert.equal(u.level233,levels[rank2][stage]);assert.equal(u.advanced274===true,u.level233>10);expectedGrowth(o.seed,u,o.stage,o.choice,i);
  }
  if(scene==='cave'){assert(o.keeper&&o.team[o.keeper.slot].alpha244===o.keeper.key);assert(o.team[o.keeper.slot].flipped229===false);cave++;}
  const previous=J.encounter({...j,rankCurve278:undefined,rankCurve270:true},area,scene);
  for(const key of ['reward','weapon','element','shards','fragment','fragmentCount','keeper'])assert.deepEqual(clean([o[key]]),clean([previous[key]]));
  journeys++;
 }
 for(let area=0;area<4;area++){
  assert(J.completeBattle(j,true));if(area<2){assert(J.enterCave(j));assert(J.completeBattle(j,true));assert(J.leaveCave(j));}
  if(J.forkAvailable(j,area)){assert(J.enterSide(j));assert(J.claimSide(j));assert(J.leaveSide(j));}
  assert(J.advanceMain(j));assert(J.valid(j));
 }
 assert(j.phase==='done'&&J.valid(j));
}
assert.equal(sha(prior),'5e3d67e08127168cf79bcf1898395aa8059b83ebfbff0b9d5212ea861924f0e4','committed .277 false/true curve frozen snapshots');
console.log('PASS',ordinary,'new deterministic rank enemies,',journeys,'new Journey encounters,',cave,'actual alpha keepers, 240 complete staged Journey ledger replays; exact prior snapshots and XP-independent loot preserved.');
