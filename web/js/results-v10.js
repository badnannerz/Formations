/* Completed Arena exit: no obsolete cabinet navigation or scroll required. */
(()=>{
 const oldMenu=p278Menu,oldRender=f77Render;
 function finished(){try{return !!f77&&f86View()?.phase==='over'}catch{return false}}
 function leave(){if(!finished())return oldMenu();if(p290Eligible())p290Clear(f77.g.id);f77Title();}
 p278Menu=function(){if(finished())return leave();return oldMenu.apply(this,arguments);};
 f77Render=function(){
  const r=oldRender.apply(this,arguments);if(!finished())return r;
  const exit=document.querySelector('#panel #f77exit'),top=document.querySelector('#panel>.top'),root=exit?.closest('.f86menu');
  if(!exit||!root||!top)return r;
  root.classList.add('f17-final-results');
  const menu=top.querySelector('.p278-menu')||top.querySelector('#closeModal');
  if(menu){menu.textContent='Main menu';menu.setAttribute('aria-label','Main menu');menu.onclick=leave;menu.dataset.f17Exit='';}
  if(!root.querySelector('.f17-result-actions')){
   const actions=document.createElement('div');actions.className='f17-result-actions';exit.textContent='Main menu';exit.onclick=leave;
   const rematch=root.querySelector('[data-command="rematch"]');if(rematch)actions.append(rematch);actions.append(exit);root.querySelector('.card')?.prepend(actions);
  }
  document.getElementById('panel').scrollTop=0;return r;
 };
})();
