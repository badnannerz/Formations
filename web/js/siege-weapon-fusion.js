/* Experimental Siege Bridge fusion catalog. Not loaded by the live game. */
(function(root){
'use strict';
function createFusionCatalog(){
 const kinds=Object.freeze(["blade","hammer","lance","daggers","staff","focus"]),colors=Object.freeze(["Red","Yellow","Blue","White","Black","Brown"]);
 const names={blade:"Blade",hammer:"Hammer",lance:"Lance",daggers:"Daggers",staff:"Staff",focus:"Focus"};
 const specialization={blade:{damagePct:12},hammer:{hpPct:12},lance:{rangePct:12},daggers:{ratePct:15},staff:{healPct:15},focus:{spellPct:15}};
 // Each row is a different primary; columns follow kinds, including same-class specialization.
 const pairs=[
 [["Executioner","execute","After a direct basic, deal a capped bonus to an enemy hero already below 35% HP."],["Bulwark Blade","counter_strike","Taking enemy hero HP damage primes your next basic."],["Longsword","far_edge","A basic launched near maximum reach gains bonus damage."],["Twin Edge","followup","Every third connected basic primes a quick follow-up hit."],["Life Blade","combat_medic","Direct basic damage stores healing for your next ally support."],["Spellblade","spellblade","Casting a class ability primes the next direct basic."]],
 [["Warhammer","heavy_counter","After guarding an enemy hit, your next direct basic gains force."],["Fortress Hammer","brace","Repeated incoming hero hits build a temporary shield."],["Pike Hammer","intercept","A long-range hit on an enemy approaching an ally grants that ally guard."],["Flurry Hammer","stagger","Repeated direct hits on the same hero briefly slow them."],["Sanctuary Hammer","overheal","Excess genuine healing becomes a capped temporary shield."],["Runic Hammer","spell_guard","An effective class cast grants a brief shield based on its actual effect."]],
 [["Great Lance","piercing_thrust","A maximum-reach hit pierces an aligned enemy hero."],["Sentinel Lance","keep_away","A close enemy hero hit grants a brief retreat speed boost."],["Long Lance","range_master","Connected long shots temporarily extend basic reach."],["Repeater Lance","ranged_salvo","Consecutive long shots release a capped extra projectile."],["Great Lance","moving_charge","Movement charges the next connected direct basic."],["Arc Lance","arcane_tip","Effective class casts empower the next long shot."]],
 [["Razor Daggers","bleed","The third consecutive hit marks the enemy with a bounded bleed."],["Guard Daggers","duelist_guard","Consecutive hits build a brief self shield."],["Throwing Daggers","skirmish","Movement after a connected basic briefly extends reach."],["Tempest Daggers","rapid_combo","A completed same-hero combo refunds part of basic cooldown."],["Mercy Daggers","renewal","A completed combo renews your weakest nearby injured ally."],["Spark Daggers","chain_charge","Movement and connected basics charge a chain strike."]],
 [["Battle Staff","battle_mend","Genuine ally healing primes the next basic against a hero."],["Ward Staff","ward_mend","Effective ally healing grants a brief damage guard."],["Battle Staff","cast_projectile","An effective class cast releases an extra projectile at a nearby enemy hero."],["Tempo Staff","healing_tempo","Connected basics reduce the next defensive class cooldown by a bounded amount."],["Life Staff","triage","A genuine heal on an ally below half HP adds a small bonus heal."],["Echo Staff","support_echo","A genuine class heal creates a delayed smaller follow-up heal."]],
 [["Burst Focus","detonation","A class hit marks a hero for your next direct basic to detonate."],["Aegis Focus","reactive_cast","After taking hero damage, the next effective class cast grants guard."],["Prism Focus","long_cast","An effective class hit at long range gains a bounded bonus."],["Tempo Focus","spell_haste","Consecutive connected basics refund part of a regular class cooldown."],["Renewal Focus","spell_renewal","Effective class damage restores a small amount to the weakest injured ally."],["Arch Focus","spell_resonance","Alternating effective attack and defense class casts primes bonus effectiveness."]]
 ];
 const greater=[
 {id:"cleave",label:"Crescent Release",target:"direction",cooldownMs:24000,description:"Release a short directional cleave against enemy heroes."},
 {id:"bastion",label:"Bastion",target:"self",cooldownMs:30000,description:"Gain a brief shield and guard."},
 {id:"piercing_volley",label:"Piercing Volley",target:"direction",cooldownMs:24000,description:"Launch a long piercing projectile."},
 {id:"quickstep",label:"Quickstep",target:"direction",cooldownMs:22000,description:"Dash a short distance and prime the next direct basic."},
 {id:"sanctuary",label:"Sanctuary",target:"ally",cooldownMs:28000,description:"Heal and briefly shield a selected injured ally."},
 {id:"overcharge",label:"Overcharge",target:"self",cooldownMs:30000,description:"Empower the next effective regular class ability."}
 ];
 const greaterStyles={
 blade:{prefix:"Rending",rider:"rend",description:"Damaging actives gain 3 damage; other actives slash the nearest enemy hero within 8 reach for 3."},
 hammer:{prefix:"Bulwark",rider:"guard",description:"Casting grants a 4 HP shield for 2s; Bastion instead grants 4 additional shield HP."},
 lance:{prefix:"Farreach",rider:"reach",description:"Directional attacks and Sanctuary gain 25% reach; Quickstep travels 25% farther. Overcharge has a longer empowerment window."},
 daggers:{prefix:"Fleet",rider:"haste",description:"Casting grants 20% movement speed for 1.5s."},
 staff:{prefix:"Merciful",rider:"mercy",description:"Casting restores up to 4 HP to the lowest-health other injured ally within 24 reach."},
 focus:{prefix:"Runic",rider:"tempo",description:"Casting refunds up to 1s of your longest remaining regular class cooldown."}
 };
 function greaterVariant(primary,third){
  const a=greater[kinds.indexOf(third.kind)],style=greaterStyles[primary.kind];
  const range={cleave:12,piercing_volley:32,sanctuary:24,quickstep:10}[a.id]||0;
  return {...a,label:style.prefix+" "+a.label,variant:primary.kind+":"+third.kind,rider:style.rider,range:range*(style.rider==="reach"?1.25:1),primeMs:style.rider==="reach"&&a.id==="overcharge"?5000:4000,color:third.color,description:a.description+" "+style.description+" "+({Red:"Red: main active potency +20%.",Yellow:"Yellow: first effective result echoes 30% after 0.5s, capped at 6, shared 8s cooldown.",Blue:"Blue: first effective result splashes 25% to one nearby hero, capped at 5."}[third.color]||""),colorEffect:colorEffects[third.color]};
 }
 const named={Red:"Red",Yellow:"Yellow",Blue:"Blue",White:"White",Black:"Black",Brown:"Brown","Red+Yellow":"Orange","Yellow+Blue":"Green","Red+Blue":"Purple","White+Brown":"Spectral","White+Black":"Astral","Black+Brown":"Umbral","Red+White":"Pink","Yellow+Black":"Olive","Blue+Brown":"Casal","Red+Yellow+Yellow":"Amber","Yellow+Yellow+Blue":"Chartreuse","Yellow+Blue+Blue":"Cyan","Red+Red+Yellow":"Vermillion","Red+Red+Blue":"Magenta","Red+Blue+Blue":"Indigo"};
 const tertiary=Object.freeze(["Amber","Chartreuse","Cyan","Vermillion","Magenta","Indigo"]);
 const wingToken="@wing";
 const validPath=ids=>Array.isArray(ids)&&ids.length<=3&&ids.every((id,i)=>validIngredient(id)||(i===2&&id===wingToken));
 const colorEffects={Red:"direct effectiveness",Yellow:"attack tempo or bounded spell echo",Blue:"splash",White:"sustain",Black:"wounds",Brown:"durability"};
 const key=(kind,color)=>kind+":"+color;
 const validIngredient=x=>typeof x==="string"&&x.split(":").length===2&&kinds.includes(x.split(":")[0])&&colors.includes(x.split(":")[1]);
 const baseWeapons=Object.freeze(kinds.flatMap(kind=>colors.map(color=>Object.freeze({id:key(kind,color),kind,color,label:color+" "+names[kind]}))));
 function resolve(ids){
  if(!validPath(ids)||ids.length<1)return null;
  const wingFinish=ids[2]===wingToken;
  const parts=ids.filter(validIngredient).map(id=>{const [kind,color]=id.split(":");return {kind,color};}),primary=parts[0],secondary=parts[1],third=parts[2];
  const components=Object.fromEntries(colors.map(c=>[c,parts.filter(x=>x.color===c).length]));
  const colorKey=colors.flatMap(c=>Array(components[c]).fill(c)).join("+");
  const distinct=colors.filter(c=>components[c]>0).join("+");
  const hue=named[colorKey]??named[distinct]??colorKey;
  const evolution=ids.length===3?(tertiary.includes(hue)?"greater":"wing"):ids.length===2?"specialized":"base";
  const pair=secondary?pairs[kinds.indexOf(primary.kind)][kinds.indexOf(secondary.kind)]:null;
  const passive=pair?{id:pair[1],label:pair[0],description:pair[2],colorEffect:colorEffects[secondary.color],power:evolution==="wing"?1.5:1}:null;
  const bonuses={};for(let i=1;i<parts.length;i++)for(const [stat,v] of Object.entries(specialization[parts[i].kind]))bonuses[stat]=(bonuses[stat]||0)+v*(i===1?1:.5);
  const active=evolution==="greater"&&third?greaterVariant(primary,third):null;
  return {id:ids.join(">"),ingredients:[...ids],primary:primary.kind,tier:ids.length,evolution,hue,components,label:hue+" "+(evolution==="greater"?"Greater "+names[primary.kind]:evolution==="wing"?"Wing "+names[primary.kind]:pair?pair[0]:names[primary.kind]),bonuses,passive,active};
 }
 function options(ids=[],gold=0,{available=true,practice=false}={}){
  if(!validPath(ids)||ids.length>=3||!Number.isFinite(gold)||gold<0)return [];
  const cost=practice?0:[15,50,100][ids.length];
  const choices=ids.length===2?[...baseWeapons,{id:wingToken,label:"Evolve to Wing"}]:baseWeapons;
  return choices.map(w=>({ingredient:w.id,label:w.label,cost,ok:available&&gold>=cost,reason:!available?"Return to base to shop.":gold<cost?"Not enough gold.":"",result:resolve([...ids,w.id])}));
 }
 function buy(ids,gold,ingredient,context={}){
  if(!validIngredient(ingredient)&&ingredient!==wingToken)return null;
  const option=options(ids,gold,context).find(o=>o.ingredient===ingredient);
  if(!option?.ok)return null;
  return {ingredients:option.result.ingredients,gold:gold-option.cost,weapon:option.result};
 }
 return Object.freeze({kinds,colors,tertiary,wingToken,baseWeapons,resolve,options,buy});
}
const catalog=createFusionCatalog();
if(typeof module==='object'&&module.exports)module.exports=catalog;
else root.FormationsWeaponFusion=catalog;
})(typeof window==='object'?window:globalThis);
