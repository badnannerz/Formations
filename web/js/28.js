
// Phase 4: Pure living-support counter auras; strongest source only.
const R351_COUNTER={4:6,2:7,5:8};
const R351_RATES={6:[.32,.25,.045],7:[.065,.055,.015],8:[.05,.235,.025]};
function r351Coverage(u,c){if(c===undefined)return 0;const team=u.f148Team||[u];return Math.max(0,...team.map(x=>x.co===c&&(x.h===undefined||x.h>0)?(x===u?1:p214Weight(team,x,u))*(R351_RATES[c]?.[x.lv-1]||0):0));}
function r351Damage(u,v,r,kind,q=0){if(P238_SPEED||u.speedMode||v.speedMode)return r;const ac=R351_COUNTER[r350Family(v.co)],dc=R351_COUNTER[r350Family(u.co)],a=r351Coverage(u,ac),d=r351Coverage(v,dc);if(a){r.amount*=1+a*(ac===6?.50:ac===7?.85:.75);r.labels.push(({6:'WHITE RESOLVE',7:'BLACK PRESSURE',8:'BROWN LINK'})[ac]);}if(d){r.amount*=1-Math.min(.45,d*(dc===6?(kind==='splash'?1.4:.85):dc===7?(q>0?1.2:1):1));if(dc===8)r.pierce*=1-Math.min(.75,d*1.5);r.labels.push(({6:'WHITE BLAST GUARD',7:'BLACK CASCADE GUARD',8:'BROWN PIERCE GUARD'})[dc]);}return r;}
const r351Before=f97DamageBase148;
f97DamageBase148=function(u,v,raw,kind,q=0){return r351Damage(u,v,r351Before(u,v,raw,kind,q),kind,q);};
const r351ColorBefore=f171Color;
function r351Guide(){return f171Card('Pure · living support counters','<p>White protects against Purple-family burst and splash; Black protects against Green-family repeated strikes; Brown protects against Orange-family damage and its direct pierce. A living standard support grants itself and nearby allies a conditional offense and defense aura, weighted by the existing adjacency rule. Only the strongest source applies; the aura ends when its donor dies. Hybrids inherit selected counter families; see the hybrid counter guide. Speed is unaffected.</p>'+f171Table(['Support','Target family','Aura coefficient N/G/P'],[6,7,8].map(c=>[F77_CO[c],F77_CO[{6:4,7:2,8:5}[c]],R351_RATES[c].map(x=>(100*x).toFixed(1)+'%').join(' / ')]))+'<p>White outgoing bonus is half the coefficient; direct guard is 0.85× and splash guard 1.4×. Black outgoing bonus is 0.85×, guard 1× or 1.2× on extra hits. Brown outgoing bonus is 0.75×, guard 1× and direct pierce reduction 1.5×. Guard capped at 45%, pierce reduction at 75%. These are coefficients, not win probabilities.</p>');}
f171Color=function(c){return r351ColorBefore(c)+([6,7,8].includes(c)?r351Guide():'');};

