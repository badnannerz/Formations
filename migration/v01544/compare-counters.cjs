const vm=require('vm'),{ctx}=require('../v01534/native-harness.cjs'); const run=s=>vm.runInContext(s,ctx);
console.log(JSON.stringify(run(`(()=>{
 const old=f1544SurgeReset, d=P261_ARC.find(x=>x[0]==='crimsonsurge');
 const attackers=[[7,0,6],[3,0,1]];
 const opponents=[
 ['red mirror without arc',[5,7,10],[0,17,0]],
 ['blue stars',[10,10,10],[1,1,1]],
 ['black pentagon + blue bolt + white star',[5,7,10],[7,1,6]],
 ['black hexagon + octagon + red octagon',[6,8,8],[7,7,0]],
 ['black octagon + blue star + white square',[8,10,4],[7,1,6]],
 ['black octagon + red star + white square',[8,10,4],[7,0,6]],
 ['black octagon + blue ninja + white pentagon',[8,9,5],[7,1,6]],
 ['black moon + red star + black star',[2,10,10],[7,0,7]],
 ['black square + blue ninja + black ninja',[4,9,9],[7,1,7]],
 ['triple black octagon',[8,8,8],[7,7,7]],
 ['white square + red hexagon + black star',[4,6,10],[6,0,7]],
 ['white octagon + red star + black hexagon',[8,10,6],[6,0,7]],
 ['black octagon + vermillion ninja + white pentagon',[8,9,5],[7,17,6]],
 ['blue 3x pentagon',[5,5,5],[1,1,1]],
 ['black moon + yellow star + black star',[2,10,10],[7,3,7]],
 ['white hexagon + red hexagon + black star',[6,6,10],[6,0,7]]];
 const out=[];
 for(const [name,sh,co] of opponents){let w=0,base=0,resets=0,n=0,grades=[0,0,0];for(const ac of attackers)for(const lv of [1,2,3])for(const seed of [88])for(const side of [0,1]){let a=f171Board([5,7,10],[1,1,1],ac,lv),b=f171Board(sh,[1,1,1],co,lv);let f=side?f172Fight(b,a,seed):f172Fight(a,b,seed);if(f.winner===side){w++;grades[lv-1]++;}resets+=f.frames.filter(x=>x.event?.side===side&&x.event?.name?.includes('ATTACK RESET')).length;f1544SurgeReset=()=>false;try{a=f171Board([5,7,10],[1,1,1],ac,lv);b=f171Board(sh,[1,1,1],co,lv);f=side?f172Fight(b,a,seed):f172Fight(a,b,seed);if(f.winner===side)base++;}finally{f1544SurgeReset=old;}n++;}out.push({name,arcWins:w,withoutReset:base,n,grades,resets});}
 return out;
})()`),null,2));
