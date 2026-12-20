/* Shared compact Journey layout, world artwork, and stable replay width. */
(()=>{
'use strict';
const css=document.createElement('style');css.id='f843-layout';css.textContent=`
html body #panel.f78-full:has(.j294-match){--grove-accent:var(--jc,#abd5a5);background-color:#030a09!important}
html body #panel.f78-full:has(.j294-match) .j294-match{background:transparent!important;min-width:0!important}
html body #panel.f78-full:has(.j294-match) .j294-match .f78arena{background:#05090766!important;box-shadow:none!important}
html body #panel.f78-full:has(.j294-match) .j294-match .f78arena:before{content:none!important;animation:none!important}
html body #panel .f1389-compact.j294-match .f89head{min-width:0!important}
html body #panel .f1389-compact.j294-match .f86controls .f1389-ready{min-width:0!important;max-width:100%!important;white-space:normal!important}
.f843-arcane-detail{border:1px solid #b68ce6;border-radius:8px;padding:8px;margin:6px 0;color:#eadbff;background:#221b34}
.f843-arcane-detail p{margin:4px 0;line-height:1.35}.f843-arcane-detail small{display:block;line-height:1.35}
/* Inline min-content sizes (long event labels, FX, and combat text) must not resize the replay grid. */
html body #panel.f78-full:has(.f86battle.j294-match){width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;overflow-x:hidden!important}
html body #panel.f78-full:has(.f86battle.j294-match)>.f77,html body #panel.f78-full .f86battle.j294-match,html body #panel.f78-full .f86battle.j294-match #f77battle,html body #panel.f78-full .f86battle.j294-match .f78arena,html body #panel.f78-full .f86battle.j294-match .f78lane,html body #panel.f78-full .f86battle.j294-match .f77units,html body #panel.f78-full .f86battle.j294-match .f78combatlog{box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important}
html body #panel.f78-full .f86battle.j294-match{grid-template-columns:minmax(0,1fr)!important;overflow-x:hidden!important}
html body #panel.f78-full .f86battle.j294-match .f78combatlog{contain:inline-size;white-space:normal!important;overflow-wrap:anywhere;overflow:hidden!important}
html body #panel.f78-full .f86battle.j294-match .f78combatlog :is(span,small){max-width:100%;min-width:0;white-space:normal;overflow-wrap:anywhere}
html body #panel.f78-full .f86battle.j294-match .f78lane>small{max-width:100%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html body #panel.f78-full .f86battle.j294-match .f77units>.f86tile{min-width:0!important;max-width:100%!important}
html body #panel.f78-full .f86battle.j294-match .f78arena{overflow:clip!important}
html body #panel .f86battle.j294-match .f89head{min-width:0!important}
@media(max-width:500px) and (orientation:portrait){
html body #panel .f86battle.j294-match .f89head .f86top{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:2px 4px!important;white-space:normal!important;height:auto!important;min-height:0!important}
html body #panel .f86battle.j294-match .f86top .f86round{grid-column:2;grid-row:1;text-align:right;white-space:normal!important;min-width:0!important}
html body #panel .f86battle.j294-match .f86top .p305-rival{grid-column:1/-1;grid-row:2;white-space:normal!important;min-width:0!important;text-align:left}
html body #panel .f86battle.j294-match{grid-template-rows:max-content minmax(0,1fr) max-content!important}
}
`;document.head.append(css);
const panel=document.querySelector('#panel');
function artwork(){const v=f77&&f86View(),journey=panel.querySelector('.j294-match');if(!journey||!v?.settings?.journey){panel.style.removeProperty('--f17-arena-image');delete panel.dataset.f843World;return;}const stage=p294Journey.spec(v.settings.journey,v.settings.shapes),world=FormationsWorldArt.defs.find(a=>a.id===stage?.area);if(!world)return;panel.style.setProperty('--f17-arena-image',FormationsWorldArt.images(world.key));panel.style.setProperty('--jc',world.accent);panel.dataset.f843World=world.key;}
const old=f77Render;f77Render=function(){const r=old.apply(this,arguments);artwork();return r;};
const o=new MutationObserver(artwork);o.observe(panel,{childList:true});artwork();
})();
