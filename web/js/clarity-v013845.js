/* Simple live team summaries and replay-only HP presentation. */
function f845TeamPlain(b,settings){
 const lesser={furyengine:'Companion attacks charge the commander’s next hit.',sunderingblade:'The commander cuts through enemy protection.',redricochet:'The commander’s ricochets hit harder and pierce armor.',crown:'The commander opens battle with stronger strikes.',pulseengine:'Companion attacks help the commander attack sooner.',flurryengine:'The commander’s successive strikes grow stronger.',stormrelay:'Companion follow-up strikes charge the commander’s lightning.',goldshuriken:'Repeated damaging strikes trigger a bonus ricochet.',lunarsanctuary:'Companion damage strengthens the commander’s protection aura.',tidalbastion:'Splash damage builds the commander’s armor.',azurefort:'Splash damage taken by the commander shields its companions.',tide:'The Ninja Star and Lightning Bolt strengthen each other’s splash and collateral attacks.'};
 const greater={infernoengine:'Charged hits add a follow-up strike.',ruptureengine:'Charged hits also splash nearby enemies.',sunderingbarrage:'Repeated hits pierce more armor.',shatteringblade:'Splash also pierces armor.',blazingricochet:'Direct strikes charge ricochets.',amethystricochet:'Ricochets also splash nearby enemies.',imperialcrown:'The opening attack adds a follow-up strike.',cataclysmcrown:'Opening strikes also splash.',combustionengine:'Cadence charges strengthen the next hit.',cascadeengine:'Cadence charges enhance splash.',infernalflurry:'Successive hits pierce more armor.',emeraldflurry:'Follow-up hits also damage nearby enemies.',thunderfirerelay:'Charged lightning pierces armor.',tempestrelay:'Charged lightning jumps to an extra enemy.',blazingshuriken:'Bonus ricochets pierce armor.',emeraldshuriken:'Bonus ricochets also splash.',obsidiansanctuary:'Prevented damage charges splash.',livingsanctuary:'Prevented damage heals companions.',amethystbastion:'Gaining armor charges splash.',livingbastion:'Gaining armor also shields companions.',obsidianfortress93:'Intercepting damage charges splash.',emeraldfortress:'Intercepting damage heals companions.',amethystconstellation:'Shared targets take extra damage from the next allied hit.',emeraldconstellation:'Shared targets release splash.'};
 const hiddenPlain={eclipse:'Allied counters heal the commander and excess healing flows to nearby allies.',blood:'Excess lifesteal becomes armor for the linked recruits.',harvest:'The commander strengthens its shared ally powers.',solar:'The companions join the commander’s opening attack.',horizon:'The commander borrows damage reduction and ricochet from its companions.',prism:'The commander borrows multihit and lifesteal from its companions.',thunder:'The commander strengthens its companions’ collateral attacks.',sacred:'Healing briefly strengthens allied attacks.',thorn:'Allied multihits hit harder against enemies wounded by the commander’s counters.',obsidian:'Prevented damage strengthens the commander’s next counterattack.',grove:'Linked allies take less damage.',venom:'Repeated hits against the same enemy grow stronger and pierce more armor.',amber:'Repeated damaging strikes release nearby splash.',divine:'The commander heals and cleanses companions when they are badly hurt.',communion:'Companions share the commander’s lifesteal.',midnight:'Enemies hit by both splash and lightning take more damage from the next allied direct hit.',crimson:'Chain lightning hits harder and pierces armor as it jumps.',circuit:'Hitting different enemies charges an extra lightning jump.',moonmercy:'The commander turns prevented damage into healing for a weak companion.',eclipsedblade:'Follow-up hits deal extra damage to wounded enemies.',rootheart:'Living companions deal stronger direct damage while linked to the commander.',spectralbastion:'Taking damage shields the commander’s weakest living companion.',astralfortress:'The commander heals when absorbing damage for allies.',prismaticpulse:'Companion attacks charge the commander’s next direct hit.'};
 if(!hfFullEligible(b,f183Limit(settings.shapes)))return 'Fill your combat slots to activate a complete formation.';
 const a=settings.arcane110!==false?p261Find(b)[0]:null;
 if(a){const branch=HF93_BY_KEY.get(a.key),hidden=HF94_BY_KEY.get(a.key);let t=lesser[a.key]|| (branch?`${lesser[branch[0]]} ${greater[a.key]||branch[4]}`:hiddenPlain[a.key]|| (hidden?hidden[4]:P261_ARC.find(d=>d[0]===a.key)?.[6])||'The commander and its companions share a special ability.');return t.replace(/\b\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)*%/g,'a portion').replace(/\b(?:up to|capped at)\s+[^.;]+/gi,'').replace(/\s+([.,;])/g,'$1')+' Keep companions alive to maintain its strength.';}
 const preview=FormationsHybridVisual.preview(b,f183Limit(settings.shapes)),info=preview.find(u=>u.hfVisual8?.commander)?.hfVisual8||preview.find(u=>u.hfVisual8)?.hfVisual8;
 return ({uniform:'Matching shapes strengthen their own shape abilities.',alternating:'The center commander has a stronger shape ability.',up:'The commander shares its shape ability with the other recruits.',down:'The commander inherits shape abilities from the other recruits.',pyramid:'The center commander shares its shape ability outward.'})[info?.kind]||'No special shape formation is active. Your recruits still use their own abilities and natural color interactions.';
}
(()=>{
 const resolve=f89ResolveCore;f89ResolveCore=function(g,keep=true){if(keep)g.f845BeforeHP={round:g.round,hp:g.p.map(p=>p.hp)};return resolve.apply(this,arguments);};
 const view=f77View;f77View=function(g,s){const v=view.apply(this,arguments);if(v.phase==='battle'&&g.f845BeforeHP?.round===g.round)v.f845BeforeHP=g.f845BeforeHP;return v;};
 const head=f86Head;const stamp=v=>String(v.id)+':'+v.round;
 f86Head=function(v){const hp=v.f845BeforeHP?.hp;if(v.phase==='battle'&&hp&&f77?.f845Revealed!==stamp(v)){return head.call(this,{...v,me:{...v.me,hp:hp[f77.side]??v.me.hp},other:{...v.other,hp:hp[v.other.i]??v.other.hp},standings:v.standings.map(x=>({...x,hp:hp[x.i]??x.hp}))});}return head.apply(this,arguments);};
 window.FormationsRevealBattleHP=(d,v)=>{d.f845Revealed=stamp(v);const live=document.querySelector('.f86battle .f89head');if(!live)return;const tmp=document.createElement('div');tmp.innerHTML=head(v);for(const sel of ['.f86top>b:first-child','.f86round','.p305-rival']){const a=live.querySelector(sel),b=tmp.querySelector(sel);if(a&&b)a.innerHTML=b.innerHTML;}for(const a of live.querySelectorAll('[data-scout-seat]')){const b=tmp.querySelector(`[data-scout-seat="${a.dataset.scoutSeat}"]`);if(b){a.classList.toggle('out',b.classList.contains('out'));const x=a.querySelector('.p305-seatline b'),y=b.querySelector('.p305-seatline b');if(x&&y)x.textContent=y.textContent;}}};
 const css=document.createElement('style');css.textContent=`
 html body #panel .f1389-compact .f86controls [data-command="freeze"]{min-width:64px!important;white-space:nowrap!important;flex:0 0 auto!important}
 html body #panel .f1389-compact .f86shoprow{box-sizing:border-box!important;min-width:0!important;max-width:100%!important;position:relative!important}
 html body #panel .f1389-compact .f86shoprow>.f12-ice-label{position:absolute!important;top:0!important;right:0!important;max-width:100%;pointer-events:none!important;font-size:8px!important;padding:1px 3px!important}
 html body #panel .f1389-compact .f86shoprow .f86tile>.f830-role{display:block!important;flex:0 0 auto!important;white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(9px,2.4vw,12px)!important;line-height:1.1!important;max-width:100%!important}
 html body #panel .f1389-compact .f86shoprow .f86tile:has(.f830-role)>svg{max-height:48%!important;min-height:0!important}
 @media (orientation:portrait) and (max-height:640px){html body #panel .f91board.f1389-compact:has(.f86shoprow[style*="--count:6"]),html body #panel .f91board.f1389-compact:has(.f86shoprow[style*="--count:7"]){grid-template-rows:max-content minmax(190px,1.1fr) max-content max-content max-content minmax(145px,1fr)!important;overflow-y:auto!important}html body #panel .f1389-compact:has(.f86shoprow[style*="--count:6"])>.f86shop,html body #panel .f1389-compact:has(.f86shoprow[style*="--count:7"])>.f86shop{min-height:190px!important}}
 .f845-team-plain{margin:4px 0 9px!important;font-size:14px!important;line-height:1.35!important;color:#e9e6cd!important}
 .f159celebration .f159words small,.f159celebration .f159others{display:none!important}
 `;document.head.append(css);
})();

