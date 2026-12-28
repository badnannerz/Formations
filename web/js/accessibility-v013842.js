/* UI-only accessibility: action names and keyboard focus continuity for Arena rerenders. */
(()=>{
'use strict';
const style=document.createElement('style');style.id='f842-accessible-style';style.textContent=`/* v0.13.8.42: compact navigation and legible controls. Keep recruit drag targets intact. */
html body #panel.f78-full:has(.f91board,.f86battle)>.top{min-width:0;box-sizing:border-box}
@media(max-width:500px) and (orientation:portrait){
html body #panel.f78-full:has(.f91board,.f86battle)>.top{display:flex!important;flex-wrap:wrap!important;justify-content:space-between!important;gap:3px!important;padding:2px!important}
html body #panel.f78-full:has(.f91board,.f86battle)>.top h2{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%);white-space:nowrap!important;margin:0!important}
html body #panel.f78-full:has(.f91board,.f86battle)>.top button{flex:1 1 0!important;min-width:0!important;max-width:none!important;white-space:normal!important;padding:4px 3px!important;font-size:11px!important;line-height:1.15!important;min-height:36px!important;height:auto!important;max-height:none!important}
}
html body #panel .f1389-compact :is(.f86controls,.f91modes,.f189title) button:not(.f13811-sunny){background:#18352ce8!important;border:1px solid #678e7c!important;color:#ecf6ed!important;min-height:32px!important;font-size:clamp(11px,2.7vw,13px)!important}
html body #panel .f1389-compact :is(.f86controls,.f91modes) button[aria-pressed=true]{background:#e5c781!important;color:#211d13!important;border-color:#ffe6a8!important}
html body #panel .f1389-compact .f86controls .f1389-ready{background:#dfbe76!important;color:#19251a!important;font-weight:900;border-color:#f6dc9c!important;min-height:36px!important}
html body #panel .f1389-compact :is(.f86controls,.f91modes,.f189title) button:disabled{opacity:.58!important;color:#d6e0d7!important;background:#25312b!important;border-color:#657469!important}
html body #panel .f1389-compact .f86controls .f86tools{flex-wrap:wrap!important;min-width:0!important}
html body #panel .f1389-compact .f86controls .f21-unlocks{min-width:28px!important;width:28px!important;max-width:28px!important;font-size:15px!important}
html body #panel .f1389-compact .f89standings [data-scout-seat]{font-size:clamp(10px,2.6vw,12px)!important}
html body #panel .f1389-compact .f86tile> :is(b,small){font-size:clamp(11px,2.8vw,13px)!important;line-height:1.2!important}
html body #panel .f1389-compact .p219-bench .f86tile> :is(b,small){font-size:10px!important}
html[data-large-menu="1"] body #panel .f1389-compact :is(.f86controls,.f91modes,.f189title) button:not(.f21-unlocks,.f13811-sunny){font-size:14px!important;min-height:38px!important;white-space:normal!important;line-height:1.2!important}
html[data-large-menu="1"] body #panel .f1389-compact .f86tile> :is(b,small){font-size:13px!important}
html[data-large-menu="1"] body #panel .f1389-compact .p219-bench .f86tile> :is(b,small){font-size:11px!important}
html[data-large-menu="1"] body #panel :is(.f86dialog,.f835-facts) p,html[data-large-menu="1"] body #panel :is(.f86dialog,.f835-facts) small{font-size:15px!important;line-height:1.45!important}
html[data-large-menu="1"] body #panel .f86dialog button{min-height:44px!important;font-size:15px!important;white-space:normal!important}
/* Retain readable inspection text while fitting the compact playfield on short displays. */
@media(max-height:640px) and (orientation:portrait), (max-height:440px) and (orientation:landscape){
html[data-large-menu="1"] body #panel .f1389-compact :is(.f86controls,.f91modes,.f189title) button:not(.f21-unlocks,.f13811-sunny){font-size:clamp(11px,2.7vw,13px)!important;min-height:32px!important;white-space:nowrap!important;line-height:1.1!important}
html[data-large-menu="1"] body #panel .f1389-compact .f86tile> :is(b,small){font-size:clamp(11px,2.8vw,13px)!important}
html[data-large-menu="1"] body #panel .f1389-compact .p219-bench .f86tile> :is(b,small){font-size:10px!important}
}
/* Reserve cards are short: ability badges must not reserve a full army tile's bottom padding. */
html body #panel .f91board.f1389-compact .p219-bench .f86tile[data-zone="party"]{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;padding:1px 2px!important;gap:0!important;min-height:0!important;overflow:hidden!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile[data-zone="party"]>svg{width:20px!important;height:20px!important;max-height:20px!important;max-width:20px!important;flex:0 0 20px!important;overflow:visible!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile[data-zone="party"]>b{font-size:9px!important;line-height:10px!important;white-space:nowrap!important;flex:0 0 auto!important;margin:0!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile[data-zone="party"]>small{position:absolute!important;bottom:1px!important;left:2px!important;font-size:7px!important;line-height:8px!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile[data-zone="party"]>:is(.f1029-thorn-badge,.f1030-vamp-badge,.f1032-fortify-badge,.f130-defense-badge){top:2px!important;bottom:auto!important;font-size:7px!important;line-height:9px!important;max-width:40%!important;padding:0!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile[data-zone="party"]>:is(.f1032-fortify-badge,.f130-defense-badge){top:12px!important;bottom:auto!important}

/* Stable art on recruitment cards: compact badge rails never consume artwork space. */
html body #panel .f91board.f1389-compact .p219-army>.f86party:not(.p219-bench) .f86tile.f86tile[data-zone="party"]{padding:2px 2px 24px!important;justify-content:center!important;gap:0!important}
html body #panel .f91board.f1389-compact .p219-army>.f86party:not(.p219-bench) .f86tile.f86tile[data-zone="party"]>svg{width:min(78%,52px)!important;height:auto!important;aspect-ratio:1!important;max-height:52px!important;min-height:0!important;flex:0 0 auto!important;overflow:visible!important}
html body #panel .f91board.f1389-compact .p219-army>.f86party .f86tile.f86tile[data-zone="party"]>b{font-size:clamp(9px,2.5vw,11px)!important;line-height:1.1!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile.f86tile[data-zone="party"]{padding:1px 2px!important;gap:0!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile.f86tile[data-zone="party"]>svg{width:28px!important;height:28px!important;max-width:28px!important;max-height:28px!important;flex:0 0 28px!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile.f86tile[data-zone="party"]>:is(.f1029-thorn-badge,.f1030-vamp-badge,.f1032-fortify-badge,.f130-defense-badge){width:12px!important;height:11px!important;max-width:12px!important;line-height:9px!important;font-size:0!important;padding:0!important;text-align:center!important;box-sizing:border-box!important;overflow:hidden!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile[data-zone="party"]>:is(.f1029-thorn-badge,.f1030-vamp-badge,.f1032-fortify-badge)>span{font-size:9px!important}
html body #panel .f91board.f1389-compact .p219-bench .f86tile[data-zone="party"]>.f130-defense-badge:before{content:"☾";font-size:9px!important}
@media(max-width:420px){
html body #panel .f91board.f1389-compact .p219-army>.f86party:not(.p219-bench) .f86tile.f86tile[data-zone="party"]>:is(.f1029-thorn-badge,.f1030-vamp-badge,.f1032-fortify-badge,.f130-defense-badge){width:13px!important;height:11px!important;max-width:13px!important;line-height:9px!important;font-size:0!important;padding:0!important;text-align:center!important;box-sizing:border-box!important;overflow:hidden!important}
html body #panel .f91board.f1389-compact .p219-army>.f86party:not(.p219-bench) .f86tile[data-zone="party"]>:is(.f1029-thorn-badge,.f1030-vamp-badge,.f1032-fortify-badge)>span{font-size:9px!important}
html body #panel .f91board.f1389-compact .p219-army>.f86party:not(.p219-bench) .f86tile[data-zone="party"]>.f130-defense-badge:before{content:"☾";font-size:9px!important}
}
@media(max-height:640px) and (orientation:portrait),(max-height:440px) and (orientation:landscape){
html body #panel .f91board.f1389-compact .p219-bench .f86tile.f86tile[data-zone="party"]>svg{width:20px!important;height:20px!important;max-width:20px!important;max-height:20px!important;flex:0 0 20px!important}
}
html body :is(button,select,input,summary,[tabindex]):focus-visible{outline:3px solid #ffe5a0!important;outline-offset:2px!important;z-index:2}
html body .r315-menu :is(.r315-controls,.r315-actions) button{white-space:normal;overflow-wrap:anywhere}
`;document.head.append(style);
const names={roll:'Refresh shop',tier:'Upgrade shop tier',freeze:'Freeze shop',ready:'Battle',reversearmy:'Reverse army','mode-split':'Split recruit','mode-merge':'Merge recruits','mode-trim':'Trim recruit','mode-add':'Add corner'};
function decorate(){const panel=document.querySelector('#panel');if(!panel)return;
 const board=panel.querySelector('.f91board');if(!board)return;
 for(const el of board.querySelectorAll('button[data-command]')){const name=el.dataset.command==='freeze'&&el.getAttribute('aria-pressed')==='true'?'Unfreeze shop':names[el.dataset.command];if(!name)continue;const price=el.textContent.match(/\d+\s*g\b/i)?.[0];el.setAttribute('aria-label',name+(price?' — '+price:''));}
 const sell=board.querySelector('button[data-drop=sell]');if(sell)sell.setAttribute('aria-label','Sell recruit');
 const top=panel.querySelector(':scope > .top');if(top)top.setAttribute('aria-label','Arena navigation');
}
function signature(el){if(!el||!el.matches('button')||!el.closest('.f91board')||!el.matches(':focus-visible'))return null;const d=el.dataset;if(d.unit!=null)return ['data-unit',d.unit];if(d.command!=null)return ['data-command',d.command];return null;}
const before=f77Render;f77Render=function(){const sig=signature(document.activeElement),old=document.activeElement;const result=before.apply(this,arguments);decorate();if(sig&&!old.isConnected&&document.activeElement===document.body){const [a,v]=sig,el=document.querySelector('.f91board button['+a+'="'+CSS.escape(v)+'"]');if(el&&!el.disabled)el.focus({preventScroll:true});}return result;};
decorate();
})();
