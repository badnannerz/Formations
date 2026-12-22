const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(process.argv[2]||'web'),w={FormationsKingdomsCombat:{}};const ctx=vm.createContext({window:w});
vm.runInContext(fs.readFileSync(path.join(root,'js/expeditions-core.js'),'utf8'),ctx);
vm.runInContext(fs.readFileSync(path.join(root,'js/expeditions-world.js'),'utf8'),ctx);
const G=w.FormationsExpeditionGear,plain=x=>JSON.parse(JSON.stringify(x)),u=(shape,color,grade=1)=>({shape,color,count:1,fusionGrade:grade});
assert.equal(G.legacyIds.length,26);assert.equal(G.currentIds.length,40);
assert.deepEqual(plain(G.families.Red),['Red','Orange','Purple','Vermillion','Magenta']);assert.deepEqual(plain(G.families.Yellow),['Yellow','Orange','Green','Amber','Chartreuse']);assert.deepEqual(plain(G.families.Blue),['Blue','Green','Purple','Cyan','Indigo']);
assert.deepEqual(plain(G.families.White),['White','Spectral','Astral']);assert.deepEqual(plain(G.families.Black),['Black','Astral','Umbral']);assert.deepEqual(plain(G.families.Brown),['Brown','Spectral','Umbral']);
const E=(g,a,seed=1,rolls={})=>plain(G.affinity(g,a,a.length,[],[],rolls,seed));
assert.deepEqual(E({weapon:'crimsonfang'},[u(10,'Magenta'),u(9,'Vermillion'),u(6,'Amber')]),[{vamp:7},{vamp:7},{}]);
assert.deepEqual(E({weapon:'azureedge'},[u(10,'Cyan'),u(7,'Indigo'),u(3,'Magenta')]),[{splash:10},{splash:10},{}]);
assert.deepEqual(E({weapon:'sunlance'},[u(1,'Amber'),u(8,'Chartreuse'),u(7,'Cyan')]),[{attack:12},{attack:12},{}]);
assert.deepEqual(E({weapon:'prism',charm:'spectral'},[u(10,'Rainbow',2),u(7,'Indigo',2),u(6,'White',2)]),[{attack:18,health:8},{attack:18,health:8},{}]);
assert.deepEqual(E({weapon:'bloodedge',armor:'emberweave'},[u(6,'Magenta'),u(9,'Vermillion'),u(3,'Orange')]),[{attack:7,health:7,vamp:10},{},{attack:7,health:7,vamp:10}]);
assert.deepEqual(E({weapon:'waveblade',charm:'tidecharm'},[u(9,'Indigo'),u(10,'Cyan'),u(3,'Green')]),[{attack:6,splash:18},{},{attack:6,splash:18}]);
assert.deepEqual(E({weapon:'needle',armor:'stormplate',charm:'stormcharm'},[u(7,'Amber'),u(5,'Chartreuse'),u(1,'Amber')]),[{attack:7,pen:12,health:7,multiGuard:13,multi:13},{health:7,multiGuard:13,multi:13},{attack:7,pen:12}]);
assert.deepEqual(E({armor:'ironplate'},[u(4,'Blue'),u(4,'Indigo'),u(4,'Cyan')]),[{health:14},{},{}]); // retained literal specialty
const familyIds=['kindredblade','kindredmail','kindredsigil'],cornerIds=['etchedblade','etchedplate','etchedsigil'];const coverage=Object.fromEntries([...familyIds,...cornerIds].map(id=>[id,new Set()]));
for(let seed=0;seed<256;seed++){
  const variants=familyIds.map(id=>G.variant(id,seed).family);assert.equal(new Set(variants).size,3);
  for(const id of [...familyIds,...cornerIds]){
   const v=G.variant(id,seed),d=G.details(id,true,99,seed);assert.deepEqual(plain(v),plain(G.variant(id,seed)));assert.deepEqual(plain(d.variant),plain(v));assert(d.perfect&&d.desc.includes('–'));assert.equal(G.details(id,true,0,seed).label.replace(/^✦ Perfect · /,''),d.label.replace(/^✦ Perfect · /,''));
   const slot=G.catalog[id].slot;
   if(v.family){coverage[id].add(v.family);assert(d.label.includes(v.family+' family'));const a=[u(1,G.families[v.family][0]),u(10,G.families[v.family].at(-1)),u(6,'Rainbow')];const e=E({[slot]:id},a,seed,{[id]:99});assert(Object.keys(e[0]).length&&Object.keys(e[1]).length&&!Object.keys(e[2]).length);}
   else{assert(v.corners[0]>=1&&v.corners[0]<=5&&v.corners[1]>=6&&v.corners[1]<=10);v.corners.forEach(n=>coverage[id].add(n));assert(d.label.includes(v.corners.join('/')));const other=v.corners[0]===1?2:1,a=[u(v.corners[0],'Rainbow'),u(v.corners[1],'Astral'),u(other,'Red')];const e=E({[slot]:id},a,seed,{[id]:99});assert(Object.keys(e[0]).length&&Object.keys(e[1]).length&&!Object.keys(e[2]).length);}
  }
}
for(const id of familyIds)assert.equal(coverage[id].size,6);
for(const id of cornerIds)assert.equal(coverage[id].size,10);
assert.equal(new Set(Object.values(G.families).flat()).size,18); // Rainbow has Prismatic Lens + universal/rolled-corner gear.
assert.deepEqual(plain(G.effect({weapon:'sunlance',armor:'ironplate',charm:'moonsigil'})),{flatAttack:1,flatHealth:2,moonHealth:25});
console.log('PASS all six families, overlapping secondaries and support hybrids, tertiary coverage, Rainbow specialty, preserved Blue Plate, capped family combinations, 256 seeds per flexible item, all corners and all families reachable, distinct rolls across slots.');
