const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{EventEmitter}=require('node:events'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync(process.argv[2]||'/tmp/tf425-transport/team-fight-online.js','utf8'),rooms=new Map(),links=[],later=fn=>queueMicrotask(fn);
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
 const opts={teamFight305:true,rules364:true,objective310:config.objective,captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:config.width,teamRoster310:r.team,enemyRoster321:r.enemy,cpuSides:b?(opposed?[]:[1]):[],...(config.range?{range425:true}:{}),...(b?{bridge377:true,bridgeSeed377:config.bridgeSeed,hero376:true,heroShapes376:[host[0],guest[0]],siege378:true,longBridge380:true,progress381:true,spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,tower404:true,autoBuy405:true,fortress406:true,lane407:true,weaponRoles411:true,aram412:true,hots413:true,teamfight414:true,heroic416:true,...(opposed?{opposed417:true}:{}),shield418:true,crown420:true,xp421:true,build423:true,shopDepth424:true}:{})};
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
(async()=>{
 const invalid=client();for(const range of [false,'true',1,null])assert.equal(await invalid.api.host({...normal,range},invalid.callbacks),false);
 for(const kind of ['normal','co-op','opposed']){
  const long=kind!=='normal',config=long?bridgeConfig(2,kind==='opposed',true):{...normal,range:true},host=long?[C.bridgeDraft377(config.bridgeSeed)[0]]:[1,3],guest=long?[2]:[2,9],r=await room(config,host,guest),s=create(config,host,guest),oldConfig={...config};delete oldConfig.range;const old=create(oldConfig,host,guest),side=kind==='co-op'?0:1,id=long?s.heroOwners376.guest:s.units.find(u=>u.side===1&&u.shape===2).id,tid=s.units.find(u=>u.side!==side).id;
  await snapshotTests(r,s,old);
  for(const far of [false,true]){let q=positioned(create(config,host,guest),id,tid);const u=C.find(q,id);if(long){for(const rec of q.progressState381.heroes)if(C.find(q,rec.id).side===side)rec.xp=C.xpThresholds421(q)[1];}assert(C.valid(q));const raw={type:'attack',id,x:u.x+(far?80:10),y:u.y};const {v,next}=await intent(r,q,side,raw);assert(!v.queued346&&!C.find(next,id).castOrder346);const p=v.geometry;assert(p&&p.x>u.x&&p.x-u.x<=v.range+.002,JSON.stringify(v));assert(far?p.x<raw.x:p.x===raw.x);assert(next.pendingAttacks.some(x=>x.actor===id&&Math.abs(x.x-p.x)<.002&&Math.abs(x.y-p.y)<.002));console.log('PASS',kind,far?'out-range clamp':'in-range exact',p.x-u.x,v.range);}
  const bad=plain(s);delete bad.range425;const count=r.g.packets.length;injectSnapshot(r.g,r.link,bad);await wait();assert.equal(r.g.packets.length,count);await close(r);
  const oldRoom=await room(oldConfig,host,guest);assert(oldRoom.h.api.send({type:'state',state:old}));await wait();assert.equal(oldRoom.g.packets.at(-1).state.range425,undefined);assert.equal(oldRoom.h.api.send({type:'state',state:s}),false);await close(oldRoom);console.log('PASS',kind,'old room compatibility');
 }
 for(const kind of ['normal','co-op','opposed']){const long=kind!=='normal',config=long?bridgeConfig(9,kind==='opposed',true):{...normal,range:true},host=long?[C.bridgeDraft377(config.bridgeSeed)[0]]:[1,3],guest=long?[9]:[2,9],r=await room(config,host,guest),state=create(config,host,guest),side=kind==='co-op'?0:1,id=long?state.heroOwners376.guest:state.units.find(u=>u.side===1&&u.shape===9).id,tid=state.units.find(u=>u.side!==side).id;
  for(const far of [false,true]){let q=positioned(create(config,host,guest),id,tid),u=C.find(q,id);if(long){for(const rec of q.progressState381.heroes)if(C.find(q,rec.id).side===side)rec.xp=C.xpThresholds421(q)[1];}if(far)C.find(q,tid).x=u.x+75;assert(C.valid(q));assert(r.h.api.send({type:'state',state:q}));await wait();const {v,next}=await intent(r,q,side,{type:'attack',id,target:tid});assert.equal(!!v.queued346,far);assert.equal(!!C.find(next,id).castOrder346,far);assert.equal(C.preview(q,side,{type:'attack',id:tid,target:id},'guest').ok,false);if(far){let moved=next,committed=false;for(let i=0;i<100;i++){moved=tick(moved,50);if(moved.coils314.some(x=>x.actor===id)){committed=true;break;}}assert(committed&&!C.find(moved,id).castOrder346,'queued coil must eventually cast once');assert(r.h.api.send({type:'state',state:moved}));await wait();assert(gotCoil(r.g.packets.at(-1).state,id));}console.log('PASS',kind,far?'far target queues then casts':'near target casts',v.range);}
  await close(r);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
