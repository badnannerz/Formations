const {chromium}=require('playwright'),fs=require('node:fs');
(async()=>{const variant=process.argv[2],seed=+process.argv[3],size=+process.argv[4];const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsArchitects);
const out=await page.evaluate(({variant,seed,size})=>{
 const g=f89New({shapes:size,hp:100,arena:4,difficulty:1,speed:0,flipEnabled:true,architects06:false},0,seed),rotate=seed%4;
 const types=['platinum','formation','formation','counter'];g.p.forEach((p,i)=>p.cpuStyle06=types[(i+rotate)%4]);
 const stats=g.p.map((p,i)=>({i,style:p.cpuStyle06,spend:{},income:0,sales:0,unused:0,firstPlat:null,firstComplexPlat:null,firstFullGold:null,firstComplexGold:null,history:[]}));
 const unit=u=>[F83_CORNERS[u.sh],F77_CO[u.co],u.lv];
 const complex=u=>F83_CORNERS[u.sh]>=4&&![0,1,3,10].includes(u.co);
 const oldAction=f77Action;
 f77Action=function(game,i,m){const p=game.p[i],s=stats[i],pre=p?.gold;
 const ok=oldAction(game,i,m);if(game===g&&ok&&s&&Number.isFinite(pre)){const delta=pre-p.gold;if(delta>0)s.spend[m.act]=(s.spend[m.act]||0)+delta;if(delta<0)s.sales-=delta;}return ok;};
 for(let k=0;k<42&&g.champion===null;k++){
 for(let i=0;i<4;i++){const p=g.p[i],s=stats[i];if(p.hp<=0)continue;s.income+=p.gold;
 let steps=0;for(const _ of f123CPUPlan(g,i))if(++steps>500)throw Error('runaway planner');
 if(!p.ready||p.gold<0||p.board.length>p219Capacity(p))throw Error('invalid CPU round');
 const a=p.board.slice(0,size),pl=a.filter(u=>u.lv===3),cg=a.filter(u=>u.lv===2&&complex(u)),cp=pl.filter(complex);
 const spent=Object.values(s.spend).reduce((x,y)=>x+y,0);
 const snap={round:g.round,hp:p.hp,tier:p.tier,goldSpent:spent,goldIncome:s.income,board:a.map(unit)};
 if(pl.length&&!s.firstPlat)s.firstPlat=snap;if(cp.length&&!s.firstComplexPlat)s.firstComplexPlat=snap;
 if(a.length===size&&a.every(u=>u.lv>=2)&&!s.firstFullGold)s.firstFullGold=snap;
 if(cg.length>=Math.ceil(size/2)&&!s.firstComplexGold)s.firstComplexGold=snap;
 s.unused+=p.gold;s.history.push(snap);
 }
 f89ResolveCore(g,false);if(g.champion!==null)break;f89Round(g);
 }
 return {variant,seed,size,round:g.round,winner:g.champion,players:stats.map((s,i)=>({...s,hp:g.p[i].hp,final:g.p[i].board.slice(0,size).map(unit)}))};
},{variant,seed,size});console.log('RESULT '+JSON.stringify({...out,players:out.players.map(({history,...p})=>p)}));fs.writeFileSync('economy-'+variant+'-'+seed+'-'+size+'.json',JSON.stringify(out,null,2));await browser.close();})().catch(e=>{console.error(e);process.exit(1)});
