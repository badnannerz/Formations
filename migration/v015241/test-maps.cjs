const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const box={window:{}};vm.runInNewContext(fs.readFileSync(process.argv[2]||'web/js/bounty-maps.js','utf8'),box);const M=box.window.FormationsBountyMaps241;
const protectedCells=[2,3,4,9,10,11,37,38,39,44,45,46],clone=x=>JSON.parse(JSON.stringify(x));
const rows=[];
for(let r=0;r<6;r++){
 const terrain={},patterns=new Set(),tilePatterns=new Set(),wallCounts={},cache=new Set();
 for(let seed=0;seed<1000;seed++)for(let stage=0;stage<3;stage++)for(let choice=0;choice<2;choice++){
  const m=M.make(seed,stage,choice,r);assert(M.valid(m));assert(M.valid(m,seed,stage,choice,r));assert.equal(m.tiles.length,49);assert.deepEqual(clone(m),clone(M.make(seed,stage,choice,M.ranks[r])));
  assert(protectedCells.every(i=>!m.walls.includes(i)));assert(M.connected(m.walls));assert(m.cacheTiles.every(i=>!m.walls.includes(i)&&!protectedCells.includes(i)));
  assert(m.tiles.every((t,i)=>M.blocked.includes(t)===m.walls.includes(i)));
  for(const t of m.tiles)terrain[t]=(terrain[t]||0)+1;
  patterns.add(m.walls.join(','));tilePatterns.add(m.tiles.join(','));wallCounts[m.walls.length]=(wallCounts[m.walls.length]||0)+1;cache.add(m.cacheTiles[0]);
 }
 assert(patterns.size>=6);assert(tilePatterns.size>=5000);assert(cache.size>=6);
 rows.push({rank:M.ranks[r],maps:6000,layouts:patterns.size,wallCounts,cacheSites:cache.size,tiles:Object.fromEntries(Object.entries(terrain).map(([k,v])=>[k,Math.round(v/294000*1000)/10]))});
 const a=clone(M.make(42,2,1,r));const b=clone(a);b.tiles[a.walls[0]]='grass';assert(!M.valid(b));b.tiles[a.walls[0]]=a.tiles[a.walls[0]];
 b.walls[0]=2;assert(!M.valid(b));const c=clone(a);c.cacheTiles[0]=a.walls[0];assert(!M.valid(c));assert(!M.valid(a,43,2,1,r));
 const d=clone(a);d.theme='unknown';assert(!M.valid(d));
}
assert(rows[0].tiles.grass>45);assert(rows[1].tiles.paving>40);assert(rows[2].tiles.path>50);assert(rows[3].tiles.path>35);assert(rows[4].tiles.water>7);assert(rows[5].tiles.paving>65);
console.log(JSON.stringify(rows,null,2));console.log('PASS 36,000 generated rank/stage/choice maps deterministic, connected, spawn/cache safe; blocking terrain exact, rank motifs varied, strict corrupt snapshot rejection.');
