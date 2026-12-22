/* EXP GO 1: isolated, deterministic route prototype. Uses the native numbered-regiment adapter. */
(()=>{'use strict';
const C=window.FormationsKingdomsCombat, clone=x=>JSON.parse(JSON.stringify(x));
const unit=(shape,color,count)=>({shape,color,count});
const pad=a=>[...a,...Array(10-a.length).fill(null)];
const START=pad([unit(1,'Red',8),unit(2,'Yellow',4),unit(3,'Blue',2)]);
const nodes={
 start:{x:150,y:325,label:'Trailhead',kind:'start',links:['camp','scouts']},
 camp:{x:62,y:251,label:'Wandering recruits',kind:'recruit',cost:1,reward:unit(2,'Red',4),links:['cache','crossing']},
 scouts:{x:237,y:251,label:'Wild scouts',kind:'battle',cost:1,enemy:pad([unit(1,'Green',4)]),reward:unit(1,'Green',5),links:['crossing','clearing']},
 cache:{x:35,y:170,label:'Relic cache',kind:'recruit',cost:2,item:'resonance',reward:unit(3,'Yellow',3),links:['ridge']},
 crossing:{x:150,y:170,label:'Roadside recruits',kind:'recruit',cost:1,reward:unit(3,'Blue',2),links:['ridge','grove']},
 clearing:{x:265,y:170,label:'Wild patrol',kind:'battle',cost:2,enemy:pad([unit(2,'Purple',2),unit(1,'Blue',3)]),reward:unit(3,'Purple',2),links:['grove']},
 ridge:{x:82,y:93,label:'Ridge recruits',kind:'recruit',cost:1,reward:unit(2,'Yellow',5),links:['boss']},
 grove:{x:220,y:93,label:'Grove recruits',kind:'recruit',cost:1,reward:unit(3,'Red',3),links:['boss']},
 boss:{x:150,y:25,label:'Hollow Guardian',kind:'boss',cost:1,enemy:pad([unit(3,'Brown',3),unit(2,'Red',5),null,null,null,unit(2,'Blue',4)]),links:[]}
};
const deadline=6;
function fresh(seed=1){return {schema:1,seed:seed>>>0,pos:'start',steps:0,army:clone(START),status:'active',items:[],log:['A fixed party sets out. No castle, no passive income.'],pending:null};}
function valid(s){return !!s&&s.schema===1&&Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=0xffffffff&&Object.hasOwn(nodes,s.pos)&&Number.isInteger(s.steps)&&s.steps>=0&&s.steps<=deadline&&['active','won','lost'].includes(s.status)&&Array.isArray(s.army)&&s.army.length===10&&s.army.every(u=>u===null||u&&Number.isInteger(u.shape)&&u.shape>=1&&u.shape<=10&&['Red','Yellow','Blue','Orange','Green','Purple','Brown'].includes(u.color)&&Number.isInteger(u.count)&&u.count>0&&u.count<=1e6)&&Array.isArray(s.items)&&s.items.length<=1&&s.items.every(i=>i==='resonance')&&Array.isArray(s.log)&&s.log.length<=30&&s.log.every(x=>typeof x==='string')&&(s.pending===null||s.pending&&Object.hasOwn(nodes,s.pending.node)&&['battle','boss'].includes(nodes[s.pending.node].kind));}
const power=a=>a.reduce((n,u)=>n+(u?C.unitPower(u)*u.count:0),0);
function join(a,r){const b=clone(a);const match=b.findIndex(u=>u&&u.shape===r.shape&&u.color===r.color&&!u.gold);const i=match>=0?match:b.indexOf(null);if(i<0)return null;if(match>=0)b[i].count+=r.count;else b[i]=clone(r);return b;}
function note(s,msg){s.log.push(msg);s.log=s.log.slice(-30);}
function travel(s,id){if(!valid(s)||s.status!=='active'||s.pending||!nodes[s.pos].links.includes(id))throw Error('Unavailable road.');const next=clone(s),n=nodes[id];next.steps=Math.min(deadline,s.steps+n.cost);next.pos=id;
 if(n.kind==='battle'||n.kind==='boss'){next.pending={node:id};note(next,'Encounter: '+n.label+'.');}
 else if(n.reward){const b=join(next.army,n.reward);if(!b)throw Error('Army full.');next.army=b;note(next,'Recruited '+n.reward.count+' '+n.reward.color+' '+names[n.reward.shape]+'.');}
 if(n.item&&!next.items.includes(n.item)){next.items.push(n.item);note(next,'Found Ring of Resonance (25% ability inheritance).');}if(next.steps>=deadline&&!next.pending){next.pending={node:'boss'};note(next,'The guardian has caught up!');}return next;}
function resolve(s){if(!valid(s)||s.status!=='active'||!s.pending)throw Error('No encounter.');const next=clone(s),n=nodes[s.pending.node];const battle=C.create(s.army,n.enemy,(s.seed^Math.imul(s.steps+1,2654435761))>>>0,{playerFirst:true,equipment:{resonance:s.items.includes('resonance')?25:0}});let result;try{for(let i=0;i<160;i++){const p=battle.step();if(p.done||!p.survivors.every(a=>a.some(Boolean))){result=p;break;}}}finally{battle.close();}if(!result)throw Error('Battle did not finish.');const won=result.survivors[0].some(Boolean)&&!result.survivors[1].some(Boolean);next.army=result.survivors[0];next.pending=null;note(next,(won?'Defeated ':'Fell to ')+n.label+'.');if(!won)next.status='lost';else if(n.kind==='boss')next.status='won';else{const b=join(next.army,n.reward);if(b){next.army=b;note(next,'Joined: '+n.reward.count+' '+n.reward.color+' '+names[n.reward.shape]+'.');}if(next.steps>=deadline){next.pending={node:'boss'};note(next,'The guardian has caught up!');}}return next;}
const names=['','Circle','Moon','Triangle','Square','Pentagon','Hexagon','Lightning Bolt','Octagon','Ninja Star','Star'];
window.FormationsExpeditionsCore=Object.freeze({fresh,valid,travel,resolve,power,nodes,names,deadline,art:C.art});
})();

