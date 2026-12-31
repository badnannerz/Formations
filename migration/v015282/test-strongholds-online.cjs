const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto'),{EventEmitter}=require('events');
const web=process.argv[2]||'web',adapter=process.argv[3]||path.join(web,'js/strongholds-online.js'),coreFile=process.argv[4]||path.join(web,'js/strongholds-core.js');
const wire='formations-strongholds-282',peers=new Map(),connections=[],wireLog=[];let auto=0;
class Link extends EventEmitter {
 constructor(peer,settings){super();this.peer=peer;this.open=false;this.label=settings.label;this.metadata=settings.metadata;this.dataChannel={bufferedAmount:0};this.bufferSize=0;}
 send(raw){wireLog.push(JSON.parse(raw));if(!this.open)throw Error('closed');setImmediate(()=>{if(this.other.open)this.other.emit('data',raw);});}
 close(){if(this.closed)return;this.closed=true;this.open=false;this.other.closed=true;this.other.open=false;setImmediate(()=>{this.emit('close');this.other.emit('close');});}
}
class Peer extends EventEmitter {
 constructor(id){super();this.id=typeof id==='string'?id:'guest-'+(++auto);this.links=[];setImmediate(()=>{if(peers.has(this.id))this.emit('error',{type:'unavailable-id'});else{peers.set(this.id,this);this.emit('open',this.id);}});}
 connect(id,settings){const target=peers.get(id);if(!target){setImmediate(()=>this.emit('error',{type:'peer-unavailable'}));return null;}const a=new Link(id,settings),b=new Link(this.id,settings);a.other=b;b.other=a;this.links.push(a);target.links.push(b);connections.push(a);setImmediate(()=>{target.emit('connection',b);if(a.closed)return;a.open=b.open=true;b.emit('open');a.emit('open');});return a;}
 destroy(){if(peers.get(this.id)===this)peers.delete(this.id);this.links.forEach(x=>x.close());}
}
const delay=()=>new Promise(r=>setTimeout(r,10));async function until(f,msg){for(let n=0;n<150;n++){if(f())return;await delay();}throw Error(msg);}
const clone=x=>JSON.parse(JSON.stringify(x));
function make(storage=new Map()){
 const updates=[],window={},context={window,console,TextEncoder,crypto:webcrypto,setTimeout,clearTimeout,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},roomLoadPeer74:async()=>Peer,roomIce74:()=>[]};vm.createContext(context);
 for(const file of ['bounty-flips.js','bounty-weapons.js','bounty-weapon-variants.js','bounty-classes.js','bounty-tactics.js'])vm.runInContext(fs.readFileSync(path.join(web,'js',file),'utf8'),context);
 vm.runInContext(fs.readFileSync(coreFile,'utf8'),context);vm.runInContext(fs.readFileSync(adapter,'utf8'),context);return {storage,updates,core:window.FormationsStrongholdsCore282,online:window.FormationsStrongholdsOnline282,opts:name=>({name,onUpdate:x=>updates.push(x)})};
}
let host=make(),guest=make(),intruder=make();
const sync=async rev=>{await until(()=>host.online.snapshot()?.revision===rev&&guest.online.snapshot()?.revision===rev,'revision '+rev);assert.deepEqual(clone(host.online.snapshot().state),clone(guest.online.snapshot().state));};
function forge(link,m,seq=999){link.send(JSON.stringify({wire,seq,total:1,i:0,part:JSON.stringify(m)}));}
(async()=>{
 try{
  const initial=host.core.create(51822,false);assert(await host.online.host(initial,host.opts('H')));await until(()=>host.online.snapshot().status==='waiting','host waiting');const code=host.online.snapshot().code;assert.equal(host.online.roomId(code),wire+'-'+code.toLowerCase());
  assert(await guest.online.join(code,guest.opts('G')));await until(()=>host.online.snapshot().connected&&guest.online.snapshot().connected,'both connected');await sync(0);assert.deepEqual(clone(host.online.snapshot().names),['H','G']);assert(!guest.online.submit({type:'pick',id:initial.pool[0].id}));
  let state=host.online.snapshot().state;let card=state.pool[0].id;assert(host.online.submit({type:'pick',id:card}));await sync(1);assert(!host.online.submit({type:'pick',id:state.pool[1].id}));assert(guest.online.submit({type:'pick',id:state.pool[1].id}));assert(!guest.online.submit({type:'pick',id:state.pool[2].id}));await sync(2);
  const guestLink=connections[0];forge(guestLink,{type:'action',request:99,revision:1,action:{type:'pick',id:state.pool[2].id}});await delay();await sync(2);forge(guestLink,{type:'action',request:100,revision:2,action:{type:'pick',id:card}});await delay();await sync(2);
  assert(await intruder.online.join(code,intruder.opts('Intruder')));await until(()=>['disconnected','error'].includes(intruder.online.snapshot().status),'third refused');await sync(2);
  guest.online.close();await until(()=>host.online.snapshot().status==='disconnected','guest drop paused');assert(!host.online.submit({type:'pick',id:state.pool[2].id}));
  intruder.online.close(false);assert(await intruder.online.join(code,intruder.opts('Intruder')));await until(()=>['disconnected','error'].includes(intruder.online.snapshot().status),'wrong-token refused even room empty');intruder.online.close(false);await new Promise(r=>setTimeout(r,140));
  assert(await guest.online.resume(guest.opts('G')));await until(()=>guest.online.snapshot().connected&&host.online.snapshot().connected,'guest restored');await sync(2);
  for(let rev=3;rev<=6;rev++){state=host.online.snapshot().state;const actor=state.current===0?host:guest,id=state.pool.find(c=>!state.picks.flat().includes(c.id)).id;assert(actor.online.submit({type:'pick',id}));await sync(rev);}
  // Public build and weapon selections are sequential, then both sides choose
  // private orders without changing the shared canonical state.
  let rev=6;while(host.online.snapshot().state.phase!=='orders'){state=host.online.snapshot().state;const actor=state.current===0?host:guest,choice=actor.core.choices(state)[0];assert(choice?.action,state.phase);assert(actor.online.submit(choice.action));await sync(++rev);assert(rev<40);}
  state=host.online.snapshot().state;const before=clone(state),orders0=state.picks[0].map(id=>({id,order:'capture'})),orders1=state.picks[1].map(id=>({id,order:'guard'}));
  assert(!host.online.submit({type:'order',...orders0[0]}));assert(!guest.online.submit({type:'commit'}));
  assert.equal(await host.online.lockOrders(orders0),true);await until(()=>guest.online.snapshot().ordersLocked[0],'host locked');assert.deepEqual(clone(guest.online.snapshot().state),before);assert.equal(guest.online.snapshot().ordersLocked[1],false);
  const parsed=wireLog.flatMap(x=>{try{return [JSON.parse(x.part)]}catch{return[];}});assert(!parsed.some(x=>x.type==='order-reveal'));assert(parsed.some(x=>x.type==='order-lock'));assert(!parsed.filter(x=>x.type==='order-lock').some(x=>JSON.stringify(x).includes('capture')));
  // Resume host after one commitment; own salt stays secret and unchanged.
  host.online.close();await until(()=>guest.online.snapshot().status==='disconnected','host drop after lock paused');guest.online.close();const hostStorage=host.storage,guestStorage=guest.storage;host=make(hostStorage);guest=make(guestStorage);assert.equal(host.online.saved().revision,rev);assert.equal(guest.online.saved().revision,rev);
  assert(await host.online.resume(host.opts('H')));await until(()=>host.online.snapshot().status==='disconnected','host restored waiting');assert(await guest.online.resume(guest.opts('G')));await until(()=>host.online.snapshot().connected&&guest.online.snapshot().connected,'both restored');await sync(rev);assert(host.online.snapshot().ordersLocked[0]);assert(guest.online.snapshot().ordersLocked[0]);
  assert.equal(await guest.online.lockOrders(orders1),true);await sync(++rev);await until(()=>host.online.snapshot().pending===false,'guest acknowledged sealed proof');state=host.online.snapshot().state;assert.equal(state.phase,'battle');assert.equal(state.current,0);assert(guest.online.snapshot().state.map);assert.deepEqual(clone(state.orders),Object.fromEntries([...orders0,...orders1].map(x=>[x.id,x.order])));
  assert.equal(host.online.submit({type:'end'}),false);assert.equal(guest.online.advanceAuto(),false);
  let expected=host.core.act(state,host.core.nextAuto(state));assert(expected);assert(host.online.advanceAuto());await sync(++rev);assert.deepEqual(clone(host.online.snapshot().state),clone(expected.state));
  forge(connections.at(-1),{type:'action',request:101,revision:rev,action:{type:'end'}});await delay();await sync(rev);
  // Both authoritative clients continue automatic tactical actions, and
  // public strategic decisions resume only after next round.
  for(let i=0;i<60&&host.online.snapshot().state.phase==='battle';i++){assert(host.online.advanceAuto());await sync(++rev);}
  assert.notEqual(host.online.snapshot().state.phase,'battle');
  assert(guest.updates.some(x=>!x.pending));assert.equal(guest.online.snapshot().pending,false);
  host.online.leave();await until(()=>guest.online.snapshot().status==='disconnected','explicit leave delivered');assert.equal(host.online.saved(),null);assert.equal(guest.online.saved(),null);guest.online.close();assert.equal(guest.online.saved(),null);
  console.log('PASS paired host/guest native Strongholds draft, public specialization/weapons, sealed orders+resume+native proof, automatic actions, revision/stale and wrong-side rejection, third and stolen-seat rejection, pause, both reload/rejoin, final explicit leave.');
 }finally{host.online.close(false);guest.online.close(false);intruder.online.close(false);}
})().catch(e=>{console.error(e);process.exitCode=1;});
