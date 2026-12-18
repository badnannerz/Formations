"""Generate the v0.6 performance candidate from the verified v0.5 web tree."""
from pathlib import Path
import hashlib, json, sys

root=Path(sys.argv[1])
def edit(file, old, new, count=1):
    p=root/file
    s=p.read_text()
    assert s.count(old)==count, (file, old[:100], s.count(old), count)
    p.write_text(s.replace(old,new))

edit('index.html','Formations v0.5</title>','Formations v0.6</title>')
edit('js/18.js',"'r315-ver','v0.5'","'r315-ver','v0.6'")
edit('js/engine.js',"F171_VERSION='0.5 Pure'","F171_VERSION='0.6 Pure'")
edit('js/release-ui.js','formations-offline-v0.5','formations-offline-v0.6')

# Keep the original 90ms foreground cadence for audio; avoid background timer work.
edit('js/engine.js','setInterval(musicTick,90);applyAudio();', '''let f06MusicTimer=0;
function f06ScheduleMusic(){clearTimeout(f06MusicTimer);f06MusicTimer=0;if(document.hidden)return;f06MusicTimer=setTimeout(()=>{musicTick();f06ScheduleMusic();},av.music?90:500);}
document.addEventListener('visibilitychange',f06ScheduleMusic);f06ScheduleMusic();applyAudio();''')
# Preserve volume and music quality; avoid assigning identical volume every poll.
edit('js/engine.js','state.media.volume=state.source?1:av.volume/100*.36;', 'const volume=state.source?1:av.volume/100*.36;if(state.media.volume!==volume)state.media.volume=volume;')
# Presence starts immediately on channel open, no polling while disconnected.
edit('js/engine.js','setInterval(friendSendPresence52,100);', '''let f06PresenceTimer=0;
function friendStartPresence06(){clearInterval(f06PresenceTimer);f06PresenceTimer=0;if(!friendOpen52())return;friendSendPresence52();f06PresenceTimer=setInterval(()=>{if(friendOpen52())friendSendPresence52();else{clearInterval(f06PresenceTimer);f06PresenceTimer=0;}},100);}
''')
edit('js/engine.js',"friendSendPresence52();toast('Friend joined your world!')","friendStartPresence06();toast('Friend joined your world!')")
edit('js/engine.js',"friendSendPresence52();toast('Friend connected! Choose Arena or Speed Formations.')","friendStartPresence06();toast('Friend connected! Choose Arena or Speed Formations.')", 2)
# The same seeded battles run in the same order. Only coalesce intermediate DOM renders.
edit('js/engine.js','f172Draw();const step=()=>{if(run!==f172Run', 'f172Draw();let f06LastDraw=performance.now();const step=()=>{if(run!==f172Run')
edit('js/engine.js','q.running=q.done<n;f172Draw();if(q.running)setTimeout(step,0)', 'q.running=q.done<n;if(!q.running||performance.now()-f06LastDraw>=100){f172Draw();f06LastDraw=performance.now();}if(q.running)setTimeout(step,0)')
# Keep the original 80ms authoritative loop and absolute deadlines. Limit cosmetic updates.
edit('js/08.js','function animate(){if(!game||screen!==NAME)return;updateTime();frame=requestAnimationFrame(animate);}', '''let f06LastFrame=-Infinity;
function animate(timestamp){if(!game||screen!==NAME)return;const t=timestamp??performance.now();if(timestamp===undefined||t-f06LastFrame>=30){updateTime();f06LastFrame=t;}frame=requestAnimationFrame(animate);}''')
edit('js/08.js',"if(t)t.textContent=warm?'':(left/1000).toFixed(1)+'s';","if(t){const label=warm?'':(left/1000).toFixed(1)+'s';if(t.textContent!==label)t.textContent=label;}")
edit('js/08.js',"b.parentElement.setAttribute('aria-valuenow',Math.round(percent));","const value=String(Math.round(percent));if(b.parentElement.getAttribute('aria-valuenow')!==value)b.parentElement.setAttribute('aria-valuenow',value);")
edit('js/08.js',"c.textContent=msg;c.hidden=!msg;","const label=String(msg);if(c.textContent!==label)c.textContent=label;if(c.hidden!==!msg)c.hidden=!msg;")
# Original theme percussion still gets its original scheduler cadence when selected.
edit('js/11.js',' const now=ac.currentTime;if(!drumBus||drumContext!==ac)', ' if(!active&&!drumBus)return;\n const now=ac.currentTime;if(!drumBus||drumContext!==ac)')
edit('js/11.js','setInterval(musicLayer,48);', '''let f06LayerTimer=0;
function f06ScheduleLayer(){clearTimeout(f06LayerTimer);f06LayerTimer=0;if(document.hidden)return;f06LayerTimer=setTimeout(()=>{musicLayer();f06ScheduleLayer();},cabinetTheme137()==='formations'&&av.music?48:250);}
document.addEventListener('visibilitychange',f06ScheduleLayer);f06ScheduleLayer();''')

