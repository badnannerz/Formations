/* Fictional in-game recruit tickets: deterministic, earned-only and Bounties-local. */
(()=>{
'use strict';
const MAX_ROSTER=32,MAX_COUNT=1000000,MAX_ID=1000,RANKS=['trail','scout','veteran','elite','master','mythic'];
const names=['','Circle','Moon','Triangle','Square','Pentagon','Hexagon','Lightning Bolt','Octagon','Ninja Star','Star'];
const primary=['Red','Blue','Yellow'],secondary=['Orange','Green','Purple'],supports=['White','Black','Brown'],
 tertiary=['Chartreuse','Cyan','Magenta','Indigo','Vermillion','Amber'],hybrid=['Spectral','Astral','Umbral','Rainbow','Pink','Olive','Casal'];
const pool=(shapes,colors)=>Object.freeze({shapes:Object.freeze(shapes),colors:Object.freeze(colors)});
const pools=Object.freeze([null,pool([1,2,3],primary),pool([3,4,5],[...primary,...secondary]),
 pool([5,6,7],[...secondary,...supports]),pool([7,8,9],tertiary),pool([9,10],hybrid)]);
const uint=x=>Number.isSafeInteger(x)&&x>=0&&x<=0xffffffff,count=x=>Number.isSafeInteger(x)&&x>=0&&x<=MAX_COUNT;
const own=(o,k)=>Object.hasOwn(o,k),keys=['tickets227','drawSeed227','drawNonce227','ticketRankPaid227'];
function fresh(seed){if(!uint(seed))throw Error('Invalid recruit seed');return {tickets227:{1:3,2:2,3:1,4:0,5:0},drawSeed227:seed,drawNonce227:0,ticketRankPaid227:{}};}
function valid(p){if(!p||typeof p!=='object')return false;if(!keys.some(k=>own(p,k)))return true;
 if(!keys.every(k=>own(p,k))||!uint(p.drawSeed227)||!count(p.drawNonce227))return false;
 const bag=p.tickets227,paid=p.ticketRankPaid227;
 if(!bag||typeof bag!=='object'||Array.isArray(bag)||Object.keys(bag).length!==5||![1,2,3,4,5].every(k=>own(bag,k)&&count(bag[k])))return false;
 return !!paid&&typeof paid==='object'&&!Array.isArray(paid)&&Object.entries(paid).every(([rank,n])=>RANKS.includes(rank)&&count(n)&&n<=(p.rankWon?.[rank]||0));
}
function hash(seed,n){let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return (x^(x>>>15))>>>0;}
function migrate(p){if(keys.some(k=>own(p,k)))return valid(p)?p:null;
 if(!p||!Array.isArray(p.roster))return null;
 const seed=hash(uint(p.growthSeed222)?p.growthSeed222:0x227aa51e,(p.attempts||0)+(p.completed||0)*100);
 const fields=fresh(seed);
 // Existing roster and rewards are grandfathered. Welcome old saves with two
 // useful tickets, not another full starter's six or retroactive clear grants.
 fields.tickets227={1:1,2:1,3:0,4:0,5:0};
 for(const rank of RANKS)if(count(p.rankWon?.[rank])&&p.rankWon[rank]>0)fields.ticketRankPaid227[rank]=p.rankWon[rank];
 Object.assign(p,fields);return p;
}
function pick(seed,nonce,tier,lane,n){
 // Rejection removes even the tiny modulo bias. Separate lanes ensure the
 // shape and weapon choice are independently uniform over the displayed pool.
 const limit=0x100000000-(0x100000000%n);
 for(let i=0;i<64;i++){const x=hash(seed,(Math.imul(nonce+1,131)+tier*13+lane*1000003+i*257)>>>0);if(x<limit)return x%n;}
 throw Error('Recruit selection exceeded deterministic rejection limit');
}
function draw(p,tier){
 if(!Number.isInteger(tier)||tier<1||tier>5||!valid(p)||!own(p,'tickets227')||p.run||!Array.isArray(p.roster)||p.roster.length>=MAX_ROSTER||
   !p.tickets227[tier]||p.drawNonce227>=MAX_COUNT||p.roster.some(r=>!r||!Number.isInteger(r.id)||r.id<0||r.id>MAX_ID))return null;
 const id=p.roster.reduce((m,r)=>Math.max(m,r.id),-1)+1;if(id>MAX_ID)return null;
 const {shapes,colors}=pools[tier],shape=shapes[pick(p.drawSeed227,p.drawNonce227,tier,0,shapes.length)],
 color=colors[pick(p.drawSeed227,p.drawNonce227,tier,1,colors.length)];
 const flipped229=pick(p.drawSeed227,p.drawNonce227,tier,2,4)===0;const recruit={id,shape,color,grade:1,rarity227:tier,flipped229,training:{hp:0,damage:0,shape:0},trained:0,xp:0,growth222:{}};
 // Caller commits the clone containing the increment, spend and recruit at
 // once; UI reveals this exact object only after that commit succeeds.
 if(p.armory255&&!(p.armory257?window.FormationsBountyWeaponVariants257:window.FormationsBountyWeapons255)?.assignRecruit(recruit,tier,p.drawSeed227,p.drawNonce227))return null;p.roster.push(recruit);p.tickets227[tier]--;p.drawNonce227++;return recruit;
}
function awardRank(p,rank){
 const i=RANKS.indexOf(rank),n=p?.rankWon?.[rank];
 if(i<0||!valid(p)||!own(p,'tickets227')||!count(n)||n<1||n<=(p.ticketRankPaid227[rank]||0))return null;
 // The current clear counts once, never catch up missed events. High rarity
 // rewards are first clears only. Every third repeat count yields a low-tier
 // ticket, so there is no repeatable high-tier ticket farm.
 p.ticketRankPaid227[rank]=n;
 const tier=n===1?Math.min(5,i+1):n%3===0?1:null;
 if(tier===null||p.tickets227[tier]>=MAX_COUNT)return null;
 p.tickets227[tier]++;return tier;
}
function describe(tier){const p=pools[tier];if(!p)return null;const outcomes=p.shapes.length*p.colors.length;
 return {tier,shapes:p.shapes.map(n=>names[n]),colors:[...p.colors],outcomes,shapeChance:1/p.shapes.length,colorChance:1/p.colors.length,eachChance:1/outcomes};
}
window.FormationsBountyTickets227=Object.freeze({fresh,valid,migrate,draw,awardRank,pools,describe,maxRoster:MAX_ROSTER});
})();
