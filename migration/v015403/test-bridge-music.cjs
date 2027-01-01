const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const stat=fs.statSync(f),range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);if(range){const start=+range[1],end=Math.min(stat.size-1,range[2]?+range[2]:stat.size-1);res.writeHead(206,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${stat.size}`,'Content-Length':end-start+1});fs.createReadStream(f,{start,end}).pipe(res);}else{res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Content-Length':stat.size,'Cache-Control':'no-store'});fs.createReadStream(f).pipe(res)}}catch{res.writeHead(404);res.end();}});

(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
for(const [w,h,mode] of [[390,844,'siege-solo378'],[844,390,'bridge-solo377']]){
 const page=await browser.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true,serviceWorkers:'block'}),url='http://127.0.0.1:'+server.address().port;const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();
 const regular=await page.evaluate(()=>({key:cabinetTheme137(),prefs:{...music313Prefs}}));assert.notEqual(regular.key,'bridge');
 await page.locator('[data-ac=bridge-menu378]').tap();await page.waitForFunction(()=>{const a=cabinetThemes137.bridge.media;return cabinetTheme137()==='bridge'&&a&&!a.paused&&a.readyState>=2&&a.currentTime>0.1},{},{timeout:15000});
 const info=await page.evaluate(()=>{const t=cabinetThemes137.bridge,a=t.media;return {duration:a.duration,loop:a.loop,src:a.currentSrc,active:Object.values(cabinetThemes137).filter(s=>s.media&&!s.media.paused).map(s=>s.src),mix:av.musicMix,master:av.volume,gain:t.gain?.gain.value}});assert(Math.abs(info.duration-62.424)<0.1,JSON.stringify(info));assert(info.loop&&info.src.endsWith('/watchful-span-bridge.mp3'));assert.deepEqual(info.active,['watchful-span-bridge.mp3']);
 console.log('PASS decoded actual MP3 looping in Bridge menu',w,h,JSON.stringify(info));
 await page.locator('[data-ac='+mode+']').tap();await page.locator('[data-ac=hero-pick376]').first().tap();const t=await page.evaluate(()=>cabinetThemes137.bridge.media.currentTime);await page.locator('[data-ac=hero-start376]').tap();await page.locator('#acBoard').waitFor();await page.waitForFunction(t=>cabinetTheme137()==='bridge'&&!cabinetThemes137.bridge.media.paused&&cabinetThemes137.bridge.media.currentTime>t,t);
 await page.evaluate(()=>{av.music=false;persistAV()});await page.waitForFunction(()=>cabinetThemes137.bridge.media.paused);assert.equal(await page.evaluate(()=>Object.values(cabinetThemes137).filter(s=>s.media&&!s.media.paused).length),0);
 await page.evaluate(()=>{av.music=true;av.musicMix=33;persistAV();unlockAudio()});await page.waitForFunction(()=>!cabinetThemes137.bridge.media.paused&&Math.abs(cabinetThemes137.bridge.gain.gain.value-.8*.33)<.03);
 await page.evaluate(()=>{av.musicMix=100;persistAV()});await page.waitForFunction(()=>Math.abs(cabinetThemes137.bridge.gain.gain.value-.8)<.03);
 // The UI's normal Menu action returns to Team Fight's setup, restoring the existing shared theme.
 const menu=page.locator('[data-ac=land-menu]');
 if(await menu.isVisible()){await menu.tap();await page.locator('[data-land-ac=menu]').tap();}else await page.locator('[data-ac=menu]:visible').first().tap();
 await page.waitForFunction(key=>cabinetTheme137()===key&&cabinetThemes137.bridge.media.paused,regular.key);
 assert.deepEqual(await page.evaluate(()=>({...music313Prefs})),regular.prefs);
 // Both private variants use the same song before connection; no new global default is created.
 await page.locator('[data-ac=bridge-menu378]').tap();
 await page.locator('[data-ac=siege-friend378]').tap();await page.waitForFunction(()=>cabinetTheme137()==='bridge'&&!cabinetThemes137.bridge.media.paused);
 const back=page.locator('[data-ac=friend-back375]');await back.tap();await page.waitForFunction(()=>cabinetTheme137()!=='bridge'&&cabinetThemes137.bridge.media.paused);
 assert.deepEqual(errors,[]);console.log('PASS actual solo match, volume and mute, private menu, return previous theme',w,h,mode);await page.close();
}
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
