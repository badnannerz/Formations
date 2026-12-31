const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),find=(s,id)=>A.find(s,id),base={rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,melee299:true,cpuSides:[]},create=(opts={})=>A.create(19,{...base,...opts});
function run(s,ms,chunk=50){for(let r=ms;r>0;){const dt=Math.min(r,chunk);s=A.tick(s,dt);assert(s&&A.valid(s));r-=dt;}return s;}
function set(s,pos){for(const [id,x,y] of pos)Object.assign(find(s,id),{x,y});assert(A.valid(s));return s;}
function act(s,side,a){const r=A.act(s,side,a);assert(r,JSON.stringify([a,A.preview(s,side,a)]));assert(A.valid(r.state));return r.state;}
const circle=()=>set(create({duelShape294:1}),[[1,25,50],[11,35,50]]);
{
 const s=circle(),old=A.create(19,{...base,melee299:undefined,duelShape294:1});assert(A.valid(old)&&A.valid(s));assert.equal(A.skills(1,old).basic.delay,600);assert.equal(A.skills(3,old).basic.delay,900);assert(!Object.hasOwn(old,'projectiles299'));
 for(const shape of [1,3]){const p=A.skills(shape,s),q=A.skills(shape,old);assert.equal(p.basic.delay,100);assert.equal(p.basic.speed,45);assert.equal(p.basic.width,1.25);assert.deepEqual([p.basic.range,p.basic.damage,p.basic.cadence],[q.basic.range,q.basic.damage,q.basic.cadence]);assert.deepEqual(clean(p.attack),clean(q.attack));assert.deepEqual(clean(p.defend),clean(q.defend));}
 assert.deepEqual(clean(A.skills(2,s)),clean(A.skills(2,old)));assert.equal(A.create(19,{melee299:false}),null);assert(!A.valid({...s,melee299:false}));assert(!A.valid({...s,projectiles299:undefined}));
 let far=set(create({duelShape294:1}),[[1,25,50],[11,35.1,50]]);far=run(far,400);assert.equal(far.pendingAttacks.length,0);assert.equal(far.projectiles299.length,0);assert.equal(far.charges[0],100);
 console.log('PASS fresh-only basic profiles, range/damage/cadence retained, Moon and specials unchanged.');
}
{
 let s=circle();s=run(s,50);assert.equal(s.pendingAttacks.length,2);const a=s.pendingAttacks.find(a=>a.actor===1);assert(a.melee299&&a.kind==='line'&&a.width===1.25);assert.equal(a.impactAt,150);assert.equal(find(s,1).cooldowns.basic,2250);assert.equal(s.charges[0],100);
 s=run(s,100);assert.equal(s.projectiles299.length,2);const p=s.projectiles299.find(a=>a.actor===1);assert.deepEqual([p.originX,p.x,p.px,p.speed,p.launchAt],[25,35,25,45,150]);assert.equal(find(s,11).hp,80);const checkpoint=clean(s);
 s=run(s,50);assert.equal(s.projectiles299.find(a=>a.actor===1).px,27.25);assert.deepEqual(clean(run(s,500,17)),clean(run(checkpoint,550,100)));
 // Movement immediately AFTER visible launch cannot erase or redirect shot.
 s=act(s,0,{type:'move',id:1,x:15,y:50});assert(s.projectiles299.some(a=>a.actor===1&&a.originX===25&&a.x===35));s=run(s,400);assert.equal(find(s,11).hp,70);assert(s.events.some(e=>e.type==='hit'&&e.actor===1&&e.attackId===p.id&&e.damage===10&&e.collision299.x===33.75&&e.collision299.y===50));assert(s.charges[0]<100);assert.equal(find(s,1).cooldowns.basic,2250);
 // Before launch movement cancels that windup immediately, without extra cost
 // or cadence refund, while the opponent's separate projectile is unaffected.
 let pre=run(circle(),50);const id=pre.pendingAttacks.find(a=>a.actor===1).id;pre=act(pre,0,{type:'move',id:1,x:15,y:50});assert(!pre.pendingAttacks.some(a=>a.id===id));assert(pre.events.some(e=>e.type==='interrupt'&&e.attackId===id&&e.reason==='moved before launch'));assert.equal(pre.charges[0],100);pre=run(pre,450);assert.equal(find(pre,11).hp,80);assert.equal(find(pre,1).cooldowns.basic,2250);
 // Actual target moves perpendicular after launch, narrowly misses the blade.
 let dodge=run(circle(),150);const shot=dodge.projectiles299.find(a=>a.actor===1);dodge=act(dodge,1,{type:'move',id:11,x:35,y:65});dodge=run(dodge,400);assert.equal(find(dodge,11).hp,80);assert(dodge.events.some(e=>e.type==='miss'&&e.attackId===shot.id));
 console.log('PASS 100ms windup, visible fixed launch and swept position, actual post-launch move/hit, prelaunch cancel and perpendicular dodge.');
}
{
 // Two legal enemies can be in former circle AoE proximity, but only actual
 // first swept contact resolves. Synthetic postlaunch positional arrangement
 // models a crossing body; it remains valid and the endpoint is unchanged.
 let s=set(create(),[[1,25,50],[11,35,50],[12,85,50],[2,5,15]]);s=run(s,150);const p=s.projectiles299.find(a=>a.actor===1);assert(p);
 s=set(s,[[12,30,50]]);s=run(s,400);const hits=s.events.filter(e=>e.type==='hit'&&e.attackId===p.id);assert.equal(hits.length,1);assert.equal(hits[0].target,12);assert.equal(find(s,11).hp,80);assert.equal(find(s,12).hp,80);assert(!s.projectiles299.some(a=>a.id===p.id));
 // Endpoint clipping/range legality: target moves beyond original basic range
 // during windup; launch aims at current position but clips native range.
 let q=run(circle(),50);q=act(q,1,{type:'move',id:11,x:42,y:50});q=run(q,100);const proj=q.projectiles299.find(a=>a.actor===1);assert(proj&&proj.x===35);q=run(q,400);assert(q.events.some(e=>e.type==='miss'&&e.attackId===proj.id));assert.equal(find(q,11).hp,80);
 console.log('PASS first legal single swept victim, fixed endpoint and native range escape (no area damage).');
}
{
 let s=run(circle(),150),shot=s.projectiles299.find(a=>a.actor===1),p=A.preview(s,1,{type:'defend',id:11});assert(p.ok);assert.equal(p.incoming,shot.id);s=act(s,1,{type:'defend',id:11});assert.equal(s.charges[1],76);s=run(s,400);assert.equal(find(s,11).hp,80);assert(s.events.some(e=>e.type==='parry-block'&&e.attackId===shot.id&&e.actor===11));assert.equal(find(s,11).parry,null);
 let dodge=run(circle(),150);dodge=act(dodge,1,{type:'move',id:11,x:35,y:65});assert.equal(A.preview(dodge,1,{type:'defend',id:11}).ok,false,'projected actual collision is a miss');
 let q=run(circle(),50);assert(A.preview(q,1,{type:'defend',id:11}).ok,'pending windup preview');q=act(q,0,{type:'move',id:1,x:15,y:50});assert.equal(A.preview(q,1,{type:'defend',id:11}).ok,false,'canceled windup no longer threatens');
 console.log('PASS actual projectile collision Parry, preview excludes dodged or canceled projectile.');
}
{
 // Real Triangle charge contact can occur on the victim's release tick or
 // one tick after release. In the first case no projectile ever launches;
 // in the second, already launched flight still hits through caster stun.
 for(const d of [15,16]){let s=set(create(),[[3,25,50],[11,25+d,50],[2,5,15]]);s=act(s,0,{type:'attack',id:3,target:11});s=run(s,2000);const windup=s.events.find(e=>e.type==='telegraph'&&e.actor===11&&e.basic);assert(windup);const stun=s.events.find(e=>e.type==='stun'&&e.target===11);assert(stun);const launch=s.events.find(e=>e.type==='projectile-launch'&&e.attackId===windup.attackId);
  if(d===15){assert(!launch);assert(s.events.some(e=>e.type==='interrupt'&&e.attackId===windup.attackId));}
  else {assert(launch&&launch.time<stun.time);assert(s.events.some(e=>e.type==='hit'&&e.attackId===windup.attackId&&e.time>=stun.time));assert(!s.events.some(e=>e.type==='interrupt'&&e.attackId===windup.attackId));}
 }
 console.log('PASS actual stun before release cancels, launched projectile survives later stun and hits.');
}
{
 for(const shape of [1,2,3])for(const difficulty of ['beginner','hard']){let s=create({duelShape294:shape,difficulty,cpuSides:[0,1]});for(let i=0;i<3000&&s.winner===null;i++)s=run(s,100,100);assert.notEqual(s.winner,null,'CPU mirror must conclude');assert.equal(s.projectiles299.length,0);assert(A.valid(clean(s)));console.log('PASS deterministic fresh native 1v1',shape,difficulty,s.time,s.winner);}
 let old=A.create(19,{...base,melee299:undefined,duelShape294:1});old=set(old,[[1,25,50],[11,35,50]]);old=run(old,50);assert(old.pendingAttacks.every(a=>a.kind==='circle'));old=run(old,600);assert.equal(find(old,11).hp,70);assert(!Object.hasOwn(old,'projectiles299'));
 console.log('PASS old saved melee remains original delayed circle behavior.');
}
