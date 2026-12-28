const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const dir=process.argv[2]||'web';
const read=n=>fs.readFileSync(path.join(dir,'js',n),'utf8');
const decode=(code,key)=>JSON.parse(code.split(key+'=')[1].trim().slice(0,-1));
const world=decode(read('expeditions-world.js'),'window.FormationsExpeditionWorldSource');
const html=decode(read('kingdoms-campaign-document.js'),'window.KingdomsCampaignDocument');
const shell=read('kingdoms-shell.js');
const part=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j);};
const movement=part(world,'function pursue(','function contact(')+part(world,'function graph(','function generate(');
const after=part(world,'async function afterStep(','async function waitTurn(');
const grid=(x,y)=>y*7+x;
const coord=i=>({x:i%7,y:Math.floor(i/7)});
function fixture(shape,from,to,{turn=0,blocked=[],guard=false,other=null,waiting=false,patrolled=false}={}){
 const blocks=new Set(blocked),events={[from]:{kind:'fight',enemy:[{shape}],guardian:guard}};if(other!==null)events[other]={kind:'fight',enemy:[{shape:4}],guardian:true};
 const W={coord,depthOf:()=>0,depths:[],neighbors:i=>{const {x,y}=coord(i);return [[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,b])=>a>=0&&a<7&&b>=0&&b<7).map(([a,b])=>grid(a,b));},tile:i=>blocks.has(i)?'x':'r'};
 const state={world:{pos:to},used:[],sparseV:1,enemyTurn:turn,patrols:patrolled?{[from]:from}:{}};let fights=[],animations=[];
 const ctx={state,events,W,position:id=>state.patrols?.[id]??+id,commander:e=>e.enemy[0],canMove:i=>W.tile(i)==='r',available:i=>{const ent=Object.entries(events).find(([id,e])=>(state.patrols?.[id]??+id)===i);return ent?{...ent[1],id:+ent[0]}:null;},spawnPatrol(){},takeVeilSlip(){return false;},veilMoveStep(){},markSurrounded(){},save(){},map:{animateTurn:async(...a)=>animations.push(a)},turnAnimating:false,fight:(...a)=>fights.push(a),say(){},clearSiteNotice(){},showSiteNotice(){}};
 vm.createContext(ctx);vm.runInContext(movement+after,ctx);return {ctx,state,fights,animations,moves:()=>JSON.parse(JSON.stringify(ctx.pursue(waiting)))};
}
(async()=>{
 const from=grid(2,2),straight=grid(4,2),diagonal=grid(3,3),far=grid(4,3);
 const dash=fixture(3,from,straight,{turn:0}).moves()[0];assert.equal(dash.to,straight);assert.deepEqual(dash.path,[grid(3,2),straight]);
 assert.equal(fixture(3,from,straight,{turn:1}).moves().length,0,'alternate turn rests');
 const cornerDash=fixture(3,from,diagonal).moves()[0];assert.notEqual(cornerDash.to,diagonal);assert.equal(cornerDash.path.length,1,'triangle cannot turn a corner');
 const farDash=fixture(3,from,far).moves()[0];assert.equal(farDash.path.length,2);assert.notEqual(farDash.to,far);
 const blockedForward=fixture(3,from,far,{blocked:[grid(4,2)]}).moves()[0];assert.equal(blockedForward.path.length,1,'triangle stops if straight second tile is blocked');
 const stopped=fixture(3,from,straight,{other:grid(3,2)}).moves();assert(!stopped.some(x=>x.to===straight),'cannot dash through occupied tile');
 assert.equal(fixture(3,from,straight,{guard:true}).moves().length,0);
 const moon=fixture(2,from,diagonal).moves()[0];assert.equal(moon.to,diagonal);assert.equal(moon.path.length,2);const c=coord(moon.path[0]),a=coord(from),b=coord(diagonal);assert.equal(Math.abs(c.x-a.x)+Math.abs(c.y-a.y),1);assert.equal(Math.abs(c.x-b.x)+Math.abs(c.y-b.y),1);
 assert.equal(fixture(2,from,far).moves()[0].path.length,1,'no three-tile L moves');
 assert.notEqual(fixture(2,from,straight).moves()[0].to,straight,'no straight two-step moon attack');
 const blockedOne=fixture(2,from,diagonal,{blocked:[grid(3,2)]}).moves()[0];assert.equal(blockedOne.to,diagonal);assert.deepEqual(blockedOne.path,[grid(2,3),diagonal]);
 const blockedBoth=fixture(2,from,diagonal,{blocked:[grid(3,2),grid(2,3)]}).moves();assert(!blockedBoth.some(x=>x.to===diagonal),'no attack through blocked corner');
 for(const [shape,to] of [[2,diagonal],[3,straight]]){const f=fixture(shape,from,to);assert.equal(await f.ctx.afterStep(to,false,to),true);assert.equal(f.fights.length,1);assert.equal(f.fights[0][3],1,'enemy gets first strike');assert.equal(f.animations[0][2][0].path.length,2);}
 console.log('PASS movement: triangle 2-tile alternate ambush, moon diagonal only, path blocking, stationary guards, opening initiative');
 // Exercise actual renderer function with controlled frame timestamps to prove the corner is visited.
 const transforms=[],marker={style:{set transform(t){transforms.push(t);}}},button={style:{zIndex:'2'},querySelector:()=>marker};
 let cameraFollowed=0;const animCtx={root:{ExpeditionWorldMode:{worldMotion:()=>true}},followHero:async()=>{assert.equal(button.style.zIndex,'2');assert.equal(transforms.at(-1),'');cameraFollowed++;},matchMedia:()=>({matches:false}),pt:i=>{const {x,y}=coord(i);return [x*100,y*100]},place(){},render(){},grid:{clientWidth:700,clientHeight:700},W:{W:7,regionRows:()=>7},size:100,getState:()=>({world:{pos:diagonal,expanded:true}}),buttons:{[diagonal]:button},requestAnimationFrame:(()=>{let t=-85;return cb=>queueMicrotask(()=>cb(t+=85))})()};
 vm.createContext(animCtx);vm.runInContext(part(html,'async function animateTurn(','\n function walk()'),animCtx);
 await animCtx.animateTurn(diagonal,diagonal,[moon]);const coords=transforms.filter(Boolean).map(x=>x.slice(10,-1).split(',').map(v=>Number.parseFloat(v)));
 const mid=coords[3];assert(Math.abs(mid[0]-(c.x-b.x)*100)<0.01);assert(Math.abs(mid[1]-((c.y-b.y)*100-9))<0.01);assert.equal(button.style.zIndex,'2');assert.equal(cameraFollowed,1);
 console.log('PASS two-leg floating animation visits orthogonal corner at midpoint and camera waits for movement');
 // Use the real battle overlay controller with a minimal DOM and deterministic session.
 class N {constructor(tag='div'){this.tag=tag;this.children=[];this.style={};this.dataset={};this.classList={toggle(){},add(){},contains(){return false}};this.hidden=false;this.disabled=false;this.attrs={};this.textContent='';} setAttribute(k,v){this.attrs[k]=v;} append(...x){this.children.push(...x);} replaceChildren(...x){this.children=x;} remove(){} querySelectorAll(sel){return sel==='[data-unit]'?this.tiles||[]:[];} querySelector(){return null;} }
 function battleFixture(taunting=false){
   const calls=[],finishes=[],own=[{id:1,h:15,max:20}],enemy=[{id:2,h:12,max:12,taunt:taunting},{id:3,h:11,max:11}];let round=-1;
   const session={step:edits=>{calls.push(edits);round++;return {round,done:false,frames:[{b:[own.map(x=>({...x})),enemy.map(x=>({...x}))]}]};},heal:()=>({h:20})};
   const Nbody=new N('body'),doc={body:Nbody,createElement:t=>new N(t)};
   const ctx={host:{},frame:null,matchMedia:()=>({matches:false}),battle:null,document:doc,C:{taunts:u=>!!u.taunt},f78BattleDraw:(arena,f)=>{arena.tiles=f.b.flat().map(u=>{const n=new N('button');n.dataset.unit=''+u.id;return n;});},window:{FormationsBattle108:{play:(frames,n,opts)=>finishes.push(opts.complete)}},setTimeout:()=>1,clearTimeout:()=>{},Promise};
   vm.createContext(ctx);vm.runInContext(part(shell,'const expeditionBattleUnitCSS=','\nwindow.FormationsKingdoms='),ctx);
   void ctx.playExpeditionRounds(session,'First strike',{bag:()=>({heal:1,silence:1}),canFlee:()=>true,spend:()=>true});
   const overlay=Nbody.children[0],arena=overlay.children[1],controls=overlay.children[2],tap=id=>arena.tiles.find(x=>x.dataset.unit===''+id).onclick();
   return {calls,finishes,overlay,arena,controls,tap};
 }
 let bf=battleFixture();assert.equal(bf.calls.length,2,'opening advances automatically');bf.tap(3);assert.equal(bf.calls.length,2,'tap during animation ignored');bf.finishes.shift()();bf.tap(3);assert.equal(bf.calls.length,3);assert.equal(bf.calls[2].target,3,'tap directly advances to chosen enemy');bf.tap(2);assert.equal(bf.calls.length,3,'no duplicate attack during animation');
 bf=battleFixture(true);bf.finishes.shift()();bf.tap(3);assert.equal(bf.calls.length,3);assert.equal(bf.calls[2].target,null,'taunt still overrides, attack still starts');
 bf=battleFixture();bf.finishes.shift()();const [order,actions]=bf.controls.children;actions.children.find(x=>x.textContent==='Item').onclick();order.children.find(x=>x.textContent.startsWith('Disrupt')).onclick();bf.tap(3);assert.equal(bf.calls.length,2,'disrupt intentionally selects instead of attacking');actions.children.find(x=>x.textContent==='Attack').onclick();assert.equal(bf.calls[2].disable,3);
 console.log('PASS battle controller: opening round, instant target tap, animation lock, taunt and item precedence');
 const mount=part(world,"const panel=$('world-panel'),expLabel","for(const n of [...document.querySelectorAll('body > *')])");
 let fsButton,replacements=0,toggled=0;const label={replaceWith:n=>{fsButton=n;replacements++;}};const parentDoc={addEventListener(){},removeEventListener(){}};
 const fsContext={$:()=>({querySelector:()=>label}),K:{fullscreenAvailable:()=>true,fullscreenActive:()=>false,toggleFullscreen:()=>{toggled++;}},btn:(t,fn)=>Object.assign(new N('button'),{textContent:t,onclick:fn}),parent:{document:parentDoc},window:{addEventListener(){}}};
 vm.runInNewContext(mount,fsContext);assert.equal(replacements,1);assert.equal(fsButton.attrs['aria-label'],'Enter fullscreen');fsButton.onclick();assert.equal(toggled,1);
 assert(shell.includes("!document.getElementById('android-immersive-ui')"),'native immersive excludes web fullscreen button');
 console.log('PASS fullscreen reuses existing label slot and native immersive guard');
})().catch(e=>{console.error(e);process.exit(1)});
