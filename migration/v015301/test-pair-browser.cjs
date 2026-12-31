const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const page=await browser.newPage({viewport:{width:320,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,id='formations:bounties:profile:v1';
 await page.goto(url);await page.waitForFunction(()=>window.FormationsCareer41&&window.FormationsBountyTickets227&&window.FormationsBounties215);
 const readRaw=()=>page.evaluate(id=>FormationsSave.getItem(id),id),read=async()=>JSON.parse(await readRaw());
 const open=async()=>{await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Bounties · Prototype',exact:true}).tap();await page.locator('#bounty215').waitFor();};
 const reopen=async()=>{await page.reload();await page.waitForFunction(()=>window.FormationsCareer41&&window.FormationsBountyTickets227&&window.FormationsBounties215);await open();};
 const seed=async(profile)=>{if(await page.locator('#bounty215').count())await page.evaluate(()=>FormationsBounties215.close());await page.evaluate(()=>FormationsSave.removeItem('formations:bounties:parked-menu251'));await page.evaluate(({id,raw})=>FormationsSave.setItem(id,raw),{id,raw:JSON.stringify(profile)});const entry=page.getByRole('button',{name:'Bounties · Prototype',exact:true});if(await entry.count())await entry.tap();else await open();await page.locator('#bounty215').waitFor();};
 const tap=async(key,slot)=>page.locator('[data-bou="'+key+'"]'+(slot===undefined?'':'[data-id="'+slot+'"]')).tap();















 const key='formations:action-clocks:pair:v1',other=['formations:action-clocks:cpu:v1','formations:action-clocks:solo:v1','formations:action-clocks:practice:v1'],get=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),act=k=>page.locator('[data-ac="'+k+'"]');
 await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await page.locator('[data-ac=new][data-difficulty=beginner]').tap();await act('menu').tap();await act('solo-choose').tap();await page.locator('[data-ac=solo-new][data-shape="2"]').tap();await act('menu').tap();await act('practice-new').tap();await act('menu').tap();const prior=await page.evaluate(ks=>ks.map(k=>localStorage.getItem(k)),other);
 for(const [i,pair] of [[1,[1,2]],[2,[1,3]],[3,[2,3]]]){await act('pair-choose').tap();assert.equal(await act('pair-new').count(),3);if(i===2)await page.locator('[data-ac=pair-difficulty][data-difficulty=hard]').tap();await page.locator('[data-ac=pair-new][data-pair="'+pair.join(',')+'"]').tap();let q=await get();assert.deepEqual(q.duelPair301,pair);assert.equal(q.units.length,4);assert.deepEqual(q.units.filter(u=>u.side===0).map(u=>u.shape),pair);assert.deepEqual(q.units.filter(u=>u.side===1).map(u=>u.shape),pair);assert.equal(q.difficulty,i===2?'hard':'beginner');assert.equal(await page.locator('.ac-unit').count(),4);assert.equal(await page.locator('.ac-basic-range').count(),4);for(const [width,height] of [[320,568],[390,720]]){await page.setViewportSize({width,height});const b=await page.locator('#acActions').boundingBox();assert(b.y+b.height<=height);}await act('menu').tap();q=await get();await act('pair-resume').tap();assert.equal((await get()).time,q.time);await act('menu').tap();}
 await act('close').tap();await page.evaluate(k=>{const s=FormationsActionClocks290.create(4,{rules292:true,stun294:true,drain295:true,heal295:true,cooldown295:true,melee299:true,basic300:true,difficulty:'beginner',duelPair301:[1,3],cpuSides:[]});s.units[0].x=35;s.units[1].x=35;s.units[2].x=44;s.units[3].x=45;s.units[2].hp=1;s.units[3].hp=1;s.units[2].cooldowns.basic=99999;s.units[3].cooldowns.basic=99999;localStorage.setItem(k,JSON.stringify(s));},key);await page.getByRole('button',{name:'Combat · Action Clocks',exact:true}).tap();await act('pair-resume').tap();await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).winner===0,key,{timeout:5000});assert.match(await page.locator('.ac-result').innerText(),/Victory/);await act('new').tap();let q=await get();assert.deepEqual(q.duelPair301,[1,3]);assert.equal(q.winner,null);assert.equal(q.units.length,4);await act('menu').tap();assert.deepEqual(await page.evaluate(ks=>ks.map(k=>localStorage.getItem(k)),other),prior);assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual 320/390 2v2 all three mirror pair choices, both difficulty, field/range, independent resume, actual two-enemy KO and same-pair rematch, other saves unchanged.');
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
