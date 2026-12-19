const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:792,height:360},serviceWorkers:'block'});const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
await p.waitForFunction(()=>!!window.FormationsWorldBackgrounds);
assert.equal(await p.evaluate(()=>document.documentElement.dataset.r320Arena),'grove');
const worlds=await p.evaluate(()=>FormationsWorldBackgrounds.themes.map(t=>t.key));assert.equal(worlds.length,8);
const arts=new Set();for(const key of worlds){await p.evaluate(k=>FormationsWorldBackgrounds.show(k),key);arts.add(await p.locator('.r315-art').evaluate(e=>getComputedStyle(e).backgroundImage));await p.screenshot({path:'recruit-world-'+key+'.png'});}assert.equal(arts.size,8);
const start=await p.locator('.r315-menu').getAttribute('data-world-background');await p.evaluate(()=>f77Title());assert.notEqual(await p.locator('.r315-menu').getAttribute('data-world-background'),start);
await p.getByRole('button',{name:'Settings',exact:true}).click();const select=p.getByLabel('Arena appearance');assert.equal(await select.locator('option').count(),9);await select.selectOption('river');await p.reload({waitUntil:'load'});assert.equal(await p.evaluate(()=>document.documentElement.dataset.r320Arena),'river');
const before=await p.evaluate(()=>JSON.stringify([p287State,p274Collection,run309Career(),run309Earned()]));
for(const vp of [{width:792,height:360},{width:390,height:844}]){
 await p.setViewportSize(vp);await p.evaluate(()=>{av.sfx=false;f77Start('cpu',{beginner08:true,shapes:3,arena:4,hp:100,difficulty:0});});
 const q=await p.evaluate(()=>{const g=f77.g,p=g.p[0];p.gold=9;const id=p.shop[0].id;const a=f86Send({act:'hold',i:0}),c=f86Send({act:'heldat',j:0});return {a,c,held:p.held,id,board:p.board.map(u=>u.id),gold:p.gold};});assert.ok(q.a&&q.c&&!q.held&&q.board.includes(q.id)&&q.gold===6,JSON.stringify(q));
 await p.evaluate(()=>f86Send({act:'hold',i:0}));await p.locator('[data-zone="held"]').click();assert.ok(await p.evaluate(()=>!f86View().me.held&&f86View().me.gold===3));
 await p.evaluate(()=>{const g=f77.g,q=g.p[0];q.board=[0,1,2].map(()=>({...f77Unit(g,1),sh:F83_CORNERS.indexOf(1),co:0}));f77Render();g.phase='over';g.champion=0;g.rematch=[false,false,false,false];f77Render();});
 const exit=p.locator('[data-f17-exit]');assert.equal(await exit.textContent(),'Main menu');const rect=await exit.boundingBox();assert.ok(rect&&rect.y>=0&&rect.y+rect.height<=vp.height+1);
 await exit.click();await p.locator('.r315-home').waitFor({state:'visible'});assert.ok(await p.evaluate(()=>!f77&&!f77Wait));assert.equal(await p.locator('#p278-exit').count(),0);assert.equal(await p.locator('#p290-continue').count(),0);
}
assert.equal(await p.evaluate(()=>JSON.stringify([p287State,p274Collection,run309Career(),run309Earned()])),before);
assert.equal(errors.length,0,errors.join('\n'));console.log('World backgrounds: eight unique menu arts, rotation on return, nine arena choices, persisted selection, Grove default; Beginner held transfer/tap, no regular collection or career progress, completed match exit on two viewports.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
