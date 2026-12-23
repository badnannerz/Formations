const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const url='http://127.0.0.1:'+server.address().port;
 const opts={viewport:{width:412,height:915},hasTouch:true,serviceWorkers:'block'};
 const host=await browser.newPage(opts),guest=await browser.newPage(opts);

 const errors=[];host.on('pageerror',e=>errors.push(e.message));guest.on('pageerror',e=>errors.push(e.message));
 await host.goto(url);await host.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});
 await host.evaluate(()=>{const g=f89New({arena:4,shapes:3,hp:100,difficulty:1,speed:0,architects06:false,arenaMode110:'wild'},1,321);f77={mode:'cpu',side:0,g,selected:-1};for(let i=0;i<g.p.length;i++){const p=g.p[i];p.board=[1,2,3].map((n,j)=>({...f171Unit(n,(i+j)%3,1,j+1),id:100+i*10+j}));p.shop=[{...f171Unit(10,0),id:900+i}];}f77Render();});
 const head=host.locator('#panel .top').getByRole('button',{name:'Battle Analyzer',exact:true});await head.click();await host.getByText('Complete an Arena round',{exact:false}).waitFor();await host.locator('[data-fg-close]').click();
 const before=await host.evaluate(()=>{const g=f77.g;f89ResolveCore(g,true);const p=g.battleRound51;return {rows:p?.rows.length,round:p?.round,actual:g.pairs.map(x=>[x.a,x.b]),recorded:p?.rows.map(x=>[x.a,x.b]),raw:JSON.stringify(p),view:f77View(g,0)};});
 assert.equal(before.rows,2);assert.deepEqual(before.actual,before.recorded);assert(!before.raw.includes('"id":900'));assert(!before.raw.includes('"id":901'));assert.equal(before.view.battleRound51.round,before.round);
 // Completed engine round, then advance to the real recruit header UI.
 await host.evaluate(()=>{f89Round(f77.g);f77Render();});
 await head.click();await host.getByRole('heading',{name:'Battle Analyzer'}).waitFor();assert.equal(await host.locator('.br51-card').count(),2);assert.equal(await host.locator('.br51-card svg').count(),12);
 await host.locator('.br51-card').nth(1).click();assert.equal(await host.locator('.br51-card').nth(1).getAttribute('aria-pressed'),'true');
 await host.getByRole('button',{name:'Re-simulate actual matchup'}).click();await host.waitForFunction(()=>document.querySelector('#br51-result').textContent.includes('/20 wins'));await host.getByRole('button',{name:'Open in Formation Matchup Analyzer'}).click();await host.getByRole('heading',{name:'Formation Matchup Analyzer'}).waitFor();assert.match(await host.locator('#ma-import-note').textContent(),/Imported completed round/);
 await host.locator('#fg171 header').getByRole('button',{name:'Battle Analyzer'}).click();assert.equal(await host.locator('.br51-card').count(),2);
 // Remote player receives completed round, but a spectator must not save it or see interactive header.
 await guest.goto(url);await guest.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});
 const remote=await host.evaluate(()=>f77View(f77.g,1));await guest.evaluate(v=>{f77={mode:'spectator',side:1,view:v,selected:-1};f77Render();},remote);assert.equal(await guest.locator('#panel .top .br51-shortcut').count(),0);assert.equal(await guest.evaluate(()=>FormationsBattleRounds.read()),null);
 await guest.evaluate(v=>{f77={mode:'online',side:1,view:v,selected:-1};f77Render();},remote);await guest.locator('#panel .top').getByRole('button',{name:'Battle Analyzer'}).click();assert.equal(await guest.locator('.br51-card').count(),2);assert.equal(await guest.evaluate(()=>FormationsBattleRounds.read().seat),1);
 await host.reload();await host.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});await host.evaluate(()=>f171Open('formation-analyzer'));await host.locator('#fg171 header').getByRole('button',{name:'Battle Analyzer'}).click();assert.equal(await host.locator('.br51-card').count(),2);
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS 4-seat actual round, both matchup previews, selection and replay, neutral import, saved reload, guest view and spectator isolation.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
