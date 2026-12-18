const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'no-preference'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsCombatReadability);
 const result=await page.evaluate(()=>{
  av.sfx=false;
  const unit=(s,c)=>f171Unit(s,c,1,1),a=[unit(1,0),unit(2,6),unit(7,3)],b=[unit(4,1),unit(5,7),unit(9,5)];
  const fight=f172Fight(a,b,101),copy=JSON.stringify(fight);
  f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,architects06:false});
  f77Panel('<div class="f86 f86battle" style="height:80dvh"><div id="f77battle"></div></div>');
  const root=document.getElementById('f77battle'),frame=fight.frames[0];f78BattleDraw(root,frame,0);
  const first=frame.b[0][0].id,second=frame.b[1][0].id,third=frame.b[1][1].id;
  const events=[
   {kind:'attack',side:0,from:first,to:second,sh:0,co:0,name:'Test attack',damage:12.3,counter:4.5,extra:[{id:third,damage:2,killed:0}],support:[{id:first,heal:3}],killed:0},
   {kind:'attack',side:0,from:first,to:second,sh:0,co:0,name:'Test block',damage:0,counter:0,blockedCounter:5},
   {kind:'attack',side:0,from:first,to:second,sh:0,co:0,name:'Test KO',damage:28,killed:1,counter:0},
   {kind:'support',support:[{id:first,revived:true},{id:second,buff:2}]}
  ];
  const rows=[];
  for(const e of events){f78BattleDraw(root,frame,0);f78BattleFX(root,e,250);rows.push([...root.querySelectorAll('.f10-result')].map(x=>x.textContent));}
  f78BattleDraw(root,frame,0);f78BattleFX(root,events[0],250);
  const bars=root.querySelectorAll('.f10-unit-health').length;
  window.f10Fixture={frame,e:events[0]};
  return {rows,bars,unchanged:copy===JSON.stringify(fight),frames:fight.frames.length};
 });
 assert.ok(result.rows[0].includes('−12.3')&&result.rows[0].includes('↩ −4.5')&&result.rows[0].includes('−2')&&result.rows[0].includes('+3'),JSON.stringify(result));
 assert.ok(result.rows[1].includes('BLOCK')&&result.rows[1].includes('↩ BLOCK'));
 assert.ok(result.rows[2].includes('KO')&&result.rows[2].includes('−28'));
 assert.ok(result.rows[3].includes('REVIVE')&&result.rows[3].includes('BUFF'));
 assert.equal(result.bars,6);assert.ok(result.unchanged&&result.frames>1);
 for(const v of [{width:390,height:844},{width:792,height:360},{width:1280,height:720}]){
  await page.setViewportSize(v);await page.evaluate(()=>{const r=document.getElementById('f77battle');f78BattleDraw(r,f10Fixture.frame,0);f78BattleFX(r,f10Fixture.e,250);});
  await page.screenshot({path:'recruit-combat-'+v.width+'.png',animations:'disabled'});
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.evaluate(()=>{const r=document.getElementById('f77battle');f78BattleDraw(r,f10Fixture.frame,0);f78BattleFX(r,f10Fixture.e,250);});
 assert.equal(await page.locator('.f10-result').first().evaluate(e=>getComputedStyle(e).animationName),'none');
 assert.equal(errors.length,0,errors.join('\n'));
 console.log('Combat readability: real seeded fight, immutable recording, damage/counter/splash/healing/block/KO/revive/buff, six health meters, three viewport screenshots and reduced motion passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
