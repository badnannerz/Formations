const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.f06Evolution&&!!window.p294Journey);const out=await page.evaluate(()=>{
 const checks=[],check=(name,ok)=>{checks.push({name,ok:!!ok});if(!ok)throw Error(name);};
 const unit=(sh,co,lv)=>f171Unit(sh,co,1,lv),game=()=>f89New({shapes:3,hp:100,arena:4,difficulty:1,speed:0,flipEnabled:true},1,101);
 const g=game(),p=g.p[0],act=m=>f77Action(g,0,m);
 check('Arena opt in',p.evolutionRules06===1);
 check('CPU personalities',new Set(g.p.slice(1).map(x=>x.cpuStyle06)).size===3);
 for(const lv of [1,2]){
  p.board=Array.from({length:3},()=>unit(1,0,lv));p.ready=false;p.gold=100;p.tier=lv===1?1:3;
  check('locked preview '+lv,p219Test.preview(p).length===0);
  check('locked confirm '+lv,!act({act:'confirmfusion',boardKey:p219Test.key(p)})&&p.board.length===3);
  p.tier++;
  check('unlocked preview '+lv,p219Test.preview(p).length===1);
  check('unlocked confirm '+lv,act({act:'confirmfusion',boardKey:p219Test.key(p)})&&p.board.length===1&&p.board[0].lv===lv+1);
 }
 for(const lv of [2,3]){
  p.tier=lv===2?2:4;p.gold=100;p.ready=false;p.board=[unit(2,0,lv),unit(1,0,1)];
  const key=()=>({act:'adjustshape',z:'party',i:0,delta:1,unit:p.board[0].id,stance:!!p.flip245,shape:p.board[0].sh});
  check('locked add '+lv,!act(key())&&p.gold===100);
  check('locked merge '+lv,!act({act:'partycombine',i:0,j:1,scope:'shape',op:'add'})&&p.gold===100);
  p.shop=[unit(1,0,1)];check('locked shop donor '+lv,!act({act:'shoparmymerge',i:0,j:0,scope:'shape'})&&p.gold===100);
  p.tier++;
  check('unlocked add price '+lv,act(key())&&p.gold===100-(lv===2?5:9));
  p.gold=100;
  check('unlocked merge price '+lv,act({act:'partycombine',i:0,j:1,scope:'shape',op:'add'})&&p.gold===100-(lv===2?4:8)&&p.board[0].lv===lv);
  p.board=[unit(2,6,lv)];p.gold=100;p.tier--;
  check('locked split '+lv,f87Split(p,'party',0).length===0);
  p.tier++;check('unlocked split '+lv,f87Split(p,'party',0).length>0);
 }
 p.tier=5;p.board=[unit(1,0,3)];p.shop=[unit(1,0,1)];p.gold=10;
 check('platinum shop donor costs 11',!act({act:'shoparmymerge',i:0,j:0,scope:'shape'})&&p.gold===10);
 p.gold=11;check('platinum donor transaction',act({act:'shoparmymerge',i:0,j:0,scope:'shape'})&&p.gold===0&&p.board[0].lv===3);
 // Large Platinum shape merges cost more, including shop donor quotes.
 for(const [corners,extra] of [[1,0],[3,0],[4,1],[6,1],[7,2],[9,2]]){
  p.tier=5;p.ready=false;p.board=[unit(1,0,3)];p.shop=[unit(corners,0,1)];p.gold=11+extra-1;
  check('large Platinum donor rejects underpayment '+corners,!act({act:'shoparmymerge',i:0,j:0,scope:'shape'})&&p.gold===11+extra-1);
  p.gold=11+extra;check('large Platinum donor fee '+corners,act({act:'shoparmymerge',i:0,j:0,scope:'shape'})&&p.gold===0&&F83_CORNERS[p.board[0].sh]===corners+1);
 }
 p.board=[unit(1,0,3)];p.shop=[unit(9,1,1)];p.gold=15;
 check('large Platinum dual donor fee',act({act:'shoparmymerge',i:0,j:0,scope:'shape+color'})&&p.gold===0&&p.board[0].co===4&&F83_CORNERS[p.board[0].sh]===10);
 p.board=[unit(1,0,3)];p.shop=[unit(9,1,1)];p.gold=11;
 check('Platinum color-only fee unchanged',act({act:'shoparmymerge',i:0,j:0,scope:'color'})&&p.gold===0&&F83_CORNERS[p.board[0].sh]===1&&p.board[0].co===4);
 p.board=[unit(1,0,2)];p.shop=[unit(9,0,1)];p.gold=7;
 check('Gold large donor unchanged',act({act:'shoparmymerge',i:0,j:0,scope:'shape'})&&p.gold===0);
 delete p.evolutionRules06;p.tier=1;p.board=Array.from({length:3},()=>unit(1,0,1));p.ready=false;
 check('legacy save fusion',p219Test.preview(p).length===1&&act({act:'confirmfusion',boardKey:p219Test.key(p)}));
 const campaign=f89New({shapes:3,hp:100,arena:2,difficulty:1,campaign:1},1,101);
 check('campaign unchanged',!campaign.p[0].evolutionRules06);
 const rows=[];for(const seed of [101,202,303,404,505,606]){const a=f89New({shapes:3,hp:100,arena:4,difficulty:1,speed:0,flipEnabled:true},0,seed);
 for(let k=0;k<45&&a.champion===null;k++){for(let i=0;i<a.p.length;i++)if(a.p[i].hp>0){let n=0;for(const _ of f123CPUPlan(a,i))if(++n>300)throw Error('planner runaway');}f89ResolveCore(a,false);if(a.champion!==null)break;f89Round(a);}
 rows.push({seed,round:a.round,winner:a.champion===null?null:a.p[a.champion].cpuStyle06,players:a.p.map(x=>({style:x.cpuStyle06,hp:x.hp,tier:x.tier,board:x.board.slice(0,3).map(u=>[F83_CORNERS[u.sh],F77_CO[u.co],u.lv])}))});}
 return {checks,rows};});console.log('RESULT '+JSON.stringify(out));require('node:fs').writeFileSync('candidate-arena.json',JSON.stringify(out,null,2));await browser.close();})().catch(e=>{console.error(e);process.exit(1)});
