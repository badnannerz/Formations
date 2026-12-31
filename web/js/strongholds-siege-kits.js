/* Strongholds Siege-only class kits. Native forecasts and HP packets, no MP
 * charges, no movement: a caller owns cooldown and public turn validation. */
(()=>{
'use strict';
const K=()=>window.FormationsBountyClasses222,T=()=>window.FormationsBountyTactics219,F=()=>window.FormationsBountyFlips229,W=()=>window.FormationsBountyWings275;
const clone=x=>JSON.parse(JSON.stringify(x)),cap=(n,a,b)=>Math.max(a,Math.min(b,n)),pct=n=>Math.round(n*100)+'%',distance=(a,b)=>Math.abs(a%7-b%7)+Math.abs((a/7|0)-(b/7|0));
const hit=(name,scale=1,extraStrike=0,range=0,extra={})=>({name,type:'enemy',scale,extraStrike,range,...extra});
const aid=(name,type,rate,range=2,extra={})=>({name,type,rate,range,...extra});
const D=aid, A=hit;
const NORMAL=[null,
 [A('Quick Strike',1.12,0,0,{accuracy:8}),D('Quick Guard','guard',.22,2,{self:true}),A('Blitz',1.22,.45,0,{accuracy:10})],
 [A('Lunar Shot',.95,0,2),D('Moon Ward','guard',.28,2,{area:true}),D('Sanctuary','guard',.38,2,{area:true,heal:.12})],
 [A('Rally Strike',1.1,0,0,{inspire:.16}),D('Valor Guard','guard',.19,2,{inspire:.13}),D('War Banner','inspire',.33,2,{area:true})],
 [A('Challenge Blow',1.05,0,0,{taunt:true}),D('Bastion','guard',.35,0,{self:true,taunt:true}),D('Fortress','guard',.42,2,{area:true,taunt:true})],
 [A('Double Strike',1,.30),D('Parry','guard',.29,0,{self:true}),A('Sunder',1.25,.32,0,{accuracy:5})],
 [A('Drain Strike',.98,0,0,{extraDrain:.14}),D('Mend','heal',.24,2),D('Group Mend','heal',.27,2,{area:true})],
 [A('Chain Spell',1,.18,2),D('Static Ward','guard',.21,2),A('Storm',1.2,.55,3)],
 [A('Shield Bash',1.04,0,0,{guard:.15}),D('Fortify','guard',.31,2),D('Shield Wall','guard',.40,2,{area:true})],
 [A('Twin Blades',.95,.38),D('Smoke Guard','guard',.25,0,{self:true}),A('Pinpoint',1.25,.22,0,{accuracy:13})],
 [A('Meteor Dive',1.1,0,2),D('Last Stand','guard',.19,2,{missing:.22}),A('Starfall',1.22,0,2,{missing:.40,guard:.20})]
];
const FLIP=[null,
 [A('Guard Rush Strike',1.06,0,0,{guard:.18}),D('Guard Rush','guard',.28,2),D('Aegis','guard',.42,2,{area:true})],
 [A('Expose Shot',1.05,0,2,{accuracy:6}),D('Lens Screen','inspire',.22,2,{guard:.12}),A('Flank Break',1.25,.24,2,{accuracy:8})],
 [A('Wardbreaker',1.15,0,0,{guard:.14}),D('Ward Circle','guard',.29,2,{area:true}),D('Renew Ward','guard',.37,2,{area:true,heal:.14})],
 [A('Full Force',1.02,0,0,{healthy:.25}),D('Stand Firm','guard',.30,0,{self:true}),A('Charge',1.16,.24,0,{healthy:.30})],
 [A('Shield Strike',1.04,0,0,{guard:.18}),D('Shield Wall','guard',.31,2,{self:true}),A('Riposte',1.30,.22,0,{guard:.26})],
 [A('Deep Wound',1.12,.18),D('Blood Guard','guard',.23,0,{self:true,heal:.09}),A('Drain Cut',1.22,.24,0,{extraDrain:.25})],
 [A('Pulse',1.02,0,2,{heal:.10}),D('Chain Aid','heal',.22,2,{area:true}),D('Mend Guard','heal',.30,2,{area:true,guard:.23})],
 [A('Spine Shot',1.12,0,0,{guard:.17}),D('Thorn Stance','guard',.36,0,{self:true}),A('Thorn Burst',1.22,.36,0,{guard:.18})],
 [A('Royal Strike',1.10,0,0,{inspire:.15}),D('Royal Shelter','guard',.34,2),D('Royal Banner','guard',.37,2,{area:true,inspire:.20})],
 [A('Last Cut',1.01,0,0,{missing:.35}),D('Wounded Guard','guard',.15,2,{missing:.32}),A('Last Fury Strike',1.15,.22,0,{missing:.50,inspire:.24})]
];
const SLOT=['attack','defense','ultimate'],LEVEL={attack:1,defense:2,ultimate:6,advanced:10};
function def(u,slot){return (u?.flipped229?FLIP:NORMAL)[u?.shape]?.[SLOT.indexOf(slot)]||null;}
function power(u,p,slot){const points=slot==='attack'?p?.attackSpec||0:slot==='defense'?p?.defenseSpec||0:0,master=slot==='attack'?'offense':slot;return (1+.15*((u.grade||1)-1))*(1+Math.min(6,points)*.08)*(p?.mastery===master?1.20:1);}
function describe(u,p,slot){const d=def(u,slot);if(!d)return null;const pot=power(u,p,slot),type=d.type,range=type==='enemy'?(d.range||K().range(u)):d.range,parts=[];
 if(type==='enemy'){parts.push(pct(d.scale*pot)+' native strike'+(d.extraStrike?' + '+pct(d.extraStrike*pot)+' follow-up':'')+(d.range?' · range '+d.range:''));if(d.accuracy)parts.push('+'+d.accuracy+' accuracy');if(d.extraDrain)parts.push('+'+pct(d.extraDrain)+' drain');if(d.healthy)parts.push('up to +'+pct(d.healthy)+' at full HP');if(d.missing)parts.push('up to +'+pct(d.missing)+' when wounded');}
 else parts.push((d.area?'Nearby allies ':d.self?'Self / ally ':'Target ')+(type==='heal'?'heal ':'gain '+type+' ')+pct(cap((d.rate+(d.missing||0)*(1-(Number.isFinite(u.hp)?u.hp:1)))*pot,0,type==='heal'?.55:.55))+(d.range?' · range '+d.range:' · self')+(d.area?' · radius 2':''));
 for(const k of ['heal','guard','inspire'])if(d[k])parts.push(k+' '+pct(cap(d[k]*pot,0,.55)));if(d.taunt)parts.push('taunt');
 return {slot,name:d.name,type,range,level:LEVEL[slot],cooldown:slot==='ultimate'?3:slot==='defense'&&d.area?2:1,description:parts.join(' · '),unlocked:(p?.level||1)>=LEVEL[slot]};
}
function eligibleEnemy(m,u,d){let targets=m.units.filter(v=>v.side!==u.side&&v.hp>0&&(d.range?distance(u.tile,v.tile)<=d.range&&K().sight(m,u.tile,v.tile):K().canBasicAim255(m,u,v.tile)));const taunted=targets.filter(v=>v.active233?.taunt||W()?.tauntSources(m,u).some(t=>t.id===v.id));return taunted.length?taunted:targets;}
function options(m,u,p,slot){const info=describe(u,p,slot);if(!info)return null;let targets=[];if(info.unlocked&&u.hp>0&&!u.spent){const d=def(u,slot);targets=(d.type==='enemy'?eligibleEnemy(m,u,d):m.units.filter(v=>v.hp>0&&v.side===u.side&&distance(v.tile,u.tile)<=d.range&&K().sight(m,u.tile,v.tile)&&(d.self||d.range===0||d.area||v.id!==u.id)&&(d.type!=='heal'||v.hp<1||d.area))).map(v=>v.id);}return {...info,targets,ready:targets.length>0};}
function row(v){return {id:v.id,side:v.side,before:v.hp,hp:v.hp,armor:v.armor||0,firstUsed:v.firstUsed,...(v.guardUsed!==undefined?{guardUsed:v.guardUsed}:{}),buff222:v.buff222||null,...(v.active233?{active233:clone(v.active233)}:{}),...(v.flipState229?{flipState229:clone(v.flipState229)}:{}),...(v.wingState275?{wingState275:clone(v.wingState275)}:{})};}
function preview(m,u,p,slot,targetId){const o=options(m,u,p,slot);if(!o?.targets.includes(targetId))return null;
  const d=def(u,slot),v=m.units.find(x=>x.id===targetId),pot=power(u,p,slot);let packet;
 if(d.type==='enemy'){packet=K().forecast(m,u,v,null,{...(d.range?{range:d.range}:{}),scale:(d.scale+(d.missing||0)*(1-u.hp)+(d.healthy||0)*u.hp)*pot,extraStrike:d.extraStrike*pot,extraDrain:d.extraDrain||0,accuracy:d.accuracy||0});if(!packet)return null;}else packet=K().defend(m,u);
 const get=x=>{let r=packet.result.flat().find(q=>q.id===x.id);if(!r){r=row(x);packet.result[0].push(r);}return r;},a=get(u);
 const buff=(r,k,rate)=>{if(!r.active233||r.hp<=0)return;const value=cap(rate*pot,0,.55);if(r.active233[k]>=value)return;r.active233[k]=value;(packet.events??=[]).push({kind:'kit-buff',effect:k,actor:u.id,target:r.id,before:r.hp,hp:r.hp,actorHP:a.hp,damage:0,rate:value});};
 const heal=(r,rate)=>{if(r.hp<=0)return;const before=r.hp,orig=m.units.find(v=>v.id===r.id),scale=F()?.healScale({...orig,flipState229:r.flipState229||orig.flipState229})??1;r.hp=cap(r.hp+cap(rate*pot,0,.55)*scale,0,1);if(r.hp>before)(packet.events??=[]).push({kind:'heal',actor:u.id,target:r.id,before,hp:r.hp,actorHP:a.hp,damage:0,heal:(r.hp-before)*K().stats(orig).hp});};
 if(a.hp>0){if(d.type==='enemy'){if(d.guard)buff(a,'guard',d.guard);if(d.inspire)for(const x of m.units.filter(x=>x.side===u.side&&x.id!==u.id&&x.hp>0&&distance(x.tile,u.tile)<=2&&K().sight(m,u.tile,x.tile)))buff(get(x),'inspire',d.inspire);if(d.heal){const x=m.units.filter(x=>x.side===u.side&&x.id!==u.id&&x.hp>0&&distance(x.tile,u.tile)<=2).sort((a,b)=>a.hp-b.hp||a.id-b.id)[0];if(x)heal(get(x),d.heal);}}
 else{const allies=d.area?m.units.filter(x=>x.side===u.side&&x.hp>0&&distance(x.tile,v.tile)<=2&&K().sight(m,v.tile,x.tile)):[v];for(const x of allies){const r=get(x),rate=d.rate+(d.missing||0)*(1-u.hp);if(d.type==='heal')heal(r,rate);else buff(r,d.type,rate);if(d.guard)buff(r,'guard',d.guard);if(d.inspire)buff(r,'inspire',d.inspire);if(d.heal)heal(r,d.heal);}}if(d.taunt&&a.active233)a.active233.taunt=true;}
 return {...packet,kitSlot:slot,kitName:d.name,activeLabel:d.name};
}
function apply(m,u,p,slot,targetId){const packet=preview(m,u,p,slot,targetId);if(!packet)return null;for(const r of packet.result.flat()){const x=m.units.find(v=>v.id===r.id);if(!x)continue;for(const key of ['hp','armor','firstUsed','guardUsed','buff222','active233','flipState229','wingState275'])if(r[key]!==undefined)x[key]=clone(r[key]);if(r.buff222)x.buffTurn222=m.turn;}W()?.spendAction(m,u,true);u.spent=true;u.moved=true;m.seq++;m.log=packet.kitName;return packet;}
window.FormationsStrongholdsSiegeKits288=Object.freeze({slots:Object.freeze([...SLOT]),describe,options,preview,apply});
})();
