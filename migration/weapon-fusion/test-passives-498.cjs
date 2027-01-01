'use strict';
const fs=require('node:fs');
const load=(c,k,internal=false)=>{const w={};new Function("window","module",k)(w,undefined);if(internal)c=c.replace("Object.freeze({create,valid,act,tick,greaterImplemented495","Object.freeze({create,valid,act,tick,applyDamage,greaterImplemented495");new Function("window",c)(w);return w.FormationsActionClocks290;};
const test=function test(C,P){
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:false,weaponFusion492:true,teamRoster310:[8]};
let n=0;const actual={};const check=(x,m)=>{if(!x)throw Error(m);n++;};const make=pair=>{let s=C.create(19,base);check(s&&C.valid(s),"fixture");const id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of pair){const r=C.act(s,0,{type:"fusion-buy492",id,ingredient});check(r&&C.valid(r.state),"buy "+ingredient);s=r.state;}const u=C.find(s,id),t=s.units.filter(u=>u.side===1)[1],ally=s.units.find(u=>u.friendlyDummy342);u.x=40;u.y=40;t.x=48;t.y=40;ally.x=42;ally.y=45;return {s,u,t,ally};};
function proc(s,k){const e=s.events.find(x=>x.type==="fusion-passive493"&&x.skill===k&&x.amount>0);check(e,"proc "+k+" "+JSON.stringify(s.events.filter(x=>x.type==="fusion-passive493")));actual[k]=e.amount;}
function impact(s,u,t,basic=true){C.applyDamage(s,{id:++s.attackSeq,actor:u.id,side:u.side,shape:u.shape,basic,damage:6},t);check(C.valid(s),"impact state");}
for(const [pair,k] of [[["hammer:Red","daggers:Blue"],"stagger"],[["lance:Red","daggers:Blue"],"ranged_salvo"],[["lance:Red","blade:Blue"],"piercing_thrust"],[["lance:Red","focus:Blue"],"arcane_tip"],[["focus:Red","lance:Blue"],"long_cast"]]){
 let {s,u,t}=make(pair);t.x=u.x+Math.ceil(C.basicRange(s,u));
 if(k==="piercing_thrust"){const second=s.units.filter(v=>v.side===1&&v.id!==t.id)[0];second.x=t.x+6;second.y=t.y;}
 if(k==="long_cast"){t.x=55;impact(s,u,t,false);}
 else if(k==="arcane_tip"){impact(s,u,t,false);impact(s,u,t);}
 else {for(let i=0;i<3;i++){if(k==="ranged_salvo")t.x=u.x+Math.ceil(C.basicRange(s,u));impact(s,u,t);}}
 proc(s,k);
}
for(const [pair,k] of [[["hammer:Red","hammer:Blue"],"brace"],[["lance:Red","hammer:Blue"],"keep_away"],[["focus:Red","hammer:Blue"],"reactive_cast"]]){
 let {s,u,t}=make(pair);t.x=44;for(let i=0;i<(k==="brace"?3:1);i++)impact(s,t,u);if(k==="reactive_cast")impact(s,u,t,false);proc(s,k);
}
{let {s,u,t}=make(["hammer:Red","daggers:Blue"]);let r=C.act(s,0,{type:"basic-target",ids:[u.id],target:t.id});check(r&&C.valid(r.state),"public action");s=r.state;let found=false;for(let i=0;i<160;i++){s=C.tick(s,50);check(s&&C.valid(s),"native tick "+i);found||=s.events.some(e=>e.type==="fusion-passive493"&&e.skill==="stagger");}check(found,"native stagger");}
let old={...base};delete old.weaponFusion492;let a=P.create(19,old),b=C.create(19,old);for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(b),"historical "+i);a=P.tick(a,250);b=C.tick(b,250);}return {assertions:n,actual,legacyReplaySeconds:40};
};
const cat=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const current=fs.readFileSync('web/js/action-clocks-core.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','02b654fb146cd31f8da1e68b87096982fbe3d90d:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(current,cat,true),load(prior,cat)));
