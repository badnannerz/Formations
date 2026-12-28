/* Opt-in private friend list. Identity is local to this browser, not a paid login. */
(()=>{
'use strict';
const KEY='formations:friends:v1',api='/api/friends/',ready=location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname);
let identity=null,state=null,busy=false,last='',sentAt=0,error='',friendsOpen=false,returnToRoom=false;
try{identity=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
const $id=id=>document.getElementById(id),newToken=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(identity))}catch{}};
const cleanName=()=>{const s=profile21().name.trim();return s&&s!=='Pilgrim'?s:'Player'};
const visible=()=>screen==='Friends'&&!!$id('friends-panel');
function activity(){
 const room=window.FormationsArenaRoom48?.active(),g=f77&&(f77.g||f77.view),s=g?.settings||room?.rules||{};
 let activity='Idle',kind='',size=0,watch='',solo='';if(document.querySelector('#k12-shell[data-dev="1"]'))return {activity,kind,size,watch,solo,name:cleanName()};
 if(window.FormationsSoloWatch?.watching())activity=window.FormationsSoloWatch.watching()==='Expeditions'?'Watching Expeditions':'Watching Arena';
 else if(window.FormationsExpeditions?.active()||document.querySelector('#k12-shell[data-mode=expedition]'))activity='Expeditions';
 else if(document.querySelector('#k12-shell[data-mode=kingdoms]'))activity='Kingdoms';
 else if(room?.role==='spectator')activity='Watching Arena';
 else if(s.journey||s.campaign)activity='Journey';
 else if(s.modeTraining114)activity='Training';
 else if(room||g){activity=g?.phase==='recruit'?'Arena recruiting':g?.phase==='battle'?'Arena battle':g?.phase==='over'?'Arena results':'Arena lobby';kind=s.arenaMode110||'classic';size=s.shapes||0;if(room?.allowSpectators&&room.code74)watch=room.code74;}
 else if(screen==='Journey')activity='Journey';
 if(!watch&&identity?.sharing&&identity.soloWatch)solo=window.FormationsSoloWatch?.token()||'';return {activity,kind,size,watch,solo,name:cleanName()};
}
async function call(action,body={}){const headers={'Content-Type':'application/json'};if(identity?.token)headers.Authorization='Bearer '+identity.token;
 const r=await fetch(api+action,{method:'POST',headers,body:JSON.stringify(body),cache:'no-store'});let out;try{out=await r.json()}catch{throw Error('Friend service not available in this build. Use the online Cloudflare game.')}
 if(!r.ok)throw Error(out.error||'Friend service unavailable');return out;
}
function row(p,kind){const label=p.online?(p.activity+(p.kind?' · '+p.kind[0].toUpperCase()+p.kind.slice(1):'')+(p.size?' · '+p.size+'s':'')):'Offline';return '<div class="friends-row"><span class="friends-avatar" aria-hidden="true">'+esc((p.name||'P').trim().slice(0,1).toUpperCase())+'</span><div class="friends-person"><b>'+esc(p.name)+'</b><small>'+(kind==='friends'?'<i class="friends-presence-dot '+(p.online?'on':'off')+'" aria-hidden="true"></i>':'')+esc(kind==='friends'?label:kind==='incoming'?'Wants to be friends':'Request sent')+'</small></div><div class="friends-buttons">'+(kind==='friends'&&p.online&&p.watch?'<button class="primary" data-friend-action="spectate" data-room="'+esc(p.watch)+'">Spectate</button>':kind==='friends'&&p.online&&p.solo?'<button class="primary" data-friend-action="spectateSolo" data-solo="'+esc(p.solo)+'">Spectate</button>':'')+(kind==='incoming'?'<button data-friend-action="accept" data-code="'+esc(p.code)+'">Accept</button>':'')+'<button data-friend-action="remove" data-code="'+esc(p.code)+'" aria-label="'+(kind==='incoming'?'Decline':kind==='outgoing'?'Cancel request':'Remove friend')+'">×</button></div></div>';}
function paint(){if(!visible())return;const el=$id('friends-body'),s=state||{friends:[],incoming:[],outgoing:[]};if(!el)return;
 const input=$id('friend-code-input')?.value||'',nameInput=$id('friend-name-input')?.value||cleanName();
 const signature=JSON.stringify([state,identity?.sharing,identity?.soloWatch,!!identity?.token,error]);if(el.dataset.paintStamp===signature)return;const active=document.activeElement,focusId=el.contains(active)?active.id:'',focusAction=el.contains(active)?active.dataset?.friendAction:null,focusCode=active?.dataset?.code,selection=active?.tagName==='INPUT'&&active.type!=='checkbox'?[active.selectionStart,active.selectionEnd]:null;el.dataset.paintStamp=signature;
 el.innerHTML=(!identity?.token?'<section class="friends-card friends-register"><h2>Make your connection</h2><p>Choose a player name and create a private friend code. Only accepted friends can see your online activity. Your game saves remain on this device.</p><label>Player name <input id="friend-name-input" maxlength="20" value="'+esc(nameInput)+'"></label><button class="primary" id="friend-register">Create friend code</button></section>':!s.me?'<section class="friends-card"><p>Connecting to the friend service…</p><button id="friend-refresh">Retry</button></section>':'<section class="friends-card friends-your-code"><div class="friends-code"><div><small>Your friend code</small><strong id="friend-own-code">'+esc(s.me.code)+'</strong></div><button id="friend-copy">Copy</button></div><div class="row friends-add"><input id="friend-code-input" maxlength="14" value="'+esc(input)+'" placeholder="Friend code" aria-label="Friend code" autocomplete="off"><button class="primary" id="friend-add">Add friend</button></div></section><section class="friends-card friends-list"><header><h3>Friends ('+s.friends.length+')</h3><button id="friend-refresh">Refresh</button></header>'+(s.friends.map(p=>row(p,'friends')).join('')||'<p class="friends-empty">No friends yet. Share your code to get started.</p>')+(s.incoming.length?'<h3>Requests</h3>'+s.incoming.map(p=>row(p,'incoming')).join(''):'')+(s.outgoing.length?'<h3>Sent requests</h3>'+s.outgoing.map(p=>row(p,'outgoing')).join(''):'')+'</section><section class="friends-card friends-privacy"><h3>Privacy &amp; sharing</h3><label><input type="checkbox" id="friend-sharing" '+(identity.sharing?'checked':'')+'> <span>Share my online activity with accepted friends</span></label><label><input type="checkbox" id="friend-solo-watch" '+(identity.soloWatch?'checked':'')+'> <span>Let accepted friends watch solo Arena and Expeditions</span></label><small>Only accepted friends can see your mode. Solo viewing shares only the visible game screen.</small><button id="friend-delete">Delete friend profile</button><small>Your code belongs to this browser. Clearing its data removes your sign-in key.</small></section>')+'<p role="status" id="friends-status">'+esc(error)+'</p>';
 const restore=focusId?$id(focusId):focusAction&&focusCode?el.querySelector('[data-friend-action="'+CSS.escape(focusAction)+'"][data-code="'+CSS.escape(focusCode)+'"]'):null;if(restore){restore.focus({preventScroll:true});if(selection&&restore.tagName==='INPUT')try{restore.setSelectionRange(...selection)}catch{}}

 if($id('friend-register'))$id('friend-register').onclick=async()=>{if(busy)return;const n=$id('friend-name-input').value.trim().slice(0,20)||'Player';profile21().name=n;window.save?.();identity={token:newToken(),sharing:true,soloWatch:false};save();await request('register',{token:identity.token,name:n});await pulse(true);};
 if($id('friend-refresh'))$id('friend-refresh').onclick=()=>pulse(true);
 if($id('friend-add'))$id('friend-add').onclick=()=>request('request',{code:$id('friend-code-input').value});
 if($id('friend-copy'))$id('friend-copy').onclick=async()=>{try{await navigator.clipboard.writeText(s.me.code);error='Friend code copied.';}catch{error='Copy this code: '+s.me.code;}paint();};
 if($id('friend-delete'))$id('friend-delete').onclick=async()=>{if(!confirm('Delete this friend profile and all its friend connections? Your game saves will stay.'))return;try{await call('delete');window.FormationsSoloWatch?.stopHost();identity=null;state=null;localStorage.removeItem(KEY);error='Friend profile deleted.';paint();}catch(e){error=e.message;paint();}};
 if($id('friend-sharing'))$id('friend-sharing').onchange=async e=>{identity.sharing=e.target.checked;save();if(identity.sharing)await pulse(true);else{window.FormationsSoloWatch?.stopHost();await request('disconnect');}};
 if($id('friend-solo-watch'))$id('friend-solo-watch').onchange=e=>{identity.soloWatch=e.target.checked;save();if(!identity.soloWatch)window.FormationsSoloWatch?.stopHost();pulse(true);};
 for(const b of el.querySelectorAll('[data-friend-action]'))b.onclick=()=>{if(b.dataset.friendAction==='spectateSolo'){friendsOpen=false;window.FormationsSoloWatch?.watch(b.dataset.solo);}else if(b.dataset.friendAction==='spectate'){const code=b.dataset.room;friendsOpen=false;roomInput74=code;friendMenu52();const input=$id('roomInput74');if(input)input.value=code;roomStart74('spectator');}else request(b.dataset.friendAction,{code:b.dataset.code});};
}
async function request(a,b){if(busy)return;busy=true;error='';try{const previous=state?.friends?.map(x=>x.code)||[];state=await call(a,b);if(previous.some(code=>!state.friends?.some(x=>x.code===code)))window.FormationsSoloWatch?.stopHost();if(a==='request')error='Request sent. Your friend can accept it.';}catch(e){error=e.message;}finally{busy=false;paint();}}
async function pulse(force=false){if(!identity?.token||busy||!ready)return;if(!state?.me){await request('register',{token:identity.token,name:cleanName()});if(!state?.me)return;}
 window.FormationsSoloWatch?.sync(!!identity.sharing&&!!identity.soloWatch);const p=activity(),sig=JSON.stringify(p);if(identity.sharing&&document.visibilityState==='visible'&&(force||sig!==last||Date.now()-sentAt>=45000)){last=sig;sentAt=Date.now();await request('presence',p);}else if(visible()&&(force||Date.now()-sentAt>=45000)){sentAt=Date.now();await request('friends');}}
