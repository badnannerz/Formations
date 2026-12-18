from pathlib import Path
import hashlib, sys, zipfile
BASE='074aad2a4a4f5011616989009eb667f22aea7adac586460bc9ec9df5866a3631'
DROP={'arcade-cozy-hq-loop.mp3','banana-blitz-theme.mp3','blade-step-theme.mp3'}
source=Path(sys.argv[1]); out=Path(sys.argv[2]); out.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(source) as z:
    old=z.read('index.html'); assert hashlib.sha256(old).hexdigest()==BASE
    s=old.decode()
    def rep(a,b):
        global s
        assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
    rep('<title>Rooted • Chronicles of Light v3.66</title>','<title>Formations v0.1</title>')
    rep("<h1>ROOTED</h1><small>F O R M A T I O N S</small>","<h1>FORMATIONS</h1><small>BUILD · ADAPT · SURVIVE</small>")
    rep("corner.append(fs,button('Exit',()=>closeButton?.click(),''));","corner.append(fs);")
    rep("make('small','r315-ver','v3.66')","make('small','r315-ver','v0.1')")
    rep("const F171_VERSION='3.66 Pure'","const F171_VERSION='0.1 Pure'")
    rep("requestAnimationFrame(tick);setInterval(save,5000);if(location.hash==='#formations')f77Title();","/* Standalone: no background RPG render or autosave loop. */")
    rep("function roomId74(code){return 'rooted-v074-'+code.toLowerCase()}","function roomId74(code){return 'formations-v01-'+code.toLowerCase()}")
    rep('Return to the arcade? Saved progress is kept.','Return to the main menu? Saved progress is kept.')
    s=s.replace('Keep Rooted open','Keep Formations open').replace('Once connected, both players arrive at the Scripture Arcade. Walk to the same cabinet and choose VS Friend. No additional codes.','Once connected, both players return to the main menu. Choose Arena or Speed Formations, then VS Friend.').replace('When connected, both players arrive at the Arcade. Walk to the same cabinet and choose VS Friend. No extra codes.','When connected, choose Arena or Speed Formations, then VS Friend. No extra codes.').replace('Friend connected! Meet at any arcade cabinet.','Friend connected! Choose Arena or Speed Formations.').replace('Friend connected! Meet at an arcade cabinet.','Friend connected! Choose Arena or Speed Formations.').replace('Create world','Create room').replace('Join world','Join room').replace("modal('Friend World'","modal('Multiplayer'").replace("screen==='Friend World'","screen==='Multiplayer'")
    # Keep the internal screen identifier for the original signaling code.
    s=s.replace("modal('Multiplayer'","modal('Friend World'").replace("screen==='Multiplayer'","screen==='Friend World'")
    s+='''\n<style id="formations-standalone">body{background:#030908!important}body>main{display:none!important}.r315-brand h1{font-size:clamp(28px,6.4vw,80px);letter-spacing:.08em}@media(orientation:portrait){.r315-menu .r315-brand h1{font-size:clamp(27px,8.4vw,70px)}}@media(orientation:landscape) and (max-height:440px){.r315-menu .r315-brand h1{font-size:clamp(27px,5.5vw,55px)}} </style>
<script id="formations-standalone-shell">
(()=>{
 const shell=document.querySelector('body>main');if(shell){shell.inert=true;shell.setAttribute('aria-hidden','true');}
 const oldClose=close;close=function(){oldClose();f77Title();};
 fastArcade36=function(){f77Title();};
 const oldFriend=friendMenu52;friendMenu52=function(){if(!friendOpen52()){oldFriend();const title=document.querySelector('#panel>.top h2');if(title)title.textContent='Multiplayer';return;}modal('Friend World',`<div class="card"><h3>Connected</h3><p>Both players can choose Arena or Speed Formations.</p><button id="standalone-room-back" class="primary">Main menu</button><button id="standalone-room-leave">Disconnect</button></div>`);document.querySelector('#panel>.top h2').textContent='Multiplayer';click('standalone-room-back',f77Title);click('standalone-room-leave',()=>{friendDisconnect52();f77Title();});};
 const oldTitle=f77Title;f77Title=function(){oldTitle();const home=document.querySelector('.r315-home');if(home&&!home.querySelector('#standalone-room')){const b=document.createElement('button');b.id='standalone-room';b.className='r315-link';b.textContent=friendOpen52()?'Multiplayer · connected':'Multiplayer';b.onclick=friendMenu52;home.insertBefore(b,home.lastElementChild);} };
 cabinetTheme137=function(){if(screen==='Speed Formations')return music313Prefs.arena;if(screen==='Formations'){const j=document.querySelector('#panel .j294');if(j&&!$('overlay').hidden&&!j.classList.contains('j294-match'))return journeyMusic311.worlds[Number(j.dataset.musicWorld)]||journeyMusic311.default;const session=f77,id=(session?.g?.settings||session?.view?.settings)?.journey;if(id){const journey=window.p294Journey,e=journey?.encounters?.find(x=>x.id===id)||journey?.endSpecs?.find(x=>x.id===id);if(e)return journeyMusic311.worlds[e.area]||journeyMusic311.default;}return session||f77Wait?music313Prefs.arena:music313Prefs.menu;}return music313Prefs.menu;};
 if(!/^#rooted-(invite|reply)=/i.test(location.hash))f77Title();
})();
</script>\n'''
    (out/'index.html').write_bytes(s.encode())
    for x in z.infolist():
        if x.filename.endswith('.mp3') and x.filename not in DROP:(out/x.filename).write_bytes(z.read(x))
print('Formations v0.1',hashlib.sha256((out/'index.html').read_bytes()).hexdigest())
