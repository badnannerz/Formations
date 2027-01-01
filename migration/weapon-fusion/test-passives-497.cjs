'use strict';
const fs=require('node:fs');
const load=(c,k)=>{const w={};new Function("window","module",k)(w,undefined);new Function("window",c)(w);return w.FormationsActionClocks290;};
const test=function test(C,P){
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:false,weaponFusion492:true,teamRoster310:[8]};
let n=0;const actual={};const check=(x,m)=>{if(!x)throw Error(m);n++;};const make=pair=>{let s=C.create(19,base);check(s&&C.valid(s),"fixture");const id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of pair){const r=C.act(s,0,{type:"fusion-buy492",id,ingredient});check(r&&C.valid(r.state),"buy "+ingredient);s=r.state;}return {s,id,target:s.units.filter(u=>u.side===1)[1].id,ally:s.units.find(u=>u.friendlyDummy342).id};};
const act=(s,a)=>{check(C.valid(s),"prestate "+JSON.stringify(a));const r=C.act(s,0,a);check(r&&C.valid(r.state),"action "+JSON.stringify({a,p:C.preview(s,0,a),valid:r&&C.valid(r.state)}));return r.state;};
const tick=(s,ms)=>{let ev=[],seq=s.seq;for(let i=0;i<ms/50;i++){s=C.tick(s,50);check(s&&C.valid(s),"tick "+i);ev.push(...s.events.filter(x=>x.seq>seq));seq=s.seq;}return {s,ev};};
for(const [pair,skill] of [[["blade:Red","daggers:Blue"],"followup"],[["daggers:Red","daggers:Blue"],"rapid_combo"],[["daggers:Red","staff:Blue"],"renewal"],[["blade:Red","lance:Blue"],"far_edge"],[["focus:Red","staff:Blue"],"spell_renewal"],[["hammer:Red","focus:Blue"],"spell_guard"],[["staff:Red","daggers:Blue"],"healing_tempo"],[["focus:Red","daggers:Blue"],"spell_haste"]]){
 let {s,id,target,ally}=make(pair),u=C.find(s,id),t=C.find(s,target),a=C.find(s,ally);u.x=40;u.y=40;t.x=40+(skill==="far_edge"?Math.floor(C.basicRange(s,u)*.85):8);t.y=40;a.x=42;a.y=45;u.cooldowns.basic=0;
 if(skill==="spell_renewal"||skill==="spell_guard"){u.cooldowns.basic=1000000;s=act(s,{type:"defend",id,x:t.x,y:t.y});}else{if(skill==="healing_tempo"||skill==="spell_haste")u.cooldowns.defend=20000;s=act(s,{type:"basic-target",ids:[id],target});}const q=tick(s,skill==="followup"||skill==="spell_haste"?8000:5000);const e=q.ev.find(x=>x.type==="fusion-passive493"&&x.skill===skill&&x.amount>0);check(e,"passive "+skill+" "+JSON.stringify(q.ev.filter(x=>x.type==="fusion-passive493")));actual[skill]=e.amount;
}
let old={...base};delete old.weaponFusion492;let a=P.create(19,old),b=C.create(19,old);for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(b),"historical "+i);a=P.tick(a,250);b=C.tick(b,250);}return {assertions:n,actual,legacyReplaySeconds:40};
};
const cat=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const current=fs.readFileSync('web/js/action-clocks-core.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','6bf3f032534a06bf7afc9e1542427ca1c929a7cc:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(current,cat),load(prior,cat)));
