const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,f=(s,id)=>A.find(s,id),clone=s=>JSON.parse(JSON.stringify(s)),near=(a,b,t=.12)=>assert(Math.abs(a-b)<=t,a+' != '+b);
function create(opts={},fresh=true){return A.create(123,{teamFight305:true,rules344:true,...(fresh?{rules345:true}:{}),worldWidth335:216.41,teamRoster310:[1],enemyRoster321:[2],cpuSides:[],...opts});}
function make(opts={},fresh=true){const s=create(opts,fresh);assert(s&&A.valid(s));for(const u of s.units)if(!u.dummy293)u.cooldowns.basic=100000;return s;}
function pos(s,id,x,y){Object.assign(f(s,id),{x,y});}
function tick(s,ms,real=true){let left=ms;while(left>0){const n=Math.min(20,left);s=A.tick(s,n*(real?A.combatRate345(s):1));assert(s&&A.valid(s),'invalid at '+s?.time);left-=n;}return s;}
function act(s,side,a){const r=A.act(s,side,a);assert(r&&A.valid(r.state),JSON.stringify(a));return r.state;}
const s=make();assert.equal(s.movePct345,100);assert.equal(s.combatPct345,100);assert.equal(A.combatRate345(s),1.25);assert.equal(A.movementRate345(s),1.6);assert(A.valid(clone(s)));
for(const p of [0,49,51,201,NaN,'100',null,100.5]){assert.equal(create({movePct345:p}),null);assert.equal(create({combatPct345:p}),null);}
assert.equal(create({combatPct345:100},false),null);assert.equal(A.create(123,{rules345:true}),null);for(const patch of [{rules345:false},{combatPct345:51},{movePct345:201},{rules344:false}])assert(!A.valid({...s,...patch}));
const h=make({speed305:200},false);assert.equal(A.combatRate345(h),2);assert.equal(A.movementRate345(h),1);assert(!A.valid({...h,movePct345:100}));
for(let shape=1;shape<=20;shape++){assert.deepEqual(clone(A.skills(shape,s)),clone(A.skills(shape,h)));}
for(const movePct345 of [50,100,200])for(const combatPct345 of [50,100,200]){
 let x=make({movePct345,combatPct345});pos(x,1,30,50);pos(x,12,190,50);assert.equal(A.combatRate345(x),1.25*combatPct345/100);near(A.unitSpeed(x,f(x,1))*A.combatRate345(x),10.5*2*movePct345/100,.00001);x=act(x,0,{type:'move',id:1,x:150,y:50});x=tick(x,2000);near(f(x,1).x-30,42*movePct345/100,.15);assert(A.valid(clone(x)));
 let g=make({teamRoster310:[1,2],enemyRoster321:[2,3],movePct345,combatPct345});pos(g,1,30,40);pos(g,2,30,60);pos(g,12,190,40);pos(g,13,190,60);g=act(g,0,{type:'group-move',ids:[1,2],x:150,y:50});g=tick(g,2000);near(f(g,1).x,30+30*movePct345/100,.3);near(f(g,2).x,f(g,1).x);assert(A.valid(clone(g)));
 let fo=make({movePct345,combatPct345});pos(fo,1,30,50);pos(fo,12,190,50);fo=act(fo,0,{type:'focus',ids:[1],target:12});fo=tick(fo,2000);near(f(fo,1).x-30,42*movePct345/100,.15);assert.equal(f(fo,1).focus334,12);
}
// Legacy 200% pace and fresh 100/100 ordinary walk same distance; fresh default combat independent.
let old=make({speed305:200},false);pos(old,1,30,50);pos(old,12,190,50);old=act(old,0,{type:'move',id:1,x:150,y:50});old=tick(old,2000);near(f(old,1).x,72);
for(const movement of [50,200]){
 let x=make({movePct345:movement,combatPct345:100});pos(x,1,30,50);pos(x,12,190,50);x=act(x,0,{type:'defend',id:1,x:100,y:50});assert.equal(f(x,1).cooldowns.defend,5000);x=tick(x,400);near(f(x,1).x,62);assert(!f(x,1).dash302);assert(!A.preview(x,0,{type:'defend',id:1,x:100,y:50}).ok);x=tick(x,3600);assert(A.preview(x,0,{type:'defend',id:1,x:100,y:50}).ok);
 let a=make({movePct345:movement,combatPct345:100});pos(a,1,30,50);pos(a,12,43,50);f(a,1).cooldowns.basic=0;a=tick(a,200);assert(a.projectiles299.length||a.events.some(e=>e.type==='hit'));assert.equal(f(a,1).cooldowns.basic,2250);
 let c=make({worldWidth335:100,objective310:'capture',movePct345:movement,combatPct345:100});pos(c,1,50,18);pos(c,12,85,85);c=tick(c,2000);assert.equal(c.capture310.heldMs[0],2500);
}
let practice=make({rules342:true,rules329:true,soloPractice329:true,practice293:true,teamRoster310:[10],enemyRoster321:undefined,worldWidth335:100});assert(practice.rules342&&practice.units.some(u=>u.id===99)&&A.valid(practice));practice=tick(practice,2000);assert(A.valid(clone(practice)));
let cpu=make({teamRoster310:[1,2,3],enemyRoster321:[4,5,6],cpuSides:[0,1],movePct345:100,combatPct345:100});cpu=tick(cpu,4000);assert(cpu.events.some(e=>e.type==='move'||e.type==='group-move'));assert(A.valid(clone(cpu)));
console.log('PASS .345 defaults/validation/20 profiles unchanged; real ordinary/group/focus pace independent across 9 slider combinations; legacy 200%; dash/cooldown/basic/capture timings independent of move slider; portrait/wide/practice/CPU valid.');
