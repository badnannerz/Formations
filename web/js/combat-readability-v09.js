/* Milestone 10: replay presentation only. Read recorded events; never change
   damage, simulation state, replay cadence, recruit layout, or multiplayer. */
(()=>{
 'use strict';
 const oldDraw=f78BattleDraw,oldFX=f78BattleFX;
 const number=n=>Number.isFinite(Number(n))?String(Math.round(Number(n)*10)/10):'0';
 const motion=()=>av.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tile=(arena,id)=>[...arena.querySelectorAll('.f86tile[data-unit]')].find(n=>n.dataset.unit===String(id));
 function outcomes(e){
  const map=new Map(),marks=e.shapeFX||[];
  const push=(id,kind,amount,tag='',sign='−')=>{if(id==null)return;const a=map.get(id)||[];const prev=a.find(x=>x.kind===kind&&x.tag===tag&&x.sign===sign);if(prev&&typeof amount==='number')prev.amount+=amount;else if(!prev) a.push({kind,amount,tag,sign});map.set(id,a);};
  if(e.kind==='attack'){
   push(e.to,e.damage>0?'hit':'block',e.damage>0?e.damage:'0 damage',marks.some(x=>x.kind==='execute131')?'EXECUTE':marks.some(x=>x.kind==='flurry')?'FLURRY':'');
   if(e.killed)push(e.to,'ko','KO');
   if(e.counter>0)push(e.from,'counter',e.counter,'COUNTER');
   else if(e.blockedCounter>0)push(e.from,'block','BLOCKED','COUNTER');
   if(e.counterKilled)push(e.from,'ko','KO');
   for(const x of e.extra||[]){const tag=x.shapeCollateral?(marks.some(m=>m.kind==='chain'&&m.to===x.id)?'CHAIN':marks.some(m=>m.kind==='ricochet'&&m.to===x.id)?'RICOCHET':'SHAPE'):'SPLASH';if(x.damage>0)push(x.id,'splash',x.damage,tag);if(x.killed)push(x.id,'ko','KO');}
   for(const x of marks){if(x.kind==='guardian130'&&x.damage>0){push(x.to,'guard',x.damage,'GUARD');if(x.killed)push(x.to,'ko','KO');}if(x.kind==='moon130'&&x.prevented>0)push(x.to,'prevent',x.prevented,'MOON','');if(x.kind==='bastion'&&x.prevented>0)push(x.to,'prevent',x.prevented,'BASTION','');if(x.kind==='square'&&x.prevented>0)push(x.to,'prevent',x.prevented,'BULWARK','');}
  }
  if(e.kind==='attack'||e.kind==='support')for(const x of e.support||[]){if(x.resurrection||x.revived)push(x.id,'revive','REVIVE');else if(x.heal>0)push(x.id,'heal',x.heal,'','+');else if(x.buff>0)push(x.id,'buff','BUFF');}
  for(const a of map.values())for(const x of a){x.value=typeof x.amount==='number'?x.sign+number(x.amount)+(x.kind==='prevent'?' saved':''):x.amount;}
  return map;
 }
 function cues(e){const m=e?.shapeFX||[],has=k=>m.some(x=>x.kind===k),out=[];if(e?.kind!=='attack')return out;const first=m.find(x=>x.kind==='rush');if(first?.rate>0)out.push('FIRST STRIKE +'+Math.round(first.rate*100)+'%');else if(first&&!e.strikeIndex)out.push('RUSH');if(has('triangle'))out.push('EMPOWER');if(/(?:^| · )TAUNT!/.test(e.name||''))out.push('TAUNT');if(has('flurry'))out.push('FLURRY');if((e.strikeCount||1)>1)out.push(`${e.strikeIndex+1}/${e.strikeCount}`);if(has('vamp'))out.push('BLOOD LINK');if(has('chain'))out.push('CHAIN ×'+m.filter(x=>x.kind==='chain').length);if(has('ricochet'))out.push('RICOCHET');if(has('execute131'))out.push('EXECUTE');if(m.some(x=>x.kind==='moon130'&&x.prevented>0))out.push('MOON');if(m.some(x=>x.kind==='guardian130'&&x.damage>0))out.push('GUARD');if(m.some(x=>x.kind==='bastion'&&x.prevented>0))out.push('BASTION');if(m.some(x=>x.kind==='square'&&x.prevented>0))out.push('BULWARK');return out;}
 function setLog(arena,e){const log=arena.querySelector('.f78combatlog');if(!log)return;log.querySelector('.f133-cues')?.remove();const c=cues(e);if(!c.length)return;const span=document.createElement('small');span.className='f133-cues';span.textContent=c.join(' · ');log.prepend(span);}
 function writeNumber(b,e){b.textContent='';if(e.tag){const tag=document.createElement('small');tag.className='f133-tag';tag.textContent=e.tag;b.append(tag);}b.append(document.createTextNode(e.value));if(['hit','splash','guard','counter','heal','prevent'].includes(e.kind))b.style.setProperty('--f20-number-size',numberSize(e.value)+'px');}
 function numberSize(value){const n=Math.abs(Number(String(value).replace(/[^0-9.]/g,'')))||0;return Math.min(31,11+5.2*Math.log10(1+n));}
 function label(arena,id,entries,ms){
  const target=tile(arena,id);if(!target)return;
  target.querySelector('.f10-outcome')?.remove();
  const group=document.createElement('span');group.className='f10-outcome';group.setAttribute('aria-hidden','true');const art=target.querySelector('svg'),tr=target.getBoundingClientRect(),ar=art?.getBoundingClientRect();group.style.top=Math.max(0,ar?ar.top-tr.top:0)+'px';group.style.bottom='auto';
  const unique=new Set();
  for(const e of entries){if(unique.has(e.kind+e.tag+e.value))continue;unique.add(e.kind+e.tag+e.value);const b=document.createElement('span');b.className='f10-result f10-'+e.kind;writeNumber(b,e);group.append(b);}
  const priority=['ko','revive','guard','prevent','block','hit','counter','splash','heal','buff'].find(k=>entries.some(e=>e.kind===k));
  target.dataset.f10Impact=priority;target.style.setProperty('--f10-ms',ms+'ms');
  target.append(group);
 }
 function hpbar(arena,frame){
  for(const u of frame.b.flat()){
   const t=tile(arena,u.id);if(!t)continue;const health=Math.max(0,Number(u.h)||0),max=Math.max(health,Number(u.max)||0,1);
   const m=document.createElement('span');m.className='f10-unit-health';m.style.setProperty('--f10-hp',Math.min(100,100*health/max)+'%');m.setAttribute('aria-hidden','true');
   t.append(m);
  }
 }
 f78BattleDraw=function(el,frame,side){
  const result=oldDraw.apply(this,arguments),arena=el.querySelector('.f78arena');
  if(arena&&Array.isArray(frame.b)){arena.classList.add('f10-readable');hpbar(arena,frame);}
  return result;
 };
 f78BattleFX=function(el,e,delay){
  const result=oldFX.apply(this,arguments),arena=el.querySelector('.f78arena');
  if(!arena||!e||!['attack','support'].includes(e.kind))return result;
  arena.classList.add('f10-readable');arena.classList.toggle('f10-static',!motion());
  const ms=Math.max(75,Math.min(420,(Number(delay)||160)*.76));
  for(const t of arena.querySelectorAll('[data-f10-impact]')){delete t.dataset.f10Impact;t.querySelector('.f10-outcome')?.remove();}
  const rows=outcomes(e);
  // Replace duplicate generic HIT/BLOCK/KO overlays, but retain shape projectiles,
  // detailed ability log (including taunt/parry), and existing sound.
  arena.querySelectorAll('.f78damage,.p291-burst>b').forEach(n=>n.remove());
  arena.querySelectorAll('.f86target .f86mark').forEach(n=>n.remove());
  for(const [id,entries] of rows)label(arena,id,entries,ms);setLog(arena,e);
  return result;
 };
 window.FormationsCombatReadability=Object.freeze({outcomes,numberSize,cues,setLog,writeNumber});
})();
