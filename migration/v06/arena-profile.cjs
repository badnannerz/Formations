/* Full Arena economy + real CPU opponents. Isolated browser; no production saves. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const policy=process.argv[2]||'normal', shard=+process.argv[3]||0, seeds=[101,202,303,404,505,606].slice(shard*3,shard*3+3);
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});
 page.on('pageerror',e=>console.error('PAGE ERROR',e.message));
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 await page.waitForFunction(()=>typeof f89New==='function'&&typeof f123CPUPlan==='function'&&typeof f99ArmyPower==='function'&&!!window.p294Journey);
 const results=[];
 for(const seed of seeds){
 const r=await page.evaluate(({seed,policy})=>{
  if(document.documentElement.dataset.ruleset!=='pure')throw Error('Expected Pure');
  const stats={};let profile=false;
  function wrap(name,fn,assign){assign(function(...args){if(!profile)return fn.apply(this,args);const t=performance.now();try{return fn.apply(this,args)}finally{const s=stats[name]??={calls:0,ms:0,max:0};const elapsed=performance.now()-t;s.calls++;s.ms+=elapsed;s.max=Math.max(s.max,elapsed);}});}
  const original={power:f99ArmyPower,combos:f77Combos,preview:f120Preview,fight:f89PairFight};
  wrap('armyPower',original.power,x=>f99ArmyPower=x);wrap('combos',original.combos,x=>f77Combos=x);wrap('fusionPreview',original.preview,x=>f120Preview=x);
  const g=f89New({shapes:3,hp:100,arena:4,difficulty:1,speed:0,flipEnabled:true},1,seed);
  const p=g.p[0];if(policy==='normal')p.auto=true;const circle=F83_CORNERS.indexOf(1),moon=F83_CORNERS.indexOf(2),scope=['shape','color','shape+color'];
  let focus=null,platinumRound=null,platinumHP=null,afterWins=0,afterBattles=0,preWins=0,preBattles=0,adjusted=0,merged=0,rolls=0,tiers=0,cpuSteps=0,cpuMs=0,cpuMax=0,battleMs=0;
  const log=[], act=m=>f77Action(g,0,m), active=b=>f183Active(b,3), pow=b=>f99ArmyPower(active(b),f77Combos(active(b),false,true)).total;
  const sig=()=>p.board.map(u=>[u.id,u.sh,u.co,u.lv,u.n,+!!u.flip245].join(':')).join('|');
  const target=u=>u&&u.sh===circle&&(u.co===focus||u.co===10);
  const anchor=()=>p.board.find(u=>u.lv===3);
  function fuse(){return act({act:'confirmfusion',boardKey:sig()});}
  function move(i,j){return i===j||act({act:'move',i,j});}
  function arrangeFusion(){
   for(let tries=0;tries<4;tries++){let did=false;
    for(const lv of [2,1]){const ids=p.board.filter(u=>target(u)&&u.lv===lv).slice(0,3).map(u=>u.id);if(ids.length!==3)continue;
     for(let j=0;j<3;j++){const i=p.board.findIndex(u=>u.id===ids[j]);if(i<0||!move(i,j))throw Error('Fusion arrangement failed');}
     if(!fuse())throw Error('Legal target fusion rejected');did=true;break;}
    if(!did)break;
   }
  }
  function order(){for(let pass=0;pass<2;pass++){let best=null,v=pow(p.board);for(let i=0;i<p.board.length;i++)for(let j=0;j<p.board.length;j++)if(i!==j){const b=p.board.slice();b.splice(j,0,b.splice(i,1)[0]);const w=pow(b);if(w>v+.01){best={i,j};v=w;}}if(!best||!move(best.i,best.j))break;}}
  function rush(){
   if(focus===null){const stock=p.shop;const cs=[...new Set(stock.map(u=>u.co).filter(c=>c!==10))];focus=cs.sort((a,b)=>stock.filter(u=>u.co===b&&u.sh===circle).length-stock.filter(u=>u.co===a&&u.sh===circle).length||stock.filter(u=>u.co===b).length-stock.filter(u=>u.co===a).length||a-b)[0]??0;}
   for(let k=0;k<24&&!anchor();k++){
    arrangeFusion();if(anchor())break;
    let changed=false;
    const i=p.board.findIndex(u=>u.co===focus&&u.sh===moon&&u.lv===1);
    if(i>=0&&p.gold>=1&&act({act:'adjustshape',z:'party',i,delta:-1,unit:p.board[i].id,stance:!!p.flip245,shape:p.board[i].sh})){adjusted++;continue;}
    let pick=p.shop.map((u,i)=>({u,i})).filter(({u})=>(target(u)||u.co===focus&&u.sh===moon&&u.lv===1)&&f102Cost(u)+(u.sh===moon?1:0)<=p.gold).sort((a,b)=>Number(target(b.u))-Number(target(a.u))||b.u.lv-a.u.lv)[0];
    if(pick){
     if(p.board.length>=p219Capacity(p)){const j=p.board.findIndex(u=>!target(u));if(j>=0&&act({act:'sell',i:j}))changed=true;}
     if(p.board.length<p219Capacity(p)&&act({act:'buyat',i:pick.i,j:p.board.length})){changed=true;continue;}
    }
    if(p.board.length<3){const q=p.shop.map((u,i)=>({u,i})).filter(({u})=>f102Cost(u)<=p.gold).sort((a,b)=>pow([...p.board,b.u])-pow([...p.board,a.u]))[0];if(q&&act({act:'buyat',i:q.i,j:p.board.length}))continue;}
    if(p.gold>=4&&act({act:'roll'})){rolls++;continue;}
    if(!changed)break;
   }
   arrangeFusion();order();
   if(p.shop.some(u=>target(u)||u.co===focus&&u.sh===moon)&&!p.frozen)act({act:'freeze'});
  }
  function mature(flex){
   for(let k=0;k<14;k++){let best=null;const before=pow(p.board),old=anchor();if(!old)break;
    const consider=(b,m,cost)=>{if(!b.some(u=>u.lv===3)||b.length<Math.min(3,p.board.length))return;const v=pow(b)-before-2*cost;if(v>0.01&&(!best||v>best.v))best={m,v};};
    // Prefer combat-effective buys; keep the platinum anchor.
    for(const [i,u] of p.shop.entries()){
     if(p.gold>=f102Cost(u)&&p.board.length<p219Capacity(p))for(let j=0;j<=Math.min(3,p.board.length);j++){const b=p.board.slice();b.splice(j,0,u);consider(b,{act:'buyat',i,j},f102Cost(u));}
     if(p.board.length>=3)for(let sell=0;sell<p.board.length;sell++){const donor=p.board[sell];if(donor.lv===3||p.gold+f106Sell(donor)<f102Cost(u))continue;const after=p.board.filter((_,j)=>j!==sell);for(let j=0;j<=Math.min(3,after.length);j++){const b=after.slice();b.splice(j,0,u);consider(b,[{act:'sell',i:sell},{act:'buyat',i,j}],f102Cost(u)-f106Sell(donor));}}
    }
    if(flex){const i=p.board.indexOf(old);
     for(const delta of [-1,1]){const u=p244Adjusted(p,'party',i,delta);if(u){const b=p.board.slice();b[i]=u;consider(b,{act:'adjustshape',z:'party',i,delta,unit:old.id,stance:!!p.flip245,shape:old.sh},p259AdjustCost(delta,old));}}
     for(const [j,u] of p.shop.entries())for(const s of scope){const r=window.p218Test?.mergeOffer(p,i,j,s);if(!r)continue;const b=p.board.slice();b[i]=r.u;consider(b,{act:'shoparmymerge',i,j,scope:s},r.cost);}
     for(let j=0;j<p.board.length;j++)if(j!==i)for(const s of scope){const u=f121Merge(p,'party',i,j,'add',s);if(!u)continue;const b=p.board.slice();b[i]=u;b.splice(j,1);consider(b,{act:'partycombine',i,j,scope:s,op:'add'},f111MergeCost(s,old,p.board[j]));}
    }
    if(best){const actions=Array.isArray(best.m)?best.m:[best.m];let ok=true;for(const m of actions){if(!act(m)){ok=false;break;}if(m.act==='adjustshape')adjusted++;if(m.act.includes('merge')||m.act==='partycombine')merged++;}if(ok){const preview=f120Preview(p.board);if(preview.length<p.board.length&&pow(preview)>=pow(p.board))fuse();continue;}}
    if(p.tier<6&&g.round>=F102_AI_ROUND[p.tier]&&p.gold>=f77Upgrade(p)&&act({act:'tier'})){tiers++;continue;}
    if(p.gold>=4&&act({act:'roll'})){rolls++;continue;}break;
   }order();
  }
  for(let round=1;round<=45&&g.champion===null&&p.hp>0;round++){
   const t=performance.now();if(policy==='normal'){profile=true;for(const _ of f123CPUPlan(g,0)){cpuSteps++;}profile=false;cpuMs+=performance.now()-t;}else{if(!anchor())rush();if(anchor()&&platinumRound===null){platinumRound=g.round;platinumHP=p.hp;}if(anchor())mature(policy==='flex');if(!p.ready)act({act:'ready'});}
   if(policy==='normal'&&p.board.some(u=>u.lv===3&&u.sh===circle)&&platinumRound===null){platinumRound=g.round;platinumHP=p.hp;}
   for(let side=1;side<g.p.length;side++)if(g.p[side].hp>0){const iter=f123CPUPlan(g,side);profile=true;let a;do{const t=performance.now();a=iter.next();const d=performance.now()-t;cpuMs+=d;cpuMax=Math.max(cpuMax,d);cpuSteps++;}while(!a.done);profile=false;}
   const bt=performance.now();f89ResolveCore(g,false);battleMs+=performance.now()-bt;
   const rec=g.results[0];if(rec){const won=rec.winner===(rec.a===0?0:1);if(platinumRound!==null){afterBattles++;afterWins+=+won;}else{preBattles++;preWins+=+won;}}
   log.push({round:g.round,hp:p.hp,tier:p.tier,board:p.board.slice(0,3).map(u=>[F83_CORNERS[u.sh],F77_CO[u.co],u.lv])});
   if(g.champion!==null||p.hp<=0)break;f89Round(g);
  }
  f99ArmyPower=original.power;f77Combos=original.combos;f120Preview=original.preview;
  return {seed,policy,won:g.champion===0,eliminated:p.hp<=0,round:g.round,hp:p.hp,platinumRound,platinumHP,preWins,preBattles,afterWins,afterBattles,adjusted,merged,rolls,tiers,cpuSteps,cpuMs,cpuMax,battleMs,stats,log,focus:focus===null?null:F77_CO[focus],finalAnchor:anchor()?{shape:F83_CORNERS[anchor().sh],color:F77_CO[anchor().co]}:null};
 },{seed,policy});
 console.log('RESULT '+JSON.stringify(r));results.push(r);
 await page.reload({waitUntil:'load'});await page.waitForFunction(()=>!!window.p294Journey);
 }
 require('node:fs').writeFileSync('arena-'+policy+'-'+shard+'.json',JSON.stringify(results,null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
