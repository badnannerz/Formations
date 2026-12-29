
// v3.14 — Sunny, a tactical companion. Uses only local board and public lastScout.
(()=>{
'use strict';
const pure=document.documentElement.dataset.ruleset==='pure';
if(!pure)return;
const mean=(b,fn)=>b.reduce((s,u)=>s+fn(u),0)/Math.max(1,b.length);
const escText=x=>esc(String(x??''));
const name=u=>`${u.lv===3?'Platinum ':u.lv===2?'Gold ':''}${F77_CO[u.co]} ${p245Name(u)}`;
const quips={heal:['A walking first-aid kit with teeth!','They brought snacks AND a medical degree.'],counter:['Spiky little porcupines!','Punching them is a two-way transaction.'],wall:['That is a wall wearing a hat.','A brick sandwich, extra bricks.'],splash:['Personal space? Never heard of it.','Splash zone! Keep your eyebrows.'],links:['Friendship is their secret weapon. Rude!','A very dangerous group hug.'],burst:['All gas, tiny brakes!','Bonk first, questions never.'],arcane:['Ooh, forbidden geometry!','Someone read the sparkly spellbook.'],mixed:['A mixed bag of bonks.','A little of everything, like my soup.'],empty:['The battlefield is suspiciously tidy.','A whole lot of very brave nothing.']};
function choose(arr,salt){return arr[Math.abs(Number(salt)||0)%arr.length]}
function face(mood='happy'){
 // Keep the original geometric Sunny silhouette and palette everywhere. Only facial expression changes.
 let svg=f86Sun().replace('<svg ',`<svg class="sun307-face" role="img" `).replace('aria-label="Sun shopkeeper"',`aria-label="Sunny, ${mood}"`);
 if(mood==='alert')svg=svg.replace('<path d="M44 57 Q50 62 56 57" fill="none" stroke="#765020" stroke-width="2" stroke-linecap="round"/>','<circle cx="50" cy="59" r="3.3" fill="#765020"/>');
 else if(mood==='excited')svg=svg.replace('<circle cx="41" cy="48" r="2.4" fill="#765020"/><circle cx="59" cy="48" r="2.4" fill="#765020"/><path d="M44 57 Q50 62 56 57" fill="none" stroke="#765020" stroke-width="2" stroke-linecap="round"/>','<path d="M37 49Q41 43 45 49M55 49Q59 43 63 49" fill="none" stroke="#765020" stroke-width="2" stroke-linecap="round"/><path d="M43 56Q50 60 57 56Q55 65 50 65Q45 65 43 56Z" fill="#765020"/>');
 return svg;
}
function describe(b){
 if(!b.length)return {b,power:0,kind:'empty',summary:'No deployed recruits yet.',profile:null,combo:null};
 const c=f77Combos(b,false,true),power=f99ArmyPower(b,c).total,t=f149Profile(b,c),p=p244Profile(b),n=b.length;
 const healing=mean(b,u=>Math.max(p241Vamp(u,b),p256Personal(u,P256_VAMP,p256White),u.co===21?p262Support(u,b).vamp:0));
 const counter=mean(b,u=>p256Black(u)+p253CounterAura(b,u)),def=mean(b,u=>p245Off(u)?0:1),links=mean(b,u=>f133Brown(u)||u.co===21?1:0);
 const tags=[['heal',Math.max(healing*3,(t.heal||0)*.72)],['counter',Math.max(counter*.9,(t.counter||0)*.65)],['wall',Math.max(def*.72,(t.tank||0)*.68,(t.armor||0)*.85)],['splash',(t.splash||0)*.7+mean(b,u=>p245Native(u)&&[7,9].includes(p241Corner(u))?1:0)*.45],['links',Math.max(links*.95,(t.buff||0)*.75)],['burst',(t.burst||0)*.6+mean(b,u=>p245Off(u)?1:0)*.3]].sort((a,z)=>z[1]-a[1]);
 const arc=c.groups.filter(g=>g.arcane),grand=c.groups.filter(g=>g.grand),forms=c.groups.filter(g=>g.name!=='Freestyle'&&!g.arcane).sort((a,z)=>f159Rank(z)-f159Rank(a)||z.ix.length-a.ix.length);
 const kind=tags[0][1]>=.42?tags[0][0]:arc.length?'arcane':'mixed';
 const labels={heal:'heals through damage',counter:'punishes attackers with retaliation',wall:'soaks hits behind tough recruits',splash:'hits several enemies at once',links:'shares powers between neighbors',burst:'hits hard and fast',arcane:'uses special Arcane powers',mixed:'mixes attack and defense'};
 let summary='Armor '+Math.round(p.armor)+' · '+Math.round(p.pen*100)+'% penetration; '+labels[kind]+'.';
 if(tags[1][1]>=.56&&tags[1][0]!==kind)summary+=' Also '+labels[tags[1][0]]+'.';
 const key=arc[0]?.name||grand[0]?.name||(forms[0]?f95Label(forms[0]):'');
 if(key)summary+=' '+key+(arc.length>1?' + '+(arc.length-1)+' more Arcane':'')+' active.';
 return {b,power,kind,summary,profile:p,combo:c,t,healing,counter,forms,arc};
}
function rivals(v){return (v.standings||[]).filter(x=>x.i!==f77.side&&x.hp>0&&x.lastScout?.board?.length).map(x=>({x,a:describe(f183Active(x.lastScout.board,v.settings.shapes))})).sort((a,b)=>b.a.power-a.a.power)}
function relative(a,rs,slots){
 if(!a.b.length)return 'Empty army — recruit a few brave little shapes!';
 if(a.b.length<slots)return `${a.b.length}/${slots} deployed — room to grow.`;
 if(!rs.length)return `Full army${a.arc.length?' with Arcane synergy':''}. No rival builds to compare yet.`;
 const median=rs.map(r=>r.a.power).sort((x,y)=>x-y)[Math.floor(rs.length/2)],ratio=a.power/Math.max(1,median);
 return ratio>=1.25?'Looking mighty! Above the revealed rivals.':ratio>=.9?'Looking solid! In the revealed pack.':'We are behind the revealed pack. Time for a glow-up!';
}
function standout(a,rs){if(!rs.length)return null;const top=rs[0],others=rs.slice(1).map(r=>r.a.power).sort((x,y)=>x-y);return top.a.power>Math.max(a.power*1.22,1)&&(!others.length||top.a.power>others[Math.floor(others.length/2)]*1.12)?top:null;}
function counterIdeas(a,v){
 if(!a.b.length)return [];
 const p=v.me,cap=p.tierCap??6,shapeCap=Math.min(10,([0,3,5,7,9,10,10][cap]||10)),can=c=>c<=shapeCap,ideas=[];
 const add=(key,text)=>{if(!ideas.some(x=>x.key===key))ideas.push({key,text})};
 const t=a.t||{},pr=a.profile;
 if(a.kind==='heal'||a.healing>.12){if(cap>=3)add('wound',(p.tier<3?'Black support (Tier 3+)':'Black support')+' to cut their healing');add('burst','Red Circles or Triangles to burst down a target');}
 if(a.kind==='counter'||a.counter>.45){if(cap>=3)add('guard',(p.tier<3?'White support (Tier 3+)':'White support')+' to protect against retaliation');add('splash',can(7)?'Blue Lightning Bolts for damage across the line':'Blue recruits for splash damage');}
 if(a.kind==='wall'||pr.armor>=22){add('pen',can(5)?'Pentagons for armor penetration':'Red Circles for focused damage');if(cap>=2)add('orange','Orange recruits for repeated hits and armor penetration');}
 if(a.kind==='links'||a.kind==='splash'||(t.support||0)>.5){add('splash',can(7)?'Blue Lightning Bolts to pressure the whole line':'Blue recruits for splash damage');if(can(4))add('square','Squares to shield and toughen your team');}
 if(a.kind==='burst'){if(can(4))add('square','Squares for extra health and armor');add('moon','Moons to protect nearby allies');if(cap>=3)add('heal',(p.tier<3?'White support (Tier 3+)':'White support')+' for sustain');}
 if(pr.pen<.20&&can(4))add('square','Squares for armor and health');
 if(pr.armor>=22)add('pen','Offensive shapes and multihits for armor penetration');
 if(can(3))add('triangle','Triangles next to your strongest damage dealers');if(cap>=2)add('splash','Blue or Purple splash damage');else add('splash','Blue splash damage');
 return ideas.slice(0,2).map(x=>x.text);
}
// Existing coach evaluates real legal board previews. A routine purchase or tier-up never lights Sunny.
function recommendation(v,a){
 const p=v.me;if(p.ready||p.auto)return null;
 const current=f99Hint(p),h=current?.text?current:f170Coach(p),raw=h?.text||'',gain=Number(raw.match(/est\. \+(\d+) power/)?.[1]||0),kind=raw.startsWith('Recommended: Move')?'move':raw.startsWith('Recommended: Buy')?'buy':raw.startsWith('Recommended: Sell')?'replace':'other';
 const fusion=/Auto-fusion/.test(raw),filled=a.b.length>=f183Limit(v.settings.shapes),ratio=gain/Math.max(1,a.power);
 const exceptional=raw.startsWith('Recommended:')&&['move','buy','replace'].includes(kind)&&gain>=Math.max(12,a.power*(kind==='move'?.12:fusion?.13:.20))&&(filled||fusion||kind==='move'&&a.b.length>=3);
 let text=raw.replace(/^Recommended: /,'').replace(/\s*\(\d+g; est\. \+\d+ power\)\./,m=>m.replace('; est.',' · estimated')).replace(/\b(?:wild|\d+) (?=Gold|Platinum)/g,'').replace(/(Gold|Platinum) at slot/g,'$1 at slot').replace(/\s(?:wild|\d+) at slot/g,' at slot');
 if(fusion)text+=' Confirm the fusion if prompted.';
 if(kind==='other'&&raw.startsWith('Goal:'))text='No big upgrade in sight. Keep your formation intact and look for matching recruits.';
 return {text,exceptional,gain,ratio,match:h.match};
}
const cache=new WeakMap();
function read(v){const d=f77;const key=JSON.stringify([v.id,v.round,v.me.gold,v.me.ready,v.me.auto,v.me.tier,v.me.board,v.me.shop,v.me.held,(v.standings||[]).map(x=>[x.i,x.hp,x.lastScout])]);let old=cache.get(d);if(old?.key===key)return old;const a=describe(f183Active(v.me.board,v.settings.shapes)),rs=rivals(v),top=standout(a,rs),r=recommendation(v,a);old={key,a,rs,top,r};cache.set(d,old);return old;}
function bubble(mood,text,extra=''){return `<div class="sun307-buddy">${face(mood)}<div class="sun307-speech"><b>Sunny</b><p>${escText(text)}</p>${extra}</div></div>`;}
function warning(top,v){const ideas=counterIdeas(top.a,v);return `${top.x.name} is looking particularly strong! Think about building ${ideas[0]||'a stronger formation'}${ideas[1]?' or '+ideas[1]:''}. ${choose(['Let’s rain on their parade!','We can out-geometrize that!','Time to put a dent in that swagger!'],v.round)}`;}
// Sunny's pocket coach: only the player's board, displayed shop/held offer, and previously revealed scouting.
const pocketRules=[
 ['Resonance · 1–1–1','Each matching shape gains up to 30% (3s) or 36% (5s) stronger native ability while teammates live.'],
 ['Alternating · 1–2–1','The middle recruit strengthens its own shape ability for each living follower.'],
 ['Ascending ladder · 1–2–3','The highest-corner recruit shares its shape ability with the others.'],
 ['Descending ladder · 3–2–1','The lowest-corner recruit borrows the others’ shape abilities.'],
 ['Pyramid · 2–4–6–4–2 (5s)','High middle shares outward; low middle receives each other shape’s ability.'],
 ['Arcane','One exact color-and-shape anchor plus two companion shapes; its special ability replaces the geometry bonus.'],
 ['Freestyle','No full pattern. Color and native shape abilities still work.']
];
const pocketShape=['','first-strike damage','nearby damage protection','damage aura','taunt and health','extra hits','life steal','chain lightning','damage sharing','ricochet','Last Light team guard'];
const shortName=u=>F77_CO[u.co]+' '+p245Name(u);
const nativeAbility=u=>f199Alt(u)?p245Desc(u).split(':')[0].toLowerCase():pocketShape[p241Corner(u)]||'shape ability';
const pocketActive=(b,n)=>f183Active(b,n);
function pocketFormation(board,n,settings={}){
 const b=pocketActive(board,n).map(u=>settings.arcane110===false?{...u,arcaneDisabled110:true}:u),seq=b.map(p241Corner).join('–'),c=f77Combos(b,false,true),arc=c.groups.find(g=>g.arcane),point=(i)=>shortName(b[i]);
 const result=(kind,title,detail)=>({kind,title,detail,seq,combo:c,arc});
 if(!b.length)return result('empty','No recruits','Fill your active slots first.');
 if(settings.speedMode||b.some(u=>u.speedMode)||P238_SPEED)return result('speed','Speed formation','Each shape uses its Speed initiative and attacks per cycle; modern shape-sharing bonuses do not apply here.');
 const local=hfLocalLadder(b,n,c);if(local){const cmd=local.members.at(-1),rate=Math.round(local.rate*100),ss=local.members.map(p241Corner),step=ss[1]-ss[0],front=ss[0]-step,back=ss.at(-1)+step,ext=[front,back].filter(x=>x>=1&&x<=10).map(x=>P245_NAMES[x][0]).join(' or ');return result('local-'+local.dir,local.size+'-piece '+(local.dir==='up'?'ascending':'descending')+' ladder',shortName(cmd)+(local.dir==='up'?' shares '+rate+'% of its '+nativeAbility(cmd)+' with the other ladder members.':' borrows '+rate+'% of each ladder follower’s shape ability.')+' '+(ext?'Look for '+ext+' to extend it.':'A full five-piece pattern has a stronger total payoff.'));}
 if(arc&&!hf94Visible(arc.key))return result('hidden','Special formation','Your recruits have an active special formation. Discover its details in the game.');
 if(arc){
  const desc=String(P261_ARC.find(d=>d[0]===arc.key)?.[6]||arc.detail||'').replace(/^(?:Lesser|Greater|Hidden) Arcane · /,'').split(/(?<=[.!?])\s+/)[0];
  return result('arcane',arc.name,point(arc.ix[0])+' is the anchor. '+(desc?desc+' ':'')+'Keep both companion shapes alive.');
 }
 if(b.length!==n)return result('partial','Building '+b.length+'/'+n,'Native abilities work now. Fill every slot to unlock a full pattern.');
 if(!hfFullEligible(b,n)||b.every(u=>f1025Off(u,'formation')))return result('free','Native abilities','This lineup does not qualify for a standard shared shape pattern.');
 const k=p195Type(b),m=(n-1)/2,last=n-1,share=n===5?'18%':'30%';
 if(k==='S')return result('same','Resonance',p245Name(b[0])+' recruits strengthen their own '+nativeAbility(b[0])+' by '+(n===5?'9%':'15%')+' per living ally (up to '+(n===5?'36%':'30%')+').');
 if(k==='A')return result('alt','Alternating',point(m)+' in the middle amplifies its '+nativeAbility(b[m])+' by '+share+' per living follower.');
 if(k==='U')return result('up','Ascending ladder',point(last)+' shares '+share+' of its '+nativeAbility(b[last])+' with each follower.');
 if(k==='D')return result('down','Descending ladder',point(last)+' borrows '+share+' of '+b.slice(0,last).map(u=>p245Name(u)+' '+nativeAbility(u)).join(' and ')+'.');
 if(n===5&&f148Shape(b.map(p241Corner))==='peak')return p241Corner(b[m])<p241Corner(b[0])?result('peak','Inverted Pyramid',point(m)+' borrows '+share+' of each other recruit’s native ability.'):result('peak','Pyramid',point(m)+' shares '+share+' of its '+nativeAbility(b[m])+' with all followers.');
 return result('free','Freestyle','No full shape pattern. Use a consistent corner step, matching shapes or alternating shapes.');
}
function pocketPlan(v){
 const p=v.me,n=f183Limit(v.settings.shapes),b=pocketActive(p.board,n),own=pocketFormation(p.board,n,v.settings);
 if(![3,5].includes(n)||p.ready||p.auto||v.phase!=='recruit'||own.kind==='speed'||v.settings.journey||v.settings.campaign||v.settings.modeTraining114||v.settings.beginner08)return {own,next:'Review your formation; recruiting actions are unavailable.',pivot:null};
 const gold=Number(p.gold)||0,offers=[...(p.shop||[]).filter(Boolean).map(u=>({u,held:false})),...(p.held?[{u:p.held,held:true}]:[])],options=[];
 const score=board=>{const active=pocketActive(board,n),form=pocketFormation(board,n,v.settings);if(form.kind==='hidden')return null;const base=f99ArmyPower(active,form.combo).total;return {form,power:base+(window.FormationsAI138?.hybridValue(active,{...p,combatSlots:n},[],base,form.combo)||0)};};
 const old=score(p.board),oldPower=old?.power||0;
 function add(board,text,cost,unit,kind){const test=score(board);if(!test||!old)return;if(own.arc&&!test.form.arc&&kind==='sell')return;
  if(kind==='sell'&&test.form.kind==='partial')return;
  const diff=test.power-oldPower,pattern=test.form.kind!==own.kind&&!['free','partial','empty'].includes(test.form.kind);
  if(kind==='buy'&&b.length<n||diff>1||pattern&&diff>=-1){options.push({text,cost,unit,kind,form:test.form,gain:diff,score:diff/(1+cost*.13)+(kind==='buy'&&b.length<n?1000:0)+(pattern?2:0)});}
 }
 if(b.length===p.board.length){
  for(let i=0;i<b.length;i++)for(let j=0;j<b.length;j++)if(i!==j){const test=b.slice();test.splice(j,0,test.splice(i,1)[0]);add(test,'Move '+shortName(b[i])+' from slot '+(i+1)+' to '+(j+1)+'.',0,null,'move');}
  for(const {u,held} of offers){const price=f102Cost(u),label=(held?'Buy held ':'Buy ')+name(u);
   if(b.length<n&&p.board.length<p219Capacity(p)&&gold>=price)for(let j=0;j<=b.length;j++){const test=b.slice();test.splice(j,0,u);add(test,label+' ('+price+'g)'+(j===b.length?'.':'; place in slot '+(j+1)+'.'),price,u,'buy');}
   if(b.length===n&&p.board.length>=n)for(let i=0;i<b.length;i++){if(b[i].lv!==1||u.lv<b[i].lv)continue;const net=Math.max(0,price-f106Sell(b[i]));if(gold<net)continue;const test=b.slice();test[i]=u;add(test,'Sell slot '+(i+1)+' '+shortName(b[i])+', then '+label.toLowerCase()+' ('+price+'g); place in slot '+(i+1)+'.',net,u,'sell');}
  }
 }
 options.sort((a,z)=>z.score-a.score);
 const best=options[0],next=best?best.text: b.length<n?'Fill open slots when you can afford a recruit.': Number.isFinite(f77Upgrade(p))&&gold>=f77Upgrade(p)?'Upgrade shop to Tier '+(p.tier+1)+' ('+f77Upgrade(p)+'g) for new options.':'Keep this team; no clear affordable upgrade is visible.';
 let why=best?(best.form.kind!==own.kind&&best.form.seq?best.form.title+' · '+best.form.seq+'. '+best.form.detail:best.unit?'Adds '+nativeAbility(best.unit)+'.':'Improves the estimated team power.'):'';
 // Public recorded opponent board only. Never use current secret recruiting state.
 const rival=(v.standings||[]).find(x=>x.i===v.other?.i&&x.i!==f77.side&&x.lastScout?.board?.length);
 let pivot=null;
 if(rival){const enemy=rival.lastScout.board,primary=enemy.filter(u=>u.co===1).length>enemy.length/2?'splash':enemy.filter(u=>u.co===3).length>enemy.length/2?'multi':enemy.filter(u=>u.co===0).length>enemy.length/2?'burst':null;
  const wants=u=>primary==='splash'?u.co===6||p241Corner(u)===8:primary==='multi'?u.co===7:primary==='burst'?u.co===8||p241Corner(u)===2:false;
  const counter=options.find(x=>x.unit&&wants(x.unit)&&x!==best);
  if(counter)pivot={text:counter.text,why:'Last revealed rival used mostly '+(primary==='multi'?'repeated strikes':primary==='burst'?'direct hits':'splash')+'. '+(primary==='multi'?'Black thorns punish repeat hits.':primary==='burst'?'Protection helps absorb burst.':'Splash protection or damage sharing helps.')};
 }
 if(!pivot){const alternate=options.find(x=>x!==best&&x.form.kind!==best?.form.kind&&!['partial','hidden'].includes(x.form.kind));if(alternate)pivot={text:alternate.text,why:alternate.form.title+' · '+alternate.form.seq+'. '+alternate.form.detail};}
 return {own,next,why,pivot,preview:best?.form.seq};
}
const colorRole=['Focused direct hits','Direct hits + splash','Repeated hits + small splash','Rapid multi-hit','Heavy blast + splash','Piercing barrage','Healing and collateral protection','Retaliation and follow-up resistance','Nearby protection and support','Retaliation + protection','Random primary in battle','Healing + protection','Healing + retaliation','Fast hits + small splash','Repeated splash waves','Concentrated burst','Wide splash','Heavy repeated strikes','Fast piercing barrage','Personal lifesteal and splash guard','Rapid strikes and retaliation','Splash + personal protection'];
const nativeText=['','Extra damage on the first hit, attacks early','Reduces nearby allies’ incoming damage','Boosts own and nearby allies’ damage','Taunts and increases nearby HP','Extra strikes, grants extra nearby hits','Lifesteal for self and nearby allies','Strikes chain to more enemies','Reduces own damage and absorbs nearby ally damage','First strike redirects into a burst on the weakest other enemy','Team defense increases as its own HP falls'];
const flipText=['','Personal mitigation','Bonus damage','Personal and adjacent shields','Bonus damage and penetration','Personal mitigation, follow-up protection','Personal lifesteal and damage','Personal mitigation and resistance','Damage, penetration and mitigation bypass','General and splash mitigation','Retaliation and follow-up protection for team'];
function pocketRoles(v,form){
 const n=f183Limit(v.settings.shapes),b=pocketActive(v.me.board,n).map(u=>({...u,h:u.h>0?u.h:1,arcaneDisabled110:v.settings.arcane110===false||u.arcaneDisabled110}));
 if(!b.length)return '';
 const c=f77Combos(b,false,true),opening=hfLadderOpening(b,n,hfGo4Opening(b,n,c));hfAssignFormation(b,n,opening);
 const byId=id=>b.find(u=>u.id===id),names=ids=>ids.map(byId).filter(Boolean).map(shortName).join(', '),speed=form.kind==='speed',pct=x=>Math.round(x*1000)/10;
 const rows=b.map((u,i)=>{
  const info=speed?null:hfVisualInfo(u),corner=p241Corner(u),role=speed?F77_ABILITY[u.sh]:f199Alt(u)?f205AltDetail(u):(p245Flip(u)?flipText[corner]:nativeText[corner])||'Native shape ability',details=[];
  if(info?.donors.length)details.push('Receives '+info.share+'% of '+info.donors.map(x=>x.name+' '+(byId(x.id)?nativeAbility(byId(x.id)):pocketShape[x.shape])).join(' + '));
  if(info?.kind==='uniform'&&info.amp)details.push('Own ability amplified '+info.amp+'% by living matching allies');
  if(info?.kind==='alternating'&&info.commander)details.push('Own ability amplified '+info.amp+'% by followers');
  if(info?.links.length&&['up','down','pyramid','pyramidin'].includes(info.kind))details.push('Shares '+info.share+'% with '+names(info.links));
  if(info?.kind==='alternating'&&info.links.length)details.push('Amplifies '+names(info.links));
  if(!speed){const damage=p241Aura(b,u,3,[.08,.16,.24],.40),guard=p241Aura(b,u,2,[.08,.14,.20],.50);if(damage>0)details.push('From nearby allies: +'+pct(damage)+'% damage');if(guard>0)details.push('From nearby allies: −'+pct(guard)+'% damage taken');}
  const arc=form.kind==='arcane'&&form.arc,anchor=arc&&arc.ix[0]===i;if(arc&&arc.ix.slice(1).includes(i))details.push('Keeps '+shortName(b[arc.ix[0]])+'’s Arcane active');
  return '<div class="sun89-unit"><b><i style="background:'+escText(F77_HEX[u.co])+'"></i>'+escText(shortName(u))+(info?.commander||anchor?' · Commander':'')+'</b><span>'+escText(role)+' · '+escText(colorRole[u.co]||'Color ability')+'</span>'+(details.length?'<small>'+escText(details.join(' · '))+'</small>':'')+'</div>';
 }).join('');
 const strategy={up:'Keep the highest-corner commander alive to preserve shared abilities.',down:'Protect your last recruit so it can use its teammates’ borrowed abilities.',alt:'Protect the center recruit and keep its followers alive.',same:'Keep matching shapes alive; all become stronger together.',peak:'A high center shares outward; an inverted low center receives each other shape’s native ability.',arcane:'Protect the anchor and its two companions.',hidden:'Keep your special formation’s recruits alive.',speed:'Combine timing, color roles and the visible Speed pattern.',partial:'Fill the remaining slots to unlock a formation.',free:'Use natural color and shape roles together, or build a clear pattern.'};
 return '<div class="sun89-current">'+rows+'</div><p class="sun89-strategy"><b>Game plan:</b> '+escText(strategy[form.kind]|| (form.kind.startsWith('local')?'Keep the local ladder together; its other recruit uses native abilities.':'Use your shape and color roles together.'))+'</p>';
}
// One cheap, local priority pass per meaningful recruit state, never a combat simulation.
const urgentState=new WeakMap(),urgentKey='formations:sunny-priority:v1';
let urgentSeen={match:null,ids:[]};try{const x=JSON.parse(FormationsSave.getItem(urgentKey)||'null');if(x&&Array.isArray(x.ids))urgentSeen=x;}catch{}
const urgencyEnabled=v=>v?.phase==='recruit'&&['cpu','online'].includes(f77?.mode)&&!v.me.ready&&!v.me.auto&&v.me.hp>0&&[3,5].includes(f183Limit(v.settings.shapes))&&!v.settings.journey&&!v.settings.campaign&&!v.settings.modeTraining114&&!v.settings.beginner08&&!v.settings.autoPractice105&&!P238_SPEED;
const urgencySignature=v=>JSON.stringify([v.id,v.round,v.me.tier,v.me.gold,v.me.ready,v.me.auto,v.me.board,v.me.shop,v.me.held,v.settings.arcane110,v.settings.fusion1020,v.settings.fusionEnabled1020]);
function urgentPlan(v){
 if(!urgencyEnabled(v))return null;
 const p=v.me,n=f183Limit(v.settings.shapes),b=pocketActive(p.board,n),own=pocketFormation(p.board,n,v.settings);if(b.length<2||own.kind==='hidden')return null;
 const old=f99ArmyPower(b,own.combo).total,choices=[];
 function consider(board,action,id,kind,cost=0){
  const active=pocketActive(board,n),form=pocketFormation(board,n,v.settings);if(!active.length||form.kind==='hidden'||own.arc&&!form.arc)return;
  const newPattern=form.kind!==own.kind&&!['free','partial','empty','hidden','speed'].includes(form.kind),newArcane=form.kind==='arcane'&&own.kind!=='arcane'&&active.length===n;if(!newArcane&&kind!=='fusion'&&(!newPattern||kind==='move'&&own.kind!=='free'))return;const gain=Math.round((f99ArmyPower(active,form.combo).total-old)*10)/10;
  let level=0,why='';
  if(newArcane){level=3;why='Completes '+form.title+'. '+form.detail;}
  else if(kind==='fusion'&&active.length===n&&gain>=Math.max(1,old*.15)){level=2;why='The legal evolution keeps a full active team and increases estimated power by '+gain+'.';}
  else if(kind==='move'&&newPattern&&own.kind==='free'&&gain>=Math.max(3,old*.02)){level=1;why=form.title+' · '+form.seq+'. '+form.detail+' Estimated power +'+gain+'.';}
  else if(kind==='buy'&&newPattern&&active.length===n&&gain>=Math.max(1,old*.18)){level=1;why='Completes '+form.title+' · '+form.seq+'. Estimated power +'+gain+'.';}
  if(level)choices.push({id:kind+':'+id+':'+form.kind+(form.arc?':'+form.arc.key:''),action,why,kind,level,gain,cost});
 }
 if(b.length===n&&p.board.length===b.length){
  for(let i=0;i<b.length;i++)for(let j=0;j<b.length;j++)if(i!==j){const trial=b.slice();trial.splice(j,0,trial.splice(i,1)[0]);consider(trial,'Move '+shortName(b[i])+' from slot '+(i+1)+' to '+(j+1)+'.',[b.map(x=>x.id),i,j].join('/'),'move');}
 }
 if(b.length===n-1&&p.board.length===b.length&&p.board.length<p219Capacity(p)){
  for(const {u,held} of [...(p.shop||[]).filter(Boolean).map(u=>({u,held:false})),...(p.held?[{u:p.held,held:true}]:[])]){const cost=f102Cost(u);if(p.gold<cost)continue;for(let j=0;j<=b.length;j++){const trial=b.slice();trial.splice(j,0,u);consider(trial,(held?'Buy held ':'Buy ')+name(u)+' ('+cost+'g), place in slot '+(j+1)+'.',u.id+'/'+j,'buy',cost);}}
 }
 if(v.settings.fusion1020!==false&&v.settings.fusionEnabled1020!==false&&!p.fusionDisabled1020&&window.p219Test?.preview){
  for(const e of window.p219Test.preview(p)){const offer=e.offer,i=p.board.findIndex(x=>offer.ids.includes(x.id));if(i<0)continue;const u={...e,id:e.id||p.board[i].id,reserve107:!!p.board[i].reserve107},trial=f80BoardAfter(p.board,i,offer.ids,u);consider(trial,'Fuse the three matching recruits into '+name(u)+' using Fusion ready.',offer.key,'fusion');}
 }
 choices.sort((a,b)=>b.level-a.level||b.gain-a.gain||a.cost-b.cost||a.id.localeCompare(b.id));return choices[0]||null;
}
function urgentAcknowledged(v,alert){return urgentSeen.match===v.id&&urgentSeen.ids.includes(alert.id);}
function urgentAcknowledge(v,alert){if(!alert)return;if(urgentSeen.match!==v.id)urgentSeen={match:v.id,ids:[]};if(!urgentSeen.ids.includes(alert.id)){urgentSeen.ids.push(alert.id);urgentSeen.ids=urgentSeen.ids.slice(-48);try{FormationsSave.setItem(urgentKey,JSON.stringify(urgentSeen));}catch{}}}
function urgentPaint(v,btn,advanced,alert){const loud=!!alert&&!urgentAcknowledged(v,alert);btn.classList.toggle('sun159-urgent',loud);btn.classList.toggle('sun159-motion',loud&&!!av.motion);btn.querySelector('small').textContent=loud?'✦ Big idea!':'Coach';btn.setAttribute('aria-label',loud?'Sunny: important recommendation':'Sunny: team summary and advice');btn.title=loud?alert.action:'Talk to Sunny';btn.onclick=()=>{urgentAcknowledge(v,alert);urgentPaint(v,btn,advanced,alert);openBuddy(f86View(),advanced,alert);};}
function scheduleUrgency(v,btn,advanced){if(!urgencyEnabled(v)||!f99Hint(v.me)?.text)return;const d=f77,key=urgencySignature(v),prior=urgentState.get(d);if(prior?.key===key){if(prior.done)urgentPaint(v,btn,advanced,prior.alert);return;}const pending={key,done:false,alert:null};urgentState.set(d,pending);const run=()=>{if(f77!==d||urgentState.get(d)!==pending)return;const now=f86View(),target=document.querySelector('.f91board .p280-keeper');if(!target||!urgencyEnabled(now)||urgencySignature(now)!==key||!f99Hint(now.me)?.text)return;pending.alert=urgentPlan(now);pending.done=true;urgentPaint(now,target,target.sun159Advanced||advanced,pending.alert);};if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:350});else setTimeout(run,60);}
function pocketVoice(form,v){const kind=form.kind;
 if(kind==='up'&&v.round%3===1)return 'Set phasers to bonkerize!';
 const lines={empty:'Tiny army, big dreams!',partial:'Room for another little buddy!',same:'Matching buddies, mightier bonks!',alt:'Middle buddy gets the spotlight!',up:'One big buddy, shared superpowers!',down:'Little commander, big borrowed bonks!',peak:'Look at that little geometry mountain!',arcane:'Ooh, sparkly spellbook time!',hidden:'Ooh, mysterious geometry!',free:'Freestyle! Every little shape still has a job.',speed:'Quick little buddies! Timing matters.'};
 return lines[kind]||(kind.startsWith('local')?'A ladder within a ladder! Nice.':'Let’s make those little angles count!');
}
function pocketMoveVoice(next){return /^Move/.test(next)?'Free geometry gymnastics!':/^Buy/.test(next)?'Ooh, a promising little recruit!':/^Sell/.test(next)?'One little swap could help!':/^Upgrade/.test(next)?'Time for a shop glow-up!':/^Keep/.test(next)?'No need to spend just to spend, buddy.':/^Fill/.test(next)?'Let’s fill those lonely slots!':'Let’s check our little army first.';}
function pocketBuddy(v,advanced,priority=null){
 const p=pocketPlan(v),rows=pocketRules.map(([a,b])=>'<div><b>'+escText(a)+'</b><span>'+escText(b)+'</span></div>').join('');
 const html='<section class="sun82"><header>'+face('happy')+'<div><h3>Sunny’s coach</h3><small>Round '+escText(v.round)+' · '+escText(v.me.gold)+'g</small></div></header><section><b>YOUR FORMATION</b><strong>'+escText(p.own.title)+(p.own.seq?' · '+escText(p.own.seq):'')+'</strong><p><b>'+escText(pocketVoice(p.own,v))+'</b> '+escText(p.own.detail)+'</p>'+pocketRoles(v,p.own)+'</section>'+(priority?'<section class="sun159-priority"><b>✦ BIG IDEA, BUDDY!</b><strong>'+escText(priority.action)+'</strong><p>'+escText(priority.why)+'</p></section>':'')+'<section><b>NEXT MOVE</b><small>'+escText(pocketMoveVoice(p.next))+'</small><strong>'+escText(p.next)+'</strong>'+(p.why?'<p>'+escText(p.why)+'</p>':'')+'</section>'+(p.pivot?'<section><b>ANOTHER OPTION</b><small>Another angle, buddy!</small><strong>'+escText(p.pivot.text)+'</strong><p>'+escText(p.pivot.why)+'</p></section>':'')+'<small>I only use your visible shop and revealed scouting. Estimated strength is not a win prediction.</small><details><summary>Formation cheat sheet</summary>'+rows+'<small>Equal corner steps of 1–4 work, including skips. In 5s, a contiguous 3- or 4-piece ladder shares 30% or 20% per link. Full five-piece patterns gain the extra payoff. Living links weaken as members fall.</small></details><div class="sun307-tools"><button type="button" data-sun-more>More of my advice &amp; settings</button><button type="button" data-sun-paths>Build Paths</button></div></section>';
 f159Clear();const panel=f86Dialog(html);if(!panel)return;panel.classList.add('p280-dialog','sun307-dialog');panel.querySelector('[data-sun-more]').onclick=advanced;panel.querySelector('[data-sun-paths]').onclick=()=>window.p218Test?.showPaths();
}
const pocketMode=v=>v?.phase==='recruit'&&[3,5].includes(f183Limit(v.settings.shapes));
function openBuddy(v,advanced,priority=null){if(pocketMode(v))return pocketBuddy(v,advanced,priority);const {a,rs,top,r}=read(v),slots=f183Limit(v.settings.shapes),q=choose(quips[a.kind],v.round+a.b.length),rating=relative(a,rs,slots);
 const html=bubble(r?.exceptional?'excited':top?'alert':'happy',q+' '+a.summary,`<p class="sun307-rating">${escText(rating)}</p><small>Estimated power ${Math.round(a.power)} · compared with last revealed builds, not a win prediction.</small>`)+(top?`<div class="sun307-warning"><b>⚠ Rival watch</b><p>${escText(warning(top,v))}</p></div>`:'')+(r?.text?`<div class="sun307-next ${r.exceptional?'sun307-big':''}"><b>${r.exceptional?'OHO! Big opportunity!':'A little shop talk'}</b><p>${escText(r.text)}</p></div>`:'')+`<div class="sun307-tools"><button type="button" data-sun-more>More of my advice &amp; settings</button><button type="button" data-sun-paths>Build Paths</button></div>`;
 f159Clear();const panel=f86Dialog(html+(window.FormationsLearning?.coach(v)||''));if(!panel)return;panel.classList.add('p280-dialog','sun307-dialog');panel.querySelector('[data-sun-more]').onclick=advanced;panel.querySelector('[data-sun-paths]').onclick=()=>window.p218Test?.showPaths();}
