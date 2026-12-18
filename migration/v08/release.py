"""Materialize the verified v0.8 candidate into a self-contained web release."""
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
if 'Formations v0.7</title>' in title:
    edit('index.html','Formations v0.7</title>','Formations v0.8</title>')
    edit('js/18.js',"'r315-ver','v0.7'","'r315-ver','v0.8'")
    edit('js/engine.js',"F171_VERSION='0.7 Pure'","F171_VERSION='0.8 Pure'")
    edit('js/release-ui.js','formations-offline-v0.7','formations-offline-v0.8')
    edit('sw.js','formations-offline-v0.7','formations-offline-v0.8')
assert 'Formations v0.8</title>' in (web/'index.html').read_text()
assert all((web/'js'/f).is_file() for f in ['beginner-v08.js','tutorial-v08.js','clarity-v08.js'])
sw=web/'sw.js'
s=sw.read_text()
files=sorted(p.relative_to(web).as_posix() for p in web.rglob('*') if p.is_file() and p!=sw)
hashes={f:hashlib.sha256((web/f).read_bytes()).hexdigest() for f in files}
s,n=re.subn(r'^const FILES=.*?;$','const FILES='+json.dumps(files)+';',s,flags=re.M);assert n==1
s,n=re.subn(r'^const HASHES=.*?;$','const HASHES='+json.dumps(hashes)+';',s,flags=re.M);assert n==1
sw.write_text(s)
print('Formations v0.8 materialized; verified asset manifest:',len(files),'files')
