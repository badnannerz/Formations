const {ctx}=require('./native-harness.cjs'),assert=require('node:assert/strict');
const C=ctx.FormationsKingdomsCombat,G=ctx.FormationsExpeditionGear,recipes=C.arcaneRecipes();
const u=(shape,color)=>({shape,color,count:1,fusionGrade:1}),pad=a=>[...a,...Array(10-a.length).fill(null)];
const gear=(weapon,armor,charm)=>({weapon,armor,charm});const generic=gear('trailblade','barkmail','scoutcharm');
const builds=[
 {name:'Blue Star x3',army:[u(10,'Blue'),u(10,'Blue'),u(10,'Blue')],kits:[gear('trailblade','ironplate','echo')],tanks:[0,1]},
 {name:'1-6-9 Blazing Shuriken',army:[u(1,'Brown'),u(6,'White'),u(9,'Orange')],key:'blazingshuriken',tanks:[1,0],kits:[gear('suncrest','barkmail','resonance'),gear('suncrest','barkmail','scoutcharm'),gear('prism','barkmail','scoutcharm')]},
 {name:'1-6-9 Emerald Shuriken',army:[u(1,'Brown'),u(6,'White'),u(9,'Green')],key:'emeraldshuriken',tanks:[1,0],kits:[gear('suncrest','barkmail','resonance'),gear('suncrest','barkmail','scoutcharm'),gear('prism','barkmail','scoutcharm')]},
 {name:'1-6-9 Golden Shuriken',army:[u(1,'Brown'),u(6,'White'),u(9,'Yellow')],key:'goldshuriken',tanks:[1,0],kits:[gear('suncrest','barkmail','resonance'),gear('suncrest','barkmail','scoutcharm'),gear('sunlance','barkmail','scoutcharm')]},
 {name:'6-8-10 White sustain ladder',army:[u(6,'White'),u(8,'Astral'),u(10,'Vermillion')],tanks:[1,0],kits:[gear('trailblade','barkmail','wayfarer'),generic]},
 {name:'6-8-10 Blood Link ladder',army:[u(6,'Vermillion'),u(8,'Brown'),u(10,'Orange')],tanks:[1,0],kits:[gear('bloodedge','barkmail','wayfarer'),gear('trailblade','barkmail','wayfarer'),gear('prism','barkmail','wayfarer')]},
 {name:'2-8-10 Lunar Eclipse',army:[u(8,'White'),u(2,'Astral'),u(10,'Vermillion')],key:'eclipse',tanks:[0,1],kits:[gear('trailblade','barkmail','moonsigil'),generic,gear('suncrest','barkmail','scoutcharm')]},
 {name:'4-8-7 Astral Fortress',army:[u(4,'Brown'),u(8,'Astral'),u(7,'Indigo')],key:'astralfortress',tanks:[1,0],kits:[gear('suncrest','barkmail','squareseal'),gear('suncrest','barkmail','scoutcharm'),generic]},
 {name:'2-7-9 Amethyst Constellation',army:[u(2,'White'),u(7,'Indigo'),u(9,'Purple')],key:'amethystconstellation',tanks:[0,1],kits:[gear('waveblade','barkmail','tidecharm'),gear('suncrest','barkmail','tidecharm'),gear('waveblade','barkmail','scoutcharm')]},
 {name:'2-6-4 Divine Sanctuary',army:[u(2,'Astral'),u(6,'White'),u(4,'Brown')],key:'divine',tanks:[2,1],kits:[gear('suncrest','barkmail','squareseal'),gear('suncrest','barkmail','moonsigil'),generic]},
 {name:'1-3-10 Imperial Crown',army:[u(1,'Brown'),u(3,'White'),u(10,'Orange')],key:'imperialcrown',tanks:[1,0],kits:[gear('suncrest','barkmail','resonance'),gear('suncrest','barkmail','scoutcharm'),gear('prism','barkmail','scoutcharm')]},
 {name:'3-7-10 Crimson Thunder',army:[u(3,'White'),u(7,'Vermillion'),u(10,'Blue')],key:'crimson',tanks:[0,1],kits:[gear('suncrest','ironplate','scoutcharm'),gear('trailblade','ironplate','scoutcharm'),gear('suncrest','barkmail','scoutcharm')]},
];
for(const b of builds){b.army=pad(b.army);b.learned=b.key?[b.key]:[];assert(!b.key||C.arcaneMatchKeys(b.army,b.learned).includes(b.key),b.name);}
const foes=[
 {name:'Live Weaver',army:pad([u(1,'Blue'),u(3,'White'),u(10,'Orange')])},
 {name:'Sustained Weaver (2-6-10)',army:pad([u(2,'Blue'),u(6,'White'),u(10,'Orange')])},
 {name:'Guardian Weaver (6-8-10)',army:pad([u(6,'White'),u(8,'Brown'),u(10,'Orange')])},
 {name:'Imperial Weaver + Gold allies',army:pad([{...u(1,'Blue'),fusionGrade:2},{...u(3,'White'),fusionGrade:2},u(10,'Orange')])},
];
function sim(b,foe,seed,kit,mode='auto'){
 const equipment=kit?G.affinity(kit,b.army,b.army.filter(Boolean).length,C.arcaneMatchKeys(b.army,b.learned),recipes,kit.rolls||{}):undefined;if(kit?.splashRelic)for(const [i,x] of b.army.entries())if(x?.shape===10&&x.color==='Blue')equipment[i].splash=18;
 const opts={playerFirst:true,openingSide:0,expeditionParty:true,expeditionPartySize:b.army.filter(Boolean).length,expeditionEnemyFormation:true,expeditionFusion:true,expeditionArcaneKeys:b.learned,expeditionGearBySlot:equipment,playerFortification:foe.playerHP??1.1,enemyFortification:foe.hp||1,enemyReinforcement:foe.atk||1,enemyEquipment:foe.eq};
 if(mode.startsWith('supply')&&mode.split(':')[1]!=='none')opts.equipment=G.consumables[mode.split(':')[1]||'ward'].effect;
 const session=C.create(b.army,foe.army,seed,opts);let p=session.step(),n=0,potions=mode.startsWith('supply')?(mode.includes('one')?1:mode.includes('zero')?0:2):0,used=0,tauntRounds=0,enemyTargetCounts=[0,0,0],hp=0;
 try{
  while(!p.done&&++n<100){
    if(mode==='auto'){p=session.step();continue;}
    const last=p.frames.at(-1),own=last.b[0].filter(x=>x.h>0),enemy=last.b[1].filter(x=>x.h>0);
    const healthy=own.filter(x=>x.h/x.max<=.57).sort((a,b)=>b.max-a.max);
    if(potions&&healthy.length&&session.heal(healthy[0].id)){potions--;used++;}
    let tank=null;
    if(mode!=='target'&&!mode.includes('notank'))tank=b.tanks.map(i=>own.find(x=>x.id===9900000+i)).find(x=>x&&x.h/x.max>.48);
    const taunt=Object.fromEntries(own.map(x=>[x.id,x.id===tank?.id]));if(tank)tauntRounds++;
    // Seek a quick support KO first, then focus the remaining foe; taunt still overrides.
    const foeTarget=p.round>0&&!enemy.some(C.taunts)?enemy.slice().sort((a,b)=>a.h-b.h)[0]?.id:null;
    p=session.step({expeditionTactics:true,taunt,target:foeTarget});
    for(const f of p.frames){if(f.event?.kind==='attack'&&f.event.from>=9900100&&f.event.to>=9900000&&f.event.to<9900003)enemyTargetCounts[f.event.to-9900000]++;}
  }
  const f=p.frames.at(-1);hp=f.b[0].reduce((a,x)=>a+Math.max(0,x.h),0);const max=b.army.filter(Boolean).reduce((a,x)=>a+C.expeditionPower(x)*2,0);
  return {win:p.done&&p.winner===0,surv:f.b[0].filter(x=>x.h>0).length,hp:hp/max,rounds:n,used,tauntRounds,targets:enemyTargetCounts};
 }finally{session.close();}
}
function score(b,foe,seeds,kit,mode){const rows=seeds.map(s=>sim(b,foe,s,kit,mode));const wins=rows.filter(r=>r.win);return {win:wins.length,n:rows.length,avgSurv: +(wins.reduce((s,r)=>s+r.surv,0)/Math.max(1,wins.length)).toFixed(2),avgHP:+(wins.reduce((s,r)=>s+r.hp,0)/Math.max(1,wins.length)).toFixed(2),avgRounds:+(rows.reduce((s,r)=>s+r.rounds,0)/rows.length).toFixed(2),potions:+(rows.reduce((s,r)=>s+r.used,0)/rows.length).toFixed(2),taunt:+(rows.reduce((s,r)=>s+r.tauntRounds,0)/rows.length).toFixed(2),targets:rows.reduce((a,r)=>a.map((x,i)=>x+r.targets[i]),[0,0,0])};}
const training=[101,202,303,404],seeds=[619,832,1049,1267,1471,1684,1907,2141,2357,2563,2777,2999];
const blue=builds[0];assert.equal(score(blue,foes[0],training,blue.kits[0],'auto').win,4);assert.equal(score(blue,foes[0],training,null,'auto').win,1);
const rank=(a,b)=>b.s.win-a.s.win||b.s.avgHP-a.s.avgHP;



