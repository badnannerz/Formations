const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 for(const vp of [{width:390,height:844},{width:792,height:360}]){
  await p.setViewportSize(vp);
  const result=await p.evaluate(()=>{
   av.sfx=false;av.motion=true;const unit=(s,c)=>f171Unit(s,c,1,1),fight=f172Fight([unit(1,0),unit(2,6),unit(7,3)],[unit(4,1),unit(5,7),unit(9,5)],101);
   f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,architects06:false});
   f77Panel('<div class="f86 f86battle" style="height:80dvh"><div id="f77battle"></div></div>');
   const root=document.getElementById('f77battle'),frame=fight.frames[0],from=frame.b[0][0].id,to=frame.b[1][0].id;
   const e={kind:'attack',side:0,from,to,sh:0,co:0,name:'Test',damage:10,counter:0};
   const tiles=()=>[from,to].map(id=>root.querySelector('[data-unit="'+id+'"]'));
   const bg=t=>{const s=getComputedStyle(t);return [s.backgroundColor,s.backgroundImage]};
   const rows=[];
   for(const theme of ['original','grove','journey-grove']){
    document.documentElement.dataset.r320Arena=theme==='grove'?'grove':'original';
    root.parentElement.classList.toggle('j294-match',theme==='journey-grove');root.parentElement.classList.toggle('j295-grove',theme==='journey-grove');
    f78BattleDraw(root,frame,0);const before=tiles().map(bg);
    f78BattleFX(root,e,300);const after=tiles().map(bg),classes=tiles().map(t=>t.className);
    const outlines=tiles().map(t=>getComputedStyle(t).outlineColor);
    rows.push({theme,before,after,classes,outlines,outlineStyles:tiles().map(t=>getComputedStyle(t).outlineStyle),impact:!!root.querySelector('.f13-attack-layer'),label:!!root.querySelector('.f10-hit')});
   }
   return rows;
  });
  for(const x of result){assert.ok(x.impact&&x.label,JSON.stringify(x));if(x.theme!=='original'){assert.deepEqual(x.before,x.after,JSON.stringify(x));assert.ok(x.after.every(a=>a[1]==='none'),JSON.stringify(x));assert.ok(x.outlines.every((_,i)=>x.outlineStyles[i]==='none'),JSON.stringify(x));}else {assert.deepEqual(x.before,x.after,JSON.stringify(x));assert.ok(x.outlineStyles.every(s=>s==='none'),JSON.stringify(x));}}
  await p.screenshot({path:'recruit-grove-combat-'+vp.width+'.png'});
 }
 console.log('Grove combat background: stable idle/attack/target surfaces in Arena and Journey, both theme surfaces with no card outlines, attack trails and damage labels preserved on both viewports.');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
