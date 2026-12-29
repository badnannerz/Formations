const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
const r=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const unit=(n,i,lv,exp=false)=>({...f171Unit(n,0,1,lv),id:100+i,h:100,max:100,order:i*100,arcaneDisabled110:true,...(exp?{expeditionParty:true,expeditionPartySize:3}:{})});
 const pick=(ss,lv,exp)=>{const b=ss.map((n,i)=>unit(n,i,lv,exp)),op=hfLadderOpening(b,3,hfGo4Opening(b,3,f77Combos(b,false,true)));hfAssignFormation(b,3,op);return b;};const out=[];
 for(const exp of [false,true])for(const lv of [1,2,3]){
 const solo=pick([2,4,7],lv,exp),alt=pick([2,4,2],lv,exp),oct=pick([2,8,7],lv,exp),down=pick([6,4,2],lv,exp);
 out.push({exp,lv,solo:p241Health(solo[1],solo),adjacent:p241Health(solo[0],solo),alt:p241Health(alt[1],alt),altAdjacent:p241Health(alt[0],alt),guard:p241Guard(alt[1]),oct:p241Guard(oct[1]),borrow:p241Health(down[2],down),borrowGuard:p241Guard(down[2]),taunt:f113Taunt(alt[1]),disabled:f113Taunt({...alt[1],tauntShield:-1}),desc:p245Desc(alt[1])});
 }return out;
})())`,ctx));
const near=(a,b)=>assert(Math.abs(a-b)<1e-9,JSON.stringify({a,b}));for(const x of r){const s=[.15,.22,.30][x.lv-1],a=[.08,.12,.16][x.lv-1];near(x.solo,s);near(x.adjacent,a*.75);near(x.alt,s*1.6);near(x.altAdjacent,a*1.6*.75);near(x.guard,0);near(x.oct,[.15,.2,.25][x.lv-1]);near(x.borrowGuard,0);assert(x.borrow>0&&x.taunt&&!x.disabled&&x.desc.includes('15/22/30'));}
console.log(JSON.stringify(r));console.log('PASS evolved Square HP aura and taunt, no intrinsic damage reduction, inherited protection removed, Octagon and Normal intact, Arena and Expeditions.');
