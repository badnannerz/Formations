#!/usr/bin/env python3
"""Import exact verified v0.15.16 archive into a clean development checkout."""
import hashlib, json, re, shutil, stat, subprocess, sys, tempfile, zipfile
from pathlib import Path, PurePosixPath

BASE = '2851c9674c116b40b6befa429374cddc2ab073a6'
SHA = 'cf20360ad98d90b0993314559c0a33d6e2c17fa540cb6467a7a51e15df8d69c4'
DOCS = {'DEVELOPMENT.md','HANDOFF.md','EXPEDITIONS-HANDOFF.md','KINGDOMS-HANDOFF.md','ROADMAP.md'}
HELPERS = {'.github/workflows/import-web-v116.yml','migration/import-v01516.py'}
def need(ok,msg):
    if not ok: raise RuntimeError(msg)
def git(*args):
    return subprocess.check_output(['git',*args],text=True).strip()
def digest(p):
    with p.open('rb') as f: return hashlib.file_digest(f,'sha256').hexdigest()

archive=Path(sys.argv[1]).resolve()
need(digest(archive)==SHA,'ZIP SHA-256 mismatch')
need(git('branch','--show-current')=='development','Development branch required')
need(not git('status','--porcelain'),'Clean checkout required')
head=git('rev-parse','HEAD')
if head!=BASE:
    need(git('rev-parse','HEAD^')==BASE,'Development changed; reconcile before import')
    need(set(git('diff','--name-only',BASE,head).splitlines())==HELPERS,'Unexpected changes since verified baseline')

with tempfile.TemporaryDirectory() as t:
    out=Path(t)
    with zipfile.ZipFile(archive) as z:
        names=z.namelist()
        need(z.testzip() is None and len(names)==len(set(names))==177,'Invalid archive')
        for i in z.infolist():
            p=PurePosixPath(i.filename)
            need(not i.is_dir() and not p.is_absolute() and '..' not in p.parts and '\\' not in i.filename and ':' not in i.filename and not stat.S_ISLNK(i.external_attr>>16),'Unsafe archive path')
        z.extractall(out)
    sw=(out/'sw.js').read_text(encoding='utf-8')
    hashes=json.loads(re.search(r'^const HASHES=(.*);$',sw,re.M).group(1))
    files=json.loads(re.search(r'^const FILES=(.*);$',sw,re.M).group(1))
    need(len(files)==len(hashes)==171 and set(files)==set(hashes),'Invalid manifest')
    web=set(files)|{'sw.js'}
    need(set(names)==web|DOCS,'Unexpected archive contents')
    for n,h in hashes.items(): need(digest(out/n)==h,'Asset mismatch: '+n)
    need('formations-offline-v0.15.16' in sw,'Wrong cache version')
    need('Formations v0.15.16</title>' in (out/'index.html').read_text(encoding='utf-8'),'Wrong title')
    need("'r315-ver','v0.15.16'" in (out/'js/18.js').read_text(encoding='utf-8'),'Wrong menu version')
    scripts=list(out.rglob('*.js'))
    for p in scripts: subprocess.run(['node','--check',str(p)],check=True)
    old={p.removeprefix('web/') for p in git('ls-files','web').splitlines()}
    need(old<=web,'Existing web paths missing: '+str(old-web))
    changes={}
    def edit(name,pairs):
        s=Path(name).read_text(encoding='utf-8')
        for a,b,count in pairs:
            n=s.count(a)
            need(n==count if count is not None else n>0,'Unexpected metadata: '+name+' '+a)
            s=s.replace(a,b)
        changes[name]=s.encode('utf-8')
    edit('mobile/package.json',[('"version": "0.13.8.66"','"version": "0.15.16"',1)])
    edit('mobile/prepare.py',[('0.13.8.66','0.15.16',2)])
    edit('mobile/configure-android.py',[('versionCode 31','versionCode 32',1),('0.13.8.66','0.15.16',1)])
    edit('.github/workflows/android.yml',[('0.10.3','0.15.16',None),("versionCode='14'","versionCode='32'",1)])
    for n in ('mobile/prepare.py','mobile/configure-android.py'): compile(changes[n],n,'exec')
    roadmap=Path('ROADMAP.md').read_bytes()
    for n in sorted(web):
        p=Path('web')/n
        p.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(out/n,p)
    for n in sorted(DOCS):
        data=(out/n).read_bytes()
        if n=='ROADMAP.md': data+=b'\n\n## Retained pre-Expeditions roadmap\n\n'+roadmap
        if n=='HANDOFF.md':
            data+=('\n\n## Repository import\n- Exact archive SHA-256: '+SHA+'\n- Development baseline: '+BASE+'\n- Web files imported byte-for-byte. Android versionCode 32/versionName 0.15.16; no APK build or public deployment.\n- Earlier source-transfer notes are historical.\n').encode()
        Path(n).write_bytes(data)
    for n,data in changes.items(): Path(n).write_bytes(data)
    for n in web: need(digest(Path('web')/n)==digest(out/n),'Copy mismatch: '+n)
    print(f'Verified {len(hashes)} offline assets and {len(scripts)} JS files; development import prepared.')
