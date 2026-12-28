
// v3.14 — Sunny's journey narration and battle report. Read-only statistics, no combat changes.
(()=>{
'use strict';
const pure=document.documentElement.dataset.ruleset==='pure';if(!pure)return;
const name=u=>`${u.lv===3?'Platinum ':u.lv===2?'Gold ':''}${F77_CO[u.co]} ${p245Name(u)}`;
const num=x=>Math.round(x||0).toLocaleString();
const snap=u=>({id:u.id,sh:u.sh,co:u.co,lv:u.lv,n:u.n,a:u.a,h:u.h,flip245:!!u.flip245,taunt:u.taunt});
const copy=b=>b.map(snap);
const power=b=>b.length?Math.round(f99ArmyPower(b,f77Combos(b,false,true)).total):0;
const earned=()=>window.run309Earned?.()||[];
const career=()=>window.run309Career?.()||null;
function careerState(d,v,before){const now=career();if(!now)return;let c=d.run309Career;if(!c||c.id!==v.id){c=d.run309Career=(d.mode==='cpu'&&v.me.run309Career?.id===v.id?v.me.run309Career:{id:v.id,start:before||now,roundStart:before||now,round:v.round,lastGain:0,lastLevel:0});}for(const k of ['start','roundStart'])if(c[k]&&Number.isFinite(c[k].x)&&window.run343CareerRank)c[k]={...c[k],...window.run343CareerRank(c[k].x)};if(v.round!==c.round){c.round=v.round;c.roundStart=before||now;}if(v.phase==='battle'||v.phase==='over'||v.me.hp<=0){c.lastGain=Math.max(0,now.x-c.roundStart.x);c.lastLevel=Math.max(0,now.lv-c.roundStart.lv);}c.now=now;if(d.mode==='cpu'&&f77Host())v.me.run309Career=c;}
function levelPanel(d,final){const v=f86View();if(v?.settings?.beginner08||v?.settings?.autoPractice105||v?.settings?.modeTraining114||v?.settings?.tutorial08!=null)return '<section class="run309-level"><b>Practice · No career rewards</b></section>';const c=d.run309Career,n=c?.now||career();if(!n)return '';const gain=final?Math.max(0,n.x-(c?.start.x??n.x)):c?.lastGain||0,levels=final?Math.max(0,n.lv-(c?.start.lv??n.lv)):c?.lastLevel||0;return `<section class="run309-level ${levels?'run309-levelup':''}"><div><b>✦ LEVEL ${n.lv} · ${esc(n.title)}</b><b>${levels?'LEVEL UP! +'+levels+' · ':''}+${num(gain)} XP ${final?'this run':'this battle'}</b></div><div class="run309-xp" role="progressbar" aria-label="Career XP toward next level" aria-valuenow="${n.remaining}" aria-valuemax="${n.need}"><i style="width:${Math.max(0,Math.min(100,100*n.remaining/n.need))}%"></i></div><small>${n.capped?'Maximum level reached':`${num(n.remaining)} / ${num(n.need)} XP to Lv ${n.lv+1}`} · ${num(n.x)} total XP</small></section>`;}
const face=m=>window.sun307Test?.face(m)||f86Sun();
const text=(m,t,cls='')=>`<div class="run309-speech ${cls}">${face(m)}<div><b>Sunny</b><p>${esc(t)}</p></div></div>`;
const intro=[
'Welcome to Seedling Grove! Tiny shapes, big dreams. Let’s grow our first little army!',
'Chromatic Woods! The trees are practically wearing rainbow pajamas. Time to mix some colors!',
'Ironroot Mountains! Rocks, armor and glorious bonks. Keep your little geometry buddies safe!',
'Confluence Valley! Five shapes, one big adventure. Stick together and ride the current!',
'Astral Marsh! Ooooh, spooky sparkles. Hybrid supports make a rather excellent supernatural sandwich.',
'Gilded Citadel! Everything is shiny! Spend wisely and make those evolutions count.',
'Shattered Expanse! Seven shapes, floating islands and absolutely no safety rails. Onward!',
'The Eternal Root! Look how far we’ve come, buddy. One last adventure beneath that magnificent tree!'];
const winLines=['Look at us! Certified geometric troublemakers!','That was a beautiful bonk-fest!','Victory tastes like sunshine and tiny victory biscuits.','We just put the fun in fundamental geometry!','Bonkerization complete, buddy!'];
const lossLines=['Oof! Even the sun has cloudy days. We can rebuild!','A little dent in the plan, not in our friendship.','Well, that was a spectacular lesson in what NOT to do.'];
const drawLines=['A tie! Two armies, one awkward group hug.','Nobody wins the bonk contest today. Let’s try a new angle!'];
const line=(out,round)=>{const a=out==='win'?winLines:out==='loss'?lossLines:drawLines;return a[(round||1)%a.length]};
// Called once for each real human combat; actual HP damage is credited inside hit().
window.run309Record=(g,side,local,r,w)=>{
 const p=g.p[side],b=f183Active(p.board,g.settings.shapes),old=p.run309||{rounds:0,wins:0,losses:0,draws:0,awards:[]};
 if(old.last?.round===g.round)return;
 const score=power(b),out=w<0?'draw':w===local?'win':'loss',damage=r.run309Damage?.[local]||{};
 const totals=((g.run309Totals??={})[side]??={});
 for(const u of b){const d=damage[u.id]||0;if(d>0){const t=totals[u.id]??={damage:0,unit:snap(u)};t.damage+=d;t.unit=snap(u);}}
 const top=Object.values(totals).sort((a,z)=>z.damage-a.damage)[0]||old.mvp||null;
 const roundMVP=b.map(u=>({unit:snap(u),damage:damage[u.id]||0})).filter(x=>x.damage>0).sort((a,z)=>z.damage-a.damage)[0]||null;
 const last={round:g.round,power:score,board:copy(b),out,damage:Object.values(damage).reduce((a,v)=>a+v,0),mvp:roundMVP,title:r.frames?.[0]?.event?.titles?.[local]||''};
 p.run309={...old,rounds:old.rounds+1,wins:old.wins+Number(out==='win'),losses:old.losses+Number(out==='loss'),draws:old.draws+Number(out==='draw'),best:!old.best||score>old.best.power?last:old.best,last,mvp:top};
};
function awardState(d,v,before){const now=earned();if(d.run309AwardId!==v.id){d.run309AwardId=v.id;d.run309Awards=null;d.run309Known=null;}if(!d.run309Awards)d.run309Awards=(v.me.run309?.awards||[]).slice();const known=d.run309Known||before;const newNames=now.filter(x=>!known.includes(x));d.run309Known=now;d.run309Awards=[...new Set([...d.run309Awards,...newNames])];if(f77Host()&&v.me.run309)v.me.run309.awards=d.run309Awards.slice();}
function lineup(b){return `<div class="run309-army">${(b||[]).map((u,i)=>`<span title="${esc(name(u))}">${f77Shape({...u,id:'r309_'+i})}<small>${u.lv===3?'PLAT':u.lv===2?'GOLD':''}</small></span>`).join('')||'<small>No deployed army recorded.</small>'}</div>`;}
function report(v,d,final=false){const a=v.me.run309,aw=d.run309Awards||a?.awards||[],last=a?.last,best=a?.best,m=final?a?.mvp:last?.mvp;
 if(!a)return `<section class="run309-report">${text('happy',final?'Adventure complete! No combat statistics were recorded for this encounter.':'No combat statistics yet.')}${levelPanel(d,final)}${aw.length?`<p>✦ ${aw.map(esc).join(' · ')}</p>`:''}</section>`;
 const out=final?(v.champion===d.side?'win':'loss'):last.out;
 return `<section class="run309-report"><div class="run309-heading"><div><small>${final?'RUN COMPLETE':'ROUND '+last.round+' · BATTLE REPORT'}</small><h2>${final?'Your adventure in numbers':last.out==='win'?'Victory!':last.out==='draw'?'Draw!':'Defeat'}</h2></div><b>${a.wins}W · ${a.losses}L · ${a.draws}D</b></div>${text(out==='win'?'excited':out==='loss'?'alert':'happy',line(out,v.round))}${levelPanel(d,final)}<div class="run309-grid"><div><small>HIGHEST POWER</small><strong>${num(best.power)}</strong><small>Round ${best.round} · estimated</small></div><div><small>${final?'RUN MVP':'BATTLE MVP'}</small>${m?`<div class="run309-mvp">${f77Shape({...m.unit,id:'r309_mvp'})}<div><b>${esc(name(m.unit))}</b><small>${num(m.damage)} HP damage</small></div></div>`:'<b>No damage recorded</b>'}</div><div><small>BEST DEPLOYED ARMY · R${best.round}</small>${lineup(best.board)}<small>${esc(best.title)}</small></div><div><small>ACHIEVEMENTS THIS RUN</small>${aw.length?`<div class="run309-ach">${aw.map(t=>`<span>✦ ${esc(t)}</span>`).join('')}</div>`:'<span>No new career achievements yet.</span>'}</div></div><small class="run309-note">MVP measures credited enemy HP damage, including retaliation and collateral; power is an estimate. Support contributions are not ranked by this award.${final?'':' Run records carry forward.'}</small></section>`;
}
// Manual CPU battles pause at the report. Auto and online retain their original pacing.
window.run309AfterReplay=(d,v,el,advance)=>{
 if(!v?.me?.run309||v.result?.watching||v.me.run309.last?.round!==v.round||!el)return false;
 if(d.mode==='cpu'&&!v.me.auto){const r=document.createElement('div');r.className='run309-round';r.innerHTML=report(v,d)+`<button class="primary run309-continue">${v.champion!=null?'View final results':'Continue ›'}</button>`;el.querySelector('.f78result')?.remove();el.append(r);r.querySelector('button').onclick=()=>{r.querySelector('button').disabled=true;advance()};r.scrollIntoView({block:'nearest'});return true;}
 return false;
};
const dismissed=new Set();
window.run309Narrate=(root,area,key,msg)=>{
 if(!root||dismissed.has(key))return;
 dismissed.add(key);
 window.r337Narrate?.(root,key,text('happy',msg||intro[area-1]));
};
const render=f77Render;f77Render=function(){const d=f77,before=earned(),xpBefore=career();render();if(!d||f77!==d)return;const v=f86View();if(!v)return;awardState(d,v,before);careerState(d,v,xpBefore);
 if(v.phase==='over'||(v.phase==='recruit'&&v.me.hp<=0)){const root=document.querySelector('.j294-detail,.f86menu .card,.f86menu:has(#f89exit)');if(root&&!root.querySelector('.run309-report')){const h=document.createElement('div');h.innerHTML=report(v,d,true);root.prepend(h.firstElementChild);}return;}
 if(v.phase==='recruit'&&v.me.run309?.last){const bar=document.querySelector('.f91board .f86summary')||document.querySelector('.f89head');if(bar&&!bar.querySelector('.run309-review')){const btn=document.createElement('button');btn.type='button';btn.className='run309-review';btn.textContent='✦ Last battle';btn.onclick=()=>{document.querySelector('.run309-dialog')?.remove();const pop=document.createElement('div');pop.className='run309-dialog';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Last battle report');pop.innerHTML='<div>'+report(v,d)+'<button type="button" class="run309-continue">Close</button></div>';document.body.append(pop);pop.querySelector('button').onclick=()=>pop.remove();pop.onclick=e=>{if(e.target===pop)pop.remove()};};bar.append(btn);}}
 if(v.phase==='recruit'&&v.settings.journey){const j=window.p294Journey,e=[...(j?.encounters||[]),...(j?.endSpecs||[])].find(x=>x.id===v.settings.journey),a=e?.area||1,root=document.querySelector('.j294-match');if(v.round===1&&e)window.run309Narrate(root,a,'enc:'+v.id,`${e.champion?'Big boss time, buddy! ':e.buildPuzzle?'Put on your imaginary crafting hat! ':''}${e.intro||e.lesson||e.name+' — let’s do this!'}`);}
};
window.run309Test={power,report,earned};
})();
