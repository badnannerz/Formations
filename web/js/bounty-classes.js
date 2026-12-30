/* Tactical Bounties class balance. Entirely separate from Arena and Expedition combat. */
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),N=7,fields=['hp','attack','defense','crit','ability','accuracy','evasion'];
const row=(name,description,hp,attack,defense,crit,move,range,g,accuracy,evasion,ag,eg)=>Object.freeze({name,description,hp,attack,defense,crit,move,range,accuracy,evasion,growth:Object.freeze(Object.fromEntries(fields.map((k,i)=>[k,[...g,ag,eg][i]])))});
const profiles=Object.freeze([null,
 row('Glass cannon','First Strike · 8% baseline opening strike damage; fusion boosts ability potency.',20,9,1,15,3,1,[.25,.75,.15,.65,.40],93,18,.48,.52),
 row('Warden','Moonlight · all other living allies take 8% baseline less damage, not itself.',25,5,3,5,2,1,[.60,.25,.60,.20,.75],94,9,.50,.24),
 row('Vanguard','Empower · own damage +20% baseline; inspires other living allies +8% baseline.',24,8,2,10,3,1,[.50,.65,.35,.40,.60],92,11,.48,.32),
 row('Tank','Bulwark · effective HP +15% baseline, other living allies +8% baseline.',32,5,5,5,2,1,[.80,.30,.75,.15,.45],88,5,.31,.16),
 row('Duelist','Flurry · extra strikes, plus 10% baseline defense penetration.',26,7,3,10,3,1,[.55,.55,.50,.35,.45],93,12,.52,.35),
 row('Healer','Blood Link · self and other living allies gain 10% baseline lifesteal; active Heal retained.',24,5,2,5,2,1,[.55,.30,.30,.20,.85],96,8,.56,.28),
 row('Mage','Chain Lightning · successive strikes chain to other living enemies.',21,8,1,10,2,2,[.30,.65,.20,.40,.70],91,10,.48,.32),
 row('Bulwark','Guardian · personal damage reduction and intercepts other living allies’ damage.',30,6,4,5,2,1,[.70,.40,.70,.20,.60],89,6,.35,.20),
 row('Rogue','Ricochet · first strike redirects some damage to the weakest other living enemy.',21,7,2,25,4,1,[.30,.55,.25,.80,.50],95,30,.52,.75),
 row('Pathfinder','Last Light · strongest wounded living Star shields the whole team.',27,7,3,10,4,1,[.50,.45,.45,.35,.65],91,20,.44,.55)
]);
const F=()=>window.FormationsBountyFlips229,W275=()=>window.FormationsBountyWings275;const P=u=>u?.flipped229&&F()?.profiles[u.shape]||profiles[u?.shape]||profiles[1],num=(x,max=99)=>clamp(Number.isFinite(x)?x:0,0,max);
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
const variant257=u=>window.FormationsBountyWeaponVariants257?.effects?.(u)||{},abilityScale257=u=>1+(variant257(u).abilityPct||0);
function stats(u){const p=P(u),g=u.growth222||{},t=u.training||{},v=variant257(u);return {hp:p.hp+num(g.hp,40)+num(t.hp,4),attack:(p.attack+num(g.attack,18)+Math.floor(num(t.damage,4)/2))*(1+(v.attackPct||0)),defense:p.defense+num(g.defense,18)+(v.defense||0),crit:clamp(p.crit+num(g.crit,60)+(v.crit||0)*100,0,60),ability:num(g.ability,18)+Math.floor(num(t.shape,4)/2),accuracy:clamp(p.accuracy+num(g.accuracy,40)+(v.accuracy||0)*100,65,98),evasion:clamp(p.evasion+num(g.evasion,40)+(v.evasion||0)*100,5,40)};}
function hitChance(a,b){return Math.round(clamp(stats(a).accuracy+6-stats(b).evasion,65,98));}
function legacyStrength(u,shape){if(u.flipped229)return 0;let base=u.shape===shape?(u.mastery229===true&&u.wing221&&u.ability220===shape?1.35:1):0;if(u.wings235===undefined&&u.ability220===shape&&u.shape!==shape)base=Math.max(base,u.wing221?.45:.35);return base;}
// Heritage wings are interpreted in the recruit’s actual stance. An explicit
// equipped list supersedes legacy nonself metadata, including when empty.
function equippedWings(u){const legal=k=>Number.isInteger(k)&&k>=1&&k<=10&&k!==u.shape,legacy=legal(u.ability220)?[u.ability220]:[],inherited=Array.isArray(u.wings235)?u.wings235.filter(legal):[];return [...new Set(u.wings235===undefined?legacy:inherited)].slice(0,2);}
function validWings(u){if(u.generation235!==undefined&&(!Number.isInteger(u.generation235)||u.generation235<1||u.generation235>999))return false;if(u.wings235===undefined)return true;const list=u.wings235;if(!Array.isArray(list)||list.length>2||new Set(list).size!==list.length||!list.every(k=>Number.isInteger(k)&&k>=1&&k<=10&&k!==u.shape))return false;return true;}
function strength(u,shape){if(u.flipped229)return 0;const inherited=equippedWings(u).includes(shape)&&Array.isArray(u.wings235)&&u.wings235.includes(shape)?.45:0;return Math.max(legacyStrength(u,shape),inherited);}
function move(u){return Math.min(6,P(u).move+(u.wings235===undefined&&[9,10].includes(u.ability220)&&P(u).move<4&&u.wing221?1:0)+(u.active233?.boostMove||0));}
const weaponKind255=u=>u?.weapon255||'legacy';
function lanceReach255(u){return weaponKind255(u)==='lance'?(variant257(u).range??2):0;}
function range(u){const kind=weaponKind255(u);return kind==='lance'?1:variant257(u).range??(['staff','focus'].includes(kind)?3:['blade','hammer','daggers'].includes(kind)?1:!u.flipped229&&u.shape===2?2:P(u).range);}
function diagonalAim258(u){return weaponKind255(u)==='daggers';}
function canBasicAim255(m,u,tile,from=u?.tile){
 if(!u||tile===from||m.walls?.includes(tile))return false;
 const dx=Math.abs(from%N-tile%N),dy=Math.abs(Math.floor(from/N)-Math.floor(tile/N)),diagonal=diagonalAim258(u)&&dx===1&&dy===1;
 // Daggers reach an adjacent corner as well as a cardinal tile. Two solid
 // walls seal that corner; units in the side tiles do not block an attack.
 if(diagonal){const a=Math.floor(from/N)*N+tile%N,b=Math.floor(tile/N)*N+from%N;if(m.walls?.includes(a)&&m.walls?.includes(b))return false;return true;}
 if(distance(from,tile)>range(u)||!sight(m,from,tile))return false;
 if(!(variant257(u).straight??(weaponKind255(u)==='lance')))return true;
 if(from%N!==tile%N&&Math.floor(from/N)!==Math.floor(tile/N))return false;
 const d=distance(from,tile),step=(tile-from)/d;for(let i=1;i<d;i++){const mid=from+step*i;if(live(m).some(v=>v.id!==u.id&&v.tile===mid&&(v.side===u.side||weaponKind255(u)!=='lance')))return false;}
 return true;
}
// A spear attack begins in melee. Only that direct target may counter;
// one nearest enemy behind it may be pierced, stopping at allies/walls.
function lancePartner255(m,a,b){const reach=lanceReach255(a);if(!reach||distance(a.tile,b.tile)!==1)return null;const step=b.tile-a.tile;for(let d=2;d<=reach;d++){const tile=a.tile+step*d;if(tile<0||tile>=N*N||distance(a.tile,tile)!==d||m.walls?.includes(tile))break;const v=live(m).find(x=>x.tile===tile);if(v){if(v.side===a.side)break;return v;}}return null;}
function distance(a,b){return Math.abs(a%N-b%N)+Math.abs(Math.floor(a/N)-Math.floor(b/N));}
function sight(m,a,b){const x=a%N,y=Math.floor(a/N),tx=b%N,ty=Math.floor(b/N),dx=Math.abs(tx-x),dy=Math.abs(ty-y),sx=x<tx?1:-1,sy=y<ty?1:-1;let i=x,j=y,error=dx-dy;while(i!==tx||j!==ty){const e=2*error;if(e>-dy){error-=dy;i+=sx;}if(e<dx){error+=dx;j+=sy;}const v=j*N+i;if(v!==b&&m.walls?.includes(v))return false;}return true;}
const live=m=>m.units.filter(u=>u.hp>0);

