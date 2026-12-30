const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');const ctx={window:{FormationsKingdomsCombat:{}}};vm.createContext(ctx);for(const file of ['bounty-flips.js','bounty-classes.js','bounty-tactics.js'])vm.runInContext(fs.readFileSync(path.join(process.argv[2]||'web','js',file),'utf8'),ctx);const K=ctx.window.FormationsBountyClasses222,F=ctx.window.FormationsBountyFlips229,T=ctx.window.FormationsBountyTactics219;
const u=(id,side,shape,tile,extra={})=>({id,side,rosterId:id,shape,tile,hp:1,color:'Black',grade:1,firstUsed:false,moved:false,spent:false,training:{hp:0,damage:0,shape:0},...extra});
const m=(units,seed=42,walls=[17,18,19])=>({version:1,seed,seq:0,units,walls,turn:1,stage:0,choice:0,seen:[],class222:true,lockedFormation227:{0:K.loadoutFormation(units.filter(x=>x.side===0)),1:K.loadoutFormation(units.filter(x=>x.side===1))}});const close=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const hero=u(1,0,1,24),target=u(11,1,4,25);
for(const [shape,key,expected] of [[2,'passiveGuard',.08],[3,'inspire',.08],[4,'bulwark',.08]]){
 const ally=u(2,0,shape,23),near=m([hero,ally,target]),far=m([hero,{...ally,tile:0},target]);assert(!K.sight(far,24,0)||K.distance(24,0)>2);
 close(K.buffInfo(near,hero)[key],expected);close(K.buffInfo(far,hero)[key],expected);close(K.buffInfo(m([hero,{...ally,tile:0,hp:0},target]),hero)[key],0);
}
function events(m,a,b){return K.forecast(m,a,b).events.filter(e=>e.actor===a.id);}
function matchPair(shape,side=0,actorExtra={}){const a=u(1,0,1,24,actorExtra),b=u(11,1,4,25),support=u(side?12:2,side,shape,side?26:23),far={...support,tile:side?48:0};for(let seed=0;seed<100;seed++){const near=m([a,b,support],seed),away=m([a,b,far],seed),p=K.forecast(near,a,b),q=K.forecast(away,a,b);if(!p.events[0]?.missed)return {a,b,support,far,p,q,seed};}throw Error('no landing');}
// Pentagon's ally Flurry and Hexagon's ally lifesteal have identical global
// strength; remote dead donors no longer contribute.
for(const shape of [5,6]){const {a,b,far,p,q,seed}=matchPair(shape,0,{hp:.4});assert.equal(JSON.stringify(p.events.map(e=>[e.kind,e.actor,e.target,e.damage,e.actorHP])),JSON.stringify(q.events.map(e=>[e.kind,e.actor,e.target,e.damage,e.actorHP])));const dead=K.forecast(m([a,b,{...far,hp:0}],seed),a,b);if(shape===5)assert(q.events.filter(e=>e.actor===1&&e.kind==='hit').length>dead.events.filter(e=>e.actor===1&&e.kind==='hit').length);else assert(q.events[0].actorHP>dead.events[0].actorHP);}
// Guardian intercept remains same HP transfer across the entire map.
{const {a,b,far,p,q,seed}=matchPair(8,1);const one=p.events.find(e=>e.kind==='guardian'),two=q.events.find(e=>e.kind==='guardian');assert(one&&two);close(one.damage,two.damage);assert(!K.forecast(m([a,b,{...far,hp:0}],seed),a,b).events.some(e=>e.kind==='guardian'));}
// Lightning and Ninja passive collateral reaches anywhere; weapon splash
// remains adjacent and LOS-dependent. No direct extra attack or ally action.
for(const [shape,effect] of [[7,'chain'],[9,'ricochet']]){
 const a=u(1,0,shape,24,{color:'Blue'}),b=u(11,1,4,25),weak=u(12,1,2,26,{hp:.3}),other=u(13,1,4,46,{hp:.8});let found=false;
 for(let seed=0;seed<100;seed++){const p=K.forecast(m([a,b,weak,other],seed),a,b),q=K.forecast(m([a,b,{...weak,tile:0},other],seed),a,b),n=p.events.find(e=>e.actor===1&&e.effect===effect),f=q.events.find(e=>e.actor===1&&e.effect===effect);if(!n||!f||n.missed||f.missed)continue;assert.equal(n.target,weak.id);assert.equal(f.target,weak.id);assert.equal(n.damage,f.damage);assert(p.events.some(e=>e.actor===1&&e.effect==='splash'&&e.target===weak.id));assert(!q.events.some(e=>e.actor===1&&e.effect==='splash'&&e.target===weak.id));assert.equal(q.a.join(),'1');assert.equal(q.b.join(),'11');found=true;break;}assert(found,effect);
}
// Ward source coverage, Chain Mend healing order, source death, global Crown
// and Last Light/Decagon stay stance-specific and position independent.
{const ward=u(12,1,3,48,{flipped229:true}),a=u(1,0,1,24),b=u(11,1,4,25),ctx={stats:K.stats,sight:K.sight,budget:20};assert(F.buffInfo(m([a,b,ward]),b,K.stats).wardReady);const before=F.incoming(m([a,b,ward]),a,b,ctx);close(before.wardHP,K.stats(b).hp*.03);assert(!F.buffInfo(m([a,{...b,flipState229:undefined},{...ward,hp:0}]),{...b,flipState229:undefined},K.stats).wardReady);}
{const build=tile=>[u(1,0,7,24,{flipped229:true}),u(2,0,4,tile,{hp:.2}),u(3,0,4,0,{hp:.4}),target];const near=build(23),far=build(48);for(const list of [near,far]){const result=F.afterHit(m(list),target,list[0],10,'hit',{stats:K.stats,sight:K.sight});close(result.heal,1.5);close((list[1].hp-.2)*K.stats(list[1]).hp,1);close((list[2].hp-.4)*K.stats(list[2]).hp,.5);}}
// Normal direct attack, active selection, targeted AoE are still physical.
{const a=u(1,0,3,24),b=u(11,1,4,0),ally=u(2,0,2,48),map=m([a,b,ally]);assert(!K.forecast(map,a,b));assert(!T.targets(map,a).length);const p=K.activePreview(map,a,'n3-0',a.tile);assert(p);assert(!p.result.flat().some(r=>r.id===ally.id));assert.equal(K.support(map,a,ally),null);}
console.log('PASS global full-strength living passives, far guardian/chain/ricochet/ward/healing, unchanged local weapon splash, attack and active AoE');

