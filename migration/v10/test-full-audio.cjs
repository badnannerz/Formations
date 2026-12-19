const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});try{
 const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 await p.evaluate(()=>{av.sfx=true;av.music=false;av.volume=60;av.effectsMix=100;persistAV();unlockAudio();FormationsFullAudio.warm();});
 await p.waitForFunction(()=>FormationsFullAudio.diagnostics().running&&FormationsFullAudio.diagnostics().decoded>=8);
 await p.evaluate(()=>{document.documentElement.dataset.r320Arena='grove';f77Start('cpu',{shapes:3,arena:4,hp:100,architects06:false});});
 const legend=p.locator('#f06-legend');if(await legend.isVisible())await legend.locator('[data-close]').click();
 await p.waitForFunction(()=>getComputedStyle(document.getElementById('panel')).backgroundImage.includes('data:image/svg+xml'));
 const stable=await p.evaluate(()=>{const panel=document.getElementById('panel'),art=getComputedStyle(panel).backgroundImage;const g=f77.g,q=g.p[0];q.gold=100;f77Render();const ids=q.shop.map(u=>u.id);const out=[];for(const m of [{act:'tier'},{act:'freeze'},{act:'freeze'},{act:'buy',i:0},{act:'roll'}]){const ok=f86Send(m);out.push({act:m.act,ok,same:art===getComputedStyle(panel).backgroundImage,connected:!panel.querySelector('.r322-grove-art')});}return {out,ids};});
 assert.ok(stable.out.every(x=>x.same&&x.connected&&x.ok),JSON.stringify(stable));
 await p.waitForTimeout(110);await p.evaluate(()=>{const a=ac.createAnalyser();a.fftSize=2048;sfxBus.connect(a);window.f16Analyser=a;FormationsFullAudio.preview('tier');});
 await p.waitForTimeout(55);
 const peak=await p.evaluate(()=>{const a=f16Analyser,x=new Float32Array(a.fftSize);a.getFloatTimeDomainData(x);return Math.max(...x.map(Math.abs));});assert.ok(peak>.001,'No SFX bus signal: '+peak);
 const data=await p.evaluate(()=>{const unit=(s,c)=>f171Unit(s,c,1,1),fight=f172Fight([unit(1,0),unit(2,6),unit(7,3)],[unit(4,1),unit(5,7),unit(9,5)],101);f77Panel('<div class="f86 f86battle" style="height:80dvh"><div id="f77battle"></div></div>');const root=document.getElementById('f77battle'),frame=fight.frames[0];f78BattleDraw(root,frame,0);const e={kind:'attack',side:0,from:frame.b[0][0].id,to:frame.b[1][0].id,sh:0,co:0,name:'Test',damage:10,counter:2,killed:1,support:[{id:frame.b[0][0].id,heal:3}]};f78BattleFX(root,e,250);return FormationsFullAudio.diagnostics();});
 for(const k of ['tier','freeze','unfreeze','roll','attack','counter','ko','heal'])assert.ok(data.counts[k]>0,JSON.stringify(data));
 assert.ok(data.sample>0);await p.evaluate(()=>{av.sfx=false;persistAV();});const before=await p.evaluate(()=>FormationsFullAudio.diagnostics().sample+FormationsFullAudio.diagnostics().fallback);await p.evaluate(()=>FormationsFullAudio.preview('tier'));assert.equal(await p.evaluate(()=>FormationsFullAudio.diagnostics().sample+FormationsFullAudio.diagnostics().fallback),before);
 assert.equal(errors.length,0,errors.join('\n'));console.log('Static Grove panel background across accepted tier/freeze/buy/roll actions; real SFX bus signal, decoded sample playback, battle outcome/upgrade cues and mute passed.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
