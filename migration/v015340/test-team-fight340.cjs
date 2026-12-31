const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,find=(s,id)=>A.find(s,id),clone=s=>JSON.parse(JSON.stringify(s));
function make(w=100,fresh=true){const s=A.create(123,{teamFight305:true,...(fresh?{rules340:true}:{rules339:true}),worldWidth335:w,teamRoster310:[13],cpuSides:[]});assert(A.valid(s));return s;}
function tick(s,n){for(let i=0;i<n;i+=50){s=A.tick(s,50);assert(A.valid(s));}return s;}
for(const w of [100,216.41,222.087]){
 let s=make(w),old=make(w,false),a=clone(A.skills(13,s)),b=clone(A.skills(13,old));assert.equal(a.defend.range,40);assert.equal(b.defend.range,25);b.defend.range=40;assert.deepEqual(a,b);assert.deepEqual(clone(A.effectiveConfig(s).profiles[13]),a);
 for(let n=1;n<=20;n++)if(n!==13)assert.deepEqual(clone(A.skills(n,s)),clone(A.skills(n,old)));
 for(const x of [s,old]){Object.assign(find(x,33),{x:30,y:50});Object.assign(find(x,43),{x:70,y:50});for(const u of x.units)u.cooldowns.basic=100000;assert(A.valid(x));}
 assert(!A.preview(old,0,{type:'defend',id:33,x:70,y:50}).ok);assert(A.preview(s,0,{type:'defend',id:33,x:70,y:50}).ok);assert(!A.preview(s,0,{type:'defend',id:33,x:70.01,y:50}).ok);assert(!A.preview(s,0,{type:'defend',id:33,x:w+1,y:50}).ok);
 const r=A.act(s,0,{type:'defend',id:33,x:70,y:50});assert(r&&A.valid(r.state));s=r.state;assert.equal(s.exposeZones326[0].x,70);assert.equal(s.exposeZones326[0].until,5000);assert.equal(find(s,33).cooldowns.defend,12000);s=tick(s,5000);assert.equal(find(s,43).hp,65);assert.equal(s.events.filter(e=>e.type==='expose-tick326').length,5);assert(!s.exposeZones326.length);
}
let cpu=A.create(123,{teamFight305:true,rules340:true,worldWidth335:216.41,teamRoster310:[13],cpuSides:[0]});Object.assign(find(cpu,33),{x:50,y:50});Object.assign(find(cpu,43),{x:85,y:50});for(const u of cpu.units){u.cooldowns.basic=100000;u.cooldowns.attack=100000;}assert(A.valid(cpu));cpu=tick(cpu,500);assert(cpu.exposeZones326.some(z=>z.owner===33&&z.x===85),'CPU uses new placement range at 35');
console.log('PASS Expose placement 25→40 only, native legal boundary, world geometry, exactly 5 ticks and unchanged 12s cooldown, all other profiles and legacy exact.');
