const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),base={rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,basic300:true},create=(pair,opts={})=>A.create(19,{...base,duelPair301:pair,...opts});
function run(s,ms,chunk=50){for(let r=ms;r>0;){const dt=Math.min(r,chunk);s=A.tick(s,dt);assert(s&&A.valid(s));r-=dt;}return s;}
for(const pair of [[1,2],[1,3],[2,3]]){
 const s=create(pair);assert(A.valid(s));assert.deepEqual(clean(s.duelPair301),pair);assert.equal(s.units.length,4);assert.deepEqual(clean(s.units.map(u=>[u.id,u.side,u.shape,u.x,u.y,u.hp])),[...pair.map((shape,i)=>[shape,0,shape,15,i===0?36:64,A.skills(shape,s).hp]),...pair.map((shape,i)=>[10+shape,1,shape,85,i===0?36:64,A.skills(shape,s).hp])]);assert.deepEqual(clean(create([...pair].reverse())),clean(s));assert.deepEqual(clean(s.charges),[100,100]);assert.deepEqual(clean(s.cpuSides),[1]);assert.equal(A.act(s,1,{type:'move',id:10+pair[0],x:70,y:36}),null);
 const checkpoint=run(s,4321,17);const restored=clean(checkpoint);assert(A.valid(restored));assert.deepEqual(clean(run(checkpoint,9000,100)),clean(run(restored,9000,50)));
 for(const difficulty of ['beginner','hard']){let m=create(pair,{difficulty,cpuSides:[0,1]});for(let i=0;i<3000&&m.winner===null;i++)m=run(m,100,100);assert.notEqual(m.winner,null);assert.equal(m.pendingAttacks.length,0);assert.equal(m.projectiles299.length,0);assert(A.valid(clean(m)));console.log('PASS complete native pair CPU mirror',pair.join('+'),difficulty,m.time+'ms',m.winner);}
 // Real player-controlled actions from normal spawn positions against the same
 // pair of stationary opponents (which still perform native free basic attacks).
 let m=A.create(7,{...base,duelPair301:pair,cpuSides:[]}),firstKO=false;
 for(let i=0;i<1800&&m.winner===null;i++){
  for(const u of A.living(m,0)){const p=A.skills(u.shape,m),foes=A.living(m,1).sort((a,b)=>A.distance(u,a)-A.distance(u,b)),v=foes[0];if(!v||u.moving||u.charge294||u.stunUntil294>m.time)continue;const d=A.distance(u,v);
   if(d<=p.attack.range){const r=A.act(m,0,{type:'attack',id:u.id,target:v.id});if(r){m=r.state;continue;}}
   if(d>p.basic.range*.95&&m.charges[0]>22&&!A.living(m,0).some(x=>x.moving)){const dmove=Math.min(d-p.basic.range*.75,(m.charges[0]-8)/.9,55),angle=Math.atan2(v.y-u.y,v.x-u.x);for(const offset of [0,.4,-.4,.8,-.8]){const x=Math.max(3,Math.min(97,u.x+Math.cos(angle+offset)*dmove)),y=Math.max(3,Math.min(97,u.y+Math.sin(angle+offset)*dmove));const r=A.act(m,0,{type:'move',id:u.id,x,y});if(r){m=r.state;break;}}}
  }
  m=run(m,100,100);if(A.living(m,1).length===1){firstKO=true;assert.equal(m.winner,null,'first opposing KO must not finish a pair duel');}
 }
 assert(firstKO);assert.equal(m.winner,0);assert.equal(A.living(m,1).length,0);assert(A.living(m,0).length>0);assert(m.events.some(e=>e.type==='finish'));assert.equal(A.tick(m,1000),m);assert(!m.units.some(u=>Object.hasOwn(u,'dummy293')||Object.hasOwn(u,'respawnAt293')));
 console.log('PASS actual pair player movement/specials and both enemy KOs',pair.join('+'),m.time+'ms');
}
{
 const old=A.create(19,{...base}),solo=A.create(19,{...base,duelShape294:1}),practice=A.create(19,{...base,practice293:true}),pair=create([1,3]);for(const [s,n] of [[old,6],[solo,2],[practice,6]]){assert(A.valid(s));assert.equal(s.units.length,n);assert(!Object.hasOwn(s,'duelPair301'));}
 for(const bad of [[],[1],[1,1],[1,2,3],[1,4],[1,'2'],null,'1,2'])assert.equal(create(bad),null);
 assert.equal(A.create(19,{duelPair301:[1,2],duelShape294:1}),null);assert.equal(A.create(19,{duelPair301:[1,2],practice293:true}),null);
 assert(!A.valid({...pair,duelPair301:[3,1]}));assert(!A.valid({...pair,duelPair301:[1,2]}));assert(!A.valid({...pair,duelShape294:1}));assert(!A.valid({...pair,practice293:true}));assert(!A.valid({...old,duelPair301:[1,3]}));assert(!A.valid({...pair,rules292:false}));
 console.log('PASS strict canonical pair/mode isolation and malformed saved roster rejection.');
}
