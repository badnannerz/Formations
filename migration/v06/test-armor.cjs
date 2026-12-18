const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:8765/#formations',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsArchitects);
const out=await page.evaluate(()=>{
 const checks=[],check=(name,v)=>{if(!v)throw Error(name);checks.push(name);},eq=(a,b)=>Math.abs(a-b)<1e-8,unit=(s,c,l=1,flip=false)=>({...f171Unit(s,c,1,l),flip245:flip});
 for(const l of [1,2,3])for(let s=1;s<=10;s++)for(const flip of [false,true])for(const c of [0,1,3,6,7,8,9,11,12,20,21]){
  const u=unit(s,c,l,flip),v=unit(4,0,l),armor=p242Resistance(u),pen=p242Pen(u),r=p242Mitigation(u,v);
  check('unified formula '+[s,c,l,flip],eq(r.mult,100/(100+p242Resistance(v)*(1-pen)))&&armor>=0&&pen>=0&&pen<=1&&Number.isFinite(r.mult));
  check('one armor rating '+[s,c,l,flip],eq(p242Resistance(u,'physical'),p242Resistance(u,'magic'))&&eq(p242Pen(u,'physical'),p242Pen(u,'magic')));
 }
 const red=unit(1,0),triangle=unit(3,0),square=unit(4,0),moon=unit(2,0);
 check('former magic shape now penetrates armor',p242Pen(triangle)>0&&eq(p242Pen(red),p242Pen(triangle)));
 check('former magic defense now armor',p242Resistance(moon)>0&&eq(p242Resistance(moon),p242Resistance(square)));
 check('White and Black retain armor/pen',p242Resistance(unit(3,6))>0&&eq(p242Resistance(unit(3,6)),p242Resistance(unit(3,7)))&&eq(p242Pen(unit(3,6)),p242Pen(unit(3,7))));
 check('Astral retains full color bonus without double count',eq(p242Pen(unit(3,12)),p242Pen(unit(3,6))));
 check('Pentagon and multihit penetration stack',p242Pen(unit(5,3))>p242Pen(unit(1,3))&&p242Pen(unit(5,3))<=.5);
 check('Olive retaliation penetration',p323CounterMitigation(unit(5,20),square).pen>=p242Pen(unit(5,20)));
 const profile=p244Profile([red,moon,square]);check('CPU profile armor and pen only',Object.keys(profile).sort().join(',')==='armor,pen'&&Number.isFinite(p244Counter([triangle],profile,100)));
 const g=f89New({shapes:3,hp:100,arena:4,difficulty:1,architects06:true},1,404),p=g.p[0];p.architect06.chosen='tangent';p.tier=2;p.gold=10;p.board=[unit(3,0),unit(4,1),unit(5,3)];const opts=FormationsArchitects.choices(p,3,g.round);check('Tangent still usable',opts.length===3&&f77Action(g,0,{act:'architectpower',args:opts[0].args}));
 check('Blue tier-specific tuning',eq(F110_ROLE[1].hit[1],1)&&eq(F110_ROLE[2].hit[1],1.265)&&eq(F110_ROLE[3].hit[1],1.96));
 check('Yellow tier-specific tuning',eq(F110_ROLE[1].hit[3],.8625)&&eq(F110_ROLE[2].hit[3],.8625)&&eq(F110_ROLE[3].hit[3],.75));
 check('Orange tuning',eq(F110_ROLE[1].hit[5],.77)&&eq(F110_ROLE[3].hit[5],.77));
 check('Purple tuning',eq(p196PurpleScale(unit(5,4,2),3),.748*.94));
 const tri=unit(3,0,2),ally=unit(4,0,2);check('Triangle aura tuning',eq(p241Damage(ally,[tri,ally]),.20));
 const rows=[];
 for(const n of [3,5,7]){
  const a=Array.from({length:n},(_,i)=>unit((i*2+2)%10+1,[0,6,3,7,1,8,12][i],2)),b=Array.from({length:n},(_,i)=>unit((i*3+3)%10+1,[4,2,5,21,9,11,20][i],2));
  const r=f172Fight(a,b,101),frames=r.frames;
  check('Lab '+n+' fight completed',frames.length>1&&[-1,0,1].includes(r.winner));
  check('Lab '+n+' no split damage metadata',frames.every(f=>f.b.flat().every(u=>Number.isFinite(u.armorRating)&&!('magicResistance'in u)&&!('physicalArmor'in u))));
  check('Lab '+n+' no typed attack events',frames.filter(f=>f.event?.kind==='attack').every(f=>!('damageType'in f.event)&&!('counterType'in f.event)));
  rows.push({n,winner:r.winner,frames:frames.length});
 }
 check('Guide no magic damage',!/\bmagic(?:al)?\b/i.test(p242Guide()));
 return {checks:checks.length,rows};
});
assert.equal(errors.length,0,errors.join('\n'));console.log('RESULT '+JSON.stringify({...out,errors}));await browser.close();})().catch(e=>{console.error(e);process.exit(1)});
