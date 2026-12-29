const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const result=vm.runInContext(`(()=>{
const mk=(s,c,l,t)=>({...f171Unit(s,c,1,l),...(t?{tauntShield:t}:{})}),rows=[],traces=[];
for(const grade of [1,2,3])for(const color of [0,1,2,3,4,5])for(const shape of [1,3,5,7,9,10]){const u=mk(shape,color,grade),circle=mk(1,color,grade),native=p241Corner(u)===5&&p245Native(u)?1+2*p241Tier(u,P255_RATE):1,actual=f104Rate(u)*f175GhostDamageRate(u,.5)*native,expected=.5*f104Rate(circle);if(Math.abs(actual-expected)>1e-9)throw Error('Unequal flat base '+JSON.stringify({grade,color,shape,actual,expected}));}
const base=f97Damage;f97Damage=function(u,v,raw,kind,q){if(u.ghost175&&kind==='direct')traces.push({id:u.id,shape:p241Corner(u),raw,q,execute:f131ExecuteRate(u,v),targetFraction:v.h/v.max,empower:f132Empower(u,u.f148Team),arcs:u.p261Arcs?.map(a=>a.key),virtual:u.f148Team.includes(u),brown:u.brownAtk});return base(u,v,raw,kind,q);};
for(const n of [3,5])for(const grade of [2,3])for(const side of [0,1]){
 let a=[mk(2,6,grade),mk(5,5,3,true),mk(4,7,2)],b=[mk(1,0,3),mk(3,0,3),mk(8,7,3)];if(n===5){a.push(mk(6,1,1),mk(9,2,1));b.push(mk(8,1,3),mk(9,2,3));}
 const f=f172Fight(side?b:a,side?a:b,123),r=f.frames.filter(x=>x.event?.ghost175),id=9000000+side*100;
 const own=r.filter(x=>x.event.side===side);if(!own.length)throw Error('No echo '+[n,grade,side]);const queued=f.frames.findIndex(x=>x.event?.name?.includes('FINAL ECHO SUMMONED')),first=f.frames.indexOf(own[0]);if(queued<0||first<=queued)throw Error('Echo queued incorrectly');
 if(f.frames[0].b[side].find(x=>x.id===id)?.ghostReady175!==(grade===2?.5:1)||f.frames[0].b[side].find(x=>x.id===id)?.reviveReady)throw Error('Ready wrong');
 if(own.some(x=>!x.b[side].length||x.b.flat().some(u=>u.id===x.event.from)||x.event.counter!==0||!(x.event.ghost175.actionRate>0)))throw Error('Ghost visible/live or damage-rate mismatch');
 for(const g of new Set(own.map(x=>x.event.ghost175.source))){if(own.filter(x=>x.event.ghost175.source===g&&x.event.strikeIndex===0).length!==1)throw Error('Repeated Echo');}
 if(JSON.stringify(f)!==JSON.stringify(f172Fight(side?b:a,side?a:b,123)))throw Error('Replay nondeterministic');
 const echoSource=own[0].event.ghost175.source;if(f.frames.slice(first).some(x=>x.b[side].some(u=>u.id===echoSource&&u.ghostReady175)))throw Error('Echo ready after use');
 rows.push({n,grade,side,hits:own.length,shape:F83_CORNERS[own[0].event.sh],arc:traces.some(t=>t.arcs?.length)});
}
const circles=[];for(const seed of [11,22,123,55,1234]){const a=[mk(6,6,2),mk(1,3,2,true),mk(3,0,2)],b=[mk(3,0,3),mk(4,5,3),mk(8,7,3)],f=f172Fight(a,b,seed),r=f.frames.filter(x=>x.event?.ghost175&&x.event.ghost175.id===9000001);if(!r.length)continue;const i=f.frames.indexOf(r[0]);if(!f.frames.slice(0,i).some(x=>x.event?.from===9000001))continue;if(!r[0].event.name.includes('FIRST STRIKE +'))throw Error('Circle first hit did not refresh');if(r.slice(1).some(x=>x.event.name.includes('FIRST STRIKE +')))throw Error('Repeated first-hit bonus');circles.push({seed,hits:r.length,first:r[0].event.name});}
if(!circles.length)throw Error('No acted-circle fixture');
const stars=[];for(const seed of [11,22,123,55,1234,3871,3817]){const a=[mk(6,6,3),mk(10,3,3,true),mk(3,0,3)],b=[mk(1,0,3),mk(2,5,3),mk(4,7,2)],f=f172Fight(a,b,seed),r=f.frames.filter(x=>x.event?.ghost175&&x.event.ghost175.id===9000001);stars.push(...r.map(x=>x.event.name));}
const st=traces.filter(t=>t.shape===10);if(!st.length||st.some(t=>t.execute!==0))throw Error('Star Final Echo must not retain obsolete native Execute '+JSON.stringify(st));for(const h of [25,75])if(f131ExecuteRate({...mk(10,3,3),ghost175:true},{h,max:100})!==0)throw Error('Obsolete Execute on ghost HP threshold');
if(!traces.some(t=>t.virtual&&t.empower>0))throw Error('No adjacent triangle/ladder benefit observed');
f97Damage=base;
const jA=[mk(2,6,3),mk(5,5,3,true),mk(4,7,2)],jB=[mk(1,0,3),mk(3,0,3),mk(8,7,3)],j=f77Fight({p:[{board:f172Clone(jA,0),hp:125},{board:f172Clone(jB,1),hp:125}],settings:{shapes:3,journey:true,architects06:false},seed:123,round:16,wins:[0,0],lobby89:true});if(j.frames.some(f=>f.event?.ghost175||f.b.flat().some(u=>u.ghostReady175)))throw Error('Journey Echo leak');
const one=mk(2,6,2),two=mk(6,6,3),dead={...mk(1,0,1),id:900,max:100,h:0,stack:0,startStack:1,unitHP:100,signatureArena174:true,order:100};Object.assign(one,{id:901,h:100,order:0,signatureArena174:true});Object.assign(two,{id:902,h:100,order:200,signatureArena174:true});const candidates=f122DeathCandidates([one,dead,two],dead),events=f122Raise([{target:dead,candidates},{target:dead,candidates}],0);if(events.length!==1||!events[0].ghostQueued||events[0].source!==902||dead.h!==0||one.revivedUsed)throw Error('Duplicate death/priority');
return {rows,circles,stars:st.map(t=>({execute:t.execute,targetFraction:t.targetFraction})),traces:traces.length,arc:traces.some(t=>t.arcs?.length),empower:Math.max(...traces.map(t=>t.empower))}
})()`,ctx);
console.log('PASS Final Echo native deterministic tests',result);
const C=ctx.FormationsKingdomsCombat,pad=a=>[...a,...Array(10-a.length).fill(null)],u=(shape,color,fusionGrade)=>({shape,color,count:1,fusionGrade});
for(const n of [3,5]){const a=pad(Array.from({length:n},(_,i)=>u([2,5,4,6,7][i],['White','Orange','Black','Brown','Blue'][i],3))),b=pad(Array.from({length:n},(_,i)=>u([1,3,8,9,10][i],['Red','Purple','Black','Orange','Blue'][i],3))),s=C.create(a,b,42,{expeditionParty:true,expeditionPartySize:n,expeditionFusion:true,expeditionEnemyFormation:true,openingSide:0,playerFirst:true});try{let p=s.step(),frames=p.frames.slice();for(let i=0;!p.done&&i<8;i++){p=s.step();frames.push(...p.frames);}assert(frames.every(f=>!f.event?.ghost175&&f.b.flat().every(x=>!x.ghostReady175)));}finally{s.close();}}
console.log('PASS Expedition has no Echo.');
