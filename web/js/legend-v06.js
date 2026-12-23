// Formations v0.6 — illustrated, reusable Arena Legend. No gameplay changes.
(()=>{
'use strict';
const seenKey='formations:legend:seen:v1';
let seen=false,dialog=null,index=0,previousFocus=null;
try{seen=localStorage.getItem(seenKey)==='1';}catch(_){}
const unit=(s,c,l=1,flip=false)=>({...f171Unit(s,c,1,l),flip245:flip});
const art=(items)=>'<div class="f06l-art">'+items.map(x=>{
 if(typeof x==='string')return '<span class="f06l-symbol">'+x+'</span>';
 const [s,c,l=1,caption='',flip=false]=x,u=unit(s,c,l,flip);
 return '<div class="f06l-unit"><div class="f06l-shape rank-'+l+'">'+f77Shape(u)+'</div><b>'+esc(caption||p245Name(u))+'</b><small>'+esc(F77_CO[c]+(l>1?' · '+['','Normal','Gold','Platinum'][l]:''))+'</small></div>';
}).join('')+'</div>';
const table=(headers,rows)=>'<div class="f06l-tablewrap"><table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
// The active match takes precedence over menu preferences (including online guests).
const modeNames={architects:'Architects',tertiary:'Tertiary',support:'Support',wild:'Wild'};
function context(requested){
 const v=f77?f86View():null,live=v?.settings?.arenaMode110,api=window.FormationsArena110;
 const mode=live||requested||api?.readMode()||'wild',preset=api?.presets[mode];
 const groups=f1035Groups(live?v.settings.colorGroups1035:(preset?.groups??window.FormationsColorPool?.read()));
 return {mode,live:!!live,groups,settings:live?v.settings:{},player:live?v.me:{progression113:mode==='architects'?1:0},architects:live?v.settings.architects06!==false:mode==='architects'||mode==='wild'&&(document.querySelector('[data-a06-toggle]')?.checked??true),fusion:live?v.settings.fusionEnabled1020!==false:mode!=='wild'||(document.querySelector('[aria-label="Enable fusion in Arena"]')?.checked??true)};
}
const allowed=(ctx,c)=>f1035Allowed({colorGroups1035:ctx.groups},c);
function recipeRows(ctx){
 const direct=allowed(ctx,8)&&(ctx.mode==='support'||ctx.mode==='wild'&&!allowed(ctx,2));
 const rows=F87_COLORS.filter(r=>r.every(c=>allowed(ctx,c))).map(([a,b,c])=>({ingredients:[a,b],result:c}));
 if(direct)rows.push({ingredients:[0,3,1],result:8,trio:true});
 return rows.sort((a,b)=>a.result-b.result);
}
const dot=c=>`<span class="f55-dot" style="--swatch:${F77_HEX[c]}" aria-hidden="true"></span>`;
const named=c=>`<span class="f55-color">${dot(c)}${esc(F77_CO[c])}</span>`;
function recipeHTML(ctx){
 const rows=recipeRows(ctx),groups=[['Secondary recipes',rows.filter(r=>[2,4,5].includes(r.result))],['Tertiary recipes',rows.filter(r=>r.result>=13&&r.result<=18)],['Support recipes',rows.filter(r=>[8,9,11,12,19,20,21].includes(r.result))]];
 return '<p>Use <b>Merge → Color</b> to combine ingredients without adding their corner counts. The recipe consumes the ingredients; select the recruit whose shape you want to keep (the higher evolution takes priority).</p>'+groups.filter(([,r])=>r.length).map(([title,r])=>'<h3>'+title+'</h3>'+r.map(q=>'<div class="f55-recipe">'+q.ingredients.map(named).join('<span aria-hidden="true">+</span>')+'<span aria-hidden="true">→</span>'+named(q.result)+(q.trio?'<small>Craft Brown · same evolution</small>':'')+'</div>').join('')).join('')+(rows.length?'':'<p>No color recipes are available with this color pool.</p>')+(ctx.mode==='tertiary'?'<p>Tertiaries are craftable and can also appear rarely in the shop from Tier 4.</p>':ctx.mode==='wild'&&allowed(ctx,13)?'<p>Tertiaries are craftable in Wild.</p>':'')+(rows.some(r=>r.trio)?'<p>Craft Brown uses the dedicated three-primary crafting action: 2g / 6g / 12g for Normal / Gold / Platinum.</p>':'');
}
function colorHTML(ctx){
 const roles=window.FormationsColorRoles?.roles||{};
 const families=F1035_GROUPS.filter(([k])=>ctx.groups.includes(k));
 return '<p>Each color has a native combat role. Matching or alternating colors alone grants no generic bonus in standard Arena. Tap a recruit for the full ability details.</p>'+families.map(([,title,cs])=>'<h3>'+esc(title)+'</h3><div class="f55-color-grid">'+cs.map(c=>'<div>'+named(c)+'<small>'+esc(roles[c]||F91_MOVES[c])+'</small></div>').join('')+'</div>').join('')+'<p><b>Natural counterplay:</b> Direct burst, multihit and splash interact with guards and formation abilities. No hidden color matchup damage multipliers.</p>'+(allowed(ctx,6)?'<p><b>Support counterplay:</b> White guards and restores health lost to splash; Black thorns punish repeated hits; Brown fortification is stronger against heavy strikes and decays on follow-up hits. Vampirism heals from direct damage only. Guards do not guarantee victory.</p>':'')+(allowed(ctx,9)?'<p>Umbral is vulnerable to splash; Spectral is vulnerable to follow-up hits. No color-specific weakness multiplier.</p>':'');
}
function makePages(ctx){
 const example=allowed(ctx,8)?8:1, n=ctx.settings.shapes||3;
 const pages=[
 {title:'Build · Adapt · Survive',tag:'Basics',body:()=>'<p>Spend your round gold to recruit and craft your army. Press <b>Battle</b> to fight automatically. Losing costs Arena health; the last surviving army wins.</p>'+art([[4,0],[7,3],[10,1]])+'<p>Scout opponents and balance strong individual recruits with formation synergy.</p>'},
 {title:'Army and economy',tag:'Basics',body:()=>'<p>Deploy '+(ctx.live?n:'3 or 5')+' fighting recruits. The four extra slots are a crafting bench; they do not fight. Buy and reorder recruits to build your formation.</p><p>Normal recruits cost 3g; direct Gold recruits cost 5g. Refresh costs 1g. Freeze preserves shop stock for next round. Unspent gold does not carry over.</p><p>Tier up to unlock new stock on the next refresh or round. Use <b>ⓘ Unlocks</b> in Arena for the current tier details.</p>'},
 {title:'Shape identity',tag:'Combat',body:()=>'<p>Lower-corner shapes act earlier. Higher-corner shapes scale more strongly when evolved. Each shape has a native ability; tap a recruit to inspect it.</p>'+art([[1,0],[2,1],[3,3],[4,0],[5,1]])+art([[6,3],[7,0],[8,1],[9,3],[10,0]])+(ctx.architects?'<p>Parity, when selected as your Architect, can flip one recruit without changing its original shape identity: even shapes gain attack at the cost of HP, odd shapes gain HP at the cost of attack.</p>':'')},
 {title:'Color roles & counters',tag:'Colors',body:()=>colorHTML(ctx)},
 ...(recipeRows(ctx).length?[{title:'Color recipes',tag:'Crafting',body:()=>recipeHTML(ctx)}]:[]),
 {title:'Crafting',tag:'Crafting',body:()=>'<p>Merge compatible recruits to combine corners or use a color recipe. Add and Trim change corner counts; splitting requires even corners, an eligible recruit and space. Red, Yellow, Blue, White and Black can split into their own color once, except primary-color Moons. Primary Moons and both pieces from a same-color split show ×; merging, evolution and recoloring do not reset this limit. Composite colors still split into ingredients; Rainbow cannot split or merge corners. A color merge keeps the first recruit’s shape and evolution, and consumes the second recruit: Rainbow donor resets color; a colored donor binds a Rainbow. Rainbow rolls a primary color each battle (Refraction: enabled color and +15% attack). Shop donors cost their purchase price in addition to crafting fees. The crafting toolbar shows available prices.</p><p>Circle First Strike boosts the entire first attack action by 20/30/40% damage, including splash, multihit and inherited collateral. Its later attacks are normal. Same-type shape auras add from living sources, including inherited auras. Edge recruits affect adjacent allies fully and the next ally at half strength; middle recruits affect immediate neighbors. Moon protection caps at 50%, Guardian interception at 65%, and incoming Triangle damage at 40%.</p>'+art([[2,0],'+',[3,0],'→',[5,0]])+'<p>Gold crafting unlocks at T3; Platinum crafting at T5.</p>'},
 ...(ctx.fusion?[{title:'Gold and Platinum',tag:'Evolution',body:()=>art([[1,0],[1,0],[1,0],'→',[1,0,2]])+art([[1,0,2],[1,0,2],[1,0,2],'→',[1,0,3]])+'<p>Three recruits with matching shape, color and evolution can fuse anywhere in your inventory. '+(allowed(ctx,10)?'Rainbow can fill a missing color slot if its shape matches. ':'')+'Confirm fusion or keep the recruits separate. Gold fusion unlocks at <b>T'+f113FusionTier(ctx.player,2)+'</b>; Platinum at <b>T'+f113FusionTier(ctx.player,3)+'</b>.</p>'}]:[]),
 {title:'Shape formations',tag:'Formations',body:()=>'<p>Matching shapes strengthen their native powers through Resonance. Alternating shapes amplify the central commander. Ladders use consistent corner steps, including skips.</p>'+art([[4,0],[4,1],[4,3]])+art([[2,0],[4,1],[6,3]])+'<p>Ascending ladders spread the commander’s ability outward; descending ladders concentrate abilities toward the commander.</p>'+(ctx.live&&n===3?'':'<p>Five-recruit formations can also form pyramids.</p>')},
 {title:'Arcane formations',tag:'Formations',body:()=>{const d=P261_ARC.find(x=>!x[7]&&allowed(ctx,x[2]));return '<p>Arcane formations require a specific anchor color and shape with two companion shapes. Keep the required members deployed. Selected Greater recipes grant their anchor extra starting stats and stronger ability rates; inspect the recipe for details. Use <b>Arcane</b> in Arena for recipes available in this mode.</p>'+(d?art([[d[4],0,1,'Companion'],[d[3],d[2],1,'Anchor'],[d[5],1,1,'Companion']]):'');}},
 {title:'Combat and counterplay',tag:'Battle',body:()=>'<p>Attack timing, armor, penetration, shields, splash and targeting matter. Ordinary recruits do not retaliate; only explicit Thorns powers deal reactive damage. Scout the rival and inspect recruits to understand their abilities.</p>'+art([[4,example,1,'Protect'],[5,0,1,'Damage'],[6,1,1,'Splash']])},
 ...(ctx.architects?[{title:'Architects',tag:'Architect powers',body:()=>'<p>Choose one Architect for the match. Powers specialize in Recruitment, Crafting, Formation or Combat. Active powers have their own gold costs and unlock tiers; most are usable once per round. Passive powers work automatically.</p><p>Tap your Architect portrait to see the exact power, cost and available targets.</p>'}]:[])
 ];return pages;
}
let ctx=null,pages=[];
const css=String.raw`
#f06-legend{box-sizing:border-box;width:min(620px,calc(100vw - 24px));max-width:calc(100vw - 24px);max-height:calc(100dvh - 24px);margin:auto;padding:0;background:#101f1a;color:#e6f0e8;color-scheme:dark;border:1px solid #567462;border-radius:10px;box-shadow:0 16px 48px #0009;font-family:var(--f12-body,system-ui,sans-serif);overflow:hidden}
#f06-legend::backdrop{background:#030908d9}
#f06-legend .f06l-shell{display:flex;flex-direction:column;max-height:calc(100dvh - 26px);min-height:0}
#f06-legend header,#f06-legend footer{display:flex;align-items:center;gap:8px;padding:10px 14px;background:#0a1712;color:#dfece2}
#f06-legend header b{font:600 17px var(--f12-heading,Georgia,serif);letter-spacing:.08em;color:#e7ce95}
#f06-legend header small{font-size:12px;color:#b6cbbd}
#f06-legend button{font:600 14px system-ui;color:#e6f0e8;background:#1b3529;border:1px solid #567462;border-radius:7px;min-height:44px;padding:8px 12px;cursor:pointer}
#f06-legend [data-next]{background:#284b36;border-color:#87b48a;color:#f1ffe7}
#f06-legend button:disabled{opacity:.4;cursor:default}
#f06-legend :is(button,select):focus-visible{outline:2px solid #a4d69f;outline-offset:2px}
#f06-legend .f06l-body{min-height:0;overflow:auto;padding:12px 18px 15px;overscroll-behavior:contain;background:radial-gradient(ellipse at 85% 0%,#1c3024,#101f1a 65%)}
#f06-legend h2{font:600 clamp(21px,4.6vw,29px)/1.15 var(--f12-heading,Georgia,serif);margin:0 0 10px;color:#e7ce95}
#f06-legend p{font-size:clamp(14px,3.6vw,17px);line-height:1.48;margin:7px 0 12px;color:#c6d8cc}
#f06-legend p b{color:#f1e1b9}
#f06-legend .f06l-art{display:flex;align-items:center;justify-content:center;gap:clamp(4px,1.6vw,13px);margin:8px 0 12px;flex-wrap:wrap}
#f06-legend .f06l-unit{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:42px;max-width:105px;text-align:center}
#f06-legend .f06l-unit b{font-size:clamp(10px,2.8vw,13px);line-height:1.15;color:#e6f0e8}
#f06-legend .f06l-unit small{font-size:10px;color:#b6cbbd}
#f06-legend .f06l-shape{display:grid;place-items:center;background:#26382f;border:1px solid #567462;border-radius:7px;padding:5px;width:clamp(42px,12vw,67px);height:clamp(42px,12vw,67px);box-sizing:border-box}
#f06-legend .f06l-shape svg{display:block;width:100%;height:100%;filter:drop-shadow(0 0 1px #b6cbbd77)}
#f06-legend .rank-2{border:3px solid #d2b365}#f06-legend .rank-3{border:3px solid #a1c6d3}
#f06-legend .f06l-symbol{font-weight:800;color:#e7ce95;font-size:22px}
#f06-legend .f06l-tablewrap{overflow-x:auto;border:1px solid #567462;border-radius:6px}
#f06-legend table{width:100%;border-collapse:collapse;font:14px system-ui;color:#d6e3d8;background:#0d1b15}
#f06-legend th,#f06-legend td{text-align:left;padding:7px;border-bottom:1px solid #385346}
#f06-legend th{background:#213a2b;color:#e7ce95;font-size:12px}
#f06-legend footer{justify-content:space-between;flex-wrap:wrap;border-top:1px solid #385346}
#f06-legend select{font:14px system-ui;background:#13271d;color:#e6f0e8;border:1px solid #567462;max-width:100%;min-height:44px;border-radius:5px;padding:3px}
#f06-legend .f06l-count{font-size:12px;white-space:nowrap;color:#b6cbbd}
#f06-legend .f06l-progress{height:4px;background:#283d31}
#f06-legend .f06l-progress i{display:block;background:#bfa76d;height:100%}
#f06-legend .f06l-links button{margin:5px 0}
#f06-legend .f55-recipe{display:flex;flex-wrap:wrap;align-items:center;gap:5px 7px;padding:7px 0;border-bottom:1px solid #385346;font-size:clamp(12px,3.4vw,15px)}
#f06-legend .f55-color{display:inline-flex;align-items:center;gap:4px;font-weight:650;color:#eef4ef;white-space:nowrap}
#f06-legend .f55-dot{width:12px;height:12px;border-radius:50%;background:var(--swatch);border:1px solid #e6f0e899;flex:none}
#f06-legend .f55-recipe small{flex-basis:100%;color:#b6cbbd}
#f06-legend .f55-color-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:5px}
#f06-legend .f55-color-grid>div{display:grid;gap:3px;padding:6px;border:1px solid #385346;border-radius:5px;min-width:0}
#f06-legend .f55-color-grid small{color:#b6cbbd;font-size:12px}
#f06-legend .f55-mode-picker{display:flex;gap:8px;align-items:center;padding:4px 14px;background:#101f1a;font-size:12px}
#f06-legend header{flex-wrap:wrap}#f06-legend header b{font-size:14px}#f06-legend footer [data-f55-topic]{flex:1;min-width:0}

@media(orientation:landscape) and (max-height:450px){#f06-legend header,#f06-legend footer{padding:5px 10px}#f06-legend .f06l-body{padding:8px 14px}#f06-legend h2{font-size:21px}#f06-legend p{font-size:14px;margin:5px 0}#f06-legend .f06l-art{margin:5px 0}#f06-legend .f06l-shape{width:42px;height:42px}}
`;
function markSeen(){seen=true;try{localStorage.setItem(seenKey,'1')}catch(_){}}
function draw(){
 if(!dialog)return;const p=pages[index],main=dialog.querySelector('.f06l-body');
 main.innerHTML='<h2 id="f06l-title">'+p.title+'</h2>'+p.body();main.scrollTop=0;
 dialog.querySelector('[data-tag]').textContent=p.tag;
 dialog.querySelector('[data-count]').textContent=(index+1)+' / '+pages.length;
 dialog.querySelector('[data-progress]').style.width=((index+1)/pages.length*100)+'%';
 dialog.querySelector('[data-prev]').disabled=index===0;
 dialog.querySelector('[data-next]').textContent=index===pages.length-1?'Done':'Next →';
 dialog.querySelector('[data-f55-topic]').value=String(index);
 main.querySelector('[data-full-guide]')?.addEventListener('click',()=>{dialog.close();f171Open();});
}
function open(start=0,first=false,requested){
 if(dialog)return;ctx=context(requested);pages=makePages(ctx);if(typeof start==='string')start=Math.max(0,pages.findIndex(p=>p.title===start));index=Math.max(0,Math.min(pages.length-1,start));previousFocus=document.activeElement;
 const d=document.createElement('dialog');dialog=d;d.id='f06-legend';d.setAttribute('aria-labelledby','f06l-title');
 d.innerHTML='<style>'+css+'</style><div class="f06l-shell"><header><b>'+esc(modeNames[ctx.mode]||'Arena')+' LEGEND</b><small data-tag></small><span style="flex:1"></span><button data-close aria-label="Close Legend">✕</button></header>'+(ctx.live?'':'<label class="f55-mode-picker">Arena mode <select data-f55-mode aria-label="Legend Arena mode">'+Object.entries(modeNames).map(([k,n])=>'<option value="'+k+'" '+(ctx.mode===k?'selected':'')+'>'+n+'</option>').join('')+'</select></label>')+'<div class="f06l-progress"><i data-progress></i></div><div class="f06l-body"></div><footer><button data-prev aria-label="Previous page">← Back</button><select data-f55-topic aria-label="Jump to Legend topic">'+pages.map((p,i)=>'<option value="'+i+'">'+(i+1)+'. '+p.title+'</option>').join('')+'</select><span class="f06l-count" data-count></span><button data-next>Next →</button></footer></div>';
 document.body.append(d);draw();
 d.querySelector('[data-prev]').onclick=()=>{if(index>0){index--;draw();}};
 d.querySelector('[data-next]').onclick=()=>{if(index===pages.length-1)d.close();else{index++;draw();}};
 d.querySelector('[data-close]').onclick=()=>d.close();
 d.querySelector('[data-f55-topic]').onchange=e=>{index=+e.target.value;draw();};
 const switcher=d.querySelector('[data-f55-mode]');if(switcher)switcher.onchange=e=>{ctx=context(e.target.value);pages=makePages(ctx);index=0;d.querySelector('header b').textContent=modeNames[ctx.mode]+' LEGEND';d.querySelector('[data-f55-topic]').innerHTML=pages.map((p,i)=>'<option value="'+i+'">'+(i+1)+'. '+p.title+'</option>').join('');draw();};
 d.addEventListener('keydown',e=>{e.stopPropagation();if(e.target.tagName==='SELECT')return;if(e.key==='ArrowRight'){e.preventDefault();if(index<pages.length-1){index++;draw();}}if(e.key==='ArrowLeft'){e.preventDefault();if(index>0){index--;draw();}}});
 d.addEventListener('close',()=>{if(first)markSeen();d.remove();dialog=null;window.dispatchEvent(new Event('formations-legend-closed'));if(!document.querySelector('#fg171')&&previousFocus?.isConnected)previousFocus.focus({preventScroll:true});},{once:true});
 d.showModal();if(first)markSeen();d.querySelector('[data-next]').focus({preventScroll:true});
}
function button(parent,cls=''){if(!parent||parent.querySelector('[data-f06-legend]'))return;const b=document.createElement('button');b.type='button';b.dataset.f06Legend='';b.className=cls;b.textContent='Legend';b.title='Illustrated quick guide';b.onclick=()=>open();parent.append(b);}
function decorate(){button(document.querySelector('.r315-home'),'r315-link');button(document.querySelector('.r315-menu [aria-label="Arena"] .r315-actions'),'r315-link');button(document.querySelector('.r315-menu [aria-label="Collection"] .r315-actions'),'r315-link');}
const title=f77Title;f77Title=function(){const r=title();decorate();return r;};
const render=f77Render;f77Render=function(){const r=render();if(!f77)return r;let v;try{v=f86View()}catch(_){return r;}if(!v||v.settings?.journey||v.settings?.campaign||v.settings?.tutorial08!=null||v.settings?.beginner08)return r;const bar=document.querySelector('#panel .top');button(bar);/* Legend is opt-in. */return r;};
decorate();
window.FormationsLegend={open,openColors:()=>open(recipeRows(context()).length?'Color recipes':'Color roles & counters'),get topics(){return makePages(context()).map(x=>x.title)},isSeen:()=>seen};
})();
