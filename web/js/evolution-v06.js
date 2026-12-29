// Formations v0.6: new Arena economy and three CPU personalities.
// Existing saves, Journey, Campaign, Speed, and Lab retain their previous rules.
(()=>{
'use strict';
const fusionTier=(lv,p)=>f113FusionTier(p,lv);
const modificationTier=lv=>lv===2?3:lv===3?5:1;
let context=null;
const marked=p=>p?.evolutionRules06===1;
function withPlayer(p,fn){const old=context;context=p;try{return fn()}finally{context=old;}}
function livePlayer(){try{return f77&&f86View()?.me||null;}catch(_){return null;}}
const current=()=>context??livePlayer();
const oldNew=f89New,oldAction=f77Action,oldPlan=f123CPUPlan,oldFusion=f80Fusion,oldAutoFuse=f119AutoFuse,oldSafe=f127SafeOrder;
const oldMerge=f121Merge,oldAdjust=p244Adjusted,oldSplit=f87Split,oldCost=f111MergeCost,oldAdjustCost=p259AdjustCost;
const oldRender=f77Render,oldTap=f91Tap,oldGuide=f171Economy,oldName=f89Name;
window.f06EvolutionScope=withPlayer;
window.f06EvolutionPlayer=current;
f89New=function(settings,humans=1,seed){
 const g=oldNew(settings,humans,seed);
 if(!settings?.journey&&!settings?.campaign&&document.documentElement.dataset.ruleset==='pure'){
  g.settings.evolutionRules06=1;
  const order=['platinum','formation','counter'];
  const offset=(Number(seed??g.seed)>>>0)%3;
  g.p.forEach((p,i)=>{p.evolutionRules06=1;if(i>=humans)p.cpuStyle06=order[(i-humans+offset)%3];});
 }
 return g;
};
f80Fusion=function(b,i,ids,mode){const p=current();if(p?.fusionDisabled1020)return null;if(marked(p)&&p.tier<fusionTier((b[i]?.lv??0)+1,p))return null;if(f836Refraction(p)&&b[i]?.lv===2&&p.tier<5&&Array.isArray(ids)&&ids.every(id=>b.find(u=>u.id===id)?.co===10))return null;return oldFusion(b,i,ids,mode);};
f119AutoFuse=function(g,p){return marked(p)?withPlayer(p,()=>oldAutoFuse(g,p)):oldAutoFuse(g,p);};
f127SafeOrder=function(b){const p=current();if(!marked(p))return oldSafe(b);return true;};
f111MergeCost=function(kind='shape',a,b){const raw=oldCost(kind,a,b);if(p283Scope(kind,a,b)==='color'||!marked(current())||!a||!b||!Number.isFinite(raw))return raw;const high=Math.max(a.lv,b.lv),low=Math.min(a.lv,b.lv);if(high===1)return raw;if(high===3&&p283Scope(kind,a,b)==='shape')return 5;return (high===3?({1:8,2:7,3:6}[low]):({1:4,2:3}[low]))+(p283Scope(kind,a,b)==='shape+color'?2:0)+(high===3&&['shape','shape+color'].includes(p283Scope(kind,a,b))?Math.floor((F83_CORNERS[(a.lv>=b.lv?b:a).sh]-1)/3):0);};
p259AdjustCost=function(delta,u){const p=current();if(marked(p)){if(u?.lv===3)return delta===1?(p.journeyCraft207?9:6):delta===-1?(p.journeyCraft207?5:3):Infinity;if(u?.lv===2)return delta===1?(p.journeyCraft207?5:4):delta===-1?(p.journeyCraft207?3:2):Infinity;}return oldAdjustCost(delta,u);};
f121Merge=function(p,z,i,j,op='add',kind='shape'){const l=f87List(p,z),lv=Math.max(l?.[i]?.lv??1,l?.[j]?.lv??1);if(marked(p)&&p.tier<modificationTier(lv))return null;return withPlayer(p,()=>oldMerge(p,z,i,j,op,kind));};
p244Adjusted=function(p,z,i,delta){if(marked(p)&&p.tier<modificationTier(f87List(p,z)?.[i]?.lv??1))return null;return withPlayer(p,()=>oldAdjust(p,z,i,delta));};
f87Split=function(p,z,i){if(marked(p)&&p.tier<modificationTier(f87List(p,z)?.[i]?.lv??1))return [];return withPlayer(p,()=>oldSplit(p,z,i));};
f77Action=function(g,side,m){const p=g.p[side];return withPlayer(p,()=>{
 const ok=oldAction(g,side,m);
 if(ok&&marked(p)&&m.act==='tier'&&(p.auto||side>=g.humans))f119AutoFuse(g,p);
 return ok;
});};
// Player-facing costs/eligibility follow the same authoritative rules.
f91Tap=function(z,i){const p=livePlayer(),u=p&&f87List(p,z)?.[i],mode=f91State()?.toolMode;if(marked(p)&&u&&['trim','add','split','merge'].includes(mode)&&p.tier<modificationTier(u.lv))return f86Note((u.lv===3?'Platinum':'Gold')+' modification unlocks at tier '+modificationTier(u.lv)+'.');return oldTap(z,i);};
f77Render=function(){const p=livePlayer();return withPlayer(p,()=>{const result=oldRender();const v=f77&&f86View(),root=document.querySelector('.p219-bench-label');if(!root||!marked(v?.me)||v.settings.fusionEnabled1020===false||v.phase!=='recruit'||root.querySelector('.p219-fuse,.p219-fusion-locked'))return result;const tier=v.me.tier,el=document.createElement('small');el.className='f06-evolution-unlocks';el.textContent=f113Architect(p)?(tier<3?(p.architect06?.chosen==='refraction'?'Gold fusion and crafting T3 · Rainbow T2':'Gold fusion and crafting T3 · Rainbow T3'):tier<5?'Gold unlocked · Platinum fusion and crafting T5':'All evolution crafting unlocked'):tier<2?'Gold fusion T2 · Gold crafting T3':tier<3?'Gold fusion unlocked · Gold crafting T3':tier<4?'Gold crafting unlocked · Platinum fusion T4':tier<5?'Platinum fusion unlocked · Platinum crafting T5':'All evolution crafting unlocked';root.append(el);return result;});};
f171Economy=function(){return oldGuide()+f171Card('New Arena · Evolution and crafting','<p>Architects (new matches): Gold fusion and modification T3, Platinum fusion and modification T5. Other Arenas: Gold fusion T2; Gold modification T3; Platinum fusion T4; Platinum modification T5. Modification includes merge, add, trim and split. Flip is unchanged. Normal crafting costs are unchanged. Arena Add 2/4/6g; Trim 1/2/3g (Normal/Gold/Platinum). Journey lessons retain their authored costs. Color-only merge fees: Normal 1g, Gold 3g, Platinum 5g based on the higher evolution. Evolved shape-only merge fees: Gold+Normal 4g, Gold+Gold 3g, any Platinum shape merge 5g. Combined Shape+Color retains its previous pricing (Gold shape fee +2g; Platinum+Normal 10g, Platinum+Gold 9g, Platinum+Platinum 8g plus 1g for 4–6 donor corners or 2g for 7–9 donor corners). Shop donors cost extra. Refraction has a 1–5% Rainbow chance per fresh recruit at T2–T6 when Rainbow is enabled. At T3, any two Normal Rainbows and one ordinary Normal of the same orientation can fuse for free into a Gold Rainbow of the ordinary recruit’s shape; Platinum Rainbow still requires three matching Gold Rainbows at T5. Existing Arena saves without evolved crafting rules and Journey/Campaign use their own crafting rules; color-only fees apply to all. Speed crafting stays free.</p>');};
f89Name=function(g,i){const label=oldName(g,i),p=g.p[i];if(!marked(p)||i<g.humans||!p.cpuStyle06)return label;return label+' · '+({platinum:'Platinum',formation:'Formation',counter:'Counter'}[p.cpuStyle06]||'');};

 function* rush(g,side){
  const p=g.p[side],n=g.settings.shapes,circle=F83_CORNERS.indexOf(1),moon=F83_CORNERS.indexOf(2),act=m=>f77Action(g,side,m);
  if(!p.evoFocus06){const stock=[...p.board,...p.shop],cs=[...new Set(stock.filter(u=>u.co!==10).map(u=>u.co))];p.evoFocus06={focus:cs.sort((a,b)=>stock.filter(u=>u.co===b&&u.sh===circle).length-stock.filter(u=>u.co===a&&u.sh===circle).length||stock.filter(u=>u.co===b).length-stock.filter(u=>u.co===a).length||a-b)[0]??0};}
  const s=p.evoFocus06,target=u=>u&&u.sh===circle&&(u.co===s.focus||u.co===10),anchor=()=>p.board.find(u=>u.lv===3);
  const power=b=>{const a=f183Active(b,n);return f99ArmyPower(a,f77Combos(a,false,true)).total;};
  function* arrange(){
   for(let loop=0;loop<4;loop++){let changed=false;
    for(const lv of [2,1]){if(p.tier<fusionTier(lv+1,p))continue;const ids=p.board.filter(u=>target(u)&&u.lv===lv).slice(0,3).map(u=>u.id);if(ids.length!==3)continue;
     for(let j=0;j<3;j++){const i=p.board.findIndex(u=>u.id===ids[j]);if(i<0)break;if(i!==j&&act({act:'move',i,j})){changed=true;yield;}}
     // Auto CPU may have an already contiguous trio from before the tier upgrade.
     if(ids.every(id=>p.board.some(u=>u.id===id))&&f119AutoFuse(g,p).length){changed=true;yield;}
    }if(!changed)break;
   }
  }
  if(!anchor()&&p.hp>=15)for(let k=0;k<18&&!anchor();k++){
   yield* arrange();if(anchor())break;
   const golds=p.board.filter(u=>target(u)&&u.lv===2).length,normals=p.board.filter(u=>target(u)&&u.lv===1).length;
   const goal=golds>=2?fusionTier(3,p):fusionTier(2,p);
   if(p.tier<goal&&p.tier<(p.tierCap??6)&&g.round>=3&&p.gold>=f77Upgrade(p)&&(normals>=2||golds>=2||g.round>=6)){if(act({act:'tier'})){yield;continue;}}
   const i=p.board.findIndex(u=>u.co===s.focus&&u.sh===moon&&u.lv===1);
   if(i>=0&&p.gold>=1&&act({act:'adjustshape',z:'party',i,delta:-1,unit:p.board[i].id,stance:!!p.flip245,shape:p.board[i].sh})){yield;continue;}
   const pick=p.shop.map((u,i)=>({u,i})).filter(({u})=>(target(u)||u.co===s.focus&&u.sh===moon&&u.lv===1)&&f102Cost(u)+(u.sh===moon?1:0)<=p.gold).sort((a,b)=>Number(target(b.u))-Number(target(a.u))||b.u.lv-a.u.lv)[0];
   if(pick){if(p.board.length>=p219Capacity(p)){const i=p.board.findIndex(u=>!target(u));if(i>=0&&act({act:'sell',i})){yield;continue;}}if(p.board.length<p219Capacity(p)&&act({act:'buyat',i:pick.i,j:p.board.length})){yield;continue;}}
   if(p.board.length<n){const q=p.shop.map((u,i)=>({u,i})).filter(({u})=>f102Cost(u)<=p.gold).sort((a,b)=>power([...p.board,b.u])-power([...p.board,a.u]))[0];if(q&&act({act:'buyat',i:q.i,j:p.board.length})){yield;continue;}}
   if(p.gold>=4&&act({act:'roll'})){yield;continue;}break;
  }
  yield* arrange();
  if(anchor()||p.hp<15||g.round>=17||p.tierCap<4){
   // Once evolved, use the existing formation planner; prioritize tier 5 if affordable.
   if(anchor()&&p.tier<5&&p.tier<(p.tierCap??6)&&p.gold>=f77Upgrade(p)&&act({act:'tier'}))yield;
   if(anchor()&&p.tier>=5)for(let k=0;k<4;k++){
    const a=anchor(),i=p.board.indexOf(a),before=power(p.board);let best=null;
    const consider=(b,m,cost)=>{const gain=power(b)-before-2*cost;if(gain>0&&(!best||gain>best.gain))best={m,gain};};
    for(let j=0;j<p.board.length;j++)if(i!==j&&p.board.length>n)for(const kind of ['shape','color','shape+color']){const u=f121Merge(p,'party',i,j,'add',kind);if(u){const b=p.board.slice();b[i]=u;b.splice(j,1);consider(b,{act:'partycombine',i,j,op:'add',scope:kind},f111MergeCost(kind,a,p.board[j]));}}
    for(let j=0;j<p.shop.length;j++)for(const kind of ['shape','color','shape+color']){const r=window.p218Test?.mergeOffer(p,i,j,kind);if(r){const b=p.board.slice();b[i]=r.u;consider(b,{act:'shoparmymerge',i,j,scope:kind},r.cost);}}
    for(const delta of [-1,1]){const u=p244Adjusted(p,'party',i,delta);if(u){const b=p.board.slice();b[i]=u;consider(b,{act:'adjustshape',z:'party',i,delta,unit:a.id,stance:!!p.flip245,shape:a.sh},p259AdjustCost(delta,a));}}
    if(!best||!act(best.m))break;yield;
   }
   yield* oldPlan(g,side);return;
  }
  for(let pass=0;pass<2;pass++){let best=null,high=power(p.board);for(let i=0;i<p.board.length;i++)for(let j=0;j<p.board.length;j++)if(i!==j){const b=p.board.slice();b.splice(j,0,b.splice(i,1)[0]);const v=power(b);if(v>high+.01){high=v;best={act:'move',i,j};}}if(!best||!act(best))break;yield;}
  if(p.shop.some(target)&&!p.frozen)act({act:'freeze'});act({act:'ready'});
 }

// Formation/counter personalities run a bounded tactical pass before the established planner.
// All candidates are legal actions and use the same exact formation scoring.
function* specialty(g,side,style){
 const p=g.p[side],n=g.settings.shapes,op=f89Opponent(g,side),enemy=op?g.p[op.i].prev||[]:[],threat=p244Profile(enemy);
 if(g.round<3||p.ready||p.hp<=0)return;
 const memo=new Map();
 const value=b=>{
  const key=b.map(u=>[u.sh,u.co,u.lv,+!!u.flip245,p251TauntState(u)].join(',')).join(';');
  if(memo.has(key))return memo.get(key);
  const a=f183Active(b,n),combo=f77Combos(a,false,true),raw=f99ArmyPower(a,combo).total;
  let score=raw;if(g.settings.arenaMode110&&g.settings.shapeAI138!==false){score+=window.FormationsAI138?.synergy(a,p,enemy,raw,combo,f117Counts(a))||0;if(g.settings.arcane110!==false)score+=window.FormationsAI138?.arcane(a,p,raw)||0;}
  if(style==='formation'){
   const groups=combo.groups.filter(x=>/shape|color|ladder|pyramid|cohesion/i.test(x.name));
   score+=groups.reduce((s,x)=>s+x.ix.length*5,0)+a.filter(u=>u.lv>=2).length*22+Math.min(n,a.length)*10;
   // Reward two compatible pieces in storage before their third arrives.
   score+=p188Potential(b)*.55;
  }else if(enemy.length){score+=p244Counter(a,threat,raw)*1.6+f149CounterScore(a,combo,f149Profile(enemy,f77Combos(enemy,false,true)),true);}
  memo.set(key,score);return score;
 };
 for(let pass=0;pass<2;pass++){
  let best=null,base=value(p.board);
  function consider(b,m,cost=0){const after=f120Preview(b),gain=value(after)-base-cost*3;if(gain>Math.max(3,base*.012)&&(!best||gain>best.gain))best={m,gain};}
  for(let i=0;i<p.board.length;i++){
   for(let j=0;j<p.board.length;j++)if(i!==j){const b=p.board.slice();b.splice(j,0,b.splice(i,1)[0]);consider(b,{act:'move',i,j});}
   for(const delta of [-1,1]){const u=p244Adjusted(p,'party',i,delta);if(u){const b=p.board.slice();b[i]=u;consider(b,{act:'adjustshape',z:'party',i,delta,unit:p.board[i].id,stance:!!p.flip245,shape:p.board[i].sh},p259AdjustCost(delta,p.board[i]));}}
  }
  for(let i=0;i<p.shop.length;i++){const u=p.shop[i];if(p.gold<f102Cost(u)||p.board.length>=p219Capacity(p))continue;for(let j=0;j<=p.board.length;j++){const b=p.board.slice();b.splice(j,0,u);consider(b,{act:'buyat',i,j},f102Cost(u));}}
  if(!best||!f77Action(g,side,best.m))break;yield;
 }
}
f123CPUPlan=function*(g,side){
 const p=g.p[side],style=p?.cpuStyle06,enabled=marked(p)&&side>=g.humans&&f124Level(g,side)>=1;
 function* plan(){if(enabled&&!p.fusionDisabled1020&&style==='platinum'){yield* rush(g,side);return;}if(enabled&&['formation','counter'].includes(style))yield* specialty(g,side,style);yield* oldPlan(g,side);}
 const iter=plan();for(;;){const next=withPlayer(p,()=>iter.next());if(next.done)return;yield next.value;}
};
window.f06Evolution={fusionTier,modificationTier,withPlayer};
})();
