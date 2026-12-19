
// Trial: large homogeneous descending/peak stat and tactic calibration, living Casal relay.
const r356RawBefore=f99RawCombos;
f99RawCombos=function(b,preview=false){const c=r356RawBefore(b,preview);if(P238_SPEED||b.some(u=>u.speedMode)||![5,7].includes(b.length))return c;const n=b.length,ss=b.map(p241Corner),desc=ss.every((s,i)=>!i||s<ss[i-1]),family=r350Family(b[0].co);if(![2,4,5].includes(family)||!b.every(u=>r350Family(u.co)===family))return c;for(const g of c.groups){const isDown=desc&&g.name.includes('corner ladder'),peak=g.name==='Pyramid',f=isDown?(n===5?.65:.45):peak?(n===5?.75:.65):1;if(f===1)continue;for(const k of ['a','h','armor']){const old=g.bonus[k]||0;g.bonus[k]=old*f;for(const i of g.ix)c.buffs[i][k]+=g.bonus[k]-old;}g.r332Tactic=(g.r332Tactic??(peak?(g.ix.length===7?.10:.05):(g.ix.length-1)*.05))*f;}return c;};
function r356Relay(u,c){const team=u.f148Team||[u];if(c===undefined)return 0;return Math.max(0,...team.map(x=>{if(x.co!==21||x.h<=0)return 0;const donor=Math.max(0,...team.map(y=>y!==x&&y.co!==21&&(y.h===undefined||y.h>0)&&r352Native(y,c)>0?p214Weight(team,x,y):0));return donor*(x===u?1:p214Weight(team,x,u))*p241Tier(x,[.35,.30,.22]);}));}
const r356DamageBefore=f97DamageBase148;
f97DamageBase148=function(u,v,raw,kind,q=0){return r356DamageBefore(u,v,raw,kind,q);};
const r356GuideBefore=f171Shapes;
f171Shapes=function(){return r356GuideBefore()+f171Card('Pure · final regression candidate','<p>Homogeneous secondary-family 5/7 armies with descending ladders retain an additional 65/45% of affected ladder stats and tactics; Pyramid groups retain an additional 75/65%. These multiply the previous formation adjustments. Other groups and mixed support teams are unaffected by this formation reduction. The former Casal relay is retired in Pure. Casal instead collects fractional native powers from the whole living army for itself. Speed is unchanged. This remains an experimental balance checkpoint.</p>');};