const f={name:'Patient Guardian',army:pad([u(6,'White'),u(8,'Brown'),u(10,'Orange')]),hp:1.2,atk:.65};
const sp=seeds.slice(0,8),bk=blue.kits[0],sh=builds[1],sk=sh.kits[0],lad=builds[4],ecl=builds[6];
const result={blue:{unarmed:score(blue,f,sp,null,'auto').win,geared:score(blue,f,sp,bk,'auto').win,wardHeal:score(blue,f,sp,bk,'supply:ward:one').win,healWithoutTonic:score(blue,f,sp,bk,'supply:none').win},shuriken:{gearedAuto:score(sh,f,sp,sk,'auto').win,tactics:score(sh,f,sp,sk,'supply:ward').win,withoutTaunt:score(sh,f,sp,sk,'supply:ward:notank').win,noRecipe:score({...sh,learned:[]},f,sp,sk,'supply:ward').win,noGear:score(sh,f,sp,null,'supply:ward').win},other:{ladder:score(lad,f,sp,lad.kits[0],'auto').win,lunar:score(ecl,f,sp,ecl.kits[0],'auto').win}};
result.shuriken.rolls=Object.fromEntries([0,50,99].map(q=>[q,score(sh,f,sp,{...sk,rolls:{suncrest:q,barkmail:q,resonance:q}},'supply:ward').win]));
// Grand boss is explicitly five enemies; native 5s also has viable sustain.
const grand={name:'Grand Patient Guardian',army:pad([u(6,'White'),u(7,'Blue'),u(8,'Brown'),u(9,'Green'),u(10,'Orange')]),hp:1.2,atk:.65};
const grandParty={name:'Grand sustain',army:pad([u(6,'White'),u(7,'Indigo'),u(8,'Astral'),u(9,'Green'),u(10,'Vermillion')]),learned:[],tanks:[2,0],kits:[gear('trailblade','barkmail','wayfarer')]};
result.grand=score(grandParty,grand,sp,grandParty.kits[0],'supply:ward').win;
const neutral={...f,playerHP:1};
const perfect={...sk,rolls:{suncrest:99,barkmail:99,resonance:99}};
result.neutral={blueGeared:score(blue,neutral,sp,bk,'auto').win,blueWard:score(blue,neutral,sp,bk,'supply:ward:one').win,shurikenMight:score(sh,neutral,sp,sk,'supply:might').win,shurikenPerfectWard:score(sh,neutral,sp,perfect,'supply:ward').win,shurikenNoRecipe:score({...sh,learned:[]},neutral,sp,perfect,'supply:might').win};

console.log(JSON.stringify(result,null,2));
assert.equal(result.blue.geared,0);assert(result.blue.wardHeal>=4);assert(result.shuriken.tactics>=6);assert.equal(result.shuriken.noRecipe,0);assert.equal(result.shuriken.noGear,0);assert(result.other.ladder>=6&&result.other.lunar>=6);assert(result.shuriken.rolls[99]>=6);assert(result.grand>=4);assert(result.neutral.blueGeared===0&&result.neutral.blueWard>=4);assert(result.neutral.shurikenMight>=4&&result.neutral.shurikenPerfectWard>=4);assert(result.neutral.shurikenNoRecipe<=1);
console.log('PASS native battle parity, stronger Unfused boss, Blue needs supplies, learned Shuriken sustainable route and five-recruit sustain team.');
