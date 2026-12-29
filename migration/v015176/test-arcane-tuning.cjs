const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const result=vm.runInContext(`(()=>{
const mk=(s,c,l,t)=>({...f171Unit(s,c,1,l),...(t?{tauntShield:t}:{})}),rows=[],pen=[],charged=[];
for(const arena of [false,true])for(const ghost of [false,true]){const u={signatureArena174:arena,ghost175:ghost},on=arena||ghost;if(f176SunderInitial(u,{key:'sunderingbarrage'})!==(on?.20:.30)||f176SunderInitial(u,{key:'sunderingblade'})!==.30||f176SunderRamp(u)!==(on?.08:.12)||f176FuryFollow(u)!==(on?.09:.12)||f176FuryCharge(u,{key:'infernoengine'})!==(on?.16:.20)||f176FuryCharge(u,{key:'furyengine'})!==.20)throw Error('Wrong scope or coefficient');}
const pBefore=p242Pen; p242Pen=function(u,t){const value=pBefore(u,t);if(u.signatureArena174&&(u.hf92Pen||u.hf93Pen)){const g=p261Own(u,'sunderingblade');if(g?.key==='sunderingbarrage')pen.push({v:value,base:u.hf92Pen||0,ramp:u.hf93Pen||0,rate:p261Rate(g)});}return value;};
let parent=0;const strike=p264Strike; p264Strike=function(u,v,damage,...rest){const prev=parent;parent=damage;try{return strike(u,v,damage,...rest);}finally{parent=prev;}};
const extraBefore=hf93Extra;hf93Extra=function(u,x,raw,kind,hit,extra,labels,g){if(['infernoengine','ruptureengine'].includes(g?.key)&&parent>0&&u.hf93FuryHit){const denom=parent*p261Rate(g)*u.hf93FuryHit;if(denom>0)charged.push({key:g.key,ratio:raw/denom,arena:u.signatureArena174});}return extraBefore(u,x,raw,kind,hit,extra,labels,g);};
for(const [key,shapes,color] of [['sunderingbarrage',[2,5,4],5],['infernoengine',[1,3,4],5],['ruptureengine',[1,3,4],4]])for(const side of [0,1]){
 const a=[mk(shapes[0],7,2),mk(shapes[1],color,3),mk(shapes[2],6,2)],b=[mk(4,7,3,true),mk(6,0,3),mk(8,1,3)];let found=0;
 for(const seed of [123,11,72,2026,1777]){const f=f172Fight(side?b:a,side?a:b,seed);found+=f.frames.filter(x=>x.event?.name?.includes(key==='sunderingbarrage'?'SUNDERING':key==='infernoengine'?'INFERNO ENGINE':'RUPTURE ENGINE')).length;}
 rows.push({key,side,found});}
 p242Pen=pBefore;p264Strike=strike;hf93Extra=extraBefore;
 if(!pen.length||pen.some(x=>x.v>.85000001||Math.abs(x.base-x.rate*.20)>1e-8||x.ramp>x.rate*.32+1e-8))throw Error('Sundering native values '+JSON.stringify(pen.slice(0,5)));
 if(!pen.some(x=>x.ramp>0))throw Error('No ramp observed');
 if(!charged.length||charged.some(x=>x.arena&&!(Math.abs(x.ratio-.09)<1e-8||Math.abs(x.ratio-.045)<1e-8)))throw Error('Wrong charged followups '+JSON.stringify(charged));
 if(!charged.some(x=>x.key==='infernoengine')||!charged.some(x=>x.key==='ruptureengine'))throw Error('No charged followups '+JSON.stringify(charged));
 return {rows,penTraces:pen.length,chargedTraces:charged.length,firstPen:pen.slice(0,6),charged:charged.slice(0,8)};
})()`,ctx);
console.log('PASS exact native target coefficients and Adventure/lesser isolation',result);
