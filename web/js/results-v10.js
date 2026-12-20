/* Completed Arena exit: no obsolete cabinet navigation or scroll required. */
(()=>{
 const oldMenu=p278Menu,oldRender=f77Render;
 const style=document.createElement('style');style.textContent=`
 html body #panel .f17-final-results .f13811-final-head{width:100%;max-width:650px;min-width:0;flex:none;display:grid!important;gap:6px!important}
 html body #panel .f13811-final-head .f86top{display:flex!important;flex-wrap:wrap!important;justify-content:space-between!important;gap:5px 10px!important;min-width:0!important;padding:4px!important}
 html body #panel .f13811-final-head .f86top>*{min-width:0;max-width:100%;white-space:normal!important;overflow-wrap:anywhere;line-height:1.2}
 html body #panel .f13811-final-head .f89standings{display:grid!important;gap:4px!important;width:100%;min-width:0;flex:none}
 html body #panel .f13811-final-head .f89standings>[data-scout-seat]{min-width:0!important;overflow:hidden!important;display:flex!important;flex-direction:column!important;align-items:center;gap:2px!important;padding:4px 2px!important;border:1px solid #6b795f!important;border-radius:5px;background:#192921!important}
 html body #panel .f13811-final-head .p305-seatline{display:block!important;max-width:100%!important;min-width:0;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}
 html body #panel .f13811-final-head .p305-tier{display:block!important;white-space:nowrap!important}
 `;document.head.append(style);
 function finished(){try{const v=f86View();return !!f77&&(v?.phase==='over'||(v?.phase==='recruit'&&v.me?.hp<=0&&!v.settings?.journey&&!v.settings?.campaign));}catch{return false}}
 function leave(){if(!finished())return oldMenu();if(p290Eligible()){f77.p290Abandon=true;p290Clear(f77.g.id);}f77Title();}
 p278Menu=function(){if(finished())return leave();return oldMenu.apply(this,arguments);};
 f77Render=function(){
  const r=oldRender.apply(this,arguments);if(!finished())return r;
  const exit=document.querySelector('#panel #f77exit,#panel #f89exit'),top=document.querySelector('#panel>.top'),root=exit?.closest('.f86menu');
  if(!exit||!root||!top)return r;
  root.classList.add('f17-final-results');
  const head=root.querySelector('.f89head');if(head){head.classList.add('f13811-final-head');for(const seat of head.querySelectorAll('[data-scout-seat]')){const standing=f86View()?.standings?.find(x=>x.i===Number(seat.dataset.scoutSeat));if(standing)seat.title=standing.name+' · '+standing.hp+' HP · Tier '+standing.tier;}}
  const eliminated=exit.id==='f89exit';if(eliminated){top.querySelector('#p290-save-exit')?.remove();const menu=top.querySelector('#closeModal')||top.querySelector('.p278-menu');if(menu){menu.textContent='Main menu';menu.setAttribute('aria-label','Main menu');menu.onclick=leave;}exit.textContent='Main menu';exit.onclick=leave;return r;}
  if(f86View()?.settings?.autoPractice105&&!root.querySelector('.a105-result-note')){const note=document.createElement('p');note.className='a105-result-note';note.textContent='Unranked practice · No career XP, achievements or collection progress awarded.';root.querySelector('.card')?.prepend(note);}
  top.querySelector('#p290-save-exit')?.remove();const menu=top.querySelector('#closeModal')||top.querySelector('.p278-menu');
  if(menu){menu.textContent='Main menu';menu.setAttribute('aria-label','Main menu');menu.onclick=leave;menu.dataset.f17Exit='';}
  if(!root.querySelector('.f17-result-actions')){
   const actions=document.createElement('div');actions.className='f17-result-actions';exit.textContent='Main menu';exit.onclick=leave;
   const rematch=root.querySelector('[data-command="rematch"]');if(rematch)actions.append(rematch);actions.append(exit);root.querySelector('.card')?.prepend(actions);
  }
  document.getElementById('panel').scrollTop=0;return r;
 };
})();
