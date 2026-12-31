const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),find=(s,id)=>A.find(s,id),create=(opts={})=>A.create(19,{teamFight305:true,cpuSides:[],...opts});
function run(s,ms,chunk=50){for(let r=ms;r>0;){const dt=Math.min(r,chunk);s=A.tick(s,dt);assert(s&&A.valid(s));r-=dt;}return s;}
function set(s,pos){for(const [id,x,y] of pos)Object.assign(find(s,id),{x,y});assert(A.valid(s));return s;}
function act(s,side,a){const r=A.act(s,side,a);assert(r,JSON.stringify([a,A.preview(s,side,a)]));assert(A.valid(r.state));return r.state;}
{
 const s=create(),old=A.create(19,{rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,basic300:true,dash302:true,energyOnly303:true,cpuSides:[]});assert(A.valid(s)&&A.valid(old));assert(s.teamFight305);assert(!Object.hasOwn(s,'energyOnly303'));assert.equal(s.speed305,100);assert.deepEqual(clean(s.groupMoves305),[null,null]);assert.equal(A.moveRate(s),0);assert.equal(A.effectiveConfig(s).chargePerSecond,0);
 for(const [shape,atk,def,speed] of [[1,6000,5000,10.5],[2,7600,18000,7.5],[3,7000,16000,9]]){const p=A.skills(shape,s),q=A.skills(shape,old);assert.deepEqual([p.attack.cost,p.defend.cost,p.attack.cooldown,p.defend.cooldown,p.speed],[0,0,atk,def,speed]);assert.deepEqual(clean(p.basic),clean(q.basic));assert.equal(q.attack.cooldown,0);assert(q.attack.cost>0);}
 let zero=create({duelShape294:1});zero.charges=[0,0];assert(A.valid(zero));zero=act(zero,0,{type:'move',id:1,x:42,y:50});assert.equal(A.preview(zero,0,{type:'stop',id:1}).cost,0);zero=run(zero,1000);assert.equal(find(zero,1).x,25.5);zero=act(zero,0,{type:'stop',id:1});assert.equal(find(zero,1).moving,null);assert.deepEqual(clean(zero.charges),[0,0]);zero=act(zero,0,{type:'defend',id:1,x:90,y:50});assert.equal(find(zero,1).cooldowns.defend,6000);zero=run(zero,500);assert.equal(find(zero,1).x,57.5);assert.deepEqual(clean(zero.charges),[0,0]);assert.equal(A.act(zero,0,{type:'defend',id:1,x:90,y:50}),null);zero=run(zero,4500);assert(A.preview(zero,0,{type:'defend',id:1,x:15,y:50}).ok);
 console.log('PASS Team Fight no movement/Stop/Dash resource gates, inert zero charge, restored actual per-unit cooldown and old energy-only unaffected.');
}
{
 let slash=set(create({duelShape294:1}),[[1,25,50],[11,35,50]]);slash.charges=[0,0];slash=act(slash,0,{type:'attack',id:1});assert.equal(find(slash,1).cooldowns.attack,6000);
 let moon=set(create({duelShape294:2}),[[2,20,50],[12,45,50]]);moon.charges=[0,0];moon=act(moon,0,{type:'attack',id:2,target:12});assert.equal(find(moon,2).cooldowns.attack,7600);
 let charge=set(create({duelShape294:3}),[[3,25,50],[13,43,50]]);charge.charges=[0,0];charge=act(charge,0,{type:'attack',id:3,target:13});assert.equal(find(charge,3).cooldowns.attack,7000);
 let heal=create();heal.charges=[0,0];find(heal,1).hp=30;heal=act(heal,0,{type:'defend',id:2,target:1});assert.equal(find(heal,1).hp,54);assert.equal(find(heal,2).cooldowns.defend,18000);
 let shield=create();shield.charges=[0,0];shield=act(shield,0,{type:'defend',id:3,target:2});assert.equal(find(shield,2).shield.amount,18);assert.equal(find(shield,3).cooldowns.defend,16000);assert([slash,moon,charge,heal,shield].every(q=>q.charges[0]===0));
 console.log('PASS all six native special casts are free at literal zero charge and set exact restored cooldown timestamps.');
}
{
 let s=create();s.charges=[0,0];const p=A.preview(s,0,{type:'group-move',ids:[3,1,2],x:55,y:50});assert(p.ok);assert.deepEqual(clean(p.ids),[1,2,3]);assert.equal(p.speed,7.5);assert.equal(p.distance,40);assert.deepEqual(clean(p.destinations),{'1':{x:55,y:27},'2':{x:55,y:50},'3':{x:55,y:73}});
 s=act(s,0,{type:'group-move',ids:[3,1,2],x:55,y:50});s=run(s,1000);assert.deepEqual(clean(s.units.slice(0,3).map(u=>[u.x,u.y])),[[22.5,27],[22.5,50],[22.5,73]]);assert.deepEqual(clean(s.charges),[0,0]);assert(s.groupMoves305[0]);const checkpoint=clean(s);assert.deepEqual(clean(run(s,1000,17)),clean(run(checkpoint,1000,100)));
 s=run(s,4350);assert.deepEqual(clean(s.units.slice(0,3).map(u=>u.x)),[55,55,55]);assert.equal(s.groupMoves305[0],null);assert(s.events.some(e=>e.type==='group-end'&&e.reason==='arrived'));
 const edge=A.preview(create(),0,{type:'group-move',ids:[1,2,3],x:100,y:100});assert(edge.ok&&edge.limited);assert.deepEqual(clean(edge.destinations),{'1':{x:97,y:51},'2':{x:97,y:74},'3':{x:97,y:97}});
 console.log('PASS actual simultaneous rigid group movement, stable offsets/slowest speed, collective boundary clamp, free travel and exact reload.');
}
{
 let block=set(create(),[[11,35,27]]);block=act(block,0,{type:'group-move',ids:[1,2],x:60,y:38.5});block=run(block,4000);assert.equal(block.groupMoves305[0],null);assert(block.events.some(e=>e.type==='group-end'&&e.reason==='collision'));assert(find(block,1).x<=30.001);assert.equal(find(block,1).x,find(block,2).x);assert(A.distance(find(block,1),find(block,11))>=5-1e-4);
 let stop=act(create(),0,{type:'group-move',ids:[1,2,3],x:45,y:50});stop=run(stop,500);const x=find(stop,1).x;stop=act(stop,0,{type:'stop',id:1});assert.equal(stop.groupMoves305[0],null);assert.equal(find(stop,1).moving,null);assert(find(stop,2).moving&&find(stop,3).moving);stop=run(stop,1000);assert.equal(find(stop,1).x,x);assert(find(stop,2).x>x&&find(stop,3).x>x);
 let dash=act(create(),0,{type:'group-move',ids:[1,2,3],x:45,y:50});dash=run(dash,500);dash=act(dash,0,{type:'defend',id:1,x:80,y:27});assert.equal(dash.groupMoves305[0],null);assert(find(dash,1).dash302&&find(dash,2).moving&&find(dash,3).moving);
 let skip=create();find(skip,1).stunUntil294=500;assert(A.valid(skip));const p=A.preview(skip,0,{type:'group-move',ids:[1,2,3],x:50,y:50});assert(p.ok);assert.deepEqual(clean(p.skipped),[1]);assert.deepEqual(clean(p.ids),[2,3]);skip=act(skip,0,{type:'group-move',ids:[1,2,3],x:50,y:50});assert.equal(find(skip,1).moving,null);assert(skip.groupMoves305[0]);assert(!A.preview(skip,0,{type:'group-move',ids:[1,11],x:45,y:50}).ok);
 console.log('PASS physical external group blocking/no overlap, individual stop/Dash detach, illegal or stunned selection safely skipped/rejected.');
}
{
 // Speed is saved UI metadata, not native simulation scaling; the UI chooses
 // how much simulated time to supply tick. All modes receive identical native
 // outcomes for identical dt with different slider values.
 const states=[50,100,200].map(speed305=>create({speed305}));for(const s of states)assert(A.valid(s));const after=states.map(s=>clean(run(act(s,0,{type:'group-move',ids:[1,2],x:50,y:45}),1234,17)));for(const s of after)delete s.speed305;assert.deepEqual(after[0],after[1]);assert.deepEqual(after[1],after[2]);
 for(const speed305 of [0,49,51,201,100.5,'100'])assert.equal(create({speed305}),null);assert.equal(A.create(19,{speed305:100}),null);assert.equal(create({energyOnly303:true}),null);assert(A.valid(create({energyOnly303:false})));assert(!A.valid({...create(),energyOnly303:true}));assert(!A.valid({...create(),speed305:51}));
 for(const [label,opt] of [['Circle',{duelShape294:1}],['Moon',{duelShape294:2}],['Triangle',{duelShape294:3}],['pair',{duelPair301:[1,3]}],['3v3',{}]])for(const difficulty of ['beginner','hard']){let s=create({difficulty,cpuSides:[0,1],...opt});s.charges=[0,0];for(let i=0;i<3000&&s.winner===null;i++)s=run(s,100,100);assert.notEqual(s.winner,null);assert(A.valid(clean(s)));assert.deepEqual(clean(s.charges),[0,0]);console.log('PASS free native Team Fight CPU mirror',label,difficulty,s.time,s.winner);}
 console.log('PASS validated speed slider metadata, no internal rate changes, incompatible old marker and deterministic full CPU.');
}
