
function p251TauntState(u){return u.tauntShield===-1?-1:u.tauntShield?1:0;}
function p251MergeTaunt(units){return units.map(p251TauntState).find(x=>x!==0)||false;}
let p250Fallback=false;
// Legacy orientation is retired; the compatibility field remains false for old save schemas.
function p250Enabled(){return false;}
function p250Set(value){p250Fallback=false;}
function p250Control(){const b=document.createElement('span');b.hidden=true;b.dataset.flip250='';return b;}