const scout=p217ScoutHTML;p217ScoutHTML=function(x,details=false){const html=scout(x,details);if(!details)return html;const v=f86View();if(!v||x.i===f77.side)return html;let advice;if(!x.lastScout?.board?.length){advice=bubble('happy',`My crystal ball is a potato! ${x.name} has no revealed army yet. Let's scout after a battle.`);}else{const a=describe(f183Active(x.lastScout.board,v.settings.shapes)),own=describe(f183Active(v.me.board,v.settings.shapes)),ideas=counterIdeas(a,v),strong=a.power>own.power*1.22;advice=bubble(strong?'alert':'happy',`${x.name}${strong?' is looking particularly strong!':' — here’s the scoop.'} ${choose(quips[a.kind],v.round+x.i)} ${a.summary}`,`<p><b>Try:</b> ${escText(ideas.join(' or '))}.</p><small>Last revealed build · Round ${Number(x.lastScout.round)||0}</small>`);}f159Clear();const tier=html.indexOf('</p>',html.indexOf('p305-scout-tier'));const pos=tier>=0?tier+4:html.indexOf('</h3>')+5;return pos>0?html.slice(0,pos)+advice+html.slice(pos):advice+html;};
const render=f77Render;f77Render=function(){render();const v=f77&&f86View(),root=document.querySelector('.f91board'),btn=root?.querySelector('.p280-keeper');if(!btn||v?.phase!=='recruit'||f77.mode==='spectator')return;const advanced=btn.onclick;const puzzle=root.classList.contains('j298-workshop');const on=!!f99Hint(v.me)?.text;let data=null;if(on&&!puzzle&&!pocketMode(v))data=read(v);const big=!!data?.r?.exceptional;
 btn.classList.add('sun307-button');btn.classList.toggle('sun307-glow',big);btn.innerHTML=face(big?'excited':data?.top?'alert':'happy')+`<b>Sunny</b><small>${big?'✦ Great idea!':data?.top?'Rival watch':'Coach'}</small>`;btn.setAttribute('aria-label',big?'Sunny: exceptional recommendation':'Sunny: team summary and advice');btn.title=big?'Sunny has a big opportunity for you':'Talk to Sunny';btn.sun159Advanced=advanced;btn.onclick=()=>openBuddy(f86View(),advanced);if(pocketMode(v)&&!puzzle&&on)scheduleUrgency(v,btn,advanced);if(!big)root.querySelectorAll('.f99wanted').forEach(e=>e.classList.remove('f99wanted'));};
