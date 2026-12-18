const {chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
 const n=+process.argv[2],mode=process.argv[3]||'standard';
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsArchitects);
 const result=await page.evaluate(({n,mode})=>{
 const unit=(s,c,l=2,f=false)=>({...f171Unit(s,c,1,l),flip245:f}),primary=[0,1,3],f=mode==='flipped';
 const gold=(ss,cs)=>ss.map((s,i)=>unit(s,cs[i%cs.length],2,f)),rows=[];
 const patterns=n===3?[[4,7,10],[6,8,10],[4,8,4],[5,5,5],[8,8,8],[5,7,9]]:n===5?[[6,7,8,9,10],[2,4,6,8,10],[4,6,8,6,4],[5,5,5,5,5],[8,8,8,8,8],[4,5,6,7,8]]:[[4,5,6,7,8,9,10],[4,6,8,10,8,6,4],[4,5,6,7,6,5,4],[5,5,5,5,5,5,5],[8,8,8,8,8,8,8],[3,4,5,6,7,8,9]];
 const colors=[{kind:'primary',cs:[0]},{kind:'primary',cs:[1]},{kind:'primary',cs:[3]},{kind:'secondary',cs:[2]},{kind:'secondary',cs:[4]},{kind:'secondary',cs:[5]},{kind:'tertiary',cs:[13]},{kind:'tertiary',cs:[16]},{kind:'tertiary',cs:[18]},{kind:'mixed complex',cs:[5,21,2]},{kind:'mixed complex',cs:[4,7,2]},{kind:'mixed complex',cs:[13,11,16]},{kind:'mixed complex',cs:[5,8,2]},{kind:'mixed complex',cs:[2,12,5]}];
 const teams=patterns.slice(0,3).flatMap(ss=>colors.filter(x=>['secondary','mixed complex'].includes(x.kind)).map(({kind,cs})=>({kind,ss,cs,board:gold(ss,cs)})));
 // Gold control with low shapes; keeps shape progression separate from color complexity.
 const low=Array.from({length:n},(_,i)=>1+i%3);
 for(const c of primary)teams.push({kind:'low primary control',ss:low,cs:[c],board:gold(low,[c])});
 // True Arcane recipes (no assumption that every arrangement activates a recipe).
 for(const d of P261_ARC.filter(d=>!!d[7]===f&&d[3]>=4&&d[4]>=3&&d[5]>=3).slice(0,3)){
  const ss=[d[4],d[3],d[5],...Array.from({length:n-3},(_,i)=>7+i%3)],cs=[5,d[2],2,...Array.from({length:n-3},(_,i)=>[13,16,18][i%3])],board=gold(ss,cs);
  teams.push({kind:'arcane recipe',ss,cs,board,recipe:d[1]});
 }
 const scenarios=['equal copies','normal entourage','gold entourage'];
 function opponent(sh,c,scenario){
  const anchor=unit(sh,c,3,f),rest=[];
  const count=scenario==='equal copies'?n-3:n-1;
  for(let i=0;i<count;i++){
   if(scenario==='premium support entourage')rest.push(unit([4,6,8,10,5,7][i],[7,6,21,2,5,12][i],2,f));
   else rest.push(unit(1+(i+sh)%3,c,scenario==='normal entourage'?1:2,f));
  }
  // Keep anchor in the center of the deployed army.
  rest.splice(Math.floor(rest.length/2),0,anchor);return rest;
 }
 const summaries=new Map(),examples=new Map();
 function add(key,w,l,d){const x=summaries.get(key)||{key,w:0,l:0,d:0};x.w+=w;x.l+=l;x.d+=d;summaries.set(key,x);}
 const seeds=[101,202];
 for(const sh of [1,2,3])for(const c of primary)for(const scenario of scenarios){
  const b=opponent(sh,c,scenario);
  for(const t of teams){
   let w=0,l=0,d=0;
   for(const seed of seeds)for(const swap of [false,true]){const r=f172Fight(t.board,b,seed,swap).winner;if(r<0)d++;else if(r===(swap?1:0))w++;else l++;}
   const row={sh,c:F77_CO[c],scenario,kind:t.kind,ss:t.ss,cs:t.board.map(u=>F77_CO[u.co]),recipe:t.recipe,w,l,d};
   rows.push(row);add(scenario+' / '+t.kind,w,l,d);add(scenario+' / '+t.kind+' / P'+sh,w,l,d);
   if(t.kind!=='low primary control'&&t.kind!=='primary'){
    add(scenario+' / complex combined',w,l,d);add(scenario+' / complex combined / P'+sh,w,l,d);add(scenario+' / complex combined / '+F77_CO[c],w,l,d);
    const key=scenario+' / '+t.ss.join(',')+' / '+row.cs.join(',');
    const x=examples.get(key)||{scenario,ss:t.ss,cs:row.cs,kind:t.kind,recipe:t.recipe,w:0,l:0,d:0};x.w+=w;x.l+=l;x.d+=d;examples.set(key,x);
   }
  }
 }
 const score=x=>(x.w+x.d*.5)/(x.w+x.l+x.d);
 const summary=[...summaries.values()].map(x=>({...x,rate:score(x)}));
 const top=scenarios.flatMap(scenario=>[...examples.values()].filter(x=>x.scenario===scenario).sort((a,b)=>score(b)-score(a)||a.w-b.w).slice(0,5).map(x=>({...x,rate:score(x)})));
 return {n,mode,teams:teams.length,battles:rows.reduce((s,x)=>s+x.w+x.l+x.d,0),summary,top,rows};
 },{n,mode});
 console.log('RESULT '+JSON.stringify({...result,rows:undefined}));fs.writeFileSync('low-plat-'+n+'-'+mode+'.json',JSON.stringify(result,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
