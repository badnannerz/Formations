const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path'),{performance}=require('node:perf_hooks');
const src=fs.readFileSync(path.join(process.argv[2]||'web','js/kingdoms-campaign-document.js'),'utf8');
const doc=JSON.parse(src.split('window.KingdomsCampaignDocument=')[1].trim().slice(0,-1));
const scripts=[...doc.matchAll(/<script>([\s\S]*?)<\/script>/g)];assert(scripts.length>=1);for(const m of scripts)new vm.Script(m[1]);
const block=doc.slice(doc.indexOf('const EXP_AMBIENT_LIMIT='),doc.indexOf('const bossArt='));
const terrains=['f','g','~','h','r','a'],W={coord:i=>({x:i%20,y:Math.floor(i/20)}),tile:i=>terrains[i%terrains.length]};
const c={W};vm.createContext(c);vm.runInContext(block,c);
const {expeditionAmbienceKind:kind,expeditionAmbienceSelection:select,expeditionTerrainArt:art}=c;
assert.equal(kind(0,0,'f',1),'tree');assert.equal(kind(0,0,'g',1),'flower');assert.equal(kind(2,0,'~',1),'ripple');assert.equal(kind(2,0,'f',1),'reed');assert.equal(kind(1,0,'r',1),'');assert.equal(kind(2,1,'g',1),'');
assert.equal(kind(3,0,'f',1),'astral-reed');assert.equal(kind(3,0,'g',1),'astral-mote');assert.equal(kind(3,0,'h',1),'astral-mote');
const marshWater=Array.from({length:127},(_,i)=>kind(3,0,'~',i));assert(marshWater.includes('astral-lily')&&marshWater.includes('astral-mist'));
for(const t of ['f','g','h','~'])for(let i=0;i<127;i++){const a=art(3,0,t,i,'base');assert.equal((a.match(/class="exp-ambient exp-ambient-/g)||[]).length,1,'one animated group per tile');assert.equal(a,art(3,0,t,i,'base'),'stable seeded art');assert(!a.includes('filter='),'no expensive SVG filters');if(t==='~')assert(a.includes('#242746')&&a.includes('#73cfda'),'violet reflective water');}
for(let i=0;i<127;i++)if(kind(3,2,'~',i)==='crystal')assert(art(3,2,'~',i,'base').includes('#bda4fb')||art(3,2,'~',i,'base').includes('#79e8e8'));
for(const k of ['astral-lily','astral-mist','astral-reed','astral-mote']){assert(doc.includes('.exp-ambient-live .exp-ambient-'+k));const frames=doc.slice(doc.indexOf('@keyframes exp-astral-'+({ 'astral-lily':'float','astral-mist':'mist','astral-reed':'reed','astral-mote':'mote'}[k])),doc.indexOf('body.exp-world:has(dialog[open])'));assert(!/filter:|\b(?:left|top|width|height|fill|stroke):/.test(frames),'only transform and opacity animated');}
const all=Array.from({length:400},(_,i)=>i);
const selectedCloud=all.find(i=>kind(1,0,'h',i)==='cloud'),crystal=all.find(i=>kind(0,1,'~',i)==='crystal');
assert(art(1,0,'h',selectedCloud,'base').includes('exp-ambient-cloud'));assert(art(0,1,'~',crystal,'base').startsWith('base'));assert(art(2,0,'~',12,'base').includes('exp-ambient-ripple'));
for(const t of ['r','a'])for(let r=0;r<4;r++)assert.equal(art(r,0,t,12,'same-road'),'same-road');
const pos=210,seen=new Set(all.filter(i=>{const a=W.coord(i),p=W.coord(pos);return Math.abs(a.x-p.x)+Math.abs(a.y-p.y)<=6;}));
let max=0,calls=0;const start=performance.now();
for(let rep=0;rep<600;rep++)for(let region=0;region<4;region++)for(const depth of [0,1]){
 const a=select(seen,pos,region,depth);max=Math.max(max,a.size);assert(a.size<=16&&a.size>0);for(const i of a){assert(seen.has(i)&&i!==pos&&kind(region,depth,W.tile(i),i));assert(art(region,depth,W.tile(i),i,'base').includes('exp-ambient'));}calls++;
}
const ms=performance.now()-start;assert.equal(max,16);assert.deepEqual([...select(seen,pos,0,0)],[...select(seen,pos,0,0)]);
assert(doc.includes("if(ambient)b.classList.toggle('exp-ambient-live',ambient.has(i));"));assert(doc.includes('@media(prefers-reduced-motion:reduce){body.exp-world .exp-ambient-live .exp-ambient{animation:none!important}}'));
assert(doc.includes('body.exp-world:has(dialog[open]) .exp-ambient-live .exp-ambient{animation-play-state:paused}'));
assert(!/requestAnimationFrame|setInterval|setTimeout/.test(block));console.log('PASS deterministic region art, preserved roads, fog and 16-group cap, reduced motion and dialog pause. '+calls+' selection+art iterations: '+(ms/calls).toFixed(3)+' ms/iteration (JS only; not FPS).');
