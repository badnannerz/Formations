/* Tactical-only normal heritage wing triggers. New encounter opt-in; flipped
 * wings and parked legacy maps keep their previous passive behavior. */
(()=>{'use strict';
const K=()=>window.FormationsBountyClasses222,C=()=>window.FormationsBountyFlips229;
const int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b,obj=o=>!!o&&typeof o==='object'&&!Array.isArray(o),clone=x=>JSON.parse(JSON.stringify(x)),live=m=>m.units.filter(u=>u.hp>0),find=(m,id)=>m.units.find(u=>u.id===id),own=(o,k)=>Object.hasOwn(o,k),dist=(a,b)=>K().distance(a,b),sight=(m,a,b)=>K().sight(m,a,b),near=(m,a,b,n=2)=>dist(a.tile,b.tile)<=n&&sight(m,a.tile,b.tile);
const enabled=m=>!!m?.class222&&m.wingRules275===true;
function has(m,u,shape){return enabled(m)&&!!u&&!u.flipped229&&u.hp>0&&int(shape,1,10)&&K().equippedWings(u).includes(shape);}
const phaseStamp=m=>2*(Math.max(1,m.turn||1))+(m.wingPhase275===1?1:0);
const ownerStamp=(m,u)=>2*(Math.max(1,m.turn||1))+(u.side===1?1:0)-(u.side===1&&m.wingPhase275!==1?2:0);
function state(u){return u?.wingState275?clone(u.wingState275):undefined;}
const get=u=>u.wingState275||(u.wingState275={});
function valid(u){const s=u?.wingState275;if(s===undefined)return true;if(!obj(s)||!Object.keys(s).every(k=>['used','actions','guard','inspire','taunts','pending'].includes(k)))return false;
 const stamp=x=>int(x,1,51),stampMap=(x,keys,max)=>obj(x)&&Object.keys(x).length<=max&&Object.entries(x).every(([k,v])=>keys(k)&&stamp(v)),mark=x=>obj(x)&&Object.keys(x).length===2&&int(x.source,1,19)&&stamp(x.until);
 return (s.used===undefined||stampMap(s.used,k=>/^[1-9]$|^10$/.test(k),10))&&(s.actions===undefined||obj(s.actions)&&Object.keys(s.actions).length===2&&stamp(s.actions.stamp)&&int(s.actions.count,0,2))&&(s.guard===undefined||mark(s.guard))&&(s.inspire===undefined||mark(s.inspire))&&(s.taunts===undefined||stampMap(s.taunts,k=>/^[1-9]$|^1[0-9]$/.test(k),6))&&(s.pending===undefined||stampMap(s.pending,k=>k==='heal'||k==='teleport',2));
}
function validMap(m){if(!m||!Array.isArray(m.units))return false;if(!enabled(m))return m.wingRules275===undefined&&m.wingPhase275===undefined&&m.units.every(u=>u.wingState275===undefined);return (m.wingPhase275===undefined||m.wingPhase275===0||m.wingPhase275===1)&&m.units.every(valid);}
function ready(m,u,shape){return has(m,u,shape)&&u.wingState275?.used?.[shape]!==ownerStamp(m,u);}
function consume(m,u,shape){if(!ready(m,u,shape))return false;const s=get(u);s.used??={};s.used[shape]=ownerStamp(m,u);return true;}
function actionBudget(m,u){return has(m,u,1)?2:1;}
function actionsLeft(m,u){if(!u||u.hp<=0||u.spent)return 0;const s=u.wingState275?.actions,n=s?.stamp===ownerStamp(m,u)?s.count:0;return Math.max(0,actionBudget(m,u)-n);}
function spendAction(m,u,all=false){if(!u||u.hp<=0){if(u)u.spent=true;return 0;}if(!enabled(m)||!has(m,u,1)){u.spent=true;return 0;}const s=get(u),stamp=ownerStamp(m,u),n=s.actions?.stamp===stamp?s.actions.count:0;s.actions={stamp,count:all?2:Math.min(2,n+1)};u.spent=s.actions.count>=2;return 2-s.actions.count;}
const activeMark=(m,x)=>x&&phaseStamp(m)<x.until;
function expire(m){if(!enabled(m))return;for(const u of m.units){const s=u.wingState275;if(!s)continue;for(const k of ['guard','inspire'])if(s[k]&&!activeMark(m,s[k]))delete s[k];for(const [id,until] of Object.entries(s.taunts||{}))if(phaseStamp(m)>=until||!find(m,Number(id))?.hp)delete s.taunts[id];for(const [k,stamp] of Object.entries(s.pending||{}))if(stamp!==ownerStamp(m,u)||u.hp<=0)delete s.pending[k];if(s.taunts&&!Object.keys(s.taunts).length)delete s.taunts;if(s.pending&&!Object.keys(s.pending).length)delete s.pending;}}
function guard(m,u){return enabled(m)&&activeMark(m,u?.wingState275?.guard)?.20:0;}
function inspire(m,u){return enabled(m)&&activeMark(m,u?.wingState275?.inspire)?.20:0;}
function tauntSources(m,u){if(!enabled(m)||!u||u.hp<=0)return [];return Object.entries(u.wingState275?.taunts||{}).filter(([,until])=>phaseStamp(m)<until).map(([id])=>find(m,+id)).filter(v=>v&&v.side!==u.side&&v.hp>0).sort((a,b)=>a.id-b.id);}
function squareGuard(m,target,attacker){return tauntSources(m,attacker).some(v=>v.id===target.id)?.25:0;}
function grant(m,u,k,source){const s=get(u),until=ownerStamp(m,source)+2;if(!s[k]||s[k].until<=until)s[k]={source:source.id,until};}
function afterAttack(m,u){if(!enabled(m)||!u||u.hp<=0)return [];const changed=new Set();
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
window.FormationsBountyWings275=Object.freeze({enabled,has,state,valid,validMap,phaseStamp,ownerStamp,ready,consume,actionBudget,actionsLeft,spendAction,expire,afterAttack,pending,skip,guard,inspire,tauntSources,squareGuard,healTargets,heal,teleportTiles,teleport,chainTargets,followupOwners,interceptor,flies});
})();
