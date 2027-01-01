const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{EventEmitter}=require('node:events'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync(process.argv[2]||'web/js/team-fight-online.js','utf8'),rooms=new Map(),links=[],later=fn=>queueMicrotask(fn);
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
function client(){const window={Peer},updates=[],packets=[];vm.runInNewContext(fs.readFileSync(process.argv[3]||'web/js/action-clocks-core.js','utf8'),{window,console});vm.runInNewContext(code,{window,crypto:webcrypto,console,setTimeout,clearTimeout});return {api:window.FormationsTeamFightOnline375,updates,packets,callbacks:{onUpdate:s=>updates.push(s),onPacket:m=>packets.push(m)}};}
const wait=()=>new Promise(r=>setTimeout(r,5)),plain=x=>JSON.parse(JSON.stringify(x));
(async()=>{
 const h=client(),g=client(),config={size:1,hero:true,bridge:true,bridgeSeed:37723,siege:true,objective:'capture',captureSeconds:20,movePct:100,combatPct:100,width:1280,long:true,progress:true,spec:true,ult:true,major:true};
 const w={};vm.runInNewContext(fs.readFileSync(process.argv[3]||'web/js/action-clocks-core.js','utf8'),{window:w,console});const d=w.FormationsActionClocks290.bridgeDraft377(config.bridgeSeed),host=d[0],guest=d[3],outside=d[6];
 for(const bad of [{...config,bridgeSeed:-1},{...config,bridgeSeed:undefined},{...config,hero:undefined},{...config,size:2},{...config,objective:'elimination'},{...config,bridge:undefined},{...config,siege:false},{...config,long:false},{...config,width:1279},{...config,long:undefined},{...config,major:false},{...config,ult:undefined},{...config,ult:false},{...config,spec:undefined},{...config,spec:false},{...config,progress:undefined},{...config,progress:false},{...config,siege:undefined}])assert.equal(await h.api.host(bad,h.callbacks),false);
 assert(await h.api.host(config,h.callbacks));await wait();assert(await g.api.join(h.api.snapshot().code,g.callbacks));await wait();assert.deepEqual(plain(g.api.snapshot().config),config);
 assert.equal(g.api.send({type:'ready',roster:[guest]}),false);assert.equal(h.api.send({type:'ready',roster:[guest]}),false);assert.equal(h.api.send({type:'ready',roster:[outside]}),false);
 assert(h.api.send({type:'ready',roster:[host]}));await wait();assert.equal(g.api.send({type:'ready',roster:[host]}),false);assert.equal(g.api.send({type:'ready',roster:[outside]}),false);
 // authenticated direct forged out-of-offer ready is rejected by receiving host.
 const [guestLink,hostLink]=links[0];assert(g.api.send({type:'intent',action:{type:'move',id:guest}}));await wait();const last=JSON.parse(guestLink.sent.at(-1)),token=JSON.parse(last.part).token;hostLink.emit('data',JSON.stringify({wire:last.wire,seq:last.seq+1,total:1,i:0,part:JSON.stringify({type:'ready',roster:[outside],token})}));await wait();assert(!h.api.snapshot().remoteReady);
 assert(g.api.send({type:'intent',action:{type:'move',id:guest}}));assert(g.api.send({type:'ready',roster:[guest]}));await wait();assert(h.api.snapshot().remoteReady&&h.api.snapshot().localReady);assert.deepEqual(plain(h.api.snapshot().remoteRoster),[guest]);
 const native=w.FormationsActionClocks290,opts={teamFight305:true,rules364:true,objective310:'capture',captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:1280,bridge377:true,bridgeSeed377:config.bridgeSeed,hero376:true,heroShapes376:[host,guest],teamRoster310:[host,guest,d[6]],enemyRoster321:d.slice(10,13),siege378:true,longBridge380:true,progress381:true,spec383:true,ult384:true,major385:true};
 const state=native.create(380,opts);assert(state&&native.valid(state));
 assert(h.api.send({type:'state',state}));await wait();assert.equal(g.packets.at(-1).state.worldWidth335,1280);assert(g.packets.at(-1).state.longBridge380);
 const noMajor=native.create(380,{...opts,major385:undefined});assert(noMajor&&native.valid(noMajor));assert.equal(h.api.send({type:'state',state:noMajor}),false);assert(g.api.send({type:'intent',action:{type:'major385',id:guest,slot:'ultimate384'}}));await wait();assert(h.packets.some(p=>p.type==='intent'&&p.action.type==='major385'));const noUlt=native.create(380,{...opts,ult384:undefined,major385:undefined});assert(noUlt&&native.valid(noUlt));assert.equal(h.api.send({type:'state',state:noUlt}),false);assert(g.api.send({type:'intent',action:{type:'ultimate384',id:guest}}));await wait();assert(h.packets.some(p=>p.type==='intent'&&p.action.type==='ultimate384'));const noSpec=native.create(380,{...opts,spec383:undefined,ult384:undefined,major385:undefined});assert(noSpec&&native.valid(noSpec));assert.equal(h.api.send({type:'state',state:noSpec}),false);assert(g.api.send({type:'intent',action:{type:'spec383',id:guest,slot:'attack'}}));await wait();assert(h.packets.some(p=>p.type==='intent'&&p.action.type==='spec383'));const wrong=plain(state);wrong.worldWidth335=100;assert.equal(h.api.send({type:'state',state:wrong}),false);
 const noProgress=native.create(380,{...opts,progress381:undefined,spec383:undefined,ult384:undefined,major385:undefined});assert(noProgress&&native.valid(noProgress));assert.equal(h.api.send({type:'state',state:noProgress}),false);const short=native.create(380,{...opts,longBridge380:undefined,worldWidth335:216.41,progress381:undefined,spec383:undefined,ult384:undefined,major385:undefined});assert(short&&native.valid(short));assert.equal(h.api.send({type:'state',state:short}),false);
 const forged=native.create(380,{...opts,heroShapes376:[d[1],guest],teamRoster310:[d[1],guest,d[6]]});assert(forged&&native.valid(forged));assert.equal(h.api.send({type:'state',state:forged}),false);
 // Receiver rejects a directly forged long snapshot even when transport token is genuine.
 const lastHost=JSON.parse(hostLink.sent.at(-1));let count=g.packets.length;const chunks=hostLink.sent.map(x=>JSON.parse(x)).filter(x=>x.seq===lastHost.seq).sort((a,b)=>a.i-b.i);const msg=JSON.parse(chunks.map(x=>x.part).join(''));guestLink.emit('data',JSON.stringify({wire:lastHost.wire,seq:lastHost.seq+1,total:1,i:0,part:JSON.stringify({type:'state',token:msg.token,state:{...state,worldWidth335:100}})}));await wait();assert.equal(g.packets.length,count);

 g.api.close();await new Promise(r=>setTimeout(r,180));assert.equal(h.api.snapshot().status,'disconnected');h.api.close();
 console.log('PASS Progress transport canonical width/native state/owner locks; seeded host/guest disjoint three offers, host-first, forged class rejection, config restrictions and leave.');
})().catch(e=>{console.error(e);process.exitCode=1});