// Clear recruit selection before a successful action redraws the Arena.
(()=>{
 const send=f86Send;
 const mutations=new Set(['adjustshape','architectpower','browntrio','buy','buyat','buyheld','colormix','colorsplit','confirmfusion','discardheld','flipteam','fuse','freeze','heldat','hold','move','optimizeorder','partycombine','reversearmy','roll','sell','shield','shoparmymerge','shopcombine','splitrandom','tier','ready']);
 f86Send=function(m){
  const d=f77;
  if(!d||!mutations.has(m?.act))return send.apply(this,arguments);
  const prior={selected:d.selected,p305Selected:d.p305Selected,p289Selected:d.p289Selected,toolPicks:d.toolPicks,toolMode:d.toolMode};
  Object.assign(d,{selected:-1,p305Selected:null,p289Selected:null,toolPicks:[],toolMode:''});
  const ok=send.apply(this,arguments);
  if(f77!==d)return ok;
  if(ok===false){Object.assign(d,prior);return ok;}
  // Guests wait for an authoritative state update; remove the old visual state immediately.
  if(!f77Host()){
   for(const el of document.querySelectorAll('.f86 [data-zone]')){el.classList.remove('p305-selected','f91chosen','f91eligible');delete el.dataset.pick;}
   const root=document.querySelector('.f91board');if(root)root.dataset.toolMode='';
   for(const el of document.querySelectorAll('.f91modes [data-command^=mode-]'))el.setAttribute('aria-pressed','false');
   for(const el of document.querySelectorAll('.f91modes [data-command^=scope-]'))el.remove();
   p305SelectionPaint();p289PriceBar();
  }
  return ok;
 };
})();

// Keep the title, visible info glyph, power, and Reverse on a single line.
(()=>{const css=document.createElement('style');css.id='f49-title-fit';css.textContent=`
html body #panel .f91board .f189title:has(>strong){display:flex!important;align-items:center!important;flex-wrap:nowrap!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;gap:3px!important}
html body #panel .f91board .f189title:has(>.f40-tip){flex-wrap:wrap!important}
html body #panel .f91board .f189title>strong{flex:1 1 0%!important;width:0!important;min-width:0!important;max-width:100%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
html body #panel .f91board .f189title>strong>.a08-formation-name{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:3px!important;width:100%!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;white-space:nowrap!important;overflow:hidden!important}
html body #panel .f91board .f189title .f13810-name{flex:1 1 0%!important;min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;text-align:left!important}
html body #panel .f91board .f189title :is(.f13810-info,.f13810-power){flex:0 0 auto!important;white-space:nowrap!important;overflow:visible!important}
html body #panel .f91board .f189title>:is([data-command=reversearmy],.p281-flip){flex:0 0 auto!important;white-space:nowrap!important;margin:0!important}
`;document.head.append(css);})();
