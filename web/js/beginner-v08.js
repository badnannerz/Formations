// Beginner Arena: the ordinary battle engine with a deliberately narrow ruleset.
(()=>{
'use strict';
const isBeginner=g=>g?.settings?.beginner08===true;
const oldTap=f91Tap;
f91Tap=function(z,i){if(f77?.g?.settings?.beginner08&&!f86View()?.me?.ready){if(z==='shop')return f86Send({act:'buy',i});if(z==='held')return f86Send({act:'buyheld'});}return oldTap(z,i);};
const oldNew=f89New,oldShop=f77Shop,oldRound=f89Round,oldAction=f77Action,oldPlan=f123CPUPlan,oldRender=f77Render,oldSlots=r346ShopSlots;
// Opening inventory has four recruits even though ordinary Tier 1 has three slots.
// Keep the opening fourth slot allocated after purchases; never hide an available recruit.
r346ShopSlots=function(v,p){return v?.settings?.beginner08?Math.max(oldSlots(v,p),p.shop.length,v.round===1?4:0):oldSlots(v,p);};
const colors=[0,1,3];
const unit=(g,c,co)=>({id:++g.uid,sh:F83_CORNERS.indexOf(c),co,n:1,lv:1,...f86Base(1,1,co),flip245:false});
f77Shop=function(g,p,kept=[]){
 if(!isBeginner(g))return oldShop(g,p,kept);
 const max=p.tier>=2?4:3,slots=Math.max(0,f102Slots(p)-kept.length);
 p.shop=[...kept,...Array.from({length:slots},()=>unit(g,1+Math.floor(f77Rand(g)*max),colors[Math.floor(f77Rand(g)*3)]))];
};
f89New=function(settings,humans=1,seed){
 if(!settings?.beginner08||humans!==1)return oldNew(settings,humans,seed);
 const g=oldNew({...settings,shapes:3,arena:4,hp:100,difficulty:0,architects06:false,flipEnabled:false},1,seed);
 g.p.forEach(p=>{p.tierCap=2;p.cpuLevel=0;delete p.architect06;});
 // The first shop teaches three distinct shapes and colors; all players have the same funds.
 g.p[0].shop=[unit(g,1,0),unit(g,2,3),unit(g,3,1),unit(g,1,0)];
 g.p.forEach((p,i)=>{p.gold=9;if(i>=g.humans)p.hp=50;});
 return g;
};
f89Round=function(g){const r=oldRound(g);if(isBeginner(g)&&g.round===1)g.p.forEach(p=>p.gold=9);return r;};
const permitted=new Set(['buy','buyat','sell','move','reversearmy','roll','freeze','tier','confirmfusion','ready','rematch','hold','buyheld','heldat','discardheld','autospeed']);
f77Action=function(g,side,m){
 if(!isBeginner(g))return oldAction(g,side,m);
 const p=g.p[side];
 if(!p||!permitted.has(m.act))return false;
 if(m.act==='tier'&&p.tier>=2)return false;
 if(m.act==='ready'&&p.hp>0&&!p.board.length)return false;
 return oldAction(g,side,m);
};
f123CPUPlan=function*(g,side){
 if(!isBeginner(g)||side<g.humans){yield* oldPlan(g,side);return;}
 const p=g.p[side];if(!p||p.ready||p.hp<=0)return;
 const act=m=>f77Action(g,side,m);
 // A forgiving opponent: recruit first, then occasionally upgrade. No counter-scanning or advanced crafting.
 const target=g.round<7?2:3;
 while(p.board.length<target&&p.gold>=3&&p.shop.length){
  if(!act({act:'buy',i:Math.floor(f77Rand(g)*p.shop.length)}))break;yield;
 }
 if(g.round>=3&&p.tier<2&&p.board.length>=3&&p.gold>=f77Upgrade(p)){if(act({act:'tier'}))yield;}
 if(p.tier===2&&g.round>=12&&p.gold>=3&&p.board.length<p219Capacity(p)){
  const i=p.shop.findIndex(u=>p.board.filter(q=>q.lv===u.lv&&q.sh===u.sh&&q.co===u.co).length>=1);
  if(i>=0&&act({act:'buy',i})){f119AutoFuse(g,p);yield;}
 }
 if(!p.board.length&&p.gold>=3&&p.shop.length){if(act({act:'buy',i:0}))yield;}
 act({act:'ready'});
};
function hint(v){
 const p=v.me,n=f183Active(p.board,3).length;
 if(p.held&&p.gold>=f102Cost(p.held)&&p.board.length<p219Capacity(p))return 'Tap or drag your held recruit to enlist for '+f102Cost(p.held)+'g.';
 if(n<3&&p.gold>=3)return 'Tap a shop recruit to fill your army ('+n+'/3).';
 if(!n)return 'Recruit at least one shape before battling.';
 if(p.tier===1&&v.round>=3&&p.gold>=f77Upgrade(p))return 'Upgrade to Tier 2 to unlock Gold fusion.';
 if(p.tier===2&&p.board.some(u=>u.lv===2))return 'Gold recruit created! Keep three fighters deployed.';
 if(p.tier===2&&p.gold>=3)return 'Three same-color normal recruits can fuse into Gold at Tier 2.';
 if(n===3)return 'Your army is full. Arrange your shapes, then tap Ready.';
 return 'Tap Ready to battle. Recruit more shapes next round.';
}
const css=document.createElement('style');css.textContent=`
.a08-beginner .f91modes,.a08-beginner [data-command="flipteam"],.a08-beginner .f123auto,.a08-beginner .p218-coach{display:none!important}
.a08-beginner #f86summary{color:#e1f6be!important;font-size:clamp(11px,2vw,14px)!important;white-space:normal!important;line-height:1.2}
.a08-beginner .a08-beginner-hint{border-left:2px solid #9bc77b;padding-left:5px}
.a08-beginner [data-command="ready"]{border-color:#99d18b!important}
`;document.head.append(css);
f77Render=function(){
 const r=oldRender();if(!f77)return r;let v;try{v=f86View()}catch{return r;}if(!v?.settings?.beginner08)return r;
 const root=document.querySelector('.f86');if(!root)return r;root.classList.add('a08-beginner');
 if(v.phase==='recruit'){
  const sum=root.querySelector('#f86summary');if(sum){sum.textContent=hint(v);sum.classList.add('a08-beginner-hint');sum.setAttribute('aria-live','polite');}
  const t=root.querySelector('[data-command="tier"]');if(t&&v.me.tier>=2){t.disabled=true;t.textContent='Tier 2 · Max';}
  const title=document.querySelector('#panel>.top h2');if(title)title.textContent='Practice Arena';
 }
 return r;
};
window.FormationsBeginner={hint,isBeginner};
})();
