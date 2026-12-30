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
 const beforeOther=await page.evaluate(()=>{FormationsSave.setItem('formations:expeditions:profile:v2',JSON.stringify(FormationsExpeditionsCore.profileFresh()));return {career:JSON.stringify(FormationsCareer41.snapshot()),exp:FormationsSave.getItem('formations:expeditions:profile:v2')};});

 const base=await page.evaluate(()=>({version:1,economy218:1,ticketCampaign227:true,rankAccess235:0,journeyAccess243:0,journeyWon243:{},...FormationsBountyTickets227.fresh(247),weapons221:{Orange:1,White:1},growthSeed222:247,seals:10,shards:3,fragments:{Yellow:6,White:3},armory255:{},armory257:{'blade|swift|Unbound|100':1,'blade|broad|Red|55':1,'staff|oak|White|0':1},essences255:{},elements:{regular:{},greater:{}},rankWon:{trail:3},completed:3,attempts:3,run:null,roster:['Red','Yellow','Blue','Red','Red','White'].map((color,id)=>({id,shape:(id%3)+1,color,weapon255:'legacy',grade:1,rarity227:1,xp:0,trained:0,training:{hp:0,damage:0,shape:0},growth222:{}}))}));


 const d=page.locator('#bounty215'),a=d.locator('.bou-armory257');
 const button=(key,k,c)=>a.locator('[data-bou="'+key+'"][data-kind="'+k+'"][data-color="'+c+'"]');
 const exact=(key,k)=>a.locator('[data-bou="'+key+'"][data-weapon-key="'+k+'"]');
 async function workshop(id){await page.locator('[data-bou=camp-panel][data-panel=roster]').tap();await tap('workshop',id);await a.waitFor();}
 await seed(base);await workshop(0);const raw=await readRaw();
 assert((await a.textContent()).includes('Legacy · same power'));assert((await a.textContent()).includes('Blade · Daggers'));assert((await a.textContent()).includes('Perfect 100%'));assert((await a.textContent()).includes('Swift Saber'));assert((await a.textContent()).includes('Broadblade'));assert((await a.textContent()).includes('Roll range:'));assert.equal(await a.locator('[data-kind=staff][data-bou=weapon-equip257]').count(),0);
 for(const width of [320,390]){await page.setViewportSize({width,height:720});await a.scrollIntoViewIfNeeded();assert(await a.evaluate(e=>e.scrollWidth<=e.clientWidth+1));await page.screenshot({path:'/tmp/forms257-variants/armory-'+width+'.png'});}
 assert.equal(await readRaw(),raw);
 await button('weapon-reclass255','blade','Red').tap();let p=await read();assert.deepEqual(p.roster[0].weapon257,{variant:'militia',quality:0});assert.equal(p.roster[0].color,'Red');assert.deepEqual(p.armory257,base.armory257);
 await button('weapon-essence255','','Yellow').tap();p=await read();assert.equal(p.fragments.Yellow,3);assert.equal(p.essences255.Yellow,1);
 await a.locator('[data-bou=weapon-imbue257][data-weapon-key="blade|swift|Unbound|100"][data-color=Yellow]').tap();p=await read();assert.equal(p.armory257['blade|swift|Unbound|100'],0);assert.equal(p.armory257['blade|swift|Yellow|100'],1);assert.equal(p.essences255.Yellow,0);
 await exact('weapon-equip257','blade|swift|Yellow|100').tap();p=await read();assert.equal(p.roster[0].color,'Yellow');assert.deepEqual(p.roster[0].weapon257,{variant:'swift',quality:100});assert.equal(p.armory257['blade|swift|Yellow|100'],0);assert.equal(p.armory257['blade|militia|Red|0'],1);
 await exact('weapon-equip257','blade|broad|Red|55').tap();p=await read();assert.deepEqual(p.roster[0].weapon257,{variant:'broad',quality:55});assert.equal(p.armory257['blade|swift|Yellow|100'],1);
 await button('weapon-redeem255','daggers','Orange').tap();p=await read();assert.equal(p.weapons221.Orange,0);assert.equal(p.armory257['daggers|common|Orange|0'],1);await exact('weapon-equip257','daggers|common|Orange|0').tap();p=await read();assert.equal(p.roster[0].color,'Orange');assert.deepEqual(p.roster[0].weapon257,{variant:'common',quality:0});assert.equal(p.armory257['blade|broad|Red|55'],1);
 assert.equal(await d.locator('[data-bou=weapon-equip255],[data-bou=weapon-imbue255],[data-bou=color-merge],[data-bou=color-split],[data-bou=weapon-merge]').count(),0);
 const saved=await readRaw();await reopen();await workshop(0);assert((await a.locator('.bou-weapon-equipped255').textContent()).includes('Orange Common Knives · Standard'));assert.equal(await readRaw(),saved);
 assert.equal(errors.length,0,errors.join('; '));assert.deepEqual(await page.evaluate(()=>({career:JSON.stringify(FormationsCareer41.snapshot()),exp:FormationsSave.getItem('formations:expeditions:profile:v2')})),beforeOther);
 console.log('PASS 320/390 actual rolled Armory exact variant and quality, same rolled imbue, swaps conserve original, old spare standard, no stale W path, reload exact.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
