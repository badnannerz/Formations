const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(process.argv[2]||'web'),w={FormationsKingdomsCombat:{},FormationsKingdoms:{}};const ctx=vm.createContext({window:w});
vm.runInContext(fs.readFileSync(path.join(root,'js/expeditions-core.js'),'utf8'),ctx);
const source=fs.readFileSync(path.join(root,'js/expeditions-world.js'),'utf8');
vm.runInContext(source,ctx);
const G=w.FormationsExpeditionGear, j=JSON.stringify, plain=x=>JSON.parse(j(x));
assert.equal(typeof G.affinity,'function');
const u=(shape,color,fusionGrade=1,kingdomHP=1)=>({shape,color,fusionGrade,kingdomHP,count:1});
const E=(gear,army,n=3,keys=[],recipes=[])=>plain(G.affinity(gear,army,n,keys,recipes));
assert.deepEqual(plain(G.effect({weapon:'sunlance',armor:'ironplate',charm:'moonsigil'})),{flatAttack:1,flatHealth:2,moonHealth:25});
const squad=[u(3,'Blue'),u(3,'Red'),u(9,'Purple')];
const tide=E({weapon:'waveblade',charm:'tidecharm'},squad);
assert.deepEqual(tide,[{attack:6,splash:18},{},{attack:6,splash:18}]);
assert.deepEqual(E({weapon:'needle',charm:'thorncharm'},[u(1,'Orange'),u(3,'Yellow'),u(7,'Red')]),[{attack:7,pen:19},{attack:7,pen:12},{pen:13}]);
assert.deepEqual(E({armor:'rippleplate',charm:'forgeheart'},[u(8,'Blue'),u(6,'Red'),u(4,'Purple')]),[{health:7,multiGuard:13},{},{health:7,multiGuard:13}]);
assert.deepEqual(E({charm:'echo'},squad),[{},{},{}]);
assert.deepEqual(E({charm:'echo'},[u(2,'White'),u(8,'Astral'),u(3,'Purple')]),[{attack:8},{attack:8},{}]);
assert.deepEqual(E({charm:'echo'},[u(3,'Blue',1,0),u(3,'Red'),u(3,'Purple')]),[{},{},{}]);
const row=[2,4,6,8,10].map(shape=>u(shape,'Blue'));const health=E({armor:'ironplate',charm:'wayfarer'},row,5);
assert.deepEqual(health,Array(5).fill({health:14}));
assert.deepEqual(E({charm:'forgeheart'},row.map((u,i)=>({...u,color:i%2?'Blue':'Amber'})),5),[{multi:10,multiGuard:8},{},{multi:10,multiGuard:8},{},{multi:10,multiGuard:8}]);
const formation=[u(1,'Blue'),u(3,'White'),u(10,'Orange',3)],recipes=[{key:'imperialcrown',anchorShape:10,anchorColor:'Orange'}];
assert.deepEqual(E({weapon:'suncrest',charm:'resonance'},formation,3,[],recipes),[{},{},{}]);
assert.deepEqual(E({weapon:'suncrest',charm:'resonance'},formation,3,['imperialcrown'],recipes),[{resonance:16},{},{attack:13}]);
const ids=Object.keys(G.catalog),counts=[0,0,0,0];for(const id of ids){const x=G.details(id,true);counts[x.tier]++;assert(x.desc.length&&x.label.includes(' · '));}
assert.equal(G.legacyIds.length,26);assert.equal(G.currentIds.length,40);assert.equal(counts.reduce((a,b)=>a+b),47);assert(counts.every(n=>n>=3));
for(let region=0;region<4;region++){
  const bins=[0,0,0,0];for(let i=0;i<1000;i++){const group=G.pickTier(ids,region,(i+.5)/1000,'treasure');assert(group.length);const tier=G.details(group[0],true).tier;bins[tier]++;assert(group.every(id=>G.details(id,true).tier===tier));}
  assert(region>0?bins[3]>0:bins[3]===0);assert(G.pickTier(ids,region,.9999,'drop').every(id=>G.details(id,true).tier!==3));
}
console.log('PASS GO5: 26 original stable items, 40 ordinary + 4 active + 3 support, legacy stats, compound matches, 3/5 formations, KO/Arcane requirements, stacked mitigation and penetration caps, 4,000 deterministic regional loot rolls.');
