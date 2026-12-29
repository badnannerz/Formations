const assert=require('node:assert/strict'),vm=require('node:vm'),{ctx}=require('../v01534/native-harness.cjs');
console.log(vm.runInContext(`(()=>{const A=(x,m)=>{if(!x)throw Error(m)},mk=(s,c,lv,id)=>({...f171Unit(s,c,1,lv),id});
let n=0;for(const mode of ['architects','tertiary','support','wild'])for(const lv of [1,2,3])for(const scope of ['shape+color','shape','color']){
 const g=f89New(FormationsArena110.settings({arena:4,shapes:3,arenaMode110:mode},mode),2,321),p=g.p[1];p.tier=6;p.gold=50;p.shop=[{...mk(4,5,lv,999),colorGroups1035:p.colorGroups1035}];g.uid=1000;
 // Support preset excludes chromatic Orange; test a valid primary shape-only there.
 if(mode==='support'){p.shop[0]={...mk(4,0,lv,999),colorGroups1035:p.colorGroups1035};if(scope!=='shape')continue;}
 const opts=f87Split(p,'shop',0),q=opts.find(x=>x.scope===scope&&(lv===1||scope==='shape'||x.keep===1));A(q,'missing '+mode+' '+lv+' '+scope);
 const cost=lv*({'shape+color':1,shape:2,color:2}[scope]);A(q.cost===cost,'cost');p.gold=cost-1;A(!f87Split(p,'shop',0).some(x=>x.scope===scope),'insufficient gold for chosen scope');p.gold=50;A(q.every(x=>x.splitSpent57),'marker');A(q.every(x=>F83_CORNERS[x.sh]===(scope==='color'?4:2)),'shape');A(q.map(x=>x.lv).sort().join(',')==='1,'+lv,'grade');
 A(q.map(x=>x.co).sort().join(',')===(scope==='shape'?(mode==='support'?'0,0':'5,5'):'0,3'),'colors');
 A(q.reduce((a,x)=>a+f106Sell(x),0)-cost<=f106Sell(p.shop[0]),'sale arbitrage');
 const m={act:'colorsplit',z:'shop',i:0,k:-1,scope:q.scope,keep:q.keep,cost:q.cost,unit:999};
 const before=JSON.stringify(p);A(!f77Action(g,1,{...m,cost:cost-1}),'forged price');A(JSON.stringify({gold:p.gold,shop:p.shop.map(u=>[u.id,u.sh,u.co,u.lv,u.a,u.h,u.saleCredit,u.splitSpent57])})===JSON.stringify({gold:JSON.parse(before).gold,shop:JSON.parse(before).shop.map(u=>[u.id,u.sh,u.co,u.lv,u.a,u.h,u.saleCredit,u.splitSpent57])}),'forged gameplay mutation');
 A(f77Action(g,1,m),'split action');A(p.gold===50-cost&&p.shop.length===2,'paid once');A(!f87Split(p,'shop',0).length&&!f87Split(p,'shop',1).length,'repeat blocked');
 const restored=JSON.parse(JSON.stringify(p));A(!f87Split(restored,'shop',0).length,'reload marker');A(!f77Action(g,1,m),'stale action rejected');
 // Recombine via matching inverse action, then verify no second split (color only preserves shape).
 const back=f121Merge(p,'shop',0,1,'add',scope);A(back&&back.splitSpent57&&back.lv===lv,'merge marker');
 p.shop=[back];A(!f87Split(p,'shop',0).length,'remerge no reset');n++;
 }
 const p={gold:50,tier:6,board:[],shop:[mk(5,5,1,1)],combatSlots:3};A(f87Split(p,'shop',0).map(x=>x.scope).join(',')==='color','odd color only');
 p.shop=[mk(2,5,1,1)];A(f87Split(p,'shop',0).map(x=>x.scope).join(',')==='shape+color,color','Moon restricted shape-only');
 p.shop=[mk(4,0,1,1)];A(f87Split(p,'shop',0).map(x=>x.scope).join(',')==='shape','primary shape only');
 for(const co of [6,7,8,9,10,11,12,19,20,21]){p.shop=[mk(4,co,1,1)];A(!f87Split(p,'shop',0).length,'support/Rainbow no split');}
 p.shop=[mk(4,5,3,1)];p.gold=2;A(!f87Split(p,'shop',0).length,'insufficient');p.gold=50;
 const f=f80Fusion([ {...mk(4,5,1,1),splitSpent57:true},mk(4,5,1,2),mk(4,5,1,3)],0,[1,2,3]);A(f?.splitSpent57,'fusion inherits');
 p.shop=[mk(4,10,1,1),{...mk(4,5,1,2),splitSpent57:true}];const rb=f121Merge(p,'shop',0,1,'add','color');A(rb?.splitSpent57,'rainbow conversion inherits');
 for(const key of ['section','fractal']){const g=f89New({arena:2,shapes:3,hp:100,difficulty:1,speed:0,architects06:true,arenaMode110:'architects'},1,321),p=g.p[0];p.tier=5;p.gold=50;p.ready=false;p.architect06={chosen:key,spent:0,used:0};p.board=[mk(4,5,1,99)];const o=FormationsArchitects.choices(p,3,g.round)[0];A(o&&FormationsArchitects.execute(g,0,{args:o.args}),'architect split/copy');A(p.board[1].splitSpent57,'architect descendant spent');if(key==='section')A(p.board[0].splitSpent57,'section original spent');else A(!p.board[0].splitSpent57,'original retains its one allowance');}
return 'PASS '+n+' mode/grade/scope native host transactions, sale conservation, forged price/stale action, recombine/fusion/Rainbow, reload, eligibility';
})()`,ctx));
