// Clarity layer: preserve the battle engine, existing menus and advanced detail pages.
(()=>{
'use strict';
const oldInspect=f86Inspect,oldRender=f77Render,oldPaint=p305SelectionPaint;
const rank=u=>['','Normal','Gold','Platinum'][u.lv]||'Recruit';
const name=u=>F77_CO[u.co]+' '+p245Name(u);
const get=(v,z,i)=>z==='shop'?v.me.shop[i]:z==='party'?v.me.board[i]:z==='held'?v.me.held:z==='rival'?v.other.prev?.[i]:null;
const context=()=>{try{return f77&&f86View()}catch{return null}};
const guided=v=>!!(v?.settings?.journey||v?.settings?.tutorial08!==undefined);
function reason(g,b){
 const units=g.ix.map(i=>b[i]).filter(Boolean),c=units.map(u=>F83_CORNERS[u.sh]),co=units.map(u=>F77_CO[u.co]);
 if(g.arcane)return 'Recipe: '+units.map(name).join(' + ')+'.';
 switch(g.name){
 case 'Same shape':return 'Adjacent recruits share the '+p245Name(units[0])+' shape.';
 case 'Same color':return 'Adjacent recruits match the '+F77_CO[g.tribe??units[0].co]+' tribe (including compatible hybrids or Rainbow).';
 case 'Alternating shapes':return 'Shapes alternate: '+c.join(' – ')+'.';
 case 'Alternating colors':return 'Compatible colors alternate: '+co.join(' – ')+'.';
 case 'Ascending corner ladder':case 'Descending corner ladder':case 'Pyramid':return 'Corner pattern: '+c.join(' – ')+'.';
 case 'All different shapes':return 'Every shape in these slots is different.';
 default:return 'Matched formation in slots '+g.ix.map(i=>i+1).join(', ')+'. Shapes: '+c.join(' – ')+'. Colors: '+co.join(' – ')+'.';
 }
}
function formationData(v){
 const b=f183Active(v.me.board,v.settings.shapes),combo=f77Combos(b,true,true);
 return {deployed:b.length,capacity:f183Limit(v.settings.shapes),groups:combo.groups.map(g=>({name:f95Label(g),slots:g.ix.map(i=>i+1),reason:reason(g,b),bonus:g.arcane?(g.detail||'Special recipe ability; see Field Guide.'):f79BonusText(g)||g.detail||'See detailed formation rules.'})),pending:[...new Set((combo.pending||[]).flatMap(p=>p.names||[]))]};
}
function formations(){
 const v=context();if(!v||v.phase!=='recruit')return;
 const d=formationData(v),html=d.groups.map(g=>'<article><h4>'+esc(g.name)+'</h4><small>Slots '+g.slots.join(' · ')+'</small><p>'+esc(g.reason)+'</p><p><b>Effect:</b> '+esc(g.bonus)+'</p></article>').join('');
 const pending=d.pending.length?'<p><b>Possible next formation:</b> '+esc(d.pending.join(', '))+'. Add a matching third recruit; no bonus yet.</p>':'';
 f86Dialog('<section class="a08-explain"><h3>Why this army works</h3><p>'+d.deployed+'/'+d.capacity+' deployed · reserves do not fight.</p>'+ (html||'<p>No active formation yet. Try three adjacent matching shapes, matching colors or an ascending corner ladder.</p>')+pending+'<small>Formation effects are calculated for the indicated deployed members. See the Field Guide for exact rules.</small></section>');
}
function actionButton(parent,label,disabled,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled;b.onclick=fn;parent.append(b);return b;}
f86Inspect=function(z,i){
 const v=context(),u=v&&get(v,z,i);const r=oldInspect(z,i);if(!u||!v||guided(v)||v.phase!=='recruit')return r;
 const body=document.querySelector('.f86dialog .r319-sunny');if(!body)return r;
 const p=v.me,n=f183Limit(v.settings.shapes),isParty=z==='party',isShop=z==='shop',reserve=isParty&&i>=n;
 const facts=document.createElement('div');facts.className='a08-recruit-facts';
 const position=isParty?(reserve?'Reserve · does not fight':'Deployed · slot '+(i+1)):isShop?'Shop · '+f102Cost(u)+'g':z==='held'?'Held · not deployed':'Rival scout';
 facts.textContent=rank(u)+' · '+F83_CORNERS[u.sh]+' corners · '+(p245Off(u)?'Offense':'Defense')+' · '+position;
 body.querySelector('.r319-sunny-head')?.after(facts);
 // Remove obsolete split-channel vocabulary from the simplified view only.
 for(const el of body.querySelectorAll('p'))if(el.textContent.includes('magic penetration'))el.textContent=el.textContent.replace('armor or magic penetration','armor penetration');
 const row=document.createElement('div');row.className='a08-inspect-actions';
 const act=(type,extra={})=>{const now=context(),index=now&& (z==='shop'?now.me.shop:z==='party'?now.me.board:[]).findIndex(q=>q.id===u.id);if(!now||now.id!==v.id||now.round!==v.round||now.me.ready||index<0)return;body.closest('.f86overlay')?.remove();f86Send({act:type,i:index,...extra});};
 if(!p.ready&&!p.auto){
  if(isShop)actionButton(row,'Recruit · '+f102Cost(u)+'g',p.gold<f102Cost(u)||p.board.length>=p219Capacity(p),()=>act('buy'));
  if(isParty){actionButton(row,'Move left',i===0,()=>act('move',{j:i-1}));actionButton(row,'Move right',i>=p.board.length-1,()=>act('move',{j:i+1}));}
 }
 if(row.children.length)body.querySelector('[data-r319-details]')?.before(row);
 return r;
};
function decorateSelection(){
 const v=context(),root=document.querySelector('.f91board');if(!v||!root||v.phase!=='recruit'||guided(v))return;
 const sum=root.querySelector('#f86summary'),pick=f77.p305Selected;
 if(!sum||v.settings.beginner08)return;
 const u=pick&&(pick.z==='held'?v.me.held:f87List(v.me,pick.z)?.find(q=>q.id===pick.id));
 const state=u&&!f77.toolMode?pick.z+':'+u.id:'none';
 if(sum.dataset.a08Selection===state)return;
 sum.dataset.a08Selection=state;
 sum.querySelector('.a08-inline-info')?.remove();if(!u||f77.toolMode)return;
 const i=pick.z==='held'?0:f87List(v.me,pick.z).findIndex(q=>q.id===u.id);
 // Keep the existing Power and Optimize controls when a recruit is selected.
 const btn=actionButton(sum,name(u)+' · Info',false,()=>f86Inspect(pick.z,i));btn.className='a08-inline-info';
}
p305SelectionPaint=function(){const r=oldPaint();decorateSelection();return r;};
f77Render=function(){
 const r=oldRender(),v=context(),root=document.querySelector('.f91board');if(!v||!root||v.phase!=='recruit'||guided(v))return r;
 const title=root.querySelector('.f189title > strong');
 if(title&&!title.querySelector('button')){
  const label=title.textContent,b=document.createElement('button');b.className='a08-formation-name';const name=document.createElement('span'),info=document.createElement('span');name.className='f13810-name';name.textContent=label;info.className='f13810-info';info.textContent='ⓘ';info.setAttribute('aria-hidden','true');b.append(name,info);b.title='Explain active formations';b.setAttribute('aria-label','Explain formations: '+label);b.onclick=formations;title.replaceChildren(b);
 }
 const sum=root.querySelector('#f86summary');if(sum){delete sum.dataset.a08Selection;decorateSelection();}
 return r;
};
const style=document.createElement('style');style.textContent=`
.a08-explain article{border-top:1px solid #54735b;padding:8px 0}.a08-explain h4{margin:0 0 3px}.a08-explain p{margin:5px 0;line-height:1.4}.a08-explain small{color:#a9c9b5}
.a08-recruit-facts{font-size:12px;line-height:1.4;color:#bce0c7;border-bottom:1px solid #54735b;padding:6px 0}
.a08-inspect-actions{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.a08-inspect-actions button{flex:1;min-width:75px;min-height:44px!important}
.f189title>strong:has(.a08-formation-name){min-width:0;overflow:hidden}.a08-formation-name,.a08-inline-info{font:inherit!important;background:none!important;border:0!important;box-shadow:none!important;color:inherit!important;max-width:100%;padding:0 2px!important;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.a08-formation-name:focus-visible,.a08-inline-info:focus-visible{outline:2px solid #dfefb0!important;outline-offset:-2px}
`;document.head.append(style);
window.FormationsClarity={formationData,reason};
})();
