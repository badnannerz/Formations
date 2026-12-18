const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8765/#formations',{waitUntil:'load'});
await page.waitForFunction(()=>!!window.FormationsLegend&&!!window.FormationsArcDiscovery);
const checks=[];
const check=(name,v)=>{assert.ok(v,name);checks.push(name)};
check('home Legend',await page.locator('.r315-home [data-f06-legend]').count()===1);
await page.locator('.r315-home [data-f06-legend]').click();
const dialog=page.locator('#f06-legend');
check('home reference opens',await dialog.isVisible());
for(let i=0;i<13;i++){
 check('portrait page '+(i+1),await dialog.locator('h2').isVisible()&&await dialog.locator('[data-count]').textContent()===(i+1)+' / 13');
 const layout=await dialog.evaluate(d=>{const b=d.getBoundingClientRect(),main=d.querySelector('.f06l-body');return b.left>=0&&b.top>=0&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1&&main.clientHeight>0&&main.scrollWidth<=main.clientWidth+1;});
 check('portrait fits '+(i+1),layout);
 if(i<12)await dialog.locator('[data-next]').click();
}
await dialog.locator('[data-prev]').click();check('back arrow',await dialog.locator('[data-count]').textContent()==='12 / 13');
await dialog.locator('select').selectOption('8');check('jump to fusion',await dialog.locator('h2').textContent()==='Evolution: Gold and Platinum');
await page.setViewportSize({width:844,height:390});
for(let i=0;i<13;i++){await dialog.locator('select').selectOption(String(i));check('landscape fits '+(i+1),await dialog.evaluate(d=>{const b=d.getBoundingClientRect(),main=d.querySelector('.f06l-body');return b.left>=0&&b.top>=0&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1&&main.clientHeight>0&&main.scrollWidth<=main.clientWidth+1;}));}
await page.screenshot({path:'legend-landscape.png'});
await dialog.locator('[data-close]').click();await dialog.waitFor({state:'detached'});
check('manual home viewing does not dismiss first Arena tutorial',await page.evaluate(()=>!FormationsLegend.isSeen()));
await page.setViewportSize({width:390,height:844});
await page.evaluate(()=>f77Start('cpu',{shapes:3,hp:100,arena:4,difficulty:1,speed:0,flipEnabled:true}));
await dialog.waitFor({state:'visible'});
check('first Arena auto opens',await dialog.locator('[data-count]').textContent()==='1 / 13');
await page.screenshot({path:'legend-first-arena.png'});
await dialog.locator('[data-close]').click();
await page.waitForFunction(()=>FormationsLegend.isSeen());
check('first Arena marked seen',await page.evaluate(()=>FormationsLegend.isSeen()&&localStorage.getItem('formations:legend:seen:v1')==='1'));
await dialog.waitFor({state:'detached'});await page.evaluate(()=>f77Render());check('no repeat on redraw',await dialog.count()===0);
await page.locator('#panel .top [data-f06-legend]').click();
check('Arena reference reopens',await dialog.isVisible());
await dialog.locator('select').selectOption('10');
check('actual Arcane example renders',await dialog.locator('.f06l-shape svg').count()===3);
await page.screenshot({path:'legend-arcane.png'});
await dialog.locator('[data-close]').click();await dialog.waitFor({state:'detached'});
const pools=await page.evaluate(()=>[1,2,3,4,5,6].map(t=>({tier:t,standard:FormationsArcDiscovery.eligible(t),flipped:FormationsArcDiscovery.eligible(t,true)})));
for(const x of pools){const max=[0,3,5,7,9,10,10][x.tier];check('Arc pool tier '+x.tier,[...x.standard,...x.flipped].every(d=>x.tier>=3&&d.corners<=max)&& (x.tier<3?!x.standard.length:x.standard.length>0));}
await page.reload({waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsLegend);
check('onboarding persists after reload',await page.evaluate(()=>FormationsLegend.isSeen()));
check('no browser exceptions',errors.length===0);
console.log('RESULT '+JSON.stringify({checks,pools:pools.map(x=>({tier:x.tier,standard:x.standard.length,flipped:x.flipped.length,max:Math.max(0,...x.standard.map(d=>d.corners))})),errors}));
await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
