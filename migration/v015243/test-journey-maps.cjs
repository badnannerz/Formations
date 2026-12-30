const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=process.argv[2]||'web',box={window:{}};for(const f of ['bounty-maps.js','bounty-journey-maps.js'])vm.runInNewContext(fs.readFileSync(path.join(dir,'js',f),'utf8'),box);
const J=box.window.FormationsBountyJourneyMaps243,M=box.window.FormationsBountyMaps241,plain=x=>JSON.parse(JSON.stringify(x));
let total=0,minWalls=5,maxWalls=0,caveCount=0;const themes=new Set(),layouts=new Set(),caves=new Set();
for(let rank=0;rank<5;rank++)for(let seed=0;seed<300;seed++)for(let area=0;area<4;area++)for(const scene of area<2?['main','cave']:['main']){
 const m=J.make(seed,rank,area,scene);total++;assert(J.valid(m));assert(J.valid(m,seed,rank,area,scene));assert.deepEqual(plain(m),plain(J.make(seed,M.ranks[rank],area,scene)));
 const reach=J.reachable(m.walls,[2,3,4]);assert(reach.has(m.exitTile));assert(m.cacheTiles.every(i=>reach.has(i)&&i!==m.exitTile&&i!==m.caveTile));assert(m.tiles.every((t,i)=>M.blocked.includes(t)===m.walls.includes(i)));assert(M.connected(m.walls));
 if(scene==='main'&&area<2){assert(m.caveTile!==null);assert(reach.has(m.caveTile));caveCount++;caves.add(m.caveTile);}else assert.equal(m.caveTile,null);
 minWalls=Math.min(minWalls,m.walls.length);maxWalls=Math.max(maxWalls,m.walls.length);themes.add(m.theme);layouts.add(m.tiles.join(','));
}
assert.equal(total,9000);assert.equal(caveCount,3000);assert.equal(themes.size,7);assert(caves.size>=6);assert(layouts.size>5000);
for(const scene of ['main','cave']){const m=plain(J.make(2,2,0,scene)),bad=plain(m);bad.exitTile=45;assert(!J.valid(bad));bad.exitTile=m.exitTile;bad.tiles[bad.walls[0]]='grass';assert(!J.valid(bad));const b=plain(m);b.cacheTiles[0]=m.walls[0];assert(!J.valid(b));if(scene==='main'){const c=plain(m);c.caveTile=c.cacheTiles[0];assert(!J.valid(c));}assert(!J.valid(m,3,2,0,scene));}
assert.throws(()=>J.make(0,0,3,'cave'));assert.throws(()=>J.make(0,5,0,'main'));console.log('PASS',total,'Journey maps; 3000 visible cave entrances, 7 themes incl cave,',layouts.size,'terrain variants, walls',minWalls+'–'+maxWalls,'; exit/cache/cave reachable even with enemy spawns occupied; deterministic saved terrain and corruption checks.');
