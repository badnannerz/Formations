/* Isolated Arena prototype. Not loaded by production game. */
window.installEvolutionGates=function(config={}){
 const fusionTier=lv=>lv===2?2:lv===3?(config.platinumTier??4):1;
 const modificationTier=lv=>lv===2?3:lv===3?5:1;
 let context=null;
 const scope=(g,side,fn)=>{const old=context;context={g,side};try{return fn()}finally{context=old}};
 const oldFusion=f80Fusion,oldAction=f77Action,oldPlan=f123CPUPlan,oldMerge=f121Merge,oldAdjust=p244Adjusted,oldSplit=f87Split;
 if(config.expensive){const oldCost=f111MergeCost,oldAdjustCost=p259AdjustCost;f111MergeCost=function(kind='shape',a,b){const raw=oldCost(kind,a,b);if(!a||!b||!Number.isFinite(raw))return raw;const high=Math.max(a.lv,b.lv),low=Math.min(a.lv,b.lv);if(high===1)return raw;return (high===3?({1:8,2:7,3:6}[low]):({1:4,2:3}[low]))+(p283Scope(kind,a,b)==='shape+color'?2:0);};p259AdjustCost=function(delta,u){if(u?.lv===3)return delta===1?9:delta===-1?5:Infinity;if(u?.lv===2)return delta===1?5:delta===-1?3:Infinity;return oldAdjustCost(delta,u);};}
 f80Fusion=function(b,i,ids,mode){if(context&&context.g.p[context.side].tier<fusionTier((b[i]?.lv??0)+1))return null;return oldFusion(b,i,ids,mode);};
 f121Merge=function(p,z,i,j,op='add',kind='shape'){const l=f87List(p,z),lv=Math.max(l?.[i]?.lv??1,l?.[j]?.lv??1);if(p.tier<modificationTier(lv))return null;return oldMerge(p,z,i,j,op,kind);};
 p244Adjusted=function(p,z,i,delta){if(p.tier<modificationTier(f87List(p,z)?.[i]?.lv??1))return null;return oldAdjust(p,z,i,delta);};
 f87Split=function(p,z,i){if(p.tier<modificationTier(f87List(p,z)?.[i]?.lv??1))return [];return oldSplit(p,z,i);};
 f77Action=function(g,side,m){return scope(g,side,()=>oldAction(g,side,m));};
 const states=new WeakMap();
 function* rush(g,side){
  const p=g.p[side],n=g.settings.shapes,circle=F83_CORNERS.indexOf(1),moon=F83_CORNERS.indexOf(2),act=m=>f77Action(g,side,m);
  if(!states.has(p)){const stock=[...p.board,...p.shop],cs=[...new Set(stock.filter(u=>u.co!==10).map(u=>u.co))];states.set(p,{focus:cs.sort((a,b)=>stock.filter(u=>u.co===b&&u.sh===circle).length-stock.filter(u=>u.co===a&&u.sh===circle).length||stock.filter(u=>u.co===b).length-stock.filter(u=>u.co===a).length||a-b)[0]??0});}
  const s=states.get(p),target=u=>u&&u.sh===circle&&(u.co===s.focus||u.co===10),anchor=()=>p.board.find(u=>u.lv===3);
  const power=b=>{const a=f183Active(b,n);return f99ArmyPower(a,f77Combos(a,false,true)).total;};
  function* arrange(){
   for(let loop=0;loop<4;loop++){let changed=false;
    for(const lv of [2,1]){if(p.tier<fusionTier(lv+1))continue;const ids=p.board.filter(u=>target(u)&&u.lv===lv).slice(0,3).map(u=>u.id);if(ids.length!==3)continue;
     for(let j=0;j<3;j++){const i=p.board.findIndex(u=>u.id===ids[j]);if(i<0)break;if(i!==j&&act({act:'move',i,j})){changed=true;yield;}}
     // Auto CPU may have an already contiguous trio from before the tier upgrade.
     if(ids.every(id=>p.board.some(u=>u.id===id))&&f119AutoFuse(g,p).length){changed=true;yield;}
    }if(!changed)break;
   }
  }
  if(!anchor()&&p.hp>=15)for(let k=0;k<18&&!anchor();k++){
   yield* arrange();if(anchor())break;
   const golds=p.board.filter(u=>target(u)&&u.lv===2).length,normals=p.board.filter(u=>target(u)&&u.lv===1).length;
   const goal=golds>=2?fusionTier(3):fusionTier(2);
   if(p.tier<goal&&p.tier<(p.tierCap??6)&&g.round>=3&&p.gold>=f77Upgrade(p)&&(normals>=2||golds>=2||g.round>=6)){if(act({act:'tier'})){yield;continue;}}
   const i=p.board.findIndex(u=>u.co===s.focus&&u.sh===moon&&u.lv===1);
   if(i>=0&&p.gold>=1&&act({act:'adjustshape',z:'party',i,delta:-1,unit:p.board[i].id,stance:!!p.flip245,shape:p.board[i].sh})){yield;continue;}
   const pick=p.shop.map((u,i)=>({u,i})).filter(({u})=>(target(u)||u.co===s.focus&&u.sh===moon&&u.lv===1)&&f102Cost(u)+(u.sh===moon?1:0)<=p.gold).sort((a,b)=>Number(target(b.u))-Number(target(a.u))||b.u.lv-a.u.lv)[0];
   if(pick){if(p.board.length>=p219Capacity(p)){const i=p.board.findIndex(u=>!target(u));if(i>=0&&act({act:'sell',i})){yield;continue;}}if(p.board.length<p219Capacity(p)&&act({act:'buyat',i:pick.i,j:p.board.length})){yield;continue;}}
   if(p.board.length<n){const q=p.shop.map((u,i)=>({u,i})).filter(({u})=>f102Cost(u)<=p.gold).sort((a,b)=>power([...p.board,b.u])-power([...p.board,a.u]))[0];if(q&&act({act:'buyat',i:q.i,j:p.board.length})){yield;continue;}}
   if(p.gold>=4&&act({act:'roll'})){yield;continue;}break;
  }
  yield* arrange();
  if(anchor()||p.hp<15){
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
 f123CPUPlan=function*(g,side){
  const iter=(config.rushSeats||[]).includes(side)?rush(g,side):oldPlan(g,side);
  for(;;){const next=scope(g,side,()=>iter.next());if(next.done)return;yield next.value;}
 };
 return {scope,fusionTier,modificationTier};
};