const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsRewardAudio);
 const names=await page.evaluate(()=>FormationsRewardAudio.names);assert.equal(names.length,13);
 for(const n of names){const r=await page.request.get('http://127.0.0.1:8765/sfx/reward/'+n+'.wav');assert.equal(r.status(),200);const b=await r.body();assert.equal(b.toString('ascii',0,4),'RIFF');assert.ok(b.length>90000);}
 const result=await page.evaluate(()=>{
  av.sfx=false;
  f77Start('cpu',{shapes:3,arena:4,hp:100,difficulty:0,architects06:false});
  const p=f77.g.p[0];p.gold=30;p.tier=6;p.board=[{...f77Unit(f77.g,1),sh:F83_CORNERS.indexOf(4),co:0}];f77Render();
  const choices=[];
  for(const k of ['merge','add','trim','split']){f91Mode(k);choices.push(FormationsRewardAudio.last().name);}
  const u=p.board[0];const ok=f86Send({act:'adjustshape',z:'party',i:0,delta:1,unit:u.id,stance:!!p.flip245,shape:u.sh});
  const after=FormationsRewardAudio.last().name,shape=p.board[0].sh;
  const fail=f86Send({act:'adjustshape',z:'party',i:0,delta:1,unit:-1,stance:!!p.flip245,shape});
  return {choices,ok,after,fail,last:FormationsRewardAudio.last().name,shape,expected:F83_CORNERS.indexOf(5),classification:[{act:'partycombine'},{act:'colorsplit'},{act:'adjustshape',delta:-1},{act:'architectpower'}].map(FormationsRewardAudio.classify)};
 });
 assert.deepEqual(result.choices,['select-merge','select-add','select-trim','select-split']);
 assert.equal(result.ok,true,JSON.stringify(result));assert.equal(result.shape,result.expected);assert.equal(result.after,'add');assert.equal(result.fail,false);assert.equal(result.last,'add');
 assert.deepEqual(result.classification,['merge','split','trim','architect']);
 assert.equal(errors.length,0,errors.join('\n'));
 console.log('Reward feedback: 13 WAV files, four distinct tool selections, accepted add, rejected stale action, action mappings, no page errors passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
