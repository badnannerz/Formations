
// Pure: composition-weighted Casal collection, support extension and army-size calibration.
const R362_COMPONENTS={0:[0],1:[1],2:[1,3],3:[3],4:[0,1],5:[0,3],6:[6],7:[7],8:[8],9:[7,8],11:[6,8],12:[6,7],13:[1,3,3],14:[1,1,3],15:[0,0,1],16:[0,1,1],17:[0,0,3],18:[0,3,3],19:[0,6],20:[3,7]};
function r362Budget(c){return R359_PRIMARY.has(c)?1:R362_COMPONENTS[c]?.length ? .75:0;}
function r362Parts(c){const cs=R362_COMPONENTS[c]||[],m=new Map();for(const k of cs)m.set(k,(m.get(k)||0)+r362Budget(c)/cs.length);return [...m];}
function r362ColorSum(u,b,fn){let total=0;for(const x of r358Donors(u,b)){for(const [co,weight] of r362Parts(x.co)){total+=weight*Math.max(0,Number(fn({...r358Native(x),co}))||0);}}return total;}
r359Rate=(u,x)=>r362Budget(x.co);
// Shape abilities are collected once per donor, not once per component.
r358Sum=function(u,b,fn){return r358Donors(u,b).reduce((s,x)=>s+r359Rate(u,x)*Math.max(0,Number(fn(r358Native(x)))||0),0)};
const r362CopyBefore=p262Copy;
p262Copy=function(u,b,fn){return r358Active(u)?Math.min(.9,r362ColorSum(u,b,fn)):r362CopyBefore(u,b,fn);};
const r362EchoBefore=p260Casal;
p260Casal=function(u,b){if(!r358Active(u))return r362EchoBefore(u,b);const cap=r359Cap(u,b,.9,2.2),extraCap=r359Cap(u,b,1.1,2.4);return {red:Math.min(cap,r362ColorSum(u,b,x=>x.co===0?Math.max(0,f110Role(x).hit[0]-.8):0)),extra:Math.min(extraCap,r362ColorSum(u,b,x=>x.co===3?f110Role(x).hit[3]*Math.max(0,f110Role(x).count[3]-1):0)),splash:Math.min(.85,r362ColorSum(u,b,x=>x.co===1?f110Role(x).splash[1]*f110Role(x).count[1]:0)),heal:0,counter:Math.min(.7,r362ColorSum(u,b,x=>x.co===7?Math.max(0,f110Role(x).counter-1):0)),names:r358Donors(u,b).map(x=>F77_CO[x.co])};};
// Preserve Astral's unique reactive benefit at its component share (not a second full donor budget).
const r362SupportBefore=p262Support;
p262Support=function(u,b){const v=r362SupportBefore(u,b);if(!r358Active(u))return v;for(const x of r358Donors(u,b))if(x.co===12){v.reprisal=Math.min(.9,v.reprisal+.375*P258_REPRISAL[x.lv]);v.mercy=Math.min(.9,v.mercy+.375*f153Mercy(x));}return v;};
const r362PersonalBefore=r352Personal;
r352Personal=function(u,c,b){return r358Active(u)?Math.min(.6,r362ColorSum(u,b,x=>r352Native(x,c))):r362PersonalBefore(u,c,b);};
// Casal broadcasts half of its inherited support aura via ordinary fixed-slot coverage.
// Strongest source wins; neither Casal nor its donors copy projected effects.
const r362NeighborBefore=p256Neighbor;
p256Neighbor=function(b,u,values,family){const v=r362NeighborBefore(b,u,values,family);if(P238_SPEED||u.speedMode)return v;let best=v;for(const x of b||[]){if(x===u||!r358Active(x))continue;const w=p214Weight(b,x,u);if(!w)continue;const raw=r362ColorSum(x,b,y=>p256Personal(y,values,family));best=Math.max(best,Math.min(.9,raw)*.5*w);}return best;};
const r362CoverageBefore=r351Coverage;
r351Coverage=function(u,c){const base=r362CoverageBefore(u,c);if(P238_SPEED||u.speedMode||c===undefined)return base;const b=u.f148Team||[u],size=[5,7].includes(b.length)?1.35:1;let out=base;for(const x of b){if(x===u||!r358Active(x))continue;out=Math.max(out,Math.min(.6,r352Personal(x,c,b)*.5*p214Weight(b,x,u)*size));}return out;};
// Brown's bridge: a living Casal with Brown inheritance can link two distinct adjacent colors.
// Only native donor link coefficients are copied, never the resulting shared powers.
const r362LinksBefore=f104Links;
f104Links=function(b){const links=r362LinksBefore(b);if(P238_SPEED||b.some(u=>u.speedMode))return links;for(let i=1;i<b.length-1;i++){const l=b[i-1],m=b[i],r=b[i+1];if(!r358Active(m)||!p260Live(l)||!p260Live(r)||l.co===21||r.co===21||l.co===r.co||!f133Ordinary(l)||!f133Ordinary(r)||(m.f148SeverCycle!==undefined&&m.f148SeverCycle===m.f148Cycle))continue;const rate=Math.min(1,r362ColorSum(m,b,x=>x.co===8?f110Role(x).link:0));if(rate>0)links.push({l,m,r,rate,casalInherited:true});}return links;};
// Do not create full-strength revival via fractional Brown inheritance.
const r362ReviveBefore=f122ReviveRates;
f122ReviveRates=function(b){const rates=b.map(f122NativeRevive);for(const {l,r,rate,casalInherited} of f104Links(b)){const i=b.indexOf(l),j=b.indexOf(r),w=casalInherited?Math.min(1,rate):1;rates[i]=Math.max(rates[i],f122NativeRevive(r)*w);rates[j]=Math.max(rates[j],f122NativeRevive(l)*w);}return P238_SPEED||b.some(u=>u.speedMode)?r362ReviveBefore(b):rates;};
// Primary specialization remains a modest personal advantage, not a requirement.
R359_ATK=.65;R359_GUARD=.23;
r359Size=function(u){const n=(u.f148Team||[]).length;return n>=7?2.0:n>=5?1.75:1.2;};
r359Cap=function(u,b,lo,hi){const ds=r358Donors(u,b),budget=ds.reduce((s,x)=>s+r359Rate(u,x),0);return lo+(hi-lo)*Math.min(1,budget/2)*Math.min(1.15,r359Size(u))*(.65+.35*(ds.filter(x=>R359_PRIMARY.has(x.co)).length/Math.max(1,ds.length)));};
// Component-weighted counter edge; primary donors have the full 100% weight.
r359Edge=function(u,v){const family=r350Family(v.co),b=u.f148Team||[],weight=r362ColorSum(u,b,x=>R350_PRIMARY[x.co]===family?1:0);return Math.min(1,weight/Math.max(1,b.length-1))*({2:.40,4:.40,5:.28}[family]||0);};
// Use the edge even for non-primary rosters (the legacy wrapper only did so with primary resonance).
const r362DamageBefore=f97DamageBase148;
f97DamageBase148=function(u,v,raw,kind,q=0){const r=r362DamageBefore(u,v,raw,kind,q);if(P238_SPEED||u.speedMode||v.speedMode)return r;if(r358Active(u)&&!r359Resonance(u)){const edge=r359Edge(u,v);if(edge){r.amount*=1+edge;r.labels.push('COLLECTED COLOR');}}return r;};
// Narrow 11E ladder/support adjustment: only matching formations, no global color nerf.
const r362CombosBefore=f99RawCombos;
f99RawCombos=function(b,preview=false){const c=r362CombosBefore(b,preview);if(P238_SPEED||b.some(u=>u.speedMode)||![3,5,7].includes(b.length))return c;const n=b.length,ss=b.map(p241Corner),up=ss.every((x,i)=>!i||x===ss[i-1]+1),family=r350Family(b[0].co),hom=[2,4,5].includes(family)&&b.every(x=>r350Family(x.co)===family);if(!up||!hom||n===3)return c;for(const g of c.groups){if(!g.name.includes('corner ladder'))continue;const f=n===5?.72:.85;for(const k of ['a','h','armor']){const old=g.bonus[k]||0;g.bonus[k]=old*f;for(const i of g.ix)c.buffs[i][k]+=g.bonus[k]-old;}if(g.r332Tactic)g.r332Tactic*=f;}return c;};
// Standard counter coverage by size: slightly less in 3s/5s, more in 7s.
const r362SupportCoverage=r351Coverage;
r351Coverage=function(u,c){const base=r362SupportCoverage(u,c);if(P238_SPEED||u.speedMode)return base;const n=(u.f148Team||[]).length;return Math.min(.65,base*(n===3?.83:n===5?.90:n===7?1.12:1));};
const r362Guide=f171Color;
f171Color=function(c){return r362Guide(c)+(c===21?f171Card('Pure · Collector and support extender','<p>Casal collects native abilities from every living eligible ally: 100% primary, 75% other colors. Green = 37.5% Blue + 37.5% Yellow; Purple = 37.5% Red + 37.5% Blue; Orange = 37.5% Red + 37.5% Yellow. Standard supports contribute 75% of their single support identity, two-part hybrids 37.5% of each component, and three-part chromatic tertiaries 50% of the dominant primary plus 25% of the other. Shape powers are copied once per donor at the full donor budget. White and Black benefits apply to Casal and radiate at half inherited strength with usual slot coverage; Brown inheritance lets Casal bridge adjacent distinct ordinary colors. No copying Casal, Rainbow, earned formation powers or outgoing auras. Living donors required; caps apply. Primary-heavy armies still grant personal resonance. Pink and Olive remain personal-only. Speed unchanged.</p>'):'');};

// Support component resistance and penetration are inherited at their exact split weights.
p242Pen=function(u,type=p242Native(u)){const v=r358Pen(u,type);return r358Active(u)?Math.min(.85,v+Math.min(.35,r362ColorSum(u,undefined,x=>r358Pen(x,type)))):v;};
p242Resistance=function(u,type){const v=r358Res(u,type);return v+(r358Active(u)?Math.min(45,r362ColorSum(u,undefined,x=>r358Res(x,type))):0);};
const r362DirectBefore=f97DamageBase148;
f97DamageBase148=function(u,v,raw,kind,q=0){const r=r362DirectBefore(u,v,raw,kind,q);if(!r358Active(v)||P238_SPEED||u.speedMode||v.speedMode)return r;const guard=Math.min(.30,r362ColorSum(v,undefined,x=>kind==='direct'?p204Direct(x):kind==='splash'?p204Splash(x):0));if(guard){r.amount*=1-guard;r.labels.push('COLLECTED SUPPORT GUARD');}return r;};

