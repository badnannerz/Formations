const {chromium}=require('playwright');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:960,height:540},serviceWorkers:'block'});await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await page.waitForFunction(()=>!!window.FormationsArchitects);
const out=await page.evaluate(()=>{
 const game=()=>f89New({shapes:3,hp:100,arena:4,difficulty:1,architects06:false},1,101),unit=(sh,co,lv)=>f171Unit(sh,co,1,lv),rows=[];
 const record=(name,lv,tier,action,setup)=>{const g=game(),p=g.p[0];p.tier=tier;p.gold=100;p.ready=false;setup(p);const ok=f77Action(g,0,action);const u=p.board[0]||p.shop[0];rows.push({name,lv,tier,ok,fee:100-p.gold,result:u?[F83_CORNERS[u.sh],F77_CO[u.co],u.lv]:null});};
 for(const lv of [1,2,3])for(const tier of [3,4,5,6]){
 record('shop shape donor',lv,tier,{act:'shoparmymerge',i:0,j:0,scope:'shape'},p=>{p.board=[unit(1,0,lv)];p.shop=[unit(9,0,1)]});
 record('shop shape+color donor',lv,tier,{act:'shoparmymerge',i:0,j:0,scope:'shape+color'},p=>{p.board=[unit(1,0,lv)];p.shop=[unit(9,1,1)]});
 record('party shape+color donor',lv,tier,{act:'partycombine',i:0,j:1,scope:'shape+color',op:'add'},p=>{p.board=[unit(1,0,lv),unit(9,1,1)]});
 record('shop-only normal combine',lv,tier,{act:'shopcombine',i:0,j:1,scope:'shape+color',op:'add'},p=>{p.board=[];p.shop=[unit(1,0,lv),unit(9,1,1)]});
 }
 return {rows,incomeCaps:P200_INCOME_CAP,upgrades:F102_UP};
});console.log('RESULT '+JSON.stringify(out));await browser.close();})().catch(e=>{console.error(e);process.exit(1)});
