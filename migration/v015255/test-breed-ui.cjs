const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');const web=process.argv[2]||'web';
const ctx={window:{},text:String,names:Array.from({length:11},(_,n)=>'Shape'+n),shapeLabel:x=>'Shape'+x.shape,unitTile:()=>'<span>unit</span>',unit:()=>({}),K:{stats:()=>({hp:10})},own:x=>x,brew:false};
vm.createContext(ctx);
for(const f of ['bounty-weapons.js','bounty-breeding.js']) vm.runInContext(fs.readFileSync(path.join(web,'js',f),'utf8'),ctx);
ctx.B=ctx.window.FormationsBountyBreeding235;
const source=fs.readFileSync(path.join(web,'js','bounties.js'),'utf8');const start=source.indexOf('function breedView235(){'),end=source.indexOf('function weaponName255(',start);assert(start>=0&&end>start);vm.runInContext(source.slice(start,end)+`
function breedOptions236(d){return d.mode==='shape'?{mode:'shape',newShape:d.newShape}:{mode:'wing'};}
function weaponName255(k){return k[0].toUpperCase()+k.slice(1);}
function weaponLabel255(u){return u.weapon255?u.color+' '+weaponName255(u.weapon255):'';}`,ctx);
const r=(id,shape,color,weapon255,flipped229=false,grade=1)=>({id,shape,color,weapon255,flipped229,grade,xp:54,trained:9,training:{hp:0,damage:0,shape:0},growth222:{hp:9,attack:8}});
ctx.p={run:null,ticketCampaign227:true,roster:[r(1,3,'Red','blade',false,3),r(2,4,'Blue','hammer',false,2),r(3,5,'Yellow','blade'),r(4,2,'Blue','staff')],armory255:{},weapons221:{},essences255:{},elements:{regular:{},greater:{}}};
ctx.breedDraft235={a:1,b:2,cls:1,weapon:2,mode:'wing',confirm:false};
const render=()=>vm.runInContext('breedView235()',ctx);
let str=render();for(const k of ['breed-mode','breed-class','breed-weapon'])assert(str.includes('data-bou="'+k+'"'));
assert.match(str,/incompatible/);assert(!str.includes('data-bou="breed-review"'));assert.match(str,/Red Blade/);assert.match(str,/Blue Hammer/);
ctx.breedDraft235.weapon=1;str=render();assert.match(str,/Returned to armory: Blue Hammer/);assert.match(str,/Inherited Red Blade/);assert(str.includes('data-bou="breed-review"'));
ctx.breedDraft235.confirm=true;assert(render().includes('data-bou="breed-confirm"'));
ctx.breedDraft235.mode='shape';ctx.breedDraft235.newShape=2;str=render();assert(str.includes('data-bou="breed-shape"'));assert(!str.includes('data-bou="breed-confirm"'));
ctx.breedDraft235.mode='wing';ctx.breedDraft235.cls=2;ctx.p.roster[0].weapon255='legacy';str=render();assert.match(str,/Legacy weapon reclassified as Red Hammer/);
ctx.breedDraft235.cls=1;str=render();assert.match(str,/Inherited Red Legacy heirloom/);
console.log('PASS actual breed view renderer: impossible choice retains recovery controls, valid alternate enables review, invalid shape suppresses confirmation, typed spare, inherited/reclassified legacy');
