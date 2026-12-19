const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const url=process.argv[2]||'http://127.0.0.1:8765/';
 await p.goto(url,{waitUntil:'load'});await p.waitForSelector('.r315-ver');
 assert.equal(await p.locator('.r315-ver').textContent(),'v0.10.4');assert.equal(await p.title(),'Formations v0.10.4');
 for(const vp of [{width:390,height:844},{width:792,height:360}]){
 await p.setViewportSize(vp);await p.evaluate(()=>{av.sfx=false;document.documentElement.dataset.r320Arena='grove';if(f77)f77Stop();f77Start('cpu',{shapes:3,arena:4,hp:100,architects06:false});});
 const l=p.locator('#f06-legend');if(await l.isVisible())await l.locator('[data-close]').click();
 const initial=await p.evaluate(()=>getComputedStyle(document.getElementById('panel')).backgroundImage);assert.ok(initial.includes('data:image/svg+xml'),initial);
 const result=await p.evaluate(async()=>{
 const panel=document.getElementById('panel'),original=getComputedStyle(panel).backgroundImage,g=f77.g,q=g.p[0];
 q.gold=100;q.tier=2;q.board=[{...f77Unit(g,1),sh:F83_CORNERS.indexOf(4),co:0}];f77Render();
 const rows=[],check=()=>({background:getComputedStyle(panel).backgroundImage===original,live:panel.querySelectorAll('.r322-grove-art').length});
 for(const m of [{act:'tier'},{act:'freeze'},{act:'freeze'},{act:'roll'},{act:'adjustshape',z:'party',i:0,delta:1,unit:q.board[0].id,stance:!!q.flip245,shape:q.board[0].sh}]){
  const ok=f86Send(m);await new Promise(requestAnimationFrame);rows.push({act:m.act,ok,...check()});
 }
 // Test actual merge using the same action and scope as the army merge control.
 q.board=[{...f77Unit(g,1),sh:F83_CORNERS.indexOf(1),co:0},{...f77Unit(g,1),sh:F83_CORNERS.indexOf(2),co:0}];q.gold=100;f77Render();
 const merge=f86Send({act:'partycombine',i:0,j:1,op:'add',scope:'shape'});await new Promise(requestAnimationFrame);rows.push({act:'merge',ok:merge,...check()});
 return rows;
 });
 assert.ok(result.every(x=>x.background&&x.live===0),JSON.stringify(result));assert.ok(result.filter(x=>x.act!=='merge').every(x=>x.ok),JSON.stringify(result));
 await p.screenshot({path:'recruit-static-grove-'+vp.width+'.png',animations:'disabled'});
 }
 assert.equal(errors.length,0,errors.join('\n'));console.log('Static Grove/version: correct visible build v0.10.4, no live art layer, background unchanged through tier/freeze/roll/add and merge attempt on two viewports.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
