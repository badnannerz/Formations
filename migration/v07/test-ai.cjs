const {chromium}=require('playwright');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
 await page.waitForFunction(()=>!!window.FormationsArchitects?.utility07);
 const result=await page.evaluate(()=>{
 const A=FormationsArchitects,checks=[],check=(s,v)=>{if(!v)throw Error(s);checks.push(s);};
 const g=f89New({shapes:3,hp:100,arena:4,difficulty:1,architects06:true,architectAI07:true},0,101),p=g.p[0];
 const make=(s,c,lv=1)=>({...f171Unit(s,c,1,lv),id:++g.uid,flip245:false});
 const a=id=>A.roster.find(a=>a.id===id);
 g.round=p.roundNow=6;p.tier=3;p.gold=10;p.ready=false;p.board=[make(2,0),make(2,0),make(4,0)];p.shop=[make(2,1),make(5,1)];
 check('matching recolor preferred',A.utility07(g,p,a('prism'),{args:{z:'shop',id:p.shop[0].id,color:0},cost:2},p.board,0,[])>0);
 check('nonmatching recolor not bought',A.utility07(g,p,a('prism'),{args:{z:'shop',id:p.shop[1].id,color:0},cost:2},p.board,0,[])===0);
 check('matching shapes rewarded',A.affinity07('tessellation',[make(3,0),make(3,1),make(3,3)],3)>A.affinity07('tessellation',[make(3,0),make(4,1),make(3,3)],3));
 check('ladder rewarded',A.affinity07('gradient',[make(2,0),make(4,1),make(6,3)],3)>A.affinity07('gradient',[make(2,0),make(6,1),make(4,3)],3));
 check('red and defense identities',A.affinity07('ray',[make(2,0,3)],3)===3&&A.affinity07('quadrant',[make(4,1,2)],3)===2);
 p.gold=5;check('Arc preserves recruitment budget',A.utility07(g,p,a('arc'),{args:{},cost:5},p.board,0,[])===0);
 p.gold=6;check('Dilation avoids spending last purchase',A.utility07(g,p,a('dilation'),{args:{},cost:4},p.board,0,[])===0);
 p.gold=10;p.board=[make(4,0,2),make(8,1,2),make(4,3,2)];p.shop=[];p.architect06.chosen='quadrant';p.cpuStyle06='formation';
 let steps=0;for(const _ of f123CPUPlan(g,0)){if(++steps>300)throw Error('runaway');check('nonnegative gold '+steps,p.gold>=0);}
 check('useful combat power activated',p.architect06.effect?.id==='quadrant');
 return checks;
 });console.log('RESULT '+JSON.stringify(result));
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
