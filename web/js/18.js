
(()=>{
 const previous=f77Title;
 const arenaThemeKey='rooted-arena-theme-v1';
 let arenaTheme='original';try{if(FormationsSave.getItem(arenaThemeKey)==='grove')arenaTheme='grove';}catch(e){}
 document.documentElement.dataset.r320Arena=arenaTheme;
 function setArenaTheme(value){arenaTheme=value==='grove'?'grove':'original';document.documentElement.dataset.r320Arena=arenaTheme;try{FormationsSave.setItem(arenaThemeKey,arenaTheme)}catch(e){}}
 function decorate(){
  const menu=document.querySelector('#panel .f86menu'), setup=menu?.querySelector('.f86setup');
  if(!setup||menu.classList.contains('r315-menu'))return;
  const existing=[...setup.children];
  const closeButton=$('closeModal'), fullButton=$('panel').querySelector('.top [data-fullscreen24]');
  menu.classList.add('r315-menu');menu.dataset.page='home';
  const make=(tag,cls,html='')=>{const n=document.createElement(tag);n.className=cls;if(html)n.innerHTML=html;return n};
  const art=make('div','r315-art',window.p294Journey.titleArt());art.setAttribute('aria-hidden','true');
  const corner=make('div','r315-corner');
  function button(text,fn,cls='r315-link'){const b=make('button',cls);b.type='button';b.textContent=text;b.onclick=fn;return b;}
  const fs=button('Fullscreen',()=>{fullButton?.click()},'');fs.setAttribute('aria-label','Toggle fullscreen');corner.append(fs);
  const body=make('div','r315-body'), brand=make('div','r315-brand','<h1>FORMATIONS</h1><small>BUILD · ADAPT · SURVIVE</small>');
  const home=make('nav','r315-home');home.setAttribute('aria-label','Main menu');
  const version=make('small','r315-ver','v0.7');
  const pages={};
  function show(key,focus=true){menu.dataset.page=key;home.hidden=key!=='home';for(const [k,p] of Object.entries(pages))p.root.hidden=k!==key;body.scrollTop=0;if(focus){const el=key==='home'?home.querySelector('button'):pages[key]?.root.querySelector('.r315-back');el?.focus({preventScroll:true});}}
  function page(key,title){const root=make('section','r315-page');root.hidden=true;root.setAttribute('aria-label',title);root.append(button('‹ Back',()=>show('home'),'r315-back'),make('h2','',title));const controls=make('div','r315-controls'),actions=make('div','r315-actions');root.append(controls,actions);pages[key]={root,controls,actions};return pages[key];}
  page('arena','Arena');page('library','Collection');page('settings','Settings');
  const refs={};
  function linkNode(node,label,parent){node.classList.add('r315-link');node.removeAttribute('style');node.textContent=label;parent.append(node);return node;}
  // Preserve the original live controls and handlers; only relocate them.
  for(const n of existing){const t=n.textContent.trim();
   if(n.matches('.j294-entry'))refs.journey=n;
   else if(n.id==='p290-continue')refs.resume=n;
   else if(n.id==='s220-link')refs.speed=n;
   else if(n.matches('[data-p293-entry]'))refs.career=n;
   else if(t==='Formation Book')refs.book=n;
   else if(t==='Pure Formation Lab')refs.lab=n;
   else if(n.matches('[data-flip250],.p218-coach,.music313')){if(n.matches('.music313'))n.open=true;pages.settings.controls.append(n);}
   else if(n.querySelector('#f77solo')){refs.solo=n.querySelector('#f77solo');refs.friend=n.querySelector('#f77friend');refs.guide=n.querySelector('#f86rules');n.remove();}
   else if(n.tagName==='SMALL'&&t.startsWith('Saved ·')){refs.saveInfo=n;}
   else if(n.matches('label,.f86tools,small'))pages.arena.controls.append(n);
   else if(n.tagName==='BUTTON')pages.settings.controls.append(n);
   else pages.arena.controls.append(n);
  }
  if(refs.journey)linkNode(refs.journey,'Journey',home);
  if(refs.resume){const label=refs.resume.textContent;linkNode(refs.resume,label,home);if(refs.saveInfo)pages.arena.root.insertBefore(refs.saveInfo,pages.arena.controls);}
  home.append(button('Arena',()=>show('arena')));
  if(refs.speed)linkNode(refs.speed,'Speed Formations',home);
  if(refs.lab)linkNode(refs.lab,'Formation Lab',home);
  home.append(button('Collection',()=>show('library')),button('Settings',()=>show('settings')));
  if(refs.solo)linkNode(refs.solo,'Play vs CPU',pages.arena.actions);
  if(refs.friend)linkNode(refs.friend,'Play vs Friend',pages.arena.actions);
  if(refs.book)linkNode(refs.book,'Formation Book',pages.library.actions);
  if(refs.career)linkNode(refs.career,'Career & Achievements',pages.library.actions);
  if(refs.guide)linkNode(refs.guide,'Field Guide',pages.library.actions);
  const audio=make('div','r315-audio');const toggles=make('div','r315-audio-toggles');
  for(const [k,label] of [['music','Music'],['sfx','Effects'],['motion','Animation']]){const b=button('',()=>{av[k]=!av[k];persistAV();unlockAudio();refresh();},'');function refresh(){b.textContent=label+': '+(av[k]?'On':'Off');b.setAttribute('aria-pressed',String(av[k]));}refresh();toggles.append(b);}
  const volume=make('label','','Volume <input type="range" min="0" max="100" aria-label="Volume">');const range=volume.querySelector('input');range.value=av.volume;range.oninput=()=>{av.volume=Number(range.value);persistAV();};audio.append(toggles,volume);pages.settings.controls.append(audio);
  const theme=make('label','r320-theme','Arena appearance <select aria-label="Arena appearance"><option value="original">Original</option><option value="grove">Grove</option></select>');
  const themeSelect=theme.querySelector('select');themeSelect.value=arenaTheme;themeSelect.onchange=()=>setArenaTheme(themeSelect.value);pages.settings.controls.append(theme);
  setup.replaceChildren(home,...Object.values(pages).map(p=>p.root));
  body.append(brand,setup);menu.replaceChildren(art,corner,body,version);
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.dataset.page!=='home'){e.preventDefault();e.stopPropagation();show('home');}});
  show('home',false);
 }
 f77Title=function(){previous();decorate();};
 // The #formations entry is opened before the late Journey/menu extensions are installed.
 // Refresh it once, retaining deep-link setup values already read by the original menu.
 if(location.hash==='#formations'&&!f77){const ids=['f89hp','f124arena','f183shapes','f77difficulty','f77speed'];const saved=Object.fromEntries(ids.map(id=>[id,$(id)?.value]));f77Title();for(const [id,v] of Object.entries(saved))if(v!==undefined&&$(id))$(id).value=v;}
})();
