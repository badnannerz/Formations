'use strict';
const fs=require('node:fs');
const load=(c,k)=>{const w={};new Function("window","module",k)(w,undefined);new Function("window",c)(w);return w.FormationsActionClocks290;};
const test=function test(C,P){
const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:false,weaponFusion492:true,teamRoster310:[8]};
let n=0;const actual={};const check=(x,m)=>{if(!x)throw Error(m);n++;};
const make=pair=>{let s=C.create(19,base);check(s&&C.valid(s),"fixture");const id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of pair){const r=C.act(s,0,{type:"fusion-buy492",id,ingredient});check(r&&C.valid(r.state),"buy "+ingredient);s=r.state;}return {s,id,target:s.units.filter(u=>u.side===1)[1].id,ally:s.units.find(u=>u.friendlyDummy342).id};};
for(const [kind,active] of [["blade","cleave"],["hammer","bastion"],["lance","piercing_volley"],["staff","sanctuary"]]){
 let {s,id,target,ally}=make(["lance:Red","staff:Blue",kind+":Red"]);let u=C.find(s,id),t=C.find(s,target),a=C.find(s,ally);u.x=40;u.y=40;t.x=48;t.y=40;a.x=42;a.y=45;a.hp=a.maxHP*.5;u.cooldowns.basic=1000000;
 const p=C.weaponActive390(s,id);check(p?.id===active&&p.ready,"active "+active);const action={type:"weapon-active390",id,x:t.x,y:t.y,target:ally};const before=t.hp,healBefore=a.hp;const r=C.act(s,0,action);check(r&&C.valid(r.state),"cast "+active);s=r.state;u=C.find(s,id);t=C.find(s,target);a=C.find(s,ally);if(active==="bastion"){check(u.shield?.amount===14.4&&u.guard?.rate===.2,"shield guard");actual[active]=u.shield.amount;}else if(active==="sanctuary"){check(a.hp>healBefore&&a.shield?.amount===7.2,"heal shield");actual[active]=a.hp-healBefore;}else{check(t.hp<before,"damage "+active);actual[active]=before-t.hp;}check(!C.act(s,0,action),"cooldown");check(C.weaponActive390(s,id).remaining===p.cooldown,"actual cooldown");for(let i=0;i<10;i++){s=C.tick(s,50);check(s&&C.valid(s),"tick");}check(C.weaponActive390(s,id).remaining===p.cooldown-500,"cooldown ticks");
}
let {s,id}=make(["lance:Red","staff:Blue","@wing"]);check(!C.weaponActive390(s,id)&&!C.act(s,0,{type:"weapon-active390",id,x:50,y:50}),"wing no active");
const old={...base};delete old.weaponFusion492;let a=P.create(19,old),b=C.create(19,old);for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(b),"historical "+i);a=P.tick(a,250);b=C.tick(b,250);}return {assertions:n,actual,legacyReplaySeconds:40};
};
const cat=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const current=fs.readFileSync('web/js/action-clocks-core.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','85c640ac8bc83617054550bb812f8131ddcbd203:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(current,cat),load(prior,cat)));
