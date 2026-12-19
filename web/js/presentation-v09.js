/* Milestone 12: shared visual language and reversible sound mix preferences.
   Existing theme, music choices, progression and board sizes are preserved. */
(()=>{
 'use strict';
 const clamp=x=>Math.max(0,Math.min(100,Number(x)||0));
 function setMix(k,v){if(!['musicMix','effectsMix'].includes(k))return;av[k]=clamp(v);persistAV();}
 const previews=[
 ['Offensive Circle','recruit',1,false],['Defensive Moon','recruit',2,true],
 ['Offensive Star','recruit',10,false],['Defensive Star','recruit',10,true],
 ['Merge','reward','merge'],['Add','reward','add'],['Trim','reward','trim'],['Split','reward','split'],
 ['Gold fusion','reward','gold'],['Platinum fusion','reward','platinum'],['Formation','reward','formation'],['Architect','reward','architect'],['Victory','reward','victory']
 ];
 function previewDialog(){
  const d=document.createElement('dialog');d.className='f12-dialog f12-audition';
  d.setAttribute('aria-labelledby','f12-audition-title');
  d.innerHTML='<h2 id="f12-audition-title">Sound preview</h2><p>Hear the reward, battle and gameplay sounds against your current music. Effects must be on.</p><div class="f12-preview-grid"></div><p class="f12-preview-status" aria-live="polite"></p><button class="primary f12-close">Back</button>';
  const status=d.querySelector('.f12-preview-status'),grid=d.querySelector('.f12-preview-grid');
  for(const [label,kind,id,def] of previews){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{
   if(!av.sfx||av.effectsMix===0||av.volume===0){status.textContent='Effects are muted. Adjust the mix in Settings.';return;}
   unlockAudio();if(kind==='recruit')FormationsRecruitFeedback.preview(id,def);else FormationsRewardAudio.preview(id);
   status.textContent='Selected: '+label;
  };grid.append(b);}
  const more=document.createElement('details');more.innerHTML='<summary>Battle &amp; gameplay sounds</summary><div class="f16-preview-grid"></div>';const extra=more.querySelector('div');for(const name of window.FormationsFullAudio?.names||[]){const b=document.createElement('button');b.type='button';b.textContent=name==='heavy'?'Hard hit':name==='multihit'?'Multihit burst':name[0].toUpperCase()+name.slice(1);b.onclick=()=>{if(!av.sfx||!av.effectsMix||!av.volume){status.textContent='Effects are muted. Adjust the mix in Settings.';return;}window.FormationsFullAudio.preview(name);status.textContent='Selected: '+b.textContent;};extra.append(b);}grid.after(more);
  d.querySelector('.f12-close').onclick=()=>d.close();d.addEventListener('close',()=>d.remove(),{once:true});d.addEventListener('keydown',e=>e.stopPropagation());document.body.append(d);d.showModal();
 }
 function decorate(){
  const audio=document.querySelector('.r315-audio');if(!audio||audio.querySelector('.f12-mixer'))return;
  const mix=document.createElement('div');mix.className='f12-mixer';
  const refresh=[];
  for(const [k,name] of [['musicMix','Music level'],['effectsMix','Effects level']]){
   const label=document.createElement('label');label.className='f12-mix-row';
   const title=document.createElement('span'),out=document.createElement('output'),range=document.createElement('input');
   title.textContent=name;range.type='range';range.min='0';range.max='100';range.setAttribute('aria-label',name);range.value=av[k];
   const sync=()=>{range.value=av[k];out.value=av[k]+'%';};refresh.push(sync);sync();
   range.oninput=()=>{setMix(k,range.value);sync();};label.append(title,out,range);mix.append(label);
  }
  const controls=document.createElement('div');controls.className='f12-mix-actions';
  const sample=document.createElement('button');sample.type='button';sample.id='f12-sound-preview';sample.textContent='Preview sound effects';sample.onclick=previewDialog;
  const reset=document.createElement('button');reset.type='button';reset.textContent='Reset mix';reset.onclick=()=>{setMix('musicMix',100);setMix('effectsMix',100);refresh.forEach(fn=>fn());};
  controls.append(sample,reset);mix.append(controls);audio.append(mix);
 }
 const oldTitle=f77Title;
 f77Title=function(){const r=oldTitle.apply(this,arguments);decorate();return r;};decorate();
 window.FormationsPresentation=Object.freeze({setMix,previewDialog});
})();
