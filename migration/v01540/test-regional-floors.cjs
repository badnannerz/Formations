const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(process.argv[2]||'web'),read=f=>fs.readFileSync(path.join(root,'js',f),'utf8');
const doc=JSON.parse(read('kingdoms-campaign-document.js').split('window.KingdomsCampaignDocument=')[1].trim().slice(0,-1));
const w=JSON.parse(read('expeditions-world.js').split('window.FormationsExpeditionWorldSource=')[1].trim().slice(0,-1));
new vm.Script(w);for(const m of doc.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const src=w.slice(w.indexOf('const newAstralEntry='),w.indexOf('const rng=')),
music=w.match(/window\.KingdomsMusicContext=\(\)=>[^;]+;/)[0];
const W={depthOf:i=>i,coord:i=>({x:i%20,y:Math.floor(i/20)}),tile:()=> '~'};
const c={W,state:{region:0,world:{pos:0}},window:{}};vm.createContext(c);
vm.runInContext(src+music+'\n'+doc.slice(doc.indexOf('const EXP_AMBIENT_LIMIT='),doc.indexOf('const bossArt=')),c);
const tracks=['exp-overworld','ironroot','exp-confluence','astral-marsh'];
for(const modern of [false,true])for(let region=0;region<4;region++){
 c.state.shortRegionV=modern?1:undefined;c.state.astralShortV=modern?1:undefined;const last=region===3?(modern?1:2):(modern?2:3);
 for(let depth=0;depth<=last;depth++){
  c.state.region=region;c.state.world.pos=depth;
  const dungeon=vm.runInContext('dungeonAtDepth(state.world.pos)',c);
  assert.equal(dungeon,depth===last);assert.equal(c.window.KingdomsMusicContext(),dungeon?(region===3?'eternal-root':'dungeon'):tracks[region]);
  for(const tile of ['r','a','f','h','g'])assert.equal(c.expeditionOutdoorTerrain(region,depth,tile,5),tile);
  if(depth&&!dungeon){
   const seen=new Set(Array.from({length:400},(_,i)=>i));const chosen=c.expeditionAmbienceSelection(seen,210,region,depth,0);assert(chosen.size>0&&chosen.size<=6);
   for(const i of chosen){const t=c.expeditionOutdoorTerrain(region,depth,W.tile(i),i);assert.notEqual(c.expeditionAmbienceKind(region,0,t,i),'crystal');assert(c.expeditionTerrainArt(region,0,t,i,'base').includes('exp-ambient-'));}
  }
 }
}
const shell=read('kingdoms-shell.js');
for(const [key,file] of [['ironroot','ironroot-mountains-hq.mp3'],['confluence','confluence-valley-hq.mp3'],["'exp-confluence'",'gilded-citadel-hq.mp3'],['dungeon','kingdoms-dungeon.mp3'],["'eternal-root'",'eternal-root-hq.mp3']])assert(shell.includes(key+":'"+file+"'"));
assert(c.expeditionTerrainArt(3,2,'~',1,'base').includes('#0a0812'));assert(doc.includes('#100c1d,#020206'));
assert(doc.includes("grid.classList.toggle('k18-dungeon',dungeon)"));assert(doc.includes('expeditionAmbienceSelection(seen,w.pos,ambientRegion,depth,visualDepth)'));
console.log('PASS all four regions, surface and every depth: final-only dungeon visual/music, preserved outdoor art and 6 animation cap.');
