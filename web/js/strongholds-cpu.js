/* Deterministic Strongholds practice opponent. Reads only the public
 * canonical match state; it never reads a player's staged secret orders. */
(()=>{
'use strict';
const Core=()=>window.FormationsStrongholdsCore282,K=()=>window.FormationsBountyClasses222;
const copy=x=>JSON.parse(JSON.stringify(x));
const hash=(seed,n)=>{let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return (x^(x>>>15))>>>0;};
const strHash=s=>{let a=2166136261;for(let i=0;i<s.length;i++)a=Math.imul(a^s.charCodeAt(i),16777619);return a>>>0;};
const jitter=(s,side,action,scale=.24)=>scale*hash(s.seed,Math.imul(side+1,1999)+Math.imul(s.turns?.[0]||0,239)+strHash(JSON.stringify(action)))/4294967296;
const card=(s,id)=>s.pool.find(c=>c.id===id),build=(s,id)=>s.builds[id],own=(s,side)=>Core().team(s,side),enemy=(s,side)=>Core().team(s,1-side);
const role=c=>c.flipped229?([3,5,8].includes(c.shape)?'guard':[7,9,10].includes(c.shape)?'support':'strike'):([2,6,8].includes(c.shape)?'support':c.shape===4?'guard':'strike');
const profile=c=>K().profile(c),stat=c=>K().stats({...c,hp:1,grade:c.grade||1});
function formationValue(cards){if(cards.length!==3)return 0;const f=K().loadoutFormation(cards.map((c,i)=>({...c,id:i+1,hp:1})));return f.kind==='Linked line'?0:f.kind==='Same shape'?1.35:1.9;}
function classQuality(c){const p=profile(c),r=role(c);return p.hp*.12+p.attack*.39+p.defense*.50+p.move*.62+p.crit*.025+(p.accuracy-p.evasion*.1)*.016+(r==='support'?.18:0);}
function draftScore(s,side,a){const c=card(s,a.id),team=own(s,side),opponent=enemy(s,side),r=role(c),p=profile(c),same=team.filter(x=>role(x)===r).length,others=team.map(role);
 let value=classQuality(c)-same*.62+(others.includes(r)?0:team.length*.48)+(r==='guard'&&!others.includes('guard')?.36:0);
 if(!team.some(x=>profile(x).move>=3)&&p.move>=3)value+=.75;
 if(team.length===2)value+=formationValue([...team,c]);
 else if(team.length===1){const pool=s.pool.filter(v=>v.id!==a.id&&!s.picks.flat().includes(v.id));value+=Math.max(0,...pool.map(v=>formationValue([...team,c,v])))*.42;}
 // Some long-range access is useful against a public tank-heavy draft.
 if(opponent.filter(x=>role(x)==='guard').length&&r==='strike')value+=.16;
 return value+jitter(s,side,a,.50);
}
const wingNormal=[0,2.3,1.2,1.4,1.5,1.9,1.2,1.6,1.9,1.25,1.8],wingFlip=[0,1.65,1.1,1.35,2.1,1.65,1.4,1.15,1.35,1.4,1.2];
function wingValue(c,wing){return (c.flipped229?wingFlip:wingNormal)[wing]||0;}
function advancedValue(c){const d=K().advancedDescription({...c,grade:2,mastery240:['learn']});if(!d)return .7;let n=d.targetType==='enemy'?1.65:d.targetType==='ally'?1.4:1.25;if(role(c)==='support'&&d.targetType!=='enemy')n+=.25;return n;}
function specScore(s,side,a){const c=card(s,a.id),team=own(s,side),count=team.filter(v=>v.specialization===a.choice).length;
 return (a.choice==='wing'?wingValue(c,a.wing):advancedValue(c))-.18*count+jitter(s,side,a,.40);
}
function weaponCard(s,id){return s.weapons.find(w=>w.id===id);}
function weaponValue(s,side,c,w){if(!w)return 0;const u={...c,...w},foes=enemy(s,side).filter(v=>v.weapon255),edges=foes.map(v=>K().weaponEdge(w.color,v.color,true)-1),edge=edges.length?edges.reduce((a,b)=>a+b,0)/edges.length:0;
 const reach=K().range(u),kind=w.weapon255,r=role(c),base=kind==='hammer'?1.12:kind==='blade'?1.12:kind==='daggers'?1.05:kind==='focus'?1.08:kind==='lance'?1.07:.95;
 let score=base+(reach-1)*.32+(K().lanceReach255(u)>1?.22:0)+(kind==='daggers'?.18:0)+edge*3.4;
 if(kind==='staff'&&w.color==='White')score+=r==='support'?.70:.24;
 if(r==='support'&&reach>1)score+=.20;if(r==='guard'&&kind==='hammer')score+=.22;
 // Hue coverage among equipped allies improves answers to an opponent's
 // public weapon choices; the CPU cannot inspect a future draft pick.
 const team=own(s,side).filter(v=>v.cardId!==c.id&&v.weapon255);
 if(team.some(v=>v.color===w.color))score-=.13;
 return score;
}
function equipScore(s,side,a){const c=card(s,a.id),w=weaponCard(s,a.weaponId);if(!w)return 0+jitter(s,side,a);return weaponValue(s,side,c,w)+jitter(s,side,a,.30);}
function upgradeScore(s,side,a){if(a.type==='skip')return .1+jitter(s,side,a,.04);const c=card(s,a.id),b=build(s,a.id),u=own(s,side).find(v=>v.cardId===a.id),live=u?.hp!==0;
 const urgency=live?.12:0;
 if(a.choice==='fusion')return 3.0+urgency+classQuality(c)*.055+jitter(s,side,a,.30);
 if(a.choice==='advanced')return 3.3+urgency+advancedValue(c)*.12+jitter(s,side,a,.25);
 if(a.choice==='wing')return 2.65+wingValue(c,a.wing)*.31+urgency+jitter(s,side,a,.25);
 if(a.choice==='weapon'){const w=weaponCard(s,a.weaponId),old={weapon255:u?.weapon255,color:u?.color,weapon257:u?.weapon257};const improvement=weaponValue(s,side,c,w)-weaponValue(s,side,c,old);return improvement>0.12?1.3*improvement+jitter(s,side,a,.08):-.5;}
 return -1;
}
function choose(s,side=1){if(!s||s.current!==side||![0,1].includes(side)||!['draft','specialize','weapons','planning'].includes(s.phase))return null;const options=Core().choices(s).map(v=>v.action),score=s.phase==='draft'?draftScore:s.phase==='specialize'?specScore:s.phase==='weapons'?equipScore:upgradeScore;let best=null,high=-Infinity;
 for(const a of options){const n=score(s,side,a),key=JSON.stringify(a),bestKey=best?JSON.stringify(best):'';if(n>high||n===high&&key<bestKey){high=n;best=a;}}
 return best?copy(best):null;
}
function orders(s,side=1){if(!s||s.phase!=='orders'||![0,1].includes(side)||s.picks?.[side]?.length!==3)return null;const team=own(s,side),round=s.turns[0],difference=s.scores[side]-s.scores[1-side],results={},ranks=team.map(c=>{const p=profile(c),u=s.map?.units.find(v=>v.id===c.nativeId),hp=u?.hp??1,r=role(c),range=K().range(c),cap=p.move*.8+p.hp*.08+p.defense*.25+hp*.9+(r==='guard'?.8:0)+jitter(s,side,{id:c.cardId,order:'capture'},.40),hunt=p.attack*.45+p.move*.6+range*.45+p.crit*.03+(r==='strike'?.6:0)+hp*.4+jitter(s,side,{id:c.cardId,order:'hunt'},.40),support=(r==='support'?2.4:0)+(c.weapon255==='staff'&&c.color==='White'?2:0)+(range>=2?.40:0);return {c,r,cap,hunt,support,hp};});
 const capturer=ranks.slice().sort((a,b)=>b.cap-a.cap||a.c.cardId-b.c.cardId)[0];results[capturer.c.cardId]='capture';
 const remaining=ranks.filter(x=>x!==capturer),hunter=remaining.slice().sort((a,b)=>b.hunt-a.hunt||a.c.cardId-b.c.cardId)[0];results[hunter.c.cardId]='hunt';const last=remaining.find(x=>x!==hunter);
 if(last){const injured=team.some(c=>(s.map?.units.find(v=>v.id===c.nativeId)?.hp??1)<.7),roll=hash(s.seed,Math.imul(round+1,113)+Math.imul(side+1,451))%100;results[last.c.cardId]=difference< -1?'hunt':last.support>=2.4&&(injured||round===0||roll<65)?'support':difference>0||last.r==='guard'?'guard':roll<45?'capture':'hunt';}
 return results;
}
window.FormationsStrongholdsCPU283=Object.freeze({choose,orders});
})();
