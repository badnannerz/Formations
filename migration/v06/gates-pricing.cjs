const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});
 const policy=process.argv[2],gate=+process.argv[3],expensive=process.argv[4]==='expensive',seeds=[101,202,303,404,505,606];
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 await page.waitForFunction(()=>typeof f89New==='function'&&!!window.p294Journey);
 await page.addScriptTag({path:require('node:path').join(__dirname,'evolution-pricing.js')});
 const out=await page.evaluate(({policy,gate,seeds,expensive})=>{
  const ex=window.installEvolutionGates({platinumTier:gate,expensive,rushSeats:policy==='rush'?[0]:[]});
  // Validate actual fusion and crafting functions at each boundary.
  const unit=(sh,co,lv)=>f171Unit(sh,co,1,lv),checks=[];
  for(const lv of [1,2]){
   const g=f89New({shapes:3,hp:100,arena:4,difficulty:1},1,99),p=g.p[0];p.board=Array.from({length:3},()=>unit(1,0,lv));p.gold=100;
   for(const tier of [ex.fusionTier(lv+1)-1,ex.fusionTier(lv+1)]){p.tier=tier;const got=ex.scope(g,0,()=>!!f80Fusion(p.board,0,p.board.map(u=>u.id),'auto'));checks.push({type:'fusion',lv,tier,got,expected:tier>=ex.fusionTier(lv+1)});}
  }
  for(const lv of [2,3]){
   const g=f89New({shapes:3,hp:100,arena:4,difficulty:1},1,99),p=g.p[0];p.board=[unit(1,0,lv),unit(1,0,1)];p.gold=100;
   for(const tier of [ex.modificationTier(lv)-1,ex.modificationTier(lv)]){p.tier=tier;checks.push({type:'add',lv,tier,got:!!p244Adjusted(p,'party',0,1),expected:tier>=ex.modificationTier(lv)},{type:'merge',lv,tier,got:!!f121Merge(p,'party',0,1,'add','shape'),expected:tier>=ex.modificationTier(lv)});}
  }
  const rows=[];
  for(const seed of seeds){const g=f89New({shapes:3,hp:100,arena:4,difficulty:1,speed:0,flipEnabled:true},1,seed),p=g.p[0];p.auto=true;let plat=null,post=0,postN=0,wins=0,battles=0;
   for(let k=0;k<45&&p.hp>0&&g.champion===null;k++){
    for(let side=0;side<g.p.length;side++)if(g.p[side].hp>0){let steps=0;for(const _ of f123CPUPlan(g,side))if(++steps>300)throw Error('Planner did not terminate');}
    if(!plat&&p.board.some(u=>u.lv===3))plat={round:g.round,hp:p.hp,tier:p.tier,shape:F83_CORNERS[p.board.find(u=>u.lv===3).sh]};
    f89ResolveCore(g,false);const rec=g.results[0];if(rec){const w=rec.winner===(rec.a===0?0:1);wins+=+w;battles++;if(plat){post+=+w;postN++;}}if(g.champion!==null||p.hp<=0)break;f89Round(g);
   }
   rows.push({seed,won:g.champion===0,round:g.round,hp:p.hp,plat,post,postN,wins,battles,final:p.board.slice(0,3).map(u=>[F83_CORNERS[u.sh],F77_CO[u.co],u.lv]),tier:p.tier});
  }
  return {policy,gate,expensive,checks,rows};
 },{policy,gate,seeds,expensive});
 for(const c of out.checks)assert.equal(c.got,c.expected,JSON.stringify(c));
 console.log('RESULT '+JSON.stringify(out));
 require('node:fs').writeFileSync('gates-'+gate+'-'+policy+'.json',JSON.stringify(out,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
