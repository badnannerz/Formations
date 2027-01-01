const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{EventEmitter}=require('node:events'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync(process.argv[2]||'/tmp/tf489-transport/team-fight-online.js','utf8'),rooms=new Map(),links=[],later=fn=>queueMicrotask(fn);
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
 const opts={teamFight305:true,rules364:true,objective310:config.objective,captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:config.width,teamRoster310:r.team,enemyRoster321:r.enemy,cpuSides:b?(opposed?[]:[1]):[],...(config.range?{range425:true}:{}),...(config.late?{late426:true}:{}),...(config.stats?{stats428:true}:{}),...(config.lens?{lens429:true}:{}),...(config.diamond?{diamond430:true}:{}),...(config.minion?{minion431:true}:{}),...(config.ring?{ring432:true}:{}),...(config.roll?{rollRefresh432:true}:{}),...(config.weave?{weave433:true}:{}),...(config.focusHue?{focusHue434:true}:{}),...(config.familyHue?{familyHue435:true}:{}),...(config.martialHue?{martialHue436:true}:{}),...(config.pentagonBlade?{pentagonBlade437:true}:{}),...(config.selfishHue?{selfishHue439:true}:{}),...(config.universalSupport?{universalSupport440:true}:{}),...(config.universalMartial?{universalMartial441:true}:{}),...(config.wingHue?{wingHue442:true}:{}),...(config.goldPace?{goldPace443:true}:{}),...(config.manualStarter?{manualStarter444:true,...(prefs?{autoBuyPrefs444:prefs}:{})}:{}),...(config.chooseAny?{chooseAny445:true}:{}),...(config.ringBounce?{ringBounce447:true}:{}),...(config.pinkHammer?{pinkHammer449:true}:{}),...(config.respawnPace?{respawnPace451:true}:{}),...(config.decagon?{decagon452:true}:{}),...(config.towerNoShield?{towerNoShield453:true}:{}),...(config.crownEnemySwap?{crownEnemySwap455:true}:{}),...(config.blackVuln?{blackVuln457:true}:{}),...(config.yellowRate?{yellowRate458:true}:{}),...(config.normalHue?{normalHue459:true}:{}),...(config.sustain?{sustain460:true}:{}),...(config.staffHue?{staffHue461:true}:{}),...(config.paidKit?{paidKit462:true}:{}),...(config.octBody?{octBody464:true}:{}),...(config.passiveRegen?{passiveRegen465:true}:{}),...(config.cooldowns?{cooldown466:true}:{}),...(config.octRupture?{octRupture468:true}:{}),...(config.heroicTempo?{heroicTempo469:true}:{}),...(config.orbit?{orbit470:true}:{}),...(config.stormfield?{stormfield471:true}:{}),...(config.heroicIdentity?{heroicIdentity472:true}:{}),...(config.heroicGuard?{heroicGuard473:true}:{}),...(config.heroicSustain?{heroicSustain474:true}:{}),...(config.heroicCounter?{heroicCounter475:true}:{}),...(config.bankTempo?{bankTempo476:true}:{}),...(config.heroicAI?{heroicAI477:true}:{}),...(config.regularKit?{regularKit479:true}:{}),...(config.crownShield?{crownShield479:true}:{}),...(config.crownPulse?{crownPulse480:true}:{}),...(config.royalMercy?{royalMercy484:true}:{}),...(config.colorGrowth?{colorGrowth485:true}:{}),...(config.combatHue?{combatHue486:true}:{}),...(config.levelHP?{levelHP487:true}:{}),...(config.brownHP?{brownHP487:true}:{}),...(config.chainAP?{chainAP488:true}:{}),...(config.casterHue?{casterHue489:true}:{}),...(b?{bridge377:true,bridgeSeed377:config.bridgeSeed,hero376:true,heroShapes376:[...host,...guest],siege378:true,longBridge380:true,progress381:true,spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,tower404:true,autoBuy405:true,fortress406:true,lane407:true,weaponRoles411:true,aram412:true,hots413:true,teamfight414:true,heroic416:true,...(opposed?{opposed417:true}:{}),shield418:true,crown420:true,xp421:true,build423:true,shopDepth424:true}:{})};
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
 const all={...configFor(true,true),bridgeSeed:19,chooseAny:true,ringBounce:true,pinkHammer:true,respawnPace:true,decagon:true,towerNoShield:true,crownEnemySwap:true,blackVuln:true,yellowRate:true,normalHue:true,sustain:true,staffHue:true,paidKit:true,octBody:true,passiveRegen:true,cooldowns:true,octRupture:true,heroicTempo:true,orbit:true,stormfield:true,heroicIdentity:true,heroicGuard:true,heroicSustain:true,heroicCounter:true,bankTempo:true,heroicAI:true,crownShield:true,crownPulse:true,royalMercy:true};all.colorGrowth=true;all.combatHue=true;all.levelHP=true;all.brownHP=true;all.chainAP=true;all.casterHue=true;
 // Actual live minions: role AP baseline is allowed, caster hue damage/echo/ripple/wound/drain must not apply.
 for(const kind of ['staff','focus']){let baseline;
  for(const hue of [null,'Red','Yellow','Blue','Black','White']){
   let q=create(all,[8],[2],[false,false]),id=q.heroOwners376.host;q=act(q,0,{type:'weapon386',id,kind},'host');q=act(q,1,{type:'weapon386',id:q.heroOwners376.guest,kind:'blade'},'guest');
   for(const p of q.progressState381.heroes){p.gold=1000;if(C.find(q,p.id).side===0)p.xp=C.xpThresholds421(q)[1];}
   for(const v of q.units){const w=C.weapon386(q,v.id);v.maxHP=Math.round(C.levelBaseHP487(q,v)*(1+w.hpPct/100)+w.hpFlat);v.hp=v.maxHP;}if(hue)q=act(q,0,{type:'hue387',id,hue},'host');
   q.nextCPU=[1000000,1000000];for(const v of q.units){v.x=v.side?450:180;v.y=80;v.cooldowns.basic=v.cooldowns.attack=v.cooldowns.defend=1000000;q.weaponState386.heroes.find(w=>w.id===v.id).departed=true;}
   C.find(q,id).x=320;C.find(q,id).y=50;C.find(q,id).hp-=30;
   while(q.siegeState378.waveSeq===0)q=tick(q,Math.min(1000,q.siegeState378.nextWaveAt-q.time));
   for(const v of q.siegeState378.minions){v.x=v.side?550:80;v.y=40;}
   const [primary,next]=q.siegeState378.minions.filter(v=>v.side===1&&v.role==='circle'),[screen,screen2]=q.siegeState378.minions.filter(v=>v.side===0&&v.role==='circle');
   primary.x=327;primary.y=50;next.x=327;next.y=54;screen.x=325;screen.y=50;screen2.x=325;screen2.y=54;
   C.find(q,id).cooldowns.defend=0;const start=q.seq;q=act(q,0,{type:'defend',id,x:335,y:50},'host');q=advance(q,1000);
   const e=q.events.filter(e=>e.seq>start&&e.actor===id),hit=e.find(e=>e.type==='siege-hit378'&&e.target===primary.id);assert(hit);assert(!e.some(e=>e.type.startsWith('caster-')||e.type==='black-vuln457'||e.skill==='Class Sustain'));if(!hue)baseline=hit.damage;else near(hit.damage,baseline);
   C.find(q,id).cooldowns.basic=0;q=act(q,0,{type:'basic-target',ids:[id],target:primary.id},'host');q=advance(q,650);
   const hop=q.events.find(e=>e.type==='chain313'&&e.actor===id&&e.target===next.id);assert(hop);near(hop.nominal488,7*.6*C.weapon386(q,id).spellFactor);
   console.log('PASS actual caster hue excludes minion skill + chain color',kind,hue,hit.damage,hop.nominal488);
  }
 }
 const bad=client();for(const c of [{...all,casterHue:false},{...all,casterHue:'true'},{...all,chainAP:undefined},{...normal,range:true,roll:true,regularKit:true,casterHue:true}])assert.equal(await bad.api.host(c,bad.callbacks),false);
 for(const opp of [false,true])for(const who of ['host','guest']){
  const h=who==='host'?[8]:[2],g=who==='guest'?[8]:[2],prefs=[false,false],side=opp&&who==='guest'?1:0;
  const cfg={...all};if(!opp)delete cfg.opposed;
  for(let seed=1;;seed++){const r=C.bridgeRosters445(seed,[...h,...g],opp,true),foes=side===0?r.enemy:r.team;if(foes.filter(v=>[2,6,8,9,10,11,13,19,20].includes(v)).length>=2&&!foes.includes(12)){cfg.bridgeSeed=seed;break;}}
  const r=await anyRoom(cfg,h,g,prefs),init=create(cfg,h,g,prefs),other={...cfg};delete other.casterHue;
  assert.equal(r.h.api.send({type:'state',state:create(other,h,g,prefs)}),false);assert(r.h.api.send({type:'state',state:init}));await wait();
  for(const [kind,hue] of [['staff','Red'],['staff','Yellow'],['staff','Blue'],['staff','Black'],['staff','White'],['staff','Brown'],['focus','Red'],['focus','Yellow'],['focus','Blue'],['focus','Black'],['focus','White'],['focus','Brown']]){
   let q=create(cfg,h,g,prefs),hid=q.heroOwners376.host,gid=q.heroOwners376.guest,id=who==='host'?hid:gid;
   q=act(q,0,{type:'weapon386',id:hid,kind:who==='host'?kind:'blade'},'host');q=await guestAct(r,q,opp?1:0,{type:'weapon386',id:gid,kind:who==='guest'?kind:'blade'});
   for(const p of q.progressState381.heroes)p.gold=1000;
   const apply=async(s,a)=>who==='guest'?await guestAct(r,s,side,a):act(s,side,a,'host');
   const before=C.basicCadence(q,C.find(q,id));q=await apply(q,{type:'hue387',id,hue});assert.equal(C.basicCadence(q,C.find(q,id)),before);assert.equal(C.hue387(q,id).effects.normalAttackRatePct,0);
   assert.equal(C.weapon386(q,id).spellFactor,kind==='staff'?1.25:1.5);
   for(const p of q.progressState381.heroes)if(C.find(q,p.id).side===side)p.xp=C.xpThresholds421(q)[1];
   q.nextCPU=[1000000,1000000];for(const v of q.units){v.x=v.side?450:180;v.y=80;v.cooldowns.basic=v.cooldowns.attack=v.cooldowns.defend=1000000;q.weaponState386.heroes.find(w=>w.id===v.id).departed=true;const w=C.weapon386(q,v.id);v.maxHP=Math.round(C.levelBaseHP487(q,v)*(1+(w.hpPct+C.brownHpPct487(q,v))/100)+w.hpFlat);v.hp=v.maxHP;}
   const u=C.find(q,id),foes=q.units.filter(v=>v.side!==side&&[2,6,8,9,10,11,13,19,20].includes(v.shape)),[primary,next]=foes;u.x=320;u.y=50;primary.x=327;primary.y=50;next.x=327;next.y=55;u.hp=u.maxHP-30;u.cooldowns.defend=0;
   // Actual normal single auto first, not marked or a chain. No caster hue proc or rate.
   let auto=plain(q);C.find(auto,id).cooldowns.basic=0;auto=await apply(auto,{type:'basic-target',ids:[id],target:primary.id});auto=advance(auto,650);const ae=auto.events.filter(e=>e.actor===id);assert(ae.some(e=>e.type==='hit'&&e.basic&&e.target===primary.id));assert(!ae.some(e=>e.type.startsWith('caster-')||e.type==='black-vuln457'||e.skill==='Class Sustain'||e.skill==='Primary Drain'||e.skill==='Staff Primary Drain'));
   // Real regular aimed ability, capture pending echo exactly on first class effect.
   const start=q.seq;q=await apply(q,{type:'defend',id,x:335,y:50});let hit,events=[],seq=q.seq;
   for(let i=0;i<40&&!hit;i++){q=tick(q,50);events.push(...q.events.filter(e=>e.seq>seq));seq=q.seq;hit=events.find(e=>e.actor===id&&e.type==='hit'&&e.target===primary.id&&!e.basic);}
   assert(hit,JSON.stringify(events));near(hit.damage,6*C.weapon386(q,id).spellFactor*(hue==='Red'?1.15:1));
   if(hue==='Yellow'){
    const echo=events.find(e=>e.type==='caster-echo-start489'&&e.actor===id);assert(echo);near(echo.amount,hit.damage*.3);assert.equal(echo.at,echo.time+500);assert.equal(echo.readyAt,echo.time+8000);
    assert(q.casterEchoes489.length===1);assert(r.h.api.send({type:'state',state:q}));await wait();assert.deepEqual(plain(r.g.packets.at(-1).state),plain(q));
    for(const mutate of [z=>z.casterEchoes489[0].amount=17,z=>z.casterEchoes489[0].owner=primary.id,z=>z.casterEchoes489[0].at=q.time+501]){const forged=plain(q);mutate(forged);assert.equal(r.h.api.send({type:'state',state:forged}),false);}
    q=advance(q,450);assert(q.casterEchoes489.length===1);q=tick(q,50);const done=q.events.find(e=>e.type==='caster-echo-impact489'&&e.actor===id);assert(done);assert.equal(done.time-echo.time,500);assert.equal(C.find(q,id).casterEchoReady489,echo.readyAt);
   }else if(hue==='Blue')assert(events.some(e=>e.type==='caster-ripple489'&&e.kind==='damage'&&e.actor===id));else if(hue==='Black')assert(events.some(e=>e.type==='black-vuln457'&&e.actor===id&&e.pct===5));else if(hue==='White')assert(events.some(e=>e.type==='heal'&&e.actor===id&&e.skill==='Class Sustain'));else if(hue==='Brown')assert(C.find(q,id).guard?.rate===.1);
   // AP chain remains basic collateral and may use Red AP factor, but never creates caster echoes/wounds etc.
   C.find(q,id).cooldowns.basic=0;const beforeChain=q.seq;q=await apply(q,{type:'basic-target',ids:[id],target:primary.id});q=advance(q,650);const chain=q.events.filter(e=>e.seq>beforeChain&&e.actor===id),hop=chain.find(e=>e.type==='chain313'&&e.hop===1);assert(hop);near(hop.nominal488,C.chainAPInfo488(q,id,true).first);assert(!chain.some(e=>e.type.startsWith('caster-')||e.type==='black-vuln457'||e.skill==='Class Sustain'));
   assert(r.h.api.send({type:'state',state:q}));await wait();assert.deepEqual(plain(r.g.packets.at(-1).state),plain(q));console.log('PASS paired caster hue class-only',opp,who,kind,hue,hit.damage,hop.nominal488);
  }
  const forged=plain(init);delete forged.casterHue489;const count=r.g.packets.length;injectSnapshot(r.g,r.link,forged);await wait();assert.equal(r.g.packets.length,count);await close(r);
 }
 // Actual paired class support: Moon heal, echo, ripple, wound, ward, and no optional weapon-active hue.
 for(const opp of [false,true])for(const who of ['host','guest']){
  const h=who==='host'?[2]:[8],g=who==='guest'?[2]:[8],prefs=[false,false],side=opp&&who==='guest'?1:0,cfg={...all};if(!opp)delete cfg.opposed;
  const r=await anyRoom(cfg,h,g,prefs);
  for(const kind of ['staff','focus'])for(const hue of ['Red','Yellow','Blue','Black','White','Brown']){
   let q=create(cfg,h,g,prefs),hid=q.heroOwners376.host,gid=q.heroOwners376.guest,id=who==='host'?hid:gid;
   q=act(q,0,{type:'weapon386',id:hid,kind:who==='host'?kind:'blade'},'host');q=await guestAct(r,q,opp?1:0,{type:'weapon386',id:gid,kind:who==='guest'?kind:'blade'});
   for(const p of q.progressState381.heroes)p.gold=1000;const apply=async(s,a)=>who==='guest'?await guestAct(r,s,side,a):act(s,side,a,'host');q=await apply(q,{type:'hue387',id,hue});
   for(const p of q.progressState381.heroes)if(C.find(q,p.id).side===side)p.xp=C.xpThresholds421(q)[1];
   q.nextCPU=[1000000,1000000];for(const v of q.units){v.x=v.side?450:180;v.y=80;v.cooldowns.basic=v.cooldowns.attack=v.cooldowns.defend=1000000;q.weaponState386.heroes.find(w=>w.id===v.id).departed=true;const w=C.weapon386(q,v.id);v.maxHP=Math.round(C.levelBaseHP487(q,v)*(1+(w.hpPct+C.brownHpPct487(q,v))/100)+w.hpFlat);v.hp=v.maxHP;}
   const u=C.find(q,id),allies=q.units.filter(v=>v.side===side&&v.id!==id),[target,next]=allies,foe=q.units.find(v=>v.side!==side);
   u.x=320;u.y=50;u.hp=u.maxHP-30;target.x=325;target.y=50;target.hp=1;next.x=326;next.y=54;next.hp=1;foe.x=330;foe.y=50;u.cooldowns.defend=0;
   if(kind==='staff'){let a=plain(q),start=a.seq;a=await apply(a,{type:'weapon-active390',id,target:target.id});a=advance(a,600);const appeared=a.events.filter(e=>e.seq>start&&e.actor===id);assert(appeared.some(e=>e.type==='heal'));assert(!appeared.some(e=>e.type.startsWith('caster-')||e.type==='black-vuln457'||e.skill==='Class Sustain'||e.skill==='Red Class Heal'));}
   let start=q.seq;q=await apply(q,{type:'defend',id,target:target.id});const direct=q.events.filter(e=>e.seq>start&&e.actor===id),heal=direct.find(e=>e.skill==='Lunar Mend'&&e.type==='heal');assert(heal);
   const w=C.weapon386(q,id);near(heal.heal,Math.min(target.maxHP-target.hp,C.skills(2,q).defend.heal*w.healFactor));
   if(hue==='Red'){const extra=direct.find(e=>e.skill==='Red Class Heal');assert(extra);near(extra.heal,Math.min(target.maxHP-target.hp-heal.heal,heal.heal*.15));}
   if(hue==='Yellow'){const echo=direct.find(e=>e.type==='caster-echo-start489');assert(echo);assert.equal(echo.kind,'heal');assert.equal(echo.at,echo.time+500);assert.equal(echo.readyAt,echo.time+8000);near(echo.amount,Math.min(6,heal.heal*.3));q=advance(q,500);assert(q.events.some(e=>e.type==='caster-echo-impact489'&&e.castTime!==undefined||e.type==='caster-echo-impact489'&&e.actor===id&&e.kind==='heal'));}
   if(hue==='Blue'){assert(direct.some(e=>e.type==='caster-ripple489'&&e.kind==='heal'));}
   if(hue==='Black'){assert(direct.some(e=>e.type==='black-vuln457'&&e.pct===5));}
   if(hue==='White'){assert(direct.some(e=>e.skill==='Class Sustain'));}
   if(hue==='Brown'){assert(C.find(q,target.id).guard?.rate===.1);}
   assert(r.h.api.send({type:'state',state:q}));await wait();assert.deepEqual(plain(r.g.packets.at(-1).state),plain(q));
   console.log('PASS paired class support and no weapon hue',opp,who,kind,hue,heal.heal);
  }
  await close(r);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
