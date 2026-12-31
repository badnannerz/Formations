const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{




 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,key='formations:team-fight:cpu:v1',get=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),portrait=id=>page.locator('[data-ac="roster-unit"][data-id="'+id+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);
 await page.evaluate(k=>{const s=FormationsActionClocks290.create(4,{teamFight305:true,rules306:true,speed305:200,cpuSides:[]});s.units.forEach(u=>u.cooldowns.basic=99999);s.units[0].x=63;s.units[1].x=75;s.units[1].y=27;localStorage.setItem(k,JSON.stringify(s));},key);
 await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.evaluate(()=>FormationsActionClocksUI290.open({archiveTeamFight:true}));await act('resume').tap();let s=await get();assert(s.rules308);assert.equal(s.speed305,200);const cdp=await page.context().newCDPSession(page);const pt=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();return {x:b.x+b.width*x/100,y:b.y+b.height*y/100}};const drag=async(x,y,dx,dy)=>{const a=await pt(x,y),b=await pt(dx,dy);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...a,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...b,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});};
 await drag(63,27,85,27);await page.waitForFunction(k=>{const s=JSON.parse(localStorage.getItem(k));return !s.units[0].moving&&Math.abs(s.units[0].x-85)<.3},key,{timeout:5000});s=await get();assert(Math.abs(s.units[0].x-s.units[3].x)<.3);
 await drag(85,27,75,27);await page.waitForFunction(k=>{const s=JSON.parse(localStorage.getItem(k));return !s.units[0].moving&&Math.abs(s.units[0].x-75)<.3},key,{timeout:5000});s=await get();assert(Math.abs(s.units[0].x-s.units[1].x)<.3);
 await portrait(2).tap();assert.equal(await portrait(2).getAttribute('aria-pressed'),'true');assert.equal(await unit(2).evaluate(e=>e.classList.contains('selected')),true);assert.equal(await portrait(1).getAttribute('aria-pressed'),'false');
 await portrait(1).tap();assert.equal(await portrait(1).getAttribute('aria-pressed'),'true');await act('attack').tap();s=await get();assert(s.units[0].cooldowns.attack>s.time);
 await act('menu').tap();await act('resume').tap();s=await get();assert(s.rules308&&Math.abs(s.units[0].x-s.units[1].x)<.3);assert(await page.locator('.ac-basic-range[r="14"]').count()===2);await page.close();
 }assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 old .306 save migrated, drag through friendly to exact enemy, stack on ally, select either via roster portraits and cast, resume overlap.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
