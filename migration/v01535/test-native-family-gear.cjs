const assert=require('node:assert/strict'),{ctx}=require('../v01534/native-harness.cjs'),C=ctx.FormationsKingdomsCombat,G=ctx.FormationsExpeditionGear;
const u=(shape,color)=>({shape,color,count:1,fusionGrade:1}),pad=a=>[...a,...Array(10-a.length).fill(null)],enemy=pad([u(1,'Red'),u(2,'Blue'),u(3,'Yellow')]);
function opening(army,gear,seed=35){const s=C.create(army,enemy,seed,{playerFirst:true,openingSide:0,expeditionParty:true,expeditionPartySize:3,expeditionEnemyFormation:true,expeditionFusion:true,expeditionArcaneKeys:[],expeditionGearBySlot:G.affinity(gear,army,3,[],[],{},seed)});try{return s.step().frames[0].b[0].map(u=>({attack:u.a,hp:u.max}));}finally{s.close();}}
const seed=8678,f=G.variant('kindredblade',seed).family,corners=G.variant('etchedplate',seed).corners;
const a=pad([u(corners[0],G.families[f][0]),u(corners[1],G.families[f].at(-1)),u(corners[0]===1?2:1,'Rainbow')]);
const base=opening(a,{},seed),gear=opening(a,{weapon:'kindredblade',armor:'etchedplate'},seed);
assert(gear[0].attack>base[0].attack&&gear[1].attack>base[1].attack);
assert(gear[0].hp>base[0].hp&&gear[1].hp>base[1].hp);
assert.equal(gear[2].attack,base[2].attack);assert.equal(gear[2].hp,base[2].hp);
const chromatic=pad([u(7,'Amber'),u(3,'Chartreuse'),u(10,'Indigo')]),plain=opening(chromatic,{},seed),yellow=opening(chromatic,{weapon:'sunlance'},seed);
assert(yellow[0].attack>plain[0].attack&&yellow[1].attack>plain[1].attack);assert.equal(yellow[2].attack,plain[2].attack);
console.log('PASS actual native battle opening: seeded family and corner rolls affect only matching recruits; both Yellow-family tertiaries receive the Sun Lance benefit.');
