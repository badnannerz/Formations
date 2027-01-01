'use strict';
const fs=require('node:fs');
const load=(c,k,internal=false)=>{const w={};new Function("window","module",k)(w,undefined);if(internal)c=c.replace("Object.freeze({create,valid,act,tick,greaterImplemented495","Object.freeze({create,valid,act,tick,applyDamage,staffSupport461,trackFriendly342,greaterImplemented495");new Function("window",c)(w);return w.FormationsActionClocks290;};
const test=function test(C,P){
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:false,weaponFusion492:true,teamRoster310:[8]};
let n=0;const actual={};const check=(x,m)=>{if(!x)throw Error(m);n++;};const make=(pair,shape=8)=>{let s=C.create(19,{...base,teamRoster310:[shape]});check(s&&C.valid(s),"fixture");const id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of pair){const r=C.act(s,0,{type:"fusion-buy492",id,ingredient});check(r&&C.valid(r.state),"buy "+ingredient);s=r.state;}const u=C.find(s,id),t=s.units.filter(u=>u.side===1)[1],ally=s.units.find(u=>u.friendlyDummy342);u.x=40;u.y=40;t.x=48;t.y=40;ally.x=42;ally.y=45;u.cooldowns.basic=1000000;return {s,u,t,ally,id};};
function proc(s,k){const e=s.events.find(x=>x.type==="fusion-passive493"&&x.skill===k&&x.amount>0);check(e,"proc "+k+" "+JSON.stringify(s.events.filter(x=>x.type==="fusion-passive493")));actual[k]=e.amount;}
function impact(s,u,t,basic=true){C.applyDamage(s,{id:++s.attackSeq,actor:u.id,side:u.side,shape:u.shape,basic,damage:6},t);check(C.valid(s),"impact state");}
function tick(s,ms){for(let i=0;i<ms/50;i++){s=C.tick(s,50);check(s&&C.valid(s),"tick "+i);}return s;}
for(const [pair,k] of [[["blade:Red","staff:Blue"],"combat_medic"],[["staff:Red","blade:Blue"],"battle_mend"],[["staff:Red","hammer:Blue"],"ward_mend"],[["staff:Red","staff:Blue"],"triage"],[["staff:Red","focus:Blue"],"support_echo"]]){
 let {s,u,t,ally}=make(pair);if(k==="combat_medic")impact(s,u,t);const old=ally.hp;ally.hp=36;C.trackFriendly342(s,old);const before=ally.hp;ally.hp+=10;C.staffSupport461(s,u,ally,10,before,"fixture:1");C.trackFriendly342(s,before);check(C.valid(s),"support state "+k);if(k==="battle_mend")impact(s,u,t);if(k==="support_echo")s=tick(s,600);proc(s,k);
}
for(const [pair,k] of [[["lance:Red","lance:Blue"],"range_master"],[["daggers:Red","lance:Blue"],"skirmish"],[["daggers:Red","blade:Blue"],"bleed"]]){
 let {s,u,t}=make(pair);const range=C.basicRange(s,u);t.x=u.x+Math.ceil(range);for(let i=0;i<(k==="bleed"?3:1);i++)impact(s,u,t);if(k==="bleed")s=tick(s,1100);else check(C.basicRange(s,u)>range,"range increased");proc(s,k);
}
{let {s,id,t}=make(["focus:Red","focus:Blue"]);let r=C.act(s,0,{type:"attack",id,x:t.x,y:t.y});check(r&&C.valid(r.state),"first class");s=r.state;s=tick(s,1000);let u=C.find(s,id);t=C.find(s,t.id);r=C.act(s,0,{type:"defend",id,x:t.x,y:t.y});check(r&&C.valid(r.state),"second class");s=tick(r.state,1200);proc(s,"spell_resonance");}
let old={...base};delete old.weaponFusion492;let a=P.create(19,old),b=C.create(19,old);for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(b),"historical "+i);a=P.tick(a,250);b=C.tick(b,250);}return {assertions:n,actual,legacyReplaySeconds:40};
};
const cat=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const current=fs.readFileSync('web/js/action-clocks-core.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','ec55ead143a1eef589ccfdd80ce0a2f73dfb6450:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(current,cat,true),load(prior,cat)));
