// Five playable onboarding exercises, isolated from Arena and Journey saves.
(()=>{
'use strict';
const key='formations:tutorial:v1';
let progress=0;try{progress=Math.max(0,Math.min(5,Number(JSON.parse(FormationsSave.getItem(key)||'{}').completed)||0));}catch{}
const basicCount=5,advancedKey='formations:advanced-training:v1';
let advanced=0;try{advanced=Math.max(0,Math.min(6,Number(JSON.parse(FormationsSave.getItem(advancedKey)||'{}').completed)||0));}catch{}
const lessons=[
 {name:'Recruit and battle',tip:'Tap a shop recruit to buy it for 3g. Fill all three army slots.',shop:[[1,0],[2,3],[3,1]],board:[],gold:9,tier:1,enemy:[[1,1]],goal:p=>p.board.length===3,done:'You filled all three combat slots. Recruits attack automatically; your choices before battle determine how they fight.'},
 {name:'Position your army',tip:'Drag the Circle into the first army slot. The corner counts should read 1, 2, 3 from left to right.',shop:[],board:[[2,3],[1,0],[3,1]],gold:0,tier:1,enemy:[[1,1]],goal:p=>p.board.map(u=>F83_CORNERS[u.sh]).join()==='1,2,3',done:'You formed Dispersal! The rightmost, highest-corner commander shares part of its shape ability with its two companions.'},
 {name:'Attack styles',tip:'Recruit a Red (burst), Yellow (multihit) and Blue (splash) shape. Leave the extra Red in the shop.',shop:[[1,0],[2,3],[3,1],[2,0]],board:[],gold:9,tier:1,enemy:[[1,1],[2,1],[3,1]],goal:p=>p.board.length===3&&[0,3,1].every(c=>p.board.some(u=>u.co===c)),done:'Red delivers strong single strikes. Yellow hits repeatedly. Blue damages nearby enemies as well as its target. Watch which attacks appear in the battle log.'},
 {name:'Match shapes',tip:'Tap all three Circles in the shop. Their colors can differ: the shape is what matters.',shop:[[1,0],[1,1],[1,3]],board:[],gold:9,tier:1,enemy:[[2,1]],goal:p=>p.board.length===3&&f77Combos(p.board,false,true).groups.some(g=>/^Same shape$/i.test(g.name)),done:'You formed Resonance! Matching shapes amplify their native abilities by 15% per living companion (up to 30% in 3s).'},
 {name:'Gold fusion',tip:'Buy three Red Circles and confirm the Gold fusion. Then recruit the Moon and Triangle.',shop:[[1,0],[1,0],[1,0],[2,3],[3,1]],board:[],gold:15,tier:2,enemy:[[1,1],[2,3]],goal:p=>p.board.length===3&&p.board.some(u=>u.lv===2&&u.co===0&&F83_CORNERS[u.sh]===1),done:'Three identical Normal recruits become one Gold recruit. Gold is stronger, but the two empty combat slots still need allies. Fusion unlock tiers vary by Arena mode.'},
 {name:'Secondary colors',tip:'Recruit a Green shape (a secondary color) alongside two primary recruits. Inspect the color to learn its ability.',shop:[[4,2],[1,0],[3,1]],board:[],gold:9,tier:2,enemy:[[1,1]],goal:p=>p.board.length===3&&p.board.some(u=>u.co===2),done:'Secondary colors have distinct combat powers. They begin appearing at Tier 2.'},
 {name:'Support recruits',tip:'Recruit White (splash guard), Black (multihit thorn guard) and Red (burst).',shop:[[2,6],[4,7],[1,0]],board:[],gold:9,tier:3,enemy:[[2,1]],goal:p=>p.board.length===3&&p.board.some(u=>u.co===6)&&p.board.some(u=>u.co===7),done:'White guards against splash, Black punishes repeated hits with thorns, and Brown guards against burst. Support recruits complement your attackers.'},
 {name:'Platinum evolution',tip:'At Tier 4, buy the third Gold Red Circle and confirm the Platinum fusion. Add two allies to fill the army.',shop:[[1,0,2],[2,3],[3,1]],board:[[1,0,2],[1,0,2]],gold:11,tier:4,enemy:[[1,1],[2,3]],goal:p=>p.board.length===3&&p.board.some(u=>u.lv===3),done:'Three identical Gold recruits create Platinum. In standard Arena, Platinum fusion unlocks at Tier 4.'},
 {name:'Your first Architect',tip:'Tap Vector in the crafting toolbar. Vector is free once per round: choose a recruit to act faster, then Battle.',shop:[],board:[[1,0],[2,3],[3,1]],gold:1,tier:1,architect:'vector',enemy:[[1,1]],goal:(p,g)=>p.architect06?.used===g.round&&p.architect06.effect?.id==='vector',done:'Architects define a strategy. Some are passive; others spend gold. The selection card shows complexity.'},
 {name:'Parity · Stance shift',tip:'Tap Parity in the crafting toolbar and choose one recruit to switch to its parity stance, then Battle.',shop:[],board:[[2,3],[3,0],[4,1]],gold:0,tier:3,architect:'parity',enemy:[[1,1]],goal:p=>p.board.length===3&&p.board.some(u=>u.parityDefense37),done:'Parity uses alternate shape artwork while preserving native abilities and formation: even-corner shapes gain 20% attack and lose 20% maximum HP, while odd-corner shapes gain 20% maximum HP and lose 20% attack.'},
 {name:'Arcane formations',tip:'Recruit the Red Triangle, Circle and Square to activate Fury Engine. The violet commander charges its strike as companions attack.',shop:[[3,0],[1,3],[4,1]],board:[],gold:9,tier:2,enemy:[[4,1],[1,3]],goal:p=>p.board.length===3&&p261Find(p.board).some(x=>x.key==='furyengine'),done:'Arcane formations use an exact anchor color and shape plus two companion shapes. Transform the anchor to Orange or Purple to branch into Greater Arcane. See the Formation Book.'}
];
const arenaLessons=[
 {mode:'architects',name:'Architects · Geometry',tip:'Tap Vector (free) in the crafting toolbar and choose a recruit, then Battle. This is a three-recruit geometry exercise.',shop:[],board:[[1,0],[2,3],[3,1]],gold:1,tier:1,architect:'vector',enemy:[[2,1]],goal:(p,g)=>p.architect06?.used===g.round&&p.architect06.effect?.id==='vector',done:'Your Architect adds a tactical option without adding another color family.'},
 {mode:'tertiary',name:'Tertiary · Color alchemy',tip:'Merge the Yellow Circle and Green Circle with Color only selected. Craft a tertiary recruit, then Battle with all three slots filled.',shop:[],board:[[1,3],[1,2],[3,0],[4,1]],gold:4,tier:3,enemy:[[2,1]],craft:true,goal:p=>p.board.length===3&&p.board.some(u=>u.co===13),done:'A primary plus a compatible secondary can create a craft-only tertiary. Compare the new ability with its ingredients.'},
 {mode:'support',name:'Support · Fortification',tip:'Use Craft Brown to combine Red, Yellow and Blue. Keep the remaining two attackers, then Battle. This is a compact 3s exercise for the normally 5s Arena.',shop:[],board:[[1,0],[2,3],[3,1],[3,0],[4,1]],gold:2,tier:3,enemy:[[3,0]],brown:true,goal:p=>p.board.length===3&&p.board.some(u=>u.co===8),done:'Brown protects against heavy direct strikes. White counters splash; Black punishes repeated attacks. In 5s, position supports near the allies they protect.'},
 {mode:'wild',name:'Wild · Rainbow fusion',tip:'Recruit the two Red Circles and Rainbow Circle. Confirm Gold fusion, then recruit the two remaining allies and Battle.',shop:[[1,0],[1,0],[1,10],[2,3],[3,1]],board:[],gold:15,tier:4,enemy:[[2,1]],fusion:true,goal:p=>p.board.length===3&&p.board.some(u=>u.lv===2&&u.co===0&&F83_CORNERS[u.sh]===1),done:'Rainbow is a crafting wildcard in every Arena. Wild combines all families, Architects and Arcane recipes; its normal default is 5s.'}
];
const oldCount=lessons.length,modeKey='formations:arena-lessons:v114';let modeProgress={};try{modeProgress=JSON.parse(FormationsSave.getItem(modeKey)||'{}')||{};}catch{};lessons.push(...arenaLessons);
const lesson=g=>Number.isInteger(g?.settings?.tutorial08)?lessons[g.settings.tutorial08]:null;
const oldNew=f89New,oldAction=f77Action,oldResolve=f89ResolveCore,oldRender=f77Render,oldEligible=p290Eligible,oldTap=f91Tap,oldSlots=r346ShopSlots;
const unit=(g,[c,co,lv=1])=>({id:++g.uid,sh:F83_CORNERS.indexOf(c),co,n:1,lv,...f86Base(1,lv,co),flip245:false});
p290Eligible=function(d=f77){return !lesson(d?.g)&&oldEligible(d);};
r346ShopSlots=function(v,p){const l=lesson({settings:v?.settings});return l?Math.max(l.shop.length,f102Slots(p),p.shop.length):oldSlots(v,p);};
f89New=function(settings,humans=1,seed){
 const l=lesson({settings});if(!l||humans!==1)return oldNew(settings,humans,seed);
 const g=oldNew({...settings,shapes:3,arena:2,hp:30,difficulty:0,architects06:!!l.architect,flipEnabled:!!l.flip,beginner08:false},1,seed??74021);
 const p=g.p[0],q=g.p[1];p.board=l.board.map(x=>unit(g,x));p.shop=l.shop.map(x=>unit(g,x));p.gold=l.gold;p.tier=l.tier;p.tierCap=l.tier;
 q.board=l.enemy.map(x=>unit(g,x));q.prev=q.board.slice();q.shop=[];q.gold=0;q.ready=true;q.tier=l.tier;q.tierCap=l.tier;
 if(l.architect){p.architect06={offers:[l.architect],chosen:l.architect,used:0,recipes:[],spent:0};delete q.architect06;}
 return g;
};
f77Action=function(g,side,m){
 const l=lesson(g);if(!l)return oldAction(g,side,m);
 if(side!==0||!['buy','buyat','move','reversearmy','sell','ready',...(l.tier===2||l.tier===4||l.fusion?['confirmfusion']:[]),...(l.craft?['partycombine','colormix']:[]),...(l.brown?['browntrio']:[]),...(l.architect?['architectpower']:[]),...(l.flip?['flipteam']:[])].includes(m.act))return false;
 if(m.act==='ready'&&!l.goal(g.p[0],g)){if(f77?.g===g)toast(l.tip);return false;}
 // Fixed positioning exercise cannot lose its assigned recruits.
 if(m.act==='sell'&&!l.shop.length)return false;
 return oldAction(g,side,m);
};
f91Tap=function(z,i){if(lesson(f77?.g)&&z==='shop'&&!f86View()?.me?.ready)return f86Send({act:'buy',i});return oldTap(z,i);};
f89ResolveCore=function(g,keep=true){const r=oldResolve(g,keep);if(lesson(g)){const b=g.results[0];g.champion=b?.winner>=0&&(b.winner===0?b.a:b.b)===0?0:1;}return r;};
function start(i=0){
 if(f77||f77Wait)f77Stop();
 f77Start('cpu',{shapes:3,arena:2,hp:30,difficulty:0,speed:1,tutorial08:Math.max(0,Math.min(lessons.length-1,i)),architects06:!!lessons[i]?.architect,flipEnabled:false,...(lessons[i]?.mode?{arenaMode110:lessons[i].mode,modeTraining114:true}:{})});
}
function nextStart(){start(progress>=basicCount?0:progress);}
function advancedStart(){start(basicCount+(advanced>=oldCount-basicCount?0:advanced));}
function returnTraining(){f77Title();document.querySelector('.r315-home [aria-label="Training Grounds"]')?.click();}
function nextDestination(which){f77Title();if(which==='journey'){document.querySelector('.r315-home [aria-label="Journey"]')?.click();return;}document.querySelector('.r315-home [aria-label="Training Grounds"]')?.click();const target=document.querySelector('[aria-label="Continue Practice Arena"]')||document.querySelector('#a08-quick');target?.click();}
function objective(i,p,g){
 const active=p.board.length,full=active===3;
 if(i===0)return active+'/3 recruits';
 if(i===1)return p.board.map(u=>F83_CORNERS[u.sh]).join(' · ')+'  →  1 · 2 · 3';
 if(i===2)return [0,3,1].map(c=>(p.board.some(u=>u.co===c)?'✓ ':'○ ')+F77_CO[c]).join('   ');
 if(i===3)return p.board.filter(u=>F83_CORNERS[u.sh]===1).length+'/3 Circles';
 if(i===4){const gold=p.board.some(u=>u.lv===2&&u.co===0&&F83_CORNERS[u.sh]===1);return gold?active+'/3 recruits · Gold created':p.board.filter(u=>u.lv===1&&u.co===0&&F83_CORNERS[u.sh]===1).length+'/3 Red Circles · confirm fusion';}
 return lessons[i].goal(p,g)?'Objective complete':active+' recruits · follow the lesson';
}

function complete(i){try{if(i>=oldCount){modeProgress[lessons[i].mode]=true;FormationsSave.setItem(modeKey,JSON.stringify(modeProgress));return;}if(i<basicCount){progress=Math.max(progress,i+1);FormationsSave.setItem(key,JSON.stringify({completed:progress}));}else{advanced=Math.max(advanced,i-basicCount+1);FormationsSave.setItem(advancedKey,JSON.stringify({completed:advanced}));}}catch{}}
const css=document.createElement('style');css.textContent=`
.a08-tutorial:not(.a114-craft-lesson):not(.a114-architect-lesson) .f91modes,.a114-architect-lesson .f91modes>button:not(.a106-architect),.a114-craft-lesson .f91modes [data-command="mode-split"],.a114-craft-lesson .f91modes [data-command="mode-trim"],.a114-craft-lesson .f91modes [data-command="mode-add"],.a08-tutorial:not(.a08-flip-lesson) [data-command="flipteam"],.a08-tutorial .f123auto,.a08-tutorial .p218-coach,.a08-tutorial [data-command="roll"],.a08-tutorial [data-command="freeze"],.a08-tutorial [data-command="tier"],.a08-tutorial [data-command="guide"]{display:none!important}
.a08-tutorial #f86summary{font-size:clamp(11px,2vw,14px)!important;white-space:normal!important;line-height:1.25;color:#e1f6be!important}
.a08-tutorial [data-command="ready"]:not(:disabled){outline:2px solid #97ce8a;outline-offset:1px}
.a08-tutorial .a08-tutor-focus{outline:2px solid #badc8e!important;outline-offset:-2px}
.a08-tutorial-result{width:min(94%,520px);margin:auto;padding:clamp(14px,4vw,32px);background:#0b1b14;border:1px solid #61936f;border-radius:12px;color:#edffdd}
.onboard38-prompt{flex:0 0 auto;grid-column:1/-1;margin:3px 0;padding:7px 9px;border:1px solid #7d9e75;border-radius:8px;background:#122b23f5;color:#e5f4dd;font-size:clamp(12px,2.6vw,15px);line-height:1.25;max-width:100%;box-sizing:border-box}html[data-ruleset=pure] #panel .f91board.onboard38-basics{display:flex!important;flex-direction:column!important;gap:5px!important;overflow-y:auto!important;overflow-x:hidden!important}.onboard38-basics>.f86shop{flex:1 1 105px!important;min-height:80px!important;max-height:190px!important}.onboard38-basics>.p219-army{flex:1 1 100px!important;min-height:80px!important}.onboard38-basics>.f86bottom{flex:0 0 auto!important;margin-top:auto;justify-content:space-between!important}.onboard38-basics>.f86bottom [data-command="ready"]{margin-left:auto!important}.onboard38-basics>.f89head,.onboard38-basics>.f86controls,.onboard38-basics>.f189title{flex:0 0 auto!important}.onboard38-basics .f86hold,.onboard38-basics .p219-bench,.onboard38-basics .p219-bench-label{display:none!important}.onboard38-basics .f99strip{min-height:30px!important;max-height:76px!important;flex:0 0 auto!important;overflow:auto!important}.onboard38-basics .f86shoprow{max-height:190px!important}.onboard38-basics .f86party:not(.p219-bench){min-height:76px!important}.a08-tutorial #f86summary{display:none!important}.onboard38-objective{display:block;font-size:12px;font-weight:800;color:#f5db98;line-height:1.2}.onboard38-tip{display:block;margin-top:2px}.a08-tutorial #f86summary{max-width:100%;overflow-wrap:anywhere}#panel.f78-full>.top.a105-tutorial-header{display:grid!important;grid-template-columns:1fr auto auto!important;gap:3px!important;align-items:center!important;justify-items:stretch!important}#panel.f78-full>.top.a105-tutorial-header h2{grid-column:1/-1;grid-row:1;min-width:0!important;width:100%;white-space:normal!important;overflow-wrap:normal!important;word-break:normal!important;line-height:1.2!important;font-size:14px!important;text-align:center!important;margin:0!important}#panel.f78-full>.top.a105-tutorial-header #closeModal{display:none!important}#panel.f78-full>.top.a105-tutorial-header button{font-size:11px!important;padding:3px 7px!important;min-height:30px!important;white-space:nowrap!important}#panel.f78-full>.top.a105-tutorial-header #a08-tutorial-skip{grid-column:1}.a08-tutorial-result p{line-height:1.45;color:#c4ddc9}.a08-tutorial-result button{display:block;width:100%;min-height:44px;margin:8px 0}
`;document.head.append(css);
f77Render=function(){
 const g=f77?.g,l=lesson(g);if(!l)return oldRender();
 const i=g.settings.tutorial08;
 if(g.phase==='over'){
  complete(i);
  const mode=i>=oldCount,last=mode||i===basicCount-1||i===oldCount-1,chapter=mode?'ARENA TRAINING':i<basicCount?'BASICS':'NEXT STEPS',number=mode?1:i<basicCount?i+1:i-basicCount+1,total=mode?1:i<basicCount?basicCount:oldCount-basicCount;
  f77Panel('<section class="a08-tutorial-result"><small>'+chapter+' · '+number+' / '+total+'</small><h2>'+ (last?'Training complete':'Lesson complete')+'</h2><p>'+l.done+'</p><p>'+ (g.champion===0?'Your army won the practice battle.':'The practice battle is finished. You completed the learning objective.')+'</p><button class="primary" id="a08-tutorial-next">'+(i===basicCount-1?'Continue to Journey':last?'Training Grounds':'Next lesson')+'</button>'+ (i===basicCount-1?'<button id="a08-tutorial-practice">Try Practice Arena</button><button id="a08-tutorial-grounds">Training Grounds</button>':'')+'<button id="a08-tutorial-repeat">Replay lesson</button><button id="a08-tutorial-exit">Main menu</button></section>');
  document.querySelector('#a08-tutorial-next').onclick=()=>i===basicCount-1?nextDestination('journey'):last?returnTraining():start(i+1);
  const practice=document.querySelector('#a08-tutorial-practice'),grounds=document.querySelector('#a08-tutorial-grounds');if(practice)practice.onclick=()=>nextDestination('practice');if(grounds)grounds.onclick=returnTraining;
  document.querySelector('#a08-tutorial-repeat').onclick=()=>start(i);
  document.querySelector('#a08-tutorial-exit').onclick=()=>f77Title();
  return;
 }
 const r=oldRender(),root=document.querySelector('.f86');if(!root)return r;root.classList.add('a08-tutorial');if(i<basicCount)root.classList.add('onboard38-basics');if(l.craft)root.classList.add('a114-craft-lesson');if(l.architect)root.classList.add('a114-architect-lesson');if(l.flip)root.classList.add('a08-flip-lesson');
 const top=document.querySelector('#panel>.top'),title=top?.querySelector('h2');
 if(top)top.classList.add('a105-tutorial-header');
 if(title)title.textContent=i>=oldCount?l.name:(i<basicCount?i+1:i-basicCount+1)+' / '+(i<basicCount?basicCount:oldCount-basicCount)+' · '+l.name;
 if(top&&!top.querySelector('#a08-tutorial-skip')){const b=document.createElement('button');b.id='a08-tutorial-skip';b.textContent='Exit training';b.onclick=returnTraining;top.prepend(b);}
 if(g.phase==='recruit'){
  const p=g.p[0],ready=l.goal(p,g),sum=root.querySelector('#f86summary');
  if(sum){sum.replaceChildren();let prompt=root.querySelector('.onboard38-prompt');if(!prompt){prompt=document.createElement('div');prompt.className='onboard38-prompt';if(i<basicCount)root.querySelector('.f86shop')?.before(prompt);else top?.append(prompt);}const label=document.createElement('span');label.className='onboard38-objective';label.textContent=ready?'✓ Objective complete':objective(i,p,g);const tip=document.createElement('span');tip.className='onboard38-tip';tip.textContent=ready?'Tap Battle. Your recruits fight automatically.':l.tip;prompt.replaceChildren(label,tip);prompt.setAttribute('role','status');prompt.setAttribute('aria-live','polite');sum.textContent=ready?'Objective complete':'';}
  if(top&&!top.querySelector('#onboard38-restart')){const restart=document.createElement('button');restart.id='onboard38-restart';restart.textContent='Restart';restart.setAttribute('aria-label','Restart this lesson');restart.onclick=()=>start(i);top.append(restart);}
  const go=root.querySelector('[data-command="ready"]');if(go&&!ready)go.disabled=true;
  if(!ready){const nodes=root.querySelectorAll(l.architect?'.a106-architect':l.shop.length?'[data-zone="shop"]':'[data-zone="party"]');nodes.forEach(el=>{const idx=Number(el.dataset.i??el.dataset.index),u=p.shop[idx];if(i===2&&u&&p.board.some(q=>q.co===u.co))return;if(i===4&&u&&!p.board.some(q=>q.lv===2)&&!(u.co===0&&F83_CORNERS[u.sh]===1))return;el.classList.add('a08-tutor-focus');});}
 }
 return r;
};
window.FormationsTutorial={lessons,start,nextStart,advancedStart,modeStart:m=>{const i=arenaLessons.findIndex(l=>l.mode===m);if(i>=0)start(oldCount+i);},modeDone:m=>!!modeProgress[m],progress:()=>progress,advancedProgress:()=>advanced};
})();
