const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=process.argv[2]||'web',ctx={window:{FormationsKingdomsCombat:{}}};vm.createContext(ctx);
for(const file of ['bounty-flips.js','bounty-classes.js','bounty-tactics.js'])vm.runInContext(fs.readFileSync(path.join(dir,'js',file),'utf8'),ctx);
const K=ctx.window.FormationsBountyClasses222,T=ctx.window.FormationsBountyTactics219,clean=x=>JSON.parse(JSON.stringify(x));
const u=(id,side,tile,extra={})=>({id,rosterId:id,side,shape:4,tile,hp:1,grade:1,color:'Red',firstUsed:false,moved:false,spent:false,training:{hp:0,damage:0,shape:0},active233:{mp:0,maxMP:4,pentUsed:false},...extra});
const map=(units,walls=[])=>({version:1,stage:0,choice:0,turn:1,seed:31,seq:0,walls,seen:[],units,class222:true});
const trace=m=>{const steps=[];T.enemyTurn(m,x=>steps.push(x));return steps.filter(x=>x.id>=11);};
const wound=.25;
let m=map([u(1,0,38),u(11,1,24,{hp:wound})]),e=T.find(m,11),max=K.stats(e).hp,prior=clean(m),moves=T.moves(m,e);
let steps=trace(m);assert.equal(steps[0].kind,'move');assert(moves.includes(e.tile));assert(e.tile<24,'retreat north away from threat to south');assert.equal(e.retreat245,1);assert.equal(steps.length,2);assert.equal(steps[1].kind,'support');assert.equal(e.hp,wound+Math.round(max*.05)/max);assert.equal(e.rest245,1);assert.equal(e.active233.mp,0);assert(e.spent&&e.moved&&!e.defending);assert(T.valid(m));let replay=clean(prior);trace(replay);assert.deepEqual(clean(m),clean(replay),'deterministic identical save replay');
m=map([u(1,0,42),u(11,1,0,{hp:.7})]);e=T.find(m,11);steps=trace(m);assert.equal(steps.length,1);assert.equal(steps[0].kind,'support');assert.equal(e.tile,0);assert(Math.abs(e.hp-(.7+Math.round(K.stats(e).hp*.05)/K.stats(e).hp))<1e-9);assert.equal(e.rest245,1);
// Threatened but cannot move/attack: player two spaces away has a ranged Moon,
// wall blocks its ray; can approach the opening from above; enemy brackets.
m=map([u(1,0,8,{shape:2}),u(11,1,16,{hp:.2})],[9,17,23,15]);e=T.find(m,11);steps=trace(m);assert.equal(steps.at(-1).kind,'defend');assert(e.defending);assert.equal(e.hp,.2);assert.equal(e.rest245,undefined);assert.equal(e.active233.mp,0);
// Healthy in range still attacks once rather than stalling. No rest after attack.
m=map([u(1,0,25),u(11,1,24)]);e=T.find(m,11);steps=trace(m);assert(steps.some(x=>x.kind==='attack'));assert.equal(steps.filter(x=>x.kind!=='move').length,1);assert.equal(e.rest245,undefined);assert.equal(e.active233.mp,0);
// Exhausted budget / late pressure => advance instead of indefinite rest.
for(const extra of [{rest245:3,retreat245:2},{}]){m=map([u(1,0,42),u(11,1,0,{hp:.2,...extra})]);if(!Object.keys(extra).length)m.turn=17;e=T.find(m,11);steps=trace(m);assert.equal(steps[0].kind,'move');assert(e.tile>0);assert.notEqual(steps.at(-1).packet?.events?.find(x=>x.rest)?.rest,true);}
m=map([u(1,0,42),u(11,1,0,{hp:.2})]);m.turn=24;steps=trace(m);assert.equal(T.outcome(m),'lost');assert.equal(m.turn,24);assert.equal(steps.length,0);
m=map([u(1,0,42,{hp:.5,flipState229:{bleed:[{remaining:2,ticks:2,antiHeal:.03}]}}),u(11,1,0)]);let a=T.find(m,1),p=T.rest(m,1),hp=K.stats(a).hp;assert(Math.abs(a.hp-(.5-1/hp+Math.max(1,Math.round(hp*.05))*.97/hp))<1e-9);assert(p.events.some(x=>x.kind==='heal'));let before=clean(m);assert(!T.rest(m,1));assert.deepEqual(clean(m),before);
console.log('PASS bounded legal retreat, safe 5% Rest, threatened Brace, healthy combat, determinism/no MP/duplicate, bleed/anti-heal, 24-turn timeout.');
