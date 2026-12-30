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
function distance(walls,avoid=[],starts=player){const w=new Set([...walls,...avoid]),d=new Map(starts.filter(i=>!w.has(i)).map(i=>[i,0])),q=[...d.keys()];for(let k=0;k<q.length;k++)for(const v of near(q[k]))if(!w.has(v)&&!d.has(v)){d.set(v,d.get(q[k])+1);q.push(v);}return d;}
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
function make(seed,sourceRank,area,scene='main',advanced=false,branch=false,open=false){if(open)return makeOpen264(seed,rankOf(sourceRank),area,scene);if(branch)return makeBranch(seed,rankOf(sourceRank),area,scene);return advanced?makeAdvanced(seed,rankOf(sourceRank),area,scene):makeV1(seed,sourceRank,area,scene);}
function valid(v,seed,sourceRank,area,scene){return v?.version===4?validOpen264(v,seed,sourceRank,area,scene):v?.version===3?validBranch(v,seed,sourceRank,area,scene):v?.version===2?validAdvanced(v,seed,sourceRank,area,scene):validV1(v,seed,sourceRank,area,scene);}

// Branch eligibility is independent of scene generation, including on reload.
function hasFork(seed,sourceRank,area){sourceRank=rankOf(sourceRank);if(!int(seed,0xffffffff)||!int(sourceRank,4)||!int(area,2))return false;const s=mix(seed,sourceRank*331+249),picked=[0,1,2].filter(a=>mix(s,a+360)%100<40).sort((a,b)=>mix(s,a+361)-mix(s,b+361)||a-b).slice(0,2);return picked.includes(area);}
function forkCandidates(base){const d=distance(base.walls,enemy);return advanceExit.filter(i=>i!==base.exitTile&&i!==base.caveTile&&(d.get(i)||0)>=5&&Math.abs(i%7-base.exitTile%7)+Math.abs(Math.floor(i/7)-Math.floor(base.exitTile/7))>=3);}
function makeBranch(seed,sourceRank,area,scene){
 if(!int(seed,0xffffffff)||!int(sourceRank,4)||!int(area,3)||!['main','cave','side'].includes(scene)||scene==='cave'&&area>1||scene==='side'&&!hasFork(seed,sourceRank,area))throw Error('Invalid branched Journey inputs');
 const s=mix(seed,sourceRank*331+area*43+249);
 if(scene!=='side'){
  // Find a deterministic winding map with a genuine second tunnel far enough
  // from the first. Eligibility remains fixed even if a layout needs retry.
  for(let n=0;n<32;n++){
   const base=makeAdvanced(n?mix(seed,n+249):seed,sourceRank,area,scene),fork=scene==='main'&&hasFork(seed,sourceRank,area),candidates=fork?forkCandidates(base):[];
   if(fork&&!candidates.length)continue;
   const forkTile=fork?ordered(candidates,s,919)[0]:null,cacheTiles=base.cacheTiles.filter(i=>i!==forkTile);
   return {...base,version:3,forkTile,cacheTiles};
  }
  throw Error('No reachable fork layout');
 }
 // Side tunnels are independent winding chambers. The chest is an actual
 // cul-de-sac (one traversable neighbor), not a decorative impassable tile.
 for(let n=0;n<32;n++){
  const base=makeAdvanced(mix(s,n+810),sourceRank,area%2,'cave');
  for(const chest of ordered([0,6],s,n+611))for(const blockedNeighbor of ordered(near(chest),s,n+612)){
   const other=near(chest).find(i=>i!==blockedNeighbor),walls=[...new Set([...base.walls,blockedNeighbor])].filter(i=>i!==chest&&i!==other);
   if(walls.length>12){const remove=ordered(walls.filter(i=>i!==blockedNeighbor),s,n+613)[0];walls.splice(walls.indexOf(remove),1);}
   walls.sort((a,b)=>a-b);
   if(!advancedLayout(walls)||protectedTiles.has(blockedNeighbor))continue;
   const d=distance(walls),exitTile=ordered([42,48],s,n+614).find(i=>d.has(i)&&(distance(walls,[],[i]).get(chest)||0)>=8);if(exitTile===undefined||(d.get(chest)||0)<8)continue;
   const tiles=base.tiles.map((t,i)=>walls.includes(i)?mix(s,i+815)%3===0?'wall':'rock':blocked.has(t)?'paving':t);
   return {version:3,sourceRank,area,scene,rank:2,theme:'cave',tiles,walls,cacheTiles:[chest],exitTile,caveTile:null,hiddenExit:false,forkTile:null};
  }
 }
 throw Error('No connected side treasure chamber');
}
function validBranch(v,seed,sourceRank,area,scene){
 if(!v||v.version!==3||!int(v.sourceRank,4)||!int(v.area,3)||!['main','cave','side'].includes(v.scene))return false;
 if(v.scene!=='side'){
  const {forkTile,...base}=v;if(!validAdvanced({...base,version:2}))return false;
  if(forkTile!==null&&(v.scene!=='main'||v.area>2||!forkCandidates(v).includes(forkTile)||v.cacheTiles.includes(forkTile)))return false;
 }else{
  if(v.area>2||v.rank!==2||v.theme!=='cave'||v.caveTile!==null||v.hiddenExit!==false||v.forkTile!==null||!Array.isArray(v.tiles)||v.tiles.length!==MAX||v.tiles.some(t=>!passable.has(t)&&!['rock','wall'].includes(t))||!Array.isArray(v.walls)||new Set(v.walls).size!==v.walls.length||v.walls.some(i=>!int(i,MAX-1)||protectedTiles.has(i))||!advancedLayout(v.walls)||v.tiles.some((t,i)=>blocked.has(t)!==v.walls.includes(i)))return false;
  const d=distance(v.walls);if(![42,48].includes(v.exitTile)||!d.has(v.exitTile)||!Array.isArray(v.cacheTiles)||v.cacheTiles.length!==1||![0,6].includes(v.cacheTiles[0])||(d.get(v.cacheTiles[0])||0)<8||(distance(v.walls,[],[v.exitTile]).get(v.cacheTiles[0])||0)<8||near(v.cacheTiles[0]).filter(i=>!v.walls.includes(i)).length!==1)return false;
 }
 if(seed!==undefined&&sourceRank!==undefined&&area!==undefined&&scene!==undefined){try{return JSON.stringify(v)===JSON.stringify(make(seed,sourceRank,area,scene,true,true));}catch{return false;}}return true;
}

