'use strict';
const fs=require('node:fs');
const load=(c,k,internal=false)=>{const w={};new Function("window","module",k)(w,undefined);if(internal)c=c.replace("Object.freeze({create,valid,act,tick,greaterImplemented495","Object.freeze({create,valid,act,tick,applyDamage,fusionOverheal500,trackFriendly342,greaterImplemented495");new Function("window",c)(w);return w;};
const test=function test(W,P){
const C=W.FormationsActionClocks290,K=W.FormationsWeaponFusion;
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:false,weaponFusion492:true,teamRoster310:[8]};
let n=0;const actual={};const check=(x,m)=>{if(!x)throw Error(m);n++;};const make=(pair,shape=8)=>{let s=C.create(19,{...base,teamRoster310:[shape]});check(s&&C.valid(s),"fixture");const id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of pair){const r=C.act(s,0,{type:"fusion-buy492",id,ingredient});check(r&&C.valid(r.state),"buy "+ingredient);s=r.state;}const u=C.find(s,id),t=s.units.filter(u=>u.side===1)[1],ally=s.units.find(u=>u.friendlyDummy342);u.x=40;u.y=40;t.x=48;t.y=40;ally.x=42;ally.y=45;u.cooldowns.basic=1000000;return {s,u,t,ally,id};};
const expect=(s,k)=>{const e=s.events.find(x=>x.type==="fusion-passive493"&&x.skill===k&&x.amount>0);check(e,"proc "+k);return e.amount;};
for(const wing of [false,true]){
 let {s,u,t,ally}=make(["hammer:Red","lance:Blue",...(wing?["@wing"]:[])]);t.x=u.x+Math.ceil(C.basicRange(s,u));ally.x=t.x-3;ally.y=t.y;
 const hit=()=>C.applyDamage(s,{id:++s.attackSeq,actor:u.id,side:u.side,shape:u.shape,basic:true,damage:6},t);
 hit();check(!s.events.some(e=>e.skill==="intercept"),"no stationary proc");t.moving={x:ally.x,y:ally.y};hit();t.moving=null;check(C.valid(s),"intercept state");check(Math.abs(ally.guard.rate-(wing?.225:.15))<.00001,"guard");actual[wing?"wingIntercept":"intercept"]=expect(s,"intercept");
}
for(const wing of [false,true]){
 let {s,u,ally}=make(["hammer:Red","staff:Blue",...(wing?["@wing"]:[])]);C.fusionOverheal500(s,u,ally,20,"test:1");check(C.valid(s),"overheal state");check(ally.shield?.amount===(wing?9:6),"overheal cap");actual[wing?"wingOverheal":"overheal"]=expect(s,"overheal");const seq=s.seq;C.fusionOverheal500(s,u,ally,20,"test:1");check(s.seq===seq,"dedup");
}
{let {s,u,ally,id}=make(["hammer:Red","staff:Blue"],2);const old=ally.hp;ally.hp=ally.maxHP-2;C.trackFriendly342(s,old);check(C.valid(s),"heal fixture");let a={type:"attack",id,target:ally.id};let p=C.preview(s,0,a);if(!p.ok){a={...a,type:"defend"};p=C.preview(s,0,a);}check(p.ok,"heal preview "+JSON.stringify(p));const r=C.act(s,0,a);check(r&&C.valid(r.state),"public heal "+JSON.stringify(r?.event));actual.directHealOverheal=expect(r.state,"overheal");}
let ids=new Set();for(const a of K.kinds)for(const b of K.kinds){const f=K.resolve([a+":Red",b+":Blue"]);ids.add(f.passive.id);check(C.fusionImplemented493.includes(f.passive.id),"missing "+f.passive.id);}
check(ids.size===36&&C.fusionImplemented493.length===36,"36 unique passives");check(C.greaterImplemented495.length===6,"6 actives");let old={...base};delete old.weaponFusion492;let a=P.create(19,old),b=C.create(19,old);for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(b),"historical "+i);a=P.tick(a,250);b=C.tick(b,250);}return {assertions:n,actual,legacyReplaySeconds:40,passives:ids.size,greaterTemplates:C.greaterImplemented495.length};
};
const cat=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const current=fs.readFileSync('web/js/action-clocks-core.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','762cb85d9e4c22fc57cb33b42d563e8298057bdf:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(current,cat,true),load(prior,cat).FormationsActionClocks290));
