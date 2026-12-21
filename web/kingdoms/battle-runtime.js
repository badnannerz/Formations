/* Kingdoms GO4: runs ONLY in the sandboxed, separate Arena runtime. */
(()=>{'use strict';
const baseStats=f117Stats,baseCounts=f117Counts,baseOpening=hfLadderOpening,baseRefresh=f117Refresh;
const colorNames=['Red','Blue','Yellow','Green','Purple','Orange'];
function validArmy(a){return Array.isArray(a)&&a.length===5&&a.some(Boolean)&&a.every(u=>u===null||u&&Number.isInteger(u.shape)&&u.shape>=1&&u.shape<=10&&colorNames.includes(u.color)&&Number.isSafeInteger(u.count)&&u.count>0&&u.count<=1e9);}
function fight(army,enemy,seed){if(!validArmy(army)||!validArmy(enemy)||!Number.isSafeInteger(seed))throw Error('Invalid battle army or seed.');
const count=u=>u.kingdomCount||1;
f117Stats=(u,n)=>{const s=baseStats(u,1),c=u.kingdomCount&&n===u.kingdomCount?n:1;return {a:s.a*c,h:s.h*c};};
f117Counts=b=>b.every(u=>u.kingdomCount)?b.map(count):baseCounts(b);
hfLadderOpening=(team,limit,opening)=>{const o=baseOpening(team,limit,opening);if(team.every(u=>u.kingdomCount))return {...o,buffs:o.buffs.map((b,i)=>({...b,a:b.a*count(team[i]),h:b.h*count(team[i]),armor:b.armor*count(team[i])}))};return o;};
// Native healing already caps at living count × unitHP; enforce monotonic population
// even if a future inherited ability attempts resurrection. Opening HP changes unitHP,
// not count; temporary shield remains separate from the intrinsic pool.
const priorRaise=f122Raise;f122Raise=()=>[];
f117Refresh=u=>{baseRefresh(u);if(u.kingdomCount){u.stack=Math.min(u.stack,u.kingdomCount,u.kingdomLastCount??u.kingdomCount);u.kingdomLastCount=u.stack;u.h=Math.min(u.h,u.stack*u.unitHP);u.a=(u.fullA+u.brownAtk)*f117Fraction(u);}};
try{const teams=[army,enemy];const boards=teams.map((t,side)=>t.flatMap((u,i)=>u?[{...f171Unit(u.shape,F77_CO.indexOf(u.color),1,1),id:9900000+side*100+i,kingdomCount:u.count,flip245:false,reserve107:false}]:[]));
const result=f89PairFight({p:boards.map(board=>({board,hp:125,prev:[]})),settings:{shapes:Math.max(...boards.map(b=>b.length))<=3?3:5,architects06:false},seed:seed>>>0,round:1,wins:[0,0],lobby89:true});
const frames=result.frames;const final=frames.at(-1);if(!final||!frames[0])throw Error('Battle returned no frames.');
const survivors=teams.map((t,s)=>t.map((u,i)=>{if(!u)return null;const x=final.b[s].find(z=>z.id===9900000+s*100+i);return x?.stack>0?{...u,count:Math.min(u.count,x.stack)}:null;}));
// Replay only compact serializable data, never Arena globals or circular references.
const snapshots=frames.map(f=>({tick:f.tick,label:f.msg,b:f.b.map((b,s)=>b.map(u=>({slot:u.id-9900000-s*100,count:u.stack,h:u.h,max:u.max,armor:u.armor,a:u.a}))),event:f.event?.kind==='attack'?{side:f.event.side,from:f.event.from,to:f.event.to,damage:f.event.damage,killed:f.event.killed,extra:f.event.extra}:null}));
return {winner:result.winner,survivors,frames:snapshots,groups:frames[0].event?.groups?.map(g=>g.map(x=>x.name))||[[],[]]};
}finally{f117Stats=baseStats;f117Counts=baseCounts;hfLadderOpening=baseOpening;f117Refresh=baseRefresh;f122Raise=priorRaise;}}
window.KingdomsRuntime={fight};
window.addEventListener('message',e=>{if(e.source!==parent||!e.data||e.data.channel!=='kingdoms-go4'||e.data.type!=='fight')return;const {id,army,enemy,seed}=e.data;try{parent.postMessage({channel:'kingdoms-go4',type:'result',id,result:fight(army,enemy,seed)},'*');}catch(err){parent.postMessage({channel:'kingdoms-go4',type:'error',id,error:String(err.message||err)},'*');}});
parent.postMessage({channel:'kingdoms-go4',type:'ready'},'*');
})();
