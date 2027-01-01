'use strict';
const fs=require('node:fs');
const load=(core,cat)=>{const w={};new Function("window","module",cat)(w,undefined);new Function("window",core)(w);return w.FormationsActionClocks290;};
const test=function test(C,P){
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:false,weaponFusion492:true,teamRoster310:[8]};let n=0,results={};const check=(x,m)=>{if(!x)throw Error(m);n++;};
const make=(a,b)=>{let s=C.create(19,base);const id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of [a,b]){let r=C.act(s,0,{type:"fusion-buy492",id,ingredient});check(r&&C.valid(r.state),"buy "+ingredient);s=r.state;}return {s,id};};
for(const [a,b,fields] of [["staff:Red","lance:Blue",["abilityDamagePct","abilitySplashPct"]],["focus:Yellow","blade:Red",["abilityEchoPct","abilityDamagePct"]],["lance:Red","staff:Blue",["lanceLongDamagePct","lancePiercePct"]],["blade:Red","daggers:Yellow",["normalBurstPct","normalAttackRatePct"]],["hammer:Brown","staff:White",["normalDrainPct","maxHpPct487"]],["daggers:White","blade:Black",["daggerPrimaryDrainPct","daggerComboWoundPct"]]]){
 let {s,id}=make(a,b),before=C.hue387(s,id),r=C.act(s,0,{type:"fusion-buy492",id,ingredient:"@wing"});check(r&&C.valid(r.state),"wing "+before.hue);s=r.state;let after=C.hue387(s,id);check(after.wing?.active&&!C.weaponActive390(s,id),"wing only");for(const k of fields){check(after.effects[k]>before.effects[k]||k==='daggerComboWoundPct'&&after.effects[k]===25&&before.effects[k]===25,"boost "+a+" "+k+" "+JSON.stringify([before.effects[k],after.effects[k]]));}results[a+"+"+b]=Object.fromEntries(fields.map(k=>[k,[before.effects[k],after.effects[k]]]));
 let u=C.find(s,id),t=s.units.filter(u=>u.side===1)[1];u.x=40;u.y=40;t.x=48;t.y=40;u.cooldowns.basic=0;r=C.act(s,0,{type:"basic-target",ids:[id],target:t.id});check(r&&C.valid(r.state),"attack");s=r.state;for(let i=0;i<60;i++){s=C.tick(s,50);check(s&&C.valid(s),"tick "+a+" "+i);}
}
let old={...base};delete old.weaponFusion492;let a=P.create(19,old),b=C.create(19,old);for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(b),"legacy");a=P.tick(a,250);b=C.tick(b,250);}return {assertions:n,results,legacyReplaySeconds:40};
};
const cat=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','3eae8dda9dfa4e4ba9afdc9aa47ca86737c82f04:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(fs.readFileSync('web/js/action-clocks-core.js','utf8'),cat),load(prior,cat)));
