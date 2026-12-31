const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{















 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,key='formations:team-fight:cpu:v1',get=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),portrait=id=>page.locator('[data-ac="roster-unit"][data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();
 const choose=async(n)=>page.locator('[data-ac="team-choose"][data-size="'+n+'"]').tap();const size=async(n)=>page.locator('[data-ac-speed]').evaluate((e,n)=>{e.value=String(n);e.dispatchEvent(new Event('input',{bubbles:true}));},n);
 await choose(3);assert.equal(await act('team-pick').count(),20);assert.equal(await page.locator('.ac-passive-tag').count(),20);await pick(19).tap();await pick(20).tap();await size(150);await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 for(const [id,file] of [[39,'sprites/star'],[40,'flipped/decagon']]){assert.equal(await unit(id).count(),1);assert((await unit(id).locator('img').getAttribute('src')).includes(file));}
 const pt=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();return {x:b.x+b.width*x/100,y:b.y+b.height*y/100}};const center=async(id)=>{const b=await unit(id).boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2}};const cdp=await page.context().newCDPSession(page),touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});const quick=async(id)=>{const c=await center(id);await page.touchscreen.tap(c.x,c.y);await page.touchscreen.tap(c.x,c.y);};const aim=async(id,x,y)=>{const c=await center(id),f=await pt(x,y);await touch('touchStart',[{...c,id:1}]);await touch('touchStart',[{...c,id:1},{...f,id:2}]);await touch('touchEnd',[{...f,id:2}]);};
 await portrait(39).tap();assert((await act('attack').textContent()).includes('Meteor Dive'));assert((await act('defend').textContent()).includes('Last Shelter'));let m=await pt(15,60);await page.touchscreen.tap(m.x,m.y);await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="39"]').classList.contains('moving'),null,{timeout:5000});await quick(39);assert(await act('defend').isDisabled());assert((await unit(40).locator('.ac-hp em').getAttribute('title')).includes('6 HP'));assert(!await unit(39).locator('.ac-hp em').isVisible());await page.waitForTimeout(330);await aim(39,35,60);await page.locator('circle.ac-telegraph.side0').first().waitFor({state:'attached',timeout:2000});await touch('touchEnd',[]);await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.ac-unit[data-id="39"]').style.left)-35)<.3,null,{timeout:2500});await page.waitForTimeout(330);
 await portrait(40).tap();assert((await act('attack').textContent()).includes('Tenfold Burst'));assert((await act('defend').textContent()).includes('Last Stand Guard'));m=await pt(30,60);await page.touchscreen.tap(m.x,m.y);await page.waitForFunction(()=>!document.querySelector('.ac-unit[data-id="40"]').classList.contains('moving'),null,{timeout:5000});await aim(40,92,60);assert.equal(await page.locator('.ac-tenfold-preview.side0').count(),10);await touch('touchEnd',[]);await page.waitForFunction(()=>document.querySelectorAll('.ac-tenfold-shot.side0').length===10,null,{timeout:2000});await page.waitForTimeout(330);await act('menu').first().tap();await act('close').tap();
 await page.evaluate(k=>{const s=FormationsActionClocks290.create(23,{teamFight305:true,rules320:true,teamRoster310:[3,19,20],objective310:'capture',speed305:150,cpuSides:[]});s.units.forEach(u=>u.cooldowns.basic=99999);const star=s.units.find(u=>u.id===39),dec=s.units.find(u=>u.id===40);star.hp=50;star.y=60;dec.hp=40;localStorage.setItem(k,JSON.stringify(s));},key);await page.evaluate(()=>FormationsActionClocksUI290.open({archiveTeamFight:true}));await act('resume').tap();await portrait(39).tap();await quick(39);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).units.find(u=>u.id===40).shield?.amount===17,key,{timeout:2000});await page.waitForTimeout(330);await portrait(40).tap();await quick(40);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).units.find(u=>u.id===40).shield?.amount===21.5,key,{timeout:2000});assert((await unit(40).locator('.ac-hp em').getAttribute('title')).includes('21.5'));assert((await unit(40).locator('small').textContent()).includes('D+'));await page.close();
 }assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 all twenty classes; Star Meteor/Shelter and Decagon ten projected rays/ten actual traveling shots, missing-HP ally and personal white shields at150%.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
