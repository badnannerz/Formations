const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 await page.waitForFunction(()=>typeof f172Fight==='function'&&!!window.p294Journey);
 const result=await page.evaluate(()=>{
  const colors=[0,1,3],shapes=Array.from({length:10},(_,i)=>i+1),seeds=[101,202,303,404,505,606];
  const unit=(sh,co,lv)=>f171Unit(sh,co,1,lv);
  function series(sh,c,oppSh,oppC,lv){
   const a=[unit(sh,c,3)],b=Array.from({length:3},()=>unit(oppSh,oppC,lv)),out={wins:0,losses:0,draws:0};
   for(const seed of seeds)for(const swap of [false,true]){
    const r=f172Fight(a,b,seed,swap),w=r.winner;
    if(w<0)out.draws++;else if(w===(swap?1:0))out.wins++;else out.losses++;
   }
   return {...out,sh,c:F77_CO[c],oppSh,oppC:F77_CO[oppC],lv};
  }
  const rows=[];
  for(const sh of [1,10])for(const c of colors)for(const oppSh of shapes)for(const oppC of colors)for(const lv of [1,2])rows.push({...series(sh,c,oppSh,oppC,lv),group:'cross'});
  for(const sh of shapes)for(const c of colors)for(const lv of [1,2])rows.push({...series(sh,c,sh,c,lv),group:'mirror'});
  const formations=shapes.map(sh=>({sh,name:p245Name(unit(sh,0,1)),groups:f77Combos(Array.from({length:3},()=>unit(sh,0,1))).groups.map(g=>g.name)}));
  return {rows,formations};
 });
 const sum=rs=>rs.reduce((a,r)=>({wins:a.wins+r.wins,losses:a.losses+r.losses,draws:a.draws+r.draws}),{wins:0,losses:0,draws:0});
 const summaries=[];
 for(const sh of [1,10])for(const lv of [1,2]){
  const rs=result.rows.filter(r=>r.group==='cross'&&r.sh===sh&&r.lv===lv);
  summaries.push({sh,lv,total:sum(rs),byShape:Array.from({length:10},(_,i)=>({shape:i+1,...sum(rs.filter(r=>r.oppSh===i+1))})),byColor:['Red','Yellow','Blue'].map(c=>({c,...sum(rs.filter(r=>r.c===c))})),sameColor:sum(rs.filter(r=>r.c===r.oppC))});
 }
 const mirror=Array.from({length:10},(_,i)=>({shape:i+1,normal:sum(result.rows.filter(r=>r.group==='mirror'&&r.sh===i+1&&r.lv===1)),gold:sum(result.rows.filter(r=>r.group==='mirror'&&r.sh===i+1&&r.lv===2))}));
 console.log('RESULT '+JSON.stringify({summaries,mirror,formations:result.formations}));
 require('node:fs').writeFileSync('platinum-matchups.json',JSON.stringify({...result,summaries,mirror},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
