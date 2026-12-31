const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{

















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await page.locator('[data-ac="team-choose"][data-size="3"]').tap();await pick(18).tap();await page.locator('[data-ac-speed]').evaluate(e=>{e.value='75';e.dispatchEvent(new Event('input',{bubbles:true}));});await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 await page.locator('[data-ac="roster-unit"][data-id="38"]').tap();assert((await act('attack').textContent()).includes('Swap'));assert((await act('defend').textContent()).includes('Shield'));assert((await page.locator('#acDetails').textContent()).includes('every 2s'));assert.equal(await page.locator('.ac-crown-zone325.side0[r="12"]').count(),1);const box=await page.locator('#acBoard').boundingBox();const b=await unit(38).boundingBox();const y=(b.y+b.height/2-box.y)/box.height*100;const x=box.x+box.width*.52;await page.touchscreen.tap(x,box.y+box.height*y/100);
 await page.locator('.ac-crown-pulse325.side0').first().waitFor({state:'attached',timeout:20000});assert.equal(await page.locator('.ac-crown-zone325.side0[r="12"]').count(),1);await act('menu').first().tap();await act('close').tap();await page.evaluate(()=>{const k='formations:team-fight:cpu:v1',s=FormationsActionClocks290.create(325,{teamFight305:true,rules325:true,teamRoster310:[18],enemyRoster321:[3],cpuSides:[]});s.units.forEach(u=>{u.x=50;u.y=50;u.cooldowns.basic=99999;});localStorage.setItem(k,JSON.stringify(s));FormationsActionClocksUI290.open({archiveTeamFight:true});});await act('resume').tap();const markers=await page.locator('.ac-unit').evaluateAll(es=>es.map(e=>{const c=getComputedStyle(e,'::after');return {color:c.backgroundColor,left:c.left,pointer:c.pointerEvents};}));assert.equal(markers.length,2);assert.deepEqual(markers.map(x=>x.color),['rgb(70, 213, 255)','rgb(255, 96, 79)']);assert.notEqual(markers[0].left,markers[1].left);assert(markers.every(x=>x.pointer==='none'));await page.screenshot({path:'/tmp/team-fight325-overlap-'+width+'.png'});await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS 320/390 fresh Crown passive aura radius12 and visible two-second pulse; swap and shield active buttons retained.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
