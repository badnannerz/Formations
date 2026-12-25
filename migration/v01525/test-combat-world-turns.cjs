const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const dir=process.argv[2]||'web',read=n=>fs.readFileSync(path.join(dir,'js',n),'utf8'),src=JSON.parse(read('expeditions-world.js').split('window.FormationsExpeditionWorldSource=')[1].trim().slice(0,-1)),shell=read('kingdoms-shell.js');
const part=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);};
new vm.Script(src);new vm.Script(shell);
const terrain=part(src,'const position=id=>','function highGround(')+part(src,'function enemyIdAt(','let castleOpen=')+part(src,'function pursue(','const locked=')+part(src,'function graph(','function generate(');
const fight=part(src,'async function fight(','function showLoot(');
const retreatHealth=part(src,'function battleHealth(','function updateSidebarHealth(');
const movement=part(src,'const lockedTreasure=','function consume(');
const validation=part(read('expeditions-world.js'),'window.FormationsExpeditionWorldValid=','window.FormationsExpeditionFusion=');
const validators={window:{FormationsExpeditionsCore:{kits:[{id:'trail'}]},FormationsExpeditionGear:{catalog:{},valid:()=>true}}};vm.runInNewContext(validation,validators);
const g=(x,y)=>y*9+x,coord=i=>({x:i%9,y:Math.floor(i/9)}),neighbors=i=>{let {x,y}=coord(i);return [[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,b])=>a>=0&&a<9&&b>=0&&b<9).map(([a,b])=>g(a,b));},unit=(shape=1)=>({shape,color:'Red',count:1,kingdomHP:1}),party=()=>[unit(),unit(2),unit(3)],foe=(shape=1,extra={})=>({kind:'fight',name:'Enemy '+shape,enemy:[unit(shape)],...extra}),deep=x=>JSON.parse(JSON.stringify(x));
function fixture(pos,events,plans=[],blocked=[],ground=null,actualRetreat=false){
 if(ground!==null)events[ground]={kind:'highground',name:'High ground · +10% HP'};const W={coord,neighbors,depths:[],depthOf:()=>0,tile:i=>blocked.includes(i)?'x':'r',reveal(){}},state={world:{pos},used:[],sparseV:1,descentV:1,enemyTurn:0,patrols:{},fledUntil:{},status:'active',pending:null,army:party(),baseParty:party(),wild:{},consumables:{},economyV:1,gold:0,seed:123,region:0,arcaneScrolls:[]};
 const logs={rounds:[],anim:[],opening:[],saved:0,spawned:0,loot:[],hp:[],notices:[],closed:0,errors:[],checkpoints:[],heals:[]};
 const ctx={W,state,events,ironWallLocked:()=>false,lockedVaultDoor:()=>false,canMove:i=>W.tile(i)==='r',commander:e=>e.enemy[0],copy:deep,busy:false,dialog:{close(){}},profile:{seen:[],cleared:[]},say:x=>logs.notices.push(x),showSiteNotice:e=>logs.notices.push(e.name),clearSiteNotice(){},refresh(){},save(){logs.saved++;logs.checkpoints.push(deep({battlePending:state.battlePending??null,army:state.army,used:state.used}));if(actualRetreat){const full={...state,schema:1,kit:'trail',world:{...state.world,view:'map',mp:100,explored:[]},hub:false,run:1,army:[...state.army,...Array(7).fill(null)],baseParty:[...state.baseParty,...Array(7).fill(null)],items:[],equipped:null,essence:{},upgrades:{attack:0,health:0}};return validators.window.FormationsExpeditionPartyValid(full);}return true;},spawnPatrol(){logs.spawned++;},map:{animateTurn:async(...a)=>logs.anim.push(a),followHero:async()=>{},notifyHealed(text){logs.heals.push(text);}},power:()=>1,equippedPower:()=>1,battleEquipment:()=>({}),affinityEquipment:()=>undefined,activeSlots:[0,1,2],runRule:()=>false,highGround:i=>i===ground,updateSidebarHealth(){},C:{create:(a,b,seed,o)=>{logs.opening.push({side:o.openingSide,fortification:o.playerFortification,hp:a.map(u=>u?u.kingdomHP??1:null)});return {close(){logs.closed++;}};}},K:{playExpeditionRounds:async(s,opening,opts)=>{const plan=plans.shift()||{rounds:1};for(let r=0;r<plan.rounds;r++){logs.rounds.push(r+1);await opts.onRoundComplete();}assert(opts.canFlee()||!plan.fled);return plan.outcome||{fled:!!plan.fled,packet:{round:plan.rounds,survivors:[party(),[]]}};}},battleHealth(){state.army=party().map(u=>({...u,kingdomHP:.5}));logs.hp.push('wounded');},restoreParty(){state.army=party();state.recovery=null;logs.hp.push('healed');},battleGold:()=>2,runLoot:()=>[{kind:'shape'}],grantLoot:()=>['shape crystal'],recoverAt(){},consume:i=>state.used.push(i),activeSlots:[0,1,2],pad:a=>a,showLoot:x=>logs.loot.push(deep(x)),replacementOffer(){},endPanel(){},$:()=>({remove(){},textContent:''}),console:{warn:(...a)=>logs.errors.push(a)}};
 vm.createContext(ctx);vm.runInContext(terrain+fight+movement+(actualRetreat?retreatHealth:''),ctx);if(actualRetreat)ctx.needsRest=()=>state.army.some(u=>!u||(u.kingdomHP??1)<1);return {ctx,state,logs,events,available:i=>vm.runInContext('available('+i+')',ctx)};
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
 assert.deepEqual(f.logs.opening.map(x=>x.side),[0]);assert.equal(f.state.enemyTurn,2);assert.deepEqual(f.state.used,[right]);assert.equal(f.state.world.pos,hero);assert.equal(f.available(after).kind,'fight');assert.equal(f.state.gold,1);assert.deepEqual(f.logs.hp,['wounded']);assert.equal(f.logs.loot[0].length,1);assert.equal(f.state.battlePending,null);assert.equal(f.ctx.busy,false);assert.equal(f.logs.errors.length,0);
 console.log('PASS victory consumes foe, grants loot/gold, leaves wounds, and retains hero tile without ambush from foe behind defeated enemy.');
 f=fixture(hero,{[right]:foe(),[after]:foe(1,{guardian:true})},[{rounds:1},{rounds:1}]);f.ctx.battleGold=()=>3;f.state.pressureV=1;f.state.gold=10;
 await f.ctx.fight(f.available(right),right);assert.equal(f.state.gold,11);assert.equal(f.state.battleIncomeRemainder,1);f.state.world.pos=right;await f.ctx.fight(f.available(after),after);assert.equal(f.state.gold,13);assert.equal(f.state.battleIncomeRemainder,0);assert.equal(f.state.pressureWins,2);assert.equal(f.state.pressureBattleGold,3);console.log('PASS fractional battle income halves exactly across odd awards and counts only actual earned battle gold; starting balance preserved.');

 f=fixture(hero,{[right]:foe(),[north]:foe(),[after]:foe(1,{guardian:true})},[{rounds:2},{rounds:1}],[],hero);
 await f.ctx.fight(f.available(right),right);
 assert.deepEqual(f.logs.opening.map(x=>x.side),[0,1]);assert(f.logs.opening.every(x=>x.fortification===1.1));assert.equal(f.state.enemyTurn,3);assert.deepEqual(f.state.used,[right,north]);assert.equal(f.state.world.pos,hero);assert.equal(f.available(after).kind,'fight');assert.equal(f.logs.loot.length,1);assert.equal(f.logs.loot[0].length,2);assert.equal(f.state.battlePending,null);assert.equal(f.ctx.busy,false);assert.equal(f.logs.errors.length,0);
 console.log('PASS victory starts enemy-first ambush from original adjacent tile, keeps the high-ground bonus, retains both rewards and ticks exactly three rounds.');
 const south=g(4,5),left=g(3,4),wounded1=[null,{...unit(2),kingdomHP:.35},{...unit(3),kingdomHP:.8}],wounded2=[null,null,{...unit(3),kingdomHP:.22}];
 f=fixture(hero,{[right]:foe(),[north]:foe(),[south]:foe(),[g(2,4)]:foe(1,{guardian:true})},[
 {rounds:1,outcome:{packet:{round:1,survivors:[wounded1,[]]}}},{rounds:1,outcome:{packet:{round:1,survivors:[wounded2,[]]}}},{rounds:1,outcome:{packet:{round:1,survivors:[wounded2,[]]}}}],[],null,true);
 await f.ctx.fight(f.available(right),right);assert.deepEqual(f.logs.opening.map(x=>x.side),[0,1,1]);assert.deepEqual(f.logs.opening[1].hp,[null,.35,.8]);assert.deepEqual(f.logs.opening[2].hp,[null,null,.22]);assert.equal(f.logs.heals.length,0);assert.deepEqual(JSON.parse(JSON.stringify(f.state.army.map(u=>u?u.kingdomHP:null))),[null,null,.22]);assert.equal(f.state.recovery.stage,0);f.ctx.recoverAt(g(3,4));assert.equal(f.state.army[0].kingdomHP,.5);assert.equal(f.state.army[2].kingdomHP,.61);assert.equal(f.state.recovery.stage,1);f.ctx.recoverAt(hero);assert(f.state.army.every(u=>u?.kingdomHP===1));assert.equal(f.state.recovery,null);assert.deepEqual(f.logs.heals,['Half recovered!','Fully healed!']);assert.equal(f.state.battlePending,null);assert(f.logs.checkpoints.some(c=>c.battlePending?.chainAmbush&&c.army[0]===null&&c.army[1]?.kingdomHP===.35));assert(f.logs.notices.filter(x=>/Wounds carried/.test(x)).length>=2);assert.equal(f.logs.loot[0].length,3);
 f.state.world.pos=left;await f.ctx.fight(f.available(g(2,4)),g(2,4));assert.deepEqual(f.logs.opening.at(-1).hp,[1,1,1]);assert.equal(f.logs.heals.length,2);console.log('PASS actual victory chain wounds and KO carry three battles, saved chain checkpoint, two safe steps restore party, later independent fight starts full.');

 f=fixture(hero,{[right]:foe(),[g(4,2)]:foe()},[{rounds:1},{rounds:1}]);
 await f.ctx.fight(f.available(right),right);
 assert.deepEqual(f.logs.opening.map(x=>x.side),[0,1]);assert.deepEqual(f.state.used,[right,g(4,2)]);assert.equal(f.state.world.pos,hero);
 console.log('PASS a non-adjacent patrol that really approaches the original hero tile can still ambush.');
 f=fixture(hero,{[hero]:foe()},[{rounds:1}]);await f.ctx.fight(f.available(hero),hero);assert.equal(f.state.world.pos,hero);assert.deepEqual(f.state.used,[hero]);
 f=fixture(hero,{[hero]:foe()},[{rounds:1,fled:true}]);await f.ctx.fight(f.available(hero),hero);assert.equal(f.state.world.pos,right);assert.deepEqual(f.state.used,[]);
 console.log('PASS defeating a co-located enemy stays put; fleeing it still relocates to a free neighboring tile.');
 f=fixture(hero,{[right]:foe(),[north]:foe()},[{rounds:1,fled:true},{rounds:1}],[],hero);
 await f.ctx.fight(f.available(right),right);
 assert.deepEqual(f.logs.opening.map(x=>x.side),[0,1]);assert(f.logs.opening.every(x=>x.fortification===1.1));assert.deepEqual(f.logs.hp,['wounded','wounded']);assert.equal(f.state.used.includes(right),false);assert.equal(f.state.used.includes(north),true);assert(f.state.fledUntil[right]>f.state.enemyTurn);assert.equal(f.state.enemyTurn,2);assert(f.logs.notices.some(x=>/Retreated/.test(x)));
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
 round=-1;finishes=[];roundCallbacks=[];
 const wounded=[null,{...unit(2),kingdomHP:.35},unit(3)],koFrame={b:[[{id:1,h:0,max:10},{id:3,h:3.5,max:10},{id:4,h:10,max:10}],enemy]};
 const retreatPromise=ctx.playExpeditionRounds({step(){round++;return {round,done:false,frames:[koFrame],survivors:[wounded,[unit()]]};}},'First strike',{canFlee:()=>true,onRoundComplete:()=>{roundCallbacks.push(round);return Promise.resolve();}});
 finishes.shift()();await Promise.resolve();await Promise.resolve();const flee=body.children.at(-1).children.find(x=>x.id==='exp-round-flee');assert(flee&&!flee.hidden&&!flee.disabled);flee.onclick();const outcome=await retreatPromise;assert(outcome.fled);assert.equal(outcome.packet.survivors[0][0],null);
 const treasure=after,guard=right;f=fixture(hero,{[guard]:foe(3,{treasureGuard:true}),[treasure]:{kind:'treasure',gate:guard}},[{rounds:1,fled:true,outcome}],[],null,true);
 await f.ctx.fight(f.available(guard),guard);assert.equal(f.state.world.pos,hero);assert.equal(f.state.army[0],null);assert.equal(f.state.army[1].kingdomHP,.35);assert.equal(f.state.battlePending,null);assert.equal(f.state.used.length,0);assert.equal(f.available(guard).treasureGuard,true);assert.equal(vm.runInContext("canMove("+treasure+")",f.ctx),false);assert.equal(vm.runInContext("canMove("+guard+")",f.ctx),true);assert(f.logs.notices.some(x=>x.startsWith('Retreated')));assert(!f.logs.notices.some(x=>x.startsWith('Battle error')));
 assert(f.ctx.graph(hero).has(treasure),'generation graph unchanged');assert(!vm.runInContext('graph('+hero+',waygatePassable).has('+treasure+')',f.ctx),'waygate cannot bypass live guard');f.ctx.recoverAt(g(3,4));assert.equal(f.state.army[0].kingdomHP,.5);assert.equal(f.state.army[1].kingdomHP,.675);f.ctx.recoverAt(g(2,4));assert.equal(f.state.army[0].kingdomHP,1);
 f.state.used.push(guard);assert(vm.runInContext("canMove("+treasure+")",f.ctx),'victory unlocks treasure movement');
 console.log('PASS actual Flee button after KO, controller retreat, actual save validator, guard remains and chest blocked, wounded survivors and fallen recruit recover walking away.');
 f=fixture(hero,{[hero]:foe(3,{treasureGuard:true}),[right]:{kind:'treasure',gate:hero}},[{rounds:1,fled:true,outcome}],[],null,true);
 await f.ctx.fight(f.available(hero),hero);assert.equal(f.state.world.pos,g(3,4),'co-located retreat picks safe tile rather than chest');assert.equal(f.available(hero).treasureGuard,true);assert(!vm.runInContext('canMove('+right+')',f.ctx));assert(f.logs.notices.some(x=>x.startsWith('Retreated')));
 f=fixture(right,{[hero]:foe(3,{treasureGuard:true}),[right]:{kind:'treasure',gate:hero}},[],[],null,true);assert(vm.runInContext('canMove('+after+')',f.ctx));assert(vm.runInContext('graph('+right+',waygatePassable).has('+after+')',f.ctx),'legacy player already on locked chest may leave');
 console.log('PASS co-located stationary guard retreat uses a legal non-treasure tile, legacy player can leave locked treasure tile.');

})().catch(e=>{console.error(e);process.exit(1)});
