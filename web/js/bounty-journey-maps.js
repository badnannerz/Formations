/* Bounties Journey: persistent terrain snapshots, four areas per transition.
   Existing rank art only. Door/exit markers are overlays on real passable ground. */
(()=>{
'use strict';
const M=window.FormationsBountyMaps241,N=7,MAX=49;
const player=[44,45,46],enemy=[2,3,4],protectedTiles=new Set([...player,...enemy,9,10,11,37,38,39]);
const sidePockets=[14,20,21,27,28,34,15,19,22,26,29,33],cavePockets=[14,20,21,27,28,34];
const int=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max,rankOf=r=>typeof r==='string'?M.ranks.indexOf(r):r;
const passable=new Set(M.passable),blocked=new Set(M.blocked),weights=[0,35,65,100];
function mix(seed,n){let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return(x^(x>>>15))>>>0;}
function near(i){const x=i%N,y=Math.floor(i/N),out=[];if(x)out.push(i-1);if(x<N-1)out.push(i+1);if(y)out.push(i-N);if(y<N-1)out.push(i+N);return out;}
function reachable(walls,avoid=[]){const w=new Set([...walls,...avoid]),seen=new Set(player.filter(i=>!w.has(i))),q=[...seen];for(let k=0;k<q.length;k++)for(const v of near(q[k]))if(!w.has(v)&&!seen.has(v)){seen.add(v);q.push(v);}return seen;}
function ordered(candidates,seed,n){return [...candidates].sort((a,b)=>mix(seed,a+n)-mix(seed,b+n)||a-b);}
function make(seed,sourceRank,area,scene='main'){
 sourceRank=rankOf(sourceRank);if(!int(seed,0xffffffff)||!int(sourceRank,4)||!int(area,3)||!['main','cave'].includes(scene)||scene==='cave'&&area>1)throw Error('Invalid Bounty Journey terrain inputs');
 const s=mix(seed,sourceRank*331+area*43+(scene==='cave'?1009:0)+243),rank=scene==='cave'?2:sourceRank+(area>=2?1:0);
 const base=M.make(s,area%3,area&1,rank),source=M.make(mix(s,501),area%3,0,sourceRank),dest=M.make(mix(s,502),area%3,1,sourceRank+1);
 const cave=scene==='cave',walls=base.walls.slice(),tiles=Array.from({length:MAX},(_,i)=>{
  if(cave)return mix(s,i+720)%100<78?'paving':'path';
  const chosen=mix(s,i+432)%100<weights[area]?dest:source,t=chosen.tiles[i];
  // If a blended rank's art describes a blocked tile at this coordinate,
  // choose real ground instead; walkability belongs solely to THIS layout.
  return passable.has(t)?t:chosen.rank===0||chosen.rank===4?'grass':chosen.rank===2?'path':'paving';
 });
 let reachableMain=reachable(walls,enemy),exitTile=ordered(cave?[42,48]:[0,6],s,812).find(i=>reachableMain.has(i));
 // Preserve a genuine route to a far exit even if a full enemy deployment
 // remains standing. Do not create an exit that requires an impassable tile.
 if(exitTile===undefined){
  exitTile=ordered([0,6],s,812)[0];const approach=exitTile+7;for(const i of [approach,approach+(exitTile===0?1:-1)]){const k=walls.indexOf(i);if(k>=0)walls.splice(k,1);}
  reachableMain=reachable(walls,enemy);
  if(!reachableMain.has(exitTile)){
   // Rare pathological side pocket: open one connected path by removing the
   // minimum stable set of blockers along this side. Remaining cells stay connected.
   const side=exitTile===0?0:6;for(let y=1;y<=5;y++){const i=y*7+side,k=walls.indexOf(i);if(k>=0)walls.splice(k,1);}
   reachableMain=reachable(walls,enemy);
  }
 }
 // A visible cave entrance exists only on main areas one and two, away from
 // deployment, exit and cache. Guarding/entry/return belongs to Journey state.
 const caveTile=!cave&&area<2?ordered(cavePockets,s,918).find(i=>reachableMain.has(i)&&!walls.includes(i)&&i!==exitTile):null;
 if(caveTile===undefined)throw Error('No reachable cave opening');
 for(const i of walls)tiles[i]=cave?(mix(s,i+812)%3===0?'wall':'rock'):base.tiles[i];
 const cacheTiles=ordered(sidePockets,s,919).filter(i=>reachableMain.has(i)&&!walls.includes(i)&&i!==exitTile&&i!==caveTile);
 return {version:1,sourceRank,area,scene,rank,theme:cave?'cave':M.themes[rank],tiles,walls,cacheTiles,exitTile,caveTile};
}
function valid(v,seed,sourceRank,area,scene){
 if(!v||v.version!==1||!int(v.sourceRank,4)||!int(v.area,3)||!['main','cave'].includes(v.scene)||v.scene==='cave'&&v.area>1)return false;
 const cave=v.scene==='cave',rank=cave?2:v.sourceRank+(v.area>=2?1:0);
 if(v.rank!==rank||v.theme!==(cave?'cave':M.themes[rank])||!Array.isArray(v.tiles)||v.tiles.length!==MAX||v.tiles.some(t=>!passable.has(t)&&!blocked.has(t))||!Array.isArray(v.walls)||v.walls.length<1||v.walls.length>5||new Set(v.walls).size!==v.walls.length||v.walls.some(i=>!int(i,MAX-1)||protectedTiles.has(i))||!M.connected(v.walls))return false;
 const w=new Set(v.walls),r=reachable(v.walls,enemy);
 if(v.tiles.some((t,i)=>blocked.has(t)!==w.has(i))||cave&&v.walls.some(i=>!['rock','wall'].includes(v.tiles[i])))return false;
 if(!(cave?[42,48]:[0,6]).includes(v.exitTile)||w.has(v.exitTile)||!r.has(v.exitTile))return false;
 if(!cave&&v.area<2){if(!cavePockets.includes(v.caveTile)||w.has(v.caveTile)||!r.has(v.caveTile))return false;}else if(v.caveTile!==null)return false;
 if(!Array.isArray(v.cacheTiles)||!v.cacheTiles.length||new Set(v.cacheTiles).size!==v.cacheTiles.length||v.cacheTiles.some(i=>!sidePockets.includes(i)||i===v.exitTile||i===v.caveTile||w.has(i)||!r.has(i)))return false;
 // Provenance optional; old saved snapshots should be checked structurally,
 // not recreated. The caller supplies original journey seed and area explicitly.
 if(seed!==undefined&&sourceRank!==undefined&&area!==undefined&&scene!==undefined){try{return JSON.stringify(v)===JSON.stringify(make(seed,sourceRank,area,scene));}catch{return false;}}return true;
}
window.FormationsBountyJourneyMaps243=Object.freeze({make,valid,reachable});
})();
