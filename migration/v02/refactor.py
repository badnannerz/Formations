from pathlib import Path
import re, json, hashlib, sys
root=Path(sys.argv[1])
out=Path(sys.argv[2])
patch=Path(__file__).with_name('patch.json')
s=(root/'index.html').read_text(); print('baseline',hashlib.sha256(s.encode()).hexdigest());assert hashlib.sha256(s.encode()).hexdigest()=='fe0b81cfae68c26c73637857c4369a75fd7d7aab4d96459489209caab5b41b2b'
engine_re=r'<script type="text/plain" id="f190-pure-engine">(.*?)</script>'
m=re.search(engine_re,s,re.S);e=m[1];assert e[4650581:].startswith('const LIB=')
for a,b,v in reversed(json.loads(patch.read_text())):e=e[:a]+v+e[b:]
placeholder='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
e,n=re.subn(r'data:image/[^;,"\s]+;base64,[A-Za-z0-9+/=]+',placeholder,e);print('removed legacy images',n)
s=s[:m.start()]+s[m.end():]
loader=re.compile(r'<script>\s*\(\(\)=>\{document\.documentElement\.dataset\.ruleset=\'pure\';.*?const b=document\.getElementById\(\'f190-pure-engine\'\);.*?</script>',re.S)
m=loader.search(s);assert m
prefix=m[0].split("const b=document.getElementById('f190-pure-engine')")[0]+'})();\n</script>'
s=s[:m.start()]+prefix+'<script id="formations-engine">'+e+'</script>'+s[m.end():]
s=s.replace('Formations v0.1','Formations v0.2').replace("'v0.1'","'v0.2'").replace("F171_VERSION='0.1 Pure'","F171_VERSION='0.2 Pure'")
back='''\n<script id="formations-multiplayer-back">\n(()=>{\n const prior=friendMenu52;\n const back=()=>{if(friend52&&!friendOpen52())friendDisconnect52();roomError74='';roomManual74=false;f77Title();};\n friendMenu52=function(){prior();if(screen!=='Friend World')return;const panel=$('panel'),top=panel.querySelector('.top');if(!top)return;let b=top.querySelector('#formations-mp-back');if(!b){b=document.createElement('button');b.id='formations-mp-back';b.type='button';b.textContent='← Back';b.style.cssText='display:inline-block!important;min-width:80px;min-height:42px;flex:none;';top.prepend(b);}b.onclick=back;const x=$('closeModal');if(x)x.onclick=back;};\n})();\n</script>\n'''
s+=back
out.mkdir(parents=True,exist_ok=True);(out/'js').mkdir(exist_ok=True)
i=0
def extract(m):
 global i
 attrs,body=m.groups();i+=1;name='engine' if 'formations-engine' in attrs else f'{i:02d}'+('-'+re.search(r'id="([\w-]+)"',attrs)[1] if re.search(r'id="([\w-]+)"',attrs) else '')
 path=f'js/{name}.js';(out/path).write_text(body,encoding='utf8');return f'<script{attrs} src="{path}"></script>'
s=re.sub(r'<script\b([^>]*)>(.*?)</script>',extract,s,flags=re.S)
(out/'index.html').write_text(s,encoding='utf8')
import shutil
for p in root.glob('*.mp3'):
 if p.resolve()!=(out/p.name).resolve():shutil.copy2(p,out/p.name)
paths=sorted(p for p in out.rglob('*') if p.is_file() and p.suffix in ('.html','.js'))
manifest=''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+str(p.relative_to(out))+'\n' for p in paths)
assert hashlib.sha256(manifest.encode()).hexdigest()=='1455894e4afdc7c166168a56dd96027a0643acfccd96bed515f21392a6a4696e',manifest
assert {p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in root.glob('*.mp3')}=={p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in out.glob('*.mp3')}
print('Formations v0.2: exact code verified and source audio retained')
