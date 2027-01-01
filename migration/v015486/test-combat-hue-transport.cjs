const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{EventEmitter}=require('node:events'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync(process.argv[2]||'/tmp/tf486-transport/team-fight-online.js','utf8'),rooms=new Map(),links=[],later=fn=>queueMicrotask(fn);
class Conn extends EventEmitter{
 constructor(opts){super();this.label=opts.label;this.metadata=opts.metadata;this.dataChannel={bufferedAmount:0};this.bufferSize=0;this.open=false;this.sent=[];}
 send(raw){if(!this.open)throw Error('closed');this.sent.push(raw);later(()=>{if(this.other.open)this.other.emit('data',raw);});}
 close(){if(!this.open&&!this.other.open)return;this.open=this.other.open=false;later(()=>{this.emit('close');this.other.emit('close');});}
}
class Peer extends EventEmitter{
 constructor(id,opts){super();this.id=typeof id==='string'?id:'guest'+Math.random();this.connections=[];later(()=>{if(this.destroyed)return;if(rooms.has(this.id)){this.emit('error',{type:'unavailable-id'});return;}rooms.set(this.id,this);this.emit('open',this.id);});}
 connect(id,opts){const host=rooms.get(id);if(!host){later(()=>this.emit('error',{type:'peer-unavailable'}));return new Conn(opts);}
 const a=new Conn(opts),b=new Conn(opts);a.other=b;b.other=a;links.push([a,b]);this.connections.push(a);host.connections.push(b);
 later(()=>{host.emit('connection',b);a.open=b.open=true;b.emit('open');a.emit('open');});return a;
 }
 destroy(){if(this.destroyed)return;this.destroyed=true;if(rooms.get(this.id)===this)rooms.delete(this.id);for(const c of this.connections)c.close();}
}
function client(){const window={Peer},updates=[],packets=[];vm.runInNewContext(fs.readFileSync(process.argv[3]||'/tmp/forms414/web/js/action-clocks-core.js','utf8'),{window,console});vm.runInNewContext(code,{window,crypto:webcrypto,console,setTimeout,clearTimeout});return {api:window.FormationsTeamFightOnline375,updates,packets,callbacks:{onUpdate:s=>updates.push(s),onPacket:m=>packets.push(m)}};}
const wait=()=>new Promise(r=>setTimeout(r,5)),plain=x=>JSON.parse(JSON.stringify(x));


const C=(()=>{const w={};vm.runInNewContext(fs.readFileSync(process.argv[3], 'utf8'),{window:w,console});return w.FormationsActionClocks290;})();
function injectSnapshot(g,link,state){const [guestLink,hostLink]=link,last=JSON.parse(hostLink.sent.at(-1)),raw=hostLink.sent.map(JSON.parse).filter(x=>x.seq===last.seq).sort((a,b)=>a.i-b.i).map(x=>x.part).join(''),msg=JSON.parse(raw),direct=JSON.stringify({type:'state',token:msg.token,state}),part=8000,seq=last.seq+1,total=Math.ceil(direct.length/part);for(let i=0;i<total;i++)guestLink.emit('data',JSON.stringify({wire:last.wire,seq,total,i,part:direct.slice(i*part,(i+1)*part)}));}




const base={size:1,hero:true,bridge:true,siege:true,objective:'capture',captureSeconds:20,movePct:100,combatPct:100,width:640,long:true,progress:true,spec:true,ult:true,major:true,weapons:true,hues:true,weaponActive:true,weaponActives:true,pace:true,farm:true,wave:true,prep:true,tower:true,autoBuy:true,fortress:true,lane:true,heroic:true,shield:true,crown:true,xp:true,build:true,shopDepth:true};
const normal={size:2,objective:'elimination',captureSeconds:20,movePct:100,combatPct:100,width:200};
function bridgeConfig(shape,opposed,range){let seed=1,d;while(!(d=C.bridgeDraft377(seed)).slice(3,6).includes(shape))seed++;return {...base,bridgeSeed:seed,...(opposed?{opposed:true}:{}),...(range?{range:true}:{})};}
function create(config,host,guest,prefs){const b=config.bridge,d=b?C.bridgeDraft377(config.bridgeSeed):null,opposed=config.opposed,r=b?(config.chooseAny?C.bridgeRosters445(config.bridgeSeed,[...host,...guest],!!opposed,true):opposed?C.opposedRosters417(config.bridgeSeed,[host[0],guest[0]]):{team:guest.length?[host[0],guest[0],d[6]]:[host[0],d[6],d[7]],enemy:d.slice(10,13)}):{team:host,enemy:guest};
 const opts={teamFight305:true,rules364:true,objective310:config.objective,captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:config.width,teamRoster310:r.team,enemyRoster321:r.enemy,cpuSides:b?(opposed?[]:[1]):[],...(config.range?{range425:true}:{}),...(config.late?{late426:true}:{}),...(config.stats?{stats428:true}:{}),...(config.lens?{lens429:true}:{}),...(config.diamond?{diamond430:true}:{}),...(config.minion?{minion431:true}:{}),...(config.ring?{ring432:true}:{}),...(config.roll?{rollRefresh432:true}:{}),...(config.weave?{weave433:true}:{}),...(config.focusHue?{focusHue434:true}:{}),...(config.familyHue?{familyHue435:true}:{}),...(config.martialHue?{martialHue436:true}:{}),...(config.pentagonBlade?{pentagonBlade437:true}:{}),...(config.selfishHue?{selfishHue439:true}:{}),...(config.universalSupport?{universalSupport440:true}:{}),...(config.universalMartial?{universalMartial441:true}:{}),...(config.wingHue?{wingHue442:true}:{}),...(config.goldPace?{goldPace443:true}:{}),...(config.manualStarter?{manualStarter444:true,...(prefs?{autoBuyPrefs444:prefs}:{})}:{}),...(config.chooseAny?{chooseAny445:true}:{}),...(config.ringBounce?{ringBounce447:true}:{}),...(config.pinkHammer?{pinkHammer449:true}:{}),...(config.respawnPace?{respawnPace451:true}:{}),...(config.decagon?{decagon452:true}:{}),...(config.towerNoShield?{towerNoShield453:true}:{}),...(config.crownEnemySwap?{crownEnemySwap455:true}:{}),...(config.blackVuln?{blackVuln457:true}:{}),...(config.yellowRate?{yellowRate458:true}:{}),...(config.normalHue?{normalHue459:true}:{}),...(config.sustain?{sustain460:true}:{}),...(config.staffHue?{staffHue461:true}:{}),...(config.paidKit?{paidKit462:true}:{}),...(config.octBody?{octBody464:true}:{}),...(config.passiveRegen?{passiveRegen465:true}:{}),...(config.cooldowns?{cooldown466:true}:{}),...(config.octRupture?{octRupture468:true}:{}),...(config.heroicTempo?{heroicTempo469:true}:{}),...(config.orbit?{orbit470:true}:{}),...(config.stormfield?{stormfield471:true}:{}),...(config.heroicIdentity?{heroicIdentity472:true}:{}),...(config.heroicGuard?{heroicGuard473:true}:{}),...(config.heroicSustain?{heroicSustain474:true}:{}),...(config.heroicCounter?{heroicCounter475:true}:{}),...(config.bankTempo?{bankTempo476:true}:{}),...(config.heroicAI?{heroicAI477:true}:{}),...(config.regularKit?{regularKit479:true}:{}),...(config.crownShield?{crownShield479:true}:{}),...(config.crownPulse?{crownPulse480:true}:{}),...(config.royalMercy?{royalMercy484:true}:{}),...(config.colorGrowth?{colorGrowth485:true}:{}),...(config.combatHue?{combatHue486:true}:{}),...(b?{bridge377:true,bridgeSeed377:config.bridgeSeed,hero376:true,heroShapes376:[...host,...guest],siege378:true,longBridge380:true,progress381:true,spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,tower404:true,autoBuy405:true,fortress406:true,lane407:true,weaponRoles411:true,aram412:true,hots413:true,teamfight414:true,heroic416:true,...(opposed?{opposed417:true}:{}),shield418:true,crown420:true,xp421:true,build423:true,shopDepth424:true}:{})};
 const s=C.create(380,opts);assert(s&&C.valid(s),JSON.stringify(opts));return s;
}
async function room(config,host,guest){const h=client(),g=client(),n=links.length;assert(await h.api.host(config,h.callbacks));await wait();assert(await g.api.join(h.api.snapshot().code,g.callbacks));await wait();assert.deepEqual(plain(g.api.snapshot().config),config);assert(h.api.send({type:'ready',roster:host}));await wait();assert(g.api.send({type:'ready',roster:guest}));await wait();return {h,g,link:links[n]};}
const tick=(s,ms)=>{const q=C.tick(s,ms);assert(q&&C.valid(q));return q;};
const act=(s,side,a,controller)=>{const q=C.act(s,side,a,controller);assert(q&&C.valid(q.state),JSON.stringify(a));return q.state;};
function positioned(s,id,tid){const center=s.longBridge380?300:100;for(const u of s.units){u.x=u.side?center+80:center-80;u.y=50;u.cooldowns.basic=100000;}C.find(s,id).x=center;C.find(s,tid).x=center+10;s.nextCPU=[100000,100000];if(s.weaponState386)for(const w of s.weaponState386.heroes)w.departed=true;return s;}
async function snapshotTests(r,state,old){const {h,g,link}=r;
 assert.equal(h.api.send({type:'state',state:old}),false);assert(h.api.send({type:'state',state}));await wait();assert.equal(g.packets.at(-1).state.range425,true);
 for(const mutate of [s=>delete s.range425,s=>s.range425=false,s=>s.range425='true',s=>s.units[0].hp=-1]){const bad=plain(state);mutate(bad);assert.equal(h.api.send({type:'state',state:bad}),false);}

}
async function intent(r,s,side,a){const n=r.h.packets.length;assert(r.g.api.send({type:'intent',action:a}));await wait();assert.equal(r.h.packets.length,n+1);const received=r.h.packets.at(-1).action;assert.deepEqual(plain(received),plain(a));const v=C.preview(s,side,received,'guest');assert(v.ok,JSON.stringify(v));const next=act(s,side,received,'guest');assert(r.h.api.send({type:'state',state:next}));await wait();assert.deepEqual(plain(r.g.packets.at(-1).state),plain(next));return {v,next};
}
const gotCoil=(s,id)=>s.coils314.some(x=>x.actor===id);
async function close(r){r.g.api.close();await new Promise(r=>setTimeout(r,180));r.h.api.close();}

function rLate(s,id){return s.lateState426.heroes.find(x=>x.id===id);}
async function injectIntent(r,a){const [guestLink,hostLink]=r.link,last=JSON.parse(guestLink.sent.at(-1)),raw=guestLink.sent.map(JSON.parse).filter(x=>x.seq===last.seq).sort((x,y)=>x.i-y.i).map(x=>x.part).join(''),msg=JSON.parse(raw),direct=JSON.stringify({type:'intent',token:msg.token,action:a});hostLink.emit('data',JSON.stringify({wire:last.wire,seq:last.seq+1,total:1,i:0,part:direct}));await wait();}

function stats(s,id){return s.statsState428.heroes.find(x=>x.id===id);}







const validFoe=u=>[1,2,3,5,6,7,8,9,10,11,13,16,19,20].includes(u.shape);
function configFor(opposed,marked){for(let seed=1;seed<15000;seed++){const d=C.bridgeDraft377(seed);if(!d.slice(3,6).includes(2))continue;const cfg={...base,bridgeSeed:seed,range:true,late:true,stats:true,lens:true,diamond:true,minion:true,ring:true,roll:true,weave:true,focusHue:true,familyHue:true,martialHue:true,pentagonBlade:true,selfishHue:true,universalSupport:true,universalMartial:true,wingHue:true,goldPace:true,...(opposed?{opposed:true}:{}),...(marked?{manualStarter:true}:{})},o=create(cfg,[d[0]],[2]),side=opposed?1:0;if(o.units.filter(u=>u.side!==side&&validFoe(u)).length>=2&&!o.units.some(u=>u.side!==side&&u.shape===14))return cfg;}throw Error('no seed');}
function near(a,b){assert(Math.abs(a-b)<.002,JSON.stringify({a,b}));}






function quiet(s){s.nextCPU=[1000000,1000000];for(const u of s.units){u.cooldowns.basic=u.cooldowns.attack=u.cooldowns.defend=1000000;u.moving=null;}for(const [owner,id] of Object.entries(s.heroOwners376))if(id!==null)s=act(s,C.find(s,id).side,{type:'auto-buy405',id,enabled:false},owner);return s;}
function advance(s,ms){for(let i=0;i<ms/50;i++)s=tick(s,50);return s;}
function wallets(s){return s.units.map(u=>C.progress381(s,u.id).gold);}

async function starterRoom(config,host,guest,prefs){
 const h=client(),g=client(),n=links.length;assert(await h.api.host(config,h.callbacks));await wait();assert(await g.api.join(h.api.snapshot().code,g.callbacks));await wait();
 assert.deepEqual(plain(g.api.snapshot().config),config);
 for(const value of [undefined,'true',0,null]){const p={type:'ready',roster:host};if(value!==undefined)p.autoBuy=value;assert.equal(h.api.send(p),false);}
 assert(h.api.send({type:'ready',roster:host,autoBuy:prefs[0]}));await wait();assert.equal(g.api.snapshot().remoteAutoBuy,prefs[0]);
 assert.equal(g.api.send({type:'ready',roster:guest}),false);assert(g.api.send({type:'ready',roster:guest,autoBuy:prefs[1]}));await wait();
 assert.equal(h.api.snapshot().remoteAutoBuy,prefs[1]);assert.equal(h.api.snapshot().localAutoBuy,prefs[0]);assert.equal(g.api.snapshot().localAutoBuy,prefs[1]);return {h,g,link:links[n]};
}

function shortCreate(cfg,host,guest){const r=C.bridgeRosters445(cfg.bridgeSeed,[...host,...guest],false,true);const q=C.create(380,{teamFight305:true,rules364:true,objective310:'capture',captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:cfg.width,bridge377:true,bridgeSeed377:cfg.bridgeSeed,hero376:true,heroShapes376:[...host,...guest],teamRoster310:r.team,enemyRoster321:r.enemy,cpuSides:[1],chooseAny445:true});assert(C.valid(q));return q;}
async function anyRoom(cfg,host,guest,prefs){const h=client(),g=client(),n=links.length;assert(await h.api.host(cfg,h.callbacks));await wait();assert(await g.api.join(h.api.snapshot().code,g.callbacks));await wait();const a={type:'ready',roster:host,...(cfg.manualStarter?{autoBuy:prefs[0]}:{})},b={type:'ready',roster:guest,...(cfg.manualStarter?{autoBuy:prefs[1]}:{})};
 if(cfg.opposed){assert(g.api.send(b));await wait();assert(h.api.send(a));}else{assert(h.api.send(a));await wait();assert.equal(g.api.send({...b,roster:host}),false);assert(g.api.send(b));}
 await wait();assert(h.api.snapshot().localReady&&h.api.snapshot().remoteReady&&g.api.snapshot().localReady&&g.api.snapshot().remoteReady);return {h,g,link:links[n]};}

function seedFor(opposed){for(let seed=1;seed<15000;seed++){const r=C.bridgeRosters445(seed,[2,5],opposed,true),enemy=opposed?r.team:r.enemy;if(enemy.filter(h=>[2,6,7,8,9,10,11,13,16,19,20].includes(h)).length>=2&&!enemy.some(h=>[12,14].includes(h)))return seed;}}
function near(a,b){assert(Math.abs(a-b)<.002,JSON.stringify({a,b}));}

function pinkSeed(opp){for(let seed=1;seed<15000;seed++){const r=C.bridgeRosters445(seed,[1,2],opp,true),enemy=opp?r.team:r.enemy;if(enemy.some(h=>[2,6,7,8,9,10,11,13,16,19,20].includes(h))&&!enemy.some(h=>[12,14].includes(h)))return seed;}}
async function guestAct(r,q,side,a){assert(r.h.api.send({type:'state',state:q}));await wait();return (await intent(r,q,side,a)).next;}

function lateTime(q,time){q.time=time;q.progressState381.nextGoldAt=(Math.floor(time/C.passiveGoldPeriod443(q))+1)*C.passiveGoldPeriod443(q);const z=q.siegeState378,open=C.waveOpeningDelay400(q),interval=C.waveInterval407(q);z.waveSeq=Math.floor((time-open)/interval)+1;z.nextWaveAt=open+z.waveSeq*interval;z.nextId=1000+z.waveSeq*14;z.minions=[];return q;}




(async()=>{
 const all={...configFor(true,true),bridgeSeed:19,chooseAny:true,ringBounce:true,pinkHammer:true,respawnPace:true,decagon:true,towerNoShield:true,crownEnemySwap:true,blackVuln:true,yellowRate:true,normalHue:true,sustain:true,staffHue:true,paidKit:true,octBody:true,passiveRegen:true,cooldowns:true,octRupture:true,heroicTempo:true,orbit:true,stormfield:true,heroicIdentity:true,heroicGuard:true,heroicSustain:true,heroicCounter:true,bankTempo:true,heroicAI:true,crownShield:true,crownPulse:true,royalMercy:true};all.colorGrowth=true;all.combatHue=true;
 // Native wave farming: newly boosted Focus Magenta skill damage must remain hero-only,
 // Minion damage, gold and no self-heal/proc compare equal against Unbound.
 for(const hue of [null,'Magenta']){
  let z=create(all,[9],[6],[false,false]),id=z.heroOwners376.host,other=z.heroOwners376.guest;
  z=act(z,0,{type:'weapon386',id,kind:'focus'},'host');z=act(z,1,{type:'weapon386',id:other,kind:'blade'},'guest');
  for(const p of z.progressState381.heroes){p.gold=2000;p.xp=1120;}
  if(hue)for(const h of ['Red','Purple','Magenta'])z=act(z,0,{type:'hue387',id,hue:h},'host');
  z.nextCPU=[1000000,1000000];for(const v of z.units){v.x=v.side?450:180;v.y=80;v.cooldowns.basic=v.cooldowns.attack=v.cooldowns.defend=1000000;z.weaponState386.heroes.find(w=>w.id===v.id).departed=true;}
  let hero=C.find(z,id);hero.x=320;hero.y=50;hero.hp=hero.maxHP-25;
  while(z.siegeState378.waveSeq===0)z=tick(z,Math.min(1000,z.siegeState378.nextWaveAt-z.time));
  const m=z.siegeState378.minions.find(v=>v.side===1&&v.role==='circle');for(const v of z.siegeState378.minions){v.x=v.side?550:80;v.y=40;}
  m.x=328;m.y=50;const screen=z.siegeState378.minions.find(v=>v.side===0&&v.role==='circle');screen.x=326;screen.y=50;C.find(z,id).cooldowns.attack=0;z=act(z,0,{type:'attack',id,target:m.id},'host');
  let damage=0;const gold=C.progress381(z,id).gold;for(let i=0;i<40;i++){z=tick(z,50);const hit=z.events.find(e=>e.type==='siege-hit378'&&e.actor===id&&e.target===m.id);if(hit){damage=hit.damage;break;}}
  assert(damage>0,JSON.stringify({h:C.find(z,id),m:C.target378(z,m.id),events:z.events.slice(-15)}));assert(!z.events.some(e=>e.actor===id&&['ability-hue-hit434','hue-splash387','black-vuln457'].includes(e.type)));assert(!z.events.some(e=>e.skill==='Ability Hue drain'&&e.actor===id));
  if(!hue)globalThis.farmBaseline=[damage,C.progress381(z,id).gold-gold];else assert.deepEqual([damage,C.progress381(z,id).gold-gold],globalThis.farmBaseline);
  console.log('PASS minion damage/gold equality, no hue collateral or drain',hue,damage,C.progress381(z,id).gold-gold);
 }
 // Ordinary Red/Black/Blue attack on actual farm targets: no bonus/wound/cleave or resource loop.
 let farmReference;
 for(const hue of [null,'Red','Black','Blue']){
  let z=create(all,[2],[6],[false,false]),id=z.heroOwners376.host,other=z.heroOwners376.guest;
  z=act(z,0,{type:'weapon386',id,kind:'blade'},'host');z=act(z,1,{type:'weapon386',id:other,kind:'blade'},'guest');
  for(const p of z.progressState381.heroes)p.gold=2000;
  if(hue)z=act(z,0,{type:'hue387',id,hue},'host');
  z.nextCPU=[1000000,1000000];for(const v of z.units){v.x=v.side?450:180;v.y=80;v.cooldowns.basic=v.cooldowns.attack=v.cooldowns.defend=1000000;z.weaponState386.heroes.find(w=>w.id===v.id).departed=true;}
  const hero=C.find(z,id);hero.x=320;hero.y=50;
  while(z.siegeState378.waveSeq===0)z=tick(z,Math.min(1000,z.siegeState378.nextWaveAt-z.time));
  for(const v of z.siegeState378.minions){v.x=v.side?550:80;v.y=40;}
  const m=z.siegeState378.minions.find(v=>v.side===1&&v.role==='circle'),screen=z.siegeState378.minions.find(v=>v.side===0&&v.role==='circle');m.x=328;m.y=50;screen.x=326;screen.y=50;C.find(z,id).cooldowns.basic=0;
  z=act(z,0,{type:'basic-target',ids:[id],target:m.id},'host');const gold=C.progress381(z,id).gold;
  let hit;for(let i=0;i<40&&!hit;i++){z=tick(z,50);hit=z.events.find(e=>e.type==='siege-hit378'&&e.actor===id&&e.target===m.id);}
  assert(hit,JSON.stringify(z.events.slice(-10)));assert(!z.events.some(e=>e.actor===id&&['normal-hue459','black-vuln457','hue-splash387'].includes(e.type)));
  const pair=[hit.damage,C.progress381(z,id).gold-gold];if(hue)assert.deepEqual(pair,farmReference);else farmReference=pair;
  console.log('PASS actual normal auto minion no hue exploit',hue,pair);
 }
 const bad=client();for(const cfg of [{...all,combatHue:false},{...all,combatHue:'true'},{...all,colorGrowth:undefined},{...normal,range:true,roll:true,regularKit:true,crownPulse:true,combatHue:true}])assert.equal(await bad.api.host(cfg,bad.callbacks),false);
 for(const opp of [false,true])for(const marked of [false,true]){
  const cfg={...all};if(!opp)delete cfg.opposed;if(!marked)delete cfg.combatHue;
  const host=[2],guest=[6],prefs=[false,false],r=await anyRoom(cfg,host,guest,prefs);
  const s=create(cfg,host,guest,prefs),otherCfg={...cfg};if(marked)delete otherCfg.combatHue;else otherCfg.combatHue=true;
  assert.equal(r.h.api.send({type:'state',state:create(otherCfg,host,guest,prefs)}),false);
  assert(r.h.api.send({type:'state',state:s}));await wait();let q=s;
  const id=q.heroOwners376.guest,hid=q.heroOwners376.host,side=opp?1:0;
  q=act(q,0,{type:'weapon386',id:hid,kind:'blade'},'host');
  q=await guestAct(r,q,side,{type:'weapon386',id,kind:'blade'});
  for(const p of q.progressState381.heroes)p.gold=2000;
  for(const [owner,who,team,path] of [['host',hid,0,['Yellow','Orange','Amber']],['guest',id,side,['Yellow','Green','Chartreuse']]]){
   const initial=C.basicCadence(q,C.find(q,who)),rate=C.weapon386(q,who).ratePct;
   for(const [i,hue] of path.entries()){
    const action={type:'hue387',id:who,hue},before=C.progress381(q,who).gold,price=C.hueOptions387(q,who).find(v=>v.hue===hue).cost;
    q=owner==='guest'?await guestAct(r,q,team,action):act(q,team,action,'host');
    assert.equal(C.progress381(q,who).gold,before-price);assert.equal(C.hue387(q,who).hue,hue);
    const desired=(marked?[30,60,90]:[11,22,33])[i];assert.equal(C.hue387(q,who).effects.normalAttackRatePct,desired);
    assert(Math.abs(C.basicCadence(q,C.find(q,who))-initial*(100+rate)/(100+rate+desired))<=1.1);
    console.log('PASS actual paid hue/cadence',opp,marked,owner,hue,desired,C.basicCadence(q,C.find(q,who)));
   }
  }
  // Reset fresh at home, preserve authentic purchase and intent execution for every layer.
  q=create(cfg,host,guest,prefs);q=act(q,0,{type:'weapon386',id:hid,kind:'blade'},'host');q=await guestAct(r,q,side,{type:'weapon386',id,kind:'blade'});
  for(const p of q.progressState381.heroes)p.gold=2000;
  for(const [owner,who,team] of [['host',hid,0],['guest',id,side]]){
   for(const [i,hue] of ['Red','Orange','Vermillion'].entries()){
    const action={type:'hue387',id:who,hue},before=C.progress381(q,who).gold,price=C.hueOptions387(q,who).find(v=>v.hue===hue).cost;
    q=owner==='guest'?await guestAct(r,q,team,action):act(q,team,action,'host');assert.equal(C.progress381(q,who).gold,before-price);
    const want=(marked?[50,70,90]:[18,27,40.5])[i];assert.equal(C.hue387(q,who).effects.normalBurstPct,want);
    let battle=plain(q);battle.nextCPU=[1000000,1000000];for(const v of battle.units){v.x=v.side?450:180;v.y=80;v.cooldowns.basic=v.cooldowns.attack=v.cooldowns.defend=1000000;battle.weaponState386.heroes.find(w=>w.id===v.id).departed=true;}
    const u=C.find(battle,who),t=battle.units.find(v=>v.side!==team);u.x=320;u.y=50;t.x=328;t.y=50;u.cooldowns.basic=0;
    const attack={type:'basic-target',ids:[who],target:t.id};battle=owner==='guest'?await guestAct(r,battle,team,attack):act(battle,team,attack,'host');
    const b=advance(battle,900),event=b.events.find(e=>e.actor===who&&e.skill==='Primary Burst');assert(event,JSON.stringify(b.events));
    const cap=marked?[8,10,12][i]:6,nominal=C.skills(u.shape,battle).basic.damage*(1+C.weapon386(battle,who).damagePct/100);
    near(event.bonus,Math.min(cap,nominal*want/100));assert.equal(b.events.filter(e=>e.actor===who&&e.skill==='Primary Burst').length,1);
    assert(r.h.api.send({type:'state',state:b}));await wait();assert.deepEqual(plain(r.g.packets.at(-1).state),plain(b));
    console.log('PASS paid actual Red burst',opp,marked,owner,hue,want,event.bonus,cap);
   }
  }
  // Actual Black attacks share target cap across owners in co-op; versus each owns an independent enemy.
  q=create(cfg,host,guest,prefs);q=act(q,0,{type:'weapon386',id:hid,kind:'blade'},'host');q=await guestAct(r,q,side,{type:'weapon386',id,kind:'blade'});
  for(const p of q.progressState381.heroes)p.gold=2000;
  q=act(q,0,{type:'hue387',id:hid,hue:'Black'},'host');q=await guestAct(r,q,side,{type:'hue387',id,hue:'Black'});
  q.nextCPU=[1000000,1000000];for(const v of q.units){v.x=v.side?450:180;v.y=80;v.cooldowns.basic=v.cooldowns.attack=v.cooldowns.defend=1000000;q.weaponState386.heroes.find(w=>w.id===v.id).departed=true;}
  const targets=[q.units.find(v=>v.side===1&&v.id!==id),opp?q.units.find(v=>v.side===0&&v.id!==hid):q.units.find(v=>v.side===1&&v.id!==id)];
  const lim=marked?5:2;
  for(const [j,t] of targets.entries()){t.x=328+j*40*(opp?1:0);t.y=50;t.hp=t.maxHP;}
  C.find(q,hid).x=320;C.find(q,hid).y=50;C.find(q,id).x=opp?360:321;C.find(q,id).y=50;
  const countByTarget=new Map();
  for(let i=0;i<(opp?8:4);i++){
   const guestTurn=i%2===1,who=guestTurn?id:hid,team=guestTurn?side:0,tid=targets[guestTurn?1:0].id;
   C.find(q,who).cooldowns.basic=0;const a={type:'basic-target',ids:[who],target:tid};
   q=guestTurn?await guestAct(r,q,team,a):act(q,team,a,'host');const start=q.seq;
   q=advance(q,900);const ev=q.events.find(e=>e.seq>start&&e.actor===who&&e.target===tid&&e.type==='black-vuln457');assert(ev,JSON.stringify(q.events.slice(-10)));
   C.find(q,who).cooldowns.basic=1000000;
   const count=(countByTarget.get(tid)||0)+1;countByTarget.set(tid,count);assert.equal(ev.pct,Math.min(3,count)*lim);
   assert.equal(C.blackVulnerability457(q,C.find(q,tid)).pct,Math.min(3,count)*lim);
  }
  for(const t of new Set(targets.map(v=>v.id))){const bad=plain(q);bad.units.find(v=>v.id===t).blackVuln457.rates[0]=lim+1;assert.equal(r.h.api.send({type:'state',state:bad}),false);}
  assert(r.h.api.send({type:'state',state:q}));await wait();assert.deepEqual(plain(r.g.packets.at(-1).state),plain(q));
  q=advance(q,3100);for(const tid of countByTarget.keys())assert.equal(C.blackVulnerability457(q,C.find(q,tid)),null);
  console.log('PASS actual Black global three-stack cap and expiry',opp?'opposed':'co-op',marked,lim*3);
  assert(r.h.api.send({type:'state',state:q}));await wait();assert.deepEqual(plain(r.g.packets.at(-1).state),plain(q));
  assert.equal(r.g.api.send({type:'intent',action:{type:'hue387',id:hid,hue:'Red'}}),false);
  const forged=plain(q);if(marked)delete forged.combatHue486;else forged.combatHue486=true;const count=r.g.packets.length;injectSnapshot(r.g,r.link,forged);await wait();assert.equal(r.g.packets.length,count);
  await close(r);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
