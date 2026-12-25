const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const url='http://127.0.0.1:'+server.address().port;
 const opts={viewport:{width:412,height:915},hasTouch:true,serviceWorkers:'block'};


 const host=await browser.newPage(opts),errors=[];host.on('pageerror',e=>errors.push(e.message));
 await host.goto(url);await host.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});
 await host.getByRole('button',{name:'Arena',exact:true}).click();
 const mode=host.locator('#f110-mode');for(const name of ['Architects','Tertiary','Support','Wild']){
  await mode.getByRole('button',{name:name+' Arena',exact:true}).click();assert.equal(await host.locator('#f183shapes').inputValue(),'3');assert.equal(await host.locator('#f89hp').inputValue(),'100');assert.match(await mode.locator('.f111-mode-summary small').textContent(),/Default 3s/);
  const r=await host.evaluate(()=>({settings:f115HostRules(),selected:f77Settings.shapes}));assert.equal(r.settings.shapes,3);assert.equal(r.selected,3);
 }
 await host.locator('#f183shapes').selectOption('5');assert.equal(await host.evaluate(()=>f115HostRules().shapes),5);
 await mode.getByRole('button',{name:'Support Arena',exact:true}).click();assert.equal(await host.locator('#f183shapes').inputValue(),'3');assert.equal(await host.evaluate(()=>f115HostRules().shapes),3);
 await mode.getByRole('button',{name:'Wild Arena',exact:true}).click();assert.equal(await host.locator('#f183shapes').inputValue(),'5');assert.equal(await host.evaluate(()=>f115HostRules().shapes),5);
 await host.reload();await host.getByRole('button',{name:'Arena',exact:true}).click();assert.equal(await host.locator('#f183shapes').inputValue(),'5');assert.equal(await host.evaluate(()=>f115HostRules().shapes),5);
 await host.getByRole('button',{name:'Speed Formations',exact:true}).click();assert.equal(await host.locator('#s220-size').inputValue(),'3');const sizes=await host.evaluate(()=>[speed220.start().n,speed220.start().players.length,speed220.start(5).n]);assert.deepEqual(sizes,[3,8,5]);
 await host.locator('#s220-size').selectOption('5');await host.getByRole('button',{name:'Start 8-player CPU tournament'}).click();assert.equal(await host.evaluate(()=>speed220.inspect().n),5);
 // An existing explicit 5s Speed preference remains; fresh defaults don't force prior choices to change.
 await host.reload();await host.getByRole('button',{name:'Arena',exact:true}).click();await host.getByRole('button',{name:'Speed Formations',exact:true}).click();assert.equal(await host.locator('#s220-size').inputValue(),'5');
 await host.reload();await host.getByRole('button',{name:'Journey',exact:true}).waitFor();
 await host.evaluate(()=>{const g=f89New({arena:4,shapes:3,hp:100,difficulty:1,speed:0,architects06:true,arenaMode110:'wild'},1,321);f77={mode:'cpu',side:0,g,selected:-1};const p=g.p[0];p.tier=2;p.ready=false;p.architect06={chosen:'dilation',used:0,spent:0};p.gold=2;p.shop=[{...f171Unit(1,0,1,1),id:710},{...f171Unit(3,1,1,1),id:711}];f77Render();});
 await host.locator('.a106-architect').click();assert.match(await host.locator('#architect06-dialog').textContent(),/3g/);assert.equal(await host.locator('#architect06-dialog [data-use]').count(),0);await host.locator('#architect06-dialog button').filter({hasText:/close|×|✕/i}).first().click();
 await host.evaluate(()=>{f77.g.p[0].gold=3;f77Render();});await host.locator('.a106-architect').click();await host.getByRole('button',{name:'Grow entire shop · 3g',exact:true}).click();assert.equal(await host.evaluate(()=>f77.g.p[0].gold),0);assert.deepEqual(await host.evaluate(()=>f77.g.p[0].shop.map(p241Corner)),[2,4]);
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS actual all four Arena menus default 3s/100HP; multiplayer host settings track selected mode, explicit 5s selection survives switching/reload, Speed defaults 3s retaining 8 contestants and explicit 5s.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});