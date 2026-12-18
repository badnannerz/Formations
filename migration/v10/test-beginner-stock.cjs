const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 for(const viewport of [{width:360,height:800},{width:390,height:844},{width:792,height:360},{width:1280,height:720}]){
  await p.setViewportSize(viewport);
  await p.evaluate(()=>{if(f77||f77Wait)f77Stop();av.sfx=false;f77Start('cpu',{beginner08:true,shapes:3,arena:4,hp:100,difficulty:0,architects06:false});});
  const legend=p.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
  const check=async(expectedSlots)=>{
   const m=await p.evaluate(()=>{const row=document.querySelector('.f86shoprow'),rect=row.getBoundingClientRect(),tiles=[...row.querySelectorAll('[data-zone="shop"]')];return {ids:tiles.map(e=>+e.dataset.unit),inventory:f86View().me.shop.map(u=>u.id),slots:row.children.length,rect:{x:rect.x,right:rect.right,y:rect.y,bottom:rect.bottom},tiles:tiles.map(e=>{const r=e.getBoundingClientRect(),s=e.querySelector('svg').getBoundingClientRect();return {x:r.x,right:r.right,y:r.y,bottom:r.bottom,size:Math.min(s.width,s.height)}})};});
   assert.deepEqual(m.ids,m.inventory,JSON.stringify(m));assert.equal(m.slots,expectedSlots);
   assert.ok(m.tiles.every(t=>t.x>=m.rect.x-1&&t.right<=m.rect.right+1&&t.y>=m.rect.y-1&&t.bottom<=m.rect.bottom+1&&t.size>=40),JSON.stringify({viewport,m}));
   if(m.tiles.length>1)assert.ok(m.tiles.every(t=>Math.abs(t.y-m.tiles[0].y)<2),JSON.stringify(m));return m.ids;
  };
  const opening=await check(4);assert.equal(opening.length,4);
  await p.screenshot({path:'recruit-beginner-full-shop-'+viewport.width+'.png',animations:'disabled'});
  await p.locator('.f86shoprow [data-zone="shop"]').nth(3).click();
  assert.deepEqual(await check(4),opening.slice(0,3));
  assert.ok(await p.evaluate(id=>f86View().me.board.some(u=>u.id===id),opening[3]));
  await p.locator('.f86shoprow [data-zone="shop"]').first().click();
  assert.deepEqual(await check(4),opening.slice(1,3));
  await p.evaluate(()=>{f89Round(f77.g);f77Render()});assert.equal((await check(3)).length,3);
  await p.evaluate(()=>{const g=f77.g,q=g.p[0];q.tier=2;f77Shop(g,q);f77Render()});assert.equal((await check(4)).length,4);
  await p.evaluate(()=>{f77Stop();f77Start('cpu',{shapes:3,arena:4,hp:100,architects06:false});});assert.equal(await p.locator('.f86shoprow [data-zone="shop"]').count(),3);
 }
 console.log('Beginner shop: all four opening recruits visible in a single row on four viewports; fourth directly purchasable, no hidden stock, stable slots, later tier 1/2 and Custom unaffected.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
