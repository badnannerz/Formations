'use strict';
const fs=require('node:fs');
const load=(core,cat)=>{const w={};new Function("window","module",cat)(w,undefined);new Function("window",core)(w);return w.FormationsActionClocks290;};
const test=function test(C,ui){
const cfg=new Function("C","bridgeRoom377","bridgeSolo377","siegeRoom378","siegeSolo378","heroRoom376","opposedRoom417","bridgeSeed377","roomSize375","objectiveChoice","captureChoice335","moveChoice345","combatChoice345","bridgeWidth379","worldWidth339",ui.match(/function onlineConfig375\(\).*?\n/)[0]+"return onlineConfig375();")(()=>C,false,true,false,true,false,false,19,3,"capture",20,100,100,()=>100,()=>100);
const make=new Function("C","autoBuyPref405","teamDifficulty","crypto",ui.match(/function createNative375\(.*?\n/)[0]+"return createNative375;")(()=>C,true,"beginner",{});
let n=0;const check=(x,m)=>{if(!x)throw Error(m);n++;};const roster=C.bridgeRosters445(19,[8],false,true);let s=make({...cfg,fusion:true},roster.team,roster.enemy,[8]);check(s&&C.valid(s),"initial");const id=C.controlled376(s)[0];check(C.progress381(s,id).gold===15,"starter gold");let r=C.act(s,0,{type:"fusion-buy492",id,ingredient:"lance:Red"});check(r&&C.valid(r.state),"starter");s=r.state;check(C.progress381(s,id).gold===0,"spent");
s=C.tick(s,1000);check(s&&C.valid(s),"first sec");let cpu=s.units.filter(u=>u.id!==id);check(cpu.every(u=>C.fusionWeapon492(s,u.id)?.tier===1),"all CPU starters "+JSON.stringify(cpu.map(u=>C.fusionWeapon492(s,u.id))));
let buys=0,cast=0;for(let i=0;i<120;i++){s=C.tick(s,250);check(s&&C.valid(s),"match tick "+i);}
// Controlled base fixture: each bot has enough gold and an idle home position.
for(const u of s.units.filter(v=>v.id!==id)){const p=s.progressState381.heroes.find(p=>p.id===u.id);p.gold=150;u.x=u.side?C.worldWidth(s)-20:20;u.moving=null;}
check(C.valid(s),"cpu fixture");for(let i=0;i<12;i++){s=C.tick(s,250);check(s&&C.valid(s),"upgrade tick "+i);}
const tiers=s.units.filter(u=>u.id!==id).map(u=>C.fusionWeapon492(s,u.id)?.tier||0);check(tiers.some(t=>t>=2),"cpu upgrades "+tiers);
const markup=new Function("esc","hueColor387",ui.slice(ui.indexOf("function fusionDetail501"),ui.indexOf("function paintFusionShop501"))+"return fusionMarkup501;")(String,()=>"#888");const options=C.fusionOptions492(s,id);check(markup(options,"staff",C.fusionWeapon492(s,id),false).includes("50g"),"paid markup");check(markup([],"staff",{tier:3},false).includes("for this match"),"no paid reset prompt");
return {assertions:n,cpuTiers:tiers,seconds:s.time/1000,starterPurchases:5,paidMarkup:true};};
console.log(test(load(fs.readFileSync('web/js/action-clocks-core.js','utf8'),fs.readFileSync('web/js/siege-weapon-fusion.js','utf8')),fs.readFileSync('web/js/action-clocks.js','utf8')));
