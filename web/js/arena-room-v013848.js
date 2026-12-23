/* Four-human Arena rooms. Host owns simulation; each connection owns one seat. */
(()=>{
'use strict';
const wire='formations-arena-1547',oldMenu=friendMenu52,oldStart=roomStart74,oldReady=p285Ready,oldSend=friendSend52,oldState=f77Send,oldResolve=f77Resolve,oldGame=f77Start,oldStop=f77Stop,oldDisconnect=friendDisconnect52;
const active=()=>friend52?.arena48===true?friend52:null;
const peers=n=>[...n.links.values()].filter(x=>x.open&&x.hello);
const arenaName=()=>{const x=friendName52().trim();return x&&x!=='Pilgrim'?x:'Player'};
const names=n=>[arenaName(),...peers(n).map(x=>x.name)];
const validName=x=>typeof x==='string'?x.trim().slice(0,24)||'Friend':'Friend';
const roomId=c=>wire+'-'+c.toLowerCase();
let intentRules=null,resumeIntent=null;
const saveKey='formations:arena-resume:1543',token=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('');
function loadResume(){try{const x=JSON.parse(localStorage.getItem(saveKey));if([wire,'formations-arena-1546','formations-arena-1545','formations-arena-1544','formations-arena-1543'].includes(x?.wire)&&roomCode74(x.code)===x.code&&['host','guest'].includes(x.role))return x;}catch{}return null;}
function clearResume(){try{localStorage.removeItem(saveKey)}catch{}}
function saveResume(n){if(!n.code74)return;try{
 const x={wire,code:n.code74,role:n.role,token:n.token,rules:n.rules,roster:n.roster,seats:n.seats};
 // Replay frames can be huge. The battle outcome and all player state already
 // exist after resolution; restore resolved battles at the following round.
 if(n.role==='host'&&n.started&&f77?.g){const g=f77.g;x.game={...g,results:{},replays:{}};}
 localStorage.setItem(saveKey,JSON.stringify(x));return true;
 }catch(e){console.warn('Arena resume save unavailable',e);return false;}}
function returnToMenu(n,msg){if(active()!==n)return;if(n.started||!loadResume())saveResume(n);friend52=null;shutdown(n);if(f77||f77Wait)oldStop(false);roomError74=msg;friendMenu52();toast(msg);}
function rejoinButton(){if(active())return;const x=loadResume();if(!x)return;const card=$('panel')?.querySelector('.card');if(!card||$('a48-resume'))return;const b=document.createElement('button');b.id='a48-resume';b.type='button';b.className='primary';b.textContent=(x.role==='host'?'Restore room ':'Rejoin room ')+x.code;b.onclick=()=>{resumeIntent=x;roomStart74(x.role)};card.prepend(b);}
function resumeGame(n,g){f77={mode:'online',side:0,g,selected:-1};f77Wait=false;n.started=true;n.stage74='connected';
 if(g.phase==='battle'){if(g.champion!==null){g.phase='over';g.rematch=Array(g.humans).fill(false);}else f89Round(g);}
 f77Send();f77Render();}

function rulesNow(){return f115HostRules()||f115Rules(window.FormationsArena110.settings({...f77Settings,arena:4,flipEnabled:false,architects06:true,fusionEnabled1020:true},window.FormationsArena110.readMode(),true));}
function transport(n,c){const l={c,open:false,hello:false,queue:[],timer:0,seq:0,incoming:null,ack:0,name:'Friend',seat:null};
 l.stop=()=>{clearTimeout(l.timer);clearTimeout(l.handshake);l.queue.length=0;l.incoming=null;};
 l.handshake=setTimeout(()=>{if(!l.hello)try{c.close()}catch{}},20000);
 l.send=m=>{if(!l.open)return false;let raw;try{raw=JSON.stringify(m)}catch{return false}if(raw.length>1000000)return false;const seq=++l.seq,total=Math.ceil(raw.length/8000);if(l.queue.length+total>2000){try{c.close()}catch{};return false;}for(let i=0;i<total;i++)l.queue.push(JSON.stringify({wire,seq,i,total,part:raw.slice(i*8000,(i+1)*8000)}));pump();return true;};
 function pump(){clearTimeout(l.timer);l.timer=0;if(active()!==n||!l.open)return;try{let i=0;while(l.queue.length&&i++<24&&(c.dataChannel?.bufferedAmount||0)<65536&&(c.bufferSize||0)<32){c.send(l.queue.shift());}if(l.queue.length)l.timer=setTimeout(pump,25);}catch{try{c.close()}catch{};}}
 c.on('data',raw=>{if(active()!==n||!l.open||typeof raw!=='string'||raw.length>50000)return;let p;try{p=JSON.parse(raw)}catch{return}if(p?.wire!==wire||!Number.isSafeInteger(p.seq)||p.seq<1||!Number.isInteger(p.total)||p.total<1||p.total>125||!Number.isInteger(p.i)||p.i<0||p.i>=p.total||typeof p.part!=='string'||p.part.length>8000)return;
 if(p.i===0)l.incoming={seq:p.seq,total:p.total,parts:[]};const a=l.incoming;if(!a||a.seq!==p.seq||a.total!==p.total||a.parts.length!==p.i)return;a.parts.push(p.part);if(a.parts.length!==a.total)return;l.incoming=null;let m;try{m=JSON.parse(a.parts.join(''))}catch{return}try{receive(n,l,m)}catch(err){console.error('Arena room message',err);}});
 c.on('open',()=>{if(active()!==n)return;l.open=true;if(n.role==='guest'){l.send({type:'hello',name:arenaName(),token:n.token});n.status='Joining Arena room…';}else n.status='Waiting for players…';});
 const dropped=()=>{if(!l.open&&!n.links.has(c.peer))return;l.open=false;l.stop();if(n.links.get(c.peer)===l)n.links.delete(c.peer);if(active()!==n||n.closing)return;if(n.role==='guest'){returnToMenu(n,'Disconnected. Rejoin to restore your seat.');return;}if(n.started&&l.hello){toast(l.name+' disconnected · waiting for them to rejoin.');f77Send();return;}update(n);};
 c.on('close',dropped);c.on('error',dropped);return l;
}
function shutdown(n){n.closing=true;clearTimeout(n.timer74);for(const l of n.links.values()){l.stop();try{l.c.close()}catch{}}n.links.clear();try{n.peer74?.destroy()}catch{}}
function abort(n,msg,show=true){if(active()!==n)return;clearResume();friend52=null;shutdown(n);if(f77||f77Wait)oldStop(false);roomError74='';if(show){f77Title();toast(msg);}}
function update(n){if(active()!==n||n.started)return;if(n.role==='host'){const roster=names(n);if(n.rules.arena<roster.length)n.rules={...n.rules,arena:roster.length<=3?3:4};n.roster=roster;for(const l of peers(n))l.send({type:'lobby',roster,rules:n.rules});}saveResume(n);if(screen==='Friend World')roomMenu(n);}
function roomMenu(n){if(active()!==n||n.started)return;const host=n.role==='host',roster=n.roster||[arenaName()],ready=host?n.stage74==='waiting':!!n.rules,cap=n.rules?.arena??4;
 modal('Friend World',`<div class="card" style="max-width:540px;margin:auto"><h2>Multiplayer Arena</h2><p>${host?'Invite up to three friends. Empty Arena seats are CPU opponents.':'Wait for the host to start the Arena.'}</p>${host?`<label>Room code <input id="roomCode74" readonly value="${esc(n.code74)}" style="font:bold 24px monospace;text-align:center;letter-spacing:4px"></label><div class="row"><button id="roomShare74">Share code</button><button id="roomCopy74">Copy code</button></div>`:`<p>Room ${esc(n.code74)}</p>`}<p role="status">${ready?`${roster.length}/4 human players connected` :esc(n.status)}</p><div>${roster.map((x,i)=>`<p>${i===0?'Host':'Player '+(i+1)} · ${esc(x)}</p>`).join('')}</div>${host&&ready?`<label>Arena seats <select id="a48-size">${[2,3,4,8].filter(x=>x>=roster.length).map(x=>`<option value="${x}" ${x===cap?'selected':''}>${x}</option>`).join('')}</select></label>`:''}${n.rules?`<p>${esc(f115RuleSummary(n.rules))}</p><p>${Math.max(0,cap-roster.length)} CPU opponent${cap-roster.length===1?'':'s'}</p>`:''}${host?`<button class="primary" id="a48-start" ${ready?'':'disabled'}>Start Arena</button>`:''}<button id="a48-leave">Leave room</button></div>`);
 if(host){$('roomShare74').onclick=()=>roomShare74(true);$('roomCopy74').onclick=()=>roomShare74(false);if($('a48-size'))$('a48-size').onchange=e=>{n.rules={...n.rules,arena:+e.target.value};update(n)};$('a48-start').onclick=()=>{if(ready&&!n.started)start(n,n.rules)};}
 $('a48-leave').onclick=()=>abort(n,'Left room.');$('closeModal').onclick=()=>abort(n,'Left room.');window.FormationsMultiplayerPresentation?.decorate();const top=$('panel')?.querySelector('.top');if(top&&!$('formations-mp-back')){const back=document.createElement('button');back.id='formations-mp-back';back.type='button';back.textContent='‹ Back';back.style.cssText='display:inline-block!important;min-width:80px;min-height:42px;flex:none;';back.onclick=()=>abort(n,'Left room.');top.prepend(back);}
}
function start(n,rules){if(active()!==n||n.role!=='host')return;const ls=peers(n),roster=n.started?n.roster:names(n),cfg=f115Rules({...rules,arena:Math.max(rules.arena,roster.length)});if(!cfg)return toast('Invalid Arena settings.');
 if(!n.started){n.seats={};ls.forEach((l,i)=>{l.seat=i+1;n.seats[l.token]={seat:l.seat,name:l.name};});}
 n.started=true;n.stage74='connected';n.rules=cfg;n.roster=roster;for(const l of n.links.values())if(!l.hello)try{l.c.close()}catch{};const g=f89New({...cfg,autoPractice105:false},roster.length);g.humanNames=roster;g.rematch=Array(roster.length).fill(false);clearTimeout(f77Timer);f77Wait=false;f77={mode:'online',side:0,g,selected:-1};f77Send();f77Render();}

function sendFrames(n,l,g){const replay=f89Replay(g,l.seat);if(!replay?.frames?.length)return;const fs=replay.frames;for(let i=0;i<fs.length;){let end=Math.min(fs.length,i+4),m={type:'frames',id:g.id,round:g.round,start:i,final:end===fs.length,frames:fs.slice(i,end)};while(end>i+1&&JSON.stringify(m).length>950000){end--;m.frames=fs.slice(i,end);m.final=end===fs.length;}l.send(m);i=end;}}
function receive(n,l,m){if(!m||typeof m.type!=='string')return;
 if(n.role==='host'){
  if(m.type==='hello'&&!l.hello){
   if(typeof m.token!=='string'||!/^[0-9a-f]{48}$/.test(m.token)){try{l.c?.close()}catch{};return;}
   if(n.started){const seat=n.seats?.[m.token];if(!seat||!Number.isInteger(seat.seat)||seat.seat<1||seat.seat>=f77?.g?.humans){try{l.c?.close()}catch{};return;}for(const old of peers(n).filter(x=>x!==l&&x.seat===seat.seat)){old.hello=false;try{old.c.close()}catch{}}l.seat=seat.seat;l.name=seat.name;l.token=m.token;l.hello=true;clearTimeout(l.handshake);l.send({type:'resume',seat:l.seat});f77Send();if(f77.g.phase==='battle')sendFrames(n,l,f77.g);toast(l.name+' rejoined.');return;}
   for(const old of peers(n).filter(x=>x!==l&&x.token===m.token)){old.hello=false;try{old.c.close()}catch{}}if(peers(n).length>=3){try{l.c?.close()}catch{};return;}
   l.hello=true;l.token=m.token;l.name=validName(m.name);clearTimeout(l.handshake);update(n);return;}
  if(!n.started||!l.hello||!Number.isInteger(l.seat)||!f77?.g)return;const d=f77,g=d.g,s=l.seat;
  if(m.type==='f77action'){
   if(m.act==='replaydone'){if(g.id===m.id&&g.round===m.round&&g.phase==='battle')f112ReplayDone(d,s);return;}
   if(!Number.isSafeInteger(m.req1111)||m.req1111<1)return;if(m.req1111<=l.ack){f77Send();return;}l.ack=m.req1111;
   if(g.id!==m.match1111||g.round!==m.round||g.phase!==m.phase1111||typeof m.act!=='string'){f77Send();return;}
   try{f77Handle(s,m)}catch(err){console.warn('Invalid remote Arena action',err);f77Send();}return;
  }
  if(m.type==='f77replayrequest'&&g.phase==='battle'&&m.id===g.id&&m.round===g.round){sendFrames(n,l,g);return;}
  if(m.type==='f77cancel'){for(const peer of peers(n))peer.send({type:'f77cancel'});abort(n,'A player left. Arena ended.');}return;
 }
 if(m.type==='resume'&&!n.started&&Number.isInteger(m.seat)&&m.seat>=1&&m.seat<=3){l.hello=true;clearTimeout(l.handshake);clearTimeout(n.timer74);n.stage74='connected';return;}
 if(m.type==='lobby'&&!n.started){const r=f115Rules(m.rules);if(!r||!Array.isArray(m.roster)||m.roster.length<1||m.roster.length>4)return;l.hello=true;clearTimeout(l.handshake);clearTimeout(n.timer74);n.rules=r;n.roster=m.roster.map(validName);n.stage74='connected';saveResume(n);roomMenu(n);return;}
 if(m.type==='state'){
  const v=m.view,s=m.seat;if(!l.hello||!Number.isInteger(s)||s<1||s>3||!v?.me||!Array.isArray(v.me.board)||!Array.isArray(v.me.shop)||!Array.isArray(v.standings)||!v.other||!['recruit','battle','over'].includes(v.phase)||!f115Rules(v.settings)||v.standings.length!==v.settings.arena||typeof v.id!=='string'||!Number.isInteger(v.round))return;
  const old=f77,prior=old?.view,changed=!prior||prior.id!==v.id||prior.round!==v.round||prior.phase!==v.phase;
  if(old?.f1111Pending&&(changed||Number.isSafeInteger(m.ack1111)&&m.ack1111>=old.f1111Pending.packet.req1111))f1111ClearPending(old);
  if(changed&&old){clearTimeout(old.f1111ReplayTimer);old.f1111ReplayTimer=0;old.f1111ReplayPlayed=false;old.f1111ReplayTries=0;old.frames=null;}
  if(!old||prior?.id!==v.id)f77={mode:'online',side:s,selected:-1};n.started=true;n.stage74='connected';clearTimeout(n.timer74);f77Wait=false;f77.view=v;f77.side=s;saveResume(n);
  if(changed||v.phase!=='battle')f77Render();if(v.phase==='battle'&&!f77.f1111ReplayPlayed&&!f77.f1111ReplayTimer)f1111ReplayWatch(f77);return;
 }
 if(m.type==='frames'&&n.started&&f77?.view?.id===m.id&&f77.view.round===m.round&&f77.view.phase==='battle'&&Array.isArray(m.frames)){const d=f77;if(d.f1111ReplayPlayed||!Number.isInteger(m.start)||m.start<0||m.frames.length<1||m.frames.length>4)return;if(m.start===0)d.frames=[];if(!d.frames||m.start!==d.frames.length){f1111ReplayWatch(d);return;}d.frames.push(...m.frames);if(m.final){const frames=d.frames;d.frames=null;d.f1111ReplayPlayed=true;clearTimeout(d.f1111ReplayTimer);d.f1111ReplayTimer=0;f77Animate(frames,d.view.settings.speed);}return;}
 if(m.type==='f77cancel')abort(n,'Host ended the Arena.');
}
roomStart74=async function(role){if(friend52)return;const typedName=$('cabinetName65')?.value?.trim();if(typedName&&typedName!=='Pilgrim'&&typedName!==profile21().name){profile21().name=typedName.slice(0,20);save();}roomError74='';const saved=loadResume(),typed=roomCode74($('roomInput74')?.value||roomInput74),resume=resumeIntent||(role==='guest'&&saved?.role==='guest'&&saved.code===typed?saved:null);resumeIntent=null;const code=resume?.code||(role==='guest'?roomCode74($('roomInput74')?.value||roomInput74):roomRandom74());if(!code){roomError74='Enter the six-character room code.';return oldMenu();}const rules=role==='host'?(resume?.rules||intentRules||rulesNow()):null;intentRules=null;if(role==='host'&&!rules)return toast('Invalid Arena settings.');const n=friend52={arena48:true,role,code74:code,token:resume?.token||token(),seats:resume?.seats||{},stage74:'loading',status:'Contacting room service…',links:new Map(),rules,roster:resume?.roster||(role==='host'?[arenaName()]:null),started:false,ready:false,remoteReady:false,match:false};n.dc={get readyState(){return role==='host'?n.stage74==='waiting'||n.started?'open':'connecting':peers(n).length?'open':'connecting'},get bufferedAmount(){return 0},send(){}};n.pc={close:()=>shutdown(n)};roomMenu(n);n.timer74=setTimeout(()=>returnToMenu(n,'Room connection timed out. Try rejoining.'),45000);
 try{const Peer=await roomLoadPeer74();if(active()!==n)return;const options={host:'0.peerjs.com',port:443,path:'/',secure:true,key:'peerjs',config:{iceServers:roomIce74(),iceTransportPolicy:'all',sdpSemantics:'unified-plan'},debug:0};let retries=0;
 const open=()=>{const p=role==='host'?new Peer(roomId(n.code74),options):new Peer(options);n.peer74=p;p.on('open',()=>{if(active()!==n||n.peer74!==p)return;if(role==='host'){clearTimeout(n.timer74);n.stage74='waiting';if(resume?.game)resumeGame(n,resume.game);else update(n);}else{const c=p.connect(roomId(n.code74),{label:wire,serialization:'json',reliable:true,metadata:{wire}});if(!c)return abort(n,'Could not connect.');n.links.set(c.peer,transport(n,c));}});
 p.on('connection',c=>{if(active()!==n||n.peer74!==p||role!=='host'||n.links.size>=6||n.links.has(c.peer)||c.label!==wire||c.metadata?.wire!==wire){c.close();return;}n.links.set(c.peer,transport(n,c));});
 p.on('error',e=>{if(active()!==n||n.peer74!==p)return;if(role==='host'&&e.type==='unavailable-id'&&retries++<4){n.peer74=null;p.destroy();if(!resume)n.code74=roomRandom74();setTimeout(()=>{if(active()===n)open()},resume?3000:0);return;}if(n.started&&e.type==='network'){try{if(p.disconnected&&!p.destroyed)p.reconnect()}catch{};return;}if(n.started)return returnToMenu(n,'Room service disconnected. Rejoin to restore your game.');if(resume)return returnToMenu(n,e.type==='peer-unavailable'?'Room not available yet. Try rejoining when the host is online.':'Room service unavailable. Try rejoining.');abort(n,e.type==='peer-unavailable'?'Room not found, full, or already started.':'Room service error: '+String(e.type||'unavailable'));});};open();
 }catch(e){if(resume)returnToMenu(n,String(e.message||e));else abort(n,String(e.message||e));}
};
friendMenu52=function(){const n=active();if(n&&!n.started)return roomMenu(n);const r=oldMenu.apply(this,arguments);rejoinButton();const input=$('cabinetName65');if(input&&input.value==='Pilgrim')input.value='Player';const details=input?.closest('details');if(details)details.open=true;const saveName=$('cabinetSaveName65');if(saveName&&input)saveName.onclick=()=>{profile21().name=input.value.trim().slice(0,20)||'Player';save();friendMenu52();};return r;};
p285Ready=function(){if(friend52&&!active())return oldReady.apply(this,arguments);if(active())return roomMenu(active());intentRules=rulesNow();return friendMenu52();};
friendSend52=function(m){const n=active();if(!n)return oldSend.apply(this,arguments);if(n.role==='guest'){const l=peers(n)[0];return l?.send(m)||false;}return false;};
f77Send=function(){const n=active();if(!n)return oldState.apply(this,arguments);if(n.role!=='host'||!n.started||!f77?.g)return true;const g=f77.g;saveResume(n);for(const l of peers(n))if(l.seat!=null)l.send({type:'state',seat:l.seat,view:f77View(g,l.seat),ack1111:l.ack});return true;};
f77Start=function(mode,s){const n=active();if(n&&mode==='online'&&n.role==='host')return start(n,s);return oldGame.apply(this,arguments);};
f77Resolve=function(){const n=active();if(!n)return oldResolve.apply(this,arguments);if(n.role!=='host'||!f77?.g)return;const d=f77,g=d.g;f89ResolveCore(g);d.replayDone=Array(g.humans).fill(false);f77Send();f77Render();let longest=0;for(const l of peers(n)){const r=f89Replay(g,l.seat);if(r?.frames){longest=Math.max(longest,r.frames.length);sendFrames(n,l,g);}}const round=g.round;f77Timer=setTimeout(()=>{if(f77===d&&g.phase==='battle'&&g.round===round){for(let s=1;s<g.humans;s++)f112ReplayDone(d,s);}},Math.max(60000,longest*200+15000));const r=f89Replay(g,0);if(r?.frames?.length)f77Animate(r.frames,g.settings.speed);else f112ReplayDone(d,0);};
f77Stop=function(notify=true){const n=active();if(n?.started){if(notify){for(const l of peers(n))l.send({type:'f77cancel'});}abort(n,'Arena ended.',false);return;}return oldStop.apply(this,arguments);};
friendDisconnect52=function(msg){const n=active();if(n){for(const l of peers(n))l.send({type:'f77cancel'});return abort(n,msg||'Disconnected.');}return oldDisconnect.apply(this,arguments);};
// An active room must use the Arena lobby, not the old two-player speed-match menu.
window.FormationsArenaRoom48=Object.freeze({active,roomId,receive,transport,start,update,shutdown,loadResume,saveResume,resumeGame});
})();
