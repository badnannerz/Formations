/* Deterministic rank terrain for the 7×7 class Bounty board.
   Generated once per map; save the returned snapshot. Never regenerate old saves. */
(()=>{
'use strict';
const N=7,MAX=N*N,rankNames=['trail','scout','veteran','elite','master','mythic'];
const themes=['forest','moss-ruins','rocky-ridge','sand-courtyard','marsh','citadel'];
const passable=['grass','flowers','path','paving'],blocked=['tree','rock','wall','water'];
const allTiles=new Set([...passable,...blocked]),spawn=new Set([2,3,4,44,45,46]);
const protectedTiles=new Set([...spawn,9,10,11,37,38,39]);
// Never use decorative chest/campfire/arch/fog as ordinary terrain; the existing
// cache/fog UI owns those icons. All displayed water is a real obstacle.
const motif=[
 [[8,40,15],[14,33,26],[15,34,22],[21,27,16]],           // open forest / tree clumps
 [[15,22,26,33],[16,23,32,39],[14,21,25,32],[15,16,33,34]], // ruined perimeter
 [[14,15,23,32],[16,17,26,34],[21,22,31,32],[15,23,24,34]], // rocky route
 [[15,16,32,33],[21,22,26,27],[14,15,33,34],[16,17,30,31]], // courtyard flanks
 [[14,15,21,22,34],[15,22,23,32,33],[16,17,24,31,32],[21,22,26,27,33]], // water pools
 [[15,16,21,25,32],[16,17,26,32,33],[14,15,22,26,33],[15,22,24,31,32]]  // citadel gates
];
const counts=[[2,3],[3,4],[3,4],[3,4],[4,5],[4,5]];
const palette=[
 ['tree','tree','rock'],
 ['rock','wall','rock'],
 ['rock','rock','rock'],
 ['wall','rock','wall'],
 ['water','water','water'],
 ['wall','wall','rock']
];
const mix=(seed,n)=>{let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return(x^(x>>>15))>>>0;};
const int=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
const near=i=>{const x=i%N,y=Math.floor(i/N),out=[];if(x)out.push(i-1);if(x<N-1)out.push(i+1);if(y)out.push(i-N);if(y<N-1)out.push(i+N);return out;};
function connected(walls){
 const w=new Set(walls),first=Array.from({length:MAX},(_,i)=>i).find(i=>!w.has(i));if(first===undefined)return false;
 const seen=new Set([first]),q=[first];for(let k=0;k<q.length;k++)for(const v of near(q[k]))if(!w.has(v)&&!seen.has(v)){seen.add(v);q.push(v);}
 return seen.size===MAX-w.size;
}
function transform(i,flags){let x=i%N,y=Math.floor(i/N);if(flags&1)x=N-1-x;if(flags&2)y=N-1-y;return y*N+x;}
function ground(seed,rank,i){
 const x=i%N,y=Math.floor(i/N),n=mix(seed,i+300)%100,shift=(mix(seed,y+99)%3)-1;
 switch(rank){
 case 0:return x===3+shift&&n<78?'path':n<64?'grass':n<85?'flowers':'path';
 case 1:return (x>0&&x<6&&y>0&&y<6&&n<72)||n<30?'paving':n<70?'grass':n<87?'flowers':'path';
 case 2:return Math.abs(x-3-shift)<=1||n<57?'path':n<84?'grass':n<95?'paving':'flowers';
 case 3:return x>=2&&x<=4&&y>=1&&y<=5&&n<80?'paving':n<68?'path':n<93?'paving':'grass';
 case 4:return x===3||n<30?'path':n<76?'grass':n<91?'flowers':'paving';
 case 5:return x>=1&&x<=5&&n<90||n<65?'paving':n<91?'path':n<98?'grass':'flowers';
 default:return 'grass';
 }
}
function normalizeRank(rank){return typeof rank==='string'?rankNames.indexOf(rank):rank;}
function make(seed,stage,choice,rank){
 rank=normalizeRank(rank);if(!int(seed,0xffffffff)||!int(stage,2)||!int(choice,1)||!int(rank,5))throw Error('Invalid Bounty terrain seed/rank/stage/choice');
 const s=mix(seed,rank*97+stage*17+choice*7+241),patterns=motif[rank],p=patterns[mix(s,0)%patterns.length],flags=mix(s,1)%4,desired=counts[rank][0]+mix(s,2)%(counts[rank][1]-counts[rank][0]+1);
 // Pattern plus deterministic shuffled fallback interior pockets. Connectivity
 // checked for every blocker, so no pocket cut-off and no spawn obstruction.
 const fallback=Array.from({length:MAX},(_,i)=>i).filter(i=>Math.floor(i/N)>=1&&Math.floor(i/N)<=5).sort((a,b)=>mix(s,a+50)-mix(s,b+50)||a-b);
 const candidates=[...p.map(i=>transform(i,flags)),...fallback],walls=[];
 for(const i of candidates){if(walls.length>=desired)break;if(protectedTiles.has(i)||walls.includes(i))continue;const next=[...walls,i];if(connected(next))walls.push(i);}
 walls.sort((a,b)=>a-b);const tiles=Array.from({length:MAX},(_,i)=>ground(s,rank,i));
 for(const i of walls)tiles[i]=palette[rank][mix(s,i+241)%palette[rank].length];
 // Cache selection comes from meaningful side pockets, not deployment squares
 // or the spawn approaches. Caller still chooses whether any cache exists.
 const cacheTiles=[21,27,14,20,28,34,15,19,29,33,22,26].filter(i=>!walls.includes(i)&&!protectedTiles.has(i)).sort((a,b)=>mix(s,a+715)-mix(s,b+715)||a-b);
 return {version:1,rank,theme:themes[rank],tiles,walls,cacheTiles};
}
function valid(snapshot,seed,stage,choice,rank){
 if(!snapshot||snapshot.version!==1||!int(snapshot.rank,5)||snapshot.theme!==themes[snapshot.rank]||!Array.isArray(snapshot.tiles)||snapshot.tiles.length!==MAX||snapshot.tiles.some(t=>!allTiles.has(t))||!Array.isArray(snapshot.walls)||snapshot.walls.length<counts[snapshot.rank][0]||snapshot.walls.length>counts[snapshot.rank][1])return false;
 if(new Set(snapshot.walls).size!==snapshot.walls.length||snapshot.walls.some(i=>!int(i,MAX-1)||protectedTiles.has(i))||!connected(snapshot.walls))return false;
 const w=new Set(snapshot.walls);if(snapshot.tiles.some((t,i)=>blocked.includes(t)!==w.has(i)||w.has(i)&&!palette[snapshot.rank].includes(t)))return false;
 if(!Array.isArray(snapshot.cacheTiles)||!snapshot.cacheTiles.length||new Set(snapshot.cacheTiles).size!==snapshot.cacheTiles.length||snapshot.cacheTiles.some(i=>!int(i,MAX-1)||w.has(i)||protectedTiles.has(i)||Math.floor(i/N)<2||Math.floor(i/N)>4||i%N>1&&i%N<5))return false;
 // Only check provenance when the original incoming seed (not map.seed's mixed
 // battle RNG), stage, choice and rank are all explicitly provided. Structural
 // validation deliberately preserves existing saved snapshots without reroll.
 if(seed!==undefined&&stage!==undefined&&choice!==undefined&&rank!==undefined){try{const expected=make(seed,stage,choice,rank);return expected.rank===snapshot.rank&&expected.theme===snapshot.theme&&['tiles','walls','cacheTiles'].every(k=>expected[k].length===snapshot[k].length&&expected[k].every((v,i)=>v===snapshot[k][i]));}catch{return false;}}
 return true;
}
window.FormationsBountyMaps241=Object.freeze({make,valid,connected,themes:Object.freeze(themes),ranks:Object.freeze(rankNames),passable:Object.freeze(passable),blocked:Object.freeze(blocked)});
})();
