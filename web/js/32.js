
// Phase 9: Pure 5s/7s formation calibration; no changes to 3s or Speed.
const r355RawBefore=f99RawCombos;
f99RawCombos=function(b,preview=false){const c=r355RawBefore(b,preview);if(P238_SPEED||b.some(u=>u.speedMode)||![5,7].includes(b.length))return c;const n=b.length, supports=b.filter(u=>[6,7,8,9,11,12,19,20,21].includes(u.co)),off=b.filter(u=>!supports.includes(u)),mixed=supports.length>0&&supports.length<=2&&off.length>=3&&[2,4,5].includes(r350Family(off[0].co))&&off.every(u=>r350Family(u.co)===r350Family(off[0].co));for(const g of c.groups){let f=1;if(g.mythic)f=n===7?.40:.65;else if(g.name.includes('corner ladder'))f=n===7?.58:.82;else if(g.name==='Pyramid')f=n===7?.60:.78;else if(g.name==='All different shapes')f=n===7?.75:.9;if(mixed&&!g.mythic)f=1;if(f===1)continue;for(const k of ['a','h','armor']){const old=g.bonus[k]||0;g.bonus[k]=old*f;for(const i of g.ix)c.buffs[i][k]+=g.bonus[k]-old;}if(g.r332Tactic)g.r332Tactic*=f;}return c;};
const r355CoverageBefore=r351Coverage;
r351Coverage=function(u,c){const team=u.f148Team||[u],base=r355CoverageBefore(u,c);if(P238_SPEED||u.speedMode||![5,7].includes(team.length))return base;return Math.min(.6,base*1.35);};
// Reduce extra ladder-vs-same-corner advantage in larger teams, preserving reciprocal factors.
const r355FactorsBefore=r349Factors;
r349Factors=function(u,v){const k=r355FactorsBefore(u,v),a=u.f148Team,b=v.f148Team;if(P238_SPEED||u.speedMode||v.speedMode||!a||!b||a.length!==b.length||![5,7].includes(a.length))return k;const f=a.length===7?.65:.8;if(k.ladder>1)return {...k,ladder:1+(k.ladder-1)*f};if(k.ladder<1)return {...k,ladder:1/(1+(1/k.ladder-1)*f)};return k;};
const r355GuideBefore=f171Shapes;
f171Shapes=function(){return r355GuideBefore()+f171Card('Pure 5s/7s · experimental formation balance','<p>In five/seven-recruit armies, ladder stat and tactic bonuses retain 82/58%, Pyramid 78/60%, All different shapes 90/75%, and Mythic stat bonuses 65/40% of their prior values. Armies with one or two supports and at least three attackers of the same secondary family retain their prior non-Mythic formation bonuses. Legacy color-specific support counter coverage is retired; native support abilities remain. Three-recruit armies and Speed are unchanged by this patch. Coefficients are provisional, not guaranteed win probabilities.</p>');};

