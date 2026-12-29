const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
console.log(vm.runInContext(`(()=>{const A=(x,m)=>{if(!x)throw Error(m)},sig=FormationsMatchupSelf194.signature,exclude=FormationsMatchupSelf194.exclude;
const a=[f171Unit(2,6,1,2),f171Unit(4,5,1,3),f171Unit(2,0,1,2)],b=a.map(u=>({...u,id:u.id+100})),rev=b.slice().reverse(),diff=b.map((u,i)=>i===0?{...u,lv:1}:u),taunt=b.map((u,i)=>i===1?{...u,tauntShield:-1}:u);
A(sig(a)===sig(b),'ID should not distinguish');A(sig(a)!==sig(rev),'order distinct');A(sig(a)!==sig(diff),'grade distinct');A(sig(a)!==sig(taunt),'effective taunt distinct');A(exclude(a,[b,rev,diff,taunt]).length===3,'one exact mirror excluded');
const flip=b.map(u=>({...u,flip245:true}));A(sig(a)===sig(flip),'unsupported flip normalized by effective rules');
const rec=FormationsRoundRobin181.referenceFromBoard(a);A(rec.ok&&rec.refGrades.join(',')==='2,3,2','actual import grades');return 'PASS ordered roster mirror exclusion, ID-insensitive, nearby grade/order/taunt variants retained, unsupported flip and exact import';
})()`,ctx));
