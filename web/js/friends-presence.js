/* Opt-in private friend list. Identity is local to this browser, not a paid login. */
(()=>{
'use strict';
const KEY='formations:friends:v1',api='/api/friends/',ready=location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname);
let identity=null,state=null,busy=false,last='',sentAt=0,error='',friendsOpen=false;
try{identity=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
const $id=id=>document.getElementById(id),newToken=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(identity))}catch{}};
const cleanName=()=>{const s=profile21().name.trim();return s&&s!=='Pilgrim'?s:'Player'};
const visible=()=>screen==='Friends'&&!!$id('friends-panel');
function activity(){
 const room=window.FormationsArenaRoom48?.active(),g=f77&&(f77.g||f77.view),s=g?.settings||room?.rules||{};
 let activity='Idle',kind='',size=0,watch='';
 if(window.FormationsExpeditions?.active()||document.querySelector('#k12-shell[data-mode=expedition]'))activity='Expeditions';
 else if(document.querySelector('#k12-shell[data-mode=kingdoms]'))activity='Kingdoms';
 else if(room?.role==='spectator')activity='Watching Arena';
 else if(s.journey||s.campaign)activity='Journey';
 else if(s.modeTraining114)activity='Training';
 else if(room||g){activity=g?.phase==='recruit'?'Arena recruiting':g?.phase==='battle'?'Arena battle':g?.phase==='over'?'Arena results':'Arena lobby';kind=s.arenaMode110||'classic';size=s.shapes||0;if(room?.allowSpectators&&room.code74)watch=room.code74;}
 else if(screen==='Journey')activity='Journey';
 return {activity,kind,size,watch,name:cleanName()};
}
async function call(action,body={}){const headers={'Content-Type':'application/json'};if(identity?.token)headers.Authorization='Bearer '+identity.token;
 const r=await fetch(api+action,{method:'POST',headers,body:JSON.stringify(body),cache:'no-store'});let out;try{out=await r.json()}catch{throw Error('Friend service not available in this build. Use the online Cloudflare game.')}
 if(!r.ok)throw Error(out.error||'Friend service unavailable');return out;
}
function row(p,kind){const label=p.online?(p.activity+(p.kind?' · '+p.kind[0].toUpperCase()+p.kind.slice(1):'')+(p.size?' · '+p.size+'s':'')):'Offline';return '<div class="friends-row"><div><b>'+esc(p.name)+'</b><small>'+esc(kind==='friends'?label:kind==='incoming'?'Wants to be friends':'Request sent')+'</small></div><div class="friends-buttons">'+(kind==='friends'&&p.online&&p.watch?'<button class="primary" data-friend-action="spectate" data-room="'+esc(p.watch)+'">Spectate</button>':'')+(kind==='incoming'?'<button data-friend-action="accept" data-code="'+esc(p.code)+'">Accept</button>':'')+'<button data-friend-action="remove" data-code="'+esc(p.code)+'" aria-label="'+(kind==='incoming'?'Decline':kind==='outgoing'?'Cancel request':'Remove friend')+'">×</button></div></div>';}
function paint(){if(!visible())return;const el=$id('friends-body'),s=state||{friends:[],incoming:[],outgoing:[]};if(!el)return;
 const input=$id('friend-code-input')?.value||'',nameInput=$id('friend-name-input')?.value||cleanName();
 el.innerHTML=(!identity?.token?'<p>Choose a player name and create a private friend code. Only accepted friends can see your online activity. Your game saves remain on this device.</p><label>Player name <input id="friend-name-input" maxlength="20" value="'+esc(nameInput)+'"></label><button class="primary" id="friend-register">Create friend code</button>':!s.me?'<p>Connecting to the friend service…</p><button id="friend-refresh">Retry</button>':'<div class="friends-code"><small>Your friend code</small><strong id="friend-own-code">'+esc(s.me.code)+'</strong><button id="friend-copy">Copy</button></div><label><input type="checkbox" id="friend-sharing" '+(identity.sharing?'checked':'')+'> Share my online activity with accepted friends</label><p><small>Your friends can see your game mode; Spectate appears only for watch-enabled rooms.</small></p><div class="row"><input id="friend-code-input" maxlength="14" value="'+esc(input)+'" placeholder="Friend code" aria-label="Friend code" autocomplete="off"><button id="friend-add">Add friend</button></div><h3>Friends ('+s.friends.length+')</h3>'+(s.friends.map(p=>row(p,'friends')).join('')||'<p>No friends yet. Share your code to get started.</p>')+(s.incoming.length?'<h3>Requests</h3>'+s.incoming.map(p=>row(p,'incoming')).join(''):'')+(s.outgoing.length?'<h3>Sent requests</h3>'+s.outgoing.map(p=>row(p,'outgoing')).join(''):'')+'<button id="friend-refresh">Refresh</button><button id="friend-delete">Delete friend profile</button><p><small>Your code belongs to this browser. Clearing its data removes your sign-in key.</small></p>')+'<p role="status" id="friends-status">'+esc(error)+'</p>';
 if($id('friend-register'))$id('friend-register').onclick=async()=>{if(busy)return;const n=$id('friend-name-input').value.trim().slice(0,20)||'Player';profile21().name=n;window.save?.();identity={token:newToken(),sharing:true};save();await request('register',{token:identity.token,name:n});await pulse(true);};
 if($id('friend-refresh'))$id('friend-refresh').onclick=()=>pulse(true);
 if($id('friend-add'))$id('friend-add').onclick=()=>request('request',{code:$id('friend-code-input').value});
 if($id('friend-copy'))$id('friend-copy').onclick=async()=>{try{await navigator.clipboard.writeText(s.me.code);error='Friend code copied.';}catch{error='Copy this code: '+s.me.code;}paint();};
 if($id('friend-delete'))$id('friend-delete').onclick=async()=>{if(!confirm('Delete this friend profile and all its friend connections? Your game saves will stay.'))return;try{await call('delete');identity=null;state=null;localStorage.removeItem(KEY);error='Friend profile deleted.';paint();}catch(e){error=e.message;paint();}};
 if($id('friend-sharing'))$id('friend-sharing').onchange=async e=>{identity.sharing=e.target.checked;save();if(identity.sharing)await pulse(true);else await request('disconnect');};
 for(const b of el.querySelectorAll('[data-friend-action]'))b.onclick=()=>{if(b.dataset.friendAction==='spectate'){const code=b.dataset.room;friendsOpen=false;roomInput74=code;friendMenu52();const input=$id('roomInput74');if(input)input.value=code;roomStart74('spectator');}else request(b.dataset.friendAction,{code:b.dataset.code});};
}
async function request(a,b){if(busy)return;busy=true;error='';try{state=await call(a,b);if(a==='request')error='Request sent. Your friend can accept it.';}catch(e){error=e.message;}finally{busy=false;paint();}}
async function pulse(force=false){if(!identity?.token||busy||!ready)return;if(!state?.me){await request('register',{token:identity.token,name:cleanName()});if(!state?.me)return;}
 const p=activity(),sig=JSON.stringify(p);if(identity.sharing&&document.visibilityState==='visible'&&(force||sig!==last||Date.now()-sentAt>=45000)){last=sig;sentAt=Date.now();await request('presence',p);}else if(visible()&&(force||Date.now()-sentAt>=45000)){sentAt=Date.now();await request('friends');}}
