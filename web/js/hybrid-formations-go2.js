// Experimental GO 2: common starting-stat budget for ordered three- and five-recruit armies.
// Keep color/Arcane effects, incomplete formations and Speed intact where possible.
const HF_GO2=Object.freeze({cohesionRate:.03,patternRate:.05,patternFloor:1.5});
const hfGo2OrderedNames=['Same shape','Alternating shapes','Ascending corner ladder','Descending corner ladder','Pyramid'];
function hfGo2Applies(b){return !P238_SPEED&&[3,5].includes(b?.length)&&!b.some(u=>u.speedMode)&&(b.length===3?!!p195Type(b):hfFullEligible(b,5)&&(!!p195Type(b)||f148Shape(b.map(p241Corner))==='peak'));}
function hfGo2Budget(b,c){
 if(!hfGo2Applies(b))return c;
 const pattern=c.groups.find(g=>g.ix.length===b.length&&hfGo2OrderedNames.includes(g.name));
 const cohesion=c.groups.find(g=>g.name==='Full formation cohesion');
 if(!pattern||!cohesion)return c;
 const raw=b.map(u=>f117Stats(u.f144Rainbow?{...u,co:10,n:1}:{...u,n:1},1));
 const avg=k=>raw.reduce((s,u)=>s+u[k],0)/b.length;
 const a=avg('a'),h=avg('h'),total=Math.max((a+h)*HF_GO2.patternRate,HF_GO2.patternFloor*b.reduce((sum,u)=>sum+([0,1,1.55,2.4][u.lv]||1),0)/b.length);
 const round=x=>Math.round(x*1000)/1000;
 const update=(g,v)=>{for(const k of ['a','h','armor']){const old=g.bonus[k]||0;g.bonus[k]=round(v[k]||0);for(const i of g.ix)c.buffs[i][k]+=g.bonus[k]-old;}};
 const premium=b.length===5?1.2:1;
 const ratios={ 'Same shape':[.25,.50,.25], 'Alternating shapes':[.40,.40,.20], 'Ascending corner ladder':[.80,.20,0], 'Descending corner ladder':[0,2/3,1/3], 'Pyramid':[.40,.40,.20] }[pattern.name];
 update(pattern,{a:total*ratios[0]*premium,h:total*ratios[1]*premium,armor:total*ratios[2]*premium});
 update(cohesion,{a:a*HF_GO2.cohesionRate*premium,h:h*HF_GO2.cohesionRate*premium,armor:0});
 cohesion.scale=HF_GO2.cohesionRate*premium;
 // Remove redundant diversity reward only from complete ordered ladders.
 const redundant=c.groups.filter(g=>g.name==='All different shapes'||b.length===5&&g!==pattern&&hfGo2OrderedNames.includes(g.name));
 for(const g of redundant){update(g,{a:0,h:0,armor:0});c.groups=c.groups.filter(x=>x!==g);c.names=c.names.filter(n=>n!==f95Label(g)+' ('+g.ix.map(k=>k+1).join('–')+')');}
 return c;
}
const hfGo2RawBefore=f99RawCombos;
f99RawCombos=function(b,preview=false){return hfGo2Budget(b,hfGo2RawBefore(b,preview));};
const hfGo2GuideBefore=f171Shapes;
f171Shapes=function(){return hfGo2GuideBefore()+f171Card('Experimental hybrid · GO 2','<p>Ordered 3s and complete unflipped 5s share a starting-stat budget: 3% of average intrinsic ATK and HP for cohesion, plus a shape-specific pool equal to 5% of their sum (minimum 1.5 stat points at Normal, 2.325 at Gold, 3.6 at Platinum, averaged for mixed evolutions), distributed between ATK, HP and armor. Ladders do not also receive all-different-shape stats. Complete standard five-piece geometry patterns receive 20% more of this formation-only budget. Existing tactical perks, color effects and formation matchup cycle remain for this transition. Partial, flipped 5s, legacy 7s and Speed retain legacy rules. Full pyramids do not stack side-ladder shape rewards.</p>');};