// V4: open clearings with small clusters. One short intentional gate may
// appear in ONE of four main areas, and occasionally one cave. Preserve old
// snapshot generators and branch eligibility exactly for parked Journeys.
function gateArea264(seed,rank,scene){const v=mix(seed,rank*331+(scene==='cave'?8142:8141));return scene==='main'?(v%100<80?mix(v,1)%4:-1):scene==='cave'?(v%100<40?mix(v,1)%2:-1):-1;}
function openSquares264(walls){const w=new Set(walls);let open=0;for(let y=0;y<6;y++)for(let x=0;x<6;x++){const i=y*7+x;if([i,i+1,i+7,i+8].every(v=>!w.has(v)))open++;}return open;}
function art264(base,i,cave,s){const t=base.tiles[i];return passable.has(t)?t:cave?'paving':base.rank===0||base.rank===4?'grass':base.rank===2?'path':'paving';}
function articulations264(walls){const w=new Set(walls),discovery=Array(MAX).fill(-1),low=Array(MAX).fill(-1),out=new Set();let step=0;function dfs(i,parent){discovery[i]=low[i]=step++;let children=0;for(const v of near(i)){if(w.has(v))continue;if(discovery[v]===-1){children++;dfs(v,i);low[i]=Math.min(low[i],low[v]);if(parent!==-1&&low[v]>=discovery[i])out.add(i);}else if(v!==parent)low[i]=Math.min(low[i],discovery[v]);}if(parent===-1&&children>1)out.add(i);}for(let i=0;i<MAX;i++)if(!w.has(i)&&discovery[i]===-1)dfs(i,-1);return [...out];}
function openLayout264(walls,gate=null,chest=null){
 if(!Array.isArray(walls)||walls.length<3||walls.length>8||new Set(walls).size!==walls.length||walls.some(i=>!int(i,MAX-1)||protectedTiles.has(i))||!M.connected(walls)||openSquares264(walls)<18)return false;
 const w=new Set(walls),arts=articulations264(walls);
 if(gate!==null){if(!int(gate,27)||gate<21||gate%7<2||gate%7>4||w.has(gate)||Array.from({length:7},(_,x)=>21+x).some(i=>i!==gate&&!w.has(i)))return false;if(!arts.includes(gate)||arts.some(i=>![gate-7,gate,gate+7].includes(i)))return false;}
 else if(chest!==null){if(![0,6].includes(chest)||w.has(chest)||near(chest).filter(i=>!w.has(i)).length!==1||arts.some(i=>!near(chest).includes(i)))return false;}
 else if(arts.length)return false;
 // Ordinary routes remain broadly open, including all rows outside the
 // deliberate single-tile gate. Never create a corridor chain.
 for(let y=0;y<7;y++)if(y!==3||gate===null){if(Array.from({length:7},(_,x)=>y*7+x).filter(i=>!w.has(i)).length<4)return false;}
 return true;
}
function makeOpen264(seed,sourceRank,area,scene){
 if(!int(seed,0xffffffff)||!int(sourceRank,4)||!int(area,3)||!['main','cave','side'].includes(scene)||scene==='cave'&&area>1||scene==='side'&&!hasFork(seed,sourceRank,area))throw Error('Invalid open Journey inputs');
 const side=scene==='side',cave=scene!=='main',base=makeV1(seed,sourceRank,side?area%2:area,cave?'cave':'main'),s=mix(seed,sourceRank*331+area*43+(scene==='cave'?1009:scene==='side'?2117:0)+264),hasGate=gateArea264(seed,sourceRank,scene)===area,gate=hasGate?23+mix(s,41)%3:null,needsFork=scene==='main'&&hasFork(seed,sourceRank,area);
 const candidates=Array.from({length:MAX},(_,i)=>i).filter(i=>!protectedTiles.has(i)&&![0,6,42,48].includes(i));
 for(let attempt=0;attempt<80;attempt++){
  const chest=side?ordered([0,6],s,811)[0]:null,mandatory=gate!==null?Array.from({length:7},(_,x)=>21+x).filter(i=>i!==gate):side?[ordered(near(chest),s,811+attempt)[0]]:[],reserved=new Set([...(gate!==null?[gate,gate-7,gate+7]:[]),...(side?[chest,...near(chest).filter(i=>!mandatory.includes(i))]:[])]),goal=gate!==null?6+mix(s,81+attempt)%3:3+mix(s,81+attempt)%4,walls=mandatory.slice();
  // Grow a tiny cluster and then add isolated cover. Failed layouts retry
  // deterministically rather than carving long barriers.
  const available=ordered(candidates,s,901+attempt*97).filter(i=>!reserved.has(i)&&!walls.includes(i));
  if(gate===null&&available.length){const anchor=available.find(i=>i>=7&&i<=41&&i%7>0&&i%7<6)??available[0];walls.push(anchor);if(mix(s,attempt+365)%100<70){const adjacent=ordered(near(anchor).filter(i=>available.includes(i)&&!walls.includes(i)),s,1011+attempt)[0];if(adjacent!==undefined)walls.push(adjacent);}}
  for(const i of available){if(walls.length>=goal)break;if(!walls.includes(i))walls.push(i);}
  walls.sort((a,b)=>a-b);if(!openLayout264(walls,gate,chest))continue;
  const d=distance(walls,side?[]:enemy),exitTile=side?(chest===0?48:42):ordered(cave?advanceCaveExit:advanceExit,s,812).find(i=>(d.get(i)||0)>=7);
  if(exitTile===undefined||!d.has(exitTile)||side&&((d.get(chest)||0)<8||(distance(walls,[],[exitTile]).get(chest)||0)<8))continue;
  const caveTile=scene==='main'&&area<2?ordered(cavePockets,s,918).find(i=>d.has(i)&&i!==exitTile):null;if(caveTile===undefined)continue;
  const partial={walls,exitTile,caveTile},forkTile=needsFork?ordered(forkCandidates(partial),s,919)[0]:null;if(needsFork&&forkTile===undefined)continue;
  const cacheTiles=side?[chest]:ordered(advanceCache.filter(i=>d.has(i)&&i!==exitTile&&i!==caveTile&&i!==forkTile),s,919);if(!cacheTiles.length)continue;
  const w=new Set(walls),tiles=base.tiles.map((t,i)=>w.has(i)?(cave?(mix(s,i+812)%3===0?'wall':'rock'):advancePalette[base.rank][mix(s,i+812)%3]):art264(base,i,cave,s));
  return {...base,version:4,area,scene,rank:cave?2:base.rank,theme:cave?'cave':base.theme,tiles,walls,cacheTiles,exitTile,caveTile,hiddenExit:scene==='main'&&area===3,forkTile,gate264:gate};
 }
 throw Error('No connected open Journey clearing');
}
function validOpen264(v,seed,rank,area,scene){
 if(!v||v.version!==4||!int(v.sourceRank,4)||!int(v.area,3)||!['main','cave','side'].includes(v.scene)||v.scene==='cave'&&v.area>1||v.scene==='side'&&v.area>2)return false;
 const side=v.scene==='side',cave=v.scene!=='main',r=cave?2:v.sourceRank+(v.area>=2?1:0),chest=side?v.cacheTiles?.[0]:null;
 if(v.rank!==r||v.theme!==(cave?'cave':M.themes[r])||v.hiddenExit!==(!cave&&v.area===3)||!Object.hasOwn(v,'gate264')||side&&v.gate264!==null||!openLayout264(v.walls,v.gate264,chest)||!Array.isArray(v.tiles)||v.tiles.length!==MAX||v.tiles.some(t=>!passable.has(t)&&!blocked.has(t)))return false;
 const w=new Set(v.walls),d=distance(v.walls,side?[]:enemy);
 if(v.tiles.some((t,i)=>blocked.has(t)!==w.has(i))||cave&&v.walls.some(i=>!['rock','wall'].includes(v.tiles[i])))return false;
 if(side){if(![42,48].includes(v.exitTile)||!d.has(v.exitTile)||!Array.isArray(v.cacheTiles)||v.cacheTiles.length!==1||(d.get(chest)||0)<8||(distance(v.walls,[],[v.exitTile]).get(chest)||0)<8||v.caveTile!==null||v.forkTile!==null)return false;}
 else{if(!(cave?advanceCaveExit:advanceExit).includes(v.exitTile)||(d.get(v.exitTile)||0)<7)return false;if(!cave&&v.area<2){if(!cavePockets.includes(v.caveTile)||v.caveTile===v.exitTile||!d.has(v.caveTile))return false;}else if(v.caveTile!==null)return false;if(v.forkTile!==null&&(cave||v.area>2||!forkCandidates(v).includes(v.forkTile)))return false;if(!Array.isArray(v.cacheTiles)||!v.cacheTiles.length||new Set(v.cacheTiles).size!==v.cacheTiles.length||v.cacheTiles.some(i=>!advanceCache.includes(i)||i===v.exitTile||i===v.caveTile||i===v.forkTile||!d.has(i)))return false;}
 if(seed!==undefined&&rank!==undefined&&area!==undefined&&scene!==undefined){try{return JSON.stringify(v)===JSON.stringify(makeOpen264(seed,rankOf(rank),area,scene));}catch{return false;}}return true;
}
window.FormationsBountyJourneyMaps243=Object.freeze({make,valid,reachable,hasFork});
})();
