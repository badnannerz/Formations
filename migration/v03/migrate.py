from pathlib import Path
import sys,shutil,json,hashlib,re
root=Path(sys.argv[1]);src=Path(__file__).parent
h=root/'index.html';s=h.read_text();assert 'Formations v0.2.1</title>' in s
for p in (root/'js').glob('*.js'):
 t=p.read_text().replace('localStorage.getItem(','FormationsSave.getItem(').replace('localStorage.setItem(','FormationsSave.setItem(').replace('localStorage.removeItem(','FormationsSave.removeItem(')
 t=t.replace("F171_VERSION='0.2.1 Pure'","F171_VERSION='0.3 Pure'").replace("'r315-ver','v0.2.1'","'r315-ver','v0.3'");p.write_text(t)
for f in ['save.js','release-ui.js']:shutil.copyfile(src/f,root/'js'/f)
s=s.replace('Formations v0.2.1</title>','Formations v0.3</title><script src="js/save.js"></script>')+'\n<script src="js/release-ui.js"></script>\n';h.write_text(s)
files=sorted(str(p.relative_to(root)) for p in root.rglob('*') if p.suffix in ('.html','.js','.mp3') and p.name!='sw.js');(root/'sw.js').write_text((src/'sw-template.js').read_text().replace('__FILES__',json.dumps(files)).replace('__HASHES__',json.dumps({f:hashlib.sha256((root/f).read_bytes()).hexdigest() for f in files})))
print('Offline assets:',len(files))
