const assert=require('node:assert/strict'),vm=require('vm'),fs=require('fs'),path=require('path'),crypto=require('node:crypto');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,C=JSON.parse.bind(JSON),clean=x=>C(JSON.stringify(x)),seed=42;
const create=(opts={})=>A.create(seed,opts),find=(s,id)=>A.find(s,id),act=(s,side,a)=>{const out=A.act(s,side,a);assert(out,JSON.stringify([a,A.preview(s,side,a)]));return out.state;};
function run(s,ms,chunk=50){for(let remaining=ms;remaining>0;){const dt=Math.min(remaining,chunk);s=A.tick(s,dt);assert(A.valid(s));remaining-=dt;}return s;}
function mirror(difficulty,rules292){let s=create({cpuSides:[0,1],difficulty,...(rules292?{rules292:true}:{})}),seq=0,stats={move:0,defend:0,parry:0,miss:0,hit:0,special:0};
 for(let i=0;i<3000&&s.winner===null;i++){s=A.tick(s,100);assert(A.valid(s));for(const e of s.events.filter(e=>e.seq>seq)){if(e.type==='move'||e.type==='defend'||e.type==='miss'||e.type==='hit')stats[e.type]++;if(e.type==='parry-ready')stats.parry++;if(e.type==='telegraph'&&!e.basic)stats.special++;}seq=s.seq;}
 assert.notEqual(s.winner,null,'complete deterministic duel');return {time:s.time,winner:s.winner,stats};
}
{
 let legacy=create({cpuSides:[0,1]}),hard=create({cpuSides:[0,1],difficulty:'hard'});assert.equal(A.difficulty(legacy),'hard');assert.equal(A.difficulty(hard),'hard');assert(!Object.hasOwn(legacy,'difficulty'));assert(!Object.hasOwn(legacy,'rules292'));
 assert.equal(A.create(seed,{difficulty:'unknown'}),null);assert.equal(A.create(seed,{rules292:false}),null);assert(!A.valid({...legacy,difficulty:'unknown'}));assert(!A.valid({...legacy,rules292:false}));
 const snapshots=[];while(legacy.winner===null){legacy=A.tick(legacy,100);hard=A.tick(hard,100);const marker=clean(hard);delete marker.difficulty;assert.deepEqual(clean(legacy),marker);if(legacy.time%1000===0||legacy.winner!==null)snapshots.push(legacy);}
 assert.equal(crypto.createHash('sha256').update(JSON.stringify(snapshots)).digest('hex'),'7d6564824681572567b1d3bdc29ca5b928c07446bb04080bb6fbbd9556858a79','committed .291 historical complete duel snapshot hash');assert.equal(legacy.time,92600);
 console.log('PASS exact old Hard snapshots and explicit Hard/no rules old equivalence.');
}
{
 let old=create({cpuSides:[]}),fresh=create({cpuSides:[],difficulty:'beginner',rules292:true});assert(A.valid(fresh));assert.equal(A.difficulty(fresh),'beginner');assert.equal(A.moveRate(old),.6);assert.equal(A.moveRate(fresh),.9);
 for(const [shape,speed,attack,defend] of [[1,7,33,24],[2,5,36,39],[3,6,36,33]]){const p=A.skills(shape,fresh),prior=A.skills(shape,old);assert.deepEqual([p.speed,p.attack.cost,p.defend.cost],[speed,attack,defend]);assert.deepEqual(clean(p.basic),clean(prior.basic));assert.equal(p.hp,prior.hp);assert.equal(p.attack.damage,prior.attack.damage);assert.equal(p.attack.delay,prior.attack.delay);assert.equal(p.attack.cooldown,prior.attack.cooldown);}
 assert.equal(A.effectiveConfig(fresh).moveChargePerUnit,.9);assert.equal(A.effectiveConfig(fresh).chargePerSecond,9);
 const move={type:'move',id:1,x:71,y:27};assert.deepEqual([A.preview(old,0,move).cost,A.preview(old,0,move).durationMs],[34,4000]);assert.deepEqual([A.preview(fresh,0,move).cost,A.preview(fresh,0,move).durationMs],[51,8000]);
 fresh=act(fresh,0,move);fresh=act(fresh,0,{type:'move',id:2,x:65,y:50});assert.equal(fresh.charges[0],4);fresh=run(fresh,1000);assert.deepEqual([find(fresh,1).x,find(fresh,2).x,fresh.charges[0]],[22,20,13]);fresh=act(fresh,0,{type:'stop',id:1});assert.equal(fresh.charges[0],13);assert.equal(find(fresh,1).x,22);
 let q=create({cpuSides:[],difficulty:'hard',rules292:true});find(q,1).x=25;find(q,11).x=34;q=run(q,50);assert(q.pendingAttacks.some(x=>x.basic));assert.equal(q.charges[0],100);
 const preview=A.preview(q,0,{type:'defend',id:1});assert(preview.ok);assert.equal(preview.cost,24);q=act(q,0,{type:'defend',id:1});assert.equal(q.charges[0],76);q=act(q,1,{type:'attack',id:11});assert.equal(q.charges[1],67);
 console.log('PASS new-only half movement speed, +50% deliberate charge, exact skill UI/engine prices and free basics.');
}
{
 // Same public telegraph and starting state: Hard can react after500ms and
 // escape the lane, Beginner cannot act before2000ms and takes actual damage.
 function fixture(difficulty){let s=create({difficulty,rules292:true});find(s,3).x=25;find(s,3).y=73;find(s,11).x=44;find(s,11).y=73;assert(A.valid(s));s=act(s,0,{type:'attack',id:3,target:11});return run(s,1500);}
 const hard=fixture('hard'),beginner=fixture('beginner');assert.equal(find(hard,11).hp,80);assert.equal(find(beginner,11).hp,56);assert(hard.events.some(e=>e.actor===11&&e.type==='move'&&e.time===500));assert(!beginner.events.some(e=>e.side===1&&['move','defend','parry-ready'].includes(e.type)));assert.equal(beginner.nextCPU[1],2000);
 const def=A.config.cpuDifficulties.beginner;assert.deepEqual([def.decisionMs,def.noticeMinMs,def.noticeMaxMs,def.dodgeChance,def.leadChance],[2000,1000,2000,.3,0]);
 const h=mirror('hard',true),b=mirror('beginner',true);assert(b.stats.move+b.stats.defend+b.stats.parry<h.stats.move+h.stats.defend+h.stats.parry);assert(b.stats.parry<h.stats.parry);
 console.log('PASS slower real public telegraph reaction (Hard dodged 24 damage; Beginner was hit), native full mirrors',JSON.stringify({hard:h,beginner:b}));
}
{
 let s=create({cpuSides:[0,1],difficulty:'beginner',rules292:true});const a=run(s,4321,17),b=run(s,4321,100),saved=clean(a);assert.deepEqual(clean(a),clean(b));assert(A.valid(saved));assert.equal(saved.difficulty,'beginner');assert.equal(saved.rules292,true);assert.deepEqual(clean(run(a,9000,100)),clean(run(saved,9000,50)));
 console.log('PASS deterministic Beginner checkpoint, fractional/integer tick partition and reload.');
}
