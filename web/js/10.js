
// v2.91: presentation-only feedback. No combat RNG, stats or timing changes.
(()=>{
const audible=()=>ac&&ac.state==='running'&&av.sfx&&!document.hidden&&sfxBus;
const motion=()=>av.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastSupport=-Infinity,lastHit=-Infinity,lastChime=-Infinity;
function notes(seq,t=ac.currentTime+.008){for(const [n,off,dur,vol,type] of seq)tone(n,t+off,dur,vol,type,sfxBus);}
function supportSound(event){if(!audible())return;const now=ac.currentTime;if(now-lastSupport<.16)return;lastSupport=now;const items=event.support||[];if(items.some(x=>x.resurrection||x.revived))notes([[60,0,.18,.09,'sine'],[72,.045,.24,.08,'triangle'],[84,.09,.32,.075,'sine']]);else if(items.some(x=>x.heal>0))notes([[69,0,.13,.065,'sine'],[76,.045,.2,.06,'sine']]);else if(items.length)notes([[57,0,.10,.038,'sine'],[64,.035,.14,.035,'sine']]);}
function attackSound(e){if(!audible())return;const t=ac.currentTime;if(t-lastHit<.047)return;lastHit=t;const root=[48,53,55,60,52,57,69,40,60,64,67,72,76,63,58,61,54,50,66,69,43,55][e.co]??55;
 if(!(e.damage>0))notes([[42,0,.085,.16,'triangle'],[66,.016,.085,.06,'triangle']]);
 else if(e.damageType==='magic')notes([[root+12,0,.105,.095,'sine'],[root+19,.024,.14,.065,'triangle'],[root+24,.045,.13,.045,'sine']]);
 else if(e.damageType==='mixed')notes([[root,0,.09,.10,'triangle'],[root+12,.025,.12,.085,'sine'],[root+19,.046,.13,.045,'triangle']]);
 else notes([[root-12,0,.075,.15,'triangle'],[root,.016,.085,.105,'triangle'],[36,.04,.10,.115,'sine']]);
 if(e.shapeFX?.some(x=>x.kind==='chain'||x.kind==='ricochet'))notes([[root+24,.04,.07,.055,'triangle'],[root+19,.072,.08,.045,'sine']]);
 if(e.counter>0)notes([[43,.065,.09,.08,'triangle']]);else if(e.blockedCounter>0)notes([[76,.055,.10,.045,'sine']]);
 if(e.killed||e.counterKilled||e.extra?.some(x=>x.killed))notes([[36,.065,.18,.15,'sine'],[29,.095,.23,.065,'triangle']]);
 if(e.support?.length)supportSound(e);
}
const oldSound=f78Sound;f78Sound=function(e){if(e?.kind==='attack')return attackSound(e);if(e?.kind==='support')return supportSound(e);if(e?.kind==='evolution'){if(!audible())return;return notes(e.platinum?[[43,0,.32,.09,'sine'],[67,.045,.24,.085,'triangle'],[74,.10,.26,.075,'sine'],[79,.16,.36,.07,'sine'],[86,.22,.42,.06,'sine']]:[[48,0,.18,.09,'triangle'],[64,.045,.17,.075,'triangle'],[72,.10,.30,.08,'sine'],[76,.14,.30,.06,'sine']]);}return oldSound(e);};
// Both Pure Arena and Speed replay call this presentation hook.
const oldVisual=p241Visual;p241Visual=function(el,event,delay=160){if(!event||!el?.isConnected)return;const arena=el.querySelector('.f78arena')||el.querySelector('.p241replay-arena');if(!arena)return;const speed=arena.classList.contains('p241replay-arena');if(speed){if(event.kind==='attack')attackSound(event);else if(event.kind==='support')supportSound(event);else if(event.kind==='formation'&&event.groups?.some(x=>x.length))f78Sound(event);}if(!motion())return;oldVisual(el,event,delay);
 const bounds=arena.getBoundingClientRect();if(!bounds.width||!bounds.height)return;const ms=Math.max(45,Math.min(420,delay*.76));
 const point=id=>{const node=arena.querySelector(`[data-unit="${id}"]`);if(!node)return null;const r=node.getBoundingClientRect();return {node,x:r.left+r.width/2-bounds.left,y:r.top+r.height/2-bounds.top};};
 const burst=(id,kind,label)=>{const p=point(id);if(!p)return;const fx=document.createElement('span');fx.className='p291-burst '+kind;fx.style.cssText=`left:${p.x}px;top:${p.y}px;--p291-ms:${ms}ms`;fx.setAttribute('aria-hidden','true');if(label){const t=document.createElement('b');t.textContent=label;fx.append(t);}for(let j=0;j<(kind==='ko'?6:4);j++){const i=document.createElement('i');i.style.setProperty('--r',j*360/(kind==='ko'?6:4)+'deg');fx.append(i);}arena.append(fx);setTimeout(()=>fx.remove(),ms+30);};
 if(event.kind==='attack'){
   const kind=event.damage>0?(event.damageType==='magic'?'magic':event.damageType==='mixed'?'mixed':'physical'):'block';burst(event.to,kind,speed?(event.damage>0?'−'+event.damage:'BLOCK'):null);
   if(event.killed)burst(event.to,'ko','KO');if(event.counterKilled)burst(event.from,'ko','KO');
   for(const x of event.extra||[]){if(x.killed)burst(x.id,'ko','KO');else if(speed&&x.damage>0)burst(x.id,'mixed','−'+x.damage);}
   if(speed&&event.counter>0&&!event.counterKilled)burst(event.from,'physical','−'+event.counter);
 }else if(event.kind==='formation'){const ids=new Set((event.groups||[]).flatMap(g=>g.flatMap(x=>x.ids||[])));for(const id of ids)burst(id,'formation');}
 if(event.kind==='support'||event.kind==='attack'){const seen=new Set();for(const x of event.support||[]){if(seen.has(x.id))continue;seen.add(x.id);if(x.resurrection||x.revived)burst(x.id,'heal',speed?'REVIVE':null);else if(x.heal>0)burst(x.id,'heal',speed?'+'+x.heal:null);else if(x.buff>0)burst(x.id,'buff');}}
};
const oldFX=f78BattleFX;f78BattleFX=function(el,e,delay){oldFX(el,e,delay);if(!e)return;if(e.kind==='support')supportSound(e);const arena=el.querySelector('.f78arena'),log=arena?.querySelector('.f78combatlog');if(!log)return;log.title=log.textContent;arena.dataset.p291Event=e.kind==='attack'?(e.damage>0?(e.damageType||'physical'):'block'):e.kind;if(e.kind==='attack'){const type=e.damageType==='magic'?'MAGIC':e.damageType==='mixed'?'MIXED':'PHYSICAL';log.dataset.p291Type=e.damage>0?type:'BLOCKED';}else if(e.kind==='support'){log.dataset.p291Type='SUPPORT';}else if(e.kind==='formation'){log.dataset.p291Type='FORMATION';}};
// Keep rows aligned when recruits die, and add an explicit surviving-HP summary.
const oldDraw=f78BattleDraw;f78BattleDraw=function(el,frame,side){oldDraw(el,frame,side);const arena=el.querySelector('.f78arena');if(!arena)return;const lanes=arena.querySelectorAll('.f78lane');if(frame.event?.kind==='formation'||!el.p291Initial||el.p291Round!==f77?.animId){el.p291Initial=frame.b.map(team=>team.map(u=>({id:u.id,max:u.max||u.h})));el.p291Round=f77?.animId;}for(let j=0;j<lanes.length;j++){const idx=j===0?1-side:side,team=frame.b[idx]||[],lane=lanes[j],initial=el.p291Initial[idx]||[],row=lane.querySelector('.f77units');if(row&&initial.length){row.style.gridTemplateColumns=`repeat(${initial.length},minmax(0,1fr))`;for(const u of team){const tile=row.querySelector(`[data-unit="${u.id}"]`),slot=initial.findIndex(x=>x.id===u.id);if(tile&&slot>=0){tile.style.gridColumn=String(slot+1);tile.style.gridRow='1';}}}const label=lane.querySelector('small');if(!label)continue;const meter=document.createElement('span');meter.className='p291-teamhp';const hp=team.reduce((s,u)=>s+Math.max(0,u.h),0),max=initial.reduce((s,u)=>s+u.max,0)||1;meter.style.setProperty('--pct',Math.min(100,hp/max*100)+'%');meter.textContent=`${team.length}/${initial.length} · ${Math.round(hp).toLocaleString()} HP`;meter.title=`Remaining health: ${Math.round(hp)} of ${Math.round(max)}`;label.append(meter);}};
// Recruitment sound only for accepted local actions (not CPU planning or redraws).
const oldAction=f77Action;f77Action=function(g,side,m){const ok=oldAction(g,side,m);if(!ok||!audible()||!f77||f77.g!==g||f77.side!==side)return ok;const t=ac.currentTime;if(t-lastChime<.065)return ok;lastChime=t;switch(m.act){case 'buy':case 'buyheld':notes([[67,0,.10,.08,'triangle'],[79,.04,.13,.055,'sine']]);break;case 'sell':notes([[76,0,.09,.06,'triangle'],[64,.05,.12,.07,'sine']]);break;case 'roll':notes([[52,0,.07,.065,'triangle'],[59,.045,.09,.065,'triangle']]);break;case 'tier':notes([[55,0,.17,.095,'triangle'],[67,.065,.2,.08,'sine'],[74,.13,.26,.06,'sine']]);break;case 'flipteam':notes([[60,0,.13,.08,'sine'],[48,.05,.13,.07,'triangle']]);break;case 'shoparmymerge':case 'colorsplit':case 'merge':case 'trim':case 'add':notes([[62,0,.09,.075,'triangle'],[69,.042,.13,.06,'sine']]);break;}return ok;};
})();

