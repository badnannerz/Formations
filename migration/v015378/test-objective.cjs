const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),w={};vm.runInNewContext(fs.readFileSync(process.argv[2]||'web/js/action-clocks-core.js','utf8'),{window:w,console});const C=w.FormationsActionClocks290;
let seed=0;while(!C.bridgeDraft377(seed).slice(0,3).includes(8))seed++;const d=C.bridgeDraft377(seed),opts={teamFight305:true,rules364:true,objective310:'capture',worldWidth335:216.41,captureSeconds335:10,difficulty:'hard',hero376:true,heroShapes376:[8],teamRoster310:[8,...d.filter(x=>x!==8).slice(0,2)],enemyRoster321:d.slice(10,13),bridge377:true,bridgeSeed377:seed,siege378:true};
assert.equal(C.create(1,{...opts,bridge377:undefined,bridgeSeed377:undefined}),null);
let s=C.create(378,opts);assert(s&&C.valid(s));assert.equal(s.siegeState378.minions.length,6);assert.deepEqual(JSON.parse(JSON.stringify(s.siegeState378.minions.filter(v=>v.side===0).map(v=>v.role))),['circle','circle','moon']);assert(s.siegeState378.structures.every(v=>v.maxHP===(v.kind==='core'?200:125)));
let initial=s;for(let i=0;i<400;i++){s=C.tick(s,50);assert(s&&C.valid(s));}assert.equal(s.siegeState378.waveSeq,3);const cap=s.siegeState378.minions.find(v=>v.side===0&&v.wave===3&&v.role==='triangle'),m=s.siegeState378.minions.find(v=>v.side===0&&v.wave===3&&v.role==='circle');assert(cap&&m);assert(C.siegeBuff378(s,m)===1.15);assert(C.siegeBuff378(s,cap)===1);assert(C.siegeBuff378(s,C.find(s,s.heroOwners376.host))===1);assert.equal(s.capture310.heldMs[0],0);
s=initial;const heroId=s.heroOwners376.host;
for(let order=0;order<3;order++){
 const tower=s.siegeState378.structures.find(v=>v.side===1&&v.order===order),hero=C.find(s,heroId);assert(C.targetable378(s,tower));for(const protectedTower of s.siegeState378.structures.filter(v=>v.side===1&&v.order>order)){assert(!C.targetable378(s,protectedTower));assert(!C.preview(s,0,{type:'focus',ids:[heroId],target:protectedTower.id}).ok);}
 // Controlled fixture: weak exposed structure. Native Lightning shot must land and award actual KO.
 tower.hp=1;hero.x=tower.x-5;hero.y=tower.y;hero.cooldowns.basic=0;hero.moving=null;for(const v of s.units.filter(u=>u.id!==heroId)){v.x=v.side===1?205:15;v.y=v.side===1?27:73;v.moving=null;}for(const v of s.siegeState378.minions.filter(u=>u.hp>0)){v.x=v.side===1?205:15;v.y=40;}assert(C.valid(s));
 const r=C.act(s,0,{type:'basic-target',ids:[heroId],target:tower.id});assert(r);s=r.state;
 for(let i=0;i<30&&C.target378(s,tower.id).hp>0;i++){s=C.tick(s,50);assert(s&&C.valid(s));}
 const dead=C.target378(s,tower.id);assert.equal(dead.hp,0);assert.equal(dead.lastHit.actor,heroId);assert(s.events.some(e=>e.type==='siege-ko378'&&e.target===tower.id&&e.actor===heroId));assert.equal(s.winner,order===2?0:null);
}
console.log('PASS actual native hero last-hit outer→inner→core, protected focus, core-only victory, wave3 captain aura/minion-only, exact state validation.');
