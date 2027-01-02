/* Experimental Siege Bridge fusion catalog. Not loaded by the live game. */
(function(root){
'use strict';
function createFusionCatalog(){
 const kinds=Object.freeze(["blade","hammer","lance","daggers","staff","focus"]),colors=Object.freeze(["Red","Yellow","Blue","White","Black","Brown"]);
 const names={blade:"Blade",hammer:"Hammer",lance:"Lance",daggers:"Daggers",staff:"Staff",focus:"Focus"};
 const primaryStats={
 blade:"+32% basic damage · −5% HP · −15% ability damage · −20% healing · −15% shields",
 hammer:"+28% HP, +3 HP · −15% attack speed & ability damage · +25% self-shields",
 lance:"+32% basic reach · +12% movement · −12% basic damage",
 daggers:"+65% attack speed (up to +30% more on hits) · +18% movement · −12% HP · −5% basic damage · −20% ability damage · −65% healing · −35% shields",
 staff:"+60% healing · +5% ability damage · −20% defense cooldown · +3 HP · −25% basic damage · −10% attack speed · +25% ally shields (+10% self)",
 focus:"+55% ability damage · −20% class cooldowns · +8% basic reach · −20% basic damage · +10% shields"
 };
 function passiveText(id,p){
 const v=n=>Math.round(n*p*1000)/1000;
 const text={
 execute:"Basics vs heroes at ≤35% HP: +"+v(25)+"% damage (max "+v(6)+").",
 counter_strike:"Taking a direct hero hit primes +"+v(5)+" damage on your next basic within 4s.",
 far_edge:"Long-range basics: +"+v(25)+"% damage (max "+v(5)+").",
 followup:"Every 3rd basic on the same hero: "+v(4)+" extra damage.",
 combat_medic:"Store 35% of basic HP damage (max 8); next ally heal adds up to "+v(8)+" base HP (healing-scaled).",
 spellblade:"Damaging class cast primes +"+v(5)+" basic damage for 4s.",
 heavy_counter:"Taking a hero hit while guarded primes +"+v(5)+" basic damage for 4s.",
 brace:"Every 3rd direct hero hit taken: "+v(6)+" HP shield for 2s.",
 intercept:"Long hit on an enemy approaching an ally: "+v(15)+"% damage reduction for that ally, 2s (3s cooldown).",
 stagger:"Every 3rd basic on the same hero slows for "+v(1)+"s.",
 overheal:"Convert "+v(50)+"% excess direct healing into a shield (max "+v(6)+", 3s).",
 spell_guard:"Damaging class casts grant a 2s shield: "+v(50)+"% of HP damage, max "+v(6)+".",
 piercing_thrust:"Long basic hits a hero behind your target for "+v(4)+" extra damage.",
 keep_away:"Taking a close hero hit grants "+(p===2?40:p>1?25:20)+"% movement for 1.5s (3s cooldown).",
 range_master:"Long basic hit: +"+v(3)+" reach for 3s.",
 ranged_salvo:"Every 3rd long basic on the same hero: "+v(5)+" extra damage.",
 moving_charge:"Move up to 20 units to charge your next basic for up to "+v(6)+" extra damage.",
 arcane_tip:"Damaging class cast primes +"+v(5)+" damage on your next long basic within 4s.",
 bleed:"Every 3rd basic on the same hero: "+v(4)+" delayed damage after 1s.",
 duelist_guard:"Every 3rd basic on the same hero: "+v(5)+" HP shield for 2s.",
 skirmish:"Connected hero basics grant +"+v(3)+" reach for 1.5s.",
 rapid_combo:"Every 3rd basic on the same hero: refund "+v(.35)+"s of basic cooldown.",
 renewal:"Every 3rd basic on the same hero: heal a nearby injured ally for "+v(5)+" base HP (healing-scaled).",
 chain_charge:"Move 20 units or land 5 basics (combined charge): "+v(4)+" chain damage to a nearby second hero.",
 battle_mend:"Effective ally heal primes +"+v(5)+" basic damage for 4s.",
 ward_mend:"Effective ally heal gives that ally "+v(15)+"% damage reduction for 2s.",
 cast_projectile:"Damaging class cast: deal "+v(40)+"% of HP damage to a nearby hero (max "+v(5)+").",
 healing_tempo:"Each connected hero basic refunds "+v(.25)+"s of defense cooldown.",
 triage:"Heal an ally below 50% HP: +"+v(40)+"% healing (max "+v(5)+" HP).",
 support_echo:"Effective ally heal repeats "+v(40)+"% after 0.5s (max "+v(4)+" HP).",
 detonation:"Damaging class cast marks hero for 4s; next basic on them adds "+v(6)+" damage.",
 reactive_cast:"After a direct hero hit, damage a hero with a class cast within 4s: "+v(15)+"% damage reduction for 2s.",
 long_cast:"Class hit from 12+ reach: +"+v(25)+"% damage (max "+v(5)+").",
 spell_haste:"Every 3rd basic on the same hero: refund "+v(.9)+"s of longest class cooldown.",
 spell_renewal:"Damaging class cast heals a nearby injured ally for "+v(30)+"% of HP damage (max "+v(4)+", healing-scaled).",
 spell_resonance:"Alternate attack/defense casts: next damaging class hit within 4s gains "+v(30)+"% damage (max "+v(5)+")."
 };return text[id];
 }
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
 {id:"cleave",label:"Crescent Release",target:"direction",cooldownMs:24000,description:"Cleave a 180° semicircle in the aimed direction, up to 3 heroes for 10 damage."},
 {id:"bastion",label:"Bastion",target:"self",cooldownMs:30000,description:"12 base HP shield + 20% damage reduction for 3s (shield scales)."},
 {id:"piercing_volley",label:"Piercing Volley",target:"direction",cooldownMs:24000,description:"Pierce up to 2 heroes for 12 damage."},
 {id:"quickstep",label:"Quickstep",target:"direction",cooldownMs:22000,description:"Dash 10 reach; next basic +5 damage."},
 {id:"sanctuary",label:"Sanctuary",target:"ally",cooldownMs:28000,description:"Heal 12 base HP; shield 6 base HP for 3s (weapon-scaled)."},
 {id:"overcharge",label:"Overcharge",target:"self",cooldownMs:30000,description:"Next class damage/heal/new shield +50% (max 8)."}
 ];
 const greaterStyles={
 blade:{prefix:"Rending",rider:"rend",description:"+3 active damage, or slash nearby hero for 3."},
 hammer:{prefix:"Bulwark",rider:"guard",description:"+4 HP self-shield (2s, added to Bastion)."},
 lance:{prefix:"Farreach",rider:"reach",description:"+25% reach/dash; Overcharge lasts 5s."},
 daggers:{prefix:"Fleet",rider:"haste",description:"+20% movement for 1.5s."},
 staff:{prefix:"Merciful",rider:"mercy",description:"Heal weakest nearby injured ally 4 base HP (healing-scaled)."},
 focus:{prefix:"Runic",rider:"tempo",description:"Refund up to 1s of longest class cooldown."}
 };
 function basicActive512(secondary){
  const a=greater[kinds.indexOf(secondary.kind)],range={cleave:9,piercing_volley:24,sanctuary:18,quickstep:7.5}[a.id]||0;
  const description={cleave:"Cleave a 180° semicircle in the aimed direction, up to 3 heroes for 6 damage.",bastion:"7.2 base HP shield + 12% damage reduction for 3s (shield scales).",piercing_volley:"Pierce up to 2 heroes for 7.2 damage.",quickstep:"Dash 7.5 reach; next basic +3 damage within 4s.",sanctuary:"Heal 7.2 base HP; shield 3.6 base HP for 3s (weapon-scaled).",overcharge:"Next class damage/heal/new shield +30% (max 4.8) within 4s."}[a.id];
  return {...a,label:a.label,range,primeMs:4000,potency:.6,grade:"basic",description};
 }
 function greaterVariant(primary,third){
  const a=greater[kinds.indexOf(third.kind)],style=greaterStyles[primary.kind];
  const range={cleave:12,piercing_volley:32,sanctuary:24,quickstep:10}[a.id]||0;
  return {...a,label:style.prefix+" "+a.label,grade:"greater",potency:1,variant:primary.kind+":"+third.kind,rider:style.rider,range:range*(style.rider==="reach"?1.25:1),primeMs:style.rider==="reach"&&a.id==="overcharge"?5000:4000,color:third.color,description:a.description+" "+style.description+" "+({Red:"Red: +20% main potency.",Yellow:"Yellow: 30% echo (max 6, 0.5s delay, 8s shared cooldown).",Blue:"Blue: 25% splash to one hero (max 5)."}[third.color]||""),colorEffect:colorEffects[third.color]};
 }
 const named={Red:"Red",Yellow:"Yellow",Blue:"Blue",White:"White",Black:"Black",Brown:"Brown","Red+Yellow":"Orange","Yellow+Blue":"Green","Red+Blue":"Purple","White+Brown":"Spectral","White+Black":"Astral","Black+Brown":"Umbral","Red+White":"Pink","Yellow+Black":"Olive","Blue+Brown":"Casal","White+Black+Brown":"Eclipse","Red+Yellow+Yellow":"Amber","Yellow+Yellow+Blue":"Chartreuse","Yellow+Blue+Blue":"Cyan","Red+Red+Yellow":"Vermillion","Red+Red+Blue":"Magenta","Red+Blue+Blue":"Indigo"};
 const tertiary=Object.freeze(["Amber","Chartreuse","Cyan","Vermillion","Magenta","Indigo"]);
 const wingToken="@wing";
 const validPath=ids=>Array.isArray(ids)&&ids.length<=3&&ids.every((id,i)=>validIngredient(id)||(i===2&&id===wingToken));
 const colorEffects={Red:"direct effectiveness",Yellow:"attack tempo or bounded spell echo",Blue:"splash",White:"sustain",Black:"vulnerability and wounds",Brown:"durability"};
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
  const finalPath=evolution==="greater"?"greater":evolution==="wing"?(wingFinish?"pure-wing":"fusion-wing"):null,power=finalPath==="pure-wing"?2:finalPath==="fusion-wing"?1.5:1;
  const passive=pair?{id:pair[1],label:pair[0],description:passiveText(pair[1],power),colorEffect:colorEffects[secondary.color],power}:null;
  const bonuses={};for(let i=1;i<parts.length;i++)for(const [stat,v] of Object.entries(specialization[parts[i].kind]))bonuses[stat]=(bonuses[stat]||0)+v*(i===1?1:.5);
  const active=evolution==="greater"&&third?greaterVariant(primary,third):secondary?basicActive512(secondary):null;
  return {id:ids.join(">"),ingredients:[...ids],primary:primary.kind,primaryDescription:primaryStats[primary.kind],tier:ids.length,evolution,finalPath,hue,components,label:hue+" "+(evolution==="greater"?"Greater "+names[primary.kind]:evolution==="wing"?(wingFinish?"Pure Wing ":"Fusion Wing ")+names[primary.kind]:pair?pair[0]:names[primary.kind]),bonuses,passive,active};
 }
 function options(ids=[],gold=0,{available=true,practice=false}={}){
  if(!validPath(ids)||ids.length>=3||!Number.isFinite(gold)||gold<0)return [];
  const cost=practice?0:[15,50,100][ids.length];
  const choices=ids.length===2?[...baseWeapons,{id:wingToken,label:"Pure Wing · keep colors"}]:baseWeapons;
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
