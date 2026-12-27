const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const dir=process.argv[2]||'web';
const source=fs.readFileSync(path.join(dir,'js/kingdoms-campaign-document.js'),'utf8');
const s=JSON.parse(source.split('window.KingdomsCampaignDocument=')[1].trim().slice(0,-1));
const block=s.slice(s.indexOf('let cameraEpoch=0'),s.indexOf(' function line(path)'));
const centerBlock=s.slice(s.indexOf('function center(enableFollow=false)'),s.indexOf(' function render(){const w=getState().world;if(w.view'));
assert(block.includes('mountExpeditionGestures'));
function fixture({left=100,top=100,x=250,y=265,reduced=false,width=300,height=300,exp=true,actionable=false}={}){
 let interactions=0,waits=0,scale=52,position={x,y},frame=0,frames=[],events={},heldTimer=false,heroEvents={};
 const scroll={clientWidth:width,clientHeight:height,scrollLeft:left,scrollTop:top,style:{},get scrollWidth(){return scale*20},get scrollHeight(){return scale*20},getBoundingClientRect(){return {left:0,top:0,width,height}},addEventListener(k,fn){(events[k]??=[]).push(fn)}};
 const grid={get clientWidth(){return scale*20},get clientHeight(){return scale*20},style:{setProperty(k,v){assert.equal(k,'--tile-size');scale=parseFloat(v)}},getBoundingClientRect(){return {left:-scroll.scrollLeft,top:-scroll.scrollTop}},setAttribute(){}};
 const avatar={style:{},addEventListener:(k,fn)=>{heroEvents[k]=fn;}};
 const zoomButton={};const ctx={avatar,camera:(x,y)=>{scroll.scrollLeft=x*scale/64-width/2;scroll.scrollTop=y*scale/64-height/2;},root:{ExpeditionWorldMode:exp?{waitTurn(){waits++;},interactHere(i){assert.equal(i,1);if(!actionable)return false;interactions++;return true;}}:null},scroll,grid,$:id=>id==='exp-zoom'?zoomButton:({hidden:false}),pt:()=>[position.x/scale*64,position.y/scale*64],getState:()=>({world:{pos:1,expanded:false}}),W:{W:20,regionRows:()=>20},size:64,matchMedia:()=>({matches:reduced}),requestAnimationFrame:cb=>{frames.push(cb)},locked:()=>false,moving:false,stop:false,hold:null,held:false,chosen:null,clearTimeout(){heldTimer=true}};
 vm.createContext(ctx);vm.runInContext(block+centerBlock,ctx);
 async function animate(p){let n=0;while(frames.length){const cb=frames.shift();frame+=50;cb(frame);if(++n>30)throw Error('camera animation did not settle');}await p;return n;}
 function fire(k,touches=[],extra={}){const e={touches,cancelable:true,preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;},...extra};for(const fn of events[k]||[])fn(e);return e;}
 return {ctx,scroll,grid,events,avatar,zoomButton,tapHero:()=>heroEvents.click({stopPropagation(){}}),fire,animate,frames,get scale(){return scale},get canceledHold(){return heldTimer},get interactions(){return interactions},get waits(){return waits},set actionable(v){actionable=v},position};
}
const touch=(x,y)=>({clientX:x,clientY:y});
(async()=>{
 let f=fixture({x:250,y:265});await f.animate(f.ctx.followHero());assert.equal(f.scroll.scrollLeft,100);assert.equal(f.scroll.scrollTop,100);
 f=fixture({x:390,y:265});const p=f.ctx.followHero();assert.equal(f.scroll.scrollLeft,100,'no snap at start');assert(f.frames.length>0);const n=await f.animate(p);assert(n>=4);assert.equal(f.scroll.scrollLeft,240);assert.equal(f.scroll.scrollTop,100,'axis inside dead zone unchanged');
 f=fixture({x:1020,y:1000,reduced:true});await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,740);assert.equal(f.scroll.scrollTop,740,'edges clamp');
 f=fixture({x:390,y:265});const pending=f.ctx.followHero();f.fire('pointerdown');await f.animate(pending);assert.equal(f.scroll.scrollLeft,240,'pointerdown alone does not interrupt follow');
 f=fixture({x:390,y:265,exp:false});await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,100,'Kingdoms unaffected');
 f=fixture({x:390,y:265,reduced:true});f.ctx.mountExpeditionGestures();f.fire('touchstart',[touch(50,70)]);f.fire('touchmove',[touch(80,70)]);const during=f.scroll.scrollLeft;await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,during,'camera does not fight manual drag');f.fire('touchend',[]);await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,during,'manual pan stays locked after release');
 f.position.x=800;await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,during,'later turns remain manual');
 f.ctx.center(2000);assert.equal(f.scroll.scrollLeft,650,'scene entry can still center safely');f.position.x=420;await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,650,'programmatic centering does not unlock follow');
 assert.equal(f.avatar.style.pointerEvents,'none','decorative hero cannot intercept neighboring tile');f.tapHero();assert.equal(f.waits,1);assert.equal(f.scroll.scrollLeft,650,'hero wait does not center');f.ctx.center(true);assert.equal(f.scroll.scrollLeft,270,'explicit center button centers');
 f.position.x=750;await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,600,'next turn follows again');
 f=fixture({x:390,y:265});f.ctx.mountExpeditionGestures();const pendingDrag=f.ctx.followHero();f.fire('touchstart',[touch(50,70)]);f.fire('touchmove',[touch(80,70)]);const partial=f.scroll.scrollLeft;await f.animate(pendingDrag);assert.equal(f.scroll.scrollLeft,partial,'real pan cancels pending animation');f.fire('touchend',[]);
 f=fixture({x:390,y:265,reduced:true});f.ctx.mountExpeditionGestures();f.fire('touchstart',[touch(50,70)]);f.fire('touchmove',[touch(52,71)]);f.fire('touchend',[]);await f.ctx.followHero();assert.equal(f.scroll.scrollLeft,240,'small tap jitter does not disable follow');
 f=fixture({x:390,y:265,reduced:true,actionable:true});f.ctx.mountExpeditionGestures();f.fire('touchstart',[touch(50,70)]);f.fire('touchmove',[touch(80,70)]);f.fire('touchend',[]);const before=f.scroll.scrollLeft;f.tapHero();assert.equal(f.interactions,1,'hero tap activates occupied tile');assert.equal(f.scroll.scrollLeft,before,'interaction does not recenter');assert.equal(vm.runInContext('autoFollow',f.ctx),false);f.ctx.tapExpeditionCurrent();assert.equal(f.interactions,2,'tile and hero share interaction route');f.actionable=false;f.tapHero();assert.equal(f.waits,1);assert.equal(f.scroll.scrollLeft,before);assert.equal(vm.runInContext('autoFollow',f.ctx),false);f.ctx.center(true);assert.equal(f.scroll.scrollLeft,240);assert.equal(vm.runInContext('autoFollow',f.ctx),true,'explicit center restores follow');
 console.log('PASS central dead zone, eased per-axis pan, clamping, reduced motion, manual cancellation, Kingdoms isolation');
 f=fixture();f.ctx.mountExpeditionGestures();assert.equal(f.scroll.style.touchAction,'none');
 f.fire('touchstart',[touch(50,120)]);f.fire('touchend',[]);assert(!f.fire('click').prevented,'plain tap still reaches tile');
 f.fire('touchstart',[touch(50,120)]);f.fire('touchmove',[touch(80,140)]);assert.equal(f.scroll.scrollLeft,70);assert.equal(f.scroll.scrollTop,80);f.fire('touchend',[]);assert(f.fire('click').stopped,'drag cannot trigger tile move');
 f=fixture();f.ctx.mountExpeditionGestures();f.ctx.hold={t:1};const start=f.fire('touchstart',[touch(100,150),touch(200,150)]);assert(start.prevented&&f.canceledHold);const anchorX=(100+150)/52,anchorY=(100+150)/52;
 f.fire('touchmove',[touch(70,150),touch(230,150)]);assert.equal(f.scale,52);f.fire('touchend',[]);assert(f.fire('click').stopped,'pinch cannot move character');
 f.fire('touchstart',[touch(50,120)]);f.fire('touchend',[]);assert(!f.fire('click').prevented,'next intentional tap works');
 f.zoomButton.onclick();assert.equal(f.scale,42);assert.equal(f.zoomButton.textContent,'Zoom: Medium');assert(Math.abs(anchorX*f.scale-f.scroll.scrollLeft-150)<.01);assert(Math.abs(anchorY*f.scale-f.scroll.scrollTop-150)<.01);
 f.zoomButton.onclick();assert.equal(f.scale,32);assert.equal(f.zoomButton.textContent,'Zoom: Wide');assert(Math.abs(anchorX*f.scale-f.scroll.scrollLeft-150)<.01);assert(Math.abs(anchorY*f.scale-f.scroll.scrollTop-150)<.01);f.zoomButton.onclick();assert.equal(f.scale,52);assert.equal(f.zoomButton.textContent,'Zoom: Normal');
 f.fire('keydown',[],{key:'-'});assert.equal(f.scale,42,'keyboard zooms wider');f.fire('keydown',[],{key:'+'});assert.equal(f.scale,52,'keyboard zooms closer');f.zoomButton.expCycleZoom(-1);assert.equal(f.scale,32,'controller reverse wrap');
 f.fire('wheel',[],{ctrlKey:true,deltaY:-30,clientX:150,clientY:150});assert.equal(f.scale,32,'trackpad pinch ignored');
 assert(s.includes("if(root.ExpeditionWorldMode){const tools=zoom.closest('.k15-map-tools');if(tools)tools.remove()"));
 assert(s.includes("avatar.addEventListener('click'")&&s.includes("tapExpeditionCurrent();"));
 assert.equal(vm.runInContext('autoFollow',f.ctx),false,'real zoom selects sticky manual mode');
 f.ctx.center(true);assert.equal(vm.runInContext('autoFollow',f.ctx),true);f.fire('wheel',[],{deltaY:30});assert.equal(vm.runInContext('autoFollow',f.ctx),false,'native wheel pan disables follow');
 f.ctx.center(true);f.fire('keydown',[],{key:'-'});assert.equal(vm.runInContext('autoFollow',f.ctx),false,'keyboard zoom disables follow');
 f.ctx.center(true);f.fire('touchstart',[touch(100,150),touch(200,150)]);f.fire('touchmove',[touch(101,150),touch(200,151)]);f.fire('touchend',[]);assert.equal(vm.runInContext('autoFollow',f.ctx),true,'two contacts with slight jitter do not stick to manual mode');
 f.fire('touchstart',[touch(100,150),touch(200,150)]);f.fire('touchmove',[touch(70,150),touch(230,150)]);f.fire('touchend',[]);assert.equal(vm.runInContext('autoFollow',f.ctx),true,'pinch does not alter follow mode');

 console.log('PASS discrete anchored map zoom, pinch ignored, one-finger pan, click suppression, keyboard cycle, explicit center and hero wait');
})().catch(e=>{console.error(e);process.exit(1)});
