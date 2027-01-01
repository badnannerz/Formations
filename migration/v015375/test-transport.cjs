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
function client(){const window={Peer},updates=[],packets=[];vm.runInNewContext(code,{window,crypto:webcrypto,console,setTimeout,clearTimeout});return {api:window.FormationsTeamFightOnline375,updates,packets,callbacks:{onUpdate:s=>updates.push(s),onPacket:m=>packets.push(m)}};}
const wait=()=>new Promise(r=>setTimeout(r,5)),plain=x=>JSON.parse(JSON.stringify(x));
(async()=>{
 const h=client(),g=client();const config={size:3,objective:'capture',captureSeconds:20,movePct:100,combatPct:100,width:216.41};
 assert.equal(await h.api.host({...config,size:7},h.callbacks),false);
 assert(await h.api.host(config,h.callbacks));await wait();assert.equal(h.api.snapshot().status,'waiting');const room=h.api.snapshot().code;assert(/^[A-HJ-NP-Z2-9]{6}$/.test(room));
 assert.equal(await g.api.join('bad',g.callbacks),false);assert(await g.api.join(room.toLowerCase(),g.callbacks));await wait();
 assert.equal(h.api.snapshot().status,'connected');assert.equal(g.api.snapshot().status,'connected');assert.deepEqual(plain(g.api.snapshot().config),config);
 // Role, readiness and recipient input validation.
 assert.equal(h.api.send({type:'intent',action:{type:'move'}}),false);assert.equal(g.api.send({type:'state',state:{a:1}}),false);
 assert.equal(g.api.send({type:'ready',roster:[1,1,2]}),false);assert.equal(g.api.send({type:'ready',roster:[1,2]}),false);assert.equal(g.api.send({type:'ready',roster:[1,2,21]}),false);
 assert(h.api.send({type:'ready',roster:[1,2,3]}));assert(g.api.send({type:'ready',roster:[11,12,13]}));await wait();
 assert.deepEqual(plain(h.api.snapshot().remoteRoster),[11,12,13]);assert.deepEqual(plain(g.api.snapshot().remoteRoster),[1,2,3]);assert(h.api.snapshot().localReady&&h.api.snapshot().remoteReady);assert.equal(h.api.send({type:'ready',roster:[4,5,6]}),false);
 const guestReady=g.packets.find(x=>x.type==='ready');assert.deepEqual(plain(guestReady.roster),[1,2,3]);const hostReady=h.packets.find(x=>x.type==='ready');assert.deepEqual(plain(hostReady.roster),[11,12,13]);
 // Snapshot larger than a frame must reassemble once; backpressure must skip.
 const [guestLink,hostLink]=links[0],state={time:200,events:[{type:'hit',id:1}],payload:'x'.repeat(50000)};
 assert(h.api.send({type:'state',state}));await wait();assert.deepEqual(plain(g.packets.at(-1).state),state);
 const oldMessages=hostLink.sent.slice(-7);const oldCount=g.packets.length;for(const msg of oldMessages)guestLink.emit('data',msg);await wait();assert.equal(g.packets.length,oldCount);
 hostLink.dataChannel.bufferedAmount=100000;assert.equal(h.api.send({type:'state',state:{time:201}}),false);hostLink.dataChannel.bufferedAmount=0;assert(h.api.send({type:'state',state:{time:202}}));await wait();assert.equal(g.packets.at(-1).state.time,202);
 assert(g.api.send({type:'intent',action:{type:'move',id:11,to:[12,20]}}));await wait();assert.equal(h.packets.at(-1).action.id,11);
 // Tampering after valid session handshake, direct wire: reject wrong session token and wrong direction.
 const last=JSON.parse(guestLink.sent.at(-1));const intent=JSON.parse(last.part);let before=h.packets.length;
 function inject(m,seq){hostLink.emit('data',JSON.stringify({wire:last.wire,seq,total:1,i:0,part:JSON.stringify(m)}));}
 inject({...intent,token:'a'.repeat(32)},last.seq+1);inject({type:'state',token:intent.token,state:{cheat:true}},last.seq+2);inject({type:'ready',token:intent.token,roster:[3,4,5]},last.seq+3);await wait();assert.equal(h.packets.length,before);assert.deepEqual(plain(h.api.snapshot().remoteRoster),[11,12,13]);
 // A second guest cannot displace the active match.
 const intruder=client();assert(await intruder.api.join(room,intruder.callbacks));await wait();assert.notEqual(intruder.api.snapshot().status,'connected');assert.equal(h.api.snapshot().status,'connected');intruder.api.close();
 g.api.close();await new Promise(r=>setTimeout(r,180));assert.equal(h.api.snapshot().status,'disconnected');assert.equal(g.api.active(),false);assert.equal(h.api.send({type:'state',state:{x:1}}),false);h.api.close();await wait();assert.equal(rooms.size,0);
 console.log('PASS strict config/ready, authenticated direction, chunk reassembly, replay rejection, malformed/token forgery, backpressure, third guest rejection, leave; two fake Peer clients.');
})().catch(e=>{console.error(e);process.exitCode=1});