function show(){if(f77||window.FormationsArenaRoom48?.active())return;returnToRoom=screen==='Friend World';friendsOpen=true;modal('Friends','<section class="friends-page" id="friends-panel"><div class="friends-art" aria-hidden="true">'+(window.p294Journey?.titleArt?.()||'')+'</div><div class="friends-content"><header class="friends-hero"><small>FORMATIONS · PLAY TOGETHER</small><h1>Friends</h1><p>Find your fellow formations. Play or watch together.</p></header><div id="friends-body"></div></div></section>');const back=()=>{friendsOpen=false;if(returnToRoom)friendMenu52();else f77Title();};const top=document.querySelector('#panel>.top');if(top){const b=document.createElement('button');b.type='button';b.id='friends-back';b.textContent='‹ Back';b.onclick=back;top.prepend(b);if($id('closeModal'))$id('closeModal').onclick=back;}if(!ready){$id('friends-body').textContent='Friends and online activity require the Cloudflare web game.';return;}paint();pulse(true);}
const st=document.createElement('style');st.textContent=`
#panel:has(#friends-panel){background:#10251d!important;overflow:auto}
#panel:has(#friends-panel)>.top{position:sticky;top:0;z-index:3;background:#132d23!important;border-bottom:1px solid #77927b55}
#panel:has(#friends-panel)>.top>#closeModal{display:none!important}
#panel:has(#friends-panel)>.top>#friends-back{min-height:42px;min-width:74px;color:#e5f1d5;background:#203d2d;border:1px solid #76917a;border-radius:6px}
#friends-panel{position:relative;isolation:isolate;min-height:calc(100dvh - 78px);padding:12px 12px 24px;box-sizing:border-box;display:flex;justify-content:center;color:#e6eed5;overflow:hidden}
#friends-panel .friends-art{position:fixed;inset:0;z-index:-1;opacity:.28;pointer-events:none;background:linear-gradient(180deg,#0d251c,#112c22)}
#friends-panel .friends-art svg{width:100%;height:100%;object-fit:cover}
#friends-panel .friends-content{position:relative;width:min(100%,560px);margin:0 auto;box-sizing:border-box}
#friends-panel .friends-hero{display:block!important;margin:2px 0 14px;text-align:left}
#friends-panel .friends-hero small{color:#c3d6b8;letter-spacing:.14em;font-size:10px;font-weight:700}
#friends-panel .friends-hero h1{margin:4px 0;color:#f5f4dc;font-size:clamp(28px,8vw,46px);letter-spacing:.05em;line-height:1.1}
#friends-panel .friends-hero p{margin:7px 0;color:#bacbb7;font-size:13px;line-height:1.4}
#friends-panel #friends-body{display:grid;gap:11px}
#friends-panel .friends-card{background:linear-gradient(145deg,#213c30ed,#152e25f5);border:1px solid #718e72;border-radius:11px;padding:13px;display:grid;gap:10px;box-shadow:0 3px 18px #07170c4a;min-width:0}
#friends-panel .friends-card h2,#friends-panel .friends-card h3{color:#f0e5b6;margin:0;font-size:16px;letter-spacing:.015em}
#friends-panel .friends-card p{margin:0;color:#c4d5c0;line-height:1.45;font-size:13px}
#friends-panel .friends-card small{font-size:11px;color:#b5cbb6;line-height:1.4}
#friends-panel .friends-card header{display:flex;justify-content:space-between;align-items:center;gap:8px}
#friends-panel .friends-row{display:flex;align-items:center;gap:8px;border-bottom:1px solid #78927438;padding:5px 0 9px;min-width:0}
#friends-panel .friends-row:last-child{border-bottom:none;padding-bottom:2px}
#friends-panel .friends-avatar{width:34px;height:34px;flex:0 0 34px;display:grid;place-items:center;border:1px solid #b6ca8a;border-radius:50%;background:#395046;color:#f9efc2;font-weight:700;font-size:15px}
#friends-panel .friends-person{flex:1;min-width:0;overflow-wrap:anywhere}
#friends-panel .friends-person b{display:block;font-size:14px}
#friends-panel .friends-person small{display:block;line-height:1.25;margin-top:3px}
#friends-panel .friends-presence-dot{width:7px;height:7px;border-radius:50%;display:inline-block;margin-right:5px;background:#9a9e91;vertical-align:1px}
#friends-panel .friends-presence-dot.on{background:#9cd88f}
#friends-panel .friends-code{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #718e7255;padding-bottom:10px}
#friends-panel .friends-code small{display:block;margin-bottom:4px}
#friends-panel .friends-code strong{font:700 clamp(19px,6vw,26px) monospace;letter-spacing:2px;color:#f2e5ae}
#friends-panel .friends-buttons{display:flex;gap:5px;flex-shrink:0;align-items:center}
#friends-panel .friends-add{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px;align-items:center}
#friends-panel input[type=text],#friend-code-input,#friend-name-input{width:100%;min-width:0;box-sizing:border-box;background:#132b22;border:1px solid #789279;color:#f7efd0;border-radius:6px;padding:9px}
#friends-panel button{min-height:36px;border-radius:7px;padding:7px 10px;background:#31503b;color:#f1f6d8;border:1px solid #759771;font-size:12px;white-space:nowrap}
#friends-panel button.primary{background:#466745;color:#fff9d8;border:1px solid #a5bf83;font-weight:700}
#friends-panel button:focus-visible,#friends-panel input:focus-visible{outline:2px solid #f3dda1;outline-offset:2px}
#friends-panel .friends-buttons button:last-child:not(.primary){min-width:32px;padding:6px}
#friends-panel .friends-privacy label{display:flex;align-items:center;gap:8px;font-size:13px;line-height:1.3}
#friends-panel .friends-privacy input[type=checkbox]{flex:none;min-width:19px;min-height:19px;accent-color:#91ae73}
#friends-panel #friend-delete{justify-self:start;color:#d8b6a6;background:transparent;border:1px solid #9b806e99}
#friends-panel #friends-status{min-height:1em;color:#e7d8a2;font-size:12px;line-height:1.3;margin:0}
@media(min-width:800px){#friends-panel{padding-top:20px}#friends-panel .friends-content{width:min(100%,650px)}}
`;document.head.append(st);
function insert(){const b=$id('standalone-room');if(b&&!$id('formations-friends')){const x=document.createElement('button');x.type='button';x.id='formations-friends';x.className='r315-link';x.textContent='Friends';x.onclick=show;const line=document.createElement('div');line.className='mastery-home-arena home-friends-row';b.before(line);line.append(x,b);b.classList.remove('r315-link');b.classList.add('home-multiplayer-icon');b.setAttribute('aria-label',friendOpen52()?'Multiplayer · connected':'Multiplayer');b.title=b.getAttribute('aria-label');b.innerHTML='<svg aria-hidden="true" width="22" height="23" viewBox="0 0 24 24" fill="none" stroke="#142c22" stroke-width=".55" stroke-linejoin="round"><g transform="rotate(-43 12 9)"><rect x="10.4" y="13.7" width="3.2" height="8.6" rx=".4" fill="#c69b73"/><path d="M12 .5L15.6 11.5H8.4Z" fill="#78cbee"/><path d="M6.7 11.5Q12 19 17.3 11.5Q12 14.9 6.7 11.5Z" fill="#f5d36b"/></g><g transform="rotate(43 12 9)"><rect x="10.4" y="13.7" width="3.2" height="8.6" rx=".4" fill="#b8a1e9"/><path d="M12 .5L15.6 11.5H8.4Z" fill="#ef8a80"/><path d="M6.7 11.5Q12 19 17.3 11.5Q12 14.9 6.7 11.5Z" fill="#9be2a5"/></g></svg>';}const host=$id('roomHost74');if(host&&!$id('formations-friends-room')){const x=document.createElement('button');x.id='formations-friends-room';x.textContent='Friends';x.onclick=show;host.after(x);}}
const title=f77Title;f77Title=function(){const r=title.apply(this,arguments);insert();return r;};const menu=friendMenu52;friendMenu52=function(){const r=menu.apply(this,arguments);insert();return r;};
insert();setInterval(()=>{if(identity?.sharing||visible())pulse(false)},5000);
document.addEventListener('visibilitychange',()=>{if(!identity?.token||!identity.sharing||!ready)return;if(document.visibilityState==='visible')pulse(true);else{window.FormationsSoloWatch?.stopHost();request('disconnect');}});
window.FormationsFriends=Object.freeze({show,activity,pulse});
})();
