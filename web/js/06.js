// ROOTED v2.69 — Pure progression planner, cross-shop alchemy and opt-in coaching.
(() => {
'use strict';
const pure=document.documentElement.dataset.ruleset==='pure';
const SCOPES=['shape','color','shape+color'];
const label=u=>f87Name(u);
const keyUnit=u=>[u.sh,u.co,u.lv,p251TauntState(u),!!u.flip245,u.n,u.saleCredit??'',+!!u.splitSpent57].join(',');
const power=(b,n)=>{const a=f183Active(b,n);return f99ArmyPower(a,f77Combos(a,false,true)).total;};
const normal=f171Unit(3,0,1,1), unitPower=Math.max(1,power([normal],1));
const copy=p=>({...p,board:p.board.slice(),shop:p.shop.slice()});
function mergeOffer(p,i,j,scope){
 const a=p.board[i],b=p.shop[j],cost=f102Cost(b)+f111MergeCost(scope,a,b);
 if(!a||!b||!SCOPES.includes(scope)||p.gold<cost)return null;
 // Same recipe and evolution rules as ordinary army alchemy; purchase the shop ingredient first.
 const temp={...p,gold:p.gold-f102Cost(b),board:[...p.board,b]};
 const u=f121Merge(temp,'party',i,temp.board.length-1,'add',scope);
 return u?{u,cost}:null;
}
function stateKey(p){return [p.gold,!!p.flip245,p.flipUsedRound268,p.board.map(keyUnit).join(';'),p.shop.map(keyUnit).join(';'),p.held?keyUnit(p.held):''].join('|');}
const evo=b=>b.reduce((a,u)=>a+(u.lv===3?4:u.lv===2?1:0),0);
function makeScorer(n,round,hp,enemy=[]){
 const cache=new Map(),pressure=hp<25,late=round>=6,threat=enemy.length?f149Profile(enemy,f77Combos(enemy,false,true)):null,typedThreat=p244Profile(enemy);
 return p=>{
  const k=p.board.map(keyUnit).join(';');let core=cache.get(k);
  if(core===undefined){const b=f183Active(p.board,n),c=f77Combos(b,false,true),now=power(b,n),reserve=p.board.slice(b.length);
   // Progress value belongs to matching copies, not simply a completed formation.
   const pairs=p188Potential(p.board)*unitPower/65*(pressure?.35:late?1.05:.7);
   const stored=reserve.reduce((v,u)=>v+unitPower*(u.lv===3?1.5:u.lv===2?.7:.12),0);
   const future=pressure?0.6:1;
   const counter=threat?f149CounterScore(b,c,threat,true)*.65:0;
   core=now+p244Counter(b,typedThreat,now)+future*(pairs+stored+evo(p.board)*unitPower*1.45)+counter+b.length*unitPower*.08;
   cache.set(k,core);
  }
  // Income resets each round. A little remaining gold is useful within the current turn.
  return core+p.gold*unitPower*.055;
 };
}
function moves(p,includeShop=true){
 const out=[],b=p.board,shop=p.shop;let uid=1+Math.max(0,...b.map(u=>u.id),...shop.map(u=>u.id),p.held?.id||0);
 function emit(m,q,desc,changed=true){if(changed)q.board=f120Preview(q.board);out.push({m,q,desc});}
 // Evaluate inexpensive rearrangements even when a move temporarily loses a bonus.
 for(let i=0;i<b.length;i++)for(let j=0;j<b.length;j++)if(i!==j){let q=copy(p);q.board.splice(j,0,q.board.splice(i,1)[0]);emit({act:'move',i,j},q,`Move slot ${i+1} to ${j+1}`);}
 if(b.length<p219Capacity(p)){
  for(const [i,u] of shop.entries())if(p.gold>=f102Cost(u))for(let j=0;j<=b.length;j++){const q=copy(p);q.shop.splice(i,1);q.gold-=f102Cost(u);q.board.splice(j,0,u);emit({act:'buyat',i,j},q,`Buy ${label(u)} in slot ${j+1}`);}
  const u=p.held;if(u&&p.gold>=f102Cost(u))for(let j=0;j<=b.length;j++){const q=copy(p);q.held=null;q.gold-=f102Cost(u);q.board.splice(j,0,u);emit({act:'heldat',j},q,`Buy held ${label(u)} in slot ${j+1}`);}
 }
 // Selling is only a candidate for a larger plan; never choose a standalone sale.
 if(b.length>=f183Limit(p.combatSlots)&&shop.length)for(let i=0;i<b.length;i++){const q=copy(p);q.gold+=f106Sell(b[i]);q.board.splice(i,1);emit({act:'sell',i},q,`Sell slot ${i+1} (${label(b[i])})`);}
 if(f77&&f86View()?.settings?.flipEnabled&&p268CanFlip(p)&&b.length>=f183Limit(p.combatSlots)){const q=copy(p);p245Apply(q);emit({act:'flipteam',key:p245Key(p)},q,'Flip entire stance',false);}
 if(p.gold>0){
  for(let i=0;i<b.length;i++)for(const delta of [-1,1]){const u=p244Adjusted(p,'party',i,delta);if(!u)continue;const q=copy(p);q.gold-=p259AdjustCost(delta,b[i]);q.board[i]=u;emit({act:'adjustshape',z:'party',i,delta,unit:b[i].id,stance:!!p.flip245,shape:b[i].sh},q,`${delta>0?'Add':'Trim'} corner on slot ${i+1}`);}
  for(let i=0;i<b.length;i++)for(let j=0;j<b.length;j++)if(i!==j)for(const scope of SCOPES){const u=f121Merge(p,'party',i,j,'add',scope);if(!u)continue;const q=copy(p);q.gold-=f111MergeCost(scope,b[i],b[j]);q.board[i]={...u,id:uid};q.board.splice(j,1);emit({act:'partycombine',i,j,scope,op:'add'},q,`Merge army slots ${i+1} + ${j+1} (${scope})`);}
  if(includeShop){
   for(let i=0;i<b.length;i++)for(let j=0;j<shop.length;j++)for(const scope of SCOPES){const r=mergeOffer(p,i,j,scope);if(!r)continue;const q=copy(p);q.gold-=r.cost;q.board[i]={...r.u,id:uid};q.shop.splice(j,1);emit({act:'shoparmymerge',i,j,scope},q,`Merge shop ${label(shop[j])} into slot ${i+1} (${scope})`);}
   for(let i=0;i<shop.length;i++)for(let j=0;j<shop.length;j++)if(i!==j)for(const scope of SCOPES){const u=f121Merge(p,'shop',i,j,'add',scope);if(!u||p.gold<f111MergeCost(scope,shop[i],shop[j])+f102Cost(u))continue;const q=copy(p);q.gold-=f111MergeCost(scope,shop[i],shop[j]);q.shop[i]={...u,id:uid};q.shop.splice(j,1);emit({act:'shopcombine',i,j,scope,op:'add'},q,`Combine shop ${label(shop[i])} + ${label(shop[j])} (${scope})`,false);}
  }
 }
 return out;
}
function search(p,{n=p.combatSlots||7,round=p.roundNow||1,hp=p.hp??100,enemy=[],depth=3,width=6,includeShop=true}={}){
 const score=makeScorer(n,round,hp,enemy),initial=score(p),now=power(p.board,n),minSize=Math.min(n,p.board.length),seen=new Map([[stateKey(p),0]]),results=[];
 let frontier=[{q:copy(p),actions:[],descs:[],v:initial}];
 for(let d=0;d<depth;d++){
  const next=[];
  for(const s of frontier)for(const {m,q,desc} of moves(s.q,includeShop)){
   const k=stateKey(q);if((seen.get(k)??Infinity)<=d+1)continue;seen.set(k,d+1);
   const actions=[...s.actions,m],descs=[...s.descs,desc],v=score(q)-actions.length*unitPower*.025;
   const item={q,actions,descs,v};
   // Penalize incomplete boards in the frontier, but retain rebuilding and fusion paths.
   const lost=Math.max(0,minSize-q.board.length);item.rank=v-lost*unitPower*.13;
   if(m.act!=='sell'&&m.act!=='shopcombine'&&v>initial+unitPower*.045){
    const combat=power(q.board,n),evolved=evo(q.board)>evo(p.board);const floor=now*(hp<25?.97:evolved&&round>=6?.68:round>=6?.90:.95);
    if(combat>=floor&&q.board.length>=Math.max(1,minSize-(evolved&&hp>=25?2:0)))results.push({...item,gain:v-initial,combat,delta:combat-now,evolved});
   }
   next.push(item);
  }
  next.sort((a,b)=>b.rank-a.rank);
  // Keep a few temporary downgrade branches (sell or shop alchemy) to avoid greedy lock-in.
  const elite=next.slice(0,Math.max(1,width-2));
  for(const type of ['sell','shopcombine']){const x=next.find(y=>y.actions.at(-1).act===type&&!elite.includes(y));if(x)elite.push(x);}
  frontier=elite.slice(0,width);if(!frontier.length)break;
 }
 const used=new Set();return results.sort((a,b)=>b.gain-a.gain).filter(x=>{const k=x.q.board.map(keyUnit).join(';');if(used.has(k))return false;used.add(k);return true;}).slice(0,5);
}
if(pure){
 const priorAction=f77Action;F140_ACTIONS.shoparmymerge='Shop → army merge';
 f77Action=function(g,side,m){
  if(m.act!=='shoparmymerge')return priorAction(g,side,m);
  const p=g.p[side];if(!p||g.phase!=='recruit'||p.ready||p.hp<=0||!Number.isInteger(m.i)||!Number.isInteger(m.j))return false;
  const r=mergeOffer(p,m.i,m.j,m.scope);if(!r)return false;
  const before=p.board.slice(),a=p.board[m.i],b=p.shop[m.j];p.gold-=r.cost;p.shop.splice(m.j,1);p.board[m.i]={...r.u,id:++g.uid};f119AutoFuse(g,p);
  f134Append(p,{action:m.act,text:`${p.auto||side>=g.humans?'CPU':'You'}: Merged ${label(b)} into ${label(a)} → ${label(r.u)} · −${r.cost}g`,fusions:(p.fusionEvents||[]).map(e=>`${e.trio.map(label).join(' + ')} → ${label(e)}`),formations:f140FormationChanges(f183Active(before,g.settings.shapes),f183Active(p.board,g.settings.shapes))});return true;
 };
 const oldTap=f91Tap,oldDrop=f86Drop,oldPaint=f91Paint;
 function cross(i,j){const d=f91State(),p=f86View().me,r=mergeOffer(p,i,j,d.mergeScope);if(!r)return f86Note('Cannot merge · check recipe, orientation and purchase + merge cost');d.toolPicks=[];if(f86Send({act:'shoparmymerge',i,j,scope:d.mergeScope}))f86Note(`${label(r.u)} · ${r.cost}g including purchase`);}
 f91Tap=function(z,i){const d=f91State(),p=f86View().me,pick=d.toolPicks?.[0];if(d.toolMode==='merge'&&!p.ready&&pick&&['shop','party'].includes(z)&&['shop','party'].includes(pick.z)&&z!==pick.z){const first=f87List(p,pick.z).findIndex(u=>u.id===pick.id);if(first>=0)return z==='party'?cross(i,first):cross(first,i);}return oldTap(z,i);};
 f86Drop=function(src,target){if(target&&f91State().toolMode==='merge'&&src.dataset.zone==='shop'&&target.dataset.drop==='party'&&f86View().me.board[+target.dataset.i])return cross(+target.dataset.i,+src.dataset.i);return oldDrop(src,target);};
 f91Paint=function(){oldPaint();const d=f91State(),p=f86View().me,pick=d.toolPicks?.[0];if(d.toolMode!=='merge'||!pick||p.ready)return;for(const el of document.querySelectorAll('.f86 [data-zone]')){const z=el.dataset.zone,j=+el.dataset.i;if(!['shop','party'].includes(z)||z===pick.z)continue;const i=f87List(p,pick.z)?.findIndex(u=>u.id===pick.id);if(i>=0)el.classList.toggle('f91eligible',!!(z==='party'?mergeOffer(p,j,i,d.mergeScope):mergeOffer(p,i,j,d.mergeScope)));}};
 const p289PaintBefore=f91Paint;f91Paint=function(){p289PaintBefore();p289PriceBar();};
const oldPlan=f123CPUPlan;
 f123CPUPlan=function*(g,side){
  const p=g.p[side],level=f124Level(g,side);if(!p||p.ready||p.hp<=0)return;
  const n=f183Limit(g.settings.shapes),round=g.round;
  // Retain the established early economy and recruitment AI; intervene only when
  // a mature, crowded army can make a meaningful rebuild or evolution.
  if(level>=1&&round>=7&&p.board.length>=n+2){
   const opp=f89Opponent(g,side),enemy=opp?g.p[opp.i].prev||[]:[],now=power(p.board,n),beforePairs=p188Potential(p.board);
   yield;
   const opts=search(p,{n,round,hp:p.hp,enemy,depth:3,width:level===2?8:6});
   const best=opts.find(x=>x.evolved||x.delta>Math.max(12,now*.09)||p.hp>=35&&x.delta>=-now*.04&&p188Potential(x.q.board)>beforePairs+10);
   if(best)for(const m of best.actions){if(!f77Action(g,side,m))break;yield;}
  }
  yield* oldPlan(g,side);
 };

 // On-demand future targets. Candidate boards reuse exact owned recruits before hypotheticals.
 function paths(p,n){
  const b=p.board,owned=b.slice(),available=[...p.shop,...(p.held?[p.held]:[])],now=power(b,n),round=p.roundNow||1,early=p.tier<=2||round<=4;
  const maxCorner=F112_SHAPE_WEIGHTS[p.tier].findLastIndex(x=>x>0)+1,colors=early?[0,1,3,2,4,5].filter(c=>p.tier>=2||[0,1,3].includes(c)):[0,1,2,3,4,5,6,7,8,9,11,12].filter(c=>c<6||p.tier>=3&&c<9||p.tier>=5);
  const goalSlots=early?Math.min(n,3):Math.min(n,Math.max(3,b.length));
  const sequences=[],add=(name,ss)=>{if(ss.length===goalSlots&&ss.every(s=>s>=1&&s<=F83_CORNERS.length))sequences.push({name,ss});};
  for(let a=1;a<=F83_CORNERS.length;a++){add('Same shape',Array(goalSlots).fill(a));for(let d=1;d<=4;d++){
    const up=Array.from({length:goalSlots},(_,i)=>a+i*d);add('Ascending ladder',up);add('Descending ladder',up.slice().reverse());
    if(goalSlots>=5&&goalSlots%2){add('Pyramid',Array.from({length:goalSlots},(_,i)=>a+d*Math.min(i,goalSlots-1-i)));add('Inverted pyramid',Array.from({length:goalSlots},(_,i)=>a-d*Math.min(i,goalSlots-1-i)));}
   }if(goalSlots>=3)for(let z=1;z<=F83_CORNERS.length;z++)if(z!==a)add('Alternating shapes',Array.from({length:goalSlots},(_,i)=>i%2?z:a));}
  const candidates=[];let serial=800000000;
  const usedColors=[...new Set(owned.map(u=>u.co).filter(c=>c!==10))];
  const palettes=[...new Set([...usedColors,...colors])].map(c=>[c]);
  // Color diversity is allowed; consider existing pair identities rather than forcing mono-color.
  for(const a of (usedColors.length?usedColors:colors))for(const c of [...usedColors,...colors])if(a!==c)palettes.push([a,c]);
  for(const {name,ss} of sequences)for(const palette of palettes){
   const left=owned.slice(),store=available.slice(),target=[],missing=[],buys=[];let kept=0,impossible=0,cost=0;
   for(let i=0;i<goalSlots;i++){
    const sh=F83_CORNERS.indexOf(ss[i]),co=palette[i%palette.length];
    let choices=left.map((u,j)=>({u,j})).filter(x=>x.u.sh===sh&&(x.u.co===co||x.u.co===10)).sort((a,b)=>b.u.lv-a.u.lv);
    if(choices.length){const x=choices[0];target.push(x.u);left.splice(x.j,1);kept++;continue;}
    const j=store.findIndex(u=>u.sh===sh&&(u.co===co||u.co===10));
    if(j>=0){const u=store.splice(j,1)[0];target.push(u);buys.push(label(u));cost+=f102Cost(u);continue;}
    target.push({id:serial++,sh,co,lv:1,n:1,...f86Base(1,1,co)});missing.push(`${F77_CO[co]} ${F77_SH[sh]}`);cost+=3;
    if(ss[i]>maxCorner||!colors.includes(co))impossible++;
   }
   if(kept===goalSlots&&target.every((u,i)=>u.id===b[i]?.id))continue;
   if(kept<Math.floor(Math.min(b.length,goalSlots)/2)||missing.length>Math.ceil(goalSlots/2)||impossible>1)continue;
   // Bound expensive power calculations to plausible targets.
   candidates.push({name,ss,palette,target,kept,missing,buys,cost,impossible,heuristic:kept*7+buys.length*3-impossible*8-missing.length*2+target.reduce((v,u)=>v+u.lv,0)});
  }
  candidates.sort((a,b)=>b.heuristic-a.heuristic);
  for(const x of candidates.slice(0,70)){
   const projected=f120Preview(x.target);x.delta=power(projected,n)-now;x.projected=projected;x.rank=x.delta/Math.max(unitPower,now)*10+x.kept*1.1-x.missing.length*1.2-x.impossible*2;
  }
  const out=[],families=new Set();for(const x of candidates.slice(0,70).sort((a,b)=>b.rank-a.rank)){if(families.has(x.name)||x.delta<0||x.projected.length<goalSlots)continue;families.add(x.name);out.push(x);if(out.length===3)break;}return out;
 }
 function showPaths(){const v=f86View(),p=v?.me;if(!p)return;const n=f183Limit(v.settings.shapes),opts=search(p,{n,depth:3,width:6}),targets=paths(p,n),now=power(p.board,n);
  const focus=p187Focus(p),copies=focus?p187Matches(p.board,focus):0,stock=focus?p187Matches([...p.shop,...(p.held?[p.held]:[])],focus):0;
  const evolution=focus&&copies>0&&copies<3?`<div class="p218-path"><b>Evolution target: ${esc(F77_CO[focus.co]+' '+F77_SH[focus.sh])} ${focus.lv===1?'Gold':'Platinum'}</b><p>${copies}/3 matching ${focus.lv===1?'Normal':'Gold'} recruits owned; ${Math.min(stock,3-copies)} matching in shop/held. Seek ${3-copies} more matching copies (Rainbow can substitute for color), then collect all three next to one another. ${p.board.length===p219Capacity(p)?'Use alchemy or sell a weaker recruit to make room if needed.':'Reserve slots can help assemble the trio.'}</p></div>`:'';
  const el=f86Dialog(`<h3>Build paths · Round ${v.round} · Tier ${p.tier}</h3><p><b>Sunny:</b> Let’s do a little geometry gymnastics, buddy!</p><p>Current power ${now.toLocaleString()} · ${p.gold}g · ${n} deployed slots. These are my estimates, not guaranteed wins. Your gold, your call!</p><h4>Affordable next moves</h4>${opts.length?opts.slice(0,3).map(x=>`<div class="p218-path"><b>${esc(f126Title(f183Active(x.q.board,n)))}</b> · ${x.delta>=0?'+':''}${x.delta} combat power · ${p.gold-x.q.gold}g net<ol>${x.descs.map(d=>`<li>${esc(d)}</li>`).join('')}</ol>${x.delta<0?'<small>Temporary trade-off for future evolution.</small>':''}</div>`).join(''):'<p>No shiny upgrade I can see yet! Consider rerolling or saving a matching copy for evolution.</p>'}<h4>Builds to work toward</h4>${evolution}${targets.length?targets.map(x=>`<div class="p218-path"><b>${esc(x.name)} · ${esc(x.palette.map(c=>F77_CO[c]).join(' / '))}</b><p>${x.kept}/${x.target.length} owned · est. ${x.delta>=0?'+':''}${x.delta} power</p><div class="p218-target">${x.target.map((u,i)=>`<span title="${esc(label(u))}">${f77Shape(u)}<small>${esc(F77_CO[u.co])}</small></span>`).join('')}</div>${x.buys.length?`<p>In shop/held: ${esc(x.buys.join(', '))}</p>`:''}${x.missing.length?`<p>Seek: ${esc(x.missing.join(', '))}</p>`:'<p>All the little ingredients are available or owned!</p>'}${x.impossible?'<small>Some little ingredients need higher shop tiers or alchemy.</small>':''}<small>Gross recruit cost ~${x.cost}g; sale proceeds not included. Rearrange to match the pictured order; preserve useful evolved recruits.</small></div>`).join(''):'<p>Collect matching buddies to evolve your strongest shapes. Check back as the shop changes!</p>'}`);return el;
 }
 window.p218Test={mergeOffer,search,paths,power,showPaths};
}
// The coach preference is local, persistent, and independent of on-demand build paths.
let coach=true;try{coach=FormationsSave.getItem('rooted.coach')!=='off';}catch(_){}
const oldHint=f99Hint;f99Hint=function(p){return coach?oldHint(p):{text:'',match:()=>false,alternatives:[]};};
function toggleButton(inGame){const btn=document.createElement('button');btn.type='button';btn.className='p218-coach';btn.setAttribute('aria-pressed',String(coach));btn.textContent='Coach: '+(coach?'ON':'OFF');btn.onclick=()=>{coach=!coach;try{FormationsSave.setItem('rooted.coach',coach?'on':'off');}catch(_){}if(inGame)f77Render();else{btn.textContent='Coach: '+(coach?'ON':'OFF');btn.setAttribute('aria-pressed',String(coach));}};return btn;}
function setup(){const menu=document.querySelector('.f86setup');if(!pure&&menu&&!menu.querySelector('.p218-coach'))menu.append(toggleButton(false));}
const title=f77Title;f77Title=function(){title();setup();};setup();
const render=f77Render;f77Render=function(){render();const root=document.querySelector('.f91board'),v=f77&&f86View();if(!root||v?.phase!=='recruit')return;const strip=root.querySelector('.f99strip');if(!strip)return;
 const hint=strip.querySelector('.f99hint');if(hint)hint.hidden=!coach;
 if(!coach){root.querySelectorAll('.f99wanted').forEach(x=>x.classList.remove('f99wanted'));const all=strip.querySelector('.f99all');if(all)all.onclick=()=>f86Dialog(f99PowerHTML(f183Active(v.me.board,v.settings.shapes)));}
 if(pure){
  // Keep formation status in the arena; advice is available only on demand.
  if(hint)hint.remove();
  const all=strip.querySelector('.f99all');if(all)all.onclick=()=>f86Dialog(f99PowerHTML(f183Active(v.me.board,v.settings.shapes)));
  const keeper=root.querySelector('.f86shop>.f86keeper');if(!keeper)return;
  const btn=document.createElement('button');btn.type='button';btn.className='p280-keeper';btn.setAttribute('aria-label','Shopkeeper: Coach and Build Paths');btn.title='Coach and Build Paths';
  for(const el of [...keeper.children])if(el.matches('svg,b'))btn.append(el);
  const label=document.createElement('small');label.textContent='Advice';btn.append(label);keeper.prepend(btn);
  function showCoach(){const view=f86View();if(view?.phase!=='recruit')return;const h=oldHint(view.me);const panel=f86Dialog('<h3>Shopkeeper advice · Sunny</h3><p>Let’s see what our little army needs, buddy.</p><div class="p280-advice"><h4>Next recruit</h4>'+ (window.FormationsLearning?.coach(view)||'') +'<p>'+esc(h.text||'No clear recruit upgrade right now, buddy.')+'</p>'+(h.alternatives||[]).map(t=>'<p>'+esc(t)+'</p>').join('')+'</div><div class="p218-tools p280-tools"></div><small>Coach toggles shop highlights. Build Paths are always available.</small>');if(!panel)return;panel.classList.add('p280-dialog');const tools=panel.querySelector('.p280-tools');const toggle=toggleButton(false),action=toggle.onclick;toggle.onclick=()=>{action();f77Render();showCoach();};tools.append(toggle);const pathsBtn=document.createElement('button');pathsBtn.type='button';pathsBtn.textContent='Build Paths';pathsBtn.onclick=()=>{const paths=window.p218Test.showPaths();if(!paths)return;paths.classList.add('p280-dialog');const back=document.createElement('button');back.type='button';back.textContent='← Shopkeeper';back.onclick=showCoach;paths.querySelector('.f86dialog').insertBefore(back,paths.querySelector('.f86dialog').children[1]);};tools.append(pathsBtn);}
  btn.onclick=showCoach;return;
 }
 const row=document.createElement('div');row.className='p218-tools';row.append(toggleButton(true));if(pure){const btn=document.createElement('button');btn.type='button';btn.textContent='Build Paths ▾';btn.onclick=()=>window.p218Test.showPaths();row.append(btn);}strip.append(row);
};
})();
