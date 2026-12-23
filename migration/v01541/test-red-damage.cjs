const assert=require('node:assert/strict'),vm=require('vm'),{ctx}=require('../v01534/native-harness.cjs');
const run=s=>vm.runInContext(s,ctx),near=(a,b,tol=1e-7)=>assert(Math.abs(a-b)<=tol,a+' != '+b);
const check=run(`(()=>{const rows=[];for(let co=0;co<F77_CO.length;co++)for(let s=1;s<=10;s++)for(let lv=1;lv<=3;lv++)for(const mode of [{},{speedMode:true},{kingdomCount:1},{kingdomCount:1,expeditionFusion:true}]){const u={...f171Unit(s,co,1,lv),...mode};const old=redOutgoing1541;let now=expeditionArenaColorDamage16(u,'direct'),splash=expeditionArenaColorDamage16(u,'splash'),base,bs;try{redOutgoing1541=()=>1;base=expeditionArenaColorDamage16(u,'direct');bs=expeditionArenaColorDamage16(u,'splash');}finally{redOutgoing1541=old}rows.push([co,now/base,splash/bs,expeditionArenaColorDamage16(u,'retaliation')]);}return rows})()`);
for(const [color,d,s,ret] of check){near(d,color===0?.94:1);near(s,color===0?.94:1);near(ret,1);}
const C=ctx.FormationsKingdomsCombat,pad=a=>[...a,...Array(10-a.length).fill(null)],u=(shape,color,grade=1)=>({shape,color,count:1,fusionGrade:grade});
function battle(exp,grade,shape,color,old,team=false){
 const previous=ctx.redOutgoing1541,army=pad(team?[u(3,'Yellow',grade),u(1,color,grade),u(3,'Yellow',grade)]:[u(shape,color,grade)]),enemy=pad([u(1,'Blue',grade),u(1,'Blue',grade),u(1,'Blue',grade)]);
 const actor=team?9900001:9900000;let actual=[];
 const damageBefore=ctx.f97Damage;
 try{if(old)ctx.redOutgoing1541=()=>1;ctx.f97Damage=function(a,b,raw,kind,q){let r=damageBefore(a,b,raw,kind,q);if(a.id===actor&&a.f148ActionID===1)actual.push({amount:r.amount,kind,max:b.max});return r;};
 const session=C.create(army,enemy,321,{playerFirst:true,openingSide:0,expeditionParty:exp,expeditionPartySize:3,expeditionEnemyFormation:exp,expeditionFusion:true,expeditionArcaneKeys:[]});
 try{let p=session.step();p=session.step();const f=p.frames.find(f=>f.event?.kind==='attack'&&f.event.from===actor);assert(f,'first actor attack missing');return {actual,event:f.event};}finally{session.close();}
 }finally{ctx.redOutgoing1541=previous;ctx.f97Damage=damageBefore;}
}
for(const exp of [false,true])for(const grade of [1,2,3])for(const color of ['Red','Blue','Yellow','Vermillion','Orange','Magenta'])for(const shape of [1,3,7,9]){
 const a=battle(exp,grade,shape,color,false),b=battle(exp,grade,shape,color,true);assert(a.actual.length&&b.actual.length);
 // The first direct attempt is against the same untouched target. Armor absorbs
 // damage, so compare the Normal, non-shielded target exactly; evolved shields may clamp.
 if(grade===1)near(a.actual[0].amount,b.actual[0].amount*(color==='Red'?.94:1));
 if(color!=='Red')near(a.actual[0].amount,b.actual[0].amount);
}
for(const team of [false,true]){const a=battle(true,1,1,'Red',false,team),b=battle(true,1,1,'Red',true,team);near(a.actual[0].amount,b.actual[0].amount*.94);console.log((team?'313 supported':'Solo')+' Red Circle vs Normal Blue Circle opening: '+(100*b.actual[0].amount/b.actual[0].max).toFixed(1)+'% → '+(100*a.actual[0].amount/a.actual[0].max).toFixed(1)+'% HP');}
const metrics=run(`(()=>{const u=f171Unit(1,0,1,1),old=redOutgoing1541;const a=f172Metrics([u]).attack;try{redOutgoing1541=()=>1;return [a,f172Metrics([u]).attack];}finally{redOutgoing1541=old}})()`);near(metrics[0],metrics[1]*.94);
console.log('PASS all color/shape/tier/mode modifier isolation, actual Kingdoms and Expeditions damage, and Red power estimation.');
const arena=run(`(()=>{const out=[];for(const speedMode of [false,true])for(const co of [0,1,3,17]){for(const old of [false,true]){const source={...f171Unit(1,co,1,1),speedMode},target={...f171Unit(1,1,1,1),speedMode},p=redOutgoing1541,damage=f97Damage;let first;try{if(old)redOutgoing1541=()=>1;f97Damage=function(u,v,x,k,q){const r=damage(u,v,x,k,q);if(first===undefined&&u.id===source.id&&k==='direct')first=r.amount;return r;};f77Fight({p:[{board:[source]},{board:[target]}],seed:50,round:1,settings:{shapes:3}});out.push({co,speedMode,old,first});}finally{redOutgoing1541=p;f97Damage=damage;}}}return out;})()`);
for(let i=0;i<arena.length;i+=2){const a=arena[i],b=arena[i+1];assert(a.first>0&&b.first>0);near(a.first,b.first*(a.co===0?.94:1));}
console.log('PASS actual Arena and legacy Speed combat first hit.');
