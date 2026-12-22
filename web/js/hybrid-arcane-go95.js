/* GO 9.5: one active standard Arcane recipe, exclusive geometry, shared starting budget. */
// v0.13.8.62: targeted Greater Arcane reinforcement, not a generic color bonus.
const HF62_REINFORCED=new Set(['blazingricochet','emeraldfortress','amethystricochet','emeraldconstellation','emeraldshuriken','livingbastion','obsidianfortress93','amethystbastion','blazingshuriken','sunderingbarrage']);
const HF62_ANCHOR=.12,HF62_EFFECT=1.20;
const hf62RateBefore=p261Rate;
p261Rate=function(g){const r=hf62RateBefore(g);return g&&HF62_REINFORCED.has(g.key)?r*HF62_EFFECT:r;};
const hf95FindAll=p261Find;
function hf95Eligible(b){return hfFullEligible(b,b.length);}
function hf95Rank(g){return HF94_KEYS.has(g.key)?3:HF93_BY_KEY.has(g.key)?2:1;}
function hf95Select(b,groups){return [...groups].sort((a,z)=>b[z.ix[0]].lv-b[a.ix[0]].lv||hf95Rank(z)-hf95Rank(a)||a.key.localeCompare(z.key)||a.ix[0]-z.ix[0])[0];}
p261Find=function(b){const found=hf95FindAll(b);if(!hf95Eligible(b)||!found.length)return found;return [hf95Select(b,found)];};
const hf95Before=f77Combos;
f77Combos=function(b,...args){const c=hf95Before(b,...args),arc=c.groups.find(g=>g.arcane);if(!hf95Eligible(b)||!arc)return c;
 const remove=g=>hfGo2OrderedNames.includes(g.name)||['All different shapes','Freestyle','Full formation cohesion'].includes(g.name)||g.dual||g.grand||g.mythic;
 const removed=c.groups.filter(remove);
 const adjust=(g,sign)=>{for(const i of g.ix)for(const k of ['a','h','armor'])c.buffs[i][k]+=sign*(g.bonus[k]||0);};
 for(const g of removed)adjust(g,-1);
 c.groups=c.groups.filter(g=>!remove(g));
 c.names=c.names.filter(n=>!removed.some(g=>n===g.name||n===f95Label(g)+' ('+g.ix.map(k=>k+1).join('–')+')'));
 // Replace the older weak-recipe-only dividend, not stack with it.
 adjust(arc,-1);
 const slots=b.map((_,i)=>i),raw=slots.map(i=>f117Stats({...b[i],n:1},1)),avg=k=>raw.reduce((s,u)=>s+u[k],0)/raw.length,a=avg('a'),h=avg('h');
 const total=Math.max((a+h)*HF_GO2.patternRate,HF_GO2.patternFloor*slots.reduce((s,i)=>s+([0,1,1.55,2.4][b[i].lv]||1),0)/slots.length),round=x=>Math.round(x*1000)/1000;
 arc.bonus={a:round(total*.4+a*HF_GO2.cohesionRate),h:round(total*.4+h*HF_GO2.cohesionRate),armor:round(total*.2)};
 arc.hf95Cohesion=true;adjust(arc,1);
 // The selected anchor receives a fixed opening dividend based on its intrinsic stats.
 // No additional formation, no effect on companions, no stacking or inheritance to other recipes.
 if(HF62_REINFORCED.has(arc.key)){const i=arc.ix[0],v={a:round(raw[i].a*HF62_ANCHOR),h:round(raw[i].h*HF62_ANCHOR)};arc.hf62Anchor=v;c.buffs[i].a+=v.a;c.buffs[i].h+=v.h;}
 const others=slots.filter(i=>!arc.ix.includes(i));
 if(others.length){const extra={name:"Arcane cohesion",key:"arc-cohesion:"+b.map(u=>u.id).join(","),ix:others,bonus:{...arc.bonus},hf95ArcSupport:true};c.groups.push(extra);c.names.push(extra.name);adjust(extra,1);}
 // Avoid dangling legacy shape prompts in a completed Arcane army.
 for(const q of c.pending||[])q.names=q.names.filter(n=>!hfGo2OrderedNames.includes(n));
 c.pending=(c.pending||[]).filter(q=>q.names.length);
 return c;
};
const hf95AssignBefore=hfAssignFormation;
hfAssignFormation=function(team,limit,opening){hf95AssignBefore(team,limit,opening);const g=opening.groups.find(g=>g.hf95Cohesion);if(!g||!hf95Eligible(team))return;const arc={key:g.key,name:g.name,anchor:team[g.ix[0]],members:g.ix.map(i=>team[i])};for(const u of team){u.hfGo3Uniform=false;u.hfGo4Followers=null;u.hfLadderDonors=null;u.hf95Arc=arc.members.includes(u)?arc:null;}};
const hf95VisualBefore=hfVisualInfo;
hfVisualInfo=function(u){const g=u?.hf95Arc||(u?.expeditionParty?u.p261Arcs?.find(a=>a.members.includes(u)):null),t=u?.f148Team;if(!g)return hf95VisualBefore(u);if(!(u.h>0)||!t?.includes(u))return null;const live=g.members.filter(x=>x!==g.anchor&&x.h>0),active=g.anchor.h>0&&!g.anchor.p261Broken,commander=u===g.anchor;return {kind:'arcane',slot:t.indexOf(u),size:t.length,commander,commanderId:g.anchor.id,amp:0,share:0,donors:[],links:!commander&&active?[g.anchor.id]:[],arcaneName:g.name,arcaneKey:g.key,potency:active?live.length*50:0,active:active&&live.length>0};};
const hf95IdentityBefore=p287Identity;
p287Identity=function(g,b){return g.hf95ArcSupport?null:hf95IdentityBefore(g,b);};
const hf95ReasonBefore=f139Reason;
f139Reason=function(g,b,c){if(g.hf95ArcSupport)return "Opening Arcane cohesion also benefits recruits outside the recipe. They do not become companions or share its tactical ability.";if(g.hf95Cohesion)return `${g.detail} Arcane cohesion replaces geometric bonuses. All active recruits gain +${f104Num(g.bonus.a)} ATK, +${f104Num(g.bonus.h)} HP and +${f104Num(g.bonus.armor)} opening shield. Color roles remain independent.${g.hf62Anchor?` Reinforced Greater anchor: an additional +${f104Num(g.hf62Anchor.a)} ATK and +${f104Num(g.hf62Anchor.h)} HP at battle start.`:""}`;return hf95ReasonBefore(g,b,c);};
const hf95DetailBefore=p271Detail;
p271Detail=function(k,d){return hf95DetailBefore(k,d).replace(/ · Coordination: .*?starting stats persist\./i,'')+(P261_ARC.some(x=>x[0]===k&&!x[7])?' · Arcane cohesion: one active recipe in complete unflipped 3s/5s; all active recruits receive the shared starting-stat budget instead of geometric bonuses. Only the three recipe members form the Arcane relationship.':'')+(HF62_REINFORCED.has(k)?' · Reinforced Greater: anchor gains 12% of intrinsic ATK and HP at battle start; rate-scaled recipe effects ×1.20 (fixed caps unchanged).':'');};

// Retire the extra Grand/Dual/Mythic layers in Arena and Lab; historical save records stay untouched.
const hf95OldCandidates=f148Candidates;
f148Candidates=function(b){return P238_SPEED||b.some(u=>u.speedMode)?hf95OldCandidates(b):[];};
const hf95Retired=e=>['grand','mythic','dual'].includes(String(e.family).toLowerCase());
const hf95OldCatalog=p287Catalog;
p287Catalog=function(){return new Map([...hf95OldCatalog()].filter(([,e])=>!hf95Retired(e)));};
const hf95OldAtlas=f171Catalog;
f171Catalog=function(){return hf95OldAtlas().filter(e=>!hf95Retired(e));};
for(let i=F171_FAMILIES.length-1;i>=0;i--)if(['grand','mythic','dual'].includes(F171_FAMILIES[i][0]))F171_FAMILIES.splice(i,1);
f154EndgameGuide=()=>'<details><summary>Advanced formation strategy</summary><p>Develop native shape abilities through geometric formations or discover a special Arcane recipe. Colors retain their native attack styles and support abilities. Grand, Dual and Mythic combat bonuses are retired in Arena.</p></details>';
