/* Action Clocks: standalone deterministic real-time 3v3 tactical experiment.
 * Simulation time alone drives all motion, charge, cooldowns and telegraphs.
 * No dependencies on Arena, Expeditions, Bounties, DOM or wall clock. */
(()=>{
'use strict';
const VERSION=1,DASH302_RANGE=32,DASH302_SPEED=64,BURST300_COUNT=3,BURST300_SPACING=150,BURST300_DAMAGE=Object.freeze([0,3.333,3.333,3.334]),WEDGE300_ANGLE=30,WEDGE300_COLLATERAL=.55,MELEE299_WINDUP=100,MELEE299_SPEED=45,MELEE299_WIDTH=1.25,STUN294_MS=1500,CHARGE294_SPEED=42,CHARGE294_DELAY=1200,KNOCKBACK294=7,DUMMY_X=60,DUMMY_RESET_MS=2000,STEP=50,MIN=3,MAX=97,RADIUS=2.5,SEP=2*RADIUS,CHARGE_RATE=9,MOVE_RATE=.6,CPU_INTERVAL=500,EVENT_LIMIT=48;
const copy=x=>JSON.parse(JSON.stringify(x)),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),r3=x=>Math.round(x*1000)/1000,finite=x=>Number.isFinite(x),int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const row=(name,hp,speed,basic,attack,defend)=>Object.freeze({name,hp,speed,basic:Object.freeze(basic),attack:Object.freeze(attack),defend:Object.freeze(defend)});
const parrySkill=Object.freeze({label:'Parry',range:0,cost:16,duration:800,cooldown:2500,target:'self',conditional:'basic impact'});
const profiles=Object.freeze({
 1:row('Circle',80,14,{label:'Quick hit',range:10,damage:10,cadence:2200,delay:600,radius:4},{label:'Quick Slash',range:11,damage:27,cost:22,cooldown:3000,delay:600,radius:11,kind:'circle',target:'self',firstBonus:.20},parrySkill),
 2:row('Moon',90,10,{label:'Moon bolt',range:29,damage:8,cadence:3000,delay:1500,radius:4},{label:'Moonshot',range:34,damage:18,cost:24,cooldown:3800,delay:2000,radius:8,kind:'circle'},{label:'Moon Ward',range:26,cost:26,cooldown:9000,duration:4000,rate:.30,target:'area'}),
 3:row('Triangle',100,12,{label:'Jab',range:12,damage:11,cadence:2800,delay:900,radius:4},{label:'Piercing Strike',range:22,damage:24,cost:24,cooldown:3500,delay:1500,width:4,kind:'line'},{label:'Rally Shield',range:24,cost:22,cooldown:8000,duration:6000,shield:18,target:'ally'})
});
const extras310=Object.freeze({4:row('Square',125,7,{label:'Heavy hit',range:11,damage:9,cadence:3000,delay:650,radius:4},{label:'Gravity Pull',range:21,radius:21,damage:10,cost:0,cooldown:9000,delay:350,kind:'circle',target:'self',pull310:14},{label:'Steel',range:0,cost:0,cooldown:14000,duration:3000,rate:.75,target:'self'}),5:row('Ring',95,8.5,{label:'Ring hit',range:12,damage:9,cadence:2600,delay:650,radius:4},{label:'Shockwave',range:13,radius:13,damage:17,cost:0,cooldown:7000,delay:700,kind:'circle',target:'self',push310:7},{label:'Rolling Rush',range:130,speed:30,damage:16,cost:0,cooldown:9000,target:'direction',roll310:true})});
const ring311=row('Ring',100,extras310[5].speed,extras310[5].basic,extras310[5].attack,extras310[5].defend);
const pentagon311=row('Pentagon',70,9,{label:'Momentum bolt',range:18,damage:8,cadence:1500,delay:100,kind:'projectile',speed:45,width:1.25,melee299:true},{label:'Momentum Surge',range:0,cost:0,cooldown:10000,duration:4000,target:'self',surge311:true},{label:'Quickstep',range:12,cost:0,cooldown:6000,speed:60,target:'direction',dash302:true});
const ninja312=row('Ninja Star',68,9.5,{label:'Shuriken bolt',range:29,damage:7,cadence:1800,delay:100,kind:'projectile',speed:45,width:1.25,melee299:true},{label:'Shuriken',range:48,damage:20,cost:0,cooldown:10000,delay:600,kind:'line',width:1.25,speed:50,target:'direction',skillshot312:true},{label:'Ricochet',range:0,cost:0,cooldown:10000,duration:5000,target:'self',ricochet312:true});
const lightning313=row('Lightning Bolt',78,8.5,{label:'Lightning bolt',range:26,damage:7,cadence:1900,delay:100,kind:'projectile',speed:45,width:1.25,melee299:true},{label:'Storm',range:32,cost:0,cooldown:16000,duration:4000,speed:8,radius:12,pullSpeed:5,kind:'line',target:'direction',storm313:true},{label:'Chain Lightning',range:0,cost:0,cooldown:10000,target:'self',chain313:true});
const hex314=row('Hexagon',85,8,{label:'Siphon bolt',range:23,damage:7,cadence:2100,delay:100,kind:'projectile',speed:45,width:1.25,melee299:true},{label:'Death Coil',range:24,damage:16,cost:0,cooldown:9000,speed:22,target:'enemy',coil314:true},{label:'Siphon Pact',range:24,cost:0,cooldown:12000,duration:5000,target:'self',siphon314:true});
const hept315=row('Heptagon',88,8,{label:'Blood bolt',range:24,damage:7,cadence:2100,delay:100,kind:'projectile',speed:45,width:1.25,melee299:true},{label:'Blood Tether',range:24,cost:0,cooldown:10000,duration:2500,tickMs:500,target:'unit',tether315:true},{label:'Blood Bloom',range:15,radius:15,damage:10,heal:12,rootMs:1500,cost:0,cooldown:14000,delay:1000,kind:'circle',target:'self',bloom315:true});
const assassin316=row('Three-point Star',74,10.5,{label:'Bleed dart',range:13,damage:8,cadence:1800,delay:100,kind:'projectile',speed:45,width:1.25,melee299:true},{label:'Blink',range:20,cost:0,cooldown:8000,target:'unit',blink316:true},{label:'Ghost Step',range:0,cost:0,cooldown:12000,duration:3000,target:'self',ghost316:true});
const oct317=row('Octagon',124,6.75,{label:'Heavy jab',range:11,damage:9,cadence:2700,delay:100,kind:'projectile',speed:45,width:1.25,melee299:true},{label:'Overthrow',range:13,damage:10,cost:0,cooldown:10000,target:'enemy',stunMs:1500,overthrow317:true},{label:'Bulwark',range:16,cost:0,cooldown:12000,shield:15,duration:3000,target:'self',bulwark317:true});
const unitId316=(side,shape)=>shape>=11?shape+20+side*10:side*10+shape;
const basicRange=(s,u)=>skills(u.shape,s).basic.range+(s.rules313&&u.shape===8&&u.rangeUntil313>s.time?(u.rangeStacks313||0)*1.5:0);
const unitSpeed=(s,u)=>skills(u.shape,s).speed*(s.rules311?(u.circleHasteUntil311>s.time?1.15:1)*(1+(u.momentumUntil311>s.time?(u.momentum311||0)*.01:0)):1);
const basicCadence=(s,u)=>Math.round(skills(u.shape,s).basic.cadence/(s.rules311&&u.surgeUntil311>s.time?1.5:1));
const captureConfig310=Object.freeze({x:50,y:50,radius:14,targetMs:20000});
const validRoster310=(a,max=5)=>Array.isArray(a)&&a.length>=1&&a.length<=3&&a.every(x=>int(x,1,max))&&new Set(a).size===a.length;
const cpuDifficulties=Object.freeze({beginner:Object.freeze({label:'Beginner',decisionMs:2000,noticeMinMs:1000,noticeMaxMs:2000,dodgeChance:.30,leadChance:0}),hard:Object.freeze({label:'Hard',decisionMs:CPU_INTERVAL,noticeMinMs:0,noticeMaxMs:0,dodgeChance:1,leadChance:1})});
const difficulty=s=>s?.difficulty==='beginner'?'beginner':'hard';
const beginner=s=>difficulty(s)==='beginner';
function roll(s,n){let x=(s.seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296;}
const decisionRoll=(s,side,salt)=>roll(s,Math.imul(Math.floor(s.time/cpuDifficulties.beginner.decisionMs),131)+side*10007+salt);
const config=Object.freeze({triangleStunMs:0,practice:{dummyX:DUMMY_X,resetMs:DUMMY_RESET_MS},cpuDifficulties,parry:parrySkill,version:VERSION,stepMs:STEP,boardSize:100,boardMin:MIN,boardMax:MAX,unitRadius:RADIUS,chargeMax:100,chargePerSecond:CHARGE_RATE,moveChargePerUnit:MOVE_RATE,cpuDecisionMs:CPU_INTERVAL,profiles});
const newRules=s=>s?.rules292===true,teamFight305=s=>s?.teamFight305===true,drainRules=s=>s?.drain295===true&&!teamFight305(s),r6=x=>Math.round(x*1000000)/1000000;
const profiles292=Object.freeze(Object.fromEntries(Object.entries(profiles).map(([shape,p])=>[shape,row(p.name,p.hp,p.speed/2,p.basic,{...p.attack,cost:Math.ceil(p.attack.cost*1.5)},{...p.defend,cost:Math.ceil(p.defend.cost*1.5)})])));
const triangle294=row(profiles292[3].name,profiles292[3].hp,profiles292[3].speed,profiles292[3].basic,{...profiles292[3].attack,label:'Piercing Charge',delay:CHARGE294_DELAY,charge294:true,chargeSpeed:CHARGE294_SPEED,knockback:KNOCKBACK294,stunMs:STUN294_MS},profiles292[3].defend);
const profiles294=Object.freeze({...profiles292,3:triangle294});
const moon295=row(profiles292[2].name,profiles292[2].hp,profiles292[2].speed,profiles292[2].basic,profiles292[2].attack,{label:'Lunar Mend',range:26,cost:39,cooldown:9000,heal:24,target:'ally'});
const profiles295=Object.freeze({...profiles292,2:moon295}),profiles295Charge=Object.freeze({...profiles294,2:moon295});
const doubleSpecials=p=>Object.freeze(Object.fromEntries(Object.entries(p).map(([shape,q])=>[shape,row(q.name,q.hp,q.speed,q.basic,{...q.attack,cooldown:q.attack.cooldown*2},{...q.defend,cooldown:q.defend.cooldown*2})])));
const doubled295=new Map([profiles292,profiles294,profiles295,profiles295Charge].map(p=>[p,doubleSpecials(p)]));
const effectiveProfiles=s=>{const p=s?.heal295===true?(s.stun294===true?profiles295Charge:profiles295):s?.stun294===true?profiles294:newRules(s)?profiles292:profiles;return s?.cooldown295===true?doubled295.get(p)||p:p;};
const meleeProfile299=p=>Object.freeze(Object.fromEntries(Object.entries(p).map(([shape,q])=>[shape,Number(shape)===2?q:row(q.name,q.hp,q.speed,{...q.basic,delay:MELEE299_WINDUP,kind:'projectile',speed:MELEE299_SPEED,width:MELEE299_WIDTH,radius:MELEE299_WIDTH,melee299:true},q.attack,q.defend)])));
const meleeProfiles299=new Map([profiles,profiles292,profiles294,profiles295,profiles295Charge,...doubled295.values()].map(p=>[p,meleeProfile299(p)]));
const basicProfile300=p=>Object.freeze({...p,1:row(p[1].name,p[1].hp,p[1].speed,{...p[1].basic,burst300:true,shots:BURST300_COUNT,shotSpacing:BURST300_SPACING,shotDamage:BURST300_DAMAGE.slice(1)},p[1].attack,p[1].defend),3:row(p[3].name,p[3].hp,p[3].speed,{label:p[3].basic.label,range:p[3].basic.range,damage:p[3].basic.damage,cadence:p[3].basic.cadence,delay:MELEE299_WINDUP,kind:'wedge',halfAngle:WEDGE300_ANGLE,collateral:WEDGE300_COLLATERAL,wedge300:true},p[3].attack,p[3].defend)});
const basicProfiles300=new Map([...meleeProfiles299].map(([base,p])=>[base,basicProfile300(p)]));
const displayProfilesBase=s=>s?.basic300===true?basicProfiles300.get(effectiveProfiles(s)):s?.melee299===true?meleeProfiles299.get(effectiveProfiles(s)):effectiveProfiles(s);
const dashSkill302=Object.freeze({label:'Dash',range:DASH302_RANGE,cost:24,cooldown:5000,speed:DASH302_SPEED,target:'direction',dash302:true});
const dashProfiles302=new Map([...new Set([profiles,profiles292,profiles294,profiles295,profiles295Charge,...doubled295.values(),...meleeProfiles299.values(),...basicProfiles300.values()])].map(p=>[p,Object.freeze(Object.fromEntries(Object.entries(p).map(([shape,q])=>[shape,row(q.name,q.hp,q.speed*1.5,q.basic,q.attack,Number(shape)===1?dashSkill302:q.defend)])))]));
const displayProfilesPrior303=s=>s?.dash302===true?dashProfiles302.get(displayProfilesBase(s)):displayProfilesBase(s);
const energyProfiles303=new WeakMap(),teamProfiles305=new WeakMap(),teamProfiles306=new WeakMap();
const teamCooldowns305=Object.freeze({1:[6000,5000],2:[7600,18000],3:[7000,16000]});
function displayProfiles(s){const p=displayProfilesPrior303(s);if(teamFight305(s)){let q=teamProfiles305.get(p);if(!q){q=Object.freeze(Object.fromEntries(Object.entries(p).map(([shape,v])=>[shape,row(v.name,v.hp,v.speed,v.basic,{...v.attack,cost:0,cooldown:teamCooldowns305[shape][0]},{...v.defend,cost:0,cooldown:teamCooldowns305[shape][1]})])));teamProfiles305.set(p,q);}if(s.rules306===true){let r=teamProfiles306.get(q);if(!r){const c=q[1],m=q[2];r=Object.freeze({...q,1:row(c.name,c.hp,c.speed,{...c.basic,range:14},c.attack,c.defend),2:row(m.name,m.hp,m.speed,m.basic,m.attack,{...m.defend,excludeSelf:true})});teamProfiles306.set(q,r);}return r;}return q;}if(s?.energyOnly303!==true)return p;let q=energyProfiles303.get(p);if(!q){q=Object.freeze(Object.fromEntries(Object.entries(p).map(([shape,v])=>[shape,row(v.name,v.hp,v.speed,v.basic,{...v.attack,cooldown:0},{...v.defend,cooldown:0})])));energyProfiles303.set(p,q);}return q;}
const skills=(shape,s)=>(s?.rules317&&shape===12?oct317:null)||(s?.rules316&&shape===11?assassin316:null)||(s?.rules315&&shape===10?hept315:null)||(s?.rules314&&shape===9?hex314:null)||(s?.rules313&&shape===8?lightning313:null)||(s?.rules312&&shape===7?ninja312:null)||(s?.rules311?(shape===6?pentagon311:shape===5?ring311:null):null)||(s?.rules310&&extras310[shape])||displayProfiles(s)[shape]||null,moveRate=s=>teamFight305(s)?0:newRules(s)?.9:MOVE_RATE;
const effectiveConfig=s=>newRules(s)?{...config,triangleStunMs:s?.stun294?STUN294_MS:0,profiles:s?.rules310?{...displayProfiles(s),...extras310,...(s.rules311?{5:ring311,6:pentagon311}:{}),...(s.rules312?{7:ninja312}:{}),...(s.rules313?{8:lightning313}:{}),...(s.rules314?{9:hex314}:{}),...(s.rules315?{10:hept315}:{}),...(s.rules316?{11:assassin316}:{}),...(s.rules317?{12:oct317}:{})}:displayProfiles(s),...(s?.rules310?{capture310:captureConfig310}:{}),parry:s?.dash302?null:displayProfiles(s)[1].defend,...(s?.dash302?{dash:displayProfiles(s)[1].defend}:{}),moveChargePerUnit:moveRate(s),...(teamFight305(s)?{teamFight305:true,chargePerSecond:0,gradualMovement:false}:drainRules(s)?{gradualMovement:true,chargePerSecond:s.energyOnly303?9:6}: {})}:config;
const find=(s,id)=>s.units.find(x=>x.id===id),living=(s,side)=>s.units.filter(u=>u.hp>0&&(side===undefined||u.side===side));
const point=(x,y)=>({x:r3(Number(x)),y:r3(Number(y))}),inBoard=p=>finite(p.x)&&finite(p.y)&&p.x>=MIN&&p.x<=MAX&&p.y>=MIN&&p.y<=MAX,validAim=p=>finite(p.x)&&finite(p.y)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=100;
function makeUnit(side,shape,rules311=false){const p=rules311&&shape===5?ring311:profiles[shape]||extras310[shape]||(shape===6?pentagon311:shape===7?ninja312:shape===8?lightning313:shape===9?hex314:shape===10?hept315:shape===11?assassin316:shape===12?oct317:null);return {id:unitId316(side,shape),side,shape,color:side?'Red':'Blue',x:side?85:15,y:[0,27,50,73][shape],hp:p.hp,maxHP:p.hp,moving:null,cooldowns:{basic:0,attack:0,defend:0},firstSpecialUsed:false,guard:null,shield:null,parry:null};}
const validPair301=p=>Array.isArray(p)&&p.length===2&&p.every(x=>[1,2,3].includes(x))&&p[0]!==p[1];
function create(seed=1,opts={}){
 if(opts.rules317===true){if(opts.teamFight305!==true)return null;opts={...opts,rules316:true};}else if(opts.rules317!==undefined)return null;
 if(opts.rules316===true){if(opts.teamFight305!==true)return null;opts={...opts,rules315:true};}else if(opts.rules316!==undefined)return null;
 if(opts.rules315===true){if(opts.teamFight305!==true)return null;opts={...opts,rules314:true};}else if(opts.rules315!==undefined)return null;
 if(opts.rules314===true){if(opts.teamFight305!==true)return null;opts={...opts,rules313:true};}else if(opts.rules314!==undefined)return null;
 if(opts.rules313===true){if(opts.teamFight305!==true)return null;opts={...opts,rules312:true};}else if(opts.rules313!==undefined)return null;
 if(opts.rules312===true){if(opts.teamFight305!==true)return null;opts={...opts,rules311:true};}else if(opts.rules312!==undefined)return null;
 if(opts.rules311===true){if(opts.teamFight305!==true)return null;opts={...opts,rules310:true};}else if(opts.rules311!==undefined)return null;
 if(opts.rules310===true){if(opts.teamFight305!==true||opts.duelPair301!==undefined||opts.duelShape294!==undefined||opts.teamRoster310!==undefined&&!validRoster310(opts.teamRoster310,opts.rules317?12:opts.rules316?11:opts.rules315?10:opts.rules314?9:opts.rules313?8:opts.rules312?7:opts.rules311?6:5)||opts.objective310!==undefined&&!['capture','elimination'].includes(opts.objective310)||opts.practice293&&opts.objective310==='capture')return null;opts={...opts,rules306:true,rules308:true};}
 else if(opts.rules310!==undefined||opts.teamRoster310!==undefined||opts.objective310!==undefined)return null;
 if(opts.teamFight305===true){
  if(opts.energyOnly303===true||['rules292','stun294','drain295','heal295','cooldown295','melee299','basic300','dash302'].some(k=>opts[k]!==undefined&&opts[k]!==true))return null;
  opts={...opts,rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,melee299:true,basic300:true,dash302:true};if(opts.energyOnly303===false)delete opts.energyOnly303;
 }
 if(!int(seed,0,0xffffffff)||opts.difficulty!==undefined&&!['beginner','hard'].includes(opts.difficulty)||opts.rules292!==undefined&&opts.rules292!==true||opts.practice293!==undefined&&opts.practice293!==true||opts.duelShape294!==undefined&&(![1,2,3].includes(opts.duelShape294)||opts.practice293===true)||opts.stun294!==undefined&&opts.stun294!==true||opts.drain295!==undefined&&opts.drain295!==true||opts.heal295!==undefined&&opts.heal295!==true||opts.cooldown295!==undefined&&opts.cooldown295!==true||opts.melee299!==undefined&&opts.melee299!==true||opts.basic300!==undefined&&opts.basic300!==true||opts.duelPair301!==undefined&&(!validPair301(opts.duelPair301)||opts.duelShape294!==undefined||opts.practice293===true)||opts.dash302!==undefined&&opts.dash302!==true||opts.energyOnly303!==undefined&&opts.energyOnly303!==true||opts.teamFight305!==undefined&&opts.teamFight305!==true||opts.rules308!==undefined&&(opts.rules308!==true||opts.teamFight305!==true)||opts.rules306!==undefined&&(opts.rules306!==true||opts.teamFight305!==true)||opts.speed305!==undefined&&(opts.teamFight305!==true||!int(opts.speed305,50,200)||opts.speed305%5!==0))return null;const roster=opts.rules310?(opts.teamRoster310||[1,2,3]).slice().sort((a,b)=>a-b):null,objective=opts.objective310||'elimination';const pair=opts.duelPair301===undefined?null:opts.duelPair301.slice().sort((a,b)=>a-b),duel=opts.duelShape294,practice=opts.practice293===true,cpuSides=practice?[]:opts.cpuSides===undefined?[1]:opts.cpuSides;if(!Array.isArray(cpuSides)||cpuSides.some(x=>x!==0&&x!==1)||new Set(cpuSides).size!==cpuSides.length)return null;
 return {version:VERSION,seed,time:0,carry:0,charges:[100,100],cpuSides:cpuSides.slice().sort(),nextCPU:[opts.difficulty==='beginner'?cpuDifficulties.beginner.decisionMs:CPU_INTERVAL,opts.difficulty==='beginner'?cpuDifficulties.beginner.decisionMs:CPU_INTERVAL],...(opts.difficulty!==undefined?{difficulty:opts.difficulty}:{}),...(opts.rules292===true||practice||duel||pair||opts.stun294===true||opts.drain295===true||opts.heal295===true||opts.cooldown295===true||opts.melee299===true||opts.basic300===true||opts.dash302===true||opts.energyOnly303===true?{rules292:true}:{}),...(opts.drain295===true?{drain295:true}:{}),...(opts.stun294===true?{stun294:true}:{}),...(opts.heal295===true?{heal295:true}:{}),...(opts.cooldown295===true?{cooldown295:true}:{}),...(opts.melee299===true||opts.basic300===true?{melee299:true}:{}),...(opts.basic300===true?{basic300:true}:{}),...(opts.dash302===true?{dash302:true}:{}),...(opts.energyOnly303===true?{energyOnly303:true}:{}),...(opts.teamFight305===true?{teamFight305:true,speed305:opts.speed305??(opts.rules306===true?75:100),groupMoves305:[null,null],...(opts.rules306===true?{rules306:true}:{}),...(opts.rules308===true?{rules308:true}:{})}:{}),...(roster?{rules310:true,...(opts.rules311?{rules311:true}:{}),...(opts.rules312?{rules312:true}:{}),...(opts.rules313?{rules313:true,storms313:[]}:{}),...(opts.rules314?{rules314:true,coils314:[]}:{}),...(opts.rules315?{rules315:true}:{}),...(opts.rules316?{rules316:true}:{}),...(opts.rules317?{rules317:true}:{}),teamRoster310:roster,objective310:objective,...(objective==='capture'?{capture310:{...captureConfig310,heldMs:[0,0],owner:null}}:{})}:{}),...(practice?{practice293:true}:{}),...(duel?{duelShape294:duel}:{}),...(pair?{duelPair301:pair.slice()}:{}),units:[0,1].flatMap(side=>(roster||(duel?[duel]:pair||[1,2,3])).map((shape,i)=>{const u=makeUnit(side,shape,opts.rules311===true);if(roster)u.y=roster.length===1?50:roster.length===2?(i===0?36:64):[27,50,73][i];else if(duel)u.y=50;else if(pair)u.y=i===0?36:64;if(practice&&side===1){u.x=DUMMY_X;u.dummy293=true;}return u;})),pendingAttacks:[],...(opts.melee299===true||opts.basic300===true?{projectiles299:[]} :{}),events:[],seq:0,attackSeq:0,winner:null};
}
function segmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy,t=d?clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/d,0,1):0;return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);}
function attackContains(a,p){
 if(a.kind==='wedge'){const dx=a.x-a.originX,dy=a.y-a.originY,px=p.x-a.originX,py=p.y-a.originY,d=Math.hypot(px,py),aim=Math.hypot(dx,dy);return aim>0&&d<=a.range+1e-7&&(d===0||(dx*px+dy*py)/aim>=d*Math.cos(a.halfAngle*Math.PI/180)-1e-7);}
 return a.kind==='line'?segmentDistance(p,{x:a.originX,y:a.originY},{x:a.x,y:a.y})<=a.width+1e-7:Math.hypot(p.x-a.x,p.y-a.y)<=a.radius+1e-7;}
