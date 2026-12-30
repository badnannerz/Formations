const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict'),ctx={window:{}},web=process.argv[2]||'web',replacement=process.argv[3];vm.createContext(ctx);
for(const f of ['bounty-flips.js','bounty-weapons.js','bounty-weapon-variants.js','bounty-classes.js','bounty-tactics.js'])vm.runInContext(fs.readFileSync(f==='bounty-classes.js'&&replacement?replacement:path.join(web,'js',f),'utf8'),ctx);
const {FormationsBountyClasses222:K,FormationsBountyWeapons255:W,FormationsBountyTactics219:T}=ctx.window;
const old={Red:['Yellow','Green'],Yellow:['Blue','Purple'],Blue:['Red','Orange'],Orange:['Yellow','Purple'],Green:['Blue','Orange'],Purple:['Red','Green']},novel={Black:['White'],White:['Brown'],Brown:['Black'],Pink:['Olive'],Olive:['Casal'],Casal:['Pink']},all={...old,...novel};
const base=Object.keys(old),tertiary=['Amber','Chartreuse','Vermillion','Magenta','Cyan','Indigo'],chromatic=[...base,...tertiary],colors=W.colors;
const signedTable=[
 [-10,5,5,-10,-5,15,0,5,-10,-5,5,10],
 [-15,0,15,-5,0,5,-5,0,-10,-10,10,10],
 [0,15,-15,0,5,-5,10,10,0,-5,-10,-10],
 [5,5,-10,-5,15,-10,5,10,5,0,-5,-10],
 [5,-10,5,15,-10,-5,-5,-10,10,5,0,5],
 [15,-15,0,5,-5,0,-10,-10,10,10,-5,0]
];
const oldRate=(a,b)=>old[a]?.includes(b)?15:old[b]?.includes(a)?-15:novel[a]?.includes(b)?10:novel[b]?.includes(a)?-10:0;
function newRate(a,b){
 const ai=tertiary.indexOf(a),bi=tertiary.indexOf(b),ac=chromatic.indexOf(a),bc=chromatic.indexOf(b);
 if(ai>=0&&bc>=0)return signedTable[ai][bc];
 if(bi>=0&&ac>=0)return -signedTable[bi][ac];return oldRate(a,b);
}
assert.equal(colors.length,22);let n=0,changed=0,wins=0,losses=0,neutral=0;
for(const a of colors){const legacy=K.weaponMatchup(a,false),latest=K.weaponMatchup(a);assert.equal(legacy.strong.join(),(all[a]||[]).join());assert.equal(legacy.weak.join(),Object.keys(all).filter(c=>all[c].includes(a)).join());
 const strengths=[],weaknesses=[];
 for(const b of colors){const old=1+oldRate(a,b)/100,rate=newRate(a,b),f=1+rate/100;assert.equal(K.weaponEdge(a,b,false),old);assert.equal(K.weaponEdge(a,b),f,a+' vs '+b);assert.equal(K.weaponEdge(b,a),1-rate/100);if(old!==f)changed++;n++;if(rate>0){wins++;strengths.push(b);}else if(rate<0){losses++;weaknesses.push(b);}else neutral++;}
 assert.deepEqual([...latest.strong].sort(),strengths.sort());assert.deepEqual([...latest.weak].sort(),weaknesses.sort());
 if(tertiary.includes(a)){assert(strengths.length&&weaknesses.length);assert(strengths.some(b=>tertiary.includes(b))&&weaknesses.some(b=>tertiary.includes(b)));}
}
const unit=(id,color)=>({rosterId:id,shape:4,color,kingdomHP:1,fusionGrade:1,weapon255:'legacy',growth222:{hp:40,attack:8,accuracy:20}});
let forecast=0;
for(const a of chromatic)for(const b of chromatic)for(const mark of [false,true]){
 const m=T.make(1,0,0,[unit(1,a)],[unit(2,b)],true);if(mark)m.weaponEdges280=true;else delete m.weaponEdges280;m.walls=[];delete m.lockedFormation227;
 const [x,y]=m.units;x.tile=24;y.tile=25;x.flipped229=false;y.flipped229=false;x.growth222={hp:40,attack:8,accuracy:20};y.growth222={hp:40,attack:6,accuracy:20};const expected=1+(mark?newRate(a,b):oldRate(a,b))/100,mirror=1-(mark?newRate(a,b):oldRate(a,b))/100;
 let f;for(let seed=1;seed<100;seed++){m.seed=seed;f=T.forecast(m,x,y);if(f?.notes.length===2&&f.events.some(e=>e.actor===x.id&&e.kind==='hit'&&!e.missed)&&f.events.some(e=>e.actor===y.id&&e.kind==='hit'&&!e.missed))break;}
 assert(f&&f.notes.length===2);assert.equal(f.notes[0].weaponEdge,expected);assert.equal(f.notes[1].weaponEdge,mirror);assert(f.events.filter(e=>e.actor===x.id&&e.kind==='hit').every(e=>e.weaponEdge===expected));assert(f.events.filter(e=>e.actor===y.id&&e.kind==='hit').every(e=>e.weaponEdge===mirror));
 const committed=T.attack(m,x.id,y.id);assert(committed);assert.equal(JSON.stringify(committed.events),JSON.stringify(f.events));forecast++;
}
console.log('PASS',n,'edges (',changed,'new nonneutral;',wins,'strong;',losses,'weak;',neutral,'neutral), exact legacy matrix and mirrored latest; ',forecast,'native marked/unmarked forecast+committed exchanges.');
