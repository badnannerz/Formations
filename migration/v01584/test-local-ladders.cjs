const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const rows=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const fixtures=[[1,2,3,7,7],[1,2,3,4,8],[7,3,4,5,6],[9,8,7,6,2],[1,2,3,2,1],[1,2,3,4,5],[1,2,3,4],[1,2,3],[1,2,null,3,4],[1,2,3,2,3],[1,3,5,9,9]];
 const U=(n,i)=>({...f171Unit(n,0,1,1),id:9000000+i,h:100,max:100,order:i*100,arcaneDisabled110:true});
 const test=ss=>{const team=ss.flatMap((n,i)=>n?[U(n,i)]:[]),c=f77Combos(team,false,true),op=hfLadderOpening(team,5,hfGo4Opening(team,5,c));hfAssignFormation(team,5,op);const before=team.map(hfVisualInfo),powers=team.map(u=>hfLadderTier(u,3,[.20,.30,.40]));const cmd=team.find(u=>u.hfLocalLadder&&u===u.hfLocalLadder.members.at(-1));if(cmd)cmd.h=0;return {ss,before,powers,after:team.map(hfVisualInfo),afterPowers:team.map(u=>hfLadderTier(u,3,[.20,.30,.40]))};};
 const result=fixtures.map(test);
 const raw=(n,i)=>n?{shape:n,color:['Red','Blue','Yellow','White','Black'][i],count:1,fusionGrade:1}:null,pad=a=>[...a,...Array(10-a.length).fill(null)];
 const seen=[];
 for(const ss of [[1,2,3,7,7],[9,8,7,6,2],[1,2,3,4,5],[1,2,null,3,4]]){
  const army=pad(ss.map(raw)),foe=pad([5,5,5,5,5].map(raw)),preview=FormationsKingdomsCombat.expeditionPreview(army,[],5),session=FormationsKingdomsCombat.create(army,foe,99,{playerFirst:true,openingSide:0,expeditionParty:true,expeditionPartySize:5,expeditionArcaneKeys:[],expeditionEnemyFormation:true,expeditionFusion:true});
  try{const p=session.step();seen.push({ss,preview:preview.map(u=>u.hfVisual8),frame:p.frames[0].b[0].map(u=>u.hfVisual8)});}finally{session.close();}
 }
 const d=P261_ARC.find(x=>x[0]==='furyengine'),arc=[...p273Board(d,1),U(8,3),U(10,4)];for(const u of arc)delete u.arcaneDisabled110;const c=f77Combos(arc,false,true);hfAssignFormation(arc,5,hfLadderOpening(arc,5,c));return {result,seen,arc:arc.map(u=>u.hfLocalLadder?true:false)};
})())`,ctx));
const get=(i)=>rows.result[i].before.filter(x=>x?.partial);
for(const [i,n,share,slot,dir] of [[0,3,30,2,'up'],[1,4,20,3,'up'],[2,4,20,4,'up'],[3,4,20,3,'down'],[6,4,20,3,'up'],[7,3,30,2,'up'],[9,3,30,2,'up'],[10,3,30,2,'up']]){const a=get(i);assert.equal(a.length,n,JSON.stringify(rows.result[i]));assert(a.every(x=>x.share===share&&x.kind===dir&&x.size===n));assert.equal(a.find(x=>x.commander).slot,slot);assert(rows.result[i].after.filter(x=>x?.partial).every(x=>x.kind==='down'||x.donors.length===0),'dead donor must stop conveying powers');}
assert.deepEqual(rows.result[0].powers,[.06,.06,0,0,0]);assert(rows.result[0].afterPowers.every(x=>x===0));for(const i of [4,5,8])assert.equal(get(i).length,0,JSON.stringify(rows.result[i]));assert(rows.result[4].before.every(x=>x?.kind==='pyramid'));assert(rows.result[5].before.every(x=>x?.kind==='up'&&x.share===18));assert(rows.arc.every(x=>!x));
for(const x of rows.seen){assert.deepEqual(x.preview.map(v=>v&&[v.kind,v.partial||false,v.share,v.commanderId]),x.frame.map(v=>v&&[v.kind,v.partial||false,v.share,v.commanderId]),JSON.stringify(x));}
assert.equal(rows.seen[0].frame.filter(Boolean).length,3);assert.equal(rows.seen[0].frame.filter(x=>x?.partial).length,3);assert.equal(rows.seen[1].frame.filter(Boolean).length,4);assert.equal(rows.seen[1].frame.filter(x=>x?.partial).length,4);assert.equal(rows.seen[3].frame.filter(x=>x?.partial).length,0);
console.log('PASS local 3/4-rung 5s Arena patterns longest/leftmost, ascending/descending/skip, gap and full pattern/Arcane priorities; actual Grand Expeditions preview and native combat frame match.',JSON.stringify(rows.seen.map(x=>({ss:x.ss,links:x.frame.filter(Boolean).map(v=>[v.kind,v.share,v.commander,v.partial])}))));
