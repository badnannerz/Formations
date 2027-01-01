'use strict';
function verify(C){
 let n=0;const check=(condition,message)=>{if(!condition)throw Error(message);n++;};
 const b=C.baseWeapons.map(x=>x.id);check(b.length===36,"base count");
 const seen=new Set(),passives=new Set(),actives=new Set();let two=0,three=0,wings=0,greaters=0,directWings=0;
 for(const a of b){const one=C.resolve([a]);check(one.tier===1&&!one.active&&!one.passive,"base");for(const d of b){const twoR=C.resolve([a,d]);two++;check(twoR.tier===2&&!twoR.active&&!!twoR.passive,"pair");check(!seen.has(twoR.id),"duplicate id");seen.add(twoR.id);passives.add(twoR.passive.id);for(const e of b){let r=C.resolve([a,d,e]);three++;const isGreater=C.tertiary.includes(r.hue);check(r.tier===3&&r.primary===one.primary&&r.evolution===(isGreater?"greater":"wing")&&!!r.active===isGreater,"final classification");check(r.passive.power===(isGreater?1:1.5),"passive power");if(isGreater)greaters++;else wings++;check(Object.values(r.components).reduce((x,y)=>x+y,0)===3,"components");check(!seen.has(r.id),"duplicate id");seen.add(r.id);if(r.active)actives.add(r.active.id);}const w=C.resolve([a,d,C.wingToken]);check(w.evolution==="wing"&&!w.active&&w.hue===twoR.hue&&w.passive.power===1.5,"direct wing");directWings++;}}
 check(passives.size===36,"36 pair mechanics");check(actives.size===6,"6 active templates");
 check(C.resolve(["lance:Red","staff:Blue"]).hue==="Purple","purple");
 check(C.resolve(["lance:Red","staff:Blue"]).passive.id==="moving_charge","moving charge");
 check(C.resolve(["staff:Blue","lance:Red"]).passive.id==="cast_projectile","reverse");
 check(C.resolve(["staff:Yellow","focus:Red","staff:Yellow"]).hue==="Amber","amber");
 check(C.resolve(["staff:Yellow","focus:Red","staff:Yellow"]).components.Yellow===2,"double yellow");
 check(C.resolve(["blade:White","hammer:Yellow","focus:Brown"]).hue==="Yellow+White+Brown","unmapped mixture");
 check(C.options([],14).every(x=>!x.ok),"funds");check(C.options([],15,{available:false}).every(x=>!x.ok),"shop access");
 let r=C.buy([],165,"lance:Red");check(r.gold===150,"base gold");r=C.buy(r.ingredients,r.gold,"staff:Blue");check(r.gold===100,"pair gold");r=C.buy(r.ingredients,r.gold,"focus:Red");check(r.gold===0&&r.weapon.active.id==="overcharge","greater gold");
 check(C.options(r.ingredients,500).length===0,"tier cap");check(C.resolve(["blade:Red","hammer:Red"]).hue==="Red","same color pair");check(C.resolve(["blade:White","hammer:Black","focus:White"]).hue==="Astral","hybrid repeated");check(!C.resolve(["blade:Red",C.wingToken]),"invalid early wing");const w=C.buy(["lance:Red","staff:Blue"],100,C.wingToken);check(w.gold===0&&w.weapon.evolution==="wing"&&!w.weapon.active&&w.weapon.hue==="Purple","wing purchase");check(!C.buy([],0,"lance:Red"),"reject poor");check(!C.buy([],100,"fake:Red"),"reject bad");check(C.buy([],0,"lance:Red",{practice:true}).gold===0,"free practice");
 return {checks:n,base:b.length,two,three,passives:passives.size,activeTemplates:actives.size,wings,greaters,directWings};
}
console.log(JSON.stringify(verify(require('../../web/js/siege-weapon-fusion.js')),null,2));
