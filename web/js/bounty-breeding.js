/* Bounties-local, camp-only breeding. No RNG, global saves or game-engine state. */
(()=>{
'use strict';
const caps=Object.freeze({hp:6,attack:3,defense:3,crit:6,ability:3,accuracy:4,evasion:4});
const colors=new Set(['Red','Blue','Yellow','Orange','Green','Purple','White','Black','Brown','Chartreuse','Cyan','Magenta','Indigo','Vermillion','Amber','Spectral','Astral','Umbral','Rainbow','Pink','Olive','Casal']);
const maxBag=1000000,maxId=1000,maxGeneration=999,keys=Object.keys(caps),has=(x,k)=>Object.hasOwn(x,k),int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max,object=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const clone=x=>JSON.parse(JSON.stringify(x));
function validRecruit(r){
 if(!object(r))return false;
 if(has(r,'wingKnown235')||has(r,'wings235')){
  const list=x=>Array.isArray(x)&&x.length<=9&&new Set(x).size===x.length&&x.every(k=>int(k,1,10)&&k!==r.shape);
  if(!list(r.wingKnown235)||!list(r.wings235)||r.wings235.length>2||!r.wings235.every(k=>r.wingKnown235.includes(k)))return false;
 }
 if(!has(r,'generation235')&&!has(r,'inherited235'))return true;
 if(!int(r.generation235,1,maxGeneration)||!object(r.inherited235)||!object(r.growth222))return false;
 return Object.keys(r.inherited235).every(k=>has(caps,k))&&keys.every(k=>int(r.inherited235[k]??0,0,caps[k])&&int(r.growth222[k]??0,r.inherited235[k]??0,100));
}
function donor(r){return object(r)&&!r.advanced274&&int(r.id,0,maxId)&&(window.FormationsBountyShapeShards274?.validProgression(r)??(int(r.xp,0,54)&&int(r.trained,0,9)))&&int(r.shape,1,10)&&int(r.grade,1,3)&&colors.has(r.color)&&(!has(r,'flipped229')||typeof r.flipped229==='boolean')&&(!has(r,'rarity227')||int(r.rarity227,1,5))&&object(r.growth222)&&Object.entries(r.growth222).every(([k,v])=>has(caps,k)&&int(v,0,100))&&validRecruit(r);}
function eligible(r){return donor(r)&&r.xp>=54&&r.trained>=9;}
function eligibleDonors(p){return object(p)&&p.run===null&&(p.ticketCampaign227===true||p.economy218===1)&&Array.isArray(p.roster)&&p.roster.length>=4?p.roster.filter(donor):[];}
function eligibleParents(p){return eligibleDonors(p).filter(eligible);}
// Separate merge paths. A shape merge chooses a new neighboring corner and
// its stance donor; unlike wing merge it grants no automatic parental class.
const neighbors=shape=>[shape===1?10:shape-1,shape===10?1:shape+1];
function shapeChoices(a,b){
 if(!a||!b||a.id===b.id||!int(a.id,0,maxId)||!int(b.id,0,maxId)||!int(a.shape,1,10)||!int(b.shape,1,10))return [];
 return [a,b].flatMap(r=>neighbors(r.shape).filter(shape=>shape!==a.shape&&shape!==b.shape).map(shape=>({shape,classParentId:r.id,flipped229:!!r.flipped229}))).sort((x,y)=>x.shape-y.shape||x.classParentId-y.classParentId);
}
// Legacy weapon records have no physical kind. Stay a legacy heirloom only
// within the exact same native class/stance; otherwise resolve a compatible
// kind once, preserving the actual color and number of weapons.
function weaponPlan(p,childGeometry,weaponParent,spareParent){
 const W=window.FormationsBountyWeapons255,V=window.FormationsBountyWeaponVariants257,rolled=has(p,'armory257');
 if(!has(p,'armory255')&&!rolled)return {ok:true,color:weaponParent.color};
 if(!W||(rolled?(!V||!V.valid(p)):!W.valid(p)))return {ok:false,reason:'Invalid armory.'};
 const color=weaponParent.color,legacy=weaponParent.weapon255==='legacy';
 const sameIdentity=childGeometry.shape===weaponParent.shape&&!!childGeometry.flipped229===!!weaponParent.flipped229;
 let kind=weaponParent.weapon255;
 if(legacy&&!sameIdentity)kind=W.kindsFor(childGeometry).find(k=>W.compatible(childGeometry,k,color));
 if(kind!=='legacy'&&!W.compatible(childGeometry,kind,color))return {ok:false,reason:'Selected weapon is incompatible with the new class. Choose the other parent or equip a compatible weapon first.'};
 const returnedKind=spareParent.weapon255;
 const weapon257=rolled&&kind!=='legacy'?(legacy?{variant:V.base(kind),quality:0}:clone(weaponParent.weapon257)):undefined;
 const returnedWeapon257=rolled&&returnedKind!=='legacy'?clone(spareParent.weapon257):undefined;
 const returnedKey=returnedKind==='legacy'?spareParent.color:rolled?V.key(returnedKind,returnedWeapon257.variant,spareParent.color,returnedWeapon257.quality):W.key(returnedKind,spareParent.color);
 if(rolled&&!V.validUnit({...childGeometry,color,weapon255:kind,...(weapon257?{weapon257}:{})}))return {ok:false,reason:'Invalid inherited weapon.'};
 return {ok:true,kind,color,returnedKind,returnedKey,reclassified:legacy&&kind!=='legacy',heirloom:kind==='legacy',...(rolled?{...(weapon257?{weapon257}:{}),...(returnedWeapon257?{returnedWeapon257}:{})}:{})};
}
function preview(p,parentAId,parentBId,classParentId=parentAId,weaponParentId=parentAId,options){
 if(parentAId===parentBId||![parentAId,parentBId].includes(classParentId)||![parentAId,parentBId].includes(weaponParentId))return null;
 if(!int(parentAId,0,maxId)||!int(parentBId,0,maxId))return null;
 const parents=eligibleParents(p),a=parents.find(r=>r.id===parentAId),b=eligibleDonors(p).find(r=>r.id===parentBId);
 if(!a||!b||!eligible( classParentId===a.id?a:b)||!p.roster.every(r=>int(r.id,0,maxId))||new Set(p.roster.map(r=>r.id)).size!==p.roster.length||!object(p.weapons221)||!object(p.elements)||!object(p.elements.regular)||!object(p.elements.greater))return null;
 const id=Math.max(-1,...p.roster.map(r=>r.id))+1;if(id>maxId)return null;
 const geometry=classParentId===a.id?a:b,weapon=weaponParentId===a.id?a:b,spare=weapon.id===a.id?b:a;
 const mode=options===undefined?'wing':options?.mode;if(!['wing','shape'].includes(mode)||options&&Object.keys(options).some(k=>!['mode','newShape'].includes(k))||mode==='wing'&&options?.newShape!==undefined)return null;
 const newShape=mode==='shape'?options.newShape:geometry.shape;
 if(mode==='shape'&&!shapeChoices(a,b).some(v=>v.shape===newShape&&v.classParentId===classParentId))return null;
 const inherited235=Object.fromEntries(keys.map(k=>[k,Math.min(caps[k],Math.floor(((a.growth222[k]||0)+(b.growth222[k]||0))*.25))]));
 const generation235=Math.min(maxGeneration,1+Math.max(a.generation235||0,b.generation235||0));
 const other=geometry.id===a.id?b:a;
 const learned=r=>[...(r.wingKnown235||[]),...(r.ability220!==r.shape?[r.ability220]:[])];
 const equipped=r=>[...(r.wings235||[]),...(r.wings235===undefined&&r.ability220!==r.shape?[r.ability220]:[])];
 const wingKnown235=[...new Set([...(mode==='wing'?[other.shape]:[]),...learned(a),...learned(b)].filter(k=>int(k,1,10)&&k!==newShape))].sort((x,y)=>x-y);
 const priority=mode==='wing'?[other.shape,...wingKnown235]:[...equipped(geometry),...equipped(other),...wingKnown235];
 const wings235=[...new Set(priority)].filter(k=>wingKnown235.includes(k)).slice(0,2);
 const child={id,shape:newShape,color:weapon.color,grade:1,...(geometry.rarity227?{rarity227:geometry.rarity227}:{}),flipped229:!!geometry.flipped229,training:{hp:0,damage:0,shape:0},trained:0,xp:0,growth222:{...inherited235},generation235,inherited235,wingKnown235,wings235};
 const rolled=has(p,'armory257'),typed=has(p,'armory255')||rolled,weaponChoice=weaponPlan(p,child,weapon,spare);
 if(!weaponChoice.ok)return null;
 const returned={weapons:{},regular:{},greater:{}};
 if(typed){
  child.weapon255=weaponChoice.kind;
  returned.armory255={};
  if(rolled){returned.armory257={};if(weaponChoice.weapon257)child.weapon257=clone(weaponChoice.weapon257);}
  const bag=weaponChoice.returnedKind==='legacy'?returned.weapons:rolled?returned.armory257:returned.armory255;
  bag[weaponChoice.returnedKey]=1;
 }else returned.weapons[spare.color]=1;
 // Fusion grades reset; return the materials already invested in each
 // consumed parent at native Armory costs. No bonus material is created.
 for(const r of [a,b]){if(r.grade>=2)returned.regular[r.shape]=(returned.regular[r.shape]||0)+2;if(r.grade===3)returned.greater[r.shape]=(returned.greater[r.shape]||0)+3;}
 const bags=[[p.weapons221,returned.weapons],[p.elements.regular,returned.regular],[p.elements.greater,returned.greater]];
 if(typed&&!rolled)bags.push([p.armory255,returned.armory255]);
 if(rolled)bags.push([p.armory257,returned.armory257]);
 if(bags.some(([bag,add])=>Object.entries(add).some(([k,v])=>!int(bag[k]??0,0,maxBag)||(bag[k]??0)+v>maxBag)))return null;
 return {parents:[a.id,b.id],classParentId,weaponParentId,child,returned,rosterAfter:p.roster.length-1,mode,...(typed?{weaponChoice}:{})};
}
function breed(p,parentAId,parentBId,classParentId=parentAId,weaponParentId=parentAId,options){
 const plan=preview(p,parentAId,parentBId,classParentId,weaponParentId,options);if(!plan)return null;
 // Mutate only after every validation and capacity check succeeded; caller uses
 // its normal cloned profile transaction/commit, exactly like ticket draws.
 const apply=(bag,add)=>{for(const [k,v] of Object.entries(add))bag[k]=(bag[k]||0)+v;};
 if(plan.returned.armory257)apply(p.armory257,plan.returned.armory257);
 else if(plan.returned.armory255)apply(p.armory255,plan.returned.armory255);
 apply(p.weapons221,plan.returned.weapons);apply(p.elements.regular,plan.returned.regular);apply(p.elements.greater,plan.returned.greater);
 p.roster=p.roster.filter(r=>!plan.parents.includes(r.id));p.roster.push(clone(plan.child));p.breeding235=true;return plan;
}
window.FormationsBountyBreeding235=Object.freeze({caps,maxGeneration,validRecruit,eligibleParents,eligibleDonors,shapeChoices,weaponPlan,preview,breed});
})();
