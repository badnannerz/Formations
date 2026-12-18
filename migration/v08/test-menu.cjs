const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await p.waitForSelector('.a08-menu');
 const menu=p.locator('.a08-menu'),home=menu.locator('.r315-home'),play=p.locator('#a08-play');
 for(const viewport of [{width:390,height:844},{width:792,height:360},{width:1280,height:720}]){
  await p.setViewportSize(viewport);await p.evaluate(()=>f77Title());
  assert.ok(await play.isVisible());assert.ok(await home.getByRole('button',{name:'Journey',exact:true}).isVisible());
  assert.ok(await home.getByRole('button',{name:'Formation Lab',exact:true}).isVisible());
  assert.equal(await home.locator('#standalone-room').count(),1);
  const dims=await p.evaluate(()=>{const m=document.querySelector('.a08-menu'),r=m.getBoundingClientRect();return [...m.querySelectorAll('.r315-home button')].filter(x=>x.offsetWidth&&x.offsetHeight).map(x=>{const q=x.getBoundingClientRect();return {name:x.textContent,w:q.width,h:q.height,left:q.left>=r.left-1,right:q.right<=r.right+1}})});
  assert.ok(dims.every(x=>x.left&&x.right&&x.h>=39),JSON.stringify(dims));
  await p.screenshot({path:'menu-'+viewport.width+'.png'});
  await play.click();assert.equal(await menu.getAttribute('data-page'),'play');
  assert.ok(await p.locator('#a08-quick').isVisible());await p.locator('#a08-custom').click();
  assert.equal(await menu.getAttribute('data-page'),'arena');
  assert.deepEqual(await p.locator('#f183shapes option').evaluateAll(xs=>xs.map(x=>+x.value)),[3,5]);
  assert.ok(await p.locator('[data-a06-toggle]').isVisible());await menu.locator('[aria-label="Arena"] .r315-back').click();
  assert.equal(await menu.getAttribute('data-page'),'play');await p.keyboard.press('Escape');assert.equal(await menu.getAttribute('data-page'),'home');
  await home.getByRole('button',{name:'Settings',exact:true}).click();assert.ok(await p.locator('#fs-tools').isVisible());await p.keyboard.press('Escape');
  console.log('MENU '+JSON.stringify({viewport,dims}));
 }
 await play.click();await p.locator('#a08-quick').click();
 const legend=p.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
 assert.ok(await p.evaluate(()=>f77?.g?.settings.shapes===3&&f77.g.settings.arena===4&&f77.g.settings.hp===100&&f77.g.settings.difficulty===0&&f77.g.settings.beginner08===true));
 await p.evaluate(()=>f77Title());
 assert.ok(await p.locator('#a08-play').isVisible());
 console.log('Beginner Arena starts a real Easy 3s Arena; home, custom settings and back navigation passed');
}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});
