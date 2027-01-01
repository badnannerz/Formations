const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{EventEmitter}=require('node:events'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync(process.argv[2]||'/tmp/tf426-transport/team-fight-online.js','utf8'),rooms=new Map(),links=[],later=fn=>queueMicrotask(fn);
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
 const opts={teamFight305:true,rules364:true,objective310:config.objective,captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:config.width,teamRoster310:r.team,enemyRoster321:r.enemy,cpuSides:b?(opposed?[]:[1]):[],...(config.range?{range425:true}:{}),...(config.late?{late426:true}:{}),...(b?{bridge377:true,bridgeSeed377:config.bridgeSeed,hero376:true,heroShapes376:[host[0],guest[0]],siege378:true,longBridge380:true,progress381:true,spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,tower404:true,autoBuy405:true,fortress406:true,lane407:true,weaponRoles411:true,aram412:true,hots413:true,teamfight414:true,heroic416:true,...(opposed?{opposed417:true}:{}),shield418:true,crown420:true,xp421:true,build423:true,shopDepth424:true}:{})};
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
(async()=>{
 const badHost=client(),baseConfig=bridgeConfig(9,false,true);
 for(const c of [{...baseConfig,late:false},{...baseConfig,late:'true'},{...baseConfig,late:true,range:undefined},{...baseConfig,late:true,shopDepth:undefined},{...baseConfig,late:true,long:undefined},{...normal,range:true,late:true}])assert.equal(await badHost.api.host(c,badHost.callbacks),false);
 for(const opposed of [false,true]){
 const config={...bridgeConfig(9,opposed,true),late:true},oldConfig={...config};delete oldConfig.late;const host=[C.bridgeDraft377(config.bridgeSeed)[0]],guest=[9],r=await room(config,host,guest),hid=create(config,host,guest).heroOwners376.host,gid=create(config,host,guest).heroOwners376.guest,side=opposed?1:0;
 let q=create(config,host,guest),old=create(oldConfig,host,guest);
 assert.equal(r.h.api.send({type:'state',state:old}),false);assert(r.h.api.send({type:'state',state:q}));await wait();assert.equal(r.g.packets.at(-1).state.late426,true);
 for(const choice of ['A','ward','bogus'])assert.equal(r.g.api.send({type:'intent',action:{type:'late426',id:gid,choice,...(choice!=='bogus'?{unexpected:1}:{})}}),false);
 for(const id of [hid,q.units.find(u=>u.id!==hid&&u.id!==gid).id])assert.equal(r.g.api.send({type:'intent',action:{type:'late426',id,choice:'A'}}),false);
 assert.equal(C.preview(q,side,{type:'late426',id:gid,choice:'A'},'guest').ok,false);
 for(const hero of q.progressState381.heroes)if(C.find(q,hero.id).side===side){hero.xp=C.xpThresholds421(q)[7];hero.gold=1000;}
 for(const branch of ['A','B'])for(let i=0;i<2;i++)q=act(q,side,{type:'weapon386',id:gid,branch},'guest');
 assert(C.valid(q));
 for(const choice of ['A','ward']){const prev=C.progress381(q,gid).gold;assert(r.h.api.send({type:'state',state:q}));await wait();const res=await intent(r,q,side,{type:'late426',id:gid,choice});q=res.next;assert.equal(C.progress381(q,gid).gold,prev-(choice==='A'?180:60));assert.equal(rLate(q,gid)[choice==='A'?'final':'stock'],choice);assert.deepEqual(plain(r.g.packets.at(-1).state.lateState426),plain(q.lateState426));}
 assert.equal(C.preview(q,side,{type:'late426',id:gid,choice:'B'},'guest').ok,false);
 // Both alternative final / consumable choices and actual strike consumption.
 for(const [final,stock] of [['A','ward'],['B','battle']]){
  let z=create(config,host,guest);
  z=act(z,side,{type:'auto-buy405',id:gid,enabled:false},'guest');
  for(const hero of z.progressState381.heroes)if(C.find(z,hero.id).side===side){hero.xp=C.xpThresholds421(z)[7];hero.gold=1000;}
  for(const branch of ['A','B'])for(let i=0;i<2;i++)z=act(z,side,{type:'weapon386',id:gid,branch},'guest');
  for(const choice of [final,stock]){assert(r.h.api.send({type:'state',state:z}));await wait();z=(await intent(r,z,side,{type:'late426',id:gid,choice})).next;}
  const foe=z.units.find(u=>u.side!==side);positioned(z,gid,foe.id);
  // Actual direct basic hits consume exactly the held stock.
  C.find(z,stock==='ward'?foe.id:gid).cooldowns.basic=0;
  assert(C.valid(z));let consumed=false;for(let i=0;i<100;i++){z=tick(z,50);if(rLate(z,gid).stock===null){consumed=true;break;}}
  assert(consumed,'held '+stock+' not consumed');assert(z.events.some(e=>e.type==='late-consumed426'&&e.actor===gid&&e.choice===stock));assert(r.h.api.send({type:'state',state:z}));await wait();assert.equal(rLate(r.g.packets.at(-1).state,gid).stock,null);assert.equal(rLate(r.g.packets.at(-1).state,gid).final,final);console.log('PASS actual stock consumed',stock,opposed?'opposed':'co-op');
 }

 for(const mutate of [x=>delete x.late426,x=>x.late426=false,x=>x.late426='true',x=>delete x.lateState426,x=>x.lateState426.heroes.pop(),x=>rLate(x,gid).final='C',x=>rLate(x,gid).stock='invalid',x=>rLate(x,gid).id=hid,x=>rLate(x,gid).unexpected=true,x=>x.weaponState386.heroes.find(w=>w.id===gid).rankA=1,x=>C.find(x,gid).moveBuff426={rate:10,until:x.time+1000},x=>C.find(x,gid).slowUntil426=x.time+999999,x=>C.find(x,gid).rendSeq426=[999999],x=>C.find(x,gid).spellbladeUntil426=x.time+999999,x=>{rLate(x,gid).final=null;rLate(x,gid).stock='ward';}]){const bad=plain(q);mutate(bad);assert.equal(r.h.api.send({type:'state',state:bad}),false);}
 const n=r.h.packets.length;await injectIntent(r,{type:'late426',id:hid,choice:'A'});assert.equal(r.h.packets.length,n);console.log('PASS raw forged foreign owner intent rejected',opposed?'opposed':'co-op');
 const bad=plain(q);rLate(bad,gid).final='C';const count=r.g.packets.length;injectSnapshot(r.g,r.link,bad);await wait();assert.equal(r.g.packets.length,count);await close(r);
 const oldRoom=await room(oldConfig,host,guest);assert(oldRoom.h.api.send({type:'state',state:old}));await wait();assert.equal(oldRoom.g.packets.at(-1).state.late426,undefined);assert.equal(oldRoom.h.api.send({type:'state',state:q}),false);assert.equal(oldRoom.g.api.send({type:'intent',action:{type:'late426',id:gid,choice:'A'}}),false);await close(oldRoom);console.log('PASS',opposed?'opposed':'co-op','real final A 180, ward stock60; malformed state, old marker mismatch, forged intent rejected');
 }
})().catch(e=>{console.error(e);process.exitCode=1});
