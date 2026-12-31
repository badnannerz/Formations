const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,make=(opts={})=>A.create(19,{teamFight305:true,rules306:true,cpuSides:[],...opts}),old=opts=>A.create(19,{teamFight305:true,cpuSides:[],...opts}),f=(s,id)=>A.find(s,id),clone=s=>JSON.parse(JSON.stringify(s));
function tick(s,n){for(let i=0;i<n;i+=50){s=A.tick(s,50);assert(s&&A.valid(s));}return s;}
assert.equal(make().speed305,75);assert.equal(make({speed305:130}).speed305,130);assert.equal(old().speed305,100);assert.equal(A.create(19,{rules306:true}),null);assert.equal(A.valid({...old(),rules306:false}),false);
let s=make();f(s,2).hp=30;f(s,1).hp=30;assert(A.valid(s));assert.equal(A.skills(2,s).defend.excludeSelf,true);const self={type:'defend',id:2,target:2};assert.equal(A.preview(s,0,self).ok,false);assert.equal(A.act(s,0,self),null);
assert.equal(f(s,2).cooldowns.defend,0);const ally={type:'defend',id:2,target:1};assert(A.preview(s,0,ally).ok);s=A.act(s,0,ally).state;assert.equal(f(s,1).hp,54);assert.equal(f(s,2).hp,30);assert.equal(f(s,2).cooldowns.defend,18000);
let lone=make({duelShape294:2});f(lone,2).hp=20;assert(!A.preview(lone,0,self).ok);let prior=old({duelShape294:2});f(prior,2).hp=20;assert(A.preview(prior,0,self).ok);assert.equal(A.act(prior,0,self).state.units[0].hp,44);
console.log('PASS new default speed75 and explicit saved speed; Moon cannot self-heal even in solo, can heal wounded ally, old matches unchanged.');
function rangeSetup(s,d){f(s,1).x=25;f(s,11).x=25+d;f(s,11).cooldowns.basic=5000;assert(A.valid(s));return s;}
let ranged=rangeSetup(make({duelShape294:1}),13);assert.equal(A.skills(1,ranged).basic.range,14);ranged=tick(ranged,150);assert.equal(ranged.projectiles299.length,1);assert.equal(ranged.projectiles299[0].range,14);assert.equal(ranged.projectiles299[0].x,38);
let loaded=clone(ranged);assert(A.valid(loaded));ranged=tick(ranged,850);loaded=tick(loaded,850);assert.deepEqual(clone(ranged),clone(loaded));assert.equal(f(ranged,11).hp,70);assert.equal(ranged.events.filter(e=>e.type==='hit'&&e.basic&&e.actor===1).length,3);
let out=tick(rangeSetup(make({duelShape294:1}),14.01),1000);assert.equal(f(out,11).hp,80);assert.equal(out.events.filter(e=>e.type==='projectile-launch').length,0);
let previous=tick(rangeSetup(old({duelShape294:1}),13),1000);assert.equal(A.skills(1,previous).basic.range,10);assert.equal(f(previous,11).hp,80);
console.log('PASS actual Circle range14 burst hit at distance13, all three damage sum10, >14 miss, valid projectile reload and old range10.');
for(const opts of [{duelShape294:2},{duelPair301:[1,2]},{}]){let cpu=make({...opts,difficulty:'hard',cpuSides:[0,1]});for(let i=0;i<120&&!cpu.winner&&cpu.winner!==0;i++){cpu=tick(cpu,500);assert(!cpu.events.some(e=>e.type==='heal'&&e.actor===e.target));}assert.notEqual(cpu.winner,null);console.log('PASS native CPU mirror, no self heals',JSON.stringify(opts),cpu.time,cpu.winner);}
