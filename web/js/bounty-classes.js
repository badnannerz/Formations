/* Tactical Bounties class balance. Entirely separate from Arena and Expedition combat. */
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),N=7,fields=['hp','attack','defense','crit','ability','accuracy','evasion'];
const row=(name,description,hp,attack,defense,crit,move,range,g,accuracy,evasion,ag,eg)=>Object.freeze({name,description,hp,attack,defense,crit,move,range,accuracy,evasion,growth:Object.freeze(Object.fromEntries(fields.map((k,i)=>[k,[...g,ag,eg][i]])))});
const profiles=Object.freeze([null,
 row('Glass cannon','First Strike · first strike of the encounter gains 8/16/24% damage.',20,9,1,15,3,1,[.25,.75,.15,.65,.40],93,18,.48,.52),
 row('Warden','Moonlight · nearby living allies take 8/14/20% less damage, not itself.',25,5,3,5,2,1,[.60,.25,.60,.20,.75],94,9,.50,.24),
 row('Vanguard','Empower · own damage +20/30/40%; inspires nearby allies +8/16/24%.',24,8,2,10,3,1,[.50,.65,.35,.40,.60],92,11,.48,.32),
 row('Tank','Bulwark · effective HP +15/22/30%, nearby allies +8/12/16%.',32,5,5,5,2,1,[.80,.30,.75,.15,.45],88,5,.31,.16),
 row('Duelist','Flurry · extra strikes, plus 10/15/20% defense penetration.',26,7,3,10,3,1,[.55,.55,.50,.35,.45],93,12,.52,.35),
 row('Healer','Blood Link · self and nearby allies gain 10/15/20% lifesteal; active Heal retained.',24,5,2,5,2,1,[.55,.30,.30,.20,.85],96,8,.56,.28),
 row('Mage','Chain Lightning · successive strikes chain to nearby enemies.',21,8,1,10,2,2,[.30,.65,.20,.40,.70],91,10,.48,.32),
 row('Bulwark','Guardian · personal damage reduction and intercepts nearby allies’ damage.',30,6,4,5,2,1,[.70,.40,.70,.20,.60],89,6,.35,.20),
 row('Rogue','Ricochet · first strike redirects some damage to the weakest other nearby enemy.',21,7,2,25,4,1,[.30,.55,.25,.80,.50],95,30,.52,.75),
 row('Pathfinder','Last Light · strongest wounded living Star shields the whole team.',27,7,3,10,4,1,[.50,.45,.45,.35,.65],91,20,.44,.55)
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
function stats(u){const p=P(u),g=u.growth222||{},grade=clamp(Number(u.grade)||Number(u.fusionGrade)||1,1,3)-1,t=u.training||{};return {hp:p.hp+num(g.hp,40)+grade*3+num(t.hp,4),attack:p.attack+num(g.attack,18)+grade+Math.floor(num(t.damage,4)/2),defense:p.defense+num(g.defense,18)+grade,crit:clamp(p.crit+num(g.crit,60),0,60),ability:num(g.ability,18)+Math.floor(num(t.shape,4)/2),accuracy:clamp(p.accuracy+num(g.accuracy,40),65,98),evasion:clamp(p.evasion+num(g.evasion,40),5,40)};}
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
function formationRaw(m,u){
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
const passiveNames=['','First Strike','Moonlight','Empower','Bulwark','Flurry','Blood Link','Chain Lightning','Guardian','Ricochet','Last Light'];
const flippedNames=['','First Guard','Expose','Opening Ward','Healthy Fury','Barrage Guard','Bleed','Chain Mend','Thorns','Shelter','Last Fury'];
const tier=(u,values)=>values[clamp((Number(u.grade)||Number(u.fusionGrade)||1)-1,0,2)];
const mastery=u=>u.mastery229===true&&u.wing221&&u.ability220===u.shape?1.35:1;
function formation(m,u){
 const raw=formationRaw(m,u),kind=raw.kind==='Linked line'?'Freestyle':raw.kind,recognized=['Same shape','Alternating shapes','Ascending ladder','Descending ladder'].includes(kind),active=recognized&&raw.active,commanders=kind==='Same shape'?raw.members.slice():recognized&&raw.commander!==null?[raw.commander]:[];
 const living=m.units.filter(v=>v.hp>0&&raw.members.includes(v.id)&&v.side===u?.side);
 const amp=active?kind==='Same shape'?.15*(living.length-1):kind==='Alternating shapes'&&u.id===raw.commander?.30*(living.length-1):0:0;
 const donors=active?(kind==='Ascending ladder'&&u.id!==raw.commander?living.filter(v=>v.id===raw.commander):kind==='Descending ladder'&&u.id===raw.commander?living.filter(v=>v.id!==u.id):[]):[];
 const abilities=donors.map(v=>({shape:v.shape,flipped:!!v.flipped229,sourceId:v.id,rate:.30,name:(v.flipped229?flippedNames:passiveNames)[v.shape]}));
 const detail=kind==='Same shape'?'Every member amplifies their own passive by 15% per living teammate.':kind==='Alternating shapes'?'The middle commander amplifies its own passive by 30% per living follower.':kind==='Ascending ladder'?'The last (highest-corner) commander shares 30% of its passive with each follower.':kind==='Descending ladder'?'The last (lowest-corner) commander receives 30% of each follower’s own passive.':'No shared passive ability bonus.';
 return {...raw,kind,active,commanders,amp,abilities,detail,rate:active?(kind==='Same shape'?.15:.30):0,attack:0,defense:0,commander:recognized?raw.commander:null};
}
function formationDetails(units){const board=(Array.isArray(units)?units:[]).map((u,i)=>({...u,id:Number.isInteger(u.id)?u.id:i+1,side:0,hp:u.hp??u.kingdomHP??1})),m={units:board,lockedFormation227:{0:loadoutFormation(board)}};const first=board.length?formation(m,board[0]):{kind:'Solo',detail:'No shared passive ability bonus.',commanders:[],active:false};return {kind:first.kind,detail:first.detail,commanders:first.commanders,active:first.active,units:board.map(u=>{const f=formation(m,u);return {id:u.id,amp:f.amp,abilities:f.abilities};})};}
function passiveSummary(u){if(u.flipped229){const pct=v=>Math.round(tier(u,v)*1000)/10+'%',c=u.shape;return ({1:'First Guard · first landed strike reduced '+pct([.20,.30,.40])+' once.',2:'Expose · fixed outer enemy slots take '+pct([.18,.27,.36])+' more damage from strongest living Lens.',3:'Opening Ward · one-use shield '+pct([.04,.06,.08])+' own max HP; '+pct([.03,.045,.06])+' for adjacent allies.',4:'Full Force · up to '+pct([.35,.55,.75])+' damage at full HP, scaled by current HP; tactical cap 65%.',5:'Deflect · later landed strikes in one attack reduced '+pct([.12,.18,.24])+'.',6:'Bleed · '+pct([.10,.15,.20])+' of direct HP damage over two victim actions; reduces healing 3%/stack, cap 18%.',7:'Chain Mend · '+pct([.15,.22,.30])+' incoming HP loss heals up to two nearby injured allies.',8:'Thorns · if it survives, reflects '+pct([.18,.27,.36])+' of actual direct HP damage.',9:'Weakest Guard · strongest living Crown reduces weakest living ally’s collateral damage '+pct([.18,.27,.36])+'.',10:'Radiant Break · strongest living wounded source grants team up to '+pct([.25,.35,.45])+' damage based on its missing HP.'})[c]||P(u).description;}const pct=v=>Math.round(tier(u,v)*100)+'%',c=u.shape;return ({1:'First Strike · +'+pct([.08,.16,.24])+' damage on the first strike of each encounter.',2:'Moonlight · nearby allies take '+pct([.08,.14,.20])+' less damage; not self.',3:'Empower · own damage +'+pct([.20,.30,.40])+'; nearby allies +'+pct([.08,.16,.24])+'.',4:'Bulwark · effective HP +'+pct([.15,.22,.30])+'; nearby allies +'+pct([.08,.12,.16])+'.',5:'Flurry · two extra strikes at '+pct([.17,.21,.25])+' power; '+pct([.10,.15,.20])+' defense penetration.',6:'Blood Link · self and nearby allies gain '+pct([.10,.15,.20])+' lifesteal.',7:'Chain Lightning · successive landed strikes bounce to nearby enemies.',8:'Guardian · '+pct([.15,.20,.25])+' personal damage reduction; intercepts that share of adjacent allies’ damage.',9:'Ricochet · trades first-hit damage for a concentrated splash on the weakest other nearby enemy.',10:'Last Light · strongest living Star shields team by up to '+pct([.25,.35,.45])+' as its own HP falls.'})[c]||P(u).description;}
// Native passive and donor contributions are distinct. Only the donor's own
// geometric ability is shared; a donor's wing or its received abilities never
// propagate recursively. Same-shape/alternating boost only the own ability.
function passiveValue(m,u,shape,flipped,values){if(!u||u.hp<=0)return 0;const f=formation(m,u),intrinsic=flipped?(F()?.strength(u,shape)||0):strength(u,shape),own=intrinsic*tier(u,values)*(1+stats(u).ability*.035)*(u.shape===shape&&!!u.flipped229===!!flipped?1+f.amp:1);
 const borrowed=f.abilities.filter(x=>x.shape===shape&&x.flipped===!!flipped).reduce((n,x)=>{const v=m.units.find(w=>w.id===x.sourceId);return v&&v.hp>0?n+x.rate*mastery(v)*tier(v,values)*(1+stats(v).ability*.035):n;},0);return Math.max(own,borrowed);}
function passiveStrength(m,u,shape,flipped=false){return passiveValue(m,u,shape,flipped,[1,1,1]);}
function nearby(m,u,shape,values,reach=1){return live(m).filter(v=>v.side===u.side&&v.id!==u.id&&distance(v.tile,u.tile)<=reach&&sight(m,v.tile,u.tile)).reduce((n,v)=>n+passiveValue(m,v,shape,false,values)*(distance(v.tile,u.tile)===1?1:.5),0);}
function starGuard(m,u){return Math.min(.65,Math.max(0,...live(m).filter(v=>v.side===u.side).map(v=>passiveValue(m,v,10,false,[.25,.35,.45])*(1-v.hp))));}
function combatInfo(m,u){const f=formation(m,u),b=u?.buff222||{},passiveGuard=Math.min(.5,nearby(m,u,2,[.08,.14,.20],2)),guardBuff=b.kind==='guard'?num(b.rate,.30):0,empower=passiveValue(m,u,3,false,[.20,.30,.40]),inspireAura=Math.min(.40,nearby(m,u,3,[.08,.16,.24],2)),bulwark=passiveValue(m,u,4,false,[.15,.22,.30])+Math.min(.35,nearby(m,u,4,[.08,.12,.16])),guardian=Math.min(.65,passiveValue(m,u,8,false,[.15,.20,.25])),lastLight=starGuard(m,u);
 return {inspire:empower+inspireAura+(b.kind==='inspire'?num(b.rate,.35):0),guard:1-(1-passiveGuard)*(1-guardBuff),passiveGuard,guardBuff,bulwark,guardian,lastLight,defending:!!u.defending,formation:f};}
function buffInfo(m,u){return {...combatInfo(m,u),weapon:weaponMatchup(u.color),...(F()?{flips229:F().buffInfo(m,u,stats)}:{})};}
// Each color has its own bounded attack profile. The original per-action damage
// budget is retained: Yellow splits the post-mitigation total; Blue trades a
// little direct damage for adjacent splash. Secondaries borrow modest aspects.
const attackProfiles=Object.freeze({Red:{burst:1.10,hits:[1],splash:0},Yellow:{burst:1,hits:[.5,.5],splash:0},Blue:{burst:.88,hits:[1],splash:.32},Orange:{burst:1.04,hits:[.68,.32],splash:0},Green:{burst:.93,hits:[.62,.38],splash:.17},Purple:{burst:1.02,hits:[1],splash:.20}});
const neutralProfile=Object.freeze({burst:1,hits:[1],splash:0});
function punch(m,a,b,seq,counter,events){
 const S=stats(a),w=weapon[a.color]||{},style=attackProfiles[a.color]||neutralProfile,distanceAB=distance(a.tile,b.tile),buffA=a.buff222||{},inspire=combatInfo(m,a).inspire;
 const opening=a.firstUsed?0:passiveValue(m,a,1,false,[.08,.16,.24]),pen=Math.min(.5,passiveValue(m,a,5,false,[.10,.15,.20])),pierce=w.pierce||0,critChance=clamp(S.crit+(w.crit||0),0,65);
 function damageFor(v){const D=stats(v),info=combatInfo(m,v),moon=info.passiveGuard*(1-pen),guard=1-(1-moon)*(1-info.guardBuff);
  let raw=Math.max(1,S.attack*(w.power||1)*weaponEdge(a.color,v.color)*(F()?.attackScale(m,a,v,stats).scale||1)*(1+inspire)*style.burst-Math.max(0,D.defense*(1-pen)-pierce));
  raw*=1-guard;raw*=1-info.guardian;raw*=1-info.lastLight*(1-pen);raw/=1+info.bulwark;if(v.defending)raw*=.65;return raw;
 }
 const targets=live(m).filter(v=>v.side===b.side&&v.id!==b.id),ricochetTargets=targets.filter(v=>distance(b.tile,v.tile)<=3&&sight(m,b.tile,v.tile)).sort((x,y)=>x.hp*stats(x).hp-y.hp*stats(y).hp||distance(x.tile,b.tile)-distance(y.tile,b.tile)||x.id-y.id),ninja=passiveStrength(m,a,9),nativeNinja=!a.flipped229&&a.shape===9,ricochet=ricochetTargets.length&&ninja>0?ricochetTargets[0]:null;
 const direct=Math.max(1,Math.round(damageFor(b))),directBudget=style.hits.map((part,i)=>i===style.hits.length-1?direct-style.hits.slice(0,i).reduce((n,q)=>n+Math.floor(direct*q),0):Math.floor(direct*part));
 // Arena Flurry: extra own strikes and a reduced nearby Pentagons' effect.
 // A partial inherited extra hit carries proportional damage, not a free full hit.
 const flurry=passiveStrength(m,a,5),allyWeight=nearby(m,a,5,[1,1,1]),rawWeight=2*flurry+allyWeight,extraWeight=Math.min(3,rawWeight),extraPower=rawWeight>0?(2*passiveValue(m,a,5,false,[.17,.21,.25])+nearby(m,a,5,[.17,.21,.25]))/rawWeight:0;
 if(extraWeight>0&&extraPower>0){const per=extraPower;for(let i=0;i<Math.ceil(extraWeight-1e-8);i++)directBudget.push(direct*per*Math.min(1,extraWeight-i));}
 const splash=style.splash?targets.filter(v=>distance(v.tile,b.tile)===1&&sight(m,b.tile,v.tile)):[],splashBudget=splash.map(v=>[v,damageFor(v)*style.splash]);
 let total=0,splashDamage=0,blocked=false,actualHits=0,missed=0,landed=0,drained=0,critical=false,openingLanded=false;
 function emit(e){events.push({...e,counter,hitChance:100,weaponEdge:1});}
 function hit(v,budget,kind,index,bonus=0){
  if(v.hp<=0||a.hp<=0)return 0;const D=stats(v),before=v.hp,chance=hitChance(a,v),key=Math.imul(seq,4099)+Math.imul(v.id,37)+index*131;
  const dodge=hash(m.seed,key+20181)>=chance/100,crit=!dodge&&hash(m.seed,key+41771)<critChance/100;
  const flipGuard=!dodge&&budget>0&&F()?F().incoming(m,a,v,{kind:kind==='hit'?'hit':'splash',landed,budget:budget*(1+bonus)*(crit?1.65:1),stats,sight}):null;
  const hpBudget=dodge?0:Math.max(0,Math.round(Math.max(0,budget)*(1+bonus)*(crit?1.65:1)*(flipGuard?.scale??1)));
  // Guardian interception transfers actual post-mitigation HP damage to living
  // nearby guardians only. It never triggers cascades or extra ally actions.
  const guardians=hpBudget>0?live(m).filter(g=>g.side===v.side&&g.id!==v.id&&distance(g.tile,v.tile)===1&&sight(m,g.tile,v.tile)).map(g=>({g,rate:passiveValue(m,g,8,false,[.15,.20,.25])})).filter(x=>x.rate>0):[];
  const sum=guardians.reduce((n,x)=>n+x.rate,0),totalTransfer=Math.min(.65,sum),intercepts=[];let transferred=0;
  for(const {g,rate} of guardians){const G=stats(g),prior=g.hp,pay=Math.min(prior*G.hp,Math.min(hpBudget,before*D.hp)*totalTransfer*rate/sum);if(pay>0){g.hp=clamp(prior-pay/G.hp,0,1);transferred+=pay;intercepts.push({kind:'guardian',actor:a.id,target:g.id,before:prior,hp:g.hp,actorHP:a.hp,damage:pay,critical:false,blocked:false,missed:false});}}
  const loss=Math.min(v.hp,Math.max(0,hpBudget-transferred)/D.hp);v.hp=clamp(v.hp-loss,0,1);
  const drain=Math.min(.6,(w.drain||0)+passiveValue(m,a,6,false,[.10,.15,.20])+nearby(m,a,6,[.10,.15,.20],2)),gain=drain&&loss>0?Math.min(.15-drained,loss*D.hp*drain/S.hp*(F()?.healScale(a)??1)):0;
  if(gain>0){a.hp=clamp(a.hp+gain,0,1);drained+=gain;}
  const damage=Math.round(loss*D.hp);events.push({kind:kind==='hit'?'hit':'splash',effect:kind==='hit'?undefined:kind,actor:a.id,target:v.id,before,hp:v.hp,actorHP:a.hp,damage,critical:crit,blocked:false,missed:dodge,hitChance:chance,counter,distance:distance(a.tile,v.tile),weaponEdge:weaponEdge(a.color,v.color),...(flipGuard&&flipGuard.scale<1?{flipGuard229:flipGuard}:{})});
  for(const e of intercepts)emit({...e,actorHP:a.hp});
  if(loss>0&&F())F().afterHit(m,a,v,loss*D.hp,kind==='hit'?'hit':'splash',{stats,sight,emit});
  if(kind==='hit'){actualHits++;critical||=crit;if(dodge)missed++;else landed++;}else if(!dodge&&v.buff222?.kind==='guard')delete v.buff222;
  return damage;
 }
 for(let i=0;i<directBudget.length;i++){
  if(a.hp<=0||b.hp<=0)break;
  const beforeLand=landed,first=i===0,budget=directBudget[i]*(first&&ricochet&&nativeNinja?.80:1);total+=hit(b,budget,'hit',i,first?opening:0);const connected=landed>beforeLand;if(first&&connected)openingLanded=true;
  // Chain Lightning: each connected strike can bounce one additional step,
  // bounded by actual nearby living enemies and no repeat target per strike.
  const chain=passiveStrength(m,a,7);if(connected&&chain>0&&a.hp>0){const used=new Set([b.id]),route=[];let last=b;for(let n=0;n<Math.min(i+1,2);n++){const next=live(m).filter(v=>v.side===b.side&&!used.has(v.id)&&distance(v.tile,last.tile)<=2&&sight(m,v.tile,last.tile)).sort((x,y)=>distance(x.tile,last.tile)-distance(y.tile,last.tile)||x.id-y.id)[0];if(!next)break;used.add(next.id);route.push(next);last=next;}for(let j=0;j<route.length&&a.hp>0;j++)splashDamage+=hit(route[j],damageFor(route[j])*(route.length===1?.40:.25)*Math.min(2,chain),'chain',100+i*11+j,first?opening:0);}
  if(first&&connected&&ricochet?.hp>0&&a.hp>0){const rate=Math.min(.85,passiveValue(m,a,9,false,[.35,.45,.55])+(nativeNinja?.20:0));splashDamage+=hit(ricochet,damageFor(ricochet)*rate,'ricochet',200,opening);}
 }
 // No primary connection means no color splash. Opening bonus follows only
 // collateral associated with the first connected opening strike.
 if(landed&&a.hp>0)for(let i=0;i<splashBudget.length&&a.hp>0;i++){const [v,budget]=splashBudget[i];splashDamage+=hit(v,budget,'splash',300+i,openingLanded?opening:0);}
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
window.FormationsBountyClasses222=Object.freeze({profiles,profile:P,stats,growth,move,range,forecast,heal,support,defend,supportLabel,supportRange:()=>2,weaponEdge,weaponMatchup,distance,sight,formation,loadoutFormation,formationDetails,passiveSummary,passiveStrength,passiveValue,buffInfo,attackProfiles,hitChance});
})();
