/* Opt-in, ephemeral presentation trial. Native Bounty tactical rules; no storage or progression. */
(()=>{
'use strict';
const T=window.FormationsBountyTactics219,K=window.FormationsBountyClasses222;
const copy=v=>JSON.parse(JSON.stringify(v)), names=['','Circle','Moon','Triangle','Square','Pentagon','Hexagon','Lightning','Octagon','Ninja Star','Star'],files=['','circle','moon','triangle','square','pentagon','hexagon','lightning','octagon','ninja','star'],flips=['','ring','lens','inverted-triangle','diamond','shield','three-point-star','heptagon','four-point-star','crown','decagon'], colors={Red:'#ef7162',Yellow:'#ffe082',Blue:'#7fc9ff',Green:'#99db8e',Purple:'#d3a2ff',White:'#fff4d4'};
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const pt=i=>[280+(i%7-Math.floor(i/7))*37,48+(i%7+Math.floor(i/7))*20], diamond=(x,y)=>[x,y-20,x+37,y,x,y+20,x-37,y].join(' ');
let dlg,m,selected,skill,aim,busy=false,runToken=0,notice='',fx=null;
function fresh(){
 const party=[{shape:3,color:'Red'},{shape:4,color:'Yellow'},{shape:6,color:'Blue'}].map((u,i)=>({...u,rosterId:i+1,fusionGrade:1,kingdomHP:1}));
 const enemies=[{shape:1,color:'Red'},{shape:5,color:'Yellow'},{shape:2,color:'Blue'}].map(u=>({...u,fusionGrade:1}));
 return T.make(37219,0,0,party,enemies,true);
}
function reset(){runToken++;m=fresh();selected=null;skill=null;aim=null;fx=null;busy=false;notice='Select a recruit to see legal movement.';render();}
const label=u=>u.color+' '+(u.flipped229?flips[u.shape].replace(/-/g,' '):names[u.shape]);
const hp=u=>Math.max(0,Math.ceil(K.stats(u).hp*u.hp));
function svg(){
 const u=T.find(m,selected), legal=!busy&&u&&!u.spent&&!T.outcome(m),moves=legal&&!skill?T.moves(m,u):[], attack=legal&&!skill?T.targets(m,u).map(v=>v.tile):[], opts=legal&&skill?T.activeOptions(m,u).find(v=>v.id===skill):null;
 const path=legal&&aim!==null&&moves.includes(aim)?T.movePath(m,u,aim):[];
 const defs=['grass','path','flowers','paving','rock'].map(t=>'<pattern id="iso-'+t+'" width="1" height="1" patternUnits="objectBoundingBox" viewBox="0 0 64 64" preserveAspectRatio="none"><image href="assets/bounty-pixel/tiles/'+t+'.png" width="64" height="64"/></pattern>').join('');
 let tiles='',sprites='';
 for(let i=0;i<49;i++){
  const [x,y]=pt(i),wall=m.walls.includes(i),v=T.cell(m,i),chosen=selected===v?.id,kind=wall?'rock':i%9===0?'flowers':i%7===3?'path':'grass';
  const cl=chosen?'selected':opts?.targets.includes(i)||attack.includes(i)?'target':moves.includes(i)?'move':'';
  tiles+='<g data-tile="'+i+'" role="button" tabindex="0" aria-label="'+esc(v?label(v):wall?'Blocked tile':moves.includes(i)?'Move to tile '+i:'Tile '+i)+'"><polygon points="'+diamond(x,y)+'" fill="url(#iso-'+kind+')" stroke="#1c382e" stroke-width="1.5"/><polygon class="iso-highlight '+cl+'" points="'+diamond(x,y)+'"/>'+ (wall?'<image pointer-events="none" href="assets/bounty-pixel/tiles/tree.png" x="'+(x-24)+'" y="'+(y-33)+'" width="48" height="42"/>':'')+'</g>';
 }
 for(const v of T.live(m).sort((a,b)=>{const pa=pt(a.tile),pb=pt(b.tile);return pa[1]-pb[1]||a.id-b.id;})){
  const [x,y]=pt(v.tile), c=colors[v.color]||'#eee',team=v.side?'#d76159':'#67d8bd',asset='assets/bounty-pixel/'+(v.flipped229?'flipped/'+flips[v.shape]:'sprites/'+files[v.shape])+'.png';
  sprites+='<g data-unit="'+v.id+'" data-tile="'+v.tile+'" role="button" tabindex="0" aria-label="'+esc(label(v)+' '+hp(v)+' HP')+'" transform="translate('+x+' '+y+')"><ellipse cy="8" rx="22" ry="10" fill="#101b1d99" stroke="'+team+'" stroke-width="'+(selected===v.id?3:1.5)+'"/><g class="iso-figure" pointer-events="none"><image href="'+asset+'" x="-28" y="-45" width="56" height="56"/><circle cx="21" cy="-12" r="4" fill="'+c+'" stroke="#17221b"/><rect x="-18" y="-45" width="36" height="5" rx="2" fill="#17221b"/><rect x="-17" y="-44" width="'+(34*v.hp)+'" height="3" fill="'+team+'"/>'+(v.spent?'<text x="0" y="15" fill="#eee" text-anchor="middle" font-size="9">✓</text>':'')+'</g><ellipse cy="-8" rx="16" ry="13" fill="transparent"/></g>';
 }
 const route=path.length?'<polyline points="'+[u.tile,...path].map(i=>pt(i).join(',')).join(' ')+'" stroke="#ecf6ba" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round" fill="none" pointer-events="none"/>':'';
 const feedback=fx?.labels?.map(l=>{const [x,y]=pt(l.tile);return '<text class="iso-float" x="'+x+'" y="'+(y-50)+'" fill="'+(l.amount>0?'#a8ffae':'#ffd1a2')+'" font-size="18" font-weight="bold" text-anchor="middle">'+esc((l.amount>0?'+':'')+Math.round(l.amount*10)/10)+'</text>';}).join('')||'';
 return '<svg viewBox="0 0 560 330" aria-label="Isometric tactical board" class="iso-board"><defs>'+defs+'</defs><path d="M21 168 280 308 539 168 539 177 280 317 21 177Z" fill="#634a2f" stroke="#211f18" stroke-width="2"/><path d="M21 168 280 308 280 317 21 177Z" fill="#413b2a" opacity=".8"/><polygon points="280,28 539,168 280,308 21,168" fill="#162e28" stroke="#a9915f" stroke-width="5"/>'+tiles+route+sprites+feedback+'</svg>';
}
function render(){
 if(!dlg)return;const u=T.find(m,selected),win=T.outcome(m),opts=u&&!busy&&!win?T.activeOptions(m,u):[],target=aim===null?null:T.cell(m,aim),fo=u&&target&&target.side!==u.side&&!skill?T.forecast(m,u,target):null,reach=u&&!skill?T.moves(m,u):[],route=aim!==null&&reach.includes(aim)?T.movePath(m,u,aim):[];
 dlg.querySelector('.iso-board-slot').innerHTML=svg();
 dlg.querySelector('.iso-controls').innerHTML='<div class="iso-topline"><b>Round '+m.turn+'</b><span>'+T.live(m,0).length+' allies · '+T.live(m,1).length+' foes</span></div><div class="iso-notice" role="status">'+esc(win?(win==='won'?'Victory!':'Trial defeated.') :busy?'Resolving…':notice)+'</div>'+(u?'<div class="iso-info"><strong>'+esc(label(u))+'</strong><small>HP '+hp(u)+'/'+K.stats(u).hp+' · MP '+(u.active233?.mp??0)+' · Move '+K.move(u)+' · Range '+K.range(u)+(u.spent?' · Acted':'')+'</small></div>':'<small>Blue bases are allies; red bases are enemies.</small>')+(fo?'<small class="iso-preview">'+fo.result.flat().map(r=>{const v=T.find(m,r.id);return esc(label(v))+' '+hp(v)+' → '+Math.ceil(r.hp*K.stats(v).hp)+' HP';}).join(' · ')+'</small>':'')+(route.length?'<button data-do="move">Move '+route.length+' steps</button>':'')+(fo?'<button data-do="attack">Confirm attack</button>':'')+(skill&&aim!==null&&opts.find(v=>v.id===skill)?.targets.includes(aim)?'<button data-do="cast">Cast '+esc(opts.find(v=>v.id===skill).label)+'</button>':'')+(u&&!u.spent&&!win?'<div class="iso-skills">'+opts.map(o=>'<button data-skill="'+esc(o.id)+'" '+(!o.targets.length||busy?'disabled':'')+' aria-pressed="'+(skill===o.id)+'" title="'+esc(o.description)+'">'+esc(o.label)+' · '+o.cost+' MP</button>').join('')+'<button data-do="brace" '+(busy?'disabled':'')+'>Brace</button></div>':'')+'<button class="iso-end" data-do="end" '+(busy||win?'disabled':'')+'>End turn</button>';
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('quiet-motion');
async function replay(after,trace){
 busy=true;aim=null;skill=null;const ticket=++runToken;
 for(const step of trace){if(!dlg||ticket!==runToken)return;
  m=copy(step.before);fx=null;render();
  if(step.kind==='move'){
   for(const tile of step.steps||[]){const a=T.find(m,step.id);if(!a)break;const from=pt(a.tile),to=pt(tile),el=dlg.querySelector('[data-unit="'+a.id+'"] .iso-figure');if(el&&!reduced()){el.animate([{transform:'translate(0,0)'},{transform:'translate('+ (to[0]-from[0])+'px,'+(to[1]-from[1])+'px)'}],{duration:145,fill:'forwards'});await sleep(145);}if(!dlg||ticket!==runToken)return;a.tile=tile;render();}
  }else if(step.packet){
   for(const e of step.packet.events||[]){if(!dlg||ticket!==runToken)return;const a=T.find(m,e.actor),b=T.find(m,e.target);if(!a||!b)continue;const [ax,ay]=pt(a.tile),[bx,by]=pt(b.tile),el=dlg.querySelector('[data-unit="'+a.id+'"] .iso-figure');
    if(el&&!reduced()&&a.id!==b.id){el.animate([{transform:'translate(0,0)'},{transform:'translate('+((bx-ax)*.20)+'px,'+((by-ay)*.20)+'px)'},{transform:'translate(0,0)'}],{duration:170});await sleep(95);}
    if(!dlg||ticket!==runToken)return;const labels=[];for(const [v,newHP] of [[b,e.hp],[a,e.actorHP]])if(Number.isFinite(newHP)){const d=(newHP-v.hp)*K.stats(v).hp;if(Math.abs(d)>.001)labels.push({tile:v.tile,amount:d});v.hp=newHP;}fx={labels};render();await sleep(reduced()?40:190);
   }
  }
  if(!dlg||ticket!==runToken)return;m=copy(step.after);render();
 }
 if(!dlg||ticket!==runToken)return;m=after;fx=null;busy=false;if(T.find(m,selected)?.hp<=0)selected=null;notice=m.log;render();
}
function tile(i){
 if(busy||T.outcome(m))return;const u=T.find(m,selected),v=T.cell(m,i);
 if(skill&&u&&T.activeOptions(m,u).find(o=>o.id===skill)?.targets.includes(i)){aim=i;notice='Confirm skill on highlighted target.';}
 else if(v?.side===0){selected=v.id;skill=null;aim=null;notice='Choose a highlighted move or attack.';}
 else if(u&&T.moves(m,u).includes(i)){aim=i;skill=null;notice='Confirm highlighted movement path.';}
 else if(u&&v&&T.targets(m,u).some(t=>t.id===v.id)){aim=i;skill=null;notice='Confirm one exchange.';}
 else {aim=null;notice='That tile is not a legal target.';}
 render();
}
function click(e){
 const b=e.target.closest('[data-do],[data-skill],[data-tile]');if(!b)return;
 if(b.dataset.tile!==undefined)return tile(Number(b.dataset.tile));
 if(b.dataset.do==='exit')return close();if(b.dataset.do==='restart')return reset();if(busy||T.outcome(m))return;
 if(b.dataset.skill){skill=skill===b.dataset.skill?null:b.dataset.skill;aim=null;notice=skill?'Choose a highlighted skill target.':'Choose a move or attack.';render();return;}
 const before=copy(m),after=copy(m),u=T.find(after,selected),kind=b.dataset.do;let packet,steps;
 if(kind==='end'){const trace=[];T.enemyTurn(after,row=>trace.push(row));return replay(after,trace);}
 if(!u||u.spent)return;
 if(kind==='move'){steps=T.movePath(after,u,aim);if(!T.move(after,u.id,aim))return;}
 else if(kind==='attack'){packet=T.attack(after,u.id,T.cell(after,aim)?.id);if(!packet)return;}
 else if(kind==='cast'){packet=T.active(after,u.id,skill,aim);if(!packet)return;}
 else if(kind==='brace'){packet=T.wait(after,u.id);if(!packet)return;}
 else return;
 replay(after,[{kind:kind==='move'?'move':'attack',id:u.id,before,after,steps,packet:typeof packet==='object'?packet:null}]);
}
function close(){runToken++;if(!dlg)return;const old=dlg;dlg=null;old.close();old.remove();}
function open(){if(dlg)return;dlg=document.createElement('dialog');dlg.className='iso-trial372';dlg.innerHTML='<style>.iso-trial372{box-sizing:border-box;position:fixed;inset:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;padding:max(7px,env(safe-area-inset-top)) max(7px,env(safe-area-inset-right)) max(7px,env(safe-area-inset-bottom)) max(7px,env(safe-area-inset-left));background:#14221f;color:#eee5ce;border:0;overflow:auto;font:14px system-ui}.iso-trial372::backdrop{background:#101b17}.iso-trial372 button{font:inherit;min-height:36px;color:#f5ecd2;background:#2c4435;border:1px solid #927f52;border-radius:5px;padding:5px 8px;cursor:pointer}.iso-trial372 button:disabled{opacity:.45}.iso-trial372 button[aria-pressed=true]{background:#6b7742}.iso-head{display:flex;align-items:center;gap:8px;margin-bottom:4px}.iso-head strong{font-size:16px;flex:1}.iso-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:6px}.iso-board-slot{min-width:0;align-self:center}.iso-board{width:100%;height:auto;display:block;max-height:55dvh;image-rendering:pixelated;touch-action:manipulation;user-select:none}.iso-board [data-tile]{cursor:pointer}.iso-highlight{fill:transparent;pointer-events:none}.iso-highlight.move{fill:#42cf8d55;stroke:#83ffc9;stroke-width:2}.iso-highlight.target{fill:#ee543a55;stroke:#ffad80;stroke-width:2.5}.iso-highlight.selected{fill:#ffe1a733;stroke:#ffe1a7;stroke-width:2.5}.iso-controls{min-width:0;display:flex;flex-direction:column;gap:6px;padding:8px;border:1px solid #5e795f;background:#1b3029;overflow:auto}.iso-topline{display:flex;justify-content:space-between;gap:6px}.iso-info{display:flex;flex-direction:column;gap:3px}.iso-skills{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.iso-notice{color:#e7cf8a;min-height:18px}.iso-preview{color:#a4e2d3}.iso-end{margin-top:auto}.iso-float{paint-order:stroke;stroke:#201810;stroke-width:3;pointer-events:none;animation:isoRise .3s ease-out both}@keyframes isoRise{from{opacity:.6;transform:translateY(7px)}to{opacity:1;transform:translateY(-5px)}}@media(orientation:landscape) and (min-width:650px){.iso-trial372{display:grid;grid-template-rows:auto minmax(0,1fr);overflow:hidden}.iso-layout{grid-template-columns:minmax(0,1fr) minmax(216px,30%);min-height:0}.iso-board{max-height:calc(100dvh - 60px)}.iso-controls{min-height:0}}@media(orientation:portrait){.iso-trial372 button{min-height:44px}.iso-controls{gap:9px;padding:10px}}@media(prefers-reduced-motion:reduce){.iso-float{animation:none}}</style><header class="iso-head"><strong>Isometric Trial <small>· No rewards or save</small></strong><button data-do="restart">Restart</button><button data-do="exit">Exit</button></header><div class="iso-layout"><div class="iso-board-slot"></div><section class="iso-controls" aria-label="Tactical controls"></section></div>';document.body.append(dlg);dlg.addEventListener('click',click);dlg.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.tile!==undefined){e.preventDefault();tile(Number(e.target.dataset.tile));}});dlg.addEventListener('cancel',e=>{e.preventDefault();close();});dlg.showModal();reset();}
window.FormationsIsoTrial372=Object.freeze({open,close});
})();
