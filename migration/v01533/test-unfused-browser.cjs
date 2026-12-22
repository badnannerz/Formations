const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const data=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);}catch{res.writeHead(404);res.end();}});
const key='formations:expeditions:world:v3',profile='formations:expeditions:profile:v2';
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const page=await browser.newPage({viewport:{width:412,height:915},isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port);

 async function entry(){await page.getByRole('button',{name:'Alternate Modes',exact:true}).click();await page.getByRole('button',{name:'Expeditions',exact:true}).click();}
 await entry();await page.locator('#exp-run-setup summary').click();await page.getByRole('checkbox',{name:'Unfused',exact:true}).check();await page.getByRole('button',{name:'New Run',exact:true}).click();
 let frame=page.frameLocator('iframe[title="Formations Expeditions world"]');await frame.locator('#world-grid [data-index]').first().waitFor({timeout:30000});
 await frame.locator('body').evaluate((_,key)=>{const s=JSON.parse(parent.FormationsSave.getItem(key)),W=window.KingdomsWorld;s.seed=123456789;s.region=3;s.world.pos=W.districts[3].home;s.world.explored=W.visible(s.world.pos,true);s.used=[];s.spawned={};s.patrols={};s.spawnClock={};s.spawnCount={};s.surroundIds=[];s.wild={};s.fledUntil={};s.pending=null;s.battlePending=null;parent.FormationsSave.setItem(key,JSON.stringify(s));},key);
 await page.reload();await entry();await page.getByRole('button',{name:'Continue',exact:true}).click();frame=page.frameLocator('iframe[title="Formations Expeditions world"]');await frame.locator('#world-grid [data-index]').first().waitFor({timeout:30000});
 const result=await frame.locator('body').evaluate((_,key)=>{
 const C=parent.FormationsKingdomsCombat,G=parent.FormationsExpeditionGear,s=JSON.parse(parent.FormationsSave.getItem(key)),event=Object.values(window.ExpeditionWorldMode.events()).find(e=>e.boss);if(event.enemy.filter(Boolean).some(x=>x.fusionGrade!==1))throw Error('Unfused final guardian must field Normal recruits');
 const u=(shape,color)=>({shape,color,count:1,fusionGrade:1}),pad=a=>[...a,...Array(10-a.length).fill(null)],recipes=C.arcaneRecipes();
 const builds=[
 {name:'Blue Star Resonance',army:pad([u(10,'Blue'),u(10,'Blue'),u(10,'Blue')]),gear:{weapon:'trailblade',armor:'ironplate',charm:'echo'}},
 {name:'Prismatic Star Resonance',army:pad([u(10,'Purple'),u(10,'Green'),u(10,'Orange')]),gear:{weapon:'trailblade',armor:'barkmail',charm:'prism'}},
 {name:'Red Star Resonance',army:pad([u(10,'Red'),u(10,'Red'),u(10,'Red')]),gear:{weapon:'trailblade',armor:'barkmail',charm:'echo'}},
 {name:'Yellow Star Resonance',army:pad([u(10,'Yellow'),u(10,'Yellow'),u(10,'Yellow')]),gear:{weapon:'sunlance',armor:'barkmail',charm:'echo'}},
 {name:'Arcane Solar Crown',army:pad([u(1,'Blue'),u(3,'White'),u(10,'Red')]),learned:['crown'],gear:{weapon:'suncrest',armor:'ironplate',charm:'scoutcharm'}},
 {name:'Star Ladder',army:pad([u(8,'Blue'),u(9,'Purple'),u(10,'Red')]),gear:{weapon:'trailblade',armor:'ironplate',charm:'wayfarer'}},
 {name:'Mixed Star Resonance',army:pad([u(10,'Red'),u(10,'Brown'),u(10,'Blue')]),gear:{weapon:'trailblade',armor:'ironplate',charm:'echo'}}
 ];
 function simulate(b,seed,geared,opponent=event.enemy){const equip=geared?G.affinity(b.gear,b.army,3,C.arcaneMatchKeys(b.army,b.learned||[]),recipes):undefined;const a=C.create(b.army,opponent,seed,{playerFirst:true,openingSide:0,expeditionParty:true,expeditionPartySize:3,expeditionEnemyFormation:true,expeditionFusion:true,expeditionArcaneKeys:b.learned||[],expeditionGearBySlot:equip,playerFortification:1.1});try{let p=a.step(),n=0;while(!p.done&&++n<100)p=a.step();return p.done&&p.winner===0;}finally{a.close();}}
 const standard=event.enemy.map((u,i)=>u?{...u,fusionGrade:i===event.commander?2:i===0?2:1}:null);
 const normalBuilds=[
 {name:'Balanced Ladder',army:pad([u(6,'Yellow'),u(8,'Brown'),u(10,'Blue')]),gear:{weapon:'sunlance',armor:'ironplate',charm:'wayfarer'}},
 {name:'Star Resonance',army:pad([u(10,'Blue'),u(10,'Red'),u(10,'Blue')]),gear:{weapon:'trailblade',armor:'ironplate',charm:'echo'}},
 {name:'Tidal Constellation',army:pad([u(2,'White'),u(7,'Blue'),u(9,'Blue')]),learned:['tide'],gear:{weapon:'waveblade',armor:'riverguard',charm:'tidecharm'}},
 ].map(b=>({...b,army:b.army.map((u,i)=>u?{...u,fusionGrade:i===2?3:2}:null)}));
 const score=(b,enemy)=>({name:b.name,geared:[101,202,303,404].filter(seed=>simulate(b,seed,true,enemy)).length,unarmed:[101,202,303,404].filter(seed=>simulate(b,seed,false,enemy)).length});
 return {enemy:event.enemy.filter(Boolean),results:builds.map(b=>score(b,event.enemy)),standard:normalBuilds.map(b=>score(b,standard))};
 },key);
 console.log('Unfused actual final guardian, native combat, 4 seeds per build, normal-only: '+JSON.stringify(result));assert(result.results.some(b=>b.geared>=2),'No reliable Normal-only route to the final boss');assert(result.standard.some(b=>b.geared>=2),'No reliable geared standard final-boss build');assert(!errors.length,JSON.stringify(errors));
 }finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
