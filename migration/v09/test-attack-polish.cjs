const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 const res=await p.evaluate(()=>{
  av.sfx=false;av.motion=true;
  const unit=(s,c)=>f171Unit(s,c,1,1),fight=f172Fight([unit(1,0),unit(2,6),unit(7,3)],[unit(4,1),unit(5,7),unit(9,5)],101);
  const data=JSON.stringify(fight);
  f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,architects06:false});
  f77Panel('<div class="f86 f86battle" style="height:80dvh"><div id="f77battle"></div></div>');
  const root=document.getElementById('f77battle'),frame=fight.frames[0],from=frame.b[0][0].id,to=frame.b[1][0].id;
  const rows=[];
  for(let c=1;c<=10;c++)for(const flip of [false,true]){
   f78BattleDraw(root,frame,0);const arena=root.querySelector('.f78arena');
   const u={...frame.b[0][0],sh:F83_CORNERS.indexOf(c),flip245:flip};arena.p292Units.set(String(from),u);
   const e={kind:'attack',side:0,from,to,sh:u.sh,co:0,name:'Test',damage:10,counter:0};
   f78BattleFX(root,e,250);
   const layer=arena.querySelector('.f13-attack-layer');
   rows.push({c,flip,style:layer?.dataset.style,role:layer?.dataset.role,old:arena.querySelectorAll('.f78projectile').length,contact:arena.querySelectorAll('.f13-impact').length});
  }
  window.f13Fixture={frame,e:{kind:'attack',side:0,from,to,sh:0,co:0,name:'Test',damage:0,counter:0}};
  f78BattleDraw(root,frame,0);f78BattleFX(root,f13Fixture.e,250);
  return {rows,unchanged:JSON.stringify(fight)===data,block:!!root.querySelector('.f13-block-contact')};
 });
 assert.equal(new Set(res.rows.map(x=>x.style)).size,10);
 assert.ok(res.rows.every(x=>x.old===0&&x.contact===1&&x.role===((x.c===10||x.c%2===1)!==x.flip?'offense':'defense')),JSON.stringify(res));
 assert.ok(res.unchanged&&res.block);
 await p.screenshot({path:'recruit-modern-attack.png'});
 await p.emulateMedia({reducedMotion:'reduce'});await p.evaluate(()=>{const r=document.getElementById('f77battle');f78BattleDraw(r,f13Fixture.frame,0);f78BattleFX(r,f13Fixture.e,250)});
 assert.equal(await p.locator('.f13-attack-layer').count(),0);
 console.log('Attack polish: 10 motion styles, 20 standard/flipped profiles, no generic projectiles, one contact per recorded strike, block and reduced motion; replay unchanged');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
