'use strict';
const fs=require('node:fs');
const load=(core,cat)=>{const w={};new Function("window","module",cat)(w,undefined);new Function("window",core)(w);return w.FormationsActionClocks290;};
const test=function test(C,ui,seed=19,shape=8,seconds=240){
const cfg=new Function("C","bridgeRoom377","bridgeSolo377","siegeRoom378","siegeSolo378","heroRoom376","opposedRoom417","bridgeSeed377","roomSize375","objectiveChoice","captureChoice335","moveChoice345","combatChoice345","bridgeWidth379","worldWidth339",ui.match(/function onlineConfig375\(\).*?\n/)[0]+"return onlineConfig375();")(()=>C,false,true,false,true,false,false,seed,3,"capture",20,100,100,()=>100,()=>100);
const make=new Function("C","autoBuyPref405","teamDifficulty","crypto",ui.match(/function createNative375\(.*?\n/)[0]+"return createNative375;")(()=>C,true,"beginner",{});
let n=0;const check=(x,m)=>{if(!x)throw Error(m);n++;};const roster=C.bridgeRosters445(seed,[shape],false,true);let s=make({...cfg,fusion:true},roster.team,roster.enemy,[shape]);check(s&&C.valid(s),"initial");const id=C.controlled376(s)[0];let r=C.act(s,0,{type:"fusion-buy492",id,ingredient:"lance:Red"});check(r&&C.valid(r.state),"starter");s=r.state;
let counts={},seq=0,tiers={},lastTime=s.time;for(let i=0;i<seconds*4&&s.winner===null;i++){
 if(i%16===0){const u=C.find(s,id),f=C.fusionWeapon492(s,id),options=C.fusionOptions492(s,id),next=f?.tier===1?"staff:Blue":f?.tier===2?"focus:Red":null;if(next&&options.some(v=>v.ingredient===next&&v.ok)){const r=C.act(s,0,{type:"fusion-buy492",id,ingredient:next});if(r)s=r.state;}
 else if(u.hp){const cost=f?.tier===1?50:f?.tier===2?100:Infinity,home=C.weaponShop386(s,id).home;if(C.progress381(s,id).gold>=cost&&!home){if(!u.moving||u.moving.x>45){const r=C.act(s,0,{type:"move",id,x:25,y:u.y,...(u.moving?{redirect395:true}:{})});if(r)s=r.state;}}else{const t=s.units.filter(v=>v.side===1&&v.hp>0).sort((a,b)=>C.distance(a,u)-C.distance(b,u))[0];if(t){const r=C.act(s,0,{type:"basic-target",ids:[id],target:t.id});if(r)s=r.state;}}}}
 lastTime=s.time;let q=C.tick(s,250);check(q&&C.valid(q),"tick "+lastTime+" "+JSON.stringify(q?.events.slice(-4)));s=q;for(const e of s.events.filter(e=>e.seq>seq)){counts[e.type]=(counts[e.type]||0)+1;if(e.type==="fusion-buy492")tiers[e.actor]=e.tier;}seq=s.seq;
}
const cpu=s.units.filter(v=>v.id!==id).map(v=>({id:v.id,tier:C.fusionWeapon492(s,v.id)?.tier||0,gold:C.progress381(s,v.id).gold}));check(cpu.some(v=>v.tier>=2),"natural CPU upgrade "+JSON.stringify(cpu));check(counts["cpu-shop-trip507"]>0,"shop trips");return {assertions:n,seconds:s.time/1000,winner:s.winner,counts:Object.fromEntries(Object.entries(counts).filter(([k])=>/fusion|greater|respawn|(^ko$)|weapon-active|cpu-shop/.test(k))),cpu,playerTier:C.fusionWeapon492(s,id)?.tier||0};
};
console.log(test(load(fs.readFileSync('web/js/action-clocks-core.js','utf8'),fs.readFileSync('web/js/siege-weapon-fusion.js','utf8')),fs.readFileSync('web/js/action-clocks.js','utf8')));
