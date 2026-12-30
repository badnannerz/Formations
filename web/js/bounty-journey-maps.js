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
function makeV1(seed,sourceRank,area,scene='main'){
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
function validV1(v,seed,sourceRank,area,scene){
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
// The advanced path uses alternating partial barriers, rather than scattered
// single rocks: two actual chokepoints with offset breaches. All passable
// terrain stays connected, and all markers remain reachable past enemy starts.
const advanceExit=[0,1,5,6,7,13,14,20,21,27],advanceCaveExit=[0,1,5,6,7,13,14,20,21,27,28,34],advanceCache=[...sidePockets,7,13,35,41,0,6],advancePalette=[['tree','tree','rock'],['rock','wall','tree'],['rock','rock','wall'],['wall','rock','wall'],['water','water','rock'],['wall','wall','rock']];
function distance(walls,avoid=[]){const w=new Set([...walls,...avoid]),d=new Map(player.filter(i=>!w.has(i)).map(i=>[i,0])),q=[...d.keys()];for(let k=0;k<q.length;k++)for(const v of near(q[k]))if(!w.has(v)&&!d.has(v)){d.set(v,d.get(q[k])+1);q.push(v);}return d;}
function advancedLayout(walls){if(walls.length<8||walls.length>12||!M.connected(walls))return false;const d=distance(walls,enemy);return advanceExit.some(i=>(d.get(i)||0)>=7)&&cavePockets.filter(i=>d.has(i)).length>=2&&advanceCache.filter(i=>d.has(i)).length>=3;}
function makeAdvanced(seed,sourceRank,area,scene){
 const old=makeV1(seed,sourceRank,area,scene),s=mix(seed,sourceRank*331+area*43+(scene==='cave'?1009:0)+244),cave=scene==='cave',tiles=old.tiles.slice();
 // Keep ground art where possible, but restore all old isolated blockers before
 // imposing the new topology. Cave art still uses only rock and wall blockers.
 for(const i of old.walls)tiles[i]=cave?'paving':old.rank===0||old.rank===4?'grass':old.rank===2?'path':'paving';
 let walls=[];
 // Try differently offset breach patterns. A two-cell opening on at least one
 // barrier leaves a useful lateral choice and avoids a one-file trap everywhere.
 for(let attempt=0;attempt<32&&!walls.length;attempt++){
  const left=mix(s,201+attempt)%2===0,low=(left?0:4)+mix(s,301+attempt)%3,high=(left?4:0)+mix(s,401+attempt)%3;
  const open=(x,second)=>new Set([x,second?(x===0?1:x===6?5:x+(mix(s,x+attempt+811)%2?1:-1)):x]);
  const upper=open(high,true),lower=open(low,mix(s,601+attempt)%2===0),candidate=[];
  for(let x=0;x<N;x++){if(!upper.has(x))candidate.push(14+x);if(!lower.has(x))candidate.push(28+x);}
  if(!advancedLayout(candidate))continue;
  const goal=8+mix(s,99)%5;
  for(const i of ordered([8,12,35,36,40,41,22,23,24,25,26],s,333+attempt)){
   if(candidate.length>=goal)break;if(protectedTiles.has(i)||candidate.includes(i))continue;const next=[...candidate,i];if(advancedLayout(next))candidate.push(i);
  }
  walls=candidate.sort((a,b)=>a-b);
 }
 if(!walls.length)throw Error('No connected advanced Bounty Journey terrain');
 const d=distance(walls,enemy),exitTile=ordered(cave?advanceCaveExit:advanceExit,s,812).find(i=>(d.get(i)||0)>=7),caveTile=!cave&&area<2?ordered(cavePockets,s,918).find(i=>d.has(i)&&i!==exitTile):null;
 const cacheTiles=ordered(advanceCache.filter(i=>d.has(i)&&i!==exitTile&&i!==caveTile),s,919);
 for(const i of walls)tiles[i]=cave?(mix(s,i+812)%3===0?'wall':'rock'):advancePalette[old.rank][mix(s,i+812)%3];
 return {...old,version:2,tiles,walls,cacheTiles,exitTile,caveTile,hiddenExit:!cave&&area===3};
}
function validAdvanced(v,seed,sourceRank,area,scene){
 if(!v||v.version!==2||!int(v.sourceRank,4)||!int(v.area,3)||!['main','cave'].includes(v.scene)||v.scene==='cave'&&v.area>1)return false;
 const cave=v.scene==='cave',rank=cave?2:v.sourceRank+(v.area>=2?1:0);
 if(v.rank!==rank||v.theme!==(cave?'cave':M.themes[rank])||v.hiddenExit!==(!cave&&v.area===3)||!Array.isArray(v.tiles)||v.tiles.length!==MAX||v.tiles.some(t=>!passable.has(t)&&!blocked.has(t))||!Array.isArray(v.walls)||new Set(v.walls).size!==v.walls.length||v.walls.some(i=>!int(i,MAX-1)||protectedTiles.has(i))||!advancedLayout(v.walls))return false;
 const w=new Set(v.walls),d=distance(v.walls,enemy);
 if(v.tiles.some((t,i)=>blocked.has(t)!==w.has(i))||cave&&v.walls.some(i=>!['rock','wall'].includes(v.tiles[i])))return false;
 if(!(cave?advanceCaveExit:advanceExit).includes(v.exitTile)||(d.get(v.exitTile)||0)<7)return false;
 if(!cave&&v.area<2){if(!cavePockets.includes(v.caveTile)||v.caveTile===v.exitTile||!d.has(v.caveTile))return false;}else if(v.caveTile!==null)return false;
 if(!Array.isArray(v.cacheTiles)||!v.cacheTiles.length||new Set(v.cacheTiles).size!==v.cacheTiles.length||v.cacheTiles.some(i=>!advanceCache.includes(i)||i===v.exitTile||i===v.caveTile||!d.has(i)))return false;
 if(seed!==undefined&&sourceRank!==undefined&&area!==undefined&&scene!==undefined){try{return JSON.stringify(v)===JSON.stringify(make(seed,sourceRank,area,scene,true));}catch{return false;}}
 return true;
}
function make(seed,sourceRank,area,scene='main',advanced=false){return advanced?makeAdvanced(seed,rankOf(sourceRank),area,scene):makeV1(seed,sourceRank,area,scene);}
function valid(v,seed,sourceRank,area,scene){return v?.version===2?validAdvanced(v,seed,sourceRank,area,scene):validV1(v,seed,sourceRank,area,scene);}

window.FormationsBountyJourneyMaps243=Object.freeze({make,valid,reachable});
})();
