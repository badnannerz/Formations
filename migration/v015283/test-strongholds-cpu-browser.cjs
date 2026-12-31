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


 const before=await page.evaluate(()=>({career:JSON.stringify(FormationsCareer41.snapshot()),exp:FormationsSave.getItem('formations:expeditions:profile:v2'),b:FormationsSave.getItem('formations:bounties:profile:v1'),local:localStorage.getItem('formations:strongholds:local:v1'),online:localStorage.getItem('formations:strongholds-online:282')}));
 const get=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('formations:strongholds:cpu:v1'))),sh=(key,id)=>page.locator('[data-sh="'+key+'"]'+(id===undefined?'':'[data-id="'+id+'"]'));
 const entry=async()=>{await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Strongholds · Prototype',exact:true}).tap();await page.locator('#strongholds282').waitFor();};
 // Accelerate only the actual UI's two presentation delays; same native actions,
 // saves and browser click handlers run, no direct combat state mutation.
 const fast=async()=>page.evaluate(()=>{const old=window.setTimeout.bind(window);window.setTimeout=(fn,ms,...args)=>old(fn,ms===350||ms===520?8:ms,...args);});await fast();
 await page.evaluate(()=>{const old=crypto.getRandomValues.bind(crypto);crypto.getRandomValues=a=>{if(a instanceof Uint32Array&&a.length===1){a[0]=19;return a;}return old(a);};});
 await entry();await sh('cpu-new').tap();let p=await get();assert.equal(p.phase,'draft');assert.equal(p.current,0);assert.equal(await sh('pick').count(),20);
 const waitHuman=async phase=>{await page.waitForFunction(phase=>{const s=JSON.parse(localStorage.getItem('formations:strongholds:cpu:v1'));return s.phase!==phase||s.current===0;},phase,{timeout:20000});return get();};
 let humanPicks=0,humanSpec=0,humanWeapons=0,humanUpgrades=0,ordered=0,reloaded=false;
 for(let guard=0;guard<200;guard++){p=await get();if(p.phase==='finished')break;if(p.phase==='battle'){await page.waitForFunction(()=>JSON.parse(localStorage.getItem('formations:strongholds:cpu:v1')).phase!=='battle',{},{timeout:30000});continue;}if(p.current===1&&p.phase!=='orders'){await waitHuman(p.phase);continue;}
 if(p.phase==='draft'){await sh('pick').first().tap();humanPicks++;continue;}
 if(p.phase==='specialize'){const options=await page.evaluate(()=>FormationsStrongholdsCore282.choices(JSON.parse(localStorage.getItem('formations:strongholds:cpu:v1'))));const i=options.findIndex(o=>o.action.choice==='advanced');await sh('plan-choice',i>=0?i:0).tap();humanSpec++;continue;}
 if(p.phase==='weapons'){await sh('plan-choice').first().tap();humanWeapons++;continue;}
 if(p.phase==='planning'){const options=await page.evaluate(()=>FormationsStrongholdsCore282.choices(JSON.parse(localStorage.getItem('formations:strongholds:cpu:v1'))));const i=options.findIndex(o=>o.action.type==='skip');await sh('plan-choice',i>=0?i:0).tap();humanUpgrades++;continue;}
 if(p.phase==='orders'){assert.equal(await page.locator('[data-sh=order]').count(),4);assert(!(await page.locator('#strongholds282').innerText()).includes('Pass to CPU'));if(!reloaded&&ordered>0){const saved=await get();await sh('exit').tap();await sh('leave-confirm').tap();await page.reload();await page.waitForFunction(()=>window.FormationsStrongholds282&&window.FormationsStrongholdsCPU283);await fast();await entry();await sh('cpu-resume').tap();assert.deepEqual(await get(),saved);reloaded=true;}
 for(const id of p.picks[0]){await sh('order-select',id).tap();await page.locator('[data-sh=order][data-id="'+id+'"][data-order="hunt"]').tap();}await sh('orders-lock').tap();ordered++;continue;}
 throw Error('Unexpected phase '+p.phase);
 }
 p=await get();assert.equal(p.phase,'finished');assert.equal(humanPicks,3);assert.equal(humanSpec,0);assert.equal(humanWeapons,0);assert(humanUpgrades>=1&&ordered>=2&&reloaded);assert.equal(p.picks[1].length,3);assert.equal(Object.keys(p.builds).length,6);assert(await page.locator('.sh-result').count());
 for(const width of [320,390]){await page.setViewportSize({width,height:720});assert(await page.locator('.sh-map').evaluate(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().width<=innerWidth));}
 assert.deepEqual(await page.evaluate(()=>({career:JSON.stringify(FormationsCareer41.snapshot()),exp:FormationsSave.getItem('formations:expeditions:profile:v2'),b:FormationsSave.getItem('formations:bounties:profile:v1'),local:localStorage.getItem('formations:strongholds:local:v1'),online:localStorage.getItem('formations:strongholds-online:282')})),before);assert.equal(errors.length,0,errors.join('; '));
 console.log('PASS actual mobile CPU complete match round '+p.turns[0]+' score '+p.scores.join('–')+' winner '+p.winner+', human made 3 basic picks and no initial specialization/weapon choices, '+humanUpgrades+' own upgrades, '+ordered+' own orders, independent resume and other saves unchanged.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
