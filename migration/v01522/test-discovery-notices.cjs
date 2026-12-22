const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const p=path.join(process.argv[2]||'web','js','expeditions-world.js'),code=fs.readFileSync(p,'utf8');
const source=JSON.parse(code.split('window.FormationsExpeditionWorldSource=')[1].trim().slice(0,-1));
const part=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i);assert(i>=0&&j>i);return source.slice(i,j);};
const notice=part('let toastTimer;','const rng='),after=part('async function afterStep(','async function waitTurn(');
function fixture(e,opts={}){
 const nodes={notice:{textContent:''}};let timers=[],order=[],battles=[];
 const ctx={state:{used:opts.used||[]},events:{4:e},$:id=>nodes[id]||null,el:()=>({dataset:{},hidden:true,setAttribute(k,v){this[k]=v}}),document:{body:{append(n){nodes[n.id]=n}}},setTimeout:(f,ms)=>{timers.push({f,ms,active:true});return timers.length;},clearTimeout:id=>{if(timers[id-1])timers[id-1].active=false;},available:()=>e,spawnPatrol(){},pursue:()=>opts.moves||[],markSurrounded(){},save(){},turnAnimating:false,map:{animateTurn:async()=>{order.push('movement');}},fight:(...a)=>battles.push(a)};
 vm.createContext(ctx);vm.runInContext(notice+after,ctx);return {ctx,nodes,timers,order,battles};
}
(async()=>{
 for(const [kind,name] of [['scroll','Arcane recipe scroll'],['station','Waygate'],['station','Potion Altar'],['station','Recruit Exchange'],['station','Forge'],['portal','Rootglass Cavern entrance'],['portal','Ascending stairs'],['shop','Wayfarer Merchant'],['shrine','Formation Shrine'],['waystone','Survey Waystone'],['recolor','Recoloring Pool'],['treasure','Guarded treasure'],['merge','Chromatic pool'],['essence','Red essence cache'],['fusion','Circle fusion element'],['shape','Shape increase crystal'],['switch','Stone lever'],['vaultKey','Vault key']]){
  const e={kind,name},f=fixture(e),stop=await f.ctx.afterStep(4,false,3),t=f.nodes['exp-toast'];assert(t&&!t.hidden,kind);assert.equal(t.textContent,name+(kind==='vaultKey'?' · Tap again to collect.':' · Tap again to interact.'));assert.equal(t.role,'status');assert.equal(f.timers.at(-1).ms,2600);assert.deepEqual(f.order,['movement']);assert.equal(stop,['scroll','station','portal','shop','shrine','waystone','recolor','treasure','switch','vaultKey','vaultLibrary'].includes(kind),'existing routing preserved');f.timers.at(-1).f();assert.equal(t.hidden,true);
 }
 for(const kind of ['portal','treasure','switch']){const e={kind,gate:12,name:'Locked site'},f=fixture(e);await f.ctx.afterStep(4,false,3);assert.equal(f.nodes['exp-toast'].textContent,'Locked site · Locked — defeat the guardian first.');const unlocked=fixture(e,{used:[12]});await unlocked.ctx.afterStep(4,false,3);assert.equal(unlocked.nodes['exp-toast'].textContent,'Locked site · Tap again to interact.');}
 let f=fixture({kind:'highground',name:'High ground · +10% HP'});await f.ctx.afterStep(4,false,3);assert.equal(f.nodes['exp-toast'].textContent,'High ground · +10% HP');
 f=fixture(null);await f.ctx.afterStep(4,false,3);assert(!f.nodes['exp-toast'],'ordinary road no toast');f.ctx.showSiteNotice({kind:'fusion',name:'Element'});f.ctx.showSiteNotice(null);assert(f.nodes['exp-toast'].hidden,'leaving site hides hint');vm.runInContext("say('Victory · party healed.')",f.ctx);f.ctx.clearSiteNotice();assert(!f.nodes['exp-toast'].hidden,'battle result not dismissed');
 f=fixture({kind:'station',name:'Waygate'});await f.ctx.afterStep(4,true,4);assert(!f.nodes['exp-toast'],'waiting does not repeat arrival hint');
 f=fixture({kind:'fight',name:'Commander'},{moves:[{to:4}]});f.ctx.showSiteNotice({kind:'station',name:'Waygate'});await f.ctx.afterStep(4,false,3);assert(f.nodes['exp-toast'].hidden);assert.equal(f.battles[0][3],1,'ambush retains priority');
 assert(source.includes('clearSiteNotice();if(e.kind===\'vaultKey\')')&&source.includes('showSiteNotice(available(e.to))'),'dismiss on interact, stairs destination notice');
 console.log('PASS 18 named discovery types, unlocked/locked gates, passive high ground, ordinary road, timer, wait, status and ambush priority.');
})().catch(e=>{console.error(e);process.exit(1)});
