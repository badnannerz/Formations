'use strict';
const fs=require('node:fs');
const load=(core,cat)=>{const w={};if(cat)new Function("window","module",cat)(w,undefined);new Function("window",core)(w);return w.FormationsActionClocks290;};
const test=function test(C,P){
 const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:true};
 let n=0;const check=(x,m)=>{if(!x)throw Error(m);n++;};
 const fixture=(shape=8)=>{const s=C.create(19,{...base,weaponFusion492:true,teamRoster310:[shape]});check(s&&C.valid(s),"fixture");return {s,id:s.units.find(u=>u.side===0&&!u.dummy293).id};};
 const buy=(s,id,ingredient)=>{const a={type:"fusion-buy492",id,ingredient},p=C.preview(s,0,a),r=C.act(s,0,a);check(p.ok&&r&&C.valid(r.state),"purchase "+ingredient+" "+JSON.stringify(p));return r.state;};
 let {s,id}=fixture();check(C.fusionOptions492(s,id).length===36,"options");check(C.weaponActive390(s,id)===null,"no active");
 s=buy(s,id,"lance:Red");const range=C.basicRange(s,C.find(s,id)),cadence=C.basicCadence(s,C.find(s,id));check(C.hue387(s,id).hue==="Red","red");
 s=buy(s,id,"daggers:Blue");check(C.hue387(s,id).hue==="Purple","purple");check(C.basicRange(s,C.find(s,id))===range&&C.basicCadence(s,C.find(s,id))<cadence,"native attack speed");check(C.weaponActive390(s,id)===null,"tier2 no active");
 s=buy(s,id,"staff:Red");check(C.hue387(s,id).hue==="Magenta","magenta");check(C.weapon386(s,id).healFactor===1.075,"heal role");check(!C.fusionOptions492(s,id).length,"tier cap");
 const bad=JSON.parse(JSON.stringify(s));bad.weaponState386.heroes[0].ingredients492[0]="blade:Red";check(!C.valid(bad),"tampered");
 check(!C.act(s,0,{type:"hue387",id,hue:"Blue"}),"legacy hue blocked");check(!C.act(s,0,{type:"weapon386",id,branch:"A"}),"legacy rank blocked");check(!C.act(s,1,{type:"fusion-buy492",id,ingredient:"staff:Red"}),"wrong side blocked");
 let u=C.find(s,id),t=s.units.find(u=>u.side===1);u.x=t.x-6;u.y=t.y;u.cooldowns.basic=0;const b=C.act(s,0,{type:"basic-target",ids:[id],target:t.id});check(!!b,"basic order");s=b.state;let hit=false;for(let i=0;i<60;i++){s=C.tick(s,50);check(s&&C.valid(s),"native tick "+i);hit||=s.events.some(e=>e.type==="hit"&&e.basic&&e.actor===id);}check(hit,"real hit");
 const reset=C.act(s,0,{type:"practice-reset482",id});check(reset&&C.valid(reset.state)&&!C.fusionWeapon492(reset.state,id),"reset");
 for(const kind of ["blade","hammer","lance","daggers","staff","focus"]){let {s,id}=fixture();s=buy(s,id,kind+":Yellow");s=buy(s,id,"hammer:Red");s=buy(s,id,"focus:Yellow");check(C.hue387(s,id).hue==="Amber","Amber "+kind);check(C.fusionWeapon492(s,id).components.Yellow===2,"components");}
 let a=P.create(19,{...base,teamRoster310:[8]}),z=C.create(19,{...base,teamRoster310:[8]});for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(z),"historical replay "+i);a=P.tick(a,250);z=C.tick(z,250);}
 return {assertions:n,legacyReplaySeconds:40};
};
const catalog=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const current=fs.readFileSync('web/js/action-clocks-core.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','28c97b7ebbcbddc41b7e24f7d5359906dd7de19f:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(current,catalog),load(prior)));
