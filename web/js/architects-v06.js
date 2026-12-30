// Formations v0.6: optional, host-authoritative Architect Arena.
(()=>{
'use strict';
const entries=[
['Compass',1,1,'Refresh with one normal recruit of a chosen unlocked shape.','M48 12V24M48 72V84M12 48H24M72 48H84M48 24A24 24 0 1 0 48 72A24 24 0 1 0 48 24M48 27L61 53 48 70 36 43Z'],
['Spectrum',2,3,'Choose Orange, Green or Purple. Immediately refresh the shop with that secondary color guaranteed; later refreshes this round also guarantee it.','M48 17L76 71H20ZM8 43H34M53 44L84 24M53 44L85 44M53 44L84 64'],
['Fractal',5,2,'Create an identical normal copy of an owned normal recruit.','M48 12L85 78H11ZM48 12L66 45H30ZM30 45L48 78H11ZM66 45L85 78H48Z'],
['Lattice',2,1,'Refresh while keeping one or two selected shop recruits.','M25 15V81M48 15V81M71 15V81M15 25H81M15 48H81M15 71H81'],
['Origin',2,1,'Refresh with two guaranteed normal Circles.','M48 15A33 33 0 1 0 48 81A33 33 0 1 0 48 15M48 36A12 12 0 1 0 48 60A12 12 0 1 0 48 36'],
['Apex',1,2,'Refresh with a normal recruit one corner above the highest unlocked shop shape (maximum Star).','M10 77L48 13 86 77ZM24 77L48 38 72 77M38 77L48 61 58 77'],
['Horizon',1,1,'Discount your next shop upgrade this round by 3g, minimum 1g.','M9 56H87M19 65H77M29 74H67M25 56A23 23 0 0 1 71 56M48 12V22M19 25L27 33M77 25L69 33'],
['Intersection',5,2,'Buy two selected normal shop recruits together for 5g.','M37 13A28 28 0 1 0 37 69A28 28 0 1 0 37 13M59 27A28 28 0 1 0 59 83A28 28 0 1 0 59 27'],
['Prism',1,1,'Recolor to a primary for 1g, a secondary for 2g (T3). Gold costs double at T3; Platinum costs triple at T5.','M48 12L82 36 69 78H27L14 36ZM48 12V56M14 36L48 56 82 36M48 56V78'],
['Eclipse',4,3,'Recolor a normal recruit to Black or White.','M48 12A36 36 0 1 0 48 84A36 36 0 1 0 48 12M48 12Q12 48 48 84'],
['Dilation',3,2,'Add one corner to every shop recruit below ten; evolved crafting gates apply.','M48 9L87 48 48 87 9 48ZM48 25L71 48 48 71 25 48ZM48 40L56 48 48 56 40 48ZM48 9V25M87 48H71M48 87V71M9 48H25'],
['Section',3,1,'Split an even-corner chromatic secondary or tertiary recruit into two half-corner recruits of exactly the same color. Evolved: 6g/10g.','M43 14L12 32V64L43 82ZM53 14L84 32V64L53 82ZM48 9V87'],
['Radius',3,1,'Add two corners to one recruit. Gold 7g at T3; Platinum 12g at T5.','M48 15A33 33 0 1 0 48 81A33 33 0 1 0 48 15M48 48L71 25M60 25H71V36M45 48H51M48 45V51'],
['Axis',2,1,'Exchange shapes of two normal owned recruits; retain their colors.','M48 10V86M13 29H35V66H13ZM72 24L87 66H57ZM21 14H74L66 8M74 14L66 20M74 82H21L29 76M21 82L29 88'],
['Chord',2,1,'Exchange colors of two normal owned recruits; retain their shapes.','M48 12A36 36 0 1 0 48 84A36 36 0 1 0 48 12M21 24L75 72M21 19A5 5 0 1 0 21 29A5 5 0 1 0 21 19M75 67A5 5 0 1 0 75 77A5 5 0 1 0 75 67'],
['Homothety',3,2,'Make a normal owned recruit match the shape of another owned recruit.','M48 10L86 48 48 86 10 48ZM48 29L67 48 48 67 29 48ZM10 48H29M67 48H86M48 10V29M48 67V86'],
['Tessellation',0,1,'Passive: Fill every battle slot with the same shape (for example, all Squares). That army starts with 40% Resonance in 3s or 48% in 5s, instead of 20% and keeps at least 20% while any original recruit survives. Does not apply to Arcane formations.','M13 20H83L48 80ZM13 20L30.5 50 48 20 65.5 50 83 20M30.5 50H65.5M30.5 50L48 80 65.5 50'],
['Symmetry',2,1,'A mirrored full formation takes 15% less damage during each recruit’s first incoming attack.','M48 9V87M14 70L30 24 41 70ZM82 70L66 24 55 70ZM14 70L30 58 41 70M82 70L66 58 55 70'],
['Centroid',3,2,'If the full formation is deployed, other recruits gain 8% attack and health from its center.','M48 11L84 77H12ZM48 11V55M12 77L48 55 84 77M48 48A7 7 0 1 0 48 62A7 7 0 1 0 48 48'],
['Perimeter',2,1,'Both outer recruits gain 15% attack and 10% first incoming attack protection.','M17 15H79V81H17ZM17 34V15H36M60 15H79V34M79 62V81H60M36 81H17V62M35 48H61'],
['Gradient',0,2,'Passive: full ascending and descending ladders share 40% per living link in 3s or 24% in 5s (normally 30% / 18%). No separate ability network.','M10 79V59H27V79ZM37 79V39H54V79ZM64 79V18H81V79ZM11 47L78 10M66 10H78V22'],
['Congruence',0,1,'Passive: same-color formation members gain 6% attack.','M15 36L34 13 53 36 46 66H22ZM43 51L62 28 81 51 74 81H50Z'],
['Arc',3,3,'Passive: your active Arcane recipe has 15% greater ability strength (not base stats). Once per round from Tier 3, discover a random Normal Arcane anchor for 3g, including Hidden recipes, up to your current shape tier and enabled colors. Requires free space. Hidden recipes give shop clues while you own the matching anchor, not blueprints. Tap an Arc anchor to focus its shop clues.','M10 69Q48 -22 86 69M48 20L80 75H16ZM48 30L54 45 70 46 58 57 62 73 48 64 34 73 38 57 26 46 42 45Z'],
['Orbit',2,1,'Circles and Moons grant adjacent allies 10% faster action timing for the next battle.','M48 14A34 34 0 1 0 48 82A34 34 0 1 0 48 14M18 70C-2 38 75 0 84 32C94 65 22 93 18 70M48 37A11 11 0 1 0 48 59A11 11 0 1 0 48 37'],
['Vector',0,1,'Free once per round: select one deployed recruit to act 15% faster for the next battle.','M14 80L81 14M51 14H81V44M14 80H81V14M21 65L31 75'],
['Tangent',2,2,'One deployed recruit gains 25 percentage points armor penetration on its first attack.','M48 29A28 28 0 1 0 48 85A28 28 0 1 0 48 29M8 29H88M48 9V29'],
['Secant',0,3,'Passive: your army deals 8% extra damage to enemy Gold and Platinum recruits.','M48 14A34 34 0 1 0 48 82A34 34 0 1 0 48 14M7 78L89 18M25 65L35 72M61 24L71 31'],
['Ray',0,1,'Passive: Red recruits deal 15% more direct damage on their first attack.','M20 48H85M20 48L79 13M20 48L79 83M20 40A8 8 0 1 0 20 56A8 8 0 1 0 20 40M58 39L85 48 58 57'],
['Wavefront',2,1,'Blue recruits deal 25% extra splash damage for the next battle.','M14 74Q14 14 74 14M26 78Q26 26 78 26M39 82Q39 39 82 39M53 84Q53 53 84 53M65 84Q65 65 84 65'],
['Spiral',2,2,'Yellow recruits gain one extra half-strength hit on their first attack.','M48 48C48 35 67 34 67 48C67 70 29 73 25 48C19 10 83 8 87 48C92 93 14 99 9 48'],
['Quadrant',0,1,'Passive: Squares and Octagons take 8% less damage.','M29 12H67L84 29V67L67 84H29L12 67V29ZM48 12V84M12 48H84M30 30H66V66H30Z'],
['Pentagram',2,2,'Pentagons gain 5 percentage points extra penetration per successive hit, up to 25 points.','M48 9L85 36 71 80H25L11 36ZM48 9L71 80 11 36H85L25 80Z']
];
const families=['Recruitment','Crafting','Formation','Combat'],palette=[['#111e1b','#8edcba'],['#211b13','#ebc88a'],['#1c1728','#c1acee'],['#261619','#f0a3a3']];
const experimentalEntries=[
 ['Quadrature',1,1,'Once per round: turn any owned or shop recruit into a Square. Preserve color, evolution and taunt.','M17 17H79V79H17ZM31 31H65V65H31ZM17 17L31 31M79 17L65 31M17 79L31 65M79 79L65 65',1],
 ['Contraction',1,1,'Once per round: trim every shop recruit by one corner for 1g total. Circles stay Circles. Preserve evolution and color.','M12 12H84V84H12ZM32 32H64V64H32ZM14 48H32M26 42L32 48 26 54M82 48H64M70 42L64 48 70 54M48 14V32M42 26L48 32 54 26M48 82V64M42 70L48 64 54 70',1],
 ['Phi',0,2,'Once per match from Tier 2: instantly evolve one Normal owned or shop recruit into Gold, for free.','M48 9V87M48 19C8 19 8 77 48 77S88 19 48 19Z',1],
 ['Refraction',0,2,'Passive: Rainbows roll a random enabled non-Rainbow color each battle and gain 15% attack. Each fresh shop recruit has a 1/2/3/4/5% Rainbow chance at T2/3/4/5/6 (replaces ordinary Rainbow odds). From T3, fuse any two Normal Rainbows plus one ordinary Normal recruit into a Gold Rainbow of the ordinary recruit’s shape. Platinum Rainbow still requires three matching Gold Rainbows at T5.','M10 48H31L48 15 68 81H28L48 15M48 48L86 22M48 48H86M48 48L86 74',0],
 ['Dispersion',1,1,'Passive: White, Black and Brown recruits gain 10% max HP. Once per round for 1g, change one deployed recruit to an allowed support color for the next combat only. Original color returns afterward.','M10 48H31L48 15 68 81H28L48 15M51 48L85 22M51 48H85M51 48L85 74',3],
 ['Amplitude',0,1,'Passive: full alternating formations amplify the central commander by up to 80% instead of 60% in 3s, or 96% instead of 72% in 5s. Full 5s pyramids share 24% instead of 18% per living link.','M10 70H86M16 63V77M80 63V77M16 40L35 24 52 46 80 10M16 40V63M80 10V63',2],
 ['Reflection',2,1,'Once per round: the first recruit on your side to die in the next combat returns at exactly half maximum HP. No armor restored.','M48 9V87M39 22L14 48 39 74ZM57 22L82 48 57 74ZM21 17H39M33 11L39 17 33 23M75 79H57M63 73L57 79 63 85',3],
 ['Parity',0,1,'Duality — Free once per round: switch one deployed recruit between its standard and alternate shape ability. Retains corner count, color and evolution. Stance persists until switched back.','M12 25H36V49H12ZM62 16L80 26V46L62 56 44 46V26ZM26 63H70M26 75H70',3]
];
const roster=[...entries.map((e,i)=>[...e,i>>3]),...experimentalEntries].map(([name,cost,tier,desc,path,f])=>({id:name.toLowerCase(),name,cost,tier,desc,path,family:families[f],palette:palette[f]})),byId=Object.fromEntries(roster.map(a=>[a.id,a]));
// Legacy noncompetitive draft retained for authored Journey and developer opponents.
// The complete roster remains available for saved selections and developer play.
const activeIds=new Set(['spectrum','apex','horizon','intersection','prism','eclipse','dilation','section','tessellation','gradient','congruence','arc','vector','secant','ray','quadrant']);
const activeRoster=roster.filter(a=>activeIds.has(a.id));
// Released roster: four per family; one offer per family per seat in ordinary 4-player drafts.
const multiplayerIds=new Set(['apex','intersection','compass','refraction','radius','prism','quadrature','phi','tessellation','gradient','amplitude','arc','vector','parity','dispersion','reflection']);
const multiplayerRoster=roster.filter(a=>multiplayerIds.has(a.id));

// Playstyle descriptions explain existing powers without changing their mechanics.
const styleProfiles={"compass": ["Shape hunter", "formation", "Target the missing shape in a ladder, uniform army or Arcane recipe.", "Refresh only when you have gold left to buy the desired recruit."], "apex": ["High-corner specialist", "formation", "Reach one corner beyond the highest shape normally available at your tier.", "A cheap refresh is not a free recruit; keep purchase gold."], "intersection": ["Efficient recruiter", "platinum", "Buy two matching ingredients or complementary recruits for one combined price.", "Requires two eligible Normal recruits and room to receive both."], "refraction": ["Rainbow builder", "platinum", "Collect two Normal Rainbows and a useful Normal shape, then fuse them into a Gold Rainbow from T3.", "Rainbow odds increase with shop tier; no guaranteed refresh or bonus combat stats. Keep gold for actual purchases."], "prism": ["Color tactician", "counter", "Keep useful shapes and recolor them to complete alliances or counter rivals.", "Primary recolors cost 1g per evolution level; secondary recolors unlock at T3 for 2g per level. Gold and Platinum follow crafting tier gates."], "radius": ["Shape sculptor", "formation", "Grow a useful recruit by two corners to complete a ladder or change its native ability.", "Evolved transformations cost substantially more."], "quadrature": ["Square specialist", "formation", "Convert recruits into Squares for shields, uniform Resonance or a missing recipe piece.", "A Square transformation preserves evolution, but changes the original shape ability."], "phi": ["Evolution investor", "platinum", "Choose a recruit worth keeping and make it Gold for free.", "Only once per match; do not spend it on a disposable recruit."], "contraction": ["Shop sculptor", "formation", "Trim a full shop to reveal useful lower-corner shapes and fusion ingredients.", "Inspect the entire shop before trimming: every eligible shape changes."], "parity": ["Even-or-odd specialist", "formation", "Build qualifying shape alliances using all-even or all-odd corner counts.", "Mixed parity or nonqualifying patterns do not trigger this bonus."], "tessellation": ["Same-shape specialist", "formation", "Fill every battle slot with the same shape to keep Resonance strong even after taking casualties.", "Mixed shapes or an active Arcane formation disable this bonus."], "gradient": ["Ladder specialist", "formation", "Build an ascending or descending ladder around a valuable donor or recipient.", "Links weaken as members fall; Arcane overrides geometry."], "amplitude": ["Central commander", "formation", "Build an alternating formation or five-recruit pyramid around an important center.", "Protect the center and keep its formation companions alive."], "arc": ["Arcane constructor", "formation", "Discover a random Arcane anchor and build around it for 15% stronger recipe abilities.", "Save 3g and an open army slot from Tier 3. Follow violet shop clues while you own the matching Hidden anchor. Tap an anchor to focus its clues."], "vector": ["Tempo tactician", "counter", "Give a key attacker or support a faster action for the next battle.", "Choose the recruit whose timing matters most against the revealed opponent."], "secant": ["Evolution hunter", "counter", "Fight evolved enemy recruits with passive extra damage.", "The bonus is inactive before Tier 3 and against Normal enemies."], "dispersion": ["Support specialist", "counter", "Protect your formation with sturdier supports. Temporarily give a recruit White, Black or Brown support abilities.", "Requires 1g; only enabled support colors are available, and the original color returns after combat."], "reflection": ["Resilient army", "counter", "Prepare a resurrection to keep the first fallen recruit fighting.", "The first casualty returns, not a chosen target; no armor is restored."], "lattice": ["Selective refresher", "formation", "Keep promising recruits while rolling the other shop slots.", "The refresh fee is separate from purchase prices."]};
styleProfiles.parity=['Stance tactician','counter','Switch to a different native shape ability when it fits the team or counters the rival.','Free once per round on one deployed recruit. Flipping again restores the standard ability; shape corners, color, evolution and attack cadence are unchanged.'];
const profile=a=>styleProfiles[a.id]||[a.family+' specialist',a.family==='Combat'?'counter':a.family==='Crafting'?'platinum':'formation','Build around '+a.name+'’s unique power.','Check unlock tier, gold and legal targets before spending.'];
const legacyParity=v=>!!(v?.settings?.journey||v?.settings?.campaign||v?.settings?.beginner08);
const abilityDesc205=(a,v)=>a.id==='parity'&&legacyParity(v)?'Legacy Journey stance: free once per round, even corners trade 20% maximum HP for 20% attack; odd corners do the reverse. Shape abilities remain unchanged.':a.desc;
const styleMarkup=(a,v)=>{const [role,,plan,warning]=a.id==='parity'&&legacyParity(v)?['Stance tactician','counter','Legacy Journey uses a stat trade, not alternate shape abilities.','Once per round; flip again to restore the normal stance.']:profile(a);return '<div class="a836-advice"><b>'+esc(role)+'</b><p><strong>Game plan:</strong> '+esc(plan)+'</p><p><strong>Watch out:</strong> '+esc(warning)+'</p></div>';};
const complexity07={compass:1,dispersion:2,amplitude:2,reflection:1,parity:2,quadrature:1,contraction:2,phi:1,refraction:2,spectrum:2,apex:1,horizon:2,intersection:1,prism:2,eclipse:2,dilation:3,section:4,tessellation:1,gradient:2,congruence:1,arc:3,vector:2,secant:1,ray:1,quadrant:1};
const complexityLabel07=a=>{const n=complexity07[a.id]||3;return n<=2?'Beginner':n===3?'Intermediate':'Advanced';};
const complexityMarkup07=a=>{const n=complexity07[a.id]||3;return '<small class="a07-complexity" aria-label="Complexity '+n+' out of 5, '+complexityLabel07(a)+'"><span aria-hidden="true">'+('●'.repeat(n)+'○'.repeat(5-n))+'</span> '+complexityLabel07(a)+' · '+n+'/5</small>';};
// Preserve existing saves and authored Journey encounter geometry. Only new ordinary Arenas use 3/5.
const playableSize07=n=>Number(n)===3?3:5;
// Keep discovery catalogue metadata in sync with the authoritative action price.
FormationsArcDiscovery.cost=byId.arc.cost;
const passiveIds=new Set(['tessellation','gradient','congruence','secant','ray','quadrant','amplitude','refraction']);
const passive=a=>!!a&&passiveIds.has(a.id);
const tessellationRate=c=>.045+.007*Math.max(1,Math.min(10,c));
const gradientRates=n=>n===3?[1,.5]:n===4?[1,.65,.35]:n===5?[1,.75,.50,.25]:n===6?[1,.80,.60,.40,.20]:n===7?[1,.80,.60,.45,.30,.20]:[];
function gradientShares(b){
 const groups=f77Combos(b,false,true).groups.filter(g=>/^(Ascending|Descending) corner ladder$/i.test(g.name)&&g.ix.length>=3);
 if(!groups.length)return [];
 const g=groups.slice().sort((a,b)=>b.ix.length-a.ix.length||a.ix[0]-b.ix[0])[0],members=g.ix.map(i=>b[i]).sort((x,y)=>corners(x)-corners(y)),donor=members[0];
 return members.slice(1).map((u,i)=>({u,donor,rate:gradientRates(members.length)[i]}));
}
const arenaSize=n=>[2,3,4,8].includes(Number(n))?Number(n):4;
const marked=p=>!!p?.architect06,active=(p,n)=>f183Active(p.board,n),corners=u=>F83_CORNERS[u.sh],tierOK=(p,u)=>p.tier>=([0,1,3,5][u.lv]||99),capacity=p=>p219Capacity(p)-p.board.length;
const normal=u=>u?.lv===1,primary=[0,1,3],secondary=[2,4,5],maxShape=p=>F112_SHAPE_WEIGHTS[p.tier].length;
const oldNew=f89New,oldAction=f77Action,oldRound=f89Round,oldShop=f77Shop,oldUpgrade=f77Upgrade,oldPlan=f123CPUPlan,oldName=f89Name,oldRender=f77Render,oldTitle=f77Title,oldView=f77View;
const preferenceKey='formations:architects:enabled:v1';let enabled=true;try{enabled=localStorage.getItem(preferenceKey)!=='0'}catch(_){}
const pref=v=>{enabled=!!v;try{localStorage.setItem(preferenceKey,enabled?'1':'0')}catch(_){}};
const devKey='formations:architects:developer:v1';
const devPref=()=>{try{return localStorage.getItem(devKey)==='1'}catch(_){return false;}};
const standardSolo=g=>g.humans===1&&!g.settings.journey&&!g.settings.campaign&&!g.settings.modeTraining114&&!g.settings.beginner08&&g.settings.tutorial08==null;

function portrait(a){const [bg,c]=a.palette;return '<svg viewBox="0 0 96 96" aria-hidden="true"><rect width="96" height="96" rx="14" fill="'+bg+'"/><circle cx="48" cy="48" r="41" stroke="'+c+'" stroke-opacity=".23" fill="none"/><path d="'+a.path+'" fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>';}
function shuffle(g,items){const ids=items.slice();for(let i=ids.length-1;i>0;i--){const j=Math.floor(f77Rand(g)*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}return ids;}
function draft(g){
 const online=g.humans>1,restricted=g.settings.arenaMode110==='architects',solo=standardSolo(g),developer=solo&&devPref(),released=online||(solo&&!developer)||(g.settings.journey&&g.journeyVersion>=4);g.settings.architectDev1382=developer;const draftRoster=released?multiplayerRoster:restricted?activeRoster.filter(a=>!['eclipse','arc'].includes(a.id)).concat([byId.radius,byId.symmetry]):activeRoster;const pools=families.map(family=>shuffle(g,draftRoster.filter(a=>a.family===family).map(a=>a.id)));
 // Mirror selects one released architect once from the host seed; all actual seats share it.
 if(g.settings.mirror202===true&&!g.settings.journey&&!g.settings.campaign&&!g.settings.modeTraining114&&!g.settings.beginner08&&['architects','wild'].includes(g.settings.arenaMode110)){const ids=multiplayerRoster.map(a=>a.id),id=g.settings.arenaMode110==='wild'&&ids.includes(g.settings.mirrorPick202)?g.settings.mirrorPick202:ids[Math.floor(f77Rand(g)*ids.length)];g.settings.mirrorChosen202=id;g.settings.architectRoster06=ids.length;g.p.forEach((p,i)=>{p.architect06={offers:[id],chosen:id,used:0,recipes:[],spent:0};if(i>=g.humans&&styleProfiles[id])p.cpuStyle06=styleProfiles[id][1];});return;}
 // The six possible category pairs plus a randomly selected complementary pair
 // of pairs give eight seats, four offers per category and no duplicate offers.
 const order=shuffle(g,[0,1,2,3]);
 const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
 pairs.push(order.slice(0,2),order.slice(2));
 const assignments=g.p.length===8?shuffle(g,pairs):g.p.map(()=>[0,1,2,3]);
 g.settings.architectRoster06=draftRoster.length;
 g.p.forEach((p,i)=>{
  const offers=assignments[i].slice().sort((x,y)=>x-y).map(k=>{if(!pools[k].length)pools[k]=shuffle(g,draftRoster.filter(a=>a.family===families[k]).map(a=>a.id));return pools[k].pop();});
  p.architect06={offers,chosen:null,used:0,recipes:[],spent:0};
  if(i>=g.humans){const order=released?(p.cpuStyle06==='platinum'?['phi','quadrature','refraction','intersection','compass']:p.cpuStyle06==='formation'?['gradient','amplitude','arc','quadrature','compass']:['reflection','parity','dispersion','prism','vector']):(p.cpuStyle06==='platinum'?['spectrum','section','horizon','intersection']:p.cpuStyle06==='formation'?['arc','dilation','gradient','congruence','apex']:['secant','quadrant','eclipse','prism']);p.architect06.chosen=order.find(x=>offers.includes(x))||offers[0];if(!g.settings.journey&&!g.settings.campaign&&!g.settings.modeTraining114&&!g.settings.beginner08&&g.settings.tutorial08==null&&released&&styleProfiles[p.architect06.chosen])p.cpuStyle06=styleProfiles[p.architect06.chosen][1];}
 });
}
f89New=function(settings,humans=1,seed){
 if(!settings?.campaign&&!settings?.journey){let n=arenaSize(settings?.arena);if(humans>n)n=humans<=3?3:humans<=4?4:8;settings={...settings,arena:n,shapes:playableSize07(settings?.shapes??3)};}else if(!settings?.journey){settings={...settings,shapes:playableSize07(settings?.shapes??5)};}
 const g=oldNew(settings,humans,seed),use=settings?.architects06??enabled;
 const lesson=settings?.journey&&window.p294Journey?.spec(settings.journey,g.settings.shapes,g.journeyVersion);
 if(lesson&&(lesson.architect||lesson.architectDraft)){
  g.settings.architects06=true;
  if(lesson.architectDraft)draft(g);
  else g.p.forEach((p,i)=>{const id=i===0?lesson.architect:lesson.rivalArchitects?.[i-1];if(!id||!byId[id])return;p.architect06={offers:[id],chosen:id,used:0,recipes:[],spent:0,...(i===0&&lesson.architectRecipe?{tutorialRecipe:lesson.architectRecipe}:{})};});
 }else if(use&&g.settings.evolutionRules06&&!settings?.campaign&&!settings?.journey){g.settings.architects06=true;draft(g);if(devAllowed(g,0)&&byId[settings?.architectPick1385])devChoose(g,0,settings.architectPick1385);}else g.settings.architects06=false;
 return g;
};
f89Round=function(g){for(const p of g.p){if(marked(p)){delete p.architect06.effect;delete p.architect06.spectrum;delete p.architect06.discount;}}return oldRound(g);};
function fresh(u,s,c=u.co){const old=f86Base(u.n,u.lv,u.co),next=f86Base(u.n,u.lv,c);return {...u,sh:F83_CORNERS.indexOf(s),co:c,a:next.a+Math.max(0,u.a-old.a),h:next.h+Math.max(0,u.h-old.h)};}
function newUnit(g,p,s,c){return {id:++g.uid,sh:F83_CORNERS.indexOf(s),co:c,n:1,lv:1,...f86Base(1,1,c),flip245:!!p.flip245};}
f77Shop=function(g,p,kept=[]){const r=oldShop(g,p,kept);const c=p.architect06?.spectrum;if(p.tier>=3&&secondary.includes(c)&&f1035Allowed(p,c)&&p.architect06.used===g.round&&!p.shop.some(u=>u.co===c)){const i=p.shop.findIndex((u,i)=>i>=kept.length&&normal(u));if(i>=0)p.shop[i]=fresh(p.shop[i],corners(p.shop[i]),c);else if(p.shop.length>kept.length){const i=kept.length;p.shop[i]=newUnit(g,p,corners(p.shop[i]),c);}}return r;};
f77Upgrade=function(p){const raw=oldUpgrade(p);return p.architect06?.discount===p.roundNow&&Number.isFinite(raw)?Math.max(1,raw-3):raw;};
const specialistKind=(b,n)=>{if(!hfFullEligible(b,n))return '';const k=p195Type(b)||(n===5&&f148Shape(b.map(corners))==='peak'?'P':'');return k&&!f77Combos(b,false,true).groups.some(g=>g.arcane)?k:'';};
function arcPool(p){return FormationsArcDiscovery.eligible(p.tier,!!p.flip245,!!p.arcRecipeLegacy).filter(d=>f1035Allowed(p,d.color));}
// Every recipe with a tier-legal anchor and enabled color is equally likely.
function arcOptions(p){const pool=arcPool(p),guided=p.architect06?.tutorialRecipe;return guided?pool.filter(d=>d.key===guided):pool;}
const arcHidden=d=>HF94_KEYS.has(d[0]);
function arcBlueprints(p){return (p.architect06?.recipes||[]).map(k=>f87ArcCatalogue(!!p.arcRecipeLegacy).find(d=>d[0]===k)).filter(d=>d&&!arcHidden(d));}
const arcMatches=(u,d)=>!!u&&u.co===d[2]&&corners(u)===d[3]&&p245Flip(u)===!!d[7];
function arcOwnedRecipes(p){return (p.architect06?.recipes||[]).map(k=>f87ArcCatalogue(!!p.arcRecipeLegacy).find(d=>d[0]===k)).filter(d=>d&&p.board.some(u=>arcMatches(u,d)));}
function arcFocusedRecipe(p,key){const owned=arcOwnedRecipes(p);return owned.find(d=>d[0]===key)||owned.find(d=>d[0]===p.architect06?.lastRecipe)||owned.at(-1);}
function arcShopClue(p,u,key){const d=arcFocusedRecipe(p,key);if(!d)return '';
 return corners(u)===d[4]||corners(u)===d[5]||arcMatches(u,d)?(arcHidden(d)?'Arcane clue':'Arcane blueprint match'):'';}


const label=u=>F77_CO[u.co]+' '+p245Name(u)+(u.lv===2?' · Gold':u.lv===3?' · Platinum':'');
function choices(p,n,round){
 const state=p.architect06,a=byId[state?.chosen],out=[];
 if(!a||passive(a)||p.ready||p.hp<=0||state.used===round||(a.id==='phi'&&state.phiUsed===true)||p.tier<a.tier)return out;
 const add=(name,args={},cost=a.cost)=>{if(p.gold>=cost&&(args.color===undefined||f1035Allowed(p,args.color)))out.push({name,args,cost});};
 const b=p.board,s=p.shop,own=b.map((u,i)=>({u,i,z:'party'})),all=[...own,...s.map((u,i)=>({u,i,z:'shop'}))],dep=active(p,n),space=capacity(p),pairs=(arr,fn)=>{for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++)fn(arr[i],arr[j]);};
 const ref=x=>(x.z==='shop'?'Shop ':'Army ')+(x.i+1)+' · '+label(x.u),arg=x=>({z:x.z,id:x.u.id}),both=(x,y)=>({id:x.u.id,other:y.u.id});
 switch(a.id){
 case 'compass':for(let i=1;i<=maxShape(p);i++)add('Refresh · '+P245_NAMES[i][+!!p.flip245],{shape:i});break;
 case 'spectrum':for(const c of [5,2,4])add('Refresh · '+F77_CO[c],{color:c});break;
 case 'fractal':if(space>0)for(const x of own.filter(x=>normal(x.u)))add('Copy '+ref(x),arg(x));break;
 case 'lattice':for(const u of s)add('Keep '+label(u),{ids:[u.id]});pairs(s,(x,y)=>add('Keep '+label(x)+' + '+label(y),{ids:[x.id,y.id]}));break;
 case 'origin':add('Refresh shop');break;
 case 'apex':add('Refresh · '+P245_NAMES[Math.min(10,maxShape(p)+1)][0]);break;
 case 'horizon':if(oldUpgrade(p)>=4&&Number.isFinite(oldUpgrade(p)))add('Discount next upgrade');break;
 case 'intersection':if(space>=2)pairs(s.filter(normal),(x,y)=>add('Buy '+label(x)+' + '+label(y),{ids:[x.id,y.id]}));break;
 case 'prism':for(const x of all.filter(x=>tierOK(p,x.u)))for(const c of p.tier>=3?[...primary,...secondary]:primary)if(c!==x.u.co)add(ref(x)+' → '+F77_CO[c],{...arg(x),color:c},(primary.includes(c)?1:2)*x.u.lv);break;
 case 'eclipse':for(const x of all.filter(x=>normal(x.u)))for(const c of [6,7])if(c!==x.u.co)add(ref(x)+' → '+F77_CO[c],{...arg(x),color:c});break;
 case 'quadrature':for(const x of all.filter(x=>corners(x.u)!==4||p245Flip(x.u)))add(ref(x)+' → Square',arg(x));break;
 case 'contraction':if(s.some(u=>corners(u)>1))add('Trim entire shop');break;
 case 'phi':for(const x of all.filter(x=>normal(x.u)))add(ref(x)+' → Gold',arg(x));break;
 case 'dilation':if(s.some(u=>corners(u)<10)&&s.every(u=>corners(u)===10||tierOK(p,u)))add('Grow entire shop');break;
 case 'section':if(space>0)for(const x of own.filter(x=>corners(x.u)%2===0&&f1543CanSplitColor(x.u.co)&&tierOK(p,x.u)&&!x.u.splitSpent57))add('Split '+ref(x),arg(x),[0,3,6,10][x.u.lv]);break;
 case 'radius':for(const x of all.filter(x=>corners(x.u)<=8&&tierOK(p,x.u)))add(ref(x)+' + 2 corners',arg(x),[0,3,7,12][x.u.lv]);break;
 case 'axis':case 'chord':pairs(own.filter(x=>normal(x.u)),(x,y)=>{if(a.id==='axis'?x.u.sh!==y.u.sh:x.u.co!==y.u.co)add(ref(x)+' ↔ '+ref(y),both(x,y));});break;
 case 'homothety':for(const x of own.filter(x=>normal(x.u)))for(const y of own)if(x.u.sh!==y.u.sh)add(ref(x)+' → '+p245Name(y.u),both(x,y));break;
 case 'arc':if(space>0&&arcOptions(p).length)add(state.tutorialRecipe?'Discover the guided anchor':'Discover a random anchor');break;
 case 'dispersion':for(const u of dep)for(const color of [6,7,8])if(color!==u.co)add(label(u)+' → '+F77_CO[color]+' (next battle)',{id:u.id,color});break;
 case 'parity':for(const u of dep)if(!u.speedMode){const returning=f199Alt(u)||u.parityDefense37===true,stance=returning?'Standard stance':'Alternate stance';add(label(u)+' → '+stance+' · '+P245_NAMES[corners(u)][returning?0:1],{id:u.id});}break;
 case 'reflection':if(dep.length)add('Resurrect first fallen recruit');break;
 case 'vector':case 'tangent':for(const u of dep)add(label(u),{id:u.id});break;
 default:if(dep.length>=1)add('Activate for next battle');
 }
 return out;
}
function sameArgs(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function execute(g,side,m){
 const p=g.p[side],st=p?.architect06,a=byId[st?.chosen];if(!a||g.phase!=='recruit'||p.ready||p.hp<=0)return false;
 const opts=choices(p,g.settings.shapes,g.round),o=opts.find(x=>sameArgs(x.args,m.args));if(!o)return false;
 const args=o.args,list=args.z==='shop'?p.shop:p.board,u=list.find(x=>x.id===args.id),i=list.indexOf(u),other=p.board.find(x=>x.id===args.other),j=p.board.indexOf(other);
 p.gold-=o.cost;st.used=g.round;st.spent+=o.cost;
 switch(a.id){
 case 'compass':case 'origin':case 'apex':{
  oldShop(g,p);const count=a.id==='origin'?2:1,sh=a.id==='origin'?1:a.id==='apex'?Math.min(10,maxShape(p)+1):args.shape;
  for(let k=0;k<Math.min(count,p.shop.length);k++){const old=p.shop[k];p.shop[k]=newUnit(g,p,sh,old.co===10?primary[Math.floor(f77Rand(g)*3)]:old.co);}break;}
 case 'spectrum':st.spectrum=args.color;f77Shop(g,p);break;
 case 'fractal':{const copy=newUnit(g,p,corners(u),u.co);copy.splitSpent57=true;if(typeof u.alt199==='boolean'||typeof u.alt199Override==='boolean'){copy.alt199=f199Alt(u);copy.alt199Override=f199Alt(u);}p.board.push(copy);break;}
 case 'lattice':oldShop(g,p,p.shop.filter(x=>args.ids.includes(x.id)));break;
 case 'horizon':st.discount=g.round;break;
 case 'intersection':{const picks=p.shop.filter(x=>args.ids.includes(x.id));p.shop=p.shop.filter(x=>!args.ids.includes(x.id));p.board.push(...picks);break;}
 case 'prism':case 'eclipse':list[i]=fresh(u,corners(u),args.color);break;
 case 'quadrature':list[i]={...fresh(u,4),flip245:false};break;
 case 'contraction':p.shop=p.shop.map(x=>corners(x)>1?fresh(x,corners(x)-1):x);break;
 case 'phi':{const prev=f86Base(u.n,1,u.co),base=f86Base(u.n,2,u.co);list[i]={...u,lv:2,a:base.a+Math.max(0,u.a-prev.a),h:base.h+Math.max(0,u.h-prev.h)};st.phiUsed=true;break;}
 case 'dilation':p.shop=p.shop.map(x=>corners(x)<10?fresh(x,corners(x)+1):x);break;
 case 'section':{const c=corners(u)/2,keep=fresh(u,c),piece=newUnit(g,p,c,u.co);const credit=Math.max(2,f106Sell(u));keep.saleCredit=credit-1;piece.saleCredit=1;keep.splitSpent57=piece.splitSpent57=true;if(typeof u.alt199==='boolean'||typeof u.alt199Override==='boolean'){piece.alt199=f199Alt(u);piece.alt199Override=f199Alt(u);}p.board.splice(i,1,keep,piece);break;}
 case 'radius':list[i]=fresh(u,corners(u)+2);break;
 case 'axis':p.board[i]=fresh(u,corners(other));p.board[j]=fresh(other,corners(u));break;
 case 'chord':p.board[i]=fresh(u,corners(u),other.co);p.board[j]=fresh(other,corners(other),u.co);break;
 case 'homothety':p.board[i]=fresh(u,corners(other));break;
 case 'parity':if(!g.settings?.journey&&!g.settings?.campaign&&!g.settings?.beginner08){u.alt199Override=!f199Alt(u);u.alt199=u.alt199Override;delete u.parityDefense37;}else u.parityDefense37=!u.parityDefense37;break;
 case 'arc':{const pool=arcOptions(p),d=st.tutorialRecipe?pool[0]:pool[Math.floor(f77Rand(g)*pool.length)];const anchor=newUnit(g,p,d.corners,d.color);anchor.flip245=d.flipped;p.board.push(anchor);if(!st.recipes.includes(d.key))st.recipes.push(d.key);st.lastRecipe=d.key;break;}
 default:st.effect={id:a.id,target:args.id??null,round:g.round,...(a.id==='dispersion'?{color:args.color}:{})};
 }
 window.FormationsParity37?.mark(g,p);
 if(p.auto||side>=g.humans)f119AutoFuse(g,p);
 return true;
}
function journeySatisfied(g,side){const e=g.settings.journey&&window.p294Journey?.spec(g.settings.journey,g.settings.shapes,g.journeyVersion),p=g.p[side],st=p?.architect06,a=byId[st?.chosen];if(!e?.requireArchitect)return true;if(!a||a.id!==e.architect)return false;return passive(a)?modifiers(p,g.settings.shapes,g.round).size>=(e.architectMin||1):st.used===g.round;}
// Developer-only full roster in solo standard Arena drafts. No online or campaign override.
function devAllowed(g,side){return !!g&&side===0&&g.humans===1&&g.settings?.architects06&&g.settings.architectDev1382===true&&['architects','wild'].includes(g.settings.arenaMode110)&&!g.settings.journey&&!g.settings.campaign&&!g.settings.modeTraining114&&!g.settings.beginner08&&g.settings.tutorial08==null;}
function devChoose(g,side,id){const st=g.p[side]?.architect06;if(!devAllowed(g,side)||g.phase!=='recruit'||g.p[side].ready||!st||st.chosen||!byId[id])return false;if(!st.offers.includes(id))st.offers.push(id);st.dev115=true;return chosen(g,side,id);}
function chosen(g,side,id){const p=g.p[side],st=p?.architect06;if(g.phase!=='recruit'||p.ready||!st||st.chosen||!st.offers.includes(id)||!byId[id])return false;st.chosen=id;return true;}
f77Action=function(g,side,m){const p=g.p[side];if(m.act==='architectdevchoose')return devChoose(g,side,m.id);if(m.act==='architectchoose'){const ok=chosen(g,side,m.id);if(ok&&side===0&&g.settings.journey&&f77?.g===g)window.p294Journey?.checkpoint();return ok;}if(m.act==='architectpower'){const ok=execute(g,side,m);if(ok&&side===0&&g.settings.journey&&f77?.g===g)window.p294Journey?.checkpoint();return ok;}if(m.act==='ready'&&side===0&&g.settings.journey&&!journeySatisfied(g,side)){const e=window.p294Journey?.spec(g.settings.journey,g.settings.shapes,g.journeyVersion);if(e?.requireArchitect){toast('Sunny: Tap your Architect portrait and complete its objective before Ready.');return false;}}if(marked(p)&&!p.architect06.chosen&&g.phase==='recruit')return false;const ok=oldAction(g,side,m);if(ok&&m.act==='tier'&&p.architect06)delete p.architect06.discount;return ok;};
f89Name=function(g,i){const name=oldName(g,i),a=byId[g.p[i]?.architect06?.chosen];return a?name+' · '+a.name:name;};
f77View=function(g,s){const v=oldView(g,s);if(!g.settings?.architects06)return v;for(const row of v.standings||[]){const a=g.p[row.i]?.architect06;row.architect=a?.chosen??null;row.architectPower=(passive(byId[a?.chosen])||a?.chosen==='refraction')&&g.p[row.i].tier>=byId[a.chosen].tier?a.chosen:a?.effect?.round===g.round?a.effect.id:null;}const other=g.p[v.other?.i]?.architect06;if(other&&v.other){v.other.architect=other.chosen;v.other.architectPower=(passive(byId[other.chosen])||other.chosen==='refraction')&&g.p[v.other.i].tier>=byId[other.chosen].tier?other.chosen:other.effect?.round===g.round?other.effect.id:null;}return v;};
// Battle effects are scoped to a single actual Arena fight, never saved on recruits.
let battle=null;
function congruenceSlots(b){const slots=new Set();for(let i=0;i<b.length;i++)for(let j=i+3;j<=b.length;j++){if(f148Tribe(b.slice(i,j))>=0)for(let k=i;k<j;k++)slots.add(k);}return [...slots];}
function modifiers(p,n,round){
 const b=active(p,n),chosen=byId[p.architect06?.chosen],a=(passive(chosen)||chosen?.id==='refraction')?(p.tier>=chosen.tier?{id:chosen.id,round}:null):p.architect06?.effect,out=new Map();if((!a||a.round!==round)&&chosen?.id!=='dispersion')return out;
 const set=(u,key,val)=>{if(!u)return;const r=out.get(u.id)||{};r[key]=Math.max(r[key]||0,val);out.set(u.id,r);};
 const groups=()=>f77Combos(b,false,true).groups;
 const match=(regex,key,val)=>{for(const g of groups().filter(g=>regex.test(g.name)))for(const i of g.ix)set(b[i],key,val);};
 if(chosen?.id==='dispersion'&&p.tier>=chosen.tier){const target=a?.id==='dispersion'&&a.round===round&&[6,7,8].includes(a.color)&&f1035Allowed(p,a.color)?b.find(u=>u.id===a.target):null;for(const u of b)if([6,7,8].includes(u.co)||u===target)set(u,'hp',.10);if(target)set(target,'recolor',a.color);return out;}
 if(!a||a.round!==round)return out;
 switch(a.id){
 case 'amplitude':{const k=specialistKind(b,n),mid=(n-1)/2;if(k==='A')set(b[mid],'amplification',1/3);if(k==='P'){if(p241Corner(b[mid])<p241Corner(b[0]))set(b[mid],'ladderBoost',1/3);else b.forEach((u,i)=>{if(i!==mid)set(u,'ladderBoost',1/3);});}break;}
 case 'parity':break;
 case 'reflection':b.forEach(u=>set(u,'revive',.5));break;
 case 'dispersion':break;
 case 'tessellation':if(specialistKind(b,n)==='S')b.forEach(u=>set(u,'resonance',1));break;
 case 'symmetry':if(b.length===n&&b.every((u,i)=>u.sh===b[b.length-1-i].sh))b.forEach(u=>set(u,'openGuard',.15));break;
 case 'centroid':if(b.length===n)b.forEach((u,i)=>{if(i!==(b.length-1)/2){set(u,'atk',.08);set(u,'hp',.08);}});break;
 case 'perimeter':if(b.length>=2)for(const u of [b[0],b[b.length-1]]){set(u,'atk',.15);set(u,'openGuard',.1);}break;
 case 'gradient':{const k=specialistKind(b,n);if(k==='U')b.slice(0,-1).forEach(u=>set(u,'ladderBoost',1/3));if(k==='D')set(b.at(-1),'ladderBoost',1/3);break;}
 case 'congruence':for(const i of congruenceSlots(b))set(b[i],'atk',.06);break;
 case 'orbit':b.forEach((u,i)=>{if([1,2].includes(corners(u))){set(b[i-1],'speed',.1);set(b[i+1],'speed',.1);}});break;
 case 'vector':set(b.find(u=>u.id===a.target),'speed',.15);break;
 case 'tangent':set(b.find(u=>u.id===a.target),'pen',.25);break;
 case 'secant':b.forEach(u=>set(u,'bane',.08));break;
 case 'ray':b.filter(u=>u.co===0).forEach(u=>set(u,'ray',.15));break;
 case 'wavefront':b.filter(u=>u.co===1).forEach(u=>set(u,'splash',.25));break;
 case 'spiral':b.filter(u=>u.co===3).forEach(u=>set(u,'spiral',1));break;
 case 'quadrant':b.filter(u=>[4,8].includes(corners(u))).forEach(u=>set(u,'guard',.08));break;
 case 'pentagram':b.filter(u=>corners(u)===5).forEach(u=>set(u,'multiPen',.05));break;
 }
 return out;
}
const mod=u=>battle?.mods.get(u?.id)||{};
// Arc amplifies only the native recipe effect coefficient, never army cohesion,
// native color/shape powers, caps, recipe selection, or living-companion rules.
const arcRate07=p261Rate,ARC_RECIPE_STRENGTH=1.15;
p261Rate=function(g){const r=arcRate07(g);return r&&g?.anchor&&!P238_SPEED&&!g.anchor.speedMode&&battle?.arcSides?.has(g.anchor.battleSide)?r*ARC_RECIPE_STRENGTH:r;};
// Only native living formation links are enhanced. Do not create new donors.
const baseResonance=hfGo3Scale,baseAmplification=hfGo4Scale,baseShareRate=hfShareRate;
hfGo3Scale=function(u){const base=baseResonance(u);if(!mod(u).resonance||P238_SPEED||!u?.hfGo3Uniform||u.speedMode||p245Flip(u)||!(u.h>0)||!u.f148Team?.includes(u))return base;return 1+Math.max(.20,(u.f148Team.length===5?.12:.20)*Math.min(u.f148Team.length-1,u.f148Team.filter(x=>x!==u&&x.hfGo3Uniform&&x.h>0).length));};
hfGo4Scale=function(u){const base=baseAmplification(u);return 1+(base-1)*(1+(mod(u).amplification||0));};
hfShareRate=function(u){const base=baseShareRate(u);return u?.hfLadderDonors?.length?base*(1+(mod(u).ladderBoost||0)):base;};
const share=u=>mod(u).share;
const borrowed=(u,fn)=>{const d=share(u);return d?d.rate*fn(d):0;};
const damage07=p241Damage,health07=p241Health,armor07=p241Armor,guard07=p241Guard,vamp07=p241Vamp,retal07=p241Retaliation,extra07=p241Extra,collateral07=p241Collateral,moon07=p241MoonRefresh;
p241Damage=function(u,team){return damage07(u,team)+borrowed(u,d=>damage07(d,[])+((P238_SPEED||u.speedMode)&&p245Native(d)&&p241Corner(d)===3&&d.lv===3&&u.f148Actions===1&&u.f148Cycle===0?.15:0));};
p241Health=function(u,team){return health07(u,team)+borrowed(u,d=>health07(d,[]));};
p241Armor=function(u,team){return !share(u)?armor07(u,team):Math.min(.60,armor07(u,team)+borrowed(u,d=>armor07(d,[])));};
p241Guard=function(u){return !share(u)?guard07(u):Math.min(.85,guard07(u)+borrowed(u,d=>guard07(d)));};
p241Vamp=function(u,team){return !share(u)?vamp07(u,team):Math.min(.60,vamp07(u,team)+borrowed(u,d=>p245Native(d)&&p241Corner(d)===6?p241Tier(d,[.10,.15,.20]):vamp07(d,[])));};
p241Retaliation=function(team,u){return !share(u)?retal07(team,u):Math.min(1,retal07(team,u)+borrowed(u,d=>retal07([],d)));};
p241Extra=function(u,team,n){
 const r=extra07(u,team,n),d=share(u);if(!d||!p245Native(d)||p241Corner(d)!==5)return r;
 const add=2*n*d.rate,hits=r.allyHits+add,ally=hits?(r.ally*r.allyHits+p241Tier(d,P255_RATE)*add)/hits:0;
 return {...r,allyHits:hits,allyCount:Math.ceil(hits),ally,count:r.own+Math.ceil(hits)};
};
// Share the donor's current signature, not its pre-rework opening-only behavior.
const sharedChain=u=>{const d=share(u);return !!d&&p245Native(d)&&p241Corner(d)===7&&!P238_SPEED&&!u.speedMode;};
p241Collateral=function(u,v,enemies,q=0){const r=collateral07(u,v,enemies,q),d=share(u);if(!d||q>0&&!sharedChain(u))return r;return [...r,...collateral07(d,v,enemies,q).map(([x,k])=>[x,k*d.rate,p241Corner(d)===7?'chain':'ricochet'])];};
const moonRate138=f130MoonRate,guardianRate138=f130GuardianRate;
f130MoonRate=function(u){return moonRate138(u)+borrowed(u,d=>moonRate138(d));};
f130GuardianRate=function(u){return guardianRate138(u)+borrowed(u,d=>guardianRate138(d));};
// Copied triangle and hexagon signatures contribute their neighboring aura alongside native sources.
function sharedAdjacent138(u,team,corner,values){return (team||[]).filter(x=>x!==u&&(x.h===undefined||x.h>0)&&hfShapeWeight(team,x,u)>0).reduce((n,x)=>n+hfShapeWeight(team,x,u)*borrowed(x,d=>p245Native(d)&&p241Corner(d)===corner?p241Tier(d,values):0),0);}
const sharedDamage138=p241Damage,sharedVamp138=p241Vamp;
p241Damage=function(u,team){const base=sharedDamage138(u,team);if(P238_SPEED||u.speedMode||!battle)return base;const native=f132AdjacentRate(u,team,3,[.08,.16,.24]);return base+Math.min(Math.max(0,.40-native),sharedAdjacent138(u,team,3,[.08,.16,.24]));};
p241Vamp=function(u,team){const base=sharedVamp138(u,team);if(P238_SPEED||u.speedMode||!battle)return base;return Math.min(.60,base+sharedAdjacent138(u,team,6,[.10,.15,.20]));};
// Shared Pentagons add adjacent hits, capped at two native source equivalents.
const sharedExtra138=p241Extra;
p241Extra=function(u,team,n){const r=sharedExtra138(u,team,n);if(P238_SPEED||u.speedMode||!battle)return r;let gain=0,weighted=0;for(const x of team||[]){if(x===u||x.h<=0||!hfShapeWeight(team,x,u))continue;const d=share(x);if(d&&p245Native(d)&&p241Corner(d)===5){const w=Math.min(1,d.rate)*hfShapeWeight(team,x,u);gain+=w;weighted+=w*p241Tier(d,P255_RATE);}}const rate=gain?weighted/gain:0,add=Math.min(Math.max(0,2*n-r.allyHits),n*gain);if(!add)return r;const hits=r.allyHits+add;return {...r,allyHits:hits,allyCount:Math.ceil(hits),ally:(r.ally*r.allyHits+rate*add)/hits,count:r.own+Math.ceil(hits)};};
p241MoonRefresh=function(u){return moon07(u);};

function scopedFight(g,run){if(!g.settings?.architects06)return run(g);const old=battle,mods=new Map(),changed=[];for(const p of g.p)for(const [id,m] of modifiers(p,g.settings.shapes,g.round))mods.set(id,m);battle={mods,arcSides:new Set(g.p.flatMap((p,i)=>p.architect06?.chosen==='arc'?[i]:[])),opening:new Map(),q:0,revivedSides:new Set(),parity:[...mods.values()].some(m=>m.parity),reflection:[...mods.values()].some(m=>m.revive)};try{for(const p of g.p){const effect=p.architect06?.effect;if(p.architect06?.chosen!=='dispersion'||effect?.id!=='dispersion'||effect.round!==g.round||![6,7,8].includes(effect.color)||!f1035Allowed(p,effect.color)||!active(p,g.settings.shapes).some(u=>u.id===effect.target))continue;const board=p.board;changed.push({p,board});p.board=board.map(u=>u.id===effect.target?fresh(u,corners(u),effect.color):u);}const r=run(g);for(const {p,board} of changed)p.prev=f77Copy(f183Active(board,g.settings.shapes));return r;}finally{for(const {p,board} of changed)p.board=board;battle=old;}}
// Parity scales the native source, not its recipient or color/Arcane abilities.
const parityScale=u=>1+(mod(u).parity||0),nativeEven=(u,c)=>p241Corner(u)===c&&!p245Flip(u);
const parityMoon=f130MoonRate,parityGuardian=f130GuardianRate,parityGuard=p241Guard,parityHealth=p241Health,parityVamp=p241Vamp,parityExecute=f131ExecuteRate;
f130MoonRate=function(u){return parityMoon(u)*parityScale(u);};
f130GuardianRate=function(u){return parityGuardian(u)*parityScale(u);};
p241Guard=function(u){const base=parityGuard(u),bonus=mod(u).parity||0;if(!bonus)return base;const own=nativeEven(u,8)?hfGo3Tier(u,[.15,.20,.25]):0;return Math.min(.85,base+own*bonus);};
p241Health=function(u,team){const base=parityHealth(u,team);if(!battle?.parity)return base;const own=nativeEven(u,4)?hfGo3Tier(u,[.15,.22,.30])*(mod(u).parity||0):0;let raw=0,boost=0;for(const x of team||[]){if(x===u||!nativeEven(x,4)||x.h!==undefined&&x.h<=0)continue;const r=p214Weight(team,x,u)*hfGo3Tier(x,[.08,.12,.16]);raw+=r;boost+=r*(mod(x).parity||0);}return base+own+Math.min(.35,raw+boost)-Math.min(.35,raw);};
p241Vamp=function(u,team){const base=parityVamp(u,team);if(!battle?.parity)return base;const own=nativeEven(u,6)?hfGo3Tier(u,[.10,.15,.20])*(mod(u).parity||0):0;const adjacent=(team||[]).filter(x=>nativeEven(x,6)&&x!==u&&(x.h===undefined||x.h>0)).reduce((n,x)=>n+hfShapeWeight(team,x,u)*hfGo3Tier(x,[.10,.15,.20])*(mod(x).parity||0),0);return Math.min(.60,base+own+adjacent);};
f131ExecuteRate=function(u,v){return parityExecute(u,v)*parityScale(u);};
// Odd alliances: boost only the native shape coefficient, not the color, strike count or Arcane bonus.
const parityNative=(u,c)=>p241Corner(u)===c&&p245Native(u),parityStandard=u=>!P238_SPEED&&!u.speedMode;
const parityEmpower=f132Empower;
f132Empower=function(u,team){const base=parityEmpower(u,team);if(!battle?.parity||!parityStandard(u))return base;const own=parityNative(u,3)?hfGo3Tier(u,[.20,.30,.40])*(mod(u).parity||0):0;const raw=f132AdjacentRate(u,team,3,[.08,.16,.24]),boost=(team||[]).filter(x=>x&&x!==u&&(x.h===undefined||x.h>0)&&parityNative(x,3)).reduce((n,x)=>n+hfShapeWeight(team,x,u)*hfGo3Tier(x,[.08,.16,.24])*(mod(x).parity||0),0);return base+own+Math.min(.40,raw+boost)-raw;};
const parityExtra=p241Extra;
p241Extra=function(u,team,n){const r=parityExtra(u,team,n);if(!battle?.parity||!parityStandard(u))return r;const ownGain=parityNative(u,5)&&r.own?2*n*hfGo3Tier(u,P255_RATE)*(mod(u).parity||0)/r.own:0;let weight=0,boost=0;for(const x of team||[]){if(x===u||!parityNative(x,5)||(x.h!==undefined&&x.h<=0))continue;const w=p214Weight(team,x,u);weight+=w;boost+=w*hfGo3Tier(x,P255_RATE)*(mod(x).parity||0);}const allyGain=weight&&r.allyHits?boost/weight*Math.min(1,n*Math.min(2,weight)/r.allyHits):0;return ownGain||allyGain?{...r,ownRate:r.ownRate+ownGain,ally:r.ally+allyGain}:r;};
const parityPentagonPen=p253PentagonPen;
p253PentagonPen=function(u){const base=parityPentagonPen(u);return parityStandard(u)?base*parityScale(u):base;};
const parityCollateral=p241Collateral;
p241Collateral=function(u,v,enemies,q=0){const r=parityCollateral(u,v,enemies,q);if(!mod(u).parity||!parityStandard(u)||!p245Native(u)||![7,9].includes(p241Corner(u)))return r;return r.map(([x,k,kind])=>kind?[x,k,kind]:[x,k*parityScale(u)]);};
// Resolve the first actual death before ordinary color resurrection, without granting extra armor or a free action.
const architectRaise=f122Raise;f122Raise=function(queue,tick){if(!battle?.reflection)return architectRaise(queue,tick);const events=[];for(const {target:u} of queue){if(u.h>0||!mod(u).revive||battle.revivedSides.has(u.battleSide)||f1025Off(u,'healing'))continue;battle.revivedSides.add(u.battleSide);u.h=u.max*.5;u.stack=Math.min(u.startStack,Math.max(1,Math.ceil(u.h/u.unitHP)));u.armor=0;u.wound=0;u.brownAtk=0;u.p261Broken=false;u.next=f131Next(u,Math.ceil(tick+420/f104Speed(u))-1);f117Refresh(u);events.push({id:u.id,source:u.id,heal:u.h,revived:u.stack,resurrection:true,rate:.5,architect:'reflection'});}const revived=new Set(events.map(e=>e.id));return [...events,...architectRaise(queue.filter(x=>!revived.has(x.target.id)).map(x=>({...x,candidates:x.candidates.filter(c=>!revived.has(c.u.id))})),tick)];};
const init=p241Init;p241Init=function(boards){init(boards);if(!battle)return;for(const u of boards.flat()){const m=mod(u);if(m.hp){u.max*=1+m.hp;u.h=u.max;u.unitHP=u.max/u.startStack;}if(m.atk){u.fullA*=1+m.atk;f117Refresh(u);}}};
const next=f131Next;f131Next=function(u,after){const speed=mod(u).speed||0;if(!speed)return next(u,after);const v=Math.floor(after*(1+speed)),t=next(u,v);return Math.max(after+1,Math.ceil(t/(1+speed)));};
const pen=p242Pen;p242Pen=function(u,type=p242Native(u)){const m=mod(u),extra=(u.f148ActionID===1?m.pen||0:0)+Math.min(.25,(m.multiPen||0)*(battle?.q||0));const base=pen(u,type),shared=borrowed(u,d=>p245Native(d)&&p241Corner(d)===5||p245Flip(d)&&[4,8].includes(p241Corner(d))?p241Tier(d,[.10,.15,.20]):0);return extra||shared?Math.min(.95,base+extra+shared):base;};
const damage=f97Damage;f97Damage=function(u,v,raw,kind,q=0){if(!battle)return damage(u,v,raw,kind,q);const m=mod(u),prev=battle.q;battle.q=q;try{const r=damage(u,v,raw*(1+(kind==='direct'&&u.f148ActionID===1?m.ray||0:0)+(kind==='splash'?m.splash||0:0)),kind,q);if(q>0)r.amount*=1-borrowed(v,d=>p245Flip(d)&&p241Corner(d)===5?p241Tier(d,[.10,.15,.20]):0);return r;}finally{battle.q=prev;}};
function incoming(u,d,kind,source){if(!battle||!source||source.battleSide===u.battleSide)return d;const a=mod(source),v=mod(u);d*=1+(a.damage||0);if(u.lv>=2)d*=1+(a.bane||0);if(v.guard)d*=1-v.guard;const pierce=kind==='direct'?borrowed(source,x=>p245Flip(x)&&p241Corner(x)===8?p241Tier(x,[.35,.50,.65]):0):0;if(pierce){const guard=p241Guard(u),native=p245Flip(source)&&p241Corner(source)===8?p241Tier(source,[.35,.50,.65]):0,remaining=guard*(1-native);d*=1+remaining*pierce/Math.max(.05,1-remaining);}if(v.openGuard&&kind==='direct'){const k=source.id+':'+source.f148ActionID;if(!battle.opening.has(u.id))battle.opening.set(u.id,k);if(battle.opening.get(u.id)===k)d*=1-v.openGuard;}return d;}
function spiral(u){return u.f148ActionID===1&&mod(u).spiral?1:0;}
window.FormationsArchitectCombat={fight:scopedFight,incoming,spiral,modifiers,sharedChain,sharedRush:u=>borrowed(u,d=>p245Native(d)&&p241Corner(d)===1?p241Tier(d,F1539_OPENING):0),parityOpening:u=>parityStandard(u)&&parityNative(u,1)?hfGo3Tier(u,F1539_OPENING)*(mod(u).parity||0):0,sharedEmpower:(u,team)=>Math.max(borrowed(u,d=>p245Native(d)&&p241Corner(d)===3?p241Tier(d,[.20,.30,.40]):0),sharedAdjacent138(u,team,3,[.08,.16,.24]))};
// v0.7 candidate: CPU strategy only. architectAI07=false reproduces legacy AI.
const ai07=g=>g.settings.architectAI07!==false;
// Independent toggle lets the paired study compare the same rules and first-pass AI.
const ai07b=g=>ai07(g)&&g.settings.architectAI07b!==false;
function tierValue07b(g,p,b){
 const raw=oldUpgrade(p),n=g.settings.shapes,net=raw-2;
 if(!Number.isFinite(raw)||raw<4||p.gold<net||b.length<n||p.hp<22)return 0;
 const golds=p.board.filter(u=>u.lv===2),normals=p.board.filter(normal);
 const gate=p.tier===f113FusionTier(p,2)-1&&normals.some(u=>fusion07(u,p.board)>=2)||p.tier===f113FusionTier(p,3)-1&&golds.some(u=>fusion07(u,p.board)>=2);
 const spare=p.gold-net;
 if(gate)return 8;
 if(spare>=3&&g.round>=3)return 5;
 if(p.tier===5&&g.round>=12&&golds.length>=Math.ceil(n/2)&&spare>=1)return 3;
 return 0;
}
function arcNeeds07b(p,b){
 const recipes=(p.architect06?.recipes||[]).map(k=>f87ArcCatalogue(!!p.arcRecipeLegacy).find(d=>d[0]===k)).filter(Boolean),out=[];
 for(const d of recipes){
  const anchors=b.filter(u=>u.co===d[2]&&corners(u)===d[3]&&!!p245Flip(u)===!!d[7]).sort((a,b)=>b.lv-a.lv);
  if(!anchors.length)continue;
  const rest=b.filter(u=>u!==anchors[0]),needed=[];
  for(const c of [d[4],d[5]]){const i=rest.findIndex(u=>corners(u)===c);if(i<0)needed.push(c);else rest.splice(i,1);}
  out.push({key:d[0],anchor:anchors[0],needed});
 }
 return out;
}
function arcValue07b(g,p,o,b){
 const n=g.settings.shapes,space=capacity(p);
 if(space<1||p.gold<o.cost)return 0;
 const pool=arcOptions(p);
 if(!pool.length)return 0;
 if(b.length<n)return 5+pool.reduce((sum,d)=>sum+d.companions.filter(c=>b.some(u=>corners(u)===c)).length,0)/pool.length;
 const known=arcNeeds07b(p,p.board);
 if(known.some(x=>x.needed.length<=1))return 0; // Finish the existing recipe before discovering another.
 if(p.gold<o.cost+3||p.board.filter(u=>u.lv>=2).length>=n&&p.gold<o.cost+6)return 0;
 if(p.shop.some(u=>normal(u)&&fusion07(u,p.board)>=2))return 0;
 const stock=[...p.board,...p.shop],scores=pool.map(d=>{
  const rest=stock.slice();let found=0;
  for(const c of d.companions){const i=rest.findIndex(q=>corners(q)===c);if(i>=0){found++;rest.splice(i,1);}}
  return found===2?1:found===1?.30:0;
 });
 const chance=scores.reduce((s,x)=>s+x,0)/scores.length;
 if(p.hp<22&&chance<.55)return 0;
 return chance>=.45?2+chance*4:0;
}
function sectionValue07b(g,p,u,o,b,target){
 if(!u||capacity(p)<1)return 0;
 const n=g.settings.shapes,half=corners(u)/2;
 const same=p.board.filter(q=>q.id!==u.id&&q.co===u.co&&corners(q)===half&&normal(q));
 const shop=p.shop.filter(q=>q.co===u.co&&corners(q)===half&&normal(q));
 const onBench=!b.some(q=>q.id===u.id);
 if(!normal(u))return 0; // Evolved splits are a separate, expensive decision; keep the evolved army intact.
 if(p.tier>=2&&same.length>=1&&(onBench||b.length<n||same.length>=2||p.gold>=o.cost+3))return 6+same.length;
 if(p.tier>=2&&shop.length&&p.gold>=o.cost+3&&capacity(p)>=2&&(onBench||b.length<n))return 4;
 if(half===1&&u.co===target&&p.cpuStyle06==='platinum'&&p.tier>=2&&onBench&&p.gold>=o.cost+3)return 2;
 return 0;
}
// Reward actual passive coverage and progress toward a known Arcane recipe.
// Do not count the same borrowed aura twice or let the optimizer use reserves as combat units.
function affinity07b(g,p,b){
 const n=g.settings.shapes,id=p.architect06?.chosen,a=b.slice(0,n),base=affinity07(id,b,n);
 if(id==='arc'){
  const known=arcNeeds07b(p,a),owned=arcNeeds07b(p,b);
  return known.reduce((s,x)=>s+(x.needed.length===0?8:x.needed.length===1?2:.5),0)+owned.reduce((s,x)=>s+(x.needed.length===0?2:x.needed.length===1?.5:0),0);
 }
 if(['tessellation','gradient','amplitude'].includes(id)){const k=specialistKind(a,n),good=id==='tessellation'?k==='S':id==='gradient'?['U','D'].includes(k):['A','P'].includes(k);return base*.25+(good?3+Math.max(...a.map(u=>u.lv)):0);}
 if(id==='congruence'){
  const ids=new Set(congruenceSlots(a));
  return base*.55+[...ids].reduce((s,i)=>s+1+.4*(a[i].lv-1),0);
 }
 return base;
}
function archTactical07b(g,side,buy=false){
 const p=g.p[side],id=p.architect06?.chosen,n=g.settings.shapes;
 if(!ai07b(g)||p.ready||p.hp<=0||!['arc','tessellation','gradient','amplitude','congruence','ray','quadrant'].includes(id))return false;
 if(p.tier<byId[id].tier||id==='arc'&&!p.architect06.recipes.length)return false;
 const b=p.board,base=affinity07b(g,p,b),pool=[],raw=army07(b,n);
 const consider=(arr,m,cost)=>{const delta=affinity07b(g,p,arr)-base;if(delta>.05)pool.push({arr,m,cost,delta});};
 for(let i=0;i<b.length;i++)for(let j=0;j<Math.min(n,b.length);j++)if(i!==j){const arr=b.slice();arr.splice(j,0,arr.splice(i,1)[0]);consider(arr,{act:'move',i,j},0);}
 if(buy&&capacity(p)>0)for(let i=0;i<p.shop.length;i++){
  const u=p.shop[i],cost=f102Cost(u);if(p.gold<cost+(b.length>=n?1:0))continue;if(id==='arc'&&b.length>=n&&!arcNeeds07b(p,b).some(x=>x.needed.includes(corners(u))))continue;
  for(let j=0;j<=Math.min(n-1,b.length);j++){const arr=b.slice();arr.splice(j,0,u);consider(arr,{act:'buyat',i,j},cost);}
 }
 pool.sort((a,b)=>b.delta-a.delta||a.cost-b.cost);let best=null;
 for(const c of pool.slice(0,8)){const pow=army07(c.arr,n),change=(pow-raw)/Math.max(1,raw),gain=change+.065*c.delta-.014*c.cost;
  const min=id==='arc'?.96:.92;
  if(pow>=raw*min&&gain>.025&&(!best||gain>best.gain))best={...c,gain};
 }
 return !!best&&f77Action(g,side,best.m);
}
function fusionMove07b(g,side){
 if(g.settings?.fusionEnabled1020===false)return false;
 const p=g.p[side],b=p.board,n=g.settings.shapes;if(!ai07b(g)||p.ready||p.tier<2)return false;
 const keys=new Set(b.filter(u=>u.lv<3&&u.co!==10&&p.tier>=f113FusionTier(p,u.lv+1)).map(u=>[u.sh,u.co,u.lv].join(':')));
 for(const key of keys){
  const [sh,co,lv]=key.split(':').map(Number),matching=b.filter(u=>u.sh===sh&&u.lv===lv&&(u.co===co||u.co===10));
  if(matching.length<3)continue;
  const ids=matching.slice(0,3).map(u=>u.id);
  // Choose a contiguous location near the existing pieces, using only legal moves.
  const start=Math.min(b.length-3,...ids.map(id=>b.findIndex(u=>u.id===id)));
  for(let k=0;k<3;k++){const i=p.board.findIndex(u=>u.id===ids[k]),j=start+k;if(i>=0&&i!==j&&f77Action(g,side,{act:'move',i,j}))return true;}
 }
 return false;
}
function affinity07(id,b,n){
 const a=b.slice(0,n);if(!a.length)return 0;
 if(id==='ray')return a.reduce((v,u)=>v+(u.co===0?u.lv:0),0);
 if(id==='quadrant')return a.reduce((v,u)=>v+([4,8].includes(corners(u))?u.lv:0),0);
 let score=0;
 for(let i=0;i+1<a.length;i++){
  const x=a[i],y=a[i+1],step=corners(y)-corners(x);
  if(id==='tessellation'&&x.sh===y.sh)score++;if(id==='amplitude'&&i+2<a.length&&x.sh===a[i+2].sh&&x.sh!==y.sh)score+=2;
  if(id==='congruence'&&(x.co===y.co||x.co===10||y.co===10))score++;
  if(id==='gradient'&&step)score+=.2;
  if(i+2<a.length){const z=a[i+2],v=[x,y,z],next=corners(z)-corners(y);
   if(id==='tessellation'&&v.every(u=>u.sh===x.sh))score+=3;
   if(id==='congruence'&&f148Tribe(v)>=0)score+=3;
   if(id==='gradient'&&step&&step===next)score+=3;
  }
 }
 return score;
}
function army07(b,n){const a=active({board:b},n);return a.length?f99ArmyPower(a,f77Combos(a,false,true)).total:0;}
function fusion07(u,board){return window.f06EvolutionPlayer?.()?.fusionDisabled1020||!u||u.lv>=3?0:board.filter(v=>v!==u&&v.id!==u.id&&v.sh===u.sh&&v.lv===u.lv&&(v.co===u.co||v.co===10||u.co===10)).length;}
function archOrder07(g,side,buy=false){
 const p=g.p[side],id=p.architect06?.chosen,n=g.settings.shapes;
 if(!ai07(g)||p.ready||p.hp<=0||!['tessellation','gradient','amplitude','congruence','ray','quadrant'].includes(id))return false;
 const b=p.board,base=affinity07(id,b,n),candidates=[];
 const consider=(arr,m,cost)=>{const delta=affinity07(id,arr,n)-base;if(delta>.01)candidates.push({arr,m,cost,delta});};
 for(let i=0;i<b.length;i++)for(let j=0;j<Math.min(n,b.length);j++)if(i!==j){const arr=b.slice();arr.splice(j,0,arr.splice(i,1)[0]);consider(arr,{act:'move',i,j},0);}
 if(buy&&b.length>=n&&capacity(p)>0&&p.gold>=5)for(let i=0;i<p.shop.length;i++){const u=p.shop[i],cost=f102Cost(u);if(p.gold<cost+2)continue;for(let j=0;j<n;j++){const arr=b.slice();arr.splice(j,0,u);consider(arr,{act:'buyat',i,j},cost);}}
 if(!candidates.length)return false;
 candidates.sort((a,b)=>b.delta-a.delta||a.cost-b.cost);
 const raw=army07(b,n);let best=null;
 for(const c of candidates.slice(0,6)){const pow=army07(c.arr,n),gain=(pow-raw)/Math.max(1,raw)+.055*c.delta-.012*c.cost;if(pow>=raw*.95&&gain>.025&&(!best||gain>best.gain))best={...c,gain};}
 return !!best&&f77Action(g,side,best.m);
}
function utility07(g,p,a,o,b,target,enemy){
 const x=o.args,u=[...p.board,...p.shop].find(u=>u.id===x.id),n=g.settings.shapes,space=capacity(p),shop=p.shop,board=p.board;
 const focus=q=>q&&(q.co===target||q.co===10),matching=q=>fusion07(q,board);
 switch(a.id){
 case 'compass':{
  if(p.gold<o.cost+3||p.frozen||space<1||shop.some(q=>q.lv>=2||matching(q)>=2)||shop.some(q=>corners(q)===x.shape&&normal(q)))return 0;
  const need=board.filter(q=>corners(q)===x.shape&&q.lv===1).length;
  if(need>=2)return 2+need;
  if(p.cpuStyle06==='platinum'&&need===1)return 2;
  if(b.length<n&&x.shape===maxShape(p)&&!shop.some(q=>corners(q)>=x.shape-1))return 1;
  return 0;
 }
 case 'quadrature':{
  if(!u||p.gold<o.cost+(x.z==='shop'?f102Cost(u):0))return 0;
  const next={...fresh(u,4),flip245:false},before=matching(u),after=matching(next);
  if(u.lv<3&&after>=2&&after>before&&p.tier>=f113FusionTier(p,u.lv+1)&&!p.fusionDisabled1020&&(x.z!=='shop'||space>0))return 7+after;
  if(x.z==='shop'||!b.includes(u)||before>after&&before>=1)return 0;
  const raw=army07(board,n),gain=(army07(board.map(q=>q===u?next:q),n)-raw)/Math.max(1,raw);return gain>.09?gain*12:0;
 }
 case 'contraction':{
  if(p.gold<o.cost+3||p.frozen||space<1)return 0;
  const gain=shop.reduce((v,q)=>v+Math.max(0,matching(corners(q)>1?fresh(q,corners(q)-1):q)-matching(q)),0);
  return gain>=2&&!shop.some(q=>matching(q)>=2)?gain:0;
 }
 case 'phi':{
  if(!u||x.z==='shop'||!b.includes(u))return 0;
  const raw=army07(board,n),base=f86Base(u.n,2,u.co),next={...u,lv:2,...base},gain=(army07(board.map(q=>q===u?next:q),n)-raw)/Math.max(1,raw);
  if(matching(u)>=2&&!p.fusionDisabled1020&&p.tier>=f113FusionTier(p,2))return 0;
  return gain>.1?gain*10+(p.hp<35?2:0):0;
 }
 case 'horizon':return ai07b(g)?tierValue07b(g,p,b):Number.isFinite(oldUpgrade(p))&&p.gold>=oldUpgrade(p)-2?6:0;
 case 'spectrum':{const c=x.color,stock=shop.filter(q=>q.co===c&&normal(q)),need=board.filter(q=>q.co===c&&q.lv<3).reduce((v,q)=>v+1+matching(q),0);return p.gold>=o.cost+3&&!stock.some(q=>matching(q)>0)&&need>0&&(c===target||need>=3)?Math.min(5,1+need):0;}
 case 'apex':{ // Use the ability from its actual unlock, but never reroll a valuable fusion offer.
  if(p.tier<2||p.gold<o.cost+3||p.frozen||shop.some(q=>corners(q)===Math.min(10,maxShape(p)+1)||matching(q)>=2)||p.cpuStyle06==='platinum'&&!b.some(q=>q.lv===3))return 0;
  const upgrade=oldUpgrade(p);if(b.length===n&&p.tier<(p.tierCap??6)&&g.round>=f119TierTarget(p,g)&&p.gold>=upgrade&&p.gold-o.cost<upgrade)return 0;
  // Respect both shape plans and fusion ingredients already in the shop.
  if(shop.some(q=>q.lv>=2||matching(q)>=1&&q.co!==10))return 0;
  if(b.length<n&&shop.some(q=>corners(q)>=maxShape(p)-1))return 0;
  return 2;
 }
 case 'intersection':{const picks=shop.filter(q=>x.ids.includes(q.id));if(picks.length!==2)return 0;const v=picks.reduce((v,q)=>v+Math.min(2,matching(q))+(focus(q)?1:0),0);return b.length<n?4+v:v>=2?1+v:0;}
 case 'radius':{
  if(!u||p.gold<o.cost+(x.z==='shop'?f102Cost(u):0))return 0;
  const next=fresh(u,corners(u)+2),before=matching(u),after=matching(next),gate=p.tier>=f113FusionTier(p,u.lv+1);
  if(u.lv<3&&after>=2&&after>before&&gate&&!p.fusionDisabled1020&&(x.z!=='shop'||space>0))return 7+after;
  if(u.lv<3&&before>after&&before>=1&&!p.fusionDisabled1020)return 0;
  if(x.z==='shop'||!b.includes(u))return 0;
  const raw=army07(board,n),gain=(army07(board.map(q=>q===u?next:q),n)-raw)/Math.max(1,raw);
  return gain>=.09+o.cost*.008?gain*12-.5:0;
 }
 case 'prism':case 'eclipse':{
  if(!u)return 0;const next=fresh(u,corners(u),x.color),before=matching(u),after=matching(next);
  if(after>=2&&after>before&&space>=Number(x.z==='shop')&&p.gold>=o.cost+(x.z==='shop'?3:0)&&!p.fusionDisabled1020&&p.tier>=f113FusionTier(p,u.lv+1))return 5+after;
  if(a.id==='prism'&&after===1&&before===0&&focus(next)&&p.gold>=o.cost+(x.z==='shop'?3:0)&&!p.fusionDisabled1020)return 2;
  if(a.id==='prism'&&x.z==='party'&&b.includes(u)&&b.length===n&&after>=before){const raw=army07(board,n),gain=(army07(board.map(q=>q===u?next:q),n)-raw)/Math.max(1,raw);if(gain>=.08+o.cost*.01)return Math.min(4,gain*12);}
  if(x.z==='party'&&b.includes(u)&&a.id==='eclipse'&&!b.some(q=>q.co===x.color)&&b.length===n){const raw=army07(board,n);return (army07(board.map(q=>q===u?next:q),n)-raw)/Math.max(1,raw)>.12?2:0;}
  return 0;
 }
 case 'dilation':{if(p.gold<o.cost+3)return 0;const useful=shop.filter(q=>corners(q)<10&&f102Cost(q)<=p.gold-o.cost&&(matching(fresh(q,corners(q)+1))>matching(q)||corners(q)>=7&&p.cpuStyle06!=='platinum'));return useful.length>=2&&space>=2&&p.gold>=o.cost+6?2+useful.length:0;}
 case 'section':{if(ai07b(g))return sectionValue07b(g,p,u,o,b,target);if(!u||!normal(u))return 0;const half=corners(u)/2,match=board.filter(q=>q.id!==u.id&&q.co===u.co&&corners(q)===half&&normal(q)).length;return match>=1&&p.tier>=2?5+match:half===1&&focus(u)&&p.cpuStyle06==='platinum'&&p.tier>=2?2:0;}
 case 'arc':{
  if(ai07b(g))return arcValue07b(g,p,o,b);
  if(b.length<n||p.gold<o.cost+3||space<1)return 0;const pool=arcOptions(p);if(!pool.length)return 0;
  const chance=pool.filter(d=>{const rest=board.slice(),i=rest.findIndex(q=>corners(q)===d.companions[0]);if(i<0)return false;rest.splice(i,1);return rest.some(q=>corners(q)===d.companions[1]);}).length/pool.length;
  return chance>=.25&&(!p.architect06.recipes.length||chance>=.5)&&p.hp>=20?chance*5:0;
 }
 default:return null;
 }
}
// CPU uses affordable powers opportunistically, with formation-specific combat triggers.
function cpuPower(g,side,late=false,preview=false){
 const p=g.p[side],a=byId[p.architect06?.chosen];if(!a||p.architect06.used===g.round)return false;
 const opts=choices(p,g.settings.shapes,g.round);if(!opts.length)return false;
 const b=active(p,g.settings.shapes),op=f89Opponent(g,side),enemy=op?g.p[op.i].prev:[],target=p.evoFocus06?.focus??([...p.board,...p.shop].filter(u=>normal(u)&&primary.includes(u.co)).sort((x,y)=>p.board.filter(z=>z.co===y.co&&corners(z)===1).length-p.board.filter(z=>z.co===x.co&&corners(z)===1).length)[0]?.co);
 const combat=!['arc'].includes(a.id)&&['Formation','Combat'].includes(a.family);
 if(combat!==late)return false;
 let best=null;
 for(const o of opts.slice(0,80)){const x=o.args,u=[...p.board,...p.shop].find(u=>u.id===x.id);let v=-Infinity;
  if(combat){const temp={...p,architect06:{...p.architect06,effect:{id:a.id,target:x.id??null,round:g.round}}},mm=modifiers(temp,g.settings.shapes,g.round);v=[...mm.values()].reduce((s,m)=>s+Object.values(m).reduce((x,y)=>x+y,0),0);if(a.id==='secant'&&!enemy?.some(u=>u.lv>=2))v=0;}
  else if(a.id==='horizon')v=p.gold>=oldUpgrade(p)-2?5:0;
  else if(a.id==='fractal')v=u?b.filter(y=>y.co===u.co&&y.sh===u.sh&&y.lv===1).length+(target===u.co?2:0):0;
  else if(a.id==='arc')v=b.length>=g.settings.shapes&&p.tier>=3?2:0;
  else if(a.id==='intersection')v=capacity(p)>=2?4:0;
  else if(a.id==='dilation')v=p.shop.length>=3&&p.gold>=a.cost+3?3:0;
  else if(a.id==='spectrum')v=p.gold>=o.cost+3?(x.color===target?4:p.board.filter(y=>y.co===x.color&&y.lv<3).length>=2?2:0):0;
  else if(a.id==='compass')v=x.shape===1&&p.cpuStyle06==='platinum'?3:0;
  else if(a.id==='origin')v=p.cpuStyle06==='platinum'?3:0;
  else if(a.id==='apex')v=p.tier>=3&&p.gold>=5?2:0;
  else if(a.id==='lattice')v=p.gold>=5&&x.ids.length===2?1:0;
  else if(a.id==='section'&&u){const half=corners(u)/2,matching=p.board.filter(y=>y!==u&&y.co===u.co&&corners(y)===half&&y.lv===1).length;v=normal(u)&&matching>=1?3+matching:(normal(u)&&half===1&&target===u.co&&p.cpuStyle06==='platinum'?2:0);}
  else if(a.id==='radius'&&u&&b.includes(u)){const trial=p.board.map(y=>y===u?fresh(y,corners(y)+2):y),pow=arr=>{const t=active({board:arr},g.settings.shapes);return f99ArmyPower(t,f77Combos(t,false,true)).total;};v=(pow(trial)-pow(p.board))/Math.max(1,pow(p.board))*12-.5;}
  else if(a.id==='prism'||a.id==='eclipse')v=u&&p.board.includes(u)&&b.filter(y=>y.co===x.color).length>=2?2:0;
  else if(['axis','chord','homothety'].includes(a.id)&&u){const other=p.board.find(y=>y.id===x.other),i=p.board.indexOf(u),j=p.board.indexOf(other);if(i>=0&&j>=0){const trial=p.board.slice();if(a.id==='axis'){trial[i]=fresh(u,corners(other));trial[j]=fresh(other,corners(u));}else if(a.id==='chord'){trial[i]=fresh(u,corners(u),other.co);trial[j]=fresh(other,corners(other),u.co);}else trial[i]=fresh(u,corners(other));const pow=b=>{const t=active({board:b},g.settings.shapes);return f99ArmyPower(t,f77Combos(t,false,true)).total;};v=(pow(trial)-pow(p.board))/Math.max(1,pow(p.board))*10-.4;}}
  if(ai07(g)){
   if(combat){
    const temp={...p,architect06:{...p.architect06,effect:{id:a.id,target:x.id??null,round:g.round}}},mm=modifiers(temp,g.settings.shapes,g.round);
    const weight=q=>[0,1,2.8,6][q.lv]||1,total=b.reduce((s,q)=>s+weight(q),0);
    v=b.reduce((s,q)=>s+weight(q)*Object.values(mm.get(q.id)||{}).reduce((x,y)=>x+y,0),0)/Math.max(1,total);
    if(a.id==='secant'){const totalEnemy=(enemy||[]).reduce((s,q)=>s+weight(q),0),evolved=(enemy||[]).filter(q=>q.lv>=2).reduce((s,q)=>s+weight(q),0);v*=evolved/Math.max(1,totalEnemy);}
    if(ai07b(g)&&a.id==='vector'){const unit=b.find(q=>q.id===x.id);if(unit){const stats=f117Stats(unit,unit.n),weighted=(stats.a*f112ColorAtk(unit)*p209DPS(unit));const all=b.reduce((s,q)=>s+f117Stats(q,q.n).a*f112ColorAtk(q)*p209DPS(q),0);v=.15*weighted/Math.max(1,all);if(o.cost>0&&p.hp>35&&p.gold<=1&&p.shop.some(q=>normal(q)&&fusion07(q,p.board)>=2))v=0;}}
    if(a.id==='dispersion'&&u){const trial=b.map(q=>q===u?fresh(u,corners(u),x.color):q),raw=army07(b,g.settings.shapes);v=(army07(trial,g.settings.shapes)-raw)/Math.max(1,raw);}
    if(a.id==='reflection')v=b.length?(.5*b.reduce((s,q)=>s+weight(q),0)/b.length)/Math.max(1,total):0;
    if(o.cost>0&&v<.025+o.cost*.009)v=0;
   }else {const next=utility07(g,p,a,o,b,target,enemy);if(next!==null)v=next;}
  }
  if(a.id==='parity'&&u){const odd=corners(u)%2===1,defensive=odd;if(!u.parityDefense37)v=defensive?(.12+(f113Taunt(u)?.15:0)+u.lv*.015):(.09+u.lv*.02+(f113Taunt(u)?-.05:0));else v=0;}
  if(v>0&&(!best||v>best.v))best={o,v};
 }
 // Do not starve normal recruitment for cosmetic or temporary effects.
 if(!best||(!late&&b.length<g.settings.shapes&&a.id!=='intersection'&&a.id!=='fractal'&&!(ai07b(g)&&a.id==='arc')&&p.gold-best.o.cost<3))return false;
 if(preview)return best;
 const ok=execute(g,side,{args:best.o.args});
 if(ok&&ai07(g)&&a.id==='horizon'&&p.gold>=f77Upgrade(p))f77Action(g,side,{act:'tier'});
 return ok;
}
// A combat specialist can earmark its fee before the normal planner spends it.
// Hide the earmark only during an individual synchronous generator step; the UI,
// save checkpoints and network snapshots always see the player's actual gold.
let budget=null;
const action=f77Action;
f77Action=function(g,side,m){
 const p=g.p[side];
 if(m.act==='ready'&&marked(p)&&(side>=g.humans||p.auto)&&!p.ready){
  if(budget?.p===p&&budget.held){p.gold+=budget.held;budget.held=0;}
  if(ai07b(g)){for(let k=0;k<2;k++)if(!archTactical07b(g,side,false))break;}else if(ai07(g)&&p.architect06.used!==g.round)archOrder07(g,side,false);
  if(!cpuPower(g,side,true)){const a=p.architect06.chosen;if(['fractal','section','radius','prism','eclipse','axis','chord','homothety','arc','intersection','quadrature','phi'].includes(a)){const best=cpuPower(g,side,false,true);if(best&&best.o.args.z!=='shop'&&(!ai07b(g)||a!=='arc'||active(p,g.settings.shapes).length<g.settings.shapes||arcValue07b(g,p,best.o,active(p,g.settings.shapes))>=4)){execute(g,side,{args:best.o.args});if(ai07b(g)&&a==='arc')archTactical07b(g,side,false);}}}
 }
 if(m.act==='ready'&&p&&!p.ready&&g.settings.shapeAI138!==false&&(side>=g.humans||p.auto)&&f124Level(g,side)>=1)window.FormationsAI138?.finalOrder(g,side);
 return action(g,side,m);
};
f123CPUPlan=function*(g,side){
 const p=g.p[side];let reserve=0;
 if(marked(p)&&(side>=g.humans||p.auto)){
  if(!p.architect06.chosen)chosen(g,side,p.architect06.offers[0]);
  // A top-corner specialist should not pursue a circle-only strategy. Select the
  // formation planner from the outset; do not change an established fusion plan.
  if(p.architect06.chosen==='apex'&&p.cpuStyle06==='platinum'&&!p.evoFocus06&&g.round===1&&f124Level(g,side)>=1)p.cpuStyle06='formation';
  if(p.architect06.chosen==='refraction'&&f836Refraction(p)&&!p.fusionDisabled1020){
   for(let k=0;k<3;k++){
    const rain=p.board.filter(u=>u.lv===1&&u.co===10).length;
    if(p.board.length>=p219Capacity(p))break;
    const i=p.shop.findIndex(u=>u.co===10&&u.lv===1&&p.gold>=f102Cost(u));
    if(i>=0&&rain<2&&f77Action(g,side,{act:'buyat',i,j:p.board.length})){yield;continue;}
    if(rain>=2&&p.tier>=Math.max(3,f113FusionTier(p,2))&&!p.board.some(u=>u.lv===1&&u.co!==10)){
     const j=p.shop.findIndex(u=>u.co!==10&&u.lv===1&&p.gold>=f102Cost(u));if(j>=0&&f77Action(g,side,{act:'buyat',i:j,j:p.board.length})){yield;continue;}
    }break;
   }
  }
  if(cpuPower(g,side,false))yield;
  if(ai07b(g)&&g.round>=3){if(['section','prism','eclipse','intersection','arc'].includes(p.architect06.chosen)){for(let k=0;k<3;k++){if(!fusionMove07b(g,side))break;yield;}}for(let k=0;k<2;k++){if(!archTactical07b(g,side,true))break;yield;}}else if(ai07(g)&&p.architect06.used!==g.round&&g.round>=3&&archOrder07(g,side,true))yield;
  const option=cpuPower(g,side,true,true);
  // Only reserve after the active army is full and the ability has useful targets.
  // Keep at least 3g for a purchase or a combination of cheaper ordinary actions.
  if(g.round>=4&&active(p,g.settings.shapes).length===g.settings.shapes&&option&&p.gold>=option.o.cost+3&&option.v>=(ai07b(g)?.055:ai07(g)?.04:.15))reserve=option.o.cost;
 }
 const iter=oldPlan(g,side);
 for(;;){
  const prev=budget,held=Math.min(p.gold,reserve);budget={p,held};p.gold-=held;
  let result;try{result=iter.next();}finally{p.gold+=budget.held;budget=prev;}
  if(result.done)return;
  if(p.architect06?.used===g.round||p.ready)reserve=0;
  yield result.value;
 }
};
// UI
const style=document.createElement('style');style.textContent='#architect06-dialog{width:min(660px,94vw);max-height:90dvh;overflow:auto;background:#101e1a;color:#ecf4ed;border:1px solid #7aa690;border-radius:13px;padding:14px;box-sizing:border-box}#architect06-dialog::backdrop{background:#000b}#architect06-dialog h2{margin:0 0 8px;font-size:clamp(19px,5vw,27px)}#architect06-dialog p{font-size:14px;line-height:1.4}#architect06-dialog button{min-height:40px;color:#ecf4ed;background:#233e35;border:1px solid #729b87;border-radius:8px;padding:8px;font:inherit}#architect06-dialog button:disabled{opacity:.45}#architect06-dialog .a06-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#architect06-dialog .a06-card{text-align:left;display:grid;gap:5px;justify-items:center}#architect06-dialog .a06-card svg{width:60px;height:60px}#architect06-dialog .a06-card small{font-size:12px;line-height:1.3}#architect06-dialog .a06-opts{display:grid;gap:5px;max-height:50dvh;overflow:auto}#architect06-dialog .a06-opts button{text-align:left;font-size:14px}#architect06-dialog .a06-rec{padding:8px;border:1px solid #537263;border-radius:8px;margin:8px 0}#architect06-dialog .a06-recipe-art{display:flex;gap:8px;align-items:center;justify-content:center}#architect06-dialog .a06-recipe-art span{display:grid;justify-items:center;font-size:12px}#architect06-dialog .a06-recipe-art svg{width:48px;height:48px}.a06-power{display:flex;align-items:center;gap:6px;font-size:12px;flex-wrap:wrap}.a06-power svg{width:31px;height:31px}.a06-power button{min-height:32px}.a06-relevant{outline:2px dashed #c5a3f0!important;outline-offset:-2px}@media(orientation:landscape) and (max-height:450px){#architect06-dialog .a06-grid{grid-template-columns:repeat(4,minmax(0,1fr))}#architect06-dialog .a06-card svg{width:42px;height:42px}#architect06-dialog .a06-card small{font-size:11px}}';style.textContent += '.f86 button.a07-avatar{all:unset;display:inline-block;position:relative;vertical-align:baseline;font:inherit;line-height:inherit;cursor:pointer;box-sizing:border-box}.f86 button.a07-avatar:focus-visible{outline:2px solid #ffe4a0;outline-offset:2px;border-radius:4px}.a07-avatar-spacer{visibility:hidden}.a07-avatar-art{position:absolute;inset:50% auto auto 50%;transform:translate(-50%,-50%);width:min(100%,24px);height:24px;display:grid;place-items:center;pointer-events:none}.a07-avatar-art svg{display:block;width:100%;height:auto;max-height:24px;border-radius:4px}.a07-avatar-ready .a07-avatar-art svg{box-shadow:0 0 0 1px #9fd5a5}.a07-avatar-question{font:inherit;color:#f8d48b}.a07-detail-portrait{display:flex;gap:12px;align-items:center}.a07-detail-portrait svg{width:64px;height:64px;flex:none}.a07-detail-portrait p{margin:4px 0}';style.textContent += '#architect06-dialog .a07-complexity{display:block;color:#d3e9dc;font-size:11px;white-space:normal}#architect06-dialog .a07-complexity span{letter-spacing:.08em;color:#a9d6bd}';style.textContent += '#architect06-dialog .a836-advice{border:1px solid #729b8755;border-radius:9px;padding:9px;margin:9px 0;background:#233e3533}#architect06-dialog .a836-advice p{margin:4px 0;font-size:13px}#architect06-dialog .a836-role{color:#e8d39e;font-weight:700;text-align:center}#architect06-dialog .a836-actions{display:flex;gap:8px;flex-wrap:wrap}#architect06-dialog .a836-actions button{flex:1}#architect06-dialog .a836-confirm{background:#e8cd8d;color:#18251c;font-weight:bold}';document.head.append(style);
let modal=null,shownDraft='';
function dialog(title,body){if(modal){modal.close();modal.remove();modal=null;}const d=document.createElement('dialog');modal=d;d.id='architect06-dialog';d.setAttribute('aria-label',title);d.innerHTML='<div style="display:flex;align-items:center;gap:10px"><h2 style="flex:1">'+esc(title)+'</h2><button data-close aria-label="Close">✕</button></div>'+body;document.body.append(d);d.querySelector('[data-close]').onclick=()=>d.close();d.addEventListener('close',()=>{d.remove();if(modal===d)modal=null;},{once:true});d.addEventListener('keydown',e=>e.stopPropagation());d.showModal();return d;}
function draftPreview(v,id,dev=false){const a=byId[id];if(!a)return;const d=dialog('Meet '+a.name,'<div class="a07-detail-portrait">'+portrait(a)+'<div><b>'+esc(a.family)+' · '+(passive(a)?'Passive':a.cost===0?'Free':a.cost+'g')+' · T'+a.tier+'</b>'+complexityMarkup07(a)+'<p>'+esc(abilityDesc205(a,v))+'</p></div></div>'+styleMarkup(a,v)+'<div class="a836-actions"><button data-back>Back to choices</button><button data-confirm class="a836-confirm">Choose '+esc(a.name)+'</button></div>');d.querySelector('[data-back]').onclick=()=>dev?devUI(v):chooseUI(v);d.querySelector('[data-confirm]').onclick=()=>{d.close();f86Send({act:dev?'architectdevchoose':'architectchoose',id});};}
function draftCard(a,dev=false){return '<button class="a06-card" '+(dev?'data-dev-choice':'data-choice')+'="'+a.id+'">'+portrait(a)+'<b>'+esc(a.name)+'</b><small class="a836-role">'+esc(profile(a)[0])+'</small><small>'+esc(a.family)+' · '+(passive(a)?'Passive':a.cost===0?'Free':a.cost+'g')+' · T'+a.tier+'</small>'+complexityMarkup07(a)+(dev&&!multiplayerIds.has(a.id)?'<small>Developer only</small>':'')+'</button>';}
function chooseUI(v){const st=v.me.architect06;if(!st||st.chosen)return;shownDraft=v.id;if(f77?.mode==='cpu'&&devAllowed(f77.g,0))return devUI(v);const d=dialog('Choose your Architect','<p>'+(st.offers.length===2?'Two different random families.':'One choice from each family: Recruitment, Crafting, Formation and Combat.')+' Tap to preview their power and game plan before choosing.</p><div class="a06-grid">'+st.offers.map(id=>draftCard(byId[id])).join('')+'</div>');d.querySelectorAll('[data-choice]').forEach(x=>x.onclick=()=>draftPreview(v,x.dataset.choice));}
function devUI(v){if(f77?.mode!=='cpu'||!devAllowed(f77.g,0)||v.me.architect06?.chosen)return;const d=dialog('Choose your Architect','<p>Developer mode · All '+roster.length+' Architects. Tap to preview; Arena rules still apply.</p>'+families.map(f=>'<h3>'+f+'</h3><div class="a06-grid">'+roster.filter(a=>a.family===f).map(a=>draftCard(a,true)).join('')+'</div>').join(''));d.querySelectorAll('[data-dev-choice]').forEach(b=>b.onclick=()=>draftPreview(v,b.dataset.devChoice,true));}

function powerUI(v){
 const p=v.me,a=byId[p.architect06?.chosen];if(!a)return;
 const recruit=v.phase==='recruit',opts=recruit?choices(p,v.settings.shapes,v.round):[];
 const state=a.id==='refraction'?(p.tier<2?'Rainbow odds unlock at Tier 2':!f1035Allowed(p,10)?'Rainbow disabled in this Arena':Math.round(f836RainbowRate(p)*100)+'% Rainbow chance per fresh recruit · '+(p.tier<3?'Prismatic fusion unlocks at Tier 3':'Prismatic fusion unlocked')):passive(a)?(p.tier<a.tier?'Unlocks at Tier '+a.tier:modifiers(p,v.settings.shapes,v.round).size?'Passive active':'Passive · formation not matched'):p.tier<a.tier?'Unlocks at Tier '+a.tier:a.id==='phi'&&p.architect06.phiUsed?'Power used for this match':p.architect06.used===v.round?(a.id==='dispersion'&&p.architect06.effect?.round===v.round?'Next battle: '+(p.board.find(u=>u.id===p.architect06.effect.target)?label(p.board.find(u=>u.id===p.architect06.effect.target))+' → '+F77_CO[p.architect06.effect.color]:'selected recruit no longer owned'):a.id==='reflection'?'Resurrection armed for the next battle':'Power used this round'):!recruit?'Available during recruitment':opts.length?(a.id==='arc'?'Discover one random anchor:':'Choose how to use your power:'):'Unavailable: check gold, capacity or round usage.';
 const d=dialog(a.name,'<div class="a07-detail-portrait">'+portrait(a)+'<div><b>'+esc(a.family)+' · '+(passive(a)?'Passive · Free':a.cost===0?'Free':a.cost+'g')+' · T'+a.tier+'</b>'+complexityMarkup07(a)+'<p>'+esc(abilityDesc205(a,v))+'</p></div></div>'+styleMarkup(a,v)+'<p>'+esc(state)+'</p><div class="a06-opts">'+(a.id==='intersection'?[]:opts).map((o,i)=>'<button data-use="'+i+'"'+(a.id==='parity'&&!legacyParity(v)?' title="'+esc((()=>{const u=p.board.find(x=>x.id===o.args.id);return u?f199Alt(u)?p245Desc({...u,alt199:false}):f205AltDetail({...u,alt199:true}):'';})())+'"':'')+'>'+esc(o.name)+' · '+(o.cost===0?'Free':o.cost+'g')+'</button>').join('')+'</div>'+(a.id==='arc'?arcDiscoveryMarkup(p):''));
 d.querySelectorAll('[data-use]').forEach(x=>x.onclick=()=>{const o=opts[+x.dataset.use];d.close();f86Send({act:'architectpower',args:o.args});});
 d.querySelector('[data-blueprint]')?.addEventListener('click',()=>blueprint(v));
}
function recipeStatus(p,n,d){const b=active(p,n),matches=x=>x.co===d[2]&&corners(x)===d[3]&&p245Flip(x)===!!d[7],progress=arr=>{const a=arr.find(matches);const remaining=arr.filter(x=>x!==a);const one=remaining.find(x=>corners(x)===d[4]);const two=remaining.find(x=>x!==one&&corners(x)===d[5]);return [+!!a,+!!one,+!!two];};return {deployed:progress(b),owned:progress(p.board)};}
function arcDiscoveryMarkup(p){const visible=arcBlueprints(p),hidden=(p.architect06.recipes||[]).length-visible.length,last=f87ArcCatalogue(!!p.arcRecipeLegacy).find(d=>d[0]===p.architect06.lastRecipe);
 return (last?'<p>Last discovery: '+esc(F77_CO[last[2]]+' '+P245_NAMES[last[3]][+!!last[7]])+(arcHidden(last)?' · Hidden Arcane. Follow the violet shop clues.':' · '+esc(last[1]))+'</p>':'')+(hidden?'<p>'+hidden+' Hidden recipe'+(hidden===1?'':'s')+' · Follow the violet shop clues while you own a matching anchor. No blueprint revealed.</p>':'')+(visible.length?'<button data-blueprint>Blueprints ('+visible.length+')</button>':'');}
function blueprint(v){const p=v.me,rs=arcBlueprints(p),d=dialog('Arcane blueprints',rs.length?rs.map(r=>{const q=recipeStatus(p,v.settings.shapes,r),u=f171Unit(r[3],r[2],1,1);u.flip245=!!r[7];return '<div class="a06-rec"><b>'+esc(r[1])+'</b><p>'+q.deployed.reduce((a,b)=>a+b,0)+'/3 deployed · '+q.owned.reduce((a,b)=>a+b,0)+'/3 owned</p><div class="a06-recipe-art"><span>'+f77Shape(u)+esc(label(u))+'</span>'+[r[4],r[5]].map(c=>'<span>'+f1543RecipeShape(f171Unit(c,0,1,1),false)+esc(P245_NAMES[c][0])+' · any color</span>').join('')+'</div><p>'+esc(p271Detail(r[0],r[6]))+'</p></div>';}).join(''):'<p>Visible discoveries appear here. Hidden Arcane recipes offer shop clues instead.</p>');return d;}
function decorateMenu(){const settingsPage=document.querySelector('.r315-menu [aria-label="Settings"] .r315-controls');if(settingsPage&&!settingsPage.querySelector('[data-architect-dev]')){const label=document.createElement('label');label.className='a105-auto-setting';label.innerHTML='<input type="checkbox" data-architect-dev aria-label="Developer Architects"> <span>Developer Architects<small>Off: sixteen released Architects. On: choose any Architect directly in Arena setup. Applies to new solo Arenas only.</small></span>';const check=label.querySelector('input');check.checked=devPref();check.onchange=()=>{try{localStorage.setItem(devKey,check.checked?'1':'0')}catch(_){}};settingsPage.append(label);}const select=document.querySelector('#f183shapes');if(select){const was=select.value||String(f77Settings.shapes??3);select.querySelector('option[value="7"]')?.remove();select.value=String(playableSize07(was));f77Settings.shapes=+select.value;const info=Array.from(document.querySelectorAll('.r315-menu small,.f86setup small')).find(x=>x.textContent.includes('7s 150'));if(info)info.textContent=info.textContent.replace(/\s*\/\s*7s 150/,'');}const root=document.querySelector('.r315-menu [aria-label="Arena"] .r315-controls');if(!root||root.querySelector('[data-a06-toggle]'))return;const l=document.createElement('label');l.innerHTML='<span>Architects</span> <input type="checkbox" data-a06-toggle '+(enabled?'checked':'')+'>';l.querySelector('input').onchange=e=>pref(e.target.checked);(root.querySelector('.a105-settings-body')||root).append(l);}
function decorateArena(){
 if(!f77)return;let v;try{v=f86View()}catch(_){return;}
 const p=v?.me,st=p?.architect06;if(!st||!v||v.phase==='over')return;
 const bar=document.querySelector('.f86 .f89head .f86top')||document.querySelector('.f86 > .f86top')||document.querySelector('.f86 .f86top');
 if(!bar)return;
 const a=byId[st.chosen],tools=document.querySelector('.f91board>.f91modes');
 if(tools&&v.phase==='recruit'){
  const opts=choices(p,v.settings.shapes,v.round),ready=!!(a&&!passive(a)&&!p.auto&&opts.length),d=f91State();
  if(['intersection','dispersion'].includes(d.toolMode)&&(!ready||a?.id!==d.toolMode)){d.toolMode='';d.toolPicks=[];}
  let btn=tools.querySelector('.a106-architect');if(!btn){btn=document.createElement('button');btn.type='button';btn.className='a106-architect';tools.append(btn);}
  const selecting=d.toolMode===a?.id&&['intersection','dispersion'].includes(d.toolMode);btn.innerHTML=(a?portrait(a):'<span>?</span>')+'<span>'+esc(a?.name||'Architect')+'</span>';
  btn.classList.toggle('a106-ready',ready&&!selecting);btn.setAttribute('aria-pressed',String(selecting));btn.title=a?abilityDesc205(a,v)+' · '+(passive(a)?'Passive':a.cost===0?'Free':a.cost+'g')+' · Tier '+a.tier:'Choose Architect';btn.setAttribute('aria-label',a?(a.name+(ready?' power ready':' ability')):'Choose Architect');
  btn.onclick=()=>{const live=f86View();if(!live?.me?.architect06)return;if(!live.me.architect06.chosen)return chooseUI(live);if(a.id==='intersection'&&ready){d.toolMode=selecting?'':'intersection';d.toolPicks=[];d.p289Selected=null;d.p305Selected=null;f77Render();if(!selecting)f86Note('Intersection · Select two normal shop recruits · 5g total');return;}if(a.id==='dispersion'&&ready){d.toolMode=selecting?'':'dispersion';d.toolPicks=[];d.p289Selected=null;d.p305Selected=null;f77Render();if(!selecting)f86Note('Dispersion · Choose a deployed recruit · 1g');return;}powerUI(live);};
  if(selecting&&a.id==='dispersion')paintDispersion(v,opts,d);
  if(selecting&&a.id==='intersection'){const ids=new Set(opts.flatMap(o=>o.args.ids||[]));const picked=d.toolPicks?.[0]?.id;if(picked&&!ids.has(picked))d.toolPicks=[];tools.closest('.f91board').classList.add('a106-intersection-mode');document.querySelectorAll('.f91board [data-zone="shop"]').forEach(el=>{const u=p.shop[+el.dataset.i];el.classList.toggle('a106-selectable',!!u&&ids.has(u.id));el.classList.toggle('a106-picked',!!u&&d.toolPicks.some(x=>x.id===u.id));});}
 }
 if(a&&v.phase==='recruit'&&v.settings.journey&&!p.architect06.tutorialSeen&&p.architect06.offers.length===1&&shownDraft!==v.id&&!modal&&!document.querySelector('#f06-legend')){shownDraft=v.id;powerUI(v);}
 if(!a){if(v.phase==='recruit'&&shownDraft!==v.id&&!modal&&!document.querySelector('#f06-legend'))chooseUI(v);return;}
 if(v.phase!=='recruit')return;
 if(a.id==='arc')paintArcClues(v);
}
function paintDispersion(v,opts,d){
 const p=v.me,ids=new Set(opts.map(o=>o.args.id)),target=d.toolPicks?.[0]?.id,root=document.querySelector('.f86');if(!root)return;
 let anchor=null;root.querySelectorAll('[data-zone="party"]').forEach(el=>{const u=p.board[+el.dataset.i];el.classList.toggle('a106-selectable',!!u&&ids.has(u.id));el.classList.toggle('a106-picked',!!u&&u.id===target);if(u&&u.id===target)anchor=el;});
 root.querySelector('.a188-dispersion-palette')?.remove();if(!anchor||!ids.has(target)){d.toolPicks=[];return;}
 const pal=document.createElement('div');pal.className='a188-dispersion-palette';pal.setAttribute('role','group');pal.setAttribute('aria-label','Choose next battle support color');
 for(const opt of opts.filter(o=>o.args.id===target)){const b=document.createElement('button'),color=F77_CO[opt.args.color];b.type='button';b.dataset.color=String(opt.args.color);b.innerHTML='<span class="a188-swatch a188-'+color.toLowerCase()+'"></span><span>'+esc(color)+'</span>';b.setAttribute('aria-label',color+' · '+opt.cost+'g');b.onclick=e=>{e.stopPropagation();const live=f86View(),picks=choices(live.me,live.settings.shapes,live.round),pick=picks.find(o=>o.args.id===target&&o.args.color===opt.args.color);if(!pick){d.toolPicks=[];f77Render();return f86Note('Recruit or color no longer available.');}d.toolMode='';d.toolPicks=[];if(!f86Send({act:'architectpower',args:pick.args}))f77Render();};pal.append(b);}
 const cancel=document.createElement('button');cancel.type='button';cancel.textContent='×';cancel.setAttribute('aria-label','Cancel Dispersion color');cancel.onclick=e=>{e.stopPropagation();d.toolMode='';d.toolPicks=[];f77Render();};pal.append(cancel);
 for(const ev of ['pointerdown','pointerup','touchstart','touchend'])pal.addEventListener(ev,e=>e.stopPropagation());
 root.append(pal);const r=anchor.getBoundingClientRect(),w=pal.offsetWidth,h=pal.offsetHeight;pal.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px';pal.style.top=(r.top>=h+8?r.top-h-5:Math.min(innerHeight-h-6,r.bottom+5))+'px';
}
style.textContent+='.a188-dispersion-palette{position:fixed;z-index:10080;display:flex;gap:4px;align-items:center;border:1px solid #8b9fb2;border-radius:10px;padding:5px;background:#18202a;box-shadow:0 6px 20px #000b}.a188-dispersion-palette button{display:grid!important;justify-items:center;gap:3px;min-width:44px;min-height:42px;padding:4px 6px!important;font-size:10px!important;color:#f1f4fa;background:#26323e;border:1px solid #526578;border-radius:6px}.a188-dispersion-palette button:last-child{min-width:32px}.a188-swatch{width:14px;height:14px;border-radius:50%;border:1px solid #adbed1}.a188-white{background:#f8f8ef}.a188-black{background:#17191b}.a188-brown{background:#92613e}';
// The focus is a local UI preference, not a multiplayer gameplay command.
function paintArcClues(v,selected=null){
 const p=v?.me,st=p?.architect06;if(v?.phase!=='recruit'||st?.chosen!=='arc'||!f77)return;
 const mark=st.used+':'+(st.lastRecipe||'');
 if(f77.arcClueDraw!==mark){f77.arcClueDraw=mark;f77.arcClueFocus=st.lastRecipe;}
 if(selected){const matches=arcOwnedRecipes(p).filter(d=>arcMatches(selected,d));if(matches.length)f77.arcClueFocus=(matches.find(d=>d[0]===st.lastRecipe)||matches.at(-1))[0];}
 const focus=arcFocusedRecipe(p,f77.arcClueFocus);f77.arcClueFocus=focus?.[0]||null;
 document.querySelectorAll('.f86 [data-zone="party"]').forEach(el=>{const u=p.board[+el.dataset.i];el.classList.toggle('a06-focus-anchor',!!focus&&arcMatches(u,focus));});
 document.querySelectorAll('.f86 [data-zone="shop"]').forEach(el=>{const u=p.shop[+el.dataset.i];if(!u)return;const clue=arcShopClue(p,u,f77.arcClueFocus);el.classList.toggle('a06-relevant',!!clue);const suffix=' · '+(el.dataset.arcClue||'');if(el.dataset.arcClue&&el.title.endsWith(suffix))el.title=el.title.slice(0,-suffix.length);if(clue){el.title=(el.title||'')+' · '+clue;el.dataset.arcClue=clue;}else delete el.dataset.arcClue;});
}
style.textContent+='.f86 [data-zone="party"].a06-focus-anchor{outline:2px solid #c5a3f0!important;outline-offset:-2px}';
function focusArcParty(z,i){if(z!=='party'||!f77)return;const v=f86View();if(v?.me?.architect06?.chosen==='arc'&&v.phase==='recruit'&&!v.me.ready&&!v.me.auto)paintArcClues(v,v.me.board[i]);}
const arcInspect=f86Inspect;f86Inspect=function(z,i){focusArcParty(z,i);return arcInspect.apply(this,arguments);};
f77Title=function(){const r=oldTitle();decorateMenu();return r;};
const a106Tap=f91Tap,a106Drop=f86Drop;
f91Tap=function(z,i){const d=f91State();focusArcParty(z,i);if(d.toolMode==='dispersion'){const v=f86View(),p=v.me,u=z==='party'?p.board[i]:null,opts=choices(p,v.settings.shapes,v.round);if(!u||!opts.some(o=>o.args.id===u.id))return f86Note('Choose a deployed recruit, or tap Dispersion to cancel.');d.toolPicks=[{z:'party',id:u.id}];f77Render();return;}if(d.toolMode!=='intersection')return a106Tap(z,i);const v=f86View(),p=v.me;if(z!=='shop')return f86Note('Choose two normal shop recruits, or tap Intersection to cancel.');const u=p.shop[i],opts=choices(p,v.settings.shapes,v.round);if(p.architect06?.chosen!=='intersection'||p.auto||!u||!opts.some(o=>o.args.ids?.includes(u.id)))return f86Note('Choose an eligible normal shop recruit.');const first=d.toolPicks?.[0]?.id;if(first===u.id){d.toolPicks=[];f77Render();return;}if(first==null){d.toolPicks=[{z:'shop',id:u.id}];f77Render();f86Note('Choose one more normal shop recruit.');return;}const opt=opts.find(o=>o.args.ids?.includes(first)&&o.args.ids?.includes(u.id));if(!opt)return f86Note('Pair no longer available; choose again.');d.toolMode='';d.toolPicks=[];if(!f86Send({act:'architectpower',args:opt.args}))f77Render();};
f86Drop=function(src,target){if(f91State().toolMode==='dispersion')return f86Note('Tap a deployed recruit for Dispersion, or cancel the mode.');if(f91State().toolMode==='intersection')return f86Note('Tap two shop recruits for Intersection, or cancel the mode.');return a106Drop(src,target);};
f77Render=function(){const r=oldRender();decorateArena();return r;};
window.addEventListener('formations-legend-closed',decorateArena);decorateMenu();
const labRender07=f171LabRender;
f171LabRender=function(){
 f172Save();
 for(let i=0;i<f172Teams.length;i++)if(f172Teams[i].length>5){f172Teams[i]=f172Teams[i].slice(0,5);f172Invalidate();}
 f171LabBoard=f172Teams[f172Side];
 const r=labRender07();
 document.querySelectorAll('#fg171 [data-p192^="size,"],#fg171 [data-fg175-size]').forEach(btn=>{const size=Number((btn.dataset.p192||btn.dataset.fg175Size).split(',').at(-1));if(![3,5].includes(size))btn.remove();});
 return r;
};
const labAction07=p192Action;
p192Action=function(act){const [kind,side,n]=act.split(',');if(kind==='size'&&![3,5].includes(+n))return;return labAction07(act);};
window.FormationsArchitects={profile,developerEnabled:devPref,journeySatisfied,complexity07,complexityLabel07,playableSize07,roster,activeRoster,multiplayerRoster,choices,execute,chosen,modifiers,portrait,recipeStatus,affinity07,utility07,archOrder07,cpuPower07:cpuPower,passiveIds,tessellationRate,gradientRates,gradientShares,tierValue07b,arcValue07b,arcNeeds07b,arcOptions,arcBlueprints,arcOwnedRecipes,arcFocusedRecipe,arcShopClue,arcDiscoveryMarkup,sectionValue07b,affinity07b,archTactical07b,fusionMove07b};
})();
