const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 for(const vp of [{width:360,height:800},{width:792,height:360},{width:1280,height:720}]){
  await p.setViewportSize(vp);await p.evaluate(()=>FormationsLegend.open(0));
  const d=p.locator('#f06-legend');await d.waitFor({state:'visible'});
  const colors=await d.evaluate(el=>[getComputedStyle(el).backgroundColor,getComputedStyle(el.querySelector('h2')).color,getComputedStyle(el.querySelector('p')).color]);assert.deepEqual(colors,['rgb(16, 31, 26)','rgb(231, 206, 149)','rgb(198, 216, 204)']);
  await d.locator('[data-next]').click();assert.match(await d.locator('h2').textContent(),/Army/);
  await d.locator('select').selectOption('2');assert.ok(await d.locator('table').isVisible());assert.equal(await d.locator('th').first().evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(33, 58, 43)');
  await d.locator('select').selectOption('3');assert.equal(await d.locator('.f06l-shape svg').count(),10);
  await p.screenshot({path:'recruit-legend-'+vp.width+'.png',animations:'disabled'});
  await d.locator('select').selectOption('5');assert.equal(await d.locator('.f06l-shape svg').count(),4);
  assert.equal(await d.locator('.f06l-shape').first().evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(38, 56, 47)');
  await d.locator('[data-close]').click();await d.waitFor({state:'detached'});
 }
 console.log('Grove legend: dark surfaces, gold headings, unchanged illustrated shapes, tables and topic navigation at three viewports.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
