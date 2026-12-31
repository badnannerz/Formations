/* Action Clocks: standalone deterministic real-time 3v3 tactical experiment.
 * Simulation time alone drives all motion, charge, cooldowns and telegraphs.
 * No dependencies on Arena, Expeditions, Bounties, DOM or wall clock. */
(()=>{
'use strict';
const VERSION=1,DUMMY_X=60,DUMMY_RESET_MS=2000,STEP=50,MIN=3,MAX=97,RADIUS=2.5,SEP=2*RADIUS,CHARGE_RATE=9,MOVE_RATE=.6,CPU_INTERVAL=500,EVENT_LIMIT=48;
const copy=x=>JSON.parse(JSON.stringify(x)),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),r3=x=>Math.round(x*1000)/1000,finite=x=>Number.isFinite(x),int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const row=(name,hp,speed,basic,attack,defend)=>Object.freeze({name,hp,speed,basic:Object.freeze(basic),attack:Object.freeze(attack),defend:Object.freeze(defend)});
const parrySkill=Object.freeze({label:'Parry',range:0,cost:16,duration:800,cooldown:2500,target:'self',conditional:'basic impact'});
const profiles=Object.freeze({
 1:row('Circle',80,14,{label:'Quick hit',range:10,damage:10,cadence:2200,delay:600,radius:4},{label:'Quick Slash',range:11,damage:27,cost:22,cooldown:3000,delay:600,radius:11,kind:'circle',target:'self',firstBonus:.20},parrySkill),
 2:row('Moon',90,10,{label:'Moon bolt',range:29,damage:8,cadence:3000,delay:1500,radius:4},{label:'Moonshot',range:34,damage:18,cost:24,cooldown:3800,delay:2000,radius:8,kind:'circle'},{label:'Moon Ward',range:26,cost:26,cooldown:9000,duration:4000,rate:.30,target:'area'}),
 3:row('Triangle',100,12,{label:'Jab',range:12,damage:11,cadence:2800,delay:900,radius:4},{label:'Piercing Strike',range:22,damage:24,cost:24,cooldown:3500,delay:1500,width:4,kind:'line'},{label:'Rally Shield',range:24,cost:22,cooldown:8000,duration:6000,shield:18,target:'ally'})
});
const cpuDifficulties=Object.freeze({beginner:Object.freeze({label:'Beginner',decisionMs:2000,noticeMinMs:1000,noticeMaxMs:2000,dodgeChance:.30,leadChance:0}),hard:Object.freeze({label:'Hard',decisionMs:CPU_INTERVAL,noticeMinMs:0,noticeMaxMs:0,dodgeChance:1,leadChance:1})});
const difficulty=s=>s?.difficulty==='beginner'?'beginner':'hard';
const beginner=s=>difficulty(s)==='beginner';
function roll(s,n){let x=(s.seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296;}
const decisionRoll=(s,side,salt)=>roll(s,Math.imul(Math.floor(s.time/cpuDifficulties.beginner.decisionMs),131)+side*10007+salt);
const config=Object.freeze({practice:{dummyX:DUMMY_X,resetMs:DUMMY_RESET_MS},cpuDifficulties,parry:parrySkill,version:VERSION,stepMs:STEP,boardSize:100,boardMin:MIN,boardMax:MAX,unitRadius:RADIUS,chargeMax:100,chargePerSecond:CHARGE_RATE,moveChargePerUnit:MOVE_RATE,cpuDecisionMs:CPU_INTERVAL,profiles});
const newRules=s=>s?.rules292===true;
const profiles292=Object.freeze(Object.fromEntries(Object.entries(profiles).map(([shape,p])=>[shape,row(p.name,p.hp,p.speed/2,p.basic,{...p.attack,cost:Math.ceil(p.attack.cost*1.5)},{...p.defend,cost:Math.ceil(p.defend.cost*1.5)})])));
const skills=(shape,s)=> (newRules(s)?profiles292:profiles)[shape]||null,moveRate=s=>newRules(s)?.9:MOVE_RATE;
const effectiveConfig=s=>newRules(s)?{...config,profiles:profiles292,parry:profiles292[1].defend,moveChargePerUnit:moveRate(s)}:config;
const find=(s,id)=>s.units.find(x=>x.id===id),living=(s,side)=>s.units.filter(u=>u.hp>0&&(side===undefined||u.side===side));
const point=(x,y)=>({x:r3(Number(x)),y:r3(Number(y))}),inBoard=p=>finite(p.x)&&finite(p.y)&&p.x>=MIN&&p.x<=MAX&&p.y>=MIN&&p.y<=MAX,validAim=p=>finite(p.x)&&finite(p.y)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=100;
function makeUnit(side,shape){const p=profiles[shape];return {id:side*10+shape,side,shape,color:side?'Red':'Blue',x:side?85:15,y:[0,27,50,73][shape],hp:p.hp,maxHP:p.hp,moving:null,cooldowns:{basic:0,attack:0,defend:0},firstSpecialUsed:false,guard:null,shield:null,parry:null};}
function create(seed=1,opts={}){
 if(!int(seed,0,0xffffffff)||opts.difficulty!==undefined&&!['beginner','hard'].includes(opts.difficulty)||opts.rules292!==undefined&&opts.rules292!==true||opts.practice293!==undefined&&opts.practice293!==true)return null;const practice=opts.practice293===true,cpuSides=practice?[]:opts.cpuSides===undefined?[1]:opts.cpuSides;if(!Array.isArray(cpuSides)||cpuSides.some(x=>x!==0&&x!==1)||new Set(cpuSides).size!==cpuSides.length)return null;
 return {version:VERSION,seed,time:0,carry:0,charges:[100,100],cpuSides:cpuSides.slice().sort(),nextCPU:[opts.difficulty==='beginner'?cpuDifficulties.beginner.decisionMs:CPU_INTERVAL,opts.difficulty==='beginner'?cpuDifficulties.beginner.decisionMs:CPU_INTERVAL],...(opts.difficulty!==undefined?{difficulty:opts.difficulty}:{}),...(opts.rules292===true||practice?{rules292:true}:{}),...(practice?{practice293:true}:{}),units:[0,1].flatMap(side=>[1,2,3].map(shape=>{const u=makeUnit(side,shape);if(practice&&side===1){u.x=DUMMY_X;u.dummy293=true;}return u;})),pendingAttacks:[],events:[],seq:0,attackSeq:0,winner:null};
}
function segmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy,t=d?clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/d,0,1):0;return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);}
function attackContains(a,p){return a.kind==='line'?segmentDistance(p,{x:a.originX,y:a.originY},{x:a.x,y:a.y})<=a.width+1e-7:Math.hypot(p.x-a.x,p.y-a.y)<=a.radius+1e-7;}
function predictedPosition(u,ms,s){if(!u.moving||ms<=0)return point(u.x,u.y);const d=dist(u,u.moving);if(d<1e-6)return point(u.moving.x,u.moving.y);const v=Math.min(1,skills(u.shape,s).speed*ms/1000/d);return point(u.x+(u.moving.x-u.x)*v,u.y+(u.moving.y-u.y)*v);}
function validAttack(a,s){return a&&int(a.id,1,s.attackSeq)&&int(a.actor,1,13)&&find(s,a.actor)?.side===a.side&&find(s,a.actor)?.shape===a.shape&&[0,1].includes(a.side)&&typeof a.basic==='boolean'&&['circle','line'].includes(a.kind)&&inBoard({x:a.originX,y:a.originY})&&validAim(a)&&int(a.impactAt,s.time+1,s.time+5000)&&finite(a.damage)&&a.damage>0&&a.damage<=40&&(a.kind==='line'?finite(a.width)&&a.width>0&&a.width<=10:finite(a.radius)&&a.radius>0&&a.radius<=12);}
function valid(s){try{return validRecord(s);}catch{return false;}}
function validRecord(s){
 if(!s||s.version!==VERSION||Object.hasOwn(s,'difficulty')&&!['beginner','hard'].includes(s.difficulty)||Object.hasOwn(s,'rules292')&&s.rules292!==true||Object.hasOwn(s,'practice293')&&(s.practice293!==true||s.rules292!==true||s.cpuSides?.length!==0)||!int(s.seed,0,0xffffffff)||!int(s.time,0,36000000)||s.time%STEP!==0||(!finite(s.carry)||s.carry<0||s.carry>=STEP)||!Array.isArray(s.charges)||s.charges.length!==2||s.charges.some(c=>!finite(c)||c<0||c>100)||!Array.isArray(s.cpuSides)||s.cpuSides.some(x=>x!==0&&x!==1)||new Set(s.cpuSides).size!==s.cpuSides.length||!Array.isArray(s.nextCPU)||s.nextCPU.length!==2||s.nextCPU.some(x=>!int(x,0,36010000))||!Array.isArray(s.units)||s.units.length!==6||new Set(s.units.map(u=>u.id)).size!==6||!int(s.seq,0,1000000)||!int(s.attackSeq,0,1000000)||!Array.isArray(s.pendingAttacks)||s.pendingAttacks.length>30||new Set(s.pendingAttacks.map(a=>a.id)).size!==s.pendingAttacks.length||!Array.isArray(s.events)||s.events.length>EVENT_LIMIT||!s.events.every(e=>e&&int(e.seq,1,s.seq)&&int(e.time,0,s.time)&&typeof e.type==='string')||![null,0,1,'draw'].includes(s.winner))return false;
 for(const u of s.units){const p=profiles[u.shape];if(!p||![0,1].includes(u.side)||u.id!==u.side*10+u.shape||u.color!==(u.side?'Red':'Blue')||u.maxHP!==p.hp||!inBoard(u)||!finite(u.hp)||u.hp<0||u.hp>u.maxHP||typeof u.firstSpecialUsed!=='boolean'||!u.cooldowns||['basic','attack','defend'].some(k=>!int(u.cooldowns[k],0,36010000))||u.moving!==null&&(!inBoard(u.moving)||u.hp<=0)||u.guard!==null&&(!int(u.guard.until,s.time+1,36010000)||!finite(u.guard.rate)||u.guard.rate<0||u.guard.rate>.45)||u.parry!==null&&(!u.parry||!int(u.parry.until,s.time+1,36010000))||u.shield!==null&&(!int(u.shield.until,s.time+1,36010000)||!finite(u.shield.amount)||u.shield.amount<=0||u.shield.amount>18))return false;}
 for(const u of s.units){const dummy=s.practice293===true&&u.side===1;if(dummy){if(u.dummy293!==true||u.x!==DUMMY_X||u.y!==[0,27,50,73][u.shape]||u.moving!==null||u.firstSpecialUsed||u.guard||u.shield||u.parry||Object.values(u.cooldowns).some(x=>x!==0)||u.hp===0&&!int(u.respawnAt293,s.time+1,s.time+DUMMY_RESET_MS)||u.hp>0&&Object.hasOwn(u,'respawnAt293'))return false;}else if(Object.hasOwn(u,'dummy293')||Object.hasOwn(u,'respawnAt293'))return false;}
 const live=living(s),occupied=s.practice293?s.units.filter(u=>u.hp>0||u.dummy293):live;for(let i=0;i<occupied.length;i++)for(let j=i+1;j<occupied.length;j++)if(dist(occupied[i],occupied[j])<SEP-1e-4)return false;
 const counts=[0,1].map(side=>live.some(u=>u.side===side)),winner=s.practice293?null:counts[0]&&counts[1]?null:counts[0]?0:counts[1]?1:'draw';if(s.winner!==winner||s.winner!==null&&s.pendingAttacks.length)return false;
 return s.pendingAttacks.every(a=>validAttack(a,s)&&(!s.practice293||a.side===0));
}
function event(s,type,data={}){const e={seq:++s.seq,time:s.time,type,...data};s.events.push(e);if(s.events.length>EVENT_LIMIT)s.events.splice(0,s.events.length-EVENT_LIMIT);return e;}
function obstructed(s,u,destination,whole=true){
 for(const v of (s.practice293?s.units.filter(x=>x.hp>0||x.dummy293):living(s))){if(v.id===u.id)continue;
  if(dist(destination,v)<SEP-1e-5)return true;
  if(whole&&v.moving&&dist(destination,v.moving)<SEP-1e-5)return true;
  if(segmentDistance(v,u,destination)<SEP-1e-5)return true;
 }
 return false;
}
const fail=(reason,extra={})=>({ok:false,reason,...extra});
function preview(s,side,a){
 if(!s||s.winner!==null||![0,1].includes(side)||s.practice293&&side!==0||!a||typeof a.type!=='string')return fail('Match unavailable.');
 const u=find(s,a.id);if(!u||u.side!==side||u.hp<=0)return fail('Choose your living recruit.');
 const p=skills(u.shape,s),charge=s.charges[side];
 if(a.type==='stop')return u.moving?{ok:true,cost:0,position:point(u.x,u.y)}:fail('Recruit is not moving.');
 if(a.type==='move'){
  const destination=point(a.x,a.y),distance=dist(u,destination),cost=Math.max(1,Math.ceil(distance*moveRate(s)-1e-8)),extra={cost,distance:r3(distance),durationMs:Math.ceil(distance/p.speed*1000),destination};
  if(!inBoard(destination))return fail('Destination is outside the board.',extra);
  if(u.moving)return fail('Stop current movement first.',extra);
  if(distance<.1)return fail('Already there.',extra);
  if(obstructed(s,u,destination))return fail('Path or destination is occupied.',extra);
  if(charge+1e-8<cost)return fail('Not enough team charge.',extra);
  return {ok:true,...extra};
 }
 if(u.shape===1&&(a.type==='defend'||a.type==='parry')){
  const wait=Math.max(0,u.cooldowns.defend-s.time),incoming=s.pendingAttacks.filter(a=>a.basic&&a.side!==side&&a.impactAt>s.time&&a.impactAt-s.time<=p.defend.duration&&attackContains(a,predictedPosition(u,a.impactAt-s.time,s))).sort((a,b)=>a.impactAt-b.impactAt||a.id-b.id)[0],extra={cost:p.defend.cost,cooldownMs:wait,skill:p.defend,incoming:incoming?.id??null,affected:[u.id],target:u.id};
  if(u.parry)return fail('Parry already armed.',extra);if(wait)return fail('Parry is cooling down.',extra);if(!incoming)return fail('No basic strike threatens this recruit yet.',extra);if(charge+1e-8<p.defend.cost)return fail('Not enough team charge.',extra);return {ok:true,...extra};
 }
 if(!['attack','defend'].includes(a.type))return fail('Unknown action.');
 const skill=p[a.type],wait=Math.max(0,u.cooldowns[a.type]-s.time),extra={cost:skill.cost,range:skill.range,cooldownMs:wait,skill};
 if(u.moving)return fail('Stop moving before using a skill.',extra);
 if(wait)return fail('Skill is cooling down.',extra);
 if(charge+1e-8<skill.cost)return fail('Not enough team charge.',extra);
 if(a.type==='attack'){
  let aim;if(skill.target==='self')aim=point(u.x,u.y);else if(a.x!==undefined||a.y!==undefined){if(!finite(a.x)||!finite(a.y))return fail('Choose a valid aim point.',extra);aim=point(a.x,a.y);}
  else {const v=find(s,a.target);if(!v||v.side===side||v.hp<=0)return fail('Choose a living enemy or aim point.',extra);aim=point(v.x,v.y);}
  const distance=dist(u,aim),geometry={kind:skill.kind,originX:u.x,originY:u.y,x:aim.x,y:aim.y,...(skill.kind==='line'?{width:skill.width}:{radius:skill.radius}),impactAt:s.time+skill.delay};
  if(!validAim(aim)||distance>skill.range+1e-6||skill.target!=='self'&&distance<.01)return fail('Aim is outside skill range.',{...extra,distance:r3(distance),geometry});
  return {ok:true,...extra,distance:r3(distance),geometry};
 }
 let target=u;
 if(skill.target==='ally'){target=find(s,a.target??a.id);if(!target||target.side!==side||target.hp<=0||dist(u,target)>skill.range+1e-6)return fail('Choose a living ally in range.',extra);}
 return {ok:true,...extra,target:target.id,affected:skill.target==='area'?living(s,side).filter(v=>dist(u,v)<=skill.range+1e-6).map(v=>v.id):[target.id]};
}
function spend(s,side,cost){s.charges[side]=r3(clamp(s.charges[side]-cost,0,100));}
function scheduleAttack(s,u,geometry,damage,basic){
 const a={id:++s.attackSeq,actor:u.id,side:u.side,shape:u.shape,basic,...geometry,damage:r3(damage)};
 s.pendingAttacks.push(a);return event(s,'telegraph',{actor:u.id,side:u.side,attackId:a.id,basic,geometry:copy(a)});
}
function addGuard(u,rate,until){if(!u.guard||u.guard.rate<rate||u.guard.rate===rate&&u.guard.until<until)u.guard={rate,until};}
function actMutable(s,side,a){
 const v=preview(s,side,a);if(!v.ok)return null;const u=find(s,a.id),p=skills(u.shape,s),type=a.type;
 if(type==='stop'){u.moving=null;return event(s,'stop',{actor:u.id,side,position:point(u.x,u.y),reason:'manual'});}
 spend(s,side,v.cost);
 if(type==='move'){u.moving={...v.destination};return event(s,'move',{actor:u.id,side,from:point(u.x,u.y),to:copy(u.moving),cost:v.cost,durationMs:v.durationMs});}
 if(u.shape===1&&(type==='defend'||type==='parry')){u.cooldowns.defend=s.time+p.defend.cooldown;u.parry={until:s.time+p.defend.duration};return event(s,'parry-ready',{actor:u.id,side,until:u.parry.until,attackId:v.incoming});}
 const skill=p[type];u.cooldowns[type]=s.time+skill.cooldown;
 if(type==='attack'){const damage=skill.damage*(u.firstSpecialUsed?1:1+(skill.firstBonus||0));u.firstSpecialUsed=true;return scheduleAttack(s,u,v.geometry,damage,false);}
 for(const id of v.affected){const t=find(s,id);if(skill.rate)addGuard(t,skill.rate,s.time+skill.duration);if(skill.shield)t.shield={amount:Math.max(t.shield?.amount||0,skill.shield),until:s.time+skill.duration};}
 return event(s,'defend',{actor:u.id,side,affected:v.affected,skill:skill.label,until:s.time+skill.duration});
}
function act(s,side,a){if(!valid(s)||s.cpuSides.includes(side))return null;const n=copy(s),e=actMutable(n,side,a);return e?{state:n,event:e}:null;}
function moveUnits(s){for(const u of living(s)){if(!u.moving)continue;const d=dist(u,u.moving),next=predictedPosition(u,STEP,s);if(obstructed(s,u,next,false)){u.moving=null;event(s,'stop',{actor:u.id,side:u.side,position:point(u.x,u.y),reason:'collision'});continue;}u.x=next.x;u.y=next.y;if(d<=skills(u.shape,s).speed*STEP/1000+.002){u.moving=null;event(s,'arrive',{actor:u.id,side:u.side,position:point(u.x,u.y)});}}}
function applyDamage(s,a,u){
 if(a.basic&&u.parry&&u.parry.until>=s.time){u.parry=null;event(s,'parry-block',{actor:u.id,target:a.actor,side:u.side,attackId:a.id,basic:true,damage:0,position:point(u.x,u.y)});return;}
 const before=u.hp,guard=u.guard?.until>s.time?u.guard.rate:0,raw=r3(a.damage*(1-guard)),absorbed=u.shield?.until>s.time?Math.min(raw,u.shield.amount):0;
 if(absorbed){u.shield.amount=r3(u.shield.amount-absorbed);if(u.shield.amount<=0)u.shield=null;}
 u.hp=r3(Math.max(0,u.hp-(raw-absorbed)));if(u.hp===0){u.moving=null;u.guard=null;u.shield=null;u.parry=null;}
 event(s,'hit',{actor:a.actor,target:u.id,side:a.side,attackId:a.id,basic:a.basic,damage:r3(before-u.hp),absorbed:r3(absorbed),before,hp:u.hp,position:point(u.x,u.y),guard});
 if(u.hp===0){
  if(u.dummy293)u.respawnAt293=s.time+DUMMY_RESET_MS;
  event(s,'ko',{actor:a.actor,target:u.id,side:u.side,...(u.dummy293?{dummy293:true,respawnAt293:u.respawnAt293}:{})});
 }
}
function impacts(s){
 const due=s.pendingAttacks.filter(a=>a.impactAt<=s.time).sort((a,b)=>a.impactAt-b.impactAt||a.id-b.id);s.pendingAttacks=s.pendingAttacks.filter(a=>a.impactAt>s.time);
 // Same-tick committed telegraphs resolve, even if their caster was just KO'd.
 for(const a of due){let hits=living(s,1-a.side).filter(u=>attackContains(a,u));if(a.basic)hits=hits.sort((x,y)=>dist(x,a)-dist(y,a)||x.id-y.id).slice(0,1);
  if(!hits.length)event(s,'miss',{actor:a.actor,side:a.side,attackId:a.id,basic:a.basic,x:a.x,y:a.y});
  else for(const u of hits)applyDamage(s,a,u);
 }
}
function resetDummies(s){
 if(!s.practice293)return;
 for(const u of s.units){if(!u.dummy293||u.hp!==0||u.respawnAt293>s.time)continue;u.hp=u.maxHP;delete u.respawnAt293;event(s,'dummy-reset',{actor:u.id,target:u.id,side:u.side,hp:u.hp,position:point(u.x,u.y)});}
}
function checkWinner(s){if(s.practice293)return;const a=living(s,0).length,b=living(s,1).length;if(a&&b)return;s.winner=a?0:b?1:'draw';s.pendingAttacks=[];for(const u of s.units)u.moving=null;event(s,'finish',{winner:s.winner});}
function basicFire(s){
 for(const u of living(s)){const b=profiles[u.shape].basic;if(u.dummy293||u.moving||u.cooldowns.basic>s.time)continue;const enemy=living(s,1-u.side).filter(v=>dist(u,v)<=b.range+1e-6).sort((a,b)=>dist(u,a)-dist(u,b)||a.id-b.id)[0];if(!enemy)continue;
  u.cooldowns.basic=s.time+b.cadence;scheduleAttack(s,u,{kind:'circle',originX:u.x,originY:u.y,x:enemy.x,y:enemy.y,radius:b.radius,impactAt:s.time+b.delay},b.damage,true);
 }
}
function noticed(s,a,u){
 if(!beginner(s))return true;
 const k=Math.imul(a.id,311)+Math.imul(u.id,79)+u.side*1597,profile=profiles[a.shape][a.basic?'basic':'attack'],castAt=a.impactAt-profile.delay,delay=1000+50*Math.floor(roll(s,k+71)*21);
 return s.time>=castAt+delay&&roll(s,k+17)<cpuDifficulties.beginner.dodgeChance;
}
function cpuDodge(s,side){
 const threats=s.pendingAttacks.filter(a=>a.side!==side&&a.impactAt>s.time);
 for(const u of living(s,side).sort((a,b)=>a.hp/a.maxHP-b.hp/b.maxHP||a.id-b.id)){
  const a=threats.filter(a=>noticed(s,a,u)&&attackContains(a,predictedPosition(u,a.impactAt-s.time,s))).sort((a,b)=>a.impactAt-b.impactAt||b.damage-a.damage)[0];if(!a)continue;
  const remaining=a.impactAt-s.time,moveDist=skills(u.shape,s).speed*remaining/1000;
  if(a.basic&&u.shape===1&&u.hp<=a.damage*2&&actMutable(s,side,{type:'defend',id:u.id}))return true;
  if(remaining<150||moveDist<3){if(a.basic&&u.shape===1&&actMutable(s,side,{type:'defend',id:u.id}))return true;continue;}
  if(u.moving){if(actMutable(s,side,{type:'stop',id:u.id}))return true;continue;}
  const candidates=[];for(let k=0;k<16;k++){const angle=k*Math.PI/8,step=Math.min(moveDist*.9,14),p=point(clamp(u.x+Math.cos(angle)*step,MIN,MAX),clamp(u.y+Math.sin(angle)*step,MIN,MAX)),action={type:'move',id:u.id,...p},v=preview(s,side,action);if(v.ok&&!attackContains(a,p))candidates.push({action,cost:v.cost,dist:dist(p,u)});}
  candidates.sort((a,b)=>a.cost-b.cost||a.dist-b.dist||a.action.x-b.action.x||a.action.y-b.action.y);
  const pick=beginner(s)&&candidates.length>1&&decisionRoll(s,side,u.id+601)<.4?Math.min(2,candidates.length-1):0;
  if(candidates.length&&actMutable(s,side,candidates[pick].action))return true;
  const defence={type:'defend',id:u.id,target:u.id};if(a.damage>=17&&actMutable(s,side,defence))return true;
 }
 return false;
}
function cpuMove(s,side){
 const candidates=[];
 for(const u of living(s,side)){
  if(u.moving)continue;const p=profiles[u.shape],foes=living(s,1-side).sort((a,b)=>dist(u,a)-dist(u,b)||a.id-b.id),f=foes[0];if(!f)continue;
  const d=dist(u,f);if(d<=p.basic.range*.95)continue;
  const want=p.basic.range*.80,travel=Math.min(d-want,Math.max(0,(s.charges[side]-12)/moveRate(s)),55);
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
 const candidates=[];
 for(const u of living(s,side)){
  const p=profiles[u.shape],foes=living(s,1-side);
  if(u.moving){const near=foes.find(v=>dist(u,v)<=p.basic.range*.82);if(near){actMutable(s,side,{type:'stop',id:u.id});return;}continue;}
  for(const target of foes){const aim=beginner(s)?point(target.x,target.y):predictedPosition(target,p.attack.delay,s),action={type:'attack',id:u.id,...aim},v=preview(s,side,action);
   if(v.ok){const hits=beginner(s)?foes.filter(x=>attackContains(v.geometry,x)).length:foes.filter(x=>attackContains(v.geometry,predictedPosition(x,p.attack.delay,s))).length,damage=p.attack.damage*(1+(u.firstSpecialUsed?0:p.attack.firstBonus||0)),kill=target.hp<=damage?8:0;if(hits||beginner(s))candidates.push({action,score:beginner(s)?damage+2-distanceScore(u,target)+decisionRoll(s,side,2771+target.id)*7:damage*hits+kill});}}
  for(const target of living(s,side)){
   if(beginner(s)&&decisionRoll(s,side,4301+u.id*31+target.id)>.30)continue;
   if(target.hp/target.maxHP>.6||target.guard||target.shield||!foes.some(v=>dist(v,target)<=profiles[v.shape].basic.range+4))continue;
   const action={type:'defend',id:u.id,target:target.id},v=preview(s,side,action);if(v.ok&&v.affected.includes(target.id))candidates.push({action,score:16+(1-target.hp/target.maxHP)*12});
  }
 }
 candidates.sort((a,b)=>b.score-a.score||a.action.id-b.action.id);
 const pick=beginner(s)&&candidates.length>1&&decisionRoll(s,side,3101)<.30?1:0;
 if(candidates.length&&actMutable(s,side,candidates[pick].action))return;
 cpuMove(s,side);
}
function step(s){
 s.time+=STEP;for(let i=0;i<2;i++)s.charges[i]=r3(Math.min(100,s.charges[i]+CHARGE_RATE*STEP/1000));
 for(const u of s.units){if(u.guard&&u.guard.until<=s.time)u.guard=null;if(u.shield&&u.shield.until<=s.time)u.shield=null;}
 moveUnits(s);impacts(s);resetDummies(s);for(const u of s.units)if(u.parry&&u.parry.until<=s.time){u.parry=null;event(s,'parry-expired',{actor:u.id,side:u.side});}checkWinner(s);if(s.winner!==null)return;
 // Specials/dodges obey the same exact public preview rules. No hidden CPU speed.
 for(const side of s.cpuSides){if(s.nextCPU[side]<=s.time){s.nextCPU[side]=s.time+cpuDifficulties[difficulty(s)].decisionMs;cpuAct(s,side);}}
 basicFire(s);
}
function tick(s,dtMs){
 if(!valid(s)||!finite(dtMs)||dtMs<0)return null;if(s.winner!==null||dtMs===0)return s;
 const n=copy(s);n.carry=r3(n.carry+Math.min(dtMs,1000));while(n.carry>=STEP&&n.winner===null){n.carry=r3(n.carry-STEP);step(n);}if(n.winner!==null)n.carry=0;return n;
}
window.FormationsActionClocks290=Object.freeze({create,valid,act,tick,preview,skills,difficulty,moveRate,effectiveConfig,config,profiles,find,living,distance:dist,predictedPosition,attackContains,winner:s=>s?.winner??null});
})();
