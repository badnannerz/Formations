const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const result=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const raw=(shape,i,flips)=>shape?{shape,color:['Red','Blue','Yellow','White','Black'][i],count:1,fusionGrade:1,flipped:flips.includes(i)}:null,pad=a=>[...a,...Array(10-a.length).fill(null)];
 const test=(ss,flips,size=3)=>{const army=pad(ss.map((n,i)=>raw(n,i,flips))),foe=pad(Array.from({length:size},(_,i)=>raw(7,i,[]))),preview=FormationsKingdomsCombat.expeditionPreview(army,[],size),session=FormationsKingdomsCombat.create(army,foe,99,{playerFirst:true,openingSide:0,expeditionParty:true,expeditionPartySize:size,expeditionArcaneKeys:[],expeditionEnemyFormation:true,expeditionFusion:true});try{let p=session.step();return {preview:preview.map(u=>u.hfVisual8||null),frame:p.frames[0].b[0].map(u=>u.hfVisual8||null),flip:p.frames[0].b[0].map(u=>u.expeditionEnemyFlip===true)};}finally{session.close();}};
 const fixtures=[test([1,3,5],[]),test([1,3,5],[1]),test([1,3,5],[2]),test([5,3,1],[2]),test([1,3,5,8,8],[1],5),test([1,2,3,4,5],[1],5),test([3,3,3],[1]),test([1,3,1],[1]),test([1,null,5],[2])];
 const U=(n,i,flip,exp)=>({...f171Unit(n,0,1,1),id:9900000+i,h:100,max:100,order:i*100,arcaneDisabled110:true,expeditionParty:exp,expeditionEnemyFlip:flip});
 const team=[U(1,0,true,true),U(3,1,false,true),U(5,2,false,true)];hfAssignFormation(team,3,{groups:[]});
 const inherited=hfLadderTier(team[0],5,[.10,.15,.20]),stats={guard:p241Guard(team[0]),ownOpening:hfNativeAbility(team[0],1,[.12,.24,.36]),extra:p241Extra(team[0],team,1).allyHits};
 const arena=[U(1,0,true,false),U(3,1,false,false),U(5,2,false,false)];hfAssignFormation(arena,3,{groups:[]});
 return {fixtures,inherited,stats,arena:arena.map(hfVisualInfo)};
 })())`,ctx));
const r=result.fixtures;
for(const i of [0,1,2,3,4,5]){assert.deepEqual(r[i].preview,r[i].frame);const parts=r[i].frame.filter(Boolean);assert.equal(parts.length,i===4?3:i===5?5:3);assert(parts.every(x=>x.kind===(i===3?'down':'up')));}
assert(r[1].frame[1].donors.some(u=>u.shape===5),'flipped triangle inherits actual Pentagon');assert(r[2].frame.every(u=>!u.donors.length),'flipped Shield does not confer false Flurry');assert(r[3].frame[2].donors.some(u=>u.shape===5)&&r[3].frame[2].donors.some(u=>u.shape===3));assert(r[1].flip[1]&&r[2].flip[2]);for(const i of [6,7,8])assert(r[i].frame.every(x=>!x));assert.equal(result.inherited,.03);assert.equal(result.stats.guard,.15);assert.equal(result.stats.ownOpening,0);assert(result.stats.extra>0);assert(result.arena.every(x=>!x));console.log('PASS native 135 mixed flips, ascending/descending, partial/full 5s, no false Flurry, flipped stance retained, no change to same/alternating or Arena',result.stats);
