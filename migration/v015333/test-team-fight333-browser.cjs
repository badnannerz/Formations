const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{





















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();await act('practice-choose').tap();await page.locator('[data-ac="practice-pick"][data-shape="1"]').tap();await page.locator('[data-ac-speed]').evaluate(e=>{e.value='150';e.dispatchEvent(new Event('input',{bubbles:true}));});await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 const box=await page.locator('#acBoard').boundingBox(),point=(x,y)=>({x:box.x+box.width*x/100,y:box.y+box.height*y/100});const tap=async(x,y)=>{const p=point(x,y);await page.touchscreen.tap(p.x,p.y);};const move=async(x,y)=>{await tap(x,y);await page.waitForFunction(([x,y])=>{const u=document.querySelector('.ac-unit.side0');return Math.abs(parseFloat(u.style.left)-x)<.25&&Math.abs(parseFloat(u.style.top)-y)<.25&&!u.classList.contains('moving');},[x,y],{timeout:10000});};
 await move(38.5,50);assert.equal(await page.locator('.ac-basic-range.side0').getAttribute('r'),'14');assert.equal(await page.locator('.ac-body-contact333.in-range').count(),0);await page.waitForTimeout(1200);assert((await unit(12).locator('small').textContent()).includes('90'));const cdp=await page.context().newCDPSession(page),start=point(38.5,50),end=point(42.6,50);await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{...start,id:1}]});await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{...end,id:1}]});await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector(".ac-unit.side0").style.left)-42.6)<.25&&!document.querySelector(".ac-unit.side0").classList.contains("moving"),null,{timeout:5000});await page.locator('.ac-body-contact333.in-range').first().waitFor({state:'attached'});assert.equal(await page.locator('.ac-body-contact333.in-range').first().getAttribute('r'),'3.5');await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="12"] small').textContent.includes('90'),null,{timeout:4000});await page.screenshot({path:'/tmp/team-range333-'+width+'.png'});
 await act('practice-change').tap();await page.locator('[data-ac="practice-pick"][data-shape="8"]').tap();await act('practice-start').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();await move(30.6,50);await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="12"] small').textContent.includes('90'),null,{timeout:4000});assert(Number(await page.locator('.ac-basic-range.side0').getAttribute('r'))>26);await act('menu').first().tap();await act('close').tap();
 // Reproduce old mismatch at exact body tangent using an unmodified prior rule marker and actual UI.
 await page.evaluate(()=>{const k='formations:team-fight:practice:v1',s=FormationsActionClocks290.create(332,{teamFight305:true,rules332:true,rules329:true,soloPractice329:true,practice293:true,teamRoster310:[1]});s.units[0].x=42.5;s.units[0].y=50;localStorage.setItem(k,JSON.stringify(s));FormationsActionClocksUI290.open({archiveTeamFight:true});});await act('practice-resume').tap();assert.equal(await page.locator('.ac-basic-range.side0').getAttribute('r'),'14');await page.waitForTimeout(1400);assert((await unit(12).locator('small').textContent()).includes('90'));await page.screenshot({path:'/tmp/team-range332-old-'+width+'.png'});await act('menu').first().tap();await act('close').tap();
 // Internal fixture with actual enemy art and exact tangent, frozen CPU; new user path was exercised above.
 await page.evaluate(()=>{const k='formations:team-fight:cpu:v1',s=FormationsActionClocks290.create(333,{teamFight305:true,rules333:true,teamRoster310:[1],enemyRoster321:[3],cpuSides:[]});s.units[0].x=40;s.units[0].y=50;s.units[1].x=58;s.units[1].y=50;s.units[1].cooldowns.basic=99999;localStorage.setItem(k,JSON.stringify(s));FormationsActionClocksUI290.open({archiveTeamFight:true});});await act('resume').tap();assert.equal(await page.locator('.ac-body-contact333.in-range').count(),1);await page.waitForFunction(()=>!document.querySelector('.ac-unit.side1 small').textContent.includes('100'),null,{timeout:4000});await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS 320/390 body-edge contact ring unchanged, no auto outside, Circle edge and Lightning instant at edge damage, dynamic ring, real enemy exact tangent damage.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
