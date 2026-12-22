const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
const page=await browser.newPage({viewport:{width:412,height:915},deviceScaleFactor:1,serviceWorkers:'block'});await page.goto('http://127.0.0.1:'+server.address().port);await page.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});
const out=await page.evaluate(()=>{
 const A=window.FormationsArchitects,F=window.FormationsArchitectCombat,ensure=(x,msg)=>{if(!x)throw Error(msg)},close=(a,b,msg)=>ensure(Math.abs(a-b)<1e-8,msg+': '+a+' != '+b);
 const make=(s,c,lv=1)=>({...f171Unit(s,c,1,lv),flip245:false}),game=(size,seed)=>f89New({arenaMode110:'wild',architects06:true,shapes:size,arena:2,hp:100,difficulty:1,speed:0},1,seed);
 const all=P261_ARC.filter(x=>!x[7]),scope=game(3,101);let rates=0;
 scope.p[0].architect06.chosen='arc';scope.p[1].architect06.chosen='vector';
 for(const d of all)for(const lv of [1,2,3])for(const alive of [0,1,2]){
  const g=side=>{const anchor={lv,battleSide:side,h:100};return {key:d[0],anchor,members:[anchor,{h:alive>0?100:0},{h:alive>1?100:0}]}};
  const own=g(0),foe=g(1),r=p261Rate(own);
  F.fight(scope,()=>{close(p261Rate(own),r*1.15,d[0]+' amplified');close(p261Rate(foe),r,d[0]+' enemy unchanged');});
  close(p261Rate(own),r,'scope restored');rates++;
 }
 ensure(all.length===60,'catalogue count '+all.length);
 // No bonus if no active recipe; compare exact seeded battle frames for identical normal armies.
 function populate(g,blueprint){for(const p of g.p){p.board=blueprint.map(u=>({...u,id:++g.uid}));p.tier=5;p.architect06.chosen='compass';p.architect06.effect=null;}}
 const no=game(3,123);populate(no,[make(1,0),make(1,0),make(1,0)]);ensure(!p261Find(no.p[0].board).length,'nonrecipe fixture somehow arcane');
 const sim=(g)=>F.fight({...g,wins:[0,0],lobby89:true,phase:'recruit'},f89PairFight);
 const non=JSON.parse(JSON.stringify(no));non.p[0].architect06.chosen='arc';
 const m0=sim(no),m1=sim(non);ensure(JSON.stringify(m0.frames)===JSON.stringify(m1.frames),'nonrecipe combat unexpectedly changed');
 const results={};let total=0,changed=0;
 for(const id of ['furyengine','lunarsanctuary','divine','infernoengine']){
   const d=all.find(x=>x[0]===id);ensure(d,'missing '+id);results[id]={old:[0,0,0],arc:[0,0,0],changed:0,pairs:0};
   for(const size of [3,5])for(const lv of [1,2])for(let seed=1;seed<=4;seed++){
    let blueprint=null;
    for(const c1 of [0,1,3,2,4,5,6,7,8]){for(const c2 of [0,1,3,2,4,5,6,7,8]){
     const b=[make(d[3],d[2],lv),make(d[4],c1,lv),make(d[5],c2,lv)];if(size===5)b.push(make(2,1),make(4,7));b.forEach((u,i)=>u.id=i+1);
     if(p261Find(b)[0]?.key===id){blueprint=b;break;}
    }if(blueprint)break;}
    ensure(blueprint,'could not make recipe '+id+' '+size);
    const before=game(size,1000+seed);populate(before,blueprint);const after=JSON.parse(JSON.stringify(before));after.p[0].architect06.chosen='arc';
    const a=sim(before),b=sim(after);const win=w=>w===0?0:w===1?1:2;results[id].old[win(a.winner)]++;results[id].arc[win(b.winner)]++;
    if(JSON.stringify(a.frames)!==JSON.stringify(b.frames)){changed++;results[id].changed++;}
    // Fury has no opening-stat effect; identical opening base stats verify cohesion is untouched.
    if(id==='furyengine'){const stats=r=>r.frames[0].b[0].map(u=>[u.max,u.h,u.a,u.armor]);ensure(JSON.stringify(stats(a))===JSON.stringify(stats(b)),'Fury opening stats changed');}
    total++;results[id].pairs++;
   }
 }
 ensure(changed>0,'actual Arcane battles never changed');
 const arc=A.roster.find(a=>a.id==='arc');ensure(arc.cost===3&&arc.tier===3&&arc.desc.includes('15%'),'recruiting altered or description absent');
 return {rates,total,changed,results};
});console.log(JSON.stringify(out,null,2));assert.equal(out.rates,540);assert.equal(out.total,64);console.log('PASS real 60-recipe catalogue, 540 rate cases, identical no-recipe replay, unchanged Fury opening stats, 64 paired battle examples.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
