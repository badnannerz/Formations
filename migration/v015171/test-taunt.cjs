const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const result=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const u=(n,c,l=2,t)=>({...f171Unit(n,c,1,l),...(t===undefined?{}:{tauntShield:t})}),cases=[];
 for(const n of [3,5])for(const lv of [1,2,3])for(const co of [0,6,7,8,9,11,12]){
  const a=u(6,co,lv);cases.push({n,lv,co,innate:f113Taunt(a),manual:f113Taunt({...a,tauntShield:true}),disabled:f113Taunt({...a,tauntShield:-1}),square:f113Taunt(u(4,co,lv)),guard:p204Innate(a)});
 }
 const sample=[u(6,6,3),u(6,5,3,true),u(6,7,1)],rival=[u(10,4),u(3,4),u(1,2)],rows=[];
 for(const n of [3,5])for(const only of [false,true])for(const seed of [123,124,125,126]){const a=sample.map((x,i)=>only&&i===2?{...x,tauntShield:-1}:x);if(n===5)a.push(u(5,6,2),u(8,11,2));const b=rival.slice();if(n===5)b.push(u(5,1,2),u(7,3,2));const f=f172Fight(a,b,seed);let verified=0;for(let i=1;i<f.frames.length;i++){const e=f.frames[i].event,pre=f.frames[i-1].b[0];if(e?.kind!=='attack'||e.side!==1)continue;if(pre.some(x=>x.id===9000001)&&(!only||pre.some(x=>x.id===9000002))){if(only&&e.to!==9000001)throw Error('Manual-only taunt bypass');if(!only&&![9000001,9000002].includes(e.to))throw Error('White taunt target while valid taunt lives');verified++;}}
 rows.push({n,only,seed,verified});}
 return {cases,rows}
})())`,ctx));
for(const c of result.cases){assert.equal(c.innate,[7,9,12].includes(c.co));assert.equal(c.guard,[6,7,9,11,12].includes(c.co));assert(c.manual&&c.square&&!c.disabled);}
assert(result.rows.every(r=>r.verified>0));console.log('PASS native 3s/5s, 3 grades, 7 color classes, Square, manual toggles; exact video roster target pools',result.rows);
const C=ctx.FormationsKingdomsCombat,pad=a=>[...a,...Array(10-a.length).fill(null)];
for(const n of [3,5]){const make=(shape,color,fusionGrade)=>({shape,color,count:1,fusionGrade}),a=pad(Array.from({length:n},(_,i)=>make(6,['White','Orange','Black','Spectral','Red'][i],3))),b=pad(Array.from({length:n},(_,i)=>make(1,'Green',2))),s=C.create(a,b,42,{expeditionParty:true,expeditionPartySize:n,expeditionFusion:true,expeditionEnemyFormation:true,openingSide:1,playerFirst:false});try{const packet=s.step();for(let i=1;i<packet.frames.length;i++){const e=packet.frames[i].event,pre=packet.frames[i-1].b[0];if(e?.kind==='attack'&&e.side===1&&pre.some(x=>x.co===7))assert.equal(e.to,9900002);}console.log('PASS Expedition innate Black target first',n);}finally{s.close();}}
