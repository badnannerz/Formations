
// Phase 2 provisional Pure-only secondary calibration. Normal / Gold / Platinum.
const R349_BASE={2:[.83,.89,.90],4:[.93,.94,.96]};
const R349_PAIR={'2,4':[1.005,1.015,1.05],'5,2':[1.005,1.05,1.035],'4,5':[1.02,1.01,1.03]};
const R349_LADDER={2:[1.17,1.12,1.06],5:[1.27,1.22,1.13],4:[1.17,1.16,1.06]};
function r349Ladder(a,b){if(!a||!b||a.length<3||b.length<3)return false;const c=a.map(p241Corner),d=c[1]-c[0];return Math.abs(d)===1&&c.slice(1).every((x,i)=>x-c[i]===d)&&b.every(x=>p241Corner(x)===p241Corner(b[0]));}
function r349Factors(u,v){if(P238_SPEED||u.speedMode||v.speedMode)return {base:1,pair:1,ladder:1};const f=R349_PAIR[u.co+','+v.co]?.[u.lv-1],r=R349_PAIR[v.co+','+u.co]?.[v.lv-1];return {base:R349_BASE[u.co]?.[u.lv-1]||1,pair:f||(r?1/r:1),ladder:f&&r349Ladder(u.f148Team,v.f148Team)?R349_LADDER[u.co][u.lv-1]:r&&r349Ladder(v.f148Team,u.f148Team)?1/R349_LADDER[v.co][v.lv-1]:1};}
const r349AffinityBefore=f97Affinity;
f97Affinity=function(u,v){const k=r349Factors(u,v);return r349AffinityBefore(u,v)*k.base*k.pair*k.ladder;};
const r349DamageBefore=f97DamageBase148;
f97DamageBase148=function(u,v,raw,kind,q=0){const result=r349DamageBefore(u,v,raw,kind,q),k=r349Factors(u,v);if(k.pair>1)result.labels.push('SECONDARY COUNTER');if(k.ladder>1)result.labels.push('LADDER COUNTER');return result;};
const r349GuideBefore=p196Guide;
p196Guide=function(){return r349GuideBefore()+f171Card('Pure · secondary counter cycle','<p>Green counters Purple; Purple counters Orange; Orange counters Green. Pure-only damage calibration applies to direct strikes, splash and retaliation. A consecutive ascending or descending corner ladder gains additional matchup advantage against same-corner armies, but only for favorable secondary-color pairs. The reverse matchup receives reciprocal reductions. Applies to mixed armies per interacting recruit, not by dominant color. Existing primary and tertiary affinities and Speed rules are unchanged. Phase 2 is provisional; the advantage varies with evolution and formation.</p>'+f171Table(['Color','Base outgoing damage (N/G/P)','Favorable pair factor (N/G/P)','Ladder factor (N/G/P)'],[2,4,5].map(c=>[F77_CO[c],(R349_BASE[c]||[1,1,1]).map(x=>x.toFixed(3)).join(' / '),R349_PAIR[c+','+({2:4,4:5,5:2}[c])].map(x=>x.toFixed(3)).join(' / '),R349_LADDER[c].map(x=>x.toFixed(3)).join(' / ')])));};

