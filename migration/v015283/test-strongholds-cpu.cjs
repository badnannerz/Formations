const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('node:assert/strict'),web=path.join(process.argv[2]||'web','js'),ctx={window:{}};vm.createContext(ctx);
for(const f of ['bounty-flips.js','bounty-weapons.js','bounty-weapon-variants.js','bounty-wings.js','bounty-classes.js','bounty-tactics.js','strongholds-core.js','strongholds-cpu.js'])vm.runInContext(fs.readFileSync(path.join(web,f),'utf8'),ctx);
const S=ctx.window.StrongholdsCore,CPU=ctx.window.FormationsStrongholdsCPU283,snap=x=>JSON.stringify(x),copy=x=>JSON.parse(snap(x)),same=(a,b)=>snap(a)===snap(b);
assert.equal(CPU.choose(S.create(100),1),null);assert.equal(CPU.orders(S.create(100),1),null);
const samples=[];let secretChecks=0,choiceChecks=0,orderSets=new Set(),buildSets=new Set();
for(const seed of [19,71,203]){let s=S.create(seed,false),steps=0,policy=seed===71?'cpu-self':'alternate';assert(S.valid(s));
 while(s.phase!=='finished'&&steps++<1000){const before=snap(s);let r;
  if(s.phase==='orders'){
   const bot=CPU.orders(s,1),repeated=CPU.orders(s,1),hidden={...copy(s),pendingOrders:Object.fromEntries(s.picks[0].map(id=>[id,'guard'])),privateOpponentOrders:{pretend:'secret'}};
   assert.equal(snap(bot),snap(repeated));assert.equal(snap(bot),snap(CPU.orders(hidden,1)),'CPU must not read private human orders');secretChecks++;
   assert.equal(Object.keys(bot).length,3);assert(s.picks[1].every(id=>S.ORDERS.includes(bot[id])));
   orderSets.add(Object.values(bot).join(','));
   const human=policy==='cpu-self'?CPU.orders(s,0):Object.fromEntries(s.picks[0].map((id,i)=>[id,['capture','hunt','support'][i]]));
   r=S.resolveOrders(s,human,bot);
  }else if(s.phase==='battle'){
   const a=S.nextAuto(s);assert(a);r=S.apply(s,s.current,a);
  }else {
   const options=S.choices(s).map(x=>x.action);assert(options.length);
   let a;if(s.current===1||policy==='cpu-self'){
    a=CPU.choose(s,s.current);assert(a);assert.equal(snap(a),snap(CPU.choose(s,s.current)));assert(options.some(x=>same(x,a)),'CPU action must be actual legal Core option');assert.equal(CPU.choose(s,1-s.current),null);choiceChecks++;
   }else a=options[(seed+steps*7)%options.length];
   const hidden={...copy(s),pendingOrders:{secret:'hunt'},privateHumanDraft:{secret:'unrevealed'}};if(s.current===1)assert.equal(snap(a),snap(CPU.choose(hidden,1)));
   r=S.apply(s,s.current,a);
  }
  assert.equal(snap(s),before,'policy/reducer mutated source');assert(r,'legal native action failed');s=r.state;assert(S.valid(s),'invalid state after '+steps+' '+s.phase);
 }
 assert.equal(s.phase,'finished');assert(s.winner===null||[0,1].includes(s.winner));buildSets.add(s.picks[1].map(id=>{const c=s.pool.find(v=>v.id===id),b=s.builds[id];return [c.shape,c.flipped229,b.specialization,b.wings235,b.weaponId].join(':');}).join('/'));samples.push({seed,policy,round:s.turns[0],scores:s.scores,winner:s.winner,steps});
}
assert(choiceChecks>12&&secretChecks>3);assert(buildSets.size>1&&orderSets.size>1);
console.log('PASS Strongholds CPU actual legal native draft/specialization/weapons/upgrades, secret-independent orders, deterministic immutable policy, three complete matches',JSON.stringify({choiceChecks,secretChecks,orderSets:orderSets.size,samples}));
