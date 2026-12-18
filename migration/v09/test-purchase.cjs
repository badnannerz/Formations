const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const page=await browser.newPage({viewport:{width:792,height:360},serviceWorkers:'block',reducedMotion:'no-preference'});
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 await page.waitForFunction(()=>!!window.FormationsRecruitFeedback);
 const roles=await page.evaluate(()=>F83_CORNERS.map((c,sh)=>[c,FormationsRecruitFeedback.role({sh}),FormationsRecruitFeedback.role({sh,flip245:true})]));
 for(const [c,a,b] of roles){assert.equal(a,c===10||c%2===1?'off':'def');assert.notEqual(a,b);}
 for(const kind of ['off','def'])for(let c=1;c<=10;c++){
  const r=await page.request.get('http://127.0.0.1:8765/sfx/recruit/'+kind+'-'+c+'.wav');
  assert.equal(r.status(),200);const b=await r.body();assert.equal(b.toString('ascii',0,4),'RIFF');assert.ok(b.length>100000);
 }
 await page.evaluate(()=>{av.sfx=false;f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,architects06:false});const g=f77.g,p=g.p[0];p.board=[];p.gold=20;p.shop=[1,4,10,2].map((c,i)=>({...f77Unit(g,1),sh:F83_CORNERS.indexOf(c),co:i}));f77Render();});
 const legend=page.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
 for(const kind of ['off','def']){
  await page.evaluate(()=>f86Send({act:'buy',i:0}));
  const cue=page.locator('.f09-recruit-cue.f09-'+kind);assert.equal(await cue.count(),1);
  assert.equal(await cue.locator('.f09-cue-outline').getAttribute('fill'),'none');
  assert.ok(await cue.locator('.f09-cue-symbol path').count());
  await page.screenshot({path:'recruit-purchase-'+kind+'.png'});
  await page.waitForTimeout(1200);assert.equal(await cue.count(),0);
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.evaluate(()=>f86Send({act:'buy',i:0}));
 assert.equal(await page.locator('.f09-recruit-cue').evaluate(e=>getComputedStyle(e).animationName),'none');
 await page.waitForTimeout(1200);
 await page.evaluate(()=>{f77.g.p[0].gold=0;f86Send({act:'buy',i:0});});
 assert.equal(await page.locator('.f09-recruit-cue').count(),0);
 console.log('Purchase cues: 20 roles, 20 WAV assets, successful buy, outer silhouette, failed purchase, reduced motion passed');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
