const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js/action-clocks-core.js'),'utf8'),ctx);
const A=ctx.window.FormationsActionClocks290,make=(opts={})=>A.create(198,{teamFight305:true,rules318:true,cpuSides:[],teamRoster310:[13,14,15],...opts}),f=(s,id)=>A.find(s,id),clone=s=>JSON.parse(JSON.stringify(s)),near=(a,b)=>assert(Math.abs(a-b)<.005,`${a} != ${b}`);
function tick(s,n){for(let i=0;i<n;i+=50){s=A.tick(s,50);assert(s&&A.valid(s),'invalid '+JSON.stringify(s));}return s;}
function setup(s,pos,active=[]){for(const [id,x,y] of pos)Object.assign(f(s,id),{x,y});for(const u of s.units)u.cooldowns.basic=active.includes(u.id)?0:100000;assert(A.valid(s));return s;}
function act(s,side,a){const r=A.act(s,side,a);assert(r,JSON.stringify(A.preview(s,side,a)));assert(A.valid(r.state));return r.state;}
assert.deepEqual(clone(make().units.map(u=>u.id)),[33,34,35,43,44,45]);
let lens=setup(make({teamRoster310:[13]}),[[33,30,50],[43,58,50]],[33]);lens=tick(lens,900);near(f(lens,43).hp,71.25);
let beam=setup(make(),[[33,30,27],[43,48,27],[44,58,27],[45,65,27]]);beam=act(beam,0,{type:'attack',id:33,x:90,y:27});beam=tick(beam,1100);near(f(beam,43).hp,65.75);near(f(beam,44).hp,76); near(f(beam,45).hp,97.75);

let expose=setup(make({teamRoster310:[13]}),[[33,30,50],[43,45,50]],[33]);expose=act(expose,0,{type:'defend',id:33});assert.equal(f(expose,43).exposedUntil318,4000);expose=tick(expose,700);near(f(expose,43).hp,80-7*(1+.134)*1.15);
console.log('PASS Lens snapshot distance bonus, exposure and forward beam');
let barrier=setup(make({teamRoster310:[1,14]}),[[1,40,36],[11,50,36],[44,60,36]],[1]);barrier=act(barrier,1,{type:'attack',id:44,x:50,y:36});barrier=tick(barrier,1000);near(f(barrier,11).hp,73.5);assert(f(barrier,11).aegisReady318>barrier.time);assert.equal(barrier.barriers318.length,1);barrier=tick(barrier,3000);assert.equal(barrier.barriers318.length,0);
let ward=setup(make({teamRoster310:[1,14]}),[[34,40,64],[1,48,64]]);ward=act(ward,0,{type:'defend',id:34});assert.equal(f(ward,1).shield.amount,12);assert(!f(ward,34).shield);ward=tick(ward,3000);assert(!f(ward,1).shield);
let aegis=setup(make({teamRoster310:[2,14]}),[[2,40,36],[12,55,36],[44,60,36]],[2]);aegis=tick(aegis,1600);near(f(aegis,12).hp,84);assert(f(aegis,12).aegisReady318>1600);aegis=tick(aegis,3000);near(f(aegis,12).hp,76);
console.log('PASS strongest basic zone mitigation, ward other only, first-hit Aegis per recipient cooldown');
let diamond=setup(make({teamRoster310:[1,15]}),[[1,40,36],[45,50,36]],[1]);diamond=tick(diamond,1000);near(f(diamond,45).hp,100);near(f(diamond,45).diamondShield318,2);f(diamond,1).cooldowns.basic=100000;diamond=tick(diamond,5000);assert.equal(f(diamond,45).diamondShield318,12);
let leap=setup(make({teamRoster310:[15]}),[[35,30,50],[45,50,50]]);leap=act(leap,0,{type:'attack',id:35,x:50,y:50});assert.equal(f(leap,35).x,30);leap=tick(leap,800);assert.equal(f(leap,35).x,50);assert.equal(f(leap,45).hp,94);assert.equal(f(leap,45).stunUntil294,2300);assert.equal(f(leap,45).diamondShield318,0);
let guard=setup(make({teamRoster310:[15]}),[[35,30,50],[45,50,50]]);guard=act(guard,0,{type:'defend',id:35});assert.equal(f(guard,35).shield.amount,18);assert.equal(f(guard,35).diamondShield318,12);
console.log('PASS Diamond baseline shield, regen, separate temporary shield and actual landing/stun');
let ghost=setup(make({teamRoster310:[1,11,14]}),[[1,40,27],[41,50,27],[44,54,27]],[1]);ghost=act(ghost,1,{type:'defend',id:41});ghost=tick(ghost,1000);assert.equal(f(ghost,41).hp,74);assert.equal(f(ghost,41).aegisReady318,undefined);
let root=setup(make({teamRoster310:[10,15]}),[[10,40,36],[45,50,36],[35,15,64],[20,85,36]]);root=act(root,0,{type:'defend',id:10});root=tick(root,400);root=act(root,1,{type:'attack',id:45,x:40,y:36});root=tick(root,600);assert.equal(f(root,45).rootUntil315,2500);assert(!root.pendingAttacks.some(a=>a.leap318));root=tick(root,400);assert.equal(f(root,45).x,50);
let ability=setup(make({teamRoster310:[1,14]}),[[1,40,36],[11,50,36],[44,60,36]]);ability=act(ability,1,{type:'attack',id:44,x:50,y:36});ability=act(ability,0,{type:'attack',id:1});ability=tick(ability,600);near(f(ability,11).hp,80-32.4*.75);
console.log('PASS Ghost does not consume Aegis, zone does not mitigate ability, root cancels committed leap');
for(const objective310 of ['elimination','capture']){let cpu=make({objective310,cpuSides:[0,1],difficulty:'hard'});for(let i=0;i<2000&&cpu.winner===null;i++)cpu=tick(cpu,500);assert.notEqual(cpu.winner,null);console.log('PASS CPU',objective310,cpu.time,cpu.winner);}
