const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const x=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
const R=FormationsRoundRobin181;
const plans=[3,5].map(size=>R.plan({factors:['formation'],center:5,outer:2,size}));
const formations=plans.flatMap(p=>p.teams.map(t=>{
 const b=t.board.map((u,i)=>({...u,h:100,max:100,order:i*100}));
 const opening=hfLadderOpening(b,p.size,hfGo4Opening(b,p.size,f77Combos(b,false,true)));hfAssignFormation(b,p.size,opening);
 return {pattern:t.pattern,shapes:t.shapes,crowns:b.map((u,i)=>hfVisualInfo(u)?.commander?i:-1).filter(i=>i>=0),k:b.map(u=>hfVisualInfo(u)?.kind)};
}));
const fixed=R.plan({factors:['color'],fixedPattern:'same',center:4,colorIds:[0,13,19]});const all=R.plan({factors:['color'],colors:'all'}),mixed=R.plan({factors:['color'],colorIds:[0,6,13,19,21]}),combo=R.plan({factors:['shape','color','formation'],colorIds:[0,6,13,19,21],shapes:'4,5,6',size:5,hp:110,tuneTarget:'color:13'});return {fixed:fixed.teams.map(t=>t.shapes),formations,all:all.teams.map(t=>t.color),allNames:F77_CO,mixed:mixed.teams.map(t=>t.color),combo:combo.teams.map(t=>({color:t.color,shape:t.shape})),bout:R.duel(mixed.teams[2],mixed.teams[4],4081,false)};
})())`,ctx));
assert.deepEqual(x.fixed,[[4,4,4],[4,4,4],[4,4,4]]);assert.equal(x.all.length,x.allNames.length);assert.deepEqual(x.mixed,[0,6,13,19,21]);assert.deepEqual([...new Set(x.combo.map(t=>t.color))],[0,6,13,19,21]);for(const t of x.formations){if(t.pattern==='same'){assert(t.shapes.every(s=>s===5));assert.equal(t.crowns.length,0);}else{assert.equal(t.crowns.length,1,JSON.stringify(t));assert.equal(t.shapes[t.crowns[0]],5,JSON.stringify(t));}}
console.log('PASS native commander position and crowns '+JSON.stringify(x.formations)+'; independently selectable '+x.allNames.length+' colors; mixed roster actual battle '+x.bout);
