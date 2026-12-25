const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const url='http://127.0.0.1:'+server.address().port;
 const opts={viewport:{width:412,height:915},hasTouch:true,serviceWorkers:'block'};


 const host=await browser.newPage({...opts,isMobile:true}),errors=[];host.on('pageerror',e=>errors.push(e.message));await host.goto(url);await host.getByRole('button',{name:'Journey',exact:true}).waitFor();
 await host.evaluate(()=>{const cfg=FormationsArena110.settings({arena:4,shapes:3,arenaMode110:'wild',speed:0},'wild'),g=f89New(cfg,1,321);f77={mode:'cpu',side:0,g,selected:-1};for(const p of g.p){p.board=f171Board([1,2,3],[1,1,1],[0,7,6],1).map(u=>({...u,id:++g.uid}));if(p.architect06)p.architect06.chosen=p.architect06.offers[0];}f77Render();});
 const speed=host.locator('.f90-recruit-speed'),battle=host.locator('.f90-battle-controls [data-command="ready"]');assert.equal(await speed.textContent(),'1×');assert((await battle.boundingBox()).x>(await speed.boundingBox()).x);const before=await host.evaluate(()=>JSON.stringify(f77.g));await speed.tap();assert.equal(await speed.textContent(),'3×');assert.equal(await host.evaluate(()=>JSON.stringify(f77.g)),before);assert.equal(await host.evaluate(()=>FormationsArenaPlaybackSpeed.get()),1);
 await host.evaluate(()=>f77Render());assert.equal(await speed.textContent(),'3×');assert.equal(await host.locator('.f91board').evaluate(x=>Math.round(x.scrollWidth-x.clientWidth)),0);
 await battle.tap();await host.locator('#f112speed').waitFor({timeout:30000});assert.match(await host.locator('#f112speed').textContent(),/3× Fast/);assert.equal(await host.evaluate(()=>f77.playSpeed),1);
 await host.waitForFunction(()=>typeof document.querySelector('#f112speed')?.onclick==='function');await host.locator('#f112speed').tap();assert.equal(await host.evaluate(()=>FormationsArenaPlaybackSpeed.get()),2);
 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual mobile Arena Battle-adjacent playback control, no state/width change, persisted 3× speed into actual animated combat and 8× battle toggle.');

}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});