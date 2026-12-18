const {chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
 const variant=process.argv[2],size=+process.argv[3],level=+process.argv[4],suite=process.argv[5]||'shapes';
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:8765/'+(variant==='old'?'baseline/':'candidate/'),{waitUntil:'load'});
 await page.waitForFunction(()=>typeof f172Fight==='function'&&!!window.p294Journey);
 const result=await page.evaluate(({size,level,suite,variant})=>{
 const colors=[0,1,3,2,4,5,6,7,8,9,11,12,21,13,14,15,16,17,18,19,20,10],primary=[0,1,3],seeds=[101,202,303],rows=[],stat=new Map();
 const unit=(s,c,l=level,f=false)=>({...f171Unit(s,c,1,l),flip245:f});
 function board(ss,cs,l=level,f=false){return Array.from({length:size},(_,i)=>unit(ss[i%ss.length],cs[i%cs.length],l,f));}
 function run(a,b,ss=seeds){let wins=0,losses=0,draws=0;for(const seed of ss)for(const swap of [false,true]){const w=f172Fight(a,b,seed,swap).winner;if(w<0)draws++;else if(w===(swap?1:0))wins++;else losses++;}return {wins,losses,draws};}
 function accumulate(key,r,reverse=false){const x=stat.get(key)||{key,wins:0,losses:0,draws:0};x.wins+=reverse?r.losses:r.wins;x.losses+=reverse?r.wins:r.losses;x.draws+=r.draws;stat.set(key,x);}
 if(suite==='shapes'){
  const shapeKeys=Array.from({length:20},(_,i)=>({s:1+i%10,f:i>=10,key:(i>=10?'F':'S')+(1+i%10)}));
  for(let i=0;i<shapeKeys.length;i++)for(let j=i+1;j<shapeKeys.length;j++){
   const a=shapeKeys[i],b=shapeKeys[j];
   const r={wins:0,losses:0,draws:0};for(const c of primary){const q=run(board([a.s],[c],level,a.f),board([b.s],[c],level,b.f),[101,202]);for(const k of Object.keys(r))r[k]+=q[k];}
   rows.push({a:a.key,b:b.key,...r});accumulate(a.key,r);accumulate(b.key,r,true);
  }
 }else if(suite==='colors'){
  for(let i=0;i<colors.length;i++)for(let j=i+1;j<colors.length;j++){
   const a=colors[i],b=colors[j],r={wins:0,losses:0,draws:0};
   for(const ss of [[1],[5],[8],[2,4,6,8,10]]){const q=run(board(ss,[a]),board(ss,[b]),[101,202]);for(const k of Object.keys(r))r[k]+=q[k];}
   const ka=F77_CO[a],kb=F77_CO[b];rows.push({a:ka,b:kb,...r});accumulate(ka,r);accumulate(kb,r,true);
  }
 }else if(suite==='platinum'){
  for(const sh of [1,5,10])for(const c of primary)for(let opp=1;opp<=10;opp++)for(const co of primary){
   const r=run([unit(sh,c,3)],board([opp],[co],2));const key='P'+sh;rows.push({a:key,b:'G'+opp,c:F77_CO[c],co:F77_CO[co],...r});accumulate(key,r);accumulate('G'+opp,r,true);
  }
 }else if(suite==='support'){
  const patterns=size===3?[[1,3,5],[4,7,10],[2,4,2],[5,5,5]]:size===5?[[1,3,5,7,9],[2,4,6,8,10],[2,4,6,4,2],[5,5,5,5,5]]:[[1,2,3,4,5,6,7],[2,3,4,5,4,3,2],[4,5,6,7,8,9,10],[5,5,5,5,5,5,5]];
  for(const s of [6,7,8,9,11,12,19,20,21,10])for(const pattern of patterns)for(const position of [0,Math.floor(size/2)])for(const c of [0,1,3,2,4,5]){
    const cs=Array(size).fill(c);cs[position]=s;const r=run(board(pattern,cs),board(pattern,[c]),[101,202]);
    const key=F77_CO[s]+(position===0?' edge':' center');rows.push({a:key,b:F77_CO[c],pattern,...r});accumulate(key,r);
  }
 }
 const summary=[...stat.values()].map(x=>({...x,rate:(x.wins+x.draws*.5)/(x.wins+x.losses+x.draws)})).sort((a,b)=>b.rate-a.rate);
 return {variant,size,level,suite,battles:rows.reduce((a,r)=>a+r.wins+r.losses+r.draws,0),summary,rows};
 },{size,level,suite,variant});
 console.log('RESULT '+JSON.stringify({...result,rows:undefined}));fs.writeFileSync('balance-'+variant+'-'+size+'-'+level+'-'+suite+'.json',JSON.stringify(result,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
