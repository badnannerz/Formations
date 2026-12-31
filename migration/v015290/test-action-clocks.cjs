const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),seed=5001;
const find=(s,id)=>A.find(s,id),fresh=()=>A.create(seed,{cpuSides:[]}),apply=(s,side,action)=>{const r=A.act(s,side,action);assert(r,JSON.stringify([action,A.preview(s,side,action)]));assert(A.valid(r.state));return r.state;};
function run(s,ms,chunk=50){while(ms>0){const dt=Math.min(ms,chunk);s=A.tick(s,dt);assert(s&&A.valid(s));ms-=dt;}return s;}
function place(s,positions){for(const [id,x,y] of positions){const u=find(s,id);u.x=x;u.y=y;}assert(A.valid(s));return s;}
{
 let s=fresh(),before=clean(s);assert(A.valid(s));assert.equal(A.skills(1).speed,14);assert.equal(A.skills(3).speed,12);assert.equal(A.skills(2).speed,10);
 // Parallel movement cost upfront; the same charge pool recovers during travel.
 const a={type:'move',id:1,x:71,y:27},b={type:'move',id:2,x:65,y:50},p=A.preview(s,0,a);assert.deepEqual([p.cost,p.durationMs],[34,4000]);
 s=apply(s,0,a);assert.deepEqual(clean(before),clean(fresh()));assert.equal(find(s,1).x,15);assert.equal(s.charges[0],66);assert(find(s,1).moving);
 s=apply(s,0,b);assert.equal(s.charges[0],36);s=run(s,1000);assert.equal(find(s,1).x,29);assert.equal(find(s,2).x,25);assert.equal(s.charges[0],45);
 const pos=find(s,1).x;s=apply(s,0,{type:'stop',id:1});assert.equal(find(s,1).x,pos);assert.equal(s.charges[0],45);assert.equal(find(s,1).moving,null);assert(find(s,2).moving);s=run(s,1000);assert.equal(find(s,1).x,pos);assert.equal(find(s,2).x,35);assert.equal(s.charges[0],54);
 assert.equal(A.preview(s,0,{type:'move',id:3,x:35,y:50}).ok,false);assert.equal(A.preview(s,0,{type:'move',id:3,x:12,y:105}).ok,false);
 assert.equal(A.act(s,1,{type:'move',id:3,x:45,y:73}),null);
 // Two crossing paths cannot tunnel through each other or reserve the same endpoint.
 let q=place(fresh(),[[1,20,20],[2,20,40],[3,10,70],[11,85,20],[12,85,50],[13,85,75]]);
 q=apply(q,0,{type:'move',id:1,x:40,y:40});assert.equal(A.preview(q,0,{type:'move',id:2,x:40,y:40}).ok,false);q=apply(q,0,{type:'move',id:2,x:40,y:20});q=run(q,3500);assert(q.events.some(e=>e.type==='stop'&&e.reason==='collision'));assert(A.distance(find(q,1),find(q,2))>=A.config.unitRadius*2-1e-4);
 console.log('PASS actual continuous speed, shared charge, paid stop, parallel trips, reservation and swept collision.');
}
{
 // A manual Circle special has a fixed impact location; a target that moves
 // after launch dodges both its visible circle and any stationary basic.
 let s=place(fresh(),[[1,25,27],[11,36,27]]);
 const hp=find(s,11).hp,special={type:'attack',id:1},p=A.preview(s,0,special);assert(p.ok);assert.equal(p.geometry.impactAt,600);assert.equal(p.geometry.x,25);assert.equal(p.geometry.radius,11);
 s=apply(s,0,special);assert.equal(find(s,11).hp,hp);assert.equal(s.charges[0],78);assert(s.pendingAttacks.some(a=>a.actor===1&&!a.basic));assert.equal(A.preview(s,0,special).ok,false);
 s=apply(s,1,{type:'move',id:11,x:36,y:42});s=run(s,600);assert.equal(find(s,11).hp,hp);assert(s.events.some(e=>e.type==='miss'&&e.actor===1&&!e.basic));assert.equal(find(s,11).x,36);assert(find(s,11).y>43-10);
 // Same shot with stationary target lands after 600ms, not beforehand.
 let t=place(fresh(),[[1,25,27],[11,36,27]]);t=apply(t,0,special);t=run(t,550);assert.equal(find(t,11).hp,hp);t=run(t,50);assert.equal(find(t,11).hp,47.6);assert(t.events.some(e=>e.type==='hit'&&e.actor===1&&e.damage===32.4));
 let multi=place(fresh(),[[1,25,27],[11,34,27],[12,25,36]]);multi=apply(multi,0,{type:'attack',id:1});multi=apply(multi,0,{type:'move',id:1,x:10,y:27});multi=run(multi,600);assert.equal(find(multi,11).hp,47.6);assert.equal(find(multi,12).hp,57.6);assert.equal(multi.events.filter(e=>e.type==='hit'&&e.actor===1&&!e.basic).length,2);
 // Triangle fixed projected line, dodge sideways; Moon fixed area with two
 // enemies in radius, one moves away and the other is hit.
 let q=place(fresh(),[[3,25,73],[13,44,73]]);q=apply(q,0,{type:'attack',id:3,target:13});assert.equal(q.pendingAttacks[0].kind,'line');assert.equal(q.pendingAttacks[0].impactAt,1500);q=apply(q,1,{type:'move',id:13,x:44,y:87});q=run(q,1500);assert.equal(find(q,13).hp,100);
 let m=place(fresh(),[[2,20,50],[11,46,47],[12,46,53]]),aim={type:'attack',id:2,x:46,y:50};m=apply(m,0,aim);assert.equal(m.pendingAttacks[0].radius,8);assert.equal(m.pendingAttacks[0].impactAt,2000);m=apply(m,1,{type:'move',id:11,x:60,y:47});m=run(m,2000);assert.equal(find(m,11).hp,80);assert(find(m,12).hp<90);assert(m.events.some(e=>e.type==='hit'&&e.actor===2&&e.target===12&&!e.basic));
 console.log('PASS fixed Circle, Triangle line and Moon area timing; moved enemies dodge, stationary target takes actual HP loss.');
}
{
 // Defense abilities activate immediately, expire in simulation time, never spend
 // attack cooldown or apply personal damage penalty. Ward affects nearby allies;
 // Triangle shield absorbs actual incoming damage; no self/friendly damage.
 let s=place(fresh(),[[1,25,27],[11,36,27],[12,38,47]]);s=apply(s,1,{type:'defend',id:12});assert.equal(find(s,11).guard.rate,.30);s=apply(s,0,{type:'attack',id:1,target:11});s=run(s,600);assert.equal(find(s,11).hp,57.32);assert.equal(find(s,12).cooldowns.defend,9000);s=run(s,3400);assert.equal(find(s,11).guard,null);
 let q=place(fresh(),[[1,25,27],[11,36,27],[13,39,46]]);q=apply(q,1,{type:'defend',id:13,target:11});assert.equal(find(q,11).shield.amount,18);q=apply(q,0,{type:'attack',id:1,target:11});q=run(q,600);assert.equal(find(q,11).hp,65.6);assert.equal(find(q,11).shield,null);
 let r=fresh();r=apply(r,0,{type:'defend',id:2});assert([1,2,3].every(id=>find(r,id).guard.rate===.30));assert.equal(r.charges[0],74);r=run(r,4000);assert([1,2,3].every(id=>find(r,id).guard===null));
 console.log('PASS unique defenses, actual shield/guard mitigation, absolute cooldown and expiry.');
}
{
 // Basic fire happens without a player action or charge, is telegraphed and
 // does not move a unit. While travelling no basic launches; stop resumes cadence.
 let s=place(fresh(),[[1,25,27],[11,34,27]]);
 s=run(s,50);assert(s.pendingAttacks.some(a=>a.actor===1&&a.basic));assert.equal(s.charges[0],100);assert.equal(find(s,1).hp,80);s=run(s,600);assert.equal(find(s,11).hp,70);assert.equal(s.charges[0],100);
 let m=place(fresh(),[[2,25,50],[12,49,50]]);m=apply(m,0,{type:'move',id:2,x:36,y:50});m=run(m,500);assert(!m.pendingAttacks.some(a=>a.actor===2));const x=find(m,2).x;m=apply(m,0,{type:'stop',id:2});m=run(m,50);assert.equal(find(m,2).x,x);assert(m.pendingAttacks.some(a=>a.actor===2&&a.basic));
 console.log('PASS automatic free basic fire, no chase, actual cooldown, moving suppression and STOP resumes fire.');
}
{
 // Parry only offered for a genuine incoming basic within its short window.
 let s=place(fresh(),[[1,25,27],[11,34,27]]);assert.equal(A.preview(s,0,{type:'parry',id:2}).ok,false);assert.equal(A.preview(s,0,{type:'defend',id:1}).ok,false);s=run(s,50);
 const p=A.preview(s,0,{type:'defend',id:1});assert(p.ok);assert.equal(p.cost,16);s=apply(s,0,{type:'defend',id:1});assert.equal(s.charges[0],84);assert.equal(A.preview(s,0,{type:'defend',id:1}).ok,false);s=run(s,600);assert.equal(find(s,1).hp,80);assert.equal(find(s,11).hp,70);assert(s.events.some(e=>e.type==='parry-block'&&e.actor===1));assert.equal(find(s,1).parry,null);
 // An unconsumed parry expires if the player moves out of the fixed impact;
 // no refund, and no protection versus a special.
 let q=place(fresh(),[[1,25,27],[11,34,27]]);q=run(q,50);q=apply(q,0,{type:'defend',id:1});q=apply(q,0,{type:'move',id:1,x:25,y:43});q=run(q,800);assert(q.events.some(e=>e.type==='parry-expired'&&e.actor===1));assert.equal(find(q,1).parry,null);
 let r=place(fresh(),[[1,25,27],[11,36,27]]);r=apply(r,1,{type:'attack',id:11});assert.equal(A.preview(r,0,{type:'defend',id:1}).ok,false);r=run(r,600);assert.equal(find(r,1).hp,47.6);
 // One token blocks one actual hit even when two basics resolve simultaneously.
 let m=place(fresh(),[[1,25,27],[11,34,27],[13,25,36]]);m=run(m,50);assert(A.preview(m,0,{type:'defend',id:1}).ok);m=apply(m,0,{type:'defend',id:1});m=run(m,600);assert.equal(find(m,1).hp,80);m=run(m,300);assert.equal(find(m,1).hp,69);assert.equal(m.events.filter(e=>e.type==='parry-block'&&e.actor===1).length,1);
 console.log('PASS conditional basic-impact parry, one block consumed, no reflection or special protection, unused expiry and cooldown.');
}
{
 // Tick partition invariance, saved in-flight positions/cooldowns/telegraphs,
 // CPU respects same rules and concludes a symmetric autonomous fixture.
 let s=A.create(seed,{cpuSides:[0,1]});assert.equal(A.act(s,1,{type:'move',id:11,x:75,y:27}),null);
 const q=run(s,4321,100),r=run(s,4321,17);assert.deepEqual(clean(q),clean(r));let loaded=clean(q);assert(A.valid(loaded));
 let a=run(q,5000,100),b=run(loaded,5000,50);assert.deepEqual(clean(a),clean(b));
 let maxTicks=2000;for(let i=0;i<maxTicks&&a.winner===null;i++)a=run(a,100);
 assert(a.winner===0||a.winner===1||a.winner==='draw');assert.equal(a.pendingAttacks.length,0);assert(a.events.some(e=>e.type==='finish'));assert.equal(A.tick(a,1000),a);assert(a.units.filter(u=>u.side!==a.winner).every(u=>u.hp===0)||a.winner==='draw');
 assert.equal(A.valid({...q,units:[null]}),false);
 console.log('PASS deterministic tick partition/reload and full CPU mirror duel',a.time+'ms', 'winner',a.winner,'events',a.seq);
}
