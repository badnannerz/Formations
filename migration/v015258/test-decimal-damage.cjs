const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const web=process.argv[2]||'web',ctx={window:{}};vm.createContext(ctx);
for(const f of ['bounty-flips.js','bounty-classes.js','bounty-tactics.js'])vm.runInContext(fs.readFileSync(path.join(web,'js',f),'utf8'),ctx);
const source=fs.readFileSync(path.join(web,'js/bounties.js'),'utf8'),helper=source.match(/function damageText250[^\n]+/)[0];vm.runInContext(helper,ctx);const format=ctx.damageText250;
assert.equal(format(0),'0.0');assert.equal(format(.001),'<0.1');assert.equal(format(.049),'<0.1');assert.equal(format(.05),'0.1');assert.equal(format(.25),'0.3');assert.equal(format(1),'1.0');assert.equal(format(1.25),'1.3');
const {FormationsBountyClasses222:K,FormationsBountyTactics219:T}=ctx.window;
for(const hp of [.25,.01,1]){let m=T.make(19,0,0,[{rosterId:1,shape:1,color:'Red',fusionGrade:1,kingdomHP:1}],[{shape:4,color:'Red',fusionGrade:1}],true);m.walls=[];let [a,b]=m.units;a.tile=24;b.tile=25;b.hp=hp/K.stats(b).hp;m.seed=1;const forecast=T.forecast(m,a,b),e=forecast.events.find(x=>x.target===b.id&&x.hp===0);assert(e&&!e.missed);assert(Math.abs(e.damage-hp)<1e-10,'event preserves actual final fractional HP');assert(Math.abs(forecast.notes[0].damage-hp)<1e-10);assert.notEqual(format(e.damage),'0.0');const applied=T.attack(m,a.id,b.id);assert(applied);assert.equal(b.hp,0);assert.equal(format(applied.events.find(x=>x.target===b.id).damage),format(e.damage));}
assert(source.includes("damageText250(n.damage)")&&source.includes("damageText250(e.damage)"),'forecast and map feedback format the same exact damage');
console.log('PASS fractional killing hits .25, .01, 1 HP exact native forecast and action, one decimal/tiny positive display, both current UI paths.');
