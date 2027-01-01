'use strict';
const fs=require('node:fs');
const load=(core,cat)=>{const w={};new Function("window","module",cat)(w,undefined);new Function("window",core)(w);return w.FormationsActionClocks290;};
const test=function test(C,P){
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:true};
let n=0,results={};const check=(x,m)=>{if(!x)throw Error(m);n++;};
const fixture=(pair,shape=8)=>{let s=C.create(19,{...base,weaponFusion492:true,teamRoster310:[shape]});check(s&&C.valid(s),"fixture");const id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of pair){const q=C.act(s,0,{type:"fusion-buy492",id,ingredient});check(q&&C.valid(q.state),"buy "+ingredient);s=q.state;}const t=s.units.filter(u=>u.side===1)[1];return {s,id,target:t.id};};
const act=(s,a)=>{const q=C.act(s,0,a);check(q&&C.valid(q.state),"action "+JSON.stringify({a,p:C.preview(s,0,a)}));return q.state;};
const tick=(s,ms)=>{let ev=[],seq=s.seq;for(let i=0;i<ms/50;i++){s=C.tick(s,50);check(s&&C.valid(s),"tick "+i+" "+JSON.stringify(s?.units.find(u=>u.side===0&&!u.dummy293)?.fusionPassive493));ev.push(...s.events.filter(e=>e.seq>seq));seq=s.seq;}return {s,ev};};
{
let {s,id,target}=fixture(["lance:Red","staff:Blue"]);let u=C.find(s,id),t=C.find(s,target);u.x=15;u.y=10;u.cooldowns.basic=1000000;t.x=70;t.y=10;s=act(s,{type:"move",id,x:40,y:10});let q=tick(s,4000);s=q.s;u=C.find(s,id);check(u.fusionPassive493?.charge>=19,"walk charge");u.x=60;u.y=10;u.cooldowns.basic=0;s=act(s,{type:"basic-target",ids:[id],target});q=tick(s,1500);const e=q.ev.find(e=>e.type==="fusion-passive493"&&e.skill==="moving_charge");check(e&&e.amount>=5.7,"charged hit");check(q.ev.filter(e=>e.skill==="moving_charge").length===1,"one release");check(q.ev.some(x=>x.type==="hit"&&x.actor===id&&x.attackId===e.attackId&&x.damage>e.amount),"native impact");results.movingCharge=e.amount;
}
for(const [pair,skill] of [[["blade:Red","focus:Blue"],"spellblade"],[["focus:Red","blade:Blue"],"detonation"],[["staff:Blue","lance:Red"],"cast_projectile"]]){
 let {s,id,target}=fixture(pair);let u=C.find(s,id),t=C.find(s,target);u.x=t.x-10;u.y=t.y;u.cooldowns.basic=1000000;s=act(s,{type:"defend",id,x:t.x,y:t.y});let q=tick(s,1500);let e=q.ev.find(e=>e.type==="fusion-passive493"&&e.skill===skill);check(e,"class effect "+skill);if(skill==="cast_projectile"){check(e.amount>0,"actual projectile hp damage");results[skill]=e.amount;continue;}check(e.armed,"armed");s=q.s;u=C.find(s,id);t=C.find(s,target);u.x=t.x-5;u.y=t.y;u.cooldowns.basic=0;s=act(s,{type:"basic-target",ids:[id],target});q=tick(s,1200);e=q.ev.find(e=>e.type==="fusion-passive493"&&e.skill===skill&&e.amount>0);check(e,"consumption "+skill);results[skill]=e.amount;
}
{
let {s,id,target}=fixture(["blade:Red","blade:Yellow"]);let u=C.find(s,id),t=C.find(s,target);u.x=t.x-5;u.y=t.y;t.hp=t.maxHP*.3;u.cooldowns.basic=0;s=act(s,{type:"basic-target",ids:[id],target});let q=tick(s,1000);const e=q.ev.find(e=>e.type==="fusion-passive493"&&e.skill==="execute");check(e&&e.amount>0,"execute");results.execute=e.amount;
}
{
let {s,id,target}=fixture(["daggers:Red","hammer:Blue"]);let u=C.find(s,id),t=C.find(s,target);u.x=t.x-5;u.y=t.y;u.cooldowns.basic=0;s=act(s,{type:"basic-target",ids:[id],target});let q=tick(s,5000);const e=q.ev.find(e=>e.type==="fusion-passive493"&&e.skill==="duelist_guard");check(e&&e.amount===5,"guard");results.duelistGuard=e.amount;
const bad=JSON.parse(JSON.stringify(q.s));C.find(bad,id).fusionPassive493.charge=999;check(!C.valid(bad),"reject tamper");const reset=C.act(q.s,0,{type:"practice-reset482",id});check(reset&&C.valid(reset.state)&&!C.find(reset.state,id).fusionPassive493,"reset");
}
let a=P.create(19,{...base,teamRoster310:[8]}),b=C.create(19,{...base,teamRoster310:[8]});for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(b),"historical "+i);a=P.tick(a,250);b=C.tick(b,250);}return {assertions:n,legacyReplaySeconds:40,actual:results};
};
const cat=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const current=fs.readFileSync('web/js/action-clocks-core.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','ef6ebf653f9d91db5a65732a410328a815b3672b:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(current,cat),load(prior,cat)));
