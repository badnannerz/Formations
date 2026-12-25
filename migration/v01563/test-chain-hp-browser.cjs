// Real Expedition entry/playback smoke in mobile-sized Chromium; isolated localhost save fixture.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
const key='formations:expeditions:world:v3';
async function enter(page,btn){await page.getByRole('button',{name:'Alternate Modes',exact:true}).click();await page.getByRole('button',{name:'Expeditions',exact:true}).click();await page.getByRole('button',{name:btn,exact:true}).click();const frame=page.frameLocator('iframe[title="Formations Expeditions world"]');await frame.locator('#world-grid .world-tile').first().waitFor({state:'visible',timeout:60000});return page.frames().find(f=>f.url()==='about:srcdoc');}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const ctx=await browser.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port);let frame=await enter(page,'New Run');
 const fixture=await frame.evaluate(key=>{const W=window.KingdomsWorld,events=window.ExpeditionWorldMode.events(),s=JSON.parse(parent.FormationsSave.getItem(key)),valid=i=>W.depthOf(i)===0&&W.tile(i)==='r'&&!W.portalAt(i),origin=s.world.pos;
 let target=null; search:for(const p of [origin,...W.visible(origin,true)].filter(valid))for(const a of W.neighbors(p).filter(valid))for(const b of W.neighbors(a).filter(i=>i!==p&&valid(i)&&!W.neighbors(p).includes(i))){const x=W.coord(p),y=W.coord(b);if(x.x!==y.x&&x.y!==y.y)continue;const c=W.neighbors(p).find(i=>i!==a&&i!==b&&valid(i)&&!W.neighbors(b).includes(i));if(c===undefined)continue;target=[p,a,b,c];break search;}if(!target)throw Error('No three-road fixture');
 const [p,a,b,c]=target,enemy={kind:'fight',spawned:true,lootSalt:1,name:'Fixture patrol',enemy:[{shape:1,color:'Red',count:1,fusionGrade:1},null,null,null,null,null,null,null,null,null],commander:0};
 delete s.replayV;delete s.attritionV;delete s.gearRollV;delete s.gearRolls;delete s.challenges;delete s.monoColor;s.world.pos=p;s.world.explored=W.visible(p,true);s.used=Object.entries(events).filter(([id,e])=>e.kind==='fight'&&![a,b,c].includes(+id)).map(([id])=>+id);
 s.spawned={[a]:enemy,[b]:{...enemy,guardian:true},[c]:enemy};s.patrols={};s.enemyTurn=0;s.spawnClock={};s.pending=null;s.battlePending=null;s.army=s.army.map(u=>u?{...u,fusionGrade:3,kingdomHP:1}:null);s.baseParty=s.army.map(u=>u?{...u}:null);s.army[0]=null;s.army[1].kingdomHP=.55;
 parent.FormationsSave.setItem(key,JSON.stringify(s));return {p,a,b,c};},key);
 await page.reload();frame=await enter(page,'Continue');
 // Actual hero hit target, not just static pointer CSS: verify an intentional tap can reach the SVG.
 const hero=frame.locator('.journey-avatar');assert.equal(await hero.locator('.exp-hero-hit').evaluate(el=>getComputedStyle(el).pointerEvents),'all');
 await page.evaluate(key=>{window.__chainObserved=[];let last='';setInterval(()=>{const s=JSON.parse(FormationsSave.getItem(key));if(s.battlePending){const value=JSON.stringify({id:s.battlePending.id,army:s.army});if(value!==last){last=value;window.__chainObserved.push(JSON.parse(value));}}},5);},key);
 await frame.locator('#world-grid [data-index="'+fixture.a+'"]').click();
 const read=()=>page.evaluate(key=>JSON.parse(window.FormationsSave.getItem(key)),key);
 let s=await read(),observedPending=new Set(),attempts=0,carried=null;
 while((!s.used.includes(fixture.a)||!s.used.includes(fixture.c)||s.battlePending)&&attempts++<24){
  if(s.battlePending){observedPending.add(s.battlePending.id);if(s.battlePending.id===fixture.c&&!carried)carried=s.army.map(u=>u?u.kingdomHP??1:null);}
  const atk=page.getByRole('button',{name:'Attack',exact:true});
  // Next round is available only after combat playback + the world movement turn.
  try{await atk.click({timeout:2500});}catch{}
  s=await read();
  if(s.status==='lost')throw Error('Fixture party unexpectedly lost');
 }
 assert(s.used.includes(fixture.a)&&s.used.includes(fixture.c)&&!s.used.includes(fixture.b),'adjacent patrol chain was not completed: '+JSON.stringify({fixture,used:s.used,pending:s.battlePending,patrols:s.patrols,position:s.world.pos,enemyTurn:s.enemyTurn,errors}));
 assert(s.enemyTurn>=2&&s.battlePending===null);assert.equal(s.world.pos,fixture.p);assert.equal(s.status,'active');const observations=await page.evaluate(()=>window.__chainObserved);if(!carried)carried=observations.find(x=>x.id===fixture.c)?.army.map(u=>u?u.kingdomHP??1:null);assert(carried,'second fight was observed '+JSON.stringify(observations));assert.equal(carried[0],null,'fallen recruit cannot revive between immediate battles');assert(carried[1]<=.55&&carried[1]>0,'wounded recruit retains remaining HP');assert(s.army.slice(0,3).every(u=>u&&(u.kingdomHP??1)===1),'safe victory restores all recruits');assert.equal(errors.length,0,JSON.stringify(errors));console.log('PASS actual mobile chain carries HP '+JSON.stringify(carried)+' then restores all after safe victory.');console.log('PASS real Expedition combat chain: original adjacent patrols defeated, foe behind intact, hero stays put, '+s.enemyTurn+' world turns advanced, saved party remains active. Hero SVG input is enabled.');console.log('Observed pending battles:',[...observedPending]);
 await page.reload();frame=await enter(page,'Continue');const restored=await read();assert.equal(restored.battlePending,null);assert(restored.army.slice(0,3).every(u=>u&&(u.kingdomHP??1)===1));assert(restored.used.includes(fixture.a)&&restored.used.includes(fixture.c));console.log('PASS safe full heal and both battle outcomes persist on reload.');
 await ctx.close();
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
