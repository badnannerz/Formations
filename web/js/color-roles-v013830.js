/* Short, non-color-dependent role cues for standard Arena recruits. */
(()=>{
'use strict';
const roles={0:'Burst',1:'Splash',2:'Multihit + splash',3:'Multihit',4:'Burst + splash',5:'Multihit + armor pierce',6:'Splash guard',7:'Multihit thorn guard',8:'Burst guard',9:'Thorns + burst guard',10:'Adaptive wildcard',11:'Splash + burst guard',12:'Splash + thorn guard',13:'Multihit + light splash',14:'Multihit + wide splash',15:'Burst + light splash',16:'Burst + wide splash',17:'Heavy hits + pierce',18:'Fast hits + pierce',19:'Burst + lifesteal',20:'Multihit + thorns',21:'Copies ally powers'};
const weaknesses={9:'Weak against Blue / splash',11:'Weak against Yellow / multihit',12:'Weak against Red / burst'};
const short={...roles,7:'Thorn guard'};
const pairs=[[0,8],[3,7],[1,6]];
const active=()=>{try{return !P238_SPEED}catch(_){return true}};
function keyHTML(){return '<h3>Color roles</h3><p>Attack styles and their natural guard counterparts.</p><div class="f830-role-key">'+pairs.map(([a,b])=>[a,b].map(c=>`<div><strong><span aria-hidden="true" class="f830-role-dot" style="--role-color:${F77_HEX[c]}"></span>${F77_CO[c]}</strong><span>${roles[c]}</span></div>`).join('')).join('')+'</div><p>Support hybrids lack one guard: Umbral is weak against Blue / splash, Spectral against Yellow / multihit, and Astral against Red / burst. Guards specialize against an attack style; they do not guarantee a win. Shape, evolution and formation abilities also matter.</p>'}
const oldTile=f86Tile;f86Tile=function(u,zone,i,combat=false){let h=oldTile.apply(this,arguments);if(!combat&&roles[u.co]&&active()){
 h=h.replace(/aria-label="([^"]*)"/,(_,s)=>`aria-label="${s}, color role: ${roles[u.co]}"`);
 if(zone==='shop'){
 const ingredients=u.co>=13&&u.co<=18?p260Parents(u.co):[],recipe=ingredients.length===2?ingredients.map(c=>F77_CO[c]).join(' + '):'';
 const initials={0:'R',1:'B',2:'G',3:'Y',4:'P',5:'O'};
 const preview=recipe?`<span class="f55-shop-recipe" title="${esc(F77_CO[u.co]+' = '+recipe)}" aria-hidden="true">${ingredients.map(c=>`<span style="--ingredient:${F77_HEX[c]}">${initials[c]}</span>`).join('<i>+</i>')}</span>`:'';
 if(recipe)h=h.replace(/aria-label="([^"]*)"/,(_,s)=>`aria-label="${s}, recipe: ${esc(recipe)}"`);
 h=h.replace('</button>',`<span class="f830-role" title="${F77_CO[u.co]} · ${roles[u.co]}">${short[u.co]}</span>${preview}</button>`);
 }
 }return h;};
const oldInspect=f86Inspect;f86Inspect=function(z,i){const r=oldInspect.apply(this,arguments);if(!active())return r;const v=f86View(),p=v.me,u=z==='shop'?p.shop[i]:z==='held'?p.held:z==='rival'?v.other.prev[i]:p.board[i];if(!u||!(roles[u.co]||weaknesses[u.co]))return r;const header=document.querySelector('.f86dialog .r319-sunny-head, .f86dialog .f86inspecthead');if(header&&!header.querySelector('.f830-inspect-role')){const label=document.createElement('p');label.className='f830-inspect-role';label.textContent=roles[u.co]?'Color role: '+roles[u.co]:weaknesses[u.co];header.after(label);}return r;};
const oldRender=f77Render;f77Render=function(){const r=oldRender.apply(this,arguments);try{const v=f77&&f86View(),controls=document.querySelector('.f91board .f86controls');if(v?.phase==='recruit'&&controls&&active()&&!controls.querySelector('.f830-role-button')){const b=document.createElement('button');b.type='button';b.className='f830-role-button';b.textContent='Colors';b.setAttribute('aria-label','Color recipes and roles for this Arena');b.title='Color recipes and roles';b.onclick=()=>v.settings?.arenaMode110&&window.FormationsLegend?window.FormationsLegend.openColors():f86Dialog(keyHTML());const battle=controls.querySelector('.f1389-ready');controls.insertBefore(b,battle||null);}}catch(e){console.warn('Color roles unavailable',e);}return r;};
const css=document.createElement('style');css.id='f830-color-roles-style';css.textContent=`
.f86tile[data-zone="shop"] .f830-role{font:600 clamp(9px,2.55vw,12px)/1.05 system-ui,sans-serif;color:#f1e8cf;display:block;text-align:center;max-width:100%;white-space:normal;overflow-wrap:normal;pointer-events:none;flex:none}
html body #panel .f1389-compact .f86shoprow .f86tile:has(.f830-role)>svg{max-height:58%!important}
.f830-inspect-role{font-weight:700;color:#f7d482;margin:3px 0!important}
.f830-role-key{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:8px 0}.f830-role-key>div{display:flex;flex-direction:column;gap:4px;border:1px solid #567462;border-radius:6px;padding:8px;color:#f2e6cf;min-width:0}.f830-role-key strong{display:flex;align-items:center;gap:6px;font-size:14px}.f830-role-key span:not(.f830-role-dot){font-size:13px}.f830-role-dot{display:inline-block;width:14px;height:14px;border-radius:50%;background:var(--role-color);border:1px solid #e7e7e7;flex:none}.f830-role-button{white-space:nowrap}
.f86tile[data-zone="shop"] .f55-shop-recipe{display:flex;align-items:center;justify-content:center;gap:2px;flex:none;max-width:100%;pointer-events:none;font:700 9px/1 system-ui,sans-serif;color:#f1e8cf}
.f55-shop-recipe>span{display:grid;place-items:center;width:12px;height:12px;box-sizing:border-box;border-radius:50%;background:var(--ingredient);color:#080e0b;text-shadow:0 0 2px #fff;border:1px solid #eeeeee80;font-size:8px}
.f55-shop-recipe>i{font-style:normal;font-size:9px}
html body #panel .f1389-compact .f86shoprow .f86tile[data-zone="shop"]:has(.f55-shop-recipe)>svg{max-height:38%!important;min-height:0!important}

`;document.head.append(css);
window.FormationsColorRoles=Object.freeze({roles:Object.freeze(roles),short:Object.freeze(short),keyHTML});
})();
