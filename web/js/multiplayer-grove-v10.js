/* Multiplayer Grove presentation. Reuse live controls and handlers; no signaling changes. */
(()=>{
 const prior=friendMenu52;
 function decorate(){
  if(screen!=='Friend World')return;
  const panel=$('panel'),top=panel.querySelector('.top');
  if(!top||panel.querySelector('.f15-mp'))return;
  const contents=[...panel.children].filter(n=>n!==top);
  const connected=friendOpen52(),waiting=friend52?.stage74==='waiting',pending=!!friend52&&!connected,manual=roomManual74||!!panel.querySelector('#friendPaste73,#friendHost73,#friendShare73');
  const root=document.createElement('section');root.className='f15-mp';root.dataset.state=connected?'connected':waiting?'waiting':pending?'connecting':manual?'manual':'start';
  const art=document.createElement('div');art.className='f15-mp-art';art.setAttribute('aria-hidden','true');art.innerHTML=window.p294Journey.titleArt();
  const body=document.createElement('div');body.className='f15-mp-body';
  const hero=document.createElement('header');hero.className='f15-mp-hero';
  hero.innerHTML='<small>FORMATIONS · PLAY TOGETHER</small><h1>Multiplayer</h1><p>Build your armies. Battle a friend.</p>';
  const layout=document.createElement('div');layout.className='f15-mp-layout';
  const main=document.createElement('div');main.className='f15-mp-main';
  const extra=document.createElement('div');extra.className='f15-mp-extra';
  const cards=contents.filter(n=>n.matches('.card')),primary=cards[0];
  if(primary){main.append(primary);primary.classList.add('f15-mp-room');
   const h=primary.querySelector('h3,b');if(h)h.textContent=connected?'Connected':waiting?'Your room':pending?'Connecting…':manual?'Manual invitation':'Play with a friend';
   const host=primary.querySelector('#roomHost74'),join=primary.querySelector('#roomJoin74'),input=primary.querySelector('#roomInput74');
   if(host&&join&&input){
    const create=document.createElement('section');create.className='f15-mp-create';const label=document.createElement('small');label.textContent='HOST';create.append(label,host);
    const joinBox=document.createElement('section');joinBox.className='f15-mp-join';const lab=document.createElement('label');lab.htmlFor=input.id;lab.textContent='JOIN A FRIEND';
    input.setAttribute('aria-label','Room code');input.placeholder='ABC123';joinBox.append(lab,input,join);
    const intro=[...primary.children].find(x=>x.tagName==='P'&&x.textContent==='Or join your friend:');intro?.remove();
    const status=primary.querySelector('#friendStatus52');primary.insertBefore(create,status);primary.insertBefore(joinBox,status);
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();join.click();}});
   }
   const code=primary.querySelector('#roomCode74');if(code){code.setAttribute('aria-label','Your room code');const l=document.createElement('label');l.htmlFor=code.id;l.textContent='SHARE THIS CODE';code.before(l);}
   const status=primary.querySelector('#friendStatus52');if(status){status.classList.add('f15-mp-status');status.setAttribute('aria-live','polite');if(roomError74)status.dataset.error='true';}
  }
  for(const n of contents){if(n===primary)continue;if(n.matches('details,.card'))extra.append(n);else main.append(n);}
  const player=extra.querySelector('#cabinetName65');if(player){const card=player.closest('.card'),details=document.createElement('details');details.className='f15-mp-profile';const summary=document.createElement('summary');summary.textContent='Player name';details.append(summary,card);extra.append(details);}
  if(manual&&!connected){const b=document.createElement('button');b.type='button';b.className='f15-mp-manual-back';b.textContent='Back to room codes';b.onclick=()=>{if(friend52)friendDisconnect52();roomManual74=false;roomError74='';friendMenu52()};extra.append(b);}
  if(extra.childElementCount)layout.append(main,extra);else layout.append(main);
  body.append(hero,layout);root.append(art,body);panel.append(root);
  top.querySelector('h2').textContent='Multiplayer';
  const back=top.querySelector('#formations-mp-back');if(back)back.textContent='‹ Back';
 }
 friendMenu52=function(){const r=prior.apply(this,arguments);decorate();return r;};
 // Older menu handler appends a duplicate manual-back button after the wrapper.
 // Give it the same scope and remove only the redundant legacy presentation node.
 document.addEventListener('click',e=>{if(e.target.closest?.('#roomManual74'))queueMicrotask(()=>{const p=$('panel');if(!p.querySelector('.f15-mp-manual-back'))return;for(const b of p.querySelectorAll(':scope > button'))if(b.textContent==='Back to short room codes')b.remove();});},true);
 window.FormationsMultiplayerPresentation=Object.freeze({decorate});
})();
