
// Phase 11C: targeted Pure-only calibration.
const R361_TERT={17:[.97,1,1],18:[1,.96,.96]};
const r361FactorsBefore=r349Factors;
r349Factors=function(u,v){const k=r361FactorsBefore(u,v);if(P238_SPEED||u.speedMode||v.speedMode)return k;const a=u.f148Team,b=v.f148Team,down=t=>t?.length>=3&&t.every((x,i)=>!i||p241Corner(x)===p241Corner(t[i-1])-1),scale=(x,t)=>t.length===7?(t.every(z=>r350Family(z.co)===r350Family(x.co))?.96:1):t.length===3?({2:[1,1.035,.99],4:[1,1,.96],5:[1,1,.96]}[r350Family(x.co)]?.[x.lv-1]??1):1;let ladder=k.ladder;if(ladder>1&&down(a))ladder*=scale(u,a);else if(ladder<1&&down(b))ladder/=scale(v,b);return {...k,base:k.base*(R361_TERT[u.co]?.[u.lv-1]??1),ladder};};
const r361AffinityBefore=f97Affinity;
f97Affinity=function(u,v){const a=r361AffinityBefore(u,v);return P238_SPEED||u.speedMode||v.speedMode||!p245Flip(u)?a:a*({3:.95,9:.94}[p241Corner(u)]??1)};
const r361ShapeGuide=f171Shapes;
f171Shapes=function(){return r361ShapeGuide()+f171Card('Pure · Phase 11C calibration','<p>Flipped Triangle and Nonagon receive 5% and 6% lower outgoing affinity-adjusted damage, respectively. Favorable consecutive descending ladders in three-recruit armies receive small evolution adjustments: Gold Green family +3.5%, Platinum Green family −1%, Platinum Purple/Orange families −4% to the existing ladder factor. Seven-recruit consecutive descending ladders of a single secondary family receive a 4% reduction to the existing favorable ladder factor. Reverse adjustments are reciprocal. Speed is unaffected.</p>');};
const r361ColorGuide=p196Guide;
p196Guide=function(){return r361ColorGuide()+f171Card('Pure · tertiary calibration','<p>Vermillion Normal outgoing affinity-adjusted damage is multiplied by 0.97. Amber Gold and Platinum outgoing affinity-adjusted damage is multiplied by 0.96. Other evolution levels and existing specialization factors remain unchanged.</p>');};

