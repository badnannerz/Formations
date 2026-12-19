
// Phase 4: Pure living-support counter auras; strongest source only.
// Retired explicit support vs secondary affinity.
const R351_COUNTER={};
const R351_RATES={6:[.32,.25,.045],7:[.065,.055,.015],8:[.05,.235,.025]};
function r351Coverage(u,c){if(c===undefined)return 0;const team=u.f148Team||[u];return Math.max(0,...team.map(x=>x.co===c&&(x.h===undefined||x.h>0)?(x===u?1:p214Weight(team,x,u))*(R351_RATES[c]?.[x.lv-1]||0):0));}
function r351Damage(u,v,r,kind,q=0){return r;}
const r351Before=f97DamageBase148;
f97DamageBase148=function(u,v,raw,kind,q=0){return r351Damage(u,v,r351Before(u,v,raw,kind,q),kind,q);};
const r351ColorBefore=f171Color;
function r351Guide(){return f171Card('Support counterplay','<p>White protects against splash (especially Blue); Black punishes repeated attacks with Thorns and follow-up protection (especially Yellow); Brown reduces direct hits with Fortification (especially Red). These are native ability advantages, not hidden color-specific damage modifiers. Multihit wears through Fortification.</p>');}
f171Color=function(c){return r351ColorBefore(c)+([6,7,8].includes(c)?r351Guide():'');};