// Quantized movement never spends more than available charge. Reducing the
// final rounded displacement by a millipoint avoids overdraft at low energy.
function affordablePoint(u,destination,limit){const d=dist(u,destination);if(d<1e-9||limit<=0)return point(u.x,u.y);let step=Math.min(d,limit);for(let i=0;i<4;i++){const next=point(u.x+(destination.x-u.x)*step/d,u.y+(destination.y-u.y)*step/d);if(dist(u,next)<=limit+1e-10)return next;step=Math.max(0,step-.001);}return point(u.x,u.y);}
function predictedPosition(u,ms,s){
 if(u.dash302&&ms>0){const d=dist(u,u.dash302);if(d<.001)return point(u.dash302.x,u.dash302.y);const k=Math.min(1,u.dash302.speed*ms/1000/d);return point(u.x+(u.dash302.x-u.x)*k,u.y+(u.dash302.y-u.y)*k);}
 if(!u.moving||ms<=0)return point(u.x,u.y);const d=dist(u,u.moving);if(d<1e-6)return point(u.moving.x,u.moving.y);if(drainRules(s))return affordablePoint(u,u.moving,Math.min(skills(u.shape,s).speed*ms/1000,s.charges[u.side]/moveRate(s)));const v=Math.min(1,(groupFor305(s,u)?.speed||unitSpeed(s,u))*ms/1000/d);return point(u.x+(u.moving.x-u.x)*v,u.y+(u.moving.y-u.y)*v);}
