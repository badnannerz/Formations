const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
const p=await b.newPage({viewport:{width:792,height:360},serviceWorkers:'block'});
await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await p.waitForFunction(()=>!!window.p294Journey?.spec&&!!window.FormationsArchitects?.complexity07);
const out=await p.evaluate(()=>{
const J=p294Journey,checks=[],check=(s,v)=>{if(!v)throw Error(s);checks.push(s)};
check('All eight regions supported',J.areas.length===8&&J.areas.every(x=>[3,5].includes(x.n)));
for(const e of [...J.encounters,...J.endSpecs].filter(x=>x.id!=='end-7')){
 const q=J.spec(e.id,5);check(e.id+' supported size',[3,5].includes(q.n));
 if(q.target)check(e.id+' target within size',q.target.length<=q.n);
 if(q.area>=7&&q.enemy)check(e.id+' enemy within size',q.enemy.length<=q.n);
}
const A=FormationsArchitects;
const start=id=>{const e=J.spec(id,5);return {e,g:f89New({hp:e.hp,arena:e.arena,shapes:e.n,campaign:e.tier,journey:e.id,flipEnabled:!!e.flip},1,101)};};
const use=(g,args)=>f77Action(g,0,{act:'architectpower',args});
const moveTarget=(g,e)=>{const p=g.p[0];for(let j=0;j<e.target.length;j++){const [sh,co,lv=1]=e.target[j],i=p.board.findIndex((u,i)=>i>=j&&F83_CORNERS[u.sh]===sh&&u.co===co&&u.lv===lv);if(i<0)throw Error('missing target');if(i!==j)check('legal reorder '+j,f77Action(g,0,{act:'move',i,j}));}};
for(const id of ['7-build','8-build','8-reflection','8-harmony']){
 const {e,g}=start(id),p=g.p[0];
 check(id+' five slots',g.settings.shapes===5&&p.combatSlots===5);
 check(id+' assigned Architect',p.architect06?.chosen===e.architect);
 check(id+' cannot skip lesson',!f77Action(g,0,{act:'ready'}));
 const initial=p.gold;
 if(e.architect==='prism')check('Prism action',use(g,{z:'party',id:p.board[1].id,color:0})&&p.gold===initial-2);
 if(e.architect==='eclipse')check('Eclipse action',use(g,{z:'party',id:p.board[3].id,color:7})&&p.gold===initial-4);
 if(e.architect==='section')check('Section action',use(g,{z:'party',id:p.board[1].id})&&p.gold===initial-3);
 moveTarget(g,e);
 check(id+' Architect requirement satisfied',A.journeySatisfied(g,0));
 check(id+' exact target accepted',f77Action(g,0,{act:'ready'})&&g.champion===0);
 if(id!=='8-harmony'){const legacy=J.spec(id,7);check(id+' legacy puzzle intact',legacy.n===7&&legacy.target.length===7);}
}
const {g:arc}=start('7-arcane'),ap=arc.p[0];
check('Arc taught through real 3g power',ap.architect06?.chosen==='arc'&&use(arc,{})&&ap.gold===0&&ap.board.length===5);
check('Arc guided discovery is Solar Crown',ap.architect06.lastRecipe==='crown'&&p261Find(ap.board).some(x=>x.key==='crown'));
const {g:inter}=start('7-seven'),ip=inter.p[0];
check('Intersection requires its actual 5g action',ip.architect06.chosen==='intersection'&&use(inter,{ids:ip.shop.map(u=>u.id)})&&ip.gold===0&&ip.board.length===5);
const {g:vec}=start('8-platinum'),vp=vec.p[0];
check('Vector activation and targeting',use(vec,{id:vp.board[1].id})&&vp.gold===0&&A.modifiers(vp,5,vec.round).get(vp.board[1].id).speed===.15);
for(const id of ['7-champion','8-council','8-champion']){
 const {g}=start(id);check(id+' actual Architect draft',g.settings.architects06&&g.p.every(p=>p.architect06?.offers.length>0)&&g.p[0].architect06.chosen===null);
}
const old=J.spec('7-arcane',7);check('Legacy 7s Arcane objectives preserved',old.n===7&&!old.architect);
check('Existing legacy 7s combat cap remains',f183Limit(7)===7);
check('New ordinary Arena normalizes 7s',f89New({hp:100,arena:4,shapes:7},1,101).settings.shapes===5);
return checks;
});
console.log('FOCUS '+JSON.stringify({count:out.length,checks:out}));
}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});
