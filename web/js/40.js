
// Pure only: small conditional Arcane counter coordination, tertiary & Flip calibration.
function r363Counter(c,t){return R350_EDGE[r350Family(c)]===t||R350_PRIMARY[c]===t||({6:4,7:2,8:5}[c]===t);}
function r363ArcEdge(u,v){const t=r350Family(v.co);if(![2,4,5].includes(t))return 0;let best=0;for(const g of u.p261Arcs||[]){if(!g.members.includes(u)||g.anchor.h<=0||g.anchor.p261Broken||new Set(g.members.map(x=>r350Family(x.co))).size<2)continue;const allies=g.members.filter(x=>x!==g.anchor);if(allies.length!==2||!allies.every(x=>x.h>0&&r363Counter(x.co,t)))continue;best=Math.max(best,.24+.015*((P271_ARC[g.key]?.[0]||1)-1));}return best;}
const r363AffinityBefore=f97Affinity;
f97Affinity=function(u,v){const a=r363AffinityBefore(u,v);if(P238_SPEED||u.speedMode||v.speedMode)return a;return a*(1+r363ArcEdge(u,v))/(1+r363ArcEdge(v,u))*(p245Flip(u)?({3:.94,9:.97}[p241Corner(u)]||1):1);};
const r363LeanBefore=r350Lean;
r350Lean=function(c,t,l){const k=r363LeanBefore(c,t,l);if(P238_SPEED||![13,16].includes(c))return k;return k>1?1+(k-1)*.65:k;};

const r363DetailBefore=p271Detail;
p271Detail=function(k,d){return r363DetailBefore(k,d)+' · Counter coordination (Pure): if both living companions counter the same enemy secondary family and the recipe contains at least two distinct color families, living recipe members gain '+Number(((.24+.015*((P271_ARC[k]?.[0]||1)-1))*100).toFixed(1))+'% outgoing affinity against that family, with reciprocal incoming reduction. Strongest active recipe only; ends on anchor or companion death.';};
const r363ShapeGuide=f171Shapes;
f171Shapes=function(){return r363ShapeGuide()+f171Card('Pure · Flip calibration','<p>Flipped Triangle and Nonagon receive an additional 6% and 3% reduction in outgoing affinity-adjusted damage. Standard orientations and Speed are unaffected.</p>');};
const r363ColorGuide=p196Guide;
p196Guide=function(){return r363ColorGuide()+f171Card('Pure · specialization calibration','<p>Chartreuse and Indigo retain 65% of their extra favorable-family specialization coefficient (not 65% of total damage). Other tertiary coefficients are unchanged.</p>');};


// v0.13.8.65: keep intrinsic color stats but remove pairwise affinity.
const nb65Factors=r349Factors; r349Factors=function(u,v){const k=nb65Factors(u,v);return P238_SPEED||u.speedMode||v.speedMode?k:{...k,pair:1,ladder:1,lean:1};};
r363ArcEdge=function(){return 0;};
