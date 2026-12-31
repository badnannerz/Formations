const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clean=x=>JSON.parse(JSON.stringify(x)),seed=88,opts={practice293:true,rules292:true},find=(s,id)=>A.find(s,id);
const fresh=()=>A.create(seed,opts),act=(s,side,a)=>{const out=A.act(s,side,a);assert(out,JSON.stringify([a,A.preview(s,side,a)]));return out.state;};
function run(s,ms,chunk=50){for(let r=ms;r>0;){const dt=Math.min(r,chunk);s=A.tick(s,dt);assert(A.valid(s));r-=dt;}return s;}
{
 let s=fresh(),initial=clean(s);assert(A.valid(s));assert(s.practice293&&s.rules292);assert.equal(s.cpuSides.length,0);assert.equal(A.moveRate(s),.9);assert.deepEqual(clean(s.units.filter(u=>u.side===1).map(u=>[u.id,u.x,u.y,u.hp,u.dummy293])),[[11,60,27,80,true],[12,60,50,90,true],[13,60,73,100,true]]);
 assert.equal(A.preview(s,1,{type:'move',id:11,x:50,y:27}).ok,false);assert.equal(A.act(s,1,{type:'move',id:11,x:50,y:27}),null);assert.equal(A.act(s,1,{type:'attack',id:11,target:1}),null);
 s=run(s,20000);assert.equal(s.events.length,0);assert.equal(s.pendingAttacks.length,0);assert.deepEqual(clean(s.units),initial.units);assert.equal(s.winner,null);assert.equal(A.create(seed,{practice293:false}),null);assert.equal(A.valid({...s,practice293:false}),false);
 console.log('PASS actual practice rules, stationary marked dummies and no retal/CPU/basic attacks even after20s.');
}
{
 let s=fresh();s=act(s,0,{type:'move',id:1,x:52,y:27});s=act(s,0,{type:'move',id:2,x:31,y:50});s=act(s,0,{type:'move',id:3,x:51,y:73});
 s=run(s,6500);assert.equal(find(s,1).x,52);assert.equal(find(s,2).x,31);assert.equal(find(s,3).x,51);
 assert(s.events.some(e=>e.type==='telegraph'&&e.side===0&&e.basic));assert(!s.events.some(e=>e.side===1&&e.type==='telegraph'));
 // All the practice recruits use the actual attack, charge and hit pathways.
 s=act(s,0,{type:'attack',id:1});assert(s.pendingAttacks.some(a=>a.actor===1&&!a.basic));s=act(s,0,{type:'attack',id:2,target:12});assert(s.pendingAttacks.some(a=>a.actor===2&&!a.basic));
 let seq=0,ko=0,reset=0,checkpoint=null;
 for(let i=0;i<1800;i++){s=run(s,50);for(const e of s.events.filter(e=>e.seq>seq)){if(e.type==='ko'&&e.dummy293)ko++;if(e.type==='dummy-reset')reset++;assert(!(e.type==='telegraph'&&e.side===1),'dummy never attacks');assert(e.type!=='finish','practice never ends');}seq=s.seq;
  if(find(s,11).hp===0&&!checkpoint){checkpoint=clean(s);assert(find(s,11).respawnAt293>s.time);assert.equal(A.preview(s,0,{type:'move',id:1,x:60,y:27}).ok,false,'dead dummy keeps its reserved footprint');}
  if(ko>=6&&reset>=6&&checkpoint)break;
 }
 assert(ko>=6&&reset>=6,'multiple actual dummy KOs and respawns');assert(checkpoint&&A.valid(checkpoint));assert.equal(s.winner,null);assert(s.units.filter(u=>u.side===0).every(u=>u.hp===u.maxHP));
 const remaining=find(checkpoint,11).respawnAt293-checkpoint.time,pre=run(checkpoint,remaining-50);assert.equal(find(pre,11).hp,0);
 const post=run(pre,50);assert.equal(find(post,11).hp,80);assert(post.events.some(e=>e.type==='dummy-reset'&&e.actor===11&&e.time===post.time));
 assert.deepEqual(clean(run(checkpoint,5000,17)),clean(run(clean(checkpoint),5000,100)));
 assert.deepEqual(clean(fresh()),clean(A.create(seed,opts)));assert(fresh().units.every(u=>u.hp===u.maxHP));
 console.log('PASS repeated actual practice hits/KO/2s reset, no match finish or dummy attacks; saved KO exact across reload and reserved footprint. Samples',ko,reset);
}
{
 const ordinary=A.create(seed,{difficulty:'beginner',rules292:true});assert(A.valid(ordinary));assert(!Object.hasOwn(ordinary,'practice293'));assert(ordinary.units.every(u=>!Object.hasOwn(u,'dummy293')));assert(!A.valid({...ordinary,practice293:true}));assert(!A.valid({...fresh(),cpuSides:[1]}));
 console.log('PASS normal duels unchanged/no practice markers; synthetic invalid practice saves rejected.');
}
