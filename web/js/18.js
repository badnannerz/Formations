
(()=>{
 const previous=f77Title;
 const css=document.createElement('style');css.id='a08-menu-style';css.textContent=`
.a08-menu .r315-home{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 18px;width:min(100%,440px);align-items:center}
.onboard38-welcome{grid-column:1/-1;display:grid;grid-template-columns:1fr auto;gap:4px 8px;background:#102d22e8;border:1px solid #739c75;border-radius:10px;padding:9px 12px;margin-bottom:6px}.onboard38-welcome>small,.onboard38-welcome>p{grid-column:1/-1;margin:0;font-size:12px;line-height:1.3;color:#d6e9d7}.onboard38-welcome>small{font-size:10px;font-weight:800;letter-spacing:.08em;color:#e8d294}.onboard38-welcome>.r315-link.a08-primary{grid-column:auto!important;min-height:36px!important;font-size:16px!important;padding:6px 10px!important}.onboard38-skip{font-size:12px;min-height:36px;padding:4px 8px}.a08-menu .r315-home[hidden]{display:none!important}
.a08-menu .r315-home .r315-link{width:100%;min-height:44px!important;line-height:1.15;font-size:clamp(15px,2.2vw,22px);letter-spacing:.015em}
.a08-menu .r315-link.a08-primary{min-height:48px!important;padding:9px 16px!important;background:#183e2d!important;border:1px solid #77ad86!important;border-radius:8px!important;color:#f2ffdf!important;font-weight:700;font-size:clamp(20px,3vw,28px);width:100%;text-align:left;box-shadow:0 4px 18px #0005!important}
.a08-menu .r315-link.a08-primary:before{content:none}
.a08-menu .r315-home .a08-primary,.a08-menu .r315-home .a08-resume,.a08-menu .r315-home #fs-warning{grid-column:1/-1}
.a08-menu .a08-intro{color:#c9dfd0;line-height:1.4;font-size:14px;margin:0 0 12px;max-width:360px}
.a08-menu .a08-note{display:block;color:#abc5b3;font-size:12px;line-height:1.3;margin:1px 0 9px 22px}
.a08-menu .r315-link:focus-visible,.a08-menu .r315-back:focus-visible{outline:2px solid #dcfbb5!important;outline-offset:2px;border-radius:4px!important}
.a08-menu .a18-journey{display:flex!important;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px}.a08-menu .r315-brand h1{font-size:clamp(30px,9.5vw,80px);letter-spacing:.10em;max-width:100%}
.a08-menu .r315-body{box-sizing:border-box}
@media(orientation:portrait){.a08-menu .r315-home{width:min(100%,440px);grid-template-columns:minmax(0,1fr);gap:4px}.a08-menu .r315-home .r315-link{font-size:20px}.a08-menu .r315-brand h1{font-size:clamp(30px,10vw,76px)}}
@media(orientation:landscape) and (max-height:440px){.a08-menu .r315-brand h1{font-size:clamp(30px,6vw,48px)}.a08-menu .r315-home{gap:0 18px}.a08-menu .r315-home .r315-link{min-height:40px!important}.a08-menu .r315-home .a08-primary{min-height:44px!important}.a08-menu .a08-intro{margin-bottom:5px}.a08-menu .a08-note{margin-bottom:4px}}
/* Short/wide menus use the available horizontal space without changing portrait. */
@media(orientation:landscape) and (min-width:650px){
 .a08-menu[data-page=home] .r315-body{width:min(100%,920px)!important;margin-inline:auto;padding-inline:clamp(20px,4vw,42px);align-items:flex-start}
 .a08-menu[data-page=home] .r315-home{width:100%!important;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:12px}
 .a08-menu[data-page=home] .r315-home .mastery-home-arena{grid-column:auto;min-width:0}
 .a08-menu[data-page=home] .r315-home .r315-link{min-width:0;white-space:normal;overflow-wrap:anywhere;min-height:44px!important}
 .a08-menu[data-page=arena] .r315-body,.a08-menu[data-page=settings] .r315-body{width:min(100%,1160px)!important;margin-inline:auto;padding-inline:clamp(18px,3vw,34px);align-items:stretch}
 .a08-menu[data-page=arena] .r315-page[aria-label=Arena]{width:100%;max-width:none;display:grid;grid-template-columns:minmax(0,1fr) minmax(230px,.55fr);gap:6px 16px;align-items:start}
 .a08-menu[data-page=arena] .r315-page[aria-label=Arena]>.r315-back{grid-column:1/-1;grid-row:1;width:max-content;z-index:1;margin:0;min-height:36px!important;align-self:center}
 .a08-menu[data-page=arena] .r315-page[aria-label=Arena]>h2{grid-column:1/-1;grid-row:1;margin:0 0 0 70px;align-self:center;min-width:0}
 .a08-menu[data-page=arena] .r315-page[aria-label=Arena]>.r315-controls{max-width:none;min-width:0;width:100%;box-sizing:border-box;grid-column:1;grid-row:2}
 .a08-menu[data-page=arena] .r315-page[aria-label=Arena]>.r315-actions{min-width:0;width:100%;grid-column:2;grid-row:2;position:sticky;top:8px;margin-top:0}
 .a08-menu[data-page=arena] .r315-actions .r315-link,.a08-menu[data-page=arena] .r315-actions button{min-width:0;max-width:100%;width:100%;box-sizing:border-box;white-space:normal!important;overflow-wrap:anywhere;line-height:1.2}
 .a08-menu[data-page=arena] .r315-actions .a08-note{margin-left:8px}
 .a08-menu[data-page=settings] .r315-page[aria-label=Settings]{width:100%;max-width:none}
 .a08-menu[data-page=settings] .r315-controls{max-width:none;width:100%;box-sizing:border-box;display:block;column-count:2;column-gap:20px;column-fill:balance}
 .a08-menu[data-page=settings] .r315-controls>:not([hidden]){break-inside:avoid;box-sizing:border-box;max-width:100%;margin-bottom:8px}
 .a08-menu[data-page=settings] .r315-controls>button,.a08-menu[data-page=settings] .r315-controls>fieldset,.a08-menu[data-page=settings] .r315-controls>details,.a08-menu[data-page=settings] .r315-controls>.r315-audio{width:100%}
 .a08-menu[data-page=settings] .r315-controls>button{display:block;white-space:normal;overflow-wrap:anywhere}
 .a08-menu[data-page=settings] .r315-controls>label{width:100%}
}
@media(orientation:landscape) and (min-width:800px){
 .a08-menu[data-page=arena] #f110-mode .f111-mode-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}
 .a08-menu[data-page=arena] #f110-mode .f111-mode-card{gap:4px;padding-inline:5px!important}
 .a08-menu[data-page=arena] #f110-mode .f111-mode-copy strong{font-size:clamp(12px,1.4vw,14px)}
}
@media(orientation:landscape) and (min-width:650px) and (max-height:440px){
 .a08-menu[data-page=home] .r315-body{padding-block:10px;justify-content:flex-start}
 .a08-menu[data-page=home] .r315-brand{margin-bottom:5px}
 .a08-menu[data-page=home] .r315-brand h1{font-size:clamp(30px,5vw,42px)}
 .a08-menu[data-page=home] .onboard38-welcome{padding:6px 10px;margin-bottom:3px}
 .a08-menu[data-page=home] .r315-home .r315-link{font-size:clamp(15px,2vw,19px);padding-block:3px!important}
 .a08-menu[data-page=home] .r315-home .a08-primary{font-size:22px!important;padding:5px 12px!important}
 .a08-menu[data-page=arena] .r315-body,.a08-menu[data-page=settings] .r315-body{padding-block:8px}
 .a08-menu[data-page=arena] .r315-actions .r315-link{min-height:40px!important}
}

@media(orientation:landscape) and (min-width:650px){
 .a08-menu[data-page=play] .r315-body{width:min(100%,1040px)!important;margin-inline:auto;padding-inline:clamp(18px,3vw,36px);align-items:stretch}
 .a08-menu[data-page=play] .r315-page[aria-label="Training Grounds"]{width:100%;max-width:none}
 .a08-menu[data-page=play] .r315-page[aria-label="Training Grounds"]>.a08-intro{max-width:none}
 .a08-menu[data-page=play] .r315-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:min-content;column-gap:18px!important;align-items:start}
 .a08-menu[data-page=play] .r315-actions>:not(.f114-training){grid-column:1;min-width:0}
 .a08-menu[data-page=play] .r315-actions>.f114-training{grid-column:2;grid-row:1/span 10;min-width:0;margin:0;padding:10px 12px;border:1px solid #507c61;background:#07120fd9;border-radius:8px}
 .a08-menu[data-page=play] .r315-actions>.f114-training .r315-link{width:100%;white-space:normal;min-height:44px!important}
 .a08-menu[data-page=play] .r315-actions>.a08-note{margin-left:12px}
}
@media(orientation:landscape) and (min-width:650px) and (max-height:440px){
 .a08-menu[data-page=play] .r315-body{padding-block:8px}
 .a08-menu[data-page=play] .r315-page[aria-label="Training Grounds"]>.a08-intro{margin-bottom:3px;font-size:13px}
 .a08-menu[data-page=play] .r315-actions{margin-top:3px}
 .a08-menu[data-page=play] .r315-actions>.a08-primary{min-height:44px!important;padding:6px 12px!important;font-size:20px!important}
 .a08-menu[data-page=play] .r315-actions>.f114-training{padding:7px 10px}
 .a08-menu[data-page=play] .f114-training h3,.a08-menu[data-page=play] .f114-training p{margin-block:3px}
}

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
  const active=fullscreenActive24(),fs=button(active?'Exit fullscreen':'Fullscreen',()=>{fullButton?.click()},'fullnav24');fs.dataset.fullscreenCorner339='';fs.setAttribute('aria-label',active?'Exit fullscreen':'Toggle fullscreen');fs.setAttribute('aria-pressed',String(active));corner.append(fs);
  const body=make('div','r315-body'), brand=make('div','r315-brand','<h1>FORMATIONS</h1><small>BUILD · ADAPT · SURVIVE</small>');
  const home=make('nav','r315-home');home.setAttribute('aria-label','Main menu');
  const version=make('small','r315-ver','v0.15.373');
  const pages={};let analysisOrigin='home';
  function show(key,focus=true){if(key==='analysis'&&menu.dataset.page!=='analysis')analysisOrigin=menu.dataset.page==='play'?'play':'home';menu.dataset.page=key;home.hidden=key!=='home';for(const [k,p] of Object.entries(pages))p.root.hidden=k!==key;body.scrollTop=0;if(focus){const el=key==='home'?home.querySelector('button'):pages[key]?.root.querySelector('.r315-back');el?.focus({preventScroll:true});}}
  function page(key,title){const root=make('section','r315-page');root.hidden=true;root.setAttribute('aria-label',title);root.append(button('‹ Back',()=>show(key==='analysis'?analysisOrigin:'home'),'r315-back'),make('h2','',title));const controls=make('div','r315-controls'),actions=make('div','r315-actions');root.append(controls,actions);pages[key]={root,controls,actions};return pages[key];}
  page('play','Training Grounds');page('arena','Arena');page('library','Collection');page('analysis','Analysis Tools');page('settings','Settings');page('alternate','Alternate Modes');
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
  if(refs.journey){const journey=linkNode(refs.journey,'Journey',home);journey.classList.add('a08-primary','a18-journey');}
  const play=button('Arena',()=>show('arena'));play.id='a08-play';home.append(play);
  if(refs.resume){linkNode(refs.resume,'Continue Arena',home).classList.add('a08-resume');if(refs.saveInfo)pages.arena.root.insertBefore(refs.saveInfo,pages.arena.controls);}
  const multi=button(friendOpen52()?'Multiplayer · connected':'Multiplayer',()=>friendMenu52());multi.id='standalone-room';home.append(multi);
  const analysis=pages.analysis.actions;
  analysis.append(button('Formation Matchup Analyzer',()=>f171Open('formation-analyzer'),'r315-link a08-primary'));
  if(refs.lab)linkNode(refs.lab,'Formation Lab',analysis);else analysis.append(button('Formation Lab',()=>f171Open('lab')));
  analysis.append(button('Guided Round Robin',()=>window.FormationsRoundRobin181?.open()));
  home.append(button('Training Grounds',()=>show('play')),button('Analysis Tools',()=>show('analysis')),button('Collection',()=>show('library')),button('Alternate Modes',()=>show('alternate')),button('Settings',()=>show('settings')));
  const alt=pages.alternate;alt.root.insertBefore(make('p','a08-intro','Separate game experiences with their own rules and saves. Journey is the main Formations campaign.'),alt.controls);
  alt.actions.append(button('Expeditions',()=>window.FormationsKingdoms.openExpedition()),make('small','a08-note','Tactical roguelike · Explore, craft and survive with three recruits.'),button('Bounties · Prototype',()=>window.FormationsBounties215.open()),make('small','a08-note','Tactical bounties and journeys · Build and train your company.'),button('Missions',()=>window.FormationsIsoTrial372?.missions()),make('small','a08-note','Handcrafted tactical maps · No campaign rewards or save.'),button('Combat · Team Fight',()=>window.FormationsActionClocksUI290?.open()),make('small','a08-note','Real-time tactical duels · 1v1, 2v2, 3v3 and practice.'));
  const intro=make('p','a08-intro','Learn the rules and practice at your own pace.');pages.play.root.insertBefore(intro,pages.play.controls);
  const learned=window.FormationsTutorial?.progress()||0;
  const training=button(learned===5?'Replay the Basics':learned?'Continue Basics · '+learned+'/5':'Learn the Basics',()=>window.FormationsTutorial?.nextStart(),'r315-link a08-primary');training.id='a08-training';pages.play.actions.append(training,make('small','a08-note','Five short interactive lessons · recruit, arrange, attack styles, Resonance and Gold fusion · skip anytime'));
  if(refs.solo){
   const quick=button('Practice Arena',()=>{
    const begin=()=>f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,speed:0,beginner08:true,architects06:false,flipEnabled:false});
    if(p290Read(P290_PRACTICE_SAVE))return window.FormationsConfirm.ask('Start a new Practice Arena?','This replaces only your practice save. Your main Arena is safe.','Start practice',begin);
    begin();
   },'r315-link a08-primary');quick.id='a08-quick';if(p290Read(P290_PRACTICE_SAVE))pages.play.actions.append(button('Continue Practice Arena',()=>p290Continue(P290_PRACTICE_SAVE)));pages.play.actions.append(quick,make('small','a08-note','Guided 3s · Easy opponents · Simple colors and shapes'));
  }
  pages.play.actions.append(button('Analysis Tools',()=>show('analysis')));
  const advanced=button('Advanced Training',()=>window.FormationsTutorial?.advancedStart());advanced.id='a08-advanced';pages.play.actions.append(advanced,make('small','a08-note','Six optional lessons · colors, Platinum, Architects, stances and Arcane'));
  const ctl=pages.arena.controls, shape=document.querySelector('#f183shapes')?.closest('label')||ctl.querySelector('label:has(#f183shapes)');
  const advancedSettings=make('details','a105-settings');advancedSettings.innerHTML='<summary>Match settings</summary>';const advancedBody=make('div','a105-settings-body');advancedSettings.append(advancedBody);
  for(const n of [...ctl.children])if(n!==shape)advancedBody.append(n);
  const fusion=make('label','a105-auto-setting','<input type="checkbox" aria-label="Enable fusion in Arena"> <span>Enable fusion <small>Experimental: disable Gold and Platinum fusion for every contestant. Existing shop evolutions remain available. Applies to new Arena matches.</small></span>');
  const fusionInput=fusion.querySelector('input');fusionInput.checked=FormationsSave.getItem('formations:arena-fusion:v1')!=='0';fusionInput.onchange=()=>FormationsSave.setItem('formations:arena-fusion:v1',fusionInput.checked?'1':'0');advancedBody.append(fusion);
  ctl.append(advancedSettings);
  const prefsKey='formations:arena-options:v1',ids=['f89hp','f124arena','f183shapes','f77difficulty','f77speed'];
  try{const saved=JSON.parse(FormationsSave.getItem(prefsKey)||'{}');for(const id of ids){const el=ctl.querySelector('#'+id);if(el&&saved[id]!=null&&(el.tagName!=='SELECT'||[...el.options].some(o=>o.value===String(saved[id]))))el.value=saved[id];}}catch{}
  ctl.addEventListener('change',()=>{try{FormationsSave.setItem(prefsKey,JSON.stringify(Object.fromEntries(ids.map(id=>[id,ctl.querySelector('#'+id)?.value]))));}catch{}});

  if(refs.solo){const enter=linkNode(refs.solo,'Enter Arena',pages.arena.actions);enter.classList.add('a08-primary');const summary=make('small','a08-note');const update=()=>{const count=ctl.querySelector('#f124arena')?.value||4,sz=ctl.querySelector('#f183shapes')?.value||3,diff=ctl.querySelector('#f77difficulty')?.selectedOptions[0]?.textContent||'Normal';summary.textContent=count+' players · '+sz+' shapes · '+diff;};ctl.addEventListener('change',update);update();pages.arena.actions.append(summary);}
  if(refs.friend)linkNode(refs.friend,'Play vs Friend',pages.arena.actions);
  pages.arena.actions.append(button('✦ Arena Mastery & Shop',()=>window.FormationsMasteryOpen?.()));
  // Speed Formations cabinet is temporarily hidden. Historical progress is retained.
  if(refs.book)linkNode(refs.book,'Formation Book',pages.library.actions);
  if(refs.career)linkNode(refs.career,'Career & Achievements',pages.library.actions);
  if(refs.guide)linkNode(refs.guide,'Field Guide',pages.library.actions);
  const audio=make('div','r315-audio');const toggles=make('div','r315-audio-toggles');
  for(const [k,label] of [['music','Music'],['sfx','Effects'],['motion','Animation']]){const b=button('',()=>{av[k]=!av[k];persistAV();unlockAudio();refresh();},'');function refresh(){b.textContent=label+': '+(av[k]?'On':'Off');b.setAttribute('aria-pressed',String(av[k]));}refresh();toggles.append(b);}
  const volume=make('label','','Volume <input type="range" min="0" max="100" aria-label="Volume">');const range=volume.querySelector('input');range.value=av.volume;range.oninput=()=>{av.volume=Number(range.value);persistAV();};audio.append(toggles,volume);pages.settings.controls.append(audio);
  const assist=make('label','a105-auto-setting','<input type="checkbox" aria-label="CPU Auto practice"> <span>CPU Auto practice<small>Off by default. New Arena matches with this enabled are unranked, even if Auto is not used. No career XP, stats, achievements or collection progress.</small></span>');
  const assistInput=assist.querySelector('input');assistInput.checked=a105AutoSetting();assistInput.onchange=()=>{FormationsSave.setItem(A105_AUTO_KEY,assistInput.checked?'1':'0');updateAutoNotice();};pages.settings.controls.append(assist);
  const autoNotice=make('small','a105-auto-notice','Unranked practice · CPU Auto available · no career or collection progress');pages.arena.actions.append(autoNotice);function updateAutoNotice(){autoNotice.hidden=!a105AutoSetting();}updateAutoNotice();
  const theme=make('label','r320-theme','Arena appearance <select aria-label="Arena appearance"><option value="original">Original</option><option value="grove">Seedling Grove</option><option value="prism">Chromatic Woods</option><option value="mountain">Ironroot Mountains</option><option value="river">Confluence Valley</option><option value="astral">Astral Marsh</option><option value="citadel">Gilded Citadel</option><option value="shatter">Shattered Expanse</option><option value="eternal">The Eternal Root</option></select>');
  const themeSelect=theme.querySelector('select');themeSelect.value=arenaTheme;themeSelect.onchange=()=>setArenaTheme(themeSelect.value);pages.settings.controls.append(theme);
  window.FormationsMasteryHome?.(home,()=>show('arena'));setup.replaceChildren(home,...Object.values(pages).map(p=>p.root));
  body.append(brand,setup);menu.replaceChildren(art,corner,body,version);
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.dataset.page!=='home'){e.preventDefault();e.stopPropagation();show(menu.dataset.page==='analysis'?analysisOrigin:'home');}});
  show('home',false);
  try{if(!FormationsSave.getItem('formations:welcome:v1')&&learned<5&&!refs.resume){const welcome=make('div','onboard38-welcome');welcome.append(make('small','','NEW TO FORMATIONS?'),make('p','','Build your first army in five short interactive lessons. No Arena save or rewards are affected.'));const acknowledge=()=>{try{FormationsSave.setItem('formations:welcome:v1','1');welcome.remove();}catch{}};welcome.append(button(learned?'Continue learning · '+learned+'/5':'Start learning',()=>{acknowledge();window.FormationsTutorial?.nextStart();},'r315-link a08-primary'),button('Skip for now',acknowledge,'onboard38-skip'));home.prepend(welcome);play.addEventListener('click',acknowledge);}}catch{}

 }
 f77Title=function(){previous();decorate();};
 // The #formations entry is opened before the late Journey/menu extensions are installed.
 // Refresh it once, retaining deep-link setup values already read by the original menu.
 if(location.hash==='#formations'&&!f77){const ids=['f89hp','f124arena','f183shapes','f77difficulty','f77speed'];const saved=Object.fromEntries(ids.map(id=>[id,$(id)?.value]));f77Title();for(const [id,v] of Object.entries(saved))if(v!==undefined&&$(id))$(id).value=v;}
})();
