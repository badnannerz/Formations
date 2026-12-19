/* Rotate on return to home and while idle. Use only original Journey artwork. */
(()=>{
 const themes=window.FormationsWorldArt.defs,art=window.FormationsWorldArt.images;
 let index=-1,last=0,timer=0,menu=null;
 const visible=()=>menu?.isConnected&&menu.dataset.page==='home'&&!document.hidden&&menu.getClientRects().length>0&&!document.querySelector('dialog[open]');
 function syncArt(){if(!menu)return;const el=menu.querySelector('.r315-art');const mode=menu.dataset.page==='arena'?menu.dataset.f111Mode:null;const key=({architects:'citadel',tertiary:'prism',support:'river',wild:'eternal'})[mode]||themes[index]?.key;const t=themes.find(t=>t.key===key);if(el&&t&&el.dataset.animatedWorld!==key){el.innerHTML=window.p294Journey.worldArt(t.id);el.dataset.animatedWorld=key;}}
 const observer=new MutationObserver(syncArt);
 function paint(i){index=(i+themes.length)%themes.length;const t=themes[index],el=menu?.querySelector('.r315-art');if(!el)return;
  el.style.setProperty('--f18-menu-image',art(t.key));el.style.setProperty('--f18-menu-accent',t.accent);menu.style.setProperty('--f18-menu-accent',t.accent);menu.dataset.worldBackground=t.key;syncArt();
  let label=menu.querySelector('.f18-world-label');if(!label){label=document.createElement('small');label.className='f18-world-label';menu.append(label);}label.textContent=t.name;last=performance.now();
 }
 function attach(){const n=document.querySelector('.r315-menu');if(!n||n===menu)return;observer.disconnect();menu=n;paint(index+1);observer.observe(menu,{attributes:true,attributeFilter:['data-page','data-f111-mode']});}
 const old=f77Title;f77Title=function(){const r=old.apply(this,arguments);attach();return r;};attach();
 let previous='home';
 function tick(){if(!menu?.isConnected){attach();return;}const page=menu.dataset.page;if(page==='home'&&previous!=='home')paint(index+1);previous=page;if(visible()&&av.motion&&performance.now()-last>=18000)paint(index+1);}
 for(const type of ['pointerdown','keydown','focusin'])document.addEventListener(type,()=>{last=performance.now()},{passive:true});
 document.addEventListener('visibilitychange',()=>{last=performance.now();if(document.hidden){clearInterval(timer);timer=0;}else if(!timer)timer=setInterval(tick,1000);});
 if(!document.hidden)timer=setInterval(tick,1000);
 window.FormationsWorldBackgrounds=Object.freeze({themes,show:key=>{const i=themes.findIndex(t=>t.key===key);if(i>=0&&menu?.isConnected)paint(i);}});
})();
