const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const dir=process.argv[2]||'web',read=f=>fs.readFileSync(path.join(dir,'js',f),'utf8'),s=read('architects-v06.js'),engine=read('engine.js'),journey=read('13.js');
new vm.Script(s);
const part=(s,a,b)=>{let i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j);};
const block=part(s,'const mod=u=>','// Only native living formation links are enhanced.')+part(s,'function scopedFight(g,run)','// Parity scales');
const ctx={battle:null,P238_SPEED:false,p261Rate:g=>g?g.rate*g.members.filter(x=>x.h>0).length/2:0,modifiers:()=>new Map(),active:p=>p.board,secondary:[2,4,5],f1035Allowed:()=>true,f77Copy:x=>x,f183Active:x=>x};
vm.createContext(ctx);vm.runInContext(block,ctx);
const fake=(side,alive=2,rate=.30)=>({rate,anchor:{battleSide:side},members:Array.from({length:2},(_,i)=>({h:i<alive?10:0}))});
const f=(p0,p1,enabled=true)=>({settings:{architects06:enabled,shapes:3},p:[{architect06:{chosen:p0},board:[]},{architect06:{chosen:p1},board:[]}],round:1});
const close=(a,b)=>assert(Math.abs(a-b)<1e-10,a+' != '+b);
for(const alive of [0,1,2])for(const r of [.3,.5,.75]){
 const own=fake(0,alive,r),rival=fake(1,alive,r),base=ctx.p261Rate(own);
 ctx.scopedFight(f('arc','vector'),()=>{close(ctx.p261Rate(own),base*1.15);close(ctx.p261Rate(rival),base);});
 close(ctx.p261Rate(own),base);
 ctx.scopedFight(f('vector','arc'),()=>{close(ctx.p261Rate(own),base);close(ctx.p261Rate(rival),base*1.15);});
 ctx.scopedFight(f('arc','arc'),()=>{close(ctx.p261Rate(own),base*1.15);close(ctx.p261Rate(rival),base*1.15);});
 ctx.scopedFight(f('arc','vector',false),()=>close(ctx.p261Rate(own),base));
}
ctx.scopedFight(f('arc','vector'),()=>{let g=fake(0);g.anchor.speedMode=true;close(ctx.p261Rate(g),.3);assert.equal(ctx.p261Rate(null),0);});
assert(s.includes('Passive: your active Arcane recipe has 15% greater ability strength'));assert(journey.includes('Arc strengthens your active Arcane recipe’s ability by 15%'));
assert(Number(engine.match(/const F171_VERSION='[0-9]+\.[0-9]+\.([0-9]+)'/)[1])>=27);
console.log('PASS 9 rate/living-companion cases across both sides, both Arc, no Architects, scope restoration, Speed exclusion; actual Architect description and Journey updated.');
