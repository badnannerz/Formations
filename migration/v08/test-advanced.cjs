const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:792,height:360},serviceWorkers:'block'});
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await p.waitForFunction(()=>!!window.FormationsTutorial?.advancedStart);
 await p.locator('#a08-play').click();await p.locator('#a08-advanced').click();
 const ready=p.locator('.f86 [data-command="ready"]');
 for(let i=5;i<11;i++){
  await p.locator('.a08-tutorial').waitFor({state:'visible'});
  assert.equal(await p.evaluate(()=>f77.g.settings.tutorial08),i);
  assert.ok(await ready.isDisabled());
  if(i===8){
   await p.locator('.a07-avatar').click();
   await p.locator('#architect06-dialog [data-use]').first().click();
   assert.ok(await p.evaluate(()=>f77.g.p[0].gold===0&&f77.g.p[0].architect06.effect.id==='vector'));
  }else if(i===9){await p.locator('.f86 [data-command="flipteam"]').click();assert.ok(await p.evaluate(()=>f77.g.p[0].board.every(u=>u.flip245)));}
  else{
   for(let j=0;j<3;j++){
    await p.locator('.f86 [data-zone="shop"]').first().click();
    if(i===7&&j===0)await p.locator('[data-p219-fuse]').click();
   }
  }
  assert.ok(await p.evaluate(()=>FormationsTutorial.lessons[f77.g.settings.tutorial08].goal(f77.g.p[0],f77.g)));
  if(i===7)assert.ok(await p.evaluate(()=>f77.g.p[0].board.some(u=>u.lv===3)));
  if(i===10)assert.ok(await p.evaluate(()=>p261Find(f77.g.p[0].board).some(x=>x.key==='crown')));
  assert.ok(await ready.isEnabled());
  await ready.click();await p.waitForFunction(()=>f77?.g?.phase==='battle'||f77?.g?.phase==='over');
  await p.evaluate(()=>{if(f77.g.phase==='battle')f112ReplayDone(f77,0);});
  await p.locator('#a08-tutorial-next').waitFor({state:'visible'});
  assert.equal(await p.evaluate(()=>FormationsTutorial.advancedProgress()),i-4);
  await p.locator('#a08-tutorial-next').click();
 }
 assert.equal(await p.evaluate(()=>FormationsTutorial.progress()),0);
 await p.reload();await p.waitForFunction(()=>window.FormationsTutorial?.advancedProgress()===6);
 const full=await p.evaluate(()=>{const g=f89New({shapes:5,arena:4,hp:125,architects06:true,flipEnabled:true},1,101);return g.settings.shapes===5&&g.settings.architects06&&g.settings.flipEnabled&&g.p[0].tierCap===6;});
 assert.ok(full);
 console.log('ADVANCED six optional real exercises, separate progress and unrestricted Custom Arena passed');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
