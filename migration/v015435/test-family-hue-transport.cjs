const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{EventEmitter}=require('node:events'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync(process.argv[2]||'/tmp/tf435-transport/team-fight-online.js','utf8'),rooms=new Map(),links=[],later=fn=>queueMicrotask(fn);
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
 const opts={teamFight305:true,rules364:true,objective310:config.objective,captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:config.width,teamRoster310:r.team,enemyRoster321:r.enemy,cpuSides:b?(opposed?[]:[1]):[],...(config.range?{range425:true}:{}),...(config.late?{late426:true}:{}),...(config.stats?{stats428:true}:{}),...(config.lens?{lens429:true}:{}),...(config.diamond?{diamond430:true}:{}),...(config.minion?{minion431:true}:{}),...(config.ring?{ring432:true}:{}),...(config.roll?{rollRefresh432:true}:{}),...(config.weave?{weave433:true}:{}),...(config.focusHue?{focusHue434:true}:{}),...(config.familyHue?{familyHue435:true}:{}),...(b?{bridge377:true,bridgeSeed377:config.bridgeSeed,hero376:true,heroShapes376:[host[0],guest[0]],siege378:true,longBridge380:true,progress381:true,spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,tower404:true,autoBuy405:true,fortress406:true,lane407:true,weaponRoles411:true,aram412:true,hots413:true,teamfight414:true,heroic416:true,...(opposed?{opposed417:true}:{}),shield418:true,crown420:true,xp421:true,build423:true,shopDepth424:true}:{})};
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
function configFor(opposed,marked){for(let seed=1;seed<15000;seed++){const d=C.bridgeDraft377(seed);if(!d.slice(3,6).includes(2))continue;const cfg={...base,bridgeSeed:seed,range:true,late:true,stats:true,lens:true,diamond:true,minion:true,ring:true,roll:true,weave:true,focusHue:true,...(opposed?{opposed:true}:{}),...(marked?{familyHue:true}:{})},o=create(cfg,[d[0]],[2]),side=opposed?1:0;if(o.units.filter(u=>u.side!==side&&validFoe(u)).length>=2&&!o.units.some(u=>u.side!==side&&u.shape===14))return cfg;}throw Error('no seed');}
function near(a,b){assert(Math.abs(a-b)<.002,JSON.stringify({a,b}));}
const paths={staff:{Blue:['Blue'],Yellow:['Yellow'],Astral:['White','Astral']},hammer:{Red:['Red'],Purple:['Red','Purple'],White:['White'],Brown:['Brown']}};
(async()=>{
 const badHost=client(),b=configFor(false,false);
 for(const c of [{...b,familyHue:false},{...b,familyHue:'true'},{...b,familyHue:true,focusHue:undefined},{...b,familyHue:true,siege:undefined},{...normal,familyHue:true}])assert.equal(await badHost.api.host(c,badHost.callbacks),false);
 for(const opposed of [false,true])for(const marked of [false,true]){
 const cfg=configFor(opposed,marked),other={...cfg};if(marked)delete other.familyHue;else other.familyHue=true;
 const host=[C.bridgeDraft377(cfg.bridgeSeed)[0]],guest=[2],r=await room(cfg,host,guest),s=create(cfg,host,guest),id=s.heroOwners376.guest,side=opposed?1:0,foes=s.units.filter(u=>u.side!==side&&validFoe(u)),tid=foes[0].id,otherId=foes[1].id,mates=s.units.filter(u=>u.side===side&&u.id!==id),ally=mates[0].id,otherAlly=mates[1].id;
 assert.equal(r.h.api.send({type:'state',state:create(other,host,guest)}),false);assert(r.h.api.send({type:'state',state:s}));await wait();assert.equal(r.g.packets.at(-1).state.familyHue435,marked?true:undefined);
 for(const [kind,hues] of Object.entries(paths))for(const [hue,path] of Object.entries(hues)){
 let q=create(cfg,host,guest);q=act(q,side,{type:'auto-buy405',id,enabled:false},'guest');if(C.weapon386(q,id).kind!==kind)q=act(q,side,{type:'weapon386',id,kind},'guest');q.progressState381.heroes.find(x=>x.id===id).gold=1000;
 assert.equal(C.preview(q,side,{type:'hue387',id:ally,hue:path[0]},'guest').ok,false);
 for(const h of path){assert(r.h.api.send({type:'state',state:q}));await wait();q=(await intent(r,q,side,{type:'hue387',id,hue:h})).next;}
 assert.equal(C.hue387(q,id).hue,hue);const fx=C.hue387(q,id).effects;
 for(const p of q.progressState381.heroes)if(C.find(q,p.id).side===side)p.xp=C.xpThresholds421(q)[7];
 q=positioned(q,id,tid);const u=C.find(q,id),t=C.find(q,tid),v=C.find(q,otherId),a=C.find(q,ally),a2=C.find(q,otherAlly);
 t.x=side?290:310;t.y=u.y=50;v.x=t.x;v.y=55;a.x=a2.x=u.x;a.y=53;a2.y=57;
 u.hp=Math.round(u.maxHP*.4*1000)/1000;a.hp=Math.round(a.maxHP*.4*1000)/1000;a2.hp=Math.round(a2.maxHP*.4*1000)/1000;
 const old=[u.hp,a.hp,a2.hp,t.hp,v.hp];
 assert(C.valid(q));assert(r.h.api.send({type:'state',state:q}));await wait();q=(await intent(r,q,side,{type:'weapon-active390',id,target:kind==='staff'?ally:tid})).next;
 if(kind==='staff'){
 near(C.find(q,ally).hp-old[1],18);near(C.find(q,otherAlly).hp-old[2],marked?Math.min(6,18*fx.staffRipplePct/100):0);near(C.find(q,id).hp-old[0],marked?Math.min(5,18*fx.staffRenewPct/100):0);
 assert.equal(C.weaponActive390(q,id).until,marked?Math.round(12000/(1+fx.staffCooldownRatePct/100)):12000);assert.equal(C.find(q,ally).staffHex435?.rate||0,marked?fx.staffHexPct:0);
 if(marked&&hue==='Astral'){assert(C.find(q,ally).staffHex435.owner===id);const bad=plain(q);C.find(bad,ally).staffHex435.owner=tid;assert.equal(r.h.api.send({type:'state',state:bad}),false);}
 }else{
 assert.equal(C.find(q,id).hammerCrush435?.rate||0,marked?fx.hammerCrushPct:0);assert.equal(C.hue387(q,tid).woundPct,marked?fx.hammerWoundPct:0);
 if(marked&&hue==='Red'){
 const bad=plain(q);C.find(bad,id).hammerCrush435.target=ally;assert.equal(r.h.api.send({type:'state',state:bad}),false);
 C.find(q,id).cooldowns.basic=0;const prior=C.find(q,tid).hp;assert(r.h.api.send({type:'state',state:q}));await wait();q=(await intent(r,q,side,{type:'basic-target',ids:[id],target:tid})).next;
 for(let i=0;i<14;i++)q=tick(q,50);assert(!C.find(q,id).hammerCrush435);near(prior-C.find(q,tid).hp,10);assert(q.events.some(e=>e.type==='family-hue435'&&e.skill==='Crush'&&e.damageBonus===2));
 }
 if(marked&&hue==='Purple')assert(q.events.some(e=>e.type==='family-hue435'&&e.skill==='Shock Ring'&&e.damage>0));
 if(marked&&['White','Brown'].includes(hue)){let actor=C.find(q,id),enemy=C.find(q,tid);for(const v of q.units.filter(v=>v.side===side&&v.id!==id)){v.x=side?450:180;v.y=75;}actor.x=300;actor.y=50;enemy.x=side?294:306;enemy.y=50;enemy.cooldowns.basic=q.time;for(let i=0;i<14;i++)q=tick(q,50);actor=C.find(q,id);if(hue==='White'){assert(actor.hammerRecovery435.length);assert(q.events.some(e=>e.type==='heal'&&e.skill==='Battle Recovery'));}else{assert(actor.hammerGuardReady435>q.time);assert(q.events.some(e=>e.type==='family-hue435'&&e.skill==='Hold Ground'));}}
 }
 assert(r.h.api.send({type:'state',state:q}));await wait();assert.deepEqual(plain(C.find(r.g.packets.at(-1).state,id)),plain(C.find(q,id)));assert.deepEqual(plain(C.find(r.g.packets.at(-1).state,ally)),plain(C.find(q,ally)));assert.deepEqual(plain(C.scoreboard428(r.g.packets.at(-1).state)),plain(C.scoreboard428(q)));
 console.log('PASS',opposed?'opposed':'co-op',marked?'family hue .435':'legacy',kind,hue,'actual guest purchase + active/proc state + scoreboard');
 }
 for(const flag of [false,'true',null]){const bad=plain(s);bad.familyHue435=flag;assert.equal(r.h.api.send({type:'state',state:bad}),false);}
 const forged=plain(s);if(marked)delete forged.familyHue435;else forged.familyHue435=true;const count=r.g.packets.length;injectSnapshot(r.g,r.link,forged);await wait();assert.equal(r.g.packets.length,count);await close(r);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
