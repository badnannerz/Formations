const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),find=(s,id)=>A.find(s,id),base={rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,basic300:true,dash302:true,energyOnly303:true,cpuSides:[]},create=(opts={})=>A.create(19,{...base,...opts});
{const s=A.create(5,{rules292:true,drain295:true,energyOnly303:true,cpuSides:[]});s.charges[0]=50;const q=A.tick(s,1000);assert.equal(q.charges[0],59);assert.equal(A.effectiveConfig(s).chargePerSecond,9);const old=A.create(5,{rules292:true,drain295:true,cpuSides:[]});old.charges[0]=50;assert.equal(A.tick(old,1000).charges[0],56);}
function run(s,ms,chunk=50){for(let r=ms;r>0;){const dt=Math.min(r,chunk);s=A.tick(s,dt);assert(s&&A.valid(s));r-=dt;}return s;}
function set(s,pos){for(const [id,x,y] of pos)Object.assign(find(s,id),{x,y});assert(A.valid(s));return s;}
function act(s,side,a){const r=A.act(s,side,a);assert(r,JSON.stringify([a,A.preview(s,side,a)]));assert(A.valid(r.state));return r.state;}
function until(s,test,limit=5000){for(let t=0;t<=limit;t+=50){if(test(s))return s;s=run(s,50);}throw Error('condition timeout');}
{
 const s=create(),old=create({energyOnly303:undefined});assert(A.valid(s)&&A.valid(old));assert(s.energyOnly303);assert(!Object.hasOwn(old,'energyOnly303'));
 for(const [shape,atk,def] of [[1,6000,5000],[2,7600,18000],[3,7000,16000]]){const p=A.skills(shape,s),q=A.skills(shape,old);assert.equal(p.attack.cooldown,0);assert.equal(p.defend.cooldown,0);assert.equal(q.attack.cooldown,atk);assert.equal(q.defend.cooldown,def);assert.deepEqual(clean(p.basic),clean(q.basic));assert.equal(p.speed,q.speed);assert.equal(p.attack.cost,q.attack.cost);assert.equal(p.defend.cost,q.defend.cost);}
 assert.equal(A.effectiveConfig(s).dash.cooldown,0);assert.equal(A.create(19,{energyOnly303:false}),null);assert(!A.valid({...s,energyOnly303:false}));
 console.log('PASS all six effective cooldowns zero on new marker, markerless old durations/basic cadence/movement/cost unchanged.');
}
{
 let s=set(create({duelShape294:1}),[[1,25,50],[11,35,50]]);find(s,1).cooldowns.attack=9000;find(s,1).cooldowns.defend=9000;assert(A.valid(s));assert.equal(A.preview(s,0,{type:'attack',id:1}).cooldownMs,0);
 s=act(s,0,{type:'attack',id:1});assert.equal(s.charges[0],67);assert.equal(find(s,1).cooldowns.attack,0);assert.equal(A.act(s,0,{type:'attack',id:1}),null);assert.equal(A.act(s,0,{type:'defend',id:1,x:15,y:50}),null);assert.equal(A.preview(s,0,{type:'move',id:1,x:15,y:50}).ok,true,'normal movement still legal during Circle slash');
 s=run(s,600);assert.equal(s.pendingAttacks.filter(a=>a.actor===1&&!a.basic).length,0);s=act(s,0,{type:'attack',id:1});s=run(s,600);s=act(s,0,{type:'attack',id:1});s=run(s,600);assert(s.charges[0]<33);const before=clean(s);assert.equal(A.act(s,0,{type:'attack',id:1}),null);assert.deepEqual(clean(s),before);
 const starts=s.events.filter(e=>e.type==='telegraph'&&e.actor===1&&!e.basic);assert.deepEqual(clean(starts.map(e=>e.time)),[0,600,1200]);assert.equal(find(s,1).cooldowns.attack,0);assert.equal(find(s,1).cooldowns.basic,2250);
 let moon=set(create({duelShape294:2}),[[2,20,50],[12,45,50]]);moon=act(moon,0,{type:'attack',id:2,target:12});assert.equal(A.act(moon,0,{type:'attack',id:2,target:12}),null);assert(A.preview(moon,0,{type:'move',id:2,x:10,y:50}).ok);moon=run(moon,2000);moon=act(moon,0,{type:'attack',id:2,target:12});assert.equal(find(moon,2).cooldowns.attack,0);
 console.log('PASS successive actual special casts constrained by windup and shared energy only, stale cooldown ignored; normal move remains legal.');
}
{
 let dash=create({duelShape294:1});dash=act(dash,0,{type:'defend',id:1,x:60,y:50});assert.equal(find(dash,1).cooldowns.defend,0);assert.equal(A.act(dash,0,{type:'defend',id:1,x:60,y:50}),null);dash=run(dash,500);assert.equal(find(dash,1).dash302,undefined);dash=act(dash,0,{type:'defend',id:1,x:10,y:50});assert(find(dash,1).dash302);
 let charge=set(create({duelShape294:3}),[[3,25,50],[13,43,50]]);charge=act(charge,0,{type:'attack',id:3,target:13});assert.equal(A.act(charge,0,{type:'attack',id:3,target:13}),null);charge=run(charge,1200);assert(find(charge,3).charge294);assert.equal(A.act(charge,0,{type:'attack',id:3,target:13}),null);charge=until(charge,q=>!find(q,3).charge294);assert.equal(find(charge,3).cooldowns.attack,0);charge=act(charge,0,{type:'attack',id:3,target:13});assert(charge.pendingAttacks.some(a=>a.actor===3&&a.charge294));
 console.log('PASS Dash and Triangle Charge actual traversal/windup locks, immediate legal recast after completion without timer.');
}
{
 let s=create();find(s,1).hp=10;find(s,2).cooldowns.defend=900000;assert(A.valid(s));s=act(s,0,{type:'defend',id:2,target:1});s=act(s,0,{type:'defend',id:2,target:1});assert.equal(find(s,1).hp,58);assert.equal(find(s,2).cooldowns.defend,0);assert.equal(s.charges[0],22);assert.equal(A.act(s,0,{type:'defend',id:2,target:1}),null);
 let full=create();find(full,1).hp=75;full=act(full,0,{type:'defend',id:2,target:1});assert.equal(find(full,1).hp,80);assert.equal(A.act(full,0,{type:'defend',id:2,target:1}),null);assert.equal(full.charges[0],61);
 let shield=create();shield=act(shield,0,{type:'defend',id:3,target:2});shield=act(shield,0,{type:'defend',id:3,target:2});assert.equal(find(shield,2).shield.amount,18);assert.equal(find(shield,3).cooldowns.defend,0);assert.equal(shield.charges[0],34);
 let stun=create();find(stun,2).stunUntil294=500;find(stun,1).hp=40;assert(A.valid(stun));assert.equal(A.act(stun,0,{type:'defend',id:2,target:1}),null);
 const checkpoint=clean(s);assert(A.valid(checkpoint));assert.deepEqual(clean(run(s,5000,17)),clean(run(checkpoint,5000,100)));
 console.log('PASS instant repeated Mend/Shield energy-only, capped/no-effect full heal rejection, shield nonstacking, stun and deterministic save.');
}
{
 for(const [label,opt] of [['Circle',{duelShape294:1}],['Moon',{duelShape294:2}],['Triangle',{duelShape294:3}],['pair',{duelPair301:[1,3]}],['3v3',{}]])for(const difficulty of ['beginner','hard']){let s=create({difficulty,cpuSides:[0,1],...opt});for(let i=0;i<3000&&s.winner===null;i++)s=run(s,100,100);assert.notEqual(s.winner,null);assert(A.valid(clean(s)));console.log('PASS native Energy303 CPU mirror',label,difficulty,s.time,s.winner);}
 let old=create({duelShape294:1,energyOnly303:undefined});old=act(old,0,{type:'defend',id:1,x:50,y:50});old=run(old,500);assert.equal(find(old,1).cooldowns.defend,5000);assert.equal(A.act(old,0,{type:'defend',id:1,x:15,y:50}),null);
 console.log('PASS old saved special cooldown still gates actual action.');
}
