const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await p.waitForSelector('#standalone-room');
 for(const v of [{width:360,height:800},{width:390,height:844},{width:792,height:360},{width:1280,height:720}]){
  await p.setViewportSize(v);await p.evaluate(()=>{friend52=null;roomManual74=false;roomError74='';f77Title()});await p.locator('#standalone-room').click();
  const root=p.locator('.f15-mp');assert.equal(await root.getAttribute('data-state'),'start');
  for(const id of ['roomHost74','roomInput74','roomJoin74','formations-mp-back']){assert.ok(await p.locator('#'+id).isVisible());const q=await p.locator('#'+id).boundingBox();assert.ok(q.height>=40&&q.x>=0&&q.x+q.width<=v.width+2,JSON.stringify({id,v,q}));}
  assert.equal(await p.locator('.f15-mp-art svg').count(),1);await p.screenshot({path:'recruit-multiplayer-'+v.width+'.png'});
  await p.locator('#roomInput74').fill('x');await p.locator('#roomJoin74').click();assert.match(await p.locator('#friendStatus52').textContent(),/six-character/);
  await p.evaluate(()=>{friend52={role:'host',stage74:'waiting',code74:'ABC123',status:'Room open. Waiting for your friend…',dc:null,pc:{close(){}}};friendMenu52()});
  assert.equal(await root.getAttribute('data-state'),'waiting');assert.equal(await p.locator('#roomCode74').inputValue(),'ABC123');
  assert.ok(await p.locator('#roomCopy74').isVisible()&&await p.locator('#roomShare74').isVisible());await p.screenshot({path:'recruit-room-'+v.width+'.png'});
  await p.locator('#roomCancel74').click();assert.equal(await root.getAttribute('data-state'),'start');
  await p.locator('.f15-mp-extra details').first().locator('summary').click();await p.locator('#roomManual74').click();assert.ok(await p.locator('#friendHost73').isVisible());assert.ok(await p.locator('.f15-mp-manual-back').isVisible());await p.locator('.f15-mp-manual-back').click();assert.equal(await root.getAttribute('data-state'),'start');
  await p.evaluate(()=>{friend52={role:'host',stage74:'connected',status:'Connected',dc:{readyState:'open',bufferedAmount:0},pc:{close(){}}};friendMenu52()});
  assert.equal(await root.getAttribute('data-state'),'connected');await p.locator('#standalone-room-back').click();assert.equal(await root.count(),0);assert.ok(await p.evaluate(()=>friendOpen52()));await p.evaluate(()=>{friend52=null;f77Title()});
 }
 await p.locator('#standalone-room').click();await p.locator('#formations-mp-back').click();assert.equal(await p.locator('.f15-mp').count(),0);assert.equal(errors.length,0,errors.join('\n'));
 console.log('Multiplayer Grove: four viewports, real input validation, waiting/cancel/manual/connected presentation with mock connection state, preserved back and connected main menu passed');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
