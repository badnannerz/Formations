
function p251TauntState(u){return u.tauntShield===-1?-1:u.tauntShield?1:0;}
function p251MergeTaunt(units){return units.map(p251TauntState).find(x=>x!==0)||false;}
let p250Fallback=false;
function p250Enabled(){try{return FormationsSave.getItem('rooted-formations-flip')==='1'}catch(e){return p250Fallback}}
function p250Set(value){p250Fallback=!!value;try{FormationsSave.setItem('rooted-formations-flip',value?'1':'0')}catch(e){} }
function p250Control(){const b=document.createElement('button');b.type='button';b.dataset.flip250='';b.setAttribute('role','switch');const update=()=>{const enabled=p250Enabled();b.textContent='Formations Flip: '+(enabled?'On':'Off');b.setAttribute('aria-checked',String(enabled));};b.onclick=()=>{p250Set(!p250Enabled());document.querySelectorAll('[data-flip250]').forEach(el=>{el.textContent='Formations Flip: '+(p250Enabled()?'On':'Off');el.setAttribute('aria-checked',String(p250Enabled()));});};update();return b;}
