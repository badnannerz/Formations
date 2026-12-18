/* Fullscreen-safe confirmation and stable Freeze appearance. */
(()=>{
 let active=null;
 function ask(title,message,action,onConfirm){
  if(active?.isConnected)return;
  const d=document.createElement('dialog');active=d;d.className='f12-dialog f12-confirm';d.setAttribute('aria-labelledby','f12-confirm-title');
  const heading=document.createElement('h2');heading.id='f12-confirm-title';heading.textContent=title;
  const p=document.createElement('p');p.textContent=message;
  const row=document.createElement('div');row.className='f12-confirm-actions';
  const cancel=document.createElement('button');cancel.type='button';cancel.textContent='Cancel';cancel.autofocus=true;
  const yes=document.createElement('button');yes.type='button';yes.className='primary';yes.textContent=action;
  row.append(cancel,yes);d.append(heading,p,row);
  const host=document.fullscreenElement||document.webkitFullscreenElement||document.body;
  host.append(d);let done=false;
  const close=()=>{if(done)return false;done=true;if(d.open)d.close();d.remove();if(active===d)active=null;return true;};
  cancel.onclick=()=>close();yes.onclick=()=>{if(close())onConfirm();};
  d.addEventListener('cancel',e=>{e.preventDefault();close();});
  d.addEventListener('close',()=>close(),{once:true});
  d.addEventListener('keydown',e=>e.stopPropagation());d.showModal();cancel.focus({preventScroll:true});
 }
 window.FormationsConfirm=Object.freeze({ask});
 const before=f77Render;
 f77Render=function(){const r=before.apply(this,arguments);const root=document.querySelector('.f91board'),v=f77&&f86View();
  if(!root||v?.phase!=='recruit')return r;
  const shop=root.querySelector('.f86shoprow'),b=root.querySelector('[data-command="freeze"]');if(!shop||!b)return r;
  const frozen=!!v.me.frozen;shop.classList.toggle('f12-frozen',frozen);
  b.textContent=frozen?'❄ Frozen · Unfreeze':'❄ Freeze';b.setAttribute('aria-pressed',String(frozen));b.title=frozen?'Unfreeze shop recruits':'Keep remaining shop recruits for next round';
  if(frozen){
   const marker=document.createElement('span');marker.className='f12-ice-label';marker.textContent='❄ FROZEN';marker.setAttribute('aria-label','Shop frozen; recruits saved for next round');shop.append(marker);
  }
  return r;
 };
})();