// Already-global Star, Decagon, Lens and Crown retain strongest-source and
// actual weak/outer identities independent of distance or barriers.
{const a=u(1,0,1,24),b=u(11,1,4,25),far=u(2,0,10,0,{hp:.5}),near={...far,tile:23};close(K.buffInfo(m([a,b,far]),a).lastLight,.125);close(K.buffInfo(m([a,b,near]),a).lastLight,.125);close(K.buffInfo(m([a,b,{...far,hp:0}]),a).lastLight,0);
 const fury={...far,flipped229:true};close(F.attackScale(m([a,b,fury]),a,b,K.stats).decagon,.125);close(F.attackScale(m([a,b,{...fury,hp:0}]),a,b,K.stats).decagon,0);
 const lens={...far,shape:2,flipped229:true,hp:1},middle=u(12,1,4,46),outer=u(13,1,4,48);close(F.attackScale(m([a,b, lens,middle,outer]),a,b,K.stats).expose,.18);close(F.attackScale(m([a,b,lens,middle,outer]),a,middle,K.stats).expose,0);
 const crown={...far,shape:9,flipped229:true,hp:1},weak={...a,hp:.2};close(F.buffInfo(m([weak,b,crown]),weak,K.stats).crownGuard,.18);close(F.buffInfo(m([weak,b,{...crown,hp:0}]),weak,K.stats).crownGuard,0);}
console.log('PASS already global Star, Decagon, Lens, Crown unchanged');
