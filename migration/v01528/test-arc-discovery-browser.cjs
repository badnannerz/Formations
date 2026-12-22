const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
const page=await browser.newPage({viewport:{width:412,height:915},deviceScaleFactor:1,serviceWorkers:'block'});await page.goto('http://127.0.0.1:'+server.address().port);await page.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});
const out=await page.evaluate(()=>{
 const A=window.FormationsArchitects,ensure=(v,m)=>{if(!v)throw Error(m)},game=(mode='wild')=>{const g=f89New({arenaMode110:mode,architects06:true,shapes:3,arena:2,hp:100,difficulty:1,speed:0},1,123);const p=g.p[0];p.tier=5;p.gold=3;p.board=[];p.shop=[];p.ready=false;p.auto=false;p.architect06={offers:['arc'],chosen:'arc',used:0,recipes:[],spent:0};return g;};
 const make=(g,s,c)=>({...f171Unit(s,c,1,1),id:++g.uid,flip245:false});
 const seedFor=(n,i)=>{for(let seed=0;seed<100000;seed++){const v=((Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;if(Math.floor(v*n)===i)return seed;}throw Error('No seed for '+i);};
 const base=game(),all=P261_ARC.filter(d=>!d[7]),pool=A.arcOptions(base.p[0]);
 ensure(all.length===60&&pool.length===60,'All enabled catalogue entries must be available '+pool.length);
 let tiers=0,draws=0,hidden=0,visible=0;
 for(const mode of ['wild','architects'])for(let tier=1;tier<=6;tier++){
  const g=game(mode),p=g.p[0];p.tier=tier;
  const expected=tier<3?[]:all.filter(d=>F112_SHAPE_WEIGHTS[tier][d[3]-1]>0&&f1035Allowed(p,d[2])).map(d=>d[0]);
  ensure(JSON.stringify(A.arcOptions(p).map(d=>d.key))===JSON.stringify(expected),'tier or color filter '+mode+' '+tier);
  const opts=A.choices(p,3,g.round);
  ensure(opts.length===(expected.length?1:0),'power must be one random option');tiers++;
 }
 for(const [i,d] of pool.entries()){
  const g=game(),p=g.p[0];g.seed=seedFor(pool.length,i);const opts=A.choices(p,3,g.round),seed=g.seed;
  ensure(opts.length===1&&opts[0].name==='Discover a random anchor'&&JSON.stringify(opts[0].args)==='{}','choice leaks recipe');
  ensure(!A.execute(g,0,{args:{recipe:d.key}})&&g.seed===seed&&p.gold===3,'forged choice altered state');
  ensure(f77Action(g,0,{act:'architectpower',args:opts[0].args}),'purchase rejected '+d.key);
  const u=p.board[0],r=all.find(x=>x[0]===d.key);
  ensure(p.board.length===1&&u.lv===1&&u.co===d.color&&F83_CORNERS[u.sh]===d.corners&&p.gold===0&&p.architect06.lastRecipe===d.key,'wrong purchase '+d.key);
  ensure(!A.execute(g,0,{args:{}}),'second power accepted');
  const markup=A.arcDiscoveryMarkup(p),bp=A.arcBlueprints(p);
  if(HF94_KEYS.has(d.key)){hidden++;ensure(!bp.length&&!markup.includes(d.name)&&!markup.includes('data-blueprint')&&markup.includes('Hidden Arcane'),'hidden blueprint/name leaked');}
  else{visible++;ensure(bp.length===1&&bp[0][0]===d.key&&markup.includes('data-blueprint'),'visible blueprint missing');}
  for(const c of d.companions)ensure(A.arcShopClue(p,make(g,c,0))===(HF94_KEYS.has(d.key)?'Arcane clue':'Arcane blueprint match'),'missing clue '+d.key);
  const unrelated=Array.from({length:10},(_,i)=>i+1).find(s=>s!==d.corners&&!d.companions.includes(s));ensure(!A.arcShopClue(p,make(g,unrelated,0)),'unrelated clue');
  draws++;
 }
 const bad=game(),p=bad.p[0];p.gold=2;ensure(!A.choices(p,3,bad.round).length,'insufficient gold');p.gold=3;p.board=Array.from({length:p219Capacity(p)},()=>make(bad,1,0));ensure(!A.choices(p,3,bad.round).length,'full army');p.board=[];p.ready=true;ensure(!A.choices(p,3,bad.round).length,'ready');p.ready=false;
 // Test actual player-facing entry point: render a real solo arena, buy a known
 // seeded hidden draw through the on-screen Arc button, then reopen it.
 const g=game(),v=g.p[0],hiddenIndex=pool.findIndex(d=>HF94_KEYS.has(d.key)),d=pool[hiddenIndex],r=all.find(x=>x[0]===d.key);
 g.seed=seedFor(pool.length,hiddenIndex);v.shop=[make(g,d.companions[0],0),make(g,Array.from({length:10},(_,i)=>i+1).find(s=>s!==d.corners&&!d.companions.includes(s)),0)];
 f77={mode:'cpu',side:0,g,selected:-1,playSpeed:0,animId:null};f77Render();
 return {tiers,draws,hidden,visible,hiddenName:d.name,hiddenKey:d.key};
});
console.log(JSON.stringify(out));assert.equal(out.draws,60);assert.equal(out.tiers,12);assert(out.hidden>0&&out.visible>0);
const button=page.locator('.a106-architect');await button.click();const dialog=page.locator('#architect06-dialog');await dialog.getByRole('button',{name:'Discover a random anchor · 3g'}).click();
await page.waitForFunction(()=>f77.g.p[0].architect06.recipes.length===1);
assert.equal(await page.evaluate(()=>f77.g.p[0].architect06.lastRecipe),out.hiddenKey);
assert.equal(await page.locator('.f86 [data-zone="shop"].a06-relevant').count(),1);
assert.equal(await page.locator('.f86 [data-zone="shop"].a06-relevant').getAttribute('data-arc-clue'),'Arcane clue');
await button.click();assert((await dialog.innerText()).includes('Follow the violet shop clues'));assert(!(await dialog.innerText()).includes(out.hiddenName));assert.equal(await dialog.locator('[data-blueprint]').count(),0);
console.log('PASS all 60 seeded purchases, 12 tier/mode filters, forged choice rejection, payment/capacity/once-per-round, hidden clue without blueprint; actual mobile-width Arena purchase and shop highlight.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
