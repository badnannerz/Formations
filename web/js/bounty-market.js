/* Finite, deterministic Bounties camp market. No real-money purchases or global save access. */
(()=>{
'use strict';
const MAX=1000000,RANKS=['trail','scout','veteran','elite','master','mythic'],PRIMARY=['Red','Blue','Yellow'],SECONDARY=['Orange','Green','Purple'],SUPPORT=['White','Black','Brown'],HYBRID=['Spectral','Astral','Umbral'],TERTIARY=['Chartreuse','Cyan','Magenta','Indigo','Vermillion','Amber'];
const FRAGMENTS=[...PRIMARY,...SUPPORT,...HYBRID,'Rainbow'],WEAPONS=[...PRIMARY,...SECONDARY,...SUPPORT,...HYBRID,...TERTIARY,'Rainbow'];
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x),int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max,own=(x,k)=>Object.hasOwn(x,k);
function hash(seed,n){let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return (x^(x>>>15))>>>0;}
function rank(p){let r=-1;for(let i=0;i<RANKS.length;i++)if(int(p?.rankWon?.[RANKS[i]],1,MAX))r=i;return r;}
function readyProfile(p){return obj(p)&&int(p.growthSeed222,0,0xffffffff)&&int(p.completed,0,MAX)&&int(p.seals,0,MAX)&&obj(p.fragments)&&obj(p.elements)&&obj(p.elements.regular)&&obj(p.elements.greater)&&obj(p.weapons221);}
function fragPrice(color){return PRIMARY.includes(color)?2:SUPPORT.includes(color)?4:HYBRID.includes(color)?6:8;}
function weaponPrice(color){return PRIMARY.includes(color)?12:SECONDARY.includes(color)?18:SUPPORT.includes(color)?22:28;}
function generate(seed,clear,r){
 const base=hash(seed,Math.imul(clear+1,919)+Math.imul(r+2,7919))>>>0;let lane=0;
 const roll=n=>hash(base,++lane)%n,pick=a=>a[roll(a.length)],slots=[];
 function add(kind,key,price,initial){slots.push({id:'c'+clear+'-'+kind+'-'+key,kind,key,price,initial,remaining:initial});}
 // Two primary colors are guaranteed without creating infinite supplies.
 const primary=PRIMARY.slice(),first=primary.splice(roll(primary.length),1)[0],second=primary.splice(roll(primary.length),1)[0],amount=()=>1+roll(3);add('fragment',first,fragPrice(first),amount());add('fragment',second,fragPrice(second),amount());
 const count=3+roll(2),pool=[...PRIMARY.map(c=>[c,6]),...SUPPORT.map(c=>[c,3]),...(r>=2?HYBRID.map(c=>[c,1]):[]),...(r>=4?[['Rainbow',1]]:[])].filter(([c])=>c!==first&&c!==second);
 while(slots.length<count&&pool.length){let v=roll(pool.reduce((n,x)=>n+x[1],0)),i=0;while(v>=pool[i][1])v-=pool[i++][1];const [c]=pool.splice(i,1)[0];add('fragment',c,fragPrice(c),PRIMARY.includes(c)||SUPPORT.includes(c)?amount():1);}
 const shapeMax=[2,3,4,6,7,9,10][r+1];
 if(roll(100)<30){const shape=1+roll(shapeMax);add('regular',shape,6+shape,1);}
 if(r>=2&&roll(100)<(r>=4?14:8)){const shape=1+roll(shapeMax);add('greater',shape,16+2*shape,1);}
 if(r>=2&&roll(100)<(r>=4?8:6)){
  const rare=roll(100)<15;
  const color=rare?pick([...SUPPORT,...(r>=3?TERTIARY:[]),...(r>=4?HYBRID:[])]):pick([...PRIMARY,...SECONDARY]);
  add('weapon',color,weaponPrice(color),1);
 }
 return {version:1,clear,rank:r,slots};
}
function valid(p){
 if(!obj(p)||!own(p,'market237'))return true;
 const s=p.market237;if(!readyProfile(p)||!obj(s)||s.version!==1||!int(s.clear,0,p.completed)||!int(s.rank,-1,5)||s.rank>rank(p)||!Array.isArray(s.slots))return false;
 if(s.clear===p.completed&&s.rank!==rank(p))return false;
 const expected=generate(p.growthSeed222,s.clear,s.rank);
 return s.slots.length===expected.slots.length&&s.slots.every((a,i)=>{const b=expected.slots[i];return obj(a)&&Object.keys(a).length===6&&a.id===b.id&&a.kind===b.kind&&a.key===b.key&&a.price===b.price&&a.initial===b.initial&&int(a.remaining,0,b.initial);});
}
function ensure(p){
 if(!readyProfile(p)||!valid(p))return null;
 if(p.run!==null)return p.market237||null;
 if(!p.market237||p.market237.clear!==p.completed)p.market237=generate(p.growthSeed222,p.completed,rank(p));
 return p.market237;
}
function itemBag(p,item){switch(item.kind){case 'fragment':return p.fragments;case 'regular':return p.elements.regular;case 'greater':return p.elements.greater;case 'weapon':return p.weapons221;default:return null;}}
function preview(p,id,quantity=1){
 if(!readyProfile(p)||p.run!==null||!valid(p)||!p.market237||p.market237.clear!==p.completed||typeof id!=='string'||!int(quantity,1,3))return null;
 const item=p.market237.slots.find(x=>x.id===id),bag=item&&itemBag(p,item);if(!item||!bag||quantity>item.remaining)return null;
 const current=bag[item.key]??0,cost=item.price*quantity;if(!int(current,0,MAX)||current+quantity>MAX||cost>p.seals)return null;
 return {id:item.id,kind:item.kind,key:item.key,quantity,cost,sealsAfter:p.seals-cost,remainingAfter:item.remaining-quantity,balanceAfter:current+quantity};
}
function buy(p,id,quantity=1){
 const plan=preview(p,id,quantity);if(!plan)return null;
 const item=p.market237.slots.find(x=>x.id===id),bag=itemBag(p,item);
 p.seals=plan.sealsAfter;item.remaining=plan.remainingAfter;bag[item.key]=plan.balanceAfter;return plan;
}
window.FormationsBountyMarket237=Object.freeze({ensure,valid,preview,buy,rank,fragPrice,weaponPrice});
})();
