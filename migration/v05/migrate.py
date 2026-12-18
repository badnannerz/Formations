from pathlib import Path
import sys,shutil,json,hashlib
root=Path(sys.argv[1]);src=Path(__file__).parent

def edit(file,a,b):
 p=root/file;s=p.read_text();assert s.count(a)==1,(file,a,s.count(a));p.write_text(s.replace(a,b))
edit('index.html','Formations v0.3</title>','Formations v0.5</title><link rel="stylesheet" href="accessibility.css">')
edit('js/18.js',"'r315-ver','v0.3'","'r315-ver','v0.5'")
edit('js/engine.js',"F171_VERSION='0.3 Pure'","F171_VERSION='0.5 Pure'")
edit('js/engine.js','f77Settings={hp:125,difficulty:1,speed:0,arena:4,shapes:5}','f77Settings={hp:100,difficulty:1,speed:0,arena:4,shapes:3}')
edit('js/engine.js',"arena:music313Titles[p.arena]?p.arena:'formations'","arena:music313Titles[p.arena]?p.arena:'world4'")
edit('js/engine.js',"return {menu:'journey',arena:'formations'}","return {menu:'journey',arena:'world4'}")
edit('js/08.js',r'.replace(/<text[\s\S]*?<\/text>/g,\'\')'.replace("\\'","'"),r'.replace(/<text(?! class="formation-color-id")[\s\S]*?<\/text>/g,\'\')'.replace("\\'","'"))
edit('js/save.js',"'rooted-journey-music-v1'];","'rooted-journey-music-v1','formations:accessibility:v1'];")
edit('js/save.js',"if(!object(x))return false;","if(!object(x))return false;\n if(k==='formations:accessibility:v1')return typeof x.colors==='boolean'&&typeof x.large==='boolean';")
edit('js/release-ui.js','formations-offline-v0.3','formations-offline-v0.5')
shutil.copyfile(src/'accessibility.js',root/'js/accessibility.js');shutil.copyfile(src/'accessibility.css',root/'accessibility.css')
p=root/'index.html';p.write_text(p.read_text()+'\n<script src="js/accessibility.js"></script>\n')
files=sorted(str(p.relative_to(root)) for p in root.rglob('*') if p.suffix in ('.html','.js','.mp3','.css') and p.name!='sw.js')
(root/'sw.js').write_text((src/'sw-template.js').read_text().replace('formations-offline-v0.3','formations-offline-v0.5').replace('__FILES__',json.dumps(files)).replace('__HASHES__',json.dumps({f:hashlib.sha256((root/f).read_bytes()).hexdigest() for f in files})))
print('Formations v0.5 assets:',len(files))
