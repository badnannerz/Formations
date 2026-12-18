// Five playable onboarding exercises, isolated from Arena and Journey saves.
(()=>{
'use strict';
const key='formations:tutorial:v1';
let progress=0;try{progress=Math.max(0,Math.min(5,Number(JSON.parse(FormationsSave.getItem(key)||'{}').completed)||0));}catch{}
const lessons=[
 {name:'Recruit and battle',tip:'Tap the three shop recruits (3g each), then Ready. Your army fights automatically.',shop:[[1,0],[2,3],[3,1]],board:[],gold:9,tier:1,enemy:[[1,1]],goal:p=>p.board.length===3,done:'You recruited a full army and watched it fight.'},
 {name:'Position your army',tip:'Drag the Circle to the first slot, then arrange Circle, Moon, Triangle from left to right.',shop:[],board:[[2,3],[1,0],[3,1]],gold:0,tier:1,enemy:[[1,1]],goal:p=>p.board.map(u=>F83_CORNERS[u.sh]).join()==='1,2,3',done:'Position changes attack order and formation bonuses.'},
 {name:'Color counters',tip:'Red counters Blue. Recruit all three Red shapes against the Blue scout.',shop:[[1,0],[2,0],[3,0],[1,1]],board:[],gold:9,tier:1,enemy:[[1,1],[2,1]],goal:p=>p.board.length===3&&p.board.every(u=>u.co===0),done:'Red counters Blue, Blue counters Yellow, Yellow counters Red.'},
 {name:'Match shapes',tip:'Recruit the three Circles. Different colors can still form a matching-shape formation.',shop:[[1,0],[1,1],[1,3]],board:[],gold:9,tier:1,enemy:[[2,1]],goal:p=>p.board.length===3&&f77Combos(p.board,false,true).groups.some(g=>/^Same shape$/i.test(g.name)),done:'Matching adjacent shapes unlock formation bonuses.'},
 {name:'Gold fusion',tip:'At Tier 2, tap three identical Red Circles. They fuse into Gold automatically. Recruit two allies, then Ready.',shop:[[1,0],[1,0],[1,0],[2,3],[3,1]],board:[],gold:15,tier:2,enemy:[[1,1],[2,3]],goal:p=>p.board.length===3&&p.board.some(u=>u.lv===2&&u.co===0&&F83_CORNERS[u.sh]===1),done:'Three matching normal recruits become Gold. Keep your active slots filled.'}
];
const lesson=g=>Number.isInteger(g?.settings?.tutorial08)?lessons[g.settings.tutorial08]:null;
const oldNew=f89New,oldAction=f77Action,oldResolve=f89ResolveCore,oldRender=f77Render,oldEligible=p290Eligible,oldTap=f91Tap,oldSlots=r346ShopSlots;
const unit=(g,[c,co])=>({id:++g.uid,sh:F83_CORNERS.indexOf(c),co,n:1,lv:1,...f86Base(1,1,co),flip245:false});
p290Eligible=function(d=f77){return !lesson(d?.g)&&oldEligible(d);};
r346ShopSlots=function(v,p){const l=lesson({settings:v?.settings});return l?Math.max(l.shop.length,f102Slots(p),p.shop.length):oldSlots(v,p);};
f89New=function(settings,humans=1,seed){
 const l=lesson({settings});if(!l||humans!==1)return oldNew(settings,humans,seed);
 const g=oldNew({...settings,shapes:3,arena:2,hp:30,difficulty:0,architects06:false,flipEnabled:false,beginner08:false},1,seed??74021);
 const p=g.p[0],q=g.p[1];p.board=l.board.map(x=>unit(g,x));p.shop=l.shop.map(x=>unit(g,x));p.gold=l.gold;p.tier=l.tier;p.tierCap=l.tier;
 q.board=l.enemy.map(x=>unit(g,x));q.prev=q.board.slice();q.shop=[];q.gold=0;q.ready=true;q.tier=l.tier;q.tierCap=l.tier;
 return g;
};
f77Action=function(g,side,m){
 const l=lesson(g);if(!l)return oldAction(g,side,m);
 if(side!==0||!['buy','buyat','move','reversearmy','sell','ready'].includes(m.act))return false;
 if(m.act==='ready'&&!l.goal(g.p[0])){if(f77?.g===g)toast(l.tip);return false;}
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
function nextStart(){start(progress>=lessons.length?0:progress);}
function complete(i){progress=Math.max(progress,i+1);try{FormationsSave.setItem(key,JSON.stringify({completed:progress}));}catch{}}
const css=document.createElement('style');css.textContent=`
.a08-tutorial .f91modes,.a08-tutorial [data-command="flipteam"],.a08-tutorial .f123auto,.a08-tutorial .p218-coach,.a08-tutorial [data-command="roll"],.a08-tutorial [data-command="freeze"],.a08-tutorial [data-command="tier"],.a08-tutorial [data-command="guide"]{display:none!important}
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
  const last=i===lessons.length-1;
  f77Panel('<section class="a08-tutorial-result"><small>TRAINING · '+(i+1)+' / '+lessons.length+'</small><h2>'+ (last?'Training complete':'Lesson complete')+'</h2><p>'+l.done+'</p><p>'+ (g.champion===0?'Your army won the practice battle.':'The practice battle is finished. You completed the learning objective.')+'</p><button class="primary" id="a08-tutorial-next">'+(last?'Return to Play':'Next lesson')+'</button><button id="a08-tutorial-repeat">Replay lesson</button><button id="a08-tutorial-exit">Main menu</button></section>');
  document.querySelector('#a08-tutorial-next').onclick=()=>last?f77Title():start(i+1);
  document.querySelector('#a08-tutorial-repeat').onclick=()=>start(i);
  document.querySelector('#a08-tutorial-exit').onclick=f77Title;
  return;
 }
 const r=oldRender(),root=document.querySelector('.f86');if(!root)return r;root.classList.add('a08-tutorial');
 const top=document.querySelector('#panel>.top'),title=top?.querySelector('h2');
 if(title)title.textContent=(i+1)+' / '+lessons.length+' · '+l.name;
 if(top&&!top.querySelector('#a08-tutorial-skip')){const b=document.createElement('button');b.id='a08-tutorial-skip';b.textContent='Exit training';b.onclick=()=>f77Title();top.prepend(b);}
 if(g.phase==='recruit'){
  const p=g.p[0],ready=l.goal(p),sum=root.querySelector('#f86summary');
  if(sum){sum.textContent=ready?'Great! Tap Ready to see your army fight.':l.tip;sum.setAttribute('aria-live','polite');}
  const go=root.querySelector('[data-command="ready"]');if(go&&!ready)go.disabled=true;
  if(!ready)root.querySelectorAll(l.shop.length?'[data-zone="shop"]':'[data-zone="party"]').forEach(el=>el.classList.add('a08-tutor-focus'));
 }
 return r;
};
window.FormationsTutorial={lessons,start,nextStart,progress:()=>progress};
})();
