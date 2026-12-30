/* Tactical Bounties class balance. Entirely separate from Arena and Expedition combat. */
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),N=7,fields=['hp','attack','defense','crit','ability','accuracy','evasion'];
const row=(name,description,hp,attack,defense,crit,move,range,g,accuracy,evasion,ag,eg)=>Object.freeze({name,description,hp,attack,defense,crit,move,range,accuracy,evasion,growth:Object.freeze(Object.fromEntries(fields.map((k,i)=>[k,[...g,ag,eg][i]])))});
const profiles=Object.freeze([null,
 row('Glass cannon','Fast burst, fragile defense; stronger opening strike.',20,9,1,15,3,1,[.25,.75,.15,.65,.40],93,18,.48,.52),
 row('Warden','Protects allies within two tiles with a defensive aura.',25,5,3,5,2,1,[.60,.25,.60,.20,.75],94,9,.50,.24),
 row('Vanguard','Inspires nearby allies to attack harder.',24,8,2,10,3,1,[.50,.65,.35,.40,.60],92,11,.48,.32),
 row('Tank','Heavy HP and defense; powerful guard support.',32,5,5,5,2,1,[.80,.30,.75,.15,.45],88,5,.31,.16),
 row('Duelist','Steady all-rounder with a stronger counterattack.',26,7,3,10,3,1,[.55,.55,.50,.35,.45],93,12,.52,.35),
 row('Healer','Restores an injured ally up to two tiles away.',24,5,2,5,2,1,[.55,.30,.30,.20,.85],96,8,.56,.28),
 row('Mage','Ranged lightning, partially ignores defense.',21,8,1,10,2,2,[.30,.65,.20,.40,.70],91,10,.48,.32),
 row('Bulwark','Protects an adjacent ally and resists repeated damage.',30,6,4,5,2,1,[.70,.40,.70,.20,.60],89,6,.35,.20),
 row('Rogue','Fast scout, high critical chance, evasive and swift.',21,7,2,25,4,1,[.30,.55,.25,.80,.50],95,30,.52,.75),
 row('Pathfinder','Long movement and one blocked strike per map.',27,7,3,10,4,1,[.50,.45,.45,.35,.65],91,20,.44,.55)
]);
const F=()=>window.FormationsBountyFlips229;const P=u=>u?.flipped229&&F()?.profiles[u.shape]||profiles[u?.shape]||profiles[1],num=(x,max=99)=>clamp(Number.isFinite(x)?x:0,0,max);
function hash(seed,n){let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296;}
function growth(seed,id,level,shape,focus222='balanced',flipped229=false){
 const p=P({shape,flipped229}),n=(Math.imul(Number(id)||0,131)+Math.imul(level,17)+shape*997)>>>0,g={},rates={...p.growth};
 if(focus222==='accuracy'){rates.accuracy=clamp(rates.accuracy+.22,0,.95);rates.evasion=clamp(rates.evasion-.12,.05,.95);}
 else if(focus222==='evasion'){rates.evasion=clamp(rates.evasion+.22,0,.95);rates.accuracy=clamp(rates.accuracy-.12,.05,.95);}
 const amount=k=>k==='hp'||k==='accuracy'||k==='evasion'?2:k==='crit'?3:1;
 for(let i=0;i<fields.length;i++){const k=fields[i];g[k]=hash(seed,n+i)<rates[k]?amount(k):0;}
 if(!Object.values(g).some(Boolean)){const k=fields.slice().sort((a,b)=>rates[b]-rates[a])[0];g[k]=amount(k);}
 return g;
}
function stats(u){const p=P(u),g=u.growth222||{},grade=clamp(Number(u.grade)||1,1,3)-1,t=u.training||{};return {hp:p.hp+num(g.hp,40)+grade*3+num(t.hp,4),attack:p.attack+num(g.attack,18)+grade+Math.floor(num(t.damage,4)/2),defense:p.defense+num(g.defense,18)+grade,crit:clamp(p.crit+num(g.crit,60),0,60),ability:num(g.ability,18)+Math.floor(num(t.shape,4)/2),accuracy:clamp(p.accuracy+num(g.accuracy,40),65,98),evasion:clamp(p.evasion+num(g.evasion,40),5,40)};}
function hitChance(a,b){return Math.round(clamp(stats(a).accuracy+6-stats(b).evasion,65,98));}
function strength(u,shape){if(u.flipped229)return 0;let base=u.shape===shape?(u.mastery229===true&&u.wing221&&u.ability220===shape?1.35:1):0;if(u.ability220===shape&&u.shape!==shape)base=Math.max(base,u.wing221?.45:.35);return base;}
function move(u){return Math.min(4,P(u).move+(strength(u,9)+strength(u,10)+(F()?.strength(u,9)||0)+(F()?.strength(u,10)||0)>0&&P(u).move<4&&u.wing221?1:0));}
function range(u){return P(u).range;}
function distance(a,b){return Math.abs(a%N-b%N)+Math.abs(Math.floor(a/N)-Math.floor(b/N));}
function sight(m,a,b){const x=a%N,y=Math.floor(a/N),tx=b%N,ty=Math.floor(b/N),dx=Math.abs(tx-x),dy=Math.abs(ty-y),sx=x<tx?1:-1,sy=y<ty?1:-1;let i=x,j=y,error=dx-dy;while(i!==tx||j!==ty){const e=2*error;if(e>-dy){error-=dy;i+=sx;}if(e<dx){error+=dx;j+=sy;}const v=j*N+i;if(v!==b&&m.walls?.includes(v))return false;}return true;}
const live=m=>m.units.filter(u=>u.hp>0);
const surrounding=(m,u,shape,reach=1)=>Math.max(0,...live(m).filter(v=>v.side===u.side&&v.id!==u.id&&distance(v.tile,u.tile)<=reach&&sight(m,v.tile,u.tile)).map(v=>strength(v,shape)*(1+stats(v).ability*.035)));
const weapon=Object.freeze({Red:{power:1.1},Yellow:{crit:8},Blue:{pierce:1},Orange:{power:1.07,crit:4},Green:{crit:4,pierce:1},Purple:{power:1.05,pierce:1},White:{power:.95,drain:.13},Black:{pierce:2},Brown:{power:1.07,drain:.08},Chartreuse:{crit:6,pierce:1},Cyan:{crit:3,pierce:2},Magenta:{power:1.08,crit:3},Indigo:{power:1.03,pierce:2},Vermillion:{power:1.13},Amber:{power:1.09,crit:6},Spectral:{power:.99,drain:.18},Astral:{pierce:2,drain:.09},Umbral:{power:1.06,pierce:2},Rainbow:{power:1.05,crit:4,pierce:1}});
const bounded=(u)=>({...u,hp:clamp(u.hp,0,1),guardUsed:!!u.guardUsed,...(u.flipState229?{flipState229:F()?.cloneState(u)||JSON.parse(JSON.stringify(u.flipState229))}:{})});
const weaponWins=Object.freeze({Red:['Yellow','Green'],Yellow:['Blue','Purple'],Blue:['Red','Orange'],Orange:['Yellow','Purple'],Green:['Blue','Orange'],Purple:['Red','Green']});
function weaponEdge(a,b){return weaponWins[a]?.includes(b)?1.15:weaponWins[b]?.includes(a)?.85:1;}
function weaponMatchup(c){return {strong:weaponWins[c]||[],weak:Object.keys(weaponWins).filter(k=>weaponWins[k].includes(c))};}
// A geometric line confers a bounded bonus, never additional combatants or actions.
function soloFormation(){return {kind:'Solo',commander:null,members:[],rate:0,attack:0,defense:0,active:false};}
// Loadout order, rather than movement, defines the formation in new maps.
// The locked record stores its original member IDs and unmodified base rates.
function loadoutFormation(units){
 if(!Array.isArray(units)||units.length!==3||units.some(v=>!v||!Number.isInteger(v.id)||!Number.isInteger(v.shape)||v.shape<1||v.shape>10)||new Set(units.map(v=>v.id)).size!==3)return soloFormation();
 const [a,b,c]=units.map(v=>v.shape),up=b-a===c-b&&a<b,down=b-a===c-b&&a>b,sameShape=a===b&&b===c,alt=a===c&&b!==a;
 const kind=up?'Ascending ladder':down?'Descending ladder':sameShape?'Same shape':alt?'Alternating shapes':'Linked line',special=up||down||sameShape||alt,commander=up||down?units[2]:units[1],rate=special?.10:.06;
 return {kind,commander:commander.id,members:units.map(v=>v.id),rate,attack:rate,defense:special?.06:.04,active:units.every(v=>v.hp===undefined||v.hp>0)};
}
function formation(m,u){
 const empty=soloFormation();if(!u)return empty;
 if(Object.hasOwn(m,'lockedFormation227')){
  const lock=m.lockedFormation227?.[u.side];if(!lock||!Array.isArray(lock.members)||!lock.members.includes(u.id)||lock.members.length!==3)return empty;
  // A contributor genuinely fallen or absent invalidates the bonus for every
  // original member, but retains formation identity for the interface.
  const active=lock.members.every(id=>m.units.some(v=>v.id===id&&v.side===u.side&&v.hp>0));
  const lead=u.id===lock.commander;return {...lock,active,rate:active?lock.rate:0,attack:active?lock.attack+(lead?.04:0):0,defense:active?lock.defense+(lead?.02:0):0};
 }
 if(u.hp<=0)return empty;
 const same=live(m).filter(v=>v.side===u.side),byTile=new Map(same.map(v=>[v.tile,v])),candidates=[];
 const dirs=[[1,0],[0,1],[1,1],[1,-1]],x=u.tile%N,y=Math.floor(u.tile/N);
 for(let order=0;order<dirs.length;order++){
  const [dx,dy]=dirs[order];for(let start=-2;start<=0;start++){
   const members=[];for(let j=start;j<start+3;j++){
    const xx=x+j*dx,yy=y+j*dy;if(xx<0||yy<0||xx>=N||yy>=N)break;
    const v=byTile.get(yy*N+xx);if(!v)break;members.push(v);
   }
   if(members.length!==3)continue;
   const [a,b,c]=members.map(v=>v.shape),up=b-a===c-b&&a<b,down=b-a===c-b&&a>b,sameShape=a===b&&b===c,alt=a===c&&b!==a;
   const kind=up?'Ascending ladder':down?'Descending ladder':sameShape?'Same shape':alt?'Alternating shapes':'Linked line';
   const special=up||down||sameShape||alt,commander=up||down?members[2]:members[1],rate=special?.10:.06,lead=u.id===commander.id;
   candidates.push({kind,commander:commander.id,members:members.map(v=>v.id),rate,attack:rate+(lead?.04:0),defense:(special?.06:.04)+(lead?.02:0),active:true,order,start});
  }
 }
 candidates.sort((a,b)=>b.rate-a.rate||a.order-b.order||a.start-b.start);if(!candidates.length)return empty;
 const {order,start,...out}=candidates[0];return out;
}
function buffInfo(m,u){const f=formation(m,u),b=u?.buff222||{},passiveGuard=Math.min(.32,.12*surrounding(m,u,2,2)+.10*surrounding(m,u,8)+.05*surrounding(m,u,4)),guardBuff=b.kind==='guard'?num(b.rate,.30):0;return {
 inspire:Math.min(.25,.13*surrounding(m,u,3,2)+.07*surrounding(m,u,5))+(b.kind==='inspire'?num(b.rate,.35):0),
 guard:1-(1-passiveGuard)*(1-guardBuff),passiveGuard,guardBuff,
 defending:!!u.defending,formation:f,weapon:weaponMatchup(u.color),...(F()?{flips229:F().buffInfo(m,u,stats)}:{})
 };}
