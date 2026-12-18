
// Pure-only living conduit. A donor activates a matching family, and the conduit extends coverage in larger formations.
let R357_SCALE=1;
function r357Link(u,c,guard=false){if(u.co!==21||!p260Live(u)||c===undefined)return 0;const team=u.f148Team||[u];const donor=Math.max(0,...team.map(y=>y!==u&&y.co!==21&&p260Live(y)&&r352Native(y,c)>0?Math.max(p214Weight(team,y,u),p214Weight(team,u,y)):0));return donor*p241Tier(u,guard?[.25,.22,.18]:[.85,.75,.60]);}
function r357Scale(u){return 1;}
r356Relay=function(u,c){return r357Link(u,c)*r357Scale(u)*R357_SCALE;};
const r357Before=f97DamageBase148;
f97DamageBase148=function(u,v,raw,kind,q=0){const r=r357Before(u,v,raw,kind,q);if(P238_SPEED||u.speedMode||v.speedMode)return r;const link=r357Link(v,R351_COUNTER[r350Family(u.co)],true);if(link){r.amount*=1-Math.min(.35,link*r357Scale(v)*R357_SCALE);r.labels.push('CASAL PERSONAL GUARD');}return r;};
// Reduce overperforming Astral cascade and improve Brown-family hybrid guard, Pure only.
const r357NativeBefore=r352Native;
r352Native=function(u,c){const k=r357NativeBefore(u,c);if(P238_SPEED||u.speedMode)return k;if(u.co===12&&c===7)return k*.65;if([9,11].includes(u.co)&&c===8)return k+p241Tier(u,[.04,.025,.035]);if(u.co===20&&c===7)return k+p241Tier(u,[.025,.02,.015]);return k;};

const r357GuideBefore=f171Color;
f171Color=function(c){return r357GuideBefore(c)+([9,11,12,19,20,21].includes(c)?f171Card('Pure · Phase 11A personal hybrid tuning','<p>Pink and Olive are personal-power hybrids in Pure. Casal also extends inherited support auras. Casal collects 100% of primary donors’ native powers and 75% total from other eligible donors, split by color components, regardless of position. Primary resonance grants additional personal damage, guard and retaliation protection and raises the caps on copied strikes. Effects stack with caps; no Casal or Rainbow donors, no recursive copying, no enemy mirroring. Raw stats and earned formation powers are not copied. Named formation abilities are separate. Astral Cascade Guard retains 65% of its previous coefficient; Umbral and Spectral gain 4/2.5/3.5 percentage points of Pierce Guard; Olive gains 2.5/2/1.5 points of Cascade Guard. Speed unchanged.</p>'):'');};

