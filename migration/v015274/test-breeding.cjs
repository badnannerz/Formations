const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(process.argv[2]||path.join(__dirname,'bounty-breeding.js'),'utf8'),ctx);const B=ctx.window.FormationsBountyBreeding235;
const x=(id,shape,grade,color,extra={})=>({id,shape,grade,color,rarity227:3,flipped229:false,xp:54,trained:9,training:{hp:0,damage:0,shape:0},growth222:{hp:12,attack:6,defense:6,crit:12,ability:6,accuracy:8,evasion:8},...extra});
const p=()=>({run:null,ticketCampaign227:true,roster:[x(1,2,3,'Orange',{flipped229:true,wing221:true,ability220:2,mastery229:true}),x(2,9,2,'Green'),x(3,3,1,'Red',{xp:0,trained:0}),x(4,1,1,'Blue',{xp:0,trained:0})],weapons221:{Green:4},elements:{regular:{2:1},greater:{}},seals:123});
let q=p(),snapshot=JSON.stringify(q),v=B.preview(q,1,2,1,2);assert.equal(JSON.stringify(q),snapshot);assert.equal(JSON.stringify(v),JSON.stringify(B.preview(q,1,2,1,2)));assert.equal(v.child.id,5);assert.equal(v.child.shape,2);assert(v.child.flipped229);assert.equal(v.child.color,'Green');assert.equal(v.child.grade,1);assert.equal(v.child.xp,0);assert.equal(v.child.trained,0);assert(!v.child.wing221&&!v.child.mastery229&&!v.child.ability220);assert.equal(v.child.generation235,1);assert.equal(JSON.stringify(v.child.inherited235),JSON.stringify(B.caps));assert(B.validRecruit(v.child));assert.equal(v.returned.weapons.Orange,1);assert.equal(v.returned.regular[2],2);assert.equal(v.returned.regular[9],2);assert.equal(v.returned.greater[2],3);
const committed=B.breed(q,1,2,1,2);assert.equal(JSON.stringify(committed),JSON.stringify(v));assert.equal(q.roster.length,3);assert.equal(q.weapons221.Orange,1);assert.equal(q.weapons221.Green,4);assert.equal(q.elements.regular[2],3);assert.equal(q.elements.regular[9],2);assert.equal(q.elements.greater[2],3);assert.equal(q.seals,123);assert.equal(q.breeding235,true);assert.equal(JSON.stringify(q.roster[2]),JSON.stringify(v.child));assert(!q.roster.some(r=>[1,2].includes(r.id)));snapshot=JSON.stringify(q);assert.equal(B.breed(q,1,2,1,2),null);assert.equal(JSON.stringify(q),snapshot);
for(const [args,mutate] of [[[1,1,1,1],()=>{}],[[1,2,3,1],()=>{}],[[1,2,1,3],()=>{}],[[3,1,3,1],()=>{}],[[1,2,1,2],m=>m.run={}],[[1,2,1,2],m=>m.ticketCampaign227=false],[[1,2,1,2],m=>m.roster.pop()],[[1,2,1,2],m=>m.weapons221.Orange=1000000],[[1,2,1,2],m=>m.elements.greater[2]=999998],[[1,2,1,2],m=>m.roster[3].id=1000]]){
 q=p();mutate(q);snapshot=JSON.stringify(q);assert.equal(B.breed(q,...args),null);assert.equal(JSON.stringify(q),snapshot);
}
q=p();q.roster[0].color='Green';v=B.breed(q,1,2,2,1);assert.equal(q.weapons221.Green,5);assert.equal(v.child.shape,9);assert(!v.child.flipped229);assert.equal(v.child.color,'Green');
// Long generation chain with maximum mature growth remains within caps and
// no inherited stat vanishes on simulated prestige (UI integration preserves).
q=p();let c=B.breed(q,1,2,1,2).child;for(let n=2;n<=50;n++){const mature={...c,xp:54,trained:9,growth222:Object.fromEntries(Object.keys(B.caps).map(k=>[k,100]))};q.roster=[mature,x(mature.id+1,2,1,'Blue'),x(mature.id+2,3,1,'Red',{xp:0,trained:0}),x(mature.id+3,1,1,'Blue',{xp:0,trained:0})];c=B.breed(q,mature.id,mature.id+1,mature.id,mature.id).child;assert.equal(c.generation235,n);assert(B.validRecruit(c));for(const [k,cap] of Object.entries(B.caps))assert(c.growth222[k]<=cap);}
assert(!B.validRecruit({...c,inherited235:{hp:7}}));assert(!B.validRecruit({...c,growth222:{hp:0}}));assert(!B.validRecruit({...c,generation235:1000}));assert(B.validRecruit(x(1,1,1,'Red')));
console.log('PASS pure camp breeding preview and commit, Lv10 main and distinct donor, three deployable survivors, exact weapons and fusion refund, stable new ID, normal Lv1 and stance choice, invalid/duplicate/capacity safety, bounded 50-generation inheritance and lineage validation');

q=p();q.ticketCampaign227=false;q.economy218=1;assert(B.breed(q,1,2,1,2));assert.equal(q.breeding235,true);assert.equal(q.ticketCampaign227,false);console.log('PASS old modern roster migration marker only, no ticket grants');
// Existing tickets and reward claims allocate max current ID + 1. Every
// breeding replaces parents with a higher ID, so even when highest parents
// are consumed there is no reuse or collision with the actual draw module.
const ticketPath=process.argv[3]||path.resolve('web/js/bounty-tickets.js');
if(fs.existsSync(ticketPath)){
 vm.runInContext(fs.readFileSync(ticketPath,'utf8'),ctx);const G=ctx.window.FormationsBountyTickets227;
 q={...p(),...G.fresh(3311),rankWon:{}};let newId=B.breed(q,1,2,1,2).child.id;assert.equal(newId,5);let drawn=G.draw(q,1);assert.equal(drawn.id,6);
 const high=q.roster.find(r=>r.id===5),higher=q.roster.find(r=>r.id===6);for(const u of [high,higher]){u.xp=54;u.trained=9;}newId=B.breed(q,5,6,5,6).child.id;assert.equal(newId,7);drawn=G.draw(q,1);assert.equal(drawn.id,8);assert.equal(new Set(q.roster.map(r=>r.id)).size,q.roster.length);console.log('PASS actual ticket draw IDs interleaved with breeding that consumes highest IDs');
}
// Lineage wings: collect both parents' prior wings and OTHER parent's class.
// Equip at most two, prioritizing other parent's geometry; own class excluded.
q=p();q.roster[0].wingKnown235=[1,3,7];q.roster[0].wings235=[3,7];q.roster[1].wingKnown235=[2,6,8];q.roster[1].wings235=[6,8];q.roster[1].wing221=true;q.roster[1].ability220=10;
v=B.preview(q,1,2,1,2);assert.equal(v.child.wingKnown235.join(),'1,3,6,7,8,9,10');assert.equal(v.child.wings235.join(),'9,1');assert(v.child.flipped229);assert(B.validRecruit(v.child));assert(!B.validRecruit({...v.child,wings235:[9,1,3]}));assert(!B.validRecruit({...v.child,wings235:[4]}));assert(!B.validRecruit({...v.child,wingKnown235:[2,9]}));assert(!B.validRecruit({...v.child,wings235:[9,9]}));
q=p();q.roster[1].shape=2;v=B.preview(q,1,2,1,2);assert(!v.child.wingKnown235.length&&!v.child.wings235.length);
console.log('PASS collection from both lineages and other parent, own shape excluded, max two equipped, stance inherited and no fake wing from same-shape pairing');
