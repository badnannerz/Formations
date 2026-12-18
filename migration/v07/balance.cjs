const {chromium}=require('playwright'),fs=require('node:fs');
(async()=>{const size=Number(process.argv[2]),start=Number(process.argv[3]),count=Number(process.argv[4]||10),browser=await chromium.launch({headless:true,args:['--no-sandbox']});const out=[];
try{const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});
await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsArchitects?.utility07);
for(let k=start;k<start+count;k++){
 const rows=await page.evaluate(({size,k})=>{
 const A=FormationsArchitects,families=['Recruitment','Crafting','Formation','Combat'],styles=['platinum','formation','counter'];
 const seed=(1000003+size*100003+k*7919)>>>0;
 const assignments=families.map((family,i)=>A.activeRoster.filter(a=>a.family===family)[(k+i*Math.floor(k/4)+Math.floor(k/16))%4].id);
 const ids=Array.from({length:4},(_,i)=>assignments[(i+k)%4]);
 const check=(v,msg)=>{if(!v)throw Error(msg);};
 return ['legacy','candidate','off'].map(mode=>{
  const g=f89New({shapes:size,hp:100,arena:4,difficulty:1,speed:0,flipEnabled:true,architects06:true,architectAI07:mode==='candidate'},0,seed);
  const data=g.p.map((p,i)=>({i,id:ids[i],style:styles[(i+Math.floor(k/4))%3],rounds:0,uses:0,spent:0,firstGold:null,firstPlat:null,battles:0,battleWins:0,power:0,elimination:null,hp:100}));
  g.p.forEach((p,i)=>{p.cpuStyle06=data[i].style;p.architect06.offers=[ids[i]];p.architect06.chosen=ids[i];if(mode==='off')delete p.architect06;});
  if(mode==='off')g.settings.architects06=false;
  for(let round=0;round<60&&g.champion===null;round++){
   for(let i=0;i<4;i++){const p=g.p[i],d=data[i];if(p.hp<=0)continue;d.rounds++;
    let steps=0;const spent=p.architect06?.spent||0;for(const _ of f123CPUPlan(g,i))if(++steps>300)throw Error('planner runaway '+i);
    check(p.ready&&p.gold>=0&&p.board.length<=p219Capacity(p),'invalid CPU state');
    const delta=(p.architect06?.spent||0)-spent;if(delta>0){d.uses++;d.spent+=delta;}
    if(d.firstGold===null&&p.board.some(u=>u.lv>=2))d.firstGold=g.round;
    if(d.firstPlat===null&&p.board.some(u=>u.lv===3))d.firstPlat=g.round;
    const b=f183Active(p.board,size);d.power=b.length?f99ArmyPower(b,f77Combos(b,false,true)).total:0;
   }
   const boards=g.p.map(p=>JSON.stringify(p.board));f89ResolveCore(g,false);check(g.p.every((p,i)=>JSON.stringify(p.board)===boards[i]),'combat modified persistent board');
   for(let i=0;i<4;i++){const d=data[i],p=g.p[i],r=g.results[i];if(r){d.battles++;if(r.winner>=0&&(r.winner===0?r.a:r.b)===i)d.battleWins++;}if(p.hp<=0&&d.elimination===null)d.elimination=g.round;d.hp=p.hp;}
   if(g.champion===null)f89Round(g);
  }
  const ranked=data.slice().sort((a,b)=>(b.elimination??Infinity)-(a.elimination??Infinity)||b.hp-a.hp);
  for(const d of data){const equal=ranked.filter(q=>q.elimination===d.elimination&&q.hp===d.hp);d.placement=equal.reduce((s,q)=>s+ranked.indexOf(q)+1,0)/equal.length;d.win=g.champion===d.i;}
  return {size,k,seed,mode,completed:g.champion!==null,round:g.round,winner:g.champion,players:data};
 });
 },{size,k});out.push(...rows);console.log('RESULT '+JSON.stringify(rows.map(r=>({size:r.size,k:r.k,mode:r.mode,winner:r.winner,completed:r.completed,round:r.round}))));
 fs.writeFileSync('architect-balance-'+size+'-'+start+'.json',JSON.stringify(out));
}
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
