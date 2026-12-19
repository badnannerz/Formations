/* Static CSS paint: convert existing Journey Grove illustration to an image once.
 No live SVG tree, animation, mutation observer, negative z-index or DOM layer. */
(()=>{
 const svg=window.p294Journey.titleArt().replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('class="j294-motif"','').replace('class="j294-drift"','');
 document.documentElement.style.setProperty('--f17-grove-image','url("data:image/svg+xml,'+encodeURIComponent(svg)+'")');
})();
