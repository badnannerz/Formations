'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),w={};
new Function('window','module',fs.readFileSync('web/js/siege-weapon-fusion.js','utf8'))(w,undefined);
new Function('window',fs.readFileSync('web/js/action-clocks-core.js','utf8'))(w);
const C=w.FormationsActionClocks290;
const opts={teamFight305:true,rules364:true,range425:true,rollRefresh432:true,regularKit479:true,crownPulse480:true,practiceUlt481:true,practiceShop482:true,practiceChase483:true,royalMercy484:true,colorGrowth485:true,combatHue486:true,brownHP487:true,chainAP488:true,casterHue489:true,componentHue491:true,objective310:'elimination',worldWidth335:100,practice293:true,rules329:true,rules342:true,soloPractice329:true,practiceInstant483:false,weaponFusion492:true,teamRoster310:[8]};
function fresh(){let s=C.create(19,opts),id=s.units.find(u=>u.side===0&&!u.dummy293).id;for(const ingredient of ['lance:Red','staff:Blue','blade:Red'])s=C.act(s,0,{type:'fusion-buy492',id,ingredient}).state;const u=C.find(s,id);u.x=50;u.y=50;u.cooldowns.basic=1000000;return {s,u,id,targets:s.units.filter(t=>t.side===1)};}
for(const angle of [0,Math.PI/2,Math.PI,Math.PI*3/2,Math.PI/4]){
 const {s,u,id,targets}=fresh(),p=C.weaponActive390(s,id),r=p.range,dx=Math.cos(angle),dy=Math.sin(angle),act={type:'weapon-active390',id,x:u.x+dx*25,y:u.y+dy*25};
 for(const [positions,expected] of [
  [[[0,r],[0,-r],[r,0]],[true,true,true]],
  [[[-.01,r*.7],[r+.01,0],[-r*.5,0]],[false,false,false]],
  [[[.01,r*.8],[r*.3,-r*.8],[r*.95,0]],[true,true,true]]
 ]){
 const a=JSON.parse(JSON.stringify(s)),k=C.find(a,id),foes=targets.map(t=>C.find(a,t.id));
 for(let i=0;i<3;i++){const [forward,side]=positions[i];foes[i].x=k.x+forward*dx-side*dy;foes[i].y=k.y+forward*dy+side*dx;}
 const pre=C.preview(a,0,act);assert(pre.ok);assert.deepEqual(foes.map(t=>pre.affected.includes(t.id)),expected);
 const out=C.act(a,0,act);assert(out&&C.valid(out.state));const e=out.state.events.filter(e=>e.type==='weapon-active390').at(-1);assert.equal(e.cleaveRange517,r);assert.equal(e.affected.length,expected.filter(Boolean).length);
 assert.deepEqual(foes.map(t=>C.find(out.state,t.id).hp<t.hp),expected);
 assert.equal(out.state.events.filter(e=>e.type==='hit'&&e.actor===id).length,e.affected.length);
 assert.equal(C.weaponActive390(out.state,id).remaining,p.cooldown);
 }
}
const ui=fs.readFileSync('web/js/action-clocks.js','utf8'),fn=new Function(ui.slice(ui.indexOf('function crescentArc517'),ui.indexOf('function weaponActiveFx390'))+'return crescentArc517;')();
assert(fn({x:50,y:50},{x:70,y:50},12,'#ffffff',1).includes('M 50 50 L 50 38 A 12 12 0 0 1 50 62 Z'));
assert(fn({x:50,y:50},{x:50,y:70},12,'#ffffff',1).includes('M 50 50 L 62 50 A 12 12 0 0 1 38 50 Z'));
console.log('PASS 15 actual native casts, five directions, front/range/±90° boundaries, one hit per target, original cooldown, matching arc paths');
