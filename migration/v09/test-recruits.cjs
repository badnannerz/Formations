const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const opts={viewport:{width:792,height:360},serviceWorkers:'block',reducedMotion:'no-preference'};
 const control=await browser.newPage(opts),page=await browser.newPage(opts);
 await control.route('**/js/recruit-life-v09.js',r=>r.fulfill({status:200,contentType:'application/javascript',body:'/* control */'}));
 for(const p of [control,page])await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 await page.waitForFunction(()=>!!window.FormationsRecruitLife);
 const snapshot=()=>{const rows=[],moods=new Set();for(let sh=0;sh<F83_CORNERS.length;sh++)for(let flip=0;flip<2;flip++)for(let lv=1;lv<=3;lv++)for(let co=0;co<F77_CO.length;co++){
  const u={id:10000+rows.length,sh,co,n:1,lv,flip245:!!flip,h:60,max:100};
  const art=f77Shape(u),battle=f77Shape(u,true);
  const m=art.match(/data-f09-life="([^"]+)"/);if(m)moods.add(m[1]);
  rows.push([art.replace(/ data-f09-life="[^"]+" data-f09-flip="[01]" data-f09-phase="[0-4]"/g,''),battle]);
 }return {rows,moods:[...moods]};};
 const a=await control.evaluate(snapshot),b=await page.evaluate(snapshot);assert.deepEqual(b.rows,a.rows);assert.equal(b.moods.length,10);
 assert.ok(b.rows.length>=600);
 await page.evaluate(()=>{f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,architects06:false});const g=f77.g,p=g.p[0];p.gold=9;p.board=[1,2,3].map(c=>({...f77Unit(g,1),sh:F83_CORNERS.indexOf(c),co:0}));f77Render();});
 const legend=page.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
 const tile=page.locator('.f86 [data-zone="party"]').first(),body=tile.locator('svg[data-f09-life] > g[fill][stroke]').first();
 assert.equal(await body.evaluate(el=>getComputedStyle(el).animationName),'f09-breathe');
 assert.equal(await body.evaluate(el=>getComputedStyle(el).animationIterationCount),'2');
 for(const v of [{width:390,height:844},{width:792,height:360},{width:1280,height:720}]){
  await page.setViewportSize(v);await page.evaluate(()=>f77Render());
  const before=await tile.boundingBox();assert.ok(before&&before.width>0&&before.height>0);
  await page.evaluate(()=>document.body.classList.add('quiet-motion'));
  assert.equal(await body.evaluate(el=>getComputedStyle(el).animationName),'none');
  const after=await tile.boundingBox();assert.deepEqual(after,before);
  await page.evaluate(()=>document.body.classList.remove('quiet-motion'));
  await page.screenshot({path:'recruit-'+v.width+'.png',animations:'disabled'});
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 assert.equal(await body.evaluate(el=>getComputedStyle(el).animationName),'none');
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.evaluate(()=>document.documentElement.dataset.colorLabels='1');
 assert.ok(await tile.locator('.formation-color-badge').count());
 assert.equal(await tile.locator('.formation-color-badge').evaluate(el=>getComputedStyle(el).animationName),'none');
 const original=await page.evaluate(()=>f77.g.p[0].board[0].id);
 await tile.click();assert.equal(await page.evaluate(()=>f77.g.p[0].board[0].id),original);
 console.log('RECRUIT LIFE '+b.rows.length+' SVG and combat comparisons; 10 motion identities, two reduced-motion controls, three viewport checks, labels and selection passed');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
