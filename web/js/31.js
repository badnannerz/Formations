
// Phase 8: provisional orientation calibration, Pure only.
const R354_GUARD={7:[.04,.07,.10],9:[.025,.05,.075]};
const R354_ATK={7:[.95,.95,.95],9:[.95,.95,.95]};
const r354GuardBefore=p241Guard;
p241Guard=function(u){if(!P238_SPEED&&!u.speedMode&&p245Flip(u)&&R354_GUARD[p241Corner(u)])return p241Tier(u,R354_GUARD[p241Corner(u)]);return r354GuardBefore(u);};
const r354DamageBefore=p241Damage;
p241Damage=function(u,team){let v=r354DamageBefore(u,team);if(!P238_SPEED&&!u.speedMode&&p245Flip(u)&&p241Corner(u)===8)v+=p241Tier(u,[.16,.14,.10]);return v;};
const r354AffinityBefore=f97Affinity;
f97Affinity=function(u,v){let a=r354AffinityBefore(u,v);if(!P238_SPEED&&!u.speedMode&&!v.speedMode&&p245Flip(u)&&R354_ATK[p241Corner(u)])a*=p241Tier(u,R354_ATK[p241Corner(u)]);return a;};
// Smooth consecutive ladder evolution/ordering in standard 3s only.
const R354_ASC={2:[1.012,1.015,.98],4:[.99,1,1],5:[.985,1,1]};
const R354_DESC={2:[1.04,.96,.98],4:[1.015,.99,.94],5:[.995,.97,.97]};
const r354FactorsBefore=r349Factors;
r349Factors=function(u,v){const k=r354FactorsBefore(u,v),a=u.f148Team,b=v.f148Team;if(P238_SPEED||u.speedMode||v.speedMode||a?.length!==3||b?.length!==3||[...a,...b].some(x=>p245Flip(x)))return k;
 const factor=(x,t)=>p241Tier(x,(p241Corner(t[0])>p241Corner(t[1])?R354_DESC:R354_ASC)[r350Family(x.co)]||[1,1,1]);
 if(k.ladder>1)return {...k,ladder:k.ladder*factor(u,a)};if(k.ladder<1)return {...k,ladder:k.ladder/factor(v,b)};return k;};
const r354GuideBefore=f171Shapes;
f171Shapes=function(){return r354GuideBefore()+f171Card('Pure · experimental evolution and Flip calibration','<p>Flipped 7- and 9-corner recruits deal 5% less outgoing affinity-adjusted damage and retain reduced innate guard (7: 4/7/10%; 9: 2.5/5/7.5% at Normal/Gold/Platinum). Flipped 8-corner recruits gain 16/14/10 percentage points of shape damage bonus. Standard 3s consecutive ladders receive small directional and evolution-specific adjustments to their existing favorable matchup modifier against standard same-corner armies; reverse factors are reciprocal. The changes do not apply to Speed. These provisional coefficients are not guaranteed win rates.</p>'+f171Table(['Secondary family','Ascending N/G/P','Descending N/G/P'],[2,4,5].map(c=>[F77_CO[c],R354_ASC[c].join(' / '),R354_DESC[c].join(' / ')])));};

