/* World art is painted as CSS background, never a foreground arena layer. */
(()=>{
 const defs=window.p294Journey.areas.map(a=>({id:a.id,key:a.art,name:a.name,accent:a.c,secondary:a.d}));
 const images=new Map();
 for(const a of defs){const svg=window.p294Journey.worldArt(a.id).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('class="j294-motif"','').replace('class="j294-drift"','');images.set(a.key,'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")');}
 const root=document.documentElement;
 function arena(){const key=root.dataset.r320Arena;root.style.setProperty('--f17-arena-image',images.get(key)||images.get('grove'));root.style.setProperty('--f17-grove-image',images.get('grove'));}
 new MutationObserver(arena).observe(root,{attributes:true,attributeFilter:['data-r320-arena']});arena();
 window.FormationsWorldArt=Object.freeze({defs,images:key=>images.get(key)});
})();
