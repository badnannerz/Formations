const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),find=(s,id)=>A.find(s,id),base={rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,basic300:true,cpuSides:[]},create=(opts={})=>A.create(19,{...base,...opts});
function run(s,ms,chunk=50){for(let r=ms;r>0;){const dt=Math.min(r,chunk);s=A.tick(s,dt);assert(s&&A.valid(s));r-=dt;}return s;}
function set(s,pos){for(const [id,x,y] of pos)Object.assign(find(s,id),{x,y});assert(A.valid(s));return s;}
function act(s,side,a){const r=A.act(s,side,a);assert(r,JSON.stringify([a,A.preview(s,side,a)]));assert(A.valid(r.state));return r.state;}
const circle=()=>set(create({duelShape294:1}),[[1,25,50],[11,35,50]]);
const wedge=()=>set(create(),[[3,25,50],[11,34,50],[12,35,55],[13,36,44],[2,5,15]]);
{
 let s=circle(),old=A.create(19,{...base,basic300:undefined,melee299:true,duelShape294:1});assert(A.valid(s)&&s.basic300&&s.melee299);assert(!Object.hasOwn(old,'basic300'));
 assert.deepEqual(clean(A.skills(1,s).basic.shotDamage),[3.333,3.333,3.334]);assert.equal(A.skills(1,s).basic.cadence,2200);assert.equal(A.skills(1,s).basic.range,10);assert.equal(A.skills(1,old).basic.kind,'projectile');assert(!A.skills(1,old).basic.burst300);
 assert.equal(A.skills(3,s).basic.kind,'wedge');assert.equal(A.skills(3,s).basic.range,12);assert.equal(A.skills(3,s).basic.cadence,2800);assert.equal(A.skills(3,s).basic.halfAngle,30);assert.equal(A.skills(3,s).basic.collateral,.55);assert.deepEqual(clean(A.skills(2,s)),clean(A.skills(2,old)));for(const shape of [1,2,3]){assert.deepEqual(clean(A.skills(shape,s).attack),clean(A.skills(shape,old).attack));assert.deepEqual(clean(A.skills(shape,s).defend),clean(A.skills(shape,old).defend));}
 assert.equal(A.create(19,{basic300:false}),null);assert(!A.valid({...s,basic300:false}));assert(!A.valid({...s,melee299:undefined}));
 s=run(s,50);const pending=s.pendingAttacks.filter(a=>a.actor===1);assert.deepEqual(clean(pending.map(a=>[a.burst300,a.impactAt,a.damage])),[[1,150,3.333],[2,300,3.333],[3,450,3.334]]);assert.equal(find(s,1).cooldowns.basic,2250);assert.equal(s.charges[0],100);
 s=run(s,100);assert.deepEqual(clean(s.projectiles299.filter(a=>a.actor===1).map(a=>[a.burst300,a.px,a.x])),[[1,25,35]]);const snap=clean(s);s=run(s,500);assert.equal(find(s,11).hp,70);assert.equal(s.charges[0],100);assert.deepEqual(clean(s.events.filter(e=>e.type==='hit'&&e.actor===1).map(e=>[e.burst300,e.damage])),[[1,3.333],[2,3.333],[3,3.334]]);assert.deepEqual(clean(s),clean(run(snap,500,17)));
 console.log('PASS Circle three separately launched real projectiles, exact total10/unchanged free cadence, deterministic save/reload; Moon/specials/old profiles unchanged.');
}
{
 // Move after first or second visible launch cancels only later unreleased rounds.
 for(const [at,launched,damage] of [[150,1,3.333],[300,2,6.666]]){let s=run(circle(),at);const id=s.projectiles299.find(a=>a.actor===1&&a.burst300===launched).id;assert(id);s=act(s,0,{type:'move',id:1,x:15,y:50});assert.equal(s.pendingAttacks.filter(a=>a.actor===1).length,0);assert(s.projectiles299.some(a=>a.id===id));assert.equal(s.charges[0],100);s=run(s,700);assert.equal(find(s,11).hp,Math.round((80-damage)*1000)/1000);assert.equal(s.events.filter(e=>e.type==='projectile-launch'&&e.actor===1).length,launched);assert.equal(find(s,1).cooldowns.basic,2250);}
 let s=run(circle(),150);s=act(s,1,{type:'defend',id:11});s=run(s,500);assert.equal(find(s,11).hp,73.333);assert.equal(s.events.filter(e=>e.type==='parry-block'&&e.actor===11).length,1);assert.equal(s.events.filter(e=>e.type==='hit'&&e.actor===1).length,2);
 // A living target out of native range on a later release does not cause auto
 // retargeting/homing; every still-flying preceding shot completes independently.
 let moving=run(circle(),150);moving=act(moving,1,{type:'move',id:11,x:48,y:50});moving=run(moving,500);assert.equal(moving.events.filter(e=>e.type==='projectile-launch'&&e.actor===1).length,1);assert.equal(find(moving,11).hp,80);
 console.log('PASS move after first/second release, immutable launched trajectories, one-token Parry and out-of-range cancel.');
}
{
 // Actual charge contact interrupts unreleased follow-up shots; if it kills the
 // Circle, an already launched projectile persists while other teammates live.
 for(const lethal of [false,true]){let s=set(create(),[[3,25,50],[11,41,50],[2,5,15]]);if(lethal)find(s,11).hp=1;s=act(s,0,{type:'attack',id:3,target:11});s=run(s,2100);const first=s.events.find(e=>e.actor===11&&e.type==='projectile-launch');assert(first);assert.equal(first.burst300,1);assert.equal(s.events.filter(e=>e.actor===11&&e.type==='projectile-launch').length,1);assert(s.events.filter(e=>e.type==='interrupt'&&e.target===11&&e.basic).length>=2);assert(s.events.some(e=>e.type==='hit'&&e.actor===11&&e.attackId===first.attackId));if(lethal)assert.equal(find(s,11).hp,0);else assert(s.events.some(e=>e.type==='stun'&&e.target===11));}
 console.log('PASS actual stun and KO cancel only unreleased burst projectiles, launched first shot still hits.');
}
{
 let s=wedge();s=run(s,50);const a=s.pendingAttacks.find(a=>a.actor===3&&a.wedge300);assert(a);assert.deepEqual([a.kind,a.range,a.halfAngle,a.target300,a.impactAt],['wedge',12,30,11,150]);assert(A.attackContains(a,find(s,11)));assert(A.attackContains(a,find(s,12)));assert(!A.attackContains(a,find(s,13)));assert(!A.attackContains(a,{x:25,y:60}));assert(!A.attackContains(a,{x:38,y:50}));
 s=run(s,100);const impacts=s.events.filter(e=>e.type==='hit'&&e.actor===3&&e.attackId===a.id);assert.equal(impacts.length,2);assert.deepEqual(clean(impacts.map(e=>[e.target,e.damage,e.collateral300])),[[11,11,false],[12,6.05,true]]);assert.equal(find(s,11).hp,69);assert.equal(find(s,12).hp,83.95);assert.equal(find(s,13).hp,100);assert.equal(s.charges[0],100);assert.equal(find(s,3).cooldowns.basic,2850);assert(!s.projectiles299.some(p=>p.actor===3), 'wedge is not an area projectile');
 let parry=run(wedge(),50);assert(A.preview(parry,1,{type:'defend',id:11}).ok);parry=act(parry,1,{type:'defend',id:11});parry=run(parry,100);assert.equal(find(parry,11).hp,80);assert.equal(find(parry,12).hp,83.95);assert(parry.events.some(e=>e.type==='parry-block'&&e.actor===11&&e.wedge300));
 let dodge=set(create({duelShape294:3}),[[3,25,50],[13,36.9,50]]);dodge=run(dodge,50);dodge=act(dodge,1,{type:'move',id:13,x:50,y:50});dodge=run(dodge,100);assert.equal(find(dodge,13).hp,100);assert(dodge.events.some(e=>e.type==='miss'&&e.actor===3&&e.wedge300));assert(!dodge.events.some(e=>e.type==='hit'&&e.actor===3&&e.wedge300));
 console.log('PASS fixed actual Triangle wedge primary11/collateral6.05, exact angle/range, no AoE outside fan, Parry and real target dodge.');
}
{
 for(const shape of [1,2,3])for(const difficulty of ['beginner','hard']){let s=create({duelShape294:shape,difficulty,cpuSides:[0,1]});for(let i=0;i<3000&&s.winner===null;i++)s=run(s,100,100);assert.notEqual(s.winner,null);assert(A.valid(clean(s)));console.log('PASS native Basic300 solo CPU mirror',shape,difficulty,s.time,s.winner);}
 let old=A.create(19,{...base,basic300:undefined,melee299:true,duelShape294:3});old=set(old,[[3,25,50],[13,36,50]]);old=run(old,50);assert(old.pendingAttacks.every(a=>a.melee299&&!a.wedge300));assert.equal(old.pendingAttacks.length,2);old=run(old,400);assert.equal(find(old,13).hp,89);
 console.log('PASS old .299 stored single projectile remains exact, new mirrors terminate deterministically.');
}
