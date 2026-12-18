/* Milestone 11: local UI sounds and reward cues; no mechanics or saved state. */
(()=>{
 const names=new Set(['select-merge','select-add','select-trim','select-split','merge','add','trim','split','gold','platinum','formation','architect','victory']);
 const cache=new Map(),voices=window.FormationsSampleVoices||(window.FormationsSampleVoices=new Set()),pending=new WeakMap();let last={name:'',at:0};
 const audible=()=>av.sfx&&!document.hidden&&ac&&ac.state==='running'&&sfxBus;
 const file=name=>'sfx/reward/'+name+'.wav';
 function load(name){
  if(!ac)return Promise.resolve(null);
  if(!cache.has(name))cache.set(name,fetch(file(name)).then(r=>{if(!r.ok)throw Error('cue');return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).catch(()=>{cache.delete(name);return null}));
  return cache.get(name);
 }
 function cue(name,gesture=false){
  if(!names.has(name))return;
  const now=performance.now();if(last.name===name&&now-last.at<95)return;last={name,at:now};
  if(!av.sfx||document.hidden)return;
  if(gesture&&!audible())unlockAudio();if(!ac||!sfxBus)return;
  load(name).then(buffer=>{
   if(!audible()||performance.now()-now>500)return;
   if(!buffer){oldFx(name==='victory'?'victory':name==='platinum'||name==='gold'?'level':'click');return;}
   if(voices.size>=3){const a=voices.values().next().value;voices.delete(a);try{a.g.gain.setTargetAtTime(0,ac.currentTime,.03);a.s.stop(ac.currentTime+.15)}catch{}}
   const s=ac.createBufferSource(),g=ac.createGain(),v={s,g};s.buffer=buffer;
   g.gain.value=name.startsWith('select-')?.32:.58;s.connect(g);g.connect(sfxBus);voices.add(v);
   s.onended=()=>{voices.delete(v);s.disconnect();g.disconnect()};s.start();
  }).catch(()=>{});
 }
 function classify(m){
  if(!m)return null;
  if(m.act==='adjustshape')return m.delta>0?'add':'trim';
  if(['shopcombine','partycombine','colormix','shoparmymerge','merge'].includes(m.act))return 'merge';
  if(['colorsplit','splitrandom','split'].includes(m.act))return 'split';
  if(m.act==='architectpower'||m.act==='architectchoose')return 'architect';
  return null; // evolution already signaled by the replay/render hook
 }
 function view(){try{return f77&&f86View()}catch{return null}}
 function feedback(name){
  const root=document.querySelector('.f91board');if(root){
   root.dataset.f11Cue=name;
   const el=name==='architect'?root.querySelector('.a07-avatar'):root.querySelector('.f189title');
   if(el){el.classList.remove('f11-reward-pulse');void el.offsetWidth;el.classList.add('f11-reward-pulse');}
  }
  cue(name,true);
 }
 const mode=f91Mode;
 f91Mode=function(name){const r=mode.apply(this,arguments);if(f77?.toolMode===name&&names.has('select-'+name))cue('select-'+name,true);return r;};
 const send=f86Send,render=f77Render;
 f86Send=function(m){
  const d=f77,v=view(),name=classify(m);
  if(!d||!name||v?.phase!=='recruit')return send.apply(this,arguments);
  const isHost=f77Host();
  if(!isHost)pending.set(d,{name,act:m.act,round:v.round,match:v.id,total:v.me.buildLog?.total||0,arch:JSON.stringify(v.me.architect06||null),at:performance.now()});
  const ok=send.apply(this,arguments);
  if(ok===false)pending.delete(d);
  else if(isHost&&ok===true)feedback(name);
  return ok;
 };
 f77Render=function(){
  const r=render.apply(this,arguments),d=f77,v=view(),p=d&&pending.get(d);
  if(!p||!v)return r;
  if(p.match!==v.id||p.round!==v.round||v.phase!=='recruit'||performance.now()-p.at>3500){pending.delete(d);return r;}
  const log=v.me.buildLog,accepted=p.name==='architect'?JSON.stringify(v.me.architect06||null)!==p.arch:(log?.total||0)>p.total&&log?.events?.at(-1)?.action===p.act;
  if(accepted){pending.delete(d);feedback(p.name);}return r;
 };
 const oldSound=f78Sound,oldFx=fxSound;
 f78Sound=function(e){
  if(e?.kind==='evolution'){cue(e.platinum?'platinum':'gold');return;}
  if(e?.kind==='formation'){cue('formation');return;}
  return oldSound.apply(this,arguments);
 };
 fxSound=function(id){
  if(id==='victory'&&f77&&screen==='Formations'){cue('victory');return;}
  return oldFx.apply(this,arguments);
 };
 window.FormationsRewardAudio=Object.freeze({classify,file,preview:name=>cue(name,true),names:Object.freeze([...names]),last:()=>({...last})});
})();
