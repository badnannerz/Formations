
// Pure: primary resonance, personal to Casal.
const R359_PRIMARY=new Set([0,1,3]);
let R359_RATE=[.20,.25,.30],R359_PRIMARY_RATE=[.85,.90,.95],R359_ATK=.50,R359_GUARD=.22,R359_EDGE=.45;
function r359Rate(u,x){return (R359_PRIMARY.has(x.co)?R359_PRIMARY_RATE:R359_RATE)[u.lv-1]||0}
r358Sum=function(u,b,fn){return r358Donors(u,b).reduce((s,x)=>s+r359Rate(u,x)*Math.max(0,Number(fn(r358Native(x)))||0),0)};
function r359Resonance(u){if(!r358Active(u))return 0;const b=u.f148Team||[],p=r358Donors(u).filter(x=>R359_PRIMARY.has(x.co));return b.length>1?Math.min(1,p.length/(b.length-1)):0;}
function r359Size(u){return (u.f148Team||[]).length>=7?1.85:(u.f148Team||[]).length>=5?1.4:1;}
function r359Cap(u,b,lo,hi){const p=r358Donors(u,b).filter(x=>R359_PRIMARY.has(x.co)).length;return lo+(hi-lo)*Math.min(1,p/2)*r359Size(u)}
function r359Edge(u,v){const t=r350Family(v.co),match=r358Donors(u).filter(x=>R359_PRIMARY.has(x.co)&&R350_PRIMARY[x.co]===t);return match.length?Math.max(...match.map(x=>({0:.72,1:.22,3:.72})[x.co]))*r359Resonance(u):0;}
const r359Before=f97DamageBase148;
f97DamageBase148=function(u,v,raw,kind,q=0){const r=r359Before(u,v,raw,kind,q);if(P238_SPEED||u.speedMode||v.speedMode)return r;const a=r359Resonance(u),d=r359Resonance(v);if(a){r.amount*=1+R359_ATK*a*r359Size(u)+r359Edge(u,v);r.labels.push('PRIMARY RESONANCE')}if(d){r.amount*=1-Math.min(.45,R359_GUARD*d*r359Size(v));r.labels.push('COLLECTOR GUARD')}return r;};
// Primary partners also let Casal survive its own collected multihits.
const r359RetBefore=f130Protection;
f130Protection=function(b,u){const v=r359RetBefore(b,u);return r358Active(u)?Math.max(v,.40*r359Resonance(u)):v;};

const r359Guide=f171Color;
f171Color=function(c){return r359Guide(c)+(c===21?f171Card('Pure · primary resonance','<p>Casal copies 100% from living Red, Yellow and Blue teammates at every evolution, versus 75% total from other eligible colors, split by color components. Primary donors raise the caps on borrowed strikes and grant personal damage, damage guard and retaliation protection; these scale by the fraction of original teammate slots occupied by living primaries. Red counters Green, Yellow counters Purple, Blue counters Orange, including their chromatic tertiary families. A matching donor increases personal damage further. Larger armies have higher personal damage and guard coefficients. White and Black powers benefit Casal and nearby allies; Brown powers bridge adjacent colors. Casal and Rainbow cannot be copied. Speed is unchanged.</p>'):'');};
