const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,clone=s=>JSON.parse(JSON.stringify(s)),find=(s,id)=>A.find(s,id);
function setup(shape,practice,offset,fresh=true,diagonal=false){let s=A.create(111,{teamFight305:true,rules332:true,...(fresh?{rules333:true}:{}),teamRoster310:[shape],...(practice?{practice293:true,rules329:true,soloPractice329:true}:{enemyRoster321:[1]}),cpuSides:[]});assert(s);const [u,v]=s.units;const reach=A.basicRange(s,u)+offset;Object.assign(u,diagonal?{x:v.x-reach*.6,y:v.y-reach*.8}:{x:v.x-reach,y:v.y});for(const target of s.units.slice(1))if(!target.dummy293)target.cooldowns.basic=100000;assert(A.valid(s),shape+" "+practice+" "+offset);return s;}
function tick(s,ms){for(let i=0;i<ms;i+=50){s=A.tick(s,50);assert(s&&A.valid(s));}return s;}
for(let shape=1;shape<=20;shape++)for(const practice of [false,true]){
 const body=practice?3.5:4;
 for(const diagonal of [false,true]){
 let s=setup(shape,practice,body,true,diagonal);const [u,v]=s.units;assert.equal(A.bodyRadius333(s,v),body);assert(A.basicInRange333(s,u,v),shape+' tangent');assert.equal(A.basicReach(s,u,v),A.basicRange(s,u)+body);s=tick(s,50);assert(s.pendingAttacks.some(a=>a.actor===u.id&&a.basic),shape+' acquired');find(s,u.id).cooldowns.basic=100000;s=tick(s,1900);assert(find(s,v.id).hp<v.hp,shape+' impact');assert(A.valid(clone(s)));
 let outside=setup(shape,practice,body+.01,true,diagonal);const [a,b]=outside.units;assert(!A.basicInRange333(outside,a,b));outside=tick(outside,50);assert(!outside.pendingAttacks.some(x=>x.actor===a.id&&x.basic),shape+' outside');
 }}
let old=setup(1,false,4,false);assert.equal(A.bodyRadius333(old,old.units[1]),0);old=tick(old,50);assert.equal(old.pendingAttacks.length,0);
let s=A.create(222,{teamFight305:true,rules333:true,teamRoster310:[2,8,20],enemyRoster321:[1,3,4],cpuSides:[]});for(const u of s.units){u.cooldowns.basic=100000;if(u.side===0)Object.assign(u,{x:5,y:5});}
Object.assign(find(s,8),{x:20,y:50,cooldowns:{basic:0,attack:100000,defend:0}});Object.assign(find(s,11),{x:50,y:50});Object.assign(find(s,13),{x:51.5,y:50});Object.assign(find(s,14),{x:52,y:50});
const r=A.act(s,0,{type:'defend',id:8});assert(r);s=tick(r.state,150);assert(s.events.some(e=>e.type==='zap323'&&e.target===11));assert(s.events.some(e=>e.type==='chain313'&&e.target===13));assert(!s.events.some(e=>e.type==='chain313'&&e.target===14));assert.equal(find(s,8).rangeStacks313,1);
let cpu=A.create(321,{teamFight305:true,rules333:true,teamRoster310:[1,8],enemyRoster321:[3,13],cpuSides:[0,1]});for(let i=0;i<180&&cpu.winner===null;i++){cpu=A.tick(cpu,1000);assert(cpu&&A.valid(cpu));}assert.notEqual(cpu.winner,null);
console.log('PASS all 20 classes contact/tangent/outside, ordinary & dummy, horizontal & diagonal, actual impact, dynamic chain contact, historical range, deterministic valid CPU duel');