const weapon=Object.freeze({Red:{power:1.1},Yellow:{crit:8},Blue:{pierce:1},Orange:{power:1.07,crit:4},Green:{crit:4,pierce:1},Purple:{power:1.05,pierce:1},White:{power:.95,drain:.13},Black:{pierce:2},Brown:{power:1.07,drain:.08},Chartreuse:{crit:6,pierce:1},Cyan:{crit:3,pierce:2},Magenta:{power:1.08,crit:3},Indigo:{power:1.03,pierce:2},Vermillion:{power:1.13},Amber:{power:1.09,crit:6},Spectral:{power:.99,drain:.18},Astral:{pierce:2,drain:.09},Umbral:{power:1.06,pierce:2},Rainbow:{power:1.05,crit:4,pierce:1},Pink:{power:1.08,drain:.18},Olive:{crit:4},Casal:{power:1.03}});
const bounded=(u)=>({...u,...(u.active233?{active233:{...u.active233}}:{}),hp:clamp(u.hp,0,1),guardUsed:!!u.guardUsed,...(u.wingState275?{wingState275:W275()?.state(u)||JSON.parse(JSON.stringify(u.wingState275))}:{}),...(u.flipState229?{flipState229:F()?.cloneState(u)||JSON.parse(JSON.stringify(u.flipState229))}:{})});
const weaponWins=Object.freeze({Red:['Yellow','Green'],Yellow:['Blue','Purple'],Blue:['Red','Orange'],Orange:['Yellow','Purple'],Green:['Blue','Orange'],Purple:['Red','Green'],Black:['White'],White:['Brown'],Brown:['Black'],Pink:['Olive'],Olive:['Casal'],Casal:['Pink']});
const weaponRate271=c=>['Black','White','Brown','Pink','Olive','Casal'].includes(c)?.10:.15;
const tertiaryParts280=Object.freeze({Amber:['Yellow','Orange'],Chartreuse:['Yellow','Green'],Vermillion:['Red','Orange'],Magenta:['Red','Purple'],Cyan:['Blue','Green'],Indigo:['Blue','Purple']});
const chromatic280=['Red','Yellow','Blue','Orange','Green','Purple',...Object.keys(tertiaryParts280)];
const edgeLegacy280=(a,b)=>weaponWins[a]?.includes(b)?1+weaponRate271(a):weaponWins[b]?.includes(a)?1-weaponRate271(b):1;
// Tertiaries are two-thirds dominant primary and one-third recipe secondary.
// Integer ninths of a percentage point keep mirrored rounding sign-symmetric.
function tertiaryRate280(a,b){
 if(!chromatic280.includes(a)||!chromatic280.includes(b)||!tertiaryParts280[a]&&!tertiaryParts280[b])return 0;
 const parts=c=>tertiaryParts280[c]?[[tertiaryParts280[c][0],2],[tertiaryParts280[c][1],1]]:[[c,3]];
 let n=0;for(const [x,w] of parts(a))for(const [y,v] of parts(b))n+=w*v*(weaponWins[x]?.includes(y)?15:weaponWins[y]?.includes(x)?-15:0);
 return n===0?0:Math.sign(n)*Math.max(5,Math.min(15,5*Math.round(Math.abs(n)/45)));
}
function weaponEdge(a,b,newEdges=true){
 if(newEdges&&chromatic280.includes(a)&&chromatic280.includes(b)&&(tertiaryParts280[a]||tertiaryParts280[b]))return 1+tertiaryRate280(a,b)/100;
 return edgeLegacy280(a,b);
}
function weaponMatchup(c,newEdges=true){
 const strong=(weaponWins[c]||[]).slice(),weak=Object.keys(weaponWins).filter(k=>weaponWins[k].includes(c));
 if(newEdges&&chromatic280.includes(c))for(const other of chromatic280){if(!tertiaryParts280[c]&&!tertiaryParts280[other])continue;const rate=tertiaryRate280(c,other);if(rate>0)strong.push(other);else if(rate<0)weak.push(other);}
 return {strong,weak};
}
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
// Use the same native matcher as deployment; keep already-valid order,
 // then prefer the smallest permutation that makes a recognized trio.
function arrangeLoadout281(units){
 const present=units.slice();if(present.length!==3)return present;
 const recognized=a=>{const f=loadoutFormation(a);return f.active&&f.kind!=='Linked line'&&f.members.length===3;};
 for(const order of [[0,1,2],[1,0,2],[0,2,1],[2,0,1],[1,2,0],[2,1,0]]){const sorted=order.map(i=>present[i]);if(recognized(sorted))return sorted;}
 return present;
}
// Input is already ranked by real recruit power. Prefer the same initial trio,
 // otherwise find the highest combined power among legal alternatives.
