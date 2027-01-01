/* Full gameplay audio: reuse the original soundtrack-derived samples, with
 immediate synthesized fallback. No new audio downloads, mechanics or save changes. */
(()=>{
 'use strict';
 const specs={
  attack:['recruit/off-1',1.35,.12,1.45,[55,43]],defend:['recruit/def-2',1.1,.15,1.35,[43,55]],
  block:['recruit/def-4',1.6,.13,1.5,[48,67]],counter:['recruit/off-3',.86,.12,1.25,[43,55]],
  splash:['recruit/off-7',1.6,.17,1.25,[67,79]],heal:['reward/add',1.32,.24,1.15,[69,76]],
  buff:['reward/architect',1.45,.21,1.15,[60,72]],revive:['reward/platinum',1.25,.43,1.25,[60,72,84]],
  ko:['recruit/def-10',.67,.25,1.5,[36,29]],tier:['reward/gold',.86,.85,1.35,[55,67,74,79]],
  roll:['reward/select-split',1.6,.20,1.1,[52,59]],freeze:['recruit/def-2',1.55,.35,1.2,[72,84]],
  unfreeze:['reward/trim',1.45,.23,1.1,[79,67]],sell:['reward/trim',1.2,.25,1.2,[76,64]],
  hold:['reward/select-merge',1.35,.18,1.1,[64,71]],move:['reward/select-add',1.7,.11,.95,[60]],
  flip:['reward/split',1.25,.37,1.2,[60,48]],shield:['recruit/def-4',.95,.29,1.25,[48,60]],
  ready:['reward/formation',1.4,.32,1.25,[48,55,67]],round:['reward/formation',.95,.4,1.15,[55,67]],
  loss:['recruit/def-10',.76,.42,1.15,[55,48,43]],click:['reward/select-add',1.8,.10,.8,[72]],
  reject:['reward/select-trim',.76,.12,.85,[48]],select:['reward/select-merge',1.6,.13,.8,[64]],
  hop:[null,1,.12,.1,[]],auto:['reward/select-add',1.2,.22,1,[60,67]],rematch:['reward/add',1.2,.38,1.1,[60,67,72]]
 };
 const cache=new Map(),buffers=new Map(),voices=new Set(),recent=new Map(),events=new WeakMap(),pending=new WeakMap(),rounds=new WeakMap();
 const counters={}, stats={sample:0,fallback:0};let lastTier=null;
 const enabled=()=>av.sfx&&av.effectsMix>0&&av.volume>0&&!document.hidden;
 const running=()=>enabled()&&ac?.state==='running'&&sfxBus;
 function load(file){if(!ac)return Promise.resolve(null);if(!cache.has(file))cache.set(file,fetch('sfx/'+file+'.wav').then(r=>{if(!r.ok)throw Error('cue');return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).then(b=>{buffers.set(file,b);return b}).catch(()=>{cache.delete(file);return null}));return cache.get(file);}
 function warm(){if(!enabled()||!ac)return;for(const file of new Set(Object.values(specs).map(x=>x[0]).filter(Boolean)))load(file);}
 function output(name,pitch=1){
  if(!running()||!Object.hasOwn(specs,name))return false;
  const [file,rate,length,gain,notes]=specs[name],t=ac.currentTime,b= buffers.get(file);
  counters[name]=(counters[name]||0)+1;
  // Original nonmusical Expedition hop: one short soft sine pop with a rounded envelope.
  if(name==='hop'){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(420*pitch,t);o.frequency.exponentialRampToValueAtTime(270*pitch,t+.105);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.11,t+.016);g.gain.exponentialRampToValueAtTime(.0001,t+.125);o.connect(g);g.connect(sfxBus);o.onended=()=>{o.disconnect();g.disconnect();};o.start(t);o.stop(t+.13);return true;}
  if(!b){stats.fallback++;load(file);for(let i=0;i<notes.length;i++)tone(notes[i]+Math.round(12*Math.log2(pitch)),t+.006+i*.055,Math.min(.23,length+.065),name==='click'?.22:.48,'triangle',sfxBus);return true;}
  stats.sample++;
  while(voices.size>=4){const q=voices.values().next().value;voices.delete(q);try{q.g.gain.setTargetAtTime(0,t,.012);q.s.stop(t+.05)}catch{}}
  const s=ac.createBufferSource(),g=ac.createGain(),q={s,g};s.buffer=b;s.playbackRate.value=rate*pitch;
  const duration=Math.min(length,b.duration/s.playbackRate.value);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(gain,t+.008);
  g.gain.setValueAtTime(gain,t+Math.max(.009,duration-.035));g.gain.linearRampToValueAtTime(.0001,t+duration);
  s.connect(g);g.connect(sfxBus);voices.add(q);s.onended=()=>{voices.delete(q);s.disconnect();g.disconnect()};
  s.start(t);s.stop(t+duration+.008);return true;
 }
 // A tiny original nonmusical tactile cue for committed local Team Fight basics only.
 // Uses the existing shared SFX bus; never creates/resumes an AudioContext by itself.
 function bridgeImpact(shield=false){
  if(!running())return false;
  const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),duration=shield?.065:.075;
  o.type=shield?'sine':'triangle';o.frequency.setValueAtTime(shield?1450:780,t);
  o.frequency.exponentialRampToValueAtTime(shield?850:380,t+duration-.005);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(shield?.27:.31,t+.006);
  g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  o.connect(g);g.connect(sfxBus);o.onended=()=>{o.disconnect();g.disconnect();};o.start(t);o.stop(t+duration+.003);
  const key=shield?'bridge-shield':'bridge-hit';counters[key]=(counters[key]||0)+1;return true;
 }
 function cue(name,pitch=1,gesture=false){
  if(!enabled()||!Object.hasOwn(specs,name))return;
  const now=performance.now(),min=['attack','defend','block','counter','splash','heal','buff','ko'].includes(name)?42:85;
  if(now-(recent.get(name)??-Infinity)<min)return;recent.set(name,now);
  if(running()){output(name,pitch);return;}
  if(gesture){unlockAudio();if(ac){warm();ac.resume().then(()=>{if(performance.now()-now<350)output(name,pitch)}).catch(()=>{});}}
 }
 function battle(e){if(!e||!['attack','support'].includes(e.kind)||!enabled())return;
  const now=performance.now();if(now-(events.get(e)??-Infinity)<35)return;events.set(e,now);
  if(e.kind==='attack'&&window.FormationsBattle108){window.FormationsBattle108.impactSound(e);return;}
  if(e.kind==='attack'){
   const c=F83_CORNERS[e.sh]||1,pitch=2**(((c-1)%5-2)/12);
   cue(e.damage>0?(c===10||c%2?'attack':'defend'):'block',pitch);
   if(e.counter>0)cue('counter');else if(e.blockedCounter>0)cue('block',1.12);
   if(e.extra?.some(x=>x.damage>0)||e.shapeFX?.some(x=>['chain','ricochet'].includes(x.kind)))cue('splash',pitch);
   if(e.killed||e.counterKilled||e.extra?.some(x=>x.killed))cue('ko');
  }
  const support=e.support||[];if(support.some(x=>x.resurrection||x.revived))cue('revive');
  if(support.some(x=>x.heal>0))cue('heal');if(support.some(x=>x.buff>0))cue('buff');
 }
 const actions={tier:'tier',roll:'roll',sell:'sell',hold:'hold',discardheld:'sell',move:'move',reversearmy:'move',flipteam:'flip',shield:'shield',ready:'ready',auto:'auto',autospeed:'select',rematch:'rematch',freeze:'freeze'};
 const existing=new Set(['buy','buyat','buyheld','heldat','shopcombine','partycombine','colormix','shoparmymerge','merge','colorsplit','splitrandom','split','adjustshape','architectpower','architectchoose','confirmfusion','fuse']);
 const view=()=>{try{return f77&&f86View()}catch{return null}};
 const signature=p=>JSON.stringify([p.gold,p.tier,p.frozen,p.ready,p.held?.id,p.board.map(u=>[u.id,u.tauntShield,u.flip245]),p.shop.map(u=>u.id),p.auto,p.autoSpeed,p.buildLog?.total]);
 function tierMark(v){const root=document.querySelector('.f91board');if(!root||!v)return;lastTier={id:v.id,round:v.round,tier:v.me.tier,until:performance.now()+1600};mark(v);}
 function mark(v){const t=lastTier;if(!t||!v||v.id!==t.id||v.round!==t.round||performance.now()>t.until)return;const b=document.querySelector('.f91board .f86controls>b');if(!b)return;b.classList.add('f16-tier-confirmed');if(!b.querySelector('.f16-tier-up')){const n=document.createElement('small');n.className='f16-tier-up';n.textContent=' ↑';n.setAttribute('aria-label','Tier upgraded');b.append(n);}}
 function accepted(name,v){cue(name,1,true);if(name==='tier')tierMark(v);}
 const send=f86Send,render=f77Render,fx=f78BattleFX,sound=f78Sound;
 f86Send=function(m){
  const d=f77,v=view(),act=m?.act;if(!d||!v||!act)return send.apply(this,arguments);
  const name=act==='freeze'?(v.me.frozen?'unfreeze':'freeze'):Object.hasOwn(actions,act)?actions[act]:existing.has(act)?null:'click';
  if(!f77Host()&&name)pending.set(d,{name,round:v.round,id:v.id,before:signature(v.me),at:performance.now()});
  const ok=send.apply(this,arguments);if(ok===false){pending.delete(d);cue('reject',1,true);}else if(ok===true&&f77Host()&&name)accepted(name,view());return ok;
 };
 f77Render=function(){const r=render.apply(this,arguments),d=f77,v=view();if(!d||!v)return r;
  const q=pending.get(d);if(q){if(v.id!==q.id||v.round!==q.round||performance.now()-q.at>3000)pending.delete(d);else if(signature(v.me)!==q.before){pending.delete(d);accepted(q.name,v);}}
  const prev=rounds.get(d);if(prev&&v.phase==='recruit'&&prev.round!==v.round)cue('round');if(prev&&prev.phase!=='over'&&v.phase==='over'&&v.champion!==d.side)cue('loss');
  rounds.set(d,{round:v.round,phase:v.phase});mark(v);return r;
 };
 f78Sound=function(e){if(['attack','support'].includes(e?.kind))return battle(e);return sound.apply(this,arguments);};
 f78BattleFX=function(el,e,delay){const r=fx.apply(this,arguments);battle(e);return r;};
 document.addEventListener('pointerdown',()=>{if(enabled()){unlockAudio();warm();}},{capture:true,passive:true});
 document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b.disabled||!b.closest('#panel,dialog')||b.matches('.f86tile,[data-command],#f12-sound-preview,.f12-preview-grid button,.f16-preview-grid button')||b.closest('.f86dialog'))return;cue('click',1,true);},true);
 window.FormationsFullAudio=Object.freeze({battle,cue,warm,bridgeImpact,preview:name=>['attack','defend','block','counter','splash','ko','heavy','multihit'].includes(name)&&window.FormationsBattle108?(unlockAudio(),window.FormationsBattle108.preview(name)):cue(name,1,true),names:Object.freeze([...Object.keys(specs),'heavy','multihit']),diagnostics:()=>({counts:{...counters},...stats,decoded:buffers.size,running:!!running()})});
})();
