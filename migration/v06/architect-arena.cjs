const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});const size=+process.argv[2],seats=+process.argv[3],seed=+process.argv[4];await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsArchitects);
const out=await page.evaluate(({size,seats,seed})=>{
 const g=f89New({shapes:size,hp:100,arena:seats,difficulty:1,speed:0,flipEnabled:true,architects06:true},0,seed),uses=[],firstPlat={},timeline=[];
 const check=(ok,msg)=>{if(!ok)throw Error(msg);};
 check(g.p.length===seats&&g.p.every(p=>p.architect06?.chosen),'invalid CPU draft');
 const ids=g.p.flatMap(p=>p.architect06.offers);check(new Set(ids).size===ids.length,'duplicate offers');
 for(let round=0;round<42&&g.champion===null;round++){
  for(let i=0;i<g.p.length;i++){const p=g.p[i];if(p.hp<=0)continue;
   const before=p.architect06.spent;let steps=0;for(const _ of f123CPUPlan(g,i))if(++steps>300)throw Error('planner runaway '+i);
   check(p.ready,'CPU not ready '+i);check(p.gold>=0,'negative gold');check(p.board.length<=p219Capacity(p),'inventory overflow');
   if(p.architect06.spent>before)uses.push({round:g.round,seat:i,name:p.architect06.chosen,cost:p.architect06.spent-before});
   if(!firstPlat[i]&&p.board.some(u=>u.lv===3))firstPlat[i]=g.round;
  }
  const boards=g.p.map(p=>JSON.stringify(p.board));f89ResolveCore(g,false);check(g.p.every((p,i)=>JSON.stringify(p.board)===boards[i]),'combat modified persistent recruits');
  timeline.push({round:g.round,alive:g.p.filter(p=>p.hp>0).length});
  if(g.champion!==null)break;f89Round(g);
 }
 check(g.champion!==null,'Arena not complete by cap');return {size,seats,seed,round:g.round,winner:g.champion,players:g.p.map((p,i)=>({i,style:p.cpuStyle06,architect:p.architect06.chosen,spent:p.architect06.spent,hp:p.hp,tier:p.tier,platRound:firstPlat[i]??null,board:p.board.slice(0,size).map(u=>[F83_CORNERS[u.sh],F77_CO[u.co],u.lv])})),uses,timeline};
},{size,seats,seed});assert.ok(out.uses.length>0,'no Architect power usage');console.log('RESULT '+JSON.stringify(out));require('node:fs').writeFileSync('architect-arena-'+size+'-'+seed+'.json',JSON.stringify(out,null,2));await browser.close();})().catch(e=>{console.error(e);process.exit(1)});
