const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=process.argv[2]||__dirname,ctx={window:{}};vm.createContext(ctx);
for(const file of ['bounty-weapons.js','bounty-breeding.js'])vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),ctx);
const {FormationsBountyWeapons255:W,FormationsBountyBreeding235:B}=ctx.window;
const r=(id,shape,color,weapon255,flipped229=false,grade=1)=>({id,shape,color,weapon255,flipped229,grade,xp:54,trained:9,training:{hp:0,damage:0,shape:0},growth222:{hp:9,attack:8}});
const fresh=()=>({run:null,ticketCampaign227:true,roster:[r(1,3,'Red','blade',false,3),r(2,4,'Blue','hammer',false,2),r(3,5,'Yellow','blade'),r(4,2,'Blue','staff')],armory255:{'blade:Red':2,'hammer:Blue':1,'staff:Unbound':1},weapons221:{Blue:3},essences255:{},elements:{regular:{},greater:{}}});
const tally=p=>{const counts={};const add=(k,n)=>counts[k]=(counts[k]||0)+n;
 for(const [k,n] of Object.entries(p.armory255)) add(k.split(':')[1],n);
 for(const [c,n] of Object.entries(p.weapons221))add(c,n);
 for(const u of p.roster)add(u.color,1);return counts;};
const unchanged=(p,fn)=>{const old=JSON.stringify(p);assert.equal(fn(),null);assert.equal(JSON.stringify(p),old);};
let p=fresh(),before=tally(p),old=JSON.stringify(p);
let plan=B.preview(p,1,2,1,1);assert(plan);assert.equal(JSON.stringify(p),old);assert.equal(plan.child.weapon255,'blade');assert.equal(plan.child.color,'Red');assert.equal(plan.returned.armory255['hammer:Blue'],1);assert.equal(Object.keys(plan.returned.weapons).length,0);
assert.equal(JSON.stringify(B.breed(p,1,2,1,1)),JSON.stringify(plan));assert.deepEqual(tally(p),before);assert(W.valid(p));assert.equal(p.armory255['hammer:Blue'],2);assert.equal(p.weapons221.Blue,3);assert.equal(p.elements.regular[3],2);assert.equal(p.elements.greater[3],3);assert.equal(p.elements.regular[4],2);
p=JSON.parse(JSON.stringify(p));assert(W.valid(p));unchanged(p,()=>B.breed(p,1,2,1,1));
p=fresh();unchanged(p,()=>B.breed(p,1,2,1,2));assert.match(B.weaponPlan(p,p.roster[0],p.roster[1],p.roster[0]).reason,/incompatible/);
// Shape merge can retain compatible exact typed blade, but not incompatible hammer.
p=fresh();const opts={mode:'shape',newShape:2};unchanged(p,()=>B.breed(p,1,2,1,1,opts));unchanged(p,()=>B.breed(p,1,2,1,2,opts));
p=fresh();p.roster[0]=r(1,4,'Red','hammer',true,3);p.roster[1]=r(2,5,'Blue','lance',false,2);
const alt={mode:'shape',newShape:3};plan=B.preview(p,1,2,1,1,alt);assert(plan);assert.equal(plan.child.shape,3);assert(plan.child.flipped229);assert.equal(plan.child.weapon255,'hammer');before=tally(p);assert(B.breed(p,1,2,1,1,alt));assert.deepEqual(tally(p),before);assert(W.valid(p));
// A legacy impossible weapon may survive same exact identity, but cannot
// teleport into another class or change stance and produce new typed gear.
p=fresh();p.roster[0]=r(1,3,'Black','legacy');p.roster[1]=r(2,4,'Blue','legacy');before=tally(p);plan=B.preview(p,1,2,1,1);assert(plan.weaponChoice.heirloom);assert.equal(plan.child.weapon255,'legacy');assert.equal(plan.returned.weapons.Blue,1);assert(B.breed(p,1,2,1,1));assert.deepEqual(tally(p),before);assert(W.valid(p));
// Focus now accepts Black (.267): same old impossible-heirloom fixture is
// legal when changing to Moon, preserving the Black weapon exactly once.
p=fresh();p.roster[0]=r(1,3,'Black','legacy');p.roster[1]=r(2,2,'Blue','staff');before=tally(p);plan=B.preview(p,1,2,2,1);assert(plan);assert.equal(plan.child.weapon255,'focus');assert.equal(plan.child.color,'Black');assert(plan.weaponChoice.reclassified);assert(B.breed(p,1,2,2,1));assert.deepEqual(tally(p),before);assert(W.valid(p));
// Still reject a legacy hue with no compatible weapon for the new class.
p=fresh();p.roster[0]=r(1,3,'Pink','legacy');p.roster[1]=r(2,2,'Blue','staff');unchanged(p,()=>B.breed(p,1,2,2,1));
p=fresh();p.roster[0]=r(1,3,'Red','legacy');p.roster[1]=r(2,4,'Blue','hammer');before=tally(p);plan=B.preview(p,1,2,2,1);assert.equal(plan.child.weapon255,'hammer');assert(plan.weaponChoice.reclassified);assert.equal(plan.child.color,'Red');assert(B.breed(p,1,2,2,1));assert.deepEqual(tally(p),before);assert(W.valid(p));
p=fresh();p.roster[0]=r(1,3,'Blue','legacy');p.roster[1]=r(2,3,'Yellow','blade',true); // flipped Triangle can wield blade
plan=B.preview(p,1,2,2,1);assert(plan);assert.equal(plan.child.weapon255,'hammer');assert(plan.weaponChoice.reclassified);
p=fresh();p.armory255['hammer:Blue']=1000000;unchanged(p,()=>B.breed(p,1,2,1,1));
p=fresh();p.roster[1].weapon255='staff';unchanged(p,()=>B.breed(p,1,2,1,1));
p=fresh();p.roster[1].xp=2;p.roster[1].trained=1;before=tally(p);plan=B.preview(p,1,2,1,1);assert(plan);assert(B.breed(p,1,2,1,1));assert.deepEqual(tally(p),before);assert(W.valid(p));
p=fresh();p.roster[1].xp=2;p.roster[1].trained=1;unchanged(p,()=>B.breed(p,1,2,2,2));
console.log('PASS typed breeding exact physical conservation, compatibility and capacity, reload/dedup, legacy heirloom same class/stance, deterministic reclassification, rejection without mutation, fusion refund');
