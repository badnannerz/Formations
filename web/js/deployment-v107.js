/* Explicit deployment: compact within each row, never silently promote reserves. */
(()=>{
'use strict';
const oldAction=f77Action,oldDrop=f86Drop,oldRender=f77Render,oldOptimize=f127Optimize;
const hasState=b=>b.some(u=>Object.hasOwn(u,'reserve107'));
const enabled=(settings,p)=>p?.evolutionRules06===1&&!settings?.journey&&!settings?.campaign&&settings?.tutorial08==null;
const mark=(b,n)=>{if(!hasState(b))b.forEach((u,i)=>{u.reserve107=i>=n;});else b.forEach(u=>{u.reserve107=!!u.reserve107;});};
const normalize=(b,n)=>{let a=b.filter(u=>!u.reserve107),r=b.filter(u=>u.reserve107);if(a.length>n){const extra=a.splice(n);extra.forEach(u=>u.reserve107=true);r=extra.concat(r);}return a.concat(r);};
let manual=false;
f127Optimize=function(b,n){if(!manual||!hasState(b))return oldOptimize(b,n);const a=f183Active(b,n),r=b.filter(u=>u.reserve107),res=oldOptimize(a,n);return {...res,board:res.board.concat(r)};};
f77Action=function(g,side,m){
 const p=g.p[side],n=f183Limit(g.settings?.shapes);
 if(!enabled(g.settings,p)||g.phase!=='recruit'||side>=g.humans||!p||p.ready||p.hp<=0)return oldAction(g,side,m);
 if(p.auto||m.act==='auto'){if(p.auto)p.board.forEach(u=>delete u.reserve107);return oldAction(g,side,m);}
 mark(p.board,n);const before=p.board.slice(),active=before.filter(u=>!u.reserve107).length,bench=before.length-active,ids=new Map(before.map(u=>[u.id,!!u.reserve107]));
 let dest=null,moved=null,swap=null;
 const row=m.row107==='bench'||m.row107==='army'?m.row107:null;
 const purchase=['buy','buyat','buyheld','heldat'].includes(m.act);
 if(['colorsplit','splitrandom'].includes(m.act)&&m.z==='party'&&before[m.i]?.reserve107&&bench>=4)return false;
 if(purchase){dest=row?row==='bench':(['buyat','heldat'].includes(m.act)&&m.j<active?false:active>=n);if(dest&&bench>=4)return false;if(!dest&&active>=n&&bench>=4)return false;
  if(['buy','buyheld'].includes(m.act))m={...m,act:m.act==='buy'?'buyat':'heldat',j:dest?before.length:active};else m={...m,j:dest?Math.max(active,Math.min(before.length,m.j)):Math.min(active,m.j)};
 }
 if(m.act==='move'&&before[m.i]){
  moved=before[m.i];dest=row?row==='bench':!!before[m.j]?.reserve107;
  if(dest!==!!moved.reserve107){const full=dest?bench>=4:active>=n;if(full){swap=before[m.j];if(!swap||!!swap.reserve107!==dest)return false;}}
  const j=Math.max(0,Math.min(before.length-1,m.j));if(j===m.i&&dest!==!!moved.reserve107){moved.reserve107=dest;if(swap)swap.reserve107=!dest;p.board=normalize(p.board,n);return true;}
  m={...m,j};
 }
 const source=before[m.i],oldManual=manual;manual=true;let ok;try{ok=oldAction(g,side,m);}finally{manual=oldManual;}
 if(!ok)return ok;
 for(const u of p.board){if(ids.has(u.id))u.reserve107=ids.get(u.id);else if(purchase)u.reserve107=dest;else if(typeof u.reserve107!=='boolean')u.reserve107=!!source?.reserve107;}
 if(moved){const u=p.board.find(x=>x.id===moved.id);if(u)u.reserve107=dest;if(swap){const v=p.board.find(x=>x.id===swap.id);if(v)v.reserve107=!dest;}}
 p.board=normalize(p.board,n);return ok;
};
f86Drop=function(src,target){
 const v=f77&&f86View(),p=v?.me,slot=target?.closest?.('.f86slot'),row=slot?.dataset.row107,z=src?.dataset.zone;
 if(!enabled(v?.settings,p)||!row||!['party','shop','held'].includes(z)||['merge','intersection'].includes(f77.toolMode))return oldDrop(src,target);
 if(p.ready||p.auto)return;
 const i=Number(src.dataset.i),j=Number(slot.dataset.target107),active=f183Active(p.board,v.settings.shapes).length;
 if(z==='party'){const u=p.board[i];if(!u)return;const same=(i>=active)===(row==='bench');let at=j;if(target.dataset.drop==='insert'&&target.classList.contains('after')&&slot.dataset.empty107!=='1')at++;if(i<at&&slot.dataset.empty107==='1')at--;if(same&&i===at)return;return f86Send({act:'move',i,j:Math.max(0,at),row107:row});}
 return f86Send({act:z==='shop'?'buyat':'heldat',i,j:Math.min(j,p.board.length),row107:row});
};
f77Render=function(){const result=oldRender.apply(this,arguments),v=f77&&f86View(),p=v?.me;if(!enabled(v?.settings,p)||v.phase!=='recruit')return result;
 const root=document.querySelector('.p219-army'),army=root?.querySelector('.f86party:not(.p219-bench)'),bench=root?.querySelector('.p219-bench');if(!army||!bench)return result;
 const n=f183Limit(v.settings.shapes),a=f183Active(p.board,n).length,b=p.board.length,slots=[...army.children,...bench.children].filter(x=>x.classList.contains('f86slot')).sort((x,y)=>Number(x.dataset.i)-Number(y.dataset.i));if(slots.length!==n+4)return result;
 const activeSlots=slots.slice(0,a),reserveSlots=slots.slice(a,b),empty=slots.slice(b),armySlots=activeSlots.concat(empty.splice(0,n-a)),benchSlots=reserveSlots.concat(empty);
 function arrange(row,items,isBench){for(const [i,s] of items.entries()){row.append(s);const occupied=!!s.querySelector('[data-zone="party"]'),idx=Number(s.dataset.i);s.dataset.row107=isBench?'bench':'army';s.dataset.empty107=occupied?'0':'1';s.dataset.target107=String(occupied?idx:isBench?b:a);s.classList.toggle('f183reserve',isBench);s.classList.toggle('f183boundary',isBench&&i===0);s.dataset.label=occupied?String(i+1):'+';s.setAttribute('aria-label',occupied?`${isBench?'Bench':'Army'} recruit ${i+1}`:`Empty ${isBench?'bench':'army'} slot`);}}
 arrange(army,armySlots,false);arrange(bench,benchSlots,true);const label=root.querySelector('.p219-bench-label small');if(label)label.textContent=`${b-a}/4 · reserves`;
 return result;
};
window.FormationsDeployment107={normalize,mark};
})();
