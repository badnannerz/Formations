/* Kingdoms GO 5: handcrafted terrain, deterministic pathfinding and fog. */
(function(root){'use strict';
const rows=[
 'ffffhhffgg~ghhhfffff',
 'fffhhgffgg~ghhffffgf',
 'ffggggffgg~gggffgggf',
 'fggggrrrrrrrrrrrgggf',
 'fggggrffggg~gffrhhgf',
 'ggffgrfgggg~gffrhhgg',
 'grrrrrrrrrrrrrrrrrrg',
 'gggggffggg~gffgggrgg',
 'fgffgffggg~ghhgggrgg',
 'fffgghhhgg~ghhgggrgf',
 'ffffghhhgg~gfggrrrgf',
 'fffffggggg~gffffggff'
];
const W=20,H=12,HOME=6*W+2,MAX=12,RADIUS=3;
if(rows.length!==H||rows.some(r=>r.length!==W))throw Error('Invalid world terrain');
const terrain={r:{name:'Road',cost:1},g:{name:'Meadow',cost:2},f:{name:'Woodland',cost:3},h:{name:'Highlands',cost:3},'~':{name:'River',cost:Infinity}};
const sites={ [HOME]:{name:'Seedling Grove',icon:'⌂',kind:'home'},[3*W+5]:{name:'Old watchtower',icon:'⚑'},[6*W+10]:{name:'Willow Bridge',icon:'═'},[3*W+10]:{name:'North crossing',icon:'═'},[8*W+5]:{name:'Fernwood clearing',icon:'✦'},[2*W+15]:{name:'Ironroot foothills',icon:'▲'},[6*W+18]:{name:'Eastern road',icon:'⚑'},[10*W+15]:{name:'Moonlit hollow',icon:'☾'}};
const index=(x,y)=>x>=0&&x<W&&y>=0&&y<H?y*W+x:-1;
const validIndex=i=>Number.isInteger(i)&&i>=0&&i<W*H;
const tile=i=>validIndex(i)?rows[Math.floor(i/W)][i%W]:null;
const cost=i=>terrain[tile(i)]?.cost??Infinity;
const neighbors=i=>{const x=i%W,y=Math.floor(i/W);return [index(x,y-1),index(x-1,y),index(x+1,y),index(x,y+1)].filter(validIndex);};
function visible(pos){if(!validIndex(pos))return [];const x=pos%W,y=Math.floor(pos/W),out=[];for(let j=0;j<W*H;j++)if(Math.abs(j%W-x)+Math.abs(Math.floor(j/W)-y)<=RADIUS)out.push(j);return out;}
function reveal(w){w.explored=[...new Set([...w.explored,...visible(w.pos)])].sort((a,b)=>a-b);}
function fresh(){return {pos:HOME,mp:MAX,view:'castle',explored:visible(HOME)};}
function valid(w){return !!w&&validIndex(w.pos)&&Number.isFinite(cost(w.pos))&&Number.isInteger(w.mp)&&w.mp>=0&&w.mp<=MAX&&['map','castle'].includes(w.view)&&(w.view!=='castle'||w.pos===HOME)&&Array.isArray(w.explored)&&w.explored.length<=W*H&&w.explored.every((v,i)=>validIndex(v)&&(i===0||v>w.explored[i-1]))&&visible(w.pos).every(i=>w.explored.includes(i));}
function inCastle(s){return !s.world||s.world.pos===HOME&&s.world.view==='castle';}
// Dijkstra over known tiles only. Stable numeric tie-breaking, no hidden terrain disclosure.
function routes(w){const known=new Set(w.explored),dist=Array(W*H).fill(Infinity),prev=Array(W*H).fill(-1),open=new Set([...known].filter(i=>Number.isFinite(cost(i))));dist[w.pos]=0;while(open.size){let at=-1,best=Infinity;for(const i of open)if(dist[i]<best||(dist[i]===best&&i<at)){at=i;best=dist[i];}if(at<0||!Number.isFinite(best))break;open.delete(at);for(const n of neighbors(at)){if(!open.has(n))continue;const d=best+cost(n);if(d<dist[n]){dist[n]=d;prev[n]=at;}}}return {dist,prev};}
function route(w,to,table=routes(w)){if(!validIndex(to)||!w.explored.includes(to)||!Number.isFinite(table.dist[to]))return null;const path=[];for(let i=to;i!==w.pos;i=table.prev[i]){if(i<0)return null;path.unshift(i);}return {path,cost:table.dist[to]};}
function act(s,a){const w=s.world;switch(a.type){case 'leave':if(!inCastle(s))throw Error('Already exploring.');if(!s.army.some(Boolean))throw Error('Recruit an army before leaving home.');w.view='map';return true;case 'enter':if(w.pos!==HOME||w.view!=='map')throw Error('Return to Seedling Grove first.');w.view='castle';return true;case 'travel':{if(w.view!=='map')throw Error('Leave the castle first.');if(!s.army.some(Boolean))throw Error('Your army is empty.');const r=route(w,a.to);if(!r||!r.path.length)throw Error('Choose a reachable explored tile.');if(r.cost>w.mp)throw Error('Not enough movement today.');for(const pos of r.path){w.pos=pos;w.mp-=cost(pos);reveal(w);}return true;}default:return false;}}
root.KingdomsWorld={W,H,HOME,MAX,RADIUS,rows,terrain,sites,tile,cost,neighbors,visible,fresh,valid,inCastle,routes,route,act};if(typeof module!=='undefined')module.exports=root.KingdomsWorld;
})(globalThis);
