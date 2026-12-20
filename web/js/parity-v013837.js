/* Parity: stance is a stat trade-off with legacy silhouette artwork only. */
(()=>{
function migrate(g){if(!g?.p)return g;g.settings.flipEnabled=false;for(const p of g.p){p.flip245=false;for(const u of [...(p.board||[]),...(p.shop||[]),...(p.prev||[]),p.held].filter(Boolean)){u.flip245=false;if(p.architect06?.chosen!=='parity')delete u.parityDefense37;}}return g;}
const oldNew=f89New;f89New=function(s,h,seed){return migrate(oldNew({...s,flipEnabled:false},h,seed));};
const oldResume=p137RefreshSavedArmy;p137RefreshSavedArmy=function(g){return migrate(oldResume(g));};
const oldAction=f77Action;f77Action=function(g,i,m){if(m.act==='flipteam')return false;return oldAction(g,i,m);};
const oldInspect=f86Inspect;f86Inspect=function(z,i){const out=oldInspect.apply(this,arguments),p=f86View()?.me,u=z==='party'?p?.board[i]:z==='rival'?f86View()?.other?.prev[i]:null;if(u?.parityDefense37){const d=document.querySelector('.f86dialog');if(d){const el=document.createElement('p');el.className='parity37-detail';const even=(p241Corner(u)%2)===0;el.textContent=(even?'Offensive stance · 120% ATK · 80% maximum HP. ':'Defensive stance · 80% ATK · 120% maximum HP. ')+'Flipped appearance only; native abilities unchanged.';d.querySelector('.f86inspecthead')?.after(el);}}return out;};
const css=document.createElement('style');css.textContent='[data-flip250],[data-command="flipteam"],[data-p245-lab],#r348-flip,[data-p286-filter="stance"],[data-p273-filter="stance"]{display:none!important}.parity37-detail{color:#a4dcff;font-weight:600}';document.head.append(css);
// Clean retired orientation filters and outdated guide cards from the active UI.
const oldShow=f171Show;f171Show=function(page,push){const result=oldShow.apply(this,arguments);const root=document.querySelector('#fg171');if(root){for(const e of root.querySelectorAll('select'))if(e.id==='r348-flip'||e.dataset.p286Filter==='stance'||e.dataset.p273Filter==='stance'){e.value=e.id==='r348-flip'?'0':'all';e.closest('label')?.setAttribute('hidden','');}for(const card of root.querySelectorAll('.fg-card')){const title=card.querySelector('h2,h3')?.textContent||'';if(/flip calibration|experimental evolution and flip/i.test(title))card.hidden=true;}}return result;};
window.FormationsParity37={migrate,retired:P837_RETIRED_ARC.slice()};
})();
