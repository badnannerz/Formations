/* Strongholds · private two-player room. The host owns the deterministic state.
   Independent of Arena/Friends state; same already shipped PeerJS loader/ICE. */
(()=>{
'use strict';
const wire='formations-strongholds-282',key='formations:strongholds-online:282',LIMIT=200000,alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
let session=null;
const core=()=>window.FormationsStrongholdsCore282,clone=x=>x==null?x:JSON.parse(JSON.stringify(x)),safeInt=(n,min=0,max=1000000)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const name=x=>typeof x==='string'?x.trim().slice(0,24)||'Player':'Player';
const normalize=x=>String(x||'').trim().toUpperCase().replace(/[\s-]/g,'');
const validCode=x=>/^[A-HJ-NP-Z2-9]{6}$/.test(x);
const randomCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>alphabet[x&31]).join('');
const secret=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('');
const validHash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const validSecret=x=>typeof x==='string'&&/^[a-f0-9]{48}$/.test(x);
const roomId=code=>wire+'-'+code.toLowerCase();
const isOrders=s=>s?.phase==='orders';
function normalizeOrders(s,side,orders){
 if(!isOrders(s)||!Array.isArray(orders)||!Array.isArray(s.picks?.[side])||orders.length!==s.picks[side].length)return null;
 const seen=new Set(),out=[];for(const x of orders){if(!x||typeof x!=='object'||!s.picks[side].includes(x.id)||seen.has(x.id)||!['capture','guard','hunt','support'].includes(x.order))return null;seen.add(x.id);out.push({id:x.id,order:x.order});}return out.sort((a,b)=>a.id-b.id);
}
function orderPayload(n,side,orders,salt){return JSON.stringify([wire,n.code,n.revision,side,orders,salt]);}
async function hashOrder(n,side,orders,salt){const bytes=new TextEncoder().encode(orderPayload(n,side,orders,salt)),buf=await crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(buf),x=>x.toString(16).padStart(2,'0')).join('');}
const asOrderMap=orders=>Object.fromEntries(orders.map(x=>[x.id,x.order]));
const orderRecord=n=>{if(!isOrders(n.state))return null;if(n.orderSession?.revision!==n.revision)n.orderSession={revision:n.revision,own:null,remoteHash:null,remoteReveal:null};return n.orderSession;};
function restoreOrders(n,raw){if(!isOrders(n.state)||!raw||raw.revision!==n.revision)return;const q=orderRecord(n),own=raw.own;if(own&&validSecret(own.salt)&&validHash(own.hash)&&normalizeOrders(n.state,n.side,own.orders))q.own={orders:normalizeOrders(n.state,n.side,own.orders),salt:own.salt,hash:own.hash};if(validHash(raw.remoteHash))q.remoteHash=raw.remoteHash;if(q.remoteHash&&raw.remoteReveal&&validSecret(raw.remoteReveal.salt)&&normalizeOrders(n.state,1-n.side,raw.remoteReveal.orders))q.remoteReveal={orders:normalizeOrders(n.state,1-n.side,raw.remoteReveal.orders),salt:raw.remoteReveal.salt};}
function validState(s){try{return !!core()?.valid(s)&&JSON.stringify(s).length<=LIMIT/2;}catch{return false;}}
function safeAction(a){try{return !!a&&typeof a==='object'&&!Array.isArray(a)&&typeof a.type==='string'&&a.type.length<=40&&JSON.stringify(a).length<=4096;}catch{return false;}}
function load(){try{const x=JSON.parse(localStorage.getItem(key));if(!x||x.wire!==wire||!['host','guest'].includes(x.role)||!validCode(x.code)||!validSecret(x.token)||!safeInt(x.revision)||!Array.isArray(x.names)||x.names.length!==2||x.names.some(n=>typeof n!=='string')||x.role==='host'&&(!validState(x.state)||x.guestToken!==null&&!validSecret(x.guestToken))||x.role==='guest'&&x.state!==null&&!validState(x.state))return null;return x;}catch{return null;}}
function save(n){try{const data={wire,role:n.role,code:n.code,token:n.token,guestToken:n.role==='host'?n.guestToken:null,revision:n.revision,state:n.state,names:n.names,orderSession:n.orderSession||null,lastOrderProof:n.lastOrderProof||null};localStorage.setItem(key,JSON.stringify(data));return true;}catch{return false;}}
function clear(){try{localStorage.removeItem(key);}catch{}}
function snapshot(n=session){if(!n)return null;return clone({role:n.role,side:n.side,code:n.code,status:n.status,connected:n.status==='connected',revision:n.revision,state:n.state,names:n.names,error:n.error,pending:n.pending!==null||n.role==='host'&&n.lastOrderProof?.acked===false,ordersLocked:[0,1].map(side=>isOrders(n.state)&&!!(side===n.side?n.orderSession?.own:n.orderSession?.remoteHash)),packet:n.packet});}
function notify(n){if(session!==n)return;try{n.onUpdate?.(snapshot(n));}catch(e){console.warn('Strongholds room UI update',e);}}
function setStatus(n,status,error=''){if(session!==n)return;n.status=status;n.error=error;notify(n);}
function stopped(n,reason='Connection closed. Rejoin to resume.'){if(session!==n||n.closing)return;n.pending=null;n.packet=null;clearTimeout(n.timer);n.link=null;setStatus(n,'disconnected',reason);}
function dropLink(n,l){if(n.link===l)n.link=null;clearTimeout(l.timer);clearTimeout(l.handshake);l.queue.length=0;l.incoming=null;try{l.c.close();}catch{}}
function shutdown(n){n.closing=true;clearTimeout(n.timer);if(n.link)dropLink(n,n.link);try{n.peer?.destroy();}catch{}n.peer=null;}
function close(preserve=true){const n=session;if(n){if(preserve&&!n.ended)save(n);session=null;shutdown(n);}if(!preserve)clear();}
function leave(){const n=session;if(!n?.link?.hello){close(false);return;}n.ended=true;n.pending=null;clear();n.link.send({type:'leave'});n.link.flush?.();setStatus(n,'disconnected','Room ended.');setTimeout(()=>{if(session===n)close(false);},300);}
function validPacket(x){try{return x===null||typeof x==='object'&&JSON.stringify(x).length<LIMIT/2;}catch{return false;}}
function sendState(n,ack=null,error='',packet=null){if(n.role!=='host'||!n.link?.hello)return false;return n.link.send({type:'snapshot',revision:n.revision,state:n.state,names:n.names,ack,error,orderProof:n.lastOrderProof?.revision===n.revision?n.lastOrderProof:null,packet:validPacket(packet)?packet:null});}
function commit(n,a,side,ack=null,automatic=false){
 if(n.role!=='host'||n.status!=='connected'||!validState(n.state)||n.state.current!==side||isOrders(n.state)||n.state.phase==='battle'&&!automatic||!safeAction(a)){if(ack!==null)sendState(n,ack,'Not your turn or invalid action.');return false;}
 let result;try{result=core().act(clone(n.state),clone(a));}catch{if(ack!==null)sendState(n,ack,'Action unavailable.');return false;}
 if(!result||!validState(result.state)||JSON.stringify(result.state)===JSON.stringify(n.state)){if(ack!==null)sendState(n,ack,'Action unavailable.');return false;}
 const prior=n.state,r=n.revision;n.state=clone(result.state);n.revision++;n.orderSession=null;n.lastOrderProof=null;n.packet=validPacket(result.packet??null)?clone(result.packet??null):null;n.error='';
 if(!save(n)){n.state=prior;n.revision=r;n.packet=null;setStatus(n,'error','Room save unavailable. Action did not commit.');if(ack!==null)sendState(n,ack,'Room save unavailable.');return false;}
 sendState(n,ack,'',n.packet);notify(n);return true;
}
function broadcastOrderState(n){const q=orderRecord(n);if(!q||!n.link?.hello)return;if(q.own)n.link.send({type:'order-lock',revision:n.revision,hash:q.own.hash});if(q.own&&q.remoteHash)n.link.send({type:'order-reveal',revision:n.revision,orders:q.own.orders,salt:q.own.salt});}
async function lockOrders(input){
 const n=session;if(!n||n.status!=='connected'||!isOrders(n.state))return false;const q=orderRecord(n),orders=normalizeOrders(n.state,n.side,input);if(!q||q.own||n.orderBusy||!orders)return false;
 n.orderBusy=true;const salt=secret();let hash;try{hash=await hashOrder(n,n.side,orders,salt);}catch{n.orderBusy=false;return false;}n.orderBusy=false;if(session!==n||n.revision!==q.revision||n.orderSession!==q||q.own)return false;
 q.own={orders,salt,hash};if(!save(n)){q.own=null;setStatus(n,'error','Order save unavailable.');return false;}broadcastOrderState(n);notify(n);return true;
}
function failOrder(n,message){if(n.link)dropLink(n,n.link);setStatus(n,'error',message);}
async function orderMessage(n,l,m){
 const q=orderRecord(n);if(!q||!l.hello||m.revision!==n.revision)return;
 if(m.type==='order-lock'){
  if(!validHash(m.hash))return;if(q.remoteHash&&q.remoteHash!==m.hash){failOrder(n,'Opponent changed a locked order. Room paused.');return;}
  if(!q.remoteHash){q.remoteHash=m.hash;if(!save(n)){failOrder(n,'Order save unavailable.');return;}broadcastOrderState(n);notify(n);}
  return;
 }
 if(!q.own||!q.remoteHash)return; // No plaintext accepted before both commitments.
 const orders=normalizeOrders(n.state,1-n.side,m.orders),salt=m.salt;if(!orders||!validSecret(salt)){failOrder(n,'Invalid order reveal. Room paused.');return;}
 const hash=await hashOrder(n,1-n.side,orders,salt);if(session!==n||n.revision!==q.revision||n.orderSession!==q)return;
 if(hash!==q.remoteHash){failOrder(n,'Opponent order proof did not match. Room paused.');return;}
 if(!q.remoteReveal){q.remoteReveal={orders,salt};if(!save(n)){failOrder(n,'Order save unavailable.');return;}}
 if(n.role!=='host')return;
 const result=core()?.resolveOrders(clone(n.state),asOrderMap(q.own.orders),asOrderMap(q.remoteReveal.orders));
 if(!result||!validState(result.state)){failOrder(n,'Orders could not be resolved. Room paused.');return;}
 const prior=n.state,rev=n.revision;n.state=clone(result.state);n.revision++;n.lastOrderProof={revision:n.revision,acked:false,orders:[{orders:q.own.orders,salt:q.own.salt},{orders:q.remoteReveal.orders,salt:q.remoteReveal.salt}]};n.orderSession=null;n.packet=validPacket(result.packet??null)?clone(result.packet??null):null;
 if(!save(n)){n.state=prior;n.revision=rev;n.orderSession=q;n.lastOrderProof=null;failOrder(n,'Order save unavailable.');return;}
 sendState(n,null,'',n.packet);notify(n);
}
async function verifyOrderProof(n,m){
 const q=orderRecord(n),proof=m.orderProof;if(!q?.own||!q.remoteHash||!proof||proof.revision!==m.revision||m.revision!==n.revision+1||!Array.isArray(proof.orders)||proof.orders.length!==2)return false;
 const vals=[];for(let side=0;side<2;side++){const item=proof.orders[side],orders=normalizeOrders(n.state,side,item?.orders);if(!orders||!validSecret(item?.salt))return false;const hash=await hashOrder(n,side,orders,item.salt);if(hash!==(side===n.side?q.own.hash:q.remoteHash))return false;vals.push(orders);}
 const result=core()?.resolveOrders(clone(n.state),asOrderMap(vals[0]),asOrderMap(vals[1]));return !!result&&JSON.stringify(result.state)===JSON.stringify(m.state);
}
async function receive(n,l,m){
 if(session!==n||n.link!==l||!m||typeof m.type!=='string')return;
 if(m.type==='order-lock'||m.type==='order-reveal'){await orderMessage(n,l,m);return;}
 if(m.type==='order-ack'&&n.role==='host'&&l.hello&&n.lastOrderProof?.acked===false&&m.revision===n.revision&&m.revision===n.lastOrderProof.revision){n.lastOrderProof.acked=true;if(!save(n)){n.lastOrderProof.acked=false;failOrder(n,'Order save unavailable.');return;}notify(n);return;}
 if(n.role==='host'){
  if(!l.hello){
   if(m.type==='hello'&&n.state?.autoWeapons285===true&&m.basicDraft285!==true){l.send({type:'denied',error:'Update Formations to join the simplified Strongholds draft.'});l.flush();setTimeout(()=>dropLink(n,l),100);return;}
   if(m.type!=='hello'||m.wire!==wire||!validSecret(m.token)||n.guestToken!==null&&n.guestToken!==m.token){l.send({type:'denied',error:'Room is reserved for its original player.'});l.flush();setTimeout(()=>dropLink(n,l),100);return;}
   n.guestToken=m.token;n.names[1]=name(m.name);l.hello=true;clearTimeout(l.handshake);clearTimeout(n.timer);n.packet=null;n.pending=null;
   if(!save(n)){dropLink(n,l);setStatus(n,'error','Room save unavailable.');return;}
   setStatus(n,'connected');sendState(n);broadcastOrderState(n);return;
  }
  if(m.type==='action'){
   if(!safeInt(m.request,1)||!safeInt(m.revision)||!safeAction(m.action))return;
   if(m.revision!==n.revision){sendState(n,m.request,'Room has advanced. Choose again.');return;}
   commit(n,m.action,1,m.request);return;
  }
  if(m.type==='sync'){sendState(n);return;}
  if(m.type==='leave'){n.pending=null;n.packet=null;dropLink(n,l);n.ended=true;clear();setStatus(n,'disconnected','Friend ended this room. Start a new match.');return;}
  return;
 }
 if(m.type==='denied'&&!l.hello){dropLink(n,l);setStatus(n,'error',typeof m.error==='string'?m.error.slice(0,160):'Room unavailable.');return;}
 if(m.type==='snapshot'){
  if(!safeInt(m.revision)||!validState(m.state)||!Array.isArray(m.names)||m.names.length!==2||m.names.some(x=>typeof x!=='string')||!validPacket(m.packet??null))return;
  if(l.hello&&m.revision<n.revision)return;
  if(!l.hello&&n.state&&m.revision<n.revision){dropLink(n,l);setStatus(n,'error','Host has an older room checkpoint. Cannot safely resume.');return;}
  const first=!l.hello,advanced=m.revision>n.revision;if(advanced&&isOrders(n.state)&&!await verifyOrderProof(n,m)){failOrder(n,'Host order proof did not match. Room paused.');return;}if(session!==n||n.link!==l)return;l.hello=true;clearTimeout(l.handshake);clearTimeout(n.timer);
  if(advanced){n.orderSession=null;n.lastOrderProof=null;}n.state=clone(m.state);n.revision=m.revision;n.names=m.names.map(name);n.error=typeof m.error==='string'?m.error.slice(0,160):'';
  if(first||advanced||m.ack===n.pending)n.pending=null;
  n.packet=advanced?clone(m.packet??null):null;
  if(!save(n)){failOrder(n,'Room save unavailable.');return;}n.status='connected';if(m.orderProof?.revision===m.revision)l.send({type:'order-ack',revision:m.revision});if(first)broadcastOrderState(n);notify(n);return;
 }
 if(m.type==='leave'&&l.hello){dropLink(n,l);n.ended=true;clear();setStatus(n,'disconnected','Host ended this room. Start a new match.');}
}
function transport(n,c){
 const l={c,hello:false,open:false,seq:0,incoming:null,queue:[],timer:0,handshake:0,receiving:Promise.resolve()};
 l.flush=()=>{clearTimeout(l.timer);l.timer=0;if(session!==n||!l.open)return;try{let i=0;while(l.queue.length&&i++<24&&(c.dataChannel?.bufferedAmount||0)<65536&&(c.bufferSize||0)<32)c.send(l.queue.shift());if(l.queue.length)l.timer=setTimeout(l.flush,25);}catch{dropLink(n,l);stopped(n);}};
 l.send=m=>{if(!l.open)return false;let raw;try{raw=JSON.stringify(m);}catch{return false;}if(raw.length>LIMIT)return false;const total=Math.ceil(raw.length/8000),seq=++l.seq;if(total>25||l.queue.length+total>100){dropLink(n,l);stopped(n,'Connection overloaded. Rejoin.');return false;}for(let i=0;i<total;i++)l.queue.push(JSON.stringify({wire,seq,total,i,part:raw.slice(i*8000,(i+1)*8000)}));l.flush();return true;};
 c.on('data',raw=>{if(session!==n||n.link!==l||!l.open||typeof raw!=='string'||raw.length>50000)return;let p;try{p=JSON.parse(raw);}catch{return;}if(p?.wire!==wire||!safeInt(p.seq,1)||!safeInt(p.total,1,25)||!safeInt(p.i,0,p.total-1)||typeof p.part!=='string'||p.part.length>8000)return;
  if(p.i===0)l.incoming={seq:p.seq,total:p.total,parts:[]};const a=l.incoming;if(!a||a.seq!==p.seq||a.total!==p.total||a.parts.length!==p.i)return;a.parts.push(p.part);if(a.parts.length!==a.total)return;l.incoming=null;let message;try{message=JSON.parse(a.parts.join(''));}catch{return;}l.receiving=l.receiving.then(()=>receive(n,l,message)).catch(()=>{if(session===n&&n.link===l)failOrder(n,'Invalid room message. Rejoin to resume.');});
 });
 c.on('open',()=>{if(session!==n||n.link!==l)return;l.open=true;if(n.role==='guest')l.send({type:'hello',wire,token:n.token,name:n.names[1],basicDraft285:true});});
 const dropped=()=>{if(session!==n||n.link!==l)return;const prior=l.hello;dropLink(n,l);if(n.role==='host'&&!prior)setStatus(n,n.guestToken?'disconnected':'waiting',n.guestToken?'Waiting for original friend to rejoin.':'');else stopped(n);};
 c.on('close',dropped);c.on('error',dropped);l.handshake=setTimeout(dropped,20000);return l;
}
function addLink(n,c){if(n.link){try{c.close();}catch{}return;}n.link=transport(n,c);}
function launch(n,Peer){
 const options={host:'0.peerjs.com',port:443,path:'/',secure:true,key:'peerjs',config:{iceServers:typeof roomIce74==='function'?roomIce74():[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}],iceTransportPolicy:'all',sdpSemantics:'unified-plan'},debug:0};
 if(session!==n)return;const p=n.role==='host'?new Peer(roomId(n.code),options):new Peer(options);n.peer=p;
 p.on('open',()=>{if(session!==n||n.peer!==p)return;if(n.role==='host'){clearTimeout(n.timer);save(n);setStatus(n,n.guestToken?'disconnected':'waiting',n.guestToken?'Waiting for original friend to rejoin.':'');}else{const c=p.connect(roomId(n.code),{label:wire,serialization:'json',reliable:true,metadata:{wire}});if(!c){setStatus(n,'error','Could not connect.');return;}addLink(n,c);}});
 p.on('connection',c=>{if(session!==n||n.ended||n.role!=='host'||n.peer!==p||c.label!==wire||c.metadata?.wire!==wire){try{c.close();}catch{}return;}addLink(n,c);});
 p.on('error',e=>{if(session!==n||n.peer!==p)return;
  if(n.role==='host'&&e?.type==='unavailable-id'&&!n.restoring&&n.retries++<4){n.peer=null;try{p.destroy();}catch{}n.code=randomCode();save(n);launch(n,Peer);return;}
  if(n.link?.hello&&e?.type==='network')return;clearTimeout(n.timer);setStatus(n,'error',e?.type==='peer-unavailable'?'Room not found. Check the code and try again.':e?.type==='unavailable-id'?'Room host is already online. Close it before restoring.':'Room connection failed. Check internet or TURN relay.');});
 p.on('disconnected',()=>{if(session!==n||n.peer!==p||n.closing)return;if(!n.link?.hello){try{p.reconnect();}catch{} }});
}
async function start(role,state,opts={},resume=null){
 if(session)close();const code=resume?.code||(role==='host'?randomCode():normalize(opts.code));if(!validCode(code)||role==='host'&&!validState(state))return false;
 const n={role,side:role==='host'?0:1,code,token:resume?.token||secret(),guestToken:resume?.guestToken||null,revision:resume?.revision||0,state:clone(state??null),names:resume?.names?.slice()||(role==='host'?[name(opts.name),'Friend']:['Host',name(opts.name)]),onUpdate:opts.onUpdate,status:'connecting',pending:null,packet:null,error:'',request:0,peer:null,link:null,timer:0,closing:false,retries:0,restoring:!!resume,orderSession:null,lastOrderProof:resume?.lastOrderProof||null,orderBusy:false};
 restoreOrders(n,resume?.orderSession);
 session=n;if(!save(n)){setStatus(n,'error','Room save unavailable.');return false;}notify(n);n.timer=setTimeout(()=>{if(session===n&&n.status==='connecting'){setStatus(n,'error','Connection timed out. A TURN relay may be needed.');}},45000);
 try{const Peer=typeof roomLoadPeer74==='function'?await roomLoadPeer74():window.Peer;if(session!==n)return false;if(typeof Peer!=='function')throw Error('Peer unavailable');launch(n,Peer);return true;}catch{clearTimeout(n.timer);setStatus(n,'error','Could not load multiplayer networking.');return false;}
}
function host(state,opts={}){return start('host',state,opts);}
function join(code,opts={}){const old=load(),c=normalize(code);return old?.role==='guest'&&old.code===c?start('guest',old.state,{...opts,code:c},old):start('guest',null,{...opts,code:c});}
function resume(opts={}){const old=load();return old?start(old.role,old.state,{...opts,code:old.code},old):Promise.resolve(false);}
function saved(){const old=load();return old?{role:old.role,code:old.code,revision:old.revision}:null;}
function submit(action){
 const n=session;if(!n||n.status!=='connected'||n.pending!==null||n.lastOrderProof?.acked===false||n.state?.current!==n.side||isOrders(n.state)||n.state.phase==='battle'||!safeAction(action))return false;
 if(n.role==='host')return commit(n,action,0);
 const request=++n.request;n.pending=request;n.packet=null;n.error='';if(!n.link?.send({type:'action',request,revision:n.revision,action})){n.pending=null;return false;}notify(n);return true;
}
function advanceAuto(){
 const n=session;if(!n||n.role!=='host'||n.status!=='connected'||n.state?.phase!=='battle'||n.pending!==null||n.lastOrderProof?.acked===false)return false;
 let a;try{a=core()?.nextAuto(clone(n.state));}catch{return false;}
 return safeAction(a)?commit(n,a,n.state.current,null,true):false;
}
window.FormationsStrongholdsOnline282=Object.freeze({host,join,resume,submit,lockOrders,advanceAuto,close,leave,snapshot,saved,active:()=>!!session,roomId});
})();
