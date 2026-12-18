const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8765/#formations',{waitUntil:'load'});
await page.waitForFunction(()=>!!window.FormationsArchitects&&!!window.FormationsLegend);
const out=await page.evaluate(()=>{
 const A=FormationsArchitects,checks=[],check=(name,v)=>{if(!v)throw Error(name);checks.push(name)},settings={shapes:3,hp:100,arena:8,difficulty:1,speed:0,flipEnabled:true,architects06:true},game=(n=8)=>f89New({...settings,arena:n},1,101);
 const make=(g,s,c,lv=1)=>({...f171Unit(s,c,1,lv),id:++g.uid,flip245:false});
 check('32 unique roster',A.roster.length===32&&new Set(A.roster.map(a=>a.id)).size===32);
 check('8 per family',new Set(A.roster.map(a=>a.family)).size===4&&A.roster.every(a=>A.roster.filter(b=>b.family===a.family).length===8));
 const expected=['spectrum','apex','horizon','intersection','prism','eclipse','dilation','section','tessellation','gradient','congruence','arc','vector','secant','ray','quadrant'].sort();
 check('exact approved 16 active',JSON.stringify(A.activeRoster.map(a=>a.id).sort())===JSON.stringify(expected));
 check('four active per family',A.activeRoster.every(a=>A.activeRoster.filter(b=>b.family===a.family).length===4));
 const family=id=>A.roster.find(a=>a.id===id)?.family;
 const pairs=new Set();
 for(const n of [2,3,4,8])for(let seed=1;seed<=24;seed++){
  const g=f89New({...settings,arena:n},1,seed),offers=g.p.flatMap(p=>p.architect06.offers),count=n===8?2:4;
  check('draft size '+n+'/'+seed,g.p.length===n&&offers.length===n*count);
  check('unique active offers '+n+'/'+seed,new Set(offers).size===offers.length&&offers.every(id=>expected.includes(id)));
  check('distinct categories '+n+'/'+seed,g.p.every(p=>p.architect06.offers.length===count&&new Set(p.architect06.offers.map(family)).size===count));
  check('CPU valid choices '+n+'/'+seed,g.p.slice(1).every(p=>p.architect06.offers.includes(p.architect06.chosen)));
  if(n===8){check('all 16 offered '+seed,JSON.stringify(offers.slice().sort())===JSON.stringify(expected));for(const p of g.p)pairs.add(p.architect06.offers.map(family).sort().join('/'));}
 }
 check('all six category pairings possible',pairs.size===6);
 for(const n of [5,6,7])check('invalid new Arena count falls back to four '+n,f89New({...settings,arena:n},1,101).p.length===4);
 const legacy=game(4);legacy.p[0].architect06.offers=['origin','axis','orbit','tangent'];check('legacy hidden offer remains selectable',f77Action(legacy,0,{act:'architectchoose',id:'origin'}));
 const draft=game(4),p=draft.p[0];
 check('CPU offers valid',draft.p.slice(1).every(x=>x.architect06.offers.includes(x.architect06.chosen)));
 check('cannot recruit before selection',!f77Action(draft,0,{act:'ready'}));
 check('cannot select other offer',!f77Action(draft,0,{act:'architectchoose',id:draft.p[1].architect06.offers[0]}));
 check('choose once',f77Action(draft,0,{act:'architectchoose',id:p.architect06.offers[0]})&&!f77Action(draft,0,{act:'architectchoose',id:p.architect06.offers[1]}));
 check('optional disabled',!f89New({...settings,architects06:false},1,101).p[0].architect06);
 check('campaign excluded',!f89New({...settings,campaign:1},1,101).p[0].architect06);
 const effects=[];
 const vector=game(4),vp=vector.p[0];vp.architect06.chosen='vector';vp.tier=1;vp.gold=0;vp.board=[make(vector,2,0)];check('Vector requires 1g',A.choices(vp,3,vector.round).length===0);vp.gold=1;check('Vector costs exactly 1g',A.choices(vp,3,vector.round)[0].cost===1);check('Vector activation',f77Action(vector,0,{act:'architectpower',args:{id:vp.board[0].id}})&&vp.gold===0&&A.modifiers(vp,3,vector.round).get(vp.board[0].id).speed===.15);
 const grad=game(4),gp=grad.p[0];gp.architect06.chosen='gradient';gp.tier=2;
 const close=(x,y)=>Math.abs(x-y)<1e-8;
 for(const [n,rates] of [[3,[1,.5]],[5,[1,.75,.5,.25]],[7,[1,.8,.6,.45,.3,.2]]]){
  gp.board=Array.from({length:n},(_,i)=>make(grad,i+1,i%3));
  const shares=A.gradientShares(gp.board);
  check('Gradient actual ladder size '+n,shares.length===n-1&&shares.every((x,i)=>x.donor.id===gp.board[0].id&&close(x.rate,rates[i])));
  const mods=A.modifiers(gp,n,grad.round);
  check('Gradient donor not duplicated '+n,!mods.has(gp.board[0].id)&&mods.size===n-1);
  gp.board.reverse();
  check('Gradient descending '+n,A.gradientShares(gp.board).every((x,i)=>close(x.rate,rates[i])&&x.donor.id===gp.board[n-1].id));
 }
 gp.board=[make(grad,1,0),make(grad,2,1),make(grad,3,2),make(grad,9,1),make(grad,9,2)];
 let mods=A.modifiers(gp,5,grad.round);
 check('partial ladder uses 3-member rates',mods.size===2&&close(mods.get(gp.board[1].id).share.rate,1)&&close(mods.get(gp.board[2].id).share.rate,.5));
 check('nonmembers get nothing',!mods.has(gp.board[3].id)&&!mods.has(gp.board[4].id));
 gp.tier=1;check('Gradient tier lock',A.modifiers(gp,5,grad.round).size===0);gp.tier=2;
 const opponent=grad.p[1];opponent.architect06.chosen='arc';
 const scoped={...grad,settings:{...grad.settings,shapes:5},p:[gp,opponent]};
 const receiver=gp.board[1],outsider=gp.board[3],raw=p241Damage(receiver,[]),otherRaw=p241Damage(outsider,[]);
 FormationsArchitectCombat.fight(scoped,()=>{check('Circle borrowed damage',close(p241Damage(receiver,[])-raw,.15));check('outsider has no borrowed damage',close(p241Damage(outsider,[]),otherRaw));});
 check('Gradient scope restored',close(p241Damage(receiver,[]),raw));
 gp.architect06.chosen='tessellation';gp.board=Array.from({length:3},()=>make(grad,1,0));const low=A.modifiers(gp,3,grad.round).get(gp.board[0].id).hp;
 gp.board=Array.from({length:3},()=>make(grad,10,0));const high=A.modifiers(gp,3,grad.round).get(gp.board[0].id).hp;
 check('Tessellation scales toward complex shapes',close(low,.052)&&close(high,.115));
 gp.architect06.chosen='congruence';check('Congruence free 6% attack',A.modifiers(gp,3,grad.round).get(gp.board[0].id).atk===.06);

 for(const a of A.roster){
  const g=game(4),p=g.p[0];p.architect06.chosen=a.id;p.tier=3;p.gold=100;p.ready=false;
  p.board=[make(g,2,0),make(g,4,1),make(g,6,3)];p.shop=[make(g,1,0),make(g,2,1),make(g,3,3),make(g,4,0)];
  if(a.id==='tessellation')p.board=[make(g,3,0),make(g,3,1),make(g,3,3)];
  if(a.id==='symmetry')p.board=[make(g,2,0),make(g,4,1),make(g,2,3)];
  if(a.id==='congruence')p.board=[make(g,2,0),make(g,4,0),make(g,6,0)];
  if(a.id==='pentagram')p.board[0]=make(g,5,0);
  if(a.id==='section')p.board[0]=make(g,6,4,2);
  const state=JSON.stringify(p),seed=g.seed,uid=g.uid;
  check(a.id+' rejects invalid args without mutation',!f77Action(g,0,{act:'architectpower',args:{invalid:1}})&&JSON.stringify(p)===state&&g.seed===seed&&g.uid===uid);
  if(A.passiveIds.has(a.id)){
   const saved=JSON.stringify(p.board),gold=p.gold,mods=A.modifiers(p,3,g.round);
   check(a.id+' free passive',a.cost===0&&A.choices(p,3,g.round).length===0&&mods.size>0);
   check(a.id+' rejects manual activation',!f77Action(g,0,{act:'architectpower',args:{}})&&p.gold===gold);
   const opponent=g.p[1];opponent.board=[make(g,4,4,2),make(g,3,2,2),make(g,2,5,2)];
   const sub={...g,p:[p,opponent],wins:[0,0],lobby89:true,phase:'recruit'};
   const r=FormationsArchitectCombat.fight(sub,f89PairFight);
   check(a.id+' passive battle runs',r.frames.length>1&&[-1,0,1].includes(r.winner));
   check(a.id+' no persistent stats',JSON.stringify(p.board)===saved&&p.gold===gold);
   f89Round(g);check(a.id+' automatic next round',A.modifiers(p,3,g.round).size>0);continue;
  }
  const opts=A.choices(p,3,g.round);check(a.id+' legal option',opts.length>0);
  const o=opts[0],gold=p.gold,before=p.board.length;
  check(a.id+' execute',f77Action(g,0,{act:'architectpower',args:o.args}));
  check(a.id+' exact fee',p.gold===gold-o.cost&&p.architect06.spent===o.cost);
  check(a.id+' once per round',!f77Action(g,0,{act:'architectpower',args:o.args})&&p.gold===gold-o.cost);
  switch(a.id){
   case 'compass':check('compass guarantee',p.shop.some(u=>F83_CORNERS[u.sh]===o.args.shape&&u.lv===1));break;
   case 'spectrum':for(let i=0;i<4;i++){f77Shop(g,p);check('spectrum refresh '+i,p.shop.some(u=>u.co===o.args.color));}break;
   case 'fractal':check('fractal copy',p.board.length===before+1&&p.board.at(-1).sh===p.board[0].sh&&p.board.at(-1).co===p.board[0].co);break;
   case 'lattice':check('lattice preserves',o.args.ids.every(id=>p.shop.some(x=>x.id===id)));break;
   case 'origin':check('origin two circles',p.shop.filter(x=>F83_CORNERS[x.sh]===1&&x.lv===1).length>=2);break;
   case 'apex':check('apex tier shape',p.shop.some(x=>F83_CORNERS[x.sh]===7));break;
   case 'horizon':check('horizon discount',p.architect06.discount===g.round&&f77Upgrade(p)>=1);break;
   case 'intersection':check('intersection two buys',p.board.length===before+2);break;
   case 'prism':case 'eclipse':check(a.id+' recolor',[...p.board,...p.shop].find(x=>x.id===o.args.id).co===o.args.color);break;
   case 'dilation':check('dilation +1',p.shop.map(x=>F83_CORNERS[x.sh]).join(',')==='2,3,4,5');break;
   case 'section':check('section same color gold+normal',p.board.length===before+1&&p.board[0].lv===2&&p.board[1].lv===1&&p.board[0].co===4&&p.board[1].co===4&&F83_CORNERS[p.board[0].sh]===3&&p.board[0].sh===p.board[1].sh);break;
   case 'radius':check('radius +2',F83_CORNERS[p.board[0].sh]===4);break;
   case 'axis':check('axis shape exchange',F83_CORNERS[p.board[0].sh]===4&&F83_CORNERS[p.board[1].sh]===2&&p.board[0].co===0);break;
   case 'chord':check('chord color exchange',p.board[0].co===1&&p.board[1].co===0&&F83_CORNERS[p.board[0].sh]===2);break;
   case 'homothety':check('homothety copy shape',p.board[0].sh===p.board[1].sh);break;
   case 'arc':check('arc tier gated anchor',p.board.length===before+1&&p.architect06.recipes.length===1&&F83_CORNERS[p.board.at(-1).sh]<=7);break;
   default:{const m=A.modifiers(p,3,g.round);check(a.id+' combat modifier',m.size>0);effects.push({id:a.id,units:m.size});const opponent=g.p[1];opponent.board=[make(g,4,4,2),make(g,3,2,2),make(g,2,5,2)];const sub={...g,p:[p,opponent],wins:[0,0],lobby89:true,phase:'recruit'},saved=JSON.stringify(p.board);const r=FormationsArchitectCombat.fight(sub,f89PairFight);check(a.id+' battle runs',r.frames.length>1&&[-1,0,1].includes(r.winner));check(a.id+' no persistent stats',JSON.stringify(p.board)===saved);break;}
  }
  p.ready=false;f89Round(g);check(a.id+' round reset',!p.architect06.effect&&!p.architect06.spectrum&&!p.architect06.discount&&p.architect06.used!==g.round);
 }
 const g=game(4),p2=g.p[0];p2.architect06.chosen='arc';p2.tier=3;p2.gold=5;p2.board=Array.from({length:p219Capacity(p2)},()=>make(g,1,0));
 check('full Arc rejects without spending',A.choices(p2,3,g.round).length===0&&!f77Action(g,0,{act:'architectpower',args:{}})&&p2.gold===5);
 p2.board=[];p2.tier=2;check('Arc locked T2',A.choices(p2,3,g.round).length===0);
 p2.tier=3;p2.gold=2;check('Arc requires at least 3g',A.choices(p2,3,g.round).length===0&&!f77Action(g,0,{act:'architectpower',args:{}})&&p2.gold===2);
 p2.gold=3;check('Arc catalogue and action both 3g',FormationsArcDiscovery.cost===3&&A.choices(p2,3,g.round).length===1&&A.choices(p2,3,g.round)[0].cost===3);
 check('Arc spends exactly 3g and creates one recruit',f77Action(g,0,{act:'architectpower',args:{}})&&p2.gold===0&&p2.board.length===1&&p2.architect06.recipes.length===1&&p2.architect06.spent===3);
 p2.gold=3;check('Arc once per round',!f77Action(g,0,{act:'architectpower',args:{}})&&p2.gold===3);
 p2.architect06.used=0;

 p2.architect06.chosen='dilation';p2.tier=2;p2.gold=10;p2.shop=[make(g,3,0,2)];check('Dilation cannot bypass gold mod gate',A.choices(p2,3,g.round).length===0);
 p2.architect06.chosen='radius';p2.board=[make(g,1,0,3)];p2.shop=[];p2.tier=4;p2.gold=20;check('Radius cannot bypass platinum mod gate',A.choices(p2,3,g.round).length===0);p2.tier=5;check('Radius platinum cost 12',A.choices(p2,3,g.round)[0].cost===12);
 // Ready must spend an eligible combat fee before finishing, and ordinary
 // planner yields must never expose earmarked gold as spent.
 const cpu=game(4),cp=cpu.p[1];cp.architect06.chosen='quadrant';cp.cpuStyle06='formation';cpu.round=6;cp.roundNow=6;cp.tier=3;cp.gold=9;cp.board=[make(cpu,4,0,2),make(cpu,8,1,2),make(cpu,4,3,2)];cp.shop=[];
 let steps=0;for(const _ of f123CPUPlan(cpu,1)){if(++steps>300)throw Error('CPU test runaway');check('CPU yield nonnegative gold '+steps,cp.gold>=0);}
 check('CPU Quadrant is free and automatic',cp.architect06.spent===0&&A.modifiers(cp,3,cpu.round).size>0);
 // Verify combat powers cannot leak into non-Architect fights.
 const a=[make(g,4,0,2),make(g,7,1,2),make(g,10,3,2)],b=[make(g,4,4,2),make(g,7,2,2),make(g,10,5,2)];
 const base=f172Fight(a,b,202),again=f172Fight(a,b,202);check('ordinary Lab deterministic',JSON.stringify(base)===JSON.stringify(again));
 return {checks,effects};
});
assert.deepEqual(await page.locator('#f124arena option').evaluateAll(xs=>xs.map(x=>Number(x.value))),[2,3,4,8]);
assert.equal(await page.locator('#f124arena').inputValue(),'4');
assert.deepEqual(await page.locator('#f183shapes option').evaluateAll(xs=>xs.map(x=>Number(x.value))),[3,5]);
assert.equal(await page.locator('#f183shapes').inputValue(),'3');
const focus=await page.evaluate(()=>[3,5,7].map(shapes=>f89New({shapes,hp:100,arena:4,difficulty:1,architects06:true},0,101).settings.shapes));
assert.deepEqual(focus,[3,5,5]);
assert.ok(await page.evaluate(()=>FormationsArchitects.activeRoster.every(a=>Number.isInteger(FormationsArchitects.complexity07[a.id])&&FormationsArchitects.complexity07[a.id]>=1&&FormationsArchitects.complexity07[a.id]<=5)));

