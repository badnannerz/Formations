/* Kingdoms GO 6: handcrafted terrain, deterministic pathfinding and fog. */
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
// Encounters are keyed by stable tile ID; a guard blocks entry until cleared.
const u=(shape,color,count)=>({shape,color,count});
const guard=(...a)=>[...a,...Array(5-a.length).fill(null)];
const landmarks={
  65:{name:'Old watchtower',icon:'⚑',kind:'guard',seed:81307,enemy:guard(u(1,'Blue',6),u(3,'Red',4),u(4,'Yellow',2)),loot:{gold:250}},
  130:{name:'Willow Bridge',icon:'═',kind:'guard',seed:12723,enemy:guard(u(1,'Blue',10),u(3,'Red',8),u(4,'Yellow',5)),loot:{gold:350}},
  70:{name:'North crossing',icon:'═',kind:'guard',seed:57133,enemy:guard(u(3,'Red',8),u(4,'Blue',6),u(5,'Yellow',4)),loot:{gold:300}},
  165:{name:'Fernwood lumber camp',icon:'♣',kind:'mine',seed:49123,enemy:guard(u(1,'Red',4),u(2,'Blue',3),u(3,'Yellow',2)),yield:{wood:2},loot:{wood:3}},
  55:{name:'Ironroot ore mine',icon:'▲',kind:'mine',seed:59127,enemy:guard(u(4,'Blue',6),u(5,'Red',5),u(6,'Yellow',3)),yield:{ore:2},loot:{ore:3}},
  138:{name:'Eastern treasury',icon:'¤',kind:'mine',seed:98517,enemy:guard(u(5,'Yellow',7),u(6,'Red',5),u(7,'Blue',4)),yield:{gold:250},loot:{gold:500}},
  215:{name:'Moonlit essence spring',icon:'☾',kind:'mine',seed:67131,enemy:guard(u(2,'Blue',7),u(4,'Yellow',5),u(5,'Red',4)),yield:{essence:1},loot:{essence:1}},
  84:{name:'Stone quarry',icon:'◆',kind:'mine',seed:48103,enemy:guard(u(1,'Yellow',5),u(3,'Blue',3),u(4,'Red',2)),yield:{stone:2},loot:{stone:2}},
  94:{name:'Crystal deposit',icon:'◇',kind:'mine',seed:73219,enemy:guard(u(3,'Blue',7),u(4,'Yellow',5),u(5,'Red',3)),yield:{crystal:1},loot:{crystal:1}},
  124:{name:'Abandoned supplies',icon:'✦',kind:'pickup',loot:{wood:3,stone:2}},
  146:{name:'Roadside treasure',icon:'▣',kind:'pickup',loot:{gold:350}},
  106:{name:'Lost ore cart',icon:'✦',kind:'pickup',loot:{ore:3}},
  176:{name:'Forest cache',icon:'✦',kind:'pickup',loot:{gold:200,wood:2}},
  153:{name:'Crystal fragments',icon:'✦',kind:'pickup',loot:{crystal:2}}
};Object.assign(sites,landmarks);
const record=(w,i)=>w.progress?.[i];
const claimed=(w,i)=>record(w,i)?.claimed===true;
const enemy=(w,i)=>record(w,i)?.enemy??landmarks[i]?.enemy??null;
const blocked=(w,i)=>!!landmarks[i]?.enemy&&!claimed(w,i);
const near=(w,i)=>w.view==='map'&&w.explored.includes(i)&&(w.pos===i||neighbors(w.pos).includes(i));
function validProgress(w){const p=w.progress;if(p===undefined)return true;if(!p||typeof p!=='object'||Array.isArray(p))return false;return Object.entries(p).every(([k,v])=>{const i=+k,l=landmarks[i];if(String(i)!==k||!l||!w.explored.includes(i)||!v||typeof v.claimed!=='boolean'||!Number.isSafeInteger(v.attempts)||v.attempts<0||v.attempts>1000000)return false;if(!l.enemy)return v.claimed&&v.attempts===0&&v.enemy===null;return v.attempts>0&&Array.isArray(v.enemy)&&v.enemy.length===5&&v.enemy.every((x,j)=>x===null||l.enemy[j]&&x&&x.shape===l.enemy[j].shape&&x.color===l.enemy[j].color&&Number.isSafeInteger(x.count)&&x.count>0&&x.count<=l.enemy[j].count)&&(!v.claimed||!v.enemy.some(Boolean));});}
function income(w){const out={gold:300};for(const [k,l] of Object.entries(landmarks))if(l.yield&&claimed(w,k))for(const [r,n] of Object.entries(l.yield))out[r]=(out[r]||0)+n;return out;}
const index=(x,y)=>x>=0&&x<W&&y>=0&&y<H?y*W+x:-1;
const validIndex=i=>Number.isInteger(i)&&i>=0&&i<W*H;
const tile=i=>validIndex(i)?rows[Math.floor(i/W)][i%W]:null;
const cost=i=>terrain[tile(i)]?.cost??Infinity;
const neighbors=i=>{const x=i%W,y=Math.floor(i/W);return [index(x,y-1),index(x-1,y),index(x+1,y),index(x,y+1)].filter(validIndex);};
function visible(pos){if(!validIndex(pos))return [];const x=pos%W,y=Math.floor(pos/W),out=[];for(let j=0;j<W*H;j++)if(Math.abs(j%W-x)+Math.abs(Math.floor(j/W)-y)<=RADIUS)out.push(j);return out;}
function reveal(w){w.explored=[...new Set([...w.explored,...visible(w.pos)])].sort((a,b)=>a-b);}
function fresh(){return {pos:HOME,mp:MAX,view:'castle',explored:visible(HOME),progress:{}};}
function valid(w){return !!w&&validIndex(w.pos)&&Number.isFinite(cost(w.pos))&&Number.isInteger(w.mp)&&w.mp>=0&&w.mp<=MAX&&['map','castle'].includes(w.view)&&(w.view!=='castle'||w.pos===HOME)&&Array.isArray(w.explored)&&w.explored.length<=W*H&&w.explored.every((v,i)=>validIndex(v)&&(i===0||v>w.explored[i-1]))&&visible(w.pos).every(i=>w.explored.includes(i))&&validProgress(w);}
function inCastle(s){return !s.world||s.world.pos===HOME&&s.world.view==='castle';}
// Dijkstra over known tiles only. Stable numeric tie-breaking, no hidden terrain disclosure.
function routes(w){const known=new Set(w.explored),dist=Array(W*H).fill(Infinity),prev=Array(W*H).fill(-1),open=new Set([...known].filter(i=>Number.isFinite(cost(i))&&(!blocked(w,i)||i===w.pos)));dist[w.pos]=0;while(open.size){let at=-1,best=Infinity;for(const i of open)if(dist[i]<best||(dist[i]===best&&i<at)){at=i;best=dist[i];}if(at<0||!Number.isFinite(best))break;open.delete(at);for(const n of neighbors(at)){if(!open.has(n))continue;const d=best+cost(n);if(d<dist[n]){dist[n]=d;prev[n]=at;}}}return {dist,prev};}
function route(w,to,table=routes(w)){if(!validIndex(to)||!w.explored.includes(to)||!Number.isFinite(table.dist[to]))return null;const path=[];for(let i=to;i!==w.pos;i=table.prev[i]){if(i<0)return null;path.unshift(i);}return {path,cost:table.dist[to]};}
function act(s,a){const w=s.world;switch(a.type){case 'leave':if(!inCastle(s))throw Error('Already exploring.');if(!s.army.some(Boolean))throw Error('Recruit an army before leaving home.');w.view='map';return true;case 'enter':if(w.pos!==HOME||w.view!=='map')throw Error('Return to Seedling Grove first.');w.view='castle';return true;case 'travel':{if(w.view!=='map')throw Error('Leave the castle first.');if(!s.army.some(Boolean))throw Error('Your army is empty.');const r=route(w,a.to);if(!r||!r.path.length)throw Error('Choose a reachable explored tile.');if(r.cost>w.mp)throw Error('Not enough movement today.');for(const pos of r.path){w.pos=pos;w.mp-=cost(pos);reveal(w);}return true;}default:return false;}}
root.KingdomsWorld={W,H,HOME,MAX,RADIUS,rows,terrain,sites,landmarks,record,claimed,enemy,blocked,near,income,reveal,tile,cost,neighbors,visible,fresh,valid,inCastle,routes,route,act};if(typeof module!=='undefined')module.exports=root.KingdomsWorld;
})(globalThis);
