const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const web=process.argv[2]||'web',ctx={window:{}};vm.createContext(ctx);
for(const f of ['bounty-flips.js','bounty-classes.js','bounty-ranks.js','bounty-maps.js','bounty-journey-maps.js','bounty-tactics.js','bounty-journeys.js'])vm.runInContext(fs.readFileSync(path.join(web,'js',f),'utf8'),ctx);
const frag=fs.readFileSync(path.join(web,'js/expeditions-world.js'),'utf8').split('\n').find(x=>x.startsWith('window.FormationsExpeditionFragments='));assert(frag);vm.runInContext(frag,ctx);
const J=ctx.window.FormationsBountyJourneys243, JM=ctx.window.FormationsBountyJourneyMaps243,F=ctx.window.FormationsExpeditionFragments,clone=x=>JSON.parse(JSON.stringify(x));
const purse=()=>({seals:0,shards:0,fragments:{},elements:{regular:{},greater:{}},weapons221:{}});
let builds=0,claimed=0,skipped=0,unavailable=0,losses=0;
for(let rank=0;rank<5;rank++)for(let seed=0;seed<30;seed++){
 const legacy=J.start(rank,seed,true);assert(!Object.hasOwn(legacy,'branch249'));assert(!Object.hasOwn(legacy,'sides249'));assert(J.valid(legacy));assert(!J.enterSide(legacy));assert(!J.forkAvailable(legacy));
 const j=J.start(rank,seed,true,true);assert(J.valid(j));assert.equal(j.branch249,true);assert(j.sides249.filter(s=>s==='pending').length<=2);
 const before=clone(j);assert(!J.claimSide(j));assert(!J.enterSide(j));assert.deepEqual(clone(j),before);
 for(let area=0;area<4;area++){
  assert(J.completeBattle(j,true));assert(J.valid(j));const parent=clone(J.current(j));assert(!J.claimSide(j));
  const expected=area<3&&JM.hasFork(seed,rank,area);assert.equal(J.forkAvailable(j),!!expected);
  if(expected){
   assert(J.enterSide(j));assert(J.valid(j));assert(j.cleared&&j.phase==='side');const side=clone(J.current(j));assert.equal(side.side249,true);assert.equal(side.scene,'side');assert.equal(side.team.length,0);assert.equal(side.stage,parent.stage);assert.equal(side.rank,parent.rank);assert.equal(side.choice,parent.choice);assert(F.colors.includes(side.fragment));assert.equal(side.reward,2+parent.rank);assert.equal(side.shards,1);assert(side.fragmentCount===1||side.fragmentCount===2);
   assert(!J.completeBattle(j,true));assert(!J.completeBattle(j,false));assert(!J.advanceMain(j));assert(!J.enterSide(j));assert(!J.enterCave(j));assert(!J.bank(purse(),j));
   const saved=clone(j);assert(J.leaveSide(j));assert(J.valid(j));assert.equal(j.sides249[area],'visited');assert.deepEqual(clone(j.pending),saved.pending);const firstVisit=clone(j);for(let revisit=0;revisit<3;revisit++){assert(J.enterSide(j));assert(J.valid(j));assert.deepEqual(clone(J.current(j)),side);assert(J.leaveSide(j));assert(J.valid(j));assert.deepEqual(clone(j),firstVisit);}assert(J.enterSide(j));assert(J.valid(j));if((seed+area)%2){assert(J.claimSide(j));assert(J.valid(j));const post=clone(j);assert.equal(post.pending.seals,saved.pending.seals+side.reward);assert.equal(post.pending.shards,saved.pending.shards+1);assert.equal(post.pending.fragments[side.fragment],(saved.pending.fragments[side.fragment]||0)+side.fragmentCount);assert.deepEqual(post.pending.elements,saved.pending.elements);assert.deepEqual(post.pending.weapons,saved.pending.weapons);assert(!J.claimSide(j));assert.deepEqual(clone(j),post);const tamper=clone(j);tamper.pending.seals++;assert(!J.valid(tamper));const fake=clone(j);fake.events.push({kind:'side-claim'});assert(!J.valid(fake));assert(J.valid(clone(j)));claimed++;}else skipped++;
   const loot=clone(j.pending);assert(J.leaveSide(j));assert(J.valid(j));assert.deepEqual(clone(J.current(j)),parent);assert.deepEqual(clone(j.pending),loot);assert(!J.leaveSide(j));assert(!J.claimSide(j));if((seed+area)%2){assert(!J.enterSide(j));assert.equal(j.sides249[area],'collected');}else{assert.equal(j.sides249[area],'visited');assert(J.enterSide(j));assert(J.leaveSide(j));}
  }else{assert(!J.enterSide(j));unavailable++;}
  if(area===1){assert(J.enterCave(j));assert(J.completeBattle(j,true));assert(J.leaveCave(j));}
  assert(J.advanceMain(j));assert(J.valid(j));if(expected&&(seed+area)%2===0)assert.equal(j.sides249[area],'skipped');
 }
 assert.equal(j.phase,'done');assert(j.events.length<=22);const p=purse();assert(J.bank(p,j));const banked=clone(p);assert(!J.bank(p,j));assert.deepEqual(p,banked);builds++;
 const lose=J.start(rank,seed,true,true);for(let area=0;area<3;area++){assert(J.completeBattle(lose,true));if(J.forkAvailable(lose)){assert(J.enterSide(lose));assert(J.claimSide(lose));assert(J.leaveSide(lose));assert(J.advanceMain(lose));assert(J.completeBattle(lose,false));assert(J.valid(lose));assert.equal(lose.pending.seals,0);assert.equal(lose.pending.shards,0);assert(!J.bank(purse(),lose));losses++;break;}assert(J.advanceMain(lose));}
 const ignore=J.start(rank,seed,true,true);for(let area=0;area<3;area++){assert(J.completeBattle(ignore,true));assert(J.advanceMain(ignore));if(JM.hasFork(seed,rank,area))assert.equal(ignore.sides249[area],'skipped');assert(J.valid(ignore));}
}
assert(claimed>0&&skipped>0&&unavailable>0&&losses>0);console.log('PASS side states, old saves, cave coexistence, deterministic spoils, replay/tamper/skip/no duplicate/final bank/loss:',{routes:builds,claimed,skipped,unavailable,losses});
