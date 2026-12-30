const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const r=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const unit=(n,i,lv=1,co=0)=>({...f171Unit(n,co,1,lv),id:100+i,arcaneDisabled110:true,h:100,max:100,order:i*100});
 const test=(ss,lv=1,colors=ss.map(()=>0),limit=ss.length)=>{const b=ss.map((n,i)=>unit(n,i,lv,colors[i])),c=f77Combos(b,false,true),opening=hfLadderOpening(b,limit,hfGo4Opening(b,limit,c));hfAssignFormation(b,limit,opening);return {b,c,opening};};
 const out={};const series=(b,fn,i,others)=>[fn(b[i]),...others.map(j=>{b[j].h=0;return fn(b[i]);})];
 for(const n of [3,5]){
  const {b,c}=test(Array(n).fill(3));out['same'+n]={scale:series(b,hfGo3Scale,0,Array.from({length:n-1},(_,i)=>i+1)),groups:c.groups.map(x=>({name:x.name,bonus:x.bonus,scale:x.scale}))};
  const a=test(Array.from({length:n},(_,i)=>i%2?2:1)).b;out['alt'+n]=series(a,hfGo4Scale,(n-1)/2,Array.from({length:n},(_,i)=>i).filter(i=>i!==(n-1)/2));
  const up=test(Array.from({length:n},(_,i)=>i+1)).b;out['up'+n]=[hfLadderDonors(up[0]).length,hfShareRate(up[0]),hfLadderTier(up[0],n,[.1,.2,.3])];up[n-1].h=0;out['upDead'+n]=hfLadderTier(up[0],n,[.1,.2,.3]);
  const down=test(Array.from({length:n},(_,i)=>n-i)).b;out['down'+n]=[hfLadderDonors(down[n-1]).length,hfShareRate(down[n-1])];
 }
 const p=test([2,4,6,4,2]).b;out.peak=[hfLadderDonors(p[0]).length,hfShareRate(p[0]),hfLadderTier(p[0],6,[.1,.2,.3])];
 const partial=test([1,1,1],1,[0,1,3],5).b;out.partial=partial.map(hfGo3Scale);
 const noPattern=test([1,3,2,5,4]).b;out.freestyle=noPattern.map(hfGo3Scale);
 const tri=test([3,3,3,3,3],3).b;out.auraCap=tri.map(u=>f132AdjacentRate(u,tri,3,[.08,.16,.24],.40));
 const d=P261_ARC.find(x=>x[0]==='furyengine'),recipe=p273Board(d,1),arc=[...recipe,{...unit(8,3,1,1),arcaneDisabled110:false},{...unit(10,4,1,3),arcaneDisabled110:false}],ac=f77Combos(arc,false,true);out.arc=ac.groups.map(x=>({name:x.name,bonus:x.bonus,key:x.key}));
 // Real engine duel fixtures: compare matching geometry against shuffled or different opponents at same grades.
 const cases=[[[3,3,3,3,3],[2,3,4,5,6]],[[1,2,3,4,5],[1,3,2,5,4]],[[5,4,3,2,1],[1,2,3,4,5]],[[2,4,6,4,2],[4,2,4,6,2]],[[3,5,3,5,3],[5,3,5,3,5]]];
 out.duels=cases.map(([a,b])=>{let wins=0;const colors=[0,1,3,0,1];for(const seed of [88,221,901]){const x=a.map((n,i)=>f171Unit(n,colors[i],1,1)),y=b.map((n,i)=>f171Unit(n,colors[i],1,1)),f=f172Fight(x,y,seed);wins+=Number(f.winner===0);}return {a,b,wins};});
 return out;
})())`,ctx));
console.log(JSON.stringify(r));
if(process.env.BASELINE==='1')process.exit(0);
const near=(a,b)=>assert(Math.abs(a-b)<1e-9,JSON.stringify({a,b}));
for(const [k,expected] of Object.entries({same3:[1.2,1.1,1],same5:[1.2,1.15,1.1,1.05,1],alt3:[1.6,1.3,1],alt5:[1.72,1.54,1.36,1.18,1]})){const arr=r[k].scale||r[k];assert.equal(arr.length,expected.length);arr.forEach((x,i)=>near(x,expected[i]));}
assert.equal(r.up3[0],1);assert.equal(r.up5[0],1);assert.equal(r.down5[0],4);near(r.up5[2],.018);near(r.up3[1],.30);near(r.up5[1],.18);near(r.down3[1],.30);near(r.down5[1],.18);near(r.peak[1],.18);near(r.upDead3,0);near(r.upDead5,0);assert.deepEqual(r.partial,[1,1,1]);assert(r.freestyle.every(x=>x===1));assert(r.auraCap.every(x=>x<=.4));assert(r.arc.some(x=>x.key==='furyengine'));console.log('PASS exact live five-piece bonus, same-shape 20% both sizes, living-link decay, donor loss, incomplete/freestyle exclusion, aura cap, Arcane retained.');
