/* Bounties-only dedicated physical weapon merchant and quality refinement.
   Stock is deterministic from the company seed and completed bounty count;
   only caller-owned validated profile clones are mutated. */
(()=>{'use strict';
const W=()=>window.FormationsBountyWeapons255,V=()=>window.FormationsBountyWeaponVariants257,MAX=1000000,own=(o,k)=>Object.hasOwn(o,k),obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max,get=(o,k)=>own(o,k)?o[k]:0;
const ranks=['trail','scout','veteran','elite','master','mythic'],pools=[['Red','Blue','Yellow'],['Orange','Green','Purple'],['White','Black','Brown'],['Chartreuse','Cyan','Magenta','Indigo','Vermillion','Amber'],['Spectral','Astral','Umbral','Rainbow'],['Pink','Olive','Casal']];
// Versions of these fixed tables are part of persisted merchant validation.
const hueWeights=[[100,0,0,0,0,0],[80,20,0,0,0,0],[65,23,12,0,0,0],[55,25,14,6,0,0],[48,25,15,8,4,0],[42,24,17,10,5,2],[36,24,18,12,7,3]];
const variantWeights=[[65,22,9,3,1,0],[55,25,12,6,2,0],[45,25,16,9,4,1],[35,25,18,12,8,2],[32,25,18,13,9,3],[30,24,20,14,9,3],[30,24,20,14,9,3]],premiums=[0,4,7,10,14,18],palette=269;
function rank(p){let unlocked=0;while(unlocked<5&&int(p?.journeyWon243?.[ranks[unlocked]],1,MAX))unlocked++;if(unlocked>0)return unlocked;return int(p?.rankWon?.trail,1,MAX)?0:-1;}
function ready(p){return obj(p)&&int(p.growthSeed222,0,0xffffffff)&&int(p.completed,0,MAX)&&int(p.seals,0,MAX)&&obj(p.armory257)&&!!V()?.valid(p);}
function hash(seed,n){let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return (x^(x>>>15))>>>0;}
function draw(seed,nonce,max){const ceiling=0x100000000-0x100000000%max;for(let i=0;i<64;i++){const x=hash(seed,(nonce+i*257)>>>0);if(x<ceiling)return x%max;}throw Error('Armory merchant draw unavailable');}
function weighted(odds,n){let i=0;while(n>=odds[i])n-=odds[i++];return i;}
function price(item){const color=item.color==='Unbound'?7:[10,14,15,20,24,24][pools.findIndex(a=>a.includes(item.color))],index=V().variantsFor(item.kind).findIndex(x=>x.id===item.variant);return color+premiums[index]+Math.ceil(item.quality/20);}
function generate(seed,clear,r){
 if(!int(seed,0,0xffffffff)||!int(clear,0,MAX)||!int(r,-1,5))return null;
 const base=hash(seed,(Math.imul(clear+1,27203)+Math.imul(r+2,971))>>>0),slots=[],seen=new Set(),count=r>=1?4:3;
 for(let i=0;i<count;i++){
  let item;
  for(let k=0;k<64;k++){
   const nonce=i*1021+k*11+272000,roll=(n,m)=>draw(base,nonce+n,m),group=weighted(hueWeights[r+1],roll(1,100)),color=i===0?'Unbound':pools[group][roll(2,pools[group].length)],kinds=W().kinds.filter(kind=>color==='Unbound'||W().colorsFor(kind,palette).includes(color)),kind=kinds[roll(3,kinds.length)],v=weighted(variantWeights[r+1],roll(4,100)),variant=V().variantsFor(kind)[v].id,quality=v?1+roll(5,100):0,key=V().key(kind,variant,color,quality);
   if(seen.has(key))continue;item={kind,variant,color,quality,key};break;
  }
  if(!item)throw Error('Unique armory stock unavailable');
  seen.add(item.key);slots.push({id:'a'+clear+'-'+i,key:item.key,price:price(item),initial:1,remaining:1});
 }
 return {version:1,clear,rank:r,slots};
}
function valid(p){
 if(!obj(p)||!own(p,'weaponMerchant272'))return true;
 const s=p.weaponMerchant272;if(!ready(p)||!obj(s)||Object.keys(s).length!==4||s.version!==1||!int(s.clear,0,p.completed)||!int(s.rank,-1,rank(p))||!Array.isArray(s.slots))return false;
 const expected=generate(p.growthSeed222,s.clear,s.rank);
 return expected.slots.length===s.slots.length&&s.slots.every((a,i)=>{const b=expected.slots[i];return obj(a)&&Object.keys(a).length===5&&a.id===b.id&&a.key===b.key&&!!V().parseKey(a.key)&&a.price===b.price&&a.initial===1&&int(a.remaining,0,1);});
}
function ensure(p){
 if(!ready(p)||!valid(p))return null;
 if(p.run!==null)return p.weaponMerchant272||null;
 if(!p.weaponMerchant272||p.weaponMerchant272.clear!==p.completed)p.weaponMerchant272=generate(p.growthSeed222,p.completed,rank(p));
 return p.weaponMerchant272;
}
function canChange(p){return ready(p)&&p.run===null&&valid(p);}
function previewBuy(p,id){
 if(!canChange(p)||!p.weaponMerchant272||p.weaponMerchant272.clear!==p.completed||typeof id!=='string')return null;
 const slot=p.weaponMerchant272.slots.find(x=>x.id===id),item=slot&&V().parseKey(slot.key),balance=item&&get(p.armory257,item.key);
 if(!item||!slot.remaining||!int(balance,0,MAX-1)||slot.price>p.seals)return null;
 return {id,item,key:item.key,cost:slot.price,sealsAfter:p.seals-slot.price,remainingAfter:0,balanceAfter:balance+1};
}
function buy(p,id){const plan=previewBuy(p,id);if(!plan)return null;const slot=p.weaponMerchant272.slots.find(x=>x.id===id);p.seals=plan.sealsAfter;slot.remaining=0;p.armory257[plan.key]=plan.balanceAfter;return plan;}
function qualityCost(q){if(!int(q,1,99))return null;return (q<40?3:q<70?5:q<85?8:q<95?12:20)+(q>=95?5:0);}
function previewRefine(p,key,rosterId=null){
 if(!canChange(p))return null;
 const item=V().parseKey(key);if(!item||!int(item.quality,1,99))return null;
 if(rosterId!==null){if(!int(rosterId,0,1000))return null;const u=p.roster.find(x=>x.id===rosterId);if(!u||u.weapon255!==item.kind||u.color!==item.color||u.weapon257?.variant!==item.variant||u.weapon257?.quality!==item.quality||!V().validUnit(u))return null;}
 else if(!int(get(p.armory257,key),1,MAX))return null;
 const quality=Math.min(100,item.quality+5),toKey=V().key(item.kind,item.variant,item.color,quality),cost=qualityCost(item.quality);
 if(cost>p.seals||rosterId===null&&!int(get(p.armory257,toKey),0,MAX-1))return null;
 return {rosterId,item,fromKey:key,toKey,oldQuality:item.quality,quality,cost,sealsAfter:p.seals-cost,beforeEffects:V().itemEffects(item.kind,item.variant,item.quality),afterEffects:V().itemEffects(item.kind,item.variant,quality)};
}
function refine(p,key,rosterId=null){
 const plan=previewRefine(p,key,rosterId);if(!plan)return null;
 if(rosterId!==null){const u=p.roster.find(x=>x.id===rosterId);u.weapon257={variant:plan.item.variant,quality:plan.quality};}
 else{p.armory257[plan.fromKey]=get(p.armory257,plan.fromKey)-1;p.armory257[plan.toKey]=get(p.armory257,plan.toKey)+1;}
 p.seals=plan.sealsAfter;return plan;
}
window.FormationsBountyArmory272=Object.freeze({ensure,valid,generate,previewBuy,buy,previewRefine,refine,rank,qualityCost,price});
})();
