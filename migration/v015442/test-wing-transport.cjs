const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{EventEmitter}=require('node:events'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync(process.argv[2]||'/tmp/tf442-transport/team-fight-online.js','utf8'),rooms=new Map(),links=[],later=fn=>queueMicrotask(fn);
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
function create(config,host,guest){const b=config.bridge,d=b?C.bridgeDraft377(config.bridgeSeed):null,opposed=config.opposed,r=b?(opposed?C.opposedRosters417(config.bridgeSeed,[host[0],guest[0]]):{team:[host[0],guest[0],d[6]],enemy:d.slice(10,13)}):{team:host,enemy:guest};
 const opts={teamFight305:true,rules364:true,objective310:config.objective,captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:config.width,teamRoster310:r.team,enemyRoster321:r.enemy,cpuSides:b?(opposed?[]:[1]):[],...(config.range?{range425:true}:{}),...(config.late?{late426:true}:{}),...(config.stats?{stats428:true}:{}),...(config.lens?{lens429:true}:{}),...(config.diamond?{diamond430:true}:{}),...(config.minion?{minion431:true}:{}),...(config.ring?{ring432:true}:{}),...(config.roll?{rollRefresh432:true}:{}),...(config.weave?{weave433:true}:{}),...(config.focusHue?{focusHue434:true}:{}),...(config.familyHue?{familyHue435:true}:{}),...(config.martialHue?{martialHue436:true}:{}),...(config.pentagonBlade?{pentagonBlade437:true}:{}),...(config.selfishHue?{selfishHue439:true}:{}),...(config.universalSupport?{universalSupport440:true}:{}),...(config.universalMartial?{universalMartial441:true}:{}),...(config.wingHue?{wingHue442:true}:{}),...(b?{bridge377:true,bridgeSeed377:config.bridgeSeed,hero376:true,heroShapes376:[host[0],guest[0]],siege378:true,longBridge380:true,progress381:true,spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,tower404:true,autoBuy405:true,fortress406:true,lane407:true,weaponRoles411:true,aram412:true,hots413:true,teamfight414:true,heroic416:true,...(opposed?{opposed417:true}:{}),shield418:true,crown420:true,xp421:true,build423:true,shopDepth424:true}:{})};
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
function configFor(opposed,marked){for(let seed=1;seed<15000;seed++){const d=C.bridgeDraft377(seed);if(!d.slice(3,6).includes(2))continue;const cfg={...base,bridgeSeed:seed,range:true,late:true,stats:true,lens:true,diamond:true,minion:true,ring:true,roll:true,weave:true,focusHue:true,familyHue:true,martialHue:true,pentagonBlade:true,selfishHue:true,universalSupport:true,universalMartial:true,...(opposed?{opposed:true}:{}),...(marked?{wingHue:true}:{})},o=create(cfg,[d[0]],[2]),side=opposed?1:0;if(o.units.filter(u=>u.side!==side&&validFoe(u)).length>=2&&!o.units.some(u=>u.side!==side&&u.shape===14))return cfg;}throw Error('no seed');}
function near(a,b){assert(Math.abs(a-b)<.002,JSON.stringify({a,b}));}





const kinds=['blade','hammer','lance','staff','focus','daggers'],hues=['Red','Yellow','Blue','White','Black','Brown'];
async function guestAct(r,q,side,a){assert(r.h.api.send({type:'state',state:q}));await wait();return (await intent(r,q,side,a)).next;}
(async()=>{
 const badHost=client(),b=configFor(false,false);
 for(const c of [{...b,wingHue:false},{...b,wingHue:'true'},{...b,wingHue:true,universalMartial:undefined},{...b,wingHue:true,siege:undefined},{...normal,wingHue:true}])assert.equal(await badHost.api.host(c,badHost.callbacks),false);
 for(const opposed of [false,true]){
 const cfg=configFor(opposed,true),oldCfg={...cfg};delete oldCfg.wingHue;
 const host=[C.bridgeDraft377(cfg.bridgeSeed)[0]],guest=[2],r=await room(cfg,host,guest),s=create(cfg,host,guest),id=s.heroOwners376.guest,hid=s.heroOwners376.host,side=opposed?1:0,foes=s.units.filter(u=>u.side!==side&&validFoe(u)),tid=foes[0].id,otherId=foes[1].id,mates=s.units.filter(u=>u.side===side&&u.id!==id),ally=mates[0].id,otherAlly=mates[1].id,branch=opposed?'B':'A',opposite=opposed?'A':'B';
 assert.equal(r.h.api.send({type:'state',state:create(oldCfg,host,guest)}),false);assert(r.h.api.send({type:'state',state:s}));await wait();assert.equal(r.g.packets.at(-1).state.wingHue442,true);assert.equal(r.g.api.send({type:'intent',action:{type:'late426',id:hid,choice:'wing'}}),false);assert.equal(r.g.api.send({type:'intent',action:{type:'late426',id,choice:'wing',extra:1}}),false);
 let nonbase=create(cfg,host,guest);nonbase=act(nonbase,side,{type:'auto-buy405',id,enabled:false},'guest');nonbase.progressState381.heroes.find(x=>x.id===id).gold=1000;nonbase=act(nonbase,side,{type:'hue387',id,hue:'Blue'},'guest');nonbase=act(nonbase,side,{type:'hue387',id,hue:'Purple'},'guest');for(let i=0;i<2;i++)nonbase=act(nonbase,side,{type:'weapon386',id,branch},'guest');assert.equal(C.preview(nonbase,side,{type:'late426',id,choice:'wing'},'guest').ok,false);
 const specimens={};
 for(const kind of kinds)for(const hue of hues){
 let q=create(cfg,host,guest);q=act(q,side,{type:'auto-buy405',id,enabled:false},'guest');if(C.weapon386(q,id).kind!==kind)q=act(q,side,{type:'weapon386',id,kind},'guest');q.progressState381.heroes.find(x=>x.id===id).gold=1000;
 q=await guestAct(r,q,side,{type:'hue387',id,hue});assert.equal(C.preview(q,side,{type:'late426',id,choice:'wing'},'guest').ok,false);
 for(let i=0;i<2;i++)q=await guestAct(r,q,side,{type:'weapon386',id,branch});
 assert(C.lateShop426(q,id).options.find(x=>x.choice==='wing').ok);const gold=C.progress381(q,id).gold,poor=plain(q);poor.progressState381.heroes.find(x=>x.id===id).gold=269;assert.equal(C.preview(poor,side,{type:'late426',id,choice:'wing'},'guest').ok,false);
 q=await guestAct(r,q,side,{type:'late426',id,choice:'wing'});assert.equal(C.progress381(q,id).gold,gold-270);assert.equal(C.progress381(q,id).level,1);assert.equal(C.lateShop426(q,id).final,'wing');assert(C.hue387(q,id).wing.active);assert(C.hueOptions387(q,id).every(v=>!v.ok));
 for(const choice of ['A','B','wing'])assert.equal(C.preview(q,side,{type:'late426',id,choice},'guest').ok,false);assert(C.weaponOptions386(q,id).some(v=>v.branch===opposite&&v.ok));
 specimens[kind+'/'+hue]=plain(q);q=await guestAct(r,q,side,{type:'weapon386',id,branch:opposite});q=await guestAct(r,q,side,{type:'late426',id,choice:'ward'});assert.equal(C.lateShop426(q,id).stock,'ward');assert.deepEqual(plain(r.g.packets.at(-1).state.lateState426),plain(q.lateState426));
 const bad=plain(q);bad.lateState426.heroes.find(x=>x.id===id).final='invalid';assert.equal(r.h.api.send({type:'state',state:bad}),false);
 }
 console.log('PASS',opposed?'opposed':'co-op','all36 actual guest Wings, Lv1 + one rank2, 270g, exclusive final/hue lock; opposite branch and ward stock legal');
 for(const key of ['staff/Red','lance/Brown','blade/Yellow','daggers/Yellow','daggers/Black','focus/Blue','hammer/Red']){
 const [kind,hue]=key.split('/');let q=plain(specimens[key]);q=positioned(q,id,tid);for(const p of q.progressState381.heroes)if(C.find(q,p.id).side===side)p.xp=C.xpThresholds421(q)[1];
 let u=C.find(q,id),t=C.find(q,tid),v=C.find(q,otherId),a=C.find(q,ally),a2=C.find(q,otherAlly),dir=side?-1:1;t.x=u.x+dir*10;t.y=u.y=50;v.x=u.x+dir*22;v.y=50;a.x=a2.x=u.x;a.y=53;a2.y=57;u.hp=Math.round(u.maxHP*.5*1000)/1000;a.hp=a2.hp=20;u.cooldowns.basic=kind==='blade'?2000:0;
 let moved,seq,ev=[];
 if(kind==='staff'){const before=a.hp;assert(C.valid(q));q=await guestAct(r,q,side,{type:'weapon-active390',id,target:ally});near(C.find(q,ally).hp-before,25.2);assert(C.find(q,id).wingStaff442);const bad=plain(q);C.find(bad,id).wingStaff442.floor=q.attackSeq+1;assert.equal(r.h.api.send({type:'state',state:bad}),false);C.find(q,id).cooldowns.basic=0;moved=1300;}
 if(kind==='lance'){const d=.85*C.basicRange(q,u);t.x=Math.round((u.x+dir*d)*1000)/1000;v.x=t.x+dir*8;v.y=t.y;t.shield={amount:30,until:5000};moved=1500;}
 if(kind==='blade'){q=await guestAct(r,q,side,{type:'weapon-active390',id});moved=500;}
 if(kind==='daggers')moved=4300;
 if(kind==='hammer'){q=await guestAct(r,q,side,{type:'weapon-active390',id,target:tid});assert.equal(C.find(q,id).hammerCrush435.rate,50);C.find(q,id).cooldowns.basic=0;moved=800;}
 if(kind==='focus'){u.cooldowns.attack=0;q=await guestAct(r,q,side,{type:'attack',id,x:t.x,y:t.y});moved=2100;}
 else q=await guestAct(r,q,side,{type:'basic-target',ids:[id],target:tid});
 seq=q.seq;const before=C.find(q,tid).hp;
 for(let i=0;i<moved/50;i++){q=tick(q,50);ev.push(...q.events.filter(e=>e.seq>seq));seq=q.seq;}
 if(kind==='staff'){assert(ev.some(e=>e.type==='wing-effect440'&&e.skill==='Emergency Counter Hit'));assert(!C.find(q,id).wingStaff442);}
 if(kind==='lance'){assert(ev.some(e=>e.type==='wing-effect440'&&e.skill==='Shield Pierce'));assert(before>C.find(q,tid).hp);assert(C.find(q,tid).shield.amount<30);}
 if(kind==='blade'||kind==='daggers'&&hue==='Yellow')assert(ev.some(e=>e.type==='wing-effect440'&&e.skill==='Yellow Echo'&&e.damage>0));
 if(kind==='daggers'&&hue==='Black'){assert.equal(C.hue387(q,tid).woundPct,25);assert(C.find(q,id).wingWound440);}
 if(kind==='focus')assert(ev.some(e=>e.type==='hue-splash387'&&e.abilityHue434&&e.damage>0));
 if(kind==='hammer')assert(ev.some(e=>e.type==='family-hue435'&&e.skill==='Crush'&&Math.abs(e.damageBonus-4*(1+C.weapon386(q,id).damagePct/100))<.002),JSON.stringify(ev));
 assert(r.h.api.send({type:'state',state:q}));await wait();assert.deepEqual(plain(C.find(r.g.packets.at(-1).state,id)),plain(C.find(q,id)));assert.deepEqual(plain(C.scoreboard428(r.g.packets.at(-1).state)),plain(C.scoreboard428(q)));
 console.log('PASS',opposed?'opposed':'co-op',key,'actual Wing proc and authoritative scoreboard');
 }
 for(const flag of [false,'true',null]){const bad=plain(s);bad.wingHue442=flag;assert.equal(r.h.api.send({type:'state',state:bad}),false);}
 const packetCount=r.h.packets.length;await injectIntent(r,{type:'late426',id:hid,choice:'wing'});assert.equal(r.h.packets.length,packetCount);
 const forged=plain(s);delete forged.wingHue442;const count=r.g.packets.length;injectSnapshot(r.g,r.link,forged);await wait();assert.equal(r.g.packets.length,count);await close(r);
 const oldRoom=await room(oldCfg,host,guest),old=create(oldCfg,host,guest);assert(oldRoom.h.api.send({type:'state',state:old}));await wait();assert.equal(oldRoom.g.api.send({type:'intent',action:{type:'late426',id,choice:'wing'}}),false);assert.equal(oldRoom.h.api.send({type:'state',state:s}),false);await close(oldRoom);console.log('PASS old',opposed?'opposed':'co-op','no wing action or marker');
 }
})().catch(e=>{console.error(e);process.exitCode=1});
