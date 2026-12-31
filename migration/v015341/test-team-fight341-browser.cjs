const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{























 const errors=[];for(const [width,height] of [[844,390],[915,412],[320,720],[390,844]]){
 const wide=width>height,page=await browser.newPage({viewport:{width,height},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>{Object.defineProperty(screen.orientation,'lock',{value:()=>Promise.reject(Error('unsupported test lock')),configurable:true});});
 const url='http://127.0.0.1:'+server.address().port,act=k=>page.locator('[data-ac="'+k+'"]');await page.goto(url);await page.waitForFunction(()=>window.FormationsActionClocksUI290&&window.FormationsActionClocks290);await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Team Fight',exact:true}).tap();
 const root=page.locator('#actionClocks290'),side=page.locator('.ac-setup-side341'),roster=page.locator('.ac-setup-roster341');const box=async e=>await e.boundingBox(),onScreen=async e=>{const b=await box(e);assert(b&&b.y>=0&&b.y+b.height<=height+1,JSON.stringify(b));};
 if(wide){await onScreen(act('practice-choose'));const a=await box(side),b=await box(roster);assert(b.x>a.x+a.width-1);assert(await root.evaluate(e=>e.scrollHeight<=e.clientHeight+1));await page.screenshot({path:'/tmp/team341-home-'+width+'.png'});}
 await page.locator('[data-ac="objective"][data-mode="capture"]').tap();await page.locator('[data-ac-capture-time]').evaluate(e=>{e.value='35';e.dispatchEvent(new Event('input',{bubbles:true}));});await page.locator('[data-ac="team-choose"][data-size="3"]').tap();assert.equal(await act('team-pick').count(),20);assert.equal(await page.locator('.ac-role321').count(),4);assert.equal(await page.locator('[data-ac-capture-time]').inputValue(),'35');assert.equal(await act('team-side').count(),2);
 if(wide){await onScreen(act('team-start'));await onScreen(act('team-side').first());const settings=page.locator('.ac-setup-settings341');assert(await settings.evaluate(e=>e.scrollHeight<=e.clientHeight+1),await settings.evaluate(e=>JSON.stringify({scroll:e.scrollHeight,client:e.clientHeight})));assert(await root.evaluate(e=>e.scrollHeight<=e.clientHeight+1));assert(await roster.evaluate(e=>e.scrollWidth<=e.clientWidth+1));await page.screenshot({path:'/tmp/team341-roster-'+width+'.png'});}
 await page.locator('[data-ac=team-side][data-side="1"]').tap();await page.locator('[data-ac=team-pick][data-shape="20"]').tap();assert.equal(await page.locator('[data-ac=team-side][data-side="1"] img[alt="Decagon"]').count(),1);assert.equal(await page.locator('[data-ac=team-side][data-side="0"] img[alt="Decagon"]').count(),0);await page.locator('[data-ac=team-side][data-side="0"]').tap();await page.locator('[data-ac=team-pick][data-shape="15"]').tap();assert.equal(await page.locator('[data-ac=team-side][data-side="0"] img[alt="Diamond"]').count(),1);assert.equal(await page.locator('[data-ac=team-side][data-side="1"] img[alt="Diamond"]').count(),0);
 await page.locator('[data-ac=team-difficulty][data-difficulty="hard"]').tap();await page.locator('[data-ac-speed]').evaluate(e=>{e.value='100';e.dispatchEvent(new Event('input',{bubbles:true}));});assert.equal(await act('team-start').isDisabled(),false);
 if(wide)await onScreen(act('team-start'));await act('team-start').tap();if(!wide)await act('orientation-portrait').tap();assert.equal(await page.locator('.ac-unit.side0').count(),3);assert.equal(await page.locator('.ac-unit.side1').count(),3);assert((await page.locator('#acObjective').textContent()).includes('35s'));assert.equal(await page.locator('#actionClocks290.ac-setup341').count(),0);
 if(wide){await act('land-menu').tap();await page.locator('[data-land-ac=menu]').tap();}else await act('menu').tap();await act('practice-choose').tap();assert.equal(await act('practice-pick').count(),20);if(wide){await onScreen(act('practice-start'));await page.screenshot({path:'/tmp/team341-practice-'+width+'.png'});}await page.locator('[data-ac=practice-pick][data-shape="19"]').tap();assert((await act('practice-start').textContent()).includes('Star'));if(wide)await onScreen(act('practice-start'));await act('practice-start').tap();if(!wide)await act('orientation-portrait').tap();assert.equal(await page.locator('.ac-unit.side0').count(),1);assert.equal(await page.locator('.ac-unit.side1 .ac-sandbag').count(),3);if(wide){await act('land-menu').tap();await page.locator('[data-land-ac=menu]').tap();await act('practice-choose').tap();await page.locator('[data-ac=practice-pick][data-shape="1"]').tap();await act('practice-start').tap();const skills=page.locator('#acActions.ac-selected-skills341');await skills.waitFor();assert.equal(await skills.locator('button[data-ac=attack],button[data-ac=defend]').count(),2);assert.equal(await skills.locator('.ac-selected-portrait341 img[alt="Circle"]').count(),1);const sb=await box(skills),mb=await box(act('land-menu'));assert(sb.y>height-65&&sb.x+sb.width>width-12);assert(mb.y<15&&mb.x<12);assert((await act('attack').textContent()).includes('Ready · Cast'));await act('attack').tap();await page.waitForFunction(()=>document.querySelector('#acActions [data-ac=attack]').disabled);assert((await act('attack').textContent()).match(/\d+\.\ds/));assert((await act('defend').textContent()).includes('Ready · Aim'));await act('defend').tap();assert.equal(await act('defend').getAttribute('aria-pressed'),'true');const bb=await box(page.locator('#acBoard')),world=Number((await page.locator('.ac-lines').getAttribute('viewBox')).split(' ')[2]);await page.touchscreen.tap(bb.x+bb.width*25/world,bb.y+bb.height*.50);await page.waitForFunction(()=>document.querySelector('#acActions [data-ac=defend]').disabled);await act('group-clear').tap();assert.equal(await page.locator('#acActions.ac-selected-skills341').count(),0);await act('roster-unit').first().tap();await skills.waitFor();await page.screenshot({path:'/tmp/team341-skills-'+width+'.png'});await act('land-menu').tap();await page.locator('[data-land-ac=menu]').tap();await act('practice-new').tap();const board=await box(page.locator('#acBoard')),ww=Number((await page.locator('.ac-lines').getAttribute('viewBox')).split(' ')[2]),cdp=await page.context().newCDPSession(page),point=(x,y)=>({x:board.x+board.width*x/ww,y:board.y+board.height*y/100}),touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});await touch('touchStart',[{...point(35,18),id:1}]);await touch('touchMove',[{...point(3,86),id:1}]);await touch('touchEnd',[]);await page.waitForFunction(()=>document.querySelectorAll('.ac-unit.group-selected').length===3);assert.equal(await page.locator('#acActions.ac-selected-skills341').count(),0);}console.log('PASS setup viewport',width,height);await page.close();}
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS wide home/roster/solo setup, independent lineups, visible Start, capture/speed/difficulty, actual battle and portrait');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
