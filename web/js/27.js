
// Phase 3 experimental: chromatic parent families and specialized counters (Pure only).
const R350_FAMILY={13:2,14:2,15:4,16:4,17:5,18:5};
const R350_EDGE={2:4,4:5,5:2}, R350_PRIMARY={3:4,0:2,1:5};
const R350_LEAN={13:[1.09,1.15,1.12],14:[1.06,1.06,1.09],15:[1,1.03,1.06],16:[1.04,1.09,1.15],17:[1.035,1.035,1.04],18:[.94,.94,.97]};
const R350_BASE={13:1,14:.99,15:1,16:1,17:.98,18:.98};
function r350Family(c){return R350_FAMILY[c]??c;}
function r350Lean(c,t,l){const f=r350Family(c);return R350_EDGE[f]===t?(R350_LEAN[c]?.[l-1]??1):R350_PRIMARY[c]===t?1.18:1;}
const r350Before=r349Factors;
r349Factors=function(u,v){if(P238_SPEED||u.speedMode||v.speedMode)return r350Before(u,v);const f=r350Family(u.co),t=r350Family(v.co),k=r350Before({...u,co:f},{...v,co:t});const lean=r350Lean(u.co,t,u.lv)/r350Lean(v.co,f,v.lv);return {...k,base:k.base*(R350_BASE[u.co]??1),pair:k.pair*lean,lean};};
const r350DamageBefore=f97DamageBase148;
f97DamageBase148=function(u,v,raw,kind,q=0){const r=r350DamageBefore(u,v,raw,kind,q);const k=r349Factors(u,v);if(k.lean>1)r.labels.push('COLOR SPECIALIZATION');return r;};
const r350GuideBefore=p196Guide;
p196Guide=function(){return r350GuideBefore()+f171Card('Pure · color specialization','<p>Chromatic tertiaries inherit the counter cycle and consecutive-ladder bonuses of their parent secondary. Chartreuse (Yellow + Green), Vermillion (Red + Orange) and Indigo (Blue + Purple) specialize against the next secondary family, including its tertiary variants. The alternate branches retain different attack styles and matchup coefficients. Yellow vs Purple, Red vs Green and Blue vs Orange receive a conditional 18% outgoing affinity boost and reciprocal incoming reduction; primary-vs-primary rules are unchanged. Bonuses are per interacting recruit, not a team-wide aura, and do not apply in Speed.</p>'+f171Table(['Tertiary','Parent','Extra favorable factor N/G/P'],Object.keys(R350_LEAN).map(c=>[F77_CO[c],F77_CO[R350_FAMILY[c]],R350_LEAN[c].map(x=>x.toFixed(3)).join(' / ')]))+'<p>Experimental balance coefficients, not guaranteed win rates. Formation, orientation and evolution still matter.</p>');};
const r350ColorBefore=f171Color;
f171Color=function(c){return r350ColorBefore(c)+([0,1,3,13,14,15,16,17,18].includes(c)?p196Guide():'');};

