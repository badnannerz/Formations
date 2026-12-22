const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const dir=process.argv[2]||'web',read=n=>fs.readFileSync(path.join(dir,'js',n),'utf8'),src=JSON.parse(read('expeditions-world.js').split('window.FormationsExpeditionWorldSource=')[1].trim().slice(0,-1)),shell=read('kingdoms-shell.js');
const part=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);};
new vm.Script(src);new vm.Script(shell);
const terrain=part(src,'const position=id=>','function highGround(')+part(src,'function enemyIdAt(','let castleOpen=')+part(src,'function pursue(','const locked=')+part(src,'function graph(','function generate(');
const fight=part(src,'async function fight(','function showLoot(');
const g=(x,y)=>y*9+x,coord=i=>({x:i%9,y:Math.floor(i/9)}),neighbors=i=>{let {x,y}=coord(i);return [[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,b])=>a>=0&&a<9&&b>=0&&b<9).map(([a,b])=>g(a,b));},unit=(shape=1)=>({shape,color:'Red',count:1,kingdomHP:1}),party=()=>[unit(),unit(2),unit(3)],foe=(shape=1,extra={})=>({kind:'fight',name:'Enemy '+shape,enemy:[unit(shape)],...extra}),deep=x=>JSON.parse(JSON.stringify(x));
function fixture(pos,events,plans=[],blocked=[],ground=null){
 if(ground!==null)events[ground]={kind:'highground',name:'High ground · +10% HP'};const W={coord,neighbors,depths:[],depthOf:()=>0,tile:i=>blocked.includes(i)?'x':'r',reveal(){}},state={world:{pos},used:[],sparseV:1,descentV:1,enemyTurn:0,patrols:{},fledUntil:{},status:'active',pending:null,army:party(),baseParty:party(),wild:{},consumables:{},economyV:1,gold:0,seed:123,region:0,arcaneScrolls:[]};
 const logs={rounds:[],anim:[],opening:[],saved:0,spawned:0,loot:[],hp:[],notices:[],closed:0,errors:[]};
 const ctx={W,state,events,canMove:i=>W.tile(i)==='r',commander:e=>e.enemy[0],copy:deep,busy:false,dialog:{close(){}},profile:{seen:[],cleared:[]},say:x=>logs.notices.push(x),showSiteNotice:e=>logs.notices.push(e.name),clearSiteNotice(){},refresh(){},save(){logs.saved++;return true;},spawnPatrol(){logs.spawned++;},map:{animateTurn:async(...a)=>logs.anim.push(a),followHero:async()=>{},notifyHealed(){}},power:()=>1,equippedPower:()=>1,battleEquipment:()=>({}),highGround:i=>i===ground,updateSidebarHealth(){},C:{create:(a,b,seed,o)=>{logs.opening.push({side:o.openingSide,fortification:o.playerFortification});return {close(){logs.closed++;}};}},K:{playExpeditionRounds:async(s,opening,opts)=>{const plan=plans.shift()||{rounds:1};for(let r=0;r<plan.rounds;r++){logs.rounds.push(r+1);await opts.onRoundComplete();}assert(opts.canFlee()||!plan.fled);return {fled:!!plan.fled,packet:{round:plan.rounds,survivors:[party(),[]]}};}},battleHealth(){state.army=party().map(u=>({...u,kingdomHP:.5}));logs.hp.push('wounded');},restoreParty(){state.army=party();logs.hp.push('healed');},battleGold:()=>2,runLoot:()=>[{kind:'shape'}],grantLoot:()=>['shape crystal'],recoverAt(){},consume:i=>state.used.push(i),activeSlots:[0,1,2],pad:a=>a,showLoot:x=>logs.loot.push(deep(x)),replacementOffer(){},endPanel(){},$:()=>({remove(){},textContent:''}),console:{warn:(...a)=>logs.errors.push(a)}};
 vm.createContext(ctx);vm.runInContext(terrain+fight,ctx);return {ctx,state,logs,events,available:i=>vm.runInContext('available('+i+')',ctx)};
}
(async()=>{
 const hero=g(4,4),engaged=g(5,4);
 let f=fixture(hero,{[engaged]:foe(3),[g(4,1)]:foe(1),[g(1,4)]:foe(1),[g(4,5)]:foe(1),[g(5,5)]:foe(1,{guardian:true})});
 await f.ctx.combatWorldTurn(engaged);assert.equal(f.state.enemyTurn,1);assert.equal(f.logs.spawned,1);assert.equal(f.logs.anim.length,1);
 const moves=f.logs.anim[0][2];assert(moves.length>=2,'both approaching patrols move in the same combat round');
 assert(!moves.some(m=>m.id===engaged||m.to===hero||m.id===g(5,5)));assert.equal(new Set(moves.map(m=>m.to)).size,moves.length);
 await f.ctx.combatWorldTurn(engaged);assert.equal(f.state.enemyTurn,2);assert.equal(f.logs.spawned,2);assert(!Object.hasOwn(f.state.patrols,engaged));
 const amb=f.ctx.nextBattleAmbush(engaged);assert(neighbors(hero).includes(amb.i));f.state.fledUntil[amb.e.id]=f.state.enemyTurn+4;
 assert.notEqual(f.ctx.nextBattleAmbush(engaged)?.e.id,amb.e.id);f.state.invisibleUntil=f.state.enemyTurn+6;assert.equal(f.ctx.nextBattleAmbush(engaged),null);
 console.log('PASS each combat round advances other patrols once, preserves stationary and engaged groups, no stacking or mid-battle interruption, respects retreat cooldown and veil.');
 const right=g(5,4),after=g(6,4),north=g(4,3);
 f=fixture(hero,{[right]:foe(),[after]:foe()},[{rounds:2}]);
 await f.ctx.fight(f.available(right),right);
 assert.deepEqual(f.logs.opening.map(x=>x.side),[0]);assert.equal(f.state.enemyTurn,2);assert.deepEqual(f.state.used,[right]);assert.equal(f.state.world.pos,hero);assert.equal(f.available(after).kind,'fight');assert.equal(f.state.gold,2);assert.deepEqual(f.logs.hp,['healed']);assert.equal(f.logs.loot[0].length,1);assert.equal(f.state.battlePending,null);assert.equal(f.ctx.busy,false);assert.equal(f.logs.errors.length,0);
 console.log('PASS victory consumes foe, grants loot/gold, restores health, and retains hero tile without ambush from foe behind defeated enemy.');
 f=fixture(hero,{[right]:foe(),[north]:foe(),[after]:foe(1,{guardian:true})},[{rounds:2},{rounds:1}],[],hero);
 await f.ctx.fight(f.available(right),right);
 assert.deepEqual(f.logs.opening.map(x=>x.side),[0,1]);assert(f.logs.opening.every(x=>x.fortification===1.1));assert.equal(f.state.enemyTurn,3);assert.deepEqual(f.state.used,[right,north]);assert.equal(f.state.world.pos,hero);assert.equal(f.available(after).kind,'fight');assert.equal(f.logs.loot.length,1);assert.equal(f.logs.loot[0].length,2);assert.equal(f.state.battlePending,null);assert.equal(f.ctx.busy,false);assert.equal(f.logs.errors.length,0);
 console.log('PASS victory starts enemy-first ambush from original adjacent tile, keeps the high-ground bonus, retains both rewards and ticks exactly three rounds.');
 f=fixture(hero,{[right]:foe(),[g(4,2)]:foe()},[{rounds:1},{rounds:1}]);
 await f.ctx.fight(f.available(right),right);
 assert.deepEqual(f.logs.opening.map(x=>x.side),[0,1]);assert.deepEqual(f.state.used,[right,g(4,2)]);assert.equal(f.state.world.pos,hero);
 console.log('PASS a non-adjacent patrol that really approaches the original hero tile can still ambush.');
 f=fixture(hero,{[hero]:foe()},[{rounds:1}]);await f.ctx.fight(f.available(hero),hero);assert.equal(f.state.world.pos,hero);assert.deepEqual(f.state.used,[hero]);
 f=fixture(hero,{[hero]:foe()},[{rounds:1,fled:true}]);await f.ctx.fight(f.available(hero),hero);assert.equal(f.state.world.pos,right);assert.deepEqual(f.state.used,[]);
 console.log('PASS defeating a co-located enemy stays put; fleeing it still relocates to a free neighboring tile.');
 f=fixture(hero,{[right]:foe(),[north]:foe()},[{rounds:1,fled:true},{rounds:1}],[],hero);
 await f.ctx.fight(f.available(right),right);
 assert.deepEqual(f.logs.opening.map(x=>x.side),[0,1]);assert(f.logs.opening.every(x=>x.fortification===1.1));assert.deepEqual(f.logs.hp,['wounded','healed']);assert.equal(f.state.used.includes(right),false);assert.equal(f.state.used.includes(north),true);assert(f.state.fledUntil[right]>f.state.enemyTurn);assert.equal(f.state.enemyTurn,2);assert(f.logs.notices.some(x=>/Retreated/.test(x)));
 console.log('PASS fleeing remains possible beside other enemies; adjacent enemy can ambush immediately, wounds carry, original pursuer cooldown and +10% high-ground combat bonus apply.');
 f=fixture(hero,{[hero]:foe(),[g(4,3)]:foe(),[g(4,5)]:foe(),[g(3,4)]:foe()},[],[g(5,4)]);assert.equal(f.ctx.canRetreat(hero,hero),false);
 assert.equal(f.ctx.canRetreat(g(4,3),hero),true);
 console.log('PASS co-located enemy still requires a free physical retreat tile.');
 // Real shell round control: automatic opening, async world motion lock, duplicate animation callback guard, final round counted.
 class N{constructor(){this.children=[];this.style={};this.dataset={};this.classList={toggle(){},add(){},contains(){return false}};this.hidden=false;this.disabled=false;}setAttribute(){}append(...x){this.children.push(...x);}replaceChildren(...x){this.children=x;}remove(){}querySelectorAll(sel){return sel==='[data-unit]'?this.tiles||[]:[];}querySelector(){return null;}}
 const own=[{id:1,h:10,max:10}],enemy=[{id:2,h:10,max:10}];let round=-1,finishes=[],roundCallbacks=[],resolveTurn,body=new N();
 const ctx={host:{},battle:null,document:{body,createElement:()=>new N()},C:{taunts:()=>false},f78BattleDraw:(a,f)=>{a.tiles=f.b.flat().map(u=>{const n=new N();n.dataset.unit=''+u.id;return n;});},window:{FormationsBattle108:{play:(f,n,o)=>finishes.push(o.complete)}},setTimeout:()=>1,clearTimeout(){},Promise};
 vm.createContext(ctx);vm.runInContext(part(shell,'function playExpeditionRounds(','\nwindow.FormationsKingdoms='),ctx);
 const promise=ctx.playExpeditionRounds({step(){round++;return {round,done:round===2,frames:[{b:[own,enemy]}]};}},'First strike',{canFlee:()=>true,onRoundComplete:p=>{roundCallbacks.push(p.round);return new Promise(r=>resolveTurn=r);}});
 const overlay=body.children[0],arena=overlay.children[1],tap=()=>arena.tiles.find(x=>x.dataset.unit==='2').onclick();
 assert.equal(round,1);assert.deepEqual(roundCallbacks,[]);const finish1=finishes.shift();finish1();finish1();assert.deepEqual(roundCallbacks,[1]);tap();assert.equal(round,1);resolveTurn();await Promise.resolve();tap();assert.equal(round,2);finishes.shift()();assert.deepEqual(roundCallbacks,[1,2]);resolveTurn();const result=await promise;assert.equal(result.packet.done,true);assert.equal(ctx.battle,null);
 console.log('PASS shell calls world movement once after each completed attack, blocks extra attacks/flee until motion resolves, includes final attack.');
})().catch(e=>{console.error(e);process.exit(1)});
