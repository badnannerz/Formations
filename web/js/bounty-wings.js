/* Tactical-only heritage wing triggers. New encounter opt-in keeps parked
 * legacy maps unchanged; .276 adds distinct flipped wing identities. */
(()=>{'use strict';
const K=()=>window.FormationsBountyClasses222,C=()=>window.FormationsBountyFlips229;
const int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b,obj=o=>!!o&&typeof o==='object'&&!Array.isArray(o),clone=x=>JSON.parse(JSON.stringify(x)),live=m=>m.units.filter(u=>u.hp>0),find=(m,id)=>m.units.find(u=>u.id===id),own=(o,k)=>Object.hasOwn(o,k),dist=(a,b)=>K().distance(a,b),sight=(m,a,b)=>K().sight(m,a,b),near=(m,a,b,n=2)=>dist(a.tile,b.tile)<=n&&sight(m,a.tile,b.tile);
const enabled=m=>!!m?.class222&&m.wingRules275===true,enabledFlip=m=>enabled(m)&&m.wingRules276===true;
function has(m,u,shape){return enabled(m)&&!!u&&!u.flipped229&&u.hp>0&&int(shape,1,10)&&K().equippedWings(u).includes(shape);}
function hasFlip(m,u,shape){return enabledFlip(m)&&!!u&&!!u.flipped229&&u.hp>0&&int(shape,1,10)&&K().equippedWings(u).includes(shape);}
const phaseStamp=m=>2*(Math.max(1,m.turn||1))+(m.wingPhase275===1?1:0);
const ownerStamp=(m,u)=>2*(Math.max(1,m.turn||1))+(u.side===1?1:0)-(u.side===1&&m.wingPhase275!==1?2:0);
function state(u){return u?.wingState275?clone(u.wingState275):undefined;}
const get=u=>u.wingState275||(u.wingState275={});
function valid(u){const s=u?.wingState275;if(s===undefined)return true;if(!obj(s)||!Object.keys(s).every(k=>['used','actions','guard','inspire','taunts','pending','ringBrace','exposed','ward','fury','diamondAction'].includes(k)))return false;
 const stamp=x=>int(x,1,51),valueMark=(x,max)=>obj(x)&&Object.keys(x).length===3&&int(x.source,1,19)&&stamp(x.until)&&Number.isFinite(x.value)&&x.value>0&&x.value<=max,stampMap=(x,keys,max)=>obj(x)&&Object.keys(x).length<=max&&Object.entries(x).every(([k,v])=>keys(k)&&stamp(v)),mark=x=>obj(x)&&Object.keys(x).length===2&&int(x.source,1,19)&&stamp(x.until);
 return (s.used===undefined||stampMap(s.used,k=>/^[1-9]$|^10$/.test(k),10))&&(s.actions===undefined||obj(s.actions)&&Object.keys(s.actions).length===2&&stamp(s.actions.stamp)&&int(s.actions.count,0,2))&&(s.guard===undefined||mark(s.guard))&&(s.inspire===undefined||mark(s.inspire))&&(s.taunts===undefined||stampMap(s.taunts,k=>/^[1-9]$|^1[0-9]$/.test(k),6))&&(s.pending===undefined||stampMap(s.pending,k=>k==='heal'||k==='teleport',2))&&(s.ringBrace===undefined||mark(s.ringBrace))&&(s.exposed===undefined||mark(s.exposed))&&(s.ward===undefined||valueMark(s.ward,100))&&(s.fury===undefined||valueMark(s.fury,.35))&&(s.diamondAction===undefined||stamp(s.diamondAction));
}
function validMap(m){if(!m||!Array.isArray(m.units))return false;if(!enabled(m))return m.wingRules275===undefined&&m.wingRules276===undefined&&m.wingPhase275===undefined&&m.units.every(u=>u.wingState275===undefined);return (m.wingRules276===undefined||m.wingRules276===true)&&(m.wingPhase275===undefined||m.wingPhase275===0||m.wingPhase275===1)&&m.units.every(u=>valid(u)&&(enabledFlip(m)||!['ringBrace','exposed','ward','fury','diamondAction'].some(k=>u.wingState275?.[k]!==undefined)));}
function ready(m,u,shape){return has(m,u,shape)&&u.wingState275?.used?.[shape]!==ownerStamp(m,u);}
function consume(m,u,shape){if(!ready(m,u,shape))return false;const s=get(u);s.used??={};s.used[shape]=ownerStamp(m,u);return true;}
function readyFlip(m,u,shape){return hasFlip(m,u,shape)&&u.wingState275?.used?.[shape]!==ownerStamp(m,u);}
function consumeFlip(m,u,shape){if(!readyFlip(m,u,shape))return false;const s=get(u);s.used??={};s.used[shape]=ownerStamp(m,u);return true;}
function actionBudget(m,u){return has(m,u,1)||hasFlip(m,u,4)&&u.wingState275?.diamondAction===ownerStamp(m,u)?2:1;}
function grantDiamondAction(m,u){if(!consumeFlip(m,u,4))return false;const s=get(u),stamp=ownerStamp(m,u);s.diamondAction=stamp;if(u.spent){s.actions={stamp,count:1};u.spent=false;}return true;}
function actionsLeft(m,u){if(!u||u.hp<=0||u.spent)return 0;const s=u.wingState275?.actions,n=s?.stamp===ownerStamp(m,u)?s.count:0;return Math.max(0,actionBudget(m,u)-n);}
function spendAction(m,u,all=false){if(!u||u.hp<=0){if(u)u.spent=true;return 0;}if(!enabled(m)||actionBudget(m,u)!==2){u.spent=true;return 0;}const s=get(u),stamp=ownerStamp(m,u),n=s.actions?.stamp===stamp?s.actions.count:0;s.actions={stamp,count:all?2:Math.min(2,n+1)};u.spent=s.actions.count>=2;return 2-s.actions.count;}
const activeMark=(m,x)=>x&&phaseStamp(m)<x.until;
function expire(m){if(!enabled(m))return;for(const u of m.units){const s=u.wingState275;if(!s)continue;for(const k of ['guard','inspire','ringBrace','exposed','ward','fury'])if(s[k]&&!activeMark(m,s[k]))delete s[k];for(const [id,until] of Object.entries(s.taunts||{}))if(phaseStamp(m)>=until||!find(m,Number(id))?.hp)delete s.taunts[id];for(const [k,stamp] of Object.entries(s.pending||{}))if(stamp!==ownerStamp(m,u)||u.hp<=0)delete s.pending[k];if(s.diamondAction!==undefined&&s.diamondAction!==ownerStamp(m,u))delete s.diamondAction;if(s.taunts&&!Object.keys(s.taunts).length)delete s.taunts;if(s.pending&&!Object.keys(s.pending).length)delete s.pending;}}
function guard(m,u){return enabled(m)&&activeMark(m,u?.wingState275?.guard)?.20:0;}
function inspire(m,u){return Math.max(enabled(m)&&activeMark(m,u?.wingState275?.inspire)?.20:0,enabledFlip(m)&&activeMark(m,u?.wingState275?.fury)?u.wingState275.fury.value:0);}
function tauntSources(m,u){if(!enabled(m)||!u||u.hp<=0)return [];return Object.entries(u.wingState275?.taunts||{}).filter(([,until])=>phaseStamp(m)<until).map(([id])=>find(m,+id)).filter(v=>v&&v.side!==u.side&&v.hp>0).sort((a,b)=>a.id-b.id);}
function squareGuard(m,target,attacker){return tauntSources(m,attacker).some(v=>v.id===target.id)?.25:0;}
function grant(m,u,k,source){const s=get(u),until=ownerStamp(m,source)+2;if(!s[k]||s[k].until<=until)s[k]={source:source.id,until};}
function grantValue(m,u,k,source,value){if(!Number.isFinite(value)||value<=0)return false;const s=get(u),until=ownerStamp(m,source)+2,old=s[k];if(!old||!activeMark(m,old)||old.value<=value){s[k]={source:source.id,until,value};return true;}return false;}
function braceAfterAttack(m,u){if(!consumeFlip(m,u,1))return false;grant(m,u,'ringBrace',u);return true;}
function afterFlipAttack(m,u){const changed=new Set();
 if(braceAfterAttack(m,u))changed.add(u.id);
 if(readyFlip(m,u,2)){consumeFlip(m,u,2);changed.add(u.id);for(const v of live(m))if(v.side!==u.side&&near(m,u,v)){grant(m,v,'exposed',u);changed.add(v.id);}}
 if(readyFlip(m,u,3)){consumeFlip(m,u,3);changed.add(u.id);for(const v of live(m))if(v.side===u.side&&v.id!==u.id&&near(m,u,v)&&grantValue(m,v,'ward',u,.20*K().stats(v).hp))changed.add(v.id);}
 if(readyFlip(m,u,10)){consumeFlip(m,u,10);changed.add(u.id);for(const v of live(m))if(v.side===u.side&&v.id!==u.id&&v.hp<1&&near(m,u,v)&&grantValue(m,v,'fury',u,Math.min(.35,.35*(1-v.hp))))changed.add(v.id);}
 return [...changed];
}
function afterAttack(m,u){if(!enabled(m)||!u||u.hp<=0)return [];if(u.flipped229)return enabledFlip(m)?afterFlipAttack(m,u):[];const changed=new Set();
 for(const [shape,k] of [[2,'guard'],[3,'inspire']])if(ready(m,u,shape)){consume(m,u,shape);changed.add(u.id);for(const v of live(m))if(v.side===u.side&&v.id!==u.id&&near(m,u,v)){grant(m,v,k,u);changed.add(v.id);}}
 if(ready(m,u,4)){consume(m,u,4);changed.add(u.id);for(const v of live(m))if(v.side!==u.side&&near(m,u,v)){const s=get(v);s.taunts??={};s.taunts[u.id]=ownerStamp(m,u)+2;changed.add(v.id);}}
 for(const [shape,k] of [[6,'heal'],[9,'teleport']])if(ready(m,u,shape)){const s=get(u);s.pending??={};s.pending[k]=ownerStamp(m,u);if((shape===6?healTargets(m,u):teleportTiles(m,u)).length)changed.add(u.id);else{delete s.pending[k];if(!Object.keys(s.pending).length)delete s.pending;}}
 return [...changed];
}
function pending(m,u,shape){const k=shape===6?'heal':shape===9?'teleport':null;return !!k&&ready(m,u,shape)&&u.wingState275?.pending?.[k]===ownerStamp(m,u);}
function skip(m,u,shape){if(!pending(m,u,shape)||!consume(m,u,shape))return false;delete get(u).pending[shape===6?'heal':'teleport'];return true;}
function healTargets(m,u){return pending(m,u,6)?live(m).filter(v=>v.id!==u.id&&v.side===u.side&&v.hp<1&&near(m,u,v)).sort((a,b)=>a.hp-b.hp||a.id-b.id):[];}
function heal(m,u,targetId){const v=healTargets(m,u).find(v=>v.id===targetId);if(!v||!consume(m,u,6))return null;delete get(u).pending.heal;const before=v.hp,max=K().stats(v).hp,amount=Math.min(1-v.hp,.20)*(C()?.healScale(v)??1);v.hp=Math.min(1,v.hp+amount);return {kind:'heal',effect:'wingHex',actor:u.id,target:v.id,before,hp:v.hp,actorHP:u.hp,damage:0,heal:amount*max,missed:false,critical:false,blocked:false,hitChance:100,counter:false,weaponEdge:1};}
function teleportTiles(m,u){if(!pending(m,u,9))return [];const occupied=new Set(live(m).map(v=>v.tile));return Array.from({length:49},(_,i)=>i).filter(i=>dist(u.tile,i)<=3&&!m.walls?.includes(i)&&!occupied.has(i));}
function teleport(m,u,tile){if(!teleportTiles(m,u).includes(tile)||!consume(m,u,9))return null;delete get(u).pending.teleport;const from=u.tile;u.tile=tile;return {kind:'teleport',id:u.id,from,to:tile,tile};}
function chainTargets(m,u,target){if(!ready(m,u,7)||!target)return [];return live(m).filter(v=>v.side===target.side&&v.id!==target.id&&near(m,target,v)).sort((a,b)=>dist(target.tile,a.tile)-dist(target.tile,b.tile)||a.id-b.id).slice(0,2);}
function followupOwners(m,ally,target){if(!enabled(m)||!ally||!target||target.hp<=0)return [];return live(m).filter(v=>v.side===ally.side&&v.id!==ally.id&&ready(m,v,5)&&near(m,v,ally)&&K().canBasicAim255(m,v,target.tile)).sort((a,b)=>a.id-b.id);}
function interceptor(m,target){if(!enabled(m)||!target||target.hp<=0)return null;return live(m).filter(v=>v.side===target.side&&v.id!==target.id&&ready(m,v,8)&&near(m,v,target)).sort((a,b)=>dist(a.tile,target.tile)-dist(b.tile,target.tile)||a.id-b.id)[0]||null;}
function flies(m,u){return has(m,u,10);}
// Flipped delivery helpers: caller must invoke only on native landed damage,
// direct hit/volley or non-recursive effects as documented. State is cloned in
// combat forecasts and committed through native result rows.
function ringGuard(m,u){return enabledFlip(m)&&activeMark(m,u?.wingState275?.ringBrace)?.35:0;}
function expose(m,u){return enabledFlip(m)&&activeMark(m,u?.wingState275?.exposed)?.20:0;}
function diamondPower(m,u){return hasFlip(m,u,4)&&u.hp>.5?.20:0;}
function shieldGuard(m,u,landed){return hasFlip(m,u,5)&&landed>0?.70:0;}
function ward(m,u){const w=u?.wingState275?.ward;return enabledFlip(m)&&activeMark(m,w)?w.value:0;}
function absorbWard(m,u,damage){const w=u?.wingState275?.ward;if(!enabledFlip(m)||!activeMark(m,w)||!(damage>0))return {remaining:damage,absorbed:0};const absorbed=Math.min(w.value,damage);delete get(u).ward;return {remaining:damage-absorbed,absorbed};}
function addWingBleed(m,a,b,damage){if(!hasFlip(m,a,6)||b?.hp<=0||!(damage>0))return 0;const st=b.flipState229||(b.flipState229={ringUsed:false,wardUsed:false,bleed:[]}),list=C()?.bleedStacks(b)||[],cap=.20*K().stats(b).hp,add=Math.min(Math.max(0,cap-list.reduce((n,w)=>n+w.remaining,0)),damage*.15);if(add<=0)return 0;
 if(list.length<6)list.push({remaining:add,ticks:2,antiHeal:.03});else{const w=list[list.length-1];w.remaining+=add;w.ticks=2;w.antiHeal=Math.max(Number.isFinite(w.antiHeal)?w.antiHeal:.03,.03);}st.bleed=list;return add;
}
function mend(m,u,damage){if(!readyFlip(m,u,7)||!(damage>0))return [];const targets=live(m).filter(v=>v.side===u.side&&v.id!==u.id&&v.hp<1&&near(m,u,v)).sort((a,b)=>a.hp-b.hp||a.id-b.id).slice(0,2);if(!targets.length||!consumeFlip(m,u,7))return [];return targets.map(v=>{const max=K().stats(v).hp,before=v.hp,heal=Math.min((1-before)*max,damage*.25/targets.length)*(C()?.healScale(v)??1);v.hp=Math.min(1,before+heal/max);return {kind:'chainHeal',effect:'wingHeptagon',actor:u.id,target:v.id,before,hp:v.hp,actorHP:u.hp,damage:0,heal,missed:false,critical:false,blocked:false,hitChance:100,counter:false,weaponEdge:1};}).filter(e=>e.heal>0);}
function reflect(m,u,attacker,damage){if(!attacker||attacker.hp<=0||!readyFlip(m,u,8)||!(damage>0)||!consumeFlip(m,u,8))return null;const max=K().stats(attacker).hp,before=attacker.hp,pay=Math.min(before*max,damage*.25);attacker.hp=Math.max(0,before-pay/max);return {kind:'thorns',effect:'wingFourpoint',actor:u.id,target:attacker.id,before,hp:attacker.hp,actorHP:u.hp,damage:pay,missed:false,critical:false,blocked:false,hitChance:100,counter:false,weaponEdge:1};}
function crownOwner(m,target){if(!enabledFlip(m)||!target||target.hp<=0)return null;return live(m).filter(u=>u.side===target.side&&u.id!==target.id&&readyFlip(m,u,9)&&near(m,u,target)&&live(m).filter(v=>v.side===u.side&&v.id!==u.id&&near(m,u,v)).sort((a,b)=>a.hp-b.hp||a.hp*K().stats(a).hp-b.hp*K().stats(b).hp||a.id-b.id)[0]?.id===target.id).sort((a,b)=>dist(a.tile,target.tile)-dist(b.tile,target.tile)||a.id-b.id)[0]||null;}
window.FormationsBountyWings275=Object.freeze({enabled,enabledFlip,has,hasFlip,state,valid,validMap,phaseStamp,ownerStamp,ready,consume,readyFlip,consumeFlip,grantDiamondAction,actionBudget,actionsLeft,spendAction,expire,afterAttack,braceAfterAttack,pending,skip,guard,inspire,tauntSources,squareGuard,healTargets,heal,teleportTiles,teleport,chainTargets,followupOwners,interceptor,flies,ringGuard,expose,diamondPower,shieldGuard,ward,absorbWard,addWingBleed,mend,reflect,crownOwner});
})();