// Each color has its own bounded attack profile. The original per-action damage
// budget is retained: Yellow splits the post-mitigation total; Blue trades a
// little direct damage for adjacent splash. Secondaries borrow modest aspects.
const attackProfiles=Object.freeze({Red:{burst:1.10,hits:[1],splash:0},Yellow:{burst:1,hits:[.5,.5],splash:0},Blue:{burst:.88,hits:[1],splash:.32},Orange:{burst:1.04,hits:[.68,.32],splash:0},Green:{burst:.93,hits:[.62,.38],splash:.17},Purple:{burst:1.02,hits:[1],splash:.20}});
const neutralProfile=Object.freeze({burst:1,hits:[1],splash:0});
function punch(m,a,b,seq,counter,events){
 const S=stats(a),w=weapon[a.color]||{},style=attackProfiles[a.color]||neutralProfile,s=1+S.ability*.035,distanceAB=distance(a.tile,b.tile),buffA=a.buff222||{},f=formation(m,a),inspire=buffInfo(m,a).inspire;
 const first=!a.firstUsed?1+.22*strength(a,1)*s+.07*surrounding(m,a,1):1,ret=counter?1+.17*strength(a,5)*s:1;
 const pierce=(w.pierce||0)+1.6*strength(a,7)*s+.55*surrounding(m,a,7),critChance=clamp(S.crit+(w.crit||0)+4*surrounding(m,a,9),0,65);
 function damageFor(v){const D=stats(v),buffB=v.buff222||{},info=buffInfo(m,v);
  let raw=Math.max(1,S.attack*(w.power||1)*weaponEdge(a.color,v.color)*(F()?.attackScale(m,a,v,stats).scale||1)*first*ret*(1+inspire+f.attack)*style.burst-Math.max(0,D.defense-pierce));
  raw*=1-info.guard;raw*=1-info.formation.defense;raw*=1-Math.min(.25,.08*strength(v,8)*(1+D.ability*.035));if(v.defending)raw*=.65;
  if(strength(v,9)&&hash(m.seed,seq+719+v.id)<.10*strength(v,9))raw*=.5;
  return raw;
 }
 const direct=Math.max(1,Math.round(damageFor(b))),directBudget=style.hits.map((part,i)=>i===style.hits.length-1?direct-style.hits.slice(0,i).reduce((n,q)=>n+Math.floor(direct*q),0):Math.floor(direct*part));
 // Snapshot the targets before the direct hit so a defeated primary does not
 // cancel the already launched splash. Only enemies orthogonally adjacent to
 // that primary are eligible, never allies, and walls block splash.
 const splash=style.splash?live(m).filter(v=>v.side===b.side&&v.id!==b.id&&distance(v.tile,b.tile)===1&&sight(m,b.tile,v.tile)):[];
 const splashBudget=splash.map(v=>[v,Math.max(1,Math.round(damageFor(v)*style.splash))]);
 let total=0,splashDamage=0,blocked=false,actualHits=0,missed=0,landed=0,drained=0,critical=false;
 function hit(v,budget,kind,index){
  if(v.hp<=0)return 0;const D=stats(v),before=v.hp,chance=hitChance(a,v);
  // Separate seeded streams for accuracy and crit for each physical strike.
  // Multipliers avoid shared draws between attacks, counters and splash.
  const key=Math.imul(seq,4099)+Math.imul(v.id,37)+index*131;
  const dodge=hash(m.seed,key+20181)>=chance/100,crit=!dodge&&hash(m.seed,key+41771)<critChance/100;
  const guard=(!dodge&&budget>0&&!v.guardUsed&&strength(v,10)>0&&hash(m.seed,seq+701+index+v.id)<strength(v,10));
  if(!dodge&&strength(v,10)&&!v.guardUsed&&budget>0)v.guardUsed=true;
  const flipGuard=!dodge&&!guard&&budget>0&&F()?F().incoming(m,a,v,{kind,landed,stats,sight}):null;
  const loss=dodge||guard?0:Math.min(v.hp,Math.round(Math.max(0,budget)*(crit?1.65:1)*(flipGuard?.scale??1))/D.hp);v.hp=clamp(v.hp-loss,0,1);
  const drain=(w.drain||0)+.05*surrounding(m,a,6),gain=drain&&loss>0?Math.min(.15-drained,loss*D.hp*drain/S.hp*(F()?.healScale(a)??1)):0;
  if(gain>0){a.hp=clamp(a.hp+gain,0,1);drained+=gain;}
  const damage=Math.round(loss*D.hp);events.push({kind,actor:a.id,target:v.id,before,hp:v.hp,actorHP:a.hp,damage,critical:crit,blocked:guard,missed:dodge,hitChance:chance,counter,distance:distance(a.tile,v.tile),weaponEdge:weaponEdge(a.color,v.color),...(flipGuard&&flipGuard.scale<1?{flipGuard229:flipGuard}:{})});
  if(loss>0&&F())F().afterHit(m,a,v,loss*D.hp,kind,{stats,sight,emit:e=>events.push({...e,counter,hitChance:100,weaponEdge:1})});
  if(kind==='hit'){actualHits++;blocked||=guard;critical||=crit;if(dodge)missed++;else landed++;}
  else if(!dodge&&v.buff222?.kind==='guard')delete v.buff222;
  return damage;
 }
 for(let i=0;i<directBudget.length;i++){if(a.hp<=0||b.hp<=0)break;total+=hit(b,directBudget[i],'hit',i);}
 // No primary connection: no projectile splash, even if adjacent targets exist.
 if(landed&&a.hp>0)for(let i=0;i<splashBudget.length&&a.hp>0;i++){const [v,budget]=splashBudget[i];splashDamage+=hit(v,budget,'splash',i+10);}
 a.firstUsed=true;if(buffA.kind==='inspire')delete a.buff222;if(landed&&b.buff222?.kind==='guard')delete b.buff222;
 return {actor:a.id,target:b.id,damage:total,splashDamage,hits:actualHits,missed,allMissed:actualHits>0&&landed===0,hitChance:hitChance(a,b),critical,blocked,counter,distance:distanceAB,weaponEdge:weaponEdge(a.color,b.color)};
}
const resultRow=(u,before)=>({id:u.id,side:u.side,before,hp:u.hp,armor:0,firstUsed:u.firstUsed,guardUsed:u.guardUsed,buff222:u.buff222||null,...(u.flipState229?{flipState229:F()?.cloneState(u)||JSON.parse(JSON.stringify(u.flipState229))}:{})});
const pack=(m,a,b,beforeA,beforeB,notes,kind='Solo')=>({attacker:a.id,target:b.id,seq:m.seq,a:[a.id],b:[b.id],result:[[resultRow(a,beforeA)],[resultRow(b,beforeB)]],frames:[],formation:[{kind,commander:null},{kind,commander:null}],notes,events:[]});
function forecast(m,attacker,target,helpers){
 if(!attacker||!target||attacker.side===target.side||attacker.hp<=0||target.hp<=0||attacker.spent||distance(attacker.tile,target.tile)>range(attacker)||!sight(m,attacker.tile,target.tile))return null;
 const sim={...m,units:m.units.map(bounded)},a=sim.units.find(v=>v.id===attacker.id),b=sim.units.find(v=>v.id===target.id),n=(m.seq||0)*37+31,events=[];
 if(!a||!b)return null;
 const forms=[formation(sim,a),formation(sim,b)],notes=[];
 function bleed(v,counter){const before=v.hp,damage=F()?.tickBleed(v,stats)||0;if(damage>0)events.push({kind:'bleed',actor:v.id,target:v.id,before,hp:v.hp,actorHP:v.hp,damage,critical:false,blocked:false,missed:false,hitChance:100,counter,weaponEdge:1});}
 bleed(a,false);if(a.hp>0)notes.push(punch(sim,a,b,n,false,events));
 if(a.hp>0&&b.hp>0&&distance(a.tile,b.tile)<=range(b)&&sight(sim,b.tile,a.tile)){bleed(b,true);if(b.hp>0)notes.push(punch(sim,b,a,n+1,true,events));}
 const packet=pack(m,a,b,attacker.hp,target.hp,notes);packet.events=events;packet.formation=forms;
 const old=new Map(m.units.map(v=>[v.id,v]));const affected=new Set(events.map(e=>e.target));
 for(const v of sim.units){if(v.id===a.id||v.id===b.id||!affected.has(v.id))continue;packet.result[v.side===a.side?0:1].push(resultRow(v,old.get(v.id).hp));}
 return packet;
}
function bleedBeforeAction(m,a){const before=a.hp,damage=F()?.tickBleed(a,stats)||0;return damage>0?[{kind:'bleed',actor:a.id,target:a.id,before,hp:a.hp,actorHP:a.hp,damage,critical:false,blocked:false,missed:false,counter:false,hitChance:100,weaponEdge:1}]:[];}
function canSupport(m,a,b){return !!(a&&b&&a.side===b.side&&a.id!==b.id&&a.hp>0&&b.hp>0&&!a.spent&&distance(a.tile,b.tile)<=2&&sight(m,a.tile,b.tile));}
function heal(m,healer,target,helpers){if(!canSupport(m,healer,target)||target.hp>=1||!strength(healer,6))return null;const a=bounded(healer),b=bounded(target),events=bleedBeforeAction(m,a),s=strength(a,6),healHP=a.hp>0?Math.min(stats(b).hp*(1-b.hp),Math.round((6+stats(a).ability)*s))*(F()?.healScale(b)??1):0;b.hp=clamp(b.hp+healHP/stats(b).hp,0,1);const p=pack(m,a,b,healer.hp,target.hp,[{heal:Math.round(healHP)}],'Heal');p.events=events;return p;}
const defensive=u=>u.flipped229?[1,3,5,7,8,9].includes(u.shape):[2,4,6,8,10].includes(u.shape);
function supportLabel(u){return strength(u,6)>0?'Heal / Guard':defensive(u)?'Guard':'Inspire';}
function support(m,actor,target,helpers){if(!canSupport(m,actor,target))return null;const h=heal(m,actor,target,helpers);if(h)return h;const a=bounded(actor),b=bounded(target),kind=defensive(a)?'guard':'inspire',master=a.mastery229===true&&a.wing221&&a.ability220===a.shape?1.35:1,rate=Math.min(.30,((defensive(a)?.17:.15)+stats(a).ability*.012+([2,3,4,8].includes(a.shape)?.05:0))*master);if(b.buff222?.kind===kind&&b.buff222.rate>=rate)return null;const events=bleedBeforeAction(m,a);if(a.hp>0)b.buff222={kind,rate};const p=pack(m,a,b,actor.hp,target.hp,[{buff:kind,rate:a.hp>0?rate:0}],'Support');p.events=events;return p;}
function defend(m,u){if(!u||u.hp<=0||u.spent)return null;const a=bounded(u),events=bleedBeforeAction(m,a);return {attacker:u.id,target:u.id,seq:m.seq,a:[u.id],b:[],result:[[resultRow(a,u.hp)],[]],events,notes:[],frames:[]};}
window.FormationsBountyClasses222=Object.freeze({profiles,profile:P,stats,growth,move,range,forecast,heal,support,defend,supportLabel,supportRange:()=>2,weaponEdge,weaponMatchup,distance,sight,formation,loadoutFormation,buffInfo,attackProfiles,hitChance});
})();