function validBurst300(a,s){return a.shape===1&&a.basic===true&&a.melee299===true&&s.basic300===true&&int(a.burst300,1,BURST300_COUNT)&&a.burstCount300===BURST300_COUNT&&a.damage===BURST300_DAMAGE[a.burst300];}
function validWedge300(a,s){return s.basic300===true&&a.shape===3&&a.basic===true&&a.kind==='wedge'&&a.wedge300===true&&a.range===profiles[3].basic.range&&a.halfAngle===WEDGE300_ANGLE&&a.damage===profiles[3].basic.damage&&find(s,a.target300)?.side===1-a.side&&a.impactAt-s.time<=MELEE299_WINDUP;}
function validAttack(a,s){return a&&(!Object.hasOwn(a,'bloom315')||s.rules315&&a.bloom315===true&&a.shape===10&&!a.basic&&a.kind==='circle'&&a.radius===15&&a.damage===10)&&(!Object.hasOwn(a,'skillshot312')||validSkillshot312(a,s))&&(!Object.hasOwn(a,'burst300')||validBurst300(a,s))&&(!Object.hasOwn(a,'burstCount300')||validBurst300(a,s))&&(!Object.hasOwn(a,'wedge300')||validWedge300(a,s))&&(!Object.hasOwn(a,'melee299')||a.melee299===true&&s.melee299===true&&a.basic===true&&([1,3].includes(a.shape)||s.rules311&&a.shape===6||s.rules312&&a.shape===7||s.rules313&&a.shape===8||s.rules314&&a.shape===9||s.rules315&&a.shape===10||s.rules316&&a.shape===11||s.rules317&&a.shape===12)&&a.kind==='line'&&a.width===MELEE299_WIDTH&&find(s,a.target299)?.side===1-a.side&&a.impactAt-s.time<=(a.burst300?MELEE299_WINDUP+(a.burst300-1)*BURST300_SPACING:MELEE299_WINDUP))&&(!s.melee299||!a.basic||a.shape===2||s.rules310&&a.shape>=4||a.melee299===true||validWedge300(a,s))&&(!s.basic300||!a.basic||a.shape===2||s.rules310&&a.shape>=4||a.shape===1&&validBurst300(a,s)||validWedge300(a,s))&&(!Object.hasOwn(a,'charge294')||a.charge294===true&&s.stun294===true&&a.shape===3&&!a.basic&&a.kind==='line'&&inBoard(a))&&(!s.stun294||a.shape!==3||a.basic||a.charge294===true)&&int(a.id,1,s.attackSeq)&&int(a.actor,1,s.rules317?42:s.rules316?41:s.rules315?20:s.rules314?19:s.rules313?18:s.rules312?17:s.rules311?16:s.rules310?15:13)&&find(s,a.actor)?.side===a.side&&find(s,a.actor)?.shape===a.shape&&[0,1].includes(a.side)&&typeof a.basic==='boolean'&&['circle','line','wedge'].includes(a.kind)&&inBoard({x:a.originX,y:a.originY})&&validAim(a)&&int(a.impactAt,s.time+1,s.time+5000)&&finite(a.damage)&&a.damage>0&&a.damage<=40&&(a.kind==='wedge'?validWedge300(a,s):a.kind==='line'?finite(a.width)&&a.width>0&&a.width<=10:finite(a.radius)&&a.radius>0&&a.radius<=(s.rules310?21:12));}
function validSkillshot312(a,s,active=false){if(!s.rules312||a.shape!==7||a.basic!==false||a.kind!=='line'||a.skillshot312!==true||a.width!==1.25||a.damage!==20||find(s,a.actor)?.shape!==7||find(s,a.actor)?.side!==a.side||!inBoard({x:a.originX,y:a.originY})||!inBoard(a)||dist({x:a.originX,y:a.originY},a)>48.002)return false;if(!active)return true;const actual=projectilePoint299(a,s.time);return Array.isArray(a.hitIds312)&&new Set(a.hitIds312).size===a.hitIds312.length&&a.hitIds312.every(id=>find(s,id)?.side===1-a.side)&&a.range===48&&a.speed===50&&a.distance299>0&&Math.abs(a.distance299-dist({x:a.originX,y:a.originY},a))<.003&&int(a.launchAt,0,s.time)&&int(a.impactAt,s.time+1,s.time+1000)&&inBoard({x:a.px,y:a.py})&&Math.abs(actual.x-a.px)<.003&&Math.abs(actual.y-a.py)<.003;}
function validProjectile299(a,s){
 if(a?.skillshot312)return validSkillshot312(a,s,true)&&int(a.id,1,s.attackSeq);
 if(!a||a.melee299!==true||a.basic!==true||a.kind!=='line'||!([1,3].includes(a.shape)||s.rules311&&a.shape===6||s.rules312&&a.shape===7||s.rules313&&a.shape===8||s.rules314&&a.shape===9||s.rules315&&a.shape===10||s.rules316&&a.shape===11||s.rules317&&a.shape===12)||s.basic300&&a.shape!==1&&!(s.rules311&&a.shape===6||s.rules312&&a.shape===7||s.rules313&&a.shape===8||s.rules314&&a.shape===9||s.rules315&&a.shape===10||s.rules316&&a.shape===11||s.rules317&&a.shape===12)||find(s,a.actor)?.shape!==a.shape||find(s,a.actor)?.side!==a.side||find(s,a.target299)?.side!==1-a.side||!int(a.id,1,s.attackSeq)||a.width!==MELEE299_WIDTH||a.speed!==MELEE299_SPEED||(s.rules313&&a.shape===8?(!finite(a.range)||a.range<26||a.range>35||(a.range-26)%1.5!==0||a.range!==a.range313):a.range!==skills(a.shape,s).basic.range)||(s.basic300&&a.shape===1?!validBurst300(a,s):Object.hasOwn(a,'burst300')||Object.hasOwn(a,'burstCount300')||a.damage!==skills(a.shape,s).basic.damage)||!inBoard({x:a.originX,y:a.originY})||!inBoard(a)||!inBoard({x:a.px,y:a.py})||!int(a.launchAt,0,s.time)||!int(a.impactAt,s.time+1,s.time+1000)||!finite(a.distance299)||a.distance299<=0||a.distance299>a.range+1e-3)return false;
 const origin={x:a.originX,y:a.originY},len=dist(origin,a),actual=projectilePoint299(a,s.time);return Math.abs(a.distance299-len)<.003&&Math.abs(actual.x-a.px)<.003&&Math.abs(actual.y-a.py)<.003;
}
function validPassive311(u,s){if(u.ghostUntil316!==undefined&&(!s.rules316||u.shape!==11||u.hp<=0||u.dummy293||!int(u.ghostUntil316,s.time+1,s.time+3000)))return false;if(u.bleeds316!==undefined&&(!s.rules316||u.hp<=0||!Array.isArray(u.bleeds316)||!u.bleeds316.length||u.bleeds316.length>5||u.bleeds316.some(b=>!b||find(s,b.owner)?.shape!==11||find(s,b.owner)?.side!==1-u.side||find(s,b.owner)?.hp<=0||!int(b.nextTick,s.time+1,s.time+1000)||!int(b.ticks,1,3))))return false;if(u.bloodMark315!==undefined&&(!s.rules315||u.hp<=0||!int(u.bloodMark315.until,s.time+1,s.time+6000)||find(s,u.bloodMark315.owner)?.shape!==10||find(s,u.bloodMark315.owner)?.side!==1-u.side||find(s,u.bloodMark315.owner)?.hp<=0))return false;if(u.rootUntil315!==undefined&&(!s.rules315||u.hp<=0||u.moving||u.charge294||u.roll310||u.dash302||!int(u.rootUntil315,s.time+1,s.time+1500)))return false;if(u.tether315!==undefined){const t=u.tether315;if(!s.rules315||u.shape!==10||u.hp<=0||u.dummy293||u.moving||u.stunUntil294||!t||!find(s,t.target)||t.target===u.id||find(s,t.target).hp<=0||!int(t.startedAt,0,s.time)||t.until!==t.startedAt+2500||!int(t.nextTick,s.time+1,t.until)||(t.nextTick-t.startedAt)%500||dist(u,find(s,t.target))>24.002)return false;}if(u.siphonUntil314!==undefined&&(!s.rules314||u.shape===9||u.hp<=0||u.dummy293||!int(u.siphonUntil314,s.time+1,s.time+5000)))return false;if(u.chainReady313!==undefined&&(!s.rules313||u.shape!==8||u.hp<=0||u.dummy293||u.chainReady313!==true))return false;if(u.rangeStacks313!==undefined||u.rangeUntil313!==undefined){if(!s.rules313||u.shape!==8||u.hp<=0||u.dummy293||!int(u.rangeStacks313,1,6)||!int(u.rangeUntil313,s.time+1,s.time+4000))return false;}if(u.mark312!==undefined&&(!s.rules312||u.hp<=0||!int(u.mark312.until,s.time+1,s.time+6000)||find(s,u.mark312.owner)?.shape!==7||find(s,u.mark312.owner)?.side!==1-u.side||find(s,u.mark312.owner)?.hp<=0))return false;if(u.ricochetUntil312!==undefined&&(!s.rules312||u.shape!==7||u.hp<=0||u.dummy293||!int(u.ricochetUntil312,s.time+1,s.time+5000)))return false;const keys=['circleHasteUntil311','burstTracker311','momentum311','momentumUntil311','surgeUntil311'];if(!s.rules311)return keys.every(k=>!Object.hasOwn(u,k));if(keys.some(k=>Object.hasOwn(u,k))&&(u.hp<=0||u.dummy293))return false;if(u.circleHasteUntil311!==undefined&&(u.shape!==1||!int(u.circleHasteUntil311,s.time+1,s.time+2500)))return false;if(u.burstTracker311!==undefined&&(u.shape!==1||!int(u.burstTracker311.id,0,s.attackSeq)||!int(u.burstTracker311.mask,1,7)))return false;if(u.momentum311!==undefined||u.momentumUntil311!==undefined){if(u.shape!==6||!int(u.momentum311,1,10)||!int(u.momentumUntil311,s.time+1,s.time+2500))return false;}return u.surgeUntil311===undefined||u.shape===6&&int(u.surgeUntil311,s.time+1,s.time+4000);}
function validRoll310(u,s){if(!Object.hasOwn(u,'roll310'))return true;const a=u.roll310;return s.rules310&&u.shape===5&&u.hp>0&&!u.dummy293&&!u.moving&&!u.dash302&&!u.charge294&&!u.stunUntil294&&a&&finite(a.dx)&&finite(a.dy)&&Math.abs(Math.hypot(a.dx,a.dy)-1)<.002&&int(a.bounces,0,1)&&int(a.startedAt,0,s.time)&&int(a.attackId,1,s.attackSeq)&&Array.isArray(a.hitIds)&&new Set(a.hitIds).size===a.hitIds.length&&a.hitIds.every(id=>find(s,id)?.side===1-u.side);}
function validDash302(u,s){
 if(!Object.hasOwn(u,'dash302'))return true;
 const a=u.dash302;if(s.dash302!==true||u.shape!==1&&!(s.rules311&&u.shape===6)||u.hp<=0||u.dummy293||u.moving!==null||u.charge294||u.stunUntil294!==undefined||!a||a.range!==skills(u.shape,s).defend.range||a.speed!==skills(u.shape,s).defend.speed||!int(a.startedAt,0,s.time)||s.time-a.startedAt>1000||!inBoard({x:a.originX,y:a.originY})||!inBoard(a))return false;
 const origin={x:a.originX,y:a.originY},d=dist(origin,a);return d>.001&&d<=a.range+.002&&segmentDistance(u,origin,a)<.03;
}
function validCharge294(u,s){
 if(!Object.hasOwn(u,'charge294'))return true;
 const a=u.charge294;return s.stun294===true&&u.shape===3&&u.hp>0&&u.moving===null&&u.stunUntil294===undefined&&a&&a.charge294===true&&a.actor===u.id&&a.side===u.side&&a.shape===3&&a.basic===false&&a.kind==='line'&&int(a.id,1,s.attackSeq)&&int(a.impactAt,0,s.time)&&inBoard({x:a.originX,y:a.originY})&&inBoard(a)&&finite(a.width)&&a.width===profiles[3].attack.width&&a.damage===profiles[3].attack.damage&&Array.isArray(a.hitIds)&&a.hitIds.length<=s.units.length&&new Set(a.hitIds).size===a.hitIds.length&&a.hitIds.every(id=>find(s,id)?.side!==u.side&&!!find(s,id))&&segmentDistance(u,{x:a.originX,y:a.originY},a)<.03;
}
const charging294=(s,u)=>!!u.charge294||s.pendingAttacks.some(a=>a.charge294&&a.actor===u.id);
function validGroupMoves305(s){
 if(!teamFight305(s))return true;
 if(!Array.isArray(s.groupMoves305)||s.groupMoves305.length!==2)return false;
 for(let side=0;side<2;side++){const g=s.groupMoves305[side];if(g===null)continue;
  if(!g||!Array.isArray(g.ids)||g.ids.length<2||g.ids.length>3||g.ids.some((id,i)=>!int(id,1,s.rules317?42:s.rules316?41:s.rules315?20:s.rules314?19:s.rules313?18:s.rules312?17:s.rules311?16:s.rules310?15:13)||i&&id<=g.ids[i-1])||!g.destinations||Object.keys(g.destinations).length!==g.ids.length||!finite(g.speed)||g.speed<=0)return false;
  const units=g.ids.map(id=>find(s,id));if(units.some(u=>!u||u.side!==side||u.hp<=0||u.rootUntil315>s.time||u.stunUntil294>s.time||u.dash302||u.roll310||charging294(s,u)||!u.moving||!inBoard(g.destinations[u.id])||dist(u.moving,g.destinations[u.id])>.001)||g.speed!==Math.min(...units.map(u=>skills(u.shape,s).speed)))return false;
  const first=units[0],delta={x:g.destinations[first.id].x-first.x,y:g.destinations[first.id].y-first.y};if(units.some(u=>Math.abs(g.destinations[u.id].x-u.x-delta.x)>.004||Math.abs(g.destinations[u.id].y-u.y-delta.y)>.004))return false;
 }
 return true;
}
const groupFor305=(s,u)=>teamFight305(s)&&s.groupMoves305[u.side]?.ids.includes(u.id)?s.groupMoves305[u.side]:null;
function releaseGroup305(s,side){if(teamFight305(s))s.groupMoves305[side]=null;}
function valid(s){try{return validRecord(s);}catch{return false;}}
function validRecord(s){
 if(s?.rules317!==undefined&&(!s.rules316||s.rules317!==true))return false;
 if(s?.rules316!==undefined&&(!s.rules315||s.rules316!==true))return false;
 if(s?.rules315!==undefined&&(!s.rules314||s.rules315!==true))return false;
 if(s?.rules314!==undefined&&(!s.rules313||s.rules314!==true||!Array.isArray(s.coils314)||s.coils314.length>6||new Set(s.coils314.map(a=>a.id)).size!==s.coils314.length||s.coils314.some(a=>!a||!int(a.id,1,s.attackSeq)||find(s,a.actor)?.shape!==9||find(s,a.actor)?.side!==a.side||find(s,a.target)?.side!==1-a.side||find(s,a.target)?.hp<=0||!inBoard(a)||a.speed!==22||typeof a.healEligible!=='boolean'||a.healEligible&&find(s,a.actor)?.hp<=0||!int(a.startedAt,0,s.time))))return false;if(s&&!s.rules314&&s.coils314!==undefined)return false;
 if(s?.rules313!==undefined&&(!s.rules312||s.rules313!==true||!Array.isArray(s.storms313)||s.storms313.length>2||new Set(s.storms313.map(a=>a.owner)).size!==s.storms313.length||s.storms313.some(a=>!a||find(s,a.owner)?.shape!==8||find(s,a.owner)?.side!==a.side||!inBoard(a)||!finite(a.dx)||!finite(a.dy)||Math.abs(Math.hypot(a.dx,a.dy)-1)>.002||!int(a.until,s.time+1,s.time+4000))))return false;if(s&&!s.rules313&&s.storms313!==undefined)return false;
 if(s?.rules312!==undefined&&(!s.rules311||s.rules312!==true))return false;
 if(s?.rules311!==undefined&&(!s.rules310||s.rules311!==true))return false;
 if(s?.rules310){if(s.rules310!==true||!s.teamFight305||!s.rules308||!s.rules306||s.duelShape294!==undefined||s.duelPair301!==undefined||!validRoster310(s.teamRoster310,s.rules317?12:s.rules316?11:s.rules315?10:s.rules314?9:s.rules313?8:s.rules312?7:s.rules311?6:5)||s.teamRoster310.some((x,i)=>i&&x<=s.teamRoster310[i-1])||!['capture','elimination'].includes(s.objective310)||s.practice293&&s.objective310==='capture'||!Array.isArray(s.units)||![0,1].every(side=>s.teamRoster310.every(shape=>s.units.some(u=>u.side===side&&u.shape===shape))))return false;
 if(s.objective310==='capture'){const c=s.capture310;if(!c||Object.keys(captureConfig310).some(k=>c[k]!==captureConfig310[k])||!Array.isArray(c.heldMs)||c.heldMs.length!==2||c.heldMs.some(x=>!int(x,0,c.targetMs)||x%STEP)||![null,0,1].includes(c.owner)||c.heldMs.filter(x=>x===c.targetMs).length>1)return false;}else if(s.capture310!==undefined)return false;
 }else if(s&&['rules310','teamRoster310','objective310','capture310'].some(k=>Object.hasOwn(s,k)))return false;
 if(!s||s.version!==VERSION||Object.hasOwn(s,'difficulty')&&!['beginner','hard'].includes(s.difficulty)||Object.hasOwn(s,'rules292')&&s.rules292!==true||Object.hasOwn(s,'practice293')&&(s.practice293!==true||s.rules292!==true||s.cpuSides?.length!==0)||Object.hasOwn(s,'duelShape294')&&(![1,2,3].includes(s.duelShape294)||s.practice293===true||s.rules292!==true)||Object.hasOwn(s,'stun294')&&(s.stun294!==true||s.rules292!==true)||Object.hasOwn(s,'drain295')&&(s.drain295!==true||s.rules292!==true)||Object.hasOwn(s,'heal295')&&(s.heal295!==true||s.rules292!==true)||Object.hasOwn(s,'cooldown295')&&(s.cooldown295!==true||s.rules292!==true)||Object.hasOwn(s,'melee299')&&(s.melee299!==true||s.rules292!==true)||Object.hasOwn(s,'projectiles299')!==(s.melee299===true)||Object.hasOwn(s,'basic300')&&(s.basic300!==true||s.melee299!==true||s.rules292!==true)||Object.hasOwn(s,'duelPair301')&&(!validPair301(s.duelPair301)||s.duelPair301[0]>=s.duelPair301[1]||s.duelShape294!==undefined||s.practice293===true||s.rules292!==true)||Object.hasOwn(s,'dash302')&&(s.dash302!==true||s.rules292!==true)||Object.hasOwn(s,'energyOnly303')&&(s.energyOnly303!==true||s.rules292!==true)||Object.hasOwn(s,'teamFight305')&&(s.teamFight305!==true||Object.hasOwn(s,'energyOnly303')||!['rules292','stun294','drain295','heal295','cooldown295','melee299','basic300','dash302'].every(k=>s[k]===true))||Object.hasOwn(s,'rules308')&&(s.rules308!==true||s.teamFight305!==true)||Object.hasOwn(s,'rules306')&&(s.rules306!==true||s.teamFight305!==true)||Object.hasOwn(s,'groupMoves305')!==(s.teamFight305===true)||Object.hasOwn(s,'speed305')!==(s.teamFight305===true)||s.teamFight305===true&&(!int(s.speed305,50,200)||s.speed305%5!==0)||!int(s.seed,0,0xffffffff)||!int(s.time,0,36000000)||s.time%STEP!==0||(!finite(s.carry)||s.carry<0||s.carry>=STEP)||!Array.isArray(s.charges)||s.charges.length!==2||s.charges.some(c=>!finite(c)||c<0||c>100)||!Array.isArray(s.cpuSides)||s.cpuSides.some(x=>x!==0&&x!==1)||new Set(s.cpuSides).size!==s.cpuSides.length||!Array.isArray(s.nextCPU)||s.nextCPU.length!==2||s.nextCPU.some(x=>!int(x,0,36010000))||!Array.isArray(s.units)||s.units.length!==(s.rules310?s.teamRoster310.length*2:s.duelShape294?2:s.duelPair301?4:6)||new Set(s.units.map(u=>u.id)).size!==s.units.length||!int(s.seq,0,1000000)||!int(s.attackSeq,0,1000000)||!Array.isArray(s.pendingAttacks)||s.pendingAttacks.length>30||new Set(s.pendingAttacks.map(a=>a.id)).size!==s.pendingAttacks.length||!Array.isArray(s.events)||s.events.length>EVENT_LIMIT||!s.events.every(e=>e&&int(e.seq,1,s.seq)&&int(e.time,0,s.time)&&typeof e.type==='string')||![null,0,1,'draw'].includes(s.winner))return false;
 if(!validGroupMoves305(s))return false;
 if(s.duelShape294&&(!s.units.every(u=>u.shape===s.duelShape294)||!s.units.some(u=>u.side===0)||!s.units.some(u=>u.side===1)))return false;
 if(s.duelPair301&&![0,1].every(side=>s.duelPair301.every(shape=>s.units.some(u=>u.side===side&&u.shape===shape))))return false;
 for(const u of s.units){const p=profiles[u.shape]||(s.rules317&&u.shape===12?oct317:s.rules316&&u.shape===11?assassin316:s.rules315&&u.shape===10?hept315:s.rules314&&u.shape===9?hex314:s.rules313&&u.shape===8?lightning313:s.rules312&&u.shape===7?ninja312:s.rules311&&u.shape===6?pentagon311:s.rules311&&u.shape===5?ring311:s.rules310?extras310[u.shape]:null);if(!validPassive311(u,s)||!validRoll310(u,s)||!validDash302(u,s)||!validCharge294(u,s)||!p||![0,1].includes(u.side)||u.id!==unitId316(u.side,u.shape)||u.color!==(u.side?'Red':'Blue')||u.maxHP!==p.hp||!inBoard(u)||!finite(u.hp)||u.hp<0||u.hp>u.maxHP||typeof u.firstSpecialUsed!=='boolean'||!u.cooldowns||['basic','attack','defend'].some(k=>!int(u.cooldowns[k],0,36010000))||u.moving!==null&&(!inBoard(u.moving)||u.hp<=0)||Object.hasOwn(u,'stunUntil294')&&(s.stun294!==true||!int(u.stunUntil294,s.time+1,s.time+STUN294_MS)||u.hp<=0||u.moving!==null)||u.guard!==null&&(!int(u.guard.until,s.time+1,36010000)||!finite(u.guard.rate)||u.guard.rate<0||u.guard.rate>(s.rules310&&u.shape===4?.75:.45))||u.parry!==null&&(s.dash302===true||!u.parry||!int(u.parry.until,s.time+1,36010000))||u.shield!==null&&(!int(u.shield.until,s.time+1,36010000)||!finite(u.shield.amount)||u.shield.amount<=0||u.shield.amount>18))return false;}
 for(const u of s.units){const dummy=s.practice293===true&&u.side===1;if(dummy){if(u.dummy293!==true||u.x!==DUMMY_X||u.y!==(s.rules310?(s.teamRoster310.length===1?50:s.teamRoster310.length===2?[36,64][s.teamRoster310.indexOf(u.shape)]:[27,50,73][s.teamRoster310.indexOf(u.shape)]):[0,27,50,73][u.shape])||u.moving!==null||u.firstSpecialUsed||u.guard||u.shield||u.parry||Object.values(u.cooldowns).some(x=>x!==0)||u.hp===0&&!int(u.respawnAt293,s.time+1,s.time+DUMMY_RESET_MS)||u.hp>0&&Object.hasOwn(u,'respawnAt293'))return false;}else if(Object.hasOwn(u,'dummy293')||Object.hasOwn(u,'respawnAt293'))return false;}
 const live=living(s),occupied=s.practice293?s.units.filter(u=>u.hp>0||u.dummy293):live;for(let i=0;i<occupied.length;i++)for(let j=i+1;j<occupied.length;j++)if(!s.rules308&&dist(occupied[i],occupied[j])<SEP-1e-4)return false;
 for(const u of s.units){if(s.capture310&&u.hp===0){if(!int(u.respawnAt310,s.time+1,s.time+6000)||u.guard||u.shield||u.parry||u.moving||u.dash302||u.roll310||u.charge294||u.stunUntil294)return false;}else if(Object.hasOwn(u,'respawnAt310'))return false;}
 const counts=[0,1].map(side=>live.some(u=>u.side===side)),winner=s.practice293?null:s.capture310?(s.capture310.heldMs.includes(20000)?s.capture310.heldMs.indexOf(20000):null):counts[0]&&counts[1]?null:counts[0]?0:counts[1]?1:'draw';if(s.winner!==winner||s.winner!==null&&s.pendingAttacks.length)return false;
 if(s.melee299&&(!Array.isArray(s.projectiles299)||s.projectiles299.length>12||new Set([...s.pendingAttacks,...s.projectiles299].map(a=>a.id)).size!==s.pendingAttacks.length+s.projectiles299.length||s.projectiles299.some(a=>!validProjectile299(a,s))||s.winner!==null&&s.projectiles299.length))return false;
 return s.pendingAttacks.every(a=>validAttack(a,s)&&(!s.practice293||a.side===0)&&(!a.melee299||!find(s,a.actor)?.dash302)&&(!a.charge294||(!find(s,a.actor)?.moving&&!find(s,a.actor)?.charge294&&!find(s,a.actor)?.stunUntil294)));
}
function event(s,type,data={}){const e={seq:++s.seq,time:s.time,type,...data};s.events.push(e);if(s.events.length>EVENT_LIMIT)s.events.splice(0,s.events.length-EVENT_LIMIT);return e;}
function obstructed(s,u,destination,whole=true){
 if(s.rules308)return false;
 for(const v of (s.practice293?s.units.filter(x=>x.hp>0||x.dummy293):living(s))){if(v.id===u.id)continue;
  if(dist(destination,v)<SEP-1e-5)return true;
  if(whole&&v.moving&&dist(destination,v.moving)<SEP-1e-5)return true;
  if(segmentDistance(v,u,destination)<SEP-1e-5)return true;
 }
 return false;
}
// A projectile center travels a fixed narrow segment. The first target whose
// center meets that swept segment takes the single hit; no radial area damage.
function projectilePoint299(a,time){const t=clamp((time-a.launchAt)*a.speed/1000/a.distance299,0,1);return point(a.originX+(a.x-a.originX)*t,a.originY+(a.y-a.originY)*t);}
function firstProjectileHit299(s,a,start,end,ms=0,details=false){
 const dx=end.x-start.x,dy=end.y-start.y,len=Math.hypot(dx,dy);if(len<1e-8)return null;const ux=dx/len,uy=dy/len,origin={x:a.originX,y:a.originY};
 const hits=[];for(const u of living(s,1-a.side)){if(a.hitIds312?.includes(u.id))continue;const p=ms?predictedPosition(u,ms,s):u;if(dist(origin,p)>a.range+1e-6||segmentDistance(p,start,end)>a.width+1e-7)continue;
  const proj=(p.x-start.x)*ux+(p.y-start.y)*uy,perp=Math.abs((p.x-start.x)*uy-(p.y-start.y)*ux),entry=Math.max(0,proj-Math.sqrt(Math.max(0,a.width*a.width-perp*perp)));hits.push({u,entry,collision299:point(start.x+ux*entry,start.y+uy*entry)});}
 hits.sort((a,b)=>a.entry-b.entry||a.u.id-b.u.id);return details?hits[0]||null:hits[0]?.u||null;
}
function meleeLaunchGeometry299(s,a,launchAt,forecast=false){
 const u=find(s,a.actor),v=find(s,a.target299);if(!u||u.hp<=0||u.moving||u.dash302||u.stunUntil294>s.time||!v||v.hp<=0)return null;
 const origin=point(u.x,u.y);let aim=forecast?predictedPosition(v,Math.max(0,launchAt-s.time),s):point(v.x,v.y);const range=basicRange(s,u);if(s.rules308&&dist(origin,aim)<.001)aim=point(origin.x+(origin.x<MAX-1?1:-1),origin.y);const d=dist(origin,aim);if(d<.001||(a.burst300||a.shape===6||a.shape===7||a.shape===8||a.shape===9||a.shape===10||a.shape===11||a.shape===12)&&d>range+1e-7)return null;
 const end=point(origin.x+(aim.x-origin.x)*Math.min(1,range/d),origin.y+(aim.y-origin.y)*Math.min(1,range/d)),distance299=dist(origin,end);
 return {...a,...(s.rules313&&a.shape===8?{range313:range,chain313:u.chainReady313===true}:{}),originX:origin.x,originY:origin.y,x:end.x,y:end.y,px:origin.x,py:origin.y,range,speed:MELEE299_SPEED,distance299,launchAt,impactAt:launchAt+Math.max(STEP,Math.ceil(distance299/MELEE299_SPEED*1000/STEP)*STEP)};
}
function projectileThreat299(s,a,u,maxMs=800){
 const active=Object.hasOwn(a,'launchAt'),p=active?a:meleeLaunchGeometry299(s,a,a.impactAt,true);if(!p)return null;
 let start=active?point(p.px,p.py):point(p.originX,p.originY);
 for(let t=Math.max(s.time+STEP,p.launchAt+STEP);t<=Math.min(s.time+maxMs,p.impactAt);t+=STEP){const end=projectilePoint299(p,t),hit=firstProjectileHit299(s,p,start,end,t-s.time);if(hit)return hit.id===u.id?{...p,impactAt:t,originX:start.x,originY:start.y,x:end.x,y:end.y}:null;start=end;}
 return null;
}
function basicThreat299(s,u,duration){
 const old=s.pendingAttacks.filter(a=>a.basic&&!a.melee299&&a.side!==u.side&&a.impactAt>s.time&&a.impactAt-s.time<=duration&&attackContains(a,predictedPosition(u,a.impactAt-s.time,s)));
 const melee=s.melee299?[...s.pendingAttacks.filter(a=>a.melee299),...s.projectiles299].filter(a=>a.side!==u.side).map(a=>projectileThreat299(s,a,u,duration)).filter(Boolean):[];
 return [...old,...melee].sort((a,b)=>a.impactAt-b.impactAt||a.id-b.id)[0];
}
function dashDestination302(u,x,y,range=DASH302_RANGE){
 const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy);if(d<.01)return null;const ux=dx/d,uy=dy/d;
 let distance=range;if(ux>0)distance=Math.min(distance,(MAX-u.x)/ux);else if(ux<0)distance=Math.min(distance,(MIN-u.x)/ux);if(uy>0)distance=Math.min(distance,(MAX-u.y)/uy);else if(uy<0)distance=Math.min(distance,(MIN-u.y)/uy);
 if(distance<.001)return null;return point(clamp(u.x+ux*distance,MIN,MAX),clamp(u.y+uy*distance,MIN,MAX));
}
const fail=(reason,extra={})=>({ok:false,reason,...extra});
function previewGroup305(s,side,a){
 if(!teamFight305(s)||!Array.isArray(a.ids)||a.ids.length<1||a.ids.length>3||new Set(a.ids).size!==a.ids.length||a.ids.some(id=>!int(id,1,s.rules317?42:s.rules316?41:s.rules315?20:s.rules314?19:s.rules313?18:s.rules312?17:s.rules311?16:s.rules310?15:13)||find(s,id)?.side!==side)||!finite(a.x)||!finite(a.y)||!validAim(a))return fail('Choose your group and a valid destination.');
 const skipped=[],units=[];for(const id of a.ids.slice().sort((x,y)=>x-y)){const u=find(s,id);if(!u||u.hp<=0||u.rootUntil315>s.time||u.stunUntil294>s.time||u.dash302||u.roll310||charging294(s,u))skipped.push(id);else units.push(u);}
 if(!units.length)return fail('No selected recruits can move.',{skipped});
 const centroid={x:units.reduce((n,u)=>n+u.x,0)/units.length,y:units.reduce((n,u)=>n+u.y,0)/units.length},dx=r3(clamp(a.x-centroid.x,MIN-Math.min(...units.map(u=>u.x)),MAX-Math.max(...units.map(u=>u.x)))),dy=r3(clamp(a.y-centroid.y,MIN-Math.min(...units.map(u=>u.y)),MAX-Math.max(...units.map(u=>u.y)))),distance=Math.hypot(dx,dy),speed=Math.min(...units.map(u=>skills(u.shape,s).speed));
 if(distance<.1)return fail('Already there.',{skipped});
 const destinations=Object.fromEntries(units.map(u=>[u.id,point(u.x+dx,u.y+dy)]));
 return {ok:true,cost:0,ids:units.map(u=>u.id),skipped,destinations,centroid:point(centroid.x,centroid.y),destination:point(centroid.x+dx,centroid.y+dy),distance:r3(distance),speed,durationMs:Math.ceil(distance/speed*1000),limited:Math.abs(a.x-centroid.x-dx)>.002||Math.abs(a.y-centroid.y-dy)>.002};
}
const cooldownWait303=(s,u,key)=>s.energyOnly303===true?0:Math.max(0,u.cooldowns[key]-s.time);
const setCooldown303=(s,u,key,skill)=>{u.cooldowns[key]=s.energyOnly303===true?0:s.time+skill.cooldown;};
const offenseCommitted303=(s,u)=>s.energyOnly303===true&&s.pendingAttacks.some(a=>a.actor===u.id&&!a.basic&&a.impactAt>s.time);
function preview(s,side,a){
 if(!s||s.winner!==null||![0,1].includes(side)||s.practice293&&side!==0||!a||typeof a.type!=='string')return fail('Match unavailable.');
 if(a.type==='group-move')return previewGroup305(s,side,a);
 const u=find(s,a.id);if(!u||u.side!==side||u.hp<=0)return fail('Choose your living recruit.');
 const p=skills(u.shape,s),charge=s.charges[side];
 if(u.tether315&&a.type!=='stop'&&a.type!=='move')return fail('Blood Tether is active.');if(u.rootUntil315>s.time&&(a.type==='move'||a.type==='defend'&&[1,5,6].includes(u.shape)||a.type==='attack'&&[3,11].includes(u.shape)))return fail('Recruit is rooted.',{rootMs:u.rootUntil315-s.time});
 if(u.stunUntil294>s.time)return fail('Recruit is stunned.',{stunMs:u.stunUntil294-s.time});
 if(charging294(s,u))return fail('Piercing Charge is committed.');
 if(u.roll310)return a.type==='stop'?{ok:true,cost:0,position:point(u.x,u.y)}:fail('Rolling Rush is committed.');
 if(u.dash302)return fail('Dash is committed.');
 if(a.type==='stop')return u.tether315?{ok:true,cost:0,position:point(u.x,u.y)}:u.moving?{ok:true,cost:0,position:point(u.x,u.y)}:fail('Recruit is not moving.');
 if(a.type==='move'){
  const destination=point(a.x,a.y),distance=dist(u,destination),gradual=drainRules(s),rate=moveRate(s),cost=teamFight305(s)?0:gradual?r3(distance*rate):Math.max(1,Math.ceil(distance*rate-1e-8)),reach=gradual?affordablePoint(u,destination,charge/rate):destination,reachableDistance=dist(u,reach),extra={cost,distance:r3(distance),durationMs:Math.ceil(distance/unitSpeed(s,u)*1000),destination,...(gradual?{gradual:true,upfrontCost:0,estimatedCost:cost,reachableDestination:reach,reachableDistance:r3(reachableDistance),reachableDurationMs:Math.ceil(reachableDistance/p.speed*1000),estimatedCharge:r6(reachableDistance*rate),limited:reachableDistance+1e-6<distance}: {})};
  if(!inBoard(destination))return fail('Destination is outside the board.',extra);
  if(u.moving)return fail('Stop current movement first.',extra);
  if(distance<.1)return fail('Already there.',extra);
  if(obstructed(s,u,destination))return fail('Path or destination is occupied.',extra);
  if(gradual?charge<=0:charge+1e-8<cost)return fail('Not enough team charge.',extra);
  return {ok:true,...extra};
 }
 if(offenseCommitted303(s,u)&&['attack','defend','parry'].includes(a.type))return fail('Special is already committed.',{cooldownMs:0});
 if(s.rules310&&u.shape===5&&a.type==='defend'){const skill=p.defend,wait=cooldownWait303(s,u,'defend'),extra={cost:0,range:skill.range,cooldownMs:wait,skill};if(wait)return fail('Skill is cooling down.',extra);if(!validAim(a)||dist(u,a)<.01)return fail('Choose a roll direction.',extra);const d=dist(u,a),dx=(a.x-u.x)/d,dy=(a.y-u.y)/d,edge=wallDist310(u,dx,dy);return {ok:true,...extra,destination:point(u.x+dx*edge,u.y+dy*edge),dx,dy,geometry:{kind:'line',originX:u.x,originY:u.y,x:u.x+dx*edge,y:u.y+dy*edge,width:SEP}};}
 if((u.shape===1||s.rules311&&u.shape===6)&&s.dash302===true&&(a.type==='defend'||a.type==='parry')){
  const skill=p.defend,wait=cooldownWait303(s,u,'defend'),extra={cost:skill.cost,range:skill.range,cooldownMs:wait,skill};
  if(a.type==='parry')return fail('Circle now uses Dash.',extra);
  if(wait)return fail('Skill is cooling down.',extra);if(charge+1e-8<skill.cost)return fail('Not enough team charge.',extra);
  if(!finite(a.x)||!finite(a.y)||!validAim(a))return fail('Choose a dash direction.',extra);
  const destination=dashDestination302(u,a.x,a.y,skill.range);if(!destination)return fail('No space in that direction.',extra);const distance=dist(u,destination);
  return {ok:true,...extra,destination,distance:r3(distance),durationMs:Math.ceil(distance/skill.speed*1000),geometry:{kind:'line',originX:u.x,originY:u.y,x:destination.x,y:destination.y,width:RADIUS}};
 }
 if(u.shape===1&&(a.type==='defend'||a.type==='parry')){
  const wait=cooldownWait303(s,u,'defend'),incoming=basicThreat299(s,u,p.defend.duration),extra={cost:p.defend.cost,cooldownMs:wait,skill:p.defend,incoming:incoming?.id??null,affected:[u.id],target:u.id};
  if(u.parry)return fail('Parry already armed.',extra);if(wait)return fail('Parry is cooling down.',extra);if(!incoming)return fail('No basic strike threatens this recruit yet.',extra);if(charge+1e-8<p.defend.cost)return fail('Not enough team charge.',extra);return {ok:true,...extra};
 }
 if(!['attack','defend'].includes(a.type))return fail('Unknown action.');
 const skill=p[a.type],wait=cooldownWait303(s,u,a.type),extra={cost:skill.cost,range:skill.range,cooldownMs:wait,skill};
 if(u.moving)return fail('Stop moving before using a skill.',extra);
 if(wait)return fail('Skill is cooling down.',extra);
 if(charge+1e-8<skill.cost)return fail('Not enough team charge.',extra);
 if(a.type==='attack'){
  if(skill.overthrow317){const target=find(s,a.target);if(!target||target.side===side||target.hp<=0||dist(u,target)>skill.range+1e-6)return fail('Choose a living enemy in range.',extra);const d=dist(u,target),dx=d?(target.x-u.x)/d:side?-1:1,dy=d?(target.y-u.y)/d:0,destination=point(clamp(u.x-dx*5,MIN,MAX),clamp(u.y-dy*5,MIN,MAX));return {ok:true,...extra,target:target.id,destination,affected:[target.id]};}
  if(skill.blink316){const target=find(s,a.target);if(!target||target.id===u.id||target.hp<=0||dist(u,target)>skill.range+1e-6)return fail('Choose another living recruit in range.',extra);const d=dist(u,target),dx=d?(target.x-u.x)/d:side?-1:1,dy=d?(target.y-u.y)/d:0,destination=target.side===side?point(target.x,target.y):point(clamp(target.x+dx*4,MIN,MAX),clamp(target.y+dy*4,MIN,MAX));return {ok:true,...extra,target:target.id,destination,affected:[target.id]};}
  if(skill.tether315){const target=find(s,a.target);if(!target||target.id===u.id||target.hp<=0||dist(u,target)>skill.range+1e-6)return fail('Choose another living recruit in range.',extra);if(target.side===side&&(target.hp>=target.maxHP||u.hp<=1))return fail('No useful transfer.',extra);return {ok:true,...extra,target:target.id,affected:[target.id],distance:dist(u,target)};}
  if(skill.coil314){const target=find(s,a.target);if(!target||target.side===side||target.hp<=0||dist(u,target)>skill.range+1e-6)return fail('Choose a living enemy in range.',extra);return {ok:true,...extra,target:target.id,affected:[target.id],distance:dist(u,target)};}
  if(skill.storm313){const x=a.x??find(s,a.target)?.x,y=a.y??find(s,a.target)?.y;if(!validAim({x,y})||dist(u,{x,y})<.01)return fail('Choose a storm direction.',extra);const aim=dashDestination302(u,x,y,skill.range);if(!aim)return fail('No space in that direction.',extra);const d=dist(u,aim);return {ok:true,...extra,destination:aim,dx:(aim.x-u.x)/d,dy:(aim.y-u.y)/d,geometry:{kind:'line',originX:u.x,originY:u.y,x:aim.x,y:aim.y,width:skill.radius}};}
  if(skill.skillshot312){const x=a.x??find(s,a.target)?.x,y=a.y??find(s,a.target)?.y;if(!validAim({x,y})||dist(u,{x,y})<.01)return fail('Choose a shuriken direction.',extra);const aim=dashDestination302(u,x,y,skill.range);if(!aim)return fail('No space in that direction.',extra);return {ok:true,...extra,distance:dist(u,aim),geometry:{kind:'line',originX:u.x,originY:u.y,x:aim.x,y:aim.y,width:skill.width,impactAt:s.time+skill.delay,skillshot312:true}};}
  if(skill.surge311)return {ok:true,...extra,target:u.id,affected:[u.id]};
  let aim;if(skill.target==='self')aim=point(u.x,u.y);else if(a.x!==undefined||a.y!==undefined){if(!finite(a.x)||!finite(a.y))return fail('Choose a valid aim point.',extra);aim=point(a.x,a.y);}
  else {const v=find(s,a.target);if(!v||v.side===side||v.hp<=0)return fail('Choose a living enemy or aim point.',extra);aim=point(v.x,v.y);}
  const distance=dist(u,aim),geometry={kind:skill.kind,originX:u.x,originY:u.y,x:aim.x,y:aim.y,...(skill.kind==='line'?{width:skill.width}:{radius:skill.radius}),impactAt:s.time+skill.delay,...(skill.charge294?{charge294:true}:{}),...(skill.stunMs&&u.shape===4?{stun310:skill.stunMs}:{}),...(skill.push310?{push310:skill.push310}:{}),...(skill.pull310?{pull310:skill.pull310}:{})};
  if(!validAim(aim)||skill.charge294&&!inBoard(aim)||distance>skill.range+1e-6||skill.target!=='self'&&distance<.01&&!(s.rules308&&skill.kind==='circle'))return fail('Aim is outside skill range.',{...extra,distance:r3(distance),geometry});
  return {ok:true,...extra,distance:r3(distance),geometry};
 }
 if(skill.bulwark317){return {ok:true,...extra,target:u.id,affected:living(s,side).filter(t=>t.id!==u.id&&dist(t,u)<=skill.range).map(t=>t.id)};}
 if(skill.bloom315){return {ok:true,...extra,target:u.id,affected:[u.id],geometry:{kind:'circle',originX:u.x,originY:u.y,x:u.x,y:u.y,radius:skill.radius,impactAt:s.time+skill.delay,bloom315:true}};}
 if(skill.siphon314){const affected=living(s,side).filter(t=>t.id!==u.id&&t.shape!==9&&dist(t,u)<=skill.range).map(t=>t.id);return {ok:true,...extra,affected,target:u.id};}
 let target=u;
 if(skill.target==='ally'){target=find(s,a.target??a.id);if(!target||target.side!==side||target.hp<=0||dist(u,target)>skill.range+1e-6)return fail('Choose a living ally in range.',extra);if(skill.excludeSelf&&target.id===u.id)return fail('Choose another living ally in range.',extra);if(skill.heal&&target.hp>=target.maxHP-1e-8)return fail('Ally already has full HP.',extra);}
 return {ok:true,...extra,target:target.id,affected:skill.target==='area'?living(s,side).filter(v=>dist(u,v)<=skill.range+1e-6).map(v=>v.id):[target.id]};
}
function spend(s,side,cost){if(teamFight305(s))return;s.charges[side]=(drainRules(s)?r6:r3)(clamp(s.charges[side]-cost,0,100));}
const basicMeta300=a=>({... (a.burst300?{burst300:a.burst300,burstCount300:BURST300_COUNT}:{}),...(a.wedge300?{wedge300:true,collateral300:a.collateral300===true}:{})});
function scheduleAttack(s,u,geometry,damage,basic){
 const a={id:++s.attackSeq,actor:u.id,side:u.side,shape:u.shape,basic,...geometry,damage:r3(damage)};
 s.pendingAttacks.push(a);return event(s,'telegraph',{actor:u.id,side:u.side,attackId:a.id,basic,geometry:copy(a),...basicMeta300(a)});
}
function addGuard(u,rate,until){if(!u.guard||u.guard.rate<rate||u.guard.rate===rate&&u.guard.until<until)u.guard={rate,until};}
function actMutable(s,side,a){
 const v=preview(s,side,a);if(!v.ok)return null;const type=a.type;
 if(type==='group-move'){
  releaseGroup305(s,side);for(const id of v.ids){const u=find(s,id);if(u.tether315)endTether315(s,u,'move');if(s.melee299){const windups=s.pendingAttacks.filter(x=>x.actor===id&&(x.melee299||x.wedge300)&&x.impactAt>s.time);if(windups.length){s.pendingAttacks=s.pendingAttacks.filter(x=>!windups.includes(x));for(const x of windups)event(s,'interrupt',{actor:id,target:id,side,kind:'attack',attackId:x.id,basic:true,reason:'moved before launch'});}}u.moving=copy(v.destinations[id]);}
  if(v.ids.length>1)s.groupMoves305[side]={ids:v.ids.slice(),destinations:copy(v.destinations),speed:v.speed};return event(s,'group-move',{side,ids:v.ids.slice(),skipped:v.skipped.slice(),from:v.centroid,to:v.destination,destinations:copy(v.destinations),speed:v.speed,durationMs:v.durationMs,cost:0});
 }
 const u=find(s,a.id),p=skills(u.shape,s);
 if(type==='stop'){if(u.tether315)return endTether315(s,u,'manual');if(u.roll310)return endRoll310(s,u,'manual');if(groupFor305(s,u))releaseGroup305(s,side);u.moving=null;return event(s,'stop',{actor:u.id,side,position:point(u.x,u.y),reason:'manual'});}
 if(type!=='move'||!drainRules(s))spend(s,side,v.cost);
 if(type==='move'){
  if(u.tether315)endTether315(s,u,'move');if(s.melee299){const windups=s.pendingAttacks.filter(x=>x.actor===u.id&&(x.melee299||x.wedge300)&&x.impactAt>s.time);if(windups.length){s.pendingAttacks=s.pendingAttacks.filter(x=>!windups.includes(x));for(const x of windups)event(s,'interrupt',{actor:u.id,target:u.id,side,kind:'attack',attackId:x.id,basic:true,reason:'moved before launch'});}}
  u.moving={...v.destination};return event(s,'move',{actor:u.id,side,from:point(u.x,u.y),to:copy(u.moving),cost:drainRules(s)?0:v.cost,...(drainRules(s)?{estimatedCost:v.cost,gradual:true}:{}),durationMs:v.durationMs});}
 if(s.rules310&&u.shape===5&&type==='defend'){if(groupFor305(s,u))releaseGroup305(s,side);u.moving=null;u.roll310={dx:v.dx,dy:v.dy,bounces:0,hitIds:[],startedAt:s.time,attackId:++s.attackSeq};return event(s,'roll-start',{actor:u.id,side,from:point(u.x,u.y),to:v.destination,dx:v.dx,dy:v.dy,speed:p.defend.speed,attackId:u.roll310.attackId});}
 if((u.shape===1||s.rules311&&u.shape===6)&&s.dash302===true&&type==='defend'){
  if(groupFor305(s,u))releaseGroup305(s,side);
  if(u.moving){u.moving=null;event(s,'interrupt',{actor:u.id,target:u.id,side,kind:'movement',position:point(u.x,u.y),reason:'dash'});}
  const windups=s.pendingAttacks.filter(x=>x.actor===u.id&&x.basic&&x.impactAt>s.time);if(windups.length){s.pendingAttacks=s.pendingAttacks.filter(x=>!windups.includes(x));for(const x of windups)event(s,'interrupt',{actor:u.id,target:u.id,side,kind:'attack',attackId:x.id,basic:true,reason:'dash before launch'});}
  setCooldown303(s,u,'defend',p.defend);u.dash302={originX:u.x,originY:u.y,x:v.destination.x,y:v.destination.y,startedAt:s.time,speed:p.defend.speed,range:p.defend.range};return event(s,'dash-start',{actor:u.id,side,from:point(u.x,u.y),to:copy(v.destination),speed:p.defend.speed,durationMs:v.durationMs,cost:v.cost});
 }
 if(u.shape===1&&(type==='defend'||type==='parry')){setCooldown303(s,u,'defend',p.defend);u.parry={until:s.time+p.defend.duration};return event(s,'parry-ready',{actor:u.id,side,until:u.parry.until,attackId:v.incoming});}
 const skill=p[type];setCooldown303(s,u,type,skill);
 if(type==='attack'&&skill.overthrow317){const target=find(s,v.target),from=point(target.x,target.y),id=++s.attackSeq;applyDamage(s,{id,actor:u.id,side,shape:12,basic:false,damage:skill.damage,overthrow317:true},target);if(target.hp>0&&!target.dummy293)Object.assign(target,v.destination);pruneCoils314(s);for(const t of living(s))if(t.tether315&&dist(t,find(s,t.tether315.target))>24)endTether315(s,t,'out of range');const result=event(s,'overthrow',{actor:u.id,target:target.id,side,attackId:id,from,to:point(target.x,target.y)});checkWinner(s);return result;}
 if(type==='attack'&&skill.blink316){const before=point(u.x,u.y),windups=s.pendingAttacks.filter(x=>x.actor===u.id&&x.basic&&x.impactAt>s.time);s.pendingAttacks=s.pendingAttacks.filter(x=>!windups.includes(x));for(const x of windups)event(s,'interrupt',{actor:u.id,target:u.id,side,kind:'attack',attackId:x.id,basic:true,reason:'blink'});Object.assign(u,v.destination);return event(s,'blink',{actor:u.id,side,target:v.target,from:before,to:point(u.x,u.y)});}
 if(type==='attack'&&skill.tether315){const windups=s.pendingAttacks.filter(x=>x.actor===u.id&&x.basic&&x.impactAt>s.time);s.pendingAttacks=s.pendingAttacks.filter(x=>!windups.includes(x));for(const x of windups)event(s,'interrupt',{actor:u.id,target:u.id,side,kind:'attack',attackId:x.id,basic:true,reason:'tether'});u.tether315={target:v.target,startedAt:s.time,until:s.time+skill.duration,nextTick:s.time+skill.tickMs};return event(s,'tether-start',{actor:u.id,side,target:v.target,until:u.tether315.until});}
 if(type==='attack'&&skill.coil314){const a={id:++s.attackSeq,actor:u.id,side,target:v.target,x:u.x,y:u.y,speed:skill.speed,healEligible:true,startedAt:s.time};s.coils314.push(a);return event(s,'coil-launch',{actor:u.id,side,target:v.target,attackId:a.id,position:point(u.x,u.y),speed:a.speed});}
 if(type==='attack'&&skill.storm313){const a={owner:u.id,side,x:u.x,y:u.y,dx:v.dx,dy:v.dy,until:s.time+skill.duration};s.storms313=s.storms313.filter(t=>t.owner!==u.id);s.storms313.push(a);return event(s,'storm-start',{actor:u.id,side,position:point(u.x,u.y),to:v.destination,dx:a.dx,dy:a.dy,until:a.until,radius:skill.radius});}
 if(type==='attack'&&skill.surge311){u.surgeUntil311=s.time+skill.duration;u.cooldowns.basic=Math.min(u.cooldowns.basic,s.time+basicCadence(s,u));return event(s,'surge',{actor:u.id,side,until:u.surgeUntil311});}
 if(type==='attack'){const damage=skill.damage*(u.firstSpecialUsed?1:1+(skill.firstBonus||0));u.firstSpecialUsed=true;return scheduleAttack(s,u,v.geometry,damage,false);}
 if(skill.ghost316){u.ghostUntil316=s.time+skill.duration;return event(s,'ghost-step',{actor:u.id,side,until:u.ghostUntil316});}
 if(skill.bloom315)return scheduleAttack(s,u,v.geometry,skill.damage,false);
 if(skill.siphon314){for(const id of v.affected){const t=find(s,id);t.siphonUntil314=Math.max(t.siphonUntil314||0,s.time+skill.duration);}return event(s,'siphon-pact',{actor:u.id,side,affected:v.affected,until:s.time+skill.duration});}
 if(skill.chain313){u.chainReady313=true;if(!s.pendingAttacks.some(x=>x.actor===u.id&&x.basic))u.cooldowns.basic=s.time;return event(s,'chain-ready',{actor:u.id,side});}
 if(skill.ricochet312){u.ricochetUntil312=s.time+skill.duration;if(!s.pendingAttacks.some(x=>x.actor===u.id&&x.basic))u.cooldowns.basic=s.time;return event(s,'ricochet',{actor:u.id,side,until:u.ricochetUntil312});}
 if(skill.heal){const t=find(s,v.target),before=t.hp;t.hp=r3(Math.min(t.maxHP,t.hp+skill.heal));return event(s,'heal',{actor:u.id,target:t.id,side,before,hp:t.hp,heal:r3(t.hp-before),skill:skill.label});}
 for(const id of v.affected){const t=find(s,id);if(skill.rate)addGuard(t,skill.rate,s.time+skill.duration);if(skill.shield)t.shield={amount:Math.max(t.shield?.amount||0,skill.shield),until:s.time+skill.duration};}
 return event(s,'defend',{actor:u.id,side,affected:v.affected,skill:skill.label,until:s.time+skill.duration});
}
function act(s,side,a){if(!valid(s)||s.cpuSides.includes(side))return null;const n=copy(s),e=actMutable(n,side,a);return e?{state:n,event:e}:null;}
function moveGroups305(s){
 if(!teamFight305(s))return;
 for(let side=0;side<2;side++){const g=s.groupMoves305[side];if(!g)continue;const units=g.ids.map(id=>find(s,id)),first=units[0];let budget=g.speed*STEP/1000;
  function stop(reason){releaseGroup305(s,side);for(const u of units){u.moving=null;event(s,reason==='arrived'?'arrive':'stop',{actor:u.id,side,position:point(u.x,u.y),...(reason==='arrived'?{}:{reason:'group collision'})});}event(s,'group-end',{side,ids:g.ids.slice(),reason});}
  while(budget>.001&&s.groupMoves305[side]===g){const target=g.destinations[first.id],d=dist(first,target);if(d<.001){stop('arrived');break;}
   const k=Math.min(1,.25/d,budget/d),dx=r3((target.x-first.x)*k),dy=r3((target.y-first.y)*k),travel=Math.hypot(dx,dy);if(travel<.001){stop('arrived');break;}
   const next=units.map(u=>point(u.x+dx,u.y+dy)),outside=s.units.filter(u=>!g.ids.includes(u.id)&&(u.hp>0||s.practice293&&u.dummy293));
   if(next.some((p,i)=>!inBoard(p)||!s.rules308&&outside.some(v=>segmentDistance(v,units[i],p)<SEP-1e-5))){stop('collision');break;}
   units.forEach((u,i)=>{u.x=next[i].x;u.y=next[i].y;});budget-=travel;if(dist(first,target)<.001){units.forEach(u=>Object.assign(u,g.destinations[u.id]));stop('arrived');break;}
  }
 }
}
function moveUnits(s){if(drainRules(s)){for(const u of living(s).sort((a,b)=>a.id-b.id)){if(!u.moving)continue;const d=dist(u,u.moving),rate=moveRate(s),limit=Math.min(skills(u.shape,s).speed*STEP/1000,s.charges[u.side]/rate),next=affordablePoint(u,u.moving,limit),travel=dist(u,next);if(travel<1e-9){u.moving=null;event(s,'stop',{actor:u.id,side:u.side,position:point(u.x,u.y),reason:d<.001?'arrived':'charge depleted'});continue;}if(obstructed(s,u,next,false)){u.moving=null;event(s,'stop',{actor:u.id,side:u.side,position:point(u.x,u.y),reason:'collision'});continue;}u.x=next.x;u.y=next.y;spend(s,u.side,travel*rate);if(dist(u,u.moving)<1e-9){u.moving=null;event(s,'arrive',{actor:u.id,side:u.side,position:point(u.x,u.y)});}else if(s.charges[u.side]<.0009){u.moving=null;event(s,'stop',{actor:u.id,side:u.side,position:point(u.x,u.y),reason:'charge depleted'});}}for(const u of living(s).filter(v=>v.moving&&s.charges[v.side]<.0009)){u.moving=null;event(s,'stop',{actor:u.id,side:u.side,position:point(u.x,u.y),reason:'charge depleted'});}return;}for(const u of living(s)){if(!u.moving||groupFor305(s,u))continue;const d=dist(u,u.moving),next=predictedPosition(u,STEP,s);if(obstructed(s,u,next,false)){u.moving=null;event(s,'stop',{actor:u.id,side:u.side,position:point(u.x,u.y),reason:'collision'});continue;}u.x=next.x;u.y=next.y;if(d<=unitSpeed(s,u)*STEP/1000+.002){u.moving=null;event(s,'arrive',{actor:u.id,side:u.side,position:point(u.x,u.y)});}}}
function stunOnImpact294(s,a,u,hadMotion){
 if(s.stun294!==true||a.basic||a.shape!==3&&!(s.rules310&&a.shape===4&&a.stun310===750)&&!(s.rules317&&a.shape===12&&a.overthrow317))return;const duration=a.shape===4?750:STUN294_MS;if(u.roll310)endRoll310(s,u,'stun');if(u.tether315)endTether315(s,u,'stun');
 // Impact collection already removed all attacks due on this exact tick.
 // Only future attacks are still windups, so no same-tick ordering changes.
 if(u.charge294){const active=u.charge294;delete u.charge294;event(s,'interrupt',{actor:a.actor,target:u.id,side:a.side,kind:'charge',attackId:active.id,position:point(u.x,u.y)});}
 if(u.dash302){delete u.dash302;event(s,'interrupt',{actor:a.actor,target:u.id,side:a.side,kind:'dash',position:point(u.x,u.y)});}
 if(hadMotion){if(groupFor305(s,u))releaseGroup305(s,u.side);u.moving=null;event(s,'interrupt',{actor:a.actor,target:u.id,side:a.side,kind:'movement',position:point(u.x,u.y)});}
 const interrupted=s.pendingAttacks.filter(x=>x.actor===u.id&&x.impactAt>s.time);
 if(interrupted.length){s.pendingAttacks=s.pendingAttacks.filter(x=>x.actor!==u.id||x.impactAt<=s.time);for(const x of interrupted)event(s,'interrupt',{actor:a.actor,target:u.id,side:a.side,kind:'attack',attackId:x.id,basic:x.basic});}
 if(u.hp>0){u.stunUntil294=Math.max(u.stunUntil294||0,s.time+duration);event(s,'stun',{actor:a.actor,target:u.id,side:a.side,until:u.stunUntil294,durationMs:duration});}
}
function applyDamage(s,a,u){
 if(s.rules316&&a.basic&&u.ghostUntil316>s.time){event(s,'evade316',{actor:u.id,target:a.actor,side:u.side,attackId:a.id,basic:true,damage:0,position:point(u.x,u.y)});return;}
 if(a.basic&&u.parry&&u.parry.until>=s.time){u.parry=null;event(s,'parry-block',{actor:u.id,target:a.actor,side:u.side,attackId:a.id,basic:true,damage:0,position:point(u.x,u.y),...(a.collision299?{collision299:copy(a.collision299)}:{}),...basicMeta300(a)});return;}
 const source=find(s,a.actor),baseGuard=u.guard?.until>s.time?u.guard.rate:0,guard=a.intercept317?0:s.rules311?Math.max(baseGuard,u.shape===4?.12:u.shape===5&&u.roll310 ? .20:0):baseGuard,buff=s.rules311&&a.basic?(1+(source?.momentumUntil311>s.time?source.momentum311*.04:0))*(living(s,a.side).some(t=>t.shape===3&&t.id!==a.actor&&source&&dist(t,source)<=20)?1.08:1):1;
 const before=u.hp,hadMotion=!!u.moving,raw=r3(a.damage*buff*(1-guard)),absorbed=!a.intercept317&&u.shield?.until>s.time?Math.min(raw,u.shield.amount):0;
 if(absorbed){u.shield.amount=r3(u.shield.amount-absorbed);if(u.shield.amount<=0)u.shield=null;}
 let loss=raw-absorbed;if(s.rules317&&!a.intercept317&&loss>0){const bodyguard=living(s,u.side).filter(t=>t.id!==u.id&&t.shape===12&&!t.dummy293&&dist(u,t)<=14).sort((x,y)=>dist(u,x)-dist(u,y)||x.id-y.id)[0];if(bodyguard){const amount=Math.min(bodyguard.hp,r3(Math.min(before,loss)*.15));if(amount>0){loss=Math.min(before,loss)-amount;event(s,'intercept317',{actor:a.actor,interceptor:bodyguard.id,target:u.id,side:u.side,attackId:a.id,amount});applyDamage(s,{id:a.id,actor:a.actor,side:a.side,shape:12,basic:false,damage:amount,intercept317:true},bodyguard);}}}
 u.hp=r3(Math.max(0,u.hp-loss));if(u.hp===0){if(s.rules316){delete u.ghostUntil316;delete u.bleeds316;for(const t of s.units)if(t.bleeds316){t.bleeds316=t.bleeds316.filter(b=>b.owner!==u.id);if(!t.bleeds316.length)delete t.bleeds316;}}if(s.rules315){delete u.rootUntil315;delete u.bloodMark315;if(u.tether315)endTether315(s,u,'KO');for(const t of s.units){if(t.bloodMark315?.owner===u.id)delete t.bloodMark315;if(t.tether315?.target===u.id)endTether315(s,t,'target KO');}}if(s.rules314){for(const coil of s.coils314)if(coil.actor===u.id)coil.healEligible=false;}if(s.rules312){delete u.mark312;for(const t of s.units)if(t.mark312?.owner===u.id)delete t.mark312;}if(groupFor305(s,u))releaseGroup305(s,u.side);u.moving=null;u.guard=null;u.shield=null;u.parry=null;delete u.stunUntil294;if(s.rules311)for(const k of ['circleHasteUntil311','burstTracker311','momentum311','momentumUntil311','surgeUntil311','ricochetUntil312','chainReady313','rangeStacks313','rangeUntil313','siphonUntil314'])delete u[k];}
 event(s,'hit',{actor:a.actor,target:u.id,side:a.side,attackId:a.id,basic:a.basic,damage:r3(before-u.hp),absorbed:r3(absorbed),before,hp:u.hp,position:point(u.x,u.y),guard,...(a.collision299?{collision299:copy(a.collision299)}:{}),...basicMeta300(a),...(a.skillshot312?{skillshot312:true}:{}),...(a.bounce312?{bounce312:a.bounce312}:{} ),...(a.intercept317?{intercept317:true}:{})});
 if(s.rules316&&a.shape===11&&a.basic&&!a.bounce312&&!a.chainHop313&&!a.collateral300&&source?.hp>0&&u.hp>0&&(before>u.hp||absorbed>0)){if(!u.bleeds316)u.bleeds316=[];if(u.bleeds316.length<5)u.bleeds316.push({owner:source.id,nextTick:s.time+1000,ticks:3});else{const oldest=u.bleeds316.sort((x,y)=>x.ticks-y.ticks||x.nextTick-y.nextTick)[0];oldest.owner=source.id;oldest.nextTick=s.time+1000;oldest.ticks=3;}event(s,'bleed-stack',{actor:source.id,target:u.id,side:source.side,stacks:u.bleeds316.length});}
 if(s.rules315&&a.shape===10&&a.basic&&source?.hp>0&&u.hp>0&&(before>u.hp||absorbed>0)){u.bloodMark315={owner:source.id,until:s.time+6000};event(s,'blood-mark',{actor:source.id,target:u.id,side:source.side,until:u.bloodMark315.until});}
 if(s.rules314&&a.basic&&!a.bounce312&&!a.chainHop313&&!a.collateral300&&source?.hp>0&&(source.shape===9||source.siphonUntil314>s.time)&&before>u.hp)heal314(s,source,(before-u.hp)*.25,'Siphon');
 if(s.rules311&&a.basic&&source?.hp>0&&(before>u.hp||absorbed>0)&&!source.dummy293){
 if(source.shape===6){source.momentum311=Math.min(10,(source.momentum311||0)+1);source.momentumUntil311=s.time+2500;event(s,'momentum',{actor:source.id,side:source.side,stacks:source.momentum311,until:source.momentumUntil311});}
 if(source.shape===1&&a.burst300){const id=a.id-a.burst300,old=source.burstTracker311;if(!old||old.id!==id)source.burstTracker311={id,mask:0};source.burstTracker311.mask|=1<<(a.burst300-1);if(source.burstTracker311.mask===7){source.circleHasteUntil311=s.time+2500;delete source.burstTracker311;event(s,'haste',{actor:source.id,side:source.side,until:source.circleHasteUntil311});}}
 if(source.shape===2){const ally=living(s,source.side).filter(t=>t.id!==source.id&&t.hp<t.maxHP&&dist(t,source)<=24).sort((x,y)=>x.hp/x.maxHP-y.hp/y.maxHP||x.id-y.id)[0];if(ally){const prev=ally.hp;ally.hp=Math.min(ally.maxHP,ally.hp+4);event(s,'heal',{actor:source.id,target:ally.id,side:source.side,before:prev,hp:ally.hp,heal:ally.hp-prev,skill:'Lunar Light'});}}
 }
 if(s.rules313&&a.shape===8&&a.basic&&!a.chainHop313&&source?.hp>0&&(before>u.hp||absorbed>0)){source.rangeStacks313=Math.min(6,(source.rangeStacks313||0)+1);source.rangeUntil313=s.time+4000;event(s,'range-stack',{actor:source.id,side:source.side,stacks:source.rangeStacks313,range:basicRange(s,source),until:source.rangeUntil313});if(a.chain313){const used=new Set([u.id]);let from=u;for(const [hop,scale] of [[1,.60],[2,.35]]){const target=living(s,1-a.side).filter(v=>!used.has(v.id)&&dist(v,from)<=12&&dist(v,source)<=basicRange(s,source)+1e-6).sort((x,y)=>dist(x,from)-dist(y,from)||x.id-y.id)[0];if(!target)break;used.add(target.id);event(s,'chain313',{actor:a.actor,side:a.side,attackId:a.id,target:target.id,hop,from:point(from.x,from.y),to:point(target.x,target.y)});applyDamage(s,{...a,chainHop313:hop,damage:r3(a.damage*scale),collision299:undefined},target);if(s.rules316&&target.ghostUntil316>s.time)break;from=target;}}}
 if(s.rules312&&a.shape===7&&a.basic&&source?.hp>0&&u.hp>0&&(before>u.hp||absorbed>0)){u.mark312={owner:source.id,until:s.time+6000};event(s,'mark312',{actor:source.id,target:u.id,side:source.side,until:u.mark312.until});}
 if(s.rules312&&a.shape===7&&a.basic&&!a.bounce312&&source?.hp>0&&source.ricochetUntil312>s.time&&(before>u.hp||absorbed>0)){const used=new Set([u.id]);let from=u;for(const [hop,scale] of [[1,.60],[2,.35]]){const target=living(s,1-a.side).filter(v=>!used.has(v.id)&&dist(v,from)<=12).sort((x,y)=>dist(x,from)-dist(y,from)||x.id-y.id)[0];if(!target)break;used.add(target.id);event(s,'bounce312',{actor:a.actor,side:a.side,attackId:a.id,target:target.id,hop,from:point(from.x,from.y),to:point(target.x,target.y)});applyDamage(s,{...a,bounce312:hop,damage:r3(a.damage*scale),collision299:undefined},target);if(s.rules316&&target.ghostUntil316>s.time)break;from=target;}}
 stunOnImpact294(s,a,u,hadMotion);
 if(u.hp===0){
  if(u.roll310)endRoll310(s,u,'ko');
  if(s.stun294){const windups=s.pendingAttacks.filter(x=>x.actor===u.id&&(x.charge294||x.melee299||x.wedge300||x.skillshot312)&&x.impactAt>s.time);s.pendingAttacks=s.pendingAttacks.filter(x=>!windups.includes(x));for(const x of windups)event(s,'interrupt',{actor:a.actor,target:u.id,side:a.side,kind:'attack',attackId:x.id,basic:x.basic});}
  if(u.charge294){const active=u.charge294;delete u.charge294;event(s,'interrupt',{actor:a.actor,target:u.id,side:a.side,kind:'charge',attackId:active.id,position:point(u.x,u.y)});}
  if(u.dash302){delete u.dash302;event(s,'interrupt',{actor:a.actor,target:u.id,side:a.side,kind:'dash',position:point(u.x,u.y)});}
  if(u.dummy293)u.respawnAt293=s.time+DUMMY_RESET_MS;
  if(s.capture310){u.respawnAt310=s.time+6000;const pending=s.pendingAttacks.filter(x=>x.actor===u.id);s.pendingAttacks=s.pendingAttacks.filter(x=>x.actor!==u.id);for(const x of pending)event(s,'interrupt',{actor:a.actor,target:u.id,side:a.side,kind:'attack',attackId:x.id,basic:x.basic});}
  event(s,'ko',{actor:a.actor,target:u.id,side:u.side,...(u.dummy293?{dummy293:true,respawnAt293:u.respawnAt293}:{}),...(s.capture310?{respawnAt310:u.respawnAt310}:{})});
 }
}
function wallDist310(u,dx,dy){return Math.max(0,Math.min(dx>1e-9?(MAX-u.x)/dx:dx<-1e-9?(MIN-u.x)/dx:Infinity,dy>1e-9?(MAX-u.y)/dy:dy<-1e-9?(MIN-u.y)/dy:Infinity));}
function endRoll310(s,u,reason){const a=u.roll310;if(!a)return null;delete u.roll310;u.cooldowns.defend=s.time+extras310[5].defend.cooldown;return event(s,'roll-end',{actor:u.id,side:u.side,reason,position:point(u.x,u.y),attackId:a.attackId,hits:a.hitIds.slice()});}
function advanceRoll310(s){if(!s.rules310)return;for(const u of living(s)){const a=u.roll310;if(!a)continue;let budget=extras310[5].defend.speed*STEP/1000;for(let iter=0;budget>.001&&u.roll310&&iter<20;iter++){const edge=wallDist310(u,a.dx,a.dy),step=Math.min(edge,budget,.25),next=point(clamp(u.x+a.dx*step,MIN,MAX),clamp(u.y+a.dy*step,MIN,MAX));for(const v of living(s,1-u.side)){if(a.hitIds.includes(v.id)||segmentDistance(v,u,next)>SEP+1e-5)continue;a.hitIds.push(v.id);applyDamage(s,{id:a.attackId,actor:u.id,side:u.side,shape:5,basic:false,damage:extras310[5].defend.damage},v);}Object.assign(u,next);budget-=step;if(edge-step<.001){if(a.bounces){endRoll310(s,u,'second wall');break;}if(u.x<=MIN+.001||u.x>=MAX-.001)a.dx=-a.dx;if(u.y<=MIN+.001||u.y>=MAX-.001)a.dy=-a.dy;a.bounces++;event(s,'roll-bounce',{actor:u.id,side:u.side,position:point(u.x,u.y),dx:a.dx,dy:a.dy,attackId:a.attackId});}}}}
function pushRing310(s,a,u){if(!s.rules310||a.push310!==7&&a.pull310!==14||u.hp<=0||u.dummy293)return;const dx=u.x-a.x,dy=u.y-a.y,d=Math.hypot(dx,dy);if(groupFor305(s,u))releaseGroup305(s,u.side);if(u.roll310)endRoll310(s,u,'push');if(u.dash302)dashEnd302(s,u,'push');if(u.charge294)chargeEnd294(s,u,'push');u.moving=null;const from=point(u.x,u.y),sign=a.pull310?-1:1,ux=d?sign*dx/d:1,uy=d?sign*dy/d:0,step=Math.min(a.pull310?Math.min(14,d):7,wallDist310(u,ux,uy));Object.assign(u,point(u.x+ux*step,u.y+uy*step));if(step>.001)event(s,a.pull310?'pull':'knockback',{actor:a.actor,target:u.id,side:a.side,attackId:a.id,from,to:point(u.x,u.y),distance:r3(step)});}
function dashEnd302(s,u,reason){if(!u.dash302)return;delete u.dash302;event(s,'dash-end',{actor:u.id,side:u.side,reason,position:point(u.x,u.y)});}
function dashUnits302(s){
 if(!s.dash302)return;
 for(const u of living(s)){const a=u.dash302;if(!a)continue;const len=Math.hypot(a.x-a.originX,a.y-a.originY),dx=(a.x-a.originX)/len,dy=(a.y-a.originY)/len;let budget=a.speed*STEP/1000;
  while(budget>.001&&u.dash302){const left=dist(u,a);if(left<=.002){u.x=a.x;u.y=a.y;dashEnd302(s,u,'arrived');break;}
   const projection=(u.x-a.originX)*dx+(u.y-a.originY)*dy,nextProjection=Math.min(len,projection+Math.min(.25,budget,left)),next=point(a.originX+dx*nextProjection,a.originY+dy*nextProjection),travel=dist(u,next);
   if(!inBoard(next)||travel<.001){dashEnd302(s,u,'boundary');break;}
   if(obstructed(s,u,next,false)){dashEnd302(s,u,'collision');break;}u.x=next.x;u.y=next.y;budget-=travel;
   if(dist(u,a)<=.002){u.x=a.x;u.y=a.y;dashEnd302(s,u,'arrived');break;}
  }
 }
}
function chargeEnd294(s,u,reason){const a=u.charge294;if(!a)return;delete u.charge294;event(s,'charge-end',{actor:u.id,side:u.side,attackId:a.id,reason,position:point(u.x,u.y),hits:a.hitIds.slice()});if(!a.hitIds.length)event(s,'miss',{actor:u.id,side:u.side,attackId:a.id,basic:false,x:u.x,y:u.y});}
function startCharge294(s,a){
 const u=find(s,a.actor);if(!u||u.hp<=0||u.stunUntil294>s.time||u.rootUntil315>s.time||u.moving||u.charge294)return;
 // A charge windup locks movement, so it always starts at the visible cast origin.
 if(Math.hypot(u.x-a.originX,u.y-a.originY)>.003){event(s,'interrupt',{actor:u.id,target:u.id,side:u.side,kind:'charge',attackId:a.id,position:point(u.x,u.y)});return;}
 u.charge294={...a,hitIds:[]};event(s,'charge-start',{actor:u.id,side:u.side,attackId:a.id,from:point(u.x,u.y),to:point(a.x,a.y),speed:CHARGE294_SPEED,durationMs:Math.ceil(dist(u,a)/CHARGE294_SPEED*1000)});
}
function knockback294(s,a,u,dx,dy){
 if(u.hp<=0||u.dummy293)return;
 const from=point(u.x,u.y);let remaining=KNOCKBACK294;
 while(remaining>.001){const amount=Math.min(.25,remaining),next=point(u.x+dx*amount,u.y+dy*amount);if(!inBoard(next)||dist(from,next)>KNOCKBACK294+1e-6||obstructed(s,u,next,false))break;const travel=dist(u,next);if(travel<.001)break;u.x=next.x;u.y=next.y;remaining-=travel;}
 const pushed=dist(from,u);if(pushed>.001)event(s,'knockback',{actor:a.actor,target:u.id,side:a.side,attackId:a.id,from,to:point(u.x,u.y),distance:r3(pushed)});
}
function chargeUnits294(s){
 if(!s.stun294)return;
 for(const u of living(s)){
  const a=u.charge294;if(!a)continue;const length=Math.hypot(a.x-a.originX,a.y-a.originY);if(length<.001){chargeEnd294(s,u,'arrived');continue;}const dx=(a.x-a.originX)/length,dy=(a.y-a.originY)/length;
  let budget=CHARGE294_SPEED*STEP/1000;
  // Small swept segments find all contacts, resolve nearest blockers before
  // crossing their space, and allow a pushed enemy to clear the route.
  while(budget>.001&&u.charge294){
   const left=dist(u,a);if(left<=.002){u.x=a.x;u.y=a.y;chargeEnd294(s,u,'arrived');break;}
   // Advance along the original straight segment (reproject each substep to
   // avoid cumulative rounding drift across many animation ticks).
   const projection=(u.x-a.originX)*dx+(u.y-a.originY)*dy,nextProjection=Math.min(length,projection+Math.min(.25,budget,left)),next=point(a.originX+dx*nextProjection,a.originY+dy*nextProjection),travel=dist(u,next);
   if(!inBoard(next)||travel<.001){chargeEnd294(s,u,'boundary');break;}
   const contacts=s.units.filter(v=>v.id!==u.id&&(v.hp>0||s.practice293&&v.dummy293)&&segmentDistance(v,u,next)<=SEP+1e-5).sort((v,w)=>dist(u,v)-dist(u,w)||v.id-w.id);
   // An ally or an already-hit/immovable body is a physical blocker, not a
   // way to tunnel through and strike an enemy on the far side.
   if(!s.rules308&&contacts.some(v=>v.side===u.side&&segmentDistance(v,u,next)<SEP-1e-5)){chargeEnd294(s,u,'ally-block');break;}
   for(const v of contacts){
    if(v.side===u.side||v.hp<=0||a.hitIds.includes(v.id))continue;a.hitIds.push(v.id);applyDamage(s,a,v);knockback294(s,a,v,dx,dy);
   }
   if(!u.charge294)break;
   if(obstructed(s,u,next,false)){chargeEnd294(s,u,'collision');break;}
   u.x=next.x;u.y=next.y;budget-=travel;
   if(dist(u,a)<=.002){u.x=a.x;u.y=a.y;chargeEnd294(s,u,'arrived');break;}
  }
 }
}
function launchSkillshot312(s,a){const u=find(s,a.actor);if(!u||u.hp<=0||u.stunUntil294>s.time)return;const distance299=dist({x:a.originX,y:a.originY},a);if(distance299<.001)return;const p={...a,hitIds312:[],range:48,speed:50,distance299,px:a.originX,py:a.originY,launchAt:s.time,impactAt:s.time+Math.max(STEP,Math.ceil(distance299/50*1000/STEP)*STEP)};s.projectiles299.push(p);event(s,'projectile-launch',{actor:a.actor,side:a.side,attackId:a.id,basic:false,skillshot312:true,from:{x:p.originX,y:p.originY},to:{x:p.x,y:p.y},speed:p.speed,impactAt:p.impactAt,geometry:copy(p)});}
function launchMelee299(s,a){
 const p=meleeLaunchGeometry299(s,a,s.time);
 if(!p){event(s,'interrupt',{actor:a.actor,target:a.actor,side:a.side,kind:'attack',attackId:a.id,basic:true,reason:'windup unavailable'});return;}
 if(s.rules313&&a.shape===8&&p.chain313)delete find(s,a.actor).chainReady313;s.projectiles299.push(p);event(s,'projectile-launch',{actor:a.actor,side:a.side,attackId:a.id,basic:true,from:{x:p.originX,y:p.originY},to:{x:p.x,y:p.y},speed:p.speed,impactAt:p.impactAt,geometry:copy(p),...basicMeta300(p)});
}
function advanceMelee299(s){
 if(!s.melee299)return;const remain=[];
 for(const a of s.projectiles299){const start=point(a.px,a.py),end=projectilePoint299(a,s.time),target=firstProjectileHit299(s,a,start,end,0,true);
  if(a.skillshot312){let hit=target,stopped=false;while(hit){const victim=hit.u,marked=victim.mark312?.owner===a.actor&&victim.mark312.until>s.time;a.hitIds312.push(victim.id);if(marked){delete victim.mark312;event(s,'pierce312',{actor:a.actor,target:victim.id,side:a.side,attackId:a.id,position:hit.collision299});}applyDamage(s,{...a,damage:marked?26:20,collision299:hit.collision299},victim);if(!marked){stopped=true;break;}hit=firstProjectileHit299(s,a,start,end,0,true);}if(stopped)continue;}else if(target){applyDamage(s,{...a,collision299:target.collision299},target.u);continue;}a.px=end.x;a.py=end.y;
  if(s.time>=a.impactAt){if(!a.skillshot312||!a.hitIds312.length)event(s,'miss',{actor:a.actor,side:a.side,attackId:a.id,basic:a.basic,x:a.x,y:a.y,...(a.skillshot312?{skillshot312:true}:{}),...basicMeta300(a)});continue;}remain.push(a);
 }
 s.projectiles299=remain;
}
function impactWedge300(s,a){
 const u=find(s,a.actor);if(!u||u.hp<=0||u.moving||u.stunUntil294>s.time){event(s,'interrupt',{actor:a.actor,target:a.actor,side:a.side,kind:'attack',attackId:a.id,basic:true,wedge300:true,reason:'windup unavailable'});return;}
 const hits=living(s,1-a.side).filter(v=>attackContains(a,v));
 if(!hits.length){event(s,'miss',{actor:a.actor,side:a.side,attackId:a.id,basic:true,wedge300:true,x:a.x,y:a.y});return;}
 for(const v of hits){const collateral=v.id!==a.target300;applyDamage(s,{...a,collateral300:collateral,damage:collateral?r3(a.damage*WEDGE300_COLLATERAL):a.damage},v);}
}
function impacts(s){
 const due=s.pendingAttacks.filter(a=>a.impactAt<=s.time).sort((a,b)=>a.impactAt-b.impactAt||a.id-b.id);s.pendingAttacks=s.pendingAttacks.filter(a=>a.impactAt>s.time);
 // Same-tick committed telegraphs resolve, even if their caster was just KO'd.
 for(const a of due){if(a.bloom315){bloomImpact315(s,a);continue;}if(a.skillshot312){launchSkillshot312(s,a);continue;}if(a.wedge300){impactWedge300(s,a);continue;}if(a.melee299){launchMelee299(s,a);continue;}if(a.charge294){startCharge294(s,a);continue;}let hits=living(s,1-a.side).filter(u=>attackContains(a,u));if(a.basic)hits=hits.sort((x,y)=>dist(x,a)-dist(y,a)||x.id-y.id).slice(0,1);
  if(!hits.length)event(s,'miss',{actor:a.actor,side:a.side,attackId:a.id,basic:a.basic,x:a.x,y:a.y});
  else for(const u of hits){applyDamage(s,a,u);if(a.push310||a.pull310)pushRing310(s,a,u);}
 }
}
function resetDummies(s){
 if(!s.practice293)return;
 for(const u of s.units){if(!u.dummy293||u.hp!==0||u.respawnAt293>s.time)continue;u.hp=u.maxHP;delete u.respawnAt293;event(s,'dummy-reset',{actor:u.id,target:u.id,side:u.side,hp:u.hp,position:point(u.x,u.y)});}
}
function respawnCapture310(s){if(!s.capture310)return;for(const u of s.units){if(u.hp!==0||u.respawnAt310>s.time)continue;const i=s.teamRoster310.indexOf(u.shape);u.x=u.side?85:15;u.y=s.teamRoster310.length===1?50:s.teamRoster310.length===2?[36,64][i]:[27,50,73][i];u.hp=u.maxHP;delete u.respawnAt310;event(s,'respawn',{actor:u.id,target:u.id,side:u.side,hp:u.hp,position:point(u.x,u.y)});}}
function advanceBleed316(s){if(!s.rules316)return;for(const u of living(s)){if(!u.bleeds316)continue;const remain=[];for(const b of u.bleeds316){if(u.hp<=0)break;const source=find(s,b.owner);if(!source||source.hp<=0)continue;if(b.nextTick>s.time){remain.push(b);continue;}const before=u.hp;applyDamage(s,{id:++s.attackSeq,actor:source.id,side:source.side,shape:11,basic:false,damage:1},u);event(s,'bleed-tick',{actor:source.id,target:u.id,side:source.side,damage:r3(before-u.hp)});b.ticks--;b.nextTick+=1000;if(b.ticks>0&&u.hp>0)remain.push(b);}if(u.hp>0){u.bleeds316=remain.filter(b=>find(s,b.owner)?.hp>0);if(!u.bleeds316.length)delete u.bleeds316;}}}
function endTether315(s,u,reason){if(!u.tether315)return null;const t=u.tether315;delete u.tether315;return event(s,'tether-end',{actor:u.id,side:u.side,target:t.target,reason});}
function bloodDrain315(s,u,target,damage,id,skill){const marked=target.bloodMark315?.owner===u.id&&target.bloodMark315.until>s.time,before=target.hp;applyDamage(s,{id,actor:u.id,side:u.side,shape:10,basic:false,damage},target);if(u.hp>0)heal314(s,u,(before-target.hp)*(marked?1.3:1),skill);return r3(before-target.hp);}
function advanceTether315(s){if(!s.rules315)return;for(const u of living(s)){const t=u.tether315;if(!t)continue;const target=find(s,t.target);if(!target||target.hp<=0||dist(u,target)>24){endTether315(s,u,'out of range');continue;}if(t.nextTick>s.time)continue;let amount=0,cost=0;if(target.side===u.side){cost=r3(Math.min(6,Math.max(0,u.hp-1),(target.maxHP-target.hp)/1.5));if(cost>0){const before=target.hp;u.hp=r3(u.hp-cost);target.hp=r3(Math.min(target.maxHP,target.hp+cost*1.5));amount=r3(target.hp-before);event(s,'heal',{actor:u.id,target:target.id,side:u.side,before,hp:target.hp,heal:amount,skill:'Blood Tether'});}}else amount=bloodDrain315(s,u,target,5,++s.attackSeq,'Blood Tether');event(s,'tether-tick',{actor:u.id,target:target.id,side:u.side,amount,cost,ally:target.side===u.side});if(!u.tether315)continue;if(s.time>=t.until)endTether315(s,u,'complete');else t.nextTick+=500;}}
function root315(s,a,u){if(u.hp<=0||u.dummy293)return;if(groupFor305(s,u))releaseGroup305(s,u.side);u.moving=null;if(u.roll310)endRoll310(s,u,'root');if(u.dash302)dashEnd302(s,u,'root');if(u.charge294)chargeEnd294(s,u,'root');const pending=s.pendingAttacks.filter(x=>x.actor===u.id&&x.charge294);s.pendingAttacks=s.pendingAttacks.filter(x=>!pending.includes(x));for(const x of pending)event(s,'interrupt',{actor:a.actor,target:u.id,side:a.side,kind:'charge',attackId:x.id});u.rootUntil315=Math.max(u.rootUntil315||0,s.time+1500);event(s,'root',{actor:a.actor,target:u.id,side:a.side,until:u.rootUntil315,durationMs:1500});}
function bloomImpact315(s,a){const source=find(s,a.actor);if(!source)return;for(const u of living(s).filter(x=>dist(x,a)<=a.radius+1e-6)){if(u.side===a.side){if(u.id!==a.actor&&u.hp<u.maxHP){const before=u.hp;u.hp=r3(Math.min(u.maxHP,u.hp+12));event(s,'heal',{actor:a.actor,target:u.id,side:a.side,before,hp:u.hp,heal:r3(u.hp-before),skill:'Blood Bloom'});}}else{bloodDrain315(s,source,u,10,a.id,'Blood Bloom');root315(s,a,u);}}event(s,'bloom-impact',{actor:a.actor,side:a.side,attackId:a.id,position:point(a.x,a.y),radius:a.radius});}
function heal314(s,u,amount,skill){if(!u||u.hp<=0||amount<=0||u.hp>=u.maxHP)return;const before=u.hp;u.hp=r3(Math.min(u.maxHP,u.hp+amount));if(u.hp>before)event(s,'heal',{actor:u.id,target:u.id,side:u.side,before,hp:u.hp,heal:r3(u.hp-before),skill});}
function pruneCoils314(s){if(!s.rules314)return;s.coils314=s.coils314.filter(a=>{if(find(s,a.target)?.hp>0)return true;event(s,'coil-end',{actor:a.actor,side:a.side,target:a.target,attackId:a.id,reason:'target KO',position:point(a.x,a.y)});return false;});}
function advanceCoils314(s){if(!s.rules314)return;const remain=[];for(const a of s.coils314){const target=find(s,a.target);if(!target||target.hp<=0){event(s,'coil-end',{actor:a.actor,side:a.side,target:a.target,attackId:a.id,reason:'target KO',position:point(a.x,a.y)});continue;}const d=dist(a,target),travel=a.speed*STEP/1000;if(d<=travel+1e-6){const before=target.hp;applyDamage(s,{id:a.id,actor:a.actor,side:a.side,shape:9,basic:false,damage:16},target);event(s,'coil-impact',{actor:a.actor,target:a.target,side:a.side,attackId:a.id,position:point(target.x,target.y),damage:r3(before-target.hp)});if(a.healEligible)heal314(s,find(s,a.actor),before-target.hp,'Death Coil');continue;}const k=travel/d;a.x=r3(a.x+(target.x-a.x)*k);a.y=r3(a.y+(target.y-a.y)*k);remain.push(a);}s.coils314=remain;}
function advanceStorms313(s){if(!s.rules313)return;const remain=[];for(const a of s.storms313){const t=Math.min(.4,wallDist310(a,a.dx,a.dy));a.x=r3(a.x+a.dx*t);a.y=r3(a.y+a.dy*t);for(const u of living(s,1-a.side)){if(u.dummy293||u.dash302||u.charge294||charging294(s,u))continue;const d=dist(u,a);if(d>12||d<.001)continue;if(groupFor305(s,u))releaseGroup305(s,u.side);const k=Math.min(1,.25/d);Object.assign(u,point(clamp(u.x+(a.x-u.x)*k,MIN,MAX),clamp(u.y+(a.y-u.y)*k,MIN,MAX)));}if(a.until<=s.time)event(s,'storm-end',{actor:a.owner,side:a.side,position:point(a.x,a.y)});else remain.push(a);}s.storms313=remain;}
function checkWinner(s){if(s.practice293)return;const a=living(s,0).length,b=living(s,1).length;if(s.capture310&&!s.capture310.heldMs.includes(20000)||!s.capture310&&a&&b)return;s.winner=s.capture310?s.capture310.heldMs.indexOf(20000):a?0:b?1:'draw';s.pendingAttacks=[];if(teamFight305(s))s.groupMoves305=[null,null];if(s.melee299)s.projectiles299=[];if(s.rules313)s.storms313=[];if(s.rules314)s.coils314=[];for(const u of s.units){u.moving=null;delete u.charge294;delete u.dash302;delete u.roll310;delete u.tether315;}event(s,'finish',{winner:s.winner});}
function basicFire(s){
 for(const u of living(s)){const b=skills(u.shape,s).basic;if(u.dummy293||u.moving||u.tether315||u.stunUntil294>s.time||u.dash302||u.roll310||charging294(s,u)||u.cooldowns.basic>s.time)continue;const enemy=living(s,1-u.side).filter(v=>dist(u,v)<=basicRange(s,u)+1e-6).sort((a,b)=>dist(u,a)-dist(u,b)||a.id-b.id)[0];if(!enemy)continue;
  u.cooldowns.basic=s.time+basicCadence(s,u);
  if(b.burst300){for(let shot=1;shot<=BURST300_COUNT;shot++)scheduleAttack(s,u,{kind:'line',originX:u.x,originY:u.y,x:enemy.x,y:enemy.y,width:MELEE299_WIDTH,impactAt:s.time+MELEE299_WINDUP+(shot-1)*BURST300_SPACING,melee299:true,target299:enemy.id,burst300:shot,burstCount300:BURST300_COUNT},BURST300_DAMAGE[shot],true);continue;}
  if(b.wedge300){const aim=s.rules308&&dist(u,enemy)<.001?point(u.x+(u.x<MAX-1?1:-1),u.y):enemy;scheduleAttack(s,u,{kind:'wedge',originX:u.x,originY:u.y,x:aim.x,y:aim.y,range:b.range,halfAngle:WEDGE300_ANGLE,impactAt:s.time+MELEE299_WINDUP,wedge300:true,target300:enemy.id},b.damage,true);continue;}
  if(b.melee299){scheduleAttack(s,u,{kind:'line',originX:u.x,originY:u.y,x:enemy.x,y:enemy.y,width:MELEE299_WIDTH,impactAt:s.time+MELEE299_WINDUP,melee299:true,target299:enemy.id},b.damage,true);continue;}scheduleAttack(s,u,{kind:'circle',originX:u.x,originY:u.y,x:enemy.x,y:enemy.y,radius:b.radius,impactAt:s.time+b.delay},b.damage,true);
 }
}
function noticed(s,a,u){
 if(!beginner(s))return true;
 const k=Math.imul(a.id,311)+Math.imul(u.id,79)+u.side*1597,profile=skills(a.shape,s)[a.basic?'basic':'attack'],castAt=a.melee299?(a.launchAt??a.impactAt)-MELEE299_WINDUP:a.impactAt-profile.delay,delay=1000+50*Math.floor(roll(s,k+71)*21);
 return s.time>=castAt+delay&&roll(s,k+17)<cpuDifficulties.beginner.dodgeChance;
}
function cpuDashEvade302(s,u,a){
 if(!s.dash302||u.shape!==1||u.dash302||u.stunUntil294>s.time||beginner(s)&&decisionRoll(s,u.side,5321+u.id+Math.imul(a.id,7))>.2||a.damage<8&&u.hp>a.damage*2)return false;
 const remaining=a.impactAt-s.time;if(remaining<=0)return false;const candidates=[];
 for(let k=0;k<16;k++){const angle=k*Math.PI/8,action={type:'defend',id:u.id,x:clamp(u.x+Math.cos(angle)*DASH302_RANGE,0,100),y:clamp(u.y+Math.sin(angle)*DASH302_RANGE,0,100)},v=preview(s,u.side,action);if(!v.ok)continue;
  const d=dist(u,v.destination),k2=Math.min(1,DASH302_SPEED*remaining/1000/d),p=point(u.x+(v.destination.x-u.x)*k2,u.y+(v.destination.y-u.y)*k2);if(obstructed(s,u,p,false)||attackContains(a,p))continue;
  const nearest=Math.min(...living(s,1-u.side).map(x=>dist(v.destination,x)));candidates.push({action,score:-Math.abs(nearest-skills(1,s).basic.range*.8)});}
 candidates.sort((a,b)=>b.score-a.score||a.action.x-b.action.x||a.action.y-b.action.y);return candidates.length&&!!actMutable(s,u.side,candidates[0].action);
}
function cpuDodge(s,side){
 const threats=s.pendingAttacks.filter(a=>a.side!==side&&a.impactAt>s.time&&!a.melee299),melee=s.melee299?[...s.pendingAttacks.filter(a=>a.melee299),...s.projectiles299].filter(a=>a.side!==side):[];
 for(const u of living(s,side).sort((a,b)=>a.hp/a.maxHP-b.hp/b.maxHP||a.id-b.id)){
  const a=[...threats.filter(a=>noticed(s,a,u)&&attackContains(a,predictedPosition(u,a.impactAt-s.time,s))),...melee.filter(a=>noticed(s,a,u)).map(a=>projectileThreat299(s,a,u,800)).filter(Boolean)].sort((a,b)=>a.impactAt-b.impactAt||b.damage-a.damage)[0];if(!a)continue;
  const remaining=a.impactAt-s.time,moveDist=skills(u.shape,s).speed*remaining/1000;
  if(a.basic&&u.shape===1&&u.hp<=a.damage*2&&(s.dash302?cpuDashEvade302(s,u,a):actMutable(s,side,{type:'defend',id:u.id})))return true;
  if(remaining<150||moveDist<3){if(s.dash302?cpuDashEvade302(s,u,a):a.basic&&u.shape===1&&actMutable(s,side,{type:'defend',id:u.id}))return true;continue;}
  if(u.moving){if(s.dash302&&cpuDashEvade302(s,u,a))return true;if(actMutable(s,side,{type:'stop',id:u.id}))return true;continue;}
  const candidates=[];for(let k=0;k<16;k++){const angle=k*Math.PI/8,step=Math.min(moveDist*.9,14),p=point(clamp(u.x+Math.cos(angle)*step,MIN,MAX),clamp(u.y+Math.sin(angle)*step,MIN,MAX)),action={type:'move',id:u.id,...p},v=preview(s,side,action);if(v.ok&&!attackContains(a,v.reachableDestination||p))candidates.push({action,cost:v.cost,dist:dist(v.reachableDestination||p,u)});}
  candidates.sort((a,b)=>a.cost-b.cost||a.dist-b.dist||a.action.x-b.action.x||a.action.y-b.action.y);
  const pick=beginner(s)&&candidates.length>1&&decisionRoll(s,side,u.id+601)<.4?Math.min(2,candidates.length-1):0;
  if(candidates.length&&actMutable(s,side,candidates[pick].action))return true;
  if(s.dash302&&cpuDashEvade302(s,u,a))return true;
  const defence={type:'defend',id:u.id,target:u.id};if(a.damage>=17&&actMutable(s,side,defence))return true;
 }
 return false;
}
function cpuMove(s,side){
 const candidates=[];
 for(const u of living(s,side)){
  if(u.moving)continue;const p=s.rules308?skills(u.shape,s):profiles[u.shape],foes=living(s,1-side).sort((a,b)=>dist(u,a)-dist(u,b)||a.id-b.id),f=foes[0];if(!f)continue;
  const d=dist(u,f);if(d<=(s.rules313?basicRange(s,u):p.basic.range)*.95)continue;
  const want=(s.rules313?basicRange(s,u):p.basic.range)*.80,travel=Math.min(d-want,Math.max(0,teamFight305(s)?55:(s.charges[side]-12)/moveRate(s)),55);
  if(travel<3)continue;const angle=Math.atan2(f.y-u.y,f.x-u.x);
  for(const offset of [0,.40,-.40,.8,-.8,1.15,-1.15]){const dest=point(clamp(u.x+Math.cos(angle+offset)*travel,MIN,MAX),clamp(u.y+Math.sin(angle+offset)*travel,MIN,MAX)),action={type:'move',id:u.id,...dest},v=preview(s,side,action),gain=d-dist(dest,f);if(v.ok&&gain>2)candidates.push({action,score:gain/(v.cost+5)+.2*(u.shape===2?1:0)+.01*(p.basic.range-dest.x/100)});}
 }
 candidates.sort((a,b)=>b.score-a.score||a.action.id-b.action.id||a.action.x-b.action.x||a.action.y-b.action.y);
 const pick=beginner(s)&&candidates.length>1&&decisionRoll(s,side,1451)<.35?Math.min(2,candidates.length-1):0;
 return candidates.length&&!!actMutable(s,side,candidates[pick].action);
}
const distanceScore=(a,b)=>dist(a,b)*.28;
function cpuAct(s,side){
 if(cpuDodge(s,side))return;
 if(s.capture310&&!living(s,side).some(u=>dist(u,s.capture310)<=s.capture310.radius||u.moving&&dist(u.moving,s.capture310)<=s.capture310.radius)){const choices=living(s,side).filter(u=>!u.moving&&!u.roll310).sort((a,b)=>dist(a,s.capture310)-dist(b,s.capture310)||a.id-b.id);for(const u of choices)if(actMutable(s,side,{type:'move',id:u.id,x:50+(side?6:-6),y:50}))return;}
 const candidates=[];
 for(const u of living(s,side)){
  const p=skills(u.shape,s),foes=living(s,1-side);
  if(u.roll310||u.tether315)continue;if(u.moving){const near=foes.find(v=>dist(u,v)<=(s.rules313?basicRange(s,u):p.basic.range)*.82);if(near&&!(s.capture310&&dist(u.moving,s.capture310)<=s.capture310.radius&&dist(u,s.capture310)>s.capture310.radius)){actMutable(s,side,{type:'stop',id:u.id});return;}continue;}
  if(s.rules317&&u.shape===12){const action={type:'defend',id:u.id},v=preview(s,side,action);if(v.ok&&v.affected.some(id=>{const t=find(s,id);return !t.shield&&foes.some(x=>dist(t,x)<=basicRange(s,x)+5);}))candidates.push({action,score:23});}
  if(s.rules316&&u.shape===11){const action={type:'defend',id:u.id};if(preview(s,side,action).ok&&foes.some(v=>dist(u,v)<=basicRange(s,v)+4))candidates.push({action,score:20});for(const target of foes){const action={type:'attack',id:u.id,target:target.id},v=preview(s,side,action);if(v.ok&&dist(u,target)>p.basic.range*.9)candidates.push({action,score:21});}}
  if(s.rules315&&u.shape===10){const bloom={type:'defend',id:u.id},v=preview(s,side,bloom);if(v.ok&&foes.some(t=>dist(t,u)<=15))candidates.push({action:bloom,score:25});for(const target of living(s,side)){const action={type:'attack',id:u.id,target:target.id},v=preview(s,side,action);if(v.ok&&target.maxHP-target.hp>=12&&u.hp>30)candidates.push({action,score:20});}}
  if(s.rules314&&u.shape===9){const action={type:'defend',id:u.id},v=preview(s,side,action);if(v.ok&&v.affected.some(id=>{const t=find(s,id);return t.hp<t.maxHP&&foes.some(x=>dist(t,x)<=basicRange(s,t));}))candidates.push({action,score:18});}
  if(s.rules313&&u.shape===8&&foes.some(v=>dist(u,v)<=basicRange(s,u))){const action={type:'defend',id:u.id};if(preview(s,side,action).ok)candidates.push({action,score:22});}
  if(s.rules312&&u.shape===7&&foes.some(v=>dist(u,v)<=p.basic.range)){const action={type:'defend',id:u.id};if(preview(s,side,action).ok)candidates.push({action,score:22});}
  if(s.rules311&&u.shape===6){const foe=foes.find(v=>dist(u,v)<=p.basic.range);const action={type:'attack',id:u.id};if(foe&&preview(s,side,action).ok)candidates.push({action,score:18});}
  for(const target of foes){if(p.attack.surge311||p.attack.blink316)continue;if(p.attack.overthrow317){const action={type:'attack',id:u.id,target:target.id},v=preview(s,side,action);if(v.ok)candidates.push({action,score:25});continue;}if(p.attack.tether315){const action={type:'attack',id:u.id,target:target.id},v=preview(s,side,action);if(v.ok)candidates.push({action,score:18+Math.min(10,u.maxHP-u.hp)*.5});continue;}if(p.attack.coil314){const action={type:'attack',id:u.id,target:target.id},v=preview(s,side,action);if(v.ok)candidates.push({action,score:16+Math.min(16,u.maxHP-u.hp)*.8+(target.hp<=16?10:0)});continue;}const aim=beginner(s)?point(target.x,target.y):predictedPosition(target,p.attack.delay,s),action={type:'attack',id:u.id,...aim},v=preview(s,side,action);
   if(v.ok&&p.attack.storm313){if(dist(u,target)<=30)candidates.push({action,score:16+foes.filter(x=>dist(x,target)<=12).length*3});continue;}
   if(v.ok){const hits=beginner(s)?foes.filter(x=>attackContains(v.geometry,x)).length:foes.filter(x=>attackContains(v.geometry,predictedPosition(x,p.attack.delay,s))).length,damage=p.attack.damage*(1+(u.firstSpecialUsed?0:p.attack.firstBonus||0)),kill=target.hp<=damage?8:0;if(hits||beginner(s))candidates.push({action,score:beginner(s)?damage+2-distanceScore(u,target)+decisionRoll(s,side,2771+target.id)*7:damage*hits+kill});}}
  if(s.rules310&&u.shape===5)for(const target of foes){const action={type:'defend',id:u.id,x:target.x,y:target.y},v=preview(s,side,action);if(v.ok&&dist(u,target)>8&&dist(u,target)<45)candidates.push({action,score:14});}
  for(const target of living(s,side)){
   if(s.rules310&&u.shape===4&&target.id!==u.id)continue;
   if(beginner(s)&&decisionRoll(s,side,4301+u.id*31+target.id)>.30)continue;
   if(p.defend.heal){const missing=target.maxHP-target.hp;if(missing>=12){const action={type:'defend',id:u.id,target:target.id},v=preview(s,side,action);if(v.ok)candidates.push({action,score:Math.min(missing,p.defend.heal)*1.15+(1-target.hp/target.maxHP)*8});}continue;}
   if(target.hp/target.maxHP>.6||target.guard||target.shield||!foes.some(v=>dist(v,target)<=skills(v.shape,s).basic.range+4))continue;
   const action={type:'defend',id:u.id,target:target.id},v=preview(s,side,action);if(v.ok&&v.affected.includes(target.id))candidates.push({action,score:16+(1-target.hp/target.maxHP)*12});
  }
 }
 candidates.sort((a,b)=>b.score-a.score||a.action.id-b.action.id);
 const pick=beginner(s)&&candidates.length>1&&decisionRoll(s,side,3101)<.30?1:0;
 if(candidates.length&&actMutable(s,side,candidates[pick].action))return;
 cpuMove(s,side);
}
function step(s){
 s.time+=STEP;for(let i=0;i<2;i++)if(!teamFight305(s)&&(!drainRules(s)||!living(s,i).some(u=>u.moving)))s.charges[i]=(drainRules(s)?r6:r3)(Math.min(100,s.charges[i]+(drainRules(s)&&!s.energyOnly303?6:CHARGE_RATE)*STEP/1000));
 for(const u of s.units){if(s.rules311){if(u.momentumUntil311<=s.time){delete u.momentum311;delete u.momentumUntil311;}if(u.circleHasteUntil311<=s.time)delete u.circleHasteUntil311;if(u.surgeUntil311<=s.time)delete u.surgeUntil311;if(u.ricochetUntil312<=s.time)delete u.ricochetUntil312;if(u.mark312?.until<=s.time)delete u.mark312;if(u.rangeUntil313<=s.time){delete u.rangeStacks313;delete u.rangeUntil313;}if(u.siphonUntil314<=s.time)delete u.siphonUntil314;if(u.bloodMark315?.until<=s.time)delete u.bloodMark315;if(u.ghostUntil316<=s.time){delete u.ghostUntil316;event(s,'ghost-expired',{actor:u.id,target:u.id,side:u.side});}if(u.rootUntil315<=s.time){delete u.rootUntil315;event(s,'root-expired',{actor:u.id,target:u.id,side:u.side});}}if(u.stunUntil294!==undefined&&u.stunUntil294<=s.time){delete u.stunUntil294;event(s,'stun-expired',{actor:u.id,target:u.id,side:u.side});}if(u.guard&&u.guard.until<=s.time)u.guard=null;if(u.shield&&u.shield.until<=s.time)u.shield=null;}
 moveGroups305(s);moveUnits(s);advanceStorms313(s);dashUnits302(s);advanceRoll310(s);chargeUnits294(s);advanceMelee299(s);advanceCoils314(s);impacts(s);advanceTether315(s);advanceBleed316(s);pruneCoils314(s);resetDummies(s);respawnCapture310(s);for(const u of s.units)if(u.parry&&u.parry.until<=s.time){u.parry=null;event(s,'parry-expired',{actor:u.id,side:u.side});}if(s.capture310){const c=s.capture310;const inside=[0,1].map(side=>living(s,side).some(u=>dist(u,c)<=c.radius));c.owner=inside[0]===inside[1]?null:inside[0]?0:1;if(c.owner!==null)c.heldMs[c.owner]=Math.min(c.targetMs,c.heldMs[c.owner]+STEP);}checkWinner(s);if(s.winner!==null)return;
 // Specials/dodges obey the same exact public preview rules. No hidden CPU speed.
 for(const side of s.cpuSides){if(s.winner!==null)break;if(s.nextCPU[side]<=s.time){s.nextCPU[side]=s.time+cpuDifficulties[difficulty(s)].decisionMs;cpuAct(s,side);}}
 if(s.winner===null)basicFire(s);
}
function tick(s,dtMs){
 if(!valid(s)||!finite(dtMs)||dtMs<0)return null;if(s.winner!==null||dtMs===0)return s;
 const n=copy(s);n.carry=r3(n.carry+Math.min(dtMs,1000));while(n.carry>=STEP&&n.winner===null){n.carry=r3(n.carry-STEP);step(n);}if(n.winner!==null)n.carry=0;return n;
}
window.FormationsActionClocks290=Object.freeze({create,valid,act,tick,preview,skills,difficulty,moveRate,unitSpeed,basicCadence,basicRange,effectiveConfig,config,profiles,find,living,distance:dist,predictedPosition,attackContains,winner:s=>s?.winner??null});
})();
