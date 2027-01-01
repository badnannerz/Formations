'use strict';
const fs=require('node:fs');
const load=(core,cat)=>{const w={};new Function("window","module",cat)(w,undefined);new Function("window",core)(w);return w;};
const test=function test(W,P){
 const C=W.FormationsActionClocks290,K=W.FormationsWeaponFusion;
 const base={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:false,weaponFusion492:true,teamRoster310:[8]};let n=0,variants=new Set(),actual={};const check=(x,m)=>{if(!x)throw Error(m);n++;};
 for(const primary of K.kinds)for(const last of K.kinds){
  let s=C.create(19,base),id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of [primary+":Red","staff:Blue",last+":Red"]){const r=C.act(s,0,{type:"fusion-buy492",id,ingredient});check(r&&C.valid(r.state),"buy "+ingredient);s=r.state;}
  let u=C.find(s,id),t=s.units.filter(v=>v.side===1)[1],ally=s.units.find(v=>v.friendlyDummy342);u.x=40;u.y=40;t.x=47;t.y=40;ally.x=42;ally.y=45;u.cooldowns.basic=1000000;u.cooldowns.attack=5000;u.cooldowns.defend=2000;
  const p=C.weaponActive390(s,id),action={type:"weapon-active390",id,x:t.x,y:t.y,target:ally.id};check(p?.ready&&p.variant===primary+":"+last,"profile");variants.add(p.variant);const old=t.hp,hp=ally.hp;const r=C.act(s,0,action);check(r&&C.valid(r.state),"cast "+p.variant+" "+JSON.stringify(C.preview(s,0,action)));s=r.state;u=C.find(s,id);t=C.find(s,t.id);ally=C.find(s,ally.id);
  if(primary==="hammer")check(u.shield?.amount===(last==="hammer"?19.2:4)||last==="hammer"&&u.shield?.amount===19.2,"bulwark "+last);
  if(primary==="daggers")check(u.moveBuff426?.rate===.2,"fleet "+last);
  if(primary==="focus")check(u.cooldowns.attack===4000,"tempo "+last);
  if(primary==="staff")check(ally.hp>hp,"mercy "+last);
  if(primary==="blade"&&["hammer","focus","staff"].includes(last))check(t.hp<old,"rend "+last);
  if(primary==="lance"&&last==="focus")check(u.greaterPrime496.until===5000,"long prime");
  if(primary==="lance"&&last==="lance")check(p.range===C.reach344(s,40),"reach");
  check(C.weaponActive390(s,id).remaining===p.cooldown,"cooldown");
  for(let i=0;i<10;i++){s=C.tick(s,50);check(s&&C.valid(s),"tick "+p.variant+" "+i);}
  if(last==="hammer")actual[primary]={label:p.label,rider:p.rider};
 }
 check(variants.size===36,"unique variants");
 const old={...base};delete old.weaponFusion492;let a=P.create(19,old),b=C.create(19,old);for(let i=0;i<160;i++){check(JSON.stringify(a)===JSON.stringify(b),"legacy");a=P.tick(a,250);b=C.tick(b,250);}
 return {assertions:n,variants:variants.size,examples:actual,legacyReplaySeconds:40};
};
const cat=fs.readFileSync('web/js/siege-weapon-fusion.js','utf8');
const prior=require('node:child_process').execFileSync('git',['show','cdc06266368143aef94fd2bcd7147dbd32e83cd5:web/js/action-clocks-core.js'],{encoding:'utf8',maxBuffer:2e6});
console.log(test(load(fs.readFileSync('web/js/action-clocks-core.js','utf8'),cat),load(prior,cat).FormationsActionClocks290));
