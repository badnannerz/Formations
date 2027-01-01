'use strict';
const fs=require('node:fs');
const load=(c,k)=>{const w={};new Function("window","module",k)(w,undefined);new Function("window",c)(w);return w.FormationsActionClocks290;};
const test=function test(C,P){
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:false,weaponFusion492:true,teamRoster310:[8]};
let n=0;const actual={};const check=(x,m)=>{if(!x)throw Error(m);n++;};const make=kind=>{let s=C.create(19,base);check(s&&C.valid(s),"fixture");let id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of ["lance:Red","staff:Blue",kind+":Red"]){let r=C.act(s,0,{type:"fusion-buy492",id,ingredient});check(r&&C.valid(r.state),"buy");s=r.state;}let u=C.find(s,id),t=s.units.filter(u=>u.side===1)[1];u.x=40;u.y=40;t.x=58;t.y=40;u.cooldowns.basic=1000000;return {s,id,target:t.id};};
const act=(s,a)=>{const r=C.act(s,0,a);check(r&&C.valid(r.state),"act "+JSON.stringify({a,p:C.preview(s,0,a),valid:r&&C.valid(r.state)}));return r.state;};
const tick=(s,ms)=>{let ev=[],seq=s.seq;for(let i=0;i<ms/50;i++){s=C.tick(s,50);check(s&&C.valid(s),"tick "+i);ev.push(...s.events.filter(x=>x.seq>seq));seq=s.seq;}return {s,ev};};
{
let {s,id,target}=make("daggers");const p=C.weaponActive390(s,id);check(p.id==="quickstep"&&p.ready,"quickstep");const x=C.find(s,id).x;s=act(s,{type:"weapon-active390",id,x:48,y:40});let u=C.find(s,id);check(u.x>x&&u.greaterPrime496.kind==="quickstep","dash");actual.dashDistance=u.x-x;check(!C.act(s,0,{type:"weapon-active390",id,x:49,y:40}),"cooldown");u.cooldowns.basic=0;s=act(s,{type:"basic-target",ids:[id],target});let q=tick(s,1500),e=q.ev.find(x=>x.type==="greater-prime496"&&x.skill==="quickstep");check(e?.amount===5,"primed basic");check(q.ev.filter(x=>x.type==="greater-prime496").length===1,"one release");actual.quickstepBonus=e.amount;
}
{
let {s,id,target}=make("focus");let u=C.find(s,id),t=C.find(s,target);t.x=48;t.y=40;check(C.weaponActive390(s,id).id==="overcharge","overcharge");s=act(s,{type:"weapon-active390",id});check(C.find(s,id).greaterPrime496.kind==="overcharge","primed");s=act(s,{type:"defend",id,x:t.x,y:t.y});let q=tick(s,1500),e=q.ev.find(x=>x.type==="greater-prime496"&&x.skill==="overcharge");check(e?.amount>0,"effective spell");check(q.ev.filter(x=>x.type==="greater-prime496").length===1,"one spell");actual.overchargeBonus=e.amount;
}
{
let {s,id}=make("focus");s=act(s,{type:"weapon-active390",id});s=tick(s,4100).s;check(!C.find(s,id).greaterPrime496,"expiry");let r=C.act(s,0,{type:"practice-reset482",id});check(r&&C.valid(r.state)&&!C.weaponActive390(r.state,id),"reset");
}
let old={...base};delete old.weaponFusion492;let a=P.create(19,old),b=C.create(19,old);for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(b),"legacy "+i);a=P.tick(a,250);b=C.tick(b,250);}return {assertions:n,actual,legacyReplaySeconds:40};
};
const cat=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const current=fs.readFileSync('web/js/action-clocks-core.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','d27bc026ac20d28e39099e1e6fec349bfedadd75:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(current,cat),load(prior,cat)));
