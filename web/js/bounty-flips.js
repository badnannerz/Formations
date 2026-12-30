/* Tactical-only alternate shape roles. No Arena or Expedition engine access. */
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),N=7,fields=['hp','attack','defense','crit','ability','accuracy','evasion'];
const row=(name,description,hp,attack,defense,crit,move,range,accuracy,evasion,g)=>Object.freeze({name,description,hp,attack,defense,crit,move,range,accuracy,evasion,growth:Object.freeze(Object.fromEntries(fields.map((k,i)=>[k,g[i]])))});
const profiles=Object.freeze([null,
 row('Ring','First Guard · reduces the first landed direct or collateral strike.',24,7,3,8,3,1,93,17,[.45,.48,.52,.38,.66,.48,.48]),
 row('Lens','Expose · outer enemy loadout slots take more damage while a Lens lives.',22,7,2,10,3,1,96,12,[.40,.58,.35,.45,.70,.60,.32]),
 row('Inverted Triangle','Opening Ward · personal and nearby allies receive a one-use guard.',28,6,4,7,2,1,93,9,[.68,.37,.61,.22,.70,.45,.30]),
 row('Diamond','Healthy Fury · damage is strongest while healthy.',24,9,2,12,3,1,91,13,[.42,.72,.35,.54,.48,.45,.40]),
 row('Shield','Barrage Guard · successive landed hits in an attack do less damage.',29,6,4,6,2,1,92,8,[.73,.35,.68,.22,.60,.42,.25]),
 row('Three-point Star','Bleed · landed direct strikes add wounds; active wounds reduce healing.',22,8,2,12,3,1,94,16,[.42,.62,.30,.48,.74,.55,.48]),
 row('Heptagon','Chain Mend · actual incoming HP loss heals nearby wounded allies.',25,6,3,6,3,1,94,11,[.66,.37,.50,.24,.79,.51,.33]),
 row('Four-point Star','Thorns · returns a portion of actual incoming direct HP loss.',28,7,4,8,2,1,91,7,[.69,.44,.65,.28,.69,.39,.22]),
 row('Crown','Shelter · protects the weakest other living teammate from splash.',24,6,3,12,4,1,95,26,[.55,.40,.48,.49,.68,.55,.68]),
 row('Decagon','Last Fury · strongest wounded living Decagon increases team offense.',26,8,2,12,4,1,92,18,[.55,.59,.37,.49,.70,.48,.53])
]);
const live=m=>m.units.filter(v=>v.hp>0),dist=(a,b)=>Math.abs(a%N-b%N)+Math.abs(Math.floor(a/N)-Math.floor(b/N));
function strength(u,shape){if(!u?.flipped229)return 0;let k=u.shape===shape?(u.mastery229===true&&u.wing221&&u.ability220===shape?1.35:1):0;if(u.wing221&&u.ability220===shape&&u.shape!==shape)k=Math.max(k,.45);return k;}
function numerical(u,shape,stats){return strength(u,shape)*(1+stats(u).ability*.035);}
function strongest(m,side,shape,stats,qualify=()=>true){return Math.max(0,...live(m).filter(u=>u.side===side&&qualify(u)).map(u=>numerical(u,shape,stats)));}
function outer(m,u){const locked=m.lockedFormation227?.[u.side]?.members,ids=locked?.length?locked:m.units.filter(v=>v.side===u.side).map(v=>v.id);return ids.length>=2&&(ids[0]===u.id||ids.at(-1)===u.id);}
function attackScale(m,a,b,stats){const diamond=.22*numerical(a,4,stats)*clamp((a.hp-.35)/.65,0,1),decagon=Math.max(0,...live(m).filter(v=>v.side===a.side).map(v=>.26*numerical(v,10,stats)*(1-v.hp))),expose=outer(m,b)?Math.min(.28,.18*strongest(m,a.side,2,stats)):0;return {diamond:Math.min(.35,diamond),decagon:Math.min(.36,decagon),expose,scale:(1+Math.min(.35,diamond))*(1+Math.min(.36,decagon))*(1+expose)};}
function weakestOther(m,source,stats){return live(m).filter(v=>v.side===source.side&&v.id!==source.id).sort((a,b)=>a.hp*stats(a).hp-b.hp*stats(b).hp||a.id-b.id)[0];}
function crownGuard(m,target,stats){return Math.min(.45,.28*strongest(m,target.side,9,stats,v=>v.id!==target.id&&weakestOther(m,v,stats)?.id===target.id));}
function state(u){if(!u.flipState229)u.flipState229={};return u.flipState229;}
function cloneState(u){const old=u?.flipState229;if(!old)return undefined;return {ringUsed:!!old.ringUsed,wardUsed:!!old.wardUsed,bleed:Array.isArray(old.bleed)?old.bleed.map(w=>({remaining:w.remaining,ticks:w.ticks})):[]};}
// Call only for a landed incoming strike. First guards are consumed once;
// mastery boosts numerical strength, never trigger multiplicity.
function incoming(m,a,b,{kind='hit',landed=0,stats,sight}){const v=b.flipState229||{};let ring=0,ward=0,shield=0,crown=0;
 const r=numerical(b,1,stats);if(r&&!v.ringUsed){ring=Math.min(.62,.45*r);state(b).ringUsed=true;}
 if(!v.wardUsed){const own=.24*numerical(b,3,stats),near=.15*strongest(m,b.side,3,stats,x=>x.id!==b.id&&dist(x.tile,b.tile)<=1&&(!sight||sight(m,x.tile,b.tile)));ward=Math.min(.42,Math.max(own,near));if(ward>0)state(b).wardUsed=true;}
 if(kind==='hit'&&landed>0)shield=Math.min(.42,.22*numerical(b,5,stats)*Math.min(1.5,landed));
 if(kind==='splash')crown=crownGuard(m,b,stats);
 return {ring,ward,shield,crown,scale:(1-ring)*(1-ward)*(1-shield)*(1-crown)};
}
function bleedStacks(u){return Array.isArray(u?.flipState229?.bleed)?u.flipState229.bleed.filter(w=>w.remaining>0&&w.ticks>0):[];}
function healScale(u){return 1-Math.min(.18,.03*bleedStacks(u).length);}
function addBleed(a,b,hpLoss,stats){const n=numerical(a,6,stats);if(!n||!hpLoss||b.hp<=0)return 0;const st=state(b),list=bleedStacks(b),cap=.20*stats(b).hp,room=Math.max(0,cap-list.reduce((n,w)=>n+w.remaining,0)),add=Math.min(room,hpLoss*Math.min(.24,.12*n));if(add<=0)return 0;if(list.length<6)list.push({remaining:add,ticks:2});else{const w=list[list.length-1];w.remaining+=add;w.ticks=2;}st.bleed=list;return add;}
// Advance each wound one tick per actual victim action; no free damage on preview,
// no recursive effects, HP damage can defeat a recruit before they act.
function tickBleed(u,stats){const list=bleedStacks(u);if(!list.length||u.hp<=0)return 0;const before=u.hp,D=stats(u);let amount=0;for(const w of list){const pay=w.remaining/w.ticks;amount+=pay;w.remaining-=pay;w.ticks--;}u.hp=clamp(before-amount/D.hp,0,1);state(u).bleed=list.filter(w=>w.remaining>1e-8&&w.ticks>0);return (before-u.hp)*D.hp;}
function afterHit(m,a,b,hpLoss,kind,{stats,sight,emit}){if(hpLoss<=0)return {bleed:0,heal:0,thorns:0};let bleed=0,heal=0,thorns=0;
 if(kind==='hit')bleed=addBleed(a,b,hpLoss,stats);
 const chain=numerical(b,7,stats);if(chain&&b.hp>0){const budget=hpLoss*Math.min(.36,.21*chain),targets=live(m).filter(v=>v.side===b.side&&v.id!==b.id&&v.hp<1&&dist(v.tile,b.tile)<=2&&(!sight||sight(m,b.tile,v.tile))).sort((x,y)=>dist(x.tile,b.tile)-dist(y.tile,b.tile)||x.hp-y.hp||x.id-y.id).slice(0,2);for(const v of targets){const before=v.hp,D=stats(v),actual=Math.min((1-before)*D.hp,budget/targets.length)*healScale(v);v.hp=clamp(before+actual/D.hp,0,1);heal+=actual;if(actual>0)emit?.({kind:'chainHeal',actor:b.id,target:v.id,before,hp:v.hp,actorHP:b.hp,damage:0,heal:actual,missed:false,critical:false,blocked:false});}}
 if(kind==='hit'&&a.hp>0){const thorn=numerical(b,8,stats),before=a.hp,S=stats(a);thorns=Math.min(before*S.hp,hpLoss*Math.min(.31,.18*thorn));if(thorns>0){a.hp=clamp(before-thorns/S.hp,0,1);emit?.({kind:'thorns',actor:b.id,target:a.id,before,hp:a.hp,actorHP:b.hp,damage:thorns,missed:false,critical:false,blocked:false});}}
 return {bleed,heal,thorns};}
function buffInfo(m,u,stats){const b=attackScale(m,u,u,stats),s=u.flipState229||{};return {diamond:b.diamond,decagon:b.decagon,exposed:outer(m,u)?Math.min(.28,.18*strongest(m,1-u.side,2,stats)):0,ringReady:!s.ringUsed&&strength(u,1)>0,wardReady:!s.wardUsed&&(strength(u,3)>0||strongest(m,u.side,3,stats,v=>v.id!==u.id&&dist(v.tile,u.tile)<=1)>0),crownGuard:crownGuard(m,u,stats),bleedStacks:bleedStacks(u).length,bleedPending:bleedStacks(u).reduce((n,w)=>n+w.remaining,0),healReduction:1-healScale(u)};}
window.FormationsBountyFlips229=Object.freeze({profiles,strength,numerical,attackScale,incoming,afterHit,healScale,tickBleed,bleedStacks,cloneState,buffInfo});
})();
