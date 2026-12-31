const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{













 const errors=[];for(const width of [320,390]){
 const page=await browser.newPage({viewport:{width,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]'),unit=id=>page.locator('.ac-unit[data-id="'+id+'"]'),portrait=id=>page.locator('[data-ac="roster-unit"][data-id="'+id+'"]'),pick=n=>page.locator('[data-ac="team-pick"][data-shape="'+n+'"]');
 await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();
 const choose=async(n)=>page.locator('[data-ac="team-choose"][data-size="'+n+'"]').tap();const size=async(n)=>page.locator('[data-ac-speed]').evaluate((e,n)=>{e.value=String(n);e.dispatchEvent(new Event('input',{bubbles:true}));},n);
 await choose(3);assert.equal(await act('team-pick').count(),20);assert.equal(await page.locator('.ac-passive-tag').count(),20);await pick(13).tap();await pick(14).tap();await pick(15).tap();await size(150);assert.equal(await act('team-start').isDisabled(),false);await act('menu').tap();await act('practice-new').tap();if(await act('orientation-portrait').count())await act('orientation-portrait').tap();
 for(const [id,file] of [[33,'lens'],[34,'inverted-triangle'],[35,'diamond']]){assert.equal(await unit(id).count(),1);assert((await unit(id).locator('img').getAttribute('src')).includes('flipped/'+file));}
 const pt=async(x,y)=>{const b=await page.locator('#acBoard').boundingBox();return {x:b.x+b.width*x/100,y:b.y+b.height*y/100}};const center=async(id)=>{const b=await unit(id).boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2}};const cdp=await page.context().newCDPSession(page),touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});const move=async(id,x,y)=>{await portrait(id).tap();const m=await pt(x,y);await page.touchscreen.tap(m.x,m.y);await page.waitForFunction(id=>!document.querySelector('.ac-unit[data-id="'+id+'"]').classList.contains('moving'),id,{timeout:10000});};const quick=async(id)=>{const c=await center(id);await touch('touchStart',[{...c,id:1}]);await touch('touchEnd',[]);await touch('touchStart',[{...c,id:1}]);await touch('touchEnd',[]);};const aim=async(id,x,y)=>{const c=await center(id),f=await pt(x,y);await touch('touchStart',[{...c,id:1}]);await touch('touchStart',[{...c,id:1},{...f,id:2}]);await touch('touchEnd',[{...f,id:2}]);};
 await move(33,45,27);await act('defend').tap();const expose=await pt(60,27);await page.touchscreen.tap(expose.x,expose.y);assert(await act('defend').isDisabled());assert((await unit(43).locator('small').textContent()).includes('!'));await page.waitForTimeout(330);await act('attack').tap();const beam=await pt(95,27);await page.touchscreen.tap(beam.x,beam.y);await page.locator('.ac-telegraph.side0').first().waitFor({state:'attached',timeout:2000});assert(await act('attack').isDisabled());await page.waitForTimeout(850);
 await move(34,15,63);await quick(34);await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.ac-unit[data-id="34"]').style.top)-73)<.3,null,{timeout:3000});assert((await unit(35).locator('.ac-hp em').getAttribute('title')).includes('30'));await page.waitForTimeout(330);await portrait(34).tap();await aim(34,55,73);await page.locator('.ac-support-shot328.side0').waitFor({state:'attached',timeout:3000});await touch('touchEnd',[]);assert(await act('attack').isDisabled());await page.waitForTimeout(340);
    await move(35,22,73);await portrait(35).tap();assert((await unit(35).locator('.ac-hp em').getAttribute('title')).includes('12')||(await unit(35).locator('.ac-hp em').getAttribute('title')).includes('30'));await quick(35);assert(await act('defend').isDisabled());assert((await unit(35).locator('.ac-hp em').getAttribute('title')).includes('30'));await page.waitForTimeout(330);await aim(35,30,73);await page.locator('circle.ac-telegraph.side0').first().waitFor({state:'attached',timeout:2000});await touch('touchEnd',[]);await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.ac-unit[data-id="35"]').style.left)-30)<.5,null,{timeout:2500});await page.close();
 }assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 fifteen classes, correct flipped assets, Lens exposure/beam, Inverted Guardian Dash and Sanctuary Bolt, Diamond white absorb and projected leap at150%.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
