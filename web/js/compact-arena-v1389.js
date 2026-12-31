/* Compact Arena and post-battle composition equivalency. No gameplay coefficients changed. */
(()=>{
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x)),weight=u=>[0,1,3,9][u.lv]||0,pts=b=>b.reduce((n,u)=>n+weight(u),0),standard=v=>!!v?.settings?.arenaMode110&&!v.settings.journey&&!v.settings.campaign&&!v.settings.beginner08&&v.settings.tutorial08==null;
const oldRender=f77Render;
// Playback preference is local; never sends a room action or changes authoritative settings.
const playbackKey='formations:arena:play-speed:v1',playbackValue=x=>Number.isInteger(Number(x))&&Number(x)>=0&&Number(x)<=2?Number(x):null;
function playbackGet(){try{const raw=FormationsSave.getItem(playbackKey);return raw===null?null:playbackValue(raw);}catch(_){return null;}}
function playbackSet(speed){const n=playbackValue(speed);if(n===null)return;try{FormationsSave.setItem(playbackKey,String(n));}catch(_){}}
window.FormationsArenaPlaybackSpeed={get:playbackGet,set:playbackSet};
function compact(root,v){
 if(standard(v))root.classList.add('f361-arena-wide');
 if(root.classList.contains('f1389-compact'))return;
 root.classList.add('f1389-compact');
 const title=root.querySelector('.f189title'),name=title?.querySelector('strong'),bottom=root.querySelector(':scope > .f86bottom'),strip=root.querySelector(':scope > .f99strip'),ready=bottom?.querySelector('[data-command="ready"]'),controls=root.querySelector(':scope > .f86controls'),head=root.querySelector('.f89head .f86top')||root.querySelector('.f86top');
 // Retain original DOM hooks for legacy render/selection, but take these rows out of layout.
 if(ready&&controls){ready.classList.add('f1389-ready');const group=document.createElement('div');group.className='f90-battle-controls';const speed=document.createElement('button');speed.type='button';speed.className='f90-recruit-speed';const d=f77;if(d.playSpeed===undefined||d.playSpeed===null)d.playSpeed=playbackGet()??v.settings?.speed??0;const paint=()=>{const i=playbackValue(d.playSpeed)??0;speed.textContent=['1×','3×','8×'][i];speed.title='Battle playback · '+F112_SPEED_LABEL[i]+' · tap to cycle';speed.setAttribute('aria-label','Battle speed: '+F112_SPEED_LABEL[i]+'. Tap to cycle.');};paint();speed.onclick=()=>{if(f77!==d)return;d.playSpeed=((playbackValue(d.playSpeed)??0)+1)%3;playbackSet(d.playSpeed);paint();if(typeof p290Write==='function')p290Write(d);};group.append(speed,ready);controls.append(group);}
 const sunny=root.querySelector('.f86shop>.f86keeper .p280-keeper');if(sunny&&controls){sunny.classList.add('f13811-sunny');sunny.setAttribute('aria-label','Sunny: Coach and Build Paths');sunny.title='Sunny · Coach and Build Paths';const caption=sunny.querySelector('small');if(caption)caption.textContent='Sunny';controls.prepend(sunny);}
 if(bottom)bottom.hidden=true;if(strip)strip.hidden=true;
 const rules=root.querySelector(':scope > .f110-ruleset-label');if(rules&&head){rules.classList.add('f1389-rules-inline');const label=rules.querySelector('span');if(label)label.textContent=label.textContent.replace(/ Arena$/,'');const arc=rules.querySelector('#arc136-button');if(arc){arc.title=arc.textContent;arc.textContent=arc.textContent.replace('Arcane recipes','Arcane');}head.append(rules);}
 const unlocks=controls?.querySelector('.f21-unlocks');if(unlocks){unlocks.textContent='ⓘ';unlocks.title='Tier unlocks';}
 const shield=root.querySelector('.f86keeper .f156shield');if(shield&&controls)controls.querySelector('.f86tools')?.append(shield);
 if(title&&name){const prior=name.querySelector('button'),label=(prior?.querySelector('.f13810-name')?.textContent||prior?.textContent||name.textContent).replace(/\s*ⓘ\s*$/,'');const btn=document.createElement('button');btn.type='button';btn.className='a08-formation-name f1389-team-name';const board=f183Active(v.me.board,v.settings.shapes),power=f99ArmyPower(board).total,formatted=power.toLocaleString('en-US');const labelSpan=document.createElement('span');labelSpan.className='f13810-name';labelSpan.textContent=label;const infoSpan=document.createElement('span');infoSpan.className='f13810-info';infoSpan.textContent='ⓘ';infoSpan.setAttribute('aria-hidden','true');const powerSpan=document.createElement('span');powerSpan.className='f13810-power';powerSpan.textContent='⚔ '+formatted;powerSpan.title='Estimated army power';btn.append(labelSpan,infoSpan,powerSpan);btn.title=label+' · Power '+formatted+' · Team details';btn.setAttribute('aria-label','Team details: '+label+', power '+formatted);name.replaceChildren(btn);btn.onclick=()=>{
  const live=f86View(),b=f183Active(live.me.board,live.settings.shapes),groups=f77Combos(b).groups;
  const details=f86Dialog(`<h3>${esc(f126Title(b))}</h3><p class="f845-team-plain">${esc(f845TeamPlain(b,live.settings))}</p><p>${b.length}/${f183Limit(live.settings.shapes)} deployed · ${esc(live.other.ghost?'Ghost opponent':live.other.name)} next</p><div class="f1389-team-actions"></div>${f77.f1389Last?`<p><b>Last battle:</b> ${Math.round(f77.f1389Last.win*100)}% estimated win chance · ${esc(gapLabel(f77.f1389Last))}</p>`:''}<details><summary>Power breakdown</summary>${f99PowerHTML(b)}</details><details><summary>Recruiting advice</summary><p>${esc(f99Hint(live.me).text)}</p></details>`);const actions=details?.querySelector('.f1389-team-actions');if(!actions)return;
  for(const [selector,txt] of [['.f127optimize','Optimize order'],['.run309-review','Last battle'],['.a08-inline-info','Selected recruit']]){const old=bottom?.querySelector(selector);if(!old)continue;const q=document.createElement('button');q.type='button';q.textContent=txt;q.disabled=old.disabled;q.onclick=()=>{details.remove();old.click();};actions.append(q);}
  if(prior){const q=document.createElement('button');q.type='button';q.textContent='Formation explanations';q.onclick=()=>{details.remove();prior.click();};actions.append(q);}
 };}
}
f77Render=function(){const r=oldRender.apply(this,arguments);try{const v=f77&&f86View(),root=document.querySelector('.f91board');if(root&&v?.phase==='recruit'&&(standard(v)||v.settings?.journey))compact(root,v);if(standard(v))document.querySelector('#panel .f86battle')?.classList.add('f361-arena-wide');}catch(e){console.warn('Compact layout unavailable',e);}return r;};
const css=document.createElement('style');css.id='f1389-compact-style';css.textContent=`
html body #panel .f91board.f1389-compact:has(>.p219-army){grid-template-areas:"head" "shop" "controls" "tools" "title" "army"!important;grid-template-rows:max-content minmax(124px,1.1fr) max-content max-content max-content minmax(145px,1fr)!important;gap:2px!important;align-content:stretch!important}
html body #panel .f1389-compact>:is(.f86bottom,.f99strip)[hidden]{display:none!important}
html body #panel .f1389-compact .f86controls,html body #panel .f1389-compact .f91modes,html body #panel .f1389-compact .f189title{padding:1px 3px!important;gap:3px!important;margin:0!important;min-height:0!important}
html body #panel .f1389-compact .f86controls{flex-wrap:wrap!important;justify-content:space-between!important}
html body #panel .f1389-compact .f86controls button,html body #panel .f1389-compact .f91modes button,html body #panel .f1389-compact .f189title button{min-height:27px!important;padding:3px 5px!important;font-size:clamp(10px,2.3vw,13px)!important;line-height:1.1!important}
html body #panel .f1389-compact .f189title>strong{min-width:0!important;flex:1 1 auto!important;overflow:hidden!important}
html body #panel .f1389-compact .f189title .f1389-team-name{display:flex!important;align-items:center;justify-content:space-between;gap:4px!important;max-width:100%;min-width:0;width:100%;white-space:nowrap;overflow:hidden}
html body #panel .f1389-compact .f1389-team-name .f13810-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
html body #panel .f1389-compact .f1389-team-name .f13810-power{flex:none;white-space:nowrap;color:#f7d482;font-variant-numeric:tabular-nums;font-weight:800}
html body #panel .f1389-compact .f86controls .f90-battle-controls{display:flex;align-items:center;gap:3px;flex:0 0 auto!important;order:99!important;margin-left:auto!important}html body #panel .f1389-compact .f86controls .f90-recruit-speed{flex:none!important;min-width:29px!important;font-variant-numeric:tabular-nums;color:#e8d39c!important}html body #panel .f1389-compact .f86controls .f1389-ready{flex:0 0 auto!important;white-space:nowrap;order:0!important;margin-left:0!important}html body #panel .f1389-compact .f86controls .f21-unlocks{font-size:10px!important;padding:3px!important;max-width:30px!important;overflow:hidden!important;white-space:nowrap!important}
html body #panel .f1389-compact .f1389-rules-inline{display:inline-flex!important;align-items:center;gap:3px;min-width:0;max-width:100%;padding:0!important;margin:0!important;font-size:10px;white-space:nowrap}
html body #panel .f1389-compact .f1389-rules-inline svg{width:14px!important;height:14px!important}html body #panel .f1389-compact #arc136-button{min-height:24px!important;padding:2px 4px!important;font-size:10px!important}
html body #panel .f1389-compact .f86top{gap:3px!important;flex-wrap:wrap!important;padding:1px 3px!important}
html body #panel .f1389-compact>.f86shop{grid-template-columns:minmax(0,1fr) minmax(28px,.085fr)!important;gap:2px!important;padding:2px!important;min-height:124px!important}
html body #panel .f1389-compact>.f86shop:has(.f86hold [data-zone=held]){grid-template-columns:minmax(0,1fr) minmax(34px,.105fr)!important}
html body #panel .f1389-compact .f86hold{min-width:0!important;gap:0!important;padding:0!important;font-size:10px!important;overflow:hidden!important}
html body #panel .f1389-compact .f86hold>span{font-size:8px!important;line-height:1!important;white-space:nowrap}
html body #panel .f1389-compact .f86hold>.f86tile{width:100%!important;min-width:0!important;padding:1px!important;justify-content:center!important;overflow:hidden!important}
html body #panel .f1389-compact .f86hold>.f86tile>svg{width:94%!important;height:auto!important;max-height:45px!important;flex:0 1 auto!important}
html body #panel .f1389-compact .f86hold>.f86tile>:is(b,small){font-size:8px!important;line-height:1!important;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
html body #panel .f1389-compact .f86controls .f21-unlocks{flex:none!important;min-width:25px!important;width:25px!important;padding:2px!important;font-size:14px!important}
html body #panel .f1389-compact .f86controls .f13811-sunny{order:-1!important;flex:0 0 30px!important;width:30px!important;min-width:30px!important;min-height:32px!important;max-height:37px!important;gap:0!important;padding:0!important;border-color:#a7885555!important;background:transparent!important;overflow:visible!important}
html body #panel .f1389-compact .f13811-sunny>svg{width:25px!important;height:25px!important;max-height:25px!important;flex:none!important}
html body #panel .f1389-compact .f13811-sunny>b{display:none!important}html body #panel .f1389-compact .f13811-sunny>small{font-size:8px!important;line-height:1!important;color:#ffe2a5!important}

html body #panel .f1389-compact .f86shop>.f86keeper{display:none!important}html body #panel .f1389-compact .f86keeper>svg{width:22px!important;height:22px!important;flex:none!important}html body #panel .f1389-compact .f86keeper> b,html body #panel .f1389-compact .f86hold>span{font-size:9px!important}
html body #panel .f1389-compact .f86shoprow{gap:2px!important;padding:2px!important;min-height:0!important;grid-template-columns:repeat(var(--count),minmax(0,1fr))!important;grid-auto-rows:minmax(0,1fr)!important}
html body #panel .f1389-compact .f86controls .f156shield{display:inline-flex!important;align-items:center;justify-content:center;gap:1px;min-width:32px!important;width:auto!important;height:27px!important}
html body #panel .f1389-compact .f86controls .f156shield svg{width:14px!important;height:14px!important}
html body #panel.f78-full:has(.f1389-compact)>.top{gap:2px!important;flex-wrap:nowrap!important}html body #panel.f78-full:has(.f1389-compact)>.top button{font-size:clamp(9px,2.4vw,12px)!important;padding:3px 4px!important;min-width:0!important;white-space:nowrap}html body #panel.f78-full:has(.f1389-compact)>.top h2{font-size:11px!important;white-space:nowrap}
@media(orientation:portrait) and (max-width:500px){html body #panel .f1389-compact .f86shoprow[style*="--count:6"],html body #panel .f1389-compact .f86shoprow[style*="--count:7"],html body #panel .f1389-compact .f86shoprow[style*="--count:8"]{grid-template-columns:repeat(4,minmax(0,1fr))!important}}

html body #panel .f1389-compact .f86shoprow .f86tile{padding:2px!important;min-height:0!important;justify-content:center!important;overflow:hidden!important}
html body #panel .f1389-compact .f86shoprow .f86tile>svg{width:min(88%,88px)!important;max-height:74%!important;height:auto!important;aspect-ratio:1;flex:0 1 auto!important;min-height:0!important}
html body #panel .f1389-compact>.p219-army{min-height:145px!important;gap:2px!important}html body #panel .f1389-compact .p219-army>.f86party:not(.p219-bench){min-height:90px!important;flex:1 1 90px!important}html body #panel .f1389-compact .p219-army>.p219-bench{height:42px!important;flex:0 0 42px!important}html body #panel .f1389-compact .p219-bench-label{padding:0!important;margin:0!important;min-height:0!important;font-size:10px!important}
html body #panel .f91board.f1389-compact .f86tile[data-zone="party"]:has(>.f1029-thorn-badge,>.f1030-vamp-badge,>.f1032-fortify-badge,>.f130-defense-badge){padding:3px 2px 14px!important;justify-content:center!important;overflow:hidden!important;min-height:0!important}
html body #panel .f91board.f1389-compact .p219-army>.f86party:not(.p219-bench) .f86tile[data-zone="party"]>svg{width:min(78%,72px)!important;max-height:58%!important;height:auto!important;flex:0 1 auto!important;min-height:0!important;overflow:visible!important}
html body #panel .f91board.f1389-compact .f86tile[data-zone="party"]>:is(.f1029-thorn-badge,.f1030-vamp-badge,.f1032-fortify-badge,.f130-defense-badge){position:absolute!important;bottom:2px!important;top:auto!important;left:auto!important;right:auto!important;transform:none!important;line-height:10px!important;font-size:8px!important;padding:0 1px!important;pointer-events:none!important}
html body #panel .f91board.f1389-compact .f86tile[data-zone="party"]>.f1029-thorn-badge{left:2px!important}html body #panel .f91board.f1389-compact .f86tile[data-zone="party"]>.f1030-vamp-badge{right:2px!important}html body #panel .f91board.f1389-compact .f86tile[data-zone="party"]>.f1032-fortify-badge{left:2px!important;bottom:13px!important}html body #panel .f91board.f1389-compact .f86tile[data-zone="party"]>.f130-defense-badge{right:2px!important;bottom:13px!important}
html body #panel .f91board .f86tile[data-zone="shop"]>:is(.f1029-thorn-badge,.f1030-vamp-badge,.f1032-fortify-badge,.f130-defense-badge,.f129shield),html body #panel .f91board .f86tile[data-zone="held"]>:is(.f1029-thorn-badge,.f1030-vamp-badge,.f1032-fortify-badge,.f130-defense-badge,.f129shield){display:none!important}
html body #panel .f78arena.f10-readable .f86tile{padding-top:9px!important;padding-bottom:2px!important}
html body #panel .f78arena .f10-unit-health{top:1px!important;bottom:auto!important;left:18.5%!important;right:18.5%!important;height:6px!important;z-index:4;pointer-events:none}
.f133-taunt-outline{opacity:.5;animation:f1389-shield-pulse 3s ease-in-out infinite;pointer-events:none}
@keyframes f1389-shield-pulse{0%,100%{opacity:.5}50%{opacity:0}}
.quiet-motion .f133-taunt-outline,.f10-static .f133-taunt-outline{animation:none!important;opacity:.5!important}@media(prefers-reduced-motion:reduce){.f133-taunt-outline{animation:none!important;opacity:.5!important}}
.f1389-team-actions{display:flex;flex-wrap:wrap;gap:5px;margin:5px 0}.f1389-team-actions button{flex:1}
.f1389-result{padding:8px;border:1px solid #719b80;border-radius:9px;background:#13251f;color:#eaf5ec;display:grid;gap:5px;text-align:center}.f1389-result h3{margin:0;font-size:clamp(16px,4vw,21px)}.f1389-result p{margin:0;font-size:13px}.f1389-result .f1389-metrics{display:grid;grid-template-columns:1fr 1fr;gap:5px}.f1389-result .f1389-metrics>div{padding:6px;background:#0b1915;border-radius:5px}.f1389-result strong{display:block;font-size:clamp(16px,4vw,24px)}.f1389-result small{font-size:10px;line-height:1.2}.f1389-report-details>summary{font-size:12px;cursor:pointer;color:#b8d2bc}.f1389-report-details>.run309-report{margin-top:5px}.f1389-result + .f1389-report-details{margin:4px 0}
@media(orientation:landscape) and (min-width:700px) and (max-height:520px){html body #panel .f91board.f1389-compact:has(>.p219-army){grid-template-areas:"head head" "controls title" "shop army" "tools tools"!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;grid-template-rows:max-content max-content minmax(145px,1fr) max-content!important}}

/* Regular Arena wide layout. Compact shop rendered two visible children after
   Sunny moves into controls; force the actual 2-track grid, not the old 3. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-areas:"head head" "controls title" "shop army" "tools tools"!important;
  grid-template-columns:minmax(0,1fr) minmax(0,1.08fr)!important;
  grid-template-rows:max-content max-content minmax(145px,1fr) max-content!important;
  align-content:stretch!important;gap:3px!important;overflow-x:hidden!important;
 }
 html body #panel.f78-full .f91board.f361-arena-wide>.f86shop,html body #panel.f78-full .f91board.f361-arena-wide>.f86shop:has(.f86hold [data-zone=held]){
  grid-template-columns:minmax(0,1fr) minmax(42px,.14fr)!important;gap:3px!important;min-height:0!important;min-width:0!important;
 }
 html body #panel.f78-full .f91board.f361-arena-wide>.f86shop>.f86shoprow{grid-column:1!important;grid-row:1!important;min-width:0!important;min-height:0!important;overflow:hidden!important}
 html body #panel.f78-full .f91board.f361-arena-wide>.f86shop>.f86hold{grid-column:2!important;grid-row:1!important;min-width:0!important}
 html body #panel.f78-full .f91board.f361-arena-wide>.f86shop>.f86shoprow:is([style*="--count:6"],[style*="--count:7"],[style*="--count:8"]){grid-template-columns:repeat(4,minmax(0,1fr))!important}
 html body #panel.f78-full .f91board.f361-arena-wide>.p219-army{min-height:145px!important;min-width:0!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.f86party:not(.p219-bench){min-height:90px!important;flex:1 1 90px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.p219-bench{height:42px!important;flex:0 0 42px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f86controls,html body #panel.f78-full .f91board.f361-arena-wide .f189title{min-width:0!important;align-content:center!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f91modes{min-width:0!important;align-self:stretch!important}
 html body #panel.f78-full .f91board.f361-arena-wide :is(.f86shoprow,.f86party)>.f86tile{min-width:0!important;max-width:100%!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f86shoprow .f86tile>svg{width:min(85%,80px)!important;max-height:70%!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-bench-label{font-size:9px!important;line-height:1.1!important;white-space:normal!important}
 /* Battle header must reserve natural standings height: former fixed 27/32px
    track let standings overlap the opponent lane. Preserve native top/bottom lanes. */
 html body #panel.f78-full .f86battle.f361-arena-wide{
  grid-template-rows:max-content minmax(0,1fr) max-content!important;min-width:0!important;gap:3px!important;
 }
 html body #panel.f78-full .f86battle.f361-arena-wide>.f89head{min-height:0!important;align-self:start!important;overflow:visible!important}
 html body #panel.f78-full .f86battle.f361-arena-wide>.f86bottom{min-height:24px!important}
 html body #panel.f78-full .f86battle.f361-arena-wide .f78arena,html body #panel.f78-full .f86battle.f361-arena-wide .f78lane,html body #panel.f78-full .f86battle.f361-arena-wide .f77units{min-width:0!important;min-height:0!important}
 html body #panel.f78-full .f86battle.f361-arena-wide .f78combatlog{min-height:0!important;overflow:hidden!important;overflow-wrap:anywhere!important}
}
@media(orientation:landscape) and (min-width:700px) and (max-height:450px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){grid-template-rows:max-content max-content minmax(130px,1fr) max-content!important;gap:2px!important}
 html body #panel.f78-full .f91board.f361-arena-wide>.p219-army{min-height:130px!important;gap:2px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.f86party:not(.p219-bench){min-height:78px!important;flex:1 1 78px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.p219-bench{height:36px!important;flex:0 0 36px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.p219-bench .f86tile>svg{max-height:25px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f86controls button,html body #panel.f78-full .f91board.f361-arena-wide .f189title button{font-size:11px!important;min-height:27px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f91modes>button{min-height:31px!important;font-size:12px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f40-tip{padding:2px 4px!important;font-size:10px!important;line-height:1.15!important}
}
@media(orientation:landscape) and (min-width:700px) and (min-height:521px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){grid-template-rows:max-content max-content minmax(200px,min(48dvh,360px)) max-content!important;align-content:center!important;gap:6px!important;}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.p219-bench{height:55px!important;flex:0 0 55px!important}
}

/* Regular Arena landscape v365: keep the familiar vertical shop/army stack,
   with only the existing competitor controls in a tiny left rail. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full:has(.f361-arena-wide){padding:max(4px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(4px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left))!important;box-sizing:border-box!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-areas:"rail head" "rail shop" "rail title" "rail army" "rail controls" "rail tools"!important;
  grid-template-columns:clamp(44px,5%,56px) minmax(0,1fr)!important;
  grid-template-rows:max-content minmax(86px,1fr) max-content minmax(100px,1fr) max-content max-content!important;
  gap:3px 6px!important;align-content:stretch!important;
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head{
  display:contents!important
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f86top{
  grid-area:head;min-width:0!important;min-height:0!important;align-self:center!important;
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings{
  grid-area:rail;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;
  gap:3px!important;padding:2px 3px 2px 0!important;margin:0!important;min-width:0!important;min-height:0!important;
  overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain;scrollbar-width:thin;
  border-right:1px solid #8fa98142;align-self:stretch!important
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings>[data-scout-seat]{
  flex:0 0 auto!important;min-height:29px!important;max-width:100%!important;min-width:0!important;display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:flex-start!important;
  padding:1px 3px!important;border:0!important;border-left:2px solid #6b795f!important;border-radius:1px!important;background:transparent!important;box-shadow:none!important;
  font-size:10px!important;line-height:1.12!important;text-align:left!important;overflow:hidden!important;white-space:nowrap!important;
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings>[data-scout-seat].self{border-left-color:#f6d281!important;color:#ffe49b!important}
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings>[data-scout-seat].opp{border-left-color:#ed9a7f!important}
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings>[data-scout-seat]:focus-visible{outline:2px solid #e9d9a1!important;outline-offset:-1px}
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings :is(.p305-seatline,.p305-tier){max-width:100%!important;font-size:10px!important;min-width:0!important;line-height:1.1!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
 html body #panel.f78-full .f91board.f361-arena-wide>.f86shop{min-height:0!important;grid-template-columns:minmax(0,1fr) minmax(45px,.09fr)!important}
 html body #panel.f78-full .f91board.f361-arena-wide>.f86shop>.f86shoprow:is([style*="--count:6"],[style*="--count:7"],[style*="--count:8"]){grid-template-columns:repeat(var(--count),minmax(0,1fr))!important}
 html body #panel.f78-full .f91board.f361-arena-wide>.p219-army{min-height:100px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.f86party:not(.p219-bench){min-height:62px!important;flex:1 1 62px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.p219-bench{height:30px!important;flex:0 0 30px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.p219-bench .f86tile>svg{max-height:22px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f86controls{flex-wrap:nowrap!important;gap:3px!important;min-width:0!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f86controls .f86tools{flex-wrap:nowrap!important;gap:3px!important;min-width:0!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f189title{min-height:0!important;gap:1px!important;padding:0 3px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f40-tip{padding:1px 4px!important;font-size:10px!important;line-height:1.12!important;margin:1px 0!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f91modes>button{min-height:29px!important}
 html body #panel.f78-full .f86battle.f361-arena-wide{
  grid-template-areas:"rail head" "rail arena" "rail bottom"!important;
  grid-template-columns:clamp(44px,5%,56px) minmax(0,1fr)!important;
  grid-template-rows:max-content minmax(0,1fr) max-content!important;gap:3px 6px!important
 }
 html body #panel.f78-full .f86battle.f361-arena-wide>#f77battle{grid-area:arena;min-width:0!important;min-height:0!important}
 html body #panel.f78-full .f86battle.f361-arena-wide>.f86bottom{grid-area:bottom}
}
@media(orientation:landscape) and (min-width:700px) and (max-height:450px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-rows:max-content minmax(76px,1fr) max-content minmax(90px,1.1fr) max-content max-content!important;gap:2px 5px!important
 }
 html body #panel.f78-full .f91board.f361-arena-wide>.p219-army{min-height:90px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.f86party:not(.p219-bench){min-height:53px!important;flex:1 1 53px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.p219-bench{height:28px!important;flex:0 0 28px!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f86shoprow .f86tile>svg{width:min(85%,64px)!important;max-height:68%!important}
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.f86party:not(.p219-bench) .f86tile>svg{max-height:60%!important;width:min(78%,64px)!important}
 html body #panel.f78-full .f91board.f361-arena-wide .f91modes>button{min-height:28px!important}
}
@media(orientation:landscape) and (min-width:700px) and (min-height:521px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-rows:max-content minmax(120px,min(28dvh,220px)) max-content minmax(160px,min(34dvh,260px)) max-content max-content!important;align-content:center!important;gap:5px 8px!important
 }
 html body #panel.f78-full .f91board.f361-arena-wide .p219-army>.p219-bench{height:48px!important;flex:0 0 48px!important}
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings>[data-scout-seat]{min-height:34px!important;font-size:11px!important}
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings :is(.p305-seatline,.p305-tier){font-size:11px!important}
}

/* v365 sprite fit: earlier accessibility stylesheet fixes 52px art even
   inside short landscape cards. Reserve top room for crowns and bottom badges;
   let the art shrink to its actual available content row, not the viewport. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-army>.f86party:not(.p219-bench) .f86tile.f86tile[data-zone="party"]{
   padding:4px 2px 15px!important;min-height:0!important;justify-content:center!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-army>.f86party:not(.p219-bench) .f86tile.f86tile[data-zone="party"]>svg{
   flex:0 1 52px!important;width:min(78%,52px)!important;height:52px!important;max-height:100%!important;min-height:0!important;overflow:visible!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-bench .f86tile.f86tile[data-zone="party"]{
   padding:3px 2px 2px!important;min-height:0!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-bench .f86tile.f86tile[data-zone="party"]>svg{
   flex:0 1 28px!important;height:28px!important;width:28px!important;max-height:100%!important;min-height:0!important;overflow:visible!important
 }
}
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes{
  min-height:0!important;gap:3px!important;padding:0!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>button{
  min-height:25px!important;height:25px!important;padding:0 3px!important;line-height:1.05!important
 }
}

/* v365 bench grid: active row remains full width, bottom area becomes
   reserves 2x2 / crafting 2x2 / economy and battle. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-areas:"rail head head head" "rail shop shop shop" "rail title title title" "rail army army army" "rail label tools controls" "rail bench tools controls"!important;
  grid-template-columns:clamp(44px,5%,56px) minmax(0,1.15fr) minmax(0,.9fr) minmax(0,1fr)!important;
  grid-template-rows:max-content minmax(76px,1.25fr) max-content minmax(48px,.9fr) max-content minmax(67px,1fr)!important;gap:2px 5px!important;align-content:stretch!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide button:focus-visible{outline-offset:-2px!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.p219-army{display:contents!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-army>.f86party:not(.p219-bench){
  grid-area:army!important;height:auto!important;min-height:0!important;align-self:stretch!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-army>.p219-bench-label{
  grid-area:label!important;display:flex!important;flex-wrap:wrap!important;gap:2px!important;line-height:1!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-army>.p219-bench{
  grid-area:bench!important;width:100%!important;height:auto!important;max-width:none!important;min-height:0!important;
  display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr))!important;gap:2px!important;align-self:stretch!important;margin:0!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-bench>.f86slot{min-height:0!important;height:auto!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-bench .f86tile.f86tile[data-zone="party"]>svg{
  width:36px!important;height:36px!important;max-width:36px!important;flex:0 1 36px!important;max-height:100%!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes{
  grid-area:tools!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:minmax(0,1fr)!important;
  align-content:stretch!important;align-items:stretch!important;justify-items:stretch!important;gap:2px!important;min-height:0!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>button{
  min-width:0!important;min-height:0!important;height:auto!important;width:100%!important;padding:1px 3px!important;line-height:1!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.a106-architect{grid-column:1/-1!important;min-height:0!important;overflow:hidden!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.a106-architect svg{width:16px!important;height:16px!important;min-width:0!important;min-height:0!important;max-height:100%!important;flex:0 1 16px!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls{
  grid-area:controls!important;display:flex!important;flex-wrap:wrap!important;align-content:space-between!important;align-items:center!important;
  justify-content:space-between!important;gap:2px!important;padding:0!important;min-height:0!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f86controls .f86tools{
  flex:1 1 100%!important;flex-wrap:wrap!important;justify-content:center!important;align-items:center!important;gap:1px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f86controls .f90-battle-controls{flex:1 1 auto!important;justify-content:flex-end!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f86controls button{min-height:22px!important;padding:1px 3px!important}
}

/* v365 economy inline: economy controls next to Reverse, no duplicate buttons. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-areas:"rail head head head head" "rail shop shop shop shop" "rail title title economy economy" "rail army army army army" "rail label tools sunny gold" "rail bench tools battle battle"!important;
  grid-template-columns:clamp(44px,5%,56px) minmax(0,1.15fr) minmax(0,.9fr) minmax(36px,.25fr) minmax(0,.75fr)!important;
  padding-bottom:3px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls{display:contents!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f86tools{
  grid-area:economy!important;display:flex!important;flex-wrap:nowrap!important;justify-content:flex-end!important;align-items:center!important;gap:1px!important;min-width:0!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f86tools>button{min-width:0!important;padding:1px 2px!important;font-size:11px!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f13811-sunny{grid-area:sunny!important;align-self:center!important;justify-self:center!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>b{grid-area:gold!important;align-self:center!important;justify-self:end!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f90-battle-controls{
  grid-area:battle!important;justify-content:flex-end!important;align-self:end!important;min-width:0!important;margin:0!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f90-battle-controls button{min-height:29px!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f21-unlocks{grid-area:battle!important;align-self:end!important;justify-self:start!important;z-index:2}
}

/* v365 sunny inline: fit the whole economy strip on the Reverse row,
   keeping Battle in the reserved lower-right space. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  position:relative!important;
  grid-template-areas:"rail head head head" "rail shop shop shop" "rail title economy economy" "rail army army army" "rail label tools spare" "rail bench tools spare"!important;
  grid-template-columns:clamp(44px,5%,56px) minmax(0,1.25fr) minmax(0,1.12fr) minmax(112px,.63fr)!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls{
  grid-area:economy!important;display:flex!important;flex-wrap:nowrap!important;position:static!important;
  align-items:center!important;align-self:start!important;justify-content:flex-end!important;gap:2px!important;padding:0!important;min-width:0!important;height:27px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f86tools{
  flex:0 1 auto!important;min-width:0!important;gap:1px!important;justify-content:flex-end!important;flex-wrap:nowrap!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f13811-sunny{
  flex:0 0 22px!important;width:22px!important;min-width:22px!important;min-height:24px!important;height:24px!important;max-height:24px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f13811-sunny>svg{width:21px!important;height:21px!important;max-height:21px!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f13811-sunny>small{display:none!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>b{font-size:11px!important;flex:0 0 auto!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f21-unlocks{
  min-width:20px!important;width:20px!important;position:static!important;flex:0 0 20px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls>.f90-battle-controls{
  position:absolute!important;bottom:3px!important;right:0!important;justify-content:flex-end!important;height:29px!important;min-width:0!important
 }
}

/* v365 reverse lower-left: reserve the rail footer for team power and
   existing Reverse control. The same actual controls remain clickable. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f89head>.f89standings{
  padding-bottom:54px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f189title,
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f189title>strong,
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f189title .f1389-team-name{position:static!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f189title .f1389-team-name .f13810-power{
  position:absolute!important;left:0!important;bottom:31px!important;width:clamp(44px,5%,56px)!important;
  display:flex!important;justify-content:center!important;align-items:center!important;gap:2px!important;font-size:11px!important;white-space:nowrap!important;z-index:3
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f189title [data-command="reversearmy"]{
  position:absolute!important;left:0!important;bottom:3px!important;width:clamp(44px,5%,56px)!important;
  min-width:0!important;min-height:25px!important;height:25px!important;padding:0 1px!important;font-size:11px!important;z-index:3
 }
}

/* v365 wider bench: reserves are the dominant lower block;
   crafting consumes a compact two-by-two grid on its right. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-columns:clamp(44px,5%,56px) minmax(0,1.8fr) minmax(0,.9fr) minmax(112px,.3fr)!important;overflow-y:hidden!important;padding-bottom:5px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-bench .f86tile.f86tile[data-zone="party"]>svg{
  width:42px!important;height:42px!important;max-width:42px!important;flex:0 1 42px!important;max-height:100%!important
 }
}

/* v365 far-right craft: bench dominates lower space, architect action
   sits in its label row; compact crafting stays directly above Battle. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-areas:"rail head head head" "rail shop shop shop" "rail title economy economy" "rail army army army" "rail label architect tools" "rail bench bench tools"!important;
  grid-template-columns:clamp(44px,5%,56px) minmax(0,1.35fr) minmax(0,.95fr) minmax(145px,.7fr)!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide>.f86controls{justify-content:center!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes{
  position:static!important;padding-bottom:31px!important;grid-auto-rows:minmax(0,1fr)!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.a106-architect{
  position:absolute!important;grid-area:architect!important;inset:0!important;align-self:center!important;justify-self:end!important;
  width:auto!important;min-width:100px!important;max-width:100%!important;height:100%!important;min-height:22px!important;padding:0 4px!important;
  z-index:2
 }
}

/* v365 expanded craft scopes: the four actions retain a 2x2 area.
   Native scope choices occupy their own third column, not tiny extra rows. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-columns:clamp(44px,5%,56px) minmax(0,1.35fr) minmax(0,.95fr) minmax(190px,.7fr)!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-bench-label{min-height:22px!important;align-items:center!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes{
  grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-template-rows:repeat(6,minmax(0,1fr))!important;gap:1px 2px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>[data-command="mode-split"]{grid-column:2!important;grid-row:1/span 3!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>[data-command="mode-merge"]{grid-column:3!important;grid-row:1/span 3!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>[data-command="mode-trim"]{grid-column:2!important;grid-row:4/span 3!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>[data-command="mode-add"]{grid-column:3!important;grid-row:4/span 3!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>[data-command="split-scope-shape+color"]{grid-column:1!important;grid-row:1/span 2!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>[data-command="split-scope-shape"]{grid-column:1!important;grid-row:3/span 2!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>[data-command="split-scope-color"]{grid-column:1!important;grid-row:5/span 2!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>[data-command="scope-1"]{grid-column:1!important;grid-row:1/span 3!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>[data-command="scope-4"]{grid-column:1!important;grid-row:4/span 3!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.f206splitPreview{
  position:absolute!important;right:96px!important;bottom:3px!important;left:auto!important;width:94px!important;height:29px!important;
  min-width:0!important;min-height:0!important;max-height:29px!important;padding:0!important;margin:0!important;gap:1px!important;
  font-size:8px!important;line-height:9px!important;display:flex!important;align-items:center!important;justify-content:center!important;flex-wrap:wrap!important;overflow:hidden!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.f206splitPreview:has(>button){flex-wrap:nowrap!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.f206splitPreview>button{
  width:auto!important;min-width:0!important;min-height:0!important;height:25px!important;padding:1px!important;gap:1px!important;font-size:8px!important;flex:0 1 auto!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.f206splitPreview>button>span{width:12px!important;height:12px!important;flex:0 0 12px!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.f206splitPreview svg{width:11px!important;height:11px!important;max-width:11px!important;max-height:11px!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>:is([data-command^="scope-"],[data-command^="split-scope-"]){background:#173326aa!important;border:1px solid #7b9b6c66!important;border-radius:3px!important;font-size:11px!important;white-space:nowrap!important}
}

/* v365 architect shop: put the native Architect action at the far right
   of the shop. Reserve auto-fusion action but remove routine bench labels. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army){
  grid-template-areas:"rail head head head" "rail shop shop shop" "rail title economy economy" "rail army army army" "rail label label tools" "rail bench bench tools"!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army):has(.f91modes>.a106-architect){
  grid-template-areas:"rail head head head" "rail shop shop shop" "rail title economy economy" "rail army army army" "rail label label tools" "rail bench bench tools"!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(.f91modes>.a106-architect)>.f86shop{
  padding-left:clamp(35px,4vw,65px)!important;padding-right:clamp(128px,12vw,160px)!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.a106-architect{
  grid-area:shop!important;height:38px!important;max-height:38px!important;min-height:30px!important;width:auto!important;max-width:100%!important;min-width:0!important;
  align-self:center!important;justify-self:end!important;padding:1px 5px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.a106-architect svg{width:26px!important;height:26px!important;max-height:26px!important;flex:0 1 26px!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-bench-label{min-height:0!important;padding:0!important;margin:0!important;justify-content:flex-end!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-bench-label:not(:has(button)){display:none!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .p219-bench-label> :is(span,small){
  position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;white-space:nowrap!important
 }
}

/* v365 architect inline economy: Architect belongs to the shop ACTIONS
   row, not the shop card row. Keep the full-width centered card row. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army):has(.f40-tip){grid-template-rows:max-content minmax(76px,1.15fr) max-content minmax(48px,.85fr) max-content minmax(96px,1fr)!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(.f91modes>.a106-architect)>.f86shop{padding:2px!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(.f91modes>.a106-architect)>.f86controls{
  padding-right:clamp(105px,12vw,128px)!important;justify-content:center!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.a106-architect{
  grid-area:economy!important;height:27px!important;max-height:27px!important;min-height:0!important;min-width:0!important;max-width:clamp(105px,12vw,128px)!important;
  align-self:start!important;justify-self:end!important;padding:1px 3px!important;gap:2px!important;font-size:11px!important;white-space:nowrap!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.a106-architect>span{min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f91modes>.a106-architect svg{width:17px!important;height:17px!important;max-width:17px!important;max-height:17px!important;flex:0 1 17px!important}
}

/* v367 tiny rail: HP directly below the name, tier in the name row.
   Keep the native scout button, flash, and full accessible labels. */
@media(orientation:landscape) and (min-width:700px){
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide:has(>.p219-army),html body #panel.f78-full .f86battle.f361-arena-wide{column-gap:2px!important}
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings{
  gap:1px!important;padding-left:0!important;padding-right:0!important;padding-top:1px!important;
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings>[data-scout-seat]{
  position:relative!important;padding:1px!important;min-height:25px!important;gap:0!important;border-left-width:1px!important;
  justify-content:center!important;align-items:flex-start!important;font-size:10px!important;line-height:1!important
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings .p305-seatline{
  display:block!important;line-height:1.05!important;font-size:10px!important;white-space:nowrap!important
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings .p305-seatline>b{
  display:block!important;font-size:10px!important;line-height:1.05!important;white-space:nowrap!important;font-variant-numeric:tabular-nums!important
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings [data-scout-seat]>.p305-tier{
  position:absolute!important;top:3px!important;right:1px!important;font-size:8px!important;line-height:1!important;opacity:.85
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings [data-scout-seat]>.p305-tier-up{
  position:absolute!important;bottom:2px!important;right:1px!important;font-size:0!important;line-height:1!important
 }
 html body #panel.f78-full :is(.f91board,.f86battle).f361-arena-wide>.f89head>.f89standings [data-scout-seat]>.p305-tier-up::before{
  content:'↑';font-size:9px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f189title .f1389-team-name .f13810-power{
  font-size:10px!important;gap:1px!important
 }
 html body #panel.f78-full .f91board.f1389-compact.f361-arena-wide .f189title [data-command="reversearmy"]{
  font-size:9px!important;gap:0!important;padding:0!important;white-space:nowrap!important
 }
}
`;document.head.append(css);
// Remove non-native oversized gray outline around a native Square in replay; keep non-square equipped taunt outline.
const healthShape=f188HealthShape;f188HealthShape=function(u,shape,fill){const h=healthShape.apply(this,arguments);if(p241Corner(u)!==4||!p245Native(u)||!f113Taunt(u))return h;return h.replace(/<g fill="none" stroke="#9ca3af"[^>]*>[\s\S]*?<\/g>/,'');};
// Snapshot original ordered armies, with recorded Architect state, before combat mutates them.
const snapshots=new WeakMap(),oldResolve=f89ResolveCore;
f89ResolveCore=function(g,keep=true){if(keep&&g?.settings?.arenaMode110&&g.pairs&&f77?.g===g){try{const m=new Map();for(const pair of g.pairs){const a=pair.a,b=pair.b,players=[g.p[a],pair.ghost?{...g.p[b],board:g.p[b].prev||[],hp:999}:g.p[b]].map(p=>copy({...p,board:f183Active(p.board,g.settings.shapes),prev:[],shop:[],held:null,buildLog:null,lastBuildLog:null,run309:null}));m.set(a,{players,side:0,round:g.round,settings:copy(g.settings),seed:g.seed});if(!pair.ghost)m.set(b,{players,side:1,round:g.round,settings:copy(g.settings),seed:g.seed});}snapshots.set(g,m);}catch(e){console.warn('Matchup snapshot unavailable',e);}}return oldResolve.apply(this,arguments);};
function fallback(v,d,frames){const initial=frames?.[0]?.b;if(initial?.length!==2)return null;return {side:d.side%2,settings:{...copy(v.settings),architects06:false},round:v.round,seed:19317,neutral:true,players:initial.map(b=>({board:b.filter(u=>u.id>0).map(u=>({id:u.id,sh:u.sh,co:u.co,n:u.n||1,lv:u.lv,...f86Base(u.n||1,u.lv,u.co),flip245:u.flip245,tauntShield:u.tauntShield,reserve107:false})),tier:6,hp:100,bonus:0,prev:[],architect06:null}))};}
function rate(s,n,change,offset=0){const base=copy(s.players);if(change){const board=base[change.side].board;change.levels.forEach((lv,i)=>{const u=board[i];if(lv===u.lv)return;const prior=f86Base(u.n, u.lv,u.co),next=f86Base(u.n,lv,u.co);board[i]={...u,lv,a:Math.max(1,next.a+(u.a-prior.a)),h:Math.max(1,next.h+(u.h-prior.h))};});}let wins=0,draws=0;for(let i=0;i<n;i++){const g={p:copy(base),settings:copy(s.settings),seed:(s.seed+7919*(i+1+offset))>>>0,round:s.round,wins:[0,0],lobby89:true,phase:'recruit'};const r=FormationsArchitectCombat.fight(g,f89PairFight);let w=r.winner;if(w<0&&s.round>=18){const totals=r.frames.at(-1).b.map(b=>b.reduce((v,u)=>v+Math.max(0,u.h)+Math.max(0,u.a),0));w=totals[0]===totals[1]?(f77Rand(g)<.5?0:1):totals[0]>totals[1]?0:1;}wins+=+(w===s.side);draws+=+(w<0);}return {wins,draws,n,win:wins/n,score:(wins+draws*.5)/n};}
function candidates(s,behind){const all=[];for(const side of [s.side,1-s.side]){const board=s.players[side].board,up=(side===s.side)===behind;const start=pts(board),levels=board.map(u=>u.lv);const walk=(i,ls)=>{if(i===levels.length){const delta=Math.abs(ls.reduce((t,l)=>t+[0,1,3,9][l],0)-start);if(delta)all.push({side,levels:ls,delta});return;}for(let l=1;l<=3;l++)if(up?l>=levels[i]:l<=levels[i])walk(i+1,ls.concat(l));};walk(0,[]);}return all.sort((a,b)=>a.delta-b.delta);}
// Yield between actual battles; never block the interface for an entire batch.
async function estimate(s,onBase=()=>{},alive=()=>true){
 const pause=()=>new Promise(r=>setTimeout(r,0));let used=0;const start=performance.now();
 async function sample(n,change,progress){let wins=0,draws=0,done=0;for(let i=0;i<n&&alive();i++){const r=rate(s,1,change,i);wins+=r.wins;draws+=r.draws;done++;used++;if(progress&&(done===4||done===8||done===n))progress({wins,draws,n:done,win:wins/done,score:(wins+draws*.5)/done});await pause();}return done?{wins,draws,n:done,win:wins/done,score:(wins+draws*.5)/done}:null;}
 const base=await sample(12,null,onBase);if(!base||!alive())return null;
 if(Math.abs(base.score-.5)<=.05)return {base,gap:0,exact:true,tested:0,trials:used};
 const behind=base.score<.5,all=candidates(s,behind),sides=[s.side,1-s.side],tested=[];let best=null;
 const crossed=r=>behind?r.score>=.5:r.score<=.5;
 const consider=(c,r)=>{if(!r)return;tested.push({...c,...r});if(!crossed(r))return;const low=tested.filter(x=>x.side===c.side&&x.delta<c.delta&&!crossed(x)).sort((a,b)=>b.delta-a.delta)[0]||{score:base.score,delta:0};const gap=low.delta+(c.delta-low.delta)*Math.abs(.5-low.score)/Math.max(.0001,Math.abs(r.score-low.score));if(!best||gap<best.gap)best={gap,delta:c.delta,score:r.score,side:c.side};};
 // Screen a maximum correction per side first, then refine at smaller distances. Cap work to protect mobile responsiveness.
 for(const side of sides){const a=all.filter(c=>c.side===side);if(!a.length||!alive())continue;const extreme=a.at(-1);consider(extreme,await sample(4,extreme));}
 for(let j=0;j<4&&alive()&&performance.now()-start<20000&&used<36;j++){
  const pool=all.filter(c=>!tested.some(x=>x.side===c.side&&x.levels.join()===c.levels.join())&&(!best||c.delta<=best.delta));if(!pool.length)break;
  const target=best?best.gap:pool[Math.floor(pool.length*.6)].delta;
  const c=pool.sort((a,b)=>Math.abs(a.delta-target)-Math.abs(b.delta-target)||a.delta-b.delta)[0];
  const r=await sample(4,c);consider(c,r);
 }
 // When a crossing was found, estimate the local equivalent via interpolation. No extrapolation.
 return {base,gap:best?(behind?-best.gap:best.gap):null,behind,tested:tested.length,trials:used,bracket:best};
}
function gapLabel(r){if(r.pending)return 'Estimating matchup gap';if(r.gap===null)return r.behind?'Behind · no crossover found':'Ahead · no crossover found';const n=Number(Math.abs(r.gap).toFixed(1));return n===0?'Approximately even':`~${n} ${r.gap<0?'behind':'ahead'}`;}
const oldAfter=window.run309AfterReplay;window.run309AfterReplay=function(d,v,el,advance,frames){const handled=oldAfter?.(d,v,el,advance)||false;if(!standard(v)||v.result?.watching||!v.result)return handled;const s=snapshots.get(d.g)?.get(d.side)||fallback(v,d,frames);if(!s)return handled;const target=el.querySelector('.run309-round')||el.querySelector('.f78result');if(!target)return handled;const report=target.querySelector('.run309-report'),cont=target.querySelector('.run309-continue');const r=v.result,win=r.winner<0?'Draw':r.winner===d.side%2?'Victory':'Defeat';const box=document.createElement('section');box.className='f1389-result';box.innerHTML=`<h3>${win} · ${r.damage||0} damage</h3><div class="f1389-metrics"><div><small>Estimated win chance</small><strong data-win>…</strong></div><div><small>Matchup effectiveness gap</small><strong data-gap>…</strong></div></div><small data-note>${s.neutral?'Neutral replay estimate · Architect effects not reconstructed':'Simulated pre-battle matchup · Architect effects included'}</small>`;if(report){const details=document.createElement('details');details.className='f1389-report-details';const summary=document.createElement('summary');summary.textContent='Battle details';details.append(summary,report);target.prepend(box);box.after(details);const analyze=[...target.querySelectorAll('button')].find(b=>b.textContent==='Analyze Matchup');if(analyze)details.append(analyze);}else target.replaceChildren(box);const round=v.round,alive=()=>f77===d&&f86View()?.id===v.id&&f86View()?.round<=round+1;const update=b=>{if(alive()){d.f1389Last={win:b.win,gap:null,behind:b.score<.5,round,pending:true};if(box.isConnected){box.querySelector('[data-win]').textContent=Math.round(b.win*100)+'%';box.querySelector('[data-gap]').textContent='Calculating…';box.querySelector('[data-note]').textContent=b.n+' replay trials so far';}}};setTimeout(()=>{if(!alive())return;estimate(s,update,alive).then(result=>{if(!result||!alive())return;d.f1389Last={win:result.base.win,gap:result.gap,behind:result.behind,round};if(box.isConnected){box.querySelector('[data-win]').textContent=Math.round(result.base.win*100)+'%';box.querySelector('[data-gap]').textContent=gapLabel(result);box.querySelector('[data-note]').textContent=(s.neutral?'Neutral estimate; Architect effects omitted. ':'')+(result.gap===null?'No even point found in sampled evolution changes.':'Comparable normal recruits to reach 50% outcome · sampled estimate.')+' · '+result.base.n+' baseline trials';}}).catch(e=>{if(alive()){box.querySelector('[data-gap]').textContent='Unavailable';box.querySelector('[data-note]').textContent='Matchup simulation unavailable';}console.warn(e);});},0);return handled;};
window.FormationsMatchupEffectiveness=Object.freeze({rate,candidates,estimate,gapLabel});
})();
