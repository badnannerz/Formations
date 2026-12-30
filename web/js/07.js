// ROOTED v2.69: contiguous inventory, four reserve slots, consent-based human fusion.
function p219Capacity(p){return f183Limit(p?.combatSlots)+4;}
(() => {
'use strict';
const action=f77Action, render=f77Render, optimize=f127Optimize;
let defer=null;
// Scan the entire inventory in every mode using the same matching recipe.
// New Arena rules retain their tier gates; authored stages retain their existing gates.
const marked=p=>p?.evolutionRules06===1;
const rules=p=>marked(p)?p:p?.tier===undefined?window.f06EvolutionPlayer?.():null;
const offerTier=(p,o)=>o.prismatic?Math.max(3,f113FusionTier(p,o.lv)):f836Refraction(p)&&o.lv===3&&o.co===10?Math.max(5,f113FusionTier(p,o.lv)):f113FusionTier(p,o.lv);
function eligible(p,includeLocked=false){
 if(!p?.board||p.fusionDisabled1020)return [];
 const out=[],seen=new Set(),b=p.board.slice().sort((a,b)=>a.id-b.id);
 // Special offers are prioritized by CPU, but humans can still choose ordinary fusion.
 if(f836Refraction(p)&&(includeLocked||p.tier>=Math.max(3,f113FusionTier(p,2))))for(const flip of [false,true]){
  const pool=b.filter(u=>u.lv===1&&p245Flip(u)===flip&&!u.speedMode),rain=pool.filter(u=>u.co===10).slice(0,2);
  if(rain.length===2)for(const donor of pool.filter(u=>u.co!==10)){
   const trio=[donor,...rain],ids=trio.map(u=>u.id),k='prismatic:'+ids.join(':')+(new Set(trio.map(f199Alt)).size>1?':'+trio.map(u=>+f199Alt(u)).join(''):'');out.push({trio,ids,co:10,sh:donor.sh,lv:2,key:k,prismatic:true,donor:donor.id});
  }
 }
 for(const lv of [2,1]){
  if(!includeLocked&&marked(p)&&p.tier<f113FusionTier(p,lv+1))continue;
  for(const flip of [false,true]){
   const pool=b.filter(u=>u.lv===lv&&p245Flip(u)===flip);
   for(const sh of [...new Set(pool.map(u=>u.sh))]){
    const same=pool.filter(u=>u.sh===sh);
    for(const co of [...new Set(same.map(u=>u.co))].sort((a,b)=>a-b)){
     const own=same.filter(u=>u.co===co),wild=co===10?[]:same.filter(u=>u.co===10);
     if(own.length+wild.length<3||!own.length||(!includeLocked&&f836Refraction(p)&&co===10&&lv===2&&p.tier<5))continue;
     const trio=own.concat(wild).slice(0,3).sort((a,b)=>a.id-b.id);
     const ids=trio.map(u=>u.id),k=ids.join(':')+':'+co+':'+sh+':'+lv+':'+Number(flip)+(new Set(trio.map(f199Alt)).size>1?':'+trio.map(u=>+f199Alt(u)).join(''):'');
     if(seen.has(k))continue;seen.add(k);out.push({trio,ids,co,sh,lv:lv+1,key:k});
    }
   }
  }
 }
 return out;
}
function resultUnit(p,offer,keep,stance){
 const chosen=offer.trio.find(u=>u.id===keep);if(!chosen)return null;const available=[...new Set(offer.trio.map(f199Alt))];if(stance!==undefined&&(typeof stance!=='boolean'||!available.includes(stance)))return null;const selected=stance??f199Alt(chosen),setStance=u=>u&&available.length>1?{...u,alt199:selected,alt199Override:selected}:u;
 if(offer.prismatic){
  const donor=offer.trio.find(u=>u.id===offer.donor);
  if(!f836Refraction(p)||p.fusionDisabled1020||p.tier<Math.max(3,f113FusionTier(p,2))||!donor||donor.co===10||offer.trio.length!==3||new Set(offer.ids).size!==3||offer.trio.filter(u=>u.co===10).length!==2||!offer.trio.every(u=>u.lv===1&&!u.speedMode&&p245Flip(u)===p245Flip(donor)))return null;
  // Use the normal evolution builder to preserve taunt, resale and evolution semantics.
  const copies=[donor,...offer.trio.filter(u=>u!==donor)].map(u=>({...u,sh:donor.sh,co:10}));
  return setStance(window.f06EvolutionScope(p,()=>f80Fusion(copies,0,copies.map(u=>u.id),'average')));
 }
 if(f836Refraction(p)&&offer.co===10&&offer.lv===3&&p.tier<5)return null;
 if(!offer.trio.every(u=>u.sh===chosen.sh&&u.lv===chosen.lv&&p245Flip(u)===p245Flip(chosen)))return null;
 const copies=offer.trio.map(u=>({...u}));
 const lead=copies.findIndex(u=>u.co===offer.co);
 if(lead>0)copies.unshift(copies.splice(lead,1)[0]);
 return setStance(window.f06EvolutionScope(p,()=>f80Fusion(copies,0,copies.map(u=>u.id),'average')));
}
function perform(g,p,offer,keep,stance){
 const u=resultUnit(p,offer,keep,stance);if(!u)return null;
 const i=p.board.findIndex(x=>offer.ids.includes(x.id));if(i<0)return null;
 u.id=++g.uid;if(p.board.some(x=>Object.hasOwn(x,"reserve107")))u.reserve107=!!p.board[i].reserve107;p.board=f80BoardAfter(p.board,i,offer.ids,u);
 return {...u,i,rule:offer.prismatic?'PRISMATIC':offer.trio.some(x=>x.co===10)&&offer.co!==10?'WILDCARD':'IDENTICAL',trio:offer.trio};
}
function report(g,p,events){
 p.fuseFlashIds=events.map(e=>e.id);p.fusionEvents=events;p.fusionRound=g.round;
 p.lastAutoFuse=events.length?events.map(e=>(e.lv===2?'GOLD':'PLATINUM')+' '+F77_CO[e.co]+' · '+p245Name(e)).join(' · '):'';
 return events;
}
function colorAuto(g,p,r){
 const events=[];const proxy=marked(p)||!marked(r)?p:{...p,tier:r.tier,progression113:r.progression113,evolutionRules06:1,architect06:r.architect06,colorGroups1035:r.colorGroups1035,fusionDisabled1020:r.fusionDisabled1020};
 for(let n=0;n<20;n++){const offers=eligible(proxy),prismatic=offers.filter(e=>e.prismatic).sort((a,b)=>{const match=o=>proxy.board.filter(u=>u.co===10&&u.lv===2&&u.sh===o.sh).length;return match(b)-match(a)||F83_CORNERS[b.sh]-F83_CORNERS[a.sh]||a.donor-b.donor;}),offer=offers.find(e=>e.lv===3)||prismatic[0]||offers[0];if(!offer)break;
  const keep=offer.prismatic?offer.donor:offer.trio.slice().sort((a,b)=>F83_CORNERS[b.sh]-F83_CORNERS[a.sh]||a.id-b.id)[0].id;
  const event=perform(g,proxy,offer,keep);if(!event)break;events.push(event);
 }
 p.board=proxy.board;return report(g,p,events);
}
function preview(p){return eligible(p).flatMap(e=>{const u=resultUnit(p,e,e.trio[0].id);return u?[{...u,trio:e.trio,offer:e}]:[];});}
function key(p){const mixed=p.randomFlipped212||new Set(p.board.map(f199Alt)).size>1;return p.board.map(u=>[u.id,u.sh,u.co,u.lv,u.n,+!!u.flip245,...(mixed?[+f199Alt(u)]:[])].join(':')).join('|');}
f119AutoFuse=function(g,p){
 if(g?.settings?.fusionEnabled1020===false||p?.fusionDisabled1020||(!g?.settings&&window.f06EvolutionPlayer?.()?.fusionDisabled1020)){if(p){p.fusionEvents=[];p.fuseFlashIds=[];p.lastAutoFuse='';}return [];}
 if(defer&&defer.g===g&&defer.p===p){p.fusionEvents=[];p.fuseFlashIds=[];p.lastAutoFuse='';return [];}
 const r=rules(p);return colorAuto(g,p,r);
};
f77Action=function(g,side,m){
 const p=g.p[side];if(!p)return false;
 if(m.act==='confirmfusion'){
  if(g.settings?.fusionEnabled1020===false||p.fusionDisabled1020)return false;
  if(g.phase!=='recruit'||p.ready||p.auto||p.hp<=0||side>=g.humans||m.boardKey!==key(p))return false;
  const before=p.board.slice();let events;
  if(m.offerKey){const offer=eligible(p).find(e=>e.key===m.offerKey);if(!offer||!offer.ids.includes(m.keep))return false;const event=perform(g,p,offer,m.keep,m.stance212);if(!event)return false;events=report(g,p,[event]);}
  else return false;if(!events.length)return false;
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
function ask(v,events,signature){return askColor(v,events,signature);}
function askColor(v,events,signature){
 let index=0,keep=events[0].offer.trio[0].id,stance212=f199Alt(events[0].offer.trio[0]);
 const el=f86Dialog('<h3>Fusion ready</h3><div class="f19-fusion-group"></div><p class="p219-fusion-explain">Three matching shapes and colors of the same evolution fuse anywhere in your army or bench. Rainbow can substitute for color only, not shape.</p><div class="f19-fusion-choices"></div><small class="f19-fusion-warning">The result occupies the leftmost ingredient slot. Your formation may change.</small><div class="p219-choice"><button data-p219-keep>Keep separate</button><button class="primary" data-p219-fuse>Fuse now</button></div>');
 if(!el)return;
 function draw(){
  const e=events[index].offer,group=el.querySelector('.f19-fusion-group'),choices=el.querySelector('.f19-fusion-choices');
  el.querySelector('.p219-fusion-explain').textContent=e.prismatic?'Refraction: two Normal Rainbows of any shape plus one ordinary Normal recruit fuse into a Gold Rainbow of the ordinary recruit’s shape.':'Three matching shapes and colors of the same evolution fuse anywhere in your army or bench. Rainbow can substitute for color only, not shape.';
  group.replaceChildren();const title=document.createElement('b');title.textContent=F77_CO[e.co]+' '+p245Name(e.trio[0])+' · '+(e.lv===2?'Gold':'Platinum');group.append(title);
  if(events.length>1){const select=document.createElement('select');select.setAttribute('aria-label','Fusion group');events.forEach((x,i)=>{const o=document.createElement('option');o.value=i;o.textContent=F77_CO[x.offer.co]+' '+p245Name(x.offer.trio[0])+' · '+(x.offer.lv===2?'Gold':'Platinum');select.append(o);});select.value=index;select.onchange=()=>{index=Number(select.value);keep=events[index].offer.trio[0].id;stance212=f199Alt(events[index].offer.trio[0]);draw();};group.append(select);}
  choices.replaceChildren();const stances=[...new Set(e.trio.map(f199Alt))];if(stances.length>1){el.querySelector('.p219-fusion-explain').textContent+=' Mixed stances: choose the result below.';for(const stance of [false,true]){const u=e.trio.find(x=>f199Alt(x)===stance),b=document.createElement('button'),next=resultUnit(v.me,e,e.prismatic?e.donor:u.id,stance);b.type='button';b.className='f19-fusion-shape';b.dataset.stance212=String(stance);b.setAttribute('aria-pressed',String(stance212===stance));b.innerHTML=f77Shape(next)+'<small>'+esc(p245Name(next))+' · '+(stance?'Flipped':'Standard')+'</small>';b.onclick=()=>{keep=e.prismatic?e.donor:u.id;stance212=stance;draw();};choices.append(b);}}else{const u=e.prismatic?e.trio.find(x=>x.id===e.donor):e.trio[0];keep=u.id;stance212=f199Alt(u);const b=document.createElement('button'),next=resultUnit(v.me,e,keep);b.type='button';b.className='f19-fusion-shape';b.dataset.keep=String(keep);b.setAttribute('aria-pressed','true');b.innerHTML=f77Shape(next)+'<small>'+esc(p245Name(next))+'</small>';choices.append(b);}

 }
 draw();el.querySelector('[data-p219-keep]').onclick=()=>el.remove();
 el.querySelector('[data-p219-fuse]').onclick=()=>{const now=f86View();if(now.id!==v.id||now.round!==v.round||key(now.me)!==signature){el.remove();f86Note('Army changed; review fusion again.');return;}el.remove();f86Send({act:'confirmfusion',boardKey:signature,offerKey:events[index].offer.key,keep,stance212});};
}
function layout(root,v){
 const party=root.querySelector('.f86party');if(!party||party.closest('.p219-army'))return;
 const n=f183Limit(v.settings.shapes),slots=[...party.querySelectorAll(':scope > .f86slot')];
 if(slots.length!==n+4)return;
 const block=document.createElement('div');block.className='p219-army';party.before(block);block.append(party);party.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`;
 const label=document.createElement('div');label.className='p219-bench-label';label.innerHTML=`<span>Crafting bench</span><small>${Math.max(0,v.me.board.length-n)}/4 · reserves</small>`;
 const bench=document.createElement('div');bench.className='f86row f86party p219-bench';for(const slot of slots.slice(n))bench.append(slot);block.append(label,bench);
}
f77Render=function(){render();const v=f77&&f86View(),root=document.querySelector('.f91board');if(!root||v?.phase!=='recruit')return;layout(root,v);const p=v.me;if(p.ready||p.auto||v.settings.fusionEnabled1020===false)return;
 const events=preview(p),signature=key(p);
 const label=root.querySelector('.p219-bench-label');if(!label)return;
 if(!events.length){const locked=marked(p)&&eligible(p,true).find(e=>p.tier<offerTier(p,e));if(locked){const note=document.createElement('small');note.className='p219-fusion-locked';note.textContent='Fusion at T'+offerTier(p,locked);note.title='Matching recruits found. Upgrade your shop tier to fuse.';label.append(note);}return;}
 const btn=document.createElement('button');btn.className='p219-fuse';btn.textContent='✦ Fusion ready';btn.onclick=()=>ask(v,events,signature);label.append(btn);
 // Closing or declining leaves the recruits separate. Only a different board
 // triggers another automatic warning; the explicit button stays available.
 const seen=f77.f19Seen||(f77.f19Seen=new Set());const novel=events.some(e=>!seen.has(e.offer.key));for(const e of events)seen.add(e.offer.key);if(novel)ask(v,events,signature);
};
window.p219Test={preview,key,capacity:p219Capacity,eligible,resultUnit};
})();
