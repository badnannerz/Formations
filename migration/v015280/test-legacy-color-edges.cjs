const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict'),ctx={window:{}},web=process.argv[2]||'web';vm.createContext(ctx);
for(const f of ['bounty-flips.js','bounty-weapons.js','bounty-weapon-variants.js','bounty-classes.js','bounty-tactics.js'])vm.runInContext(fs.readFileSync(path.join(web,'js',f),'utf8'),ctx);
const {FormationsBountyClasses222:K,FormationsBountyWeapons255:W,FormationsBountyTactics219:T}=ctx.window;
const old={Red:['Yellow','Green'],Yellow:['Blue','Purple'],Blue:['Red','Orange'],Orange:['Yellow','Purple'],Green:['Blue','Orange'],Purple:['Red','Green']},novel={Black:['White'],White:['Brown'],Brown:['Black'],Pink:['Olive'],Olive:['Casal'],Casal:['Pink']};
const colors=W.colors,all={...old,...novel},edge=(a,b)=>old[a]?.includes(b)?1.15:old[b]?.includes(a)?.85:novel[a]?.includes(b)?1.1:novel[b]?.includes(a)?.9:1;
assert.equal(colors.length,22);let n=0,wins=0,losses=0,neutral=0;
for(const a of colors){const m=K.weaponMatchup(a,false);assert.equal(m.strong.join(),(all[a]||[]).join());assert.equal(m.weak.join(),Object.keys(all).filter(c=>all[c].includes(a)).join());for(const b of colors){const f=K.weaponEdge(a,b,false);assert.equal(f,edge(a,b),a+' vs '+b);n++;if(f>1)wins++;else if(f<1)losses++;else neutral++;}}
const unit=(id,color)=>({rosterId:id,shape:5,color,kingdomHP:1,fusionGrade:1,weapon255:'legacy',growth222:{hp:40,attack:18,accuracy:20}});
const rows=[];for(const [color,target,expected] of [['Red','Yellow',1.15],['Yellow','Red',.85],['Black','White',1.1],['White','Black',.9],['Pink','Olive',1.1],['Olive','Pink',.9],['Pink','Black',1],['Astral','Olive',1]]){
 const m=T.make(1,0,0,[unit(1,color)],[unit(2,target)],true);m.walls=[];delete m.weaponEdges280;delete m.lockedFormation227;let[a,b]=m.units;a.tile=24;b.tile=25;a.flipped229=false;b.flipped229=false;a.growth222={hp:40,attack:18,accuracy:20};b.growth222={hp:40,attack:0,accuracy:20};let f;
 for(let seed=1;seed<1000;seed++){m.seed=seed;f=T.forecast(m,a,b);const hits=f?.events.filter(e=>e.actor===a.id&&e.kind==='hit');if(hits?.length&&hits.every(e=>!e.missed&&!e.critical))break;}
 assert(f);assert.equal(f.notes[0].weaponEdge,expected);assert(f.events.filter(e=>e.actor===a.id&&e.kind==='hit').every(e=>e.weaponEdge===expected));const p=T.attack(m,a.id,b.id);assert(p);assert.equal(JSON.stringify(p.events),JSON.stringify(f.events));rows.push([color,target,expected,f.notes[0].damage]);
}
console.log('PASS',n,'ordered color edges:',wins,'advantaged,',losses,'disadvantaged,',neutral,'neutral; exact native forecast/event & committed attack',rows);
