// Five playable onboarding exercises, isolated from Arena and Journey saves.
(()=>{
'use strict';
const key='formations:tutorial:v1';
let progress=0;try{progress=Math.max(0,Math.min(5,Number(JSON.parse(FormationsSave.getItem(key)||'{}').completed)||0));}catch{}
const basicCount=5,advancedKey='formations:advanced-training:v1';
let advanced=0;try{advanced=Math.max(0,Math.min(6,Number(JSON.parse(FormationsSave.getItem(advancedKey)||'{}').completed)||0));}catch{}
const lessons=[
 {name:'Recruit and battle',tip:'Tap the three shop recruits (3g each), then Ready. Your army fights automatically.',shop:[[1,0],[2,3],[3,1]],board:[],gold:9,tier:1,enemy:[[1,1]],goal:p=>p.board.length===3,done:'You recruited a full army and watched it fight.'},
 {name:'Position your army',tip:'Drag the Circle to the first slot, then arrange Circle, Moon, Triangle from left to right.',shop:[],board:[[2,3],[1,0],[3,1]],gold:0,tier:1,enemy:[[1,1]],goal:p=>p.board.map(u=>F83_CORNERS[u.sh]).join()==='1,2,3',done:'Ascending ladders share the highest-corner commander’s native ability; descending ladders gather abilities into the lowest-corner commander.'},
 {name:'Color counters',tip:'Red counters Blue. Recruit all three Red shapes against the Blue scout.',shop:[[1,0],[2,0],[3,0],[1,1]],board:[],gold:9,tier:1,enemy:[[1,1],[2,1]],goal:p=>p.board.length===3&&p.board.every(u=>u.co===0),done:'Red counters Blue, Blue counters Yellow, Yellow counters Red.'},
 {name:'Match shapes',tip:'Recruit the three Circles. Different colors can still form a matching-shape formation.',shop:[[1,0],[1,1],[1,3]],board:[],gold:9,tier:1,enemy:[[2,1]],goal:p=>p.board.length===3&&f77Combos(p.board,false,true).groups.some(g=>/^Same shape$/i.test(g.name)),done:'Matching shapes amplify each other’s native abilities through Resonance: +15% per living ally in 3s.'},
 {name:'Gold fusion',tip:'At Tier 2, tap three identical Red Circles. Confirm the Gold fusion. Recruit two allies, then Ready.',shop:[[1,0],[1,0],[1,0],[2,3],[3,1]],board:[],gold:15,tier:2,enemy:[[1,1],[2,3]],goal:p=>p.board.length===3&&p.board.some(u=>u.lv===2&&u.co===0&&F83_CORNERS[u.sh]===1),done:'Three matching normal recruits become Gold. Keep your active slots filled.'},
 {name:'Secondary colors',tip:'Recruit a Green shape (a secondary color) alongside two primary recruits. Inspect the color to learn its ability.',shop:[[4,2],[1,0],[3,1]],board:[],gold:9,tier:2,enemy:[[1,1]],goal:p=>p.board.length===3&&p.board.some(u=>u.co===2),done:'Secondary colors have distinct combat powers. They begin appearing at Tier 2.'},
 {name:'Support recruits',tip:'Recruit the White Moon, Black Square and Red Circle. White provides sustain; Black specializes in retaliation and reducing enemy healing.',shop:[[2,6],[4,7],[1,0]],board:[],gold:9,tier:3,enemy:[[2,1]],goal:p=>p.board.length===3&&p.board.some(u=>u.co===6)&&p.board.some(u=>u.co===7),done:'Support colors complement your attackers rather than replacing the entire army.'},
 {name:'Platinum evolution',tip:'At Tier 4, buy the third Gold Red Circle and confirm the Platinum fusion. Add two allies to fill the army.',shop:[[1,0,2],[2,3],[3,1]],board:[[1,0,2],[1,0,2]],gold:11,tier:4,enemy:[[1,1],[2,3]],goal:p=>p.board.length===3&&p.board.some(u=>u.lv===3),done:'Three identical Gold recruits create Platinum. In standard Arena, Platinum fusion unlocks at Tier 4.'},
 {name:'Your first Architect',tip:'Tap Vector in the crafting toolbar. Vector is free once per round: choose a recruit to act faster, then Ready.',shop:[],board:[[1,0],[2,3],[3,1]],gold:1,tier:1,architect:'vector',enemy:[[1,1]],goal:(p,g)=>p.architect06?.used===g.round&&p.architect06.effect?.id==='vector',done:'Architects define a strategy. Some are passive; others spend gold. The selection card shows complexity.'},
 {name:'Flip your formation',tip:'Tap Flip to change your shapes to their alternate roles while preserving colors and corners.',shop:[],board:[[2,3],[3,0],[4,1]],gold:0,tier:3,flip:true,enemy:[[1,1]],goal:p=>p.board.length===3&&p.board.every(u=>u.flip245),done:'Flip changes combat roles for your whole army and shop. It is free once per round when enabled.'},
 {name:'Arcane formations',tip:'Recruit the Red Triangle, Circle and Square to activate Fury Engine. The violet commander charges its strike as companions attack.',shop:[[3,0],[1,3],[4,1]],board:[],gold:9,tier:2,enemy:[[4,1],[1,3]],goal:p=>p.board.length===3&&p261Find(p.board).some(x=>x.key==='furyengine'),done:'Arcane formations use an exact anchor color and shape plus two companion shapes. Transform the anchor to Orange or Purple to branch into Greater Arcane. See the Formation Book.'}
];
const arenaLessons=[
 {mode:'architects',name:'Architects · Geometry',tip:'Tap Vector (free) in the crafting toolbar and choose a recruit, then Ready. This is a three-recruit geometry exercise.',shop:[],board:[[1,0],[2,3],[3,1]],gold:1,tier:1,architect:'vector',enemy:[[2,1]],goal:(p,g)=>p.architect06?.used===g.round&&p.architect06.effect?.id==='vector',done:'Your Architect adds a tactical option without adding another color family.'},
 {mode:'tertiary',name:'Tertiary · Color alchemy',tip:'Merge the Yellow Circle and Green Circle with Color only selected. Craft a tertiary recruit, then Ready with all three slots filled.',shop:[],board:[[1,3],[1,2],[3,0],[4,1]],gold:4,tier:3,enemy:[[2,1]],craft:true,goal:p=>p.board.length===3&&p.board.some(u=>u.co===13),done:'A primary plus a compatible secondary can create a craft-only tertiary. Compare the new ability with its ingredients.'},
 {mode:'support',name:'Support · Fortification',tip:'Use Craft Brown to combine Red, Yellow and Blue. Keep the remaining two attackers, then Ready. This is a compact 3s exercise for the normally 5s Arena.',shop:[],board:[[1,0],[2,3],[3,1],[3,0],[4,1]],gold:2,tier:3,enemy:[[3,0]],brown:true,goal:p=>p.board.length===3&&p.board.some(u=>u.co===8),done:'Brown protects against heavy direct strikes. White counters splash; Black punishes repeated attacks. In 5s, position supports near the allies they protect.'},
 {mode:'wild',name:'Wild · Rainbow fusion',tip:'Recruit the two Red Circles and Rainbow Circle. Confirm Gold fusion, then recruit the two remaining allies and Ready.',shop:[[1,0],[1,0],[1,10],[2,3],[3,1]],board:[],gold:15,tier:4,enemy:[[2,1]],fusion:true,goal:p=>p.board.length===3&&p.board.some(u=>u.lv===2&&u.co===0&&F83_CORNERS[u.sh]===1),done:'Rainbow is a crafting wildcard in every Arena. Wild combines all families, Architects and Arcane recipes; its normal default is 5s.'}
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
function complete(i){try{if(i>=oldCount){modeProgress[lessons[i].mode]=true;FormationsSave.setItem(modeKey,JSON.stringify(modeProgress));return;}if(i<basicCount){progress=Math.max(progress,i+1);FormationsSave.setItem(key,JSON.stringify({completed:progress}));}else{advanced=Math.max(advanced,i-basicCount+1);FormationsSave.setItem(advancedKey,JSON.stringify({completed:advanced}));}}catch{}}
const css=document.createElement('style');css.textContent=`
.a08-tutorial:not(.a114-craft-lesson):not(.a114-architect-lesson) .f91modes,.a114-architect-lesson .f91modes>button:not(.a106-architect),.a114-craft-lesson .f91modes [data-command="mode-split"],.a114-craft-lesson .f91modes [data-command="mode-trim"],.a114-craft-lesson .f91modes [data-command="mode-add"],.a08-tutorial:not(.a08-flip-lesson) [data-command="flipteam"],.a08-tutorial .f123auto,.a08-tutorial .p218-coach,.a08-tutorial [data-command="roll"],.a08-tutorial [data-command="freeze"],.a08-tutorial [data-command="tier"],.a08-tutorial [data-command="guide"]{display:none!important}
.a08-tutorial #f86summary{font-size:clamp(11px,2vw,14px)!important;white-space:normal!important;line-height:1.25;color:#e1f6be!important}
.a08-tutorial [data-command="ready"]:not(:disabled){outline:2px solid #97ce8a;outline-offset:1px}
.a08-tutorial .a08-tutor-focus{outline:2px solid #badc8e!important;outline-offset:-2px}
.a08-tutorial-result{width:min(94%,520px);margin:auto;padding:clamp(14px,4vw,32px);background:#0b1b14;border:1px solid #61936f;border-radius:12px;color:#edffdd}
.a08-tutorial-result p{line-height:1.45;color:#c4ddc9}.a08-tutorial-result button{display:block;width:100%;min-height:44px;margin:8px 0}
`;document.head.append(css);
f77Render=function(){
 const g=f77?.g,l=lesson(g);if(!l)return oldRender();
 const i=g.settings.tutorial08;
 if(g.phase==='over'){
  complete(i);
  const mode=i>=oldCount,last=mode||i===basicCount-1||i===oldCount-1,chapter=mode?'ARENA TRAINING':i<basicCount?'BASICS':'NEXT STEPS',number=mode?1:i<basicCount?i+1:i-basicCount+1,total=mode?1:i<basicCount?basicCount:oldCount-basicCount;
  f77Panel('<section class="a08-tutorial-result"><small>'+chapter+' · '+number+' / '+total+'</small><h2>'+ (last?'Training complete':'Lesson complete')+'</h2><p>'+l.done+'</p><p>'+ (g.champion===0?'Your army won the practice battle.':'The practice battle is finished. You completed the learning objective.')+'</p><button class="primary" id="a08-tutorial-next">'+(last?'Training Grounds':'Next lesson')+'</button><button id="a08-tutorial-repeat">Replay lesson</button><button id="a08-tutorial-exit">Main menu</button></section>');
  document.querySelector('#a08-tutorial-next').onclick=()=>last?returnTraining():start(i+1);
  document.querySelector('#a08-tutorial-repeat').onclick=()=>start(i);
  document.querySelector('#a08-tutorial-exit').onclick=returnTraining;
  return;
 }
 const r=oldRender(),root=document.querySelector('.f86');if(!root)return r;root.classList.add('a08-tutorial');if(l.craft)root.classList.add('a114-craft-lesson');if(l.architect)root.classList.add('a114-architect-lesson');if(l.flip)root.classList.add('a08-flip-lesson');
 const top=document.querySelector('#panel>.top'),title=top?.querySelector('h2');
 if(top)top.classList.add('a105-tutorial-header');
 if(title)title.textContent=i>=oldCount?l.name:(i<basicCount?i+1:i-basicCount+1)+' / '+(i<basicCount?basicCount:oldCount-basicCount)+' · '+l.name;
 if(top&&!top.querySelector('#a08-tutorial-skip')){const b=document.createElement('button');b.id='a08-tutorial-skip';b.textContent='Exit training';b.onclick=returnTraining;top.prepend(b);}
 if(g.phase==='recruit'){
  const p=g.p[0],ready=l.goal(p,g),sum=root.querySelector('#f86summary');
  if(sum){sum.textContent=ready?'Great! Tap Ready to see your army fight.':l.tip;sum.setAttribute('aria-live','polite');}
  const go=root.querySelector('[data-command="ready"]');if(go&&!ready)go.disabled=true;
  if(!ready)root.querySelectorAll(l.architect?'.a106-architect':l.flip?'[data-command="flipteam"]':l.shop.length?'[data-zone="shop"]':'[data-zone="party"]').forEach(el=>el.classList.add('a08-tutor-focus'));
 }
 return r;
};
window.FormationsTutorial={lessons,start,nextStart,advancedStart,modeStart:m=>{const i=arenaLessons.findIndex(l=>l.mode===m);if(i>=0)start(oldCount+i);},modeDone:m=>!!modeProgress[m],progress:()=>progress,advancedProgress:()=>advanced};
})();
