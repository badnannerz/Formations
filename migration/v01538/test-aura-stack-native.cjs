const assert=require('node:assert/strict'),vm=require('vm'),{ctx}=require('../v01534/native-harness.cjs');
const run=s=>vm.runInContext(s,ctx),near=(a,b)=>assert(Math.abs(a-b)<1e-9,a+' != '+b);
const result=run(`(()=>{
const team=(shapes,lv=1,exp=false)=>shapes.map((shape,i)=>({...f171Unit(shape,0,1,lv),...(exp?{expeditionParty:true,expeditionPartySize:shapes.length}:{}),order:i*100,h:100}));
const reverse=team([3,2,1],1,true);hfAssignFormation(reverse,3,{groups:[]});
const rr=reverse.map(u=>({damage:p241Damage(u,reverse),defense:f130DefenseInfo(u,reverse),info:hfVisualInfo(u)}));
reverse[0].h=0;const lostTriangle=p241Damage(reverse[2],reverse);reverse[1].h=0;const lostMoon=f130DefenseInfo(reverse[2],reverse);
const ascending=team([1,2,3],1,true);hfAssignFormation(ascending,3,{groups:[]});
const aa=ascending.map(u=>p241Damage(u,ascending));
const pair=(shape)=>team([shape,1,shape]);const moons=pair(2),triangles=pair(3),hex=pair(6),pent=pair(5),guard=pair(8);
const bothMoon=f130DefenseInfo(moons[1],moons).moon, bothTriangle=p241Damage(triangles[1],triangles), bothHex=p241Vamp(hex[1],hex), bothPent=p241Extra(pent[1],pent,1).allyHits, bothGuardian=f130TransferPlans(guard[1],guard,100).map(x=>x.amount);
const speed=pair(2).map(u=>({...u,speedMode:true}));const speedMoon=f130DefenseInfo(speed[1],speed).moon;
moons[0].h=0;const deadMoon=f130DefenseInfo(moons[1],moons).moon;
const high=team([2,2,2,2,2],3,true);hfAssignFormation(high,5,{groups:[]});const cap=f130DefenseInfo(high[2],high).moon;
return {rr,aa,lostTriangle,lostMoon,bothMoon,bothTriangle,bothHex,bothPent,bothGuardian,speedMoon,deadMoon,cap};
})()`);
near(result.rr[0].damage,.212);near(result.rr[1].damage,.104);near(result.rr[2].damage,.1);near(result.rr[0].defense.moon,.092);near(result.rr[1].defense.moon,.024);near(result.rr[2].defense.moon,.08);near(result.rr[2].defense.ownMoon,.024);assert.equal(result.rr[2].info.donors.length,2);
near(result.lostTriangle,0);near(result.lostMoon.moon,0);near(result.lostMoon.ownMoon,0);
near(result.aa[0],.124);near(result.aa[1],.164);near(result.aa[2],.236);
near(result.bothMoon,.16);near(result.bothTriangle,.16);near(result.bothHex,.20);near(result.bothPent,2);assert.equal(result.bothGuardian.length,2);result.bothGuardian.forEach(x=>near(x,15));near(result.speedMoon,.16);near(result.deadMoon,.08);near(result.cap,.50);
const C=ctx.FormationsKingdomsCombat,u=(shape,color)=>({shape,color,count:1,fusionGrade:1}),pad=a=>[...a,...Array(10-a.length).fill(null)];
const enemy=pad([u(2,'Red'),u(3,'Red'),u(4,'Red')]);
function actual(army){const session=C.create(pad(army),enemy,933,{playerFirst:true,openingSide:0,expeditionParty:true,expeditionPartySize:3,expeditionEnemyFormation:true,expeditionFusion:true,expeditionArcaneKeys:[]});try{return session.step().frames;}finally{session.close();}}
const frames=actual([u(3,'Red'),u(2,'Yellow'),u(1,'Blue')]);near(frames[0].b[0][0].defense130.moon,.092);
const protection=actual([u(2,'Red'),u(1,'Yellow'),u(2,'Blue')]);near(protection[0].b[0][1].defense130.moon,.16);
const pure=run(`(()=>{const p=[f171Unit(3,0),f171Unit(2,1),f171Unit(1,3)],q=[f171Unit(1,0),f171Unit(2,1),f171Unit(3,3)];return f77Fight({p:[{board:p},{board:q}],seed:933,round:1,settings:{shapes:3}}).frames[0].b[0][0].defense130.moon;})()`);near(pure,.092);
console.log('PASS additive Moon, Triangle, Hexagon, Pentagon and Guardian auras, living donor cutoff, proportional cap, Speed adjacency, reverse/ascending ladder projections, actual Arena and Expedition battle frames');
const stackedHit=run(`(()=>{const p=[f171Unit(8,0),f171Unit(1,0),f171Unit(8,0)],q=[f171Unit(3,0),f171Unit(2,0),f171Unit(1,0)];p[1].tauntShield=true;const r=f77Fight({p:[{board:p},{board:q}],seed:933,round:1,settings:{shapes:3}});return r.frames.flatMap(f=>{const a=f.event?.shapeFX?.filter(x=>x.kind==='guardian130'&&x.from===p[1].id)||[];return a.length===2?[a]:[];})[0];})()`);
assert(stackedHit&&stackedHit[0].to!==stackedHit[1].to);near(stackedHit[0].damage,stackedHit[1].damage);
const kingdom=C.create(pad([u(2,'Red'),u(1,'Yellow'),u(2,'Blue')]),enemy,933,{playerFirst:true,openingSide:0});try{near(kingdom.step().frames[0].b[0][1].defense130.moon,.16)}finally{kingdom.close();}
const alt=run(`(()=>{const p=[f171Unit(1,0),f171Unit(2,1),f171Unit(1,3)],q=[f171Unit(1,0),f171Unit(2,1),f171Unit(3,3)];return f77Fight({p:[{board:p},{board:q}],seed:933,round:1,settings:{shapes:3}}).frames[0].b[0][0].defense130.moon;})()`);near(alt,.128);
console.log('PASS actual dual Guardian redirection, Kingdoms battle frames and 1–2–1 Moon amplification.');
const speedActual=run(`(()=>{const p=[f171Unit(2,0),f171Unit(1,1),f171Unit(2,3)].map(u=>({...u,speedMode:true})),q=[f171Unit(1,0),f171Unit(2,1),f171Unit(3,3)].map(u=>({...u,speedMode:true}));return f77Fight({p:[{board:p},{board:q}],seed:933,round:1,settings:{shapes:3}}).frames[0].b[0][1].defense130.moon;})()`);near(speedActual,.16);
console.log('PASS actual Speed fight combines both immediate Moon auras without expanding coverage.');