/* EXP GO 2: new runs use the pressure-tested trail. Legacy runs keep their original route. */
(()=>{'use strict';
const legacy=window.FormationsExpeditionsCore,C=window.FormationsKingdomsCombat,copy=x=>JSON.parse(JSON.stringify(x));
const u=(shape,color,count,gold=false)=>({shape,color,count,...(gold?{gold:true}:{})}),pad=a=>[...a,...Array(10-a.length).fill(null)];
const deadline=8,names=legacy.names,items={resonance:{name:'Ring of Resonance',desc:'Circles inherit 25% of allied shape abilities.',effect:{resonance:25}},prism:{name:'Prismatic Lens',desc:'Secondary and tertiary colors gain 25% attack.',effect:{prism:25}},golden:{name:'Gilded Crest',desc:'Gold regiments gain 30% attack.',effect:{golden:30}}};
const recruit=(id,label,unit)=>({id,label,unit}),item=id=>({id,label:items[id].name,item:id});
const nodes={
 start:{x:150,y:463,label:'Trailhead',kind:'start',links:['camp','scouts']},
 camp:{x:65,y:390,label:'Wandering recruits',kind:'recruit',cost:1,rewards:[recruit('red','8 Red Circles',u(1,'Red',8)),recruit('yellow','4 Yellow Moons',u(2,'Yellow',4))],links:['cache','crossing']},
 scouts:{x:235,y:390,label:'Wild scouts',kind:'battle',cost:1,enemy:pad([u(1,'Green',5),u(2,'Red',3)]),rewards:[recruit('green','6 Green Circles',u(1,'Green',6)),recruit('blue','3 Blue Triangles',u(3,'Blue',3))],links:['crossing','clearing']},
 cache:{x:35,y:306,label:'Relic cache',kind:'item',cost:2,rewards:[item('resonance'),item('prism')],links:['ridge','forge']},
 crossing:{x:150,y:306,label:'Roadside recruits',kind:'recruit',cost:1,rewards:[recruit('yellow','5 Yellow Moons',u(2,'Yellow',5)),recruit('purple','2 Purple Triangles',u(3,'Purple',2))],links:['ridge','grove']},
 clearing:{x:265,y:306,label:'Wild patrol',kind:'battle',cost:2,enemy:pad([u(2,'Purple',3),u(1,'Blue',6),null,null,null,u(2,'Brown',1)]),rewards:[recruit('purple','3 Purple Triangles',u(3,'Purple',3)),recruit('gold','4 Gold Red Circles',u(1,'Red',4,true))],links:['grove','shrine']},
 ridge:{x:48,y:222,label:'Ridge recruits',kind:'recruit',cost:1,rewards:[recruit('yellow','3 Yellow Triangles',u(3,'Yellow',3)),recruit('brown','2 Brown Squares',u(4,'Brown',2))],links:['rest','ambush']},
 forge:{x:114,y:222,label:'Gilded caravan',kind:'recruit',cost:2,rewards:[recruit('gold','3 Gold Red Triangles',u(3,'Red',3,true)),item('golden')],links:['rest','ambush']},
 grove:{x:190,y:222,label:'Grove recruits',kind:'recruit',cost:1,rewards:[recruit('red','3 Red Triangles',u(3,'Red',3)),recruit('green','3 Green Moons',u(2,'Green',3))],links:['ambush','shrine']},
 shrine:{x:270,y:154,label:'Quiet shrine',kind:'heal',cost:1,links:['boss','watch']},
 rest:{x:43,y:138,label:'Resting hollow',kind:'heal',cost:1,links:['boss','watch']},
 ambush:{x:150,y:138,label:'Elite road guard',kind:'battle',cost:2,enemy:pad([u(3,'Red',4),u(2,'Yellow',5),null,null,null,u(3,'Brown',2)]),rewards:[recruit('elite','4 Gold Yellow Triangles',u(3,'Yellow',4,true)),item('golden'),item('prism')],links:['boss','watch']},
 watch:{x:150,y:70,label:'Last caravan',kind:'recruit',cost:2,rewards:[recruit('yellow','2 Yellow Pentagons',u(5,'Yellow',2)),recruit('blue','3 Blue Squares',u(4,'Blue',3)),item('resonance')],links:['boss']},
 boss:{x:150,y:13,label:'Hollow Guardian',kind:'boss',cost:1,enemy:pad([u(3,'Black',3),u(3,'Red',4),null,null,null,u(4,'Brown',2)]),links:[]}
};
const baseColors=['Red','Yellow','Blue','Orange','Green','Purple','White','Black','Brown'];
const colors=[...baseColors,'Chartreuse','Cyan','Magenta','Indigo','Vermillion','Amber'];
const recipes={'Blue+Red':'Purple','Blue+Yellow':'Green','Red+Yellow':'Orange','Green+Yellow':'Chartreuse','Blue+Green':'Cyan','Purple+Red':'Magenta','Blue+Purple':'Indigo','Orange+Red':'Vermillion','Orange+Yellow':'Amber'};
const mergeColor=(a,b)=>recipes[[a,b].sort().join('+')];
const extraItems={echo:{name:'Echo Band',desc:'Circles inherit 40% of allied shape abilities.',effect:{resonance:40}},spectral:{name:'Spectrum Charm',desc:'Secondary and tertiary colors gain 15% attack; Gold regiments gain 15% attack.',effect:{prism:15,golden:15}},suncrest:{name:'Sun Crest',desc:'Gold regiments gain 40% attack.',effect:{golden:40}}};
Object.assign(items,extraItems);
const legacyItemIds=Object.keys(items);
Object.assign(items,{wayfarer:{name:"Wayfarer's Knot",desc:'Circles inherit 20% of allied shape abilities; secondary and tertiary regiments gain 10% attack.',effect:{resonance:20,prism:10}},forgeheart:{name:'Forgeheart Seal',desc:'Circles inherit 20% of allied shape abilities; Gold regiments gain 15% attack.',effect:{resonance:20,golden:15}}});
const oldItems=['resonance','prism','golden'];
// Stable schema-3 generator: only seed controls topology and event contents. Never regenerate using Math.random.
const generated=new Map();
function randomBoard(seed){if(generated.has(seed))return generated.get(seed);let r=seed>>>0;const rand=()=>{r=(r+0x6D2B79F5)>>>0;let t=r;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};const pick=a=>a[Math.floor(rand()*a.length)];const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const g=copy(nodes),tiers=[['start'],['camp','scouts'],['cache','crossing','clearing'],['ridge','forge','grove'],['rest','ambush','shrine'],['watch'],['boss']];
 const palettes=[['Red','Yellow','Blue'],['Orange','Green','Purple'],['White','Black','Brown']];
 const recolor=x=>{const family=palettes.find(p=>p.includes(x.color));if(family)x.color=pick(family);return x;};
 const label=x=>`${x.count} ${x.gold?'Gold ':''}${x.color} ${names[x.shape]}${x.count===1?'':'s'}`;
 // Preserve encounter power and reward tiers while varying colors, item choices and positions.
 for(const id of Object.keys(g)){const n=g[id];if(id==='start'||id==='boss')continue;if(n.enemy)n.enemy=n.enemy.map(x=>x?recolor(x):null);if(n.rewards){const used=new Set();n.rewards=n.rewards.map(q=>{if(q.unit){recolor(q.unit);q.label=label(q.unit);}else if(q.item){const candidate=pick(legacyItemIds.filter(k=>!used.has(k)));q.item=candidate;q.label=items[candidate].name;used.add(candidate);}return q;});}}
 const pool=pick(['ridge','grove']);g[pool]={...g[pool],label:'Chromatic pool',kind:'merge',cost:1};delete g[pool].rewards;
 // Shuffle the physical location of events within each tier, then wire nearby paths and guarantee an incoming edge for every node.
 tiers.forEach((ids,i)=>{if(i===0||i===tiers.length-1)return;const shuffled=shuffle(ids);shuffled.forEach((id,j)=>{g[id].x=ids.length===1?150:35+230*j/(ids.length-1);g[id].y=463-i*75;});});
 for(let i=0;i<tiers.length-1;i++){const from=tiers[i],to=tiers[i+1];for(const id of from){const ordered=[...to].sort((a,b)=>Math.abs(g[a].x-g[id].x)-Math.abs(g[b].x-g[id].x));g[id].links=[ordered[0]];if(ordered.length>1&&(i===0||rand()<.8))g[id].links.push(pick(ordered.slice(1)));}for(const id of to)if(!from.some(f=>g[f].links.includes(id))){const f=[...from].sort((a,b)=>Math.abs(g[a].x-g[id].x)-Math.abs(g[b].x-g[id].x))[0];g[f].links.push(id);}}
 for(const id of tiers[4])if(rand()<.7)g[id].links.push('boss');g.boss.links=[];
 // Retain one affordable path to the pool and on to the final tier (all paths remain deadline-safe via compulsory boss).
 const poolRoute=tiers[2].find(id=>g[id].links.includes(pool));g[poolRoute].cost=1;
 const freeze=o=>{if(o&&typeof o==='object'){Object.values(o).forEach(freeze);Object.freeze(o);}return o;};freeze(g);if(generated.size>=128)generated.delete(generated.keys().next().value);generated.set(seed,g);return g;
}
// Schema 4 regional campaigns. Schema 3 boards must remain stable for older saves.
const regions=Object.freeze([
 Object.freeze({name:'Seedling Grove',boss:'Hollow Guardian',hint:'Brown armor, Black thorns, Red direct strikes. Yellow multihits help against armor.',maxShape:5}),
 Object.freeze({name:'Ironroot Mountains',boss:'Ironroot Sentinel',hint:'Brown armor protects its frontline; Yellow multihits threaten armored regiments.',maxShape:6}),
 Object.freeze({name:'Confluence Valley',boss:'Confluence Leviathan',hint:'Blue splash and Purple mixed attacks threaten adjacent regiments. Prepare durable frontliners and avoid relying on fragile adjacent regiments.',maxShape:7}),
 Object.freeze({name:'Astral Marsh',boss:'Astral Weaver',hint:'Advanced colors and living Arcane companions shape the final battle. Scout the Star anchor and build a coherent army around your own equipment, formation and counters.',maxShape:10})
]);
const legacyRegionCount=3;
const regionIndex=s=>s?.schema>=4?s.region:0;
const region=s=>regions[regionIndex(s)]||regions[0];
const maxShape=s=>region(s).maxShape;
const regionalBoards=new Map();
function regionalBoard(seed,stage){if(stage===0)return randomBoard(seed);const key=seed+':'+stage;if(regionalBoards.has(key))return regionalBoards.get(key);const derived=(seed^Math.imul(stage,0x9e3779b9))>>>0;const g=copy(randomBoard(derived));
 const promote=x=>{x.shape+=stage;return x;};
 const label=x=>`${x.count} ${x.gold?'Gold ':''}${x.color} ${names[x.shape]}${x.count===1?'':'s'}`;
 for(const n of Object.values(g)){if(n.enemy)n.enemy=n.enemy.map(x=>x?promote(x):null);for(const q of n.rewards||[])if(q.unit){promote(q.unit);q.label=label(q.unit);}}
 g.start.label=regions[stage].name+' trailhead';g.boss.label=regions[stage].boss;
 g.boss.enemy=stage===1?pad([u(4,'Yellow',4),u(4,'Red',3),null,null,null,u(5,'Brown',3)]):stage===2?pad([u(5,'Blue',5),u(4,'Purple',4),null,null,null,u(6,'White',4)]):pad([u(3,'Blue',3),u(1,'Yellow',3),null,null,null,u(10,'Red',3)]);
 const freeze=o=>{if(o&&typeof o==='object'){Object.values(o).forEach(freeze);Object.freeze(o);}return o;};freeze(g);if(regionalBoards.size>=128)regionalBoards.delete(regionalBoards.keys().next().value);regionalBoards.set(key,g);return g;
}
const goodUnit=(x,cap=5)=>x===null||x&&Number.isInteger(x.shape)&&x.shape>=1&&x.shape<=cap&&colors.includes(x.color)&&Number.isInteger(x.count)&&x.count>0&&x.count<=1e6&&(x.gold===undefined||typeof x.gold==='boolean')&&(x.kingdomHP===undefined||Number.isFinite(x.kingdomHP)&&x.kingdomHP>0&&x.kingdomHP<=1)&&(x.kingdomArmor===undefined||Number.isFinite(x.kingdomArmor)&&x.kingdomArmor>=0);
// New schema 5: fixed unlockable party presets and a separate loot overlay. Old boards never reroll.
const kits=Object.freeze([
 {id:'trail',name:'Trailblazers',description:'Balanced primary colors.',army:legacy.fresh().army},
 {id:'bulwark',name:'Bulwark',description:'A Brown Square in the frontline protects Red Triangles and Yellow Moons.',army:pad([u(3,'Red',1),u(2,'Yellow',2),null,null,null,u(4,'Brown',1)])},
 {id:'chromatic',name:'Chromatic Company',description:'Three mixed-color attack styles.',army:pad([u(1,'Orange',4),u(2,'Green',2),u(3,'Purple',1)])}
]);
// Separate fixed one-unit Expedition starters, not the retired numbered prototype.
const worldKits=Object.freeze([
 {id:'trail',name:'Trailblazers',description:'Balanced Circle, Moon, Triangle · ascending ladder.',unlock:null,army:[[1,'Red'],[2,'Blue'],[3,'Yellow']],grand:[[1,'Red'],[2,'Blue'],[3,'Yellow'],[2,'Blue'],[1,'Red']]},
 {id:'reverse',name:'Vanguard',description:'Triangle, Moon, Circle · descending ladder.',unlock:null,army:[[3,'Red'],[2,'Yellow'],[1,'Blue']],grand:[[3,'Red'],[2,'Yellow'],[1,'Blue'],[2,'Yellow'],[3,'Red']]},
 {id:'triune',name:'Triune',description:'Three primary Triangles · uniform Resonance.',unlock:0,army:[[3,'Red'],[3,'Yellow'],[3,'Blue']],grand:[[3,'Red'],[3,'Yellow'],[3,'Blue'],[3,'Red'],[3,'Yellow']]},
 {id:'lunar',name:'Lunar Guard',description:'White/Blue/Red Moons · defensive support Resonance.',unlock:0,army:[[2,'White'],[2,'Blue'],[2,'Red']],grand:[[2,'White'],[2,'Blue'],[2,'Red'],[2,'Yellow'],[2,'Blue']]},
 {id:'alternating',name:'Crosslight',description:'Moon, Circle, Moon · alternating commander.',unlock:1,army:[[2,'Blue'],[1,'Red'],[2,'Yellow']],grand:[[2,'Blue'],[1,'Red'],[2,'Yellow'],[1,'Red'],[2,'Blue']]}
]);
const challenges=Object.freeze([
 {id:'noFusion',name:'Unfused',description:'All recruits remain Normal; fusion evolution unavailable.'},
 {id:'noGear',name:'Unarmed',description:'No equipment equipped. Potions and crystals allowed.'},
 {id:'monochrome',name:'Monochrome',description:'Your entire army remains one chosen primary color.'}
]);
const grandUnlocked=p=>!!(p?.cleared?.[3]||p?.grandCleared);
const worldKitUnlocked=(p,id)=>worldKits.some(k=>k.id===id&&(k.unlock===null||p?.cleared?.[k.unlock]));
function worldConfig(raw={},p={}){const kit=worldKits.find(k=>k.id===raw?.kit&&worldKitUnlocked(p,k.id))||worldKits[0],chosen=challenges.filter(c=>Array.isArray(raw?.challenges)&&raw.challenges.includes(c.id)).map(c=>c.id);return {kit:kit.id,partySize:Number(raw?.partySize)===5&&grandUnlocked(p)?5:3,challenges:chosen,monoColor:chosen.includes('monochrome')&&['Red','Yellow','Blue'].includes(raw.monoColor)?raw.monoColor:chosen.includes('monochrome')?'Red':null};}
function worldArmy(config){const k=worldKits.find(x=>x.id===config.kit)||worldKits[0];return pad((config.partySize===5?k.grand:k.army).map(([shape,color])=>({shape,color:config.monoColor||color,count:1}))); }
function worldChallengeValid(s){if(s.replayV===undefined)return true;if(s.replayV!==1||!worldKits.some(k=>k.id===s.kit)||!Array.isArray(s.challenges)||new Set(s.challenges).size!==s.challenges.length||!s.challenges.every(id=>challenges.some(c=>c.id===id)))return false;const mono=s.challenges.includes('monochrome'),noFusion=s.challenges.includes('noFusion'),noGear=s.challenges.includes('noGear');
 return (mono?['Red','Yellow','Blue'].includes(s.monoColor)&&s.baseParty.filter(Boolean).every(u=>u.color===s.monoColor):s.monoColor===null)&&(!noFusion||s.baseParty.filter(Boolean).every(u=>(u.fusionGrade??1)===1))&&(!noGear||s.gear&&Object.values(s.gear).every(x=>x===null));}
const profileFresh=()=>({schema:1,seen:[false,false,false,false],cleared:[false,false,false,false],reached:[false,false,false,false],bestPower:0,badges:[],kitWins:[],grandCleared:false});
const profileValid=p=>!!p&&p.schema===1&&['seen','cleared'].every(k=>Array.isArray(p[k])&&[3,4].includes(p[k].length)&&p[k].every(x=>typeof x==='boolean'))&&p.seen.length===p.cleared.length&&(p.reached===undefined||Array.isArray(p.reached)&&[3,4].includes(p.reached.length)&&p.reached.every(x=>typeof x==='boolean'))&&p.cleared.every((x,i)=>!x||p.seen[i])&&Number.isFinite(p.bestPower)&&p.bestPower>=0&&(p.badges===undefined||Array.isArray(p.badges)&&new Set(p.badges).size===p.badges.length&&p.badges.every(id=>challenges.some(c=>c.id===id)))&&(p.grandCleared===undefined||typeof p.grandCleared==='boolean')&&(p.kitWins===undefined||Array.isArray(p.kitWins)&&new Set(p.kitWins).size===p.kitWins.length&&p.kitWins.every(id=>worldKits.some(k=>k.id===id)));
function profileNormalize(profile){const p=copy(profileValid(profile)?profile:profileFresh()),extend=a=>Array.from({length:4},(_,i)=>!!a?.[i]);p.seen=extend(p.seen);p.cleared=extend(p.cleared);p.reached=extend(p.reached).map((x,i)=>x||p.seen.slice(i).some(Boolean)||p.cleared.slice(i).some(Boolean));p.badges=p.badges||[];p.kitWins=p.kitWins||[];p.grandCleared=!!p.grandCleared;return p;}
function profileObserve(profile,s){const p=profileNormalize(profile);if(!valid(s))return p;const i=regionIndex(s);for(let j=0;j<i;j++)p.seen[j]=p.cleared[j]=p.reached[j]=true;p.reached[i]=true;if(s.pending?.node==='boss'||s.status==='cleared'||s.status==='won')p.seen[i]=true;if(s.status==='cleared'||s.status==='won')p.cleared[i]=true;p.bestPower=Math.max(p.bestPower,power(s.army));return p;}
const unlocked=(p,id)=>id==='trail'||(id==='bulwark'&&!!p?.cleared?.[0])||(id==='chromatic'&&!!p?.cleared?.[1]);
function fresh(seed=1,kit='trail'){const k=kits.find(x=>x.id===kit);if(!k)throw Error('Unknown starting party.');return {...legacy.fresh(seed),schema:5,kit,army:copy(k.army),region:0,equipped:null,log:['Your fixed party sets out. Every road costs time. Prepare for the Hollow Guardian.']};}
const lootBoards=new Map();
function lootBoard(seed,stage){const key=seed+':'+stage;if(lootBoards.has(key))return lootBoards.get(key);const g=copy(regionalBoard(seed,stage));let r=(seed^Math.imul(stage+1,0x85ebca6b))>>>0;const pick=a=>{r=(Math.imul(r,1664525)+1013904223)>>>0;return a[Math.floor(r/4294967296*a.length)];};for(const n of Object.values(g)){const used=new Set();for(const q of n.rewards||[])if(q.item){q.item=pick(Object.keys(items).filter(k=>!used.has(k)));q.label=items[q.item].name;used.add(q.item);}}const freeze=o=>{if(o&&typeof o==='object'){Object.values(o).forEach(freeze);Object.freeze(o);}return o;};freeze(g);if(lootBoards.size>=128)lootBoards.delete(lootBoards.keys().next().value);lootBoards.set(key,g);return g;}

function valid(s){if(s?.schema===1)return legacy.valid(s);if(!s||![2,3,4,5].includes(s.schema)||!Number.isInteger(s.seed)||(s.schema===5&&!kits.some(k=>k.id===s.kit))||(s.schema>=4&&(!Number.isInteger(s.region)||s.region<0||s.region>=legacyRegionCount)))return false;const ns=board(s);return !!s&&Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=0xffffffff&&Object.hasOwn(ns,s.pos)&&Number.isInteger(s.steps)&&s.steps>=0&&s.steps<=deadline&&(s.schema>=4?['active','cleared','won','lost']:['active','won','lost']).includes(s.status)&&(s.schema<4||((s.status!=='cleared'||s.region<legacyRegionCount-1)&&(s.status!=='won'||s.region===legacyRegionCount-1)))&&Array.isArray(s.army)&&s.army.length===10&&s.army.every(x=>goodUnit(x,maxShape(s))&&(s.schema>=3||!x||baseColors.includes(x.color)))&&(s.status==='lost'||s.army.some(Boolean))&&Array.isArray(s.items)&&s.items.length<=(s.schema===5?8:s.schema>=3?6:3)&&new Set(s.items).size===s.items.length&&s.items.every(i=>s.schema===5?Object.hasOwn(items,i):s.schema>=3?legacyItemIds.includes(i):oldItems.includes(i))&&(s.equipped===null||s.items.includes(s.equipped))&&Array.isArray(s.log)&&s.log.length<=30&&s.log.every(x=>typeof x==='string')&&(s.pending===null||s.status==='active'&&s.pending&&Object.hasOwn(ns,s.pending.node)&&((s.pending.type==='fight'&&['battle','boss'].includes(ns[s.pending.node].kind))||(s.pending.type==='reward'&&s.pending.node===s.pos&&!!ns[s.pending.node].rewards)||(s.schema>=3&&s.pending.type==='merge'&&s.pending.node===s.pos&&ns[s.pos].kind==='merge')));}
const board=s=>s?.schema===1?legacy.nodes:s?.schema===5?lootBoard(s.seed,s.region):s?.schema===4?regionalBoard(s.seed,s.region):s?.schema===3?randomBoard(s.seed):nodes,limit=s=>s?.schema===1?legacy.deadline:deadline;
const power=legacy.power, same=(a,b)=>a&&b&&a.shape===b.shape&&a.color===b.color&&!!a.gold===!!b.gold;
function join(a,r){const b=copy(a);let i=b.findIndex(x=>same(x,r));if(i<0)i=b.indexOf(null);if(i<0)return null;if(b[i])b[i].count+=r.count;else b[i]=copy(r);return b;}
function note(s,m){s.log.push(m);s.log=s.log.slice(-30);}
function assertActive(s){if(!valid(s)||![2,3,4,5].includes(s.schema)||s.status!=='active')throw Error('No active expedition.');}
function boss(s){s.pending={type:'fight',node:'boss'};note(s,'The '+board(s).boss.label+' is here. Prepare your frontline and fight!');}
function after(s){if(s.steps>=deadline&&!s.pending&&s.status==='active')boss(s);return s;}
function travel(s,id){if(s?.schema===1)return legacy.travel(s,id);assertActive(s);const ns=board(s);if(s.pending||!ns[s.pos].links.includes(id)||ns[id].cost>deadline-s.steps)throw Error('Unavailable road.');const n=ns[id],t=copy(s);t.pos=id;t.steps+=n.cost;note(t,'Reached '+n.label+'.');if(n.kind==='battle'||n.kind==='boss')t.pending={type:'fight',node:id};else if(n.kind==='merge')t.pending={type:'merge',node:id};else if(n.rewards)t.pending={type:'reward',node:id};else if(n.kind==='heal'){t.army.forEach(x=>{if(x){delete x.kingdomHP;delete x.kingdomArmor;}});note(t,'Wounded survivors healed; lost recruits do not return.');}return after(t);}
function face(s){assertActive(s);if(s.pending)throw Error('Finish the current event first.');const t=copy(s);t.steps=deadline;boss(t);return t;}
function choose(s,id){assertActive(s);if(s.pending?.type!=='reward')throw Error('No reward choice.');const t=copy(s),r=board(s)[s.pending.node].rewards.find(x=>x.id===id);if(id!=='skip'&&!r)throw Error('Invalid reward.');if(r?.unit){const a=join(t.army,r.unit);if(!a)throw Error('Party full. Convert recruits or skip this reward.');t.army=a;note(t,'Joined: '+r.label+'.');}else if(r?.item){if(!t.items.includes(r.item))t.items.push(r.item);t.equipped=r.item;note(t,'Equipped '+items[r.item].name+'.');}else note(t,'Left the reward behind.');t.pending=null;return after(t);}
function equip(s,id){assertActive(s);if(id!==null&&!s.items.includes(id))throw Error('Item not owned.');return {...copy(s),equipped:id};}
function move(s,from,to){assertActive(s);if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||from>=10||to<0||to>=10||!s.army[from])throw Error('Invalid army slot.');const t=copy(s);[t.army[from],t.army[to]]=[t.army[to],t.army[from]];return t;}
function conversion(s,from,shape,count){assertActive(s);const t=copy(s),x=t.army[from];if(!Number.isInteger(from)||!x||!Number.isInteger(shape)||shape<=x.shape||shape>maxShape(s)||!Number.isInteger(count)||count<=0||count>x.count||(x.kingdomHP??1)<.999999)throw Error('Choose a healthy regiment and higher shape.');const ratio=2**(shape-x.shape);if(count%ratio)throw Error('Not enough recruits for a whole conversion.');const r={shape,color:x.color,count:count/ratio,...(x.gold?{gold:true}:{})};x.count-=count;if(!x.count)t.army[from]=null;const a=join(t.army,r);if(!a)throw Error('No free slot for the new regiment.');t.army=a;note(t,'Converted '+count+' '+x.color+' '+names[x.shape]+' into '+r.count+' '+names[shape]+'.');return t;}
function mergeOptions(s){if(s.schema<3||s.pending?.type!=='merge')return [];const opts=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){const a=s.army[i],b=s.army[j],color=a&&b&&mergeColor(a.color,b.color);if(color&&a.shape===b.shape&&!!a.gold===!!b.gold&&(a.kingdomHP??1)>=.999999&&(b.kingdomHP??1)>=.999999)opts.push({from:i,to:j,color,shape:a.shape,max:Math.min(a.count,b.count)});}return opts;}
function merge(s,from,to,count){assertActive(s);const option=mergeOptions(s).find(x=>x.from===from&&x.to===to);if(!option||!Number.isInteger(count)||count<1||count>option.max)throw Error('Choose compatible healthy regiments and a valid quantity.');const t=copy(s),a=t.army[from],b=t.army[to],r=u(a.shape,option.color,count,!!a.gold);a.count-=count;b.count-=count;if(!a.count)t.army[from]=null;if(!b.count)t.army[to]=null;const army=join(t.army,r);if(!army)throw Error('No slot for the merged regiment.');t.army=army;note(t,`Merged ${count} of each color into ${count} ${r.color} ${names[r.shape]}.`);t.pending=null;return after(t);}
function skipMerge(s){assertActive(s);if(s.schema<3||s.pending?.type!=='merge')throw Error('No merging pool.');const t=copy(s);t.pending=null;note(t,'Left the pool without merging.');return after(t);}
function resolve(s){if(s?.schema===1)return legacy.resolve(s);assertActive(s);if(s.pending?.type!=='fight')throw Error('No fight.');const t=copy(s),n=board(s)[s.pending.node],battle=C.create(s.army,n.enemy,(s.seed^Math.imul(s.steps+1,2654435761)^Math.imul(regionIndex(s),0x85ebca6b))>>>0,{playerFirst:true,equipment:items[s.equipped]?.effect||{}});let result;try{for(let i=0;i<160;i++){const p=battle.step();if(p.done||!p.survivors.every(a=>a.some(Boolean))){result=p;break;}}}finally{battle.close();}if(!result)throw Error('Battle did not finish.');const won=result.survivors[0].some(Boolean)&&!result.survivors[1].some(Boolean);t.army=result.survivors[0];t.pending=null;note(t,(won?'Defeated ':'Fell to ')+n.label+' · '+power(t.army)+' surviving base power.');if(!won)t.status='lost';else if(n.kind==='boss'){t.status=s.schema>=4&&s.region<legacyRegionCount-1?'cleared':'won';}else t.pending={type:'reward',node:s.pending.node};return after(t);}
function advance(s){if(!valid(s)||s.schema<4||s.status!=='cleared'||s.region>=legacyRegionCount-1)throw Error('No region to advance to.');const t=copy(s);t.region++;t.pos='start';t.steps=0;t.status='active';t.pending=null;note(t,'Entered '+region(t).name+'. Surviving army, wounds and equipment carry forward. '+names[maxShape(t)]+' conversions unlocked.');return t;}
window.FormationsExpeditionsCore=Object.freeze({fresh,valid,profileFresh,profileValid,profileNormalize,profileObserve,unlocked,kits,worldKits,challenges,worldKitUnlocked,grandUnlocked,worldConfig,worldArmy,worldChallengeValid,travel,resolve,advance,regions,region,regionIndex,maxShape,choose,equip,move,conversion,mergeOptions,merge,skipMerge,face,board,limit,power,nodes,names,deadline,items,art:C.art});
})();
