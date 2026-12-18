
(()=>{
 const shell=document.querySelector('body>main');if(shell){shell.inert=true;shell.setAttribute('aria-hidden','true');}
 const oldClose=close;close=function(){oldClose();f77Title();};
 fastArcade36=function(){f77Title();};
 const oldFriend=friendMenu52;friendMenu52=function(){if(!friendOpen52()){oldFriend();const title=document.querySelector('#panel>.top h2');if(title)title.textContent='Multiplayer';return;}modal('Friend World',`<div class="card"><h3>Connected</h3><p>Both players can choose Arena or Speed Formations.</p><button id="standalone-room-back" class="primary">Main menu</button><button id="standalone-room-leave">Disconnect</button></div>`);document.querySelector('#panel>.top h2').textContent='Multiplayer';click('standalone-room-back',f77Title);click('standalone-room-leave',()=>{friendDisconnect52();f77Title();});};
 const oldTitle=f77Title;f77Title=function(){oldTitle();const home=document.querySelector('.r315-home');if(home&&!home.querySelector('#standalone-room')){const b=document.createElement('button');b.id='standalone-room';b.className='r315-link';b.textContent=friendOpen52()?'Multiplayer · connected':'Multiplayer';b.onclick=friendMenu52;home.insertBefore(b,home.lastElementChild);} };
 cabinetTheme137=function(){if(screen==='Speed Formations')return music313Prefs.arena;if(screen==='Formations'){const j=document.querySelector('#panel .j294');if(j&&!$('overlay').hidden&&!j.classList.contains('j294-match'))return journeyMusic311.worlds[Number(j.dataset.musicWorld)]||journeyMusic311.default;const session=f77,id=(session?.g?.settings||session?.view?.settings)?.journey;if(id){const journey=window.p294Journey,e=journey?.encounters?.find(x=>x.id===id)||journey?.endSpecs?.find(x=>x.id===id);if(e)return journeyMusic311.worlds[e.area]||journeyMusic311.default;}return session||f77Wait?music313Prefs.arena:music313Prefs.menu;}return music313Prefs.menu;};
 if(!/^#rooted-(invite|reply)=/i.test(location.hash))f77Title();
})();
