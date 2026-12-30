const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const page=await browser.newPage({viewport:{width:320,height:720},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));const url='http://127.0.0.1:'+server.address().port,id='formations:bounties:profile:v1';
 await require('../v015252/camp-panels-fixture.cjs').installCampPanels(page);await page.goto(url);await page.waitForFunction(()=>window.FormationsCareer41);
 const readRaw=()=>page.evaluate(id=>FormationsSave.getItem(id),id),read=async()=>JSON.parse(await readRaw());
 const open=async()=>{await page.getByRole('button',{name:'Alternate Modes',exact:true}).tap();await page.getByRole('button',{name:'Bounties · Prototype',exact:true}).tap();await page.locator('#bounty215').waitFor();};
 const reopen=async()=>{await page.reload();await page.waitForFunction(()=>window.FormationsCareer41);await open();};
 const seed=async(profile)=>{if(await page.locator('#bounty215').count())await page.evaluate(()=>FormationsBounties215.close());await page.evaluate(({id,raw})=>FormationsSave.setItem(id,raw),{id,raw:JSON.stringify(profile)});const entry=page.getByRole('button',{name:'Bounties · Prototype',exact:true});if(await entry.count())await entry.tap();else await open();await page.locator('#bounty215').waitFor();};
 const tap=async(key,slot)=>page.locator('[data-bou="'+key+'"]'+(slot===undefined?'':'[data-id="'+slot+'"]')).tap();
 const beforeOther=await page.evaluate(()=>{FormationsSave.setItem('formations:expeditions:profile:v2',JSON.stringify(FormationsExpeditionsCore.profileFresh()));return {career:JSON.stringify(FormationsCareer41.snapshot()),exp:FormationsSave.getItem('formations:expeditions:profile:v2')};});
 const recruit=(id,shape,color,grade,extra={})=>({id,shape,color,grade,rarity227:2,flipped229:false,xp:0,trained:0,training:{hp:0,damage:0,shape:0},growth222:{},...extra});
 const base={version:1,economy218:1,ticketCampaign227:true,rankAccess235:0,journeyAccess243:0,journeyWon243:{},...await page.evaluate(()=>FormationsBountyTickets227.fresh(235)),weapons221:{Red:1,Green:2},growthSeed222:237,seals:100,shards:7,fragments:{Red:6,Yellow:3},elements:{regular:{3:1,6:4},greater:{6:2}},rankWon:{trail:1,scout:1},completed:2,attempts:6,run:null,roster:[
  recruit(0,3,'Red',2,{xp:54,trained:9,training:{hp:2,damage:2,shape:2},growth222:{hp:20,attack:8,defense:6,crit:9,ability:5,accuracy:8,evasion:6},wingKnown235:[2,7],wings235:[2,7]}),
  recruit(1,6,'Blue',3,{xp:54,trained:9,training:{hp:1,damage:1,shape:3},growth222:{hp:18,attack:7,defense:5,crit:13,ability:7,accuracy:9,evasion:3},wingKnown235:[4,5],wings235:[4,5]}),
  recruit(2,1,'Yellow',1,{xp:2,trained:1,growth222:{hp:1}}),recruit(3,2,'White',1),recruit(4,4,'Orange',1)]};

 const market=()=>page.locator('.bou-market-grid237');
 base.armory255={};base.essences255={};base.roster.forEach(x=>x.weapon255='legacy');
 const openMarket=async()=>{await tap('market-open');await market().waitFor();};
 const card=x=>market().locator('[data-market-id="'+x.id+'"]');
 const buy=(x,n)=>card(x).locator('[data-bou=market-buy][data-qty="'+n+'"]');
 await seed(base);const raw=await readRaw();const expected=await page.evaluate(base=>FormationsBountyMarket237.ensure(base),base);assert.equal(expected.clear,2);assert.equal(expected.rank,1);
 await openMarket();
 assert.equal(await market().locator('article').count(),expected.slots.length);
 for(const x of expected.slots){assert((await card(x).textContent()).includes(x.remaining+'/'+x.initial+' left · ◈ '+x.price+' each'));assert(await buy(x,1).isEnabled());}
 assert.equal(await readRaw(),raw,'browsing old camp must not mutate old save');
 for(const width of [320,390]){await page.setViewportSize({width,height:720});assert.equal(await market().evaluate(e=>e.scrollWidth-e.clientWidth),0);assert(await market().locator('article').evaluateAll(es=>es.every(e=>e.scrollWidth<=e.clientWidth&&[...e.querySelectorAll('button')].every(b=>b.getBoundingClientRect().height>=40))));}
 const item=expected.slots.find(x=>x.kind==='fragment'&&x.remaining>1)||expected.slots.find(x=>x.kind==='fragment');const q=item.remaining,cost=q*item.price;
 await buy(item,q).tap();let bought=await read();assert.equal(bought.seals,base.seals-cost);assert.equal(bought.fragments[item.key],(base.fragments[item.key]||0)+q);const expectedBought=clone(expected);expectedBought.slots.find(x=>x.id===item.id).remaining=0;assert.deepEqual(bought.market237,expectedBought);assert(await buy(item,1).isDisabled());assert((await card(item).textContent()).includes('Sold out'));const boughtRaw=await readRaw();
 await tap('market-back');await openMarket();assert(await buy(item,1).isDisabled());assert.equal(await readRaw(),boughtRaw);
 await reopen();await tap('workshop',2);await openMarket();assert(await buy(item,1).isDisabled());assert.equal(await readRaw(),boughtRaw);await tap('market-back');assert(await page.locator('[data-bou=workshop-back]').isVisible());await tap('workshop-back');
 // Real start and abandon (confirmation twice) cannot refresh any depleted slots.
 await tap('start','trail');let active=await read();assert.deepEqual(active.market237,expectedBought);assert.equal(active.attempts,bought.attempts+1);await tap('fight');await page.locator('.bou-grid').waitFor();await tap('tac-menu-more');await tap('abandon');await tap('abandon');
 const abandoned=await read();assert.equal(abandoned.run,null);assert.deepEqual(abandoned.market237,expectedBought);assert.equal(abandoned.completed,base.completed);assert.equal(abandoned.seals,bought.seals);await openMarket();assert(await buy(item,1).isDisabled());await tap('market-back');
 // Terminal transition fixtures represent already committed actual end-of-contract result state. The Next UI must never pay rewards again.
 const terminal=status=>({...clone(abandoned),run:{seed:237,difficulty:'trail',mode219:'tactical',class222:true,stage:3,choice:0,party:[0,1,2],hp:Object.fromEntries(base.roster.map(x=>[x.id,status==='lost'?0:1])),status,earned:4,last:{title:'Final scripted fixture',party:[0,1,2],won:status==='won',reward:4,offer:null}}});
 await seed(terminal('lost'));await tap('next');let afterLoss=await read();assert.equal(afterLoss.run,null);assert.equal(afterLoss.completed,abandoned.completed);assert.deepEqual(afterLoss.market237,expectedBought);assert.equal(afterLoss.seals,abandoned.seals);
 const won=terminal('won');won.completed++;won.rankWon.trail++;won.seals+=4;const nextStock=await page.evaluate(p=>{p.run=null;return FormationsBountyMarket237.ensure(p);},won);await seed(won);assert.deepEqual(await read(),won);await tap('next');let afterWin=await read();assert.equal(afterWin.run,null);assert.deepEqual(afterWin.market237,nextStock);assert.equal(afterWin.completed,won.completed);assert.equal(afterWin.seals,won.seals);assert.deepEqual(afterWin.fragments,bought.fragments);assert.deepEqual(afterWin.elements,bought.elements);assert.deepEqual(afterWin.weapons221,bought.weapons221);assert.notDeepEqual(nextStock,expectedBought);
 const winRaw=await readRaw();await openMarket();await reopen();await openMarket();assert.equal(await readRaw(),winRaw);assert.equal(await market().locator('article').count(),nextStock.slots.length);
 const broke=clone(afterWin);broke.seals=0;await seed(broke);await openMarket();assert.equal(await market().locator('button:enabled').count(),0);assert.deepEqual(await read(),broke);
 assert.equal(errors.length,0,errors.join('; '));assert.deepEqual(await page.evaluate(()=>({career:JSON.stringify(FormationsCareer41.snapshot()),exp:FormationsSave.getItem('formations:expeditions:profile:v2')})),beforeOther);
 console.log('PASS 320/390 market stock/prices/fit, exact purchase depletion/cost, camp and armory stock shared, no reload/abandon/loss refresh, committed full-clear result refresh once, insufficient funds, unrelated saves unchanged.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
