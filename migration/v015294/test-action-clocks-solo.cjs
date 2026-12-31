const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);const source=process.argv[3]||path.join(process.argv[2]||'web','js/action-clocks-core.js');vm.runInContext(fs.readFileSync(source,'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),seed=42,find=(s,id)=>A.find(s,id);
const create=(shape,difficulty='beginner',cpuSides=[1])=>A.create(seed,{duelShape294:shape,difficulty,cpuSides,rules292:true});
function run(s,ms,chunk=50){for(let r=ms;r>0;){const dt=Math.min(r,chunk);s=A.tick(s,dt);assert(A.valid(s));r-=dt;}return s;}
for(const shape of [1,2,3]){
 const s=create(shape);assert(A.valid(s));assert.equal(s.duelShape294,shape);assert.equal(s.rules292,true);assert.equal(s.units.length,2);assert.deepEqual(clean(s.units.map(u=>[u.id,u.side,u.shape,u.x,u.y,u.hp,u.maxHP])),[[shape,0,shape,15,50,A.skills(shape,s).hp,A.skills(shape,s).hp],[10+shape,1,shape,85,50,A.skills(shape,s).hp,A.skills(shape,s).hp]]);
 assert.equal(s.cpuSides.join(),'1');assert.equal(s.charges.join(),'100,100');assert.equal(A.act(s,1,{type:'move',id:10+shape,x:60,y:50}),null);assert(!A.preview(s,0,{type:'move',id:shape===1?2:1,x:60,y:50}).ok);
 const q=run(s,4321,17);assert(A.valid(clean(q)));assert.deepEqual(clean(run(q,9000,100)),clean(run(clean(q),9000,50)));
 // Opposing stationary recruit still has real automatic fire. Active player
 // moves into range and wins using actual specials; no fixture HP manipulation.
 let duel=create(shape,'beginner',[]),x=shape===1?75:shape===2?58:74,move=A.act(duel,0,{type:'move',id:shape,x,y:50});assert(move);duel=move.state;
 for(let i=0;i<1000&&duel.winner===null;i++){if(!find(duel,shape).moving){const q=A.act(duel,0,{type:'attack',id:shape,target:10+shape});if(q)duel=q.state;}duel=run(duel,100);}
 assert.equal(duel.winner,0);assert.equal(find(duel,10+shape).hp,0);assert(find(duel,shape).hp>0);assert(duel.events.some(e=>e.type==='finish'));assert.equal(duel.pendingAttacks.length,0);assert.equal(A.tick(duel,1000),duel);assert(!duel.units.some(u=>Object.hasOwn(u,'dummy293')||Object.hasOwn(u,'respawnAt293')));
 console.log('PASS actual 1v1 player special KO:',A.skills(shape).name,duel.time+'ms',find(duel,shape).hp+'HP left');
 for(const difficulty of ['beginner','hard']){let m=create(shape,difficulty,[0,1]);for(let i=0;i<3000&&m.winner===null;i++)m=run(m,100,100);assert.notEqual(m.winner,null);assert(A.valid(clean(m)));console.log('PASS complete native 1v1 CPU mirror',A.skills(shape).name,difficulty,m.time+'ms',m.winner);}
}
{
 const ordinary=A.create(seed),practice=A.create(seed,{practice293:true,rules292:true}),solo=create(2);
 assert(A.valid(ordinary)&&A.valid(practice));assert.equal(ordinary.units.length,6);assert.equal(practice.units.length,6);assert(!Object.hasOwn(ordinary,'duelShape294'));assert(!Object.hasOwn(practice,'duelShape294'));
 assert.equal(A.create(seed,{duelShape294:0}),null);assert.equal(A.create(seed,{duelShape294:4}),null);assert.equal(A.create(seed,{duelShape294:'2'}),null);assert.equal(A.create(seed,{duelShape294:2,practice293:true}),null);
 assert(!A.valid({...solo,duelShape294:1}));assert(!A.valid({...solo,rules292:false}));assert(!A.valid({...ordinary,duelShape294:2}));assert(!A.valid({...practice,duelShape294:2}));const malformed=clean(solo);malformed.units[1].shape=1;assert(!A.valid(malformed));
 console.log('PASS strict 1v1 markers, old normal/practice rosters unchanged, malformed saves rejected.');
}
