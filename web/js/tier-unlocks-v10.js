/* Tier progression is a read-only description of current Arena shop rules. */
(()=>{
 function rows(v){
  const p=v.me,beginner=!!v.settings.beginner08,cap=p.tierCap??6,marked=p.evolutionRules06===1,items=[];
  for(let t=1;t<=cap;t++){
   const shapes=beginner?(t===1?[1,2,3]:[4]):F112_SHAPE_WEIGHTS[t].map((w,i)=>w>0&&(t===1||!(F112_SHAPE_WEIGHTS[t-1]?.[i]>0))?i+1:0).filter(Boolean);
   const list=[];if(shapes.length)list.push(shapes.map(c=>F77_SH[F83_CORNERS.indexOf(c)]).join(' · '));
   if(t===1)list.push('Red · Blue · Yellow','Recruit, hold, freeze, refresh');
   if(f113Architect(p)){
    if(t===1)list.push('Normal recruit crafting');
    if(t===2)list.push('Green · Purple · Orange available');
    if(t===3)list.push('White · Black · Brown available','Rainbow available','Gray Shield · 1g');
    if(t===5)list.push('Improved Rainbow odds','Rare Gold shop recruit chance');
   }else if(!beginner){
    if(t===1)list.push('Normal recruit crafting');
    if(t===2&&f1035Allowed(p,2))list.push('Green · Purple · Orange available');
    if(t===2&&p.arenaMode110&&f1035Allowed(p,13))list.push(p.arenaMode110==='tertiary'?'Tertiary crafting':'Tertiaries are craft-only');
    if(t===3){if(f1035Allowed(p,6))list.push('White · Black · Brown available');list.push('Gray Shield · 1g');}
    if(t===4){if(p.arenaMode110==='tertiary')list.push('Rare tertiary shop recruits');if(f1035Allowed(p,10))list.push('Rainbow available');if(f1035Allowed(p,19))list.push('Pink · Olive · Casal available');}
    if(t===5){if(f1035Allowed(p,9))list.push('Umbral · Spectral · Astral available');list.push('Rare Gold shop recruit chance');}
    if(t===6)list.push(f1035Allowed(p,10)?'Improved rare Gold and Rainbow odds':'Improved rare Gold odds','+2g base round income');
   }
   if(marked&&v.settings.fusionEnabled1020!==false&&t===f113FusionTier(p,2))list.push('Gold fusion');
   if(marked&&!beginner&&t===3)list.push('Gold crafting');
   if(marked&&!beginner&&v.settings.fusionEnabled1020!==false&&t===f113FusionTier(p,3))list.push('Platinum fusion');
   if(marked&&!beginner&&t===5)list.push('Platinum crafting');
   const slots=beginner&&t===1?4:F102_SLOTS[t];
   list.push(slots+' shop slots · '+P200_INCOME_CAP[t]+'g income cap');
   items.push({tier:t,list});
  }
  return items;
 }
 function open(){
  const v=f86View(),p=v.me;if(!v||v.phase!=='recruit')return;
  const cards=rows(v).map(r=>'<section class="f21-tier-row '+(r.tier===p.tier?'current':r.tier>p.tier?'locked':'unlocked')+'"><header><b>Tier '+r.tier+'</b><small>'+(r.tier===p.tier?'Current':r.tier>p.tier?'Locked':'Unlocked')+'</small></header>'+r.list.map(x=>'<p>'+esc(x)+'</p>').join('')+'</section>').join('');
  const d=f86Dialog('<h3>Tier unlocks</h3><p>New recruits become available in future shop refreshes. Your current stock may remain until refreshed.</p><div class="f21-tier-list">'+cards+'</div><button class="f21-field-guide">Open field guide</button>');
  if(d)d.querySelector('.f21-field-guide').onclick=()=>{d.remove();f171Open('economy');};
 }
 const old=f77Render,seen=new WeakMap();
 f77Render=function(){
  const r=old.apply(this,arguments),d=f77;if(!d)return r;
  const v=f86View(),root=document.querySelector('.f91board');
  if(!v||v.phase!=='recruit'||!root||v.settings.journey||v.settings.campaign||v.settings.tutorial08!=null)return r;
  const info=root.querySelector('[data-command="guide"]');
  if(info){const b=info.cloneNode(false);b.removeAttribute('data-command');b.type='button';b.classList.add('f21-unlocks');b.textContent='ⓘ Unlocks';b.setAttribute('aria-label','Tier unlock guide');b.onclick=open;info.replaceWith(b);}
  const oldState=seen.get(d),tier=v.me.tier,now=performance.now();
  let notice=oldState?.id===v.id?oldState.notice:null;
  if(oldState?.id===v.id&&tier>oldState.tier)notice={text:'Tier '+tier+' unlocked',items:rows(v).find(x=>x.tier===tier)?.list||[],until:now+5500};
  seen.set(d,{id:v.id,tier,notice});
  if(notice&&notice.until>now){const n=document.createElement('div');n.className='f21-tier-toast';n.setAttribute('role','status');const title=document.createElement('b');title.textContent=notice.text;const detail=document.createElement('small');detail.textContent=notice.items.join(' • ');n.append(title,detail);root.append(n);setTimeout(()=>n.remove(),notice.until-now);}
  return r;
 };
 window.FormationsTierUnlocks=Object.freeze({rows,open});
})();
