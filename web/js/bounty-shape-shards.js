/* Bounties-local class shards. Only explicit camp release earns them.
   All transactions work on caller-owned profile clones. */
(()=>{'use strict';
const XP=Object.freeze([0,2,5,9,14,20,27,35,44,54,66,80,96,114,134,156,180,206,234,264]),maxLevel=r=>r?.advanced274===true?20:10,maxXP=r=>XP[maxLevel(r)-1],level=r=>1+XP.slice(1,maxLevel(r)).filter(x=>x<=(r?.xp||0)).length;
const B=()=>window.FormationsBountyBreeding235,K=()=>window.FormationsBountyClasses222,W=()=>window.FormationsBountyWeapons255,V=()=>window.FormationsBountyWeaponVariants257,MAX=1000000,MAX_ID=1000,own=(o,k)=>Object.hasOwn(o,k),obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max,get=(o,k)=>own(o,k)?o[k]:0,clone=x=>JSON.parse(JSON.stringify(x));
function valid(p){return obj(p)&&(!own(p,'classShards274')||int(p.classShards274,0,MAX));}
function validProgression(r){return obj(r)&&(!own(r,'advanced274')||r.advanced274===true)&&int(r.xp,0,maxXP(r))&&r.trained===level(r)-1&&(!r.advanced274||level(r)>=10);}
function balance(p){return valid(p)?p.classShards274??0:0;}
function stars(r){return own(r,'rarity227')?(int(r.rarity227,1,5)?r.rarity227:0):1;}
function canCamp(p){return valid(p)&&p.run===null&&Array.isArray(p.roster)&&p.roster.length>=3&&p.roster.length<=32&&new Set(p.roster.map(r=>r.id)).size===p.roster.length&&!!V()?.valid(p)&&own(p,'armory257')&&obj(p.weapons221)&&obj(p.elements)&&obj(p.elements.regular)&&obj(p.elements.greater)&&p.roster.every(r=>int(r.id,0,MAX_ID)&&int(r.shape,1,10)&&int(r.grade,1,3)&&stars(r)>0&&B()?.validRecruit(r)&&K()?.validMastery(r)&&K()?.validWings(r));}
function returnedWeapon(r){if(r.weapon255==='legacy')return {bag:'weapons221',key:r.color,kind:'legacy',color:r.color};const v=r.weapon257;return {bag:'armory257',key:V().key(r.weapon255,v.variant,r.color,v.quality),kind:r.weapon255,color:r.color,variant:v.variant,quality:v.quality};}
function room(p,item,n=1){return obj(p[item.bag])&&int(get(p[item.bag],item.key),0,MAX-n);}
function add(p,item,n=1){p[item.bag][item.key]=get(p[item.bag],item.key)+n;}
function previewRelease(p,id){
 if(!canCamp(p)||p.roster.length<=3||!int(id,0,MAX_ID))return null;
 const r=p.roster.find(x=>x.id===id);if(!r)return null;
 const gain=stars(r),weapon=returnedWeapon(r);if(balance(p)+gain>MAX||!room(p,weapon))return null;
 return {id,recruit:clone(r),gain,legacyRarity:!own(r,'rarity227'),shardsAfter:balance(p)+gain,rosterAfter:p.roster.length-1,returnedWeapon:weapon};
}
function release(p,id){const plan=previewRelease(p,id);if(!plan)return null;add(p,plan.returnedWeapon);p.classShards274=plan.shardsAfter;p.roster=p.roster.filter(x=>x.id!==id);p.breeding235=true;return plan;}
function cost(from,to){return int(from,1,10)&&int(to,1,10)&&from!==to?3*Math.abs(to-from):null;}
function targets(r){return int(r?.shape,1,10)?Array.from({length:10},(_,i)=>i+1).filter(x=>x!==r.shape).map(shape=>({shape,cost:cost(r.shape,shape),flipped229:!!r.flipped229})):[];}
function eligible(r){return !!r&&r.advanced274===true&&validProgression(r)&&level(r)>=10&&obj(r.growth222)&&Object.entries(r.growth222).every(([k,v])=>own(B().caps,k)&&int(v,0,100));}
function previewAdvance(p,id){if(!canCamp(p)||!int(id,0,MAX_ID))return null;const r=p.roster.find(x=>x.id===id);if(!r||!validProgression(r)||r.advanced274===true||level(r)!==10)return null;return {id,recruit:clone(r),next:{...clone(r),advanced274:true},oldMax:10,newMax:20};}
function advance(p,id){const plan=previewAdvance(p,id);if(!plan)return null;p.roster[p.roster.findIndex(x=>x.id===id)]=clone(plan.next);return plan;}
function geometry(r,newShape){return {shape:newShape,flipped229:!!r.flipped229};}
function basic(g,color){
 const kinds=W().kindsFor(g);
 let kind=kinds.find(k=>W().compatible(g,k,color)),shade=color;
 if(!kind){for(const c of ['Red','Blue','Yellow']){kind=kinds.find(k=>W().compatible(g,k,c));if(kind){shade=c;break;}}}
 if(!kind)return null;
 const variant=V().base(kind);return {kind,color:shade,variant,quality:0,key:V().key(kind,variant,shade,0)};
}
function fallbacks(p,id,newShape){
 if(!canCamp(p)||!int(id,0,MAX_ID))return null;const r=p.roster.find(x=>x.id===id);if(!eligible(r)||cost(r.shape,newShape)===null)return null;
 const g=geometry(r,newShape),keep=r.weapon255!=='legacy'&&W().compatible(g,r.weapon255,r.color),base=basic(g,r.color);
 if(!base)return null;
 const legacyConvert=r.weapon255==='legacy'&&base.color===r.color;
 if(keep||legacyConvert)return {keep,legacyConvert,basic:legacyConvert?base:null,spares:[]};
 const spares=Object.entries(p.armory257).filter(([key,n])=>int(n,1,MAX)).map(([key,n])=>({...V().parseKey(key),count:n})).filter(v=>v.kind&&v.color!=='Unbound'&&W().compatible(g,v.kind,v.color)).sort((a,b)=>a.kind.localeCompare(b.kind)||a.color.localeCompare(b.color)||b.quality-a.quality||a.variant.localeCompare(b.variant));
 return {keep:false,legacyConvert:false,basic:base,spares};
}
function previewReclass(p,id,newShape,fallbackKey=null){
 if(!canCamp(p)||!int(id,0,MAX_ID))return null;
 const r=p.roster.find(x=>x.id===id);if(!eligible(r))return null;
 const price=cost(r.shape,newShape);if(price===null||price>balance(p))return null;
 const available=fallbacks(p,id,newShape);if(!available)return null;
 let weapon,returned=null,spare=null,mode;
 if(available.keep){if(fallbackKey!==null)return null;weapon={kind:r.weapon255,color:r.color,variant:r.weapon257.variant,quality:r.weapon257.quality,key:returnedWeapon(r).key};mode='keep';}
 else if(available.legacyConvert){if(fallbackKey!==null)return null;weapon=available.basic;mode='legacy-convert';}
 else{if(fallbackKey!==null){spare=available.spares.find(v=>v.key===fallbackKey);if(!spare)return null;weapon=spare;mode='spare';}else{weapon=available.basic;mode='included-basic';}returned=returnedWeapon(r);if(!room(p,returned))return null;}
 const inherited235=Object.fromEntries(Object.entries(B().caps).map(([k,cap])=>[k,Math.min(cap,Math.max(r.inherited235?.[k]||0,Math.floor((r.growth222[k]||0)*.25)))]));
 const learned=[...(r.wingKnown235||[]),...(r.wings235||[]),...(r.ability220!==r.shape?[r.ability220]:[])],wingKnown235=[...new Set(learned.filter(k=>int(k,1,10)&&k!==newShape))].sort((a,b)=>a-b);
 const equipped=[...(r.wings235||[]),...(r.wings235===undefined&&r.ability220!==r.shape?[r.ability220]:[])],wings235=[...new Set(equipped)].filter(k=>wingKnown235.includes(k)).slice(0,2);
 const oldLevel=level(r),newLevel=Math.max(1,oldLevel-10);
 const next={...clone(r),...geometry(r,newShape),color:weapon.color,weapon255:weapon.kind,weapon257:{variant:weapon.variant,quality:weapon.quality},grade:1,xp:XP[newLevel-1],trained:newLevel-1,training:{hp:0,damage:0,shape:0},growth222:{...inherited235},inherited235,generation235:Math.min(B().maxGeneration,(r.generation235||0)+1),wingKnown235,wings235};
 delete next.advanced274;delete next.mastery240;delete next.mastery229;delete next.wing221;delete next.ability220;
 // A retained level after a 10-level reset must have native rolls of the new class.
 if(newLevel>1&&!int(p.growthSeed222,0,0xffffffff))return null;
 for(let l=2;l<=newLevel;l++){const gain=K().growth(p.growthSeed222,next.id,l,next.shape,next.focus222||'balanced',!!next.flipped229);for(const [k,v] of Object.entries(gain))next.growth222[k]=(next.growth222[k]||0)+v;}
 if(!validProgression(next)||!B().validRecruit(next)||!K().validMastery(next)||!K().validWings(next)||!V().validUnit(next))return null;
 const regular=r.grade>=2?2:0,greater=r.grade===3?3:0,elementKey=String(r.shape);
 if(regular&&!int(get(p.elements.regular,elementKey),0,MAX-regular)||greater&&!int(get(p.elements.greater,elementKey),0,MAX-greater))return null;
 return {id,fromShape:r.shape,toShape:newShape,oldLevel,newLevel,cost:price,shardsAfter:balance(p)-price,recruit:clone(r),next,weapon,weaponMode:mode,returnedWeapon:returned,consumedSpare:spare?.key||null,refund:{shape:r.shape,regular,greater}};
}
function reclass(p,id,newShape,fallbackKey=null){
 const plan=previewReclass(p,id,newShape,fallbackKey);if(!plan)return null;
 if(plan.returnedWeapon)add(p,plan.returnedWeapon);
 if(plan.consumedSpare)p.armory257[plan.consumedSpare]=get(p.armory257,plan.consumedSpare)-1;
 if(plan.refund.regular)p.elements.regular[plan.refund.shape]=get(p.elements.regular,plan.refund.shape)+plan.refund.regular;
 if(plan.refund.greater)p.elements.greater[plan.refund.shape]=get(p.elements.greater,plan.refund.shape)+plan.refund.greater;
 p.classShards274=plan.shardsAfter;p.roster[p.roster.findIndex(x=>x.id===id)]=clone(plan.next);return plan;
}
function wingTargets(r){return int(r?.shape,1,10)?[r.shape===1?10:r.shape-1,r.shape===10?1:r.shape+1]:[];}
function previewWing(p,id,target){
 if(!canCamp(p)||!int(id,0,MAX_ID)||!int(target,1,10))return null;
 const r=p.roster.find(x=>x.id===id);if(!r||r.advanced274||!validProgression(r)||level(r)<10||!obj(r.growth222)||!Object.entries(r.growth222).every(([k,v])=>own(B().caps,k)&&int(v,0,100))||!wingTargets(r).includes(target))return null;
 const learned=[...(r.wingKnown235||[]),...(r.wings235||[]),...(r.ability220!==r.shape?[r.ability220]:[])].filter(k=>int(k,1,10)&&k!==r.shape);
 if(learned.includes(target))return null;
 const wingKnown235=[...new Set([...learned,target])].sort((a,b)=>a-b),equipped=[...(r.wings235||[]),...(r.wings235===undefined&&r.ability220!==r.shape?[r.ability220]:[])],wings235=[...new Set([target,...equipped])].filter(k=>wingKnown235.includes(k)).slice(0,2);
 const inherited235=Object.fromEntries(Object.entries(B().caps).map(([k,cap])=>[k,Math.min(cap,Math.max(r.inherited235?.[k]||0,Math.floor((r.growth222[k]||0)*.25)))]));
 const next={...clone(r),xp:0,trained:0,training:{hp:0,damage:0,shape:0},growth222:{...inherited235},inherited235,generation235:Math.min(B().maxGeneration,(r.generation235||0)+1),wingKnown235,wings235};
 delete next.advanced274;
 // Convert a legacy borrowed wing into the explicit list exactly once. A
 // native self-class mastery keeps its original metadata and bonus.
 if(next.mastery229!==true){delete next.ability220;delete next.wing221;}
 if(!validProgression(next)||!B().validRecruit(next)||!K().validMastery(next)||!K().validWings(next)||!V().validUnit(next))return null;
 return {id,target,oldLevel:level(r),newLevel:1,recruit:clone(r),next,wingKnown235:[...wingKnown235],wings235:[...wings235],unequipped:equipped.filter(k=>int(k,1,10)&&!wings235.includes(k))};
}
function wing(p,id,target){const plan=previewWing(p,id,target);if(!plan)return null;p.roster[p.roster.findIndex(x=>x.id===id)]=clone(plan.next);return plan;}
window.FormationsBountyShapeShards274=Object.freeze({XP,level,maxLevel,maxXP,validProgression,previewAdvance,advance,valid,balance,stars,cost,targets,fallbacks,previewRelease,release,previewReclass,reclass,wingTargets,previewWing,wing});
})();
