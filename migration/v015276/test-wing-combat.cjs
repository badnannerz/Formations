const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('node:assert/strict');
const web=path.join(process.argv[2]||'web','js'),ctx={window:{}};vm.createContext(ctx);
for(const f of ['bounty-flips.js','bounty-weapons.js','bounty-weapon-variants.js','bounty-wings.js','bounty-classes.js','bounty-tactics.js'])vm.runInContext(fs.readFileSync(f.startsWith('/')?f:path.join(web,f),'utf8'),ctx);
const {FormationsBountyTactics219:T,FormationsBountyClasses222:K,FormationsBountyWings275:W}=ctx.window;
const make=(ours=[],theirs=[],ally=[],enemyAlly=[])=>{const party=[{rosterId:1,shape:2,color:'Red',fusionGrade:1,kingdomHP:1,wings235:ours},{rosterId:2,shape:2,color:'Red',fusionGrade:1,kingdomHP:.5,wings235:ally}],enemies=[{shape:2,color:'Red',fusionGrade:1},{shape:2,color:'Red',fusionGrade:1}];const m=T.make(2,0,0,party,enemies,true);m.walls=[];m.wingRules275=true;m.wingRules276=true;m.wingPhase275=0;[24,23,25,26].forEach((tile,i)=>m.units[i].tile=tile);m.units[2].wings235=theirs;m.units[3].wings235=enemyAlly;for(const u of m.units){u.shape=3;u.flipped229=true;}return m;};
function run(m,pred,call=()=>K.forecast(m,m.units[0],m.units[2])){for(let seed=1;seed<300;seed++){m.seed=seed;let old=JSON.stringify(m),p=call();assert.equal(JSON.stringify(m),old);if(p&&pred(p))return p;}throw Error('No fixture output');}
let m=make([1]),p=run(m,p=>p.notes.length===2&&p.notes[1].damage>0);assert(p.events.some(e=>e.effect==='ring'));assert(p.result.flat().find(r=>r.id===1).wingState275.ringBrace);
m=make([2]);m.units[0].shape=3;p=run(m,p=>p.result.flat().some(r=>r.wingState275?.exposed));assert(p.result.flat().find(r=>r.id===11).wingState275.exposed);
m=make([3]);m.units[0].shape=2;p=run(m,p=>p.result.flat().some(r=>r.id===2&&r.wingState275?.ward));assert.equal(p.result.flat().find(r=>r.id===2).wingState275.ward.value,K.stats(m.units[1]).hp*.20);
m=make([4]);m.units[2].hp=.01;p=run(m,p=>p.notes.some(x=>x.wingDiamond276));assert(p.result.flat().find(r=>r.id===1).wingState275.diamondAction);
m=make([],[5]);m.units[0].color='Yellow';p=run(m,p=>p.events.some(e=>e.wingShield276));assert(p.events.some(e=>e.wingShield276===.70));const shieldHits=p.events.filter(e=>e.kind==='hit'&&!e.counter&&!e.missed);assert(!shieldHits[0].wingShield276&&shieldHits.slice(1).every(e=>e.wingShield276===.70));
m=make([6]);p=run(m,p=>p.result.flat().some(r=>r.id===11&&r.flipState229?.bleed?.length));assert.equal(K.passiveValue(m,m.units[0],6,true,[1]),0);
m=make([],[7]);m.units[3].hp=.4;p=run(m,p=>p.events.some(e=>e.effect==='wingHeptagon'));assert(p.result.flat().find(r=>r.id===12).hp>.4);
m=make([],[8]);p=run(m,p=>p.events.some(e=>e.effect==='wingFourpoint'));assert.equal(p.events.filter(e=>e.effect==='wingFourpoint').length,1);
m=make([],[],[],[9]);m.units[0].color='Yellow';m.units[0].shape=4;m.units[2].shape=2;m.units[2].hp=.75;p=run(m,p=>p.events.filter(e=>e.kind==='hit'&&!e.counter&&!e.missed&&e.damage>0).length>=2&&p.events.some(e=>e.wingCrown276));assert(p.result.flat().find(r=>r.id===12).wingState275.used[9]);assert(p.events.filter(e=>e.kind==='hit'&&!e.counter&&!e.missed&&e.damage>0).every(e=>e.wingCrown276));
m=make([4]);m.units[0].hp=.01;p=run(m,p=>p.result.flat().find(r=>r.id===1).hp===0);assert(!p.notes.some(n=>n.wingDiamond276));assert(!p.result.flat().find(r=>r.id===1).wingState275?.diamondAction);
m=make([10]);p=run(m,p=>p.result.flat().some(r=>r.id===2&&r.wingState275?.fury));assert(p.result.flat().find(r=>r.id===2).wingState275.fury);
console.log('PASS native 10 flipped wing forecast triggers, immutable map, result rows, borrowed suppression');
