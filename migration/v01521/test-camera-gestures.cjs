const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const dir=process.argv[2]||'web';
const source=fs.readFileSync(path.join(dir,'js/kingdoms-campaign-document.js'),'utf8');
const s=JSON.parse(source.split('window.KingdomsCampaignDocument=')[1].trim().slice(0,-1));
const block=s.slice(s.indexOf('let cameraEpoch=0'),s.indexOf(' function line(path)'));
assert(block.includes('mountExpeditionGestures'));
function fixture({left=100,top=100,x=250,y=265,reduced=false,width=300,height=300,exp=true}={}){
 let scale=52,position={x,y},frame=0,frames=[],events={},heldTimer=false;
 const scroll={clientWidth:width,clientHeight:height,scrollLeft:left,scrollTop:top,style:{},get scrollWidth(){return scale*20},get scrollHeight(){return scale*20},getBoundingClientRect(){return {left:0,top:0,width,height}},addEventListener(k,fn){(events[k]??=[]).push(fn)}};
 const grid={get clientWidth(){return scale*20},get clientHeight(){return scale*20},style:{setProperty(k,v){assert.equal(k,'--tile-size');scale=parseFloat(v)}},getBoundingClientRect(){return {left:-scroll.scrollLeft,top:-scroll.scrollTop}},setAttribute(){}};
 const ctx={root:{ExpeditionWorldMode:exp?{}:null},scroll,grid,$:()=>({hidden:false}),pt:()=>[position.x/scale*64,position.y/scale*64],getState:()=>({world:{pos:1,expanded:false}}),W:{W:20,regionRows:()=>20},size:64,matchMedia:()=>({matches:reduced}),requestAnimationFrame:cb=>{frames.push(cb)},locked:()=>false,moving:false,stop:false,hold:null,held:false,clearTimeout(){heldTimer=true}};
 vm.createContext(ctx);vm.runInContext(block,ctx);
 async function animate(p){let n=0;while(frames.length){const cb=frames.shift();frame+=50;cb(frame);if(++n>30)throw Error('camera animation did not settle');}await p;return n;}
 function fire(k,touches=[],extra={}){const e={touches,cancelable:true,preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;},...extra};for(const fn of events[k]||[])fn(e);return e;}
 return {ctx,scroll,grid,events,fire,animate,frames,get scale(){return scale},get canceledHold(){return heldTimer},position};
}
const touch=(x,y)=>({clientX:x,clientY:y});
(async()=>{
 let f=fixture({x:250,y:265});await f.animate(f.ctx.followHero());assert.equal(f.scroll.scrollLeft,100);assert.equal(f.scroll.scrollTop,100);
 f=fixture({x:390,y:265});const p=f.ctx.followHero();assert.equal(f.scroll.scrollLeft,100,'no snap at start');assert(f.frames.length>0);const n=await f.animate(p);assert(n>=4);assert.equal(f.scroll.scrollLeft,240);assert.equal(f.scroll.scrollTop,100,'axis inside dead zone unchanged');
 f=fixture({x:1020,y:1000,reduced:true});await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,740);assert.equal(f.scroll.scrollTop,740,'edges clamp');
 f=fixture({x:390,y:265});const pending=f.ctx.followHero();f.fire('pointerdown');await f.animate(pending);assert.equal(f.scroll.scrollLeft,100,'manual interaction cancels pan');
 f=fixture({x:390,y:265,exp:false});await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,100,'Kingdoms unaffected');
 f=fixture({x:390,y:265,reduced:true});f.ctx.mountExpeditionGestures();f.fire('touchstart',[touch(50,70)]);f.fire('touchmove',[touch(80,70)]);const during=f.scroll.scrollLeft;await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,during,'camera does not fight manual drag');f.fire('touchend',[]);await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,240);
 console.log('PASS central dead zone, eased per-axis pan, clamping, reduced motion, manual cancellation, Kingdoms isolation');
 f=fixture();f.ctx.mountExpeditionGestures();assert.equal(f.scroll.style.touchAction,'none');
 f.fire('touchstart',[touch(50,120)]);f.fire('touchend',[]);assert(!f.fire('click').prevented,'plain tap still reaches tile');
 f.fire('touchstart',[touch(50,120)]);f.fire('touchmove',[touch(80,140)]);assert.equal(f.scroll.scrollLeft,70);assert.equal(f.scroll.scrollTop,80);f.fire('touchend',[]);assert(f.fire('click').stopped,'drag cannot trigger tile move');
 f=fixture();f.ctx.mountExpeditionGestures();f.ctx.hold={t:1};const start=f.fire('touchstart',[touch(100,150),touch(200,150)]);assert(start.prevented&&f.canceledHold);const anchorX=(100+150)/52,anchorY=(100+150)/52;
 f.fire('touchmove',[touch(70,150),touch(230,150)]);assert(Math.abs(f.scale-83.2)<.01);assert(Math.abs(anchorX*f.scale-f.scroll.scrollLeft-150)<.01);assert(Math.abs(anchorY*f.scale-f.scroll.scrollTop-150)<.01);
 f.fire('touchmove',[touch(0,150),touch(300,150)]);assert.equal(f.scale,88,'max bound');f.fire('touchmove',[touch(145,150),touch(155,150)]);assert.equal(f.scale,32,'min bound');f.fire('touchend',[]);assert(f.fire('click').stopped,'pinch cannot move character');
 f.fire('touchstart',[touch(50,120)]);f.fire('touchend',[]);assert(!f.fire('click').prevented,'next intentional tap works');
 f.fire('keydown',[],{key:'+'});assert(f.scale>32,'keyboard zoom fallback');
 f.fire('wheel',[],{ctrlKey:true,deltaY:-30,clientX:150,clientY:150});assert(f.scale>32,'trackpad wheel zoom fallback');
 assert(s.includes("if(root.ExpeditionWorldMode){const tools=zoom.closest('.k15-map-tools');if(tools)tools.remove()"));
 assert(s.includes("avatar.addEventListener('click'")&&s.includes("e.stopPropagation();center();"));
 console.log('PASS pinch anchored under fingers, zoom bounds, single-finger pan, click suppression, keyboard/trackpad fallback, removal of both map buttons and hero-tap recenter');
})().catch(e=>{console.error(e);process.exit(1)});
