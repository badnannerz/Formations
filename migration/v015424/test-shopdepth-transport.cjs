const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{EventEmitter}=require('node:events'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync(process.argv[2]||'/tmp/tf424-transport/team-fight-online.js','utf8'),rooms=new Map(),links=[],later=fn=>queueMicrotask(fn);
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
const base={size:1,hero:true,bridge:true,bridgeSeed:37723,siege:true,objective:'capture',captureSeconds:20,movePct:100,combatPct:100,width:640,long:true,progress:true,spec:true,ult:true,major:true,weapons:true,hues:true,weaponActive:true,weaponActives:true,pace:true,farm:true,wave:true,prep:true,tower:true,autoBuy:true,fortress:true,lane:true,heroic:true,shield:true,crown:true,xp:true,build:true},d=C.bridgeDraft377(base.bridgeSeed),host=d[1],guest=d[3];
function native(opposed,depth){const r=opposed?C.opposedRosters417(base.bridgeSeed,[host,guest]):{team:[host,guest,d[6]],enemy:d.slice(10,13)},opts={teamFight305:true,rules364:true,objective310:'capture',captureSeconds335:20,movePct345:100,combatPct345:100,worldWidth335:640,bridge377:true,bridgeSeed377:base.bridgeSeed,hero376:true,heroShapes376:[host,guest],teamRoster310:r.team,enemyRoster321:r.enemy,cpuSides:opposed?[]:[1],siege378:true,longBridge380:true,progress381:true,spec383:true,ult384:true,major385:true,weapons386:true,hues387:true,weaponActive390:true,weaponActives391:true,pace392:true,farm396:true,wave398:true,prep400:true,tower404:true,autoBuy405:true,fortress406:true,lane407:true,weaponRoles411:true,aram412:true,hots413:true,teamfight414:true,heroic416:true,...(opposed?{opposed417:true}:{}),shield418:true,crown420:true,xp421:true,build423:true,...(depth?{shopDepth424:true}:{})};const s=C.create(380,opts);assert(s&&C.valid(s));return s;}
async function room(opposed,depth){const h=client(),g=client(),config={...base,...(opposed?{opposed:true}:{}),...(depth?{shopDepth:true}:{})},n=links.length;assert(await h.api.host(config,h.callbacks));await wait();assert(await g.api.join(h.api.snapshot().code,g.callbacks));await wait();assert.deepEqual(plain(g.api.snapshot().config),config);if(opposed){assert(g.api.send({type:'ready',roster:[guest]}));await wait();assert(h.api.send({type:'ready',roster:[host]}));}else{assert.equal(g.api.send({type:'ready',roster:[guest]}),false);assert(h.api.send({type:'ready',roster:[host]}));await wait();assert(g.api.send({type:'ready',roster:[guest]}));}await wait();assert(h.api.snapshot().remoteReady&&g.api.snapshot().remoteReady);return {h,g,config,link:links[n]};}
function cloneState(s){return plain(s);}
function injectSnapshot(g,link,state){const [guestLink,hostLink]=link,last=JSON.parse(hostLink.sent.at(-1)),raw=hostLink.sent.map(JSON.parse).filter(x=>x.seq===last.seq).sort((a,b)=>a.i-b.i).map(x=>x.part).join(''),msg=JSON.parse(raw),direct=JSON.stringify({type:'state',token:msg.token,state}),part=8000,seq=last.seq+1,total=Math.ceil(direct.length/part);for(let i=0;i<total;i++)guestLink.emit('data',JSON.stringify({wire:last.wire,seq,total,i,part:direct.slice(i*part,(i+1)*part)}));}



const rec=(s,id)=>s.buildState423.heroes.find(r=>r.id===id);
const tick=(s,ms)=>{const q=C.tick(s,ms);assert(q&&C.valid(q));return q;};
const act=(s,side,a,controller)=>{const q=C.act(s,side,a,controller);assert(q&&C.valid(q.state),JSON.stringify(a));return q.state;};

(async()=>{
 const badHost=client();for(const bad of [{...base,shopDepth:false},{...base,shopDepth:'true'},{...base,shopDepth:true,build:undefined},{...base,shopDepth:true,build:false},{...base,shopDepth:true,xp:undefined},{...base,shopDepth:true,siege:undefined},{size:3,objective:'elimination',captureSeconds:20,movePct:100,combatPct:100,width:200,shopDepth:true}])assert.equal(await badHost.api.host(bad,badHost.callbacks),false);
 for(const opposed of [false,true]){const {h,g,link}=await room(opposed,true),state=native(opposed,true),legacy=native(opposed,false);assert(state.shopDepth424&&state.build423);assert.equal(h.api.send({type:'state',state:legacy}),false);assert(h.api.send({type:'state',state}));await wait();assert.equal(g.packets.at(-1).state.shopDepth424,true);
 const hid=state.heroOwners376.host,gid=state.heroOwners376.guest,gside=opposed?1:0;
 let last=null;
 for(const [kind,side,id,controller] of [['blade',0,hid,'host'],['hammer',0,hid,'host'],['lance',0,hid,'host'],['staff',gside,gid,'guest'],['focus',gside,gid,'guest'],['daggers',gside,gid,'guest']]){
   let q=native(opposed,true);q.nextCPU=[100000,100000];
   q=act(q,side,{type:'auto-buy405',id,enabled:false},controller);
   if(C.weapon386(q,id).kind!==kind)q=act(q,side,{type:'weapon386',id,kind},controller);
   q.progressState381.heroes.find(p=>p.id===id).gold=1000;
   for(const branch of ['A','B'])for(let rank=1;rank<=2;rank++){const a={type:'weapon386',id,branch};const v=C.preview(q,side,a,controller);assert(v.ok,JSON.stringify(v));q=act(q,side,a,controller);assert.equal(C.weapon386(q,id)['rank'+branch],rank);}
   if(kind==='staff'){
    const actor=C.find(q,id),mates=q.units.filter(v=>v.side===side&&v.id!==id);for(const v of q.units){v.x=v.side===0?45:550;v.y=30;v.cooldowns.basic=100000;}for(const v of q.weaponState386.heroes)v.departed=true;
    actor.x=300;actor.y=50;mates[0].x=305;mates[0].y=50;mates[0].hp=mates[0].maxHP-30;mates[1].x=306;mates[1].y=52;mates[1].hp=mates[1].maxHP-20;const primary=mates[0].id,secondary=mates[1].id,before=C.find(q,secondary).hp;
    assert(C.valid(q));q=act(q,side,{type:'weapon-active390',id,target:primary},controller);
    assert.equal(C.find(q,primary).shield?.amount,12);assert(C.find(q,secondary).hp>before);assert(h.api.send({type:'state',state:q}));await wait();assert.equal(C.find(g.packets.at(-1).state,primary).shield?.amount,12);console.log('PASS actual capstone state staff Life Ward12 + Triage healing');
   }
   if(kind==='blade'||kind==='lance'){
    const actor=C.find(q,id),target=q.units.filter(v=>v.side!==side).sort((a,b)=>b.maxHP-a.maxHP)[0];
    for(const v of q.units){v.x=v.side===0?45:550;v.y=30;v.cooldowns.basic=100000;}for(const v of q.weaponState386.heroes)v.departed=true;
    actor.x=300;actor.y=50;actor.cooldowns.basic=0;target.x=kind==='blade'?310:300+Math.round(C.basicRange(q,actor)*.8*1000)/1000;target.y=50;if(kind==='blade')target.hp=Math.round(target.maxHP*.34*1000)/1000;
    assert(C.valid(q));let armed=false;for(let i=0;i<80;i++){q=tick(q,50);const p=C.find(q,id);if(kind==='blade'?p.finishSeq424?.length:p.spacingUntil424>q.time){armed=true;break;}}
    assert(armed,'actual '+kind+' rank2 proc not observed');assert(h.api.send({type:'state',state:q}));await wait();const received=g.packets.at(-1).state,p=C.find(received,id);assert(kind==='blade'?p.finishSeq424?.length:p.spacingUntil424>received.time);
    const bad=cloneState(q),badActor=C.find(bad,id);if(kind==='blade')badActor.finishSeq424=[bad.attackSeq+1];else badActor.spacingUntil424=bad.time+99999;assert.equal(h.api.send({type:'state',state:bad}),false);console.log('PASS actual capstone state',kind,kind==='blade'?p.finishSeq424:p.spacingUntil424);
   }
   assert(h.api.send({type:'state',state:q}));await wait();assert.deepEqual(plain(g.packets.at(-1).state.weaponState386),plain(q.weaponState386));assert.equal(g.packets.at(-1).state.shopDepth424,true);
   const loaded=C.weapon386(q,id);assert(loaded.capstones?.length===2&&loaded.capstones.every(v=>v.label&&v.description)&&loaded.capstones.map(v=>v.branch).join('')==='AB');console.log('PASS branch purchases snapshot',opposed?'opposed':'co-op',kind,loaded.rankA,loaded.rankB);last=q;
 }
 for(const mutate of [s=>delete s.shopDepth424,s=>s.shopDepth424=false,s=>s.shopDepth424='true',s=>delete s.build423,s=>s.weaponState386.heroes[0].rankA=3,s=>s.weaponState386.heroes[0].rankB='2',s=>s.weaponState386.heroes[0].kind='unknown',s=>s.weaponState386.heroes[0].unexpected=true]){const bad=cloneState(last);mutate(bad);assert.equal(h.api.send({type:'state',state:bad}),false,'invalid capstone state sent');}
 const forged=cloneState(last);forged.weaponState386.heroes[0].rankA=99;const got=g.packets.length;injectSnapshot(g,link,forged);await wait();assert.equal(g.packets.length,got);
 g.api.close();await new Promise(r=>setTimeout(r,180));assert.equal(h.api.snapshot().status,'disconnected');h.api.close();console.log('PASS Shop Depth',opposed?'opposed':'co-op','actual purchased 12 capstone ranks + malformed/forged rejection');}
 for(const opposed of [false,true]){const {h,g}=await room(opposed,false),old=native(opposed,false),next=native(opposed,true);assert(h.api.send({type:'state',state:old}));await wait();assert.equal(g.packets.at(-1).state.shopDepth424,undefined);assert.equal(h.api.send({type:'state',state:next}),false);g.api.close();await new Promise(r=>setTimeout(r,180));h.api.close();console.log('PASS pre-Shop Depth Build',opposed?'opposed':'co-op','snapshot + marker mismatch rejected');}
})().catch(e=>{console.error(e);process.exitCode=1});
