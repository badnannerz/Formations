const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const r=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 function board(s,lv=s.map(()=>1),exp=false){const b=s.map((n,i)=>({...f171Unit(n,0,1,lv[i]),id:100+i,h:100,max:100,order:i*100,arcaneDisabled110:true,...(exp?{expeditionParty:true,expeditionPartySize:s.length}:{})}));const opening=hfLadderOpening(b,s.length,hfGo4Opening(b,s.length,f77Combos(b,false,true)));hfAssignFormation(b,s.length,opening);return b;}
 const snap=b=>b.map(u=>hfVisualInfo(u));
 const oldAlt=[[3,9,3],[9,3,9],[3,9,3,9,3],[9,3,9,3,9]].map(s=>{const b=board(s);return {scale:hfGo4Scale(b[(b.length-1)/2]),k:snap(b).map(x=>x.kind)}});
 const inv=board([5,3,1,3,5],[1,2,1,3,3]),mid=inv[2],v=snap(inv),triangle=()=>hfLadderTier(mid,3,[.20,.30,.40]),pentagon=()=>hf177ShareOf(mid,5);
 const before=[triangle(),pentagon(),p241Extra(mid,inv,1).allyHits];inv[1].h=0;inv[4].h=0;const after=[triangle(),pentagon(),p241Extra(mid,inv,1).allyHits],dead=snap(inv);
 const up=board([1,3,5,3,1]),exp=board([5,3,1,3,5],[1,2,1,3,3],true),ric=board([9,7,5,7,9]),target=board([1,1,1,1,1]),collateral=p241Collateral(ric[2],target[2],target,0).map(x=>[x[0].id,x[1],x[2]]);
 const battle=f172Fight([5,3,1,3,5].map(n=>f171Unit(n,0,1,2)),[1,3,5,3,1].map(n=>f171Unit(n,1,1,2)),271);const openingBattle=battle.frames.find(f=>f.b[0].length===5&&f.b[1].length===5);return {battle:openingBattle.b.map(b=>b.map(u=>u.hfVisual8)),oldAlt,v,before,after,dead,up:snap(up),exp:snap(exp),collateral,expTriangle:hfLadderTier(exp[2],3,[.20,.30,.40])};
})())`,ctx));
const near=(a,b)=>assert(Math.abs(a-b)<1e-9,JSON.stringify({a,b}));
r.oldAlt.forEach((x,i)=>{near(x.scale,i<2?1.6:1.72);assert(x.k.every(k=>k==='alternating'))});
assert(r.battle[0].every(x=>x.kind==='pyramidin')&&r.battle[0][2].donors.length===4);assert(r.battle[1].every(x=>x.kind==='pyramid'));assert(r.v.every(x=>x.kind==='pyramidin'));assert(r.v[2].commander);assert.equal(r.v[2].donors.length,4);assert(r.v.filter((_,i)=>i!==2).every(x=>x.links[0]===102&&x.donors.length===0));near(r.before[0],.126);near(r.before[1],.36);near(r.after[0],.072);near(r.after[1],.18);assert.equal(r.dead[2].donors.length,2);assert(r.before[2]>r.after[2]);
assert(r.up.every(x=>x.kind==='pyramid'));assert.equal(r.up[2].links.length,4);assert(r.exp.every(x=>x.kind==='pyramidin'));near(r.expTriangle,.126);// .180: two native Ninja donors now focus one weakest living target at 35% × 36% total sharing. Bolt chain is unchanged.
assert.equal(r.collateral.filter(x=>Math.abs(x[1]-.126)<1e-9).length,1);near(r.collateral.at(-1)[1],.144);
console.log(JSON.stringify(r));console.log('PASS unchanged high/low alternating 3s/5s, outward upright pyramid, additive mixed-grade inward links and death decay, Expedition parity, chain/ricochet.');
