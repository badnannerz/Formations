const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
 let native=0;page.on('dialog',d=>{native++;d.dismiss()});
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 await page.evaluate(()=>{f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,architects06:false});p290Write()});
 const legend=page.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
 await page.evaluate(()=>f77Title());
 const initial=await page.evaluate(()=>FormationsSave.getItem(P290_SAVE));
 await page.locator('#a08-play').click();await page.locator('#a08-quick').click();
 const confirm=page.locator('.f12-confirm');await confirm.waitFor();await confirm.getByRole('button',{name:'Cancel',exact:true}).click();
 assert.equal(await page.evaluate(()=>FormationsSave.getItem(P290_SAVE)),initial);
 await page.locator('#a08-quick').click();await confirm.getByRole('button',{name:'Start new Arena'}).click();
 assert.ok(await page.evaluate(()=>f77.g.settings.beginner08));
 if(await legend.isVisible())await legend.locator('[data-close]').click();
 for(const theme of ['original','grove']){
  await page.evaluate(t=>{document.documentElement.dataset.r320Arena=t;f77Render()},theme);
  const before=await page.locator('.f86shoprow .f86tile>svg g[fill][stroke]').first().getAttribute('fill');
  await page.locator('[data-command="freeze"]').click();
  assert.equal(await page.locator('.f12-frozen .f12-ice-label').textContent(),'❄ FROZEN');
  assert.equal(await page.locator('[data-command="freeze"]').getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('.f86shoprow .f86tile>svg g[fill][stroke]').first().getAttribute('fill'),before);
  assert.equal(await page.locator('.f12-frozen .f86tile>svg g[fill][stroke]').first().evaluate(e=>getComputedStyle(e).animationName),'none');
  await page.screenshot({path:'recruit-freeze-'+theme+'.png',animations:'disabled'});
  await page.locator('[data-command="freeze"]').click();assert.equal(await page.locator('.f12-ice-label').count(),0);
 }
 await page.evaluate(()=>{f77Title();p294Journey.start('1-prologue');p294Journey.checkpoint();f77Title()});
 assert.ok(await page.evaluate(()=>p294Journey.hasCheckpoint()));
 await page.evaluate(()=>p294Journey.start('1-prologue'));await confirm.waitFor();await page.keyboard.press('Escape');
 assert.equal(await confirm.count(),0);assert.ok(await page.evaluate(()=>p294Journey.hasCheckpoint()));
 await page.evaluate(()=>p294Journey.start('1-prologue'));await confirm.getByRole('button',{name:'Start encounter'}).click();
 assert.equal(await page.evaluate(()=>f77.g.settings.journey),'1-prologue');
 assert.equal(native,0);console.log('Fullscreen-safe confirmation, Arena cancel preserves save, Journey cancel/restart, both themes freeze/unfreeze, unchanged shape colors and static frozen art passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
