const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const r=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const R=FormationsRoundRobin181,plans=[
 R.plan({factors:['shape'],outer:2}),R.plan({factors:['shape'],outer:3,size:5,grade:2}),
 R.plan({factors:['color']}),R.plan({factors:['formation'],patterns:'ladder'}),R.plan({factors:['arcane']}),
 R.plan({factors:['shape','color','formation'],grade:3,size:5}),
 R.plan({factors:['arcane','shape','color'],shapes:'1,2,3,4,5,6,7,8,9,10'})];
 const save=JSON.stringify(FormationsCareer41.snapshot()),p=plans[0],first=R.duel(p.teams[0],p.teams[1],4081,false),again=R.duel(p.teams[0],p.teams[1],4081,false);
 const tune={hp:1.2,damage:.8,special:1.1,shapePower:1.25,formationPower:1.5};
 const b=[f171Unit(2,0,1,2),f171Unit(4,0,1,2),f171Unit(2,0,1,2)].map((u,i)=>({...u,id:100+i,h:100,max:100,order:i*100,rr181Tuned:true,arcaneDisabled110:true}));
 hfAssignFormation(b,3,hfLadderOpening(b,3,hfGo4Opening(b,3,f77Combos(b,false,true))));const u=b[1],plain={...u,rr181Tuned:false},read=()=>({stat:f117Stats(u,1),shape:hfGo3Tier(u,[.15,.22,.30]),amp:hfGo4Scale(u),other:f117Stats(plain,1),special:p256Personal({...u,co:7},P256_COUNTER,p256Black)}),before=read(),after=R.withTuning(tune,read),restored=read();
 let games=[];for(const plan of plans){if(plan.teams.length>=2){const r=R.empty(plan);for(const swap of [false,true])R.add(r,0,1,R.duel(plan.teams[0],plan.teams[1],4081,swap),swap);games.push(r.done);}}
 return {plans:plans.map(p=>({teams:p.teams.map(t=>({shapes:t.shapes,colors:t.colors,grade:t.board.map(u=>u.lv),disabled:t.board.every(x=>x.arcaneDisabled110),recipe:t.recipe})),investment:p.investment,bouts:p.bouts})),first,again,games,before,after,restored,save:save===JSON.stringify(FormationsCareer41.snapshot())};
})())`,ctx));
assert.equal(r.plans[0].teams.length,10);assert.deepEqual(r.plans[0].teams.map(t=>t.shapes[1]),[1,2,3,4,5,6,7,8,9,10]);assert(r.plans[0].teams.every(t=>t.shapes[0]===2&&t.shapes[2]===2&&t.colors.every(c=>c===0)&&t.disabled));
assert(r.plans[1].teams.every(t=>t.shapes.length===5&&t.grade.every(x=>x===2)));assert.equal(r.plans[2].teams.length,3);assert.deepEqual(r.plans[3].teams[0].shapes,[4,5,6]);assert.deepEqual(r.plans[3].teams[1].shapes,[6,5,4]);assert(r.plans[4].teams.length>=2&&r.plans[4].teams[0].recipe===r.plans[4].teams[1].recipe&&r.plans[4].teams[1].disabled);assert(r.plans[5].teams.length<=18&&r.plans[5].investment===45);assert.equal(r.first,r.again);assert(r.games.every(x=>x===2));assert(r.save);const near=(a,b)=>assert(Math.abs(a-b)<1e-9,JSON.stringify({a,b}));near(r.after.stat.a,r.before.stat.a*.8);near(r.after.stat.h,r.before.stat.h*1.2);near(r.after.amp,1+(r.before.amp-1)*1.5);near(r.after.shape,.22*r.after.amp*1.25);near(r.after.special,r.before.special*1.1);assert.deepEqual(r.after.other,r.before.other);assert.deepEqual(r.restored,r.before);console.log('PASS 7 guided factor configurations, fair investment, native mirrored fights, deterministic results, scoped numerical sliders and restoration, career unchanged.');
