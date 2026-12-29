const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const url='http://127.0.0.1:'+server.address().port;
 const opts={viewport:{width:320,height:915},hasTouch:true,serviceWorkers:'block'};


 const host=await browser.newPage({...opts,isMobile:true}),errors=[];host.on('pageerror',e=>errors.push(e.message));await host.goto(url);await host.getByRole('button',{name:'Journey',exact:true}).waitFor();
 await host.getByRole('button',{name:'Arena',exact:true}).tap();await host.locator('#f110-mode').waitFor();
 const setup=async lv=>host.evaluate(lv=>{const cfg=FormationsArena110.settings({arena:4,shapes:3,arenaMode110:'wild',speed:0},'wild'),g=f89New(cfg,1,321),p=g.p[0];f77={mode:'cpu',side:0,g,selected:-1};for(const p of g.p)if(p.architect06)p.architect06.chosen=p.architect06.offers[0];p.tier=5;p.evolutionRules06=1;p.gold=25;p.board=[];p.shop=[{...f171Unit(4,5,1,lv),id:++g.uid}];f77Render();},lv);
 for(const lv of [1,2,3]){await setup(lv);const tile=host.locator('[data-zone="shop"][data-i="0"]');const add=host.locator('[data-command="mode-add"]');await add.focus();await host.keyboard.press('F2');const help=host.locator('.p306-craft-price');assert.match(await help.textContent(),/2\/4\/6g/);await host.locator('.f86overlay [data-x]').tap();await add.tap();assert(await tile.evaluate(e=>e.classList.contains('f91eligible')));await tile.tap();assert.equal(await host.evaluate(()=>f77.g.p[0].gold),25-2*lv);assert.equal(await host.evaluate(()=>p241Corner(f77.g.p[0].shop[0])),5);
 const trim=host.locator('[data-command="mode-trim"]');await trim.focus();await host.keyboard.press('F2');assert.match(await help.textContent(),/1\/3\/5g/);await host.locator('.f86overlay [data-x]').tap();await trim.tap();await tile.tap();assert.equal(await host.evaluate(()=>f77.g.p[0].gold),25-2*lv-(2*lv-1));assert.equal(await host.evaluate(()=>p241Corner(f77.g.p[0].shop[0])),4);}

 assert.equal(errors.length,0,errors.join('; '));console.log('PASS actual mobile Add/Trim all grades, exact tool-help prices and actual taps/debit.');

}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
