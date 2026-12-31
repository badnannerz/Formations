const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),find=(s,id)=>A.find(s,id);
const create=(opts={})=>A.create(55,{rules292:true,stun294:true,heal295:true,cooldown295:true,cpuSides:[],...opts});
function act(s,side,a){const r=A.act(s,side,a);assert(r,JSON.stringify([a,A.preview(s,side,a)]));assert(A.valid(r.state));return r.state;}
function run(s,ms,chunk=50){for(let r=ms;r>0;){const dt=Math.min(r,chunk);s=A.tick(s,dt);assert(s&&A.valid(s));r-=dt;}return s;}
function place(s,positions){for(const [id,x,y] of positions){Object.assign(find(s,id),{x,y});}assert(A.valid(s));return s;}
{
 let s=create(),old=A.create(55,{rules292:true,stun294:true,cpuSides:[]});
 assert(A.valid(s));assert.equal(A.skills(2,old).defend.label,'Moon Ward');assert.equal(A.skills(2,old).defend.cooldown,9000);
 for(const [shape,attack,defend] of [[1,6000,5000],[2,7600,18000],[3,7000,16000]]){const p=A.skills(shape,s),q=A.skills(shape,old);assert.deepEqual([p.attack.cooldown,p.defend.cooldown],[attack,defend]);assert.equal(p.speed,q.speed);assert.deepEqual(clean(p.basic),clean(q.basic));assert.equal(p.attack.cost,q.attack.cost);assert.equal(p.defend.cost,q.defend.cost);}
 assert.equal(A.effectiveConfig(s).parry.cooldown,5000);assert.equal(A.effectiveConfig(s).profiles[2].defend.cooldown,18000);
 const skill=A.skills(2,s).defend;assert.deepEqual([skill.label,skill.target,skill.heal,skill.range,skill.cost,skill.cooldown],['Lunar Mend','ally',24,26,39,18000]);
 assert.equal(A.create(55,{heal295:false}),null);assert.equal(A.create(55,{cooldown295:false}),null);assert(!A.valid({...s,heal295:false}));assert(!A.valid({...s,cooldown295:false}));assert(!Object.hasOwn(old,'heal295'));
 console.log('PASS doubled all six effective special cooldowns, old Ward/old saved cooldown behavior, basic cadence/movement and charge prices unchanged.');
}
{
 let s=create();find(s,1).hp=40;find(s,2).hp=80;find(s,3).hp=60;
 assert(A.preview(s,0,{type:'defend',id:2,target:1}).ok);s=act(s,0,{type:'defend',id:2,target:1});assert.equal(find(s,1).hp,64);assert.equal(find(s,2).hp,80);assert.equal(find(s,3).hp,60);
 assert(s.units.every(u=>!u.guard));assert.equal(s.charges[0],61);assert.equal(find(s,2).cooldowns.defend,18000);assert(s.events.some(e=>e.type==='heal'&&e.actor===2&&e.target===1&&e.heal===24&&e.before===40&&e.hp===64));
 assert.equal(A.act(s,0,{type:'defend',id:2,target:3}),null);assert.equal(A.preview(s,0,{type:'defend',id:2,target:3}).cooldownMs,18000);
 const snap=clean(s);assert.deepEqual(clean(run(s,4321,17)),clean(run(snap,4321,100)));
 let self=create();find(self,2).hp=85;self=act(self,0,{type:'defend',id:2});assert.equal(find(self,2).hp,90);assert(self.events.some(e=>e.type==='heal'&&e.heal===5));assert.equal(self.charges[0],61);
 let bad=create();const exact=clean(bad);for(const a of [{type:'defend',id:2,target:1},{type:'defend',id:2,target:12},{type:'defend',id:2,target:999}])assert.equal(A.act(bad,0,a),null);assert.deepEqual(clean(bad),exact);
 find(bad,1).hp=0;assert.equal(A.act(bad,0,{type:'defend',id:2,target:1}),null);
 let far=place(create(),[[1,50,27]]);find(far,1).hp=40;assert.equal(A.act(far,0,{type:'defend',id:2,target:1}),null);assert.equal(far.charges[0],100);assert.equal(find(far,2).cooldowns.defend,0);
 let stunned=create();find(stunned,1).hp=40;find(stunned,2).stunUntil294=500;assert(A.valid(stunned));assert.equal(A.act(stunned,0,{type:'defend',id:2,target:1}),null);
 console.log('PASS actual targeted healing/self cap, no aura, invalid/full/dead/enemy/out-of-range/stunned/cooldown rejection and deterministic save.');
}
{
 let s=place(create(),[[1,25,27],[11,34,27],[12,45,50],[13,34,73]]);
 s=run(s,50);assert(A.preview(s,0,{type:'defend',id:1}).ok);s=act(s,0,{type:'defend',id:1});assert.equal(find(s,1).cooldowns.defend,5050);
 s=act(s,0,{type:'attack',id:1});assert.equal(find(s,1).cooldowns.attack,6050);
 s=act(s,0,{type:'attack',id:2,target:12});assert.equal(find(s,2).cooldowns.attack,7650);
 // Enough charge for both remaining Triangle skills in separate native fixture.
 let t=place(create(),[[3,25,73],[13,43,73]]);t=act(t,0,{type:'attack',id:3,target:13});assert.equal(find(t,3).cooldowns.attack,7000);
 let shield=create();shield=act(shield,0,{type:'defend',id:3,target:2});assert.equal(find(shield,3).cooldowns.defend,16000);
 assert.equal(find(s,1).cooldowns.basic,A.skills(1,s).basic.cadence+50);
 console.log('PASS actual committed Circle Parry/attack, Moon attack and Triangle Charge/Shield cooldown timestamps, unchanged free basic cadence.');
}
{
 let s=create({difficulty:'hard',cpuSides:[1]});find(s,11).hp=30;const before=find(s,11).hp;s=run(s,500);assert.equal(find(s,11).hp,before+24);assert(s.events.some(e=>e.type==='heal'&&e.actor===12&&e.target===11));assert.equal(find(s,12).cooldowns.defend,18500);assert.equal(s.charges[1],61);
 // 1v1 Moon still has a legal self-target and valid cooldown state.
 let duel=create({duelShape294:2});find(duel,2).hp=40;duel=act(duel,0,{type:'defend',id:2});assert.equal(find(duel,2).hp,64);assert(A.valid(duel));
 console.log('PASS actual CPU wounded ally heal and legal solo self-heal.');
}
