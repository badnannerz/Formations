const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'web'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',f=path.resolve(root,name);if(!f.startsWith(root+path.sep))throw Error();const b=fs.readFileSync(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try{const page=await browser.newPage({viewport:{width:412,height:915},deviceScaleFactor:1,serviceWorkers:'block'});await page.goto('http://127.0.0.1:'+server.address().port);await page.getByRole('button',{name:'Journey',exact:true}).waitFor({timeout:60000});await page.getByRole('button',{name:'Journey',exact:true}).click();await page.waitForFunction(()=>!!window.p294Journey?.encounters?.length);
const result=await page.evaluate(()=>{
 const J=window.p294Journey,release=new Set(window.FormationsArchitects.multiplayerRoster.map(a=>a.id)),passed=[],failures=[];
 const ensure=(ok,msg)=>{if(!ok)throw Error(msg);},key=u=>[F83_CORNERS[u.sh],u.co,u.lv].join(','),want=x=>[x[0],x[1],x[2]||1].join(',');
 const make=id=>{const e=J.spec(id,5,4),g=f89New({journey:id,arena:e.arena,shapes:e.n,hp:e.hp,difficulty:e.ai,campaign:e.tier,speed:0},1,12345);return {g,p:g.p[0],e};};
 function act(f,m){const ok=f77Action(f.g,0,m);ensure(ok,'Rejected '+JSON.stringify(m)+' at '+f.e.id+' gold '+f.p.gold+' board '+f.p.board.map(key).join(';'));return ok;}
 function merge(f,a,b,scope){act(f,{act:'shopcombine',i:a,j:b,scope,op:'add'});}
 function adj(f,z,i,delta){const u=(z==='party'?f.p.board:f.p.shop)[i];act(f,{act:'adjustshape',z,i,delta,unit:u.id,stance:!!u.flip245,shape:u.sh});}
 function buy(f,x){const i=f.p.shop.findIndex(u=>key(u)===want(x));ensure(i>=0,'missing shop '+want(x));act(f,{act:'buy',i});}
 function buyTarget(f){for(const x of f.e.target)buy(f,x);}
 function arch(f,where){const fns=window.FormationsArchitects,opts=fns.choices(f.p,f.g.settings.shapes,f.g.round),o=opts.find(where);ensure(o,'missing Architect offer '+f.e.id+' '+JSON.stringify(opts));act(f,{act:'architectpower',args:o.args});}
 function fuse(f,where){const o=window.p219Test.eligible(f.p).find(where);ensure(o,'missing fusion offer '+f.e.id);act(f,{act:'confirmfusion',offerKey:o.key,keep:o.donor??o.ids[0],boardKey:window.p219Test.key(f.p)});}
 function reorder(f){for(let n=0;n<f.e.target.length;n++){const i=f.p.board.findIndex((u,j)=>j>=n&&key(u)===want(f.e.target[n]));ensure(i>=0,'missing target '+want(f.e.target[n]));if(i!==n)act(f,{act:'move',i,j:n});}}
 function solved(f){reorder(f);act(f,{act:'ready'});ensure(f.g.champion===0&&f.g.phase==='over','not solved '+f.e.id);}
 for(const e0 of J.encounters){try{const f=make(e0.id);ensure(f.g.journeyVersion===4&&f.p.evolutionRules06===1,'curriculum/economy not active');ensure(f.g.settings.shapes===f.e.n,'wrong size');ensure(f.g.p.length===f.e.arena,'wrong contestants');if(e0.mode26)ensure(f.p.arenaMode110===e0.mode26,'wrong actual mode');if(e0.architect)ensure(f.p.architect06?.chosen===e0.architect&&release.has(e0.architect),'wrong architect');if(e0.architectDraft)ensure(f.p.architect06.offers.every(a=>release.has(a))&&f.p.architect06.offers.length===(f.e.arena===8?2:4),'wrong released draft');if(e0.single){ensure(f.p.gold===e0.gold,'wrong budget');ensure(f.p.tier===(e0.startTier||1),'wrong start tier');ensure(f.p.board.map(key).join('|')===(e0.board||[]).map(want).join('|'),'wrong board');}passed.push(e0.id);}catch(e){failures.push(e0.id+': '+e.message);}}
 const works={
  '1-build':f=>{merge(f,0,1,'shape');adj(f,'shop',1,-1);buyTarget(f);},
  '1-edges':f=>{adj(f,'shop',0,1);adj(f,'shop',1,-1);buyTarget(f);},
  '2-build':f=>{merge(f,0,1,'color');merge(f,1,2,'color');buyTarget(f);},
  '2-split':f=>{act(f,{act:'colorsplit',z:'shop',i:0,k:0,unit:f.p.shop[0].id});buyTarget(f);},
  '3-build':f=>{merge(f,0,1,'shape');merge(f,1,2,'color');buyTarget(f);},
  '4-build':f=>{for(const x of [[1,0],[1,10],[1,0]])buy(f,x);fuse(f,o=>o.co===0&&o.lv===2);const i=f.p.shop.findIndex(u=>key(u)==='3,0,1'),j=f.p.shop.findIndex(u=>key(u)==='4,0,1');merge(f,i,j,'shape');for(const x of f.e.target.slice(1))buy(f,x);},
  '5-build':f=>{merge(f,0,1,'color');merge(f,1,2,'color');const i=f.p.shop.findIndex(u=>key(u)==='2,1,1'),j=f.p.shop.findIndex(u=>key(u)==='6,1,1');merge(f,i,j,'shape');buyTarget(f);},
  '6-evolved':f=>{adj(f,'party',0,1);adj(f,'party',1,-1);ensure(f.p.gold===2,'wrong evolved costs');},
  '6-build':f=>{for(let i=0;i<3;i++)buy(f,[4,0,2]);fuse(f,o=>o.lv===3&&o.co===0);merge(f,0,1,'color');let i=f.p.shop.findIndex(u=>key(u)==='3,1,1'),j=f.p.shop.findIndex(u=>key(u)==='4,1,1');merge(f,i,j,'shape');for(const x of f.e.target.slice(1))buy(f,x);},
  '7-build':f=>arch(f,o=>o.args.id===f.p.board[1].id&&o.args.color===0),
  '7-specialize':f=>arch(f,o=>o.args.id===f.p.board[2].id),
  '8-harmony':f=>arch(f,o=>o.args.id===f.p.board[3].id),
  '8-reflection':f=>reorder(f),
  '8-build':f=>arch(f,o=>o.args.id===f.p.board[1].id),
  '2-tertiary-alchemy':f=>{for(let i=0;i<3;i++){merge(f,0,1,'color');buy(f,f.e.target[i]);}},
  '5-brown-trio':f=>act(f,{act:'browntrio',ids:f.p.board.slice(0,3).map(u=>u.id),lead:f.p.board[0].id})
 };
 const solvedNames=[];for(const [id,solve] of Object.entries(works)){try{const f=make(id);solve(f);solved(f);solvedNames.push(id);}catch(e){failures.push(id+' solve: '+e.message);}}
 try{const f=make('2-tertiary-arcane');act(f,{act:'shoparmymerge',i:1,j:0,scope:'color'});ensure(f.p.board[1].co===18&&p261Find(f.p.board).some(g=>g.key==='infernoengine'),'Greater Arcane inheritance not retained');solvedNames.push('tertiary Arcane inheritance');}catch(e){failures.push('tertiary Arcane: '+e.message);}
 try{const f=make('8-refraction');fuse(f,o=>o.prismatic&&o.donor===f.p.board[0].id);ensure(f.p.board.length===5&&f.p.board[0].co===10&&f.p.board[0].lv===2&&F83_CORNERS[f.p.board[0].sh]===3,'wrong Refraction fusion');solvedNames.push('Refraction special fusion');}catch(e){failures.push('Refraction: '+e.message);}
 try{const f=make('3-wall'),i=f.p.shop.findIndex(u=>F83_CORNERS[u.sh]===4);act(f,{act:'buy',i});const u=f.p.board[0];ensure(f113Taunt(u),'Square taunt missing');act(f,{act:'shield',i:0});ensure(!f113Taunt(f.p.board[0]),'Gray Shield did not toggle taunt');solvedNames.push('Gray Shield');}catch(e){failures.push('Gray Shield: '+e.message);}
 const powerChecks={
 '7-seven':f=>{arch(f,o=>o.args.ids?.length===2);ensure(f.p.board.length===5,'Intersection did not buy two');},
 '7-counter':f=>{arch(f,o=>o.args.id===f.p.board[0].id&&o.args.color===7);ensure(f.p.architect06.effect?.color===7,'Dispersion not armed');},
 '2-flip':f=>{arch(f,o=>o.args.id===f.p.board[0].id);ensure(f.p.board[0].parityDefense37,'Parity not enabled');},
 '7-arcane':f=>{arch(f,()=>true);ensure(f.p.board.length===5&&p261Find(f.p.board).some(g=>g.key==='crown'),'Arc recipe not active');},
 '7-diverse':f=>{while(f.p.board.length<5){const i=f.p.shop.findIndex(u=>F83_CORNERS[u.sh]===4);act(f,{act:'buy',i});}ensure(window.FormationsArchitects.journeySatisfied(f.g,0),'Tessellation not active');},
 '7-mono':f=>{act(f,{act:'move',i:3,j:1});act(f,{act:'move',i:4,j:3});ensure(window.FormationsArchitects.journeySatisfied(f.g,0),'Amplitude not active');},
 '8-compass':f=>{arch(f,o=>o.args.shape===5);ensure(f.p.shop.some(u=>F83_CORNERS[u.sh]===5),'Compass did not guarantee shape');},
 '8-odds':f=>{f.p.gold=7;act(f,{act:'tier'});ensure(f.p.tier===2,'Apex unlock requires Tier 2');arch(f,()=>true);ensure(f.p.architect06.used===f.g.round,'Apex not used');},
 '8-flawless':f=>{f.p.gold=5;act(f,{act:'buy',i:0});arch(f,()=>true);ensure(f.p.architect06.effect?.id==='reflection','Reflection not armed');},
 '8-platinum':f=>{arch(f,o=>o.args.id===f.p.board[0].id);ensure(f.p.architect06.effect?.id==='vector','Vector not armed');}
 };for(const [id,test] of Object.entries(powerChecks)){try{test(make(id));solvedNames.push(id+' power');}catch(e){failures.push(id+' power: '+e.message);}}
 ensure(J.spec('6-evolved',5,3).gold===9&&J.spec('6-champion',5,3).arena===6&&J.spec('7-counter',5,3).architect==='ray','legacy definitions not retained');
 return {initialized:passed.length,solved:solvedNames,failures};
});
console.log(JSON.stringify(result,null,2));assert.equal(result.initialized,79);assert.equal(result.failures.length,0);assert.equal(result.solved.length,29);console.log('PASS actual Journey constructor, authored workshop actions, mode-specific recipes, released draft and v3 save definitions.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
