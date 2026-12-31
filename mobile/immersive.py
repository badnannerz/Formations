from pathlib import Path
import re,sys
root=Path(sys.argv[1])
def edit(name,a,b):
 p=root/name;s=p.read_text();assert s.count(a)==1,(name,a,s.count(a));p.write_text(s.replace(a,b))
p=root/'index.html';s=p.read_text();s,n=re.subn(r'<button\b[^>]*\bdata-fullscreen24\b[^>]*>[^<]*</button>','',s);assert n==2,n
s=s.replace('</head>','<style id="android-immersive-ui">[data-fullscreen24],.full24,.fullnav24,button[aria-label="Toggle fullscreen"]{display:none!important}</style></head>',1);p.write_text(s)
edit('js/18.js',"const active=fullscreenActive24(),fs=button(active?'Exit fullscreen':'Fullscreen',()=>{fullButton?.click()},'fullnav24');fs.dataset.fullscreenCorner339='';fs.setAttribute('aria-label',active?'Exit fullscreen':'Toggle fullscreen');fs.setAttribute('aria-pressed',String(active));corner.append(fs);",'/* Android uses native immersive mode. */')
edit('js/engine.js',"const modalBefore24=modal;modal=function(title,html){modalBefore24(title,html);const closeButton=$('closeModal');const b=document.createElement('button');b.type='button';b.className='full24';b.dataset.fullscreen24='';closeButton.before(b);fullscreenLabels24()};fullscreenLabels24();",'/* Android: no browser fullscreen controls in modals. */')
for name in ['js/engine.js','js/08.js']:
 edit(name,"if(!top.querySelector('[data-fullscreen24]')){const b=document.createElement('button');b.dataset.fullscreen24='';b.onclick=toggleFullscreen24;top.insertBefore(b,$('closeModal'))}fullscreenLabels24();",'/* Android: immersive mode handles fullscreen. */')
assert not any('dataset.fullscreen24=' in p.read_text() for p in (root/'js').glob('*.js'))
print('Removed all Android fullscreen controls')
