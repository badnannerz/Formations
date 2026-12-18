const {chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
 const variant=process.argv[2],size=+process.argv[3];
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsArchitects);
 const result=await page.evaluate(({variant,size})=>{
 if(variant==='selective'){
  for(let l=1;l<=3;l++){F110_ROLE[l].hit[1]*=[0,1,1.15,1.40][l];F110_ROLE[l].hit[3]*=[0,1.15,1.15,1][l];F110_ROLE[l].hit[5]*=1.10;}
  const old=p196PurpleScale;p196PurpleScale=(u,n)=>old(u,n)*(u.co===4?.94:1);
  const oldDamage=p241Damage;p241Damage=(u,team)=>oldDamage(u,team)+p241Aura(team,u,3,[.05,.05,.05],.20);
 }else if(variant!=='control'){
  const boost=variant==='moderate'?1.25:1.50,orange=variant==='moderate'?1.05:1.10,purple=variant==='moderate'?.96:.92;
  for(let l=1;l<=3;l++){F110_ROLE[l].hit[1]*=boost;F110_ROLE[l].hit[5]*=orange;}
  const old=p196PurpleScale;p196PurpleScale=(u,n)=>old(u,n)*(u.co===4?purple:1);
  const oldDamage=p241Damage;p241Damage=(u,team)=>oldDamage(u,team)+p241Aura(team,u,3,variant==='moderate'?[.05,.05,.05]:[.10,.10,.10],.20);
 }
 const rows=[],totals={};let fights=0;
 const unit=(s,c,l=2,f=false)=>({...f171Unit(s,c,1,l),flip245:f});
 function fight(a,b){let w=0,l=0,d=0;for(const seed of [101,202,303,404])for(const flip of [false,true]){const r=f172Fight(a,b,seed,flip).winner;fights++;if(r<0)d++;else if(r===(flip?1:0))w++;else l++;}return {w,l,d};}
 const add=(k,r,rev=false)=>{const t=totals[k]??={w:0,l:0,d:0};t.w+=rev?r.l:r.w;t.l+=rev?r.w:r.l;t.d+=r.d;};
 const patterns=size===3?[[1,3,5],[4,7,10],[2,4,2],[5,5,5],[1,1,1],[8,8,8]]:size===5?[[1,3,5,7,9],[2,4,6,8,10],[2,4,6,4,2],[5,5,5,5,5],[1,1,1,1,1],[8,8,8,8,8]]:[[1,2,3,4,5,6,7],[2,3,4,5,4,3,2],[4,5,6,7,8,9,10],[5,5,5,5,5,5,5],[1,1,1,1,1,1,1],[8,8,8,8,8,8,8]];
 for(const lv of [1,2,3])for(const colors of [[0,1,3],[2,4,5]])for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(const ss of patterns){
  const a=colors[i],b=colors[j],r=fight(ss.map(s=>unit(s,a,lv)),ss.map(s=>unit(s,b,lv)));rows.push({kind:'color',lv,a:F77_CO[a],b:F77_CO[b],ss,...r});add('color:'+lv+':'+F77_CO[a],r);add('color:'+lv+':'+F77_CO[b],r,true);add('pair:'+lv+':'+F77_CO[a]+'/'+F77_CO[b],r);
 }
 // Mixed support test: replace one colored recruit in a genuinely mixed-color team.
 for(const c of [6,7,8,9,11,12,19,20,21,10])for(const ss of patterns.slice(0,4))for(const pos of [0,Math.floor(size/2)])for(const base of [[0,1,3],[2,4,5],[0,4,3]]){
  const cs=ss.map((_,i)=>base[i%3]),a=ss.map((s,i)=>unit(s,i===pos?c:cs[i])),b=ss.map((s,i)=>unit(s,cs[i]));const r=fight(a,b);add('support:'+F77_CO[c]+(pos?' center':' edge'),r);
 }
 // One Triangle inserted into each fixed board, instead of a Circle or Moon.
 for(const ss of patterns.slice(0,4))for(const pos of [0,Math.floor(size/2)])for(const c of [0,1,3,2,4,5])for(const old of [1,2]){
  const a=ss.map((s,i)=>unit(i===pos?3:s,c)),b=ss.map((s,i)=>unit(i===pos?old:s,c));const r=fight(a,b);add('triangle vs '+old+(pos?' center':' edge'),r);
 }
 const summary=Object.entries(totals).map(([key,r])=>({key,...r,rate:(r.w+r.d*.5)/(r.w+r.l+r.d)}));return {variant,size,fights,summary,rows};
 },{variant,size});
 console.log('RESULT '+JSON.stringify({...result,rows:undefined}));fs.writeFileSync('target-'+variant+'-'+size+'.json',JSON.stringify(result,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