# Arena evolution rules are loaded only in the candidate build.
(root/'js/evolution-v06.js').write_text((Path(__file__).resolve().parent/'evolution-v06.js').read_text())
edit('index.html','<script src="js/accessibility.js"></script>','<script src="js/accessibility.js"></script>\n<script src="js/evolution-v06.js"></script>')
edit('js/07.js','return fuse(g,q);','return window.f06EvolutionScope ? window.f06EvolutionScope(p,()=>fuse(g,q)) : fuse(g,q);')

# Illustrated Legend and tier-aware Arc recipe catalogue.
for name in ('legend-v06.js','arc-discovery-v06.js'):
    (root/'js'/name).write_text((Path(__file__).resolve().parent/name).read_text())
edit('index.html','<script src="js/evolution-v06.js"></script>','<script src="js/evolution-v06.js"></script>\n<script src="js/arc-discovery-v06.js"></script>\n<script src="js/legend-v06.js"></script>')

# Optional Architects Arena.
(root/'js/architects-v06.js').write_text((Path(__file__).resolve().parent/'architects-v06.js').read_text())
edit('index.html','<script src="js/legend-v06.js"></script>','<script src="js/legend-v06.js"></script>\n<script src="js/architects-v06.js"></script>')
# Arena captures its fight function before extensions load; scope Architect effects at the actual pair boundary.
edit('js/engine.js','const r=f89PairFight(sub);','const r=window.FormationsArchitectCombat?window.FormationsArchitectCombat.fight(sub,f89PairFight):f89PairFight(sub);')
edit('js/engine.js','if(!u||u.h<=0)return 0;const shapeGuard=', 'if(!u||u.h<=0)return 0;if(window.FormationsArchitectCombat)d=window.FormationsArchitectCombat.incoming(u,d,kind,source);const shapeGuard=')
edit('js/engine.js','count=nativeCount+(borrow.prism?3:Number(borrow.extra>0)),ratio=', 'count=nativeCount+(borrow.prism?3:Number(borrow.extra>0))+(window.FormationsArchitectCombat?.spiral(u)||0),ratio=')
edit('js/engine.js','const stillBorrow=f104Borrow(u,boards[turn]),borrowHit=q>=nativeCount;', 'const stillBorrow=f104Borrow(u,boards[turn]),architectExtra=!!window.FormationsArchitectCombat?.spiral(u)&&q===count-1,borrowHit=q>=nativeCount&&!architectExtra;')
edit('js/engine.js','shapeHit=q>=baseNative&&!borrowHit,shapeRatio=shapeHit?', 'shapeHit=q>=baseNative&&!borrowHit,shapeRatio=architectExtra?.5:shapeHit?')
edit('js/legend-v06.js','d.remove();dialog=null;', "d.remove();dialog=null;window.dispatchEvent(new Event('formations-legend-closed'));")

# Rebuild the complete, versioned offline manifest. Slice Blob rather than allocating
# an entire audio ArrayBuffer on each range request. Installation integrity is unchanged.
template=(Path(__file__).resolve().parents[1]/'v05'/'sw-template.js').read_text()
assert template.count('const bytes=await hit.arrayBuffer()')==1
template=template.replace('const bytes=await hit.arrayBuffer()','const bytes=await hit.blob()').replace('bytes.byteLength','bytes.size')
files=sorted(str(p.relative_to(root)) for p in root.rglob('*') if p.suffix in ('.html','.js','.mp3','.css') and p.name!='sw.js')
hashes={f:hashlib.sha256((root/f).read_bytes()).hexdigest() for f in files}
(root/'sw.js').write_text(template.replace('formations-offline-v0.3','formations-offline-v0.6').replace('__FILES__',json.dumps(files)).replace('__HASHES__',json.dumps(hashes)))
print('v0.6 candidate generated:',len(files),'offline assets')
