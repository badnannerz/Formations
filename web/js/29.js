
// Phase 5: native hybrid inheritance, strongest living donor only.
const R352_NATIVE={19:{6:[.18,.19,.07]},20:{7:[.05,.07,.035]},9:{7:[.025,.025,.008],8:[.15,.09,.01]},12:{6:[.36,.21,.01],7:[.025,.065,.008]},11:{6:[.22,.18,.035],8:[.04,.17,.02]}};
const R352_CASAL=[0,.65,.65,.65];
function r352Native(u,c){return (u.co===c?R351_RATES[c]:R352_NATIVE[u.co]?.[c])?.[u.lv-1]||0;}
function r352Personal(u,c,team){if(u.h!==undefined&&u.h<=0)return 0;if(u.co!==21)return r352Native(u,c);return R352_CASAL[u.lv]*Math.max(0,...team.map(x=>x!==u&&x.co!==21&&(x.h===undefined||x.h>0)?r352Native(x,c)*p214Weight(team,u,x):0));}
r351Coverage=function(u,c){if(c===undefined)return 0;const team=u.f148Team||[u];return Math.max(0,...team.map(x=>r352Personal(x,c,team)*(x===u?1:[19,20,21].includes(x.co)?0:p214Weight(team,x,u))));};
const r352ColorBefore=f171Color;
f171Color=function(c){return r352ColorBefore(c)+([9,11,12,19,20,21].includes(c)?f171Card('Pure · hybrid counter inheritance','<p>Pink inherits personal Blast Guard, Olive inherits personal Cascade Guard, Umbral inherits Cascade and Pierce Guard, Astral inherits Blast and Cascade Guard, and Spectral inherits Blast and Pierce Guard. Casal collects 100% from primaries and 75% total from other eligible living allies, divided by their native color components, without adjacency weighting. Stacked effects have caps. Pink and Olive do not transmit innate counter powers. Casal extends inherited support powers. Only the strongest living source applies. Guards target the matching enemy family; Speed is unchanged.</p>'+f171Table(['Hybrid','Counter family','Aura coefficient N/G/P'],Object.entries(R352_NATIVE).flatMap(([id,rs])=>Object.entries(rs).map(([k,v])=>[F77_CO[id],F77_CO[{6:4,7:2,8:5}[k]],v.map(x=>(100*x).toFixed(1)+'%').join(' / ')])))):'');};

