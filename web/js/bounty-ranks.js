/* Formations Bounties rank encounters and material specialties, v0.15.241. */
(()=>{
'use strict';
const ranks=Object.freeze(['trail','scout','veteran','elite','master','mythic']);
const profiles=Object.freeze([
 {name:'Trail',levels:[1,1,2],specialty:'Primary fragments'},
 {name:'Scout',levels:[2,3,4],specialty:'Support fragments'},
 {name:'Veteran',levels:[4,5,6],specialty:'Regular fusion elements'},
 {name:'Elite',levels:[6,7,8],specialty:'Hybrid fragments'},
 {name:'Master',levels:[8,8,9],specialty:'Greater fusion elements'},
 {name:'Mythic',levels:[9,9,10],specialty:'Rare Rainbow and advanced materials'}
].map(x=>Object.freeze({...x,levels:Object.freeze(x.levels)})));
const profiles270=Object.freeze(profiles.map((p,i)=>Object.freeze({...p,levels:Object.freeze(([null,[3,4,4],null,null,[8,9,9],[9,10,10]][i]||p.levels).slice())})));
const profiles278=Object.freeze(profiles.map((p,i)=>Object.freeze({...p,levels:Object.freeze([[1,1,2],[4,5,6],[6,7,8],[8,9,10],[10,11,12],[13,15,17]][i])})));
const rankIndex=r=>typeof r==='string'?ranks.indexOf(r):Number.isInteger(r)?r:-1;
function mix(seed,n){let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return (x^(x>>>15))>>>0;}
function profile(rank,curve=false){const k=rankIndex(rank);if(!profiles[k])throw RangeError('Unknown bounty rank');return (curve===278?profiles278:curve?profiles270:profiles)[k];}
function enemy(seed,rank,stage,choice,i,u,curve=false){
 const p=profile(rank,curve),K=window.FormationsBountyClasses222;
 const base=p.levels[Math.max(0,Math.min(2,stage))],high=Math.max(...p.levels),level=Math.min(high,base+(choice===1&&stage<2?1:0));
 const id=(11+i+Math.imul(stage+1,101)+Math.imul(choice+1,1009))>>>0,growth222={};
 for(let lv=2;lv<=level;lv++){const g=K.growth(seed,id,lv,u.shape,'balanced',!!u.flipped229);for(const [k,v] of Object.entries(g))growth222[k]=(growth222[k]||0)+v;}
 return {...u,level233:level,growth222,...(curve===278&&level>10?{advanced274:true}:{})};
}
const prim=['Red','Blue','Yellow'],support=['White','Black','Brown'],hybrid=['Spectral','Astral','Umbral'];
function rewards(seed,rank,stage,choice,o){
 const k=rankIndex(rank);profile(k);const n=mix(seed,stage*19+choice*101+784),out={...o};
 if(o.fragment&&o.fragmentCount){
  const pool=k===0?prim:k===1?support:k===3?hybrid:k===5?(n%10===0?['Rainbow']:hybrid):null;
  if(pool)out.fragment=pool[(n>>>10)%pool.length];
 }
 if(o.element&&(k===2||k===4||k===5))out.element={...o.element,type:k===2?'regular':'greater'};
 return out;
}
function route(seed,rank,stage,options,flipped,curve=false){return options.map((o,c)=>rewards(seed,rank,stage,c,{...o,team:o.team.map((u,i)=>enemy(seed,rank,stage,c,i,{...u,flipped229:flipped?!!flipped(seed,stage,c,i):!!u.flipped229},curve))}));}
window.FormationsBountyRanks241=Object.freeze({ranks,profiles,profiles270,profiles278,profile,enemy,rewards,route});
})();
