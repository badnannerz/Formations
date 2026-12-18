const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:792,height:360},serviceWorkers:'block'});
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await p.waitForFunction(()=>!!window.FormationsTutorial);
 await p.evaluate(()=>{f77Start('cpu',{shapes:5,arena:4,hp:125,architects06:false});p290Write();f77Title();});
 const legend=p.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
 const saved=await p.evaluate(()=>p290Read().g.id);
 await p.locator('#a08-play').click();await p.locator('#a08-training').click();
 const ready=p.locator('.f86 [data-command="ready"]');
 for(let i=0;i<5;i++){
  await p.locator('.a08-tutorial').waitFor({state:'visible'});
  assert.equal(await p.evaluate(()=>f77.g.settings.tutorial08),i);
  assert.ok(await ready.isDisabled());
  assert.ok(!(await p.locator('#f06-legend').isVisible()));
  assert.ok(await p.evaluate(()=>!p290Eligible()));
  assert.equal(await p.evaluate(()=>p290Read().g.id),saved);
  if(i===1){assert.ok(await p.evaluate(()=>f86Send({act:'move',i:1,j:0})));}else{
   const count=i===4?5:3;
   for(let j=0;j<count;j++){
    await p.locator('.f86 [data-zone="shop"]').first().click();
    await p.waitForFunction(n=>f77.g.p[0].gold===n,(i===4?15:9)-3*(j+1));
    if(i===4&&j===2)await p.locator('[data-p219-fuse]').click();
   }
  }
  assert.ok(await p.evaluate(()=>FormationsTutorial.lessons[f77.g.settings.tutorial08].goal(f77.g.p[0])));
  if(i===4)assert.ok(await p.evaluate(()=>f77.g.p[0].board.some(u=>u.lv===2)));
  assert.ok(await ready.isEnabled());
  await p.screenshot({path:'menu-tutorial-'+i+'.png'});
  await ready.click();
  await p.waitForFunction(()=>f77?.g?.phase==='battle'||f77?.g?.phase==='over');
  await p.evaluate(()=>{if(f77.g.phase==='battle')f112ReplayDone(f77,0);});
  await p.locator('#a08-tutorial-next').waitFor({state:'visible'});
  assert.equal(await p.evaluate(()=>FormationsTutorial.progress()),i+1);
  await p.locator('#a08-tutorial-next').click();
 }
 assert.equal(await p.evaluate(()=>p290Read().g.id),saved);
 await p.reload();await p.waitForFunction(()=>window.FormationsTutorial?.progress()===5);
 assert.equal(await p.evaluate(()=>JSON.parse(FormationsSave.getItem('formations:tutorial:v1')).completed),5);
 assert.ok(await p.locator('#p290-continue').isVisible());
 await p.evaluate(()=>FormationsTutorial.start(0));
 await p.locator('#a08-tutorial-skip').click();assert.ok(await p.locator('#a08-play').isVisible());
 console.log('TUTORIAL five real exercises, Gold fusion, persistent progress, skip and existing Arena save passed');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
