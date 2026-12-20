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
const pages=[
 {title:'Build · Adapt · Survive',tag:'The objective',body:()=>'<p>Build a formation, spend your round gold, then press <b>Battle</b>. Your recruits fight automatically. Losing battles costs Arena health; the last surviving army wins.</p>'+art([[4,0],[7,3],[10,1]])+'<p>Choose between growing a powerful individual recruit and building a coordinated army. Both can work.</p>'},
 {title:'Army and crafting bench',tag:'Recruitment',body:()=>'<p>The first 3, 5 or 7 recruits are your fighting formation. The four additional slots are your crafting bench: they do not fight.</p>'+art([[1,0],[3,3],[4,1],'│',[2,0,1,'Reserve'],[1,1,1,'Reserve']])+'<p>Buy from the shop, then drag or use the recruit controls to reorder. The leftmost slots enter combat. Keep spare pieces on the bench for future fusions.</p>'},
 {title:'Gold and shop tiers',tag:'Economy',body:()=>'<p>Normal recruits cost <b>3g</b>; direct Gold recruits cost 5g. Refresh costs 1g. Freeze keeps the current shop for the next round. Unspent gold does not carry over. Upgrading a tier unlocks new stock on the next refresh or round; it does not refresh the current shop.</p>'+table(['Tier','New shapes','Round gold cap'],[[1,'Circle, Moon, Triangle','7g'],[2,'Square, Pentagon','8g'],[3,'Hexagon, Lightning Bolt','9g'],[4,'Octagon, Ninja Star','10g'],[5,'Star','11g'],[6,'All shapes','13g']])+'<p>Upgrading improves the shop and next round income cap. The upgrade gets cheaper as you remain at a tier.</p>'},
 {title:'Shape identity',tag:'Combat',body:()=>'<p>Lower-corner shapes act earlier. Higher-corner shapes scale more strongly when evolved. Odd shapes generally specialize in offense, even shapes in defense or support.</p>'+art([[1,0],[2,1],[3,3],[4,0],[5,1]])+art([[6,3],[7,0],[8,1],[9,3],[10,0]])+'<p>Tap a recruit or open its Field Guide entry to see its specific powers. Parity is the only Architect who can switch a recruit to a parity stance; even shapes become more offensive, odd shapes become more defensive, and their native abilities and shape identity stay the same.</p>'},
 {title:'Primary and secondary colors',tag:'Color identity',body:()=>art([[1,0,1,'Red · Burst'],[1,1,1,'Blue · Splash'],[1,3,1,'Yellow · Multihit']])+art([[3,4,1,'Purple · blast'],[3,2,1,'Green · cascade'],[3,5,1,'Orange · barrage']])+'<p>Colors change attacks, defenses and matchups. Secondary colors have specialized strengths; mixing primaries creates secondaries. Scout the enemy before choosing your colors.</p>'},
 {title:'Support colors',tag:'Team building',body:()=>art([[3,6,1,'White · Splash guard'],[4,7,1,'Black · Multihit thorn guard'],[5,8,1,'Brown · Burst guard'],[6,21,1,'Casal']])+'<p><b>White</b> specializes in healing/vampirism and armor; <b>Black</b> in retaliation and healing suppression; <b>Brown</b> shares adjacent color powers; <b>Casal</b> collects native powers from living allies.</p><p>Hybrid supports, crafted colors and Rainbow have their own abilities. Open the Field Guide for exact details.</p>'},
 {title:'Match shapes and colors',tag:'Formations',body:()=>'<p>Three or more compatible recruits can activate formation bonuses. Combine shape and color patterns for extra synergy.</p>'+art([[3,0],[3,0],[3,0]])+'<p><b>Same shape + same color:</b> two overlapping patterns. Matching units may also be eligible to fuse, but you can decline and keep the formation.</p>'+art([[2,0],[4,1],[2,0]])+'<p><b>Alternating:</b> different neighbors can create additional patterns.</p>'},
 {title:'Ladders and pyramids',tag:'Formations',body:()=>art([[4,5],[7,5],[10,5]])+'<p><b>Ladder:</b> consistent corner increases or decreases, including legal skips. This example is 4 → 7 → 10.</p>'+art([[3,0],[6,8],[3,1]])+'<p><b>Pyramid:</b> mirrored corner counts with a distinct center. Reversing or rearranging your formation can change how it performs.</p>'},
 {title:'Evolution: Gold and Platinum',tag:'Fusion',body:()=>art([[1,0],[1,0],[1,0],'→',[1,0,2]])+art([[1,0,2],[1,0,2],[1,0,2],'→',[1,0,3]])+'<p>In Arena, collect three recruits of the same shape, color, evolution and orientation anywhere in the army or crafting bench. Rainbow can fill a missing color slot only if its shape matches. Confirm fusion, or keep them separate and use Fusion Ready later. Journey puzzles may require the original matching-shape recipe.</p><p>In new v0.6 Arenas, Gold fusion unlocks at <b>T2</b>; Platinum fusion at <b>T4</b>. Gold and Platinum cannot fuse together.</p>'},
 {title:'Modify your recruits',tag:'Crafting',body:()=>art([[2,0],'+',[3,0],'→',[5,0]])+'<p>Merge compatible colors to combine shapes, or use a valid color recipe. Adding and trimming changes the number of corners; splitting has separate eligibility rules. Shop donors cost their purchase price plus the merge fee.</p>'+table(['Evolution','Modify unlock','Trim / Add'],[['Normal','T1','1 / 2g'],['Gold','T3','3 / 5g'],['Platinum','T5','5 / 9g']])+'<p>New v0.6 Arena pricing: Gold + Normal merge 4g; Gold + Gold 3g; Platinum + Normal 8g; Platinum + Gold 7g; Platinum + Platinum 6g. Both shape and color adds 2g on evolved merges. Platinum shape merges add 1g for a 4–6 corner donor or 2g for 7–9 corners. Small donors and color-only merges are unchanged. Existing saves and Journey retain their previous rules.</p>'},
 {title:'Arcane formations',tag:'Advanced formations',body:()=>{
 const d=P261_ARC.find(x=>x[0]==='solar')||P261_ARC.find(x=>!x[7]);if(!d)return '<p>Find an exact anchor and its two required companion shapes in the Formation Book.</p>';
 return '<p>Arcane formations require a specific anchor color and shape plus two companion shapes. The anchor orientation can matter. Companions may use other colors.</p>'+art([[d[4],0,1,'Companion'],[d[3],d[2],1,'Anchor',!!d[7]],[d[5],1,1,'Companion']])+'<p><b>'+esc(d[1])+'</b> — '+esc(d[6])+'</p><p>Keep the required recruits deployed. Explore the Formation Book for more recipes and their effects.</p>';}},
 {title:'Combat and counterplay',tag:'Battle',body:()=>'<p>Experimental Thorns rules: ordinary recruits do not retaliate. Black-family and other explicit counter-granting powers retain their counters; White and other protections defend against them. Attack timing, armor, armor penetration, shields, splash and targeting all matter. Higher-corner recruits tend to draw more attacks. A taunt shield can redirect attention.</p>'+art([[4,7,1,'Protect'],[5,0,1,'Damage'],[6,6,1,'Support']])+'<p>Use the enemy preview and battle replay to see why you won or lost. A strong formation can defeat a lone platinum, especially when it has appropriate counters.</p>'},
 {title:'Keep experimenting',tag:'Reference',body:()=>'<p>Use the Legend whenever you need a quick reminder. The Field Guide explains individual abilities and formulas, the Formation Book records discoveries, and Formation Lab lets you test matchups without risking an Arena.</p><p>The new evolution rules apply to newly started Pure Arenas. Existing saves, Journey, Campaign and Speed retain their earlier rules.</p><div class="f06l-links"><button data-full-guide>Open Field Guide</button></div>'}
];
pages.push({title:'Architects',tag:'Optional Arena rules',body:()=>'<p>Enable Architects in Arena setup. The active roster has 16 Architects, four from each family. In 2-, 3- and 4-player Arenas, each contestant receives one choice from every family: Recruitment, Crafting, Formation and Combat. In 8-player Arenas, each receives two choices from different randomly assigned families. All offers are unique. Select one for the entire match.</p><p><b>One power per round.</b> Spend gold on recruitment, crafting, formation or combat abilities. Some require a higher shop tier or a free bench slot. Combat powers expire after the next battle; evolved modification gates still apply.</p><p>Arc discovers an unlocked-shape Arcane anchor for 5g at T3 and reveals the recipe in its Blueprints panel. The shop highlights matching recruits.</p>'});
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
 dialog.querySelector('select').value=String(index);
 main.querySelector('[data-full-guide]')?.addEventListener('click',()=>{dialog.close();f171Open();});
}
function open(start=0,first=false){
 if(dialog)return;index=Math.max(0,Math.min(pages.length-1,start));previousFocus=document.activeElement;
 const d=document.createElement('dialog');dialog=d;d.id='f06-legend';d.setAttribute('aria-labelledby','f06l-title');
 d.innerHTML='<style>'+css+'</style><div class="f06l-shell"><header><b>LEGEND</b><small data-tag></small><span style="flex:1"></span><button data-close aria-label="Close Legend">✕</button></header><div class="f06l-progress"><i data-progress></i></div><div class="f06l-body"></div><footer><button data-prev aria-label="Previous page">← Back</button><select aria-label="Jump to Legend topic">'+pages.map((p,i)=>'<option value="'+i+'">'+(i+1)+'. '+p.title+'</option>').join('')+'</select><span class="f06l-count" data-count></span><button data-next>Next →</button></footer></div>';
 document.body.append(d);draw();
 d.querySelector('[data-prev]').onclick=()=>{if(index>0){index--;draw();}};
 d.querySelector('[data-next]').onclick=()=>{if(index===pages.length-1)d.close();else{index++;draw();}};
 d.querySelector('[data-close]').onclick=()=>d.close();
 d.querySelector('select').onchange=e=>{index=+e.target.value;draw();};
 d.addEventListener('keydown',e=>{e.stopPropagation();if(e.target.tagName==='SELECT')return;if(e.key==='ArrowRight'){e.preventDefault();if(index<pages.length-1){index++;draw();}}if(e.key==='ArrowLeft'){e.preventDefault();if(index>0){index--;draw();}}});
 d.addEventListener('close',()=>{if(first)markSeen();d.remove();dialog=null;window.dispatchEvent(new Event('formations-legend-closed'));if(!document.querySelector('#fg171')&&previousFocus?.isConnected)previousFocus.focus({preventScroll:true});},{once:true});
 d.showModal();if(first)markSeen();d.querySelector('[data-next]').focus({preventScroll:true});
}
function button(parent,cls=''){if(!parent||parent.querySelector('[data-f06-legend]'))return;const b=document.createElement('button');b.type='button';b.dataset.f06Legend='';b.className=cls;b.textContent='Legend';b.title='Illustrated quick guide';b.onclick=()=>open();parent.append(b);}
function decorate(){button(document.querySelector('.r315-home'),'r315-link');button(document.querySelector('.r315-menu [aria-label="Arena"] .r315-actions'),'r315-link');button(document.querySelector('.r315-menu [aria-label="Collection"] .r315-actions'),'r315-link');}
const title=f77Title;f77Title=function(){const r=title();decorate();return r;};
const render=f77Render;f77Render=function(){const r=render();if(!f77)return r;let v;try{v=f86View()}catch(_){return r;}if(!v||v.settings?.journey||v.settings?.campaign||v.settings?.tutorial08!=null||v.settings?.beginner08)return r;const bar=document.querySelector('#panel .top');button(bar);/* Legend is opt-in. */return r;};
decorate();
window.FormationsLegend={open,topics:pages.map(x=>x.title),isSeen:()=>seen};
})();
