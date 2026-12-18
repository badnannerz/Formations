/* Confirmed local recruit feedback. No simulation, saves or network changes. */
(()=>{
 const pending=new WeakMap(),cache=new Map(),voices=window.FormationsSampleVoices||(window.FormationsSampleVoices=new Set());let serial=0;
 const role=u=>p245Off(u)?'off':'def';
 const file=u=>'sfx/recruit/'+role(u)+'-'+p241Corner(u)+'.wav';
 function load(u){
  const p=file(u);if(!ac)return Promise.resolve(null);
  if(!cache.has(p))cache.set(p,fetch(p).then(r=>{if(!r.ok)throw Error('Recruit cue missing');return r.arrayBuffer();}).then(b=>ac.decodeAudioData(b)).catch(()=>{cache.delete(p);return null;}));
  return cache.get(p);
 }
 function sound(u){
  if(!av.sfx||document.hidden)return;
  if(!ac||ac.state!=='running')unlockAudio();
  if(!ac||!sfxBus)return;const t=performance.now();
  load(u).then(buffer=>{
   if(!av.sfx||document.hidden||ac.state!=='running'||performance.now()-t>550)return;
   if(!buffer){fxSound(role(u)==='off'?'attack':'guard');return;}
   if(voices.size>=3){const old=voices.values().next().value;voices.delete(old);try{old.g.gain.setTargetAtTime(0,ac.currentTime,.025);old.s.stop(ac.currentTime+.12);}catch{}}
   const s=ac.createBufferSource(),g=ac.createGain(),v={s,g};s.buffer=buffer;g.gain.value=.55;s.connect(g);g.connect(sfxBus);voices.add(v);
   s.onended=()=>{voices.delete(v);s.disconnect();g.disconnect();};s.start();
  }).catch(()=>{});
 }
 const ns='http://www.w3.org/2000/svg';
 function el(tag,attrs={}){const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);return x;}
 function flash(u,tile){
  const svg=tile?.querySelector('svg'),art=svg?.querySelector('g[fill][stroke]');if(!art)return;
  svg.querySelector('.f09-recruit-cue')?.remove();
  const kind=role(u),id='f09-mask-'+(++serial);
  const g=el('g',{class:'f09-recruit-cue f09-'+kind,'pointer-events':'none','aria-hidden':'true'});
  const clone=cls=>{const q=art.cloneNode(true);q.setAttribute('class',cls);q.setAttribute('fill','none');q.setAttribute('stroke','currentColor');q.setAttribute('stroke-width','2.6');q.setAttribute('stroke-linejoin','round');return q;};
  g.append(clone('f09-cue-outline'));
  const mask=el('mask',{id,maskUnits:'userSpaceOnUse',x:-8,y:-8,width:64,height:64});
  mask.append(el('rect',{class:'f09-cue-sweep',x:-8,y:-12,width:64,height:9,fill:'white'}));g.append(mask);
  const shine=clone('f09-cue-shine');shine.setAttribute('mask','url(#'+id+')');g.append(shine);
  const icon=el('g',{class:'f09-cue-symbol',transform:'translate(32 1)',stroke:'currentColor','stroke-width':'1.5','stroke-linejoin':'round','stroke-linecap':'round'});
  icon.append(el('rect',{x:0,y:0,width:15,height:15,rx:3,fill:'#081119',stroke:'none'}));
  if(kind==='def')icon.append(el('path',{d:'M7.5 2 12 4V8Q12 11 7.5 13Q3 11 3 8V4Z',fill:'none'}));
  else {icon.append(el('path',{d:'M3 12 10 5 13 2 12 6 5 13 M3 8 7 12 M2 13 4 11',fill:'none'}));icon.append(el('path',{class:'f09-tip',d:'M11 0V4 M9 2H13',stroke:'#fff'}));}
  g.append(icon);svg.append(g);tile.dataset.f09Purchased=kind;
  setTimeout(()=>{g.remove();if(!svg.querySelector('.f09-recruit-cue'))delete tile.dataset.f09Purchased;},1150);
 }
 function view(){try{return f77&&f86View();}catch{return null;}}
 function finish(d){
  const list=pending.get(d),v=view();if(!list||!v)return;
  for(const [id,q] of list){
   if(v.id!==q.match||v.round!==q.round||v.phase!=='recruit'||performance.now()-q.at>3500){list.delete(id);continue;}
   let dest=id,found=v.me.board.some(u=>u.id===id);
   if(!found&&v.me.fusionRound===v.round){for(const e of v.me.fusionEvents||[])if(e.trio?.some(u=>u.id===dest)){dest=e.id;found=true;}}
   if(!found)continue;
   list.delete(id);const target=document.querySelector('.f86 [data-zone="party"][data-unit="'+dest+'"]');
   flash(q.unit,target);sound(q.unit);
  }
 }
 const send=f86Send,render=f77Render;
 f86Send=function(m){
  const d=f77,v=view(),p=v?.me,action=m?.act;
  const u=['buy','buyat'].includes(action)?p?.shop?.[m.i]:['buyheld','heldat'].includes(action)?p?.held:null;
  if(!d||!u||v.phase!=='recruit')return send.apply(this,arguments);
  if(!pending.has(d))pending.set(d,new Map());const list=pending.get(d);
  list.set(u.id,{unit:{...u},match:v.id,round:v.round,at:performance.now()});
  if(av.sfx&&!document.hidden){if(!ac||ac.state!=='running')unlockAudio();load(u);}
  const ok=send.apply(this,arguments);
  if(ok===false)list.delete(u.id);else finish(d);
  return ok;
 };
 f77Render=function(){const r=render.apply(this,arguments);if(f77)finish(f77);return r;};
 window.FormationsRecruitFeedback=Object.freeze({role,file,preview:(corner,defensive=false)=>{const u={sh:F83_CORNERS.indexOf(corner)};if(u.sh<0)return;u.flip245=p245Off(u)===defensive;sound(u)}});
})();
