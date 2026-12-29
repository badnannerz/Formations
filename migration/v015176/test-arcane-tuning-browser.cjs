const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const url='http://127.0.0.1:'+server.address().port;
 const opts={viewport:{width:412,height:915},hasTouch:true,serviceWorkers:'block'};


 const host=await browser.newPage(opts),errors=[];host.on('pageerror',e=>errors.push(e.message));await host.goto(url);await host.getByRole('button',{name:'Journey',exact:true}).waitFor();
 for(const width of [320,390]){await host.setViewportSize({width,height:844});await host.evaluate(()=>{const cfg=FormationsArena110.settings({arena:4,shapes:3,arenaMode110:'architects',evolutionRules06:1,architects06:true},'architects'),g=f89New(cfg,1,321);f77={mode:'cpu',side:0,g,selected:-1};const p=g.p[0];p.architect06.chosen='arc';p.tier=5;p.board=[{...f171Unit(2,7,1,2),id:710},{...f171Unit(5,5,1,3),id:711},{...f171Unit(4,6,1,2),id:712}];p.shop=[];p.gold=10;f77Render();});await host.locator('#arc136-button').click();
 for(const [name,key,re] of [['Sundering Barrage','sunderingbarrage',/20%.*8%.*85%/],['Inferno Engine','infernoengine',/9%.*12%/],['Rupture Engine','ruptureengine',/9%.*12%/]]){await host.locator('#arc136-search').fill(name);const card=host.locator('[data-arc-key="'+key+'"]');assert.match(await card.textContent(),re);assert((await card.boundingBox()).width<=width);}
 await host.reload();await host.getByRole('button',{name:'Journey',exact:true}).waitFor();console.log('PASS real Arena Arcane browser tuned descriptions',width);
 }
 assert.equal(errors.length,0,errors.join('; '));
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});