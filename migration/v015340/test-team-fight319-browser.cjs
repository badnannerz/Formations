const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{














 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,key='formations:team-fight:cpu:v1',get=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),portrait=id=>page.locator('[data-ac="roster-unit"][data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();
 const choose=async(n)=>page.locator('[data-ac="team-choose"][data-size="'+n+'"]').tap();const size=async(n)=>page.locator('[data-ac-speed]').evaluate((e,n)=>{e.value=String(n);e.dispatchEvent(new Event('input',{bubbles:true}));},n);
 await choose(3);assert.equal(await act('team-pick').count(),20);assert.equal(await page.locator('.ac-passive-tag').count(),20);await pick(16).tap();await pick(17).tap();await pick(18).tap();await size(150);await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 for(const [id,file] of [[36,'shield'],[37,'four-point-star'],[38,'crown']]){assert.equal(await unit(id).count(),1);assert((await unit(id).locator('img').getAttribute('src')).includes('flipped/'+file));}
 const pt=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();return {x:b.x+b.width*x/100,y:b.y+b.height*y/100}};const center=async(id)=>{const b=await unit(id).boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2}};const cdp=await page.context().newCDPSession(page),touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});const quick=async(id)=>{const c=await center(id);await page.touchscreen.tap(c.x,c.y);await page.touchscreen.tap(c.x,c.y);};const aim=async(id,x,y)=>{const c=await center(id),f=await pt(x,y);await touch('touchStart',[{...c,id:1}]);await touch('touchStart',[{...c,id:1},{...f,id:2}]);await touch('touchEnd',[{...f,id:2}]);};
 await portrait(36).tap();assert((await act('attack').textContent()).includes('Shield Shove'));assert((await act('defend').textContent()).includes('Projectile Guard'));await quick(36);assert(await unit(36).evaluate(e=>e.classList.contains('projectile-guard')));assert(await act('defend').isDisabled());await page.waitForTimeout(330);await aim(36,80,27);await page.locator('.ac-telegraph.side0').first().waitFor({state:'attached',timeout:2000});await touch('touchEnd',[]);assert(await act('attack').isDisabled());await page.waitForTimeout(400);
 await portrait(37).tap();assert((await act('attack').textContent()).includes('Spike Field'));await quick(37);assert(await unit(37).evaluate(e=>e.classList.contains('reflecting')));await page.waitForTimeout(330);await aim(37,34,50);await touch('touchEnd',[]);await page.locator('circle.ac-spike-field.side0').waitFor({timeout:2000});assert(await act('attack').isDisabled());await page.waitForTimeout(330);
 await portrait(38).tap();assert((await act('attack').textContent()).includes('Royal Swap'));await act('attack').tap();assert(await unit(37).evaluate(e=>e.classList.contains('heal-target')));await portrait(37).tap();await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.ac-unit[data-id="38"]').style.top)-50)<.1);assert(Math.abs(parseFloat(await unit(37).evaluate(e=>e.style.top))-73)<.1);assert(await act('attack').isDisabled());await act('menu').first().tap();await act('close').tap();
 await page.evaluate(k=>{const s=FormationsActionClocks290.create(23,{teamFight305:true,rules319:true,teamRoster310:[16,17,18],objective310:'capture',speed305:150,cpuSides:[]});s.units.forEach(u=>u.cooldowns.basic=99999);s.units.find(u=>u.id===37).hp=40;localStorage.setItem(k,JSON.stringify(s));},key);await page.evaluate(()=>FormationsActionClocksUI290.open({archiveTeamFight:true}));await act('resume').tap();await portrait(38).tap();await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).units.find(u=>u.id===37).shield?.amount===6,key,{timeout:2000});await quick(38);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).units.find(u=>u.id===37).shield?.amount===24,key,{timeout:2000});assert.equal(await unit(37).locator('.ac-hp em').isVisible(),true);assert((await unit(37).locator('.ac-hp em').getAttribute('title')).includes('24'));await page.close();
 }assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 eighteen classes, correct flipped Shield/Four-point/Crown art, projectile guard and projected shove, reflect and spike field, ally swap and passive/active royal shields at150%.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
