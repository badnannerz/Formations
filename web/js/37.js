
// Phase 11B, candidate: limited coordination dividend for low-contribution Arcane recipes.
const R360_WEAK=new Set(['crimsonfocus','conduitbastion','conduitprism','crimson','blood','azurefort','circuit','grove','astralrefuge','stillwater','azureward','thornhalo','communion','thorn','aegis','goldenseal','azureseal']);
function r360Rate(key){return R360_WEAK.has(key)?(.025+.005*((P271_ARC[key]?.[0]||1)-1)):0;}
const r360Combos=f77Combos;
f77Combos=function(b,...args){const c=r360Combos(b,...args);if(P238_SPEED||b.some(u=>u.speedMode))return c;const g=c.groups.filter(g=>g.arcane&&r360Rate(g.key)>0).sort((a,b)=>r360Rate(b.key)-r360Rate(a.key)||a.key.localeCompare(b.key))[0];if(!g)return c;const stats=g.ix.map(i=>f117Stats(b[i],1)),rate=r360Rate(g.key),avg=k=>stats.reduce((s,u)=>s+u[k],0)/stats.length;g.bonus={...g.bonus,a:avg('a')*rate,h:avg('h')*rate};for(const i of g.ix){c.buffs[i].a+=g.bonus.a;c.buffs[i].h+=g.bonus.h;}return c;};
const r360Detail=p271Detail;p271Detail=function(k,d){return r360Detail(k,d)+(r360Rate(k)?' · Coordination: '+Number((r360Rate(k)*100).toFixed(1))+'% of the three members’ average innate starting ATK and HP added to each member. Only the highest-rate eligible Arcane dividend applies per army; starting stats persist.':'');};