await page.evaluate(()=>f77Start('cpu',{shapes:3,hp:100,arena:4,difficulty:1,speed:0,flipEnabled:true,architects06:true}));
const legend=page.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
const dialog=page.locator('#architect06-dialog');await dialog.waitFor({state:'visible'});
assert.equal(await dialog.locator('[data-choice]').count(),4);
assert.equal(await dialog.locator('[data-choice] .a07-complexity').count(),4);
await page.screenshot({path:'architect-selection.png'});
await dialog.locator('[data-choice]').first().click();await dialog.waitFor({state:'detached'});
assert.ok(await page.locator('.a07-avatar').isVisible());
assert.equal(await page.locator('.a07-avatar svg').count(),1);
for(const viewport of [{width:390,height:844},{width:792,height:360},{width:1280,height:720}]){
 await page.setViewportSize(viewport);await page.evaluate(()=>f77Render());
 const dims=await page.evaluate(()=>{
  const icon=document.querySelector('.a07-avatar'),parent=icon.parentElement,head=parent.parentElement;
  const selectors=['.f86','.f89head','.f86top','.f89standings','.f86shop','.f86shoprow','.f86controls','.f86bottom','.f132armytitle','.f91board'];
  const nodes=[parent,head,...selectors.map(s=>document.querySelector(s)).filter(Boolean)];
  const snapshot=()=>nodes.map(n=>{const r=n.getBoundingClientRect();return [r.x,r.y,r.width,r.height];});
  const withIcon=snapshot(),text=document.createTextNode('YOU');
  icon.replaceWith(text);const withoutIcon=snapshot();text.replaceWith(icon);
  const maxShift=Math.max(...withIcon.flatMap((r,i)=>r.map((v,j)=>Math.abs(v-withoutIcon[i][j]))));
  const r=icon.getBoundingClientRect(),art=icon.querySelector('svg').getBoundingClientRect();
  return {maxShift,iconWidth:r.width,artWidth:art.width,headerWidth:head.getBoundingClientRect().width};
 });
 assert.ok(dims.maxShift<=1,'Architect portrait changes existing layout '+JSON.stringify({viewport,dims}));
 assert.ok(dims.iconWidth>0&&dims.artWidth>0,'missing portrait');
 await page.locator('.a07-avatar').click();
 await dialog.waitFor({state:'visible'});
 assert.ok(await dialog.locator('.a07-detail-portrait svg').isVisible());
 await dialog.locator('[data-close]').click();
 await dialog.waitFor({state:'detached'});
 await page.screenshot({path:'architect-arena-'+viewport.width+'.png'});
 console.log('LAYOUT '+JSON.stringify({viewport,dims}));
}
await page.setViewportSize({width:390,height:844});await page.evaluate(()=>f77Render());
await page.screenshot({path:'architect-arena.png'});
await page.evaluate(()=>{f77Stop();f77Start('cpu',{shapes:3,hp:100,arena:8,difficulty:1,speed:0,flipEnabled:true,architects06:true});});
await dialog.waitFor({state:'visible'});
assert.equal(await dialog.locator('[data-choice]').count(),2);
assert.equal(await dialog.locator('[data-choice] .a07-complexity').count(),2);
await page.screenshot({path:'architect-selection-eight.png'});
await dialog.locator('[data-choice]').first().click();await dialog.waitFor({state:'detached'});
assert.equal(errors.length,0,errors.join('\n'));
console.log('RESULT '+JSON.stringify({...out,ui:['four choice dialog','selection','compact portrait','portrait power dialog','zero layout shift at three viewports'],errors}));
await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
