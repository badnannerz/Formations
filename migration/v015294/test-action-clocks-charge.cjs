const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),find=(s,id)=>A.find(s,id),seed=91;
const create=(opts={})=>A.create(seed,{rules292:true,stun294:true,cpuSides:[],...opts}),act=(s,side,a)=>{const r=A.act(s,side,a);assert(r,JSON.stringify([a,A.preview(s,side,a)]));assert(A.valid(r.state));return r.state;};
function run(s,ms,chunk=50){for(let r=ms;r>0;){const dt=Math.min(r,chunk);s=A.tick(s,dt);assert(s&&A.valid(s));r-=dt;}return s;}
function set(s,positions){for(const [id,x,y] of positions){const u=find(s,id);u.x=x;u.y=y;}assert(A.valid(s));return s;}
function until(s,test,limit=5000){for(let t=0;t<=limit;t+=50){if(test(s))return s;s=run(s,50);}throw Error('Condition not reached');}
const special=(s,id=3,target=13)=>act(s,find(s,id).side,{type:'attack',id,target});
{
 let s=set(create({duelShape294:3}),[[3,25,50],[13,43,50]]);const p=A.preview(s,0,{type:'attack',id:3,target:13});
 assert.deepEqual([p.cost,p.skill.damage,p.skill.delay,p.skill.chargeSpeed,p.skill.stunMs],[36,24,1200,42,1500]);assert(p.geometry.charge294);s=special(s);assert.equal(s.charges[0],64);assert.equal(find(s,3).cooldowns.attack,3500);
 assert.equal(A.preview(s,0,{type:'move',id:3,x:30,y:60}).ok,false);s=run(s,1150);assert.equal(find(s,3).x,25);assert.equal(find(s,13).hp,100);s=run(s,50);assert(find(s,3).charge294);assert.equal(find(s,3).x,25);
 s=run(s,100);assert.equal(find(s,3).x,29.2);assert.equal(find(s,13).hp,100);const checkpoint=clean(s);assert(A.valid(checkpoint));assert.deepEqual(clean(run(s,550,50)),clean(run(checkpoint,550,17)));
 s=until(s,q=>find(q,13).stunUntil294>q.time);const t=s.time,v=find(s,13),hit=s.events.find(e=>e.type==='hit'&&e.actor===3&&!e.basic);
 assert.equal(hit.damage,24);assert.equal(v.hp,76);assert.equal(v.x,50);assert.equal(v.stunUntil294,t+1500);assert.equal(A.preview(s,1,{type:'move',id:13,x:65,y:50}).ok,false);assert.equal(A.preview(s,1,{type:'attack',id:13,target:3}).ok,false);assert.equal(A.preview(s,1,{type:'defend',id:13,target:13}).ok,false);
 const pending=s.events.filter(e=>e.actor===13&&e.type==='telegraph').map(e=>e.attackId),interrupted=s.events.filter(e=>e.type==='interrupt'&&e.target===13);assert(interrupted.some(e=>e.kind==='attack'&&pending.includes(e.attackId)));assert.equal(find(s,13).cooldowns.basic,s.events.find(e=>e.type==='telegraph'&&e.actor===13&&e.basic).time+A.skills(3,s).basic.cadence,'interrupted actual basic kept its cooldown');
 s=run(s,1500);assert.equal(find(s,13).stunUntil294,undefined);assert(s.events.some(e=>e.type==='stun-expired'&&e.actor===13&&e.time===t+1500));assert(A.preview(s,1,{type:'move',id:13,x:65,y:50}).ok);
 console.log('PASS visible real-time windup and actual fast swept trajectory, contact damage, forward knockback, stun, cancelled basic and exact save/reload.');
}
{
 // Moving target can avoid charge entirely; no phantom line hit or stun.
 let miss=set(create({duelShape294:3}),[[3,25,50],[13,43,50]]);miss=special(miss);miss=act(miss,1,{type:'move',id:13,x:43,y:65});miss=run(miss,1800);assert.equal(find(miss,13).hp,100);assert.equal(find(miss,13).stunUntil294,undefined);assert(miss.events.some(e=>e.type==='miss'&&e.actor===3&&!e.basic));assert.equal(find(miss,3).x,43);
 // Hit late-moving victim and stop its actual movement, without refund.
 let move=set(create({duelShape294:3}),[[3,25,50],[13,43,50]]);move=special(move);move=run(move,1000);move=act(move,1,{type:'move',id:13,x:70,y:50});const paid=move.charges[1];move=until(move,q=>find(q,13).stunUntil294>q.time);assert.equal(find(move,13).moving,null);assert(move.events.some(e=>e.type==='interrupt'&&e.target===13&&e.kind==='movement'));assert(move.charges[1]<100);assert(move.charges[1]>paid,'only ordinary regen during movement, no refund');
 // Two adjacent targets in swept contact are damaged each once.
 let multi=set(create(),[[3,25,50],[11,43,47.5],[12,43,52.5],[13,85,73]]);multi=act(multi,0,{type:'attack',id:3,x:43,y:50});multi=run(multi,1800);assert.equal(find(multi,11).hp,56);assert.equal(find(multi,12).hp,66);assert(multi.events.filter(e=>e.type==='hit'&&e.actor===3&&!e.basic).length===2);assert(multi.events.filter(e=>e.type==='knockback').every(e=>e.distance<=7));
 // Friendly collision and world boundary stop at safe legal positions.
 let block=set(create(),[[3,25,50],[2,34,50],[13,43,50]]);block=special(block);block=run(block,1800);assert(!block.events.some(e=>e.type==='hit'&&e.actor===3&&!e.basic));assert(block.events.some(e=>e.type==='charge-end'&&e.reason==='ally-block'));assert(A.distance(find(block,3),find(block,2))>=5-1e-4);
 let edge=set(create({duelShape294:3}),[[3,76,50],[13,96,50]]);edge=special(edge);edge=run(edge,1800);assert.equal(find(edge,13).hp,76);assert(find(edge,13).x<=97);assert(A.distance(find(edge,3),find(edge,13))>=5-1e-4);assert(edge.events.some(e=>e.type==='charge-end'&&e.reason==='collision'));
 console.log('PASS actual dodge, interrupted movement, multiple once-only contacts, allies/boundary blocking and no overlap.');
}
{
 // Future special windup is interrupted; a same-tick released basic remains
 // due and resolves, while committed energy/cooldown remains paid.
 let s=set(create(),[[3,25,50],[12,43,50],[11,85,27],[13,85,73]]);s=special(s,3,12);s=run(s,1000);s=act(s,1,{type:'attack',id:12,target:3});const paidCd=find(s,12).cooldowns.attack,windup=s.pendingAttacks.find(a=>a.actor===12&&!a.basic).id,pre=s.charges[1];
 s=until(s,q=>find(q,12).stunUntil294>q.time);assert(!s.pendingAttacks.some(a=>a.id===windup));assert(s.events.some(e=>e.type==='interrupt'&&e.attackId===windup&&e.kind==='attack'));assert.equal(find(s,12).cooldowns.attack,paidCd);assert(s.charges[1]>pre&&s.charges[1]<100);
 const hitTime=s.time,due=s.events.filter(e=>e.actor===12&&e.type==='telegraph'&&e.basic).find(e=>e.geometry.impactAt===hitTime);assert(due,'fixture must exercise same-tick due basic');assert(s.events.some(e=>['hit','miss'].includes(e.type)&&e.attackId===due.attackId));assert(!s.events.some(e=>e.type==='interrupt'&&e.attackId===due.attackId));
 // Opposing already-active charge is interrupted on contact, no repeated damage.
 let clash=set(create({duelShape294:3}),[[3,25,50],[13,43,50]]);clash=special(clash);clash=special(clash,13,3);clash=run(clash,1600);assert(clash.events.some(e=>e.type==='interrupt'&&e.kind==='charge'));assert(clash.events.filter(e=>e.type==='hit'&&!e.basic).length===1);assert(A.distance(find(clash,3),find(clash,13))>=5-1e-4);
 // Practice dummy contact tests actual stun but position remains stationary.
 let practice=create({practice293:true});practice=act(practice,0,{type:'move',id:3,x:45,y:73});practice=run(practice,5000);practice=special(practice);practice=run(practice,1800);assert.equal(find(practice,13).x,60);assert(find(practice,13).hp<100);assert(practice.events.some(e=>e.type==='stun'&&e.target===13));assert.equal(practice.winner,null);
 console.log('PASS future special interruption/paid resources, same-tick due attack rule, practice immovable dummy contact.');
}
{
 let legacy=A.create(seed,{rules292:true,cpuSides:[],duelShape294:3});legacy=set(legacy,[[3,25,50],[13,43,50]]);legacy=special(legacy);legacy=run(legacy,1500);assert.equal(find(legacy,3).x,25);assert.equal(find(legacy,13).hp,76);assert.equal(find(legacy,13).stunUntil294,undefined);assert(!legacy.events.some(e=>e.type==='charge-start'));
 const q=create();assert(!A.valid({...q,stun294:false}));const bad=clean(q);bad.units[0].stunUntil294=2000;assert(!A.valid(bad));
 for(const shape of [1,2,3]){let m=create({duelShape294:shape,difficulty:'beginner',cpuSides:[0,1]});for(let i=0;i<3000&&m.winner===null;i++)m=run(m,100,100);assert.notEqual(m.winner,null);console.log('PASS complete fresh CPU solo',shape,m.time,m.winner);}
 console.log('PASS markerless historical stationary line; new save shape and full duel outcomes deterministic.');
}