function show(){if(f77||window.FormationsArenaRoom48?.active())return;friendsOpen=true;modal('Friends','<section class="card" id="friends-panel"><h2>Friends</h2><div id="friends-body"></div><button id="friends-back">Back</button></section>');$id('friends-back').onclick=()=>{friendsOpen=false;f77Title();};if(!ready){$id('friends-body').textContent='Friends and online activity require the Cloudflare web game.';return;}paint();pulse(true);}
const st=document.createElement('style');st.textContent='#friends-panel{max-width:520px;margin:auto}#friends-panel .friends-row{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #4a6756;padding:8px 0}#friends-panel .friends-row small,#friends-panel .friends-code small{display:block;opacity:.8}#friends-panel .friends-code{display:grid;gap:5px;text-align:center;border:1px solid #608a70;padding:12px;border-radius:10px;margin:10px 0}#friends-panel .friends-code strong{font:700 25px monospace;letter-spacing:4px}#friends-panel .friends-buttons{display:flex;gap:5px}#friends-panel input[type=text],#friend-code-input,#friend-name-input{width:100%;min-width:0}';document.head.append(st);
function insert(){const b=$id('standalone-room');if(b&&!$id('formations-friends')){const x=document.createElement('button');x.id='formations-friends';x.className='r315-link';x.textContent='Friends';x.onclick=show;b.after(x);}const host=$id('roomHost74');if(host&&!$id('formations-friends-room')){const x=document.createElement('button');x.id='formations-friends-room';x.textContent='Friends';x.onclick=show;host.after(x);}}
const title=f77Title;f77Title=function(){const r=title.apply(this,arguments);insert();return r;};const menu=friendMenu52;friendMenu52=function(){const r=menu.apply(this,arguments);insert();return r;};
insert();setInterval(()=>{if(identity?.sharing||visible())pulse(false)},5000);
document.addEventListener('visibilitychange',()=>{if(!identity?.token||!identity.sharing||!ready)return;if(document.visibilityState==='visible')pulse(true);else request('disconnect');});
window.FormationsFriends=Object.freeze({show,activity,pulse});
})();
