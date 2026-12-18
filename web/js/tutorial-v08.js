// Five playable onboarding exercises, isolated from Arena and Journey saves.
(()=>{
'use strict';
const key='formations:tutorial:v1';
let progress=0;try{progress=Math.max(0,Math.min(5,Number(JSON.parse(FormationsSave.getItem(key)||'{}').completed)||0));}catch{}
const basicCount=5,advancedKey='formations:advanced-training:v1';
let advanced=0;try{advanced=Math.max(0,Math.min(6,Number(JSON.parse(FormationsSave.getItem(advancedKey)||'{}').completed)||0));}catch{}
const lessons=[
 {name:'Recruit and battle',tip:'Tap the three shop recruits (3g each), then Ready. Your army fights automatically.',shop:[[1,0],[2,3],[3,1]],board:[],gold:9,tier:1,enemy:[[1,1]],goal:p=>p.board.length===3,done:'You recruited a full army and watched it fight.'},
 {name:'Position your army',tip:'Drag the Circle to the first slot, then arrange Circle, Moon, Triangle from left to right.',shop:[],board:[[2,3],[1,0],[3,1]],gold:0,tier:1,enemy:[[1,1]],goal:p=>p.board.map(u=>F83_CORNERS[u.sh]).join()==='1,2,3',done:'Position changes attack order and formation bonuses.'},
 {name:'Color counters',tip:'Red counters Blue. Recruit all three Red shapes against the Blue scout.',shop:[[1,0],[2,0],[3,0],[1,1]],board:[],gold:9,tier:1,enemy:[[1,1],[2,1]],goal:p=>p.board.length===3&&p.board.every(u=>u.co===0),done:'Red counters Blue, Blue counters Yellow, Yellow counters Red.'},
 {name:'Match shapes',tip:'Recruit the three Circles. Different colors can still form a matching-shape formation.',shop:[[1,0],[1,1],[1,3]],board:[],gold:9,tier:1,enemy:[[2,1]],goal:p=>p.board.length===3&&f77Combos(p.board,false,true).groups.some(g=>/^Same shape$/i.test(g.name)),done:'Matching adjacent shapes unlock formation bonuses.'},
 {name:'Gold fusion',tip:'At Tier 2, tap three identical Red Circles. Confirm the Gold fusion. Recruit two allies, then Ready.',shop:[[1,0],[1,0],[1,0],[2,3],[3,1]],board:[],gold:15,tier:2,enemy:[[1,1],[2,3]],goal:p=>p.board.length===3&&p.board.some(u=>u.lv===2&&u.co===0&&F83_CORNERS[u.sh]===1),done:'Three matching normal recruits become Gold. Keep your active slots filled.'},
 {name:'Secondary colors',tip:'Recruit a Green shape (a secondary color) alongside two primary recruits. Inspect the color to learn its ability.',shop:[[4,2],[1,0],[3,1]],board:[],gold:9,tier:2,enemy:[[1,1]],goal:p=>p.board.length===3&&p.board.some(u=>u.co===2),done:'Secondary colors have distinct combat powers. They begin appearing at Tier 2.'},
 {name:'Support recruits',tip:'Recruit the White Moon, Black Square and Red Circle. White provides sustain; Black specializes in retaliation and reducing enemy healing.',shop:[[2,6],[4,7],[1,0]],board:[],gold:9,tier:3,enemy:[[2,1]],goal:p=>p.board.length===3&&p.board.some(u=>u.co===6)&&p.board.some(u=>u.co===7),done:'Support colors complement your attackers rather than replacing the entire army.'},
 {name:'Platinum evolution',tip:'At Tier 4, buy the third Gold Red Circle and confirm the Platinum fusion. Add two allies to fill the army.',shop:[[1,0,2],[2,3],[3,1]],board:[[1,0,2],[1,0,2]],gold:11,tier:4,enemy:[[1,1],[2,3]],goal:p=>p.board.length===3&&p.board.some(u=>u.lv===3),done:'Three identical Gold recruits create Platinum. In standard Arena, Platinum fusion unlocks at Tier 4.'},
 {name:'Your first Architect',tip:'Tap the portrait beside your health. Vector costs 1g: choose a recruit to act faster, then Ready.',shop:[],board:[[1,0],[2,3],[3,1]],gold:1,tier:1,architect:'vector',enemy:[[1,1]],goal:(p,g)=>p.architect06?.used===g.round&&p.architect06.effect?.id==='vector',done:'Architects define a strategy. Some are passive; others spend gold. The selection card shows complexity.'},
 {name:'Flip your formation',tip:'Tap Flip to change your shapes to their alternate roles while preserving colors and corners.',shop:[],board:[[2,3],[3,0],[4,1]],gold:0,tier:3,flip:true,enemy:[[1,1]],goal:p=>p.board.length===3&&p.board.every(u=>u.flip245),done:'Flip changes combat roles for your whole army and shop. It is free once per round when enabled.'},
 {name:'Arcane formations',tip:'Recruit the Red Star, Circle and Triangle to discover Solar Crown. The three required shapes activate a special ability.',shop:[[10,0],[1,3],[3,1]],board:[],gold:9,tier:5,enemy:[[4,1],[1,3]],goal:p=>p.board.length===3&&p261Find(p.board).some(x=>x.key==='crown'),done:'Arcane formations use an exact anchor color and shape plus two companion shapes. Discover recipes in the Field Guide.'}
];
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
 if(side!==0||!['buy','buyat','move','reversearmy','sell','ready',...(l.tier===2||l.tier===4?['confirmfusion']:[]),...(l.architect?['architectpower']:[]),...(l.flip?['flipteam']:[])].includes(m.act))return false;
 if(m.act==='ready'&&!l.goal(g.p[0],g)){if(f77?.g===g)toast(l.tip);return false;}
 // Fixed positioning exercise cannot lose its assigned recruits.
 if(m.act==='sell'&&!l.shop.length)return false;
 return oldAction(g,side,m);
};
f91Tap=function(z,i){if(lesson(f77?.g)&&z==='shop'&&!f86View()?.me?.ready)return f86Send({act:'buy',i});return oldTap(z,i);};
f89ResolveCore=function(g,keep=true){const r=oldResolve(g,keep);if(lesson(g)){const b=g.results[0];g.champion=b?.winner>=0&&(b.winner===0?b.a:b.b)===0?0:1;}return r;};
function start(i=0){
 if(f77||f77Wait)f77Stop();
 f77Start('cpu',{shapes:3,arena:2,hp:30,difficulty:0,speed:1,tutorial08:Math.max(0,Math.min(lessons.length-1,i)),architects06:false,flipEnabled:false});
}
function nextStart(){start(progress>=basicCount?0:progress);}
function advancedStart(){start(basicCount+(advanced>=lessons.length-basicCount?0:advanced));}
function complete(i){try{if(i<basicCount){progress=Math.max(progress,i+1);FormationsSave.setItem(key,JSON.stringify({completed:progress}));}else{advanced=Math.max(advanced,i-basicCount+1);FormationsSave.setItem(advancedKey,JSON.stringify({completed:advanced}));}}catch{}}
const css=document.createElement('style');css.textContent=`
.a08-tutorial .f91modes,.a08-tutorial:not(.a08-flip-lesson) [data-command="flipteam"],.a08-tutorial .f123auto,.a08-tutorial .p218-coach,.a08-tutorial [data-command="roll"],.a08-tutorial [data-command="freeze"],.a08-tutorial [data-command="tier"],.a08-tutorial [data-command="guide"]{display:none!important}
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
  const last=i===basicCount-1||i===lessons.length-1,chapter=i<basicCount?'BASICS':'NEXT STEPS',number=i<basicCount?i+1:i-basicCount+1,total=i<basicCount?basicCount:lessons.length-basicCount;
  f77Panel('<section class="a08-tutorial-result"><small>'+chapter+' · '+number+' / '+total+'</small><h2>'+ (last?'Training complete':'Lesson complete')+'</h2><p>'+l.done+'</p><p>'+ (g.champion===0?'Your army won the practice battle.':'The practice battle is finished. You completed the learning objective.')+'</p><button class="primary" id="a08-tutorial-next">'+(last?'Return to Play':'Next lesson')+'</button><button id="a08-tutorial-repeat">Replay lesson</button><button id="a08-tutorial-exit">Main menu</button></section>');
  document.querySelector('#a08-tutorial-next').onclick=()=>last?f77Title():start(i+1);
  document.querySelector('#a08-tutorial-repeat').onclick=()=>start(i);
  document.querySelector('#a08-tutorial-exit').onclick=f77Title;
  return;
 }
 const r=oldRender(),root=document.querySelector('.f86');if(!root)return r;root.classList.add('a08-tutorial');if(l.flip)root.classList.add('a08-flip-lesson');
 const top=document.querySelector('#panel>.top'),title=top?.querySelector('h2');
 if(title)title.textContent=(i<basicCount?i+1:i-basicCount+1)+' / '+(i<basicCount?basicCount:lessons.length-basicCount)+' · '+l.name;
 if(top&&!top.querySelector('#a08-tutorial-skip')){const b=document.createElement('button');b.id='a08-tutorial-skip';b.textContent='Exit training';b.onclick=()=>f77Title();top.prepend(b);}
 if(g.phase==='recruit'){
  const p=g.p[0],ready=l.goal(p,g),sum=root.querySelector('#f86summary');
  if(sum){sum.textContent=ready?'Great! Tap Ready to see your army fight.':l.tip;sum.setAttribute('aria-live','polite');}
  const go=root.querySelector('[data-command="ready"]');if(go&&!ready)go.disabled=true;
  if(!ready)root.querySelectorAll(l.architect?'.a07-avatar':l.flip?'[data-command="flipteam"]':l.shop.length?'[data-zone="shop"]':'[data-zone="party"]').forEach(el=>el.classList.add('a08-tutor-focus'));
 }
 return r;
};
window.FormationsTutorial={lessons,start,nextStart,advancedStart,progress:()=>progress,advancedProgress:()=>advanced};
})();