function defaultLoadout281(ranked){
 const first=arrangeLoadout281(ranked.slice(0,3)),valid=a=>a.length===3&&loadoutFormation(a).active&&loadoutFormation(a).kind!=='Linked line';
 if(valid(first))return first;
 let best=null,bestPower=-Infinity;
 for(let a=0;a<ranked.length-2;a++)for(let b=a+1;b<ranked.length-1;b++)for(let c=b+1;c<ranked.length;c++){
  const trio=arrangeLoadout281([ranked[a],ranked[b],ranked[c]]),score=trio.reduce((sum,u)=>sum+(Number(u.power281)||0),0);
  if(score>bestPower&&valid(trio)){best=trio;bestPower=score;}
 }
 return best||first;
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
const evolutionGrade=u=>clamp(Number(u.grade)||Number(u.fusionGrade)||1,1,3);
function validMastery(u){if(u.mastery240===undefined)return true;const list=u.mastery240;if(!Array.isArray(list)||list.length!==evolutionGrade(u)-1)return false;let learned=false;for(const choice of list){if(choice==='original')continue;if(choice==='learn'&&!learned){learned=true;continue;}if(choice==='alternate'&&learned)continue;return false;}return true;}
function masteryHistory(u){return u.mastery240===undefined?Array.from({length:evolutionGrade(u)-1},()=> 'original'):validMastery(u)?u.mastery240.slice():[];}
function masteryChoices(u){return evolutionGrade(u)>=3||!validMastery(u)?[]:masteryHistory(u).includes('learn')?['original','alternate']:['original','learn'];}
function masteryPlan(u,choice){return masteryChoices(u).includes(choice)?[...masteryHistory(u),choice]:null;}
const hasAlternate=u=>masteryHistory(u).includes('learn');
const gradePotency=u=>1+.15*masteryHistory(u).filter(k=>k==='original').length;
const alternatePotency=u=>1+.15*masteryHistory(u).filter(k=>k==='alternate').length;
const tier=(u,values,graded=true)=>values[0]*(graded?gradePotency(u):1);
const mastery=u=>u.mastery229===true&&u.wing221&&u.ability220===u.shape?1.35:1;
function formation(m,u){
 const raw=formationRaw(m,u),kind=raw.kind==='Linked line'?'Freestyle':raw.kind,recognized=['Same shape','Alternating shapes','Ascending ladder','Descending ladder'].includes(kind),commanders=kind==='Same shape'?raw.members.slice():recognized&&raw.commander!==null?[raw.commander]:[];
 const living=m.units.filter(v=>v.hp>0&&raw.members.includes(v.id)&&v.side===u?.side),active=recognized&&(raw.active||kind==='Same shape'&&living.length>=2&&living.some(v=>v.id===u?.id));
 const amp=active?kind==='Same shape'?.10*(living.length-1):kind==='Alternating shapes'&&u.id===raw.commander?.30*(living.length-1):0:0;
 const donors=active?(kind==='Ascending ladder'&&u.id!==raw.commander?living.filter(v=>v.id===raw.commander):kind==='Descending ladder'&&u.id===raw.commander?living.filter(v=>v.id!==u.id):[]):[];
 const abilities=donors.map(v=>({shape:v.shape,flipped:!!v.flipped229,sourceId:v.id,rate:.30,name:(v.flipped229?flippedNames:passiveNames)[v.shape]}));
 const detail=kind==='Same shape'?'Every member amplifies their own passive by 20% with the full trio, 10% per surviving teammate.':kind==='Alternating shapes'?'The middle commander amplifies its own passive by 30% per living follower.':kind==='Ascending ladder'?'The last (highest-corner) commander shares 30% of its passive with each follower.':kind==='Descending ladder'?'The last (lowest-corner) commander receives 30% of each follower’s own passive.':'No shared passive ability bonus.';
 return {...raw,kind,active,commanders,amp,abilities,detail,rate:active?(kind==='Same shape'?.10:.30):0,attack:0,defense:0,commander:recognized?raw.commander:null};
}
function formationDetails(units){const board=(Array.isArray(units)?units:[]).map((u,i)=>({...u,id:Number.isInteger(u.id)?u.id:i+1,side:0,hp:u.hp??u.kingdomHP??1})),m={units:board,lockedFormation227:{0:loadoutFormation(board)}};const first=board.length?formation(m,board[0]):{kind:'Solo',detail:'No shared passive ability bonus.',commanders:[],active:false};return {kind:first.kind,detail:first.detail,commanders:first.commanders,active:first.active,units:board.map(u=>{const f=formation(m,u);return {id:u.id,amp:f.amp,abilities:f.abilities};})};}
function passiveSummary(u){if(u.flipped229){const pct=v=>Math.round(tier(u,v)*1000)/10+'%',c=u.shape;return ({1:'First Guard · first landed strike reduced '+pct([.20,.30,.40])+' once.',2:'Expose · fixed outer enemy slots take '+pct([.18,.27,.36])+' more damage from strongest living Lens.',3:'Opening Ward · one-use shield '+pct([.04,.06,.08])+' own max HP; '+pct([.03,.045,.06])+' for other living allies.',4:'Full Force · up to '+pct([.35,.55,.75])+' damage at full HP, scaled by current HP; tactical cap 65%.',5:'Deflect · later landed strikes in one attack reduced '+pct([.12,.18,.24])+'.',6:'Bleed · '+pct([.10,.15,.20])+' of direct HP damage over two victim actions; reduces healing '+pct([.03])+'/stack, cap 18%.',7:'Chain Mend · '+pct([.15,.22,.30])+' incoming HP loss heals up to two injured allies anywhere.',8:'Thorns · if it survives, reflects '+pct([.18,.27,.36])+' of actual direct HP damage.',9:'Weakest Guard · strongest living Crown reduces weakest living ally’s collateral damage '+pct([.18,.27,.36])+'.',10:'Radiant Break · strongest living wounded source grants team up to '+pct([.25,.35,.45])+' damage based on its missing HP.'})[c]||P(u).description;}const pct=v=>Math.round(tier(u,v)*1000)/10+'%',c=u.shape;return ({1:'First Strike · +'+pct([.08,.16,.24])+' damage on the first strike of each encounter.',2:'Moonlight · other living allies take '+pct([.08,.14,.20])+' less damage; not self.',3:'Empower · own damage +'+pct([.20,.30,.40])+'; other living allies +'+pct([.08,.16,.24])+'.',4:'Bulwark · effective HP +'+pct([.15,.22,.30])+'; other living allies +'+pct([.08,.12,.16])+'.',5:'Flurry · two extra strikes at '+pct([.17,.21,.25])+' power; teammates receive one reduced strike; '+pct([.10,.15,.20])+' defense penetration.',6:'Blood Link · self and other living allies gain '+pct([.10,.15,.20])+' lifesteal.',7:'Chain Lightning · successive landed strikes bounce to other living enemies.',8:'Guardian · '+pct([.15,.20,.25])+' personal damage reduction; intercepts that share of other living allies’ damage.',9:'Ricochet · trades first-hit damage for a concentrated splash on the weakest other living enemy.',10:'Last Light · strongest living Star shields team by up to '+pct([.25,.35,.45])+' as its own HP falls.'})[c]||P(u).description;}
// Native passive and donor contributions are distinct. Only the donor's own
// geometric ability is shared; a donor's wing or its received abilities never
// propagate recursively. Same-shape/alternating boost only the own ability.
function passiveValue(m,u,shape,flipped,values,graded=true){if(!u||u.hp<=0)return 0;const f=formation(m,u),intrinsic=flipped?(W275()?.hasFlip?.(m,u,shape)&&u.shape!==shape?0:(F()?.strength(u,shape)||0)):W275()?.has(m,u,shape)?0:strength(u,shape),own=intrinsic*tier(u,values,graded)*(1+stats(u).ability*.035)*(u.shape===shape&&!!u.flipped229===!!flipped?(1+f.amp)*abilityScale257(u):1);
 const borrowed=f.abilities.filter(x=>x.shape===shape&&x.flipped===!!flipped).reduce((n,x)=>{const v=m.units.find(w=>w.id===x.sourceId);return v&&v.hp>0?n+x.rate*mastery(v)*tier(v,values,graded)*(1+stats(v).ability*.035)*abilityScale257(v):n;},0);return Math.max(own,borrowed);}
function passiveStrength(m,u,shape,flipped=false){return passiveValue(m,u,shape,flipped,[1,1,1]);}
function alliedAura(m,u,shape,values,graded=true){return live(m).filter(v=>v.side===u.side&&v.id!==u.id).reduce((n,v)=>n+passiveValue(m,v,shape,false,values,graded),0);}
function starGuard(m,u){return Math.min(.65,Math.max(0,...live(m).filter(v=>v.side===u.side).map(v=>passiveValue(m,v,10,false,[.25,.35,.45])*(1-v.hp))));}
function combatInfo(m,u){const f=formation(m,u),b=u?.buff222||{},passiveGuard=Math.min(.5,alliedAura(m,u,2,[.08,.14,.20])),guardBuff=Math.max(b.kind==='guard'?num(b.rate,.30):0,u.active233?.guard||0,W275()?.guard(m,u)||0),empower=passiveValue(m,u,3,false,[.20,.30,.40]),inspireAura=Math.min(.40,alliedAura(m,u,3,[.08,.16,.24])),bulwark=passiveValue(m,u,4,false,[.15,.22,.30])+Math.min(.35,alliedAura(m,u,4,[.08,.12,.16])),guardian=Math.min(.65,passiveValue(m,u,8,false,[.15,.20,.25])),lastLight=starGuard(m,u);
 return {inspire:empower+inspireAura+Math.max(b.kind==='inspire'?num(b.rate,.35):0,u.active233?.inspire||0,W275()?.inspire(m,u)||0),guard:1-(1-passiveGuard)*(1-guardBuff),passiveGuard,guardBuff,bulwark,guardian,lastLight,defending:!!u.defending,formation:f,active233:u.active233||null};}
function buffInfo(m,u){return {...combatInfo(m,u),weapon:weaponMatchup(u.color,m.weaponEdges280===true),...(F()?{flips229:F().buffInfo(m,u,stats)}:{})};}
// Each color has its own bounded attack profile. The original per-action damage
// budget is retained: Yellow splits the post-mitigation total; Blue trades a
// little direct damage for adjacent splash. Secondaries borrow modest aspects.
const attackProfiles=Object.freeze({Red:{burst:1.10,hits:[1],splash:0},Yellow:{burst:1,hits:[.5,.5],splash:0},Blue:{burst:.88,hits:[1],splash:.32},Orange:{burst:1.04,hits:[.68,.32],splash:0},Green:{burst:.93,hits:[.62,.38],splash:.17},Purple:{burst:1.02,hits:[1],splash:.20},Amber:{burst:1.02,hits:[.50,.30,.20],splash:0},Chartreuse:{burst:1.00,hits:[.46,.32,.22],splash:.14},Vermillion:{burst:1.06,hits:[.82,.18],splash:0},Magenta:{burst:1.06,hits:[1],splash:.15},Cyan:{burst:.92,hits:[.65,.35],splash:.30},Indigo:{burst:.94,hits:[1],splash:.30},Pink:{burst:1.08,hits:[1],splash:0},Olive:{burst:1,hits:[.40,.35,.25],splash:0},Casal:{burst:.92,hits:[1],splash:.30}});
const neutralProfile=Object.freeze({burst:1,hits:[1],splash:0});
// Color delivery is a bounded specialization of the physical weapon's basic
// strike, not a second color bonus. Secondary and tertiary colors inherit
// proportional primary effects. Explicit skill delivery stays independent.
const family269=Object.freeze({Red:[1,0,0],Yellow:[0,1,0],Blue:[0,0,1],Orange:[.5,.5,0],Green:[0,.5,.5],Purple:[.5,0,.5],Vermillion:[2/3,1/3,0],Amber:[1/3,2/3,0],Magenta:[2/3,0,1/3],Indigo:[1/3,0,2/3],Chartreuse:[0,2/3,1/3],Cyan:[0,1/3,2/3]});
function delivery269(u,color,enabled=true){
 const style=attackProfiles[color]||neutralProfile,kind=weaponKind255(u),[r,y,b]=family269[color]||[0,0,0];
 let hits=style.hits,burst=style.burst,splash=style.splash,opener=0,firstPierce=0,woundedCrit=0,accuracy=0,extraPierce=0,extraPen=0,wound=0,extraDrain=0,guard=0,collateralGuard=0,counter=0,menagerie=0;
 if(!enabled||kind==='legacy')return {hits,burst,splash,opener,firstPierce,woundedCrit,accuracy,extraPierce,extraPen,wound,extraDrain,guard,collateralGuard,counter,menagerie};
 if(kind==='daggers'&&hits.length===1)hits=[.5,.5];
 // Interpolate normalized splits when Yellow contributes. Do not add damage
 // merely by adding a visual strike; existing shape Flurry remains separate.
 if(y>0){
  if(kind==='blade'&&hits.length===2){const n=Math.min(.85,hits[0]+.10*y);hits=[n,1-n];}
  if(kind==='focus'||kind==='daggers'){
   const desired=kind==='focus'?[.40,.35,.25]:[.38,.32,.30];
   if(y===1)hits=desired;
   else {const count=Math.max(hits.length,desired.length);hits=Array.from({length:count},(_,i)=>(hits[i]||0)*(1-y)+(desired[i]||0)*y);}
  }
  if(kind==='staff')accuracy=3*y;
 }
 if(kind==='blade')opener=.08*r;
 if(kind==='hammer')firstPierce=r;
 if(kind==='daggers')woundedCrit=8*r;
 if(b>0){if(kind==='hammer'){splash+=.09*b;burst*=1-.04*b;}if(kind==='focus'){splash+=.12*b;burst*=1-.06*b;}if(kind==='staff'){splash+=.05*b;accuracy+=2*b;}}
 const black=color==='Black'?1:['Astral','Umbral'].includes(color)?.5:0,brown=color==='Brown'?1:['Spectral','Umbral'].includes(color)?.5:0;
 if(kind==='hammer'){firstPierce+=.75*black;guard=.06*brown;}
 if(kind==='daggers')wound=.10*black;
 if(kind==='focus')extraPen=.06*black;
 if(kind==='lance')extraDrain=.05*brown;
 if(color==='Pink'&&kind==='blade'){opener=.08;collateralGuard=.15;}
 if(color==='Olive'&&kind==='daggers'){extraPierce=1;counter=.15;wound=.15;}
 if(color==='Casal'&&kind==='hammer'){menagerie=.05;}
 return {hits,burst,splash,opener,firstPierce,woundedCrit,accuracy,extraPierce,extraPen,wound,extraDrain,guard,collateralGuard,counter,menagerie};
}
function colorAttackDescription(u){const color=typeof u==='string'?u:u.active233?.spellColor||u.color,w=weapon[color]||{},style=delivery269(typeof u==='string'?{}:u,color),parts=style.hits,kind=typeof u==='string'?'legacy':weaponKind255(u),pct=n=>Math.round(n*1000)/10+'%',statsList=[w.power?pct(w.power-1)+' attack':null,w.crit?'+'+w.crit+' crit pts':null,w.pierce?'+'+w.pierce+' pierce':null,w.drain&&!(color==='White'&&kind==='hammer')?pct(w.drain)+' lifesteal':null,style.opener?'+'+pct(style.opener)+' first-strike damage':null,style.firstPierce?'+'+Math.round(style.firstPierce*100)/100+' first-strike pierce':null,style.woundedCrit?'+'+Math.round(style.woundedCrit*100)/100+' crit pts vs target below half HP':null,style.accuracy?'+'+Math.round(style.accuracy*100)/100+' hit pts':null,style.extraPierce?'+'+style.extraPierce+' pierce':null,style.extraPen?'+'+pct(style.extraPen)+' defense penetration':null,style.wound?pct(style.wound)+' target healing reduction for next 2 actions':null,style.extraDrain?'+'+pct(style.extraDrain)+' self lifesteal':null,style.guard?pct(style.guard)+' self direct damage reduction':null,style.collateralGuard?pct(style.collateralGuard)+' self collateral guard':null,style.counter?'+'+pct(style.counter)+' counter damage':null,style.menagerie?'+'+pct(style.menagerie)+' damage per distinct living other ally hue (max 15%)':null].filter(Boolean);return color+' · '+(parts.length===1?'1 strike':parts.length+' strikes ('+parts.map(x=>Math.round(x*100)).join('/')+'%)')+(style.splash?' · '+pct(style.splash)+' adjacent splash':' · no color splash')+' · '+pct(style.burst)+' base action budget'+(statsList.length?' · '+statsList.join(' · '):'')+(color==='White'&&kind==='hammer'?' · heal each living teammate 5% of actual direct HP damage (max 3% of their max HP per action)':'');}

function punch(m,a,b,seq,counter,events,action={}){
 const wings=W275(),followup=action.wingFollowup275===true,wingChanged=action.wingChanged275||new Set(),starEvaded=new Set(),crownProtected=new Set();
 const color=a.active233?.spellColor||a.color,S=stats(a),w=weapon[color]||{},style=delivery269(a,color,!action.range),distanceAB=distance(a.tile,b.tile),buffA=a.buff222||{},inspire=combatInfo(m,a).inspire,counterScale=(counter&&a.defending?.70:1)*(counter?1+style.counter:1);
 const kind255=weaponKind255(a),typed255=kind255!=='legacy',basic255=!action.range,lance255=basic255&&!followup?lancePartner255(m,a,b):null,accuracy255=basic255?(kind255==='blade'?4:kind255==='hammer'?-8:0)+style.accuracy:0;
 const v257=variant257(a),scale255=basic255?(v257.damageScale??({hammer:1.08,daggers:.94,focus:.93,staff:.75}[kind255]||1)):1,parts255=followup?[1]:style.hits;
 const opening=followup||a.firstUsed?0:passiveValue(m,a,1,false,[.08,.16,.24]),pen=Math.min(.5,passiveValue(m,a,5,false,[.10,.15,.20])+(basic255?(v257.pen||0)+style.extraPen:0)),pierce=(w.pierce||0)+style.extraPierce+(basic255?(v257.basePierce??(kind255==='hammer'?1*(v257.pierceScale??1):0)):0),critChance=clamp(S.crit+(w.crit||0)+(basic255?(v257.baseCrit!==undefined?v257.baseCrit*100:kind255==='daggers'?8:0):0),0,65);
 const menagerie=Math.min(.15,style.menagerie*new Set(live(m).filter(v=>v.side===a.side&&v.id!==a.id&&v.color!==a.color).map(v=>v.color)).size);
 function damageFor(v,firstPierce=0){const D=stats(v),info=combatInfo(m,v),moon=info.passiveGuard*(1-pen),guard=1-(1-moon)*(1-info.guardBuff);
  let raw=Math.max(1,S.attack*(w.power||1)*weaponEdge(color,v.color,m.weaponEdges280===true)*(F()?.attackScale(m,a,v,stats).scale||1)*(1+inspire)*style.burst*(1+menagerie)-Math.max(0,D.defense*(1-pen)-pierce-firstPierce));
  raw*=(1+(wings?.diamondPower?.(m,a)||0))*(1+(wings?.expose?.(m,v)||0));raw*=1-guard;raw*=1-info.guardian;raw*=1-info.lastLight*(1-pen);raw/=1+info.bulwark;if(v.defending)raw*=.65;else raw*=1-(wings?.ringGuard?.(m,v)||0);raw*=1-(wings?.squareGuard(m,v,a)||0);if(typed255&&['Orange','Green','Purple'].includes(color))raw*=1.05;return raw*counterScale;
 }
 const targets=live(m).filter(v=>v.side===b.side&&v.id!==b.id&&v.id!==lance255?.id),ricochetTargets=targets.slice().sort((x,y)=>x.hp*stats(x).hp-y.hp*stats(y).hp||x.id-y.id),ninja=passiveStrength(m,a,9),nativeNinja=!a.flipped229&&a.shape===9,ricochet=!followup&&ricochetTargets.length&&ninja>0?ricochetTargets[0]:null;
 const direct=Math.max(1,Math.round(damageFor(b)*(action.scale||1)*scale255)),directBudget=parts255.map((part,i)=>i===parts255.length-1?direct-parts255.slice(0,i).reduce((n,q)=>n+Math.floor(direct*q),0):Math.floor(direct*part));
 // Arena Flurry: extra own strikes and a reduced team-wide Pentagons' effect.
 // A partial inherited extra hit carries proportional damage, not a free full hit.
 const flurry=passiveValue(m,a,5,false,[1,1,1],false),allyWeight=alliedAura(m,a,5,[1,1,1],false),rawWeight=2*flurry+allyWeight,extraWeight=Math.min(3,rawWeight),extraPower=rawWeight>0?(2*passiveValue(m,a,5,false,[.17,.21,.25])+alliedAura(m,a,5,[.17,.21,.25]))/rawWeight:0;
 if(!followup&&action.double){directBudget.push(Math.round(direct*.85*(action.doublePotency||1)));}if(!followup&&action.extraStrike){directBudget.push(Math.round(direct*action.extraStrike));} if(!followup&&extraWeight>0&&extraPower>0){const per=extraPower;for(let i=0;i<Math.ceil(extraWeight-1e-8);i++)directBudget.push(direct*per*Math.min(1,extraWeight-i));}
 const splash=!followup&&style.splash?targets.filter(v=>distance(v.tile,b.tile)===1&&sight(m,b.tile,v.tile)):[],splashBudget=splash.map(v=>[v,damageFor(v)*style.splash*(kind255==='daggers'?1:scale255)]);
 let total=0,splashDamage=0,blocked=false,actualHits=0,missed=0,landed=0,drained=0,critical=false,openingLanded=false;const paladin268=color==='White'&&kind255==='hammer',paladinPaid268=new Map();
 function emit(e){events.push({...e,counter,hitChance:100,weaponEdge:1});}
 function hit(v,budget,kind,index,bonus=0){
  if(v.hp<=0||a.hp<=0)return 0;const D=stats(v),before=v.hp,chance=kind==='hit'?Math.round(clamp(hitChance(a,v)+(action.accuracy||0)+accuracy255,65,98)):hitChance(a,v),key=Math.imul(seq,4099)+Math.imul(v.id,37)+index*131;
  let dodge=hash(m.seed,key+20181)>=chance/100;
  if(kind==='hit'&&budget>0){if(starEvaded.has(v.id))dodge=true;else if(!dodge&&wings?.ready(m,v,10)&&wings.consume(m,v,10)){starEvaded.add(v.id);wingChanged.add(v.id);dodge=true;}}
  const crit=!dodge&&hash(m.seed,key+41771)<clamp(critChance+(kind==='hit'&&v.hp<.5?style.woundedCrit:0),0,65)/100;
  const flipGuard=!dodge&&budget>0&&F()?F().incoming(m,a,v,{kind:kind==='hit'?'hit':'splash',landed,budget:budget*(1+bonus)*(crit?1.65:1),stats,sight}):null;
  const victimStyle=delivery269(v,v.color),personalGuard=kind==='hit'?victimStyle.guard:victimStyle.collateralGuard;
  const wingShield=kind==='hit'&&!dodge&&budget>0?(wings?.shieldGuard?.(m,v,landed)||0):0;
  let hpBudget=dodge?0:Math.max(0,Math.round(Math.max(0,budget)*(1+bonus)*(crit?1.65:1)*(flipGuard?.scale??1)*(1-personalGuard)*(1-wingShield)));
  let wingWard=0;
  if(hpBudget>0){const ward=wings?.absorbWard?.(m,v,hpBudget);if(ward?.absorbed>0){hpBudget=ward.remaining;wingWard=ward.absorbed;wingChanged.add(v.id);}}
  if(hpBudget>0&&kind==='hit'){if(!crownProtected.has(v.id)){const owner=wings?.crownOwner?.(m,v);if(owner&&wings.consumeFlip(m,owner,9)){crownProtected.add(v.id);wingChanged.add(owner.id);}}
   if(crownProtected.has(v.id))hpBudget*=.50;
  }
  // Guardian interception transfers actual post-mitigation HP damage to living
  // other living guardians anywhere. It never triggers cascades or extra ally actions.
  const intercepts=[];let transferred=0;
  const wingOct=kind==='hit'&&hpBudget>0?wings?.interceptor(m,v):null;
  const wingPaid=wingOct&&wings.consume(m,wingOct,8)?Math.min(stats(wingOct).hp*wingOct.hp,Math.min(hpBudget,before*D.hp)*.50):0;
  if(wingPaid>0){const G=stats(wingOct),prior=wingOct.hp;wingOct.hp=clamp(prior-wingPaid/G.hp,0,1);transferred+=wingPaid;wingChanged.add(wingOct.id);intercepts.push({kind:'guardian',effect:'wingOct',actor:a.id,target:wingOct.id,before:prior,hp:wingOct.hp,actorHP:a.hp,damage:wingPaid,critical:false,blocked:false,missed:false});}
  const guardians=hpBudget>0?live(m).filter(g=>g.side===v.side&&g.id!==v.id&&g.id!==wingOct?.id).map(g=>({g,rate:passiveValue(m,g,8,false,[.15,.20,.25])})).filter(x=>x.rate>0):[];
  const sum=guardians.reduce((n,x)=>n+x.rate,0),totalTransfer=Math.min(Math.max(0,.65-(wingPaid/Math.max(.0001,Math.min(hpBudget,before*D.hp)))),sum);
  for(const {g,rate} of guardians){const G=stats(g),prior=g.hp,pay=Math.min(prior*G.hp,Math.min(hpBudget,before*D.hp)*totalTransfer*rate/sum);if(pay>0){g.hp=clamp(prior-pay/G.hp,0,1);transferred+=pay;intercepts.push({kind:'guardian',actor:a.id,target:g.id,before:prior,hp:g.hp,actorHP:a.hp,damage:pay,critical:false,blocked:false,missed:false});}}
  const loss=Math.min(v.hp,Math.max(0,hpBudget-transferred)/D.hp);v.hp=clamp(v.hp-loss,0,1);
  const drain=Math.min(.6,(paladin268?0:w.drain||0)+style.extraDrain+(action.extraDrain||0)+passiveValue(m,a,6,false,[.10,.15,.20])+alliedAura(m,a,6,[.10,.15,.20])),gain=drain&&loss>0?Math.min(.15-drained,loss*D.hp*drain/S.hp*(F()?.healScale(a)??1)):0;
  if(gain>0){a.hp=clamp(a.hp+gain,0,1);drained+=gain;}
  const damage=loss*D.hp;events.push({kind:kind==='hit'?'hit':'splash',effect:kind==='hit'?followup?'wingPent':undefined:kind,...(starEvaded.has(v.id)&&kind==='hit'?{wingEvade275:true}:{}),actor:a.id,target:v.id,before,hp:v.hp,actorHP:a.hp,damage,critical:crit,blocked:false,missed:dodge,hitChance:chance,counter,distance:distance(a.tile,v.tile),weaponEdge:weaponEdge(color,v.color,m.weaponEdges280===true),...(flipGuard&&flipGuard.scale<1?{flipGuard229:flipGuard}:{}),...(wingShield?{wingShield276:wingShield}:{}),...(wingWard?{wingWard276:wingWard}:{}),...(crownProtected.has(v.id)&&kind==='hit'?{wingCrown276:true}:{})});
  for(const e of intercepts)emit({...e,actorHP:a.hp});
  if(loss>0&&kind==='hit'&&style.wound&&v.hp>0)F()?.applyWeaponWound269(v,style.wound);
  if(loss>0&&F())F().afterHit(m,a,v,loss*D.hp,kind==='hit'?'hit':'splash',{stats,sight,emit});
  if(loss>0){
   if(kind==='hit'&&wings?.addWingBleed?.(m,a,v,damage)){wingChanged.add(v.id);}
   const mend=wings?.mend?.(m,v,damage)||[];if(mend.length){wingChanged.add(v.id);for(const e of mend){wingChanged.add(e.target);emit(e);}}
   if(kind==='hit'){const thorn=wings?.reflect?.(m,v,a,damage);if(thorn){wingChanged.add(v.id);wingChanged.add(a.id);emit(thorn);}}
  }
  if(paladin268&&kind==='hit'&&loss>0&&a.hp>0)for(const ally of live(m).filter(q=>q.side===a.side&&q.hp<1)){const H=stats(ally).hp,prior=ally.hp,paid=paladinPaid268.get(ally.id)||0,heal=Math.min((1-prior)*H,Math.max(0,.03*H-paid),damage*.05*(F()?.healScale(ally)??1));if(heal>1e-9){ally.hp=clamp(prior+heal/H,0,1);paladinPaid268.set(ally.id,paid+heal);emit({kind:'heal',effect:'paladin',actor:a.id,target:ally.id,before:prior,hp:ally.hp,actorHP:a.hp,damage:0,heal,missed:false});}}

  if(kind==='hit'){actualHits++;critical||=crit;if(dodge)missed++;else landed++;}else if(!dodge&&v.buff222?.kind==='guard')delete v.buff222;
  return damage;
 }
 for(let i=0;i<directBudget.length;i++){
  if(a.hp<=0||b.hp<=0)break;
  const beforeLand=landed,first=i===0,budget=directBudget[i]*(first&&ricochet&&nativeNinja?.80:1)*(first&&style.firstPierce?damageFor(b,style.firstPierce)/Math.max(.001,damageFor(b)):1);if(typed255&&budget<=0)continue;total+=hit(b,budget,'hit',i,first?opening+(followup?0:style.opener):0);const connected=landed>beforeLand;if(first&&connected)openingLanded=true;
  // Chain Lightning: each connected strike can bounce one additional step,
  // bounded by actual other living enemies and no repeat target per strike.
  const chain=passiveStrength(m,a,7);if(!followup&&connected&&chain>0&&a.hp>0){const used=new Set([b.id]),route=[];for(let n=0;n<Math.min(i+1,2);n++){const next=live(m).filter(v=>v.side===b.side&&!used.has(v.id)&&v.id!==lance255?.id).sort((x,y)=>x.id-y.id)[0];if(!next)break;used.add(next.id);route.push(next);}for(let j=0;j<route.length&&a.hp>0;j++)splashDamage+=hit(route[j],damageFor(route[j])*(kind255==='daggers'?1:scale255)*(route.length===1?.40:.25)*Math.min(2,chain),'chain',100+i*11+j,first?opening:0);}
  if((first||action.double&&i===style.hits.length)&&connected&&ricochet?.hp>0&&a.hp>0){const rate=Math.min(.85,passiveValue(m,a,9,false,[.35,.45,.55])+(nativeNinja?.20*gradePotency(a):0));splashDamage+=hit(ricochet,damageFor(ricochet)*(kind255==='daggers'?1:scale255)*rate,'ricochet',200+i,first?opening:0);}
 }
 // No primary connection means no color splash. Opening bonus follows only
 // collateral associated with the first connected opening strike.
 if(landed&&a.hp>0)for(let i=0;i<splashBudget.length&&a.hp>0;i++){const [v,budget]=splashBudget[i];splashDamage+=hit(v,budget,'splash',300+i,openingLanded?opening:0);}
 if(landed&&a.hp>0&&lance255?.hp>0)splashDamage+=hit(lance255,damageFor(lance255)*(.55*(v257.pierceScale??1)),'lance',409,0);
 if(!counter&&!followup&&total>0&&a.hp>0&&wings?.ready(m,a,7)){const chain=wings.chainTargets(m,a,b);if(chain.length&&wings.consume(m,a,7)){wingChanged.add(a.id);for(let i=0;i<chain.length&&a.hp>0;i++)splashDamage+=hit(chain[i],damageFor(chain[i])*.35*scale255,'wingChain',520+i,0);}}
 a.firstUsed=true;if(a.active233)delete a.active233.inspire;if(b.active233&&landed)delete b.active233.guard;if(buffA.kind==='inspire')delete a.buff222;if(landed&&b.buff222?.kind==='guard')delete b.buff222;
 return {actor:a.id,target:b.id,damage:total,splashDamage,hits:actualHits,missed,allMissed:actualHits>0&&landed===0,hitChance:Math.round(clamp(hitChance(a,b)+(action.accuracy||0)+accuracy255,65,98)),critical,blocked,counter,distance:distanceAB,weaponEdge:weaponEdge(color,b.color,m.weaponEdges280===true),...(counter&&a.defending?{braceCounter265:true}:{})};
}
const resultRow=(u,before)=>({id:u.id,side:u.side,before,hp:u.hp,armor:0,firstUsed:u.firstUsed,guardUsed:u.guardUsed,buff222:u.buff222||null,...(u.active233?{active233:{...u.active233}}:{}),...(u.wingState275?{wingState275:W275()?.state(u)||JSON.parse(JSON.stringify(u.wingState275))}:{}),...(u.flipState229?{flipState229:F()?.cloneState(u)||JSON.parse(JSON.stringify(u.flipState229))}:{})});
const pack=(m,a,b,beforeA,beforeB,notes,kind='Solo')=>({attacker:a.id,target:b.id,seq:m.seq,a:[a.id],b:[b.id],result:[[resultRow(a,beforeA)],[resultRow(b,beforeB)]],frames:[],formation:[{kind,commander:null},{kind,commander:null}],notes,events:[]});
function forecast(m,attacker,target,helpers,action={}){
 if(!attacker||!target||attacker.side===target.side||attacker.hp<=0||target.hp<=0||attacker.spent||(action.range?distance(attacker.tile,target.tile)>action.range||!sight(m,attacker.tile,target.tile):!canBasicAim255(m,attacker,target.tile)))return null;
 const sim={...m,units:m.units.map(bounded)},a=sim.units.find(v=>v.id===attacker.id),b=sim.units.find(v=>v.id===target.id),n=(m.seq||0)*37+31,events=[];
 if(!a||!b)return null;
 const forms=[formation(sim,a),formation(sim,b)],notes=[],wings=W275(),changed=new Set();
 function bleed(v,counter){const before=v.hp,damage=F()?.tickBleed(v,stats)||0;if(damage>0)events.push({kind:'bleed',actor:v.id,target:v.id,before,hp:v.hp,actorHP:v.hp,damage,critical:false,blocked:false,missed:false,hitChance:100,counter,weaponEdge:1});}
 bleed(a,false);const initiated=a.hp>0;if(initiated)notes.push(punch(sim,a,b,n,false,events,{...action,wingChanged275:changed}));
 const initiatingKill=initiated&&events.some(e=>e.actor===a.id&&e.target!==a.id&&e.before>0&&e.hp<=0&&sim.units.some(v=>v.id===e.target&&v.side!==a.side));
 if(initiated&&a.hp>0&&wings?.braceAfterAttack?.(sim,a)){changed.add(a.id);events.push({kind:'wing-buff',effect:'ring',actor:a.id,target:a.id,before:a.hp,hp:a.hp,actorHP:a.hp,damage:0,hitChance:100,weaponEdge:1,counter:false});}
 if(a.hp>0&&b.hp>0&&canBasicAim255(sim,b,a.tile)){bleed(b,true);if(b.hp>0)notes.push(punch(sim,b,a,n+1,true,events,{wingChanged275:changed}));}
 if(initiatingKill&&a.hp>0&&wings?.grantDiamondAction?.(sim,a)){changed.add(a.id);notes.push({wingDiamond276:true,actor:a.id,target:b.id});}
 if(initiated&&a.hp>0&&wings?.enabled(sim)){const prior=new Map(sim.units.map(v=>[v.id,wings.state(v)||{}]));for(const id of wings.afterAttack(sim,a)){changed.add(id);const v=sim.units.find(u=>u.id===id),before=prior.get(id),after=wings.state(v)||{};for(const kind of ['guard','inspire','exposed','ward','fury'])if(after[kind]&&JSON.stringify(after[kind])!==JSON.stringify(before[kind]))events.push({kind:'wing-buff',effect:kind,actor:a.id,target:v.id,before:v.hp,hp:v.hp,actorHP:a.hp,damage:0,hitChance:100,weaponEdge:1,counter:false});if(after.taunts?.[a.id]&&after.taunts[a.id]!==before.taunts?.[a.id])events.push({kind:'wing-buff',effect:'taunt',actor:a.id,target:v.id,before:v.hp,hp:v.hp,actorHP:a.hp,damage:0,hitChance:100,weaponEdge:1,counter:false});}}
 if(initiated&&b.hp>0&&wings?.enabled(sim)){const follow=wings.followupOwners(sim,a,b)[0];if(follow&&wings.consume(sim,follow,5)){changed.add(follow.id);notes.push(punch(sim,follow,b,n+2,false,events,{scale:.50,wingFollowup275:true,wingChanged275:changed}));}}
 if(initiated&&a.hp>0&&wings?.enabled(sim)&&!live(sim).some(v=>v.side!==a.side)){const healTarget=wings.healTargets(sim,a)[0];if(healTarget){const heal=wings.heal(sim,a,healTarget.id);if(heal){events.push(heal);changed.add(healTarget.id);changed.add(a.id);}}if(wings.pending(sim,a,9)&&wings.skip(sim,a,9))changed.add(a.id);}
 const packet=pack(m,a,b,attacker.hp,target.hp,notes);packet.events=events;packet.formation=forms;
 const old=new Map(m.units.map(v=>[v.id,v]));const affected=new Set([...events.map(e=>e.target),...changed]);
 for(const v of sim.units){if(v.id===a.id||v.id===b.id||!affected.has(v.id))continue;packet.result[v.side===a.side?0:1].push(resultRow(v,old.get(v.id).hp));}
 return packet;
}
function bleedBeforeAction(m,a){const before=a.hp,damage=F()?.tickBleed(a,stats)||0;return damage>0?[{kind:'bleed',actor:a.id,target:a.id,before,hp:a.hp,actorHP:a.hp,damage,critical:false,blocked:false,missed:false,counter:false,hitChance:100,weaponEdge:1}]:[];}
function canSupport(m,a,b){return !!(a&&b&&a.side===b.side&&a.id!==b.id&&a.hp>0&&b.hp>0&&!a.spent&&distance(a.tile,b.tile)<=2&&sight(m,a.tile,b.tile));}
function heal(m,healer,target,helpers){if(!canSupport(m,healer,target)||target.hp>=1||!legacyStrength(healer,6)||W275()?.enabled(m)&&!healer.flipped229&&healer.shape!==6)return null;const a=bounded(healer),b=bounded(target),events=bleedBeforeAction(m,a),s=legacyStrength(a,6),healHP=a.hp>0?Math.min(stats(b).hp*(1-b.hp),Math.round((6+stats(a).ability)*s*gradePotency(a)))*(F()?.healScale(b)??1):0;b.hp=clamp(b.hp+healHP/stats(b).hp,0,1);const p=pack(m,a,b,healer.hp,target.hp,[{heal:Math.round(healHP)}],'Heal');p.events=events;return p;}
const defensive=u=>u.flipped229?[1,3,5,7,8,9].includes(u.shape):[2,4,6,8,10].includes(u.shape);
function supportLabel(u){return legacyStrength(u,6)>0?'Heal / Guard':defensive(u)?'Guard':'Inspire';}
function support(m,actor,target,helpers){if(!canSupport(m,actor,target))return null;const h=heal(m,actor,target,helpers);if(h)return h;const a=bounded(actor),b=bounded(target),kind=defensive(a)?'guard':'inspire',master=a.mastery229===true&&a.wing221&&a.ability220===a.shape?1.35:1,rate=Math.min(.30,((defensive(a)?.17:.15)+stats(a).ability*.012+([2,3,4,8].includes(a.shape)?.05:0))*master*gradePotency(a));if(b.buff222?.kind===kind&&b.buff222.rate>=rate)return null;const events=bleedBeforeAction(m,a);if(a.hp>0)b.buff222={kind,rate};const p=pack(m,a,b,actor.hp,target.hp,[{buff:kind,rate:a.hp>0?rate:0}],'Support');p.events=events;return p;}
function defend(m,u){if(!u||u.hp<=0||u.spent)return null;const a=bounded(u),events=bleedBeforeAction(m,a);return {attacker:u.id,target:u.id,seq:m.seq,a:[u.id],b:[],result:[[resultRow(a,u.hp)],[]],events,notes:[],frames:[]};}

const activeDefs={normal:[
 null,['Sprint','ally',2,1,'Grant an ally +2 movement on its next move.'],
 ['Lunar shot','enemy',3,1,'Ranged strike up to three tiles.','Moon ward','ground',3,2,'Guard allies within two tiles of chosen ground.'],
 ['Rally cry','self',0,2,'Inspire allies within two tiles.'],
 ['Challenge','self',0,2,'Enemies that can reach this tank must target it next enemy phase.'],
 ['Double strike','enemy',1,2,'Additional 85% strike; costs 2 MP each use.'],
 ['Mend','ally',3,1,'Restore 30% HP (healing reduction still applies).'],
 ['Red spell','enemy',3,2,'Attack with Red through the next enemy phase.','Yellow spell','enemy',3,2,'Attack with Yellow through the next enemy phase.','Blue spell','enemy',3,2,'Attack with Blue through the next enemy phase.'],
 ['Fortify','ally',2,1,'Guard one ally against its next incoming attack.'],
 ['Twin blades','enemy',1,2,'Extra strike, including a second weakest-target ricochet if eligible.'],
 ['Last stand','ally',2,2,'Grant damage and guard proportional to this Star’s missing HP.']
],flipped:[
 null,['Guard rush','ally',2,1,'Grant +1 move and guard against next attack.'],
 ['Expose shot','enemy',3,1,'Ranged attack.','Flank flare','ground',3,2,'Allies in area gain damage against their next target.'],
 ['Ward circle','ground',3,2,'Guard allies within two tiles of chosen ground.'],
 ['Full force','enemy',1,2,'A stronger strike at high HP.'],
 ['Shield wall','self',0,2,'Guard allies within two tiles.'],
 ['Deep wound','enemy',1,1,'Attack with an extra 20% strike budget and native bleed.'],
 ['Chain aid','ground',3,2,'Heal up to two nearby wounded allies.'],
 ['Thorn stance','self',0,1,'Guard self against the next incoming action.'],
 ['Royal shelter','ally',3,1,'Guard the chosen ally.'],
 ['Last fury','ally',2,2,'Grant damage proportional to missing HP.']
]};
// A single additional class action per stance. No new actions, free casts,
// borrowed actives or new permanent combat states.
const advancedDefs={normal:[null,
 ['Focus','ally',2,2,'Focused damage inspiration.'],
 ['Sanctuary','ground',3,3,'Heal and guard up to two allies in a radius of two.'],
 ['Valor','ally',2,2,'Focused inspiration and guard.'],
 ['Bastion','ally',2,2,'Guard the chosen ally and self.'],
 ['Sunder','enemy',1,2,'Powerful melee strike; not limited to one use per bounty.'],
 ['Group Mend','ground',3,3,'Heal up to two wounded allies within radius two.'],
 ['Storm','enemy',3,3,'Ranged equipped-color attack with an additional strike.'],
 ['Shield wall','ground',3,2,'Guard allies in radius two.'],
 ['Pinpoint','enemy',2,2,'Precise ranged attack.'],
 ['Starfall','enemy',2,2,'Ranged offensive strike that grows as own health falls.']
 ],flipped:[null,
 ['Aegis','ally',2,2,'Strong guard for an ally and lighter guard for self.'],
 ['Flank break','enemy',2,2,'Stronger focused ranged strike.'],
 ['Renew ward','ally',3,2,'Focused healing and ward.'],
 ['Charge','enemy',2,2,'Ranged strike that grows with own current health.'],
 ['Riposte','ally',2,2,'Focused guard and attack inspiration.'],
 ['Drain cut','enemy',1,2,'Strike and drain part of the HP dealt.'],
 ['Mend guard','ally',3,2,'Focused healing and ward.'],
 ['Spine shot','enemy',2,2,'Ranged strike with thorns still active.'],
 ['Royal banner','ground',3,2,'Guard allies in radius two.'],
 ['Last cut','enemy',2,2,'Powerful ranged strike as own health falls.']
 ]};
const advancedId=u=>(u.flipped229?'f':'n')+u.shape+'-adv';
function advancedDescription(u){const row=(u.flipped229?advancedDefs.flipped:advancedDefs.normal)[u.shape];if(!row)return null;const [label,targetType,reach,cost,base]=row,id=advancedId(u),pot=alternatePotency(u),pct=n=>(Math.round(n*pot*1000)/10)+'%';const numeric={
 'n1-adv':'Inspire an ally for +'+pct(.32)+' damage.',
 'n2-adv':'Heal '+pct(.12)+' max HP and grant '+pct(.18)+' guard to up to two allies in radius two.',
 'n3-adv':'Give one ally '+pct(.32)+' inspire and '+pct(.18)+' guard.',
 'n4-adv':'Guard one ally by '+pct(.35)+' and self by '+pct(.25)+'.',
 'n5-adv':'Melee strike with +'+pct(.35)+' direct attack budget.',
 'n6-adv':'Heal up to two wounded allies by '+pct(.24)+' max HP each, radius two.',
 'n7-adv':'Ranged equipped-color attack with an additional '+pct(.50)+' strike.',
 'n8-adv':'Guard allies within radius two by '+pct(.24)+'.',
 'n9-adv':'Ranged strike with +'+pct(.18)+' direct attack budget and +'+pct(.10)+' accuracy (98% cap).',
 'n10-adv':'Ranged strike with up to +'+pct(.50)+' direct attack budget as own HP falls.',
 'f1-adv':'Guard an ally by '+pct(.36)+' and self by '+pct(.18)+'.',
 'f2-adv':'Ranged strike with +'+pct(.40)+' direct attack budget.',
 'f3-adv':'Restore '+pct(.20)+' max HP and grant '+pct(.20)+' guard to one ally.',
 'f4-adv':'Ranged strike with up to +'+pct(.25)+' direct attack budget as own HP rises.',
 'f5-adv':'Grant one ally '+pct(.24)+' guard and '+pct(.22)+' inspire.',
 'f6-adv':'Strike with +'+pct(.10)+' direct attack budget and '+pct(.25)+' extra lifesteal (existing caps).',
 'f7-adv':'Restore '+pct(.32)+' max HP and grant '+pct(.18)+' guard to one ally.',
 'f8-adv':'Ranged strike with +'+pct(.15)+' direct attack budget.',
 'f9-adv':'Guard allies in radius two by '+pct(.24)+'.',
 'f10-adv':'Ranged strike with up to +'+pct(.55)+' direct attack budget as own HP falls.'
 };return {id,label,targetType,reach,cost,description:numeric[id]||base,learned:hasAlternate(u),potency:pot};}
function abilityDefinitions(u,includeLocked=false){const row=(u.flipped229?activeDefs.flipped:activeDefs.normal)[u.shape]||[],out=[];for(let i=0;i<row.length;i+=5){const [label,targetType,reach,cost,description]=row.slice(i,i+5),id=(u.flipped229?'f':'n')+u.shape+'-'+i/5;out.push({id,label,targetType,reach,cost,description:activeEffectDescription(u,id,description)});}const a=advancedDescription(u);if(a&&(a.learned||includeLocked))out.push(a);if(weaponKind255(u)==='staff'&&u.color==='White')out.push({id:'w255-heal',label:'Healing light',targetType:'ally',reach:3,cost:1,description:'Heal another wounded ally for '+Math.round((.20+(variant257(u).healingPct||0))*1000)/10+'% of its max HP. Range 3; affected by healing reduction.'});return out;}
function activeEffectDescription(u,id,description){const pot=gradePotency(u)*abilityScale257(u),pct=n=>(Math.round(n*1000)/10)+'%',rate=Math.min(.45,(.22+stats(u).ability*.01)*pot);const values={
 'f1-0':'Grant +1 move and '+pct(rate)+' guard against the next incoming attack.',
 'n2-1':'Guard allies within two tiles of chosen ground by '+pct(rate)+'.',
 'f3-0':'Guard allies within two tiles of chosen ground by '+pct(rate)+'.',
 'f5-0':'Guard allies within two tiles by '+pct(rate)+'.',
 'n3-0':'Inspire allies within two tiles for '+pct(rate)+' damage.',
 'f2-1':'Inspire allies around chosen ground for '+pct(rate)+' damage.',
 'n5-0':'Additional '+pct(.85*pot)+' strike; costs 2 MP each use.',
 'n9-0':'Additional '+pct(.85*pot)+' strike, including a second weakest-target ricochet if eligible.',
 'n6-0':'Restore '+pct(.30*pot)+' max HP (healing reduction still applies).',
 'f7-0':'Heal up to two nearby wounded allies for '+pct(.22*pot)+' max HP each.',
 'n8-0':'Guard one ally against its next incoming attack by '+pct(Math.min(.45,rate+.10*pot))+'.',
 'f9-0':'Guard one ally by '+pct(Math.min(.45,rate+.10*pot))+'.',
 'f8-0':'Guard self against the next incoming action by '+pct(Math.min(.55,.35*pot))+'.',
 'f4-0':'Stronger strike: up to '+pct(.35*pot)+' bonus scaled by current HP.',
 'f6-0':'Attack with '+pct(.20*pot)+' extra strike budget and native bleed.',
 'n10-0':'Grant damage and guard '+pct(.12*pot)+'–45% based on missing HP.',
 'f10-0':'Grant damage proportional to missing HP (up to 55%, before cap potency '+pct(pot)+').'
 };return values[id]||(['n2-0','f2-0','n7-0','n7-1','n7-2'].includes(id)&&pot>1?description+' +'+pct(pot-1)+' active strike budget.':description);}
function activeDescription(u){return abilityDefinitions(u).map(({label,reach,cost,description})=>label+' · '+cost+' MP'+(reach?' · range '+reach:'')+' · '+description).join('  /  ');}
function mana(u){const maxMP=3+clamp(Number(u.grade)||Number(u.fusionGrade)||1,1,3);return {mp:Number.isInteger(u.active233?.mp)?clamp(u.active233.mp,0,maxMP):maxMP,maxMP};}
function activeState(u){return u.active233||(u.active233={...mana(u),pentUsed:false});}
function activeOptions(m,u){if(!u||u.hp<=0)return [];const out=[],mp=mana(u);
 for(const def of abilityDefinitions(u)){const {id,label,targetType,reach,cost,description}=def,ready=!u.spent&&mp.mp>=cost;
 const injuredOnly=id==='f7-0'||id==='n6-adv';
 let targets=ready?(targetType==='self'?[u.tile]:targetType==='ground'?Array.from({length:N*N},(_,t)=>t).filter(t=>distance(u.tile,t)<=reach&&!m.walls?.includes(t)&&sight(m,u.tile,t)&&live(m).some(v=>v.side===u.side&&distance(v.tile,t)<=2&&(!injuredOnly||v.hp<1))):live(m).filter(v=>(targetType==='ally'?v.side===u.side:v.side!==u.side)&&distance(u.tile,v.tile)<=reach&&sight(m,u.tile,v.tile)&&(!['n6-0','w255-heal'].includes(id)||v.hp<1)&&(id!=='w255-heal'||v.id!==u.id)&&(id!=='n1-0'&&id!=='f1-0'||v.id!==u.id)).map(v=>v.tile)):[];
 if(targetType==='enemy'){const taunt=targets.filter(t=>live(m).some(v=>v.tile===t&&v.active233?.taunt));if(taunt.length)targets=taunt;}out.push({id,label,description,cost,reach,...mp,targets,targetType,ready,...(def.learned?{advanced:true}:{} )});}return out;}
function activePreview(m,u,id,tile){const opt=activeOptions(m,u).find(v=>v.id===id&&v.targets.includes(tile));if(!opt)return null;
 const target=live(m).find(v=>v.tile===tile),sim={...m,units:m.units.map(bounded)},a=sim.units.find(v=>v.id===u.id),b=sim.units.find(v=>v.id===target?.id),state=activeState(a);state.mp-=opt.cost;
 if(opt.targetType==='enemy'){
  if(['n7-0','n7-1','n7-2'].includes(id))state.spellColor=['Red','Yellow','Blue'][Number(id.at(-1))];
  const adv=id.endsWith('-adv'),ap=alternatePotency(a),bonus={'n5-adv':.35,'n9-adv':.18,'n10-adv':.50*(1-a.hp),'f2-adv':.40,'f4-adv':.25*a.hp,'f6-adv':.10,'f8-adv':.15,'f10-adv':.55*(1-a.hp)}[id]||0;
  const config=adv?{range:opt.reach,scale:1+bonus*ap,extraStrike:id==='n7-adv'?.50*ap:0,extraDrain:id==='f6-adv'?.25*ap:0,accuracy:id==='n9-adv'?10*ap:0}:{range:opt.reach,double:id==='n5-0'||id==='n9-0',doublePotency:gradePotency(a)*abilityScale257(a),scale:id==='f4-0'?1+.35*a.hp*gradePotency(a)*abilityScale257(a):id==='f6-0'?1+.20*gradePotency(a)*abilityScale257(a):id==='n2-0'||id==='f2-0'||id.startsWith('n7-')?gradePotency(a)*abilityScale257(a):1};
  const p=forecast(sim,a,b,null,config);
  if(p){p.activeId=id;p.activeLabel=opt.label;}return p;
 }
 const events=bleedBeforeAction(sim,a),affected=new Set([a.id]),notes=[],pot=id.endsWith('-adv')?alternatePotency(a):gradePotency(a)*abilityScale257(a),rate=Math.min(.45,(.22+stats(a).ability*.01)*pot);
 const add=(v,key,value)=>{const x=activeState(v);if(key==='boostMove')x[key]=Math.max(x[key]||0,value);else x[key]=Math.max(x[key]||0,value);affected.add(v.id);notes.push({buff:key,rate:value,actor:a.id,target:v.id});};
 const healOne=(v,pct)=>{const before=v.hp,h=Math.min(1-v.hp,pct*pot*(F()?.healScale(v)??1));v.hp+=h;affected.add(v.id);notes.push({heal:Math.round(h*stats(v).hp),actor:a.id,target:v.id});if(h>0)events.push({kind:'heal',actor:a.id,target:v.id,before,hp:v.hp,actorHP:a.hp,damage:0,heal:Math.round(h*stats(v).hp),missed:false,hitChance:100});};
 const area=()=>live(sim).filter(v=>v.side===a.side&&distance(v.tile,tile)<=2&&sight(sim,tile,v.tile));
 if(a.hp>0){switch(id){
 case 'n1-0':add(b,'boostMove',2);break;case 'f1-0':add(b,'boostMove',1);add(b,'guard',rate);break;
 case 'n2-1':case 'f3-0':case 'f5-0':area().forEach(v=>add(v,'guard',rate));break;
 case 'n3-0':case 'f2-1':area().forEach(v=>add(v,'inspire',rate));break;
 case 'n4-0':state.taunt=true;notes.push({buff:'taunt',actor:a.id,target:a.id});break;
 case 'n6-0':healOne(b,.30);break;case 'w255-heal':healOne(b,(.20+(variant257(a).healingPct||0))/pot);break;
 case 'n8-0':case 'f9-0':add(b,'guard',Math.min(.45,rate+.10*pot));break;
 case 'f7-0':area().filter(v=>v.hp<1).sort((x,y)=>x.hp-y.hp||x.id-y.id).slice(0,2).forEach(v=>healOne(v,.22));break;
 case 'f8-0':add(a,'guard',Math.min(.55,.35*pot));break;
 case 'n10-0':add(b,'inspire',Math.min(.45,Math.max(.12,(1-a.hp)*.45)*pot));add(b,'guard',Math.min(.45,Math.max(.12,(1-a.hp)*.45)*pot));break;
 case 'f10-0':add(b,'inspire',Math.min(.55,Math.max(.12,(1-a.hp)*.55)*pot));break;
 case 'n1-adv':add(b,'inspire',.32*pot);break;
 case 'n2-adv':area().sort((x,y)=>x.hp-y.hp||x.id-y.id).slice(0,2).forEach(v=>{healOne(v,.12);add(v,'guard',.18*pot);});break;
 case 'n3-adv':add(b,'inspire',.32*pot);add(b,'guard',.18*pot);break;
 case 'n4-adv':add(b,'guard',.35*pot);add(a,'guard',.25*pot);break;
 case 'n6-adv':area().filter(v=>v.hp<1).sort((x,y)=>x.hp-y.hp||x.id-y.id).slice(0,2).forEach(v=>healOne(v,.24));break;
 case 'n8-adv':case 'f9-adv':area().forEach(v=>add(v,'guard',.24*pot));break;
 case 'f1-adv':add(b,'guard',.36*pot);add(a,'guard',.18*pot);break;
 case 'f3-adv':healOne(b,.20);add(b,'guard',.20*pot);break;
 case 'f5-adv':add(b,'guard',.24*pot);add(b,'inspire',.22*pot);break;
 case 'f7-adv':healOne(b,.32);add(b,'guard',.18*pot);break;
 }}
 const old=new Map(m.units.map(v=>[v.id,v]));return {attacker:a.id,target:b?.id||a.id,activeId:id,activeLabel:opt.label,seq:m.seq,a:[a.id],b:[],result:[sim.units.filter(v=>affected.has(v.id)).map(v=>resultRow(v,old.get(v.id).hp)),[]],events,notes,frames:[]};
}
function validActive(u){const x=u.active233;if(x===undefined)return true;const maxMP=mana({...u,active233:null}).maxMP;return x&&x.maxMP===maxMP&&Number.isInteger(x.mp)&&x.mp>=0&&x.mp<=maxMP&&typeof x.pentUsed==='boolean'&&Object.keys(x).every(k=>['mp','maxMP','pentUsed','boostMove','guard','inspire','taunt','spellColor'].includes(k))&&(!('boostMove'in x)||[1,2].includes(x.boostMove))&&['guard','inspire'].every(k=>!(k in x)||Number.isFinite(x[k])&&x[k]>=0&&x[k]<=.55)&&(!('taunt'in x)||x.taunt===true)&&(!('spellColor'in x)||['Red','Yellow','Blue'].includes(x.spellColor));}

window.FormationsBountyClasses222=Object.freeze({profiles,profile:P,stats,growth,move,range,lanceReach255,diagonalAim258,canBasicAim255,forecast,heal,support,defend,supportLabel,supportRange:()=>2,weaponEdge,weaponMatchup,distance,sight,formation,loadoutFormation,arrangeLoadout281,defaultLoadout281,formationDetails,passiveSummary,passiveStrength,passiveValue,buffInfo,attackProfiles,delivery269,colorAttackDescription,hitChance,activeOptions,activePreview,activeDescription,mana,validActive,equippedWings,validWings,gradePotency,masteryHistory,masteryChoices,masteryPlan,validMastery,hasAlternate,alternatePotency,advancedDescription});
})();
