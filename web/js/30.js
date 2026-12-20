
// Phase 7: Pure 3s shape pattern calibration. Longer armies and Speed unchanged.
const R353_TUNE={same:[.96,.92,.86],wide:[.84,.90,.80],alt:1.10,diverse:.45,highAlt:.88,down:.75};
const r353RawBefore=f99RawCombos;
f99RawCombos=function(b,preview=false){const c=r353RawBefore(b,preview);if(P238_SPEED||b.length!==3||b.some(u=>u.speedMode))return c;
 const corners=b.map(p241Corner),lv=Math.min(...b.map(u=>u.lv)),step=Math.abs(corners[1]-corners[0]),same=c.groups.find(g=>g.name==='Same shape'),ladder=c.groups.find(g=>g.name.includes('corner ladder')),alt=c.groups.find(g=>g.name==='Alternating shapes'),cohesion=c.groups.find(g=>g.name==='Full formation cohesion'),diverse=c.groups.find(g=>g.name==='All different shapes');
 const adjust=(g,f)=>{if(!g)return;for(const k of ['a','h','armor']){const old=g.bonus[k]||0;g.bonus[k]=old*f;for(const i of g.ix)c.buffs[i][k]+=g.bonus[k]-old;}};
 if(same&&corners[0]>=8){const f=1-(1-R353_TUNE.same[lv-1])*(corners[0]-7)/3;adjust(same,f);adjust(cohesion,f);}
 if(ladder&&step===4){const f=R353_TUNE.wide[lv-1];adjust(ladder,f);adjust(cohesion,f);if(ladder.r332Tactic)ladder.r332Tactic*=f;}
 if(alt){const f=Math.max(...corners)>=9&&corners.reduce((a,b)=>a+b,0)/3>=8?R353_TUNE.highAlt:R353_TUNE.alt;adjust(alt,f);if(alt.bonus.rate)alt.bonus.rate*=1+(f-1)*.5;}
 if(diverse&&!ladder){const x=R353_TUNE.diverse*[0,1,1.55,2.4][lv];for(const k of ['a','h','armor']){const v=x*(k==='h'?2:1);diverse.bonus[k]=(diverse.bonus[k]||0)+v;for(const i of diverse.ix)c.buffs[i][k]+=v;}}
 return c;
};

// Temper the additional matchup-specific bonus for descending consecutive ladders.
const r353FactorsBefore=r349Factors;
r349Factors=function(u,v){const k=r353FactorsBefore(u,v),a=u.f148Team,b=v.f148Team;if(P238_SPEED||u.speedMode||v.speedMode||a?.length!==3||b?.length!==3)return k;const down=t=>p241Corner(t[0])>p241Corner(t[1]);if(k.ladder>1&&down(a))return {...k,ladder:1+(k.ladder-1)*R353_TUNE.down};if(k.ladder<1&&down(b))return {...k,ladder:1/(1+(1/k.ladder-1)*R353_TUNE.down)};return k;};
// Describe actual coefficients in the existing Formation Book.
const r353GuideBefore=f171Shapes;
f171Shapes=function(){return r353GuideBefore()+f171Card('Pure 3s · experimental formation calibration','<p>For three-recruit armies, the experimental hybrid budget supersedes the older shape-stat calibration. The unordered diversity dividend and legacy matchup adjustments remain; complete unflipped trios now use hybrid tactical rules.</p>');};

