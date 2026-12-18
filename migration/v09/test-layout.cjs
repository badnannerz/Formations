const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 for(const vp of [{width:360,height:800},{width:390,height:844},{width:792,height:360},{width:1280,height:720}]){
  await page.setViewportSize(vp);
  for(const mode of ['beginner','tutorial','custom3','custom5']){
   await page.evaluate(mode=>{
    if(f77||f77Wait)f77Stop();
    if(mode==='tutorial')FormationsTutorial.start(0);
    else f77Start('cpu',{shapes:mode==='custom5'?5:3,arena:4,hp:100,difficulty:0,architects06:false,beginner08:mode==='beginner'});
    const g=f77.g,p=g.p[0],n=g.settings.shapes;
    p.board=Array.from({length:n+1},(_,i)=>({...f77Unit(g,1),sh:F83_CORNERS.indexOf(i+1),co:i%2?1:0}));
    p.shop=Array.from({length:3},(_,i)=>({...f77Unit(g,1),sh:F83_CORNERS.indexOf(i+1),co:i%2?1:0}));
    p.gold=9;f77Render();
   },mode);
   const legend=page.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
   const m=await page.evaluate(()=>{
    const root=document.querySelector('.f91board'),r=s=>root.querySelector(s),box=e=>e.getBoundingClientRect();
    const army=r('.p219-army > .f86party:not(.p219-bench)'),bench=r('.p219-bench'),strip=r('.f99strip'),shop=r('.f86shop');
    const units=[...army.querySelectorAll('.f86tile>svg')],shape=units.map(e=>Math.min(box(e).width,box(e).height));
    return {shape,army:box(army).height,bench:box(bench).height,strip:box(strip).height,shop:box(shop).height,area:getComputedStyle(root.querySelector('.p219-army')).gridArea,scrollWidth:root.scrollWidth,width:root.clientWidth};
   });
   assert.equal(m.area,'army',JSON.stringify({mode,vp,m}));
   assert.ok(m.army>=106&&m.bench>=47&&m.strip<=85&&m.shop>=110,JSON.stringify({mode,vp,m}));
   assert.ok(m.shape.length===(mode==='custom5'?5:3)&&m.shape.every(v=>v>=(mode==='custom5'?40:52)),JSON.stringify({mode,vp,m}));
   assert.ok(m.scrollWidth<=m.width+4,JSON.stringify({mode,vp,m}));
   if(mode==='beginner'||mode==='custom5')await page.screenshot({path:'recruit-layout-'+mode+'-'+vp.width+'.png',animations:'disabled'});
  }
 }
 console.log('16 recruitment layouts passed: Beginner, Tutorial and Custom 3s/5s, four viewports; army SVG sizes, bench, compact formation strip, horizontal overflow.');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
