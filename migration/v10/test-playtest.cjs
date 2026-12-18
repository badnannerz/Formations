const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});const external=[];p.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8765/')&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))external.push(r.url())});
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await p.waitForFunction(()=>!!window.FormationsPlaytest);
 const open=async()=>{await p.locator('.r315-home').getByRole('button',{name:'Settings',exact:true}).click();await p.locator('#f14-data').click()};
 assert.equal(await p.evaluate(()=>localStorage.getItem('formations:playtest-metrics:v1')),null);
 await open();await p.locator('#f14-opt').check();assert.ok(await p.evaluate(()=>FormationsPlaytest.enabled()));await p.locator('#f14-back').click();
 await p.evaluate(()=>{av.sfx=false;FormationsTutorial.start(0)});const legend=p.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
 await p.evaluate(()=>{const g=f77.g;for(let i=0;i<3;i++)f86Send({act:'buy',i:0});f86Send({act:'buy',i:99});g.phase='over';g.champion=0;f77Render();f77Render()});
 const r=await p.evaluate(()=>FormationsPlaytest.report());assert.equal(r.lessons[0].starts,1);assert.equal(r.lessons[0].completions,1);assert.equal(r.actions.recruit.accepted,3);assert.equal(r.actions.recruit.rejected,1);
 await p.evaluate(()=>f77Title());await open();const download=p.waitForEvent('download');await p.locator('#f14-export').click();assert.equal((await download).suggestedFilename(),'formations-playtest.json');
 assert.ok(!('firstDay' in r));assert.ok(!Object.hasOwn((await p.evaluate(()=>FormationsSave.snapshot())).data,'formations:playtest-metrics:v1'));
 await p.reload({waitUntil:'load'});assert.equal(await p.evaluate(()=>FormationsPlaytest.report().lessons[0].completions),1);
 await open();await p.locator('#f14-clear').click();await p.locator('.f12-confirm').getByRole('button',{name:'Erase data'}).click();
 assert.equal(await p.evaluate(()=>FormationsPlaytest.enabled()),false);assert.equal(await p.evaluate(()=>localStorage.getItem('formations:playtest-metrics:v1')),null);
 assert.equal(external.length,0,JSON.stringify(external));console.log('Playtest privacy: default off, local only, lesson dedup, accepted/rejected actions, export, save exclusion, reload and erasure passed');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
