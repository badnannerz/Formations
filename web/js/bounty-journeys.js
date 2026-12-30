/* Bounties Journeys: deterministic route progression and pending spoils.
   Separate from ordinary contracts. No direct save, DOM, account or game mutation. */
(()=>{
'use strict';
const ranks=['trail','scout','veteran','elite','master','mythic'],names=['Trail','Scout','Veteran','Elite','Master','Mythic'],routeNames=['Thornwood Crossing','Briar Ruins','Ironroot Passage','Stormward Marsh','Eclipse Citadel'],primary=['Red','Blue','Yellow'],secondary=['Orange','Green','Purple'];
const MAX=1000000,int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max,obj=x=>x&&typeof x==='object'&&!Array.isArray(x),copy=x=>JSON.parse(JSON.stringify(x));
const blank=()=>({seals:0,shards:0,fragments:{},elements:{regular:{},greater:{}},weapons:{}});
function mix(seed,n){let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return (x^(x>>>15))>>>0;}
function routeInfo(i){if(!int(i,0,4))return null;return {id:i,name:routeNames[i],from:i,to:i+1,fromRank:ranks[i],toRank:ranks[i+1],fromName:names[i],toName:names[i+1],areas:4,caveOpportunities:2};}
function forkAvailable(j,area=j?.main){return !!(j?.branch249===true&&int(area,0,2)&&window.FormationsBountyJourneyMaps243?.hasFork?.(j.seed,j.route,area));}
function start(route,seed,advanced=false,branch=false,open=false,curve=false){return routeInfo(route)&&int(seed,0,0xffffffff)&&typeof advanced==='boolean'&&typeof branch==='boolean'&&typeof open==='boolean'&&(typeof curve==='boolean'||curve===278)&&(!open||branch)&&(!branch||advanced&&typeof window.FormationsBountyJourneyMaps243?.hasFork==='function')?{version:1,route,seed,main:0,phase:'main',cleared:false,caves:['pending','pending'],pending:blank(),banked:false,events:[],...(advanced?{alpha244:true}:{}),...(open?{open264:true}:{}),...(curve===278?{rankCurve278:true}:curve?{rankCurve270:true}:{}),...(branch?{branch249:true,sides249:[0,1,2].map(area=>forkAvailable({route,seed,branch249:true},area)?'pending':'unavailable')}:{})}:null;}
// Templates match the established six rank families, not the current party.
// Each local encounter gets independent fixed seed and native stage/choice.
function template(seed,rank,stage,choice){
 const n=mix(seed,stage),c=primary[n%3],d=primary[(n+1)%3],e=primary[(n+2)%3],s=secondary[(n>>>8)%3];
 const t=[
  [[[1,c],[1,c]],[[1,d],[1,e],[1,d]],[[1,c],[1,d]],[[1,s],[1,e],[1,e]],[[1,c],[2,d]]],
  [[[1,c],[2,c],[3,c]],[[2,d],[1,s],[2,d]],[[2,d],[2,d],[3,e]],[[2,s],[3,s],[2,c]],[[2,s],[3,c],[4,e]]],
  [[[2,c],[3,c],[4,s]],[[2,s],[4,s],[2,s]],[[3,c],[4,s],[5,d]],[[2,s],[3,d,2],[4,s]],[[3,c],[4,c,2],[5,s]]],
  [[[3,c],[4,s,2],[5,c]],[[4,s],[5,s,2],[4,s]],[[5,c,2],[6,d,2],[7,e]],[[3,s,2],[5,c,2],[6,c,2]],[[4,s,2],[5,c,2],[6,d,2]]],
  [[[5,c,2],[6,d,2],[7,c,2]],[[5,s,2],[6,c,2],[5,s,2]],[[6,c,2],[7,d,2],[8,c]],[[6,s,2],[7,c,2],[6,c,2]],[[6,s,2],[7,c,2],[8,d,2]]],
  [[[6,c,3],[7,s,2],[8,c,2]],[[7,s,2],[8,s,2],[7,s,2]],[[7,c,3],[8,d,2],[9,c,2]],[[8,s,2],[9,c,2],[8,s,2]],[[8,d,2],[9,c,3],[10,e,2]]]
 ][rank];
 return t[stage===2?4:stage*2+choice].map(([shape,color,grade=1])=>({shape,color,count:1,fusionGrade:grade,kingdomHP:1}));
}
// Expedition identities, but native tactical stats/grade/level only. Escorts
// are explicit bounded rosters; no secret HP, attack or alpha multiplier.
const alphaKeepers=Object.freeze([
 ['bat','Dusk Bat',3,'Purple',1,[]],
 ['slime','Mire Slime',4,'Spectral',1,[[1,'primary',1]]],
 ['beetle','Thorn Beetle',5,'Green',2,[[3,'primary',1]]],
 ['cyclops','Umbral Cyclops',6,'Umbral',1,[[2,'primary',1],[4,'primary2',1]]],
 ['roc','Ember Roc',7,'Orange',2,[[3,'primary',1],[5,'primary2',1]]],
 ['hydra','Obsidian Hydra',8,'Umbral',2,[[4,'primary',1],[6,'primary2',1]]],
 ['wyrm','Crimson Wyrm',8,'Vermillion',3,[[4,'secondary',1],[6,'primary',1]]],
 ['siren','Astral Siren',9,'Astral',3,[[3,'secondary',1],[6,'primary',2]]],
 ['leviathan','Tidal Leviathan',10,'Blue',3,[[6,'primary',2],[8,'secondary',2]]],
 ['behemoth','Void Behemoth',10,'Umbral',3,[[6,'primary',2],[8,'secondary',2]]]
]);
function keeperInfo(key){const i=alphaKeepers.findIndex(x=>x[0]===key);if(i<0)return null;const [id,name,shape,color,grade,escorts]=alphaKeepers[i];return {key:id,name,shape,color,grade,route:Math.floor(i/2),area:i%2,slot:escorts.length,id:11+escorts.length};}
function alphaTeam(j,area,seed,stage,choice,T){const def=alphaKeepers[j.route*2+area],[key,name,shape,color,grade,escorts]=def,slot=escorts.length;
 // Match the actual unflipped Expedition identity in the tactical map too.
 // Conditioning the public deterministic encounter seed is sufficient; no
 // hidden stance override or extra stat path in the combat engine.
 let fixed=seed;for(let i=0;i<64&&T.enemyFlipped(fixed,stage,choice,slot);i++)fixed=mix(seed,24401+i);
 if(T.enemyFlipped(fixed,stage,choice,slot))throw Error('Alpha stance seed unavailable');
 const c=primary[fixed%3],d=primary[(fixed+1)%3],s=secondary[(fixed>>>8)%3],colors={primary:c,primary2:d,secondary:s};
 const unit=(shape,color,fusionGrade)=>({shape,color,count:1,fusionGrade,kingdomHP:1}),raw=escorts.map(([sh,col,gr])=>unit(sh,colors[col]||col,gr));
 raw.push({...unit(shape,color,grade),alpha244:key,alphaName244:name});
 return {seed:fixed,raw,keeper:{key,name,shape,color,grade,slot,id:11+slot}};
}
function encounter(j,area,scene){
 if(scene==='side')return sideEncounter249(j,area);
 const info=routeInfo(j.route),T=window.FormationsBountyTactics219,R=window.FormationsBountyRanks241,F=window.FormationsExpeditionFragments;
 if(!info||!T||!R||!int(area,0,3)||!['main','cave'].includes(scene)||scene==='cave'&&area>1)return null;
 const cave=scene==='cave',rank=cave?(area===0?info.from:info.to):area<=1?info.from:info.to,stage=cave?(area===0?1:0):[0,2,0,1][area],choice=0,boss=!cave&&area===3;
 const originalSeed=mix(j.seed,24031+j.route*3001+area*503+(cave?911:0)),alpha=j.alpha244===true&&cave?alphaTeam(j,area,originalSeed,stage,choice,T):null,seed=alpha?alpha.seed:originalSeed,raw=alpha?alpha.raw:template(seed,rank,boss?2:stage,cave?1:choice),lead=raw.at(-1);
 const team=raw.map((u,i)=>R.enemy(seed,rank,stage,choice,i,{...u,flipped229:T.enemyFlipped(seed,stage,choice,i),mastery240:T.enemyMastery(seed,stage,choice,i,u.fusionGrade)},j.rankCurve278===true?278:j.rankCurve270===true));
 const frags=F?.parts?.(lead.color)?.filter(c=>F.colors.includes(c))||primary,fragment=frags[mix(seed,301)%frags.length]||primary[seed%3];
 const title=alpha?alpha.keeper.name+' · Cave keeper':cave?(area===0?'Hidden hollow':'Guarded cavern'):['Border patrol','Old stronghold','Deep passage',['The Briar Captain','The Ironbound','The Storm Herald','The Astral Warden','The Eclipse Crown'][j.route]][area];
 const weaponPool=rank===0?primary:rank<3?[...primary,...secondary]:[...primary,...secondary,'White','Black','Brown',...(rank>=4?['Spectral','Astral','Umbral']:[])],weapon=alpha?(mix(seed,883)%100<(rank>=2?18:12)?alpha.keeper.color:null):cave&&mix(seed,883)%100<(rank>=2?12:6)?weaponPool[mix(seed,884)%weaponPool.length]:null;
 const o={id:scene+'-'+area,area,scene,seed,stage,choice,rank,difficulty:ranks[rank],title,tag:alpha?'Optional cave · Alpha keeper':cave?'Optional cave · guarded spoils':boss?'Journey boss':'Journey area',team,reward:boss?5+rank*2:cave?4+rank:2+rank,shards:boss?2+rank:cave?2:1,fragment,fragmentCount:boss||cave?3:1,element:boss||cave||mix(seed,782)%4===0?{type:lead.fusionGrade>1?'greater':'regular',shape:lead.shape}:null,boss,cave,weapon,...(alpha?{keeper:alpha.keeper}:{})};
 return R.rewards(seed,rank,stage,choice,o);
}
// Optional empty dead-end: no enemy, battle reward, XP or guaranteed
// evolution material. Spoils are fixed by the route seed and bank only at end.
function sideEncounter249(j,area){
 if(!forkAvailable(j,area))return null;
 const parent=encounter(j,area,'main'),R=window.FormationsBountyRanks241;
 if(!parent||!R)return null;
 const {stage,choice,rank,difficulty}=parent,seed=mix(j.seed,24901+j.route*3001+area*503);
 return R.rewards(seed,rank,stage,choice,{id:'side-'+area,area,scene:'side',seed,stage,choice,rank,difficulty,title:'Forgotten passage',tag:'Optional side tunnel · treasure',team:[],reward:2+rank,shards:1,fragment:primary[seed%3],fragmentCount:1+seed%2,element:null,boss:false,cave:false,weapon:null,side249:true});
}
function current(j){if(!obj(j)||!routeInfo(j.route))return null;if(j.phase==='main'&&j.main<4)return encounter(j,j.main,'main');if(j.phase==='cave'&&int(j.main,0,1))return encounter(j,j.main,'cave');if(j.phase==='side'&&forkAvailable(j))return sideEncounter249(j,j.main);return null;}
function add(b,k,n){b[k]=(b[k]||0)+n;}
function spoils(p,o){p.seals+=o.reward;p.shards+=o.shards;if(o.fragment&&o.fragmentCount)add(p.fragments,o.fragment,o.fragmentCount);if(o.element)add(p.elements[o.element.type],o.element.shape,1);if(o.weapon)add(p.weapons,o.weapon,1);}
// Battle reward is staged once, but traversal is independent. A cleared
// main field stays current until the actual exit or optional cave entry.
function rawBattle(j,won){const o=current(j);if(!o||o.side249||j.cleared||typeof won!=='boolean')return false;j.events.push({kind:'battle',id:o.id,won});if(!won){j.phase='lost';j.pending=blank();return true;}spoils(j.pending,o);j.cleared=true;return true;}
function rawEnter(j){if(j.phase!=='main'||!j.cleared||!int(j.main,0,1)||j.caves[j.main]!=='pending')return false;j.caves[j.main]='entered';j.phase='cave';j.cleared=false;j.events.push({kind:'enter'});return true;}
function rawLeave(j){if(j.phase!=='cave'||!j.cleared||!int(j.main,0,1)||j.caves[j.main]!=='entered')return false;j.caves[j.main]='cleared';j.phase='main';j.cleared=true;j.events.push({kind:'leave'});return true;}
function rawEnterSide(j){
 if(j.phase!=='main'||!j.cleared||!forkAvailable(j)||!['pending','visited'].includes(j.sides249[j.main]))return false;
 j.sides249[j.main]='entered';j.phase='side';j.events.push({kind:'side-enter'});return true;
}
function rawClaimSide(j){
 const o=current(j);if(j.phase!=='side'||!j.cleared||!o?.side249||j.sides249[j.main]!=='entered')return false;
 spoils(j.pending,o);j.sides249[j.main]='claimed';j.events.push({kind:'side-claim'});return true;
}
function rawVisitSide(j,area){
 if(j.phase!=='main'||!j.cleared||area!==j.main||!forkAvailable(j)||j.sides249[area]!=='pending')return false;
 j.sides249[area]='visited';j.events.push({kind:'side-visit',area});return true;
}
function rawLeaveSide(j){
 if(j.phase!=='side'||!j.cleared||!forkAvailable(j)||!['entered','claimed'].includes(j.sides249[j.main]))return false;
 if(j.sides249[j.main]==='claimed'){j.sides249[j.main]='collected';j.phase='main';j.events.push({kind:'side-leave'});return true;}
 // Unclaimed traversal has no economic effect. Canonicalize repeated visits
 // into one event per fork, so arbitrary exploration cannot grow the ledger.
 if(j.events.at(-1)?.kind!=='side-enter')return false;
 j.events.pop();j.phase='main';
 if(j.events.some(e=>e.kind==='side-visit'&&e.area===j.main)){j.sides249[j.main]='visited';return true;}
 j.sides249[j.main]='pending';return rawVisitSide(j,j.main);
}
function rawAdvance(j){if(j.phase!=='main'||!j.cleared||!int(j.main,0,3))return false;if(j.main<=1&&j.caves[j.main]==='pending')j.caves[j.main]='skipped';if(j.branch249&&['pending','visited'].includes(j.sides249[j.main]))j.sides249[j.main]='skipped';j.events.push({kind:'advance'});j.main++;j.phase=j.main===4?'done':'main';j.cleared=j.phase==='done';return true;}
function valid(j){
 if(!obj(j)||j.version!==1||!routeInfo(j.route)||!int(j.seed,0,0xffffffff)||!Array.isArray(j.events)||j.events.length>(j.branch249===true?22:14)||typeof j.banked!=='boolean'||typeof j.cleared!=='boolean'||Object.hasOwn(j,'alpha244')&&j.alpha244!==true||Object.hasOwn(j,'branch249')&&(j.branch249!==true||j.alpha244!==true)||Object.hasOwn(j,'sides249')!==(j.branch249===true)||Object.hasOwn(j,'open264')&&(j.open264!==true||j.branch249!==true)||Object.hasOwn(j,'rankCurve270')&&j.rankCurve270!==true||Object.hasOwn(j,'rankCurve278')&&(j.rankCurve278!==true||Object.hasOwn(j,'rankCurve270')))return false;
 const expected=start(j.route,j.seed,j.alpha244===true,j.branch249===true,j.open264===true,j.rankCurve278===true?278:j.rankCurve270===true);if(!expected)return false;try{for(const e of j.events){if(!obj(e))return false;
  if(e.kind==='battle'){if(Object.keys(e).length!==3||!current(expected)||current(expected).id!==e.id||!rawBattle(expected,e.won))return false;}
  else if(e.kind==='enter'){if(Object.keys(e).length!==1||!rawEnter(expected))return false;}
  else if(e.kind==='leave'){if(Object.keys(e).length!==1||!rawLeave(expected))return false;}
  else if(e.kind==='side-visit'){if(Object.keys(e).length!==2||!rawVisitSide(expected,e.area))return false;}
  else if(e.kind==='side-enter'){if(Object.keys(e).length!==1||!rawEnterSide(expected))return false;}
  else if(e.kind==='side-claim'){if(Object.keys(e).length!==1||!rawClaimSide(expected))return false;}
  else if(e.kind==='side-leave'){if(Object.keys(e).length!==1||expected.sides249?.[expected.main]!=='claimed'||!rawLeaveSide(expected))return false;}
  else if(e.kind==='advance'){if(Object.keys(e).length!==1||!rawAdvance(expected))return false;}else return false;
 }}catch{return false;}
 if(j.banked&&expected.phase!=='done')return false;
 return j.main===expected.main&&j.phase===expected.phase&&j.cleared===expected.cleared&&JSON.stringify(j.caves)===JSON.stringify(expected.caves)&&JSON.stringify(j.pending)===JSON.stringify(expected.pending)&&JSON.stringify(j.sides249)===JSON.stringify(expected.sides249);
}
function completeBattle(j,won){return valid(j)&&!j.banked&&rawBattle(j,won);}
function enterCave(j){return valid(j)&&!j.banked&&rawEnter(j);}
function leaveCave(j){return valid(j)&&!j.banked&&rawLeave(j);}
function advanceMain(j){return valid(j)&&!j.banked&&rawAdvance(j);}
function enterSide(j){return valid(j)&&!j.banked&&rawEnterSide(j);}
function claimSide(j){return valid(j)&&!j.banked&&rawClaimSide(j);}
function leaveSide(j){return valid(j)&&!j.banked&&rawLeaveSide(j);}
function bank(p,j){
 if(!obj(p)||!valid(j)||j.phase!=='done'||j.banked||!int(p.seals,0,MAX)||!int(p.shards,0,MAX)||!obj(p.fragments)||!obj(p.elements)||!obj(p.elements.regular)||!obj(p.elements.greater)||!obj(p.weapons221))return false;
 const b=j.pending,bags=[[p.fragments,b.fragments],[p.elements.regular,b.elements.regular],[p.elements.greater,b.elements.greater],[p.weapons221,b.weapons]];
 if(p.seals+b.seals>MAX||p.shards+b.shards>MAX||bags.some(([x,y])=>Object.entries(y).some(([k,n])=>!int(x[k]??0,0,MAX)||(x[k]??0)+n>MAX)))return false;
 p.seals+=b.seals;p.shards+=b.shards;for(const [x,y] of bags)for(const [k,n] of Object.entries(y))add(x,k,n);j.banked=true;return copy(b);
}
window.FormationsBountyJourneys243=Object.freeze({routeInfo,keeperInfo,start,current,encounter,valid,completeBattle,enterCave,leaveCave,forkAvailable,enterSide,claimSide,leaveSide,advanceMain,bank,routes:Object.freeze(routeNames.map((_,i)=>Object.freeze(routeInfo(i))))});
})();
