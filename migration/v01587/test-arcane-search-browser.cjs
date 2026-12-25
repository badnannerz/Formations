const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const url='http://127.0.0.1:'+server.address().port;
 const opts={viewport:{width:412,height:915},hasTouch:true,serviceWorkers:'block'};


 const host=await browser.newPage(opts),errors=[];host.on('pageerror',e=>errors.push(e.message));await host.goto(url);await host.getByRole('button',{name:'Journey',exact:true}).waitFor();
 await host.evaluate(()=>{const cfg=FormationsArena110.settings({arena:4,shapes:3,arenaMode110:'architects',evolutionRules06:1,architects06:true},'architects'),g=f89New(cfg,1,321);f77={mode:'cpu',side:0,g,selected:-1};const p=g.p[0];p.architect06.chosen='arc';p.board=[{...f171Unit(3,0,1,1),id:710}];p.shop=[];p.gold=3;f77Render();});
 await host.locator('#arc136-button').click();await host.locator('#arc136-filter').selectOption('owned');
 const cards=host.locator('#arc136-list [data-arc-key]'),chips=host.locator('#arc87-corners');
 assert.equal(await cards.first().getAttribute('data-arc-key'),'furyengine');
 assert.equal(await chips.locator('[data-corner][aria-pressed=true]').count(),10);
 await chips.locator('[data-corner="3"]').click();assert.equal(await chips.locator('[data-corner][aria-pressed=true]').count(),1);assert.equal(await cards.first().getAttribute('data-arc-key'),'furyengine');
 await chips.locator('[data-corner="8"]').click();assert.equal(await chips.locator('[data-corner][aria-pressed=true]').count(),2);
 await chips.locator('[data-none]').click();assert.equal(await cards.count(),0);
 await chips.locator('[data-all]').click();assert.equal(await cards.first().getAttribute('data-arc-key'),'furyengine');
 await host.locator('#arc136-search').fill('red triangle');assert.equal(await cards.first().getAttribute('data-arc-key'),'furyengine');
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual mobile Arena Arcane browser owned Red Triangle, Fury Engine first, 1–10 drill-down, multi-select, all/none, combined text search.');

 const page=await browser.newPage({...opts,isMobile:true,reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));await page.goto(url);
 const key='formations:expeditions:world:v3',enter=async(name)=>{await page.getByRole('button',{name:'Alternate Modes',exact:true}).click();await page.getByRole('button',{name:'Expeditions',exact:true}).click();await page.getByRole('button',{name,exact:true}).click();};
 await enter('New Run');let frame=page.frameLocator('iframe[title="Formations Expeditions world"]');await frame.locator('#world-grid [data-index]').first().waitFor({timeout:30000});assert.equal(await page.evaluate(key=>JSON.parse(FormationsSave.getItem(key)).arcRecipeV,key),1);
 for(const legacy of [false,true]){
  await page.evaluate(({key,legacy})=>{const s=JSON.parse(FormationsSave.getItem(key)),shape=legacy?[5,1,4]:[5,3,6],colors=['Yellow','Red','Blue'];for(const prop of ['army','baseParty']){let i=0;s[prop]=s[prop].map(u=>u?{...u,shape:shape[i],color:colors[i++]}:null);}s.arcaneScrolls=['flurryengine'];if(legacy)delete s.arcRecipeV;else s.arcRecipeV=1;FormationsSave.setItem(key,JSON.stringify(s));},{key,legacy});
  await page.reload();await enter('Continue');frame=page.frameLocator('iframe[title="Formations Expeditions world"]');await frame.locator('#exp-guide').waitFor({timeout:30000});
  await frame.locator('#exp-guide').click();await frame.getByText('Shape & Arcane Guide',{exact:true}).waitFor();assert.match(await frame.locator('dialog[open]').textContent(),/Flurry Engine/);assert(!/Fury Engine/.test(await frame.locator('dialog[open]').textContent()));
  const chips=frame.locator('dialog[open] .arc87-chips');assert.equal(await chips.locator('[data-corner][aria-pressed=true]').count(),10);await chips.locator('[data-corner="8"]').click();assert.match(await frame.locator('dialog[open]').textContent(),/No matching learned recipes/);await chips.locator('[data-corner="'+(legacy?1:6)+'"]').click();assert.match(await frame.locator('dialog[open]').textContent(),/Flurry Engine/);await frame.getByRole('button',{name:'Close',exact:true}).click();
 }
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS real Expedition new run and both saved editions, learned-only guide filters.');

}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});