const css=document.createElement('style');css.textContent='@keyframes sun159-seesaw{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}@keyframes sun159-amber{0%,100%{box-shadow:0 0 4px #f5b24b66}50%{box-shadow:0 0 13px #ffca6eb0}}html[data-ruleset=pure] .sun307-button.sun159-urgent{border-color:#ffc66a!important;background:#654629!important;color:#fff2cd!important;box-shadow:0 0 7px #ffbd58a0}.sun159-urgent.sun159-motion{animation:sun159-amber 1.8s ease-in-out infinite}.sun159-urgent.sun159-motion .sun307-face{transform-origin:center;animation:sun159-seesaw 1.8s ease-in-out infinite}.sun159-priority{border:1px solid #d3a257!important;background:#513d25!important}.sun159-priority b{color:#ffdc95!important}@media(prefers-reduced-motion:reduce){.sun159-urgent,.sun159-urgent .sun307-face{animation:none!important}}.sun89-current{display:grid;gap:5px;margin-top:7px}.sun89-unit{display:grid;gap:2px;padding:7px 8px;border:1px solid #8a785740;background:#28261e80;border-radius:7px}.sun89-unit b{font-size:12px!important;color:#f8e9c7!important}.sun89-unit i{display:inline-block;width:9px;height:9px;border:1px solid #ead9b8;border-radius:50%;margin-right:5px}.sun89-unit span,.sun89-unit small{font-size:11px!important;line-height:1.35!important}.sun89-strategy{margin-top:8px!important}';document.head.append(css);
window.sun307Test={urgentPlan,urgencySignature,pocketRoles,describe,counterIdeas,standout,relative,recommendation,read,face,pocketPlan,pocketFormation,pocketRules};
})();
