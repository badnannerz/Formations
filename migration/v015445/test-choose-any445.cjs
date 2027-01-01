const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const path=process.argv[2]||'web/js/action-clocks-core.js',w={};vm.runInNewContext(fs.readFileSync(path,'utf8'),{window:w,console});const C=w.FormationsActionClocks290;
const base={teamFight305:true,rules364:true,objective310:'capture',worldWidth335:640,captureSeconds335:20,movePct345:100,combatPct345:100,difficulty:'hard',longBridge380:true,bridge377:true,hero376:true,siege378:true,progress381:true,spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,tower404:true,autoBuy405:true,fortress406:true,lane407:true,weaponRoles411:true,aram412:true,hots413:true,teamfight414:true,heroic416:true,shield418:true,crown420:true,xp421:true,build423:true,shopDepth424:true,range425:true,late426:true,stats428:true,lens429:true,diamond430:true,minion431:true,ring432:true,rollRefresh432:true,weave433:true,focusHue434:true,familyHue435:true,martialHue436:true,pentagonBlade437:true,selfishHue439:true,universalSupport440:true,universalMartial441:true,wingHue442:true,goldPace443:true};
function setup(seed){const d=C.bridgeDraft377(seed),h=[d[0],d[3]],r=C.opposedRosters417(seed,h),opts={...base,opposed417:true,cpuSides:[],bridgeSeed377:seed,heroShapes376:h,teamRoster310:r.team,enemyRoster321:r.enemy};return {opts,s:C.create(seed,opts)};}
function action(s,side,a,owner){const r=C.act(s,side,a,owner);assert(r&&C.valid(r.state),JSON.stringify({side,a,owner,p:C.preview(s,side,a,owner)}));return r.state;}

function cfg(seed,hs,opposed,marked=true,siege=true){
 const r=C.bridgeRosters445(seed,hs,opposed,marked);if(!r)return null;
 const b=siege?base:{teamFight305:true,rules364:true,objective310:'capture',worldWidth335:200,captureSeconds335:20,movePct345:100,combatPct345:100,difficulty:'hard',bridge377:true,hero376:true};
 return {...b,...(marked?{chooseAny445:true}:{}),...(opposed?{opposed417:true,cpuSides:[]}:{cpuSides:[1]}),bridgeSeed377:seed,heroShapes376:hs,teamRoster310:r.team,enemyRoster321:r.enemy};
}
let n=0;for(const seed of [0,19,0xffffffff]){
 const d=C.bridgeDraft377(seed);
 for(const host of d.slice(0,3))for(const guest of d.slice(3,6))for(const opposed of [false,true]){
  const a=C.bridgeRosters445(seed,[host,guest],opposed,false),b=C.bridgeRosters445(seed,[host,guest],opposed,true);assert.equal(JSON.stringify(a),JSON.stringify(b));
  if(opposed){assert.equal(JSON.stringify(b),JSON.stringify({team:[host,...d.slice(6,8)],enemy:[guest,...d.slice(8,10)]}));}
 }
 for(const host of d){
  for(const siege of [false,true]){const opts=cfg(seed,[host],false,true,siege),s=C.create(seed,opts);assert(s&&C.valid(s),JSON.stringify(opts));assert.equal(C.find(s,s.heroOwners376.host).shape,host);assert.equal(C.find(s,s.heroOwners376.host).side,0);assert.equal(s.heroOwners376.guest,null);n++;}
  for(const guest of d)for(const opposed of [false,true]){
   const opts=cfg(seed,[host,guest],opposed);if(!opposed&&host===guest){assert.equal(opts,null);continue;}const s=C.create(seed,opts);assert(s&&C.valid(s),JSON.stringify(opts));assert.equal(C.find(s,s.heroOwners376.host).shape,host);assert.equal(C.find(s,s.heroOwners376.guest).shape,guest);assert.notEqual(s.heroOwners376.host,s.heroOwners376.guest);assert.equal(C.find(s,s.heroOwners376.guest).side,opposed?1:0);assert.equal(new Set(s.teamRoster310).size,3);assert.equal(new Set(s.enemyRoster321).size,3);assert.equal(s.teamRoster310.filter(h=>s.enemyRoster321.includes(h)).length,opposed&&host===guest?1:0);n++;
  }
 }
}
console.log('PASS',n,'actual legal native fresh states all20 solo Capture/Siege, co-op and opposed across 3 seeds; exact random default rosters');
for(const shape of [1,11,20]){
 const seed=19,opts=cfg(seed,[shape,shape],true),s0=C.create(seed,opts);assert(C.valid(s0));let s=s0;const ids=[s.heroOwners376.host,s.heroOwners376.guest];assert.notEqual(ids[0],ids[1]);
 for(const [i,owner] of ['host','guest'].entries()){const u=C.find(s,ids[i]),a={type:'move',id:u.id,x:u.x+(i?-8:8),y:u.y};assert(!C.act(s,1-i,a,['guest','host'][i]));s=action(s,i,a,owner);}
 for(let i=0;i<40;i++){s=C.tick(s,250);assert(C.valid(s));}assert(C.valid(JSON.parse(JSON.stringify(s))));const bad=JSON.parse(JSON.stringify(s));bad.chooseAny445=false;assert(!C.valid(bad));
 const rogue={...opts,enemyRoster321:[shape,...Array.from({length:20},(_,j)=>j+1).filter(h=>!opts.enemyRoster321.includes(h)).slice(0,2)]};assert(!C.create(seed,rogue));const same={...opts,opposed417:undefined,cpuSides:[1]};assert(!C.create(seed,same));console.log('PASS actual mirrored ownership and deterministic ticks',shape,ids);
}
const prior=process.argv[3];if(prior){const w={};vm.runInNewContext(fs.readFileSync(prior,'utf8'),{window:w,console});const P=w.FormationsActionClocks290,{opts}=setup(19);let a=P.create(19,opts),b=C.create(19,opts);for(let i=0;i<160;i++){assert.equal(JSON.stringify(a),JSON.stringify(b));a=P.tick(a,250);b=C.tick(b,250);}assert.equal(JSON.stringify(a),JSON.stringify(b));console.log('PASS markerless exact40s replay');}
