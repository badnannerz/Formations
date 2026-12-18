const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const page=await browser.newPage({viewport:{width:792,height:360},serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsClarity);
 await page.evaluate(()=>{f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,architects06:false});const g=f77.g,p=g.p[0];p.gold=9;p.board=[1,2,3].map(c=>({...f77Unit(g,1),sh:F83_CORNERS.indexOf(c),co:0}));f77Render();});
 const legend=page.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
 const explain=page.locator('.a08-formation-name');
 await explain.click();const dialog=page.locator('.f86overlay .f86dialog');
 assert.match(await dialog.innerText(),/1 – 2 – 3/);
 assert.match(await dialog.innerText(),/Red tribe/);
 assert.match(await dialog.innerText(),/Slots 1 · 2 · 3/);
 await dialog.locator('[data-x]').click();
 await page.locator('.f86 [data-zone="party"]').nth(1).click();
 await page.locator('.a08-inline-info').click();
 assert.match(await dialog.locator('.a08-recruit-facts').innerText(),/Deployed · slot 2/);
 const original=await page.evaluate(()=>f77.g.p[0].board[1].id);
 await dialog.getByRole('button',{name:'Move left',exact:true}).click();
 assert.equal(await page.evaluate(()=>f77.g.p[0].board[0].id),original);
 const shop=page.locator('.f86 [data-zone="shop"]').first();
 await shop.click();await page.locator('.a08-inline-info').click();
 const gold=await page.evaluate(()=>f77.g.p[0].gold);
 await dialog.getByRole('button',{name:/^Recruit ·/}).click();
 assert.equal(await page.evaluate(()=>f77.g.p[0].gold),gold-3);
 assert.equal(await page.evaluate(()=>f77.g.p[0].board.length),4);
 await page.evaluate(()=>f86Inspect('party',3));
 assert.match(await dialog.locator('.a08-recruit-facts').innerText(),/Reserve · does not fight/);
 await dialog.locator('[data-x]').click();
 for(const viewport of [{width:390,height:844},{width:792,height:360},{width:1280,height:720}]){
  await page.setViewportSize(viewport);await page.evaluate(()=>f77Render());
  await explain.click();
  assert.ok(await dialog.isVisible());await page.screenshot({path:'menu-clarity-'+viewport.width+'.png'});
  await dialog.locator('[data-x]').click();
 }
 await page.evaluate(()=>FormationsTutorial.start(0));
 assert.equal(await page.locator('.a08-formation-name').count(),0);
 console.log('CLARITY formation explanations, selection Info, real recruit and reorder actions, reserve label, three viewport checks and tutorial isolation passed');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
