from pathlib import Path
import shutil,sys,json,re,hashlib
root=Path(__file__).resolve().parent
source=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root.parent/'web'
output=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else root/'www'
assert source!=output and source.is_dir()
if output.exists(): shutil.rmtree(output)
shutil.copytree(source,output)
def edit(p,a,b):
    f=output/p;s=f.read_text();assert s.count(a)==1,(p,a,s.count(a));f.write_text(s.replace(a,b))
edit('index.html','Formations v0.3</title>','Formations v0.4.1</title>')
edit('js/18.js',"'r315-ver','v0.3'","'r315-ver','v0.4.1'")
edit('js/engine.js',"F171_VERSION='0.3 Pure'","F171_VERSION='0.4.1 Pure'")
edit('js/release-ui.js',"let offline='Offline not prepared';","let offline='Offline ready · bundled in app';")
edit('js/release-ui.js',"async function prepare(){if(!('serviceWorker'in navigator))", "async function prepare(){offline='Offline ready · bundled in app';return;} async function unusedWebCache(){if(!('serviceWorker'in navigator))")
edit('js/release-ui.js','Prepare offline / protect storage','Check offline status')
edit('js/release-ui.js','Offline requires a completed download.','All game assets are installed with the app.')
edit('js/release-ui.js',"status.textContent+=' · '+(durable?'Persistent storage granted':'Browser storage may be cleared; export backups regularly.');","status.textContent+=' · App-local saves; export before uninstalling.';")
edit('js/release-ui.js','function download(data){','async function download(data){const plugins=window.Capacitor?.Plugins;if(plugins?.Filesystem&&plugins?.Share){const path=\'formations-save-\'+new Date().toISOString().slice(0,10)+\'.json\';const file=await plugins.Filesystem.writeFile({path,data:JSON.stringify(data,null,2),directory:\'CACHE\',encoding:\'utf8\'});await plugins.Share.share({title:\'Formations backup\',files:[file.uri],dialogTitle:\'Save or share your progress\'});return;}')
edit('js/release-ui.js',"d.querySelector('#fs-export').onclick=()=>{try{flush();download(FormationsSave.snapshot());}","d.querySelector('#fs-export').onclick=async()=>{try{flush();await download(FormationsSave.snapshot());}")
(output/'sw.js').unlink(missing_ok=True)
import subprocess
subprocess.run([sys.executable,str(root/'immersive.py'),str(output)],check=True)
shutil.copyfile(root/'native.js',output/'js/native.js')
with (output/'index.html').open('a') as f:f.write('\n<script src="js/native.js"></script>\n')
for p in source.glob('*.mp3'):assert (output/p.name).read_bytes()==p.read_bytes()
print('Native web bundle ready:',len(list(output.rglob('*.mp3'))),'music tracks')
