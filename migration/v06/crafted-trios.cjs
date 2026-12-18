const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 await page.waitForFunction(()=>typeof f172Fight==='function'&&!!window.p294Journey);
 const result=await page.evaluate(()=>{
  const unit=(sh,co,lv=2)=>f171Unit(sh,co,1,lv),seeds=[101,202,303,404,505,606],colors=[0,1,3,2,4,5,6,7,8,9,11,12,21],candidates=new Map();
  const add=(ss,cs,kind)=>{if(ss.some(s=>s<1||s>10)||cs.some(c=>!F77_CO[c]))return;const key=ss.join(',')+':'+cs.join(',');if(!candidates.has(key))candidates.set(key,{ss,cs,kind});};
  for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(const c of colors){
   add([a,b,a],[c,c,c],'same color / pyramid');
   for(const d of [-3,-2,-1,1,2,3])add([a,a+d,a+2*d],[c,c,c],'same color / ladder');
  }
  const shapePatterns=[];for(let a=1;a<=10;a++){for(let d=1;d<=3;d++){if(a+2*d<=10)shapePatterns.push([a,a+d,a+2*d],[a+2*d,a+d,a],[a,a+d,a]);}shapePatterns.push([a,a,a]);}
  for(const ss of shapePatterns)for(const c of [0,1,3,2,4,5])for(const support of [6,7,8,9,11,12,21]){add(ss,[c,support,c],'support core');for(const d of [0,1,3,2,4,5].filter(x=>x!==c))add(ss,[c,support,d],'mixed support');}
  for(const d of P261_ARC){if(d[7])continue;const [key,name,c,s,a,z]=d;for(const x of [0,1,3,2,4,5,6,7,8,21]){add([a,s,z],[x,c,x],'arcane');add([s,a,z],[c,x,x],'arcane');}}
  function evaluate(c){const board=c.ss.map((s,i)=>unit(s,c.cs[i])),p=f99ArmyPower(board,f77Combos(board,false,true)).total;return {...c,p,board};}
  const ranked=[...candidates.values()].map(evaluate).sort((a,b)=>b.p-a.p);
  // Keep top 35 of each family plus 40 evenly spaced recipes per family to avoid relying only on power.
  const selected=new Map();for(const kind of new Set(ranked.map(r=>r.kind))){const r=ranked.filter(x=>x.kind===kind);for(const x of [...r.slice(0,35),...Array.from({length:Math.min(40,r.length)},(_,i)=>r[Math.floor(i*r.length/Math.min(40,r.length))])])selected.set(x.ss.join(',')+':'+x.cs.join(','),x);}
  const anchors=[0,1,3].map(c=>({name:F77_CO[c]+' Star',board:[unit(10,c,3)]}));
  function count(a,b,seedset){let wins=0,losses=0,draws=0;for(const seed of seedset)for(const swap of [false,true]){const w=f172Fight(a,b,seed,swap).winner;if(w<0)draws++;else if(w===(swap?1:0))wins++;else losses++;}return {wins,losses,draws};}
  const preliminary=[...selected.values()].map(r=>({...r,score:anchors.reduce((v,a)=>v+count(r.board,a.board,[101]).wins,0)})).sort((a,b)=>b.score-a.score||b.p-a.p);
  const top=preliminary.slice(0,30).map(r=>({kind:r.kind,p:r.p,shapes:r.ss.map((s,i)=>p245Name(r.board[i])),colors:r.cs.map(c=>F77_CO[c]),groups:f77Combos(r.board).groups.map(g=>g.name),results:anchors.map(a=>({anchor:a.name,...count(r.board,a.board,seeds)}))}));
  top.sort((a,b)=>b.results.reduce((s,x)=>s+x.wins,0)-a.results.reduce((s,x)=>s+x.wins,0));
  return {generated:candidates.size,screened:selected.size,top};
 });
 console.log('RESULT '+JSON.stringify(result));
 require('node:fs').writeFileSync('crafted-trios.json',JSON.stringify(result,null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
