/* Triangle empower readability: subtle chevron + percentage for current triangle offensive aura. */
(()=>{
 const pct=v=>Math.round(v*100)+'%';
 function ownRate(u){return hfShapeAbility(u,3,[.20,.30,.40]);}
 function allyRate(u,team){return f132AdjacentRate(u,team,3,[.10,.15,.20]);}
 function info(u,team){if(!u)return null;const own=ownRate(u),ally=allyRate(u,team||u.f148Team||[]),rate=Math.max(own,ally);return rate>0?{own,ally,rate}:null;}
 function desc(x){return [x.own?`Triangle self-empower: +${pct(x.own)} direct damage.`:'',x.ally?`Triangle aura: +${pct(x.ally)} direct damage from a nearby Triangle.`:'',x.own&&x.ally?'Only the stronger Triangle bonus applies.':''].filter(Boolean).join(' ');}
 function badge(x){return `<span class="f131-empower-badge" title="${desc(x)}" aria-hidden="true"><span class="f131-empower-mark">⌃</span>${pct(x.rate)}</span>`;}
 function preview(u,zone){let team=[u];try{const v=f86View(),b=zone==='party'?v?.me?.board:zone==='rival'?v?.other?.prev:null;if(b){const active=f183Active(b,v.settings.shapes),a=active.find(x=>x.id===u.id);if(a){const limit=f183Limit(v.settings.shapes),opening=hfLadderOpening(active,limit,hfGo4Opening(active,limit,f1025Opening(active)));team=active.map((q,i)=>({...q,h:Math.max(1,q.h||1),order:i*100}));hfAssignFormation(team,limit,opening);u=team.find(q=>q.id===a.id);}}}catch(_){}
 return info(u,team);
 }
 const oldTile=f86Tile;f86Tile=function(u,zone,i,combat=false){
  const h=oldTile.apply(this,arguments),x=combat?info(u,u.f148Team||[]):preview(u,zone);
  if(!x||(!combat&&!['party','rival'].includes(zone)))return h;
  return h.replace('</svg>','</svg>'+badge(x));
 };
 const oldDraw=f78BattleDraw;f78BattleDraw=function(el,frame,side){
  const r=oldDraw.apply(this,arguments);const teams=frame?.b||[];
  for(const team of teams)for(const u of team){const t=el.querySelector(`.f86tile[data-unit="${u.id}"]`),x=info(u,team);if(!t)continue;t.querySelector('.f131-empower-badge')?.remove();if(x)t.querySelector(':scope > svg')?.insertAdjacentHTML('afterend',badge(x));}
  return r;
 };
 const oldInspect=f86Inspect;f86Inspect=function(zone,i){const r=oldInspect.apply(this,arguments);try{const v=f86View(),u=zone==='party'?v.me.board[i]:zone==='rival'?v.other.prev[i]:zone==='shop'?v.me.shop[i]:zone==='held'?v.me.held:null,x=u&&preview(u,zone),d=document.querySelector('.f86dialog');if(x&&d){const n=document.createElement('p');n.className='f131-empower-inspect';n.textContent=desc(x);(d.querySelector('.f86inspecthead')||d.querySelector('.f86top'))?.after(n);}}catch(_){}return r;};
})();
