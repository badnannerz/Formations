const assert=require('node:assert/strict'),vm=require('vm'),{ctx}=require('../v01534/native-harness.cjs');
const run=s=>vm.runInContext(s,ctx);
let result=run(`(()=>{
const a=f171Unit(5,5,1,2),r=f171Unit(2,10),b=f171Unit(9,0),p={board:[a,r,b],gold:100,tier:6};
const reset=f121Merge(p,'party',0,1,'add','color'), shape=f121Merge(p,'party',0,1,'add','shape');
p.board=[reset,b];const bind=f121Merge(p,'party',0,1,'add','shape+color');
const triple=f110FusionCompatible([f171Unit(1,0),f171Unit(1,0),f171Unit(1,10)]);
return {a,reset,shape,bind,triple};
})()`);
assert.equal(result.reset.sh,result.a.sh);assert.equal(result.reset.lv,2);assert.equal(result.reset.co,10);assert.equal(result.shape,null);assert.equal(result.bind.sh,result.a.sh);assert.equal(result.bind.lv,2);assert.equal(result.bind.co,0);assert(result.triple);
const rolls=run(`(()=>{
const u=f171Unit(3,10),p={colorGroups1035:['primary','secondary','rainbow'],architect06:{chosen:'refraction'}};
return Array.from({length:100},(_,seed)=>{let g={seed,round:3,settings:{architects06:true}};return [fRainbowBattleUnit(g,p,u,0,0,null),fRainbowBattleUnit({...g,settings:{}},p,u,0,0,null),u.co];});
})()`);
assert.equal(new Set(rolls.map(x=>x[0].co)).size,6);assert.equal(new Set(rolls.map(x=>x[1].co)).size,3);assert(rolls.every(x=>x[0].rainbowRefraction&&[0,1,2,3,4,5].includes(x[0].co)&&[0,1,3].includes(x[1].co)&&x[2]===10));
const C=ctx.FormationsKingdomsCombat,pad=a=>[...a,...Array(10-a.length).fill(null)],unit=(shape,color)=>({shape,color,count:1,fusionGrade:1});
const a=pad([unit(1,'Rainbow'),unit(2,'Blue'),unit(3,'Yellow')]),b=pad([unit(1,'Red'),unit(2,'Blue'),unit(3,'Yellow')]);
function opening(seed){const s=C.create(a,b,seed,{playerFirst:true,openingSide:0,expeditionParty:true,expeditionPartySize:3,expeditionEnemyFormation:true,expeditionFusion:true,expeditionArcaneKeys:[]});try{return s.step().frames[0].b[0][0]}finally{s.close()}}
let u=opening(1234);assert([0,1,3].includes(u.co));assert.equal(u.rainbowPrimary,u.co);assert.equal(opening(1234).co,u.co);assert.equal(a[0].color,'Rainbow');
console.log('PASS native Rainbow color-only reset/bind, wildcard evolution retained, deterministic primary and Refraction palette, actual battle frame and persistent identity');
const ratio=run(`(()=>{const a=f171Unit(3,10),b=f171Unit(2,0),p={board:[a],tier:6,colorGroups1035:['primary','rainbow'],architect06:{chosen:'refraction'}};const make=p=>({p:[p,{board:[b],tier:6}],seed:123,round:1,settings:{architects06:true,shapes:3}});const u=f77Fight(make(p)).frames[0].b[0][0],v=f77Fight(make({...p,board:[{...a,co:u.co}],architect06:{}})).frames[0].b[0][0];return u.a/v.a;})()`);
assert(Math.abs(ratio-1.15)<1e-9);console.log('PASS actual Arena Refraction +15% attack');
