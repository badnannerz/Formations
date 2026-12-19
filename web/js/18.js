
(()=>{
 const previous=f77Title;
 const css=document.createElement('style');css.id='a08-menu-style';css.textContent=`
.a08-menu .r315-home{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 18px;width:min(100%,440px);align-items:center}
.a08-menu .r315-home[hidden]{display:none!important}
.a08-menu .r315-home .r315-link{width:100%;min-height:44px!important;line-height:1.15;font-size:clamp(15px,2.2vw,22px);letter-spacing:.015em}
.a08-menu .r315-link.a08-primary{min-height:48px!important;padding:9px 16px!important;background:#183e2d!important;border:1px solid #77ad86!important;border-radius:8px!important;color:#f2ffdf!important;font-weight:700;font-size:clamp(20px,3vw,28px);width:100%;text-align:left;box-shadow:0 4px 18px #0005!important}
.a08-menu .r315-link.a08-primary:before{content:none}
.a08-menu .r315-home .a08-primary,.a08-menu .r315-home .a08-resume,.a08-menu .r315-home #fs-warning{grid-column:1/-1}
.a08-menu .a08-intro{color:#c9dfd0;line-height:1.4;font-size:14px;margin:0 0 12px;max-width:360px}
.a08-menu .a08-note{display:block;color:#abc5b3;font-size:12px;line-height:1.3;margin:1px 0 9px 22px}
.a08-menu .r315-link:focus-visible,.a08-menu .r315-back:focus-visible{outline:2px solid #dcfbb5!important;outline-offset:2px;border-radius:4px!important}
.a08-menu .r315-brand h1{font-size:clamp(30px,9.5vw,80px);letter-spacing:.10em;max-width:100%}
.a08-menu .r315-body{box-sizing:border-box}
@media(orientation:portrait){.a08-menu .r315-home{width:min(100%,440px);grid-template-columns:minmax(0,1fr);gap:4px}.a08-menu .r315-home .r315-link{font-size:20px}.a08-menu .r315-brand h1{font-size:clamp(30px,10vw,76px)}}
@media(orientation:landscape) and (max-height:440px){.a08-menu .r315-brand h1{font-size:clamp(30px,6vw,48px)}.a08-menu .r315-home{gap:0 18px}.a08-menu .r315-home .r315-link{min-height:40px!important}.a08-menu .r315-home .a08-primary{min-height:44px!important}.a08-menu .a08-intro{margin-bottom:5px}.a08-menu .a08-note{margin-bottom:4px}}
`;document.head.append(css);
 const arenaThemeKey='rooted-arena-theme-v1';
 const arenaThemes=['original','grove','prism','mountain','river','astral','citadel','shatter','eternal'];
 let arenaTheme='grove';try{const saved=FormationsSave.getItem(arenaThemeKey);if(arenaThemes.includes(saved))arenaTheme=saved;}catch(e){}
 document.documentElement.dataset.r320Arena=arenaTheme;
 function setArenaTheme(value){arenaTheme=arenaThemes.includes(value)?value:'grove';document.documentElement.dataset.r320Arena=arenaTheme;try{FormationsSave.setItem(arenaThemeKey,arenaTheme)}catch(e){}}
 function decorate(){
  const menu=document.querySelector('#panel .f86menu'), setup=menu?.querySelector('.f86setup');
  if(!setup||menu.classList.contains('r315-menu'))return;
  const existing=[...setup.children];
  const closeButton=$('closeModal'), fullButton=$('panel').querySelector('.top [data-fullscreen24]');
  menu.classList.add('r315-menu','a08-menu');menu.dataset.page='home';
  const make=(tag,cls,html='')=>{const n=document.createElement(tag);n.className=cls;if(html)n.innerHTML=html;return n};
  const art=make('div','r315-art',window.p294Journey.titleArt());art.setAttribute('aria-hidden','true');
  const corner=make('div','r315-corner');
  function button(text,fn,cls='r315-link'){const b=make('button',cls);b.type='button';b.textContent=text;b.setAttribute('aria-label',text);b.onclick=fn;return b;}
  const fs=button('Fullscreen',()=>{fullButton?.click()},'');fs.setAttribute('aria-label','Toggle fullscreen');corner.append(fs);
  const body=make('div','r315-body'), brand=make('div','r315-brand','<h1>FORMATIONS</h1><small>BUILD · ADAPT · SURVIVE</small>');
  const home=make('nav','r315-home');home.setAttribute('aria-label','Main menu');
  const version=make('small','r315-ver','v0.10.3');
  const pages={};
  function show(key,focus=true){menu.dataset.page=key;home.hidden=key!=='home';for(const [k,p] of Object.entries(pages))p.root.hidden=k!==key;body.scrollTop=0;if(focus){const el=key==='home'?home.querySelector('button'):pages[key]?.root.querySelector('.r315-back');el?.focus({preventScroll:true});}}
  function page(key,title){const root=make('section','r315-page');root.hidden=true;root.setAttribute('aria-label',title);root.append(button('‹ Back',()=>show('home'),'r315-back'),make('h2','',title));const controls=make('div','r315-controls'),actions=make('div','r315-actions');root.append(controls,actions);pages[key]={root,controls,actions};return pages[key];}
  page('play','Play');page('arena','Arena');page('library','Collection');page('settings','Settings');
  const refs={};
  function linkNode(node,label,parent){node.classList.add('r315-link');node.removeAttribute('style');node.textContent=label;node.setAttribute('aria-label',label);parent.append(node);return node;}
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
  // A short, descriptive home menu. Preserve all original action nodes and handlers.
  const play=button('Play',()=>show('play'),'r315-link a08-primary');play.id='a08-play';home.append(play);
  if(refs.resume){linkNode(refs.resume,'Continue Arena',home).classList.add('a08-resume');if(refs.saveInfo)pages.arena.root.insertBefore(refs.saveInfo,pages.arena.controls);}
  if(refs.journey)linkNode(refs.journey,'Journey',home);
  const multi=button(friendOpen52()?'Multiplayer · connected':'Multiplayer',()=>friendMenu52());multi.id='standalone-room';home.append(multi);
  if(refs.lab)linkNode(refs.lab,'Formation Lab',home);
  home.append(button('Collection',()=>show('library')),button('Settings',()=>show('settings')));
  const intro=make('p','a08-intro','Recruit shapes, arrange your army, and watch them battle.');pages.play.root.insertBefore(intro,pages.play.controls);
  const training=button('Learn to play',()=>window.FormationsTutorial?.nextStart());training.id='a08-training';pages.play.actions.append(training,make('small','a08-note','Five short interactive lessons · skip anytime'));
  if(refs.solo){
   const quick=button('Beginner Arena',()=>{
    const begin=()=>f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,speed:0,beginner08:true,architects06:false,flipEnabled:false});
    if(p290Read())return window.FormationsConfirm.ask('Start a new Beginner Arena?','This replaces your saved Arena. Your Journey and collection progress are kept.','Start new Arena',begin);
    begin();
   },'r315-link a08-primary');quick.id='a08-quick';pages.play.actions.append(quick,make('small','a08-note','Guided 3s · Easy opponents · Simple colors and shapes'));
  }
  const advanced=button('Next steps',()=>window.FormationsTutorial?.advancedStart());advanced.id='a08-advanced';pages.play.actions.append(advanced,make('small','a08-note','Six optional lessons · colors, Platinum, Architects, Flip and Arcane'));
  const custom=button('Custom Arena',()=>show('arena'));custom.id='a08-custom';pages.play.actions.append(custom,make('small','a08-note','Choose army size, difficulty and Architects.'));
  if(refs.speed){linkNode(refs.speed,'Speed Formations',pages.play.actions);pages.play.actions.append(make('small','a08-note','A timed alternative to Arena.'));}
  if(refs.journey)pages.play.actions.append(button('Learn in Journey',()=>refs.journey.click()));
  if(refs.solo)linkNode(refs.solo,'Play vs CPU',pages.arena.actions);
  if(refs.friend)linkNode(refs.friend,'Play vs Friend',pages.arena.actions);
  if(refs.book)linkNode(refs.book,'Formation Book',pages.library.actions);
  if(refs.career)linkNode(refs.career,'Career & Achievements',pages.library.actions);
  if(refs.guide)linkNode(refs.guide,'Field Guide',pages.library.actions);
  const audio=make('div','r315-audio');const toggles=make('div','r315-audio-toggles');
  for(const [k,label] of [['music','Music'],['sfx','Effects'],['motion','Animation']]){const b=button('',()=>{av[k]=!av[k];persistAV();unlockAudio();refresh();},'');function refresh(){b.textContent=label+': '+(av[k]?'On':'Off');b.setAttribute('aria-pressed',String(av[k]));}refresh();toggles.append(b);}
  const volume=make('label','','Volume <input type="range" min="0" max="100" aria-label="Volume">');const range=volume.querySelector('input');range.value=av.volume;range.oninput=()=>{av.volume=Number(range.value);persistAV();};audio.append(toggles,volume);pages.settings.controls.append(audio);
  const theme=make('label','r320-theme','Arena appearance <select aria-label="Arena appearance"><option value="original">Original</option><option value="grove">Seedling Grove</option><option value="prism">Chromatic Woods</option><option value="mountain">Ironroot Mountains</option><option value="river">Confluence Valley</option><option value="astral">Astral Marsh</option><option value="citadel">Gilded Citadel</option><option value="shatter">Shattered Expanse</option><option value="eternal">The Eternal Root</option></select>');
  const themeSelect=theme.querySelector('select');themeSelect.value=arenaTheme;themeSelect.onchange=()=>setArenaTheme(themeSelect.value);pages.settings.controls.append(theme);
  setup.replaceChildren(home,...Object.values(pages).map(p=>p.root));
  body.append(brand,setup);menu.replaceChildren(art,corner,body,version);
  // Custom Arena is nested under Play, including keyboard Back.
  pages.arena.root.querySelector('.r315-back').onclick=()=>show('play');
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.dataset.page!=='home'){e.preventDefault();e.stopPropagation();show(menu.dataset.page==='arena'?'play':'home');}});
  show('home',false);
 }
 f77Title=function(){previous();decorate();};
 // The #formations entry is opened before the late Journey/menu extensions are installed.
 // Refresh it once, retaining deep-link setup values already read by the original menu.
 if(location.hash==='#formations'&&!f77){const ids=['f89hp','f124arena','f183shapes','f77difficulty','f77speed'];const saved=Object.fromEntries(ids.map(id=>[id,$(id)?.value]));f77Title();for(const [id,v] of Object.entries(saved))if(v!==undefined&&$(id))$(id).value=v;}
})();
