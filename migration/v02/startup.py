from pathlib import Path
import hashlib, sys
root=Path(sys.argv[1]); html=root/'index.html'; engine=root/'js/engine.js'; tail=root/'js/42-formations-multiplayer-back.js'
def replace_once(s,a,b):
    assert s.count(a)==1,(a,s.count(a)); return s.replace(a,b)
s=html.read_text()
s=replace_once(s,'<title>Formations v0.2</title>','<title>Formations v0.2.1</title><style id="formations-first-paint">html,body{background:#030908!important}body>main{display:none!important}html:not([data-formations-ready]) #overlay,html:not([data-formations-ready]) #toast{visibility:hidden!important}</style>')
s=replace_once(s,'<main><header>','<main hidden inert aria-hidden="true" style="display:none!important"><header>')
s=replace_once(s,'<h1>ROOTED</h1><small>CHRONICLES OF LIGHT · v3.66</small>','<h1>FORMATIONS</h1><small>BUILD · ADAPT · SURVIVE</small>')
s=replace_once(s,'ROOTED • Chronicles of Light v3.66 • KJV • Keyboard: WASD/arrows, E/Space, Shift. Touch a destination or use the pad.','Formations')
html.write_text(s)
s=engine.read_text(); s=replace_once(s,"F171_VERSION='0.2 Pure'","F171_VERSION='0.2.1 Pure'")
for a,b in [('ROOTED v${F171_VERSION}','FORMATIONS v${F171_VERSION}'),("f171Card('ROOTED Pure'","f171Card('Formations Pure'"),("b.textContent='ROOTED PURE'","b.textContent='FORMATIONS PURE'"),('Try opening Rooted in Chrome.','Try opening Formations in Chrome.'),('both players stayed in Rooted','both players stayed in Formations'),("modal('Rooted · Adventure'","modal('Formations'"),('<h2>ROOTED</h2><p>CHRONICLES OF THE EIGHT BEACONS</p>','<h2>FORMATIONS</h2><p>BUILD · ADAPT · SURVIVE</p>'),('ROOTED · CHAPTER ZERO','FORMATIONS')]:
    s=replace_once(s,a,b)
menu=root/'js/18.js';menu.write_text(replace_once(menu.read_text(),"make('small','r315-ver','v0.2')","make('small','r315-ver','v0.2.1')"))
engine.write_text(s)
tail.write_text(tail.read_text()+"\nconst bootRoomButton=document.getElementById('standalone-room');if(bootRoomButton)bootRoomButton.onclick=friendMenu52;\ndocument.documentElement.dataset.formationsReady='1';\n")
files=sorted(p for p in root.rglob('*') if p.is_file() and p.suffix in ('.html','.js'))
manifest=''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+str(p.relative_to(root))+'\n' for p in files)
assert hashlib.sha256(manifest.encode()).hexdigest()=='e53f71f981262dd87692d11cd66c1a08d885c215bf0c6ca0b9f9972988e98b1c'
print('Formations v0.2.1 code verified')
