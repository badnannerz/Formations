const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{EventEmitter}=require('node:events'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync(process.argv[2]||'/tmp/tf420-transport/team-fight-online.js','utf8'),rooms=new Map(),links=[],later=fn=>queueMicrotask(fn);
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
const base={size:1,hero:true,bridge:true,bridgeSeed:37723,siege:true,objective:'capture',captureSeconds:20,movePct:100,combatPct:100,width:640,long:true,progress:true,spec:true,ult:true,major:true,weapons:true,hues:true,weaponActive:true,weaponActives:true,pace:true,farm:true,wave:true,prep:true,tower:true,autoBuy:true,fortress:true,lane:true,heroic:true,shield:true},d=C.bridgeDraft377(base.bridgeSeed),host=d[1],guest=d[4];
function native(opposed,crown){const r=opposed?C.opposedRosters417(base.bridgeSeed,[host,guest]):{team:[host,guest,d[6]],enemy:d.slice(10,13)},opts={teamFight305:true,rules364:true,objective310:'capture',captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:640,bridge377:true,bridgeSeed377:base.bridgeSeed,hero376:true,heroShapes376:[host,guest],teamRoster310:r.team,enemyRoster321:r.enemy,cpuSides:opposed?[]:[1],siege378:true,longBridge380:true,progress381:true,spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,tower404:true,autoBuy405:true,fortress406:true,lane407:true,weaponRoles411:true,aram412:true,hots413:true,teamfight414:true,heroic416:true,...(opposed?{opposed417:true}:{}),shield418:true,...(crown?{crown420:true}:{})};const s=C.create(380,opts);assert(s&&C.valid(s));return s;}
async function room(opposed,crown){const h=client(),g=client(),config={...base,...(opposed?{opposed:true}:{}),...(crown?{crown:true}:{})},n=links.length;assert(await h.api.host(config,h.callbacks));await wait();assert(await g.api.join(h.api.snapshot().code,g.callbacks));await wait();assert.deepEqual(plain(g.api.snapshot().config),config);if(opposed){assert(g.api.send({type:'ready',roster:[guest]}));await wait();assert(h.api.send({type:'ready',roster:[host]}));}else{assert.equal(g.api.send({type:'ready',roster:[guest]}),false);assert(h.api.send({type:'ready',roster:[host]}));await wait();assert(g.api.send({type:'ready',roster:[guest]}));}await wait();assert(h.api.snapshot().remoteReady&&g.api.snapshot().remoteReady);return {h,g,config,link:links[n]};}
function cloneState(s){return plain(s);}
function injectSnapshot(g,link,state){const [guestLink,hostLink]=link,last=JSON.parse(hostLink.sent.at(-1)),raw=hostLink.sent.map(JSON.parse).filter(x=>x.seq===last.seq).sort((a,b)=>a.i-b.i).map(x=>x.part).join(''),msg=JSON.parse(raw),direct=JSON.stringify({type:'state',token:msg.token,state}),part=8000,seq=last.seq+1,total=Math.ceil(direct.length/part);for(let i=0;i<total;i++)guestLink.emit('data',JSON.stringify({wire:last.wire,seq,total,i,part:direct.slice(i*part,(i+1)*part)}));}

(async()=>{
 const badHost=client();for(const bad of [{...base,crown:false},{...base,crown:'true'},{...base,crown:true,shield:undefined},{...base,crown:true,shield:false},{...base,crown:true,heroic:undefined},{...base,crown:true,siege:undefined},{...base,crown:true,long:undefined},{size:3,objective:'elimination',captureSeconds:20,movePct:100,combatPct:100,width:200,crown:true}])assert.equal(await badHost.api.host(bad,badHost.callbacks),false);
 for(const opposed of [false,true]){const {h,g,link}=await room(opposed,true),state=native(opposed,true),legacy=native(opposed,false);assert(state.crown420&&state.shield418);assert.equal(h.api.send({type:'state',state:legacy}),false);
 assert(h.api.send({type:'state',state}));await wait();assert.equal(g.packets.at(-1).state.crown420,true);
 for(const mutate of [s=>delete s.crown420,s=>s.crown420=false,s=>s.crown420='true',s=>delete s.shield418,s=>s.siegeState378.structures[0].shield418=-1]){const bad=cloneState(state);mutate(bad);assert.equal(h.api.send({type:'state',state:bad}),false,'invalid Crown state sent');}
 let current=state;for(let i=0;i<800;i++){current=C.tick(current,100);assert(current&&C.valid(current));}assert(h.api.send({type:'state',state:current}));await wait();assert.equal(g.packets.at(-1).state.time,current.time);assert.equal(g.packets.at(-1).state.crown420,true);
 const forged=cloneState(current);delete forged.crown420;const got=g.packets.length;injectSnapshot(g,link,forged);await wait();assert.equal(g.packets.length,got);
 g.api.close();await new Promise(r=>setTimeout(r,180));assert.equal(h.api.snapshot().status,'disconnected');h.api.close();console.log('PASS Crown',opposed?'opposed':'co-op','native live snapshot + malformed/marker rejection + receiver forged validation + disconnect');}
 for(const opposed of [false,true]){const {h,g}=await room(opposed,false),old=native(opposed,false),next=native(opposed,true);assert(h.api.send({type:'state',state:old}));await wait();assert.equal(g.packets.at(-1).state.crown420,undefined);assert.equal(h.api.send({type:'state',state:next}),false);g.api.close();await new Promise(r=>setTimeout(r,180));h.api.close();console.log('PASS pre-Crown shield',opposed?'opposed':'co-op','snapshot and marker mismatch rejected');}
})().catch(e=>{console.error(e);process.exitCode=1});
