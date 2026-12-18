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
for(const id of ['7-build','8-build','8-reflection']){
 const e=J.spec(id,5),g=f89New({hp:e.hp,arena:e.arena,shapes:e.n,campaign:e.tier,journey:e.id,flipEnabled:true},1,101);
 check(id+' new game has five slots',g.settings.shapes===5&&g.p[0].combatSlots===5);
 g.p[0].board=e.target.map(([c,co,lv=1])=>({...f171Unit(c,co,1,lv),id:++g.uid,flip245:!!e.targetFlip}));
 check(id+' exact target accepted',f77Action(g,0,{act:'ready'})&&g.champion===0);
 const legacy=J.spec(id,7);check(id+' legacy puzzle intact',legacy.n===7&&legacy.target.length===7);
}
const ref=J.spec('8-reflection',5),counts=x=>x.map(v=>v.join(':')).sort().join('|');
check('Reflection uses exactly the original pieces',counts(ref.board)===counts(ref.target));
for(const id of ['7-arcane','8-harmony']){
 const e=J.spec(id,5),g=f89New({hp:e.hp,arena:e.arena,shapes:e.n,campaign:e.tier,journey:e.id},1,101);
 for(const recipe of ['crown','tide']){
  const d=P261_ARC.find(x=>x[0]===recipe),need=[[d[3],d[2]],[d[4],0],[d[5],1]];
  const used=[];for(const [c,co] of need){const u=g.p[0].shop.find(x=>!used.includes(x)&&F83_CORNERS[x.sh]===c&&(used.length||x.co===co));if(!u)throw Error(id+' missing recipe piece '+c);used.push(u);}
  const extras=g.p[0].shop.filter(x=>!used.includes(x)).slice(0,2),army=[...used,...extras];
  check(id+' '+recipe+' achievable',army.length===5&&p261Find(army).some(x=>x.key===recipe));
 }
}
check('Existing legacy 7s combat cap remains',f183Limit(7)===7);
check('New ordinary Arena normalizes 7s',f89New({hp:100,arena:4,shapes:7},1,101).settings.shapes===5);
return checks;
});
console.log('FOCUS '+JSON.stringify({count:out.length,checks:out}));
}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});
