/* Milestone 10: replay presentation only. Read recorded events; never change
   damage, simulation state, replay cadence, recruit layout, or multiplayer. */
(()=>{
 'use strict';
 const oldDraw=f78BattleDraw,oldFX=f78BattleFX;
 const number=n=>Number.isFinite(Number(n))?String(Math.round(Number(n)*10)/10):'0';
 const motion=()=>av.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tile=(arena,id)=>[...arena.querySelectorAll('.f86tile[data-unit]')].find(n=>n.dataset.unit===String(id));
 function outcomes(e){
  const map=new Map();
  const push=(id,kind,value)=>{if(id==null)return;const a=map.get(id)||[];a.push({kind,value});map.set(id,a);};
  if(e.kind==='attack'){
   push(e.to,e.damage>0?'hit':'block',e.damage>0?'−'+number(e.damage):'BLOCK');
   if(e.killed)push(e.to,'ko','KO');
   if(e.counter>0)push(e.from,'counter','COUNTER −'+number(e.counter));
   else if(e.blockedCounter>0)push(e.from,'block','COUNTER BLOCKED');
   if(e.counterKilled)push(e.from,'ko','KO');
   for(const x of e.extra||[]){if(x.damage>0)push(x.id,'splash','−'+number(x.damage));if(x.killed)push(x.id,'ko','KO');}
  }
  if(e.kind==='attack'||e.kind==='support')for(const x of e.support||[]){
   if(x.resurrection||x.revived)push(x.id,'revive','REVIVE');
   else if(x.heal>0)push(x.id,'heal','+'+number(x.heal));
   else if(x.buff>0)push(x.id,'buff','BUFF');
  }
  return map;
 }
 function numberSize(value){const n=Math.abs(Number(String(value).replace(/[^0-9.]/g,'')))||0;return Math.min(31,11+5.2*Math.log10(1+n));}
 function label(arena,id,entries,ms){
  const target=tile(arena,id);if(!target)return;
  target.querySelector('.f10-outcome')?.remove();
  const group=document.createElement('span');group.className='f10-outcome';group.setAttribute('aria-hidden','true');const art=target.querySelector('svg'),tr=target.getBoundingClientRect(),ar=art?.getBoundingClientRect();group.style.top=Math.max(0,ar?ar.top-tr.top:0)+'px';group.style.bottom='auto';
  const unique=new Set();
  for(const e of entries){if(unique.has(e.kind+e.value))continue;unique.add(e.kind+e.value);const b=document.createElement('span');b.className='f10-result f10-'+e.kind;b.textContent=e.value;if(['hit','splash','counter','heal'].includes(e.kind))b.style.setProperty('--f20-number-size',numberSize(e.value)+'px');group.append(b);}
  const priority=['ko','revive','block','hit','counter','splash','heal','buff'].find(k=>entries.some(e=>e.kind===k));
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
  for(const [id,entries] of rows)label(arena,id,entries,ms);
  return result;
 };
 window.FormationsCombatReadability=Object.freeze({outcomes,numberSize});
})();
