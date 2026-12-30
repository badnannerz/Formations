/* Tactical Bounties class balance. Entirely separate from Arena and Expedition combat. */
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),N=7,fields=['hp','attack','defense','crit','ability'];
const row=(name,description,hp,attack,defense,crit,move,range,g)=>Object.freeze({name,description,hp,attack,defense,crit,move,range,growth:Object.freeze(Object.fromEntries(fields.map((k,i)=>[k,g[i]])))});
const profiles=Object.freeze([null,
 row('Glass cannon','Fast burst, fragile defense; stronger opening strike.',20,9,1,15,3,1,[.25,.75,.15,.65,.40]),
 row('Warden','Protects allies within two tiles with a defensive aura.',25,5,3,5,2,1,[.60,.25,.60,.20,.75]),
 row('Vanguard','Inspires nearby allies to attack harder.',24,8,2,10,3,1,[.50,.65,.35,.40,.60]),
 row('Tank','Heavy HP and defense; powerful guard support.',32,5,5,5,2,1,[.80,.30,.75,.15,.45]),
 row('Duelist','Steady all-rounder with a stronger counterattack.',26,7,3,10,3,1,[.55,.55,.50,.35,.45]),
 row('Healer','Restores an injured ally up to two tiles away.',24,5,2,5,2,1,[.55,.30,.30,.20,.85]),
 row('Mage','Ranged lightning, partially ignores defense.',21,8,1,10,2,2,[.30,.65,.20,.40,.70]),
 row('Bulwark','Protects an adjacent ally and resists repeated damage.',30,6,4,5,2,1,[.70,.40,.70,.20,.60]),
 row('Rogue','Fast scout, high critical chance, evasive and swift.',21,7,2,25,4,1,[.30,.55,.25,.80,.50]),
 row('Pathfinder','Long movement and one blocked strike per map.',27,7,3,10,4,1,[.50,.45,.45,.35,.65])
]);
const P=u=>profiles[u?.shape]||profiles[1],num=(x,max=99)=>clamp(Number.isFinite(x)?x:0,0,max);
function hash(seed,n){let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296;}
function growth(seed,id,level,shape){const p=profiles[shape]||profiles[1],n=(Math.imul(Number(id)||0,131)+Math.imul(level,17)+shape*997)>>>0,g={};for(let i=0;i<fields.length;i++){const k=fields[i];g[k]=hash(seed,n+i)<p.growth[k]?(k==='hp'?2:k==='crit'?3:1):0;}if(!Object.values(g).some(Boolean)){const k=fields.slice().sort((a,b)=>p.growth[b]-p.growth[a])[0];g[k]=k==='hp'?2:k==='crit'?3:1;}return g;}
function stats(u){const p=P(u),g=u.growth222||{},grade=clamp(Number(u.grade)||1,1,3)-1,t=u.training||{};return {hp:p.hp+num(g.hp,40)+grade*3+num(t.hp,4),attack:p.attack+num(g.attack,18)+grade+Math.floor(num(t.damage,4)/2),defense:p.defense+num(g.defense,18)+grade,crit:clamp(p.crit+num(g.crit,60),0,60),ability:num(g.ability,18)+Math.floor(num(t.shape,4)/2)};}
function strength(u,shape){let base=u.shape===shape?1:0;if(u.ability220===shape&&u.shape!==shape)base=Math.max(base,u.wing221?.45:.35);return base;}
function move(u){return Math.min(4,P(u).move+(strength(u,9)+strength(u,10)>0&&P(u).move<4&&u.wing221?1:0));}
function range(u){return P(u).range;}
function distance(a,b){return Math.abs(a%N-b%N)+Math.abs(Math.floor(a/N)-Math.floor(b/N));}
function sight(m,a,b){const x=a%N,y=Math.floor(a/N),tx=b%N,ty=Math.floor(b/N),dx=Math.abs(tx-x),dy=Math.abs(ty-y),sx=x<tx?1:-1,sy=y<ty?1:-1;let i=x,j=y,error=dx-dy;while(i!==tx||j!==ty){const e=2*error;if(e>-dy){error-=dy;i+=sx;}if(e<dx){error+=dx;j+=sy;}const v=j*N+i;if(v!==b&&m.walls?.includes(v))return false;}return true;}
const live=m=>m.units.filter(u=>u.hp>0);
const surrounding=(m,u,shape,reach=1)=>Math.max(0,...live(m).filter(v=>v.side===u.side&&v.id!==u.id&&distance(v.tile,u.tile)<=reach&&sight(m,v.tile,u.tile)).map(v=>strength(v,shape)*(1+stats(v).ability*.035)));
const weapon=Object.freeze({Red:{power:1.1},Yellow:{crit:8},Blue:{pierce:1},Orange:{power:1.07,crit:4},Green:{crit:4,pierce:1},Purple:{power:1.05,pierce:1},White:{power:.95,drain:.13},Black:{pierce:2},Brown:{power:1.07,drain:.08},Chartreuse:{crit:6,pierce:1},Cyan:{crit:3,pierce:2},Magenta:{power:1.08,crit:3},Indigo:{power:1.03,pierce:2},Vermillion:{power:1.13},Amber:{power:1.09,crit:6},Spectral:{power:.99,drain:.18},Astral:{pierce:2,drain:.09},Umbral:{power:1.06,pierce:2},Rainbow:{power:1.05,crit:4,pierce:1}});
const bounded=(u)=>({...u,hp:clamp(u.hp,0,1),guardUsed:!!u.guardUsed});
const weaponWins=Object.freeze({Red:['Yellow','Green'],Yellow:['Blue','Purple'],Blue:['Red','Orange'],Orange:['Yellow','Purple'],Green:['Blue','Orange'],Purple:['Red','Green']});
function weaponEdge(a,b){return weaponWins[a]?.includes(b)?1.15:weaponWins[b]?.includes(a)?.85:1;}
function weaponMatchup(c){return {strong:weaponWins[c]||[],weak:Object.keys(weaponWins).filter(k=>weaponWins[k].includes(c))};}
function punch(m,a,b,seq,counter,helpers){const S=stats(a),D=stats(b),w=weapon[a.color]||{},s=1+S.ability*.035,distanceAB=distance(a.tile,b.tile),buffA=a.buff222||{},buffB=b.buff222||{};
 const inspire=Math.min(.25,.13*surrounding(m,a,3,2)+.07*surrounding(m,a,5)),guard=Math.min(.32,.12*surrounding(m,b,2,2)+.10*surrounding(m,b,8)+.05*surrounding(m,b,4));
 const first=!a.firstUsed?1+.22*strength(a,1)*s+.07*surrounding(m,a,1):1,ret=counter?1+.17*strength(a,5)*s:1;
 const pierce=(w.pierce||0)+1.6*strength(a,7)*s+.55*surrounding(m,a,7),critChance=clamp(S.crit+(w.crit||0)+4*surrounding(m,a,9),0,65);
 const crit=hash(m.seed,seq)<critChance/100,evade=!b.guardUsed&&strength(b,10)>0&&hash(m.seed,seq+701)<strength(b,10);
 let raw=Math.max(1,S.attack*(w.power||1)*weaponEdge(a.color,b.color)*first*ret*(1+inspire+(buffA.kind==='inspire'?num(buffA.rate,.35):0))-Math.max(0,D.defense-pierce));
 raw*=1-guard;raw*=1-Math.min(.25,.08*strength(b,8)*(1+D.ability*.035));if(b.defending)raw*=.65;if(buffB.kind==='guard')raw*=1-num(buffB.rate,.30);if(crit)raw*=1.65;
 if(strength(b,9)&&hash(m.seed,seq+719)<.10*strength(b,9))raw*=.5;
 const loss=evade?0:Math.min(b.hp,Math.max(1,Math.round(raw))/D.hp);b.hp=clamp(b.hp-loss,0,1);if(strength(b,10)&&!b.guardUsed)b.guardUsed=true;
 a.firstUsed=true;if(buffA.kind==='inspire')delete a.buff222;if(buffB.kind==='guard')delete b.buff222;
 const drain=(w.drain||0)+.05*surrounding(m,a,6);if(drain&&loss>0)a.hp=clamp(a.hp+Math.min(.15,loss*D.hp*drain/S.hp),0,1);
 return {damage:Math.round(loss*D.hp),critical:crit,blocked:evade,counter,distance:distanceAB,weaponEdge:weaponEdge(a.color,b.color)};
}
const pack=(m,a,b,beforeA,beforeB,notes,kind='Solo')=>({attacker:a.id,target:b.id,seq:m.seq,a:[a.id],b:[b.id],result:[[ {id:a.id,side:a.side,before:beforeA,hp:a.hp,armor:0,firstUsed:a.firstUsed,guardUsed:a.guardUsed,buff222:a.buff222||null} ],[ {id:b.id,side:b.side,before:beforeB,hp:b.hp,armor:0,firstUsed:b.firstUsed,guardUsed:b.guardUsed,buff222:b.buff222||null} ]],frames:[],formation:[{kind,commander:null},{kind,commander:null}],notes});
function forecast(m,attacker,target,helpers){if(!attacker||!target||attacker.side===target.side||attacker.hp<=0||target.hp<=0||attacker.spent||distance(attacker.tile,target.tile)>range(attacker)||!sight(m,attacker.tile,target.tile))return null;const a=bounded(attacker),b=bounded(target),n=(m.seq||0)*37+31,notes=[punch(m,a,b,n,false,helpers)];if(b.hp>0&&distance(a.tile,b.tile)<=range(b)&&sight(m,b.tile,a.tile))notes.push(punch(m,b,a,n+1,true,helpers));return pack(m,a,b,attacker.hp,target.hp,notes);}
function heal(m,healer,target,helpers){if(!healer||!target||healer.side!==target.side||healer.id===target.id||healer.hp<=0||target.hp<=0||target.hp>=1||healer.spent||distance(healer.tile,target.tile)>2||!sight(m,healer.tile,target.tile))return null;const s=strength(healer,6);if(!s)return null;const a=bounded(healer),b=bounded(target),healHP=Math.min(stats(b).hp*(1-b.hp),Math.round((6+stats(a).ability)*s));b.hp=clamp(b.hp+healHP/stats(b).hp,0,1);return pack(m,a,b,healer.hp,target.hp,[{heal:Math.round(healHP)}],'Heal');}
function supportLabel(u){return strength(u,6)>0?'Heal / Guard':[2,4,6,8,10].includes(u.shape)?'Guard':'Inspire';}
function support(m,actor,target,helpers){if(!actor||!target||actor.side!==target.side||actor.id===target.id||actor.hp<=0||target.hp<=0||actor.spent||distance(actor.tile,target.tile)>2||!sight(m,actor.tile,target.tile))return null;const h=heal(m,actor,target,helpers);if(h)return h;const a=bounded(actor),b=bounded(target),defensive=[2,4,6,8,10].includes(a.shape),kind=defensive?'guard':'inspire',rate=Math.min(.30,(defensive?.17:.15)+stats(a).ability*.012+([2,3,4,8].includes(a.shape)?.05:0));if(b.buff222?.kind===kind&&b.buff222.rate>=rate)return null;b.buff222={kind,rate};return pack(m,a,b,actor.hp,target.hp,[{buff:kind,rate}],'Support');}
window.FormationsBountyClasses222=Object.freeze({profiles,stats,growth,move,range,forecast,heal,support,supportLabel,supportRange:()=>2,weaponEdge,weaponMatchup,distance,sight});
})();
