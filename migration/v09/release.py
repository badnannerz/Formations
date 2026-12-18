"""Materialize the verified v0.9 candidate into a self-contained web release."""
from pathlib import Path
import hashlib,json,re,sys
root=Path(__file__).resolve().parents[2]
web=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root/'web'
def edit(name,old,new):
    p=web/name
    s=p.read_text()
    assert s.count(old)==1,(name,old,s.count(old))
    p.write_text(s.replace(old,new))
title=(web/'index.html').read_text()
if 'Formations v0.8</title>' in title:
    edit('index.html','Formations v0.8</title>','Formations v0.9</title>')
    edit('js/18.js',"'r315-ver','v0.8'","'r315-ver','v0.9'")
    edit('js/engine.js',"F171_VERSION='0.8 Pure'","F171_VERSION='0.9 Pure'")
    edit('js/release-ui.js','formations-offline-v0.8','formations-offline-v0.9')
    edit('sw.js','formations-offline-v0.8','formations-offline-v0.9')
assert 'Formations v0.9</title>' in (web/'index.html').read_text()
assert all((web/'js'/f).is_file() for f in ['beginner-v08.js','tutorial-v08.js','clarity-v08.js','recruit-life-v09.js','recruit-feedback-v09.js','combat-readability-v09.js','reward-audio-v09.js','presentation-v09.js','fullscreen-freeze-v09.js','attack-polish-v09.js'])
assert (web/'recruit-life-v09.css').is_file() and (web/'presentation-v09.css').is_file()
assert len(list((web/'sfx'/'recruit').glob('*.wav')))==20
assert len(list((web/'sfx'/'reward').glob('*.wav')))==13
sw=web/'sw.js'
s=sw.read_text()
files=sorted(p.relative_to(web).as_posix() for p in web.rglob('*') if p.is_file() and p!=sw)
hashes={f:hashlib.sha256((web/f).read_bytes()).hexdigest() for f in files}
s,n=re.subn(r'^const FILES=.*?;$','const FILES='+json.dumps(files)+';',s,flags=re.M);assert n==1
s,n=re.subn(r'^const HASHES=.*?;$','const HASHES='+json.dumps(hashes)+';',s,flags=re.M);assert n==1
sw.write_text(s)
print('Formations v0.9 materialized; verified asset manifest:',len(files),'files')
