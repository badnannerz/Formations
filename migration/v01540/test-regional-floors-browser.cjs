// Actual mobile-sized Expedition entry, using a prepared fourth-region save.
// Requires the full GO 2 source with region 3 enabled and Chromium.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const key='formations:expeditions:world:v3';
async function enter(page,btn){await page.getByRole('button',{name:'Alternate Modes',exact:true}).click();await page.getByRole('button',{name:'Expeditions',exact:true}).click();await page.getByRole('button',{name:btn,exact:true}).click();await page.frameLocator('iframe[title="Formations Expeditions world"]').locator('#world-grid .world-tile').first().waitFor({state:'visible',timeout:60000});return page.frames().find(f=>f.url()==='about:srcdoc');}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const context=await browser.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block'}),page=await context.newPage();
 await page.goto('http://127.0.0.1:'+server.address().port);let frame=await enter(page,'New Run');
 for(let region=0;region<4;region++)for(let depth=0;depth<=(region===3?2:3);depth++){
  const final=depth===(region===3?2:3);
  await frame.evaluate(({key,depth,region})=>{const W=window.KingdomsWorld,s=JSON.parse(parent.FormationsSave.getItem(key));s.region=region;s.world.pos=depth?W.depths[depth-1].entry:W.districts[region].home;s.world.explored=W.visible(s.world.pos,true);s.world.mp=1000000;s.pending=null;s.battlePending=null;s.used=[];s.patrols={};s.spawned={};s.fledUntil={};parent.FormationsSave.setItem(key,JSON.stringify(s));},{key,depth,region});
  await page.reload();frame=await enter(page,'Continue');
  const stats=await frame.evaluate(()=>{const all=[...document.querySelectorAll('.exp-ambient-live .exp-ambient')];return {dungeon:document.querySelector("#world-grid").classList.contains("k18-dungeon"),music:window.KingdomsMusicContext(),groups:all.length,kinds:[...new Set(all.map(a=>[...a.classList].find(x=>x!=='exp-ambient')))],animated:all.filter(a=>getComputedStyle(a).animationName!=='none').length,memory:document.querySelectorAll('.memory.exp-ambient-live').length,road:document.querySelectorAll('.world-tile[data-terrain="r"] .exp-ambient').length};});
  assert(stats.groups>0&&stats.groups<=16,JSON.stringify({depth,stats}));assert.equal(stats.animated,stats.groups);assert.equal(stats.memory,0);assert.equal(stats.road,0);assert.equal(stats.dungeon,final);assert.equal(stats.music,final?(region===3?'eternal-root':'dungeon'):['exp-overworld','ironroot','confluence','astral-marsh'][region]);assert(stats.kinds.some(k=>final?k==='exp-ambient-crystal':[['exp-ambient-tree','exp-ambient-flower'],['exp-ambient-cloud'],['exp-ambient-reed','exp-ambient-ripple','exp-ambient-flower'],['exp-ambient-astral-lily','exp-ambient-astral-mist','exp-ambient-astral-reed','exp-ambient-astral-mote']][region].includes(k)),JSON.stringify({region,depth,stats}));
  await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await frame.evaluate(()=>[...document.querySelectorAll('.exp-ambient-live .exp-ambient')].filter(x=>getComputedStyle(x).animationName!=='none').length),0);await page.emulateMedia({reducedMotion:'no-preference'});
  console.log('PASS region '+region+' depth '+depth+', '+stats.groups+' groups, '+stats.kinds.join(', '));
 }
 await context.close();
 }finally{await browser?.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
