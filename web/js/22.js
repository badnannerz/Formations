
// v3.66: persistent pointer ownership, stable scouting, reversible recruitment lock.
function r341Bind(root){
  root.querySelectorAll('[data-zone]').forEach(b=>{
    const shape=['party','shop','held','rival'].includes(b.dataset.zone);
    b.onclick=e=>{if(e.detail===0)f91Tap(b.dataset.zone,+b.dataset.i)};
    b.oncontextmenu=e=>{if(shape)e.preventDefault()};
    b.onkeydown=e=>{if(shape&&(e.key==='F2'||e.key.toLowerCase()==='i')){e.preventDefault();f86Inspect(b.dataset.zone,+b.dataset.i)}};
  });
}
(()=>{
  let press=null, pending=false, suppress=null;
  const current=()=>f77&&f86View();
  const unitKey=u=>u&&[u.id,u.sh,u.co,u.lv,u.n,u.a,u.h,u.flip245,u.tauntShield,u.reserve107];
  const key=v=>v&&JSON.stringify([v.id,v.round,v.phase,v.me.ready,v.me.auto,v.me.gold,v.me.tier,v.me.frozen,v.me.board.map(unitKey),v.me.shop.map(unitKey),unitKey(v.me.held),v.me.architect06?.chosen,v.me.architect06?.usedRound]);
  const cleanup=()=>{
    const d=press;press=null;
    if(d){clearTimeout(d.timer);try{if(d.root.hasPointerCapture(d.pid))d.root.releasePointerCapture(d.pid)}catch(_){}}
    document.querySelectorAll('.f86ghost').forEach(e=>e.remove());
    document.querySelectorAll('.f88drag,.f86drop').forEach(e=>e.classList.remove('f88drag','f86drop'));
  };
  const flush=()=>{if(pending){pending=false;if(f77)f77Render()}};
  const cancel=()=>{cleanup();flush()};
  const valid=d=>d&&f77===d.session&&d.root.isConnected&&!$('overlay').hidden&&key(current())===d.key;
  const target=(d,x,y)=>{const el=document.elementFromPoint(x,y);if(!el||!d.root.contains(el))return null;
    if(d.src.dataset.zone==='party'&&el.closest('.f86shoprow'))return d.root.querySelector('[data-drop="sell"]');
    return el.closest('[data-drop]');};
  document.addEventListener('pointerdown',e=>{
    if(press){if(!valid(press)||e.isPrimary){cancel();}else{e.preventDefault();e.stopImmediatePropagation();return;}}
    suppress=null;
    const b=e.target.closest?.('.f86 [data-zone]'),v=current();
    if(!b||b.disabled||!v||v.phase!=='recruit'||v.me.ready||v.me.auto||e.button!==0||!e.isPrimary)return;
    const root=b.closest('.f86'),z=b.dataset.zone,shape=['party','shop','held','rival'].includes(z);
    if(!shape&&z!=='shield')return;
    e.preventDefault();e.stopImmediatePropagation();
    const d=press={src:b,root,session:f77,key:key(v),pid:e.pointerId,x:e.clientX,y:e.clientY,moved:false,inspected:false,sell:root.querySelector('[data-drop="sell"]'),toolOnly:['split','trim','add'].includes(f77.toolMode)&&['party','shop'].includes(z)};
    try{root.setPointerCapture(e.pointerId)}catch(_){}
    if(shape)d.timer=setTimeout(()=>{if(!valid(d)||press!==d||d.moved)return;d.inspected=true;f86Inspect(z,+b.dataset.i)},475);
  },true);
  document.addEventListener('pointermove',e=>{
    const d=press;if(!d||d.pid!==e.pointerId)return;e.preventDefault();e.stopImmediatePropagation();
    if(!valid(d)){cancel();return}if(d.inspected)return;
    if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>8){d.moved=true;clearTimeout(d.timer)}
    if(!d.moved||d.toolOnly)return;
    if(!d.ghost){const g=document.createElement('div');g.className='f86ghost';g.innerHTML=d.src.querySelector('svg')?.outerHTML||'<span>🛡</span>';document.body.append(g);d.ghost=g;d.root.classList.add('f88drag');if(d.sell&&d.src.dataset.zone==='party'){const price=document.createElement('span');price.className='f64-drag-value';price.textContent='Sell +'+f106Sell(current().me.board[+d.src.dataset.i])+'g';g.append(price);}}
    d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px';d.root.querySelectorAll('.f86drop').forEach(x=>x.classList.remove('f86drop'));const t=target(d,e.clientX,e.clientY);if(t&&t!==d.src)t.classList.add('f86drop');
  },true);
  document.addEventListener('pointerup',e=>{
    const d=press;if(!d||d.pid!==e.pointerId)return;e.preventDefault();e.stopImmediatePropagation();
    const ok=valid(d),t=ok&&d.ghost?target(d,e.clientX,e.clientY):null,dragged=!!d.ghost;
    suppress={until:performance.now()+400,x:e.clientX,y:e.clientY};cleanup();
    try{if(ok&&!d.inspected){if(dragged)f86Drop(d.src,t);else if(!d.moved)f91Tap(d.src.dataset.zone,+d.src.dataset.i)}}finally{flush()}
  },true);
  for(const type of ['pointercancel','lostpointercapture'])document.addEventListener(type,e=>{if(press?.pid===e.pointerId)cancel()},true);
  document.addEventListener('click',e=>{if(press||(e.detail!==0&&suppress&&performance.now()<suppress.until&&Math.hypot(e.clientX-suppress.x,e.clientY-suppress.y)<20&&e.target.closest?.('.f86'))){e.preventDefault();e.stopImmediatePropagation();suppress=null}},true);
  window.addEventListener('blur',cancel);window.addEventListener('pagehide',cancel);document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
  new MutationObserver(()=>{if(press&&!valid(press))cancel()}).observe($('overlay'),{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
  const action=f77Action;
  f77Action=function(g,s,m){const p=g.p[s];if(m.act==='unready'){
    if(g.phase!=='recruit'||g.humans<2||s<0||s>=g.humans||!p||p.hp<=0||!p.ready||p.auto)return false;
    p.ready=false;return true;
  }return action(g,s,m)};
  // Snapshot the *local* recruit state after rendering. A remote player can
  // change standings and ready state without invalidating local modal controls.
  const localDialogKey=v=>v&&JSON.stringify([v.id,v.round,v.phase,v.me]);
  let rendered=null;
  const render=f77Render;
  f77Render=function(){const v=current();
    if(press){if(valid(press)){pending=true;return}cleanup();}pending=false;
    const root=document.querySelector('.f86'),scope=v&&v.id+':'+v.round,overlay=root?.querySelector(':scope > .f86overlay');
    const session=f77,sameRound=overlay&&v?.phase==='recruit'&&root.dataset.r341Round===scope&&!v.me.auto;
    const scout=overlay?.querySelector('.p217-scout');
    const stableLocal=sameRound&&f77Online()&&rendered?.session===session&&rendered.key===localDialogKey(v);
    const keep=sameRound&&(scout||stableLocal);
    // Move the existing dialog instead of rebuilding its HTML: keep selected
    // fusion choices, search/filter values, scroll, listeners, and focus.
    let focus,selection,scrolls,parking;
    if(keep){
      focus=overlay.contains(document.activeElement)?document.activeElement:null;
      if(focus&&typeof focus.selectionStart==='number')selection=[focus.selectionStart,focus.selectionEnd,focus.selectionDirection];
      scrolls=[overlay,...overlay.querySelectorAll('*')].filter(n=>n.scrollTop||n.scrollLeft).map(n=>[n,n.scrollTop,n.scrollLeft]);
      // moveBefore preserves focus, selection and keyboard when both parents
      // are connected. Older browsers restore focus/scroll after reattachment.
      if(typeof document.body.moveBefore==='function'){parking=document.createElement('div');parking.style.display='contents';document.body.append(parking);parking.moveBefore(overlay,null);}else overlay.remove();
    }
    try{render();}catch(err){parking?.remove();throw err;}
    const live=current(),fresh=document.querySelector('.f86');
    if(!fresh||!live){parking?.remove();rendered=null;return;}
    fresh.dataset.r341Round=live.id+':'+live.round;
    rendered={session:f77,key:localDialogKey(live)};
    if(keep&&f77===session&&live.phase==='recruit'&&live.id===v.id&&live.round===v.round&&!fresh.querySelector('.f86overlay')){
      if(parking)fresh.moveBefore(overlay,null);else fresh.append(overlay);
      if(focus?.isConnected&&document.activeElement!==focus){try{focus.focus({preventScroll:true});if(selection)focus.setSelectionRange(...selection);}catch(_){}}
      for(const [n,y,x] of scrolls){n.scrollTop=y;n.scrollLeft=x;}
    }
    parking?.remove();
    if(f77Online()&&live.phase==='recruit'&&live.me.hp>0&&!live.me.auto){const b=fresh.querySelector('[data-command="ready"]');if(b){const locked=!!live.me.ready;b.disabled=false;b.textContent=locked?'🔒 BATTLE':'BATTLE';b.title=locked?'Locked in · tap to unlock':'Lock in for battle';b.setAttribute('aria-label',locked?'Battle locked · tap to unlock':'Battle · lock in');b.setAttribute('aria-pressed',String(locked));b.onclick=()=>f86Send({act:f86View().me.ready?'unready':'ready'});}}
  };
})();

