// ROOTED v2.69: contiguous inventory, four reserve slots, consent-based human fusion.
function p219Capacity(p){return f183Limit(p?.combatSlots)+4;}
(() => {
'use strict';
const fuse=f119AutoFuse, action=f77Action, render=f77Render, optimize=f127Optimize;
let defer=null;
function preview(p){const q={board:p.board.slice()},g={uid:Math.max(0,...q.board.map(u=>u.id)),round:0};return window.f06EvolutionScope ? window.f06EvolutionScope(p,()=>fuse(g,q)) : fuse(g,q);}
function key(p){return p.board.map(u=>[u.id,u.sh,u.co,u.lv,u.n,+!!u.flip245].join(':')).join('|');}
f119AutoFuse=function(g,p){
 if(defer&&defer.g===g&&defer.p===p){p.fusionEvents=[];p.fuseFlashIds=[];p.lastAutoFuse='';return [];}
 return fuse(g,p);
};
f77Action=function(g,side,m){
 const p=g.p[side];if(!p)return false;
 if(m.act==='confirmfusion'){
  if(g.phase!=='recruit'||p.ready||p.auto||p.hp<=0||side>=g.humans||m.boardKey!==key(p))return false;
  const before=p.board.slice(),events=fuse(g,p);if(!events.length)return false;
  if(p.buildLog)f134Append(p,{action:'confirmfusion',text:'You: Confirmed fusion',fusions:events.map(e=>`${e.trio.map(f87Name).join(' + ')} → ${f87Name(e)}`),formations:f140FormationChanges(f183Active(before,g.settings.shapes),f183Active(p.board,g.settings.shapes))});return true;
 }
 // The host enforces the same rule for local and remote humans. Planner previews use
 // their own synthetic objects and are unaffected by this transaction-scoped guard.
 const manual=g.phase==='recruit'&&side<g.humans&&!p.auto;
 const old=defer;if(manual)defer={g,p};
 try{return action(g,side,m);}finally{defer=old;}
};
F140_ACTIONS.confirmfusion='Confirmed fusion';
// Exhaustive 11! ordering is unsuitable for a mobile client; use bounded safe
// insertion search for the larger inventory, keeping exact old search for <=7.
f127Optimize=function(b,limit=7){
 if(b.length<=7)return optimize(b,limit);
 const score=x=>{const a=f183Active(x,limit);return f99ArmyPower(a,f77Combos(a,false,true)).total;};
 let best=b.slice(),before=score(best),after=before,checked=0;
 for(let pass=0;pass<3;pass++){let next=best,high=after;for(let i=0;i<best.length;i++)for(let j=0;j<best.length;j++){if(i===j)continue;const x=best.slice();x.splice(j,0,x.splice(i,1)[0]);if(!f127SafeOrder(x))continue;checked++;const v=score(x);if(v>high){next=x;high=v;}}if(next===best)break;best=next;after=high;}
 return {board:best,before,after,checked,approx:true,moved:best.some((u,i)=>u!==b[i])};
};
function ask(v,events,signature){
 const p=v.me,cap=f183Limit(v.settings.shapes),current=f183Active(p.board,cap),activeIds=new Set(current.map(u=>u.id));
 const touches=events.some(e=>e.trio.some(u=>activeIds.has(u.id)));
 const lines=events.map(e=>`<div class="p219-fusion-line"><div>${e.trio.map(u=>f77Shape(u)).join('')} <b>→</b> ${f77Shape(e)}</div><small>${esc(f87Name(e))} · ${e.lv===2?'Gold':'Platinum'}</small></div>`).join('');
 const el=f86Dialog(`<h3>Confirm fusion?</h3>${lines}<p>${touches?'This uses at least one deployed recruit and may change your formation.':'These recruits are on your crafting bench.'} The result stays in the leftmost ingredient slot; later recruits slide forward.</p><div class="p219-choice"><button data-p219-keep>Keep separate</button><button class="primary" data-p219-fuse>Fuse ${events.length>1?'all':'now'}</button></div>`);
 if(!el)return;
 el.querySelector('[data-p219-keep]').onclick=()=>el.remove();
 el.querySelector('[data-p219-fuse]').onclick=()=>{const now=f86View();if(now.id!==v.id||now.round!==v.round||key(now.me)!==signature){el.remove();f86Note('Army changed; review fusion again.');return;}el.remove();f86Send({act:'confirmfusion',boardKey:signature});};
}
function layout(root,v){
 const party=root.querySelector('.f86party');if(!party||party.closest('.p219-army'))return;
 const n=f183Limit(v.settings.shapes),slots=[...party.querySelectorAll(':scope > .f86slot')];
 if(slots.length!==n+4)return;
 const block=document.createElement('div');block.className='p219-army';party.before(block);block.append(party);party.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`;
 const label=document.createElement('div');label.className='p219-bench-label';label.innerHTML=`<span>Crafting bench</span><small>${Math.max(0,v.me.board.length-n)}/4 · reserves</small>`;
 const bench=document.createElement('div');bench.className='f86row f86party p219-bench';for(const slot of slots.slice(n))bench.append(slot);block.append(label,bench);
}
f77Render=function(){render();const v=f77&&f86View(),root=document.querySelector('.f91board');if(!root||v?.phase!=='recruit')return;layout(root,v);const p=v.me;if(p.ready||p.auto)return;
 const events=preview(p),signature=key(p);if(!events.length)return;
 const label=root.querySelector('.p219-bench-label');if(!label)return;
 const btn=document.createElement('button');btn.className='p219-fuse';btn.textContent='✦ Fusion ready';btn.onclick=()=>ask(v,events,signature);label.append(btn);
 // Closing or declining leaves the recruits separate. Only a different board
 // triggers another automatic warning; the explicit button stays available.
 const seen=v.id+':'+signature;if(f77.p219Seen!==seen){f77.p219Seen=seen;ask(v,events,signature);}
};
window.p219Test={preview,key,capacity:p219Capacity};
})();
