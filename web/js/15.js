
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
 let summary=(p.mix>=.70?'Mostly physical':p.mix<=.30?'Mostly magical':'Mixed damage')+'; '+labels[kind]+'.';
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
 if(a.kind==='wall'||pr.pr-pr.mr>8||pr.mr-pr.pr>8){if(pr.pr>pr.mr+7)add('magic','Triangles or Moons for magic damage against physical armor');else if(pr.mr>pr.pr+7)add('physical',can(5)?'Physical Pentagons to punch through magic-heavy defense':'Red Circles for physical damage');else add('pen',can(5)?'Pentagons for physical armor penetration':'Red Circles for focused damage');if(cap>=2)add('orange','Orange recruits for repeated hits and physical penetration');}
 if(a.kind==='links'||a.kind==='splash'||(t.support||0)>.5){add('splash',can(7)?'Blue Lightning Bolts to pressure the whole line':'Blue recruits for splash damage');if(can(4))add('square','Squares to shield and toughen your team');}
 if(a.kind==='burst'){if(pr.mix>=.65&&can(4))add('physicaldef','Squares for physical armor and extra health');else if(pr.mix<=.35)add('magicdef','Moons for magic resistance and nearby armor');else if(can(4))add('square','Squares for extra health and protection');if(cap>=3&&pr.mix<.65)add('heal',(p.tier<3?'White support (Tier 3+)':'White support')+' for sustain');}
 if(pr.mix>=.70&&can(4))add('physicaldef','Squares for physical resistance');if(pr.mix<=.30)add('magicdef','Moons for magic resistance');
 if(pr.pr>pr.mr+6)add('magic','Triangles for magic damage');else if(pr.mr>pr.pr+6)add('physical','Circles for physical damage');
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
function openBuddy(v,advanced){const {a,rs,top,r}=read(v),slots=f183Limit(v.settings.shapes),q=choose(quips[a.kind],v.round+a.b.length),rating=relative(a,rs,slots);
 const html=bubble(r?.exceptional?'excited':top?'alert':'happy',q+' '+a.summary,`<p class="sun307-rating">${escText(rating)}</p><small>Estimated power ${Math.round(a.power)} · compared with last revealed builds, not a win prediction.</small>`)+(top?`<div class="sun307-warning"><b>⚠ Rival watch</b><p>${escText(warning(top,v))}</p></div>`:'')+(r?.text?`<div class="sun307-next ${r.exceptional?'sun307-big':''}"><b>${r.exceptional?'OHO! Big opportunity!':'A little shop talk'}</b><p>${escText(r.text)}</p></div>`:'')+`<div class="sun307-tools"><button type="button" data-sun-more>Detailed advice &amp; settings</button><button type="button" data-sun-paths>Build Paths</button></div>`;
 f159Clear();const panel=f86Dialog(html);if(!panel)return;panel.classList.add('p280-dialog','sun307-dialog');panel.querySelector('[data-sun-more]').onclick=advanced;panel.querySelector('[data-sun-paths]').onclick=()=>window.p218Test?.showPaths();}
const scout=p217ScoutHTML;p217ScoutHTML=function(x,details=false){const html=scout(x,details);if(!details)return html;const v=f86View();if(!v||x.i===f77.side)return html;let advice;if(!x.lastScout?.board?.length){advice=bubble('happy',`My crystal ball is a potato! ${x.name} has no revealed army yet. Let's scout after a battle.`);}else{const a=describe(f183Active(x.lastScout.board,v.settings.shapes)),own=describe(f183Active(v.me.board,v.settings.shapes)),ideas=counterIdeas(a,v),strong=a.power>own.power*1.22;advice=bubble(strong?'alert':'happy',`${x.name}${strong?' is looking particularly strong!':' — here’s the scoop.'} ${choose(quips[a.kind],v.round+x.i)} ${a.summary}`,`<p><b>Try:</b> ${escText(ideas.join(' or '))}.</p><small>Last revealed build · Round ${Number(x.lastScout.round)||0}</small>`);}f159Clear();const tier=html.indexOf('</p>',html.indexOf('p305-scout-tier'));const pos=tier>=0?tier+4:html.indexOf('</h3>')+5;return pos>0?html.slice(0,pos)+advice+html.slice(pos):advice+html;};
const render=f77Render;f77Render=function(){render();const v=f77&&f86View(),root=document.querySelector('.f91board'),btn=root?.querySelector('.p280-keeper');if(!btn||v?.phase!=='recruit')return;const advanced=btn.onclick;const puzzle=root.classList.contains('j298-workshop');const on=!!f99Hint(v.me)?.text;let data=null;if(on&&!puzzle)data=read(v);const big=!!data?.r?.exceptional;
 btn.classList.add('sun307-button');btn.classList.toggle('sun307-glow',big);btn.innerHTML=face(big?'excited':data?.top?'alert':'happy')+`<b>Sunny</b><small>${big?'✦ Great idea!':data?.top?'Rival watch':'Your buddy'}</small>`;btn.setAttribute('aria-label',big?'Sunny: exceptional recommendation':'Sunny: team summary and advice');btn.title=big?'Sunny has a big opportunity for you':'Talk to Sunny';btn.onclick=()=>openBuddy(f86View(),advanced);if(!big)root.querySelectorAll('.f99wanted').forEach(e=>e.classList.remove('f99wanted'));};
window.sun307Test={describe,counterIdeas,standout,relative,recommendation,read,face};
})();
