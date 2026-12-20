/* Arena-only recruitment heuristics. No combat coefficients, gold costs or shop odds modified. */
(()=>{'use strict';
const active=(b,n)=>f183Active(b,n),clamp=(x,a,z)=>Math.max(a,Math.min(z,x));
// GO 10: estimate marginal hybrid ability value using the same living links as combat.
// Clone the recruits so the circular combat metadata never enters recruitment/save state.
function hybridValue(b,p,enemy,power,combo=f77Combos(b,false,true)){
 if(!hfFullEligible(b,p.combatSlots||b.length)||!power||combo.groups.some(g=>g.arcane)||b.every(u=>f1025Off(u,'formation')))return 0;
 const team=b.map(u=>({...u,h:Math.max(1,u.h||1)}));
 const opening=hfLadderOpening(team,team.length,hfGo4Opening(team,team.length,combo));
 hfAssignFormation(team,team.length,opening);
 if(!team.some(u=>u.hfGo3Uniform||u.hfGo4Followers||u.hfLadderDonors?.length))return 0;
 const targetCount=Math.max(1,enemy.length||team.length),collateral=Math.min(2,targetCount-1);
 const utility=(u,t)=>{const role=f110Role(u),hits=role.count[u.co],extra=p241Extra(u,t,hits),a=Math.max(1,u.a)*f112ColorAtk(u)*p209DPS(u),h=Math.max(1,u.h)*f112ColorHP(u);
  const cadence=hfShapeAbility(u,1,[.20,.30,.40]);
  const pen=hfShapeAbility(u,5,[.10,.15,.20]);
  const chain=hfShapeAbility(u,7,[.25,.30,.35]),ric=hfShapeAbility(u,9,[.25,.35,.45]);
  const execution=hfShapeAbility(u,10,[.60,.85,1.10]);
  const direct=p241Damage(u,t)+cadence*.65+pen*.35+(extra.own*extra.ownRate+extra.allyHits*extra.ally)/Math.max(1,hits);
  const splash=collateral*(chain*.55+ric*.5)+execution*.3;
  const protect=p241Health(u,t)+p241Guard(u)*.8+f130DefenseInfo(u,t).moon*.8+f130DefenseInfo(u,t).guardian*.25;
  return a*(direct+splash+p241Vamp(u,t)*.4)+h*protect;
 };
 const intrinsic=team.reduce((v,u)=>v+Math.max(1,u.a)*f112ColorAtk(u)+Math.max(1,u.h)*f112ColorHP(u),0)||1;
 const withLinks=team.reduce((v,u)=>v+utility(u,team),0);
 for(const u of team){u.hfGo3Uniform=false;u.hfGo4Followers=null;u.hfLadderDonors=null;}
 const without=team.reduce((v,u)=>v+utility(u,team),0);
 return Math.round(clamp(power*(withLinks-without)/intrinsic*.85,0,power*.18));
}
const investment=b=>b.reduce((v,u)=>v+([0,1,3,9][u.lv]||1),0);
function investmentPenalty(before,after,power){const loss=Math.max(0,investment(before)-investment(after));return loss*Math.max(3,power*.018);}

function synergy(b,p,enemy=[],power=0,combo=f77Combos(b,false,true),counts=f117Counts(b)){
 if(!b.length||b.some(u=>u.speedMode||p245Flip(u)))return 0;
 const size=p.combatSlots||b.length,n=Math.max(1,enemy.length||size),stats=b.map((u,i)=>{const raw=f117Stats(u,counts[i]),v=combo.buffs[i],r=f110Role(u);return {a:(raw.a+v.a)*f112ColorAtk(u)*p209DPS(u),h:(raw.h+v.h)*f112ColorHP(u)*f104HP(u),hits:r.count[u.co],hit:r.hit[u.co]};});
 const mass=stats.reduce((s,x)=>s+x.a+x.h,0)||1;let v=0;
 for(let i=0;i<b.length;i++){
  const u=b[i],t=stats[i],c=p241Corner(u),a=t.a,h=t.h,adj=[i-1,i+1].filter(j=>stats[j]);
  const coverage=adj.reduce((s,j)=>s+stats[j].h,0),offense=adj.reduce((s,j)=>s+stats[j].a*stats[j].hits*stats[j].hit,0);
  const chance=f113TargetChance(u,b),avg=1/b.length;
  if(c===2)v+=coverage*p241Tier(u,[.08,.12,.16])*.9; // protect both neighbors, not itself
  if(c===8)v+=coverage*p241Tier(u,[.15,.20,.25])*.40*(.5+Math.min(1,h/Math.max(1,coverage))) - h*Math.max(0,chance-avg)*.04; // durable guardian, not indiscriminate taunt
  if(c===3)v+=offense*p241Tier(u,[.10,.15,.20])*.45;
  if(c===6)v+=offense*p241Tier(u,[.10,.15,.20])*.35;
  const ex=p241Extra(u,b,t.hits),hits=t.hits+ex.count;
  if(c===7){const chain=q=>{const k=Math.min(q+1,4,n-1);return k>0?k*f131ChainRate(k):0;};for(let q=t.hits;q<hits;q++)v+=a*t.hit*(q<t.hits+ex.own?ex.ownRate:ex.ally)*chain(q)*.65;}
  if(c===9)v+=a*t.hit*Math.min(n-1,u.lv===3?4:2)*p241Tier(u,[.25,.35,.45])*.22; // individual opening hit, not total action damage
  if(c===5)v+=offense*p241Tier(u,[.20,.25,.30])*.18;
  if(c===4&&chance>avg)v+=Math.max(0,h-mass/b.length*.45)*.10;
 }
 // Gradient benefits from the longest real ladder, and from donor evolution, not arbitrary corner matching.
 if(['amplitude','parity'].includes(p.architect06?.chosen)){const mods=FormationsArchitectCombat.modifiers({...p,board:b},b.length,1);for(const [id,m] of mods){const i=b.findIndex(u=>u.id===id);if(i<0)continue;const t=stats[i];v+=t.a*(m.damage||0)+(t.a+t.h*.5)*(m.parity||0)*.35;}}
 if(p.architect06?.chosen==='gradient'){const mods=FormationsArchitectCombat.modifiers({...p,board:b},b.length,1);for(const [id,m] of mods){if(!m.share)continue;const i=b.findIndex(u=>u.id===id);if(i<0)continue;const t=stats[i],d=m.share;v+=(t.a+t.h*.5)*d.rate*(.04+.025*d.lv);}}
 return Math.round(Math.max(-power*.04,Math.min(power*.13,power*v/mass)))+hybridValue(b,p,enemy,power,combo);
}
// Value at most one attainable incomplete recipe; completed recipes are already valued by the army power model.
const eligibleCache=new WeakMap();
function arcane(b,p,power=0){
 if(b.length<2||b.some(u=>u.arcaneDisabled110||p245Flip(u)))return 0;
 // Finished recipes already contribute to base power. Do not tempt a CPU away from one
 // by stacking speculative rewards. Greater progression is evaluated as a legal craft.
 if(p261Find(b).length)return 0;
 let cached=eligibleCache.get(p);const key=String(p.tierCap)+':'+JSON.stringify(p.colorGroups1035||null);
 if(!cached||cached.key!==key){cached={key,recipes:FormationsArcane136.eligible(p).map(d=>({d,tier:Math.max(...d.slice(3,6).map(c=>F112_SHAPE_WEIGHTS.findIndex(w=>w&&w[c-1]>0)))}))};eligibleCache.set(p,cached);}
 let best=0;
 for(const {d,tier} of cached.recipes){if(tier>p.tier+1)continue;const q=FormationsArcane136.progress(b,d),n=q.filter(Boolean).length;if(n!==2)continue;
  const anchor=b.find(u=>u.co===d[2]&&p241Corner(u)===d[3]&&!p245Flip(u));
  const hidden=HF94_KEYS.has(d[0]);const rank=hidden?.65:HF93_BY_KEY.has(d[0])?.9:1;
  const fraction=(anchor?.lv||1)*.009+.028,urgency=tier<=p.tier?1:.45;
  best=Math.max(best,Math.min(24,power*fraction*urgency*rank*(q[0]?1:.45)));
 }
 return Math.round(best);
}
// Only transform an active Lesser anchor, using existing legal shop/army color merges.
// Preview the exact result, reject fusion/slot surprises and preserve anchor investment.
function branchCandidates(g,side){return window.f06EvolutionScope?window.f06EvolutionScope(g.p[side],()=>branchCandidatesScoped(g,side)):branchCandidatesScoped(g,side);}
function branchCandidatesScoped(g,side){
 const p=g.p[side],n=g.settings.shapes,b=active(p.board,n),found=p261Find(b).find(x=>HF92_LESSER.some(d=>d[0]===x.key));
 if(!found||!hfFullEligible(b,n))return [];
 const anchor=b[found.ix[0]],i=p.board.indexOf(anchor),branches=HF93_BRANCHES.filter(d=>d[0]===found.key&&f1035Allowed(p,d[1]));
 const candidates=[];
 const add=(r,j,src,cost)=>{if(!r||r.sh!==anchor.sh||r.lv!==anchor.lv||r.co===anchor.co||cost>p.gold)return;const branch=branches.find(d=>d[1]===r.co);if(!branch)return;
  const trial=p.board.slice();trial[i]={...r,id:anchor.id,reserve107:anchor.reserve107};if(src==='party')trial.splice(j,1);
  const after=f120Preview(trial),deployed=active(after,n);if(deployed.length!==n||after.length!==trial.length||!p261Find(deployed).some(x=>x.key===branch[2]))return;
  candidates.push({b:after,cost,branch:branch[2],m:src==='shop'?{act:'shoparmymerge',i,j,scope:'color'}:{act:'partycombine',i,j,op:'add',scope:'color'}});
 };
 for(let j=0;j<p.shop.length;j++){if(p.shop[j].lv!==1)continue;const r=window.p218Test?.mergeOffer(p,i,j,'color');if(r)add(r.u,j,'shop',r.cost);}
 for(let j=0;j<p.board.length;j++)if(!b.includes(p.board[j])&&p.board[j].lv===1){const r=f121Merge(p,'party',i,j,'add','color');if(r)add(r,j,'party',f111MergeCost('color',anchor,p.board[j]));}
 return candidates;
}
function evolveArcane(g,side){const p=g.p[side];if(g.round<3||!g.settings.arenaMode110||g.settings.arcane110===false||p.ready)return false;
 const candidates=branchCandidates(g,side);if(!candidates.length)return false;
 const op=f89Opponent(g,side),enemy=op?g.p[op.i].prev||[]:[],base=boardValue(g,side,p.board,enemy);
 for(const x of candidates)x.val=boardValue(g,side,x.b,enemy)+base*.035-x.cost*Math.max(2,base*.007);
 candidates.sort((a,b)=>b.val-a.val);let best=candidates[0];
 if(enemy.length){const old=scoutScore(g,side,p.board,enemy,op);best=candidates.slice(0,2).map(x=>({...x,scout:scoutScore(g,side,x.b,enemy,op)})).sort((a,b)=>b.scout-a.scout||b.val-a.val)[0];if(best.scout<old-.015||best.scout<old+.025&&best.val<=base)return false;}
 else if(best.val<=base+2)return false;
 return f77Action(g,side,best.m);
}
// Test the top candidates against the *previous* public opponent board. Never touch live RNG or enemy recruitment.
function scoutScore(g,side,board,enemy,op){
 if(!enemy?.length)return null;const me=g.p[side],other=g.p[op.i],clone=x=>JSON.parse(JSON.stringify(x));let score=0;
 for(let k=0;k<4;k++){const p=[{...clone(me),board:clone(active(board,g.settings.shapes))},{...clone(other),board:clone(enemy),architect06:other.architect06?{...clone(other.architect06),effect:null}:undefined}];if(k%2)p.reverse();const test={p,settings:{...g.settings},seed:(73471+g.round*7919+Math.floor(k/2)*104729)>>>0,round:g.round,wins:[0,0],lobby89:true};const r=FormationsArchitectCombat.fight(test,f89PairFight),own=k%2,last=r.frames?.at(-1)?.b||[],hp=t=>(t||[]).reduce((s,u)=>s+Math.max(0,u.h||0),0);const a=hp(last[own]),b=hp(last[1-own]);score+=(r.winner===own?1:r.winner===1-own?0:.5)+.1*(a-b)/Math.max(1,a+b);}
 return score/4;
}
function boardValue(g,side,board,enemy){const p=g.p[side],b=active(board,g.settings.shapes),c=f77Combos(b,false,true),count=f117Counts(b),base=f99ArmyPower(b,c,count).total;return base+synergy(b,p,enemy,base,c,count)+(g.settings.arcane110===false?0:arcane(b,p,base));}
function completeRecipe(g,side){const p=g.p[side];if(!g.settings.arenaMode110||g.settings.arcane110===false||g.round<3||p.board.length<2||p.gold<1||p.board.some(p245Flip))return false;const n=g.settings.shapes,board=p.board,op=f89Opponent(g,side),enemy=op?g.p[op.i].prev||[]:[],deployed=active(board,n),before=new Set(p261Find(deployed).map(x=>x.key)),recipes=FormationsArcane136.eligible(p).filter(d=>!before.has(d[0])&&FormationsArcane136.progress(deployed,d).filter(Boolean).length===2);if(before.size||!recipes.length)return false;const base=boardValue(g,side,board,enemy),candidates=[];const consider=(b,m,cost)=>{const trial=f120Preview(b);if(trial.length!==b.length)return;const arc=p261Find(active(trial,n));if(!arc.some(x=>recipes.some(d=>d[0]===x.key)))return;const val=boardValue(g,side,trial,enemy)-cost*3;if(val>base+Math.max(3,base*.012))candidates.push({b:trial,m,val});};
 for(let i=0;i<board.length;i++){for(const delta of [-1,1]){const u=p244Adjusted(p,'party',i,delta);if(u){const b=board.slice();b[i]=u;consider(b,{act:'adjustshape',z:'party',i,delta,unit:board[i].id,stance:!!p.flip245,shape:board[i].sh},p259AdjustCost(delta,board[i]));}}for(let j=0;j<board.length;j++){if(i===j)continue;const b=board.slice();b.splice(j,0,b.splice(i,1)[0]);consider(b,{act:'move',i,j},0);}}
 if(board.length<p219Capacity(p))for(let i=0;i<p.shop.length;i++){const u=p.shop[i],cost=f102Cost(u);if(cost>p.gold)continue;for(let j=0;j<=Math.min(n,board.length);j++){const b=board.slice();b.splice(j,0,u);consider(b,{act:'buyat',i,j},cost);}}
 if(!candidates.length)return false;candidates.sort((a,b)=>b.val-a.val);let best=candidates[0];if(enemy.length){const old=scoutScore(g,side,board,enemy,op);best=candidates.slice(0,2).map(x=>({...x,scout:scoutScore(g,side,x.b,enemy,op)})).sort((a,b)=>b.scout-a.scout||b.val-a.val)[0];if(best.scout<old-.02)return false;}return f77Action(g,side,best.m);
}
function finalOrder(g,side){const p=g.p[side];if(!g.settings.arenaMode110||g.settings.journey||g.settings.campaign||g.settings.beginner08||g.settings.tutorial08!=null||p.board.length<2)return false;const op=f89Opponent(g,side),enemy=op?g.p[op.i].prev||[]:[];const score=b=>boardValue(g,side,b,enemy);let changed=false;for(let pass=0;pass<1;pass++){const original=p.board,base=score(original),candidates=[];for(let i=0;i<original.length;i++)for(let j=0;j<original.length;j++){if(i===j)continue;const b=original.slice();b.splice(j,0,b.splice(i,1)[0]);if(f120Preview(b).length!==b.length)continue;const v=score(b);if(v>=base*.96)candidates.push({b,v,m:{act:'move',i,j}});}candidates.sort((a,b)=>b.v-a.v);let best=candidates[0];if(!best)break;if(enemy.length&&g.round>=3){const old=scoutScore(g,side,original,enemy,op);best=candidates.slice(0,3).map(x=>({...x,scout:scoutScore(g,side,x.b,enemy,op)})).sort((a,b)=>b.scout-a.scout||b.v-a.v)[0];if(best.scout<old+.025)break;}else if(best.v<base+Math.max(2,base*.008))break;if(!f77Action(g,side,best.m))break;changed=true;}return changed;}
window.FormationsAI138={synergy,arcane,finalOrder,completeRecipe,scoutScore,hybridValue,branchCandidates,evolveArcane,investment,investmentPenalty};
})();
